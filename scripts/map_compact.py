# -*- coding: utf-8 -*-
"""地图大数据 JSON 的量化压缩编码（scripts/map_compact.py）

背景：public/maps 下三份单文件过大的数据（gongye.json 23MB / greenland.json 22MB /
minerals.json 16MB）是首屏阻塞：Cloudflare Pages 会自动 gzip，但浏览器仍要解析
十几 MB 的 JSON 文本。这里把「数值流」改成量化 + zigzag varint + base64 字符串，
JSON 解析量降到 1/5 左右，页面 app.js 里各带一个几十行的解码器还原成原来的结构。

两类格式（均由本文件的 encode_* 生成，解码器见各图 js/app.js）：

1. 面数据（cn-gongye-yongdi-2024 / cn-greenland-shp-2024，encode_polygons）：
   {"v":1,"q":10000,"fc":[fclass…],"pn":[name…],"ni":…,"fr":…,"c":…[,"fi":…]}
   - q      : 坐标量化系数，整数 / q 还原经纬度（源数据本身精确到 1e-4 度，无损）
   - fc / pn: fclass、去重后的名称字典（pn 按首次出现排序）
   - fi     : 每要素 fclass 索引（仅 fc 多于 1 项时输出，否则恒为 0）
   - ni     : 每要素名称索引（0 = 无名，否则为 pn 下标 + 1）
   - fr     : 每要素类型 + 环数 → 每环顶点数（扁平 varint 流）：
              首值 > 0 表示 Polygon（值即环数）；< 0 表示 MultiPolygon，绝对值为多边形数，
              随后每个多边形依次写「环数」；之后是每环的顶点数
              （源数据里 MultiPolygon 全部是 1 个多边形含多个环 —— 即带孔的面）
   - c      : 全部顶点 x,y 量化值的 zigzag varint 差分，交错存储，跨要素连续累计
   解码还原为 GeoJSON Feature 数组（几何类型与源数据一致）。

2. 点数据（cn-kuangchan-2021，encode_minerals）：
   {"v":3,"n":…,"meta":…,"groups":…,"kinds":…,"scales":…,"uses":…,"geos":…,
    "gens":…,"provinces":…,"cities":…,"names":{"pl":…,"ps":…},"modes":"ddrrreeeeeed",
    "cols":[12 列 base64 varint…]}
   - 行按 (省索引, 市索引) 稳定排序后，12 个整数字段按列存储（列式比行式更易 RLE）；
     modes 每列一个模式：d = 差分累加，r = 原值，e = RLE（值, 重复次数）成对
     （坐标列 lon/lat 差分；矿种三列原值；规模/利用/工作程度/成因/省/市 RLE；
      名称索引差分）
   - names: 名称按字典序排序后前端编码（front coding）：pl = 与上一条的公共前缀长度，
     ps = 剩余后缀用 "|" 连接（名称里不含 "|"，encode 时断言）
   - 解码后 DATA.names 即排序后的名称数组，PTS[i][11] 直接下标取用。

用法（幂等：已压缩的文件会跳过）：
    python3 scripts/map_compact.py
本脚本同时供 scripts/build_cn_mineral_deposits.py 复用 encode_minerals。
"""
import base64
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPS = os.path.join(ROOT, "public", "maps")

POLY_FILES = [
    os.path.join(MAPS, "cn-gongye-yongdi-2024", "data", "gongye.json"),
    os.path.join(MAPS, "cn-greenland-shp-2024", "data", "greenland.json"),
]
MINERAL_FILE = os.path.join(MAPS, "cn-kuangchan-2021", "data", "minerals.json")
MIN_MODES = "ddrrreeeeeed"


# ── varint / base64 基础 ────────────────────────────────────────────────

def _zigzag(v):
    return v * 2 if v >= 0 else -v * 2 - 1


def _unzigzag(z):
    return -((z + 1) >> 1) if (z & 1) else (z >> 1)


def _varint(out, z):
    while z >= 128:
        out.append((z & 127) | 128)
        z >>= 7
    out.append(z)


def b64varints(vals):
    out = bytearray()
    for v in vals:
        _varint(out, _zigzag(int(v)))
    return base64.b64encode(bytes(out)).decode("ascii")


def unb64varints(s):
    b = base64.b64decode(s)
    out = []
    i, n = 0, len(b)
    while i < n:
        z = 0
        sh = 0
        while True:
            c = b[i]
            i += 1
            z |= (c & 127) << sh
            sh += 7
            if not (c & 128):
                break
        out.append(_unzigzag(z))
    return out


# ── 面数据 ──────────────────────────────────────────────────────────────

