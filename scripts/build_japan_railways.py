#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""日本铁路与车站互动地图（japan-railways）数据构建脚本。

数据来源（均为日本国土交通省 国土数値情報，2020 年以后版本 CC BY 4.0）：
  - 鉄道データ N02-25（2025 年度 / 令和 7 年度版，データ基準日 2025-12-31，2026 年 4 月公开）
    https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html
    RailroadSection（N02_001 鉄道クラス / N02_002 事業者種別 / N02_003 路線名 / N02_004 運行事業者名）
    Station（N02_001..N02_004 / N02_005 駅名 / N02_005c 駅レコード / N02_005g 駅グループコード）
  - 行政区域データ N03-2025（2025-01-01，都道府県ポリゴンで駅の所属都道府県を空間結合）
    https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2025.html

处理口径：
  - 坐标：源数据 JGD2011（EPSG:6668，GeoJSON 为 [lon, lat]）→ WGS84（EPSG:4326），
    转换使用 pyproj always_xy；两者数值差异为亚米级。
  - 线路：按 (路線名, 運行事業者, 事業者種別) 归并为线路实体，保留 N02_001 类别集合；
    单条 N02 记录中的「路線名/事業者名」互换异常（えちぜん鉄道 1 条）在此规范化并计入报告。
  - 駅：按官方 N02_005g 分组代码去重；同名的不同分组（如 東京 003766 / 003785）保持独立，
    不按距离合并、不把分组等同于换乘站。代表点取该记录 LineString 沿折线里程中点（落在原始几何上）；
    分组内取距分组质心最近的那条记录中点。
  - 分类：事业者种别（N02_002）与技术类别（由 N02_001 + 地下铁线路表推导）为两个独立维度。
    地下铁标签只用于脚本内 SUBWAY_LINES 表列出的可核验线路；名鉄豊川線（N02_001=21）按铁路处理。

输出（public/maps/japan-railways/data/）：
  lines_low.json   线路简化几何（容差 0.0015°，首屏加载）
  lines_high.json  线路精细几何（容差 0.0003°，放大后按需加载）
  stations.json    车站代表点（Point）
  prefs.geojson    都道府县界叠加层（轻量简化，来自 N03-2025）
  meta.json        版本 / 统计 / 分类表 / 搜索别名 / 缺失与异常报告

