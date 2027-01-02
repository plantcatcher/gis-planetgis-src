"""新增邮编互动地图构建脚本的公共工具（第二批：意/葡/墨/瑞/芬）。

统一 GeoNames 邮编包缓存读取、几何中心、代表邮编选取与产物写出，
使各国脚本只需维护行政区映射、中文名与地理分组。
"""
import csv
import io
import json
import os
import urllib.request
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('REF_CACHE', '/tmp/geodata')
EVAL_CACHE = os.path.join(CACHE, 'postal_eval')


def fetch_geonames(iso):
    """优先使用 /tmp/geodata/postal_eval/<ISO>.zip 缓存，否则下载 GeoNames 官方包。"""
    for folder in (CACHE, EVAL_CACHE):
        path = os.path.join(folder, iso + '.zip')
        if os.path.exists(path):
            break
    else:
        os.makedirs(CACHE, exist_ok=True)
        path = os.path.join(CACHE, iso + '.zip')
        url = f'https://download.geonames.org/export/zip/{iso}.zip'
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=120) as r, open(path, 'wb') as f:
            f.write(r.read())
    with zipfile.ZipFile(path) as z:
        return list(csv.reader(io.StringIO(z.read(iso + '.txt').decode('utf-8')), delimiter='\t'))


def load_geojson(rel):
    return json.load(open(os.path.join(ROOT, 'public', 'maps', rel), encoding='utf-8'))['features']


def centroid(geom):
    """取最大环的平均坐标作为近似几何中心（用于代表邮编与详情卡定位）。"""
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


def rep_code(xy, cx, cy):
    """选取最靠近几何中心的邮编作为代表邮编。"""
    if not xy:
        return ''
    return min(xy, key=lambda z: ((xy[z][0] - cy) ** 2 + (xy[z][1] - cx) ** 2, z))


def make_area(code, name_zh, name_en, group, capital, codes, xy, geom, seg_len=2):
    cx, cy = centroid(geom)
    zips = sorted(codes)
    seg2 = {}
    for z in zips:
        k = z.replace('-', '')[:seg_len]
        seg2[k] = seg2.get(k, 0) + 1
    return {
        'type': 'Feature',
        'properties': {
            'code': code, 'nameZh': name_zh, 'nameEn': name_en, 'nameLocal': name_en,
            'group': group, 'capital': capital,
            'n': len(zips), 'places': 0, 'areas': len(seg2),
            'seg2': dict(sorted(seg2.items())),
            'center': rep_code(xy, cx, cy),
            'zips': ','.join(zips),
        },
        'geometry': geom,
    }


def write_out(out, features, districts, label):
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, 'areas.geojson'), 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': features}, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(out, 'districts.json'), 'w', encoding='utf-8') as f:
        json.dump(districts, f, ensure_ascii=False, separators=(',', ':'))
    uniq = len({z for f in features for z in f['properties']['zips'].split(',')})
    print(f'OK: {label} / {len(features)} 单元 / {len(districts)} 二级地名 / {uniq} 唯一邮编')
    print('sizes:', {n: os.path.getsize(os.path.join(out, n)) for n in ('areas.geojson', 'districts.json')})
