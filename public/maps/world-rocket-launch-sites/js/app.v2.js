/* 全球火箭发射基地分布图 · 互动逻辑
   主源：Space Stats「Orbital launches by launch sites」2026-10-31（46 座场、轨道级发射次数、首末次发射）
   补源：《2025 年世界航天发射活动总结》表 1（2025 年各场发射次数）
   坐标：WGS84 场区代表点，海上平台与空射起飞地取代表位置。
   构建脚本 _g/build_world_rocket_launch_sites.py。国界已切割反子午线，台湾并入中国。 */
(function () {
  "use strict";

  var CUM_STOPS = [
    [0, "#0b1421"], [1, "#14283a"], [2, "#1a4054"], [4, "#20606a"],
    [7, "#2a7d72"], [11, "#4a7a52"], [18, "#8a7a2c"], [30, "#c49a2a"], [45, "#e8c04e"]
  ];
  var NOW_STOPS = [
    [0, "#0b1421"], [1, "#1b3b4d"], [4, "#3d7a63"], [12, "#6ea070"], [30, "#a9a24a"]
  ];
  var STATUS_COLOR = { active: "#ffd76a", low: "#38bdf8", retired: "#9aa7b8" };
  var STATUS_TEXT = { active: "现役", low: "低频", retired: "停用" };

  function stopsExpr(stops, field) {
    var out = ["interpolate", ["linear"], ["coalesce", ["get", field], 0]];
    for (var i = 0; i < stops.length; i++) out.push(stops[i][0], stops[i][1]);
    return out;
  }

  var Y0 = 1957, Y1 = 2026, N = Y1 - Y0 + 1;
  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.15 : 1.5;
  var MIN_ZOOM = isMobile ? 0 : 1.5;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";

  function gridFC() {
    var lines = [
      { lat: 0, kind: "equator" }, { lat: 30, kind: "parallel" },
      { lat: -30, kind: "parallel" }, { lat: 60, kind: "parallel" }, { lat: -60, kind: "parallel" }
    ];
    return {
      type: "FeatureCollection",
      features: lines.map(function (l) {
        return {
          type: "Feature", properties: { kind: l.kind, lat: l.lat },
          geometry: { type: "LineString", coordinates: [[-179.9, l.lat], [179.9, l.lat]] }
        };
      })
    };
  }

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      esri_relief: { type: "raster", tiles: [ESRI_RELIEF], tileSize: 256, attribution: "Esri World Shaded Relief" },
      countries: { type: "geojson", data: "data/country-fills.geojson" },
      grid: { type: "geojson", data: gridFC() },
      sites: { type: "geojson", data: "data/sites.geojson", promoteId: "id" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0a111d" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.8, "raster-brightness-max": 0.55, "raster-saturation": -0.55 } },
      { id: "esri-relief", type: "raster", source: "esri_relief", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.8 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": stopsExpr(CUM_STOPS, "c69"),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.5, 0.6, 4.5, 0.38, 7.0, 0]
        } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#7f95ad", "line-width": 0.6, "line-opacity": 0.45 } },
      { id: "country-champion-line", type: "line", source: "countries",
        filter: ["==", ["get", "k"], ""],
        paint: { "line-color": "#ffd76a", "line-width": 1.6, "line-opacity": 0.9 } },
      { id: "grid-parallel", type: "line", source: "grid",
        filter: ["==", ["get", "kind"], "parallel"],
        paint: { "line-color": "#7f95ad", "line-width": 0.7, "line-opacity": 0.24, "line-dasharray": [2, 3] } },
      { id: "grid-equator", type: "line", source: "grid",
        filter: ["==", ["get", "kind"], "equator"],
        paint: { "line-color": "#e8b84b", "line-width": 1.1, "line-opacity": 0.55, "line-dasharray": [3, 2] } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [10, 26] : [-6, 25],
    zoom: INIT_ZOOM, minZoom: MIN_ZOOM, maxZoom: 12,
    /* 全球取景：开世界副本，否则 center 经度被锁在 ±34°，横向拖不动；
       标注层已按 s.lng + k*360（k=-1..1）投影三个副本。 */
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
  var sites = [], years = [], countries = [];
  var byId = {}, sitesFC = null, countryRaw = null;
  var viewIdx = N - 1, mode = "cum", statusFilter = "all", countryFilter = "all", latFilter = "all";
  var searchKw = "", labelOn = true, gridOn = true, rafPending = false;
  var popup = null, popupId = null, pinned = false, playing = false, playTimer = null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fmt(n) { return String(n == null ? 0 : n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }
  function ed() { return years[viewIdx] || {}; }
  function siteOf(id) { return byId[id] || null; }
  function currentYear() { return Y0 + viewIdx; }
  function listValue(s) { return mode === "cum" ? s.launches : (s.n2025 || 0); }
  function absLat(s) { return Math.abs(s.lat); }
  function latBand(s) { var a = absLat(s); return a < 30 ? "低纬" : a < 60 ? "中纬" : "高纬"; }
  function shortName(s) {
    return s.name.replace(/(航天发射场|卫星发射中心|太空军基地|宇宙空间观测所|航天发射中心|宇宙中心|航天中心|航天港|海上发射区|发射区|发射中心|飞行基地|空军基地|海上平台|航天基地|发射场|靶场|机场|基地|环礁)$/, "") || s.name;
  }

  // ---------- 详情卡 ----------
  function sitePopupHTML(s) {
    var a = absLat(s);
    var rows = "";
    rows += row("国家 / 地区", esc(s.country) + " · " + esc(s.cont));
    rows += row("运行状态", '<span style="color:' + STATUS_COLOR[s.status] + '">' + STATUS_TEXT[s.status] + "</span>" +
      (s.status !== "active" ? "（最近轨道发射 " + s.lastYear + " 年）" : ""));
    rows += row("累计轨道发射", fmt(s.launches) + " 次 · 截至 2026-10-31");
    rows += row("2025 年发射", s.n2025 ? s.n2025 + " 次" : "无公开记录");
    rows += row("首次轨道发射", esc(s.firstDate));
    rows += row("最近轨道发射", esc(s.lastDate));
    rows += row("纬度", Math.abs(s.lat).toFixed(2) + "° " + (s.lat >= 0 ? "N" : "S") + " · " + latBand(s));
    rows += row("最小轨道倾角", "约 " + Math.round(a) + "°（不额外变轨时，顺行发射可直接达到的下限）");
    rows += row("主要火箭", esc(s.rockets));
    if (s.note) rows += '<tr><td colspan="2" style="padding-top:8px;border-top:1px solid var(--border);color:#cbd5e1">' + esc(s.note) + "</td></tr>";
    return '<div class="pop" style="--c:' + STATUS_COLOR[s.status] + '">' +
      "<h3>" + esc(s.name) + ' <span style="font-size:11px;color:var(--text-muted)">' + esc(s.nameEn) + "</span> " +
      '<span class="era-tag gold">' + fmt(s.launches) + " 次</span></h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="note">发射次数为轨道级任务，不含亚轨道试飞。坐标取场区代表点；海上平台与空射起飞地取代表位置。</div>' +
      "</div>";
  }

  function validLngLat(v) {
    if (!v) return null;
    if (Array.isArray(v) && v.length >= 2 && isFinite(v[0]) && isFinite(v[1])) return { lng: v[0], lat: v[1] };
    return (isFinite(v.lng) && isFinite(v.lat)) ? v : null;
  }
  function showPopup(s, lngLat, html) {
    var ll = validLngLat(lngLat) || map.getCenter();
    if (popup && popupId === s.id) { popup.setLngLat(ll); return; }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 12, closeButton: true, closeOnClick: false,
      className: "wc-popup", maxWidth: "340px" })
      .setLngLat(ll).setHTML(html || sitePopupHTML(s)).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    popupId = s.id;
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupId = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popup && pinned) removePopup(); });

  function setHover(id, on) {
    if (map.getSource("sites")) map.setFeatureState({ source: "sites", id: id }, { hover: on });
  }

  function bindSiteEvents() {
    var hovered = null;
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["sites-ring"] });
      if (fs.length) {
        map.getCanvas().style.cursor = "pointer";
        var id = fs[0].properties.id;
        if (hovered !== id) {
          if (hovered != null) setHover(hovered, false);
          hovered = id;
          setHover(hovered, true);
        }
        if (!pinned && byId[id]) showPopup(byId[id], e.lngLat.toArray());
      } else {
        map.getCanvas().style.cursor = "";
        if (hovered != null) { setHover(hovered, false); hovered = null; }
        if (!pinned) removePopup();
      }
    });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["sites-ring", "sites-core"] });
      if (fs.length) {
        var id = fs[0].properties.id;
        if (!byId[id]) return;
        if (hovered != null && hovered !== id) setHover(hovered, false);
        hovered = id;
        setHover(hovered, true);
        showPopup(byId[id], e.lngLat.toArray());
        pinned = true;
      } else removePopup();
    });
  }

  // ---------- 场站标注 ----------
  var LBL_MIN_DIST = isMobile ? 58 : 82;
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom();
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 326 : 40;
    var cands = [];
    for (var i = 0; i < sites.length; i++) {
      var s = sites[i];
      if (s.firstYear > currentYear()) continue;
      var v = listValue(s);
      var weight = s.launches;
      var need = weight >= 500 ? 0.5 : weight >= 100 ? 1.3 : weight >= 30 ? 2.2 : 3.2;
      if (mode === "now" && !(s.n2025 > 0)) need += 0.7;
      if (isMobile) need += 0.6;
      if (z < need) continue;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([s.lng + k * 360, s.lat]);
        if (p.x < leftEdge || p.x > w - 64 || p.y < 86 || p.y > h - 54) continue;
        cands.push({ s: s, x: p.x, y: p.y, v: v });
      }
    }
    cands.sort(function (a, b) { return (b.v - a.v) || (b.s.launches - a.s.launches); });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 12 : 34;
    for (var c = 0; c < cands.length && n < MAX; c++) {
      var it = cands[c];
      var lx = (it.x - 52 < leftEdge) ? it.x + 52 : it.x;
      var gx = Math.floor(lx / LBL_MIN_DIST), gy = Math.floor(it.y / LBL_MIN_DIST), hit = false;
      for (var ax = gx - 1; ax <= gx + 1 && !hit; ax++)
        for (var ay = gy - 1; ay <= gy + 1 && !hit; ay++) {
          var bucket = grid[ax + "," + ay];
          if (!bucket) continue;
          for (var bi = 0; bi < bucket.length; bi++) {
            var o = bucket[bi], ddx = o[0] - lx, ddy = o[1] - it.y;
            if (ddx * ddx + ddy * ddy < LBL_MIN_DIST * LBL_MIN_DIST) { hit = true; break; }
          }
        }
      if (hit) continue;
      (grid[gx + "," + gy] || (grid[gx + "," + gy] = [])).push([lx, it.y]);
      var num = it.v > 0 ? '<span class="star">' + fmt(it.v) + "</span>" : "";
      html += '<div class="city-lbl' + (it.v > 0 ? " has-gold" : "") + '" data-code="' + esc(it.s.id) +
        '" style="left:' + lx + "px;top:" + it.y + 'px">' + esc(it.s.name) + num + "</div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".city-lbl");
    for (var m = 0; m < els.length; m++) {
      els[m].addEventListener("click", function () { focusSite(this.getAttribute("data-code"), null); });
    }
  }
  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  // ---------- 左侧目录 ----------
  function updateStats() {
    var e = ed();
    var opened = sites.filter(function (s) { return s.firstYear <= currentYear(); });
    var active = opened.filter(function (s) { return s.status === "active"; }).length;
    document.getElementById("stat-nations").textContent = e.total || 0;
    document.getElementById("stat-golds").textContent = fmt(opened.reduce(function (a, s) { return a + s.launches; }, 0));
    document.getElementById("stat-teams").textContent = active;
    document.getElementById("stat-year").textContent = currentYear();
    document.getElementById("stat-golds-label").textContent = "累计发射";
  }
  function buildLegend() {
    var el = document.getElementById("era-filter");
    var stops = mode === "cum" ? CUM_STOPS : NOW_STOPS;
    el.innerHTML = stops.map(function (s, i) {
      var label = i === 0 ? "0" : (i === stops.length - 1 ? "≥" + s[0] : String(s[0]));
      return '<span class="lg-item"><i style="background:' + s[1] + '"></i>' + label + "</span>";
    }).join("") + '<span class="lg-item lg-note">单位：次</span>';
  }
  function matchFilters(s) {
    if (s.firstYear > currentYear()) return false;
    if (mode === "now" && !(s.n2025 > 0)) return false;
    if (statusFilter !== "all" && s.status !== statusFilter) return false;
    if (countryFilter !== "all" && s.country !== countryFilter) return false;
    if (latFilter !== "all") {
      var a = absLat(s);
      if (latFilter === "low" && a >= 30) return false;
      if (latFilter === "mid" && (a < 30 || a >= 60)) return false;
      if (latFilter === "high" && a < 60) return false;
    }
    if (!searchKw) return true;
    var q = searchKw.toLowerCase();
    return s.name.indexOf(q) >= 0 || s.nameEn.toLowerCase().indexOf(q) >= 0 ||
      s.country.indexOf(q) >= 0 || s.rockets.toLowerCase().indexOf(q) >= 0 ||
      s.id.indexOf(q) >= 0;
  }
  function buildList() {
    var list = document.getElementById("city-list");
    var items = sites.filter(matchFilters);
    items.sort(function (a, b) {
      return listValue(b) - listValue(a) || b.launches - a.launches || a.name.localeCompare(b.name, "zh");
    });
    var newSet = {};
    var ns = ed().new || [];
    for (var c = 0; c < ns.length; c++) newSet[ns[c]] = 1;
    if (!items.length) list.innerHTML = '<div class="list-empty">没有匹配的发射场</div>';
    else {
      list.innerHTML = items.map(function (s, i) {
        var v = listValue(s);
        var num = v > 0 ? v + " 次" : "—";
        var meta2 = s.country + " · " + latBand(s) + " · " + STATUS_TEXT[s.status] +
          " · 启用 " + s.firstYear + (mode === "now" && s.n2025 ? " · 历史 " + fmt(s.launches) : "");
        var badge = newSet[s.id] ? " is-champ" : (i < 3 ? " is-top" : "");
        return '<button class="city-item' + badge + '" data-code="' + esc(s.id) + '">' +
          '<div class="ci-top"><span class="ci-rank">' + (i + 1) + "</span>" +
          '<span class="ci-name">' + esc(s.name) + "</span>" +
          '<span class="ci-count">' + num + "</span></div>" +
          '<div class="ci-meta">' + esc(meta2) + "</div></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i2 = 0; i2 < btns.length; i2++) btns[i2].addEventListener("click", function () { focusSite(this.dataset.code, this); });
    document.getElementById("panel-title").textContent =
      mode === "cum" ? "发射场目录 / 历史排行" : "发射场目录 / 2025 活跃";
    document.getElementById("list-count").textContent = "共 " + items.length + " 座场 · " + currentYear() + " 年口径";
  }
  function focusSite(id, btn) {
    var s = byId[id]; if (!s) return;
    if (window.matchMedia("(max-width: 760px)").matches) {
      sidePanel.classList.add("collapsed");
      document.getElementById("panel-open").setAttribute("aria-expanded", "false");
    }
    if (btn) {
      var old = document.querySelectorAll(".city-item.is-selected");
      for (var j = 0; j < old.length; j++) old[j].classList.remove("is-selected");
      btn.classList.add("is-selected");
    }
    var z = s.launches >= 100 ? 3.4 : s.launches >= 30 ? 4.2 : 5.2;
    map.flyTo({ center: [s.lng, s.lat], zoom: z, speed: 1.2, curve: 1.4 });
    map.once("moveend", function () { showPopup(s, [s.lng, s.lat]); pinned = true; });
  }

  // ---------- 图层重算 ----------
  function siteFilter() {
    var f = ["all", ["<=", ["get", "firstYear"], currentYear()]];
    if (mode === "now") f.push([">", ["coalesce", ["get", "n2025"], 0], 0]);
    if (statusFilter !== "all") f.push(["==", ["get", "status"], statusFilter]);
    if (countryFilter !== "all") f.push(["==", ["get", "country"], countryFilter]);
    if (latFilter !== "all") {
      var a = absLatFromFilter();
      f.push([">=", ["get", "absLat"], a[0]]);
      f.push(["<", ["get", "absLat"], a[1]]);
    }
    return f;
  }
  function absLatFromFilter() {
    return latFilter === "low" ? [0, 30] : latFilter === "mid" ? [30, 60] : [60, 91];
  }
  function bubbleRadius() {
    var field = mode === "cum" ? "launches" : "n2025";
    var sc = mode === "cum" ? 1 : 1.4;
    function band(k) {
      return ["+", k[0], ["*", k[1] * sc, ["sqrt", ["coalesce", ["get", field], 0]]]];
    }
    return ["interpolate", ["linear"], ["zoom"],
      1.4, band([2.6, 1.5]), 3, band([3.8, 2.4]), 6, band([5.2, 3.6]), 10, band([6.8, 5.4])];
  }
  function haloRadius() {
    var field = mode === "cum" ? "launches" : "n2025";
    var sc = mode === "cum" ? 1 : 1.4;
    function band(k) {
      return ["+", k[0], ["*", k[1] * sc, ["sqrt", ["coalesce", ["get", field], 0]]]];
    }
    return ["interpolate", ["linear"], ["zoom"],
      1.4, band([7, 3.2]), 3, band([9.5, 5.0]), 6, band([13, 7.6]), 10, band([17, 11.0])];
  }
  function statusColorExpr() {
    return ["match", ["get", "status"], "active", STATUS_COLOR.active, "low", STATUS_COLOR.low, STATUS_COLOR.retired];
  }
  function setCountryPaint() {
    if (map.getLayer("country-fill")) {
      map.setPaintProperty("country-fill", "fill-color", stopsExpr(mode === "cum" ? CUM_STOPS : NOW_STOPS, mode === "cum" ? "c" + viewIdx : "y25"));
      map.setPaintProperty("country-fill", "fill-opacity",
        ["interpolate", ["linear"], ["zoom"], 1.5, 0.6, 4.5, 0.38, 7.0, 0]);
    }
    var ks = [];
    var ns = ed().new || [];
    for (var i = 0; i < ns.length; i++) {
      var s = byId[ns[i]];
      if (s && s.k && ks.indexOf(s.k) < 0) ks.push(s.k);
    }
    if (map.getLayer("country-champion-line")) {
      map.setFilter("country-champion-line", ["in", ["get", "k"], ["literal", ks.length ? ks : ["#"]]]);
      map.setPaintProperty("country-champion-line", "line-width",
        ["interpolate", ["linear"], ["zoom"], 1.5, 1.6, 5, 2.6, 8, 4]);
    }
  }
  function applyEra() {
    setCountryPaint();
    var f = siteFilter();
    if (map.getLayer("sites-halo")) {
      map.setFilter("sites-halo", f);
      map.setPaintProperty("sites-halo", "circle-radius", haloRadius());
      map.setPaintProperty("sites-halo", "circle-color", statusColorExpr());
    }
    if (map.getLayer("sites-ring")) {
      map.setFilter("sites-ring", f);
      map.setPaintProperty("sites-ring", "circle-radius", bubbleRadius());
      map.setPaintProperty("sites-ring", "circle-stroke-color",
        ["case", ["boolean", ["feature-state", "hover"], false], "#ffffff", statusColorExpr()]);
    }
    if (map.getLayer("sites-core")) {
      map.setFilter("sites-core", f);
      map.setPaintProperty("sites-core", "circle-color",
        ["case", ["boolean", ["feature-state", "hover"], false], "#ffffff", statusColorExpr()]);
    }
    if (map.getLayer("sites-new")) {
      map.setFilter("sites-new", ["all", f, ["==", ["get", "firstYear"], currentYear()]]);
    }
    requestLabelUpdate();
  }

  function updateBanner() {
    var e = ed();
    if (!e) return;
    document.getElementById("cb-year").textContent = e.year;
    document.getElementById("cb-edition").textContent = "已启用 " + (e.total || 0) + " 座场";
    var ns = e.new || [];
    document.getElementById("cb-champion").textContent = ns.length
      ? ns.map(function (id) { var s = byId[id]; return s ? shortName(s) : id; }).join(" + ")
      : "无新增";
    document.getElementById("cb-detail").textContent = ns.length ? ns.length + " 座首射" : "沿用既有场区";
    var active = sites.filter(function (s) { return s.firstYear <= e.year && s.status === "active"; }).length;
    document.getElementById("cb-apps").textContent = active + " 座现役";
  }
  function updateTimelineUI() {
    var e = ed();
    if (!e) return;
    document.getElementById("tl-slider").value = viewIdx;
    document.getElementById("tl-year").textContent = e.year + " 年 · 已启用 " + (e.total || 0) + " 座";
    var tlCum = document.querySelector("#tl-cum b");
    if (tlCum) tlCum.textContent = (e.new || []).length ? (e.new || []).length + " 座" : "—";
    var noteEl = document.getElementById("era-note");
    if (!noteEl) {
      noteEl = document.createElement("div");
      noteEl.id = "era-note";
      noteEl.className = "era-note";
      document.body.appendChild(noteEl);
    }
    noteEl.textContent = "环大小 = 全场历史累计发射次数（截至 2026-10）；时间轴只控制该场是否已启用";
    noteEl.classList.add("on");
    updateBanner();
  }
  function onIdxChange() {
    viewIdx = Number(document.getElementById("tl-slider").value);
    applyEra(); buildList(); updateStats(); updateTimelineUI();
    if (popup && popupId && byId[popupId]) {
      if (byId[popupId].firstYear > currentYear()) removePopup();
      else popup.setHTML(sitePopupHTML(byId[popupId]));
    }
  }

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search");
  var searchResult = document.getElementById("searchResult");
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var ql = q.toLowerCase();
    searchResult.innerHTML = sites.filter(function (s) {
      return s.name.indexOf(q) >= 0 || s.nameEn.toLowerCase().indexOf(ql) >= 0 ||
        s.country.indexOf(q) >= 0 || s.rockets.toLowerCase().indexOf(ql) >= 0 || s.id.indexOf(ql) >= 0;
    }).slice(0, 20).map(function (s) {
      return '<li data-code="' + esc(s.id) + '"><span>' + esc(s.name) + "</span>" +
        '<span class="tag">' + fmt(s.launches) + " 次</span></li>";
    }).join("") || '<li class="empty">无匹配发射场</li>';
    searchResult.classList.add("has-hits");
  }
  searchInput.addEventListener("input", function () {
    searchKw = this.value.trim(); renderSearch(searchKw); buildList();
  });
  searchResult.addEventListener("click", function (e) {
    var li = e.target.closest("li"); if (!li || !li.dataset.code) return;
    var k = li.dataset.code;
    searchResult.innerHTML = ""; searchResult.classList.remove("has-hits");
    searchInput.value = ""; searchKw = ""; buildList();
    focusSite(k, null);
  });

  // ---------- 底图与叠加 ----------
  var optsBtn = document.getElementById("map-opts-btn"), optsPanel = document.getElementById("map-opts");
  function setOptsOpen(open) { optsPanel.classList.toggle("open", open); optsBtn.setAttribute("aria-expanded", String(open)); }
  optsBtn.addEventListener("click", function (e) { e.stopPropagation(); setOptsOpen(!optsPanel.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (optsPanel.classList.contains("open") && !optsPanel.contains(e.target)) setOptsOpen(false); });
  function setVis(id, on) { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none"); }
  function setBasemap(m) {
    setVis("esri-img", m === "img"); setVis("esri-relief", m === "vec");
    var opts = document.querySelectorAll(".bm-opt");
    for (var i = 0; i < opts.length; i++) { var r = opts[i].querySelector("input"); if (r) opts[i].classList.toggle("active", r.checked); }
  }
  var bmRadios = document.querySelectorAll('input[name="basemap"]');
  for (var bi = 0; bi < bmRadios.length; bi++) bmRadios[bi].addEventListener("change", function () { setBasemap(this.value); });
  var bmChecked = document.querySelector('input[name="basemap"]:checked');
  setBasemap(bmChecked ? bmChecked.value : "none");
  function bindToggle(id, fn) {
    var btn = document.getElementById(id); if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleProv", function (on) {
    setVis("country-fill", on); setVis("country-line", on); setVis("country-champion-line", on);
  });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });
  bindToggle("toggleGrid", function (on) { gridOn = on; setVis("grid-parallel", on); setVis("grid-equator", on); });

  var statusSel = document.getElementById("status-select");
  statusSel.innerHTML = '<option value="all">全部状态</option>' +
    '<option value="active">现役（25）</option><option value="low">低频（8）</option><option value="retired">停用（13）</option>';
  statusSel.addEventListener("change", function () { statusFilter = this.value; buildList(); applyEra(); });

  var countrySel = document.getElementById("country-select");
  function buildCountrySelect() {
    countrySel.innerHTML = '<option value="all">全部国家 / 地区（' + countries.length + "）</option>" +
      countries.map(function (c) {
        return '<option value="' + esc(c.name) + '">' + esc(c.name) + "（" + c.sites + "）</option>";
      }).join("");
    countrySel.addEventListener("change", function () { countryFilter = this.value; buildList(); applyEra(); });
  }
  var latSel = document.getElementById("lat-select");
  latSel.addEventListener("change", function () { latFilter = this.value; buildList(); applyEra(); });

  // 目录开合
  var sidePanel = document.getElementById("side-panel");
  var drawerHandle = document.getElementById("drawer-handle");
  if (isMobile) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () { var c = sidePanel.classList.toggle("collapsed"); this.setAttribute("aria-expanded", String(!c)); });
  document.getElementById("panel-close").addEventListener("click", function () { sidePanel.classList.add("collapsed"); document.getElementById("panel-open").setAttribute("aria-expanded", "false"); });
  document.getElementById("panel-open").addEventListener("click", function () { sidePanel.classList.remove("collapsed"); this.setAttribute("aria-expanded", "true"); });

  // 口径切换
  var modeSeg = document.getElementById("mode-seg");
  modeSeg.addEventListener("click", function (e) {
    var btn = e.target.closest(".mode-btn"); if (!btn || btn.dataset.mode === mode) return;
    mode = btn.dataset.mode;
    var all = modeSeg.querySelectorAll(".mode-btn");
    for (var i = 0; i < all.length; i++) all[i].classList.toggle("active", all[i] === btn);
    buildLegend(); buildList(); updateStats(); applyEra();
  });

  // 时间轴播放
  var tlSlider = document.getElementById("tl-slider"), tlPlay = document.getElementById("tl-play");
  tlSlider.addEventListener("input", onIdxChange);
  function stopPlay() { playing = false; if (playTimer) clearInterval(playTimer); playTimer = null; tlPlay.classList.remove("playing"); tlPlay.textContent = "▶"; }
  function startPlay() {
    if (viewIdx >= years.length - 1) { viewIdx = 0; tlSlider.value = 0; onIdxChange(); }
    playing = true; tlPlay.classList.add("playing"); tlPlay.textContent = "⏸";
    playTimer = setInterval(function () {
      if (viewIdx >= years.length - 1) { stopPlay(); return; }
      viewIdx++; tlSlider.value = viewIdx; onIdxChange();
    }, 180);
  }
  tlPlay.addEventListener("click", function () { if (playing) stopPlay(); else startPlay(); });

  // ---------- 启动 ----------
  function applyY25() {
    if (!countryRaw || !countries.length) return;
    var y25 = {};
    for (var i = 0; i < countries.length; i++) y25[countries[i].name] = countries[i].n2025;
    for (var j = 0; j < countryRaw.features.length; j++) {
      countryRaw.features[j].properties.y25 = y25[countryRaw.features[j].properties.name_zh] || 0;
    }
    if (map.getSource("countries")) map.getSource("countries").setData(countryRaw);
  }
  function refreshUI() {
    if (!sites.length || !years.length) return;
    tlSlider.min = 0; tlSlider.max = years.length - 1; tlSlider.value = viewIdx;
    updateStats(); buildLegend(); buildCountrySelect(); buildList(); updateTimelineUI();
    applyY25(); setCountryPaint(); applyEra();
  }

  map.on("load", function () {
    map.addLayer({
      id: "sites-halo", type: "circle", source: "sites",
      paint: { "circle-radius": 12, "circle-color": "#ffd76a", "circle-opacity": 0.14, "circle-blur": 0.9 }
    });
    map.addLayer({
      id: "sites-ring", type: "circle", source: "sites",
      paint: {
        "circle-radius": 8,
        "circle-color": "rgba(0,0,0,0)",
        "circle-stroke-width": ["case", ["boolean", ["feature-state", "hover"], false], 3.4, 1.7],
        "circle-stroke-color": "#ffffff",
        "circle-stroke-opacity": ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.82]
      }
    });
    map.addLayer({
      id: "sites-core", type: "circle", source: "sites",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.4, 1.4, 4, 2.1, 8, 3.4],
        "circle-color": "#ffd76a", "circle-opacity": 0.95,
        "circle-stroke-color": "rgba(6,12,22,0.85)", "circle-stroke-width": 0.6
      }
    });
    map.addLayer({
      id: "sites-new", type: "circle", source: "sites", filter: ["==", ["get", "firstYear"], -1],
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.4, 12, 4, 18, 8, 26],
        "circle-color": "rgba(0,0,0,0)", "circle-stroke-width": 1.2,
        "circle-stroke-color": "#f97316", "circle-stroke-opacity": 0.9
      }
    });
    map.on("mouseleave", "sites-ring", function () { map.getCanvas().style.cursor = ""; });
    bindSiteEvents();
    applyEra();
    requestLabelUpdate();
  });

  fetch("data/sites.json").then(function (r) { return r.json(); }).then(function (d) {
    sites = d.sites; years = d.years; countries = d.countries;
    byId = {};
    for (var i = 0; i < sites.length; i++) byId[sites[i].id] = sites[i];
    refreshUI();
  }).catch(function (e) { console.error("sites.json 加载失败", e); });

  fetch("data/sites.geojson").then(function (r) { return r.json(); }).then(function (fc) {
    sitesFC = fc;
    for (var i = 0; i < fc.features.length; i++) {
      var p = fc.features[i].properties;
      p.absLat = Math.abs(p.lat);
    }
    if (map.getSource("sites")) map.getSource("sites").setData(fc);
    applyEra(); requestLabelUpdate();
  }).catch(function (e) { console.error("sites.geojson 加载失败", e); });

  fetch("data/country-fills.geojson").then(function (r) { return r.json(); }).then(function (geo) {
    countryRaw = geo;
    applyY25();
    if (map.getSource("countries")) map.getSource("countries").setData(geo);
    applyEra();
  }).catch(function (e) { console.error("country-fills 载入失败", e); });

  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
