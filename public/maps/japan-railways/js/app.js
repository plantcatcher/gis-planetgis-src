/* 日本铁路与车站分布互动地图 · 应用逻辑
   数据：国土交通省 国土数值信息 铁道数据 N02-25 / 行政区域数据 N03-2025（CC BY 4.0）
   引擎：_shared/thematic/thematic.js（MapLibre GL JS）

   两个独立维度：
   - 事业者种别 N02_002 → 线色（shinkansen / jr / public / private / third）
   - 铁道类别 N02_001 + 地铁线路对照表 → 线型（rail / subway / tram / monorail / agt / cable / maglev）
   地铁标签只用于 meta.classification.subwayLines 中列明的 47 条线路。 */
(function () {
  'use strict';

  var CFG = window.JRW_CONFIG;
  var fmt = Thematic.fmt, esc = Thematic.esc;
  var L = CFG.L;
  var CODE_TO_INST = { '1': 'shinkansen', '2': 'jr', '3': 'public', '4': 'private', '5': 'third' };

  var el = {};
  ['intro', 'introBar', 'introBarText', 'lead', 'btnOverview',
    'fLines', 'fStations', 'fPrefs', 'fDate',
    'searchInput', 'searchHint', 'quickChips', 'quickN',
    'instChips', 'instN', 'techChips', 'techN', 'techNote',
    'prefSelect', 'prefN',
    'resultList', 'resultN', 'loadStatus', 'srcNote',
    'detail', 'dtRole', 'dtShare', 'dtClose', 'dtName', 'dtSub', 'dtMeta',
    'dtListLb', 'dtList', 'dtNoteLb', 'dtNote', 'dtFooter',
    'legend', 'panelGear', 'panel', 'panelClose', 'panelBody',
    'ckLabel', 'ckGraticule', 'ckPref', 'btnShare', 'panelNote'
  ].forEach(function (id) { el[id] = document.getElementById(id); });

  var S = {
    lang: window.__mapI18nLang || 'zh',
    meta: null,
    prefectures: [],
    lowData: [], highData: null,
    lineById: {}, lineFeatureById: {}, highFeatureById: null,
    stations: [], stationById: {},
    visLines: [], visLineFeatures: [], visStations: [],
    stDirty: false, highLoading: false,
    q: '', qNorm: '',
    inst: '', tech: '', pref: '',
    view: [], renderN: CFG.PAGE_SIZE,
    sel: null,
    labelsOn: true, prefsOn: false, quickActive: '',
    ready: false
  };

  var ST_ALIAS = {}, OP_ALIAS = {}, LN_ALIAS = {}, PREF_NORMS = {};

  function t() { return L[S.lang] || L.zh; }
  function loc(o) { return o ? (o[S.lang] || o.zh || '') : ''; }
  function instLabel(k) {
    var m = S.meta && S.meta.instTypes && S.meta.instTypes[k];
    return m ? loc(m) : k;
  }
  function techLabel(k) {
    var m = S.meta && S.meta.techTypes && S.meta.techTypes[k];
    return m ? loc(m) : k;
  }
  function sep() { return (S.lang === 'en' || S.lang === 'ko') ? ', ' : '、'; }

  function norm(s) {
    var v = String(s == null ? '' : s);
    if (v.normalize) v = v.normalize('NFKC');
    return v.toLowerCase().replace(/[\s\-_.·・]+/g, '');
  }

  /* ── 地图图层表达式 ───────────────────────────────────── */

  function instColorExpr() {
    return ['match', ['get', 'inst'],
      'shinkansen', CFG.INST_COLORS.shinkansen,
      'jr', CFG.INST_COLORS.jr,
      'public', CFG.INST_COLORS.public,
      'private', CFG.INST_COLORS.private,
      'third', CFG.INST_COLORS.third,
      '#94a3b8'];
  }

  /* 低缩放突出干线：新干线最粗、普通铁道其次、其它类别更细 */
  function lineWidthExpr(extra) {
    var e = extra || 0;
    function at(sk, rail, sub, other) {
      return ['case',
        ['==', ['get', 'inst'], 'shinkansen'], sk + e,
        ['==', ['get', 'tech'], 'rail'], rail + e,
        ['==', ['get', 'tech'], 'subway'], sub + e,
        other + e];
    }
    return ['interpolate', ['linear'], ['zoom'],
      3, at(2.4, 1.5, 1.2, 0.9),
      6, at(3.2, 2.1, 1.7, 1.3),
      9, at(4.2, 3.0, 2.4, 1.9),
      12, at(5.4, 4.0, 3.2, 2.6)];
  }

  var DASH = {
    subway: [1.6, 1.0],
    tram: [0.25, 1.9],
    monorail: [3.2, 1.4],
    agt: [4.2, 1.2, 0.8, 1.2],
    cable: [0.9, 1.2],
    maglev: [6.5, 2.0]
  };
  var TECH_SVG = {
    rail: '',
    subway: '3.4 2.2',
    tram: '0.5 3.8',
    monorail: '6.4 2.8',
    agt: '8.4 2.4 1.6 2.4',
    cable: '1.8 2.4',
    maglev: '13 4'
  };

  function dashExpr() {
    var e = ['match', ['get', 'tech']];
    Object.keys(DASH).forEach(function (k) { e.push(k, ['literal', DASH[k]]); });
    e.push(['literal', [2, 1]]);
    return e;
  }

  function techSample(k) {
    var d = TECH_SVG[k];
    return '<svg width="26" height="10" viewBox="0 0 26 10" aria-hidden="true">' +
      '<line x1="1.5" y1="5" x2="24.5" y2="5" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round"' +
      (d ? ' stroke-dasharray="' + d + '"' : '') + '></line></svg>';
  }

  var BM = {
    img: [CFG.basemaps.img.tile],
    vec: [CFG.basemaps.vec.tile],
    imgAttr: CFG.imgAttr,
    vecAttr: CFG.vecAttr
  };

  var app = Thematic.create({
    slug: 'japan-railways',
    view: CFG.view,
    bounds: CFG.bounds,
    boundsMobile: CFG.boundsMobile,
    extent: CFG.extent,
    graticuleStep: CFG.graticuleStep,
    defaultBasemap: 'img',
    imgPaint: CFG.imgPaint,
    basemaps: BM,
    province: false,
    background: '#060d18',
    sources: {
      lines: { data: Thematic.EMPTY },
      stations: { data: Thematic.EMPTY },
      qst: { data: Thematic.EMPTY },
      prefs: 'data/prefs.geojson',
      selLn: { data: Thematic.EMPTY },
      selSt: { data: Thematic.EMPTY }
    },
    layers: [
      {
        id: 'jrw-pref-line', type: 'line', source: 'prefs',
        layout: { visibility: 'none' },
        paint: { 'line-color': '#cbd5e1', 'line-width': 0.8, 'line-opacity': 0.34, 'line-dasharray': [3, 2] }
      },
      {
        id: 'jrw-ln-casing', type: 'line', source: 'lines',
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#040a12', 'line-width': lineWidthExpr(1.6), 'line-opacity': 0.55 }
      },
      {
        id: 'jrw-ln-rail', type: 'line', source: 'lines',
        filter: ['==', ['get', 'tech'], 'rail'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': instColorExpr(), 'line-width': lineWidthExpr(0), 'line-opacity': 0.94 }
      },
      {
        id: 'jrw-ln-dash', type: 'line', source: 'lines',
        filter: ['!=', ['get', 'tech'], 'rail'],
        layout: { 'line-join': 'round', 'line-cap': 'round' },
        paint: {
          'line-color': instColorExpr(), 'line-width': lineWidthExpr(0),
          'line-opacity': 0.94, 'line-dasharray': dashExpr()
        }
      },
      {
        id: 'jrw-ln-glow', type: 'line', source: 'selLn',
        layout: { visibility: 'none', 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#f5b544', 'line-width': 8, 'line-opacity': 0.32 }
      },
      {
        id: 'jrw-ln-sel', type: 'line', source: 'selLn',
        layout: { visibility: 'none', 'line-join': 'round', 'line-cap': 'round' },
        paint: { 'line-color': '#ffffff', 'line-width': 2.6, 'line-opacity': 0.98 }
      },
      {
        id: 'jrw-st', type: 'circle', source: 'stations', minzoom: CFG.STATION_MINZOOM,
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 7.2, 2.2, 9, 3.4, 11, 5.2, 13.5, 8],
          'circle-color': instColorExpr(),
          'circle-opacity': 0.92,
          'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 7.2, 0.5, 10, 1.0, 13, 1.4],
          'circle-stroke-color': 'rgba(255,255,255,.85)'
        }
      },
      {
        id: 'jrw-q-st', type: 'circle', source: 'qst', maxzoom: CFG.STATION_MINZOOM,
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 2.6, 5, 3.6, 7.2, 5],
          'circle-color': instColorExpr(),
          'circle-opacity': 0.95,
          'circle-stroke-width': 0.9,
          'circle-stroke-color': 'rgba(255,255,255,.85)'
        }
      },
      {
        id: 'jrw-st-sel-glow', type: 'circle', source: 'selSt',
        layout: { visibility: 'none' },
        paint: { 'circle-radius': 15, 'circle-color': '#f5b544', 'circle-opacity': 0.24 }
      },
      {
        id: 'jrw-st-sel', type: 'circle', source: 'selSt',
        layout: { visibility: 'none' },
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 4, 6, 8, 7, 12, 9],
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-width': 2.4,
          'circle-stroke-color': '#ffffff',
          'circle-opacity': 0.98
        }
      }
    ],
    onReady: boot,
    onOverview: function () {
      S.quickActive = '';
      clearSelection(true);
      app.fitAll({ withDetail: false, animate: true });
      scheduleHash();
      postViewSync();
    },
    onClose: function () { clearSelection(); }
  });
  window.__app = app;

  /* ── 语言静态文案（JS 渲染部分） ──────────────────────── */
  function applyStaticLang() {
    var w = t();
    if (el.searchInput) el.searchInput.placeholder = w.searchPh;
    if (el.searchHint) el.searchHint.textContent = w.searchHint;
    if (el.techNote) el.techNote.textContent = w.techNote;
    if (el.panelNote) el.panelNote.textContent = w.mapNote;
    if (el.dtNoteLb) el.dtNoteLb.textContent = w.note;
    if (el.dtShare) el.dtShare.title = w.share;
    if (el.prefSelect && el.prefSelect.options.length) el.prefSelect.options[0].textContent = w.allPrefs;
  }

  /* ── 启动 ─────────────────────────────────────────────── */
  function boot() {
    if (el.loadStatus) el.loadStatus.textContent = t().loading;
    Promise.all([
      fetch('data/meta.json').then(function (r) { if (!r.ok) throw new Error('meta'); return r.json(); }),
      fetch('data/lines_low.json').then(function (r) { if (!r.ok) throw new Error('lines'); return r.json(); }),
      fetch('data/stations.json').then(function (r) { if (!r.ok) throw new Error('stations'); return r.json(); })
    ]).then(function (res) {
      S.meta = res[0];
      S.prefectures = S.meta.prefectures || [];
      S.lowData = (res[1] && res[1].features) || [];
      S.lineById = {}; S.lineFeatureById = {};
      S.lowData.forEach(function (f) {
        var p = f.properties;
        S.lineById[p.id] = p;
        S.lineFeatureById[p.id] = f;
      });

      var al = S.meta.aliases || {};
      ST_ALIAS = {}; OP_ALIAS = {}; LN_ALIAS = {}; PREF_NORMS = {};
      Object.keys(al.stations || {}).forEach(function (k) { ST_ALIAS[k] = (al.stations[k] || []).map(norm); });
      Object.keys(al.operators || {}).forEach(function (k) { OP_ALIAS[k] = (al.operators[k] || []).map(norm); });
      Object.keys(al.lines || {}).forEach(function (k) { LN_ALIAS[k] = (al.lines[k] || []).map(norm); });
      S.prefectures.forEach(function (pf) {
        PREF_NORMS[pf.name] = [norm(pf.name), norm(pf.romaji), norm(pf.en), norm(pf.region), norm(pf.regionEn)];
      });

      prepareStations(res[2]);
      S.techCounts = {};
      CFG.TECHS.forEach(function (k) { S.techCounts[k] = 0; });
      S.lowData.forEach(function (f) {
        ((f.properties && f.properties.techs) || []).forEach(function (k) {
          if (S.techCounts[k] != null) S.techCounts[k]++;
        });
      });
      fillFacts();

      var h = parseHash();
      if (h.f && CFG.INSTS.indexOf(h.f) >= 0) S.inst = h.f;
      if (h.c && CFG.TECHS.indexOf(h.c) >= 0) S.tech = h.c;
      if (h.p) {
        for (var i = 0; i < S.prefectures.length; i++) {
          if (S.prefectures[i].name === h.p) { S.pref = h.p; break; }
        }
      }
      if (h.q) { S.q = String(h.q); S.qNorm = norm(S.q); }

      applyStaticLang();
      renderChips();
      renderPrefOptions();
      if (S.q) el.searchInput.value = S.q;
      if (el.prefSelect) el.prefSelect.value = S.pref || '';
      renderLegend();
      bind();
      applyFilter();

      var hasV = false;
      if (h.v) {
        var vv = String(h.v).split(',');
        var lng = parseFloat(vv[0]), lat = parseFloat(vv[1]), z = parseFloat(vv[2]);
        if (isFinite(lng) && isFinite(lat) && isFinite(z)) {
          app.map.jumpTo({
            center: [lng, lat],
            zoom: Math.max(CFG.view.minZoom, Math.min(CFG.view.maxZoom, z))
          });
          hasV = true;
        }
      }
      if (!hasV) app.fitAll({ animate: false, withDetail: false });

      S.ready = true;
      postViewSync();
      if (h.s && S.stationById[String(h.s)]) selectStation(String(h.s), true);
      else if (h.l && S.lineById[h.l]) selectLine(Number(h.l), true);
      setLabels();
      updateHash();
      if (el.loadStatus) el.loadStatus.textContent = '';
      window.__japanRailwaysReady = true;
    }).catch(function () {
      if (el.loadStatus) el.loadStatus.textContent = t().loadFail;
    });
  }

  function prepareStations(fc) {
    S.stations = []; S.stationById = {};
    var feats = (fc && fc.features) || [];
    feats.forEach(function (f) {
      var p = f.properties;
      var techSeen = {};
      (p.lines || []).forEach(function (lid) {
        var ln = S.lineById[lid];
        if (!ln) return;
        (ln.techs || []).forEach(function (x) { techSeen[x] = 1; });
      });
      p.techs = Object.keys(techSeen);
      p.inst = CODE_TO_INST[(p.insts || [])[0]] || '';
      S.stationById[p.id] = f;
      S.stations.push(f);
    });
  }

  function fillFacts() {
    var c = S.meta.counts || {};
    if (el.fLines) el.fLines.textContent = fmt(c.lineEntities, 0);
    if (el.fStations) el.fStations.textContent = fmt(c.stations, 0);
    if (el.fPrefs) el.fPrefs.textContent = fmt(c.prefectures, 0);
    if (el.fDate) el.fDate.textContent = S.meta.baseDate || '—';
  }

  function renderChips() {
    var w = t();
    var ih = '<button type="button" data-v="">' + esc(w.instAll) + '</button>';
    CFG.INSTS.forEach(function (k) {
      ih += '<button type="button" data-v="' + k + '">' + esc(instLabel(k)) + '</button>';
    });
    el.instChips.innerHTML = ih;
    var th = '<button type="button" data-v="">' + esc(w.techAll) + '</button>';
    CFG.TECHS.forEach(function (k) {
      th += '<button type="button" data-v="' + k + '">' + esc(techLabel(k)) + '</button>';
    });
    el.techChips.innerHTML = th;
  }

  function renderPrefOptions() {
    var h = '<option value="">' + esc(t().allPrefs) + '</option>';
    var sp = (S.meta.counts && S.meta.counts.stationsByPref) || {};
    S.prefectures.forEach(function (pf) {
      var lbl = S.lang === 'ja' ? pf.name
        : (S.lang === 'en' ? (pf.en + ' · ' + pf.name) : (pf.name + ' · ' + pf.en));
      h += '<option value="' + esc(pf.name) + '">' + esc(lbl) + ' (' + fmt(sp[pf.name] || 0, 0) + ')</option>';
    });
    el.prefSelect.innerHTML = h;
  }

  function renderLegend() {
    var w = t(), h = '';
    h += '<div class="lg-cap">' + esc(w.legendInst) + '</div>';
    CFG.INSTS.forEach(function (k) {
      h += '<span class="lg-row" data-legend="inst" data-v="' + k + '"><i style="background:' +
        CFG.INST_COLORS[k] + '"></i>' + esc(instLabel(k)) +
        '<em>' + fmt((S.meta.counts.linesByInst || {})[k] || 0, 0) + '</em></span>';
    });
    h += '<div class="lg-cap">' + esc(w.legendTech) + '</div>';
    CFG.TECHS.forEach(function (k) {
      h += '<span class="lg-row" data-legend="tech" data-v="' + k + '">' + techSample(k) +
        esc(techLabel(k)) + '<em>' + fmt((S.techCounts && S.techCounts[k]) || 0, 0) + '</em></span>';
    });
    h += '<div class="lg-note">' + esc(w.legendNote) + '</div>';
    el.legend.innerHTML = h;
  }

  /* ── 搜索打分 ─────────────────────────────────────────── */
  function textScore(qn, name, aliases) {
    if (!qn) return -1;
    var nn = norm(name);
    if (nn) {
      if (nn === qn) return 100;
      if (nn.indexOf(qn) === 0) return 80;
      if (nn.indexOf(qn) > 0) return 60;
    }
    var best = -1;
    if (aliases) {
      for (var i = 0; i < aliases.length; i++) {
        var a = aliases[i];
        if (!a) continue;
        if (a === qn) return 95;
        if (a.indexOf(qn) === 0) { if (best < 75) best = 75; }
        else if (a.indexOf(qn) > 0) { if (best < 55) best = 55; }
      }
    }
    return best;
  }

  function prefScore(prefName, qn) {
    var arr = PREF_NORMS[prefName];
    if (!arr || !qn) return -1;
    var best = -1;
    for (var i = 0; i < arr.length; i++) {
      var v = arr[i];
      if (!v) continue;
      if (v === qn) return 100;
      if (v.indexOf(qn) === 0) { if (best < 80) best = 80; }
      else if (v.indexOf(qn) > 0) { if (best < 60) best = 60; }
    }
    return best;
  }

  function scoreLine(p, qn) {
    var s = textScore(qn, p.name, LN_ALIAS[p.op + '|' + p.name] || []);
    if (s > 0) return s;
    var os = textScore(qn, p.op, OP_ALIAS[p.op] || []);
    var best = os > 0 ? 40 + os / 5 : -1;
    for (var i = 0; i < p.prefs.length; i++) {
      var ps = prefScore(p.prefs[i], qn);
      if (ps > 0) {
        var v = 15 + ps / 10;
        if (v > best) best = v;
      }
    }
    return best;
  }

  function scoreStation(p, qn) {
    var s = textScore(qn, p.name, ST_ALIAS[p.name] || []);
    if (s > 0) return s;
    var best = -1, i, v;
    for (i = 0; i < p.lines.length; i++) {
      var ln = S.lineById[p.lines[i]];
      if (!ln) continue;
      var ls = textScore(qn, ln.name, LN_ALIAS[ln.op + '|' + ln.name] || []);
      if (ls > 0) {
        v = 45 + ls / 5;
        if (v > best) best = v;
      }
    }
    for (i = 0; i < p.ops.length; i++) {
      var os = textScore(qn, p.ops[i], OP_ALIAS[p.ops[i]] || []);
      if (os > 0) {
        v = 30 + os / 5;
        if (v > best) best = v;
      }
    }
    var ps = prefScore(p.pref, qn);
    if (ps > 0) {
      v = 25 + ps / 10;
      if (v > best) best = v;
    }
    return best;
  }

  function recLine(p, score, order) {
    return {
      kind: 'ln', id: p.id, name: p.name, op: p.op, inst: p.inst, tech: p.tech,
      techs: p.techs, st: p.st, len: p.len, prefs: p.prefs, bb: p.bb,
      score: score, kindRank: 1, order: order
    };
  }

  function recStation(f, score, order) {
    var p = f.properties, c = f.geometry.coordinates;
    return {
      kind: 'st', id: p.id, name: p.name, pref: p.pref, ops: p.ops, insts: p.insts,
      lines: p.lines, lon: c[0], lat: c[1], n: p.n,
      score: score, kindRank: 0, order: order
    };
  }

  /* ── 过滤 ─────────────────────────────────────────────── */
  function linePass(p) {
    if (S.inst && p.inst !== S.inst) return false;
    if (S.tech && p.techs.indexOf(S.tech) < 0) return false;
    if (S.pref && p.prefs.indexOf(S.pref) < 0) return false;
    return true;
  }

  function stationPass(p) {
    if (S.pref && p.pref !== S.pref) return false;
    if (!S.inst && !S.tech) return true;
    for (var i = 0; i < p.lines.length; i++) {
      var ln = S.lineById[p.lines[i]];
      if (!ln) continue;
      if (S.inst && ln.inst !== S.inst) continue;
      if (S.tech && (ln.techs || []).indexOf(S.tech) < 0) continue;
      return true;
    }
    return false;
  }

  function refreshLineSource() {
    var src = S.highData || S.lowData;
    var qn = S.qNorm;
    var feats = [], props = [];
    for (var i = 0; i < src.length; i++) {
      var f = src[i];
      var p = f.properties;
      if (!linePass(p)) continue;
      if (qn && scoreLine(p, qn) <= 0) continue;
      feats.push(f); props.push(p);
    }
    S.visLineFeatures = feats;
    S.visLines = props;
    var s = app.map && app.map.getSource('lines');
    if (s) s.setData({ type: 'FeatureCollection', features: feats });
  }

  function syncStationSource() {
    var src = app.map && app.map.getSource('stations');
    if (!src) return;
    src.setData({ type: 'FeatureCollection', features: S.visStations });
    S.stDirty = false;
  }

  function buildView() {
    var out = [], qn = S.qNorm, i;
    if (!qn) {
      for (i = 0; i < S.visLines.length; i++) out.push(recLine(S.visLines[i], 30, i));
      for (i = 0; i < S.visStations.length; i++) out.push(recStation(S.visStations[i], 20, i));
    } else {
      for (i = 0; i < S.visLines.length; i++) {
        var lp = S.visLines[i];
        var ls = scoreLine(lp, qn);
        if (ls > 0) out.push(recLine(lp, ls, i));
      }
      for (i = 0; i < S.visStations.length; i++) {
        var sf = S.visStations[i];
        var ss = scoreStation(sf.properties, qn);
        if (ss > 0) out.push(recStation(sf, ss, i));
      }
    }
    out.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      if (a.kindRank !== b.kindRank) return a.kindRank - b.kindRank;
      if (a.order !== b.order) return a.order - b.order;
      return String(a.id) < String(b.id) ? -1 : (String(a.id) > String(b.id) ? 1 : 0);
    });
    return out;
  }

  function selInView() {
    if (!S.sel) return false;
    for (var i = 0; i < S.view.length; i++) {
      var r = S.view[i];
      if (r.kind === S.sel.kind && String(r.id) === String(S.sel.id)) return true;
    }
    return false;
  }

  function applyFilter() {
    if (!S.meta) return;
    var qn = S.qNorm;
    refreshLineSource();
    var vis = [];
    for (var i = 0; i < S.stations.length; i++) {
      var sf = S.stations[i];
      if (!stationPass(sf.properties)) continue;
      if (qn && scoreStation(sf.properties, qn) <= 0) continue;
      vis.push(sf);
    }
    S.visStations = vis;
    S.stDirty = true;
    if (app.map.getZoom() >= CFG.STATION_MINZOOM) syncStationSource();
    var qsrc = app.map.getSource('qst');
    if (qsrc) qsrc.setData({ type: 'FeatureCollection', features: qn ? vis : [] });
    S.view = buildView();
    S.renderN = CFG.PAGE_SIZE;
    if (S.sel && !selInView()) clearSelection(true);
    renderResultList();
    syncCounts();
    setLabels();
  }

  function syncCounts() {
    var w = t();
    if (el.instN) el.instN.textContent = fmt(S.visLines.length, 0) + ' ' + w.unitLines;
    if (el.techN) el.techN.textContent = fmt(S.visStations.length, 0) + ' ' + w.stationsUnit;
    if (el.prefN) el.prefN.textContent = S.pref || '';
    if (el.resultN) el.resultN.textContent = fmt(S.view.length, 0) + ' ' + w.unitResults;
    if (el.quickN) el.quickN.textContent = fmt(S.view.length, 0) + ' ' + w.unitResults;
    var i, bs;
    bs = el.instChips.querySelectorAll('button');
    for (i = 0; i < bs.length; i++) bs[i].classList.toggle('active', (bs[i].getAttribute('data-v') || '') === S.inst);
    bs = el.techChips.querySelectorAll('button');
    for (i = 0; i < bs.length; i++) bs[i].classList.toggle('active', (bs[i].getAttribute('data-v') || '') === S.tech);
    bs = el.quickChips.querySelectorAll('button');
    for (i = 0; i < bs.length; i++) {
      var qv = bs[i].getAttribute('data-view');
      bs[i].classList.toggle('active', qv !== 'reset' && qv === S.quickActive);
    }
    var rows = el.legend.querySelectorAll('.lg-row');
    for (i = 0; i < rows.length; i++) {
      var kind = rows[i].getAttribute('data-legend'), v = rows[i].getAttribute('data-v');
      rows[i].classList.toggle('is-on', (kind === 'inst' && S.inst === v) || (kind === 'tech' && S.tech === v));
    }
    if (el.prefSelect && el.prefSelect.value !== (S.pref || '')) el.prefSelect.value = S.pref || '';
  }

  /* ── 结果列表 ─────────────────────────────────────────── */
  function renderResultList() {
    var w = t();
    if (!S.view.length) {
      el.resultList.innerHTML = '<div class="sr-more">' + esc(w.noResult) + '</div>';
      return;
    }
    var n = Math.min(S.renderN, S.view.length), h = '';
    for (var i = 0; i < n; i++) {
      var r = S.view[i];
      var active = (S.sel && r.kind === S.sel.kind && String(r.id) === String(S.sel.id)) ? ' active' : '';
      if (r.kind === 'st') {
        h += '<button type="button" class="res-row' + active + '" data-kind="st" data-id="' + esc(r.id) + '">' +
          '<span class="code">' + esc(w.badgeSt) + '</span>' +
          '<span class="nm">' + esc(r.name) + '<small>' + esc(r.pref + ' · ' + r.ops.join(' / ')) + '</small></span>' +
          '<span class="cnt">' + esc(fmt(r.lines.length, 0) + ' ' + w.unitLines) + '</span></button>';
      } else {
        h += '<button type="button" class="res-row is-line' + active + '" data-kind="ln" data-id="' + r.id + '">' +
          '<span class="code">' + esc(w.badgeLn) + '</span>' +
          '<span class="nm">' + esc(r.name) + '<small>' + esc(r.op + ' · ' + instLabel(r.inst)) + '</small></span>' +
          '<span class="cnt">' + esc(fmt(r.st, 0) + ' ' + w.stationsUnit) + '</span></button>';
      }
    }
    if (S.view.length > n) {
      h += '<button type="button" class="more-btn" id="btnMore">' + esc(w.showMore) +
        '（' + fmt(S.view.length - n, 0) + '）</button>';
    }
    el.resultList.innerHTML = h;
  }

  function markRow() {
    var rows = el.resultList.querySelectorAll('.res-row.active');
    for (var i = 0; i < rows.length; i++) rows[i].classList.remove('active');
    if (!S.sel) return;
    var row = el.resultList.querySelector('.res-row[data-kind="' + S.sel.kind + '"][data-id="' + String(S.sel.id) + '"]');
    if (row) row.classList.add('active');
  }

  function ensureRowVisible() {
    if (!S.sel) { markRow(); return; }
    var idx = -1, i;
    for (i = 0; i < S.view.length; i++) {
      var r = S.view[i];
      if (r.kind === S.sel.kind && String(r.id) === String(S.sel.id)) { idx = i; break; }
    }
    if (idx < 0) { markRow(); return; }
    if (idx >= S.renderN) {
      while (idx >= S.renderN) S.renderN += CFG.PAGE_SIZE;
      renderResultList();
    }
    markRow();
    var row = el.resultList.querySelector('.res-row[data-kind="' + S.sel.kind + '"][data-id="' + String(S.sel.id) + '"]');
    if (row && row.scrollIntoView) row.scrollIntoView({ block: 'nearest' });
  }

  /* ── 详情卡 ───────────────────────────────────────────── */
  function metaSpan(label, value, wide) {
    return '<span' + (wide ? ' class="wide"' : '') + '><small>' + esc(label) + '</small><b>' + esc(value) + '</b></span>';
  }

  function footerHtml() {
    var src = (S.meta.source && S.meta.source.railway) || {};
    var url = src.url || 'https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html';
    var lic = src.licenseUrl || 'https://creativecommons.org/licenses/by/4.0/';
    return esc(t().srcFooter) +
      '<br><a class="dt-link" href="' + esc(url) + '" target="_blank" rel="noopener">N02-2025</a>' +
      '<a class="dt-link" href="' + esc(lic) + '" target="_blank" rel="noopener">CC BY 4.0</a>';
  }

  function fillDetailStation(f) {
    var p = f.properties, w = t(), c = f.geometry.coordinates;
    el.dtRole.textContent = w.station + ' · ' + p.pref;
    el.dtName.textContent = p.name;
    el.dtSub.textContent = p.pref + ' · ' + p.ops.join(' / ');

    var instNames = [], seen = {};
    (p.insts || []).forEach(function (code) {
      var nm = instLabel(CODE_TO_INST[code] || '');
      if (nm && !seen[nm]) { seen[nm] = 1; instNames.push(nm); }
    });
    var coords = c[1].toFixed(5) + ', ' + c[0].toFixed(5);
    el.dtMeta.innerHTML = [
      metaSpan(w.pref, p.pref),
      metaSpan(w.coords, coords),
      metaSpan(w.operators, p.ops.join(' / '), true),
      metaSpan(w.inst, instNames.join(' / ')),
      metaSpan(w.lines, fmt(p.lines.length, 0) + ' ' + w.unitLines),
      metaSpan(w.stId, p.id),
      metaSpan(w.version, S.meta.version + ' · ' + S.meta.baseDate, true)
    ].join('');

    el.dtListLb.textContent = w.lines;
    var h = '';
    (p.lines || []).forEach(function (lid) {
      var ln = S.lineById[lid];
      if (!ln) return;
      var active = (S.sel && S.sel.kind === 'ln' && String(S.sel.id) === String(ln.id)) ? ' active' : '';
      h += '<button type="button" class="dt-item' + active + '" data-kind="ln" data-id="' + ln.id + '">' +
        '<span class="dot" style="background:' + (CFG.INST_COLORS[ln.inst] || '#94a3b8') + '"></span>' +
        '<span class="nm">' + esc(ln.name) + '<small>' + esc(ln.op) + '</small></span>' +
        '<span class="tag">' + esc(techLabel(ln.tech)) + '</span></button>';
    });
    el.dtList.innerHTML = h || '<div class="sr-more">' + esc(w.noResult) + '</div>';
    el.dtNoteLb.textContent = w.note;
    el.dtNote.textContent = w.stationNote;
    el.dtFooter.innerHTML = footerHtml();
  }

  function fillDetailLine(p) {
    var w = t();
    el.dtRole.textContent = w.line + ' · ' + instLabel(p.inst);
    el.dtName.textContent = p.name;
    el.dtSub.textContent = p.op;

    var techNames = (p.techs || []).map(techLabel).join(' / ');
    el.dtMeta.innerHTML = [
      metaSpan(w.stations, fmt(p.st, 0) + ' ' + w.stationsUnit),
      metaSpan(w.length, Number(p.len).toFixed(1) + ' ' + w.km),
      metaSpan(w.operators, p.op, true),
      metaSpan(w.inst, instLabel(p.inst)),
      metaSpan(w.tech, techNames),
      metaSpan(w.prefsOf, (p.prefs || []).join(sep()), true),
      metaSpan(w.version, S.meta.version + ' · ' + S.meta.baseDate, true)
    ].join('');

    el.dtListLb.textContent = w.lineStationsLb;
    var sts = [];
    for (var i = 0; i < S.stations.length; i++) {
      if (S.stations[i].properties.lines.indexOf(p.id) >= 0) sts.push(S.stations[i]);
    }
    sts.sort(function (a, b) {
      return a.properties.name.localeCompare(b.properties.name, 'ja');
    });
    var h = '';
    sts.forEach(function (f) {
      var sp = f.properties;
      var active = (S.sel && S.sel.kind === 'st' && String(S.sel.id) === String(sp.id)) ? ' active' : '';
      h += '<button type="button" class="dt-item' + active + '" data-kind="st" data-id="' + esc(sp.id) + '">' +
        '<span class="dot" style="background:' + (CFG.INST_COLORS[p.inst] || '#94a3b8') + '"></span>' +
        '<span class="nm">' + esc(sp.name) + '<small>' + esc(sp.ops.join(' / ')) + '</small></span>' +
        '<span class="tag">' + esc(sp.pref) + '</span></button>';
    });
    el.dtList.innerHTML = h || '<div class="sr-more">' + esc(w.noResult) + '</div>';
    el.dtNoteLb.textContent = w.note;
    el.dtNote.textContent = w.lineNote;
    el.dtFooter.innerHTML = footerHtml();
  }

  /* ── 选中 / 清除 ──────────────────────────────────────── */
  function getLineFeature(id) {
    if (S.highFeatureById && S.highFeatureById[id]) return S.highFeatureById[id];
    return S.lineFeatureById[id] || null;
  }

  /* 让焦点落到详情卡之外的可见区域：桌面让开左侧栏与右侧详情卡，
     手机让开底部详情卡（本图详情卡在手机端是底部卡片，而非右侧）。 */
  function focusPadding() {
    var map = app.map;
    var cw = map.getContainer().clientWidth || window.innerWidth;
    var ch = map.getContainer().clientHeight || window.innerHeight;
    var p = app.viewPadding(true);
    if (Thematic.isMobile()) {
      var dh = 0;
      if (el.detail && !el.detail.hidden) dh = Math.round(el.detail.getBoundingClientRect().height);
      p = {
        left: 18, right: 18, top: 96,
        bottom: dh ? Math.min(dh + 64, Math.round(ch * 0.65)) : 168
      };
    }
    if ((p.left || 0) + (p.right || 0) > cw - 80) { p.left = 20; p.right = 20; }
    if ((p.top || 0) + (p.bottom || 0) > ch - 80) {
      p.top = Math.min(p.top || 0, 40);
      p.bottom = Math.min(p.bottom || 0, 40);
    }
    return p;
  }

  function selectStation(id, move) {
    var f = S.stationById[id];
    if (!f) return;
    S.sel = { kind: 'st', id: id };
    var map = app.map;
    var sl = map.getSource('selLn'); if (sl) sl.setData(Thematic.EMPTY);
    var ss = map.getSource('selSt'); if (ss) ss.setData({ type: 'FeatureCollection', features: [f] });
    app.stopFx();
    app.setVisible('jrw-ln-glow', false);
    app.setVisible('jrw-ln-sel', false);
    app.setVisible('jrw-st-sel-glow', true);
    app.setVisible('jrw-st-sel', true);
    fillDetailStation(f);
    el.detail.hidden = false;
    app.setDetailOpen(true);
    ensureRowVisible();
    app.collapseDrawer();
    updateHash();
    setLabels();
    if (move) {
      map.easeTo({
        center: f.geometry.coordinates,
        zoom: Math.max(map.getZoom(), 10.5),
        padding: focusPadding(),
        duration: 680
      });
    }
  }

  function selectLine(id, move) {
    var p = S.lineById[id];
    if (!p) return;
    var feat = getLineFeature(id);
    if (!feat) return;
    S.sel = { kind: 'ln', id: id };
    var map = app.map;
    var ss = map.getSource('selSt'); if (ss) ss.setData(Thematic.EMPTY);
    var sl = map.getSource('selLn'); if (sl) sl.setData({ type: 'FeatureCollection', features: [feat] });
    app.setVisible('jrw-st-sel-glow', false);
    app.setVisible('jrw-st-sel', false);
    app.pulse({ glowId: 'jrw-ln-glow', selId: 'jrw-ln-sel', baseWidth: 7, maxExtra: 6, duration: 1200 });
    fillDetailLine(p);
    el.detail.hidden = false;
    app.setDetailOpen(true);
    ensureRowVisible();
    app.collapseDrawer();
    updateHash();
    setLabels();
    if (move) app.fitBounds(p.bb, { padding: focusPadding(), maxZoom: 9.5, duration: 680 });
  }

  function clearSelection(silent) {
    var had = !!(S.sel || (el.detail && !el.detail.hidden));
    if (!had) return;
    S.sel = null;
    app.stopFx();
    var map = app.map;
    var ss = map.getSource('selSt'); if (ss) ss.setData(Thematic.EMPTY);
    var sl = map.getSource('selLn'); if (sl) sl.setData(Thematic.EMPTY);
    app.setVisible('jrw-st-sel-glow', false);
    app.setVisible('jrw-st-sel', false);
    app.setVisible('jrw-ln-glow', false);
    app.setVisible('jrw-ln-sel', false);
    if (el.detail) el.detail.hidden = true;
    app.setDetailOpen(false);
    markRow();
    setLabels();
    if (!silent) updateHash();
  }

  /* ── 标注 ─────────────────────────────────────────────── */
  function pushSelectedLineLabel(items, boxes) {
    if (!S.sel || S.sel.kind !== 'ln') return;
    var p = S.lineById[S.sel.id];
    if (!p) return;
    var c = [(p.bb[0] + p.bb[2]) / 2, (p.bb[1] + p.bb[3]) / 2];
    var pt = app.map.project(c);
    var w = Math.max(p.name.length * 12 + 22, 44);
    var box = { x0: pt.x - w / 2, x1: pt.x + w / 2, y0: pt.y - 26, y1: pt.y - 4 };
    boxes.push(box);
    items.push({
      text: p.name, lng: c[0], lat: c[1], color: '#ffd98a', active: true, kind: 'tag'
    });
  }

  function pushSelectedStationLabel(items, boxes) {
    if (!S.sel || S.sel.kind !== 'st') return;
    var f = S.stationById[S.sel.id];
    if (!f) return;
    var p = f.properties, c = f.geometry.coordinates;
    var pt = app.map.project(c);
    var tw = Math.max(p.name.length * 11.5 + 16, 34);
    var box = { x0: pt.x - tw / 2, x1: pt.x + tw / 2, y0: pt.y - 26, y1: pt.y - 4 };
    boxes.push(box);
    items.push({
      text: p.name, lng: c[0], lat: c[1],
      color: CFG.INST_COLORS[p.inst] || '#f5b544', active: true
    });
  }

  function setLabels() {
    if (!S.meta) { app.setLabels([]); return; }
    if (!S.labelsOn) { app.setLabels([]); return; }
    var map = app.map, z = map.getZoom();
    var items = [], boxes = [];
    pushSelectedLineLabel(items, boxes);
    pushSelectedStationLabel(items, boxes);

    if (z < CFG.LABEL_MINZOOM) {
      if (S.qNorm) {
        /* 搜索时低缩放也标注命中的车站（副行为都道府县，避免同名混淆） */
        var qn = 0;
        for (var qi = 0; qi < S.view.length && qn < 18; qi++) {
          var qr = S.view[qi];
          if (qr.kind !== 'st') continue;
          if (S.sel && S.sel.kind === 'st' && String(S.sel.id) === String(qr.id)) continue;
          var qf = S.stationById[qr.id];
          if (!qf) continue;
          var qc = qf.geometry.coordinates;
          var qpt = map.project(qc);
          var qw = Math.max(Math.max(qr.name.length, qr.pref.length) * 11.5 + 22, 46);
          var qbox = { x0: qpt.x - qw / 2, x1: qpt.x + qw / 2, y0: qpt.y - 40, y1: qpt.y - 4 };
          if (hitsBox(boxes, qbox)) continue;
          boxes.push(qbox);
          items.push({
            text: qr.name, sub: qr.pref, lng: qc[0], lat: qc[1],
            color: CFG.INST_COLORS[qf.properties.inst] || '#f5b544',
            active: false
          });
          qn++;
        }
        app.setLabels(items);
        return;
      }
      /* 低缩放：只给新干线等干线加标签 */
      if (z >= 3.4) {
        for (var i = 0; i < S.visLines.length; i++) {
          var lp = S.visLines[i];
          if (lp.inst !== 'shinkansen') continue;
          var c = [(lp.bb[0] + lp.bb[2]) / 2, (lp.bb[1] + lp.bb[3]) / 2];
          var pt = map.project(c);
          var w = Math.max(lp.name.length * 12 + 22, 44);
          var box = { x0: pt.x - w / 2, x1: pt.x + w / 2, y0: pt.y - 26, y1: pt.y - 4 };
          if (hitsBox(boxes, box)) continue;
          boxes.push(box);
          items.push({
            text: lp.name, lng: c[0], lat: c[1],
            color: CFG.INST_COLORS[lp.inst] || '#ff6b6d', kind: 'tag'
          });
        }
      }
      app.setLabels(items);
      return;
    }

    var bd = map.getBounds();
    var west = bd.getWest(), east = bd.getEast(), south = bd.getSouth(), north = bd.getNorth();
    var cands = [];
    for (var j = 0; j < S.visStations.length; j++) {
      var f = S.visStations[j], p = f.properties, cc = f.geometry.coordinates;
      if (cc[0] < west || cc[0] > east || cc[1] < south || cc[1] > north) continue;
      cands.push(f);
    }
    cands.sort(function (a, b) {
      var pa = a.properties, pb = b.properties;
      var sa = pa.lines.length + (S.sel && S.sel.kind === 'st' && String(S.sel.id) === String(pa.id) ? 100 : 0);
      var sb = pb.lines.length + (S.sel && S.sel.kind === 'st' && String(S.sel.id) === String(pb.id) ? 100 : 0);
      if (sb !== sa) return sb - sa;
      return String(pa.id) < String(pb.id) ? -1 : 1;
    });
    var maxN = z < 9 ? 30 : (z < 11 ? 60 : 90);
    var FS = 11.5;
    for (var k = 0; k < cands.length && items.length < maxN + 2; k++) {
      var sf = cands[k], sp = sf.properties, sc = sf.geometry.coordinates;
      if (S.sel && S.sel.kind === 'st' && String(S.sel.id) === String(sp.id)) continue;
      var pt = map.project([sc[0], sc[1]]);
      var tw = Math.max(sp.name.length * FS + 16, 34);
      var th = 22;
      var bx = { x0: pt.x - tw / 2, x1: pt.x + tw / 2, y0: pt.y - th - 4, y1: pt.y - 4 };
      if (hitsBox(boxes, bx)) continue;
      boxes.push(bx);
      items.push({
        text: sp.name, lng: sc[0], lat: sc[1],
        color: CFG.INST_COLORS[sp.inst] || '#f5b544',
        active: !!(S.sel && S.sel.kind === 'st' && String(S.sel.id) === String(sp.id))
      });
    }
    app.setLabels(items);
  }

  function hitsBox(boxes, b) {
    for (var i = 0; i < boxes.length; i++) {
      var a = boxes[i];
      if (b.x0 < a.x1 && b.x1 > a.x0 && b.y0 < a.y1 && b.y1 > a.y0) return true;
    }
    return false;
  }

  var labelRaf = 0;
  function scheduleLabels() {
    if (labelRaf) return;
    labelRaf = requestAnimationFrame(function () {
      labelRaf = 0;
      if (S.meta) setLabels();
    });
  }

  /* ── 高精度线路按需加载 ───────────────────────────────── */
  function ensureHighDetail() {
    if (S.highLoading || S.highData) return;
    S.highLoading = true;
    if (el.loadStatus) el.loadStatus.textContent = t().loadingHigh;
    fetch('data/lines_high.json').then(function (r) {
      if (!r.ok) throw new Error('lines_high');
      return r.json();
    }).then(function (fc) {
      S.highData = (fc && fc.features) || [];
      S.highFeatureById = {};
      S.highData.forEach(function (f) { S.highFeatureById[f.properties.id] = f; });
      S.highLoading = false;
      refreshLineSource();
      if (S.sel && S.sel.kind === 'ln') {
        var f = S.highFeatureById[S.sel.id];
        var sl = app.map.getSource('selLn');
        if (f && sl) sl.setData({ type: 'FeatureCollection', features: [f] });
      }
      if (el.loadStatus) el.loadStatus.textContent = '';
    }).catch(function () {
      S.highLoading = false;
      if (el.loadStatus) el.loadStatus.textContent = '';
    });
  }

  function postViewSync() {
    if (!S.meta) return;
    var z = app.map.getZoom();
    if (z >= CFG.STATION_MINZOOM && S.stDirty) syncStationSource();
    if (z >= CFG.HIGH_ZOOM) ensureHighDetail();
  }

  /* ── 悬停与点击 ───────────────────────────────────────── */
  /* 在低缩放的密集区域（如东京），queryRenderedFeatures 的结果顺序并非按距离，
     直接取第一条会选到旁边的站；这里按投影坐标取离点击点最近的车站/线路。 */
  function pickStationAt(pt, pad) {
    var p0 = pad == null ? 6 : pad;
    var fs = app.map.queryRenderedFeatures(
      [[pt.x - p0, pt.y - p0], [pt.x + p0, pt.y + p0]],
      { layers: ['jrw-st', 'jrw-q-st'] }
    );
    var best = null, bestD = Infinity;
    for (var i = 0; i < fs.length; i++) {
      var f = fs[i];
      if (!f.properties || f.properties.id == null) continue;
      var st = S.stationById[String(f.properties.id)];
      if (!st) continue;
      var p = app.map.project(st.geometry.coordinates);
      var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy;
      if (d < bestD) { bestD = d; best = st; }
    }
    return best;
  }

  function segDist2(px, py, ax, ay, bx, by) {
    var vx = bx - ax, vy = by - ay;
    var wx = px - ax, wy = py - ay;
    var l2 = vx * vx + vy * vy;
    var t = l2 > 0 ? (wx * vx + wy * vy) / l2 : 0;
    if (t < 0) t = 0; else if (t > 1) t = 1;
    var dx = px - (ax + t * vx), dy = py - (ay + t * vy);
    return dx * dx + dy * dy;
  }

  function lineScreenDist(feat, px, py) {
    var g = feat && feat.geometry;
    if (!g) return Infinity;
    var lines = g.type === 'MultiLineString' ? g.coordinates : (g.type === 'LineString' ? [g.coordinates] : []);
    var min = Infinity;
    for (var i = 0; i < lines.length; i++) {
      var ring = lines[i];
      var ax = 0, ay = 0, has = false;
      for (var j = 0; j < ring.length; j++) {
        var q = app.map.project(ring[j]);
        if (has) {
          var d2 = segDist2(px, py, ax, ay, q.x, q.y);
          if (d2 < min) {
            min = d2;
            if (min < 0.25) return min;
          }
        }
        ax = q.x; ay = q.y; has = true;
      }
    }
    return min;
  }

  function pickLineAt(pt, pad) {
    var p0 = pad == null ? 4 : pad;
    var fs = app.map.queryRenderedFeatures(
      [[pt.x - p0, pt.y - p0], [pt.x + p0, pt.y + p0]],
      { layers: ['jrw-ln-sel', 'jrw-ln-dash', 'jrw-ln-rail'] }
    );
    var best = null, bestD = Infinity, seen = {};
    for (var i = 0; i < fs.length; i++) {
      var f = fs[i];
      if (!f.properties || f.properties.id == null) continue;
      var id = f.properties.id;
      if (seen[id]) continue;
      seen[id] = 1;
      var feat = getLineFeature(id);
      if (!feat) continue;
      var d = lineScreenDist(feat, pt.x, pt.y);
      if (d < bestD) { bestD = d; best = S.lineById[id] || null; }
    }
    return best;
  }

  function pickAt(pt, pad) {
    var st = pickStationAt(pt, pad);
    if (st) return { kind: 'st', ref: st };
    var lp = pickLineAt(pt, pad == null ? 4 : Math.min(pad + 1, 8));
    if (lp) return { kind: 'ln', ref: lp };
    return null;
  }

  function tipStation(f) {
    var p = f.properties, w = t();
    return '<b>' + esc(p.name) + '</b> <span style="color:#f5b544">' + esc(p.pref) + '</span><br>' +
      '<span style="color:#9fb4cd">' + esc(p.ops.join(' / ')) + ' · ' +
      fmt(p.lines.length, 0) + ' ' + esc(w.unitLines) + '</span>';
  }

  function tipLine(p) {
    return '<b>' + esc(p.name) + '</b> <span style="color:' +
      (CFG.INST_COLORS[p.inst] || '#94a3b8') + '">' + esc(instLabel(p.inst)) + '</span><br>' +
      '<span style="color:#9fb4cd">' + esc(p.op) + ' · ' + esc(techLabel(p.tech)) + ' · ' +
      fmt(p.st, 0) + ' ' + esc(t().stationsUnit) + '</span>';
  }

  var moveRaf = 0, movePt = null;
  function onMove(e) {
    if (e.originalEvent && e.originalEvent.buttons) { movePt = null; return; }
    movePt = e.point;
    if (moveRaf) return;
    moveRaf = requestAnimationFrame(function () {
      moveRaf = 0;
      if (!movePt || !S.meta) return;
      var hit = pickAt(movePt, Thematic.isMobile() ? 10 : 5);
      if (!hit) { app.tooltip(null); app.map.getCanvas().style.cursor = ''; return; }
      app.map.getCanvas().style.cursor = 'pointer';
      if (hit.kind === 'st') app.tooltip(tipStation(hit.ref), movePt.x, movePt.y);
      else app.tooltip(tipLine(hit.ref), movePt.x, movePt.y);
    });
  }

  function clearTip() {
    movePt = null;
    app.tooltip(null);
    if (app && app.map) app.map.getCanvas().style.cursor = '';
  }

  /* ── 快捷视图 / 重置 ──────────────────────────────────── */
  function applyQuick(id) {
    if (id === 'reset') { resetAll(); return; }
    var qv = null;
    (S.meta.quickViews || []).forEach(function (q) { if (q.id === id) qv = q; });
    if (!qv) return;
    var filt = qv.filter || {};
    S.inst = filt.inst || '';
    S.tech = filt.tech || '';
    S.pref = '';
    S.q = ''; S.qNorm = '';
    if (el.searchInput) el.searchInput.value = '';
    S.quickActive = id;
    clearSelection(true);
    applyFilter();
    if (qv.bbox) app.fitBounds(qv.bbox, { withDetail: false, animate: true, duration: 720 });
    else app.fitAll({ withDetail: false, animate: true });
    scheduleHash();
    scheduleLabels();
    postViewSync();
  }

  function resetAll() {
    S.inst = ''; S.tech = ''; S.pref = '';
    S.q = ''; S.qNorm = '';
    if (el.searchInput) el.searchInput.value = '';
    S.quickActive = '';
    clearSelection(true);
    applyFilter();
    app.fitAll({ withDetail: false, animate: true });
    scheduleHash();
    scheduleLabels();
    postViewSync();
  }

  /* ── 地址栏分享 ───────────────────────────────────────── */
  function parseHash() {
    var h = location.hash ? location.hash.replace(/^#/, '') : '';
    var out = {};
    if (!h) return out;
    h.split('&').forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf('=');
      if (i < 0) return;
      var k = kv.slice(0, i), v = kv.slice(i + 1);
      try { out[k] = decodeURIComponent(v); } catch (err) { out[k] = v; }
    });
    return out;
  }

  function updateHash() {
    if (!S.ready || !app || !app.map) return;
    var map = app.map;
    var c = map.getCenter(), z = map.getZoom();
    var parts = ['v=' + c.lng.toFixed(4) + ',' + c.lat.toFixed(4) + ',' + z.toFixed(2)];
    if (S.inst) parts.push('f=' + encodeURIComponent(S.inst));
    if (S.tech) parts.push('c=' + encodeURIComponent(S.tech));
    if (S.pref) parts.push('p=' + encodeURIComponent(S.pref));
    if (S.q) parts.push('q=' + encodeURIComponent(S.q));
    if (S.sel) {
      if (S.sel.kind === 'st') parts.push('s=' + encodeURIComponent(String(S.sel.id)));
      else parts.push('l=' + encodeURIComponent(String(S.sel.id)));
    }
    var next = '#' + parts.join('&');
    if (location.hash === next) return;
    try { history.replaceState(null, '', location.pathname + location.search + next); } catch (e) {}
  }

  var hashTm = 0;
  function scheduleHash() {
    clearTimeout(hashTm);
    hashTm = setTimeout(function () { if (S.ready) updateHash(); }, 140);
  }

  function onHashChange() {
    if (!S.ready) return;
    var h = parseHash();
    var ni = (h.f && CFG.INSTS.indexOf(h.f) >= 0) ? h.f : '';
    var nt = (h.c && CFG.TECHS.indexOf(h.c) >= 0) ? h.c : '';
    var np = '';
    if (h.p) {
      for (var i = 0; i < S.prefectures.length; i++) {
        if (S.prefectures[i].name === h.p) { np = h.p; break; }
      }
    }
    var nq = h.q || '';
    if (ni !== S.inst || nt !== S.tech || np !== S.pref || nq !== S.q) {
      S.inst = ni; S.tech = nt; S.pref = np;
      S.q = nq; S.qNorm = norm(nq);
      if (el.searchInput) el.searchInput.value = nq;
      S.quickActive = '';
      applyFilter();
    }
    if (h.v) {
      var vv = String(h.v).split(',');
      var lng = parseFloat(vv[0]), lat = parseFloat(vv[1]), z = parseFloat(vv[2]);
      if (isFinite(lng) && isFinite(lat) && isFinite(z)) {
        app.map.jumpTo({
          center: [lng, lat],
          zoom: Math.max(CFG.view.minZoom, Math.min(CFG.view.maxZoom, z))
        });
      }
    }
    if (h.s && S.stationById[String(h.s)]) selectStation(String(h.s), true);
    else if (h.l && S.lineById[h.l]) selectLine(Number(h.l), true);
    else clearSelection(true);
    postViewSync();
    scheduleLabels();
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copyShare(btn) {
    updateHash();
    var url = location.href;
    var done = function (ok) {
      if (!btn) return;
      if (!btn.getAttribute('data-label')) btn.setAttribute('data-label', btn.textContent);
      btn.classList.add('is-done');
      btn.textContent = ok ? t().shareCopied : t().copyFail;
      clearTimeout(copyShare._tm);
      copyShare._tm = setTimeout(function () {
        var lb = btn.getAttribute('data-label');
        if (lb != null) btn.textContent = lb;
        btn.classList.remove('is-done');
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(fallbackCopy(url)); });
    } else done(fallbackCopy(url));
  }

  /* ── 事件绑定 ─────────────────────────────────────────── */
  var searchTm = 0;

  function bind() {
    var map = app.map;

    el.searchInput.addEventListener('input', function () {
      clearTimeout(searchTm);
      searchTm = setTimeout(function () {
        S.q = el.searchInput.value.trim();
        S.qNorm = norm(S.q);
        S.quickActive = '';
        applyFilter();
        updateHash();
      }, 150);
    });

    el.quickChips.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-view]') : null;
      if (!b) return;
      applyQuick(b.getAttribute('data-view'));
    });

    function chipHandler(field) {
      return function (e) {
        var b = e.target && e.target.closest ? e.target.closest('button[data-v]') : null;
        if (!b) return;
        var v = b.getAttribute('data-v') || '';
        S[field] = (S[field] === v) ? '' : v;
        S.quickActive = '';
        applyFilter();
        updateHash();
      };
    }
    el.instChips.addEventListener('click', chipHandler('inst'));
    el.techChips.addEventListener('click', chipHandler('tech'));

    if (el.prefSelect) {
      el.prefSelect.addEventListener('change', function () {
        S.pref = this.value || '';
        S.quickActive = '';
        applyFilter();
        updateHash();
      });
    }

    el.legend.addEventListener('click', function (e) {
      var r = e.target && e.target.closest ? e.target.closest('.lg-row[data-legend]') : null;
      if (!r) return;
      var kind = r.getAttribute('data-legend'), v = r.getAttribute('data-v');
      if (kind === 'inst') S.inst = (S.inst === v) ? '' : v;
      else if (kind === 'tech') S.tech = (S.tech === v) ? '' : v;
      else return;
      S.quickActive = '';
      applyFilter();
      updateHash();
    });

    el.resultList.addEventListener('click', function (e) {
      if (e.target && e.target.id === 'btnMore') {
        S.renderN += CFG.PAGE_SIZE;
        renderResultList();
        return;
      }
      var row = e.target && e.target.closest ? e.target.closest('.res-row') : null;
      if (!row) return;
      var kind = row.getAttribute('data-kind'), id = row.getAttribute('data-id');
      if (kind === 'st') selectStation(id, true);
      else if (kind === 'ln') selectLine(Number(id), true);
    });

    el.dtList.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.dt-item') : null;
      if (!b) return;
      var kind = b.getAttribute('data-kind'), id = b.getAttribute('data-id');
      if (kind === 'ln') selectLine(Number(id), true);
      else if (kind === 'st') selectStation(id, true);
    });

    el.panelGear.addEventListener('click', function () {
      el.panel.classList.remove('closed');
      el.panelGear.hidden = true;
    });
    el.panelClose.addEventListener('click', function () {
      el.panel.classList.add('closed');
      el.panelGear.hidden = false;
    });

    if (el.ckPref) {
      el.ckPref.addEventListener('change', function () {
        S.prefsOn = !!this.checked;
        app.setVisible('jrw-pref-line', S.prefsOn);
      });
    }
    if (el.ckLabel) {
      el.ckLabel.addEventListener('change', function () {
        S.labelsOn = !!this.checked;
        setLabels();
      });
    }
    if (el.btnShare) el.btnShare.addEventListener('click', function () { copyShare(el.btnShare); });
    if (el.dtShare) el.dtShare.addEventListener('click', function () { copyShare(el.dtShare); });

    map.on('mousemove', onMove);
    map.getCanvas().addEventListener('mouseleave', clearTip);
    map.on('click', function (e) {
      if (!S.meta) return;
      var hit = pickAt(e.point, Thematic.isMobile() ? 10 : 5);
      if (!hit) { clearSelection(); return; }
      if (hit.kind === 'st') selectStation(hit.ref.properties.id, false);
      else selectLine(hit.ref.id, false);
    });

    map.on('zoom', function () {
      if (map.getZoom() >= CFG.HIGH_ZOOM) ensureHighDetail();
    });
    map.on('zoomend', function () {
      if (S.stDirty && map.getZoom() >= CFG.STATION_MINZOOM) syncStationSource();
      scheduleLabels();
    });
    map.on('moveend', function () {
      scheduleLabels();
      scheduleHash();
    });
    map.on('idle', scheduleLabels);
    window.addEventListener('resize', scheduleLabels);
    window.addEventListener('hashchange', onHashChange);
  }
})();
