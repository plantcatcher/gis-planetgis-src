"""生成 content/learn/us-zip-codes.md：美国邮政编码表（按州、城市、前三位号段）。

数据：开源美国 ZIP 全表（GitHub millbj92/US-Zip-Codes-JSON，源自 The Zip Code
Database Project），快照存于 _g/_us_zip_raw.json，紧凑数组：
  [zip5, state, city, county, lat, lng]  共 42741 条。
其中 51 个代码为 50 州 + 哥伦比亚特区（可上图），另 11 个为海外领地与军事邮件
代码（AA/AE/AP/AS/FM/GU/MH/MP/PR/PW/VI），单列一节说明，不画进州界地图。

单页放不下 42741 条明细，本表按「州 × 前三位数段」汇总（929 段），
段内列出 ZIP 数、主要城市与示例 ZIP；并按州列出 ZIP 数最多的城市。

用法：cd scripts/ref_pages && python3 us_zip_codes.py
"""
import collections
import json
import os

from common import code, faq, table, write_page

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC = os.path.join(ROOT, '_g', '_us_zip_raw.json')
SRC_URL = 'https://github.com/millbj92/US-Zip-Codes-JSON/archive/refs/heads/master.zip'
GEO = os.path.join(ROOT, 'public', 'maps', 'usa-regions', 'data', 'provinces.geojson')
UPDATED = '2026-12-07'

# Census 九大分区，用于目录与地图着色（参考日本八大地区写法）
REGIONS = [
    ('新英格兰', ['CT', 'ME', 'MA', 'NH', 'RI', 'VT']),
    ('中大西洋', ['NJ', 'NY', 'PA']),
    ('东中北', ['IL', 'IN', 'MI', 'OH', 'WI']),
    ('西中北', ['IA', 'KS', 'MN', 'MO', 'NE', 'ND', 'SD']),
    ('南大西洋', ['DE', 'DC', 'FL', 'GA', 'MD', 'NC', 'SC', 'VA', 'WV']),
    ('东中南', ['AL', 'KY', 'MS', 'TN']),
    ('西中南', ['AR', 'LA', 'OK', 'TX']),
    ('山地', ['AZ', 'CO', 'ID', 'MT', 'NV', 'NM', 'UT', 'WY']),
    ('太平洋', ['AK', 'CA', 'HI', 'OR', 'WA']),
]
REGION_OF = {s: name for name, codes in REGIONS for s in codes}

# 州府英文名，只为详情卡挑「代表 ZIP」。数据里的 city 名有省略写法，按首词宽松匹配。
CAPITAL = {
    'AL': 'Montgomery', 'AK': 'Juneau', 'AZ': 'Phoenix', 'AR': 'Little Rock',
    'CA': 'Sacramento', 'CO': 'Denver', 'CT': 'Hartford', 'DE': 'Dover',
    'DC': 'Washington', 'FL': 'Tallahassee', 'GA': 'Atlanta', 'HI': 'Honolulu',
    'ID': 'Boise', 'IL': 'Springfield', 'IN': 'Indianapolis', 'IA': 'Des Moines',
    'KS': 'Topeka', 'KY': 'Frankfort', 'LA': 'Baton Rouge', 'ME': 'Augusta',
    'MD': 'Annapolis', 'MA': 'Boston', 'MI': 'Lansing', 'MN': 'Saint Paul',
    'MS': 'Jackson', 'MO': 'Jefferson City', 'MT': 'Helena', 'NE': 'Lincoln',
    'NV': 'Carson City', 'NH': 'Concord', 'NJ': 'Trenton', 'NM': 'Santa Fe',
    'NY': 'Albany', 'NC': 'Raleigh', 'ND': 'Bismarck', 'OH': 'Columbus',
    'OK': 'Oklahoma City', 'OR': 'Salem', 'PA': 'Harrisburg', 'RI': 'Providence',
    'SC': 'Columbia', 'SD': 'Pierre', 'TN': 'Nashville', 'TX': 'Austin',
    'UT': 'Salt Lake City', 'VT': 'Montpelier', 'VA': 'Richmond', 'WA': 'Olympia',
    'WV': 'Charleston', 'WI': 'Madison', 'WY': 'Cheyenne',
}


