#!/usr/bin/env python3
"""构建欧盟成员国分布互动地图数据。

输入：
  public/maps/world-top-games/data/countries.geojson   本站统一全球国界底图（台湾并入中国）
输出：
  public/maps/eu-members/data/countries.geojson        富化国界（现任成员 / 前成员英国 / 批次 / 人口档）
  public/maps/eu-members/data/eu.json                  10 个一体化里程碑 + 27 个成员国 + 图例 / 口径
  public/maps/eu-members/data/graticule.geojson        30° 经纬网（与 G20 / 东盟模板一致）

口径：
  - 现任成员计 27 国：1957 创始六国，1973 丹爱英、1981 希腊、1986 西葡、1995 奥芬瑞、
    2004 十国东扩、2007 保罗、2013 克罗地亚。英国 1973 加入、2020-01-31 退出，单列为前成员国，
    不进 27 国名录，底图以灰蓝示意、点击回到脱欧里程碑。
  - 人口为世界银行 WDI 最新估计值（多数 2025 年），取整到万；只表达量级。
  - 里程碑为欧盟一体化进程中的 10 个关键节点，不是「峰会主办城市」统计。
  - 着色分组按历史批次：创始与早期成员（1957—1995，14 国）、东扩成员（2004—2013，13 国）。
"""
from __future__ import annotations

import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "public/maps/world-top-games/data/countries.geojson"
OUT = ROOT / "public/maps/eu-members/data"
OUT.mkdir(parents=True, exist_ok=True)

REGIONS = [
    {"id": "core", "name": "创始与早期成员", "nameEn": "Founding & early members", "color": "#3d9bb0"},
    {"id": "enlarged", "name": "东扩成员", "nameEn": "Post-2004 members", "color": "#e8b45c"},
]
REGION_BY_ID = {r["id"]: r for r in REGIONS}

