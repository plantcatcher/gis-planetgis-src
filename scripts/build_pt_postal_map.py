"""生成葡萄牙邮政编码互动地图数据（public/maps/pt-postal-codes/data/）。

数据源：
  - GeoNames PT.zip（CC BY 4.0）：206,942 条记录 / 197,772 个 7 位 Código postal
    （NNNN-NNN 格式，精确到街道/门牌）/ 20 区 / 308 市镇，100% 带坐标
  - 站内 prt-regions/data/provinces.geojson（20 区 WGS84 边界）
  - 站内 prt-regions/data/districts.geojson（308 市镇，用于名称核对）

产物：
  data/areas.geojson    20 个区多边形
  data/districts.json   308 个市镇索引（p,n,zh,en,z,s,rep,lat,lon,codes）

口径：邮编前两位号段对应大致邮区，0 个邮编跨区；按四大地理分组（北部 / 中部 /
南部与里斯本 / 岛屿）着色。二级索引按市镇（concelho，GeoNames admin2 code）聚合。
用法：python3 scripts/build_pt_postal_map.py
"""
import collections
import os
import re

from postal_map_lib import ROOT, fetch_geonames, load_geojson, make_area, rep_code, write_out

OUT = os.path.join(ROOT, 'public', 'maps', 'pt-postal-codes', 'data')

# GeoNames 区英文名 → 地理分组
GROUP = {
    'Aveiro': '中部', 'Azores': '岛屿', 'Beja': '南部与里斯本', 'Braga': '北部',
    'Bragança': '北部', 'Castelo Branco': '中部', 'Coimbra': '中部', 'Évora': '南部与里斯本',
    'Faro': '南部与里斯本', 'Guarda': '中部', 'Leiria': '中部', 'Lisboa': '南部与里斯本',
    'Madeira': '岛屿', 'Portalegre': '南部与里斯本', 'Porto': '北部', 'Santarém': '中部',
    'Setúbal': '南部与里斯本', 'Viana do Castelo': '北部', 'Vila Real': '北部', 'Viseu': '中部',
}

# 主要市镇中文名（其余保留葡文名）
MUNI_ZH = {
    'Lisboa': '里斯本', 'Porto': '波尔图', 'Sintra': '辛特拉', 'Cascais': '卡斯凯什',
    'Amadora': '阿马多拉', 'Oeiras': '奥埃拉什', 'Loures': '卢雷斯', 'Almada': '阿尔马达',
    'Odivelas': '奥迪韦拉什', 'Mafra': '马夫拉', 'Coimbra': '科英布拉', 'Braga': '布拉加',
    'Faro': '法鲁', 'Aveiro': '阿威罗', 'Setúbal': '塞图巴尔', 'Leiria': '莱里亚',
    'Funchal': '丰沙尔', 'Ponta Delgada': '蓬塔德尔加达', 'Vila Nova de Gaia': '加亚新城',
    'Matosinhos': '马托西纽什', 'Gondomar': '贡多马尔', 'Viseu': '维塞乌',
    'Guimarães': '吉马良斯', 'Évora': '埃武拉',
    'Albufeira': '阿尔布费拉', 'Portimão': '波尔蒂芒', 'Lagos': '拉古什',
    'Caldas da Rainha': '卡尔达斯达赖尼亚', 'Figueira da Foz': '菲盖拉达福什',
    'Praia da Vitória': '普拉亚达维多利亚', 'Vila da Praia da Vitória': '普拉亚达维多利亚',
    'Covilhã': '科维良', 'Bragança': '布拉干萨', 'Santarém': '圣塔伦',
}

def main():
    rows = fetch_geonames('PT')
    prov_geo = load_geojson('prt-regions/data/provinces.geojson')
    muni_geo = load_geojson('prt-regions/data/districts.geojson')
    en2code = {r[3]: r[4] for r in rows if r[3] in GROUP}
    assert set(en2code) == set(GROUP), '区名与分组表不一致'
    assert {f['properties']['nameEn'] for f in prov_geo} == set(GROUP), '区边界与分组表不一致'
    assert len(muni_geo) == 308, '市镇边界数异常'

    zip_votes = collections.defaultdict(collections.Counter)
    muni_name = {}
    xy_all = {}
    for r in rows:
        z = r[1]
        if not re.fullmatch(r'\d{4}-\d{3}', z) or r[3] not in GROUP or not r[6]:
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
    for f in prov_geo:
        p = f['properties']
        code = en2code[p['nameEn']]
        agg = by_reg[code]
        area = make_area(code, p['name'], p['nameEn'], GROUP[p['nameEn']], p.get('capital', ''),
                         agg['codes'], agg['xy'], f['geometry'])
        area['properties']['places'] = len(agg['munis'])
        area['properties']['areas'] = len(area['properties']['seg2'])
        features.append(area)
    features.sort(key=lambda f: f['properties']['code'])
    assert all(f['properties']['n'] > 0 for f in features), '存在空区'

    # 308 市镇索引（主要城市配中文名，其余保留葡文名）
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

    write_out(OUT, features, districts, f'GeoNames PT / {len(rows)} 条记录 / 0 跨区邮编')
    assert len(districts) == 308, f'市镇数异常：{len(districts)}'


if __name__ == '__main__':
    main()
