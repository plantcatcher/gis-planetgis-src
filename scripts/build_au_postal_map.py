"""生成澳大利亚邮政编码互动地图数据（public/maps/au-postcodes/data/）。

数据源：
  - Australian Postcodes（MIT 社区整理，2026-05-27 快照，基于澳大利亚邮政与 ABS 公开资料）：
    Postcode,Suburb,State,Lat,Lon,Category（16,511 条；其中 16,237 条 Delivery Area）
    https://github.com/schappim/australian-postcodes
  - 站内 au-regions/data/states.geojson（8 州与领地 WGS84 GADM 4.1 边界，含中文名与首府）

产物：
  data/areas.geojson    8 个州与领地
  data/districts.json   约 1.5 万个郊区（Suburb / Locality）索引

口径：只取 Delivery Area（剔除 PO Box 专用邮编与境外领地）；4 位邮编保留前导 0，
按郊区所属州聚合；少数跨州邮编按各州名录分别计入。代表邮编取最靠近州几何中心的邮编。
用法：python3 scripts/build_au_postal_map.py
"""
import base64
import collections
import csv
import io
import json
import os
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('REF_CACHE', '/tmp/geodata')
OUT = os.path.join(ROOT, 'public', 'maps', 'au-postcodes', 'data')
API = 'https://api.github.com/repos/schappim/australian-postcodes/contents/australian-postcodes.csv?ref=master'
STATES = os.path.join(ROOT, 'public', 'maps', 'au-regions', 'data', 'states.geojson')

# 州/领地缩写 → 四大地理分组
GROUP = {
    'NSW': '东部沿海', 'ACT': '东部沿海', 'QLD': '东部沿海',
    'VIC': '南部与塔斯马尼亚', 'SA': '南部与塔斯马尼亚', 'TAS': '南部与塔斯马尼亚',
    'WA': '西部', 'NT': '北部与内陆',
}

