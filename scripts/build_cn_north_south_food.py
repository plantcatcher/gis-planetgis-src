# -*- coding: utf-8 -*-
"""cn-north-south-food（中国南北饮食差异地图）数据构建 / 校验。

口径：
  - 省界底本：public/maps/_shared/china-provinces.json（GCJ-02，34 省 + 九段线）
  - 主食 / 口味 / 简称 / 招牌菜：复用 public/maps/cn-food/data/food.json，
    保证站内两张饮食地图的口径完全一致，不另起炉灶。
  - 本图新增：南北归属（zone）、跨秦岭—淮河标记（crossLine）、
    冬季餐桌与保存方式（winter）、代表食材（ingredients）、节令食俗（festival）、
    南北差异点睛（note），以及秦岭—淮河示意线（qinlingLine）。

南北归属不是行政划分，而是「秦岭—淮河 + 400mm 等降水量线」下的饮食地理简化：
  北方麦面带 / 南北过渡带 / 南方稻作带 / 西部牧区高原。
  过渡带包括两类：境内跨秦岭—淮河的省份，以及地理属南但米面并重的重庆。

用法：
  python3 scripts/build_cn_north_south_food.py            # 重建两份数据
  python3 scripts/build_cn_north_south_food.py --check    # 只做一致性校验
"""
import argparse
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHARED = os.path.join(ROOT, 'public', 'maps', '_shared', 'china-provinces.json')
FOOD = os.path.join(ROOT, 'public', 'maps', 'cn-food', 'data', 'food.json')
OUT = os.path.join(ROOT, 'public', 'maps', 'cn-north-south-food', 'data')

# ── 维度定义 ────────────────────────────────────────────
# staple / taste 的分组与配色直接取自 cn-food，保持两张图视觉连续。
RAW_FOOD = json.load(open(FOOD, encoding='utf-8'))
STAPLE_DIM = dict(RAW_FOOD['dimensions']['staple'])
TASTE_DIM = dict(RAW_FOOD['dimensions']['taste'])
STAPLE_DIM['field'] = 'nsStaple'
STAPLE_DIM['note'] = '南米北面是最硬的一条饮食分界，由水热条件决定；中间是一条宽过渡带，西北与青藏则让位于肉奶。'
TASTE_DIM['field'] = 'nsTaste'
TASTE_DIM['note'] = '咸鲜铺满北方，甜集中在江南，麻辣连片长江中上游，清淡鲜甜贴着东南海岸线。'

ZONE_DIM = {
    'label': '南北归属',
    'short': '南北',
    'field': 'nsZone',
    'note': '以秦岭—淮河与 400mm 等降水量线为参照的饮食地理分区，不是行政划分；跨线省份境内同时存在两套食俗。',
    'groups': {
        'north': {'label': '北方麦面带', 'color': '#E6A94C', 'desc': '秦岭—淮河以北，麦面与腌储为主'},
        'transition': {'label': '南北过渡带', 'color': '#E07A3A', 'desc': '跨线或米面并重，兼有南北'},
        'south': {'label': '南方稻作带', 'color': '#3FB892', 'desc': '秦岭—淮河以南，稻米与鲜食为主'},
        'pastoral': {'label': '西部牧区高原', 'color': '#9C7BB8', 'desc': '降水少、海拔高，肉奶比重最大'},
    },
}
DIMENSIONS = {'zone': ZONE_DIM, 'staple': STAPLE_DIM, 'taste': TASTE_DIM}

# ── 秦岭—淮河示意线（GCJ-02，仅作空间参照，不表示精确地理界线）──
QINLING_LINE = {
    'type': 'LineString',
    'coordinates': [
        [104.2, 33.6], [105.8, 33.9], [107.2, 34.0], [108.6, 33.8],
        [110.2, 33.6], [111.6, 33.4], [113.2, 32.4], [114.6, 32.4],
        [116.0, 32.7], [117.3, 32.9], [118.6, 33.1], [120.0, 33.5],
    ],
}
QINLING_LABELS = [
    {'text': '秦岭', 'coord': [108.4, 34.5]},
    {'text': '淮河', 'coord': [116.4, 33.5]},
]

