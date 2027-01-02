"""生成芬兰邮政编码互动地图数据（public/maps/fi-postal-codes/data/）。

数据源：
  - GeoNames FI.zip（CC BY 4.0）：3,576 条记录 / 3,576 个 5 位 postinumero / 18 区 / 67 市镇，100% 带坐标
  - 站内 fin-regions/data/districts.geojson（21 个 Maakunta 区面，按旧省切分）

产物：
  data/areas.geojson    18 个现代区（maakunta）多边形
  data/districts.json   67 个市镇索引（p,n,zh,en,z,s,rep,lat,lon,codes）

口径：将站内按旧省切分的 Päijänne Tavastia 三块合并，Eastern Uusimaa 并入 Uusimaa，
得到与 GeoNames 18 个 admin1 一一对应的现代区；按四大地理分组着色。
用法：python3 scripts/build_fi_postal_map.py
"""
import collections
import os
import re

from postal_map_lib import ROOT, fetch_geonames, load_geojson, make_area, rep_code, write_out

OUT = os.path.join(ROOT, 'public', 'maps', 'fi-postal-codes', 'data')

# GeoNames admin1 code → (合并后区面名, 中文名, 四大地理分组)
REGION = {
    '01': ('Uusimaa', '新地区', '南部'),
    '02': ('Finland Proper', '西南芬兰区', '南部'),
    '04': ('Satakunta', '萨塔昆塔区', '南部'),
    '05': ('Tavastia Proper', '坎塔海梅区', '南部'),
    '06': ('Pirkanmaa', '皮尔坎马区', '南部'),
    '07': ('Päijänne Tavastia', '派亚海梅区', '南部'),
    '08': ('Kymenlaakso', '屈门拉克索区', '南部'),
    '09': ('South Karelia', '南卡累利阿区', '南部'),
    '10': ('Southern Savonia', '南萨沃区', '中部与东部'),
    '11': ('North Savonia', '北萨沃区', '中部与东部'),
    '12': ('North Karelia', '北卡累利阿区', '中部与东部'),
    '13': ('Central Finland', '中芬兰区', '中部与东部'),
    '14': ('Southern Ostrobothnia', '南奥斯特罗博特尼亚区', '西部'),
    '15': ('Ostrobothnia', '奥斯特罗博特尼亚区', '西部'),
    '16': ('Central Ostrobothnia', '中奥斯特罗博特尼亚区', '西部'),
    '17': ('Northern Ostrobothnia', '北奥斯特罗博特尼亚区', '西部'),
    '18': ('Kainuu', '凯努区', '中部与东部'),
    '19': ('Lapland', '拉普兰区', '北部'),
}

# 19 个边界面名 → 18 个合并后区面名
BOUNDARY_ALIAS = {'Eastern Uusimaa': 'Uusimaa'}

# 主要市镇中文名
MUNI_ZH = {
    'Helsinki': '赫尔辛基', 'Espoo': '埃斯波', 'Tampere': '坦佩雷', 'Vantaa': '万塔',
    'Turku': '图尔库', 'Oulu': '奥卢', 'Lahti': '拉赫蒂', 'Jyväskylä': '于韦斯屈莱',
    'Kuopio': '库奥皮奥', 'Joensuu': '约恩苏', 'Lappeenranta': '拉彭兰塔', 'Vaasa': '瓦萨',
    'Pori': '波里', 'Rovaniemi': '罗瓦涅米', 'Hämeenlinna': '海门林纳', 'Kotka': '科特卡',
    'Kouvola': '科沃拉', 'Mikkeli': '米凯利', 'Seinäjoki': '塞伊奈约基', 'Kemi': '凯米',
    'Porvoo': '波尔沃', 'Salo': '萨洛', 'Rauma': '劳马', 'Kokkola': '科科拉',
    'Kajaani': '卡亚尼', 'Riihimäki': '里希迈基', 'Hyvinkää': '许温凯', 'Lohja': '洛赫亚',
}


def merge_geometries(geoms):
    polys = []
    for g in geoms:
        if g['type'] == 'Polygon':
            polys.append(g['coordinates'])
        elif g['type'] == 'MultiPolygon':
            polys.extend(g['coordinates'])
    return {'type': 'MultiPolygon', 'coordinates': polys}


def main():
    rows = fetch_geonames('FI')
    dist_geo = load_geojson('fin-regions/data/districts.geojson')
    assert len(dist_geo) == 21, '区面数异常'

    # 合并同名区面（Päijänne Tavastia 三块）与 Eastern Uusimaa → 18 个区面
    geoms = collections.defaultdict(list)
    for f in dist_geo:
        key = BOUNDARY_ALIAS.get(f['properties']['name2'], f['properties']['name2'])
        geoms[key].append(f['geometry'])
    assert set(geoms) == {v[0] for v in REGION.values()}, '区面与代码表不一致'

    zip_votes = collections.defaultdict(collections.Counter)
    muni_name = {}
    xy_all = {}
    for r in rows:
        z = r[1]
        if not re.fullmatch(r'\d{5}', z) or r[4] not in REGION or not r[6]:
            continue
        zip_votes[z][(r[4], r[6])] += 1
        muni_name[r[6]] = r[5]
        if r[9] and r[10]:
            xy_all.setdefault(z, (float(r[9]), float(r[10])))

    zip_owner = {z: votes.most_common(1)[0][0] for z, votes in zip_votes.items()}
    cross = sum(1 for votes in zip_votes.values() if len({k[0] for k in votes}) > 1)
    assert cross == 0, f'意外出现跨区邮编：{cross}'

    by_reg = collections.defaultdict(lambda: {'codes': set(), 'xy': {}, 'munis': set()})
    by_muni = collections.defaultdict(lambda: {'codes': set(), 'xy': {}, 'lat': 0.0, 'lon': 0.0})
    for z, (reg, muni) in zip_owner.items():
        by_reg[reg]['codes'].add(z)
        by_reg[reg]['munis'].add(muni)
        by_muni[(reg, muni)]['codes'].add(z)
        if z in xy_all:
            by_reg[reg]['xy'][z] = xy_all[z]
            by_muni[(reg, muni)]['xy'][z] = xy_all[z]

    features = []
    for code, (bname, zh, group) in sorted(REGION.items()):
        agg = by_reg[code]
        geom = merge_geometries(geoms[bname])
        area = make_area(code, zh, bname, group, '', agg['codes'], agg['xy'], geom)
        area['properties']['places'] = len(agg['munis'])
        area['properties']['areas'] = len(area['properties']['seg2'])
        features.append(area)
    assert all(f['properties']['n'] > 0 for f in features), '存在空区'

    districts = []
    for (reg, muni), d in sorted(by_muni.items()):
        pts = list(d['xy'].values())
        cy = sum(p[0] for p in pts) / len(pts) if pts else 0.0
        cx = sum(p[1] for p in pts) / len(pts) if pts else 0.0
        name = muni_name.get(muni, '')
        codes = sorted(d['codes'])
        districts.append({
            'p': reg, 'n': name, 'zh': MUNI_ZH.get(name, ''), 'en': name,
            'z': len(codes), 's': len({c[:2] for c in codes}),
            'rep': rep_code(d['xy'], cx, cy) or codes[0],
            'lat': round(cy, 4), 'lon': round(cx, 4),
            'codes': ','.join(codes),
        })

    write_out(OUT, features, districts, f'GeoNames FI / {len(rows)} 条记录 / 0 跨区邮编')


if __name__ == '__main__':
    main()
