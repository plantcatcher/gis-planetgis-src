#!/usr/bin/env python3
"""构建「中国香港、中国澳门、中国台湾旅行证件免签与落地签互动地图」数据资产。

输出：
  public/maps/hk-macao-tw-visa-free/data/countries.geojson —— 176 面全球国界（注入三地证件属性）
  public/maps/hk-macao-tw-visa-free/data/markers.geojson   —— 32 个微型国家/岛国示意点
  public/maps/hk-macao-tw-visa-free/data/visa.json         —— 分类图例、统计与 208 条逐国三地对照
  public/maps/hk-macao-tw-visa-free/cover.svg              —— 960×540 矢量封面（差异模式着色）

数据口径（截至 2026-12-24）：
  中国香港特区护照：香港特区政府入境事务处《给予香港特别行政区护照持有人免签证或
    落地签证入境旅游的国家和地区》（2026-12-09 更新，178 个国家和地区，含海外属地）
  中国澳门特区护照：澳门特区政府身份证明局《2026 澳门年鉴》附录九 +
    2026 年政府新闻局公告（阿塞拜疆、肯尼亚、印尼等新增）
  中国台湾地区旅行证件：台湾地区有关主管部门公开名单（boca.gov.tw）与公开签证资料交叉核验

合规：按一个中国原则，中国台湾并入中国面；三地统一表述为「中国香港」「中国澳门」「中国台湾」，
      定位为中国不同地区签发的旅行证件，不加载任何第三方瓦片底图。
"""

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE_DIR = ROOT / "public/maps/china-visa-free"
OUT_DIR = ROOT / "public/maps/hk-macao-tw-visa-free/data"
RAW = ROOT / "scripts/data/hmt_visa_raw.json"

DOC_CATS = [
    {"key": "free", "label": "免签入境", "short": "免签", "color": "#10b981",
     "desc": "持该证件可短期免签入境，无需行前电子授权；停留期以口岸核准为准。"},
    {"key": "eta", "label": "免签 + 电子授权", "short": "免签·ETA", "color": "#38bdf8",
     "desc": "免签待遇但须行前取得电子旅行授权，如英国 ETA、加拿大 eTA、新西兰 NZeTA、美国 ESTA。"},
    {"key": "voa", "label": "落地签", "short": "落地签", "color": "#f59e0b",
     "desc": "抵达指定口岸现场办理，需备照片、现金/电子支付与返程机票，部分需提前预审。"},
    {"key": "evisa", "label": "电子签", "short": "电子签", "color": "#fb7185",
     "desc": "须行前在线申请电子签证，仍属签证，不能与「持照即入」的免签混为一谈。"},
    {"key": "required", "label": "需提前办签", "short": "需办签", "color": "#64748b",
     "desc": "须在出发前向目的地使领馆或签证中心申请相应类别签证。"},
    {"key": "special", "label": "特殊证件安排", "short": "特殊口径", "color": "#a78bfa",
     "desc": "目的地对特定旅行证件另有专门证件要求或按一个中国原则不予受理，详见备注。"},
    {"key": "na", "label": "不适用", "short": "不适用", "color": "#334155",
     "desc": "中国本籍、无常住居民属地或争议地区，不适用旅行证件签证分类。"},
]

DIFF_CATS = [
    {"key": "same", "label": "三地一致", "short": "一致", "color": "#475569",
     "desc": "三地旅行证件在该目的地的待遇类别与停留期基本一致。"},
    {"key": "days", "label": "天数 / 手续不同", "short": "天数不同", "color": "#38bdf8",
     "desc": "同属免签或落地签等同一大类，但停留天数或行前电子授权要求存在差异。"},
    {"key": "diff", "label": "待遇类别不同", "short": "类别不同", "color": "#f59e0b",
     "desc": "三地中至少一地的签证类别不同，例如一地免签、另一地需提前办签。"},
    {"key": "special", "label": "含特殊证件限制", "short": "特殊限制", "color": "#fb7185",
     "desc": "至少一地涉及另纸旅行证明、身份证明宣誓书或不予受理等特殊安排。"},
    {"key": "na", "label": "不适用", "short": "不适用", "color": "#334155",
     "desc": "中国本籍、无常住居民属地或争议地区。"},
]

