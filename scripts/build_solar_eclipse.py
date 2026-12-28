#!/usr/bin/env python3
"""日食互动地图数据构建脚本。

用法：
    用法：python3 scripts/build_solar_eclipse.py [--event scripts/eclipse_events/2027-08-02.json] [--only path,cities,...]

设计目标：
  · 一个事件一份配置（scripts/eclipse_events/<eventId>.json），脚本遍历 `scripts/eclipse_events/*.json`
    （跳过 `*-nasa-path.json` / `*-verification.json`），输出到 `public/maps/<slug>/data/`。
  · 未来新增 2028、2030 等日食事件时，只需补一份 Besselian 要素配置（与可选 NASA 路径表），
    复用同一构建脚本与 `public/maps/_shared/eclipse/eclipse-core.js` 浏览器内核。
  · 输出：
      event.json        事件元数据 + 贝塞尔要素 + 时间轴 + 验证摘要
      path.geojson      全食带面、中心线、南北极限、每 10 分钟等时线
      penumbra.geojson  日偏食可见范围（半影区，0.25° 网格等值面）
      countries.json    可见全食 / 仅见偏食国家清单
      highlights.json   经核验的重点观测城市（全食 + 主要偏食城市）
      cities.json       城市检索库（GeoNames cities15000，pop ≥ 50,000，含多语言名与 2027-08-02 时区偏移）
      tzgrid.json       可见区 0.5° 时区格点（点击任意位置时换算当地时间）
"""
from __future__ import annotations

import argparse
import base64
import json
import math
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import contourpy
import numpy as np
import tzdata
import zoneinfo
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, mapping, shape
from shapely.ops import unary_union
from timezonefinder import TimezoneFinder

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))
from eclipse_core import (  # noqa: E402
    B_AXIS, E2, RAD, SUN_HORIZON, EclipseEvent, load_event,
)

# 统一使用 pip 安装的最新 IANA 时区库（tzdata），避免依赖 macOS 自带旧版
zoneinfo.reset_tzpath(to=[str(Path(tzdata.__file__).parent / 'zoneinfo')])

DATA_DIR_ROOT = ROOT / 'public' / 'maps'
EVENTS_DIR = ROOT / 'scripts' / 'eclipse_events'
NASA_PATH_FILE = EVENTS_DIR / '2027-08-02-nasa-path.json'
COUNTRIES_GEOJSON = ROOT / 'public' / 'maps' / 'world-population' / 'data' / 'countries.geojson'
CITIES_TXT = Path('/tmp/cities15000/cities15000.txt')
CITIES_TXT_ALT = ROOT / 'scripts' / 'eclipse_events' / 'cities15000.txt'

EVENT_DATE = '2027-08-02'


# ─────────────────────────────────────────────────────────
# 通用工具
# ───────────────────────────────────────────────────────────
def utc_label(ev: EclipseEvent, ut_hour: float) -> str:
    return ev.utc_string(ut_hour)


def ut_hour_to_str(ev: EclipseEvent, ut_hour: float | None, offset_min: int = 0) -> str | None:
    if ut_hour is None:
        return None
    base = datetime.fromisoformat(ev.cfg['epochTdtUtc']).replace(tzinfo=timezone.utc)
    dt = base + timedelta(hours=ut_hour, minutes=offset_min)
    return dt.strftime('%H:%M:%S')


