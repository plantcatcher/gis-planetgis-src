"""生成法国邮政编码互动地图数据（public/maps/fr-postal-codes/data/）。

数据源：
  - GeoNames FR.zip（CC BY 4.0，download.geonames.org/export/zip/FR.zip）：
    5 位邮编 + 大区（admin1）+ 省编号（admin2 code，如 75 / 2A / 2B）+ 代表点坐标
  - 站内 fra-regions/data/provinces.geojson（13 大区 WGS84 边界，含中文名与首府）
  - 站内 fra-regions/data/districts.geojson（96 省 WGS84 边界，用于省质心与中文省名映射）

产物：
  data/areas.geojson    13 个大区（属性含 code,nameZh,nameEn,nameLocal,group,capital,n,places,areas,seg2,center,zips）
  data/districts.json   96 个省索引（p,n,zh,en,z,s,rep,lat,lon,codes）

口径：法国 5 位邮编前两位即省号（科西嘉为 2A/2B），按 GeoNames 的省编号归省、按大区归大区；
23 个跨省邮编按其在各省的名录条数多数归属；CEDEX 企业专用后缀码不计为独立邮编。
用法：python3 scripts/build_fr_postal_map.py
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
OUT = os.path.join(ROOT, 'public', 'maps', 'fr-postal-codes', 'data')
SRC = 'https://download.geonames.org/export/zip/FR.zip'
REGIONS = os.path.join(ROOT, 'public', 'maps', 'fra-regions', 'data', 'provinces.geojson')
DEPTS = os.path.join(ROOT, 'public', 'maps', 'fra-regions', 'data', 'districts.geojson')

# 省编号 → 中文省名（96 省 + 2A/2B）
DEPT_ZH = {
    '01': '安省', '02': '埃纳省', '03': '阿列省', '04': '上普罗旺斯阿尔卑斯省',
    '05': '上阿尔卑斯省', '06': '滨海阿尔卑斯省', '07': '阿尔代什省', '08': '阿登省',
    '09': '阿列日省', '10': '奥布省', '11': '奥德省', '12': '阿韦龙省',
    '13': '罗讷河口省', '14': '卡尔瓦多斯省', '15': '康塔尔省', '16': '夏朗德省',
    '17': '滨海夏朗德省', '18': '谢尔省', '19': '科雷兹省', '21': '科多尔省',
    '22': '阿摩尔滨海省', '23': '克勒兹省', '24': '多尔多涅省', '25': '杜省',
    '26': '德龙省', '27': '厄尔省', '28': '厄尔-卢瓦省', '29': '菲尼斯泰尔省',
    '2A': '南科西嘉省', '2B': '上科西嘉省', '30': '加尔省', '31': '上加龙省',
    '32': '热尔省', '33': '吉伦特省', '34': '埃罗省', '35': '伊勒-维莱讷省',
    '36': '安德尔省', '37': '安德尔-卢瓦省', '38': '伊泽尔省', '39': '汝拉省',
    '40': '朗德省', '41': '卢瓦-谢尔省', '42': '卢瓦尔省', '43': '上卢瓦尔省',
    '44': '大西洋卢瓦尔省', '45': '卢瓦雷省', '46': '洛特省', '47': '洛特-加龙省',
    '48': '洛泽尔省', '49': '曼恩-卢瓦尔省', '50': '芒什省', '51': '马恩省',
    '52': '上马恩省', '53': '马耶讷省', '54': '默尔特-摩泽尔省', '55': '默兹省',
    '56': '莫尔比昂省', '57': '摩泽尔省', '58': '涅夫勒省', '59': '北部省',
    '60': '瓦兹省', '61': '奥恩省', '62': '加来海峡省', '63': '多姆山省',
    '64': '大西洋比利牛斯省', '65': '上比利牛斯省', '66': '东比利牛斯省',
    '67': '下莱茵省', '68': '上莱茵省', '69': '罗讷省', '70': '上索恩省',
    '71': '索恩-卢瓦尔省', '72': '萨尔特省', '73': '萨瓦省', '74': '上萨瓦省',
    '75': '巴黎', '76': '滨海塞纳省', '77': '塞纳-马恩省', '78': '伊夫林省',
    '79': '德塞夫勒省', '80': '索姆省', '81': '塔恩省', '82': '塔恩-加龙省',
    '83': '瓦尔省', '84': '沃克吕兹省', '85': '旺代省', '86': '维埃纳省',
    '87': '上维埃纳省', '88': '孚日省', '89': '约讷省', '90': '贝尔福地区省',
    '91': '埃松省', '92': '上塞纳省', '93': '塞纳-圣但尼省', '94': '马恩河谷省',
    '95': '瓦兹河谷省',
}

# 大区中文名 → (展示分组, GeoNames 大区代码)
REGION_META = {
    '法兰西岛大区': ('首都与北部', '11'),
    '上法兰西大区': ('首都与北部', '32'),
    '诺曼底大区': ('首都与北部', '28'),
    '大东部大区': ('东部与阿尔卑斯', '44'),
    '勃艮第-弗朗什-孔泰大区': ('东部与阿尔卑斯', '27'),
    '奥弗涅-罗讷-阿尔卑斯大区': ('东部与阿尔卑斯', '84'),
    '布列塔尼大区': ('西部与西南', '53'),
    '卢瓦尔河地区大区': ('西部与西南', '52'),
    '中央-卢瓦尔河谷大区': ('西部与西南', '24'),
    '新阿基坦大区': ('西部与西南', '75'),
    '奥克西塔尼大区': ('西部与西南', '76'),
    '普罗旺斯-阿尔卑斯-蓝色海岸大区': ('地中海与科西嘉', '93'),
    '科西嘉大区': ('地中海与科西嘉', '94'),
}

# GeoNames 法文大区名 → 中文大区名
FR_REGION_ZH = {
    'Île-de-France': '法兰西岛大区',
    'Hauts-de-France': '上法兰西大区',
    'Normandie': '诺曼底大区',
    'Grand Est': '大东部大区',
    'Bourgogne-Franche-Comté': '勃艮第-弗朗什-孔泰大区',
    'Auvergne-Rhône-Alpes': '奥弗涅-罗讷-阿尔卑斯大区',
    'Bretagne': '布列塔尼大区',
    'Pays de la Loire': '卢瓦尔河地区大区',
    'Centre-Val de Loire': '中央-卢瓦尔河谷大区',
    'Nouvelle-Aquitaine': '新阿基坦大区',
    'Occitanie': '奥克西塔尼大区',
    "Provence-Alpes-Côte d'Azur": '普罗旺斯-阿尔卑斯-蓝色海岸大区',
    'Corse': '科西嘉大区',
}


def centroid(geom):
    """取面积最大环的顶点均值作为质心（小比例尺代表点足够）。"""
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
    zip_path = fetch(SRC, 'FR.zip')
    with zipfile.ZipFile(zip_path) as z:
        rows = list(csv.reader(io.StringIO(z.read('FR.txt').decode('utf-8')), delimiter='\t'))

    # 省编号 → 省法文名（来自 GADM 96 省面）与省质心
    dept_geo = json.load(open(DEPTS, encoding='utf-8'))['features']
    dept_by_name = {}
    for f in dept_geo:
        p = f['properties']
        dept_by_name[p['name2']] = centroid(f['geometry'])

    # 邮编 → 省编号、坐标；跨省邮编取名录条数多数
    code_dept = collections.defaultdict(collections.Counter)
    code_xy = {}
    dept_rows = collections.defaultdict(lambda: {'codes': set(), 'xy': {}})
    for r in rows:
        code, dno = r[1], r[6]
        if not re.fullmatch(r'\d{5}', code) or dno not in DEPT_ZH:
            continue
        code_dept[code][dno] += 1
        if r[9] and r[10]:
            code_xy.setdefault(code, (float(r[9]), float(r[10])))
        dept_rows[dno]['codes'].add(code)
        if code in code_xy:
            dept_rows[dno]['xy'][code] = code_xy[code]

    code2dept = {c: cnt.most_common(1)[0][0] for c, cnt in code_dept.items()}
    n_cross = sum(1 for c, cnt in code_dept.items() if len(cnt) > 1)

    # 各邮编归属省与大区
    dept2reg = {}
    for r in rows:
        dno, fr_reg = r[6], r[3]
        if dno in DEPT_ZH and fr_reg in FR_REGION_ZH:
            dept2reg[dno] = FR_REGION_ZH[fr_reg]
    assert len(dept2reg) == 96, f'省→大区映射不全：{len(dept2reg)}'

    by_reg = collections.defaultdict(lambda: {'codes': set(), 'depts': set(), 'xy': {}})
    for code, dno in code2dept.items():
        reg = dept2reg[dno]
        by_reg[reg]['codes'].add(code)
        by_reg[reg]['depts'].add(dno)
        if code in code_xy:
            by_reg[reg]['xy'][code] = code_xy[code]

    def rep_code(xy, cx, cy):
        if not xy:
            return ''
        return min(xy, key=lambda z: ((xy[z][0] - cy) ** 2 + (xy[z][1] - cx) ** 2, z))

    # 大区面
    reg_geo = json.load(open(REGIONS, encoding='utf-8'))['features']
    features = []
    for f in reg_geo:
        p = f['properties']
        zh = p['name']
        assert zh in REGION_META, f'大区未配置：{zh}'
        group, rcode = REGION_META[zh]
        agg = by_reg[zh]
        cx, cy = centroid(f['geometry'])
        seg2 = collections.Counter(code2dept[c] for c in agg['codes'])
        out = {
            'code': rcode, 'nameZh': zh, 'nameEn': p['nameEn'], 'nameLocal': p['nameEn'],
            'group': group, 'capital': p.get('capital', ''),
            'n': len(agg['codes']), 'places': len(agg['depts']), 'areas': len(seg2),
            'seg2': dict(sorted(seg2.items())),
            'center': rep_code(agg['xy'], cx, cy),
            'zips': ','.join(sorted(agg['codes'])),
        }
        features.append({'type': 'Feature', 'properties': out, 'geometry': f['geometry']})
    features.sort(key=lambda f: int(f['properties']['code']))

    # 96 省索引
    fr_by_num = {}
    for r in rows:
        if r[6] in DEPT_ZH and r[5]:
            fr_by_num[r[6]] = r[5]
    reg_zh2code = {zh: meta[1] for zh, meta in REGION_META.items()}
    districts = []
    for dno, zh in sorted(DEPT_ZH.items(), key=lambda kv: (0, int(kv[0])) if kv[0].isdigit() else (1, kv[0])):
        fr = fr_by_num.get(dno, '')
        cx, cy = dept_by_name.get(fr, (0.0, 0.0))
        d = dept_rows[dno]
        districts.append({
            'p': reg_zh2code[dept2reg[dno]], 'n': fr, 'zh': zh, 'en': fr,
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
    print(f'OK: {len(features)} 大区 / {len(districts)} 省 / {len(code2dept)} 唯一邮编 / {len(rows)} 条记录 / {n_cross} 跨省邮编')
    print('sizes:', {n: os.path.getsize(os.path.join(OUT, n)) for n in ('areas.geojson', 'districts.json')})


if __name__ == '__main__':
    main()
