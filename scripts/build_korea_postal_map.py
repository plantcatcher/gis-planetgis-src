"""生成韩国邮政编码互动地图数据（public/maps/korea-postal-codes/data/）。

数据源：
  - GeoNames KR.zip（CC BY 4.0，download.geonames.org/export/zip/KR.zip，最新快照）：
    35583 条 5 位邮编记录 / 34249 个唯一邮编 / 1383 个 시·군·구·읍·면 地名
  - 站内 kor-regions/data/metro.geojson（GADM 4.1，WGS84）：17 个道市级行政边界
  - libhangul hanja.txt（BSD，地名汉字表）+ OpenCC t2s：地名的中文汉字对照
  - 韩文罗马字：站内 GADM 英文名优先，其余按韩文音节转写

产物：
  data/areas.geojson    17 个道市边界（属性含中韩英名、六大圈域、邮编数、前两位号段、代表邮编等）
  data/districts.json   1383 个地名索引（中韩英名、邮编数、代表邮编、所属道市、坐标）
  data/zip-index.json   34249 个 5 位邮编 → 道市代码映射（供精确搜索）

用法：python3 scripts/build_korea_postal_map.py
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
OUT = os.path.join(ROOT, 'public', 'maps', 'korea-postal-codes', 'data')
SRC = 'https://download.geonames.org/export/zip/KR.zip'
HANJA_URL = 'https://api.github.com/repos/bekker/hanja-rs/contents/data/hanja.txt'
METRO = os.path.join(ROOT, 'public', 'maps', 'kor-regions', 'data', 'metro.geojson')

# GeoNames 韩文道市名 → (站内代码, 中文名, 英文名, 韩文罗马字)
PROV = {
    '서울특별시':     ('11', '首尔特别市', 'Seoul', 'seoulteukbyeolsi'),
    '부산광역시':     ('10', '釜山广域市', 'Busan', 'busangwangyeoksi'),
    '대구광역시':     ('15', '大邱广域市', 'Daegu', 'daegugwangyeoksi'),
    '인천광역시':     ('12', '仁川广域市', 'Incheon', 'incheongwangyeoksi'),
    '광주광역시':     ('18', '光州广域市', 'Gwangju', 'gwangjugwangyeoksi'),
    '대전광역시':     ('19', '大田广域市', 'Daejeon', 'daejeongwangyeoksi'),
    '울산광역시':     ('21', '蔚山广域市', 'Ulsan', 'ulsangwangyeoksi'),
    '세종특별자치시': ('22', '世宗特别自治市', 'Sejong', 'sejongteukbyeoljacisi'),
    '경기도':         ('13', '京畿道', 'Gyeonggi-do', 'gyeonggido'),
    '강원도':         ('06', '江原道', 'Gangwon-do', 'gangwondo'),
    '충청북도':       ('05', '忠清北道', 'Chungcheongbuk-do', 'chungcheongbukdo'),
    '충청남도':       ('03', '忠清南道', 'Chungcheongnam-do', 'chungcheongnamdo'),
    '전라북도':       ('02', '全罗北道', 'Jeollabuk-do', 'jeollabukdo'),
    '전라남도':       ('16', '全罗南道', 'Jeollanam-do', 'jeollanamdo'),
    '경상북도':       ('14', '庆尚北道', 'Gyeongsangbuk-do', 'gyeongsangbukdo'),
    '경상남도':       ('20', '庆尚南道', 'Gyeongsangnam-do', 'gyeongsangnamdo'),
    '제주특별자치도': ('01', '济州特别自治道', 'Jeju', 'jejuteukbyeoljachido'),
}

# 汉字表未收录或容易选错汉字的新设区 / 邑面，按通行译法补齐
MANUAL_ZH = {
    '가남읍': '加南邑', '가사문학면': '加沙文学面', '곤지암읍': '昆池岩邑',
    '궁류면': '宫柳面', '금강송면': '金刚松面', '대소원면': '大所院面',
    '묘량면': '庙良面', '삼호읍': '三湖邑', '석적읍': '石积邑',
    '수안보면': '水安堡面', '신녕면': '新宁面', '신도안면': '新都安面',
    '옥포읍': '玉浦邑', '중앙탑면': '中央塔面', '칠원읍': '漆原邑',
    '호미곶면': '虎尾岬面', '홍북읍': '洪北邑', '화암면': '华岩面',
    '계룡시': '鸡龙市', '당진시': '唐津市', '미추홀구': '弥邹忽区',
    '세종특별자치시': '世宗特别自治市', '양주시': '杨州市', '여주시': '骊州市',
    '포천시': '抱川市',
    '고양시 덕양구': '高阳市德阳区', '고양시 일산동구': '高阳市一山东区',
    '고양시 일산서구': '高阳市一山西区', '성남시 분당구': '城南市盆唐区',
    '성남시 수정구': '城南市寿井区', '성남시 중원구': '城南市中院区',
    '수원시 권선구': '水原市劝善区', '수원시 영통구': '水原市灵通区',
    '수원시 장안구': '水原市长安区', '수원시 팔달구': '水原市八达区',
    '안산시 단원구': '安山市檀园区', '안산시 상록구': '安山市常绿区',
    '안양시 동안구': '安养市东安区', '안양시 만안구': '安养市万安区',
    '용인시 기흥구': '龙仁市器兴区', '용인시 수지구': '龙仁市水枝区',
    '용인시 처인구': '龙仁市处仁区', '전주시 덕진구': '全州市德津区',
    '전주시 완산구': '全州市完山区', '창원시 마산합포구': '昌原市马山合浦区',
    '창원시 마산회원구': '昌原市马山会原区', '창원시 성산구': '昌原市城山区',
    '창원시 의창구': '昌原市义昌区', '창원시 진해구': '昌原市镇海区',
    '천안시 동남구': '天安市东南区', '천안시 서북구': '天安市西北区',
    '청주시 상당구': '清州市上党区', '청주시 서원구': '清州市西原区',
    '청주시 청원구': '清州市清原区', '청주시 흥덕구': '清州市兴德区',
    '포항시 남구': '浦项市南区', '포항시 북구': '浦项市北区',
    '오남읍': '梧南邑', '이동읍': '二洞邑', '조안면': '鸟安面',
    '진접읍': '榛接邑', '통진읍': '通津邑', '논공읍': '论工邑',
    '연동면': '莲洞面',
    '가산면': '加山面', '감천면': '甘川面', '금남면': '金南面',
    '금산면': '金山面', '금성면': '金城面', '금천면': '金川面',
    '기산면': '基山面', '남양읍': '南阳邑', '내동면': '内洞面',
    '대가면': '大家面', '대강면': '带江面', '대동면': '大东面',
    '대산면': '大山面', '도산면': '陶山面', '동강면': '东江面',
    '문산읍': '文山邑', '부남면': '富南面', '서초구': '瑞草区',
    '강북구': '江北城', '속초시': '束草市', '서귀포시': '西归浦市',
    '옴천면': '淹川面',
}

CHO = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'c', 'k', 't', 'p', 'h']
JUNG = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe',
        'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i']
JONG = ['', 'k', 'kk', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'p', 'l', 't', 'p',
        't', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't']


def romanize(s: str) -> str:
    out = []
    for c in s:
        code = ord(c)
        if 0xAC00 <= code <= 0xD7A3:
            i = code - 0xAC00
            out.append(CHO[i // 588] + JUNG[(i % 588) // 28] + JONG[i % 28])
        else:
            out.append(c)
    return ''.join(out)


def fetch(url: str, name: str, accept=None) -> str:
    os.makedirs(CACHE, exist_ok=True)
    path = os.path.join(CACHE, name)
    if not os.path.exists(path):
        headers = {'User-Agent': 'Mozilla/5.0'}
        if accept:
            headers['Accept'] = accept
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=60) as r, open(path, 'wb') as f:
            f.write(r.read())
    return path


def load_hanja():
    """libhangul hanja.txt 地名汉字表 → {韩文地名: [汉字(+tag)]}；繁体转简体。"""
    import opencc
    t2s = opencc.OpenCC('t2s')
    path = fetch(HANJA_URL, 'hanja.txt', 'application/vnd.github.raw')
    dic = collections.defaultdict(list)
    for line in open(path, encoding='utf-8'):
        if line.startswith('#') or ':' not in line:
            continue
        p = line.rstrip('\n').split(':')
        if len(p) >= 3:
            dic[p[0]].append((p[1], p[2]))
        elif len(p) == 2:
            dic[p[0]].append((p[1], ''))
    return dic, t2s


VARIANTS = {'淸': '清', '靑': '青', '豊': '丰', '鄕': '乡', '栢': '柏'}


def norm_zh(s: str, t2s) -> str:
    return ''.join(VARIANTS.get(c, t2s.convert(c)) for c in s)


def zh_of(ko: str, dic, t2s) -> str:
    if ko in MANUAL_ZH:
        return MANUAL_ZH[ko]
    cands = [ko]
    if ko.endswith('면') or ko.endswith('읍'):
        cands.append(ko[:-1])
    tail = {'면': '面', '읍': '邑'}.get(ko[-1], '')
    for c in cands:
        hits = [h for h, t in dic.get(c, []) if t == '지명']
        if hits:
            return norm_zh(hits[0], t2s)
    for c in cands:
        hits = [h for h, t in dic.get(c, [])]
        if hits:
            return norm_zh(hits[0], t2s) + tail
    return ''


def main():
    zip_path = fetch(SRC, 'KR.zip')
    with zipfile.ZipFile(zip_path) as z:
        rows = list(csv.reader(io.StringIO(z.read('KR.txt').decode('utf-8')), delimiter='\t'))
    assert all(len(r) == 12 for r in rows), 'GeoNames KR 列数异常'

    codec = json.load(open(os.path.join(CACHE, 'admin2_roman.json'), encoding='utf-8'))
    dic, t2s = load_hanja()

    by_prov = collections.defaultdict(lambda: {'codes': set(), 'places': set(), 'seg2': collections.Counter(),
                                               'seg3': collections.Counter()})
    by_place = collections.defaultdict(lambda: {'codes': set(), 'seg3': collections.Counter(), 'lat': 0.0, 'lon': 0.0, 'n': 0})
    zip2prov = {}
    code_xy = {}

    for r in rows:
        code, place, prov_ko = r[1], r[2], r[3]
        assert prov_ko in PROV, f'未知道市：{prov_ko}'
        pcode = PROV[prov_ko][0]
        assert code not in zip2prov or zip2prov[code] == pcode, f'邮编跨道市：{code}'
        zip2prov[code] = pcode
        p = by_prov[pcode]
        p['codes'].add(code)
        p['places'].add(place)
        p['seg2'][code[:2]] += 1
        p['seg3'][code[:3]] += 1
        d = by_place[(pcode, place)]
        d['codes'].add(code)
        d['seg3'][code[:3]] += 1
        d['n'] += 1
        d['lat'] += float(r[9])
        d['lon'] += float(r[10])
        code_xy.setdefault(code, (float(r[9]), float(r[10])))

    n_codes = len(zip2prov)
    n_places = len(by_place)

    # 代表邮编：取最靠近该地区邮编重心（各邮编坐标均值）的那个码，同距取最小
    rep_prov = {}
    rep_place = {}
    for (pcode, place), d in by_place.items():
        cy, cx = d['lat'] / d['n'], d['lon'] / d['n']
        rep_place[(pcode, place)] = min(
            d['codes'], key=lambda z: ((code_xy[z][0] - cy) ** 2 + (code_xy[z][1] - cx) ** 2, z))
    for pcode, agg in by_prov.items():
        pts = [code_xy[z] for z in agg['codes']]
        cy = sum(p[0] for p in pts) / len(pts)
        cx = sum(p[1] for p in pts) / len(pts)
        rep_prov[pcode] = min(
            agg['codes'], key=lambda z: ((code_xy[z][0] - cy) ** 2 + (code_xy[z][1] - cx) ** 2, z))

    metro = json.load(open(METRO, encoding='utf-8'))
    ko2prov = {k: v for k, v in PROV.items()}
    zh_by_pcode = {v[0]: v[1] for v in PROV.values()}
    features = []
    for f in metro['features']:
        p = f['properties']
        zh = p['name']
        match = [v for v in PROV.values() if v[1] == zh]
        assert len(match) == 1, f'边界未匹配：{zh}'
        pcode, _, name_en, romaji = match[0]
        ko = next(k for k, v in PROV.items() if v[0] == pcode)
        agg = by_prov.get(pcode, {'codes': set(), 'places': set(), 'seg2': collections.Counter(), 'seg3': collections.Counter()})
        out_props = {
            'code': pcode, 'nameZh': zh, 'nameKo': ko, 'hanja': p['hanja'],
            'nameEn': name_en, 'romaji': romaji, 'type': p['type'],
            'group': p['groupZh'], 'groupEn': p['groupEn'],
            'capital': '' if p['capital'] == '—' else p['capital'],
            'n': len(agg['codes']), 'places': len(agg['places']), 'areas': len(agg['seg3']),
            'seg2': dict(sorted(agg['seg2'].items())),
            'seg3': dict(sorted(agg['seg3'].items())),
            'center': rep_prov.get(pcode, ''),
            'zips': ','.join(sorted(agg['codes'])),
        }
        features.append({'type': 'Feature', 'properties': out_props, 'geometry': f['geometry']})
    features.sort(key=lambda f: int(f['properties']['code']))

    districts = []
    for (pcode, place), d in sorted(by_place.items()):
        root = place.split()[0]
        en = codec.get(root, romanize(root))
        en = en[0].upper() + en[1:] + place[len(root):]
        districts.append({
            'p': pcode,
            'n': place,
            'zh': zh_of(place, dic, t2s),
            'en': en,
            'z': len(d['codes']),
            's': len(d['seg3']),
            'rep': rep_place[(pcode, place)],
            'lat': round(d['lat'] / d['n'], 4),
            'lon': round(d['lon'] / d['n'], 4),
            'codes': ','.join(sorted(d['codes'])),
        })

    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, 'areas.geojson'), 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': features}, f, ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(OUT, 'districts.json'), 'w', encoding='utf-8') as f:
        json.dump(districts, f, ensure_ascii=False, separators=(',', ':'))

    n_zh = sum(1 for d in districts if d['zh'])
    print(f'OK: {len(features)} 道市 / {n_codes} 唯一邮编 / {n_places} 地名（{n_zh} 有中文名） / {len(rows)} 条记录')
    print('sizes:', {n: os.path.getsize(os.path.join(OUT, n)) for n in ('areas.geojson', 'districts.json')})


if __name__ == '__main__':
    main()
