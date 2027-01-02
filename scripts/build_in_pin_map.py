"""生成印度邮政编码互动地图数据（public/maps/in-pin-codes/data/）。

数据源：
  - 印度邮政部 All India Pincode Directory（2026-07 镜像，GODL-India）：
    165,627 条邮局记录 / 19,586 个 6 位 PIN / 153,620 条带经纬度
    https://github.com/sathishkvn1/AllIndiaPincodeDirectory
  - 站内 ind-regions/data/provinces.geojson（35 个邦/中央直辖区 WGS84 合规边界）
  - 站内 ind-regions/data/districts.geojson（641 个县名与质心，用于县名中文对照）

产物：
  data/areas.geojson    34 个邦/中央直辖区单元（含合并的达德拉-纳加尔哈维利和达曼-第乌）
  data/districts.json   约 730 个县 / 邮区索引

合规口径：沿用站内 ind-regions 的中方主张界线处理——藏南地区（印方所谓「阿鲁纳恰尔邦」）
整体属于中国领土，不作为印度行政区呈现，对应 PIN 记录整体剔除；GADM 4.1 边界中拉达克
并入查谟和克什米尔单元。构建脚本与速查页使用同一口径。
用法：python3 scripts/build_in_pin_map.py
"""
import base64
import collections
import csv
import io
import json
import os
import re
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('REF_CACHE', '/tmp/geodata')
OUT = os.path.join(ROOT, 'public', 'maps', 'in-pin-codes', 'data')
API = ('https://api.github.com/repos/sathishkvn1/AllIndiaPincodeDirectory/contents/'
       'all-india-pincode-html-csv-Ver-2026.csv?ref=0da81faba9292eb12d9ebe5139fc758ab1ef760a')
PROVINCES = os.path.join(ROOT, 'public', 'maps', 'ind-regions', 'data', 'provinces.geojson')
DISTRICTS = os.path.join(ROOT, 'public', 'maps', 'ind-regions', 'data', 'districts.geojson')  # 仅供核对县名口径

# 官方英文名 → (单元代码, 中文名, 英文名, 地理分组)
STATE = {
    'ANDAMAN AND NICOBAR ISLANDS': ('AN', '安达曼-尼科巴群岛', 'Andaman and Nicobar Islands', '岛屿'),
    'ANDHRA PRADESH': ('AP', '安得拉邦', 'Andhra Pradesh', '南部'),
    'ASSAM': ('AS', '阿萨姆邦', 'Assam', '东部与东北'),
    'BIHAR': ('BR', '比哈尔邦', 'Bihar', '东部与东北'),
    'CHANDIGARH': ('CH', '昌迪加尔', 'Chandigarh', '北部'),
    'CHHATTISGARH': ('CT', '恰蒂斯加尔邦', 'Chhattisgarh', '西部与中部'),
    'THE DADRA AND NAGAR HAVELI AND DAMAN AND DIU': ('DH', '达德拉-纳加尔哈维利和达曼-第乌', 'Dadra and Nagar Haveli and Daman and Diu', '西部与中部'),
    'DELHI': ('DL', '德里首都辖区', 'Delhi (NCT)', '北部'),
    'GOA': ('GA', '果阿邦', 'Goa', '西部与中部'),
    'GUJARAT': ('GJ', '古吉拉特邦', 'Gujarat', '西部与中部'),
    'HARYANA': ('HR', '哈里亚纳邦', 'Haryana', '北部'),
    'HIMACHAL PRADESH': ('HP', '喜马偕尔邦', 'Himachal Pradesh', '北部'),
    'JAMMU AND KASHMIR': ('JK', '查谟和克什米尔', 'Jammu and Kashmir', '北部'),
    'LADAKH': ('JK', '查谟和克什米尔', 'Jammu and Kashmir (incl. Ladakh)', '北部'),
    'JHARKHAND': ('JH', '贾坎德邦', 'Jharkhand', '东部与东北'),
    'KARNATAKA': ('KA', '卡纳塔克邦', 'Karnataka', '南部'),
    'KERALA': ('KL', '喀拉拉邦', 'Kerala', '南部'),
    'LAKSHADWEEP': ('LD', '拉克沙群岛', 'Lakshadweep', '南部'),
    'MADHYA PRADESH': ('MP', '中央邦', 'Madhya Pradesh', '西部与中部'),
    'MAHARASHTRA': ('MH', '马哈拉施特拉邦', 'Maharashtra', '西部与中部'),
    'MANIPUR': ('MN', '曼尼普尔邦', 'Manipur', '东部与东北'),
    'MEGHALAYA': ('ML', '梅加拉亚邦', 'Meghalaya', '东部与东北'),
    'MIZORAM': ('MZ', '米佐拉姆邦', 'Mizoram', '东部与东北'),
    'NAGALAND': ('NL', '那加兰邦', 'Nagaland', '东部与东北'),
    'ODISHA': ('OR', '奥里萨邦', 'Odisha', '东部与东北'),
    'PUDUCHERRY': ('PY', '本地治里', 'Puducherry', '南部'),
    'PUNJAB': ('PB', '旁遮普邦', 'Punjab', '北部'),
    'RAJASTHAN': ('RJ', '拉贾斯坦邦', 'Rajasthan', '西部与中部'),
    'SIKKIM': ('SK', '锡金邦', 'Sikkim', '东部与东北'),
    'TAMIL NADU': ('TN', '泰米尔纳德邦', 'Tamil Nadu', '南部'),
    'TELANGANA': ('TG', '泰伦加纳邦', 'Telangana', '南部'),
    'TRIPURA': ('TR', '特里普拉邦', 'Tripura', '东部与东北'),
    'UTTAR PRADESH': ('UP', '北方邦', 'Uttar Pradesh', '北部'),
    'UTTARAKHAND': ('UT', '北阿坎德邦', 'Uttarakhand', '北部'),
    'WEST BENGAL': ('WB', '西孟加拉邦', 'West Bengal', '东部与东北'),
}

