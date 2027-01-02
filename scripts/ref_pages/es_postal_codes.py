"""生成 content/learn/es-postal-codes.md：西班牙邮政编码表（按自治区、省份）。

读取 public/maps/es-postal-codes/data/ 下的地图产物，保证速查页与地图口径一致。
用法：cd scripts/ref_pages && python3 es_postal_codes.py
"""
import collections
import json
import os

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = os.path.join(ROOT, 'public', 'maps', 'es-postal-codes', 'data')
UPDATED = '2027-01-02'
GROUPS = ['北部与西北', '中部高原', '东部与地中海', '南部与岛屿']


def load():
    areas = json.load(open(os.path.join(DATA, 'areas.geojson'), encoding='utf-8'))['features']
    districts = json.load(open(os.path.join(DATA, 'districts.json'), encoding='utf-8'))
    by_comm = collections.defaultdict(list)
    for d in districts:
        by_comm[d['p']].append(d)
    return areas, districts, by_comm


def seg_ranges(codes):
    segs = sorted({c[:2] for c in codes})
    out, start, prev = [], None, None
    for s in segs + [None]:
        if start is None:
            start = prev = s
            continue
        if s is not None and prev.isdigit() and s.isdigit() and int(s) == int(prev) + 1:
            prev = s
            continue
        out.append(start if start == prev else f'{start}–{prev}')
        start = prev = s
    return ','.join(out)


