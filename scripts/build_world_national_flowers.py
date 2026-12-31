#!/usr/bin/env python3
"""构建「世界国花版图」数据。

输入：
  scripts/world_national_flowers_data.py     国花数据表（中英维基等核对）
  public/maps/world-developed-countries/data/country-fills.geojson  站内合规 110m 国界底图
                                                                    （台湾已并入中国，不单列）

输出：
  public/maps/world-national-flowers/data/flowers.json
  public/maps/world-national-flowers/data/countries.geojson
  public/maps/world-national-flowers/data/points.geojson
  public/maps/world-national-flowers/data/meta.json

用法：python3 scripts/build_world_national_flowers.py
"""
from __future__ import annotations

import hashlib
import json
import os
import sys
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from world_national_flowers_data import (  # noqa: E402
    EXTRA_POINTS,
    FLOWER_NAMES,
    FLOWER_PALETTE,
    RECORDS,
)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE_GEO = os.path.join(ROOT, "public", "maps", "world-developed-countries", "data", "country-fills.geojson")
OUTDIR = os.path.join(ROOT, "public", "maps", "world-national-flowers", "data")
UPDATED = "2027-01-01"

STATUS_ZH = {"official": "正式确立", "traditional": "传统通行", "disputed": "来源分歧", "none": "无正式国花"}
STATUS_EN = {"official": "Officially adopted", "traditional": "Traditional emblem", "disputed": "Sources differ", "none": "No official flower"}

# 底图中个别名称乱码修正与简称对齐；不改变几何与主权归属
NAME_FIX = {"北马其塞?": "北马其顿", "阿拉伯联合酋长国": "阿联酋"}
# 底图非主权要素，不进入国家统计
NON_SOVEREIGN = {"西撒哈拉", "福克兰群岛（马岛）", "北塞浦路斯", "格陵兰", "新喀里多尼亚", "索马里兰", "科索沃", "波多黎各"}


def color_of(key: str) -> str:
    h = hashlib.sha1(key.encode("utf-8")).digest()
    return FLOWER_PALETTE[int.from_bytes(h[:4], "big") % len(FLOWER_PALETTE)]


def center_of(geom: dict) -> list[float]:
    """取最大环的标注点，避免飞地/跨反子午线把中心拉偏。"""
    try:
        from shapely.geometry import shape
        g = shape(geom)
        polys = list(g.geoms) if g.geom_type == "MultiPolygon" else [g]
        largest = max(polys, key=lambda p: p.area)
        pt = largest.representative_point()
        return [round(pt.x, 3), round(pt.y, 3)]
    except Exception:
        xs, ys = [], []
        def walk(c):
            if isinstance(c[0], (int, float)):
                xs.append(c[0]); ys.append(c[1])
            else:
                for sub in c: walk(sub)
        walk(geom["coordinates"])
        return [round((min(xs) + max(xs)) / 2, 3), round((min(ys) + max(ys)) / 2, 3)]


