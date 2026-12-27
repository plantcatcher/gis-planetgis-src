"""生成全球机场代码查询互动地图数据（public/maps/global-airport-codes/data/）。

数据源：
  - OurAirports 公有领域 CSV（https://ourairports.com/data/，每晚更新）：
    airports.csv / countries.csv；数据日期取 airports.csv 的 HTTP Last-Modified。
  - Unicode CLDR 本地化国家名（cldr-localenames-full，en / zh / ja / ko）。
  - 站内 content/learn/china-airport-codes.md 的中国机场中文名（按 IATA 挂接）。

产物（全部为紧凑数组结构，字段顺序写在文件头 f 字段）：
  data/airports-scheduled.json  有定期客运服务的机场（默认加载，约 4.3k 条）
  data/airports-other.json      非定期客运的机场/水上基地/关闭场（按需懒加载）
  data/airports-heliports.json  直升机坪（按需懒加载）
  data/countries.json           国家聚合（四语名称、定时客运数、总数、范围、主要机场）
  data/meta.json                数据日期、来源、许可、类型字典与统计

字段顺序（每条记录为数组）：
  [iata, icao, name, city, cc, typeIdx, lat, lon, elevM, scheduled, zh, sub]
  cc 为聚合国家码：TW/HK/MO 按中国一部分并入 CN，sub 保留 'TW'/'HK'/'MO' 便于细分标注；
  elevM 为海拔（米），空值记 null；zh 仅中国机场有值。

用法：python3 scripts/build_global_airport_codes.py
"""
import collections
import csv
import datetime
import html
import json
import os
import re
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('REF_CACHE', '/tmp/geodata')
OUT = os.path.join(ROOT, 'public', 'maps', 'global-airport-codes', 'data')
OA_BASE = 'https://ourairports.com/data/'
CLDR_BASE = 'https://unpkg.com/cldr-localenames-full@latest/main/'
CN_TABLE = os.path.join(ROOT, 'src', 'data', 'table-data', 'zh', 'china-airport-codes.json')

FIELDS = ['iata', 'icao', 'name', 'city', 'cc', 't', 'lat', 'lon', 'elev', 's', 'zh', 'sub']

# 与 js/config.js 的 TYPES 同序
TYPES = [
    'large_airport', 'medium_airport', 'small_airport',
    'heliport', 'seaplane_base', 'balloonport', 'closed', 'other',
]
TYPE_ZH = {
    'large_airport': '大型机场', 'medium_airport': '中型机场', 'small_airport': '小型机场',
    'heliport': '直升机坪', 'seaplane_base': '水上机场', 'balloonport': '热气球港',
    'closed': '已关闭', 'other': '其他',
}
TYPE_EN = {
    'large_airport': 'Large airport', 'medium_airport': 'Medium airport', 'small_airport': 'Small airport',
    'heliport': 'Heliport', 'seaplane_base': 'Seaplane base', 'balloonport': 'Balloonport',
    'closed': 'Closed', 'other': 'Other',
}
TYPE_JA = {
    'large_airport': '大型空港', 'medium_airport': '中規模空港', 'small_airport': '小規模空港',
    'heliport': 'ヘリポート', 'seaplane_base': '水上機基地', 'balloonport': '気球港',
    'closed': '廃止', 'other': 'その他',
}
TYPE_KO = {
    'large_airport': '대형 공항', 'medium_airport': '중형 공항', 'small_airport': '소형 공항',
    'heliport': '헬기장', 'seaplane_base': '수상기 기지', 'balloonport': '열기구장',
    'closed': '폐쇄', 'other': '기타',
}

# 中国香港 / 中国澳门 / 中国台湾 按中国一部分并入 CN，不单独列为国家
CHINA_PARTS = {'TW': 'TW', 'HK': 'HK', 'MO': 'MO'}
PART_ZH = {'TW': '中国台湾', 'HK': '中国香港', 'MO': '中国澳门'}
PART_EN = {'TW': 'Taiwan, China', 'HK': 'Hong Kong, China', 'MO': 'Macao, China'}
PART_JA = {'TW': '中国台湾', 'HK': '中国香港', 'MO': '中国マカオ'}
PART_KO = {'TW': '중국 대만', 'HK': '중국 홍콩', 'MO': '중국 마카오'}

# 内容充实的国家页只做少量，不批量生成空薄页面
FEATURED = {'CN', 'US', 'JP', 'KR', 'GB', 'AU'}