# ── 34 省南北饮食补充属性 ───────────────────────────────
# zone / crossLine / winter / ingredients / festival / note
NS_EXTRA = {
    '北京市': ('north', False, '腌菜酱菜、冻梨、铜锅涮肉，靠冬储过冬', '羊肉、鸭、大白菜、面酱',
             '冬至饺子，年节备酱菜、年糕', '鲁菜底子加京都风味，面食与涮烤撑起北方冬日餐桌'),
    '天津市': ('north', False, '熬鱼、炖菜、酱货、窖藏大白菜', '河鲜、羊肉、大白菜、面酱',
             '冬至饺子，腊月蒸年糕', '靠海却重酱咸，煎饼馃子与锅巴菜是北方早点代表'),
    '河北省': ('north', False, '腌白菜、酸菜、腊肉、驴肉火烧', '小麦、驴肉、大白菜、山楂',
             '冬至饺子，正月吃面（长寿面）', '环绕京津的旱作腹地，面食、酱卤与炖菜是底色'),
    '山西省': ('north', False, '老陈醋、腌菜、莜面、过冬土豆', '小麦、莜麦、小米、老陈醋、羊肉',
             '冬至吃饺子，晋北逢节也吃莜面', '杂粮与老陈醋撑起的面食王国，酸味来自谷物酿造而非泡菜'),
    '内蒙古自治区': ('pastoral', False, '手把肉、奶茶、稍麦、风干肉', '牛羊肉、奶制品、莜麦、马铃薯',
                 '冬至吃饺子也吃羊肉，年节手把肉、奶食', '走西口带来面食，草原给出肉奶，南北体系在此让位于牧业'),
    '辽宁省': ('north', False, '酸菜白肉、冻梨、冻豆腐、腌咸菜', '玉米、高粱、海产、酸菜、猪肉',
             '冬至饺子，腊月杀猪菜', '东北与中原饮食交汇，酸菜白肉和海鲜同席'),
    '吉林省': ('north', False, '酸菜、冻梨、粘豆包、锅包肉', '稻米、玉米、山珍、猪肉',
             '冬至饺子，年节粘豆包', '黑土地也产好米，但炖菜、酸菜与饺子仍是北方吃法'),
    '黑龙江省': ('north', False, '酸菜、冻梨、红肠、大列巴、炖菜', '稻米、小麦、大豆、猪肉、山珍',
               '冬至饺子，冻梨待客', '既种稻又产麦，锅包肉与红肠同框，是南北主食过渡带的北端'),
    '上海市': ('south', False, '腌笃鲜、酱鸭、糖醋、汤团', '稻米、河鲜、海鲜、竹笋、猪肉',
             '冬至吃汤圆，年节备年糕、八宝饭', '江南甜鲜的代表，一碗红烧肉里的糖是历史写进去的'),
    '江苏省': ('transition', True, '苏北腌菜羊肉汤，苏南腌笃鲜、酱鸭、汤圆', '稻米、小麦、河鲜、蟹、笋',
             '冬至苏南吃汤圆、苏北吃饺子，一省内分化', '一条淮河把江苏分成两桌：北方面食咸鲜，江南稻米偏甜'),
    '浙江省': ('south', False, '腌笃鲜、酱鸭、腊笋、年糕', '稻米、海鲜、笋、黄酒、溪鱼',
             '冬至吃汤圆，年节打年糕、做酱鸭', '水网稻作与东海海鲜交汇，口味清鲜带微甜'),
    '安徽省': ('transition', True, '皖北面食腌菜，皖南腊肉臭鳜鱼、火腿', '稻米、小麦、河鲜、笋、火腿',
             '冬至皖北饺子、皖南汤圆，年节打年糕', '皖北吃面、皖南吃米，一省之内就能走完一次南北穿越'),
    '福建省': ('south', False, '佛跳墙、姜母鸭、海鲜煲、面线糊', '稻米、海鲜、山珍、乌龙茶',
             '冬至搓汤圆，年节做红团、年糕', '山海兼得，汤菜与海味见长，闽南与闽西口味差别也大'),
    '江西省': ('south', False, '腊味、瓦罐汤、辣椒炒肉、米粉', '稻米、辣椒、莲藕、鄱阳湖鱼、腊肉',
             '冬至吃汤圆，年节蒸年糕、打糍粑', '长江中游的嗜辣带，米粉与瓦罐汤是日常'),
    '山东省': ('north', False, '煎饼、咸菜、腊肠、大白菜窖藏', '小麦、海产、大葱、羊肉',
             '冬至吃饺子（部分地区喝羊肉汤），过年蒸饽饽', '鲁菜是北方菜的骨架，咸鲜、汤菜与面食一路影响到京津东北'),
    '河南省': ('north', True, '烩面、胡辣汤、腌菜、冻豆腐', '小麦、羊肉、红薯、胡辣汤料',
             '冬至吃饺子（豫南有吃汤圆），腊月蒸馍', '中原面食核心，但豫南信阳临淮吃米，省内已有南北之别'),
    '湖北省': ('transition', True, '热干面、排骨藕汤、腊肉、煨汤', '稻米、小麦、莲藕、淡水鱼、排骨',
             '冬至饺子与汤圆并存，年节打糍粑、吃年糕', '过早一碗热干面，正餐一碗藕汤饭，湖北把米和面都端上了桌'),
    '湖南省': ('south', False, '腊肉、剁椒、钵子菜、干锅', '稻米、辣椒、腊肉、洞庭鱼、酸豆角',
             '冬至吃汤圆或腊味，年节熏腊、打糍粑', '无辣不欢，腊味与酸辣把湿热气候写进菜里'),
    '广东省': ('south', False, '老火煲汤、腊味、白切鸡、清蒸海鱼', '稻米、海鲜、河鲜、鸡、陈皮、时蔬',
             '冬至吃汤圆、腊味饭，年节蒸年糕、做盆菜', '清鲜为本，一锅老火汤与一盘白灼虾，把「不掩盖本味」做到极致'),
    '广西壮族自治区': ('south', False, '螺蛳粉、酸笋、腊味、老友粉', '稻米、酸笋、河螺、米粉、甘蔗',
                   '冬至吃汤圆，年节打糍粑、包粽子', '酸味来自蔬菜发酵，与北方的腌咸是两条不同的保存路径'),
    '海南省': ('south', False, '文昌鸡、清蒸海鱼、椰子鸡、抱罗粉', '稻米、海产、椰子、文昌鸡、热带果蔬',
             '冬至吃汤圆，年节做年糕、白切文昌鸡', '长夏无冬，没有冬储压力，鲜食与清淡是天然选择'),
    '重庆市': ('transition', False, '火锅、腊肉、酸菜、小面', '稻米、小麦（小面）、花椒、辣椒、豆瓣',
             '冬至吃汤圆或羊肉汤，腊月熏腊肉', '地理在秦岭以南，却把面条当早餐，麻辣与米面并重让过渡带更模糊'),
    '四川省': ('south', False, '腊肉、香肠、火锅、豆瓣、泡菜', '稻米、花椒、辣椒、郫县豆瓣、腊肉、河鲜',
             '冬至吃汤圆或羊肉汤，腊月熏腊肉', '盆地湿冷与移民融合，把麻辣做成一整套味型体系'),
    '贵州省': ('south', False, '酸汤鱼、腊肉、丝娃娃、折耳根', '稻米、辣椒、酸汤、腊肉、山珍',
             '冬至吃汤圆，年节腌酸汤、打糍粑', '酸与辣并重的山地饮食，酸来自发酵，与山西老陈醋同源不同路'),
    '云南省': ('south', False, '过桥米线、火腿、菌汤、酸笋', '稻米、野生菌、火腿、辣椒、酸笋、茶叶',
             '冬至吃汤圆，年节吃饵块、火腿', '低纬高原物产极丰，米线、菌子与酸辣构成多元餐桌'),
    '西藏自治区': ('pastoral', False, '酥油茶、糌粑、风干牛肉、牦牛肉', '青稞、牦牛肉、酥油、奶渣',
                 '藏历年吃孜珠、喝酥油茶，冬至不按南北分', '高寒缺氧决定了青稞与肉奶，南北米面之争在此之外'),
    '陕西省': ('north', True, '臊子面、泡馍、腊汁肉、腌菜', '小麦、羊肉、辣子、臊子',
             '冬至吃饺子，关中逢节必吃面', '秦岭把一省劈成两半：关中一碗面，陕南一锅米饭'),
    '甘肃省': ('north', True, '牛肉面、灰豆子、腌菜、羊肉', '小麦、牛羊肉、百合、马铃薯、椒麻',
             '冬至吃饺子或汤饭，年节炸油果', '河西走廊面食与牛羊肉并重，陇南却带几分南方湿润口味'),
    '青海省': ('pastoral', False, '手抓羊肉、尕面片、酸奶、炕锅', '牛羊肉、青稞、酸奶、马铃薯',
             '冬至吃饺子或面片，年节炸面点', '农牧交错，面片与手抓羊肉撑起高原冬季餐桌'),
    '宁夏回族自治区': ('pastoral', False, '手抓羊肉、八宝茶、羊肉搓面、油香', '牛羊肉、小麦、枸杞、滩羊',
                   '冬至吃饺子或羊肉汤，开斋节备油香', '黄河灌溉的塞上江南，面食与羊肉并重'),
    '新疆维吾尔自治区': ('pastoral', False, '抓饭、烤包子、羊肉汤、馕、干果', '小麦、大米、牛羊肉、葡萄干、馕坑面点',
                     '冬至不按内地食俗，古尔邦节备馕与羊肉', '绿洲农业与草原牧业叠加，稻、麦、肉奶同在一桌'),
    '台湾省': ('south', False, '卤肉饭、蚵仔煎、姜母鸭、佛跳墙', '稻米、海产、猪肉、姜、水果',
             '冬至吃汤圆，年节吃年糕、发糕', '与闽南饮食一脉相承，海味、汤羹与米食是主轴'),
    '香港特别行政区': ('south', False, '煲汤、烧味、云吞面、盆菜', '稻米、海产、烧味、时蔬',
                   '冬至吃汤圆、做腊味，年节盆菜、年糕', '岭南清鲜与广府老火汤，冬至汤圆与北方饺子隔淮相望'),
    '澳门特别行政区': ('south', False, '粤式煲汤、水蟹粥、烧味、葡式菜', '稻米、海产、猪肉、香料',
                   '冬至吃汤圆，年节吃年糕、腊味', '粤菜底色叠加南洋与葡式风味，米食与海鲜为主'),
}


