#!/usr/bin/env python3
"""构建「全球海平面升降地图 · 从冰期陆桥到未来海岸」数据资产。

数据源：NOAA ETOPO1（10 弧分中值滤波版 ETOPO10，g2e/etopo10，公有领域），
经 GitHub Contents/Blobs API 下载后缓存到 /tmp/geodata/etopo10_ice.bin。
网格 2161×1081（lon -180..180，lat -90..90，间隔 1/6°），裁剪到 lat [-62, 84]
后为 2161×877，量化到 1 m 并限制到 [-1200, 3000]，zlib 压缩为浏览器可直接
用 DecompressionStream('deflate') 解压的 int16 LE 二进制。

产出（public/maps/sea-level-dial/）：
  data/elev.bin.z                   压缩高程/水深网格
  data/meta.json                    网格参数、面积-高程直方图、地质节点、地标档案
  vizmap-sea-level-dial-cover.jpg   2400×1350 冰期/未来分屏封面
"""

import base64
import json
import math
import os
import urllib.request
import zlib

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'maps', 'sea-level-dial')
DATA = os.path.join(OUT, 'data')
CACHE = '/tmp/geodata/etopo10_ice.bin'
RAW_URL_REPO = 'g2e/etopo10'
RAW_URL_FILE = 'etopo10_ice_g_i2.bin'
NCOLS, NROWS = 2161, 1081
LAT_TOP, LAT_BOTTOM = 84.0, -62.0
MIN_ELEV, MAX_ELEV = -1200, 3000
CELL_DEG = 1.0 / 6.0
EARTH_R_KM = 6371.0088


def api(url):
    req = urllib.request.Request(url, headers={
        'User-Agent': 'Mozilla/5.0 (PlanetGIS data builder)',
        'Accept': 'application/vnd.github+json',
    })
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def fetch_grid():
    if os.path.exists(CACHE) and os.path.getsize(CACHE) == 4_672_082:
        raw = open(CACHE, 'rb').read()
    else:
        print('从 GitHub API 下载 ETOPO10 冰面高程网格…')
        meta = api(f'https://api.github.com/repos/{RAW_URL_REPO}/contents/{RAW_URL_FILE}')
        blob = api(f'https://api.github.com/repos/{RAW_URL_REPO}/git/blobs/{meta["sha"]}')
        raw = base64.b64decode(blob['content'])
        assert len(raw) == NCOLS * NROWS * 2, f'意外的网格字节数 {len(raw)}'
        os.makedirs(os.path.dirname(CACHE), exist_ok=True)
        open(CACHE, 'wb').write(raw)
    grid = np.frombuffer(raw, dtype='<i2').reshape(NROWS, NCOLS)
    r0 = int(round((90.0 - LAT_TOP) / CELL_DEG))
    r1 = int(round((90.0 - LAT_BOTTOM) / CELL_DEG)) + 1
    crop = grid[r0:r1, :].copy()
    return np.clip(np.rint(crop), MIN_ELEV, MAX_ELEV).astype('<i2')


def row_area_km2(rows):
    """每行单格面积（km²）：R²·Δλ·Δφ·cos(lat)。"""
    lat = LAT_TOP - (np.arange(rows) + 0.5) * CELL_DEG
    d = math.radians(CELL_DEG)
    return (EARTH_R_KM * d) ** 2 * np.cos(np.radians(lat))


def build_stats(elev, areas):
    """按 1 米分辨率统计面积-高程直方图与累计面积（km²）。"""
    flat = elev.ravel().astype(np.int32) - MIN_ELEV
    w = np.broadcast_to(areas[:, None], elev.shape).ravel()
    n = MAX_ELEV - MIN_ELEV + 1
    hist = np.bincount(flat, weights=w, minlength=n)[:n]
    # cum_above[i] = 高程 >= (MIN_ELEV + i) 的总面积，i 取值 0..n
    cum_above = np.zeros(n + 1, dtype=np.float64)
    cum_above[n] = 0.0
    for i in range(n - 1, -1, -1):
        cum_above[i] = cum_above[i + 1] + hist[i]
    # 地表总面积（整球，按全 1081 行折算）用于核对
    full_lat = 90.0 - (np.arange(NROWS) + 0.5) * CELL_DEG
    d = math.radians(CELL_DEG)
    earth_area = float(((EARTH_R_KM * d) ** 2 * np.cos(np.radians(full_lat))).sum() * NCOLS)
    return hist, cum_above, earth_area


