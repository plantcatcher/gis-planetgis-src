"""生成全球机场代码查询地图的少量内容充实国家页（public/maps/global-airport-codes/countries/）。

只生成 6 个有独特解读、真实统计与枢纽表的国家页，不批量生成空薄页面：
  CN / US / JP / KR / GB / AU
每页内嵌按国家过滤的互动地图，并给出本国代码规律、枢纽机场表、类型与海拔统计、
与本国地理地图 / 机场代码表 / 机场数据下载的互链。

数据来自 scripts/build_global_airport_codes.py 生成的 data/*.json。
用法：python3 scripts/build_global_airport_country_pages.py
"""
import html
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'public', 'maps', 'global-airport-codes', 'data')
OUT = os.path.join(ROOT, 'public', 'maps', 'global-airport-codes', 'countries')
SITE = 'https://planetgis.cn'

# 每个国家页的独家解读（标题、副标题、定性段落、代码规律段落）
COPY = {
    'CN': {
        'tag': 'Z 字头 ICAO 代码 · 268 座运输机场 · 2025 年民航局口径',
        'intro': '中国大陆的 ICAO 四字码一律以 <code>Z</code> 开头，第二位再按民航地区管理局划分：ZB 华北、ZG / ZH 中南、ZS 华东、ZU 西南、ZL 西北、ZY 东北、ZW 新疆、ZJ 海南、ZP 云南。IATA 三字码则常留存旧式拼写，如广州 <code>CAN</code>（Canton）、北京 <code>PEK</code>（Peking）、重庆 <code>CKG</code>（Chungking）。本页统计基于 OurAirports 定期客运口径，与民航局 268 座运输机场的颁证口径略有差别。',
        'pattern': '除 <code>Z</code> 字头规律外，一城多机场在中国尤其常见：北京 <code>PEK</code> / <code>PKX</code>、上海 <code>PVG</code> / <code>SHA</code>、成都 <code>CTU</code> / <code>TFU</code>、广州 <code>CAN</code> 与临近的 <code>SZX</code>。港澳台机场（中国香港 <code>HKG</code>、中国澳门 <code>MFM</code>、中国台湾 <code>TPE</code> 等）在本页按中国（CN）合并统计，并在地图详情卡中细分标注。',
        'geo': '/maps/cn-provinces', 'geoName': '中国省情一图览',
        'extra': ('<a href="/learn/china-airport-codes">全国机场三字码 / 四字码对照表</a>（民航局 2025 吞吐量排名全表）'),
    },
    'US': {
        'tag': 'K 字头 ICAO 代码 · 全球最密的通航网络 · 上千座定期客运机场',
        'intro': '美国本土的 ICAO 四字码以 <code>K</code> 开头，阿拉斯加为 <code>PA</code>、夏威夷为 <code>PH</code>；IATA 三字码则多沿用城市缩写或历史电报码，如 <code>LAX</code>、<code>JFK</code>、<code>ORD</code>、<code>ATL</code>。把本页地图缩放到全美，会看到一个与国土面积不成比例的高密度点位网：不仅大都市有枢纽，中等城市与阿拉斯加偏远聚落也普遍设有定期通航机场。',
        'pattern': '美国是全球通用航空最发达的国家，切换「直升机坪」与「全部数据」后，点位会激增到数万处，涵盖城市停机坪、海上平台与私人机场。定期客运集里，<code>K</code> 字头与三位 IATA 码高度对应，但像 <code>ANC</code>（安克雷奇，<code>PANC</code>）与 <code>HNL</code>（檀香山，<code>PHNL</code>）这样的非本土枢纽需要单独记忆。',
        'geo': '/maps/usa-regions', 'geoName': '美国行政区划地图',
        'extra': '<a href="/maps/us-zip-codes">美国 ZIP 邮编地图</a>（与机场代码同属美国地理编码体系）',
    },
    'JP': {
        'tag': 'RJ 字头 ICAO 代码 · 羽田 / 成田双枢纽 · 岛屿航空网络',
        'intro': '日本 ICAO 四字码以 <code>RJ</code> 开头（那霸为 <code>ROAH</code>，属冲绳空管区），IATA 三字码常取城市名缩写：<code>HND</code> 东京羽田、<code>NRT</code> 东京成田、<code>ITM</code> 大阪伊丹、<code>KIX</code> 大阪关西、<code>CTS</code> 札幌新千岁。东京与大阪各自拥有两座以上主要客运机场，是「城市码 vs 机场码」最容易混淆的典型。',
        'pattern': '日本列岛南北狭长、离岛众多，定期客运机场在地图上呈串珠状沿岸分布，从北海道到冲绳几乎每个县都至少有一座。与<strong>日本邮政编码地图</strong>对照，能看到航空节点与人口密集带高度重叠，而离岛支线机场则承担着本州以外的交通可达性。',
        'geo': '/maps/jp-regions', 'geoName': '日本行政区划地图',
        'extra': '<a href="/maps/japan-postal-codes">日本邮政编码地图</a> · <a href="/learn/japan-postal-codes">日本邮政编码表</a>',
    },
    'KR': {
        'tag': 'RK 字头 ICAO 代码 · 仁川门户 · 5 位邮编与空港对照',
        'intro': '韩国 ICAO 四字码以 <code>RK</code> 开头：<code>RKSI</code> 仁川、<code>RKSS</code> 首尔金浦、<code>RKPK</code> 釜山金海、<code>RKPC</code> 济州。IATA 三字码更直观：<code>ICN</code> 仁川、<code>GMP</code> 金浦、<code>PUS</code> 釜山、<code>CJU</code> 济州。仁川与金浦同服务首都圈，前者承担国际长途，后者以国内与短途国际为主。',
        'pattern': '韩国国土面积不大，定期客运机场数量有限，但济州岛与釜山、大邱、光州等地方枢纽共同构成密集的国内航线网。把本页与<strong>韩国邮政编码地图</strong>并排看，可以用 5 位邮编前两位对应的 17 个道市，对照各道市的航空可达性。',
        'geo': '/maps/kor-regions', 'geoName': '韩国行政区划地图',
        'extra': '<a href="/maps/korea-postal-codes">韩国邮政编码地图</a> · <a href="/learn/korea-postal-codes">韩国邮政编码速查页</a>',
    },
    'GB': {
        'tag': 'EG 字头 ICAO 代码 · 伦敦多机场体系 · 全球枢纽网络',
        'intro': '英国 ICAO 四字码统一以 <code>EG</code> 开头，包括苏格兰地区，如 <code>EGLL</code> 希思罗、<code>EGKK</code> 盖特威克、<code>EGSS</code> 斯坦斯特德，苏格兰则有爱丁堡 <code>EGPH</code>、阿伯丁 <code>EGPD</code>。伦敦是典型的「一城多机场」：希思罗 <code>LHR</code>、盖特威克 <code>LGW</code>、斯坦斯特德 <code>STN</code>、卢顿 <code>LTN</code>、伦敦城市 <code>LCY</code> 分属不同航司与航线定位，订票时选错机场代价很高。',
        'pattern': '英国还有大量二战遗留与通用航空机场，切换到「大型 / 中型 / 小型机场」可看到不列颠岛与北爱尔兰上更细密的点位。IATA 码多取机场名而非城市名（<code>LHR</code> 来自 Heathrow、<code>LGW</code> 来自 Gatwick），这正是「按机场名搜」比「按城市搜」更可靠的原因。',
        'geo': '/maps/uk-regions', 'geoName': '英国行政区划地图',
        'extra': '<a href="/maps/uk-postcodes">英国邮编地图</a> · <a href="/learn/uk-postcodes">英国邮编速查表</a>',
    },
    'AU': {
        'tag': 'Y 字头 ICAO 代码 · 沿海门户集中 · 内陆广袤空白',
        'intro': '澳大利亚 ICAO 四字码以 <code>Y</code> 开头：<code>YSSY</code> 悉尼、<code>YMML</code> 墨尔本、<code>YBBN</code> 布里斯班、<code>YPPH</code> 珀斯、<code>YADL</code> 阿德莱德。IATA 三字码与城市名对应紧密（<code>SYD</code>、<code>MEL</code>、<code>BNE</code>、<code>PER</code>、<code>ADL</code>），而堪培拉 <code>CBR</code> 与达尔文 <code>DRW</code> 则分别承担首都与北领地门户角色。',
        'pattern': '在地图上把澳大利亚放大，会发现定期客运机场几乎全部贴在东南、西南沿海与少数内陆矿业城镇，广袤的中部荒漠只有零星支线跑道。切换到「全部数据」后，内陆小型机场与直升机坪才逐渐显影——这正是「航空可达性」与人口分布相互塑造的直观例证。',
        'geo': '/maps/au-regions', 'geoName': '澳大利亚行政区划地图',
        'extra': '<a href="/maps/au-visa-free">澳大利亚签证政策地图</a>',
    },
}

