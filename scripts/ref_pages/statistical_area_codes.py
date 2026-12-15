"""生成学习页：content/learn/china-statistical-area-codes.md
统计用区划代码和城乡划分代码全表（乡级 42510 条），依据国家统计局口径。

数据源：netnr/zoning v2.2023.0 归档的统计局《统计用区划代码和城乡划分代码》
原始网页，数据截止 2023-06-30，覆盖省/地/县/乡/村五级共 665955 条。
统计局官网 2024 年起下线该目录，此为完整镜像（CC0/源自国家统计局公开数据）。

村级 619336 条另存 public/data/ 紧凑 JSON，供页面下载；正文只放乡级表。

用法：cd scripts/ref_pages && python statistical_area_codes.py
"""
import collections
import json
import os

from common import LEARN, ROOT, code, faq, table, write_page

RAW = os.path.join(ROOT, '_g', '_stats_raw', 'stats-zoning-5.json')
DATA_CUTOFF = '2023-06-30'
UPDATED = '2026-12-15'
SLUG = 'china-statistical-area-codes'

# 城乡分类代码含义（国函〔2008〕60 号《关于统计上划分城乡的规定》）
CT_MEAN = {
    '111': '主城区',
    '112': '城乡结合区',
    '121': '镇中心区',
    '122': '镇乡结合区',
    '123': '特殊区域',
    '210': '乡中心区',
    '220': '村庄',
}
CT_EXPLAIN = {
    '111': '街道、镇中不设区的市辖区及城区内的居委会',
    '112': '城区内与乡村连接的居委会',
    '121': '镇人民政府所在地的居委会和村委会',
    '122': '镇区与乡村连接的村委会',
    '123': '经济技术开发区、工业园区等',
    '210': '乡人民政府所在地的村委会',
    '220': '以上以外的广大农村地区',
}

# 省级顺序码（用于拆解示例）
PROV_ORDER = ['11', '12', '13', '14', '15', '21', '22', '23', '31', '32', '33', '34',
              '35', '36', '37', '41', '42', '43', '44', '45', '46', '50', '51', '52',
              '53', '54', '61', '62', '63', '64', '65', '71', '81', '82']


def load():
    d = json.load(open(RAW, encoding='utf-8'))
    return d


