/* 全球机场代码查询互动地图 · 互动逻辑
   数据（scripts/build_global_airport_codes.py 生成）：
     data/airports-scheduled.json   有定期客运服务的机场（默认加载）
     data/airports-other.json       非定期客运的机场/水上基地/关闭场（按需懒加载）
     data/airports-heliports.json   直升机坪（按需懒加载）
     data/countries.json            国家四语名称、聚合计数、范围、主要机场
     data/meta.json                 数据日期、来源、字段与类型字典
   引擎：_shared/thematic；默认只取 ~390KB 定时客运数据，保证移动端首屏轻量。 */
(function () {
  'use strict';

  var CFG = window.GAC_CONFIG;
  var fmt = Thematic.fmt, esc = Thematic.esc;
  var L = CFG.L;

  var el = {};
  ['introBar', 'introBarText', 'btnOverview', 'fSched', 'fCountry', 'fIata', 'fDate',
   'searchInput', 'searchResults', 'searchHint', 'typeChips', 'typeN', 'typeNote',
   'countrySelect', 'countryList', 'countryN', 'resultList', 'resultN', 'loadStatus',
   'detail', 'dtRole', 'dtName', 'dtSub', 'dtCodeBox', 'dtCode', 'dtCodeLabel', 'dtCopy', 'dtClose',
   'dtMeta', 'dtDescLb', 'dtDesc', 'dtFooter', 'legend', 'panelGear', 'panel', 'panelClose',
   'panelNote'].forEach(function (id) { el[id] = document.getElementById(id); });

  var S = {
    lang: window.__mapI18nLang || 'zh',
    meta: null, countries: {},
    loaded: { scheduled: [], other: null, heliports: null },
    recs: [], byKey: {}, byCode: {},
    view: [], features: [],
    mode: 'scheduled', country: '', q: '', qNorm: '',
    renderN: CFG.PAGE_SIZE, sel: null, labelsOn: true
  };
  function t() { return L[S.lang] || L.zh; }
  function typeName(idx) {
    var typ = CFG.TYPES[idx] || 'other';
    return (S.meta && S.meta.typeNames && S.meta.typeNames[S.lang] && S.meta.typeNames[S.lang][typ]) || typ;
  }
  function countryName(cc) {
    var c = S.countries[cc];
    if (!c) return cc;
    return c.n[S.lang] || c.n.en || cc;
  }
  function countryLabel(r) {
    var base = countryName(r[4]);
    if (r[11] && S.meta && S.meta.parts) {
      var part = S.meta.parts[S.lang] && S.meta.parts[S.lang][r[11]];
      if (part) return base + ' · ' + part;
    }
    return base;
  }
  function airportTitle(r) {
    return (r[10] || r[2] || r[1] || r[0] || '—');
  }
  function fmtCoord(lat, lon) {
    return Math.abs(lat).toFixed(4) + '°' + (lat >= 0 ? 'N' : 'S') + ', ' +
      Math.abs(lon).toFixed(4) + '°' + (lon >= 0 ? 'E' : 'W');
  }
  function fmtElev(m) {
    if (m == null || m === '') return t().noElev;
    return fmt(m, 0) + ' m';
  }
  function radiusExpr() {
    return ['interpolate', ['linear'], ['zoom'],
      1, 2.2, 3, 3.4, 5, 5.4, 8, 9, 11, 14];
  }
  function colorExpr() {
    var a = ['match', ['get', 'type']];
    CFG.TYPES.forEach(function (typ) { a.push(typ, CFG.TYPE_COLORS[typ] || '#94a3b8'); });
    a.push('#94a3b8');
    return a;
  }
  function opacityExpr() {
    return ['case', ['boolean', ['feature-state', 'selected'], false], 1, 0.88];
  }

  /* ── 启动引擎（点位数据源先空，数据就绪后填充） ─────────── */
  var app = Thematic.create({
    slug: 'global-airport-codes',
    view: CFG.view, bounds: CFG.bounds, boundsMobile: CFG.boundsMobile, extent: CFG.extent,
    graticuleStep: CFG.graticuleStep,
    defaultBasemap: 'img', imgPaint: CFG.imgPaint,
    basemaps: {
      img: [CFG.basemaps.img.tile, CFG.basemaps.img.tile, CFG.basemaps.img.tile, CFG.basemaps.img.tile],
      vec: [CFG.basemaps.vec.tile, CFG.basemaps.vec.tile, CFG.basemaps.vec.tile, CFG.basemaps.vec.tile],
      imgAttr: CFG.imgAttr, vecAttr: CFG.vecAttr
    },
    province: false,
    sources: { ap: { data: Thematic.EMPTY }, sel: { data: Thematic.EMPTY } },
    layers: [
      { id: 'ap-pt', type: 'circle', source: 'ap',
        paint: {
          'circle-radius': radiusExpr(),
          'circle-color': colorExpr(),
          'circle-opacity': opacityExpr(),
          'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 4, 0, 7, 0.8, 10, 1.2],
          'circle-stroke-color': 'rgba(255,255,255,.65)'
        } },
      { id: 'ap-glow', type: 'circle', source: 'sel', layout: { visibility: 'none' },
        paint: { 'circle-radius': 18, 'circle-color': '#fb7185', 'circle-opacity': 0.22 } },
      { id: 'ap-sel', type: 'circle', source: 'sel', layout: { visibility: 'none' },
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 1, 5, 5, 10, 9, 18],
          'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-width': 2.5,
          'circle-stroke-color': '#ffffff', 'circle-opacity': 0.98
        } }
    ],
    onReady: boot,
    onOverview: function () {
      setCountry('', false);
      setSel(null);
      app.fitAll({ animate: true });
    },
    onClose: function () { setSel(null); }
  });
  window.__app = app;

  /* ── 数据加载 ─────────────────────────────────────────── */
  function loadDataset(name) {
    if (S.loaded[name]) return Promise.resolve(S.loaded[name]);
    var file = name === 'heliports' ? 'data/airports-heliports.json' : 'data/airports-other.json';
    el.loadStatus.textContent = t().loading;
    return fetch(file).then(function (r) { return r.json(); }).then(function (data) {
      S.loaded[name] = data.d || [];
      indexRecords(S.loaded[name], name === 'heliports' ? 'H' : 'O');
      el.loadStatus.textContent = '';
      return S.loaded[name];
    }).catch(function (e) {
      el.loadStatus.textContent = '数据加载失败 / Failed to load: ' + e.message;
      throw e;
    });
  }

  function indexRecords(rows, prefix) {
    rows.forEach(function (r, i) {
      var k = prefix + i;
      r[12] = k;
      S.byKey[k] = r;
      S.recs.push(r);
      if (r[0]) S.byCode[r[0]] = r;
      if (r[1] && !S.byCode[r[1]]) S.byCode[r[1]] = r;
    });
  }

  function needsDataset(mode) {
    if (mode === 'heliport') return ['heliports'];
    if (mode === 'seaplane' || mode === 'large' || mode === 'medium' || mode === 'small') return ['other'];
    if (mode === 'all') return ['other', 'heliports'];
    return [];
  }

  function boot() {
    Promise.all([
      fetch('data/meta.json').then(function (r) { return r.json(); }),
      fetch('data/countries.json').then(function (r) { return r.json(); }),
      fetch('data/airports-scheduled.json').then(function (r) { return r.json(); })
    ]).then(function (res) {
      S.meta = res[0];
      S.countries = res[1];
      S.loaded.scheduled = res[2].d || [];
      indexRecords(S.loaded.scheduled, 'S');

      el.fSched.textContent = fmt(S.meta.counts.scheduled, 0);
      el.fCountry.textContent = fmt(S.meta.counts.countries, 0);
      el.fIata.textContent = fmt(S.meta.counts.scheduledIata, 0);
      el.fDate.textContent = S.meta.date;

      applyStaticLang();
      renderCountries();
      renderLegend();
      bind();

      var qs = new URLSearchParams(location.search);
      var qParam = qs.get('q');
      var cParam = (qs.get('country') || '').toUpperCase();
      if (cParam && S.countries[cParam]) setCountry(cParam, false);
      if (qParam) {
        el.searchInput.value = qParam;
        S.q = qParam.trim();
        S.qNorm = S.q.toUpperCase().replace(/[\s\-_]+/g, '');
      }

      applyFilter();
      if (S.country && S.countries[S.country] && S.countries[S.country].bbox) {
        app.fitBounds(S.countries[S.country].bbox, { withDetail: false, animate: false, maxZoom: 7 });
      } else {
        app.fitAll({ animate: false });
      }
      setLabels();
      window.__globalAirportReady = true;

      var m = location.hash.match(/^#a\/([A-Za-z0-9_-]+)$/);
      if (m) goToCode(decodeURIComponent(m[1]));
      window.addEventListener('hashchange', function () {
        var h = location.hash.match(/^#a\/([A-Za-z0-9_-]+)$/);
        if (h) {
          var cur = S.sel && (S.sel[0] || S.sel[1] || S.sel[12]);
          if (cur !== h[1]) goToCode(decodeURIComponent(h[1]));
        } else if (S.sel) { setSel(null); }
      });
    }).catch(function (err) {
      console.error('[global-airport-codes] 数据加载失败', err);
      el.resultList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  function applyStaticLang() {
    var words = t();
    // 共享 map-i18n.js 已翻译静态 DOM；这里同步 JS 生成的文案与占位符
    el.searchInput.placeholder = words.searchPh;
    el.searchHint.textContent = words.searchHint;
    el.typeNote.textContent = words.savedNote;
    el.panelNote.textContent = words.mapNote;
    var opts = el.countrySelect.options;
    if (opts.length) opts[0].textContent = words.allCountries;
  }

  /* ── 筛选与精确优先搜索 ───────────────────────────────── */
  function passMode(r) {
    switch (S.mode) {
      case 'scheduled': return r[9] === 1;
      case 'large': return r[5] === 0;
      case 'medium': return r[5] === 1;
      case 'small': return r[5] === 2;
      case 'seaplane': return r[5] === 4 || r[5] === 5 || r[5] === 6 || r[5] === 7;
      case 'heliport': return r[5] === 3;
      default: return true;
    }
  }

  /**
   * 代码搜索准确性：短拉丁查询只在代码前缀 / 国家二字码上命中，
   * 3 位 IATA 与 4 位 ICAO 精确命中给最高权重，避免 "sea" 之类子串噪声。
   * 返回 -1 表示不匹配，0..9 表示优先级（越小越靠前）。
   */
  function matchScore(r, norm, rawUpper) {
    var iata = r[0], icao = r[1];
    var Ln = norm.length;
    var isAscii = /^[A-Z0-9]+$/.test(norm);
    if (isAscii && Ln <= 2) {
      if (iata && iata.indexOf(norm) === 0) return 2;
      if (icao && icao.indexOf(norm) === 0) return 3;
      if (r[4] === norm) return 4;
      return -1;
    }
    if (iata && iata === norm) return 0;
    if (icao && icao === norm) return 1;
    if (isAscii && Ln === 3 && iata && iata.indexOf(norm) === 0) return 3;
    if (isAscii && Ln <= 4 && icao && icao.indexOf(norm) === 0) return 4;
    if (isAscii && Ln === 4 && iata && iata.indexOf(norm) === 0) return 5;
    // 名称 / 城市 / 中文名
    var name = (r[2] || '').toUpperCase(), city = (r[3] || '').toUpperCase();
    if (rawUpper && name.indexOf(rawUpper) === 0) return 6;
    if (rawUpper && city.indexOf(rawUpper) === 0) return 7;
    if (r[10] && r[10].indexOf(rawUpper) === 0) return 6;
    if (r[10] && r[10].indexOf(rawUpper) !== -1) return 8;
    // 国家名四语检索
    var c = S.countries[r[4]];
    if (c) {
      var names = c.n, hit = false;
      for (var lang in names) {
        if (names[lang] && names[lang].toUpperCase().indexOf(rawUpper) !== -1) { hit = true; break; }
      }
      if (hit) return 9;
    }
    if (name.indexOf(rawUpper) !== -1 || city.indexOf(rawUpper) !== -1) return 10;
    return -1;
  }

  function applyFilter() {
    var norm = S.qNorm, upper = S.q.toUpperCase();
    var scored = [];
    for (var i = 0; i < S.recs.length; i++) {
      var r = S.recs[i];
      if (!passMode(r)) continue;
      if (S.country && r[4] !== S.country) continue;
      var score = -1;
      if (norm) {
        score = matchScore(r, norm, upper);
        if (score < 0) continue;
      }
      scored.push({ r: r, s: score < 0 ? 20 : score, i: i });
    }
    if (norm) {
      scored.sort(function (a, b) { return a.s - b.s || a.i - b.i; });
    }
    S.view = scored.map(function (x) { return x.r; });
    S.renderN = CFG.PAGE_SIZE;

    var maxPts = Math.min(S.view.length, CFG.MAX_MAP_POINTS);
    S.features = [];
    for (var j = 0; j < maxPts; j++) S.features.push(featureOf(S.view[j]));
    app.map.getSource('ap').setData({ type: 'FeatureCollection', features: S.features });

    if (S.sel && S.view.indexOf(S.sel) === -1) setSel(null);
    renderResultList();
    renderSuggestions();
    syncCounts();
    setLabels();
  }

  function featureOf(r) {
    return {
      type: 'Feature',
      id: r[12],
      properties: {
        k: r[12], type: CFG.TYPES[r[5]] || 'other',
        iata: r[0], icao: r[1], name: r[2]
      },
      geometry: { type: 'Point', coordinates: [r[7], r[6]] }
    };
  }

  function syncCounts() {
    var words = t();
    el.typeN.textContent = fmt(S.view.length, 0);
    el.resultN.textContent = fmt(S.view.length, 0);
    el.countryN.textContent = S.country ? countryName(S.country) : '';
    el.typeNote.textContent = (S.mode === 'scheduled' ? words.savedNote : words.allNote);
    Array.prototype.forEach.call(el.typeChips.children, function (b) {
      b.classList.toggle('active', b.dataset.mode === S.mode);
    });
    Array.prototype.forEach.call(el.countryList.children, function (b) {
      b.classList.toggle('active', b.dataset.cc === S.country);
    });
  }

  function renderResultList() {
    var words = t();
    var n = Math.min(S.view.length, S.renderN);
    var html = '';
    for (var i = 0; i < n; i++) {
      var r = S.view[i];
      var code = r[0] || r[1] || '—';
      var active = (S.sel === r) ? ' active' : '';
      html += '<button type="button" class="res-row' + active + '" data-k="' + r[12] + '">' +
        '<span class="code">' + esc(code) + '</span>' +
        '<span class="nm">' + esc(airportTitle(r)) +
        '<small>' + esc(r[3] || countryLabel(r)) + '</small></span>' +
        '<span class="cnt">' + esc(countryName(r[4])) + '</span></button>';
    }
    if (!S.view.length) html = '<div class="sr-more">' + esc(words.noResult) + '</div>';
    if (S.view.length > n) {
      html += '<button type="button" class="more-btn" id="btnMore">' +
        esc(words.showMore) + '（' + fmt(S.view.length - n, 0) + '）</button>';
    }
    el.resultList.innerHTML = html;
  }

  function renderSuggestions() {
    if (!S.qNorm) { el.searchResults.innerHTML = ''; return; }
    var top = S.view.slice(0, 10);
    var words = t();
    el.searchResults.innerHTML = top.map(function (r) {
      var badge = (r[0] && r[0] === S.qNorm) ? words.tags.iata
        : (r[1] && r[1] === S.qNorm) ? words.tags.icao
        : (r[0] ? words.tags.iata : words.tags.icao);
      var code = r[0] || r[1] || '—';
      return '<button type="button" class="sr-row" data-k="' + r[12] + '">' +
        '<span class="code">' + esc(code) + '</span>' +
        '<span class="nm">' + esc(airportTitle(r)) + '</span>' +
        '<span class="lv">' + esc(badge) + '</span></button>';
    }).join('');
  }

  function renderCountries() {
    var words = t();
    var sel = el.countrySelect;
    var html = '<option value="">' + esc(words.allCountries) + '</option>';
    var top = Object.keys(S.countries).map(function (cc) {
      return { cc: cc, c: S.countries[cc] };
    }).filter(function (x) { return x.c.s > 0; })
      .sort(function (a, b) { return b.c.s - a.c.s; });
    top.forEach(function (x) {
      html += '<option value="' + x.cc + '">' + esc(countryName(x.cc) + ' (' + x.cc + ') · ' + x.c.s) + '</option>';
    });
    sel.innerHTML = html;
    sel.value = S.country;

    el.countryList.innerHTML = top.slice(0, 12).map(function (x) {
      return '<button type="button" class="unit-row" data-cc="' + x.cc + '">' +
        '<span class="code">' + x.cc + '</span>' +
        '<span class="nm">' + esc(countryName(x.cc)) + '</span>' +
        '<span class="cnt">' + fmt(x.c.s, 0) + '</span></button>';
    }).join('');
  }

  function renderLegend() {
    var words = t();
    var rows = CFG.TYPES.slice(0, 7).map(function (typ) {
      var label = (S.meta.typeNames[S.lang] && S.meta.typeNames[S.lang][typ]) || typ;
      return '<span class="lg-row"><i style="background:' + CFG.TYPE_COLORS[typ] + '"></i>' +
        esc(label) + '</span>';
    }).join('');
    el.legend.innerHTML = '<div class="lg-cap">' + esc(words.typeCap) + '</div>' + rows +
      '<div class="lg-note">' + esc(t().disclaimer) + '</div>';
  }

  /* ── 选中与双向联动 ───────────────────────────────────── */
  function setCountry(cc, move) {
    S.country = cc || '';
    el.countrySelect.value = S.country;
    var c = S.countries[S.country];
    applyFilter();
    if (c && c.bbox) {
      app.fitBounds(c.bbox, { withDetail: false, animate: !!move, maxZoom: 7 });
    }
  }

  function ensureRowVisible(r) {
    var idx = S.view.indexOf(r);
    if (idx < 0) return;
    while (idx >= S.renderN && S.renderN < S.view.length) S.renderN = Math.min(S.view.length, S.renderN + CFG.PAGE_SIZE);
    if (idx >= S.renderN) return;
    var row = el.resultList.querySelector('.res-row[data-k="' + r[12] + '"]');
    if (!row) renderResultList();
    row = el.resultList.querySelector('.res-row[data-k="' + r[12] + '"]');
    if (row && row.scrollIntoView) row.scrollIntoView({ block: 'nearest' });
  }

  function markRow(k) {
    Array.prototype.forEach.call(el.resultList.querySelectorAll('.res-row.active'), function (x) {
      x.classList.remove('active');
    });
    if (!k) return;
    var row = el.resultList.querySelector('.res-row[data-k="' + k + '"]');
    if (row) row.classList.add('active');
  }

  function selectAirport(r, move) {
    if (!r) return;
    S.sel = r;
    var feat = featureOf(r);
    app.map.getSource('sel').setData({ type: 'FeatureCollection', features: [feat] });
    try { app.map.setFeatureState({ source: 'ap', id: r[12] }, { selected: true }); } catch (_) {}
    app.map.setLayoutProperty('ap-glow', 'visibility', 'visible');
    app.map.setLayoutProperty('ap-sel', 'visibility', 'visible');

    var words = t();
    var codes = [r[0] ? ('IATA ' + r[0]) : '', r[1] ? ('ICAO ' + r[1]) : ''].filter(Boolean).join('  /  ') || r[12];
    el.dtRole.textContent = (r[9] ? 'SCHEDULED SERVICE' : 'AIRPORT') + ' · ' + (r[4] || '—');
    el.dtName.textContent = airportTitle(r);
    el.dtSub.textContent = [r[10] && r[10] !== r[2] ? r[10] : '', r[2], r[3], countryLabel(r)]
      .filter(Boolean).join(' · ');
    el.dtCode.textContent = codes;
    el.dtCodeLabel.textContent = words.iata + ' / ' + words.icao + ' · ' + words.copy;
    el.dtMeta.innerHTML =
      '<span><small>' + esc(words.coords) + '</small><b>' + esc(fmtCoord(r[6], r[7])) + '</b></span>' +
      '<span><small>' + esc(words.elev) + '</small><b>' + esc(fmtElev(r[8])) + '</b></span>' +
      '<span><small>' + esc(words.type) + '</small><b>' + esc(typeName(r[5])) + '</b></span>' +
      '<span><small>' + esc(words.scheduled) + '</small><b>' + esc(r[9] ? words.yes : words.no) + '</b></span>';

    el.dtDescLb.textContent = words.dataDate + ' · ' + S.meta.date;
    el.dtDesc.textContent = words.disclaimer + '。来源：' + S.meta.source;

    var links = [];
    if (S.countries[r[4]] && S.countries[r[4]].map) {
      links.push('<a class="dt-link" href="' + esc(S.countries[r[4]].map) + '" target="_top">' + esc(words.countryPage) + ' ›</a>');
    }
    var cc = r[4];
    if (cc === 'CN') links.push('<a class="dt-link" href="/learn/china-airport-codes" target="_top">' + esc(words.cnTable) + ' ›</a>');
    links.push('<a class="dt-link" href="/downloads/global-airports-2025" target="_top">' + esc(words.airportData) + ' ›</a>');
    el.dtFooter.innerHTML = links.join('');

    el.detail.hidden = false;
    app.setDetailOpen(true);
    markRow(r[12]);
    ensureRowVisible(r);
    app.collapseDrawer();
    try { history.replaceState(null, '', '#a/' + encodeURIComponent(r[0] || r[1] || r[12])); } catch (_) {}

    setLabels();
    app.pulse({ glowId: 'ap-glow', selId: 'ap-sel', baseWidth: 18, maxExtra: 8, duration: 1200 });
    if (move) {
      app.map.easeTo({ center: [r[7], r[6]], zoom: Math.max(app.map.getZoom(), 5.5), duration: 680 });
    }
  }

  function setSel(r) {
    if (S.sel) {
      try { app.map.setFeatureState({ source: 'ap', id: S.sel[12] }, { selected: false }); } catch (_) {}
    }
    S.sel = r || null;
    if (!r) {
      app.map.getSource('sel').setData(Thematic.EMPTY);
      app.map.setLayoutProperty('ap-glow', 'visibility', 'none');
      app.map.setLayoutProperty('ap-sel', 'visibility', 'none');
      el.detail.hidden = true;
      app.setDetailOpen(false);
      markRow('');
      try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
      setLabels();
      return;
    }
    selectAirport(r, false);
  }

  function goToCode(code) {
    var r = S.byCode[String(code).toUpperCase()];
    if (!r) return;
    // 若目标机场不在当前筛选内，切回全部数据并清空筛选，确保站内深链必达
    if (!passMode(r) || (S.country && r[4] !== S.country)) {
      var need = needsDataset(S.mode);
      var p = need.length ? Promise.all(need.map(loadDataset)) : Promise.resolve();
      p.then(function () {
        S.mode = 'all'; S.country = ''; S.q = ''; S.qNorm = '';
        el.searchInput.value = '';
        applyFilter();
        selectAirport(r, true);
      }).catch(function () {});
      return;
    }
    selectAirport(r, true);
  }

  /* 低缩放下相邻机场只隔几像素：命中框内取离指针最近的点位 */
  function pickNearest(point, pad) {
    var map = app.map;
    var p = pad === undefined ? 6 : pad;
    var box = p > 0 ? [[point.x - p, point.y - p], [point.x + p, point.y + p]] : [point.x, point.y];
    var list = map.queryRenderedFeatures(box, { layers: ['ap-pt'] });
    if (!list.length) return null;
    if (list.length === 1) return S.byKey[list[0].properties.k] ? list[0] : null;
    var best = null, bd = Infinity;
    for (var i = 0; i < list.length; i++) {
      var g = list[i].geometry;
      if (!g || g.type !== 'Point') continue;
      var pr = map.project(g.coordinates);
      var d = (pr.x - point.x) * (pr.x - point.x) + (pr.y - point.y) * (pr.y - point.y);
      if (d < bd && S.byKey[list[i].properties.k]) { bd = d; best = list[i]; }
    }
    return best;
  }

  /* ── 标注：仅标可见范围内的大型/中型机场，带 AABB 碰撞检测 ── */
  function setLabels() {
    if (!S.labelsOn || !S.features.length) { app.setLabels([]); return; }
    var map = app.map, z = map.getZoom();
    if (z < 2) { app.setLabels([]); return; }
    var bd = map.getBounds();
    var cands = [];
    for (var i = 0; i < S.view.length && cands.length < 220; i++) {
      var r = S.view[i];
      if (r[5] > 1 && z < 5) continue;
      var x = r[7], y = r[6];
      if (x < bd.getWest() || x > bd.getEast() || y < bd.getSouth() || y > bd.getNorth()) continue;
      cands.push({ r: r, x: x, y: y });
    }
    cands.sort(function (a, b) { return a.r[5] - b.r[5] || (b.r[9] - a.r[9]) || (a.r[0] ? 0 : 1) - (b.r[0] ? 0 : 1); });
    var boxes = [], items = [], FS = 11;
    var MAX = z < 4 ? 24 : (z < 6 ? 48 : 80);
    function hits(b) {
      for (var j = 0; j < boxes.length; j++) {
        var o = boxes[j];
        if (b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0) return true;
      }
      return false;
    }
    cands.forEach(function (c) {
      if (items.length >= MAX) return;
      var p = map.project([c.x, c.y]);
      var code = c.r[0] || c.r[1] || '';
      if (!code) return;
      var w = Math.max(code.length * FS * 0.8, 34) + 16;
      var h = FS * 2.5;
      var box = { x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y - h - 4, y1: p.y - 4 };
      if (hits(box)) return;
      boxes.push(box);
      items.push({
        text: airportTitle(c.r).slice(0, 22), sub: code,
        lng: c.x, lat: c.y, color: '#fda4af', active: S.sel === c.r
      });
    });
    app.setLabels(items);
  }

  function copyText(text, btn) {
    var flash = function (msg) {
      var old = btn.textContent; btn.textContent = msg;
      setTimeout(function () { btn.textContent = old; }, 1200);
    };
    var legacy = function () {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta); flash(ok ? t().copied : 'Copy');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { flash(t().copied); }, legacy);
    else legacy();
  }

  /* ── 事件绑定 ─────────────────────────────────────────── */
  function bind() {
    var map = app.map;
    map.on('mousemove', function (e) {
      var f = pickNearest(e.point, 6);
      if (!f) { map.getCanvas().style.cursor = ''; app.tooltip(null); return; }
      var r = S.byKey[f.properties.k];
      map.getCanvas().style.cursor = 'pointer';
      app.tooltip('<b>' + esc(airportTitle(r)) + '</b> <span style="color:#fda4af">' +
        esc(r[0] || r[1] || '') + '</span><br><span style="color:#9fb4cd">' +
        esc(countryLabel(r)) + ' · ' + esc(typeName(r[5])) + '</span>' +
        (r[8] != null ? '<br><span style="color:#64748b">' + esc(fmtElev(r[8])) + '</span>' : ''),
        e.point.x, e.point.y);
    });
    map.on('mouseleave', function () { app.tooltip(null); });
    map.on('click', function (e) {
      var f = pickNearest(e.point, 6);
      if (f) {
        app.collapseDrawer();
        selectAirport(S.byKey[f.properties.k], false);
      } else { setSel(null); }
    });
    map.on('idle', setLabels);
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSel(null); });

    var timer = 0;
    el.searchInput.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        S.q = el.searchInput.value.trim();
        S.qNorm = S.q.toUpperCase().replace(/[\s\-_]+/g, '');
        applyFilter();
      }, 120);
    });
    el.searchResults.addEventListener('click', function (e) {
      var b = e.target.closest('.sr-row'); if (!b) return;
      var r = S.byKey[b.dataset.k];
      if (r) selectAirport(r, true);
    });
    el.resultList.addEventListener('click', function (e) {
      if (e.target.id === 'btnMore') {
        S.renderN = Math.min(S.view.length, S.renderN + CFG.PAGE_SIZE);
        renderResultList();
        return;
      }
      var b = e.target.closest('.res-row'); if (!b) return;
      var r = S.byKey[b.dataset.k];
      if (r) selectAirport(r, true);
    });
    el.typeChips.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var mode = b.dataset.mode;
      var need = needsDataset(mode);
      Promise.all(need.map(loadDataset)).then(function () {
        S.mode = mode;
        applyFilter();
      }).catch(function () {});
    });
    el.countrySelect.addEventListener('change', function () { setCountry(this.value, true); });
    el.countryList.addEventListener('click', function (e) {
      var b = e.target.closest('.unit-row'); if (!b) return;
      app.collapseDrawer();
      setCountry(b.dataset.cc, true);
    });
    el.dtClose.addEventListener('click', function () { setSel(null); });
    el.dtCopy.addEventListener('click', function () { copyText(el.dtCode.textContent.replace(/\s*\/\s*/g, ' '), el.dtCopy); });

    var gear = el.panelGear, panel = el.panel;
    if (gear && panel) gear.addEventListener('click', function () { panel.classList.remove('closed'); gear.hidden = true; });
    if (el.panelClose && panel && gear) el.panelClose.addEventListener('click', function () { panel.classList.add('closed'); gear.hidden = false; });
    var ckLabel = document.getElementById('ckLabel');
    if (ckLabel) ckLabel.addEventListener('change', function () { S.labelsOn = !!ckLabel.checked; setLabels(); });
    var wasMobile = window.innerWidth <= 900;
    window.addEventListener('resize', function () {
      var now = window.innerWidth <= 900;
      if (now && !wasMobile && !el.detail.hidden) app.collapseDrawer();
      wasMobile = now;
    });
  }
})();