# 站内 ind-regions 中文邦名 → 单元代码
BOUNDARY_CODE = {
    '安达曼-尼科巴群岛': 'AN', '安得拉邦': 'AP', '阿萨姆邦': 'AS', '比哈尔邦': 'BR',
    '昌迪加尔': 'CH', '恰蒂斯加尔邦': 'CT', '达德拉-纳加尔哈维利': 'DH', '达曼和第乌': 'DH',
    '德里首都辖区': 'DL', '果阿邦': 'GA', '古吉拉特邦': 'GJ', '哈里亚纳邦': 'HR',
    '喜马偕尔邦': 'HP', '查谟和克什米尔': 'JK', '贾坎德邦': 'JH', '卡纳塔克邦': 'KA',
    '喀拉拉邦': 'KL', '拉克沙群岛': 'LD', '中央邦': 'MP', '马哈拉施特拉邦': 'MH',
    '曼尼普尔邦': 'MN', '梅加拉亚邦': 'ML', '米佐拉姆邦': 'MZ', '那加兰邦': 'NL',
    '奥里萨邦': 'OR', '本地治里': 'PY', '旁遮普邦': 'PB', '拉贾斯坦邦': 'RJ',
    '锡金邦': 'SK', '泰米尔纳德邦': 'TN', '泰伦加纳邦': 'TG', '特里普拉邦': 'TR',
    '北方邦': 'UP', '北阿坎德邦': 'UT', '西孟加拉邦': 'WB',
}

