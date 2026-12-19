#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""全球 Costco（开市客）分布图 · 数据生成
==============================================================================
把人工核对过的门店数/首店年份整理成地图应用直接消费的三份数据：

  public/maps/world-costco/data/stores.geojson   市场气泡点（WGS84 代表点）
  public/maps/world-costco/data/markets.json     目录 / 排行榜 / 时间轴 / meta
  public/maps/world-costco/data/us-states.geojson 美国各州密度面（复用 usa-regions 边界）
  public/maps/world-costco/data/us-bubbles.geojson 美国各州气泡点

数据口径
--------
* 门店数：Costco FY2026 10-K（截至 2026-08-30）全球 939 家仓储会员店，
  逐国/地区转录后求和一致；美国(含波多黎各) 647 家。
* 美国各州：Costco 官网「Warehouses By State」页面快照，合计 637 家
  （含波多黎各、华盛顿特区），与财年末 647 家存在 10 家时点差异，
  两套口径在图内与文章里都明确标注，不混用。
* 首店年份：Costco 投资者关系官方发展大事记为主，个别市场用公开报道补齐。
* 合规：按一个中国原则，中国大陆 7 家 + 中国台湾 14 家合并为一个「中国」市场，
  首店年份取大陆 2019 口径并在 note 中写明；国界数据已将台湾并入中国。
* 坐标为市场/州代表点（地理中心或首店城市），不是逐店门址。

用法： python3 scripts/build_world_costco.py
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "maps", "world-costco", "data")

# ── 市场：count 来自 FY2026 10-K，year 来自官方大事记 ──────────────────────
# (iso, zh, en, continent_zh, continent_en, count, year, yearSrc, lng, lat, note_zh, note_en)
MARKETS = [
    ("US", "美国", "United States", "北美洲", "North America", 647, 1983, "official", -98.5, 39.5,
     "1983-09 西雅图首店；含波多黎各 5 家，覆盖 47 州 + 华盛顿特区；Price Club 前身始于 1976 年圣迭戈",
     "First warehouse Seattle, Sep 1983; includes 5 in Puerto Rico; 47 states + Washington, DC; predecessor Price Club began 1976 in San Diego"),
    ("CA", "加拿大", "Canada", "北美洲", "North America", 115, 1985, "official", -106.3, 56.0,
     "1985 年不列颠哥伦比亚省本拿比首店，为美国之外第一个市场",
     "First warehouse outside the US: Burnaby, British Columbia, 1985"),
    ("MX", "墨西哥", "Mexico", "北美洲", "North America", 43, 1992, "official", -102.5, 23.5,
     "1992 年 Price Club 墨西哥城首店，合并后延续为 Costco 市场",
     "First Price Club in Mexico City, 1992; continued as a Costco market after the merger"),
    ("JP", "日本", "Japan", "亚洲", "Asia", 37, 1999, "official", 138.0, 37.0,
     "1999-04-23 福冈县久山町首店（久山仓库店）",
     "First warehouse in Hisayama, Fukuoka, 1999-04-23"),
    ("GB", "英国", "United Kingdom", "欧洲", "Europe", 29, 1993, "official", -2.0, 53.0,
     "1993 年埃塞克斯郡 West Thurrock 首店，为欧洲起点",
     "First European warehouse at West Thurrock, Essex, 1993"),
    ("KR", "韩国", "South Korea", "亚洲", "Asia", 20, 1994, "official", 127.8, 36.3,
     "1994-10 首尔开出亚洲第一家 Costco 卖场",
     "First Asian Costco opened in Seoul, Oct 1994"),
    ("AU", "澳大利亚", "Australia", "大洋洲", "Oceania", 15, 2009, "official", 134.0, -25.0,
     "2009-08 墨尔本 Docklands 首店",
     "First warehouse at Docklands, Melbourne, Aug 2009"),
    ("CN", "中国", "China", "亚洲", "Asia", 21, 2019, "official", 104.0, 35.0,
     "中国大陆 7 家（2019-08 上海闵行首店）+ 中国台湾 14 家（1997-01 高雄首店）；按一个中国原则合并，首店年份取大陆口径",
     "7 in mainland China (first Shanghai Minhang, Aug 2019) + 14 in Taiwan, China (first Kaohsiung, Jan 1997); combined under the one-China principle; first-year uses the mainland date"),
    ("ES", "西班牙", "Spain", "欧洲", "Europe", 5, 2014, "official", -3.7, 40.2,
     "2014 年塞维利亚首店，为南欧起点",
     "First warehouse in Seville, 2014"),
    ("FR", "法国", "France", "欧洲", "Europe", 3, 2017, "official", 2.5, 46.8,
     "2017-06 Villebon-sur-Yvette 首店，2021-12 第二家 Pontault-Combault",
     "First warehouse Villebon-sur-Yvette, Jun 2017; second Pontault-Combault, Dec 2021"),
    ("SE", "瑞典", "Sweden", "欧洲", "Europe", 2, 2022, "official", 15.0, 62.0,
     "2022 年斯德哥尔摩北部 Arninge（Täby）首店",
     "First warehouse at Arninge, Täby (north of Stockholm), 2022"),
    ("IS", "冰岛", "Iceland", "欧洲", "Europe", 1, 2017, "official", -19.0, 64.9,
     "2017-05 雷克雅未克首店，欧洲最西端市场",
     "First warehouse in Reykjavík, May 2017; westernmost European market"),
    ("NZ", "新西兰", "New Zealand", "大洋洲", "Oceania", 1, 2022, "official", 172.0, -41.0,
     "2022 年奥克兰 Westgate 首店",
     "First warehouse at Westgate, Auckland, 2022"),
]

