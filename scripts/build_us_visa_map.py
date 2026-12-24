#!/usr/bin/env python3
"""构建「美国护照全球通行版图：免签、电子授权与落地签」数据资产。

输出：
  public/maps/us-visa-free/data/countries.geojson —— 176 面全球国界（注入美国护照签证属性）
  public/maps/us-visa-free/data/markers.geojson   —— 32 个微型国家/岛国示意点
  public/maps/us-visa-free/data/visa.json         —— 分类图例、停留天数分级、统计与 208 条逐国记录
  public/maps/us-visa-free/cover.svg              —— 960×540 矢量封面

数据口径（截至 2026-12-25）：
  Wikipedia《Visa requirements for United States citizens》（2026 年普通护照旅游口径，
  含目的地拒入、对等签证暂停与美国政府旅行限制）、Passport Index 中文美国护照逐国表（2026）、
  Henley Passport Index 2026（美国第 10 位，179—180 个目的地）、
  WhatsVisa（2026-08-02，134 免签 / 35 落地签 / 11 ETA / 29 eVisa / 17 需办签）、
  world-visas.com（2026-06-14 Passport Index 开放数据，115 免签 / 37 落地签 / 8 ETA / 18 电子签 / 19 需办签 / 1 拒入）、
  Visaindex（Guide 护照指数第 9—10 位，183—184 个目的地）、
  美国国务院 2026-01-01 生效的第 10998 号总统公告与各国对等签证措施交叉核验。

合规：底图复用站内统一 Natural Earth 110m 国界（台湾按一个中国原则并入中国面），
      中国香港、中国澳门、中国台湾统一表述为中国不同地区，不加载任何第三方瓦片。
"""

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE_DIR = ROOT / "public/maps/china-visa-free"
OUT_DIR = ROOT / "public/maps/us-visa-free/data"

CATS = [
    {"key": "free", "label": "免签入境", "short": "免签", "color": "#10b981",
     "desc": "持美国普通护照即可短期入境，无需行前电子授权；具体停留期以口岸核准为准。"},
    {"key": "eta", "label": "免签 + 电子授权", "short": "免签·ETA", "color": "#38bdf8",
     "desc": "免办签证但须行前取得电子旅行授权，如英国 UK ETA、澳大利亚 ETA、新西兰 NZeTA、以色列 ETA-IL、肯尼亚 eTA、圣基茨 ETA 等。"},
    {"key": "voa", "label": "落地签", "short": "落地签", "color": "#f59e0b",
     "desc": "抵达指定口岸现场办理，需备照片、现金或电子支付、返程机票，部分口岸需提前在线填表。"},
    {"key": "evisa", "label": "电子签", "short": "电子签", "color": "#fb7185",
     "desc": "须行前在线申请电子签证或电子落地签，仍属签证，不能与「持照即入」的免签混为一谈。"},
    {"key": "required", "label": "需提前办签", "short": "需办签", "color": "#64748b",
     "desc": "须在出发前向目的地使领馆或指定签证中心申请相应类别签证。"},
    {"key": "na", "label": "不适用", "short": "不适用", "color": "#334155",
     "desc": "美国本籍与自由通行属地、无常住居民属地、争议地区、特殊访问制度，或对等拒绝入境 / 暂停签证签发。"},
]

DAY_BANDS = [
    {"key": "d365", "label": "≥180 天（含 1 年）", "short": "≥180 天", "color": "#0f766e", "min": 180,
     "desc": "阿尔巴尼亚、格鲁吉亚 1 年，帕劳 360 天，巴哈马 8 个月，以及加拿大、墨西哥、英国（ETA）、加勒比多国 180 天档。"},
    {"key": "d90", "label": "90—179 天", "short": "90—179 天", "color": "#14b8a6", "min": 90,
     "desc": "申根区 90/180、日本 90 天、韩国 90 天、南非 90 天，以及沙特、科威特、纳米比亚等 90 天落地签。"},
    {"key": "d30", "label": "30—89 天", "short": "30—89 天", "color": "#5eead4", "min": 30,
     "desc": "中国澳门、新加坡、泰国、阿联酋、菲律宾 30 天，印度电子签 30 天，埃及、孟加拉、印尼落地签 30 天，以及圣卢西亚 42 天、科摩罗 45 天、吉尔吉斯斯坦 60 天。"},
    {"key": "d1", "label": "1—29 天", "short": "1—29 天", "color": "#fde047", "min": 1,
     "desc": "圣多美和普林西比免签 15 天、莱索托免签 14 天、多哥电子签 15 天与刚果（金）电子签 7 天等短停目的地。"},
    {"key": "d0", "label": "无免签 / 不适用", "short": "无免签", "color": "#334155", "min": -1,
     "desc": "需提前办签、对等拒入 / 签证暂停、美国本籍与自由通行属地及不适用地区。"},
]

