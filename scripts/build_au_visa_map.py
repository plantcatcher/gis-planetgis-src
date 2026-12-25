#!/usr/bin/env python3
"""构建「澳大利亚护照全球通行版图：免签、电子授权与落地签」数据资产。

输出：
  public/maps/au-visa-free/data/countries.geojson —— 176 面全球国界（注入澳大利亚护照签证属性）
  public/maps/au-visa-free/data/markers.geojson   —— 32 个微型国家/岛国示意点
  public/maps/au-visa-free/data/visa.json         —— 分类图例、停留天数分级、统计与 208 条逐国记录
  public/maps/au-visa-free/cover.svg              —— 960×540 矢量封面

数据口径（截至 2026-12-25）：
  Wikipedia《Visa requirements for Australian citizens》（2026 年普通护照旅游口径，
  含未承认国家、属地与自治领地、澳政府旅行建议与特殊限制）、
  allaboutvisas.com（2026-12-22 核验的 198 目的地逐国分类与 2025—2026 政策变动）、
  world-visas.com（2026-06-14 Passport Index 开放数据 + 官方清单核验）、
  Henley Passport Index 2026（澳大利亚第 7 位，182 个免签/落地签目的地）、
  Atlys Passport Index 2026 与澳大利亚内政部入境公告交叉核验。

合规：底图复用站内统一 Natural Earth 110m 国界（台湾按一个中国原则并入中国面），
      中国香港、中国澳门、中国台湾统一表述为中国不同地区，不加载任何第三方瓦片。
"""

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE_DIR = ROOT / "public/maps/china-visa-free"
OUT_DIR = ROOT / "public/maps/au-visa-free/data"

CATS = [
    {"key": "free", "label": "免签入境", "short": "免签", "color": "#10b981",
     "desc": "持澳大利亚普通护照即可短期入境，无需行前电子授权；具体停留期以口岸核准为准。"},
    {"key": "eta", "label": "免签 + 电子授权", "short": "免签·ETA", "color": "#38bdf8",
     "desc": "免办签证但须行前取得电子旅行授权，如英国 UK ETA、美国 ESTA、加拿大 eTA、韩国 K-ETA、以色列 ETA-IL、肯尼亚 eTA、塞舌尔 EBS 等。"},
    {"key": "voa", "label": "落地签", "short": "落地签", "color": "#f59e0b",
     "desc": "抵达指定口岸现场办理，需备照片、现金或电子支付、返程机票，部分口岸需提前在线填表。"},
    {"key": "evisa", "label": "电子签", "short": "电子签", "color": "#fb7185",
     "desc": "须行前在线申请电子签证或电子落地签，仍属签证，不能与「持照即入」的免签混为一谈。"},
    {"key": "required", "label": "需提前办签", "short": "需办签", "color": "#64748b",
     "desc": "须在出发前向目的地使领馆或指定签证中心申请相应类别签证。"},
    {"key": "na", "label": "不适用", "short": "不适用", "color": "#334155",
     "desc": "澳大利亚本国、无常住居民或常规旅游口岸的南极属地、争议地区，以及需特别许可的限制地区。"},
]

DAY_BANDS = [
    {"key": "d365", "label": "≥180 天（含无限期）", "short": "≥180 天", "color": "#0f766e", "min": 180,
     "desc": "新西兰依《跨塔斯曼旅行安排》抵达即获居民签证、可无限期生活工作学习；另有格鲁吉亚 1 年、加拿大与英国 6 个月、墨西哥与加勒比多国 180 天档。"},
    {"key": "d90", "label": "90—179 天", "short": "90—179 天", "color": "#14b8a6", "min": 90,
     "desc": "申根区 90/180、日本 90 天、斐济与瓦努阿图 120 天、毛里求斯 120 天，以及多国 90 天落地签。"},
    {"key": "d30", "label": "30—89 天", "short": "30—89 天", "color": "#5eead4", "min": 30,
     "desc": "中国 30 天免签、泰国 30 天、圣卢西亚 42 天、中国澳门 30 天，以及印尼与尼泊尔落地签 30 天等。"},
    {"key": "d1", "label": "1—29 天", "short": "1—29 天", "color": "#fde047", "min": 1,
     "desc": "莱索托免签 14 天、巴林落地签 14 天等短停目的地。"},
    {"key": "d0", "label": "无免签 / 不适用", "short": "无免签", "color": "#334155", "min": -1,
     "desc": "需提前办签、不适用对象，以及官方未注明固定停留天数的少数免签目的地。"},
]