def ensure_snapshot():
    """本地快照缺失时，从 GitHub 仓库 zip 重建紧凑数组（网络不通时请先手工放置）。"""
    if os.path.exists(SRC):
        return
    import io
    import urllib.request
    import zipfile
    req = urllib.request.Request(SRC_URL, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=180) as r:
        blob = r.read()
    with zipfile.ZipFile(io.BytesIO(blob)) as z:
        raw = json.loads(z.read('US-Zip-Codes-JSON-master/USCities.json').decode('utf-8'))

    def num(v):
        try:
            return round(float(v), 5)
        except (TypeError, ValueError):
            return None

    rows = [[str(x['zip_code']).zfill(5), x['state'], x['city'], x['county'],
             num(x.get('latitude')), num(x.get('longitude'))] for x in raw]
    os.makedirs(os.path.dirname(SRC), exist_ok=True)
    with open(SRC, 'w', encoding='utf-8') as f:
        json.dump(rows, f, ensure_ascii=False, separators=(',', ':'))
    print('snapshot rebuilt', len(rows), 'rows')


def load():
    ensure_snapshot()
    rows = json.load(open(SRC, encoding='utf-8'))
    gj = json.load(open(GEO, encoding='utf-8'))
    zh = {}
    for f in gj['features']:
        p = f['properties']
        iso = p.get('iso', '')
        if '-' in iso:
            zh[iso.split('-')[1]] = p['name']
    return rows, zh