# ISO2 -> (分组, 视觉中心, 缩放, 入盟批次, 入盟年份, 人口万人, 面积km², 首都中文, 首都英文, 官方语言中文, 官方语言英文)
MEMBER_SPEC = {
    # 创始与早期成员 14 国（1957—1995）
    "DE": ("core", [10.4, 51.0], 4.2, 1, 1957, 8349, 357588, "柏林", "Berlin", "德语", "German"),
    "FR": ("core", [2.4, 46.7], 4.0, 1, 1957, 6872, 551695, "巴黎", "Paris", "法语", "French"),
    "IT": ("core", [12.6, 42.9], 4.2, 1, 1957, 5892, 302073, "罗马", "Rome", "意大利语", "Italian"),
    "NL": ("core", [5.3, 52.2], 4.8, 1, 1957, 1809, 41543, "阿姆斯特丹", "Amsterdam", "荷兰语", "Dutch"),
    "BE": ("core", [4.5, 50.7], 5.4, 1, 1957, 1194, 30689, "布鲁塞尔", "Brussels", "荷兰语、法语、德语", "Dutch, French, German"),
    "LU": ("core", [6.1, 49.8], 6.4, 1, 1957, 69, 2586, "卢森堡", "Luxembourg", "卢森堡语、法语、德语", "Luxembourgish, French, German"),
    "DK": ("core", [9.5, 56.1], 4.6, 2, 1973, 601, 43094, "哥本哈根", "Copenhagen", "丹麦语", "Danish"),
    "IE": ("core", [-8.1, 53.3], 4.7, 2, 1973, 548, 70273, "都柏林", "Dublin", "爱尔兰语、英语", "Irish, English"),
    "GR": ("core", [21.8, 39.2], 4.4, 3, 1981, 1041, 131957, "雅典", "Athens", "希腊语", "Greek"),
    "ES": ("core", [-3.6, 40.3], 4.0, 4, 1986, 4936, 505983, "马德里", "Madrid", "西班牙语", "Spanish"),
    "PT": ("core", [-8.0, 39.6], 4.4, 4, 1986, 1080, 92212, "里斯本", "Lisbon", "葡萄牙语", "Portuguese"),
    "AT": ("core", [14.6, 47.5], 4.6, 5, 1995, 921, 83879, "维也纳", "Vienna", "德语", "German"),
    "FI": ("core", [25.8, 62.1], 3.8, 5, 1995, 565, 338424, "赫尔辛基", "Helsinki", "芬兰语、瑞典语", "Finnish, Swedish"),
    "SE": ("core", [15.2, 62.2], 3.8, 5, 1995, 1060, 450295, "斯德哥尔摩", "Stockholm", "瑞典语", "Swedish"),
    # 东扩成员 13 国（2004—2013）
    "PL": ("enlarged", [19.2, 52.1], 4.0, 6, 2004, 3644, 312696, "华沙", "Warsaw", "波兰语", "Polish"),
    "HU": ("enlarged", [19.4, 47.2], 4.4, 6, 2004, 951, 93030, "布达佩斯", "Budapest", "匈牙利语", "Hungarian"),
    "CZ": ("enlarged", [15.5, 49.8], 4.6, 6, 2004, 1089, 78865, "布拉格", "Prague", "捷克语", "Czech"),
    "SK": ("enlarged", [19.5, 48.7], 4.8, 6, 2004, 541, 49035, "布拉迪斯拉发", "Bratislava", "斯洛伐克语", "Slovak"),
    "SI": ("enlarged", [14.9, 46.1], 5.2, 6, 2004, 213, 20273, "卢布尔雅那", "Ljubljana", "斯洛文尼亚语", "Slovenian"),
    "EE": ("enlarged", [25.5, 59.0], 4.8, 6, 2004, 137, 45228, "塔林", "Tallinn", "爱沙尼亚语", "Estonian"),
    "LV": ("enlarged", [24.6, 57.0], 4.8, 6, 2004, 185, 64559, "里加", "Riga", "拉脱维亚语", "Latvian"),
    "LT": ("enlarged", [23.9, 55.2], 4.8, 6, 2004, 289, 65300, "维尔纽斯", "Vilnius", "立陶宛语", "Lithuanian"),
    "MT": ("enlarged", [14.47, 35.90], 7.0, 6, 2004, 58, 316, "瓦莱塔", "Valletta", "马耳他语、英语", "Maltese, English"),
    "CY": ("enlarged", [33.2, 35.1], 5.2, 6, 2004, 137, 9251, "尼科西亚", "Nicosia", "希腊语、土耳其语", "Greek, Turkish"),
    "BG": ("enlarged", [25.5, 42.7], 4.4, 7, 2007, 643, 110879, "索非亚", "Sofia", "保加利亚语", "Bulgarian"),
    "RO": ("enlarged", [25.0, 45.9], 4.0, 7, 2007, 1889, 238391, "布加勒斯特", "Bucharest", "罗马尼亚语", "Romanian"),
    "HR": ("enlarged", [15.3, 45.2], 4.6, 8, 2013, 388, 56594, "萨格勒布", "Zagreb", "克罗地亚语", "Croatian"),
}

MEMBER_NAMES_EN = {
    "AT": "Austria", "BE": "Belgium", "BG": "Bulgaria", "HR": "Croatia", "CY": "Cyprus",
    "CZ": "Czechia", "DK": "Denmark", "EE": "Estonia", "FI": "Finland", "FR": "France",
    "DE": "Germany", "GR": "Greece", "HU": "Hungary", "IE": "Ireland", "IT": "Italy",
    "LV": "Latvia", "LT": "Lithuania", "LU": "Luxembourg", "MT": "Malta", "NL": "Netherlands",
    "PL": "Poland", "PT": "Portugal", "RO": "Romania", "SK": "Slovakia", "SI": "Slovenia",
    "ES": "Spain", "SE": "Sweden",
}

