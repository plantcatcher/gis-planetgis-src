# -*- coding: utf-8 -*-
"""us-national-forests（美国国家森林分布地图）数据构建 / 校验 / 封面。

口径：
  - 边界底本：USDA Forest Service 企业数据仓库（EDW）Automated Lands Program
    `S_USA.BdyAdm_LSRS_AdministrativeForest`（AdministrativeForest，现行行政管理单元），
    通过 Esri 官方联邦数据镜像 EDW_ForestSystemBoundaries 的托管副本获取（WGS84）。
    112 个行政管理单元对应 USFS 官网口径的 154 座国家森林 + 20 处国家草原。
  - `gis_acres` 为 USFS 用 NAD83 Albers 等积投影计算的行政单元边界面积（英亩），
    边界内包含非林务局所有的插花地，故大于「国家森林系统用地」净面积（约 1.93 亿英亩）。
  - 州界底本：复用站内 public/maps/us-rivers/data/states.geojson（51 个州/特区，WGS84）；
    各单元所属州按几何相交面积由大到小计算，取占比 ≥ 1% 的州。

用法：
  python3 scripts/build_us_national_forests.py            # 重建数据 + 封面
  python3 scripts/build_us_national_forests.py --check    # 只做一致性校验
"""
import argparse
import json
import math
import os
import sys
import urllib.request
from collections import Counter

from shapely.geometry import MultiPolygon, Polygon, mapping, shape
from shapely.validation import make_valid

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'maps', 'us-national-forests')
DATA = os.path.join(OUT, 'data')
STATES_SRC = os.path.join(ROOT, 'public', 'maps', 'us-rivers', 'data', 'states.geojson')
RAW_URL = (
    'https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/'
    'Administrative_Forest_Boundaries/FeatureServer/0/query'
    '?where=1%3D1&outFields=*&returnGeometry=true&outSR=4326'
    '&maxAllowableOffset=0.02&geometryPrecision=3&f=geojson'
)
CACHE_DIR = os.environ.get('REF_CACHE', '/tmp/geodata/us-national-forests')
RAW_FILE = os.path.join(CACHE_DIR, 'raw.geojson')

# ── 林务局九大区（Region 7 已撤销并归入其他区）──────────────────────────
REGIONS = {
    '01': {
        'zh': '北部区', 'en': 'Northern Region', 'ja': '北部地域', 'ko': '북부 지역',
        'hq': '蒙大拿州米苏拉', 'color': '#4FA8D8',
        'desc': '落基山北段与爱达荷狭地，冰川、高山湖泊与针叶林连片，是北美灰狼与麋鹿的核心栖息地。',
        'descEn': 'Northern Rockies and the Idaho Panhandle: glaciers, alpine lakes and conifer forests, core habitat for gray wolves and elk.',
    },
    '02': {
        'zh': '落基山区', 'en': 'Rocky Mountain Region', 'ja': 'ロッキー山地域', 'ko': '록키산 지역',
        'hq': '科罗拉多州莱克伍德', 'color': '#E8A44B',
        'desc': '从大平原边缘一路抬升到科罗拉多高原，涵盖黑山、药弓山与怀特河，高山草甸与峡谷交错。',
        'descEn': 'From the Great Plains edge to the Colorado Plateau, spanning the Black Hills, Medicine Bow and White River ranges.',
    },
    '03': {
        'zh': '西南区', 'en': 'Southwestern Region', 'ja': '南西部地域', 'ko': '남서부 지역',
        'hq': '新墨西哥州阿尔伯克基', 'color': '#DF6B54',
        'desc': '索诺兰沙漠与科罗拉多高原交汇，仙人掌、峡谷松与峡谷地貌并存，是本土最具荒漠色彩的国家森林群。',
        'descEn': 'Where the Sonoran Desert meets the Colorado Plateau: saguaro, pinyon-juniper woodland and red-rock canyons.',
    },
    '04': {
        'zh': '山间区', 'en': 'Intermountain Region', 'ja': '山間地域', 'ko': '산간 지역',
        'hq': '犹他州奥格登', 'color': '#9A82D6',
        'desc': '大盆地与大盐湖周边的褶皱山脉，内华达州的山脉「岛屿」与爱达荷、犹他的高山河谷相间。',
        'descEn': 'Ranges around the Great Basin and Great Salt Lake, with sky-island forests in Nevada and high valleys in Idaho and Utah.',
    },
    '05': {
        'zh': '太平洋西南区', 'en': 'Pacific Southwest Region', 'ja': '太平洋南西部地域', 'ko': '태평양 남서부 지역',
        'hq': '加利福尼亚州瓦列霍', 'color': '#3BBE9C',
        'desc': '加州与太浩湖流域，内华达山脉西坡的巨杉、红杉与地中海式硬叶林，紧邻人口稠密的西海岸城市群。',
        'descEn': 'California and the Tahoe Basin: giant sequoias, coastal redwoods and Mediterranean chaparral beside major West Coast cities.',
    },
    '06': {
        'zh': '太平洋西北区', 'en': 'Pacific Northwest Region', 'ja': '太平洋北西部地域', 'ko': '태평양 북서부 지역',
        'hq': '俄勒冈州波特兰', 'color': '#76C46E',
        'desc': '喀斯喀特与海岸山脉的温带雨林带，降水丰沛、树龄古老，是北美木材与鲑鱼流域的重心。',
        'descEn': 'Temperate rainforests of the Cascades and Coast Ranges: old-growth conifers, abundant rainfall and salmon watersheds.',
    },
    '08': {
        'zh': '南部区', 'en': 'Southern Region', 'ja': '南部地域', 'ko': '남부 지역',
        'hq': '佐治亚州亚特兰大', 'color': '#E084B4',
        'desc': '阿巴拉契亚南段至墨西哥湾沿岸，松林、硬木林与河滩湿地交错，还包含波多黎各的埃尔云克热带雨林。',
        'descEn': 'Southern Appalachians to the Gulf Coast: pine and hardwood forest, bottomland wetlands, plus tropical El Yunque in Puerto Rico.',
    },
    '09': {
        'zh': '东部区', 'en': 'Eastern Region', 'ja': '東部地域', 'ko': '동부 지역',
        'hq': '威斯康星州密尔沃基', 'color': '#C9C35B',
        'desc': '五大湖与阿巴拉契亚北段，冰蚀湖泊、北方硬木林和再生次生林密集，是人口密集区的近郊休憩腹地。',
        'descEn': 'Great Lakes and northern Appalachians: glacial lakes, northern hardwoods and regrowing second-growth forest near major cities.',
    },
    '10': {
        'zh': '阿拉斯加区', 'en': 'Alaska Region', 'ja': 'アラスカ地域', 'ko': '알래스카 지역',
        'hq': '阿拉斯加州朱诺', 'color': '#6BD8E8',
        'desc': '通加斯与楚加奇两座巨型海岸森林，占据全美国家森林面积的三分之一以上，以温带雨林、冰川与鲑鱼河流闻名。',
        'descEn': 'Tongass and Chugach, two giant coastal forests holding over a third of all US national forest area: temperate rainforest, glaciers and salmon rivers.',
    },
}

