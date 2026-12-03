# -*- coding: utf-8 -*-
"""生成历代都城变迁地图数据。

口径：
1. 以「政权 + 都城 + 起止年」为一条记录。同一政权迁都，拆成多条。
2. 先秦（夏商周）年代为约数；前 841 年共和元年以后纪年确切。
3. 并立政权（三国、南北朝、辽金西夏、南宋）全部纳入，用 category 区分。
4. 建都时长 = end - start，跨公元前后的按年份直接相减，为约数。
5. 坐标用政权都城对应的现代城市中心点（GCJ-02），县级地点用近似坐标并标注。
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
NEAREST = ROOT / "public/maps/nearest/data/nearest.json"
OUT = ROOT / "public/maps/cn-ancient-capitals/data/capitals.json"

# 时代分组 → 配色（用于时间轴播放时的视觉区分）
# 配色为羊皮纸底图设计的古典色系：黛紫 / 靛青 / 松绿 / 赭黄 / 赭石 / 朱砂，
# 明度统一压低，保证在米黄纸面上与压暗卫星底图上都可读。
ERAS = [
    {"id": "preqin", "name": "先秦", "range": "约前 2070 — 前 221", "color": "#6f559c", "ink": "#5d4785"},
    {"id": "qinhan", "name": "秦汉", "range": "前 221 — 220", "color": "#2e6f96", "ink": "#255c7d"},
    {"id": "weijin", "name": "魏晋南北朝", "range": "220 — 581", "color": "#2a8069", "ink": "#216a57"},
    {"id": "suitang", "name": "隋唐五代", "range": "581 — 960", "color": "#a06f14", "ink": "#875c10"},
    {"id": "songjin", "name": "宋辽金西夏", "range": "907 — 1279", "color": "#b25c28", "ink": "#954c20"},
    {"id": "yuanqing", "name": "元明清", "range": "1271 — 1912", "color": "#a53a35", "ink": "#8a2f2b"},
]

# 政权、都城古名、现代城市、起始年、结束年、时代、类别、说明
# 类别：统一 / 并立 / 地方 / 先秦（用于图例与筛选）
ROWS = [
    # ---------------- 先秦 ----------------
    ("夏", "阳城", "登封", -2070, -1600, "preqin", "先秦", "夏代早期都城之一。夏代多次迁都，阳城、斟鄩、老丘等并存，年代为约数。"),
    ("商", "亳", "商丘", -1600, -1300, "preqin", "先秦", "商代早期都城。商代「前八后五」多次迁都，亳的地望有商丘、偃师等说。"),
    ("商", "殷", "安阳", -1300, -1046, "preqin", "先秦", "盘庚迁殷后商代晚期都城，即殷墟所在地。"),
    ("西周", "镐京", "西安", -1046, -771, "preqin", "先秦", "西周都城，与丰京合称丰镐。前 841 年共和元年中国始有确切纪年。"),
    ("东周", "洛邑", "洛阳", -770, -256, "preqin", "先秦", "周平王东迁后的都城，春秋战国两期共 515 年。"),

    # ---------------- 秦汉 ----------------
    ("秦", "咸阳", "咸阳", -221, -207, "qinhan", "统一", "秦统一六国后的都城。前 206 年秦亡。"),
    ("西汉", "长安", "西安", -202, 8, "qinhan", "统一", "汉高祖刘邦定都长安，汉长安城在今西安西北。"),
    ("新", "常安", "西安", 9, 23, "qinhan", "统一", "王莽新朝改长安为常安，仍以长安城为都。"),
    ("东汉", "洛阳", "洛阳", 25, 220, "qinhan", "统一", "汉光武帝刘秀定都洛阳，汉魏洛阳城在今洛阳东。"),

    # ---------------- 魏晋南北朝 ----------------
    ("魏", "洛阳", "洛阳", 220, 265, "weijin", "并立", "曹魏都城，三国之一。"),
    ("蜀", "成都", "成都", 221, 263, "weijin", "并立", "蜀汉都城，三国之一。"),
    ("吴", "建业", "南京", 229, 280, "weijin", "并立", "东吴都城，三国之一。南京建都之始。"),
    ("西晋", "洛阳", "洛阳", 265, 316, "weijin", "统一", "西晋都城。晋愍帝时曾迁长安。"),
    ("东晋", "建康", "南京", 317, 420, "weijin", "并立", "东晋都城，衣冠南渡后南方政治中心。"),
    ("北魏", "平城", "大同", 386, 493, "weijin", "统一", "北魏早期都城，孝文帝太和十七年迁洛阳。"),
    ("北魏", "洛阳", "洛阳", 493, 534, "weijin", "统一", "孝文帝迁都后的北魏都城。"),
    ("东魏", "邺", "临漳", 534, 550, "weijin", "并立", "东魏都城，邺城在今河北临漳。"),
    ("西魏", "长安", "西安", 535, 557, "weijin", "并立", "西魏都城。"),
    ("北齐", "邺", "临漳", 550, 577, "weijin", "并立", "北齐都城，沿袭东魏邺城。"),
    ("北周", "长安", "西安", 557, 581, "weijin", "并立", "北周都城。"),
    ("南朝宋", "建康", "南京", 420, 479, "weijin", "并立", "刘宋都城，南朝第一朝。"),
    ("南朝齐", "建康", "南京", 479, 502, "weijin", "并立", "南齐都城。"),
    ("南朝梁", "建康", "南京", 502, 557, "weijin", "并立", "梁朝都城。"),
    ("南朝陈", "建康", "南京", 557, 589, "weijin", "并立", "陈朝都城，南朝最后一朝。"),

    # ---------------- 隋唐五代 ----------------
    ("隋", "大兴", "西安", 581, 618, "suitang", "统一", "隋文帝建大兴城。炀帝时以洛阳为东都，行两京制。"),
    ("唐", "长安", "西安", 618, 907, "suitang", "统一", "唐长安城为当时世界最大城市之一。洛阳为东都。"),
    ("武周", "神都", "洛阳", 690, 705, "suitang", "统一", "武则天改洛阳为神都并迁都于此，唐中宗复辟后还都长安。"),
    ("后梁", "汴", "开封", 907, 923, "suitang", "并立", "五代第一朝，朱温定都汴州（开封）。"),
    ("后唐", "洛阳", "洛阳", 923, 936, "suitang", "并立", "后唐都城，沿袭唐洛阳。"),
    ("后晋", "汴", "开封", 936, 947, "suitang", "并立", "后晋都城。"),
    ("后汉", "汴", "开封", 947, 951, "suitang", "并立", "后汉都城，五代最短。"),
    ("后周", "汴", "开封", 951, 960, "suitang", "并立", "后周都城，为北宋统一奠基。"),

    # ---------------- 宋辽金西夏 ----------------
    ("北宋", "汴京", "开封", 960, 1127, "songjin", "统一", "北宋都城，又称东京汴梁。"),
    ("南宋", "临安", "杭州", 1127, 1279, "songjin", "并立", "宋室南渡，1138 年正式定都临安府（杭州）。此处按南宋政权起止年计。"),
    ("辽", "上京", "巴林左旗", 907, 1125, "songjin", "并立", "辽上京临潢府，在今内蒙古赤峰巴林左旗。"),
    ("西夏", "兴庆府", "银川", 1038, 1227, "songjin", "并立", "西夏都城，今宁夏银川。"),
    ("金", "会宁", "阿城", 1115, 1153, "songjin", "并立", "金上京会宁府，在今黑龙江哈尔滨阿城区。"),
    ("金", "中都", "北京", 1153, 1214, "songjin", "并立", "金海陵王迁都燕京，改称中都。北京作为王朝都城之始。"),
    ("金", "汴京", "开封", 1214, 1234, "songjin", "并立", "金末为避蒙古兵锋迁都汴京。"),

    # ---------------- 元明清 ----------------
    ("元", "大都", "北京", 1271, 1368, "yuanqing", "统一", "元世祖忽必烈建大都，北京成为统一王朝都城。"),
    ("明", "应天府", "南京", 1368, 1421, "yuanqing", "统一", "明太祖朱元璋定都应天府（南京）。"),
    ("明", "顺天府", "北京", 1421, 1644, "yuanqing", "统一", "明成祖朱棣迁都北平，改称顺天府（北京）。"),
    ("清", "北京", "北京", 1636, 1912, "yuanqing", "统一", "1636 年建国号大清，1644 年入关定都北京。此处按政权起止年计。"),
]

# 不在 437 城坐标表里的县级古都，补近似中心点（GCJ-02 近似，全国尺度足够）
EXTRA_COORDS = {
    "登封": [113.024, 34.450],
    "巴林左旗": [119.352, 43.983],
    "临漳": [114.601, 36.335],
    "阿城": [126.958, 45.767],
}


def fmt_year(y: int) -> str:
    if y < 0:
        return "前 %d 年" % -y
    return "%d 年" % y


def main() -> None:
    near = json.loads(NEAREST.read_text(encoding="utf-8"))
    coords = {r[0]: r[2:] for r in near["cities"]}
    coords.update(EXTRA_COORDS)

    capitals = []
    missing = []
    for i, (dynasty, capital, city, start, end, era, category, note) in enumerate(ROWS, 1):
        if city not in coords:
            missing.append((city, dynasty))
            continue
        lng, lat = coords[city]
        capitals.append({
            "id": "%s-%s-%d" % (dynasty, city, start),
            "dynasty": dynasty,
            "capital": capital,
            "city": city,
            "lng": round(lng, 6),
            "lat": round(lat, 6),
            "start": start,
            "end": end,
            "years": end - start,
            "era": era,
            "category": category,
            "label": fmt_year(start) + " — " + fmt_year(end),
            "coordApprox": city in EXTRA_COORDS,
            "note": note,
        })

    if missing:
        raise SystemExit("缺坐标: %s" % missing)

    # 城市维度聚合，供目录与详情卡使用
    city_map: dict[str, dict] = {}
    for c in capitals:
        d = city_map.setdefault(c["city"], {
            "city": c["city"], "lng": c["lng"], "lat": c["lat"],
            "dynasties": [], "eras": [], "totalYears": 0, "count": 0,
        })
        d["dynasties"].append(c["dynasty"])
        if c["era"] not in d["eras"]:
            d["eras"].append(c["era"])
        d["totalYears"] += c["years"]
        d["count"] += 1
    cities = sorted(city_map.values(), key=lambda x: -x["totalYears"])

    OUT.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "updated": "2026-12-03",
        "minYear": min(c["start"] for c in capitals),
        "maxYear": max(c["end"] for c in capitals),
        "eras": ERAS,
        "capitals": capitals,
        "cities": cities,
        "sources": [
            "维基教科书《中国朝代简表》",
            "维基教科书《中国朝代及政权全表》",
            "《中国历代都城极简史》(zxls.com PDF)",
            "凤凰历史《七大古都哪一个建都时间最长》",
        ],
        "note": "先秦年代为约数；前 841 年共和元年以后纪年确切。建都时长按起止年份直接相减，为约数。并立政权同期并存，时间轴上会同时显示多个都城。",
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")

    print("capitals", len(capitals), "cities", len(cities))
    print("year range", payload["minYear"], payload["maxYear"])
    print("top cities by years", [(c["city"], c["count"], c["totalYears"]) for c in cities[:10]])
    print("missing", missing)


if __name__ == "__main__":
    main()
