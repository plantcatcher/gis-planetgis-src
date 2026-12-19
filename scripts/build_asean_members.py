#!/usr/bin/env python3
"""构建东盟成员国分布互动地图数据。

输入：
  public/maps/world-top-games/data/countries.geojson   本站统一全球国界底图（台湾并入中国）
输出：
  public/maps/asean-members/data/countries.geojson     富化国界（东盟成员 / 区域 / 入盟批次 / 人口档）
  public/maps/asean-members/data/asean.json            9 个入盟里程碑 + 11 个成员国 + 图例 / 口径
  public/maps/asean-members/data/graticule.geojson     30° 经纬网（从 G20 模板复制）

口径：
  - 成员计 11 个正式成员国：1967 年五国创始，1984 文莱，1995 越南，1997 老挝与缅甸，1999 柬埔寨，2025 东帝汶。
  - 入盟日期按东盟官方公布的加入时间；2025-10-26 吉隆坡第 47 届峰会签署《东帝汶加入东盟宣言》。
  - 人口为 2024 年估计值（联合国 WPP / 世界银行口径，取整到万）；面积为国土面积约数。
  - 里程碑为区域一体化进程中的 9 个关键节点，不是「峰会主办城市」统计。
"""
from __future__ import annotations

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "public/maps/world-top-games/data/countries.geojson"
OUT = ROOT / "public/maps/asean-members/data"
OUT.mkdir(parents=True, exist_ok=True)

REGIONS = [
    {"id": "peninsula", "name": "中南半岛", "nameEn": "Mainland Southeast Asia", "color": "#3d9bb0"},
    {"id": "maritime", "name": "马来群岛", "nameEn": "Maritime Southeast Asia", "color": "#e8b45c"},
]
REGION_BY_ID = {r["id"]: r for r in REGIONS}

# ISO2 -> (区域, 视觉中心, 缩放, 入盟批次, 入盟年份, 人口万人, 面积km², 首都中文, 首都英文, 官方语言中文, 官方语言英文)
MEMBER_SPEC = {
    "ID": ("maritime", [118.0, -2.0], 3.4, 1, 1967, 28100, 1904569, "雅加达", "Jakarta", "印尼语", "Indonesian"),
    "MY": ("maritime", [101.9, 4.2], 4.0, 1, 1967, 3420, 330803, "吉隆坡", "Kuala Lumpur", "马来语", "Malay"),
    "PH": ("maritime", [122.0, 12.5], 3.8, 1, 1967, 11500, 300000, "马尼拉", "Manila", "菲律宾语、英语", "Filipino, English"),
    "SG": ("maritime", [103.82, 1.35], 5.2, 1, 1967, 592, 735, "新加坡", "Singapore", "英语、马来语、华语、泰米尔语", "English, Malay, Mandarin, Tamil"),
    "TH": ("peninsula", [101.0, 15.2], 3.8, 1, 1967, 6580, 513120, "曼谷", "Bangkok", "泰语", "Thai"),
    "BN": ("maritime", [114.8, 4.6], 5.0, 2, 1984, 46, 5765, "斯里巴加湾市", "Bandar Seri Begawan", "马来语", "Malay"),
    "VN": ("peninsula", [106.0, 16.5], 3.8, 2, 1995, 10100, 331212, "河内", "Hanoi", "越南语", "Vietnamese"),
    "LA": ("peninsula", [103.0, 18.5], 4.2, 3, 1997, 770, 236800, "万象", "Vientiane", "老挝语", "Lao"),
    "MM": ("peninsula", [96.0, 20.5], 3.6, 3, 1997, 5460, 676578, "内比都", "Naypyidaw", "缅甸语", "Burmese"),
    "KH": ("peninsula", [104.8, 12.6], 4.6, 3, 1999, 1700, 181035, "金边", "Phnom Penh", "高棉语", "Khmer"),
    "TL": ("maritime", [125.57, -8.56], 5.0, 4, 2025, 136, 14874, "帝力", "Dili", "德顿语、葡萄牙语", "Tetum, Portuguese"),
}

MEMBER_NAMES_EN = {
    "BN": "Brunei Darussalam", "KH": "Cambodia", "ID": "Indonesia", "LA": "Laos", "MY": "Malaysia",
    "MM": "Myanmar", "PH": "The Philippines", "SG": "Singapore", "TH": "Thailand", "TL": "Timor-Leste", "VN": "Viet Nam",
}

# 各国入盟事件对应的里程碑索引（与 MILESTONES 顺序一致）
JOIN_MILESTONE = {
    "ID": 0, "MY": 0, "PH": 0, "SG": 0, "TH": 0,
    "BN": 2, "VN": 3, "LA": 4, "MM": 4, "KH": 5, "TL": 8,
}