# 主要城市郊区中文对照（其余保留英文原名）
SUBURB_ZH = {
    'SYDNEY': '悉尼', 'PARRAMATTA': '帕拉马塔', 'BONDI': '邦迪', 'BONDI BEACH': '邦迪海滩',
    'CHATSWOOD': '车士活', 'HURSTVILLE': '好市围', 'CAMPBELLTOWN': '坎贝尔敦',
    'MELBOURNE': '墨尔本', 'SOUTH YARRA': '南亚拉', 'RICHMOND': '里士满', 'CARLTON': '卡尔顿',
    'BRISBANE': '布里斯班', 'SOUTH BRISBANE': '南布里斯班', 'GOLD COAST': '黄金海岸',
    'PERTH': '珀斯', 'FREMANTLE': '弗里曼特尔', 'SCARBOROUGH': '斯卡伯勒',
    'ADELAIDE': '阿德莱德', 'GLENELG': '格伦埃尔格', 'HOBART': '霍巴特', 'LAUNCESTON': '朗塞斯顿',
    'DARWIN': '达尔文', 'CANBERRA': '堪培拉', 'CIVIC': '堪培拉市中心', 'ACTON': '阿克顿',
    'CANBERRA CENTRE': '堪培拉中心', 'WOLLONGONG': '卧龙岗', 'NEWCASTLE': '纽卡斯尔',
    'CAIRNS': '凯恩斯', 'TOOWOOMBA': '图文巴', 'BALLARAT': '巴拉瑞特', 'GEELONG': '吉朗',
    'GEELONG': '吉朗', 'ALICE SPRINGS': '爱丽丝泉', 'MANDURAH': '曼杜拉',
    'SUNSHINE COAST': '阳光海岸', 'BYRON BAY': '拜伦湾',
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
        item = json.load(urllib.request.urlopen(req, timeout=60))
        blob = json.load(urllib.request.urlopen(item['git_url'], timeout=120))
        with open(path, 'wb') as f:
            f.write(base64.b64decode(blob['content']))
    return path


def main():
    path = fetch(API, 'AU_comm.csv')
    rows = list(csv.DictReader(io.StringIO(open(path, encoding='utf-8-sig').read())))
    rows = [r for r in rows if r['Category'] == 'Delivery Area' and r['State'] in GROUP]
    assert len(rows) > 15000, '澳大利亚郊区数据异常'

    st_geo = json.load(open(STATES, encoding='utf-8'))['features']
    st_by_code = {f['properties']['iso'].split('-')[-1]: f for f in st_geo if not f['properties'].get('ext')}
    assert set(st_by_code) == set(GROUP), '州代码与边界不一致'

    # 州质心
    st_xy = {code: centroid(f['geometry']) for code, f in st_by_code.items()}
    # 邮编坐标均值（用于补齐缺失坐标的郊区）
    pcode_xy = collections.defaultdict(lambda: [0.0, 0.0, 0])
    by_state = collections.defaultdict(lambda: {'codes': set(), 'suburbs': set(), 'xy': {}})
    by_suburb = collections.defaultdict(lambda: {'codes': set(), 'pts': []})
    for r in rows:
        code, st, sub = r['Postcode'].strip(), r['State'].strip(), r['Suburb'].strip()
        if not (code.isdigit() and len(code) == 4 and sub):
            continue
        lat, lon = (float(r['Lat']), float(r['Lon'])) if r['Lat'] and r['Lon'] else (None, None)
        if lat is not None:
            p = pcode_xy[code]
            p[0] += lat
            p[1] += lon
            p[2] += 1
            by_state[st]['xy'][code] = (lat, lon)
        d = by_suburb[(st, sub)]
        d['codes'].add(code)
        if lat is not None:
            d['pts'].append((lat, lon))
        by_state[st]['codes'].add(code)
        by_state[st]['suburbs'].add(sub)

    def rep_code(xy, cx, cy):
        if not xy:
            return ''
        return min(xy, key=lambda z: ((xy[z][0] - cy) ** 2 + (xy[z][1] - cx) ** 2, z))

    features = []
    for st in sorted(GROUP):
        f = st_by_code[st]
        p = f['properties']
        agg = by_state[st]
        cx, cy = st_xy[st]
        seg2 = collections.Counter(z[:2] for z in agg['codes'])
        out = {
            'code': st, 'nameZh': p['zh'], 'nameEn': p['en'], 'nameLocal': p['en'],
            'group': GROUP[st], 'capital': p.get('capitalZh', ''),
            'n': len(agg['codes']), 'places': len(agg['suburbs']), 'areas': len(seg2),
            'seg2': dict(sorted(seg2.items())),
            'center': rep_code(agg['xy'], cx, cy),
            'zips': ','.join(sorted(agg['codes'])),
        }
        features.append({'type': 'Feature', 'properties': out, 'geometry': f['geometry']})

    districts = []
    for (st, sub), d in sorted(by_suburb.items()):
        if d['pts']:
            lat = sum(p[0] for p in d['pts']) / len(d['pts'])
            lon = sum(p[1] for p in d['pts']) / len(d['pts'])
        else:
            c0 = next(iter(d['codes']))
            if pcode_xy[c0][2]:
                lat, lon = pcode_xy[c0][0] / pcode_xy[c0][2], pcode_xy[c0][1] / pcode_xy[c0][2]
            else:
                lat, lon = st_xy[st][1], st_xy[st][0]
        codes = sorted(d['codes'])
        districts.append({
            'p': st, 'n': sub, 'zh': SUBURB_ZH.get(sub.upper(), ''), 'en': sub,
            'z': len(codes), 's': len({c[:2] for c in codes}),
            'rep': codes[0], 'lat': round(lat, 4), 'lon': round(lon, 4),
            'codes': ','.join(codes),
        })

    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, 'areas.geojson'), 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': features}, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(OUT, 'districts.json'), 'w', encoding='utf-8') as f:
        json.dump(districts, f, ensure_ascii=False, separators=(',', ':'))
    n_codes = len({c for a in by_state.values() for c in a['codes']})
    print(f'OK: {len(features)} 州领地 / {n_codes} 唯一邮编 / {len(districts)} 郊区 / {len(rows)} 条记录')
    print('sizes:', {n: os.path.getsize(os.path.join(OUT, n)) for n in ('areas.geojson', 'districts.json')})


if __name__ == '__main__':
    main()