SOURCES = [
    "Wikipedia《Visa requirements for Australian citizens》（2026 年澳大利亚普通护照旅游目的口径，含未承认国家、属地、旅行建议与特殊限制）",
    "allaboutvisas.com（核验至 2026-12-22）：198 个目的地中 110 免签、9 ETA、36 落地签、30 电子签、13 需办签，155 个无需行前办理贴纸或电子签证；同表列出 2025—2026 政策变动",
    "world-visas.com（2026-06-14 Passport Index 开放数据 + 官方清单核验）：111 免签 + 42 落地签 + 7 ETA = 160 无需行前办签，23 电子签 + 15 需办签",
    "Henley Passport Index 2026：澳大利亚列第 7 位，182 个免签或落地签目的地；Atlys Passport Index 2026 列第 8 位、流动性分数 169",
    "2025—2026 年政策变动：巴西自 2025-04-10 起对澳大利亚公民要求电子签；智利自 2025-09-17 起免签 90 天；吉尔吉斯斯坦自 2025-12-31 起缩短为 30 天；土耳其自 2026-04-17 起免签 90 天；斯里兰卡自 2026-05-25 起改 ETA；加纳自 2026-05-25 起改电子签；所罗门群岛自 2026-09-07 起改电子签；泰国自 2026-09-15 起由 60 天缩至 30 天",
    "签证与入境政策随时调整，本图仅作地理科普与出行初筛；出行前请务必以目的地移民机关、使领馆及澳大利亚外交贸易部（DFAT）最新公告为准",
]

DISCLAIMER = (
    "按一个中国原则，中国台湾并入中国面；中国香港、中国澳门、中国台湾均为中国不同地区，"
    "本图在各地区入境口径中分别列明停留天数，不涉及主权表述。"
    "底图不加载任何第三方瓦片，微型国家与岛国以示意点呈现。"
    "新西兰依据《跨塔斯曼旅行安排》给予澳大利亚公民抵达即获居民签证、可无限期生活工作学习的特殊待遇，"
    "本图单列标注；澳大利亚政府另对朝鲜、叙利亚、马里、阿富汗等发布「勿前往」建议，"
    "已在详情卡标签中标注；签证与入境政策随时调整，出行前请以目的地官方及 DFAT 最新公告为准。"
)