def hypsometry(hist, lo=-150, hi=100):
    """给前端画面积-高程曲线用：每 1 米 bin 的陆地/陆架面积（km²）。"""
    return [round(float(hist[v - MIN_ELEV]), 3) for v in range(lo, hi + 1)]


STOPS = [
    {
        'id': 'lgm', 'level': -120, 'era': '约 2.1 万年前', 'name': '末次冰盛期',
        'short': '冰川极盛，海面比今日低约 120 米',
        'desc': '大量海水被锁在北美、欧洲与亚洲的巨型冰盖里，全球海平面降到约 −120 米。今日浅海大陆架几乎全部出露，白令陆桥、巽他古陆与多格滩连成一片，人类与陆生动物得以跨海迁徙。',
        'tag': '海退',
    },
    {
        'id': 'bering', 'level': -60, 'era': '约 1.4 万年前', 'name': '冰消期 · 陆桥时代',
        'short': '冰盖开始消融，陆桥仍可通行',
        'desc': '气候转暖，海面快速回升至约 −60 米。白令陆桥、黄海与渤海陆架、台湾海峡仍然成陆，但多格滩与英吉利海峡古陆已开始被海水侵入。',
        'tag': '海退',
    },
    {
        'id': 'sunda', 'level': -40, 'era': '约 1.1 万年前', 'name': '新仙女木之后',
        'short': '东南亚古陆尚存，北美冰盖退却',
        'desc': '海面升至约 −40 米。巽他古陆把马来半岛、苏门答腊、爪哇与加里曼丹连为一体；萨胡尔古陆仍连接澳大利亚与新几内亚。',
        'tag': '海退',
    },
    {
        'id': 'dogger', 'level': -28, 'era': '约 9000 年前', 'name': '多格滩沉没',
        'short': '北海平原没入水下，不列颠成岛',
        'desc': '海面升到约 −28 米，连接英国与欧洲大陆的多格滩被淹没，英吉利海峡正式形成。这一时期全球海进速度极快，部分区域每百年上升超过一米。',
        'tag': '海退',
    },
    {
        'id': 'holocene', 'level': -10, 'era': '约 8000 年前', 'name': '全新世海进',
        'short': '现代海岸线轮廓基本成型',
        'desc': '海面距今日仅差约 10 米，各大洲海岸线已接近今天的形状，中国东部陆架、波斯湾与北海陆续被填满。',
        'tag': '海退',
    },
    {
        'id': 'now', 'level': 0, 'era': '1950—今', 'name': '现代基准',
        'short': '以当前平均海平面为 0 米',
        'desc': '1901—2018 年全球平均海平面已上升约 15—25 厘米；2013—2022 年的上升速率加快到约 4.6 毫米/年。本图以现代平均海平面作为 0 米基准。',
        'tag': '基准',
    },
    {
        'id': 'y2100', 'level': 1, 'era': '2100 年', 'name': '高排放情景',
        'short': 'IPCC AR6 SSP5-8.5 可能范围 0.65—1.01 米',
        'desc': '按 IPCC 第六次评估报告，高排放路径下 2100 年全球平均海平面较 1995—2014 年上升约 0.65—1.01 米。低平三角洲、珊瑚岛国与海堤以内的圩田首当其冲。',
        'tag': '海进',
    },
    {
        'id': 'greenland', 'level': 7, 'era': '千年尺度', 'name': '格陵兰冰盖全融',
        'short': '格陵兰冰盖海平面当量约 7.4 米',
        'desc': '若格陵兰冰盖全部消融，全球海平面将上升约 7.4 米。这不足以改写大陆轮廓，却足以重画三角洲、潟湖与低地大城市的边界。',
        'tag': '海进',
    },
    {
        'id': 'antarctic', 'level': 58, 'era': '万年尺度', 'name': '南极冰盖全融',
        'short': '南极冰盖海平面当量约 58 米',
        'desc': '南极冰盖储存着约 58 米的海平面当量。若与格陵兰及山地冰川一并消融，海平面将升高约 65 米——今日许多沿海平原与大陆架边缘都会成为新的海岸。',
        'tag': '海进',
    },
    {
        'id': 'allice', 'level': 65, 'era': '极端上限', 'name': '全球陆地冰尽融',
        'short': '格陵兰 + 南极 + 山地冰川合计约 65 米',
        'desc': '把地球上几乎所有陆地冰都换成海水，海平面约上升 65 米。这是本刻度盘的上限，用来理解地球历史上更温暖时期的海岸形态，并非本世纪的预测。',
        'tag': '海进',
    },
]

