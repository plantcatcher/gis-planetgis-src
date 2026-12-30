/* 我国的博物院分布图 · 互动逻辑（基于 _shared/thematic 共享运行时）
 * 省级面预置 n2022..n2025 与 r2022..r2025 字段：切档只 setPaintProperty，不 setData；
 * 代表馆点位按 openYear <= year 过滤，底图与分省数据全部来自国家文物局年报系统。
 */
(function () {
  'use strict';
  var CFG = window.CM_CONFIG;
  var esc = Thematic.esc;
  var META = null, FILLS = null, MU = null;
  var yi = 3, selM = null, selP = null, bm = 'img';
  var timer = 0;
  var FILL_OP = CFG.FILL_OP;
  var TIER_LABEL = { 1: '央属 / 国家级', 2: '省级龙头', 3: '地方代表', 4: '港澳台代表馆' };

  function yearOf(i) { return META ? META.years[i] : 2025; }
  function museumById(id) {
    if (!META) return null;
    for (var i = 0; i < META.museums.length; i++) if (META.museums[i].id === id) return META.museums[i];
    return null;
  }
  function provinceStat(name, y) {
    return (META && META.provinces[name]) ? META.provinces[name][String(y)] : null;
  }
  function shortProv(name) {
    if (!FILLS) return name;
    for (var i = 0; i < FILLS.length; i++) if (FILLS[i].properties.name === name) return FILLS[i].properties.s || name;
    return name;
  }
  function museumsOfProv(name) {
    if (!META) return [];
    return META.museums.filter(function (m) { return m.prov === name; })
      .sort(function (a, b) { return a.tier - b.tier || (b.isYuan - a.isYuan) || (a.openYear - b.openYear); });
  }
  function coreName(name) {
    return name.replace(/(中国大运河博物馆|海外交通史博物馆|中国陶瓷博物馆|中国三峡博物馆|中国大运河|博物院|博物馆)$/, '') || name;
  }
  function labelText(m) {
    var core = coreName(m.name).replace(/^(中华人民共和国|中国人民|中国|广西壮族自治区|新疆维吾尔自治区|内蒙古自治区)/, '');
    if (core.length > 4) core = core.slice(0, 4) + '…';
    return m.city + '·' + (m.isYuan ? '◆' : '') + core;
  }

  /* ── 着色表达式 ─────────────────────────────────────────── */
  function fillExpr(y) {
    var a = ['step', ['get', 'n' + y], CFG.NO_DATA];
    var bins = META.bins;
    for (var i = 0; i < bins.length; i++) {
      a.push(bins[i][0], bins[i][2]);
    }
    return a;
  }
  function pointFilter(y) {
    return ['<=', ['get', 'openYear'], y];
  }
  function applyFillOpacity(m) {
    if (app.map.getLayer('ue-fill')) {
      app.map.setPaintProperty('ue-fill', 'fill-opacity', FILL_OP[m] == null ? 0.6 : FILL_OP[m]);
    }
  }

  var app = Thematic.create({
    slug: 'cn-museums',
    view: CFG.view, bounds: CFG.bounds, extent: CFG.extent,
    boundsMobile: CFG.boundsMobile,
    graticuleStep: CFG.graticuleStep,
    defaultBasemap: CFG.defaultBasemap,
    imgPaint: CFG.imgPaint,
    basemaps: CFG.basemaps,
    province: false,
    sources: {
      provinces: { data: 'data/provinces.geojson' },
      museums: { data: 'data/museums.geojson' }
    },
    layers: [
      { id: 'ue-fill', type: 'fill', source: 'provinces',
        filter: ['!=', ['get', 'name'], '九段线'],
        paint: { 'fill-color': CFG.NO_DATA, 'fill-opacity': 0.58 } },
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
      { id: 'mu-glow', type: 'circle', source: 'museums',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, 10, 5, 16, 9, 24],
          'circle-color': ['get', 'color'], 'circle-opacity': 0.2, 'circle-blur': 0.75
        } },
      { id: 'mu-ring', type: 'circle', source: 'museums',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'],
            2, ['match', ['get', 'rank'], 1, 10, 2, 7.5, 5.5],
            5, ['match', ['get', 'rank'], 1, 14, 2, 10.5, 8],
            9, ['match', ['get', 'rank'], 1, 20, 2, 15, 11]],
          'circle-color': 'rgba(0,0,0,0)',
          'circle-stroke-color': ['get', 'color'],
          'circle-stroke-width': ['case', ['==', ['get', 'isYuan'], 1], 3, 2.1],
          'circle-stroke-opacity': 0.95
        } },
      { id: 'mu-core', type: 'circle', source: 'museums',
        paint: {
          'circle-radius': ['match', ['get', 'rank'], 1, 4.5, 2, 3.4, 2.6],
          'circle-color': ['get', 'color'],
          'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.1
        } }
    ],
    onReady: boot,
    onOverview: function () { clearSel(); app.fitBounds(CFG.bounds, { animate: true }); },
    onClose: clearSel
  });

  function loadJSON(u) { return fetch(u).then(function (r) { return r.json(); }); }

  /* ── 启动 ───────────────────────────────────────────────── */
  function boot() {
    var bs = (window.innerWidth <= 900 && CFG.boundsMobile) ? CFG.boundsMobile : CFG.bounds;
    app.fitBounds(bs, { animate: false });
    Promise.all([loadJSON('data/meta.json'), loadJSON('data/provinces.geojson')])
      .then(function (res) {
        META = res[0];
        FILLS = res[1].features.filter(function (f) { return f.properties && f.properties.name && f.properties.name !== '九段线'; });
        var hash = parseHash();
        var hi = isNaN(hash.y) ? -1 : META.years.indexOf(hash.y);
        yi = hi >= 0 ? hi : META.years.length - 1;
        document.getElementById('tlSlider').min = 0;
        document.getElementById('tlSlider').max = META.years.length - 1;
        setIndex(yi, true);
        if (hash.m && museumById(hash.m)) selectMuseum(hash.m, false);
        else if (hash.p) selectProvince(hash.p, false);
        window.__ueReady = true;
      }).catch(function (e) { console.warn(e); });
    bind();
  }

  function parseHash() {
    var out = {}, h = (location.hash || '').replace(/^#/, '');
    h.split('&').forEach(function (kv) {
      var p = kv.split('=');
      if (p.length === 2) out[p[0]] = decodeURIComponent(p[1]);
    });
    return { y: parseInt(out.y, 10), m: out.m, p: out.p };
  }
  function writeHash() {
    var parts = ['y=' + yearOf(yi)];
    if (selM) parts.push('m=' + selM);
    else if (selP) parts.push('p=' + encodeURIComponent(selP));
    try { history.replaceState(null, '', '#' + parts.join('&')); } catch (_) {}
  }

  /* ── 年份档位切换 ───────────────────────────────────────── */
  function setIndex(i, skipHash) {
    if (!META) return;
    yi = Math.max(0, Math.min(META.years.length - 1, Number(i)));
    var y = yearOf(yi), map = app.map;
    if (map.getLayer('ue-fill')) {
      map.setPaintProperty('ue-fill', 'fill-color', fillExpr(y));
      ['mu-glow', 'mu-ring', 'mu-core'].forEach(function (id) { map.setFilter(id, pointFilter(y)); });
    }
    document.getElementById('tlYear').textContent = y;
    document.getElementById('tlSlider').value = yi;
    document.getElementById('tlEvent').textContent = META.events[String(y)] || '';
    document.getElementById('fYear').textContent = y;
    document.getElementById('fTotal').textContent = META.national[String(y)];
    var vis = META.museums.filter(function (m) { return m.openYear <= y; }).length;
    document.getElementById('fMuseums').textContent = vis;
    var scales = document.querySelectorAll('.tl-scale button');
    for (var k = 0; k < scales.length; k++) {
      scales[k].classList.toggle('active', Number(scales[k].getAttribute('data-y')) === y);
    }
    renderLegend();
    renderDirectory();
    if (selM) {
      var m = museumById(selM);
      if (!m || m.openYear > y) clearSel(); else showMuseum(selM);
    } else if (selP) {
      showProvince(selP);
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
    if (yi >= META.years.length - 1) setIndex(0);
    var btn = document.getElementById('tlPlay');
    btn.classList.add('playing');
    btn.textContent = '❚❚';
    timer = setInterval(function () {
      if (yi >= META.years.length - 1) { stopPlay(); return; }
      setIndex(yi + 1);
    }, 1100);
  }

  /* ── 左侧目录与搜索 ─────────────────────────────────────── */
  function renderDirectory() {
    var el = document.getElementById('officeList');
    if (!el || !META) return;
    var y = yearOf(yi);
    var q = (document.getElementById('search').value || '').trim().toLowerCase();
    var list = META.museums.filter(function (m) {
      if (m.openYear > y) return false;
      if (!q) return true;
      return (m.name + m.en + m.city + m.prov + m.type + m.intro).toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return a.tier - b.tier || a.prov.localeCompare(b.prov, 'zh-CN'); });
    document.getElementById('dirCount').textContent = '(' + list.length + ')';
    if (!list.length) {
      el.innerHTML = '<div class="empty-hit">当前年份没有匹配的博物院</div>';
    } else {
      el.innerHTML = list.map(function (m) {
        var act = selM === m.id ? ' active' : '';
        var yuan = m.isYuan ? ' is-yuan' : '';
        return '<button type="button" class="of-item' + act + yuan + '" data-id="' + m.id + '" style="--c:' +
          (m.tier === 1 || m.tier === 4 ? '#f4c76b' : '#38bdf8') + '">' +
          '<i></i><span><b>' + (m.isYuan ? '◆ ' : '') + esc(m.name) + '</b><small>' +
          esc(m.city) + ' · ' + esc(shortProv(m.prov)) + ' · ' + esc(m.type) + '</small></span>' +
          '<span class="of-yr">' + m.openYear + '</span></button>';
      }).join('');
      Array.prototype.forEach.call(el.querySelectorAll('.of-item'), function (b) {
        b.addEventListener('click', function () { selectMuseum(b.getAttribute('data-id'), true); });
      });
    }
    var ph = document.getElementById('provHits');
    if (!q || !FILLS) { ph.hidden = true; ph.innerHTML = ''; return; }
    var hits = FILLS.filter(function (f) {
      var p = f.properties;
      return (p.name + ' ' + (p.s || '')).toLowerCase().indexOf(q) >= 0;
    }).slice(0, 12);
    if (!hits.length) { ph.hidden = true; ph.innerHTML = ''; return; }
    ph.hidden = false;
    ph.innerHTML = '<button type="button" data-p="__all__">列出全部 31 省 ›</button>' + hits.map(function (f) {
      var n = f.properties['n' + yearOf(yi)];
      return '<button type="button" data-p="' + esc(f.properties.name) + '">' +
        esc(f.properties.s || f.properties.name) + (n ? ' ' + n : '') + '</button>';
    }).join('');
    Array.prototype.forEach.call(ph.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-p');
        if (p === '__all__') { showProvRanking(); return; }
        selectProvince(p, true);
      });
    });
  }

  /* ── 省级排名速览（搜索兜底） ────────────────────────────── */
  function showProvRanking() {
    var y = yearOf(yi);
    var rows = Object.keys(META.provinces).map(function (p) {
      return { p: p, n: META.provinces[p][String(y)].n, r: META.provinces[p][String(y)].rank };
    }).sort(function (a, b) { return a.r - b.r; });
    var el = document.getElementById('detail');
    el.hidden = false;
    app.setDetailOpen(true);
    document.getElementById('dtRole').textContent = '全国 31 省备案博物馆排名 · ' + y;
    document.getElementById('dtName').textContent = '分省数量排行';
    document.getElementById('dtSub').textContent = '国家文物局年报系统 · 不含港澳台与新疆生产建设兵团';
    document.getElementById('dtLb1').textContent = '全国备案';
    document.getElementById('dtV1').textContent = META.national[String(y)];
    document.getElementById('dtU1').textContent = '家';
    document.getElementById('dtLb2').textContent = '31 省合计';
    document.getElementById('dtV2').textContent = META.provTotal[String(y)];
    document.getElementById('dtU2').textContent = '家';
    document.getElementById('dtLb3').textContent = '新疆兵团';
    document.getElementById('dtV3').textContent = META.corps[String(y)];
    document.getElementById('dtU3').textContent = '家';
    document.getElementById('dtDescLb').textContent = '前十省份';
    document.getElementById('dtDesc').innerHTML = rows.slice(0, 10).map(function (it, k) {
      return (k + 1) + '. ' + esc(shortProv(it.p)) + ' ' + it.n + ' 家';
    }).join('　·　');
    document.getElementById('dtHistLb').textContent = '后五位';
    document.getElementById('dtHist').innerHTML = rows.slice(-5).reverse().map(function (it) {
      return esc(shortProv(it.p)) + ' ' + it.n + ' 家';
    }).join('　·　') + '<br><br>点击地图上任意省份看完整逐年变化。';
    document.getElementById('dtFooter').textContent = '来源：国家文物局全国博物馆年度报告信息系统 · 核验 2026-12-30';
  }

  /* ── 图例 ───────────────────────────────────────────────── */
  function renderLegend() {
    var el = document.getElementById('legend');
    if (!el || !META) return;
    var rows = META.bins.map(function (b) {
      return '<span class="lg-row"><i style="background:' + b[2] + '"></i>' + esc(b[3]) + '</span>';
    }).join('');
    el.innerHTML = '<div class="lg-cap">当年备案博物馆数量 · ' + yearOf(yi) + ' 年</div>' + rows +
      '<span class="lg-row lg-na"><i style="background:' + CFG.NO_DATA + '"></i>无同口径数据（港澳台）</span>' +
      '<div class="lg-note">颜色表示省级行政区的<b>备案博物馆数量</b>。<b>圆环</b>标出代表馆：金色为央属或港澳台馆，青色为省级龙头与地方代表馆；名称正式含「博物院」的馆在标签与目录中以 <b>◆</b> 标出。</div>';
  }

  /* ── 选中与详情卡 ───────────────────────────────────────── */
  function setProvFilter(name) {
    var f = ['==', ['get', 'name'], name || '__none__'];
    ['ue-sel-fill', 'ue-sel-line'].forEach(function (id) {
      if (app.map.getLayer(id)) app.map.setFilter(id, f);
    });
  }
  function clearSel() {
    selM = null; selP = null;
    setProvFilter(null);
    document.getElementById('detail').hidden = true;
    app.setDetailOpen(false);
    renderDirectory();
    requestLabels();
    writeHash();
  }
  function selectMuseum(id, fly) {
    var m = museumById(id), y = yearOf(yi);
    if (!m || m.openYear > y) return;
    selM = id; selP = null;
    setProvFilter(null);
    app.tooltip(null);
    showMuseum(id);
    if (fly) app.map.flyTo({ center: m.coord, zoom: Math.max(app.map.getZoom(), 6.2), duration: 850, essential: true });
    renderDirectory();
    requestLabels();
    writeHash();
  }
  function selectProvince(name, fly) {
    if (!META || !META.provinces[name]) return;
    selP = name; selM = null;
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

  function showMuseum(id) {
    var m = museumById(id), y = yearOf(yi);
    var el = document.getElementById('detail');
    el.hidden = false;
    app.setDetailOpen(true);
    var st = provinceStat(m.prov, y);
    var tag = m.isYuan ? '<span class="dt-tag">◆ 博物院</span>' : (m.tier === 1 ? '<span class="dt-tag">央属</span>' : '');
    document.getElementById('dtRole').textContent = 'MUSEUM OF CHINA · ' + y;
    document.getElementById('dtName').innerHTML = esc(m.name) + tag;
    document.getElementById('dtSub').textContent = m.en + ' · ' + m.city + ' · ' + esc(shortProv(m.prov));
    document.getElementById('dtLb1').textContent = '机构类型';
    document.getElementById('dtV1').textContent = m.type;
    document.getElementById('dtU1').textContent = '';
    document.getElementById('dtLb2').textContent = '建馆 / 开放';
    document.getElementById('dtV2').textContent = m.openYear;
    document.getElementById('dtU2').textContent = '年';
    document.getElementById('dtLb3').textContent = '代表层级';
    document.getElementById('dtV3').textContent = TIER_LABEL[m.tier];
    document.getElementById('dtU3').textContent = '';
    document.getElementById('dtDescLb').textContent = '馆史与定位';
    document.getElementById('dtDesc').innerHTML = esc(m.intro) +
      (st ? '<br><br><a class="dt-link" href="javascript:void(0)" id="dtGoto">' + esc(shortProv(m.prov)) + '当年备案 ' + st.n + ' 家 · 排名第 ' + st.rank + ' ›</a>' :
        '<br><br><a class="dt-link" href="javascript:void(0)" id="dtGoto">查看 ' + esc(shortProv(m.prov)) + ' 说明 ›</a>');
    document.getElementById('dtHistLb').textContent = '代表藏品与特色';
    document.getElementById('dtHist').innerHTML = esc(m.highlight);
    document.getElementById('dtFooter').textContent = '来源：馆方公开资料 / 国家文物局 · 坐标为馆址近似定位（WGS84）';
    var go = document.getElementById('dtGoto');
    if (go) go.addEventListener('click', function () { selectProvince(m.prov, true); });
  }

  function showProvince(name) {
    var y = yearOf(yi), st = provinceStat(name, y);
    var el = document.getElementById('detail');
    el.hidden = false;
    app.setDetailOpen(true);
    if (!st) {
      document.getElementById('dtRole').textContent = '中国省级行政区 · ' + y;
      document.getElementById('dtName').textContent = name;
      document.getElementById('dtSub').textContent = '不在国家文物局备案博物馆分省统计范围内';
      document.getElementById('dtLb1').textContent = '统计口径';
      document.getElementById('dtV1').textContent = '未纳入';
      document.getElementById('dtU1').textContent = '';
      document.getElementById('dtLb2').textContent = '代表馆点位';
      document.getElementById('dtV2').textContent = museumsOfProv(name).length;
      document.getElementById('dtU2').textContent = '座';
      document.getElementById('dtLb3').textContent = '年份';
      document.getElementById('dtV3').textContent = y;
      document.getElementById('dtU3').textContent = '';
      document.getElementById('dtDescLb').textContent = '口径说明';
      document.getElementById('dtDesc').innerHTML = name === '台湾省'
        ? '国家文物局「全国博物馆年度报告信息系统」的分省备案统计覆盖内地 31 省与新疆生产建设兵团，不包括中国台湾地区。图上保留省级边界与台北故宫博物院代表馆点位。'
        : '国家文物局「全国博物馆年度报告信息系统」的分省备案统计覆盖内地 31 省与新疆生产建设兵团，不包括中国香港特别行政区与中国澳门特别行政区。图上保留省级边界与代表馆点位。';
      document.getElementById('dtHistLb').textContent = '代表馆';
      var hk = museumsOfProv(name);
      document.getElementById('dtHist').innerHTML = hk.length
        ? hk.map(function (m) {
            return '<a class="dt-link" href="javascript:void(0)" data-m="' + m.id + '">' +
              (m.isYuan ? '◆ ' : '') + esc(m.name) + '</a>';
          }).join('　·　')
        : '暂无收录代表馆。';
      bindMuseumLinks();
      document.getElementById('dtFooter').textContent = '来源：国家文物局全国博物馆年度报告信息系统 · 核验 2026-12-30';
      return;
    }
    document.getElementById('dtRole').textContent = '中国省级行政区 · ' + y;
    document.getElementById('dtName').textContent = name;
    document.getElementById('dtSub').textContent = shortProv(name) + ' · 当年备案博物馆数量与全国排位';
    document.getElementById('dtLb1').textContent = '当年备案';
    document.getElementById('dtV1').textContent = st.n;
    document.getElementById('dtU1').textContent = '家';
    document.getElementById('dtLb2').textContent = '全国排名';
    document.getElementById('dtV2').textContent = st.rank;
    document.getElementById('dtU2').textContent = '位';
    document.getElementById('dtLb3').textContent = '占 31 省比重';
    document.getElementById('dtV3').textContent = st.share;
    document.getElementById('dtU3').textContent = '%';
    document.getElementById('dtDescLb').textContent = '2022—2025 逐年变化';
    var lines = META.years.map(function (yr) {
      var d = META.provinces[name][String(yr)];
      var delta = d.delta == null ? '' : (' <span style="color:' + (d.delta >= 0 ? '#e8b765' : '#7dd3fc') + '">' +
        (d.delta >= 0 ? '+' : '') + d.delta + '</span>');
      return '<b>' + yr + '</b>：' + d.n + ' 家（第 ' + d.rank + ' 位）' + delta;
    });
    var extra = name === '新疆维吾尔自治区'
      ? '<br><br>另：新疆生产建设兵团 ' + META.corps[String(y)] + ' 家单列，未计入本省级面；全国合计含兵团。'
      : '';
    if (y === 2022) extra += '<br><br>' + esc(META.note2022);
    document.getElementById('dtDesc').innerHTML = lines.join('<br>') + extra;
    document.getElementById('dtHistLb').textContent = '本省代表博物院 / 博物馆';
    var ms = museumsOfProv(name).filter(function (m) { return m.openYear <= y; });
    document.getElementById('dtHist').innerHTML = ms.length
      ? ms.map(function (m) {
          return '<a class="dt-link" href="javascript:void(0)" data-m="' + m.id + '">' +
            (m.isYuan ? '◆ ' : '') + esc(m.name) + '</a>';
        }).join('　·　')
      : '本图暂未收录该省代表馆。';
    bindMuseumLinks();
    document.getElementById('dtFooter').textContent = '来源：国家文物局全国博物馆年度报告信息系统 · 核验 2026-12-30';
  }
  function bindMuseumLinks() {
    Array.prototype.forEach.call(document.querySelectorAll('#dtHist a[data-m]'), function (a) {
      a.addEventListener('click', function () { selectMuseum(a.getAttribute('data-m'), true); });
    });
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
    var y = yearOf(yi), z = app.map.getZoom();

    // 1) 代表馆标注：全国视角只显示央属与「博物院」，移动端窄屏仅显示选中馆，放大后展开全部
    var narrow = W < 640;
    var vis = META.museums.filter(function (m) {
      if (m.openYear > y) return false;
      if (z < 4.2) {
        if (selM === m.id) return true;
        if (narrow) return false;
        return (m.tier === 1 || m.isYuan === 1);
      }
      return true;
    }).sort(function (a, b) {
      return (selM === a.id ? -1 : 0) - (selM === b.id ? -1 : 0) ||
        (b.isYuan - a.isYuan) || (a.tier - b.tier);
    });
    if (z < 4.2) {
      var seenProv = {}, slim = [];
      vis.forEach(function (m) {
        if (selM === m.id) { slim.push(m); return; }
        if (!seenProv[m.prov]) { seenProv[m.prov] = 1; slim.push(m); }
      });
      vis = slim;
    }
    vis.forEach(function (m) {
      if (m.coord[0] < bd.getWest() || m.coord[0] > bd.getEast() ||
          m.coord[1] < bd.getSouth() || m.coord[1] > bd.getNorth()) return;
      var pt = app.map.project(m.coord);
      var txt = labelText(m);
      var w = txt.length * 11.5 + 20, h = 22;
      var OFF = [[0, -24], [0, 24], [0, -48], [42, -24], [-42, -24], [0, 48]];
      var placed = null;
      for (var s = 0; s < OFF.length && !placed; s++) {
        var cx = pt.x + OFF[s][0], cy = pt.y + OFF[s][1];
        var box = { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2 };
        if (box.l < 6 || box.r > W - 6 || box.t < 6 || box.b > H - 6) continue;
        if (!hitAny(box, boxes, ui)) placed = { x: cx, y: cy, box: box };
      }
      if (!placed) return;
      boxes.push(placed.box);
      html += '<div class="olabel' + (m.isYuan ? ' is-yuan' : '') + (selM === m.id ? ' is-sel' : '') +
        '" style="left:' + placed.x.toFixed(1) + 'px;top:' + placed.y.toFixed(1) + 'px;--c:' +
        (m.tier === 1 || m.tier === 4 ? '#f4c76b' : '#38bdf8') + '">' + esc(txt) + '</div>';
    });

    // 2) 省名 + 当年备案数（避开代表馆与 UI）
    var cands = FILLS.filter(function (f) { return f.properties.c; }).map(function (f) {
      var p = f.properties;
      return { t: p.s, c: p.c, n: p['n' + y], sel: selP === p.name, w: (p.s || '').length * 12 };
    });
    cands.sort(function (a, b) { return (b.sel ? 1e6 : 0) + b.w - ((a.sel ? 1e6 : 0) + a.w); });
    cands.forEach(function (it) {
      if (it.c[0] < bd.getWest() || it.c[0] > bd.getEast() ||
          it.c[1] < bd.getSouth() || it.c[1] > bd.getNorth()) return;
      var pt = app.map.project(it.c);
      if (pt.x < 30 || pt.x > W - 30 || pt.y < 24 || pt.y > H - 24) return;
      mctx.font = (it.sel ? '800 ' : '600 ') + '12px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      var w = mctx.measureText(it.t).width + (it.n ? 26 : 14), h = 18;
      var OFF = [[0, 0], [0, -22], [0, 22]];
      for (var s = 0; s < OFF.length; s++) {
        var cx = pt.x + OFF[s][0], cy = pt.y + OFF[s][1];
        var box = { l: cx - w / 2, r: cx + w / 2, t: cy - h / 2, b: cy + h / 2 };
        if (box.l < 6 || box.r > W - 6 || box.t < 6 || box.b > H - 6) continue;
        if (!hitAny(box, boxes, ui)) {
          boxes.push(box);
          html += '<div class="glabel' + (it.sel ? ' is-sel' : '') +
            '" style="left:' + cx.toFixed(1) + 'px;top:' + cy.toFixed(1) + 'px">' + esc(it.t) +
            (it.n ? '<small>' + it.n + '</small>' : '') + '</div>';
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
      var p = f.properties, st = provinceStat(p.name, yearOf(yi));
      map.getCanvas().style.cursor = 'pointer';
      app.tooltip('<b>' + esc(p.s || p.name) + '</b><br>' +
        (st ? '备案博物馆：' + st.n + ' 家（第 ' + st.rank + ' 位）<br><span style="color:#9fb4cd">点按看逐年变化与代表馆</span>' :
          '不在国家文物局备案分省统计内<br><span style="color:#9fb4cd">点按看口径说明</span>'),
        e.point.x, e.point.y);
    });
    map.on('mouseleave', 'ue-fill', function () { map.getCanvas().style.cursor = ''; app.tooltip(null); });
    map.on('click', 'ue-fill', function (e) {
      var f = e.features && e.features[0];
      if (f && f.properties && f.properties.name && f.properties.name !== '九段线') selectProvince(f.properties.name, false);
    });
    ['mu-ring', 'mu-core'].forEach(function (id) {
      map.on('mousemove', id, function (e) {
        var f = e.features && e.features[0];
        if (!f) return;
        var m = museumById(f.properties.id);
        if (!m) return;
        map.getCanvas().style.cursor = 'pointer';
        app.tooltip('<b>' + (m.isYuan ? '◆ ' : '') + esc(m.name) + '</b><br>' +
          esc(m.city) + ' · ' + esc(m.type) + ' · ' + m.openYear + ' 年<br>' +
          '<span style="color:#9fb4cd">点按看馆史与代表藏品</span>', e.point.x, e.point.y);
      });
      map.on('mouseleave', id, function () { map.getCanvas().style.cursor = ''; app.tooltip(null); });
      map.on('click', id, function (e) {
        var f = e.features && e.features[0];
        if (f) selectMuseum(f.properties.id, false);
      });
    });

    document.getElementById('tlSlider').addEventListener('input', function () { stopPlay(); setIndex(Number(this.value)); });
    document.getElementById('tlPlay').addEventListener('click', togglePlay);
    Array.prototype.forEach.call(document.querySelectorAll('.tl-scale button'), function (b) {
      b.addEventListener('click', function () { stopPlay(); setIndex(META.years.indexOf(Number(b.getAttribute('data-y')))); });
    });
    document.getElementById('search').addEventListener('input', renderDirectory);
    document.getElementById('ckLabel').addEventListener('change', requestLabels);
    bindSettings();
    applyFillOpacity(bm);
    ['move', 'zoom', 'resize', 'moveend', 'zoomend', 'idle'].forEach(function (ev) { map.on(ev, requestLabels); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') clearSel(); });
  }
})();
