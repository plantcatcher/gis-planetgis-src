#!/usr/bin/env python3
"""日食几何与本地食相计算内核（Python 镜像；浏览器端为 public/maps/_shared/eclipse/eclipse-core.js）。

采用 NASA GSFC 发布的贝塞尔要素（Besselian Elements）与标准本地食相方程：
  · Meeus, Astronomical Algorithms (2nd ed.), ch. 54
  · Explanatory Supplement to the Astronomical Almanac, ch. 8
  · NASA GSFC "Besselian Elements" / "Path of Total Solar Eclipse" 说明

坐标口径：
  · 贝塞尔要素以 TDT（TT）为时间自变量，t 为距 t0 的小时数；输出时刻换算为 UT：UT = TDT - ΔT。
  · 经度：要素中的 μ 以“历书子午线（ephemeris meridian）”为起算点，地理经度需加
    Δλ = 1.002738 × ΔT × 15 / 3600 度（ΔT 秒）。东西经以东经为正。
  · 观测者取 WGS84 椭球海平面（h = 0）；月缘按平均圆面处理（不含月面天平动/山脉起伏）。
"""
from __future__ import annotations

import json
import math
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from pathlib import Path

RAD = math.pi / 180.0
FLATTENING = 1.0 / 298.257
B_AXIS = 1.0 - FLATTENING
E2 = 1.0 - B_AXIS * B_AXIS
SUN_HORIZON = -0.8333          # 日出/日落几何高度阈值（含大气折射与太阳视半径）
SIDEREAL_FACTOR = 1.002738


def _poly(coeffs, t):
    v = 0.0
    for a in reversed(coeffs):
        v = v * t + a
    return v


@dataclass
class LocalResult:
    kind: str                      # total | partial | none
    visible: bool
    reason: str = ''               # outside_penumbra | below_horizon | ''
    c1: float | None = None        # UT 小时（自当日 00:00 UT 起算；可为负/跨日仅理论）
    c2: float | None = None
    tmax: float | None = None
    c3: float | None = None
    c4: float | None = None
    magnitude: float = 0.0
    obscuration: float = 0.0
    sun_alt: float = 0.0
    sun_az: float = 0.0
    totality_sec: float = 0.0
    partial_sec: float = 0.0
    sunrise_clipped: bool = False
    sunset_clipped: bool = False
    below_horizon_max: bool = False