def encode_polygons(geo, q=10000):
    feats = geo["features"]
    fcs = sorted({(f["properties"].get("fclass") or "") for f in feats})
    fc_idx = {v: i for i, v in enumerate(fcs)}
    pn = []
    pn_idx = {}
    fi, ni, fr, c = [], [], [], []
    px = py = 0
    for f in feats:
        props = f["properties"]
        fi.append(fc_idx[props.get("fclass") or ""])
        nm = props.get("name") or ""
        if nm:
            k = pn_idx.get(nm)
            if k is None:
                k = len(pn)
                pn_idx[nm] = k
                pn.append(nm)
            ni.append(k + 1)
        else:
            ni.append(0)
        g = f["geometry"]
        if g["type"] == "Polygon":
            polys_rings = [g["coordinates"]]
            fr.append(len(g["coordinates"]))
        else:
            assert g["type"] == "MultiPolygon" and g["coordinates"], "bad geometry"
            polys_rings = g["coordinates"]
            fr.append(-len(polys_rings))
            for rings in polys_rings:
                fr.append(len(rings))
        for rings in polys_rings:
            for ring in rings:
                fr.append(len(ring))
                for xy in ring:
                    assert len(xy) == 2, "expected 2D coordinate"
                    xq = int(round(xy[0] * q))
                    yq = int(round(xy[1] * q))
                    assert abs(xy[0] * q - xq) < 1e-6 and abs(xy[1] * q - yq) < 1e-6, "not on 1/q grid"
                    c.append(xq - px)
                    c.append(yq - py)
                    px, py = xq, yq
    out = {
        "v": 1,
        "q": q,
        "fc": fcs,
        "pn": pn,
    }
    if len(fcs) > 1:
        out["fi"] = b64varints(fi)
    out["ni"] = b64varints(ni)
    out["fr"] = b64varints(fr)
    out["c"] = b64varints(c)
    return out


def decode_polygons(d):
    q = d["q"]
    fc, pn = d["fc"], d["pn"]
    fi = unb64varints(d["fi"]) if "fi" in d else None
    ni = unb64varints(d["ni"])
    fr = unb64varints(d["fr"])
    c = unb64varints(d["c"])
    feats = []
    ci = ri = 0
    px = py = 0
    for i in range(len(ni)):
        props = {"fclass": fc[fi[i] if fi is not None else 0]}
        if ni[i] > 0:
            props["name"] = pn[ni[i] - 1]
        t = fr[ri]
        ri += 1
        np_ = t if t > 0 else -t
        polys = []
        for p_ in range(np_):
            if t > 0 and p_ == 0:
                nr = t
            else:
                nr = fr[ri]
                ri += 1
            rings = []
            for _ in range(nr):
                ln = fr[ri]
                ri += 1
                ring = []
                for _ in range(ln):
                    px += c[ci]
                    py += c[ci + 1]
                    ci += 2
                    ring.append([px / q, py / q])
                rings.append(ring)
            polys.append(rings)
        if t > 0:
            geom = {"type": "Polygon", "coordinates": polys[0]}
        else:
            geom = {"type": "MultiPolygon", "coordinates": polys}
        feats.append({"type": "Feature", "properties": props, "geometry": geom})
    assert ci == len(c) and ri == len(fr), "trailing bytes"
    return {"type": "FeatureCollection", "features": feats}


def _poly_parts(geo):
    """把要素规整为可比较的形态：[(fclass, name|None, [[ring…] 每个多边形])]。"""
    out = []
    for f in geo["features"]:
        p = f["properties"]
        g = f["geometry"]
        polys = [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]
        out.append((p.get("fclass") or "", p.get("name") or None, polys))
    return out


def check_polygons(orig, comp):
    dec = decode_polygons(comp)
    for i, (fa, fb) in enumerate(zip(orig["features"], dec["features"])):
        assert fa["geometry"]["type"] == fb["geometry"]["type"], ("geometry type", i)
    a, b = _poly_parts(orig), _poly_parts(dec)
    assert len(a) == len(b), "feature count mismatch"
    for i, (fa, fb) in enumerate(zip(a, b)):
        assert fa[:2] == fb[:2], ("props mismatch", i, fa[:2], fb[:2])
        assert len(fa[2]) == len(fb[2]), ("poly count", i)
        for pa, pb in zip(fa[2], fb[2]):
            assert len(pa) == len(pb), ("ring count", i)
            for ra, rb in zip(pa, pb):
                assert len(ra) == len(rb), ("ring len", i)
                for (xa, ya), (xb, yb) in zip(ra, rb):
                    assert abs(xa - xb) < 1e-9 and abs(ya - yb) < 1e-9, ("coord", i)


# ── 点数据（矿产地） ────────────────────────────────────────────────────

def _encode_col(vals, mode):
    if mode == "d":
        out, prev = [], 0
        for v in vals:
            out.append(v - prev)
            prev = v
        return b64varints(out)
    if mode == "r":
        return b64varints(vals)
    assert mode == "e", mode
    out, i, n = [], 0, len(vals)
    while i < n:
        v = vals[i]
        j = i + 1
        while j < n and vals[j] == v:
            j += 1
        out.append(v)
        out.append(j - i)
        i = j
    return b64varints(out)