def zone_info(tz_name: str, at: datetime) -> dict:
    z = zoneinfo.ZoneInfo(tz_name)
    dt = at.astimezone(z)
    off = dt.utcoffset() or timedelta(0)
    mins = int(off.total_seconds() // 60)
    abbr = dt.tzname() or tz_name
    if abbr.startswith(('+', '-')) or abbr.startswith('GMT'):
        abbr = None
    return {'name': tz_name, 'offsetMin': mins, 'abbr': abbr or ''}


def round_coords(coords, nd=4):
    return [[round(float(x), nd), round(float(y), nd)] for x, y in coords]


# ───────────────────────────────────────────────────────────
# 1. 时间轴与全球接触时刻
# ───────────────────────────────────────────────────────────
def _bisect_root(f, a, b, it=70):
    fa = f(a)
    for _ in range(it):
        m = (a + b) / 2.0
        fm = f(m)
        if (fa <= 0) == (fm <= 0):
            a, fa = m, fm
        else:
            b = m
    return (a + b) / 2.0


def _scan_roots(f, lo, hi, n=3000):
    roots = []
    prev_t, prev_v = lo, f(lo)
    for i in range(1, n + 1):
        t = lo + (hi - lo) * i / n
        v = f(t)
        if v == 0:
            roots.append(t)
        elif (prev_v < 0) != (v < 0):
            roots.append(_bisect_root(f, prev_t, t))
        prev_t, prev_v = t, v
    return roots


def compute_timeline(ev: EclipseEvent) -> dict:
    """全球接触时刻：半影接触（偏食始/终）、本影接触（全食始/终）、中心线进入/离开地面。"""

    def f_pen(t):
        x, y, d, l1, l2, mu = ev.bessel(t)
        return math.hypot(x, y) - (1.0 + l1)          # 半影锥外缘与地球相切

    def f_tot(t):
        x, y, d, l1, l2, mu = ev.bessel(t)
        return math.hypot(x, y) - (1.0 - l2)          # 本影锥外缘与地球相切（l2 < 0）

    pen = _scan_roots(f_pen, ev.t_lo, ev.t_hi)
    tot = _scan_roots(f_tot, ev.t_lo, ev.t_hi)
    if len(pen) != 2 or len(tot) != 2:
        raise RuntimeError(f'接触时刻求解失败 pen={pen} tot={tot}')

    # 中心线进入 / 离开地面：影轴与椭球相切（太阳几何高度 0°）的时刻
    # axis_point() 在相切前返回 None，在相切后返回交点；用二分定位首个/末个有交点的时刻
    def has_axis(t):
        return ev.axis_point(t) is not None

    lo, hi = ev.t_lo, 0.0
    # 找中点附近必定存在
    mid = 0.0
    for _ in range(70):
        m = (lo + hi) / 2
        if has_axis(m):
            hi = m
        else:
            lo = m
    central_start = hi
    lo, hi = 0.0, ev.t_hi
    for _ in range(70):
        m = (lo + hi) / 2
        if has_axis(m):
            lo = m
        else:
            hi = m
    central_end = lo

    g_ut = None
    gu = ev.cfg['greatestEclipse']['ut']
    hh, mm, ss = gu.split(':')
    g_ut = int(hh) + int(mm) / 60 + float(ss) / 3600

    def entry(ut_h):
        return {
            'utHour': round(ut_h, 6),
            'utc': ev.utc_string(ut_h),
        }

    return {
        'partialStart': entry(ev.ut_hour(pen[0])),
        'totalStart': entry(ev.ut_hour(tot[0])),
        'centralStart': entry(ev.ut_hour(central_start)),
        'greatest': {'utHour': g_ut, 'utc': f"{EVENT_DATE} {gu}"},
        'centralEnd': entry(ev.ut_hour(central_end)),
        'totalEnd': entry(ev.ut_hour(tot[1])),
        'partialEnd': entry(ev.ut_hour(pen[1])),
        '_t': {'pen': pen, 'tot': tot, 'central': [central_start, central_end]},
    }


# ───────────────────────────────────────────────────────────
# 2. 全食带宽 / 中心线采样 + 与 NASA 路径表对照
# ───────────────────────────────────────────────────────────
def sample_path(ev: EclipseEvent, timeline: dict) -> dict:
    t_c0, t_c1 = timeline['_t']['central']
    # 自适应步长：两端影速快，加密到 0.25 分钟；中段 1 分钟
    ts = []
    t = t_c0
    guard = 0
    while t < t_c1 and guard < 2000:
        ts.append(t)
        near_end = (t - t_c0) < 0.55 or (t_c1 - t) < 0.5
        t += (0.25 if near_end else 1.0) / 60.0
        guard += 1
    ts.append(t_c1)

    samples = []
    for t in ts:
        axis = ev.axis_point(t)
        if not axis:
            continue
        lat, lon, zeta = axis
        w = ev.path_width_at(t)
        if not w:
            continue
        r = ev.local(lat, lon)
        samples.append({
            't': t,
            'ut': ev.ut_hour(t),
            'lat': lat, 'lon': lon,
            'n': list(w['north']), 's': list(w['south']),
            'width': w['width_km'],
            'dur': r.totality_sec,
            'mag': r.magnitude,
            'alt': r.sun_alt,
            'az': r.sun_az,
            'kind': r.kind,
        })
    return {'samples': samples, 't0': t_c0, 't1': t_c1}


def build_path_geojson(ev: EclipseEvent, path: dict) -> dict:
    samples = path['samples']
    north = [[s['n'][1], s['n'][0]] for s in samples]
    south = [[s['s'][1], s['s'][0]] for s in samples]
    center = [[s['lon'], s['lat']] for s in samples]
    ring = north + list(reversed(south)) + [north[0]]

    # 每 10 分钟等时线
    iso_feats = []
    iso_lines = []
    label_feats = []
    t_c0, t_c1 = path['t0'], path['t1']
    ut0 = ev.ut_hour(t_c0)
    ut1 = ev.ut_hour(t_c1)
    m0 = math.ceil(ut0 * 6.0 - 1e-9) / 6.0     # 10 分钟对齐
    ut = m0
    while ut <= ut1 + 1e-9:
        t = ut + ev.delta_t / 3600.0 - ev.t0
        w = ev.path_width_at(t)
        if w:
            hh = int(ut)
            mm = int(round((ut - hh) * 60))
            if mm == 60:
                hh += 1; mm = 0
            label = f'{hh:02d}:{mm:02d}'
            iso_lines.append({
                'type': 'Feature',
                'properties': {'kind': 'iso', 'ut': round(ut, 4), 'label': label},
                'geometry': {'type': 'LineString',
                             'coordinates': round_coords([w['south'][::-1], w['north'][::-1]])},
            })
            label_feats.append({
                'type': 'Feature',
                'properties': {'kind': 'isoLabel', 'ut': round(ut, 4), 'label': label},
                'geometry': {'type': 'Point',
                             'coordinates': round_coords([w['center'][::-1]])[0]},
            })
        ut += 1.0 / 6.0

    feats = [
        {
            'type': 'Feature',
            'properties': {
                'kind': 'band',
                'widthKmMax': round(max(s['width'] for s in samples), 1),
                'durationSecMax': round(max(s['dur'] for s in samples), 1),
            },
            'geometry': {'type': 'Polygon', 'coordinates': [round_coords(ring)]},
        },
        {
            'type': 'Feature',
            'properties': {'kind': 'center'},
            'geometry': {'type': 'LineString', 'coordinates': round_coords(center)},
        },
        {
            'type': 'Feature',
            'properties': {'kind': 'north'},
            'geometry': {'type': 'LineString', 'coordinates': round_coords(north)},
        },
        {
            'type': 'Feature',
            'properties': {'kind': 'south'},
            'geometry': {'type': 'LineString', 'coordinates': round_coords(south)},
        },
    ]
    return {'type': 'FeatureCollection', 'features': feats + iso_lines + label_feats}


def verify_against_nasa(ev: EclipseEvent, timeline: dict, path: dict) -> dict:
    if not NASA_PATH_FILE.exists():
        return {}
    ref = json.loads(NASA_PATH_FILE.read_text(encoding='utf-8'))
    rows = [r for r in ref['rows'] if r.get('time') != 'Limits']
    diffs = []
    maxes = {'centerKm': 0, 'widthKm': 0, 'durSec': 0, 'mag': 0, 'altDeg': 0, 'azDeg': 0, 'timeSec': 0}

    def hav_km(lat1, lon1, lat2, lon2):
        R = 6371.0088
        p1, p2 = math.radians(lat1), math.radians(lat2)
        dp = p2 - p1
        dl = math.radians(lon2 - lon1)
        a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
        return 2 * R * math.asin(min(1.0, math.sqrt(a)))

    for r in rows:
        hh, mm = map(int, r['time'].split(':'))
        ut = hh + mm / 60.0
        t = ut + ev.delta_t / 3600.0 - ev.t0
        ax = ev.axis_point(t)
        if not ax:
            diffs.append({'time': r['time'], 'error': 'no_axis'})
            continue
        c = r['center']
        d_center = hav_km(ax[0], ax[1], c[0], c[1])
        w = ev.path_width_at(t)
        width = w['width_km'] if w else None
        loc = ev.local(c[0], c[1])
        tmax_ut = ev.ut_hour(loc.tmax) if loc.tmax is not None else None
        d = {
            'time': r['time'],
            'centerKm': round(d_center, 3),
            'widthKm': round(width - r['widthKm'], 2) if width is not None else None,
            'durSec': round(loc.totality_sec - r['durationSec'], 3),
            'mag': round(loc.magnitude - r['ratio'], 5),
            'altDeg': round(loc.sun_alt - r['sunAlt'], 2),
            'azDeg': round(loc.sun_az - r['sunAz'], 2) if r.get('sunAz') is not None else None,
            'timeSec': round((tmax_ut - ut) * 3600.0, 1) if tmax_ut is not None else None,
        }
        diffs.append(d)
        maxes['centerKm'] = max(maxes['centerKm'], d_center)
        if d['widthKm'] is not None:
            maxes['widthKm'] = max(maxes['widthKm'], abs(d['widthKm']))
        maxes['durSec'] = max(maxes['durSec'], abs(d['durSec']))
        maxes['mag'] = max(maxes['mag'], abs(d['mag']))
        maxes['altDeg'] = max(maxes['altDeg'], abs(d['altDeg']))
        if d['azDeg'] is not None:
            maxes['azDeg'] = max(maxes['azDeg'], abs(d['azDeg']))
        if d['timeSec'] is not None:
            maxes['timeSec'] = max(maxes['timeSec'], abs(d['timeSec']))

    summary = {
        'source': ref.get('_url'),
        'credit': ref.get('_credit'),
        'deltaT': ref.get('deltaT'),
        'rowsCompared': len(rows),
        'max': {k: round(v, 3) for k, v in maxes.items()},
        'note': 'NASA path table rows are compared at each published UT (every 2 min): '
                'centre-line position, path width, central duration, magnitude ratio, Sun altitude/azimuth and time of greatest eclipse.',
    }
    # full detail stored beside event config for audit
    out_file = EVENTS_DIR / f"{ev.cfg['eventId']}-verification.json"
    out_file.write_text(json.dumps({
        'eventId': ev.cfg['eventId'],
        'nasa': summary,
        'rows': diffs,
        'timelineCheck': {
            'nasaPublished': {
                'partialBegin': '07:30:03', 'totalBegin': '08:23:25',
                'greatest': '10:06:41', 'totalEnd': '11:49:47', 'partialEnd': '12:43:07',
            },
            'computed': {
                'partialBegin': timeline['partialStart']['utc'],
                'totalBegin': timeline['totalStart']['utc'],
                'greatest': timeline['greatest']['utc'],
                'totalEnd': timeline['totalEnd']['utc'],
                'partialEnd': timeline['partialEnd']['utc'],
            },
            'note': 'NASA published global contact times include atmospheric refraction at the horizon '
                    'and use a slightly different ΔT; differences of a few seconds are expected.',
        },
    }, ensure_ascii=False, indent=1), encoding='utf-8')
    return summary


# ───────────────────────────────────────────────────────────
# 3. 日偏食可见范围（半影区等值面）
# ───────────────────────────────────────────────────────────
def _grid_visibility(ev: EclipseEvent, lats, lons, times, step_min=1.5):
    """在经纬格网上向量化求可见偏食 / 可见全食掩膜。"""
    lat2 = lats[:, None]
    lon2 = lons[None, :]
    phi = lat2 * RAD
    u = np.arctan(B_AXIS * np.tan(phi))
    rho_s = B_AXIS * np.sin(u)
    rho_c = np.cos(u)
    sin_phi = np.sin(phi)
    cos_phi = np.cos(phi)
    any_vis = np.zeros((lats.size, lons.size), dtype=bool)
    any_tot = np.zeros_like(any_vis)
    horizon = math.sin(SUN_HORIZON * RAD)
    for t in times:
        x, y, d, l1, l2, mu = ev.bessel(t)
        dr = d * RAD
        sd, cd = math.sin(dr), math.cos(dr)
        H = (mu + lon2 - ev.lon_corr) * RAD
        sinH, cosH = np.sin(H), np.cos(H)
        xi = rho_c * sinH
        eta = rho_s * cd - rho_c * sd * cosH
        zeta = rho_s * sd + rho_c * cd * cosH
        m = np.hypot(x - xi, y - eta)
        l1p = l1 - zeta * ev.tan_f1
        l2p = l2 - zeta * ev.tan_f2
        sin_alt = sin_phi * sd + cos_phi * cd * cosH
        lit = sin_alt > horizon
        vis = (m < l1p) & lit
        tot = (m < -l2p) & (l2p < 0) & lit
        any_vis |= vis
        any_tot |= tot
    return any_vis, any_tot


def _mask_to_polygon(lats, lons, mask, simplify=0.02):
    cg = contourpy.contour_generator(x=lons, y=lats, z=mask.astype(np.float32), name='serial')
    pts_list, off_list = cg.filled(0.5, 1.5)
    shapes = []
    for pts, offs in zip(pts_list, off_list):
        # contourpy >=1.3: 单个多边形内各环（外环 + 洞）拼在一个点数组里，offsets 给环的起止下标
        rings = []
        for i in range(len(offs) - 1):
            ring = pts[offs[i]:offs[i + 1]]
            if len(ring) >= 4:
                rings.append(ring)
        if not rings:
            continue
        outer = rings[0]
        holes = rings[1:]
        try:
            p = Polygon(outer, holes)
            if not p.is_valid:
                p = p.buffer(0)
            if not p.is_empty:
                shapes.append(p)
        except Exception:
            continue
    if not shapes:
        return MultiPolygon([])
    g = unary_union(shapes)
    g = g.buffer(0)
    if simplify:
        g = g.simplify(simplify, preserve_topology=True)
    if isinstance(g, Polygon):
        g = MultiPolygon([g])
    return g


def build_penumbra(ev: EclipseEvent, timeline: dict):
    t_p0, t_p1 = timeline['_t']['pen']
    # 粗网格确定可见区范围
    lats_c = np.arange(-80, 80.01, 2.0)
    lons_c = np.arange(-180, 180.01, 2.0)
    times_c = np.arange(t_p0, t_p1 + 1e-9, 0.1)
    vis_c, _ = _grid_visibility(ev, lats_c, lons_c, times_c)
    rows = np.where(vis_c.any(axis=1))[0]
    cols = np.where(vis_c.any(axis=0))[0]
    lat_lo = max(-84.0, lats_c[rows.min()] - 3.0)
    lat_hi = min(84.0, lats_c[rows.max()] + 3.0)
    lon_lo = max(-180.0, lons_c[cols.min()] - 3.0)
    lon_hi = min(180.0, lons_c[cols.max()] + 3.0)

    # 细网格 0.25°
    lats = np.arange(lat_lo, lat_hi + 1e-9, 0.25)
    lons = np.arange(lon_lo, lon_hi + 1e-9, 0.25)
    times = np.arange(t_p0, t_p1 + 1e-9, 1.5 / 60.0)
    print(f'  penumbra grid {lats.size}x{lons.size} = {lats.size * lons.size} pts × {times.size} steps')
    vis, tot = _grid_visibility(ev, lats, lons, times)
    pen_poly = _mask_to_polygon(lats, lons, vis, simplify=0.02)
    return pen_poly, {'gridStepDeg': 0.25, 'timeStepMin': 1.5,
                      'bbox': [float(lon_lo), float(lat_lo), float(lon_hi), float(lat_hi)]}


# ───────────────────────────────────────────────────────────
# 4. 国家可见性
# ───────────────────────────────────────────────────────────
def _names_from_props(props):
    return {
        'cc': (props.get('a2') or '').upper(),
        'iso3': props.get('iso3') or '',
        'nameEn': props.get('name') or '',
        'nameZh': props.get('name_zh') or '',
    }


PSEUDO_CC = {'XS', 'XC', 'XK'}   # Natural Earth 非 ISO 代码（Somaliland / N. Cyprus / Kosovo），不单列
ZH_NAMES = {
    'AD': '安道尔', 'AX': '奥兰群岛', 'BH': '巴林', 'CC': '科科斯（基林）群岛', 'CV': '佛得角',
    'CX': '圣诞岛', 'FO': '法罗群岛', 'GG': '根西岛', 'GI': '直布罗陀', 'IM': '马恩岛',
    'JE': '泽西岛', 'KM': '科摩罗', 'LI': '列支敦士登', 'MC': '摩纳哥', 'MT': '马耳他',
    'MU': '毛里求斯', 'MV': '马尔代夫', 'PM': '圣皮埃尔和密克隆', 'RE': '留尼汪', 'SC': '塞舌尔',
    'SG': '新加坡', 'SM': '圣马力诺', 'VA': '梵蒂冈', 'YT': '马约特', 'HK': '中国香港', 'MO': '中国澳门',
}


def build_countries(band_poly, pen_poly):
    gj = json.loads(COUNTRIES_GEOJSON.read_text(encoding='utf-8'))
    total, partial = {}, {}
    for f in gj['features']:
        info = _names_from_props(f['properties'])
        cc = info['cc']
        if not cc or cc in ('AQ',) or cc in PSEUDO_CC:
            continue
        try:
            geom = shape(f['geometry'])
            if not geom.is_valid:
                geom = geom.buffer(0)
            ib = geom.intersection(band_poly)
            if not ib.is_empty and ib.area > 0.0015:
                total[cc] = info
                continue
            ip = geom.intersection(pen_poly)
            if not ip.is_empty and ip.area > 0.0015:
                partial[cc] = info
        except Exception as exc:  # 个别低精度国界多边形自相交
            print(f'  WARN country {cc} geometry: {exc}')
    return total, partial


def supplement_countries(geo, ev: EclipseEvent, total: dict, partial: dict):
    """用 GeoNames 城市点位补全国界底图缺失的小国 / 地区（巴林、马耳他、新加坡等）。"""
    try:
        import pycountry
        names = {c.alpha_2: c.name for c in pycountry.countries}
    except Exception:
        names = {}
    by_cc = {}
    for g in geo.values():
        cc = g['cc']
        if cc in total or cc in partial or cc in PSEUDO_CC or cc in ('AQ',):
            continue
        by_cc.setdefault(cc, []).append(g)
    for cc, lst in by_cc.items():
        lst.sort(key=lambda g: -g['pop'])
        found = None
        for g in lst[:12]:
            r = ev.local(g['lat'], g['lon'])
            if r.visible:
                found = r.kind
                break
        if not found:
            continue
        iso3 = ''
        if names:
            obj = pycountry.countries.get(alpha_2=cc)
            iso3 = getattr(obj, 'alpha_3', '') if obj else ''
        info = {'cc': cc, 'iso3': iso3, 'nameEn': names.get(cc, cc), 'nameZh': ZH_NAMES.get(cc, '')}
        if found == 'total':
            total[cc] = info
        else:
            partial[cc] = info


# ───────────────────────────────────────────────────────────
# 5. 重点城市（人工核验清单；名称四语由编辑给出）
# ───────────────────────────────────────────────────────────
# 格式：(geonames id, group, zh, en, ja, ko, aliases)
HIGHLIGHTS = [
    # ── 全食带内重点城市 ──────────────────────────────
    (2520600, 'total', '加的斯', 'Cádiz', 'カディス', '카디스', ['Cadiz', '卡迪斯']),
    (2516326, 'total', '赫雷斯-德拉弗龙特拉', 'Jerez de la Frontera', 'ヘレス・デ・ラ・フロンテーラ', '헤레스 데 라 프론테라', ['Jerez', 'Xeres']),
    (2514256, 'total', '马拉加', 'Málaga', 'マラガ', '말라가', ['Malaga']),
    (2514169, 'total', '马贝拉', 'Marbella', 'マルベージャ', '마르베야', []),
    (2522013, 'total', '阿尔赫西拉斯', 'Algeciras', 'アルヘシラス', '알헤시라스', []),
    (2510599, 'total', '塔里法', 'Tarifa', 'タリファ', '타리파', []),
    (2530335, 'total', '丹吉尔', 'Tangier', 'タンジェ', '탕헤르', ['Tanger', 'Tangiers', '坦幾亞']),
    (2528910, 'total', '得土安', 'Tétouan', 'テトゥアン', '테투안', ['Tetouan', 'Tetuan']),
    (2541479, 'total', '纳祖尔', 'Nador', 'ナドール', '나도르', ['納祖爾']),
    (2540483, 'total', '乌季达', 'Oujda', 'ウジダ', '우즈다', []),
    (2485926, 'total', '奥兰', 'Oran', 'オラン', '오랑', ['Wahran', '瓦赫蘭']),
    (2475687, 'total', '特莱姆森', 'Tlemcen', 'トレムセン', '틀렘센', []),
    (2481007, 'total', '西迪贝勒阿贝斯', 'Sidi Bel Abbès', 'シディ・ベル・アベス', '시디벨아베스', ['Sidi Bel Abbes']),
    (2467454, 'total', '斯法克斯', 'Sfax', 'スファックス', '스팍스', []),
    (2468369, 'total', '加贝斯', 'Gabès', 'ガベス', '가베스', ['Gabes']),
    (2473449, 'total', '凯鲁万', 'Kairouan', 'ケルアン', '카이르완', ['Kairouan']),
    (88319, 'total', '班加西', 'Benghazi', 'ベンガジ', '벵가지', ['Bengazi']),
    (347796, 'total', '索哈杰', 'Sohag', 'ソハーグ', '소하그', ['索哈傑']),
    (359783, 'total', '艾斯尤特', 'Asyut', 'アシュート', '아시우트', ['Assiut']),
    (360502, 'total', '卢克索', 'Luxor', 'ルクソール', '룩소르', ['Al Uqsur', '樂蜀']),
    (105343, 'total', '吉达', 'Jeddah', 'ジッダ', '제다', ['Jiddah', 'Jedda']),
    (104515, 'total', '麦加', 'Makkah', 'メッカ', '메카', ['Mecca', '麥加']),
    (107968, 'total', '塔伊夫', "Ta'if", 'ターイフ', '타이프', ['Taif', 'Ta’if', '塔伊夫']),
    (110690, 'total', '艾卜哈', 'Abha', 'アブハー', '아브하', []),
    (105072, 'total', '海米斯穆谢特', 'Khamis Mushait', 'ハミース・ムシャイト', '하미스 무샤이트', []),
    (103630, 'total', '奈季兰', 'Najran', 'ナジュラーン', '나즈란', ['Najrān']),
    (71137, 'total', '萨那', "Sana'a", 'サヌア', '사나', ['Sanaa', 'Sana', 'Sana’a']),
    (64013, 'total', '博萨索', 'Bosaso', 'ボサソ', '보사소', ['Bossaso']),
    # ── 主要偏食城市（含紧邻全食带的近全食城市） ──────
    (3117735, 'partial', '马德里', 'Madrid', 'マドリード', '마드리드', []),
    (2510911, 'partial', '塞维利亚', 'Seville', 'セビリア', '세비야', ['Sevilla']),
    (2521886, 'partial', '阿尔梅里亚', 'Almería', 'アルメリア', '알메리아', ['Almeria']),
    (2267057, 'partial', '里斯本', 'Lisbon', 'リスボン', '리스본', ['Lisboa']),
    (2988507, 'partial', '巴黎', 'Paris', 'パリ', '파리', []),
    (2643743, 'partial', '伦敦', 'London', 'ロンドン', '런던', []),
    (3169070, 'partial', '罗马', 'Rome', 'ローマ', '로마', ['Roma']),
    (264371, 'partial', '雅典', 'Athens', 'アテネ', '아테네', []),
    (745044, 'partial', '伊斯坦布尔', 'Istanbul', 'イスタンブール', '이스탄불', []),
    (524901, 'partial', '莫斯科', 'Moscow', 'モスクワ', '모스크바', []),
    (2507480, 'partial', '阿尔及尔', 'Algiers', 'アルジェ', '알제', ['Alger']),
    (2464470, 'partial', '突尼斯', 'Tunis', 'チュニス', '튀니스', []),
    (2553604, 'partial', '卡萨布兰卡', 'Casablanca', 'カサブランカ', '카사블랑카', []),
    (360630, 'partial', '开罗', 'Cairo', 'カイロ', '카이로', []),
    (359792, 'partial', '阿斯旺', 'Aswan', 'アスワン', '아스완', ['Aswān']),
    (2210247, 'partial', '的黎波里', 'Tripoli', 'トリポリ', '트리폴리', []),
    (379252, 'partial', '喀土穆', 'Khartoum', 'ハルツーム', '하르툼', []),
    (344979, 'partial', '亚的斯亚贝巴', 'Addis Ababa', 'アディスアベバ', '아디스아바바', []),
    (184745, 'partial', '内罗毕', 'Nairobi', 'ナイロビ', '나이로비', []),
    (108410, 'partial', '利雅得', 'Riyadh', 'リヤド', '리야드', ['Ar Riyad']),
    (109223, 'partial', '麦地那', 'Medina', 'メディナ', '메디나', ['Madinah', 'Al Madinah']),
    (292223, 'partial', '迪拜', 'Dubai', 'ドバイ', '두바이', []),
    (98182, 'partial', '巴格达', 'Baghdad', 'バグダッド', '바그다드', []),
    (112931, 'partial', '德黑兰', 'Tehran', 'テヘラン', '테헤란', ['Teheran']),
    (1174872, 'partial', '卡拉奇', 'Karachi', 'カラチ', '카라치', []),
    (1275339, 'partial', '孟买', 'Mumbai', 'ムンバイ', '뭄바이', ['Bombay']),
    (2332459, 'partial', '拉各斯', 'Lagos', 'ラゴス', '라고스', []),
    (2253354, 'partial', '达喀尔', 'Dakar', 'ダカール', '다카르', []),
]


def load_geonames(path: Path):
    rows = {}
    with open(path, encoding='utf-8') as f:
        for line in f:
            p = line.rstrip('\n').split('\t')
            if len(p) < 19:
                continue
            rows[int(p[0])] = {
                'id': int(p[0]), 'name': p[1], 'ascii': p[2], 'alt': p[3],
                'lat': float(p[4]), 'lon': float(p[5]), 'cc': p[8],
                'pop': int(p[14] or 0), 'tz': p[17],
            }
    return rows


def extract_localized_names(alt: str):
    import re
    han, kana, hangul = [], [], []
    for a in alt.split(','):
        a = a.strip()
        if not a:
            continue
        if re.fullmatch(r'[\u4e00-\u9fff·]+', a):
            han.append(a)
        elif re.search(r'[\u30a0-\u30ff]', a):
            kana.append(a)
        elif re.fullmatch(r'[\uac00-\ud7af]+', a):
            hangul.append(a)
    zh = ''
    if han:
        try:
            import zhconv
            simp = []
            for h in han:
                s = zhconv.convert(h, 'zh-cn')
                if s not in simp:
                    simp.append(s)
        except Exception:
            simp = han
        zh = _pick_preferred_name(simp)
    return zh, (kana[0] if kana else ''), _pick_preferred_name(hangul)


def _pick_preferred_name(cands):
    """GeoNames 的 alternatenames 混杂俗称 / 旧称 / 单字简称（如 上海→「沪」、成都→「天府」）。
    规则：丢掉单字；若某个候选是另一个候选的前缀（「上海」前缀于「上海市」、「서울」前缀于「서울시」），
    取其中最短的作为通行名；否则取第一个候选。"""
    cs = [c for c in cands if len(c) >= 2]
    if not cs:
        return cands[0] if cands else ''
    prefixes = [c for c in cs if any(o != c and o.startswith(c) for o in cs)]
    if prefixes:
        return min(prefixes, key=len)
    return cs[0]


def _res_to_utc(ev, r) -> dict:
    def to_ut(t):
        return None if t is None else ev.ut_hour(t)
    return {
        'kind': r.kind, 'visible': r.visible, 'reason': r.reason,
        'c1': to_ut(r.c1), 'c2': to_ut(r.c2), 'tmax': to_ut(r.tmax), 'c3': to_ut(r.c3), 'c4': to_ut(r.c4),
        'totalitySec': round(r.totality_sec, 2) if r.visible else 0.0,
        'partialSec': round(r.partial_sec, 2) if r.visible else 0.0,
        'magnitude': round(r.magnitude, 5),
        'obscuration': round(r.obscuration, 5),
        'sunAlt': round(r.sun_alt, 2),
        'sunAz': round(r.sun_az, 2),
        'sunriseClipped': bool(r.sunrise_clipped),
        'sunsetClipped': bool(r.sunset_clipped),
        'belowHorizonMax': bool(r.below_horizon_max),
    }


def build_highlights(ev: EclipseEvent, geo: dict, at_date: datetime):
    items = []
    for gid, group, zh, en, ja, ko, aliases in HIGHLIGHTS:
        g = geo.get(gid)
        if not g:
            print(f'  WARNING highlight gid {gid} ({en}) not in gazetteer')
            continue
        r = ev.local(g['lat'], g['lon'])
        zi = zone_info(g['tz'], at_date)
        computed_group = 'total' if r.kind == 'total' and r.visible else 'partial'
        if computed_group != group:
            print(f'  NOTE {en}: configured {group}, computed {computed_group} '
                  f'(mag={r.magnitude:.4f}, tot={r.totality_sec:.1f}s)')
        items.append({
            'id': f"h{gid}",
            'gid': int(gid),
            'names': {'zh': zh, 'en': en, 'ja': ja, 'ko': ko},
            'aliases': aliases,
            'lat': round(g['lat'], 5),
            'lon': round(g['lon'], 5),
            'cc': g['cc'],
            'zone': zi,
            'group': computed_group,
            'res': _res_to_utc(ev, r),
        })
    items.sort(key=lambda x: (0 if x['group'] == 'total' else 1, x['names']['en']))
    return items


def build_cities(ev: EclipseEvent, geo: dict, at_date: datetime, min_pop=50000):
    rows = []
    zones = []
    zone_idx = {}
    ccs = []
    cc_idx = {}
    skipped = 0
    for gid, g in sorted(geo.items(), key=lambda kv: -kv[1]['pop']):
        if g['pop'] < min_pop:
            continue
        if g['tz'] not in zone_idx:
            zi = zone_info(g['tz'], at_date)
            zone_idx[g['tz']] = len(zones)
            zones.append([zi['name'], zi['offsetMin'], zi['abbr']])
        cc = g['cc']
        if cc not in cc_idx:
            cc_idx[cc] = len(ccs)
            ccs.append(cc)
        zh, ja, ko = extract_localized_names(g['alt'])
        rows.append([
            int(gid), g['name'], round(g['lat'], 4), round(g['lon'], 4),
            cc_idx[cc], zone_idx[g['tz']], g['pop'], zh, ja, ko,
        ])
    return {
        'meta': {
            'source': 'GeoNames cities15000 (CC BY 4.0)',
            'minPopulation': min_pop,
            'count': len(rows),
            'timezoneData': f'IANA tzdata {tzdata.__version__}（2027-08-02 当日偏移）',
            'fields': ['gid', 'name', 'lat', 'lon', 'ccIdx', 'zoneIdx', 'pop', 'zh', 'ja', 'ko'],
        },
        'ccs': ccs,
        'zones': zones,
        'cities': rows,
    }


def build_tzgrid(at_date: datetime, bbox):
    tf = TimezoneFinder()
    lon0, lat0, lon1, lat1 = bbox
    step = 0.5
    cols = int(math.ceil((lon1 - lon0) / step))
    rows = int(math.ceil((lat1 - lat0) / step))
    zones = []
    zidx = {}
    none_val = 0
    raw = np.zeros((rows, cols), dtype='<u2')
    t0 = time.time()
    for r in range(rows):
        lat = lat0 + (r + 0.5) * step
        for c in range(cols):
            lon = lon0 + (c + 0.5) * step
            name = tf.timezone_at(lng=lon, lat=lat)
            if not name:
                continue
            if name not in zidx:
                zi = zone_info(name, at_date)
                zidx[name] = len(zones) + 1
                zones.append([zi['name'], zi['offsetMin'], zi['abbr']])
            raw[r, c] = zidx[name]
    print(f'  tzgrid {rows}x{cols} zones={len(zones)} in {time.time() - t0:.1f}s')
    return {
        'lon0': lon0, 'lat0': lat0, 'dlon': step, 'dlat': step,
        'cols': cols, 'rows': rows,
        'encoding': 'base64 of little-endian uint16 grid, row-major south→north then west→east; 0 = no data, else index+1 into zones',
        'zones': zones,
        'cells': base64.b64encode(raw.tobytes()).decode('ascii'),
    }


# ───────────────────────────────────────────────────────────
# 主流程
# ───────────────────────────────────────────────────────────
def build_event(cfg_path: Path, only: set[str] | None):
    cfg = json.loads(cfg_path.read_text(encoding='utf-8'))
    ev = EclipseEvent(cfg)
    slug = cfg['slug']
    out_dir = DATA_DIR_ROOT / slug / 'data'
    out_dir.mkdir(parents=True, exist_ok=True)
    at_date = datetime.fromisoformat(cfg['epochTdtUtc']).replace(tzinfo=timezone.utc) + timedelta(hours=10)
    print(f"[{cfg['eventId']}] -> {out_dir}")

    # 1) timeline
    timeline = compute_timeline(ev)
    print('  timeline:', {k: timeline[k]['utc'] for k in ('partialStart', 'totalStart', 'centralStart', 'greatest', 'centralEnd', 'totalEnd', 'partialEnd')})

    # 2) path
    path = sample_path(ev, timeline)
    path_gj = build_path_geojson(ev, path)
    nasa = verify_against_nasa(ev, timeline, path)
    if nasa:
        print('  NASA check:', nasa['rowsCompared'], 'rows, max', nasa['max'])
    if not only or 'path' in only:
        (out_dir / 'path.geojson').write_text(json.dumps(path_gj, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

    # 3) penumbra
    pen_poly, pen_meta = build_penumbra(ev, timeline)
    band_ring = [c for c in path_gj['features'][0]['geometry']['coordinates'][0]]
    band_poly = Polygon(band_ring)
    if not band_poly.is_valid:
        band_poly = band_poly.buffer(0)
    if not only or 'penumbra' in only:
        (out_dir / 'penumbra.geojson').write_text(json.dumps({
            'type': 'FeatureCollection',
            'features': [{
                'type': 'Feature',
                'properties': {'kind': 'penumbra'},
                'geometry': mapping(pen_poly),
            }],
        }, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

    # 4) countries
    geo = load_geonames(CITIES_TXT if CITIES_TXT.exists() else CITIES_TXT_ALT)
    total_c, partial_c = build_countries(band_poly, pen_poly)
    supplement_countries(geo, ev, total_c, partial_c)
    highlights = build_highlights(ev, geo, at_date)

    if not only or 'countries' in only:
        def sort_list(d):
            return sorted(d.values(), key=lambda x: x['nameEn'])
        (out_dir / 'countries.json').write_text(json.dumps({
            'total': sort_list(total_c),
            'partial': sort_list(partial_c),
        }, ensure_ascii=False, indent=1), encoding='utf-8')

    if not only or 'highlights' in only:
        (out_dir / 'highlights.json').write_text(json.dumps({
            'meta': {
                'generated': at_date.strftime('%Y-%m-%d'),
                'source': 'PlanetGIS 贝塞尔要素本地求解（scripts/eclipse_core.py），坐标取 GeoNames cities15000',
                'note': '重点城市清单为人工挑选并经求解器核验；local times derived from IANA tzdata offsets on the event date.',
            },
            'items': highlights,
        }, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

    if not only or 'cities' in only:
        cities = build_cities(ev, geo, at_date)
        (out_dir / 'cities.json').write_text(json.dumps(cities, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        print(f"  cities: {cities['meta']['count']} rows, {len(cities['zones'])} zones")

    if not only or 'tzgrid' in only:
        pad = 1.5
        lon0, lat0, lon1, lat1 = pen_meta['bbox']
        bbox = [max(-180.0, lon0 - pad), max(-60.0, lat0 - pad), min(180.0, lon1 + pad), min(80.0, lat1 + pad)]
        grid = build_tzgrid(at_date, bbox)
        (out_dir / 'tzgrid.json').write_text(json.dumps(grid, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

    if not only or 'event' in only:
        ev_out = dict(cfg)
        ev_out['timeline'] = {k: v for k, v in timeline.items() if not k.startswith('_')}
        ev_out['stats'] = {
            'bandWidthMaxKm': round(max(s['width'] for s in path['samples']), 1),
            'longestTotalitySec': round(max(s['dur'] for s in path['samples']), 1),
            'pathSamples': len(path['samples']),
            'penumbra': pen_meta,
            'visibleTotalCountries': sorted(total_c.keys()),
            'visiblePartialOnlyCountries': sorted(partial_c.keys()),
            'highlightTotal': sum(1 for h in highlights if h['group'] == 'total'),
            'highlightPartial': sum(1 for h in highlights if h['group'] == 'partial'),
        }
        ev_out['validation'] = nasa
        ev_out['accuracy'] = {
            'deltaTSeconds': cfg['deltaT'],
            'timeToleranceSeconds': 1.0,
            'positionToleranceKm': 1.0,
            'ephemeris': cfg.get('ephemeris'),
            'lunarLimb': 'mean lunar disc (no limb topography)',
            'observerHeight': 'sea level, WGS84 ellipsoid',
            'note': 'Besselian polynomials fitted to VSOP87/ELP2000-85; local circumstances by Meeus ch.54 / Explanatory Supplement equations.',
        }
        (out_dir / 'event.json').write_text(json.dumps(ev_out, ensure_ascii=False, indent=1), encoding='utf-8')
        print('  wrote event.json')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--event', action='append', help='event config json (default: all in scripts/eclipse_events)')
    ap.add_argument('--only', default='', help='comma separated stages: event,path,penumbra,countries,highlights,cities,tzgrid')
    args = ap.parse_args()
    only = set(s.strip() for s in args.only.split(',') if s.strip())
    if args.event:
        files = [Path(p) for p in args.event]
    else:
        files = sorted(p for p in EVENTS_DIR.glob('*.json')
                       if not p.name.endswith(('-nasa-path.json', '-verification.json')))
    t0 = time.time()
    for p in files:
        build_event(p, only or None)
    print(f'all done in {time.time() - t0:.1f}s')


if __name__ == '__main__':
    main()
