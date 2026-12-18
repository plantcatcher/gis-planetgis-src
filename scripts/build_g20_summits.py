#!/usr/bin/env python3
"""构建 G20 峰会互动地图数据。

输入：
  public/maps/world-top-games/data/countries.geojson   本站统一全球国界底图（台湾并入中国）
输出：
  public/maps/g20-summits/data/countries.geojson       富化国界（成员身份 / 区域 / 主办次数）
  public/maps/g20-summits/data/summits.json            22 届峰会 + 21 个成员 + 图例 / 口径
  public/maps/g20-summits/data/graticule.geojson       30° 经纬网

口径：
  - 2008 华盛顿—2026 迈阿密共 21 届领导人峰会（含 2009、2010 各两届）；2027 曼彻斯特为第 22 届、
    已确认但尚未举行，计入主办城市与主办次数，不写入“已举行”统计。
  - 成员为 19 国 + 欧盟 + 非盟（非盟 2023 新德里峰会起成为常任成员）。
  - 图中欧盟 27 国、非盟成员国只作“由组织代表”的浅色示意，不重复计为成员。
  - 2026 迈阿密峰会成果以官方《多拉尔宣言》与新华社摘译为准；2027 曼彻斯特日期、场地以英国政府公布为准。
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "public/maps/world-top-games/data/countries.geojson"
OUT = ROOT / "public/maps/g20-summits/data"
OUT.mkdir(parents=True, exist_ok=True)

REGIONS = [
    {"id": "as", "name": "亚洲", "nameEn": "Asia", "color": "#f2bf4f"},
    {"id": "eu", "name": "欧洲", "nameEn": "Europe", "color": "#927ef8"},
    {"id": "na", "name": "北美", "nameEn": "North America", "color": "#4f8df7"},
    {"id": "sa", "name": "南美", "nameEn": "South America", "color": "#2fb8a2"},
    {"id": "ea", "name": "欧亚", "nameEn": "Eurasia", "color": "#e36f8e"},
    {"id": "me", "name": "中东", "nameEn": "Middle East", "color": "#f08c54"},
    {"id": "af", "name": "非洲", "nameEn": "Africa", "color": "#7ac35e"},
    {"id": "oc", "name": "大洋洲", "nameEn": "Oceania", "color": "#4fc3e0"},
]
REGION_BY_ID = {r["id"]: r for r in REGIONS}

# 19 个成员国家：ISO2 -> 区域
COUNTRY_MEMBERS = {
    "US": ("na", [-98.0, 39.0], 3.0),
    "CA": ("na", [-105.0, 57.0], 2.8),
    "MX": ("na", [-102.0, 23.5], 3.6),
    "AR": ("sa", [-64.0, -35.0], 3.4),
    "BR": ("sa", [-52.0, -10.0], 3.0),
    "GB": ("eu", [-2.5, 54.0], 4.4),
    "FR": ("eu", [2.5, 46.5], 4.4),
    "DE": ("eu", [10.5, 51.0], 4.8),
    "IT": ("eu", [12.5, 42.5], 4.8),
    "RU": ("ea", [95.0, 61.0], 2.4),
    "TR": ("ea", [35.0, 39.0], 4.4),
    "SA": ("me", [45.0, 24.0], 4.2),
    "CN": ("as", [104.0, 35.0], 3.2),
    "IN": ("as", [79.0, 22.0], 4.0),
    "ID": ("as", [118.0, -2.0], 3.4),
    "JP": ("as", [138.5, 37.0], 4.6),
    "KR": ("as", [127.8, 36.3], 5.4),
    "ZA": ("af", [25.0, -29.0], 4.2),
    "AU": ("oc", [134.0, -25.0], 3.0),
}

# 欧盟 27 国（2026）；塞浦路斯岛北部在底图中单列，不涂欧盟色
EU27 = [
    "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE",
    "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
]
# 非洲联盟成员国（联合国 54 个非洲成员国；西撒哈拉在底图中单列，不涂色）
AU54 = [
    "DZ", "AO", "BJ", "BW", "BF", "BI", "CV", "CM", "CF", "TD", "KM", "CG", "CD", "CI",
    "DJ", "EG", "GQ", "ER", "SZ", "ET", "GA", "GM", "GH", "GN", "GW", "KE", "LS", "LR",
    "LY", "MG", "MW", "ML", "MR", "MU", "MA", "MZ", "NA", "NE", "NG", "RW", "ST", "SN",
    "SC", "SL", "SO", "ZA", "SS", "SD", "TZ", "TG", "TN", "UG", "ZM", "ZW",
]

EU_ORG_COLOR = "#476a9e"
AU_ORG_COLOR = "#a8894a"

SUMMITS = [
    dict(
        id="washington-2008", ordinal=1, year=2008, city="华盛顿", cityEn="Washington, D.C.",
        country="美国", countryEn="United States", iso2="US", lat=38.8977, lon=-77.0090,
        dates="2008年11月14–15日", datesEn="Nov 14–15, 2008",
        venue="国立建筑博物馆", venueEn="National Building Museum",
        theme="金融市场与世界经济", themeEn="Financial Markets and the World Economy",
        outcome="G20 首次举行领导人峰会，通过《华盛顿宣言》与行动计划，承诺加强金融监管、推动国际金融机构改革并反对保护主义。",
        outcomeEn="The first G20 Leaders' Summit adopted the Washington Declaration and Action Plan, pledging stronger financial regulation, reform of international financial institutions and resistance to protectionism.",
    ),
    dict(
        id="london-2009", ordinal=2, year=2009, city="伦敦", cityEn="London",
        country="英国", countryEn="United Kingdom", iso2="GB", lat=51.5080, lon=0.0290,
        dates="2009年4月1–2日", datesEn="Apr 1–2, 2009",
        venue="伦敦展览中心（ExCeL）", venueEn="ExCeL London",
        theme="全球复苏与改革计划", themeEn="The Global Plan for Recovery and Reform",
        outcome="承诺提供 1.1 万亿美元支持全球经济复苏，其中 5000 亿美元用于增资 IMF；同意新增 2500 亿美元特别提款权，并支持 2500 亿美元贸易融资。",
        outcomeEn="Pledged $1.1 trillion to support global recovery, including $500 billion for the IMF, $250 billion in new SDRs and $250 billion for trade finance.",
    ),
    dict(
        id="pittsburgh-2009", ordinal=3, year=2009, city="匹兹堡", cityEn="Pittsburgh",
        country="美国", countryEn="United States", iso2="US", lat=40.4433, lon=-79.9972,
        dates="2009年9月24–25日", datesEn="Sep 24–25, 2009",
        venue="戴维·L·劳伦斯会议中心", venueEn="David L. Lawrence Convention Center",
        theme="金融监管改革与全球经济失衡", themeEn="Financial Reform and Global Imbalances",
        outcome="首次明确 G20 作为国际经济合作主要论坛的地位，启动《强劲、可持续和平衡增长框架》，并推动 IMF 份额与治理改革。",
        outcomeEn="Designated the G20 as the premier forum for international economic cooperation, launched the Framework for Strong, Sustainable and Balanced Growth, and advanced IMF quota reform.",
    ),
    dict(
        id="toronto-2010", ordinal=4, year=2010, city="多伦多", cityEn="Toronto",
        country="加拿大", countryEn="Canada", iso2="CA", lat=43.6445, lon=-79.3875,
        dates="2010年6月26–27日", datesEn="Jun 26–27, 2010",
        venue="大多伦多会议中心", venueEn="Metro Toronto Convention Centre",
        theme="复苏与新开端", themeEn="Recovery and New Beginnings",
        outcome="通过《多伦多宣言》，发达经济体承诺在 2013 年前将赤字削减一半、2016 年前稳定债务率，并推进银行资本与金融监管改革。",
        outcomeEn="Adopted the Toronto Declaration, with advanced economies pledging to halve deficits by 2013 and stabilise debt-to-GDP ratios by 2016, alongside financial regulatory reform.",
    ),
    dict(
        id="seoul-2010", ordinal=5, year=2010, city="首尔", cityEn="Seoul",
        country="韩国", countryEn="South Korea", iso2="KR", lat=37.5115, lon=127.0592,
        dates="2010年11月11–12日", datesEn="Nov 11–12, 2010",
        venue="首尔 COEX 会展中心", venueEn="COEX Convention & Exhibition Center",
        theme="超越危机的共享增长", themeEn="Shared Growth Beyond Crisis",
        outcome="通过《首尔峰会宣言》与《首尔发展共识》，把发展议题纳入 G20 核心议程，支持全球金融安全网建设与 IMF 份额改革。",
        outcomeEn="Adopted the Seoul Summit Declaration and the Seoul Development Consensus, bringing development into the G20 core agenda and backing global financial safety nets and IMF quota reform.",
    ),
    dict(
        id="cannes-2011", ordinal=6, year=2011, city="戛纳", cityEn="Cannes",
        country="法国", countryEn="France", iso2="FR", lat=43.5513, lon=7.0174,
        dates="2011年11月3–4日", datesEn="Nov 3–4, 2011",
        venue="戛纳节庆宫", venueEn="Palais des Festivals et des Congrès",
        theme="新世界、新思维", themeEn="Building our Common Future: Renewed Collective Action for the Benefit of All",
        outcome="通过《戛纳增长与就业行动计划》，聚焦欧债危机、IMF 增资、金融监管与粮食市场透明，并承诺避免竞争性货币贬值。",
        outcomeEn="Adopted the Cannes Action Plan for Growth and Jobs, focused on the euro-area crisis, IMF resources, financial regulation and food-market transparency.",
    ),
    dict(
        id="los-cabos-2012", ordinal=7, year=2012, city="洛斯卡沃斯", cityEn="Los Cabos",
        country="墨西哥", countryEn="Mexico", iso2="MX", lat=23.0630, lon=-109.7010,
        dates="2012年6月18–19日", datesEn="Jun 18–19, 2012",
        venue="洛斯卡沃斯国际会议中心", venueEn="Los Cabos International Convention Center",
        theme="增长与就业：加强金融体系", themeEn="Growth and Jobs: Strengthening the Financial System",
        outcome="通过《洛斯卡沃斯增长与就业行动计划》，推动为 IMF 增资以构筑全球金融防火墙，并强调欧元区债务危机与青年就业。",
        outcomeEn="Adopted the Los Cabos Growth and Jobs Action Plan, mobilising IMF resources as a global firewall and focusing on the euro-area debt crisis and youth employment.",
    ),
    dict(
        id="st-petersburg-2013", ordinal=8, year=2013, city="圣彼得堡", cityEn="St. Petersburg",
        country="俄罗斯", countryEn="Russia", iso2="RU", lat=59.8560, lon=30.0570,
        dates="2013年9月5–6日", datesEn="Sep 5–6, 2013",
        venue="康斯坦丁宫（斯特列利纳）", venueEn="Constantine Palace, Strelna",
        theme="以高质量就业与投资促增长", themeEn="Growth through Quality Jobs and Investment",
        outcome="通过《圣彼得堡行动计划》与 BEPS 行动计划，首次系统回应税基侵蚀和利润转移；并延长不采取贸易保护主义措施的承诺。",
        outcomeEn="Adopted the St Petersburg Action Plan and the BEPS Action Plan, the first systematic G20 response to tax base erosion and profit shifting, and extended the standstill on protectionist measures.",
    ),
    dict(
        id="brisbane-2014", ordinal=9, year=2014, city="布里斯班", cityEn="Brisbane",
        country="澳大利亚", countryEn="Australia", iso2="AU", lat=-27.4760, lon=153.0180,
        dates="2014年11月15–16日", datesEn="Nov 15–16, 2014",
        venue="布里斯班会展中心", venueEn="Brisbane Convention & Exhibition Centre",
        theme="经济增长、就业与抗风险", themeEn="Global Growth, Stability and Jobs",
        outcome="推出《布里斯班行动计划》，提出到 2018 年使 G20 整体 GDP 额外增长 2.1%；决定在悉尼设立全球基础设施中心，并把能源安全列入单独议程。",
        outcomeEn="Launched the Brisbane Action Plan targeting an additional 2.1% in G20 GDP by 2018, agreed to establish the Global Infrastructure Hub in Sydney and put energy security on a standalone agenda.",
    ),
    dict(
        id="antalya-2015", ordinal=10, year=2015, city="安塔利亚", cityEn="Antalya",
        country="土耳其", countryEn="Türkiye", iso2="TR", lat=36.8969, lon=30.7133,
        dates="2015年11月15–16日", datesEn="Nov 15–16, 2015",
        venue="安塔利亚展览中心", venueEn="Antalya Expo Center",
        theme="共同行动以实现包容和稳健增长", themeEn="Collective Action for Inclusive and Robust Growth",
        outcome="通过《安塔利亚行动计划》，聚焦包容性增长、投资与落实，核准 OECD/G20 税基侵蚀与利润转移（BEPS）一揽子成果，并关注难民与移民危机。",
        outcomeEn="Adopted the Antalya Action Plan on inclusive growth, investment and implementation, endorsed the OECD/G20 BEPS package, and addressed the refugee and migration crisis.",
    ),
    dict(
        id="hangzhou-2016", ordinal=11, year=2016, city="杭州", cityEn="Hangzhou",
        country="中国", countryEn="China", iso2="CN", lat=30.2380, lon=120.2310,
        dates="2016年9月4–5日", datesEn="Sep 4–5, 2016",
        venue="杭州国际博览中心", venueEn="Hangzhou International Expo Center",
        theme="构建创新、活力、联动、包容的世界经济", themeEn="Towards an Innovative, Invigorated, Interconnected and Inclusive World Economy",
        outcome="达成“杭州共识”，通过峰会公报与 28 份成果文件；首次把数字经济列为 G20 核心议程，推动《全球基础设施互联互通联盟倡议》与创新增长蓝图。",
        outcomeEn="Reached the Hangzhou Consensus with 28 outcome documents, put the digital economy on the G20 core agenda for the first time, and advanced the Global Infrastructure Connectivity Alliance and the Blueprint on Innovative Growth.",
    ),
    dict(
        id="hamburg-2017", ordinal=12, year=2017, city="汉堡", cityEn="Hamburg",
        country="德国", countryEn="Germany", iso2="DE", lat=53.5610, lon=9.9860,
        dates="2017年7月7–8日", datesEn="Jul 7–8, 2017",
        venue="汉堡国际会展中心", venueEn="Hamburg Messe",
        theme="塑造联动世界", themeEn="Shaping an Interconnected World",
        outcome="通过《汉堡行动计划》，启动 G20 非洲伙伴关系，聚焦增长、贸易、女性创业与气候行动；美国在气候变化上的立场与其他成员存在分歧。",
        outcomeEn="Adopted the Hamburg Action Plan and launched the G20 Africa Partnership on growth, trade, women's entrepreneurship and climate action; the United States diverged from other members on climate change.",
    ),
    dict(
        id="buenos-aires-2018", ordinal=13, year=2018, city="布宜诺斯艾利斯", cityEn="Buenos Aires",
        country="阿根廷", countryEn="Argentina", iso2="AR", lat=-34.5750, lon=-58.3900,
        dates="2018年11月30日–12月1日", datesEn="Nov 30–Dec 1, 2018",
        venue="哥斯达萨圭诺会展中心", venueEn="Costa Salguero Center",
        theme="为公平与可持续发展凝聚共识", themeEn="Building Consensus for Fair and Sustainable Development",
        outcome="通过《布宜诺斯艾利斯领导人宣言》，聚焦公平可持续增长、未来就业、气候行动与 WTO 改革；贸易摩擦是峰会主要背景。",
        outcomeEn="Adopted the Buenos Aires Leaders' Declaration on fair and sustainable development, the future of work, climate action and WTO reform, with trade tensions forming the backdrop.",
    ),
    dict(
        id="osaka-2019", ordinal=14, year=2019, city="大阪", cityEn="Osaka",
        country="日本", countryEn="Japan", iso2="JP", lat=34.6370, lon=135.4180,
        dates="2019年6月28–29日", datesEn="Jun 28–29, 2019",
        venue="大阪国际见本市会场（Intex Osaka）", venueEn="Intex Osaka",
        theme="数字经济、海洋塑料与高质量基础设施", themeEn="Digital Economy, Marine Plastics and Quality Infrastructure",
        outcome="通过《大阪宣言》，启动“基于信任的数据自由流动”（DFFT）进程，提出 2050 年海洋塑料垃圾新增污染归零的“大阪蓝色海洋愿景”。",
        outcomeEn="Adopted the Osaka Leaders' Declaration, launched Data Free Flow with Trust (DFFT), and set the Osaka Blue Ocean Vision of zero additional marine plastic pollution by 2050.",
    ),
    dict(
        id="riyadh-2020", ordinal=15, year=2020, city="利雅得", cityEn="Riyadh",
        country="沙特阿拉伯", countryEn="Saudi Arabia", iso2="SA", lat=24.7136, lon=46.6753,
        dates="2020年11月21–22日", datesEn="Nov 21–22, 2020",
        venue="线上峰会（利雅得主办）", venueEn="Virtual summit hosted from Riyadh",
        theme="为所有人把握 21 世纪机遇", themeEn="Realizing Opportunities of the 21st Century for All",
        outcome="受疫情影响改为线上举行，通过《利雅得领导人宣言》，聚焦抗疫融资、债务暂缓与经济复苏，并推出循环碳经济平台。",
        outcomeEn="Held virtually during the pandemic, adopted the Riyadh Leaders' Declaration on pandemic financing, debt relief and recovery, and launched the Circular Carbon Economy platform.",
        online=True,
    ),
    dict(
        id="rome-2021", ordinal=16, year=2021, city="罗马", cityEn="Rome",
        country="意大利", countryEn="Italy", iso2="IT", lat=41.8260, lon=12.4630,
        dates="2021年10月30–31日", datesEn="Oct 30–31, 2021",
        venue="罗马云会议中心（La Nuvola）", venueEn="La Nuvola, Roma Convention Center",
        theme="人民、地球、繁荣", themeEn="People, Planet, Prosperity",
        outcome="通过《罗马领导人宣言》，支持 2023 年前落实 15% 全球最低企业税率、2022 年中为全球 70% 人口接种疫苗，并承诺停止海外煤电融资。",
        outcomeEn="Adopted the Rome Leaders' Declaration, backing a 15% global minimum corporate tax by 2023, 70% vaccination coverage by mid-2022, and an end to overseas coal financing.",
    ),
    dict(
        id="bali-2022", ordinal=17, year=2022, city="巴厘岛", cityEn="Bali",
        country="印度尼西亚", countryEn="Indonesia", iso2="ID", lat=-8.7970, lon=115.2270,
        dates="2022年11月15–16日", datesEn="Nov 15–16, 2022",
        venue="巴厘努沙杜瓦会议中心", venueEn="Bali Nusa Dua Convention Center",
        theme="共同复苏、强劲复苏", themeEn="Recover Together, Recover Stronger",
        outcome="通过《巴厘岛领导人宣言》，聚焦粮食与能源安全、数字转型和全球健康架构；启动大流行病基金，并推动印尼公正能源转型伙伴关系（JETP）。",
        outcomeEn="Adopted the Bali Leaders' Declaration on food and energy security, digital transformation and global health architecture; launched the Pandemic Fund and advanced Indonesia's Just Energy Transition Partnership.",
    ),
    dict(
        id="new-delhi-2023", ordinal=18, year=2023, city="新德里", cityEn="New Delhi",
        country="印度", countryEn="India", iso2="IN", lat=28.5930, lon=77.2290,
        dates="2023年9月9–10日", datesEn="Sep 9–10, 2023",
        venue="巴拉特会议中心（Bharat Mandapam）", venueEn="Bharat Mandapam",
        theme="一个地球、一个家园、一个未来", themeEn="One Earth · One Family · One Future",
        outcome="通过《新德里领导人宣言》，欢迎非洲联盟成为 G20 常任成员；启动全球生物燃料联盟，并宣布印度—中东—欧洲经济走廊（IMEC）。",
        outcomeEn="Adopted the New Delhi Leaders' Declaration, welcomed the African Union as a permanent member, launched the Global Biofuels Alliance and announced the India–Middle East–Europe Economic Corridor.",
    ),
    dict(
        id="rio-2024", ordinal=19, year=2024, city="里约热内卢", cityEn="Rio de Janeiro",
        country="巴西", countryEn="Brazil", iso2="BR", lat=-22.9140, lon=-43.1720,
        dates="2024年11月18–19日", datesEn="Nov 18–19, 2024",
        venue="里约现代艺术博物馆（MAM）", venueEn="Museum of Modern Art (MAM)",
        theme="构建公正世界和可持续星球", themeEn="Building a Just World and a Sustainable Planet",
        outcome="通过《里约领导人宣言》，启动“全球反饥饿与贫困联盟”；首次以非盟为正式成员举行峰会，聚焦社会包容、全球治理改革与能源转型。",
        outcomeEn="Adopted the Rio Leaders' Declaration and launched the Global Alliance Against Hunger and Poverty; the first summit with the African Union as a full member focused on social inclusion, governance reform and energy transition.",
    ),
    dict(
        id="johannesburg-2025", ordinal=20, year=2025, city="约翰内斯堡", cityEn="Johannesburg",
        country="南非", countryEn="South Africa", iso2="ZA", lat=-26.2360, lon=27.9760,
        dates="2025年11月22–23日", datesEn="Nov 22–23, 2025",
        venue="约翰内斯堡会展中心（Nasrec）", venueEn="Johannesburg Expo Centre (Nasrec)",
        theme="团结、平等、可持续", themeEn="Solidarity, Equality, Sustainability",
        outcome="首次在非洲大陆举行，通过《约翰内斯堡领导人宣言》；聚焦灾害韧性、低收入国家债务可持续、公正能源转型与关键矿产，启动 G20 非洲合作框架。",
        outcomeEn="The first G20 summit on the African continent adopted the Johannesburg Leaders' Declaration, focusing on disaster resilience, debt sustainability, a just energy transition and critical minerals, and launched the G20 Africa Engagement Framework.",
    ),
    dict(
        id="miami-2026", ordinal=21, year=2026, city="迈阿密", cityEn="Miami",
        country="美国", countryEn="United States", iso2="US", lat=25.8195, lon=-80.3553,
        dates="2026年12月14–15日", datesEn="Dec 14–15, 2026",
        venue="特朗普国家多拉尔度假村", venueEn="Trump National Doral, Miami",
        theme="释放繁荣潜力，取得切实成果", themeEn="Unleashing Prosperity, Delivering Real Results",
        outcome="通过《多拉尔宣言》，聚焦经济增长、能源安全、监管现代化、创新与贸易；确认 2027 英国、2028 韩国、2029 墨西哥、2030 沙特接续担任主席国。",
        outcomeEn="Adopted the Doral Declaration on growth, energy security, regulatory modernisation, innovation and trade; confirmed the UK for 2027, Korea for 2028, Mexico for 2029 and Saudi Arabia for 2030.",
    ),
    dict(
        id="manchester-2027", ordinal=22, year=2027, city="曼彻斯特", cityEn="Manchester",
        country="英国", countryEn="United Kingdom", iso2="GB", lat=53.4760, lon=-2.2470,
        dates="2027年11月27–28日", datesEn="Nov 27–28, 2027",
        venue="曼彻斯特中央会展中心", venueEn="Manchester Central Convention Centre",
        theme="全球经济增长与 AI 安全治理（筹备中）", themeEn="Global Growth and AI Security (Preparatory)",
        outcome="英国接任 2027 年 G20 主席国，峰会将在曼彻斯特举行；英国政府表示将把全球经济增长与前沿人工智能安全治理列为重点。",
        outcomeEn="The United Kingdom holds the 2027 G20 Presidency and will host the summit in Manchester, with global growth and frontier AI security governance announced as priorities.",
        status="upcoming",
    ),
]

MEMBER_INFO = {
    "CN": dict(
        noteZh="G20 创始成员（1999）。2016 年杭州峰会为第 11 届。按本站统一口径，中国香港、中国澳门、中国台湾不单独列为地图面，均计入中国。",
        noteEn="A founding G20 member (1999). Hangzhou hosted the 11th summit in 2016. Under this site's consistent mapping convention, Hong Kong, Macao and Taiwan are part of China and are not shown as separate country polygons.",
    ),
    "US": dict(
        noteZh="G20 创始成员（1999）。先后主办 2008 华盛顿、2009 匹兹堡与 2026 迈阿密，是主办次数最多的成员。",
        noteEn="A founding G20 member (1999). It hosted Washington 2008, Pittsburgh 2009 and Miami 2026 — more summits than any other member.",
    ),
    "GB": dict(
        noteZh="G20 创始成员（1999）。2009 年在伦敦主办第 2 届峰会；2027 年将再次接任主席国，在曼彻斯特主办第 22 届峰会。",
        noteEn="A founding G20 member (1999). It hosted the 2nd summit in London in 2009 and will host the 22nd summit in Manchester in 2027.",
    ),
    "ZA": dict(
        noteZh="G20 创始成员（1999）。2025 年在约翰内斯堡主办第 20 届峰会，是 G20 首次在非洲大陆举行领导人峰会。",
        noteEn="A founding G20 member (1999). It hosted the 20th summit in Johannesburg in 2025 — the first G20 Leaders' Summit on the African continent.",
    ),
    "EU": dict(
        noteZh="1999 年成为 G20 创始成员，由欧盟理事会主席与欧盟委员会主席共同代表出席。图中欧盟 27 个成员国以灰蓝色标示，仅表示“由欧盟代表”，不重复计为 27 个成员。",
        noteEn="A founding G20 member since 1999, represented by the Presidents of the European Council and the European Commission. EU member states are shaded steel blue on the map to indicate representation by the Union, not counted as 27 separate members.",
    ),
    "AU-ORG": dict(
        noteZh="2023 年新德里峰会正式成为 G20 常任成员，是继欧盟之后第二个加入的地区组织。图中非洲联盟成员国以古铜色标示，仅表示“由非盟代表”，不重复计为成员。",
        noteEn="Admitted as a permanent G20 member at the 2023 New Delhi Summit, the second regional organisation after the EU. African Union member states are shaded bronze on the map to indicate representation by the Union, not counted as separate members.",
        name="非洲联盟", nameEn="African Union", group="auorg", groupName="跨区域组织", groupNameEn="Regional organisation",
        center=[38.75, 8.95], zoom=2.6, color=AU_ORG_COLOR, since=2023, hosted=[],
        fullNameZh="非洲联盟", fullNameEn="African Union",
    ),
}

MEMBER_NAMES_EN = {
    "AR": "Argentina", "AU": "Australia", "BR": "Brazil", "CA": "Canada", "CN": "China",
    "FR": "France", "DE": "Germany", "IN": "India", "ID": "Indonesia", "IT": "Italy",
    "JP": "Japan", "KR": "South Korea", "MX": "Mexico", "RU": "Russia", "SA": "Saudi Arabia",
    "ZA": "South Africa", "TR": "Türkiye", "GB": "United Kingdom", "US": "United States",
}


def build() -> None:
    base = json.loads(BASE.read_text(encoding="utf-8"))
    features = base["features"]

    # 主办次数（含 2027 已确认主办地），按 ISO2 聚合
    host_indices: dict[str, list[int]] = {}
    for idx, s in enumerate(SUMMITS):
        host_indices.setdefault(s["iso2"], []).append(idx)

    # 成员视觉中心点由 COUNTRY_MEMBERS 指定，不取面积质心（美国、俄罗斯等跨洲国家会偏移）
    eu_codes, au_codes = set(EU27), set(AU54)
    counts = {"g20_1": 0, "g20_2": 0, "g20_3": 0, "g20_0": 0}
    matched_eu, matched_au = set(), set()
    out_features = []
    for n, f in enumerate(features):
        p0 = f.get("properties", {})
        a2 = p0.get("a2") or ""
        name = p0.get("name") or ""
        name_zh = p0.get("name_zh") or name
        if a2 in COUNTRY_MEMBERS:
            rk, _, _ = COUNTRY_MEMBERS[a2]
            reg = REGION_BY_ID[rk]
            g20, region_key, region_name, region_name_en = 1, rk, reg["name"], reg["nameEn"]
            counts["g20_1"] += 1
        elif a2 in eu_codes and name != "N. Cyprus":
            g20, region_key, region_name, region_name_en = 2, "euorg", "欧盟成员国", "EU member state"
            counts["g20_2"] += 1
            matched_eu.add(a2)
        elif a2 in au_codes:
            g20, region_key, region_name, region_name_en = 3, "auorg", "非盟成员国", "AU member state"
            counts["g20_3"] += 1
            matched_au.add(a2)
        else:
            g20, region_key, region_name, region_name_en = 0, "", "", ""
            counts["g20_0"] += 1

        hi = host_indices.get(a2, [])
        out_features.append({
            "type": "Feature",
            "id": f.get("id") if f.get("id") is not None else n + 1,
            "properties": {
                "name": name,
                "name_zh": name_zh,
                "a2": a2,
                "center": p0.get("center"),
                "g20": g20,
                "regionKey": region_key,
                "regionName": region_name,
                "regionNameEn": region_name_en,
                "hostCount": len(hi),
                "hostYears": " ".join(str(SUMMITS[i]["year"]) for i in hi),
                "hostIds": " ".join(SUMMITS[i]["id"] for i in hi),
            },
            "geometry": f["geometry"],
        })

    out_geo = {"type": "FeatureCollection", "features": out_features}
    (OUT / "countries.geojson").write_text(
        json.dumps(out_geo, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )

    # 成员列表：19 国 + 欧盟 + 非盟
    members = []
    for iso2, (rk, view, zoom) in COUNTRY_MEMBERS.items():
        reg = REGION_BY_ID[rk]
        host_idx = host_indices.get(iso2, [])
        info = MEMBER_INFO.get(iso2, {})
        c = view
        nm_zh = next((f["properties"]["name_zh"] for f in out_features if f["properties"]["a2"] == iso2 and f["properties"]["g20"] == 1), iso2)
        members.append({
            "id": iso2,
            "iso2": iso2,
            "name": nm_zh,
            "nameEn": MEMBER_NAMES_EN.get(iso2, iso2),
            "group": rk,
            "groupName": reg["name"],
            "groupNameEn": reg["nameEn"],
            "color": reg["color"],
            "since": 1999,
            "center": c,
            "zoom": zoom,
            "hosted": host_idx,
            "noteZh": info.get("noteZh", ""),
            "noteEn": info.get("noteEn", ""),
        })
    members.append({
        "id": "EU",
        "iso2": "",
        "name": "欧盟",
        "nameEn": "European Union",
        "group": "euorg",
        "groupName": "跨区域组织",
        "groupNameEn": "Regional organisation",
        "color": EU_ORG_COLOR,
        "since": 1999,
        "center": [10.0, 51.0],
        "zoom": 3.0,
        "hosted": [],
        "noteZh": MEMBER_INFO["EU"]["noteZh"],
        "noteEn": MEMBER_INFO["EU"]["noteEn"],
    })
    aux = MEMBER_INFO["AU-ORG"]
    members.append({
        "id": "AU-ORG",
        "iso2": "",
        "name": aux["name"],
        "nameEn": aux["nameEn"],
        "group": aux["group"],
        "groupName": aux["groupName"],
        "groupNameEn": aux["groupNameEn"],
        "color": aux["color"],
        "since": aux["since"],
        "center": aux["center"],
        "zoom": aux["zoom"],
        "hosted": aux["hosted"],
        "noteZh": aux["noteZh"],
        "noteEn": aux["noteEn"],
    })
    # 按区域顺序（图例顺序），组织放最后
    order = {r["id"]: i for i, r in enumerate(REGIONS)}
    members.sort(key=lambda m: (99 if m["group"].endswith("org") else order.get(m["group"], 98), m["group"], m["name"]))

    data = {
        "meta": {
            "slug": "g20-summits",
            "title": "G20 峰会全球地图",
            "asOf": "2026-12-19",
            "heldCount": sum(1 for s in SUMMITS if s.get("status") != "upcoming"),
            "scheduledCount": len(SUMMITS),
            "memberCountries": 19,
            "memberOrganisations": 2,
            "nextPresidencies": [
                {"year": 2027, "country": "英国", "countryEn": "United Kingdom", "city": "曼彻斯特", "cityEn": "Manchester", "status": "confirmed"},
                {"year": 2028, "country": "韩国", "countryEn": "South Korea", "city": "", "cityEn": "", "status": "confirmed-host"},
                {"year": 2029, "country": "墨西哥", "countryEn": "Mexico", "city": "", "cityEn": "", "status": "confirmed-host"},
                {"year": 2030, "country": "沙特阿拉伯", "countryEn": "Saudi Arabia", "city": "", "cityEn": "", "status": "confirmed-host"},
            ],
            "sources": [
                "G20 官方官网 g20.org（2026 美国主席国）",
                "G20 Information Centre, University of Toronto（g20.utoronto.ca）",
                "中国外交部《二十国集团》条目与新华社历届峰会报道",
                "英国政府 / 曼彻斯特市议会 2027 峰会公告",
            ],
        },
        "regions": REGIONS,
        "orgColors": {"euorg": EU_ORG_COLOR, "auorg": AU_ORG_COLOR},
        "members": members,
        "summits": [
            {
                **s,
                "status": s.get("status", "held"),
                "online": bool(s.get("online", False)),
                "index": i,
            }
            for i, s in enumerate(SUMMITS)
        ],
    }
    (OUT / "summits.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8"
    )

    # 30° 经纬网
    grat = []
    for lon in range(-180, 181, 30):
        grat.append({"type": "Feature", "properties": {"kind": "lon"}, "geometry": {"type": "LineString", "coordinates": [[lon, lat] for lat in range(-85, 86, 5)]}})
    for lat in range(-60, 81, 30):
        grat.append({"type": "Feature", "properties": {"kind": "lat"}, "geometry": {"type": "LineString", "coordinates": [[lon, lat] for lon in range(-180, 181, 5)]}})
    (OUT / "graticule.geojson").write_text(
        json.dumps({"type": "FeatureCollection", "features": grat}, separators=(",", ":")), encoding="utf-8"
    )

    print(f"countries.geojson: {len(out_features)} features -> {counts}")
    print("  EU27 matched:", len(matched_eu), "missing:", sorted(eu_codes - matched_eu))
    print("  AU54 matched:", len(matched_au), "missing:", sorted(au_codes - matched_au))
    print(f"summits.json: {len(SUMMITS)} summits, {len(members)} members")
    print("host countries:", {k: [SUMMITS[i]['year'] for i in v] for k, v in sorted(host_indices.items())})
    for fn in ["countries.geojson", "summits.json", "graticule.geojson"]:
        print(f"  {fn}: {(OUT / fn).stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    build()
