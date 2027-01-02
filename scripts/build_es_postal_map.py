"""生成西班牙邮政编码互动地图数据（public/maps/es-postal-codes/data/）。

数据源：
  - GeoNames ES.zip（CC BY 4.0，download.geonames.org/export/zip/ES.zip）：
    5 位邮编 + 自治区 + 省二字母代码 + 代表点坐标
  - 站内 esp-regions/data/communities.geojson（17 自治区 + 休达与梅利利亚，WGS84 边界）
  - 站内 esp-regions/data/provinces.geojson（52 省 WGS84 边界，含所属自治区中文名）

产物：
  data/areas.geojson    18 个自治区级单元（含休达与梅利利亚合并单元）
  data/districts.json   52 个省索引（p,n,zh,en,z,s,rep,lat,lon,codes）

口径：西班牙 5 位邮编前两位即 INE 省代码（01–52），按 GeoNames 中该号段的多数省归属；
按省面所属自治区聚合到自治区；休达与梅利利亚两个自治市在边界图中合并为一个单元。
用法：python3 scripts/build_es_postal_map.py
"""
import collections
import csv
import io
import json
import os
import re
import urllib.request
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('REF_CACHE', '/tmp/geodata')
OUT = os.path.join(ROOT, 'public', 'maps', 'es-postal-codes', 'data')
SRC = 'https://download.geonames.org/export/zip/ES.zip'
COMMUNITIES = os.path.join(ROOT, 'public', 'maps', 'esp-regions', 'data', 'communities.geojson')
PROVINCES = os.path.join(ROOT, 'public', 'maps', 'esp-regions', 'data', 'provinces.geojson')

# 省西文名 → 中文名（52 省）
PROV_ZH = {
    'Almería': '阿尔梅里亚省', 'Cádiz': '加的斯省', 'Córdoba': '科尔多瓦省', 'Granada': '格拉纳达省',
    'Huelva': '韦尔瓦省', 'Jaén': '哈恩省', 'Málaga': '马拉加省', 'Sevilla': '塞维利亚省',
    'Huesca': '韦斯卡省', 'Teruel': '特鲁埃尔省', 'Zaragoza': '萨拉戈萨省', 'Cantabria': '坎塔布里亚省',
    'Albacete': '阿尔瓦塞特省', 'Ciudad Real': '雷阿尔城省', 'Cuenca': '昆卡省', 'Guadalajara': '瓜达拉哈拉省',
    'Toledo': '托莱多省', 'Ávila': '阿维拉省', 'Burgos': '布尔戈斯省', 'León': '莱昂省',
    'Palencia': '帕伦西亚省', 'Salamanca': '萨拉曼卡省', 'Segovia': '塞哥维亚省', 'Soria': '索里亚省',
    'Valladolid': '巴利亚多利德省', 'Zamora': '萨莫拉省', 'Barcelona': '巴塞罗那省', 'Girona': '赫罗纳省',
    'Lleida': '莱里达省', 'Tarragona': '塔拉戈纳省', 'Ceuta': '休达', 'Melilla': '梅利利亚',
    'Madrid': '马德里省', 'Navarra': '纳瓦拉省', 'Alicante': '阿利坎特省', 'Castellón': '卡斯特利翁省',
    'Valencia': '瓦伦西亚省', 'Badajoz': '巴达霍斯省', 'Cáceres': '卡塞雷斯省', 'A Coruña': '拉科鲁尼亚省',
    'Lugo': '卢戈省', 'Ourense': '奥伦塞省', 'Pontevedra': '蓬特韦德拉省', 'Baleares': '巴利阿里群岛省',
    'Las Palmas': '拉斯帕尔马斯省', 'Santa Cruz de Tenerife': '圣克鲁斯-德特内里费省', 'La Rioja': '拉里奥哈省',
    'Álava': '阿拉瓦省', 'Guipúzcoa': '吉普斯夸省', 'Vizcaya': '比斯开省', 'Asturias': '阿斯图里亚斯省',
    'Murcia': '穆尔西亚省',
}

# 自治区中文名 → (代码, 地理分组)
COMM_META = {
    '安达卢西亚': ('AN', '南部与岛屿'),
    '阿拉贡': ('AR', '中部高原'),
    '阿斯图里亚斯': ('AS', '北部与西北'),
    '坎塔布里亚': ('CB', '北部与西北'),
    '卡斯蒂利亚-拉曼恰': ('CM', '中部高原'),
    '卡斯蒂利亚-莱昂': ('CL', '中部高原'),
    '加泰罗尼亚': ('CT', '东部与地中海'),
    '休达与梅利利亚': ('CEML', '南部与岛屿'),
    '马德里自治区': ('MD', '中部高原'),
    '纳瓦拉': ('NC', '北部与西北'),
    '巴伦西亚自治区': ('VC', '东部与地中海'),
    '埃斯特雷马杜拉': ('EX', '中部高原'),
    '加利西亚': ('GA', '北部与西北'),
    '巴利阿里群岛': ('IB', '东部与地中海'),
    '加那利群岛': ('CN', '南部与岛屿'),
    '拉里奥哈': ('RI', '北部与西北'),
    '巴斯克自治区': ('PV', '北部与西北'),
    '穆尔西亚': ('MC', '东部与地中海'),
}


