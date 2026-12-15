"""生成学习页：content/learn/china-railway-station-codes.md
全国铁路车站电报码全表（3423 站），依据 12306 station_name.js。

数据源：
  - 12306 station_name.js（3423 站，电报码/拼音码/站名/城市，2026-12 抓取）
  - TrainVis StationInfo.json（省份/铁路局/站级坐标，2021，CC 归档）
  - nearest.json 城市表（省份/城市级坐标补缺）

用法：cd scripts/ref_pages && python railway_station_codes.py
"""
import collections
import json
import os

from common import LEARN, ROOT, code, faq, table, write_page

STATIONS = os.path.join(ROOT, '_g', '_railway_stations_flat.json')
DATA_CUTOFF = '2026-12-15'
UPDATED = '2026-12-15'
SLUG = 'china-railway-station-codes'

# 电报码末位字母 → 铁路局（由数据自动推断，见 build_tail_map）
TAIL_BUREAU_NAME = {
    'P': '北京铁路局', 'Q': '广州铁路（集团）公司', 'H': '上海铁路局',
    'B': '哈尔滨铁路局', 'T': '沈阳铁路局', 'J': '兰州铁路局',
    'W': '成都铁路局', 'K': '济南铁路局', 'N': '武汉铁路局',
    'Y': '西安铁路局', 'Z': '南宁铁路局', 'V': '太原铁路局',
    'M': '昆明铁路局', 'D': '原锦州铁路局（沈阳局）', 'F': '郑州铁路局',
    'X': '原齐齐哈尔铁路局（哈尔滨局）', 'G': '南昌铁路局',
    'S': '原福州铁路分局（南昌局）', 'R': '乌鲁木齐铁路局',
    'C': '呼和浩特铁路局', 'L': '原吉林铁路局（沈阳局）',
    'E': '成都铁路局（旧码段）', 'O': '青藏铁路公司',
}


def load():
    return json.load(open(STATIONS, encoding='utf-8'))


def build_tail_map(stations):
    """验证末位字母→铁路局规律：只留样本≥10 且纯度≥85% 的字母。"""
    d = collections.defaultdict(collections.Counter)
    for x in stations:
        if x['bureau']:
            d[x['tele'][-1]][x['bureau']] += 1
    result = {}
    for tail, ctr in d.items():
        total = sum(ctr.values())
        top, n = ctr.most_common(1)[0]
        if total >= 10 and n / total >= 0.85:
            result[tail] = (top, n, total)
    return result


