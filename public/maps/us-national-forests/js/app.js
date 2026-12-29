/* 美国国家森林分布地图 · 应用逻辑
   数据（scripts/build_us_national_forests.py 生成，位于 data/）：
     meta.json        元数据、九大区中文/英文名称与配色、数据口径
     states.geojson   51 州/特区的简化边界（WGS84，复用站内美国行政区划数据）
     forests.geojson  112 个 USFS 现行行政管理单元边界与属性
   底图：自绘深色矢量 + 10° 经纬网（不加载任何境外第三方瓦片）。 */
(function () {
  'use strict';

  var CFG = window.USNF_CONFIG;
  var L = CFG.L;
  var ACRES_TO_KM2 = 0.0040468564224;
  var el = {};
  [
    'map', 'labels', 'intro', 'introBar', 'introBody', 'introBarText', 'btnBack', 'btnOverview', 'langEntry',
    'fUnits', 'fForests', 'fAcres', 'fStates', 'modeTabs', 'legend', 'regionChips',
    'stateSelect', 'searchInput', 'searchResults', 'unitList', 'btnMore', 'detail', 'dtClose',
    'dtSeal', 'dtRegionTag', 'dtName', 'dtNameEn', 'dtBadges', 'dtNote', 'dtFacts', 'dtStates',
    'dtLocate', 'dtShare', 'gear', 'settings', 'settingsClose', 'ckState', 'ckGrat', 'ckLabel', 'toast'
  ].forEach(function (id) { el[id] = document.getElementById(id); });

  var S = {
    lang: (window.__mapI18nLang === 'en' || window.__mapI18nLang === 'ja' || window.__mapI18nLang === 'ko')
      ? window.__mapI18nLang : 'zh',
    mode: 'region', region: '', state: '', q: '', sel: null, showAll: false,
    labelsOn: true, statesOn: true, gratOn: true,
    meta: null, forests: [], byId: {}, filtered: [], map: null, ready: false,
    lastHash: '', toastTimer: 0,
  };

  function t() { return L[S.lang] || L.zh; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n, d) {
    var v = Number(n);
    if (!isFinite(v)) return '—';
    var s = v.toFixed(d === undefined ? 0 : d);
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }
  function norm(s) {
    try { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase(); }
    catch (e) { return String(s == null ? '' : s).trim().toLowerCase(); }
  }
  function regionById(id) {
    if (!S.meta) return null;
    for (var i = 0; i < S.meta.regions.length; i++) if (S.meta.regions[i].id === id) return S.meta.regions[i];
    return null;
  }
  function regionLabel(r) { return r ? (CFG.namesOf(r, S.lang) || r.zh) : ''; }
  function forestTitle(p) {
    if (S.lang === 'zh') return p.name;
    return p.nameEn || p.name;
  }
  function forestSub(p) {
    return S.lang === 'zh' ? p.nameEn : p.name;
  }
  function kindLabel(kind) {
    var w = t();
    return ({ forest: w.kindForest, grassland: w.kindGrassland, scenic: w.kindScenic,
      recreation: w.kindRecreation, unit: w.kindUnit })[kind] || w.kindForest;
  }
  function stateName(st) {
    return S.lang === 'en' ? (st.nameEn || st.name) : st.name;
  }
  function noteOf(p) {
    if (S.lang === 'en') return p.noteEn || p.note;
    if (p.note) return p.note;
    return p.noteEn || '';
  }
  function acresText(acres) {
    var w = t();
    if (S.lang === 'en') return fmt(acres) + ' ' + w.acresUnit;
    // 中文/日文/韩文用「万英亩」更易读（1 万英亩 = 10k acres）
    return fmt(acres / 10000, 1) + ' 万英亩';
  }
  function km2Text(km2) {
    return fmt(km2) + ' ' + t().km2Unit;
  }
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(S.toastTimer);
    S.toastTimer = setTimeout(function () { el.toast.hidden = true; }, 2200);
  }

  /* ── 文案注入（data-t）───────────────────────────────────── */
  function applyLang() {
    var w = t();
    document.title = w.pageTitle;
    var nodes = document.querySelectorAll('[data-t]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-t');
      if (w[key] != null) nodes[i].textContent = w[key];
    }
    el.searchInput.placeholder = w.searchPh;
    el.btnBack.href = (S.lang === 'zh' ? '' : '/' + S.lang) + '/maps/us-national-forests';
    var nav = el.intro.querySelector('.intro-nav');
    if (nav && nav.children.length >= 2) {
      nav.children[0].href = (S.lang === 'zh' ? '' : '/' + S.lang) + '/maps/us-national-forests';
      nav.children[1].href = (S.lang === 'zh' ? '' : '/' + S.lang) + '/maps';
    }
    // 语言入口高亮当前语言
    var links = el.langEntry.querySelectorAll('a');
    var idx = { zh: 0, en: 1, ja: 2, ko: 3 }[S.lang];
    for (var j = 0; j < links.length; j++) links[j].classList.toggle('on', j === idx);
  }

  /* ── 数据加载 ────────────────────────────────────────────── */
  function getJSON(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(url + ' HTTP ' + r.status);
      return r.json();
    });
  }

  function graticule() {
    var feats = [];
    var x, y, c;
    for (x = -180; x <= -60; x += 10) {
      c = []; for (y = 10; y <= 80; y += 2) c.push([x, y]);
      feats.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: c } });
    }
    for (y = 10; y <= 80; y += 10) {
      c = []; for (x = -180; x <= -60; x += 2) c.push([x, y]);
      feats.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: c } });
    }
    return { type: 'FeatureCollection', features: feats };
  }

  function initMap(meta, states, forests) {
    window.USNF_REGION_COLORS = {};
    meta.regions.forEach(function (r) { window.USNF_REGION_COLORS[r.id] = r.color; });

    var style = {
      version: 8,
      name: 'US National Forests · dark thematic',
      sources: {
        grat: { type: 'geojson', data: graticule() },
        states: { type: 'geojson', data: states },
        forests: { type: 'geojson', data: forests },
      },
      layers: [
        { id: 'bg', type: 'background', paint: { 'background-color': '#070f1a' } },
        { id: 'grat', type: 'line', source: 'grat', paint: {
          'line-color': '#1d344b', 'line-width': 0.7, 'line-opacity': 0.55,
        } },
        { id: 'states-fill', type: 'fill', source: 'states', paint: {
          'fill-color': '#122235', 'fill-opacity': 0.92,
        } },
        { id: 'states-line', type: 'line', source: 'states', paint: {
          'line-color': '#3a5876', 'line-width': 0.85, 'line-opacity': 0.9,
        } },
        { id: 'forest-fill', type: 'fill', source: 'forests', paint: {
          'fill-color': colorExpr(), 'fill-opacity': ['case', ['==', ['get', 'id'], ''], 0.96, 0.74],
        } },
        { id: 'forest-line', type: 'line', source: 'forests', paint: {
          'line-color': ['case', ['==', ['get', 'id'], ''], '#ffffff', 'rgba(6,14,24,0.55)'],
          'line-width': ['case', ['==', ['get', 'id'], ''], 2.4, 0.55],
        } },
      ],
    };

    S.map = new maplibregl.Map({
      container: 'map',
      style: style,
      center: window.innerWidth <= 900 ? [-99.5, 38.5] : [-98.5, 39.2],
      zoom: window.innerWidth <= 900 ? 2.15 : 3.05,
      minZoom: 1.6,
      maxZoom: 10,
      attributionControl: false,
    });
    S.map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');

    S.map.on('load', function () {
      S.ready = true;
      updateMapFilter();
      updateLabels();
      parseHash(true);
    });
    S.map.on('move', updateLabels);
    S.map.on('resize', updateLabels);

    S.map.on('click', 'forest-fill', function (e) {
      if (!e.features || !e.features.length) return;
      select(e.features[0].properties.id, true);
    });
    S.map.on('mouseenter', 'forest-fill', function () { S.map.getCanvas().style.cursor = 'pointer'; });
    S.map.on('mouseleave', 'forest-fill', function () { S.map.getCanvas().style.cursor = ''; });
    S.map.on('click', function (e) {
      if (!S.map.getLayer('forest-fill')) return;
      var hits = S.map.queryRenderedFeatures(e.point, { layers: ['forest-fill'] });
      if (!hits.length && S.sel) select(null, false);
    });
  }

  function colorExpr() {
    if (S.mode === 'area') {
      var expr = ['step', ['get', 'acres']];
      CFG.AREA_BINS.forEach(function (b, i) {
        expr.push(b.color);
        if (i < CFG.AREA_BINS.length - 1) expr.push(b.max);
      });
      return expr;
    }
    var out = ['get', 'region'];
    var mapExpr = ['match', out];
    S.meta.regions.forEach(function (r) { mapExpr.push(r.id, r.color); });
    mapExpr.push('#4FA8D8');
    return mapExpr;
  }

  function updateMapStyle() {
    if (!S.ready) return;
    S.map.setPaintProperty('forest-fill', 'fill-color', colorExpr());
  }

  function mapFilterExpr() {
    var f = ['all'];
    if (S.region) f.push(['==', ['get', 'region'], S.region]);
    if (S.state) f.push(['in', S.state, ['get', 'stateIsos']]);
    if (S.q) f.push(['in', ['get', 'id'], ['literal', S.filtered.map(function (p) { return p.id; })]]);
    return f.length > 1 ? f : null;
  }

  function updateMapFilter() {
    if (!S.ready) return;
    S.map.setFilter('forest-fill', mapFilterExpr());
    S.map.setFilter('forest-line', mapFilterExpr());
  }

  /* ── 筛选与匹配 ──────────────────────────────────────────── */
  function matchScore(p, q) {
    var nameZh = norm(p.name), nameEn = norm(p.nameEn), id = norm(p.id);
    var r = regionById(p.region);
    var rZh = norm(r ? r.zh : ''), rEn = norm(r ? r.en : '');
    var st = p.states.map(function (s) { return norm(s.name) + ' ' + norm(s.nameEn) + ' ' + norm(s.iso); }).join(' ');
    if (!q) return 1;
    if (nameZh === q || nameEn === q || id === q) return 100;
    if (nameZh.indexOf(q) === 0 || nameEn.indexOf(q) === 0) return 70;
    if (nameZh.indexOf(q) >= 0 || nameEn.indexOf(q) >= 0 || id.indexOf(q) === 0) return 40;
    if (st.indexOf(q) >= 0 || rZh.indexOf(q) >= 0 || rEn.indexOf(q) >= 0) return 15;
    return 0;
  }

  function computeFiltered() {
    var q = norm(S.q);
    var list = [];
    for (var i = 0; i < S.forests.length; i++) {
      var p = S.forests[i].properties;
      if (S.region && p.region !== S.region) continue;
      if (S.state && p.stateIsos.indexOf(S.state) < 0) continue;
      var score = matchScore(p, q);
      if (q && !score) continue;
      p._score = score;
      list.push(p);
    }
    if (q) list.sort(function (a, b) { return (b._score - a._score) || (b.acres - a.acres); });
    else list.sort(function (a, b) { return b.acres - a.acres; });
    S.filtered = list;
  }

  /* ── UI 渲染 ─────────────────────────────────────────────── */
  function renderFacts() {
    var m = S.meta;
    el.fUnits.textContent = fmt(m.unitCount);
    el.fForests.textContent = fmt(m.forestCount) + (S.lang === 'zh' ? ' 座' : '');
    el.fAcres.textContent = S.lang === 'en'
      ? (m.totalAcres / 1e6).toFixed(1)
      : (m.totalAcres / 1e8).toFixed(2);
    el.fStates.textContent = fmt(m.stateCount);
  }

  function renderLegend() {
    var w = t(), html = [];
    if (S.mode === 'region') {
      html.push('<div class="lg-title">' + esc(w.legendTitle) + '</div><div class="lg-grid">');
      S.meta.regions.forEach(function (r) {
        html.push('<button type="button" class="lg-item' + (S.region === r.id ? ' on' : '') + '" data-region="' + r.id + '">'
          + '<i style="background:' + r.color + '"></i><span>' + esc(regionLabel(r)) + '</span><em>' + r.count + '</em></button>');
      });
      html.push('</div>');
      if (S.region) {
        var rr = regionById(S.region);
        html.push('<p class="lg-desc">' + esc(S.lang === 'en' ? rr.descEn : rr.desc) + '</p>');
      }
    } else {
      html.push('<div class="lg-title">' + esc(w.legendTitle) + '</div><div class="lg-bins">');
      CFG.AREA_BINS.forEach(function (b) {
        html.push('<div class="lg-bin"><i style="background:' + b.color + '"></i><span>' + esc(b[S.lang] || b.zh) + '</span></div>');
      });
      html.push('</div>');
    }
    el.legend.innerHTML = html.join('');
    var btns = el.legend.querySelectorAll('[data-region]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var id = this.getAttribute('data-region');
        S.region = (S.region === id) ? '' : id;
        syncChips();
        refresh();
      });
    }
  }

  function renderRegionChips() {
    var w = t(), html = ['<button type="button" class="chip' + (!S.region ? ' active' : '') + '" data-region="">' + esc(w.allRegions) + '</button>'];
    S.meta.regions.forEach(function (r) {
      html.push('<button type="button" class="chip' + (S.region === r.id ? ' active' : '') + '" data-region="' + r.id + '">'
        + '<i style="background:' + r.color + '"></i>' + esc(regionLabel(r)) + '</button>');
    });
    el.regionChips.innerHTML = html.join('');
    var btns = el.regionChips.querySelectorAll('[data-region]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        S.region = this.getAttribute('data-region');
        syncChips();
        refresh();
      });
    }
  }

  function syncChips() {
    var btns = el.regionChips.querySelectorAll('[data-region]');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('active', btns[i].getAttribute('data-region') === S.region);
    var tabs = el.modeTabs.querySelectorAll('[data-mode]');
    for (var j = 0; j < tabs.length; j++) tabs[j].classList.toggle('active', tabs[j].getAttribute('data-mode') === S.mode);
  }

  function renderStateSelect() {
    var w = t();
    var states = [];
    var seen = {};
    S.forests.forEach(function (f) {
      f.properties.states.forEach(function (s) {
        if (!seen[s.iso]) { seen[s.iso] = s; states.push(s); }
      });
    });
    states.sort(function (a, b) { return stateName(a).localeCompare(stateName(b), S.lang === 'en' ? 'en' : 'zh-Hans-CN'); });
    var html = ['<option value="">' + esc(w.allStates) + '</option>'];
    states.forEach(function (s) {
      html.push('<option value="' + esc(s.iso) + '">' + esc(stateName(s)) + '</option>');
    });
    el.stateSelect.innerHTML = html.join('');
    el.stateSelect.value = S.state;
  }

  function unitRow(p, idx) {
    var r = regionById(p.region);
    var active = S.sel === p.id ? ' active' : '';
    return '<button type="button" class="unit-row' + active + '" data-id="' + esc(p.id) + '">'
      + '<span class="u-rank">' + (idx + 1) + '</span>'
      + '<span class="u-dot" style="background:' + (r ? r.color : '#fff') + '"></span>'
      + '<span class="u-main"><b>' + esc(forestTitle(p)) + '</b><small>' + esc(regionLabel(r)) + '</small></span>'
      + '<span class="u-val">' + fmt(p.acres / 10000, 1) + '</span>'
      + '</button>';
  }

  function renderUnitList() {
    var w = t(), list = S.filtered;
    var limit = S.showAll ? list.length : 18;
    var html = [];
    for (var i = 0; i < Math.min(limit, list.length); i++) html.push(unitRow(list[i], i));
    if (!list.length) html.push('<p class="empty">' + esc(w.noResult) + '</p>');
    el.unitList.innerHTML = html.join('');
    el.btnMore.hidden = list.length <= 18;
    el.btnMore.textContent = S.showAll ? w.listLess : w.listMore.replace('{n}', list.length);
    var rows = el.unitList.querySelectorAll('[data-id]');
    for (var j = 0; j < rows.length; j++) {
      rows[j].addEventListener('click', function () { select(this.getAttribute('data-id'), true); });
    }
  }

  function renderSearchResults() {
    var q = norm(S.q);
    var box = el.searchResults;
    if (!q) { box.innerHTML = ''; box.hidden = true; return; }
    var list = S.filtered.slice(0, 8);
    var html = [];
    list.forEach(function (p) {
      html.push('<button type="button" class="sr-row" data-id="' + esc(p.id) + '">'
        + '<span><b>' + esc(forestTitle(p)) + '</b><small>' + esc(p.nameEn) + '</small></span>'
        + '<em>' + esc(regionLabel(regionById(p.region))) + '</em></button>');
    });
    if (!list.length) html.push('<p class="empty">' + esc(t().noResult) + '</p>');
    box.innerHTML = html.join('');
    box.hidden = false;
    var rows = box.querySelectorAll('[data-id]');
    for (var i = 0; i < rows.length; i++) {
      rows[i].addEventListener('click', function () { select(this.getAttribute('data-id'), true); hideSearchResults(); });
    }
  }

  function hideSearchResults() { el.searchResults.hidden = true; }

  function refresh() {
    computeFiltered();
    updateMapFilter();
    renderLegend();
    renderUnitList();
    renderSearchResults();
    updateLabels();
  }

  /* ── 选中与详情卡 ────────────────────────────────────────── */
  function select(id, fly) {
    S.sel = id || null;
    var p = S.sel ? S.byId[S.sel] : null;
    if (S.ready) {
      S.map.setPaintProperty('forest-fill', 'fill-opacity',
        ['case', ['==', ['get', 'id'], S.sel || ''], 0.96, 0.74]);
      S.map.setPaintProperty('forest-line', 'line-color',
        ['case', ['==', ['get', 'id'], S.sel || ''], '#ffffff', 'rgba(6,14,24,0.55)']);
      S.map.setPaintProperty('forest-line', 'line-width',
        ['case', ['==', ['get', 'id'], S.sel || ''], 2.4, 0.55]);
    }
    if (!p) {
      el.detail.hidden = true;
      writeHash();
      renderUnitList();
      updateLabels();
      return;
    }
    renderDetail(p.properties);
    el.detail.hidden = false;
    if (fly) flyTo(p.properties);
    writeHash();
    renderUnitList();
    updateLabels();
  }

  function flyTo(p) {
    if (!S.ready) return;
    var b = p.bbox;
    var pad = { top: 70, bottom: 70, left: window.innerWidth <= 900 ? 24 : 395, right: el.detail.hidden ? 40 : (window.innerWidth <= 900 ? 24 : 370) };
    try {
      S.map.fitBounds([[b[0], b[1]], [b[2], b[3]]], { padding: pad, duration: 750, maxZoom: 9.2 });
    } catch (e) {
      S.map.easeTo({ center: p.label, zoom: 6.5, duration: 750 });
    }
  }

  function renderDetail(p) {
    var w = t(), r = regionById(p.region);
    el.dtSeal.textContent = (p.id || 'US').slice(-2).toUpperCase();
    el.dtRegionTag.textContent = regionLabel(r) + ' · ' + (r ? r.en : '');
    el.dtName.textContent = forestTitle(p);
    el.dtNameEn.textContent = forestSub(p);
    el.dtBadges.innerHTML = '<span class="badge" style="--c:' + (r ? r.color : '#fff') + '">' + esc(regionLabel(r)) + '</span>'
      + '<span class="badge ghost">' + esc(kindLabel(p.kind)) + '</span>';
    var note = noteOf(p);
    el.dtNote.hidden = !note;
    el.dtNote.textContent = note;
    el.dtFacts.innerHTML = ''
      + '<div><dt>' + esc(w.dtArea) + '</dt><dd>' + esc(acresText(p.acres)) + '</dd></div>'
      + '<div><dt>' + esc(w.dtKm2) + '</dt><dd>' + esc(km2Text(p.km2)) + '</dd></div>'
      + '<div><dt>' + esc(w.dtRank) + '</dt><dd>' + esc(w.rankUnit.replace('{n}', fmt(p.rank))) + ' / ' + fmt(S.meta.unitCount) + '</dd></div>'
      + '<div><dt>' + esc(w.dtRegion) + '</dt><dd>' + esc(regionLabel(r)) + '</dd></div>';
    el.dtStates.innerHTML = p.states.map(function (s, i) {
      var share = i === 0 && p.states.length > 1 ? w.stateShare.replace('{p}', Math.round(s.share * 100)) : '';
      return '<span class="st-chip">' + esc(stateName(s)) + (share ? '<em>' + esc(share) + '</em>' : '') + '</span>';
    }).join('');
  }

  /* ── 地图 HTML 标注 ──────────────────────────────────────── */
  function updateLabels() {
    if (!S.map || !S.ready) return;
    if (!S.labelsOn) { el.labels.innerHTML = ''; return; }
    var zoom = S.map.getZoom();
    var minAcres = zoom < 3.4 ? 3500000 : (zoom < 4.6 ? 1800000 : (zoom < 6 ? 600000 : 0));
    var maxLabels = zoom < 3.4 ? 12 : (zoom < 4.6 ? 22 : 40);
    var allow = S.filtered.filter(function (p) { return p.acres >= minAcres; }).slice(0, maxLabels);
    if (S.sel && S.byId[S.sel]) {
      var selProps = S.byId[S.sel].properties;
      if (allow.indexOf(selProps) < 0) allow.unshift(selProps);
    }
    var detailOpen = !el.detail.hidden;
    var leftPad = window.innerWidth <= 900 ? 90 : 378;
    var rightPad = (detailOpen && window.innerWidth > 900)
      ? window.innerWidth - 366 : (window.innerWidth <= 900 ? window.innerWidth - 90 : window.innerWidth);
    var html = [];
    var boxes = [];
    allow.forEach(function (p) {
      var pt = S.map.project(p.label);
      if (pt.x < leftPad || pt.x > rightPad || pt.y < 10 || pt.y > window.innerHeight - 10) return;
      var title = forestTitle(p);
      var active = S.sel === p.id;
      // 估算标签矩形做简单碰撞规避，优先保留面积更大的森林与选中项
      var w = (S.lang === 'en' ? title.length * 6.4 : title.length * 12.2) + 24;
      var h = 24;
      var box = [pt.x - w / 2, pt.y - h / 2, pt.x + w / 2, pt.y + h / 2];
      if (!active && boxes.some(function (b) {
        return box[0] < b[2] + 4 && box[2] > b[0] - 4 && box[1] < b[3] + 3 && box[3] > b[1] - 3;
      })) return;
      boxes.push(box);
      var r = regionById(p.region);
      html.push('<span class="tlabel' + (active ? ' is-active' : '') + '" style="left:' + pt.x.toFixed(1)
        + 'px;top:' + pt.y.toFixed(1) + 'px;--c:' + (r ? r.color : '#fff') + '">'
        + esc(title) + '</span>');
    });
    el.labels.innerHTML = html.join('');
  }

  /* ── 深链 ────────────────────────────────────────────────── */
  function writeHash() {
    var h = S.sel ? '#f=' + encodeURIComponent(S.sel) : '';
    if (location.hash !== h) {
      S.lastHash = h;
      history.replaceState(null, '', location.pathname + location.search + h);
    }
  }

  function parseHash(initial) {
    var h = location.hash || '';
    if (h === S.lastHash && !initial) return;
    S.lastHash = h;
    var m = /f=([A-Za-z0-9_-]+)/.exec(h);
    var id = m ? decodeURIComponent(m[1]) : null;
    if (id && S.byId[id]) {
      select(id, true);
    } else if (initial && S.sel) {
      select(null, false);
    }
  }

  /* ── 事件绑定 ────────────────────────────────────────────── */
  function bindEvents() {
    var w = t();
    el.introBar.addEventListener('click', toggleIntro);
    el.introBar.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleIntro(); } });
    el.btnOverview.addEventListener('click', function () {
      if (!S.ready) return;
      S.map.fitBounds([[-168, 17], [-65, 71]], { padding: { left: window.innerWidth <= 900 ? 20 : 390, right: 40, top: 40, bottom: 60 }, duration: 800 });
    });
    var tabs = el.modeTabs.querySelectorAll('[data-mode]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        S.mode = this.getAttribute('data-mode');
        syncChips();
        updateMapStyle();
        renderLegend();
      });
    }
    el.stateSelect.addEventListener('change', function () { S.state = this.value; refresh(); });
    el.searchInput.addEventListener('input', function () { S.q = this.value; refresh(); });
    el.searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && S.filtered.length) { select(S.filtered[0].id, true); hideSearchResults(); this.blur(); }
      if (e.key === 'Escape') { hideSearchResults(); this.blur(); }
    });
    el.btnMore.addEventListener('click', function () { S.showAll = !S.showAll; renderUnitList(); });
    el.dtClose.addEventListener('click', function () { select(null, false); });
    el.dtLocate.addEventListener('click', function () { if (S.sel) flyTo(S.byId[S.sel].properties); });
    el.dtShare.addEventListener('click', function () {
      var url = location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { toast(t().dtCopied); }, function () { toast(t().dtShareFail); });
      } else { toast(t().dtShareFail); }
    });
    el.gear.addEventListener('click', function () { el.settings.hidden = !el.settings.hidden; });
    el.settingsClose.addEventListener('click', function () { el.settings.hidden = true; });
    el.ckState.addEventListener('change', function () {
      S.statesOn = this.checked;
      if (S.ready) S.map.setLayoutProperty('states-line', 'visibility', S.statesOn ? 'visible' : 'none');
    });
    el.ckGrat.addEventListener('change', function () {
      S.gratOn = this.checked;
      if (S.ready) S.map.setLayoutProperty('grat', 'visibility', S.gratOn ? 'visible' : 'none');
    });
    el.ckLabel.addEventListener('change', function () { S.labelsOn = this.checked; updateLabels(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && S.sel) select(null, false); });
    window.addEventListener('hashchange', function () { parseHash(false); });
  }

  function toggleIntro() {
    var collapsed = el.intro.classList.toggle('collapsed');
    el.introBar.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    el.introBarText.textContent = collapsed ? t().expand : t().collapse;
    setTimeout(updateLabels, 260);
  }

  /* ── 启动 ────────────────────────────────────────────────── */
  applyLang();
  bindEvents();
  Promise.all([getJSON('data/meta.json'), getJSON('data/states.geojson'), getJSON('data/forests.geojson')])
    .then(function (res) {
      S.meta = res[0];
      S.forests = res[2].features;
      S.forests.forEach(function (p) { S.byId[p.properties.id] = p; });
      renderFacts();
      renderStateSelect();
      syncChips();
      renderLegend();
      renderRegionChips();
      refresh();
      initMap(res[0], res[1], res[2]);
      if (window.innerWidth <= 900) toggleIntro();
    })
    .catch(function (err) {
      console.error('[us-national-forests]', err);
      el.unitList.innerHTML = '<p class="empty">' + esc(t().loadErr) + '</p>';
    });
})();