# 各国主要客运枢纽（按通航地位排序，均已在 OurAirports 定时客运集中核对存在）
HUBS = {
    'CN': ['PEK', 'PKX', 'PVG', 'SHA', 'CAN', 'SZX', 'CTU', 'TFU', 'CKG', 'XIY',
           'HGH', 'KMG', 'HKG', 'MFM', 'TPE', 'TSA', 'KHH', 'URC', 'CSX', 'WUH'],
    'US': ['ATL', 'LAX', 'ORD', 'DFW', 'DEN', 'JFK', 'SFO', 'SEA', 'LAS', 'MIA',
           'EWR', 'BOS', 'IAD', 'IAH', 'PHX', 'MSP', 'DTW', 'CLT', 'PHL', 'SAN', 'HNL', 'ANC'],
    'JP': ['HND', 'NRT', 'ITM', 'KIX', 'CTS', 'FUK', 'OKA', 'NGO', 'SDJ', 'HIJ',
           'KOJ', 'KMJ', 'KMQ', 'AKJ', 'ISG', 'MMY', 'ASJ'],
    'KR': ['ICN', 'GMP', 'PUS', 'CJU', 'TAE', 'KWJ', 'MWX', 'HIN', 'RSU', 'KPO'],
    'GB': ['LHR', 'LGW', 'STN', 'LTN', 'LCY', 'MAN', 'EDI', 'BHX', 'GLA', 'BRS',
           'NCL', 'LPL', 'CWL', 'BFS', 'SOU', 'EXT', 'ABZ', 'INV'],
    'AU': ['SYD', 'MEL', 'BNE', 'PER', 'ADL', 'CBR', 'DRW', 'OOL', 'HBA', 'CNS',
           'TSV', 'MCY', 'LST', 'PPP', 'HTI', 'ASP', 'ALH', 'PLO', 'AVV'],
}