# ── 112 个行政管理单元中文译名（与 USFS FORESTNAME 精确对应）────────────
ZH_NAMES = {
    'Beaverhead-Deerlodge National Forest': '比弗黑德-迪尔洛奇国家森林',
    'Bitterroot National Forest': '比特鲁特国家森林',
    'Custer Gallatin National Forest': '卡斯特-加拉廷国家森林',
    'Dakota Prairie Grasslands': '达科他草原国家草原',
    'Flathead National Forest': '弗拉特黑德国家森林',
    'Helena-Lewis and Clark National Forest': '海伦娜-刘易斯与克拉克国家森林',
    'Idaho Panhandle National Forests': '爱达荷狭地国家森林',
    'Kootenai National Forest': '库特奈国家森林',
    'Lolo National Forest': '洛洛国家森林',
    'Nez Perce-Clearwater National Forest': '内兹佩尔塞-清水河国家森林',
    'Arapaho and Roosevelt National Forests': '阿拉帕霍与罗斯福国家森林',
    'Bighorn National Forest': '比格霍恩国家森林',
    'Black Hills National Forest': '黑山国家森林',
    'Grand Mesa, Uncompahgre and Gunnison National Forests': '大梅萨-安孔帕格雷-甘尼森国家森林',
    'Medicine Bow-Routt National Forest': '药弓-劳特国家森林',
    'Nebraska National Forest': '内布拉斯加国家森林',
    'Pike and San Isabel National Forests': '派克与圣伊莎贝尔国家森林',
    'Rio Grande National Forest': '里奥格兰德国家森林',
    'San Juan National Forest': '圣胡安国家森林',
    'Shoshone National Forest': '肖肖尼国家森林',
    'White River National Forest': '怀特河国家森林',
    'Apache-Sitgreaves National Forests': '阿帕奇-西特格里夫斯国家森林',
    'Carson National Forest': '卡森国家森林',
    'Cibola National Forest': '西博拉国家森林',
    'Coconino National Forest': '科科尼诺国家森林',
    'Coronado National Forest': '科罗纳多国家森林',
    'Gila National Forest': '希拉国家森林',
    'Kaibab National Forest': '凯巴布国家森林',
    'Lincoln National Forest': '林肯国家森林',
    'Prescott National Forest': '普雷斯科特国家森林',
    'Santa Fe National Forest': '圣菲国家森林',
    'Tonto National Forest': '通托国家森林',
    'Ashley National Forest': '阿什利国家森林',
    'Boise National Forest': '博伊西国家森林',
    'Bridger-Teton National Forest': '布里杰-蒂顿国家森林',
    'Caribou-Targhee National Forest': '驯鹿-塔尔吉国家森林',
    'Dixie National Forest': '迪克西国家森林',
    'Fishlake National Forest': '菲什莱克国家森林',
    'Humboldt-Toiyabe National Forest': '洪堡-托伊亚比国家森林',
    'Manti-La Sal National Forest': '曼蒂-拉萨尔国家森林',
    'Payette National Forest': '佩耶特国家森林',
    'Salmon-Challis National Forest': '萨蒙-查利斯国家森林',
    'Sawtooth National Forest': '锯齿山国家森林',
    'Uinta-Wasatch-Cache National Forest': '尤因塔-瓦萨奇-卡什国家森林',
    'Angeles National Forest': '安赫莱斯国家森林',
    'Cleveland National Forest': '克利夫兰国家森林',
    'Eldorado National Forest': '埃尔多拉多国家森林',
    'Inyo National Forest': '因约国家森林',
    'Klamath National Forest': '克拉马斯国家森林',
    'Lake Tahoe Basin Management Unit': '太浩湖流域管理区',
    'Lassen National Forest': '拉森国家森林',
    'Los Padres National Forest': '洛斯帕德雷斯国家森林',
    'Mendocino National Forest': '门多西诺国家森林',
    'Modoc National Forest': '莫多克国家森林',
    'Plumas National Forest': '普卢马斯国家森林',
    'San Bernardino National Forest': '圣贝纳迪诺国家森林',
    'Sequoia National Forest': '红杉国家森林',
    'Shasta-Trinity National Forest': '沙斯塔-特里尼蒂国家森林',
    'Sierra National Forest': '内华达山脉国家森林',
    'Six Rivers National Forest': '六河国家森林',
    'Stanislaus National Forest': '斯坦尼斯劳斯国家森林',
    'Tahoe National Forest': '太浩国家森林',
    'Columbia River Gorge National Scenic Area': '哥伦比亚河峡谷国家风景区',
    'Colville National Forest': '科尔维尔国家森林',
    'Deschutes National Forest': '德舒特国家森林',
    'Fremont-Winema National Forest': '弗里蒙特-威尼马国家森林',
    'Gifford Pinchot National Forest': '吉福德·平肖国家森林',
    'Malheur National Forest': '马尔赫尔国家森林',
    'Mt. Baker-Snoqualmie National Forest': '贝克山-斯诺夸尔米国家森林',
    'Mt. Hood National Forest': '胡德山国家森林',
    'Ochoco National Forest': '奥乔科国家森林',
    'Okanogan-Wenatchee National Forest': '奥卡诺根-韦纳奇国家森林',
    'Olympic National Forest': '奥林匹克国家森林',
    'Rogue River-Siskiyou National Forests': '罗格河-锡斯基尤国家森林',
    'Siuslaw National Forest': '修斯劳国家森林',
    'Umatilla National Forest': '乌马蒂拉国家森林',
    'Umpqua National Forest': '安普夸国家森林',
    'Wallowa-Whitman National Forest': '瓦洛瓦-惠特曼国家森林',
    'Willamette National Forest': '威拉米特国家森林',
    'Chattahoochee-Oconee National Forests': '查塔胡奇-奥科尼国家森林',
    'Cherokee National Forest': '切罗基国家森林',
    'Daniel Boone National Forest': '丹尼尔·布恩国家森林',
    'El Yunque National Forest': '埃尔云克国家森林',
    'Francis Marion and Sumter National Forests': '弗朗西斯·马里昂与萨姆特国家森林',
    'George Washington and Jefferson National Forest': '乔治·华盛顿与杰斐逊国家森林',
    'Kisatchie National Forest': '基萨奇国家森林',
    'Land Between the Lakes National Recreation Area': '湖间地带国家游憩区',
    'National Forests in Alabama': '亚拉巴马国家森林群',
    'National Forests in Florida': '佛罗里达国家森林群',
    'National Forests in Mississippi': '密西西比国家森林群',
    'National Forests in North Carolina': '北卡罗来纳国家森林群',
    'National Forests in Texas': '得克萨斯国家森林群',
    'Ouachita National Forest': '沃希托国家森林',
    'Ozark-St. Francis National Forest': '奥扎克-圣弗朗西斯国家森林',
    'Savannah River Site': '萨凡纳河场区',
    'Allegheny National Forest': '阿勒格尼国家森林',
    'Chequamegon-Nicolet National Forest': '奇夸梅贡-尼科莱特国家森林',
    'Chippewa National Forest': '奇珀瓦国家森林',
    'Green Mountain and Finger Lakes National Forests': '绿山与五指湖国家森林',
    'Hiawatha National Forest': '海华沙国家森林',
    'Hoosier National Forest': '胡西尔国家森林',
    'Huron-Manistee National Forest': '休伦-马尼斯蒂国家森林',
    'Mark Twain National Forest': '马克·吐温国家森林',
    'Midewin National Tallgrass Prairie': '米德温国家高草草原',
    'Monongahela National Forest': '莫农加希拉国家森林',
    'Ottawa National Forest': '渥太华国家森林',
    'Shawnee National Forest': '肖尼国家森林',
    'Superior National Forest': '苏必利尔国家森林',
    'Wayne National Forest': '韦恩国家森林',
    'White Mountain National Forest': '白山国家森林',
    'Chugach National Forest': '楚加奇国家森林',
    'Tongass National Forest': '通加斯国家森林',
}

