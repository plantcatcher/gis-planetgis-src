"""生成 content/learn/ca-postal-codes.md：加拿大邮政编码表（按省、FSA、城市）。

数据：GeoNames CA_full（_g/_ca_full.csv.zip），900676 行 / 899779 个唯一
6 位 postal code，字段 postal code、place、admin1、admin1code、lat、lon。
地图侧 _g/build_ca_postal_map.py 从同一份数据生成 areas.geojson、districts.json
与 postal-index.json；本脚本读取这些产物，保证速查页与互动地图口径一致。

加拿大 postal code 是 6 位「A1A 1A1」：前 3 位 FSA（Forward Sortation Area），
后 3 位 LDU（Local Delivery Unit）。本表按 13 省与地区分节，列出 FSA 与主要城市。

用法：cd scripts/ref_pages && python3 ca_postal_codes.py
"""
import collections
import csv
import io
import json
import os
import re
import zipfile

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
AREAS = os.path.join(ROOT, 'public', 'maps', 'ca-postal-codes', 'data', 'areas.geojson')
DISTRICTS = os.path.join(ROOT, 'public', 'maps', 'ca-postal-codes', 'data', 'districts.json')
SNAPSHOT = os.path.join(ROOT, '_g', '_ca_full_raw.txt')
SNAPSHOT_ZIP = os.path.join(ROOT, '_g', '_ca_full.csv.zip')
SRC_URL = 'https://download.geonames.org/export/zip/CA_full.csv.zip'
UPDATED = '2026-12-07'
GROUPS = ['西部', '中部', '大西洋', '北部']
POSTAL_RE = re.compile(r'^[A-Z]\d[A-Z]\d[A-Z]\d$')

# FSA 首字母 → 覆盖省/地区（由数据反算，用于正文说明；表中按省列出）
FSA_LETTER_NOTE = {
    'A': '纽芬兰与拉布拉多', 'B': '新斯科舍', 'C': '爱德华王子岛',
    'E': '新不伦瑞克', 'G': '魁北克东部', 'H': '魁北克西部与蒙特利尔',
    'J': '魁北克西南部', 'K': '安大略东部（渥太华）', 'L': '安大略中南部',
    'M': '多伦多都会区', 'N': '安大略西南部', 'P': '安大略北部',
    'R': '曼尼托巴', 'S': '萨斯喀彻温', 'T': '阿尔伯塔',
    'V': '不列颠哥伦比亚', 'X': '西北地区与努纳武特', 'Y': '育空',
}


def ensure_data():
    if os.path.exists(AREAS) and os.path.exists(DISTRICTS) and os.path.exists(SNAPSHOT):
        return
    import subprocess
    import urllib.request
    # 下载交给 build 脚本处理（内含分段下载，GeoNames 直连太慢）
    subprocess.run(['python3', os.path.join(ROOT, '_g', 'build_ca_postal_map.py')], check=True)


def load():
    ensure_data()
    areas = json.load(open(AREAS, encoding='utf-8'))['features']
    districts = json.load(open(DISTRICTS, encoding='utf-8'))
    by_prov = collections.defaultdict(list)
    for d in districts:
        by_prov[d['p']].append(d)
    return areas, districts, by_prov


def read_snapshot():
    raw = open(SNAPSHOT, encoding='utf-8-sig', errors='replace').read()
    fsa_postals = collections.defaultdict(set)
    fsa_prov = {}
    for r in csv.reader(io.StringIO(raw), delimiter='\t'):
        if len(r) < 11:
            continue
        z6 = r[1].replace(' ', '').upper()
        if not POSTAL_RE.match(z6):
            continue
        fsa = z6[:3]
        fsa_postals[fsa].add(z6)
        fsa_prov.setdefault(fsa, r[4])
    return fsa_postals, fsa_prov