def build():
    areas, districts, by_comm = load()
    n_all = sum(f['properties']['n'] for f in areas)

    grp = collections.defaultdict(lambda: {'p': 0, 'n': 0, 'd': 0})
    for f in areas:
        p = f['properties']
        g = grp[p['group']]
        g['p'] += 1
        g['n'] += p['n']
        g['d'] += p['places']
    grp_rows = [[g, grp[g]['p'], f'{grp[g]["n"]:,}', grp[g]['d']] for g in GROUPS if g in grp]

    ar_rows = []
    for f in areas:
        p = f['properties']
        ar_rows.append([
            p['code'], p['nameZh'], p['nameEn'], p['group'], p['capital'],
            f'{p["n"]:,}', p['places'], ', '.join(sorted(p['seg2'])), code(p['center']),
        ])

    dept_rows = []
    for d in sorted(districts, key=lambda x: x['codes'].split(',')[0]):
        inec = d['codes'].split(',')[0][:2]
        ar = next(f['properties'] for f in areas if f['properties']['code'] == d['p'])
        dept_rows.append([
            code(inec), d['zh'], d['n'], ar['nameZh'], f'{d["z"]:,}', code(d['rep']),
        ])

    sections = []
    for f in areas:
        p = f['properties']
        tbl_rows = []
        for d in sorted(by_comm[p['code']], key=lambda x: x['codes'].split(',')[0]):
            inec = d['codes'].split(',')[0][:2]
            tbl_rows.append([
                code(inec), d['zh'], d['n'], f'{d["z"]:,}',
                seg_ranges(d['codes'].split(',')), code(d['rep']),
            ])
        sections.append(
            f'### {p["nameZh"]}（{p["nameEn"]}）· {p["n"]:,} 个邮编 · {p["places"]} 个省 · '
            f'省号 {"、".join(sorted(p["seg2"]))}\n\n'
            + table(['INE 省号', '中文省名', '西文省名', '邮编数', '邮编号段', '代表邮编'], tbl_rows, raw_cols=(0, 5))
        )

    body = f"""
> 数据快照：**{UPDATED}**（GeoNames ES，CC BY 4.0，2027 年 1 月）。收录西班牙 **{n_all:,} 个** 5 位邮编（Código postal），覆盖 **17 个自治区与休达、梅利利亚两座自治市**（地图合并为 18 个单元）、**52 个省**。顶部搜索框可输入邮编（如 `28001`）、两位 INE 省号（如 `28`）或省名（如 `马德里`）查询。

> 想看成图？打开[西班牙邮政编码互动地图](/maps/es-postal-codes)：18 个自治区级单元按四大地理分组着色，输入 5 位邮编或省名即可定位，点开一个自治区还能看它的省份与邮编段。

## 一、西班牙邮政编码怎么读

西班牙邮编叫 **Código postal**，是 **5 位纯数字**（如 `28001`）。最有用的规律是：**前两位就是 INE 省代码**（01–52），与西班牙国家统计局（INE）的省份编号一一对应。

{code('28001')} → {code('28')} 是马德里省，{code('001')} 是马德里市内的投递区；{code('08')} 是巴塞罗那省，{code('51')} / {code('52')} 分别是休达和梅利利亚。

{table(['位次', '含义', '说明'], [
    [code('第 1–2 位'), 'INE 省代码', '01–52 覆盖 50 个省与休达、梅利利亚两座自治市，前两位即可锁定省份'],
    [code('第 3–5 位'), '投递局 / 街区', '按市镇与投递路线编排，大城市按街区细分（如马德里 28001–28055）'],
], raw_cols=(0,))}

**四条要点：**

- **5 位纯数字，保留前导 0。** 如 `01001`（阿拉瓦省维多利亚）不能当整数存。
- **前两位贴省界，但不贴市镇界。** 一个邮编可服务多个市镇，一个市镇也可能持有多个邮编；少数边境飞地（如特雷维尼奥伯爵领）存在跨省投递。
- **省号与自治区不同级。** 52 个省归属 17 个自治区与 2 座自治市，地图按自治区聚合着色，详情卡再按省号列出投递细分。
- **休达与梅利利亚在地图中合并展示。** 两座自治市分别为 INE 51、52，边界图中合成一个「休达与梅利利亚」单元，速查页仍分列两行。

## 二、四大地理分组

本页与互动地图把 18 个自治区级单元归成四组：北部与西北、中部高原、东部与地中海、南部与岛屿。这是**便于浏览的编辑分组**，不是西班牙官方统计口径。

{table(['地理分组', '单元数', '邮编数', '省份数'], grp_rows)}

## 三、18 个自治区级单元对照表

`代表邮编` 取该单元内最靠近几何中心的 5 位邮编；`省号段` 列出所辖省份的 INE 两位代码。

{table(['代码', '中文名', '西文名', '分组', '首府', '邮编数', '省份数', 'INE 省号段', '代表邮编'], ar_rows, raw_cols=(0, 8))}

## 四、{len(dept_rows)} 个 INE 省号对照表

西班牙邮编前两位即 INE 省号。本表按省号排序，列出每个省的中文名、西文名、所属自治区、邮编数与代表邮编。

{table(['INE 省号', '中文省名', '西文省名', '所属自治区', '邮编数', '代表邮编'], dept_rows, raw_cols=(0, 5))}

## 五、西班牙、法国、德国、中国邮编对照

{table(['对比项', '西班牙', '法国', '德国', '中国'], [
    ['基本写法', '5 位数字', '5 位数字', '5 位数字', '6 位数字'],
    ['编码逻辑', '前 2 位 INE 省号、后 3 位投递局', '前 2 位省号、后 3 位投递局', '前 2 位邮政区，不贴州界', '前 2 位省、后 4 位投递局'],
    ['是否贴行政界', '前两位贴省界', '前两位贴省界', '不贴州界', '大致贴省界'],
    ['最细精度', '市镇 / 街区', '市镇 / 街区', '街道 / 大客户', '县区或支局'],
], raw_cols=(0,))}

西班牙与法国的邮编逻辑最接近，都是「前两位省号 + 后三位投递局」；差别在于西班牙用纯数字 01–52，法国科西嘉用 2A / 2B。

## 六、52 省邮编明细（按自治区）

按 18 个自治区级单元分节，列出每个省的邮编数、邮编号段与代表邮编。`邮编号段` 中的区间写作 `08–11`，表示 INE 省号 08 至 11。想查某个 5 位邮编落在哪个省，用[西班牙邮政编码互动地图](/maps/es-postal-codes)的搜索框直接输入即可。

{chr(10).join(sections)}

{faq([
    ('西班牙邮编前两位和 INE 省代码完全一样吗？',
     '基本一样：01–52 对应 50 个省与休达、梅利利亚两座自治市。少数邮编因飞地或跨省投递会落在相邻省，本数据按 GeoNames 中该两位号段的多数省归属统计。'),
    ('加那利群岛与巴利阿里群岛的邮编有什么规律？',
     '加那利群岛占 35（拉斯帕尔马斯）与 38（圣克鲁斯-德特内里费）两个省号，巴利阿里群岛占 07；岛屿邮编同样遵循「前两位省号」的规则。'),
    ('`28001` 这样的邮编能定位到街道吗？',
     '不能到门牌。马德里、巴塞罗那等大城市按街区细分邮编（如 28001–28055），乡镇则一个邮编覆盖多个村落；街道级定位需要地址库。'),
    ('休达和梅利利亚为什么在图上是一个单元？',
     '站内 esp-regions 的自治区边界把两座北非自治市合并为「休达与梅利利亚」一个多边形；速查页仍按 INE 51、52 分列两行，地图上的单元包含两市全部 17 个邮编。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}（GeoNames ES，CC BY 4.0），共 {n_all:,} 个 5 位邮编。正式寄件与地址校验请以 [Correos 官方邮编查询](https://www.correos.es/es/es/herramientas/localizador/buscaServicios) 为准。'),
])}

## 七、数据来源与核对

- 数据：GeoNames ES（CC BY 4.0，`download.geonames.org/export/zip/ES.zip`），快照 {UPDATED}，37,867 条记录 / {n_all:,} 个唯一 5 位邮编。
- 口径：按邮编前两位（INE 省号）归省，15 个号段存在少量跨省记录时按多数省归属；再按省面所属自治区聚合；代表邮编取最靠近自治区/省几何中心的邮编。
- 边界：互动地图用站内 `esp-regions` 的 18 个自治区级单元与 52 个省 WGS84 边界（GADM 4.1）。构建脚本 `scripts/build_es_postal_map.py`。
- 快照不等于实时数据，寄件以西班牙邮政官网为准。

## 八、延伸阅读

- [西班牙邮政编码互动地图](/maps/es-postal-codes)：18 个自治区级单元按四大地理分组着色，输入 5 位邮编、2 位省号或省名即可定位。
- [西班牙行政区划地图](/maps/esp-regions)：自治区与省份的行政边界，可与本图的邮编分区对照。
- [法国邮政编码表](/learn/fr-postal-codes)：同为前两位省号的 5 位邮编体系。
- [德国邮政编码表](/learn/de-postal-codes)：同为 5 位数字，但号段与联邦州不贴合。
"""

    write_page('es-postal-codes', {
        'slug': 'es-postal-codes',
        'title': f'西班牙邮政编码表（{n_all:,} 个邮编，2027 最新）：按自治区、省份查询',
        'summary': f'西班牙 17 个自治区与 2 座自治市、52 个省的 {n_all:,} 个 5 位邮政编码（Código postal），按 INE 省号与自治区汇总对照，输入邮编或省名即可查询；讲清前两位即 INE 省代码、与法国和德国邮编的差别。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '西班牙邮政编码,西班牙邮编,Código postal,西班牙邮编查询,INE省代码,自治区,邮编对照',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入邮编或省名，如 28001 / 马德里 / 巴塞罗那',
    }, body)
    print('ok', n_all, 'codes,', len(areas), 'communities,', len(districts), 'provinces')


if __name__ == '__main__':
    build()
