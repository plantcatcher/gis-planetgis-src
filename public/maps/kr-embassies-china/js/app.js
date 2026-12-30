/* 韩国驻华使领馆分布图 · 互动逻辑（基于 _shared/thematic 共享运行时）
 * 省级面预置 o1991..o2026 领区归属字段：切年份只 setPaintProperty，不 setData。
 */
(function () {
  'use strict';
  var CFG = window.KR_CONFIG;
  var esc = Thematic.esc;
  var META = null, GJ = null, FILLS = null;
  var year = 2026, selOffice = null, selProv = null, bm = 'img';
  var timer = 0;
  var FILL_OP = CFG.FILL_OP;

  function officeById(id) {
    for (var i = 0; i < META.offices.length; i++) if (META.offices[i].id === id) return META.offices[i];
    return null;
  }
  function isOpen(o, y) {
    return o.openYear <= y && (!o.closeYear || o.closeYear > y);
  }
  function visibleOffices(y) {
    return META.offices.filter(function (o) { return isOpen(o, y); });
  }
  function districtOf(y, name) {
    if (!FILLS || !name) return '';
    for (var i = 0; i < FILLS.length; i++) {
      if (FILLS[i].properties.name === name) return FILLS[i].properties['o' + y] || '';
    }
    return '';
  }
  function provsOf(y, oid) {
    if (!FILLS || !oid) return [];
    var out = [];
    FILLS.forEach(function (f) {
      if (f.properties['o' + y] === oid) out.push(f.properties.name);
    });
    return out;
  }
  function shortName(name) {
    if (!FILLS) return name;
    for (var i = 0; i < FILLS.length; i++) if (FILLS[i].properties.name === name) return FILLS[i].properties.s || name;
    return name;
  }
  var EVENT_SHORT = {
    1991: '贸易代表处：内地尚无韩国使领馆',
    1992: '建交开馆：内地由使馆兜底',
    1993: '上海开馆：辖沪苏浙皖',
    1994: '青岛开馆：山东单独划出',
    1999: '沈阳设办：东北三省划出',
    2001: '广州开馆：辖粤闽桂琼',
    2003: '沈阳升格：办事处升为总领事馆',
    2005: '成都开馆：川渝云贵划出',
    2007: '西安开馆：陕甘宁划出',
    2010: '武汉开馆：鄂湘豫赣划出',
    2012: '大连设办：大连市成为市级领区',
    2026: '现行格局：覆盖 33 个省级行政区'
  };
  function typeShort(o) {
    return o.type === '领事办公室' ? '领事办' : o.type;
  }
  function eventOf(y) {
    var ev = null;
    for (var i = 0; i < META.events.length; i++) if (META.events[i].year <= y) ev = META.events[i];
    return ev;
  }

  /* ── 着色表达式 ─────────────────────────────────────────── */
  function fillExpr(y) {
    var a = ['match', ['get', 'o' + y]];
    Object.keys(META.colors).forEach(function (id) { a.push(id, META.colors[id]); });
    a.push(CFG.NO_DATA);
    return a;
  }
  function officeFilter(y) {
    var ids = visibleOffices(y).map(function (o) { return o.id; });
    return ['==', ['match', ['get', 'oid']].concat(ids.reduce(function (acc, id) { return acc.concat([id, true]); }, [])).concat([false]), true];
  }
  function applyFillOpacity(m) {
    if (app.map.getLayer('ue-fill')) {
      app.map.setPaintProperty('ue-fill', 'fill-opacity', FILL_OP[m] == null ? 0.6 : FILL_OP[m]);
    }
  }

  var app = Thematic.create({
    slug: 'kr-embassies-china',
    view: CFG.view, bounds: CFG.bounds, extent: CFG.extent,
    boundsMobile: CFG.boundsMobile,
    graticuleStep: CFG.graticuleStep,
    defaultBasemap: CFG.defaultBasemap,
    imgPaint: CFG.imgPaint,
    basemaps: CFG.basemaps,
    province: false,
    sources: {
      provinces: { data: 'data/provinces.geojson' },
      offices: { data: 'data/offices.geojson' }
    },
    layers: [
      { id: 'ue-fill', type: 'fill', source: 'provinces',
        filter: ['!=', ['get', 'name'], '九段线'],
        paint: { 'fill-color': CFG.NO_DATA, 'fill-opacity': 0.6 } },
      { id: 'ue-line', type: 'line', source: 'provinces',
        filter: ['!=', ['get', 'name'], '九段线'],
        paint: { 'line-color': '#0b1524', 'line-width': 0.75, 'line-opacity': 0.7 } },
      { id: 'jiu-line', type: 'line', source: 'provinces',
        filter: ['==', ['get', 'name'], '九段线'],
        paint: { 'line-color': '#e8eef7', 'line-width': 1.6, 'line-opacity': 0.9 } },
      { id: 'ue-sel-fill', type: 'fill', source: 'provinces',
        filter: ['==', ['get', 'name'], '__none__'],
        paint: { 'fill-color': '#ffffff', 'fill-opacity': 0.16 } },
      { id: 'ue-sel-line', type: 'line', source: 'provinces',
        filter: ['==', ['get', 'name'], '__none__'],
        paint: { 'line-color': '#ffffff', 'line-width': 2.4, 'line-opacity': 0.95 } },
      { id: 'of-glow', type: 'circle', source: 'offices',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, 12, 5, 18, 9, 26],
          'circle-color': ['get', 'color'], 'circle-opacity': 0.22, 'circle-blur': 0.7
        } },
      { id: 'of-ring', type: 'circle', source: 'offices',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'],
            2, ['case', ['==', ['get', 'rank'], 1], 11, 7.5],
            5, ['case', ['==', ['get', 'rank'], 1], 15, 10],
            9, ['case', ['==', ['get', 'rank'], 1], 22, 15]],
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': ['case', ['==', ['get', 'rank'], 3], '#94a3b8', ['get', 'color']],
          'circle-stroke-width': ['case', ['==', ['get', 'rank'], 1], 2.8, 2.2],
          'circle-stroke-opacity': 0.95
        } },
      { id: 'of-core', type: 'circle', source: 'offices',
        paint: {
          'circle-radius': ['case', ['==', ['get', 'rank'], 1], 4.8, 3.4],
          'circle-color': ['case', ['==', ['get', 'rank'], 3], '#94a3b8', ['get', 'color']],
          'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.2
        } }
    ],
    onReady: boot,
    onOverview: function () { clearSel(); app.fitBounds(CFG.bounds, { animate: true }); },
    onClose: clearSel
  });

  function loadJSON(u) { return fetch(u).then(function (r) { return r.json(); }); }

  /* ── 启动 ───────────────────────────────────────────────── */
  function boot() {
    app.fitBounds(CFG.bounds, { animate: false });
    Promise.all([loadJSON('data/meta.json'), loadJSON('data/provinces.geojson')])
      .then(function (res) {
        META = res[0];
        FILLS = res[1].features.filter(function (f) { return f.properties && f.properties.name && f.properties.name !== '九段线'; });
        var hash = parseHash();
        if (hash.y) year = Math.max(META.startYear, Math.min(META.endYear, hash.y));
        document.getElementById('tlSlider').min = META.startYear;
        document.getElementById('tlSlider').max = META.endYear;
        setYear(year, true);
        if (hash.o && officeById(hash.o)) selectOffice(hash.o, false);
        window.__ueReady = true;
      }).catch(function (e) { console.warn(e); });
    bind();
  }

  function parseHash() {
    var out = {}, h = (location.hash || '').replace(/^#/, '');
    h.split('&').forEach(function (kv) {
      var p = kv.split('=');
      if (p.length === 2) out[p[0]] = p[1];
    });
    return { y: parseInt(out.y, 10), o: out.o };
  }
  function writeHash() {
    var parts = ['y=' + year];
    if (selOffice) parts.push('o=' + selOffice);
    try { history.replaceState(null, '', '#' + parts.join('&')); } catch (_) {}
  }

  /* ── 年份切换 ───────────────────────────────────────────── */
  function setYear(y, skipHash) {
    if (!META) return;
    year = Math.max(META.startYear, Math.min(META.endYear, Number(y)));
    var map = app.map;
    if (map.getLayer('ue-fill')) {
      map.setPaintProperty('ue-fill', 'fill-color', fillExpr(year));
      map.setFilter('of-glow', officeFilter(year));
      map.setFilter('of-ring', officeFilter(year));
      map.setFilter('of-core', officeFilter(year));
    }
    var ev = eventOf(year);
    document.getElementById('tlYear').textContent = year;
    document.getElementById('tlSlider').value = year;
    document.getElementById('tlEvent').textContent = EVENT_SHORT[ev ? ev.year : year] || (ev ? ev.title : '');
    document.getElementById('fYear').textContent = year;
    document.getElementById('fOffices').textContent = visibleOffices(year).length;
    var covered = 0;
    if (FILLS) FILLS.forEach(function (f) { if (f.properties['o' + year]) covered++; });
    document.getElementById('fProvs').textContent = covered;
    var scales = document.querySelectorAll('.tl-scale button');
    for (var i = 0; i < scales.length; i++) {
      scales[i].classList.toggle('active', Number(scales[i].getAttribute('data-y')) === year);
    }
    renderLegend();
    renderDirectory();
    if (selOffice) {
      var o = officeById(selOffice);
      if (!isOpen(o, year)) clearSel(); else showOffice(selOffice);
    } else if (selProv) {
      showProvince(selProv);
    }
    requestLabels();
    if (!skipHash) writeHash();
  }

  function stopPlay() {
    if (timer) { clearInterval(timer); timer = 0; }
    var btn = document.getElementById('tlPlay');
    btn.classList.remove('playing');
    btn.textContent = '▶';
  }
  function togglePlay() {
    if (timer) { stopPlay(); return; }
    if (year >= META.endYear) setYear(META.startYear);
    var btn = document.getElementById('tlPlay');
    btn.classList.add('playing');
    btn.textContent = '❚❚';
    timer = setInterval(function () {
      if (year >= META.endYear) { stopPlay(); return; }
      setYear(year + 1);
    }, 720);
  }

  /* ── 左侧机构目录与搜索 ─────────────────────────────────── */
  function renderDirectory() {
    var el = document.getElementById('officeList');
    if (!el || !META) return;
    var q = (document.getElementById('search').value || '').trim().toLowerCase();
    var list = visibleOffices(year).filter(function (o) {
      if (!q) return true;
      return (o.name + o.city + o.type + o.address).toLowerCase().indexOf(q) >= 0;
    });
    document.getElementById('dirCount').textContent = '(' + list.length + ')';
    if (!list.length) {
      el.innerHTML = '<div class="empty-hit">当前年份没有匹配的机构</div>';
    } else {
      el.innerHTML = list.map(function (o) {
        var act = selOffice === o.id ? ' active' : '';
        return '<button type="button" class="of-item' + act + '" data-id="' + o.id + '" style="--c:' + o.color + '">' +
          '<i></i><span><b>' + esc(o.name.replace('（已闭馆）', '')) + '</b><small>' + esc(o.city) + ' · ' + esc(o.type) + '</small></span>' +
          '<span class="of-yr">' + o.openYear + '</span></button>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('.of-item'), function (b) {
        b.addEventListener('click', function () { selectOffice(b.getAttribute('data-id'), true); });
      });
    }
    // 省份命中（仅输入时显示）
    var ph = document.getElementById('provHits');
    if (!q || !FILLS) { ph.hidden = true; ph.innerHTML = ''; return; }
    var hits = FILLS.filter(function (f) {
      var p = f.properties;
      return (p.name + ' ' + (p.s || '')).toLowerCase().indexOf(q) >= 0;
    }).slice(0, 12);
    if (!hits.length) { ph.hidden = true; ph.innerHTML = ''; return; }
    ph.hidden = false;
    ph.innerHTML = hits.map(function (f) {
      return '<button type="button" data-p="' + esc(f.properties.name) + '">' + esc(f.properties.s || f.properties.name) + '</button>';
    }).join('');
    Array.prototype.forEach.call(ph.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { selectProvince(b.getAttribute('data-p'), true); });
    });
  }

  /* ── 图例 ───────────────────────────────────────────────── */
  function renderLegend() {
    var el = document.getElementById('legend');
    if (!el || !META) return;
    var vis = visibleOffices(year);
    var rows = vis.map(function (o) {
      return '<span class="lg-row"><i style="background:' + o.color + '"></i>' + esc(o.city) + esc(o.type) + '</span>';
    }).join('');
    el.innerHTML = '<div class="lg-cap">当年领区归属 · ' + year + ' 年</div>' + rows +
      '<span class="lg-row lg-na"><i style="background:' + CFG.NO_DATA + '"></i>当年无对应领区</span>' +
      '<div class="lg-note">颜色表示省级行政区当年的领事业务归属。<b>圆环</b>标出机构馆址：大环为大使馆，中环为总领事馆，小环为领事办公室。大连市由驻大连领事办公室单独管辖，省级面上仍归入辽宁（沈阳总领馆）。</div>';
  }

  /* ── 选中与详情卡 ───────────────────────────────────────── */
  function setProvFilter(name) {
    var f = ['==', ['get', 'name'], name || '__none__'];
    ['ue-sel-fill', 'ue-sel-line'].forEach(function (id) {
      if (app.map.getLayer(id)) app.map.setFilter(id, f);
    });
  }
  function clearSel() {
    selOffice = null; selProv = null;
    setProvFilter(null);
    document.getElementById('detail').hidden = true;
    app.setDetailOpen(false);
    renderDirectory();
    requestLabels();
    writeHash();
  }
  function selectOffice(id, fly) {
    var o = officeById(id);
    if (!o || !isOpen(o, year)) return;
    selOffice = id; selProv = null;
    setProvFilter(null);
    app.tooltip(null);
    showOffice(id);
    if (fly) app.map.flyTo({ center: o.coord, zoom: Math.max(app.map.getZoom(), 5.4), duration: 850, essential: true });
    renderDirectory();
    requestLabels();
    writeHash();
  }
  function selectProvince(name, fly) {
    if (!districtOf(year, name)) return;
    selProv = name; selOffice = null;
    setProvFilter(name);
    app.tooltip(null);
    showProvince(name);
    if (fly && FILLS) {
      for (var i = 0; i < FILLS.length; i++) {
        if (FILLS[i].properties.name === name && FILLS[i].properties.c) {
          app.map.flyTo({ center: FILLS[i].properties.c, zoom: Math.max(app.map.getZoom(), 4.6), duration: 800, essential: true });
          break;
        }
      }
    }
    renderDirectory();
    requestLabels();
    writeHash();
  }
  function showOffice(id) {
    var o = officeById(id);
    var el = document.getElementById('detail');
    el.hidden = false;
    app.setDetailOpen(true);
    var provs = provsOf(year, id);
    var tag = o.type === '大使馆' ? '<span class="dt-tag">主馆</span>' : '';
    document.getElementById('dtRole').textContent = 'KOREAN DIPLOMATIC POST · ' + year;
    document.getElementById('dtName').innerHTML = esc(o.name.replace('（已闭馆）', '')) + tag;
    document.getElementById('dtSub').textContent = o.en + ' · ' + o.city;
    document.getElementById('dtLb1').textContent = '机构类型';
    document.getElementById('dtV1').textContent = o.type;
    document.getElementById('dtU1').textContent = '';
    document.getElementById('dtLb2').textContent = '设立年份';
    document.getElementById('dtV2').textContent = o.openYear;
    document.getElementById('dtU2').textContent = '年';
    document.getElementById('dtLb3').textContent = o.id === 'dalian' ? '辖区范围' : '当年辖省';
    document.getElementById('dtV3').textContent = o.id === 'dalian' ? 1 : provs.length;
    document.getElementById('dtU3').textContent = o.id === 'dalian' ? '市' : '个';
    document.getElementById('dtDescLb').textContent = '馆址与联系';
    document.getElementById('dtDesc').innerHTML =
      '<b>' + esc(o.address) + '</b><br>电话：' + esc(o.phone) + '<br>' +
      '开馆口径：' + esc(o.openText);
    document.getElementById('dtHistLb').textContent = '当年领区与沿革';
    var districtTxt = provs.length
      ? provs.map(shortName).join('、')
      : (o.id === 'dalian' ? '大连市（市级领区）' : '当年该机构尚未开馆');
    if (o.id === 'shenyang' && provs.length) districtTxt += '（大连市除外）';
    document.getElementById('dtHist').innerHTML =
      '<b>' + year + ' 年领区</b>：' + esc(districtTxt) + '<br><br>' + esc(o.history);
    document.getElementById('dtFooter').textContent = '来源：韩国外交部 / 大韩民国驻华大使馆 / 中国外交部 · 核验 2026-12-30';
  }
  function showProvince(name) {
    var oid = districtOf(year, name);
    var o = officeById(oid);
    var el = document.getElementById('detail');
    el.hidden = false;
    app.setDetailOpen(true);
    var provs = provsOf(year, oid);
    document.getElementById('dtRole').textContent = '中国省级行政区 · ' + year;
    document.getElementById('dtName').textContent = name;
    document.getElementById('dtSub').textContent = o
      ? '当年属于「' + o.name.replace('（已闭馆）', '') + '」领事辖区'
      : '当年没有对应的韩国驻华使领馆辖区';
    document.getElementById('dtLb1').textContent = '所属机构';
    document.getElementById('dtV1').textContent = o ? o.city + (o.type === '大使馆' ? '使馆' : (o.type === '总领事馆' ? '总领馆' : '领事办')) : '—';
    document.getElementById('dtU1').textContent = '';
    document.getElementById('dtLb2').textContent = '同馆辖省';
    document.getElementById('dtV2').textContent = provs.length;
    document.getElementById('dtU2').textContent = '个';
    document.getElementById('dtLb3').textContent = '统计年份';
    document.getElementById('dtV3').textContent = year;
    document.getElementById('dtU3').textContent = '';
    document.getElementById('dtDescLb').textContent = '辖区范围';
    document.getElementById('dtDesc').innerHTML = provs.length
      ? esc(provs.map(shortName).join('、'))
      : '拖动时间轴查看后续年份的领区变化。';
    document.getElementById('dtHistLb').textContent = '说明';
    var extra = name === '台湾省'
      ? '中国台湾地区没有韩国驻台外交或领事机构；韩国驻台北代表部属非官方机构，不在本图统计范围。'
      : (o ? esc(o.history) : '该年份此省级行政区尚未划入任一已开馆使领馆的辖区。');
    if (name === '辽宁省' && o && o.id === 'shenyang') {
      extra = '辽宁省（不含大连市）由大韩民国驻沈阳总领事馆管辖；大连市由隶属该馆的驻大连领事办公室单独管辖。<br><br>' + extra;
    }
    document.getElementById('dtHist').innerHTML =
      (o ? '<b>' + esc(o.name) + '</b>：' + esc(o.address) + '<br><br>' : '') + extra +
      (o ? '<br><a class="dt-link" href="javascript:void(0)" id="dtGoto">查看该馆完整详情 ›</a>' : '');
    var go = document.getElementById('dtGoto');
    if (go) go.addEventListener('click', function () { selectOffice(oid, true); });
    document.getElementById('dtFooter').textContent = '来源：大韩民国驻华大使馆《签证申请及签发程序》/ 中国外交部';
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
  function hitAny(box, boxes, ui) {
    for (var k = 0; k < ui.length; k++) {
      var o = ui[k];
      if (box.l < o.right && box.r > o.left && box.t < o.bottom && box.b > o.top) return true;
    }
    for (var j = 0; j < boxes.length; j++) {
      var q = boxes[j];
      if (box.l < q.r && box.r > q.l && box.t < q.b && box.b > q.t) return true;
    }
    return false;
  }
  function paintLabels() {
    var el = document.getElementById('labels');
    if (!el || !META || !FILLS) return;
    var ck = document.getElementById('ckLabel');
    if (ck && !ck.checked) { el.innerHTML = ''; return; }
    var W = el.clientWidth || window.innerWidth, H = el.clientHeight || window.innerHeight;
    var bd = app.map.getBounds(), ui = uiBoxes(), boxes = [], html = '';
    var vis = visibleOffices(year);

    // 1) 机构标注（最高优先级）
    vis.sort(function (a, b) { return b.rank - a.rank; });
    vis.forEach(function (o) {
      if (o.coord[0] < bd.getWest() || o.coord[0] > bd.getEast() ||
          o.coord[1] < bd.getSouth() || o.coord[1] > bd.getNorth()) return;
      var pt = app.map.project(o.coord);
      var txt = o.city + typeShort(o);
      var w = txt.length * 12 + 26, h = 22;
      var OFF = [[0, -22], [0, 22], [0, -44], [36, -22], [-36, -22]];
      var placed = null;
      for (var s = 0; s < OFF.length && !placed; s++) {
        var cx = pt.x + OFF[s][0], cy = pt.y + OFF[s][1];
        var box = { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2 };
        if (box.l < 6 || box.r > W - 6 || box.t < 6 || box.b > H - 6) continue;
        if (!hitAny(box, boxes, ui)) placed = { x: cx, y: cy, box: box };
      }
      if (!placed) return;
      boxes.push(placed.box);
      html += '<div class="olabel' + (selOffice === o.id ? ' is-sel' : '') +
        '" style="left:' + placed.x.toFixed(1) + 'px;top:' + placed.y.toFixed(1) + 'px;--c:' + o.color + '">' +
        esc(o.city) + '<em>' + esc(o.type) + '</em></div>';
    });

    // 2) 省名标注（避开机构与 UI）
    var big = app.map.getZoom() >= 5.2;
    var cands = FILLS.filter(function (f) { return f.properties.c; }).map(function (f) {
      var p = f.properties;
      return { t: p.s, c: p.c, sel: selProv === p.name, w: p.s.length * 12 };
    });
    cands.sort(function (a, b) { return (b.sel ? 1e6 : 0) + b.w - ((a.sel ? 1e6 : 0) + a.w); });
    cands.forEach(function (it) {
      if (it.c[0] < bd.getWest() || it.c[0] > bd.getEast() ||
          it.c[1] < bd.getSouth() || it.c[1] > bd.getNorth()) return;
      var pt = app.map.project(it.c);
      if (pt.x < 30 || pt.x > W - 30 || pt.y < 24 || pt.y > H - 24) return;
      mctx.font = (it.sel ? '800 ' : '600 ') + '12px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      var w = mctx.measureText(it.t).width + 14, h = 18;
      var OFF = [[0, 0], [0, -22], [0, 22]];
      for (var s = 0; s < OFF.length; s++) {
        var cx = pt.x + OFF[s][0], cy = pt.y + OFF[s][1];
        var box = { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2 };
        if (box.l < 6 || box.r > W - 6 || box.t < 6 || box.b > H - 6) continue;
        if (!hitAny(box, boxes, ui)) {
          boxes.push(box);
          html += '<div class="glabel' + (it.sel ? ' is-sel' : '') +
            '" style="left:' + cx.toFixed(1) + 'px;top:' + cy.toFixed(1) + 'px">' + esc(it.t) + '</div>';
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
    if (ckD) ckD.addEventListener('change', function () { app.setVisible('ue-fill', this.checked); });
    var ckG = document.getElementById('ckGraticule');
    if (ckG) ckG.addEventListener('change', function () { app.setVisible('grat', this.checked); });
    var bms = document.querySelectorAll('input[name="basemap"]');
    for (var j = 0; j < bms.length; j++) bms[j].addEventListener('change', function () { bm = this.value; applyFillOpacity(bm); });
  }

  /* ── 事件 ───────────────────────────────────────────────── */
  function bind() {
    var map = app.map;
    map.on('mousemove', 'ue-fill', function (e) {
      var f = e.features && e.features[0];
      if (!f || !f.properties) return;
      var p = f.properties, oid = p['o' + year], o = officeById(oid);
      map.getCanvas().style.cursor = o ? 'pointer' : '';
      app.tooltip('<b>' + esc(p.s || p.name) + '</b><br>' +
        (o ? '领区：' + esc(o.name.replace('（已闭馆）', '')) + '<br><span style="color:#9fb4cd">点按看辖区详情</span>' : '当年无对应领区'),
        e.point.x, e.point.y);
    });
    map.on('mouseleave', 'ue-fill', function () { map.getCanvas().style.cursor = ''; app.tooltip(null); });
    map.on('click', 'ue-fill', function (e) {
      var f = e.features && e.features[0];
      if (f && f.properties && f.properties.name && f.properties.name !== '九段线') selectProvince(f.properties.name, false);
    });
    ['of-ring', 'of-core'].forEach(function (id) {
      map.on('mousemove', id, function (e) {
        var f = e.features && e.features[0];
        if (!f) return;
        var o = officeById(f.properties.oid);
        map.getCanvas().style.cursor = 'pointer';
        app.tooltip('<b>' + esc(o.name.replace('（已闭馆）', '')) + '</b><br>' + esc(o.city) + ' · ' + esc(o.openText) +
          '<br><span style="color:#9fb4cd">点按看馆址与领区</span>', e.point.x, e.point.y);
      });
      map.on('mouseleave', id, function () { map.getCanvas().style.cursor = ''; app.tooltip(null); });
      map.on('click', id, function (e) {
        var f = e.features && e.features[0];
        if (f) selectOffice(f.properties.oid, false);
      });
    });

    document.getElementById('tlSlider').addEventListener('input', function () { stopPlay(); setYear(Number(this.value)); });
    document.getElementById('tlPlay').addEventListener('click', togglePlay);
    Array.prototype.forEach.call(document.querySelectorAll('.tl-scale button'), function (b) {
      b.addEventListener('click', function () { stopPlay(); setYear(Number(this.getAttribute('data-y'))); });
    });
    document.getElementById('search').addEventListener('input', renderDirectory);
    document.getElementById('ckLabel').addEventListener('change', requestLabels);
    bindSettings();
    applyFillOpacity(bm);
    ['move', 'zoom', 'resize', 'moveend', 'zoomend', 'idle'].forEach(function (ev) { map.on(ev, requestLabels); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') clearSel(); });
  }
})();