# 各国入盟事件对应的里程碑索引（与 MILESTONES 顺序一致）
JOIN_MILESTONE = {
    "DE": 0, "FR": 0, "IT": 0, "NL": 0, "BE": 0, "LU": 0,
    "DK": 1, "IE": 1, "GR": 2, "ES": 3, "PT": 3,
    "AT": 5, "FI": 5, "SE": 5,
    "PL": 6, "HU": 6, "CZ": 6, "SK": 6, "SI": 6, "EE": 6, "LV": 6, "LT": 6, "MT": 6, "CY": 6,
    "BG": 7, "RO": 7, "HR": 8,
}

MEMBER_NOTE = {
    "DE": ("欧洲经济共同体的创始引擎，统一后的德国以最大人口与经济体量长期居于欧盟中枢。",
           "A founding engine of the European Community; reunified Germany remains the EU's largest economy and population."),
    "FR": ("创始六国之一，凡尔登与巴黎奠定了欧洲一体化的政治框架，也是共同农业政策的主要推动者。",
           "A founding member whose capitals framed European integration and who drove the Common Agricultural Policy."),
    "IT": ("创始六国之一，罗马签署的《欧洲经济共同体条约》是欧盟的法律起点。",
           "A founding member; the Treaty establishing the EEC was signed in Rome, the EU's legal starting point."),
    "NL": ("创始六国之一，海牙与布鲁塞尔之间的低地国家，长期是欧盟自由贸易与法治立场的重要声音。",
           "A founding member and low-country bridge between The Hague and Brussels, a steady voice for free trade and rule of law."),
    "BE": ("创始六国之一，首都布鲁塞尔是欧盟委员会与欧洲理事会所在地，被视为欧盟的行政首都。",
           "A founding member; Brussels hosts the European Commission and Council and serves as the EU's de facto capital."),
    "LU": ("创始六国中面积最小的国家，金融与欧洲机构聚集，是欧盟一体化受益最明显的微型经济体之一。",
           "The smallest founder, dense with finance and European institutions, and a clear beneficiary of integration."),
    "DK": ("1973 年加入，1992 年公投否决《马斯特里赫特条约》后获豁免权，保留自己的货币与部分政策自主。",
           "Joined in 1973; after rejecting Maastricht in a 1992 referendum it secured opt-outs, keeping its own currency."),
    "IE": ("1973 年与英国、丹麦同期加入，从农业岛国转为欧洲金融与科技节点，是欧盟单一市场最典型的受益者之一。",
           "Joined in 1973 alongside the UK and Denmark; shifted from an agrarian island to a European finance and tech hub."),
    "GR": ("1981 年加入，是欧盟向地中海与巴尔干方向扩展的第一步，也是东扩之前最重要的南向扩容。",
           "Joined in 1981, the EU's first step toward the Mediterranean and the Balkans, and the key southern enlargement before the east."),
    "ES": ("1986 年与葡萄牙同期加入，结束伊比利亚半岛的孤立，随后成为欧盟农业与区域政策的重点受益国。",
           "Joined with Portugal in 1986, ending the Iberian peninsula's isolation and becoming a major beneficiary of cohesion policy."),
    "PT": ("1986 年加入，大西洋岸的门户国家，欧盟成员身份与其欧洲定位密切相关。",
           "Joined in 1986; an Atlantic gateway whose European identity is closely tied to EU membership."),
    "AT": ("1995 年与芬兰、瑞典同期加入，完成欧盟从西欧向北欧与中欧的最后一轮冷战期扩容。",
           "Joined with Finland and Sweden in 1995, closing the last Cold War-era enlargement into central and northern Europe."),
    "FI": ("1995 年加入，地处欧盟北缘、与俄罗斯接壤，是欧盟北方边界与北极政策的重要支点。",
           "Joined in 1995; on the EU's northern edge bordering Russia, a key anchor for northern and Arctic policy."),
    "SE": ("1995 年加入，北欧福利国家，未采用欧元，长期强调欧盟的气候与北方维度议程。",
           "Joined in 1995; a Nordic welfare state outside the euro, consistently stressing climate and the Northern Dimension."),
    "PL": ("2004 年十国东扩中体量最大的国家，中东欧腹地的加入让欧盟人口与版图显著向东推进。",
           "The largest of the ten 2004 entrants; its accession pushed the EU's population and territory decisively eastward."),
    "HU": ("2004 年加入，喀尔巴阡盆地内陆国，是中东欧制造业与欧盟内部供应链的重要节点。",
           "Joined in 2004; a landlocked Carpathian basin state and a key manufacturing node in EU supply chains."),
    "CZ": ("2004 年加入，中欧工业基础最完整的国家之一，布拉格成为东扩后欧盟机构的东部前沿。",
           "Joined in 2004; one of central Europe's most industrialised countries, with Prague a frontline eastern EU capital."),
    "SK": ("2004 年加入，与捷克同源但单独入盟，2009 年采用欧元，是东扩后一体化程度较高的新成员。",
           "Joined in 2004 separately from Czechia and adopted the euro in 2009, one of the more integrated newer members."),
    "SI": ("2004 年加入，位于阿尔卑斯山与亚得里亚海之间，是中东欧通往地中海的走廊国家。",
           "Joined in 2004; set between the Alps and the Adriatic, a corridor from central Europe to the Mediterranean."),
    "EE": ("2004 年加入，波罗的海三国中最北的一国，2004 年同时加入北约，安全取向明确。",
           "Joined the EU in 2004, the northernmost Baltic state, joining NATO the same year with a clear security orientation."),
    "LV": ("2004 年加入，位于波罗的海中段，里加是三国中最大的首都与物流枢纽。",
           "Joined in 2004; on the central Baltic coast, Riga is the largest capital and a logistics hub of the three states."),
    "LT": ("2004 年加入，波罗的海三国中面积最大、位置最南的一国，是欧盟东北部陆路连接的关键。",
           "Joined in 2004; the largest and southernmost Baltic state, a key land link to the EU's northeast."),
    "MT": ("2004 年加入，地中海中部微型岛国，国土面积在欧盟最小，却扼守地中海航运要道。",
           "Joined in 2004; a tiny Mediterranean island state, the EU's smallest by area, guarding a busy shipping crossroads."),
    "CY": ("2004 年加入，东地中海岛国，是欧盟最东端的成员，也是欧盟与中东相邻的前沿。",
           "Joined in 2004; an eastern Mediterranean island, the EU's easternmost member and its frontier toward the Middle East."),
    "BG": ("2007 年加入，多瑙河下游与黑海西岸国家，是欧盟东南方向的陆路门户。",
           "Joined in 2007; a lower-Danube and western Black Sea country, the EU's southeastern land gateway."),
    "RO": ("2007 年与保加利亚同期加入，面积在东扩成员国中最大，喀尔巴阡山与多瑙河构成其地理骨架。",
           "Joined with Bulgaria in 2007; the largest post-2004 member, shaped by the Carpathians and the Danube."),
    "HR": ("2013 年加入，亚得里亚海东岸国家，是迄今为止最后一个加入欧盟的主权国家。",
           "Joined in 2013; an eastern Adriatic country and, so far, the last sovereign state to join the EU."),
}