# 地标参考高程来自公开地理资料（非 10 弧分网格采样值），只用于地标状态判定；
# 地图底图的地形着色与统计则完全来自 ETOPO10 网格。
LANDMARKS = [
    {'id': 'beringia', 'name': '白令陆桥', 'en': 'Beringia', 'lon': -168.0, 'lat': 64.5, 'elev': -50,
     'kind': 'regression', 'era': '末次冰盛期—约 1.1 万年前',
     'desc': '西伯利亚与阿拉斯加之间曾是一片宽逾千公里的低缓陆桥，并非狭窄的「桥」。它让猛犸、骆驼与早期人类从亚洲进入美洲，约 1.1 万年前被海水彻底切断。'},
    {'id': 'doggerland', 'name': '多格滩', 'en': 'Doggerland', 'lon': 2.2, 'lat': 53.6, 'elev': -28,
     'kind': 'regression', 'era': '冰期—约 8000 年前',
     'desc': '今日北海中部曾连接不列颠岛与欧洲大陆，有河谷、湖泊与沼泽。约 8200 年前的一次海底滑坡与持续海进，让这片平原最终沉入北海。'},
    {'id': 'sundaland', 'name': '巽他古陆', 'en': 'Sundaland', 'lon': 108.0, 'lat': 1.5, 'elev': -40,
     'kind': 'regression', 'era': '末次冰盛期—约 9000 年前',
     'desc': '马来半岛、苏门答腊、爪哇与加里曼丹曾连成东南亚最大的陆地之一，面积比今天大出数倍；古河道如今成了南海与爪哇海海底的沉积带。'},
    {'id': 'sahul', 'name': '萨胡尔古陆', 'en': 'Sahul', 'lon': 135.0, 'lat': -5.0, 'elev': -45,
     'kind': 'regression', 'era': '末次冰盛期—约 8000 年前',
     'desc': '澳大利亚、新几内亚与塔斯马尼亚在冰期合为一块大陆。两岛之间今日的托雷斯海峡，当时只是一道需要渡海的浅水通道。'},
    {'id': 'yellowsea', 'name': '黄海—渤海陆架', 'en': 'Yellow Sea Shelf', 'lon': 122.0, 'lat': 35.0, 'elev': -55,
     'kind': 'regression', 'era': '末次冰盛期—约 9000 年前',
     'desc': '黄海与渤海平均水深不足 60 米，冰期大面积成陆。黄河、长江曾继续向东延伸，越过今日海岸线，在低平原上留下古河道与泥炭层。'},
    {'id': 'taiwan', 'name': '中国台湾海峡陆桥', 'en': 'Taiwan Strait Land Bridge', 'lon': 119.5, 'lat': 24.0, 'elev': -45,
     'kind': 'regression', 'era': '末次冰盛期—约 1 万年前',
     'desc': '台湾海峡平均水深约 60 米，海面降到 −45 米以下时，中国台湾岛与福建之间露出连续陆架，是冰期动物与古人类南迁的通道之一。'},
    {'id': 'english', 'name': '英吉利海峡古陆', 'en': 'English Channel Plain', 'lon': -1.5, 'lat': 50.3, 'elev': -30,
     'kind': 'regression', 'era': '冰期—约 8000 年前',
     'desc': '今日英吉利海峡在冰期是一片向东接入北欧平原的低地，塞纳河与泰晤士河曾汇流于此；海进把它变成分隔不列颠与欧陆的水道。'},
    {'id': 'persian', 'name': '波斯湾古平原', 'en': 'Persian Gulf Plain', 'lon': 50.5, 'lat': 27.0, 'elev': -35,
     'kind': 'regression', 'era': '冰期—约 9000 年前',
     'desc': '波斯湾平均水深约 50 米，冰期几乎完全出露为干旱平原，两河流域的古河道一路向东南延伸至今日霍尔木兹海峡附近。'},
    {'id': 'netherlands', 'name': '荷兰低地', 'en': 'Dutch Lowlands', 'lon': 4.9, 'lat': 52.2, 'elev': 2,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '荷兰约四分之一的国土低于海平面，靠海堤、沙丘与三角洲工程守护。海平面每上升 1 米，都意味着更高的堤防标准与更持续的排水压力。'},
    {'id': 'ganges', 'name': '恒河—布拉马普特拉三角洲', 'en': 'Ganges-Brahmaputra Delta', 'lon': 90.3, 'lat': 22.4, 'elev': 2,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '世界最大的三角洲，大片地区海拔仅 1—3 米。海平面上升叠加地面沉降与孟加拉湾气旋风暴潮，使咸水入侵与洪涝风险同步放大。'},
    {'id': 'shanghai', 'name': '上海长江三角洲', 'en': 'Yangtze Delta · Shanghai', 'lon': 121.47, 'lat': 31.23, 'elev': 4,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '长江泥沙堆积出的冲积低平原，大部分地面海拔 2—5 米，且存在地面沉降。海平面上升会抬高风暴潮水位，并推动咸潮沿江上溯。'},
    {'id': 'pearl', 'name': '珠江三角洲', 'en': 'Pearl River Delta', 'lon': 113.4, 'lat': 22.8, 'elev': 3,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '河网密集的冲积低地，地势低平、人口与产业高度集聚；海平面上升与上游来水变化共同影响排涝与咸潮边界。'},
    {'id': 'florida', 'name': '佛罗里达半岛', 'en': 'Florida Peninsula', 'lon': -80.4, 'lat': 26.5, 'elev': 2,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '低平的石灰岩半岛，渗透性强、地下淡水与海水相邻。南部大沼泽与沿岸城市对几米以内的海平面变化格外敏感。'},
    {'id': 'maldives', 'name': '马尔代夫', 'en': 'Maldives', 'lon': 73.2, 'lat': 3.2, 'elev': 1.5,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '由低平珊瑚环礁组成的岛国，平均海拔约 1.5 米。上升 1 米就会让多数居住岛屿在风暴潮与浪涌面前失去缓冲。'},
    {'id': 'venice', 'name': '威尼斯潟湖', 'en': 'Venice Lagoon', 'lon': 12.33, 'lat': 45.44, 'elev': 1,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '历史城区平均海拔约 1 米，几个世纪以来反复应对高潮水位（acqua alta）；MOSE 活动闸门即为此而建。'},
    {'id': 'nile', 'name': '尼罗河三角洲', 'en': 'Nile Delta', 'lon': 31.2, 'lat': 31.0, 'elev': 2,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '地势极平缓的扇形冲积平原，海拔多在 1—3 米。海平面上升会推动土壤盐渍化与海岸侵蚀，并加大排水难度。'},
    {'id': 'tuvalu', 'name': '图瓦卢', 'en': 'Tuvalu', 'lon': 179.2, 'lat': -8.5, 'elev': 2,
     'kind': 'transgression', 'era': '现代—2100 年',
     'desc': '太平洋最低平的岛国之一，最高点不足 5 米，淡水资源与可居住面积都直接受海平面与风暴潮制约。'},
]