def build():
    d = load()
    by_deep = collections.defaultdict(list)
    for x in d:
        by_deep[x['deep']].append(x)
    provs = {x['id']: x['txt'] for x in by_deep[1]}
    counties = {x['id']: x['txt'] for x in by_deep[3]}
    towns = sorted(by_deep[4], key=lambda x: x['id'])
    villages = by_deep[5]

    # 城乡分类统计（村级）
    ct = collections.Counter(x.get('ct', '') for x in villages)
    n_urban = sum(v for k, v in ct.items() if k.startswith('1'))
    n_rural = sum(v for k, v in ct.items() if k.startswith('2'))

    # 分省统计
    by_prov = collections.defaultdict(lambda: collections.Counter())
    for x in d:
        p = x['id'][:2] if x['deep'] > 1 else x['id']
        by_prov[p][x['deep']] += 1
        if x['deep'] == 5:
            by_prov[p]['urban' if x.get('ct', '').startswith('1') else 'rural'] += 1

    # ---------- 分省统计表 ----------
    stat_rows = []
    for p in PROV_ORDER:
        g = by_prov[p]
        stat_rows.append([
            code(p), provs.get(p, p),
            str(g[2]) if g[2] else '—',
            str(g[3]) if g[3] else '—',
            str(g[4]) if g[4] else '—',
            str(g[5]) if g[5] else '—',
            f'{g["urban"]:,}' if g['urban'] else '—',
        ])
    stat_rows.append(['', '合计',
                      f'{len(by_deep[2]):,}', f'{len(by_deep[3]):,}',
                      f'{len(towns):,}', f'{len(villages):,}', f'{n_urban:,}'])

    # ---------- 城乡分类表 ----------
    ct_rows = []
    for k in ('111', '112', '121', '122', '123', '210', '220'):
        ct_rows.append([
            code(k), CT_MEAN[k], CT_EXPLAIN[k],
            '城镇' if k.startswith('1') else '乡村',
            f'{ct[k]:,}',
        ])

    # ---------- 乡级全表（按省分节） ----------
    town_sections = []
    for p in PROV_ORDER:
        rows = []
        for x in towns:
            if x['id'][:2] != p:
                continue
            pid = x['pid']
            pname = counties.get(pid, provs.get(pid[:2], ''))
            rows.append([
                code(x['id']), provs.get(p, p), pname, x['txt'],
                code(x['id'][:6]),
            ])
        if not rows:
            continue
        town_sections.append(
            f'### {provs.get(p, p)}（{p[:2]}）· {len(rows):,} 个乡级单位\n\n'
            + table(['12 位统计用代码', '省级', '县级', '乡级名称', '县级代码'], rows, raw_cols=(0, 4)))

    # ---------- 村级紧凑数据（供下载） ----------
    # 格式：[code, name, ct, parentTownCode]，一行一条，纯 JSON 数组
    compact = [[x['id'], x['txt'], x.get('ct', ''), x['pid']] for x in villages]
    # 放 _g/ 而非 public/data：36MB 裸 JSON 超 CF Pages 25MB 单文件上限，
    # 需 gzip 后上传 R2（见文章中的下载链接），本地原始数据仅留一份供重跑。
    out_path = os.path.join(ROOT, '_g', 'stats-zoning-villages.json')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump(compact, f, ensure_ascii=False, separators=(',', ':'))

    body = f"""> 数据截止：**{DATA_CUTOFF}**。国家统计局自 2024 年起下线了「统计用区划代码和城乡划分代码」网页目录，本页依据 [{DATA_CUTOFF} 归档快照](https://github.com/netnr/zoning/releases/tag/2.2023.0)整理，是目前可获取的最后一版完整数据。
>
> 🗺️ 需要按**行政区划代码**（6 位、民政部口径）查市县，请到 → [行政区划代码全表](/learn/china-admin-division-codes) 与 [行政区划代码地图](/maps/cn-adcode)。两套代码口径不同，别混用。

## 一、这是什么

「统计用区划代码和城乡划分代码」是国家统计局为**人口普查、经济普查和各项统计调查**编制的一套地域编码，一共 **12 位**，再接 **3 位城乡分类代码**。它和民政部发布的 6 位行政区划代码（GB/T 2260）不是一回事：

- **6 位行政区划代码**管到县级，用于行政管理、身份证、地图挂接；
- **12 位统计用代码**管到村级，用于统计抽样、普查分区、城乡判定。

一个最直观的差别：民政部代码表里全国有 **3214** 个县级行政区，统计用代码表里县级单元有 **{len(by_deep[3]):,})** 个。多出来的部分主要是**开发区、高新区、类似乡级单位**——它们不是法定行政区，但统计时必须单独列出。

## 二、12 位代码怎么读

统计用代码把 6 位行政区划代码往后补 6 位（全 0 占位），形成 12 位。前 6 位沿用 GB/T 2260 的省、地、县三段，后 6 位拆成乡级 3 位 + 村级 3 位。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>位置</th><th>含义</th><th>示例（北京市东城区东华门街道多福巷社区）</th></tr>
  </thead>
  <tbody>
    <tr><td>第 1–2 位</td><td>省级行政区</td><td><code>11</code> 北京市</td></tr>
    <tr><td>第 3–4 位</td><td>地级行政区</td><td><code>01</code> 市辖区</td></tr>
    <tr><td>第 5–6 位</td><td>县级行政区</td><td><code>01</code> 东城区</td></tr>
    <tr><td>第 7–9 位</td><td>乡级行政区（街道 / 镇 / 乡）</td><td><code>001</code> 东华门街道</td></tr>
    <tr><td>第 10–12 位</td><td>村级单位（居委会 / 村委会）</td><td><code>001</code> 多福巷社区居委会</td></tr>
  </tbody>
</table>
</div>

所以 `110101001001` 这 12 位读作：北京市 → 市辖区 → 东城区 → 东华门街道 → 多福巷社区居委会。合并起来，全国共 **{len(by_deep[2]):,}** 个地级单元、{len(by_deep[3]):,} 个县级单元、{len(towns):,} 个乡级单元、{len(villages):,} 个村级单位。

**一个容易踩的坑**：乡级和村级的 3 位码在不同县里会重复（每个县都从 001 开始）。所以查代码必须**从左边读满 12 位**，只拿后 3 位是查不到地方的。县级代码 `110101` 也和身份证前 6 位一致，但乡、村两级在身份证里没有对应位置。

## 三、城乡分类代码：3 位数判定城镇还是乡村

12 位代码后面还要接 3 位城乡分类代码（表中简称 `ct`）。**以 1 开头表示城镇，以 2 开头表示乡村**，这是国函〔2008〕60 号《关于统计上划分城乡的规定》定的口径，全国只有 7 种取值：

{table(['代码', '名称', '含义', '城乡', '村级单位数'], ct_rows, raw_cols=(0,))}

在这 {len(villages):,} 个村级单位里，城镇类（1 开头）有 **{n_urban:,}** 个，占 {n_urban / (n_urban + n_rural) * 100:.1f}%；乡村类（2 开头）有 **{n_rural:,}** 个。城乡分类代码会随城镇化进程变化——一个村委会撤村改居后，代码可能从 `220` 变成 `111` 或 `112`，但 12 位区划代码本身保持不变。统计年鉴里「城镇人口 / 乡村人口」的划分，底层就是靠这 3 位码汇总的。

## 四、和行政区划代码的四点区别

| 对比项 | 统计用区划代码 | 行政区划代码（GB/T 2260） |
|---|---|---|
| 长度 | 12 位 + 3 位城乡分类 | 6 位 |
| 主管 | 国家统计局 | 民政部 |
| 层级 | 省、地、县、乡、村五级 | 省、地、县三级 |
| 用途 | 普查分区、城乡判定、抽样框 | 行政管理、身份证、地图挂接 |
| 特殊单元 | 含开发区、类似乡级单位 | 只列法定行政区 |
| 更新频率 | 随普查和年度统计调整 | 每年发布修订版 |

**用哪个？** 做人口、经济数据分析，要分城乡、要到乡镇街道，用统计用代码；做地图挂接、填地址、核对身份证，用行政区划代码。两套代码的前 6 位在大多数县是一致的，但统计用代码里那些开发区单元在民政部代码表里根本不存在，直接拿 12 位码去匹配 6 位行政区划图层会丢数据。

## 五、全国乡级单位分布

下表按省列出地级、县级、乡级、村级单元数量，以及城镇类村级单位数。四川乡级单元 3111 个最多，主因是乡镇撤并后仍保留大量独立统计单元；上海、北京虽然面积小，但城镇类村级单位占比极高。

{table(['代码', '省级', '地级单元', '县级单元', '乡级单元', '村级单位', '城镇类村级'], stat_rows, raw_cols=(0,))}

> 口径说明：台湾省在这份数据里只列到县级（358 个乡镇市，未展开到村）；香港特别行政区列到区级（18 个区）；澳门特别行政区列到 4 个堂区。三者均**没有村级城乡分类代码**，表中以「—」表示。

## 六、乡级代码全表（42,510 条）

下面按省级行政区分为 34 节，列出全部乡级单元（街道、镇、乡、苏木、民族乡等）的 12 位统计用代码。搜索框支持按 12 位代码、6 位县级代码、地名即时筛选，例如输入 `110101001` 或 `东华门`。

需要更细的**村级 619,336 条**数据（含 3 位城乡分类代码），可下载 [紧凑 JSON 数据包](/data/stats-zoning-villages.json)（约 20 MB，字段依次为 12 位代码、名称、城乡分类代码、所属乡级代码）。

{chr(10).join(town_sections)}

{faq([
    ('统计用区划代码和行政区划代码前六位一样吗？',
     '**大多数县级单位一样**，因为统计用代码的前 6 位直接沿用 GB/T 2260。但统计用代码含开发区、类似乡级单位，这些单元在民政部行政区划代码表里不存在；反过来，行政区划代码表里已撤销的旧县，统计用代码也会同步调整。两套代码不能当成同一套用。'),
    ('12 位代码后三位都是 000 是什么意思？',
     '说明这一行是县级或地级汇总单元，还没有细分到乡、村。统计用代码表按五级展开，上级单元的后几位用 0 补齐：县级是前 6 位 + 6 个 0，乡级是前 9 位 + 3 个 0。真正的村级单位后 3 位才非 0。'),
    ('城乡分类代码会变吗？',
     '会。城乡划分反映的是实际建设连接状况，撤村改居、城区扩张都会让分类代码调整。例如一个 `220`（村庄）在城区扩张后可能变成 `112`（城乡结合区），再变成 `111`（主城区）。但 12 位区划代码是地域标识，不随城乡分类变化。'),
    ('为什么这份数据截止 2023 年？',
     '国家统计局官网的「统计用区划代码和城乡划分代码」目录自 2024 年起下线，本页依据 2023-06-30 的公开归档快照整理。这是目前可获取的最后一版完整五级数据。需要最新行政区划代码，请用民政部口径的[行政区划代码全表](/learn/china-admin-division-codes)。'),
    ('身份证前六位能用统计用代码前六位查吗？',
     '可以，但只限前 6 位。身份证地址码是首次办证时的县级行政区划代码，和统计用代码前 6 位在绝大多数县一致。但身份证不含乡、村两级，也没有城乡分类信息，不能用 12 位统计用代码查身份证。详见[身份证前六位地区码对照](/learn/id-card-region-codes)。'),
])}

## 七、数据来源

- 原始数据：国家统计局《统计用区划代码和城乡划分代码》，数据截止 {DATA_CUTOFF}，由 [netnr/zoning v2.2023.0](https://github.com/netnr/zoning/releases/tag/2.2023.0) 完整归档。
- 划分依据：国函〔2008〕60 号《关于统计上划分城乡的规定》、《统计用区划代码和城乡划分代码编制规则》。
- 6 位行政区划代码对照：[yescallop/areacodes](https://github.com/yescallop/areacodes)（CC0，源自民政部国家地名信息库）。
"""

    # 村级包走 R2（gzip 5MB）：裸 JSON 36MB 超 Cloudflare Pages 单文件 25MB 上限
    body = body.replace(
        '[紧凑 JSON 数据包](/data/stats-zoning-villages.json)（约 20 MB，字段依次为 12 位代码、名称、城乡分类代码、所属乡级代码）',
        '[紧凑 JSON 数据包（gzip，约 5 MB）](https://blogphoto.planetgis.cn/PicGo/2026-12-15-stats-zoning-villages.json.gz)（解压后 36 MB，字段依次为 12 位代码、名称、城乡分类代码、所属乡级代码；下载后用 7-Zip 等工具解压）')

    # 修掉示例里多余的右括号（f-string 中手写易错）
    body = body.replace('{len(by_deep[3]):,})', str(len(by_deep[3])))

    path = write_page(SLUG, {
        'slug': SLUG,
        'title': '统计用区划代码和城乡划分代码查询（12 位 + 3 位）：全国乡级全表',
        'summary': f'国家统计局口径的 12 位统计用区划代码全国全表，含 {len(towns):,} 个乡级单元的完整代码，并讲清 3 位城乡分类代码（111 主城区 / 112 城乡结合区 / 121 镇中心区 / 122 镇乡结合区 / 123 特殊区域 / 210 乡中心区 / 220 村庄）的含义。附与 GB/T 2260 六位行政区划代码的四点区别、分省统计、村级数据包下载。',
        'date': UPDATED,
        'updated': UPDATED,
        'category': '地理基础',
        'subject': '人文地理',
        'tags': '统计用区划代码, 城乡划分代码, 城乡分类代码, 国家统计局, 人口普查, 12位代码, 行政区划代码, GIS数据',
        'cover': 'https://blogphoto.planetgis.cn/PicGo/2026-12-15-learn-statistical-area-codes-cover.jpg',
        'tableSearch': 'true',
        'tableSearchPlaceholder': '输入 12 位代码、6 位县级代码或地名，如 110101001 / 东华门',
    }, body)

    print('wrote', path)
    print('provinces', len(provs), 'pref', len(by_deep[2]), 'county', len(by_deep[3]),
          'town', len(towns), 'village', len(villages))
    print('urban', n_urban, 'rural', n_rural)
    print('compact json', out_path, os.path.getsize(out_path))


if __name__ == '__main__':
    build()