# ── 代表性单元的看点短注（中英）─────────────────────────────────────────
NOTES = {
    'Tongass National Forest': ('全美面积最大的国家森林，阿拉斯加东南部的温带雨林与峡湾由数千座岛屿组成，保留着大片原始老林。',
                                'The largest US national forest: a temperate rainforest of fjords and thousands of islands in southeast Alaska.'),
    'Chugach National Forest': ('全美第二大国家森林，环绕威廉王子湾与库克湾，冰川、海岸与黑色沙滩并列。',
                                'The second-largest national forest, encircling Prince William Sound with glaciers and black-sand beaches.'),
    'Humboldt-Toiyabe National Forest': ('本土面积最大的国家森林，从内华达州荒漠山脉一直延伸到加州与犹他州边界。',
                                         'The largest national forest in the contiguous US, stretching across Nevada desert ranges into California and Utah.'),
    'Salmon-Challis National Forest': ('爱达荷州中部的锯齿山与萨蒙河峡谷，是著名的荒野与鲑鱼产卵地。',
                                       'Central Idaho’s Sawtooth peaks and Salmon River canyon, renowned for wilderness and salmon spawning.'),
    'Nez Perce-Clearwater National Forest': ('爱达荷州北部，清水河与内兹佩尔塞历史路径交汇，针叶林与高山草场广阔。',
                                             'Northern Idaho’s Clearwater River country, crossed by the Nez Perce National Historic Trail.'),
    'Superior National Forest': ('明尼苏达州东北部的边界水域独木舟区，湖网密布，是五大湖上游最重要的水源涵养林。',
                                 'Home to the Boundary Waters Canoe Area Wilderness, a dense lake-and-forest mosaic above Lake Superior.'),
    'Okanogan-Wenatchee National Forest': ('横贯华盛顿州喀斯喀特山脉，连接北喀斯喀特与冰川峰荒野。',
                                           'Spanning Washington’s Cascades, linking the North Cascades and Glacier Peak wilderness areas.'),
    'White River National Forest': ('科罗拉多州滑雪与高山旅游的核心地带，聚集阿斯彭、韦尔等山地城镇与十二片荒野。',
                                    'Colorado’s ski and alpine recreation hub, surrounding Aspen and Vail with twelve wilderness areas.'),
    'Medicine Bow-Routt National Forest': ('怀俄明与科罗拉多交界的落基山脊，含 Snowy Range 与巡回雪原。',
                                           'Straddling Wyoming and Colorado along the Snowy Range and Mount Zirkel Wilderness.'),
    'Flathead National Forest': ('蒙大拿州西北部，紧邻冰川国家公园，是灰狼恢复与弗拉特黑德河上游水系的核心。',
                                 'Northwest Montana beside Glacier National Park, central to gray wolf recovery and the Flathead River headwaters.'),
    'Sierra National Forest': ('内华达山脉西侧，巨杉林、高山湖与约塞米蒂相邻，是加州水源与休闲重地。',
                               'On the west slope of the Sierra Nevada, adjoining Yosemite with giant sequoias and alpine lakes.'),
    'Sequoia National Forest': ('以世界最大的巨杉群落之一与红杉峡谷著称，位于加州南部内华达山脉。',
                                'Known for giant sequoia groves and the Kern River canyon in the southern Sierra Nevada.'),
    'Inyo National Forest': ('沿内华达山脉东壁展开，含惠特尼峰与猛犸湖，紧邻死亡谷。',
                             'Along the eastern Sierra escarpment, including Mount Whitney and Mammoth Lakes near Death Valley.'),
    'Shasta-Trinity National Forest': ('加州北部，沙斯塔火山与特里尼蒂湖构成壮阔的山湖景观。',
                                       'Northern California’s Mount Shasta volcano and Trinity Lake highlands.'),
    'Gifford Pinchot National Forest': ('华盛顿州西南部，环绕圣海伦斯火山与哥伦比亚河峡谷。',
                                        'Southwest Washington, encircling Mount St. Helens and the Columbia River Gorge.'),
    'Mt. Hood National Forest': ('俄勒冈州北部的胡德火山与哥伦比亚河峡谷南岸，是波特兰的近郊山地。',
                                 'Mount Hood and the south bank of the Columbia Gorge, the mountain backyard of Portland.'),
    'Olympic National Forest': ('华盛顿州奥林匹克半岛，包围奥林匹克国家公园，温带雨林与海岸山脊并存。',
                                'Surrounding Olympic National Park on Washington’s Olympic Peninsula with temperate rainforest.'),
    'Willamette National Forest': ('俄勒冈州喀斯喀特西坡，以古老道格拉斯冷杉与瀑布群闻名。',
                                   'Western Cascades of Oregon, famed for old-growth Douglas fir and waterfalls.'),
    'Hiawatha National Forest': ('密歇根州上半岛，被苏必利尔湖与密歇根湖夹抱，湖岸与内陆湿地交错。',
                                 'Michigan’s Upper Peninsula between Lakes Superior and Michigan, with dunes and inland wetlands.'),
    'Mark Twain National Forest': ('密苏里州南部欧扎克高原，是本图东部区面积最大的单元之一，以喀斯特泉与河流著称。',
                                   'Southern Missouri’s Ozark Plateau, known for karst springs, clear streams and hardwood forest.'),
    'El Yunque National Forest': ('波多黎各东北部的热带雨林，是USFS唯一位于热带的国家森林，以云雾林和蛙鸣闻名。',
                                  'Tropical rainforest in northeast Puerto Rico — the only tropical national forest in the USFS system.'),
    'George Washington and Jefferson National Forest': ('横跨弗吉尼亚、西弗吉尼亚与肯塔基的阿巴拉契亚山脊，是东部面积最大的国家森林。',
                                                         'The largest national forest in the East, covering Appalachian ridges across Virginia, West Virginia and Kentucky.'),
    'Cherokee National Forest': ('田纳西州东部的蓝岭与烟山南麓，与大烟山国家公园相邻，河流漂流与徒步发达。',
                                 'East Tennessee’s Blue Ridge and Unaka ranges beside Great Smoky Mountains National Park.'),
    'National Forests in North Carolina': ('北卡州西部蓝岭山脉中的四座国家森林合并管理，覆盖阿巴拉契亚最高峰一带。',
                                           'Four national forests in North Carolina’s Blue Ridge, covering the highest Appalachian peaks.'),
    'Ouachita National Forest': ('横跨阿肯色与俄克拉何马，是南部区面积最大的国家森林，以松林与温泉山地著名。',
                                 'The largest forest in the Southern Region, spanning Arkansas and Oklahoma with pine ridges and hot springs.'),
    'Black Hills National Forest': ('南达科他州西部与怀俄明州东部的黑山高地，拉什莫尔山周边的重要森林。',
                                    'The Black Hills uplift of western South Dakota, surrounding Mount Rushmore.'),
    'Coconino National Forest': ('亚利桑那州北部，从索诺兰沙漠一路升至红岩峡谷与松林高原，塞多纳在其境内。',
                                 'Northern Arizona from desert to ponderosa pine plateau, including Sedona’s red-rock country.'),
    'Kaibab National Forest': ('环绕大峡谷南北缘，是观赏科罗拉多大峡谷的森林走廊。',
                               'Flanking both rims of the Grand Canyon with ponderosa pine and Kaibab squirrel habitat.'),
    'Cibola National Forest': ('新墨西哥州中西部多座孤立山脉组成的国家森林，横跨州内多片「天空岛」山地生境。',
                               'A collection of sky-island mountain ranges across west-central New Mexico.'),
    'Dakota Prairie Grasslands': ('北达科他、南达科他两州的混合草原生境，是本图中以「国家草原」命名的代表性单元。',
                                  'Mixed-grass prairie across the two Dakotas, one of the national grassland units in this dataset.'),
    'Lake Tahoe Basin Management Unit': ('环绕太浩湖的专门管理单元，跨加州与内华达州，专注湖泊水质与森林防火。',
                                         'A special management unit around Lake Tahoe on the California–Nevada border.'),
    'Columbia River Gorge National Scenic Area': ('哥伦比亚河切穿喀斯喀特山脉的峡谷风景区，以瀑布与风化玄武岩著称。',
                                                   'The Columbia River’s waterfall-lined gorge through the Cascade Range.'),
    'Savannah River Site': ('南卡罗来纳州的林务局管理场区，以缓冲区森林与湿地为主，非一般游览型国家森林。',
                            'A USFS-managed buffer forest and wetland site in South Carolina around the Savannah River.'),
}