# 逐国澳大利亚普通护照签证要求（旅游目的，短期停留）
# 格式：name|cat|stayDays|stay|note|badges(逗号分隔)
# 停留天数口径：免签与电子授权按最长短期停留；落地签/电子签按常见签发停留期；需办签与不适用记 0。
RAW_ROWS = """
Timor-Leste|voa|30|30 天|帝力国际机场或帝力海港办理落地签，旅游 30 美元；并非所有入境点可办|
China|free|30|30 天|2024-07-01 至 2028-12-31 免签 30 天；另有 240 小时过境免签、海南 30 天免签、邮轮团体 15 天免签及深圳/珠海/厦门口岸签。中国香港免签 90 天、中国澳门免签 30 天、中国台湾地区免签 90 天，均为中国不同地区的入境口径|240h 过境免签,海南 30 天免签,港澳台分别 90/30/90 天
Uzbekistan|free|30|30 天|免签 30 天|
Yemen|required|0|需提前办签|须提前办妥也门签证；澳大利亚政府因内战与安全风险建议公民勿前往|澳政府勿前往
Armenia|free|180|180 天|免签 180 天|
Israel|eta|90|90 天（ETA-IL）|须行前在线取得 ETA-IL，停留 90 天；公开呼吁抵制以色列者、过去 21 天曾赴刚果（金）/南苏丹/乌干达者可能被拒入境|需行前 ETA-IL
Iraq|evisa|30|30 天|须行前在线申请电子签；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
Iran|evisa|30|30 天|至少提前 2 天在伊朗外交部电子签网站申请并携提交通知到机场签证柜台换落地签；护照含以色列签证或印章者拒入；澳政府建议勿前往|以色列印章拒入,澳政府勿前往,口径分歧
N. Cyprus|free|90|3 个月|按塞浦路斯岛内入境口径处理，实际口岸以当地规定为准|按塞浦路斯口径
Qatar|free|30|30 天|免签 30 天（部分资料列落地签口径）；须持返程机票|口径分歧
India|evisa|30|30 天（e-Visa）|须行前申请 e-Tourist Visa，限 32 个指定机场与 5 个指定海港入境，每历年最多 2 次；巴基斯坦裔或有相关血统者不可申请电子签|仅限指定口岸
Indonesia|voa|30|30 天（可延 30 天）|可提前在线办 e-VOA 或指定口岸落地签，可延一次至 60 天|
Syria|evisa|30|30 天|须行前在线申请电子签；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
Kyrgyzstan|free|30|30 天|自 2025-12-31 起由免签 60 天缩至任意 60 天内 30 天；另可办 90 天电子签|2025 年政策收紧
Kazakhstan|free|30|30 天|免签 30 天；拜科努尔与普里奥泽尔斯克需另办特别许可|
Turkmenistan|required|0|需提前办签|须经土库曼斯坦国家移民局预先核准邀请函方可入境|
Turkey|free|90|90 天|自 2026-04-17 起由落地签改为免签 90 天|2026 年新变化
Tajikistan|free|30|30 天|免签 30 天；另可办 60 天电子签；戈尔诺-巴达赫尚地区需另办许可证|
Cyprus|free|90|90 天|任意 180 天内免签 90 天|
Bangladesh|voa|30|30 天|并非所有入境口岸可办落地签，须备返程机票与住宿证明|仅限指定口岸
Nepal|voa|90|90 天（可延至 150 天）|特里布万国际机场及指定陆路口岸落地签或在线预填，可办 15/30/90 天，每历年最多延至 150 天|
Palestine|free|0|免签（按以色列口岸口径）|按以色列与巴勒斯坦当局通行许可口径，须经以色列口岸；澳大利亚政府建议勿前往加沙和约旦河西岸（不含耶路撒冷）|澳政府勿前往,口径分歧
Pakistan|evisa|90|3 个月|须行前在线申请电子签|
Bahrain|voa|14|14 天（落地签 / 电子签）|机场落地签或电子签 14 天（部分资料列 30 天）|口径分歧,示意点
Brunei|voa|30|30 天|落地签 30 天；部分资料列电子签或免签口径|口径分歧
Sri Lanka|eta|30|30 天|自 2026-05-25 起由落地签改为在线取得 ETA，停留 30 天|2026 年新变化,需行前 ETA
Singapore|free|90|90 天|免签 90 天；抵境前须在线提交 SG Arrival Card|示意点,抵达前申报
Japan|free|90|90 天|免签 90 天；须持有效护照与续程机票|
North Korea|required|0|需提前办签|旅游目的须持朝鲜旅行公司签发的旅行授权，独立旅行者须全程配导游；澳大利亚政府因安全与任意拘留风险建议勿前往|澳政府勿前往,特殊访问制度
Cambodia|voa|30|30 天|可在线办电子签或指定口岸落地签，停留 30 天|
Georgia|free|365|1 年|免签停留 1 整年，是澳大利亚护照最长普通免签期之一|最长免签 1 年
Saudi Arabia|voa|90|90 天|落地签或电子签 90 天；非穆斯林禁止进入麦加及圣地；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
Thailand|free|30|30 天|自 2026-09-15 起由 60 天单方免签缩至 30 天；非乘飞机入境每年最多 2 次；入境前须提交 TDAC 电子入境卡|2026 年政策收紧,TDAC 电子入境卡
Kuwait|voa|90|3 个月|落地签或电子签，单次最长 3 个月|
Jordan|voa|30|30 天|多数国际口岸与陆路边境落地签或电子签 30 天，总费用 40 约旦第纳尔；艾伦比桥不适用|
Myanmar|evisa|28|28 天|须行前在线申请电子签；澳大利亚政府因持续内乱和武装冲突建议勿前往|澳政府勿前往
Laos|voa|30|30 天|琅勃拉邦、巴色、万象国际机场及指定陆路口岸落地签或电子签 30 天|
Philippines|free|30|30 天|免签 30 天；行前须在线填 eTravel 电子申报|eTravel 申报
Mongolia|free|30|30 天|2023-01 至 2026-12 单方面免签 30 天（覆盖 34 国名单）|限时免签至 2026-12
Vietnam|evisa|90|90 天|须行前在线申请 90 天电子签；富国岛直飞另享 30 天免签|富国岛 30 天免签
Azerbaijan|evisa|30|30 天|须行前在线申请 30 天电子签；亚美尼亚血统或曾赴纳卡地区者可能被拒入境|
Afghanistan|evisa|30|30 天|须行前在线申请电子签并抵达喀布尔国际机场；部分资料列需提前办签；澳大利亚政府建议勿前往|澳政府勿前往,口径分歧
Oman|free|14|14 天（另可办 30 天电子签）|免签 14 天，另可在线办 30 天电子签；从也门跨境可能需事先批准|口径分歧
United Arab Emirates|free|30|30 天|免签 30 天（部分资料列 90 天口径）；须持有效护照与返程机票|口径分歧
South Korea|eta|90|90 天（K-ETA）|免办签证但须行前在线获批 K-ETA，批准之日起有效期 3 年、每次停留 90 天|需行前 K-ETA
Maldives|voa|30|30 天|所有国际口岸免费落地签 30 天；前往非度假村岛屿须获马方批准|示意点
Malaysia|free|90|3 个月|免签 3 个月；须在抵境前 3 天内提交 MDAC 数字抵达卡|MDAC 抵达卡
Lebanon|voa|30|1 个月|护照无以色列签证或印章、持电话号码与黎巴嫩地址及返程机票可获免费落地签 30 天，可延 2 个月；澳政府建议勿前往|以色列印章限制,澳政府勿前往
Bhutan|evisa|90|90 天|须行前在线申请电子签并缴可持续发展费（2027-08-31 前以美元支付约 100 美元/人/晚，否则 200 美元）；多数地区须配导游|

Antarctica|na|0|不适用|无主权国家签证机关，南极考察与旅游须经出发国及南极条约体系相关许可|特别许可
eSwatini|free|30|30 天|免签 30 天|
Chile|free|90|90 天|自 2025-09-17 起澳大利亚公民停留不超过 90 天不再需要签证|2025 年新变化
Greenland|free|90|3 个月|格陵兰不属申根区，对澳大利亚公民免签；建议行前向丹麦及格陵兰当局确认|非申根区
Fr. S. Antarctic Lands|na|0|不适用|法属南部与南极领地，无常住居民与常规旅游签证口岸，须特别许可|特别许可

Northern Mariana Islands|free|45|45 天|按美国属地免签口径，停留 45 天；须符合美国免签计划相关条件|美国属地,示意点
Tuvalu|voa|30|30 天|富纳富提国际机场落地签 30 天|示意点
Kiribati|free|90|90 天|任意 12 个月内免签 90 天|示意点
Micronesia|free|30|30 天|免签 30 天|示意点
Papua New Guinea|evisa|30|30 天|须行前在线申请电子签；部分资料列电子旅行授权口径|口径分歧
Palau|voa|30|30 天|免费落地签 30 天，须持返程机票|示意点
Cook Islands|free|90|90 天|免签 90 天；须填报入境卡|示意点,新西兰联系国
Solomon Is.|evisa|90|3 个月|自 2026-09-07 起由落地签改为在线申请电子签，停留 3 个月|2026 年新变化
Fiji|free|120|4 个月|免签 4 个月（120 天）；须持返程机票|
New Caledonia|free|90|3 个月|随法国海外属地口径免签 3 个月|
New Zealand|free|999|无限期（抵达即获居民签证）|依《跨塔斯曼旅行安排》，澳大利亚公民抵新可获新西兰居民签证，可无限期生活、工作与学习，须满足品格要求；无需 NZeTA 与游客税，可走 eGate|跨塔斯曼安排,无限期居留,最长停留
Tonga|voa|31|31 天|富阿阿莫图国际机场落地签，停留 31 天|示意点
French Polynesia|free|90|90 天/任意 180 天|随法国海外属地口径免签 90 天/任意 180 天|示意点
Australia|na|0|护照签发国|澳大利亚护照签发国，澳大利亚公民出入境不受签证要求约束|护照签发国
Nauru|required|0|需提前办签|须提前办妥瑙鲁签证；澳大利亚公民免交犯罪记录与健康适任证明，新申请按每日 50 澳元缴费|示意点
Vanuatu|free|120|120 天|免签 120 天；须持返程机票|
Niue|free|30|30 天|免签 30 天|示意点
Samoa|voa|90|90 天|法莱奥洛国际机场抵达时签发入境许可 90 天|示意点

Denmark|free|90|90 天|申根区任意 180 天内 90 天（另有双边协定额外 2 个月口径）|
Ukraine|free|90|90 天|免签 90 天/任意 180 天|
Russia|required|0|需提前办签|须行前办妥签证；另可在线申请 30 天旅游电子签，最迟须在入境前 4 天提交；澳政府因安全与任意拘留风险建议勿前往|澳政府勿前往,可办 30 天电子签
Bulgaria|free|90|90 天|申根区任意 180 天内 90 天|
Croatia|free|90|90 天|申根区任意 180 天内 90 天|
Iceland|free|90|90 天|申根区任意 180 天内 90 天|
Liechtenstein|free|90|90 天|申根区任意 180 天内 90 天|示意点
Hungary|free|90|90 天|申根区任意 180 天内 90 天|
Macedonia|free|90|90 天|免签 90 天/任意 180 天|
Luxembourg|free|90|90 天|申根区任意 180 天内 90 天|
San Marino|free|90|90 天|按意大利申根区口径，任意 180 天内 90 天|示意点
Serbia|free|90|90 天|免签 90 天/任意 180 天|
Austria|free|90|90 天|申根区任意 180 天内 90 天|
Andorra|free|90|90 天|免签 90 天；无机场，须经法国或西班牙入境|示意点
Greece|free|90|90 天|申根区任意 180 天内 90 天|
Germany|free|90|90 天|申根区任意 180 天内 90 天|
Italy|free|90|90 天|申根区任意 180 天内 90 天|
Latvia|free|90|90 天|申根区任意 180 天内 90 天|
Norway|free|90|90 天|申根区任意 180 天内 90 天|
Czechia|free|90|90 天|申根区任意 180 天内 90 天|
Moldova|free|90|90 天|免签 90 天/任意 180 天|
Monaco|free|90|90 天|随法国申根区口径，任意 180 天内 90 天|示意点
Slovakia|free|90|90 天|申根区任意 180 天内 90 天|
Slovenia|free|90|90 天|申根区任意 180 天内 90 天|
Vatican|free|90|90 天|随意大利申根区口径，任意 180 天内 90 天|示意点
Belgium|free|90|90 天|申根区任意 180 天内 90 天；另有双边协定允许额外 2 个月|
France|free|90|90 天|申根区任意 180 天内 90 天|
Poland|free|90|90 天|申根区任意 180 天内 90 天|
Bosnia and Herz.|free|90|90 天|任意 6 个月内免签 90 天|
Ireland|free|90|3 个月|免签 3 个月；不属申根区，停留期单独计算|
Estonia|free|90|90 天|申根区任意 180 天内 90 天|
Sweden|free|90|90 天|申根区任意 180 天内 90 天|
Switzerland|free|90|90 天|申根区任意 180 天内 90 天|
Belarus|free|30|30 天|免签 30 天须经明斯克国际机场出入境且不得往返俄罗斯；另可办 30 天电子签经所有口岸入境；澳政府建议勿前往|澳政府勿前往,限指定口岸
Kosovo|free|90|90 天|免签 90 天|
Lithuania|free|90|90 天|申根区任意 180 天内 90 天|
Romania|free|90|90 天|申根区任意 180 天内 90 天|
Finland|free|90|90 天|申根区任意 180 天内 90 天|
United Kingdom|eta|180|6 个月（UK ETA）|免办签证但须行前在线获批 UK ETA，可多次入境、每次最长 6 个月|需行前 UK ETA
Netherlands|free|90|90 天|申根区任意 180 天内 90 天|
Portugal|free|90|90 天|申根区任意 180 天内 90 天|
Spain|free|90|90 天|申根区任意 180 天内 90 天|
Albania|free|90|90 天|免签 90 天|
Malta|free|90|90 天|申根区任意 180 天内 90 天|示意点
Montenegro|free|90|90 天|免签 90 天/任意 180 天|

Uruguay|free|90|90 天|免签 90 天|
Belize|free|0|免签（未注明天数）|免签入境，官方表格未注明固定天数，以口岸核准为准；陆路入境须接受车辆消毒并缴费|
Canada|eta|180|6 个月（eTA）|乘飞机抵达须行前在线获批 eTA；陆路、铁路或海路（含邮轮）抵达不需要 eTA|需行前 eTA,空路限定
Guatemala|free|90|90 天|免签 90 天，属中美洲四国自由通行区（CA-4）|
Ecuador|free|90|90 天|免签 90 天|
Cuba|evisa|90|90 天|须购买旅游卡（eVisa）入境，单次 30 天可延至 90 天；澳大利亚政府因暴力犯罪威胁建议高度谨慎|
Colombia|free|90|90 天|免签 90 天，1 年内可延至 180 天|
Costa Rica|free|90|90 天|免签 90 天（部分资料列 180 天）|口径分歧
Saint Lucia|free|42|42 天|免签 42 天|示意点
Saint Kitts and Nevis|eta|90|3 个月|须行前在线取得电子旅行授权 ETA，停留 3 个月|需行前 ETA,示意点
Guyana|free|90|90 天|免签 90 天|
Mexico|free|180|180 天|免签 180 天；须持有效护照与续程机票|
Dominica|free|180|6 个月|免签 6 个月（约 180 天）；对资金证明与返程机票审查较严|示意点
Dominican Rep.|free|90|90 天|免签 90 天；须在线填 E-Ticket 电子入境卡|E-Ticket 电子入境卡
Venezuela|free|90|90 天|免签 90 天；玛格丽塔岛入境须采集指纹|
Antigua and Barbuda|free|30|1 个月|免签 1 个月（部分资料列 180 天）|口径分歧,示意点
Nicaragua|free|90|90 天|免签 90 天|
Bahamas|free|90|3 个月|免签 3 个月|
Barbados|free|180|6 个月|免签 6 个月|示意点
Paraguay|free|90|90 天|免签 90 天|
Panama|free|90|90 天|免签 90 天|
Brazil|evisa|90|90 天|自 2025-04-10 起澳大利亚公民须办签，可在线申请电子签，停留 90 天|2025 年新变化
Grenada|free|90|3 个月|免签 3 个月|示意点
Puerto Rico|eta|90|90 天（ESTA）|按美国免签计划，须行前在线获批 ESTA，停留 90 天；属美国属地|美国属地,需行前 ESTA
Honduras|free|90|3 个月|免签 3 个月，属中美洲四国自由通行区（CA-4）|
Haiti|free|90|3 个月|免签 3 个月；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
Jamaica|free|30|30 天|免签 30 天；离境时由航空公司代收离境税|
Trinidad and Tobago|voa|90|90 天|落地签或电子签 90 天（部分资料列免签）|口径分歧
Bolivia|free|90|90 天|免签 90 天|
Falkland Is.|free|30|1 个月|按英国海外领地口径，抵达时通常盖章发访客许可，最长 1 个月|英国海外领地
Peru|free|90|90 天|免签 90 天|
United States of America|eta|90|90 天（ESTA）|免办签证但须行前在线获批 ESTA（21 美元），有效期 2 年、每次停留 90 天|需行前 ESTA
Suriname|free|90|90 天|免签 90 天，但抵达前须在线支付 50 美元/50 欧元入境费；另提供多次入境电子签|需行前在线缴费,口径分歧
El Salvador|free|180|6 个月|免签 6 个月，属中美洲四国自由通行区（CA-4）|
Argentina|free|90|90 天|免签 90 天|

Central African Rep.|required|0|需提前办签|须提前 2 周申请邀请函并办妥签证；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
Uganda|evisa|0|需提前办电子签|须行前在线申请电子签；须持黄热病疫苗接种证明|
Chad|evisa|0|需提前办电子签|须行前在线申请电子签；澳大利亚政府因恐怖主义、绑架与内乱风险建议勿前往|澳政府勿前往
Cape Verde|voa|30|30 天|指定口岸落地签 30 天；并非所有入境口岸可办|仅限指定口岸,示意点
Gambia|free|90|90 天|免签 90 天；来自黄热病高风险国家须持疫苗接种证明|
Guinea|evisa|90|90 天|须行前在线申请电子签，并持黄热病疫苗证明|
Guinea-Bissau|voa|90|90 天|机场落地签 90 天；须持黄热病疫苗证明|
Congo|required|0|需提前办签|签证与邀请函仅通过旅行社批准办理，须持黄热病疫苗证明|
Dem. Rep. Congo|evisa|7|7 天|须行前在线申请 7 天电子签；持内政与安全部邀请函可在恩吉利机场落地签；澳政府建议勿前往|澳政府勿前往
Libya|evisa|0|需提前办电子签|须在线申请电子签且须有担保人或旅行社；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
Liberia|evisa|90|3 个月|e-VOA 电子落地签，目前仅在蒙罗维亚罗伯茨国际机场抵达时可办，停留 3 个月|仅限指定口岸
Ghana|evisa|0|需提前办电子签|自 2026-05-25 起由需提前办签改为在线电子签；停留超 60 天须在加纳移民局延期|2026 年新变化
Gabon|evisa|90|90 天|须行前在线申请电子签，须经利伯维尔国际机场抵达，停留 90 天|
S. Sudan|evisa|90|30 / 90 / 180 天|须在线申请电子签（30 天单次 100 美元、90 天多次 200 美元、180 天多次 350 美元），旅行时须出示打印授权；澳政府建议勿前往|澳政府勿前往
South Africa|free|90|90 天|免签 90 天；须持返程机票，护照至少留 2 页空白签证页|
Botswana|free|90|90 天|任意 1 年内免签 90 天|
Rwanda|free|30|30 天|免签 30 天；亦可凭肯尼亚或乌干达签发的东非旅游签入境|
Eritrea|required|0|需提前办签|澳大利亚公民旅游签自抵达起签发 1 个月；离境首都须另办旅行许可|
Djibouti|evisa|90|90 天|须在线申请电子签 90 天（部分资料列落地签口径）|口径分歧
Cameroon|evisa|0|需提前办电子签|须行前在线申请电子签；抵达后搭乘国内航班须缴签证税|
Sao Tome and Principe|evisa|0|需提前办电子签|须行前在线申请电子签（部分资料列免签或落地签口径）|口径分歧,示意点
Tanzania|voa|90|90 天|指定口岸落地签或电子签 90 天|
Egypt|voa|30|30 天|指定口岸落地签（旅游单次 30 美元）或在线电子签 30 天；西奈半岛部分度假机场 15 天免签|
Ethiopia|voa|90|30 / 90 天|落地签仅限亚的斯亚贝巴博莱国际机场，电子签亦须经该机场抵达|
Senegal|voa|90|90 天|落地签 90 天；须持黄热病疫苗证明|
Sierra Leone|voa|30|30 天 / 3 个月|机场落地签 30 天或在线电子签 3 个月；须持黄热病疫苗证明|口径分歧
Seychelles|eta|90|3 个月|须行前最多 30 天在线申请电子边境系统 EBS（10 欧元，上传住宿确认，仅单次行程有效）；部分资料列免签口径|需行前 EBS,示意点,口径分歧
Togo|evisa|0|需提前办电子签|须在线申请电子签；须持黄热病疫苗证明|
Angola|free|30|30 天|免签 30 天，每历年旅游累计不超过 90 天；须持返程机票、酒店确认与疫苗接种证明|
Nigeria|evisa|30|30 天|须在线申请电子签；须持黄热病疫苗证明|
Niger|required|0|需提前办签|须提前办妥签证；如持内政部邀请函可在尼亚美机场落地签；澳政府建议勿前往|澳政府勿前往
Burkina Faso|evisa|0|需提前办电子签|须在线申请电子签；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
Burundi|voa|30|1 个月|布琼布拉国际机场及陆路口岸落地签或在线电子签 1 个月|
Morocco|free|90|3 个月|免签 3 个月|
Mauritania|evisa|30|30 天|须在线申请电子签，可在努瓦克肖特国际机场获签，停留 30 天（部分资料列落地签）|口径分歧
Mauritius|free|120|120 天|免签 120 天；须持返程机票与住宿证明|示意点
Réunion|free|90|3 个月|法属海外省口径，免签 3 个月|示意点,法属海外省
Zimbabwe|voa|90|90 天|落地签或电子签 90 天，单次 30 美元|
Comoros|voa|45|45 天|莫罗尼机场落地签 45 天，可续签|示意点
Côte d'Ivoire|evisa|90|3 个月|须行前在线申请电子签，经阿比让费利克斯·乌弗埃-博瓦尼机场抵达；须持黄热病疫苗证明|仅限指定口岸
Tunisia|free|90|90 天|免签 90 天（3 个月）|
Somalia|evisa|30|30 天|须在线申请电子签，停留 30 天；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
Somaliland|voa|30|30 天|未承认地区，抵达时支付 30 美元获 30 天签证；按当地口岸口径单列|未承认地区,口径分歧
Namibia|voa|90|3 个月|指定口岸落地签或在线电子签，每历年最多 90 天|
Kenya|eta|90|90 天|须行前至少 3 天在线申请 eTA（32.50 美元），需酒店预订证明；来自疫区须持黄热病疫苗证明；亦可凭卢旺达或乌干达东非旅游签入境|需行前 eTA
Sudan|required|0|需提前办签|须提前办妥签证；如持苏丹注册邀请函并经外交部预批准可落地签；离喀土穆 25 公里须办旅行许可；澳政府建议勿前往|澳政府勿前往
Mozambique|voa|30|30 天|落地签或电子签 30 天，入境须缴费 190 美元（部分资料列 30 天免签）|口径分歧
Lesotho|free|14|14 天|免签 14 天|
W. Sahara|na|0|不适用|争议地区，签证制度未明确，按站内合规底图口径处理|争议地区
Benin|evisa|30|30 天|须在线申请电子签（30 天单次 50 欧元、多次 75 欧元、90 天多次 100 欧元）；须持黄热病疫苗证明|
Zambia|free|90|90 天|任意 12 个月内免签 90 天|
Eq. Guinea|evisa|30|30 天|须行前在线申请电子签；须持黄热病疫苗证明|
Algeria|required|0|需提前办签|须行前办妥签证并提供住宿证明；护照含以色列签证或印章可能被拒；参加获批准旅行社组织的南部旅游可获最长 30 天落地签|以色列印章拒入
Malawi|voa|30|30 天|指定口岸落地签或在线电子签 30 天|
Madagascar|voa|90|90 天|落地签或电子签 90 天，61—90 天档费用 59 美元|
Mali|required|0|需提前办签|旅游签处理通常 3—15 个工作日；澳大利亚政府因安全顾虑建议勿前往|澳政府勿前往
"""