def build():
    rows, zh = load()
    # state -> {seg3 -> {zips:set, city: Counter}}
    data = collections.defaultdict(lambda: collections.defaultdict(
        lambda: {'zips': set(), 'cities': collections.Counter()}))
    for z, st, city, _county, _lat, _lng in rows:
        cell = data[st][z[:3]]
        cell['zips'].add(z)
        cell['cities'][city] += 1

    onmap = [s for s in REGION_OF if s in data]
    offmap = sorted(set(data) - set(onmap))
    n_zips = len({r[0] for r in rows if r[1] in onmap})
    n_cities = len({(r[1], r[2]) for r in rows if r[1] in onmap})
    n_segs = sum(len(data[s]) for s in onmap)
    n_all = len(rows)
    print('rows', n_all, 'onmap zips', n_zips, 'cities', n_cities, 'segs', n_segs)

    # 前三位号段顺序按州代码；对应中文表名按 REGIONS 分组
    order = {s: i for i, (_, ss) in enumerate(REGIONS) for s in ss}
    onmap.sort(key=lambda s: (order.get(s, 99), s))

    def rep_zip(st):
        """代表 ZIP：州府所在城市的最小非 000 码；找不到则取全州最小码。"""
        cap = CAPITAL.get(st, '')
        key = cap.split()[0].lower().replace('saint', 'st') if cap else ''
        cands = []
        for seg, cell in data[st].items():
            for city, _ in cell['cities'].items():
                head = city.split()[0].lower()
                if key and (head == key or (key == 'st' and head in ('saint', 'st'))):
                    cands += [z for z in cell['zips'] if not z.endswith('00')]
        if not cands:
            cands = [z for cell in data[st].values() for z in cell['zips'] if not z.endswith('00')]
        return min(cands) if cands else min(z for cell in data[st].values() for z in cell['zips'])

    # 一、首位号段（实测）
    lead = collections.defaultdict(lambda: {'n': 0, 'states': collections.Counter()})
    for z, st, _c, _co, _la, _lo in rows:
        if st not in REGION_OF:
            continue
        cell = lead[z[0]]
        cell['n'] += 1
        cell['states'][st] += 1
    lead_rows = []
    for k in sorted(lead):
        v = lead[k]
        top = '、'.join(zh[s] for s, _ in v['states'].most_common(4))
        lead_rows.append([code(k + 'xxxx'), top, v['n'], len(v['states'])])

    # 二、州对照表
    st_rows = []
    for s in onmap:
        segs = ', '.join(sorted(data[s]))
        cities = len({c for cell in data[s].values() for c in cell['cities']})
        n = len({z for cell in data[s].values() for z in cell['zips']})
        st_rows.append([code(s), zh.get(s, s), REGION_OF[s], code(segs[:46] + ('…' if len(segs) > 46 else '')), n, cities, code(rep_zip(s))])

    # 三、按州分节：号段 × ZIP 数 × 主要城市
    sections = []
    for s in onmap:
        tbl = []
        for seg in sorted(data[s]):
            cell = data[s][seg]
            tops = [c for c, _ in cell['cities'].most_common(3)]
            tbl.append([code(seg + 'xx'), len(cell['zips']), '、'.join(tops), code(min(cell['zips']))])
        n = len({z for cell in data[s].values() for z in cell['zips']})
        sections.append(f'### {zh.get(s, s)}（{s}）· {n} 个 ZIP · {len(data[s])} 个号段\n\n'
                        + table(['前三位号段', 'ZIP 数', '主要城市', '示例 ZIP'], tbl, raw_cols=(0, 3)))

    # 四、ZIP 数最多的城市（全美前 40）
    by_city = collections.Counter()
    city_zips = collections.defaultdict(list)
    for z, st, city, _c, _la, _lo in rows:
        if st in REGION_OF:
            by_city[(st, city)] += 1
            city_zips[(st, city)].append(z)
    dense = by_city.most_common(40)
    dense_rows = [[c, zh.get(s, s), code(s), n, code(min(city_zips[(s, c)]))]
                  for (s, c), n in dense]

    # 五、领地与军事码
    terr = collections.defaultdict(lambda: {'n': 0, 'cities': set(), 'sample': ''})
    for z, st, city, _c, _la, _lo in rows:
        if st not in REGION_OF:
            t = terr[st]
            t['n'] += 1
            t['cities'].add(city)
            if not t['sample'] or z < t['sample']:
                t['sample'] = z
    terr_rows = [[code(s), str(v['n']), '、'.join(sorted(v['cities'])[:3]), code(v['sample'])]
                 for s, v in sorted(terr.items())]

    body = f"""
> 数据快照：**{UPDATED}**（开源美国 ZIP 全表）。收录美国 **{n_zips} 个** 5 位 ZIP Code，覆盖 50 州 + 哥伦比亚特区、**{n_cities:,} 个**城市，按 **{n_segs} 个**前三位号段汇总。顶部搜索框可输入 ZIP（如 `10001`）或城市名（如 `New York`）查询。

> 想看成图？打开[美国邮政编码互动地图](/maps/us-zip-codes)：51 个州与特区按 Census 九大分区着色，输入 5 位 ZIP 或城市名即可在地图上定位，点开一个州还能看它的主要城市与 ZIP 号段。

## 一、美国 ZIP Code 怎么读

美国邮政编码叫 **ZIP Code**（Zone Improvement Plan），是 **5 位数字**，如 `10001`。1983 年起 USPS 又推出 **ZIP+4**：在 5 位后加 4 位，写成 `10001-1234`，后 4 位把投递范围缩到街区、楼栋甚至一层楼。

{table(['写法', '位数', '投递精度', '使用场景'], [
    [code('10001'), '5 位', '投递局或邮路片区', '日常填地址、电商结账'],
    [code('10001-1234'), '9 位', '街区 / 大楼 / 楼层', '大宗邮件、企业账单、精确定位'],
], raw_cols=(0,))}

例：`10001` 指向纽约曼哈顿中城西部，`90001` 指向洛杉矶南部的弗洛伦斯。`ZIP` 五个字母本来就是缩写，USPS 在宣传里常把它写成带重音的 `ZIP`，口语里直接念 "zip code"。

**四个容易踩的坑：**

- **开头的 0 不能丢**：`00501` 是纽约州 Holtsville 美国国税局的专用 ZIP，`01001` 在马萨诸塞州。Excel 会把前导 0 吃掉，导入 GIS 前必须按文本读并补足 5 位。
- **ZIP 不等于城市**：同一个大城会拆成几十上百个 ZIP（纽约市 10001、10002、10003 是不同街区）；反过来，一个 ZIP 也可能覆盖几个小镇。
- **ZIP 不等于县界**：ZIP 是邮路，县是行政界，两者交错。一个 ZIP 跨两个县很常见，做空间分析时不能直接把 ZIP 当县用。
- **ZIP+4 不是必填**：绝大多数邮件只写 5 位就能送达；后 4 位由分拣设备根据门牌号自动补。

## 二、ZIP 首位数与地理分区

ZIP 的第一位大致按 USPS 的大区划分：0、1 在东北，2、3 在东南，4、5 在中北，6、7 在中南，8、9 在西部。下表是这份数据的实测结果——先看首位覆盖多少州，再看主要州是谁。

{table(['首位号段', '主要覆盖州（按 ZIP 数取前 4）', 'ZIP 数', '覆盖州数'], lead_rows, raw_cols=(0,))}

要注意：**首位不是州代码**。第一位相同的州可以相隔很远（8 既在落基山也在内华达），同一个州也会跨两个首位（纽约既有 1 也有 0，得州既有 7 也有 8）。前三位才比较接近「邮区中心局辖区」，这就是下一节用它做号段的原因。

## 三、50 州 + 特区的 ZIP 号段对照

下表按 Census 九大分区排列。`号段` 列列出该州出现过的全部前三位号段（超出显示长度时省略），`代表 ZIP` 取州府所在城市的最小 ZIP。

{table(['州缩写', '州名', '地区', '前三位号段', 'ZIP 数', '城市数', '代表 ZIP'], st_rows, raw_cols=(0, 3, 6))}

## 四、美国、中国、日本邮编对照

{table(['对比项', '美国', '中国', '日本'], [
    ['基本位数', '5 位（ZIP+4 为 9 位）', '6 位', '7 位（3+4）'],
    ['编码逻辑', '按邮路与分拣中心，不贴行政界', '前 2 位省、后 4 位投递局', '前 3 位集配局、后 4 位町域'],
    ['最细精度', 'ZIP+4 到街区 / 楼栋', '县区或投递支局', '町域、丁目，可达单栋大楼'],
    ['地址顺序', '门牌号在州名之前', '省市区从大到小', '邮编在前、地址从大到小'],
    ['GIS 用途', '常当近似点定位，精度参差', '最多到县区，做不了地址解析', '可当地理编码入口'],
], raw_cols=(0,))}

把三张表放一起看：**美国 ZIP 是最不像行政区划的邮编**。中国邮编的前两位基本是省，日本邮编前两位大致是都道府县，美国 ZIP 前两位却常常跨州。原因是 USPS 按投递网络编号，邮路沿铁路、公路和集散中心走，不为州界停留。做 GIS 时把这当成特性而不是缺陷：ZIP 反映的是「邮件怎么走」，行政区反映的是「法律怎么管」。

## 五、各州 ZIP 号段明细

按州分节，列出每个**前三位号段**的 ZIP 数、ZIP 数最多的三个城市和一个示例 ZIP。查更细的 5 位 ZIP，可在页面顶部搜索框输入城市名或 ZIP 前缀。

{chr(10).join(sections)}

## 六、ZIP 数最多的城市

{table(['城市', '州', '缩写', 'ZIP 数', '最小 ZIP'], dense_rows, raw_cols=(2, 4))}

## 七、海外领地与军事邮件代码

这 {len(terr)} 个代码不是州，不画进州界地图，但在邮寄地址里同样合法：`AA`/`AE`/`AP` 是美军海外邮局（陆军/空军、欧洲、太平洋），`PR`、`GU`、`VI` 等是海外领地或自由联系国。

{table(['代码', 'ZIP 数', '主要城市', '示例 ZIP'], terr_rows, raw_cols=(0, 3))}

{faq([
    ('ZIP Code 和 ZIP+4 有什么区别？',
     'ZIP Code 是 5 位数字，定位到投递局或邮路片区；ZIP+4 在后面加 4 位，把范围缩到街区、楼栋或楼层。日常寄信写 5 位即可，ZIP+4 主要用于大宗邮件和企业账单，后 4 位常由分拣设备按门牌号自动补。'),
    ('为什么有些 ZIP 以 0 开头？',
     '美国东北部（纽约、新英格兰一带）的 ZIP 以 0 开头，如 00501、01001、02108。前导 0 是编码的一部分，不能省略。用 Excel 或 CSV 导入 GIS 时，务必把 ZIP 列设为文本并补足 5 位，否则 00501 会变成 501。'),
    ('ZIP 前两位是州代码吗？',
     '不是。ZIP 按邮路编号，前两位经常跨州：一位数 8 同时覆盖山地与西部多州，得州横跨 7 和 8，纽约横跨 0 和 1。前三位较接近邮区中心局辖区，但也不与县界严格对齐。需要州代码时请用 FIPS 州码或 USPS 州缩写，不要用 ZIP。'),
    ('一个城市为什么有这么多 ZIP？',
     'ZIP 编码的是投递路线，不是行政边界。纽约、洛杉矶这类大城市按街区和投递局拆成上百个 ZIP；反过来也会有一个 ZIP 服务几个相邻小镇。因此「城市 → ZIP」是一对多，「ZIP → 城市」也未必一对一。'),
    ('ZIP 能直接在 GIS 里当坐标用吗？',
     '可以但精度要打折。本数据集给的是每个 ZIP 的代表点（近似质心），适合做分布图、热力图和区域统计；不适合定位具体门牌。ZIP 边界（ZCTA）是另一套面数据，与 ZIP 投递范围并不完全一致，USPS 也不保证两者重合。'),
    ('这份数据是哪一年的？',
     f'快照为 {UPDATED}，源自开源 ZIP 全表（GitHub millbj92/US-Zip-Codes-JSON，底层为 The Zip Code Database Project）。ZIP 会随邮路调整而增减，USPS 每年都会新增和停用号码；正式寄件、报税或做合规校验时，请以 USPS 官网 ZIP Code Lookup 为准。'),
])}

## 八、数据来源与核对

- 数据：开源美国 ZIP 全表（GitHub `millbj92/US-Zip-Codes-JSON`，MIT），共 {n_all:,} 条记录，字段为 ZIP、州、城市、县、纬度、经度；快照存于 `_g/_us_zip_raw.json`。
- 口径：51 个州与特区代码共 {n_zips:,} 个 ZIP、{n_cities:,} 个城市、{n_segs} 个前三位号段；另有 {len(terr)} 个领地与军事邮件代码单列，不参与州界着色。
- 州界：复用站内 `usa-regions` 的州级 WGS84 多边形，按 `iso` 字段（如 `US-CA`）与 ZIP 州缩写匹配。
- 汇总：`前三位号段` 把 ZIP 前三位相同的码归为一组；`主要城市` 按该段内 ZIP 数排序取前三；`代表 ZIP` 取州府所在城市的最小 ZIP。
- 使用时请记住：这是快照而非实时数据。寄件、报税、地址校验以 [USPS 官方 ZIP Code Lookup](https://tools.usps.com/zip-code-lookup.htm) 为准。

## 九、延伸阅读

- [美国邮政编码互动地图](/maps/us-zip-codes)：51 州与哥伦比亚特区按 Census 九大分区着色，输入 5 位 ZIP 或城市名即可定位，点开一个州看它的主要城市与 ZIP 号段。看图用地图，查全表用本页。
"""

    write_page('us-zip-codes', {
        'slug': 'us-zip-codes',
        'title': f'美国邮政编码表（{n_zips:,} 个 ZIP Code）：按州、城市查询',
        'summary': f'美国 50 州与哥伦比亚特区的 {n_zips:,} 个 5 位 ZIP Code，按 {n_segs} 个前三位号段与 {n_cities:,} 个城市汇总；讲清 ZIP+4 的编码规则、ZIP 首位数与地理分区、中美日三种邮编的差别，以及海外领地与军事邮件代码。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '美国邮政编码,美国邮编,ZIP Code,ZIP+4,美国地址,邮编查询,地理编码',
        'cover': 'https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-us-zip-codes-cover.jpg',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入 ZIP 或城市，如 10001 / New York / CA',
    }, body)
    print('ok', n_zips, 'zips,', n_cities, 'cities,', n_segs, 'segs,', len(sections), 'state sections')


if __name__ == '__main__':
    build()