SOURCES = [
    "Wikipedia《Visa requirements for United States citizens》（2026 年美国普通护照旅游目的口径，含目的地拒入、对等签证暂停与美国政府旅行限制）",
    "Passport Index 2026 美国护照逐国表（中文版，2026-12 核对）：免签 111、落地签 46、电子旅行证 10、需签证 31，流动性分数 167、排名 9",
    "Henley Passport Index 2026：美国列第 10 位、179—180 个免签/落地签/ETA 目的地；WhatsVisa（2026-08-02）：134 免签 + 35 落地签 + 11 ETA = 180，另有 29 电子签与 17 需办签",
    "world-visas.com（2026-06-14 Passport Index 开放数据 + 官方清单核验）：115 免签 + 37 落地签 + 8 ETA = 160 无需行前办签，18 电子签 + 19 需办签 + 1 拒入；Visaindex Guide 护照指数列第 9—10 位、183—184 个目的地",
    "美国国务院第 10998 号总统公告（2026-01-01 生效）与布基纳法索、马里、乍得、加蓬等国自 2025-06 至 2026-01 实施的对等签证暂停 / 拒入措施；巴西自 2025-04-10 起要求美国公民办签",
    "签证与入境政策随时调整，本图仅作地理科普与出行初筛；出行前请务必以目的地移民机关、使领馆及美国国务院最新公告为准",
]

DISCLAIMER = (
    "按一个中国原则，中国台湾并入中国面；中国香港、中国澳门、中国台湾均为中国不同地区，"
    "本图在各地区入境口径中分别列明停留天数，不涉及主权表述。"
    "底图不加载任何第三方瓦片，微型国家与岛国以示意点呈现。"
    "美国政府另对朝鲜实施旅行禁令，布基纳法索、马里、乍得、加蓬对美国公民实施对等拒入或暂停签证签发，"
    "已在详情卡标签中标注；签证与入境政策随时调整，出行前请以目的地官方及美国国务院最新公告为准。"
)