# 县名常见异写 → 站内 GADM 县名（大写）
DIST_ALIAS = {
    'HARIDWAR': 'HARIDWAR', 'TUTICORIN': 'THOOTHUKUDI', 'NARAYANPET': 'NARAYANPET',
    'BALLARI': 'BALLARI', 'GADCHIROLI': 'GADCHIROLI', 'MEDINIPUR EAST': 'PURBA MEDINIPUR',
    'MEDINIPUR WEST': 'PASCHIM MEDINIPUR', 'SANT KABEER NAGAR': 'SANT KABEER NAGAR',
    'S.A.S NAGAR': 'SAHIBZADA AJIT SINGH NAGAR', 'SAS NAGAR': 'SAHIBZADA AJIT SINGH NAGAR',
    'NORTH': 'NORTH WEST', 'EAST': 'EAST', 'NEW DELHI': 'NEW DELHI',
    'ALLURI SITHARAMA RAJU': 'ALLURI SITARAMA RAJU', 'NTR': 'N.T.R.',
    'JOGULAMBA GADWAL': 'JOGULAMBA GADWAL', 'KAKINADA': 'KAKINADA',
    'BAPATLA': 'BAPATLA', 'BUDGAM': 'BUDGAM', 'HOJAI': 'HOJAI',
    'MARIGAON': 'MARIGAON', 'BAJALI': 'BAJALI', 'KANGPOKPI': 'KANGPOKPI',
    'SORENG': 'SORENG', 'LEPARADA': 'LEPARADA', 'JAGITIAL': 'JAGTIAL',
    'NORTH 24 PARGANAS': 'NORTH 24 PARGANAS', 'SOUTH 24 PARGANAS': 'SOUTH 24 PARGANAS',
}


# 主要县 / 城市中文对照（其余保留官方英文县名）
DIST_ZH = {
    'NEW DELHI': '新德里', 'DELHI': '德里', 'MUMBAI': '孟买', 'BENGALURU': '班加罗尔',
    'BANGALORE': '班加罗尔', 'CHENNAI': '金奈', 'HYDERABAD': '海得拉巴',
    'KOLKATA': '加尔各答', 'CALCUTTA': '加尔各答', 'PUNE': '浦那', 'AHMEDABAD': '艾哈迈达巴德',
    'JAIPUR': '斋浦尔', 'LUCKNOW': '勒克瑙', 'KANPUR': '坎普尔', 'NAGPUR': '那格浦尔',
    'INDORE': '印多尔', 'BHOPAL': '博帕尔', 'PATNA': '巴特那', 'SURAT': '苏拉特',
    'KOCHI': '科钦', 'THIRUVANANTHAPURAM': '特里凡得琅', 'CHANDIGARH': '昌迪加尔',
    'GUWAHATI': '古瓦哈提', 'DEHRADUN': '德拉敦', 'SRINAGAR': '斯利那加',
    'LEH': '列城', 'SHIMLA': '西姆拉', 'MYSORE': '迈索尔', 'MYSURU': '迈索尔',
    'AURANGABAD': '奥兰加巴德', 'JODHPUR': '焦特布尔', 'COIMBATORE': '哥印拜陀',
}


def norm(s):
    return re.sub(r'[^A-Z0-9]', '', str(s).upper())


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
        blob = json.load(urllib.request.urlopen(item['git_url'], timeout=240))
        with open(path, 'wb') as f:
            f.write(base64.b64decode(blob['content']))
    return path


