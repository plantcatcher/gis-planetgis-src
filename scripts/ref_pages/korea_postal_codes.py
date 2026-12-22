"""生成 content/learn/korea-postal-codes.md：韩国邮政编码表（按道市、地名）。

数据：GeoNames KR（download.geonames.org/export/zip/KR.zip，CC BY 4.0），
      5 位邮编（우편번호）共 34249 个，覆盖 17 个道市级单位、1540 个地名。
      地图侧 scripts/build_korea_postal_map.py 从同一份数据生成
      areas.geojson 与 districts.json；本脚本读取这些产物，保证速查页与地图口径一致。
用法：cd scripts/ref_pages && python3 korea_postal_codes.py
"""
import collections
import json
import os

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = os.path.join(ROOT, 'public', 'maps', 'korea-postal-codes', 'data')
AREAS = os.path.join(DATA, 'areas.geojson')
DISTRICTS = os.path.join(DATA, 'districts.json')
UPDATED = '2026-12-23'
SNAPSHOT = '2026 年 12 月'

GROUPS = ['首都圈', '忠清圈', '湖南圈', '岭南圈', '江原圈', '济州']


def load():
    areas = json.load(open(AREAS, encoding='utf-8'))['features']
    districts = json.load(open(DISTRICTS, encoding='utf-8'))
    by_prov = collections.defaultdict(list)
    for d in districts:
        by_prov[d['p']].append(d)
    return areas, districts, by_prov


def seg_ranges(codes):
    """把 5 位邮编列表压成 3 位号段区间，如 ['060–062', '070']。"""
    segs = sorted({c[:3] for c in codes})
    out, start, prev = [], None, None
    for s in segs + [None]:
        if start is None:
            start = prev = s
            continue
        if s is not None and int(s) == int(prev) + 1 and len(s) == 3:
            prev = s
            continue
        out.append(start if start == prev else f'{start}–{prev}')
        start = prev = s
    return ','.join(out)


