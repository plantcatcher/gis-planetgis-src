/* 通用「邮编反查行政区」互动地图 · 供法/西/澳/印等新增邮编地图共用。
   每国只需在 js/config.js 定义 window.POSTAL_CONFIG（含文案 T、分组 REGIONS、视图与底图）。

   数据契约（scripts/build_<country>_postal_map.py 生成）：
     data/areas.geojson    一级行政区多边形；属性 code,nameZh,nameEn[,nameLocal],group,n,places,areas,seg2,center,zips
     data/districts.json   二级地名/邮区索引；属性 p,n,zh,en,z,s,rep,lat,lon,codes
*/
(function () {
  'use strict';

  var CFG = window.POSTAL_CONFIG;
  var T = CFG.T;
  var fmt = Thematic.fmt, esc = Thematic.esc;
  var COLORS = CFG.COLORS, REGIONS = CFG.REGIONS;

  var el = {};
  ['fZip', 'fMuni', 'fArea', 'searchInput', 'searchResults', 'unitList',
   'detail', 'dtLevel', 'dtName', 'dtSub', 'dtCode', 'dtCodeLabel', 'dtCopy', 'dtMeta',
   'dtChildrenLabel', 'muniList', 'segList', 'dtFooter'].forEach(function (id) {
    el[id] = document.getElementById(id);
  });

  var S = {
    feats: [], byCode: {}, districts: [], districtByProv: {},
    zipToProv: {}, idx: [], sel: null, hi: null, labelsOn: true
  };

  function groupOf(region) {
    for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i].key === region) return REGIONS[i];
    return REGIONS[REGIONS.length - 1];
  }
  function zipsOf(f) {
    var p = f.properties;
    if (!p._zips) p._zips = (p.zips ? String(p.zips).split(',') : []);
    return p._zips;
  }
  function plainFeature(f) {
    var props = {};
    for (var k in f.properties) if (Object.prototype.hasOwnProperty.call(f.properties, k)) props[k] = f.properties[k];
    return { type: 'Feature', properties: props, geometry: f.geometry };
  }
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
    var a = ['match', ['get', 'group']];
    REGIONS.forEach(function (g) { a.push(g.key, g.color); });
    a.push('#7c8eb0');
    return a;
  }
  function opacityExpr() {
    var base = S.hi
      ? ['case', ['==', ['get', 'group'], S.hi], 0.88, 0.1]
      : 0.68;
    return ['case', ['boolean', ['feature-state', 'selected'], false], 0.14, base];
  }
  function fitPadding() {
    return window.innerWidth <= 900
      ? { left: 12, right: 12, top: 12, bottom: 56 }
      : { left: 372, right: 28, top: 24, bottom: 24 };
  }

  /* ── 启动 ── */
  var app = Thematic.create({
    slug: CFG.slug,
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
      fetch('data/districts.json').then(function (r) { return r.json(); })
    ]).then(function (res) {
      S.feats = res[0].features || [];
      S.districts = res[1] || [];
      buildIndex();
      el.fZip.textContent = fmt(CFG.TOTAL_ZIPS, 0);
      el.fMuni.textContent = fmt(CFG.TOTAL_PLACES, 0);
      el.fArea.textContent = fmt(CFG.TOTAL_AREAS, 0);
      renderUnitList();
      renderLegend();
      bind();
      bindSearch();
      bindPanel();
      app.fitAll({ animate: false, padding: fitPadding() });
      updateLabels();
      window.__postalReady = true;
      var m = location.hash.match(/^#u\/([^/]+)$/);
      if (m) goToCode(decodeURIComponent(m[1]));
      window.addEventListener('hashchange', function () {
        var h = location.hash.match(/^#u\/([^/]+)$/);
        if (h) {
          if (String(S.sel ? S.sel.properties.code : '') !== decodeURIComponent(h[1])) goToCode(decodeURIComponent(h[1]));
          return;
        }
        if (S.sel || !el.detail.hidden) { setSel(null); app.fitAll({ animate: true, padding: fitPadding() }); }
      });
    }).catch(function (err) {
      console.error('[' + CFG.slug + '] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  /* 搜索索引：邮编 / 二级地名（中英本地）/ 一级行政区名 / 号段 */
  function buildIndex() {
    S.feats.forEach(function (f) {
      var p = f.properties;
      S.byCode[String(p.code)] = f;
      S.districtByProv[String(p.code)] = [];
      var names = T.areaNameKeys.map(function (k) { return p[k] || ''; }).filter(Boolean);
      if (names.length) S.idx.push([names[0], names.slice(1).join(' · '), 'pref', String(p.code)]);
      for (var i = 1; i < names.length; i++) S.idx.push([names[i], names[0], 'pref', String(p.code)]);
      Object.keys(p.seg2 || {}).forEach(function (s) {
        S.idx.push([T.segFmt ? T.segFmt(s) : s, names[0], 'seg', String(p.code)]);
      });
    });
    S.districts.forEach(function (d) {
      if (S.districtByProv[d.p]) S.districtByProv[d.p].push(d);
      var area = (S.byCode[d.p] || { properties: {} }).properties;
      var areaZh = area ? (area.nameZh || '') : '';
      if (d.zh) S.idx.push([d.zh, areaZh, 'city', d.p]);
      if (d.en) S.idx.push([d.en, areaZh, 'city', d.p]);
      if (d.n && d.n !== d.zh && d.n !== d.en) S.idx.push([d.n, areaZh, 'city', d.p]);
      if (d.codes) {
        d.codes.split(',').forEach(function (z) {
          S.zipToProv[z] = d.p;
          S.zipToProv[z.replace(/[^0-9A-Za-z]/g, '').toUpperCase()] = d.p;
          S.idx.push([z, d.zh || d.n || areaZh, 'zip', d.p]);
        });
      }
    });
  }

  /* ── 目录：按分组平铺一级行政区 ── */
  function renderUnitList() {
    var groups = {};
    S.feats.forEach(function (f) {
      var p = f.properties;
      (groups[p.group] || (groups[p.group] = [])).push(f);
    });
    var html = '';
    REGIONS.forEach(function (g) {
      var arr = groups[g.key]; if (!arr || !arr.length) return;
      html += '<button type="button" class="unit-prov" data-code="' + esc(g.key) + '">' +
        esc(g.name) + '<i>' + arr.length + ' 个' + esc(T.unit) + ' ›</i></button>';
      arr.forEach(function (f) {
        var p = f.properties;
        html += '<button type="button" class="unit-row" data-code="' + esc(p.code) + '">' +
          '<span class="code">' + esc(p.code) + '</span>' +
          '<span class="nm">' + esc(p.nameZh) + '</span>' +
          '<span class="cnt">' + fmt(p.n, 0) + ' 个邮编</span>' +
          '</button>';
      });
    });
    el.unitList.innerHTML = html;
  }

  /* ── 搜索：输入即时下拉，点选定位 ── */
  function bindSearch() {
    var box = el.searchInput, out = el.searchResults, timer = 0;
    function norm(s) { return String(s).replace(/[\s\-,'’]/g, '').toLowerCase(); }
    function run() {
      var raw = box.value.trim();
      if (!raw) { out.innerHTML = ''; return; }
      var q = norm(raw), isNum = /^\d+$/.test(q), seen = {}, hits = [];
      for (var i = 0; i < S.idx.length && hits.length < 300; i++) {
        var r = S.idx[i];
        var key = norm(r[0]);
        var ok = isNum ? (/^\d+$/.test(key) && key.indexOf(q) === 0)
                       : (key.indexOf(q) !== -1 || norm(r[1]).indexOf(q) !== -1);
        if (!ok) continue;
        var dk = r[3] + '|' + r[2] + '|' + r[0];
        if (seen[dk]) continue;
        seen[dk] = 1;
        hits.push(r);
      }
      hits.sort(function (a, b) {
        var ka = norm(a[0]), kb = norm(b[0]);
        var ea = (ka === q || a[0] === raw || a[1] === raw) ? 0 : 1;
        var eb = (kb === q || b[0] === raw || b[1] === raw) ? 0 : 1;
        if (ea !== eb) return ea - eb;
        if (!isNum) {
          var pa = (a[2] === 'pref' || a[2] === 'city') ? 0 : 1;
          var pb = (b[2] === 'pref' || b[2] === 'city') ? 0 : 1;
          if (pa !== pb) return pa - pb;
        }
        if (a[2] === 'zip' && b[2] === 'zip' && ka.length !== kb.length) return ka.length - kb.length;
        return 0;
      });
      var html = hits.slice(0, 14).map(function (r) {
        var badge = r[2] === 'zip' ? T.badgeZip : r[2] === 'city' ? T.badgeCity : r[2] === 'pref' ? T.badgeUnit : T.badgeSeg;
        return '<button type="button" class="sr-row" data-code="' + esc(r[3]) + '">' +
          '<span class="code">' + esc(r[0]) + '</span>' +
          '<span class="nm">' + esc(r[1]) + '</span>' +
          '<span class="lv">' + esc(badge) + '</span></button>';
      }).join('');
      if (!hits.length) html = '<div class="sr-more">没有匹配 “' + esc(raw) + '” 的邮编或地名</div>';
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
    var f = S.byCode[String(code)];
    if (f) { selectFeature(f); return; }
    var k = String(code).replace(/[^0-9A-Za-z]/g, '').toUpperCase();
    if (S.zipToProv[k]) { goToCode(S.zipToProv[k]); return; }
    var digits = k.replace(/[^0-9]/g, '');
    var lens = T.prefixLens || [2, 1];
    for (var j = 0; j < lens.length; j++) {
      var pre = digits.slice(0, lens[j]);
      if (!pre) continue;
      for (var i = 0; i < S.feats.length; i++) {
        var p = S.feats[i].properties;
        if (p.seg2 && p.seg2[pre]) { goToCode(String(p.code)); return; }
      }
    }
  }

  function selectFeature(f) {
    setSel(f);
    var b = mainBbox(f.geometry);
    if (b) app.fitBounds(Thematic.padBbox(b, 0.25), { withDetail: true, animate: true, maxZoom: 10 });
    app.collapseDrawer();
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
    try { history.replaceState(null, '', '#u/' + encodeURIComponent(f.properties.code)); } catch (_) {}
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
    var p = f.properties, g = groupOf(p.group);
    var places = (S.districtByProv[p.code] || []).slice().sort(function (a, b) { return b.z - a.z; });
    el.dtLevel.textContent = T.unitLevel + ' · ' + esc(g.name) + ' · ' + esc(p.code);
    el.dtName.textContent = p.nameZh;
    var subs = [];
    if (p.nameLocal) subs.push(p.nameLocal);
    if (p.nameEn) subs.push(p.nameEn);
    if (p.capital) subs.push('首府 ' + p.capital);
    el.dtSub.textContent = subs.join(' · ');
    el.dtCode.textContent = p.center || '—';
    el.dtCodeLabel.textContent = T.dtCodeLabel;
    el.dtMeta.innerHTML =
      '<span><small>所属分组</small><b style="color:' + (COLORS[p.group] || '#cbd5e1') + '">' + esc(g.name) + '</b></span>' +
      '<span><small>邮政编码</small><b>' + fmt(p.n, 0) + ' 个</b></span>' +
      '<span><small>' + esc(T.child) + ' / 号段</small><b>' + p.places + ' / ' + p.areas + '</b></span>';

    el.dtChildrenLabel.textContent = T.child + '（' + p.places + ' 个，按邮编数排序 · 点击复制代表邮编）';
    el.muniList.innerHTML = places.map(function (m) {
      var label = m.zh || m.n;
      return '<button type="button" class="zip-row" data-zip="' + esc(m.rep) + '" title="' + esc(m.n + (m.en ? ' · ' + m.en : '') + ' · ' + m.z + ' 个邮编') + '">' +
        '<span class="zip-nm">' + esc(label) + '</span><span class="zip-ct">' + m.z + '</span></button>';
    }).join('');

    var segLen = T.segLen || 2;
    var byArea = {};
    zipsOf(f).forEach(function (z) { var k = z.slice(0, segLen); (byArea[k] || (byArea[k] = [])).push(z); });
    var keys = Object.keys(byArea).sort();
    el.segList.innerHTML = keys.map(function (k) {
      var arr = byArea[k];
      return '<button type="button" class="zip-row" data-zip="' + esc(arr[0]) + '" title="' +
        esc(T.segFmt ? T.segFmt(k) : k) + ' · ' + arr.length + ' 个邮编">' +
        '<span class="zip-nm">' + esc(T.segFmt ? T.segFmt(k) : k) + '</span><span class="zip-ct">' + arr.length + '</span></button>';
    }).join('');

    el.dtFooter.innerHTML = '<a href="/learn/' + T.learnSlug + '" target="_top">在「' + esc(T.learnTitle) + '」中查看完整表格 ›</a>';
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
      return '<span class="lg-row" data-key="' + esc(g.key) + '" title="' + esc(g.hint || '') + '"><i style="background:' + g.color + '"></i><b>' + esc(g.name) + '</b><em></em></span>';
    }).join('');
    legend.innerHTML = '<div class="lg-cap">' + esc(T.groupCap) + '</div>' + rows +
      '<div class="lg-note">' + esc(T.groupNote) + '</div>';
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

  /* ── 标注：首屏只标面积较大的单元，放大后显示全部 ── */
  function updateLabels() {
    if (!S.labelsOn || app.map.getZoom() < (T.labelMinZoom || 5.0)) { app.setLabels([]); return; }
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
    var limit = app.map.getZoom() < (T.labelAllZoom || 6.2) ? (T.labelLimit || 10) : items.length;
    app.setLabels(items.slice(0, limit));
  }

  /* ── 交互 ── */
  function bind() {
    var map = app.map;
    map.on('mousemove', function (e) {
      var f = app.pick(e.point, ['postal-fill']);
      if (!f) { map.getCanvas().style.cursor = ''; app.tooltip(null); return; }
      map.getCanvas().style.cursor = 'pointer';
      var p = f.properties, g = groupOf(p.group);
      app.tooltip('<b>' + esc(p.nameZh) + '</b>' + (p.nameLocal ? ' <span style="color:#9fb4cd">' + esc(p.nameLocal) + '</span>' : '') + '<br>' +
        '<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + (COLORS[p.group] || '#7c8eb0') + ';margin-right:5px"></span>' +
        esc(g.name) + ' · ' + fmt(p.n, 0) + ' 个邮编 · ' + p.places + ' 个' + esc(T.child) +
        '<br><span style="color:#64748b">' + esc(T.hintClick) + '</span>', e.point.x, e.point.y);
    });
    map.on('mouseleave', function () { app.tooltip(null); });
    map.on('click', function (e) {
      var f = app.pick(e.point, ['postal-fill']);
      if (f) selectFeature(f);
      else setSel(null);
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
