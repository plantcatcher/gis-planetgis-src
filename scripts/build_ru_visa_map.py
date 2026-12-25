#!/usr/bin/env python3
"""构建「俄罗斯护照全球通行版图：免签、电子授权与落地签」数据资产。

输出：
  public/maps/ru-visa-free/data/countries.geojson —— 176 面全球国界（注入俄罗斯护照签证属性）
  public/maps/ru-visa-free/data/markers.geojson   —— 32 个微型国家/岛国示意点
  public/maps/ru-visa-free/data/visa.json         —— 分类图例、停留天数分级、统计与 208 条逐国记录
  public/maps/ru-visa-free/cover.svg              —— 960×540 矢量封面

数据口径（截至 2026-12-25）：
  Wikipedia《Visa requirements for Russian citizens》（2026 年普通护照旅游目的口径，
  含独联体与欧亚经济联盟流动安排、拒入限制、俄政府旅行建议与特殊限制）、
  allaboutvisas.com（2026-12-22 核验的 198 目的地逐国分类与 2025—2026 政策变动）、
  world-visas.com（2026-06-14 Passport Index 开放数据 + 官方清单核验）、
  Henley Passport Index 2026（俄罗斯第 44 位，112 个免签/落地签目的地）
  与中国国家移民管理局公告交叉核验。

合规：底图复用站内统一 Natural Earth 110m 国界（台湾按一个中国原则并入中国面），
      中国香港、中国澳门、中国台湾统一表述为中国不同地区，不加载任何第三方瓦片。
"""

import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE_DIR = ROOT / "public/maps/china-visa-free"
OUT_DIR = ROOT / "public/maps/ru-visa-free/data"

CATS = [
    {"key": "free", "label": "免签入境", "short": "免签", "color": "#10b981",
     "desc": "持俄罗斯普通护照即可短期入境，无需行前电子授权；独联体与欧亚经济联盟内另有自由流动安排，具体停留期以口岸核准为准。"},
    {"key": "eta", "label": "免签 + 电子授权", "short": "免签·ETA", "color": "#38bdf8",
     "desc": "免办签证但须行前取得电子旅行授权，如韩国 K-ETA、以色列 ETA、墨西哥 SAE、肯尼亚 eTA、斯里兰卡 ETA、莫桑比克 ETA 等。"},
    {"key": "voa", "label": "落地签", "short": "落地签", "color": "#f59e0b",
     "desc": "抵达指定口岸现场办理，需备照片、现金或电子支付、返程机票；部分口岸需提前在线填表或持邀请函。"},
    {"key": "evisa", "label": "电子签", "short": "电子签", "color": "#fb7185",
     "desc": "须行前在线申请电子签证或电子落地签，仍属签证，不能与「持照即入」的免签混为一谈。"},
    {"key": "required", "label": "需提前办签", "short": "需办签", "color": "#64748b",
     "desc": "须在出发前向目的地使领馆或指定签证中心申请相应类别签证；欧美、日本与大洋洲主要目的地集中于此。"},
    {"key": "na", "label": "不适用 / 拒入", "short": "不适用", "color": "#334155",
     "desc": "俄罗斯本国、无常住居民或常规旅游口岸的南极属地、争议地区，以及禁止俄罗斯公民以旅游等目的入境的限制对象。"},
]

DAY_BANDS = [
    {"key": "d365", "label": "≥180 天（含无限期）", "short": "≥180 天", "color": "#0f766e", "min": 180,
     "desc": "白俄罗斯依《联盟国家条约》可无限期居留；格鲁吉亚免签 1 年；亚美尼亚、秘鲁、萨尔瓦多 180 天，墨西哥电子许可 180 天。"},
    {"key": "d90", "label": "90—179 天", "short": "90—179 天", "color": "#14b8a6", "min": 90,
     "desc": "独联体与欧亚经济联盟多国 90 天、斐济与瓦努阿图 120 天、加勒比与拉美多国 90 天，以及申根签证常见 90/180 档。"},
    {"key": "d30", "label": "30—89 天", "short": "30—89 天", "color": "#5eead4", "min": 30,
     "desc": "中国 30 天免签、泰国 30 天、土耳其 60 天、越南 45 天、马来西亚 30 天，以及多国 30 天落地签与电子签。"},
    {"key": "d1", "label": "1—29 天", "short": "1—29 天", "color": "#fde047", "min": 1,
     "desc": "文莱 14 天、阿曼 14 天、中国香港 14 天、圣多美和普林西比 15 天、多米尼克 21 天等短停目的地。"},
    {"key": "d0", "label": "无免签 / 不适用", "short": "无免签", "color": "#334155", "min": -1,
     "desc": "需提前办签、拒入限制与不适用对象，以及官方未注明固定停留天数的少数免签目的地。"},
]

