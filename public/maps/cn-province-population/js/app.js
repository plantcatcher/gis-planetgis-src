/* 中国各省人口分布 · 互动逻辑（基于 _shared/thematic 共享运行时）
 * 省级 choropleth + 2000—2025 时间轴；逐年在 geojson 的 yYYYY 字段间切换着色表达式，
 * 不重设 source data，避免每帧重新解析 528 KB 面数据。
 */
(function () {
  'use strict';
  var CFG = window.CNPOP_CONFIG;
  var esc = Thematic.esc;
  var META = null, GJ = null;
  var MIN_Y = 2000, MAX_Y = 2025, year = MAX_Y;
  var selName = null, timer = null;
  /* 卫星影像上要看得见地面纹理，色块得让一点；深色底图则把色带压满 */
  var FILL_OP = { img: 0.62, none: CFG.FILL_OP, vec: 0.74 };

  /* ── 格式化 ─────────────────────────────────────────────── */
  function grp(v, d) {
    if (v == null || isNaN(v)) return '—';
    return Number(v.toFixed(d === undefined ? 0 : d)).toLocaleString('en-US');
  }
  function yi(v) { return v == null ? '—' : (v / 10000).toFixed(2); }

  /* ── 着色表达式 ─────────────────────────────────────────── */
  function stepExpr(f) {
    var a = ['step', ['get', f], CFG.COLORS[0]];
    for (var i = 0; i < CFG.BREAKS.length; i++) a.push(CFG.BREAKS[i], CFG.COLORS[i + 1]);
    return a;
  }
  function fillExpr(y) {
    var f = 'y' + y;
    return ['case', ['!=', ['get', f], null], stepExpr(f), CFG.NO_DATA];
  }
  /* 底图切换时同步填充透明度：影像底图留纹理，深色底图色带最满 */
  function applyFillOpacity(mode) {
    if (!app.map.getLayer('pop-fill')) return;
    app.map.setPaintProperty('pop-fill', 'fill-opacity', FILL_OP[mode] == null ? CFG.FILL_OP : FILL_OP[mode]);
  }

  var app = Thematic.create({
    slug: 'cn-province-population',
    view: CFG.view, bounds: CFG.bounds, extent: CFG.extent,
    boundsMobile: CFG.boundsMobile,
    graticuleStep: CFG.graticuleStep,
    defaultBasemap: CFG.defaultBasemap,
    imgPaint: CFG.imgPaint,
    basemaps: CFG.basemaps,
    province: false,
    sources: { provinces: { data: 'data/provinces.geojson' } },
    layers: [
      { id: 'pop-fill', type: 'fill', source: 'provinces',
        filter: ['!=', ['get', 'nn'], '九段线'],
        paint: { 'fill-color': fillExpr(MAX_Y), 'fill-opacity': CFG.FILL_OP } },
      { id: 'pop-line', type: 'line', source: 'provinces',
        filter: ['!=', ['get', 'nn'], '九段线'],
        paint: { 'line-color': '#0b1524', 'line-width': 0.7, 'line-opacity': 0.6 } },
      { id: 'jiu-line', type: 'line', source: 'provinces',
        filter: ['==', ['get', 'nn'], '九段线'],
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
  /* 封面生成脚本（_gen_cn_store_covers.mjs）统一用 window.__map 取 map 实例 */
  window.__map = app.map;

  /* ── 启动 ───────────────────────────────────────────────── */
  function loadJSON(u) { return fetch(u).then(function (r) { return r.json(); }); }
  function boot() {
    app.fitAll({ animate: false });
    loadJSON('data/meta.json').then(function (m) {
      META = m;
      MIN_Y = m.years[0]; MAX_Y = m.years[m.years.length - 1];
      var sl = document.getElementById('tlSlider');
      sl.min = MIN_Y; sl.max = MAX_Y; sl.value = MAX_Y;
      document.getElementById('fYear').textContent = MIN_Y + '–' + MAX_Y;
      document.getElementById('fProv').textContent = m.provs.length - m.noDataRegions.length;
      document.getElementById('fTotal').textContent = yi(m.national[m.national.length - 1]);
      setYear(MAX_Y);
      return loadJSON('data/provinces.geojson');
    }).then(function (g) {
      GJ = g;
      requestLabels();
    }).catch(function (e) { console.warn(e); });
    bind();
    window.__cnPopReady = true;
  }

  /* ── 年份切换 ───────────────────────────────────────────── */
  function setYear(y) {
    if (y < MIN_Y || y > MAX_Y) return;
    year = y;
    if (app.map.getLayer('pop-fill')) app.map.setPaintProperty('pop-fill', 'fill-color', fillExpr(y));
    document.getElementById('tlYear').textContent = y + ' 年';
    document.getElementById('tlTotal').textContent = '全国合计 ' +
      (META ? yi(META.national[y - MIN_Y]) : '—') + ' 亿人';
    document.getElementById('tlSlider').value = y;
    var sl = document.getElementById('tlSlider');
    var pct = 100 * (y - MIN_Y) / (MAX_Y - MIN_Y);
    sl.style.background = 'linear-gradient(90deg,#e0cf8a 0%,#e0cf8a ' + pct.toFixed(2) +
      '%,rgba(148,178,214,0.22) ' + pct.toFixed(2) + '%,rgba(148,178,214,0.22) 100%)';
    renderLegend();
    if (selName) showDetail(selName);
    requestLabels();
  }

  function stopPlay() {
    if (timer) { clearInterval(timer); timer = null; }
    var b = document.getElementById('tlPlay');
    b.textContent = '▶'; b.classList.remove('playing');
  }
  function togglePlay() {
    if (timer) { stopPlay(); return; }
    if (year >= MAX_Y) setYear(MIN_Y);
    var b = document.getElementById('tlPlay');
    b.textContent = '❚❚'; b.classList.add('playing');
    timer = setInterval(function () {
      if (year >= MAX_Y) { stopPlay(); return; }
      setYear(year + 1);
    }, 850);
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
  function selectProv(name) {
    if (!META) return;
    var p = null;
    for (var i = 0; i < META.provs.length; i++) {
      if (META.provs[i].name === name) { p = META.provs[i]; break; }
    }
    if (!p) return;
    selName = name;
    app.tooltip(null);
    setSelFilter(name);
    showDetail(name);
    requestLabels();
  }
  function showDetail(name) {
    var p = null;
    for (var i = 0; i < META.provs.length; i++) {
      if (META.provs[i].name === name) { p = META.provs[i]; break; }
    }
    if (!p) return;
    var idx = year - MIN_Y, v = p.series[idx], first = p.series[0];
    var rk = (META.rank[year] || {})[name];
    var sh = (META.share[year] || {})[name];
    var dl = (META.delta[year] || {})[name];

    var el = document.getElementById('detail');
    el.hidden = false;
    app.setDetailOpen(true);
    document.getElementById('dtRole').textContent = '中国省级行政区 · ' + year;
    document.getElementById('dtName').textContent = name;
    document.getElementById('dtSub').textContent = year + ' 年末常住人口 · 万人';
    document.getElementById('dtLb1').textContent = '常住人口';
    document.getElementById('dtV1').textContent = grp(v);
    document.getElementById('dtU1').textContent = '万人';
    document.getElementById('dtLb2').textContent = '全国排名';
    document.getElementById('dtV2').textContent = rk ? '第 ' + rk + ' 位' : '—';
    document.getElementById('dtU2').textContent = '';
    document.getElementById('dtLb3').textContent = '占全国';
    document.getElementById('dtV3').textContent = sh == null ? '—' : sh.toFixed(2);
    document.getElementById('dtU3').textContent = '%';

    var txt = '暂无同口径逐年数据（港澳台）。';
    if (v != null) {
      var yoy = dl == null ? '—' : (dl > 0 ? '+' : '') + grp(dl) + ' 万人';
      var all = first == null ? '—' : (v - first >= 0 ? '+' : '') + grp(v - first) + ' 万人';
      txt = '较上年 <b>' + yoy + '</b>　·　2000 年以来 <b>' + all + '</b>';
    }
    document.getElementById('dtDescLb').textContent = '年度变化 · 长期变化';
    document.getElementById('dtDesc').innerHTML = txt;
    document.getElementById('dtFooter').textContent =
      '来源：国家统计局分省年度数据 · 常住人口口径（港澳台无同口径序列）';
  }

  /* ── 图例 ───────────────────────────────────────────────── */
  function renderLegend() {
    var el = document.getElementById('legend');
    if (!el || !META) return;
    var labels = ['< 2 000', '2 000 – 4 000', '4 000 – 6 000', '6 000 – 8 000', '8 000 – 10 000', '≥ 10 000'];
    var rows = CFG.COLORS.map(function (c, i) {
      return '<span class="lg-row"><i style="background:' + c + '"></i>' + labels[i] + '</span>';
    }).join('');
    el.innerHTML = '<div class="lg-cap">常住人口 · 万人（' + year + ' 年末）</div>' + rows +
      '<span class="lg-row lg-na"><i style="background:' + CFG.NO_DATA + '"></i>无同口径数据</span>' +
      '<div class="lg-note">颜色比的是<b>人口总量</b>，不是人口密度。想看每平方公里多少人，可切到「中国人口密度」图。</div>';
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
      var v = p['y' + year];
      cands.push({ t: p.s, sub: big ? grp(v) : '', c: p.c, w: v || 0, sel: selName === p.name });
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
      /* 共享运行时会在手机端把 panelBody 预折叠，这里打开时统一展开 */
      if (open && body) body.classList.remove('collapsed');
    }
    gear.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!isOpen());
    });
    if (close) close.addEventListener('click', function () { setOpen(false); });
    document.addEventListener('click', function (e) {
      if (!isOpen() || panel.contains(e.target) || gear.contains(e.target)) return;
      setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) setOpen(false);
    });
  }

  /* ── 事件 ───────────────────────────────────────────────── */
  function bind() {
    var map = app.map;
    map.on('mousemove', 'pop-fill', function (e) {
      var f = e.features && e.features[0];
      if (!f) return;
      var p = f.properties || {};
      var v = p['y' + year];
      map.getCanvas().style.cursor = 'pointer';
      var rk = (META && META.rank[year] || {})[p.name];
      var html = '<b>' + esc(p.s || p.name) + '</b><br>' +
        (v == null ? '暂无同口径数据' : grp(v) + ' 万人　·　全国第 ' + rk + ' 位') +
        '<br><span style="color:#9fb4cd">点按看 26 年变化</span>';
      app.tooltip(html, e.point.x, e.point.y);
    });
    map.on('mouseleave', 'pop-fill', function () {
      map.getCanvas().style.cursor = '';
      app.tooltip(null);
    });
    map.on('click', 'pop-fill', function (e) {
      var f = e.features && e.features[0];
      if (f && f.properties) selectProv(f.properties.name);
    });

    document.getElementById('tlSlider').addEventListener('input', function (e) {
      stopPlay();
      setYear(parseInt(e.target.value, 10));
    });
    document.getElementById('tlPlay').addEventListener('click', togglePlay);
    var ck = document.getElementById('ckLabel');
    if (ck) ck.addEventListener('change', requestLabels);
    bindSettings();
    var bms = document.querySelectorAll('input[name="basemap"]');
    for (var i = 0; i < bms.length; i++) {
      bms[i].addEventListener('change', function () { applyFillOpacity(this.value); });
    }
    var bmNow = document.querySelector('input[name="basemap"]:checked');
    applyFillOpacity(bmNow ? bmNow.value : 'none');
    ['move', 'zoom', 'resize', 'moveend', 'zoomend', 'idle'].forEach(function (ev) {
      map.on(ev, requestLabels);
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') clearSel();
    });
  }
})();