SOURCES = [
    "香港特区政府入境事务处《给予香港特别行政区护照持有人免签证或落地签证入境旅游的国家和地区》（2026-12-09 更新，178 个国家和地区，含海外属地）",
    "澳门特区政府身份证明局《2026 澳门年鉴》附录九《澳门特别行政区护照及旅行证的签证待遇》，并叠加 2026 年政府新闻局阿塞拜疆、肯尼亚、印尼等公告",
    "台湾地区有关主管部门公开名单（boca.gov.tw《国人可以免签证、落地签证及电子签证前往之国家与地区》）与公开签证资料交叉核验",
    "签证政策随时调整，本图仅作地理科普与出行初筛；出行前请务必以目的地移民机关、使领馆及三地出入境主管部门最新公告为准",
]

DISCLAIMER = (
    "按一个中国原则，中国台湾并入中国面；中国香港、中国澳门、中国台湾均为中国不同地区，"
    "本图统一按三地签发的旅行证件对照其境外入境待遇，不涉及主权表述。"
    "签证与入境政策随时调整，出行前请以目的地移民机关及官方最新公告为准。"
)


def build_cover(base, records, diff_color):
    """生成 960×540 矢量封面，直接用差异模式填色，突出三地对照主题。"""
    color_of = {r["name"]: diff_color[r["diff"]] for r in records}

    def proj(lon, lat):
        return round(30 + (lon + 180) / 360 * 900, 1), round(92 + (83 - lat) / 143 * 365, 1)

    paths = []
    for f in base["features"]:
        p = f["properties"]
        col = color_of.get(p["name"], "#475569")
        geom = f["geometry"]
        polys = [geom["coordinates"]] if geom["type"] == "Polygon" else geom["coordinates"]
        parts = []
        for poly in polys:
            for ring in poly:
                if len(ring) < 4:
                    continue
                pts = [proj(c[0], c[1]) for c in ring]
                parts.append("M" + "L".join(f"{x},{y}" for x, y in pts) + "Z")
        if parts:
            paths.append(
                f'<path d="{"".join(parts)}" fill="{col}" fill-opacity="0.88" '
                f'stroke="#0a1a2b" stroke-width="0.5"/>'
            )
    for r in records:
        if not r["schematic"]:
            continue
        x, y = proj(r["lng"], r["lat"])
        paths.append(
            f'<circle cx="{x}" cy="{y}" r="3.4" fill="{color_of[r["name"]]}" '
            f'stroke="#071321" stroke-width="1"/>'
        )

    legend = []
    lx = 32
    for c in DIFF_CATS[:4]:
        legend.append(
            f'<rect x="{lx}" y="497" width="10" height="10" rx="2" fill="{c["color"]}"/>'
            f'<text x="{lx + 15}" y="506" fill="#d4e0ec" font-size="11">{c["label"]}</text>'
        )
        lx += 32 + len(c["label"]) * 12

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d2a42"/><stop offset="0.6" stop-color="#071627"/><stop offset="1" stop-color="#040d18"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#38bdf8" stop-opacity="0.14"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient>
</defs>
<rect width="960" height="540" fill="url(#bg)"/>
<circle cx="700" cy="220" r="340" fill="url(#glow)"/>
<text x="32" y="38" fill="#38bdf8" font-family="monospace" font-size="11" letter-spacing="3">PLANETGIS · VISA GEOGRAPHY</text>
<text x="32" y="72" fill="#f3f7fb" font-family="sans-serif" font-size="28" font-weight="700">中国香港 · 中国澳门 · 中国台湾 签证待遇互动地图</text>
<text x="32" y="90" fill="#91a6bc" font-family="sans-serif" font-size="12">三地旅行证件一键切换 · 差异模式高亮不一致国家 · 逐国三列并排对照  |  数据截至 2026-12-24</text>
<g>{"".join(paths)}</g>
<line x1="30" y1="480" x2="930" y2="480" stroke="#38bdf8" stroke-opacity="0.22"/>
<g font-family="sans-serif">{"".join(legend)}</g>
<text x="930" y="506" text-anchor="end" fill="#6b8299" font-family="sans-serif" font-size="10">台湾按一个中国原则并入中国 · 微型国家以示意点呈现</text>
</svg>'''
    (OUT_DIR.parent / "cover.svg").write_text(svg, encoding="utf-8")


def main():
    base_records = json.loads((BASE_DIR / "data/visa.json").read_text(encoding="utf-8"))["countries"]
    base_by_name = {r["name"]: r for r in base_records}
    raw = json.loads(RAW.read_text(encoding="utf-8"))
    raw_by_name = {r["name"]: r for r in raw["countries"]}
    base = json.loads((BASE_DIR / "data/countries.geojson").read_text(encoding="utf-8"))
    markers = json.loads((BASE_DIR / "data/markers.geojson").read_text(encoding="utf-8"))

    doc_color = {c["key"]: c["color"] for c in DOC_CATS}
    diff_color = {c["key"]: c["color"] for c in DIFF_CATS}
    counts = {k: Counter() for k in ("hk", "mo", "tw", "diff")}

    records = []
    for br in base_records:
        name = br["name"]
        rr = raw_by_name[name]
        rec = {
            "name": name,
            "nameZh": br["nameZh"],
            "a2": br["a2"],
            "region": br["region"],
            "schematic": br["schematic"],
            "territory": br["territory"],
            "lng": br["lng"],
            "lat": br["lat"],
            "hk": rr["hk"],
            "mo": rr["mo"],
            "tw": rr["tw"],
            "diff": rr["diff"],
        }
        records.append(rec)
        for k in counts:
            counts[k][rr[k] if k == "diff" else rr[k]["cat"]] += 1

    records.sort(key=lambda r: (r["region"], r["nameZh"]))
    by_name = {r["name"]: r for r in records}

    def enrich(feature):
        p = feature["properties"]
        name = p["name"]
        r = by_name.get(name)
        if not r:
            return
        p["name_zh"] = r["nameZh"]
        p["region"] = r["region"]
        p["visaHk"] = r["hk"]["cat"]
        p["visaMo"] = r["mo"]["cat"]
        p["visaTw"] = r["tw"]["cat"]
        p["visaDiff"] = r["diff"]
        p["hkStay"] = r["hk"]["stay"]
        p["moStay"] = r["mo"]["stay"]
        p["twStay"] = r["tw"]["stay"]
        p["hkNote"] = r["hk"]["note"]
        p["moNote"] = r["mo"]["note"]
        p["twNote"] = r["tw"]["note"]

    for f in base["features"]:
        enrich(f)
    for f in markers["features"]:
        enrich(f)

    data = {
        "meta": {
            "updated": raw["updated"],
            "sceneCount": len(base["features"]),
            "markerCount": len(markers["features"]),
            "totalCount": len(records),
            "docs": [
                {"key": "hk", "label": "中国香港特区护照"},
                {"key": "mo", "label": "中国澳门特区护照"},
                {"key": "tw", "label": "中国台湾地区旅行证件"},
            ],
            "counts": {k: dict(v) for k, v in counts.items()},
            "official": {
                "hk": "178 个国家和地区（含海外属地，2026-12-09 入境事务处名录）",
                "mo": "146 个国家和地区（含海外属地，2026-09-30 澳门特区政府口径）",
                "tw": "134 个国家和地区（含免签与落地签，2026 年公开名录口径）",
            },
            "sources": SOURCES,
            "disclaimer": DISCLAIMER,
        },
        "docCats": DOC_CATS,
        "diffCats": DIFF_CATS,
        "countries": records,
    }

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "countries.geojson").write_text(
        json.dumps(base, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    (OUT_DIR / "markers.geojson").write_text(
        json.dumps(markers, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    (OUT_DIR / "visa.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    build_cover(base, records, diff_color)
    print("[build_hmt_visa_map] 国界面", len(base["features"]), "示意点",
          len(markers["features"]), "合计", len(records))
    for k, v in counts.items():
        print(f"  {k}:", dict(v))


if __name__ == "__main__":
    main()