# 面积换算：1 英亩 = 0.0040468564224 平方公里
ACRES_TO_KM2 = 0.0040468564224


def load_raw():
    if os.path.exists(RAW_FILE):
        with open(RAW_FILE, encoding='utf-8') as f:
            return json.load(f)
    os.makedirs(CACHE_DIR, exist_ok=True)
    print('[download] ', RAW_URL)
    req = urllib.request.Request(RAW_URL, headers={'User-Agent': 'PlanetGIS-build/1.0'})
    with urllib.request.urlopen(req, timeout=180) as resp:
        data = resp.read()
    with open(RAW_FILE, 'wb') as f:
        f.write(data)
    return json.loads(data)


def round_coords(obj, ndigits=3):
    if isinstance(obj, (list, tuple)):
        if obj and isinstance(obj[0], (int, float)):
            return [round(v, ndigits) for v in obj]
        return [round_coords(x, ndigits) for x in obj]
    return obj


def flatten_polygons(geom):
    """递归取出 GeometryCollection / MultiPolygon 里的全部 Polygon，忽略退化的线与点。"""
    if geom.is_empty:
        return []
    if geom.geom_type == 'Polygon':
        return [geom]
    if hasattr(geom, 'geoms'):
        out = []
        for g in geom.geoms:
            out.extend(flatten_polygons(g))
        return out
    return []


