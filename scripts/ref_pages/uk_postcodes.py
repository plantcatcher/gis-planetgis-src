"""生成 content/learn/uk-postcodes.md：英国邮政编码表（按邮政区、外向码）。

数据：ONSPD 2025-11 镜像（OpenCageData 发布的 gb_and_ni_postcodes.latest.csv.gz），
快照存于 _g/_uk_postcodes.csv.gz，字段仅 postcode / lat / lon，共 1779666 条。
地图侧 _g/build_uk_postcode_map.py 从同一份快照生成 areas.geojson 与 districts.json；
本脚本直接读取这两份产物，保证速查页与互动地图口径一致。

英国 postcode 分两段：外向码（outward code，如 SW1A）与内向码（inward code，如 1AA）。
邮政区（postal area）是外向码的字母部分，如 SW、M、BT，共 121 个；
外向码（postal district）共 2953 个。本表按邮政区分节，列出全部外向码。

用法：cd scripts/ref_pages && python3 uk_postcodes.py
"""
import collections
import gzip
import json
import os

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
AREAS = os.path.join(ROOT, 'public', 'maps', 'uk-postcodes', 'data', 'areas.geojson')
DISTRICTS = os.path.join(ROOT, 'public', 'maps', 'uk-postcodes', 'data', 'districts.json')
SNAPSHOT = os.path.join(ROOT, '_g', '_uk_postcodes.csv.gz')
SRC_URL = 'https://downloads.opencagedata.com/public/gb_postcodes/gb_and_ni_postcodes.latest.csv.gz'
UPDATED = '2026-12-07'

GROUPS = ['伦敦', '英格兰南部', '英格兰中部', '英格兰北部', '苏格兰', '威尔士', '北爱尔兰']


def ensure_data():
    """地图数据或快照缺失时重建；网络不通时请先手工放置 _g/_uk_postcodes.csv.gz。"""
    if os.path.exists(AREAS) and os.path.exists(DISTRICTS):
        return
    if not os.path.exists(SNAPSHOT):
        import urllib.request
        os.makedirs(os.path.dirname(SNAPSHOT), exist_ok=True)
        req = urllib.request.Request(SRC_URL, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=300) as r, open(SNAPSHOT, 'wb') as f:
            f.write(r.read())
        print('snapshot downloaded', os.path.getsize(SNAPSHOT), 'bytes')
    import subprocess
    subprocess.run(['py', '-3.12', os.path.join(ROOT, '_g', 'build_uk_postcode_map.py')], check=True)


def load():
    ensure_data()
    areas = json.load(open(AREAS, encoding='utf-8'))['features']
    districts = json.load(open(DISTRICTS, encoding='utf-8'))
    by_area = collections.defaultdict(list)
    for d in districts:
        by_area[d['p']].append(d)
    return areas, districts, by_area


