/* 全球海平面升降地图 · 自研 Canvas 2D 水位模拟器
 * 不依赖 MapLibre 或站内互动地图模板：高程/水深网格直接驱动像素着色与等值线。
 */
(() => {
  'use strict';

  let NC = 2161, NR = 877, CELL = 1 / 6, LON0 = -180, LAT0 = 84;
  const MIN_E = -11000, MAX_E = 9000;
  let N = NC * NR;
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

  const MIN_LEVEL = -120, MAX_LEVEL = 65;
  // 高程为整数。按米索引会改变海陆状态的格点，等值线另按 10 米分组。
  const pixelsByHeight = Array.from({ length: MAX_LEVEL - MIN_LEVEL + 1 }, () => []);
  const bandOf = (v) => Math.floor((v - MIN_LEVEL) / 10);
  const contourBands = Array.from({ length: bandOf(MAX_LEVEL) + 1 }, () => []);
  let rasterLevel = null;

  function colorTable(ramp) {
    const rgb = new Uint8Array((MAX_E - MIN_E + 1) * 3);
    for (let v = MIN_E; v <= MAX_E; v++) rgb.set(rampColor(v, ramp), (v - MIN_E) * 3);
    return rgb;
  }

  function paintPixel(i, land) {
    const d = imgData.data, v = elev[i], p = (v - MIN_E) * 3, q = i * 4;
    const rgb = land ? landRGB : seaRGB;
    // 保留原图最右列和最下行的海洋明度。
    const edge = i >= N - NC || i % NC === NC - 1;
    const s = land ? shade[i] : edge ? 0.9 : 0.88 + (shade[i] - 0.92) * 0.25;
    let R = rgb[p] * s, G = rgb[p + 1] * s, B = rgb[p + 2] * s;
    if (land && v <= 0) {
      R = R * 0.42 + 232 * 0.58; G = G * 0.42 + 190 * 0.58; B = B * 0.42 + 116 * 0.58;
    } else if (!land && v > 0) {
      R = R * 0.26 + 66 * 0.74; G = G * 0.26 + 216 * 0.74; B = B * 0.26 + 230 * 0.74;
    }
    d[q] = R; d[q + 1] = G; d[q + 2] = B; d[q + 3] = 255;
  }

  function precompute() {
    landRGB = colorTable(LAND_RAMP);
    seaRGB = colorTable(SEA_RAMP);
    shade = new Float32Array(N);
    for (let r = 0; r < NR; r++) {
      const r0 = Math.max(0, r - 1) * NC, r1 = Math.min(NR - 1, r + 1) * NC;
      for (let c = 0; c < NC; c++) {
        const i = r * NC + c, v = elev[i];
        const dzx = (elev[r * NC + Math.min(NC - 1, c + 1)] - elev[r * NC + Math.max(0, c - 1)]) * 0.5;
        const dzy = (elev[r1 + c] - elev[r0 + c]) * 0.5;
        shade[i] = clamp(0.92 + (-dzx * 0.55 + dzy * 0.65) * 0.022, 0.66, 1.3);
        paintPixel(i, v > 0);
        if (v > MIN_LEVEL && v <= MAX_LEVEL) pixelsByHeight[v - MIN_LEVEL].push(i);

        if (r === NR - 1 || c === NC - 1) continue;
        const b = elev[i + 1], d = elev[i + NC], e = elev[i + NC + 1];
        const lo = Math.max(MIN_LEVEL, Math.min(v, b, d, e));
        const hi = Math.min(MAX_LEVEL + 1, Math.max(v, b, d, e));
        if (lo >= hi) continue;
        for (let j = bandOf(lo); j <= bandOf(hi - 1); j++) contourBands[j].push(i);
      }
    }
    refSegs = contourSegments(0);
  }

  /** 仅遍历当前高度带，按上、右、下、左顺序配对交点。保留小数水位插值。 */
  function contourSegments(sl, segs = []) {
    segs.length = 0;
    const cells = contourBands[bandOf(sl)];
    for (let j = 0; j < cells.length; j++) {
      const i = cells[j];
      const a = elev[i], b = elev[i + 1], d = elev[i + NC], e = elev[i + NC + 1];
      const aIn = a > sl, bIn = b > sl, dIn = d > sl, eIn = e > sl;
      if (aIn === bIn && aIn === dIn && aIn === eIn) continue;
      const r = Math.floor(i / NC), c = i - r * NC;
      if (aIn !== bIn) segs.push(c + (sl - a) / (b - a), r);
      if (bIn !== eIn) segs.push(c + 1, r + (sl - b) / (e - b));
      if (dIn !== eIn) segs.push(c + (sl - d) / (e - d), r + 1);
      if (aIn !== dIn) segs.push(c, r + (sl - a) / (d - a));
    }
    return segs;
  }

  const workingSegs = [];
  function renderRaster(sl) {
    // 首次以预着色的 0 米为起点。满足 elev > sl 的格点为陆地。
    const prev = rasterLevel ?? 0, next = Math.floor(sl);
    for (let h = Math.min(prev, next) + 1; h <= Math.max(prev, next); h++) {
      const cells = pixelsByHeight[h - MIN_LEVEL];
      for (let j = 0; j < cells.length; j++) paintPixel(cells[j], next < prev);
    }
    if (rasterLevel !== next) octx.putImageData(imgData, 0, 0);
    rasterLevel = next;
    curSegs = sl === 0 ? refSegs : contourSegments(sl, workingSegs);
  }

  /* ── 视图与绘制 ──────────────────────────────────── */
  const compact = matchMedia('(max-width: 1080px), (max-height: 560px)');
  let regions = [], region = null, worldGrid, regionRequest = 0;
  let swipe = false, splitRatio = 0.5, lockedCanvas = null, labels = true;
  const wrapLon = lon => ((lon + 180) % 360 + 360) % 360 - 180;
  const gridLon = lon => region?.east > 180 && lon < 0 ? lon + 360 : lon;
  const colOf = lon => (gridLon(lon) - LON0) / CELL;
  const limitLat = lat => clamp(lat, LAT0 - (NR - 1) * CELL, LAT0);

  async function loadGrid(name, count) {
    const res = await fetch('data/' + name + '.bin.z');
    if (!res.ok || !res.body) throw new Error('Grid unavailable: ' + name);
    const stream = res.body.pipeThrough(new DecompressionStream('deflate'));
    const raw = await new Response(stream).arrayBuffer();
    if (raw.byteLength !== count * 2) throw new Error('Unexpected grid size: ' + name);
    return new Int16Array(raw);
  }

  function installGrid(area, data) {
    region = area;
    NC = area ? (area.east - area.west) * 60 + 1 : 2161;
    NR = area ? (area.north - area.south) * 60 + 1 : 877;
    CELL = area ? 1 / 60 : 1 / 6;
    LON0 = area ? area.west : -180;
    LAT0 = area ? area.north : 84;
    N = NC * NR;
    elev = data;
    off.width = NC; off.height = NR;
    imgData = octx.createImageData(NC, NR);
    for (const cells of pixelsByHeight) cells.length = 0;
    for (const cells of contourBands) cells.length = 0;
    rasterLevel = drawnLevel = null;
    precompute();
    activeAnimStop();
    probe = activeLandmark = null;
    storyId = '';
    $('story').hidden = $('probeCard').hidden = true;
    $('probeEmpty').hidden = false;
    $('probe-layer').replaceChildren();
    $('profilePresets').hidden = !!area;
    profileLat = area ? (area.north + area.south) / 2 : 31.2;
    if (tab !== 'landmarks') switchTab('landmarks');
    $('region').value = area?.id || '';
    $('statLand').previousElementSibling.textContent = area ? T('全球陆地面积', 'Global land area') : T('当前陆地面积', 'Current land area');
    fitView();
    setCompare(compareLevel);
    requestDraw(true);
  }

  async function changeRegion(id) {
    const ticket = ++regionRequest;
    const area = regions.find(item => item.id === id);
    $('region').removeAttribute('aria-busy');
    if (area === region || (!area && !region)) {
      $('region').value = region?.id || '';
      return true;
    }
    try {
      let data = worldGrid;
      if (area) {
        $('region').setAttribute('aria-busy', 'true');
        toast(T('正在加载 1′ 地形…', 'Loading 1′ terrain…'));
        data = await loadGrid(id, ((area.east - area.west) * 60 + 1) * ((area.north - area.south) * 60 + 1));
      }
      if (ticket !== regionRequest) return false;
      installGrid(area || null, data);
      $('toast').classList.remove('show');
      return true;
    } catch (err) {
      if (ticket === regionRequest) {
        $('region').value = region?.id || '';
        toast(T('区域数据加载失败，请重试', 'Region unavailable. Try again.'));
      }
      return false;
    } finally {
      if (ticket === regionRequest) $('region').removeAttribute('aria-busy');
    }
  }

  function fitScale() {
    const W = cv.clientWidth, H = cv.clientHeight;
    if (region && !compact.matches) return Math.min((W - 672) / NC, Math.max(220, H - 230) / NR);
    return Math.min(W / NC, H / NR);
  }

  function fitView() {
    view.fit = fitScale();
    view.scale = view.fit;
    view.cx = (NC - 1) / 2;
    view.cy = (NR - 1) / 2;
  }

  function constrainView() {
    if (region) {
      const halfW = Math.min((NC - 1) / 2, splitBounds().width / (2 * view.scale));
      const halfH = Math.min((NR - 1) / 2, (cv.clientHeight - (compact.matches ? 0 : 230)) / (2 * view.scale));
      view.cx = clamp(view.cx, halfW, NC - 1 - halfW);
      view.cy = clamp(view.cy, halfH, NR - 1 - halfH);
    } else {
      view.cx = ((view.cx % NC) + NC) % NC;
      view.cy = clamp(view.cy, 0, NR - 1);
    }
  }

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(cv.clientWidth * dpr);
    cv.height = Math.round(cv.clientHeight * dpr);
    const ratio = view.scale / view.fit;
    view.fit = fitScale();
    view.scale = ratio * view.fit;
    requestDraw(true);
  }

  function setCompare(v) {
    compareLevel = v;
    const on = v !== null;
    cmpSegs = !on ? [] : v === 0 ? refSegs : contourSegments(v);
    $('btnCompare').setAttribute('aria-pressed', String(on));
    $('btnCompare').title = on ? T('清除对照', 'Clear Comparison') : T('锁定对照', 'Lock Comparison');
    $('btnCompare').setAttribute('aria-label', $('btnCompare').title);
    $('btnCompare').querySelector('span').textContent = on ? T('清除对照', 'Clear Comparison') : T('锁定对照', 'Lock Comparison');
    $('legCompare').hidden = $('legCompareTxt').hidden = !on;
    if (on) $('legCompareTxt').textContent = T('对照水位 ', 'Comparison ') + fmtLevel(v, true);
    lockedCanvas = null;
    requestDraw();
  }

  function setSwipe(on) {
    swipe = on;
    $('split').hidden = !on;
    $('btnSwipe').setAttribute('aria-pressed', String(on));
    if (!on) lockedCanvas = null;
    requestDraw();
  }

  function splitBounds() {
    const w = cv.clientWidth;
    const left = !compact.matches && !$('panel').classList.contains('collapsed') ? 340 : 0;
    const right = !compact.matches && !$('rightPanel').classList.contains('collapsed') ? 332 : 0;
    return { left, width: w - left - right };
  }

  function drawTerrain(tx, ty, W, H) {
    let x = 0;
    if (swipe) {
      const bounds = splitBounds();
      x = bounds.left + bounds.width * splitRatio;
      $('split').style.setProperty('--pos', x + 'px');
      $('divider').setAttribute('aria-valuenow', Math.round(splitRatio * 100));
      $('splitLeft').textContent = T('对照 ', 'Ref ') + fmtLevel(compareLevel ?? 0, true);
      $('splitRight').textContent = T('当前 ', 'Now ') + fmtLevel(level, true);
      if (!lockedCanvas) {
        // 只在锁定水位或切换区域时生成一次对照栅格。
        lockedCanvas = document.createElement('canvas');
        lockedCanvas.width = NC; lockedCanvas.height = NR;
        renderRaster(compareLevel ?? 0);
        lockedCanvas.getContext('2d').drawImage(off, 0, 0);
        renderRaster(level);
      }
    }
    function layer(source, left, right, segments, color) {
      ctx.save();
      ctx.beginPath(); ctx.rect(left, 0, right - left, H); ctx.clip();
      const copies = region ? 0 : 2;
      for (let k = -copies; k <= copies; k++) {
        const dx = tx + k * NC * view.scale;
        if (dx + NC * view.scale < left || dx > right) continue;
        ctx.drawImage(source, dx, ty, NC * view.scale, NR * view.scale);
      }
      drawGraticule(tx, ty);
      drawContour(refSegs, tx, ty, 'rgba(232,244,248,0.42)', 0.9, [4, 4]);
      if (!swipe && compareLevel !== null) drawContour(cmpSegs, tx, ty, '#e4b66c', 1.3, [6, 4]);
      drawContour(segments, tx, ty, color, 1.5, null, true);
      ctx.restore();
    }
    if (swipe) layer(lockedCanvas, 0, x, compareLevel === null ? refSegs : cmpSegs, '#ffd38a');
    layer(off, x, W, curSegs, level < 0 ? 'rgba(250,228,175,0.95)' : 'rgba(180,250,255,0.98)');
  }

  function drawContour(segs, tx, ty, color, width, dash, glow) {
    if (!segs || !segs.length) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    if (glow) { ctx.shadowColor = 'rgba(140,240,255,0.6)'; ctx.shadowBlur = 5; }
    const W = cv.clientWidth, H = cv.clientHeight;
    for (let k = region ? 0 : -2; k <= (region ? 0 : 2); k++) {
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
    if (region) return;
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

  function draw(preview = false) {
    constrainView();
    const W = cv.clientWidth, H = cv.clientHeight;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#06101c';
    ctx.fillRect(0, 0, W, H);
    const tx = W / 2 - view.cx * view.scale;
    const ty = H / 2 - view.cy * view.scale;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = preview ? 'low' : 'high';
    drawTerrain(tx, ty, W, H);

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
      const label = T(`纬度 ${Math.abs(profileLat).toFixed(1)}°${profileLat >= 0 ? 'N' : 'S'} · 上下拖动`,
        `Lat ${Math.abs(profileLat).toFixed(1)}°${profileLat >= 0 ? 'N' : 'S'} · drag up/down`);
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
    if (!region && fe > 2) {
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
    const quick = compact.matches && !region && view.scale <= view.fit * 1.35 && !swipe &&
      (H - NR * view.scale) / 2 > 108 && Math.abs(view.cy - NR / 2) * view.scale < 32;
    if ($('quick').hidden === quick) $('quick').hidden = !quick;
    const used = positionPins(tx, ty, W, H);
    drawNames(tx, ty, W, H, used);
    positionProbeMark(tx, ty);
    updateScaleBar();
  }

  function lonlatToScreen(lon, lat, tx, ty) {
    return {
      x: colOf(lon) * view.scale + tx,
      y: (LAT0 - lat) / CELL * view.scale + ty,
    };
  }

  // 地名排版锚点，按国家、海域和城市分层显示。
  const places = [
    [0,103,36,'中国','China'],[0,90,61,'俄罗斯','Russia'],[0,79,22,'印度','India'],
    [0,-107,55,'加拿大','Canada'],[0,-99,39,'美国','USA'],[0,-53,-11,'巴西','Brazil'],
    [0,134,-25,'澳大利亚','Australia'],[0,2,47,'法国','France'],[0,30,26,'埃及','Egypt'],
    [0,24,-29,'南非','South Africa'],[0,45,24,'沙特阿拉伯','Saudi Arabia'],[0,-65,-37,'阿根廷','Argentina'],
    [1,153,15,'太平洋','Pacific Ocean'],[1,-35,20,'大西洋','Atlantic Ocean'],[1,75,-18,'印度洋','Indian Ocean'],
    [1,115,14,'南海','South China Sea'],[1,123.6,35,'黄海','Yellow Sea'],[1,119.7,38.5,'渤海','Bohai Sea'],
    [1,119.1,24.1,'台湾海峡','Taiwan Strait'],[1,-168.8,65.7,'白令海峡','Bering Strait'],
    [1,101.2,2.7,'马六甲海峡','Strait of Malacca'],[1,109,-5.2,'爪哇海','Java Sea'],
    [1,-5.5,35.9,'直布罗陀海峡','Strait of Gibraltar'],[1,2,56,'北海','North Sea'],
    [1,56.4,26.5,'霍尔木兹海峡','Strait of Hormuz'],[1,-1,50,'英吉利海峡','English Channel'],
    [2,116.4,39.9,'北京','Beijing'],[2,121.47,31.23,'上海','Shanghai'],[2,113.26,23.13,'广州','Guangzhou'],
    [2,114.06,22.55,'深圳','Shenzhen'],[2,114.17,22.3,'香港','Hong Kong'],[2,113.55,22.19,'澳门','Macao'],
    [2,113.58,22.27,'珠海','Zhuhai'],[2,113.12,23.02,'佛山','Foshan'],[2,113.75,23.02,'东莞','Dongguan'],
    [2,121.56,25.04,'台北','Taipei'],[2,120.3,22.63,'高雄','Kaohsiung'],[2,118.09,24.48,'厦门','Xiamen'],
    [2,119.3,26.08,'福州','Fuzhou'],[2,120.38,36.07,'青岛','Qingdao'],[2,121.61,38.91,'大连','Dalian'],
    [2,117.2,39.12,'天津','Tianjin'],[2,126.98,37.57,'首尔','Seoul'],[2,139.69,35.69,'东京','Tokyo'],
    [2,103.82,1.35,'新加坡','Singapore'],[2,106.85,-6.21,'雅加达','Jakarta'],[2,101.69,3.14,'吉隆坡','Kuala Lumpur'],
    [2,-165.41,64.5,'诺姆','Nome'],[2,-171.01,65.58,'普罗维杰尼亚','Provideniya'],
    [2,100.5,13.75,'曼谷','Bangkok'],[2,72.88,19.08,'孟买','Mumbai'],[2,31.24,30.04,'开罗','Cairo'],
    [2,-0.13,51.51,'伦敦','London'],[2,4.9,52.37,'阿姆斯特丹','Amsterdam'],[2,-74,40.71,'纽约','New York'],
    [2,-122.42,37.77,'旧金山','San Francisco'],[2,151.21,-33.87,'悉尼','Sydney'],[2,-43.17,-22.91,'里约热内卢','Rio de Janeiro'],
  ];

  function drawNames(tx, ty, W, H, used) {
    if (!labels) return;
    const zoom = view.scale / view.fit;
    ctx.save();
    ctx.textAlign = 'center';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(4,15,26,.85)';
    for (const [type, lon, lat, zh, en] of places) {
      if (!region && ((type === 2 && view.scale < 1.45) || (type === 0 && zoom > 4))) continue;
      const p = lonlatToScreen(lon, lat, tx, ty);
      if (!region) p.x += Math.round((W / 2 - p.x) / (NC * view.scale)) * NC * view.scale;
      if (p.x < 10 || p.x > W - 10 || p.y < 12 || p.y > H - 12) continue;
      if (W < 650 && !region && zoom < 1.55 && type === 1 && ![153, -35, 75].includes(lon)) continue;
      if (region && (colOf(lon) < 0 || colOf(lon) >= NC || limitLat(lat) !== lat)) continue;
      const text = T(zh, en);
      ctx.font = W < 650 ? '10px sans-serif' : type === 0 ? '600 13px sans-serif' : '11px sans-serif';
      const half = ctx.measureText(text).width / 2 + 7;
      if (p.x < half || p.x > W - half) continue;
      const y = p.y + (type === 2 ? -7 : 4);
      if (used.some(([x0, y0, radius]) => Math.abs(x0 - p.x) < half + radius && Math.abs(y - y0) < 23)) continue;
      used.push([p.x, y, half]);
      ctx.fillStyle = ['#f7edd6', '#a9e6f7', '#f5fafc'][type];
      ctx.strokeText(text, p.x, y);
      ctx.fillText(text, p.x, y);
      if (type === 2) {
        ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 2 * Math.PI); ctx.stroke(); ctx.fill();
      }
    }
    ctx.restore();
  }

  function updateScaleBar() {
    // 等距圆柱投影的东西向比例随纬度变化，按当前视图中心估算。
    const lat = (LAT0 - view.cy * CELL) * Math.PI / 180;
    const km = (100 * 111.2 * CELL * Math.cos(lat) / view.scale).toPrecision(2);
    const label = (region ? T('区域 1′ · 统计为全球 10′', 'Region 1′ · Global stats 10′') : T('全球 10′', 'World 10′')) +
      T(' · 中心横向 100 px ≈ ', ' · 100 px at center ≈ ') + Number(km) + ' km' +
      T(' · 拖动平移 / 滚轮缩放', ' · drag to pan / scroll to zoom');
    if ($('scale-bar').textContent !== label) $('scale-bar').textContent = label;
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
    const s = Math.abs(l) < 0.05 ? '±0.0' : (l > 0 ? '+' : '−') + Math.abs(l).toFixed(Math.abs(l) < 10 || !Number.isInteger(l) ? 1 : 0);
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
    // 整数高程 > 水位，+0.5 m 仍包含海拔 1 m 的格点。
    const idx = Math.floor(v) - meta.cumAboveLo + 1;
    return meta.cumAboveMkm2[idx];
  }

  function updateReadout() {
    const sign = level < -0.05 ? '−' : level > 0.05 ? '+' : '±';
    $('levelSign').textContent = sign;
    $('levelVal').textContent = Math.abs(level).toFixed(Math.abs(level) < 10 || !Number.isInteger(level) ? 1 : 0);
    const chip = $('stateChip');
    chip.className = 'state-chip';
    const now = cumAbove(0);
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
      const d = Math.abs(level).toFixed(Math.abs(level) < 10 || !Number.isInteger(level) ? 1 : 0);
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
    $('dockLevel').textContent = fmtLevel(level, true);
    $('sceneTitle').textContent = near ? L(near, 'name', 'enName') : chip.textContent;
    $('sceneEra').textContent = $('eraText').textContent;
    $('dockRange').value = level;
    for (const b of $('quick').querySelectorAll('button')) b.classList.toggle('active', Number(b.value) === level);
    $('statLand').textContent = land.toFixed(2);
    $('statDelta').textContent = (delta >= 0 ? '+' : '−') + Math.abs(delta).toFixed(2);
    $('statShelf').textContent = Math.max(0, delta).toFixed(2);
    $('statFlood').textContent = Math.max(0, -delta).toFixed(2);
    drawHypso();
    updateLandmarks();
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

  // 输入、镜头和播放共用一个帧回调。每帧只提交最后一次水位和视角。
  let frame = null, settleTimer = null, drawnLevel = null;
  let mapDirty = false, profileDirty = false;
  function requestDraw(profile = false) {
    mapDirty = true;
    profileDirty ||= profile;
    if (frame === null) frame = requestAnimationFrame(renderFrame);
  }

  function renderFrame(now) {
    const initial = !$('loading').classList.contains('done');
    if (anim) anim(now);
    if (camAnim) camAnim(now);
    frame = null;
    if (level !== drawnLevel) {
      renderRaster(level);
      updateReadout();
      drawnLevel = level;
      profileDirty = mapDirty = true;
    }
    if (mapDirty) {
      // 连续操作用双线性采样，停下后按原画质重绘。等值线始终用完整网格。
      clearTimeout(settleTimer);
      draw(!initial);
      if (!initial) settleTimer = setTimeout(() => {
        if (!mapDirty) draw();
      }, 140);
      mapDirty = false;
    }
    if (profileOn && profileDirty) drawProfile();
    profileDirty = false;
    if (initial) {
      $('loading').classList.add('done');
      setTimeout(() => { $('loading').hidden = true; }, 450);
    }
    if (anim || camAnim) frame = requestAnimationFrame(renderFrame);
  }

  function setLevel(v) {
    const next = clamp(Math.round(v * 10) / 10, MIN_LEVEL, MAX_LEVEL);
    if (next === level) return;
    level = next;
    requestDraw();
  }
  function animateLevel(target, duration = 850) {
    const from = level, t0 = performance.now();
    anim = (now) => {
      const t = clamp((now - t0) / duration, 0, 1);
      setLevel(lerp(from, target, 1 - Math.pow(1 - t, 3)));
      if (t === 1) anim = null;
    };
    requestDraw();
  }
  function stopPlay() {
    endTour();
    anim = null;
    if (!playing) return;
    playing = false;
    $('dockPlay').textContent = $('playIcon').textContent = '▶';
    $('dockPlay').setAttribute('aria-label', T('播放升降过程', 'Play'));
    $('btnPlay').querySelector('span').textContent = T('播放升降过程', 'Play Rise & Fall');
  }

  /* ── 地标档案 ────────────────────────────────────── */
  function landmarkOn(lm) {
    return lm.elev < 0 ? level <= lm.elev : level >= lm.elev;
  }

  function lmStatus(lm) {
    const diff = lm.elev - level; // >0：水位在 landmarks 之下
    const need = Math.abs(diff);
    const needTxt = `${need.toFixed(need < 10 ? 1 : 0)} m`;
    if (lm.elev < 0) {
      return landmarkOn(lm)
        ? { on: true, cls: 'on', text: T('已露出', 'Exposed'), detail: T('此时已成陆', 'Now dry land') }
        : { on: false, cls: 'off', text: T(`需降 ${needTxt}`, `Drop ${needTxt}`), detail: T('仍在水下', 'Still underwater') };
    }
    return landmarkOn(lm)
      ? { on: true, cls: 'wet', text: T('已淹没', 'Flooded'), detail: T('此时已入海', 'Now submerged') }
      : { on: false, cls: 'off', text: T(`需升 ${needTxt}`, `Rise ${needTxt}`), detail: T('仍在陆上', 'Still on land') };
  }

  const landmarkRows = new Map();
  function updateLandmarks() {
    const list = $('landmarkList');
    const items = meta.landmarks.filter((lm) => filter === 'all' || lm.kind === filter);
    const status = new Map(items.map(lm => [lm, lmStatus(lm)]));
    items.sort((a, b) => Number(status.get(b).on) - Number(status.get(a).on));
    items.forEach((lm, index) => {
      const st = status.get(lm);
      let row = landmarkRows.get(lm);
      if (!row) {
        row = document.createElement('button');
        row.type = 'button';
        row.dataset.id = lm.id;
        row.className = `lm-item ${lm.kind}`;
        row.innerHTML = `<i class="p"></i>
          <span class="info"><span class="nm">${L(lm, 'name', 'en')}</span><span class="sub"></span></span>
          <span class="badge"></span>`;
        landmarkRows.set(lm, row);
      }
      const badge = row.lastElementChild;
      if (badge.className !== 'badge ' + st.cls) {
        badge.className = 'badge ' + st.cls;
        row.querySelector('.sub').textContent = `${T('临界水位', 'Threshold')} ${fmtLevel(lm.elev, true)} · ${st.detail}`;
      }
      if (badge.textContent !== st.text) badge.textContent = st.text;
      row.classList.toggle('active', lm === activeLandmark);
      if (list.children[index] !== row) list.insertBefore(row, list.children[index] || null);
    });
    while (list.children.length > items.length) list.lastElementChild.remove();
    if (activeLandmark) renderStory(activeLandmark);
  }

  let storyId = '';
  function renderStory(lm) {
    const box = $('story'), st = lmStatus(lm);
    if (storyId === lm.id) {
      const badge = box.querySelector('.meta span:last-child');
      if (badge.textContent !== st.text) badge.textContent = st.text;
      return;
    }
    storyId = lm.id;
    box.hidden = false;
    box.innerHTML = `<h3>${L(lm, 'name', 'en')}</h3>
      <div class="en">${lm.en}</div>
      <div class="meta"><span>${L(lm, 'era', 'enEra')}</span><span>${T('临界', 'Threshold')} ${fmtLevel(lm.elev, true)}</span><span>${st.text}</span></div>
      <p>${L(lm, 'desc', 'enDesc')}</p>`;
  }

  function selectLandmark(id, fly = true) {
    const lm = meta.landmarks.find((x) => x.id === id);
    if (!lm) return;
    endTour();
    if (region && (colOf(lm.lon) < 0 || colOf(lm.lon) >= NC || limitLat(lm.lat) !== lm.lat)) changeRegion('');
    showPanel('rightPanel');
    activeLandmark = lm;
    switchTab('landmarks');
    $('rightScroll').scrollTop = 0;
    updateLandmarks();
    requestDraw();
    if (fly) {
      const targetScale = clamp(view.fit * 4.2, view.fit, view.fit * 10);
      animateCamera(colOf(lm.lon), (LAT0 - lm.lat) / CELL, targetScale);
    }
  }

  function animateCamera(cx, cy, scale, duration = 800) {
    const from = { cx: view.cx, cy: view.cy, scale: view.scale }, t0 = performance.now();
    camAnim = (now) => {
      const t = clamp((now - t0) / duration, 0, 1), e = 1 - Math.pow(1 - t, 3);
      view.cx = lerp(from.cx, cx, e);
      view.cy = lerp(from.cy, cy, e);
      view.scale = lerp(from.scale, scale, e);
      mapDirty = true;
      if (t === 1) camAnim = null;
    };
    requestDraw();
  }

  const pins = new Map();
  function positionPins(tx, ty, W, H) {
    const layer = $('landmark-layer');
    layer.hidden = !labels || (swipe && compact.matches) || (!region && view.scale < view.fit * 1.55);
    if (layer.hidden) return [];
    const used = [];
    const priority = (lm) => lm === activeLandmark ? 2 : Number(landmarkOn(lm));
    const ordered = [...meta.landmarks].sort((a, b) => priority(b) - priority(a));
    for (const lm of ordered) {
      let el = pins.get(lm);
      let { x, y } = lonlatToScreen(lm.lon, lm.lat, tx, ty);
      const world = NC * view.scale;
      if (!region) x += Math.round((W / 2 - x) / world) * world;
      if ((region && (colOf(lm.lon) < 0 || colOf(lm.lon) >= NC || limitLat(lm.lat) !== lm.lat)) ||
          x < 8 || x > W - 8 || y < (compact.matches ? 15 : 72) || y > H - (compact.matches ? 15 : 84) ||
          used.some(p => Math.abs(p[0] - x) < 86 && Math.abs(p[1] - y) < 22)) {
        if (el) el.hidden = true;
        continue;
      }
      used.push([x, y, IS_EN ? 112 : 70]);
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = `lm-pin ${lm.kind}`;
        el.innerHTML = `<i class="pip"></i><span>${L(lm, 'name', 'en')}</span><span class="thr">${fmtLevel(lm.elev, true)}</span>`;
        el.title = `${L(lm, 'name', 'en')} · ${T('临界水位', 'Threshold')} ${fmtLevel(lm.elev, true)}`;
        el.addEventListener('click', (e) => { e.stopPropagation(); selectLandmark(lm.id, false); });
        pins.set(lm, el);
        layer.appendChild(el);
      }
      el.hidden = false;
      el.classList.toggle('dormant', !landmarkOn(lm));
      el.classList.toggle('active', lm === activeLandmark);
      el.style.left = `${x}px`; el.style.top = `${y}px`;
    }
    return used;
  }

  function positionProbeMark(tx = null, ty = null) {
    const layer = $('probe-layer');
    if (!probe) return;
    if (tx === null) {
      tx = cv.clientWidth / 2 - view.cx * view.scale;
      ty = cv.clientHeight / 2 - view.cy * view.scale;
    }
    const p = lonlatToScreen(probe.lon, probe.lat, tx, ty);
    const world = NC * view.scale;
    if (!region) p.x += Math.round((cv.clientWidth / 2 - p.x) / world) * world;
    const el = layer.firstElementChild || layer.appendChild(document.createElement('div'));
    el.className = 'probe-mark';
    el.style.left = `${p.x}px`; el.style.top = `${p.y}px`;
  }

  function renderProbeCard() {
    if (!probe) return;
    $('probeEmpty').hidden = true;
    $('probeCard').hidden = false;
    const { elev: v, bound } = probe;
    const sea = v <= level;
    const rel = Math.abs(v - level).toFixed(1);
    const state = (sea ? T('水下 ', 'Below water ') : T('陆上 ', 'Above water ')) + (bound ? '≥ ' : '') + rel + ' m';
    const color = sea ? 'var(--cyan)' : 'var(--warm)';
    if ($('probeState')) {
      $('probeState').textContent = state;
      $('probeState').style.color = color;
      return;
    }
    const lonTxt = `${Math.abs(probe.lon).toFixed(2)}°${probe.lon >= 0 ? 'E' : 'W'}`;
    const latTxt = `${Math.abs(probe.lat).toFixed(2)}°${probe.lat >= 0 ? 'N' : 'S'}`;
    const crit = v <= MIN_LEVEL ? T('全程在水下', 'Always submerged') :
      v > MAX_LEVEL ? T('全程在陆上', 'Always dry') : T('水位低于 ', 'Dry below ') + fmtLevel(v, true) + T(' 时成陆', '');
    const info = region ? T('1 弧分区域格网，赤道约 1.85 km。', '1′ regional grid, ~1.85 km at the equator.') :
      T('10 弧分全球格网，赤道约 18.5 km。', '10′ global grid, ~18.5 km at the equator.');
    $('probeCard').innerHTML = `<h3>${T('点位探测结果', 'Point Probe Result')}</h3>
      <div class="probe-grid">
        <div><small>${T('坐标', 'Coordinates')}</small><b>${lonTxt} · ${latTxt}</b></div>
        <div><small>${T('格网高程', 'Grid elevation')}</small><b>${bound || ''}${fmtLevel(v, true)}</b></div>
        <div><small>${T('当前状态', 'Current state')}</small><b id="probeState" style="color:${color}">${state}</b></div>
        <div><small>${T('临界水位', 'Threshold level')}</small><b>${crit}</b></div>
      </div>
      <p class="probe-note">NOAA ETOPO1 · ${info} ${bound ? T('当前显示底图截断值。', 'Display limits shown.') : T('仅供科普，非实测点高程。', 'Grid sample, not a site survey.')}</p>`;
  }

  async function probeAt(sx, sy) {
    const tx = cv.clientWidth / 2 - view.cx * view.scale;
    const ty = cv.clientHeight / 2 - view.cy * view.scale;
    let gx = (sx - tx) / view.scale;
    if (!region) gx = ((gx % NC) + NC) % NC;
    const gy = (sy - ty) / view.scale;
    if (gy < 0 || gy >= NR || gx < 0 || gx >= NC) return;
    const c = clamp(Math.round(gx), 0, NC - 1), r = clamp(Math.round(gy), 0, NR - 1);
    const lon = wrapLon(LON0 + c * CELL), lat = LAT0 - r * CELL;
    const v = elev[r * NC + c];
    const bound = region ? '' : v === -1200 ? '≤ ' : v === 3000 ? '≥ ' : '';
    const point = { lon, lat, elev: v, bound };
    probe = point;
    $('probeCard').replaceChildren();
    switchTab('probe');
    showPanel('rightPanel');
    $('rightScroll').scrollTop = 0;
    renderProbeCard();
    positionProbeMark();
    if (bound) {
      try {
        const strip = Math.floor(r / 100);
        const raw = await loadGrid('probe-' + strip, NC * Math.min(100, NR - strip * 100));
        if (probe !== point) return;
        point.elev = raw[(r % 100) * NC + c];
        point.bound = '';
        $('probeCard').replaceChildren();
        renderProbeCard();
      } catch {
        if (probe === point) toast(T('原始高程未加载，显示范围界限', 'Raw data unavailable. Showing bounds.'));
      }
    }
  }

  /* ── 纬度剖面 ────────────────────────────────────── */
  function drawProfile() {
    const c = $('profileCanvas'), W = c.clientWidth, H = c.clientHeight;
    if (W < 10) return;
    if (c.width !== Math.round(W * dpr)) c.width = Math.round(W * dpr);
    if (c.height !== Math.round(H * dpr)) c.height = Math.round(H * dpr);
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
    const steps = Math.max(2, Math.floor(W / 58));
    for (let j = 1; j < steps; j++) {
      const x = j / steps * W;
      const lon = wrapLon(LON0 + (NC - 1) * CELL * j / steps);
      g.fillRect(x, 0, 1, 4);
      g.fillText(Math.abs(lon).toFixed(region ? 1 : 0) + '°' + (lon >= 0 ? 'E' : 'W'), x + 3, 11);
    }
    $('profileLatText').textContent = `${Math.abs(profileLat).toFixed(1)}°${profileLat >= 0 ? 'N' : 'S'}`;
  }

  function toggleProfile(force) {
    const open = force === undefined ? !profileOn : force;
    if (open) { endTour(); if (compact.matches) showPanel(null); }
    profileOn = open;
    $('profileStrip').hidden = !profileOn;
    $('btnProfile').setAttribute('aria-pressed', String(profileOn));
    requestDraw(true);
  }

  /* ── 交互绑定 ────────────────────────────────────── */
  function bindGauge() {
    const axis = $('dialAxis');
    let dragBox = null;
    const apply = (ev) => {
      const y = clamp((ev.clientY - dragBox.top) / dragBox.height, 0, 1);
      stopPlay(); activeAnimStop();
      setLevel(yToLevel(y));
    };
    axis.addEventListener('pointerdown', (e) => {
      dragBox = axis.getBoundingClientRect();
      axis.setPointerCapture(e.pointerId); apply(e);
    });
    axis.addEventListener('pointermove', (e) => { if (dragBox) apply(e); });
    axis.addEventListener('pointerup', () => { dragBox = null; });
    axis.addEventListener('pointercancel', () => { dragBox = null; });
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
      endTour();
      playing = true;
      $('dockPlay').textContent = $('playIcon').textContent = '❚❚';
      $('dockPlay').setAttribute('aria-label', T('暂停播放', 'Pause'));
      $('btnPlay').querySelector('span').textContent = T('暂停播放', 'Pause');
      // 从底部（−120 m）开始，沿刻度盘位置匀速上升，再回落，循环
      if (level > 60) setLevel(-120);
      // 按连续刻度位置累计进度。若从已取整的水位反推位置，播放会卡在 0 米附近。
      let y = levelToY(level), dir = 1, last = performance.now();
      anim = (now) => {
        const dt = clamp(now - last, 0, 80); last = now;
        y = clamp(y - dir * dt / 15000, 0, 1);
        if (y === 0) dir = -1;
        if (y === 1) dir = 1;
        setLevel(yToLevel(y));
      };
      requestDraw();
    });
  }
  const activeAnimStop = () => { camAnim = null; };

  function bindMap() {
    const pointers = new Map();
    function pinch() {
      const [a, b] = pointers.values();
      const x = (a.clientX + b.clientX - cv.clientWidth) / 2 - cv.getBoundingClientRect().left;
      const y = (a.clientY + b.clientY - cv.clientHeight) / 2 - cv.getBoundingClientRect().top;
      const distance = Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY));
      return { x, y, distance };
    }
    cv.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || pointers.size >= 2) return;
      endTour();
      pointers.set(e.pointerId, e);
      if (pointers.size === 2) {
        const { x, y, distance } = pinch();
        drag = { mode: 'pinch', distance, scale: view.scale, gx: view.cx + x / view.scale, gy: view.cy + y / view.scale };
        cv.setPointerCapture(e.pointerId);
        return;
      }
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
      if (!drag || !pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, e);
      if (drag.mode === 'pinch') {
        const { x, y, distance } = pinch();
        view.scale = clamp(drag.scale * distance / drag.distance, view.fit * 0.8, view.fit * 14);
        view.cx = drag.gx - x / view.scale; view.cy = drag.gy - y / view.scale;
        requestDraw();
        return;
      }
      const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (drag.mode === 'profile') {
        const ty = cv.clientHeight / 2 - view.cy * view.scale;
        const gy = (e.clientY - cv.getBoundingClientRect().top - ty) / view.scale;
        profileLat = limitLat(LAT0 - gy * CELL);
        requestDraw(true);
        return;
      }
      if (Math.abs(dx) + Math.abs(dy) > 4) { drag.moved = true; cv.classList.add('dragging'); }
      view.cx = drag.cx0 - dx / view.scale;
      view.cy = clamp(drag.cy0 - dy / view.scale, -60, NR + 60);
      requestDraw();
    });
    function release(e) {
      if (!pointers.delete(e.pointerId) || !drag) return;
      if (pointers.size) {
        const [p] = pointers.values();
        drag = { mode: 'pan', x0: p.clientX, y0: p.clientY, cx0: view.cx, cy0: view.cy, moved: true };
        return;
      }
      const tap = e.type === 'pointerup' && drag.mode === 'pan' && !drag.moved;
      drag = null;
      cv.classList.remove('dragging');
      if (tap) {
        const box = cv.getBoundingClientRect();
        probeAt(e.clientX - box.left, e.clientY - box.top);
      }
    }
    cv.addEventListener('pointerup', release);
    cv.addEventListener('pointercancel', release);
    cv.addEventListener('lostpointercapture', release);
    cv.addEventListener('wheel', (e) => {
      e.preventDefault();
      endTour(); activeAnimStop();
      const rect = cv.getBoundingClientRect();
      const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
      const gx = view.cx + (sx - cv.clientWidth / 2) / view.scale;
      const gy = view.cy + (sy - cv.clientHeight / 2) / view.scale;
      const k = Math.exp(-e.deltaY * 0.0015);
      view.scale = clamp(view.scale * k, view.fit * 0.8, view.fit * 14);
      view.cx = gx - (sx - cv.clientWidth / 2) / view.scale;
      view.cy = gy - (sy - cv.clientHeight / 2) / view.scale;
      requestDraw();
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

  function panelState(id, open) {
    const right = id === 'rightPanel';
    $(id).classList.toggle('collapsed', !open);
    $(id).inert = !open;
    $(right ? 'btnOpenRight' : 'btnOpen').hidden = open;
    $(right ? 'dockPlaces' : 'dockGauge').setAttribute('aria-expanded', String(open));
    requestDraw();
  }

  function showPanel(id) {
    if (compact.matches) {
      if (profileOn) toggleProfile(false);
      endTour();
      panelState('panel', id === 'panel');
      panelState('rightPanel', id === 'rightPanel');
    } else if (id) panelState(id, true);
  }

  function layoutPanels() {
    panelState('panel', !compact.matches);
    panelState('rightPanel', !compact.matches);
    $('btnCollapse').textContent = compact.matches ? '⌄' : '‹';
    $('btnCollapseRight').textContent = compact.matches ? '⌄' : '›';
  }

  const chapters = [
    [-120, -168, 65, 5, '白令陆桥', 'Beringia', '把目光放在亚洲与美洲之间。冰期的浅海变成了陆地，今天隔海相望的两岸曾经相连。', 'At the ice-age low stand, the shallow sea between Asia and America was dry land.'],
    [-60, 121, 33, 5, '黄海与渤海', 'Yellow & Bohai Seas', '沿着金色陆架向东看。海面仍比现代低 60 米，今天的海岸虚线深入当时的陆地。', 'At 60 m below today, the dashed modern coast lies inland from the exposed shelf.'],
    [-40, 108, 0, 5, '巽他陆架', 'Sunda Shelf', '海水从低洼处进入陆架。观察马来半岛与周围岛屿之间，哪一段最先断开？', 'Water spreads across low ground. Which link to the Malay Peninsula breaks first?'],
    [-28, 2.2, 53.6, 7, '北海的多格滩', 'Dogger Bank', '英国和欧洲大陆之间，金色平原正在缩小。浅滩记录了一片逐渐消失的陆地。', 'Between Britain and mainland Europe, the golden plain shrinks to shoals.'],
    [0, 119.5, 24, 7, '回到现代', 'Back to today', '海面回到了 0 米。打开台湾海峡高清区，再把水位拉低，看看哪一段海底最先露出。', 'Back at 0 m. Open the Taiwan Strait detail and lower the level to reveal the shallowest areas.'],
  ];
  let chapter = -1, tourTimer = null;
  function endTour() {
    if (chapter < 0) return;
    clearTimeout(tourTimer);
    tourTimer = null; chapter = -1;
    anim = camAnim = null;
    $('tour').hidden = true;
    $('btnTour').setAttribute('aria-pressed', 'false');
  }
  function runChapter(index, auto = true) {
    clearTimeout(tourTimer);
    tourTimer = null;
    chapter = index;
    const [water, lon, lat, zoom, zh, en, desc, english] = chapters[index];
    $('tour').hidden = false;
    $('btnTour').setAttribute('aria-pressed', 'true');
    $('tourTitle').textContent = (index + 1) + '/' + chapters.length + ' · ' + T(zh, en) + ' ' + fmtLevel(water, true);
    $('tourText').textContent = T(desc, english);
    $('tourPrev').disabled = index === 0;
    $('tourNext').disabled = index === chapters.length - 1;
    $('tourPause').textContent = auto ? T('暂停', 'Pause') : T('继续', 'Resume');
    animateLevel(water, 1400);
    animateCamera(colOf(lon), (LAT0 - lat) / CELL, view.fit * zoom, 1400);
    if (auto) tourTimer = setTimeout(() => {
      if (index + 1 < chapters.length) runChapter(index + 1);
      else endTour();
    }, 7000);
  }

  function viewLink() {
    const url = new URL((IS_EN ? '/en' : '') + '/maps/sea-level-dial/full', location.origin);
    const q = new URLSearchParams({
      level: level.toFixed(1), lon: wrapLon(LON0 + view.cx * CELL).toFixed(5),
      lat: (LAT0 - view.cy * CELL).toFixed(5), zoom: (view.scale / view.fit).toFixed(4),
    });
    if (region) q.set('region', region.id);
    if (compareLevel !== null) q.set('compare', String(compareLevel));
    if (swipe) q.set('split', splitRatio.toFixed(3));
    if (profileOn) { q.set('profile', '1'); q.set('profileLat', profileLat.toFixed(4)); }
    if (!labels) q.set('labels', '0');
    url.hash = q.toString();
    return url.href;
  }

  async function restoreView() {
    // 全屏页与内嵌地图同源。优先读取直接打开地图时的参数。
    let hash = location.hash;
    if (!hash && window.parent !== window) {
      try { hash = window.parent.location.hash; } catch { /* 跨域嵌入只读取自身参数 */ }
    }
    const q = new URLSearchParams(hash.slice(1));
    const number = (key, fallback) => q.has(key) && Number.isFinite(Number(q.get(key))) ? Number(q.get(key)) : fallback;
    const restored = await changeRegion(q.get('region') || '');
    if (!restored) {
      if (!$('region').hasAttribute('aria-busy')) setLevel(number('level', 0));
      return;
    }
    fitView();
    setLevel(number('level', 0));
    view.scale = view.fit * clamp(number('zoom', 1), 0.8, 14);
    if (q.has('lon') && q.has('lat')) {
      view.cx = colOf(wrapLon(number('lon', 0)));
      view.cy = (LAT0 - limitLat(number('lat', 0))) / CELL;
    }
    profileLat = limitLat(number('profileLat', number('lat', profileLat)));
    toggleProfile(q.get('profile') === '1');
    const ref = number('compare', null);
    setCompare(ref === null ? null : clamp(ref, MIN_LEVEL, MAX_LEVEL));
    splitRatio = clamp(number('split', 0.5), 0.05, 0.95);
    setSwipe(q.has('split'));
    labels = q.get('labels') !== '0';
    $('btnLabels').setAttribute('aria-pressed', String(labels));
    requestDraw(true);
  }

  function bindTools() {
    const name = (id, zh, en) => { $(id).textContent = T(zh, en); };
    for (const [id, zh, en] of [
      ['btnShare','分享当前视角','Share view'], ['btnSwipe','卷帘对比','Swipe comparison'],
      ['btnCompare','锁定对照','Lock comparison'], ['btnInfo','方法与数据','Method and data'],
      ['btnProfile','纬度剖面','Latitude profile'], ['btnFit','回到初始视角','Reset view'],
    ]) {
      $(id).title = T(zh, en);
      $(id).setAttribute('aria-label', T(zh, en));
    }
    if (IS_EN) {
      $('dockGauge').textContent = 'Water level';
      $('dockPlaces').textContent = 'Places';
      $('shareDialog').querySelector('label').textContent = 'Share view';
      $('region').setAttribute('aria-label', 'Detail region');
      $('tourClose').setAttribute('aria-label', 'End tour');
      $('tourPrev').setAttribute('aria-label', 'Previous stop');
      $('tourNext').setAttribute('aria-label', 'Next stop');
      $('divider').setAttribute('aria-label', 'Swipe position');
      $('dockPlay').setAttribute('aria-label', 'Play');
      $('dockRange').setAttribute('aria-label', 'Water level');
    }
    name('btnLabels', '地名', 'Labels');
    name('btnFit', '复位', 'Reset');
    name('btnTour', '冰期导览', 'Ice age tour');
    $('btnSwipe').querySelector('span').textContent = T('卷帘对比', 'Swipe');
    $('btnShare').querySelector('span').textContent = T('分享', 'Share');
    $('region').options[0].text = T('全球 · 10′', 'World · 10′');
    $('landmarkNote').textContent = T('地标卡片使用典型参考高程。点位探测显示所选网格的高程，全球版与高清区域的读数会因分辨率不同而有差异。地名按现代位置标注。', 'Landmark cards use representative elevations. Probes read the selected grid, so global and regional values can differ. Labels show modern locations.');
    $('gridNote').textContent = T('五个高清区域使用 NOAA ETOPO1 冰面版 1 弧分格网（赤道约 1.85 km）。全球底图将高程限制在 −1200 至 +3000 米，点选边界值时按需补读原始高程。面积统计始终按全球 10 弧分整数米网格计算，高于当前水位才算陆地。卷帘左侧显示锁定值，未锁定时使用 0 米。右侧及统计显示当前水位。',
      'Five regions use NOAA ETOPO1 Ice Surface at 1′ (~1.85 km at the equator). The global display is clipped to −1200…+3000 m. Probes fetch original elevations at these limits. Area uses global 10′ integer cells strictly above water. Swipe shows the locked level (default 0 m) on the left and current water on the right.');
    for (const area of regions) $('region').add(new Option(T(area.zh, area.en) + ' · 1′', area.id));
    $('region').onchange = () => {
      stopPlay();
      showPanel(null);
      changeRegion($('region').value);
    };
    $('btnFit').onclick = () => { endTour(); activeAnimStop(); fitView(); requestDraw(); };
    $('btnLabels').onclick = () => {
      labels = !labels;
      $('btnLabels').setAttribute('aria-pressed', String(labels)); requestDraw();
    };
    $('btnShare').onclick = async () => {
      const link = viewLink();
      try {
        await navigator.clipboard.writeText(link);
        toast(T('已复制当前视角链接', 'View link copied'));
      } catch {
        $('shareUrl').value = link;
        $('shareDialog').showModal();
        $('shareUrl').select();
      }
    };
    $('btnCompare').onclick = () => {
      setCompare(compareLevel === null ? level : null);
      toast(compareLevel === null ? T('已清除对照水位', 'Comparison cleared') :
        T('已锁定对照 ', 'Locked ') + fmtLevel(level, true));
    };
    $('btnSwipe').onclick = () => {
      endTour();
      setSwipe(!swipe);
      if (swipe && (compareLevel ?? 0) === level) toast(T('拖动水位，右侧显示变化', 'Adjust water to change the right side'));
    };
    const divider = $('divider');
    function move(e) {
      const { left, width } = splitBounds();
      splitRatio = clamp((e.clientX - cv.getBoundingClientRect().left - left) / width, 0.05, 0.95);
      requestDraw();
    }
    divider.onpointerdown = e => { divider.setPointerCapture(e.pointerId); move(e); };
    divider.onpointermove = e => { if (divider.hasPointerCapture(e.pointerId)) move(e); };
    divider.onkeydown = e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      splitRatio = clamp(splitRatio + (e.key === 'ArrowLeft' ? -0.05 : 0.05), 0.05, 0.95);
      requestDraw();
    };
    $('btnTour').onclick = async () => {
      if (chapter >= 0) { endTour(); return; }
      stopPlay();
      showPanel(null);
      toggleProfile(false);
      setSwipe(false);
      if (await changeRegion('')) runChapter(0);
    };
    $('tourClose').onclick = endTour;
    $('tourPrev').onclick = () => runChapter(chapter - 1, !!tourTimer);
    $('tourNext').onclick = () => runChapter(chapter + 1, !!tourTimer);
    $('tourPause').onclick = () => {
      if (tourTimer) {
        clearTimeout(tourTimer); tourTimer = anim = camAnim = null;
        name('tourPause', '继续', 'Resume');
      } else runChapter(chapter);
    };
    for (const [id, open, close, dock] of [
      ['panel','btnOpen','btnCollapse','dockGauge'], ['rightPanel','btnOpenRight','btnCollapseRight','dockPlaces'],
    ]) {
      $(open).onclick = () => showPanel(id);
      $(close).onclick = () => panelState(id, false);
      $(dock).onclick = () => showPanel($(id).classList.contains('collapsed') ? id : null);
    }
    for (const [value, zh, en] of [
      [-120,'冰盛期','Ice age'], [-60,'陆桥','Bridge'], [0,'现代','Today'], [7,'格陵兰','Greenland'], [65,'全融','All ice'],
    ]) {
      const b = document.createElement('button');
      b.value = value;
      b.innerHTML = (value > 0 ? '+' : '') + value + ' m<small>' + T(zh, en) + '</small>';
      b.onclick = () => { stopPlay(); animateLevel(value); };
      $('quick').appendChild(b);
    }
    const tip = document.createElement('p');
    tip.textContent = T('双指缩放 · 点击地图读高程 · 顶部切换高清区域', 'Pinch to zoom · Tap to probe · Select a region above');
    $('quick').appendChild(tip);
    $('dockPlay').onclick = () => $('btnPlay').click();
    $('dockRange').oninput = e => { stopPlay(); activeAnimStop(); setLevel(+e.target.value); };
    compact.addEventListener('change', layoutPanels);
    layoutPanels();
  }

  function bindUI() {
    bindTools();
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
      requestDraw(true);
    });
    $('profileCanvas').addEventListener('click', (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const lon = LON0 + ((e.clientX - rect.left) / rect.width) * (NC - 1) * CELL;
      profileAtLon(lon);
    });

    $('btnInfo').addEventListener('click', () => { $('infoModal').hidden = false; });
    $('infoClose').addEventListener('click', () => { $('infoModal').hidden = true; });
    $('infoModal').addEventListener('click', (e) => { if (e.target === $('infoModal')) $('infoModal').hidden = true; });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        endTour();
        if (compact.matches) showPanel(null);
        $('infoModal').hidden = true;
        if (profileOn) toggleProfile(false);
      }
      if (e.defaultPrevented) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowUp') { e.preventDefault(); stopPlay(); setLevel(level + (e.shiftKey ? 5 : 0.5)); }
      if (e.key === 'ArrowDown') { e.preventDefault(); stopPlay(); setLevel(level - (e.shiftKey ? 5 : 0.5)); }
    });
    new ResizeObserver(resize).observe(cv);
    window.addEventListener('resize', resize);
  }

  function profileAtLon(lon) {
    const target = (lon - LON0) / CELL;
    let delta = target - view.cx;
    if (!region) delta = ((delta + NC / 2) % NC + NC) % NC - NC / 2;
    animateCamera(view.cx + delta, (LAT0 - profileLat) / CELL, Math.max(view.scale, view.fit * 2.4));
  }

  /* ── 启动 ────────────────────────────────────────── */
  async function init() {
    cv = $('map');
    ctx = cv.getContext('2d');
    off = document.createElement('canvas');
    octx = off.getContext('2d');
    try {
      if (!window.DecompressionStream) throw new Error(T('当前浏览器不支持解压', 'Decompression not supported'));
      [meta, worldGrid, regions] = await Promise.all([
        fetch('data/meta.json').then(r => r.json()), loadGrid('elev', N),
        fetch('data/regions.json').then(r => r.json()).catch(() => []),
      ]);
      buildGauge();
      buildStops();
      bindGauge(); bindMap(); bindUI();
      resize();
      installGrid(null, worldGrid);
      await restoreView();
      const reload = () => { stopPlay(); activeAnimStop(); restoreView(); };
      window.addEventListener('hashchange', reload);
      try {
        if (window.parent !== window) {
          window.parent.addEventListener('hashchange', reload);
          window.addEventListener('pagehide', () => window.parent.removeEventListener('hashchange', reload), { once: true });
        }
      } catch { /* Cross-origin embedding */ }
    } catch (err) {
      console.error(err);
      $('loading').innerHTML = `<div style="text-align:center;max-width:420px;padding:20px;line-height:1.8">
        <b>${T('高程网格加载失败', 'Elevation grid failed to load')}</b><p style="color:#8ea9bc;font-size:12px">${err.message}</p></div>`;
    }
  }
  init();
})();