def main():
    path = fetch(API, 'IN_official.csv')
    rows = list(csv.DictReader(io.StringIO(open(path, encoding='utf-8-sig').read())))

    # 站内 ind-regions 的 641 个县面，用于县名异写规范化
    gadm_d = json.load(open(DISTRICTS, encoding='utf-8'))['features']
    dist_gadm = {norm(f['properties']['name2']): f['properties']['name2'] for f in gadm_d}

    by_state = collections.defaultdict(lambda: {'codes': set(), 'districts': set(), 'xy': {}})
    by_dist = collections.defaultdict(lambda: {'codes': set(), 'xy': {}})
    code_xy = {}
    skipped = collections.Counter()
    for r in rows:
        st = r['statename'].strip().upper()
        pin = r['pincode'].strip()
        if st == 'ARUNACHAL PRADESH':
            skipped['藏南（印方所谓阿鲁纳恰尔邦）'] += 1
            continue
        if r.get('circlename', '').strip().upper() == 'APS CIRCLE' or pin.startswith('9'):
            skipped['军事邮件（APS CIRCLE / 9xxxxx）'] += 1
            continue
        if st not in STATE or not re.fullmatch(r'\d{6}', pin):
            skipped[st or '空邦名'] += 1
            continue
        code, _, _, group = STATE[st]
        dist = r['district'].strip().upper()
        if dist in ('NA', ''):
            dist = st
        lat_s, lon_s = r['latitude'].strip(), r['longitude'].strip()
        try:
            lat, lon = float(lat_s), float(lon_s)
            if not (5 < lat < 38 and 65 < lon < 100) or (abs(lat - 1) < 0.01 and abs(lon - 1) < 0.01):
                raise ValueError('placeholder')
            xy = (lat, lon)
        except ValueError:
            xy = None
        if xy:
            code_xy.setdefault(pin, xy)
        by_state[code]['codes'].add(pin)
        by_state[code]['districts'].add(dist)
        if xy:
            by_state[code]['xy'][pin] = xy
        d = by_dist[(code, dist)]
        d['codes'].add(pin)
        if xy:
            d['xy'][pin] = xy

    def rep_code(xy, cx, cy):
        if not xy:
            return ''
        return min(xy, key=lambda z: ((xy[z][0] - cy) ** 2 + (xy[z][1] - cx) ** 2, z))

    # 合并边界：达德拉-纳加尔哈维利 + 达曼和第乌 → 一个 DH 单元
    prov_geo = json.load(open(PROVINCES, encoding='utf-8'))['features']
    merged = []
    for f in prov_geo:
        code = BOUNDARY_CODE[f['properties']['name']]
        if code == 'DH' and f['properties']['name'] == '达曼和第乌':
            continue
        geom = dict(f['geometry'])
        if code == 'DH':
            geom = {'type': 'MultiPolygon', 'coordinates': [f['geometry']['coordinates']]}
        merged.append((code, f['properties'], geom))

    code_meta = {v[0]: v for v in STATE.values()}
    features = []
    for code, p, geom in merged:
        _, zh, en, group = code_meta[code]
        agg = by_state[code]
        cx, cy = centroid(geom)
        seg2 = collections.Counter(z[:2] for z in agg['codes'])
        seg3 = collections.Counter(z[:3] for z in agg['codes'])
        out = {
            'code': code, 'nameZh': zh, 'nameEn': en, 'nameLocal': en,
            'group': group, 'capital': p.get('capital', ''),
            'n': len(agg['codes']), 'places': len(agg['districts']), 'areas': len(seg3),
            'seg2': dict(sorted(seg2.items())),
            'center': rep_code(agg['xy'], cx, cy),
            'zips': ','.join(sorted(agg['codes'])),
        }
        features.append({'type': 'Feature', 'properties': out, 'geometry': geom})
    features.sort(key=lambda f: f['properties']['code'])

    # 县索引
    districts = []
    for (code, dist), d in sorted(by_dist.items()):
        raw = DIST_ZH.get(dist, '')
        cx, cy = 0.0, 0.0
        if d['xy']:
            pts = list(d['xy'].values())
            cy = sum(p[0] for p in pts) / len(pts)
            cx = sum(p[1] for p in pts) / len(pts)
        codes = sorted(d['codes'])
        districts.append({
            'p': code, 'n': dist, 'zh': raw, 'en': dist,
            'z': len(codes), 's': len({c[:3] for c in codes}),
            'rep': rep_code(d['xy'], cx, cy) or codes[0],
            'lat': round(cy, 4), 'lon': round(cx, 4),
            'codes': ','.join(codes),
        })

    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, 'areas.geojson'), 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': features}, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(OUT, 'districts.json'), 'w', encoding='utf-8') as f:
        json.dump(districts, f, ensure_ascii=False, separators=(',', ':'))
    n_codes = len({c for a in by_state.values() for c in a['codes']})
    n_seg3 = len({c[:3] for c in code_xy})
    print(f'OK: {len(features)} 邦/直辖区 / {n_codes} 唯一 PIN / {len(districts)} 县 / {len(rows)} 条记录 / {n_seg3} 三位号段')
    print('skipped:', dict(skipped))
    print('sizes:', {n: os.path.getsize(os.path.join(OUT, n)) for n in ('areas.geojson', 'districts.json')})


if __name__ == '__main__':
    main()
