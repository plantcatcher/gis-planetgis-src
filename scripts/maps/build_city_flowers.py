#!/usr/bin/env python3
"""构建「中国省市花地图」数据。

输入：
  _g/city_flowers_raw.md              市花原始表（百度百科《市花》，2026-12-03 抓取）
  public/maps/nearest/data/nearest.json  437 城中心点（GCJ-02 近似）
  public/maps/_shared/china-provinces.json 省级边界（含 adcode / center）

输出：
  public/maps/cn-city-flowers/data/flowers.json

用法：python scripts/maps/build_city_flowers.py
"""
from __future__ import annotations

import json
import os
import re
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RAW = os.path.join(ROOT, "_g", "city_flowers_raw.md")
NEAREST = os.path.join(ROOT, "public", "maps", "nearest", "data", "nearest.json")
PROVINCES = os.path.join(ROOT, "public", "maps", "_shared", "china-provinces.json")
OUT = os.path.join(ROOT, "public", "maps", "cn-city-flowers", "data", "flowers.json")

# 省花 / 直辖市市花 / 自治区区花，来源：百度百科《省花》中国省区列表（34 条）。
# note 只记来源页正文自己提出的情况，不额外推断。
PROVINCE_FLOWERS = [
    ("北京市", "月季、菊花", ""),
    ("天津市", "月季", ""),
    ("上海市", "白玉兰", ""),
    ("重庆市", "山茶花", ""),
    ("香港特别行政区", "洋紫荆", ""),
    ("澳门特别行政区", "荷花", ""),
    ("河北省", "太平花", ""),
    ("山西省", "榆叶梅", ""),
    ("内蒙古自治区", "马兰", ""),
    ("辽宁省", "天女花", ""),
    ("吉林省", "君子兰", ""),
    ("黑龙江省", "丁香", ""),
    ("山东省", "牡丹", ""),
    ("江苏省", "茉莉", ""),
    ("安徽省", "紫薇、黄山杜鹃", ""),
    ("浙江省", "兰花", ""),
    ("江西省", "映山红", ""),
    ("福建省", "水仙", ""),
    ("台湾省", "蝴蝶兰", ""),
    ("河南省", "腊梅", ""),
    ("湖北省", "梅花", ""),
    ("湖南省", "芙蓉", "来源页另记 2017 年曾推选杜鹃花为候选，表中仍列芙蓉"),
    ("广东省", "木棉", ""),
    ("广西壮族自治区", "桂花", ""),
    ("陕西省", "百合", ""),
    ("青海省", "郁金香", ""),
    ("四川省", "木芙蓉", "来源页另记 2016 年省花评选中杜鹃花投票领先，表中仍列木芙蓉"),
    ("海南省", "三角梅", "2013 年经公众投票、省政府批准确定"),
    ("甘肃省", "郁金香", ""),
    ("贵州省", "杜鹃", ""),
    ("新疆维吾尔自治区", "雪莲花", "来源页正文记为尚未正式确立，雪莲花为通行代表花卉"),
    ("西藏自治区", "龙胆、报春花", ""),
    ("云南省", "山茶花", ""),
    ("宁夏回族自治区", "马兰花", ""),
]

SHORT = {
    "北京市": "北京", "天津市": "天津", "上海市": "上海", "重庆市": "重庆",
    "香港特别行政区": "香港", "澳门特别行政区": "澳门",
    "内蒙古自治区": "内蒙古", "广西壮族自治区": "广西", "西藏自治区": "西藏",
    "宁夏回族自治区": "宁夏", "新疆维吾尔自治区": "新疆",
}

