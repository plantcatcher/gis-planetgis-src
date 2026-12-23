#!/usr/bin/env python3
"""构建「中国护照免签 / 落地签互动地图」数据资产。

输出：
  public/maps/china-visa-free/data/countries.geojson  —— 176 面全球国界（注入双向签证属性）
  public/maps/china-visa-free/data/visa.json          —— 元数据、分类图例、逐国详情

口径（截至 2026-12-24）：
  出境（中国普通护照）：互免签证 / 单方面免签 / 条件·区域免签 / 落地签 / 电子签·ETA / 需提前办签
  来华（外国人普通护照）：全国 30 天单方免签 / 240 小时过境免签 / 海南 30 天免签 / 双边互免协定

主要依据：
  - 中国领事服务网《中外互免签证协定一览表》（更新至 2026-05-29）
  - 中国驻外使领馆 2026 年公告（泰国 9/15、巴西 5/11、菲律宾 11/23 延长、俄罗斯 7/20 延长等）
  - 国家移民管理局 2026 年第 9 号公告（海南免签扩至 81 国，2026-12-18 实施）、2026-08-20 公告
  - 中国驻外使领馆《关于延长单方面免签政策的通知》（2026-12-02，49 国延至 2028-12-31）
  - VisaRadar（2026-12-19 快照）与 VisaScout（2026-12-02 快照）交叉核验；分歧处取官方口径并在备注写明

合规：国界底本复用站内统一 Natural Earth 110m（台湾按一个中国原则并入中国），
      不加载任何第三方瓦片底图。中国香港、中国澳门、中国台湾按通行证口径单列说明。
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE_GEOJSON = ROOT / "public/maps/world-top-games/data/countries.geojson"
OUT_DIR = ROOT / "public/maps/china-visa-free/data"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# ── 分类定义 ────────────────────────────────────────────────────────────────
OUT_CATS = [
    {"key": "mutual", "label": "互免签证", "short": "互免", "color": "#10b981",
     "desc": "中外双边协定覆盖普通护照，持照即可短期免签入境，通常单次 ≤30 天。"},
    {"key": "unilateral", "label": "单方面免签", "short": "单方免签", "color": "#38bdf8",
     "desc": "目的地单方面给予中国普通护照免签待遇，含限期互惠政策；注意电子入境卡与停留上限。"},
    {"key": "conditional", "label": "条件 / 区域免签", "short": "条件免签", "color": "#a78bfa",
     "desc": "仅特定区域、口岸、团组或持特定签证时免签，本土常规入境仍须办签。"},
    {"key": "voa", "label": "落地签", "short": "落地签", "color": "#f59e0b",
     "desc": "抵达指定口岸现场办理，需备照片、现金/电子支付与返程机票，部分需提前邀请函。"},
    {"key": "evisa", "label": "电子签 / ETA", "short": "电子签", "color": "#fb7185",
     "desc": "行前在线申请电子签证或电子旅行授权；仍属签证，不是免签。"},
    {"key": "required", "label": "需提前办签", "short": "需办签", "color": "#64748b",
     "desc": "须在出发前向目的国使领馆或签证中心申请相应类别签证。"},
    {"key": "na", "label": "不适用 / 特殊口径", "short": "特殊口径", "color": "#334155",
     "desc": "中国本籍、无常住居民属地、争议地区，或按港澳台通行证口径办理，不适用护照签证分类。"},
]

IN_CATS = [
    {"key": "unilateral30", "label": "全国 30 天单方免签", "short": "30 天免签", "color": "#10b981",
     "desc": "50 国普通护照来华经商、旅游、探亲、交流、过境 ≤30 天免签；文莱长期有效，其余 49 国延至 2028-12-31。"},
    {"key": "transit240", "label": "240 小时过境免签", "short": "240h 过境", "color": "#38bdf8",
     "desc": "57 国持 240 小时内联程客票，可从 24 省 65 个口岸免签入境并在允许区域内停留 ≤10 天。"},
    {"key": "hainan30", "label": "仅海南 30 天免签", "short": "海南 30 天", "color": "#818cf8",
     "desc": "81 国公民可从海南对外开放口岸免签入境，在海南省内停留 ≤30 天（2026-12-18 起）。"},
    {"key": "treaty", "label": "双边互免协定", "short": "双边互免", "color": "#2dd4bf",
     "desc": "依中外互免签证协定，持普通护照来华短期停留免签，具体天数按协定执行。"},
    {"key": "visa", "label": "需提前办签", "short": "需办签", "color": "#475569",
     "desc": "不符合上述免签条件，或来华工作、学习、采访报道等，须入境前办妥签证。"},
    {"key": "na", "label": "本国 / 特殊口径", "short": "特殊口径", "color": "#334155",
     "desc": "中国本籍及无常住居民属地、争议地区，不适用来华签证分类。"},
]

# ── 出境：互免签证（普通护照，按 MFA 2026-05-29 表 + 后续更新）───────────────
MUTUAL = {
    "Albania": ("90 天", "2023-03-18 起普通护照互免"),
    "United Arab Emirates": ("30 天", "2018-01-16 起普通护照互免"),
    "Armenia": ("90 天", "2020-01-19 起普通护照互免"),
    "Azerbaijan": ("30 天", "2025-07-16 起普通护照互免"),
    "Bosnia and Herz.": ("90 天", "2018-05-29 起普通护照互免，每 180 日累计 ≤90 天"),
    "Barbados": ("30 天", "2017-06-01 起普通护照互免"),
    "Bahamas": ("30 天", "2014-02-12 起普通护照互免"),
    "Belarus": ("30 天", "2018-08-10 起普通护照互免，一年内累计 ≤90 天"),
    "Fiji": ("30 天", "2015-03-14 起普通护照互免；部分数据库列 120 天，以口岸核准为准"),
    "Grenada": ("30 天", "2015-06-10 起普通护照互免"),
    "Antigua and Barbuda": ("30 天", "2024-05-11 起普通护照互免"),
    "Dominica": ("30 天", "2022-09-19 起普通护照互免；注意与多米尼加共和国区分"),
    "Georgia": ("30 天", "2024-05-28 起普通护照互免，每 180 日累计 ≤90 天"),
    "Kazakhstan": ("30 天", "2023-11-10 起普通护照互免，每 180 日累计 ≤90 天"),
    "Mauritius": ("90 天", "2013-10-31 起普通护照互免；部分来源列 60 天"),
    "Malaysia": ("30 天", "2025-07-17 起普通护照互免；入境前 3 天填 MDAC 电子入境卡"),
    "Maldives": ("30 天", "2022-05-20 起普通护照互免；需填电子入境卡"),
    "Qatar": ("30 天", "2018-12-21 起普通护照互免"),
    "Serbia": ("30 天", "2017-01-15 起普通护照互免"),
    "Seychelles": ("30 天", "2013-06-26 起普通护照互免；需填电子入境卡与旅行授权"),
    "Suriname": ("30 天", "2021-05-01 起普通护照互免；入境前在线缴入境费并打印凭证"),
    "Solomon Is.": ("30 天", "2024-12-28 起普通护照互免"),
    "Thailand": ("30 天", "2024-03-01 起互免；2026-09-15 起单次 ≤30 天、每 180 日累计 ≤90 天，需填电子入境卡"),
    "Tonga": ("30 天", "2016-08-19 起普通护照互免"),
    "Uzbekistan": ("30 天", "2025-06-01 起普通护照互免"),
    "Singapore": ("30 天", "2024-02-09 起普通护照互免；入境前 3 天内填 SG 电子入境卡"),
    "Samoa": ("30 天", "2025-04-02 起普通护照互免"),
}

# ── 出境：单方面免签（含限期互惠、长期单方）──────────────────────────────────
UNILATERAL = {
    "Brunei": ("14 天", "2025-03-08 起单方免签；入境前 3 天填文莱电子入境卡，护照有效期 ≥6 个月"),
    "Iran": ("21 天", "单方免签；护照有以色列签证或入境章可能影响入境"),
    "Oman": ("14 天", "单方免签；需备返程机票、住宿与保险"),
    "Philippines": ("14 天", "限旅游/商务且仅马尼拉 NAIA、宿务 MCIA 入境；填 eTravel，政策延至 2028-01-15"),
    "Turkey": ("90 天", "2026-01-02 起单方免签，每 180 日累计 ≤90 天"),
    "Palestine": ("免签", "第三方数据库列免签；实际经以色列口岸入境仍受以方边检与通行限制"),
    "Russia": ("30 天", "2025-12-01 起旅游/商务/访问/过境免签，延至 2027-12-31；一年内累计 ≤90 天，劳务/留学不适用"),
    "Angola": ("30 天", "单方免签；需备黄热病疫苗接种证明"),
    "Benin": ("30 天", "单方免签"),
    "Morocco": ("90 天", "单方免签"),
    "Mozambique": ("30 天", "2023-04 起单方免签，可延一次合计 ≤60 天；部分数据库列为电子授权"),
    "Tunisia": ("90 天", "单方免签"),
    "Zambia": ("90 天", "单方免签；建议备黄热病疫苗接种证明"),
    "Brazil": ("30 天", "2026-05-11 起互惠免签，多次入境累计 ≤30 天，现行至 2026-12-31（注意续期公告）"),
    "Cuba": ("90 天", "单方免签；需备旅游卡/入境材料以航司要求为准"),
    "Haiti": ("90 天", "单方免签；安全形势须关注领事提醒"),
    "Jamaica": ("30 天", "单方免签；入境前填电子入境卡"),
    "Micronesia": ("30 天", "单方免签"),
    "Kiribati": ("90 天", "单方免签；部分来源列 30 天，以口岸核准为准"),
    "Vanuatu": ("30 天", "单方免签；部分数据库列 120 天，以口岸核准为准"),
    "Saint Lucia": ("42 天", "单方免签，部分来源列 30 天"),
    "Cook Islands": ("30 天", "单方免签；新西兰自由联系国，非主权国家，按属地要求以口岸为准"),
    "Niue": ("30 天", "单方免签；新西兰自由联系国，非主权国家，按属地要求以口岸为准"),
}

# ── 出境：条件 / 区域免签 ───────────────────────────────────────────────────
CONDITIONAL = {
    "South Korea": ("济州 30 天 / 团体 15 天", "济州岛直飞免签 30 天；3 人及以上指定旅行社团体游全境 15 天免签延至 2027-12-31；个人赴本土须办签"),
    "Vietnam": ("富国岛 30 天", "富国岛直飞免签 30 天；本土须提前办 e-visa（≤90 天）或落地签"),
    "Iraq": ("库尔德 30 天", "库尔德地区单方免签 30 天；其他地区多为落地签或需办签，安全形势须关注领事提醒"),
    "Montenegro": ("条件免签 30 天", "持有效多次申根/美/英签证或参加指定团体可免签 30 天；常规个人游须办签"),
    "New Caledonia": ("团体 15 天", "经有资质旅行社组团可免签 15 天；个人按法属海外属地签证要求办理"),
    "Northern Mariana Islands": ("45 天", "美国自由邦（非主权国家）：塞班/天宁等岛 45 天免签，须行前申请 ETA 并填入境材料"),
    "French Polynesia": ("团体免签", "法国海外属地（非主权国家）：须经有资质旅行社团体入境方可免签，个人按法属签证要求办理"),
    "Réunion": ("团体免签", "法国海外属地（非主权国家）：须由当地资质地接社出具免签入境证明，个人常规按法属签证要求办理"),
}

# ── 出境：落地签 ───────────────────────────────────────────────────────────
VOA = {
    "Bahrain": ("14 / 30 天", "指定口岸落地签；邮轮入境另有免签安排"),
    "Bangladesh": ("30 天", "落地签或提前办电子签，需返程机票与住宿信息"),
    "Bolivia": ("30—90 天", "国际机场落地签，费用约 100 美元，需照片与行程材料"),
    "Burundi": ("30 天", "口岸落地签，建议提前确认费用与口岸"),
    "Cambodia": ("30 天", "2026-06-15 至 10-15 限时免签已到期；现办落地签或 e-Visa，填电子入境卡"),
    "Cape Verde": ("30 天", "落地签或提前在线预登记，入境前需完成电子预登记"),
    "Comoros": ("45 天", "口岸落地签"),
    "Djibouti": ("30 天", "口岸落地签"),
    "Egypt": ("30 天", "指定口岸落地签，建议备现金与返程机票；亦可提前办 e-Visa"),
    "Ethiopia": ("30 天", "亚的斯亚贝巴机场落地签，亦可提前线上办电子签"),
    "Guinea-Bissau": ("90 天", "口岸落地签，费用以当地公告为准"),
    "Indonesia": ("30 天", "指定机场落地签（VOA/e-VOA），可延一次 30 天；需填电子海关申报"),
    "Jordan": ("30 天", "口岸落地签；购 Jordan Pass 可免签证费"),
    "Laos": ("30 天", "口岸落地签；中老铁路磨憨/磨丁口岸可办"),
    "Lebanon": ("30 天", "贝鲁特机场落地签，需返程机票与住宿"),
    "Madagascar": ("30 天", "机场落地签或提前电子签"),
    "Mauritania": ("90 天", "努瓦克肖特机场等口岸落地签"),
    "Myanmar": ("30 天", "指定口岸落地签；安全形势须关注领事提醒"),
    "Nepal": ("15 / 30 / 90 天", "加德满都等口岸落地签，可在线预填申请表"),
    "Palau": ("30 天", "落地签，需填入境卡与返程机票"),
    "Rwanda": ("30 天", "口岸落地签或提前 e-Visa，建议备黄热病疫苗证明"),
    "Sao Tome and Principe": ("15 / 30 天", "口岸落地签或提前电子签"),
    "Saudi Arabia": ("30 天", "指定口岸落地签，需保险与返程机票；亦可办电子签/停签"),
    "Senegal": ("30 天", "达喀尔等口岸落地签或提前电子签"),
    "Sierra Leone": ("30 天", "口岸落地签，建议备黄热病疫苗证明"),
    "Somalia": ("30 天", "摩加迪沙等口岸落地签；极高安全风险，务必关注领事提醒"),
    "Tanzania": ("90 天", "口岸落地签，需黄热病疫苗证明与住宿/邀请材料"),
    "Timor-Leste": ("30 天", "帝力机场落地签，建议提前在线填电子入境表"),
    "Tuvalu": ("30 天", "口岸落地签（部分数据库列为免签，以口岸为准）"),
    "Zimbabwe": ("30 天", "口岸落地签或提前电子签，建议优先办电子签"),
    "Malawi": ("30 天", "2026-02 起第二类国家可在指定口岸落地签，官方建议行前在线办 e-Visa；第三方数据库口径不一"),
    "Turkmenistan": ("10 天", "落地签须事先取得土移民局邀请函，仅指定口岸办理"),
}

# ── 出境：电子签 / ETA ─────────────────────────────────────────────────────
EVISA = {
    "Australia": ("电子签 / ETA", "须行前在线申请访客电子签证（600 类）等；不是免签"),
    "Bhutan": ("电子签", "行前在线申请并缴可持续旅游费"),
    "Botswana": ("电子签", "行前在线申请；使馆提示不受理落地签"),
    "Burkina Faso": ("电子签", "行前在线申请 e-Visa"),
    "Cameroon": ("电子签", "行前在线申请，可在口岸换取签证贴纸"),
    "Colombia": ("电子签", "行前在线申请，需返程机票与行程"),
    "Dem. Rep. Congo": ("电子签", "行前在线申请，需邀请函与黄热病疫苗证明"),
    "Ecuador": ("电子签", "MFA 备注：虽列普通护照互免协定，但中方普通护照赴厄暂需事先办理签证"),
    "El Salvador": ("电子签", "行前在线申请，建议备美/加/申根有效签证"),
    "Eq. Guinea": ("电子签", "行前在线申请"),
    "Gabon": ("电子签", "行前在线申请，可口岸换签"),
    "Ghana": ("电子签", "行前在线申请，需黄热病疫苗证明"),
    "Guinea": ("电子签", "行前在线申请"),
    "Côte d'Ivoire": ("电子签", "行前在线申请，入境前需完成电子入境登记"),
    "Japan": ("单次电子签 15 天", "中国内地居民无免签/落地签，须经指定代办机构申请单次旅游 eVISA（15 或 30 天）或贴纸签"),
    "Kenya": ("ETA", "须至少行前 3 天在线申请电子旅行授权 ETA，不是免签或落地签"),
    "Kyrgyzstan": ("电子签", "行前在线申请，也可按条件办电子签"),
    "Lesotho": ("电子签", "行前在线申请"),
    "Libya": ("电子签", "行前在线申请；安全形势须关注领事提醒"),
    "Moldova": ("电子签", "行前在线申请或凭有效申根等签证免签入境"),
    "Mongolia": ("电子签", "行前在线申请；参加旅游团另有简化安排"),
    "Nigeria": ("电子签", "行前在线申请，需邀请函与黄热病疫苗证明"),
    "Pakistan": ("电子签", "行前在线申请；部分旅游口岸有简化安排，以官方为准"),
    "Papua New Guinea": ("电子签", "行前在线申请；跟团另有免签安排"),
    "South Africa": ("电子签", "行前在线申请，审理周期较长"),
    "S. Sudan": ("电子签", "行前在线申请；安全形势须关注领事提醒"),
    "Syria": ("电子签", "行前在线申请；安全形势须关注领事提醒"),
    "Tajikistan": ("电子签", "行前在线申请；部分来源称 55 岁以上可免签 14 天，以官方为准"),
    "Togo": ("电子签 / 落地签", "行前在线申请；部分口岸可落地签"),
    "Uganda": ("电子签", "行前在线申请，需黄热病疫苗证明"),
    "Sri Lanka": ("ETA", "行前在线申请电子旅行授权（ETA），部分数据库归入落地签"),
    "Saint Kitts and Nevis": ("ETA", "行前在线申请电子旅行授权 ETA（部分数据库列为免签）"),
}

# ── 特殊口径 ───────────────────────────────────────────────────────────────
NA_NOTES = {
    "China": "内地居民赴中国香港、中国澳门须持往来港澳通行证及有效签注，赴中国台湾须持大陆居民往来台湾通行证及入出境许可，均不属普通护照免签口径；按一个中国原则，中国台湾并入中国面。",
    "Antarctica": "无主权国家与常住居民，南极科考/旅游由组织方按相关缔约国要求办理。",
    "Falkland Is.": "英国海外领地，签证规则随英国，不单列统计。",
    "Fr. S. Antarctic Lands": "法国海外领地，签证规则随法国/申根，不单列统计。",
    "Greenland": "丹麦自治领地，签证规则随丹麦/申根，不单列统计。",
    "Puerto Rico": "美国自由邦，入境按美国签证规则执行。",
    "W. Sahara": "争议地区，无统一签证口径，以实际管控方公告为准。",
    "N. Cyprus": "争议地区，无统一签证口径，以实际管控方公告为准。",
    "Somaliland": "争议地区，签证口径与索马里本土不同，以实际管控方公告为准。",
}

# ── 来华：全国 30 天单方面免签（50 国：49 国延至 2028-12-31 + 文莱长期）────
IN_UNILATERAL_30 = {
    "France", "Germany", "Spain", "Italy", "Netherlands", "Switzerland", "Ireland",
    "Hungary", "Austria", "Belgium", "Luxembourg", "Australia", "New Zealand",
    "Poland", "Portugal", "Greece", "Cyprus", "Slovenia", "Slovakia", "Norway",
    "Finland", "Denmark", "Iceland", "Monaco", "Liechtenstein", "Andorra",
    "South Korea", "Bulgaria", "Romania", "Croatia", "Montenegro", "Macedonia",
    "Malta", "Estonia", "Latvia", "Japan", "Brazil", "Argentina", "Chile",
    "Peru", "Uruguay", "Saudi Arabia", "Oman", "Kuwait", "Bahrain", "Russia",
    "Sweden", "Canada", "United Kingdom", "Brunei",
}

# ── 来华：240 小时过境免签（57 国）──────────────────────────────────────────
IN_TRANSIT_240 = {
    "Austria", "Belgium", "Czechia", "Denmark", "Estonia", "Finland", "France",
    "Germany", "Greece", "Hungary", "Iceland", "Italy", "Latvia", "Lithuania",
    "Luxembourg", "Malta", "Netherlands", "Poland", "Portugal", "Slovakia",
    "Slovenia", "Spain", "Sweden", "Switzerland", "Monaco", "Russia",
    "United Kingdom", "Ireland", "Cyprus", "Bulgaria", "Romania", "Ukraine",
    "Serbia", "Croatia", "Bosnia and Herz.", "Montenegro", "Macedonia",
    "Albania", "Belarus", "Norway",
    "United States of America", "Canada", "Brazil", "Mexico", "Argentina", "Chile",
    "Australia", "New Zealand",
    "South Korea", "Japan", "Singapore", "Brunei", "United Arab Emirates",
    "Qatar", "Indonesia", "Vietnam", "Kyrgyzstan",
}

# ── 来华：海南 30 天入境免签（81 国，含 2 个 110m 底图无面岛国）──────────────
IN_HAINAN_30 = {
    "Austria", "Belgium", "Czechia", "Denmark", "Estonia", "Finland", "France",
    "Germany", "Greece", "Hungary", "Iceland", "Italy", "Latvia", "Lithuania",
    "Luxembourg", "Malta", "Netherlands", "Poland", "Portugal", "Slovakia",
    "Slovenia", "Spain", "Sweden", "Switzerland", "Monaco", "Russia",
    "United Kingdom", "Ireland", "Cyprus", "Bulgaria", "Romania", "Ukraine",
    "Serbia", "Croatia", "Bosnia and Herz.", "Montenegro", "Macedonia",
    "Albania", "Belarus", "Norway", "Moldova",
    "United States of America", "Canada", "Mexico", "Brazil", "Argentina",
    "Chile", "Trinidad and Tobago", "Nicaragua", "Bolivia", "Guyana", "Jamaica",
    "Australia", "New Zealand", "Papua New Guinea", "Micronesia", "Vanuatu",
    "Nauru", "Kiribati", "Cook Islands", "Niue",
    "Tunisia", "Tanzania", "Zambia",
    # 原 61 国名单延续 + 2026-12-18 新增 20 国中的 4 个亚洲国家
    "South Korea", "Japan", "Singapore", "Malaysia", "Thailand", "Kazakhstan",
    "Philippines", "Indonesia", "Brunei", "United Arab Emirates", "Qatar",
    "Vietnam", "Kyrgyzstan", "Laos", "Timor-Leste", "Nepal", "Jordan",
}

# ── 来华：中外互免签证协定（普通护照）───────────────────────────────────────
IN_TREATY = {
    "Albania", "United Arab Emirates", "Armenia", "Azerbaijan", "Bahamas",
    "Barbados", "Belarus", "Bosnia and Herz.", "Fiji", "Grenada", "Georgia",
    "Kazakhstan", "Qatar", "Maldives", "Malaysia", "Mauritius", "Serbia",
    "Seychelles", "Suriname", "Solomon Is.", "Thailand", "Tonga", "Uzbekistan",
    "Singapore", "Samoa", "Antigua and Barbuda", "Dominica", "San Marino",
}

SCHENGEN = {
    "Austria", "Belgium", "Czechia", "Denmark", "Estonia", "Finland", "France",
    "Germany", "Greece", "Hungary", "Iceland", "Italy", "Latvia", "Lithuania",
    "Luxembourg", "Malta", "Netherlands", "Poland", "Portugal", "Slovakia",
    "Slovenia", "Spain", "Sweden", "Switzerland", "Monaco", "Liechtenstein",
    "Andorra", "Vatican",
}

REQUIRED_NOTES = {
    "Japan": "须提前经指定代办机构办签；可申请单次旅游 eVISA（15/30 天），不接受个人直接递签。",
    "United States of America": "须提前预约面签并申请 B1/B2 等相应类别签证。",
    "Canada": "须提前申请访客签证（Visitor Visa），部分申请人需录指纹。",
    "India": "须提前在线申请电子旅游签或贴纸签，材料审核较严格。",
    "New Zealand": "须提前在线申请访客签证；持有效澳大利亚签证有特定试行便利，以官方公告为准。",
    "United Kingdom": "须提前申请标准访客签证。",
    "Israel": "中国驻以使馆口径：持普通护照须提前办妥相应签证，不接受落地签。",
    "Nauru": "各数据库口径冲突（落地签 / 需办签），建议行前向瑙鲁移民局邮件预审。",
    "Kosovo": "须按科索沃官方要求提前办签；部分欧盟国家签证不通用。",
    "North Korea": "须通过指定渠道提前办妥签证，行程通常有组织安排。",
    "Turkmenistan": "须提前取得邀请函并办妥签证；落地签同样要求预批邀请函。",
    "Vatican": "无独立边检，经意大利入境，按申根签证规则办理。",
    "San Marino": "无机场与边境口岸，须经意大利入境，按申根签证规则办理；与中方有普通护照互免协定但需注意过境意大利。",
}

# ── 大洲映射 ───────────────────────────────────────────────────────────────
REGIONS = {
    "亚洲": {"Afghanistan", "Armenia", "Azerbaijan", "Bangladesh", "Brunei", "Cambodia",
             "China", "Cyprus", "Georgia", "India", "Indonesia", "Iran", "Iraq",
             "Israel", "Japan", "Jordan", "Kazakhstan", "Kuwait", "Kyrgyzstan", "Laos",
             "Lebanon", "Malaysia", "Maldives", "Mongolia", "Myanmar", "Nepal",
             "North Korea", "N. Cyprus", "Oman", "Pakistan", "Palestine", "Philippines",
             "Qatar", "Saudi Arabia", "Singapore", "South Korea", "Sri Lanka", "Syria",
             "Tajikistan", "Thailand", "Timor-Leste", "Turkey", "Turkmenistan",
             "United Arab Emirates", "Uzbekistan", "Vietnam", "Yemen"},
    "欧洲": {"Albania", "Andorra", "Austria", "Belarus", "Belgium", "Bosnia and Herz.",
             "Bulgaria", "Croatia", "Czechia", "Denmark", "Estonia", "Finland", "France",
             "Germany", "Greece", "Hungary", "Iceland", "Ireland", "Italy", "Kosovo",
             "Latvia", "Liechtenstein", "Lithuania", "Luxembourg", "Macedonia", "Malta",
             "Moldova", "Monaco", "Montenegro", "Netherlands", "Norway", "Poland",
             "Portugal", "Romania", "Russia", "San Marino", "Serbia", "Slovakia",
             "Slovenia", "Spain", "Sweden", "Switzerland", "Ukraine",
             "United Kingdom", "Vatican"},
    "非洲": {"Algeria", "Angola", "Benin", "Botswana", "Burkina Faso", "Burundi",
             "Cameroon", "Cape Verde", "Central African Rep.", "Chad", "Comoros",
             "Congo", "Côte d'Ivoire", "Dem. Rep. Congo", "Djibouti", "Egypt",
             "Eq. Guinea", "Eritrea", "Eswatini", "Ethiopia", "Gabon", "Gambia",
             "Ghana", "Guinea", "Guinea-Bissau", "Kenya", "Lesotho", "Liberia",
             "Libya", "Madagascar", "Malawi", "Mali", "Mauritania", "Mauritius",
             "Morocco", "Mozambique", "Namibia", "Niger", "Nigeria", "Rwanda",
             "Sao Tome and Principe", "Senegal", "Seychelles", "Sierra Leone",
             "Somalia", "Somaliland", "South Africa", "S. Sudan", "Sudan", "Tanzania",
             "Togo", "Tunisia", "Uganda", "W. Sahara", "Zambia", "Zimbabwe"},
    "美洲": {"Argentina", "Bahamas", "Barbados", "Belize", "Bolivia", "Brazil", "Canada",
             "Colombia", "Costa Rica", "Cuba", "Dominican Rep.", "Ecuador", "El Salvador",
             "Falkland Is.", "Guatemala", "Guyana", "Haiti", "Honduras", "Jamaica",
             "Mexico", "Nicaragua", "Panama", "Paraguay", "Peru", "Puerto Rico",
             "Suriname", "Trinidad and Tobago", "United States of America", "Uruguay",
             "Venezuela"},
    "大洋洲": {"Australia", "Fiji", "Kiribati", "Micronesia", "Nauru", "New Caledonia",
               "New Zealand", "Palau", "Papua New Guinea", "Samoa", "Solomon Is.",
               "Tonga", "Tuvalu", "Vanuatu"},
}
REGION_OF = {n: r for r, ns in REGIONS.items() for n in ns}

NAME_ZH_FIX = {
    "Côte d'Ivoire": "科特迪瓦",
    "Macedonia": "北马其顿",
    "Bosnia and Herz.": "波黑",
    "Solomon Is.": "所罗门群岛",
    "Dem. Rep. Congo": "刚果（金）",
    "Congo": "刚果（布）",
    "Central African Rep.": "中非共和国",
    "Dominican Rep.": "多米尼加",
    "Eq. Guinea": "赤道几内亚",
    "S. Sudan": "南苏丹",
    "United Arab Emirates": "阿联酋",
    "United States of America": "美国",
    "United Kingdom": "英国",
    "W. Sahara": "西撒哈拉",
    "N. Cyprus": "北塞浦路斯",
    "Falkland Is.": "福克兰群岛",
    "Fr. S. Antarctic Lands": "法属南部领地",
    "eSwatini": "斯威士兰",
}

# ── 110m 底图无面的微型国家 / 岛国：以示意点呈现，不伪造国界 ─────────────────
# name: (中文名, a2, 经度, 纬度, 大洲, 是否非主权属地)
MICRO_GEOM = {
    "Andorra": ("安道尔", "AD", 1.52, 42.51, "欧洲", False),
    "Antigua and Barbuda": ("安提瓜和巴布达", "AG", -61.80, 17.06, "美洲", False),
    "Bahrain": ("巴林", "BH", 50.55, 26.07, "亚洲", False),
    "Barbados": ("巴巴多斯", "BB", -59.54, 13.19, "美洲", False),
    "Cape Verde": ("佛得角", "CV", -23.61, 15.12, "非洲", False),
    "Comoros": ("科摩罗", "KM", 43.33, -11.70, "非洲", False),
    "Cook Islands": ("库克群岛", "CK", -159.78, -21.21, "大洋洲", False),
    "Dominica": ("多米尼克", "DM", -61.37, 15.41, "美洲", False),
    "French Polynesia": ("法属波利尼西亚", "PF", -149.57, -17.55, "大洋洲", True),
    "Grenada": ("格林纳达", "GD", -61.68, 12.12, "美洲", False),
    "Kiribati": ("基里巴斯", "KI", 173.00, 1.87, "大洋洲", False),
    "Liechtenstein": ("列支敦士登", "LI", 9.52, 47.17, "欧洲", False),
    "Maldives": ("马尔代夫", "MV", 73.22, 3.20, "亚洲", False),
    "Malta": ("马耳他", "MT", 14.38, 35.94, "欧洲", False),
    "Mauritius": ("毛里求斯", "MU", 57.55, -20.35, "非洲", False),
    "Micronesia": ("密克罗尼西亚", "FM", 158.16, 6.92, "大洋洲", False),
    "Monaco": ("摩纳哥", "MC", 7.42, 43.73, "欧洲", False),
    "Nauru": ("瑙鲁", "NR", 166.93, -0.52, "大洋洲", False),
    "Niue": ("纽埃", "NU", -169.87, -19.05, "大洋洲", False),
    "Northern Mariana Islands": ("北马里亚纳群岛", "MP", 145.75, 15.18, "大洋洲", True),
    "Palau": ("帕劳", "PW", 134.58, 7.52, "大洋洲", False),
    "Réunion": ("法属留尼汪", "RE", 55.53, -21.11, "非洲", True),
    "Saint Kitts and Nevis": ("圣基茨和尼维斯", "KN", -62.78, 17.36, "美洲", False),
    "Saint Lucia": ("圣卢西亚", "LC", -60.98, 13.91, "美洲", False),
    "Samoa": ("萨摩亚", "WS", -172.10, -13.76, "大洋洲", False),
    "Sao Tome and Principe": ("圣多美和普林西比", "ST", 6.61, 0.19, "非洲", False),
    "San Marino": ("圣马力诺", "SM", 12.45, 43.94, "欧洲", False),
    "Seychelles": ("塞舌尔", "SC", 55.49, -4.68, "非洲", False),
    "Singapore": ("新加坡", "SG", 103.82, 1.35, "亚洲", False),
    "Tonga": ("汤加", "TO", -175.20, -21.18, "大洋洲", False),
    "Tuvalu": ("图瓦卢", "TV", 179.20, -8.52, "大洋洲", False),
    "Vatican": ("梵蒂冈", "VA", 12.45, 41.90, "欧洲", False),
}

OUT_LABEL = {c["key"]: c["label"] for c in OUT_CATS}
IN_LABEL = {c["key"]: c["label"] for c in IN_CATS}


def build_cover(base, records):
    """生成 960×540 矢量封面（等距圆柱投影，直接复用同一套填色与数据）。"""
    out_color = {c["key"]: c["color"] for c in OUT_CATS}
    color_of = {r["name"]: out_color[r["out"]] for r in records}

    def proj(lon, lat):
        x = 30 + (lon + 180) / 360 * 900
        y = 92 + (83 - lat) / 143 * 365
        return round(x, 1), round(y, 1)

    paths = []
    for f in base["features"]:
        p = f["properties"]
        col = color_of.get(p["name"], "#334155")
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
            paths.append(f'<path d="{"".join(parts)}" fill="{col}" fill-opacity="0.88" stroke="#0a1a2b" stroke-width="0.5"/>')

    for r in records:
        if not r["schematic"]:
            continue
        x, y = proj(r["lng"], r["lat"])
        paths.append(f'<circle cx="{x}" cy="{y}" r="3.4" fill="{color_of[r["name"]]}" stroke="#071321" stroke-width="1"/>')

    legend = []
    lx = 32
    for c in OUT_CATS[:6]:
        legend.append(
            f'<rect x="{lx}" y="497" width="10" height="10" rx="2" fill="{c["color"]}"/>'
            f'<text x="{lx + 15}" y="506" fill="#d4e0ec" font-size="11">{c["label"]}</text>'
        )
        lx += 32 + len(c["label"]) * 12

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d2a42"/><stop offset="0.6" stop-color="#071627"/><stop offset="1" stop-color="#040d18"/></linearGradient>
  <radialGradient id="glow"><stop offset="0" stop-color="#34d399" stop-opacity="0.14"/><stop offset="1" stop-color="#34d399" stop-opacity="0"/></radialGradient>
</defs>
<rect width="960" height="540" fill="url(#bg)"/>
<circle cx="700" cy="220" r="340" fill="url(#glow)"/>
<text x="32" y="38" fill="#34d399" font-family="monospace" font-size="11" letter-spacing="3">PLANETGIS · VISA GEOGRAPHY</text>
<text x="32" y="72" fill="#f3f7fb" font-family="sans-serif" font-size="28" font-weight="700">中国护照免签 / 落地签互动地图</text>
<text x="32" y="90" fill="#91a6bc" font-family="sans-serif" font-size="12">互免 · 单方免签 · 条件区域免签 · 落地签 · 电子签 · 需提前办签  |  数据截至 2026-12-24</text>
<g>{"".join(paths)}</g>
<line x1="30" y1="480" x2="930" y2="480" stroke="#38bdf8" stroke-opacity="0.22"/>
<g font-family="sans-serif">{"".join(legend)}</g>
<text x="930" y="506" text-anchor="end" fill="#6b8299" font-family="sans-serif" font-size="10">台湾按一个中国原则并入中国 · 微型国家以示意点呈现</text>
</svg>'''
    (OUT_DIR.parent / "cover.svg").write_text(svg, encoding="utf-8")


def main():
    base = json.loads(BASE_GEOJSON.read_text(encoding="utf-8"))
    features = base["features"]
    keys = {f["properties"]["name"] for f in features} | set(MICRO_GEOM)

    for table_name, table in [
        ("MUTUAL", MUTUAL), ("UNILATERAL", UNILATERAL), ("CONDITIONAL", CONDITIONAL),
        ("VOA", VOA), ("EVISA", EVISA), ("NA_NOTES", NA_NOTES),
    ]:
        extra = set(table) - keys
        if extra:
            raise SystemExit(f"{table_name} 含底图不存在的要素：{sorted(extra)}")
        unused = set(table) - keys
        if unused:
            raise SystemExit(f"{table_name} 未覆盖的要素：{sorted(unused)}")

    for set_name, s in [
        ("IN_UNILATERAL_30", IN_UNILATERAL_30), ("IN_TRANSIT_240", IN_TRANSIT_240),
        ("IN_HAINAN_30", IN_HAINAN_30), ("IN_TREATY", IN_TREATY),
    ]:
        extra = s - keys
        if extra:
            raise SystemExit(f"{set_name} 含底图不存在的要素：{sorted(extra)}")

    overlap = (set(MUTUAL) & set(UNILATERAL)) | (set(MUTUAL) & set(CONDITIONAL)) | \
              (set(UNILATERAL) & set(CONDITIONAL)) | (set(VOA) & set(EVISA)) | \
              (set(VOA) & set(MUTUAL)) | (set(EVISA) & set(MUTUAL))
    if overlap:
        raise SystemExit(f"出境分类重叠：{sorted(overlap)}")

    # 合成微型国家属性项（只进 visa.json 与 markers.geojson，不改国界底本）
    synthetic = []
    for name, (name_zh, a2, lng, lat, region, territory) in MICRO_GEOM.items():
        synthetic.append({
            "properties": {
                "name": name, "name_zh": name_zh, "a2": a2,
                "center": [lng, lat], "region": region,
                "territory": 1 if territory else 0,
            }
        })

    records = []
    counts_out = {c["key"]: 0 for c in OUT_CATS}
    counts_in = {c["key"]: 0 for c in IN_CATS}
    region_out = {}
    marker_features = []

    for f in features + synthetic:
        p = dict(f["properties"])
        name = p["name"]
        schematic = f in synthetic
        name_zh = NAME_ZH_FIX.get(name, p["name_zh"])
        region = REGION_OF.get(name, p.get("region", "其他"))
        a2 = p.get("a2", "")

        if name in NA_NOTES:
            out_key, stay, note = "na", "—", NA_NOTES[name]
        elif name in MUTUAL:
            out_key, stay, note = "mutual", *MUTUAL[name]
        elif name in UNILATERAL:
            out_key, stay, note = "unilateral", *UNILATERAL[name]
        elif name in CONDITIONAL:
            out_key, stay, note = "conditional", *CONDITIONAL[name]
        elif name in VOA:
            out_key, stay, note = "voa", *VOA[name]
        elif name in EVISA:
            out_key, stay, note = "evisa", *EVISA[name]
        else:
            out_key = "required"
            stay = "行前办签"
            if name in SCHENGEN:
                note = "申根区成员，须提前申请申根签证；免签不等于可无需签证过境或停留。"
            else:
                note = REQUIRED_NOTES.get(name, "须在出发前向目的国使领馆或签证中心申请相应类别签证。")

        # 来华政策按「最宽松覆盖面」分级着色；全部适用政策写入徽标详述
        badges = []
        if name in IN_TREATY:
            badges.append("双边互免协定（普通护照）")
        if name in IN_UNILATERAL_30:
            in_key = "unilateral30"
            badges.append("全国单方免签 30 天" + ("（长期有效）" if name == "Brunei" else "（延至 2028-12-31）"))
        elif name in IN_TRANSIT_240:
            in_key = "transit240"
        elif name in IN_HAINAN_30:
            in_key = "hainan30"
        elif name in IN_TREATY:
            in_key = "treaty"
        elif name in NA_NOTES:
            in_key = "na"
        else:
            in_key = "visa"
        if name in IN_TRANSIT_240:
            badges.append("240 小时过境免签（57 国）")
        if name in IN_HAINAN_30:
            badges.append("海南 30 天入境免签（81 国，2026-12-18 起）")
        if name == "Russia":
            badges.append("中俄双边免签安排延至 2027-12-31")
        if not badges and in_key not in ("na", "visa"):
            badges.append(IN_LABEL[in_key])

        if in_key == "na":
            in_note = "本国或特殊口径，不适用来华签证分类。"
        elif in_key == "unilateral30":
            in_note = "持有效普通护照来华经商、旅游观光、探亲访友、交流访问、过境不超过 30 天可免签；工作、学习、采访不适用；停留自入境次日起算。"
        elif in_key == "transit240":
            in_note = "须持 240 小时内确定日期及座位的第三国联程客票，从 24 省 65 个开放口岸免签入境，在规定区域内停留 ≤240 小时；工作、学习、采访须办签。"
        elif in_key == "hainan30":
            in_note = "仅限从海南对外开放口岸入境、在海南省行政区域内停留 ≤30 天；工作、学习、新闻采访须提前办签。"
        elif in_key == "treaty":
            in_note = "依中外互免签证协定，持普通护照短期来华免签，具体停留期按协定执行。"
        else:
            in_note = "不符合全国性免签或过境免签条件，须入境前办妥来华签证（海南/邮轮等区域性政策见详情徽标）。"

        counts_out[out_key] += 1
        counts_in[in_key] += 1
        region_out.setdefault(region, {})[out_key] = region_out.setdefault(region, {}).get(out_key, 0) + 1

        center = p.get("center") or [0, 0]
        rec = {
            "name": name,
            "nameZh": name_zh,
            "a2": a2,
            "region": region,
            "schematic": schematic,
            "territory": bool(p.get("territory", 0)),
            "out": out_key,
            "stay": stay,
            "note": note,
            "in": in_key,
            "inNote": in_note,
            "badges": badges,
            "treaty": name in IN_TREATY,
            "lng": round(center[0], 3),
            "lat": round(center[1], 3),
        }
        records.append(rec)
        p["name_zh"] = name_zh
        p["visaOut"] = out_key
        p["visaIn"] = in_key
        p["visaColor"] = next(c["color"] for c in OUT_CATS if c["key"] == out_key)
        p["inColor"] = next(c["color"] for c in IN_CATS if c["key"] == in_key)
        p["region"] = region
        p["visaStay"] = stay
        p["visaNote"] = note
        p["inNote"] = in_note
        p["badges"] = badges
        p["treaty"] = 1 if name in IN_TREATY else 0
        if schematic:
            marker_features.append({
                "type": "Feature",
                "geometry": {"type": "Point", "coordinates": [round(center[0], 3), round(center[1], 3)]},
                "properties": p,
            })
        else:
            f["properties"] = p

    records.sort(key=lambda r: (r["region"], r["nameZh"]))
    data = {
        "meta": {
            "updated": "2026-12-24",
            "sceneCount": len(features),
            "markerCount": len(marker_features),
            "totalCount": len(records),
            "countsOut": counts_out,
            "countsIn": counts_in,
            "regionOut": region_out,
            "officialIn30": 50,
            "officialTransit240": 57,
            "officialHainan30": 81,
            "sources": [
                "中国领事服务网《中外互免签证协定一览表》（更新至 2026-05-29）",
                "国家移民管理局 2026 年第 9 号公告（海南入境免签扩至 81 国，2026-12-18 实施）",
                "中国驻外使领馆《关于延长单方面免签政策的通知》（2026-12-02，49 国延至 2028-12-31）",
                "中国驻俄、驻菲、驻泰、驻巴西使领馆 2026 年领事提醒",
                "VisaRadar（2026-12-19）与 VisaScout（2026-12-02）交叉核验",
            ],
            "disclaimer": "签证与入境政策随时调整，本图仅作地理科普与出行初筛，出行前请务必以目的地移民机关、使领馆及中国领事服务网（cs.mfa.gov.cn）最新公告为准。按一个中国原则，中国台湾并入中国面；中国香港、中国澳门按往来港澳通行证及签注口径办理。",
        },
        "outCats": OUT_CATS,
        "inCats": IN_CATS,
        "countries": records,
    }

    (OUT_DIR / "countries.geojson").write_text(
        json.dumps(base, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    (OUT_DIR / "markers.geojson").write_text(
        json.dumps({"type": "FeatureCollection", "features": marker_features},
                   ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    (OUT_DIR / "visa.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    build_cover(base, records)
    print("[build_china_visa_map] 国界面", len(features), "示意点", len(marker_features), "合计", len(records))
    print("  出境分布:", counts_out)
    print("  来华分布:", counts_in)
    print("  分洲分布:", {k: sum(v.values()) for k, v in region_out.items()})


if __name__ == "__main__":
    main()