def band_of(days: int) -> str:
    for b in DAY_BANDS:
        if days >= b["min"]:
            return b["key"]
    return "d0"


def parse_rows():
    rows = {}
    for line in RAW_ROWS.strip().splitlines():
        line = line.strip()
        if not line:
            continue
        parts = line.split("|")
        if len(parts) != 6:
            raise ValueError(f"字段数不对：{line}")
        name, cat, days, stay, note, badges = parts
        if cat not in {c["key"] for c in CATS}:
            raise ValueError(f"未知类别 {cat}: {name}")
        rows[name] = {
            "cat": cat,
            "days": int(days),
            "stay": stay,
            "note": note,
            "badges": [b for b in badges.split(",") if b],
        }
    return rows


def build_cover(base, records, cat_color):
    """生成 960×540 矢量封面，直接用签证政策六色填色。"""
    color_of = {r["name"]: cat_color[r["cat"]] for r in records}

    def proj(lon, lat):
        return round(30 + (lon + 180) / 360 * 900, 1), round(92 + (83 - lat) / 143 * 365, 1)

    paths = []
    for f in base["features"]:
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
            col = color_of.get(f["properties"]["name"], "#475569")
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
    # 标出澳大利亚护照签发国位置
    au = next((r for r in records if r["name"] == "Australia"), None)
    au_mark = ""
    if au:
        ux, uy = proj(au["lng"], au["lat"])
        au_mark = (
            f'<circle cx="{ux}" cy="{uy}" r="7" fill="none" stroke="#f8fafc" stroke-width="1.4"/>'
            f'<circle cx="{ux}" cy="{uy}" r="2.6" fill="#f8fafc"/>'
        )

    legend = []
    lx = 32
    for c in CATS[:5]:
        legend.append(
            f'<rect x="{lx}" y="497" width="10" height="10" rx="2" fill="{c["color"]}"/>'
            f'<text x="{lx + 15}" y="506" fill="#d4e0ec" font-size="11">{c["label"]}</text>'
        )
        lx += 32 + len(c["label"]) * 12

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d2a42"/><stop offset="0.6" stop-color="#071627"/><stop offset="1" stop-color="#040d18"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#10b981" stop-opacity="0.15"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></radialGradient>
</defs>
<rect width="960" height="540" fill="url(#bg)"/>
<circle cx="700" cy="220" r="340" fill="url(#glow)"/>
<text x="32" y="38" fill="#34d399" font-family="monospace" font-size="11" letter-spacing="3">PLANETGIS · VISA GEOGRAPHY</text>
<text x="32" y="72" fill="#f3f7fb" font-family="sans-serif" font-size="28" font-weight="700">澳大利亚护照免签地图 · 免签、电子授权与落地签</text>
<text x="32" y="90" fill="#91a6bc" font-family="sans-serif" font-size="12">免签 / 免签加电子授权 / 落地签 / 电子签 / 需办签六色填色 · 停留天数分级一键切换  |  数据截至 2026-12-25</text>
<g>{"".join(paths)}</g>
{au_mark}
<line x1="30" y1="480" x2="930" y2="480" stroke="#34d399" stroke-opacity="0.22"/>
<g font-family="sans-serif">{"".join(legend)}</g>
<text x="930" y="506" text-anchor="end" fill="#6b8299" font-family="sans-serif" font-size="10">台湾按一个中国原则并入中国 · 微型国家以示意点呈现</text>
</svg>'''
    (OUT_DIR.parent / "cover.svg").write_text(svg, encoding="utf-8")


def main():
    base_records = json.loads((BASE_DIR / "data/visa.json").read_text(encoding="utf-8"))["countries"]
    raw = parse_rows()
    base = json.loads((BASE_DIR / "data/countries.geojson").read_text(encoding="utf-8"))
    markers = json.loads((BASE_DIR / "data/markers.geojson").read_text(encoding="utf-8"))

    missing = [r["name"] for r in base_records if r["name"] not in raw]
    extra = [n for n in raw if n not in {r["name"] for r in base_records}]
    if missing or extra:
        raise SystemExit(f"底图与数据表不匹配！缺失 {missing}，多余 {extra}")

    cat_color = {c["key"]: c["color"] for c in CATS}
    counts = Counter()
    region_stats = {}
    records = []
    for br in base_records:
        name = br["name"]
        v = raw[name]
        rec = {
            "name": name,
            "nameZh": br["nameZh"],
            "a2": br["a2"],
            "region": br["region"],
            "schematic": br["schematic"],
            "territory": br["territory"],
            "lng": br["lng"],
            "lat": br["lat"],
            "cat": v["cat"],
            "days": v["days"],
            "band": band_of(v["days"]),
            "stay": v["stay"],
            "note": v["note"],
            "badges": v["badges"],
        }
        records.append(rec)
        counts[v["cat"]] += 1
        rs = region_stats.setdefault(br["region"], Counter())
        rs[v["cat"]] += 1
    records.sort(key=lambda r: (r["region"], r["nameZh"]))
    by_name = {r["name"]: r for r in records}

    def enrich(feature):
        p = feature["properties"]
        r = by_name.get(p["name"])
        if not r:
            return
        p["name_zh"] = r["nameZh"]
        p["region"] = r["region"]
        p["visaCat"] = r["cat"]
        p["stayDays"] = r["days"]
        p["dayBand"] = r["band"]
        p["stay"] = r["stay"]
        p["note"] = r["note"]

    for f in base["features"]:
        enrich(f)
    for f in markers["features"]:
        enrich(f)

    restricted = [r["nameZh"] for r in records
                  if any(k in "".join(r["badges"]) for k in ["澳政府勿前往"])]
    data = {
        "meta": {
            "updated": "2026-12-25",
            "sceneCount": len(base["features"]),
            "markerCount": len(markers["features"]),
            "totalCount": len(records),
            "counts": dict(counts),
            "regionStats": {k: dict(v) for k, v in region_stats.items()},
            "visaFreeTotal": counts["free"] + counts["eta"] + counts["voa"],
            "travelBanCount": len(restricted),
            "official": {
                "henley": "Henley Passport Index 2026 第 7 位，182 个免签/落地签目的地",
                "passportindex": "Passport Index 2026 流动性分数 167 左右（world-visas 口径 160 无需行前办签）；Atlys Passport Index 列第 8 位、169 分",
                "whatsvisa": "allaboutvisas（核验至 2026-12-22）：110 免签 + 9 ETA + 36 落地签 = 155 无需行前办签，另 30 电子签 + 13 需办签；联合第 34 位",
                "worldvisas": "world-visas.com（2026-06-14）：111 免签 + 42 落地签 + 7 ETA = 160 无需行前办签，23 电子签 + 15 需办签",
                "transTasman": "《跨塔斯曼旅行安排》：澳大利亚公民抵新西兰可获居民签证、无限期生活工作学习，无需 NZeTA 与 IVL；这一项在多数护照排行榜中被压平为普通免签",
            },
            "sources": SOURCES,
            "disclaimer": DISCLAIMER,
        },
        "cats": CATS,
        "dayBands": DAY_BANDS,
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
    build_cover(base, records, cat_color)
    print("[build_au_visa_map] 国界面", len(base["features"]), "示意点",
          len(markers["features"]), "合计", len(records))
    print("  类别统计:", dict(counts))
    print("  停留天数分级:", dict(Counter(r["band"] for r in records)))
    print("  无需行前办签合计（免签+电子授权+落地签）:", data["meta"]["visaFreeTotal"])
    print("  澳政府勿前往建议对象:", len(restricted), "个")


if __name__ == "__main__":
    main()
