"""生成瑞士邮政编码互动地图数据（public/maps/ch-postal-codes/data/）。

数据源：
  - GeoNames CH.zip（CC BY 4.0）：4,526 条记录 / 3,358 个 4 位 PLZ / 26 州 / 149 区，100% 带坐标
  - 站内 che-regions/data/provinces.geojson（26 州 WGS84 边界）

产物：
  data/areas.geojson    26 个州多边形
  data/districts.json   149 个区索引（p,n,zh,en,z,s,rep,lat,lon,codes）

口径：按瑞士主要通行语言分四组（德语区 / 法语区 / 意大利语区 / 多语区），
伯尔尼、弗里堡、瓦莱为双语州，格劳宾登为三语州；19 个 PLZ 跨州服务，按名录多数归属。
用法：python3 scripts/build_ch_postal_map.py
"""
import collections
import os
import re

from postal_map_lib import ROOT, fetch_geonames, load_geojson, make_area, rep_code, write_out

OUT = os.path.join(ROOT, 'public', 'maps', 'ch-postal-codes', 'data')

# GeoNames 州两字母代码 → 地理语言分组
GROUP = {
    'AG': '德语区', 'AI': '德语区', 'AR': '德语区', 'BL': '德语区', 'BS': '德语区',
    'GL': '德语区', 'LU': '德语区', 'NW': '德语区', 'OW': '德语区', 'SG': '德语区',
    'SH': '德语区', 'SO': '德语区', 'SZ': '德语区', 'TG': '德语区', 'UR': '德语区',
    'ZG': '德语区', 'ZH': '德语区',
    'BE': '法语区', 'FR': '法语区', 'GE': '法语区', 'JU': '法语区',
    'NE': '法语区', 'VD': '法语区', 'VS': '法语区',
    'TI': '意大利语区', 'GR': '多语区',
}

# 站内 GADM 州英文名 → GeoNames 代码
EN2CODE = {
    'Aargau': 'AG', 'Appenzell Ausserrhoden': 'AR', 'Appenzell Innerrhoden': 'AI',
    'Basel-Landschaft': 'BL', 'Basel-Stadt': 'BS', 'Bern': 'BE', 'Fribourg': 'FR',
    'Genève': 'GE', 'Glarus': 'GL', 'Graubünden': 'GR', 'Jura': 'JU', 'Lucerne': 'LU',
    'Neuchâtel': 'NE', 'Nidwalden': 'NW', 'Obwalden': 'OW', 'Sankt Gallen': 'SG',
    'Schaffhausen': 'SH', 'Schwyz': 'SZ', 'Solothurn': 'SO', 'Thurgau': 'TG',
    'Ticino': 'TI', 'Uri': 'UR', 'Valais': 'VS', 'Vaud': 'VD', 'Zug': 'ZG', 'Zürich': 'ZH',
}

# 主要城市 / 区中文名
DIST_ZH = {
    'Zürich': '苏黎世', 'Genève': '日内瓦', 'Basel': '巴塞尔', 'Bern': '伯尔尼',
    'Lausanne': '洛桑', 'Lugano': '卢加诺', 'Luzern': '卢塞恩', 'St. Gallen': '圣加仑',
    'Chur': '库尔', 'Winterthur': '温特图尔', 'Sion': '锡永', 'Neuchâtel': '纳沙泰尔',
    'Fribourg': '弗里堡', 'Aarau': '阿劳', 'Zug': '楚格', 'Schaffhausen': '沙夫豪森',
    'Thun': '图恩', 'Biel/Bienne': '比尔/比耶讷', 'Bellinzona': '贝林佐纳',
    'Locarno': '洛迦诺', 'Vevey': '沃韦', 'Montreux': '蒙特勒', 'Delémont': '德莱蒙',
}


def main():
    rows = fetch_geonames('CH')
    prov_geo = load_geojson('che-regions/data/provinces.geojson')
    assert {f['properties']['nameEn'] for f in prov_geo} == set(EN2CODE), '州边界与代码表不一致'
    assert set(EN2CODE.values()) == set(GROUP), '州代码与分组表不一致'

    zip_votes = collections.defaultdict(collections.Counter)
    dist_name = {}
    xy_all = {}
    for r in rows:
        z = r[1]
        if not re.fullmatch(r'\d{4}', z) or r[4] not in GROUP or not r[6]:
            continue
        zip_votes[z][(r[4], r[6])] += 1
        dist_name[r[6]] = r[5]
        if r[9] and r[10]:
            xy_all.setdefault(z, (float(r[9]), float(r[10])))

    zip_owner = {z: votes.most_common(1)[0][0] for z, votes in zip_votes.items()}
    cross = sum(1 for votes in zip_votes.values() if len({k[0] for k in votes}) > 1)

    by_reg = collections.defaultdict(lambda: {'codes': set(), 'xy': {}, 'dists': set()})
    by_dist = collections.defaultdict(lambda: {'codes': set(), 'xy': {}, 'lat': 0.0, 'lon': 0.0})
    for z, (reg, dist) in zip_owner.items():
        by_reg[reg]['codes'].add(z)
        by_reg[reg]['dists'].add(dist)
        by_dist[(reg, dist)]['codes'].add(z)
        if z in xy_all:
            by_reg[reg]['xy'][z] = xy_all[z]
            by_dist[(reg, dist)]['xy'][z] = xy_all[z]

    features = []
    for f in prov_geo:
        p = f['properties']
        code = EN2CODE[p['nameEn']]
        agg = by_reg[code]
        area = make_area(code, p['name'], p['nameEn'], GROUP[code], p.get('capital', ''),
                         agg['codes'], agg['xy'], f['geometry'])
        area['properties']['places'] = len(agg['dists'])
        area['properties']['areas'] = len(area['properties']['seg2'])
        features.append(area)
    features.sort(key=lambda f: f['properties']['code'])
    assert all(f['properties']['n'] > 0 for f in features), '存在空州'

    districts = []
    for (reg, dist), d in sorted(by_dist.items()):
        pts = list(d['xy'].values())
        cy = sum(p[0] for p in pts) / len(pts) if pts else 0.0
        cx = sum(p[1] for p in pts) / len(pts) if pts else 0.0
        name = dist_name.get(dist, '')
        codes = sorted(d['codes'])
        districts.append({
            'p': reg, 'n': name, 'zh': DIST_ZH.get(name, ''), 'en': name,
            'z': len(codes), 's': len({c[:2] for c in codes}),
            'rep': rep_code(d['xy'], cx, cy) or codes[0],
            'lat': round(cy, 4), 'lon': round(cx, 4),
            'codes': ','.join(codes),
        })

    write_out(OUT, features, districts, f'GeoNames CH / {len(rows)} 条记录 / {cross} 个跨州 PLZ')


if __name__ == '__main__':
    main()
