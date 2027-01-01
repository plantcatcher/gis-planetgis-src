/* 中国雅思考点分布图 · 互动逻辑（基于 _shared/thematic 共享运行时）
 * 数据：data/meta.json + provinces/cities/centers.geojson（构建脚本 _g/build_cn_ielts.py）
 */
(function () {
  'use strict';
  var CFG = window.IE_CONFIG;
  var esc = Thematic.esc;
  var META = null, FILLS = [], CITIES = [], CENTERS = [];
  var q = '', fmt = '全部', selCenter = null, selProv = null, selCity = null, bm = 'img';
  var collapsed = {};
  var FILL_OP = CFG.FILL_OP;
  var NEEA_URL = 'https://news.neea.cn/IELTS/zh_CN/AE501EE2572D07FBE0530746C80AB527.html';

  function centerById(id) {
    for (var i = 0; i < CENTERS.length; i++) if (CENTERS[i].id === id) return CENTERS[i];
    return null;
  }
  function cityByName(name) {
    for (var i = 0; i < CITIES.length; i++) if (CITIES[i].city === name) return CITIES[i];
    return null;
  }
  function fmtColor(f) { return CFG.FMT_COLOR[f] || '#a5c8e8'; }
  // 保留名单原始 fmt 作为筛选、计数和配色的键。
  function fmtLabel(f) { return f === '纸笔' ? '纸笔（历史标签）' : f; }
  function matchFmt(c) { return fmt === '全部' || c.fmt === fmt; }
  function matchQ(c) {
    if (!q) return true;
    return (c.name + ' ' + c.city + ' ' + c.prov + ' ' + c.org + ' ' + c.fmt).toLowerCase().indexOf(q) >= 0;
  }
  function visCenters() {
    return META ? META.centers.filter(function (c) { return matchFmt(c) && matchQ(c); }) : [];
  }
  function visCities() {
    var m = {};
    visCenters().forEach(function (c) {
      if (!m[c.city]) m[c.city] = { city: c.city, prov: c.prov, cnt: 0, mc: 0, pb: 0 };
      m[c.city].cnt++;
      if (c.fmt === '机考') m[c.city].mc++;
      if (c.fmt === '纸笔') m[c.city].pb++;
    });
    return m;
  }
  function provCounts() {
    var m = {};
    visCenters().forEach(function (c) { m[c.prov] = (m[c.prov] || 0) + 1; });
    return m;
  }

  /* ── 着色与图层过滤表达式 ─────────────────────────────── */
  function fillExpr(counts) {
    var a = ['match', ['get', 's']];
    Object.keys(counts).forEach(function (k) { a.push(k, counts[k]); });
    a.push(-1);
    // MapLibre step 的 stop 是下界，故用上一档 max + 1
    var out = ['step', a, CFG.STEPS[0].color];
    for (var i = 1; i < CFG.STEPS.length; i++) {
      out.push(CFG.STEPS[i - 1].max + 1, CFG.STEPS[i].color);
    }
    return out;
  }
  function matchFilter(key, values) {
    var a = ['match', ['get', key]];
    values.forEach(function (v) { a.push(v, true); });
    a.push(false);
    return a;
  }
  function applyFillOpacity(m) {
    if (app.map.getLayer('ie-fill')) {
      app.map.setPaintProperty('ie-fill', 'fill-opacity', FILL_OP[m] == null ? 0.6 : FILL_OP[m]);
    }
  }
  function applyFilters() {
    var map = app.map, cs = visCenters(), cm = visCities(), pc = provCounts();
    if (!map.getLayer('ie-fill')) return;
    map.setPaintProperty('ie-fill', 'fill-color', fillExpr(pc));
    var cids = cs.map(function (c) { return c.id; });
    var cnames = Object.keys(cm);
    ['ct-glow', 'ct-ring', 'ct-core'].forEach(function (id) { map.setFilter(id, matchFilter('cid', cids)); });
    ['city-glow', 'city-ring', 'city-core'].forEach(function (id) { map.setFilter(id, matchFilter('city', cnames)); });
    map.setFilter('ie-sel-pt', ['==', ['get', 'cid'], selCenter || '__none__']);
    map.setFilter('city-sel-pt', ['==', ['get', 'city'], selCity || '__none__']);
    document.getElementById('sbCount').textContent = cs.length;
    document.getElementById('sbCities').textContent = cnames.length;
    document.getElementById('sbTip').textContent = (q || fmt !== '全部')
      ? ('当前筛选：' + (fmt === '全部' ? '全部标签' : fmtLabel(fmt)) + (q ? ' · 关键词「' + q + '」' : ''))
      : '放大到 5.5 级可展开单个考点 · 点省份或城市查看详情';
    renderLegend(pc);
    renderDirectory(cs);
    requestLabels();
  }

  var app = Thematic.create({
    slug: 'cn-ielts-centers',
    view: CFG.view, bounds: CFG.bounds, extent: CFG.extent,
    boundsMobile: CFG.boundsMobile,
    graticuleStep: CFG.graticuleStep,
    defaultBasemap: CFG.defaultBasemap,
    imgPaint: CFG.imgPaint,
    basemaps: CFG.basemaps,
    province: false,
    sources: {
      provinces: { data: 'data/provinces.geojson' },
      cities: { data: 'data/cities.geojson' },
      centers: { data: 'data/centers.geojson' }
    },
    layers: [
      { id: 'ie-fill', type: 'fill', source: 'provinces',
        filter: ['!=', ['get', 'name'], '九段线'],
        paint: { 'fill-color': CFG.NO_DATA, 'fill-opacity': 0.58 } },
      { id: 'ie-line', type: 'line', source: 'provinces',
        filter: ['!=', ['get', 'name'], '九段线'],
        paint: { 'line-color': '#0b1524', 'line-width': 0.75, 'line-opacity': 0.7 } },
      { id: 'jiu-line', type: 'line', source: 'provinces',
        filter: ['==', ['get', 'name'], '九段线'],
        paint: { 'line-color': '#e8eef7', 'line-width': 1.6, 'line-opacity': 0.9 } },
      { id: 'ie-sel-fill', type: 'fill', source: 'provinces',
        filter: ['==', ['get', 'name'], '__none__'],
        paint: { 'fill-color': '#ffffff', 'fill-opacity': 0.16 } },
      { id: 'ie-sel-line', type: 'line', source: 'provinces',
        filter: ['==', ['get', 'name'], '__none__'],
        paint: { 'line-color': '#ffffff', 'line-width': 2.4, 'line-opacity': 0.95 } },
      // 城市聚合环（低缩放）
      { id: 'city-glow', type: 'circle', source: 'cities', maxzoom: 5.5,
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, ['+', 7, ['*', 2.6, ['sqrt', ['get', 'cnt']]]], 5, ['+', 11, ['*', 3.4, ['sqrt', ['get', 'cnt']]]]],
          'circle-color': '#38bdf8', 'circle-opacity': 0.18, 'circle-blur': 0.8
        } },
      { id: 'city-ring', type: 'circle', source: 'cities', maxzoom: 5.5,
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, ['+', 6, ['*', 2.4, ['sqrt', ['get', 'cnt']]]], 5, ['+', 9, ['*', 3.2, ['sqrt', ['get', 'cnt']]]]],
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': '#7dd3fc', 'circle-stroke-width': 2.0, 'circle-stroke-opacity': 0.92
        } },
      { id: 'city-core', type: 'circle', source: 'cities', maxzoom: 5.5,
        paint: { 'circle-radius': 3.4, 'circle-color': '#38bdf8', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1 } },
      // 单考点环（高缩放）
      { id: 'ct-glow', type: 'circle', source: 'centers', minzoom: 5.5,
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 5.5, 10, 9, 22],
          'circle-color': ['get', 'color'], 'circle-opacity': 0.22, 'circle-blur': 0.7
        } },
      { id: 'ct-ring', type: 'circle', source: 'centers', minzoom: 5.5,
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 5.5, 7, 9, 13],
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': ['get', 'color'], 'circle-stroke-width': 2.2, 'circle-stroke-opacity': 0.95
        } },
      { id: 'ct-core', type: 'circle', source: 'centers', minzoom: 5.5,
        paint: {
          'circle-radius': 3.2, 'circle-color': ['get', 'color'],
          'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.1
        } },
      { id: 'city-sel-pt', type: 'circle', source: 'cities',
        filter: ['==', ['get', 'city'], '__none__'],
        paint: { 'circle-radius': 15, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2.6 } },
      { id: 'ie-sel-pt', type: 'circle', source: 'centers',
        filter: ['==', ['get', 'cid'], '__none__'],
        paint: { 'circle-radius': 15, 'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2.6 } }
    ],
    onReady: boot,
    onOverview: function () { clearSel(); app.fitBounds(CFG.bounds, { animate: true }); },
    onClose: clearSel
  });

  function loadJSON(u) { return fetch(u).then(function (r) { return r.json(); }); }

  /* ── 启动 ───────────────────────────────────────────────── */
  function boot() {
    app.fitBounds(CFG.bounds, { animate: false });
    Promise.all([
      loadJSON('data/meta.json'), loadJSON('data/provinces.geojson'),
      loadJSON('data/cities.geojson'), loadJSON('data/centers.geojson')
    ]).then(function (res) {
      META = res[0];
      FILLS = res[1].features.filter(function (f) { return f.properties && f.properties.name && f.properties.name !== '九段线'; });
      CITIES = res[2].features.map(function (f) { var p = f.properties; return { city: p.city, prov: p.prov, cnt: p.cnt, coord: f.geometry.coordinates }; });
      CENTERS = res[3].features.map(function (f) {
        var p = f.properties;
        return { id: p.cid, name: p.name, prov: p.prov, city: p.city, org: p.org, fmt: p.fmt,
                 precision: p.precision, color: fmtColor(p.fmt), coord: f.geometry.coordinates };
      });
      document.getElementById('fTotal').textContent = META.total;
      document.getElementById('fCities').textContent = META.cities;
      document.getElementById('fProvs').textContent = META.provinces;
      renderChips();
      applyFilters();
      var hash = parseHash();
      if (hash.c && centerById(hash.c)) selectCenter(hash.c, false);
      else if (hash.city && cityByName(hash.city)) selectCity(hash.city, false);
      else if (hash.p) selectProvince(hash.p, false);
      window.__ieReady = true;
    }).catch(function (e) { console.warn(e); });
    bind();
  }

  function parseHash() {
    var out = {}, h = (location.hash || '').replace(/^#/, '');
    h.split('&').forEach(function (kv) {
      var p = kv.split('=');
      if (p.length === 2) out[p[0]] = decodeURIComponent(p[1]);
    });
    return { c: out.c, p: out.p, city: out.city };
  }
  function writeHash() {
    var parts = [];
    if (selCenter) parts.push('c=' + encodeURIComponent(selCenter));
    else if (selCity) parts.push('city=' + encodeURIComponent(selCity));
    else if (selProv) parts.push('p=' + encodeURIComponent(selProv));
    try { history.replaceState(null, '', parts.length ? '#' + parts.join('&') : location.pathname + location.search); } catch (_) {}
  }

  /* ── 筛选 chips ─────────────────────────────────────────── */
  var FMTS = ['全部', '机考', '纸笔', '生活技能类', '名称未注明'];
  function renderChips() {
    var el = document.getElementById('fmtChips');
    if (!el || !META) return;
    el.innerHTML = FMTS.map(function (f) {
      var n = f === '全部' ? META.total : META.byFmt[f];
      var c = f === '全部' ? '#38bdf8' : fmtColor(f);
      return '<button type="button" data-f="' + f + '" class="' + (fmt === f ? 'active' : '') + '">' +
        '<i style="background:' + c + '"></i>' + fmtLabel(f) + ' ' + n + '</button>';
    }).join('');
    Array.prototype.forEach.call(el.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { fmt = b.getAttribute('data-f'); renderChips(); applyFilters(); });
    });
  }

  /* ── 左侧按省分组目录 ───────────────────────────────────── */
  function renderDirectory(list) {
    var el = document.getElementById('officeList');
    if (!el || !META) return;
    document.getElementById('dirCount').textContent = '(' + list.length + ')';
    var byProv = {};
    list.forEach(function (c) { (byProv[c.prov] = byProv[c.prov] || []).push(c); });
    var provs = Object.keys(byProv).sort(function (a, b) { return byProv[b].length - byProv[a].length || a.localeCompare(b, 'zh'); });
    var searching = !!(q || fmt !== '全部');
    if (!provs.length) { el.innerHTML = '<div class="empty-hit">没有匹配的考点，试试清空关键词或切换名称标签</div>'; }
    else {
      el.innerHTML = provs.map(function (p, pi) {
        var items = byProv[p];
        var open = searching || (collapsed[p] === undefined ? pi < 3 : !collapsed[p]);
        var hd = '<button type="button" class="dir-group-hd" data-p="' + esc(p) + '" aria-expanded="' + open + '">' +
          '<span style="color:#c7e6f7">' + esc(p) + '</span><span>' + items.length + ' 个 · ' + (open ? '收起' : '展开') + '</span></button>';
        var body = '<div class="dir-group-items"' + (open ? '' : ' hidden') + '>' + items.map(function (c) {
          return '<button type="button" class="of-item' + (selCenter === c.id ? ' active' : '') + '" data-id="' + c.id + '" style="--c:' + c.color + '">' +
            '<i></i><span><b>' + esc(c.name) + '</b><small>' + esc(c.city) + ' · ' + esc(c.org) + '</small></span>' +
            '<span class="of-yr">' + esc(c.fmt === '名称未注明' ? '—' : fmtLabel(c.fmt)) + '</span></button>';
        }).join('') + '</div>';
        return '<div class="dir-group">' + hd + body + '</div>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('.dir-group-hd'), function (b) {
        b.addEventListener('click', function () {
          var p = b.getAttribute('data-p');
          collapsed[p] = b.getAttribute('aria-expanded') === 'true';
          renderDirectory(list);
        });
      });
      Array.prototype.forEach.call(el.querySelectorAll('.of-item'), function (b) {
        b.addEventListener('click', function () { selectCenter(b.getAttribute('data-id'), true); });
      });
    }
    var ph = document.getElementById('provHits');
    if (!q || !FILLS.length) { ph.hidden = true; ph.innerHTML = ''; return; }
    var hits = FILLS.filter(function (f) {
      var p = f.properties;
      return (p.name + ' ' + (p.s || '')).toLowerCase().indexOf(q) >= 0 && provCounts()[p.s];
    }).slice(0, 12);
    if (!hits.length) { ph.hidden = true; ph.innerHTML = ''; return; }
    ph.hidden = false;
    ph.innerHTML = hits.map(function (f) {
      return '<button type="button" data-p="' + esc(f.properties.s || f.properties.name) + '">' + esc(f.properties.s || f.properties.name) + '</button>';
    }).join('');
    Array.prototype.forEach.call(ph.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { selectProvince(b.getAttribute('data-p'), true); });
    });
  }

  /* ── 图例 ───────────────────────────────────────────────── */
  function renderLegend(counts) {
    var el = document.getElementById('legend');
    if (!el) return;
    var rows = CFG.STEPS.map(function (st) {
      return '<span class="lg-row"><i style="background:' + st.color + '"></i>' + st.label + '</span>';
    }).join('');
    rows += '<div class="lg-sub">考点环颜色 · 入场须知名单中的名称标签</div>';
    FMTS.slice(1).forEach(function (f) {
      rows += '<span class="lg-row"><i class="lg-dot" style="color:' + fmtColor(f) + '"></i>' + fmtLabel(f) + '</span>';
    });
    el.innerHTML = '<div class="lg-cap">省级考点数量</div>' + rows +
      '<div class="lg-note">名称标签不代表当前可报名的考试形式。底色按<b>当前筛选结果</b>实时汇总。城市聚合环半径 ∝ √考点数；放大到 5.5 级后展开单个考点。</div>';
  }

  /* ── 选中与详情卡 ───────────────────────────────────────── */
  function setProvFilter(name) {
    var f = ['==', ['get', 'name'], name || '__none__'];
    ['ie-sel-fill', 'ie-sel-line'].forEach(function (id) {
      if (app.map.getLayer(id)) app.map.setFilter(id, f);
    });
  }
  function clearSel() {
    selCenter = null; selProv = null; selCity = null;
    setProvFilter(null);
    applyFilters();
    document.getElementById('detail').hidden = true;
    app.setDetailOpen(false);
    writeHash();
  }
  function selectCenter(id, fly) {
    var c = centerById(id);
    if (!c) return;
    selCenter = id; selProv = null; selCity = null;
    setProvFilter(null);
    app.tooltip(null);
    showCenter(id);
    if (fly) app.map.flyTo({ center: c.coord, zoom: Math.max(app.map.getZoom(), 6.6), duration: 850, essential: true });
    applyFilters();
    writeHash();
  }
  function selectCity(name, fly) {
    var ct = cityByName(name);
    if (!ct) return;
    selCity = name; selCenter = null; selProv = null;
    setProvFilter(null);
    app.tooltip(null);
    showCity(name);
    if (fly) {
      var cs = META.centers.filter(function (c) { return c.city === name; });
      if (cs.length > 1) {
        var b = [[999, 999], [-999, -999]];
        cs.forEach(function (c) {
          b[0][0] = Math.min(b[0][0], c.coord[0]); b[0][1] = Math.min(b[0][1], c.coord[1]);
          b[1][0] = Math.max(b[1][0], c.coord[0]); b[1][1] = Math.max(b[1][1], c.coord[1]);
        });
        app.map.fitBounds(b, { padding: 120, maxZoom: 8.5, duration: 800 });
      } else {
        app.map.flyTo({ center: ct.coord, zoom: Math.max(app.map.getZoom(), 6.6), duration: 800, essential: true });
      }
    }
    applyFilters();
    writeHash();
  }
  function selectProvince(name, fly) {
    if (!META) return;
    selProv = name; selCenter = null; selCity = null;
    setProvFilter(name);
    app.tooltip(null);
    showProvince(name);
    if (fly && FILLS) {
      for (var i = 0; i < FILLS.length; i++) {
        if (FILLS[i].properties.s === name && FILLS[i].properties.c) {
          app.map.flyTo({ center: FILLS[i].properties.c, zoom: Math.max(app.map.getZoom(), 5.2), duration: 800, essential: true });
          break;
        }
      }
    }
    applyFilters();
    writeHash();
  }
  function showCenter(id) {
    var c = centerById(id), el = document.getElementById('detail');
    el.hidden = false; app.setDetailOpen(true);
    document.getElementById('dtRole').textContent = 'IELTS TEST CENTRE · ' + c.id;
    document.getElementById('dtName').innerHTML = esc(c.name) + '<span class="dt-tag">' + esc(fmtLabel(c.fmt)) + '</span>';
    document.getElementById('dtSub').textContent = c.prov + ' · ' + c.city + ' · ' + c.org;
    document.getElementById('dtLb1').textContent = '名称标签';
    document.getElementById('dtV1').textContent = fmtLabel(c.fmt);
    document.getElementById('dtU1').textContent = '';
    document.getElementById('dtLb2').textContent = '所在城市';
    document.getElementById('dtV2').textContent = c.city;
    document.getElementById('dtU2').textContent = '';
    document.getElementById('dtLb3').textContent = '定位精度';
    document.getElementById('dtV3').textContent = c.precision === 'campus' ? '校区级' : '城市级';
    document.getElementById('dtU3').textContent = '';
    document.getElementById('dtDescLb').textContent = '机构与名单口径';
    document.getElementById('dtDesc').innerHTML =
      '<b>' + esc(c.org) + '</b><br>名称标签不代表当前可报名的考试形式。' +
      (c.fmt === '纸笔' ? '不能据此判断该考点已转为机考或已关闭。' : '') +
      '<br><a class="dt-link" href="' + NEEA_URL + '" target="_blank" rel="noopener">查看 NEEA 官方入校/入场要求 ›</a>';
    var same = META.centers.filter(function (x) { return x.city === c.city && x.id !== c.id; });
    document.getElementById('dtHistLb').textContent = '同城其他考点（' + same.length + '）';
    document.getElementById('dtHist').innerHTML = same.length
      ? '<div class="dt-list">' + same.map(function (x) {
          return '<button type="button" data-id="' + x.id + '">' + esc(x.name) + '</button>';
        }).join('') + '</div>'
      : '<p>' + esc(c.city) + '在名单中仅此 1 个考点。</p>';
    Array.prototype.forEach.call(document.querySelectorAll('#dtHist .dt-list button'), function (b) {
      b.addEventListener('click', function () { selectCenter(b.getAttribute('data-id'), true); });
    });
    document.getElementById('dtFooter').textContent = '来源：教育部教育考试院 · 核验 2026-12-30 · 具体考位以报名系统为准';
  }
  function showCity(name) {
    var cs = META.centers.filter(function (c) { return c.city === name; });
    var el = document.getElementById('detail');
    el.hidden = false; app.setDetailOpen(true);
    var mc = cs.filter(function (c) { return c.fmt === '机考'; }).length;
    var pb = cs.filter(function (c) { return c.fmt === '纸笔'; }).length;
    document.getElementById('dtRole').textContent = '城市考点汇总';
    document.getElementById('dtName').textContent = name;
    document.getElementById('dtSub').textContent = cs[0] ? cs[0].prov + ' · ' + cs.length + ' 个雅思考点' : '';
    document.getElementById('dtLb1').textContent = '考点数量';
    document.getElementById('dtV1').textContent = cs.length;
    document.getElementById('dtU1').textContent = '个';
    document.getElementById('dtLb2').textContent = '机考（名称标注）';
    document.getElementById('dtV2').textContent = mc;
    document.getElementById('dtU2').textContent = '个';
    document.getElementById('dtLb3').textContent = fmtLabel('纸笔');
    document.getElementById('dtV3').textContent = pb;
    document.getElementById('dtU3').textContent = '个';
    document.getElementById('dtDescLb').textContent = '考点清单';
    document.getElementById('dtDesc').innerHTML = '<div class="dt-list">' + cs.map(function (c) {
      return '<button type="button" data-id="' + c.id + '">' + esc(c.name) + '</button>';
    }).join('') + '</div>';
    document.getElementById('dtHistLb').textContent = '说明';
    document.getElementById('dtHist').innerHTML = '仅统计考点原名中带相应字样的记录，不代表当前可报名的考试形式。点上方考点名看详情。';
    Array.prototype.forEach.call(document.querySelectorAll('#dtDesc .dt-list button'), function (b) {
      b.addEventListener('click', function () { selectCenter(b.getAttribute('data-id'), true); });
    });
    document.getElementById('dtFooter').textContent = '来源：教育部教育考试院雅思考点入校/入场要求名单';
  }
  function showProvince(name) {
    var cs = META.centers.filter(function (c) { return c.prov === name; });
    var cityN = {};
    cs.forEach(function (c) { cityN[c.city] = 1; });
    var el = document.getElementById('detail');
    el.hidden = false; app.setDetailOpen(true);
    document.getElementById('dtRole').textContent = '省级考点汇总';
    document.getElementById('dtName').textContent = name;
    document.getElementById('dtSub').textContent = '共 ' + cs.length + ' 个考点，分布于 ' + Object.keys(cityN).length + ' 座城市';
    document.getElementById('dtLb1').textContent = '考点总数';
    document.getElementById('dtV1').textContent = cs.length;
    document.getElementById('dtU1').textContent = '个';
    document.getElementById('dtLb2').textContent = '覆盖城市';
    document.getElementById('dtV2').textContent = Object.keys(cityN).length;
    document.getElementById('dtU2').textContent = '座';
    document.getElementById('dtLb3').textContent = '全国排名';
    var rank = Object.keys(META.byProv).indexOf(name) + 1;
    document.getElementById('dtV3').textContent = rank > 0 ? rank : '—';
    document.getElementById('dtU3').textContent = rank > 0 ? '位' : '';
    document.getElementById('dtDescLb').textContent = '考点清单';
    document.getElementById('dtDesc').innerHTML = '<div class="dt-list">' + cs.map(function (c) {
      return '<button type="button" data-id="' + c.id + '">' + esc(c.city + '·' + c.name) + '</button>';
    }).join('') + '</div>';
    document.getElementById('dtHistLb').textContent = '说明';
    document.getElementById('dtHist').innerHTML = '底色按该省在名单内的考点数量着色；点上方任意考点看机构类型与定位精度。';
    Array.prototype.forEach.call(document.querySelectorAll('#dtDesc .dt-list button'), function (b) {
      b.addEventListener('click', function () { selectCenter(b.getAttribute('data-id'), true); });
    });
    document.getElementById('dtFooter').textContent = '来源：教育部教育考试院 · 核验 2026-12-30';
  }

  /* ── 标注（HTML 叠层 + 贪心避让）───────────────────────── */
  var LBL = { raf: 0 };
  var mctx = document.createElement('canvas').getContext('2d');
  function requestLabels() {
    if (LBL.raf) return;
    LBL.raf = requestAnimationFrame(function () { LBL.raf = 0; paintLabels(); });
  }
  function uiBoxes() {
    var out = [];
    ['.intro', '.detail', '.panel-gear', '.panel', '.statusbar', '.mobile-notice'].forEach(function (sel) {
      var n = document.querySelector(sel);
      if (!n || n.hidden) return;
      var r = n.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return;
      out.push(r);
    });
    return out;
  }
  function hitAny(box, boxes, ui) {
    for (var k = 0; k < ui.length; k++) {
      var o = ui[k];
      if (box.l < o.right && box.r > o.left && box.t < o.bottom && box.b > o.top) return true;
    }
    for (var j = 0; j < boxes.length; j++) {
      var v = boxes[j];
      if (box.l < v.r && box.r > v.l && box.t < v.b && box.b > v.t) return true;
    }
    return false;
  }
  function paintLabels() {
    var el = document.getElementById('labels');
    if (!el || !META) return;
    var ck = document.getElementById('ckLabel');
    if (ck && !ck.checked) { el.innerHTML = ''; return; }
    var W = el.clientWidth || window.innerWidth, H = el.clientHeight || window.innerHeight;
    var bd = app.map.getBounds(), ui = uiBoxes(), boxes = [], html = '';
    var zoom = app.map.getZoom(), cm = visCities();

    // 1) 城市标注（低缩放阶段：按缩放分级，避免东部密集区堆叠）
    if (zoom < 5.5) {
      var minCnt = zoom < 4.4 ? 3 : (zoom < 4.9 ? 2 : 1);
      var cs = CITIES.filter(function (c) { return cm[c.city] && (cm[c.city].cnt >= minCnt || selCity === c.city); })
        .sort(function (a, b) { return cm[b.city].cnt - cm[a.city].cnt; });
      cs.forEach(function (it) {
        if (it.coord[0] < bd.getWest() || it.coord[0] > bd.getEast() ||
            it.coord[1] < bd.getSouth() || it.coord[1] > bd.getNorth()) return;
        var pt = app.map.project(it.coord);
        var txt = it.city, w = txt.length * 12 + 52, h = 28;
        var OFF = [[0, -24], [0, 24], [0, -48], [0, 48], [44, -24], [-44, -24], [44, 24], [-44, 24]];
        var placed = null;
        for (var s = 0; s < OFF.length && !placed; s++) {
          var cx = pt.x + OFF[s][0], cy = pt.y + OFF[s][1];
          var box = { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2 };
          if (box.l < 6 || box.r > W - 6 || box.t < 6 || box.b > H - 6) continue;
          if (!hitAny(box, boxes, ui)) placed = { x: cx, y: cy, box: box };
        }
        if (!placed) return;
        boxes.push(placed.box);
        html += '<div class="olabel' + (selCity === it.city ? ' is-sel' : '') +
          '" style="left:' + placed.x.toFixed(1) + 'px;top:' + placed.y.toFixed(1) + 'px;--c:#38bdf8">' +
          esc(it.city) + '<em>' + cm[it.city].cnt + ' 个考点</em></div>';
      });
    } else if (selCenter) {
      var sel = centerById(selCenter);
      if (sel) {
        var pt = app.map.project(sel.coord);
        html += '<div class="olabel is-sel" style="left:' + pt.x.toFixed(1) + 'px;top:' + (pt.y - 16).toFixed(1) +
          'px;--c:' + sel.color + '">' + esc(sel.name) + '<em>' + esc(sel.city) +
          (sel.fmt === '纸笔' ? ' · 历史标签' : '') + '</em></div>';
      }
    }

    // 2) 省名标注（避开城市与 UI）
    var pc = provCounts();
    var cands = FILLS.filter(function (f) { return f.properties.c && pc[f.properties.s]; }).map(function (f) {
      var p = f.properties;
      return { t: p.s, c: p.c, sel: selProv === p.name, w: (p.s || '').length * 12 };
    });
    cands.sort(function (a, b) { return (b.sel ? 1e6 : 0) + b.w - ((a.sel ? 1e6 : 0) + a.w); });
    cands.forEach(function (it) {
      if (it.c[0] < bd.getWest() || it.c[0] > bd.getEast() ||
          it.c[1] < bd.getSouth() || it.c[1] > bd.getNorth()) return;
      var pt = app.map.project(it.c);
      if (pt.x < 30 || pt.x > W - 30 || pt.y < 24 || pt.y > H - 24) return;
      mctx.font = (it.sel ? '800 ' : '600 ') + '12px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      var w = mctx.measureText(it.t).width + 42, h = 24;
      var OFF = [[0, 0], [0, -22], [0, 22]];
      for (var s = 0; s < OFF.length; s++) {
        var cx = pt.x + OFF[s][0], cy = pt.y + OFF[s][1];
        var box = { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2 };
        if (box.l < 6 || box.r > W - 6 || box.t < 6 || box.b > H - 6) continue;
        if (!hitAny(box, boxes, ui)) {
          boxes.push(box);
          html += '<div class="glabel' + (it.sel ? ' is-sel' : '') +
            '" style="left:' + cx.toFixed(1) + 'px;top:' + cy.toFixed(1) + 'px">' + esc(it.t) +
            '<small>' + pc[it.t] + '</small></div>';
          break;
        }
      }
    });
    el.innerHTML = html;
  }

  /* ── 设置面板 ───────────────────────────────────────────── */
  function bindSettings() {
    var gear = document.getElementById('panelGear');
    var panel = document.getElementById('panel');
    var close = document.getElementById('panelClose');
    if (!gear || !panel) return;
    function isOpen() { return !panel.classList.contains('closed'); }
    function setOpen(open) {
      panel.classList.toggle('closed', !open);
      gear.hidden = open;
      gear.setAttribute('aria-expanded', String(open));
    }
    gear.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!isOpen()); });
    if (close) close.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('click', function (e) {
      if (!isOpen() || panel.contains(e.target) || gear.contains(e.target)) return;
      setOpen(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) setOpen(false); });
    var ckD = document.getElementById('ckDistrict');
    if (ckD) ckD.addEventListener('change', function () { app.setVisible('ie-fill', this.checked); });
    var ckG = document.getElementById('ckGraticule');
    if (ckG) ckG.addEventListener('change', function () { app.setVisible('grat', this.checked); });
    var bms = document.querySelectorAll('input[name="basemap"]');
    for (var j = 0; j < bms.length; j++) bms[j].addEventListener('change', function () { bm = this.value; applyFillOpacity(bm); });
  }

  /* ── 事件 ───────────────────────────────────────────────── */
  function bind() {
    var map = app.map;
    map.on('mousemove', 'ie-fill', function (e) {
      var f = e.features && e.features[0];
      if (!f || !f.properties) return;
      var p = f.properties, n = provCounts()[p.s] || 0;
      map.getCanvas().style.cursor = n ? 'pointer' : '';
      app.tooltip('<b>' + esc(p.s || p.name) + '</b><br>' + n + ' 个雅思考点<br><span style="color:#9fb4cd">点按看考点清单</span>', e.point.x, e.point.y);
    });
    map.on('mouseleave', 'ie-fill', function () { map.getCanvas().style.cursor = ''; app.tooltip(null); });
    map.on('click', 'ie-fill', function (e) {
      var f = e.features && e.features[0];
      if (f && f.properties && f.properties.name !== '九段线' && provCounts()[f.properties.s]) selectProvince(f.properties.s, false);
    });
    ['city-ring', 'city-core'].forEach(function (id) {
      map.on('mousemove', id, function (e) {
        var f = e.features && e.features[0];
        if (!f) return;
        var p = f.properties;
        map.getCanvas().style.cursor = 'pointer';
        app.tooltip('<b>' + esc(p.city) + '</b><br>' + p.cnt + ' 个雅思考点<br><span style="color:#9fb4cd">点按看城市考点清单</span>', e.point.x, e.point.y);
      });
      map.on('mouseleave', id, function () { map.getCanvas().style.cursor = ''; app.tooltip(null); });
      map.on('click', id, function (e) {
        var f = e.features && e.features[0];
        if (f) selectCity(f.properties.city, false);
      });
    });
    ['ct-ring', 'ct-core'].forEach(function (id) {
      map.on('mousemove', id, function (e) {
        var f = e.features && e.features[0];
        if (!f) return;
        var p = f.properties;
        map.getCanvas().style.cursor = 'pointer';
        app.tooltip('<b>' + esc(p.name) + '</b><br>' + esc(p.city + ' · ' + fmtLabel(p.fmt)) +
          '<br><span style="color:#9fb4cd">点按看考点详情</span>', e.point.x, e.point.y);
      });
      map.on('mouseleave', id, function () { map.getCanvas().style.cursor = ''; app.tooltip(null); });
      map.on('click', id, function (e) {
        var f = e.features && e.features[0];
        if (f) selectCenter(f.properties.cid, false);
      });
    });

    document.getElementById('search').addEventListener('input', function () {
      q = this.value.trim().toLowerCase();
      applyFilters();
    });
    document.getElementById('ckLabel').addEventListener('change', requestLabels);
    bindSettings();
    applyFillOpacity(bm);
    ['move', 'zoom', 'resize', 'moveend', 'zoomend', 'idle'].forEach(function (ev) { map.on(ev, requestLabels); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') clearSel(); });
  }
})();
