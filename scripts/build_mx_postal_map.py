"""生成墨西哥邮政编码互动地图数据（public/maps/mx-postal-codes/data/）。

数据源：
  - GeoNames MX.zip（CC BY 4.0）：144,655 条记录 / 32,448 个 5 位 código postal /
    32 州 / 2,318 个市镇（municipio），100% 带坐标
  - 站内 mex-regions/data/provinces.geojson（32 州 WGS84 边界）

产物：
  data/areas.geojson    32 个州多边形
  data/districts.json   约 2,318 个市镇索引（p,n,zh,en,z,s,rep,lat,lon,codes）

口径：邮编前两位按全州连续分配号段，96 个两位号段全部纯属一州、0 个跨州邮编，
但号段数字不等于 INE 州号（如墨西哥城占 01–16、INE 州号为 09）；
按四大地理分组（北部与西北 / 中部高原 / 南部 / 东南与尤卡坦）着色。
用法：python3 scripts/build_mx_postal_map.py
"""
import collections
import os
import re

from postal_map_lib import ROOT, fetch_geonames, load_geojson, make_area, rep_code, write_out

OUT = os.path.join(ROOT, 'public', 'maps', 'mx-postal-codes', 'data')

# 站内 GADM 州英文名 → 四大地理分组
GROUP = {
    'Baja California': '北部与西北', 'Baja California Sur': '北部与西北', 'Sonora': '北部与西北',
    'Chihuahua': '北部与西北', 'Coahuila': '北部与西北', 'Nuevo León': '北部与西北',
    'Tamaulipas': '北部与西北', 'Durango': '北部与西北', 'Zacatecas': '北部与西北',
    'Sinaloa': '北部与西北',
    'Aguascalientes': '中部高原', 'Colima': '中部高原', 'Guanajuato': '中部高原',
    'Jalisco': '中部高原', 'México': '中部高原', 'Michoacán': '中部高原',
    'Nayarit': '中部高原', 'Querétaro': '中部高原', 'San Luis Potosí': '中部高原',
    'Distrito Federal': '中部高原', 'Hidalgo': '中部高原', 'Puebla': '中部高原',
    'Tlaxcala': '中部高原', 'Veracruz': '中部高原', 'Morelos': '中部高原',
    'Chiapas': '南部', 'Guerrero': '南部', 'Oaxaca': '南部',
    'Campeche': '东南与尤卡坦', 'Quintana Roo': '东南与尤卡坦',
    'Tabasco': '东南与尤卡坦', 'Yucatán': '东南与尤卡坦',
}

# GeoNames admin1name → 站内 GADM 州英文名
NAME_ALIAS = {
    'Coahuila de Zaragoza': 'Coahuila',
    'Michoacán de Ocampo': 'Michoacán',
    'Veracruz de Ignacio de la Llave': 'Veracruz',
}

# 主要城市与市镇中文名
MUNI_ZH = {
    'Abasolo': '阿瓦索洛', 'Acapulco de Juárez': '阿卡普尔科', 'Aguascalientes': '阿瓜斯卡连特斯',
    'Cajeme': '卡赫梅', 'Cancún': '坎昆', 'Chihuahua': '奇瓦瓦', 'Ciudad Juárez': '华雷斯城',
    'Ciudad de México': '墨西哥城', 'Cuernavaca': '库埃纳瓦卡', 'Culiacán': '库利亚坎',
    'Durango': '杜兰戈', 'Ensenada': '恩塞纳达', 'Guadalajara': '瓜达拉哈拉',
    'Hermosillo': '埃莫西约', 'León': '莱昂',     'Mérida': '梅里达', 'Mexicali': '墨西卡利',
    'Monterrey': '蒙特雷', 'Morelia': '莫雷利亚', 'Oaxaca de Juárez': '瓦哈卡',
    'Puebla': '普埃布拉', 'Querétaro': '克雷塔罗', 'Saltillo': '萨尔蒂约',
    'San Luis Potosí': '圣路易斯波托西', 'Tapachula': '塔帕丘拉', 'Tijuana': '蒂华纳',
    'Toluca': '托卢卡', 'Torreón': '托雷翁', 'Veracruz': '韦拉克鲁斯', 'Villahermosa': '比利亚埃尔莫萨',
    'Zapopan': '萨波潘', 'Mazatlán': '马萨特兰', 'Reynosa': '雷诺萨', 'Matamoros': '马塔莫罗斯',
    'Irapuato': '伊拉普阿托', 'Celaya': '塞拉亚', 'Xalapa': '哈拉帕', 'Cuautitlán Izcalli': '库奥蒂特兰伊斯卡利',
}


def main():
    rows = fetch_geonames('MX')
    prov_geo = load_geojson('mex-regions/data/provinces.geojson')
    en2code = {r[3]: r[4] for r in rows}
    alias2code = {NAME_ALIAS.get(k, k): v for k, v in en2code.items()}
    assert {f['properties']['nameEn'] for f in prov_geo} <= set(alias2code), '存在未映射的州边界'
    assert set(alias2code) == set(GROUP), '州名与分组表不一致'
    assert len(set(alias2code.values())) == 32, '州代码数异常'

    valid_codes = set(alias2code.values())
    zip_votes = collections.defaultdict(collections.Counter)
    muni_name = {}
    xy_all = {}
    for r in rows:
        z = r[1]
        if not re.fullmatch(r'\d{5}', z) or r[4] not in valid_codes or not r[6]:
            continue
        zip_votes[z][(r[4], r[6])] += 1
        muni_name[r[6]] = r[5]
        if r[9] and r[10]:
            xy_all.setdefault(z, (float(r[9]), float(r[10])))

    zip_owner = {z: votes.most_common(1)[0][0] for z, votes in zip_votes.items()}
    cross = sum(1 for votes in zip_votes.values() if len({k[0] for k in votes}) > 1)
    assert cross == 0, f'意外出现跨州邮编：{cross}'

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
        code = alias2code[p['nameEn']]
        agg = by_reg[code]
        area = make_area(code, p['name'], p['nameEn'], GROUP[p['nameEn']], p.get('capital', ''),
                         agg['codes'], agg['xy'], f['geometry'])
        area['properties']['places'] = len(agg['munis'])
        area['properties']['areas'] = len(area['properties']['seg2'])
        features.append(area)
    features.sort(key=lambda f: f['properties']['code'])
    assert all(f['properties']['n'] > 0 for f in features), '存在空州'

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

    write_out(OUT, features, districts, f'GeoNames MX / {len(rows)} 条记录 / 0 跨州邮编')


if __name__ == '__main__':
    main()
