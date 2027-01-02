"""生成 content/learn/au-postcodes.md：澳大利亚邮政编码表（按州、郊区、号段）。

读取 public/maps/au-postcodes/data/ 下的地图产物，保证速查页与地图口径一致。
用法：cd scripts/ref_pages && python3 au_postcodes.py
"""
import collections
import json
import os

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = os.path.join(ROOT, 'public', 'maps', 'au-postcodes', 'data')
UPDATED = '2027-01-02'
GROUPS = ['东部沿海', '南部与塔斯马尼亚', '西部', '北部与内陆']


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

    grp = collections.defaultdict(lambda: {'p': 0, 'n': 0, 's': 0})
    for f in areas:
        p = f['properties']
        g = grp[p['group']]
        g['p'] += 1
        g['n'] += p['n']
        g['s'] += p['places']
    grp_rows = [[g, grp[g]['p'], f'{grp[g]["n"]:,}', f'{grp[g]["s"]:,}'] for g in GROUPS if g in grp]

    ar_rows = []
    for f in areas:
        p = f['properties']
        ar_rows.append([
            p['code'], p['nameZh'], p['nameEn'], p['group'], p['capital'],
            f'{p["n"]:,}', f'{p["places"]:,}', ', '.join(sorted(p['seg2'])), code(p['center']),
        ])

    # 两位号段 → 州（全国 53 个号段）
    seg2_rows = []
    for f in areas:
        p = f['properties']
        for s, cnt in sorted(p['seg2'].items()):
            seg2_rows.append([code(s + 'xx'), p['nameZh'], p['code'], cnt])
    seg2_rows.sort(key=lambda r: r[0].replace('<code>', '').replace('</code>', ''))

    sections = []
    for f in areas:
        p = f['properties']
        seg2_sub = collections.defaultdict(lambda: {'codes': set(), 'sub': collections.Counter()})
        for d in by_state[p['code']]:
            for z in d['codes'].split(','):
                b = seg2_sub[z[:2]]
                b['codes'].add(z)
                b['sub'][d['zh'] or d['n']] += 1
        tbl_rows = []
        for s in sorted(seg2_sub):
            b = seg2_sub[s]
            top = '、'.join(k for k, _ in b['sub'].most_common(3))
            tbl_rows.append([code(s + 'xx'), len(b['codes']), top, code(min(b['codes']))])
        sections.append(
            f'### {p["nameZh"]}（{p["code"]}）· {p["n"]:,} 个邮编 · {p["places"]:,} 个郊区 · '
            f'{p["areas"]} 个两位号段 · 首府 {p["capital"]}\n\n'
            + table(['两位号段', '邮编数', '主要郊区', '示例邮编'], tbl_rows, raw_cols=(0, 3))
        )

    body = f"""
> 数据快照：**{UPDATED}**（Australian Postcodes，MIT 社区整理，2026-05-27 快照，基于澳大利亚邮政与 ABS 公开资料）。收录澳大利亚 **{n_uniq:,} 个** 4 位邮编（Postcode），覆盖 **8 个州与领地**、**{len(districts):,} 个**郊区（Suburb / Locality）与 **{len(seg2_rows)} 个**两位号段。顶部搜索框可输入邮编（如 `2000`）、两位号段（如 `20`）或郊区名（如 `Sydney`）查询。

> 想看成图？打开[澳大利亚邮政编码互动地图](/maps/au-postcodes)：8 个州与领地按四大地理分组着色，输入 4 位邮编或郊区名即可定位，点开一个州还能看它的郊区与邮编段。

## 一、澳大利亚邮政编码怎么读

澳大利亚邮编叫 **Postcode**，是 **4 位纯数字**（如 `2000`），每个州与领地占用若干连续号段，看前 1–2 位就能大致判断所在州。

{code('2000')} → {code('20')} 是新南威尔士州悉尼中心区的号段；{code('0810')} 是北领地达尔文郊区，首位 `0` 不能丢。

{table(['位次', '含义', '说明'], [
    [code('第 1 位'), '州 / 领地大区', '0 北领地、2 NSW/ACT、3 VIC、4 QLD、5 SA、6 WA、7 TAS（并非严格一一对应）'],
    [code('第 2 位'), '州内分区', '与第 1 位合成两位号段，如 20–29 主要为悉尼及新州东部'],
    [code('第 3–4 位'), '投递局 / 郊区', '按澳大利亚邮政投递区域编排，可覆盖多个相邻郊区'],
], raw_cols=(0,))}

**四条要点：**

- **4 位数字，保留前导 0。** 北领地达尔文等郊区使用 `08xx`，导入数据库时必须用文本列。
- **号段大致按州分配，但不完全贴州界。** 例如 `2620` 一类边境邮编可能同时服务 ACT 与新南威尔士州的郊区，本表按郊区所属州分别计入，因此各州邮编数之和比全国唯一邮编多 {n_cross} 个。
- **PO Box 专用邮编不计入。** 澳大利亚邮政把邮政信箱专用邮编（如 16xx 系列的部分代码）单列，本表只取 Delivery Area（实际投递区）。
- **一个邮编可对应多个郊区。** 例如 `2000` 覆盖悉尼、悉尼南等多个城区；反向则是一个大郊区可能横跨两三个邮编。

## 二、四大地理分组

本页与互动地图把 8 个州与领地归成四组：东部沿海、南部与塔斯马尼亚、西部、北部与内陆。这是**便于浏览的编辑分组**，不是澳大利亚官方统计口径（ABS 官方按州与领地统计）。

{table(['地理分组', '单元数', '邮编数', '郊区数'], grp_rows)}

## 三、8 个州与领地对照表

`代表邮编` 取该州内最靠近州几何中心的 4 位邮编；`两位号段` 列出州内出现的前两位号段。

{table(['代码', '中文名', '英文名', '分组', '首府', '邮编数', '郊区数', '两位号段', '代表邮编'], ar_rows, raw_cols=(0, 8))}

## 四、{len(seg2_rows)} 个两位号段对照表

澳大利亚邮编前两位是州内分区的第一层。本表按号段列出所属州与邮编数；其中 `08` 为北领地专用，`20–29` 集中在新南威尔士州与首都领地。

{table(['两位号段', '州/领地', '代码', '邮编数'], seg2_rows, raw_cols=(0,))}

## 五、澳大利亚、英国、美国、中国邮编对照

{table(['对比项', '澳大利亚', '英国', '美国', '中国'], [
    ['基本写法', '4 位数字', '外向码 + 空格 + 内向码', '5 位数字（ZIP+4 扩展）', '6 位数字'],
    ['编码逻辑', '首位大致按州、后三位投递区', '字母数字双向分拣', '按邮路与分拣中心', '前 2 位省、后 4 位投递局'],
    ['是否贴行政界', '大致贴州界，边境有交叉', '不贴行政界', '不贴州界', '大致贴省界'],
    ['最细精度', '郊区 / 投递区', '街道 / 门牌组', '街区 / 楼栋', '县区或支局'],
], raw_cols=(0,))}

## 六、各州与领地邮编段明细

按州分节，列出每个**两位号段**的邮编数、邮编数最多的三个郊区和一个示例邮编。想查某个 4 位邮编对应哪个郊区，用[澳大利亚邮政编码互动地图](/maps/au-postcodes)的搜索框直接输入即可。

{chr(10).join(sections)}

{faq([
    ('澳大利亚邮编为什么只有 4 位？',
     '澳大利亚邮政按「州号段 + 投递区」设计 4 位编码，覆盖约 2600 个投递区即可满足全国郊区级分拣；更细的投递靠郊区名与街道地址完成，不设 ZIP+4 一类的扩展码。'),
    ('`0810` 这样的前导 0 重要吗？',
     '非常重要。北领地达尔文郊区使用 08xx，去掉前导 0 会变成 810，与南澳大利亚州 5xxx 号段完全不搭。任何导入或比对都要把邮编当文本处理。'),
    ('一个邮编能对应几个郊区？',
     '常见情况是一个邮编覆盖多个相邻郊区，例如 2000 覆盖悉尼城区多个 Suburb；反之，面积较大的郊区也可能横跨两三个邮编。寄件时郊区名（Suburb）与州缩写（NSW/VIC 等）都要写全。'),
    ('为什么各州邮编数加起来比全国唯一邮编多？',
     f'有 {n_cross} 个 4 位邮编跨州服务边境郊区，本表按郊区所属州分别计入，所以各州之和为 {n_all:,}，全国唯一邮编为 {n_uniq:,}。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}（Australian Postcodes，MIT 社区整理，2026-05-27 版，基于澳大利亚邮政与 ABS 公开资料）。正式寄件与地址校验请以 [Australia Post 官方邮编查询](https://auspost.com.au/postcode) 为准。'),
])}

## 七、数据来源与核对

- 数据：Australian Postcodes（MIT 社区整理，2026-05-27 快照，`github.com/schappim/australian-postcodes`），16,511 条记录；只取 16,237 条 Delivery Area，剔除 274 条 PO Box 专用邮编。
- 口径：按郊区所属州聚合，4 位邮编保留前导 0；代表邮编取最靠近州几何中心的邮编；缺失坐标的郊区按同邮编均值或州质心补齐。
- 边界：互动地图用站内 `au-regions` 的 8 个州与领地 WGS84 边界（GADM 4.1），不含境外领地。构建脚本 `scripts/build_au_postal_map.py`。
- 快照不等于实时数据，寄件以澳大利亚邮政官网为准。

## 八、延伸阅读

- [澳大利亚邮政编码互动地图](/maps/au-postcodes)：8 个州与领地按四大地理分组着色，输入 4 位邮编、两位号段或郊区名即可定位。
- [澳大利亚行政区划地图](/maps/au-regions)：州、领地与地方政府区（LGA）的行政边界。
- [英国邮政编码表](/learn/uk-postcodes)：字母数字混合的双向分拣邮编。
- [美国 ZIP Code 表](/learn/us-zip-codes)：同为纯数字、按邮路编排的邮编体系。
"""

    write_page('au-postcodes', {
        'slug': 'au-postcodes',
        'title': f'澳大利亚邮政编码表（{n_uniq:,} 个邮编，2027 最新）：按州、郊区查询',
        'summary': f'澳大利亚 8 个州与领地、{len(districts):,} 个郊区的 {n_uniq:,} 个 4 位邮政编码（Postcode），按州与两位号段汇总对照，输入邮编或郊区名即可查询；讲清前导 0、州号段分配与 PO Box 专用码，以及英美中邮编的差别。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '澳大利亚邮政编码,澳大利亚邮编,澳洲邮编,Postcode,澳大利亚邮编查询,郊区,州号段,邮编对照',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入邮编或郊区名，如 2000 / Sydney / 0810',
    }, body)
    print('ok', n_uniq, 'unique codes,', len(areas), 'states,', len(districts), 'suburbs')


if __name__ == '__main__':
    build()