def build():
    ensure_data()
    areas, districts, by_prov = load()
    n_all = sum(f['properties']['n'] for f in areas)
    n_areas = len(areas)
    n_cities = len(districts)
    fsa_postals, fsa_prov = read_snapshot()
    n_fsa = len(fsa_postals)

    grp = collections.defaultdict(lambda: {'n': 0, 'c': 0, 'areas': 0})
    for f in areas:
        p = f['properties']
        g = grp[p['region']]
        g['n'] += p['n']
        g['c'] += len(by_prov[p['code']])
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

    # FSA 首字母 → 省、FSA 数、postal code 数
    letter = collections.defaultdict(lambda: {'fsa': 0, 'n': 0, 'provs': set()})
    for fsa, zs in fsa_postals.items():
        k = fsa[0]
        letter[k]['fsa'] += 1
        letter[k]['n'] += len(zs)
        st = fsa_prov.get(fsa)
        if st:
            letter[k]['provs'].add(st)
    st_zh = {f['properties']['code']: f['properties']['nameZh'] for f in areas}
    letter_rows = []
    for k in sorted(letter):
        c = letter[k]
        provs = sorted(c['provs'], key=lambda s: st_zh.get(s, s))
        letter_rows.append([
            code(k), FSA_LETTER_NOTE.get(k, '—'),
            '、'.join(st_zh.get(s, s) for s in provs) if provs else '—',
            c['fsa'], f'{c["n"]:,}',
        ])

    # 各省分节：主要城市（按 FSA 数排序，最多 24 条）
    sections = []
    for f in areas:
        p = f['properties']
        c = p['code']
        cities = sorted(by_prov[c], key=lambda x: (-x['z'], x['n']))
        tbl = [[code(d['rep']), d['n'], d['z']] for d in cities[:24]]
        more = f'\n\n> 本省另有 {len(cities) - 24:,} 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 {len(cities):,} 条。' if len(cities) > 24 else ''
        sections.append(
            f'### {p["nameZh"]}（{c}）· {p["n"]:,} 个 postal code · {p["munis"]:,} 个地名\n\n'
            + table(['代表 FSA', '城市 / 地名', 'FSA 数'], tbl, raw_cols=(0,))
            + more
        )

    body = f"""
> 数据快照：**{UPDATED}**（GeoNames CA_full，CC BY 4.0）。收录加拿大 **{n_all:,} 个**唯一 postal code，覆盖 **{n_areas} 个**省与地区、**{n_fsa:,} 个** FSA 与 **{n_cities:,} 个**地名。顶部搜索框可输入完整 postcode（如 `M5V 2T6`）、FSA（如 `M5V`）或城市名（如 `Toronto`）。

> 想看成图？打开[加拿大邮政编码互动地图](/maps/ca-postal-codes)：13 个省与地区按四大分区着色，输入 postal code 或 FSA 即可定位；点开一个省还能看它的 FSA 与主要城市。

## 一、加拿大 postal code 怎么读

加拿大邮编叫 **postal code**，6 位，字母数字交替，中间留一个空格：`A1A 1A1`。

{code('M5V 2T6')} → {code('M5V')} 是 **FSA**（Forward Sortation Area，前向分拣区），{code('2T6')} 是 **LDU**（Local Delivery Unit，本地投递单元）。全国有 {n_fsa:,} 个 FSA。

**五条要点：**

- **字母与数字交替。** 格式固定为「字母-数字-字母 数字-字母-数字」。第 2、4 位必须是数字，其余四位是字母。
- **不用五个字母。** 为避免混淆，字母 `D`、`F`、`I`、`O`、`Q`、`U` 不出现在 postal code 中。`O` 与 `0`、`I` 与 `1` 容易看错。
- **FSA 首位定大区。** `A` 是纽芬兰与拉布拉多，`M` 是多伦多都会区，`V` 是不列颠哥伦比亚，`X` 是北部两个地区。首位字母比美国 ZIP 首位更有规律。
- **FSA 大致贴省界，但不严格。** 绝大多数 FSA 只落在一个省；少数边境 FSA 会跨省。做 GIS 统计时请用省代码，不要用 FSA 首位字母代替。
- **标准写法留空格。** {code('M5V 2T6')} 是规范写法。电商表单常接受无空格输入并自动补全，但数据库存储、正则匹配与空间关联要统一格式。正则用 `^[A-Z]\\d[A-Z] \\d[A-Z]\\d$`。

**一个常见坑：** 加拿大 postal code 与英国 postcode 都是字母数字混排，但长度不同。加拿大是 6 位（3+3），英国是 5—7 位（外向码+内向码）。把 `M5V 2T6` 送进英国校验规则会直接失败。

## 二、四大地理分组

本页与互动地图用同一套分组：西部、中部、大西洋、北部。这是**为浏览方便的编辑分组**，不是加拿大统计局官方口径。

{table(['分组', '省与地区数', 'postal code 数', '地名数'], grp_rows)}

## 三、13 个省与地区对照表

`代表 FSA` 取省府城市内 postal code 数最多的 FSA；`地名数` 按省内去重的 `place` 字段统计；`postal code 数` 与 `FSA 数` 由快照实测。

{table(['缩写', '中文省名', '英文省名', '分组', 'postal code 数', '地名数', 'FSA 数', '代表 FSA'], ar_rows, raw_cols=(0, 7))}

## 四、中国、美国、日本、英国、德国、加拿大邮编对照

{table(['对比项', '中国', '美国', '日本', '英国', '德国', '加拿大'], [
    ['基本写法', '6 位数字', '5 位数字', '7 位（3+4）', '5—7 位字母混排', '5 位纯数字', '6 位（3+3）字母混排'],
    ['编码逻辑', '前 2 位省、后 4 位投递局', '按邮路与分拣中心', '前 3 位集配局', '字母定邮政区', '前 2 位 Leitregion', '前 3 位 FSA、后 3 位 LDU'],
    ['是否贴行政界', '大致贴省界', '不贴', '大致贴都道府县', '不贴，常跨郡', '不贴，号段常跨州', 'FSA 大致贴省界'],
    ['最细精度', '县区或支局', '街区 / 楼栋', '町域、丁目', '约 15 户', '投递区，无扩展码', '街区 / 楼栋'],
    ['扩展码', '无', 'ZIP+4', '无', '无', '无', '无'],
], raw_cols=(0,))}

六国放一起看：**加拿大是少数把字母与数字固定交替编码的国家**。FSA 首位就有地理含义，这一点比美国 ZIP 首位更直观；但完整 6 位 postal code 的精度要靠 Canada Post 的地址库，单看前三位只能到片区。

## 五、{n_fsa:,} 个 FSA 首字母分区对照表

按首字母汇总。完整 FSA 清单在互动地图中按省展开。

{table(['首字母', '覆盖区域', '涉及省与地区', 'FSA 数', 'postal code 数'], letter_rows, raw_cols=(0,))}

## 六、各省主要城市明细

按省分节，列出 FSA 数最多的 24 个城市或地名。完整列表可在互动地图中搜索。

{chr(10).join(sections)}

{faq([
    ('FSA 是行政区代码吗？',
     '不是。FSA（Forward Sortation Area）是 Canada Post 的分拣区，前 3 位由字母-数字-字母组成。多数 FSA 落在一个省内，少数跨省。省代码（AB、BC、ON 等）才是行政区划代码，两者不能互换。'),
    ('postal code 里为什么没有字母 O 和 I？',
     '为了避免与数字 0、1 混淆，Canada Post 不使用 D、F、I、O、Q、U 六个字母。所以你看到的 postal code 只有 20 个可用字母，格式永远是一个字母接一个数字。'),
    ('加拿大和英国的邮编都是字母混排，怎么区分？',
     '看长度和格式。加拿大是 6 位，3+3 空格，字母数字交替（A1A 1A1）；英国是 5—7 位，外向码 2—4 位、内向码 3 位（SW1A 1AA）。两国的校验正则不同，电商表单必须先选国家再校验。'),
    ('能用 FSA 首位字母直接判断省份吗？',
     '大多数情况可以，但有例外。`X` 同时覆盖西北地区与努纳武特，`G/H/J` 都属魁北克，`K/L/M/N/P` 都属安大略。要做精确统计请用完整的 FSA → 省对照表，不要只按首字母硬切。'),
    ('postal code 能定位到门牌吗？',
     'FSA 只能到片区；完整 6 位 postal code 可到街区或楼栋。本数据集给的是每个 postal code 的代表点，北部地区记录稀疏。要做门级地址匹配请用 Canada Post 的官方地址库。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}，源自 GeoNames CA_full（CC BY 4.0），共 {n_all:,} 个唯一 postal code。postal code 会随新城区与投递路线调整，正式寄件与地址校验请以 [Canada Post 官方查询](https://www.canadapost-postescanada.ca/cpc/en/tools/find-a-postal-code.page) 为准。'),
])}

## 七、数据来源与核对

- 数据：GeoNames CA_full（CC BY 4.0），900676 行 postal code 记录，去重后 {n_all:,} 个唯一 6 位码；快照存于 `_g/_ca_full.csv.zip`。
- 口径：按 `admin1code` 聚合成 {n_areas} 个省与地区；按 postal code 前 3 位聚合成 {n_fsa:,} 个 FSA；城市按 `place` 字段去重；代表 FSA 取省府城市内 postal code 数最多的 FSA。
- 边界：互动地图用站内 `can-regions` 的 13 省与地区 WGS84 边界。源数据里魁北克的 `iso` 写成 `CA-NA`，构建时纠正为 `QC`。
- 分组为编辑分组，非官方统计口径。快照不等于实时数据。寄件、报税、地址校验以 Canada Post 官网为准。

## 八、延伸阅读

- [加拿大邮政编码互动地图](/maps/ca-postal-codes)：13 个省与地区按四大分区着色，输入 6 位 postal code、FSA 或城市名即可定位，点开一个省看它的 FSA 与主要城市。
- [德国邮政编码表](/learn/de-postal-codes)：5 位纯数字 PLZ，按州、两位邮政区、城市查询。
- [英国邮政编码表](/learn/uk-postcodes)：外向码与内向码的写法，按邮政区查询。
- [美国邮政编码表](/learn/us-zip-codes)：5 位 ZIP Code 与 ZIP+4，按州、城市、前三位号段汇总。
"""

    write_page('ca-postal-codes', {
        'slug': 'ca-postal-codes',
        'title': f'加拿大邮政编码表（{n_all:,} 个 postal code）：按省、FSA、城市查询',
        'summary': f'加拿大 {n_areas} 个省与地区、{n_fsa:,} 个 FSA 的 postal code 全表，讲清 A1A 1A1 规则、FSA 与 LDU 的差别、字母分区，以及与中美日英德邮编的对照。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '加拿大邮政编码,加拿大邮编,postal code,FSA,LDU,邮编查询,地理编码',
        'cover': 'https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-ca-postal-codes-cover.jpg',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入 postal code、FSA 或城市，如 M5V 2T6 / M5V / Toronto',
    }, body)
    print('ok', n_all, 'postal codes,', n_areas, 'provinces,', n_fsa, 'FSA,', n_cities, 'cities,', len(sections), 'sections')


if __name__ == '__main__':
    build()