# 英文站（?lang=en）用的动态数据文案，按 id 关联，避免仅靠 DOM 子串替换。
EN_STOPS = {
    'lgm': {
        'name': 'Last Glacial Maximum', 'era': '~21,000 years ago',
        'short': 'Ice sheets at their peak, sea level ~120 m lower',
        'desc': 'Large volumes of seawater were locked in the great ice sheets of North America, Europe and Asia, lowering global sea level to about −120 m. Today’s shallow continental shelves were almost entirely dry land: Beringia, Sundaland and Doggerland joined regions now separated by sea, allowing humans and land animals to migrate across.',
    },
    'bering': {
        'name': 'Deglaciation · Land-Bridge Era', 'era': '~14,000 years ago',
        'short': 'Ice sheets begin melting; land bridges still open',
        'desc': 'As the climate warmed, sea level rose rapidly to about −60 m. Beringia, the Yellow Sea–Bohai shelf and the Taiwan Strait were still dry land, while Doggerland and the English Channel plain were already being invaded by the sea.',
    },
    'sunda': {
        'name': 'After the Younger Dryas', 'era': '~11,000 years ago',
        'short': 'Southeast Asian palaeolandmasses remain',
        'desc': 'Sea level reached about −40 m. Sundaland still joined the Malay Peninsula, Sumatra, Java and Borneo into one vast landmass, while Sahul connected Australia and New Guinea.',
    },
    'dogger': {
        'name': 'Drowning of Doggerland', 'era': '~9,000 years ago',
        'short': 'North Sea plain vanishes; Britain becomes an island',
        'desc': 'At about −28 m, the North Sea plain connecting Britain to continental Europe was submerged and the English Channel took shape. Sea level was rising extremely fast during this phase, in some regions more than a metre per century.',
    },
    'holocene': {
        'name': 'Holocene Transgression', 'era': '~8,000 years ago',
        'short': 'Modern coastal outline takes shape',
        'desc': 'Only about 10 m below today’s level, the continents’ coastlines already closely resembled their present shapes, while the East China Sea shelf, the Persian Gulf and the North Sea were gradually filled.',
    },
    'now': {
        'name': 'Modern Baseline', 'era': '1950–present',
        'short': 'Present mean sea level = 0 m',
        'desc': 'Global mean sea level rose about 15–25 cm from 1901 to 2018, and the rate accelerated to roughly 4.6 mm/yr in 2013–2022. This map uses the modern mean sea level as its 0 m baseline.',
    },
    'y2100': {
        'name': 'High-Emissions Scenario', 'era': 'Year 2100',
        'short': 'IPCC AR6 SSP5-8.5 likely range 0.65–1.01 m',
        'desc': 'Under the IPCC Sixth Assessment Report’s high-emissions pathway, global mean sea level is projected to rise about 0.65–1.01 m by 2100 relative to 1995–2014. Low-lying deltas, coral atoll nations and reclaimed polders face the earliest impacts.',
    },
    'greenland': {
        'name': 'Greenland Ice Sheet Melted', 'era': 'Millennial scale',
        'short': 'Greenland holds ~7.4 m of sea-level equivalent',
        'desc': 'If the Greenland ice sheet melted entirely, global sea level would rise about 7.4 m. That is not enough to redraw continental outlines, but it would reshape deltas, lagoons and the boundaries of low-lying coastal cities.',
    },
    'antarctic': {
        'name': 'Antarctic Ice Sheet Melted', 'era': 'Multi-millennial scale',
        'short': 'Antarctica holds ~58 m of sea-level equivalent',
        'desc': 'The Antarctic ice sheet holds about 58 m of sea-level equivalent. Together with Greenland and mountain glaciers, complete melt would raise the sea roughly 65 m — turning many present-day coastal plains and shelf margins into new coastlines.',
    },
    'allice': {
        'name': 'All Land Ice Melted', 'era': 'Extreme upper bound',
        'short': 'Greenland + Antarctica + glaciers ≈ 65 m',
        'desc': 'Converting nearly all of Earth’s land ice into seawater would raise sea level by about 65 m. This is the upper bound of the dial, useful for understanding warmer periods in Earth history rather than a 21st-century forecast.',
    },
}