# 10 个一体化里程碑
MILESTONES = [
    dict(
        id="rome-1957", ordinal=1, year=1957, city="罗马", cityEn="Rome",
        country="意大利", countryEn="Italy", iso2="IT", lat=41.9028, lon=12.4964,
        dates="1957年3月25日", datesEn="25 March 1957",
        venue="意大利罗马", venueEn="Rome, Italy",
        theme="《罗马条约》签署，欧洲经济共同体成立",
        themeEn="Treaties of Rome signed; EEC founded",
        outcome="法国、德国、意大利、荷兰、比利时、卢森堡六国在罗马签署《欧洲经济共同体条约》与《欧洲原子能共同体条约》，1958 年 1 月 1 日生效，欧洲一体化从煤钢共同体扩展到经济领域。",
        outcomeEn="Six states signed the Treaties establishing the EEC and Euratom in Rome, effective 1 January 1958, extending integration beyond coal and steel.",
    ),
    dict(
        id="brussels-1973", ordinal=2, year=1973, city="布鲁塞尔", cityEn="Brussels",
        country="比利时", countryEn="Belgium", iso2="BE", lat=50.8503, lon=4.3517,
        dates="1973年1月1日", datesEn="1 January 1973",
        venue="比利时布鲁塞尔", venueEn="Brussels, Belgium",
        theme="丹麦、爱尔兰、英国加入，首次扩容",
        themeEn="Denmark, Ireland and the UK join; first enlargement",
        outcome="三个国家同时加入，欧共体从六国扩到九国。英国经过两次申请与谈判后入盟，1975 年公投确认留在共同体。",
        outcomeEn="Three countries joined at once, taking the Community from six to nine members. The UK joined after two applications and a 1975 referendum.",
    ),
    dict(
        id="athens-1981", ordinal=3, year=1981, city="雅典", cityEn="Athens",
        country="希腊", countryEn="Greece", iso2="GR", lat=37.9838, lon=23.7275,
        dates="1981年1月1日", datesEn="1 January 1981",
        venue="希腊雅典", venueEn="Athens, Greece",
        theme="希腊加入，欧共体首次南扩",
        themeEn="Greece joins; first southern enlargement",
        outcome="希腊成为第十个成员国，欧共体首次向地中海与巴尔干方向扩展，区域政策与农业政策的南部权重随之上升。",
        outcomeEn="Greece became the tenth member, extending the Community toward the Mediterranean and the Balkans."),
    dict(
        id="madrid-1986", ordinal=4, year=1986, city="马德里", cityEn="Madrid",
        country="西班牙", countryEn="Spain", iso2="ES", lat=40.4168, lon=-3.7038,
        dates="1986年1月1日", datesEn="1 January 1986",
        venue="西班牙马德里", venueEn="Madrid, Spain",
        theme="西班牙、葡萄牙加入，伊比利亚一体化",
        themeEn="Spain and Portugal join; Iberian integration",
        outcome="两国在结束各自的政治转型后加入，成员国增至十二个。伊比利亚半岛的入盟被视为巩固民主与融入欧洲市场的关键一步。",
        outcomeEn="Both joined after their democratic transitions, raising membership to twelve and anchoring the Iberian peninsula in Europe."),
    dict(
        id="maastricht-1992", ordinal=5, year=1992, city="马斯特里赫特", cityEn="Maastricht",
        country="荷兰", countryEn="Netherlands", iso2="NL", lat=50.8514, lon=5.6909,
        dates="1992年2月7日", datesEn="7 February 1992",
        venue="荷兰马斯特里赫特", venueEn="Maastricht, Netherlands",
        theme="《马斯特里赫特条约》签署，欧盟成立",
        themeEn="Treaty on European Union signed",
        outcome="十二国签署《欧洲联盟条约》，1993 年 11 月生效，「欧洲共同体」升级为「欧洲联盟」，确立三大支柱与公民身份，并为统一货币铺路。",
        outcomeEn="The twelve signed the Treaty on European Union, in force from November 1993, transforming the Community into the Union and paving the way for a single currency."),
    dict(
        id="vienna-1995", ordinal=6, year=1995, city="维也纳", cityEn="Vienna",
        country="奥地利", countryEn="Austria", iso2="AT", lat=48.2082, lon=16.3738,
        dates="1995年1月1日", datesEn="1 January 1995",
        venue="奥地利维也纳", venueEn="Vienna, Austria",
        theme="奥地利、芬兰、瑞典加入，成员国增至十五国",
        themeEn="Austria, Finland and Sweden join; fifteen members",
        outcome="三个国家同期入盟，欧盟完成冷战时期最后一轮扩容，版图从西欧延伸到中欧北部与北欧，成员数达到十五国。",
        outcomeEn="Three states joined together, completing the Cold War-era enlargement and bringing membership to fifteen."),
    dict(
        id="warsaw-2004", ordinal=7, year=2004, city="华沙", cityEn="Warsaw",
        country="波兰", countryEn="Poland", iso2="PL", lat=52.2297, lon=21.0122,
        dates="2004年5月1日", datesEn="1 May 2004",
        venue="欧盟总部布鲁塞尔 / 波兰华沙", venueEn="Brussels (EU HQ) / Warsaw, Poland",
        theme="十国大东扩，欧盟史上最大一轮扩容",
        themeEn="Ten states join; the largest enlargement",
        outcome="波兰、匈牙利、捷克、斯洛伐克、斯洛文尼亚、爱沙尼亚、拉脱维亚、立陶宛、马耳他、塞浦路斯同时入盟，成员国从十五增至二十五，人口和版图显著向东与向南扩展。",
        outcomeEn="Ten states joined simultaneously, taking membership from fifteen to twenty-five and shifting the Union east and south."),
    dict(
        id="sofia-2007", ordinal=8, year=2007, city="索非亚", cityEn="Sofia",
        country="保加利亚", countryEn="Bulgaria", iso2="BG", lat=42.6977, lon=23.3219,
        dates="2007年1月1日", datesEn="1 January 2007",
        venue="欧盟总部布鲁塞尔 / 保加利亚索非亚", venueEn="Brussels (EU HQ) / Sofia, Bulgaria",
        theme="保加利亚、罗马尼亚加入，成员国增至二十七国",
        themeEn="Bulgaria and Romania join; twenty-seven members",
        outcome="两国完成入盟谈判后同时加入，欧盟扩至二十七国，多瑙河下游与黑海西岸纳入单一市场。",
        outcomeEn="Both completed accession negotiations and joined together, bringing the EU to twenty-seven and the lower Danube into the single market."),
    dict(
        id="zagreb-2013", ordinal=9, year=2013, city="萨格勒布", cityEn="Zagreb",
        country="克罗地亚", countryEn="Croatia", iso2="HR", lat=45.8150, lon=15.9819,
        dates="2013年7月1日", datesEn="1 July 2013",
        venue="克罗地亚萨格勒布", venueEn="Zagreb, Croatia",
        theme="克罗地亚加入，成员国增至二十八国",
        themeEn="Croatia joins; twenty-eight members",
        outcome="克罗地亚经过十年谈判成为第 28 个成员国，亚得里亚海东岸纳入欧盟，这也是英国脱欧前的最后一次扩容。",
        outcomeEn="After a decade of negotiations Croatia became the 28th member, bringing the eastern Adriatic into the EU and closing the pre-Brexit enlargement round."),
    dict(
        id="london-exit-2020", ordinal=10, year=2020, city="伦敦", cityEn="London",
        country="英国", countryEn="United Kingdom", iso2="GB", lat=51.5074, lon=-0.1278,
        dates="2020年1月31日", datesEn="31 January 2020",
        venue="英国伦敦 / 欧盟总部布鲁塞尔", venueEn="London, UK / Brussels, EU HQ",
        theme="英国脱欧生效，欧盟回到二十七国",
        themeEn="Brexit takes effect; back to twenty-seven",
        outcome="英国正式退出欧盟，结束 47 年成员身份。过渡期于 2020 年底结束，欧盟成员国从二十八国减为二十七国，英国在图上单列为前成员国。",
        outcomeEn="The UK formally left the EU after 47 years, reducing membership from twenty-eight to twenty-seven; it appears on the map as a former member."),
]