def build():
    stations = load()
    total = len(stations)
    tail_map = build_tail_map(stations)

    # 分省统计
    by_prov = collections.Counter(x['prov'] or '未标注' for x in stations)
    prov_rows = [[code(p) if len(p) == 2 else p, p, f'{n:,}']
                 for p, n in sorted(by_prov.items(), key=lambda kv: -kv[1])]
    prov_rows.append(['', '合计', f'{total:,}'])

    # 末位字母→铁路局表
    tail_rows = []
    for tail in sorted(tail_map, key=lambda k: -tail_map[k][2]):
        bureau, n, tot = tail_map[tail]
        tail_rows.append([code(tail), TAIL_BUREAU_NAME.get(tail, bureau), f'{tot:,}',
                          f'{n / tot * 100:.0f}%'])

    # 城市站数排名
    by_city = collections.Counter(x['city'] for x in stations)
    city_rows = [[code(c), c, f'{n:,}'] for c, n in by_city.most_common(20)]

    # 全表：按电报码排序（便于按码查），一行一站
    rows = []
    for x in sorted(stations, key=lambda s: (s['tele'], s['name'])):
        rows.append([
            code(x['tele']), x['name'], code(x['pinyin']), code(x['abbr']),
            x['city'], x['prov'] or '—', x['bureau'] or '—',
        ])

    body = f"""> 数据更新：**{DATA_CUTOFF}**。车站名单与电报码来自 12306 官方车站数据（{total:,} 站），省份与铁路局信息由公开车站资料补全，覆盖 {sum(1 for x in stations if x['prov']) / total * 100:.1f}%。
>
> 🗺️ 地图版：→ [全国铁路车站代码地图](/maps/china-railway-stations)，按城市聚合，点城市看全部车站与电报码，支持按电报码 / 站名 / 城市搜索。

## 一、这是什么

买火车票时你在 12306 上选「北京南」，系统内部认的却是一个三字母代码 `VNP`。这个代码叫**车站电报码**（Telegraph Code / 电报略号），是铁路系统给每个车站编的**唯一三字母代号**，用于售票、调度、行车指挥和货运单据。

它和日常看到的几个代码不是一回事：

- **电报码**：`VNP`，3 位字母，铁路内部系统用，本文主角；
- **拼音码**：`beijingnan`，12306 网址和程序里的站名转写；
- **城市码**：`0357`，12306 给城市编的 4 位数字码，和车站是两回事；
- **TMIS 码**：5 位数字，早期铁路信息系统的车站码，现在官方数据里已不公开列出。

一个容易踩的坑：全国有多个「北京」站（北京、北京北、北京东、北京南、北京西、北京朝阳……），它们的电报码各不相同。**拍电报或写货运单时写错一个字母，货就发到另一个站了**。

## 二、20 个常见站的代码

| 车站 | 电报码 | 拼音码 | 城市 |
|---|---|---|---|
| 北京 | BJP | beijing | 北京 |
| 北京北 | VAP | beijingbei | 北京 |
| 北京南 | VNP | beijingnan | 北京 |
| 北京西 | BXP | beijingxi | 北京 |
| 上海 | SHH | shanghai | 上海 |
| 上海虹桥 | AOH | shanghaihongqiao | 上海 |
| 广州 | GZQ | guangzhou | 广州 |
| 广州南 | IZQ | guangzhounan | 广州 |
| 深圳 | SZQ | shenzhen | 深圳 |
| 深圳北 | IOQ | shenzhenbei | 深圳 |
| 长沙 | CSQ | changsha | 长沙 |
| 武汉 | WHN | wuhan | 武汉 |
| 成都 | CDW | chengdu | 成都 |
| 重庆北 | CUW | chongqingbei | 重庆 |
| 西安 | XAY | xian | 西安 |
| 杭州东 | HGH | hangzhoudong | 杭州 |
| 南京南 | NKH | nanjingnan | 南京 |
| 郑州 | ZZF | zhengzhou | 郑州 |
| 哈尔滨 | HBB | haerbin | 哈尔滨 |
| 昆明 | KMM | kunming | 昆明 |

（上表代码按 12306 数据核对，完整的 {total:,} 站在第六节。）

## 三、电报码怎么读：末位字母藏着铁路局

电报码不是按拼音首字母随便编的。观察大量车站会发现一个规律：**末尾字母往往对应所属的铁路局**（老称铁路管理局）。例如北京地区各站几乎都以 `P` 结尾（VAP/BJP/VNP/BXP），广州地区以 `Q` 结尾（GZQ/IZQ），哈尔滨地区以 `B` 结尾（HBB）。

用 12306 全量数据交叉验证，这个规律在样本充足的字母上准确率超过 85%：

{table(['末位字母', '对应铁路局', '车站数', '规律符合率'], tail_rows, raw_cols=(0,))}

这张表怎么读：`VNP`（北京南）末位 `P` → 北京铁路局；`GZQ`（广州）末位 `Q` → 广州铁路（集团）公司。

**为什么会有这个规律？** 电报码早期按铁路局分区编制，同一局的车站共用一个尾字母，头两位再区分具体车站。后来历经多次铁路局拆分合并，尾字母被继承下来，成了今天看到的局面。所以尾字母反映的是**历史隶属**，不是现在的行政归属——例如 `X` 对应原齐齐哈尔铁路局，如今已并入哈尔滨局。

需要注意：**这不是官方公开规则**，是从数据里归纳出的规律，个别车站（尤其新建站和小站）不遵守。查具体车站，还是以下面的全表为准。

## 四、全国车站分布

按省级行政区统计，广东（230 站）、黑龙江（227 站）、河北（195 站）位列前三。黑龙江车站多，是因为国有林区、垦区铁路支线密集，很多小镇都有自己的车站。

{table(['代码', '省级行政区', '车站数'], prov_rows, raw_cols=(0,))}

从城市看，北京以 65 个车站遥遥领先（含各方向客站、货运站、乘降所），哈尔滨 58 个次之。铁路枢纽城市的「多站」现象，正是电报码必须精确到站、不能只到城市的原因。

{table(['代码', '城市', '车站数'], city_rows, raw_cols=(0,))}

## 五、和身份证、行政区划代码的区别

| 对比项 | 车站电报码 | 行政区划代码 | 身份证前六位 |
|---|---|---|---|
| 形式 | 3 位字母（`VNP`） | 6 位数字（`110101`） | 6 位数字（地址码） |
| 标识对象 | 一座火车站 | 一个县级行政区 | 首次办证户籍地 |
| 唯一性 | 一站一码，同城多站不同码 | 一县一码 | 一人一码，前六位可重复 |
| 主管 | 中国国家铁路集团 | 民政部 | 公安部 |

三者没有直接对应关系。车站可能在行政区划调整后仍沿用旧电报码（例如地名改了，站名和电报码不变）。想按地区查车站，用本页的城市列；想按代码查行政区，见[行政区划代码全表](/learn/china-admin-division-codes)。

## 六、全国车站电报码全表（{total:,} 条）

按电报码字母顺序排列。搜索框支持电报码、拼音码、站名、城市即时筛选，例如输入 `VNP` 或 `北京南`。

{table(['电报码', '站名', '拼音码', '缩写', '城市', '省份', '铁路局'], rows, raw_cols=(0, 2, 3))}

{faq([
    ('电报码和车站代码是一回事吗？',
     '不完全是。铁路系统里并存过三套编码：3 位字母的**电报码**（本页收录，至今仍在售票和调度系统使用）、5 位数字的 **TMIS 车站码**（早期信息系统用，官方已不再公开列出）、以及 12306 内部的城市码（4 位数字，标识城市而非车站）。日常说「车站代码」多指电报码。'),
    ('为什么北京有这么多电报码不同的站？',
     '电报码标识的是**具体车站**，不是城市。北京有北京站（BJP）、北京北（VAP）、北京南（VNP）、北京西（BXP）、北京朝阳（IFP）、北京大兴（IPP）等，各自是独立的运输单元，售票和调度必须区分。所以查代码时一定要写全站名。'),
    ('末位字母对应铁路局的规律可靠吗？',
     '对多数老站可靠（数据验证符合率超 85%），但这是从数据归纳的规律，不是官方规则。铁路局历经多次拆分合并，尾字母反映的是历史隶属；新建站和小站也可能不遵守。查具体车站请以全表为准。'),
    ('这份数据有多新？',
     '车站名单和电报码来自 12306 官方车站数据，抓取于 2026-12-15，共 3423 站。省份和铁路局信息来自公开车站资料（2021 年版），覆盖约 97.5%；未匹配到的少量新站标「—」。车站坐标同样以公开资料为准，仅供地图定位参考。'),
    ('电报码能自己编吗？',
     '不能。电报码由铁路主管部门统一编制和维护，是行车和货运单据的法定标识。本页数据仅供查询和学习使用，不可用于实际铁路业务。'),
])}

## 七、数据来源

- 车站名单与电报码：12306 官方车站数据 `station_name.js`，抓取于 {DATA_CUTOFF}，共 {total:,} 站。
- 省份、铁路局与坐标：TrainVis 开源车站信息数据集（依据 12306 与 moerail 整理，2021），以及本项目 nearest 城市坐标表。
- 末位字母规律：由本页全量数据归纳，非官方规则，已标注符合率。
"""

    path = write_page(SLUG, {
        'slug': SLUG,
        'title': '全国铁路车站电报码查询表（3423 站）：站名 / 拼音码 / 末位字母规律',
        'summary': f'12306 官方数据整理的全国 {total:,} 个火车站电报码全表，含 VNP=北京南、BJP=北京、GZQ=广州 等常用代码，支持按电报码、站名、拼音、城市即时检索。讲清电报码与拼音码、城市码、TMIS 码的区别，揭示末位字母对应铁路局的规律，附分省与热门城市车站数统计。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '铁路车站代码, 电报码, 12306, 车站三字码, 拼音码, 铁路局, 交通地理, 地理编码',
        'cover': 'https://blogphoto.planetgis.cn/PicGo/2026-12-15-learn-railway-station-codes-cover.jpg',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入电报码、拼音码、站名或城市，如 VNP / 北京南 / beijing',
    }, body)

    print('wrote', path)
    print('stations', total, 'provinces', len(by_prov), 'cities', len(by_city))
    print('tail rules', len(tail_map))


if __name__ == '__main__':
    build()
