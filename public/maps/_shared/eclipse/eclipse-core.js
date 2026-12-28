/*! 日食几何与本地食相计算内核（浏览器端，可复用于任意年份日食地图）
 *
 * 算法与 scripts/eclipse_core.py 一一对应：
 *   · 贝塞尔要素（Besselian Elements）多项式：x, y, d, l1, l2, mu 均为 t = TDT小时 - t0 的函数
 *   · 本地食相方程：Meeus, Astronomical Algorithms (2nd ed.) ch. 54；
 *     Explanatory Supplement to the Astronomical Almanac ch. 8
 *   · 观测者取 WGS84 椭球海平面（h = 0）；月缘取平均圆面（不含月面地形）
 *   · 经度以东经为正；时刻均以“当日 00:00 UT 起算的小时数”表示
 *
 * 用法：
 *   const ev = EclipseCore.create(eventJson);            // eventJson 见 data/event.json
 *   const r  = ev.local(36.72, -4.42);                   // { kind, visible, c1, c2, tmax, c3, c4, ... }
 *   const ring = ev.shadowRing(t, 'umbra');              // 影锥与地面交线（用于动画）
 *
 * 不依赖任何第三方库，UMD 暴露 window.EclipseCore（Node 下 module.exports）。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EclipseCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RAD = Math.PI / 180;
  var FLATTENING = 1 / 298.257;
  var B = 1 - FLATTENING;
  var E2 = 1 - B * B;
  var SUN_HORIZON = -0.8333;      // 日出/日落几何高度阈值（度，含大气折射与太阳视半径）
  var SIDEREAL_FACTOR = 1.002738;

  function poly(c, t) {
    var v = 0;
    for (var i = c.length - 1; i >= 0; i--) v = v * t + c[i];
    return v;
  }

  function normLon(lon) {
    lon = (lon + 180) % 360;
    if (lon < 0) lon += 360;
    return lon - 180;
  }

  function Event(cfg) {
    var b = cfg.besselian;
    this.cfg = cfg;
    this.x = b.x; this.y = b.y; this.d = b.d;
    this.l1 = b.l1; this.l2 = b.l2; this.mu = b.mu;
    this.tanF1 = b.tanF1; this.tanF2 = b.tanF2;
    this.deltaT = +cfg.deltaT;
    this.t0 = +cfg.t0TdtHour;
    this.tLo = +cfg.validTdtHour[0] - this.t0;
    this.tHi = +cfg.validTdtHour[1] - this.t0;
    this.lonCorr = SIDEREAL_FACTOR * this.deltaT * 15 / 3600;   // 历书子午线 → 地理经度
  }

  Event.prototype.bessel = function (t) {
    return [poly(this.x, t), poly(this.y, t), poly(this.d, t),
      poly(this.l1, t), poly(this.l2, t), poly(this.mu, t)];
  };
  Event.prototype.tdtHour = function (t) { return this.t0 + t; };
  Event.prototype.utHour = function (t) { return this.t0 + t - this.deltaT / 3600; };
  Event.prototype.tFromUt = function (ut) { return ut + this.deltaT / 3600 - this.t0; };

  /* 观测者椭球坐标：rhoSin = B sin u, rhoCos = cos u, phi = 纬度弧度 */
  function obs(lat) {
    var phi = lat * RAD;
    var u = Math.atan(B * Math.tan(phi));
    return [B * Math.sin(u), Math.cos(u), phi];
  }

  Event.prototype.meter = function (lat, lon, t) {
    var b = this.bessel(t), x = b[0], y = b[1], d = b[2], l1 = b[3], l2 = b[4], mu = b[5];
    var o = obs(lat);
    var dr = d * RAD;
    var H = (mu + lon - this.lonCorr) * RAD;
    var sinH = Math.sin(H), cosH = Math.cos(H);
    var xi = o[1] * sinH;
    var eta = o[0] * Math.cos(dr) - o[1] * Math.sin(dr) * cosH;
    var zeta = o[0] * Math.sin(dr) + o[1] * Math.cos(dr) * cosH;
    var m = Math.hypot(x - xi, y - eta);
    return [m, l1 - zeta * this.tanF1, l2 - zeta * this.tanF2, zeta, d, mu, H];
  };

  Event.prototype.sunPos = function (lat, lon, t) {
    var b = this.bessel(t), d = b[2], mu = b[5];
    var dr = d * RAD, phi = lat * RAD;
    var H = (mu + lon - this.lonCorr) * RAD;
    var sinAlt = Math.sin(phi) * Math.sin(dr) + Math.cos(phi) * Math.cos(dr) * Math.cos(H);
    sinAlt = Math.max(-1, Math.min(1, sinAlt));
    var alt = Math.asin(sinAlt);
    var az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dr) * Math.cos(phi)) + Math.PI;
    if (az < 0) az += 2 * Math.PI;
    if (az >= 2 * Math.PI) az -= 2 * Math.PI;
    return [alt / RAD, az / RAD];
  };

  Event.prototype.sunAlt = function (lat, lon, t) {
    return this.sunPos(lat, lon, t)[0];
  };

  /* 影轴与 WGS84 椭球面交点（近侧）。返回 {lat, lon, zeta} 或 null */
  Event.prototype.axisPoint = function (t) {
    var b = this.bessel(t), x = b[0], y = b[1], d = b[2], mu = b[5];
    var dr = d * RAD, mur = mu * RAD;
    var ex = [Math.sin(mur), Math.cos(mur), 0];
    var eu = [-Math.sin(dr) * Math.cos(mur), Math.sin(dr) * Math.sin(mur), Math.cos(dr)];
    var s = [Math.cos(dr) * Math.cos(mur), -Math.cos(dr) * Math.sin(mur), Math.sin(dr)];
    var px = x * ex[0] + y * eu[0];
    var py = x * ex[1] + y * eu[1];
    var pz = x * ex[2] + y * eu[2];
    var A = s[0] * s[0] + s[1] * s[1] + s[2] * s[2] / (B * B);
    var Bq = 2 * (px * s[0] + py * s[1] + pz * s[2] / (B * B));
    var C = px * px + py * py + pz * pz / (B * B) - 1;
    var disc = Bq * Bq - 4 * A * C;
    if (disc < 0) return null;
    var zeta = (-Bq + Math.sqrt(disc)) / (2 * A);
    var X = px + zeta * s[0], Y = py + zeta * s[1], Z = pz + zeta * s[2];
    var lon = normLon(Math.atan2(Y, X) / RAD + this.lonCorr);
    var lat = Math.atan2(Z, (1 - E2) * Math.hypot(X, Y)) / RAD;
    return { lat: lat, lon: lon, zeta: zeta };
  };

  /* 影锥截面（本影/半影）与椭球面交线，返回 [{lon, lat, ok}] 共 n 个点。
     越界（锥面不交椭球）处 ok=false，调用方可按连续 ok 区间连成多边形/折线。 */
  Event.prototype.shadowRing = function (t, kind, n) {
    var b = this.bessel(t), x = b[0], y = b[1], d = b[2], l1 = b[3], l2 = b[4], mu = b[5];
    var r = kind === 'umbra' ? -l2 : l1;
    if (r <= 0) return [];
    n = n || (kind === 'umbra' ? 48 : 96);
    var dr = d * RAD, sd = Math.sin(dr), cd = Math.cos(dr);
    // 观测者基向量 v=(v1,v2,v3)=(ρc sinH, ρc cosH, ρs) 与基本面对称关系：
    //   ξ = v1；η = −v2 sin d + v3 cos d；ζ = v2 cos d + v3 sin d
    // 反解得 v1=ξ，v2=ζ cos d − η sin d，v3=η cos d + ζ sin d，再代入椭球条件
    //   ξ² + v2² + v3²/B² = 1，对 ζ 得二次方程。
    var A = cd * cd + sd * sd / (B * B);
    var out = [];
    for (var i = 0; i < n; i++) {
      var th = 2 * Math.PI * i / n;
      var xi = x - r * Math.cos(th);
      var eta = y - r * Math.sin(th);
      var Bq = 2 * eta * cd * sd * (1 / (B * B) - 1);
      var C = xi * xi + eta * eta * (sd * sd + cd * cd / (B * B)) - 1;
      var disc = Bq * Bq - 4 * A * C;
      if (disc < 0) { out.push({ lon: 0, lat: 0, ok: false }); continue; }
      // 取 ζ 较大的根 = 朝向太阳的近侧表面（另一根是地球背面）
      var zeta = (-Bq + Math.sqrt(disc)) / (2 * A);
      var v2 = zeta * cd - eta * sd;
      var v3 = eta * cd + zeta * sd;
      var rho = Math.hypot(xi, v2);
      var u = Math.atan2(v3, rho);
      var lat = Math.atan(Math.tan(u) / B) / RAD;
      var H = Math.atan2(xi, v2);
      var lon = normLon(H / RAD - mu + this.lonCorr);
      out.push({ lon: lon, lat: lat, ok: true, zeta: zeta });
    }
    return out;
  };

  function minimizeM(ev, lat, lon, lo, hi, step) {
    step = step || 0.02;
    var bestM = Infinity, bestT = lo;
    var n = Math.round((hi - lo) / step);
    for (var i = 0; i <= n; i++) {
      var t = lo + i * step;
      var m = ev.meter(lat, lon, t)[0];
      if (m < bestM) { bestM = m; bestT = t; }
    }
    var a = Math.max(lo, bestT - step), b = Math.min(hi, bestT + step);
    var gr = (Math.sqrt(5) - 1) / 2;
    var c = b - gr * (b - a), d = a + gr * (b - a);
    var fc = ev.meter(lat, lon, c)[0], fd = ev.meter(lat, lon, d)[0];
    for (var it = 0; it < 64; it++) {
      if (fc < fd) {
        b = d; d = c; fd = fc;
        c = b - gr * (b - a); fc = ev.meter(lat, lon, c)[0];
      } else {
        a = c; c = d; fc = fd;
        d = a + gr * (b - a); fd = ev.meter(lat, lon, d)[0];
      }
    }
    return (a + b) / 2;
  }

  function bisect(f, a, b, it) {
    it = it || 64;
    var fa = f(a);
    if (fa === 0) return a;
    for (var i = 0; i < it; i++) {
      var mid = (a + b) / 2, fm = f(mid);
      if ((fa <= 0) === (fm <= 0)) { a = mid; fa = fm; } else { b = mid; }
    }
    return (a + b) / 2;
  }

  function findRoot(ev, f, t0, direction, lo, hi, step0, stepMax) {
    step0 = step0 || 0.015; stepMax = stepMax || 0.15;
    var t = t0, prev = f(t), step = step0;
    for (var guard = 0; guard < 2000; guard++) {
      var t2 = t + direction * step;
      t2 = Math.max(lo, Math.min(hi, t2));
      var val = f(t2);
      if ((prev <= 0) !== (val <= 0)) {
        return t < t2 ? bisect(f, t, t2) : bisect(f, t2, t);
      }
      if (t2 === t || t2 === lo || t2 === hi) return null;
      t = t2; prev = val;
      step = Math.min(step * 1.12, stepMax);
    }
    return null;
  }

  function obscurationFrac(rM, rS, sep) {
    if (sep >= rM + rS) return 0;
    if (sep <= Math.abs(rS - rM)) return rS <= rM ? 1 : (rM * rM) / (rS * rS);
    if (sep <= 0) return Math.min(1, (rM * rM) / (rS * rS));
    var a1 = Math.acos(Math.max(-1, Math.min(1, (sep * sep + rM * rM - rS * rS) / (2 * sep * rM))));
    var a2 = Math.acos(Math.max(-1, Math.min(1, (sep * sep + rS * rS - rM * rM) / (2 * sep * rS))));
    var term = (-sep + rM + rS) * (sep + rM - rS) * (sep - rM + rS) * (sep + rM + rS);
    var area = rM * rM * a1 + rS * rS * a2 - 0.5 * Math.sqrt(Math.max(0, term));
    return Math.max(0, Math.min(1, area / (Math.PI * rS * rS)));
  }

  function magnitudeOf(m, l1p, l2p, total) {
    if (total && m < -l2p) return (l1p - l2p) / (l1p + l2p);
    return (l1p - m) / (l1p + l2p);
  }

  /* 把 local() 内部的相对时刻（t = TDT 小时 − t0）统一换算为 UT 小时（自当日 00:00 UT 起算） */
  Event.prototype._resToUt = function (res) {
    var keys = ['c1', 'c2', 'tmax', 'c3', 'c4'];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (res[k] != null) res[k] = this.utHour(res[k]);
    }
    return res;
  };

  /* 本地食相。返回对象字段与 Python LocalResult 对齐（时间单位为 UT 小时） */
  Event.prototype.local = function (lat, lon) {
    var lo = this.tLo, hi = this.tHi;
    var tmin = minimizeM(this, lat, lon, lo, hi, 0.02);
    var mm = this.meter(lat, lon, tmin);
    var mMin = mm[0], l1Min = mm[1], l2Min = mm[2];

    if (mMin >= l1Min) {
      return this._resToUt({ kind: 'none', visible: false, reason: 'outside_penumbra',
        c1: null, c2: null, tmax: null, c3: null, c4: null,
        magnitude: 0, obscuration: 0,
        sunAlt: this.sunAlt(lat, lon, tmin), sunAz: this.sunPos(lat, lon, tmin)[1],
        totalitySec: 0, partialSec: 0,
        sunriseClipped: false, sunsetClipped: false, belowHorizonMax: false });
    }

    var ev = this;
    function f1(t) { return ev.meter(lat, lon, t)[0] - ev.meter(lat, lon, t)[1]; }
    function g(t) { var z = ev.meter(lat, lon, t); return z[0] + z[2]; }
    function altFn(t) { return ev.sunAlt(lat, lon, t) - SUN_HORIZON; }

    var c1 = findRoot(this, f1, tmin, -1, lo, hi);
    var c4 = findRoot(this, f1, tmin, +1, lo, hi);
    if (c1 === null) c1 = lo;
    if (c4 === null) c4 = hi;

    var total = l2Min < 0 && mMin < -l2Min;
    var c2 = null, c3 = null;
    if (total) {
      c2 = findRoot(this, g, tmin, -1, lo, hi);
      c3 = findRoot(this, g, tmin, +1, lo, hi);
      if (c2 === null) c2 = c1;
      if (c3 === null) c3 = c4;
    }

    var sp = this.sunPos(lat, lon, tmin);
    var altMax = sp[0], az = sp[1];
    var horizonOk = altMax > SUN_HORIZON;
    var res = {
      kind: total ? 'total' : 'partial', visible: true, reason: '',
      c1: c1, c2: c2, tmax: tmin, c3: c3, c4: c4,
      magnitude: 0, obscuration: 0, sunAlt: altMax, sunAz: az,
      totalitySec: 0, partialSec: 0,
      sunriseClipped: false, sunsetClipped: false, belowHorizonMax: false,
    };

    if (!horizonOk) {
      var n = 240, tBest = null, magBest = -1;
      for (var i = 0; i <= n; i++) {
        var tt = c1 + (c4 - c1) * i / n;
        if (altFn(tt) > 0 && f1(tt) < 0) {
          var z2 = this.meter(lat, lon, tt);
          var mag = magnitudeOf(z2[0], z2[1], z2[2], total);
          if (mag > magBest) { magBest = mag; tBest = tt; }
        }
      }
      if (tBest === null) {
        res.kind = 'none'; res.visible = false; res.reason = 'below_horizon';
        res.c1 = res.c2 = res.c3 = res.c4 = res.tmax = null;
        res.magnitude = 0; res.obscuration = 0; res.totalitySec = 0;
        return this._resToUt(res);
      }
      res.belowHorizonMax = true;
      tmin = tBest;
    }

    var cur = this.meter(lat, lon, tmin);
    var altNow = this.sunPos(lat, lon, tmin);
    var isTotalNow = total && cur[0] < -cur[2];
    var magNow = magnitudeOf(cur[0], cur[1], cur[2], total);
    var rS = (cur[1] + cur[2]) / 2, rM = (cur[1] - cur[2]) / 2;
    res.tmax = tmin;
    res.magnitude = Math.max(0, magNow);
    res.obscuration = obscurationFrac(rM, rS, cur[0]);
    res.sunAlt = altNow[0];
    res.sunAz = altNow[1];
    res.kind = (isTotalNow && horizonOk) ? 'total' : (horizonOk ? 'partial' : res.kind);

    if (horizonOk) {
      if (altFn(c1) <= 0) {
        var c1v;
        if (c2 !== null && altFn(c2) > 0) c1v = bisect(altFn, c1, c2);
        else c1v = bisect(altFn, c1, tmin);
        res.c1 = c1v; res.sunriseClipped = true;
      }
      if (altFn(c4) <= 0) {
        var c4v;
        if (c3 !== null && altFn(c3) > 0) c4v = bisect(altFn, c3, c4);
        else if (altFn(tmin) > 0) c4v = bisect(altFn, tmin, c4);
        else c4v = tmin;
        res.c4 = c4v; res.sunsetClipped = true;
      }
    }

    if (res.kind === 'total' && res.c2 !== null && res.c3 !== null) {
      var a = Math.max(res.c2, res.c1 !== null ? res.c1 : res.c2);
      var b = Math.min(res.c3, res.c4 !== null ? res.c4 : res.c3);
      res.totalitySec = Math.max(0, (b - a) * 3600);
      if (res.c2 < (res.c1 !== null ? res.c1 : res.c2) ||
          res.c3 > (res.c4 !== null ? res.c4 : res.c3)) {
        res.kind = b > a ? 'total' : 'partial';
      }
    }
    if (res.kind === 'partial') res.totalitySec = 0;
    if (res.c1 !== null && res.c4 !== null) {
      res.partialSec = Math.max(0, (res.c4 - res.c1) * 3600);
    }
    return this._resToUt(res);
  };

  /* 影轴与椭球面交点对应的「影锥横截面」近似半径（km，垂直于影轴的基准面半径） */
  Event.prototype.shadowRadiusKm = function (t, kind) {
    var b = this.bessel(t);
    var r = kind === 'umbra' ? -b[4] : b[3];
    return Math.max(0, r) * 6378.137;
  };

  return {
    RAD: RAD, SUN_HORIZON: SUN_HORIZON,
    create: function (cfg) { return new Event(cfg); },
    version: '1.0',
  };
});
