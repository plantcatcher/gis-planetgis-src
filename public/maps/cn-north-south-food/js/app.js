/* ═══════════════════════════════════════════════════════════
   一河分南北 · 中国南北饮食差异地图  /  交互逻辑
   数据：data/food-divide.json + data/provinces-divide.json
   切维度只换 paint 表达式，不 setData。
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var DATA = null, GEO = null;
  var byName = {}, dimKey = 'zone', activeGroup = null;
  var selectedName = null, map = null, labelsOn = true, bordersOn = true, lineOn = true;
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FIELD = { zone: 'nsZone', staple: 'nsStaple', taste: 'nsTaste' };
  var AMAP = {
    none: null,
    sat: ['01', '02', '03', '04'].map(function (s) {
      return 'https://wprd' + s + '.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=6';
    }),
    vec: ['01', '02', '03', '04'].map(function (s) {
      return 'https://wprd' + s + '.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=2&style=7';
    })
  };
  var BM = 'sat';
  var panelAutoFolded = false;
  var wasMobile = window.innerWidth <= 900;
  function isMobile() { return window.innerWidth <= 900; }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 2200);
  }
  function groupOf(dim, key) {
    var g = DATA.dimensions[dim].groups[key];
    return g || { label: '—', color: '#7d8e8a', desc: '' };
  }

  // ── 颜色 / 透明度表达式 ─────────────────────────────
  function colorExpr() {
    var g = DATA.dimensions[dimKey].groups, field = FIELD[dimKey];
    var e = ['match', ['get', field]];
    Object.keys(g).forEach(function (k) { e.push(k, g[k].color); });
    e.push('rgba(125,142,138,0.5)');
    return e;
  }
  function opacityExpr() {
    var field = FIELD[dimKey];
    var base = ['case', ['==', ['get', 'nsOk'], 0], 0.0, 0.68];
    if (activeGroup) {
      base = ['case', ['==', ['get', 'nsOk'], 0], 0.0,
        ['case', ['==', ['get', field], activeGroup], 0.92, 0.14]];
    }
    return base;
  }

  // ── 初始化 ──────────────────────────────────────────
  function boot() {
    Promise.all([
      fetch('data/food-divide.json').then(function (r) { return r.json(); }),
      fetch('data/provinces-divide.json').then(function (r) { return r.json(); })
    ]).then(function (arr) {
      DATA = arr[0]; GEO = arr[1];
      DATA.provinces.forEach(function (p) { byName[p.name] = p; });
      $('statProv').textContent = DATA.meta.provinceCount;
      $('statCross').textContent = DATA.meta.crossLineCount;
      buildDimTabs();
      buildComparePickers();
      renderPanel();
      renderCompare();
      initMap();
    }).catch(function (e) {
      console.error(e);
      document.body.insertAdjacentHTML('beforeend',
        '<div style="position:absolute;inset:0;display:grid;place-items:center;background:#10191b;color:#f2f0e8;font:14px sans-serif;z-index:99">数据加载失败，请刷新重试</div>');
    });
  }

  // ── 维度标签与图例 ──────────────────────────────────
  function buildDimTabs() {
    var wrap = $('dimTabs'); wrap.innerHTML = '';
    DATA.meta.dimOrder.forEach(function (k) {
      var d = DATA.dimensions[k], b = document.createElement('button');
      b.type = 'button'; b.textContent = d.short; b.dataset.k = k;
      b.className = (k === dimKey ? 'on' : '');
      b.addEventListener('click', function () {
        if (dimKey === k) return;
        dimKey = k; activeGroup = null;
        Array.prototype.forEach.call(wrap.children, function (x) { x.className = (x.dataset.k === k ? 'on' : ''); });
        if (map && map.getLayer('ns-fill')) {
          map.setPaintProperty('ns-fill', 'fill-color', colorExpr());
          map.setPaintProperty('ns-fill', 'fill-opacity', opacityExpr());
        }
        if (map && map.getLayer('cross-line')) {
          map.setLayoutProperty('cross-line', 'visibility', dimKey === 'zone' ? 'visible' : 'none');
        }
        renderPanel();
      });
      wrap.appendChild(b);
    });
  }

  function renderPanel() {
    var d = DATA.dimensions[dimKey];
    $('dimNote').textContent = d.note;
    var lg = $('legend'); lg.innerHTML = '';
    Object.keys(d.groups).forEach(function (k) {
      var g = d.groups[k], item = document.createElement('div');
      item.className = 'legend-item' + (activeGroup === k ? ' active' : '') + (activeGroup && activeGroup !== k ? ' dim' : '');
      item.title = g.desc;
      item.innerHTML = '<i class="legend-dot" style="background:' + g.color + '"></i><b>' + esc(g.label) + '</b>';
      item.addEventListener('click', function () {
        activeGroup = (activeGroup === k ? null : k);
        if (map && map.getLayer('ns-fill')) map.setPaintProperty('ns-fill', 'fill-opacity', opacityExpr());
        renderPanel();
      });
      lg.appendChild(item);
    });
    $('legendTip').textContent = dimKey === 'zone'
      ? '虚线描边 = 境内跨越秦岭—淮河（6 省）；西部牧区不按南北米面二分。'
      : '点图例可单独高亮一类；虚线为秦岭—淮河示意线。';
  }

  // ── 地图 ────────────────────────────────────────────
  function initMap() {
    var mobile = window.innerWidth <= 900;
    map = new maplibregl.Map({
      container: 'map',
      style: { version: 8, sources: {}, layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#10191b' } }] },
      center: mobile ? [106, 31.5] : [104, 35], zoom: mobile ? 2.9 : 3.6, minZoom: 2.5, maxZoom: 10,
      attributionControl: false, dragRotate: false, pitchWithRotate: false
    });
    window.__map = map;
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    map.touchZoomRotate.disableRotation();

    map.on('load', function () {
      if (mobile) { map.setPadding({ top: 20, bottom: Math.round(window.innerHeight * 0.54), left: 10, right: 10 }); }
      map.addSource('bm-sat', { type: 'raster', tiles: AMAP.sat, tileSize: 256, attribution: '© 高德地图' });
      map.addSource('bm-vec', { type: 'raster', tiles: AMAP.vec, tileSize: 256, attribution: '© 高德地图' });
      map.addLayer({ id: 'bm-sat-layer', type: 'raster', source: 'bm-sat', layout: { visibility: BM === 'sat' ? 'visible' : 'none' }, paint: { 'raster-opacity': 0.62, 'raster-saturation': -0.35 } });
      map.addLayer({ id: 'bm-vec-layer', type: 'raster', source: 'bm-vec', layout: { visibility: BM === 'vec' ? 'visible' : 'none' }, paint: { 'raster-opacity': 0.5, 'raster-saturation': -0.6, 'raster-brightness-max': 0.75 } });
      map.setPaintProperty('bg', 'background-color', BM === 'none' ? '#10191b' : 'rgba(16,25,27,0)');

      map.addSource('ns', { type: 'geojson', data: GEO });
      map.addLayer({ id: 'ns-fill', type: 'fill', source: 'ns',
        paint: { 'fill-color': colorExpr(), 'fill-opacity': opacityExpr() } });
      map.addLayer({ id: 'ns-line', type: 'line', source: 'ns',
        paint: { 'line-color': 'rgba(242,240,232,0.32)', 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 0.5, 6, 1.1, 9, 2] } });

      // 跨线省份虚线描边（仅在「南北」维度显示）
      map.addLayer({ id: 'cross-line', type: 'line', source: 'ns',
        filter: ['==', ['get', 'nsCross'], 1],
        layout: { visibility: dimKey === 'zone' ? 'visible' : 'none' },
        paint: { 'line-color': '#fff0c8', 'line-width': ['interpolate', ['linear'], ['zoom'], 3, 1.2, 7, 2.4], 'line-dasharray': [2.2, 1.6], 'line-opacity': 0.9 } });

      // 秦岭—淮河示意线（柔光 + 主线）
      map.addSource('ql', { type: 'geojson', data: { type: 'FeatureCollection', features: [{ type: 'Feature', properties: {}, geometry: DATA.qinlingLine }] } });
      map.addLayer({ id: 'ql-glow', type: 'line', source: 'ql',
        layout: { visibility: lineOn ? 'visible' : 'none' },
        paint: { 'line-color': '#fff0c8', 'line-width': 7, 'line-opacity': 0.18, 'line-blur': 3 } });
      map.addLayer({ id: 'ql-line', type: 'line', source: 'ql',
        layout: { visibility: lineOn ? 'visible' : 'none' },
        paint: { 'line-color': '#fff5de', 'line-width': 2.4, 'line-dasharray': [3.2, 2], 'line-opacity': 0.98 } });

      // 对照高亮层（甲=麦金 / 乙=稻青）
      map.addSource('cmpA', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addSource('cmpB', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addLayer({ id: 'cmpA-line', type: 'line', source: 'cmpA', paint: { 'line-color': '#ffcf73', 'line-width': 3.2, 'line-opacity': 0.98 } });
      map.addLayer({ id: 'cmpB-line', type: 'line', source: 'cmpB', paint: { 'line-color': '#5ce0b4', 'line-width': 3.2, 'line-opacity': 0.98 } });

      // 选中省份描边
      map.addSource('sel', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addLayer({ id: 'sel-line', type: 'line', source: 'sel',
        paint: { 'line-color': '#ffffff', 'line-width': 2.8, 'line-opacity': 0.96 } });

      map.on('mousemove', 'ns-fill', function (e) {
        if (e.features && e.features.length && e.features[0].properties.nsOk) {
          map.getCanvas().style.cursor = 'pointer';
        } else { map.getCanvas().style.cursor = ''; }
      });
      map.on('mouseleave', 'ns-fill', function () { map.getCanvas().style.cursor = ''; });
      map.on('click', 'ns-fill', function (e) {
        if (!e.features || !e.features.length) return;
        var pr = e.features[0].properties;
        if (!pr.nsOk) return;
        selectProvince(pr.name, true);
      });
      map.on('click', function (e) {
        var f = map.queryRenderedFeatures(e.point, { layers: ['ns-fill'] });
        if (!f.length || !f[0].properties.nsOk) { clearSelection(); }
      });

      buildLabels();
      buildLineLabels();
      map.on('move', positionAll);
      map.on('zoom', positionAll);
      map.on('resize', positionAll);
      positionAll();
      syncCompareHighlight();
      if (!REDUCED && !mobile) { map.easeTo({ zoom: 3.9, duration: 900 }); }
    });
  }

  // ── DOM 标注 ────────────────────────────────────────
  var labelItems = [], lineLabelItems = [];
  function buildLabels() {
    var host = $('labels'); host.innerHTML = ''; labelItems = [];
    GEO.features.forEach(function (f) {
      var pr = f.properties;
      if (!pr.nsOk || !pr.center) return;
      var el = document.createElement('div');
      el.className = 'maplabel' + (pr.nsShort && pr.nsShort.length > 1 ? ' tiny' : '');
      el.textContent = pr.nsShort || '';
      el.title = pr.name || '';
      el.addEventListener('click', function (ev) { ev.stopPropagation(); selectProvince(pr.name, true); });
      host.appendChild(el);
      labelItems.push({ el: el, coord: pr.center, name: pr.name });
    });
  }
  function buildLineLabels() {
    var host = $('lineLabels'); host.innerHTML = ''; lineLabelItems = [];
    (DATA.qinlingLabels || []).forEach(function (l) {
      var el = document.createElement('div');
      el.className = 'linelabel';
      el.textContent = l.text;
      host.appendChild(el);
      lineLabelItems.push({ el: el, coord: l.coord });
    });
  }
  function positionAll() {
    if (!map) return;
    var z, c, w, h;
    try { z = map.getZoom(); c = map.getCanvas(); w = window.innerWidth; h = window.innerHeight; }
    catch (e) { return; }
    var show = z >= 3.4 && labelsOn;
    labelItems.forEach(function (it) {
      var p;
      try { p = map.project(it.coord); } catch (e) { it.el.style.display = 'none'; return; }
      var vis = show && p.x > -30 && p.x < w + 30 && p.y > -20 && p.y < h + 20;
      it.el.style.display = vis ? '' : 'none';
      if (vis) { it.el.style.left = p.x + 'px'; it.el.style.top = p.y + 'px'; }
      it.el.classList.toggle('on', it.name === selectedName);
    });
    lineLabelItems.forEach(function (it) {
      var p;
      try { p = map.project(it.coord); } catch (e) { it.el.hidden = true; return; }
      var vis = lineOn && z <= 6.5 && p.x > -40 && p.x < w + 40 && p.y > -20 && p.y < h + 20;
      it.el.hidden = !vis;
      if (vis) { it.el.style.left = p.x + 'px'; it.el.style.top = p.y + 'px'; }
    });
  }

  // ── 选中省份 ────────────────────────────────────────
  function setDetailState(on) {
    document.body.classList.toggle('has-detail', on);
    // 移动端详情卡与左侧面板同为底部抽屉：打开详情卡时自动收起面板，关闭时恢复
    if (isMobile()) {
      if (on) {
        if (!$('panel').classList.contains('folded')) {
          $('panel').classList.add('folded');
          panelAutoFolded = true;
        } else { panelAutoFolded = false; }
      } else if (panelAutoFolded) {
        $('panel').classList.remove('folded');
        panelAutoFolded = false;
      }
    }
  }
  function selectProvince(name, fly) {
    var p = byName[name];
    if (!p) return;
    selectedName = name;
    var feats = GEO.features.filter(function (f) { return f.properties.name === name; });
    if (map && map.getSource('sel')) map.getSource('sel').setData({ type: 'FeatureCollection', features: feats });
    if (isMobile()) $('settings').hidden = true;
    setDetailState(true);
    renderDetail(p);
    if (fly && feats.length) {
      var b = bboxOf(feats[0]);
      if (b) {
        var pad = window.innerWidth <= 900 ? 90 : 150;
        map.fitBounds([[b[0], b[1]], [b[2], b[3]]], { padding: { top: pad, bottom: pad, left: pad, right: pad }, maxZoom: 6.6, duration: REDUCED ? 0 : 850 });
      }
    }
    $('overview').hidden = false;
    positionAll();
  }
  function clearSelection() {
    if (!selectedName) return;
    selectedName = null;
    if (map && map.getSource('sel')) map.getSource('sel').setData({ type: 'FeatureCollection', features: [] });
    $('detail').hidden = true;
    $('overview').hidden = true;
    setDetailState(false);
    positionAll();
  }

  function renderDetail(p) {
    var dt = $('detail');
    dt.classList.remove('is-south', 'is-transition', 'is-pastoral');
    if (p.zone === 'south') dt.classList.add('is-south');
    else if (p.zone === 'transition') dt.classList.add('is-transition');
    else if (p.zone === 'pastoral') dt.classList.add('is-pastoral');
    dt.classList.add('enter');
    $('dtSeal').textContent = p.short;
    $('dtAdcode').textContent = p.adcode;
    $('dtName').textContent = p.name;
    $('dtTagline').textContent = p.tagline;

    var zg = groupOf('zone', p.zone);
    var badges = '<span class="dt-badge"><i style="background:' + zg.color + '"></i>' + esc(zg.label) + '</span>';
    if (p.crossLine) badges += '<span class="dt-badge cross">⌁ 境内跨秦岭—淮河</span>';
    ['staple', 'taste'].forEach(function (k) {
      var g = groupOf(k, p[k]);
      badges += '<span class="dt-badge"><i style="background:' + g.color + '"></i>' + esc(g.label) + '</span>';
    });
    $('dtBadges').innerHTML = badges;
    $('dtNote').textContent = p.note;
    $('dtFacts').innerHTML =
      '<div><dt>冬季餐桌</dt><dd>' + esc(p.winter) + '</dd></div>' +
      '<div><dt>代表食材</dt><dd>' + esc(p.ingredients) + '</dd></div>' +
      '<div><dt>节令食俗</dt><dd>' + esc(p.festival) + '</dd></div>';
    $('dtDishCount').textContent = p.dishes.length + ' 道';
    var list = '';
    p.dishes.forEach(function (d) {
      list += '<li class="dish-item"><div class="dish-name">' + esc(d.name) +
        '<span class="dish-type">' + esc(d.type) + '</span></div>' +
        '<div class="dish-desc">' + esc(d.desc) + '</div></li>';
    });
    $('dishList').innerHTML = list;
    $('dtFooter').textContent = '中心城市：' + p.capital + ' · 主食与口味口径同「中国味道地图」';
    dt.hidden = false;
    void dt.offsetWidth;
    requestAnimationFrame(function () { dt.classList.remove('enter'); });
  }

  // ── 南北对照 ────────────────────────────────────────
  function buildComparePickers() {
    ['cmpA', 'cmpB'].forEach(function (id, i) {
      var sel = $(id); sel.innerHTML = '';
      DATA.provinces.forEach(function (p) {
        var o = document.createElement('option');
        o.value = p.name; o.textContent = p.short + ' · ' + p.name;
        sel.appendChild(o);
      });
      sel.value = i === 0 ? '北京市' : '广东省';
      sel.addEventListener('change', function () {
        if ($('cmpA').value === $('cmpB').value) {
          toast('甲乙方选了同一个省，换个省对照更有意思');
        }
        renderCompare();
      });
    });
    $('cmpRandom').addEventListener('click', randomCompare);
    $('cmpLocate').addEventListener('click', locateCompare);
  }
  function sideBadge(p) {
    var g = groupOf('zone', p.zone);
    return '<i style="background:' + g.color + ';color:#10191b">' + esc(g.label) + '</i>';
  }
  function renderCompare() {
    var a = byName[$('cmpA').value], b = byName[$('cmpB').value];
    if (!a || !b) return;
    var box = $('cmpResult'); box.hidden = false;
    var rows = [
      ['主食', groupOf('staple', a.staple).label, groupOf('staple', b.staple).label, true],
      ['口味', groupOf('taste', a.taste).label, groupOf('taste', b.taste).label, true],
      ['冬季', a.winter, b.winter, false],
      ['食材', a.ingredients, b.ingredients, false],
      ['节令', a.festival, b.festival, false],
      ['代表菜', a.dishes.slice(0, 2).map(function (d) { return d.name; }).join('、'),
        b.dishes.slice(0, 2).map(function (d) { return d.name; }).join('、'), true]
    ];
    var html = '<div class="cmp-head"><div class="cmp-side"><b>' + esc(a.short + ' ' + a.name) + '</b>' + sideBadge(a) +
      '</div><span class="cmp-mid">对照</span><div class="cmp-side"><b>' + esc(b.short + ' ' + b.name) + '</b>' + sideBadge(b) + '</div></div><div class="cmp-rows">';
    rows.forEach(function (r) {
      html += '<div class="cmp-row' + (r[3] ? ' cmp-strong' : '') + '"><span>' + esc(r[1]) +
        '</span><em>' + esc(r[0]) + '</em><span>' + esc(r[2]) + '</span></div>';
    });
    html += '</div>';
    var za = groupOf('zone', a.zone).label, zb = groupOf('zone', b.zone).label;
    var summary;
    if (a.name === b.name) summary = '同一个省，表里互为镜像。再换一个省，就能看出南北之别。';
    else if (a.zone !== b.zone) summary = za + ' 对 ' + zb + '：' + a.short + '与' + b.short +
      '在主食、冬季保存与调味上的分野，正是秦岭—淮河与气候梯度写下的结果。';
    else summary = '两省同属' + za + '，大格局相近，差别更多来自物产、海岸线与迁徙史。';
    if (a.crossLine) summary += '（' + a.name + '境内跨秦岭—淮河）';
    if (b.crossLine) summary += '（' + b.name + '境内跨秦岭—淮河）';
    html += '<p class="cmp-summary">' + esc(summary) + '</p>';
    box.innerHTML = html;
    syncCompareHighlight();
  }
  function syncCompareHighlight() {
    if (!map || !map.getSource('cmpA')) return;
    var a = $('cmpA').value, b = $('cmpB').value;
    map.getSource('cmpA').setData({ type: 'FeatureCollection', features: GEO.features.filter(function (f) { return f.properties.name === a; }) });
    map.getSource('cmpB').setData({ type: 'FeatureCollection', features: GEO.features.filter(function (f) { return f.properties.name === b; }) });
  }
  function randomCompare() {
    var pool = DATA.provinces.filter(function (p) { return p.zone !== 'pastoral'; });
    var a = pool[Math.floor(Math.random() * pool.length)];
    var other = pool.filter(function (p) { return p.name !== a.name && p.zone !== a.zone; });
    var b = other[Math.floor(Math.random() * other.length)] || pool.find(function (p) { return p.name !== a.name; });
    $('cmpA').value = a.name; $('cmpB').value = b.name;
    renderCompare();
  }
  function locateCompare() {
    var names = [$('cmpA').value, $('cmpB').value];
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    names.forEach(function (n) {
      var feats = GEO.features.filter(function (f) { return f.properties.name === n; });
      feats.forEach(function (f) {
        var fb = bboxOf(f);
        if (fb) { b[0] = Math.min(b[0], fb[0]); b[1] = Math.min(b[1], fb[1]); b[2] = Math.max(b[2], fb[2]); b[3] = Math.max(b[3], fb[3]); }
      });
    });
    if (b[0] === Infinity) return;
    var pad = window.innerWidth <= 900 ? 70 : 130;
    map.fitBounds([[b[0], b[1]], [b[2], b[3]]], { padding: { top: pad, bottom: pad, left: pad, right: pad }, duration: REDUCED ? 0 : 850 });
    $('overview').hidden = false;
  }

  // ── 搜索 ────────────────────────────────────────────
  function doSearch(q) {
    q = (q || '').trim().toLowerCase();
    var res = $('searchResults');
    if (!q) { res.innerHTML = ''; return; }
    var hits = [];
    DATA.provinces.forEach(function (p) {
      var score = 0, matched = '';
      if (p.name.toLowerCase().indexOf(q) >= 0) { score = 100; matched = p.tagline; }
      else if (p.short === q) { score = 95; matched = p.tagline; }
      else if (p.capital.toLowerCase().indexOf(q) >= 0) { score = 80; matched = p.tagline; }
      else {
        var andFields = [
          [groupOf('zone', p.zone).label + ' ' + groupOf('staple', p.staple).label + ' ' + groupOf('taste', p.taste).label, 60],
          [p.winter, 50], [p.ingredients, 45], [p.festival, 45], [p.note, 35], [p.tagline, 30]
        ];
        andFields.forEach(function (f) {
          if (f[0].toLowerCase().indexOf(q) >= 0 && score < f[1]) { score = f[1]; matched = f[0]; }
        });
        p.dishes.forEach(function (d) {
          if (d.name.toLowerCase().indexOf(q) >= 0 && score < 70) { score = 70; matched = d.name; }
          else if (d.desc.toLowerCase().indexOf(q) >= 0 && score < 25) { score = 25; matched = d.name; }
        });
      }
      if (score) hits.push({ p: p, score: score, matched: matched });
    });
    hits.sort(function (x, y) { return y.score - x.score; });
    if (!hits.length) {
      res.innerHTML = '<div style="padding:12px;font-size:11px;color:var(--cream-faint)">没找到相关省份、菜品或食俗</div>'; return;
    }
    var html = '';
    hits.slice(0, 10).forEach(function (h) {
      html += '<div class="sr-item" data-n="' + esc(h.p.name) + '"><span class="sr-seal">' + esc(h.p.short) + '</span>' +
        '<span class="sr-body"><b>' + esc(h.p.name) + '</b><small>' + esc(h.matched) + '</small></span><span class="sr-arrow">›</span></div>';
    });
    res.innerHTML = html;
    Array.prototype.forEach.call(res.querySelectorAll('.sr-item'), function (el) {
      el.addEventListener('click', function () { selectProvince(el.dataset.n, true); });
    });
  }

  // ── 工具 ────────────────────────────────────────────
  function bboxOf(f) {
    if (!f || !f.geometry) return null;
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    (function walk(c) {
      if (typeof c[0] === 'number') {
        if (c[0] < b[0]) b[0] = c[0]; if (c[1] < b[1]) b[1] = c[1];
        if (c[0] > b[2]) b[2] = c[0]; if (c[1] > b[3]) b[3] = c[1];
      } else { for (var i = 0; i < c.length; i++) walk(c[i]); }
    })(f.geometry.coordinates);
    if (b[0] === Infinity) return null;
    return b;
  }

  // ── 事件绑定 ────────────────────────────────────────
  function bindUI() {
    $('dtClose').addEventListener('click', clearSelection);
    $('overview').addEventListener('click', function () {
      clearSelection();
      map.fitBounds([[73, 17], [136, 54]], { padding: 20, duration: REDUCED ? 0 : 800 });
    });
    var si = $('searchInput');
    si.addEventListener('input', function () { doSearch(si.value); });
    si.addEventListener('keydown', function (e) { if (e.key === 'Escape') { si.value = ''; doSearch(''); si.blur(); } });

    $('brandFold').addEventListener('click', function () {
      var folded = $('brand').classList.toggle('folded');
      document.body.classList.toggle('brand-folded', folded);
      $('brandFold').title = folded ? '展开标题' : '收起标题';
      $('brandFold').setAttribute('aria-label', $('brandFold').title);
      $('brandFold').setAttribute('aria-expanded', folded ? 'false' : 'true');
    });
    $('panelFold').addEventListener('click', function () {
      var folded = $('panel').classList.toggle('folded');
      if (!folded) {
        panelAutoFolded = false;
        if (isMobile()) {
          $('settings').hidden = true;
          if (selectedName) clearSelection();
        }
      }
      $('panelFold').title = folded ? '展开面板' : '收起面板';
      $('panelFold').setAttribute('aria-label', $('panelFold').title);
      $('panelFold').setAttribute('aria-expanded', folded ? 'false' : 'true');
    });
    window.addEventListener('resize', function () {
      var mobile = isMobile();
      if (mobile === wasMobile) return;
      wasMobile = mobile;
      if (mobile) {
        $('settings').hidden = true;
        if (selectedName && !$('panel').classList.contains('folded')) {
          $('panel').classList.add('folded');
          panelAutoFolded = true;
        }
      } else if (panelAutoFolded) {
        $('panel').classList.remove('folded');
        panelAutoFolded = false;
      }
    });

    function setLine(on) {
      lineOn = on;
      $('lineToggle').classList.toggle('on', on);
      $('ckLine').checked = on;
      if (map && map.getLayer('ql-line')) {
        map.setLayoutProperty('ql-line', 'visibility', on ? 'visible' : 'none');
        map.setLayoutProperty('ql-glow', 'visibility', on ? 'visible' : 'none');
      }
      positionAll();
    }
    $('lineToggle').addEventListener('click', function () { setLine(!lineOn); });
    $('ckLine').addEventListener('change', function () { setLine(this.checked); });

    $('gear').classList.add('show');
    $('gear').addEventListener('click', function () {
      var open = $('settings').hidden;
      // 移动端设置卡与详情卡同为浮层：打开设置时先收起详情卡，保持面板折叠
      if (open && isMobile() && selectedName) {
        panelAutoFolded = false;
        clearSelection();
      }
      $('settings').hidden = !open;
    });
    $('settingsClose').addEventListener('click', function () { $('settings').hidden = true; });
    Array.prototype.forEach.call($('bmSeg').children, function (b) {
      b.addEventListener('click', function () {
        BM = b.dataset.bm;
        Array.prototype.forEach.call($('bmSeg').children, function (x) { x.className = (x === b ? 'on' : ''); });
        setBasemap(BM);
      });
    });
    $('ckLabel').addEventListener('change', function () { labelsOn = this.checked; positionAll(); });
    $('ckBorder').addEventListener('change', function () {
      bordersOn = this.checked;
      if (map && map.getLayer('ns-line')) map.setLayoutProperty('ns-line', 'visibility', bordersOn ? 'visible' : 'none');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { clearSelection(); $('settings').hidden = true; }
    });
  }

  function setBasemap(bm) {
    if (!map) return;
    if (map.getLayer('bm-sat-layer')) {
      map.setLayoutProperty('bm-sat-layer', 'visibility', bm === 'sat' ? 'visible' : 'none');
      map.setLayoutProperty('bm-vec-layer', 'visibility', bm === 'vec' ? 'visible' : 'none');
      map.setPaintProperty('bg', 'background-color', bm === 'none' ? '#10191b' : 'rgba(16,25,27,0)');
    }
  }

  bindUI();
  boot();
})();