SOURCES = [
    "Wikipedia《Visa requirements for Russian citizens》（2026 年俄罗斯普通护照旅游目的口径，含独联体 / 欧亚经济联盟流动安排、爱沙尼亚等 5 国拒入限制、俄政府旅行建议与特殊限制）",
    "allaboutvisas.com（核验至 2026-12-22）：198 个目的地中 78 免签 + 8 ETA + 26 落地签 = 112 无需行前办签，另 27 电子签 + 59 需办签；联合第 79 位",
    "world-visas.com（2026-06-14 Passport Index 开放数据 + 官方清单核验）：81 免签 + 31 落地签 + 7 ETA = 119 无需行前办签，18 电子签 + 61 需办签；第 33 位",
    "Henley Passport Index 2026：俄罗斯列第 44 位，112 个免签或落地签目的地；俄罗斯与土耳其是仍需前往欧盟、美国、英国、加拿大办签的最高排名护照",
    "中国国家移民管理局公告：俄罗斯普通护照持有人来华经商、旅游、探亲访友、交流访问、过境免签停留 30 天，政策施行至 2028-12-31；俄方同步延长对中国公民免签",
    "2025—2026 年政策变动：中国自 2025-09-15 起免签 30 天；吉尔吉斯斯坦自 2025-12-31 起明确 90 天；沙特阿拉伯自 2026-05-11 起免签 90 天；斯里兰卡自 2026-05-25 起改 ETA；加纳自 2026-05-25 起改电子签；所罗门群岛自 2026-09-07 起改电子签；泰国自 2026-09-15 起由 60 天缩至 30 天；黑山自 2026-11-01 起由免签改为需办签",
    "签证与入境政策随时调整，本图仅作地理科普与出行初筛；出行前请务必以目的地移民机关、使领馆及俄罗斯外交部最新公告为准",
]

DISCLAIMER = (
    "按一个中国原则，中国台湾并入中国面；中国香港、中国澳门、中国台湾均为中国不同地区，"
    "本图在各地区入境口径中分别列明停留天数，不涉及主权表述。"
    "底图不加载任何第三方瓦片，微型国家与岛国以示意点呈现。"
    "爱沙尼亚、拉脱维亚、立陶宛、芬兰、捷克自 2022 年起限制俄罗斯公民以旅游、商务、体育或文化目的入境，"
    "本图单列为「不适用 / 拒入」；俄罗斯外交部另对阿富汗、伊拉克、泰国、波兰、摩尔多瓦等发布出行风险提示，"
    "已在详情卡标签中标注；签证与入境政策随时调整，出行前请以目的地官方及俄罗斯外交部最新公告为准。"
)