用法：python3 -I scripts/build_japan_railways.py
"""
import sys
import os

# python3 -I 会屏蔽 user site-packages；本机 shapely/pyproj 装在用户目录，显式补回
sys.path.append(os.path.expanduser('~/Library/Python/3.9/lib/python/site-packages'))

import collections
import datetime
import json
import math
import urllib.request
import zipfile

from pyproj import Transformer
import shapely
from shapely.geometry import shape, mapping, Point, MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get('REF_CACHE', '/tmp/geodata')
OUT = os.path.join(ROOT, 'public', 'maps', 'japan-railways', 'data')

N02_ZIP_URL = 'https://nlftp.mlit.go.jp/ksj/gml/data/N02/N02-25/N02-25_GML.zip'
N02_DIR = os.path.join(CACHE, 'n02_2025')
N02_GEOJSON_DIR = os.path.join(N02_DIR, 'unzipped', 'N02-25_GML', 'UTF-8')
N03_DIR = os.path.join(CACHE, 'n03_2025')
N03_PREFS = os.path.join(N03_DIR, 'prefs_full.geojson')
N03_ZIP_URL = 'https://nlftp.mlit.go.jp/ksj/gml/data/N03/N03-2025/N03-20250101_{:02d}_GML.zip'

BASE_DATE = '2025-12-31'
VERSION = 'N02-25（2025年度）'

# ── 分类表 ────────────────────────────────────────────────────────────
INST_CODES = {'1': 'shinkansen', '2': 'jr', '3': 'public', '4': 'private', '5': 'third'}
INST_META = {
    'shinkansen': {'zh': '新干线', 'en': 'Shinkansen', 'ja': '新幹線', 'ko': '신칸센'},
    'jr': {'zh': 'JR 在来线', 'en': 'JR conventional line', 'ja': 'JR在来線', 'ko': 'JR 재래선'},
    'public': {'zh': '公营铁道', 'en': 'Public railway', 'ja': '公営鉄道', 'ko': '공영 철도'},
    'private': {'zh': '民营铁道', 'en': 'Private railway', 'ja': '民営鉄道', 'ko': '민영 철도'},
    'third': {'zh': '第三部门', 'en': 'Third-sector railway', 'ja': '第三セクター', 'ko': '제3섹터'},
}
CLASS_NAMES = {
    '11': ('普通铁道（JR）', 'Railway (JR)', '普通鉄道（JR）'),
    '12': ('普通铁道', 'Railway', '普通鉄道'),
    '13': ('钢索铁道', 'Cable railway', '鋼索鉄道'),
    '14': ('悬垂式铁道', 'Suspended railway', '懸垂式鉄道'),
    '15': ('跨座式铁道', 'Straddle-beam railway', '跨座式鉄道'),
    '16': ('导向轨条式铁道', 'Guided-track railway', '案内軌条式鉄道'),
    '17': ('无轨条铁道', 'Trackless railway', '無軌条鉄道'),
    '21': ('轨道（路面电车等）', 'Tramway', '軌道'),
    '22': ('悬垂式单轨', 'Suspended monorail', '懸垂式モノレール'),
    '23': ('跨座式单轨', 'Straddle monorail', '跨座式モノレール'),
    '24': ('导向轨条式（新交通）', 'Automated guideway', '案内軌条式'),
    '25': ('磁浮式', 'Maglev', '浮上式'),
}
CLASS_TECH = {
    '11': 'rail', '12': 'rail', '13': 'cable', '14': 'monorail', '15': 'monorail',
    '16': 'agt', '17': 'rail', '21': 'tram', '22': 'monorail', '23': 'monorail',
    '24': 'agt', '25': 'maglev',
}
TECH_META = {
    'subway': {'zh': '地铁', 'en': 'Subway', 'ja': '地下鉄', 'ko': '지하철'},
    'rail': {'zh': '普通铁道', 'en': 'Railway', 'ja': '普通鉄道', 'ko': '일반 철도'},
    'tram': {'zh': '有轨电车 / 轨道', 'en': 'Tramway', 'ja': '路面電車・軌道', 'ko': '노면전차'},
    'monorail': {'zh': '单轨', 'en': 'Monorail', 'ja': 'モノレール', 'ko': '모노레일'},
    'agt': {'zh': '新交通（导向轨条）', 'en': 'Automated guideway (AGT)', 'ja': '新交通システム', 'ko': '신교통(안내궤도)'},
    'cable': {'zh': '钢索铁道', 'en': 'Cable car', 'ja': '鋼索鉄道', 'ko': '케이블카'},
    'maglev': {'zh': '磁浮', 'en': 'Maglev', 'ja': '磁気浮上式', 'ko': '자기부상'},
}
TECH_ORDER = ['rail', 'tram', 'monorail', 'agt', 'cable', 'maglev']

# 地下铁线路表：以事业者 + 数据集线路名精确匹配。
# 依据：各都市地下铁（札幌/仙台/东京都/东京地下铁/横滨/名古屋/京都/大阪/神户/福冈）线路，
# 仅收录各都市地下铁事业者的地铁线路；第三部门线路与直通线不贴地铁标签。
SUBWAY_LINES = [
    ('札幌市', '南北線'), ('札幌市', '東西線'), ('札幌市', '東豊線'),
    ('仙台市', '南北線'), ('仙台市', '東西線'),
    ('東京地下鉄', '2号線日比谷線'), ('東京地下鉄', '3号線銀座線'), ('東京地下鉄', '4号線丸ノ内線'),
    ('東京地下鉄', '4号線丸ノ内線分岐線'), ('東京地下鉄', '5号線東西線'), ('東京地下鉄', '7号線南北線'),
    ('東京地下鉄', '8号線有楽町線'), ('東京地下鉄', '9号線千代田線'), ('東京地下鉄', '11号線半蔵門線'),
    ('東京地下鉄', '13号線副都心線'),
    ('東京都', '1号線浅草線'), ('東京都', '6号線三田線'), ('東京都', '10号線新宿線'), ('東京都', '12号線大江戸線'),
    ('横浜市', '1号線'), ('横浜市', '3号線'), ('横浜市', '4号線'),
    ('名古屋市', '1号線東山線'), ('名古屋市', '2号線名城線'), ('名古屋市', '2号線名港線'),
    ('名古屋市', '3号線鶴舞線'), ('名古屋市', '4号線名城線'), ('名古屋市', '6号線桜通線'),
    ('名古屋市', '上飯田線'),
    ('京都市', '東西線'), ('京都市', '烏丸線'),
    ('大阪市高速電気軌道', '1号線(御堂筋線)'), ('大阪市高速電気軌道', '2号線(谷町線)'),
    ('大阪市高速電気軌道', '3号線(四つ橋線)'), ('大阪市高速電気軌道', '4号線(中央線)'),
    ('大阪市高速電気軌道', '5号線(千日前線)'), ('大阪市高速電気軌道', '6号線(堺筋線)'),
    ('大阪市高速電気軌道', '7号線(長堀鶴見緑地線)'), ('大阪市高速電気軌道', '8号線(今里筋線)'),
    ('神戸市', '北神線'), ('神戸市', '山手線'), ('神戸市', '海岸線'),
    ('神戸市', '西神延伸線'), ('神戸市', '西神線'),
    ('福岡市', '1号線(空港線)'), ('福岡市', '2号線(箱崎線)'), ('福岡市', '3号線(七隈線)'),
]
SUBWAY_SET = set(SUBWAY_LINES)

# 数据集 N02_001=21（軌道）但实际为普通铁路/地铁直通线的线路：不贴「有轨电车」标签
TRAM_EXCLUDE = {
    ('名古屋鉄道', '豊川線'),
    ('北大阪急行電鉄', '南北線'),
    ('近畿日本鉄道', 'けいはんな線'),
}

# 单条记录中 路線名/事業者名 互换的异常（实测 1 条），规范化后再归并
SWAP_FIX = {('えちぜん鉄道', '三国芦原線'): ('三国芦原線', 'えちぜん鉄道')}

# ── 都道府县表（日文名 → 罗马字 / 英文名 / 地方） ──────────────────────
PREF_TABLE = {
    '北海道': ('Hokkaido', 'Hokkaido', '北海道', 'Hokkaido'),
    '青森県': ('Aomori', 'Aomori', '東北', 'Tohoku'),
    '岩手県': ('Iwate', 'Iwate', '東北', 'Tohoku'),
    '宮城県': ('Miyagi', 'Miyagi', '東北', 'Tohoku'),
    '秋田県': ('Akita', 'Akita', '東北', 'Tohoku'),
    '山形県': ('Yamagata', 'Yamagata', '東北', 'Tohoku'),
    '福島県': ('Fukushima', 'Fukushima', '東北', 'Tohoku'),
    '茨城県': ('Ibaraki', 'Ibaraki', '関東', 'Kanto'),
    '栃木県': ('Tochigi', 'Tochigi', '関東', 'Kanto'),
    '群馬県': ('Gunma', 'Gunma', '関東', 'Kanto'),
    '埼玉県': ('Saitama', 'Saitama', '関東', 'Kanto'),
    '千葉県': ('Chiba', 'Chiba', '関東', 'Kanto'),
    '東京都': ('Tokyo', 'Tokyo', '関東', 'Kanto'),
    '神奈川県': ('Kanagawa', 'Kanagawa', '関東', 'Kanto'),
    '新潟県': ('Niigata', 'Niigata', '中部', 'Chubu'),
    '富山県': ('Toyama', 'Toyama', '中部', 'Chubu'),
    '石川県': ('Ishikawa', 'Ishikawa', '中部', 'Chubu'),
    '福井県': ('Fukui', 'Fukui', '中部', 'Chubu'),
    '山梨県': ('Yamanashi', 'Yamanashi', '中部', 'Chubu'),
    '長野県': ('Nagano', 'Nagano', '中部', 'Chubu'),
    '岐阜県': ('Gifu', 'Gifu', '中部', 'Chubu'),
    '静岡県': ('Shizuoka', 'Shizuoka', '中部', 'Chubu'),
    '愛知県': ('Aichi', 'Aichi', '中部', 'Chubu'),
    '三重県': ('Mie', 'Mie', '近畿', 'Kinki'),
    '滋賀県': ('Shiga', 'Shiga', '近畿', 'Kinki'),
    '京都府': ('Kyoto', 'Kyoto', '近畿', 'Kinki'),
    '大阪府': ('Osaka', 'Osaka', '近畿', 'Kinki'),
    '兵庫県': ('Hyogo', 'Hyogo', '近畿', 'Kinki'),
    '奈良県': ('Nara', 'Nara', '近畿', 'Kinki'),
    '和歌山県': ('Wakayama', 'Wakayama', '近畿', 'Kinki'),
    '鳥取県': ('Tottori', 'Tottori', '中国', 'Chugoku'),
    '島根県': ('Shimane', 'Shimane', '中国', 'Chugoku'),
    '岡山県': ('Okayama', 'Okayama', '中国', 'Chugoku'),
    '広島県': ('Hiroshima', 'Hiroshima', '中国', 'Chugoku'),
    '山口県': ('Yamaguchi', 'Yamaguchi', '中国', 'Chugoku'),
    '徳島県': ('Tokushima', 'Tokushima', '四国', 'Shikoku'),
    '香川県': ('Kagawa', 'Kagawa', '四国', 'Shikoku'),
    '愛媛県': ('Ehime', 'Ehime', '四国', 'Shikoku'),
    '高知県': ('Kochi', 'Kochi', '四国', 'Shikoku'),
    '福岡県': ('Fukuoka', 'Fukuoka', '九州', 'Kyushu'),
    '佐賀県': ('Saga', 'Saga', '九州', 'Kyushu'),
    '長崎県': ('Nagasaki', 'Nagasaki', '九州', 'Kyushu'),
    '熊本県': ('Kumamoto', 'Kumamoto', '九州', 'Kyushu'),
    '大分県': ('Oita', 'Oita', '九州', 'Kyushu'),
    '宮崎県': ('Miyazaki', 'Miyazaki', '九州', 'Kyushu'),
    '鹿児島県': ('Kagoshima', 'Kagoshima', '九州', 'Kyushu'),
    '沖縄県': ('Okinawa', 'Okinawa', '沖縄', 'Okinawa'),
}

# ── 搜索别名（人工整理的主要车站/事业者/线路；只用于检索，不替代原名） ──
STATION_ALIASES = {
    '東京': ['Tokyo', 'とうきょう', '东京', '도쿄'],
    '新宿': ['Shinjuku', 'しんじゅく', '新宿', '신주쿠'],
    '新大阪': ['Shin-Osaka', 'Shin Osaka', 'しんおおさか', '新大阪', '신오사카'],
    '札幌': ['Sapporo', 'さっぽろ', '札幌', '삿포로'],
    '博多': ['Hakata', 'はかた', '博多', '하카타'],
    '県庁前': ['Kencho-mae', 'Kenchomae', 'けんちょうまえ', '县厅前', '縣廳前', '현청앞'],
    '那覇空港': ['Naha Airport', 'なはくうこう', '那霸机场', '那覇機場', '나하공항'],
    '大阪': ['Osaka', 'おおさか', '大阪', '오사카'],
    '京都': ['Kyoto', 'きょうと', '京都', '교토'],
    '名古屋': ['Nagoya', 'なごや', '名古屋', '나고야'],
    '横浜': ['Yokohama', 'よこはま', '横滨', '요코하마'],
    '神戸': ['Kobe', 'こうべ', '神户', '고베'],
    '広島': ['Hiroshima', 'ひろしま', '广岛', '히로시마'],
    '仙台': ['Sendai', 'せんだい', '仙台', '센다이'],
    '金沢': ['Kanazawa', 'かなざわ', '金泽', '가나자와'],
    '長野': ['Nagano', 'ながの', '长野', '나가노'],
    '新潟': ['Niigata', 'にいがた', '新潟', '니가타'],
    '静岡': ['Shizuoka', 'しずおか', '静冈', '시즈오카'],
    '浜松': ['Hamamatsu', 'はままつ', '滨松', '하마마쓰'],
    '岡山': ['Okayama', 'おかやま', '冈山', '오카야마'],
    '高松': ['Takamatsu', 'たかまつ', '高松', '다카마쓰'],
    '松山': ['Matsuyama', 'まつやま', '松山', '마쓰야마'],
    '高知': ['Kochi', 'こうち', '高知', '고치'],
    '熊本': ['Kumamoto', 'くまもと', '熊本', '구마모토'],
    '長崎': ['Nagasaki', 'ながさき', '长崎', '나가사키'],
    '大分': ['Oita', 'おおいた', '大分', '오이타'],
    '宮崎': ['Miyazaki', 'みやざき', '宫崎', '미야자키'],
    '鹿児島中央': ['Kagoshima-Chuo', 'Kagoshima Chuo', 'かごしまちゅうおう', '鹿儿岛中央', '가고시마추오'],
    '函館': ['Hakodate', 'はこだて', '函馆', '하코다테'],
    '旭川': ['Asahikawa', 'あさひかわ', '旭川', '아사히카와'],
    '小樽': ['Otaru', 'おたる', '小樽', '오타루'],
    '釧路': ['Kushiro', 'くしろ', '钏路', '구시로'],
    '帯広': ['Obihiro', 'おびひろ', '带广', '오비히로'],
    '青森': ['Aomori', 'あおもり', '青森', '아오모리'],
    '新青森': ['Shin-Aomori', 'しんあおもり', '新青森', '신아오모리'],
    '盛岡': ['Morioka', 'もりおか', '盛冈', '모리오카'],
    '秋田': ['Akita', 'あきた', '秋田', '아키타'],
    '山形': ['Yamagata', 'やまがた', '山形', '야마가타'],
    '福島': ['Fukushima', 'ふくしま', '福岛', '후쿠시마'],
    '郡山': ['Koriyama', 'こおりやま', '郡山', '고리야마'],
    '富山': ['Toyama', 'とやま', '富山', '도야마'],
    '福井': ['Fukui', 'ふくい', '福井', '후쿠이'],
    '岐阜': ['Gifu', 'ぎふ', '岐阜', '기후'],
    '大津': ['Otsu', 'おおつ', '大津', '오쓰'],
    '姫路': ['Himeji', 'ひめじ', '姬路', '히메지'],
    '奈良': ['Nara', 'なら', '奈良', '나라'],
    '和歌山': ['Wakayama', 'わかやま', '和歌山', '와카야마'],
    '徳島': ['Tokushima', 'とくしま', '德岛', '도쿠시마'],
    '小倉': ['Kokura', 'こくら', '小仓', '고쿠라'],
    '品川': ['Shinagawa', 'しながわ', '品川', '시나가와'],
    '上野': ['Ueno', 'うえの', '上野', '우에노'],
    '池袋': ['Ikebukuro', 'いけぶくろ', '池袋', '이케부쿠로'],
    '渋谷': ['Shibuya', 'しぶや', '涩谷', '시부야'],
    '秋葉原': ['Akihabara', 'あきはばら', '秋叶原', '아키하바라'],
    '新橋': ['Shimbashi', 'しんばし', '新桥', '신바시'],
    '大阪梅田': ['Osaka-Umeda', 'Osaka Umeda', 'おおさかうめだ', '大阪梅田', '오사카우메다'],
    '梅田': ['Umeda', 'うめだ', '梅田', '우메다'],
    '神戸三宮': ['Kobe-Sannomiya', 'Kobe Sannomiya', 'こうべさんのみや', '神户三宫', '고베산노미야'],
    '三宮': ['Sannomiya', 'さんのみや', '三宫', '산노미야'],
    '名鉄名古屋': ['Meitetsu-Nagoya', 'めいてつなごや', '名铁名古屋', '메이테츠나고야'],
    '近鉄名古屋': ['Kintetsu-Nagoya', 'きんてつなごや', '近铁名古屋', '긴테츠나고야'],
    '西鉄福岡（天神）': ['Nishitetsu-Fukuoka (Tenjin)', 'にしてつふくおか', '西铁福冈（天神）', '니시테츠후쿠오카'],
    '新神戸': ['Shin-Kobe', 'しんこうべ', '新神户', '신고베'],
    '新横浜': ['Shin-Yokohama', 'しんよこはま', '新横滨', '신요코하마'],
    '新函館北斗': ['Shin-Hakodate-Hokuto', 'しんはこだてほくと', '新函馆北斗', '신하코다테호쿠토'],
    '新千歳空港': ['New Chitose Airport', 'しんちとせくうこう', '新千岁机场', '신치토세공항'],
    'おもろまち': ['Omoromachi', 'おもろまち', '歌町', '오모로마치'],
    '首里': ['Shuri', 'しゅり', '首里', '슈리'],
    '旭橋': ['Asahibashi', 'あさひばし', '旭桥', '아사히바시'],
    '牧志': ['Makishi', 'まきし', '牧志', '마키시'],
    '安里': ['Asato', 'あさと', '安里', '아사토'],
    '儀保': ['Gibo', 'ぎぼ', '仪保', '기보'],
    '浦添前田': ['Urasoe-Maeda', 'うらそえまえだ', '浦添前田', '우라소에마에다'],
    'てだこ浦西': ['Tedako-Uranishi', 'てだこうらにし', '테다코우라니시'],
    '経塚': ['Kyozuka', 'きょうづか', '经冢', '교즈카'],
    '石嶺': ['Ishimine', 'いしみね', '石岭', '이시미네'],
    '市立病院前': ['Shiritsu-Byoin-mae', 'しりつびょういんまえ', '市立医院前', '시립병원앞'],
    '古島': ['Furujima', 'ふるじま', '古岛', '후루지마'],
    '赤嶺': ['Akamine', 'あかみね', '赤岭', '아카미네'],
    '小禄': ['Oroku', 'おろく', '小禄', '오로쿠'],
    '奥武山公園': ['Onoyama-Koen', 'おのやまこうえん', '奥武山公园', '오노야마공원'],
    '壺川': ['Tsubogawa', 'つぼがわ', '壶川', '쓰보가와'],
    '美栄橋': ['Miebashi', 'みえばし', '美荣桥', '미에바시'],
}

OP_ALIASES = {
    '東日本旅客鉄道': ['JR East', 'JR東日本', 'JR东日本', 'JR 동일본'],
    '西日本旅客鉄道': ['JR West', 'JR西日本', 'JR西日本', 'JR 서일본'],
    '東海旅客鉄道': ['JR Central', 'JR東海', 'JR东海', 'JR 도카이'],
    '九州旅客鉄道': ['JR Kyushu', 'JR九州', 'JR九州', 'JR 규슈'],
    '北海道旅客鉄道': ['JR Hokkaido', 'JR北海道', 'JR北海道', 'JR 홋카이도'],
    '四国旅客鉄道': ['JR Shikoku', 'JR四国', 'JR四国', 'JR 시코쿠'],
    '東京地下鉄': ['Tokyo Metro', '东京地铁', '東京メトロ', '도쿄 메트로'],
    '東京都': ['Toei', 'Toei Subway', '都营', '都営', '도에이'],
    '大阪市高速電気軌道': ['Osaka Metro', '大阪地铁', '大阪メトロ', '오사카 메트로'],
    '沖縄都市モノレール': ['Yui Rail', 'Okinawa Urban Monorail', '冲绳都市单轨', '沖縄ゆいレール', '유이레일'],
    '札幌市': ['Sapporo Subway', '札幌地铁', '삿포로 지하철'],
    '仙台市': ['Sendai Subway', '仙台地铁', '센다이 지하철'],
    '横浜市': ['Yokohama Subway', '横滨地铁', '요코하마 지하철'],
    '名古屋市': ['Nagoya Subway', '名古屋地铁', '나고야 지하철'],
    '京都市': ['Kyoto Subway', '京都地铁', '교토 지하철'],
    '神戸市': ['Kobe Subway', '神户地铁', '고베 지하철'],
    '福岡市': ['Fukuoka Subway', '福冈地铁', '후쿠오카 지하철'],
    '近畿日本鉄道': ['Kintetsu', '近铁', '近鉄', '긴테쓰'],
    '名古屋鉄道': ['Meitetsu', '名铁', '名鉄', '메이테쓰'],
    '南海電気鉄道': ['Nankai', '南海电铁', '난카이'],
    '京阪電気鉄道': ['Keihan', '京阪电铁', '게이한'],
    '阪急電鉄': ['Hankyu', '阪急电铁', '한큐'],
    '阪神電気鉄道': ['Hanshin', '阪神电铁', '한신'],
    '京王電鉄': ['Keio', '京王电铁', '게이오'],
    '小田急電鉄': ['Odakyu', '小田急电铁', '오다큐'],
    '東急電鉄': ['Tokyu', '东急电铁', '도큐'],
    '西武鉄道': ['Seibu', '西武铁道', '세이부'],
    '東武鉄道': ['Tobu', '东武铁道', '도부'],
    '相模鉄道': ['Sotetsu', '相铁', '소테쓰'],
    '京成電鉄': ['Keisei', '京成电铁', '게이세이'],
    '広島電鉄': ['Hiroshima Electric Railway', 'Hiroden', '广岛电铁', '히로시마 전철'],
    '伊予鉄道': ['Iyotetsu', '伊予铁道', '이요철도'],
    'とさでん交通': ['Tosaden', '土佐电交通', '도사덴'],
    '長崎電気軌道': ['Nagasaki Electric Tramway', '长崎电气轨道', '나가사키 전기궤도'],
    '熊本市': ['Kumamoto City Tram', '熊本市电', '구마모토 시전'],
    '鹿児島市': ['Kagoshima City Tram', '鹿儿岛市电', '가고시마 시전'],
    '函館市': ['Hakodate City Tram', '函馆市电', '하코다테 시전'],
    '岡山電気軌道': ['Okayama Electric Tramway', '冈山电气轨道', '오카야마 전기궤도'],
    '阪堺電気軌道': ['Hankai Tramway', '阪堺电气轨道', '한카이 전기궤도'],
    '万葉線': ['Manyosen', '万叶线', '만요선'],
    '宇都宮ライトレール': ['Utsunomiya Light Rail', '宇都宫轻轨', '우쓰노미야 라이트레일'],
    '富山地方鉄道': ['Toyama Chihou Railway', '富山地方铁道', '도야마 지방철도'],
    '福井鉄道': ['Fukui Railway', '福井铁道', '후쿠이 철도'],
    '豊橋鉄道': ['Toyohashi Railroad', '丰桥铁道', '도요하시 철도'],
}

LINE_ALIASES = {
    '東日本旅客鉄道|山手線': ['Yamanote Line', '山手线', '야마노테선'],
    '東海旅客鉄道|東海道新幹線': ['Tokaido Shinkansen', '东海道新干线', '도카이도 신칸센'],
    '東日本旅客鉄道|東北新幹線': ['Tohoku Shinkansen', '东北新干线', '도호쿠 신칸센'],
    '西日本旅客鉄道|山陽新幹線': ['Sanyo Shinkansen', '山阳新干线', '산요 신칸센'],
    '九州旅客鉄道|九州新幹線': ['Kyushu Shinkansen', '九州新干线', '규슈 신칸센'],
    '北海道旅客鉄道|北海道新幹線': ['Hokkaido Shinkansen', '北海道新干线', '홋카이도 신칸센'],
    '東日本旅客鉄道|北陸新幹線': ['Hokuriku Shinkansen', '北陆新干线', '호쿠리쿠 신칸센'],
    '西日本旅客鉄道|北陸新幹線': ['Hokuriku Shinkansen', '北陆新干线', '호쿠리쿠 신칸센'],
    '東日本旅客鉄道|上越新幹線': ['Joetsu Shinkansen', '上越新干线', '조에쓰 신칸센'],
    '九州旅客鉄道|西九州新幹線': ['Nishi-Kyushu Shinkansen', '西九州新干线', '니시큐슈 신칸센'],
    '沖縄都市モノレール|沖縄都市モノレール線': ['Okinawa Urban Monorail', 'Yui Rail', '冲绳都市单轨电车', 'ゆいレール', '유이레일'],
    '東京都|10号線新宿線': ['Toei Shinjuku Line', '都营新宿线', '도에이 신주쿠선'],
    '東京都|1号線浅草線': ['Toei Asakusa Line', '都营浅草线', '도에이 아사쿠사선'],
    '東京都|12号線大江戸線': ['Toei Oedo Line', '都营大江户线', '도에이 오에도선'],
    '東京都|6号線三田線': ['Toei Mita Line', '都营三田线', '도에이 미타선'],
    '東京都|荒川線': ['Tokyo Sakura Tram', 'Arakawa Line', '荒川线', '도쿄 사쿠라 트램'],
    '東京地下鉄|3号線銀座線': ['Tokyo Metro Ginza Line', '银座线', '긴자선'],
    '東京地下鉄|4号線丸ノ内線': ['Tokyo Metro Marunouchi Line', '丸之内线', '마루노우치선'],
    '東京地下鉄|2号線日比谷線': ['Tokyo Metro Hibiya Line', '日比谷线', '히비야선'],
    '大阪市高速電気軌道|1号線(御堂筋線)': ['Midosuji Line', '御堂筋线', '미도스지선'],
    '近畿日本鉄道|けいはんな線': ['Keihanna Line', 'けいはんな线', '게이한나선'],
    '北大阪急行電鉄|南北線': ['Kita-Osaka Kyuko Line', '北大阪急行线', '기타오사카 급행선'],
}

QUICK_VIEWS = [
    {'id': 'shinkansen', 'filter': {'inst': 'shinkansen'}, 'bbox': None},
    {'id': 'tokyo', 'filter': {}, 'bbox': [138.8, 34.9, 140.9, 36.3]},
    {'id': 'osaka', 'filter': {}, 'bbox': [134.8, 34.3, 136.0, 35.1]},
    {'id': 'hokkaido', 'filter': {}, 'bbox': [139.4, 41.3, 145.9, 45.6]},
    {'id': 'okinawa', 'filter': {}, 'bbox': [127.5, 25.9, 128.5, 26.9]},
]

REQUIRED_SECTION = ['N02_001', 'N02_002', 'N02_003', 'N02_004']
REQUIRED_STATION = ['N02_001', 'N02_002', 'N02_003', 'N02_004', 'N02_005', 'N02_005c', 'N02_005g']


def download(url: str, path: str):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return
    os.makedirs(os.path.dirname(path), exist_ok=True)
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (PlanetGIS data build)'})
    tmp = path + '.part'
    with urllib.request.urlopen(req, timeout=300) as r, open(tmp, 'wb') as f:
        while True:
            chunk = r.read(1 << 20)
            if not chunk:
                break
            f.write(chunk)
    os.replace(tmp, path)


def ensure_n02():
    sec = os.path.join(N02_GEOJSON_DIR, 'N02-25_RailroadSection.geojson')
    sta = os.path.join(N02_GEOJSON_DIR, 'N02-25_Station.geojson')
    if os.path.exists(sec) and os.path.exists(sta):
        return sec, sta
    zpath = os.path.join(N02_DIR, 'N02-25_GML.zip')
    download(N02_ZIP_URL, zpath)
    dest = os.path.join(N02_DIR, 'unzipped')
    os.makedirs(dest, exist_ok=True)
    with zipfile.ZipFile(zpath) as z:
        z.extractall(dest)
    if not (os.path.exists(sec) and os.path.exists(sta)):
        raise SystemExit('N02 解压后未找到 GeoJSON：' + N02_GEOJSON_DIR)
    return sec, sta


def ensure_n03_prefs():
    """都道府县界缓存：不存在时下载 47 个 N03-2025 压缩包并融合（耗时较长）。"""
    if os.path.exists(N03_PREFS):
        return N03_PREFS
    zdir = os.path.join(N03_DIR, 'zips')
    udir = os.path.join(N03_DIR, 'unzipped')
    os.makedirs(zdir, exist_ok=True)
    os.makedirs(udir, exist_ok=True)
    for nn in range(1, 48):
        zpath = os.path.join(zdir, 'N03-20250101_{:02d}_GML.zip'.format(nn))
        download(N03_ZIP_URL.format(nn), zpath)
        out = os.path.join(udir, '{:02d}'.format(nn))
        target = os.path.join(out, 'N03-20250101_{:02d}.geojson'.format(nn))
        if not os.path.exists(target):
            os.makedirs(out, exist_ok=True)
            with zipfile.ZipFile(zpath) as z:
                for member in z.namelist():
                    if member.lower().endswith('.geojson') and 'subprefecture' not in member.lower():
                        with open(target, 'wb') as f:
                            f.write(z.read(member))
                        break
    feats = []
    for nn in range(1, 48):
        path = os.path.join(udir, '{:02d}'.format(nn), 'N03-20250101_{:02d}.geojson'.format(nn))
        fc = json.load(open(path, encoding='utf-8'))
        groups = collections.defaultdict(list)
        for f in fc['features']:
            groups[f['properties'].get('N03_001') or ''].append(f)
        for name, fs in groups.items():
            if not name:
                continue
            geoms = []
            for f in fs:
                try:
                    g = shape(f['geometry'])
                except Exception:
                    continue
                if not g.is_empty:
                    geoms.append(shapely.set_precision(g, 1e-6))
            if not geoms:
                continue
            u = unary_union(geoms)
            if not u.is_valid:
                u = u.buffer(0)
            u = u.simplify(0.0005, preserve_topology=True)
            feats.append({'type': 'Feature', 'properties': {'name': name}, 'geometry': mapping(u)})
    with open(N03_PREFS, 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': feats}, f, ensure_ascii=False, separators=(',', ':'))
    return N03_PREFS


def haversine_km(a, b):
    lon1, lat1 = a
    lon2, lat2 = b
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = p2 - p1
    dl = math.radians(lon2 - lon1)
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * 6371.0088 * math.asin(min(1.0, math.sqrt(h)))


def midpoint_on_line(coords):
    """沿折线里程中点（插值在原始线段上）。"""
    if len(coords) == 1:
        return coords[0]
    segs = []
    total = 0.0
    for i in range(1, len(coords)):
        d = haversine_km(coords[i - 1], coords[i])
        segs.append(d)
        total += d
    if total <= 0:
        return coords[0]
    half = total / 2
    acc = 0.0
    for i, d in enumerate(segs):
        if d > 0 and acc + d >= half:
            t = (half - acc) / d
            return (coords[i][0] + (coords[i + 1][0] - coords[i][0]) * t,
                    coords[i][1] + (coords[i + 1][1] - coords[i][1]) * t)
        acc += d
    return coords[-1]


def norm_line(line, op):
    key = (line, op)
    if key in SWAP_FIX:
        return SWAP_FIX[key]
    return key


def derive_tech(name, op, classes, class_counts):
    """返回 (primary_tech, techs)。classes 为 N02_001 字符串列表。"""
    if (op, name) in SUBWAY_SET:
        return 'subway', ['subway']
    tech_counts = collections.Counter()
    for c in classes:
        t = CLASS_TECH.get(c)
        if not t:
            continue
        if t == 'tram' and (op, name) in TRAM_EXCLUDE:
            continue
        tech_counts[t] += class_counts.get(c, 1)
    if not tech_counts:
        return 'rail', ['rail']
    primary = max(tech_counts.items(), key=lambda kv: (kv[1], -TECH_ORDER.index(kv[0]) if kv[0] in TECH_ORDER else 99))[0]
    techs = [t for t in TECH_ORDER if t in tech_counts]
    return primary, techs


def round_coords(coords, nd=5):
    return [[round(p[0], nd), round(p[1], nd)] for p in coords]


def main():
    os.makedirs(OUT, exist_ok=True)
    sec_path, sta_path = ensure_n02()
    prefs_path = ensure_n03_prefs()

    transformer = Transformer.from_crs('EPSG:6668', 'EPSG:4326', always_xy=True)

    # ── 都道府县多边形 ──
    pref_fc = json.load(open(prefs_path, encoding='utf-8'))
    pref_geoms, pref_names = [], []
    for f in pref_fc['features']:
        g = shape(f['geometry'])
        if not g.is_valid:
            g = g.buffer(0)
        pref_geoms.append(g)
        pref_names.append(f['properties']['name'])
    shapely.prepare(pref_geoms)
    pref_tree = STRtree(pref_geoms)

    def find_pref(pt):
        p = Point(pt[0], pt[1])
        for idx in pref_tree.query(p):
            if pref_geoms[int(idx)].contains(p):
                return pref_names[int(idx)], 'contains'
        idx = int(pref_tree.nearest(p))
        if pref_geoms[idx].distance(p) < 0.05:
            return pref_names[idx], 'nearest'
        return '', 'unassigned'

    # ── 读取 N02 ──
    report = {
        'missingFields': {'sections': {}, 'stations': {}},
        'fieldAnomalies': [],
        'coordinateAnomalies': {},
        'linkChecks': {},
    }
    sec_fc = json.load(open(sec_path, encoding='utf-8'))
    sta_fc = json.load(open(sta_path, encoding='utf-8'))

    sections = []
    sec_geom_bad = 0
    sec_out_bbox = 0
    sec_swap = 0
    for f in sec_fc['features']:
        props = f.get('properties') or {}
        for k in REQUIRED_SECTION:
            if not props.get(k):
                report['missingFields']['sections'][k] = report['missingFields']['sections'].get(k, 0) + 1
        geom = f.get('geometry') or {}
        if geom.get('type') != 'LineString':
            sec_geom_bad += 1
            continue
        coords = geom.get('coordinates') or []
        if len(coords) < 2:
            sec_geom_bad += 1
            continue
        xs = [c[0] for c in coords]
        ys = [c[1] for c in coords]
        nxs, nys = transformer.transform(xs, ys)
        wcoords = list(zip(nxs, nys))
        for x, y in wcoords:
            if not (122 <= x <= 146 and 24 <= y <= 46):
                sec_out_bbox += 1
        line, op = norm_line(props.get('N02_003', ''), props.get('N02_004', ''))
        if (line, op) != (props.get('N02_003', ''), props.get('N02_004', '')):
            sec_swap += 1
            if len(report['fieldAnomalies']) < 20:
                report['fieldAnomalies'].append({
                    'layer': 'RailroadSection', 'type': 'line/operator swapped',
                    'raw': [props.get('N02_003'), props.get('N02_004')], 'fixed': [line, op],
                })
        sections.append({
            'line': line, 'op': op, 'inst': str(props.get('N02_002', '')),
            'cls': str(props.get('N02_001', '')), 'coords': wcoords,
        })
    report['coordinateAnomalies']['sectionsOutOfJapanBBox'] = sec_out_bbox
    report['coordinateAnomalies']['sectionsBadGeometry'] = sec_geom_bad
    report['fieldAnomalies'].append({'layer': 'RailroadSection', 'type': 'swappedRowsFixed', 'count': sec_swap})

    # ── 线路实体归并 ──
    line_map = {}
    for s in sections:
        key = (s['line'], s['op'], s['inst'])
        ent = line_map.get(key)
        if ent is None:
            ent = {'name': s['line'], 'op': s['op'], 'inst': s['inst'], 'sections': [],
                   'classes': collections.Counter()}
            line_map[key] = ent
        ent['sections'].append(s['coords'])
        ent['classes'][s['cls']] += 1

    sorted_keys = sorted(line_map.keys(), key=lambda k: (int(k[2]) if k[2].isdigit() else 9, k[1], k[0]))
    line_key_to_id = {}
    lines = []
    for i, key in enumerate(sorted_keys, 1):
        ent = line_map[key]
        line_key_to_id[key] = i
        inst = INST_CODES.get(ent['inst'], 'private')
        primary_tech, techs = derive_tech(ent['name'], ent['op'], list(ent['classes'].keys()), ent['classes'])
        bb = [180.0, 90.0, -180.0, -90.0]
        length_km = 0.0
        for coords in ent['sections']:
            for x, y in coords:
                if x < bb[0]: bb[0] = x
                if y < bb[1]: bb[1] = y
                if x > bb[2]: bb[2] = x
                if y > bb[3]: bb[3] = y
            for j in range(1, len(coords)):
                length_km += haversine_km(coords[j - 1], coords[j])
        lines.append({
            'id': i, 'name': ent['name'], 'op': ent['op'], 'inst': inst,
            'tech': primary_tech, 'techs': techs,
            'cls': sorted(ent['classes'].keys(), key=lambda c: int(c) if c.isdigit() else 99),
            'clsCounts': {k: v for k, v in ent['classes'].items()},
            'sections': len(ent['sections']), 'lengthKm': round(length_km, 1),
            'bb': [round(v, 4) for v in bb],
            'coords': ent['sections'],
            'prefs': [], 'stations': 0,
        })
    line_by_id = {l['id']: l for l in lines}

    # ── 车站记录 → 分组 ──
    groups = {}
    sta_out_bbox = 0
    sta_geom_bad = 0
    sta_missing_link = 0
    sta_swap = 0
    name_conflicts = 0
    for f in sta_fc['features']:
        props = f.get('properties') or {}
        for k in REQUIRED_STATION:
            if not props.get(k):
                report['missingFields']['stations'][k] = report['missingFields']['stations'].get(k, 0) + 1
        geom = f.get('geometry') or {}
        if geom.get('type') != 'LineString':
            sta_geom_bad += 1
            continue
        coords = geom.get('coordinates') or []
        if len(coords) < 1:
            sta_geom_bad += 1
            continue
        xs = [c[0] for c in coords]
        ys = [c[1] for c in coords]
        nxs, nys = transformer.transform(xs, ys)
        wcoords = list(zip(nxs, nys))
        for x, y in wcoords:
            if not (122 <= x <= 146 and 24 <= y <= 46):
                sta_out_bbox += 1
        mid = midpoint_on_line(wcoords)
        line, op = norm_line(props.get('N02_003', ''), props.get('N02_004', ''))
        if (line, op) != (props.get('N02_003', ''), props.get('N02_004', '')):
            sta_swap += 1
        inst = str(props.get('N02_002', ''))
        lid = line_key_to_id.get((line, op, inst))
        if lid is None:
            sta_missing_link += 1
        gid = props.get('N02_005g', '')
        g = groups.get(gid)
        if g is None:
            g = {'id': gid, 'name': props.get('N02_005', ''), 'rows': []}
            groups[gid] = g
        elif g['name'] != props.get('N02_005', ''):
            name_conflicts += 1
        g['rows'].append({'mid': mid, 'lid': lid, 'line': line, 'op': op, 'inst': inst, 'cls': str(props.get('N02_001', ''))})
    report['coordinateAnomalies']['stationsOutOfJapanBBox'] = sta_out_bbox
    report['coordinateAnomalies']['stationsBadGeometry'] = sta_geom_bad
    report['fieldAnomalies'].append({'layer': 'Station', 'type': 'swappedRowsFixed', 'count': sta_swap})
    report['linkChecks']['stationRowsMissingLineEntity'] = sta_missing_link
    report['linkChecks']['stationGroupNameConflicts'] = name_conflicts

    # 分组代表点：距分组质心最近的记录中点
    stations = []
    spread_km = []
    pref_counts = collections.Counter()
    pref_join_modes = collections.Counter()
    unassigned = []
    for gid, g in groups.items():
        mids = [r['mid'] for r in g['rows']]
        cx = sum(p[0] for p in mids) / len(mids)
        cy = sum(p[1] for p in mids) / len(mids)
        best = min(mids, key=lambda p: (p[0] - cx) ** 2 + (p[1] - cy) ** 2)
        if len(mids) > 1:
            spread = max(haversine_km(best, p) for p in mids)
            spread_km.append((round(spread, 3), g['name'], gid))
        pref, mode = find_pref(best)
        pref_join_modes[mode] += 1
        if not pref:
            unassigned.append({'id': gid, 'name': g['name']})
        pref_counts[pref] += 1
        lids = sorted({r['lid'] for r in g['rows'] if r['lid'] is not None})
        ops = sorted({r['op'] for r in g['rows']})
        insts = sorted({r['inst'] for r in g['rows']})
        for lid in lids:
            line_by_id[lid]['stations'] += 1
            if pref and pref not in line_by_id[lid]['prefs']:
                line_by_id[lid]['prefs'].append(pref)
        stations.append({
            'id': gid, 'name': g['name'], 'pref': pref,
            'lines': lids, 'ops': ops, 'insts': insts,
            'lon': round(best[0], 6), 'lat': round(best[1], 6),
            'records': len(g['rows']),
        })
    stations.sort(key=lambda s: s['id'])
    spread_km.sort(reverse=True)
    report['coordinateAnomalies']['stationGroupsUnassignedPref'] = len(unassigned)
    report['prefJoinModes'] = dict(pref_join_modes)
    report['coordinateAnomalies']['stationGroupMaxSpreadKm'] = spread_km[:12]
    report['linkChecks']['lineEntitiesWithoutStations'] = [
        {'id': l['id'], 'name': l['name'], 'op': l['op'], 'inst': l['inst'], 'tech': l['tech']}
        for l in lines if l['stations'] == 0
    ]

    # ── 写出线路（两级简化） ──
    def write_lines(fname, tol):
        feats = []
        total_pts = 0
        for l in lines:
            multi = []
            for coords in l['coords']:
                if tol <= 0:
                    simp = coords
                else:
                    ls = shapely.LineString(coords)
                    s = ls.simplify(tol, preserve_topology=False)
                    simp = list(s.coords) if len(s.coords) >= 2 else [coords[0], coords[-1]]
                rc = round_coords(simp, 5)
                total_pts += len(rc)
                multi.append(rc)
            props = {
                'id': l['id'], 'name': l['name'], 'op': l['op'], 'inst': l['inst'],
                'tech': l['tech'], 'techs': l['techs'], 'cls': l['cls'],
                'prefs': l['prefs'], 'st': l['stations'], 'len': l['lengthKm'], 'bb': l['bb'],
            }
            feats.append({'type': 'Feature', 'properties': props,
                          'geometry': {'type': 'MultiLineString', 'coordinates': multi}})
        fc = {'type': 'FeatureCollection', 'features': feats}
        path = os.path.join(OUT, fname)
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(fc, f, ensure_ascii=False, separators=(',', ':'))
        return path, len(feats), total_pts

    low_path, low_n, low_pts = write_lines('lines_low.json', 0.0015)
    high_path, high_n, high_pts = write_lines('lines_high.json', 0.0003)

    # ── 写车站 ──
    sta_feats = []
    for s in stations:
        sta_feats.append({
            'type': 'Feature',
            'properties': {
                'id': s['id'], 'name': s['name'], 'pref': s['pref'],
                'lines': s['lines'], 'ops': s['ops'], 'insts': s['insts'],
                'n': s['records'],
            },
            'geometry': {'type': 'Point', 'coordinates': [s['lon'], s['lat']]},
        })
    sta_out = os.path.join(OUT, 'stations.json')
    with open(sta_out, 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': sta_feats}, f, ensure_ascii=False, separators=(',', ':'))

    # ── 都道府县界叠加层（轻量） ──
    pref_feats = []
    for name, g in zip(pref_names, pref_geoms):
        polys = list(g.geoms) if g.geom_type == 'MultiPolygon' else [g]
        kept = []
        for p in polys:
            if p.area < 1e-4:
                continue
            sp = p.simplify(0.012, preserve_topology=True)
            if sp.is_empty:
                continue
            sp = shapely.set_precision(sp, 0.0001)
            if sp.is_empty:
                continue
            if sp.geom_type == 'MultiPolygon':
                kept.extend(list(sp.geoms))
            elif sp.geom_type == 'Polygon':
                kept.append(sp)
        kept = [q for q in kept if not q.is_empty]
        if not kept:
            continue
        info = PREF_TABLE.get(name, (name, name, '', ''))
        mp = MultiPolygon(kept) if len(kept) > 1 else kept[0]
        pref_feats.append({
            'type': 'Feature',
            'properties': {'name': name, 'romaji': info[0], 'en': info[1], 'region': info[2], 'regionEn': info[3]},
            'geometry': mapping(mp),
        })
    pref_out = os.path.join(OUT, 'prefs.geojson')
    with open(pref_out, 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': pref_feats}, f, ensure_ascii=False, separators=(',', ':'))

    # ── 统计与验收自检 ──
    inst_counts = collections.Counter(l['inst'] for l in lines)
    tech_counts = collections.Counter(l['tech'] for l in lines)
    shinkansen_lines = [
        {'id': l['id'], 'name': l['name'], 'op': l['op'], 'st': l['stations'], 'len': l['lengthKm']}
        for l in lines if l['inst'] == 'shinkansen'
    ]
    used_names = {s['name'] for s in stations}
    unused_station_alias = sorted(k for k in STATION_ALIASES if k not in used_names)
    used_ops = {l['op'] for l in lines}
    unused_op_alias = sorted(k for k in OP_ALIASES if k not in used_ops)
    used_line_keys = {l['op'] + '|' + l['name'] for l in lines}
    unused_line_alias = sorted(k for k in LINE_ALIASES if k not in used_line_keys)
    unused_subway = sorted('%s|%s' % k for k in SUBWAY_LINES if '%s|%s' % k not in used_line_keys)

    by_name = collections.defaultdict(list)
    for s in stations:
        by_name[s['name']].append(s)

    print('=' * 70)
    print('日本铁路与车站数据 · %s · 基准日 %s' % (VERSION, BASE_DATE))
    print('线路记录（RailroadSection）: %d' % len(sections))
    print('线路实体（路線名 × 事業者 × 事業者種別）: %d' % len(lines))
    print('车站记录（Station）: %d' % len(sta_fc['features']))
    print('去重后车站（N02_005g 分组）: %d' % len(stations))
    print('都道府县: %d（有车站 %d）' % (len(pref_names), len([k for k in pref_counts if k])))
    print('线路类型（事业者种别）:', dict(inst_counts))
    print('技术类别（主类）:', dict(tech_counts))
    print('简化点数: low=%d (%d 条) / high=%d (%d 条)' % (low_pts, low_n, high_pts, high_n))
    print('文件大小: low=%.2fMB high=%.2fMB stations=%.2fMB prefs=%.2fMB' % (
        os.path.getsize(low_path) / 1e6, os.path.getsize(high_path) / 1e6,
        os.path.getsize(sta_out) / 1e6, os.path.getsize(pref_out) / 1e6))
    print('缺失字段:', report['missingFields'])
    print('坐标异常:', report['coordinateAnomalies']['sectionsOutOfJapanBBox'], 'section /',
          report['coordinateAnomalies']['stationsOutOfJapanBBox'], 'station 越界；',
          '未归属都道府县', report['coordinateAnomalies']['stationGroupsUnassignedPref'],
          '；pref 结合方式', dict(pref_join_modes))
    print('异常字段:', report['fieldAnomalies'])
    print('无车站线路实体:', report['linkChecks']['lineEntitiesWithoutStations'])
    print('车站行缺失线路:', sta_missing_link, '；同名分组名冲突:', name_conflicts)
    print('未命中的别名: station=%s op=%s line=%s subway=%s' % (
        unused_station_alias, unused_op_alias, unused_line_alias, unused_subway))
    print('新干线线路 (%d):' % len(shinkansen_lines))
    for x in shinkansen_lines:
        print('  #%d %s / %s  %d 站 %.1f km' % (x['id'], x['name'], x['op'], x['st'], x['len']))
    print('冲绳单轨:', [(l['id'], l['name'], l['op'], l['tech'], l['stations']) for l in lines if '沖縄' in l['op']])
    print('验收车站:')
    for nm in ['東京', '新宿', '新大阪', '札幌', '博多', '県庁前', '那覇空港']:
        for s in by_name.get(nm, []):
            ls = ['%s(%s/%s)' % (line_by_id[i]['name'], line_by_id[i]['op'], line_by_id[i]['tech']) for i in s['lines']]
            print('  %s #%s [%s] %.4f,%.4f  %s' % (s['name'], s['id'], s['pref'], s['lon'], s['lat'], '; '.join(ls)))
    print('=' * 70)

    # ── meta.json ──
    meta = {
        'slug': 'japan-railways',
        'version': VERSION,
        'baseDate': BASE_DATE,
        'published': '2026-04',
        'built': datetime.date.today().isoformat(),
        'crs': 'JGD2011 (EPSG:6668) → WGS84 (EPSG:4326)',
        'source': {
            'railway': {
                'name': '国土数値情報 鉄道データ N02-25（2025年度）',
                'publisher': '国土交通省',
                'url': 'https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html',
                'zip': N02_ZIP_URL,
                'license': 'CC BY 4.0',
                'licenseUrl': 'https://creativecommons.org/licenses/by/4.0/',
                'baseDate': BASE_DATE,
            },
            'admin': {
                'name': '国土数値情報 行政区域データ N03-2025（2025-01-01）',
                'publisher': '国土交通省',
                'url': 'https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2025.html',
                'license': 'CC BY 4.0',
                'licenseUrl': 'https://creativecommons.org/licenses/by/4.0/',
            },
            'processing': 'PlanetGIS：按 N02_005g 分组合并车站、折线里程中点生成代表点、按线路归并并两级简化、以 N03-2025 空间结合都道府县。',
        },
        'counts': {
            'lineRecords': len(sections),
            'lineEntities': len(lines),
            'stationRecords': len(sta_fc['features']),
            'stations': len(stations),
            'prefectures': len([k for k in pref_counts if k]),
            'linesByInst': dict(inst_counts),
            'linesByTech': dict(tech_counts),
            'stationsByPref': {k: v for k, v in sorted(pref_counts.items()) if k},
            'shinkansenLines': len(shinkansen_lines),
            'stationRecordsPerGroup': dict(collections.Counter(s['records'] for s in stations)),
        },
        'files': {
            'linesLow': {'file': 'lines_low.json', 'lines': low_n, 'points': low_pts, 'tolDeg': 0.0015},
            'linesHigh': {'file': 'lines_high.json', 'lines': high_n, 'points': high_pts, 'tolDeg': 0.0003},
            'stations': {'file': 'stations.json', 'features': len(stations)},
            'prefs': {'file': 'prefs.geojson', 'features': len(pref_feats)},
        },
        'instTypes': INST_META,
        'techTypes': TECH_META,
        'classes': {k: {'zh': v[0], 'en': v[1], 'ja': v[2], 'tech': CLASS_TECH.get(k, 'rail')} for k, v in CLASS_NAMES.items()},
        'classification': {
            'institutionField': 'N02_002 事業者種別（1 新幹線 / 2 JR在来線 / 3 公営鉄道 / 4 民営鉄道 / 5 第三セクター）',
            'techField': 'N02_001 鉄道クラス（13 鋼索 / 14・15・22・23 モノレール / 16・24 案内軌条 / 25 浮上 / 21 軌道）+ 地下鉄线路表',
            'subwayLines': [{'operator': op, 'line': ln} for op, ln in SUBWAY_LINES],
            'tramExceptions': [{'operator': op, 'line': ln, 'reason': 'N02_001=21 但为普通铁路'} for op, ln in sorted(TRAM_EXCLUDE)],
            'note': '事业者种别与技术类别是两个独立维度：公营铁道不等于地铁（如鹿児島市、熊本市、函館市为路面电车），民营铁道也不等于普通铁路（如大阪市高速電気軌道为地铁）。',
        },
        'prefectures': [
            {'name': k, 'romaji': v[0], 'en': v[1], 'region': v[2], 'regionEn': v[3]}
            for k, v in PREF_TABLE.items()
        ],
        'quickViews': QUICK_VIEWS,
        'aliases': {
            'stations': STATION_ALIASES,
            'operators': OP_ALIASES,
            'lines': LINE_ALIASES,
        },
        'report': report,
        'acceptance': {
            'shinkansen': shinkansen_lines,
            'okinawa': [{'id': l['id'], 'name': l['name'], 'op': l['op'], 'tech': l['tech'], 'st': l['stations']}
                        for l in lines if '沖縄' in l['op']],
        },
    }
    with open(os.path.join(OUT, 'meta.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False, separators=(',', ':'))


if __name__ == '__main__':
    main()
