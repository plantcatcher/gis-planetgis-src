/* 加拿大邮政编码互动地图 · ca-postal-codes
   点击任意省与地区 → 右侧 FSA 与主要城市；按 6 位 postal code、3 位 FSA、城市名或省名即时搜索。
   参考 de-postal-codes 查询型模板。

   数据（_g/build_ca_postal_map.py 生成）：
     data/areas.geojson      13 省与地区（属性 code,name,nameZh,nameEn,region,n,munis,segs,center,seg2 等）
     data/districts.json     7324 地名（p,n,z,rep,city,lat,lon,fsas）
     data/postal-index.json  1665 个 FSA → 省代码
*/
(function () {
  'use strict';

  var CFG = window.CAPC_CONFIG;
  var fmt = Thematic.fmt, esc = Thematic.esc;
  var COLORS = CFG.COLORS, REGIONS = CFG.REGIONS;

  var el = {};
  ['fZip', 'fMuni', 'fArea', 'searchInput', 'searchResults', 'unitList',
   'detail', 'dtLevel', 'dtName', 'dtSub', 'dtCode', 'dtCodeLabel', 'dtCopy', 'dtMeta',
   'dtChildrenLabel', 'muniList', 'segList', 'dtFooter'].forEach(function (id) {
    el[id] = document.getElementById(id);
  });

  var S = {
    feats: [], byCode: {}, districts: [], districtByArea: {},
    fsaProv: {}, zipCity: {}, segState: {}, segCities: {}, segRep: {},
    idx: [], sel: null, hi: null, labelsOn: true
  };

  function hyp(z) { return z || '—'; }
  function groupOf(region) {
    for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i].key === region) return REGIONS[i];
    return REGIONS[REGIONS.length - 1];
  }
  function fmtPostal(z) {
    z = String(z || '').replace(/\s/g, '').toUpperCase();
    return z.length === 6 ? z.slice(0, 3) + ' ' + z.slice(3) : z;
  }
  function plainFeature(f) {
    var props = {};
    for (var k in f.properties) if (Object.prototype.hasOwnProperty.call(f.properties, k)) props[k] = f.properties[k];
    return { type: 'Feature', properties: props, geometry: f.geometry };
  }
  /* 北部地区含大量外海岛屿，整体 bbox 会把中心拉偏；标注与飞行只用面积最大的主多边形。 */
  function mainBbox(geom) {
    if (!geom) return null;
    if (geom.type === 'Polygon') return Thematic.bboxOf(geom);
    if (geom.type !== 'MultiPolygon' || !geom.coordinates.length) return null;
    var best = null, bestArea = -1;
    geom.coordinates.forEach(function (poly) {
      var b = Thematic.bboxOf({ type: 'Polygon', coordinates: poly });
      if (!b) return;
      var a = (b[2] - b[0]) * (b[3] - b[1]);
      if (a > bestArea) { bestArea = a; best = b; }
    });
    return best;
  }

  function colorExpr() {
    var a = ['match', ['get', 'region']];
    REGIONS.forEach(function (g) { a.push(g.key, g.color); });
    a.push('#7c8eb0');
    return a;
  }
  function opacityExpr() {
    var base = S.hi
      ? ['case', ['==', ['get', 'region'], S.hi], 0.88, 0.1]
      : 0.68;
    return ['case', ['boolean', ['feature-state', 'selected'], false], 0.14, base];
  }

  /* 左抽屉占屏，fit 时把可视中心让到地图右侧 */
  function fitPadding() {
    return window.innerWidth <= 900
      ? { left: 12, right: 12, top: 12, bottom: 56 }
      : { left: 372, right: 28, top: 24, bottom: 24 };
  }

  /* ── 启动 ── */
  var app = Thematic.create({
    slug: 'ca-postal-codes',
    view: CFG.view, bounds: CFG.bounds, boundsMobile: CFG.boundsMobile, extent: CFG.extent,
    graticuleStep: CFG.graticuleStep,
    defaultBasemap: CFG.defaultBasemap,
    imgPaint: CFG.imgPaint,
    basemaps: CFG.basemaps,
    province: false,
    sources: {
      pref: { data: 'data/areas.geojson', promoteId: 'code' },
      sel: { data: Thematic.EMPTY, promoteId: 'code' }
    },
    layers: [
      { id: 'postal-fill', type: 'fill', source: 'pref',
        paint: { 'fill-color': colorExpr(), 'fill-opacity': opacityExpr() } },
      { id: 'pref-line', type: 'line', source: 'pref',
        paint: { 'line-color': '#ffffff', 'line-width': 0.8, 'line-opacity': 0.4 } },
      { id: 'sel-halo', type: 'line', source: 'sel', layout: { visibility: 'none' },
        paint: { 'line-color': '#7dd3fc', 'line-width': 7, 'line-opacity': 0, 'line-blur': 2 } },
      { id: 'sel-line', type: 'line', source: 'sel', layout: { visibility: 'none' },
        paint: { 'line-color': '#ffffff', 'line-width': 2.2, 'line-opacity': 0.95 } }
    ],
    onReady: boot,
    onOverview: function () { setSel(null); app.fitAll({ animate: true, padding: fitPadding() }); },
    onClose: function () { setSel(null); }
  });
  window.__app = app;

  function boot() {
    Promise.all([
      fetch('data/areas.geojson').then(function (r) { return r.json(); }),
      fetch('data/districts.json').then(function (r) { return r.json(); }),
      fetch('data/postal-index.json').then(function (r) { return r.json(); })
    ]).then(function (res) {
      S.feats = res[0].features || [];
      S.districts = res[1] || [];
      S.fsaProv = res[2] || {};
      buildIndex();
      el.fZip.textContent = fmt(CFG.TOTAL_POSTCODES, 0);
      el.fMuni.textContent = fmt(CFG.TOTAL_DISTRICTS, 0);
      el.fArea.textContent = fmt(CFG.TOTAL_AREAS, 0);
      renderUnitList();
      renderLegend();
      bind();
      bindSearch();
      bindPanel();
      app.fitAll({ animate: false, padding: fitPadding() });
      updateLabels();
      window.__caPostalReady = true;
      var m = location.hash.match(/^#u\/([A-Z]{2})$/);
      if (m) goToCode(m[1]);
      window.addEventListener('hashchange', function () {
        var h = location.hash.match(/^#u\/([A-Z]{2})$/);
        if (h) {
          if (String(S.sel ? S.sel.properties.code : '') !== h[1]) goToCode(h[1]);
          return;
        }
        if (S.sel || !el.detail.hidden) { setSel(null); app.fitAll({ animate: true, padding: fitPadding() }); }
      });
    }).catch(function (err) {
      console.error('[ca-postal-codes] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  /* 搜索索引：省名 / 省缩写 / 城市名 / FSA / 6 位 postal code */
  function buildIndex() {
    S.feats.forEach(function (f) {
      var p = f.properties;
      S.byCode[String(p.code)] = f;
      S.districtByArea[String(p.code)] = [];
      S.idx.push([p.nameZh, p.nameEn, 'area', p.code]);
      S.idx.push([p.nameEn, p.nameZh, 'area', p.code]);
      S.idx.push([p.code, p.nameZh, 'code', p.code]);
      String(p.seg2 || '').split(',').forEach(function (kv) {
        if (!kv) return;
        var s = kv.split(':')[0];
        if (s && !S.segState[s]) {
          S.segState[s] = p.code;
          S.segCities[s] = p.nameZh;
          S.idx.push([s, p.nameZh + ' · FSA', 'seg', p.code]);
        }
      });
    });
    S.districts.forEach(function (d) {
      if (S.districtByArea[d.p]) S.districtByArea[d.p].push(d);
      S.idx.push([d.n, d.city + ' · ' + d.z + ' 个 FSA', 'city', d.p]);
      String(d.fsas || '').split(',').forEach(function (fsa) {
        if (/^[A-Z]\d[A-Z]$/.test(fsa)) {
          if (!S.zipCity[fsa]) S.zipCity[fsa] = d.n;
          if (!S.segRep[fsa]) S.segRep[fsa] = fsa;
        }
      });
    });
  }

  /* ── 目录：按分组平铺省与地区 ── */
  function renderUnitList() {
    var groups = {};
    S.feats.forEach(function (f) {
      var p = f.properties;
      (groups[p.region] || (groups[p.region] = [])).push(f);
    });
    var html = '';
    REGIONS.forEach(function (g) {
      var arr = groups[g.key]; if (!arr || !arr.length) return;
      html += '<button type="button" class="unit-prov" data-code="' + esc(g.key) + '">' +
        esc(g.name) + '<i>' + arr.length + ' 个省与地区 ›</i></button>';
      arr.forEach(function (f) {
        var p = f.properties;
        html += '<button type="button" class="unit-row" data-code="' + p.code + '">' +
          '<span class="code">' + p.code + '</span>' +
          '<span class="nm">' + esc(p.nameZh) + '</span>' +
          '<span class="cnt">' + fmt(p.n, 0) + ' 个</span>' +
          '</button>';
      });
    });
    el.unitList.innerHTML = html;
  }

  /* ── 搜索：输入即时下拉，点选定位 ── */
  function bindSearch() {
    var box = el.searchInput, out = el.searchResults, timer = 0;
    function run() {
      var raw = box.value.trim();
      if (!raw) { out.innerHTML = ''; return; }
      var q = raw.toUpperCase().replace(/\s/g, ''), hits = [], seen = {};
      function add(key, sub, type, code) {
        var dk = type + '|' + key + '|' + code;
        if (seen[dk]) return;
        seen[dk] = 1;
        hits.push([key, sub, type, code]);
      }
      if (/^[A-Z]\d[A-Z]\d[A-Z]\d$/.test(q)) {
        /* 完整 6 位 postal code → 先解析 FSA → 再定位省 */
        var fsa = q.slice(0, 3);
        var st = S.fsaProv[fsa];
        if (st && S.byCode[st]) {
          var fp = S.byCode[st].properties;
          add(fmtPostal(q), (S.zipCity[fsa] || fp.nameZh) + ' · ' + fp.nameZh, 'zip', st);
        }
      } else if (/^[A-Z]\d[A-Z]$/.test(q) && S.segState[q]) {
        add(q, (S.segCities[q] || '') + ' · FSA', 'seg', S.segState[q]);
      } else {
        var low = raw.toLowerCase();
        for (var i = 0; i < S.idx.length && hits.length < 200; i++) {
          var r = S.idx[i];
          if (r[0].toLowerCase().indexOf(low) !== -1 || r[1].toLowerCase().indexOf(low) !== -1) {
            add(r[0], r[1], r[2], r[3]);
          }
        }
      }
      hits.sort(function (a, b) {
        var ka = a[0].toUpperCase().replace(/\s/g, '');
        var kb = b[0].toUpperCase().replace(/\s/g, '');
        var fa = ka === q ? 0 : 1;
        var fb = kb === q ? 0 : 1;
        if (fa !== fb) return fa - fb;
        var wa = (a[2] === 'area' || a[2] === 'code') ? 0 : 1;
        var wb = (b[2] === 'area' || b[2] === 'code') ? 0 : 1;
        return wa - wb;
      });
      var html = hits.slice(0, 14).map(function (r) {
        var badge = r[2] === 'zip' ? 'postal code' : r[2] === 'seg' ? 'FSA'
          : r[2] === 'city' ? '城市' : r[2] === 'area' ? '省' : '缩写';
        return '<button type="button" class="sr-row" data-code="' + r[3] + '">' +
          '<span class="code">' + esc(r[0]) + '</span>' +
          '<span class="nm">' + esc(r[1]) + '</span>' +
          '<span class="lv">' + badge + '</span></button>';
      }).join('');
      if (!hits.length) html = '<div class="sr-more">没有匹配 “' + esc(raw) + '” 的 postal code 或城市</div>';
      out.innerHTML = html;
    }
    box.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });
    out.addEventListener('click', function (e) {
      var b = e.target.closest('.sr-row'); if (!b) return;
      box.value = ''; out.innerHTML = '';
      goToCode(b.dataset.code);
    });
  }

  function goToCode(code) {
    var up = String(code).toUpperCase();
    var f = S.byCode[up];
    if (!f && /^[A-Z]\d[A-Z]\d[A-Z]\d$/.test(up)) f = S.byCode[S.fsaProv[up.slice(0, 3)]];
    if (!f && /^[A-Z]\d[A-Z]$/.test(up)) f = S.byCode[S.fsaProv[up] || S.segState[up]];
    if (!f) {
      for (var j = 0; j < S.districts.length; j++) {
        if (S.districts[j].n.toUpperCase() === up) { f = S.byCode[S.districts[j].p]; break; }
      }
    }
    if (f) {
      setSel(f);
      var b = mainBbox(f.geometry);
      if (b) app.fitBounds(Thematic.padBbox(b, 0.25), { withDetail: true, animate: true, maxZoom: 9 });
      app.collapseDrawer();
    }
  }

  /* ── 选中 ── */
  function setSel(f) {
    var map = app.map;
    if (S.sel) { try { map.setFeatureState({ source: 'pref', id: S.sel.properties.code }, { selected: false }); } catch (_) {} }
    S.sel = f || null;
    if (!f) {
      map.getSource('sel').setData(Thematic.EMPTY);
      app.setVisible('sel-halo', false); app.setVisible('sel-line', false);
      el.detail.hidden = true;
      app.setDetailOpen(false);
      markUnit('');
      try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
      return;
    }
    try { map.setFeatureState({ source: 'pref', id: f.properties.code }, { selected: true }); } catch (_) {}
    map.getSource('sel').setData({ type: 'FeatureCollection', features: [plainFeature(f)] });
    app.setVisible('sel-line', true);
    app.pulse({ glowId: 'sel-halo', baseWidth: 7, maxExtra: 7, restOpacity: 0.3 });
    openCard(f);
    app.collapseDrawer();
    markUnit(String(f.properties.code));
    try { history.replaceState(null, '', '#u/' + f.properties.code); } catch (_) {}
  }

  function markUnit(code) {
    var list = el.unitList; if (!list) return;
    var old = list.querySelectorAll('.unit-row.active');
    for (var i = 0; i < old.length; i++) old[i].classList.remove('active');
    if (!code) return;
    var rows = list.querySelectorAll('.unit-row');
    for (var j = 0; j < rows.length; j++) {
      if (rows[j].dataset.code === String(code)) {
        rows[j].classList.add('active');
        if (rows[j].scrollIntoView) rows[j].scrollIntoView({ block: 'nearest' });
        break;
      }
    }
  }

  /* ── 详情卡 ── */
  function openCard(f) {
    var p = f.properties, g = groupOf(p.region);
    var segs = String(p.seg2 || '').split(',').filter(Boolean).map(function (kv) {
      var x = kv.split(':');
      return { k: x[0], n: Number(x[1]) || 0 };
    }).sort(function (a, b) { return b.n - a.n; });
    var cities = (S.districtByArea[p.code] || []).slice().sort(function (a, b) { return b.z - a.z; });

    el.dtLevel.textContent = '省与地区 · ' + esc(g.name) + ' · ' + p.code;
    el.dtName.textContent = p.nameZh;
    el.dtSub.textContent = p.nameZh + ' · ' + p.nameEn + ' · 省府 ' + p.capitalZh;
    el.dtCode.textContent = hyp(p.center);
    el.dtCodeLabel.textContent = '代表 FSA（省府城市 · 点击复制）';
    el.dtMeta.innerHTML =
      '<span><small>所属分组</small><b style="color:' + (COLORS[p.region] || '#cbd5e1') + '">' + esc(g.name) + '</b></span>' +
      '<span><small>postal code</small><b>' + fmt(p.n, 0) + ' 个</b></span>' +
      '<span><small>地名</small><b>' + fmt(p.munis, 0) + ' 个</b></span>';

    el.dtChildrenLabel.textContent = 'FSA（共 ' + segs.length + ' 个' + (segs.length > 60 ? '，列前 60' : '') + ' · 按 postal code 数排序 · 点击复制）';
    el.muniList.innerHTML = segs.slice(0, 60).map(function (s) {
      var rep = S.segRep[s.k] || s.k;
      return '<button type="button" class="zip-row" data-zip="' + rep + '" title="' + s.k + ' · ' + fmt(s.n, 0) + ' 个 postal code">' +
        '<span class="zip-nm">' + s.k + '</span><span class="zip-ct">' + fmt(s.n, 0) + '</span></button>';
    }).join('') || '<div class="sr-more">本省暂无 FSA 索引</div>';

    el.segList.innerHTML = cities.slice(0, 40).map(function (d) {
      return '<button type="button" class="zip-row" data-zip="' + d.rep + '" title="' + esc(d.n) + ' · ' + fmt(d.z, 0) + ' 个 FSA">' +
        '<span class="zip-nm">' + esc(d.n) + '</span><span class="zip-ct">' + fmt(d.z, 0) + '</span></button>';
    }).join('') || '<div class="sr-more">本省暂无城市索引</div>';

    el.dtFooter.innerHTML = '<a href="/learn/ca-postal-codes" target="_top">在「加拿大邮政编码速查页」中查看完整表格 ›</a>';
    el.detail.hidden = false;
    app.setDetailOpen(true);
  }

  /* 图例（右下角）：点分组高亮 */
  function renderLegend() {
    var dock = document.querySelector('.dock');
    if (!dock) {
      dock = document.createElement('div'); dock.className = 'dock';
      var lg = document.createElement('div'); lg.className = 'legend'; lg.id = 'legend';
      dock.appendChild(lg); document.body.appendChild(dock);
    }
    var legend = document.getElementById('legend'); if (!legend) return;
    var rows = REGIONS.map(function (g) {
      return '<span class="lg-row" data-key="' + esc(g.key) + '" title="' + esc(g.hint) + '"><i style="background:' + g.color + '"></i><b>' + esc(g.name) + '</b><em></em></span>';
    }).join('');
    legend.innerHTML = '<div class="lg-cap">加拿大 · 四大分区</div>' + rows +
      '<div class="lg-note">颜色为便于浏览的编辑分组，不是官方统计口径。省界为真实行政边界；FSA 大致贴省界但可能跨省，精确归属请点省或用搜索。</div>';
    Array.prototype.forEach.call(legend.querySelectorAll('.lg-row'), function (row) {
      row.addEventListener('click', function () {
        var k = row.getAttribute('data-key');
        S.hi = (S.hi === k) ? null : k;
        if (app.map.getLayer('postal-fill')) app.map.setPaintProperty('postal-fill', 'fill-opacity', opacityExpr());
        Array.prototype.forEach.call(legend.querySelectorAll('.lg-row'), function (r) {
          r.classList.toggle('is-on', S.hi && r.getAttribute('data-key') === S.hi);
        });
      });
    });
  }

  /* ── 标注：首屏只标面积较大的省，放大后显示全部 ── */
  function updateLabels() {
    if (!S.labelsOn || app.map.getZoom() < 2.6) { app.setLabels([]); return; }
    var items = [];
    S.feats.forEach(function (f) {
      var p = f.properties;
      var b = mainBbox(f.geometry);
      if (!b) return;
      items.push({
        id: String(p.code), text: p.nameZh,
        lng: (b[0] + b[2]) / 2, lat: (b[1] + b[3]) / 2,
        size: (b[2] - b[0]) * (b[3] - b[1]) * Math.cos((b[1] + b[3]) / 2 * Math.PI / 180),
        color: '#dbeafe'
      });
    });
    items.sort(function (a, b) { return b.size - a.size; });
    var limit = app.map.getZoom() < 4.0 ? 10 : items.length;
    app.setLabels(items.slice(0, limit));
  }

  /* ── 交互 ── */
  function bind() {
    var map = app.map;
    map.on('mousemove', function (e) {
      var f = app.pick(e.point, ['postal-fill']);
      if (!f) { map.getCanvas().style.cursor = ''; app.tooltip(null); return; }
      map.getCanvas().style.cursor = 'pointer';
      var p = f.properties, g = groupOf(p.region);
      app.tooltip('<b>' + esc(p.nameZh) + '</b> <span style="color:#9fb4cd">' + esc(p.nameEn) + '</span><br>' +
        '<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + (COLORS[p.region] || '#7c8eb0') + ';margin-right:5px"></span>' +
        esc(g.name) + ' · ' + fmt(p.n, 0) + ' 个 postal code · ' + fmt(p.munis, 0) + ' 个地名' +
        '<br><span style="color:#64748b">点开看 FSA 与主要城市</span>', e.point.x, e.point.y);
    });
    map.on('mouseleave', function () { app.tooltip(null); });
    map.on('click', function (e) {
      var f = app.pick(e.point, ['postal-fill']);
      if (f) {
        setSel(f);
        var b = mainBbox(f.geometry);
        if (b) app.fitBounds(Thematic.padBbox(b, 0.25), { withDetail: true, animate: true, maxZoom: 9 });
      } else { setSel(null); }
    });
    map.on('idle', updateLabels);
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSel(null); });

    el.unitList.addEventListener('click', function (e) {
      var b = e.target.closest('.unit-row'); if (!b || !b.dataset.code) return;
      goToCode(b.dataset.code);
    });

    function copyText(text, btn, okMsg) {
      var flash = function (t) { var old = btn.textContent; btn.textContent = t; setTimeout(function () { btn.textContent = old; }, 1200); };
      var legacy = function () {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta); flash(ok ? okMsg : '请手动复制');
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { flash(okMsg); }, legacy);
      else legacy();
    }
    el.dtCopy.addEventListener('click', function () { copyText(el.dtCode.textContent, el.dtCopy, '已复制'); });
    function bindZipList(node) {
      node.addEventListener('click', function (e) {
        var b = e.target.closest('.zip-row'); if (!b) return;
        copyText(b.dataset.zip, b, '✓');
      });
    }
    bindZipList(el.muniList);
    bindZipList(el.segList);

    var wasMobile = window.innerWidth <= 900;
    window.addEventListener('resize', function () {
      var nowMobile = window.innerWidth <= 900;
      if (nowMobile && !wasMobile && !el.detail.hidden) app.collapseDrawer();
      wasMobile = nowMobile;
    });
    var ckLabel = document.getElementById('ckLabel');
    if (ckLabel) ckLabel.addEventListener('change', function () { S.labelsOn = !!ckLabel.checked; updateLabels(); });
  }

  function bindPanel() {
    var gear = document.getElementById('panelGear');
    var panel = document.getElementById('panel');
    var close = document.getElementById('panelClose');
    if (gear && panel) gear.addEventListener('click', function () { panel.classList.remove('closed'); gear.hidden = true; });
    if (close && panel && gear) close.addEventListener('click', function () { panel.classList.add('closed'); gear.hidden = false; });
  }
})();
