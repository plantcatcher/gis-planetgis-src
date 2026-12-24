#!/usr/bin/env python3
"""构建「韩国护照全球通行版图：签证要求、电子授权与停留天数」数据资产。

输出：
  public/maps/korea-visa-free/data/countries.geojson —— 176 面全球国界（注入韩国护照签证属性）
  public/maps/korea-visa-free/data/markers.geojson   —— 32 个微型国家/岛国示意点
  public/maps/korea-visa-free/data/visa.json         —— 分类图例、停留天数分级、统计与 208 条逐国记录
  public/maps/korea-visa-free/cover.svg              —— 960×540 矢量封面

数据口径（截至 2026-12-24）：
  韩国出入境管理部（MOFA/MOLEG）查证/免除制度、各国移民机关 2026 年最新公告、
  Wikipedia《Visa requirements for South Korean citizens》（2026 年普通护照旅游口径，
  含韩国政府旅行禁令与区域禁行）、Henley Passport Index 2026（韩国第 2 位，188 个目的地，
  与日本、阿联酋并列；维基另引 187 个 / 第 3 位口径）、
  中国驻韩国大使馆 2026-12-02《关于延长单方面免签政策的通知》（韩国等 49 国延至 2028-12-31）、
  泰国《皇家公报》2026-08-31（2026-09-15 起取消 60 天单方面免签，韩国回退至双边协定 90 天）、
  VisaRadar / VisaFreely / SchengenTracker / WhatsVisa 2026 年逐国交叉核验。

合规：底图复用站内统一 Natural Earth 110m 国界（台湾按一个中国原则并入中国面），
      中国香港、中国澳门、中国台湾统一表述为中国不同地区，不加载任何第三方瓦片。
"""

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE_DIR = ROOT / "public/maps/china-visa-free"
OUT_DIR = ROOT / "public/maps/korea-visa-free/data"

CATS = [
    {"key": "free", "label": "免签入境", "short": "免签", "color": "#10b981",
     "desc": "持韩国普通护照即可短期入境，无需行前电子授权；具体停留期以口岸核准为准。"},
    {"key": "eta", "label": "免签 + 电子授权", "short": "免签·ETA", "color": "#38bdf8",
     "desc": "免办签证但须行前取得电子旅行授权，如美国 ESTA、加拿大 eTA、英国 ETA、澳大利亚 ETA、新西兰 NZeTA、以色列 ETA-IL、肯尼亚 eTA、塞舌尔 EBS。"},
    {"key": "voa", "label": "落地签", "short": "落地签", "color": "#f59e0b",
     "desc": "抵达指定口岸现场办理，需备照片、现金或电子支付、返程机票，部分口岸需提前在线填表。"},
    {"key": "evisa", "label": "电子签", "short": "电子签", "color": "#fb7185",
     "desc": "须行前在线申请电子签证或电子落地签，仍属签证，不能与「持照即入」的免签混为一谈。"},
    {"key": "required", "label": "需提前办签", "short": "需办签", "color": "#64748b",
     "desc": "须在出发前向目的地使领馆或指定签证中心申请相应类别签证。"},
    {"key": "na", "label": "不适用", "short": "不适用", "color": "#334155",
     "desc": "韩国本籍、无常住居民属地、争议地区或特殊访问制度，不适用旅行签证分类。"},
]

# 停留天数分级（按免签/电子授权对应的最长短期停留天数，供「停留天数」模式切换填色）
DAY_BANDS = [
    {"key": "d365", "label": "≥180 天（含 1 年）", "short": "≥180 天", "color": "#0f766e", "min": 180,
     "desc": "格鲁吉亚 1 年，以及亚美尼亚、墨西哥、安提瓜和巴布达、多米尼克、英国（ETA）、加拿大（eTA）等 180 天档。"},
    {"key": "d90", "label": "90—179 天", "short": "90—179 天", "color": "#14b8a6", "min": 90,
     "desc": "申根区 90/180、韩国护照的泰国 90 天双边协定、日本 90 天、新加坡 90 天、澳大利亚（ETA）与多数美洲国家。"},
    {"key": "d30", "label": "30—89 天", "short": "30—89 天", "color": "#5eead4", "min": 30,
     "desc": "中国 30 天、越南 45 天、俄罗斯 60 天免签、印度落地签 60 天、南非 30 天等。"},
    {"key": "d1", "label": "1—29 天", "short": "1—29 天", "color": "#fde047", "min": 1,
     "desc": "阿曼 14 天、巴林 14 天、圣多美和普林西比 15 天、多哥电子签 15 天与刚果（金）电子签 7 天等短停目的地。"},
    {"key": "d0", "label": "无免签 / 不适用", "short": "无免签", "color": "#334155", "min": -1,
     "desc": "需提前办签、部分电子签停留未定、护照签发国与不适用地区。"},
]

