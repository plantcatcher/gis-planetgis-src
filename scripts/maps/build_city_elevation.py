"""从 Open-Meteo 高程 API 采样城市中心海拔。

数据源：Open-Meteo Elevation API（Copernicus DEM GLO-90，约 90 米网格）。
输入：public/maps/nearest/data/nearest.json（GCJ-02 城市中心点）。
输出：public/maps/cn-city-elevation/data/elevations.json。

口径：城市中心点近似海拔，非官方公布值，不代表全市平均海拔。
旧版 DEM（0.079° 网格）已弃用：吐鲁番采到 438 米、舟山为负，误差过大。
"""
import json
import math
import os
import time
import urllib.request
from pathlib import Path

for _k in ("HTTP_PROXY", "HTTPS_PROXY", "http_proxy", "https_proxy"):
    os.environ.pop(_k, None)

ROOT = Path(__file__).resolve().parents[2]
CITY_FILE = ROOT / "public/maps/nearest/data/nearest.json"
OUT = ROOT / "public/maps/cn-city-elevation/data/elevations.json"

# nearest.json 只覆盖大陆。港澳台用城市中心 WGS84 近似点补入，采样口径一致。
# 这四条坐标已经是 WGS84，不能再做 GCJ-02 反解。
EXTRA_CITIES = [
    ("香港", "香港", 114.1694, 22.3193),
    ("澳门", "澳门", 113.5439, 22.1987),
    ("台北", "台湾", 121.5654, 25.0330),
    ("高雄", "台湾", 120.3014, 22.6273),
]
EXTRA_NAMES = {x[0] for x in EXTRA_CITIES}

A = 6378245.0
EE = 0.00669342162296594323
PI = math.pi


def _tlat(x, y):
    ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * math.sqrt(abs(x))
    ret += (20.0 * math.sin(6.0 * x * PI) + 20.0 * math.sin(2.0 * x * PI)) * 2.0 / 3.0
    ret += (20.0 * math.sin(y * PI) + 40.0 * math.sin(y / 3.0 * PI)) * 2.0 / 3.0
    ret += (160.0 * math.sin(y / 12.0 * PI) + 320.0 * math.sin(y * PI / 30.0)) * 2.0 / 3.0
    return ret


def _tlng(x, y):
    ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * math.sqrt(abs(x))
    ret += (20.0 * math.sin(6.0 * x * PI) + 20.0 * math.sin(2.0 * x * PI)) * 2.0 / 3.0
    ret += (20.0 * math.sin(x * PI) + 40.0 * math.sin(x / 3.0 * PI)) * 2.0 / 3.0
    ret += (150.0 * math.sin(x / 12.0 * PI) + 300.0 * math.sin(x / 30.0 * PI)) * 2.0 / 3.0
    return ret


def wgs_to_gcj(lng, lat):
    dlat = _tlat(lng - 105.0, lat - 35.0)
    dlng = _tlng(lng - 105.0, lat - 35.0)
    rad = lat / 180.0 * PI
    magic = 1.0 - EE * math.sin(rad) ** 2
    sq = math.sqrt(magic)
    dlat = dlat * 180.0 / ((A * (1 - EE)) / (magic * sq) * PI)
    dlng = dlng * 180.0 / (A / sq * math.cos(rad) * PI)
    return lng + dlng, lat + dlat


def gcj_to_wgs(lng, lat):
    w = (lng, lat)
    for _ in range(6):
        g = wgs_to_gcj(*w)
        w = (w[0] - (g[0] - lng), w[1] - (g[1] - lat))
    return w


def level_of(e):
    if e < 0:
        return "below"
    if e < 200:
        return "plain"
    if e < 500:
        return "hill"
    if e < 1000:
        return "highland"
    if e < 2000:
        return "plateau"
    return "summit"


def clean_cities(rows):
    """剔除省份名条目与「直辖县」，简称 / 全称重叠的只留短名。"""
    municipalities = {"北京", "天津", "上海", "重庆"}
    out = []
    for name, prov, lng, lat in rows:
        if name == prov and name not in municipalities:
            continue
        if "直辖县" in name:
            continue
        out.append([name, prov, lng, lat])
    names = {x[0] for x in out}
    suffixes = ("藏族", "回族", "蒙古族", "彝族", "维吾尔", "壮族", "朝鲜族",
                "白族", "傣族", "傈僳族", "哈尼族", "土家族", "苗族", "侗族")

    def short(n):
        for suf in suffixes:
            p = n.find(suf + "自治州")
            if p > 0:
                return n[:p]
        for tail in ("自治州", "地区", "盟"):
            if n.endswith(tail) and len(n) > len(tail):
                return n[:-len(tail)]
        return n

    seen = set()
    kept = []
    for row in out:
        s = short(row[0])
        if s != row[0] and s in names:
            continue
        key = (s, row[1])
        if key in seen:
            continue
        seen.add(key)
        row[0] = s
        kept.append(row)
    return kept


def fetch_elevations(points):
    """points: [(lng, lat), ...] WGS84。返回海拔数组，批量 90 个。"""
    result = []
    for i in range(0, len(points), 90):
        batch = points[i:i + 90]
        lats = ",".join("%.6f" % p[1] for p in batch)
        lons = ",".join("%.6f" % p[0] for p in batch)
        url = "https://api.open-meteo.com/v1/elevation?latitude=" + lats + "&longitude=" + lons
        for attempt in range(3):
            try:
                req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=30) as r:
                    data = json.loads(r.read().decode("utf-8"))
                result.extend(data["elevation"])
                break
            except Exception:
                if attempt == 2:
                    raise
                time.sleep(1.5)
        print("fetched", min(i + 90, len(points)), "/", len(points))
    return result


def main():
    near = json.loads(CITY_FILE.read_text(encoding="utf-8"))
    rows = clean_cities(near["cities"]) + [list(x) for x in EXTRA_CITIES]
    wgs = [(r[2], r[3]) if r[0] in EXTRA_NAMES else gcj_to_wgs(r[2], r[3]) for r in rows]
    elevs = fetch_elevations(wgs)

    cities = []
    for row, e in zip(rows, elevs):
        name, prov, glng, glat = row
        cities.append({
            "name": name,
            "prov": prov,
            "lng": glng,
            "lat": glat,
            "elev": int(round(e)),
            "level": level_of(e),
        })
    cities.sort(key=lambda x: -x["elev"])

    out = {
        "updated": "2026-12-03",
        "crs": "GCJ-02",
        "source": "Open-Meteo Elevation API（Copernicus DEM GLO-90，约 90 米网格）",
        "note": "城市中心点近似海拔，非官方公布值；不代表全市平均海拔。高原城市与城区起伏大的城市误差较大。中国香港、中国澳门、中国台湾 4 城用 WGS84 城市中心点补入，其余城市从 GCJ-02 反解。",
        "levels": {
            "below": "低于海平面",
            "plain": "0—200 米·低海拔",
            "hill": "200—500 米·丘陵",
            "highland": "500—1000 米·高原过渡",
            "plateau": "1000—2000 米·高原",
            "summit": "2000 米以上·高山",
        },
        "cities": cities,
    }
    OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print("cities", len(cities))
    print("top20", [(c["name"], c["prov"], c["elev"]) for c in cities[:20]])
    print("bottom10", [(c["name"], c["prov"], c["elev"]) for c in cities[-10:]])
    from collections import Counter
    print("levels", Counter(c["level"] for c in cities))


if __name__ == "__main__":
    main()