# 逐国俄罗斯普通护照签证要求（旅游目的，短期停留）
# 格式：name|cat|stayDays|stay|note|badges(逗号分隔)
# 停留天数口径：免签与电子授权按最长短期停留；落地签/电子签按常见签发停留期；需办签、拒入与不适用记 0。
RAW_ROWS = """
Timor-Leste|voa|30|30 天|帝力国际机场或帝力海港办理落地签，旅游 30 美元；并非所有入境点可办|
China|free|30|30 天|2025-09-15 至 2028-12-31 免签 30 天，适用经商、旅游、探亲访友、交流访问与过境；另有 240 小时过境免签、24 小时机场过境免签、邮轮团体与绥芬河/黑河等地方安排。中国香港免签 14 天、中国澳门免签 30 天、中国台湾地区须另办手续，均为中国不同地区的入境口径|2025 年新变化,240h 过境免签,港澳台分别 14/30 天
Uzbekistan|free|90|90 天|免签 90 天；乌兹别克斯坦与俄罗斯同属欧亚经济联盟，人员往来密集|
Yemen|required|0|需提前办签|须提前办妥也门签证；俄罗斯政府因安全原因建议公民勿前往|俄外交部风险提示
Armenia|free|180|180 天|一年累计免签 180 天；俄罗斯公民可持俄罗斯国内身份证入境，属欧亚经济联盟自由流动安排|欧亚经济联盟,可用俄国内身份证
Israel|eta|90|90 天（ETA-IL）|免办签证但须行前在线获批电子旅行授权 ETA-IL，停留 90 天|需行前 ETA-IL
Iraq|evisa|30|30 天（电子签）|须行前在线申请电子签，停留 30 天；俄罗斯政府因安全原因建议公民勿访问|俄外交部风险提示
Iran|voa|30|30 天|5—50 人认证旅行团免签 15 天；至少提前两天在伊朗外交部电子签网站申请并出示提交通知，可在机场获落地签；基什岛与格什姆岛免签 14 天；护照含近 12 个月以色列签证或印章者拒入|
N. Cyprus|free|90|90 天|按北塞浦路斯单边免签口径停留 90 天；属未承认地区，实际入境以当地口岸为准|未承认地区,口径分歧
Qatar|voa|30|30 天|抵达多哈等口岸办理落地签 30 天，须持返程机票与住宿证明|
India|evisa|30|30 天（e-Visa）|须行前在线申请电子旅游签，限 32 个指定机场与 5 个指定海港入境，每历年最多 2 次；巴基斯坦裔或有相关血统者不可申请电子签|仅限指定口岸
Indonesia|voa|30|30 天|可提前在线办 e-VOA 或指定口岸落地签 30 天，可延一次 30 天|
Syria|evisa|30|30 天（电子签）|须行前在线申请电子签；部分资料列落地签口径，出行前须核对官方公告|口径分歧
Kyrgyzstan|free|90|90 天|任意 180 天内免签 90 天；俄罗斯公民可持俄罗斯国内身份证入境，属欧亚经济联盟安排|2025 年新变化,欧亚经济联盟,可用俄国内身份证
Kazakhstan|free|90|90 天|任意 180 天内免签 90 天；俄罗斯公民可持俄罗斯国内身份证入境，属欧亚经济联盟安排|欧亚经济联盟,可用俄国内身份证
Turkmenistan|required|0|需提前办签|须经土库曼斯坦国家移民局预先核准邀请函方可入境|
Turkey|free|60|60 天|免签 60 天；土耳其与俄罗斯互免签证，是俄罗斯公民前往地中海与西亚方向的高频目的地|
Tajikistan|free|90|90 天|免签 90 天；属独联体与欧亚经济联盟范围，人员往来密切|独联体
Cyprus|required|0|需提前办签|须提前办妥申根签证；持有效申根签证者按统一规则停留|
Bangladesh|voa|30|30 天|达卡等国际机场办理落地签 30 天，须持邀请函或酒店订单与返程机票|
Nepal|voa|90|90 天|特里布万国际机场可办落地签，旅游 15/30/90 天；须备照片与美元现金|
Palestine|free|90|90 天|按巴勒斯坦单边免签口径停留 90 天；实际入境须经由以色列口岸并受其边检规则约束|口径分歧
Pakistan|free|90|90 天|免签 90 天；在线签证门户对部分情形仍要求预先申请，建议出行前核对|口径分歧
Bahrain|voa|30|30 天|机场落地签 30 天，可付费延期；亦可通过电子签渠道申请|
Brunei|free|14|14 天|免签 14 天；须持有效护照与续程机票|
Sri Lanka|eta|30|30 天|自 2026-05-25 起由落地签改为行前在线取得 ETA，停留 30 天|2026 年新变化,需行前 ETA
Singapore|evisa|30|30 天|须行前通过授权机构申请电子签，停留 30 天；抵境前另须在线提交 SG Arrival Card|抵达前申报,示意点
Japan|required|0|需提前办签|须提前向日本使领馆或指定代办机构申请短期签证；2022 年后对俄罗斯公民审核趋严|
North Korea|required|0|需提前办签|旅游目的须持朝鲜旅行公司签发的旅行授权，独立旅行者须全程配导游|
Cambodia|voa|30|30 天|金边、暹粒等口岸办理落地签 30 天，亦可提前在线办电子签|
Georgia|free|365|1 年|免签停留 1 整年，须持有效护照；是俄罗斯护照普通免签期最长的目的地之一|最长免签 1 年
Saudi Arabia|free|90|90 天|自 2026-05-11 起对俄罗斯公民免签 90 天；此前为落地签或电子签口径|2026 年新变化
Thailand|free|30|30 天|自 2026-09-15 起由 60 天单方免签缩至 30 天，并须提交 TDAC 电子入境卡；非乘飞机入境每年最多 2 次|2026 年政策收紧,TDAC 电子入境卡
Kuwait|evisa|30|30 天|签证制度于 2026 年 11 月简化，可在线申请电子签或于指定口岸办理落地签；部分资料列需办签|口径分歧,2026 年新变化
Jordan|free|30|30 天|自 2025-08-18 起免签 30 天；须持有效护照与返程机票|2025 年新变化
Myanmar|free|30|30 天|免签 30 天；电子签另分旅游 28 天与商务 70 天，须经指定机场或陆路口岸入境|
Laos|free|30|30 天|免签 30 天；亦可在线办电子签|
Philippines|free|30|30 天|免签 30 天；抵境前须在线填报 eTravel 电子入境申报|eTravel 申报
Mongolia|free|30|30 天|免签 30 天；属独联体周边高频陆路往来目的地|独联体
Vietnam|free|45|45 天|免签 45 天；越南对俄罗斯公民单方免签，富国岛另有 30 天免签安排|
Azerbaijan|free|90|90 天|一个日历年内免签 90 天；亚美尼亚裔可能被拒入境，属独联体范围|独联体
Afghanistan|required|0|需提前办签|须提前办签；持俄罗斯境外长期居留者等特定情形可在喀布尔机场申请条件电子签 30 天；俄罗斯政府因安全原因建议公民勿访问|俄外交部风险提示
Oman|free|14|14 天|免签 14 天；另可在线申请 30 天电子签|
United Arab Emirates|free|90|90 天|免签 90 天；须持有效护照与返程机票|
South Korea|eta|60|60 天（K-ETA）|免办签证但须行前在线获批 K-ETA，单次 60 天、任意 180 天累计不超过 90 天，批准后 3 年有效|需行前 K-ETA
Maldives|free|90|90 天|免签 90 天；抵境前须在线提交入境申报卡|抵达前申报,示意点
Malaysia|free|30|30 天|免签 30 天；抵境前须在线提交 MDAC 抵达卡|MDAC 抵达卡
Lebanon|voa|30|30 天|贝鲁特国际机场等口岸免费落地签 1 个月，可延 2 个月；护照须无以色列签证或印章，并持当地地址与不可退返程机票|以色列印章拒入
Bhutan|evisa|90|90 天（电子签）|须经不丹注册旅行社预订并在线申请电子签，缴纳可持续发展费 SDF；具体费率以官方公告为准|
Antarctica|na|0|特别许可|无主权国家签证机关，南极考察与旅游须经出发国及南极条约体系相关许可|特别许可
eSwatini|free|30|30 天|免签 30 天，可再申请延长总计 30 天|
Chile|free|90|90 天|免签 90 天，可付费再延长 90 天|
Greenland|required|0|需提前办签|属丹麦自治领地，须提前办妥丹麦申根签证；不包含格陵兰本地居留许可|
Fr. S. Antarctic Lands|na|0|特别许可|法属南部与南极领地，无常住居民与常规旅游签证口岸，须特别许可|特别许可
Northern Mariana Islands|required|0|需提前办签|属美国属地并适用美国签证政策，俄罗斯公民不属免签计划范围，须行前办妥美国签证|美国属地
Tuvalu|voa|30|30 天|富纳富提国际机场落地签 30 天，须持返程机票|示意点
Kiribati|free|90|90 天|任意 12 个月内免签 90 天；须持续程机票|示意点
Micronesia|free|30|30 天|免签 30 天，可申请延期至 60 天|示意点
Papua New Guinea|eta|30|30 天|须行前在线申请电子旅行授权，停留 30 天；部分资料列电子签口径|需行前在线许可,口径分歧
Palau|free|30|30 天|免签 30 天；须持返程机票|示意点
Cook Islands|free|31|31 天|免签 31 天；抵境填报入境卡并获访客许可，须持续程机票与资金证明|示意点
Solomon Is.|evisa|90|3 个月（电子签）|自 2026-09-07 起由落地签改为在线申请电子签，停留 3 个月|2026 年新变化
Fiji|free|120|4 个月|免签 4 个月（120 天）；须持返程机票|
New Caledonia|required|0|需提前办签|属法国海外属地，须提前办妥法国申根签证|
New Zealand|required|0|需提前办签|须提前申请访客签证；俄罗斯公民不适用新西兰电子旅行授权 NZeTA|
Tonga|voa|31|31 天|富阿阿莫图国际机场落地签 31 天，须持返程机票|示意点
French Polynesia|required|0|需提前办签|属法国海外属地，须提前办妥法国申根签证|法属海外属地,示意点
Australia|required|0|需提前办签|须行前在线申请 600 类访客电子签；澳大利亚公民赴俄亦须办签|
Nauru|free|90|90 天|免签 90 天；须持有效护照与返程机票|示意点
Vanuatu|free|120|120 天|免签 120 天；须持返程机票|
Niue|free|30|30 天|免签 30 天；须持有效护照、返程机票与资金证明|示意点
Samoa|free|90|90 天|免签 90 天；抵境签发访客许可|示意点
Denmark|required|0|需提前办签|须提前办妥申根签证；申根区规则允许持签者在任意 180 天内累计停留 90 天|
Ukraine|required|0|需提前办签|须提前办妥签证；俄乌冲突背景下跨境通行受特别限制，请以双方官方公告为准|
Russia|na|0|护照签发国|俄罗斯护照签发国，俄罗斯公民出入境不受签证要求约束|护照签发国
Bulgaria|required|0|需提前办签|须提前办妥申根签证；保加利亚已加入申根区|
Croatia|required|0|需提前办签|须提前办妥申根签证；克罗地亚已加入申根区|
Iceland|required|0|需提前办签|须提前办妥申根签证；冰岛属申根区但非欧盟成员国|
Liechtenstein|required|0|需提前办签|须提前办妥申根签证；列支敦士登无机场，实际入境须经瑞士或奥地利|示意点
Hungary|required|0|需提前办签|须提前办妥申根签证；匈牙利属申根与欧盟成员国|
Macedonia|required|0|需提前办签|须提前办妥北马其顿签证；持有有效申根签证者可免签停留 15 天|
Luxembourg|required|0|需提前办签|须提前办妥申根签证；卢森堡属申根区|
San Marino|required|0|需提前办签|须提前办妥意大利申根签证；圣马力诺无自有机场，实际经意大利入境|示意点
Serbia|free|30|30 天|免签 30 天；须持有效护照，塞尔维亚未加入欧盟与申根区|
Austria|required|0|需提前办签|须提前办妥申根签证；奥地利属申根区|
Andorra|required|0|需提前办签|按需多次入境申根签证口径处理；安道尔无自有机场，实际入境须经法国或西班牙|口径分歧,示意点
Greece|required|0|需提前办签|须提前办妥申根签证；希腊属申根区|
Germany|required|0|需提前办签|须提前办妥申根签证；德国为申根区核心签发国之一|
Italy|required|0|需提前办签|须提前办妥申根签证；意大利属申根区|
Latvia|na|0|拒入限制|自 2022-09-19 起禁止俄罗斯公民以旅游、商务、体育或文化目的入境；持有效申根签证亦不豁免该限制|拒入限制
Norway|required|0|需提前办签|须提前办妥申根签证；挪威属申根区但非欧盟成员国|
Czechia|na|0|拒入限制|自 2022-10-25 起禁止俄罗斯公民以旅游、体育或文化目的入境|拒入限制
Moldova|free|90|90 天|免签 90 天；摩尔多瓦外交部对俄方旅行提示提出异议，边境检查可能延长，出行前请核对官方公告|俄外交部风险提示
Monaco|required|0|需提前办签|须提前办妥法国申根签证；摩纳哥与法国开放边境|示意点
Slovakia|required|0|需提前办签|须提前办妥申根签证；斯洛伐克属申根区|
Slovenia|required|0|需提前办签|须提前办妥申根签证；斯洛文尼亚属申根区|
Vatican|required|0|需提前办签|须提前办妥意大利申根签证；梵蒂冈无独立边境检查，经意大利入境|示意点
Belgium|required|0|需提前办签|须提前办妥申根签证；比利时属申根区|
France|required|0|需提前办签|须提前办妥申根签证；法国属申根区|
Poland|required|0|需提前办签|须提前办妥申根签证；俄罗斯外交部 2026-01 发布出行风险提示，指称俄籍公民在波兰面临骚扰与执法风险|俄外交部风险提示
Bosnia and Herz.|free|30|30 天|免签 30 天；须持有效护照与返程机票|
Ireland|required|0|需提前办签|须提前办妥爱尔兰签证；爱尔兰不属申根区|
Estonia|na|0|拒入限制|自 2022-09-19 起禁止俄罗斯公民以旅游、商务、体育或文化目的入境|拒入限制
Sweden|required|0|需提前办签|须提前办妥申根签证；瑞典属申根区|
Switzerland|required|0|需提前办签|须提前办妥申根签证；瑞士属申根区但非欧盟成员国|
Belarus|free|999|无限期（联盟国家自由流动）|依俄白《联盟国家条约》，俄罗斯公民可凭俄罗斯国内身份证入境并无限期生活、工作与学习，享有与白俄罗斯公民相近的待遇|独联体,无限期居留,可用俄国内身份证
Kosovo|required|0|需提前办签|须提前办妥科索沃签证；持有有效多次入境申根签证者可按特定条件免签入境|
Lithuania|na|0|拒入限制|自 2022-09-19 起禁止俄罗斯公民以旅游、商务、体育或文化目的入境|拒入限制
Romania|required|0|需提前办签|须提前办妥申根签证；罗马尼亚已加入申根区|
Finland|na|0|拒入限制|自 2022-09-30 起禁止俄罗斯公民以旅游目的入境；芬俄陆路口岸亦长期受限|拒入限制
United Kingdom|required|0|需提前办签|须提前办妥英国标准访客签证；英国不属申根区，与欧盟签证互不通用|
Netherlands|required|0|需提前办签|须提前办妥申根签证；荷兰属申根区|
Portugal|required|0|需提前办签|须提前办妥申根签证；葡萄牙属申根区|
Spain|required|0|需提前办签|须提前办妥申根签证；西班牙属申根区|
Albania|evisa|90|90 天（电子签）|须行前在线申请电子签，停留 90 天；持有效美国、英国或申根签证者可免签 90 天|
Malta|required|0|需提前办签|须提前办妥申根签证；马耳他属申根区|示意点
Montenegro|required|0|需提前办签|自 2026-11-01 起由免签 30 天改为需提前办签；此前长期是俄罗斯公民在欧洲少有的免签目的地|2026 年政策收紧
Uruguay|free|90|90 天|免签 90 天；须持有效护照与返程机票|
Belize|free|90|90 天|免签 90 天；须持续程机票与资金证明|
Canada|required|0|需提前办签|须提前办妥加拿大访客签证；持美国永久居民卡者可免签入境|
Guatemala|free|90|90 天|免签 90 天，可申请延长 90 天|
Ecuador|free|90|90 天|免签 90 天，可申请延期|
Cuba|free|90|90 天|免签 90 天；须持有效护照与返程机票|
Colombia|free|90|90 天|免签 90 天；1 年期内可延长至 180 天|
Costa Rica|free|30|30 天|免签 30 天；须持返程机票与资金证明|
Saint Lucia|free|42|42 天|免签 42 天（约 6 周）|示意点
Saint Kitts and Nevis|eta|90|3 个月（ETA）|须行前在线取得电子旅行授权 ETA，停留 3 个月|需行前 ETA,示意点
Guyana|free|90|90 天|免签 90 天；须持有效护照与返程机票|
Mexico|eta|180|180 天（SAE）|须行前在线取得电子旅行授权 SAE，仅限乘飞机入境，停留 180 天；持有效加拿大、日本、美国、英国或申根签证者可免签 180 天|需行前 SAE,空路限定
Dominica|free|21|21 天|免签 21 天；须持返程机票|示意点
Dominican Rep.|free|30|30 天|免签 30 天；部分资料列 90 天口径，以口岸核准为准|口径分歧
Venezuela|free|90|90 天|免签 90 天；须持有效护照与返程机票|
Antigua and Barbuda|free|90|90 天|免签 90 天（部分资料列 6 个月口径）|口径分歧,示意点
Nicaragua|free|90|90 天|免签 90 天；须持返程机票与资金证明|
Bahamas|free|90|90 天|免签 3 个月（90 天），可申请延期|
Barbados|free|90|90 天|免签 90 天（部分资料列 28 天口径，出行前须核对）|口径分歧,示意点
Paraguay|free|90|90 天|免签 90 天；须持有效护照与返程机票|
Panama|free|90|90 天|免签 90 天；须持返程机票与资金证明|
Brazil|free|90|90 天|免签 90 天，可再申请延长 90 天|
Grenada|free|90|90 天|免签 3 个月（90 天）|示意点
Puerto Rico|required|0|需提前办签|属美国属地并适用美国签证政策，俄罗斯公民须行前办妥美国签证|美国属地
Honduras|free|90|90 天|免签 3 个月（90 天）|
Haiti|free|90|90 天|免签 3 个月（90 天）；当地安全形势不稳，出行前请核对官方提示|
Jamaica|free|90|90 天|免签 90 天；须持返程机票|
Trinidad and Tobago|free|90|90 天|免签 90 天；须持有效护照与返程机票|
Bolivia|free|90|90 天|任意 180 天内免签 90 天|
Falkland Is.|required|0|需提前办签|属英国海外领地，须提前办妥英国签证并确认领地入境许可|英国海外领地
Peru|free|180|180 天|免签 180 天；须持有效护照与续程机票|
United States of America|required|0|需提前办签|须提前办妥美国签证；俄罗斯公民不属免签计划，无法使用 ESTA|
Suriname|eta|90|90 天|须行前在线取得电子旅行授权并购买游客卡，停留 90 天|需行前在线许可
El Salvador|free|180|180 天|免签 180 天（6 个月），属中美洲四国自由通行区 CA-4|
Argentina|free|90|90 天|任意 180 天内免签 90 天；须持有效护照与返程机票|
Central African Rep.|required|0|需提前办签|入境须持抵达时签发的一年多次入境签证；电子签门户仍处测试模式|
Uganda|evisa|90|90 天（电子签）|须行前在线申请电子签，停留 90 天；来自黄热病流行区须持疫苗证明|
Chad|evisa|90|90 天（电子签）|须行前在线申请电子签；部分口岸可凭预先安排领取签证|
Cape Verde|free|60|60 天|免签 60 天；至少提前 5 天在线登记并缴纳机场安全费 TSA|抵达前申报,示意点
Gambia|required|0|需提前办签|免签协议仅涵盖公务与外交护照，普通护照须提前办签；部分机场网站信息过期|口径分歧
Guinea|evisa|90|90 天（电子签）|须行前在线申请电子签，停留 90 天|
Guinea-Bissau|voa|90|90 天|比绍机场办理落地签 90 天，须持返程机票|
Congo|evisa|90|90 天（电子签）|须行前在线申请电子签；须持黄热病疫苗证明|
Dem. Rep. Congo|evisa|7|7 天（电子签）|须行前在线申请 7 天电子签；持内政与安全部邀请函可在恩吉利机场落地签|
Libya|evisa|30|30 天（电子签）|须行前在线申请电子签；部分地区安全形势严峻，出行前请核对官方提示|
Liberia|voa|90|3 个月（e-VOA）|可在机场办理电子落地签，停留 3 个月；须持返程机票|
Ghana|evisa|30|30 天（电子签）|自 2026-05-25 起由需提前办签改为在线电子签；停留超 60 天须在加纳移民局延期|2026 年新变化
Gabon|evisa|90|90 天（电子签）|须行前在线申请电子签，持有人须经利伯维尔国际机场入境|仅限指定口岸
S. Sudan|evisa|90|90 天（电子签）|须行前在线申请电子签；建议经朱巴国际机场入境|
South Africa|free|90|90 天|免签 90 天；须持返程机票，护照至少留 2 页空白签证页|
Botswana|free|90|90 天|免签 90 天；延期须提前申请|
Rwanda|voa|30|30 天|基加利国际机场等口岸办理落地签 30 天；东非旅游签可通行卢旺达、乌干达与肯尼亚|
Eritrea|required|0|需提前办签|须提前办妥签证；预先安排好的签证可在抵达时领取；离境首都须另办旅行许可|
Djibouti|voa|90|90 天|吉布提机场办理落地签，亦可在线办电子签|
Cameroon|evisa|90|90 天（电子签）|须行前在线申请电子签；预先安排的签证可在抵达时领取|
Sao Tome and Principe|free|15|15 天|免签 15 天；须持返程机票与住宿证明|示意点
Tanzania|voa|90|90 天|乞力马扎罗等国际机场办理落地签 90 天；东非旅游签可通行三国|
Egypt|voa|30|30 天|指定口岸落地签或在线电子签 30 天；经沙姆沙伊赫、圣凯瑟琳或塔巴机场赴西奈度假区可免签 15 天|
Ethiopia|voa|90|90 天|落地签与电子签均仅可经亚的斯亚贝巴博莱国际机场入境，电子签分 30 天与 90 天|仅限指定口岸
Senegal|voa|30|30 天|达喀尔机场办理落地签 30 天；须持返程机票|
Sierra Leone|voa|30|30 天|弗里敦隆吉国际机场办理落地签 30 天；须持黄热病疫苗证明|
Seychelles|free|90|90 天|免签 90 天；须持返程机票、住宿确认与足够资金，抵境前在线提交入境申报|抵达前申报,示意点
Togo|evisa|90|90 天（电子签）|须行前在线申请电子签；停留期以签发为准|
Angola|free|30|30 天|免签 30 天，旅游目的任一日历年内累计不超过 90 天；须持返程机票、酒店确认与国际疫苗接种证明|
Nigeria|evisa|30|30 天（电子签）|须行前在线申请电子签，停留 30 天；须持有效护照与返程机票|
Niger|required|0|需提前办签|须提前办妥签证；如持内政部邀请函可在尼亚美机场落地签|
Burkina Faso|evisa|30|30 天（电子签）|须行前在线申请电子签；部分地区安全形势不稳，出行前请核对官方提示|
Burundi|voa|30|30 天|持当局入境授权信的旅客可在布琼布拉机场获落地签 1 个月|
Morocco|free|90|90 天|免签 3 个月（90 天）；须持有效护照与返程机票|
Mauritania|evisa|30|30 天（电子签）|须行前在线申请电子签，停留 30 天|
Mauritius|free|90|90 天|免签 90 天；须持返程机票与住宿证明|示意点
Réunion|required|0|需提前办签|属法国海外省，须提前办妥法国申根签证|法属海外属地,示意点
Zimbabwe|voa|30|30 天|哈拉雷等口岸办理落地签 30 天，须持返程机票与资金证明|
Comoros|voa|45|45 天|莫罗尼机场办理落地签 45 天，须持返程机票|示意点
Côte d'Ivoire|evisa|90|3 个月（电子签）|须行前在线申请电子签，持有人须经阿比让 Port Bouet 机场入境|仅限指定口岸
Tunisia|free|90|90 天|免签 90 天；须持有效护照与返程机票|
Somalia|evisa|30|30 天（电子签）|须行前在线申请电子签，停留 30 天；当地安全形势严峻|
Somaliland|na|0|争议地区|争议地区，签证制度按站内合规底图口径处理，不单列国家签证政策|争议地区
Namibia|free|90|90 天|任意 180 天内免签 90 天；须持有效护照与返程机票|
Kenya|eta|90|90 天|须行前至少 3 天在线申请 eTA（32.50 美元），需酒店预订证明；来自疫区须持黄热病疫苗证明|需行前 eTA
Sudan|required|0|需提前办签|须提前办妥签证；如持苏丹注册邀请函并经外交部预批准可落地签；离喀土穆 25 公里须办旅行许可|
Mozambique|eta|30|30 天|须在旅行前至少 48 小时于电子签平台登记 ETA 并缴费，停留 30 天；部分资料列免签口径|需行前 ETA,口径分歧
Lesotho|evisa|30|30 天（电子签）|可通过在线或电子邮件渠道申请签证；部分资料列需提前办签|口径分歧
W. Sahara|na|0|争议地区|争议地区，签证制度未明确，按站内合规底图口径处理|争议地区
Benin|evisa|30|30 天（电子签）|须行前在线申请电子签，分 30 天单次、30 天多次与 90 天多次；须持国际疫苗接种证明|
Zambia|voa|30|30 天|卢萨卡等口岸办理落地签 30 天；亦可申请东非地区旅游签|
Eq. Guinea|evisa|30|30 天（电子签）|须行前在线申请电子签，持有人须经马拉博国际机场入境|仅限指定口岸
Algeria|required|0|需提前办签|须行前办妥签证并提供住宿证明；护照含以色列签证或印章可能被拒；参加获批准旅行社南部旅游可获 30 天落地签|以色列印章拒入
Malawi|free|90|90 天|免签 90 天；须持有效护照与返程机票|
Madagascar|voa|90|90 天|塔那那利佛等口岸办理落地签或电子签 90 天；停留 61—90 天按较高费率收费|
Mali|required|0|需提前办签|须提前办妥签证；2015 年起已取消对俄罗斯公民的落地签|
"""