def main() -> None:
    assert len(RECORDS) == len({r[1] for r in RECORDS}), "国家中文名重复"
    assert len(RECORDS) == len({r[0] for r in RECORDS}), "ISO3 重复"
    for r in RECORDS:
        assert r[7] in FLOWER_NAMES, f"未定义花种 key: {r[7]} ({r[1]})"
        assert r[8] in STATUS_ZH, f"未知口径: {r[8]} ({r[1]})"
        assert r[3] in ("亚洲", "欧洲", "非洲", "北美洲", "南美洲", "大洋洲"), r[1]

    by_name = {r[1]: r for r in RECORDS}
    base = json.load(open(BASE_GEO, encoding="utf-8"))
    assert not any("台湾" in f["properties"].get("name_zh", "") or f["properties"].get("iso3") == "TWN" for f in base["features"]), \
        "底图存在单列台湾要素，违反合规口径"

    features = []
    matched = set()
    for f in base["features"]:
        p = f["properties"]
        zh = NAME_FIX.get(p["name_zh"], p["name_zh"])
        if zh in NON_SOVEREIGN:
            continue
        r = by_name.get(zh)
        # 未收录国花/未定国花的国家仍保留在底图，按「无数据」显示
        if r:
            matched.add(zh)
            iso3, _, _, cont, flower_zh, flower_en, latin, key, status, year, note = r
            fname_zh, fname_en = FLOWER_NAMES[key]
            props = {
                "center": center_of(f["geometry"]),
                "iso3": iso3, "name_zh": zh, "name_en": r[2], "cont": cont,
                "flower": flower_zh, "flowerEn": flower_en, "latin": latin,
                "key": key, "fnameZh": fname_zh, "fnameEn": fname_en,
                "status": status, "statusZh": STATUS_ZH[status], "statusEn": STATUS_EN[status],
                "year": year, "note": note, "color": color_of(key),
                "hasFlower": status != "none", "isPoint": 0,
            }
        else:
            props = {
                "center": center_of(f["geometry"]),
                "iso3": p.get("iso3", ""), "name_zh": zh, "name_en": "", "cont": p.get("cont", ""),
                "flower": "", "flowerEn": "", "latin": "", "key": "",
                "fnameZh": "", "fnameEn": "", "status": "", "statusZh": "未收录",
                "statusEn": "Not listed", "year": "", "note": "本图未收录该国国花资料，留作底色。",
                "color": "", "hasFlower": False, "isPoint": 0,
            }
        features.append({"type": "Feature", "properties": props, "geometry": f["geometry"]})

    # 底图无面要素的小国，用代表点补齐
    points = []
    for r in RECORDS:
        zh = r[1]
        if zh in matched or r[0] not in EXTRA_POINTS:
            continue
        iso3, _, en, cont, flower_zh, flower_en, latin, key, status, year, note = r
        fname_zh, fname_en = FLOWER_NAMES[key]
        props = {
            "center": EXTRA_POINTS[r[0]],
            "iso3": iso3, "name_zh": zh, "name_en": en, "cont": cont,
            "flower": flower_zh, "flowerEn": flower_en, "latin": latin,
            "key": key, "fnameZh": fname_zh, "fnameEn": fname_en,
            "status": status, "statusZh": STATUS_ZH[status], "statusEn": STATUS_EN[status],
            "year": year, "note": note, "color": color_of(key),
            "hasFlower": status != "none", "isPoint": 1,
        }
        points.append({"type": "Feature", "properties": props,
                       "geometry": {"type": "Point", "coordinates": EXTRA_POINTS[r[0]]}})
        matched.add(zh)

    unmatched = [r[1] for r in RECORDS if r[1] not in matched]
    assert not unmatched, f"以下国家既无底图要素也无代表点: {unmatched}"

    countries = [f["properties"] for f in features] + [f["properties"] for f in points]
    countries.sort(key=lambda c: (c["cont"], c["name_zh"]))

    key_counts = Counter(c["key"] for c in countries if c["hasFlower"])
    cont_counts = Counter(c["cont"] for c in countries)
    status_counts = Counter(c["status"] for c in countries)
    shared_keys = {k: n for k, n in key_counts.items() if n >= 2}

    flower_keys = []
    for k, n in sorted(key_counts.items(), key=lambda kv: (-kv[1], kv[0])):
        zh, en = FLOWER_NAMES[k]
        flower_keys.append({"key": k, "zh": zh, "en": en, "count": n, "color": color_of(k)})

    meta = {
        "updated": UPDATED,
        "totalCountries": len(countries),
        "withFlower": sum(1 for c in countries if c["hasFlower"]),
        "flowerKinds": len(key_counts),
        "sharedKinds": len(shared_keys),
        "statusCounts": dict(status_counts),
        "contCounts": dict(cont_counts),
        "flowerKeys": flower_keys,
        "statusZh": STATUS_ZH,
        "statusEn": STATUS_EN,
    }

    data = {
        "updated": UPDATED,
        "sources": {
            "zh": "中文维基百科《国花》，https://zh.wikipedia.org/wiki/国花",
            "en": "英文维基百科 List of national flowers，https://en.wikipedia.org/wiki/List_of_national_flowers",
            "legacy": "360百科《世界各国国花》（旧口径对照），https://baike.so.com/doc/5866495-6079344.html",
            "boundary": "站内 Natural Earth 110m 国界底图（台湾已并入中国，港澳台不单列）",
        },
        "note": "国花口径分「正式确立 / 传统通行 / 来源分歧 / 无正式国花」四类；同义花名合并为花种 key，同花国家共用配色。",
        "countries": countries,
    }

    os.makedirs(OUTDIR, exist_ok=True)
    def dump(name, obj):
        with open(os.path.join(OUTDIR, name), "w", encoding="utf-8") as fp:
            json.dump(obj, fp, ensure_ascii=False, separators=(",", ":"))

    dump("flowers.json", data)
    dump("countries.geojson", {"type": "FeatureCollection", "features": features})
    dump("points.geojson", {"type": "FeatureCollection", "features": points})
    dump("meta.json", meta)

    print(f"国家/地区条目: {len(countries)}（面 {len(features)} + 代表点 {len(points)}）")
    print(f"有国花: {meta['withFlower']} | 花种归并: {meta['flowerKinds']} | 共享花种: {meta['sharedKinds']}")
    print("口径:", meta["statusCounts"])
    print("大洲:", meta["contCounts"])
    print("Top 10 花种:", [(x["zh"], x["count"]) for x in flower_keys[:10]])


if __name__ == "__main__":
    main()
