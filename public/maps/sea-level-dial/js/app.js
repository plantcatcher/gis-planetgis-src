/* 全球海平面升降地图 · 自研 Canvas 2D 水位模拟器
 * 不依赖 MapLibre 或站内互动地图模板：高程/水深网格直接驱动像素着色与等值线。
 */
(() => {
  'use strict';

  const NC = 2161, NR = 877, CELL = 1 / 6, LON0 = -180, LAT0 = 84;
  const MIN_E = -1200, MAX_E = 3000, N = NC * NR;
  const $ = (id) => document.getElementById(id);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const IS_EN = new URLSearchParams(location.search).get('lang') === 'en';
  const T = (zh, en) => (IS_EN ? en : zh);
  const L = (obj, field, enField) => (IS_EN ? obj[enField] : obj[field]);

  let meta = null, elev = null, landRGB = null, seaRGB = null, shade = null;
  let off = null, octx = null, imgData = null;
  let curSegs = [], refSegs = [], cmpSegs = [];
  let cv, ctx, dpr = 1;
  let view = { cx: NC / 2, cy: NR / 2, scale: 1, fit: 1 };
  let level = 0, compareLevel = null, playing = false, anim = null;
  let profileOn = false, profileLat = 31.2, activeLandmark = null, probe = null;
  let filter = 'all', tab = 'landmarks';
  let drag = null, camAnim = null, toastTimer = null;

  /* ── 色彩与地形预处理 ────────────────────────────── */
  function rampColor(v, stops) {
    if (v <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      if (v <= stops[i][0]) {
        const t = (v - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]);
        const a = stops[i - 1][1], b = stops[i][1];
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      }
    }
    return stops[stops.length - 1][1];
  }
  const LAND_RAMP = [
    [-1200, [155, 126, 86]], [-100, [194, 162, 106]], [-1, [214, 186, 130]],
    [0, [72, 116, 82]], [80, [88, 128, 84]], [300, [132, 142, 92]],
    [700, [166, 146, 96]], [1600, [146, 116, 88]], [2800, [174, 165, 152]],
    [4200, [224, 224, 218]], [6200, [244, 246, 245]],
  ];
  const SEA_RAMP = [
    [-10192, [6, 18, 36]], [-6000, [9, 28, 50]], [-3000, [16, 48, 76]],
    [-1000, [26, 80, 112]], [-200, [40, 122, 148]], [-1, [62, 152, 170]], [0, [78, 166, 180]],
  ];

  function precompute() {
    landRGB = new Uint8Array(N * 3);
    seaRGB = new Uint8Array(N * 3);
    shade = new Float32Array(N);
    for (let r = 0; r < NR; r++) {
      const r0 = Math.max(0, r - 1) * NC, r1 = Math.min(NR - 1, r + 1) * NC;
      for (let c = 0; c < NC; c++) {
        const i = r * NC + c, v = elev[i], p = i * 3;
        const lc = rampColor(v, LAND_RAMP), sc = rampColor(v, SEA_RAMP);
        landRGB[p] = lc[0]; landRGB[p + 1] = lc[1]; landRGB[p + 2] = lc[2];
        seaRGB[p] = sc[0]; seaRGB[p + 1] = sc[1]; seaRGB[p + 2] = sc[2];
        const dzx = (elev[r * NC + Math.min(NC - 1, c + 1)] - elev[r * NC + Math.max(0, c - 1)]) * 0.5;
        const dzy = (elev[r1 + c] - elev[r0 + c]) * 0.5;
        // 西北光照的山体阴影（南北向作适度夸张，让大陆架与山脉有立体感）
        shade[i] = clamp(0.92 + (-dzx * 0.55 + dzy * 0.65) * 0.022, 0.66, 1.3);
      }
    }
    refSegs = contourSegments(0);
  }

  /** Marching-squares 风格：在网格上求 elev == level 的等值线段，坐标为格网坐标。 */
  function contourSegments(sl) {
    const segs = [];
    for (let r = 0; r < NR - 1; r++) {
      const row = r * NC;
      for (let c = 0; c < NC - 1; c++) {
        const i = row + c;
        const a = elev[i], b = elev[i + 1], d = elev[i + NC], e = elev[i + NC + 1];
        const aIn = a > sl, bIn = b > sl, dIn = d > sl, eIn = e > sl;
        if (aIn === bIn && aIn === dIn && aIn === eIn) continue;
        const pts = [];
        if (aIn !== bIn) pts.push([c + (sl - a) / (b - a), r]);
        if (bIn !== eIn) pts.push([c + 1, r + (sl - b) / (e - b)]);
        if (dIn !== eIn) pts.push([c + (sl - d) / (e - d), r + 1]);
        if (aIn !== dIn) pts.push([c, r + (sl - a) / (d - a)]);
        if (pts.length === 2) segs.push(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
        else if (pts.length === 4) {
          segs.push(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
          segs.push(pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
        }
      }
    }
    return segs;
  }

  /** 主栅格重绘：水位变化时逐格重新着色，并提取当前海岸线。 */
  function renderRaster(sl) {
    const d = imgData.data;
    const shelf = sl < 0, flood = sl > 0;
    const segs = [];
    for (let r = 0; r < NR - 1; r++) {
      const row = r * NC;
      for (let c = 0; c < NC - 1; c++) {
        const i = row + c, v = elev[i], p = i * 3, q = i * 4;
        let R, G, B;
        const isLand = v > sl;
        if (isLand) {
          const s = shade[i];
          R = landRGB[p] * s; G = landRGB[p + 1] * s; B = landRGB[p + 2] * s;
          if (shelf && v <= 0) { // 海退新露出的陆架：暖沙金
            R = R * 0.42 + 232 * 0.58; G = G * 0.42 + 190 * 0.58; B = B * 0.42 + 116 * 0.58;
          }
        } else {
          const s = 0.88 + (shade[i] - 0.92) * 0.25;
          R = seaRGB[p] * s; G = seaRGB[p + 1] * s; B = seaRGB[p + 2] * s;
          if (flood && v > 0) { // 海进新增淹没区：亮青
            R = R * 0.26 + 66 * 0.74; G = G * 0.26 + 216 * 0.74; B = B * 0.26 + 230 * 0.74;
          }
        }
        d[q] = R; d[q + 1] = G; d[q + 2] = B; d[q + 3] = 255;

        const aIn = v > sl, bIn = elev[i + 1] > sl, dIn = elev[i + NC] > sl, eIn = elev[i + NC + 1] > sl;
        if (aIn === bIn && aIn === dIn && aIn === eIn) continue;
        const pts = [];
        if (aIn !== bIn) pts.push([c + (sl - v) / (elev[i + 1] - v), r]);
        if (bIn !== eIn) pts.push([c + 1, r + (sl - elev[i + 1]) / (elev[i + NC + 1] - elev[i + 1])]);
        if (dIn !== eIn) pts.push([c + (sl - elev[i + NC]) / (elev[i + NC + 1] - elev[i + NC]), r + 1]);
        if (aIn !== dIn) pts.push([c, r + (sl - v) / (elev[i + NC] - v)]);
        if (pts.length === 2) segs.push(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
        else if (pts.length === 4) {
          segs.push(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
          segs.push(pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
        }
      }
    }
    // 最右列与最下行补齐（否则边缘残留透明黑线）
    for (let r = 0; r < NR; r++) {
      const i = r * NC + NC - 1, v = elev[i], p = i * 3, q = i * 4;
      const rgb = v > sl ? landRGB : seaRGB;
      const s = v > sl ? shade[i] : 0.9;
      let R = rgb[p] * s, G = rgb[p + 1] * s, B = rgb[p + 2] * s;
      if (shelf && v <= 0 && v > sl) { R = R * 0.42 + 232 * 0.58; G = G * 0.42 + 190 * 0.58; B = B * 0.42 + 116 * 0.58; }
      if (flood && v > 0 && v <= sl) { R = R * 0.26 + 66 * 0.74; G = G * 0.26 + 216 * 0.74; B = B * 0.26 + 230 * 0.74; }
      d[q] = R; d[q + 1] = G; d[q + 2] = B; d[q + 3] = 255;
    }
    for (let c = 0; c < NC; c++) {
      const i = (NR - 1) * NC + c, v = elev[i], p = i * 3, q = i * 4;
      const rgb = v > sl ? landRGB : seaRGB;
      const s = v > sl ? shade[i] : 0.9;
      let R = rgb[p] * s, G = rgb[p + 1] * s, B = rgb[p + 2] * s;
      if (shelf && v <= 0 && v > sl) { R = R * 0.42 + 232 * 0.58; G = G * 0.42 + 190 * 0.58; B = B * 0.42 + 116 * 0.58; }
      if (flood && v > 0 && v <= sl) { R = R * 0.26 + 66 * 0.74; G = G * 0.26 + 216 * 0.74; B = B * 0.26 + 230 * 0.74; }
      d[q] = R; d[q + 1] = G; d[q + 2] = B; d[q + 3] = 255;
    }
    octx.putImageData(imgData, 0, 0);
    curSegs = segs;
  }

  /* ── 视图与绘制 ──────────────────────────────────── */
  function fitView() {
    // 自适应全屏：地图以全视口为容器铺满宽度，侧栏以半透明卡片浮在地图之上
    const W = cv.clientWidth, H = cv.clientHeight;
    view.fit = Math.min(W / NC, H / NR);
    view.scale = view.fit;
    view.cx = NC / 2;
    view.cy = NR / 2;
  }

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(cv.clientWidth * dpr);
    cv.height = Math.round(cv.clientHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fitView();
    draw();
    if (profileOn) drawProfile();
  }

  function drawContour(segs, tx, ty, color, width, dash, glow) {
    if (!segs || !segs.length) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    if (glow) { ctx.shadowColor = 'rgba(140,240,255,0.6)'; ctx.shadowBlur = 5; }
    const W = cv.clientWidth, H = cv.clientHeight;
    for (let k = -1; k <= 1; k++) {
      const ox = tx + k * NC * view.scale;
      if (ox > W + 20 || ox + NC * view.scale < -20) continue;
      ctx.beginPath();
      for (let i = 0; i < segs.length; i += 4) {
        const x1 = segs[i] * view.scale + ox, y1 = segs[i + 1] * view.scale + ty;
        const x2 = segs[i + 2] * view.scale + ox, y2 = segs[i + 3] * view.scale + ty;
        if (Math.max(x1, x2) < -20 || Math.min(x1, x2) > W + 20 ||
            Math.max(y1, y2) < -20 || Math.min(y1, y2) > H + 20) continue;
        ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGraticule(tx, ty) {
    ctx.save();
    ctx.strokeStyle = 'rgba(170,215,235,0.075)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    const gy0 = Math.max(0, ty), gy1 = Math.min(cv.clientHeight, ty + NR * view.scale);
    for (let lon = -180; lon <= 180; lon += 30) {
      const x = (lon - LON0) / CELL * view.scale + tx;
      ctx.moveTo(x, gy0); ctx.lineTo(x, gy1);
    }
    for (let lat = -60; lat <= 80; lat += 20) {
      const y = (LAT0 - lat) / CELL * view.scale + ty;
      ctx.moveTo(0, y); ctx.lineTo(cv.clientWidth, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    const W = cv.clientWidth, H = cv.clientHeight;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#06101c';
    ctx.fillRect(0, 0, W, H);
    const tx = W / 2 - view.cx * view.scale;
    const ty = H / 2 - view.cy * view.scale;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    for (let k = -2; k <= 2; k++) {
      const dx = tx + k * NC * view.scale;
      if (dx + NC * view.scale < 0 || dx > W) continue;
      ctx.drawImage(off, dx, ty, NC * view.scale, NR * view.scale);
    }
    drawGraticule(tx, ty);
    drawContour(refSegs, tx, ty, 'rgba(232,244,248,0.42)', 0.9, [4, 4]);
    if (compareLevel !== null && cmpSegs.length) {
      drawContour(cmpSegs, tx, ty, 'rgba(228,182,108,0.9)', 1.3, [6, 4]);
    }
    drawContour(curSegs, tx, ty, level < 0 ? 'rgba(250,228,175,0.95)' : 'rgba(180,250,255,0.98)', 1.5, null, true);

    // 剖面纬线
    if (profileOn) {
      const y = (LAT0 - profileLat) / CELL * view.scale + ty;
      ctx.save();
      ctx.strokeStyle = 'rgba(76,214,226,0.9)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([8, 5]);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(8,24,38,0.92)';
      ctx.strokeStyle = 'rgba(76,214,226,0.8)';
      const label = T(`纬度 ${profileLat.toFixed(1)}°${profileLat >= 0 ? 'N' : 'S'} · 上下拖动`,
        `Lat ${profileLat.toFixed(1)}°${profileLat >= 0 ? 'N' : 'S'} · drag up/down`);
      ctx.font = '11px sans-serif';
      const tw = ctx.measureText(label).width + 16;
      const lx = clamp(W / 2 - tw / 2, 10, W - tw - 10);
      ctx.fillRect(lx, y - 24, tw, 20);
      ctx.strokeRect(lx, y - 24, tw, 20);
      ctx.fillStyle = '#bff5fb';
      ctx.fillText(label, lx + 8, y - 10);
      ctx.restore();
    }
    // 地图上下边缘向海色淡出，让全幅地图自然融进全屏背景
    const my0 = ty, my1 = ty + NR * view.scale;
    const fe = Math.min(64, (my1 - my0) * 0.16);
    if (fe > 2) {
      if (my0 > -1 && my0 < H) {
        const g = ctx.createLinearGradient(0, my0, 0, my0 + fe);
        g.addColorStop(0, 'rgba(6,16,28,1)');
        g.addColorStop(1, 'rgba(6,16,28,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, my0, W, fe);
      }
      if (my1 > 0 && my1 < H + 1) {
        const g = ctx.createLinearGradient(0, my1 - fe, 0, my1);
        g.addColorStop(0, 'rgba(6,16,28,0)');
        g.addColorStop(1, 'rgba(6,16,28,1)');
        ctx.fillStyle = g;
        ctx.fillRect(0, my1 - fe, W, fe);
      }
    }
    positionPins(tx, ty);
    updateScaleBar();
  }

  function lonlatToScreen(lon, lat, tx, ty) {
    return {
      x: (lon - LON0) / CELL * view.scale + tx,
      y: (LAT0 - lat) / CELL * view.scale + ty,
    };
  }

  function updateScaleBar() {
    // 以赤道处每格约 18.5 km 估算比例尺
    const kmPerPx = 18.53 / view.scale;
    const targets = [200, 500, 1000, 2000, 5000, 10000];
    const km = targets.find((t) => t / kmPerPx >= 70 && t / kmPerPx <= 160) || 2000;
    $('scale-bar').textContent = T(`约 ${km.toLocaleString()} km · 拖动平移 / 滚轮缩放`,
      `approx. ${km.toLocaleString()} km · drag to pan / scroll to zoom`);
  }

  /* ── 水位刻度盘 ──────────────────────────────────── */
  const GAUGE_ZERO = 0.55;
  function levelToY(l) {
    return l >= 0
      ? GAUGE_ZERO * (1 - Math.pow(clamp(l, 0, 65) / 65, 0.5))
      : GAUGE_ZERO + (1 - GAUGE_ZERO) * Math.pow(clamp(-l, 0, 120) / 120, 0.55);
  }
  function yToLevel(y) {
    return y <= GAUGE_ZERO
      ? 65 * Math.pow((GAUGE_ZERO - y) / GAUGE_ZERO, 2)
      : -120 * Math.pow((y - GAUGE_ZERO) / (1 - GAUGE_ZERO), 1 / 0.55);
  }
  function fmtLevel(l, withUnit = false) {
    const s = Math.abs(l) < 0.05 ? '±0.0' : (l > 0 ? '+' : '−') + Math.abs(l).toFixed(Math.abs(l) < 10 ? 1 : 0);
    return withUnit ? `${s} m` : s;
  }

  function buildGauge() {
    const ticks = [
      [-120, T('末次冰盛期', 'LGM')], [-60, ''], [-40, ''], [-20, ''], [-10, ''],
      [0, T('现代', 'modern')], [1, '2100'], [7, T('格陵兰', 'Greenland')], [30, ''], [65, T('全部陆地冰', 'all land ice')],
    ];
    const box = $('dialTicks');
    box.innerHTML = ticks.map(([v, note]) => {
      const y = levelToY(v) * 100;
      return `<div class="dial-tick ${v === 0 ? 'zero' : ''}" style="top:${y}%"><i></i><span>${fmtLevel(v, true)}</span>${note ? `<em>${note}</em>` : ''}</div>`;
    }).join('');
  }

  function buildStops() {
    const box = $('stops');
    box.innerHTML = meta.stops.map((s) => {
      const cls = s.level < 0 ? 'low' : s.level === 0 ? 'zero' : '';
      return `<button type="button" class="stop-btn ${cls}" data-level="${s.level}" data-id="${s.id}">
        <span class="sl">${fmtLevel(s.level, true)}</span>
        <span class="sn">${L(s, 'name', 'enName')}</span>
        <span class="se">${L(s, 'era', 'enEra')}</span>
      </button>`;
    }).join('');
    $('dialZero').style.top = `${levelToY(0) * 100}%`;
    box.addEventListener('click', (e) => {
      const btn = e.target.closest('.stop-btn');
      if (!btn) return;
      stopPlay();
      animateLevel(Number(btn.dataset.level));
    });
  }

  function cumAbove(v) {
    const idx = clamp(Math.round(v), MIN_E, MAX_E) - MIN_E + 1;
    return meta.cumAboveMkm2[idx];
  }

  function updateReadout() {
    const sign = level < -0.05 ? '−' : level > 0.05 ? '+' : '±';
    $('levelSign').textContent = sign;
    $('levelVal').textContent = Math.abs(level).toFixed(Math.abs(level) < 10 ? 1 : 0);
    const chip = $('stateChip');
    chip.className = 'state-chip';
    const now = meta.landNowMkm2;
    const land = cumAbove(level);
    const delta = land - now;
    if (level < -0.05) {
      chip.classList.add('warm'); chip.textContent = T('海退 · 陆架出露', 'Regression · Shelf Exposed');
    } else if (level > 0.05) {
      chip.textContent = T('海进 · 低地淹没', 'Transgression · Lowlands Flooded');
    } else {
      chip.classList.add('neutral'); chip.textContent = T('现代基准', 'Modern Baseline');
    }
    // 描述：命中预设节点取节点文案，否则按方向给通用说明
    const near = meta.stops.find((s) => Math.abs(s.level - level) < 0.06);
    if (near) {
      $('eraText').textContent = L(near, 'era', 'enEra');
      $('stopDesc').textContent = L(near, 'desc', 'enDesc');
    } else {
      const d = Math.abs(level).toFixed(Math.abs(level) < 10 ? 1 : 0);
      $('eraText').textContent = level < 0 ? T(`低于现代 ${d} 米`, `${d} m below today`) : T(`高于现代 ${d} 米`, `${d} m above today`);
      $('stopDesc').textContent = level < 0
        ? T(`海水退到 ${fmtLevel(level, true)}，原本淹没在浅海之下的大陆架逐步成陆，陆地面积比今日多约 ${Math.max(0, delta).toFixed(2)} 百万 km²。`,
          `At ${fmtLevel(level, true)}, shallow continental shelves emerge as dry land, adding about ${Math.max(0, delta).toFixed(2)} million km² compared with today.`)
        : T(`海水升到 ${fmtLevel(level, true)}，沿海低地与三角洲被重新划入海面，非南极陆地面积比今日少约 ${Math.max(0, -delta).toFixed(2)} 百万 km²。`,
          `At ${fmtLevel(level, true)}, low coastal plains and deltas pass below the waterline, reducing non-Antarctic land by about ${Math.max(0, -delta).toFixed(2)} million km².`);
    }
    document.querySelectorAll('.stop-btn').forEach((b) => {
      const s = meta.stops.find((x) => x.id === b.dataset.id);
      b.classList.toggle('active', !!s && Math.abs(s.level - level) < 0.06);
    });
    const y = levelToY(level) * 100;
    $('dialAxis').setAttribute('aria-valuenow', level.toFixed(1));
    $('dialAxis').setAttribute('aria-valuetext', fmtLevel(level, true));
    $('dialWater').style.height = `${100 - y}%`;
    $('dialHandle').style.top = `${y}%`;
    $('fineRange').value = clamp(level, -20, 20).toFixed(1);
    $('statLand').textContent = land.toFixed(2);
    $('statDelta').textContent = (delta >= 0 ? '+' : '−') + Math.abs(delta).toFixed(2);
    $('statShelf').textContent = Math.max(0, delta).toFixed(2);
    $('statFlood').textContent = Math.max(0, -delta).toFixed(2);
    drawHypso();
    updateLandmarks();
    if (activeLandmark) renderStory(activeLandmark);
    if (probe) renderProbeCard();
  }

  function drawHypso() {
    const c = $('hypso'), g = c.getContext('2d');
    const W = c.width, H = c.height, pad = 8;
    const h = meta.hypsometry, lo = h.lo, hi = h.hi, arr = h.perMeterKm2;
    // 3 点平滑，减弱 10 弧分网格在 0 m 附近的台阶
    const vals = arr.map((_, i) => (arr[Math.max(0, i - 1)] + arr[i] + arr[Math.min(arr.length - 1, i + 1)]) / 3);
    const maxV = Math.max(...vals);
    g.clearRect(0, 0, W, H);
    const xOf = (v) => pad + ((v - lo) / (hi - lo)) * (W - pad * 2);
    const yOf = (v) => H - pad - (v / maxV) * (H - pad * 2);
    // 水面下的部分偏青，水面上的偏暖
    for (let i = 0; i < vals.length - 1; i++) {
      const v = lo + i;
      g.fillStyle = v <= level ? 'rgba(76,214,226,0.55)' : 'rgba(228,182,108,0.62)';
      const x1 = xOf(v), x2 = xOf(v + 1), y1 = yOf(vals[i]), y2 = yOf(vals[i + 1]);
      g.beginPath();
      g.moveTo(x1, H - pad); g.lineTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x2, H - pad);
      g.closePath(); g.fill();
    }
    // 0 m 基线
    g.strokeStyle = 'rgba(232,244,248,0.5)'; g.lineWidth = 1.5; g.setLineDash([4, 4]);
    g.beginPath(); g.moveTo(xOf(0), 4); g.lineTo(xOf(0), H - pad); g.stroke(); g.setLineDash([]);
    // 当前水位
    if (level >= lo && level <= hi) {
      const x = xOf(level);
      g.strokeStyle = '#ffffff'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(x, 4); g.lineTo(x, H - pad); g.stroke();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(x, 8, 4, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = '#7e9aad'; g.font = '18px sans-serif';
    g.fillText('−150', pad, H - 1);
    g.fillText('0 m', xOf(0) - 18, H - 1);
    g.fillText('+100', W - 62, H - 1);
  }

  function setLevel(v, opts = {}) {
    level = clamp(Math.round(v * 10) / 10, -120, 65);
    renderRaster(level);
    updateReadout();
    if (!opts.skipDraw) draw();
    if (profileOn) drawProfile();
  }
  function animateLevel(target, duration = 850) {
    if (anim) cancelAnimationFrame(anim);
    const from = level, t0 = performance.now();
    const step = (now) => {
      const t = clamp((now - t0) / duration, 0, 1);
      const e = 1 - Math.pow(1 - t, 3);
      setLevel(lerp(from, target, e));
      if (t < 1) anim = requestAnimationFrame(step);
      else anim = null;
    };
    anim = requestAnimationFrame(step);
  }
  function stopPlay() {
    playing = false;
    $('playIcon').textContent = '▶';
    $('btnPlay').querySelector('span').textContent = T('播放升降过程', 'Play Rise & Fall');
    if (anim) { cancelAnimationFrame(anim); anim = null; }
  }

  /* ── 地标档案 ────────────────────────────────────── */
  function lmStatus(lm) {
    const diff = lm.elev - level; // >0：水位在 landmarks 之下
    const need = Math.abs(diff);
    const needTxt = `${need.toFixed(need < 10 ? 1 : 0)} m`;
    if (lm.elev < 0) {
      return level <= lm.elev
        ? { on: true, cls: 'on', text: T('已露出', 'Exposed'), detail: T('此时已成陆', 'Now dry land') }
        : { on: false, cls: 'off', text: T(`需降 ${needTxt}`, `Drop ${needTxt}`), detail: T('仍在水下', 'Still underwater') };
    }
    return level >= lm.elev
      ? { on: true, cls: 'wet', text: T('已淹没', 'Flooded'), detail: T('此时已入海', 'Now submerged') }
      : { on: false, cls: 'off', text: T(`需升 ${needTxt}`, `Rise ${needTxt}`), detail: T('仍在陆上', 'Still on land') };
  }

  let lmSig = '';
  function updateLandmarks() {
    const list = $('landmarkList');
    const items = meta.landmarks.filter((lm) => filter === 'all' || lm.kind === filter);
    // 当前水位触发的排前面
    const sorted = [...items].sort((a, b) => (lmStatus(b).on ? 1 : 0) - (lmStatus(a).on ? 1 : 0));
    const sig = `${filter}|${activeLandmark?.id || ''}|` + sorted.map((lm) => lmStatus(lm).text).join(',');
    if (sig !== lmSig) {
      lmSig = sig;
      list.innerHTML = sorted.map((lm) => {
        const st = lmStatus(lm);
        return `<button type="button" class="lm-item ${lm.kind} ${activeLandmark && activeLandmark.id === lm.id ? 'active' : ''}" data-id="${lm.id}">
          <i class="p"></i>
          <span class="info"><span class="nm">${L(lm, 'name', 'en')}</span><span class="sub">${T('临界水位', 'Threshold')} ${fmtLevel(lm.elev, true)} · ${st.detail}</span></span>
          <span class="badge ${st.cls}">${st.text}</span>
        </button>`;
      }).join('');
    }
    if (activeLandmark) renderStory(activeLandmark);
    positionPins();
  }

  let storySig = '';
  function renderStory(lm) {
    const box = $('story'), st = lmStatus(lm);
    const sig = `${lm.id}|${st.text}`;
    if (sig === storySig) return;
    storySig = sig;
    box.hidden = false;
    box.innerHTML = `<h3>${L(lm, 'name', 'en')}</h3>
      <div class="en">${lm.en}</div>
      <div class="meta"><span>${L(lm, 'era', 'enEra')}</span><span>${T('临界', 'Threshold')} ${fmtLevel(lm.elev, true)}</span><span>${st.text}</span></div>
      <p>${L(lm, 'desc', 'enDesc')}</p>`;
  }

  function selectLandmark(id, fly = true) {
    const lm = meta.landmarks.find((x) => x.id === id);
    if (!lm) return;
    activeLandmark = lm;
    switchTab('landmarks');
    updateLandmarks();
    renderStory(lm);
    if (fly) {
      const targetScale = clamp(view.fit * 4.2, view.fit, view.fit * 10);
      animateCamera((lm.lon - LON0) / CELL, (LAT0 - lm.lat) / CELL, targetScale);
    }
  }

  function animateCamera(cx, cy, scale, duration = 800) {
    if (camAnim) cancelAnimationFrame(camAnim);
    const from = { cx: view.cx, cy: view.cy, scale: view.scale }, t0 = performance.now();
    const step = (now) => {
      const t = clamp((now - t0) / duration, 0, 1), e = 1 - Math.pow(1 - t, 3);
      view.cx = lerp(from.cx, cx, e);
      view.cy = lerp(from.cy, cy, e);
      view.scale = lerp(from.scale, scale, e);
      draw();
      if (t < 1) camAnim = requestAnimationFrame(step);
      else camAnim = null;
    };
    camAnim = requestAnimationFrame(step);
  }

  function positionPins() {
    const layer = $('landmark-layer');
    const tx = cv.clientWidth / 2 - view.cx * view.scale;
    const ty = cv.clientHeight / 2 - view.cy * view.scale;
    const show = view.scale >= view.fit * 1.55;
    layer.innerHTML = '';
    if (!show) return;
    const used = [];
    const ordered = [...meta.landmarks].sort((a, b) => {
      const pa = activeLandmark && activeLandmark.id === a.id ? 2 : lmStatus(a).on ? 1 : 0;
      const pb = activeLandmark && activeLandmark.id === b.id ? 2 : lmStatus(b).on ? 1 : 0;
      return pb - pa;
    });
    for (const lm of ordered) {
      const st = lmStatus(lm);
      const p = lonlatToScreen(lm.lon, lm.lat, tx, ty);
      let x = p.x, y = p.y;
      // 水平世界副本
      if (x < -40 || x > cv.clientWidth + 40) {
        const k = Math.round((cv.clientWidth / 2 - x) / (NC * view.scale));
        x += k * NC * view.scale;
      }
      if (x < 8 || x > cv.clientWidth - 8 || y < 72 || y > cv.clientHeight - 84) continue;
      let clash = false;
      for (const u of used) {
        if (Math.abs(u[0] - x) < 86 && Math.abs(u[1] - y) < 22) { clash = true; break; }
      }
      if (clash && !(activeLandmark && activeLandmark.id === lm.id)) continue;
      used.push([x, y]);
      const el = document.createElement('button');
      el.type = 'button';
      el.className = `lm-pin ${lm.kind} ${st.on ? '' : 'dormant'} ${activeLandmark && activeLandmark.id === lm.id ? 'active' : ''}`;
      el.style.left = `${x}px`; el.style.top = `${y}px`;
      el.innerHTML = `<i class="pip"></i><span>${L(lm, 'name', 'en')}</span><span class="thr">${fmtLevel(lm.elev, true)}</span>`;
      el.title = `${L(lm, 'name', 'en')} · ${T('临界水位', 'Threshold')} ${fmtLevel(lm.elev, true)}`;
      el.addEventListener('click', (e) => { e.stopPropagation(); selectLandmark(lm.id, false); });
      layer.appendChild(el);
    }
    positionProbeMark(tx, ty);
  }

  function positionProbeMark(tx = null, ty = null) {
    const layer = $('probe-layer');
    layer.innerHTML = '';
    if (!probe) return;
    if (tx === null) {
      tx = cv.clientWidth / 2 - view.cx * view.scale;
      ty = cv.clientHeight / 2 - view.cy * view.scale;
    }
    const p = lonlatToScreen(probe.lon, probe.lat, tx, ty);
    if (p.x < 0 || p.x > cv.clientWidth || p.y < 0 || p.y > cv.clientHeight) return;
    const el = document.createElement('div');
    el.className = 'probe-mark';
    el.style.left = `${p.x}px`; el.style.top = `${p.y}px`;
    layer.appendChild(el);
  }

  function renderProbeCard() {
    if (!probe) return;
    $('probeEmpty').hidden = true;
    $('probeCard').hidden = false;
    const v = probe.elev;
    const isSea = v <= level;
    const rel = Math.abs(v - level).toFixed(v < 10 ? 1 : 0);
    const lonTxt = `${Math.abs(probe.lon).toFixed(2)}°${probe.lon >= 0 ? 'E' : 'W'}`;
    const latTxt = `${Math.abs(probe.lat).toFixed(2)}°${probe.lat >= 0 ? 'N' : 'S'}`;
    const crit = v < 0
      ? T(`降到 ${fmtLevel(v, true)} 时成陆`, `Falls to ${fmtLevel(v, true)} to emerge`)
      : T(`升到 +${v.toFixed(0)} 米时没入海面`, `Rises to +${v.toFixed(0)} m to submerge`);
    $('probeCard').innerHTML = `<h3>${T('点位探测结果', 'Point Probe Result')}</h3>
      <div class="probe-grid">
        <div><small>${T('坐标', 'Coordinates')}</small><b>${lonTxt} · ${latTxt}</b></div>
        <div><small>${T('格网高程', 'Grid elevation')}</small><b>${fmtLevel(v, true)}</b></div>
        <div><small>${T('当前状态', 'Current state')}</small><b style="color:${isSea ? 'var(--cyan)' : 'var(--warm)'}">${isSea ? T('水下 ' + rel + ' m', 'Below water by ' + rel + ' m') : T('陆上 ' + rel + ' m', 'Above water by ' + rel + ' m')}</b></div>
        <div><small>${T('临界水位', 'Threshold level')}</small><b>${crit}</b></div>
      </div>
      <p class="probe-note">${T('读数来自 NOAA ETOPO1 10 弧分格网，代表所在约 18 km 格网的平均高程，不是精确点位测量值。',
        'Readings come from the NOAA ETOPO1 10 arc-minute grid and represent the average elevation of an approximately 18 km cell, not a precise site survey.')}</p>`;
  }

  function probeAt(sx, sy) {
    const tx = cv.clientWidth / 2 - view.cx * view.scale;
    const ty = cv.clientHeight / 2 - view.cy * view.scale;
    let gx = (sx - tx) / view.scale;
    gx = ((gx % NC) + NC) % NC;
    const gy = (sy - ty) / view.scale;
    if (gy < 0 || gy >= NR) return;
    const c = clamp(Math.round(gx), 0, NC - 1), r = clamp(Math.round(gy), 0, NR - 1);
    const lon = LON0 + c * CELL, lat = LAT0 - r * CELL;
    probe = { lon, lat, elev: elev[r * NC + c], col: c, row: r };
    switchTab('probe');
    renderProbeCard();
    positionProbeMark();
  }

  /* ── 纬度剖面 ────────────────────────────────────── */
  function drawProfile() {
    const c = $('profileCanvas'), W = c.clientWidth, H = c.clientHeight;
    if (W < 10) return;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const r = clamp(Math.round((LAT0 - profileLat) / CELL), 0, NR - 1);
    // 分段纵轴：−30~+30 米占 62% 高度，让几米级升降清晰可见；深海与高山对数压缩
    const Hplot = H - 18, base = H - 10;
    const yOf = (v) => {
      if (v >= -30 && v <= 30) return base - (0.19 + (v + 30) / 60 * 0.62) * Hplot;
      if (v < -30) return base - 0.19 * Hplot + Math.min(1, (-30 - v) / 130) * 0.19 * Hplot;
      return base - 0.81 * Hplot - Math.min(1, Math.log10(Math.max(30, v) / 30) / Math.log10(200)) * 0.19 * Hplot;
    };
    const yWater = yOf(level), yZero = yOf(0);
    // 地形填充
    for (let px = 0; px < W; px++) {
      const col = clamp(Math.floor(px / W * NC), 0, NC - 1);
      const v = elev[r * NC + col];
      const y = yOf(v);
      if (v > level) {
        g.fillStyle = v <= 0 ? '#d6ad6d' : '#6a9374';
      } else {
        g.fillStyle = v > 0 ? '#38c6d4' : '#123a58';
      }
      g.fillRect(px, y, 1.4, H - y);
    }
    // 现代 0 m 参考线
    g.strokeStyle = 'rgba(232,244,248,0.45)'; g.lineWidth = 1; g.setLineDash([4, 4]);
    g.beginPath(); g.moveTo(0, yZero); g.lineTo(W, yZero); g.stroke(); g.setLineDash([]);
    // 当前水位线
    g.strokeStyle = '#9ef4fb'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, yWater); g.lineTo(W, yWater); g.stroke();
    g.fillStyle = '#9ef4fb'; g.font = '10px sans-serif';
    g.fillText(T(`当前水位 ${fmtLevel(level, true)}`, `Current level ${fmtLevel(level, true)}`), 8, clamp(yWater - 5, 12, H - 4));
    // 经度刻度
    g.fillStyle = '#7d9aad';
    for (let lon = -150; lon <= 150; lon += 30) {
      const x = (lon + 180) / 360 * W;
      g.fillRect(x, 0, 1, 4);
      g.fillText(`${Math.abs(lon)}°${lon >= 0 ? 'E' : 'W'}`, x + 3, 11);
    }
    $('profileLatText').textContent = `${Math.abs(profileLat).toFixed(1)}°${profileLat >= 0 ? 'N' : 'S'}`;
  }

  function toggleProfile(force) {
    profileOn = force === undefined ? !profileOn : force;
    $('profileStrip').hidden = !profileOn;
    $('btnProfile').setAttribute('aria-pressed', String(profileOn));
    if (profileOn) drawProfile();
    draw();
  }

  /* ── 交互绑定 ────────────────────────────────────── */
  function bindGauge() {
    const axis = $('dialAxis');
    let active = false;
    const apply = (ev) => {
      const box = axis.getBoundingClientRect();
      const y = clamp((ev.clientY - box.top) / box.height, 0, 1);
      stopPlay(); activeAnimStop();
      setLevel(yToLevel(y));
    };
    axis.addEventListener('pointerdown', (e) => {
      active = true; axis.setPointerCapture(e.pointerId); apply(e);
    });
    axis.addEventListener('pointermove', (e) => { if (active) apply(e); });
    axis.addEventListener('pointerup', () => { active = false; });
    axis.addEventListener('pointercancel', () => { active = false; });
    axis.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 5 : 0.5;
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); stopPlay(); setLevel(level + step); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); stopPlay(); setLevel(level - step); }
      if (e.key === 'Home') { e.preventDefault(); stopPlay(); setLevel(-120); }
      if (e.key === 'End') { e.preventDefault(); stopPlay(); setLevel(65); }
    });
    $('btnDown').addEventListener('click', () => { stopPlay(); activeAnimStop(); setLevel(level - 1); });
    $('btnUp').addEventListener('click', () => { stopPlay(); activeAnimStop(); setLevel(level + 1); });
    $('btnZero').addEventListener('click', () => { stopPlay(); animateLevel(0, 500); });
    $('fineRange').addEventListener('input', (e) => { stopPlay(); activeAnimStop(); setLevel(Number(e.target.value)); });

    $('btnPlay').addEventListener('click', () => {
      if (playing) { stopPlay(); return; }
      if (anim) { cancelAnimationFrame(anim); anim = null; }
      playing = true;
      $('playIcon').textContent = '❚❚';
      $('btnPlay').querySelector('span').textContent = T('暂停播放', 'Pause');
      // 从底部（−120 m）开始，沿刻度盘位置匀速上升，再回落，循环
      if (level > 60) setLevel(-120);
      let dir = 1, last = performance.now();
      const tick = (now) => {
        if (!playing) return;
        const dt = Math.min(80, now - last); last = now;
        let y = levelToY(level) - dir * dt / 15000; // 15 秒走完一程
        if (y <= 0) { y = 0; dir = -1; }
        if (y >= 1) { y = 1; dir = 1; }
        setLevel(yToLevel(y), { skipDraw: true });
        draw();
        anim = requestAnimationFrame(tick);
      };
      anim = requestAnimationFrame(tick);
    });
  }
  const activeAnimStop = () => { if (camAnim) { cancelAnimationFrame(camAnim); camAnim = null; } };

  function bindMap() {
    cv.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      activeAnimStop();
      const y = (e.clientY - cv.getBoundingClientRect().top);
      // 剖面模式下，靠近纬线时改为拖动纬线
      if (profileOn) {
        const ty = cv.clientHeight / 2 - view.cy * view.scale;
        const lineY = (LAT0 - profileLat) / CELL * view.scale + ty;
        if (Math.abs(y - lineY) < 14) {
          drag = { mode: 'profile', x0: e.clientX, y0: e.clientY };
          cv.setPointerCapture(e.pointerId);
          return;
        }
      }
      drag = { mode: 'pan', x0: e.clientX, y0: e.clientY, cx0: view.cx, cy0: view.cy, moved: false };
      cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (drag.mode === 'profile') {
        const ty = cv.clientHeight / 2 - view.cy * view.scale;
        const gy = (e.clientY - ty) / view.scale;
        profileLat = clamp(LAT0 - gy * CELL, -60, 82);
        draw(); drawProfile();
        return;
      }
      if (Math.abs(dx) + Math.abs(dy) > 4) { drag.moved = true; cv.classList.add('dragging'); }
      view.cx = drag.cx0 - dx / view.scale;
      view.cy = clamp(drag.cy0 - dy / view.scale, -60, NR + 60);
      draw();
    });
    cv.addEventListener('pointerup', (e) => {
      if (!drag) return;
      const wasPan = drag.mode === 'pan' && !drag.moved;
      drag = null;
      cv.classList.remove('dragging');
      if (wasPan) probeAt(e.clientX, e.clientY);
    });
    cv.addEventListener('pointercancel', () => { drag = null; cv.classList.remove('dragging'); });
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      activeAnimStop();
      const rect = cv.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      const gx = view.cx + (sx - cv.clientWidth / 2) / view.scale;
      const gy = view.cy + (sy - cv.clientHeight / 2) / view.scale;
      const k = Math.exp(-e.deltaY * 0.0015);
      view.scale = clamp(view.scale * k, view.fit * 0.8, view.fit * 14);
      view.cx = gx - (sx - cv.clientWidth / 2) / view.scale;
      view.cy = gy - (sy - cv.clientHeight / 2) / view.scale;
      draw();
    }, { passive: false });
    cv.addEventListener('dblclick', (e) => {
      const rect = cv.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      const gx = view.cx + (sx - cv.clientWidth / 2) / view.scale;
      const gy = view.cy + (sy - cv.clientHeight / 2) / view.scale;
      animateCamera(gx, gy, clamp(view.scale * 1.8, view.fit, view.fit * 14), 420);
    });
  }

  function switchTab(name) {
    tab = name;
    document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
    $('tabLandmarks').hidden = name !== 'landmarks';
    $('tabProbe').hidden = name !== 'probe';
  }

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function bindUI() {
    $('tabs').addEventListener('click', (e) => {
      const b = e.target.closest('.tab'); if (b) switchTab(b.dataset.tab);
    });
    $('lmFilters').addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      filter = b.dataset.filter;
      $('lmFilters').querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === b));
      updateLandmarks();
    });
    $('landmarkList').addEventListener('click', (e) => {
      const b = e.target.closest('.lm-item'); if (b) selectLandmark(b.dataset.id);
    });
    $('btnProfile').addEventListener('click', () => toggleProfile());
    $('profileClose').addEventListener('click', () => toggleProfile(false));
    $('profilePresets').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      profileLat = Number(b.dataset.lat);
      draw(); drawProfile();
    });
    $('profileCanvas').addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const lon = ((e.clientX - rect.left) / rect.width) * 360 - 180;
      profileAtLon(lon);
    });

    $('btnCompare').addEventListener('click', () => {
      if (compareLevel === null) {
        compareLevel = level;
        cmpSegs = contourSegments(compareLevel);
        $('btnCompare').setAttribute('aria-pressed', 'true');
        $('btnCompare').querySelector('span').textContent = T('清除对照', 'Clear Comparison');
        $('legCompare').hidden = false;
        $('legCompareTxt').textContent = T(`对照水位 ${fmtLevel(compareLevel, true)}`, `Comparison ${fmtLevel(compareLevel, true)}`);
        toast(T(`已锁定 ${fmtLevel(compareLevel, true)} 为对照海岸线`, `Locked ${fmtLevel(compareLevel, true)} as comparison shoreline`));
      } else {
        compareLevel = null; cmpSegs = [];
        $('btnCompare').setAttribute('aria-pressed', 'false');
        $('btnCompare').querySelector('span').textContent = T('锁定对照', 'Lock Comparison');
        $('legCompare').hidden = true;
        toast(T('已清除对照水位', 'Comparison level cleared'));
      }
      draw();
    });

    $('btnInfo').addEventListener('click', () => { $('infoModal').hidden = false; });
    $('infoClose').addEventListener('click', () => { $('infoModal').hidden = true; });
    $('infoModal').addEventListener('click', (e) => { if (e.target === $('infoModal')) $('infoModal').hidden = true; });

    const collapse = (id, btn, open) => {
      $(id).classList.add('collapsed');
      $(btn).hidden = false;
      if (profileOn) setTimeout(drawProfile, 300);
    };
    const expand = (id, btn) => {
      $(id).classList.remove('collapsed');
      $(btn).hidden = true;
      if (profileOn) setTimeout(drawProfile, 300);
    };
    $('btnCollapse').addEventListener('click', () => collapse('panel', 'btnOpen'));
    $('btnOpen').addEventListener('click', () => expand('panel', 'btnOpen'));
    $('btnCollapseRight').addEventListener('click', () => collapse('rightPanel', 'btnOpenRight'));
    $('btnOpenRight').addEventListener('click', () => expand('rightPanel', 'btnOpenRight'));

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('infoModal').hidden = true;
        if (profileOn) toggleProfile(false);
      }
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowUp') { e.preventDefault(); stopPlay(); setLevel(level + (e.shiftKey ? 5 : 0.5)); }
      if (e.key === 'ArrowDown') { e.preventDefault(); stopPlay(); setLevel(level - (e.shiftKey ? 5 : 0.5)); }
    });
    window.addEventListener('resize', resize);
  }

  function profileAtLon(lon) {
    const target = (lon - LON0) / CELL;
    let delta = target - view.cx;
    delta = ((delta + NC / 2) % NC + NC) % NC - NC / 2;
    animateCamera(view.cx + delta, (LAT0 - profileLat) / CELL, Math.max(view.scale, view.fit * 2.4));
  }

  /* ── 启动 ────────────────────────────────────────── */
  async function init() {
    cv = $('map');
    ctx = cv.getContext('2d');
    off = document.createElement('canvas'); off.width = NC; off.height = NR;
    octx = off.getContext('2d');
    imgData = octx.createImageData(NC, NR);
    try {
      const [mRes, bRes] = await Promise.all([fetch('data/meta.json'), fetch('data/elev.bin.z')]);
      if (!mRes.ok || !bRes.ok) throw new Error(T('数据文件加载失败', 'Failed to load data files'));
      meta = await mRes.json();
      const compressed = await bRes.arrayBuffer();
      let raw;
      if (typeof DecompressionStream !== 'undefined') {
        const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate'));
        raw = await new Response(stream).arrayBuffer();
      } else {
        throw new Error(T('当前浏览器不支持解压全球高程网格', 'This browser cannot decompress the elevation grid'));
      }
      elev = new Int16Array(raw, 0, N);
      precompute();
      buildGauge();
      buildStops();
      bindGauge(); bindMap(); bindUI();
      resize();
      // 支持 #level=...&profile=1&lat=...&compare=... 深链
      const q = new URLSearchParams(location.hash.replace(/^#/, ''));
      const lv = q.get('level');
      const lat = q.get('lat');
      if (lat !== null && !Number.isNaN(Number(lat))) profileLat = clamp(Number(lat), -60, 82);
      if (q.get('profile') === '1') toggleProfile(true);
      if (q.get('compare') !== null && !Number.isNaN(Number(q.get('compare')))) {
        compareLevel = clamp(Number(q.get('compare')), -120, 65);
        cmpSegs = contourSegments(compareLevel);
        $('btnCompare').setAttribute('aria-pressed', 'true');
        $('btnCompare').querySelector('span').textContent = T('清除对照', 'Clear Comparison');
        $('legCompare').hidden = false;
        $('legCompareTxt').textContent = T(`对照水位 ${fmtLevel(compareLevel, true)}`, `Comparison ${fmtLevel(compareLevel, true)}`);
      }
      setLevel(lv !== null && !Number.isNaN(Number(lv)) ? Number(lv) : 0);
      const z = q.get('zoom'), plon = q.get('lon'), plat = q.get('lat');
      if (z !== null && !Number.isNaN(Number(z))) view.scale = clamp(view.fit * Number(z), view.fit * 0.8, view.fit * 14);
      if (plon !== null && plat !== null && !Number.isNaN(Number(plon)) && !Number.isNaN(Number(plat))) {
        view.cx = (Number(plon) - LON0) / CELL;
        view.cy = (LAT0 - Number(plat)) / CELL;
      }
      draw();
      $('loading').classList.add('done');
      setTimeout(() => { $('loading').hidden = true; }, 450);
    } catch (err) {
      console.error(err);
      $('loading').innerHTML = `<div style="text-align:center;max-width:420px;padding:20px;line-height:1.8">
        <b>${T('高程网格加载失败', 'Elevation grid failed to load')}</b><p style="color:#8ea9bc;font-size:12px">${err.message}</p></div>`;
    }
  }
  init();
})();