# 逐国美国普通护照签证要求（旅游目的，短期停留）
# 格式：name|cat|stayDays|stay|note|badges(逗号分隔)
# 停留天数口径：免签与电子授权按最长短期停留；落地签/电子签按常见签发停留期；需办签与不适用记 0。
RAW_ROWS = """
Timor-Leste|voa|30|30 天|帝力国际机场或帝力海港办理落地签，旅游 30 美元；并非所有入境点可办|
China|required|0|需提前办签|须行前办妥中国签证（美国公民可获最长 10 年多次旅游签证）；另有 240 小时过境免签、海南 30 天免签、邮轮团体 15 天免签及指定口岸紧急落地签。中国香港免签 90 天、中国澳门免签 30 天、中国台湾地区免签 90 天，均为中国不同地区/地区的入境口径|240h 过境免签,海南 30 天免签,港澳台分别 90/30/90 天
Uzbekistan|free|30|30 天|2026 年起对美国公民实施单方面免签 30 天，此前须办电子签|2026 年新变化
Yemen|required|0|需提前办签|须提前办妥也门签证；美国国务院因内战与绑架风险发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Armenia|free|180|180 天|免签入境 180 天|
Israel|eta|90|90 天（ETA-IL）|须行前在线取得 ETA-IL（25 新谢克尔），有效期 2 年、每次停留 90 天|需行前 ETA-IL
Iraq|evisa|30|30 天|须行前在线申请电子签；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Iran|required|0|需提前办签|须经伊朗驻第三国使馆或华盛顿利益代表处办签；护照含以色列签证/印章可能被拒，独立旅行须配授权导游|美国务院 4 级勿前往,以色列印章拒入
N. Cyprus|free|90|90 天|按塞浦路斯岛内入境口径处理，实际口岸以当地规定为准|按塞浦路斯口径
Qatar|free|90|90 天|免签入境 90 天（部分资料列 30 天电子签/落地签口径）；须持返程机票|口径分歧
India|evisa|30|30 天（e-Visa）|须行前申请 e-Tourist Visa，限 32 个机场与 5 个海港口岸入境，每历年最多 2 次；美国公民亦可办 10 年多次旅游签|仅限指定口岸
Indonesia|voa|30|30 天（可延 30 天）|可提前在线办 e-VOA 或指定口岸落地签，50 万印尼盾，可延一次至 60 天|
Syria|evisa|30|30 天|须行前在线申请电子签；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Kyrgyzstan|free|60|60 天|免签 60 天（部分资料列 30 天口径）|口径分歧
Kazakhstan|free|30|30 天|单方面免签 30 天；拜科努尔与普里奥泽尔斯克需另办特别许可|
Turkmenistan|required|0|需提前办签|须经土库曼斯坦国家移民局预先核准邀请函方可入境|
Turkey|free|90|90 天|免签入境 90 天|
Tajikistan|free|30|30 天|免签 30 天；戈尔诺-巴达赫尚地区需另办许可证|
Cyprus|free|90|90 天|任意 180 天内免签 90 天|
Bangladesh|voa|30|30 天|达卡、吉大港、锡尔赫特国际机场落地签 50 美元；海路或陆路入境须提前办签|仅限 3 个机场
Nepal|voa|150|15 / 30 / 90 天（落地签）|特里布万国际机场及指定陆路口岸落地签，可在线预填；每历年最多延至 150 天|
Palestine|free|0|免签（按以色列口岸口径）|按以色列与巴勒斯坦当局通行许可口径，须经以色列口岸并核实入境安排；各资料口径存在分歧|口径分歧
Pakistan|evisa|30|30 天|须在巴基斯坦在线签证系统申请电子签，审理约 7—10 个工作日|
Bahrain|voa|14|14 天（落地签 / 电子签）|机场落地签或电子签，停留 14 天（部分资料列 30 天）|口径分歧,示意点
Brunei|free|90|90 天|免签入境 90 天|
Sri Lanka|eta|30|30 天|须行前在线取得电子旅行授权 ETA，亦可落地签；部分资料列免签口径|口径分歧,示意点
Singapore|free|30|30 天|免签 30 天；抵境前须在线提交 SG Arrival Card|示意点,抵达前申报
Japan|free|90|90 天|免签 90 天；须持有效护照与续程机票，曾服刑满 1 年者不适用|
North Korea|na|0|特殊访问制度|美国政府自 2017 年起禁止美国公民以旅游目的前往朝鲜；持美国护照赴朝须获国务院特别护照背书，且须在第三国办签|美国政府禁行,特殊访问制度
Cambodia|voa|30|30 天|可在线办电子签或指定口岸落地签，停留 30 天|
Georgia|free|365|1 年|免签停留 1 整年，是美国护照最长免签期之一|最长免签 1 年
Saudi Arabia|voa|90|90 天|落地签或电子签，90 天多次有效；须持有效护照与返程机票|
Thailand|free|60|60 天|美国与泰国双边免签协定下免签 60 天（部分资料列 30 天）；入境前须提交 TDAC 电子入境卡|口径分歧,TDAC 电子入境卡
Kuwait|voa|90|90 天|落地签或电子签，单次最长 3 个月，费用 10 科威特第纳尔|
Jordan|voa|30|30 天|多数国际口岸与陆路边境落地签或电子签 30 天；持 Jordan Pass 并住满 3 晚可免签证费，艾伦比桥不适用|
Myanmar|evisa|30|28—30 天|须行前在线申请电子签；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Laos|voa|30|30 天|琅勃拉邦、巴色、万象国际机场及指定陆路口岸落地签或电子签 30 天|
Philippines|free|30|30 天|免签 30 天；行前须在线填 eTravel 电子申报|eTravel 申报
Mongolia|free|90|90 天|免签 90 天；抵达后须在线登记|
Vietnam|evisa|90|90 天|须行前在线申请 90 天电子签（单次或多次）；美国公民暂不适用单方面免签|
Azerbaijan|evisa|30|30 天|须行前在线申请 30 天电子签；亚美尼亚血统或曾赴纳卡地区者可能被拒入境|
Afghanistan|evisa|30|30 天|须行前在线申请电子签并抵喀布尔国际机场；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Oman|voa|30|30 天|落地签或电子签 14—30 天（部分资料列免签 14 天）；须持返程机票与住宿证明|口径分歧
United Arab Emirates|free|90|90 天|免签 90 天（部分资料列 30 天或落地签口径）；须持有效护照与返程机票|口径分歧
South Korea|free|90|90 天|韩美双边免签，旅游或商务 90 天以内免 K-ETA（政策延至 2026-12-31）；行前须填电子入境卡|
Maldives|voa|30|30 天|所有国际口岸落地签 30 天，可延至 90 天；前往非度假村岛屿须获马方批准|示意点
Malaysia|free|90|90 天|免签 90 天；须在抵境前 3 天内提交 MDAC 数字抵达卡|MDAC 抵达卡
Lebanon|voa|30|30 天|护照无以色列签证或印章时可获免费落地签 30 天，可延 2 个月；美国国务院发布 4 级「勿前往」提醒|以色列印章限制,美国务院 4 级勿前往
Bhutan|evisa|90|90 天|须行前在线申请电子签并缴可持续发展费（2027-08-31 前约 100 美元/人/晚）；多数地区须配导游|

Antarctica|na|0|不适用|无主权国家签证机关，南极考察与旅游须经出发国及南极条约体系相关许可|
eSwatini|free|30|30 天|免签 30 天，可延至 60 天|
Chile|free|90|90 天|免签 90 天；入境须持返程机票|
Greenland|free|90|90 天|格陵兰不属申根区，对美国公民免签停留 3 个月；建议行前向丹麦及格陵兰当局确认|非申根区
Fr. S. Antarctic Lands|na|0|不适用|法属南部与南极领地，无常住居民与常规旅游签证口岸，不适用分类|
Northern Mariana Islands|na|0|美国属地自由通行|美国公民凭美国护照自由出入，不适用签证分类|美国属地
Tuvalu|voa|30|30 天|富纳富提国际机场落地签 30 天|示意点
Kiribati|free|90|90 天|任意 12 个月内免签 90 天|
Micronesia|free|30|30 天|依《美密自由联系条约》免签停留 30 天，实际居留规则更宽松|
Papua New Guinea|evisa|60|30 / 60 天|须行前在线申请电子签或电子旅客授权；各资料口径分歧|口径分歧
Palau|free|360|1 年|免签停留 1 年（360 天）；须在线填报 PAL 入境申报|最长免签 1 年,示意点
Cook Islands|free|31|31 天|免签 31 天；须填报入境卡|示意点
Solomon Is.|voa|45|45 天|霍尼亚拉国际机场落地签 45 天，须备返程机票|
Fiji|free|120|4 个月|免签 4 个月（120 天）；须持返程机票|
New Caledonia|free|90|90 天|随法国海外属地口径，免签 90 天/任意 180 天|
New Zealand|eta|90|90 天|须行前在线申请 NZeTA（约 NZD 17—23）并缴国际游客保护税，每次停留 90 天|需行前 NZeTA
Tonga|voa|31|31 天|富阿阿莫图国际机场落地签，停留 31 天|示意点
French Polynesia|free|90|90 天|随法国海外属地口径，免签 90 天/任意 180 天|示意点
Australia|eta|90|90 天|须行前在线获批澳大利亚 ETA（600 类电子旅行授权，20 澳元），12 个月内每次 90 天；可用 SmartGate|需行前 ETA
Nauru|required|0|需提前办签|须提前办妥瑙鲁签证，入境须持返程机票与住宿确认|
Vanuatu|free|120|120 天|免签 120 天；须持返程机票|
Niue|free|30|30 天|免签 30 天|示意点
Samoa|voa|90|90 天|法莱奥洛国际机场落地签 90 天，可延至 120 天；护照有效期须 6 个月以上|

Denmark|free|90|90 天|申根区任意 180 天内 90 天|
Ukraine|free|90|90 天|免签 90 天/任意 180 天；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Russia|required|0|需提前办签|须行前办妥俄罗斯签证；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Bulgaria|free|90|90 天|申根区任意 180 天内 90 天|
Croatia|free|90|90 天|申根区任意 180 天内 90 天|
Iceland|free|90|90 天|申根区任意 180 天内 90 天|
Liechtenstein|free|90|90 天|申根区任意 180 天内 90 天|
Hungary|free|90|90 天|申根区任意 180 天内 90 天|
Macedonia|free|90|90 天|免签 90 天/任意 180 天|
Luxembourg|free|90|90 天|申根区任意 180 天内 90 天|
San Marino|free|90|90 天|按意大利申根区口径，任意 180 天内 90 天|
Serbia|free|90|90 天|免签 90 天|
Austria|free|90|90 天|申根区任意 180 天内 90 天|
Andorra|free|90|90 天|免签 3 个月；无机场，须经法国或西班牙入境|
Greece|free|90|90 天|申根区任意 180 天内 90 天|
Germany|free|90|90 天|申根区任意 180 天内 90 天；护照须本人签名|
Italy|free|90|90 天|申根区任意 180 天内 90 天|
Latvia|free|90|90 天|申根区任意 180 天内 90 天（另有双边协定额外 90 天口径）|
Norway|free|90|90 天|申根区任意 180 天内 90 天|
Czechia|free|90|90 天|申根区任意 180 天内 90 天|
Moldova|free|90|90 天|免签 90 天/任意 180 天|
Monaco|free|90|90 天|随法国申根区口径，任意 180 天内 90 天|
Slovakia|free|90|90 天|申根区任意 180 天内 90 天|
Slovenia|free|90|90 天|申根区任意 180 天内 90 天|
Vatican|free|90|90 天|随意大利申根区口径，任意 180 天内 90 天|
Belgium|free|90|90 天|申根区任意 180 天内 90 天|
France|free|90|90 天|申根区任意 180 天内 90 天|
Poland|free|90|90 天|申根区任意 180 天内 90 天|
Bosnia and Herz.|free|90|90 天|任意 6 个月内免签 90 天|
Ireland|free|90|90 天|免签 3 个月；不属申根区，停留期单独计算|
Estonia|free|90|90 天|申根区任意 180 天内 90 天|
Sweden|free|90|90 天|申根区任意 180 天内 90 天|
Switzerland|free|90|90 天|申根区任意 180 天内 90 天|
Belarus|evisa|30|30 天|须行前在线申请电子签并经明斯克国际机场入境；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Kosovo|free|90|90 天|免签 90 天|
Lithuania|free|90|90 天|申根区任意 180 天内 90 天|
Romania|free|90|90 天|申根区任意 180 天内 90 天|
Finland|free|90|90 天|申根区任意 180 天内 90 天|
United Kingdom|eta|180|6 个月（UK ETA）|免办签证但须行前在线获批 UK ETA（16 英镑），可多次入境、每次最长 6 个月|需行前 UK ETA
Netherlands|free|90|90 天|申根区任意 180 天内 90 天|
Portugal|free|90|90 天|申根区任意 180 天内 90 天|
Spain|free|90|90 天|申根区任意 180 天内 90 天|
Albania|free|365|1 年|免签 1 年，离境 90 天可重新计算|最长免签 1 年
Malta|free|90|90 天|申根区任意 180 天内 90 天|
Montenegro|free|90|90 天|免签 90 天|

Uruguay|free|90|90 天|免签 90 天|
Belize|free|180|180 天|免签 180 天；陆路入境须接受车辆消毒并缴费|
Canada|free|180|6 个月|免签 6 个月，美国公民免办 eTA；有犯罪记录者可能需先办康复许可或临时居民许可；护照卡与增强驾照适用于陆海入境|
Guatemala|free|90|90 天|免签 90 天，属中美洲四国自由通行区（CA-4）|
Ecuador|free|90|90 天|免签 90 天，每年可延 90 天|
Cuba|evisa|90|90 天（游客卡）|须购买旅游卡（eVisa）入境，单次 30 天可延 90 天；美国法律限制美国公民赴古巴旅游，须符合 OFAC 一般许可类别|美国法律旅行限制
Colombia|free|90|90 天|免签 90 天，1 年内可延至 180 天|
Costa Rica|free|180|180 天|任意 12 个月内免签 180 天|
Saint Lucia|free|42|42 天|免签 42 天|示意点
Saint Kitts and Nevis|eta|180|180 天|须行前在线取得电子旅行授权（约 100 美元）|需行前 ETA,示意点
Guyana|free|90|90 天|免签 90 天|
Mexico|free|180|180 天|免签 180 天；须持有效护照与续程机票|
Dominica|free|180|180 天|免签 180 天；对资金证明与返程机票审查较严|
Dominican Rep.|free|30|30 天|免签 30 天，可延至 90 天；须在线填 E-Ticket 电子入境卡|E-Ticket 电子入境卡
Venezuela|evisa|30|30 天|须在线申请电子签（部分资料列需提前办签）；美国国务院发布 4 级「勿前往」提醒|口径分歧,美国务院 4 级勿前往
Antigua and Barbuda|free|180|180 天|免签 180 天；对资金证明与住宿预订审查较严|
Nicaragua|free|90|90 天|免签 90 天|
Bahamas|free|240|8 个月|免签 8 个月（240 天）；海路入境可凭护照卡或增强驾照|
Barbados|free|180|180 天|免签 180 天|示意点
Paraguay|free|90|90 天|免签 90 天（部分资料列落地签口径）|口径分歧
Panama|free|180|180 天|免签 180 天|
Brazil|evisa|90|90 天|自 2025-04-10 起美国公民须办签，可在线申请电子签，停留 90 天|2025 年新变化
Grenada|free|90|90 天|免签 90 天|
Puerto Rico|na|0|美国属地自由通行|美国公民凭美国护照自由出入，不适用签证分类|美国属地
Honduras|free|90|90 天|免签 90 天，属中美洲四国自由通行区（CA-4）|
Haiti|free|90|3 个月|免签 3 个月，须缴 10 美元旅游费；因帮派暴力空路边界基本关闭；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Jamaica|free|180|180 天|免签 180 天；离境时由航空公司代收离境税|
Trinidad and Tobago|free|90|90 天|免签 90 天|
Bolivia|free|90|90 天|免签 90 天（部分资料口径分歧）|
Falkland Is.|free|30|30 天|按英国海外领地口径，美国公民短期免签；行前请向群岛政府确认|口径分歧
Peru|free|180|180 天|免签 180 天|
United States of America|na|0|护照签发国|美国护照签发国，美国公民出入境不受签证要求约束|护照签发国
Suriname|eta|90|90 天|须行前在线取得电子入境许可并购买游客卡；部分资料列免签|口径分歧
El Salvador|free|180|180 天|免签 180 天，属中美洲四国自由通行区（CA-4）|
Argentina|free|90|90 天|免签 90 天，可延至 180 天；2025 年 7 月起入境须持有效医疗保险|

Central African Rep.|required|0|需提前办签|须提前办妥签证并持国际疫苗接种证明；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Uganda|evisa|90|90 天|须在线申请电子签；须持黄热病疫苗接种证明|
Chad|na|0|签证暂停 / 对等禁入|乍得自 2025-06-05 起暂停向美国公民签发签证，此前已签发签证仍有效；美国亦对乍得公民实施全面入境限制|对等签证暂停
Cape Verde|free|30|30 天|须行前至少 5 天在 EASE 平台登记并缴机场安全费；部分资料列落地签|EASE 在线登记,口径分歧
Gambia|voa|30|30 天|指定口岸落地签 30 天；来自黄热病高风险国家须持疫苗接种证明|
Guinea|evisa|90|90 天|须行前在线申请电子签，停留 90 天；须持黄热病疫苗证明|
Guinea-Bissau|voa|90|90 天|机场落地签 90 天；须持黄热病疫苗证明|
Congo|required|0|需提前办签|须提前办妥签证并持黄热病疫苗证明|
Dem. Rep. Congo|evisa|7|7 天|须行前在线申请 7 天电子签，须持黄热病疫苗证明并入境登记|
Libya|evisa|30|30 天|须在线申请电子签且须有担保人或旅行社；禁止独立旅行，须配导游与旅游警察；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Liberia|required|0|需提前办签|须提前办妥多年多次签证，并持黄热病疫苗证明|
Ghana|evisa|90|90 天|须在线申请电子签，亦可获预批签证落地；须持黄热病疫苗证明|
Gabon|na|0|对等签证暂停|加蓬自 2026-01-01 起对美国公民实施对等签证禁令，暂停常规签证签发（电子签渠道口径分歧）；行前务必核实|对等签证暂停,口径分歧
S. Sudan|evisa|90|90 天|须在线申请电子签；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
South Africa|free|90|90 天|免签 90 天；须持返程机票，护照至少留 2 页空白签证页|
Botswana|free|90|90 天|任意 1 年内免签 90 天|
Rwanda|voa|30|30 天|所有口岸落地签或在线预办电子签 30 天；须持黄热病疫苗证明|
Eritrea|required|0|需提前办签|须提前办妥签证；离境首都须另办许可；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Djibouti|voa|90|90 天|各口岸落地签或电子签 90 天|
Cameroon|evisa|90|90 天|须行前在线申请电子签，并持黄热病疫苗证明|
Sao Tome and Principe|free|15|15 天|免签 15 天；须在线登记并缴旅游税|示意点
Tanzania|voa|90|90 天|指定口岸落地签或电子签，通常 90 天（美国公民签证费 100 美元）|
Egypt|voa|30|30 天|指定口岸落地签或在线电子签 30 天；西奈半岛部分度假机场 15 天免签|
Ethiopia|voa|90|90 天|仅限亚的斯亚贝巴博莱国际机场落地签或电子签，30 天或 90 天|
Senegal|free|90|90 天|免签 90 天；须持黄热病疫苗证明|
Sierra Leone|voa|30|30 天|机场落地签或在线电子签 30 天；须持黄热病疫苗证明|
Seychelles|free|90|90 天|持照即入 90 天，须在线填旅行授权（TA）；部分资料列 ETA 口径|示意点,口径分歧
Togo|evisa|15|15 天|须在线申请 15 天电子签；须持黄热病疫苗证明|
Angola|free|30|30 天|免签 30 天，每历年旅游累计不超过 90 天；须持返程机票、酒店确认与疫苗接种证明|
Nigeria|evisa|90|90 天|须在线申请电子签；须持黄热病疫苗证明|
Niger|required|0|需提前办签|须提前办妥签证；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Burkina Faso|na|0|拒绝入境 / 对等禁入|布基纳法索自 2026-01-01 起暂停对美国公民签发签证并禁止入境；美国亦对该国公民实施全面入境限制|对等禁入
Burundi|voa|30|1 个月|布琼布拉国际机场及陆路口岸落地签或在线电子签 1 个月|
Morocco|free|90|90 天|免签 90 天|
Mauritania|voa|30|30 天|努瓦克肖特国际机场落地签或在线电子签，停留 30 天（部分资料列 90 天）|口径分歧
Mauritius|free|90|90 天|免签 90 天；须持返程机票与住宿证明|示意点
Réunion|free|90|90 天|法属海外省口径，免签 90 天/任意 180 天|示意点
Zimbabwe|voa|90|90 天|落地签或电子签 90 天，单次 30 美元|
Comoros|voa|45|45 天|莫罗尼机场落地签 45 天，可续签|示意点
Côte d'Ivoire|evisa|90|90 天|须行前在线申请电子签并预登记，经阿比让费利克斯·乌弗埃-博瓦尼机场入境；须持黄热病疫苗证明|行前预登记
Tunisia|free|120|120 天|免签 120 天（4 个月）|
Somalia|voa|30|30 天|须提前在线登记并办理落地签或电子签；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Somaliland|evisa|30|30 天|按索马里母国电子签口径着色；实际入境以当地口岸规定为准|按索马里口径
Namibia|voa|90|90 天|霍齐亚·库塔科国际机场等指定口岸落地签或在线电子签，每历年最多 90 天|
Kenya|eta|90|90 天|须行前至少 3 天在线申请 eTA（32.5 美元），需酒店预订证明；来自疫区须持黄热病疫苗证明|需行前 eTA
Sudan|required|0|需提前办签|须提前办妥签证；离开喀土穆 25 公里须办旅行许可；美国国务院发布 4 级「勿前往」提醒|美国务院 4 级勿前往
Mozambique|eta|30|30 天|须至少出发前 48 小时在线注册 ETA（约 48 美元），亦可办电子签；部分资料列免签 30 天|口径分歧
Lesotho|free|14|14 天|免签 14 天，可延至 180 天（部分资料口径分歧）|口径分歧
W. Sahara|na|0|不适用|争议地区，无独立签证分类，按站内合规底图口径处理|
Benin|evisa|30|30 天|须在线申请电子签，须持黄热病疫苗证明|
Zambia|free|90|90 天|任意 12 个月内免签 90 天|
Eq. Guinea|evisa|30|30 天|须行前在线申请电子签；须持黄热病疫苗证明|
Algeria|required|0|需提前办签|须行前办妥签证并提供住宿证明；护照含以色列签证或印章可能被拒|以色列印章拒入
Malawi|voa|30|30 天|指定口岸落地签或在线电子签 30 天；部分资料列免签 30 天|口径分歧
Madagascar|voa|90|90 天|落地签或电子签 90 天，61—90 天档费用 59 美元|
Mali|na|0|拒绝入境 / 对等禁入|马里自 2026-01-01 起暂停对美国公民签发签证并禁止入境；美国亦对该国公民实施全面入境限制|对等禁入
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
    # 标出美国护照签发国位置
    us = next((r for r in records if r["name"] == "United States of America"), None)
    us_mark = ""
    if us:
        ux, uy = proj(us["lng"], us["lat"])
        us_mark = (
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
<text x="32" y="72" fill="#f3f7fb" font-family="sans-serif" font-size="28" font-weight="700">美国护照免签地图 · 免签、电子授权与落地签</text>
<text x="32" y="90" fill="#91a6bc" font-family="sans-serif" font-size="12">免签 / 免签加电子授权 / 落地签 / 电子签 / 需办签六色填色 · 停留天数分级一键切换  |  数据截至 2026-12-25</text>
<g>{"".join(paths)}</g>
{us_mark}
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
                  if any(k in "".join(r["badges"]) for k in ["禁入", "签证暂停", "美国政府禁行"])]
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
                "henley": "Henley Passport Index 2026 第 10 位，179—180 个免签/落地签/ETA 目的地",
                "passportindex": "Passport Index 2026 流动性分数 167、列第 9 位（111 免签 + 46 落地签 + 10 电子旅行证 = 167，另 31 需签证）",
                "whatsvisa": "WhatsVisa 2026-08-02：134 免签 + 35 落地签 + 11 ETA = 180，另有 29 电子签与 17 需办签；Henley 口径 180",
                "worldvisas": "world-visas.com 2026-06-14：115 免签 + 37 落地签 + 8 ETA = 160 无需行前办签，18 电子签 + 19 需办签 + 1 拒入；Visaindex 列第 9—10 位、183—184 个目的地",
                "restrictions": "对等拒入 / 暂停签证与旅行限制覆盖 " + str(len(restricted)) + " 个本图对象：" + "、".join(restricted),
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
    print("[build_us_visa_map] 国界面", len(base["features"]), "示意点",
          len(markers["features"]), "合计", len(records))
    print("  类别统计:", dict(counts))
    print("  停留天数分级:", dict(Counter(r["band"] for r in records)))
    print("  无需行前办签合计（免签+电子授权+落地签）:", data["meta"]["visaFreeTotal"])
    print("  拒入/签证暂停/旅行限制对象:", len(restricted), "个")


if __name__ == "__main__":
    main()
