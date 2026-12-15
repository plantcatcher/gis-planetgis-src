/* 全国高校院校代码地图 · china-university-codes
   城市聚合点 → 该城市全部高校 + 5 位院校码；
   搜索按院校码 / 校名 / 城市直达。

   数据（_g/build_university_data.py 生成）：
     data/universities.json
       { total, undergrad, college, minban,
         cities:[{name,prov,pc,lng,lat,n,ug,zs,minban,schools:[[name,c5,level,note]]}],
         schools:[{n,name,code,c5,prov,pc,city,level,note,dept,kind,lng,lat}] }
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
    cities: [], schools: [], all: [],
    byName: {}, cityFeatures: [],
    sel: null,           // 当前选中的城市 {name,...}
    selSchool: null      // 当前高亮的院校码
  };

  /* 半径 ∝ √高校数（面积正比于数量）；颜色按本科占比：青=本科为主，紫=专科为主 */
  var R_EXPR = ['interpolate', ['linear'], ['sqrt', ['get', 'n']], 1, 4.5, 3.2, 7, 9.6, 20];
  var C_EXPR = ['interpolate', ['linear'], ['/', ['get', 'ug'], ['get', 'n']],
                0, '#a78bfa', 0.5, '#7dd3fc', 1, '#38bdf8'];

  var app = Thematic.create({
    slug: 'china-university-codes',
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
    fetch('data/universities.json').then(function (r) { return r.json(); }).then(function (d) {
      S.cities = d.cities;
      S.schools = d.schools;

      S.cityFeatures = S.cities.map(function (c, i) {
        return {
          type: 'Feature', id: i,
          properties: { name: c.name, prov: c.prov, n: c.n, ug: c.ug, zs: c.zs, minban: c.minban },
          geometry: { type: 'Point', coordinates: [c.lng, c.lat] }
        };
      });
      S.cities.forEach(function (c) { S.byName[c.name] = c; });
      /* 搜索索引：院校码 + 校名 + 城市，指向其所在城市 */
      S.all = S.schools.map(function (s) {
        return { c5: s.c5, name: s.name, city: s.city, level: s.level, note: s.note };
      });

      app.map.getSource('cities').setData({ type: 'FeatureCollection', features: S.cityFeatures });
      el.fTotal.textContent = fmt(d.total, 0);
      el.fLevel.textContent = fmt(d.undergrad, 0) + ' / ' + fmt(d.college, 0);
      el.fCity.textContent = fmt(S.cities.length, 0);

      renderUnitList();
      bind();
      bindPanel();
      bindSearch();
      app.fitAll({ animate: false });
      updateLabels();
      window.__universityCodesReady = true;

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
      console.error('[university-codes] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  /* ── 目录：按省分组列城市 ── */
  function renderUnitList() {
    var groups = {};
    S.cities.forEach(function (c) {
      (groups[c.prov] = groups[c.prov] || []).push(c);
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
        esc(p) + '<i>' + cs.length + ' 城 · ' + fmt(tot, 0) + ' 所 ›</i></button>';
      cs.forEach(function (c) {
        html += '<button type="button" class="unit-row" data-city="' + esc(c.name) + '">' +
          '<span class="code">' + c.n + '</span>' +
          '<span class="nm">' + esc(c.name) + '</span>' +
          '<span class="cnt">' + c.ug + '/' + c.zs + '</span>' +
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
      var q = box.value.trim();
      if (!q) { out.innerHTML = ''; return; }
      var isNum = /^\d+$/.test(q), hits = [];
      for (var i = 0; i < S.all.length && hits.length < 14; i++) {
        var r = S.all[i];
        var ok = isNum ? (r.c5.indexOf(q) === 0)
                       : (r.name.indexOf(q) !== -1 || r.city.indexOf(q) !== -1);
        if (ok) hits.push(r);
      }
      /* 完全相等排最前 */
      hits.sort(function (a, b) {
        return ((isNum && a.c5 === q) ? 0 : 1) - ((isNum && b.c5 === q) ? 0 : 1) ||
               (a.name === q ? 0 : 1) - (b.name === q ? 0 : 1);
      });
      var html = hits.map(function (r) {
        return '<button type="button" class="sr-row" data-city="' + esc(r.city) + '" data-c5="' + r.c5 + '">' +
          '<span class="code">' + esc(r.c5) + '</span>' +
          '<span class="nm">' + esc(r.name) + '</span>' +
          '<span class="lv">' + esc(r.city) + '</span></button>';
      }).join('');
      if (!hits.length) html = '<div class="sr-more">没有匹配 “' + esc(q) + '” 的院校码、校名或城市</div>';
      out.innerHTML = html;
    }
    box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    out.addEventListener('click', function (e) {
      var b = e.target.closest('.sr-row'); if (!b) return;
      var city = b.dataset.city, c5 = b.dataset.c5;
      box.value = ''; out.innerHTML = '';
      goToCity(city, c5);
    });
  }

  function goToCity(name, c5) {
    var c = S.byName[name];
    if (!c) return;
    setSel(c, c5 || null);
    var fly = function () {
      var map = app.map;
      map.easeTo({ center: [c.lng, c.lat], zoom: Math.max(map.getZoom(), 6.2), duration: 760 });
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
      app.tooltip('<b>' + esc(p.name) + '</b> · ' + p.n + ' 所高校<br><small>' + esc(p.prov) + ' · 本科 ' + p.ug + ' / 专科 ' + p.zs + '</small>', e.point.x, e.point.y);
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
  function setSel(c, c5) {
    var map = app.map;
    S.sel = c || null;
    S.selSchool = c5 || null;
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
      properties: { n: c.n, ug: c.ug },
      geometry: { type: 'Point', coordinates: [c.lng, c.lat] }
    }] });
    app.setVisible('sel-halo', true); app.setVisible('sel-line', true);
    if (shutPanel && window.innerWidth <= 900) shutPanel();
    openCard(c, c5);
    markUnit(c.name);
    try { history.replaceState(null, '', '#c/' + encodeURIComponent(c.name)); } catch (_) {}
  }

  function openCard(c, c5) {
    el.dtLevel.textContent = c.prov + ' · 城市聚合';
    el.dtName.textContent = c.name;
    el.dtSub.textContent = '共 ' + fmt(c.n, 0) + ' 所普通高校';
    el.dtStats.innerHTML =
      '<span><small>本科</small><b>' + fmt(c.ug, 0) + '</b></span>' +
      '<span><small>专科</small><b>' + fmt(c.zs, 0) + '</b></span>' +
      '<span><small>民办</small><b>' + fmt(c.minban, 0) + '</b></span>';
    el.dtChildrenLabel.textContent = '该城市高校 · 共 ' + c.n + ' 所（点击行复制院校码）';
    var html = c.schools.map(function (s) {
      var active = (s[1] === c5) ? ' active' : '';
      var tag = s[2] === '专科' ? ' zs' : '';
      var note = s[3] ? ' <i class="nt">' + esc(s[3]) + '</i>' : '';
      return '<button type="button" class="county-row' + active + tag + '" data-c5="' + s[1] + '">' +
        '<span class="code">' + s[1] + '</span>' +
        '<span class="nm">' + esc(s[0]) + note + '</span>' +
        '</button>';
    }).join('');
    el.countyList.innerHTML = html;
    el.dtFooter.textContent = '教育部 2025 名单 · 坐标为城市中心点，非校址';
    el.detail.hidden = false;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('.county-row');
    if (!b || !el.countyList.contains(b)) return;
    var old = el.countyList.querySelector('.county-row.active');
    if (old) old.classList.remove('active');
    b.classList.add('active');
    var c5 = b.dataset.c5;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c5);
    } catch (_) {}
  });

  function updateLabels() {
    var z = app.map.getZoom();
    var minN = z < 4.2 ? 40 : z < 5 ? 18 : z < 6 ? 7 : 1;
    var items = [];
    S.cities.forEach(function (c) {
      if (c.n < minN) return;
      items.push({
        id: c.name, text: c.name, lng: c.lng, lat: c.lat,
        color: c.ug / c.n >= 0.5 ? '#bae6fd' : '#ddd6fe',
        active: !!(S.sel && S.sel.name === c.name)
      });
    });
    app.setLabels(items);
  }

  app.map.on('zoomend', updateLabels);
})();