def _decode_col(s, mode, n):
    v = unb64varints(s)
    if mode == "d":
        out, acc = [], 0
        for x in v:
            acc += x
            out.append(acc)
    elif mode == "r":
        out = v
    else:
        assert mode == "e", mode
        out = []
        for k in range(0, len(v), 2):
            out.extend([v[k]] * v[k + 1])
    assert len(out) == n, ("column length", len(out), n)
    return out


def encode_minerals(payload):
    names = payload["names"]
    pts = payload["pts"]
    sorted_names = sorted(names)
    assert len(set(sorted_names)) == len(sorted_names), "duplicate names"
    rank = {nm: i for i, nm in enumerate(sorted_names)}
    pl, suf, prev = [], [], ""
    for nm in sorted_names:
        assert "|" not in nm, "name contains separator |"
        m = min(len(prev), len(nm))
        l = 0
        while l < m and prev[l] == nm[l]:
            l += 1
        pl.append(l)
        suf.append(nm[l:])
        prev = nm
    order = sorted(range(len(pts)), key=lambda i: (pts[i][9], pts[i][10]))
    rows = []
    for i in order:
        p = pts[i]
        rows.append(p[:11] + [rank[names[p[11]]]])
    cols = [_encode_col([r[c] for r in rows], MIN_MODES[c]) for c in range(12)]
    out = {"v": 3, "n": len(rows)}
    for k in ("meta", "groups", "kinds", "scales", "uses", "geos", "gens", "provinces", "cities"):
        out[k] = payload[k]
    out["names"] = {"pl": b64varints(pl), "ps": "|".join(suf)}
    out["modes"] = MIN_MODES
    out["cols"] = cols
    return out


def decode_minerals(d):
    n = d["n"]
    cols = [_decode_col(d["cols"][c], d["modes"][c], n) for c in range(12)]
    pl = unb64varints(d["names"]["pl"])
    parts = d["names"]["ps"].split("|")
    assert len(pl) == len(parts), "names front-coding mismatch"
    names, prev = [], ""
    for l, s in zip(pl, parts):
        prev = prev[:l] + s
        names.append(prev)
    pts = [[cols[c][i] for c in range(12)] for i in range(n)]
    out = {k: d[k] for k in ("meta", "groups", "kinds", "scales", "uses", "geos", "gens", "provinces", "cities")}
    out["names"] = names
    out["pts"] = pts
    return out


def _mineral_rows(payload):
    names = payload["names"]
    return sorted(tuple(p[:11] + [names[p[11]]]) for p in payload["pts"])


def check_minerals(orig, comp):
    dec = decode_minerals(comp)
    for k in ("meta", "groups", "kinds", "scales", "uses", "geos", "gens", "provinces", "cities"):
        assert dec[k] == orig[k], ("field mismatch", k)
    assert _mineral_rows(dec) == _mineral_rows(orig), "rows mismatch"
    assert dec["names"] == sorted(orig["names"]), "names mismatch"


# ── 命令行入口 ──────────────────────────────────────────────────────────

def _gzip_size(path):
    import gzip
    with open(path, "rb") as f:
        return len(gzip.compress(f.read(), 6))


def main():
    for path in POLY_FILES:
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
        if "v" in data:
            print("skip (already compact):", os.path.relpath(path, ROOT))
            continue
        before = os.path.getsize(path)
        comp = encode_polygons(data)
        check_polygons(data, comp)
        with open(path, "w", encoding="utf-8") as f:
            json.dump(comp, f, ensure_ascii=False, separators=(",", ":"))
        after = os.path.getsize(path)
        print(f"{os.path.relpath(path, ROOT)}: {before/1e6:.2f} MB -> {after/1e6:.2f} MB (gzip {_gzip_size(path)/1e6:.2f} MB)")

    with open(MINERAL_FILE, encoding="utf-8") as f:
        data = json.load(f)
    if "v" in data:
        print("skip (already compact):", os.path.relpath(MINERAL_FILE, ROOT))
        return
    before = os.path.getsize(MINERAL_FILE)
    comp = encode_minerals(data)
    check_minerals(data, comp)
    with open(MINERAL_FILE, "w", encoding="utf-8") as f:
        json.dump(comp, f, ensure_ascii=False, separators=(",", ":"))
    after = os.path.getsize(MINERAL_FILE)
    print(f"{os.path.relpath(MINERAL_FILE, ROOT)}: {before/1e6:.2f} MB -> {after/1e6:.2f} MB (gzip {_gzip_size(MINERAL_FILE)/1e6:.2f} MB)")


if __name__ == "__main__":
    sys.exit(main())