def valid_polygons(geom):
    """修复自相交拓扑后返回 Polygon 列表。"""
    return flatten_polygons(make_valid(geom))


def clean_geometry(geom, tol=0.002, min_area=0.0001):
    """去掉零星小岛（< ~1 km²），做保拓扑简化，并保留有效几何。"""
    polys = []
    for p in valid_polygons(shape(geom)):
        if Polygon(p.exterior).area < min_area:
            continue
        p2 = p.simplify(tol, preserve_topology=True)
        for q in flatten_polygons(p2):
            if not q.is_empty and q.area >= min_area:
                polys.append(q)
    if not polys:
        return None
    merged = MultiPolygon(polys) if len(polys) > 1 else polys[0]
    # 坐标取 3 位小数后可能重新产生微自交，最后再做一次拓扑修复
    fixed = flatten_polygons(make_valid(shape(round_coords(mapping(merged)))))
    if fixed:
        merged = MultiPolygon(fixed) if len(fixed) > 1 else fixed[0]
    else:
        merged = make_valid(merged).buffer(0)
    return round_coords(mapping(merged)), merged


def representative_point(geom):
    """取最大子多边形的代表点（保证落在森林内部，可放标签）。"""
    polys = [geom] if geom.geom_type == 'Polygon' else list(geom.geoms)
    biggest = max(polys, key=lambda p: p.area)
    pt = biggest.representative_point()
    return [round(pt.x, 3), round(pt.y, 3)]


