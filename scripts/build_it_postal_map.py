"""生成意大利邮政编码互动地图数据（public/maps/it-postal-codes/data/）。

数据源：
  - GeoNames IT.zip（CC BY 4.0）：18,415 条记录 / 4,736 个 5 位 CAP / 20 大区 / 107 省，100% 带坐标
  - 站内 ita-regions/data/provinces.geojson（20 大区 WGS84 边界）
  - 站内 ita-regions/data/districts.geojson（110 省面，仅用于核对口径）

产物：
  data/areas.geojson    20 个大区多边形
  data/districts.json   107 个省索引（p,n,zh,en,z,s,rep,lat,lon,codes）

口径：按 ISTAT 四大宏观区分组（北部 / 中部 / 南部 / 岛屿）；CAP 前两位大致对应省号，
仅 2 个 CAP 跨大区，按名录多数归属；106 个省名配中文译名，省代码取自 GeoNames admin2 code。
用法：python3 scripts/build_it_postal_map.py
"""
import collections
import os
import re

from postal_map_lib import ROOT, centroid, fetch_geonames, load_geojson, make_area, rep_code, write_out

OUT = os.path.join(ROOT, 'public', 'maps', 'it-postal-codes', 'data')

# GeoNames admin1 code → (中文大区名, 英文大区名, ISTAT 宏观分组)
REGION = {
    '01': ('阿布鲁佐', 'Abruzzo', '南部'), '02': ('巴西利卡塔', 'Basilicata', '南部'),
    '03': ('卡拉布里亚', 'Calabria', '南部'), '04': ('坎帕尼亚', 'Campania', '南部'),
    '05': ('艾米利亚-罗马涅', 'Emilia-Romagna', '北部'), '06': ('弗留利-威尼斯朱利亚', 'Friuli-Venezia Giulia', '北部'),
    '07': ('拉齐奥', 'Lazio', '中部'), '08': ('利古里亚', 'Liguria', '北部'),
    '09': ('伦巴第', 'Lombardia', '北部'), '10': ('马尔凯', 'Marche', '中部'),
    '11': ('莫利塞', 'Molise', '南部'), '12': ('皮埃蒙特', 'Piemonte', '北部'),
    '13': ('普利亚', 'Puglia', '南部'), '14': ('撒丁岛', 'Sardegna', '岛屿'),
    '15': ('西西里', 'Sicilia', '岛屿'), '16': ('托斯卡纳', 'Toscana', '中部'),
    '17': ('特伦蒂诺-上阿迪杰', 'Trentino-Alto Adige', '北部'), '18': ('翁布里亚', 'Umbria', '中部'),
    '19': ('瓦莱达奥斯塔', "Valle d'Aosta", '北部'), '20': ('威尼托', 'Veneto', '北部'),
}

PROV_ZH = {
    'AG': '阿格里真托', 'AL': '亚历山德里亚', 'AN': '安科纳', 'AO': '瓦莱达奥斯塔',
    'AP': '阿斯科利皮切诺', 'AQ': '拉奎拉', 'AR': '阿雷佐', 'AT': '阿斯蒂', 'AV': '阿韦利诺',
    'BA': '巴里', 'BG': '贝加莫', 'BI': '比耶拉', 'BL': '贝卢诺', 'BN': '贝内文托',
    'BO': '博洛尼亚', 'BR': '布林迪西', 'BS': '布雷西亚', 'BT': '巴莱塔-安德里亚-特拉尼',
    'BZ': '博尔扎诺', 'CA': '卡利亚里', 'CB': '坎波巴索', 'CE': '卡塞塔', 'CH': '基耶蒂',
    'CL': '卡尔塔尼塞塔', 'CN': '库内奥', 'CO': '科莫', 'CR': '克雷莫纳', 'CS': '科森扎',
    'CT': '卡塔尼亚', 'CZ': '卡坦扎罗', 'EN': '恩纳', 'FC': '弗利-切塞纳', 'FE': '费拉拉',
    'FG': '福贾', 'FI': '佛罗伦萨', 'FM': '费尔莫', 'FR': '弗罗西诺内', 'GE': '热那亚',
    'GO': '戈里齐亚', 'GR': '格罗塞托', 'IM': '因佩里亚', 'IS': '伊塞尔尼亚', 'KR': '克罗托内',
    'LC': '莱科', 'LE': '莱切', 'LI': '里窝那', 'LO': '洛迪', 'LT': '拉蒂纳', 'LU': '卢卡',
    'MB': '蒙扎-布里安扎', 'MC': '马切拉塔', 'ME': '墨西拿', 'MI': '米兰', 'MN': '曼托瓦',
    'MO': '摩德纳', 'MS': '马萨-卡拉拉', 'MT': '马泰拉', 'NA': '那不勒斯', 'NO': '诺瓦拉',
    'NU': '努奥罗', 'OR': '奥里斯塔诺', 'PA': '巴勒莫', 'PC': '皮亚琴察', 'PD': '帕多瓦',
    'PE': '佩斯卡拉', 'PG': '佩鲁贾', 'PI': '比萨', 'PN': '波代诺内', 'PO': '普拉托',
    'PR': '帕尔马', 'PT': '皮斯托亚', 'PU': '佩萨罗-乌尔比诺', 'PV': '帕维亚', 'PZ': '波坦察',
    'RA': '拉文纳', 'RC': '雷焦卡拉布里亚', 'RE': '雷焦艾米利亚', 'RG': '拉古萨', 'RI': '列蒂',
    'RM': '罗马', 'RN': '里米尼', 'RO': '罗维戈', 'SA': '萨莱诺', 'SI': '锡耶纳',
    'SO': '松德里奥', 'SP': '拉斯佩齐亚', 'SR': '锡拉库萨', 'SS': '萨萨里', 'SU': '南撒丁岛',
    'SV': '萨沃纳', 'TA': '塔兰托', 'TE': '泰拉莫', 'TN': '特伦托', 'TO': '都灵',
    'TP': '特拉帕尼', 'TR': '特尔尼', 'TS': '的里雅斯特', 'TV': '特雷维索', 'UD': '乌迪内',
    'VA': '瓦雷泽', 'VB': '韦尔巴诺-库西奥-奥索拉', 'VC': '韦尔切利', 'VE': '威尼斯',
    'VI': '维琴察', 'VR': '维罗纳', 'VT': '维泰博', 'VV': '维博瓦伦蒂亚',
}