EN_LANDMARKS = {
    'beringia': ('~21,000–11,000 years ago', 'Between Siberia and Alaska lay a lowland plain more than a thousand kilometres wide, not a narrow "bridge". It let mammoths, camels and early humans move from Asia into the Americas before rising seas severed it about 11,000 years ago.'),
    'doggerland': ('Ice Age – ~8,000 years ago', 'The floor of today’s North Sea was once a rolling plain with river valleys, lakes and marshes linking Britain to continental Europe. A submarine landslide around 8,200 years ago and continuing sea rise finally drowned it.'),
    'sundaland': ('LGM – ~9,000 years ago', 'The Malay Peninsula, Sumatra, Java and Borneo formed one of Southeast Asia’s largest landmasses, several times larger than today; ancient river channels now lie buried on the floor of the South China and Java Seas.'),
    'sahul': ('LGM – ~8,000 years ago', 'Australia, New Guinea and Tasmania were joined into a single continent during the Ice Age. Today’s Torres Strait was then a shallow crossing that humans still had to navigate by boat.'),
    'yellowsea': ('LGM – ~9,000 years ago', 'The Yellow Sea and Bohai Sea average less than 60 m in depth and were largely dry land during the Ice Age. The Yellow and Yangtze rivers extended far beyond today’s coastline across low plains, leaving buried palaeochannels and peat layers.'),
    'taiwan': ('LGM – ~10,000 years ago', 'The Taiwan Strait averages about 60 m deep. Once sea level fell below −45 m, a continuous shelf connected Taiwan, China, with Fujian on the mainland, forming a migration route for Ice Age animals and humans.'),
    'english': ('Ice Age – ~8,000 years ago', 'The English Channel was once a low plain opening into the North European plain, where the Seine and Thames once converged. Transgression turned it into a waterway separating Britain from continental Europe.'),
    'persian': ('Ice Age – ~9,000 years ago', 'The Persian Gulf averages about 50 m deep and was almost completely dry during the Ice Age, an arid plain across which Mesopotamian river channels ran southeast toward the Strait of Hormuz.'),
    'netherlands': ('Present – 2100', 'About a quarter of the Netherlands lies below sea level, protected by dunes, dikes and Delta Works. Each metre of sea-level rise demands higher defences and more continuous pumping.'),
    'ganges': ('Present – 2100', 'The world’s largest delta has vast areas only 1–3 m above sea level. Sea-level rise, combined with land subsidence and Bay of Bengal cyclones, amplifies saltwater intrusion and flood risk.'),
    'shanghai': ('Present – 2100', 'An alluvial plain built by Yangtze sediment, with most ground at 2–5 m elevation and some land subsidence. Sea-level rise lifts storm-surge water levels and pushes saltwater further upstream.'),
    'pearl': ('Present – 2100', 'A densely networked alluvial lowland with concentrated population and industry; rising seas interact with upstream flow to shift drainage and saltwater boundaries.'),
    'florida': ('Present – 2100', 'A flat limestone peninsula where freshwater and seawater meet underground. The southern Everglades and coastal cities are especially sensitive to changes of only a few metres.'),
    'maldives': ('Present – 2100', 'A nation of low coral atolls averaging about 1.5 m above sea level. A one-metre rise leaves most inhabited islands with little buffer against storm waves and swash.'),
    'venice': ('Present – 2100', 'The historic centre averages about 1 m above sea level and has battled high water (acqua alta) for centuries; the MOSE movable barriers were built for this purpose.'),
    'nile': ('Present – 2100', 'A very gently sloping fan-shaped alluvial plain, mostly 1–3 m above sea level. Rising seas drive soil salinisation, coastal erosion and harder drainage.'),
    'tuvalu': ('Present – 2100', 'One of the flattest island nations on Earth, with a highest point under 5 m; freshwater lenses and habitable land are directly constrained by sea level and storm surge.'),
}


