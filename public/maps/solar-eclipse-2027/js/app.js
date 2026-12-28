/* 2027 年 8 月 2 日日全食互动地图 · 应用逻辑
   数据（scripts/build_solar_eclipse.py 由 NASA GSFC 贝塞尔要素生成，位于 data/）：
     event.json       事件元数据、贝塞尔要素、时间线、NASA 路径表核对结果
     path.geojson     全食带 / 中心线 / 南北极限 / 10 分钟等时线
     penumbra.geojson 偏食可见区（半影覆盖的包络面）
     countries.json   可见全食 / 仅见偏食的国家和地区
     highlights.json  56 个人工挑选并经求解器核验的重点观测城市
     cities.json      GeoNames cities15000 城市检索库（按需加载）
     tzgrid.json      时区网格（按需加载，用于任意地图选点的当地时区）
   内核：_shared/eclipse/eclipse-core.js（与 scripts/eclipse_core.py 同算法）。
   引擎：_shared/thematic（底图 / 浮层 / 标注 / 面板）。 */
(function () {
  'use strict';

  var CFG = window.ECL_CONFIG;
  var Core = window.EclipseCore;
  var fmt = Thematic.fmt, esc = Thematic.esc;
  var C = CFG.COLORS;

  var el = {};
  ['intro', 'introBody', 'searchInput', 'searchResults', 'groupChips', 'countrySelect',
   'highlightList', 'leadText', 'fDate', 'fDur', 'fWidth', 'fVis', 'fVisUnit',
   'safetyNote', 'srcText', 'detail', 'dtRole', 'dtName', 'dtSub', 'dtBadge', 'dtTimes',
   'dtMetrics', 'dtDescLb', 'dtDesc', 'dtFooter', 'dtShare', 'legend', 'btnPlay',
   'tbClock', 'tbPhase', 'timeSlider', 'tbStart', 'tbCenter', 'tbEnd', 'btnSpeed', 'btnShare',
   'panelGear', 'panel', 'panelClose', 'ckLabel', 'ckGraticule', 'ckIso', 'ckRings'
  ].forEach(function (id) { el[id] = document.getElementById(id); });

  var S = {
    lang: (window.__mapI18nLang === 'en' || window.__mapI18nLang === 'ja' || window.__mapI18nLang === 'ko')
      ? window.__mapI18nLang : 'zh',
    hant: /[?&]lang=zh-hant(?:&|$)/.test(location.search),
    event: null, ev: null, path: null,
    highlights: [], hlById: {}, hlByGid: {},
    countries: { total: [], partial: [] }, countryByCc: {},
    cities: null, citiesPromise: null, cityByGid: null,
    tzgrid: null, tzgridPromise: null,
    tStart: 0, tEnd: 1, t: 0,
    playing: false, speedIdx: 0, raf: 0, lastFrame: 0,
    sel: null,
    group: 'total', country: '',
    labelsOn: true, isoOn: true, ringsOn: true,
    lastShadow: 0, shadowTimer: 0,
    searchResults: [], searchTimer: 0, hashTimer: 0,
    regionNames: null,
    ready: false
  };

  function t() { return CFG.L[S.lang] || CFG.L.zh; }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function getJSON(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url + ' HTTP ' + r.status);
      return r.json();
    });
  }

  /* ── 文案 / 数字 / 时间格式 ─────────────────────────────── */
  function fmtDur(sec) {
    var w = t();
    var total = Math.round(Math.max(0, sec || 0));
    var m = Math.floor(total / 60), s = total % 60;
    return m + w.unitMin + (S.lang === 'en' ? ' ' : '') + pad2(s) + w.unitSec;
  }
  function fmtClock(utHour, offsetMin) {
    var sec = Math.round(utHour * 3600 + (offsetMin || 0) * 60);
    sec = ((sec % 86400) + 86400) % 86400;
    return pad2(Math.floor(sec / 3600)) + ':' + pad2(Math.floor((sec % 3600) / 60)) + ':' + pad2(sec % 60);
  }
  function fmtHM(utHour, offsetMin) {
    var sec = Math.round(utHour * 3600 + (offsetMin || 0) * 60);
    sec = ((sec % 86400) + 86400) % 86400;
    return pad2(Math.floor(sec / 3600)) + ':' + pad2(Math.floor((sec % 3600) / 60));
  }
  function coordStr(lat, lon) {
    return Math.abs(lat).toFixed(4) + '°' + (lat >= 0 ? 'N' : 'S') + ', ' +
      Math.abs(lon).toFixed(4) + '°' + (lon >= 0 ? 'E' : 'W');
  }
  function coordShort(lat, lon) {
    return Math.abs(lat).toFixed(1) + '°' + (lat >= 0 ? 'N' : 'S') + ' ' +
      Math.abs(lon).toFixed(1) + '°' + (lon >= 0 ? 'E' : 'W');
  }
  function zoneLabel(z) {
    if (!z) return t().tzUnknown;
    var off = z.offsetMin, a = Math.abs(off);
    var lab = 'UTC' + (off < 0 ? '-' : '+') + Math.floor(a / 60) + (a % 60 ? ':' + pad2(a % 60) : '');
    return z.abbr ? lab + ' (' + z.abbr + ')' : lab;
  }
  function countryName(cc) {
    if (!cc) return '';
    var c = S.countryByCc[cc];
    if (S.lang === 'zh' && c && c.nameZh) return c.nameZh;
    if (c && S.lang === 'en' && c.nameEn) return c.nameEn;
    if (S.regionNames) {
      try { var v = S.regionNames.of(cc); if (v) return v; } catch (e) { /* ignore */ }
    }
    if (c) return S.lang === 'zh' ? (c.nameZh || c.nameEn) : c.nameEn;
    return cc;
  }
  function localizedName(names) {
    if (!names) return '';
    return names[S.lang] || names.en || names.zh || '';
  }
  function hlLocalName(h) { return localizedName(h.names); }
  function cityDisplayName(row) {
    if (S.lang === 'zh') return row[7] || row[1];
    if (S.lang === 'ja') return row[8] || row[1];
    if (S.lang === 'ko') return row[9] || row[1];
    return row[1];
  }

  /* ── 文本归一化（搜索） ───────────────────────────────── */
  function stripAccents(s) {
    try { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    catch (e) { return String(s); }
  }
  function normQ(s) { return stripAccents(String(s == null ? '' : s).trim()).toLowerCase(); }
  function matchScore(s, q) {
    if (!s) return 99;
    var n = stripAccents(String(s)).toLowerCase();
    if (n === q) return 0;
    if (n.indexOf(q) === 0) return 1;
    if (n.indexOf(q) > 0) return 2;
    return 99;
  }
  function parseCoord(q) {
    var m = String(q).trim().match(/^(-?\d{1,3}(?:\.\d+)?)\s*[,，;；\s]\s*(-?\d{1,3}(?:\.\d+)?)$/);
    if (!m) return null;
    var a = parseFloat(m[1]), b = parseFloat(m[2]);
    if (!isFinite(a) || !isFinite(b)) return null;
    if (Math.abs(a) <= 90 && Math.abs(b) <= 180) return { lat: a, lon: b };
    if (Math.abs(b) <= 90 && Math.abs(a) <= 180) return { lat: b, lon: a };
    return null;
  }

  /* ── 时区网格 ─────────────────────────────────────────── */
  function decodeTz(data) {
    var bin = atob(data.cells || '');
    var n = (bin.length / 2) | 0;
    var grid = new Uint16Array(n);
    for (var i = 0; i < n; i++) grid[i] = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8);
    data.grid = grid;
    return data;
  }
  function zoneFromGrid(lon, lat) {
    var g = S.tzgrid;
    if (!g || !g.grid || !isFinite(lon) || !isFinite(lat)) return null;
    var c = Math.floor((lon - g.lon0) / g.dlon);
    var r = Math.floor((lat - g.lat0) / g.dlat);
    if (c < 0 || c >= g.cols || r < 0 || r >= g.rows) return null;
    var v = g.grid[r * g.cols + c];
    if (!v) return null;
    var z = g.zones[v - 1];
    return z ? { name: z[0], offsetMin: z[1], abbr: z[2] || '' } : null;
  }
  function ensureTzgrid() {
    if (S.tzgrid) return Promise.resolve(S.tzgrid);
    if (!S.tzgridPromise) {
      S.tzgridPromise = getJSON('data/tzgrid.json').then(decodeTz).then(function (g) {
        S.tzgrid = g; return g;
      }).catch(function (e) { S.tzgridPromise = null; throw e; });
    }
    return S.tzgridPromise;
  }
  function ensureCities() {
    if (S.cities) return Promise.resolve(S.cities);
    if (!S.citiesPromise) {
      S.citiesPromise = getJSON('data/cities.json').then(function (d) {
        S.cities = d;
        S.cityByGid = {};
        for (var i = 0; i < d.cities.length; i++) S.cityByGid[d.cities[i][0]] = d.cities[i];
        return d;
      }).catch(function (e) { S.citiesPromise = null; throw e; });
    }
    return S.citiesPromise;
  }

  /* ── 地图引擎（_shared/thematic） ─────────────────────── */
  var pak = CFG.basemaps.img.tile, pvec = CFG.basemaps.vec.tile;
  var app = Thematic.create({
    slug: 'solar-eclipse-2027',
    view: CFG.view, bounds: CFG.bounds, boundsMobile: CFG.boundsMobile,
    extent: CFG.extent, graticuleStep: CFG.graticuleStep,
    defaultBasemap: 'none', imgPaint: CFG.imgPaint,
    basemaps: {
      img: [pak, pak, pak, pak], vec: [pvec, pvec, pvec, pvec],
      imgAttr: CFG.imgAttr, vecAttr: CFG.vecAttr
    },
    province: false,
    sources: {
      world: CFG.worldUrl,
      path: { data: Thematic.EMPTY },
      pen: { data: Thematic.EMPTY },
      umbra: { data: Thematic.EMPTY },
      penring: { data: Thematic.EMPTY },
      axis: { data: Thematic.EMPTY },
      probe: { data: Thematic.EMPTY },
      hl: { data: Thematic.EMPTY }
    },
    layers: [
      { id: 'world-fill', type: 'fill', source: 'world',
        paint: { 'fill-color': '#0c1829', 'fill-opacity': 1 } },
      { id: 'world-line', type: 'line', source: 'world',
        paint: { 'line-color': '#3a5474', 'line-width': ['interpolate', ['linear'], ['zoom'], 1, 0.4, 4, 0.9], 'line-opacity': 0.8 } },
      { id: 'pen-fill', type: 'fill', source: 'pen',
        paint: { 'fill-color': C.penFill, 'fill-opacity': 0.075 } },
      { id: 'pen-line', type: 'line', source: 'pen',
        paint: { 'line-color': C.penLine, 'line-width': 1.1, 'line-opacity': 0.55 } },
      { id: 'band-fill', type: 'fill', source: 'path', filter: ['==', ['get', 'kind'], 'band'],
        paint: { 'fill-color': C.bandFill, 'fill-opacity': 0.45 } },
      { id: 'band-line', type: 'line', source: 'path', filter: ['==', ['get', 'kind'], 'band'],
        paint: { 'line-color': C.bandLine, 'line-width': 1.6, 'line-opacity': 0.85 } },
      { id: 'iso-line', type: 'line', source: 'path', filter: ['==', ['get', 'kind'], 'iso'],
        paint: { 'line-color': C.iso, 'line-width': 1.1, 'line-opacity': 0.72, 'line-dasharray': [2, 2] } },
      { id: 'limit-line', type: 'line', source: 'path',
        filter: ['any', ['==', ['get', 'kind'], 'north'], ['==', ['get', 'kind'], 'south']],
        paint: { 'line-color': C.bandLine, 'line-width': 1.2, 'line-opacity': 0.85, 'line-dasharray': [4, 2] } },
      { id: 'center-glow', type: 'line', source: 'path', filter: ['==', ['get', 'kind'], 'center'],
        paint: { 'line-color': C.center, 'line-width': 9, 'line-opacity': 0.16, 'line-blur': 4 } },
      { id: 'center-line', type: 'line', source: 'path', filter: ['==', ['get', 'kind'], 'center'],
        paint: { 'line-color': C.center, 'line-width': 2.4, 'line-opacity': 0.95 } },
      { id: 'penring-line', type: 'line', source: 'penring',
        paint: { 'line-color': C.penRing, 'line-width': 1.2, 'line-opacity': 0.5, 'line-dasharray': [3, 3] } },
      { id: 'umbra-fill', type: 'fill', source: 'umbra',
        paint: { 'fill-color': C.umbraFill, 'fill-opacity': 0.9 } },
      { id: 'umbra-line', type: 'line', source: 'umbra',
        paint: { 'line-color': C.umbraLine, 'line-width': 1.8, 'line-opacity': 0.95 } },
      { id: 'axis-pt', type: 'circle', source: 'axis',
        paint: { 'circle-radius': 4, 'circle-color': '#ffffff', 'circle-stroke-width': 1.5, 'circle-stroke-color': '#020617' } },
      { id: 'hl-dot', type: 'circle', source: 'hl',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 1, 2.6, 3, 3.6, 6, 5.2],
          'circle-color': ['match', ['get', 'group'], 'total', C.totalCity, C.partialCity],
          'circle-opacity': 0.95, 'circle-stroke-width': 1, 'circle-stroke-color': 'rgba(6,11,20,.9)'
        } },
      { id: 'probe-glow', type: 'circle', source: 'probe',
        paint: { 'circle-radius': 16, 'circle-color': C.probe, 'circle-opacity': 0.2 } },
      { id: 'probe-dot', type: 'circle', source: 'probe',
        paint: { 'circle-radius': 5, 'circle-color': C.probe, 'circle-stroke-width': 2, 'circle-stroke-color': '#ffffff' } }
    ],
    onReady: boot,
    onOverview: function () {
      clearSelection();
      app.fitAll({ animate: true });
    },
    onClose: function () { clearSelection(); }
  });
  window.__app = app;

  /* ── 静态文案（四语） ─────────────────────────────────── */
  function applyLang() {
    var w = t();
    Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (node) {
      var k = node.getAttribute('data-t');
      if (w[k] != null) node.textContent = w[k];
    });
    document.documentElement.lang = S.lang === 'zh' ? (S.hant ? 'zh-Hant' : 'zh-CN') : S.lang;
    document.title = w.pageTitle;
    el.leadText.textContent = w.lead;
    el.safetyNote.textContent = w.safetyShort;
    el.srcText.innerHTML = w.srcText;
    el.searchInput.placeholder = w.searchPh;
    el.dtDescLb.textContent = w.descLabel;
    el.dtShare.title = w.shareTitle;
    el.btnShare.title = w.shareTitle;
    el.ckLabel.checked = S.labelsOn;
    el.ckIso.checked = S.isoOn;
    el.ckRings.checked = S.ringsOn;
    el.dtShare.setAttribute('data-label', w.share);
    el.btnShare.setAttribute('data-label', w.share);
    updateSpeedUI();
  }

  /* ── 地图辅助图层（世界暗色底图） ─────────────────────── */
  function applyWorldVisibility(mode) {
    var dark = mode === 'none';
    app.setVisible('world-fill', dark);
    app.setVisible('world-line', dark);
  }

  /* ── 时间轴与影锥动画 ─────────────────────────────────── */
  function sliderFrac(tt) {
    return clamp((tt - S.tStart) / (S.tEnd - S.tStart || 1), 0, 1);
  }
  function setTime(tt, force) {
    if (!S.event) return;
    S.t = clamp(tt, S.tStart, S.tEnd);
    var p = sliderFrac(S.t);
    el.timeSlider.value = String(Math.round(p * 1000));
    el.timeSlider.style.setProperty('--p', (p * 100).toFixed(2) + '%');
    updateClock();
    updateShadow(S.t, !!force);
    if (!S.playing) scheduleHash();
  }
  function updateClock() {
    if (!S.event) return;
    var w = t(), tl = S.event.timeline;
    el.tbClock.textContent = fmtClock(S.t, 0) + ' UTC';
    if (S.t < tl.totalStart.utHour) {
      el.tbPhase.textContent = w.phaseBefore;
      return;
    }
    if (S.t > tl.totalEnd.utHour) {
      el.tbPhase.textContent = w.phaseAfter;
      return;
    }
    var tt = S.ev.tFromUt(S.t);
    var a = S.ev.axisPoint(tt);
    var suffix;
    if (!a) suffix = ' · ' + w.umbraNone;
    else {
      var alt = S.ev.sunAlt(a.lat, a.lon, tt);
      suffix = ' · ' + (alt < 3 ? w.umbraNearHorizon : w.umbraCenter + ' ' + coordShort(a.lat, a.lon));
    }
    el.tbPhase.textContent = w.phaseTotal + suffix;
  }
  function runsOf(pts) {
    var out = [], cur = [], i;
    for (i = 0; i < pts.length; i++) {
      if (pts[i].ok) cur.push([pts[i].lon, pts[i].lat]);
      else if (cur.length) { out.push(cur); cur = []; }
    }
    if (cur.length) out.push(cur);
    /* 环形首尾相接：首尾都有效但中间断开时合并成一个连续段 */
    if (out.length > 1 && pts[0].ok && pts[pts.length - 1].ok) {
      var last = out.pop();
      out[0] = last.concat(out[0]);
    }
    return out;
  }
  function ringPolyFC(pts) {
    if (!pts || !pts.length) return Thematic.EMPTY;
    var runs = runsOf(pts);
    if (!runs.length) return Thematic.EMPTY;
    var best = runs[0];
    for (var i = 1; i < runs.length; i++) if (runs[i].length > best.length) best = runs[i];
    if (best.length < 6) return Thematic.EMPTY;
    var ring = best.slice();
    ring.push(ring[0]);
    return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [ring] } };
  }
  function ringLineFC(pts) {
    if (!pts || !pts.length) return Thematic.EMPTY;
    var runs = runsOf(pts).filter(function (r) { return r.length >= 2; });
    if (!runs.length) return Thematic.EMPTY;
    if (runs.length === 1 && runs[0].length === pts.length) runs[0].push(runs[0][0]);
    return { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: runs } };
  }
  function updateShadow(ttUt, force) {
    if (!S.ev) return;
    var now = performance.now();
    if (!force && now - S.lastShadow < 30) {
      if (!S.shadowTimer) {
        S.shadowTimer = setTimeout(function () {
          S.shadowTimer = 0;
          updateShadow(S.t, true);
        }, 34);
      }
      return;
    }
    S.lastShadow = now;
    if (S.shadowTimer) { clearTimeout(S.shadowTimer); S.shadowTimer = 0; }
    var tt = S.ev.tFromUt(ttUt);
    var map = app.map;
    var umb = S.ev.shadowRing(tt, 'umbra', 72);
    map.getSource('umbra').setData(ringPolyFC(umb));
    var pen = S.ev.shadowRing(tt, 'penumbra', 140);
    map.getSource('penring').setData(ringLineFC(pen));
    var ax = S.ev.axisPoint(tt);
    map.getSource('axis').setData(ax
      ? { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [ax.lon, ax.lat] } }
      : Thematic.EMPTY);
  }

  function updateSpeedUI() {
    if (!el.btnSpeed) return;
    var sp = CFG.SPEEDS[S.speedIdx] || 1;
    el.btnSpeed.textContent = sp + '×';
    el.btnSpeed.title = t().speedTitle;
    el.btnSpeed.setAttribute('aria-label', t().speedTitle + ' ' + sp + '×');
  }
  function updatePlayUI() {
    var w = t();
    el.btnPlay.innerHTML = S.playing ? '❚❚' : '&#9654;';
    el.btnPlay.classList.toggle('is-playing', S.playing);
    el.btnPlay.title = S.playing ? w.pauseTitle : w.playTitle;
    el.btnPlay.setAttribute('aria-label', S.playing ? w.pauseTitle : w.playTitle);
  }
  function startPlay() {
    if (!S.event || S.playing) return;
    if (S.t >= S.tEnd - 1e-6) S.t = S.tStart;
    S.playing = true;
    S.lastFrame = performance.now();
    updatePlayUI();
    S.raf = requestAnimationFrame(tick);
  }
  function stopPlay() {
    if (!S.playing) return;
    S.playing = false;
    if (S.raf) cancelAnimationFrame(S.raf);
    S.raf = 0;
    updatePlayUI();
    updateShadow(S.t, true);
    updateHash();
  }
  function togglePlay() { if (S.playing) stopPlay(); else startPlay(); }
  function tick(now) {
    if (!S.playing) return;
    var dt = Math.min(0.1, Math.max(0, (now - S.lastFrame) / 1000));
    S.lastFrame = now;
    var speed = CFG.SPEEDS[S.speedIdx] || 1;
    var adv = dt * ((S.tEnd - S.tStart) / CFG.PLAY_SECONDS) * speed;
    var tt = S.t + adv;
    if (tt >= S.tEnd) {
      setTime(S.tEnd, true);
      stopPlay();
      return;
    }
    setTime(tt, false);
    S.raf = requestAnimationFrame(tick);
  }

  /* ── 标注（城市名 + 当地时间 / 等时线标签） ───────────── */
  var LABEL_ANCHORS = { Luxor: 1, Jeddah: 1, Benghazi: 1, Cairo: 1, Madrid: 1 };
  var LABEL_ANCHORS_MOBILE = { Luxor: 1, Madrid: 1 };
  function updateLabels() {
    if (!S.ready) return;
    var map = app.map, z = map.getZoom();
    var items = [];
    var selId = S.sel && S.sel.kind === 'highlight' ? S.sel.id : null;
    if (S.labelsOn) {
      S.highlights.forEach(function (h) {
        var show;
        if (selId === h.id) show = true;
        else if (z >= 5.4) show = true;
        else if (z >= 4.0) show = h.group === 'total';
        else show = !!((Thematic.isMobile() && z < 2.4 ? LABEL_ANCHORS_MOBILE : LABEL_ANCHORS)[h.names.en]);
        if (!show) return;
        items.push({
          id: h.id, lng: h.lon, lat: h.lat, kind: 'tag',
          text: hlLocalName(h) + ' ' + fmtHM(h.res.tmax, h.zone.offsetMin),
          color: h.group === 'total' ? C.totalCity : C.partialCity,
          active: selId === h.id
        });
      });
    }
    if (S.isoOn && S.path && z >= 3.2) {
      S.path.features.forEach(function (f) {
        if (!f.properties || f.properties.kind !== 'isoLabel') return;
        var c = f.geometry.coordinates;
        items.push({ id: 'iso' + f.properties.label, lng: c[0], lat: c[1], kind: 'tag',
          text: f.properties.label, color: C.iso });
      });
    }
    app.setLabels(items);
  }

  /* ── 图例 ─────────────────────────────────────────────── */
  function renderLegend() {
    var w = t();
    var html = '<span class="lg-cap">' + esc(w.legendCap) + '</span>';
    html += '<span class="lg-row"><i style="background:' + C.bandFill + ';opacity:.85"></i>' + esc(w.lgBand) + '</span>';
    html += '<span class="lg-row"><i class="lg-line" style="background:' + C.center + '"></i>' + esc(w.lgCenter) + '</span>';
    html += '<span class="lg-row lg-extra"><i class="lg-dash"></i>' + esc(w.lgLimit) + '</span>';
    html += '<span class="lg-row"><i style="background:' + C.penFill + ';opacity:.45"></i>' + esc(w.lgPen) + '</span>';
    html += '<span class="lg-row lg-extra"><i class="lg-line" style="background:' + C.iso + '"></i>' + esc(w.lgIso) + '</span>';
    html += '<span class="lg-row lg-extra"><s class="sq" style="background:' + C.umbraFill + '"></s>' + esc(w.lgUmbra) + '</span>';
    html += '<span class="lg-row"><s style="background:' + C.totalCity + '"></s>' + esc(w.lgTotalCity) + '</span>';
    html += '<span class="lg-row"><s style="background:' + C.partialCity + '"></s>' + esc(w.lgPartialCity) + '</span>';
    el.legend.innerHTML = html;
  }

  /* ── 重点城市列表 / 国家筛选 ──────────────────────────── */
  function renderCountrySelect() {
    var items = S.highlights.filter(function (h) { return h.group === S.group; });
    var set = {};
    items.forEach(function (h) { set[h.cc] = (set[h.cc] || 0) + 1; });
    var ccs = Object.keys(set).sort(function (a, b) {
      return countryName(a).localeCompare(countryName(b), S.lang === 'zh' ? 'zh-CN' : S.lang);
    });
    if (S.country && !set[S.country]) S.country = '';
    var html = '<option value="">' + esc(t().allCountries) + '</option>';
    ccs.forEach(function (cc) {
      html += '<option value="' + esc(cc) + '"' + (cc === S.country ? ' selected' : '') + '>' +
        esc(countryName(cc)) + ' (' + set[cc] + ')</option>';
    });
    el.countrySelect.innerHTML = html;
  }
  function renderHighlights() {
    var w = t();
    var items = S.highlights.filter(function (h) {
      return h.group === S.group && (!S.country || h.cc === S.country);
    });
    if (!items.length) {
      el.highlightList.innerHTML = '<div class="hl-empty">' + esc(w.hlEmpty) + '</div>';
      return;
    }
    var html = '';
    items.forEach(function (h) {
      var res = h.res;
      var time = fmtHM(res.tmax, h.zone.offsetMin);
      var sub = res.kind === 'total' ? fmtDur(res.totalitySec) : w.magShort + ' ' + res.magnitude.toFixed(2);
      var active = S.sel && S.sel.kind === 'highlight' && S.sel.id === h.id;
      html += '<button type="button" class="hl-row is-' + h.group + (active ? ' active' : '') + '" data-id="' + esc(h.id) + '">' +
        '<span class="hl-dot is-' + h.group + '"></span>' +
        '<span class="hl-nm">' + esc(hlLocalName(h)) + '<small>' + esc(countryName(h.cc)) + '</small></span>' +
        '<span class="hl-val"><b>' + esc(time) + '</b><small>' + esc(sub) + '</small></span></button>';
    });
    el.highlightList.innerHTML = html;
  }
  function markActive() {
    var id = S.sel && S.sel.kind === 'highlight' ? S.sel.id : null;
    Array.prototype.forEach.call(el.highlightList.querySelectorAll('.hl-row'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-id') === id);
    });
  }

  /* ── 搜索 ─────────────────────────────────────────────── */
  function hlSummary(h) {
    var res = h.res;
    if (res.kind === 'total') return fmtHM(res.tmax, h.zone.offsetMin) + ' · ' + fmtDur(res.totalitySec);
    if (res.kind === 'partial') return fmtHM(res.tmax, h.zone.offsetMin) + ' · ' + t().magShort + ' ' + res.magnitude.toFixed(2);
    return t().noneShort;
  }
  function renderSearchResults() {
    var list = S.searchResults;
    if (!list.length) {
      el.searchResults.innerHTML = '<div class="sr-more">' + esc(t().noResult) + '</div>';
      return;
    }
    var w = t(), html = '';
    list.forEach(function (r, idx) {
      if (r.kind === 'coord') {
        html += '<button type="button" class="sr-row" data-i="' + idx + '"><span class="sr-nm">' +
          esc(w.coordUse) + '<small>' + esc(coordStr(r.lat, r.lon)) + '</small></span>' +
          '<span class="sr-tag">' + esc(w.mapPointName) + '</span></button>';
      } else if (r.kind === 'hl') {
        var h = r.h, res = h.res;
        var cls = res.kind === 'total' ? 'k-total' : res.kind === 'partial' ? 'k-partial' : 'k-none';
        var tag = res.kind === 'total' ? w.totalShort : res.kind === 'partial' ? w.partialShort : w.noneShort;
        html += '<button type="button" class="sr-row" data-i="' + idx + '"><span class="sr-nm">' +
          esc(hlLocalName(h)) + '<small>' + esc(countryName(h.cc)) + ' · ' + esc(hlSummary(h)) + '</small></span>' +
          '<span class="sr-tag ' + cls + '">' + esc(tag) + '</span></button>';
      } else {
        var row = r.r, cc = S.cities.ccs[row[4]], zrow = S.cities.zones[row[5]];
        if (!r.res) r.res = S.ev.local(row[2], row[3]);
        var rr = r.res;
        var c2 = rr.kind === 'total' ? 'k-total' : rr.kind === 'partial' ? 'k-partial' : 'k-none';
        var tg = rr.kind === 'total' ? w.totalShort : rr.kind === 'partial' ? w.partialShort : w.noneShort;
        html += '<button type="button" class="sr-row" data-i="' + idx + '"><span class="sr-nm">' +
          esc(cityDisplayName(row)) + '<small>' + esc(countryName(cc)) + ' · ' +
          esc(coordStr(row[2], row[3])) + '</small></span>' +
          '<span class="sr-tag ' + c2 + '">' + esc(tg) + '</span></button>';
      }
    });
    el.searchResults.innerHTML = html;
  }
  function runSearch(qRaw) {
    var q = normQ(qRaw);
    if (!q) { S.searchResults = []; el.searchResults.innerHTML = ''; return; }
    var out = [];
    var coord = parseCoord(qRaw);
    if (coord) out.push({ kind: 'coord', lat: coord.lat, lon: coord.lon, score: -10, pop: 1e12 });
    S.highlights.forEach(function (h) {
      var sc = 99;
      ['zh', 'en', 'ja', 'ko'].forEach(function (k) { sc = Math.min(sc, matchScore(h.names[k], q)); });
      (h.aliases || []).forEach(function (a) { sc = Math.min(sc, matchScore(a, q)); });
      if (sc < 99) out.push({ kind: 'hl', h: h, score: sc - 0.5, pop: 1e9 });
    });
    if (S.cities) {
      var rows = S.cities.cities;
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var sc2 = Math.min(matchScore(r[1], q), matchScore(r[7], q), matchScore(r[8], q), matchScore(r[9], q));
        if (sc2 < 99) out.push({ kind: 'city', r: r, score: sc2, pop: r[6] || 0 });
      }
    }
    out.sort(function (a, b) { return (a.score - b.score) || ((b.pop || 0) - (a.pop || 0)); });
    S.searchResults = out.slice(0, 10);
    renderSearchResults();
  }
  function pickSearchResult(r) {
    if (!r) return;
    el.searchResults.innerHTML = '';
    S.searchResults = [];
    if (r.kind === 'coord') selectPoint(r.lat, r.lon);
    else if (r.kind === 'hl') {
      el.searchInput.value = hlLocalName(r.h);
      selectHighlight(r.h);
    } else {
      el.searchInput.value = cityDisplayName(r.r);
      selectCity(r.r);
    }
  }

  /* ── 选中与详情卡 ─────────────────────────────────────── */
  function setProbe(lat, lon) {
    app.map.getSource('probe').setData({
      type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [lon, lat] }
    });
  }
  function clearProbe() { app.map.getSource('probe').setData(Thematic.EMPTY); }

  function selectHighlight(h, opts) {
    S.sel = {
      kind: 'highlight', id: h.id, gid: h.gid, lat: h.lat, lon: h.lon,
      res: h.res, zone: h.zone, name: hlLocalName(h), cc: h.cc
    };
    finishSelect(opts);
  }
  function selectCity(row, opts) {
    if (!S.cities) { ensureCities().then(function () { selectCity(row, opts); }).catch(function () {}); return; }
    var z = S.cities.zones[row[5]];
    S.sel = {
      kind: 'city', gid: row[0], lat: row[2], lon: row[3],
      res: S.ev.local(row[2], row[3]),
      zone: z ? { name: z[0], offsetMin: z[1], abbr: z[2] || '' } : null,
      name: cityDisplayName(row), cc: S.cities.ccs[row[4]]
    };
    finishSelect(opts);
  }
  function selectPoint(lat, lon, opts) {
    opts = opts || {};
    if (!S.ev) return;
    var z = zoneFromGrid(lon, lat);
    S.sel = {
      kind: 'point', lat: lat, lon: lon, res: S.ev.local(lat, lon),
      zone: z, name: t().mapPointName, cc: ''
    };
    finishSelect(opts);
    if (!z && !S.tzgrid) {
      ensureTzgrid().then(function () {
        if (!S.sel || S.sel.kind !== 'point' || S.sel.lat !== lat || S.sel.lon !== lon) return;
        var z2 = zoneFromGrid(lon, lat);
        if (z2) { S.sel.zone = z2; renderDetail(); }
      }).catch(function () {});
    }
  }
  function finishSelect(opts) {
    opts = opts || {};
    var d = S.sel;
    if (!d) return;
    setProbe(d.lat, d.lon);
    renderDetail();
    el.detail.hidden = false;
    app.setDetailOpen(true);
    /* 先收起手机端抽屉：规则 .intro:not(.is-collapsed) ~ .detail { display:none }
       会让卡片高度量到 0，飞行动画的避让偏移随之失准 */
    if (Thematic.isMobile()) app.collapseDrawer();
    markActive();
    updateLabels();
    if (!opts.noFly) flyToPoint(d.lat, d.lon, opts.zoom);
    if (!opts.noHash) updateHash();
  }
  function flyToPoint(lat, lon, zoom) {
    var map = app.map;
    var cw = map.getContainer().clientWidth, ch = map.getContainer().clientHeight;
    var pad;
    if (Thematic.isMobile()) {
      var dh = el.detail && !el.detail.hidden ? el.detail.offsetHeight : 0;
      if (!dh) dh = Math.min(360, ch * 0.45);
      pad = { left: 8, right: 8, top: Math.min(dh + 16, ch * 0.6), bottom: 124 };
    } else {
      pad = { left: 392, right: 384, top: 24, bottom: 112 };
    }
    var tx = (pad.left + cw - pad.right) / 2;
    var ty = (pad.top + ch - pad.bottom) / 2;
    var target = {
      center: [lon, lat],
      zoom: Math.max(map.getZoom(), zoom || 4.2),
      offset: [tx - cw / 2, ty - ch / 2]
    };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) map.jumpTo(target);
    else {
      target.duration = 680;
      map.flyTo(target);
    }
  }
  function clearSelection() {
    if (!S.sel) return;
    S.sel = null;
    el.detail.hidden = true;
    app.setDetailOpen(false);
    clearProbe();
    markActive();
    updateLabels();
    app.tooltip(null);
    scheduleHash();
  }

  function metricCell(label, value, hint) {
    return '<span><small>' + esc(label) + '</small><b><em>' + esc(value) + '</em>' +
      (hint ? '<i>' + esc(hint) + '</i>' : '') + '</b></span>';
  }
  function renderDetail() {
    var d = S.sel;
    if (!d) return;
    var w = t(), res = d.res, z = d.zone;
    var off = z ? z.offsetMin : 0;
    var rc = res.kind === 'total' ? C.totalCity : res.kind === 'partial' ? C.partialCity : '#94a3b8';
    el.detail.style.setProperty('--rc', rc);

    el.dtRole.textContent = res.kind === 'total' ? w.roleTotal : res.kind === 'partial' ? w.rolePartial : w.roleNone;
    el.dtName.textContent = d.name;
    var sub;
    if (d.kind === 'point') sub = coordStr(d.lat, d.lon) + ' · ' + zoneLabel(z);
    else sub = countryName(d.cc) + ' · ' + zoneLabel(z);
    el.dtSub.textContent = sub;

    el.dtBadge.className = 'dt-badge is-' + res.kind;
    el.dtBadge.textContent = res.kind === 'total' ? w.badgeTotal : res.kind === 'partial' ? w.badgePartial : w.badgeNone;

    /* 时刻表：当地时区 / UTC 双列 */
    if (res.visible && res.c1 != null) {
      var rows = [{ k: 'c1', lb: w.tC1, c: '' }];
      if (res.kind === 'total') rows.push({ k: 'c2', lb: w.tC2, c: 'is-total-phase' });
      rows.push({ k: 'tmax', lb: w.tMax, c: 'is-max' });
      if (res.kind === 'total') rows.push({ k: 'c3', lb: w.tC3, c: 'is-total-phase' });
      rows.push({ k: 'c4', lb: w.tC4, c: '' });
      var th = '<div class="dt-thead"><span></span><span>' + esc(w.timeHeadLocal) + '</span><span>' + esc(w.timeHeadUtc) + '</span></div>';
      rows.forEach(function (r) {
        var v = res[r.k];
        if (v == null) return;
        th += '<div class="dt-trow ' + r.c + '"><span class="tl"><b>' + esc(r.lb) + '</b></span>' +
          '<span class="tv">' + fmtClock(v, off) + '</span>' +
          '<span class="tu">' + fmtClock(v, 0) + '</span></div>';
      });
      var notes = [];
      if (!z) notes.push(w.tzUnknown);
      if (res.sunriseClipped) notes.push(w.noteRiseClip);
      if (res.sunsetClipped) notes.push(w.noteSetClip);
      if (notes.length) th += '<p class="dt-tnote">' + esc(notes.join(' ')) + '</p>';
      el.dtTimes.innerHTML = th;
    } else {
      var why = res.reason === 'below_horizon' ? w.reasonBelow : w.reasonOutside;
      el.dtTimes.innerHTML = '<p class="dt-none">' + esc(why) + '</p>';
    }

    /* 指标 */
    var cells = [];
    if (res.visible) {
      if (res.kind === 'total') cells.push(metricCell(w.metDur, fmtDur(res.totalitySec)));
      cells.push(metricCell(w.metMag, res.magnitude.toFixed(3)));
      cells.push(metricCell(w.metObs, Math.round(res.obscuration * 100) + '%'));
      cells.push(metricCell(w.metAlt, res.sunAlt.toFixed(1) + '°'));
      cells.push(metricCell(w.metAz, Math.round(res.sunAz) + '°', w.azHint));
    }
    el.dtMetrics.innerHTML = cells.join('');

    /* 说明 */
    var desc;
    if (res.kind === 'total') {
      desc = w.descTotal.replace('{dur}', fmtDur(res.totalitySec));
      if (res.sunAlt < 10) desc += ' ' + w.descLowSun.replace('{alt}', res.sunAlt.toFixed(0));
    } else if (res.kind === 'partial') {
      desc = w.descPartial.replace('{mag}', res.magnitude.toFixed(2)).replace('{obs}', String(Math.round(res.obscuration * 100)));
      if (res.sunAlt < 10) desc += ' ' + w.descLowSun.replace('{alt}', res.sunAlt.toFixed(0));
    } else {
      desc = res.reason === 'below_horizon' ? w.descBelow : w.descNone;
    }
    el.dtDesc.textContent = desc;

    /* 页脚：来源 + 坐标 + 误差 */
    var origin = d.kind === 'highlight' ? w.footerHighlight : d.kind === 'city' ? w.footerCity : w.footerPoint;
    el.dtFooter.innerHTML = '<b>' + esc(origin) + '</b> ' + esc(w.footerNote.replace('{coord}', coordStr(d.lat, d.lon)));
  }

  /* ── 分享链接（hash 深链） ────────────────────────────── */
  function buildHash() {
    var c = app.map.getCenter();
    var parts = ['v=' + c.lat.toFixed(3) + ',' + c.lng.toFixed(3) + ',' + app.map.getZoom().toFixed(2)];
    var d = S.sel;
    if (d) {
      if (d.kind === 'highlight') parts.push('s=h:' + d.gid);
      else if (d.kind === 'city') parts.push('s=c:' + d.gid);
      else parts.push('s=p:' + d.lat.toFixed(5) + ',' + d.lon.toFixed(5));
    }
    parts.push('t=' + S.t.toFixed(4));
    return '#' + parts.join('&');
  }
  function updateHash() {
    if (!S.ready || !S.event) return;
    var h = buildHash();
    if (location.hash === h) return;
    try { history.replaceState(null, '', location.pathname + location.search + h); }
    catch (e) { /* file:// 等环境忽略 */ }
  }
  function scheduleHash() {
    if (S.hashTimer) return;
    S.hashTimer = setTimeout(function () { S.hashTimer = 0; updateHash(); }, 260);
  }
  function readHash() {
    var h = location.hash.replace(/^#/, ''), o = {};
    if (!h) return o;
    h.split('&').forEach(function (kv) {
      var i = kv.indexOf('=');
      if (i > 0) {
        try { o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); }
        catch (e) { o[kv.slice(0, i)] = kv.slice(i + 1); }
      }
    });
    return o;
  }
  function applyHash(initial) {
    var o = readHash();
    var hasView = false;
    if (o.v) {
      var p = o.v.split(',');
      var lat = parseFloat(p[0]), lon = parseFloat(p[1]), z = parseFloat(p[2]);
      if (isFinite(lat) && isFinite(lon) && isFinite(z)) {
        app.map.jumpTo({
          center: [clamp(lon, -180, 180), clamp(lat, -80, 84)],
          zoom: clamp(z, app.map.getMinZoom(), app.map.getMaxZoom())
        });
        hasView = true;
      }
    }
    if (o.s) {
      var noFly = hasView;
      if (o.s.indexOf('h:') === 0) {
        var h = S.hlByGid[parseInt(o.s.slice(2), 10)];
        if (h) selectHighlight(h, { noFly: noFly, noHash: true });
      } else if (o.s.indexOf('c:') === 0) {
        var gid = parseInt(o.s.slice(2), 10);
        ensureCities().then(function () {
          var row = S.cityByGid[gid];
          if (row) selectCity(row, { noFly: noFly, noHash: true });
        }).catch(function () {});
      } else if (o.s.indexOf('p:') === 0) {
        var q = o.s.slice(2).split(',');
        var la = parseFloat(q[0]), lo = parseFloat(q[1]);
        if (isFinite(la) && isFinite(lo)) selectPoint(la, lo, { noFly: noFly, noHash: true });
      }
    } else if (!initial && S.sel) {
      clearSelection();
    }
    if (o.t) {
      var tt = parseFloat(o.t);
      if (isFinite(tt)) setTime(tt, true);
    }
  }

  /* ── 复制链接 ─────────────────────────────────────────── */
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function toastShare(ok) {
    var msg = ok ? t().shareCopied : t().copyFail;
    var btns = [el.btnShare, el.dtShare];
    btns.forEach(function (b) {
      if (!b) return;
      if (!b.getAttribute('data-label')) b.setAttribute('data-label', t().share);
      b.textContent = msg;
      b.classList.add('is-done');
    });
    clearTimeout(toastShare._tm);
    toastShare._tm = setTimeout(function () {
      btns.forEach(function (b) {
        if (!b) return;
        b.textContent = b.getAttribute('data-label') || t().share;
        b.classList.remove('is-done');
      });
    }, 1900);
  }
  function shareLink() {
    updateHash();
    var url = location.href;
    var done = function (ok) { toastShare(ok); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(fallbackCopy(url)); });
    } else done(fallbackCopy(url));
  }

  /* ── 地图交互 ─────────────────────────────────────────── */
  function bindMapEvents() {
    var map = app.map;
    map.on('click', function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ['hl-dot'] });
      if (fs && fs.length) {
        var h = S.hlById[fs[0].properties.id];
        if (h) { selectHighlight(h); return; }
      }
      selectPoint(Number(e.lngLat.lat.toFixed(5)), Number(e.lngLat.lng.toFixed(5)));
    });
    map.on('mousemove', function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ['hl-dot'] });
      if (fs && fs.length) {
        var h = S.hlById[fs[0].properties.id];
        if (h) {
          map.getCanvas().style.cursor = 'pointer';
          app.tooltip('<b>' + esc(hlLocalName(h)) + '</b> · ' + esc(countryName(h.cc)) + ' · ' + esc(hlSummary(h)),
            e.originalEvent.clientX, e.originalEvent.clientY);
          return;
        }
      }
      map.getCanvas().style.cursor = '';
      app.tooltip(null);
    });
    map.on('mouseout', function () { map.getCanvas().style.cursor = ''; app.tooltip(null); });
    map.on('moveend', function () { updateLabels(); scheduleHash(); });
    map.on('zoomend', function () { updateLabels(); });
  }

  /* ── UI 绑定 ──────────────────────────────────────────── */
  function bindUI() {
    Array.prototype.forEach.call(document.querySelectorAll('input[name="basemap"]'), function (inp) {
      inp.addEventListener('change', function () { applyWorldVisibility(inp.value); });
    });
    var bmNow = document.querySelector('input[name="basemap"]:checked');
    applyWorldVisibility(bmNow ? bmNow.value : 'none');

    el.panelGear.addEventListener('click', function () { el.panel.classList.toggle('closed'); });
    el.panelClose.addEventListener('click', function () { el.panel.classList.add('closed'); });

    el.ckLabel.addEventListener('change', function () { S.labelsOn = el.ckLabel.checked; updateLabels(); });
    el.ckIso.addEventListener('change', function () {
      S.isoOn = el.ckIso.checked;
      app.setVisible('iso-line', S.isoOn);
      updateLabels();
    });
    el.ckRings.addEventListener('change', function () {
      S.ringsOn = el.ckRings.checked;
      ['umbra-fill', 'umbra-line', 'penring-line', 'axis-pt'].forEach(function (id) { app.setVisible(id, S.ringsOn); });
    });

    /* 搜索 */
    el.searchInput.addEventListener('focus', function () {
      if (!S.cities) ensureCities().catch(function () {});
    });
    el.searchInput.addEventListener('input', function () {
      var q = el.searchInput.value;
      if (!q.trim()) { S.searchResults = []; el.searchResults.innerHTML = ''; return; }
      if (!S.cities) {
        el.searchResults.innerHTML = '<div class="sr-more">' + esc(t().searchLoading) + '</div>';
        ensureCities().then(function () {
          if (el.searchInput.value.trim()) runSearch(el.searchInput.value);
        }).catch(function () {
          el.searchResults.innerHTML = '<div class="sr-more">' + esc(t().searchError) + '</div>';
        });
        return;
      }
      clearTimeout(S.searchTimer);
      S.searchTimer = setTimeout(function () { runSearch(q); }, 90);
    });
    el.searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        var q = el.searchInput.value;
        if (!q.trim()) return;
        if (S.searchResults.length) { pickSearchResult(S.searchResults[0]); return; }
        var c = parseCoord(q);
        if (c) { pickSearchResult({ kind: 'coord', lat: c.lat, lon: c.lon }); return; }
        ensureCities().then(function () { runSearch(q); if (S.searchResults.length) pickSearchResult(S.searchResults[0]); }).catch(function () {});
      } else if (e.key === 'Escape') {
        S.searchResults = [];
        el.searchResults.innerHTML = '';
        el.searchInput.blur();
      }
    });
    el.searchResults.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-i]') : null;
      if (!b) return;
      pickSearchResult(S.searchResults[parseInt(b.getAttribute('data-i'), 10)]);
    });

    /* 重点城市分组 / 国家筛选 / 列表点击 */
    el.groupChips.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-tab]') : null;
      if (!b) return;
      var tab = b.getAttribute('data-tab');
      if (tab === S.group) return;
      S.group = tab;
      Array.prototype.forEach.call(el.groupChips.querySelectorAll('button'), function (x) {
        x.classList.toggle('active', x === b);
      });
      renderCountrySelect();
      renderHighlights();
    });
    el.countrySelect.addEventListener('change', function () {
      S.country = el.countrySelect.value || '';
      renderHighlights();
    });
    el.highlightList.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.hl-row[data-id]') : null;
      if (!b) return;
      var h = S.hlById[b.getAttribute('data-id')];
      if (h) selectHighlight(h);
    });

    /* 时间轴 */
    el.btnPlay.addEventListener('click', togglePlay);
    el.btnSpeed.addEventListener('click', function () {
      S.speedIdx = (S.speedIdx + 1) % CFG.SPEEDS.length;
      updateSpeedUI();
    });
    el.timeSlider.addEventListener('input', function () {
      if (S.playing) stopPlay();
      var p = parseFloat(el.timeSlider.value) / 1000;
      setTime(S.tStart + p * (S.tEnd - S.tStart), true);
    });
    el.timeSlider.addEventListener('change', function () { updateHash(); });
    el.btnShare.addEventListener('click', shareLink);
    el.dtShare.addEventListener('click', shareLink);

    window.addEventListener('hashchange', function () { applyHash(false); });
  }

  /* ── 启动 ─────────────────────────────────────────────── */
  function boot() {
    try {
      S.regionNames = new Intl.DisplayNames([S.lang === 'zh' ? 'zh-CN' : S.lang], { type: 'region' });
    } catch (e) { S.regionNames = null; }
    applyLang();
    updatePlayUI();
    bindUI();
    bindMapEvents();

    Promise.all([
      getJSON('data/event.json'),
      getJSON('data/highlights.json'),
      getJSON('data/countries.json'),
      getJSON('data/path.geojson'),
      getJSON('data/penumbra.geojson')
    ]).then(function (res) {
      var w = t();
      S.event = res[0];
      S.ev = Core.create(S.event);
      S.highlights = (res[1].items || []).slice();
      S.countries = res[2] || { total: [], partial: [] };
      S.path = res[3];

      S.hlById = {}; S.hlByGid = {};
      S.countryByCc = {};
      S.countries.total.concat(S.countries.partial).forEach(function (c) { S.countryByCc[c.cc] = c; });
      S.highlights.forEach(function (h) { S.hlById[h.id] = h; S.hlByGid[h.gid] = h; });

      /* 填充地图数据源 */
      app.map.getSource('path').setData(S.path);
      app.map.getSource('pen').setData(res[4]);
      app.map.getSource('hl').setData({
        type: 'FeatureCollection',
        features: S.highlights.map(function (h) {
          return { type: 'Feature', properties: { id: h.id, group: h.group, cc: h.cc },
            geometry: { type: 'Point', coordinates: [h.lon, h.lat] } };
        })
      });

      /* 概览数字 */
      el.fDate.textContent = S.event.date;
      el.fDur.textContent = fmtDur(S.event.stats.longestTotalitySec);
      el.fWidth.textContent = Number(S.event.stats.bandWidthMaxKm).toFixed(1) + ' km';
      el.fVis.textContent = String(S.countries.total.length);
      el.fVisUnit.textContent = (S.lang === 'en' || S.lang === 'ko' ? ' ' : '') + w.unitPlaces;

      /* 时间线范围 */
      S.tStart = S.event.timeline.partialStart.utHour;
      S.tEnd = S.event.timeline.partialEnd.utHour;
      el.tbStart.textContent = fmtClock(S.tStart, 0);
      el.tbCenter.textContent = fmtClock(S.event.timeline.greatest.utHour, 0);
      el.tbEnd.textContent = fmtClock(S.tEnd, 0);

      /* 初始视图 */
      if (Thematic.isMobile()) {
        app.fitBounds(CFG.boundsMobile, { animate: false, maxZoom: 3.2 });
      } else {
        app.map.jumpTo(CFG.view);
      }
      S.ready = true;
      setTime(S.event.timeline.greatest.utHour, true);

      renderLegend();
      renderCountrySelect();
      renderHighlights();
      updateLabels();
      updatePlayUI();
      updateSpeedUI();

      /* 深链（地图视角 + 选中城市 + 时间） */
      applyHash(true);

      /* 空闲时预取时区网格，地图选点无需等待 */
      setTimeout(function () { ensureTzgrid().catch(function () {}); }, 2200);

      window.__solarEclipseReady = true;
    }).catch(function (err) {
      console.error('[solar-eclipse-2027] 数据加载失败', err);
      el.leadText.textContent = t().loadingError;
      el.searchResults.innerHTML = '<div class="sr-more">' + esc(t().loadingError) + '</div>';
      window.__solarEclipseError = String(err && err.message || err);
    });
  }
})();