MEMBER_NOTE = {
    "ID": (
        "世界上最大的群岛国家，横跨赤道，由 1.7 万余个岛屿组成。东盟秘书处设在雅加达，是区域合作的行政中枢。",
        "The world's largest archipelagic state, straddling the equator with more than 17,000 islands. Jakarta hosts the ASEAN Secretariat.",
    ),
    "MY": (
        "马来半岛与加里曼丹岛北部隔海相望，马六甲海峡南口是全球最繁忙的航运通道之一。",
        "Straddling the Malay Peninsula and northern Borneo, with the Strait of Malacca's southern gateway among the busiest shipping lanes.",
    ),
    "PH": (
        "由 7000 多个岛屿组成，位于西太平洋台风带，是东盟面向太平洋的岛链前沿。",
        "An archipelago of more than 7,000 islands on the western Pacific typhoon belt, forming ASEAN's Pacific-facing front.",
    ),
    "SG": (
        "城市国家，扼马六甲海峡东口。1967 年《东盟宣言》签署地之一，也是区域金融与转运中心。",
        "A city-state at the eastern mouth of the Strait of Malacca; a signatory of the 1967 Bangkok Declaration and a regional finance hub.",
    ),
    "TH": (
        "中南半岛中心国家，1967 年《东盟宣言》在曼谷签署。国土从北部山地延伸到马来半岛。",
        "At the heart of mainland Southeast Asia. The 1967 Bangkok Declaration was signed here; the territory reaches from northern highlands to the Malay Peninsula.",
    ),
    "BN": (
        "位于加里曼丹岛北岸的袖珍产油国，1984 年独立后加入东盟，是第六个成员国。",
        "A compact oil-producing state on the north coast of Borneo; it joined ASEAN in 1984 as the sixth member.",
    ),
    "VN": (
        "中南半岛东岸的狭长国家，1995 年加入，标志东盟完成东南亚全域覆盖的第一步。",
        "A narrow country along the eastern Indochinese coast. Its 1995 accession began ASEAN's expansion to the whole of Southeast Asia.",
    ),
    "LA": (
        "中南半岛内陆国，湄公河纵贯全境。1997 年与缅甸同期加入，东盟首次扩展到两个内陆国。",
        "A landlocked country on the Mekong. It joined together with Myanmar in 1997, bringing ASEAN's first landlocked members.",
    ),
    "MM": (
        "中南半岛西部大国，拥有漫长海岸线与伊洛瓦底江平原。1997 年加入东盟。",
        "A large western mainland state with a long coastline and the Irrawaddy plain. It joined ASEAN in 1997.",
    ),
    "KH": (
        "湄公河下游国家，洞里萨湖是其核心湿地。1999 年加入，东盟首轮扩容至此覆盖东南亚十国。",
        "A lower-Mekong country whose Tonle Sap lake is its central wetland. Its 1999 accession closed ASEAN's first enlargement round at ten members.",
    ),
    "TL": (
        "位于帝汶岛东半部，北邻印尼、南望澳大利亚。2011 年申请入盟，2025 年成为东盟第 11 个成员国，也是 21 世纪首个新成员。",
        "On the eastern half of Timor island, with Indonesia to the north and Australia to the south. It applied in 2011 and joined in 2025 as ASEAN's 11th member, the first new member in the 21st century.",
    ),
}