SOURCES = [
    "韩国出入境管理部与驻外使领馆 2026 年短期入境/查证免除公告；Wikipedia《Visa requirements for South Korean citizens》（2026 年普通护照旅游口径，含韩国政府旅行禁令与区域禁行）",
    "中国驻韩国大使馆 2026-12-02《关于延长单方面免签政策的通知》：韩国普通护照来华 30 天免签延至 2028-12-31",
    "泰国《皇家公报》2026-08-31（2026-09-15 生效）：取消 60 天单方面免签，韩国回退至《韩泰双边免签协定》90 天；入境前仍须提交 TDAC 电子入境卡",
    "越南政府第 44/NQ-CP 号决议：韩国普通护照 45 天单方面免签至 2028-03-14；蒙古对韩国 90 天旅游免签延至 2026-12-31；阿塞拜疆对韩国临时免签 2026-07-01 至 2027-06-30",
    "Henley Passport Index 2026 韩国列第 2 位、188 个免签/落地签/ETA 目的地（与日本、阿联酋并列；维基百科另引 187 个 / 第 3 位口径）；VisaRadar、VisaFreely、SchengenTracker、WhatsVisa 2026 年逐国交叉核验",
    "签证与入境政策随时调整，本图仅作地理科普与出行初筛；出行前请务必以目的地移民机关、使领馆及韩国外交部最新公告为准",
]

DISCLAIMER = (
    "按一个中国原则，中国台湾并入中国面；中国香港、中国澳门、中国台湾均为中国不同地区，"
    "本图在各地区入境口径中分别列明停留天数，不涉及主权表述。"
    "底图不加载任何第三方瓦片，微型国家与岛国以示意点呈现。"
    "韩国政府另对部分国家实施旅行禁令或区域禁行，已在详情卡标签中标注；"
    "签证与入境政策随时调整，出行前请以目的地官方及韩国外交部最新公告为准。"
)