TOTAL = sum(m[5] for m in MARKETS)
assert TOTAL == 939, f"全球合计应为 939，实际 {TOTAL}"

# ── 美国各州（Costco 官网按州列表快照，637 家）────────────────────────────
# (iso, zh, en, region_zh, region_en, count, lng, lat)
US_STATES = [
    ("AL", "阿拉巴马州", "Alabama", "南部", "South", 5, -86.8, 32.8),
    ("AK", "阿拉斯加州", "Alaska", "西部", "West", 5, -152.0, 64.0),
    ("AZ", "亚利桑那州", "Arizona", "西部", "West", 19, -111.7, 34.3),
    ("AR", "阿肯色州", "Arkansas", "南部", "South", 1, -92.4, 34.9),
    ("CA", "加利福尼亚州", "California", "西部", "West", 136, -119.5, 37.2),
    ("CO", "科罗拉多州", "Colorado", "西部", "West", 17, -105.5, 39.0),
    ("CT", "康涅狄格州", "Connecticut", "东北部", "Northeast", 8, -72.7, 41.6),
    ("DE", "特拉华州", "Delaware", "南部", "South", 1, -75.5, 39.0),
    ("FL", "佛罗里达州", "Florida", "南部", "South", 35, -81.7, 27.7),
    ("GA", "佐治亚州", "Georgia", "南部", "South", 17, -82.9, 32.2),
    ("HI", "夏威夷州", "Hawaii", "西部", "West", 8, -155.6, 19.9),
    ("ID", "爱达荷州", "Idaho", "西部", "West", 8, -114.6, 44.4),
    ("IL", "伊利诺伊州", "Illinois", "中西部", "Midwest", 23, -89.0, 40.0),
    ("IN", "印第安纳州", "Indiana", "中西部", "Midwest", 9, -86.3, 40.3),
    ("IA", "艾奥瓦州", "Iowa", "中西部", "Midwest", 4, -93.0, 42.0),
    ("KS", "堪萨斯州", "Kansas", "中西部", "Midwest", 4, -98.4, 38.5),
    ("KY", "肯塔基州", "Kentucky", "南部", "South", 4, -85.6, 37.8),
    ("LA", "路易斯安那州", "Louisiana", "南部", "South", 4, -92.0, 31.1),
    ("ME", "缅因州", "Maine", "东北部", "Northeast", 1, -69.3, 45.3),
    ("MD", "马里兰州", "Maryland", "南部", "South", 11, -76.8, 39.0),
    ("MA", "马萨诸塞州", "Massachusetts", "东北部", "Northeast", 7, -71.4, 42.4),
    ("MI", "密歇根州", "Michigan", "中西部", "Midwest", 18, -85.6, 44.3),
    ("MN", "明尼苏达州", "Minnesota", "中西部", "Midwest", 14, -94.7, 46.7),
    ("MS", "密西西比州", "Mississippi", "南部", "South", 1, -89.4, 32.3),
    ("MO", "密苏里州", "Missouri", "中西部", "Midwest", 8, -92.5, 37.8),
    ("MT", "蒙大拿州", "Montana", "西部", "West", 5, -110.5, 46.9),
    ("NE", "内布拉斯加州", "Nebraska", "中西部", "Midwest", 4, -99.8, 41.5),
    ("NV", "内华达州", "Nevada", "西部", "West", 8, -116.6, 39.3),
    ("NH", "新罕布什尔州", "New Hampshire", "东北部", "Northeast", 1, -71.6, 43.2),
    ("NJ", "新泽西州", "New Jersey", "东北部", "Northeast", 20, -74.7, 40.2),
    ("NM", "新墨西哥州", "New Mexico", "西部", "West", 3, -106.0, 34.5),
    ("NY", "纽约州", "New York", "东北部", "Northeast", 21, -75.5, 43.2),
    ("NC", "北卡罗来纳州", "North Carolina", "南部", "South", 10, -79.2, 35.8),
    ("ND", "北达科他州", "North Dakota", "中西部", "Midwest", 2, -101.0, 47.5),
    ("OH", "俄亥俄州", "Ohio", "中西部", "Midwest", 13, -82.9, 40.4),
    ("OK", "俄克拉何马州", "Oklahoma", "南部", "South", 4, -97.5, 35.5),
    ("OR", "俄勒冈州", "Oregon", "西部", "West", 13, -120.6, 43.8),
    ("PA", "宾夕法尼亚州", "Pennsylvania", "东北部", "Northeast", 12, -77.2, 41.2),
    ("PR", "波多黎各", "Puerto Rico", "海外领地", "Territory", 5, -66.5, 18.2),
    ("SC", "南卡罗来纳州", "South Carolina", "南部", "South", 7, -81.0, 33.9),
    ("SD", "南达科他州", "South Dakota", "中西部", "Midwest", 1, -100.2, 44.4),
    ("TN", "田纳西州", "Tennessee", "南部", "South", 9, -86.6, 35.5),
    ("TX", "得克萨斯州", "Texas", "南部", "South", 49, -99.9, 31.0),
    ("UT", "犹他州", "Utah", "西部", "West", 16, -111.1, 39.3),
    ("VT", "佛蒙特州", "Vermont", "东北部", "Northeast", 1, -72.6, 44.6),
    ("VA", "弗吉尼亚州", "Virginia", "南部", "South", 18, -78.9, 37.5),
    ("WA", "华盛顿州", "Washington", "西部", "West", 33, -120.5, 47.4),
    ("WI", "威斯康星州", "Wisconsin", "中西部", "Midwest", 13, -89.7, 44.6),
    ("DC", "华盛顿特区", "Washington, DC", "南部", "South", 1, -77.0, 38.9),
]
US_TOTAL = sum(s[5] for s in US_STATES)
assert US_TOTAL == 637, f"美国各州快照合计应为 637，实际 {US_TOTAL}"


