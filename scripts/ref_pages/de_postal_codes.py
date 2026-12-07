"""生成 content/learn/de-postal-codes.md：德国邮政编码表（按州、两位邮政区、城市）。

数据：GeoNames 派生德语区邮编表（_g/_de_postal_raw.csv），16481 行 / 8308 个唯一 PLZ，
字段含 zipcode、place、state、state_code、latitude、longitude。
地图侧 _g/build_de_postal_map.py 从同一份数据生成 areas.geojson 与 districts.json；
本脚本直接读取这两份产物，保证速查页与互动地图口径一致。

德国 PLZ（Postleitzahl）是 5 位纯数字：前两位是 Leitregion（邮政区），
后三位是投递区。本表按 16 个联邦州分节，列出两位邮政区与主要城市。

用法：cd scripts/ref_pages && python3 de_postal_codes.py
"""
import collections
import csv
import os

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
AREAS = os.path.join(ROOT, 'public', 'maps', 'de-postal-codes', 'data', 'areas.geojson')
DISTRICTS = os.path.join(ROOT, 'public', 'maps', 'de-postal-codes', 'data', 'districts.json')
SNAPSHOT = os.path.join(ROOT, '_g', '_de_postal_raw.csv')
REPO = os.path.join(ROOT, '_g', '_de_postal_repo.zip')
SRC_URL = 'https://github.com/ezoar/postal-codes-json-xml-csv'
UPDATED = '2026-12-07'
GROUPS = ['北部', '西部', '南部', '东部']


def ensure_data():
    if os.path.exists(AREAS) and os.path.exists(DISTRICTS):
        return
    if not os.path.exists(SNAPSHOT):
        import subprocess
        import zipfile
        if not os.path.exists(REPO):
            import urllib.request
            for k in ('HTTP_PROXY', 'HTTPS_PROXY', 'http_proxy', 'https_proxy', 'ALL_PROXY', 'all_proxy'):
                os.environ.pop(k, None)
            url = SRC_URL.replace('github.com/', 'codeload.github.com/') + '/zip/refs/heads/master'
            print('downloading', url, flush=True)
            os.makedirs(os.path.dirname(REPO), exist_ok=True)
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=240) as r, open(REPO, 'wb') as fh:
                fh.write(r.read())
            print('repo downloaded', os.path.getsize(REPO), 'bytes')
        with zipfile.ZipFile(REPO) as z:
            raw = z.read('postal-codes-json-xml-csv-master/data/DE/zipcodes.de.csv').decode('utf-8-sig')
        with open(SNAPSHOT, 'w', encoding='utf-8') as fh:
            fh.write(raw)
        subprocess.run(['python3', os.path.join(ROOT, '_g', 'build_de_postal_map.py')], check=True)


def load():
    ensure_data()
    import json
    areas = json.load(open(AREAS, encoding='utf-8'))['features']
    districts = json.load(open(DISTRICTS, encoding='utf-8'))
    by_state = collections.defaultdict(list)
    for d in districts:
        by_state[d['p']].append(d)
    return areas, districts, by_state


