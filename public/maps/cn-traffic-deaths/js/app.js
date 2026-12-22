/* 全国车祸死亡分布图 · 互动逻辑（基于 _shared/thematic 共享运行时）
 * 省级 choropleth + 双口径切换（死亡人数 / 每十万人死亡率）；
 * 着色用 setPaintProperty 切表达式，不重设 source data，避免重新解析 528 KB 面数据。
 */
(function () {
  'use strict';
  var CFG = window.TD_CONFIG;
  var esc = Thematic.esc;
  var META = null, GJ = null;
  var mode = 'death'; /* death | rate */
  var selName = null;
  var FILL_OP = { img: 0.62, none: CFG.FILL_OP, vec: 0.74 };

  /* ── 格式化 ─────────────────────────────────────────────── */
  function grp(v, d) {
    if (v == null || isNaN(v)) return '—';
    return Number(v.toFixed(d === undefined ? 0 : d)).toLocaleString('en-US');
  }
  function valOf(p) { return mode === 'rate' ? p.rate : p.deaths; }
  function rankOf(p) { return mode === 'rate' ? p.rankRate : p.rankDeath; }

  /* ── 着色表达式 ─────────────────────────────────────────── */
  function stepExpr(field, breaks) {
    var a = ['step', ['get', field], CFG.COLORS[0]];
    for (var i = 0; i < breaks.length; i++) a.push(breaks[i], CFG.COLORS[i + 1]);
    return a;
  }
  function fillExpr() {
    var f = mode === 'rate' ? 'rate' : 'deaths';
    var breaks = mode === 'rate' ? META.breaksRate : META.breaksDeath;
    return ['case', ['!=', ['get', f], null], stepExpr(f, breaks), CFG.NO_DATA];
  }
  function applyFillOpacity(m) {
    if (!app.map.getLayer('td-fill')) return;
    app.map.setPaintProperty('td-fill', 'fill-opacity', FILL_OP[m] == null ? CFG.FILL_OP : FILL_OP[m]);
  }

  var app = Thematic.create({
    slug: 'cn-traffic-deaths',
    view: CFG.view, bounds: CFG.bounds, extent: CFG.extent,
    boundsMobile: CFG.boundsMobile,
    graticuleStep: CFG.graticuleStep,
    defaultBasemap: CFG.defaultBasemap,
    imgPaint: CFG.imgPaint,
    basemaps: CFG.basemaps,
    province: false,
    sources: { provinces: { data: 'data/provinces.geojson' } },
    layers: [
      { id: 'td-fill', type: 'fill', source: 'provinces',
        filter: ['!=', ['get', 'name'], '九段线'],
        paint: { 'fill-color': CFG.COLORS[0], 'fill-opacity': CFG.FILL_OP } },
      { id: 'td-line', type: 'line', source: 'provinces',
        filter: ['!=', ['get', 'name'], '九段线'],
        paint: { 'line-color': '#0b1524', 'line-width': 0.7, 'line-opacity': 0.6 } },
      { id: 'jiu-line', type: 'line', source: 'provinces',
        filter: ['==', ['get', 'name'], '九段线'],
        paint: { 'line-color': '#e8eef7', 'line-width': 1.6, 'line-opacity': 0.9 } },
      { id: 'sel-fill', type: 'fill', source: 'provinces',
        filter: ['==', ['get', 'name'], '__none__'],
        paint: { 'fill-color': '#ffffff', 'fill-opacity': 0.14 } },
      { id: 'sel-line', type: 'line', source: 'provinces',
        filter: ['==', ['get', 'name'], '__none__'],
        paint: { 'line-color': '#ffffff', 'line-width': 2.4, 'line-opacity': 0.95 } }
    ],
    onReady: boot,
    onOverview: function () { clearSel(); app.fitAll({ animate: true }); },
    onClose: clearSel
  });
  window.__app = app;
  window.__map = app.map;

  /* ── 启动 ───────────────────────────────────────────────── */
  function loadJSON(u) { return fetch(u).then(function (r) { return r.json(); }); }
  function boot() {
    app.fitAll({ animate: false });
    loadJSON('data/meta.json').then(function (m) {
      META = m;
      document.getElementById('fYear').textContent = m.year;
      document.getElementById('fTotal').textContent = grp(m.nationalDeaths);
      document.getElementById('fProv').textContent = m.provs.length;
      if (app.map.getLayer('td-fill')) app.map.setPaintProperty('td-fill', 'fill-color', fillExpr());
      renderLegend();
      renderTotal();
      return loadJSON('data/provinces.geojson');
    }).then(function (g) {
      GJ = g;
      requestLabels();
    }).catch(function (e) { console.warn(e); });
    bind();
    window.__tdReady = true;
  }

  /* ── 口径切换 ───────────────────────────────────────────── */
  function setMode(m) {
    if (m !== 'death' && m !== 'rate') return;
    mode = m;
    var btns = document.querySelectorAll('.tl-mode-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-mode') === m;
      btns[i].classList.toggle('active', on);
      btns[i].setAttribute('aria-pressed', String(on));
    }
    if (META && app.map.getLayer('td-fill')) app.map.setPaintProperty('td-fill', 'fill-color', fillExpr());
    renderLegend();
    renderTotal();
    if (selName) showDetail(selName);
    requestLabels();
  }
  function renderTotal() {
    var el = document.getElementById('tlTotal');
    if (!el || !META) return;
    el.textContent = mode === 'rate'
      ? '全国每十万人死亡 ' + META.nationalRate.toFixed(2) + ' 人 · 2024 年'
      : '全国合计 ' + grp(META.nationalDeaths) + ' 人 · 2024 年';
  }

  /* ── 选中 / 详情卡 ──────────────────────────────────────── */
  function setSelFilter(name) {
    var f = ['==', ['get', 'name'], name || '__none__'];
    ['sel-fill', 'sel-line'].forEach(function (id) {
      if (app.map.getLayer(id)) app.map.setFilter(id, f);
    });
  }
  function clearSel() {
    selName = null;
    setSelFilter(null);
    document.getElementById('detail').hidden = true;
    app.setDetailOpen(false);
    requestLabels();
  }
  function findProv(name) {
    if (!META) return null;
    for (var i = 0; i < META.provs.length; i++) if (META.provs[i].name === name) return META.provs[i];
    return null;
  }
  function selectProv(name) {
    if (!findProv(name)) return;
    selName = name;
    app.tooltip(null);
    setSelFilter(name);
    showDetail(name);
    requestLabels();
  }
  function showDetail(name) {
    var p = findProv(name);
    if (!p) return;
    var el = document.getElementById('detail');
    el.hidden = false;
    app.setDetailOpen(true);
    document.getElementById('dtRole').textContent = '中国省级行政区 · 2024';
    document.getElementById('dtName').textContent = p.name;
    document.getElementById('dtSub').textContent = mode === 'rate'
      ? '每十万人死亡 ' + p.rate.toFixed(2) + ' 人'
      : '死亡 ' + grp(p.deaths) + ' 人';
    document.getElementById('dtLb1').textContent = '死亡人数';
    document.getElementById('dtV1').textContent = grp(p.deaths);
    document.getElementById('dtU1').textContent = '人';
    document.getElementById('dtLb2').textContent = '每十万人死亡';
    document.getElementById('dtV2').textContent = p.rate.toFixed(2);
    document.getElementById('dtU2').textContent = '人';
    document.getElementById('dtLb3').textContent = '全国排名';
    document.getElementById('dtV3').textContent = '第 ' + (mode === 'rate' ? p.rankRate : p.rankDeath) + ' 位';
    document.getElementById('dtU3').textContent = '';
    document.getElementById('dtDescLb').textContent = '事故规模 · 占全国';
    document.getElementById('dtDesc').innerHTML =
      '事故 <b>' + grp(p.accidents) + ' 起</b>　·　致死率 <b>' + p.fatality.toFixed(2) + '%</b><br>' +
      '常住人口 ' + grp(p.pop) + ' 万人　·　死亡占全国 <b>' + p.share.toFixed(2) + '%</b>';
    document.getElementById('dtFooter').textContent =
      '来源：国家统计局《中国统计年鉴2025》表24-6（2024年数据）';
  }

  /* ── 图例 ───────────────────────────────────────────────── */
  function renderLegend() {
    var el = document.getElementById('legend');
    if (!el || !META) return;
    var labels = mode === 'rate' ? META.labelsRate : META.labelsDeath;
    var rows = CFG.COLORS.map(function (c, i) {
      return '<span class="lg-row"><i style="background:' + c + '"></i>' + labels[i] + '</span>';
    }).join('');
    var cap = mode === 'rate' ? '每十万人死亡人数 · 人（2024）' : '交通事故死亡人数 · 人（2024）';
    var note = mode === 'rate'
      ? '颜色比的是<b>单位人口死亡风险</b>，已剔除人口规模差异；青海、湖北、西藏等西部与山区省份风险靠前。'
      : '颜色比的是<b>死亡人数总量</b>，受人口与车流规模影响；人口大省普遍靠前。切到「死亡率」看风险强度。';
    el.innerHTML = '<div class="lg-cap">' + cap + '</div>' + rows +
      '<span class="lg-row lg-na"><i style="background:' + CFG.NO_DATA + '"></i>无同口径数据</span>' +
      '<div class="lg-note">' + note + '</div>';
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
    ['.intro', '.detail', '.panel-gear', '.panel', '.timeline'].forEach(function (sel) {
      var n = document.querySelector(sel);
      if (!n || n.hidden) return;
      var r = n.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return;
      out.push(r);
    });
    return out;
  }
  function paintLabels() {
    var el = document.getElementById('labels');
    if (!el || !GJ) return;
    var ck = document.getElementById('ckLabel');
    if (ck && !ck.checked) { el.innerHTML = ''; return; }
    var big = app.map.getZoom() >= 5.2;
    var cands = [];
    (GJ.features || []).forEach(function (f) {
      var p = f.properties || {};
      if (!p.name || !p.c) return;
      var v = valOf(p);
      cands.push({ t: p.s, sub: big ? (mode === 'rate' ? (v == null ? '' : v.toFixed(1)) : grp(v)) : '', c: p.c, w: v || 0, sel: selName === p.name });
    });
    cands.sort(function (a, b) { return (b.sel ? 1e9 : 0) + b.w - ((a.sel ? 1e9 : 0) + a.w); });

    var W = el.clientWidth || window.innerWidth, H = el.clientHeight || window.innerHeight;
    var bd = app.map.getBounds(), ui = uiBoxes(), boxes = [], html = '';
    for (var i = 0; i < cands.length; i++) {
      var it = cands[i];
      if (it.c[0] < bd.getWest() || it.c[0] > bd.getEast() ||
          it.c[1] < bd.getSouth() || it.c[1] > bd.getNorth()) continue;
      var pt = app.map.project(it.c);
      if (pt.x < 30 || pt.x > W - 30 || pt.y < 24 || pt.y > H - 24) continue;
      mctx.font = (it.sel ? '800 ' : '600 ') + '12px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      var txt = it.t + (it.sub ? ' ' + it.sub : '');
      var w = mctx.measureText(txt).width + 16, h = 20;
      var OFF = [[0, 0], [0, -26], [0, 26], [-38, 0], [38, 0]], placed = null;
      for (var s = 0; s < OFF.length && !placed; s++) {
        var cx = pt.x + OFF[s][0], cy = pt.y + OFF[s][1];
        var box = { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2 };
        if (box.l < 6 || box.r > W - 6 || box.t < 6 || box.b > H - 6) continue;
        var hit = false, k;
        for (k = 0; k < ui.length; k++) {
          var o = ui[k];
          if (box.l < o.right && box.r > o.left && box.t < o.bottom && box.b > o.top) { hit = true; break; }
        }
        if (!hit) {
          for (k = 0; k < boxes.length; k++) {
            var q = boxes[k];
            if (box.l < q.r && box.r > q.l && box.t < q.b && box.b > q.t) { hit = true; break; }
          }
        }
        if (!hit) placed = { x: cx, y: cy, box: box };
      }
      if (!placed) continue;
      boxes.push(placed.box);
      html += '<div class="glabel' + (it.sel ? ' is-sel' : '') +
        '" style="left:' + placed.x.toFixed(1) + 'px;top:' + placed.y.toFixed(1) + 'px">' +
        esc(it.t) + (it.sub ? '<small>' + esc(it.sub) + '</small>' : '') + '</div>';
    }
    el.innerHTML = html;
  }

  /* ── 设置面板（齿轮） ──────────────────────────────────── */
  function bindSettings() {
    var gear = document.getElementById('panelGear');
    var panel = document.getElementById('panel');
    var close = document.getElementById('panelClose');
    if (!gear || !panel) return;
    var body = document.getElementById('panelBody');
    function isOpen() { return !panel.classList.contains('closed'); }
    function setOpen(open) {
      panel.classList.toggle('closed', !open);
      gear.hidden = open;
      gear.setAttribute('aria-expanded', String(open));
      if (open && body) body.classList.remove('collapsed');
    }
    gear.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!isOpen()); });
    if (close) close.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('click', function (e) {
      if (!isOpen() || panel.contains(e.target) || gear.contains(e.target)) return;
      setOpen(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) setOpen(false); });
  }

  /* ── 事件 ───────────────────────────────────────────────── */
  function bind() {
    var map = app.map;
    map.on('mousemove', 'td-fill', function (e) {
      var f = e.features && e.features[0];
      if (!f) return;
      var p = f.properties || {};
      map.getCanvas().style.cursor = 'pointer';
      var html;
      if (p.deaths == null) {
        html = '<b>' + esc(p.s || p.name) + '</b><br>暂无同口径数据';
      } else if (mode === 'rate') {
        html = '<b>' + esc(p.s || p.name) + '</b><br>' + p.rate.toFixed(2) + ' 人/十万人　·　全国第 ' + p.rankRate + ' 位' +
          '<br><span style="color:#9fb4cd">点按看完整数据</span>';
      } else {
        html = '<b>' + esc(p.s || p.name) + '</b><br>' + grp(p.deaths) + ' 人　·　全国第 ' + p.rankDeath + ' 位' +
          '<br><span style="color:#9fb4cd">点按看完整数据</span>';
      }
      app.tooltip(html, e.point.x, e.point.y);
    });
    map.on('mouseleave', 'td-fill', function () {
      map.getCanvas().style.cursor = '';
      app.tooltip(null);
    });
    map.on('click', 'td-fill', function (e) {
      var f = e.features && e.features[0];
      if (f && f.properties && f.properties.deaths != null) selectProv(f.properties.name);
    });

    var mb = document.querySelectorAll('.tl-mode-btn');
    for (var i = 0; i < mb.length; i++) {
      mb[i].addEventListener('click', function () { setMode(this.getAttribute('data-mode')); });
    }
    var ck = document.getElementById('ckLabel');
    if (ck) ck.addEventListener('change', requestLabels);
    bindSettings();
    var bms = document.querySelectorAll('input[name="basemap"]');
    for (var j = 0; j < bms.length; j++) bms[j].addEventListener('change', function () { applyFillOpacity(this.value); });
    var bmNow = document.querySelector('input[name="basemap"]:checked');
    applyFillOpacity(bmNow ? bmNow.value : 'none');
    ['move', 'zoom', 'resize', 'moveend', 'zoomend', 'idle'].forEach(function (ev) { map.on(ev, requestLabels); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') clearSel(); });
  }
})();