class EclipseEvent:
    def __init__(self, cfg: dict):
        self.cfg = cfg
        b = cfg['besselian']
        self.x = b['x']
        self.y = b['y']
        self.d = b['d']
        self.l1 = b['l1']
        self.l2 = b['l2']
        self.mu = b['mu']
        self.tan_f1 = b['tanF1']
        self.tan_f2 = b['tanF2']
        self.delta_t = float(cfg['deltaT'])
        self.t0 = float(cfg['t0TdtHour'])
        v = cfg['validTdtHour']
        # 换算为相对 t0 的小时（t = TDT 小时 - t0）
        self.t_lo = float(v[0]) - self.t0
        self.t_hi = float(v[1]) - self.t0
        # 历书子午线 -> 地理经度修正（度）
        self.lon_corr = SIDEREAL_FACTOR * self.delta_t * 15.0 / 3600.0

    # ── 贝塞尔要素 ──────────────────────────────────────────
    def bessel(self, t: float):
        return (
            _poly(self.x, t), _poly(self.y, t), _poly(self.d, t),
            _poly(self.l1, t), _poly(self.l2, t), _poly(self.mu, t),
        )

    def tdt_hour(self, t: float) -> float:
        return self.t0 + t

    def ut_hour(self, t: float) -> float:
        ut = self.t0 + t - self.delta_t / 3600.0
        return ut

    def utc_string(self, ut_hour: float) -> str:
        base = datetime.fromisoformat(self.cfg['epochTdtUtc']).replace(tzinfo=timezone.utc)
        dt = base + timedelta(hours=ut_hour)
        return dt.strftime('%Y-%m-%d %H:%M:%S')

    # ── 观测者与基本量 ──────────────────────────────────────
    def _observer_terms(self, lat: float, lon: float):
        phi = lat * RAD
        u = math.atan(B_AXIS * math.tan(phi))
        return B_AXIS * math.sin(u), math.cos(u), phi

    def _raw(self, lat, lon, t):
        x, y, d, l1, l2, mu = self.bessel(t)
        rho_s, rho_c, phi = self._obs_cache(lat, lon)
        dr = d * RAD
        H = (mu + lon - self.lon_corr) * RAD
        sinH, cosH = math.sin(H), math.cos(H)
        xi = rho_c * sinH
        eta = rho_s * math.cos(dr) - rho_c * math.sin(dr) * cosH
        zeta = rho_s * math.sin(dr) + rho_c * math.cos(dr) * cosH
        xp = x - xi
        yp = y - eta
        l1p = l1 - zeta * self.tan_f1
        l2p = l2 - zeta * self.tan_f2
        m = math.hypot(xp, yp)
        return m, l1p, l2p, zeta, d, mu, H

    def _obs_cache(self, lat, lon):
        phi = lat * RAD
        u = math.atan(B_AXIS * math.tan(phi))
        return B_AXIS * math.sin(u), math.cos(u), phi

    def meter(self, lat, lon, t):
        m, l1p, l2p, *_ = self._raw(lat, lon, t)
        return m, l1p, l2p

    def sun_pos(self, lat, lon, t):
        """返回 (高度角, 方位角) 度。方位角自正北顺时针。"""
        x, y, d, l1, l2, mu = self.bessel(t)
        dr = d * RAD
        phi = lat * RAD
        H = (mu + lon - self.lon_corr) * RAD
        sin_alt = math.sin(phi) * math.sin(dr) + math.cos(phi) * math.cos(dr) * math.cos(H)
        sin_alt = max(-1.0, min(1.0, sin_alt))
        alt = math.asin(sin_alt)
        az = math.atan2(math.sin(H), math.cos(H) * math.sin(phi) - math.tan(dr) * math.cos(phi)) + math.pi
        if az < 0:
            az += 2 * math.pi
        if az >= 2 * math.pi:
            az -= 2 * math.pi
        return alt / RAD, az / RAD

    def sun_alt(self, lat, lon, t):
        return self.sun_pos(lat, lon, t)[0]

    # ── 影轴与地面投影 ──────────────────────────────────────
    def axis_point(self, t: float, zeta_fallback: bool = False):
        """影轴与 WGS84 椭球面交点（近侧），返回 (lat, lon, zeta)；影轴不交地球时返回 None。"""
        x, y, d, l1, l2, mu = self.bessel(t)
        dr = d * RAD
        mur = mu * RAD
        ex = (math.sin(mur), math.cos(mur), 0.0)
        eu = (-math.sin(dr) * math.cos(mur), math.sin(dr) * math.sin(mur), math.cos(dr))
        s = (math.cos(dr) * math.cos(mur), -math.cos(dr) * math.sin(mur), math.sin(dr))
        px = x * ex[0] + y * eu[0]
        py = x * ex[1] + y * eu[1]
        pz = x * ex[2] + y * eu[2]
        A = s[0] ** 2 + s[1] ** 2 + s[2] ** 2 / (B_AXIS * B_AXIS)
        Bq = 2 * (px * s[0] + py * s[1] + pz * s[2] / (B_AXIS * B_AXIS))
        C = px * px + py * py + pz * pz / (B_AXIS * B_AXIS) - 1.0
        disc = Bq * Bq - 4 * A * C
        if disc < 0:
            return None
        zeta = (-Bq + math.sqrt(disc)) / (2 * A)
        X = px + zeta * s[0]
        Y = py + zeta * s[1]
        Z = pz + zeta * s[2]
        lon = math.atan2(Y, X) / RAD + self.lon_corr
        lon = (lon + 180.0) % 360.0 - 180.0
        lat = math.atan2(Z, (1 - E2) * math.hypot(X, Y)) / RAD
        return lat, lon, zeta

    def shadow_center_time(self, t):
        """影轴中心点及本影/半影在基准面上的半径。"""
        c = self.axis_point(t)
        if not c:
            return None
        x, y, d, l1, l2, mu = self.bessel(t)
        lat, lon, zeta = c
        return {
            't': t, 'lat': lat, 'lon': lon, 'zeta': zeta,
            'umbra_r': -l2 - zeta * self.tan_f2 if False else None,
        }

    # ── 本地食相 ────────────────────────────────────────────
    def _minimize_m(self, lat, lon, lo, hi, step=0.02):
        best_m = None
        best_t = lo
        n = int(round((hi - lo) / step))
        for i in range(n + 1):
            t = lo + i * step
            m = self.meter(lat, lon, t)[0]
            if best_m is None or m < best_m:
                best_m, best_t = m, t
        a = max(lo, best_t - step)
        b = min(hi, best_t + step)
        gr = (math.sqrt(5.0) - 1.0) / 2.0
        c = b - gr * (b - a)
        d = a + gr * (b - a)
        fc = self.meter(lat, lon, c)[0]
        fd = self.meter(lat, lon, d)[0]
        for _ in range(64):
            if fc < fd:
                b, d, fd = d, c, fc
                c = b - gr * (b - a)
                fc = self.meter(lat, lon, c)[0]
            else:
                a, c, fc = c, d, fd
                d = a + gr * (b - a)
                fd = self.meter(lat, lon, d)[0]
        return (a + b) / 2.0

    @staticmethod
    def _bisect(f, a, b, it=64):
        fa = f(a)
        if fa == 0:
            return a
        for _ in range(it):
            mid = (a + b) / 2.0
            fm = f(mid)
            if (fa <= 0) == (fm <= 0):
                a, fa = mid, fm
            else:
                b = mid
        return (a + b) / 2.0

    def _find_root(self, f, t0, direction, lo, hi, step0=0.015, step_max=0.15):
        """从 t0 向 direction 扫描 f 的变号点；f(t0) 应非零。"""
        t = t0
        prev = f(t)
        step = step0
        while True:
            t2 = t + direction * step
            t2 = max(lo, min(hi, t2))
            val = f(t2)
            if (prev <= 0) != (val <= 0):
                a, b = (t, t2) if t < t2 else (t2, t)
                return self._bisect(f, a, b)
            if t2 == t or t2 in (lo, hi):
                return None
            t, prev = t2, val
            step = min(step * 1.12, step_max)

    @staticmethod
    def _obscuration_frac(r_m: float, r_s: float, sep: float) -> float:
        """两圆盘（半径 r_m / r_s，圆心距 sep）重叠面积占太阳圆盘面积的比例。"""
        if sep >= r_m + r_s:
            return 0.0
        if sep <= abs(r_s - r_m):
            return 1.0 if r_s <= r_m else (r_m * r_m) / (r_s * r_s)
        if sep <= 0:
            return min(1.0, (r_m * r_m) / (r_s * r_s))
        a1 = math.acos(max(-1.0, min(1.0, (sep * sep + r_m * r_m - r_s * r_s) / (2 * sep * r_m))))
        a2 = math.acos(max(-1.0, min(1.0, (sep * sep + r_s * r_s - r_m * r_m) / (2 * sep * r_s))))
        term = (-sep + r_m + r_s) * (sep + r_m - r_s) * (sep - r_m + r_s) * (sep + r_m + r_s)
        area = r_m * r_m * a1 + r_s * r_s * a2 - 0.5 * math.sqrt(max(0.0, term))
        return max(0.0, min(1.0, area / (math.pi * r_s * r_s)))

    def _magnitude(self, m, l1p, l2p, total):
        if total and m < -l2p:
            return (l1p - l2p) / (l1p + l2p)
        return (l1p - m) / (l1p + l2p)

    def local(self, lat: float, lon: float) -> LocalResult:
        lo, hi = self.t_lo, self.t_hi
        tmin = self._minimize_m(lat, lon, lo, hi)
        m_min, l1_min, l2_min, *_ = self._raw(lat, lon, tmin)

        if m_min >= l1_min:
            # 整个有效时段内从未进入半影
            res = LocalResult(kind='none', visible=False, reason='outside_penumbra',
                              sun_alt=self.sun_alt(lat, lon, tmin))
            return res

        def f1(t):
            m, l1p, l2p, *_ = self._raw(lat, lon, t)
            return m - l1p

        def g(t):
            m, l1p, l2p, *_ = self._raw(lat, lon, t)
            return m + l2p   # <= 0 → 全食

        c1 = self._find_root(f1, tmin, -1, lo, hi)
        c4 = self._find_root(f1, tmin, +1, lo, hi)
        if c1 is None:
            c1 = lo
        if c4 is None:
            c4 = hi

        total = (l2_min < 0) and (m_min < -l2_min)
        c2 = c3 = None
        if total:
            c2 = self._find_root(g, tmin, -1, lo, hi)
            c3 = self._find_root(g, tmin, +1, lo, hi)
            if c2 is None:
                c2 = c1
            if c3 is None:
                c3 = c4

        # 可见性（太阳高度）处理
        alt_max, az = self.sun_pos(lat, lon, tmin)
        horizon_ok = alt_max > SUN_HORIZON
        res = LocalResult(kind='total' if total else 'partial', visible=True,
                          c1=c1, c2=c2, tmax=tmin, c3=c3, c4=c4,
                          sun_alt=alt_max, sun_az=az)

        if not horizon_ok:
            # 食甚时太阳在地平线以下：检查 [c1,c4] 内是否有太阳升到地平线以上且仍处半影的时段
            def alt_fn(t):
                return self.sun_alt(lat, lon, t) - SUN_HORIZON
            n = 240
            t_best = None
            mag_best = -1.0
            for i in range(n + 1):
                t = c1 + (c4 - c1) * i / n
                if alt_fn(t) > 0 and f1(t) < 0:
                    m, l1p, l2p, *_ = self._raw(lat, lon, t)
                    mag = self._magnitude(m, l1p, l2p, total)
                    if mag > mag_best:
                        mag_best, t_best = mag, t
            if t_best is None:
                res.visible = False
                res.reason = 'below_horizon'
                res.kind = 'none'
                res.magnitude = 0.0
                res.obscuration = 0.0
                res.totality_sec = 0.0
                res.c1 = res.c2 = res.c3 = res.c4 = None
                return res
            res.below_horizon_max = True
            tmin = t_best

        # 计算当前报告时刻的食分/遮掩与太阳高度
        m, l1p, l2p, *_ = self._raw(lat, lon, tmin)
        alt_now, az_now = self.sun_pos(lat, lon, tmin)
        is_total_now = total and m < -l2p
        mag = self._magnitude(m, l1p, l2p, total)
        r_s = (l1p + l2p) / 2.0
        r_m = (l1p - l2p) / 2.0
        obs = self._obscuration_frac(r_m, r_s, m)
        res.tmax = tmin
        res.magnitude = max(0.0, mag)
        res.obscuration = obs
        res.sun_alt = alt_now
        res.sun_az = az_now
        res.kind = 'total' if (is_total_now and horizon_ok) else ('partial' if horizon_ok else res.kind)

        # 地平线裁剪（日出未开始 / 日落未结束）
        if horizon_ok:
            def alt_fn(t):
                return self.sun_alt(lat, lon, t) - SUN_HORIZON
            # 若 C1 在太阳升起之前，则把可见起点裁到日出
            if alt_fn(c1) <= 0:
                if c2 is not None and alt_fn(c2) > 0:
                    c1v = self._bisect(alt_fn, c1, c2)
                else:
                    c1v = self._bisect(alt_fn, c1, tmin)
                res.c1 = c1v
                res.sunrise_clipped = True
            if alt_fn(c4) <= 0:
                if c3 is not None and alt_fn(c3) > 0:
                    c4v = self._bisect(alt_fn, c3, c4)
                elif alt_fn(tmin) > 0:
                    c4v = self._bisect(alt_fn, tmin, c4)
                else:
                    c4v = tmin
                res.c4 = c4v
                res.sunset_clipped = True

        # 时长
        if res.kind == 'total' and res.c2 is not None and res.c3 is not None:
            a = max(res.c2, res.c1 if res.c1 is not None else res.c2)
            b = min(res.c3, res.c4 if res.c4 is not None else res.c3)
            res.totality_sec = max(0.0, (b - a) * 3600.0)
            if res.c2 < (res.c1 or res.c2) or res.c3 > (res.c4 or res.c3):
                res.kind = 'total' if b > a else 'partial'
        if res.kind == 'partial':
            res.totality_sec = 0.0
        if res.c1 is not None and res.c4 is not None:
            res.partial_sec = max(0.0, (res.c4 - res.c1) * 3600.0)
        return res

    # ── 全食带几何 ──────────────────────────────────────────
    def _motion_normal(self, t, lat0, lon0):
        dt = 1.0 / 3600.0
        a = self.axis_point(max(self.t_lo, t - dt))
        b = self.axis_point(min(self.t_hi, t + dt))
        if not a or not b:
            return None
        coslat = math.cos(lat0 * RAD)
        dx = (b[1] - a[1]) * coslat * 111.32
        dy = (b[0] - a[0]) * 110.57
        L = math.hypot(dx, dy)
        if L == 0:
            return None
        # 返回横向单位向量（km 坐标系：x 东, y 北）
        return -dy / L, dx / L

    def path_width_at(self, t: float, tol_km: float = 0.4):
        """t 时刻中心线处，全食带（零全食时长边界）的宽度与南北界点。按零时长定义搜索。"""
        c = self.axis_point(t)
        if not c:
            return None
        lat0, lon0, _ = c
        n = self._motion_normal(t, lat0, lon0)
        if not n:
            return None
        nx, ny = n

        def offset_point(dist):
            la = lat0 + ny * dist / 110.57
            lo = lon0 + nx * dist / (111.32 * math.cos(lat0 * RAD))
            return la, lo

        # 每一步耗时不低；用二分搜索全食时长 > 0 的边界
        cache = {}
        def has_total(dist):
            key = round(dist, 3)
            if key in cache:
                return cache[key]
            la, lo = offset_point(dist)
            r = self.local(la, lo)
            ok = r.kind == 'total' and r.totality_sec > 0.02
            cache[key] = ok
            return ok

        def edge(sign):
            lo, hi = 0.0, 300.0
            if not has_total(sign * hi):
                for _ in range(28):
                    mid = (lo + hi) / 2.0
                    if has_total(sign * mid):
                        lo = mid
                    else:
                        hi = mid
                return sign * (lo + hi) / 2.0
            return sign * hi

        d_n = edge(+1)
        d_s = edge(-1)
        n_pt = offset_point(d_n)
        s_pt = offset_point(d_s)
        return {
            't': t, 'center': (lat0, lon0), 'north': n_pt, 'south': s_pt,
            'width_km': abs(d_n - d_s), 'd_n': d_n, 'd_s': d_s,
        }


def load_event(path: str | Path) -> EclipseEvent:
    with open(path, encoding='utf-8') as f:
        return EclipseEvent(json.load(f))


if __name__ == '__main__':
    import sys
    cfg = sys.argv[1] if len(sys.argv) > 1 else str(Path(__file__).parent / 'eclipse_events' / '2027-08-02.json')
    ev = load_event(cfg)
    print('lon_corr', ev.lon_corr, 't range', ev.t_lo, ev.t_hi)
    g = ev.cfg['greatestEclipse']
    t = (float(g['ut'][:2]) + float(g['ut'][3:5]) / 60 + float(g['ut'][6:]) / 3600) + ev.delta_t / 3600 - ev.t0
    print('axis at GE', ev.axis_point(t), 'expected', g['lat'], g['lon'])
    print('local at GE', ev.local(g['lat'], g['lon']))
