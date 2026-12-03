/* 中国城市海拔地图 · cn-city-elevation
   城市环节点（半径 ∝ √(海拔+30)）+ 省域平均海拔填色；
   搜索城市或省份 → 定位 → 详情卡给全国排名、省内排名与相近城市；
   #c/城市@省份 或 #p/省份 可分享。

   数据由 scripts/maps/build_city_elevation.py 生成 data/elevations.json。
   边界沿用 /maps/_shared/china-provinces.json（含台湾省与九段线）。 */
(function () {
  'use strict';

  var fmt = Thematic.fmt, esc = Thematic.esc;
  var el = {};

  ['fProv', 'fCity', 'fKind', 'searchInput', 'searchResults', 'unitList',
   'detail', 'dtLevel', 'dtName', 'dtSub', 'dtFlowerBox', 'dtFlowerLabel', 'dtFlower',
   'dtListLabel', 'flowerList', 'dtFooter', 'flowerLegend', 'introBarText'].forEach(function (id) {
    el[id] = document.getElementById(id);
  });

  var S = {
    data: null,
    provByCode: {}, provByName: {}, provByShort: {}, provStats: {},
    cityById: {}, provCities: {}, ranked: [],
    sel: null, selSrc: null, selStateId: null,
    labels: { prov: [], cityShort: [], cityFull: [] }, curLabels: []
  };

  /* 海拔六档：低地青绿，高处橙红。省面用同色，压到 0.28 不透明。 */
  var LEVELS = {
    below: { name: '低于海平面', color: '#22d3ee' },
    plain: { name: '0—200 米', color: '#34d399' },
    hill: { name: '200—500 米', color: '#a3e635' },
    highland: { name: '500—1000 米', color: '#fbbf24' },
    plateau: { name: '1000—2000 米', color: '#fb923c' },
    summit: { name: '2000 米以上', color: '#f87171' }
  };
  function colorFor(e) {
    if (e < 0) return LEVELS.below.color;
    if (e < 200) return LEVELS.plain.color;
    if (e < 500) return LEVELS.hill.color;
    if (e < 1000) return LEVELS.highland.color;
    if (e < 2000) return LEVELS.plateau.color;
    return LEVELS.summit.color;
  }
  function levelName(e) {
    if (e < 0) return LEVELS.below.name;
    if (e < 200) return LEVELS.plain.name;
    if (e < 500) return LEVELS.hill.name;
    if (e < 1000) return LEVELS.highland.name;
    if (e < 2000) return LEVELS.plateau.name;
    return LEVELS.summit.name;
  }
  function meters(e) { return fmt(e, 0) + ' 米'; }

  var PROV_SHORT = {
    '北京市': '北京', '天津市': '天津', '上海市': '上海', '重庆市': '重庆',
    '香港特别行政区': '香港', '澳门特别行政区': '澳门',
    '内蒙古自治区': '内蒙古', '广西壮族自治区': '广西', '西藏自治区': '西藏',
    '宁夏回族自治区': '宁夏', '新疆维吾尔自治区': '新疆'
  };
  function shortProv(name) {
    return PROV_SHORT[name] || name.replace(/(省|市)$/, '');
  }

  /* 缩放分级标注：z < 4 不落标注；4 省名+均高；6 城市名；7 城市名+海拔。 */
  var LABEL_TIERS = { PROV: 4, CITY: 6, FULL: 7 };

  function plainFeature(f) {
    var p = {};
    for (var k in f.properties) if (Object.prototype.hasOwnProperty.call(f.properties, k)) p[k] = f.properties[k];
    return { type: 'Feature', properties: p, geometry: f.geometry };
  }

  /* 核心省界面：丢掉占比不足 5% 的碎面（三沙岛礁、九段线），避免取景被拉到南海。 */
  function coreBbox(geom) {
    var polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
    var best = 0, boxes = polys.map(function (poly) {
      var bb = Thematic.bboxOf({ type: 'Polygon', coordinates: poly });
      if (!bb) return null;
      var a = (bb[2] - bb[0]) * (bb[3] - bb[1]);
      if (a > best) best = a;
      return { bb: bb, a: a };
    }).filter(Boolean);
    if (!boxes.length) return null;
    var out = [Infinity, Infinity, -Infinity, -Infinity];
    boxes.forEach(function (x) {
      if (x.a < best * 0.05) return;
      out[0] = Math.min(out[0], x.bb[0]); out[1] = Math.min(out[1], x.bb[1]);
      out[2] = Math.max(out[2], x.bb[2]); out[3] = Math.max(out[3], x.bb[3]);
    });
    return out[0] === Infinity ? boxes[0].bb : out;
  }

  var app = Thematic.create({
    slug: 'cn-city-elevation',
    view: { center: [104.5, 35.8], zoom: 3.9, minZoom: 3, maxZoom: 11 },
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
      cities: { data: Thematic.EMPTY, promoteId: 'id' },
      sel: { data: Thematic.EMPTY, promoteId: 'id' }
    },
    layers: [
      { id: 'prov-fill', type: 'fill', source: 'provs',
        paint: { 'fill-color': ['coalesce', ['get', 'fill'], '#16324f'],
                 'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.14, 0.28] } },
      { id: 'prov-line', type: 'line', source: 'provs',
        paint: { 'line-color': '#5c7fa5', 'line-width': 1, 'line-opacity': 0.5 } },
      { id: 'city-halo', type: 'circle', source: 'cities',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, ['*', 1.5, ['get', 'r']],
                   6, ['*', 2.4, ['get', 'r']], 10, ['*', 3.6, ['get', 'r']]],
                 'circle-color': ['get', 'color'], 'circle-opacity': 0.18, 'circle-blur': 0.8 } },
      { id: 'city-ring', type: 'circle', source: 'cities',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, ['get', 'r'],
                   6, ['*', 1.6, ['get', 'r']], 10, ['*', 2.4, ['get', 'r']]],
                 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': ['get', 'color'],
                 'circle-stroke-width': 1.6 } },
      { id: 'city-core', type: 'circle', source: 'cities',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 1.5, 6, 2.2, 10, 3.4],
                 'circle-color': ['get', 'color'], 'circle-opacity': 0.95,
                 'circle-stroke-color': '#06101c', 'circle-stroke-width': 0.8 } },
      { id: 'sel-ring', type: 'circle', source: 'sel', layout: { visibility: 'none' },
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 8, 5, 12, 7, 17, 10, 24],
                 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2.4 } },
      /* 省是面要素：选中态只能用线层，不能用 circle 层，否则省界顶点会变成白圈。 */
      { id: 'sel-line', type: 'line', source: 'sel', layout: { visibility: 'none' },
        paint: { 'line-color': '#ffffff', 'line-width': 2.2, 'line-opacity': 0.9 } }
    ],
    onReady: boot,
    onOverview: function () { setSel(null); app.fitAll({ animate: true }); },
    onClose: function () { setSel(null); app.fitAll({ animate: true }); }
  });

  function boot() {
    Promise.all([
      fetch('data/elevations.json').then(function (r) { return r.json(); }),
      fetch('/maps/_shared/china-provinces.json').then(function (r) { return r.json(); })
    ]).then(function (rs) {
      S.data = rs[0];
      var pf = rs[1];

      /* 省：先算平均海拔，再把属性并入边界要素；九段线没有 adcode，跳过。 */
      S.data.cities.forEach(function (c) {
        var st = S.provStats[c.prov] || (S.provStats[c.prov] = { name: c.prov, sum: 0, count: 0 });
        st.sum += c.elev; st.count++;
      });
      Object.keys(S.provStats).forEach(function (k) {
        var st = S.provStats[k];
        st.avg = Math.round(st.sum / st.count);
      });
      pf.features.forEach(function (f) {
        var p = S.provStats[shortProv(f.properties.name || '')];
        S.provByCode[String(f.properties.adcode)] = f;
        S.provByName[f.properties.name] = f;
        S.provByShort[shortProv(f.properties.name)] = f;
        if (!p) return;
        f.properties.avg = p.avg;
        f.properties.cityCount = p.count;
        f.properties.fill = colorFor(p.avg);
      });
      app.map.getSource('provs').setData(pf);

      /* 城市：id = 名称@省份，避免「朝阳」「中山」这类重名撞车。 */
      var ranked = S.data.cities.slice().sort(function (a, b) { return b.elev - a.elev; });
      var provRank = {};
      ranked.forEach(function (c, i) {
        c.rank = i + 1;
        var pr = provRank[c.prov] || (provRank[c.prov] = 0);
        c.provRank = ++pr;
      });
      S.ranked = ranked;

      var feats = [];
      ranked.forEach(function (c) {
        var id = c.name + '@' + c.prov;
        var f = {
          type: 'Feature',
          properties: { id: id, name: c.name, prov: c.prov, e: c.elev, level: c.level,
                        rank: c.rank, provRank: c.provRank, color: colorFor(c.elev),
                        r: 2.2 + Math.sqrt(Math.max(0, c.elev)) * 0.24 },
          geometry: { type: 'Point', coordinates: [c.lng, c.lat] }
        };
        feats.push(f);
        S.cityById[id] = f;
        (S.provCities[c.prov] = S.provCities[c.prov] || []).push(f);
      });
      app.map.getSource('cities').setData({ type: 'FeatureCollection', features: feats });

      /* 预生成三档标注。 */
      S.labels.prov = Object.keys(S.provStats).map(function (k) {
        var st = S.provStats[k];
        var g = S.provByShort[k];
        var c = (g && g.properties.center) || [105, 36];
        return { id: 'p:' + k, text: k + ' · ' + st.avg + ' m',
                 lng: c[0], lat: c[1], color: colorFor(st.avg), kind: 'tag' };
      });
      S.labels.cityShort = ranked.map(function (c) {
        return { id: c.name + '@' + c.prov, text: c.name,
                 lng: c.lng, lat: c.lat, color: colorFor(c.elev) };
      });
      S.labels.cityFull = ranked.map(function (c) {
        return { id: c.name + '@' + c.prov, text: c.name + ' · ' + c.elev + ' m',
                 lng: c.lng, lat: c.lat, color: colorFor(c.elev) };
      });

      el.fCity.textContent = fmt(ranked.length, 0);
      el.fProv.textContent = fmt(ranked[0].elev, 0);
      el.fKind.textContent = '6';

      renderList();
      renderRank();
      bind();
      bindPanel();
      bindSearch();
      app.fitAll({ animate: false });
      app.map.on('zoom', syncLabels);
      syncLabels();
      window.__cnCityElevationReady = true;

      var m = location.hash.match(/^#([cp])\/(.+)$/);
      if (m) {
        var id = decodeURIComponent(m[2]);
        if (m[1] === 'c' && S.cityById[id]) selectCity(S.cityById[id]);
        else if (m[1] === 'p' && S.provByShort[id]) selectProv(S.provByShort[id]);
      }
      window.addEventListener('hashchange', function () {
        var h = location.hash.match(/^#([cp])\/(.+)$/);
        if (!h) { if (S.sel) { setSel(null); app.fitAll({ animate: true }); } return; }
        var v = decodeURIComponent(h[2]);
        if (h[1] === 'c' && S.cityById[v] && (!S.sel || S.sel.properties.id !== v)) selectCity(S.cityById[v]);
        else if (h[1] === 'p' && S.provByShort[v] && (!S.sel || S.sel.properties.id !== v)) selectProv(S.provByShort[v]);
      });
    }).catch(function (err) {
      console.error('[cn-city-elevation] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  function syncLabels() {
    var z = app.map.getZoom();
    var tier = z < LABEL_TIERS.PROV ? null
      : (z < LABEL_TIERS.CITY ? 'prov' : (z < LABEL_TIERS.FULL ? 'cityShort' : 'cityFull'));
    var src = tier ? S.labels[tier] : [];
    var active = !S.sel ? ''
      : (S.selSrc === 'provs' ? 'p:' + shortProv(S.sel.properties.name) : S.sel.properties.id);
    S.curLabels = src.map(function (it) {
      return { id: it.id, text: it.text, lng: it.lng, lat: it.lat,
               color: it.color, kind: it.kind, active: it.id === active };
    });
    app.setLabels(S.curLabels);
  }

  function renderList() {
    var html = '';
    Object.keys(S.provStats).sort(function (a, b) { return S.provStats[b].avg - S.provStats[a].avg; })
      .forEach(function (k) {
        var st = S.provStats[k];
        var kids = S.provCities[k] || [];
        html += '<button type="button" class="unit-prov" data-p="' + esc(k) + '">' +
          esc(k) + '<em>均高 ' + st.avg + ' m</em><i>' + kids.length + ' 城 ›</i></button>';
        kids.slice().sort(function (a, b) { return b.properties.e - a.properties.e; }).forEach(function (f) {
          var q = f.properties;
          html += '<button type="button" class="unit-row" data-id="' + esc(q.id) + '">' +
            '<span class="nm">' + esc(q.name) + '</span><span class="fl">' + q.e + ' m</span></button>';
        });
      });
    el.unitList.innerHTML = html;
  }

  function renderRank() {
    el.flowerLegend.innerHTML = S.ranked.slice(0, 20).map(function (c, i) {
      return '<div class="fl-row" data-id="' + esc(c.name + '@' + c.prov) + '" style="cursor:pointer">' +
        '<i class="rk-no" style="color:' + colorFor(c.elev) + '">' +
        (i + 1) + '</i><span class="fl-nm">' + esc(c.name) + '</span><b>' + c.elev + ' m</b></div>';
    }).join('');
    el.flowerLegend.onclick = function (e) {
      var row = e.target.closest('.fl-row[data-id]'); if (!row) return;
      var f = S.cityById[row.dataset.id]; if (f) selectCity(f);
    };
  }

  /* ── 搜索：城市名 / 省名 / 6 位海拔数值 ── */
  function bindSearch() {
    var box = el.searchInput, out = el.searchResults, timer = 0;
    function run() {
      var q = box.value.trim().toLowerCase();
      if (!q) { out.innerHTML = ''; return; }
      var cityHits = [], provHits = [], numHits = [];
      Object.keys(S.cityById).forEach(function (id) {
        var p = S.cityById[id].properties;
        var nm = p.name.replace(/市$/, '');
        if (nm.toLowerCase() === q) cityHits.unshift(p);
        else if (nm.indexOf(q) !== -1 || p.name.toLowerCase().indexOf(q) !== -1) cityHits.push(p);
      });
      Object.keys(S.provStats).forEach(function (k) {
        if (k.indexOf(q) !== -1) provHits.push(k);
      });
      var n = Number(q);
      if (isFinite(n) && n > -500 && n < 6000) {
        numHits = S.ranked.filter(function (c) { return Math.abs(c.elev - n) <= 50; }).slice(0, 6);
      }
      var hits = cityHits.slice(0, 8).map(function (p) {
        return { id: p.id, nm: p.name, sub: p.prov + ' · ' + p.e + ' m · 全国第 ' + p.rank + ' 名', kind: '城市' };
      });
      provHits.slice(0, 3).forEach(function (k) {
        hits.push({ id: k, nm: k, sub: '均高 ' + S.provStats[k].avg + ' m · ' + S.provStats[k].count + ' 城', kind: '省份' });
      });
      numHits.slice(0, 8 - Math.min(cityHits.length, 8)).forEach(function (c) {
        hits.push({ id: c.name + '@' + c.prov, nm: c.name, sub: c.elev + ' m · ' + c.prov, kind: '近海拔' });
      });
      out.innerHTML = hits.length ? hits.map(function (h) {
        return '<button type="button" class="sr-row" data-id="' + esc(h.id) + '" data-kind="' + h.kind + '">' +
          '<span class="nm">' + esc(h.nm) + '</span><span class="fl">' + esc(h.sub) + '</span>' +
          '<span class="lv">' + h.kind + '</span></button>';
      }).join('') : '<div class="sr-more">没有匹配 “' + esc(q) + '” 的城市、省份或海拔</div>';
    }
    box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    out.addEventListener('click', function (e) {
      var b = e.target.closest('.sr-row'); if (!b) return;
      box.value = ''; out.innerHTML = '';
      var id = b.dataset.id;
      if (b.dataset.kind === '省份') { if (S.provByShort[id]) selectProv(S.provByShort[id]); }
      else if (S.cityById[id]) selectCity(S.cityById[id]);
    });
  }

  /* ── 选中 ── */
  function setSel(f, src, stateId) {
    var map = app.map;
    if (S.sel) {
      try { map.setFeatureState({ source: S.selSrc, id: S.selStateId }, { selected: false }); } catch (_) {}
    }
    S.sel = f || null; S.selSrc = src || null;
    S.selStateId = stateId == null ? null : stateId;
    if (!f) {
      map.getSource('sel').setData(Thematic.EMPTY);
      app.setVisible('sel-ring', false); app.setVisible('sel-line', false);
      el.detail.hidden = true;
      app.setDetailOpen(false);
      markRow('');
      syncLabels();
      try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
      return;
    }
    try { map.setFeatureState({ source: src, id: stateId }, { selected: true }); } catch (_) {}
    map.getSource('sel').setData({ type: 'FeatureCollection', features: [plainFeature(f)] });
    app.setVisible('sel-ring', src !== 'provs');
    app.setVisible('sel-line', src === 'provs');
    openCard(f);
    markRow(f.properties.id);
    try {
      history.replaceState(null, '', (src === 'provs' ? '#p/' : '#c/') + encodeURIComponent(f.properties.id));
    } catch (_) {}
    syncLabels();
  }

  function selectCity(f) {
    if (window.innerWidth <= 900) app.collapseDrawer();
    setSel(f, 'cities', f.properties.id);
    var c = f.geometry.coordinates;
    var d = 0.16;
    app.fitBounds([c[0] - d, c[1] - d * 0.75, c[0] + d, c[1] + d * 0.75],
      { withDetail: true, animate: true, maxZoom: 8.5 });
  }

  function selectProv(f) {
    if (window.innerWidth <= 900) app.collapseDrawer();
    /* hash 与目录统一用省名简称；feature-state 另走 adcode。 */
    if (!f.properties.id) f.properties.id = shortProv(f.properties.name);
    setSel(f, 'provs', String(f.properties.adcode));
    var b = coreBbox(f.geometry);
    if (b) app.fitBounds(Thematic.padBbox(b, 0.08), { withDetail: true, animate: true });
  }

  function markRow(id) {
    var old = el.unitList.querySelectorAll('.unit-row.active, .unit-prov.active');
    for (var i = 0; i < old.length; i++) old[i].classList.remove('active');
    if (!id) return;
    var hit = el.unitList.querySelector('[data-id="' + cssEscape(id) + '"], [data-p="' + cssEscape(id) + '"]');
    if (hit) {
      hit.classList.add('active');
      if (hit.scrollIntoView) hit.scrollIntoView({ block: 'nearest' });
    }
  }
  function cssEscape(s) { return String(s).replace(/["\\]/g, '\\$&'); }

  /* mode='prov' 左列放排名；mode='near' 左列放海拔。 */
  function renderRows(box, feats, mode) {
    box.innerHTML = feats.length ? feats.map(function (f) {
      var p = f.properties;
      var left = mode === 'prov' ? '#' + p.rank : p.e + ' m';
      return '<button type="button" class="county-row" data-id="' + esc(p.id) + '">' +
        '<span class="code">' + esc(left) + '</span>' +
        '<span class="nm">' + esc(p.name) + '</span></button>';
    }).join('') : '<div class="sr-more">暂无城市</div>';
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
    var p = f.properties;
    el.detail.hidden = false;
    app.setDetailOpen(true);

    if (p.e != null) {
      el.dtLevel.textContent = '全国第 ' + p.rank + ' 名 · 省内第 ' + p.provRank + ' 名';
      el.dtName.textContent = p.name;
      el.dtSub.textContent = p.prov + ' · ' + levelName(p.e);
      el.dtFlowerBox.classList.remove('is-prov');
      el.dtFlowerLabel.textContent = '中心点海拔';
      el.dtFlower.textContent = meters(p.e);
      el.dtListLabel.textContent = '省内城市（按海拔降序，点击定位）';
      var kids = (S.provCities[p.prov] || []).slice().sort(function (a, b) { return b.properties.e - a.properties.e; });
      renderRows(el.flowerList, kids.slice(0, 40), 'prov');
      el.dtFooter.textContent = 'Open-Meteo / Copernicus DEM 90 m · 中心点近似采样，非官方公布值';
    } else {
      var name = p.name;
      var short = shortProv(name);
      var st = S.provStats[short] || { avg: 0, count: 0 };
      var kids = (S.provCities[short] || []).slice().sort(function (a, b) { return b.properties.e - a.properties.e; });
      el.dtLevel.textContent = '省级行政区 · 省域平均海拔';
      el.dtName.textContent = name;
      el.dtSub.textContent = '收录 ' + st.count + ' 座城市 · 最高 ' + (kids.length ? kids[0].properties.name + ' ' + kids[0].properties.e + ' m' : '—');
      el.dtFlowerBox.classList.add('is-prov');
      el.dtFlowerLabel.textContent = '平均海拔';
      el.dtFlower.textContent = meters(st.avg);
      el.dtListLabel.textContent = '省内城市（按海拔降序，点击定位）';
      renderRows(el.flowerList, kids.slice(0, 40), 'prov');
      el.dtFooter.textContent = '省域均高 = 本图已收录城市中心点海拔平均值';
    }
    el.flowerList.onclick = function (e) {
      var b = e.target.closest('.county-row'); if (!b) return;
      var f2 = S.cityById[b.dataset.id]; if (f2) selectCity(f2);
    };
  }

  function bind() {
    var map = app.map;
    var HIT = ['city-core', 'city-ring', 'prov-fill'];
    map.on('mousemove', function (e) {
      var f = app.pick(e.point, HIT);
      if (!f) { map.getCanvas().style.cursor = ''; app.tooltip(null); return; }
      map.getCanvas().style.cursor = 'pointer';
      var p = f.properties;
      app.tooltip(f.layer.id === 'prov-fill'
        ? '<b>' + esc(p.name) + '</b><br><span style="color:#fbbf24">均高 ' + p.avg + ' m</span><br>' +
          '<span style="color:#7f93ab">' + p.cityCount + ' 城 · 点击查看省内城市</span>'
        : '<b>' + esc(p.name) + '</b><br><span style="color:' + p.color + '">' + p.e + ' m</span><br>' +
          '<span style="color:#7f93ab">' + esc(p.prov) + ' · 全国第 ' + p.rank + ' 名</span>', e.point.x, e.point.y);
    });
    map.on('mouseleave', function () { app.tooltip(null); });
    map.on('click', function (e) {
      var f = app.pick(e.point, HIT);
      if (!f) { setSel(null); app.fitAll({ animate: true }); return; }
      if (f.layer.id === 'prov-fill') {
        if (!f.properties.id) f.properties.id = f.properties.name;
        selectProv(plainFeature(f));
      } else selectCity(plainFeature(f));
    });

    el.unitList.addEventListener('click', function (e) {
      var b = e.target.closest('[data-id], [data-p]'); if (!b) return;
      if (b.dataset.id && S.cityById[b.dataset.id]) selectCity(S.cityById[b.dataset.id]);
      else if (b.dataset.p && S.provByShort[b.dataset.p]) selectProv(S.provByShort[b.dataset.p]);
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
    var ckProv = document.getElementById('ckProv');
    var ckBorder = document.getElementById('ckBorder');
    var ckLabel = document.getElementById('ckLabel');
    var ckGrat = document.getElementById('ckGraticule');
    if (ckCity) ckCity.addEventListener('change', function () {
      ['city-halo', 'city-ring', 'city-core'].forEach(function (id) { app.setVisible(id, ckCity.checked); });
    });
    if (ckProv) ckProv.addEventListener('change', function () {
      app.map.setPaintProperty('prov-fill', 'fill-opacity', ckProv.checked ? 0.28 : 0);
    });
    if (ckBorder) ckBorder.addEventListener('change', function () { app.setVisible('prov-line', ckBorder.checked); });
    if (ckLabel) ckLabel.addEventListener('change', syncLabels);
    if (ckGrat) ckGrat.addEventListener('change', function () { app.setVisible('grat', ckGrat.checked); });
  }
})();