def parse_rows():
    rows = {}
    for line in RAW_ROWS.strip().splitlines():
        parts = line.split("|")
        if len(parts) != 6:
            raise ValueError(f"字段数错误：{line}")
        name, cat, days, stay, note, badges = parts
        assert cat in {c["key"] for c in CATS}, f"未知分类 {cat} @ {name}"
        rows[name] = {
            "cat": cat,
            "days": int(days),
            "stay": stay,
            "note": note,
            "badges": [b for b in badges.split(",") if b],
        }
    return rows


def band_of(days):
    if days >= 180:
        return "d365"
    if days >= 90:
        return "d90"
    if days >= 30:
        return "d30"
    if days >= 1:
        return "d1"
    return "d0"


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
    # 标出俄罗斯护照签发国位置
    ru = next((r for r in records if r["name"] == "Russia"), None)
    ru_mark = ""
    if ru:
        ux, uy = proj(ru["lng"], ru["lat"])
        ru_mark = (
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
<text x="32" y="72" fill="#f3f7fb" font-family="sans-serif" font-size="28" font-weight="700">俄罗斯护照免签地图 · 免签、电子授权与落地签</text>
<text x="32" y="90" fill="#91a6bc" font-family="sans-serif" font-size="12">免签 / 免签加电子授权 / 落地签 / 电子签 / 需办签六色填色 · 停留天数分级一键切换  |  数据截至 2026-12-25</text>
<g>{"".join(paths)}</g>
{ru_mark}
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
                  if any(k in "".join(r["badges"]) for k in ["拒入限制", "俄外交部风险提示"])]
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
                "henley": "Henley Passport Index 2026 第 44 位，112 个免签/落地签目的地",
                "passportindex": "allaboutvisas（截至 2026-12-22）：78 免签 + 8 ETA + 26 落地签 = 112，198 目的地中联合第 79 位",
                "whatsvisa": "俄罗斯与土耳其是仍需前往欧盟、美国、英国、加拿大办签的最高排名护照；独联体与欧亚经济联盟内另有自由流动安排",
                "worldvisas": "world-visas.com（2026-06-14 Passport Index 开放数据）：81 免签 + 31 落地签 + 7 ETA = 119，第 33 位；6 月快照早于黑山 11 月改签等变动",
                "eurasian": "白俄罗斯依《联盟国家条约》可无限期居留并可用俄罗斯国内身份证；亚美尼亚、哈萨克斯坦、吉尔吉斯斯坦亦允许凭俄罗斯国内身份证入境",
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
    print("[build_ru_visa_map] 国界面", len(base["features"]), "示意点",
          len(markers["features"]), "合计", len(records))
    print("  类别统计:", dict(counts))
    print("  停留天数分级:", dict(Counter(r["band"] for r in records)))
    print("  无需行前办签合计（免签+电子授权+落地签）:", data["meta"]["visaFreeTotal"])
    print("  拒入限制 / 俄外交部风险提示对象:", len(restricted), "个")


if __name__ == "__main__":
    main()