def feature(lng, lat, props):
    return {"type": "Feature", "geometry": {"type": "Point", "coordinates": [lng, lat]},
            "properties": props}


def build_markets():
    fc = {"type": "FeatureCollection", "features": []}
    rows = []
    cont = {}
    for iso, zh, en, cz, ce, count, year, ysrc, lng, lat, nzh, nen in MARKETS:
        share = round(count * 100.0 / TOTAL, 2)
        p = {"id": iso, "name": zh, "nameEn": en, "iso": iso,
             "continent": cz, "continentEn": ce, "count": count,
             "enterYear": year, "yearSrc": ysrc, "note": nzh, "noteEn": nen,
             "exited": False, "share": share}
        fc["features"].append(feature(lng, lat, p))
        rows.append({"name": zh, "nameEn": en, "iso": iso, "continent": cz,
                     "continentEn": ce, "count": count, "firstYear": year,
                     "yearSrc": ysrc, "lng": lng, "lat": lat, "note": nzh,
                     "noteEn": nen, "exited": False, "share": share})
        cont[cz] = cont.get(cz, 0) + count
    data = {
        "markets": rows,
        "continentCount": cont,
        "meta": {
            "total": TOTAL, "activeMarkets": len(rows), "exitedMarkets": 0,
            "continents": len(cont), "yearMin": 1983, "yearMax": 2026,
            "updated": "2026-09-24",
            "source": "Costco FY2026 Form 10-K (as of 2026-08-30); first warehouse years from Costco investor-relations timeline",
        },
    }
    return fc, data