def main():
    rows = fetch_geonames('IT')
    prov_geo = load_geojson('ita-regions/data/provinces.geojson')
    # 边界 GADM 英文名与 GeoNames 大区名的 3 处异写
    alias = {'Abruzzo': '01', 'Apulia': '13', 'Sicily': '15'}
    en2code = {v[1]: k for k, v in REGION.items()}
    en2code.update(alias)
    assert {f['properties']['nameEn'] for f in prov_geo} <= set(en2code), '存在未映射的大区边界'

    # 邮编 → 所属 (大区, 省) 计数，跨区 CAP 按多数归属
    zip_votes = collections.defaultdict(collections.Counter)
    prov_name = {}
    xy_all = {}
    for r in rows:
        z = r[1]
        if not re.fullmatch(r'\d{5}', z) or r[4] not in REGION or r[6] not in PROV_ZH:
            continue
        zip_votes[z][(r[4], r[6])] += 1
        prov_name[r[6]] = r[5]
        if r[9] and r[10]:
            xy_all.setdefault(z, (float(r[9]), float(r[10])))

    zip_owner = {z: votes.most_common(1)[0][0] for z, votes in zip_votes.items()}
    cross = sum(1 for votes in zip_votes.values() if len({k[0] for k in votes}) > 1)

    by_reg = collections.defaultdict(lambda: {'codes': set(), 'xy': {}, 'provs': set()})
    by_prov = collections.defaultdict(lambda: {'codes': set(), 'xy': {}, 'lat': 0.0, 'lon': 0.0, 'n': 0})
    for z, (reg, prov) in zip_owner.items():
        by_reg[reg]['codes'].add(z)
        by_reg[reg]['provs'].add(prov)
        by_prov[(reg, prov)]['codes'].add(z)
        if z in xy_all:
            by_reg[reg]['xy'][z] = xy_all[z]
            by_prov[(reg, prov)]['xy'][z] = xy_all[z]

    features = []
    for f in prov_geo:
        p = f['properties']
        code = en2code[p['nameEn']]
        zh, en, group = REGION[code]
        agg = by_reg[code]
        area = make_area(code, zh, p['nameEn'], group, p.get('capital', ''), agg['codes'], agg['xy'], f['geometry'])
        area['properties']['places'] = len(agg['provs'])
        area['properties']['areas'] = len(area['properties']['seg2'])
        features.append(area)
    features.sort(key=lambda f: f['properties']['code'])
    assert all(f['properties']['n'] > 0 for f in features), '存在空大区'

    districts = []
    for (reg, prov), d in sorted(by_prov.items()):
        pts = list(d['xy'].values())
        cy = sum(p[0] for p in pts) / len(pts) if pts else 0.0
        cx = sum(p[1] for p in pts) / len(pts) if pts else 0.0
        names = prov_name.get(prov, '')
        codes = sorted(d['codes'])
        districts.append({
            'p': reg, 'n': names, 'zh': PROV_ZH[prov], 'en': names,
            'z': len(codes), 's': len({c[:2] for c in codes}),
            'rep': rep_code(d['xy'], cx, cy) or codes[0],
            'lat': round(cy, 4), 'lon': round(cx, 4),
            'codes': ','.join(codes),
        })

    write_out(OUT, features, districts, f'GeoNames IT / {len(rows)} 条记录 / {cross} 个跨大区 CAP')
    assert set(PROV_ZH) == {k[1] for k in by_prov}, '省份覆盖不全'


if __name__ == '__main__':
    main()
