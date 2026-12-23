/* 我国各省熬夜分布图 · 互动逻辑（基于 _shared/thematic 共享运行时）
 * 省级 choropleth + 三口径切换（睡眠时长分档 / 23点后入睡占比 / 睡眠指数反向）；
 * 着色用 setPaintProperty 切表达式，不重设 source data，避免重新解析 528 KB 面数据。
 */
(function () {
  'use strict';
  var CFG = window.TD_CONFIG;
  var esc = Thematic.esc;
  var META = null, GJ = null;
  var mode = 'sleep'; /* sleep | amazon | index */
  var selName = null;
  var FILL_OP = { img: 0.62, none: CFG.FILL_OP, vec: 0.74 };
  var C = CFG.COLORS, NO = CFG.NO_DATA;

  /* ── 格式化 ─────────────────────────────────────────────── */
  function fmt(v, d) {
    if (v == null || isNaN(v)) return '—';
    return Number(v.toFixed(d === undefined ? 0 : d)).toLocaleString('en-US');
  }
  function valOf(p) {
    return mode === 'amazon' ? p.amazon23 : mode === 'index' ? p.index22 : p.sleepLv;
  }
  function lvText(lv) {
    if (lv == null || !META) return '—';
    return META.sleepLabels[lv - 1] || ('第 ' + lv + ' 档');
  }
  function briefOf(p) {
    if (mode === 'sleep') return lvText(p.sleepLv);
    if (mode === 'amazon') return p.amazon23 == null ? '未公开' : fmt(p.amazon23, 2) + '%';
    return p.index22 == null ? '未纳入调查' : fmt(p.index22, 2) + ' 分';
  }

  /* ── 着色表达式（红=更易熬夜 → 蓝=睡得更长/更好）───────── */
  function fillExpr() {
    if (mode === 'amazon') {
      return ['case',
        ['>=', ['get', 'amazon23'], 74], C[0],
        ['>=', ['get', 'amazon23'], 66], C[1],
        ['>=', ['get', 'amazon23'], 58], C[2],
        ['>=', ['get', 'amazon23'], 50], C[3],
        ['<', ['get', 'amazon23'], 50], C[4],
        NO];
    }
    if (mode === 'index') {
      /* 睡眠指数越高睡得越好 → 高分蓝、低分红 */
      return ['case',
        ['>=', ['get', 'index22'], 69.5], C[4],
        ['>=', ['get', 'index22'], 68.5], C[3],
        ['>=', ['get', 'index22'], 67.5], C[2],
        ['>=', ['get', 'index22'], 66.5], C[1],
        ['<', ['get', 'index22'], 66.5], C[0],
        NO];
    }
    return ['case',
      ['!=', ['get', 'sleepLv'], null],
      ['step', ['get', 'sleepLv'], C[0], 2, C[1], 3, C[2], 4, C[3], 5, C[4]],
      NO];
  }
  function applyFillOpacity(m) {
    if (!app.map.getLayer('td-fill')) return;
    app.map.setPaintProperty('td-fill', 'fill-opacity', FILL_OP[m] == null ? CFG.FILL_OP : FILL_OP[m]);
  }

  var app = Thematic.create({
    slug: 'cn-stay-up-late',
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
        paint: { 'fill-color': C[0], 'fill-opacity': CFG.FILL_OP } },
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
      document.getElementById('fProv').textContent = m.provs.length;
      document.getElementById('fLv').textContent = m.sleepLabels.length;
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
    if (m !== 'sleep' && m !== 'amazon' && m !== 'index') return;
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
    el.textContent = mode === 'amazon'
      ? '10 省有值 · 2017 亚马逊'
      : mode === 'index'
        ? '30 省有值 · 2022 社科院'
        : '31 省 · 红短蓝长';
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
    document.getElementById('dtRole').textContent = '中国省级行政区 · 三套公开口径';
    document.getElementById('dtName').textContent = p.name;
    document.getElementById('dtSub').textContent = briefOf(p);

    document.getElementById('dtLb1').textContent = '夜间睡眠时长';
    document.getElementById('dtV1').textContent = p.sleepLv ? '第 ' + p.sleepLv + ' 档' : '—';
    document.getElementById('dtU1').textContent = '';
    document.getElementById('dtLb2').textContent = '23 点后入睡';
    document.getElementById('dtV2').textContent = p.amazon23 == null ? '—' : fmt(p.amazon23, 2);
    document.getElementById('dtU2').textContent = p.amazon23 == null ? '' : '%';
    document.getElementById('dtLb3').textContent = '省域睡眠指数';
    document.getElementById('dtV3').textContent = p.index22 == null ? '—' : fmt(p.index22, 2);
    document.getElementById('dtU3').textContent = '分';

    var line = '';
    if (mode === 'sleep') {
      line = '<b>' + esc(lvText(p.sleepLv)) + '</b>　·　2026 中疾控五级色阶（1 档最短，5 档最长）';
    } else if (mode === 'amazon') {
      line = p.amazon23 == null
        ? '2017 年亚马逊调查<b>未公布该省数值</b>；仅 10 省有 23 点后入睡占比。'
        : '<b>' + fmt(p.amazon23, 2) + '%</b>　·　10 省中第 ' + p.rankAmazon + ' 位（2017 亚马逊调查）';
    } else {
      line = p.index22 == null
        ? '2022 年社科院调查<b>未覆盖该省</b>（不含西藏、港澳台）。'
        : '<b>' + fmt(p.index22, 2) + ' 分</b>　·　按睡眠状况由差到好排第 ' + p.rankIndex + ' / 30 位（分数越高越好）';
    }
    if (p.note) line += '<br><span style="color:#9fb4cd">' + esc(p.note) + '</span>';
    document.getElementById('dtDescLb').textContent = '当前口径 · ' + (mode === 'amazon' ? '2017' : mode === 'index' ? '2022' : '2026');
    document.getElementById('dtDesc').innerHTML = line;
    document.getElementById('dtFooter').textContent =
      '来源：中疾控×中国天气网(2026) / 亚马逊中国(2017) / 社科院《中国睡眠研究报告2023》(2022)；三套口径不可横比';
  }

  /* ── 图例 ───────────────────────────────────────────────── */
  function renderLegend() {
    var el = document.getElementById('legend');
    if (!el || !META) return;
    var labels = META.sleepLabels;
    if (mode === 'amazon') labels = META.amazonLabels;
    if (mode === 'index') labels = META.indexLabels;
    var rows = C.map(function (c, i) {
      return '<span class="lg-row"><i style="background:' + c + '"></i>' + labels[i] + '</span>';
    }).join('');
    var cap = mode === 'amazon' ? '每天 23 点后入睡占比 · %（2017）'
      : mode === 'index' ? '省域睡眠指数 · 越低越差（2022）'
      : '夜间平均睡眠时长 · 五级相对分档（2026）';
    var note = mode === 'amazon'
      ? '只有 <b>10 省</b>公布具体百分比；其余省份不着色，不做估算。数值越高越晚睡。'
      : mode === 'index'
        ? '<b>分数越高睡眠越好</b>，因此红色对应最低分、蓝色对应最高分；30 省有值，西藏未纳入调查。'
        : '颜色是<b>相对等级</b>，非具体小时数：红色为睡眠最短档（最易熬夜），蓝色为最长档。官方按 5 等分约 20% 省份制图，本图由五级色阶逐省还原。';
    el.innerHTML = '<div class="lg-cap">' + cap + '</div>' + rows +
      '<span class="lg-row lg-na"><i style="background:' + NO + '"></i>无同口径数据</span>' +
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
      var sub = big ? (v == null ? '' : mode === 'sleep' ? ('第' + v + '档') : mode === 'amazon' ? (fmt(v, 0) + '%') : fmt(v, 1)) : '';
      cands.push({ t: p.s, sub: sub, c: p.c, w: v || 0, sel: selName === p.name });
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
      var v = valOf(p);
      var html = '<b>' + esc(p.s || p.name) + '</b><br>' + (v == null ? '暂无同口径数据' : briefOf(p)) +
        (v == null ? '' : '<br><span style="color:#9fb4cd">点按看三套口径完整数据</span>');
      app.tooltip(html, e.point.x, e.point.y);
    });
    map.on('mouseleave', 'td-fill', function () {
      map.getCanvas().style.cursor = '';
      app.tooltip(null);
    });
    map.on('click', 'td-fill', function (e) {
      var f = e.features && e.features[0];
      if (f && f.properties && f.properties.sleepLv != null) selectProv(f.properties.name);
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
