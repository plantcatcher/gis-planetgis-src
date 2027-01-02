"""生成 content/learn/in-pin-codes.md：印度邮政编码（PIN Code）表。

读取 public/maps/in-pin-codes/data/ 下的地图产物，保证速查页与地图口径一致。
沿用站内 ind-regions 的制图合规口径：藏南地区不作为印度行政区呈现。
用法：cd scripts/ref_pages && python3 in_pin_codes.py
"""
import collections
import json
import os

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = os.path.join(ROOT, 'public', 'maps', 'in-pin-codes', 'data')
UPDATED = '2027-01-02'
GROUPS = ['北部', '东部与东北', '南部', '西部与中部', '岛屿']


def load():
    areas = json.load(open(os.path.join(DATA, 'areas.geojson'), encoding='utf-8'))['features']
    districts = json.load(open(os.path.join(DATA, 'districts.json'), encoding='utf-8'))
    by_state = collections.defaultdict(list)
    for d in districts:
        by_state[d['p']].append(d)
    return areas, districts, by_state


def build():
    areas, districts, by_state = load()
    n_all = sum(f['properties']['n'] for f in areas)
    n_uniq = len({z for f in areas for z in f['properties']['zips'].split(',')})
    n_cross = n_all - n_uniq
    n_seg3 = len({z[:3] for f in areas for z in f['properties']['zips'].split(',')})

    grp = collections.defaultdict(lambda: {'p': 0, 'n': 0, 'd': 0})
    for f in areas:
        p = f['properties']
        g = grp[p['group']]
        g['p'] += 1
        g['n'] += p['n']
        g['d'] += p['places']
    grp_rows = [[g, grp[g]['p'], f'{grp[g]["n"]:,}', f'{grp[g]["d"]:,}'] for g in GROUPS if g in grp]

    ar_rows = []
    for f in areas:
        p = f['properties']
        ar_rows.append([
            p['code'], p['nameZh'], p['nameEn'], p['group'], p['capital'],
            f'{p["n"]:,}', p['places'], p['areas'], ', '.join(sorted(p['seg2'])), code(p['center']),
        ])

    # 首位邮区 → 覆盖范围
    reg1 = collections.defaultdict(lambda: {'codes': set(), 'states': collections.Counter()})
    for f in areas:
        p = f['properties']
        for z in p['zips'].split(','):
            reg1[z[0]]['codes'].add(z)
            reg1[z[0]]['states'][p['nameZh']] += 1
    zone_desc = {
        '1': '旁遮普、喜马偕尔、哈里亚纳、查谟和克什米尔、德里、昌迪加尔（北印度）',
        '2': '北方邦、北阿坎德邦',
        '3': '拉贾斯坦邦、古吉拉特邦、达德拉-纳加尔哈维利和达曼-第乌',
        '4': '马哈拉施特拉邦、中央邦、恰蒂斯加尔邦、果阿邦',
        '5': '卡纳塔克邦、安得拉邦、泰伦加纳邦、本地治里',
        '6': '泰米尔纳德邦、喀拉拉邦、拉克沙群岛、本地治里',
        '7': '西孟加拉邦、奥里萨邦、阿萨姆及东北各邦、锡金邦、安达曼-尼科巴群岛',
        '8': '比哈尔邦、贾坎德邦（另有少量北方邦投递区）',
    }
    reg1_rows = [[code(k + 'xxxxx'), zone_desc.get(k, '—'), f'{len(v["codes"]):,}'] for k, v in sorted(reg1.items())]

    sections = []
    for f in areas:
        p = f['properties']
        seg3 = collections.defaultdict(lambda: {'codes': set(), 'dist': collections.Counter()})
        for d in by_state[p['code']]:
            for z in d['codes'].split(','):
                b = seg3[z[:3]]
                b['codes'].add(z)
                b['dist'][d['zh'] or d['n']] += 1
        tbl_rows = []
        for s in sorted(seg3):
            b = seg3[s]
            top = '、'.join(k for k, _ in b['dist'].most_common(3))
            tbl_rows.append([code(s + 'xxx'), len(b['codes']), top, code(min(b['codes']))])
        sections.append(
            f'### {p["nameZh"]}（{p["code"]}）· {p["n"]:,} 个 PIN · {p["places"]:,} 个县/邮区 · '
            f'{p["areas"]} 个三位号段 · 首府 {p["capital"]}\n\n'
            + table(['三位号段', 'PIN 数', '主要县 / 邮区', '示例 PIN'], tbl_rows, raw_cols=(0, 3))
        )

    body = f"""
> 数据快照：**{UPDATED}**（印度邮政部 All India Pincode Directory，2026-07 镜像，GODL-India）。收录 **{n_uniq:,} 个** 6 位 PIN Code，覆盖 **34 个**邦/中央直辖区单元、**{len(districts):,} 个**县/邮区与 **{n_seg3} 个**三位号段。顶部搜索框可输入 PIN（如 `110001`）、三位号段（如 `110`）或县名（如 `New Delhi`）查询。

> 想看成图？打开[印度邮政编码互动地图](/maps/in-pin-codes)：34 个邦/直辖区单元按五大地理分组着色，输入 6 位 PIN 或县名即可定位，点开一个邦还能看它的县与三位号段。

## 一、印度邮政编码怎么读

印度邮编叫 **PIN Code**（Postal Index Number），是 **6 位纯数字**（如 `110001`），按「大邮区 → 分邮区 → 投递分区 → 邮局」四层编排。

{code('110001')} → {code('1')} 是北印度大邮区，{code('11')} 是德里分邮区，{code('110')} 是新德里投递分区，{code('001')} 是具体邮局。

{table(['位次', '含义', '说明'], [
    [code('第 1 位'), '大邮区（Postal Region）', '1–8 对应印度各大地理邮区，9 为军事邮件专用'],
    [code('第 2 位'), '分邮区（Sub-region）', '与大邮区合成两位号段，通常对应邦或邦内大区'],
    [code('第 3 位'), '投递分区（Sorting District）', '与第 1–2 位合成三位号段，通常对应一个县或县群'],
    [code('第 4–6 位'), '投递邮局', '具体到邮局（SO / BO / HO），可用邮局名反查'],
], raw_cols=(0,))}

**四条要点：**

- **6 位纯数字，保留前导 0。** 如 `110001` 不能当整数存。
- **第一位先看大区，前两位大致看邦，但并非严格贴邦界。** 例如 `1` 开头覆盖旁遮普、喜马偕尔、哈里亚纳、查谟和克什米尔、德里与昌迪加尔，跨多个邦。
- **一个 PIN 对应多个邮局，一个县常有多个 PIN。** 本数据以邮局名录为源，按县聚合；最细精度是邮局/投递分区，不是门牌。
- **9 开头是军事邮件。** Army Postal Service 使用 9xxxxx，不对应民用行政区，本表不列入。

## 二、五大地理分组

本页与互动地图把 34 个邦/直辖区单元归成五组：北部、东部与东北、南部、西部与中部、岛屿。这是**便于浏览的编辑分组**，不是印度官方统计口径。

{table(['地理分组', '单元数', 'PIN 数', '县/邮区数'], grp_rows)}

## 三、34 个邦与中央直辖区对照表

`代表 PIN` 取该单元内最靠近单元几何中心的 6 位 PIN；`三位号段数` 列出单元内不同的前三位号段个数。

{table(['代码', '中文名', '英文名', '分组', '首府', 'PIN 数', '县/邮区数', '三位号段', '两位号段', '代表 PIN'], ar_rows, raw_cols=(0, 8))}

## 四、首位大邮区对照表

印度 PIN 的第一位是全国家喻户晓的「大邮区号」，寄件与分拣先看这一位。

{table(['首位号段', '大致范围', 'PIN 数'], reg1_rows, raw_cols=(0,))}

## 五、印度、中国、日本、美国邮编对照

{table(['对比项', '印度', '中国', '日本', '美国'], [
    ['基本写法', '6 位数字', '6 位数字', '7 位（3+4）', '5 位数字（ZIP+4 扩展）'],
    ['编码逻辑', '首位大邮区、前三位投递分区、后三位邮局', '前 2 位省、后 4 位投递局', '前 3 位集配局', '按邮路与分拣中心'],
    ['是否贴行政界', '前两位大致贴邦，不严格', '大致贴省界', '大致贴都道府县', '不贴州界'],
    ['最细精度', '邮局 / 投递分区', '县区或支局', '町域、丁目', '街区 / 楼栋'],
], raw_cols=(0,))}

印度与中国同为 6 位纯数字，但中国前两位绑定省级行政区，印度第一位只是大邮区、前三位才大致对应县。

## 六、各邦三位号段明细

按 34 个邦/直辖区单元分节，列出每个**三位号段**的 PIN 数、PIN 数最多的三个县/邮区和一个示例 PIN。想查某个 6 位 PIN 对应哪个县，用[印度邮政编码互动地图](/maps/in-pin-codes)的搜索框直接输入即可。

{chr(10).join(sections)}

{faq([
    ('印度 PIN 的第一位就是邦代码吗？',
     '不是。第一位是大邮区（1–8），一个大邮区常跨多个邦；前两位大致指向邦或邦内大区，前三位才通常对应一个县或县群，后三位具体到邮局。'),
    ('一个 PIN 能定位到门牌吗？',
     '不能。6 位 PIN 对应一个或若干投递邮局及其服务范围，城市里可能覆盖整个街区，农村可覆盖多个村庄；门牌级定位需要地址库。'),
    ('为什么 9 开头的 PIN 不在表里？',
     '9xxxxx 是印度陆军邮政服务（Army Postal Service）的军事邮件号段，不对应民用邦与县，本表与地图只收录民用 PIN。'),
    ('拉达克和达德拉-纳加尔哈维利和达曼-第乌在表里怎么归？',
     '拉达克 2019 年设为中央直辖区，但站内 ind-regions 采用的 GADM 4.1 边界仍将其并入查谟和克什米尔，故本表将拉达克 PIN 归入 JK；达德拉-纳加尔哈维利与达曼和第乌 2020 年合并为一个中央直辖区，地图中合并为 DH 单元。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}（印度邮政部 All India Pincode Directory，2026-07 镜像，GODL-India），共 {n_uniq:,} 个民用 6 位 PIN。正式寄件与地址校验请以 [India Post 官方 PIN 查询](https://www.indiapost.gov.in/vas/pages/findpincode.aspx) 为准。'),
    ('为什么各邦 PIN 数加起来比全国总数多？',
     f'有 {n_cross} 个 PIN 服务跨邦边境的邮局，本表按所在邦分别计入，所以各邦之和为 {n_all:,}，全国唯一 PIN 为 {n_uniq:,}。'),
])}

## 七、数据来源与核对

- 数据：印度邮政部（Department of Posts）All India Pincode Directory，2026-07 镜像（GODL-India），165,627 条邮局记录；剔除 715 条邦名缺失记录、1,171 条藏南地区记录与 2 条军事邮件（APS CIRCLE）记录后得 {n_uniq:,} 个民用 6 位 PIN（含 {n_cross} 个跨邦重复，各邦之和 {n_all:,}）。
- 口径：按官方 `statename`、`district` 聚合，剔除坐标占位值（如 `1.0, 1.0`）；代表 PIN 取最靠近县/邦几何中心的 PIN。
- 边界：互动地图复用站内 `ind-regions` 的 34 个邦/直辖区合规 WGS84 边界（GADM 4.1）。构建脚本 `scripts/build_in_pin_map.py`。
- **制图合规说明**：GADM 原始数据按印度方面的划法，把中印边界西段的阿克赛钦、喀喇昆仑走廊与东段的藏南地区一并计入印度行政区。本站遵循中国法律法规与地图编制规范，已在数据转换阶段按中方主张界线做剔除处理：**藏南地区（印方所谓「阿鲁纳恰尔邦」）整体属于中国领土，本图不作呈现、其面积亦不计入统计，对应 PIN 记录亦整体剔除**；阿克赛钦与喀喇昆仑走廊归入中国，查谟和克什米尔只保留印方实控部分；GADM 用于标记他国主张版本的 Z 系列重复要素一并去除。地图界线画法以中方主张为准，正式制图请使用自然资源部标准地图服务提供的官方数据。

## 八、延伸阅读

- [印度邮政编码互动地图](/maps/in-pin-codes)：34 个邦/直辖区单元按五大地理分组着色，输入 6 位 PIN、三位号段或县名即可定位。
- [印度行政区划地图](/maps/ind-regions)：邦与中央直辖区、县的行政边界，含制图合规说明。
- [中国邮政编码表](/learn/china-postal-codes)：同为 6 位纯数字，但前两位绑定省级行政区。
- [日本邮政编码表](/learn/japan-postal-codes)：7 位 3+4 邮编，按都道府县、市区町村汇总。
"""

    write_page('in-pin-codes', {
        'slug': 'in-pin-codes',
        'title': f'印度邮政编码表（{n_uniq:,} 个 PIN，2027 最新）：按邦、县查询',
        'summary': f'印度 34 个邦/中央直辖区、{len(districts):,} 个县的 {n_uniq:,} 个 6 位 PIN Code，按大邮区与三位号段汇总对照，输入 PIN 或县名即可查询；讲清首位大邮区、前三位投递分区与中印 6 位邮编的差别。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '印度邮政编码,印度邮编,PIN Code,PINCODE,印度邮编查询,大邮区,县,邮编对照',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入 PIN 或县名，如 110001 / New Delhi / Mumbai',
    }, body)
    print('ok', n_uniq, 'unique PINs,', len(areas), 'states,', len(districts), 'districts,', n_seg3, 'seg3')


if __name__ == '__main__':
    build()
