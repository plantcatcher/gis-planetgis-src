#!/usr/bin/env python3
"""构建「欧洲四重身份」系列四张互动地图的数据。

输出目录：
  public/maps/nato-members/data/
  public/maps/schengen-area/data/
  public/maps/eurozone/data/
  public/maps/europe-overlap/data/

每张专题图产出与 eu-members 同构的 <slug>.json / countries.geojson / graticule.geojson；
叠加图产出 overlap.json / countries.geojson / graticule.geojson。

口径（2026-12-25 快照）：
  - 欧盟 27（沿用 public/maps/eu-members/data/eu.json）
  - 欧元区 21（保加利亚 2026-01-01 加入，第 21 国）
  - 申根区 29（25 个欧盟国 + 冰岛、列支敦士登、挪威、瑞士）
  - 北约 32（瑞典 2024-03-07 加入，第 32 国）
底图：public/maps/world-top-games/data/countries.geojson（Natural Earth 110m，台湾并入中国）。
"""
from __future__ import annotations

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "public/maps/world-top-games/data/countries.geojson"
EU_DATA = ROOT / "public/maps/eu-members/data/eu.json"
OUT_ROOT = ROOT / "public/maps"
AS_OF = "2026-12-25"

# ── 非欧盟国家基础地理信息 ──
# a2 -> (name_zh, nameEn, center, zoom, popWan, areaKm2, capitalZh, capitalEn, langZh, langEn)
NON_EU = {
    "US": ("美国", "United States", [-98.0, 39.0], 2.6, 34100, 9833517, "华盛顿", "Washington, D.C.", "英语", "English"),
    "CA": ("加拿大", "Canada", [-106.0, 56.0], 2.5, 4100, 9984670, "渥太华", "Ottawa", "英语、法语", "English, French"),
    "GB": ("英国", "United Kingdom", [-2.5, 54.0], 4.3, 6949, 242495, "伦敦", "London", "英语", "English"),
    "IS": ("冰岛", "Iceland", [-19.0, 64.9], 4.4, 39, 103000, "雷克雅未克", "Reykjavik", "冰岛语", "Icelandic"),
    "NO": ("挪威", "Norway", [9.0, 61.5], 4.0, 560, 385207, "奥斯陆", "Oslo", "挪威语", "Norwegian"),
    "CH": ("瑞士", "Switzerland", [8.2, 46.8], 5.0, 900, 41284, "伯尔尼", "Bern", "德语、法语、意大利语、罗曼什语", "German, French, Italian, Romansh"),
    "LI": ("列支敦士登", "Liechtenstein", [9.55, 47.17], 7.0, 4, 160, "瓦杜兹", "Vaduz", "德语", "German"),
    "TR": ("土耳其", "Türkiye", [35.0, 39.0], 3.8, 8581, 783562, "安卡拉", "Ankara", "土耳其语", "Turkish"),
    "AL": ("阿尔巴尼亚", "Albania", [20.0, 41.2], 5.0, 276, 28748, "地拉那", "Tirana", "阿尔巴尼亚语", "Albanian"),
    "ME": ("黑山", "Montenegro", [19.3, 42.7], 5.4, 62, 13812, "波德戈里察", "Podgorica", "黑山语", "Montenegrin"),
    "MK": ("北马其顿", "North Macedonia", [21.7, 41.6], 5.2, 183, 25713, "斯科普里", "Skopje", "马其顿语", "Macedonian"),
    "AD": ("安道尔", "Andorra", [1.52, 42.51], 7.4, 8, 468, "安道尔城", "Andorra la Vella", "加泰罗尼亚语", "Catalan"),
    "MC": ("摩纳哥", "Monaco", [7.42, 43.73], 8.0, 4, 2, "摩纳哥城", "Monaco", "法语", "French"),
    "SM": ("圣马力诺", "San Marino", [12.45, 43.94], 8.0, 3, 61, "圣马力诺城", "San Marino", "意大利语", "Italian"),
    "VA": ("梵蒂冈", "Vatican City", [12.45, 41.90], 8.5, 0.1, 0.49, "梵蒂冈城", "Vatican City", "意大利语、拉丁语", "Italian, Latin"),
    "RS": ("塞尔维亚", "Serbia", [21.0, 44.0], 4.6, 664, 88361, "贝尔格莱德", "Belgrade", "塞尔维亚语", "Serbian"),
    "BA": ("波黑", "Bosnia and Herzegovina", [17.8, 43.9], 4.8, 321, 51197, "萨拉热窝", "Sarajevo", "波斯尼亚语、克罗地亚语、塞尔维亚语", "Bosnian, Croatian, Serbian"),
    "UA": ("乌克兰", "Ukraine", [31.2, 48.9], 3.6, 3700, 603628, "基辅", "Kyiv", "乌克兰语", "Ukrainian"),
    "MD": ("摩尔多瓦", "Moldova", [28.4, 47.0], 5.0, 251, 33846, "基希讷乌", "Chisinau", "罗马尼亚语", "Romanian"),
    "GE": ("格鲁吉亚", "Georgia", [43.4, 42.3], 4.6, 370, 69700, "第比利斯", "Tbilisi", "格鲁吉亚语", "Georgian"),
    "RU": ("俄罗斯", "Russia", [60.0, 61.0], 1.8, 14400, 17098242, "莫斯科", "Moscow", "俄语", "Russian"),
    "BY": ("白俄罗斯", "Belarus", [27.9, 53.7], 4.4, 915, 207600, "明斯克", "Minsk", "白俄罗斯语、俄语", "Belarusian, Russian"),
    "XK": ("科索沃地区", "Kosovo*", [20.957, 42.546], 6.2, 180, 10887, "普里什蒂纳", "Pristina", "阿尔巴尼亚语、塞尔维亚语", "Albanian, Serbian"),
}

# 北约伙伴 / 欧安组织等 P2 图新增的国家底数（人口取整到万，与全站口径一致）
EXTRA_INFO = {
    "AM": ("亚美尼亚", "Armenia", [45.0, 40.2], 4.8, 309, 29743, "埃里温", "Yerevan", "亚美尼亚语", "Armenian"),
    "AZ": ("阿塞拜疆", "Azerbaijan", [47.7, 40.3], 4.8, 1025, 86600, "巴库", "Baku", "阿塞拜疆语", "Azerbaijani"),
    "KZ": ("哈萨克斯坦", "Kazakhstan", [67.3, 48.2], 3.3, 2084, 2724900, "阿斯塔纳", "Astana", "哈萨克语、俄语", "Kazakh, Russian"),
    "KG": ("吉尔吉斯斯坦", "Kyrgyzstan", [74.6, 41.5], 4.6, 734, 199951, "比什凯克", "Bishkek", "吉尔吉斯语、俄语", "Kyrgyz, Russian"),
    "TJ": ("塔吉克斯坦", "Tajikistan", [71.0, 38.6], 4.6, 1079, 143100, "杜尚别", "Dushanbe", "塔吉克语", "Tajik"),
    "TM": ("土库曼斯坦", "Turkmenistan", [59.3, 39.1], 4.4, 762, 488100, "阿什哈巴德", "Ashgabat", "土库曼语", "Turkmen"),
    "UZ": ("乌兹别克斯坦", "Uzbekistan", [63.2, 41.7], 4.2, 3705, 447400, "塔什干", "Tashkent", "乌兹别克语", "Uzbek"),
    "JP": ("日本", "Japan", [136.9, 36.0], 4.2, 12337, 377975, "东京", "Tokyo", "日语", "Japanese"),
    "KR": ("韩国", "South Korea", [127.8, 36.5], 5.6, 5170, 100210, "首尔", "Seoul", "韩语", "Korean"),
    "AU": ("澳大利亚", "Australia", [134.4, -25.6], 3.0, 2761, 7692024, "堪培拉", "Canberra", "英语", "English"),
    "NZ": ("新西兰", "New Zealand", [170.5, -44.0], 4.4, 532, 268021, "惠灵顿", "Wellington", "英语、毛利语", "English, Māori"),
    "PK": ("巴基斯坦", "Pakistan", [69.4, 30.0], 4.0, 25522, 881913, "伊斯兰堡", "Islamabad", "乌尔都语、英语", "Urdu, English"),
    "AF": ("阿富汗", "Afghanistan", [66.1, 33.9], 4.2, 4384, 652230, "喀布尔", "Kabul", "达里语、普什图语", "Dari, Pashto"),
    "IQ": ("伊拉克", "Iraq", [43.8, 33.0], 4.4, 4702, 438317, "巴格达", "Baghdad", "阿拉伯语、库尔德语", "Arabic, Kurdish"),
    "MN": ("蒙古", "Mongolia", [102.9, 46.8], 3.9, 357, 1564110, "乌兰巴托", "Ulaanbaatar", "蒙古语", "Mongolian"),
    "CO": ("哥伦比亚", "Colombia", [-73.1, 3.9], 4.0, 5343, 1141748, "波哥大", "Bogotá", "西班牙语", "Spanish"),
    "EG": ("埃及", "Egypt", [29.8, 26.5], 4.4, 11837, 1001450, "开罗", "Cairo", "阿拉伯语", "Arabic"),
    "IL": ("以色列", "Israel", [35.0, 31.5], 5.6, 1012, 22072, "耶路撒冷", "Jerusalem", "希伯来语、阿拉伯语", "Hebrew, Arabic"),
    "MA": ("摩洛哥", "Morocco", [-8.4, 29.9], 4.2, 3843, 446550, "拉巴特", "Rabat", "阿拉伯语、柏柏尔语", "Arabic, Berber"),
    "TN": ("突尼斯", "Tunisia", [9.5, 34.2], 5.0, 1235, 163610, "突尼斯", "Tunis", "阿拉伯语", "Arabic"),
    "MR": ("毛里塔尼亚", "Mauritania", [-10.3, 20.2], 3.8, 532, 1030700, "努瓦克肖特", "Nouakchott", "阿拉伯语", "Arabic"),
    "JO": ("约旦", "Jordan", [36.8, 31.2], 5.0, 1152, 89342, "安曼", "Amman", "阿拉伯语", "Arabic"),
    "DZ": ("阿尔及利亚", "Algeria", [2.6, 28.2], 3.8, 4744, 2381741, "阿尔及尔", "Algiers", "阿拉伯语、柏柏尔语", "Arabic, Berber"),
    "BH": ("巴林", "Bahrain", [50.55, 26.05], 6.5, 160, 786, "麦纳麦", "Manama", "阿拉伯语", "Arabic"),
    "KW": ("科威特", "Kuwait", [47.6, 29.3], 6.0, 487, 17818, "科威特城", "Kuwait City", "阿拉伯语", "Arabic"),
    "QA": ("卡塔尔", "Qatar", [51.2, 25.3], 6.5, 297, 11586, "多哈", "Doha", "阿拉伯语", "Arabic"),
    "AE": ("阿联酋", "United Arab Emirates", [54.2, 23.9], 5.6, 1151, 83600, "阿布扎比", "Abu Dhabi", "阿拉伯语", "Arabic"),
}

# 从欧盟图继承 27 国地理底数，保证系列口径一致
eu_raw = json.loads(EU_DATA.read_text(encoding="utf-8"))
INFO: dict[str, dict] = {}
for m in eu_raw["members"]:
    INFO[m["iso2"]] = {
        "name": m["name"], "nameEn": m["nameEn"], "center": m["center"], "zoom": m["zoom"],
        "population": m["population"], "areaKm2": m["areaKm2"], "capital": m["capital"],
        "capitalEn": m["capitalEn"], "language": m["language"], "languageEn": m["languageEn"],
    }
for a2, t in NON_EU.items():
    INFO[a2] = dict(zip(
        ["name", "nameEn", "center", "zoom", "population", "areaKm2", "capital", "capitalEn", "language", "languageEn"], t
    ))
for a2, t in EXTRA_INFO.items():
    INFO[a2] = dict(zip(
        ["name", "nameEn", "center", "zoom", "population", "areaKm2", "capital", "capitalEn", "language", "languageEn"], t
    ))

NAME_ZH_FIX = {"MK": "北马其顿", "XK": "科索沃地区"}
EU_SINCE = {m["iso2"]: int(m["since"]) for m in eu_raw["members"]}
SCHEMATIC = {
    "MT": (14.47, 35.90, 0.09),
    "LI": (9.55, 47.17, 0.065),
    "SM": (12.45, 43.94, 0.045),
    "VA": (12.45, 41.90, 0.035),
    "MC": (7.42, 43.73, 0.035),
    "AD": (1.52, 42.51, 0.045),
    "BH": (50.55, 26.05, 0.045),
}


def info(a2: str) -> dict:
    return INFO[a2]


def make_member(a2: str, group: str, since: int, founding: bool, join_milestone: int | None,
                reg: dict, note_zh: str, note_en: str, extra: dict | None = None) -> dict:
    d = info(a2)
    m = {
        "id": a2, "iso2": a2, "name": d["name"], "nameEn": d["nameEn"],
        "group": group, "groupName": reg["name"], "groupNameEn": reg["nameEn"], "color": reg["color"],
        "since": since, "founding": bool(founding), "joinMilestone": join_milestone,
        "center": d["center"], "zoom": d["zoom"], "hosted": [],
        "population": d["population"], "areaKm2": d["areaKm2"],
        "capital": d["capital"], "capitalEn": d["capitalEn"],
        "language": d["language"], "languageEn": d["languageEn"],
        "noteZh": note_zh, "noteEn": note_en,
    }
    if extra:
        m.update(extra)
    return m


def build_geo(flag: str, flags: dict[str, int], region_by_a2: dict[str, tuple[str, str, str]],
              milestones: list[dict], extra_props: dict[str, dict[str, object]] | None = None,
              allow_schematic: bool = False, schematic_scale: float = 1.0,
              join_years: dict[str, int] | None = None) -> dict:
    """构建与 eu-members 同构的富化国界。

    flag=1 成员，flag=2 特殊组一（orgColors.euorg），flag=3 特殊组二（orgColors.auorg），flag=0 其他。
    """
    join_years = join_years or {}

    def _pop_tier(a2: str) -> int:
        pop = (INFO.get(a2) or {}).get("population") or 0
        return 3 if pop >= 5000 else 2 if pop >= 2000 else 1 if pop > 0 else 0

    base = json.loads(BASE.read_text(encoding="utf-8"))
    mi_by_a2: dict[str, list[int]] = {}
    for idx, s in enumerate(milestones):
        mi_by_a2.setdefault(s["iso2"], []).append(idx)
    out = []
    matched = set()
    for n, f in enumerate(base["features"]):
        p0 = f.get("properties", {})
        a2 = p0.get("a2") or ""
        name = p0.get("name") or ""
        name_zh = NAME_ZH_FIX.get(a2) or p0.get("name_zh") or name
        fv = flags.get(a2, 0)
        rk, rn, rne = region_by_a2.get(a2, ("", "", ""))
        hi = mi_by_a2.get(a2, [])
        props = {
            "name": name, "name_zh": name_zh, "a2": a2,
            "center": p0.get("center"),
            "eu": fv,
            "regionKey": rk, "regionName": rn, "regionNameEn": rne,
            "joinBatch": 1 if fv == 1 else 0,
            "joinYear": join_years.get(a2, 0),
            "popTier": _pop_tier(a2),
            "siteCount": len(hi),
            "siteYears": " ".join(str(milestones[i]["year"]) for i in hi),
        }
        if extra_props and a2 in extra_props:
            props.update(extra_props[a2])
        out.append({
            "type": "Feature",
            "id": f.get("id") if f.get("id") is not None else n + 1,
            "properties": props,
            "geometry": f["geometry"],
        })
        if a2 in INFO:
            matched.add(a2)
    # 补微型示意圆面（仅当本图确实包含该成员且显式开启）
    # 110m 底图没有 AD/MC/SM/VA/LI 的面，主角是微型国的图必须开启本开关。
    for a2, (cx, cy, r0) in SCHEMATIC.items():
        if not allow_schematic or a2 in matched or a2 not in flags or flags[a2] == 0:
            continue
        r = r0 * schematic_scale
        ring = [[round(cx + r * math.cos(2 * math.pi * i / 24), 4),
                 round(cy + r * math.sin(2 * math.pi * i / 24), 4)] for i in range(24)]
        ring.append(ring[0])
        rk, rn, rne = region_by_a2.get(a2, ("", "", ""))
        hi = mi_by_a2.get(a2, [])
        props = {
            "name": info(a2)["nameEn"], "name_zh": info(a2)["name"], "a2": a2,
            "center": [cx, cy], "eu": flags[a2],
            "regionKey": rk, "regionName": rn, "regionNameEn": rne,
            "joinBatch": 1 if flags[a2] == 1 else 0,
            "joinYear": join_years.get(a2, 0), "popTier": _pop_tier(a2),
            "siteCount": len(hi), "siteYears": " ".join(str(milestones[i]["year"]) for i in hi),
            "schematic": 1,
        }
        if extra_props and a2 in extra_props:
            props.update(extra_props[a2])
        out.append({
            "type": "Feature", "id": max((x["id"] or 0) for x in out) + 1,
            "properties": props,
            "geometry": {"type": "Polygon", "coordinates": [ring]},
        })
        matched.add(a2)
    return {"type": "FeatureCollection", "features": out}


def write_graticule(out_dir: Path) -> None:
    grat = []
    for lon in range(-180, 181, 30):
        grat.append({"type": "Feature", "properties": {"kind": "lon"},
                     "geometry": {"type": "LineString", "coordinates": [[lon, lat] for lat in range(-85, 86, 5)]}})
    for lat in range(-60, 81, 30):
        grat.append({"type": "Feature", "properties": {"kind": "lat"},
                     "geometry": {"type": "LineString", "coordinates": [[lon, lat] for lon in range(-180, 181, 5)]}})
    (out_dir / "graticule.geojson").write_text(
        json.dumps({"type": "FeatureCollection", "features": grat}, separators=(",", ":")), encoding="utf-8"
    )