def tier_of_pop(pop_wan: int) -> int:
    """人口档：5000 万以上=3，2000 万—5000 万=2，其余=1。欧盟无人口过亿成员国。"""
    if pop_wan >= 5000:
        return 3
    if pop_wan >= 2000:
        return 2
    return 1


def build() -> None:
    base = json.loads(BASE.read_text(encoding="utf-8"))
    features = base["features"]

    milestone_indices: dict[str, list[int]] = {}
    for idx, s in enumerate(MILESTONES):
        milestone_indices.setdefault(s["iso2"], []).append(idx)

    out_features = []
    counts = {"eu_1": 0, "eu_2": 0, "eu_0": 0}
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
            eu, region_key, region_name, region_name_en = 1, rk, reg["name"], reg["nameEn"]
            counts["eu_1"] += 1
            matched.add(a2)
        elif a2 == "GB":
            batch = since = 1973
            pop, area = 6949, 242495
            capital, capital_en, lang, lang_en = "伦敦", "London", "英语", "English"
            region_key = region_name = region_name_en = ""
            eu = 2
            counts["eu_2"] += 1
            matched.add(a2)
        else:
            batch = since = pop = area = 0
            capital = capital_en = lang = lang_en = ""
            region_key = region_name = region_name_en = ""
            eu = 0
            counts["eu_0"] += 1
        hi = milestone_indices.get(a2, [])
        out_features.append({
            "type": "Feature",
            "id": f.get("id") if f.get("id") is not None else n + 1,
            "properties": {
                "name": name,
                "name_zh": name_zh,
                "a2": a2,
                "center": p0.get("center"),
                "eu": eu,
                "regionKey": region_key,
                "regionName": region_name,
                "regionNameEn": region_name_en,
                "joinBatch": batch,
                "joinYear": since,
                "popTier": tier_of_pop(pop) if eu == 1 else 0,
                "siteCount": len(hi),
                "siteYears": " ".join(str(MILESTONES[i]["year"]) for i in hi),
            },
            "geometry": f["geometry"],
        })

    # Natural Earth 110m 不把马耳他画成面，补一个微型示意圆面，保证 27 国都能点击与高亮
    if "MT" not in matched:
        cx, cy, r = 14.47, 35.90, 0.09
        ring = [
            [round(cx + r * math.cos(2 * math.pi * i / 24), 4), round(cy + r * math.sin(2 * math.pi * i / 24), 4)]
            for i in range(24)
        ]
        ring.append(ring[0])
        rk, _, _, batch, since, pop, area, capital, capital_en, lang, lang_en = MEMBER_SPEC["MT"]
        reg = REGION_BY_ID[rk]
        hi = milestone_indices.get("MT", [])
        out_features.append({
            "type": "Feature",
            "id": max((f["id"] or 0) for f in out_features) + 1,
            "properties": {
                "name": "Malta",
                "name_zh": "马耳他",
                "a2": "MT",
                "center": [cx, cy],
                "eu": 1,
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
        counts["eu_1"] += 1
        matched.add("MT")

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
        m = {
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
        }
        members.append(m)
    order = {r["id"]: i for i, r in enumerate(REGIONS)}
    members.sort(key=lambda m: (order.get(m["group"], 98), m["since"], m["id"]))

    data = {
        "meta": {
            "slug": "eu-members",
            "title": "欧盟成员国分布图",
            "asOf": "2026-12-19",
            "milestoneCount": len(MILESTONES),
            "memberCount": len(members),
            "sources": [
                "欧洲联盟官方网站 europa.eu（成员国、加入日期、《罗马条约》《马斯特里赫特条约》、历次扩容）",
                "世界银行 WDI（人口最新估计值，多数为 2025 年，取整到万）",
                "各国政府与 CIA World Factbook（国土面积、首都、官方语言）",
                "本站统一全球国界底图 Natural Earth 110m（台湾并入中国）",
            ],
        },
        "regions": REGIONS,
        "orgColors": {"euorg": "#5a7392", "formerName": "英国（1973—2020）", "auorg": "#0f2338"},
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
    (OUT / "eu.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )

    # 30° 经纬网（与 G20 / 东盟模板一致）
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
    print(f"  matched EU members: {len(matched)}/{len(MEMBER_SPEC)}; missing: {missing}")
    print(f"eu.json: {len(MILESTONES)} milestones, {len(members)} members")
    for fn in ["countries.geojson", "eu.json", "graticule.geojson"]:
        print(f"  {fn}: {(OUT / fn).stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    build()
