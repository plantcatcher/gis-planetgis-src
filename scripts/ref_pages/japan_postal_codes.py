"""生成 content/learn/japan-postal-codes.md：日本邮政编码表（按都道府县、市区町村）。

数据：日本邮政官方「郵便番号データ」UTF-8 版全表（utf_ken_all.csv，每月更新），
      约 12 万条町域级邮编。单页放不下全量町域明细，本表按「五位数段 × 市区町村」汇总：
      前 5 位相同的 7 位邮编归一段，段内邮编数即该段的町域（明细）个数。
用法：python3 scripts/ref_pages/japan_postal_codes.py

注意：段名显示为 100-00 带连字符的形式，行内另藏一个不带连字符的 5 位前缀 span
      （display:none，textContent 仍参与 TableSearch），所以搜 10000 / 100-00 都能命中。
"""
import collections
import csv
import re

from common import code, faq, fetch, table, write_page

UPDATED = '2026-12-05'
DATA_MONTH = '2026 年 11 月'
ZIP = 'https://www.post.japanpost.jp/service/search/zipcode/download/utf/zip/utf_ken_all.zip'

# 町名里不应出现的「非地名」记述（KEN_ALL 的慣用表記）：码是真实存在的，只是不对应具体町域
NO_TOWN_PATTERNS = (
    re.compile(r'^以下に掲載がない場合$'),
    re.compile(r'の次に.*番地.*くる場合$'),
)
# 只去丁目/番地「范围」括注（如 （１〜１９丁目））和楼宇楼层括注（（３０階）（地階・階層不明））：
# 楼层号是投递用的细分，町名本体不含它。楼宇名（（丸の内ビルディング））这类括注保留
RANGE_PAREN = re.compile(r'（[０-９\d〜～\-一-鿿]*丁目）$|（\d+[〜～\-]\d+番地?）$|（[^）]*階[^）]*）$')


def norm_town(town: str) -> str:
    """去掉町名尾部的丁目/番地/楼层括注，并把「无町域名」行归为空串。"""
    town = town.strip()
    if any(p.match(town) for p in NO_TOWN_PATTERNS):
        return ''
    while RANGE_PAREN.search(town):
        town = RANGE_PAREN.sub('', town)
    return town


def hyphen(c: str) -> str:
    return f'{c[:3]}-{c[3:]}'


def load_rows():
    path = fetch(ZIP, 'utf_ken_all.zip')
    import zipfile
    with zipfile.ZipFile(path) as z:
        with z.open(z.namelist()[0]) as f:
            rows = list(csv.reader((l.decode('utf-8') for l in f), strict=True))
    return rows


