"""第二批新增邮编速查页的共用生成器（意/葡/墨/瑞/芬）。

读取 public/maps/<slug>/data/ 下的地图产物，保证速查页与互动地图口径一致。
各国脚本只需提供文案与版式参数，调用 build_page(spec) 即可生成完整学习页。
"""
import collections
import json
import os
import re

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
UPDATED = '2027-01-02'


def load(slug):
    data = os.path.join(ROOT, 'public', 'maps', slug, 'data')
    areas = json.load(open(os.path.join(data, 'areas.geojson'), encoding='utf-8'))['features']
    districts = json.load(open(os.path.join(data, 'districts.json'), encoding='utf-8'))
    by_area = collections.defaultdict(list)
    for d in districts:
        by_area[d['p']].append(d)
    return areas, districts, by_area


def seg_ranges(codes, seg_len=2):
    segs = sorted({c.replace('-', '')[:seg_len] for c in codes})
    out, start, prev = [], None, None
    for s in segs + [None]:
        if start is None:
            start = prev = s
            continue
        if s is not None and prev.isdigit() and s.isdigit() and int(s) == int(prev) + 1:
            prev = s
            continue
        out.append(start if start == prev else f'{start}–{prev}')
        start, prev = s, s
    return ','.join(out)


def build_page(spec):
    slug = spec['slug']
    areas, districts, by_area = load(slug)
    groups = spec['groups']
    unit = spec['unit']
    child = spec['child']
    seg_len = spec.get('seg_len', 2)
    iso = spec['iso']

    n_uniq = len({z for f in areas for z in f['properties']['zips'].split(',')})
    n_all = sum(f['properties']['n'] for f in areas)
    n_cross = n_all - n_uniq
    n_seg = len({z.replace('-', '')[:seg_len] for f in areas for z in f['properties']['zips'].split(',')})
    example_explain = re.sub(r'`([^`]+)`', r'<code>\1</code>', spec['example_explain'])

    grp = collections.defaultdict(lambda: {'p': 0, 'n': 0, 'd': 0})
    for f in areas:
        p = f['properties']
        g = grp[p['group']]
        g['p'] += 1
        g['n'] += p['n']
        g['d'] += p['places']
    grp_rows = [[g, grp[g]['p'], f'{grp[g]["n"]:,}', f'{grp[g]["d"]:,}'] for g in groups if g in grp]

    ar_rows = []
    for f in areas:
        p = f['properties']
        ar_rows.append([
            code(p['code']), p['nameZh'], p['nameEn'], p['group'], p['capital'],
            f'{p["n"]:,}', p['places'], p['areas'], seg_ranges(p['zips'].split(','), seg_len), code(p['center']),
        ])

    # 号段 → 一级单元 / 二级地名 / 邮编样本
    seg_info = collections.defaultdict(lambda: {'units': collections.Counter(), 'children': collections.Counter(), 'codes': set()})
    for f in areas:
        p = f['properties']
        for z in p['zips'].split(','):
            s = z.replace('-', '')[:seg_len]
            seg_info[s]['units'][p['nameZh']] += 1
            seg_info[s]['codes'].add(z)
    for d in districts:
        label = d['zh'] or d['n']
        if not label:
            continue
        for z in d['codes'].split(','):
            seg_info[z.replace('-', '')[:seg_len]]['children'][label] += 1

    seg_rows = []
    for s in sorted(seg_info):
        b = seg_info[s]
        top_unit = '、'.join(k for k, _ in b['units'].most_common(2))
        seg_rows.append([code(s), top_unit, f'{len(b["codes"]):,}', code(min(b['codes']))])

    secs = []
    for s in sorted(seg_info):
        b = seg_info[s]
        units = '、'.join(f'{k}（{v:,}）' for k, v in b['units'].most_common(3))
        children = '、'.join(f'{k}（{v:,}）' for k, v in b['children'].most_common(3)) or '—'
        secs.append(
            f'### {code(s + "…")} · {len(b["codes"]):,} 个邮编\n\n'
            f'- 主要{unit}：{units}\n'
            f'- 邮编数最多的{child}：{children}\n'
            f'- 示例邮编：{code(min(b["codes"]))}'
        )

    top_children = sorted(districts, key=lambda d: -d['z'])[:40]
    child_rows = []
    for d in top_children:
        ar = next((f['properties'] for f in areas if f['properties']['code'] == d['p']), {})
        child_rows.append([
            d['zh'] or d['n'], d['n'], ar.get('nameZh', ''),
            f'{d["z"]:,}', seg_ranges(d['codes'].split(','), seg_len), code(d['rep']),
        ])

    body = f"""
> 数据快照：**{UPDATED}**（GeoNames {iso}，CC BY 4.0，2027 年 1 月）。收录 **{n_uniq:,} 个** {spec['code_name']}，覆盖 **{len(areas)} 个**{unit}、**{len(districts):,} 个**{child}与 **{n_seg} 个** {seg_len} 位号段。顶部搜索框可输入邮编（如 `{spec['example']}`）、号段或{child}名（如 `{spec['example_place']}`）查询。

> 想看成图？打开[{spec['country']}邮政编码互动地图](/maps/{slug})：{len(areas)} 个{unit}按{spec['group_short']}着色，输入邮编或地名即可定位，点开一个{unit}还能看它的{child}与号段。

## 一、{spec['country']}邮政编码怎么读

{spec['intro']}

{code(spec['example'])} → {example_explain}

{table(['位次', '含义', '说明'], [[code(a), b, c] for a, b, c in spec['bits']], raw_cols=(0,))}

**要点：**

{chr(10).join('- ' + x for x in spec['points'])}

## 二、{spec['group_short']}

本页与互动地图把 {len(areas)} 个{unit}归成 {len(groups)} 组：{'、'.join(groups)}。{spec.get('group_note', '这是便于浏览的编辑分组，不是官方统计口径。')}

{table(['分组', unit + '数', '邮编数', child + '数'], grp_rows)}

## 三、{len(areas)} 个{unit}对照表

`代表邮编` 取该{unit}内最靠近几何中心的邮编；`{seg_len} 位号段` 列出所辖区间的起止范围。

{table(['代码', '中文名', '本地/英文名', '分组', '首府', '邮编数', child + '数', '号段数', f'{seg_len} 位号段', '代表邮编'], ar_rows, raw_cols=(0, 9))}

## 四、{n_seg} 个 {seg_len} 位号段对照表

按前 {seg_len} 位号段列出覆盖的主要{unit}、邮编数与示例邮编。{spec.get('seg_note', '')}

{table([f'{seg_len} 位号段', '主要' + unit, '邮编数', '示例邮编'], seg_rows, raw_cols=(0, 3))}

## 五、{spec['country']}与中国邮编对照

{table(['对比项', spec['country'], '中国', '日本', '美国'], spec['compare'], raw_cols=(0,))}

{spec.get('compare_note', '')}

## 六、{seg_len} 位号段明细

按号段列出主要{unit}、邮编数最多的 {child} 与示例邮编。想查某个具体邮编落在哪个{unit}或{child}，用[{spec['country']}邮政编码互动地图](/maps/{slug})的搜索框直接输入即可。

{chr(10).join(secs)}

## 七、邮编数最多的 {len(child_rows)} 个{child}

按名下邮编数排序，列出主要{child}的中英文名、所属{unit}、邮编数、号段区间与代表邮编。

{table([child + '（中/常用名）', '本地名', '所属' + unit, '邮编数', f'{seg_len} 位号段', '代表邮编'], child_rows, raw_cols=(5,))}

{faq(spec['faq'])}

## 八、数据来源与核对

- 数据：GeoNames {iso}（CC BY 4.0，`download.geonames.org/export/zip/{iso}.zip`），快照 {UPDATED}，{spec['records']:,} 条记录 / {n_uniq:,} 个唯一邮编。
- 口径：{spec['method']}{f' 各{unit}邮编数之和为 {n_all:,}，比全国唯一邮编多 {n_cross} 个跨{unit}重复。' if n_cross else f' 0 个邮编跨{unit}，各{unit}之和与全国唯一邮编一致。'}
- 边界：互动地图使用{spec['boundary']}构建脚本 `scripts/build_{spec['build_prefix']}_postal_map.py`。
- 快照不等于实时数据，寄件请以 {spec['postal_authority']} 为准。

## 九、延伸阅读

- [{spec['country']}邮政编码互动地图](/maps/{slug})：{len(areas)} 个{unit}按{spec['group_short']}着色，输入邮编、号段或地名即可定位。
- [{spec['country']}行政区划地图](/maps/{spec['regions_slug']})：{unit}与{child}的行政边界，可与本图的邮编分区对照。
- [十国邮编查询指南](/learn/postal-guide)：按国家选择互动地图或速查表，分清投递范围与行政边界。
- [中国邮政编码表](/learn/china-postal-codes)：同为纯数字，但前两位绑定省级行政区。
"""
    write_page(slug, {
        'slug': slug,
        'title': f'{spec["country"]}邮政编码表（{n_uniq:,} 个邮编，2027 最新）：按{unit}、{child}查询',
        'summary': f'{spec["country"]} {len(areas)} 个{unit}、{len(districts):,} 个{child}的 {n_uniq:,} 个 {spec["code_name"]}，按 {seg_len} 位号段与{unit}汇总对照，输入邮编或地名即可查询；讲清编码规则与中、日、美邮编的差别。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': spec['tags'],
        'tableSearch': 'true',
        'tableSearchPlaceholder': spec['placeholder'],
    }, body)
    print('ok', slug, n_uniq, 'codes,', len(areas), unit, ',', len(districts), child, ',', n_seg, 'seg')
