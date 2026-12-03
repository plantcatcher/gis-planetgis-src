/* 中国历代都城变迁地图 · cn-ancient-capitals
   43 段「政权 + 都城 + 起止年」记录，16 座古都；
   时间轴拖动 / 播放，只看该年存在的都城（并立政权同期并存）；
   搜索朝代 / 古都 / 今址 → 定位 → 详情卡给建都时长与同城政权；
   #c/城市 或 #d/政权代码 可分享。

   数据由 scripts/maps/build_ancient_capitals.py 生成 data/capitals.json。
   边界沿用 /maps/_shared/china-provinces.json（含台湾省与九段线）。 */
(function () {
  'use strict';

  var fmt = Thematic.fmt, esc = Thematic.esc;
  var el = {
    tlSlider: document.getElementById('tl-slider'),
    tlYear: document.getElementById('tl-year'),
    tlCum: document.getElementById('tl-cum'),
    tlPlay: document.getElementById('tl-play')
  };

  ['fCity', 'fProv', 'fKind', 'searchInput', 'searchResults', 'unitList',
   'detail', 'dtLevel', 'dtName', 'dtSub', 'dtFlowerBox', 'dtFlowerLabel', 'dtFlower',
   'dtListLabel', 'flowerList', 'dtFooter', 'flowerLegend', 'introBarText'].forEach(function (id) {
    el[id] = document.getElementById(id);
  });

  var MIN_YEAR = -2070;
  var MAX_YEAR = 1912;
  var ALL_YEAR = 1913;          /* 滑块最右一档：全览，显示所有都城 */
  var PLAY_STEP = 25;           /* 播放步长：25 年 */

  var S = {
    data: null,
    capById: {}, cityById: {}, eraById: {}, byCity: {}, byEra: {},
    visible: [], year: ALL_YEAR,
    sel: null, selStateId: null,
    playing: false, timer: null
  };

  /* 缩放分级标注：4 级起朝代+古都；6 级加今址；7 级加起止年。 */
  var LABEL_TIERS = { PROV: 4, CITY: 6, FULL: 7 };

  /* 政治中心迁移大势线：西安 → 洛阳 → 开封 → 杭州 → 南京 → 北京。 */
  var ROUTE_CITIES = ['西安', '洛阳', '开封', '杭州', '南京', '北京'];

  function plainFeature(f) {
    var p = {};
    for (var k in f.properties) if (Object.prototype.hasOwnProperty.call(f.properties, k)) p[k] = f.properties[k];
    return { type: 'Feature', properties: p, geometry: f.geometry };
  }

  function fmtYear(y) {
    return y < 0 ? '前 ' + (-y) + ' 年' : y + ' 年';
  }

  function eraName(id) {
    var e = S.eraById[id];
    return e ? e.name : id;
  }

  function eraColor(id) {
    var e = S.eraById[id];
    return e ? e.color : '#94a3b8';
  }

  var app = Thematic.create({
    slug: 'cn-ancient-capitals',
    view: { center: [108, 35], zoom: 3.9, minZoom: 3, maxZoom: 11 },
    bounds: [73, 17, 136, 54.5],
    boundsMobile: [82, 19, 127, 50],
    extent: [72, 16, 138, 56],
    graticuleStep: 2,
    imgPaint: {
      'raster-brightness-max': 0.58, 'raster-brightness-min': 0.05,
      'raster-saturation': -0.4, 'raster-contrast': 0.06
    },
    province: false,
    sources: {
      provs: { data: '/maps/_shared/china-provinces.json', promoteId: 'adcode' },
      route: { data: Thematic.EMPTY, promoteId: 'id' },
      caps: { data: Thematic.EMPTY, promoteId: 'id' },
      sel: { data: Thematic.EMPTY, promoteId: 'id' }
    },
    layers: [
      { id: 'prov-fill', type: 'fill', source: 'provs',
        paint: { 'fill-color': '#d7bb8c', 'fill-opacity': 0.40 } },
      { id: 'prov-line', type: 'line', source: 'provs',
        paint: { 'line-color': '#8a6a3f', 'line-width': 1.1, 'line-opacity': 0.58 } },
      { id: 'route-halo', type: 'line', source: 'route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#c08a3e', 'line-width': 5, 'line-opacity': 0.14, 'line-blur': 5 } },
      { id: 'route-line', type: 'line', source: 'route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#8a5a1f', 'line-width': 1.3, 'line-opacity': 0.6, 'line-dasharray': [3, 2] } },
      { id: 'cap-halo', type: 'circle', source: 'caps',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, ['*', 1.5, ['get', 'r']],
                   6, ['*', 2.4, ['get', 'r']], 10, ['*', 3.6, ['get', 'r']]],
                 'circle-color': ['get', 'color'], 'circle-opacity': 0.18, 'circle-blur': 0.8 } },
      { id: 'cap-ring', type: 'circle', source: 'caps',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, ['get', 'r'],
                   6, ['*', 1.6, ['get', 'r']], 10, ['*', 2.4, ['get', 'r']]],
                 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': ['get', 'color'],
                 'circle-stroke-width': 1.8 } },
      { id: 'cap-core', type: 'circle', source: 'caps',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 1.6, 6, 2.4, 10, 3.6],
                 'circle-color': ['get', 'color'], 'circle-opacity': 0.95,
                 'circle-stroke-color': '#4a3520', 'circle-stroke-width': 0.8 } },
      { id: 'sel-ring', type: 'circle', source: 'sel', layout: { visibility: 'none' },
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 9, 5, 13, 7, 18, 10, 25],
                 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#3f2a12', 'circle-stroke-width': 2.2 } }
    ],
    onReady: boot,
    onOverview: function () { setSel(null); app.fitAll({ animate: true }); },
    onClose: function () { setSel(null); app.fitAll({ animate: true }); }
  });

  var INK = {
    paper: { fill: '#d7bb8c', fillOp: 0.40, line: '#8a6a3f', lineOp: 0.58,
             grid: '#9a7b4e', gridOp: 0.22, route: '#8a5a1f', halo: '#c08a3e' },
    dark:  { fill: '#16324f', fillOp: 0.08, line: '#8fb4d8', lineOp: 0.34,
             grid: '#7fa4cc', gridOp: 0.16, route: '#fbbf24', halo: '#fbbf24' }
  };

  /* ── 羊皮纸底纹 ───────────────────────────────────────────
     程序生成 640×640 纹理写进 background-pattern：纸色底 + 短纤维 + 逐像素颗粒。
     纤维只画在纹理内部，四边留空，平铺时不出现接缝线。 */
  var PAPER_COLOR = '#ece0c6';

  function paperImage() {
    var size = 640;
    var cv = document.createElement('canvas');
    cv.width = cv.height = size;
    var g = cv.getContext('2d');
    g.fillStyle = PAPER_COLOR;
    g.fillRect(0, 0, size, size);
    var i, x, y, len, a;
    for (i = 0; i < 3000; i++) {
      x = 12 + Math.random() * (size - 24);
      y = 12 + Math.random() * (size - 24);
      len = 3 + Math.random() * 14;
      a = (Math.random() * 0.16 - 0.08);   /* 纤维角度：接近横向，略有偏斜 */
      g.strokeStyle = Math.random() < 0.58 ? 'rgba(150,110,62,0.085)' : 'rgba(255,252,240,0.17)';
      g.lineWidth = Math.random() < 0.86 ? 1 : 2;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + len * Math.cos(a), y + len * Math.sin(a));
      g.stroke();
    }
    var img = g.getImageData(0, 0, size, size), p = img.data, n;
    for (i = 0; i < p.length; i += 4) {
      n = (Math.random() * 16 - 8) | 0;
      p[i] = Math.max(0, Math.min(255, p[i] + n));
      p[i + 1] = Math.max(0, Math.min(255, p[i + 1] + n));
      p[i + 2] = Math.max(0, Math.min(255, p[i + 2] + n - 2));
    }
    return img;
  }

  function paintBasemap(mode) {
    var map = app.map, ink = mode === 'parchment' ? INK.paper : INK.dark;
    function set(layer, prop, val) {
      try { map.setPaintProperty(layer, prop, val); } catch (_) {}
    }
    set('prov-fill', 'fill-color', ink.fill);
    set('prov-fill', 'fill-opacity', ink.fillOp);
    set('prov-line', 'line-color', ink.line);
    set('prov-line', 'line-opacity', ink.lineOp);
    set('grat', 'line-color', ink.grid);
    set('grat', 'line-opacity', ink.gridOp);
    set('route-line', 'line-color', ink.route);
    set('route-halo', 'line-color', ink.halo);
  }

  /* 引擎 setBasemap 只切 raster 层；纸底要关掉 raster，再由 CSS 切标注配色。 */
  function setBasemap(mode) {
    app.setBasemap(mode);
    document.body.classList.toggle('bm-paper', mode === 'parchment');
    document.body.classList.toggle('bm-img', mode === 'img');
    document.body.classList.toggle('bm-vec', mode === 'vec');
    paintBasemap(mode);
  }

  function initPaper() {
    var map = app.map;
    try {
      if (!map.hasImage('paper-tex')) map.addImage('paper-tex', paperImage(), { pixelRatio: 1 });
      map.setPaintProperty('bg', 'background-color', PAPER_COLOR);
      map.setPaintProperty('bg', 'background-pattern', 'paper-tex');
    } catch (_) {}
    var bm = document.querySelector('input[name="basemap"]:checked');
    setBasemap(bm ? bm.value : 'parchment');
    var radios = document.querySelectorAll('input[name="basemap"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener('change', function () { setBasemap(this.value); });
    }
  }

  function boot() {
    initPaper();
    fetch('data/capitals.json').then(function (r) { return r.json(); }).then(function (d) {
      S.data = d;
      d.eras.forEach(function (e) { S.eraById[e.id] = e; S.byEra[e.id] = []; });

      /* 城市场景：按累计建都时长定环半径，√ 映射保证面积正比。 */
      var maxYears = Math.max.apply(null, d.cities.map(function (c) { return c.totalYears; }));
      d.cities.forEach(function (c) {
        c.r = 2.6 + Math.sqrt(c.totalYears / maxYears) * 6.2;
        S.cityById[c.city] = c;
        S.byCity[c.city] = [];
      });

      var feats = [];
      d.capitals.forEach(function (c) {
        var city = S.cityById[c.city];
        var f = {
          type: 'Feature',
          properties: {
            id: c.id, dynasty: c.dynasty, capital: c.capital, city: c.city,
            start: c.start, end: c.end, years: c.years, era: c.era,
            category: c.category, note: c.note, label: c.label,
            color: eraColor(c.era), r: city ? city.r : 3, coordApprox: c.coordApprox
          },
          geometry: { type: 'Point', coordinates: [c.lng, c.lat] }
        };
        feats.push(f);
        S.capById[c.id] = f;
        S.byCity[c.city].push(f);
        S.byEra[c.era].push(f);
      });
      app.map.getSource('caps').setData({ type: 'FeatureCollection', features: feats });

      /* 迁移大势线。 */
      var coords = ROUTE_CITIES.map(function (n) {
        var c = S.cityById[n];
        return c ? [c.lng, c.lat] : null;
      }).filter(Boolean);
      if (coords.length > 1) {
        app.map.getSource('route').setData({ type: 'FeatureCollection', features: [
          { type: 'Feature', properties: { id: 'route' },
            geometry: { type: 'LineString', coordinates: coords } }
        ] });
      }

      el.fCity.textContent = fmt(d.capitals.length, 0);
      el.fProv.textContent = fmt(d.cities.length, 0);
      el.fKind.textContent = fmt(d.eras.length, 0);

      renderRank();
      renderList();
      bind();
      bindPanel();
      bindSearch();
      bindTimeline();
      app.fitAll({ animate: false });
      app.map.on('zoom', syncLabels);
      setYear(ALL_YEAR);
      window.__cnAncientCapitalsReady = true;

      /* hash 恢复：#c/城市 或 #d/政权代码 */
      var m = location.hash.match(/^#([cd])\/(.+)$/);
      if (m) {
        var v = decodeURIComponent(m[2]);
        if (m[1] === 'c' && S.cityById[v]) selectCity(v);
        else if (m[1] === 'd' && S.capById[v]) selectCap(S.capById[v]);
      }
      window.addEventListener('hashchange', function () {
        var h = location.hash.match(/^#([cd])\/(.+)$/);
        if (!h) { if (S.sel) { setSel(null); app.fitAll({ animate: true }); } return; }
        var x = decodeURIComponent(h[2]);
        if (h[1] === 'c' && S.cityById[x] && (!S.sel || S.sel.properties.city !== x)) selectCity(x);
        else if (h[1] === 'd' && S.capById[x] && (!S.sel || S.sel.properties.id !== x)) selectCap(S.capById[x]);
      });
    }).catch(function (err) {
      console.error('[cn-ancient-capitals] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  /* ── 时间轴 ── */
  function applyFilter() {
    if (!S.data) return;
    var map = app.map;
    var f = S.year === ALL_YEAR ? null
      : ['all', ['<=', ['get', 'start'], S.year], ['>=', ['get', 'end'], S.year]];
    ['cap-halo', 'cap-ring', 'cap-core'].forEach(function (id) { map.setFilter(id, f); });
    S.visible = f ? S.data.capitals.filter(function (c) {
      return c.start <= S.year && c.end >= S.year;
    }) : S.data.capitals.slice();
    syncLabels();
  }

  function setYear(y) {
    S.year = Math.max(MIN_YEAR, Math.min(ALL_YEAR, Number(y)));
    el.tlSlider.value = S.year;
    applyFilter();
    if (S.year === ALL_YEAR) {
      el.tlYear.textContent = '全览';
      el.tlCum.innerHTML = '前 2070 — 1912 · 共 <b>' + S.data.capitals.length + '</b> 段';
    } else {
      el.tlYear.textContent = fmtYear(S.year);
      el.tlCum.innerHTML = '当朝 <b>' + S.visible.length + '</b> 处都城';
    }
  }

  function stopPlay() {
    S.playing = false;
    if (S.timer) clearInterval(S.timer);
    S.timer = null;
    el.tlPlay.classList.remove('playing');
    el.tlPlay.textContent = '▶';
  }

  function startPlay() {
    if (S.year >= MAX_YEAR) setYear(MIN_YEAR);
    S.playing = true;
    el.tlPlay.classList.add('playing');
    el.tlPlay.textContent = '⏸';
    S.timer = setInterval(function () {
      if (S.year >= MAX_YEAR) { setYear(ALL_YEAR); stopPlay(); return; }
      var next = Math.min(MAX_YEAR, S.year + PLAY_STEP);
      setYear(next);
    }, 140);
  }

  function bindTimeline() {
    el.tlSlider.addEventListener('input', function () { stopPlay(); setYear(el.tlSlider.value); });
    el.tlPlay.addEventListener('click', function () { if (S.playing) stopPlay(); else startPlay(); });
  }

  /* ── 标注 ── */
  function visibleFeatures() {
    if (S.year === ALL_YEAR) return S.data.capitals.map(function (c) { return S.capById[c.id]; });
    return S.visible.map(function (c) { return S.capById[c.id]; });
  }

  function syncLabels() {
    if (!S.data) return;
    var z = app.map.getZoom();
    if (z < LABEL_TIERS.PROV) { app.setLabels([]); return; }

    /* 全览：同一城建都多次，坐标重合，标注按城市聚合，避免互相盖住。 */
    if (S.year === ALL_YEAR) {
      var src = S.data.cities.map(function (c) {
        var text = c.city + ' · ' + c.count + ' 段';
        if (z >= LABEL_TIERS.CITY) text += ' · ' + c.totalYears + ' 年';
        if (z >= LABEL_TIERS.FULL) text += ' · ' + c.dynasties.slice(0, 3).join('/');
        return { id: 'city:' + c.city, text: text, lng: c.lng, lat: c.lat,
                 color: eraColor(c.eras[0]), kind: 'tag',
                 active: S.sel && S.sel.properties.city === c.city };
      });
      app.setLabels(src);
      return;
    }

    /* 具体年份：同一政权不会同城重复，直接标朝代 + 古都。 */
    var out = visibleFeatures().map(function (f) {
      var p = f.properties;
      var text = p.dynasty + ' · ' + p.capital;
      if (z >= LABEL_TIERS.CITY) text += '（今' + p.city + '）';
      if (z >= LABEL_TIERS.FULL) text += ' ' + p.label;
      return { id: p.id, text: text, lng: f.geometry.coordinates[0], lat: f.geometry.coordinates[1],
               color: p.color, kind: 'tag', active: S.sel && S.sel.properties.id === p.id };
    });
    app.setLabels(out);
  }

  /* ── 列表 ── */
  function renderRank() {
    el.flowerLegend.innerHTML = S.data.cities.slice(0, 12).map(function (c, i) {
      return '<div class="fl-row" data-id="' + esc(c.city) + '" style="cursor:pointer">' +
        '<i class="rk-no" style="color:' + eraColor(c.eras[0]) + '">' + (i + 1) + '</i>' +
        '<span class="fl-nm">' + esc(c.city) + '</span><b>' + c.totalYears + ' 年</b></div>';
    }).join('');
    el.flowerLegend.onclick = function (e) {
      var row = e.target.closest('.fl-row[data-id]'); if (!row) return;
      selectCity(row.getAttribute('data-id'));
    };
  }

  function renderList() {
    var html = '';
    S.data.eras.forEach(function (e) {
      var kids = S.byEra[e.id] || [];
      var start = Math.min.apply(null, kids.map(function (f) { return f.properties.start; }));
      html += '<button type="button" class="unit-prov" data-y="' + start + '" data-era="' + esc(e.id) + '">' +
        '<span style="color:' + e.color + '">●</span> ' + esc(e.name) +
        '<em>' + esc(e.range) + '</em><i>' + kids.length + ' 段 ›</i></button>';
      kids.slice().sort(function (a, b) { return a.properties.start - b.properties.start; }).forEach(function (f) {
        var p = f.properties;
        html += '<button type="button" class="unit-row" data-id="' + esc(p.id) + '">' +
          '<span class="nm">' + esc(p.dynasty) + ' · ' + esc(p.capital) + '</span>' +
          '<span class="fl">' + esc(p.city) + '</span></button>';
      });
    });
    el.unitList.innerHTML = html;
  }

  /* ── 搜索 ── */
  function bindSearch() {
    var box = el.searchInput, out = el.searchResults, timer = null;
    function run() {
      var kw = box.value.trim().toLowerCase();
      if (!kw) { out.innerHTML = ''; return; }
      var hits = S.data.capitals.filter(function (c) {
        return (c.dynasty + c.capital + c.city + c.note).toLowerCase().indexOf(kw) !== -1;
      }).slice(0, 10);
      var cities = S.data.cities.filter(function (c) {
        return c.city.toLowerCase().indexOf(kw) !== -1;
      }).slice(0, 4);
      var html = hits.map(function (c) {
        return '<button type="button" data-id="' + esc(c.id) + '"><span>' +
          esc(c.dynasty) + ' · ' + esc(c.capital) + '</span><span class="tag">' +
          esc(c.city) + ' · ' + c.years + ' 年</span></button>';
      }).join('');
      cities.forEach(function (c) {
        if (hits.some(function (h) { return h.city === c.city; })) return;
        html += '<button type="button" data-city="' + esc(c.city) + '"><span>' +
          esc(c.city) + '</span><span class="tag">' + c.count + ' 段 · ' + c.totalYears + ' 年</span></button>';
      });
      out.innerHTML = html || '<div class="sr-more">没有匹配结果</div>';
    }
    box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    out.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var id = b.getAttribute('data-id'), city = b.getAttribute('data-city');
      if (id && S.capById[id]) selectCap(S.capById[id]);
      else if (city && S.cityById[city]) selectCity(city);
      box.value = '';
      out.innerHTML = '';
    });
  }

  /* ── 选中与详情 ── */
  function setSel(f, stateId) {
    var map = app.map;
    if (S.sel && S.selStateId != null) {
      try { map.setFeatureState({ source: 'caps', id: S.selStateId }, { selected: false }); } catch (_) {}
    }
    S.sel = f || null;
    S.selStateId = stateId != null ? stateId : null;
    if (!f) {
      map.getSource('sel').setData(Thematic.EMPTY);
      app.setVisible('sel-ring', false);
      el.detail.hidden = true;
      app.setDetailOpen(false);
      markRow('');
      try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
      syncLabels();
      return;
    }
    if (stateId != null) {
      try { map.setFeatureState({ source: 'caps', id: stateId }, { selected: true }); } catch (_) {}
    }
    map.getSource('sel').setData({ type: 'FeatureCollection', features: [plainFeature(f)] });
    app.setVisible('sel-ring', true);
    openCard(f);
    markRow(f.properties.id);
    syncLabels();
  }

  function selectCap(f) {
    if (window.innerWidth <= 900) app.collapseDrawer();
    /* 若都城不在当前年份，自动跳到其起始年，让点位可见。 */
    if (S.year !== ALL_YEAR && (f.properties.start > S.year || f.properties.end < S.year)) {
      stopPlay();
      setYear(f.properties.start);
    }
    stopPlay();
    setSel(f, f.properties.id);
    var c = f.geometry.coordinates;
    var d = 0.9;
    app.fitBounds([c[0] - d, c[1] - d * 0.75, c[0] + d, c[1] + d * 0.75],
      { withDetail: true, animate: true, maxZoom: 8.5 });
    try { history.replaceState(null, '', '#d/' + encodeURIComponent(f.properties.id)); } catch (_) {}
  }

  function selectCity(city) {
    if (window.innerWidth <= 900) app.collapseDrawer();
    var c = S.cityById[city];
    if (!c) return;
    /* 定位到该城第一段建都的起始年。 */
    var kids = S.byCity[city] || [];
    if (kids.length) {
      var first = kids.slice().sort(function (a, b) { return a.properties.start - b.properties.start; })[0];
      stopPlay();
      setYear(first.properties.start);
      setSel(first, first.properties.id);
      try { history.replaceState(null, '', '#c/' + encodeURIComponent(city)); } catch (_) {}
    } else {
      setSel(null);
    }
    var d = 1.1;
    app.fitBounds([c.lng - d, c.lat - d * 0.75, c.lng + d, c.lat + d * 0.75],
      { withDetail: true, animate: true, maxZoom: 8.5 });
  }

  function markRow(id) {
    var rows = el.unitList.querySelectorAll('.unit-row');
    for (var i = 0; i < rows.length; i++) {
      rows[i].classList.toggle('is-selected', rows[i].getAttribute('data-id') === id);
    }
  }

  function openCard(f) {
    if (window.innerWidth <= 900) {
      var gear = document.getElementById('panelGear');
      var panel = document.getElementById('panel');
      if (panel && !panel.classList.contains('closed')) {
        panel.classList.add('closed');
        if (gear) gear.hidden = false;
      }
    }
    el.detail.hidden = false;
    var p = f.properties;
    el.dtLevel.textContent = eraName(p.era) + ' · ' +
      (p.category === '统一' ? '统一王朝' : p.category === '并立' ? '并立政权' : '先秦传说');
    el.dtName.textContent = p.dynasty + ' · ' + p.capital;
    el.dtSub.textContent = '今 ' + p.city + (p.coordApprox ? '（县级近似坐标）' : '') + ' · ' + p.label;
    el.dtFlowerLabel.textContent = '建都时长（起止年相减）';
    el.dtFlower.textContent = fmt(p.years, 0) + ' 年';
    var kids = (S.byCity[p.city] || []).filter(function (x) { return x.properties.id !== p.id; })
      .sort(function (a, b) { return a.properties.start - b.properties.start; });
    el.dtListLabel.textContent = '同城其他时段（' + kids.length + ' 段）';
    el.flowerList.innerHTML = kids.length ? kids.map(function (x) {
      var q = x.properties;
      return '<div class="fl-row" data-id="' + esc(q.id) + '" style="cursor:pointer">' +
        '<i class="fl-dot" style="background:' + q.color + ';color:' + q.color + '"></i>' +
        '<span class="fl-nm">' + esc(q.dynasty) + ' · ' + esc(q.capital) + '</span><b>' + q.years + ' 年</b></div>';
    }).join('') : '<div class="sr-more">该城仅此一段建都记录</div>';
    el.dtFooter.textContent = p.note + ' · 来源见作品介绍';
    el.flowerList.onclick = function (e) {
      var row = e.target.closest('.fl-row[data-id]'); if (!row) return;
      var t = S.capById[row.getAttribute('data-id')];
      if (t) selectCap(t);
    };
    app.setDetailOpen(true);
  }

  /* ── 地图交互 ── */
  function bind() {
    var map = app.map;
    var HIT = ['cap-core', 'cap-ring', 'cap-halo'];
    map.on('mousemove', function (e) {
      var f = app.pick(e.point, HIT);
      if (!f) { map.getCanvas().style.cursor = ''; app.tooltip(null); return; }
      map.getCanvas().style.cursor = 'pointer';
      var p = f.properties;
      app.tooltip(p.dynasty + ' · ' + p.capital + '（今' + p.city + '）<br>' + p.label + ' · ' + p.years + ' 年');
    });
    map.on('mouseleave', function () { app.tooltip(null); });
    map.on('click', function (e) {
      var f = app.pick(e.point, HIT);
      if (!f) { setSel(null); app.fitAll({ animate: true }); return; }
      selectCap(f);
    });
    el.unitList.addEventListener('click', function (e) {
      var era = e.target.closest('.unit-prov[data-y]');
      if (era) { stopPlay(); setYear(Number(era.getAttribute('data-y'))); return; }
      var row = e.target.closest('.unit-row[data-id]');
      if (row && S.capById[row.getAttribute('data-id')]) selectCap(S.capById[row.getAttribute('data-id')]);
    });
  }

  /* ── 图层面板 ── */
  function bindPanel() {
    var gear = document.getElementById('panelGear');
    var panel = document.getElementById('panel');
    var close = document.getElementById('panelClose');
    if (!gear || !panel) return;
    var isOpen = function () { return !panel.classList.contains('closed'); };
    var shut = function () {
      panel.classList.add('closed'); gear.hidden = false; gear.setAttribute('aria-expanded', 'false');
    };
    gear.setAttribute('aria-expanded', 'false');
    gear.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isOpen()) shut();
      else { panel.classList.remove('closed'); gear.hidden = true; gear.setAttribute('aria-expanded', 'true'); }
    });
    if (close) close.addEventListener('click', function (e) { e.stopPropagation(); shut(); });
    document.addEventListener('mousedown', function (e) {
      if (!isOpen() || panel.contains(e.target) || gear.contains(e.target)) return;
      shut();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !isOpen()) return;
      shut();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      gear.focus();
    }, true);

    var ckCity = document.getElementById('ckCity');
    var ckRoute = document.getElementById('ckRoute');
    var ckBorder = document.getElementById('ckBorder');
    var ckLabel = document.getElementById('ckLabel');
    var ckGrat = document.getElementById('ckGraticule');
    if (ckCity) ckCity.addEventListener('change', function () {
      ['cap-halo', 'cap-ring', 'cap-core'].forEach(function (id) { app.setVisible(id, ckCity.checked); });
    });
    if (ckRoute) ckRoute.addEventListener('change', function () {
      app.setVisible('route-halo', ckRoute.checked);
      app.setVisible('route-line', ckRoute.checked);
    });
    if (ckBorder) ckBorder.addEventListener('change', function () { app.setVisible('prov-line', ckBorder.checked); });
    if (ckLabel) ckLabel.addEventListener('change', syncLabels);
    if (ckGrat) ckGrat.addEventListener('change', function () { app.setVisible('grat', ckGrat.checked); });
  }
})();