def build():
    rows = load_rows()

    # data[pref][(muni_code, muni)] = {seg5: {'codes': set, 'towns': set}}
    data = collections.defaultdict(lambda: collections.defaultdict(
        lambda: collections.defaultdict(lambda: {'codes': set(), 'towns': set()})))
    for r in rows:
        muni_code, pc, pref, muni, town = r[0], r[2], r[6], r[7], norm_town(r[8])
        cell = data[pref][(muni_code, muni)][pc[:5]]
        cell['codes'].add(pc)
        if town:
            cell['towns'].add(town)

    n_codes = len({r[2] for r in rows})
    n_munis = len({(r[0], r[6]) for r in rows})
    n_segs = sum(len(segs) for p in data.values() for segs in p.values())

    # 前两位号段 → 都道府县（实测）
    pref2 = collections.defaultdict(set)
    for r in rows:
        pref2[r[6]].add(r[2][:2])

    # 各县区表
    sections, n_rows = [], 0
    for pref in sorted(data, key=lambda p: min(mc for mc, _ in data[p])):
        tbl_rows = []
        for (mc, muni), segs in sorted(data[pref].items()):
            for seg, cell in sorted(segs.items()):
                cs = cell['codes']
                # 町域示例：取最长的 2 个町名（长名一般更具体），去掉重复前缀
                towns = sorted(cell['towns'], key=len, reverse=True)[:2]
                towns = '・'.join(towns) if towns else ''
                seg_disp = f'{seg[:3]}-{seg[3:]}'
                hidden = f'<span class="search-alias">{seg}</span>'
                tbl_rows.append([muni, code(seg_disp) + hidden, len(cs), towns])
        n_rows += len(tbl_rows)
        n_pc = len({c for segs in data[pref].values() for s in segs.values() for c in s['codes']})
        n_sg = sum(len(s) for s in data[pref].values())
        sections.append(f'### {pref}（{len(data[pref])} 个市区町村，{n_sg} 个号段，{n_pc} 个邮编）\n\n'
                        + table(['市区町村', '五位数段', '段内邮编数', '町域示例'], tbl_rows, raw_cols=(1,)))

    # 前两位号段总表（按号段排序，跨省共享的段合并列出）
    seg2 = collections.defaultdict(set)
    for pref, ps in pref2.items():
        for s in ps:
            seg2[s].add(pref)
    order = {p: min(mc for mc, _ in data[p]) for p in data}
    seg_rows = [[code(s), '、'.join(sorted(seg2[s], key=lambda p: order[p]))] for s in sorted(seg2)]

    # 段内邮编数最多的市区町村
    dense = sorted(((muni, pref, seg, len(cell['codes']))
                    for pref in data for (mc, muni), segs in data[pref].items()
                    for seg, cell in segs.items()), key=lambda x: -x[3])[:10]
    dense_rows = [[m, p, code(f'{c[:3]}-{c[3:]}'), n] for m, p, c, n in dense]

    # 有多少邮编跨市区町村共用
    code_muni = collections.defaultdict(set)
    for r in rows:
        code_muni[r[2]].add(r[0])
    n_shared = sum(1 for m in code_muni.values() if len(m) > 1)
    # 以 0000 结尾的「兜底码」
    n_catchall = len({r[2] for r in rows if r[2].endswith('0000')})

    body = f"""
> 数据更新：**{UPDATED}**（日本邮政 {DATA_MONTH}版）。收录日本 **{n_codes} 个** 7 位邮政编码，覆盖 47 个都道府县、**{n_munis} 个**市区町村，按 **{n_segs} 个**五位数段汇总。顶部搜索框可输入邮编（如 `100-00` 或 `10000`）或地名（如 `千代田`）查询。

## 一、日本邮政编码怎么读

日本的邮政编码（郵便番号，俗称〒）是 **7 位数字，写成 `3+4` 两段**（如 `〒100-0001`）。1998 年 2 月起从 3 位/5 位制统一改为 7 位制：

{table(['位次', '含义', '说明'], [
    [code('第 1–3 位'), '分拣区域', '大致对应地域中央邮局（集配局）的辖区，前两位能看出哪个都道府县'],
    [code('第 4–7 位'), '町域 / 丁目', '市区町村内具体的町、丁目，一栋大楼或一条街区可以独占一个码'],
], raw_cols=(0,))}

例：`〒100-0001` 读作：`100` 东京都千代田区一带（东京中央邮局辖区）、`0001` 千代田町。后 4 位是町域级编号，**同一个五位数段（如 `100-00`）内可以有几十上百个不同的邮编**，彼此只差最后两位。

**三个容易踩的坑：**

- **末尾 `0000` 的码是真实邮编**：如 `060-0000`（札幌市中央区），表示「该市区町村中没有单独编列邮编的区域」，是全境兜底码，不是占位符。全国共有 {n_catchall} 种。
- **一个邮编可以跨市共用**：{n_shared} 个邮编同时覆盖两个以上市区町村的交界地带，本表中会重复出现在每个市区町村名下。
- **大企业 / 大楼有专属邮编**：东京站、霞关的政府机关、大型商社等使用「大口事業所個別番号」（事业所专用邮编），不在本表收录范围内——那些码只寄给特定单位，普通地址查不到也用不上。

## 二、前两位号段与都道府县的对照

前两位数字基本能锁定都道府县，但**不是严格的一一对应**：东京占 10–20 共 11 段，而号段不够分的县会向邻县段「借号」（如新潟 94–95、宮城 98、沖縄 90），还有少数段被两县共享（31 茨城/栃木、43 静岡/愛知、68 鳥取/島根等）。

{table(['前两位', '都道府县'], seg_rows, raw_cols=(0,))}

**段内邮编最密集的号段**（多为大城市中心商务区，一个町一个码甚至一层一个码）：

{table(['号段', '都道府县', '市区町村', '段内邮编数'], dense_rows, raw_cols=(2,))}

## 三、日本邮编与中国邮编的对照

{table(['对比项', '日本', '中国'], [
    ['位数', '7 位（3+4）', '6 位'],
    ['精度', '町域、丁目，可达单栋大楼', '投递局（县区内支局）'],
    ['前几位含义', '前 3 位：地域中央邮局辖区', '前 2 位省、第 3 位邮区、第 4 位县市'],
    ['书写惯例', '`〒` 符号 + 连字符 `100-0001`', '纯 6 位数字'],
    ['反向查询', '邮编 → 町名（官方支持）', '邮编 → 投递局，地址优先'],
], raw_cols=(0,))}

日本邮编比中国邮编细一到两个数量级：全国 {n_codes} 个 7 位码对应约 1,892 个市区町村，平均每个市区町村六十多个码，而中国大陆是 1.7 万个邮编摊到近 3 千个县区。给 GIS 开发者的实用推论：**在日本，邮编是可以当地理编码（geocoding）入口用的**——输入 7 位码能定位到町域级；在中国，邮编最多到县区，做不了地址解析。

## 四、全国邮政编码表（按都道府县）

按 47 个都道府县分节，列出每个市区町村的全部**五位数段**：`段内邮编数` 是该段内不同 7 位邮编的个数，`町域示例` 列出段内一至两个町名帮助定位。查具体町域的 7 位邮编，先按地名找到号段，再到[日本邮政官网邮编查询](https://www.post.japanpost.jp/zipcode/)核对；输入邮编查询时，带不带连字符都可以（`100-00` 和 `10000` 都认）。

{chr(10).join(sections)}

{faq([
    ('日本邮编为什么有 7 位？',
     '1998 年 2 月之前日本用 3 位（如 `100`）或 5 位（如 `100-00`）邮编，分拣精度只到地域邮局辖区。改为 3+4 位后，后 4 位直接编码町域、丁目，大城市里一栋大楼、一个大型机构可以独占一个邮编，自动分拣机能直接把信分到町级。'),
    ('`〒` 符号是什么意思？',
     '`〒` 是日本邮政的符号标记（郵便記号），源自日文「テ」（通信/逓信的テ），写在邮编前面表示「后面这串数字是邮政编码」。填日本地址时写不写都行，但邮编本身必须准确，3 位和 4 位之间的连字符也推荐保留。'),
    ('搜 `100-0001` 这样的完整 7 位邮编为什么定位不到？',
     '本表按五位数段汇总（单页放不下 12 万个町域级明细）。输入 7 位码的前 5 位（`100-00` 或不带连字符的 `10000`）即可定位到所在号段和市区町村；町域级的精确归属以日本邮政官网查询为准。'),
    ('末尾是 0000 的邮编（如 060-0000）是占位符吗？',
     '不是，它是日本邮政正式分配的真实邮编，含义是「这个市区町村里没有单独编列邮编的其他区域」。寄件时如果不知道具体町域的邮编，填写该市区町村的 0000 兜底码也能投递。'),
    ('什么是大口事业所专用邮编？',
     '日本的政府机关、大型企业、高层建筑等邮件量巨大的单位，可以申请专属邮编（大口事業所個別番号），与普通町域邮编并行使用。这类邮编不在本表收录范围，寄给这类单位时按其公示的专属邮编填写即可，不知道时写町域邮编同样能送达。'),
    ('日本的邮编能在 GIS 里直接用吗？',
     '可以，这是中日邮编最大的差别。日本 7 位邮编对应町域级区域，官方数据附带的市区町村代码还是 JIS X 0402 全国地方公共团体代码（本表市区町村即按此排序），所以邮编数据可以直接接地理编码管线。开源实现有基于同一官方数据的简易郵便番号検索 API（madefor/postal-code-api）等。'),
])}

## 五、数据来源与核对

- 数据：日本邮政（Japan Post）官方[郵便番号データ](https://www.post.japanpost.jp/zipcode/dl/) UTF-8 版全国一括表（utf_ken_all.csv，每月更新，本页为 {DATA_MONTH}版），含 {len(rows)} 条町域级记录。
- 汇总口径：前 5 位相同的邮编合并为一个号段，`段内邮编数` 为段内不同 7 位邮编的个数；町名尾部的丁目、番地范围括注（如「（１〜１９丁目）」）在统计町域示例时略去。
- 大口事业所专用邮编（事业所个别番号）属另一套数据，未收录；约 {n_shared} 个町域邮编跨市区町村共用，在每个相关市区町村名下重复出现，故各县段内邮编数之和略大于全国总数。
- 市区町村顺序按全国地方公共团体代码（JIS X 0402，即官方数据首列）排列，大体与行政层级一致。
- 邮编会随町域调整、邮局改制而变化，寄件前以[日本邮政官网](https://www.post.japanpost.jp/zipcode/)查询为准。
"""
    write_page('japan-postal-codes', {
        'slug': 'japan-postal-codes',
        'title': f'日本邮政编码表（{n_codes} 个邮编，2026 最新）：按都道府县、市区町村查询',
        'summary': f'日本 47 个都道府县、{n_munis} 个市区町村的 {n_codes} 个 7 位邮政编码，按五位数段汇总对照，输入邮编或地名即可查询；讲清 3+4 位邮编的分拣区域与町域两级编码规则、前两位号段与都道府县的对照，以及中日邮编在位数、精度和 GIS 用途上的根本差别。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '日本邮政编码, 日本邮编, 郵便番号, 日本邮编查询, 日本地址, 邮编对照',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入邮编或地名，如 100-00 / 10000 / 千代田',
    }, body)
    print('ok', n_codes, 'codes,', n_munis, 'munis,', n_segs, 'segs,', n_rows, 'table rows')


if __name__ == '__main__':
    build()
