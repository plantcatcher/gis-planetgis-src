/* 世界国花版图 · 互动逻辑
   数据：scripts/build_world_national_flowers.py
       中英维基《国花》条目交叉核对；110m 国界底图（台湾已并入中国）。 */
(function () {
  'use strict';

  var qs = new URLSearchParams(location.search);
  var LANG = qs.get('lang') || 'zh';
  var EN = LANG === 'en' || LANG === 'ja' || LANG === 'ko';
  var isMobile = window.innerWidth <= 900;

  var T = {
    zh: {
      about: '作品介绍', overview: '全球总览', collapse: '收起', expand: '展开',
      title: '世界国花版图', lead: '130 个国家，95 种花。玫瑰被 8 国共享，更多花只属于一个国家。点色块看花名，点花名找同花国家。',
      country: '有国花国家', kinds: '归并花种', shared: '多国共享',
      searchPh: '输入国家、花名或拉丁学名', quickPh: '搜索国家 / 花名',
      byFlower: '按花种', byStatus: '按口径', byCont: '按大洲', all: '全部',
      official: '正式确立', traditional: '传统通行', disputed: '来源分歧', none: '无正式国花',
      notListed: '未收录', noFlower: '无正式国花', sameFlower: '同花国家',
      catalog: '国家目录', byContinent: '按大洲', groupFlower: '按花种', allCont: '全部大洲',
      basemap: '底图（三选一）', dark: '深色', satellite: '卫星影像', vector: '矢量路网',
      layers: '叠加图层', fill: '国花填色', points: '小国代表点', labels: '国家标注', grid: '经纬网',
      source: '数据口径', statusTip: '口径', year: '确立', cont: '大洲',
      noSame: '这一花种目前只出现在该国，或该国尚未确定国花。',
      hitHint: '点选一个国家或花种', noResult: '没有匹配结果',
      flowerMode: '按花种', statusMode: '按口径', contMode: '按大洲',
    },
    en: {
      about: 'About', overview: 'World view', collapse: 'Collapse', expand: 'Expand',
      title: 'National Flowers of the World', lead: '130 countries, 95 flower kinds. Roses are shared by 8 countries; most flowers belong to just one. Click a country for its flower, or a flower to find its countries.',
      country: 'Countries', kinds: 'Flower kinds', shared: 'Shared kinds',
      searchPh: 'Search country, flower or Latin name', quickPh: 'Search country / flower',
      byFlower: 'By flower', byStatus: 'By status', byCont: 'By continent', all: 'All',
      official: 'Officially adopted', traditional: 'Traditional', disputed: 'Sources differ', none: 'No official flower',
      notListed: 'Not listed', noFlower: 'No official flower', sameFlower: 'Countries with the same flower',
      catalog: 'Country index', byContinent: 'By continent', groupFlower: 'By flower', allCont: 'All continents',
      basemap: 'Basemap', dark: 'Dark', satellite: 'Satellite', vector: 'Vector',
      layers: 'Layers', fill: 'Flower fill', points: 'Small-state dots', labels: 'Labels', grid: 'Graticule',
      source: 'Data notes', statusTip: 'Status', year: 'Since', cont: 'Continent',
      noSame: 'No other country shares this flower, or this country has no official flower.',
      hitHint: 'Select a country or flower', noResult: 'No matches',
      flowerMode: 'By flower', statusMode: 'By status', contMode: 'By continent',
    }
  };
  function t(k) { return (EN ? T.en : T.zh)[k] || T.zh[k] || k; }
  function txt(z, en) { return EN ? (en || z) : z; }

  var CONT_EN = { '亚洲': 'Asia', '欧洲': 'Europe', '非洲': 'Africa', '北美洲': 'North America', '南美洲': 'South America', '大洋洲': 'Oceania' };
  var CONT_COLORS = { '亚洲': '#e8798a', '欧洲': '#8fa8f0', '非洲': '#f2b659', '北美洲': '#6ec6b3', '南美洲': '#84cf7c', '大洋洲': '#c58ce8' };
  var STATUS_COLORS = { official: '#5fbf94', traditional: '#6fa8e8', disputed: '#e8b85f', none: '#9c7ec8' };
  var BLANK = '#141d2c';
  var ESRI_IMG = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
  var AMAP_VEC = ['01', '02', '03', '04'].map(function (s) {
    return 'https://wprd' + s + '.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=7';
  });
  var MAJOR = ('CHN USA RUS CAN BRA AUS IND IDN ARG ZAF GBR FRA DEU ESP ITA JPN KOR MEX EGY NGA KEN ' +
    'SAU IRN TUR KAZ DZA COD ETH MNG PER COL VEN CHL BOL MYS THA VNM PHL PAK BGD NPL PRK UKR POL SWE NOR FIN ROU ZWE').split(' ');

  var S = {
    colorMode: 'flower', status: 'all', cont: 'all', groupMode: 'cont',
    hlKey: null, selected: null, basemap: 'none',
    showFill: true, showPoint: true, showLabel: true, showGrid: true
  };
  var DATA = null, META = null, byName = {}, byKey = {}, map = null, labelsEl = null;
  var labelRaf = 0;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function $(id) { return document.getElementById(id); }

  function graticule() {
    var feats = [];
    var x, y, c;
    for (x = -180; x <= 180; x += 30) {
      c = []; for (y = -80; y <= 80; y += 4) c.push([x, y]);
      feats.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: c } });
    }
    for (y = -60; y <= 60; y += 30) {
      c = []; for (x = -180; x <= 180; x += 4) c.push([x, y]);
      feats.push({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: c } });
    }
    return { type: 'FeatureCollection', features: feats };
  }

  function fillColorExpr() {
    if (S.colorMode === 'status') {
      return ['match', ['get', 'status'],
        'official', STATUS_COLORS.official,
        'traditional', STATUS_COLORS.traditional,
        'disputed', STATUS_COLORS.disputed,
        'none', STATUS_COLORS.none, BLANK];
    }
    if (S.colorMode === 'cont') {
      var a = ['match', ['get', 'cont']];
      Object.keys(CONT_COLORS).forEach(function (k) { a.push(k, CONT_COLORS[k]); });
      a.push(BLANK);
      return a;
    }
    return ['case',
      ['==', ['get', 'status'], 'none'], STATUS_COLORS.none,
      ['==', ['get', 'hasFlower'], true], ['coalesce', ['get', 'color'], BLANK],
      BLANK];
  }
  function fillOpacityExpr() {
    if (S.hlKey) return ['case', ['==', ['get', 'key'], S.hlKey], 0.9, 0.16];
    return 0.64;
  }
  function pointColorExpr() {
    if (S.colorMode === 'status') return ['match', ['get', 'status'],
      'official', STATUS_COLORS.official, 'traditional', STATUS_COLORS.traditional,
      'disputed', STATUS_COLORS.disputed, 'none', STATUS_COLORS.none, '#8fa3bd'];
    if (S.colorMode === 'cont') {
      var a = ['match', ['get', 'cont']];
      Object.keys(CONT_COLORS).forEach(function (k) { a.push(k, CONT_COLORS[k]); });
      a.push('#8fa3bd');
      return a;
    }
    return ['coalesce', ['get', 'color'], '#8fa3bd'];
  }
  function baseFilter() {
    var f = ['all'];
    if (S.status !== 'all') f.push(['==', ['get', 'status'], S.status]);
    if (S.cont !== 'all') f.push(['==', ['get', 'cont'], S.cont]);
    return f.length > 1 ? f : null;
  }
  function applyFilters() {
    var f = baseFilter();
    ['country-fill', 'country-line', 'country-hl-line'].forEach(function (id) {
      if (map.getLayer(id)) map.setFilter(id, f);
    });
    var pf = ['all', ['==', ['get', 'isPoint'], 1]];
    if (f) f.slice(1).forEach(function (x) { pf.push(x); });
    if (map.getLayer('point-circle')) map.setFilter('point-circle', pf);
    if (map.getLayer('point-halo')) map.setFilter('point-halo', pf);
    renderLabels();
    renderPanel();
  }
  function applyPaint() {
    map.setPaintProperty('country-fill', 'fill-color', fillColorExpr());
    map.setPaintProperty('country-fill', 'fill-opacity', fillOpacityExpr());
    map.setPaintProperty('point-circle', 'circle-color', pointColorExpr());
    map.setPaintProperty('point-halo', 'circle-color', pointColorExpr());
    map.setPaintProperty('point-halo', 'circle-opacity', S.hlKey ? 0.38 : 0.16);
    map.setPaintProperty('country-fill', 'fill-opacity', S.showFill ? fillOpacityExpr() : 0);
    renderLabels();
  }

  function initMap() {
    var style = {
      version: 8,
      sources: {
        esri_img: { type: 'raster', tiles: [ESRI_IMG], tileSize: 256, attribution: 'Esri World Imagery' },
        amap_vec: { type: 'raster', tiles: AMAP_VEC, tileSize: 256, attribution: 'AutoNavi' },
        grid: { type: 'geojson', data: graticule() },
        countries: { type: 'geojson', data: 'data/countries.geojson' },
        points: { type: 'geojson', data: 'data/points.geojson' }
      },
      layers: [
        { id: 'bg', type: 'background', paint: { 'background-color': '#080d17' } },
        { id: 'esri-img', type: 'raster', source: 'esri_img', layout: { visibility: 'none' },
          paint: { 'raster-opacity': 0.78, 'raster-brightness-max': 0.55, 'raster-saturation': -0.45 } },
        { id: 'amap-vec', type: 'raster', source: 'amap_vec', layout: { visibility: 'none' },
          paint: { 'raster-opacity': 0.5, 'raster-brightness-max': 0.5, 'raster-saturation': -0.6 } },
        { id: 'grid-line', type: 'line', source: 'grid',
          paint: { 'line-color': '#7991b0', 'line-width': 0.5, 'line-opacity': 0.16 } },
        { id: 'country-fill', type: 'fill', source: 'countries',
          paint: { 'fill-color': fillColorExpr(), 'fill-opacity': fillOpacityExpr() } },
        { id: 'country-line', type: 'line', source: 'countries',
          paint: { 'line-color': '#93a8c4', 'line-width': 0.55, 'line-opacity': 0.42 } },
        { id: 'country-hl-line', type: 'line', source: 'countries',
          filter: ['==', ['get', 'iso3'], '__none__'],
          paint: { 'line-color': '#f7e3ea', 'line-width': 1.3, 'line-opacity': 0.9 } },
        { id: 'point-halo', type: 'circle', source: 'points',
          paint: { 'circle-radius': 9, 'circle-color': pointColorExpr(), 'circle-opacity': 0.16, 'circle-blur': 0.4 } },
        { id: 'point-circle', type: 'circle', source: 'points',
          paint: { 'circle-radius': 4.5, 'circle-color': pointColorExpr(), 'circle-opacity': 0.95,
                   'circle-stroke-width': 1.2, 'circle-stroke-color': '#f2f6fc' } }
      ]
    };
    map = new maplibregl.Map({
      container: 'map', style: style,
      center: isMobile ? [20, 18] : [18, 20],
      zoom: isMobile ? 0.6 : 1.25,
      minZoom: 0.35, maxZoom: 10,
      renderWorldCopies: true, attributionControl: false
    });
    map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'bottom-right');
    map.addControl(new maplibregl.ScaleControl({ maxWidth: 110, unit: 'metric' }), 'bottom-right');
    map.setPadding({ top: isMobile ? 60 : 70, left: isMobile ? 0 : 360, right: isMobile ? 0 : 330, bottom: 60 });
    window.__map = map;

    ['country-fill', 'point-circle'].forEach(function (id) {
      map.on('click', id, function (e) {
        if (!e.features || !e.features.length) return;
        selectCountry(e.features[0].properties.name_zh);
      });
      map.on('mouseenter', id, function () { map.getCanvas().style.cursor = 'pointer'; });
      map.on('mouseleave', id, function () { map.getCanvas().style.cursor = ''; });
    });
    map.on('click', function (e) {
      var hit = map.queryRenderedFeatures(e.point, { layers: ['country-fill', 'point-circle'] });
      if (!hit.length) clearSelection();
    });
    map.on('move', scheduleLabels);
    map.on('resize', scheduleLabels);
    map.on('load', function () {
      applyFilters();
      applyPaint();
      if (!isMobile) renderLabels();
      readHash();
    });
  }

  /* ── 标注 ── */
  function scheduleLabels() {
    if (!S.showLabel || labelRaf) return;
    labelRaf = requestAnimationFrame(function () { labelRaf = 0; renderLabels(); });
  }
  function visible(c) {
    if (S.status !== 'all' && c.status !== S.status) return false;
    if (S.cont !== 'all' && c.cont !== S.cont) return false;
    return true;
  }
  function renderLabels() {
    if (!labelsEl || !map || !map.loaded()) return;
    if (!S.showLabel) { labelsEl.innerHTML = ''; return; }
    var z = map.getZoom();
    var out = [];
    DATA.countries.forEach(function (c) {
      if (!c.center || !visible(c)) return;
      if (z < 2.1 && MAJOR.indexOf(c.iso3) < 0) return;
      if (z < 3.3 && !c.hasFlower && MAJOR.indexOf(c.iso3) < 0) return;
      var p = map.project(c.center);
      if (p.x < -60 || p.y < -30 || p.x > window.innerWidth + 60 || p.y > window.innerHeight + 30) return;
      var showFlower = z >= 3.5 && c.hasFlower && c.status !== 'none';
      var name = txt(c.name_zh, c.name_en);
      var fl = showFlower ? '<span class="tf">' + esc(txt(c.fnameZh, c.fnameEn)) + '</span>' : '';
      out.push('<div class="tlabel' + (S.selected === c.name_zh ? ' sel' : '') + '" style="transform:translate(-50%,-50%) translate(' +
        p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px)">' + esc(name) + fl + '</div>');
    });
    labelsEl.innerHTML = out.join('');
  }

  /* ── 目录 ── */
  function renderPanel() {
    var list = DATA.countries.filter(visible);
    var html = '';
    if (S.groupMode === 'cont') {
      var conts = ['亚洲', '欧洲', '非洲', '北美洲', '南美洲', '大洋洲'];
      conts.forEach(function (cont) {
        var rows = list.filter(function (c) { return c.cont === cont; });
        if (!rows.length) return;
        html += '<div class="grp-title">' + esc(txt(cont, CONT_EN[cont])) + ' · ' + rows.length + '</div>';
        rows.forEach(function (c) { html += rowHtml(c); });
      });
    } else {
      META.flowerKeys.forEach(function (fk) {
        var rows = list.filter(function (c) { return c.key === fk.key; });
        if (!rows.length) return;
        html += '<div class="grp-title"><span style="color:' + fk.color + '">●</span> ' +
          esc(txt(fk.zh, fk.en)) + ' · ' + rows.length + '</div>';
        rows.forEach(function (c) { html += rowHtml(c); });
      });
      var undecided = list.filter(function (c) { return c.status === 'none'; });
      if (undecided.length) {
        html += '<div class="grp-title">' + esc(t('noFlower')) + ' · ' + undecided.length + '</div>';
        undecided.forEach(function (c) { html += rowHtml(c); });
      }
      var none = list.filter(function (c) { return c.status === ''; });
      if (none.length) {
        html += '<div class="grp-title">' + esc(t('notListed')) + ' · ' + none.length + '</div>';
        none.forEach(function (c) { html += rowHtml(c); });
      }
    }
    $('panelList').innerHTML = html || '<div style="padding:12px;color:var(--dim);font-size:11px">' + esc(t('noResult')) + '</div>';
    $('panelCount').textContent = list.length + ' / ' + DATA.countries.length;
    $('panelTitle').textContent = t('catalog');
    Array.prototype.forEach.call($('panelList').querySelectorAll('.row'), function (r) {
      r.addEventListener('click', function () { selectCountry(r.getAttribute('data-name')); });
    });
  }
  function rowHtml(c) {
    var sub = c.status === 'none' ? t('noFlower') : (c.hasFlower ? txt(c.fnameZh, c.fnameEn) : t('notListed'));
    return '<div class="row' + (S.selected === c.name_zh ? ' active' : '') + '" data-name="' + esc(c.name_zh) + '">' +
      '<span class="sw" style="background:' + (c.color || '#4d5d75') + '"></span>' +
      '<span>' + esc(txt(c.name_zh, c.name_en)) + '</span>' +
      '<small>' + esc(sub) + '</small></div>';
  }

  /* ── 选择 / 高亮 / 详情 ── */
  function selectCountry(name, noFly) {
    var c = byName[name];
    if (!c) return;
    S.selected = name;
    S.hlKey = c.hasFlower ? c.key : null;
    applyPaint();
    map.setFilter('country-hl-line', S.hlKey ? ['==', ['get', 'key'], S.hlKey] : ['==', ['get', 'name_zh'], name]);
    renderDetail(c);
    renderPanel();
    renderLabels();
    if (!noFly) {
      map.flyTo({ center: c.center, zoom: Math.max(map.getZoom(), c.isPoint ? 4 : 3.2), duration: 700, essential: true });
    }
    setHash('#c/' + encodeURIComponent(name));
  }
  function selectFlower(key, fly) {
    var fk = META.flowerKeys.filter(function (x) { return x.key === key; })[0];
    if (!fk) return;
    S.hlKey = key;
    S.selected = null;
    $('detail').classList.remove('open');
    applyPaint();
    map.setFilter('country-hl-line', ['==', ['get', 'key'], key]);
    renderPanel();
    renderLabels();
    Array.prototype.forEach.call(document.querySelectorAll('.tf-chip'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-key') === key);
    });
    if (fly) {
      var pts = DATA.countries.filter(function (c) { return c.key === key && c.center; }).map(function (c) { return c.center; });
      if (pts.length) {
        var b = [[180, -90], [-180, 90]];
        pts.forEach(function (p) {
          b[0][0] = Math.min(b[0][0], p[0]); b[0][1] = Math.min(b[0][1], p[1]);
          b[1][0] = Math.max(b[1][0], p[0]); b[1][1] = Math.max(b[1][1], p[1]);
        });
        map.fitBounds(b, { padding: 90, maxZoom: 4, duration: 700 });
      }
    }
    setHash('#f/' + encodeURIComponent(key));
  }
  function clearSelection() {
    S.selected = null; S.hlKey = null;
    $('detail').classList.remove('open');
    map.setFilter('country-hl-line', ['==', ['get', 'iso3'], '__none__']);
    applyPaint();
    renderPanel();
    renderLabels();
    Array.prototype.forEach.call(document.querySelectorAll('.tf-chip'), function (b) { b.classList.remove('active'); });
    setHash('');
  }
  function renderDetail(c) {
    $('dtCont').textContent = txt(c.cont, CONT_EN[c.cont]) + ' · ' + (c.iso3 || '');
    $('dtName').textContent = txt(c.name_zh, c.name_en);
    $('dtEn').textContent = EN ? c.name_zh : c.name_en;
    $('dtDot').style.background = c.color || '#4d5d75';
    $('dtFname').textContent = c.hasFlower ? txt(c.flower, c.flowerEn) : t('noFlower');
    $('dtLatin').textContent = c.latin || '';
    var tags = '<span class="dt-tag s-' + (c.status || 'none') + '">' + esc(txt(c.statusZh, c.statusEn)) + '</span>';
    if (c.year) tags += '<span class="dt-tag">' + esc(t('year')) + ' ' + esc(c.year) + '</span>';
    if (c.hasFlower) tags += '<span class="dt-tag">' + esc(txt(c.fnameZh, c.fnameEn)) + '</span>';
    $('dtTags').innerHTML = tags;
    $('dtNote').textContent = c.note || '';
    var same = DATA.countries.filter(function (x) { return x.key && x.key === c.key && x.name_zh !== c.name_zh; });
    var h = '<h3>' + esc(t('sameFlower')) + (same.length ? ' · ' + same.length : '') + '</h3>';
    if (same.length) {
      h += '<div class="same-list">' + same.map(function (x) {
        return '<button type="button" class="same-btn" data-name="' + esc(x.name_zh) + '">' +
          '<span style="color:' + x.color + '">●</span> ' + esc(txt(x.name_zh, x.name_en)) + '</button>';
      }).join('') + '</div>';
    } else {
      h += '<p style="font-size:11px;color:var(--dim);margin:0">' + esc(t('noSame')) + '</p>';
    }
    $('dtSame').innerHTML = h;
    $('detail').classList.add('open');
    Array.prototype.forEach.call($('dtSame').querySelectorAll('.same-btn'), function (b) {
      b.addEventListener('click', function () { selectCountry(b.getAttribute('data-name')); });
    });
  }

  /* ── 搜索 ── */
  function search(q, ul) {
    q = q.trim().toLowerCase();
    if (!q) { ul.classList.remove('open'); ul.innerHTML = ''; return; }
    var hits = DATA.countries.filter(function (c) {
      return [c.name_zh, c.name_en, c.flower, c.flowerEn, c.latin, c.fnameZh, c.fnameEn]
        .some(function (v) { return v && v.toLowerCase().indexOf(q) >= 0; });
    }).slice(0, 18);
    if (!hits.length) {
      ul.innerHTML = '<li style="color:var(--dim);cursor:default">' + esc(t('noResult')) + '</li>';
    } else {
      ul.innerHTML = hits.map(function (c) {
        return '<li data-name="' + esc(c.name_zh) + '"><span class="sw" style="background:' +
          (c.color || '#4d5d75') + '"></span><span>' + esc(txt(c.name_zh, c.name_en)) +
          '</span><small>' + esc(c.status === 'none' ? t('noFlower') : (c.hasFlower ? txt(c.fnameZh, c.fnameEn) : t('notListed'))) + '</small></li>';
      }).join('');
      Array.prototype.forEach.call(ul.querySelectorAll('li[data-name]'), function (li) {
        li.addEventListener('click', function () {
          selectCountry(li.getAttribute('data-name'));
          ul.classList.remove('open');
        });
      });
    }
    ul.classList.add('open');
  }
  function bindSearch(inputId, ulId) {
    var input = $(inputId), ul = $(ulId);
    input.addEventListener('input', function () { search(input.value, ul); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && ul.querySelector('li[data-name]')) {
        selectCountry(ul.querySelector('li[data-name]').getAttribute('data-name'));
        ul.classList.remove('open'); input.blur();
      } else if (e.key === 'Escape') { ul.classList.remove('open'); input.blur(); }
    });
    input.addEventListener('blur', function () { setTimeout(function () { ul.classList.remove('open'); }, 180); });
  }

  /* ── 深链 ── */
  function setHash(h) {
    if (location.hash === h) return;
    try { history.replaceState(null, '', location.pathname + location.search + h); } catch (e) { location.hash = h; }
  }
  function readHash() {
    var h = decodeURIComponent(location.hash || '');
    if (h.indexOf('#c/') === 0) {
      var name = h.slice(3);
      if (byName[name]) selectCountry(name, false);
    } else if (h.indexOf('#f/') === 0) {
      selectFlower(h.slice(3), true);
    }
  }
  window.addEventListener('hashchange', readHash);

  /* ── 静态文案本地化 ── */
  function localize() {
    if (!EN) return;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (T.en[k]) el.textContent = T.en[k];
    });
    $('introBarText').textContent = t('collapse');
    document.title = 'National Flowers of the World · PlanetGIS';
  }

  /* ── UI 绑定 ── */
  function bindUI() {
    localize();
    labelsEl = $('labels');
    $('fCountry').textContent = META.withFlower;
    $('fKind').textContent = META.flowerKinds;
    $('fShared').textContent = META.sharedKinds;
    $('searchInput').placeholder = t('searchPh');
    $('quickSearch').placeholder = t('quickPh');
    bindSearch('searchInput', 'searchResult');
    bindSearch('quickSearch', 'quickResult');

    $('introBar').addEventListener('click', function () {
      var col = $('intro').classList.toggle('collapsed');
      $('introBarText').textContent = col ? t('expand') : t('collapse');
      $('introBar').setAttribute('aria-expanded', String(!col));
    });
    $('introOpen').addEventListener('click', function () {
      $('intro').classList.remove('collapsed');
      $('introOpen').style.display = 'none';
    });
    $('btnOverview').addEventListener('click', function () {
      clearSelection();
      map.flyTo({ center: isMobile ? [20, 18] : [18, 20], zoom: isMobile ? 0.6 : 1.25, duration: 700 });
    });
    $('dtClose').addEventListener('click', clearSelection);

    // 着色模式
    Array.prototype.forEach.call($('colorMode').querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () {
        S.colorMode = b.getAttribute('data-mode');
        Array.prototype.forEach.call($('colorMode').querySelectorAll('button'), function (x) { x.classList.toggle('active', x === b); });
        $('modeHint').textContent = t(S.colorMode === 'flower' ? 'flowerMode' : S.colorMode === 'status' ? 'statusMode' : 'contMode');
        applyPaint();
      });
    });
    // 口径筛选
    Array.prototype.forEach.call($('statusFilter').querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () {
        S.status = b.getAttribute('data-status');
        Array.prototype.forEach.call($('statusFilter').querySelectorAll('button'), function (x) { x.classList.toggle('active', x === b); });
        $('filterHint').textContent = b.textContent;
        applyFilters();
      });
    });
    // 同花排行
    $('topFlowers').innerHTML = META.flowerKeys.slice(0, 10).map(function (fk) {
      return '<button type="button" class="tf-chip" data-key="' + esc(fk.key) + '">' +
        '<i style="background:' + fk.color + '"></i>' + esc(txt(fk.zh, fk.en)) + '<b>' + fk.count + '</b></button>';
    }).join('');
    Array.prototype.forEach.call($('topFlowers').querySelectorAll('.tf-chip'), function (b) {
      b.addEventListener('click', function () { selectFlower(b.getAttribute('data-key'), true); });
    });

    // 目录
    Array.prototype.forEach.call($('groupMode').querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () {
        S.groupMode = b.getAttribute('data-group');
        Array.prototype.forEach.call($('groupMode').querySelectorAll('button'), function (x) { x.classList.toggle('active', x === b); });
        $('contSelect').style.display = S.groupMode === 'cont' ? 'block' : 'none';
        renderPanel();
      });
    });
    $('contSelect').innerHTML = '<option value="all">' + esc(t('allCont')) + '</option>' +
      ['亚洲', '欧洲', '非洲', '北美洲', '南美洲', '大洋洲'].map(function (c) {
        return '<option value="' + c + '">' + esc(txt(c, CONT_EN[c])) + '</option>';
      }).join('');
    $('contSelect').addEventListener('change', function (e) {
      S.cont = e.target.value;
      applyFilters();
    });
    function togglePanel(open) {
      $('panel').classList.toggle('open-mobile', open);
      $('panelOpen').classList.toggle('hidden', open);
    }
    if (isMobile) togglePanel(false);
    $('panelClose').addEventListener('click', function () { togglePanel(false); });
    $('panelOpen').addEventListener('click', function () { togglePanel(true); });

    // 设置
    $('optsBtn').addEventListener('click', function () {
      var open = $('opts').classList.toggle('open');
      $('optsBtn').setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!$('opts').contains(e.target) && e.target !== $('optsBtn')) $('opts').classList.remove('open');
    });
    document.querySelectorAll('input[name="basemap"]').forEach(function (r) {
      r.addEventListener('change', function () {
        S.basemap = r.value;
        map.setLayoutProperty('esri-img', 'visibility', S.basemap === 'img' ? 'visible' : 'none');
        map.setLayoutProperty('amap-vec', 'visibility', S.basemap === 'vec' ? 'visible' : 'none');
      });
    });
    function bindToggle(id, key, apply) {
      var b = $(id);
      b.addEventListener('click', function () {
        S[key] = !S[key];
        b.classList.toggle('active', S[key]);
        b.setAttribute('aria-pressed', String(S[key]));
        apply();
      });
    }
    bindToggle('toggleFill', 'showFill', applyPaint);
    bindToggle('togglePoint', 'showPoint', function () {
      map.setLayoutProperty('point-circle', 'visibility', S.showPoint ? 'visible' : 'none');
      map.setLayoutProperty('point-halo', 'visibility', S.showPoint ? 'visible' : 'none');
    });
    bindToggle('toggleLabel', 'showLabel', renderLabels);
    bindToggle('toggleGrid', 'showGrid', function () {
      map.setLayoutProperty('grid-line', 'visibility', S.showGrid ? 'visible' : 'none');
    });
  }

  Promise.all([fetch('data/flowers.json').then(function (r) { return r.json(); }),
               fetch('data/meta.json').then(function (r) { return r.json(); })])
    .then(function (res) {
      DATA = res[0]; META = res[1];
      DATA.countries.forEach(function (c) {
        byName[c.name_zh] = c;
        if (c.key) (byKey[c.key] = byKey[c.key] || []).push(c);
      });
      bindUI();
      initMap();
    })
    .catch(function (err) {
      console.error('Failed to load national flowers data', err);
      document.body.insertAdjacentHTML('beforeend', '<div style="position:fixed;z-index:99;top:50%;left:50%;transform:translate(-50%,-50%);padding:18px;background:#1a2233;border-radius:10px">数据加载失败，请刷新重试。</div>');
    });
})();
