/* 全球手机品牌份额地图 · 互动逻辑
   数据：StatCounter Global Stats 手机品牌份额（在用设备口径，非出货量）
   默认小米，可切换苹果、三星等品牌；13 个月时间轴；176 国 choropleth。
   合规：国界数据沿用本站统一底图，台湾已并入中国；港澳台数据单列在详情卡。 */
(function () {
  "use strict";

  // 份额色阶：0 档贴近背景，中段青，头部橙。fill-opacity 控制整体不刺眼。
  var STOPS = [
    { v: 3, c: "#1a2b3c", l: "< 3%" },
    { v: 8, c: "#1f5263", l: "3–8%" },
    { v: 15, c: "#2e8190", l: "8–15%" },
    { v: 25, c: "#cf9a3d", l: "15–25%" },
    { v: 1e9, c: "#ff7a29", l: "≥ 25%" }
  ];
  var NO_DATA = "#121b2b";
  var DEFAULT_BRAND = "Xiaomi";
  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.15 : 1.5;
  var MIN_ZOOM = isMobile ? 0 : 1.5;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";

  var fillColor = ["case", ["==", ["get", "share"], -1], NO_DATA,
    ["step", ["get", "share"], STOPS[0].c,
      STOPS[0].v, STOPS[1].c, STOPS[1].v, STOPS[2].c,
      STOPS[2].v, STOPS[3].c, STOPS[3].v, STOPS[4].c]];

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      esri_relief: { type: "raster", tiles: [ESRI_RELIEF], tileSize: 256, attribution: "Esri World Shaded Relief" },
      countries: { type: "geojson", data: "data/countries.geojson" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0b1020" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.86, "raster-brightness-max": 0.6, "raster-saturation": -0.45 } },
      { id: "esri-relief", type: "raster", source: "esri_relief", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.85 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: { "fill-color": fillColor, "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.5, 0.64, 4.5, 0.48, 7.5, 0.2] } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#93a9bd", "line-width": 0.55, "line-opacity": 0.38 } },
      { id: "country-outline", type: "line", source: "countries",
        paint: {
          "line-color": "#fff0e2",
          "line-width": ["case", ["boolean", ["feature-state", "selected"], false], 2.4,
            ["boolean", ["feature-state", "hover"], false], 1.6, 0],
          "line-opacity": ["case", ["any",
            ["boolean", ["feature-state", "selected"], false],
            ["boolean", ["feature-state", "hover"], false]], 0.95, 0]
        } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [110, 26] : [-18, 24],
    zoom: INIT_ZOOM, minZoom: MIN_ZOOM, maxZoom: 12,
    renderWorldCopies: true, attributionControl: false
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");
  window.__map = map;

  var labelsEl = document.createElement("div");
  labelsEl.id = "labels";
  map.getContainer().appendChild(labelsEl);

  // ---------- 状态 ----------
  var DATA = null, rows = [], rowById = {}, geo = null;
  var brand = DEFAULT_BRAND, mi = 0, searchKw = "", labelOn = true;
  var popup = null, popupIso = null, pinned = false, hoveredId = null, selectedId = null;
  var playing = null, rafPending = false, prevShareById = {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function asArray(v) {
    if (Array.isArray(v)) return v;
    if (typeof v === "string") { try { var p = JSON.parse(v); return Array.isArray(p) ? p : []; } catch (e) { return []; } }
    return [];
  }
  function fmt(v) { return v == null ? "—" : (Math.round(v * 10) / 10).toFixed(1) + "%"; }
  function brandName(b) {
    var N = { Xiaomi: "小米", Apple: "苹果", Samsung: "三星", Oppo: "OPPO", Vivo: "vivo", Realme: "realme",
      Transsion: "传音", Tecno: "Tecno", Infinix: "Infinix", Itel: "itel", Huawei: "华为", Honor: "荣耀",
      Motorola: "摩托罗拉", Google: "谷歌", Sony: "索尼", OnePlus: "一加", Nothing: "Nothing", Unknown: "未知品牌",
      "Other (dotted)": "其他零散品牌" };
    if (N[b]) return N[b];
    if (b === "OPPO") return "OPPO";
    return b || "—";
  }
  function brandCN(b) { return b === "Xiaomi" ? "小米" : brandName(b); }
  var MONTHNUM = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, June: 6, Jul: 7, July: 7,
    Aug: 8, Sep: 9, Sept: 9, Oct: 10, Nov: 11, Dec: 12 };
  function monthKeyNum(k) {
    var p = String(k || "").trim().split(/\s+/);
    var m = MONTHNUM[p[0]], y = parseInt(p[1], 10);
    return m && y ? y * 100 + m : 0;
  }
  function monthLabel(k) {
    var p = String(k || "").trim().split(/\s+/);
    return p[1] ? p[1] + "年" + (MONTHNUM[p[0]] || 1) + "月" : k;
  }

  /** 取某国某品牌在某月的份额；月份写法不同（June/Jun、Sept/Sep）时按年月数值匹配。 */
  function shareOf(iso, b, index) {
    if (!DATA || !iso) return null;
    var bd = DATA.countries[iso];
    if (!bd || !bd[b]) return null;
    var want = monthKeyNum(DATA.months[index]);
    var series = bd[b], keys = Object.keys(series);
    for (var i = 0; i < keys.length; i++) {
      if (monthKeyNum(keys[i]) === want && isFinite(series[keys[i]])) return series[keys[i]];
    }
    // 该国缺这个月，回退到最近有数的月份（最多回退 2 个月）
    for (var back = 1; back <= 2 && index - back >= 0; back++) {
      var w2 = monthKeyNum(DATA.months[index - back]);
      for (var j = 0; j < keys.length; j++) {
        if (monthKeyNum(keys[j]) === w2 && isFinite(series[keys[j]])) return series[keys[j]];
      }
    }
    return null;
  }
  function worldShare(b, index) {
    if (!DATA || !DATA.ww || !DATA.ww[b]) return null;
    var want = monthKeyNum(DATA.months[index]), s = DATA.ww[b], keys = Object.keys(s);
    for (var i = 0; i < keys.length; i++) if (monthKeyNum(keys[i]) === want && isFinite(s[keys[i]])) return s[keys[i]];
    return null;
  }
  function colorFor(v) {
    if (v == null) return NO_DATA;
    for (var i = 0; i < STOPS.length; i++) if (v < STOPS[i].v) return STOPS[i].c;
    return STOPS[STOPS.length - 1].c;
  }
  /** 人口 < 100 万的国家/地区，StatCounter 样本量小、单月份额波动大 */
  function isSmall(iso) {
    var p = DATA && DATA.pop && DATA.pop[iso];
    return p != null && p < 1000000;
  }
  function rankOf(iso, b, index) {
    var v = shareOf(iso, b, index);
    if (v == null) return null;
    var better = 0;
    for (var i = 0; i < rows.length; i++) {
      var x = shareOf(rows[i].a2, b, index);
      if (x != null && x > v) better++;
    }
    return better + 1;
  }

  // ---------- 详情卡 ----------
  function brandBarsHTML(r) {
    var bd = DATA.countries[r.a2];
    if (!bd) return "";
    var arr = [];
    for (var b in bd) {
      if (!Object.prototype.hasOwnProperty.call(bd, b)) continue;
      var v = shareOf(r.a2, b, mi);
      if (v == null) continue;
      arr.push({ b: b, v: v });
    }
    arr.sort(function (a, b) { return b.v - a.v; });
    arr = arr.slice(0, 8);
    if (!arr.length) return "";
    var max = arr[0].v || 1;
    var h = '<div class="brand-bars"><div class="bb-title">' + esc(monthLabel(DATA.months[mi])) + ' · 全品牌结构</div>';
    for (var i = 0; i < arr.length; i++) {
      var hot = arr[i].b === brand;
      h += '<div class="bb-row"><span class="bb-name' + (hot ? " hot" : "") + '">' + esc(brandName(arr[i].b)) + "</span>" +
        '<span class="bb-track"><i class="bb-fill" style="width:' + (arr[i].v / max * 100).toFixed(1) + "%;background:" +
        (hot ? "#ff7a29" : "#5b7a91") + '"></i></span>' +
        '<span class="bb-val">' + fmt(arr[i].v) + "</span></div>";
    }
    return h + "</div>";
  }
  function chinaRegionsHTML(r) {
    if (r.a2 !== "CN") return "";
    var special = [["HK", "中国香港"], ["MO", "中国澳门"], ["TW", "中国台湾"]];
    var h = '<div class="region-list"><span class="rl-title">中国各地区 · ' + esc(brandCN(brand)) + "份额</span>";
    for (var i = 0; i < special.length; i++) {
      h += '<span class="rl-item">' + special[i][1] + " <b>" + fmt(shareOf(special[i][0], brand, mi)) + "</b></span>";
    }
    return h + "</div>";
  }
  function popupHTML(r) {
    var v = shareOf(r.a2, brand, mi);
    var rk = rankOf(r.a2, brand, mi);
    var w = worldShare(brand, mi);
    var delta = "";
    if (v != null && mi > 0) {
      var pv = shareOf(r.a2, brand, mi - 1);
      if (pv != null) {
        var d = v - pv;
        delta = "较上月 " + (d >= 0 ? "+" : "") + d.toFixed(1) + " 个百分点";
      }
    }
    var h = '<div class="pop" style="--c:' + colorFor(v) + '">';
    h += '<div class="bigshare">' + fmt(v).replace("%", '<small>%</small>') + "</div>";
    h += "<h3>" + esc(r.name) + '<span class="era-tag" style="background:rgba(255,122,41,0.2);color:#ffd0ac">' +
      esc(brandCN(brand)) + (rk ? " · 第 " + rk + " 位" : "") + "</span></h3>";
    h += '<div class="sharehint">' + esc(monthLabel(DATA.months[mi])) + " · " + esc(delta || "在用设备品牌份额") +
      (isSmall(r.a2) ? ' · <span class="small-flag">样本小，波动大</span>' : "") + "</div>";
    var t = "";
    t += "<tr><td class='k'>国家 / 地区</td><td>" + esc(r.name) + (r.en && r.en !== r.name ? " · " + esc(r.en) : "") + "</td></tr>";
    t += "<tr><td class='k'>" + esc(brandCN(brand)) + "份额</td><td>" + fmt(v) + "</td></tr>";
    t += "<tr><td class='k'>全球份额</td><td>" + fmt(w) + "</td></tr>";
    t += "<tr><td class='k'>国家排名</td><td>" + (rk ? "第 " + rk + " 位 / " + rows.length + " 国" : "—") + "</td></tr>";
    t += "<tr><td class='k'>ISO 代码</td><td>" + esc(r.a2 || "—") + "</td></tr>";
    h += '<table class="kv">' + t + "</table>";
    h += brandBarsHTML(r);
    h += chinaRegionsHTML(r);
    h += '<div class="note">份额 = 该品牌设备产生的网页浏览占该国全部移动设备页面浏览的比例。小样本国家仅供参考。国界数据已将台湾并入中国。</div>';
    return h + "</div>";
  }

  function setFeatureId(id, key, on) {
    if (id == null) return;
    var s = {}; s[key] = !!on;
    try { map.setFeatureState({ source: "countries", id: id }, s); } catch (e) {}
  }
  function showPopup(r, lngLat, id) {
    if (!lngLat || !isFinite(lngLat[0]) || !isFinite(lngLat[1])) lngLat = map.getCenter().toArray();
    if (selectedId != null && selectedId !== id) setFeatureId(selectedId, "selected", false);
    if (id != null) { selectedId = id; setFeatureId(id, "selected", true); }
    if (popup && popupIso === r.a2) { popup.setLngLat(lngLat).setHTML(popupHTML(r)); return; }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 10, closeButton: true, closeOnClick: false, className: "mcd-popup", maxWidth: "350px" })
      .setLngLat(lngLat).setHTML(popupHTML(r)).addTo(map);
    popup.on("close", function () {
      popup = null; popupIso = null; pinned = false;
      if (selectedId != null) { setFeatureId(selectedId, "selected", false); selectedId = null; }
    });
    popupIso = r.a2;
  }
  function removePopup() {
    if (popup) popup.remove();
    popup = null; popupIso = null; pinned = false;
    if (selectedId != null) { setFeatureId(selectedId, "selected", false); selectedId = null; }
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popup && pinned) removePopup(); });

  function rowByFeature(f) { return f && f.properties && f.properties.a2 ? rowById[f.properties.a2] || null : null; }
  function bindCountryEvents() {
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
      if (fs.length) {
        map.getCanvas().style.cursor = "pointer";
        var f = fs[0], fid = f.id;
        if (hoveredId !== fid) {
          if (hoveredId != null) setFeatureId(hoveredId, "hover", false);
          hoveredId = fid; setFeatureId(hoveredId, "hover", true);
        }
        if (!pinned) { var r = rowByFeature(f); if (r) showPopup(r, e.lngLat.toArray(), fid); }
      } else {
        map.getCanvas().style.cursor = "";
        if (hoveredId != null) { setFeatureId(hoveredId, "hover", false); hoveredId = null; }
        if (!pinned) removePopup();
      }
    });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
      if (fs.length) {
        var f = fs[0], r = rowByFeature(f);
        if (r) { showPopup(r, e.lngLat.toArray(), f.id); pinned = true; writeHash(); }
      } else removePopup();
    });
  }

  // ---------- 标注：国家名 + 当前品牌份额，碰撞网格 ----------
  var LBL_MIN_DIST = isMobile ? 54 : 82;
  function updateLabels() {
    if (!labelOn || !DATA) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom(), w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 322 : 40;
    if (z < (isMobile ? 2.6 : 2.1)) { labelsEl.innerHTML = ""; return; }
    var cands = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i], c = asArray(r.center);
      if (c.length < 2 || !isFinite(c[0])) continue;
      var v = shareOf(r.a2, brand, mi);
      for (var k = -1; k <= 1; k++) {
        var p = map.project([c[0] + k * 360, c[1]]);
        if (p.x < leftEdge || p.x > w - 54 || p.y < 24 || p.y > h - 60) continue;
        cands.push({ r: r, v: v, x: p.x, y: p.y, rank: (v == null ? 2 : 0) + (v != null && v >= 15 ? 0 : 1) });
      }
    }
    cands.sort(function (a, b) { return a.rank - b.rank || a.r.name.localeCompare(b.r.name, "zh"); });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 13 : 38;
    for (var q = 0; q < cands.length && n < MAX; q++) {
      var t = cands[q];
      var gx = Math.floor(t.x / LBL_MIN_DIST), gy = Math.floor(t.y / LBL_MIN_DIST), hit = false;
      for (var ax = gx - 1; ax <= gx + 1 && !hit; ax++)
        for (var ay = gy - 1; ay <= gy + 1 && !hit; ay++) {
          var bucket = grid[ax + "," + ay];
          if (!bucket) continue;
          for (var bi = 0; bi < bucket.length; bi++) {
            var o = bucket[bi], ddx = o[0] - t.x, ddy = o[1] - t.y;
            if (ddx * ddx + ddy * ddy < LBL_MIN_DIST * LBL_MIN_DIST) { hit = true; break; }
          }
        }
      if (hit) continue;
      (grid[gx + "," + gy] || (grid[gx + "," + gy] = [])).push([t.x, t.y]);
      html += '<div class="city-lbl" data-key="' + esc(t.r.a2) + '" style="left:' + t.x + "px;top:" + t.y + 'px">' +
        esc(t.r.name) + '<span class="cc">' + fmt(t.v) + "</span></div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".city-lbl");
    for (var m = 0; m < els.length; m++) {
      els[m].addEventListener("click", function () { focusRow(rowById[this.getAttribute("data-key")], null); });
    }
  }
  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  // ---------- 榜单与统计 ----------
  function buildBrandFilter() {
    var el = document.getElementById("brand-filter");
    var brands = DATA.brands.slice(0, 8);
    if (brands.indexOf(brand) < 0) brands.unshift(brand);
    el.innerHTML = brands.map(function (b) {
      return '<button class="brand-chip' + (b === brand ? " active" : "") + '" data-brand="' + esc(b) + '">' + esc(brandCN(b)) + "</button>";
    }).join("");
    var btns = el.querySelectorAll(".brand-chip");
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () {
      setBrand(this.getAttribute("data-brand"));
    });
  }
  function buildLegend() {
    var el = document.getElementById("legend");
    el.innerHTML = STOPS.map(function (s) {
      return '<div class="legend-row"><i style="background:' + s.c + '"></i><span>' + s.l + "</span></div>";
    }).join("") + '<div class="legend-row"><i style="background:' + NO_DATA + '"></i><span>无数据</span></div>';
  }
  function matchRow(r, kw) {
    if (!kw) return true;
    var q = kw.toLowerCase();
    return (r.name || "").toLowerCase().indexOf(q) >= 0 ||
      (r.en || "").toLowerCase().indexOf(q) >= 0 ||
      (r.a2 || "").toLowerCase() === q.toLowerCase();
  }
  function buildList() {
    var list = document.getElementById("city-list");
    var items = rows.filter(function (r) { return matchRow(r, searchKw); });
    items.sort(function (a, b) {
      var av = shareOf(a.a2, brand, mi), bv = shareOf(b.a2, brand, mi);
      var as = isSmall(a.a2) ? 1 : 0, bs = isSmall(b.a2) ? 1 : 0;
      if (as !== bs) return as - bs;
      return (bv == null ? -1 : bv) - (av == null ? -1 : av) || a.name.localeCompare(b.name, "zh");
    });
    if (!items.length) list.innerHTML = '<div class="list-empty">没有匹配的国家</div>';
    else {
      list.innerHTML = items.map(function (r, i) {
        var v = shareOf(r.a2, brand, mi);
        return '<button class="city-item" data-key="' + esc(r.a2) + '" style="border-left-color:' + colorFor(v) + '">' +
          '<div class="ci-top"><span class="ci-name"><span class="ci-rank">' + (i + 1) + "</span>" + esc(r.name) + "</span>" +
          '<span class="ci-count">' + fmt(v) + "</span></div>" +
          '<div class="ci-meta">' + esc(r.en || "") + " · " + esc(r.a2) +
          (isSmall(r.a2) ? ' · <span class="small-flag">样本小</span>' : "") + "</div></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () {
      focusRow(rowById[this.getAttribute("data-key")], this);
    });
    document.getElementById("list-count").textContent = "共 " + items.length + " 个国家/地区 · 按 " + brandCN(brand) + "份额降序";
  }
  function updateStats() {
    var covered = 0, topIso = null, topV = -1;
    for (var i = 0; i < rows.length; i++) {
      var v = shareOf(rows[i].a2, brand, mi);
      if (v != null) { covered++; if (v > topV) { topV = v; topIso = rows[i].a2; } }
    }
    document.getElementById("stat-countries").textContent = covered;
    document.getElementById("stat-global").textContent = fmt(worldShare(brand, mi));
    document.getElementById("stat-global-label").textContent = brandCN(brand) + "全球";
    document.getElementById("stat-top").textContent = topIso ? fmt(topV) : "—";
    document.getElementById("stat-month").textContent = DATA.months[mi] ? monthLabel(DATA.months[mi]).replace("年", ".").replace("月", "") : "—";
  }
  function focusRow(r, btn) {
    if (!r) return;
    var c = asArray(r.center);
    if (c.length < 2 || !isFinite(c[0])) return;
    if (isMobile) {
      var sp = document.getElementById("side-panel");
      sp.classList.add("collapsed");
      document.getElementById("drawer-handle").setAttribute("aria-expanded", "false");
    }
    if (btn) {
      var old = document.querySelectorAll(".city-item.is-selected");
      for (var k = 0; k < old.length; k++) old[k].classList.remove("is-selected");
      btn.classList.add("is-selected");
    }
    map.flyTo({ center: c, zoom: Math.max(map.getZoom(), 3.6), speed: 1.2, curve: 1.4 });
    map.once("moveend", function () {
      var f = null;
      try {
        var fs = map.queryRenderedFeatures(map.project(c), { layers: ["country-fill"] });
        f = fs.length ? fs[0] : null;
      } catch (e) {}
      showPopup(r, c, f ? f.id : null); pinned = true; writeHash();
    });
  }

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search"), searchResult = document.getElementById("searchResult");
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var hits = rows.filter(function (r) { return matchRow(r, q); }).slice(0, 20);
    if (!hits.length) { searchResult.innerHTML = '<li class="empty">无匹配国家</li>'; searchResult.classList.add("has-hits"); return; }
    searchResult.innerHTML = hits.map(function (r) {
      return '<li data-key="' + esc(r.a2) + '"><span>' + esc(r.name) +
        (r.en && r.en !== r.name ? " <em>" + esc(r.en) + "</em>" : "") + "</span>" +
        '<span class="tag">' + fmt(shareOf(r.a2, brand, mi)) + "</span></li>";
    }).join("");
    searchResult.classList.add("has-hits");
  }
  searchInput.addEventListener("input", function () { searchKw = this.value.trim(); renderSearch(searchKw); buildList(); });
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { var first = searchResult.querySelector("li[data-key]"); if (first) first.click(); }
  });
  searchResult.addEventListener("click", function (e) {
    var li = e.target.closest("li[data-key]"); if (!li) return;
    var r = rowById[li.getAttribute("data-key")];
    searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); searchInput.value = ""; searchKw = "";
    buildList(); focusRow(r, null);
  });

  // ---------- 时间轴 ----------
  function parseMonth(k) {
    var p = String(k || "").trim().split(/\s+/);
    return { y: parseInt(p[1], 10), m: MONTHNUM[p[0]] || 1 };
  }
  function buildTimeline() {
    var slider = document.getElementById("tl-slider");
    slider.max = String(DATA.months.length - 1);
    slider.value = String(mi);
    var first = parseMonth(DATA.months[0]), last = parseMonth(DATA.months[DATA.months.length - 1]);
    document.getElementById("tl-scale").innerHTML = "<span>" + first.y + "." + first.m + "</span><span>" + last.y + "." + last.m + "</span>";
    slider.addEventListener("input", function () { setMonth(parseInt(this.value, 10)); });
  }
  function updateTimeline() {
    document.getElementById("tl-year").textContent = monthLabel(DATA.months[mi]);
    document.getElementById("tl-cum").innerHTML = esc(brandCN(brand)) + "全球 <b>" + fmt(worldShare(brand, mi)) + "</b>";
    document.getElementById("tl-slider").value = String(mi);
  }

  // ---------- 核心：品牌 / 月份切换 ----------
  function refreshMap() {
    if (!geo || !DATA) return;
    var src = map.getSource("countries");
    if (!src) return;
    var fc = { type: "FeatureCollection", features: [] };
    for (var i = 0; i < geo.features.length; i++) {
      var f = geo.features[i], a2 = f.properties && f.properties.a2;
      var v = shareOf(a2, brand, mi);
      f.properties.share = v == null ? -1 : v;
      fc.features.push(f);
    }
    src.setData(fc);
  }
  function refreshAll() {
    updateStats(); buildBrandFilter(); buildList(); updateTimeline();
    refreshMap(); requestLabelUpdate();
    if (popup && popupIso) {
      var r = rowById[popupIso];
      if (r) popup.setHTML(popupHTML(r));
    }
  }
  function setBrand(b) {
    if (!DATA || b === brand) return;
    brand = b;
    if (DATA.brands.indexOf(b) < 0) DATA.brands.unshift(b);
    refreshAll(); writeHash();
  }
  function setMonth(v) {
    if (!DATA || v < 0 || v >= DATA.months.length) return;
    mi = v; refreshAll(); writeHash();
  }
  function togglePlay() {
    var btn = document.getElementById("tl-play");
    if (playing) {
      clearInterval(playing); playing = null;
      btn.classList.remove("playing"); btn.textContent = "▶"; btn.setAttribute("aria-label", "播放月份变化");
      return;
    }
    btn.classList.add("playing"); btn.textContent = "❚❚"; btn.setAttribute("aria-label", "暂停月份变化");
    playing = setInterval(function () { setMonth((mi + 1) % DATA.months.length); }, 1400);
  }
  document.getElementById("tl-play").addEventListener("click", togglePlay);

  // ---------- 底图与叠加 ----------
  var optsBtn = document.getElementById("map-opts-btn"), optsPanel = document.getElementById("map-opts");
  optsBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = optsPanel.classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function (e) {
    if (optsPanel.classList.contains("open") && !optsPanel.contains(e.target)) {
      optsPanel.classList.remove("open"); optsBtn.setAttribute("aria-expanded", "false");
    }
  });
  function setVis(id, on) { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none"); }
  function setBasemap(mode) {
    setVis("esri-img", mode === "img"); setVis("esri-relief", mode === "vec");
    var opts = document.querySelectorAll(".bm-opt");
    for (var i = 0; i < opts.length; i++) { var r = opts[i].querySelector("input"); if (r) opts[i].classList.toggle("active", r.checked); }
  }
  var bmRadios = document.querySelectorAll('input[name="basemap"]');
  for (var bi = 0; bi < bmRadios.length; bi++) bmRadios[bi].addEventListener("change", function () { setBasemap(this.value); });
  function bindToggle(id, fn) {
    var btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleFill", function (on) { setVis("country-fill", on); setVis("country-line", on); setVis("country-outline", on); });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });

  // ---------- 目录开合 ----------
  var sidePanel = document.getElementById("side-panel"), drawerHandle = document.getElementById("drawer-handle");
  if (isMobile) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () {
    var c = sidePanel.classList.toggle("collapsed");
    this.setAttribute("aria-expanded", String(!c));
  });
  document.getElementById("panel-close").addEventListener("click", function () {
    sidePanel.classList.add("collapsed");
    drawerHandle.setAttribute("aria-expanded", "false");
  });
  document.getElementById("panel-open").addEventListener("click", function () {
    sidePanel.classList.remove("collapsed"); this.setAttribute("aria-expanded", "true");
  });

  // ---------- URL hash ----------
  function readHash() {
    var h = String(location.hash || "").replace(/^#/, ""), o = {};
    h.split("&").forEach(function (kv) { var a = kv.split("="); if (a.length === 2) { try { o[a[0]] = decodeURIComponent(a[1]); } catch (e) { o[a[0]] = a[1]; } } });
    return o;
  }
  function writeHash() {
    if (!DATA) return;
    var p = readHash();
    p.brand = brand; p.m = String(mi);
    if (popupIso) p.c = popupIso; else delete p.c;
    var s = Object.keys(p).map(function (k) { return k + "=" + encodeURIComponent(p[k]); }).join("&");
    try { history.replaceState(null, "", "#" + s); } catch (e) { location.hash = s; }
  }
  function applyHash() {
    if (!DATA) return;
    var p = readHash();
    if (p.brand && DATA.brands.indexOf(p.brand) >= 0) brand = p.brand;
    var m = parseInt(p.m, 10);
    if (!isNaN(m) && m >= 0 && m < DATA.months.length) mi = m;
    else mi = DATA.months.length - 1;
  }

  // ---------- 启动 ----------
  map.on("load", function () { bindCountryEvents(); });
  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);

  Promise.all([
    fetch("data/countries.geojson").then(function (r) { return r.json(); }),
    fetch("data/share.json").then(function (r) { return r.json(); })
  ]).then(function (res) {
    geo = res[0]; DATA = res[1];
    rows = geo.features.map(function (f) {
      var p = f.properties;
      return { a2: p.a2, name: p.name_zh || p.name, en: p.name, center: p.center };
    }).filter(function (r) { return r.a2 && r.name && r.a2 !== "AQ"; });
    for (var i = 0; i < rows.length; i++) rowById[rows[i].a2] = rows[i];
    applyHash();
    buildLegend(); buildTimeline(); refreshAll();
    var p = readHash();
    if (p.c && rowById[p.c]) {
      setTimeout(function () { focusRow(rowById[p.c], null); }, 500);
    }
  }).catch(function (e) {
    console.error("数据加载失败", e);
    document.getElementById("list-count").textContent = "数据加载失败，请检查网络后刷新";
  });
})();