FEATURED = list(COPY.keys())


def esc(s):
    return html.escape('' if s is None else str(s), quote=True)


def code(s):
    return '<code>' + esc(s) + '</code>' if s else '—'


def main():
    meta = json.load(open(os.path.join(DATA, 'meta.json'), encoding='utf-8'))
    countries = json.load(open(os.path.join(DATA, 'countries.json'), encoding='utf-8'))
    sched = json.load(open(os.path.join(DATA, 'airports-scheduled.json'), encoding='utf-8'))['d']
    by_iata = {r[0]: r for r in sched if r[0]}
    by_icao = {r[1]: r for r in sched if r[1]}
    type_names = meta['typeNames']['zh']

    os.makedirs(OUT, exist_ok=True)
    for cc in FEATURED:
        c = countries[cc]
        rows = [r for r in sched if r[4] == cc]
        n_iata = sum(1 for r in rows if r[0])
        large = sum(1 for r in rows if r[5] == 0)
        mid = sum(1 for r in rows if r[5] == 1)
        elev = [(r[8], r) for r in rows if r[8] is not None]
        hi = max(elev) if elev else (None, None)
        lo = min(elev) if elev else (None, None)
        by_type = {}
        for r in rows:
            key = meta['types'][r[5]]
            by_type[key] = by_type.get(key, 0) + 1
        type_rows = sorted(by_type.items(), key=lambda x: -x[1])

        # 主要国际机场表：按主要枢纽地位排序，补齐 ICAO / 海拔
        hub_rows = []
        for iata in HUBS[cc]:
            r = by_iata.get(iata)
            if not r or r[4] != cc:
                continue
            hub_rows.append((r[0] or '—', r[1] or '—', r[10] or r[2], r[3] or '—', r[8]))
        for iata, name, city, _e in c.get('top', []):
            if len(hub_rows) >= 12:
                break
            if any(x[0] == iata for x in hub_rows):
                continue
            r = by_iata.get(iata) or by_icao.get(iata)
            if not r or r[4] != cc:
                continue
            hub_rows.append((r[0] or '—', r[1] or '—', r[10] or r[2], r[3] or '—', r[8]))
        hub_rows = hub_rows[:12]

        hub_html = '\n'.join(
            '<tr><td>' + code(a) + '</td><td>' + code(b) + '</td><td>' + esc(nm) +
            '</td><td>' + esc(ct) + '</td><td>' + (str(ev) + ' m' if ev is not None else '—') + '</td></tr>'
            for a, b, nm, ct, ev in hub_rows
        )
        type_html = '\n'.join(
            '<tr><td>' + esc(type_names.get(k, k)) + '</td><td>' + str(v) + '</td></tr>'
            for k, v in type_rows
        )
        copy = COPY[cc]
        title = f'{c["n"]["zh"]}机场代码查询 · {code_title(c["n"]["en"])} IATA / ICAO 对照与互动地图'
        desc = (f'{c["n"]["zh"]}（{cc}）机场代码查询：OurAirports 公有领域数据（{meta["date"]} 快照）收录 '
                f'{len(rows)} 座有定期客运服务的机场，其中 {n_iata} 座有 IATA 三字码、{large} 座大型机场。'
                f'含主要国际机场 IATA / ICAO 对照表、海拔与代码规律解读，内嵌可按国家筛选的互动地图。非实时航班信息。')
        other_links = ' · '.join(
            f'<a href="{x.lower()}">{esc(countries[x]["n"]["zh"])}</a>' for x in FEATURED if x != cc
        )
        breadcrumb = f'首页 / 全球机场代码地图 / {esc(c["n"]["zh"])}'
        hi_text = (f'{hi[0]} m · {esc(hi[1][10] or hi[1][2])}' if hi[1] else '—')
        lo_text = (f'{lo[0]} m · {esc(lo[1][10] or lo[1][2])}' if lo[1] else '—')

        page = f'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}" />
  <meta name="keywords" content="{esc(c['n']['zh'])}机场代码,{esc(c['n']['zh'])}机场三字码,{cc}机场,机场四字码,IATA,ICAO,OurAirports,互动地图" />
  <link rel="canonical" href="{SITE}/maps/global-airport-codes/countries/{cc.lower()}" />
  <meta property="og:url" content="{SITE}/maps/global-airport-codes/countries/{cc.lower()}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="{esc(title)}" />
  <meta property="og:description" content="{esc(desc)}" />
  <meta property="og:site_name" content="星球小捕手 · PlanetGIS" />
  <meta name="author" content="PlanetGIS" />
  <link rel="icon" href="data:," />
  <link rel="stylesheet" href="../css/style.css" />
  <style>
    body {{ margin: 0; background: #060d18; color: #dbe6f5;
      font: 15px/1.75 -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif; }}
    .p-topbar {{ display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 20px; background: rgba(8,15,26,.96); border-bottom: 1px solid rgba(148,178,214,.16); font-size: 13px; }}
    .p-topbar a {{ color: #fda4af; text-decoration: none; }}
    .p-topbar a:hover {{ text-decoration: underline; }}
    .p-topbar .crumb {{ color: #7d91ac; font-size: 12px; }}
    .p-wrap {{ max-width: 1080px; margin: 0 auto; padding: 28px 20px 60px; }}
    .p-hero h1 {{ margin: 0 0 8px; font-size: clamp(24px, 4vw, 34px); color: #fff; line-height: 1.3; }}
    .p-sub {{ margin: 0 0 10px; color: #9fb4cd; font-size: 14px; }}
    .p-tag {{ display: inline-block; padding: 4px 12px; border-radius: 99px; font-size: 12px;
      background: rgba(251,113,133,.12); border: 1px solid rgba(251,113,133,.3); color: #fda4af; }}
    .p-kpis {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; margin: 22px 0; }}
    .p-kpi {{ padding: 12px 14px; border-radius: 12px; background: rgba(255,255,255,.035); border: 1px solid rgba(148,178,214,.16); }}
    .p-kpi .k {{ font-size: 11px; color: #7d91ac; }}
    .p-kpi .v {{ font-size: 22px; font-weight: 700; color: #fda4af; font-variant-numeric: tabular-nums; line-height: 1.35; }}
    .p-kpi .v small {{ font-size: 12px; font-weight: 400; color: #9fb4cd; margin-left: 4px; }}
    .p-kpi .d {{ font-size: 11px; color: #9fb4cd; margin-top: 2px; }}
    .p-map-wrap {{ border: 1px solid rgba(148,178,214,.2); border-radius: 14px; overflow: hidden; margin: 20px 0 28px; }}
    .p-map-bar {{ display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
      padding: 10px 14px; background: rgba(8,15,26,.96); border-bottom: 1px solid rgba(148,178,214,.16); font-size: 12.5px; }}
    .p-map-bar a {{ color: #fda4af; text-decoration: none; }}
    .p-map {{ width: 100%; height: 520px; display: block; border: 0; background: #060d18; }}
    .p-sec {{ margin: 28px 0; }}
    .p-sec h2 {{ font-size: 20px; color: #fff; margin: 0 0 10px; padding-left: 10px; border-left: 3px solid #fb7185; }}
    .p-sec p {{ color: #bdd0e6; margin: 0 0 12px; }}
    .p-sec code {{ font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: .9em;
      padding: 1px 5px; border-radius: 4px; background: rgba(251,113,133,.12); color: #fda4af; }}
    table {{ width: 100%; border-collapse: collapse; font-size: 13px; margin: 10px 0; }}
    th, td {{ padding: 8px 10px; text-align: left; border-bottom: 1px solid rgba(148,178,214,.14); }}
    th {{ color: #7d91ac; font-weight: 600; font-size: 12px; background: rgba(255,255,255,.03); }}
    td code {{ font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #fda4af; }}
    .p-grid {{ display: grid; grid-template-columns: 1.6fr 1fr; gap: 18px; }}
    .p-links {{ display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }}
    .p-links a {{ display: inline-block; padding: 6px 12px; border-radius: 8px; font-size: 12.5px;
      text-decoration: none; color: #fda4af; background: rgba(251,113,133,.09); border: 1px solid rgba(251,113,133,.24); }}
    .p-links a:hover {{ background: rgba(251,113,133,.18); }}
    .p-note {{ padding: 12px 14px; border-left: 3px solid #fb7185; border-radius: 0 10px 10px 0;
      background: rgba(255,255,255,.035); color: #9fb4cd; font-size: 12.5px; margin-top: 24px; }}
    .p-note b {{ color: #fda4af; }}
    @media (max-width: 760px) {{ .p-grid {{ grid-template-columns: 1fr; }} .p-map {{ height: 400px; }} }}
  </style>
  <script type="application/ld+json">
  {{"@context":"https://schema.org","@type":"WebPage","name":"{esc(title)}","description":"{esc(desc)}","url":"{SITE}/maps/global-airport-codes/countries/{cc.lower()}","inLanguage":"zh-CN","isPartOf":{{"@type":"WebSite","name":"PlanetGIS","url":"{SITE}"}}}}
  </script>
</head>
<body>
  <nav class="p-topbar">
    <a class="back" href="../index.html">← 返回全球机场代码互动地图</a>
    <span class="crumb">{breadcrumb}</span>
  </nav>

  <div class="p-wrap">
    <header class="p-hero">
      <h1>{esc(c['n']['zh'])}机场代码查询 · {esc(c['n']['en'])}</h1>
      <p class="p-sub">ISO 3166 二字母码 <code>{cc}</code> · {esc(c['continent'])} · OurAirports 数据日期 {esc(meta['date'])}</p>
      <div class="p-tag">{esc(copy['tag'])}</div>
    </header>

    <section class="p-kpis">
      <div class="p-kpi"><div class="k">定期客运机场</div><div class="v">{len(rows)}<small>座</small></div><div class="d">scheduled_service = yes</div></div>
      <div class="p-kpi"><div class="k">有 IATA 三字码</div><div class="v">{n_iata}<small>座</small></div><div class="d">可直接按三字码检索</div></div>
      <div class="p-kpi"><div class="k">大型 / 中型机场</div><div class="v">{large}<small>/ {mid}</small></div><div class="d">large / medium airport</div></div>
      <div class="p-kpi"><div class="k">最高海拔机场</div><div class="v">{hi[0] if hi[0] is not None else '—'}<small>m</small></div><div class="d">{esc(hi_text.split(' · ', 1)[1] if hi[1] else '—')}</div></div>
    </section>

    <div class="p-map-wrap">
      <div class="p-map-bar">
        <span><b>按 {esc(c['n']['zh'])}（{cc}）筛选的互动地图</b> · 可按 IATA / ICAO 代码、机场名、城市继续检索</span>
        <a href="../index.html?country={cc}" target="_blank" rel="noopener">全屏打开 ›</a>
      </div>
      <iframe class="p-map" src="../index.html?country={cc}" title="{esc(c['n']['zh'])}机场代码互动地图" loading="lazy"></iframe>
    </div>

    <section class="p-sec">
      <h2>本页统计口径与航空格局</h2>
      <p>{copy['intro']}</p>
      <p>{copy['pattern']}</p>
    </section>

    <div class="p-grid">
      <section class="p-sec">
        <h2>主要国际机场代码表</h2>
        <p>按主要枢纽地位排序，海拔单位为米（由英尺换算取整）。在上方地图搜索框输入任意代码即可定位。</p>
        <table>
          <thead><tr><th>IATA 三字码</th><th>ICAO 四字码</th><th>机场名称</th><th>城市</th><th>海拔</th></tr></thead>
          <tbody>
{hub_html}
          </tbody>
        </table>
      </section>
      <section class="p-sec">
        <h2>机场类型分布</h2>
        <table>
          <thead><tr><th>类型</th><th>数量</th></tr></thead>
          <tbody>
{type_html}
          </tbody>
        </table>
        <p style="font-size:12.5px;color:#7d91ac">海拔范围：{esc(lo_text)} ～ {esc(hi_text)}（仅统计有海拔记录的机场）。</p>
      </section>
    </div>

    <section class="p-sec">
      <h2>互链与延伸阅读</h2>
      <div class="p-links">
        <a href="{copy['geo']}">{esc(copy['geoName'])} ›</a>
        <a href="../index.html">全球机场代码查询互动地图 ›</a>
        <a href="/maps/global-airport-codes">全球机场代码介绍页 ›</a>
        <a href="/downloads/global-airports-2025">2025 全球机场分布数据 SHP ›</a>
        <a href="/learn/china-airport-codes">全国机场三字码 / 四字码对照表 ›</a>
        {copy['extra']}
      </div>
      <div class="p-links" style="margin-top:8px"><span style="font-size:12px;color:#7d91ac;align-self:center">其他国家页：</span>{other_links}</div>
    </section>

    <p class="p-note"><b>数据日期 {esc(meta['date'])} · 免责声明</b>：数据来自 <a href="https://ourairports.com/data/" target="_blank" rel="noopener">OurAirports</a> 公有领域 CSV（每晚更新，不保证准确性）。本页<b>不是实时航班信息，也不冒充官方航行情报或导航数据</b>；订票、飞行计划与导航请以航空公司及民航主管部门公布为准。中国香港、中国澳门、中国台湾的机场按中国一部分并入 CN 统计。</p>
  </div>
</body>
</html>
'''
        path = os.path.join(OUT, cc.lower() + '.html')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(page)
        print('ok', cc.lower(), len(rows), 'scheduled,', len(hub_rows), 'hubs,', os.path.getsize(path), 'bytes')


def code_title(en):
    return en


if __name__ == '__main__':
    main()
