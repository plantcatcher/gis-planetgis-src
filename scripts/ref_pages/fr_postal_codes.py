"""生成 content/learn/fr-postal-codes.md：法国邮政编码表（按大区、省份）。

读取 public/maps/fr-postal-codes/data/ 下的地图产物，保证速查页与地图口径一致。
用法：cd scripts/ref_pages && python3 fr_postal_codes.py
"""
import collections
import json
import os

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = os.path.join(ROOT, 'public', 'maps', 'fr-postal-codes', 'data')
UPDATED = '2027-01-02'
GROUPS = ['首都与北部', '东部与阿尔卑斯', '西部与西南', '地中海与科西嘉']


def load():
    areas = json.load(open(os.path.join(DATA, 'areas.geojson'), encoding='utf-8'))['features']
    districts = json.load(open(os.path.join(DATA, 'districts.json'), encoding='utf-8'))
    by_reg = collections.defaultdict(list)
    for d in districts:
        by_reg[d['p']].append(d)
    return areas, districts, by_reg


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
    areas, districts, by_reg = load()
    n_all = sum(f['properties']['n'] for f in areas)
    n_groups = len(GROUPS)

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

    # 省号 → 省（法国邮编前两位即省号）
    dept_rows = []
    for d in sorted(districts, key=lambda x: x['codes'].split(',')[0]):
        dno = d['codes'].split(',')[0][:2]
        ar = next(f['properties'] for f in areas if f['properties']['code'] == d['p'])
        dept_rows.append([
            code(dno), d['zh'], d['n'], ar['nameZh'], f'{d["z"]:,}', code(d['rep']),
        ])

    sections = []
    for f in areas:
        p = f['properties']
        tbl_rows = []
        for d in sorted(by_reg[p['code']], key=lambda x: x['codes'].split(',')[0]):
            dno = d['codes'].split(',')[0][:2]
            tbl_rows.append([
                code(dno), d['zh'], d['n'], f'{d["z"]:,}',
                seg_ranges(d['codes'].split(',')), code(d['rep']),
            ])
        sections.append(
            f'### {p["nameZh"]}（{p["nameEn"]}）· {p["n"]:,} 个邮编 · {p["places"]} 个省 · '
            f'省号 {"、".join(sorted(p["seg2"]))}\n\n'
            + table(['省号', '中文省名', '法文省名', '邮编数', '邮编号段', '代表邮编'], tbl_rows, raw_cols=(0, 5))
        )

    body = f"""
> 数据快照：**{UPDATED}**（GeoNames FR，CC BY 4.0，2027 年 1 月）。收录法国本土 **{n_all:,} 个** 5 位邮编（Code postal），覆盖 **13 个大区**、**96 个省**（含科西嘉 2A / 2B）。顶部搜索框可输入邮编（如 `75001`）、两位省号（如 `75`）或省名（如 `巴黎`）查询。

> 想看成图？打开[法国邮政编码互动地图](/maps/fr-postal-codes)：13 个大区按四大地理分组着色，输入 5 位邮编或省名即可定位，点开一个大区还能看它的省份与邮编段。

## 一、法国邮政编码怎么读

法国邮编叫 **Code postal**，是 **5 位纯数字**（如 `75001`）。它最直观的一点是：**前两位就是省编号**（Département），科西嘉用 `2A`、`2B` 两个字母数字混合代码。

{code('75001')} → {code('75')} 是巴黎省，{code('001')} 是巴黎市内的投递区；{code('2A')} / {code('2B')} 分别对应南科西嘉省与上科西嘉省。

{table(['位次', '含义', '说明'], [
    [code('第 1–2 位'), '省编号', '01–95 对应本土 96 省中的 94 省，2A / 2B 为科西嘉；海外省另有 971–978 号段'],
    [code('第 3–5 位'), '投递局 / 街区', '按市镇与投递线路编排，大城市按街区细分（如巴黎 75001–75020）'],
], raw_cols=(0,))}

**四条要点：**

- **5 位纯数字，保留前导 0。** 例如 `01000`（安省布雷斯地区布尔格）不能当整数存。
- **前两位贴省界，但不贴市镇界。** 一个省往往有几十到上百个邮编；一个邮编也可能被多个相邻市镇共用，所以不能由邮编唯一反推市镇。
- **CEDEX 不是独立邮编。** 企业、行政机关大批邮件使用的 `75001 CEDEX` 一类后缀，只是在同一 5 位编码上加了投递类别，本表不计为独立邮编。
- **本表只含法国本土 96 省。** 海外省（瓜德罗普 971、马提尼克 972、法属圭亚那 973、留尼汪 974、马约特 976）与海外属地不计入本土大区图。

## 二、四大地理分组

本页与互动地图把 13 个大区归成四组，便于浏览：首都与北部、东部与阿尔卑斯、西部与西南、地中海与科西嘉。这是**便于浏览的编辑分组**，不是法国官方统计口径（官方常用「法国本土 / 海外」或 INSEE 区域划分）。

{table(['地理分组', '大区数', '邮编数', '省份数'], grp_rows)}

## 三、13 个大区对照表

`代表邮编` 取该大区内最靠近大区几何中心的 5 位邮编；`省号段` 列出大区所辖省份的省编号。

{table(['代码', '中文名', '法文名', '分组', '首府', '邮编数', '省份数', '省号段', '代表邮编'], ar_rows, raw_cols=(0, 8))}

## 四、{len(dept_rows)} 个省号对照表

法国邮编前两位即省号。本表按省号排序，列出每个省所属大区、邮编数与代表邮编。

{table(['省号', '中文省名', '法文省名', '所属大区', '邮编数', '代表邮编'], dept_rows, raw_cols=(0, 5))}

## 五、法国、德国、英国、中国邮编对照

{table(['对比项', '法国', '德国', '英国', '中国'], [
    ['基本写法', '5 位数字', '5 位数字', '外向码 + 空格 + 内向码', '6 位数字'],
    ['编码逻辑', '前 2 位省号、后 3 位投递局', '前 2 位邮政区，不贴州界', '字母 + 数字，分区分层', '前 2 位省、后 4 位投递局'],
    ['是否贴行政界', '前两位贴省界', '不贴州界', '邮政区不贴行政界', '大致贴省界'],
    ['最细精度', '市镇 / 街区', '街道 / 大客户', '街道 / 门牌组', '县区或支局'],
], raw_cols=(0,))}

法国与德国都是 5 位纯数字，但法国把**前两位直接绑定省编号**，德国的 Leitregion 则与联邦州边界不重合。这也是法国邮编适合用来反查省份的原因。

## 六、本土 96 省邮编明细（按大区）

按 13 个大区分节，列出每个省的邮编数、邮编号段与代表邮编。`邮编号段` 中的区间写作 `75–77`，表示省号 75 至 77。想查某个 5 位邮编落在哪个省，用[法国邮政编码互动地图](/maps/fr-postal-codes)的搜索框直接输入即可。

{chr(10).join(sections)}

{faq([
    ('法国邮编前两位一定是省号吗？',
     '本土 96 省基本如此：01–95 对应 94 个省，科西嘉为 2A / 2B。少数边境邮编会出现跨省投递，本数据按该邮编在名录中的主要归属省统计；海外省另有 971–978 号段。'),
    ('`75001 CEDEX` 和普通 `75001` 有什么区别？',
     'CEDEX（Courrier d’Entreprise à Distribution Exceptionnelle）是面向企业、行政机关的大宗邮件投递类别，附在原有 5 位邮编之后，不改变地理归属。整理地址时先去掉 CEDEX 后缀再做邮编匹配，本表也不把 CEDEX 变体计为独立邮编。'),
    ('科西嘉为什么是 2A 和 2B 而不是 20？',
     '科西嘉在 1975 年拆分为南科西嘉（2A）与上科西嘉（2B）两省，原有的 20 号段不再使用，因此科西嘉邮编写作 20000、20100 等，但省编号要用 2A / 2B 表示。'),
    ('5 位邮编能定位到门牌吗？',
     '不能。法国邮编最细到市镇或大城市街区，同一邮编可覆盖多个市镇，巴黎这类大城市则按街区细分到 75001–75020。门牌级定位需要地址库。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}（GeoNames FR，CC BY 4.0），共 {n_all:,} 个本土 5 位邮编。正式寄件与地址校验请以 [La Poste 官方邮编查询](https://www.laposte.fr/outils/trouver-un-code-postal) 为准。'),
])}

## 七、数据来源与核对

- 数据：GeoNames FR（CC BY 4.0，`download.geonames.org/export/zip/FR.zip`），快照 {UPDATED}，51,611 条记录，剔除非 5 位 CEDEX 变体与海外属地后得 {n_all:,} 个本土唯一邮编。
- 口径：按 GeoNames 的省编号（admin2 code）归省、按大区（admin1）聚合；23 个跨省邮编按名录条数多数归属；代表邮编取最靠近省/大区几何中心的邮编。
- 边界：互动地图用站内 `fra-regions` 的 13 个大区 WGS84 边界（GADM 4.1），省质心取自同站 96 省面。构建脚本 `scripts/build_fr_postal_map.py`。
- 快照不等于实时数据，寄件以法国邮政官网为准。

## 八、延伸阅读

- [法国邮政编码互动地图](/maps/fr-postal-codes)：13 个大区按四大地理分组着色，输入 5 位邮编、2 位省号或省名即可定位。
- [法国行政区划地图](/maps/fra-regions)：13 个大区与 96 个省的行政边界，可与本图的邮编分区对照。
- [德国邮政编码表](/learn/de-postal-codes)：同为 5 位数字，但号段与联邦州不贴合。
- [英国邮政编码表](/learn/uk-postcodes)：字母数字混合的双向分拣邮编。
"""

    write_page('fr-postal-codes', {
        'slug': 'fr-postal-codes',
        'title': f'法国邮政编码表（{n_all} 个邮编，2027 最新）：按大区、省份查询',
        'summary': f'法国 13 个大区、96 个省的 {n_all} 个 5 位邮政编码（Code postal），按大区与省号汇总对照，输入邮编或省名即可查询；讲清前两位即省号、科西嘉 2A/2B 与 CEDEX 后缀，以及与德英中邮编的差别。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '法国邮政编码,法国邮编,Code postal,法国邮编查询,法国省份,省号,邮编对照',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入邮编或省名，如 75001 / 巴黎 / 塞纳-圣但尼',
    }, body)
    print('ok', n_all, 'codes,', len(areas), 'regions,', len(districts), 'depts')


if __name__ == '__main__':
    build()