def build():
    areas, districts, by_prov = load()
    n_all = sum(f['properties']['n'] for f in areas)
    n_places = len(districts)
    n_segs2 = sum(len(f['properties']['seg2']) for f in areas)
    n_segs3 = sum(f['properties']['areas'] for f in areas)

    # 圈域汇总
    grp = collections.defaultdict(lambda: {'p': 0, 'n': 0, 'c': 0})
    for f in areas:
        p = f['properties']
        g = grp[p['group']]
        g['p'] += 1
        g['n'] += p['n']
        g['c'] += p['places']
    grp_rows = [[g, grp[g]['p'], f'{grp[g]["n"]:,}', f'{grp[g]["c"]:,}'] for g in GROUPS if g in grp]

    # 17 道市对照
    ar_rows = []
    for f in areas:
        p = f['properties']
        seg2 = ', '.join(sorted(p['seg2']))
        ar_rows.append([
            code(p['code']), p['nameZh'], p['nameKo'], p['nameEn'],
            p['group'], f'{p["n"]:,}', f'{p["places"]:,}', p['areas'], seg2, code(p['center']),
        ])

    # 两位号段 → 道市
    seg2_rows = []
    for f in areas:
        p = f['properties']
        zips = p['zips'].split(',')
        for s, cnt in sorted(p['seg2'].items()):
            first = next((z for z in zips if z.startswith(s)), p['center'])
            seg2_rows.append([code(s), p['nameZh'], cnt, code(first)])
    seg2_rows.sort(key=lambda r: r[0].replace('<code>', '').replace('</code>', ''))

    # 各地名明细（按道市分节）
    sections = []
    for f in areas:
        p = f['properties']
        places = sorted(by_prov[p['code']], key=lambda x: (-x['z'], x['n']))
        tbl_rows = []
        for d in places:
            zh = d['zh'] or d['n']
            tbl_rows.append([
                zh, d['n'], d['en'], d['z'],
                seg_ranges(d['codes'].split(',')), code(d['rep']),
            ])
        sections.append(
            f'### {p["nameZh"]}（{p["nameKo"]}）· {p["n"]:,} 个邮编 · {p["places"]:,} 个地名 · '
            f'前两位 {"、".join(sorted(p["seg2"]))}\n\n'
            + table(['中文地名', '韩文地名', '英文转写', '邮编数', '三位号段', '代表邮编'], tbl_rows, raw_cols=(5,))
        )

    body = f"""
> 数据快照：**{UPDATED}**（GeoNames KR，CC BY 4.0，{SNAPSHOT}）。收录韩国 **{n_all:,} 个** 5 位邮编（우편번호），覆盖 **17 个**道市级单位、**{n_places:,} 个**地名与 **{n_segs2} 个**两位号段、**{n_segs3} 个**三位号段。顶部搜索框可输入邮编（如 `06236`）、两位号段（如 `06`）或地名（如 `江南`）查询。

> 想看成图？打开[韩国邮政编码互动地图](/maps/korea-postal-codes)：17 个道市按六大圈域着色，输入 5 位邮编或地名即可在地图上定位，点开一个道市还能看它的市郡区与邮编段。

## 一、韩国邮政编码怎么读

韩国邮编叫 **우편번호（郵便番號）**，现行是 **5 位纯数字**（如 `06236`），没有连字符、没有字母。2015 年 8 月 1 日起，韩国启用这套「国家基础区域号码」（국가기초구역번호），取代此前的 6 位「3+3」旧制。

{code('06236')} → {code('06')} 是首尔特别市所在的两位号段，{code('236')} 是市内的基础区域编号。

{table(['位次', '含义', '说明'], [
    [code('第 1–2 位'), '道市级号段', '17 个道市各占互不重叠的两位号段，前两位即可锁定道市'],
    [code('第 3–5 位'), '基础区域', '按投递路线编排的基础区域（기초구역），通常对应一个邑、面或洞的街区'],
], raw_cols=(0,))}

**四条要点：**

- **5 位纯数字。** 正则用 `^\\d{{5}}$`。与德国 PLZ 位数相同，但号段分配逻辑不同。
- **前两位与道市一一对应。** 首尔占 `01–08`，京畿道 `10–18`，仁川 `21–23`，釜山 `46–49`，大邱 `41–43`，蔚山 `44–45`，大田 `34–35`，光州 `61–62`，济州 `63`，世宗 `30`。与日本不同，韩国没有跨道共用的两位号段。
- **旧制 6 位邮编已停用。** 2015 年前是「3+3」，如 `135-081`，对应的是行政区划口径，不是投递路线。现在查到的 5 位码与前两位的道市并不等于行政代码。
- **写法不带连字符。** 韩国邮政与快递单据通常直接写 `06236`，不写 `06-236`。数据库存储注意保留前导 0（`01000` 一类首尔邮编不能当整数存）。

## 二、六大圈域分组

本页与互动地图用同一套圈域分组：首都圈、忠清圈、湖南圈、岭南圈、江原圈、济州。这是**便于浏览的编辑分组**，不是韩国官方统计口径。

{table(['圈域', '道市数', '邮编数', '地名数'], grp_rows)}

## 三、17 个道市级单位对照表

`代表邮编` 取该道市内最靠近其邮编重心（各邮编坐标均值）的 5 位邮编；`三位号段` 是道市内不同前三位号段的个数；`两位号段` 列出该道市占用的全部前两位号段。

{table(['代码', '中文名', '韩文名', '英文名', '圈域', '邮编数', '地名数', '三位号段', '两位号段', '代表邮编'], ar_rows, raw_cols=(0, 9))}

## 四、{len(seg2_rows)} 个两位号段对照表

两位号段是韩国邮编最粗的一级。本数据中每个两位号段只属于一个道市，没有跨道市共享。

{table(['前两位', '道市', '邮编数', '示例邮编'], seg2_rows, raw_cols=(0, 3))}

## 五、中国、美国、日本、韩国邮编对照

{table(['对比项', '中国', '美国', '日本', '韩国'], [
    ['基本写法', '6 位数字', '5 位数字', '7 位（3+4）', '5 位纯数字'],
    ['编码逻辑', '前 2 位省、后 4 位投递局', '按邮路与分拣中心', '前 3 位集配局', '前 2 位道市号段、后 3 位基础区域'],
    ['是否贴行政界', '大致贴省界', '不贴', '大致贴都道府县', '前两位贴道市，后三位贴投递路线'],
    ['最细精度', '县区或支局', '街区 / 楼栋', '町域、丁目', '基础区域（街区 / 村落）'],
    ['扩展码', '无', 'ZIP+4', '无', '无'],
], raw_cols=(0,))}

把韩国放进东亚邮编号段里看：它比日本短、比中国细。**前两位刚好把 17 个道市分开**，这一点在亚洲主要国家里最干净；但后三位是按投递路线重划的基础区域，不等于「洞」「里」这类行政区，也不能拿行政区划代码去反推。

## 六、全国邮政编码明细（按道市）

按 17 个道市分节，列出每个地名（市·郡·区与邑·面）的邮编数、三位号段与代表邮编。`三位号段` 中的区间写作 `060–062`，表示 `060` 至 `062` 三个号段。想看某个 5 位邮编落在哪个地名，用[韩国邮政编码互动地图](/maps/korea-postal-codes)的搜索框直接输入即可。

{chr(10).join(sections)}

{faq([
    ('韩国邮编为什么从 6 位变成 5 位？',
     '2015 年 8 月 1 日，韩国把旧「3+3」六位邮编换成 5 位「国家基础区域号码」（국가기초구역번호）。旧制按行政区划与邮政局辖区编号，新制按投递路线划出基础区域，便于自动分拣与快递末端配送；5 位也比 6 位更短、更好记。'),
    ('邮编前两位就是道市行政代码吗？',
     '不是。前两位是邮政号段，恰好把 17 个道市各分到独立区间，所以查起来很直观；但行政代码（如首尔 11、釜山 26）是另一套体系，两套数字不能混用。'),
    ('`06236` 这样的 5 位码能定位到门牌吗？',
     '不能到门牌。5 位码对应一个基础区域，通常是一个洞、里或街区的若干号段，精度到街区级。门牌坐标需要地址库或空间数据。'),
    ('为什么所有首尔邮编都以 0 开头？',
     '首尔特别市占用 `01–08` 两位号段，所以首尔的 5 位邮编第一位都是 0，例如 `06236`、`01000`。存数据库时不要用整数类型，否则前导 0 会丢失。'),
    ('韩国邮编和朝鲜邮编一样吗？',
     '不一样。韩国是 5 位纯数字；朝鲜也使用 5 位数字邮编但号段体系独立。跨境寄件必须写清国名（South Korea / Republic of Korea）。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}（GeoNames KR，{SNAPSHOT}），共 {n_all:,} 个唯一 5 位邮编。邮编会随基础区域调整而变化，正式寄件与地址校验请以 [韩国邮政（Korea Post）邮编查询](https://www.epost.go.kr/search/zipcode/zipcodeSearch.postal) 为准。'),
])}

## 七、数据来源与核对

- 数据：GeoNames KR（CC BY 4.0，`download.geonames.org/export/zip/KR.zip`），快照 {UPDATED}，共 {n_all:,} 个唯一 5 位邮编、{n_places:,} 个地名。
- 口径：按 GeoNames 的 `admin1`（道市）与 `place`（地名，市·郡·区与邑·面混合口径）聚合；一个 5 位邮编只归属一个道市，无跨道共享；代表邮编取最靠近该地名/道市邮编重心的 5 位码（同距取最小）。
- 边界：互动地图用站内 `kor-regions` 的 17 个道市 WGS84 边界（GADM 4.1）；地名汉字对照取自 libhangul 汉字表（地名条目）并转简体，个别新设区名按通行译法补齐。
- 韩国 2015 年启用 5 位基础区域号码，旧 6 位邮编不再使用。快照不等于实时数据，寄件以韩国邮政官网为准。

## 八、延伸阅读

- [韩国邮政编码互动地图](/maps/korea-postal-codes)：17 个道市按六大圈域着色，输入 5 位邮编、两位号段或地名即可定位，点开一个道市看它的地名与邮编段。
- [韩国行政区划地图](/maps/kor-regions)：17 个道市与 229 个市/郡/区的行政边界，可与本图的邮编分区对照。
- [日本邮政编码表](/learn/japan-postal-codes)：7 位 3+4 邮编，按都道府县、市区町村汇总。
- [全国邮政编码表](/learn/china-postal-codes)：中国 6 位邮编与九大邮区。
"""

    write_page('korea-postal-codes', {
        'slug': 'korea-postal-codes',
        'title': f'韩国邮政编码表（{n_all} 个邮编，2026 最新）：按道市、市郡区查询',
        'summary': f'韩国 17 个道市级单位、{n_places} 个地名的 {n_all} 个 5 位邮政编码（우편번호），按道市与两位号段汇总对照，输入邮编或地名即可查询；讲清 2015 年启用的基础区域号码规则、前两位号段与道市的一一对应，以及与中美日邮编的差别。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '韩国邮政编码,韩国邮编,우편번호,韩国邮编查询,韩国地址,邮编对照',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入邮编或地名，如 06236 / 江南 / 首尔',
    }, body)
    print('ok', n_all, 'codes,', len(areas), 'provinces,', n_places, 'places,', n_segs2, 'seg2,', n_segs3, 'seg3')


if __name__ == '__main__':
    build()