def build():
    areas, districts, by_area = load()
    n_all = sum(f['properties']['n'] for f in areas)
    n_areas = len(areas)
    n_ods = len(districts)

    # 分组汇总
    grp = collections.defaultdict(lambda: {'n': 0, 'od': 0, 'areas': 0})
    for f in areas:
        p = f['properties']
        g = grp[p['region']]
        g['n'] += p['n']
        g['od'] += len(by_area[p['code']])
        g['areas'] += 1
    grp_rows = [[g, grp[g]['areas'], f'{grp[g]["n"]:,}', grp[g]['od']]
                for g in GROUPS if g in grp]

    # 邮政区对照表
    ar_rows = []
    for f in areas:
        p = f['properties']
        ar_rows.append([
            code(p['code']), p['name'], p['nameEn'], p['region'],
            f'{p["n"]:,}', len(by_area[p['code']]), code(p['center']),
        ])

    # 各邮政区分节：外向码 × 邮编数 × 代表邮编
    sections = []
    for f in areas:
        p = f['properties']
        c = p['code']
        ods = sorted(by_area[c], key=lambda x: (-x['z'], x['n']))
        tbl = [[code(d['n']), f'{d["z"]:,}', code(d['rep'])] for d in ods]
        sections.append(
            f'### {p["name"]}（{c}）· {p["n"]:,} 个 postcode · {len(ods)} 个外向码\n\n'
            + table(['外向码', '邮编数', '代表邮编'], tbl, raw_cols=(0, 2))
        )

    # 邮编数最多的外向码
    dense = sorted(districts, key=lambda d: (-d['z'], d['n']))[:40]
    dense_rows = [[code(d['n']), d['city'], f'{d["z"]:,}', code(d['rep'])] for d in dense]

    body = f"""
> 数据快照：**{UPDATED}**（ONSPD 2025 年 11 月版镜像）。收录英国 **{n_all:,} 个** postcode，覆盖 **{n_areas} 个**邮政区（postal area）与 **{n_ods:,} 个**外向码（outward code）。顶部搜索框可输入完整邮编（如 `SW1A 1AA`）、外向码（如 `SW1A`）或城市名（如 `Manchester`）。

> 想看成图？打开[英国邮政编码互动地图](/maps/uk-postcodes)：121 个邮政区按地理分组着色，输入邮编即可定位；点开一个邮政区还能看它的外向码列表。

## 一、英国 postcode 怎么读

英国邮编叫 **postcode**，写法是「外向码 + 空格 + 内向码」，例如 `SW1A 1AA`。前半段指投递区，后半段指区内具体地址。

{table(['写法', '位数', '含义', '例子'], [
    [code('A9 9AA'), '5 位', '邮政区 + 区号 + 内向码', code('M1 1AA')],
    [code('A99 9AA'), '6 位', '两位数字邮区', code('M12 1AA')],
    [code('AA9 9AA'), '6 位', '两位字母邮政区', code('SW1 1AA')],
    [code('AA99 9AA'), '7 位', '两位字母 + 两位数字', code('SW10 1AA')],
    [code('A9A 9AA'), '6 位', '伦敦中心区的字母变体', code('W1A 1AA')],
    [code('AA9A 9AA'), '7 位', '最复杂的格式', code('SW1A 1AA')],
], raw_cols=(0, 3))}

**三段概念要分清：**

- **邮政区（postal area）**：外向码里的字母部分，如 `SW`、`M`、`BT`。英国全国 {n_areas} 个。伦敦拆得最细，`EC`、`WC`、`N`、`NW`、`E`、`W`、`SE`、`SW` 八个区都在市中心。
- **外向码（outward code）**：空格前的整段，如 `SW1A`、`M12`。也叫 postal district，全国 {n_ods:,} 个。本表按它逐条列出。
- **内向码（inward code）**：空格后的三位，固定是「1 位数字 + 2 位字母」，如 `1AA`。它把范围缩到约 15 户地址或一栋楼。

**四个常见误区：**

- **空格不能丢**。`SW1A1AA` 在多数系统里查不到，正确写法是 `SW1A 1AA`。大小写不敏感，但导出时别转成全小写再丢空格。
- **字母有排布规律**。内向码末两位只用 `AA` 到 `ZZ` 的一个子集，且 `CIKMOV` 很少出现，避免与数字混淆。
- **postcode 不等于行政区**。邮政区按投递网络划，常跨郡界；同一个镇可能分属两个邮政区。做 GIS 分析时不能拿它直接当行政边界。
- **不是英国所有邮件都有地理邮编**。海外领地用各自体系；`BF`、`BV`、`BX` 是非地理代码，另有专用号码。

## 二、七大地理分组

本页与互动地图用同一套分组：伦敦单列，英格兰按纬度粗分南、中、北，再加苏格兰、威尔士、北爱尔兰。这是**为浏览方便的编辑分组**，不是英国官方统计口径。

{table(['分组', '邮政区数', 'postcode 数', '外向码数'], grp_rows)}

## 三、{n_areas} 个邮政区对照表

`代表邮编` 取该邮政区字母序最小的一条完整 postcode。`邮编数` 与 `外向码数` 由快照实测。

{table(['代码', '中文地名', '英文名', '分组', '邮编数', '外向码数', '代表邮编'], ar_rows, raw_cols=(0, 6))}

## 四、中国、美国、日本、英国邮编对照

{table(['对比项', '中国', '美国', '日本', '英国'], [
    ['基本写法', '6 位数字', '5 位数字（ZIP+4 为 9 位）', '7 位（3+4）', '5—7 位，字母数字混排 + 空格'],
    ['编码逻辑', '前 2 位省、后 4 位投递局', '按邮路与分拣中心', '前 3 位集配局、后 4 位町域', '字母定邮政区，数字定投递区'],
    ['最细精度', '县区或投递支局', '街区 / 楼栋（ZIP+4）', '町域、丁目', '约 15 户或一栋楼'],
    ['是否贴行政界', '大致贴省界', '不贴', '大致贴都道府县', '不贴，常跨郡'],
    ['GIS 用途', '最多到县区', '常当近似点', '可作地理编码入口', '点定位精度高，面数据需另找'],
], raw_cols=(0,))}

四者放一起看：**英国的 postcode 精度最高，但结构最复杂**。中国邮编前两位贴省、日本前两位贴都道府县；英国一开头就是字母，伦敦中心还能在字母后塞一个字母（`W1A`、`EC1A`）。代价是正则、数据库字段长度和用户输入容错都要特殊处理。

## 五、各邮政区外向码明细

按邮政区分节，列出全部 {n_ods:,} 个外向码。查完整 postcode 可在页面顶部搜索框输入城市名或外向码。

{chr(10).join(sections)}

## 六、邮编数最多的外向码

{table(['外向码', '城市', '邮编数', '代表邮编'], dense_rows, raw_cols=(0, 3))}

{faq([
    ('postcode 里的空格重要吗？',
     '重要。标准写法是外向码与内向码之间留一个空格，如 SW1A 1AA。Royal Mail 的地址校验与多数电商表单都接受无空格输入并自动补全，但数据库存储、正则匹配和 GIS 关联时必须统一格式。建议存大写 + 单空格的标准形式。'),
    ('邮政区（postal area）和郡（county）是一回事吗？',
     '不是。邮政区按投递网络划分，郡是行政或历史地理单位。例如 BT 覆盖整个北爱尔兰，但北爱尔兰内部有六个郡；SW 覆盖伦敦西南，传统上跨萨里、米德尔塞克斯等郡。做空间分析时不要互换。'),
    ('为什么伦敦有八个中心邮政区？',
     '伦敦中心按历史投递局分成 EC（东中）、WC（西中）、N、NW、E、W、SE、SW 八个区，越靠近市中心字母组合越特殊（如 EC1A、W1A）。外围又用 BR、CR、DA、EN、HA、IG、KT、RM、SM、TW、UB、WD 等邮政区覆盖，互动地图把它们归入「伦敦」组便于浏览。'),
    ('BT 是什么邮编？',
     'BT 是北爱尔兰唯一的邮政区，覆盖贝尔法斯特到德里、纽里全境，约 3 万个 postcode。英国其他地区不用 BT，不要用 B（伯明翰）或 BT 混淆。'),
    ('这份数据能定位到门牌吗？',
     '不能。数据集给的是每个 postcode 的代表点（近似质心），内向码可缩到约 15 户地址或一栋楼，但没有门牌号。要做精确地址匹配，请用 Royal Mail 的 Address Data 或 Ordnance Survey 的 AddressBase 产品。'),
    ('邮政区边界是真实的吗？',
     '不是。互动地图上的邮政区边界由各区中心点生成 Voronoi 图后裁剪到英国国界，是近似示意，用来看大致分布。真实投递范围由 Royal Mail 维护，不对外公开为简单多边形；行政界请用 ONS 的 Boundary Data。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}，源自 2025 年 11 月 ONSPD 版本，由 OpenCageData 转换为 WGS84 经纬度并公开。postcode 会随新建筑与投递路线调整而增减，正式寄件与地址校验请以 Royal Mail 官网 Postcode Finder 为准。'),
])}

## 七、数据来源与核对

- 数据：ONSPD 2025-11（Open Government Licence v3），经 OpenCageData 转为 `postcode,lat,lon` 三列，共 {n_all:,} 条；快照存于 `_g/_uk_postcodes.csv.gz`。
- 口径：{n_areas} 个邮政区按 postcode 首字母聚合；{n_ods:,} 个外向码按空格前的整段聚合；代表邮编取字母序最小的一条。
- 边界：互动地图用 Voronoi 近似边界，裁剪到站内 `uk-regions` 的英国国界；分组为编辑分组，非官方统计口径。
- 快照不等于实时数据。寄件、报税、地址校验以 [Royal Mail Postcode Finder](https://www.royalmail.com/find-a-postcode) 为准。

## 八、延伸阅读

- [英国邮政编码互动地图](/maps/uk-postcodes)：121 个邮政区按七大分组着色，输入完整 postcode 或外向码即可定位，点开一个邮政区看它的全部外向码。
- [美国邮政编码表](/learn/us-zip-codes)：5 位 ZIP Code 与 ZIP+4，按州、城市、前三位号段汇总。
- [日本邮政编码表](/learn/japan-postal-codes)：7 位邮编，按都道府县与市区町村汇总。
- [中国邮政编码表](/learn/china-postal-codes)：6 位邮编，前两位对应省级行政区。
"""

    write_page('uk-postcodes', {
        'slug': 'uk-postcodes',
        'title': f'英国邮政编码表（{n_all:,} 个 postcode）：按邮政区、外向码查询',
        'summary': f'英国 {n_areas} 个邮政区与 {n_ods:,} 个外向码的 postcode 全表，讲清外向码与内向码的写法、六种格式、伦敦八大中心邮政区，以及与中美日邮编的差别。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '英国邮政编码,英国邮编,UK postcode,postcode,外向码,内向码,邮编查询,地理编码',
        'cover': 'https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-uk-postcodes-cover.jpg',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入 postcode、外向码或城市，如 SW1A / Manchester / BT',
    }, body)
    print('ok', n_all, 'postcodes,', n_areas, 'areas,', n_ods, 'outward codes,', len(sections), 'sections')


if __name__ == '__main__':
    build()
