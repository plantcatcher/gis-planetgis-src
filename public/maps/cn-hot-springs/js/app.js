/* 中国温泉胜地分布图 · cn-hot-springs
   128 处胜地圆点（六类泉区着色、三级大小）+ 省域收录热力填色；
   搜索 / 泉区筛选 / 省级榜 / 同省目录 → 点选详情卡；#s/胜地 与 #p/省份 可分享。

   数据由 scripts/maps/build_cn_hot_springs.py 生成 data/hot-springs.json。
   边界沿用 /maps/_shared/china-provinces.json（含台湾省与九段线）。 */
(function () {
  'use strict';

  var fmt = Thematic.fmt, esc = Thematic.esc;
  var el = {};

  ['fCount', 'fProv', 'fKind', 'searchInput', 'searchResults', 'kindLegend', 'kindHint', 'kindReset',
   'provRank', 'unitList', 'listHint', 'btnRandom',
   'detail', 'dtLevel', 'dtName', 'dtSub', 'dtMetrics', 'dtTags', 'dtDescBox', 'dtDesc',
   'dtListBox', 'dtListLabel', 'springList', 'dtFooter', 'introBarText',
   'ckPoints', 'ckProv', 'ckBorder', 'ckLabel', 'ckGraticule'].forEach(function (id) {
    el[id] = document.getElementById(id);
  });

  var S = {
    data: null,
    kinds: {}, kindList: [],
    tiers: {}, tierList: [],
    springs: [], byName: {}, byProvAll: {}, filtered: [],
    provFeatures: null, provByShort: {}, provStats: {},
    activeKind: null,
    sel: null, selType: null,
    featureByName: {},
    labelRaf: 0
  };

  var PROV_ORDER = ['北京', '天津', '河北', '山西', '内蒙古', '辽宁', '吉林', '黑龙江', '上海',
    '江苏', '浙江', '安徽', '福建', '江西', '山东', '河南', '湖北', '湖南', '广东', '广西',
    '海南', '重庆', '四川', '贵州', '云南', '西藏', '陕西', '甘肃', '青海', '宁夏', '新疆',
    '香港', '澳门', '台湾'];

  var PROV_SHORT = {
    '北京市': '北京', '天津市': '天津', '上海市': '上海', '重庆市': '重庆',
    '香港特别行政区': '香港', '澳门特别行政区': '澳门',
    '内蒙古自治区': '内蒙古', '广西壮族自治区': '广西', '西藏自治区': '西藏',
    '宁夏回族自治区': '宁夏', '新疆维吾尔自治区': '新疆'
  };
  function shortProv(name) {
    return PROV_SHORT[name] || String(name || '').replace(/(省|市)$/, '');
  }

  function plainFeature(f) {
    var p = {};
    for (var k in f.properties) {
      if (Object.prototype.hasOwnProperty.call(f.properties, k)) p[k] = f.properties[k];
    }
    return { type: 'Feature', properties: p, geometry: f.geometry };
  }

  /* 核心省界面：丢掉占比不足 5% 的碎面（三沙岛礁、九段线），避免取景被拉到南海。 */
  function coreBbox(geom) {
    var polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
    var best = 0;
    var boxes = polys.map(function (poly) {
      var bb = Thematic.bboxOf({ type: 'Polygon', coordinates: poly });
      if (!bb) return null;
      var a = (bb[2] - bb[0]) * (bb[3] - bb[1]);
      if (a > best) best = a;
      return { bb: bb, a: a };
    }).filter(Boolean);
    if (!boxes.length) return null;
    var out = [Infinity, Infinity, -Infinity, -Infinity];
    boxes.forEach(function (x) {
      if (x.a < best * 0.05) return;
      out[0] = Math.min(out[0], x.bb[0]); out[1] = Math.min(out[1], x.bb[1]);
      out[2] = Math.max(out[2], x.bb[2]); out[3] = Math.max(out[3], x.bb[3]);
    });
    return out[0] === Infinity ? boxes[0].bb : out;
  }

  /* 省域收录热力填色：深蓝灰 → 橙红。颜色自带透明度，开关只改 fill-opacity。 */
  function provFillColor(cnt) {
    if (!cnt) return 'rgba(23, 38, 56, 0.42)';
    if (cnt === 1) return 'rgba(78, 60, 46, 0.52)';
    if (cnt === 2) return 'rgba(124, 70, 38, 0.56)';
    if (cnt === 3) return 'rgba(170, 78, 37, 0.60)';
    if (cnt <= 5) return 'rgba(214, 92, 42, 0.66)';
    if (cnt <= 7) return 'rgba(246, 122, 58, 0.72)';
    return 'rgba(255, 160, 92, 0.80)';
  }

  var app = Thematic.create({
    slug: 'cn-hot-springs',
    view: { center: [104.5, 35.8], zoom: 3.9, minZoom: 3, maxZoom: 12 },
    bounds: [73, 17, 136, 54.5],
    boundsMobile: [82, 19, 127, 50],
    extent: [72, 16, 138, 56],
    graticuleStep: 2,
    defaultBasemap: 'none',
    imgPaint: {
      'raster-brightness-max': 0.58, 'raster-brightness-min': 0.05,
      'raster-saturation': -0.38, 'raster-contrast': 0.06
    },
    province: false,
    sources: {
      provs: { data: Thematic.EMPTY, promoteId: 'adcode' },
      springs: { data: Thematic.EMPTY, promoteId: 'id' },
      selSpring: { data: Thematic.EMPTY, promoteId: 'id' },
      selProv: { data: Thematic.EMPTY }
    },
    layers: [
      { id: 'prov-fill', type: 'fill', source: 'provs',
        paint: { 'fill-color': ['coalesce', ['get', 'fill'], 'rgba(23, 38, 56, 0.42)'], 'fill-opacity': 1 } },
      { id: 'prov-line', type: 'line', source: 'provs',
        paint: { 'line-color': '#b8a999', 'line-width': 0.9, 'line-opacity': 0.36 } },
      { id: 'selProv', type: 'line', source: 'selProv', layout: { visibility: 'none' },
        paint: { 'line-color': '#ffd1a6', 'line-width': 2.2, 'line-opacity': 0.95 } },
      { id: 'spring-halo', type: 'circle', source: 'springs',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'],
            3, ['*', 2.2, ['get', 'r']], 6, ['*', 3.6, ['get', 'r']], 10, ['*', 6.4, ['get', 'r']]],
          'circle-color': ['get', 'color'], 'circle-opacity': 0.2, 'circle-blur': 0.8
        } },
      { id: 'spring-ring', type: 'circle', source: 'springs',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'],
            3, ['*', 1.25, ['get', 'r']], 6, ['*', 1.95, ['get', 'r']], 10, ['*', 3.2, ['get', 'r']]],
          'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': ['get', 'color'],
          'circle-stroke-width': 1.15, 'circle-stroke-opacity': 0.7
        } },
      { id: 'spring-core', type: 'circle', source: 'springs',
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'],
            3, ['*', 1.15, ['get', 'r']], 6, ['*', 1.8, ['get', 'r']], 10, ['*', 3.0, ['get', 'r']]],
          'circle-color': ['get', 'color'], 'circle-opacity': 0.96,
          'circle-stroke-color': '#07101b', 'circle-stroke-width': 0.8
        } },
      { id: 'selSpring', type: 'circle', source: 'selSpring', layout: { visibility: 'none' },
        paint: {
          'circle-radius': ['interpolate', ['linear'], ['zoom'],
            3, ['*', 3.2, ['get', 'r']], 6, ['*', 4.4, ['get', 'r']], 10, ['*', 6.8, ['get', 'r']]],
          'circle-color': 'rgba(0,0,0,0)', 'circle-stroke-color': '#ffffff',
          'circle-stroke-width': 2.3, 'circle-stroke-opacity': 0.95
        } }
    ],
    onReady: boot,
    onOverview: function () {
      clearSelection(false);
      app.fitAll({ animate: true });
    },
    onClose: function () {
      if (!S.sel) return;
      clearSelection(false);
      app.fitAll({ animate: true });
    }
  });

  function boot() {
    Promise.all([
      fetch('data/hot-springs.json').then(function (r) { return r.json(); }),
      fetch('/maps/_shared/china-provinces.json').then(function (r) { return r.json(); })
    ]).then(function (rs) {
      S.data = rs[0];
      var pf = rs[1];
      initData(pf);
      renderKindLegend();
      bind();
      bindPanel();
      bindSearch();
      app.fitAll({ animate: false });
      updateView();
      window.__cnHotSpringsReady = true;
      restoreHash();
    }).catch(function (err) {
      console.error('[cn-hot-springs] 数据加载失败', err);
      el.unitList.innerHTML = '<div class="sr-more">数据加载失败，请刷新重试。</div>';
    });
  }

  function initData(pf) {
    var d = S.data;
    (d.kinds || []).forEach(function (k) {
      S.kinds[k.key] = k;
      S.kindList.push(k);
    });
    (d.tiers || []).forEach(function (t) {
      S.tiers[t.key] = t;
      S.tierList.push(t);
    });

    /* 省界：先存原始要素，后续每次筛选只改 properties.cnt / fill 再 setData。 */
    S.provFeatures = pf;
    pf.features.forEach(function (f) {
      var p = f.properties;
      if (!p || !p.name || !p.adcode) return;
      var short = shortProv(p.name);
      p.short = short;
      p.cnt = 0;
      p.fill = provFillColor(0);
      S.provByShort[short] = f;
    });

    var feats = [];
    S.springs = (d.springs || []).map(function (raw) {
      var s = {};
      for (var k in raw) if (Object.prototype.hasOwnProperty.call(raw, k)) s[k] = raw[k];
      var kind = S.kinds[s.kind] || { name: s.kind, color: '#ff9a5c' };
      var tier = S.tiers[s.tier] || { name: '胜地' };
      s.kindName = kind.name;
      s.kindColor = kind.color;
      s.tierName = tier.name;
      s.r = s.tier === 1 ? 4.3 : (s.tier === 2 ? 3.5 : 2.9);
      S.byName[s.name] = s;
      (S.byProvAll[s.prov] = S.byProvAll[s.prov] || []).push(s);

      var f = {
        type: 'Feature',
        properties: {
          id: s.name, name: s.name, prov: s.prov, city: s.city,
          kind: s.kind, kindName: s.kindName, tier: s.tier, tierName: s.tierName,
          color: s.kindColor, r: s.r
        },
        geometry: { type: 'Point', coordinates: [s.lng, s.lat] }
      };
      feats.push(f);
      S.featureByName[s.name] = f;
      return s;
    });

    app.map.getSource('springs').setData({ type: 'FeatureCollection', features: feats });
    app.map.getSource('provs').setData(pf);

    el.fCount.textContent = fmt(S.springs.length, 0);
    el.fProv.textContent = fmt(d.meta && d.meta.provinceCount || Object.keys(S.byProvAll).length, 0);
    el.fKind.textContent = fmt(S.kindList.length, 0);
  }

  function renderKindLegend() {
    el.kindLegend.innerHTML = S.kindList.map(function (k) {
      var cnt = (S.data.meta && S.data.meta.kindCounts && S.data.meta.kindCounts[k.key]) || 0;
      return '<button type="button" class="kind-btn" data-kind="' + esc(k.key) + '" style="--c:' + k.color + '" title="' + esc(k.desc) + '">' +
        '<span class="dot"></span><span class="nm">' + esc(k.name) + '</span><span class="ct">' + cnt + '</span></button>';
    }).join('');
    el.kindLegend.onclick = function (e) {
      var b = e.target.closest('.kind-btn[data-kind]');
      if (!b) return;
      var key = b.dataset.kind;
      setKind(S.activeKind === key ? null : key);
    };
    el.kindReset.addEventListener('click', function () { setKind(null); });
  }

  function setKind(key) {
    S.activeKind = key || null;
    if (S.selType === 'spring' && S.activeKind && S.sel.kind !== S.activeKind) clearSelection(false);
    if (S.selType === 'prov' && S.activeKind && !provHasVisible(S.sel.prov)) clearSelection(false);
    updateView();
  }

  function provHasVisible(prov) {
    return S.springs.some(function (s) { return s.prov === prov && (!S.activeKind || s.kind === S.activeKind); });
  }

  function updateView() {
    if (!S.data) return;
    S.filtered = S.springs.filter(function (s) {
      return !S.activeKind || s.kind === S.activeKind;
    });

    /* 当前筛选下的省域统计 */
    var stats = {};
    S.filtered.forEach(function (s) {
      var st = stats[s.prov] || (stats[s.prov] = { prov: s.prov, count: 0, springs: [] });
      st.count++;
      st.springs.push(s);
    });
    S.provStats = stats;

    S.provFeatures.features.forEach(function (f) {
      var p = f.properties;
      if (!p || !p.short) return;
      var cnt = (stats[p.short] && stats[p.short].count) || 0;
      p.cnt = cnt;
      p.fill = provFillColor(cnt);
    });
    var provSrc = app.map.getSource('provs');
    if (provSrc) provSrc.setData(S.provFeatures);

    var filter = S.activeKind ? ['==', ['get', 'kind'], S.activeKind] : null;
    ['spring-halo', 'spring-ring', 'spring-core'].forEach(function (id) {
      if (app.map.getLayer(id)) app.map.setFilter(id, filter);
    });

    updateKindUI();
    renderProvRank();
    renderList();

    if (S.selType === 'spring' && S.activeKind && S.sel.kind !== S.activeKind) {
      clearSelection(false);
    } else if (S.selType === 'prov' && !(stats[S.sel.prov] && stats[S.sel.prov].count)) {
      clearSelection(false);
    } else if (S.selType === 'prov') {
      openProvinceCard(S.sel.prov);
      markActive();
    } else if (S.selType === 'spring') {
      openSpringCard(S.sel);
      markActive();
    }

    syncLabels();
  }

  function updateKindUI() {
    var btns = el.kindLegend.querySelectorAll('.kind-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].dataset.kind === S.activeKind;
      btns[i].classList.toggle('active', on);
      btns[i].classList.toggle('is-dim', !!S.activeKind && !on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    el.kindReset.hidden = !S.activeKind;
    el.kindHint.textContent = S.activeKind ? '已筛选' : '点击筛选';
    el.listHint.textContent = ' · ' + S.filtered.length + ' 处';
  }

  function sortedProvinces(list) {
    var out = Object.keys(list);
    out.sort(function (a, b) {
      var d = list[b].count - list[a].count;
      if (d) return d;
      return PROV_ORDER.indexOf(a) - PROV_ORDER.indexOf(b);
    });
    return out;
  }

  function renderProvRank() {
    var provs = sortedProvinces(S.provStats);
    if (!provs.length) {
      el.provRank.innerHTML = '<div class="sr-more">当前筛选下暂无收录</div>';
      return;
    }
    var top = provs.slice(0, 12);
    var max = S.provStats[top[0]].count || 1;
    el.provRank.innerHTML = top.map(function (p) {
      var cnt = S.provStats[p].count;
      var w = Math.max(8, Math.round(cnt / max * 100));
      return '<button type="button" class="chart-row" data-prov="' + esc(p) + '" title="点击查看' + esc(p) + '全部收录">' +
        '<span class="nm">' + esc(p) + '</span>' +
        '<span class="bar"><i style="width:' + w + '%"></i></span>' +
        '<span class="vl">' + cnt + '</span></button>';
    }).join('');
    el.provRank.onclick = function (e) {
      var b = e.target.closest('.chart-row[data-prov]');
      if (b) selectProv(b.dataset.prov);
    };
  }

  function renderList() {
    var provs = sortedProvinces(S.provStats);
    if (!provs.length) {
      el.unitList.innerHTML = '<div class="sr-more">当前筛选下暂无胜地。</div>';
      return;
    }
    var html = '';
    provs.forEach(function (p) {
      var st = S.provStats[p];
      html += '<button type="button" class="unit-prov" data-prov="' + esc(p) + '">' +
        '<b>' + esc(p) + '</b><em>' + st.count + ' 处</em><i>›</i></button>';
      st.springs.slice().sort(springSort).forEach(function (s) {
        html += '<button type="button" class="unit-row" data-name="' + esc(s.name) + '" style="--c:' + s.kindColor + '" ' +
          'title="' + esc(s.kindName + ' · ' + s.tierName) + '">' +
          '<span class="dot"></span><span class="nm">' + esc(s.name) + '</span>' +
          '<span class="fl">' + esc(s.city) + '</span></button>';
      });
    });
    el.unitList.innerHTML = html;
  }

  function springSort(a, b) {
    if (a.tier !== b.tier) return a.tier - b.tier;
    var po = PROV_ORDER.indexOf(a.prov) - PROV_ORDER.indexOf(b.prov);
    if (po) return po;
    return a.name.localeCompare(b.name, 'zh-Hans-CN');
  }

  /* ── 搜索 ─────────────────────────────────────────────── */
  function haystack(s) {
    return [s.name, s.prov, s.city, s.kindName, s.tierName, (s.tags || []).join(' '), s.desc]
      .join(' ').toLowerCase();
  }

  function bindSearch() {
    var box = el.searchInput, out = el.searchResults, timer = 0;

    function run() {
      var q = box.value.trim().toLowerCase();
      if (!q) { out.innerHTML = ''; return; }
      var provHits = [];
      Object.keys(S.provByShort).forEach(function (p) {
        if (S.byProvAll[p] && p.toLowerCase().indexOf(q) !== -1) provHits.push(p);
      });
      provHits.sort(function (a, b) {
        return (S.byProvAll[b] ? S.byProvAll[b].length : 0) - (S.byProvAll[a] ? S.byProvAll[a].length : 0);
      });
      var springHits = S.springs.filter(function (s) { return haystack(s).indexOf(q) !== -1; })
        .sort(function (a, b) {
          if (a.tier !== b.tier) return a.tier - b.tier;
          return a.name.localeCompare(b.name, 'zh-Hans-CN');
        });

      var html = '';
      provHits.slice(0, 2).forEach(function (p) {
        var n = (S.byProvAll[p] || []).length;
        html += '<button type="button" class="sr-row" data-kind="prov" data-id="' + esc(p) + '">' +
          '<span class="nm">' + esc(p) + '</span><span class="fl">共收录 ' + n + ' 处 · 点击查看全省</span>' +
          '<span class="lv">省份</span></button>';
      });
      springHits.slice(0, 8).forEach(function (s) {
        html += '<button type="button" class="sr-row" data-kind="spring" data-id="' + esc(s.name) + '">' +
          '<span class="nm">' + esc(s.name) + '</span>' +
          '<span class="fl">' + esc(s.prov) + ' · ' + esc(s.city) + ' · ' + esc(s.kindName) + '</span>' +
          '<span class="lv kind" style="--c:' + s.kindColor + '">' + esc(s.kindName) + '</span></button>';
      });
      if (!html) {
        html = '<div class="sr-more">没有匹配 “' + esc(q) + '” 的温泉、省份或关键词</div>';
      } else if (springHits.length > 8) {
        html += '<div class="sr-more">还有 ' + (springHits.length - 8) + ' 处匹配，可输入更精确的关键词</div>';
      }
      out.innerHTML = html;
    }

    box.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(run, 100);
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        box.value = ''; out.innerHTML = ''; e.stopPropagation();
      } else if (e.key === 'Enter') {
        var first = out.querySelector('.sr-row');
        if (first) first.click();
      }
    });
    out.addEventListener('click', function (e) {
      var b = e.target.closest('.sr-row');
      if (!b) return;
      var kind = b.dataset.kind, id = b.dataset.id;
      box.value = ''; out.innerHTML = '';
      if (kind === 'prov') selectProv(id);
      else if (S.byName[id]) selectSpring(S.byName[id]);
    });
  }

  /* ── 选中 / 清除 ──────────────────────────────────────── */
  function clearSelection() {
    if (app.map.getSource('selSpring')) app.map.getSource('selSpring').setData(Thematic.EMPTY);
    if (app.map.getSource('selProv')) app.map.getSource('selProv').setData(Thematic.EMPTY);
    app.setVisible('selSpring', false);
    app.setVisible('selProv', false);
    S.sel = null;
    S.selType = null;
    el.detail.hidden = true;
    app.setDetailOpen(false);
    markActive();
    syncLabels();
    try { history.replaceState(null, '', location.pathname + location.search); } catch (_) {}
  }

  function selectSpring(s, opts) {
    opts = opts || {};
    if (!s) return;
    if (S.activeKind && s.kind !== S.activeKind) {
      S.activeKind = null;
      updateView();
    }
    if (window.innerWidth <= 900) app.collapseDrawer();
    var f = S.featureByName[s.name];
    if (!f) return;
    app.map.getSource('selProv').setData(Thematic.EMPTY);
    app.setVisible('selProv', false);
    app.map.getSource('selSpring').setData({ type: 'FeatureCollection', features: [plainFeature(f)] });
    app.setVisible('selSpring', el.ckPoints.checked);
    S.sel = s;
    S.selType = 'spring';
    openSpringCard(s);
    markActive();
    syncLabels();
    try { history.replaceState(null, '', '#s/' + encodeURIComponent(s.name)); } catch (_) {}

    var c = f.geometry.coordinates, d = 0.22;
    var fit = { withDetail: true, animate: !opts.fromHash, maxZoom: 8.4 };
    var pad = detailFitPadding();
    if (pad) { fit.padding = pad; fit.withDetail = false; }
    app.fitBounds([c[0] - d, c[1] - d * 0.75, c[0] + d, c[1] + d * 0.75], fit);
  }

  function selectProv(prov, opts) {
    opts = opts || {};
    if (!S.provByShort[prov]) return;
    if (S.activeKind && !provHasVisible(prov)) {
      S.activeKind = null;
      updateView();
    }
    if (window.innerWidth <= 900) app.collapseDrawer();
    var f = S.provByShort[prov];
    app.map.getSource('selSpring').setData(Thematic.EMPTY);
    app.setVisible('selSpring', false);
    app.map.getSource('selProv').setData({ type: 'FeatureCollection', features: [plainFeature(f)] });
    app.setVisible('selProv', true);
    S.sel = { prov: prov };
    S.selType = 'prov';
    openProvinceCard(prov);
    markActive();
    syncLabels();
    try { history.replaceState(null, '', '#p/' + encodeURIComponent(prov)); } catch (_) {}

    var b = coreBbox(f.geometry);
    if (b) {
      var fit = { withDetail: true, animate: !opts.fromHash, maxZoom: 7.0 };
      var pad = detailFitPadding();
      if (pad) { fit.padding = pad; fit.withDetail = false; }
      app.fitBounds(Thematic.padBbox(b, 0.08), fit);
    }
  }

  function closePanelOnMobile() {
    if (window.innerWidth > 900) return;
    var gear = document.getElementById('panelGear');
    var panel = document.getElementById('panel');
    if (panel && !panel.classList.contains('closed')) {
      panel.classList.add('closed');
      if (gear) gear.hidden = false;
    }
  }

  /* 移动端详情卡是底部抽屉（桌面/横屏沿用 thematic 默认留白），
     共享 viewPadding 按顶部卡片计算，这里按实际卡片位置给 fitBounds 留白。 */
  function detailFitPadding() {
    if (window.innerWidth > 900) return null;
    var r = el.detail.getBoundingClientRect();
    if (window.innerHeight <= 520 && r.width) {
      return { left: 18, right: Math.round(r.width) + 26, top: 18, bottom: 96 };
    }
    if (!el.detail.hidden && r.height) {
      return { left: 18, right: 18, top: 66, bottom: Math.round(r.height) + 70 };
    }
    return { left: 18, right: 18, top: 66, bottom: 100 };
  }

  function showDetail(level, name, subHtml, rc) {
    closePanelOnMobile();
    el.detail.hidden = false;
    el.detail.style.setProperty('--rc', rc || '#ff9a5c');
    app.setDetailOpen(true);
    el.dtLevel.textContent = level;
    el.dtName.textContent = name;
    el.dtSub.innerHTML = subHtml;
  }

  function springRowHtml(s) {
    return '<button type="button" class="spring-row" data-name="' + esc(s.name) + '" style="--c:' + s.kindColor + '" ' +
      'title="' + esc(s.kindName + ' · ' + s.tierName) + '">' +
      '<span class="dot"></span><span class="nm">' + esc(s.name) + '</span>' +
      '<span class="fl">' + esc(s.city) + '</span></button>';
  }

  function openSpringCard(s) {
    showDetail(s.kindName + ' · ' + s.tierName, s.name,
      '所在：<button type="button" class="prov-link" data-prov="' + esc(s.prov) + '">' + esc(s.prov) + '</button> · ' + esc(s.city),
      s.kindColor);

    var allInProv = S.byProvAll[s.prov] || [];
    el.dtMetrics.innerHTML =
      '<span><small>泉区类型</small><b><em><span class="kdot"></span>' + esc(s.kindName) + '</em><i>六类之一</i></b></span>' +
      '<span><small>收录分级</small><b><em>' + esc(s.tierName) + '</em><i>本图编辑分级</i></b></span>' +
      '<span><small>同省收录</small><b><em>' + allInProv.length + ' 处</em><i>' + esc(s.prov) + '</i></b></span>';

    el.dtTags.hidden = !(s.tags && s.tags.length);
    el.dtTags.innerHTML = (s.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');

    el.dtDescBox.hidden = false;
    el.dtDescBox.querySelector('small').textContent = '胜地简介';
    el.dtDesc.textContent = s.desc || '';

    var others = allInProv.filter(function (x) { return x.name !== s.name; }).sort(springSort);
    el.dtListBox.hidden = !others.length;
    el.dtListLabel.textContent = '同省其他温泉（' + s.prov + ' · 共 ' + others.length + ' 处）';
    el.springList.innerHTML = others.map(springRowHtml).join('');

    el.dtFooter.textContent = '点位为景区或所在城镇的近似参考坐标 · 仅供旅行地理参考';

    el.dtSub.onclick = function (e) {
      var b = e.target.closest('.prov-link[data-prov]');
      if (b) selectProv(b.dataset.prov);
    };
    el.springList.onclick = function (e) {
      var b = e.target.closest('.spring-row[data-name]');
      if (b && S.byName[b.dataset.name]) selectSpring(S.byName[b.dataset.name]);
    };
  }

  function openProvinceCard(prov) {
    var st = S.provStats[prov] || { prov: prov, count: 0, springs: [] };
    var list = st.springs.slice().sort(springSort);
    var all = S.byProvAll[prov] || [];
    var provs = sortedProvinces(S.provStats);
    var rank = provs.indexOf(prov) + 1;

    var kc = {};
    list.forEach(function (s) { kc[s.kind] = (kc[s.kind] || 0) + 1; });
    var ksort = Object.keys(kc).sort(function (a, b) { return kc[b] - kc[a]; });
    var topKind = S.kinds[ksort[0]] || null;
    var rc = topKind ? topKind.color : '#ff9a5c';

    var sub = '当前收录 ' + st.count + ' 处' +
      (S.activeKind ? '（全部 ' + all.length + ' 处）' : '') +
      ' · 覆盖 ' + ksort.length + ' 类泉区';
    showDetail('省级行政区 · 温泉分布', prov, sub, rc);

    el.dtMetrics.innerHTML =
      '<span><small>当前收录</small><b><em>' + st.count + ' 处</em><i>' + (S.activeKind ? '当前筛选' : '全部收录') + '</i></b></span>' +
      '<span><small>全国排名</small><b><em>' + (rank > 0 ? '第 ' + rank + ' 位' : '—') + '</em><i>' + (S.activeKind ? '按当前筛选' : '按收录数') + '</i></b></span>' +
      '<span><small>主导类型</small><b><em>' + esc(topKind ? topKind.name : '—') + '</em><i>共 ' + ksort.length + ' 类</i></b></span>';

    el.dtTags.hidden = true;
    el.dtTags.innerHTML = '';

    var text;
    if (!list.length) {
      text = '当前筛选下暂未收录该省份的温泉。点击左侧「显示全部」或选择其他泉区类型。';
    } else if (list.length === 1) {
      text = '当前筛选下，' + prov + ' 共收录 1 处温泉胜地：' + list[0].name + '（' + list[0].kindName + '）。';
    } else {
      var parts = ksort.slice(0, 2).map(function (k) {
        var kd = S.kinds[k];
        return (kd ? kd.name : k) + '（' + kc[k] + ' 处）';
      });
      text = '当前筛选下，' + prov + ' 共收录 ' + st.count + ' 处温泉胜地，居全国第 ' + rank + ' 位；以' +
        parts.join('、') + '为主。';
    }
    el.dtDescBox.hidden = false;
    el.dtDescBox.querySelector('small').textContent = '省域速览';
    el.dtDesc.textContent = text;

    el.dtListBox.hidden = !list.length;
    el.dtListLabel.textContent = '省内温泉（' + (S.activeKind ? '当前筛选 · ' : '') + list.length + ' 处）';
    el.springList.innerHTML = list.map(springRowHtml).join('');
    el.dtFooter.textContent = '省域排名按本图当前筛选下的收录数量 · 非官方统计';

    el.dtSub.onclick = null;
    el.springList.onclick = function (e) {
      var b = e.target.closest('.spring-row[data-name]');
      if (b && S.byName[b.dataset.name]) selectSpring(S.byName[b.dataset.name]);
    };
  }

  function markActive() {
    var old = document.querySelectorAll('.unit-list .active, .prov-rank .active');
    for (var i = 0; i < old.length; i++) old[i].classList.remove('active');
    if (!S.sel) return;
    var hit = null;
    if (S.selType === 'prov') {
      hit = el.unitList.querySelector('.unit-prov[data-prov="' + cssEscape(S.sel.prov) + '"]');
      var chart = el.provRank.querySelector('.chart-row[data-prov="' + cssEscape(S.sel.prov) + '"]');
      if (chart) chart.classList.add('active');
    } else if (S.selType === 'spring') {
      hit = el.unitList.querySelector('.unit-row[data-name="' + cssEscape(S.sel.name) + '"]');
    }
    if (hit) {
      hit.classList.add('active');
      if (hit.scrollIntoView) hit.scrollIntoView({ block: 'nearest' });
    }
  }

  function cssEscape(s) { return String(s).replace(/["\\]/g, '\\$&'); }

  /* ── 标注（缩放分级 + 碰撞剔除） ───────────────────────── */
  function scheduleLabels() {
    if (S.labelRaf) return;
    S.labelRaf = requestAnimationFrame(function () {
      S.labelRaf = 0;
      syncLabels();
    });
  }

  function textPx(text) {
    var w = 0;
    for (var i = 0; i < text.length; i++) {
      var c = text.charCodeAt(i);
      if (c > 255) w += 12.5; else if (c === 32) w += 3.5; else w += 7;
    }
    return w;
  }

  function syncLabels() {
    if (!S.data || !app.map) return;
    var map = app.map, z = map.getZoom(), bd = map.getBounds();
    var out = [], placed = [];

    function inView(lng, lat) {
      return lng >= bd.getWest() && lng <= bd.getEast() && lat >= bd.getSouth() && lat <= bd.getNorth();
    }
    function tryPlace(item) {
      if (!inView(item.lng, item.lat)) return false;
      var p = map.project([item.lng, item.lat]);
      var w = textPx(item.text) + (item.kind === 'tag' ? 22 : 30);
      var rect = { x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y - 12, y1: p.y + 12 };
      for (var i = 0; i < placed.length; i++) {
        var q = placed[i];
        if (rect.x0 < q.x1 + 2 && rect.x1 > q.x0 - 2 && rect.y0 < q.y1 + 2 && rect.y1 > q.y0 - 2) return false;
      }
      placed.push(rect);
      out.push(item);
      return true;
    }

    /* 选中项优先，任何缩放级别都保留名字。 */
    var selected = S.selType === 'spring' ? S.sel : null;
    if (selected) {
      tryPlace({ id: 'sel:' + selected.name, text: selected.name, lng: selected.lng, lat: selected.lat,
        color: selected.kindColor, active: true });
    }

    /* 全国视图先给省名，放大后让位给胜地名。 */
    if (z < 4.7) {
      sortedProvinces(S.provStats).forEach(function (p) {
        var f = S.provByShort[p];
        if (!f) return;
        var c = f.properties.centroid || f.properties.center;
        if (!c) return;
        tryPlace({ id: 'p:' + p, text: p + (z >= 4.0 ? ' · ' + S.provStats[p].count : ''),
          lng: c[0], lat: c[1], color: '#ffb37b', kind: 'tag' });
      });
    }

    if (el.ckPoints && el.ckPoints.checked) {
      var maxTier = z < 5.4 ? 1 : (z < 7.4 ? 2 : 3);
      S.filtered
        .filter(function (s) { return s.tier <= maxTier && (!selected || s.name !== selected.name); })
        .slice().sort(function (a, b) {
          if (a.tier !== b.tier) return a.tier - b.tier;
          var da = (S.provStats[a.prov] && S.provStats[a.prov].count) || 0;
          var db = (S.provStats[b.prov] && S.provStats[b.prov].count) || 0;
          if (da !== db) return db - da;
          return a.name.localeCompare(b.name, 'zh-Hans-CN');
        })
        .forEach(function (s) {
          tryPlace({ id: s.name, text: s.name, lng: s.lng, lat: s.lat, color: s.kindColor });
        });
    }

    app.setLabels(out);
  }

  /* ── 地图交互 ─────────────────────────────────────────── */
  function hitLayers() {
    var layers = ['spring-core', 'spring-ring'];
    if (el.ckProv && el.ckProv.checked) layers.push('prov-fill');
    return layers;
  }

  function bind() {
    var map = app.map;
    map.on('mousemove', function (e) {
      var f = app.pick(e.point, hitLayers());
      if (!f) { map.getCanvas().style.cursor = ''; app.tooltip(null); return; }
      map.getCanvas().style.cursor = 'pointer';
      var p = f.properties;
      if (f.layer.id === 'prov-fill') {
        var cnt = p.cnt || 0;
        app.tooltip('<b>' + esc(p.short || p.name) + '</b><br>' +
          '<span style="color:#ffb37b">' + cnt + ' 处温泉胜地' + (S.activeKind ? ' · 当前筛选' : '') + '</span><br>' +
          '<span style="color:#8a97a8">点击查看省内列表</span>', e.point.x, e.point.y);
      } else {
        app.tooltip('<b>' + esc(p.name) + '</b><br>' +
          '<span style="color:' + p.color + '">' + esc(p.kindName) + ' · ' + esc(p.tierName) + '</span><br>' +
          '<span style="color:#8a97a8">' + esc(p.prov) + ' · ' + esc(p.city) + '</span>', e.point.x, e.point.y);
      }
    });
    map.on('mouseleave', function () { app.tooltip(null); });

    map.on('click', function (e) {
      var f = app.pick(e.point, hitLayers());
      if (!f) {
        if (S.sel) clearSelection(false);
        return;
      }
      var p = f.properties;
      if (f.layer.id === 'prov-fill') {
        selectProv(p.short || shortProv(p.name));
      } else if (S.byName[p.id]) {
        selectSpring(S.byName[p.id]);
      }
    });

    el.unitList.addEventListener('click', function (e) {
      var provBtn = e.target.closest('.unit-prov[data-prov]');
      if (provBtn) { selectProv(provBtn.dataset.prov); return; }
      var row = e.target.closest('.unit-row[data-name]');
      if (row && S.byName[row.dataset.name]) selectSpring(S.byName[row.dataset.name]);
    });

    if (el.btnRandom) {
      el.btnRandom.addEventListener('click', function () {
        var pool = S.filtered.length ? S.filtered : S.springs;
        if (!pool.length) return;
        var s = pool[Math.floor(Math.random() * pool.length)];
        selectSpring(s);
      });
    }

    map.on('move', scheduleLabels);
    map.on('zoom', scheduleLabels);
    map.on('resize', scheduleLabels);
    window.addEventListener('resize', scheduleLabels);
  }

  /* ── 图层面板 ─────────────────────────────────────────── */
  function bindPanel() {
    var gear = document.getElementById('panelGear');
    var panel = document.getElementById('panel');
    var close = document.getElementById('panelClose');
    if (!gear || !panel) return;
    var isOpen = function () { return !panel.classList.contains('closed'); };
    var shut = function () {
      panel.classList.add('closed');
      gear.hidden = false;
      gear.setAttribute('aria-expanded', 'false');
    };
    gear.setAttribute('aria-expanded', 'false');
    gear.addEventListener('click', function (e) {
      e.stopPropagation();
      if (isOpen()) shut();
      else {
        panel.classList.remove('closed');
        gear.hidden = true;
        gear.setAttribute('aria-expanded', 'true');
      }
    });
    if (close) close.addEventListener('click', function (e) { e.stopPropagation(); shut(); });
    document.addEventListener('mousedown', function (e) {
      if (!isOpen() || panel.contains(e.target) || gear.contains(e.target)) return;
      shut();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !isOpen()) return;
      shut();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      gear.focus();
    }, true);

    if (el.ckPoints) {
      el.ckPoints.addEventListener('change', function () {
        var on = el.ckPoints.checked;
        ['spring-halo', 'spring-ring', 'spring-core'].forEach(function (id) { app.setVisible(id, on); });
        app.setVisible('selSpring', on && S.selType === 'spring');
        syncLabels();
      });
    }
    if (el.ckProv) {
      el.ckProv.addEventListener('change', function () {
        app.map.setPaintProperty('prov-fill', 'fill-opacity', el.ckProv.checked ? 1 : 0);
      });
    }
    /* ckBorder / ckLabel / ckGraticule 由 thematic.js 统一绑定，这里只补业务层联动。 */
    if (el.ckLabel) el.ckLabel.addEventListener('change', syncLabels);
  }

  /* ── URL hash ─────────────────────────────────────────── */
  function restoreHash() {
    var m = location.hash.match(/^#([sp])\/(.+)$/);
    if (!m) return;
    var v;
    try { v = decodeURIComponent(m[2]); } catch (_) { return; }
    if (m[1] === 's' && S.byName[v]) selectSpring(S.byName[v], { fromHash: true });
    else if (m[1] === 'p' && S.provByShort[v]) selectProv(v, { fromHash: true });
  }

  window.addEventListener('hashchange', function () {
    if (!S.data) return;
    var m = location.hash.match(/^#([sp])\/(.+)$/);
    if (!m) {
      if (S.sel) clearSelection(false);
      return;
    }
    var v;
    try { v = decodeURIComponent(m[2]); } catch (_) { return; }
    if (m[1] === 's' && S.byName[v]) {
      if (!(S.selType === 'spring' && S.sel.name === v)) selectSpring(S.byName[v]);
    } else if (m[1] === 'p' && S.provByShort[v]) {
      if (!(S.selType === 'prov' && S.sel.prov === v)) selectProv(v);
    }
  });
})();
