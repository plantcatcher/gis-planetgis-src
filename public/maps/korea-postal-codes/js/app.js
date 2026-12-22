/* 韩国邮政编码互动地图 · korea-postal-codes
   点击任意道市 → 右侧市郡区（邑面）与邮编段；按 5 位邮编、3 位号段或地名即时搜索。
   参考 japan-postal-codes 查询型模板。

   数据（scripts/build_korea_postal_map.py 生成）：
     data/areas.geojson   17 个道市（属性 code,nameZh,nameKo,nameEn,romaji,type,group,n,places,areas,seg2,seg3,center,zips）
     data/districts.json  1540 个地名（p,n,zh,en,z,s,rep,lat,lon,codes）
*/
(function () {
  'use strict';

  var CFG = window.KRPC_CONFIG;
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
    zipToProv: {}, zipToName: {}, idx: [], sel: null, hi: null, labelsOn: true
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
  /* 济州、仁川等含离岛，整体 bbox 会把中心拉到海上；标注与飞行只用面积最大的主岛多边形。 */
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

  /* 左抽屉占屏，fit 时把可视中心让到地图右侧 */
  function fitPadding() {
    return window.innerWidth <= 900
      ? { left: 12, right: 12, top: 12, bottom: 56 }
      : { left: 372, right: 28, top: 24, bottom: 24 };
  }

  /* ── 启动 ── */
  var app = Thematic.create({
    slug: 'korea-postal-codes',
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
      window.__koreaPostalReady = true;
      var m = location.hash.match(/^#u\/(\d{2})$/);
      if (m) goToCode(m[1]);
      window.addEventListener('hashchange', function () {
        var h = location.hash.match(/^#u\/(\d{2})$/);
        if (h) {
          if (String(S.sel ? S.sel.properties.code : '') !== h[1]) goToCode(h[1]);
          return;
        }
        if (S.sel || !el.detail.hidden) { setSel(null); app.fitAll({ animate: true, padding: fitPadding() }); }
      });
    }).catch(function (err) {
      console.error('[korea-postal-codes] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  /* 搜索索引：5 位邮编 / 地名（中韩英）/ 道市名（中韩英罗马字） */
  function buildIndex() {
    S.feats.forEach(function (f) {
      var p = f.properties;
      S.byCode[String(p.code)] = f;
      S.districtByProv[String(p.code)] = [];
    });
    S.districts.forEach(function (d) {
      if (S.districtByProv[d.p]) S.districtByProv[d.p].push(d);
      if (d.codes) {
        d.codes.split(',').forEach(function (z) {
          S.zipToProv[z] = d.p;
          S.zipToName[z] = d.zh || d.n;
        });
      }
    });
    S.feats.forEach(function (f) {
      var p = f.properties, code = String(p.code);
      S.idx.push([p.nameZh, p.nameEn, 'pref', code]);
      S.idx.push([p.nameKo, p.nameZh, 'pref', code]);
      S.idx.push([p.nameEn, p.nameZh, 'pref', code]);
      S.idx.push([p.hanja, p.nameZh, 'pref', code]);
      Object.keys(p.seg2 || {}).forEach(function (s) {
        S.idx.push([s + 'xx', p.nameZh, 'seg', code]);
      });
    });
    S.districts.forEach(function (d) {
      var provZh = (S.byCode[d.p] || { properties: {} }).properties.nameZh || '';
      S.idx.push([d.zh || d.n, provZh, 'city', d.p]);
      S.idx.push([d.en, provZh, 'city', d.p]);
      S.idx.push([d.n, provZh, 'city', d.p]);
      if (d.codes) {
        d.codes.split(',').forEach(function (z) {
          S.idx.push([z, d.zh || d.n, 'zip', d.p]);
        });
      }
    });
  }

  /* ── 目录：按圈域分组平铺道市 ── */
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
        esc(g.name) + '<i>' + arr.length + ' 个道市 ›</i></button>';
      arr.forEach(function (f) {
        var p = f.properties;
        html += '<button type="button" class="unit-row" data-code="' + p.code + '">' +
          '<span class="code">' + p.code + '</span>' +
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
    function run() {
      var raw = box.value.trim();
      if (!raw) { out.innerHTML = ''; return; }
      var q = raw.replace(/[\s-]/g, '').toLowerCase();
      var isNum = /^\d+$/.test(q), seen = {}, hits = [];
      for (var i = 0; i < S.idx.length && hits.length < 300; i++) {
        var r = S.idx[i];
        var key = r[0].replace(/[\s-]/g, '').toLowerCase();
        var ok = isNum ? /^\d+$/.test(key) && key.indexOf(q) === 0
                       : (key.indexOf(q) !== -1 || r[1].toLowerCase().indexOf(q) !== -1);
        if (!ok) continue;
        var dk = r[3] + '|' + r[2] + '|' + r[0];
        if (seen[dk]) continue;
        seen[dk] = 1;
        hits.push(r);
      }
      hits.sort(function (a, b) {
        var ka = a[0].replace(/[\s-]/g, '').toLowerCase(), kb = b[0].replace(/[\s-]/g, '').toLowerCase();
        var ea = (ka === q || a[0] === raw || a[1] === raw) ? 0 : 1;
        var eb = (kb === q || b[0] === raw || b[1] === raw) ? 0 : 1;
        if (ea !== eb) return ea - eb;
        if (!isNum) {
          var pa = (a[2] === 'pref' || a[2] === 'city') ? 0 : 1;
          var pb = (b[2] === 'pref' || b[2] === 'city') ? 0 : 1;
          if (pa !== pb) return pa - pb;
        }
        return 0;
      });
      var html = hits.slice(0, 14).map(function (r) {
        var badge = r[2] === 'zip' ? '邮编' : r[2] === 'city' ? '地名' : r[2] === 'pref' ? '道市' : '号段';
        return '<button type="button" class="sr-row" data-code="' + r[3] + '">' +
          '<span class="code">' + esc(r[0]) + '</span>' +
          '<span class="nm">' + esc(r[1]) + '</span>' +
          '<span class="lv">' + badge + '</span></button>';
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
    if (f) {
      setSel(f);
      var b = mainBbox(f.geometry);
      if (b) app.fitBounds(Thematic.padBbox(b, 0.25), { withDetail: true, animate: true, maxZoom: 10 });
      app.collapseDrawer();
      return;
    }
    // 3 位号段或 5 位邮编：先找所属道市
    var k = String(code).replace(/\D/g, '');
    if (k.length === 2) {
      for (var i = 0; i < S.feats.length; i++) {
        var p = S.feats[i].properties;
        if (p.seg2 && p.seg2[k]) { goToCode(String(p.code)); return; }
      }
    }
    if (k.length >= 3) {
      var pre = k.slice(0, 2);
      for (var j = 0; j < S.feats.length; j++) {
        var q = S.feats[j].properties;
        if (q.seg2 && q.seg2[pre]) { goToCode(String(q.code)); return; }
      }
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
    var p = f.properties, g = groupOf(p.group);
    var places = (S.districtByProv[p.code] || []).slice().sort(function (a, b) { return b.z - a.z; });
    el.dtLevel.textContent = '道市级 · ' + esc(g.name) + ' · ' + p.code;
    el.dtName.textContent = p.nameZh;
    el.dtSub.textContent = p.nameKo + ' · ' + p.nameEn + ' · ' + p.type +
      (p.capital ? ' · 首府 ' + p.capital : '');
    el.dtCode.textContent = p.center || '—';
    el.dtCodeLabel.textContent = '代表邮编（靠近该地区中心 · 点击复制）';
    el.dtMeta.innerHTML =
      '<span><small>所属圈域</small><b style="color:' + (COLORS[p.group] || '#cbd5e1') + '">' + esc(g.name) + '</b></span>' +
      '<span><small>邮政编码</small><b>' + fmt(p.n, 0) + ' 个</b></span>' +
      '<span><small>地名 / 号段</small><b>' + p.places + ' / ' + p.areas + '</b></span>';

    el.dtChildrenLabel.textContent = '地名（' + p.places + ' 个，按邮编数排序 · 点击复制代表邮编）';
    el.muniList.innerHTML = places.map(function (m) {
      var label = m.zh || m.n;
      return '<button type="button" class="zip-row" data-zip="' + m.rep + '" title="' + esc(m.n + ' · ' + m.en + ' · ' + m.z + ' 个邮编') + '">' +
        '<span class="zip-nm">' + esc(label) + '</span><span class="zip-ct">' + m.z + '</span></button>';
    }).join('');

    /* 邮编段：按前 3 位（道市内的投递区号段）分组 */
    var byArea = {};
    zipsOf(f).forEach(function (z) { (byArea[z.slice(0, 3)] || (byArea[z.slice(0, 3)] = [])).push(z); });
    var keys = Object.keys(byArea).sort();
    el.segList.innerHTML = keys.map(function (k) {
      var arr = byArea[k];
      return '<button type="button" class="zip-row" data-zip="' + arr[0] + '" title="' + k + 'xx · ' + arr.length + ' 个邮编">' +
        '<span class="zip-nm">' + k + 'xx</span><span class="zip-ct">' + arr.length + '</span></button>';
    }).join('');

    el.dtFooter.innerHTML = '<a href="/learn/korea-postal-codes" target="_top">在「韩国邮政编码速查页」中查看完整表格 ›</a>';
    el.detail.hidden = false;
    app.setDetailOpen(true);
  }

  /* 图例（右下角）：点圈域高亮 */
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
    legend.innerHTML = '<div class="lg-cap">韩国 · 六大圈域</div>' + rows +
      '<div class="lg-note">颜色代表圈域分组，不表示邮编号段。点图例高亮某一圈域；精确归属请点道市或用搜索。</div>';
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

  /* ── 标注：首屏只标面积较大的道市，放大后显示全部 ── */
  function updateLabels() {
    if (!S.labelsOn || app.map.getZoom() < 5.0) { app.setLabels([]); return; }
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
    var limit = app.map.getZoom() < 6.2 ? 10 : items.length;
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
      app.tooltip('<b>' + esc(p.nameZh) + '</b> <span style="color:#9fb4cd">' + esc(p.nameKo) + '</span><br>' +
        '<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:' + (COLORS[p.group] || '#7c8eb0') + ';margin-right:5px"></span>' +
        esc(g.name) + ' · ' + fmt(p.n, 0) + ' 个邮编 · ' + p.places + ' 个地名' +
        '<br><span style="color:#64748b">点开看市郡区与邮编段</span>', e.point.x, e.point.y);
    });
    map.on('mouseleave', function () { app.tooltip(null); });
    map.on('click', function (e) {
      var f = app.pick(e.point, ['postal-fill']);
      if (f) {
        setSel(f);
        var b = mainBbox(f.geometry);
        if (b) app.fitBounds(Thematic.padBbox(b, 0.25), { withDetail: true, animate: true, maxZoom: 10 });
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
