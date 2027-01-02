"""用真实行政区边界渲染新增邮编互动地图的封面（1200×675 JPEG）。

输出 public/maps/<slug>/vizmap-<slug>-cover.jpg，供 content/maps/<slug>.md 的 cover 字段引用。
色板与 config.js 的 COLORS 保持一致，几何直接来自各国 areas.geojson。
用法：python3 scripts/gen_postal_covers.py [slug ...]
"""
import json
import math
import os
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPS = os.path.join(ROOT, 'public', 'maps')
FONT = '/System/Library/Fonts/Hiragino Sans GB.ttc'
W, H = 1200, 675
BG = (12, 20, 34)

SPEC = {
    'fr-postal-codes': {
        'title': '法国邮政编码地图', 'sub': '13 大区 · 96 省 · 6064 个 5 位邮编',
        'eyebrow': 'POSTAL CODE · FRANCE', 'bbox': (-5.2, 41.4, 9.4, 50.9),
        'colors': {'首都与北部': (220, 38, 38), '东部与阿尔卑斯': (217, 119, 6),
                   '西部与西南': (37, 99, 235), '地中海与科西嘉': (22, 163, 74)},
        'legend': ['首都与北部', '东部与阿尔卑斯', '西部与西南', '地中海与科西嘉'],
    },
    'es-postal-codes': {
        'title': '西班牙邮政编码地图', 'sub': '17 自治区 · 52 省 · 5 位 Código postal',
        'eyebrow': 'POSTAL CODE · SPAIN', 'bbox': (-18.3, 27.4, 4.5, 44.1),
        'colors': {'北部与西北': (16, 185, 129), '中部高原': (217, 119, 6),
                   '东部与地中海': (37, 99, 235), '南部与岛屿': (220, 38, 38)},
        'legend': ['北部与西北', '中部高原', '东部与地中海', '南部与岛屿'],
    },
    'au-postcodes': {
        'title': '澳大利亚邮政编码地图', 'sub': '8 州与领地 · 4 位 Postcode（含前导零）',
        'eyebrow': 'POSTAL CODE · AUSTRALIA', 'bbox': (112.5, -44.0, 154.5, -10.5),
        'colors': {'东部沿海': (220, 38, 38), '南部与塔斯马尼亚': (217, 119, 6),
                   '西部': (37, 99, 235), '北部与内陆': (16, 163, 124)},
        'legend': ['东部沿海', '南部与塔斯马尼亚', '西部', '北部与内陆'],
    },
    'in-pin-codes': {
        'title': '印度邮政编码地图', 'sub': '34 邦 / 直辖区 · 6 位 PIN Code',
        'eyebrow': 'POSTAL CODE · INDIA', 'bbox': (67.5, 6.0, 97.0, 36.2),
        'colors': {'北部': (220, 38, 38), '东部与东北': (217, 119, 6),
                   '南部': (37, 99, 235), '西部与中部': (16, 163, 124), '岛屿': (147, 51, 234)},
        'legend': ['北部', '东部与东北', '南部', '西部与中部', '岛屿'],
    },
    'it-postal-codes': {
        'title': '意大利邮政编码地图', 'sub': '20 大区 · 107 省 · 5 位 CAP',
        'eyebrow': 'POSTAL CODE · ITALY', 'bbox': (6.4, 35.3, 18.7, 47.2),
        'colors': {'北部': (220, 38, 38), '中部': (217, 119, 6),
                   '南部': (22, 163, 74), '岛屿': (37, 99, 235)},
        'legend': ['北部', '中部', '南部', '岛屿'],
    },
    'pt-postal-codes': {
        'title': '葡萄牙邮政编码地图', 'sub': '20 区 · 308 市镇 · 7 位 Código postal',
        'eyebrow': 'POSTAL CODE · PORTUGAL', 'bbox': (-31.6, 32.2, -6.0, 42.5),
        'colors': {'北部': (220, 38, 38), '中部': (217, 119, 6),
                   '南部与里斯本': (22, 163, 74), '岛屿': (37, 99, 235)},
        'legend': ['北部', '中部', '南部与里斯本', '岛屿'],
    },
    'mx-postal-codes': {
        'title': '墨西哥邮政编码地图', 'sub': '32 州 · 5 位 Código postal',
        'eyebrow': 'POSTAL CODE · MEXICO', 'bbox': (-118.5, 14.4, -86.6, 32.8),
        'colors': {'北部与西北': (220, 38, 38), '中部高原': (217, 119, 6),
                   '南部': (22, 163, 74), '东南与尤卡坦': (37, 99, 235)},
        'legend': ['北部与西北', '中部高原', '南部', '东南与尤卡坦'],
        'legendSide': 'left',
    },
    'ch-postal-codes': {
        'title': '瑞士邮政编码地图', 'sub': '26 州 · 149 区 · 4 位 PLZ',
        'eyebrow': 'POSTAL CODE · SWITZERLAND', 'bbox': (5.9, 45.75, 10.55, 47.85),
        'colors': {'德语区': (37, 99, 235), '法语区': (220, 38, 38),
                   '意大利语区': (22, 163, 74), '多语区': (217, 119, 6)},
        'legend': ['德语区', '法语区', '意大利语区', '多语区'],
    },
    'fi-postal-codes': {
        'title': '芬兰邮政编码地图', 'sub': '18 区 · 67 市镇 · 5 位 postinumero',
        'eyebrow': 'POSTAL CODE · FINLAND', 'bbox': (20.5, 59.7, 31.6, 70.1),
        'colors': {'南部': (220, 38, 38), '西部': (37, 99, 235),
                   '中部与东部': (217, 119, 6), '北部': (22, 163, 74)},
        'legend': ['南部', '西部', '中部与东部', '北部'],
    },
}