def centroid(geom):
    rings = []
    if geom['type'] == 'Polygon':
        rings = geom['coordinates']
    elif geom['type'] == 'MultiPolygon':
        for poly in geom['coordinates']:
            rings.extend(poly)
    best, area = None, -1
    for ring in rings:
        xs = [p[0] for p in ring]
        ys = [p[1] for p in ring]
        a = (max(xs) - min(xs)) * (max(ys) - min(ys))
        if a > area:
            area, best = a, ring
    if not best:
        return (0.0, 0.0)
    return (sum(p[0] for p in best) / len(best), sum(p[1] for p in best) / len(best))


def fetch(url, name):
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, name)
    if not os.path.exists(path):
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=60) as r, open(path, 'wb') as f:
            f.write(r.read())
    return path


def main():
    zip_path = fetch(SRC, 'ES.zip')
    with zipfile.ZipFile(zip_path) as z:
        rows = list(csv.reader(io.StringIO(z.read('ES.txt').decode('utf-8')), delimiter='\t'))

    prov_geo = json.load(open(PROVINCES, encoding='utf-8'))['features']
    prov_by_name = {f['properties']['name2']: f['properties'] for f in prov_geo}
    prov_xy = {f['properties']['name2']: centroid(f['geometry']) for f in prov_geo}
    assert set(prov_by_name) == set(PROV_ZH), '省名表与边界不一致'

    # 邮编前两位（INE 省码）→ 省二字母代码（GeoNames admin3 code）
    p2 = collections.defaultdict(collections.Counter)
    abbr2name = {}
    for r in rows:
        if re.fullmatch(r'\d{5}', r[1]) and r[6]:
            p2[r[1][:2]][r[6]] += 1
            abbr2name[r[6]] = r[5]
    assert len(p2) == 52, f'INE 省码数异常：{len(p2)}'
    ine2prov = {k: abbr2name[v.most_common(1)[0][0]] for k, v in p2.items()}
    assert set(ine2prov.values()) == set(PROV_ZH), '省份覆盖不全'
    n_cross = sum(1 for v in p2.values() if len(v) > 1)

    code_xy, code_prov = {}, {}
    by_prov = collections.defaultdict(lambda: {'codes': set(), 'xy': {}})
    for r in rows:
        code = r[1]
        if not re.fullmatch(r'\d{5}', code) or code[:2] not in ine2prov:
            continue
        prov = ine2prov[code[:2]]
        if r[9] and r[10]:
            code_xy.setdefault(code, (float(r[9]), float(r[10])))
        by_prov[prov]['codes'].add(code)
        if code in code_xy:
            by_prov[prov]['xy'][code] = code_xy[code]
        code_prov.setdefault(code, prov)

    def rep_code(xy, cx, cy):
        if not xy:
            return ''
        return min(xy, key=lambda z: ((xy[z][0] - cy) ** 2 + (xy[z][1] - cx) ** 2, z))

    # 自治区聚合
    by_comm = collections.defaultdict(lambda: {'codes': set(), 'provs': set(), 'xy': {}})
    for prov, d in by_prov.items():
        comm = prov_by_name[prov]['provZh']
        assert comm in COMM_META, f'自治区未配置：{comm}'
        by_comm[comm]['codes'].update(d['codes'])
        by_comm[comm]['provs'].add(prov)
        for z, xy in d['xy'].items():
            by_comm[comm]['xy'][z] = xy

    comm_geo = json.load(open(COMMUNITIES, encoding='utf-8'))['features']
    features = []
    for f in comm_geo:
        p = f['properties']
        zh = p['name']
        assert zh in COMM_META, f'边界自治区未配置：{zh}'
        ccode, group = COMM_META[zh]
        agg = by_comm[zh]
        cx, cy = centroid(f['geometry'])
        seg2 = collections.Counter(z[:2] for z in agg['codes'])
        out = {
            'code': ccode, 'nameZh': zh, 'nameEn': p['nameEn'], 'nameLocal': p['nameEn'],
            'group': group, 'capital': p.get('capital', ''),
            'n': len(agg['codes']), 'places': len(agg['provs']), 'areas': len(seg2),
            'seg2': dict(sorted(seg2.items())),
            'center': rep_code(agg['xy'], cx, cy),
            'zips': ','.join(sorted(agg['codes'])),
        }
        features.append({'type': 'Feature', 'properties': out, 'geometry': f['geometry']})
    features.sort(key=lambda f: f['properties']['code'])

    # 52 省索引
    districts = []
    for prov in sorted(PROV_ZH, key=lambda x: next(k for k, v in ine2prov.items() if v == x)):
        d = by_prov[prov]
        comm = prov_by_name[prov]['provZh']
        cx, cy = prov_xy[prov]
        districts.append({
            'p': COMM_META[comm][0], 'n': prov, 'zh': PROV_ZH[prov], 'en': prov,
            'z': len(d['codes']), 's': 1,
            'rep': rep_code(d['xy'], cx, cy),
            'lat': round(cy, 4), 'lon': round(cx, 4),
            'codes': ','.join(sorted(d['codes'])),
        })

    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, 'areas.geojson'), 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': features}, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(OUT, 'districts.json'), 'w', encoding='utf-8') as f:
        json.dump(districts, f, ensure_ascii=False, separators=(',', ':'))
    print(f'OK: {len(features)} 自治区单元 / {len(districts)} 省 / {len(code_prov)} 唯一邮编 / {len(rows)} 条记录 / {n_cross} 跨省号段')
    print('sizes:', {n: os.path.getsize(os.path.join(OUT, n)) for n in ('areas.geojson', 'districts.json')})


if __name__ == '__main__':
    main()