def build():
    areas, districts, by_state = load()
    n_all = sum(f['properties']['n'] for f in areas)
    n_areas = len(areas)
    n_cities = len(districts)
    rows = list(csv.DictReader(open(SNAPSHOT, encoding='utf-8')))
    seg_zips = collections.defaultdict(set)
    seg_states = collections.defaultdict(set)
    for r in rows:
        z = r.get('zipcode', '').strip()
        st = r.get('state_code', '').strip()
        if len(z) == 5 and z.isdigit():
            seg_zips[z[:2]].add(z)
            if st:
                seg_states[z[:2]].add(st)
    n_segs = len(seg_zips)

    grp = collections.defaultdict(lambda: {'n': 0, 'c': 0, 'areas': 0})
    for f in areas:
        p = f['properties']
        g = grp[p['region']]
        g['n'] += p['n']
        g['c'] += len(by_state[p['code']])
        g['areas'] += 1
    grp_rows = [[g, grp[g]['areas'], f'{grp[g]["n"]:,}', f'{grp[g]["c"]:,}']
                for g in GROUPS if g in grp]

    ar_rows = []
    for f in areas:
        p = f['properties']
        ar_rows.append([
            code(p['code']), p['nameZh'], p['nameEn'], p['region'],
            f'{p["n"]:,}', f'{p["munis"]:,}', p['segs'], code(p['center']),
        ])

    # 两位邮政区表：按区号排序，列出所属州（跨州则并列）
    st_zh = {f['properties']['code']: f['properties']['nameZh'] for f in areas}
    seg_rows = []
    for s in sorted(seg_zips):
        states = sorted(seg_states[s], key=lambda c: (st_zh.get(c, c), c))
        seg_rows.append([
            code(s), '、'.join(st_zh.get(c, c) for c in states) if states else '—',
            f'{len(seg_zips[s]):,}', code(min(seg_zips[s])),
        ])

    # 各州分节：主要城市（按 PLZ 数排序，最多 24 条）
    sections = []
    for f in areas:
        p = f['properties']
        c = p['code']
        cities = sorted(by_state[c], key=lambda x: (-x['z'], x['n']))
        tbl = [[code(d['rep']), d['n'], f'{d["z"]:,}'] for d in cities[:24]]
        more = f'\n\n> 本州另有 {len(cities) - 24:,} 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 {len(cities):,} 条。' if len(cities) > 24 else ''
        sections.append(
            f'### {p["nameZh"]}（{c}）· {p["n"]:,} 个 PLZ · {p["munis"]:,} 个地名\n\n'
            + table(['代表 PLZ', '城市 / 地名', 'PLZ 数'], tbl, raw_cols=(0,))
            + more
        )

    body = f"""
> 数据快照：**{UPDATED}**（GeoNames 派生德语区邮编表）。收录德国 **{n_all:,} 个**州内 PLZ，覆盖 **{n_areas} 个**联邦州、**{n_segs} 个**两位邮政区与 **{n_cities:,} 个**地名。顶部搜索框可输入 5 位 PLZ（如 `10115`）、两位区号（如 `80`）或城市名（如 `München`）。

> 想看成图？打开[德国邮政编码互动地图](/maps/de-postal-codes)：16 个州按四大地理分区着色，输入 PLZ 即可定位；点开一个州还能看它的两位邮政区与主要城市。

## 一、德国 PLZ 怎么读

德国邮编叫 **PLZ**（Postleitzahl），是 5 位纯数字，没有空格、没有字母。写法比英国简单，但两位区号的信息量很大。

{code('10115')} → {code('10')} 是柏林邮政区，{code('115')} 是区内投递段。前两位叫 **Leitregion**（邮政区），全国 {n_segs} 个；后三位定具体投递区。

**四条要点：**

- **前两位定大区。** `01—09` 覆盖萨克森与图林根东部，`10/12` 是柏林周边，`20—22` 汉堡，`50/51` 科隆，`80/81` 慕尼黑。大城市的邮政区常常只占两位中的一位，郊区再用相邻号段。
- **邮政区不等于州界。** 同一个两位邮政区可能跨州，例如 `39` 跨萨克森-安哈尔特与萨克森；同一州也含多个邮政区。做 GIS 分析时不能把号段直接当行政界。
- **没有 ZIP+4 那种后缀。** 德国不设 PLZ+4，地址精度靠街道与门牌号，不靠扩展邮编。
- **写地址时 PLZ 放在城市名前。** 标准格式是「街道 门牌号，PLZ 城市」，如 `Unter den Linden 1, 10117 Berlin`。

**一个常见坑：** 德国、奥地利、瑞士都用 5 位纯数字邮编。跨国地址必须带国名或国别码，否则 `10115` 既可能是柏林，也可能被当成其他德语区城市的号码。

## 二、四大地理分组

本页与互动地图用同一套分组：北部、西部、南部、东部。这是**为浏览方便的编辑分组**，不是德国官方统计口径。

{table(['分组', '州数', 'PLZ 数', '地名数'], grp_rows)}

## 三、16 个联邦州对照表

`代表 PLZ` 取州府所在城市的最小 PLZ；`地名数` 按州内去重的 `place` 字段统计；`PLZ 数` 与 `两位区数` 由快照实测。

{table(['缩写', '中文州名', '德文州名', '分组', 'PLZ 数', '地名数', '两位区数', '代表 PLZ'], ar_rows, raw_cols=(0, 7))}

## 四、中国、美国、日本、英国、德国邮编对照

{table(['对比项', '中国', '美国', '日本', '英国', '德国'], [
    ['基本写法', '6 位数字', '5 位数字', '7 位（3+4）', '5—7 位字母混排', '5 位纯数字'],
    ['编码逻辑', '前 2 位省、后 4 位投递局', '按邮路与分拣中心', '前 3 位集配局', '字母定邮政区', '前 2 位 Leitregion'],
    ['是否贴行政界', '大致贴省界', '不贴', '大致贴都道府县', '不贴，常跨郡', '不贴，号段常跨州'],
    ['最细精度', '县区或支局', '街区 / 楼栋', '町域、丁目', '约 15 户', '投递区，无扩展码'],
    ['扩展码', '无', 'ZIP+4', '无', '无', '无'],
], raw_cols=(0,))}

五国放一起看：**德国是结构最简单的一种**。5 位纯数字、无空格、无扩展码，正则只要 `^\\d{{5}}$`。但前两位不是行政代码，想从 PLZ 推州，必须用对照表或空间数据，不能自己按数字区间硬切。

## 五、{n_segs} 个两位邮政区对照表

按区号升序列出。跨州的区号把所属州并列写出。

{table(['区号', '所属州', 'PLZ 数', '代表 PLZ'], seg_rows, raw_cols=(0, 3))}

## 六、各州主要城市明细

按州分节，列出 PLZ 数最多的 24 个城市或地名。完整列表可在互动地图中搜索。

{chr(10).join(sections)}

{faq([
    ('PLZ 前两位是州代码吗？',
     '不是。前两位是 Leitregion（邮政区），按投递网络划分。多数州包含多个两位区，少数两位区跨州。例如 12 覆盖柏林与勃兰登堡一部分，39 跨萨克森-安哈尔特。要按州统计请用州代码（BW、BY、BE 等），不要用 PLZ 前两位。'),
    ('德国 PLZ 为什么是 5 位纯数字？',
     '两德统一后，1993 年引入全国统一的 5 位 PLZ 体系，取代东西德各自旧制。纯数字设计便于分拣设备识别，也方便印刷与口头传播。号码按地理分区大致从东北向西南排布，但不严格按州界。'),
    ('东德和西德的邮编一样吗？',
     '1993 年起全国统一用 5 位 PLZ。原东德地区的号码多以 0、1、3、9 开头，原西德多以 2、4—8 开头，这只是历史分区结果，不是现行制度差异。旧版 4 位邮编已停用。'),
    ('德国、奥地利、瑞士的邮编会混吗？',
     '会。三国都用 5 位纯数字，单看号码不能判断国家。跨境寄件必须写清国名；电商表单要让用户选国家，再按国家校验 PLZ 格式，否则会把 8000 号段误判成德国慕尼黑。'),
    ('PLZ 能定位到门牌吗？',
     '不能。本数据集给的是每个 PLZ 的代表点，部分地名只有一个质心。要做门级地址匹配，请用 Deutsche Post 的地址数据或 OpenStreetMap 的门牌数据。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}，源自 GeoNames 派生表，共 {n_all:,} 个州内 PLZ。PLZ 会随新城区与投递路线调整，正式寄件与地址校验请以 [Deutsche Post PLZ 查询](https://www.deutschepost.de/de/s/suche-postleitzahl.html) 为准。'),
])}

## 七、数据来源与核对

- 数据：GeoNames 派生的德语区邮编表（CC BY 4.0），取德国部分 {n_all:,} 个州内 PLZ；快照存于 `_g/_de_postal_raw.csv`。
- 口径：按 `state_code` 聚合成 {n_areas} 个州；按 `zipcode` 前两位聚合成 {n_segs} 个邮政区；城市按 `place` 字段去重；代表 PLZ 取州府城市的最小号。
- 边界：互动地图用站内 `deu-regions` 的 16 州 WGS84 边界；分组为编辑分组，非官方统计口径。
- 快照不等于实时数据。寄件、报税、地址校验以 Deutsche Post 官网为准。

## 八、延伸阅读

- [德国邮政编码互动地图](/maps/de-postal-codes)：16 个州按四大分区着色，输入 5 位 PLZ 或两位区号即可定位，点开一个州看它的主要城市与邮政区。
- [英国邮政编码表](/learn/uk-postcodes)：外向码与内向码的写法，按邮政区查询。
- [美国邮政编码表](/learn/us-zip-codes)：5 位 ZIP Code 与 ZIP+4，按州、城市、前三位号段汇总。
- [日本邮政编码表](/learn/japan-postal-codes)：7 位邮编，按都道府县与市区町村汇总。
"""

    write_page('de-postal-codes', {
        'slug': 'de-postal-codes',
        'title': f'德国邮政编码表（{n_all:,} 个 PLZ）：按州、两位邮政区、城市查询',
        'summary': f'德国 {n_areas} 个联邦州与 {n_segs} 个两位邮政区的 PLZ 全表，讲清 5 位纯数字规则、Leitregion 编号、州与号段的差别，以及与中美日英邮编的对照。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '德国邮政编码,德国邮编,PLZ,Postleitzahl,Leitregion,邮编查询,地理编码',
        'cover': 'https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-de-postal-codes-cover.jpg',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入 PLZ、两位区号或城市，如 10115 / 80 / München',
    }, body)
    print('ok', n_all, 'PLZ,', n_areas, 'states,', n_segs, 'segments,', n_cities, 'cities,', len(sections), 'sections')


if __name__ == '__main__':
    build()