def compact(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':'))


def build(check=False):
    shared = json.load(open(SHARED, encoding='utf-8'))
    food_by_name = {p['name']: p for p in RAW_FOOD['provinces']}
    assert len(food_by_name) == 34, 'cn-food 省份数异常'
    assert set(NS_EXTRA) == set(food_by_name), '南北补充属性与 cn-food 省份集合不一致'

    zone_groups = set(ZONE_DIM['groups'])
    staple_groups = set(STAPLE_DIM['groups'])
    taste_groups = set(TASTE_DIM['groups'])

    provinces = []
    for p in RAW_FOOD['provinces']:
        zone, cross, winter, ingredients, festival, note = NS_EXTRA[p['name']]
        assert zone in zone_groups, p['name']
        assert p['staple'] in staple_groups, p['name']
        assert p['taste'] in taste_groups, p['name']
        provinces.append({
            'name': p['name'],
            'short': p['short'],
            'adcode': p['adcode'],
            'capital': p['capital'],
            'zone': zone,
            'crossLine': cross,
            'staple': p['staple'],
            'taste': p['taste'],
            'winter': winter,
            'ingredients': ingredients,
            'festival': festival,
            'tagline': p['tagline'],
            'note': note,
            'dishes': p['dishes'][:3],
        })

    by_zone = {}
    by_staple = {}
    by_cross = 0
    for p in provinces:
        by_zone[p['zone']] = by_zone.get(p['zone'], 0) + 1
        by_staple[p['staple']] = by_staple.get(p['staple'], 0) + 1
        by_cross += int(p['crossLine'])

    data = {
        'meta': {
            'title': '一河分南北 · 中国南北饮食差异地图',
            'provinceCount': len(provinces),
            'dimOrder': ['zone', 'staple', 'taste'],
            'crossLineCount': by_cross,
            'zoneCounts': by_zone,
            'stapleCounts': by_staple,
        },
        'dimensions': DIMENSIONS,
        'qinlingLine': QINLING_LINE,
        'qinlingLabels': QINLING_LABELS,
        'provinces': provinces,
    }

    ns_by_name = {p['name']: p for p in provinces}
    geo = {'type': 'FeatureCollection', 'features': []}
    for f in shared['features']:
        pr = f['properties']
        name = pr.get('name', '')
        p = ns_by_name.get(name)
        # 九段线等非省级要素：nsOk=0，不填色、不交互
        ok = 1 if p else 0
        geo['features'].append({
            'type': 'Feature',
            'properties': {
                'name': name,
                'center': pr.get('center'),
                'adcode': pr.get('adcode'),
                'nsShort': p['short'] if p else '',
                'nsOk': ok,
                'nsZone': p['zone'] if p else None,
                'nsCross': 1 if (p and p['crossLine']) else 0,
                'nsStaple': p['staple'] if p else None,
                'nsTaste': p['taste'] if p else None,
            },
            'geometry': f['geometry'],
        })

    ok_feats = [f for f in geo['features'] if f['properties']['nsOk']]
    assert len(ok_feats) == 34, f'富化省界可交互要素应为 34，实际 {len(ok_feats)}'
    assert len(geo['features']) == 35, f'底本要素应为 35，实际 {len(geo['features'])}'

    if check:
        print('CHECK OK: 34 省 + 1 九段线；南北分区', by_zone,
              '；跨秦岭—淮河', by_cross, '省')
        return

    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, 'food-divide.json'), 'w', encoding='utf-8') as fh:
        fh.write(compact(data) + '\n')
    with open(os.path.join(OUT, 'provinces-divide.json'), 'w', encoding='utf-8') as fh:
        fh.write(compact(geo) + '\n')
    print(f'WROTE {len(provinces)} 省 / {len(geo["features"])} 要素 -> {OUT}')
    print('  分区', by_zone, '；主食', by_staple, '；跨线', by_cross, '省')


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true', help='只做一致性校验')
    args = parser.parse_args()
    build(check=args.check)
