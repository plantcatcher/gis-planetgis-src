/* 中国市花省花地图 · cn-city-flowers
   省级面（省花 / 区花 / 直辖市市花）+ 城市点（市花）；
   搜索城市或花名 → 定位 → 详情卡列出同花城市；#c/城市 或 #p/省份 可分享。

   数据由 scripts/maps/build_city_flowers.py 生成 data/flowers.json。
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
    provByCode: {}, provByName: {},
    cityById: {}, provCities: {}, keyCities: {},
    sel: null, selSrc: null, selStateId: null,
    labels: { prov: [], cityShort: [], cityFull: [] }, curLabels: []
  };

  /* 花种配色：暖色给花，青色只留给荷花。大面积省面统一压到 0.30 不透明。 */
  var COLORS = {
    '月季花': '#f472b6', '玫瑰': '#fb7185', '杜鹃花': '#fb923c', '桂花': '#fbbf24',
    '紫薇': '#a78bfa', '三角梅': '#f97316', '荷花': '#38bdf8', '山茶花': '#f43f5e',
    '兰花': '#34d399', '菊花': '#facc15', '白玉兰': '#e2e8f0', '梅花': '#f9a8d4',
    '牡丹': '#f59e0b', '丁香': '#c084fc', '洋紫荆': '#e879f9', '紫荆': '#f0abfc',
    '木芙蓉': '#fb7185', '木棉': '#ef4444', '凤凰花': '#f97316', '茉莉': '#a3e635',
    '海棠花': '#fda4af', '桃花': '#f9a8d4', '石榴花': '#f87171', '君子兰': '#fbbf24'
  };
  var FALLBACK = ['#7dd3fc', '#f9a8d4', '#fdba74', '#c4b5fd', '#86efac', '#fcd34d'];
  function colorFor(key) {
    if (COLORS[key]) return COLORS[key];
    var h = 0;
    for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return FALLBACK[h % FALLBACK.length];
  }

  /* 标注简称：去掉「省 / 市」尾巴，自治区和特别行政区用手写短名。 */
  var PROV_SHORT = {
    '北京市': '北京', '天津市': '天津', '上海市': '上海', '重庆市': '重庆',
    '香港特别行政区': '香港', '澳门特别行政区': '澳门',
    '内蒙古自治区': '内蒙古', '广西壮族自治区': '广西', '西藏自治区': '西藏',
    '宁夏回族自治区': '宁夏', '新疆维吾尔自治区': '新疆'
  };
  function shortProv(name) {
    return PROV_SHORT[name] || name.replace(/(省|市)$/, '');
  }

  /* 缩放分级标注：
     z < 4   全国视图不落标注；
     4—6     省名 + 省花；
     6—7     城市名；
     ≥ 7     城市名 + 花名。 */
  var LABEL_TIERS = { PROV: 4, CITY: 6, FULL: 7 };

  function plainFeature(f) {
    var p = {};
    for (var k in f.properties) if (Object.prototype.hasOwnProperty.call(f.properties, k)) p[k] = f.properties[k];
    return { type: 'Feature', properties: p, geometry: f.geometry };
  }

  /* 核心省界面：丢掉占比不足 5% 的碎面（海南的三沙岛礁、九段线等），
     否则取景框被拉到 3.8°N，海南岛缩成一个点。 */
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
    slug: 'cn-city-flowers',
    view: { center: [104.5, 35.8], zoom: 3.9, minZoom: 3, maxZoom: 11 },
    bounds: [73, 17, 136, 54.5],
    boundsMobile: [82, 19, 127, 50],
    extent: [72, 16, 138, 56],
    graticuleStep: 2,
    imgPaint: {
      'raster-brightness-max': 0.58, 'raster-brightness-min': 0.05,
      'raster-saturation': -0.4, 'raster-contrast': 0.06
    },
    /* 引擎默认还有一套 prov-fill / prov-line，会与本图的同名层冲突 */
    province: false,
    sources: {
      provs: { data: '/maps/_shared/china-provinces.json', promoteId: 'adcode' },
      cities: { data: Thematic.EMPTY, promoteId: 'id' },
      sel: { data: Thematic.EMPTY, promoteId: 'id' }
    },
    layers: [
      { id: 'prov-fill', type: 'fill', source: 'provs',
        paint: { 'fill-color': ['coalesce', ['get', 'fill'], '#16324f'],
                 'fill-opacity': ['case', ['boolean', ['feature-state', 'selected'], false], 0.13, 0.30] } },
      { id: 'prov-line', type: 'line', source: 'provs',
        paint: { 'line-color': '#5c7fa5', 'line-width': 1, 'line-opacity': 0.5 } },
      { id: 'city-halo', type: 'circle', source: 'cities',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 4, 5, 8, 7, 14, 10, 24],
                 'circle-color': ['get', 'color'], 'circle-opacity': 0.16, 'circle-blur': 0.9 } },
      { id: 'city-dot', type: 'circle', source: 'cities',
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 2.2, 5, 3.8, 7, 6.5, 10, 11],
                 'circle-color': ['get', 'color'], 'circle-opacity': 0.92,
                 'circle-stroke-color': '#06101c', 'circle-stroke-width': 0.9 } },
      { id: 'sel-ring', type: 'circle', source: 'sel', layout: { visibility: 'none' },
        paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 3, 7, 5, 10, 7, 15, 10, 22],
                 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2.4 } },
      /* 省是面要素：用线层描边。若误用上面的 circle 层，MapLibre 会把省界每个顶点画成白圈。 */
      { id: 'sel-line', type: 'line', source: 'sel', layout: { visibility: 'none' },
        paint: { 'line-color': '#ffffff', 'line-width': 2.2, 'line-opacity': 0.9 } }
    ],
    onReady: boot,
    onOverview: function () { setSel(null); app.fitAll({ animate: true }); },
    onClose: function () {
      if (S.sel) { setSel(null); app.fitAll({ animate: true }); }
      else app.fitAll({ animate: true });
    }
  });

  function boot() {
    Promise.all([
      fetch('data/flowers.json').then(function (r) { return r.json(); }),
      fetch('/maps/_shared/china-provinces.json').then(function (r) { return r.json(); })
    ]).then(function (rs) {
      S.data = rs[0];
      var pf = rs[1];

      /* 省：把省花属性并入边界要素；九段线要素没有 adcode/name，跳过并保留原样 */
      var pmap = {};
      S.data.provinces.forEach(function (p) { pmap[String(p.adcode)] = p; });
      pf.features.forEach(function (f) {
        var p = pmap[String(f.properties.adcode)];
        if (!p) return;
        f.properties.flower = p.flowers.join('、');
        f.properties.pkey = p.flowers[0];
        f.properties.fill = colorFor(p.flowers[0].replace(/花$/, ''));
        S.provByCode[String(f.properties.adcode)] = f;
        S.provByName[f.properties.name] = f;
      });
      app.map.getSource('provs').setData(pf);

      /* 城市：id = 名称@省份，避免「朝阳」「中山」这类重名撞车 */
      var feats = [];
      S.data.cities.forEach(function (c) {
        var id = c.name + '@' + c.prov;
        var f = {
          type: 'Feature',
          properties: { id: id, name: c.name, prov: c.prov, flower: c.flower, key: c.key,
                        level: c.level, color: colorFor(c.key) },
          geometry: { type: 'Point', coordinates: [c.lng, c.lat] }
        };
        feats.push(f);
        S.cityById[id] = f;
        (S.provCities[c.prov] = S.provCities[c.prov] || []).push(f);
        (S.keyCities[c.key] = S.keyCities[c.key] || []).push(f);
      });
      app.map.getSource('cities').setData({ type: 'FeatureCollection', features: feats });

      /* 预生成三档标注。地图引擎只负责投影和视口裁剪，不在这里反复拼数据。 */
      S.labels.prov = S.data.provinces.map(function (p) {
        var c = p.center || S.provByName[p.name].properties.center;
        return {
          id: 'p:' + p.name,
          text: shortProv(p.name) + ' · ' + p.flowers.join('、'),
          lng: c[0], lat: c[1],
          color: colorFor(p.flowers[0].replace(/花$/, '')), kind: 'tag'
        };
      });
      S.labels.cityShort = S.data.cities.map(function (c) {
        return {
          id: c.name + '@' + c.prov, text: c.name.replace(/市$/, ''),
          lng: c.lng, lat: c.lat, color: colorFor(c.key)
        };
      });
      S.labels.cityFull = S.data.cities.map(function (c) {
        return {
          id: c.name + '@' + c.prov,
          text: c.name.replace(/市$/, '') + ' · ' + c.key,
          lng: c.lng, lat: c.lat, color: colorFor(c.key)
        };
      });

      el.fProv.textContent = fmt(S.data.provinces.length, 0);
      el.fCity.textContent = fmt(S.data.cities.length, 0);
      el.fKind.textContent = fmt(Object.keys(S.keyCities).length, 0);

      renderList();
      renderLegend();
      bind();
      bindPanel();
      bindSearch();
      app.fitAll({ animate: false });
      app.map.on('zoom', syncLabels);
      syncLabels();
      window.__cnCityFlowersReady = true;

      var m = location.hash.match(/^#([cp])\/(.+)$/);
      if (m) {
        var id = decodeURIComponent(m[2]);
        if (m[1] === 'c' && S.cityById[id]) selectCity(S.cityById[id]);
        else if (m[1] === 'p' && S.provByName[id]) selectProv(S.provByName[id]);
      }
      window.addEventListener('hashchange', function () {
        var h = location.hash.match(/^#([cp])\/(.+)$/);
        if (!h) { if (S.sel) { setSel(null); app.fitAll({ animate: true }); } return; }
        var v = decodeURIComponent(h[2]);
        if (h[1] === 'c' && S.cityById[v] && (!S.sel || S.sel.properties.id !== v)) selectCity(S.cityById[v]);
        else if (h[1] === 'p' && S.provByName[v] && (!S.sel || S.sel.properties.id !== v)) selectProv(S.provByName[v]);
      });
    }).catch(function (err) {
      console.error('[cn-city-flowers] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  /* 按当前缩放选一档标注，并把选中项点亮。引擎内部用 requestAnimationFrame 合并重绘。 */
  function syncLabels() {
    var z = app.map.getZoom();
    var tier = z < LABEL_TIERS.PROV ? null
      : (z < LABEL_TIERS.CITY ? 'prov' : (z < LABEL_TIERS.FULL ? 'cityShort' : 'cityFull'));
    var src = tier ? S.labels[tier] : [];
    var active = !S.sel ? ''
      : (S.selSrc === 'provs' ? 'p:' + S.sel.properties.name : S.sel.properties.id);
    S.curLabels = src.map(function (it) {
      return { id: it.id, text: it.text, lng: it.lng, lat: it.lat,
               color: it.color, kind: it.kind, active: it.id === active };
    });
    app.setLabels(S.curLabels);
  }

  function renderList() {
    var html = '';
    S.data.provinces.forEach(function (p) {
      var kids = S.provCities[p.name] || [];
      html += '<button type="button" class="unit-prov" data-p="' + esc(p.name) + '">' +
        esc(p.name) + '<em>' + esc(p.flowers.join('、')) + '</em><i>' + kids.length + ' 城 ›</i></button>';
      kids.forEach(function (f) {
        var q = f.properties;
        html += '<button type="button" class="unit-row" data-id="' + esc(q.id) + '">' +
          '<span class="nm">' + esc(q.name) + '</span><span class="fl">' + esc(q.flower) + '</span></button>';
      });
    });
    el.unitList.innerHTML = html;
  }

  function renderLegend() {
    var rows = Object.keys(S.keyCities).map(function (k) { return [k, S.keyCities[k].length]; })
      .sort(function (a, b) { return b[1] - a[1]; }).slice(0, 10);
    el.flowerLegend.innerHTML = rows.map(function (r) {
      return '<div class="fl-row"><i class="fl-dot" style="background:' + colorFor(r[0]) + ';color:' +
        colorFor(r[0]) + '"></i><span class="fl-nm">' + esc(r[0]) + '</span><b>' + r[1] + '</b></div>';
    }).join('');
  }

  /* ── 搜索：城市名 / 省名 / 花名 ── */
  function bindSearch() {
    var box = el.searchInput, out = el.searchResults, timer = 0;
    function run() {
      var q = box.value.trim().toLowerCase();
      if (!q) { out.innerHTML = ''; return; }
      var cityHits = [], provHits = [], keyHits = [];
      Object.keys(S.cityById).forEach(function (id) {
        var p = S.cityById[id].properties;
        var nm = p.name.replace(/市$/, '');
        if (nm.toLowerCase() === q || p.name.toLowerCase() === q) cityHits.unshift(p);
        else if (nm.indexOf(q) !== -1 || p.name.toLowerCase().indexOf(q) !== -1) cityHits.push(p);
        else if (p.flower.toLowerCase().indexOf(q) !== -1) keyHits.push(p);
      });
      S.data.provinces.forEach(function (p) {
        if (p.name.indexOf(q) !== -1 || p.flowers.join('、').indexOf(q) !== -1) provHits.push(p);
      });
      var hits = cityHits.slice(0, 8).map(function (p) {
        return { id: p.id, nm: p.name, sub: p.prov.replace(/省$|市$|自治区$|特别行政区$/, '') + ' · ' + p.flower, kind: '城市' };
      });
      provHits.slice(0, 3).forEach(function (p) {
        hits.push({ id: p.name, nm: p.name, sub: p.flowers.join('、'), kind: '省份' });
      });
      keyHits.slice(0, 8 - Math.min(cityHits.length, 8)).forEach(function (p) {
        hits.push({ id: p.id, nm: p.name, sub: p.prov + ' · ' + p.flower, kind: '同花' });
      });
      out.innerHTML = hits.length ? hits.map(function (h) {
        return '<button type="button" class="sr-row" data-id="' + esc(h.id) + '" data-kind="' + h.kind + '">' +
          '<span class="nm">' + esc(h.nm) + '</span><span class="fl">' + esc(h.sub) + '</span>' +
          '<span class="lv">' + h.kind + '</span></button>';
      }).join('') : '<div class="sr-more">没有匹配 “' + esc(q) + '” 的城市或花名</div>';
    }
    box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    out.addEventListener('click', function (e) {
      var b = e.target.closest('.sr-row'); if (!b) return;
      box.value = ''; out.innerHTML = '';
      var id = b.dataset.id;
      if (b.dataset.kind === '省份') { if (S.provByName[id]) selectProv(S.provByName[id]); }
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
    /* 省界 source 的 promoteId 是 adcode，feature-state 必须按 adcode 走；
       hash 与目录高亮用省名，两者分开存，别混成一个 id。 */
    if (!f.properties.id) f.properties.id = f.properties.name;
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
  function cssEscape(s) {
    return String(s).replace(/["\\]/g, '\\$&');
  }

  /* mode='flower' 左列放省份（同花城市按省区分）；mode='prov' 左列放花名（省内城市按花区分） */
  function renderRows(box, feats, mode) {
    box.innerHTML = feats.length ? feats.map(function (f) {
      var p = f.properties;
      var left = mode === 'prov' ? p.key : p.prov.replace(/省$|市$|自治区$|特别行政区$/, '');
      return '<button type="button" class="county-row" data-id="' + esc(p.id) + '">' +
        '<span class="code">' + esc(left) + '</span>' +
        '<span class="nm">' + esc(p.name) + '</span></button>';
    }).join('') : '<div class="sr-more">暂无同类城市</div>';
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

    if (p.key) {
      var same = S.keyCities[p.key] || [];
      el.dtLevel.textContent = p.level || '城市';
      el.dtName.textContent = p.name;
      el.dtSub.textContent = p.prov + ' · 全国 ' + same.length + ' 座城市选同一种花';
      el.dtFlowerBox.classList.remove('is-prov');
      el.dtFlowerLabel.textContent = '市花';
      el.dtFlower.textContent = p.flower;
      el.dtListLabel.textContent = '同花城市（点击定位，最多列 30 座）';
      renderRows(el.flowerList, same.slice(0, 30), 'flower');
      el.dtFooter.textContent = '来源：百度百科《市花》 · 点位为城市中心，非精确位置';
    } else {
      var name = p.name;
      var cfg = null;
      S.data.provinces.forEach(function (x) { if (x.name === name) cfg = x; });
      var kids = S.provCities[name] || [];
      var counts = {};
      kids.forEach(function (k) { counts[k.properties.key] = (counts[k.properties.key] || 0) + 1; });
      var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0] || '—';
      el.dtLevel.textContent = '省级行政区 · 省花 / 区花 / 市花';
      el.dtName.textContent = name;
      el.dtSub.textContent = '收录 ' + kids.length + ' 座城市 · 省内最常见：' + top + '（' + (counts[top] || 0) + ' 座）';
      el.dtFlowerBox.classList.add('is-prov');
      el.dtFlowerLabel.textContent = '省花 / 区花';
      el.dtFlower.textContent = cfg ? cfg.flowers.join('、') : (p.flower || '—');
      if (cfg && cfg.note) {
        el.dtSub.textContent += ' · ' + cfg.note;
      }
      el.dtListLabel.textContent = '省内城市（点击定位，最多列 40 座）';
      renderRows(el.flowerList, kids.slice(0, 40), 'prov');
      el.dtFooter.textContent = '来源：百度百科《省花》中国省区列表 · 边界 DataV.GeoAtlas';
    }
    el.flowerList.onclick = function (e) {
      var b = e.target.closest('.county-row'); if (!b) return;
      var f2 = S.cityById[b.dataset.id];
      if (f2) selectCity(f2);
    };
  }

  function bind() {
    var map = app.map;
    var HIT = ['city-dot', 'prov-fill'];
    map.on('mousemove', function (e) {
      var f = app.pick(e.point, HIT);
      if (!f) { map.getCanvas().style.cursor = ''; app.tooltip(null); return; }
      map.getCanvas().style.cursor = 'pointer';
      var p = f.properties;
      app.tooltip(f.layer.id === 'city-dot'
        ? '<b>' + esc(p.name) + '</b><br><span style="color:#f9a8d4">' + esc(p.flower) + '</span><br>' +
          '<span style="color:#7f93ab">' + esc(p.prov) + '</span>'
        : '<b>' + esc(p.name) + '</b><br><span style="color:#fde68a">' + esc(p.flower) + '</span><br>' +
          '<span style="color:#7f93ab">省花 / 区花 · 点击查看省内城市</span>', e.point.x, e.point.y);
    });
    map.on('mouseleave', function () { app.tooltip(null); });
    map.on('click', function (e) {
      var f = app.pick(e.point, HIT);
      if (!f) { setSel(null); app.fitAll({ animate: true }); return; }
      if (f.layer.id === 'city-dot') selectCity(plainFeature(f));
      else {
        if (!f.properties.id) f.properties.id = f.properties.name;
        selectProv(plainFeature(f));
      }
    });

    el.unitList.addEventListener('click', function (e) {
      var b = e.target.closest('[data-id], [data-p]'); if (!b) return;
      if (b.dataset.id && S.cityById[b.dataset.id]) selectCity(S.cityById[b.dataset.id]);
      else if (b.dataset.p && S.provByName[b.dataset.p]) selectProv(S.provByName[b.dataset.p]);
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
      app.setVisible('city-dot', ckCity.checked);
      app.setVisible('city-halo', ckCity.checked);
    });
    if (ckProv) ckProv.addEventListener('change', function () {
      app.map.setPaintProperty('prov-fill', 'fill-opacity', ckProv.checked ? 0.30 : 0);
    });
    if (ckBorder) ckBorder.addEventListener('change', function () { app.setVisible('prov-line', ckBorder.checked); });
    if (ckLabel) ckLabel.addEventListener('change', syncLabels);
    if (ckGrat) ckGrat.addEventListener('change', function () { app.setVisible('grat', ckGrat.checked); });
  }
})();