# 与站内国家地理地图 / 相关页面的互链（只列确实存在的页面）
COUNTRY_MAP = {
    'CN': '/maps/cn-provinces', 'US': '/maps/usa-regions', 'JP': '/maps/jp-regions',
    'KR': '/maps/kor-regions', 'GB': '/maps/uk-regions', 'AU': '/maps/au-regions',
    'DE': '/maps/deu-regions', 'FR': '/maps/fra-regions', 'CA': '/maps/can-regions',
    'IN': '/maps/ind-regions', 'BR': '/maps/bra-regions', 'RU': '/maps/rus-regions',
    'IT': '/maps/ita-regions', 'ES': '/maps/esp-regions', 'SG': '/maps/sgp-regions',
    'TH': '/maps/tha-regions', 'VN': '/maps/vnm-regions', 'MY': '/maps/mys-regions',
    'ID': '/maps/idn-regions', 'PH': '/maps/phl-regions', 'ZA': '/maps/zaf-regions',
    'EG': '/maps/egy-regions', 'NG': '/maps/nga-regions', 'MX': '/maps/mex-regions',
    'NL': '/maps/nld-regions', 'SE': '/maps/swe-regions', 'CH': '/maps/che-regions',
    'NZ': '/maps/nzl-regions', 'TR': '/maps/tur-regions', 'KZ': '/maps/kaz-regions',
}


def fetch(url: str, name: str):
    """下载到缓存目录，返回 (本地路径, Last-Modified)。"""
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, name)
    lm = None
    if not os.path.exists(path):
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=90) as r, open(path, 'wb') as f:
            f.write(r.read())
        lm = r.headers.get('Last-Modified')
    else:
        # 已缓存时仍询问一次 Last-Modified，保证 meta.json 里的数据日期准确
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}, method='HEAD')
            with urllib.request.urlopen(req, timeout=30) as r:
                lm = r.headers.get('Last-Modified')
        except Exception:
            pass
    return path, lm


def cldr_names(lang: str) -> dict:
    path, _ = fetch(CLDR_BASE + lang + '/territories.json', 'cldr_' + lang + '.json')
    d = json.load(open(path, encoding='utf-8'))
    return d['main'][lang]['localeDisplayNames']['territories']


def load_cn_zh() -> tuple:
    """从中国机场三字码表（table-data）解析 IATA / ICAO -> 中文机场名。"""
    by_iata, by_icao = {}, {}
    tables = json.load(open(CN_TABLE, encoding='utf-8'))
    for tbl in tables:
        for row in tbl.get('r', []):
            cells = [re.sub(r'<[^>]+>', '', ''.join(c)).strip() for c in row]
            if len(cells) < 5:
                continue
            full, iata, icao = cells[1], cells[3], cells[4]
            city, _, short = full.partition('/')
            short = short or city
            zh = (short if short.endswith('机场') else short + '机场')
            if not zh.startswith(city):
                zh = city + zh
            if re.fullmatch(r'[A-Z]{3}', iata):
                by_iata[iata] = zh
            if re.fullmatch(r'[A-Z]{4}', icao):
                by_icao[icao] = zh
    # 港澳台主要机场（民航局统计口径外）
    for full, iata in [
        ('中国香港国际机场', 'HKG'), ('中国澳门国际机场', 'MFM'),
        ('中国台湾桃园国际机场', 'TPE'), ('中国台湾台北松山机场', 'TSA'),
        ('中国台湾高雄国际机场', 'KHH'), ('中国台湾台中清泉岗机场', 'RMQ'),
    ]:
        by_iata[iata] = full
    return by_iata, by_icao


def norm_date(lm: str) -> str:
    if not lm:
        return datetime.date.today().isoformat()
    try:
        dt = datetime.datetime.strptime(lm, '%a, %d %b %Y %H:%M:%S %Z')
        return dt.date().isoformat()
    except ValueError:
        return datetime.date.today().isoformat()


def num(s: str, digits=4):
    try:
        return round(float(s), digits)
    except (TypeError, ValueError):
        return None