# 同义名归并：只做来源页里明显同一植物的写法差异（括号别名、俗名、地方名）。
ALIAS = {
    "茶花": "山茶花", "云南山茶花": "山茶花", "玉茗花": "山茶花", "耐冬": "山茶花",
    "山茶": "山茶花", "铁山兰": "兰花", "建兰": "兰花", "铁山兰（兰花）": "兰花",
    "叶子花": "三角梅", "宝巾花": "三角梅", "簕杜鹃": "三角梅",
    "莲花": "荷花", "荷": "荷花",
    "映山红": "杜鹃花", "杜鹃": "杜鹃花", "兴安杜鹃": "杜鹃花", "金达莱": "杜鹃花",
    "三清杜鹃": "杜鹃花", "黄山杜鹃": "杜鹃花", "高山杜鹃": "杜鹃花",
    "玉兰花": "白玉兰", "玉兰": "白玉兰", "黄桷兰": "白玉兰", "白兰花": "白玉兰",
    "马蔺": "马兰花", "马兰": "马兰花",
    "一串红": "一串红", "红景天": "红景天",
    "蝴蝶兰": "蝴蝶兰", "君子兰": "君子兰",
    "金凤花": "凤凰花", "凤凰木": "凤凰花",
    "芙蓉花": "木芙蓉", "芙蓉": "木芙蓉",
    "洋紫荆": "洋紫荆", "紫荆": "紫荆",
    "刺桐": "刺桐花", "红柳": "红柳", "火棘": "火棘",
    "腊梅": "腊梅", "蜡梅": "腊梅",
    "铁山兰（兰花）": "兰花",
}


def short_prov(name: str) -> str:
    if name in SHORT:
        return SHORT[name]
    return name.removesuffix("省")


def main_flower(raw: str) -> str:
    """取第一个花名，去掉括号里的别名说明。"""
    first = raw.split("、")[0].strip()
    first = re.sub(r"（[^）]*）", "", first).strip()
    return first


def key_of(name: str) -> str:
    return ALIAS.get(name, name)