def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


def render_cover(elev, areas, path):
    """2400×1350 分屏封面：左 −120 m 冰期世界 / 右 +7 m 格陵兰全融。"""
    W, H = 2400, 1350
    img = Image.new('RGB', (W, H), (7, 15, 26))
    draw = ImageDraw.Draw(img)
    rows, cols = elev.shape
    # 世界地图绘制区（上下留出标题与图注）
    mx, my, mw, mh = 60, 250, 2280, 900
    half = mw // 2

    def palette(v, sl):
        if v > sl:
            t = min(1.0, max(0.0, v / 3200.0))
            if v < 80:
                a, b = (52, 92, 69), (108, 132, 82)
                f = v / 80.0
            elif v < 600:
                a, b = (108, 132, 82), (168, 146, 92)
                f = (v - 80) / 520.0
            elif v < 2000:
                a, b = (168, 146, 92), (132, 106, 84)
                f = (v - 600) / 1400.0
            else:
                a, b = (132, 106, 84), (232, 232, 226)
                f = min(1.0, (v - 2000) / 2200.0)
            return tuple(int(a[i] + (b[i] - a[i]) * f) for i in range(3))
        depth = min(1.0, max(0.0, (sl - v) / 5000.0))
        a, b = (26, 118, 150), (7, 22, 52)
        return tuple(int(a[i] + (b[i] - a[i]) * (depth ** 0.55)) for i in range(3))

    for side, sl in enumerate([-120, 7]):
        ox = mx + side * half
        sw, sh = half - 12, mh
        small = Image.new('RGB', (cols, rows))
        px = small.load()
        for r in range(rows):
            for c in range(cols):
                v = int(elev[r, c])
                col = palette(v, sl)
                if sl < 0 and v <= 0 and v > sl:
                    # 海退新露出的陆架：暖沙金
                    col = (196, 156, 96)
                elif sl > 0 and v > 0 and v <= sl:
                    # 海进新淹没区：亮青
                    col = (56, 214, 226)
                px[c, r] = col
        # 用今日海岸线 (0 m) 画淡白参考线
        for r in range(rows - 1):
            for c in range(cols - 1):
                a, b, d, e_ = elev[r, c], elev[r, c + 1], elev[r + 1, c], elev[r + 1, c + 1]
                if (a > 0) != (b > 0) or (a > 0) != (d > 0) or (e_ > 0) != (b > 0):
                    px[c, r] = (225, 238, 244)
        resized = small.resize((sw, sh), Image.Resampling.LANCZOS)
        img.paste(resized, (ox, my))
        draw.rectangle([ox, my, ox + sw, my + sh], outline=(62, 90, 112), width=2)

    f_title = font('/System/Library/Fonts/STHeiti Medium.ttc', 72)
    f_sub = font('/System/Library/Fonts/Hiragino Sans GB.ttc', 30)
    f_small = font('/System/Library/Fonts/Hiragino Sans GB.ttc', 26)
    f_badge = font('/System/Library/Fonts/STHeiti Medium.ttc', 34)
    draw.text((60, 70), '全球海平面升降地图', font=f_title, fill=(238, 244, 248))
    draw.text((64, 170), '从冰期陆桥到未来海岸 · 一张会涨落的地球水位图', font=f_sub, fill=(140, 176, 196))
    draw.rectangle((mx + 26, my + 26, mx + 410, my + 86), fill=(7, 15, 26))
    draw.text((mx + 44, my + 36), '−120 m · 末次冰盛期', font=f_badge, fill=(224, 184, 112))
    draw.rectangle((mx + half + 26, my + 26, mx + half + 450, my + 86), fill=(7, 15, 26))
    draw.text((mx + half + 44, my + 36), '+7 m · 格陵兰全融', font=f_badge, fill=(92, 222, 232))
    draw.text((64, H - 74), '数据源：NOAA ETOPO1（10 弧分）· 金色＝海退新露出的大陆架 · 青色＝海进新增淹没区 · 白线＝现代海岸线',
              font=f_small, fill=(132, 158, 176))
    img.save(path, 'JPEG', quality=90, optimize=True)
    print(f'封面 -> {path} ({os.path.getsize(path)//1024} KB)')