# 9 个入盟与一体化里程碑
MILESTONES = [
    dict(
        id="bangkok-1967", ordinal=1, year=1967, city="曼谷", cityEn="Bangkok",
        country="泰国", countryEn="Thailand", iso2="TH", lat=13.7563, lon=100.5018,
        dates="1967年8月8日", datesEn="8 August 1967",
        venue="泰国曼谷", venueEn="Bangkok, Thailand",
        theme="《东盟宣言》签署，五国创始",
        themeEn="Bangkok Declaration, five founding members",
        outcome="印尼、马来西亚、菲律宾、新加坡、泰国在曼谷签署《东盟宣言》（又称《曼谷宣言》），宣告东南亚国家联盟成立，以地区和平、稳定与共同繁荣为目标。",
        outcomeEn="Indonesia, Malaysia, the Philippines, Singapore and Thailand signed the Bangkok Declaration, founding the Association of Southeast Asian Nations around peace, stability and shared prosperity.",
    ),
    dict(
        id="bali-1976", ordinal=2, year=1976, city="巴厘岛", cityEn="Bali",
        country="印度尼西亚", countryEn="Indonesia", iso2="ID", lat=-8.65, lon=115.22,
        dates="1976年2月23–24日", datesEn="23–24 February 1976",
        venue="巴厘岛登巴萨", venueEn="Denpasar, Bali",
        theme="第一次东盟峰会与友好合作条约",
        themeEn="First ASEAN Summit and the Treaty of Amity",
        outcome="召开第一次东盟峰会，签署《东南亚友好合作条约》（TAC）与《东盟协调一致宣言》，确立互不干涉、和平解决争端等区域行为准则。",
        outcomeEn="The first ASEAN Summit adopted the Treaty of Amity and Cooperation in Southeast Asia and the Declaration of ASEAN Concord, setting norms of non-interference and peaceful dispute settlement.",
    ),
    dict(
        id="bandar-seri-begawan-1984", ordinal=3, year=1984, city="斯里巴加湾市", cityEn="Bandar Seri Begawan",
        country="文莱", countryEn="Brunei Darussalam", iso2="BN", lat=4.9, lon=114.94,
        dates="1984年1月7日", datesEn="7 January 1984",
        venue="文莱达鲁萨兰国", venueEn="Brunei Darussalam",
        theme="文莱加入，成员国增至六个",
        themeEn="Brunei joins; membership rises to six",
        outcome="文莱在独立后加入东盟，成为第六个成员国。东盟从创始五国扩展至婆罗洲北部。",
        outcomeEn="Newly independent Brunei joined ASEAN as its sixth member, extending the organisation to northern Borneo.",
    ),
    dict(
        id="hanoi-1995", ordinal=4, year=1995, city="河内", cityEn="Hanoi",
        country="越南", countryEn="Viet Nam", iso2="VN", lat=21.03, lon=105.85,
        dates="1995年7月28日", datesEn="28 July 1995",
        venue="越南河内", venueEn="Hanoi, Viet Nam",
        theme="越南加入，成员国增至七个",
        themeEn="Viet Nam joins; membership rises to seven",
        outcome="越南正式加入东盟，成为第七个成员国。东盟首次覆盖中南半岛东岸的越南沿海地区。",
        outcomeEn="Viet Nam became ASEAN's seventh member, extending the bloc to the eastern Indochinese coast.",
    ),
    dict(
        id="kuala-lumpur-1997", ordinal=5, year=1997, city="吉隆坡", cityEn="Kuala Lumpur",
        country="马来西亚", countryEn="Malaysia", iso2="MY", lat=3.14, lon=101.69,
        dates="1997年7月23日", datesEn="23 July 1997",
        venue="马来西亚吉隆坡", venueEn="Kuala Lumpur, Malaysia",
        theme="老挝、缅甸加入，成员国增至九个",
        themeEn="Laos and Myanmar join; membership rises to nine",
        outcome="老挝与缅甸同期加入东盟，首次把两个内陆国纳入体系。东盟版图从沿海扩展到湄公河上游与伊洛瓦底江流域。",
        outcomeEn="Laos and Myanmar joined together, bringing ASEAN its first two landlocked members and extending the map up the Mekong and Irrawaddy.",
    ),
    dict(
        id="hanoi-1999", ordinal=6, year=1999, city="河内", cityEn="Hanoi",
        country="越南", countryEn="Viet Nam", iso2="VN", lat=21.03, lon=105.85,
        dates="1999年4月30日", datesEn="30 April 1999",
        venue="越南河内", venueEn="Hanoi, Viet Nam",
        theme="柬埔寨加入，首轮扩容完成",
        themeEn="Cambodia joins; first enlargement round closes",
        outcome="柬埔寨加入东盟，成员国达到十个，首轮扩容完成。2015 年东盟共同体成立时仍为十国；2025 年东帝汶入盟后增至十一个。",
        outcomeEn="Cambodia became the tenth member, closing the first enlargement round. ASEAN had ten members when the Community was established in 2015; Timor-Leste became the eleventh in 2025.",
    ),
    dict(
        id="singapore-2007", ordinal=7, year=2007, city="新加坡", cityEn="Singapore",
        country="新加坡", countryEn="Singapore", iso2="SG", lat=1.35, lon=103.82,
        dates="2007年11月20日", datesEn="20 November 2007",
        venue="新加坡", venueEn="Singapore",
        theme="《东盟宪章》签署",
        themeEn="ASEAN Charter signed",
        outcome="第 13 届东盟峰会签署《东盟宪章》，东盟由松散协商机制转为具有法律地位的区域组织，并确立东盟共同体目标。",
        outcomeEn="The 13th ASEAN Summit signed the ASEAN Charter, giving the organisation a legal personality and setting the goal of an ASEAN Community.",
    ),
    dict(
        id="kuala-lumpur-2015", ordinal=8, year=2015, city="吉隆坡", cityEn="Kuala Lumpur",
        country="马来西亚", countryEn="Malaysia", iso2="MY", lat=3.14, lon=101.69,
        dates="2015年11月22日", datesEn="22 November 2015",
        venue="马来西亚吉隆坡", venueEn="Kuala Lumpur, Malaysia",
        theme="东盟共同体正式成立",
        themeEn="ASEAN Community formally established",
        outcome="第 27 届东盟峰会宣布东盟共同体成立，政治安全、经济、社会文化三大支柱同步落地，区域一体化进入新阶段。",
        outcomeEn="The 27th ASEAN Summit proclaimed the establishment of the ASEAN Community across its three pillars: political-security, economic and socio-cultural.",
    ),
    dict(
        id="kuala-lumpur-2025", ordinal=9, year=2025, city="吉隆坡", cityEn="Kuala Lumpur",
        country="马来西亚", countryEn="Malaysia", iso2="MY", lat=3.14, lon=101.69,
        dates="2025年10月26日", datesEn="26 October 2025",
        venue="马来西亚吉隆坡会展中心", venueEn="Kuala Lumpur Convention Centre, Malaysia",
        theme="东帝汶加入，成员国增至十一个",
        themeEn="Timor-Leste joins; membership rises to eleven",
        outcome="第 47 届东盟峰会开幕式签署《东帝汶加入东盟宣言》，东盟领导人接纳东帝汶为第 11 个成员国。东帝汶 2011 年申请、2022 年获原则同意与观察员地位、2023 年通过完整成员资格路线图。2026 年《宿务议定书》修改《东盟宪章》，峰会更新会徽与会旗。",
        outcomeEn="At the opening of the 47th ASEAN Summit, leaders signed the Declaration on the Admission of Timor-Leste into ASEAN, making it the 11th member. Timor-Leste applied in 2011, was admitted in principle with observer status in 2022, and received a roadmap to full membership in 2023. The Cebu Protocol amended the ASEAN Charter in 2026, and the summit updated the emblem and flag.",
    ),
]