def parse_raw() -> list[dict]:
    out, prov = [], ""
    with open(RAW, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#"):
                if line.startswith("## "):
                    prov = line[3:].strip()
                continue
            if "|" not in line:
                continue
            city, flower = [x.strip() for x in line.split("|", 1)]
            if not city or not flower or flower == "未确定":
                continue  # 未确立市花的城市不落点，详情文章统一说明
            out.append({
                "name": city,
                "prov": prov,
                "flower": flower,
                "key": key_of(main_flower(flower)),
            })
    return out


# nearest.json 只收 437 座有门店数据的城市；港澳台与部分县级市另补中心点（WGS84）。
EXTRA_COORDS = {
    ("香港", "香港"): [114.1694, 22.3193], ("澳门", "澳门"): [113.5439, 22.1987],
    ("台北", "台湾"): [121.5654, 25.0330], ("新北", "台湾"): [121.4620, 25.0070],
    ("桃园", "台湾"): [121.2982, 24.9937], ("台中", "台湾"): [120.6840, 24.1477],
    ("台南", "台湾"): [120.3014, 23.0008], ("高雄", "台湾"): [120.3014, 22.6273],
    ("基隆", "台湾"): [121.7405, 25.1304], ("新竹", "台湾"): [120.9680, 24.8065],
    ("嘉义", "台湾"): [120.4518, 23.4801], ("宜兰", "台湾"): [121.7380, 24.6965],
    ("苗栗", "台湾"): [120.8215, 24.5600], ("彰化", "台湾"): [120.5390, 24.0780],
    ("南投", "台湾"): [120.6850, 23.9180], ("屏东", "台湾"): [120.5050, 22.2000],
    ("台东", "台湾"): [121.1480, 22.7560], ("花莲", "台湾"): [121.6090, 23.9770],
}


def poly_centroid(geom: dict) -> list[float]:
    """取 GeoJSON 面要素最大环的面积质心。县级边界文件不带 center，用它代替。"""
    polys = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
    best, best_area = None, -1.0
    for poly in polys:
        ring = poly[0]
        a = cx = cy = 0.0
        for i in range(len(ring) - 1):
            x1, y1 = ring[i]
            x2, y2 = ring[i + 1]
            f = x1 * y2 - x2 * y1
            a += f
            cx += (x1 + x2) * f
            cy += (y1 + y2) * f
        if abs(a) > best_area:
            best_area, best = abs(a), [cx / (3 * a), cy / (3 * a)] if abs(a) > 1e-12 else ring[0]
    return [round(best[0], 6), round(best[1], 6)]


def main() -> None:
    cities = parse_raw()
    near = json.load(open(NEAREST, encoding="utf-8"))
    coords = {}
    for name, prov, lng, lat in near["cities"]:
        coords[(name, prov)] = [lng, lat]

    # 县级市中心点：cn-adcode 的县级边界文件里有标注中心，按名字建立索引。
    county_dir = os.path.join(ROOT, "public", "maps", "cn-adcode", "data", "counties")
    for fn in os.listdir(county_dir):
        if not fn.endswith(".json"):
            continue
        fc = json.load(open(os.path.join(county_dir, fn), encoding="utf-8"))
        for f in fc.get("features", []):
            p = f["properties"]
            if not p.get("name") or not f.get("geometry"):
                continue
            # 县级边界只有 adcode / name / level，没有 center，用最大面质心代替。
            c = poly_centroid(f["geometry"])
            coords.setdefault((p["name"].removesuffix("市"), ""), c)
            coords.setdefault((p["name"], ""), c)

    pgeo = json.load(open(PROVINCES, encoding="utf-8"))
    pcenter = {f["properties"]["name"]: f["properties"].get("centroid") or f["properties"].get("center")
               for f in pgeo["features"]}
    padcode = {f["properties"]["name"]: f["properties"]["adcode"] for f in pgeo["features"]}
    prefcodes = json.load(open(os.path.join(ROOT, "public", "maps", "cn-adcode", "data", "prefectures.geojson"), encoding="utf-8"))
    pref_names = {f["properties"]["name"].removesuffix("市") for f in prefcodes["features"]}

    # 城市名去掉「市」后缀后与 nearest 的城市中心点匹配；自治区/直辖市用简称。
    miss = []
    for c in cities:
        nm = c["name"].removesuffix("市")
        special = c["name"].replace("特别行政区", "")
        pv = short_prov(c["prov"])
        hit = (coords.get((c["name"], pv)) or coords.get((nm, pv))
               or coords.get((c["name"], "")) or coords.get((nm, ""))
               or EXTRA_COORDS.get((c["name"], pv)) or EXTRA_COORDS.get((nm, pv))
               or EXTRA_COORDS.get((special, pv)))
        if hit:
            c["lng"], c["lat"] = hit
        else:
            miss.append((c["name"], c["prov"]))

        if c["name"] in ("香港特别行政区", "澳门特别行政区"):
            c["level"] = "特别行政区"
        elif c["prov"] in ("北京市", "天津市", "上海市", "重庆市"):
            c["level"] = "直辖市"
        elif c["prov"] == "台湾省":
            c["level"] = "台湾省城市"
        elif nm in pref_names:
            c["level"] = "地级市"
        else:
            c["level"] = "县级市"

    provinces = []
    for name, flowers, note in PROVINCE_FLOWERS:
        adcode = padcode.get(name)
        if adcode is None:
            raise SystemExit(f"省界数据缺 {name}")
        provinces.append({
            "adcode": adcode,
            "name": name,
            "flowers": flowers.split("、"),
            "note": note,
            "center": pcenter.get(name),
        })

    data = {
        "updated": "2026-12-03",
        "sources": {
            "city": "百度百科《市花》词条，https://baike.baidu.com/item/市花/8505843",
            "province": "百度百科《省花》词条中国省区列表，https://baike.baidu.com/item/省花/10840009",
            "coord": "站内 nearest.json 城市中心点（高德 GCJ-02 口径）",
            "boundary": "DataV.GeoAtlas 省级边界，CGCS2000 ≈ WGS84",
        },
        "provinces": provinces,
        "cities": cities,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))

    print(f"城市 {len(cities)}，省级 {len(provinces)}")
    print("未匹配坐标：", len(miss))
    for x in miss:
        print("  ", x[0], x[1])
    print("花种 Top 15：")
    for k, v in Counter(c["key"] for c in cities).most_common(15):
        print(f"  {k}: {v}")
    print("输出：", OUT, os.path.getsize(OUT), "bytes")


if __name__ == "__main__":
    main()