def main():
    airports_path, lm = fetch(OA_BASE + 'airports.csv', 'airports.csv')
    countries_path, _ = fetch(OA_BASE + 'countries.csv', 'countries.csv')
    data_date = norm_date(lm)
    cldr = {lang: cldr_names(lang) for lang in ('en', 'zh', 'ja', 'ko')}
    cn_iata_zh, cn_icao_zh = load_cn_zh()

    oa_countries = {}
    for r in csv.DictReader(open(countries_path, encoding='utf-8')):
        oa_countries[r['code']] = r

    scheduled, other, heliports = [], [], []
    by_country = collections.defaultdict(lambda: {'s': 0, 'a': 0, 'pts': [], 'top': []})
    type_counts = collections.Counter()
    sched_type_counts = collections.Counter()
    n_iata = 0
    n_icao = 0

    for r in csv.DictReader(open(airports_path, encoding='utf-8')):
        iso = (r['iso_country'] or '').upper()
        if not iso:
            continue
        cc = 'CN' if iso in CHINA_PARTS else iso
        sub = CHINA_PARTS.get(iso, '')
        typ = r['type'] or 'other'
        if typ not in TYPES:
            typ = 'other'
        t_idx = TYPES.index(typ)
        sched = 1 if (r['scheduled_service'] == 'yes' and typ != 'closed') else 0
        iata = (r['iata_code'] or '').strip().upper()
        icao = (r['icao_code'] or r['gps_code'] or r['ident'] or '').strip().upper()
        lat, lon = num(r['latitude_deg']), num(r['longitude_deg'])
        if lat is None or lon is None:
            continue
        elev_ft = num(r['elevation_ft'], 1)
        elev = round(elev_ft * 0.3048) if elev_ft is not None else None
        name = html.unescape((r['name'] or '').strip())
        city = html.unescape((r['municipality'] or '').strip())
        zh = (cn_iata_zh.get(iata) or cn_icao_zh.get(icao) or '') if cc == 'CN' else ''

        rec = [iata, icao, name, city, cc, t_idx, lat, lon, elev, sched, zh, sub]
        if sched:
            scheduled.append(rec)
            sched_type_counts[typ] += 1
            n_iata += 1 if iata else 0
            n_icao += 1 if icao else 0
        elif typ == 'heliport':
            heliports.append(rec)
        else:
            other.append(rec)
        type_counts[typ] += 1

        agg = by_country[cc]
        agg['a'] += 1
        agg['s'] += sched
        if sched:
            agg['pts'].append((lon, lat))
            if iata or icao:
                agg['top'].append((iata or icao, name, city, elev, t_idx, sched))

    # 排序：定时客运优先、大型机场优先、有 IATA 优先、按名称
    def sort_key(rec):
        return (-rec[9], rec[5], 0 if rec[0] else 1, rec[2] or rec[1])

    scheduled.sort(key=sort_key)
    other.sort(key=sort_key)
    heliports.sort(key=sort_key)

    countries = {}
    for cc, agg in by_country.items():
        oa = oa_countries.get(cc, {})
        en = cldr['en'].get(cc) or oa.get('name') or cc
        names = {
            'zh': PART_ZH.get(cc) or cldr['zh'].get(cc) or en,
            'en': PART_EN.get(cc) or en,
            'ja': PART_JA.get(cc) or cldr['ja'].get(cc) or en,
            'ko': PART_KO.get(cc) or cldr['ko'].get(cc) or en,
        }
        pts = agg['pts']
        bbox = [
            round(min(p[0] for p in pts), 2), round(min(p[1] for p in pts), 2),
            round(max(p[0] for p in pts), 2), round(max(p[1] for p in pts), 2),
        ] if pts else None
        # 主要枢纽：大型机场优先、英文名含 International 优先、有 IATA 优先，再按代码排序
        # 清单只给建有国家页的国家，避免 countries.json 为 244 国重复存冗余数据
        top = sorted(agg['top'], key=lambda x: (
            x[4], 0 if 'International' in x[1] else 1, 0 if len(x[0]) == 3 else 1, x[0]))[:12] if cc in FEATURED else []
        top = [[x[0], x[1], x[2], x[3]] for x in top]
        countries[cc] = {
            'n': names, 'continent': oa.get('continent', ''),
            's': agg['s'], 'a': agg['a'], 'bbox': bbox,
            'top': top, 'map': COUNTRY_MAP.get(cc, ''),
        }

    meta = {
        'date': data_date,
        'source': 'OurAirports (https://ourairports.com/data/)',
        'license': 'Public Domain（公有领域，不保证准确性，非实时航班与官方航行情报）',
        'fields': FIELDS,
        'counts': {
            'all': len(scheduled) + len(other) + len(heliports),
            'scheduled': len(scheduled),
            'other': len(other),
            'heliports': len(heliports),
            'countries': len(countries),
            'scheduledIata': n_iata,
            'scheduledIcao': n_icao,
        },
        'types': TYPES,
        'typeNames': {
            'zh': TYPE_ZH, 'en': TYPE_EN, 'ja': TYPE_JA, 'ko': TYPE_KO,
        },
        'parts': {'zh': PART_ZH, 'en': PART_EN, 'ja': PART_JA, 'ko': PART_KO},
    }

    os.makedirs(OUT, exist_ok=True)
    for name, rows in [
        ('airports-scheduled.json', scheduled),
        ('airports-other.json', other),
        ('airports-heliports.json', heliports),
    ]:
        with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
            json.dump({'f': FIELDS, 'd': rows}, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(OUT, 'countries.json'), 'w', encoding='utf-8') as f:
        json.dump(countries, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(OUT, 'meta.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False, separators=(',', ':'))

    print('OK', meta['date'], meta['counts'])
    print('types', dict(type_counts))
    print('scheduled by type', dict(sched_type_counts))
    print('sizes', {n: os.path.getsize(os.path.join(OUT, n)) for n in os.listdir(OUT)})


if __name__ == '__main__':
    main()