def proj(lon, lat, bbox, midlat):
    x0, y0, x1, y1 = bbox
    kx, ky = math.cos(math.radians(midlat)), 1.0
    sx = (W - 160) / ((x1 - x0) * kx)
    sy = (H - 175) / ((y1 - y0) * ky)
    s = min(sx, sy)
    ox = 80 + ((W - 160) - (x1 - x0) * kx * s) / 2
    oy = 145 + ((H - 175) - (y1 - y0) * ky * s) / 2
    return ox + (lon - x0) * kx * s, oy + (y1 - lat) * ky * s


def rings(geom):
    if geom['type'] == 'Polygon':
        return geom['coordinates']
    if geom['type'] == 'MultiPolygon':
        return [r for poly in geom['coordinates'] for r in poly]
    return []


def blend(c, a=0.55):
    return tuple(int(BG[i] * (1 - a) + c[i] * a) for i in range(3))


def render(slug):
    s = SPEC[slug]
    geo = json.load(open(os.path.join(MAPS, slug, 'data', 'areas.geojson'), encoding='utf-8'))
    midlat = (s['bbox'][1] + s['bbox'][3]) / 2
    img = Image.new('RGB', (W, H), BG)
    d = ImageDraw.Draw(img)
    # 经纬网格底纹
    for lon in range(int(s['bbox'][0] // 5) * 5, int(s['bbox'][2]) + 6, 5):
        x, _ = proj(lon, midlat, s['bbox'], midlat)
        d.line([(x, 0), (x, H)], fill=(26, 38, 58), width=1)
    for lat in range(int(s['bbox'][1] // 5) * 5, int(s['bbox'][3]) + 6, 5):
        _, y = proj(midlat, lat, s['bbox'], midlat)
        d.line([(0, y), (W, y)], fill=(26, 38, 58), width=1)

    for f in geo['features']:
        col = blend(s['colors'].get(f['properties']['group'], (120, 140, 170)), 0.62)
        for ring in rings(f['geometry']):
            pts = [proj(p[0], p[1], s['bbox'], midlat) for p in ring]
            if len(pts) >= 3:
                d.polygon(pts, fill=col)
                d.line(pts + [pts[0]], fill=(210, 225, 245), width=1)

    f_eye = ImageFont.truetype(FONT, 18)
    f_title = ImageFont.truetype(FONT, 46)
    f_sub = ImageFont.truetype(FONT, 22)
    d.rectangle([0, 0, W, 125], fill=(10, 16, 28))
    d.text((48, 24), s['eyebrow'], font=f_eye, fill=(125, 211, 252))
    d.text((48, 54), s['title'], font=f_title, fill=(248, 250, 252))
    d.text((50, 108), s['sub'], font=f_sub, fill=(148, 163, 184))

    # 图例（默认右下，可指定左下以避开右下角领土）
    left = s.get('legendSide') == 'left'
    lx = 40 if left else W - 250
    ly = H - 44 - len(s['legend']) * 30
    d.rectangle([lx - 18, ly - 16, lx + 220 if left else W - 24, H - 24], fill=(10, 16, 28))
    for i, g in enumerate(s['legend']):
        y = ly + i * 30
        d.rectangle([lx, y + 4, lx + 14, y + 18], fill=s['colors'][g])
        d.text((lx + 24, y), g, font=f_eye, fill=(226, 232, 240))

    out = os.path.join(MAPS, slug, f'vizmap-{slug}-cover.jpg')
    img.save(out, 'JPEG', quality=88, optimize=True)
    print('cover:', out, os.path.getsize(out))


if __name__ == '__main__':
    for slug in (sys.argv[1:] or list(SPEC)):
        render(slug)