def load_states():
    with open(STATES_SRC, encoding='utf-8') as f:
        return json.load(f)


def kind_of(name):
    if 'Grassland' in name or 'Tallgrass' in name:
        return 'grassland'
    if 'Scenic Area' in name:
        return 'scenic'
    if 'Recreation Area' in name:
        return 'recreation'
    if 'Management Unit' in name or 'River Site' in name:
        return 'unit'
    return 'forest'


def build_cover(forest_fc, state_fc, meta):
    """生成 960×540 暗色专题封面 SVG（纯矢量，不依赖外部瓦片）。"""
    # 用等距圆柱投影把美国本土与阿拉斯加、夏威夷塞入 960×540
    # 主图：本土 [-126,-66] × [24,50] -> 左侧 700×390；阿拉斯加、夏威夷缩放到左下角小图
    def proj(lon, lat, x0, y0, w, h, bbox):
        x = x0 + (lon - bbox[0]) / (bbox[2] - bbox[0]) * w
        y = y0 + (bbox[3] - lat) / (bbox[3] - bbox[1]) * h
        return round(x, 1), round(y, 1)

    def ring_path(coords, x0, y0, w, h, bbox):
        pts = [proj(c[0], c[1], x0, y0, w, h, bbox) for c in coords if -180 <= c[0] <= 180]
        if len(pts) < 3:
            return ''
        # 像素级抽稀：封面尺寸下 0.8 px 以内的折线肉眼不可辨
        from shapely.geometry import LineString
        line = LineString(pts).simplify(0.8, preserve_topology=False)
        pts = [(round(x, 1), round(y, 1)) for x, y in line.coords]
        if len(pts) < 3:
            return ''
        return 'M' + 'L'.join(f'{x},{y}' for x, y in pts) + 'Z'

    def geom_path(geom, x0, y0, w, h, bbox):
        # 封面仅用于 960×540 缩略展示：进一步抽稀，跳过 < ~3 km² 的零碎岛屿
        g = shape(geom).simplify(0.012, preserve_topology=True)
        small = []
        for p in valid_polygons(g):
            if Polygon(p.exterior).area < 0.003:
                continue
            small.append(p)
        g = MultiPolygon(small) if len(small) > 1 else (small[0] if small else g)
        geom = mapping(g)
        polys = [geom['coordinates']] if geom['type'] == 'Polygon' else geom['coordinates']
        parts = []
        for poly_coords in polys:
            for ring in poly_coords:
                d = ring_path(ring, x0, y0, w, h, bbox)
                if d:
                    parts.append(d)
        return ' '.join(parts)

    CONUS = (-125.5, 24.0, -66.0, 49.8)
    AK = (-168.0, 51.5, -130.0, 71.0)
    HI = (-161.0, 18.5, -154.0, 22.5)

    # 主图 CONUS：x=24..770, y=96..474
    conus_box = (24, 96, 740, 376)
    # 小图阿拉斯加：x=38..220, y=392..492  夏威夷：x=236..300, y=448..492
    ak_box = (38, 392, 182, 100)
    hi_box = (236, 448, 64, 44)

    def target_for(geom):
        b = shape(geom).bounds
        if b[1] > 50:
            return ak_box, AK
        if b[1] < 24 and b[0] < -150:
            return hi_box, HI
        return conus_box, CONUS

    st_paths = []
    for f in state_fc['features']:
        box, bb = target_for(f['geometry'])
        d = geom_path(f['geometry'], *box, bb)
        if d:
            st_paths.append(f'<path d="{d}" />')

    forest_paths = []
    for f in forest_fc['features']:
        box, bb = target_for(f['geometry'])
        d = geom_path(f['geometry'], *box, bb)
        if d:
            col = REGIONS[f['properties']['region']]['color']
            forest_paths.append(f'<path d="{d}" fill="{col}" fill-opacity="0.78" stroke="{col}" stroke-width="0.35" />')

    legend = []
    for i, (rid, r) in enumerate(REGIONS.items()):
        x = 776 + (i % 2) * 88
        y = 200 + (i // 2) * 30
        legend.append(
            f'<rect x="{x}" y="{y}" width="11" height="11" rx="2" fill="{r["color"]}"/>'
            f'<text x="{x+16}" y="{y+10}" class="lg">{r["zh"]}</text>'
        )

    total_acres = meta['totalAcres']
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="美国国家森林分布地图">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0a1420"/><stop offset="100%" stop-color="#132338"/></linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0e2237"/><stop offset="100%" stop-color="#091827"/></linearGradient>
</defs>
<style>
  text {{ font-family: "PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif; }}
  .t {{ fill:#eef4fb; font-size:28px; font-weight:700; }}
  .sub {{ fill:#9fb6cc; font-size:12px; letter-spacing:1px; }}
  .st {{ fill:#1b3048; stroke:#34506a; stroke-width:0.6; }}
  .lg {{ fill:#c3d5e7; font-size:10.5px; }}
  .small {{ fill:#7f9ab5; font-size:10px; }}
  .num {{ fill:#f4f8fd; font-size:21px; font-weight:700; }}
</style>
<rect width="960" height="540" fill="url(#bg)"/>
<rect x="14" y="86" width="762" height="400" rx="10" fill="url(#sea)" stroke="#243b52" stroke-width="1"/>
<g class="st">{''.join(st_paths)}</g>
<g>{''.join(forest_paths)}</g>
<text x="24" y="42" class="sub">PLANETGIS · UNITED STATES NATIONAL FORESTS</text>
<text x="24" y="76" class="t">美国国家森林分布地图</text>
<text x="776" y="42" class="sub">USFS · 112 FOREST UNITS</text>
<text x="776" y="72" class="num">{meta['unitCount']} 个管理单元</text>
<text x="776" y="96" class="small">154 座国家森林 · 20 处国家草原</text>
<text x="776" y="114" class="small">覆盖 44 州及海外领地</text>
<text x="776" y="132" class="small">边界面积约 {total_acres/1e8:.2f} 亿英亩</text>
<line x1="776" y1="156" x2="944" y2="156" stroke="#2a435c"/>
<text x="776" y="180" class="sub">按林务局大区着色</text>
<g>{''.join(legend)}</g>
<text x="38" y="512" class="small">阿拉斯加（含通加斯、楚加奇）</text>
<text x="236" y="512" class="small">夏威夷</text>
<text x="24" y="526" class="small">数据：USDA Forest Service ALP（AdministrativeForest，WGS84）· 州界：站内 USA Regions · 数据日期 {meta['updated']}</text>
<text x="776" y="492" class="small">非法律界桩，仅供地理教学与查询</text>
</svg>
'''
    with open(os.path.join(OUT, 'cover.svg'), 'w', encoding='utf-8') as f:
        f.write(svg)
    return len(svg)


def build():
    raw = load_raw()
    states_raw = load_states()
    state_geoms = []
    for f in states_raw['features']:
        polys = valid_polygons(shape(f['geometry']))
        g = MultiPolygon(polys) if len(polys) > 1 else (polys[0] if polys else shape(f['geometry']))
        state_geoms.append((f['properties']['iso'], f['properties']['name'], f['properties']['nameEn'], g))

    # 州界简化（供底图描边，保留全部 51 个州/特区）
    state_out = []
    for f in states_raw['features']:
        polys = []
        for p in valid_polygons(shape(f['geometry'])):
            q = p.simplify(0.03, preserve_topology=True)
            polys.extend(flatten_polygons(q))
        if not polys:
            continue
        g = MultiPolygon(polys) if len(polys) > 1 else polys[0]
        p = f['properties']
        state_out.append({
            'type': 'Feature',
            'properties': {'iso': p['iso'], 'name': p['name'], 'nameEn': p['nameEn']},
            'geometry': round_coords(mapping(g)),
        })

    forest_out = []
    for f in raw['features']:
        p = f['properties']
        name_en = p['forestname'].strip()
        if name_en not in ZH_NAMES:
            raise SystemExit(f'缺少中文译名: {name_en}')
        cleaned = clean_geometry(f['geometry'])
        if cleaned is None:
            raise SystemExit(f'几何清洗后为空: {name_en}')
        geom, g = cleaned
        acres = float(p['gis_acres'])
        # 计算所属州（按相交面积降序，取 ≥1%）
        overlaps = []
        for iso, name_zh, name_en_st, sg in state_geoms:
            try:
                a = g.intersection(sg).area
            except Exception:
                a = 0.0
            if a > 0.001:
                overlaps.append((a, iso, name_zh, name_en_st))
        overlaps.sort(reverse=True)
        tot = sum(a for a, _, _, _ in overlaps) or 1.0
        states = [
            {'iso': iso, 'name': nzh, 'nameEn': nen, 'share': round(a / tot, 3)}
            for a, iso, nzh, nen in overlaps if a / tot >= 0.01
        ]
        if not states and overlaps:
            states = [{'iso': overlaps[0][1], 'name': overlaps[0][2], 'nameEn': overlaps[0][3], 'share': 1.0}]
        if not states:
            # 海外领地不在 51 州底本中：埃尔云克位于波多黎各
            states = [{'iso': 'US-PR', 'name': '波多黎各', 'nameEn': 'Puerto Rico', 'share': 1.0}]
        note = NOTES.get(name_en)
        forest_out.append({
            'type': 'Feature',
            'properties': {
                'id': p['forestorgcode'],
                'name': ZH_NAMES[name_en],
                'nameEn': name_en,
                'region': p['REGION'],
                'regionZh': REGIONS[p['REGION']]['zh'],
                'regionEn': REGIONS[p['REGION']]['en'],
                'kind': kind_of(name_en),
                'acres': round(acres),
                'km2': round(acres * ACRES_TO_KM2),
                'states': states,
                'stateIsos': [s['iso'] for s in states],
                'label': representative_point(g),
                'bbox': [round(v, 3) for v in g.bounds],
                'note': note[0] if note else '',
                'noteEn': note[1] if note else '',
            },
            'geometry': round_coords(geom),
        })

    # 面积排名
    rank_map = {f['properties']['id']: i + 1 for i, f in enumerate(sorted(forest_out, key=lambda x: -x['properties']['acres']))}
    for f in forest_out:
        f['properties']['rank'] = rank_map[f['properties']['id']]

    all_iso = sorted({s['iso'] for f in forest_out for s in f['properties']['states']})
    region_counts = Counter(f['properties']['region'] for f in forest_out)
    meta = {
        'updated': '2026-12-29',
        'unitCount': len(forest_out),
        'forestCount': 154,
        'grasslandCount': 20,
        'totalAcres': sum(f['properties']['acres'] for f in forest_out),
        'stateCount': len(all_iso),
        'states': all_iso,
        'regions': [
            {
                'id': rid, 'zh': r['zh'], 'en': r['en'], 'ja': r['ja'], 'ko': r['ko'],
                'hq': r['hq'], 'color': r['color'], 'desc': r['desc'], 'descEn': r['descEn'],
                'count': region_counts[rid],
            }
            for rid, r in REGIONS.items()
        ],
        'source': 'USDA Forest Service, Enterprise Data Warehouse (EDW) — Automated Lands Program, S_USA.BdyAdm_LSRS_AdministrativeForest (via Esri US Federal Data mirror), WGS84',
    }

    os.makedirs(DATA, exist_ok=True)
    for fname, obj in [
        ('forests.geojson', {'type': 'FeatureCollection', 'features': forest_out}),
        ('states.geojson', {'type': 'FeatureCollection', 'features': state_out}),
        ('meta.json', meta),
    ]:
        path = os.path.join(DATA, fname)
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))
        print(f'[write] {fname}: {os.path.getsize(path)/1024:.1f} KB')

    cover_size = build_cover({'features': forest_out}, {'features': state_out}, meta)
    print(f'[write] cover.svg: {cover_size/1024:.1f} KB')
    print(f'[done] {len(forest_out)} units, {meta["stateCount"]} states/territories, {meta["totalAcres"]:,} acres')


def check():
    with open(os.path.join(DATA, 'forests.geojson'), encoding='utf-8') as f:
        fc = json.load(f)
    with open(os.path.join(DATA, 'states.geojson'), encoding='utf-8') as f:
        st = json.load(f)
    with open(os.path.join(DATA, 'meta.json'), encoding='utf-8') as f:
        meta = json.load(f)
    assert len(fc['features']) == 112, f'单元数应为 112，实际 {len(fc["features"])}'
    assert len(st['features']) == 51, f'州界应为 51，实际 {len(st["features"])}'
    ids = [x['properties']['id'] for x in fc['features']]
    assert len(ids) == len(set(ids)), '存在重复 id'
    for x in fc['features']:
        p = x['properties']
        assert p['name'] and p['nameEn'] and p['region'] in REGIONS, p
        assert p['acres'] > 0 and p['km2'] > 0 and p['states'], p
        assert len(p['label']) == 2 and -180 <= p['label'][0] <= 180, p
        assert shape(x['geometry']).is_valid, p['nameEn']
    assert meta['unitCount'] == 112
    assert os.path.exists(os.path.join(OUT, 'cover.svg'))
    print('[check] ✓ 数据一致性与几何有效性全部通过')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--check', action='store_true')
    args = ap.parse_args()
    (check if args.check else build)()