def write_theme(slug: str, payload: dict, geo: dict, out_dir: Path, data_filename: str) -> None:
    out_dir = out_dir / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / data_filename).write_text(
        json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )
    (out_dir / "countries.geojson").write_text(
        json.dumps(geo, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    write_graticule(out_dir)
    if "members" in payload:
        print(f"[{slug}] {data_filename}: {len(payload['members'])} members, {len(payload['summits'])} milestones; "
              f"countries.geojson: {len(geo['features'])} features")
    else:
        print(f"[{slug}] {data_filename}: {len(payload['countries'])} countries; "
              f"countries.geojson: {len(geo['features'])} features")


def summit(sid, ordinal, year, city, cityEn, country, countryEn, iso2, lat, lon,
           dates, datesEn, venue, venueEn, theme, themeEn, outcome, outcomeEn):
    return dict(id=sid, ordinal=ordinal, year=year, city=city, cityEn=cityEn,
                country=country, countryEn=countryEn, iso2=iso2, lat=lat, lon=lon,
                dates=dates, datesEn=datesEn, venue=venue, venueEn=venueEn,
                theme=theme, themeEn=themeEn, outcome=outcome, outcomeEn=outcomeEn)


# ══════════════════════════════════════════════════════════════════
# 1. 北约 nato-members
# ══════════════════════════════════════════════════════════════════
def build_nato() -> None:
    slug = "nato-members"
    regions = [
        {"id": "coldwar", "name": "1949—1982 创始与冷战期成员", "nameEn": "Founding & Cold War members", "color": "#3d9bb0"},
        {"id": "post", "name": "1999—2024 冷战后东扩成员", "nameEn": "Post–Cold War members", "color": "#e8b45c"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("washington-1949", 1, 1949, "华盛顿", "Washington, D.C.", "美国", "United States", "US", 38.8951, -77.0364,
               "1949年4月4日签署，8月24日生效", "Signed 4 April 1949; in force 24 August",
               "美国华盛顿", "Washington, D.C., USA",
               "《北大西洋公约》签署，北约成立", "North Atlantic Treaty signed; NATO founded",
               "美国、加拿大与欧洲十国在华盛顿签署《北大西洋公约》，确立第 5 条集体防御原则：对任一成员的武装攻击视为对所有成员的攻击。创始成员共十二国。",
               "The US, Canada and ten European states signed the North Atlantic Treaty in Washington, establishing Article 5 collective defence. Twelve founding members."),
        summit("athens-1952", 2, 1952, "雅典", "Athens", "希腊", "Greece", "GR", 37.9838, 23.7275,
               "1952年2月18日", "18 February 1952", "希腊雅典 / 土耳其安卡拉", "Athens, Greece / Ankara, Türkiye",
               "希腊、土耳其加入，首次扩容", "Greece and Türkiye join; first enlargement",
               "两国同期入约，北约把防线推进到东地中海与黑海海峡，成员增至十四国。",
               "Both joined together, extending the alliance to the eastern Mediterranean and the Turkish Straits; fourteen members."),
        summit("bonn-1955", 3, 1955, "波恩", "Bonn", "德国", "Germany", "DE", 50.7374, 7.0982,
               "1955年5月9日", "9 May 1955", "联邦德国波恩", "Bonn, West Germany",
               "联邦德国加入，莱茵河防线成形", "West Germany joins; the Rhine line takes shape",
               "联邦德国入约后，北约在中欧形成连贯的地面防线；苏联同年组建华沙条约组织，欧洲进入两大军事集团对峙。",
               "West Germany's accession completed a continuous Central European line; the Warsaw Pact formed the same year."),
        summit("madrid-1982", 4, 1982, "马德里", "Madrid", "西班牙", "Spain", "ES", 40.4168, -3.7038,
               "1982年5月30日", "30 May 1982", "西班牙马德里", "Madrid, Spain",
               "西班牙加入，冷战期最后一轮扩张", "Spain joins; final Cold War enlargement",
               "西班牙结束佛朗哥时代后加入，北约控制伊比利亚半岛与大西洋东侧通道，成员增至十六国。",
               "Spain joined after the end of the Franco era, bringing the Iberian peninsula and eastern Atlantic approaches into the alliance; sixteen members."),
        summit("warsaw-1999", 5, 1999, "华沙", "Warsaw", "波兰", "Poland", "PL", 52.2297, 21.0122,
               "1999年3月12日", "12 March 1999", "波兰华沙", "Warsaw, Poland",
               "波兰、匈牙利、捷克加入，冷战后首轮东扩", "Poland, Hungary and Czechia join; first post–Cold War round",
               "三国同时入约，北约防线向东推进到维斯瓦河与喀尔巴阡山一线，成员增至十九国。",
               "Three states joined together, moving the alliance east to the Vistula and Carpathians; nineteen members."),
        summit("vilnius-2004", 6, 2004, "维尔纽斯", "Vilnius", "立陶宛", "Lithuania", "LT", 25.2797, 54.6872,
               "2004年3月29日", "29 March 2004", "立陶宛维尔纽斯 / 布鲁塞尔", "Vilnius, Lithuania / Brussels",
               "七国加入，最大一轮东扩", "Seven states join; the largest enlargement",
               "爱沙尼亚、拉脱维亚、立陶宛、波兰之外的斯洛伐克、斯洛文尼亚、罗马尼亚、保加利亚七国同期入约，北约直接接触俄罗斯加里宁格勒与黑海，成员增至二十六国。",
               "Estonia, Latvia, Lithuania, Slovakia, Slovenia, Romania and Bulgaria joined together, bringing NATO to the Baltic Sea and the Black Sea; twenty-six members."),
        summit("zagreb-2009", 7, 2009, "萨格勒布", "Zagreb", "克罗地亚", "Croatia", "HR", 45.8150, 15.9819,
               "2009年4月1日", "1 April 2009", "克罗地亚萨格勒布", "Zagreb, Croatia",
               "阿尔巴尼亚、克罗地亚加入", "Albania and Croatia join",
               "两国入约补齐亚得里亚海东岸，成员增至二十八国。",
               "Both joined, completing the eastern Adriatic flank; twenty-eight members."),
        summit("podgorica-2017", 8, 2017, "波德戈里察", "Podgorica", "黑山", "Montenegro", "ME", 42.4304, 19.2594,
               "2017年6月5日", "5 June 2017", "黑山波德戈里察", "Podgorica, Montenegro",
               "黑山加入，西巴尔干纳入", "Montenegro joins; western Balkans covered",
               "黑山成为第 29 个成员，北约在亚得里亚海北岸连成一片。",
               "Montenegro became the 29th member, linking the northern Adriatic."),
        summit("skopje-2020", 9, 2020, "斯科普里", "Skopje", "北马其顿", "North Macedonia", "MK", 41.9981, 21.4254,
               "2020年3月27日", "27 March 2020", "北马其顿斯科普里", "Skopje, North Macedonia",
               "北马其顿加入", "North Macedonia joins",
               "北马其顿入约，成员增至三十国；改名协议为其入约扫清了与希腊的障碍。",
               "North Macedonia became the 30th member after the name dispute with Greece was settled."),
        summit("helsinki-2023", 10, 2023, "赫尔辛基", "Helsinki", "芬兰", "Finland", "FI", 60.1699, 24.9384,
               "2023年4月4日", "4 April 2023", "芬兰赫尔辛基 / 布鲁塞尔", "Helsinki, Finland / Brussels",
               "芬兰加入，北极防线重塑", "Finland joins; the Arctic flank redrawn",
               "芬兰结束长期军事不结盟政策入约，北约与俄罗斯的陆地边界显著延长，成员增至三十一国。",
               "Finland ended decades of military non-alignment, lengthening NATO's land border with Russia; thirty-one members."),
        summit("stockholm-2024", 11, 2024, "斯德哥尔摩", "Stockholm", "瑞典", "Sweden", "SE", 59.3293, 18.0686,
               "2024年3月7日", "7 March 2024", "瑞典斯德哥尔摩 / 华盛顿", "Stockholm, Sweden / Washington, D.C.",
               "瑞典加入，成员国达到三十二国", "Sweden joins; thirty-two members",
               "瑞典递交加入文书成为第 32 个成员国。芬兰和瑞典加入后，波罗的海九个沿岸国家中，除俄罗斯外，其余八国均为北约成员。",
               "Sweden deposited its instrument of accession as the 32nd member. With Finland and Sweden in NATO, eight of the nine Baltic Sea coastal countries are NATO members; Russia is the exception."),
    ]
    # a2 -> (分组, 加入年, 是否创始, 里程碑索引)
    SPEC = {
        "US": ("coldwar", 1949, True, 0), "CA": ("coldwar", 1949, True, 0),
        "GB": ("coldwar", 1949, True, 0), "FR": ("coldwar", 1949, True, 0),
        "NL": ("coldwar", 1949, True, 0), "BE": ("coldwar", 1949, True, 0),
        "LU": ("coldwar", 1949, True, 0), "DK": ("coldwar", 1949, True, 0),
        "NO": ("coldwar", 1949, True, 0), "IS": ("coldwar", 1949, True, 0),
        "PT": ("coldwar", 1949, True, 0), "IT": ("coldwar", 1949, True, 0),
        "GR": ("coldwar", 1952, False, 1), "TR": ("coldwar", 1952, False, 1),
        "DE": ("coldwar", 1955, False, 2), "ES": ("coldwar", 1982, False, 3),
        "PL": ("post", 1999, False, 4), "HU": ("post", 1999, False, 4), "CZ": ("post", 1999, False, 4),
        "EE": ("post", 2004, False, 5), "LV": ("post", 2004, False, 5), "LT": ("post", 2004, False, 5),
        "SK": ("post", 2004, False, 5), "SI": ("post", 2004, False, 5),
        "RO": ("post", 2004, False, 5), "BG": ("post", 2004, False, 5),
        "AL": ("post", 2009, False, 6), "HR": ("post", 2009, False, 6),
        "ME": ("post", 2017, False, 7), "MK": ("post", 2020, False, 8),
        "FI": ("post", 2023, False, 9), "SE": ("post", 2024, False, 10),
    }
    NOTES = {
        "US": ("1949 年创始成员，北约第 5 条集体防御的核心担保国，本土位于北美、与欧洲隔大西洋相望。",
               "A 1949 founding member and the core security guarantor of Article 5, located across the Atlantic from Europe."),
        "CA": ("1949 年创始成员，北美大陆的另一半，与欧洲成员共同构成跨大西洋安全框架。",
               "A 1949 founding member on the North American continent, completing the transatlantic framework."),
        "GB": ("1949 年创始成员，2020 年退出欧盟后仍留在北约，是「欧盟与北约不同」最直观的例子。",
               "A 1949 founding member that left the EU in 2020 while staying in NATO — the clearest proof the two are distinct."),
        "TR": ("1952 年加入，横跨欧亚并扼守黑海海峡，是北约最东南的陆地支点，但并非欧盟成员。",
               "Joined in 1952; straddles Europe and Asia and guards the Turkish Straits, yet is not an EU member."),
        "NO": ("1949 年创始成员，北大西洋海岸线漫长，是北约北方海上监测的前沿，但不属于欧盟。",
               "A 1949 founding member with a long North Atlantic coast, outside the EU."),
        "IS": ("1949 年创始成员，无常备军队，却扼守北大西洋与北极之间的GIUK 缺口，是反潜监测关键点。",
               "A 1949 founding member without a standing army, strategically placed on the GIUK gap."),
        "DE": ("1955 年以联邦德国身份加入，两德统一后整体留在北约，是中欧陆上防务的核心。",
               "Joined as West Germany in 1955; reunified Germany stayed in NATO as the Central European anchor."),
        "FI": ("2023 年入约，结束长期军事不结盟，把北约边界推至与俄罗斯接壤的卡累利阿一线。",
               "Joined in 2023 after decades of non-alignment, extending NATO's border to the Russian frontier."),
        "SE": ("2024 年 3 月成为第 32 个成员国。芬兰和瑞典加入后，波罗的海九个沿岸国家中，除俄罗斯外，其余八国均为北约成员。",
               "Became the 32nd member in March 2024. With Finland and Sweden in NATO, eight of the nine Baltic Sea coastal countries are NATO members; Russia is the exception."),
        "AT": ("", ""),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            nzh = f"{info(a2)['name']}于 {since} 年加入北约，属于{reg[g]['name']}。"
            nen = f"{info(a2)['nameEn']} joined NATO in {since}, part of the {reg[g]['nameEn']}."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 1 for a2 in SPEC}
    # 欧盟内非北约四国（奥地利、爱尔兰、马耳他、塞浦路斯）单列一档，直接对照「欧盟≠北约」
    for a2 in ["AT", "IE", "MT", "CY"]:
        flags[a2] = 2
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    geo = build_geo("nato", flags, region_by_a2, milestones)
    payload = {
        "meta": {
            "slug": slug, "title": "北约成员国分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "中华人民共和国外交部《北大西洋公约组织》资料（2026 年 10 月更新，32 国名单与历次扩张）",
                "北约官方网站 nato.int（创始条约、第 5 条、加入日期）",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#a8894a",
                      "formerName": "欧盟成员 · 非北约", "auName": "欧盟成员 · 非北约"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "nato.json")


# ══════════════════════════════════════════════════════════════════
# 2. 申根区 schengen-area
# ══════════════════════════════════════════════════════════════════
def build_schengen() -> None:
    slug = "schengen-area"
    regions = [
        {"id": "eu-sc", "name": "欧盟内的申根国", "nameEn": "EU members in Schengen", "color": "#3d9bb0"},
        {"id": "non-eu", "name": "非欧盟的申根国", "nameEn": "Non-EU Schengen states", "color": "#e8b45c"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("schengen-1985", 1, 1985, "申根", "Schengen", "卢森堡", "Luxembourg", "LU", 49.4770, 6.3650,
               "1985年6月14日", "14 June 1985", "卢森堡申根镇", "Schengen, Luxembourg",
               "《申根协定》签署", "Schengen Agreement signed",
               "法国、德国、荷兰、比利时、卢森堡五国在卢森堡边境小镇申根签署协定，提出逐步取消相互边境管制。",
               "France, Germany, the Netherlands, Belgium and Luxembourg signed the agreement to abolish mutual border controls."),
        summit("schengen-1995", 2, 1995, "申根", "Schengen", "卢森堡", "Luxembourg", "LU", 49.4770, 6.3650,
               "1995年3月26日", "26 March 1995", "卢森堡申根镇", "Schengen, Luxembourg",
               "协定生效，七国开启免检通行", "Agreement takes effect; seven states open their borders",
               "比利时、德国、法国、卢森堡、荷兰、葡萄牙、西班牙七国正式取消内部边境管制，1990 年《申根公约》取代 1985 年协定。",
               "Seven states lifted internal border checks as the 1990 Schengen Convention replaced the 1985 agreement."),
        summit("rome-1997", 3, 1997, "罗马", "Rome", "意大利", "Italy", "IT", 41.9028, 12.4964,
               "1997年10月26日 / 12月1日", "26 October / 1 December 1997", "意大利罗马 / 奥地利维也纳", "Rome, Italy / Vienna, Austria",
               "意大利、奥地利加入", "Italy and Austria join",
               "意大利先于 10 月、奥地利于 12 月履行协定，申根区向南与中欧扩展，成员增至九国。",
               "Italy implemented in October and Austria in December, bringing the area to nine states."),
        summit("oslo-2001", 4, 2001, "奥斯陆", "Oslo", "挪威", "Norway", "NO", 59.9139, 10.7522,
               "2001年3月25日", "25 March 2001", "挪威奥斯陆 / 北欧各国", "Oslo, Norway / Nordic capitals",
               "北欧五国加入，含两个非欧盟国", "Five Nordic states join, including two non-EU countries",
               "丹麦、芬兰、瑞典与冰岛、挪威同期履行协定。冰岛与挪威通过北欧护照联盟加入，第一次把非欧盟国家带入申根区。",
               "Denmark, Finland and Sweden joined alongside non-EU Iceland and Norway through the Nordic Passport Union."),
        summit("warsaw-2007", 5, 2007, "华沙", "Warsaw", "波兰", "Poland", "PL", 52.2297, 21.0122,
               "2007年12月21日", "21 December 2007", "波兰华沙 / 中东欧各国", "Warsaw, Poland / Central Europe",
               "中东欧九国加入，最大一轮扩容", "Nine Central European states join; largest expansion",
               "捷克、爱沙尼亚、匈牙利、立陶宛、拉脱维亚、马耳他、波兰、斯洛伐克、斯洛文尼亚同期履行，申根区从十五国增至二十四国。",
               "Nine states implemented together, taking the Schengen Area from fifteen to twenty-four countries."),
        summit("bern-2008", 6, 2008, "伯尔尼", "Bern", "瑞士", "Switzerland", "CH", 46.9480, 7.4474,
               "2008年12月12日", "12 December 2008", "瑞士伯尔尼", "Bern, Switzerland",
               "瑞士全面加入申根", "Switzerland joins in full",
               "瑞士在公投通过后全面履行申根协定，成为非欧盟却加入申根的第三国，阿尔卑斯山跨境通道并入免检区。",
               "After a referendum, Switzerland implemented the Schengen rules in full as a non-EU state."),
        summit("vaduz-2011", 7, 2011, "瓦杜兹", "Vaduz", "列支敦士登", "Liechtenstein", "LI", 47.1410, 9.5209,
               "2011年3月19日", "19 March 2011", "列支敦士登瓦杜兹", "Vaduz, Liechtenstein",
               "列支敦士登加入", "Liechtenstein joins",
               "列支敦士登履行协定，申根区增至二十六个成员，四个非欧盟成员（冰岛、挪威、瑞士、列支敦士登）格局成形。",
               "Liechtenstein implemented the rules, completing the group of four non-EU Schengen states."),
        summit("zagreb-2023", 8, 2023, "萨格勒布", "Zagreb", "克罗地亚", "Croatia", "HR", 45.8150, 15.9819,
               "2023年1月1日", "1 January 2023", "克罗地亚萨格勒布", "Zagreb, Croatia",
               "克罗地亚加入，同时启用欧元", "Croatia joins, adopting the euro the same day",
               "克罗地亚全面取消内部边检，并同日加入欧元区，是少数同步完成「申根 + 欧元」双加入的国家。",
               "Croatia lifted internal border checks and adopted the euro on the same day."),
        summit("sofia-2025", 9, 2025, "索非亚", "Sofia", "保加利亚", "Bulgaria", "BG", 42.6977, 23.3219,
               "2024年3月31日空海 / 2025年1月1日陆路", "Air & sea 31 March 2024 / land 1 January 2025",
               "保加利亚索非亚 / 罗马尼亚布加勒斯特", "Sofia, Bulgaria / Bucharest, Romania",
               "保加利亚、罗马尼亚全面加入", "Bulgaria and Romania join in full",
               "两国先取消空海内部边检，2025 年 1 月 1 日起取消陆路边检，申根区增至二十九国；欧盟内仅剩爱尔兰与塞浦路斯未加入。",
               "Both lifted air and sea controls first, then land controls on 1 January 2025, bringing the area to twenty-nine; only Ireland and Cyprus remain outside."),
    ]
    # a2 -> (分组, 履行年, 是否首批1995, 里程碑索引)
    SPEC = {
        "BE": ("eu-sc", 1995, True, 1), "DE": ("eu-sc", 1995, True, 1), "FR": ("eu-sc", 1995, True, 1),
        "LU": ("eu-sc", 1995, True, 1), "NL": ("eu-sc", 1995, True, 1), "PT": ("eu-sc", 1995, True, 1),
        "ES": ("eu-sc", 1995, True, 1),
        "IT": ("eu-sc", 1997, False, 2), "AT": ("eu-sc", 1997, False, 2),
        "GR": ("eu-sc", 2000, False, 2),
        "DK": ("eu-sc", 2001, False, 3), "FI": ("eu-sc", 2001, False, 3), "SE": ("eu-sc", 2001, False, 3),
        "IS": ("non-eu", 2001, False, 3), "NO": ("non-eu", 2001, False, 3),
        "CZ": ("eu-sc", 2007, False, 4), "EE": ("eu-sc", 2007, False, 4), "HU": ("eu-sc", 2007, False, 4),
        "LT": ("eu-sc", 2007, False, 4), "LV": ("eu-sc", 2007, False, 4), "MT": ("eu-sc", 2007, False, 4),
        "PL": ("eu-sc", 2007, False, 4), "SK": ("eu-sc", 2007, False, 4), "SI": ("eu-sc", 2007, False, 4),
        "CH": ("non-eu", 2008, False, 5), "LI": ("non-eu", 2011, False, 6),
        "HR": ("eu-sc", 2023, False, 7), "BG": ("eu-sc", 2025, False, 8), "RO": ("eu-sc", 2025, False, 8),
    }
    NOTES = {
        "IS": ("2001 年通过北欧护照联盟加入申根，但不属于欧盟，也不使用欧元；申根签证在其境内有效。",
               "Joined Schengen in 2001 through the Nordic Passport Union; outside both the EU and the euro area."),
        "NO": ("2001 年加入申根、1949 年加入北约，却两次公投否决加入欧盟，是「申根 ≠ 欧盟」的典型。",
               "In Schengen since 2001 and NATO since 1949, yet twice voted against EU membership."),
        "CH": ("2008 年全面加入申根，非欧盟、非欧元区、非北约，却与邻国互相开放边境；也是申根信息系统 SIS 成员。",
               "Implemented Schengen in full in 2008 while staying outside the EU, euro area and NATO."),
        "LI": ("2011 年加入申根，是面积最小的申根成员，通过瑞士与奥地利接入免检区，非欧盟、非北约。",
               "Joined in 2011; the smallest Schengen state, linked through Switzerland and Austria, outside the EU and NATO."),
        "IE": ("欧盟与欧元区成员，但坚持独立的 Common Travel Area 安排，从未加入申根区；持申根签证不能直接入境爱尔兰。",
               "An EU and euro-area member that keeps the Common Travel Area with the UK and is outside Schengen; a Schengen visa alone does not cover it."),
        "CY": ("2004 年加入欧盟、2008 年加入欧元区，但尚未履行申根协定，是欧盟内另一个申根缺口。",
               "Joined the EU in 2004 and the euro area in 2008, but has not yet implemented Schengen."),
        "BG": ("2024 年 3 月先取消空海边检、2025 年 1 月取消陆路边检；2026 年 1 月又加入欧元区，一年内完成两次并轨。",
               "Lifted air and sea checks in March 2024 and land checks in January 2025; adopted the euro in January 2026."),
        "HR": ("2023 年 1 月 1 日同时加入申根区与欧元区，是少数同日完成货币与边检并轨的国家。",
               "Joined both Schengen and the euro area on 1 January 2023."),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            nzh = f"{info(a2)['name']}于 {since} 年履行《申根协定》，取消与其他申根国之间的常规边境管制。"
            nen = f"{info(a2)['nameEn']} implemented the Schengen rules in {since}, lifting routine internal border checks."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 1 for a2 in SPEC}
    for a2 in ["IE", "CY"]:
        flags[a2] = 2
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    geo = build_geo("schengen", flags, region_by_a2, milestones)
    payload = {
        "meta": {
            "slug": slug, "title": "申根区成员国分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "欧洲委员会与欧盟理事会申根区官方名单（2026 年快照，29 国）",
                "《申根协定》（1985）、《申根公约》（1990）、《阿姆斯特丹条约》（1999）",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#a8894a",
                      "formerName": "欧盟成员 · 非申根", "auName": "欧盟成员 · 非申根"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "schengen.json")


# ══════════════════════════════════════════════════════════════════
# 3. 欧元区 eurozone
# ══════════════════════════════════════════════════════════════════
def build_euro() -> None:
    slug = "eurozone"
    regions = [
        {"id": "first", "name": "1999—2001 首批加入", "nameEn": "First wave, 1999–2001", "color": "#3d9bb0"},
        {"id": "later", "name": "2007—2026 后续加入", "nameEn": "Later entrants, 2007–2026", "color": "#e8b45c"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("brussels-1999", 1, 1999, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "1999年1月1日", "1 January 1999", "比利时布鲁塞尔", "Brussels, Belgium",
               "欧元启动，十一国锁定汇率", "The euro launches; eleven states lock exchange rates",
               "德国、法国、意大利、荷兰、比利时、卢森堡、奥地利、葡萄牙、西班牙、芬兰、爱尔兰十一国采用欧元作为记账货币，欧洲央行接管统一货币政策；纸币与硬币两年后才流通。",
               "Eleven states adopted the euro for accounting and the ECB took over monetary policy; banknotes and coins followed two years later."),
        summit("athens-2001", 2, 2001, "雅典", "Athens", "希腊", "Greece", "GR", 37.9838, 23.7275,
               "2001年1月1日", "1 January 2001", "希腊雅典", "Athens, Greece",
               "希腊加入，首批成员增至十二国", "Greece joins; twelve first-wave members",
               "希腊在 2000 年达标后于次年入区，成为第七个欧盟成员国采用欧元，也是首批十二国中最后一个加入者。",
               "Greece qualified in 2000 and joined in 2001, the last of the twelve first-wave members."),
        summit("frankfurt-2002", 3, 2002, "法兰克福", "Frankfurt", "德国", "Germany", "DE", 50.1109, 8.6821,
               "2002年1月1日", "1 January 2002", "德国法兰克福 / 欧元区各国", "Frankfurt, Germany / euro area",
               "欧元纸币与硬币正式流通", "Euro banknotes and coins enter circulation",
               "十二国本币退出流通，欧元从账面货币变成日常现金；欧洲央行总部所在的法兰克福成为欧元区金融中枢。",
               "National currencies were replaced by euro cash across twelve countries, with the ECB in Frankfurt at the centre."),
        summit("ljubljana-2007", 4, 2007, "卢布尔雅那", "Ljubljana", "斯洛文尼亚", "Slovenia", "SI", 46.0569, 14.5058,
               "2007年1月1日", "1 January 2007", "斯洛文尼亚卢布尔雅那", "Ljubljana, Slovenia",
               "斯洛文尼亚加入，东扩后首个欧元国", "Slovenia joins; first post-2004 euro entrant",
               "2004 年入盟的十国中，斯洛文尼亚率先达标并采用欧元，欧元区第十三国。",
               "The first of the ten 2004 EU entrants to qualify, becoming the 13th euro-area member."),
        summit("nicosia-2008", 5, 2008, "尼科西亚", "Nicosia", "塞浦路斯", "Cyprus", "CY", 35.1856, 33.3823,
               "2008年1月1日", "1 January 2008", "塞浦路斯尼科西亚 / 马耳他瓦莱塔", "Nicosia, Cyprus / Valletta, Malta",
               "塞浦路斯、马耳他加入", "Cyprus and Malta join",
               "两个地中海岛国同期采用欧元，但两国都不在申根区、也不在北约，凸显欧元与另外两张「票」并无绑定关系。",
               "Two Mediterranean island states adopted the euro together while remaining outside both Schengen and NATO."),
        summit("bratislava-2009", 6, 2009, "布拉迪斯拉发", "Bratislava", "斯洛伐克", "Slovakia", "SK", 48.1486, 17.1077,
               "2009年1月1日", "1 January 2009", "斯洛伐克布拉迪斯拉发", "Bratislava, Slovakia",
               "斯洛伐克加入", "Slovakia joins",
               "斯洛伐克完成趋同标准，成为金融危机中首个加入欧元区的中东欧国家。",
               "Slovakia met the convergence criteria and joined during the global financial crisis."),
        summit("tallinn-2011", 7, 2011, "塔林", "Tallinn", "爱沙尼亚", "Estonia", "EE", 59.4370, 24.7536,
               "2011年1月1日", "1 January 2011", "爱沙尼亚塔林", "Tallinn, Estonia",
               "爱沙尼亚加入，波罗的海首国", "Estonia joins; first Baltic euro member",
               "爱沙尼亚成为前苏联加盟共和国中第一个采用欧元的国家，也是欧元区第十七国。",
               "Estonia became the first former Soviet republic to adopt the euro, the 17th member."),
        summit("riga-2014", 8, 2014, "里加", "Riga", "拉脱维亚", "Latvia", "LV", 56.9496, 24.1052,
               "2014年1月1日", "1 January 2014", "拉脱维亚里加", "Riga, Latvia",
               "拉脱维亚加入", "Latvia joins",
               "拉脱维亚在欧债危机后完成财政与金融调整，于 2014 年入区，欧元区第十八国。",
               "Latvia joined in 2014 after post-crisis fiscal and financial adjustments, the 18th member."),
        summit("vilnius-2015", 9, 2015, "维尔纽斯", "Vilnius", "立陶宛", "Lithuania", "LT", 54.6872, 25.2797,
               "2015年1月1日", "1 January 2015", "立陶宛维尔纽斯", "Vilnius, Lithuania",
               "立陶宛加入，波罗的海三国集齐", "Lithuania joins; all three Baltic states in",
               "立陶宛成为欧元区第十九国，波罗的海三国全部采用欧元，但邻国波兰与瑞典仍保留本币。",
               "Lithuania became the 19th member, completing the Baltic trio while Poland and Sweden kept their currencies."),
        summit("zagreb-2023", 10, 2023, "萨格勒布", "Zagreb", "克罗地亚", "Croatia", "HR", 45.8150, 15.9819,
               "2023年1月1日", "1 January 2023", "克罗地亚萨格勒布", "Zagreb, Croatia",
               "克罗地亚加入，同日加入申根", "Croatia joins; Schengen the same day",
               "克罗地亚放弃库纳，成为欧元区第二十国，并在同一天取消内部边检。",
               "Croatia replaced the kuna as the 20th euro-area member and entered Schengen the same day."),
        summit("sofia-2026", 11, 2026, "索非亚", "Sofia", "保加利亚", "Bulgaria", "BG", 42.6977, 23.3219,
               "2026年1月1日", "1 January 2026", "保加利亚索非亚", "Sofia, Bulgaria",
               "保加利亚加入，欧元区增至二十一国", "Bulgaria joins; twenty-one euro-area members",
               "欧盟理事会 2025 年 7 月完成最后三项立法程序，列弗以 1 欧元兑 1.95583 列弗的固定汇率退出，保加利亚自 2026 年 1 月 1 日起成为第 21 个欧元区国家。",
               "The Council completed the final legal acts in July 2025; the lev was replaced at 1.95583 per euro on 1 January 2026, making Bulgaria the 21st member."),
    ]
    # a2 -> (分组, 采用年, 是否首批, 里程碑索引)
    SPEC = {
        "DE": ("first", 1999, True, 0), "FR": ("first", 1999, True, 0), "IT": ("first", 1999, True, 0),
        "NL": ("first", 1999, True, 0), "BE": ("first", 1999, True, 0), "LU": ("first", 1999, True, 0),
        "AT": ("first", 1999, True, 0), "PT": ("first", 1999, True, 0), "ES": ("first", 1999, True, 0),
        "FI": ("first", 1999, True, 0), "IE": ("first", 1999, True, 0),
        "GR": ("first", 2001, True, 1),
        "SI": ("later", 2007, False, 3), "CY": ("later", 2008, False, 4), "MT": ("later", 2008, False, 4),
        "SK": ("later", 2009, False, 5), "EE": ("later", 2011, False, 6), "LV": ("later", 2014, False, 7),
        "LT": ("later", 2015, False, 8), "HR": ("later", 2023, False, 9), "BG": ("later", 2026, False, 10),
    }
    NOTES = {
        "DK": ("1992 年公投否决《马斯特里赫特条约》后获得法定豁免，至今保留丹麦克朗，并通过 ERM II 将汇率锚定欧元。",
               "Secured a legal opt-out after the 1992 Maastricht referendum; keeps the krone pegged to the euro via ERM II."),
        "SE": ("2003 年公投否决采用欧元，至今保留瑞典克朗；是欧盟内、申根与北约成员却不用欧元的典型。",
               "Voted against the euro in a 2003 referendum and keeps the krona; in the EU, Schengen and NATO but outside the euro."),
        "PL": ("2004 年入盟时承诺最终采用欧元，但尚未满足加入条件，仍使用兹罗提。",
               "Committed to joining the euro on accession in 2004 but has not yet met the criteria; keeps the złoty."),
        "CZ": ("保留捷克克朗，国内对放弃货币主权态度审慎，未设定加入时间表。",
               "Keeps the koruna, with no target date for adoption."),
        "HU": ("保留福林，尚未达到欧元区趋同标准，也未设定明确时间表。",
               "Keeps the forint and has not met the convergence criteria."),
        "RO": ("2024 年加入申根、仍使用列伊，是欧盟中尚未达标的成员之一。",
               "Entered Schengen in 2024 but still uses the leu and has not yet qualified for the euro."),
        "BG": ("2026 年 1 月 1 日成为第 21 个欧元区国家；此前 2025 年 1 月刚全面加入申根。",
               "Became the 21st euro-area member on 1 January 2026, one year after fully joining Schengen."),
        "IE": ("1999 年首批采用欧元，但不在申根区、不在北约，说明欧元与其他三个圈层互不绑定。",
               "A 1999 first-wave euro adopter that is outside both Schengen and NATO."),
        "CY": ("2008 年采用欧元，但尚未加入申根区，也没有加入北约。",
               "Adopted the euro in 2008 while staying outside Schengen and NATO."),
        "MT": ("2004 年入盟、2007 年入申根、2008 年采用欧元；但军事中立，至今不是北约成员。",
               "Adopted the euro in 2008 and joined Schengen in 2007, but remains a non-aligned state outside NATO."),
        "ME": ("黑山未加入欧盟，却单方面使用欧元作为法定货币；安道尔、摩纳哥、圣马力诺、梵蒂冈则通过货币协议使用欧元。",
               "Montenegro uses the euro unilaterally without EU membership; Andorra, Monaco, San Marino and Vatican City use it under monetary agreements."),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            nzh = f"{info(a2)['name']}于 {since} 年 1 月 1 日正式采用欧元，成为欧元区成员。"
            nen = f"{info(a2)['nameEn']} adopted the euro on 1 January {since} and joined the euro area."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 1 for a2 in SPEC}
    # 欧盟成员但不用欧元（6 国）
    for a2 in ["DK", "SE", "PL", "CZ", "HU", "RO"]:
        flags[a2] = 2
    # 非欧盟但使用欧元（黑山单方面使用；协议国在底图无面）
    flags["ME"] = 3
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    geo = build_geo("euro", flags, region_by_a2, milestones,
                    extra_props={"ME": {"regionName": "非欧盟 · 单方面使用欧元", "regionNameEn": "Non-EU · unilateral euro use"}})
    payload = {
        "meta": {
            "slug": slug, "title": "欧元区成员国分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "欧洲联盟官方网站与欧盟理事会公告（2025-07-08 保加利亚入区最终立法，2026-01-01 生效，第 21 国）",
                "欧洲中央银行 ecb.europa.eu（欧元启动、趋同标准、ERM II）",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#a8894a",
                      "formerName": "欧盟成员 · 未用欧元", "auName": "非欧盟 · 单方面使用欧元"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "euro.json")


# ══════════════════════════════════════════════════════════════════
# 4. 叠加总览 europe-overlap
# ══════════════════════════════════════════════════════════════════
def build_overlap() -> None:
    slug = "europe-overlap"
    # a2 -> (欧盟年|None, 欧元年|None, 申根年|None, 北约年|None)
    ROWS = {
        "AT": (1995, 1999, 1997, None), "BE": (1957, 1999, 1995, 1949),
        "BG": (2007, 2026, 2025, 2004), "HR": (2013, 2023, 2023, 2009),
        "CY": (2004, 2008, None, None), "CZ": (2004, None, 2007, 1999),
        "DK": (1973, None, 2001, 1949), "EE": (2004, 2011, 2007, 2004),
        "FI": (1995, 1999, 2001, 2023), "FR": (1957, 1999, 1995, 1949),
        "DE": (1957, 1999, 1995, 1955), "GR": (1981, 2001, 2000, 1952),
        "HU": (2004, None, 2007, 1999), "IE": (1973, 1999, None, None),
        "IT": (1957, 1999, 1997, 1949), "LV": (2004, 2014, 2007, 2004),
        "LT": (2004, 2015, 2007, 2004), "LU": (1957, 1999, 1995, 1949),
        "MT": (2004, 2008, 2007, None), "NL": (1957, 1999, 1995, 1949),
        "PL": (2004, None, 2007, 1999), "PT": (1986, 1999, 1995, 1949),
        "RO": (2007, None, 2025, 2004), "SK": (2004, 2009, 2007, 2004),
        "SI": (2004, 2007, 2007, 2004), "ES": (1986, 1999, 1995, 1982),
        "SE": (1995, None, 2001, 2024),
        # 欧盟之外
        "GB": (None, None, None, 1949), "IS": (None, None, 2001, 1949),
        "LI": (None, None, 2011, None), "NO": (None, None, 2001, 1949),
        "CH": (None, None, 2008, None), "TR": (None, None, None, 1952),
        "AL": (None, None, None, 2009), "ME": (None, None, None, 2017),
        "MK": (None, None, None, 2020), "US": (None, None, None, 1949),
        "CA": (None, None, None, 1949),
    }
    NOTES = {
        "GB": ("1973 年加入欧盟、2020 年退出，同时也不在申根与欧元区；但自 1949 年起一直是北约创始成员。",
               "Joined the EU in 1973 and left in 2020; outside Schengen and the euro, yet a NATO founder since 1949."),
        "CH": ("非欧盟、非欧元区、非北约，却自 2008 年起加入申根，与邻国互相开放边境。",
               "Outside the EU, euro area and NATO, yet in Schengen since 2008 with open borders to its neighbours."),
        "IE": ("欧盟与欧元区成员，但不在申根区、不在北约；持申根签证不能入境爱尔兰。",
               "In the EU and euro area, but outside Schengen and NATO; a Schengen visa does not cover Ireland."),
        "AT": ("欧盟、欧元区、申根三张票齐全，但长期军事中立，2026 年仍不是北约成员。",
               "Holds EU, euro and Schengen membership, but stays militarily non-aligned and outside NATO."),
        "SE": ("欧盟、申根、北约都在，唯独 2003 年公投否决欧元，保留瑞典克朗。",
               "In the EU, Schengen and NATO, but voted against the euro in 2003 and keeps the krona."),
        "DK": ("欧盟、申根、北约都在，1992 年获得欧元法定豁免，保留丹麦克朗。",
               "In the EU, Schengen and NATO, with a legal euro opt-out since 1992 keeping the krone."),
        "CY": ("欧盟与欧元区成员，但尚未履行申根协定，也未加入北约，只中两张票。",
               "In the EU and euro area but outside Schengen and NATO — two of four."),
        "BG": ("2026 年完成最后一次并轨：2004 入北约、2007 入欧盟、2025 全面入申根、2026-01-01 入欧元区，四票齐全。",
               "Completed all four in 2026: NATO 2004, EU 2007, full Schengen 2025, euro on 1 January 2026."),
        "US": ("北约创始成员与第 5 条核心担保国，不属于欧盟、欧元区或申根区。",
               "A NATO founding member and core Article 5 guarantor, outside the EU, euro area and Schengen."),
        "IS": ("北约创始成员、2001 年加入申根，但不属于欧盟与欧元区。",
               "A NATO founding member and in Schengen since 2001, outside the EU and euro area."),
        "NO": ("北约创始成员、2001 年加入申根，两次公投否决入盟；不在欧盟与欧元区。",
               "A NATO founding member and in Schengen since 2001; twice rejected EU membership."),
        "LI": ("只加入申根（2011），不属于欧盟、欧元区、北约。",
               "Only in Schengen (2011); outside the EU, euro area and NATO."),
        "TR": ("1952 年加入北约，是欧盟候选国，但不在欧盟、欧元区或申根区。",
               "Joined NATO in 1952; an EU candidate, but outside the EU, euro area and Schengen."),
        "PL": ("欧盟、申根、北约都在，尚未采用欧元，保留兹罗提。",
               "In the EU, Schengen and NATO, but still uses the złoty outside the euro area."),
        "MT": ("欧盟、欧元区、申根都在，但军事中立，不是北约成员。",
               "In the EU, euro area and Schengen, but militarily non-aligned and outside NATO."),
    }
    KEYS = [("eu", "欧盟", "EU", 0), ("euro", "欧元区", "Euro area", 1),
            ("schengen", "申根区", "Schengen", 2), ("nato", "北约", "NATO", 3)]
    out = []
    for a2, (y_eu, y_euro, y_sc, y_nato) in ROWS.items():
        d = info(a2)
        years = {"eu": y_eu, "euro": y_euro, "schengen": y_sc, "nato": y_nato}
        n = sum(1 for y in years.values() if y)
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            parts_zh, parts_en = [], []
            for k, zh, en, _ in KEYS:
                if years[k]:
                    parts_zh.append(f"{zh} {years[k]}")
                    parts_en.append(f"{en} {years[k]}")
            nzh = f"{d['name']}同时拥有 {n} 张票：" + "、".join(parts_zh) + "。"
            nen = f"{d['nameEn']} holds {n} of the four: " + ", ".join(parts_en) + "."
        out.append({
            "id": a2, "iso2": a2, "name": d["name"], "nameEn": d["nameEn"],
            "center": d["center"], "zoom": d["zoom"],
            "population": d["population"], "areaKm2": d["areaKm2"],
            "capital": d["capital"], "capitalEn": d["capitalEn"],
            "language": d["language"], "languageEn": d["languageEn"],
            "years": years, "count": n,
            "noteZh": nzh, "noteEn": nen,
        })
    out.sort(key=lambda m: (-m["count"], m["name"]))
    extra = {}
    for m in out:
        extra[m["id"]] = {k: (m["years"][k] or 0) for k, _, _, _ in KEYS}
        extra[m["id"]]["hitCount"] = m["count"]
    flags = {m["id"]: 1 for m in out}
    geo = build_geo("overlap", flags, {}, [], extra_props=extra)
    payload = {
        "meta": {
            "slug": slug, "title": "欧洲四重身份叠加图", "asOf": AS_OF,
            "orgCount": len(out),
            "keys": [{"id": k, "name": zh, "nameEn": en, "count": sum(1 for m in out if m["years"][k]),
                      "color": c} for k, zh, en, c in [
                ("eu", "欧盟", "EU", "#3d9bb0"), ("euro", "欧元区", "Euro area", "#e8b45c"),
                ("schengen", "申根区", "Schengen", "#63c7d4"), ("nato", "北约", "NATO", "#9b8bd4")]],
            "sources": [
                "欧盟官网 europa.eu（27 国）、欧洲央行 ecb.europa.eu（欧元区 21 国，含保加利亚 2026-01-01）",
                "欧洲委员会申根区名单（29 国）、中国外交部北约资料（2026 年 10 月，32 国）",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "countries": out,
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "overlap.json")
    hist = {i: sum(1 for m in out if m["count"] == i) for i in range(5)}
    print(f"[europe-overlap] hit distribution: {hist}")


# ══════════════════════════════════════════════════════════════════
# 5. 欧盟候选国与扩员队列 eu-candidates
# ══════════════════════════════════════════════════════════════════
def build_candidates() -> None:
    slug = "eu-candidates"
    regions = [
        {"id": "early", "name": "1999—2014 早期候选国", "nameEn": "Early candidates, 1999–2014", "color": "#3d9bb0"},
        {"id": "recent", "name": "2022—2023 新增候选国", "nameEn": "New candidates, 2022–2023", "color": "#e8b45c"},
        {"id": "potential", "name": "潜在候选 · 未获候选地位", "nameEn": "Potential candidate", "color": "#5a7392"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("copenhagen-1993", 1, 1993, "哥本哈根", "Copenhagen", "丹麦", "Denmark", "DK", 55.6761, 12.5683,
               "1993年6月21—22日", "21–22 June 1993", "丹麦哥本哈根", "Copenhagen, Denmark",
               "哥本哈根标准确立入盟门槛", "Copenhagen criteria set the accession bar",
               "欧洲理事会确定候选国必须满足政治、经济与法律接轨三方面条件，此后所有扩员都以这套标准衡量。",
               "The European Council defined political, economic and legislative conditions that still govern every enlargement."),
        summit("helsinki-1999", 2, 1999, "赫尔辛基", "Helsinki", "芬兰", "Finland", "FI", 60.1699, 24.9384,
               "1999年12月10—11日", "10–11 December 1999", "芬兰赫尔辛基", "Helsinki, Finland",
               "土耳其获候选地位，候选国机制成形", "Türkiye gains candidate status; the pipeline takes shape",
               "赫尔辛基欧洲理事会正式授予土耳其候选国地位，并把「候选国—谈判—入盟」确立为固定流程。",
               "The Helsinki European Council granted Türkiye candidate status and fixed the candidate–negotiation–accession sequence."),
        summit("thessaloniki-2003", 3, 2003, "塞萨洛尼基", "Thessaloniki", "希腊", "Greece", "GR", 40.6401, 22.9444,
               "2003年6月19—20日", "19–20 June 2003", "希腊塞萨洛尼基", "Thessaloniki, Greece",
               "西巴尔干获得入盟前景", "Western Balkans receive a membership perspective",
               "欧盟明确西巴尔干各国的「潜在候选」身份，随后以《稳定与联系协定》逐个推进，形成后来的西巴尔干队列。",
               "The EU confirmed the western Balkan states as potential candidates and advanced them through Stabilisation and Association Agreements."),
        summit("brussels-2005", 4, 2005, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "2005年10月3日 / 12月15—16日", "3 October / 15–16 December 2005", "比利时布鲁塞尔", "Brussels, Belgium",
               "土耳其谈判启动，北马其顿获候选地位", "Türkiye talks open; North Macedonia becomes a candidate",
               "10 月 3 日土耳其入盟谈判正式开启；12 月欧洲理事会授予北马其顿候选国地位，但谈判因名称争议等到 2022 年才启动。",
               "Accession talks with Türkiye opened in October and North Macedonia gained candidate status in December, though its talks waited until 2022."),
        summit("podgorica-2012", 5, 2012, "波德戈里察", "Podgorica", "黑山", "Montenegro", "ME", 42.4304, 19.2594,
               "2010年12月17日 / 2012年3月1日", "17 December 2010 / 1 March 2012", "黑山波德戈里察 / 塞尔维亚贝尔格莱德", "Podgorica, Montenegro / Belgrade, Serbia",
               "黑山、塞尔维亚先后获候选地位", "Montenegro and Serbia gain candidate status",
               "黑山 2010 年 12 月获候选地位并于 2012 年 6 月开启谈判，塞尔维亚 2012 年 3 月获候选地位，两国成为西巴尔干进度最快的先行者。",
               "Montenegro became a candidate in December 2010 and opened talks in June 2012; Serbia followed in March 2012."),
        summit("tirana-2014", 6, 2014, "地拉那", "Tirana", "阿尔巴尼亚", "Albania", "AL", 41.3275, 19.8187,
               "2014年6月24日", "24 June 2014", "阿尔巴尼亚地拉那", "Tirana, Albania",
               "阿尔巴尼亚获候选地位", "Albania gains candidate status",
               "阿尔巴尼亚在 2009 年递交申请后获候选地位；同年 1 月塞尔维亚举行首届政府间会议，西巴尔干候选国增至五个。",
               "Albania gained candidate status after applying in 2009; Serbia held its first intergovernmental conference the same January."),
        summit("kyiv-2022", 7, 2022, "基辅", "Kyiv", "乌克兰", "Ukraine", "UA", 50.4501, 30.5234,
               "2022年6月23日", "23 June 2022", "乌克兰基辅 / 摩尔多瓦基希讷乌", "Kyiv, Ukraine / Chisinau, Moldova",
               "乌克兰、摩尔多瓦获候选地位", "Ukraine and Moldova gain candidate status",
               "两国在递交申请数月后同时获欧洲理事会授予候选国地位，欧盟扩员队列首次大规模向东延伸到前苏联空间。",
               "Both received candidate status months after applying, extending the enlargement queue deep into the post-Soviet space."),
        summit("sarajevo-2022", 8, 2022, "萨拉热窝", "Sarajevo", "波黑", "Bosnia and Herzegovina", "BA", 43.8563, 18.4131,
               "2022年12月15日", "15 December 2022", "波黑萨拉热窝", "Sarajevo, Bosnia and Herzegovina",
               "波黑获候选地位，科索沃地区提交入盟申请", "Bosnia gains candidate status; Kosovo* applies",
               "欧洲理事会授予波黑候选国地位；同日科索沃地区递交入盟申请，欧盟口径仍将其列为潜在候选，尚未授予候选地位。",
               "Bosnia and Herzegovina gained candidate status while Kosovo* submitted its application, remaining a potential candidate under the EU wording."),
        summit("tbilisi-2023", 9, 2023, "第比利斯", "Tbilisi", "格鲁吉亚", "Georgia", "GE", 41.7151, 44.8271,
               "2023年12月14—15日", "14–15 December 2023", "格鲁吉亚第比利斯", "Tbilisi, Georgia",
               "格鲁吉亚获候选地位", "Georgia gains candidate status",
               "格鲁吉亚在 2022 年获得欧洲前景后于 2023 年 12 月成为第九个候选国；同期欧盟决定在条件达标后与波黑开启谈判。",
               "Georgia became the ninth candidate in December 2023; the EU also decided to open talks with Bosnia once conditions were met."),
        summit("brussels-2024", 10, 2024, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "2024年3月21日 / 6月25日", "21 March / 25 June 2024", "比利时布鲁塞尔", "Brussels, Belgium",
               "波黑谈判获批，乌摩首届政府间会议", "Bosnia talks approved; Ukraine and Moldova open negotiations",
               "欧洲理事会 3 月决定与波黑开启入盟谈判，6 月 25 日欧盟分别与乌克兰、摩尔多瓦举行首届政府间会议，九国队列进入谈判与待谈判两个梯队。",
               "The European Council approved talks with Bosnia in March, and first intergovernmental conferences with Ukraine and Moldova opened in June."),
    ]
    # a2 -> (分组, 获候选地位或提交申请年, 早期队列, 里程碑索引)
    SPEC = {
        "TR": ("early", 1999, True, 1), "MK": ("early", 2005, True, 3),
        "ME": ("early", 2010, True, 4), "RS": ("early", 2012, True, 4),
        "AL": ("early", 2014, True, 5),
        "UA": ("recent", 2022, False, 6), "MD": ("recent", 2022, False, 6),
        "BA": ("recent", 2022, False, 7), "GE": ("recent", 2023, False, 8),
        "XK": ("potential", 2022, False, 7),
    }
    NOTES = {
        "TR": ("1999 年获候选地位、2005 年启动入盟谈判，是队列里最早的一国；2018 年起谈判实际冻结，但候选国身份保留。",
               "Candidate since 1999 with talks opened in 2005; negotiations effectively frozen since 2018 while the status remains."),
        "MK": ("2005 年获候选地位，因与希腊的国名争议等到 2020 年改名后才扫清障碍，2022 年 7 月举行首届政府间会议。",
               "Candidate since 2005, held back by the name dispute with Greece until 2020; first intergovernmental conference in July 2022."),
        "ME": ("2010 年获候选、2012 年开谈判，已开启全部 33 个章节并暂时关闭 23 个，是九国中进度最靠前的候选国。",
               "Candidate since 2010 with talks opened in 2012; all 33 chapters opened and 23 provisionally closed, the front-runner of the nine."),
        "RS": ("2012 年获候选、2014 年开谈判；同时是北约之外的军事中立国，也是西巴尔干面积最大的候选国。",
               "Candidate since 2012, talks since 2014; militarily non-aligned and the largest western Balkan candidate by area."),
        "AL": ("2014 年获候选、2022 年开谈判，2025 年 12 月已开启全部 33 个章节，进度仅次于黑山。",
               "Candidate since 2014, talks since 2022; by December 2025 all 33 chapters had been opened."),
        "UA": ("2022 年 3 月递交申请、6 月 23 日与摩尔多瓦同批获候选地位，2024 年 6 月举行首届政府间会议。",
               "Applied in March 2022 and became a candidate that June alongside Moldova; first intergovernmental conference in June 2024."),
        "MD": ("2022 年与乌克兰同批获候选地位，2024 年 6 月开启谈判，2026 年 12 月已开启全部 33 个章节。",
               "Candidate alongside Ukraine in 2022, talks since June 2024, with all 33 chapters opened by December 2026."),
        "BA": ("2022 年 12 月获候选地位，2024 年 3 月获准开启谈判，但谈判框架仍需完成改革步骤后才正式启动。",
               "Candidate since December 2022; talks approved in March 2024 but the negotiating framework awaits further reform steps."),
        "GE": ("2022 年获欧洲前景、2023 年 12 月成为第九个候选国；此后进程事实上停滞，谈判尚未开启。",
               "Gained a European perspective in 2022 and candidate status in December 2023; the process has since stalled without opened talks."),
        "XK": ("欧盟官方口径列为唯一「潜在候选」，2022 年 12 月提交入盟申请但尚未获候选地位。此称法不预断地位问题，符合联合国安理会第 1244 号决议。",
               "The only potential candidate under EU wording; applied in December 2022 without candidate status. The designation is without prejudice to status, in line with UNSCR 1244/1999."),
        "NO": ("两次公投否决入盟，现通过 EEA 进入单一市场；不属于候选国队列。",
               "Twice rejected EU membership and now accesses the single market through the EEA; outside the candidate queue."),
        "CH": ("2003 年曾递交入盟申请后长期搁置，现通过双边协议与欧盟衔接，不属于候选国队列。",
               "Filed an application in 2003 that has long been shelved; now linked to the EU by bilateral treaties, outside the candidate queue."),
        "GB": ("1973 年入盟、2020 年退出，是欧盟史上唯一完成退出的国家；脱欧后与候选国方向相反。",
               "Joined in 1973 and left in 2020, the only state to complete withdrawal — the reverse of the candidate path."),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            nzh = f"{info(a2)['name']}于 {since} 年获欧盟候选国地位，属于{reg[g]['name']}。"
            nen = f"{info(a2)['nameEn']} gained EU candidate status in {since}, part of the {reg[g]['nameEn']}."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 1 for a2 in SPEC}
    # 潜在候选（科索沃地区）单列灰蓝一档，与正式候选国区分
    flags["XK"] = 2
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    geo = build_geo("candidates", flags, region_by_a2, milestones)
    payload = {
        "meta": {
            "slug": slug, "title": "欧盟候选国与扩员队列分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "欧盟统计局 Eurostat《Glossary: Candidate countries》（9 个候选国 + 1 个潜在候选，含各国获候选地位日期）",
                "欧盟委员会扩员总司 2026 年 11 月《State of play · EU accession negotiations》与各国国别页",
                "欧洲理事会结论（1993 哥本哈根、1999 赫尔辛基、2003 塞萨洛尼基、2022—2024 扩员决定）",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#274057",
                      "formerName": "潜在候选 · 未获候选地位", "auName": "潜在候选 · 未获候选地位"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "candidates.json")


# ══════════════════════════════════════════════════════════════════
# 6. EEA / EFTA 与欧洲单一市场 eea-single-market
# ══════════════════════════════════════════════════════════════════
def build_eea() -> None:
    slug = "eea-single-market"
    regions = [
        {"id": "eu-eea", "name": "欧盟 27 国 · EEA 成员", "nameEn": "EU 27 · EEA members", "color": "#3d9bb0"},
        {"id": "efta-eea", "name": "EFTA 三国 · EEA 成员", "nameEn": "EFTA three · EEA members", "color": "#e8b45c"},
        {"id": "bilateral", "name": "EFTA · 非 EEA（瑞士）", "nameEn": "EFTA · outside the EEA (Switzerland)", "color": "#5a7392"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("stockholm-1960", 1, 1960, "斯德哥尔摩", "Stockholm", "瑞典", "Sweden", "SE", 59.3293, 18.0686,
               "1960年1月4日签署 / 5月3日生效", "Signed 4 January 1960; in force 3 May",
               "瑞典斯德哥尔摩", "Stockholm, Sweden",
               "EFTA 成立，七国另起自由贸易圈", "EFTA founded as a seven-state free-trade bloc",
               "英国、丹麦、挪威、葡萄牙、瑞典、瑞士、奥地利签署《斯德哥尔摩公约》，成立欧洲自由贸易联盟，与欧共体形成「内六外七」格局。",
               "The UK, Denmark, Norway, Portugal, Sweden, Switzerland and Austria signed the Stockholm Convention, creating a rival free-trade bloc."),
        summit("luxembourg-1984", 2, 1984, "卢森堡", "Luxembourg", "卢森堡", "Luxembourg", "LU", 49.6116, 6.1319,
               "1984年4月9日", "9 April 1984", "卢森堡卢森堡市", "Luxembourg City, Luxembourg",
               "卢森堡宣言提出「欧洲经济空间」", "Luxembourg Declaration launches the European Economic Space",
               "欧共体与 EFTA 部长级会议发表联合宣言，提出消除贸易壁垒、把单一市场规则扩展到 EFTA 国家，为 EEA 谈判定下方向。",
               "A joint EC–EFTA declaration proposed extending single-market rules to EFTA states, setting the direction for EEA negotiations."),
        summit("porto-1992", 3, 1992, "波尔图", "Porto", "葡萄牙", "Portugal", "PT", 41.1579, -8.6291,
               "1992年5月2日", "2 May 1992", "葡萄牙波尔图", "Porto, Portugal",
               "《欧洲经济区协定》签署", "EEA Agreement signed",
               "欧共体 12 国与 EFTA 7 国在波尔图签署协定，约定把货物、人员、服务、资本四大自由扩展到 19 国范围。",
               "The EC 12 and EFTA 7 signed the agreement extending the four freedoms across nineteen states."),
        summit("bern-1992", 4, 1992, "伯尔尼", "Bern", "瑞士", "Switzerland", "CH", 46.9480, 7.4474,
               "1992年12月6日", "6 December 1992", "瑞士伯尔尼", "Bern, Switzerland",
               "瑞士公投否决，EEA 由 19 国缩至 17 国", "Swiss referendum rejects; EEA shrinks from 19 to 17",
               "瑞士以 50.3% 反对票否决加入 EEA，因与列支敦士登的关税与司法联系，后者也无法如期加入；1993 年《补充协定》补上发展基金缺口后协定才得以生效。",
               "A 50.3% 'no' vote kept Switzerland out and delayed Liechtenstein; a 1993 supplementary agreement closed the development-fund gap."),
        summit("brussels-1994", 5, 1994, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "1994年1月1日", "1 January 1994", "比利时布鲁塞尔", "Brussels, Belgium",
               "EEA 生效，单一市场扩到 EFTA 国家", "EEA takes effect; the single market reaches EFTA states",
               "《EEA 协定》生效，非欧盟成员须采纳大部分欧盟单一市场立法，但在欧洲议会与理事会没有表决权；EFTA 监察委员会与 EFTA 法院负责监督。",
               "Non-EU members adopted most single-market law without a vote in the European Parliament or Council, overseen by the EFTA Surveillance Authority and Court."),
        summit("vaduz-1995", 6, 1995, "瓦杜兹", "Vaduz", "列支敦士登", "Liechtenstein", "LI", 47.1410, 9.5209,
               "1995年5月1日", "1 May 1995", "列支敦士登瓦杜兹", "Vaduz, Liechtenstein",
               "列支敦士登加入，EFTA 缩至四国", "Liechtenstein joins; EFTA falls to four",
               "列支敦士登成为 EEA 第 17 个成员；同年奥地利、芬兰、瑞典由 EFTA 转入欧盟，EFTA 只剩下冰岛、列支敦士登、挪威、瑞士四国。",
               "Liechtenstein became the 17th EEA member, while Austria, Finland and Sweden moved from EFTA into the EU, leaving four EFTA states."),
        summit("bern-2002", 7, 2002, "伯尔尼", "Bern", "瑞士", "Switzerland", "CH", 46.9480, 7.4474,
               "1999年6月21日签署 / 2002年6月1日生效", "Signed 21 June 1999; in force 1 June 2002",
               "瑞士伯尔尼", "Bern, Switzerland",
               "瑞士以双边协议 I 换取部分单一市场准入", "Switzerland gains partial access via Bilateral Agreements I",
               "七项双边协议覆盖人员自由流动、航空、陆运、农业、技术壁垒、公共采购与科研，瑞士逐项对接单一市场但不加入 EEA、不接受共同决策与自动立法采纳。",
               "Seven sectoral deals cover free movement, air and land transport, agriculture, technical barriers, procurement and research, without EEA membership or automatic law adoption."),
        summit("brussels-2004", 8, 2004, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "2004年5月1日", "1 May 2004", "比利时布鲁塞尔", "Brussels, Belgium",
               "欧盟东扩带动 EEA 同步扩容", "EU enlargement extends the EEA",
               "十国入盟后 EEA 随之扩至 25 国；2007 年保加利亚与罗马尼亚、2013 年克罗地亚入盟后，EEA 形成今天的 30 国格局。",
               "Ten new EU states took the EEA to 25; Bulgaria and Romania (2007) and Croatia (2013) brought it to today's thirty."),
    ]
    SPEC = {}
    for a2, since in EU_SINCE.items():
        SPEC[a2] = ("eu-eea", since, since <= 1995, 4 if since <= 1994 else (5 if since == 1995 else 7))
    SPEC.update({
        "IS": ("efta-eea", 1994, True, 4),
        "NO": ("efta-eea", 1994, True, 4),
        "LI": ("efta-eea", 1995, True, 5),
        "CH": ("bilateral", 2002, False, 6),
    })
    NOTES = {
        "IS": ("EFTA 与 EEA 成员，1994 年起采纳单一市场四大自由，但不参与欧盟共同农业、渔业、关税同盟与货币政策。",
               "An EFTA and EEA state since 1994 adopting the four freedoms, but outside the CAP, CFP, customs union and monetary union."),
        "NO": ("EFTA 与 EEA 成员，两次公投否决入盟，却通过 EEA 进入单一市场，并通过特别协议加入申根区。",
               "An EFTA and EEA state that twice rejected EU membership yet enters the single market through the EEA and Schengen through separate agreements."),
        "LI": ("1995 年才加入 EEA，是面积最小的 EEA 成员；与瑞士的关税与司法联系使其加入时间晚于冰岛、挪威。",
               "Joined the EEA in 1995 as its smallest member; customs and judicial ties to Switzerland delayed its entry."),
        "CH": ("EFTA 成员但 1992 年公投否决 EEA；靠双边协议逐项获得单一市场部分准入，不自动采纳欧盟新法，也不在 EFTA 监察委员会管辖内。",
               "An EFTA state that rejected the EEA in 1992; gains partial access via bilateral treaties, without automatic adoption of EU law."),
        "GB": ("1960 年 EFTA 创始七国之一，1973 年转入欧共体，2020 年脱欧后既不在 EU 也不在 EEA；本图不列为成员。",
               "An EFTA founder in 1960, moved to the EC in 1973, and left the EU in 2020; now outside both the EU and the EEA."),
        "DK": ("1960 年 EFTA 创始国、1973 年转入欧共体，今天是 EEA 成员；保留克朗并通过 ERM II 锚定欧元。",
               "An EFTA founder in 1960 that joined the EC in 1973; today an EEA member keeping the krone pegged via ERM II."),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            nzh = f"{info(a2)['name']}通过欧盟成员身份进入 EEA（{since} 年入盟），适用货物、人员、服务、资本四大自由。"
            nen = f"{info(a2)['nameEn']} is in the EEA through EU membership (joined {since}), applying the four freedoms."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 1 for a2 in SPEC}
    flags["CH"] = 2
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    geo = build_geo("eea", flags, region_by_a2, milestones, allow_schematic=True, schematic_scale=1.6)
    payload = {
        "meta": {
            "slug": slug, "title": "EEA / EFTA 与欧洲单一市场分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "《欧洲经济区协定》（1992 波尔图签署、1994-01-01 生效）与 1993 年《补充协定》",
                "EFTA 官方 efta.int（1960 斯德哥尔摩公约、现行四国名单）、欧盟官网 EEA 成员说明",
                "中国检察网《欧洲一体化的多样路径》（2026-08，EEA/EFTA/瑞士双边协议辨析）",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#274057",
                      "formerName": "EFTA · 非 EEA（瑞士）", "auName": "EFTA · 非 EEA（瑞士）"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "eea.json")


# ══════════════════════════════════════════════════════════════════
# 7. 欧元区外的欧元使用区 euro-outside-eurozone
# ══════════════════════════════════════════════════════════════════
def build_euro_outside() -> None:
    slug = "euro-outside-eurozone"
    regions = [
        {"id": "agreement", "name": "与欧盟签货币协议（4）", "nameEn": "Monetary agreements with the EU (4)", "color": "#3d9bb0"},
        {"id": "unilateral", "name": "单方面使用欧元（2）", "nameEn": "Unilateral euro use (2)", "color": "#e8b45c"},
        {"id": "erm", "name": "ERM II 锚定但保留本币", "nameEn": "ERM II peg, keeps its own currency", "color": "#5a7392"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("frankfurt-1999", 1, 1999, "法兰克福", "Frankfurt", "德国", "Germany", "DE", 50.1109, 8.6821,
               "1999年1月1日", "1 January 1999", "德国法兰克福", "Frankfurt, Germany",
               "欧元启动，丹麦进入 ERM II", "Euro launches; Denmark enters ERM II",
               "欧元作为记账货币启动，ERM II 取代欧洲货币体系成为汇率机制；丹麦克朗以 ±2.25% 的窄幅区间锚定欧元，但不采用欧元现金。",
               "The euro launched as book money and ERM II replaced the EMS; the Danish krone pegged within ±2.25% without adopting euro cash."),
        summit("copenhagen-2000", 2, 2000, "哥本哈根", "Copenhagen", "丹麦", "Denmark", "DK", 55.6761, 12.5683,
               "2000年9月28日", "28 September 2000", "丹麦哥本哈根", "Copenhagen, Denmark",
               "丹麦公投否决欧元，保留法定豁免", "Danish referendum rejects the euro; opt-out retained",
               "丹麦以 53.2% 反对票否决采用欧元，延续 1992 年《马斯特里赫特条约》后取得的法定豁免，成为 ERM II 里唯一不使用欧元的国家。",
               "A 53.2% 'no' vote kept Denmark's legal opt-out from 1992, making it the only ERM II member not using the euro."),
        summit("frankfurt-2002", 3, 2002, "法兰克福", "Frankfurt", "德国", "Germany", "DE", 50.1109, 8.6821,
               "2002年1月1日", "1 January 2002", "德国法兰克福 / 欧元区各国", "Frankfurt, Germany / euro area",
               "欧元现金流通，两个非欧盟实体转用欧元", "Euro cash circulates; two non-EU entities switch",
               "十二国本币退出流通；黑山与科索沃地区此前以德国马克为实际货币，随马克退出改以欧元为支付工具，与欧盟没有货币协议。",
               "Twelve states replaced national cash; Montenegro and Kosovo*, which had used the Deutsche Mark, switched to the euro without any agreement."),
        summit("monaco-2002", 4, 2002, "摩纳哥", "Monaco", "摩纳哥", "Monaco", "MC", 43.7384, 7.4246,
               "2001年12月24日 / 2002年1月1日", "24 December 2001 / 1 January 2002",
               "摩纳哥 / 圣马力诺 / 梵蒂冈", "Monaco / San Marino / Vatican City",
               "三个微型国凭货币协议换用欧元", "Three micro-states adopt the euro under agreements",
               "摩纳哥原用法国法郎、圣马力诺与梵蒂冈原用意大利里拉，随母国换币并通过与欧盟的货币协议使用欧元，还可铸造少量自有欧元硬币。",
               "Former French-franc and Italian-lira users adopted the euro under agreements with the EU and may mint limited national euro coins."),
        summit("rome-2009", 5, 2009, "罗马", "Rome", "意大利", "Italy", "IT", 41.9028, 12.4964,
               "2009年12月16日 / 2010年生效", "16 December 2009 / in force 2010",
               "意大利罗马 / 梵蒂冈城", "Rome, Italy / Vatican City",
               "圣马力诺、梵蒂冈签订新货币协议", "New monetary agreements for San Marino and the Vatican",
               "欧盟与两国重签协议，明确铸币面值上限、防伪与监管规则；四国协议体系至此定型，安道尔仍在与欧盟谈判。",
               "The EU re-signed agreements setting coin-issue ceilings and oversight rules; Andorra was still negotiating."),
        summit("andorra-2011", 6, 2011, "安道尔城", "Andorra la Vella", "安道尔", "Andorra", "AD", 42.5063, 1.5218,
               "2011年6月30日签署 / 2012年4月1日生效", "Signed 30 June 2011; in force 1 April 2012",
               "安道尔安道尔城", "Andorra la Vella, Andorra",
               "安道尔成为第四个协议国", "Andorra becomes the fourth agreement state",
               "安道尔此前并行使用法国法郎与西班牙比塞塔、后实际使用欧元，2011 年与欧盟签署货币协议，2013 年起发行自有欧元硬币。",
               "Having used the franc and peseta before the euro, Andorra signed a monetary agreement in 2011 and issued its own coins from 2013."),
        summit("sofia-2020", 7, 2020, "索非亚", "Sofia", "保加利亚", "Bulgaria", "BG", 42.6977, 23.3219,
               "2020年7月10日", "10 July 2020", "保加利亚索非亚", "Sofia, Bulgaria",
               "保加利亚加入 ERM II，与丹麦并列", "Bulgaria joins ERM II alongside Denmark",
               "保加利亚列弗以 1 欧元兑 1.95583 的固定汇率进入 ERM II，同时加入银行业联盟，成为欧元区「候车室」的第二个成员。",
               "The lev entered ERM II at 1.95583 per euro alongside the Banking Union, making Bulgaria the second member of the euro waiting room."),
        summit("sofia-2026", 8, 2026, "索非亚", "Sofia", "保加利亚", "Bulgaria", "BG", 42.6977, 23.3219,
               "2026年1月1日", "1 January 2026", "保加利亚索非亚", "Sofia, Bulgaria",
               "保加利亚入区，ERM II 只剩丹麦", "Bulgaria adopts the euro; Denmark alone in ERM II",
               "保加利亚成为欧元区第 21 国并退出 ERM II，ERM II 重新只剩丹麦；区外使用欧元的四个协议国、两个单方面使用实体格局不变。",
               "Bulgaria became the 21st euro-area member and left ERM II, leaving Denmark alone; the four agreement states and two unilateral users remain unchanged."),
    ]
    # a2 -> (分组, 起始年, 早期采用, 里程碑索引)
    SPEC = {
        "MC": ("agreement", 2002, True, 3), "SM": ("agreement", 2002, True, 3),
        "VA": ("agreement", 2002, True, 3), "AD": ("agreement", 2012, False, 5),
        "ME": ("unilateral", 2002, True, 2), "XK": ("unilateral", 2002, True, 2),
        "DK": ("erm", 1999, True, 0),
    }
    NOTES = {
        "MC": ("原使用法国法郎，2001 年与欧盟（经法国）签货币协议，2002 年改用欧元并可发行少量自有欧元硬币；不是欧元区成员，在欧洲央行与欧元集团无代表。",
               "Former French-franc user with a 2001 monetary agreement; uses the euro and mints limited coins, but has no seat at the ECB or Eurogroup."),
        "SM": ("原使用意大利里拉，通过货币协议使用欧元，2009 年与欧盟重签协议规范铸币上限；不是欧元区成员。",
               "Former Italian-lira user under a monetary agreement renewed in 2009; outside the euro area."),
        "VA": ("面积最小的欧元使用实体，原用意大利里拉，通过货币协议使用欧元，其欧元硬币因发行量小成为收藏品。",
               "The smallest euro-using entity, a former lira user under a monetary agreement; its low-mintage coins are collectors' items."),
        "AD": ("曾并行使用法国法郎与西班牙比塞塔，2011 年与欧盟签货币协议、2012 年生效、2013 年起铸币，是四个协议国中最晚完成手续的一国。",
               "Used the franc and peseta before signing a 2011 agreement that took effect in 2012; the last of the four agreement states."),
        "ME": ("1999 年以德国马克为实际货币、2002 年随马克退出单方面改用欧元，与欧盟没有货币协议，不能铸造自有欧元硬币，也不能参与欧洲央行决策。",
               "Adopted the Deutsche Mark in 1999 and the euro unilaterally in 2002; no agreement, no coin issuance, no ECB representation."),
        "XK": ("1999 年由联合国特派团引入德国马克、2002 年改以欧元，属单方面使用；与欧盟无货币协议。此称法不预断地位问题，符合联合国安理会第 1244 号决议。",
               "The Deutsche Mark was introduced in 1999 and replaced by the euro in 2002 unilaterally, without an agreement. The designation is without prejudice to status, in line with UNSCR 1244/1999."),
        "DK": ("1992 年获欧元法定豁免、2000 年公投再次否决，保留丹麦克朗并通过 ERM II 以 ±2.25% 区间锚定欧元；不用欧元，但货币政策跟随欧洲央行。",
               "A legal opt-out since 1992 confirmed by the 2000 referendum; keeps the krone pegged within ±2.25% in ERM II while following ECB policy."),
        "BG": ("2020 年加入 ERM II、2026 年 1 月 1 日成为欧元区第 21 国并退出 ERM II；本图把它作为区外使用史的终点，不计入主角。",
               "Entered ERM II in 2020 and joined the euro area as its 21st member on 1 January 2026; shown here as the endpoint of the outside-euro story."),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            nzh = f"{info(a2)['name']}自 {since} 年起{reg[g]['name']}。"
            nen = f"{info(a2)['nameEn']} has belonged to {reg[g]['nameEn']} since {since}."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 1 for a2 in SPEC}
    flags["DK"] = 2
    # 欧元区 21 国作为低调背景档，说明「本图主角是区外使用」
    for a2 in ["DE", "FR", "IT", "NL", "BE", "LU", "AT", "PT", "ES", "FI", "IE",
               "GR", "SI", "CY", "MT", "SK", "EE", "LV", "LT", "HR", "BG"]:
        flags[a2] = 3
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    geo = build_geo("euro-outside", flags, region_by_a2, milestones,
                    allow_schematic=True, schematic_scale=3.5,
                    extra_props={a2: {"regionName": "欧元区正式成员 · 背景",
                                      "regionNameEn": "Euro-area member · background"}
                                 for a2, v in flags.items() if v == 3})
    payload = {
        "meta": {
            "slug": slug, "title": "欧元区外的欧元使用区分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "欧洲央行 ecb.europa.eu（欧元启动、ERM II、货币协议与区外现金流通）",
                "欧盟与摩纳哥、圣马力诺、梵蒂冈、安道尔的货币协议文本与生效公告",
                "欧盟理事会 2025-07-08 保加利亚入区最终立法（2026-01-01 生效，退出 ERM II）",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#31506d",
                      "formerName": "ERM II · 保留本币", "auName": "欧元区正式成员 · 背景"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "euro-outside.json")


# ══════════════════════════════════════════════════════════════════
# 8. 北约伙伴体系 nato-partners
# ══════════════════════════════════════════════════════════════════
def build_nato_partners() -> None:
    slug = "nato-partners"
    regions = [
        {"id": "pfp", "name": "和平伙伴关系 PfP（18 国）", "nameEn": "Partnership for Peace (18)", "color": "#3d9bb0"},
        {"id": "global", "name": "全球伙伴 Global Partners（9 国）", "nameEn": "Global Partners (9)", "color": "#e8b45c"},
        {"id": "med", "name": "地中海对话（7 国）", "nameEn": "Mediterranean Dialogue (7)", "color": "#d97a5a"},
        {"id": "ici", "name": "伊斯坦布尔合作倡议（4 国）", "nameEn": "Istanbul Cooperation Initiative (4)", "color": "#7ea87a"},
        {"id": "nato", "name": "北约成员国（32 国，本图背景）", "nameEn": "NATO members (32, background)", "color": "#31506d"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("brussels-1994", 1, 1994, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "1994年1月10日—11日", "10–11 January 1994", "比利时布鲁塞尔", "Brussels, Belgium",
               "和平伙伴关系计划 PfP 启动", "Partnership for Peace launched",
               "北约布鲁塞尔峰会正式启动和平伙伴关系计划，向中东欧与前苏联国家开放：承认民主标准、尊重现有边界，可向北约总部派联络官，但既不给安全保障，也不承诺成员资格。",
               "The Brussels summit opened the Partnership for Peace to Central and Eastern Europe and the former USSR: democratic standards, respect for borders and liaison officers, but no security guarantee and no membership promise."),
        summit("brussels-1994-med", 2, 1994, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "1994年12月", "December 1994", "比利时布鲁塞尔", "Brussels, Belgium",
               "地中海对话启动", "Mediterranean Dialogue launched",
               "北约外长在布鲁塞尔决定与埃及、以色列、毛里塔尼亚、摩洛哥、突尼斯开启地中海对话；约旦 1995 年、阿尔及利亚 2000 年陆续加入，形成 7 国对话机制。",
               "NATO foreign ministers launched the Mediterranean Dialogue with Egypt, Israel, Mauritania, Morocco and Tunisia; Jordan joined in 1995 and Algeria in 2000, making seven."),
        summit("paris-1997", 3, 1997, "巴黎", "Paris", "法国", "France", "FR", 48.8566, 2.3522,
               "1997年5月27日", "27 May 1997", "法国巴黎", "Paris, France",
               "《北约—俄罗斯基础文件》签署", "NATO–Russia Founding Act signed",
               "北约与俄罗斯签署《相互关系的建立与发展基础文件》，设立北约—俄罗斯常设联合理事会；2022 年后合作中断，俄罗斯仍是欧安组织参与国。",
               "NATO and Russia signed the Founding Act and created the Permanent Joint Council; cooperation broke down after 2022, while Russia remains an OSCE participating State."),
        summit("madrid-1997", 4, 1997, "马德里", "Madrid", "西班牙", "Spain", "ES", 40.4168, -3.7038,
               "1997年7月9日", "9 July 1997", "西班牙马德里", "Madrid, Spain",
               "《北约—乌克兰特别伙伴关系宪章》签署", "NATO–Ukraine Charter signed",
               "北约马德里峰会通过《宪章》，确立北约—乌克兰特别伙伴关系与北约—乌克兰委员会；乌克兰当时尚未提出加入北约的申请。",
               "The Madrid summit adopted the Charter creating a distinctive partnership and the NATO–Ukraine Commission; Ukraine had not yet applied for membership."),
        summit("washington-1999", 5, 1999, "华盛顿", "Washington", "美国", "United States", "US", 38.9072, -77.0369,
               "1999年4月23日—25日", "23–25 April 1999", "美国华盛顿", "Washington, D.C., United States",
               "华盛顿峰会推出成员国行动计划 MAP", "Membership Action Plan launched in Washington",
               "北约成立 50 周年峰会推出成员国行动计划（MAP），波兰、匈牙利、捷克成为第一批入约的前华约国家；乌克兰、格鲁吉亚当时都没有进入 MAP。",
               "The 50th-anniversary summit launched the Membership Action Plan; Poland, Hungary and Czechia became the first former Warsaw Pact members to join. Ukraine and Georgia were not offered a MAP."),
        summit("istanbul-2004", 6, 2004, "伊斯坦布尔", "Istanbul", "土耳其", "Türkiye", "TR", 41.0082, 28.9784,
               "2004年6月28日—29日", "28–29 June 2004", "土耳其伊斯坦布尔", "Istanbul, Türkiye",
               "伊斯坦布尔峰会：ICI 启动、地中海对话扩容", "Istanbul summit launches the ICI",
               "北约完成冷战后最大一轮东扩至 26 国；同期启动伊斯坦布尔合作倡议（巴林、科威特、卡塔尔、阿联酋），并提出与全球伙伴建立联系。",
               "NATO enlarged to 26 members; the same summit launched the Istanbul Cooperation Initiative with Bahrain, Kuwait, Qatar and the UAE, and began outreach to global partners."),
        summit("bucharest-2008", 7, 2008, "布加勒斯特", "Bucharest", "罗马尼亚", "Romania", "RO", 44.4268, 26.1025,
               "2008年4月2日—4日", "2–4 April 2008", "罗马尼亚布加勒斯特", "Bucharest, Romania",
               "布加勒斯特峰会：对乌克兰、格鲁吉亚的入约承诺", "Bucharest summit: membership pledge for Ukraine and Georgia",
               "峰会公报称乌克兰和格鲁吉亚「将来会成为北约成员」，但未给出成员国行动计划；这是两国入约路径的关键分岔点。",
               "The declaration said Ukraine and Georgia 'will become members of NATO' without granting a Membership Action Plan, a pivotal fork in both countries' paths."),
        summit("newport-2014", 8, 2014, "纽波特", "Newport", "英国", "United Kingdom", "GB", 51.5842, -2.9977,
               "2014年9月4日—5日", "4–5 September 2014", "英国威尔士纽波特", "Newport, Wales, United Kingdom",
               "威尔士峰会设立强化机会伙伴 EOP", "Enhanced Opportunities Partners created",
               "克里米亚事件后，北约在威尔士峰会设立 5 个「强化机会伙伴」：澳大利亚、芬兰、格鲁吉亚、约旦、瑞典；芬兰、瑞典后于 2023、2024 年转为成员，EOP 剩下澳、格、约 3 国。",
               "After Crimea, NATO created five Enhanced Opportunities Partners — Australia, Finland, Georgia, Jordan and Sweden; Finland and Sweden later joined NATO, leaving Australia, Georgia and Jordan."),
        summit("madrid-2022", 9, 2022, "马德里", "Madrid", "西班牙", "Spain", "ES", 40.4168, -3.7038,
               "2022年6月29日—30日", "29–30 June 2022", "西班牙马德里", "Madrid, Spain",
               "马德里峰会：印太四伙伴首次参会", "Madrid summit: the Indo-Pacific four attend",
               "俄乌战争后北约通过新战略概念，首次邀请日本、韩国、澳大利亚、新西兰四国领导人出席；芬兰、瑞典的入约议定书也在峰会期间签署。",
               "After Russia's full-scale invasion of Ukraine, NATO adopted a new Strategic Concept and for the first time hosted Japan, Korea, Australia and New Zealand; accession protocols for Finland and Sweden were signed."),
        summit("vilnius-2023", 10, 2023, "维尔纽斯", "Vilnius", "立陶宛", "Lithuania", "LT", 54.6872, 25.2797,
               "2023年7月11日—12日", "11–12 July 2023", "立陶宛维尔纽斯", "Vilnius, Lithuania",
               "维尔纽斯峰会：北约—乌克兰理事会成立", "Vilnius summit creates the NATO–Ukraine Council",
               "北约取消乌克兰入约所需的成员国行动计划这一步骤，改以「年度政治对话 + 改革计划」推进；乌克兰于 2022 年 9 月 30 日递交入约申请，但仍未获成员资格。",
               "NATO removed the Membership Action Plan requirement for Ukraine, replacing it with annual political dialogue and a reform roadmap; Ukraine applied on 30 September 2022 but remains outside."),
        summit("washington-2024", 11, 2024, "华盛顿", "Washington", "美国", "United States", "US", 38.9072, -77.0369,
               "2024年7月9日—11日", "9–11 July 2024", "美国华盛顿", "Washington, D.C., United States",
               "华盛顿峰会 75 周年：乌克兰入约道路「不可逆」", "75th-anniversary summit: Ukraine's path called irreversible",
               "北约庆祝成立 75 周年，公报称乌克兰加入北约的道路「不可逆」；瑞典已于 2024 年 3 月 7 日入约，北约成员达到 32 国。",
               "NATO marked its 75th anniversary and called Ukraine's path to membership 'irreversible'; Sweden had joined on 7 March 2024, bringing NATO to 32 members."),
    ]
    # group, since, founding(首批伙伴 ≤1994), joinMilestone
    SPEC = {
        # 和平伙伴关系 18 国
        "RU": ("pfp", 1994, True, None), "UA": ("pfp", 1994, True, None),
        "GE": ("pfp", 1994, True, None), "AM": ("pfp", 1994, True, None),
        "AZ": ("pfp", 1994, True, None), "MD": ("pfp", 1994, True, None),
        "KZ": ("pfp", 1994, True, None), "KG": ("pfp", 1994, True, None),
        "TM": ("pfp", 1994, True, None), "UZ": ("pfp", 1994, True, None),
        "AT": ("pfp", 1995, False, None), "BY": ("pfp", 1995, False, None),
        "MT": ("pfp", 1995, False, None), "CH": ("pfp", 1996, False, None),
        "IE": ("pfp", 1999, False, None), "TJ": ("pfp", 2002, False, None),
        "BA": ("pfp", 2006, False, None), "RS": ("pfp", 2006, False, None),
        # 全球伙伴 9 国（含阿富汗暂停）
        "JP": ("global", 2022, False, 9), "KR": ("global", 2022, False, 9),
        "AU": ("global", 2022, False, 9), "NZ": ("global", 2022, False, 9),
        "PK": ("global", 2004, False, 6), "AF": ("global", 2004, False, 6),
        "IQ": ("global", 2004, False, 6), "MN": ("global", 2012, False, None),
        "CO": ("global", 2017, False, None),
        # 地中海对话 7 国
        "EG": ("med", 1994, True, 2), "IL": ("med", 1994, True, 2),
        "MA": ("med", 1994, True, 2), "TN": ("med", 1994, True, 2),
        "MR": ("med", 1994, True, 2), "JO": ("med", 1995, False, 6),
        "DZ": ("med", 2000, False, None),
        # 伊斯坦布尔合作倡议 4 国
        "BH": ("ici", 2004, False, 6), "KW": ("ici", 2004, False, 6),
        "QA": ("ici", 2004, False, 6), "AE": ("ici", 2004, False, 6),
    }
    NATO_YEARS = {
        "US": 1949, "CA": 1949, "GB": 1949, "FR": 1949, "NL": 1949, "BE": 1949, "LU": 1949,
        "DK": 1949, "NO": 1949, "IS": 1949, "PT": 1949, "IT": 1949, "GR": 1952, "TR": 1952,
        "DE": 1955, "ES": 1982, "PL": 1999, "HU": 1999, "CZ": 1999, "BG": 2004, "EE": 2004,
        "LV": 2004, "LT": 2004, "RO": 2004, "SK": 2004, "SI": 2004, "AL": 2009, "HR": 2009,
        "ME": 2017, "MK": 2020, "FI": 2023, "SE": 2024,
    }
    for a2, y in NATO_YEARS.items():
        SPEC[a2] = ("nato", y, False, None)
    NOTES = {
        "RU": ("1994 年加入和平伙伴关系；2021 年后驻北约代表处被撤销，2022 年起参与中断，状态列为暂停。俄罗斯不是北约成员，也不是欧洲委员会成员。",
               "Joined PfP in 1994; its NATO mission was withdrawn in 2021 and participation has been suspended since 2022. Not a NATO or Council of Europe member."),
        "BY": ("1995 年加入和平伙伴关系，因民主与人权争议，与北约的合作自 2021 年起暂停；白俄罗斯不是欧洲委员会成员，只参加欧安组织。",
               "Joined PfP in 1995; cooperation has been suspended since 2021 over democracy concerns. Not a Council of Europe member, only an OSCE participating State."),
        "UA": ("1994 年加入和平伙伴关系，1997 年签署特别伙伴关系宪章；2022 年 9 月 30 日递交入约申请，2023 年维尔纽斯峰会取消对乌 MAP 要求并成立北约—乌克兰理事会，但尚未获得成员资格。",
               "Joined PfP in 1994 and signed the special partnership charter in 1997; applied for membership on 30 September 2022. Vilnius 2023 dropped the MAP requirement and created the NATO–Ukraine Council, but no membership."),
        "GE": ("1994 年加入和平伙伴关系，2008 年布加勒斯特峰会获「将来入约」承诺但未获 MAP；2022 年 9 月 30 日与乌克兰同日递交入约申请，进展停滞。",
               "Joined PfP in 1994; promised eventual membership at Bucharest 2008 without a MAP; applied on 30 September 2022 alongside Ukraine and remains stalled."),
        "AF": ("2004 年起为全球伙伴，是北约驻阿富汗行动的主要伙伴；2021 年塔利班接管后伙伴关系暂停。",
               "A global partner since 2004 and the main local partner in NATO's Afghanistan mission; partnership suspended after the 2021 Taliban takeover."),
        "MT": ("1995 年加入和平伙伴关系，1996 年退出、2008 年重新加入；马耳他是欧盟成员，但不加入北约，也不是 PESCO 参与国。",
               "Joined PfP in 1995, left in 1996 and rejoined in 2008. An EU member but outside both NATO and PESCO."),
        "CH": ("1996 年加入和平伙伴关系；瑞士不是北约成员，以中立国身份通过双边安排与伙伴框架参与。",
               "Joined PfP in 1996; not a NATO member, participating as a neutral state through bilateral arrangements and the partnership framework."),
        "AT": ("1995 年加入和平伙伴关系；奥地利的中立并未阻碍它加入这一由北约主导的伙伴框架。",
               "Joined PfP in 1995; Austrian neutrality has not barred participation in NATO's partnership framework."),
        "IE": ("1999 年加入和平伙伴关系；爱尔兰奉行军事中立，1999 年后逐步扩大与北约的和平伙伴合作。",
               "Joined PfP in 1999; Ireland's military neutrality has not prevented growing partnership cooperation since then."),
        "BA": ("2006 年 12 月加入和平伙伴关系，2010 年获成员国行动计划 MAP，是北约扩员候选中进度最深的国家。",
               "Joined PfP in December 2006 and received a Membership Action Plan in 2010, the most advanced NATO aspirant."),
        "RS": ("2006 年 12 月加入和平伙伴关系；塞尔维亚 2007 年宣布军事中立，不寻求加入北约。",
               "Joined PfP in December 2006; Serbia declared military neutrality in 2007 and does not seek NATO membership."),
        "JP": ("北约全球伙伴，2022 年马德里峰会首次以印太伙伴身份出席；2024 年起与北约制定个别针对性伙伴关系计划（ITPP）。",
               "A NATO global partner; first attended the 2022 Madrid summit as an Indo-Pacific partner and has since agreed an ITPP with NATO."),
        "KR": ("北约全球伙伴，2022 年马德里峰会首次出席；韩国是北约「印太四伙伴」之一。",
               "A global partner; first attended the 2022 Madrid summit as one of NATO's Indo-Pacific four."),
        "AU": ("北约全球伙伴，2022 年马德里峰会首次出席；澳大利亚是五眼联盟成员，也是「印太四伙伴」之一。",
               "A global partner; first attended the 2022 Madrid summit and one of the Indo-Pacific four."),
        "NZ": ("北约全球伙伴，2022 年马德里峰会首次出席；新西兰与澳大利亚同为「印太四伙伴」。",
               "A global partner; first attended the 2022 Madrid summit as part of the Indo-Pacific four."),
        "PK": ("北约全球伙伴，2004 年伊斯坦布尔峰会后纳入；与北约的合作集中在反恐与地区稳定领域。",
               "A global partner designated after the 2004 Istanbul summit; cooperation with NATO focuses on counter-terrorism and regional stability."),
        "IQ": ("2004 年伊斯坦布尔峰会后成为全球伙伴；北约在伊拉克设有顾问与能力建设任务。",
               "A global partner after the 2004 Istanbul summit; NATO runs advisory and capacity-building missions in Iraq."),
        "CO": ("2017 年获北约全球伙伴地位，是拉美唯一全球伙伴；2018 年在波哥大设立北约伙伴关系联络办公室。",
               "A global partner since 2017 and the only one in Latin America; opened a NATO partnership liaison office in Bogotá in 2018."),
        "MN": ("2012 年签署个别伙伴关系与合作计划后成为全球伙伴，长期向北约在阿富汗、科索沃的行动派兵；蒙古同时是欧安组织第 57 个参与国（2012）。",
               "A global partner since an individual partnership programme in 2012; has contributed troops to NATO-led missions in Afghanistan and Kosovo, and became the 57th OSCE participating State in 2012."),
        "TR": ("1952 年加入北约，是唯一横跨欧亚的成员国；土耳其 1999 年获欧盟候选资格，入盟谈判自 2018 年冻结。",
               "Joined NATO in 1952 as its only transcontinental member; an EU candidate since 1999 whose accession talks have been frozen since 2018."),
        "US": ("1949 年华盛顿创始成员国；北约总部设在布鲁塞尔，美国是北约最大军事贡献国，又不在欧盟之内。",
               "A 1949 founder; NATO's headquarters sits in Brussels, and the US is its largest military contributor while outside the EU."),
        "CA": ("1949 年创始成员国，与美同是北约仅有的两个北美成员，不在欧盟之内。",
               "A 1949 founder and one of NATO's two North American members; outside the EU."),
        "FI": ("1994 年加入和平伙伴关系，2023 年 4 月 4 日入约成为第 31 国；芬兰同时是欧盟成员与 PESCO 参与国。",
               "Joined PfP in 1994 and became NATO's 31st member on 4 April 2023; also an EU member and PESCO participant."),
        "SE": ("1994 年加入和平伙伴关系，2024 年 3 月 7 日入约成为第 32 国；瑞典同时是欧盟成员与 PESCO 参与国。",
               "Joined PfP in 1994 and became NATO's 32nd member on 7 March 2024; also an EU member and PESCO participant."),
        "DK": ("1949 年创始成员国；1960 年是 EFTA 创始国，1973 年转入欧共体；欧盟防务豁免在 2022 年公投后废除，2023 年加入 PESCO。",
               "A 1949 founder; an EFTA founder in 1960 that moved to the EC in 1973. Its EU defence opt-out ended in a 2022 referendum and it joined PESCO in 2023."),
        "DE": ("1955 年加入北约（西德）；1990 年两德统一后，原东德地区随联邦德国一并纳入北约。",
               "Joined NATO in 1955 as West Germany; with unification in 1990, the former East German states entered NATO as well."),
        "GR": ("1952 年与土耳其同批加入北约；希腊同时是欧盟成员，与土耳其同为爱琴海争端的两方。",
               "Joined NATO in 1952 alongside Türkiye; also an EU member and the other party to the Aegean disputes."),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            if g == "nato":
                nzh = f"{info(a2)['name']}于 {since} 年加入北约，是 32 个成员国之一；本图以暗色背景呈现，用来对照北约之外的伙伴网络。"
                nen = f"{info(a2)['nameEn']} joined NATO in {since}; shown as dim background against NATO's partner tracks."
            else:
                nzh = f"{info(a2)['name']}自 {since} 年起加入{reg[g]['name'].split('（')[0]}。"
                nen = f"{info(a2)['nameEn']} has been part of {reg[g]['nameEn'].split(' (')[0]} since {since}."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 3 for a2 in NATO_YEARS}
    flags.update({a2: 1 for a2, v in SPEC.items() if v[0] != "nato"})
    # 参与暂停：俄罗斯、白俄罗斯（PfP）与阿富汗（全球伙伴）以灰蓝特殊档标出
    flags.update({"RU": 2, "BY": 2, "AF": 2})
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    join_years = {a2: v[1] for a2, v in SPEC.items()}
    geo = build_geo("nato-partners", flags, region_by_a2, milestones,
                    allow_schematic=True, schematic_scale=2.0, join_years=join_years)
    payload = {
        "meta": {
            "slug": slug, "title": "北约伙伴体系分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "中国外交部《北大西洋公约组织》（2026 年 4 月更新）：32 个成员国、和平伙伴关系 18 国、EAPC 50 国、地中海对话 7 国、伊斯坦布尔合作倡议 4 国、全球伙伴 9 国",
                "北约官网 nato.int（Partnership for Peace、Partners across the globe、Enhanced Opportunities Partner）",
                "北约历次峰会公报：布鲁塞尔 1994、马德里 1997、华盛顿 1999、伊斯坦布尔 2004、布加勒斯特 2008、威尔士 2014、马德里 2022、维尔纽斯 2023、华盛顿 2024",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#31506d",
                      "formerName": "参与暂停", "auName": "北约成员国 · 本图背景"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "nato-partners.json")


# ══════════════════════════════════════════════════════════════════
# 9. 欧洲委员会与欧安组织 coe-osce
# ══════════════════════════════════════════════════════════════════
def build_coe_osce() -> None:
    slug = "coe-osce"
    regions = [
        {"id": "coe-eu", "name": "欧盟成员国 · 同属两会（27 国）", "nameEn": "EU members in both bodies (27)", "color": "#3d9bb0"},
        {"id": "coe-other", "name": "欧洲委员会 · 非欧盟（19 国）", "nameEn": "Council of Europe, not EU (19)", "color": "#e8b45c"},
        {"id": "osce-only", "name": "仅欧安组织 · 非欧洲委员会（11 国）", "nameEn": "OSCE only, not Council of Europe (11)", "color": "#5a7392"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("london-1949", 1, 1949, "伦敦", "London", "英国", "United Kingdom", "GB", 51.5074, -0.1278,
               "1949年5月5日", "5 May 1949", "英国伦敦圣詹姆斯宫", "St James's Palace, London",
               "《欧洲委员会规约》签署，十国成立", "Ten states sign the Treaty of London",
               "比利时、丹麦、法国、爱尔兰、意大利、卢森堡、荷兰、挪威、瑞典、英国十国签署《欧洲委员会规约》；此后希腊、冰岛、土耳其从 1949—1950 年陆续加入。",
               "Belgium, Denmark, France, Ireland, Italy, Luxembourg, the Netherlands, Norway, Sweden and the UK signed the Statute; Greece, Iceland and Türkiye joined in 1949–1950."),
        summit("rome-1950", 2, 1950, "罗马", "Rome", "意大利", "Italy", "IT", 41.9028, 12.4964,
               "1950年11月4日", "4 November 1950", "意大利罗马", "Rome, Italy",
               "《欧洲人权公约》签署", "European Convention on Human Rights signed",
               "欧洲委员会起草的《欧洲人权公约》在罗马签署，1953 年生效，并设欧洲人权法院；这是欧洲委员会与欧盟最不同的制度资产。",
               "The Council of Europe's Convention on Human Rights was signed in Rome, took effect in 1953 and set up the European Court of Human Rights — the institution most unlike the EU's."),
        summit("turin-1961", 3, 1961, "都灵", "Turin", "意大利", "Italy", "IT", 45.0703, 7.6869,
               "1961年10月18日", "18 October 1961", "意大利都灵", "Turin, Italy",
               "《欧洲社会宪章》签署", "European Social Charter signed",
               "欧洲委员会通过《欧洲社会宪章》，把劳动、社会保障与住房权利写入地区条约；1965 年生效，1996 年修订。",
               "The Council of Europe adopted the European Social Charter covering labour, social security and housing rights; it took effect in 1965 and was revised in 1996."),
        summit("helsinki-1975", 4, 1975, "赫尔辛基", "Helsinki", "芬兰", "Finland", "FI", 60.1699, 24.9384,
               "1975年8月1日", "1 August 1975", "芬兰赫尔辛基", "Helsinki, Finland",
               "《赫尔辛基最后文件》签署，CSCE 成立", "Helsinki Final Act signed; CSCE created",
               "35 国签署《赫尔辛基最后文件》，确立欧洲安全与合作会议（CSCE）的三大篮子：安全、经济与环境、人权；冷战后期它成为东西方对话的主要平台。",
               "Thirty-five states signed the Final Act creating the CSCE with its three baskets — security, economy and environment, human rights — the main East–West dialogue platform of the late Cold War."),
        summit("paris-1990", 5, 1990, "巴黎", "Paris", "法国", "France", "FR", 48.8566, 2.3522,
               "1990年11月21日", "21 November 1990", "法国巴黎", "Paris, France",
               "《新欧洲巴黎宪章》通过", "Charter of Paris adopted",
               "冷战结束后的 CSCE 峰会通过《新欧洲巴黎宪章》，设秘书处、冲突预防中心与选举观察机制；也从这一年起，中东欧国家集中申请加入欧洲委员会。",
               "The post-Cold War CSCE summit adopted the Charter of Paris, creating a secretariat, conflict prevention centre and election observation; Central and Eastern European states then queued to join the Council of Europe."),
        summit("strasbourg-1993", 6, 1993, "斯特拉斯堡", "Strasbourg", "法国", "France", "FR", 48.5734, 7.7521,
               "1993年5月14日", "14 May 1993", "法国斯特拉斯堡", "Strasbourg, France",
               "前华约国家开始成批加入欧洲委员会", "Former Warsaw Pact states start joining",
               "爱沙尼亚、立陶宛、斯洛文尼亚于 5 月 14 日首批加入，捷克、斯洛伐克 6 月 30 日、罗马尼亚 10 月 7 日陆续加入；欧洲委员会由「西欧俱乐部」变成泛欧组织。",
               "Estonia, Lithuania and Slovenia joined on 14 May, followed by Czechia and Slovakia on 30 June and Romania on 7 October, turning a Western European club into a pan-European body."),
        summit("budapest-1995", 7, 1995, "布达佩斯", "Budapest", "匈牙利", "Hungary", "HU", 47.4979, 19.0402,
               "1994年12月6日决定 / 1995年1月1日生效", "Decided 6 December 1994; effective 1 January 1995",
               "匈牙利布达佩斯", "Budapest, Hungary",
               "CSCE 更名为欧安组织 OSCE", "CSCE renamed the OSCE",
               "布达佩斯峰会决定自 1995 年 1 月 1 日起把「欧洲安全与合作会议」改名为「欧洲安全与合作组织」，参与国增至 53 国。",
               "The Budapest summit decided that from 1 January 1995 the CSCE would become the Organization for Security and Co-operation in Europe; participating States soon numbered 53."),
        summit("strasbourg-1996", 8, 1996, "斯特拉斯堡", "Strasbourg", "法国", "France", "FR", 48.5734, 7.7521,
               "1996年2月28日", "28 February 1996", "法国斯特拉斯堡", "Strasbourg, France",
               "俄罗斯加入欧洲委员会", "Russia joins the Council of Europe",
               "俄罗斯在 1996 年 2 月 28 日成为欧洲委员会第 39 个成员；26 年后，部长委员会于 2022 年 3 月 16 日决定其即日退出，成为该组织史上第一个被开除的成员。",
               "Russia became the Council of Europe's 39th member on 28 February 1996; 26 years later, on 16 March 2022, the Committee of Ministers ended its membership, the first expulsion in the organisation's history."),
        summit("strasbourg-2007", 9, 2007, "斯特拉斯堡", "Strasbourg", "法国", "France", "FR", 48.5734, 7.7521,
               "2007年5月11日", "11 May 2007", "法国斯特拉斯堡", "Strasbourg, France",
               "黑山加入，欧洲委员会扩至 47 国", "Montenegro joins as the 47th member",
               "黑山在 2006 年独立后于 2007 年 5 月 11 日加入，欧洲委员会成员达到 47 国（当时含俄罗斯）；2022 年俄罗斯被开除后回到 46 国。",
               "Montenegro joined on 11 May 2007, taking the Council of Europe to 47 members including Russia; after Russia's 2022 expulsion the figure is 46."),
        summit("vienna-2012", 10, 2012, "维也纳", "Vienna", "奥地利", "Austria", "AT", 48.2082, 16.3738,
               "2012年11月22日", "22 November 2012", "奥地利维也纳", "Vienna, Austria",
               "欧安组织接纳蒙古，参与国达到 57 国", "Mongolia joins as the 57th participating State",
               "欧安组织常设理事会同意吸收蒙古为第 57 个参与国；蒙古 2004 年已是欧安组织「亚洲伙伴国」，2012 年 3 月又成为北约全球伙伴。",
               "The OSCE Permanent Council accepted Mongolia as its 57th participating State; Mongolia had been an Asian partner since 2004 and became a NATO global partner in March 2012."),
        summit("strasbourg-2022", 11, 2022, "斯特拉斯堡", "Strasbourg", "法国", "France", "FR", 48.5734, 7.7521,
               "2022年3月16日", "16 March 2022", "法国斯特拉斯堡", "Strasbourg, France",
               "俄罗斯被欧洲委员会开除，成员回到 46 国", "Russia expelled; membership falls to 46",
               "俄罗斯全面入侵乌克兰后，部长委员会依《规约》第 8 条决定俄罗斯自 2022 年 3 月 16 日起不再是欧洲委员会成员；俄罗斯仍是欧安组织参与国，欧安组织在维也纳继续其常设代表团。",
               "After Russia's full-scale invasion of Ukraine, the Committee of Ministers ended Russia's membership under Article 8 with effect from 16 March 2022; Russia remains an OSCE participating State with a permanent mission in Vienna."),
    ]
    # (group, since, founding, joinMilestone)
    SPEC = {
        # 欧盟 27 国
        "BE": ("coe-eu", 1949, True, 0), "LU": ("coe-eu", 1949, True, 0), "DK": ("coe-eu", 1949, True, 0),
        "FR": ("coe-eu", 1949, True, 0), "NL": ("coe-eu", 1949, True, 0), "IT": ("coe-eu", 1949, True, 0),
        "IE": ("coe-eu", 1949, True, 0), "SE": ("coe-eu", 1949, True, 0), "GR": ("coe-eu", 1949, True, 0),
        "DE": ("coe-eu", 1950, False, None), "PT": ("coe-eu", 1976, False, None), "ES": ("coe-eu", 1977, False, None),
        "AT": ("coe-eu", 1956, False, None), "FI": ("coe-eu", 1989, False, None), "HU": ("coe-eu", 1990, False, None),
        "PL": ("coe-eu", 1991, False, None), "BG": ("coe-eu", 1992, False, None), "EE": ("coe-eu", 1993, False, 5),
        "LT": ("coe-eu", 1993, False, 5), "SI": ("coe-eu", 1993, False, 5), "CZ": ("coe-eu", 1993, False, 5),
        "SK": ("coe-eu", 1993, False, 5), "RO": ("coe-eu", 1993, False, 5), "LV": ("coe-eu", 1995, False, None),
        "HR": ("coe-eu", 1996, False, None), "MT": ("coe-eu", 1965, False, None), "CY": ("coe-eu", 1961, False, None),
        # 欧洲委员会 · 非欧盟 19 国
        "GB": ("coe-other", 1949, True, 0), "NO": ("coe-other", 1949, True, 0), "IS": ("coe-other", 1950, False, None),
        "TR": ("coe-other", 1950, False, None), "CH": ("coe-other", 1963, False, None), "LI": ("coe-other", 1978, False, None),
        "SM": ("coe-other", 1988, False, None), "AD": ("coe-other", 1994, False, None), "MC": ("coe-other", 2004, False, None),
        "UA": ("coe-other", 1995, False, None), "MD": ("coe-other", 1995, False, None), "MK": ("coe-other", 1995, False, None),
        "AL": ("coe-other", 1995, False, None), "GE": ("coe-other", 1999, False, None),
        "AM": ("coe-other", 2001, False, None), "AZ": ("coe-other", 2001, False, None),
        "BA": ("coe-other", 2002, False, None), "RS": ("coe-other", 2003, False, None), "ME": ("coe-other", 2007, False, 8),
        # 仅 OSCE 11 国
        "RU": ("osce-only", 1975, False, None), "BY": ("osce-only", 1975, False, None),
        "US": ("osce-only", 1975, False, None), "CA": ("osce-only", 1975, False, None),
        "VA": ("osce-only", 1975, False, None), "KZ": ("osce-only", 1992, False, None),
        "KG": ("osce-only", 1992, False, None), "TJ": ("osce-only", 1992, False, None),
        "TM": ("osce-only", 1992, False, None), "UZ": ("osce-only", 1992, False, None),
        "MN": ("osce-only", 2012, False, 9),
    }
    NOTES = {
        "RU": ("1996 年 2 月 28 日加入欧洲委员会，2022 年 2 月 25 日被暂停代表权，3 月 16 日部长委员会决定其即日退出，是欧洲委员会史上第一个被开除的成员；俄罗斯仍是欧安组织参与国，1975 年以苏联身份签署《赫尔辛基最后文件》。",
               "Joined the Council of Europe on 28 February 1996; its representation was suspended on 25 February 2022 and the Committee of Ministers ended its membership on 16 March 2022, the first expulsion in the organisation's history. It remains an OSCE participating State, having signed the Helsinki Final Act in 1975 as the USSR."),
        "BY": ("白俄罗斯不是欧洲委员会成员：1993 年申请入会，议会特别嘉宾地位自 1997 年起暂停，条件是暂停执行死刑；作为欧安组织参与国，1975 年以白俄罗斯苏维埃社会主义共和国身份签署《赫尔辛基最后文件》。",
               "Not a Council of Europe member: it applied in 1993 but its parliamentary special guest status has been suspended since 1997 over the death penalty. As an OSCE participating State it signed the Helsinki Final Act in 1975 as the Byelorussian SSR."),
        "US": ("美国不是欧洲委员会成员，只在部长委员会与议会大会拥有观察员地位；但它是欧安组织参与国，1975 年签署《赫尔辛基最后文件》，欧安组织是美国与俄罗斯同席的主要欧洲安全机构。",
               "Not a Council of Europe member, holding observer status in its Committee of Ministers and Parliamentary Assembly; but a founding OSCE participant, having signed the Helsinki Final Act in 1975 — the main European security body where the US and Russia sit together."),
        "CA": ("加拿大不是欧洲委员会成员，与日本、墨西哥同为观察员国；1975 年签署《赫尔辛基最后文件》，是欧安组织 57 个参与国之一。",
               "Not a Council of Europe member but an observer alongside Japan and Mexico; signed the Helsinki Final Act in 1975 as one of the OSCE's 57 participating States."),
        "VA": ("梵蒂冈城（圣座）不是欧洲委员会成员，只派观察员；它是欧安组织参与国，1975 年签署《赫尔辛基最后文件》。",
               "Vatican City (Holy See) is not a Council of Europe member, sending only observers; it is an OSCE participating State and signed the Helsinki Final Act in 1975."),
        "KZ": ("哈萨克斯坦约 4% 领土位于乌拉尔河以西，理论上可申请欧洲委员会成员，但从未加入（仅有合作与「民主伙伴」地位）；1992 年加入 CSCE/欧安组织。",
               "About 4% of Kazakhstan lies west of the Ural river, so it could apply for Council of Europe membership but never has; it joined the CSCE/OSCE in 1992."),
        "KG": ("1992 年加入 CSCE/欧安组织，不是欧洲委员会成员；吉尔吉斯斯坦议会 2014 年获欧洲委员会「民主伙伴」地位。",
               "Joined the CSCE/OSCE in 1992; not a Council of Europe member, though its parliament holds the Council's Partner for Democracy status since 2014."),
        "TJ": ("1992 年加入 CSCE/欧安组织，不是欧洲委员会成员；欧安组织在塔吉克斯坦有长期驻场项目。",
               "Joined the CSCE/OSCE in 1992; not a Council of Europe member. The OSCE runs a long-standing field presence in Tajikistan."),
        "TM": ("1992 年加入 CSCE/欧安组织，不是欧洲委员会成员；土库曼斯坦奉行永久中立，设有欧安组织中心。",
               "Joined the CSCE/OSCE in 1992; not a Council of Europe member. Permanently neutral Turkmenistan hosts an OSCE Centre."),
        "UZ": ("1992 年加入 CSCE/欧安组织，不是欧洲委员会成员；欧安组织在乌兹别克斯坦设有项目办公室。",
               "Joined the CSCE/OSCE in 1992; not a Council of Europe member. The OSCE has a project office in Uzbekistan."),
        "MN": ("2012 年 11 月加入欧安组织成为第 57 个参与国；蒙古不是欧洲委员会成员，2012 年 3 月又成为北约全球伙伴。",
               "Became the OSCE's 57th participating State in November 2012; not a Council of Europe member, and a NATO global partner since March 2012."),
        "TR": ("1950 年加入欧洲委员会；土耳其同时是北约成员（1952）与欧盟候选国（1999 年获候选资格，谈判冻结）。",
               "Joined the Council of Europe in 1950; also a NATO member since 1952 and an EU candidate since 1999 with frozen talks."),
        "GB": ("1949 年欧洲委员会创始成员；2020 年脱欧后仍是欧洲委员会与欧安组织成员，也是《欧洲人权公约》缔约国。",
               "A 1949 founder of the Council of Europe; after Brexit in 2020 it remains a member of both the Council of Europe and the OSCE and a party to the European Convention on Human Rights."),
        "CH": ("1963 年加入欧洲委员会；瑞士同时是欧安组织参与国，但不加入欧盟与 EEA。",
               "Joined the Council of Europe in 1963; also an OSCE participating State, outside the EU and the EEA."),
        "NO": ("1949 年欧洲委员会创始成员；挪威不是欧盟成员，但通过 EEA 进入单一市场并加入申根。",
               "A 1949 founder; not an EU member, but in the single market via the EEA and in Schengen."),
        "IS": ("1950 年加入欧洲委员会；冰岛不是欧盟成员，通过 EEA 与申根同欧洲一体化对接。",
               "Joined in 1950; not an EU member, linked through the EEA and Schengen."),
        "UA": ("1995 年 11 月 9 日加入欧洲委员会；2022 年 6 月获欧盟候选国地位，同时是北约和平伙伴关系成员。",
               "Joined the Council of Europe on 9 November 1995; an EU candidate since June 2022 and a NATO PfP member."),
        "LI": ("1978 年加入欧洲委员会；列支敦士登不是欧盟成员，通过 EEA 进入单一市场。",
               "Joined in 1978; not an EU member, in the single market via the EEA."),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            if g == "coe-eu":
                nzh = f"{info(a2)['name']}于 {since} 年加入欧洲委员会，同时是欧盟成员国（{EU_SINCE.get(a2, '')} 年入盟）与欧安组织参与国。"
                nen = f"{info(a2)['nameEn']} joined the Council of Europe in {since}; also an EU member (since {EU_SINCE.get(a2, '')}) and an OSCE participating State."
            elif g == "coe-other":
                nzh = f"{info(a2)['name']}于 {since} 年加入欧洲委员会，同时是欧安组织参与国，但不是欧盟成员。"
                nen = f"{info(a2)['nameEn']} joined the Council of Europe in {since}; also an OSCE participating State but not an EU member."
            else:
                nzh = f"{info(a2)['name']}自 {since} 年起参加 CSCE/欧安组织，不是欧洲委员会成员。"
                nen = f"{info(a2)['nameEn']} has taken part in the CSCE/OSCE since {since}; not a Council of Europe member."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 1 for a2 in SPEC}
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    join_years = {a2: v[1] for a2, v in SPEC.items()}
    geo = build_geo("coe-osce", flags, region_by_a2, milestones,
                    allow_schematic=True, schematic_scale=2.4, join_years=join_years)
    payload = {
        "meta": {
            "slug": slug, "title": "欧洲委员会与欧安组织分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "欧洲委员会官网 coe.int：46 个成员国名单与加入日期（俄罗斯 2022-03-16 终止成员资格，CM/Res(2022)2）",
                "欧安组织官网 osce.org：57 个参与国名单（含蒙古 2012-11-22 加入、圣座）",
                "《欧洲委员会规约》《欧洲人权公约》《欧洲社会宪章》《赫尔辛基最后文件》《新欧洲巴黎宪章》",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#274057",
                      "formerName": "仅欧安组织", "auName": "非欧洲委员会"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "coe-osce.json")


# ══════════════════════════════════════════════════════════════════
# 10. 欧盟防务合作 PESCO / CSDP eu-defence
# ══════════════════════════════════════════════════════════════════
def build_eu_defence() -> None:
    slug = "eu-defence"
    regions = [
        {"id": "pesco-nato", "name": "PESCO 成员 · 同时是北约成员（23 国）", "nameEn": "PESCO and NATO members (23)", "color": "#3d9bb0"},
        {"id": "pesco-neutral", "name": "PESCO 成员 · 非北约中立国（3 国）", "nameEn": "PESCO members outside NATO (3)", "color": "#e8b45c"},
        {"id": "eu-only", "name": "欧盟成员 · 未加入 PESCO（1 国）", "nameEn": "EU member outside PESCO (1)", "color": "#5a7392"},
    ]
    reg = {r["id"]: r for r in regions}
    milestones = [
        summit("saint-malo-1998", 1, 1998, "圣马洛", "Saint-Malo", "法国", "France", "FR", 48.6493, -2.0257,
               "1998年12月4日", "4 December 1998", "法国圣马洛", "Saint-Malo, France",
               "英法圣马洛会晤：自主防务起点", "Franco-British Saint-Malo summit",
               "英国首相布莱尔与法国总统希拉克发表《圣马洛宣言》，提出欧盟应具备自主军事行动能力，为后来的欧洲安全与防务政策（ESDP，今 CSDP）定调。",
               "Blair and Chirac's declaration that the EU should have autonomous military capability set the course for the European Security and Defence Policy, today's CSDP."),
        summit("helsinki-1999", 2, 1999, "赫尔辛基", "Helsinki", "芬兰", "Finland", "FI", 60.1699, 24.9384,
               "1999年12月10日—11日", "10–11 December 1999", "芬兰赫尔辛基", "Helsinki, Finland",
               "赫尔辛基目标：6 万人快速反应能力", "Helsinki Headline Goal: 60,000 troops",
               "欧盟赫尔辛基首脑会议设定「赫尔辛基目标」：2003 年前具备在 60 天内部署 6 万人、维持至少一年的能力，并决定设立政治与安全委员会、军事委员会与欧盟军事参谋部。",
               "The Helsinki European Council set a headline goal of 60,000 troops deployable within 60 days and sustainable for a year by 2003, and created the Political and Security Committee, Military Committee and EU Military Staff."),
        summit("skopje-2003", 3, 2003, "斯科普里", "Skopje", "北马其顿", "North Macedonia", "MK", 41.9973, 21.4280,
               "2003年3月31日", "31 March 2003", "北马其顿斯科普里", "Skopje, North Macedonia",
               "EUFOR Concordia：首次欧盟军事行动", "EUFOR Concordia: first EU military operation",
               "欧盟接管北约「琥珀狐」行动，在北马其顿部署 EUFOR Concordia，这是欧盟第一次独立领导的军事行动，也确立了欧盟使用北约资产（柏林补充安排）的模式。",
               "The EU took over NATO's Amber Fox mission in North Macedonia as EUFOR Concordia, its first military operation, under the Berlin Plus arrangements for using NATO assets."),
        summit("bunia-2003", 4, 2003, "布尼亚", "Bunia", "刚果（金）", "DR Congo", "CD", 1.5594, 30.2522,
               "2003年6月12日", "12 June 2003", "刚果（金）布尼亚", "Bunia, DR Congo",
               "阿尔忒弥斯行动：首次独立于北约的欧盟军事行动", "Operation Artemis: first EU operation without NATO",
               "欧盟在法国主导下向刚果（金）伊图里地区部署临时应急部队，任期仅 3 个月；这是欧盟首次不经北约框架独立实施的军事行动。",
               "A French-led interim emergency force deployed to Ituri for three months — the first EU military operation conducted without NATO's framework."),
        summit("sarajevo-2004", 5, 2004, "萨拉热窝", "Sarajevo", "波黑", "Bosnia and Herzegovina", "BA", 43.8563, 18.4131,
               "2004年12月2日", "2 December 2004", "波黑萨拉热窝", "Sarajevo, Bosnia and Herzegovina",
               "EUFOR Althea 接替北约 SFOR", "EUFOR Althea replaces NATO's SFOR",
               "欧盟以 EUFOR Althea 接手波黑维和任务，动用 7000 余人，是欧盟迄今规模最大的军事行动，也是 CSDP 的旗舰任务。",
               "EUFOR Althea took over peacekeeping in Bosnia with over 7,000 troops — the EU's largest military operation and CSDP's flagship mission."),
        summit("brussels-2007", 6, 2007, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "2007年1月1日", "1 January 2007", "比利时布鲁塞尔", "Brussels, Belgium",
               "欧盟战斗群达到全面作战能力", "EU Battlegroups reach full operational capability",
               "由各国轮值提供的 1500 人级欧盟战斗群达到全面作战能力，两支战斗群可同时待命；但从未在实战中部署。",
               "Rotating national battlegroups of about 1,500 troops reached full operational capability, with two on standby at any time — though none has ever deployed."),
        summit("lisbon-2009", 7, 2009, "里斯本", "Lisbon", "葡萄牙", "Portugal", "PT", 38.7223, -9.1393,
               "2009年12月1日", "1 December 2009", "葡萄牙里斯本", "Lisbon, Portugal",
               "《里斯本条约》生效，CSDP 写入条约", "Lisbon Treaty in force; CSDP in the treaties",
               "《里斯本条约》把欧洲安全与防务政策更名为共同安全与防务政策（CSDP），引入永久结构性合作（PESCO）条款与互助条款，并设欧盟对外行动署（EEAS）。",
               "The Lisbon Treaty renamed ESDP as the Common Security and Defence Policy, introduced permanent structured cooperation and a mutual assistance clause, and created the EEAS."),
        summit("brussels-2016", 8, 2016, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "2016年6月28日", "28 June 2016", "比利时布鲁塞尔", "Brussels, Belgium",
               "欧盟全球战略：共同愿景、共同行动", "EU Global Strategy: shared vision, common action",
               "克里米亚事件与难民危机后，欧盟外交与安全政策高级代表莫盖里尼发布《共同愿景、共同行动：一个更强有力的欧洲全球战略》，把防务合作列为优先事项。",
               "After Crimea and the refugee crisis, High Representative Mogherini presented 'Shared Vision, Common Action: A Stronger Europe', putting defence cooperation among the priorities."),
        summit("brussels-2017", 9, 2017, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "2017年12月11日", "11 December 2017", "比利时布鲁塞尔", "Brussels, Belgium",
               "PESCO 启动，25 国签署共同承诺", "PESCO launched by 25 states",
               "欧盟理事会通过决定正式设立永久结构性合作（PESCO），25 个成员国参加（马耳他未参加，丹麦当时仍有防务豁免）；参加国须提交国家实施计划并接受年度评估。",
               "The Council formally established permanent structured cooperation with 25 participating states — Malta stayed out and Denmark still held its defence opt-out; participants submit national implementation plans under annual review."),
        summit("brussels-2022", 10, 2022, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "2022年3月21日", "21 March 2022", "比利时布鲁塞尔", "Brussels, Belgium",
               "《战略指南针》：5000 人快速部署能力", "Strategic Compass: a 5,000-strong rapid deployment capacity",
               "俄乌战争爆发后一个月，欧盟理事会批准《战略指南针》，提出 2025 年前建成 5000 人的欧盟快速部署能力，并设防务能力发展、威胁分析、伙伴关系与投资四个支柱。",
               "A month into Russia's full-scale invasion of Ukraine, the Council approved the Strategic Compass: an EU Rapid Deployment Capacity of 5,000 by 2025 plus four pillars on capabilities, threat analysis, partnerships and investment."),
        summit("copenhagen-2022", 11, 2022, "哥本哈根", "Copenhagen", "丹麦", "Denmark", "DK", 55.6761, 12.5683,
               "2022年6月1日", "1 June 2022", "丹麦哥本哈根", "Copenhagen, Denmark",
               "丹麦公投废除防务豁免，次年加入 PESCO", "Denmark repeals its defence opt-out; joins PESCO in 2023",
               "丹麦选民以 66.9% 赞成废除 1992 年取得的欧盟防务豁免；丹麦 2023 年 3 月通知参加 PESCO，5 月 23 日理事会确认，PESCO 参与国由 25 增至 26。",
               "Danish voters backed scrapping the 1992 EU defence opt-out by 66.9%; Denmark notified its intention in March 2023 and the Council confirmed its PESCO participation on 23 May 2023, taking the count from 25 to 26."),
        summit("brussels-2025", 12, 2025, "布鲁塞尔", "Brussels", "比利时", "Belgium", "BE", 50.8503, 4.3517,
               "2025年3月19日", "19 March 2025", "比利时布鲁塞尔", "Brussels, Belgium",
               "《2030 准备就绪》防务白皮书与 SAFE", "White Paper 'Readiness 2030' and SAFE",
               "欧盟委员会发布《2030 准备就绪》防务白皮书，提出到 2030 年建成强大的欧洲防务；配套的 SAFE 工具以 1500 亿欧元贷款支持成员国联合采购。",
               "The Commission published the Readiness 2030 white paper proposing a strong European defence by 2030, alongside the €150 billion SAFE loan instrument for joint procurement."),
    ]
    PESCO = {
        "BE": 2017, "BG": 2017, "CZ": 2017, "DE": 2017, "EE": 2017, "IE": 2017, "GR": 2017,
        "ES": 2017, "FR": 2017, "HR": 2017, "IT": 2017, "CY": 2017, "LV": 2017, "LT": 2017,
        "LU": 2017, "HU": 2017, "NL": 2017, "AT": 2017, "PL": 2017, "PT": 2017, "RO": 2017,
        "SI": 2017, "SK": 2017, "FI": 2017, "SE": 2017, "DK": 2023,
    }
    NEUTRAL = {"AT", "IE", "CY"}
    SPEC = {}
    for a2, y in PESCO.items():
        SPEC[a2] = ("pesco-neutral" if a2 in NEUTRAL else "pesco-nato", y, y == 2017, 8 if y == 2017 else 10)
    SPEC["MT"] = ("eu-only", 2004, False, None)
    NOTES = {
        "AT": ("奥地利 1956 年入欧委会、1995 年入欧盟，2017 年加入 PESCO；宪法规定的中立使奥地利不加入北约，但参与欧盟共同安全与防务政策。",
               "An EU member since 1995, Austria joined PESCO in 2017; its constitutional neutrality keeps it out of NATO while it takes part in EU CSDP."),
        "IE": ("爱尔兰 1973 年入欧共体，2017 年加入 PESCO；爱尔兰军事中立、不是北约成员，但自 2003 年起参与欧盟军事与民事任务。",
               "An EC member since 1973, Ireland joined PESCO in 2017; militarily neutral and outside NATO, it has contributed to EU military and civilian missions since 2003."),
        "CY": ("塞浦路斯 2004 年入欧盟，2017 年加入 PESCO；不是北约成员（土耳其反对），但积极参与欧盟防务合作与地中海行动。",
               "An EU member since 2004, Cyprus joined PESCO in 2017; outside NATO because of Türkiye's objection, it is active in EU defence cooperation and Mediterranean operations."),
        "MT": ("马耳他 2004 年入欧盟，奉行中立、不是北约成员，也是唯一没有加入 PESCO 的欧盟成员国；它仍参加欧盟部分民事与海上行动。",
               "An EU member since 2004, neutral and outside NATO, Malta is the only EU member not in PESCO, though it takes part in some EU civilian and maritime missions."),
        "DK": ("丹麦 1973 年入欧共体，1992 年取得欧盟防务豁免；2022 年 6 月 1 日公投以 66.9% 赞成废除豁免，2023 年 5 月 23 日加入 PESCO。",
               "An EC member since 1973, Denmark held an EU defence opt-out from 1992 until a referendum on 1 June 2022 (66.9% for repeal); it joined PESCO on 23 May 2023."),
        "FR": ("法国是 PESCO 与欧盟防务一体化的主要推动者，2017 年 12 月 11 日与德国等 25 国共同启动 PESCO；法国同时是北约成员。",
               "France is the main driver of PESCO and EU defence integration, launching it with Germany and 23 others on 11 December 2017; it is also a NATO member."),
        "DE": ("德国 2017 年加入 PESCO，是欧盟防务合作的核心出资国之一；德国同时是北约成员，主张欧盟防务是北约的补充。",
               "Germany joined PESCO in 2017 and is one of its main funders; a NATO member, it frames EU defence as a complement to NATO."),
        "FI": ("芬兰 1995 年入欧盟，2017 年加入 PESCO；2023 年 4 月入约成为北约第 31 国，结束军事不结盟。",
               "An EU member since 1995, Finland joined PESCO in 2017 and NATO on 4 April 2023, ending its military non-alignment."),
        "SE": ("瑞典 1995 年入欧盟，2017 年加入 PESCO；2024 年 3 月入约成为北约第 32 国。",
               "An EU member since 1995, Sweden joined PESCO in 2017 and NATO on 7 March 2024."),
        "PL": ("波兰 2004 年入盟，2017 年加入 PESCO；波兰同时是北约成员，主张欧盟防务应与北约分工而非重复建设。",
               "An EU member since 2004, Poland joined PESCO in 2017; a NATO member, it argues EU defence must divide labour with NATO rather than duplicate it."),
    }
    members = []
    for a2, (g, since, founding, mi) in SPEC.items():
        nzh, nen = NOTES.get(a2, ("", ""))
        if not nzh:
            if g == "pesco-nato":
                nzh = f"{info(a2)['name']}于 2017 年 12 月加入 PESCO，同时是北约成员国；欧盟防务合作被定位为北约的补充，而非替代。"
                nen = f"{info(a2)['nameEn']} joined PESCO in December 2017 and is also a NATO member; EU defence cooperation is framed as a complement to NATO, not a replacement."
            else:
                nzh = f"{info(a2)['name']}于 2017 年 12 月加入 PESCO，但不是北约成员国。"
                nen = f"{info(a2)['nameEn']} joined PESCO in December 2017 but is not a NATO member."
        members.append(make_member(a2, g, since, founding, mi, reg[g], nzh, nen))
    order = {r["id"]: i for i, r in enumerate(regions)}
    members.sort(key=lambda m: (order[m["group"]], m["since"], m["id"]))
    flags = {a2: 1 for a2 in PESCO}
    flags["MT"] = 2
    region_by_a2 = {a2: (reg[g]["id"], reg[g]["name"], reg[g]["nameEn"]) for a2, (g, _, _, _) in SPEC.items()}
    join_years = {a2: v[1] for a2, v in SPEC.items()}
    geo = build_geo("eu-defence", flags, region_by_a2, milestones,
                    allow_schematic=True, schematic_scale=2.0, join_years=join_years)
    payload = {
        "meta": {
            "slug": slug, "title": "欧盟防务合作 PESCO 分布图", "asOf": AS_OF,
            "milestoneCount": len(milestones), "memberCount": len(members),
            "sources": [
                "欧盟理事会 Decision (CFSP) 2017/2315（2017-12-11，25 国启动 PESCO）与 Decision (CFSP) 2023/1015（2023-05-23，确认丹麦加入，26 国）",
                "欧盟对外行动署与欧洲防务局：CSDP 任务、欧盟战斗群、《战略指南针》（2022-03-21）",
                "欧盟委员会《2030 准备就绪》防务白皮书（2025-03-19）与 SAFE 工具（1500 亿欧元）",
                "世界银行 WDI（人口最新估计值，取整到万）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": regions,
        "orgColors": {"euorg": "#5a7392", "auorg": "#31506d",
                      "formerName": "欧盟成员 · 未加入 PESCO", "auName": "非 PESCO"},
        "members": members,
        "summits": [{**s, "status": "held", "online": False, "index": i} for i, s in enumerate(milestones)],
    }
    write_theme(slug, payload, geo, OUT_ROOT / slug, "eu-defence.json")


if __name__ == "__main__":
    build_nato()
    build_schengen()
    build_euro()
    build_overlap()
    build_candidates()
    build_eea()
    build_euro_outside()
    build_nato_partners()
    build_coe_osce()
    build_eu_defence()
