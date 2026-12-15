/* 全国铁路车站电报码地图 · china-railway-stations
   城市聚合点 → 该城市全部车站 + 3 位电报码；
   搜索按电报码 / 站名 / 拼音 / 城市直达。

   数据（_g/build_railway_station_data.py 生成）：
     data/stations.json
       { total, cities, cityWithCoord,
         stations:[{name,tele,pinyin,abbr,city,prov,bureau,lon,lat,coordSrc}],
         cityGroups:[{name,n,prov,lon,lat,stations:[{name,tele,pinyin,abbr,bureau,coordSrc}]}] }
*/
(function () {
  'use strict';

  var fmt = Thematic.fmt, esc = Thematic.esc;
  var shutPanel = null;

  var el = {};
  ['fTotal', 'fLevel', 'fCity', 'searchInput', 'searchResults', 'unitList', 'listHint',
   'detail', 'dtLevel', 'dtName', 'dtSub', 'dtStats', 'dtChildrenLabel',
   'countyList', 'dtFooter', 'introBarText'].forEach(function (id) {
    el[id] = document.getElementById(id);
  });

  var S = {
    cities: [], stations: [], all: [],
    byName: {}, cityFeatures: [],
    sel: null, selTele: null
  };

  /* 半径 ∝ √车站数（面积正比数量）；颜色按车站数量分档 */
  var R_EXPR = ['interpolate', ['linear'], ['sqrt', ['get', 'n']], 1, 4.5, 3.2, 7, 9.6, 20];
  var C_EXPR = ['interpolate', ['linear'], ['get', 'n'],
                1, '#38bdf8', 8, '#7dd3fc', 20, '#fbbf24', 60, '#f472b6'];

  var app = Thematic.create({
    slug: 'china-railway-stations',
    view: { center: [104.5, 35.8], zoom: 3.9, minZoom: 3, maxZoom: 11 },
    bounds: [73.5, 18.0, 135.0, 54.0],
    boundsMobile: [82, 20, 127, 50],
    extent: [73, 17, 136, 55],
    graticuleStep: 2,
    imgPaint: {
      'raster-brightness-max': 0.62,
      'raster-brightness-min': 0.05,
      'raster-saturation': -0.35,
      'raster-contrast': 0.06
    },
    sources: {
      cities: { data: Thematic.EMPTY, promoteId: 'id' },
      sel: { data: Thematic.EMPTY, promoteId: 'id' }
    },
    layers: [
      { id: 'city-glow', type: 'circle', source: 'cities',
        paint: {
          'circle-radius': ['+', R_EXPR, 5],
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': C_EXPR, 'circle-stroke-width': 5,
          'circle-stroke-opacity': 0.16, 'circle-blur': 1.4
        } },
      { id: 'city-ring', type: 'circle', source: 'cities',
        paint: {
          'circle-radius': R_EXPR,
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': C_EXPR, 'circle-stroke-width': 2,
          'circle-stroke-opacity': 0.92
        } },
      { id: 'city-core', type: 'circle', source: 'cities',
        paint: { 'circle-radius': 2.6, 'circle-color': C_EXPR, 'circle-opacity': 0.95 } },
      { id: 'sel-halo', type: 'circle', source: 'sel', layout: { visibility: 'none' },
        paint: {
          'circle-radius': ['+', R_EXPR, 9],
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': '#7dd3fc', 'circle-stroke-width': 6,
          'circle-stroke-opacity': 0.42, 'circle-blur': 2
        } },
      { id: 'sel-line', type: 'circle', source: 'sel', layout: { visibility: 'none' },
        paint: {
          'circle-radius': ['+', R_EXPR, 3],
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2,
          'circle-stroke-opacity': 0.95
        } }
    ],
    onReady: boot,
    onOverview: function () { setSel(null); app.fitAll({ animate: true }); },
    onClose: function () { setSel(null); app.fitAll({ animate: true }); }
  });

  function boot() {
    fetch('data/stations.json').then(function (r) { return r.json(); }).then(function (d) {
      S.cities = (d.cityGroups || []).filter(function (c) { return c.lon != null && c.lat != null; });
      S.stations = d.stations || [];

      S.cityFeatures = S.cities.map(function (c, i) {
        return {
          type: 'Feature', id: i,
          properties: { name: c.name, prov: c.prov, n: c.n },
          geometry: { type: 'Point', coordinates: [c.lon, c.lat] }
        };
      });
      S.cities.forEach(function (c) { S.byName[c.name] = c; });
      /* 搜索索引：电报码 + 站名 + 拼音 + 城市，指向其所在城市 */
      S.all = S.stations.map(function (s) {
        return { tele: s.tele, name: s.name, pinyin: s.pinyin, city: s.city };
      });

      var provs = {};
      S.stations.forEach(function (s) { if (s.prov) provs[s.prov] = 1; });
      app.map.getSource('cities').setData({ type: 'FeatureCollection', features: S.cityFeatures });
      el.fTotal.textContent = fmt(d.total, 0);
      el.fLevel.textContent = fmt(Object.keys(provs).length, 0);
      el.fCity.textContent = fmt(S.cities.length, 0);

      renderUnitList();
      bind();
      bindPanel();
      bindSearch();
      app.fitAll({ animate: false });
      updateLabels();
      window.__railwayStationsReady = true;

      var m = location.hash.match(/^#c\/(.+)$/);
      if (m) { try { goToCity(decodeURIComponent(m[1])); } catch (_) {} }

      window.addEventListener('hashchange', function () {
        var h = location.hash.match(/^#c\/(.+)$/);
        if (h) {
          var nm;
          try { nm = decodeURIComponent(h[1]); } catch (_) { return; }
          if (!S.sel || S.sel.name !== nm) goToCity(nm);
          return;
        }
        if (S.sel) { setSel(null); app.fitAll({ animate: true }); }
      });
    }).catch(function (err) {
      console.error('[railway-stations] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  /* ── 目录：按省分组列城市 ── */
  function renderUnitList() {
    var groups = {};
    S.cities.forEach(function (c) {
      var p = c.prov || '其他';
      (groups[p] = groups[p] || []).push(c);
    });
    var provs = Object.keys(groups).sort(function (a, b) {
      var na = groups[a].reduce(function (s, c) { return s + c.n; }, 0);
      var nb = groups[b].reduce(function (s, c) { return s + c.n; }, 0);
      return nb - na;
    });
    var html = '';
    provs.forEach(function (p) {
      var cs = groups[p].slice().sort(function (a, b) { return b.n - a.n; });
      var tot = cs.reduce(function (s, c) { return s + c.n; }, 0);
      html += '<button type="button" class="unit-prov" data-city="' + esc(cs[0].name) + '">' +
        esc(p) + '<i>' + cs.length + ' 城 · ' + fmt(tot, 0) + ' 站 ›</i></button>';
      cs.forEach(function (c) {
        html += '<button type="button" class="unit-row" data-city="' + esc(c.name) + '">' +
          '<span class="code">' + c.n + '</span>' +
          '<span class="nm">' + esc(c.name) + '</span>' +
          '</button>';
      });
    });
    el.unitList.innerHTML = html;
  }

  function markUnit(name) {
    var list = el.unitList;
    if (!list) return;
    var old = list.querySelectorAll('.unit-row.active, .unit-prov.active');
    for (var i = 0; i < old.length; i++) old[i].classList.remove('active');
    if (!name) return;
    var rows = list.querySelectorAll('[data-city]');
    for (var j = 0; j < rows.length; j++) {
      if (rows[j].dataset.city === name) { rows[j].classList.add('active'); if (rows[j].scrollIntoView) rows[j].scrollIntoView({ block: 'nearest' }); return; }
    }
  }

  /* ── 搜索 ── */
  function bindSearch() {
    var box = el.searchInput, out = el.searchResults, timer = 0;
    function run() {
      var q = box.value.trim().toUpperCase();
      if (!q) { out.innerHTML = ''; return; }
      var ql = q.toLowerCase(), hits = [];
      for (var i = 0; i < S.all.length && hits.length < 14; i++) {
        var r = S.all[i];
        if (r.tele.indexOf(q) === 0 || r.name.indexOf(q) !== -1 ||
            r.pinyin.toLowerCase().indexOf(ql) !== -1 || r.city.indexOf(q) !== -1) {
          hits.push(r);
        }
      }
      /* 完全相等排最前 */
      hits.sort(function (a, b) {
        return ((a.tele === q) ? 0 : 1) - ((b.tele === q) ? 0 : 1) ||
               (a.name === q ? 0 : 1) - (b.name === q ? 0 : 1);
      });
      var html = hits.map(function (r) {
        return '<button type="button" class="sr-row" data-city="' + esc(r.city) + '" data-tele="' + esc(r.tele) + '">' +
          '<span class="code">' + esc(r.tele) + '</span>' +
          '<span class="nm">' + esc(r.name) + '</span>' +
          '<span class="lv">' + esc(r.city) + '</span></button>';
      }).join('');
      if (!hits.length) html = '<div class="sr-more">没有匹配 “' + esc(q) + '” 的电报码、站名、拼音或城市</div>';
      out.innerHTML = html;
    }
    box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    out.addEventListener('click', function (e) {
      var b = e.target.closest('.sr-row'); if (!b) return;
      var city = b.dataset.city, tele = b.dataset.tele;
      box.value = ''; out.innerHTML = '';
      goToCity(city, tele);
    });
  }

  function goToCity(name, tele) {
    var c = S.byName[name];
    if (!c) return;
    setSel(c, tele || null);
    var fly = function () {
      var map = app.map;
      map.easeTo({ center: [c.lon, c.lat], zoom: Math.max(map.getZoom(), 6.2), duration: 760 });
    };
    app.setDetailOpen(true);
    fly();
    app.collapseDrawer();
  }

  /* ── 命中 ── */
  function bind() {
    var map = app.map;
    map.on('click', ['city-core', 'city-ring', 'city-glow'], function (e) {
      var f = e.features && e.features[0]; if (!f) return;
      goToCity(f.properties.name);
    });
    map.on('mousemove', ['city-core', 'city-ring', 'city-glow'], function (e) {
      var f = e.features && e.features[0]; if (!f) return;
      var p = f.properties;
      map.getCanvas().style.cursor = 'pointer';
      app.tooltip('<b>' + esc(p.name) + '</b> · ' + p.n + ' 座车站<br><small>' + esc(p.prov) + ' · 点击查看电报码</small>', e.point.x, e.point.y);
    });
    map.on('mouseleave', ['city-core', 'city-ring', 'city-glow'], function () {
      map.getCanvas().style.cursor = ''; app.tooltip(null);
    });
    el.unitList.addEventListener('click', function (e) {
      var b = e.target.closest('[data-city]'); if (!b) return;
      goToCity(b.dataset.city);
    });
  }

  function bindPanel() {
    var gear = document.getElementById('panelGear');
    var panel = document.getElementById('panel');
    var close = document.getElementById('panelClose');
    if (!gear || !panel) return;
    var isOpen = function () { return !panel.classList.contains('closed'); };
    var shut = function () { panel.classList.add('closed'); gear.hidden = false; gear.setAttribute('aria-expanded', 'false'); };
    var open = function () { panel.classList.remove('closed'); gear.hidden = true; gear.setAttribute('aria-expanded', 'true'); };
    shutPanel = shut;
    gear.setAttribute('aria-expanded', 'false');
    gear.addEventListener('click', function (e) { e.stopPropagation(); isOpen() ? shut() : open(); });
    if (close) close.addEventListener('click', function (e) { e.stopPropagation(); shut(); });
    document.addEventListener('mousedown', function (e) {
      if (!isOpen() || panel.contains(e.target) || gear.contains(e.target)) return;
      shut();
    });
  }

  /* ── 选中 ── */
  function setSel(c, tele) {
    var map = app.map;
    S.sel = c || null;
    S.selTele = tele || null;
    if (!c) {
      map.getSource('sel').setData(Thematic.EMPTY);
      app.setVisible('sel-halo', false); app.setVisible('sel-line', false);
      el.detail.hidden = true;
      app.setDetailOpen(false);
      markUnit('');
      try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
      return;
    }
    map.getSource('sel').setData({ type: 'FeatureCollection', features: [{
      type: 'Feature', id: 0,
      properties: { n: c.n },
      geometry: { type: 'Point', coordinates: [c.lon, c.lat] }
    }] });
    app.setVisible('sel-halo', true); app.setVisible('sel-line', true);
    if (shutPanel && window.innerWidth <= 900) shutPanel();
    openCard(c, tele);
    markUnit(c.name);
    try { history.replaceState(null, '', '#c/' + encodeURIComponent(c.name)); } catch (_) {}
  }

  function openCard(c, tele) {
    el.dtLevel.textContent = (c.prov || '') + ' · 城市聚合';
    el.dtName.textContent = c.name;
    el.dtSub.textContent = '共 ' + fmt(c.n, 0) + ' 座火车站';
    var nStation = c.stations.filter(function (s) { return s.coordSrc === 'station'; }).length;
    el.dtStats.innerHTML =
      '<span><small>车站</small><b>' + fmt(c.n, 0) + '</b></span>' +
      '<span><small>站级坐标</small><b>' + fmt(nStation, 0) + '</b></span>' +
      '<span><small>有电报码</small><b>' + fmt(c.n, 0) + '</b></span>';
    el.dtChildrenLabel.textContent = '该城市车站 · 共 ' + c.n + ' 座（点击行复制电报码）';
    var html = c.stations.map(function (s) {
      var active = (s.tele === tele) ? ' active' : '';
      return '<button type="button" class="county-row' + active + '" data-tele="' + esc(s.tele) + '">' +
        '<span class="code">' + esc(s.tele) + '</span>' +
        '<span class="nm">' + esc(s.name) + (s.bureau ? ' <i class="nt">' + esc(s.bureau) + '</i>' : '') + '</span>' +
        '</button>';
    }).join('');
    el.countyList.innerHTML = html;
    el.dtFooter.textContent = '12306 station_name.js · 电报码为铁路内部代码，坐标为城市中心点或公开站点资料';
    el.detail.hidden = false;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('.county-row');
    if (!b || !el.countyList.contains(b)) return;
    var old = el.countyList.querySelector('.county-row.active');
    if (old) old.classList.remove('active');
    b.classList.add('active');
    var tele = b.dataset.tele;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tele);
    } catch (_) {}
  });

  function updateLabels() {
    var z = app.map.getZoom();
    var minN = z < 4.2 ? 40 : z < 5 ? 18 : z < 6 ? 7 : 1;
    var items = [];
    S.cities.forEach(function (c) {
      if (c.n < minN) return;
      items.push({
        id: c.name, text: c.name, lng: c.lon, lat: c.lat,
        color: c.n >= 30 ? '#f9a8d4' : '#bae6fd',
        active: !!(S.sel && S.sel.name === c.name)
      });
    });
    app.setLabels(items);
  }

  app.map.on('zoomend', updateLabels);
})();