def tier_of_pop(pop_wan: int) -> int:
    if pop_wan >= 10000:
        return 3
    if pop_wan >= 3000:
        return 2
    return 1


def build() -> None:
    base = json.loads(BASE.read_text(encoding="utf-8"))
    features = base["features"]

    milestone_indices: dict[str, list[int]] = {}
    for idx, s in enumerate(MILESTONES):
        milestone_indices.setdefault(s["iso2"], []).append(idx)

    out_features = []
    counts = {"asean_1": 0, "asean_0": 0}
    matched = set()
    for n, f in enumerate(features):
        p0 = f.get("properties", {})
        a2 = p0.get("a2") or ""
        name = p0.get("name") or ""
        name_zh = p0.get("name_zh") or name
        spec = MEMBER_SPEC.get(a2)
        if spec:
            rk, _, _, batch, since, pop, area, capital, capital_en, lang, lang_en = spec
            reg = REGION_BY_ID[rk]
            asean, region_key, region_name, region_name_en = 1, rk, reg["name"], reg["nameEn"]
            counts["asean_1"] += 1
            matched.add(a2)
        else:
            batch = since = pop = area = 0
            capital = capital_en = lang = lang_en = ""
            region_key = region_name = region_name_en = ""
            asean = 0
            counts["asean_0"] += 1
        hi = milestone_indices.get(a2, [])
        out_features.append({
            "type": "Feature",
            "id": f.get("id") if f.get("id") is not None else n + 1,
            "properties": {
                "name": name,
                "name_zh": name_zh,
                "a2": a2,
                "center": p0.get("center"),
                "asean": asean,
                "regionKey": region_key,
                "regionName": region_name,
                "regionNameEn": region_name_en,
                "joinBatch": batch,
                "joinYear": since,
                "popTier": tier_of_pop(pop) if asean else 0,
                "siteCount": len(hi),
                "siteYears": " ".join(str(MILESTONES[i]["year"]) for i in hi),
            },
            "geometry": f["geometry"],
        })
    # Natural Earth 110m 不把新加坡画成面，补一个微型示意圆面，保证全部成员国都能点击与高亮
    if "SG" not in matched:
        cx, cy, r = 103.82, 1.35, 0.11
        ring = [
            [round(cx + r * math.cos(2 * math.pi * i / 24), 4), round(cy + r * math.sin(2 * math.pi * i / 24), 4)]
            for i in range(24)
        ]
        ring.append(ring[0])
        rk, _, _, batch, since, pop, _, _, _, _, _ = MEMBER_SPEC["SG"]
        reg = REGION_BY_ID[rk]
        hi = milestone_indices.get("SG", [])
        out_features.append({
            "type": "Feature",
            "id": max((f["id"] or 0) for f in out_features) + 1,
            "properties": {
                "name": "Singapore",
                "name_zh": "新加坡",
                "a2": "SG",
                "center": [cx, cy],
                "asean": 1,
                "regionKey": rk,
                "regionName": reg["name"],
                "regionNameEn": reg["nameEn"],
                "joinBatch": batch,
                "joinYear": since,
                "popTier": tier_of_pop(pop),
                "siteCount": len(hi),
                "siteYears": " ".join(str(MILESTONES[i]["year"]) for i in hi),
                "schematic": 1,
            },
            "geometry": {"type": "Polygon", "coordinates": [ring]},
        })
        counts["asean_1"] += 1
        matched.add("SG")

    (OUT / "countries.geojson").write_text(
        json.dumps({"type": "FeatureCollection", "features": out_features}, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    name_by_a2 = {
        f["properties"]["a2"]: f["properties"]["name_zh"]
        for f in out_features
        if f["properties"]["a2"] in MEMBER_SPEC
    }
    members = []
    for iso2, (rk, view, zoom, batch, since, pop, area, capital, capital_en, lang, lang_en) in MEMBER_SPEC.items():
        reg = REGION_BY_ID[rk]
        note_zh, note_en = MEMBER_NOTE[iso2]
        members.append({
            "id": iso2,
            "iso2": iso2,
            "name": name_by_a2.get(iso2, iso2),
            "nameEn": MEMBER_NAMES_EN[iso2],
            "group": rk,
            "groupName": reg["name"],
            "groupNameEn": reg["nameEn"],
            "color": reg["color"],
            "since": since,
            "joinBatch": batch,
            "center": view,
            "zoom": zoom,
            "hosted": milestone_indices.get(iso2, []),
            "joinMilestone": JOIN_MILESTONE[iso2],
            "population": pop,
            "areaKm2": area,
            "capital": capital,
            "capitalEn": capital_en,
            "language": lang,
            "languageEn": lang_en,
            "noteZh": note_zh,
            "noteEn": note_en,
        })
    order = {r["id"]: i for i, r in enumerate(REGIONS)}
    members.sort(key=lambda m: (order.get(m["group"], 98), m["since"], m["id"]))

    data = {
        "meta": {
            "slug": "asean-members",
            "title": "东盟成员国分布图",
            "asOf": "2026-12-19",
            "milestoneCount": len(MILESTONES),
            "memberCount": len(members),
            "sources": [
                "ASEAN 官方网站 asean.org（成员国、加入日期、《东盟宣言》《东盟宪章》、东盟共同体）",
                "联合国人口司 World Population Prospects 2024 / 世界银行 WDI（人口 2024 年估计值）",
                "各国政府与 CIA World Factbook（国土面积、首都、官方语言）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": REGIONS,
        "orgColors": {},
        "members": members,
        "summits": [
            {
                **s,
                "status": "held",
                "online": False,
                "index": i,
            }
            for i, s in enumerate(MILESTONES)
        ],
    }
    (OUT / "asean.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )

    # 30° 经纬网（与 G20 模板一致）
    grat = []
    for lon in range(-180, 181, 30):
        grat.append({"type": "Feature", "properties": {"kind": "lon"}, "geometry": {"type": "LineString", "coordinates": [[lon, lat] for lat in range(-85, 86, 5)]}})
    for lat in range(-60, 81, 30):
        grat.append({"type": "Feature", "properties": {"kind": "lat"}, "geometry": {"type": "LineString", "coordinates": [[lon, lat] for lon in range(-180, 181, 5)]}})
    (OUT / "graticule.geojson").write_text(
        json.dumps({"type": "FeatureCollection", "features": grat}, separators=(",", ":")), encoding="utf-8"
    )

    missing = sorted(set(MEMBER_SPEC) - matched)
    print(f"countries.geojson: {len(out_features)} features -> {counts}")
    print(f"  matched ASEAN members: {len(matched)}/{len(MEMBER_SPEC)}; missing: {missing}")
    print(f"asean.json: {len(MILESTONES)} milestones, {len(members)} members")
    for fn in ["countries.geojson", "asean.json", "graticule.geojson"]:
        print(f"  {fn}: {(OUT / fn).stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    build()