def main():
    os.makedirs(DATA, exist_ok=True)
    elev = fetch_grid()
    rows, cols = elev.shape
    assert rows == 877 and cols == 2161
    areas = row_area_km2(rows)
    hist, cum_above, earth_area = build_stats(elev, areas)
    land_now = float(cum_above[-MIN_ELEV + 1])
    print(f'网格 {cols}×{rows}，地球总面积校验 {earth_area/1e6:.2f} Mkm²，现代陆地 {land_now/1e6:.2f} Mkm²')

    # 二进制网格
    zpath = os.path.join(DATA, 'elev.bin.z')
    blob = zlib.compress(elev.tobytes(), 9)
    open(zpath, 'wb').write(blob)
    print(f'elev.bin.z -> {len(blob)/1024:.0f} KB（原始 {elev.nbytes/1024:.0f} KB）')

    # 把各水位下的关键面积统计预计算进 meta，前端可直接展示也可自行实时算
    stats = {}
    for sl in [-120, -60, -40, -28, -10, 0, 1, 7, 58, 65]:
        idx = int(round(max(MIN_ELEV, min(MAX_ELEV, sl)))) - MIN_ELEV + 1
        area = float(cum_above[idx])
        stats[str(sl)] = {
            'landKm2': round(area, 1),
            'deltaKm2': round(area - land_now, 1),
        }

    for s in STOPS:
        s.update({f'en{k[0].upper()}{k[1:]}': v for k, v in EN_STOPS[s['id']].items()})
    for lm in LANDMARKS:
        lm['enEra'], lm['enDesc'] = EN_LANDMARKS[lm['id']]

    meta = {
        'title': '全球海平面升降地图 · 从冰期陆桥到未来海岸',
        'grid': {
            'ncols': cols, 'nrows': rows, 'cellDeg': CELL_DEG,
            'lon0': -180.0, 'lat0': LAT_TOP,
            'minElev': MIN_ELEV, 'maxElev': MAX_ELEV,
            'encoding': 'int16le + zlib(deflate), row-major, north->south',
            'bytes': len(blob),
        },
        'source': {
            'name': 'NOAA ETOPO1（经 10 弧分中值滤波的 ETOPO10 冰面高程版）',
            'url': 'https://www.ncei.noaa.gov/products/etopo-global-relief-model',
            'license': 'Public Domain',
            'resolution': '10 弧分（赤道约 18.5 km）',
            'note': '采用「浴缸模型」：把全球海平面整体升降后与网格高程比较，不计算地壳回弹、地面沉降、冰盖重力效应、海堤与风暴潮；适合全球与大陆尺度直觉，不代表局地精确淹没范围。网格纬度范围为 84°N—62°S，面积统计不含南极洲，因此「现代陆地」约 134.3 百万 km²（全球含南极约 148.9 百万 km²）。',
        },
        'earthAreaMkm2': round(earth_area / 1e6, 3),
        'landNowMkm2': round(land_now / 1e6, 3),
        'hypsometry': {'lo': -150, 'hi': 100, 'perMeterKm2': hypsometry(hist)},
        'cumAboveMkm2': [round(float(v) / 1e6, 5) for v in cum_above[::1]],
        'cumAboveLo': MIN_ELEV,
        'stats': stats,
        'stops': STOPS,
        'landmarks': LANDMARKS,
    }
    mpath = os.path.join(DATA, 'meta.json')
    with open(mpath, 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False, separators=(',', ':'))
    print(f'meta.json -> {os.path.getsize(mpath)/1024:.0f} KB')

    render_cover(elev, areas, os.path.join(OUT, 'vizmap-sea-level-dial-cover.jpg'))


if __name__ == '__main__':
    main()