# 逐国韩国普通护照签证要求（旅游目的，短期停留）
# 格式：name|cat|stayDays|stay|note|badges(逗号分隔)
# 停留天数口径：免签与电子授权按最长短期停留；落地签/电子签按常见签发停留期；需办签记 0。
RAW_ROWS = """
Timor-Leste|voa|30|30 天|帝力国际机场或帝力海港办理落地签，旅游 30 美元；并非所有入境点可办|
China|free|30|30 天|中方对韩国普通护照单方面免签 30 天（2026-12-02 公告延至 2028-12-31），另有 240 小时过境免签与海南 30 天免签。中国香港免签 90 天、中国澳门免签 90 天、中国台湾地区免签 90 天，均为中国不同地区/地区的入境口径|单方面免签至 2028-12-31,240h 过境免签,港澳台各 90 天
Uzbekistan|free|30|30 天|持韩国普通护照免签入境 30 天|
Yemen|required|0|需提前办签|须持也门移民部门邀请函提前办签；韩国政府提示勿前往|韩国政府禁行
Armenia|free|180|180 天|1 年期间内可免签停留 180 天；韩国政府禁止公民前往距阿塞拜疆边界 10 公里内区域|边境禁行提示
Israel|eta|90|90 天（ETA-IL）|须行前在线取得 ETA-IL（25 新谢克尔），有效期最长 2 年；护照须自入境起剩 3 个月以上；距黎巴嫩边界 4 公里内禁行|边境禁行提示
Iraq|evisa|30|30 天|须行前在线申请电子签，通常 24 小时内签发；落地签已停止；韩国政府自 2007 年起对擅自前往设处罚|韩国政府禁行
Iran|evisa|30|30 天|须行前在线申请 30 天旅游电子签；韩国政府自 2026-03-05 起因中东局势禁止公民前往|韩国政府禁行,2026 年新变化
N. Cyprus|free|90|90 天|按塞浦路斯岛内入境口径处理，实际口岸以当地规定为准|按塞浦路斯口径
Qatar|free|90|90 天|持韩国普通护照免签入境 90 天；须持返程机票，护照有效期 3 个月以上|
India|voa|60|60 天（落地签）/ 30 天（e-Visa）|落地签仅限德里、孟买、金奈、加尔各答、班加罗尔、海得拉巴 6 个机场，60 天双次；亦可提前办 e-Tourist Visa；有巴基斯坦血统者不适用|仅限 6 个机场
Indonesia|voa|30|30 天（可延至 60 天）|可提前在线办 e-VOA 或指定口岸落地签，50 万印尼盾，可延一次至 60 天|
Syria|evisa|0|需在线申请|须行前在线申请电子签；韩国政府因冲突禁行|韩国政府禁行
Kyrgyzstan|free|30|30 天|任意 60 天内免签停留 30 天；部分资料按 60 天口径|口径分歧
Kazakhstan|free|30|30 天|每次免签 30 天，任意 180 天内累计不超过 60 天|
Turkmenistan|required|0|需提前办签|须经国家移民局预先核准邀请函，方可在阿什哈巴德机场办落地签|
Turkey|free|90|90 天|持韩国普通护照免签入境 90 天|
Tajikistan|free|30|30 天|免签 30 天；亦可在线申请 60 天电子签，戈尔诺-巴达赫尚需另办许可证|
Cyprus|free|90|90 天|任意 180 天内 90 天|
Bangladesh|voa|30|30 天|达卡、吉大港、锡尔赫特等国际机场落地签，须备酒店预订、返程机票与资金证明；并非所有口岸可办|
Nepal|voa|90|15 / 30 / 90 天|特里布万国际机场及指定陆路口岸落地签，可在线预填；每历年最多延至 150 天|
Palestine|eta|0|须行前电子许可|按以色列与巴勒斯坦当局通行许可口径，须行前在线申请并核实口岸安排；各资料口径存在分歧|口径分歧
Pakistan|evisa|90|最长 90 天|须在巴基斯坦在线签证系统申请电子签，审理约 7—10 个工作日|
Bahrain|voa|14|14 天|机场落地签或电子签，停留 14 天；部分资料为 30 天口径|口径分歧,示意点
Brunei|free|30|30 天|持韩国普通护照免签入境 30 天|
Sri Lanka|eta|30|30 天|免费电子旅行授权 ETA（2026-05-25 起实施，双次入境），亦可落地签|免费 ETA
Singapore|free|90|90 天|免签入境 90 天；抵达前须在线提交 SG Arrival Card|示意点
Japan|free|90|90 天|韩日互免签证，持韩国普通护照免签停留 90 天；须持有效护照与续程机票|
North Korea|required|0|特殊访问制度|朝鲜对韩国公民实行特殊访问管制：须离境前获韩国政府批准并提交南北韩访问确认书，一般旅游签证渠道不适用|特殊访问制度,韩国政府管制
Cambodia|voa|30|30 天|可在线办电子签或指定口岸落地签，停留 30 天；韩国政府禁止前往波贝市、拜林等特定边境地区|边境禁行提示
Georgia|free|365|1 年|韩国公民免签停留 1 整年（360—365 天口径），是韩国护照最长免签期之一|最长免签 1 年
Saudi Arabia|voa|90|90 天|落地签或电子签，90 天、多次有效；须持有效护照与返程机票|
Thailand|free|90|90 天|依《韩泰双边免签协定》免签 90 天。2026-09-15 起泰国取消 60 天单方面免签，韩国回退至双边协定 90 天；入境前仍须填 TDAC 电子入境卡|中泰双边协定 90 天,TDAC 电子入境卡,2026 年新变化
Kuwait|voa|90|最长 3 个月|落地签或电子签，单次最长 3 个月，护照有效期须 6 个月以上|
Jordan|voa|30|30 天|多数国际口岸与陆路边境落地签 30 天，约 40 约旦第纳尔；艾伦比桥除外|
Myanmar|voa|30|30 天|2026-10-21 起落地签重新开放 1 年，限仰光、内比都、曼德勒机场及泰缅指定陆路口岸；亦可办 28 天电子签；韩国政府禁行若开邦|2026 年新变化,区域禁行
Laos|free|30|30 天|免签 30 天；亦可在线申请 30 天电子签；韩国政府禁止前往金三角经济特区|区域禁行
Philippines|free|30|30 天|免签 30 天；亦可办 59 天电子签；行前须在线填 eTravel 电子申报；棉兰老部分岛屿禁行|eTravel 申报,区域禁行
Mongolia|free|90|90 天|「访问蒙古年」专项旅游免签 90 天，延至 2026-12-31；抵达后 48 小时内须在线登记|免签至 2026-12-31
Vietnam|free|45|45 天|单方面免签 45 天，有效期至 2028-03-14（越南政府第 44/NQ-CP 号决议）；部分机场要求行前在线申报|45 天至 2028-03-14
Azerbaijan|free|30|30 天|2026-07-01 至 2027-06-30 对韩国和日本临时免签，每次 30 天；平时可用电子签或机场自助机落地签；距亚美尼亚边界 5 公里内禁行|临时免签至 2027-06-30,2026 年新变化
Afghanistan|evisa|30|最长 30 天|可在线申请 30 天旅游电子签，须经喀布尔国际机场入境；韩国政府禁止公民前往|韩国政府禁行
Oman|free|14|14 天|免签 14 天不可延期；亦可申请 30 天电子签；须持酒店预订、返程机票与医疗保险|口径分歧
United Arab Emirates|free|90|30—90 天|多数口径为免签 30 天（可延期），部分资料按 90 天多次落地签口径；以口岸核准为准|口径分歧
South Korea|na|0|不适用|韩国护照签发国本籍，不适用境外签证要求分类|护照签发国
Maldives|voa|30|30 天|免费落地签 30 天；抵达前 96 小时内在线填 IMUGA 旅行申报|示意点,免费落地签
Malaysia|free|90|90 天|免签入境 90 天；行前须在线填马来西亚数字入境卡 MDAC|MDAC 申报
Lebanon|voa|30|1 个月|免费落地签 1 个月，可免费延 2 个月；须无以色列签证或印章；韩国政府禁止前往以色列边界 4 公里内及南部两省|免费落地签,区域禁行

Bhutan|evisa|90|90 天|须行前在线获批电子签，另缴可持续发展费 SDF 每人每晚 100 美元（2027-08-31 前美元支付优惠）|
Antarctica|na|0|不适用|无主权国家签证机关，南极考察与旅游须经出发国及南极条约体系相关许可|
eSwatini|free|30|30 天|持韩国普通护照免签入境 30 天|
Chile|free|90|90 天|持韩国普通护照免签入境 90 天|
Greenland|na|0|不适用（随丹麦口径）|格陵兰不属申根区，入境规则独立于丹麦；建议行前向丹麦驻韩使馆及格陵兰当局确认|随丹麦口径
Fr. S. Antarctic Lands|na|0|不适用|法属南部与南极领地，无常住居民与常规旅游签证口岸，不适用分类|

Northern Mariana Islands|eta|90|90 天（ESTA）|属美国免签计划覆盖区，须行前取得 ESTA（与美国本土一致）|示意点,随美国 ESTA
Tuvalu|voa|30|落地签|抵达时办理落地签，停留期以口岸核准为准|示意点
Kiribati|free|90|90 天|任意 12 个月内 90 天；护照须在离境后仍有效 6 个月|示意点
Micronesia|free|30|30 天|免签 30 天，须持有效护照、资金证明与续程机票|示意点
Papua New Guinea|evisa|60|60 天|须在线申请电子签，可在阿洛陶、芒特哈根、莫尔兹比港、拉包尔等指定机场办理|
Palau|voa|30|30 天|免费落地签 30 天，须持返程机票；可付费延期两次|示意点,免费落地签
Cook Islands|free|31|31 天|落地获发访客许可 31 天，不可延期|示意点
Solomon Is.|evisa|90|3 个月|可在线办电子签，或入境时获访客许可（任意 1 年内有效 3 个月）；另有 45 天口径|口径分歧
Fiji|free|120|4 个月|落地获发访客许可 4 个月，可延 2 个月|
New Caledonia|free|90|90 天|随法国海外属地口径，韩国护照免签停留 90 天|随法国口径
New Zealand|eta|90|3 个月（NZeTA）|须行前获批 NZeTA 并缴纳国际游客保护与旅游税 IVL；可使用 eGate|
Tonga|voa|31|31 天|免费落地签 31 天；须持返程机票、资金证明，护照有效期 6 个月|示意点,免费落地签
French Polynesia|free|90|90 天|随法国海外属地口径，韩国护照免签停留 90 天|示意点,随法国口径
Australia|eta|90|90 天（ETA 601）|须通过 Australian ETA App 申办 601 类电子旅行授权，12 个月多次、每次 90 天；可用 SmartGate|
Nauru|required|0|需提前办签|须行前向瑙鲁当局申请访客签证；另有预先安排落地签的简化程序|示意点,口径分歧
Vanuatu|free|120|120 天|抵达时获发 120 天旅游访客许可，不可延期（部分资料按落地签口径）|口径分歧
Niue|required|0|需提前办签|纽埃访客免签名单不含韩国，须行前向纽埃移民局申请访客签证；护照有效期 3 个月以上；部分资料按免签口径|示意点,口径分歧
Samoa|voa|90|90 天|抵达时免费获发 90 天访客许可，可延期；须持返程机票与住宿信息|示意点,免费落地签

Denmark|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Ukraine|free|90|90 天|任意 180 天内 90 天；战时入境口岸与规定可能临时调整|
Russia|free|60|60 天|韩俄互免签证，单次 60 天、任意 180 天内累计 90 天；免签入境建议提前 72 小时在 ruID 应用预登记；距乌克兰边界 30 公里及库尔斯克州禁行|免签 60 天,韩国护照独有,边境禁行
Bulgaria|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Croatia|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Iceland|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Liechtenstein|free|90|90 天|申根区任意 180 天内 90 天|示意点,申根 90/180
Hungary|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Macedonia|free|90|90 天|任意 180 天内 90 天|
Luxembourg|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
San Marino|free|90|30 天（本国）/ 90 天（申根过境）|本国停留 30 天，经意大利入境适用申根 90/180 规则|示意点,随申根口径
Serbia|free|90|90 天|任意 180 天内 90 天；泰国 2026-09-15 新规下塞尔维亚公民赴泰改办落地签，不影响韩国护照赴塞|
Austria|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Andorra|free|90|90 天|本国无签证要求，经法国或西班牙入境适用申根 90/180 规则|示意点,随申根口径
Greece|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Germany|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Italy|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Latvia|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Norway|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Czechia|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Moldova|free|90|90 天|任意 180 天内 90 天|
Monaco|free|90|90 天|适用法国申根 90/180 规则|示意点,随申根口径
Slovakia|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Slovenia|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Vatican|free|90|90 天|无独立签证机关，经意大利入境适用申根规则|示意点,随申根口径
Belgium|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
France|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Poland|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Bosnia and Herz.|free|90|90 天|任意 180 天内 90 天；部分第三方名录仍列需办签|口径分歧
Ireland|free|90|3 个月|非申根国家，免签停留由入境官核准，通常最多 3 个月|
Estonia|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Sweden|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Switzerland|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Belarus|free|30|30 天|须经明斯克等国际机场出入境，俄白航线不适用；亦可办 30 天免费电子签；距乌克兰边界 30 公里内禁行|边境禁行提示
Kosovo|free|90|90 天|免签停留 90 天，签证政策与欧盟对齐|
Lithuania|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Romania|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Finland|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
United Kingdom|eta|180|6 个月（UK ETA）|须行前在线申请 UK ETA，获批后每次可停留最多 6 个月|
Netherlands|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Portugal|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Spain|free|90|90 天|申根区任意 180 天内 90 天|申根 90/180
Albania|free|90|90 天|任意 180 天内 90 天|
Malta|free|90|90 天|申根区任意 180 天内 90 天|示意点,申根 90/180
Montenegro|free|90|90 天|持韩国普通护照免签入境 90 天|

Uruguay|free|90|90 天|持韩国普通护照免签入境 90 天|
Belize|free|90|90 天|持韩国普通护照免签入境 90 天；部分资料为 30 天口径|口径分歧
Canada|eta|180|6 个月（eTA）|乘机入境须行前申请 eTA；经陆路、巴士、火车或邮轮入境只需有效护照|
Guatemala|free|90|90 天|免签 90 天，可延期一次|
Ecuador|free|90|90 天|1 年内 90 天，可延一次 90 天|
Cuba|evisa|90|90 天|须行前在线申请电子签（e-Visa）；入境前另需填 D'Viajeros 申报表|
Colombia|free|90|90 天|免签 90 天，可延至 1 年内累计 180 天|
Costa Rica|free|90|90 天|免签停留 90 天；部分名录按 180 天口径，以口岸核准为准|口径分歧
Saint Lucia|free|42|6 周|免签停留 6 周（42 天）|示意点
Saint Kitts and Nevis|eta|90|3 个月（ETA）|须行前在线取得电子旅行授权|示意点
Guyana|free|30|30 天|持韩国普通护照免签入境 30 天|
Mexico|free|180|180 天|持韩国普通护照免签入境最多 180 天|
Dominica|free|180|6 个月|免签停留最多 6 个月|示意点
Dominican Rep.|free|90|90 天|免签 90 天，可在线延至 120 天；行前须填电子入境卡|电子入境卡
Venezuela|free|90|90 天|空中入境免签停留 90 天|
Antigua and Barbuda|free|180|6 个月|免签停留最多 6 个月|示意点
Nicaragua|free|90|90 天|持韩国普通护照免签入境 90 天|
Bahamas|free|90|3 个月|免签停留 3 个月|
Barbados|free|90|3 个月|免签停留 3 个月（以口岸核准为准）|示意点
Paraguay|free|30|30 天|持韩国普通护照免签入境 30 天|
Panama|free|90|90 天|持韩国普通护照免签入境 90 天|
Brazil|free|90|90 天|每次最多 90 天，每历年累计不超过 180 天|
Grenada|free|90|3 个月|免签停留 3 个月|示意点
Puerto Rico|eta|90|90 天（ESTA）|随美国免签计划口径，须行前取得 ESTA|非主权属地,随美国 ESTA
Honduras|free|90|3 个月|免签停留 3 个月（部分核验站尚未完成官方复核）|口径分歧
Haiti|free|90|3 个月|免签停留 90 天；韩国政府自 2024-05-01 起禁止公民前往|韩国政府禁行
Jamaica|free|90|90 天|持韩国普通护照免签入境 90 天|
Trinidad and Tobago|free|90|90 天|免签停留 90 天|
Bolivia|free|90|90 天|多数官方口径为免签 90 天，另有落地签与需办签口径|口径分歧
Falkland Is.|required|0|需提前办签|福克兰群岛入境政策独立于英国 ETA，建议行前向群岛政府及英国驻韩使馆确认|非主权属地,随英国口径
Peru|free|90|90 天|免签 90 天，可延一次，365 天内累计不超过 180 天；部分资料为 180 天口径|口径分歧
United States of America|eta|90|90 天（ESTA）|须持含电子芯片的韩国护照并在行前获批 ESTA，免签计划 VWP 上限 90 天|
Suriname|free|90|90 天|免签 90 天，但每次入境前须在线缴纳 50 美元/欧元入境费并出示凭证；部分核验站归为电子授权|须购入境费,口径分歧
El Salvador|free|90|3 个月|免签停留 3 个月；部分资料按 180 天口径|口径分歧
Argentina|free|90|90 天|持韩国普通护照免签入境 90 天|

Central African Rep.|required|0|需提前办签|须行前办妥签证；韩国政府提示安全原因勿前往|韩国政府禁行
Uganda|evisa|0|需在线申请|须行前在线申请电子签|
Chad|evisa|30|30 天|须行前在线申请电子签，停留 30 天|
Cape Verde|voa|30|30 天|萨尔、博阿维斯塔、圣维森特、圣地亚哥等国际机场落地签，约 25 欧元|示意点
Gambia|required|0|需提前办签|须提前获冈比亚移民局入境许可并在使馆办签|
Guinea|evisa|90|90 天|须行前在线申请电子签，并持国际疫苗接种证明|
Guinea-Bissau|voa|90|90 天|所有国家护照持有人均可在指定口岸获最长 90 天落地签|
Congo|required|0|需提前办签|须行前向刚果（布）使馆申请签证；2027-01-01 起将推出电子签|
Dem. Rep. Congo|evisa|7|7 天|须行前在线申请短期电子签，停留 7 天；韩国政府禁行北基伍与南基伍省|区域禁行
Libya|evisa|0|需在线申请|须有担保人或旅行社方可签发电子签；韩国政府自 2014 年起禁行|韩国政府禁行
Liberia|evisa|90|3 个月（e-VOA）|须在线申办电子落地签，停留 3 个月，护照有效期 6 个月以上|
Ghana|evisa|90|90 天|须行前在线申请电子签，停留 90 天|
Gabon|evisa|90|90 天|须行前在线申请电子签，并经利伯维尔国际机场入境|
S. Sudan|evisa|0|需在线申请|可在线办理 30 天单次（100 美元）、90 天多次（200 美元）或 180 天多次（350 美元）电子签，须打印授权书|
South Africa|free|30|30 天|持韩国普通护照免签入境 30 天；部分资料按 90 天口径|口径分歧
Botswana|free|90|90 天|任意 1 年内 90 天|
Rwanda|voa|30|30 天|落地签或电子签 30 天；亦可使用肯尼亚/乌干达签发的东非旅游签证|
Eritrea|required|0|需提前办签|须行前办妥签证|
Djibouti|evisa|90|90 天|可在线办电子签或指定口岸落地签，短期 15—90 天单次|口径分歧
Cameroon|evisa|30|30 天|须行前在线申请电子签|
Sao Tome and Principe|free|15|15 天|免签 15 天，可延至 90 天|示意点
Tanzania|voa|90|90 天|落地签或电子签 90 天（普通访客签证）|
Egypt|voa|30|30 天|指定口岸落地签或在线电子签，停留 30 天|
Ethiopia|voa|90|30 / 90 天|落地签与电子签仅限亚的斯亚贝巴博莱国际机场入境|
Senegal|free|90|90 天|持韩国普通护照免签入境 90 天|
Sierra Leone|voa|30|30 天|可在线获批电子签，抵达时签发，亦可指定口岸落地签，单次 30 天|
Seychelles|eta|90|3 个月|须行前在线申请电子边境系统（EBS）授权，10 欧元；上传住宿确认|示意点
Togo|evisa|15|15 天|须行前在线申请 15 天电子签|
Angola|free|30|30 天|每次 30 天、每历年旅游不超过 90 天；须持返程机票、酒店确认与国际疫苗接种证明|
Nigeria|evisa|30|30 天|须行前在线申请电子签|
Niger|required|0|需提前办签|须行前办签；韩国政府自 2025-11-08 起禁止公民前往尼亚美以外地区|韩国政府禁行
Burkina Faso|evisa|30|30 天|须行前在线申请电子签|
Burundi|voa|30|1 个月|布琼布拉国际机场及所有陆路口岸均可办落地签|
Morocco|free|90|3 个月|持韩国普通护照免签停留 3 个月|
Mauritania|evisa|30|30 天|须行前在线申请电子签，或仅在努瓦克肖特国际机场办理落地签|
Mauritius|free|90|90 天|持韩国普通护照免签入境 90 天|示意点
Réunion|free|90|90 天|法属留尼汪随法国海外省口径，免签停留 90 天|示意点,随法国口径
Zimbabwe|voa|90|3 个月|落地签或电子签，单次 3 个月|
Comoros|voa|45|45 天|莫罗尼机场落地签 45 天，可续，费用 15,000 科摩罗法郎|示意点
Côte d'Ivoire|evisa|90|3 个月|须行前在线申请电子签，并经阿比让费利克斯·乌弗埃-博瓦尼机场入境|
Tunisia|free|90|90 天|持韩国普通护照免签入境 90 天|
Somalia|evisa|30|30 天|须行前在线申请电子签；韩国政府自 2007 年起禁止公民前往|韩国政府禁行
Somaliland|evisa|30|30 天|按索马里母国电子签口径着色；实际入境以当地口岸规定为准|按索马里口径
Namibia|voa|90|90 天|霍齐亚·库塔科国际机场、沃尔维斯湾等指定口岸落地签或电子签，每历年最多 90 天|
Kenya|eta|90|90 天|须行前至少 3 天申请电子旅行授权 eTA，费用 32.5 美元；需酒店预订证明|
Sudan|required|0|需提前办签|须提前办妥签证；韩国政府自 2023-04-29 起因内战禁行|韩国政府禁行
Mozambique|eta|30|30 天|须至少出发前 48 小时在官方平台注册 ETA 并缴 48 美元；亦可办 ≤90 天电子签|
Lesotho|free|60|14—90 天（口径分歧）|官方资料列免签 60 天，另有 14 天与 90 天口径，以口岸核准为准|口径分歧
W. Sahara|na|0|不适用|争议地区，无独立签证分类，按站内合规底图口径处理|
Benin|evisa|30|30 天|须行前在线申请电子签，并持国际疫苗接种证明|
Zambia|free|90|90 天|任意 12 个月内 90 天|
Eq. Guinea|evisa|30|30 天|须行前在线申请电子签|
Algeria|required|0|需提前办签|须行前办签；参加获批旅行社组织的南部撒哈拉旅游团可获最长 30 天落地签；护照含以色列签证/印章可能被拒|
Malawi|voa|30|30 天|指定口岸落地签或在线电子签，停留 30 天|
Madagascar|voa|90|90 天|落地签或电子签 90 天，61—90 天档签证费 59 美元|
Mali|required|0|需提前办签|须行前办签；韩国政府自 2025-11-04 起因安全威胁全国禁行|韩国政府禁行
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
    # 标出韩国护照签发国位置
    kr = next((r for r in records if r["name"] == "South Korea"), None)
    kr_mark = ""
    if kr:
        kx, ky = proj(kr["lng"], kr["lat"])
        kr_mark = (
            f'<circle cx="{kx}" cy="{ky}" r="7" fill="none" stroke="#f8fafc" stroke-width="1.4"/>'
            f'<circle cx="{kx}" cy="{ky}" r="2.6" fill="#f8fafc"/>'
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
<text x="32" y="72" fill="#f3f7fb" font-family="sans-serif" font-size="28" font-weight="700">韩国护照免签地图 · 免签、电子签与停留天数</text>
<text x="32" y="90" fill="#91a6bc" font-family="sans-serif" font-size="12">免签 / 免签加电子授权 / 落地签 / 电子签 / 需办签六色填色 · 停留天数分级一键切换  |  数据截至 2026-12-24</text>
<g>{"".join(paths)}</g>
{kr_mark}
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

    banned = [r["nameZh"] for r in records if "韩国政府禁行" in r["badges"]]
    data = {
        "meta": {
            "updated": "2026-12-24",
            "sceneCount": len(base["features"]),
            "markerCount": len(markers["features"]),
            "totalCount": len(records),
            "counts": dict(counts),
            "regionStats": {k: dict(v) for k, v in region_stats.items()},
            "visaFreeTotal": counts["free"] + counts["eta"] + counts["voa"],
            "travelBanCount": len(banned),
            "official": {
                "henley": "Henley Passport Index 2026 第 2 位，188 个免签/落地签/ETA 目的地（与日本、阿联酋并列；维基百科另引 187 个 / 第 3 位口径）",
                "visafreemap": "VisaFreeMap 2026-12-18：248 个目的地中 146 纯免签 + 22 ETA + 26 落地签 = 194 无需行前办签，20 电子签 + 34 需办签；列全球第 5 位",
                "whatsvisa": "WhatsVisa 2026-08-02：135 免签 + 37 落地签 + 16 ETA + 23 电子签 + 15 需办签；Henley 口径 188",
                "travelBans": "韩国政府旅行禁令覆盖 " + str(len(banned)) + " 个本图对象：" + "、".join(banned),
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
    print("[build_korea_visa_map] 国界面", len(base["features"]), "示意点",
          len(markers["features"]), "合计", len(records))
    print("  类别统计:", dict(counts))
    print("  停留天数分级:", dict(Counter(r["band"] for r in records)))
    print("  无需行前办签合计（免签+电子授权+落地签）:", data["meta"]["visaFreeTotal"])
    print("  韩国政府旅行禁令对象:", len(banned), "个")


if __name__ == "__main__":
    main()