def build_us():
    bubbles = {"type": "FeatureCollection", "features": []}
    for iso, zh, en, rz, re_, count, lng, lat in US_STATES:
        bubbles["features"].append(feature(lng, lat, {
            "id": "US-" + iso, "name": zh, "nameEn": en, "iso": iso,
            "region": rz, "regionEn": re_, "count": count,
            "share": round(count * 100.0 / US_TOTAL, 2),
        }))
    # 州界多边形：复用 usa-regions 已切好的边界，挂上 costcoCount
    src = os.path.join(ROOT, "public", "maps", "usa-regions", "data", "provinces.geojson")
    fills = {"type": "FeatureCollection", "features": []}
    by_iso = {s[0]: s for s in US_STATES}
    with open(src, encoding="utf-8") as f:
        geo = json.load(f)
    for feat in geo["features"]:
        iso = (feat["properties"].get("iso") or "").replace("US-", "")
        if iso not in by_iso:
            continue
        s = by_iso[iso]
        feat["properties"] = {
            "name": s[1], "nameEn": s[2], "iso": iso,
            "region": s[3], "regionEn": s[4], "costcoCount": s[5],
        }
        fills["features"].append(feat)
    # 50 州边界里只有 47 州 + DC 有门店；波多黎各无多边形，只保留气泡点。
    assert len(fills["features"]) >= 48, f"州界要素过少：{len(fills['features'])}"
    return bubbles, fills


def build_country_fills(stores_fc):
    """复用 world-walmart 的 Natural Earth 国界（已按一个中国原则合并台湾），改挂 Costco 数字。"""
    src = os.path.join(ROOT, "public", "maps", "world-walmart", "data", "country-fills.geojson")
    by_iso = {f["properties"]["iso"]: f["properties"]["count"] for f in stores_fc["features"]}
    with open(src, encoding="utf-8") as f:
        geo = json.load(f)
    for feat in geo["features"]:
        p = feat["properties"]
        iso = p.get("mktIso") or ""
        p["storeCount"] = by_iso.get(iso, 0)
        p["costcoIso"] = iso
    return geo


def main():
    os.makedirs(OUT, exist_ok=True)
    stores, markets = build_markets()
    us_bubbles, us_fills = build_us()
    countries = build_country_fills(stores)
    for name, obj in [
        ("stores.geojson", stores), ("markets.json", markets),
        ("us-states.geojson", us_fills), ("us-bubbles.geojson", us_bubbles),
        ("country-fills.geojson", countries),
    ]:
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
        print(f"{name}: {os.path.getsize(os.path.join(OUT, name)) / 1024:.1f} KB")
    print(f"全球 {TOTAL} 家 / {len(markets['markets'])} 个市场；美国各州快照 {US_TOTAL} 家")


if __name__ == "__main__":
    main()
