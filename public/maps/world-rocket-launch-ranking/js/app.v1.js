/* 2025 全球火箭发射国家排名图 */
(function () {
  "use strict";

  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.85 : 1.6;
  var MIN_ZOOM = isMobile ? 0.8 : 1;

  var LAYOUT = {
    none: { opacity: 0 },
    img: { opacity: 0.82 },
    vec: { opacity: 0.8 }
  };

  var stopsLaunch = [0, "#0b1220", 1, "#123044", 2, "#155e75", 5, "#0891b2",
    17, "#f59e0b", 93, "#ffd76a", 198, "#fff0b3"];
  var stopsMass = [0, "#0b1220", 1, "#123044", 3, "#155e75", 15, "#0891b2",
    60, "#f59e0b", 318, "#ffd76a", 2818, "#fff0b3"];

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: {
        type: "raster", tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
        tileSize: 256, attribution: "Esri"
      },
      esri_relief: {
        type: "raster", tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}"],
        tileSize: 256, attribution: "Esri"
      },
      countries: { type: "geojson", data: "data/country-fills.geojson" },
      points: { type: "geojson", data: { type: "FeatureCollection", features: [] } }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0a1018" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.82, "raster-brightness-max": 0.55, "raster-saturation": -0.55 } },
      { id: "esri-relief", type: "raster", source: "esri_relief", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.8 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": ["interpolate", ["linear"], ["get", "rl"]].concat(stopsLaunch),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.2, 0.62, 4.5, 0.38, 7, 0]
        } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#7f95ad", "line-width": 0.6, "line-opacity": 0.45 } },
      { id: "rank-halo", type: "circle", source: "points",
        paint: {
          "circle-radius": ["interpolate", ["linear"], ["get", "val"], 0, 10, 1, 14, 5, 20, 17, 30, 93, 66, 198, 96],
          "circle-color": "#ffd76a", "circle-opacity": 0.08, "circle-blur": 0.8
        } },
      { id: "rank-ring", type: "circle", source: "points",
        paint: {
          "circle-radius": ["interpolate", ["linear"], ["get", "val"], 0, 6, 1, 9, 5, 14, 17, 22, 93, 52, 198, 78],
          "circle-color": "rgba(0,0,0,0)", "circle-stroke-width": 1.8,
          "circle-stroke-color": "#ffd76a", "circle-stroke-opacity": 0.9
        } },
      { id: "rank-core", type: "circle", source: "points",
        paint: {
          "circle-radius": 4.2, "circle-color": "#ffe9a8",
          "circle-stroke-width": 1, "circle-stroke-color": "#0a1018"
        } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [70, 26] : [-6, 25],
    zoom: INIT_ZOOM, minZoom: MIN_ZOOM, maxZoom: 12,
    /* 全球取景必须开世界副本，否则横向拖动被锁在 ±34° */
    renderWorldCopies: true, attributionControl: false
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");
  window.__map = map;

  var labelsEl = document.createElement("div");
  labelsEl.id = "labels";
  map.getContainer().appendChild(labelsEl);

  var byId = {}, items = [], meta = {}, mode = "launch", continent = "all", searchKw = "";
  var popup = null, rafPending = false, showFill = true, labelOn = true;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fmt(n) { return String(n == null ? 0 : n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function val(c) { return mode === "launch" ? c.launches : c.mass; }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }
  function unit() { return mode === "launch" ? " 次" : " 吨"; }
  function rankOf(c) { return mode === "launch" ? c.launchRank : c.massRank; }
  function validLngLat(ll) {
    return Array.isArray(ll) && ll.length >= 2 && isFinite(ll[0]) && isFinite(ll[1]) ? ll : null;
  }

  function popupHTML(c) {
    var rows = "";
    rows += row("所属大洲", esc(c.continent));
    rows += row("2025 发射次数", fmt(c.launches) + " 次 · 全球第 " + c.launchRank + " · 占 " + c.launchShare + "%");
    rows += row("2025 入轨质量", fmt(c.mass) + " 吨 · 全球第 " + c.massRank + " · 占 " + c.massShare + "%" +
      (c.estimated ? '<span class="ci-est"> · 读图估算</span>' : ""));
    rows += row("单次平均载荷", c.avgMass + " 吨 / 次");
    rows += row("英文", esc(c.en));
    rows += row("说明", esc(c.note));
    return '<div class="pop" style="--c:#ffd76a">' +
      "<h3>" + esc(c.name) + ' <span style="font-size:11px;color:var(--text-muted)">' + esc(c.en) +
      '</span> <span class="era-tag pioneer">#' + rankOf(c) + " · " + fmt(val(c)) + unit() + "</span></h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="note">口径：2025 自然年 · 按火箭研制国归并。质量为入轨载荷，不是火箭起飞质量。</div></div>';
  }

  function showPopup(c, ll) {
    var at = validLngLat(ll) || [c.lng, c.lat];
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 18, maxWidth: "340px", closeButton: true,
      closeOnClick: false, className: "wc-popup" })
      .setLngLat(at).setHTML(popupHTML(c)).addTo(map);
  }

  function matched(c) {
    if (continent !== "all" && c.continent !== continent) return false;
    if (!searchKw) return true;
    var hay = (c.name + " " + c.en + " " + c.continent).toLowerCase();
    return hay.indexOf(searchKw.toLowerCase()) >= 0;
  }

  function buildList() {
    var list = document.getElementById("city-list");
    var arr = items.filter(matched);
    arr.sort(function (a, b) { return val(b) - val(a) || a.name.localeCompare(b.name, "zh"); });
    var max = arr.length ? val(arr[0]) : 1;
    if (!arr.length) {
      list.innerHTML = '<div class="list-empty">没有匹配的国家</div>';
    } else {
      list.innerHTML = arr.map(function (c, i) {
        var other = mode === "launch" ? (c.mass + " 吨") : (c.launches + " 次");
        var meta2 = c.continent + " · 另一指标 " + other + " · 排名 #" +
          (mode === "launch" ? c.massRank : c.launchRank) +
          (c.estimated ? " · 质量为估算" : "");
        var pct = Math.max(4, Math.round(val(c) * 100 / max));
        var cls = "city-item" + (i === 0 ? " is-champ" : (i < 3 ? " is-top" : ""));
        return '<button class="' + cls + '" data-code="' + esc(c.id) + '">' +
          '<div class="ci-top"><span class="ci-rank">' + (i + 1) + "</span>" +
          '<span class="ci-name">' + esc(c.name) + "</span>" +
          '<span class="ci-count">' + fmt(val(c)) + unit() + "</span></div>" +
          '<div class="ci-meta">' + esc(meta2) + "</div>" +
          '<div class="ci-bar"><i style="width:' + pct + '%"></i></div></button>';
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () { focusCountry(this.getAttribute("data-code"), this); });
    }
    document.getElementById("panel-title").textContent =
      "国家排名 / " + (mode === "launch" ? "发射次数" : "入轨质量");
    document.getElementById("list-count").textContent =
      "共 " + arr.length + " 个国家与地区 · 2025 年口径";
  }

  function updateBanner() {
    var arr = items.slice().sort(function (a, b) { return val(b) - val(a); });
    var sum3 = arr.slice(0, 3).reduce(function (s, c) { return s + val(c); }, 0);
    var total = mode === "launch" ? meta.totalLaunches : meta.totalMass;
    document.getElementById("cb-edition").textContent =
      (mode === "launch" ? "发射次数榜首" : "入轨质量榜首") + "：" + arr[0].name + " " + fmt(val(arr[0])) + unit();
    document.getElementById("cb-second").textContent = arr[1].name + " " + fmt(val(arr[1])) + unit();
    document.getElementById("cb-detail").textContent =
      "前三合计占全球 " + (sum3 * 100 / total).toFixed(1) + "%";
    document.getElementById("cb-apps").textContent = fmt(total) + unit();
  }

  function focusCountry(id, btn) {
    var c = byId[id];
    if (!c) return;
    var btns = document.querySelectorAll("#city-list .city-item");
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle("is-selected", btns[i] === btn);
    map.flyTo({ center: [c.lng, c.lat], zoom: Math.max(map.getZoom(), isMobile ? 2.2 : 3), speed: 1.1, curve: 1.3 });
    showPopup(c, [c.lng, c.lat]);
  }

  function setPaint() {
    if (!map.getLayer("country-fill")) return;
    var key = mode === "launch" ? "rl" : "rm";
    var stops = mode === "launch" ? stopsLaunch : stopsMass;
    map.setPaintProperty("country-fill", "fill-color",
      ["interpolate", ["linear"], ["get", key]].concat(stops));
    var radius = mode === "launch"
      ? [0, 9, 1, 13, 5, 19, 17, 29, 93, 64, 198, 94]
      : [0, 7, 1, 11, 3, 15, 15, 23, 60, 36, 318, 72, 2818, 110];
    var k = isMobile ? 0.85 : 1;
    var scaled = [];
    for (var i = 0; i < radius.length; i += 2) scaled.push(radius[i], radius[i + 1] * k);
    var exprHalo = ["interpolate", ["linear"], ["get", "val"]].concat(scaled);
    map.setPaintProperty("rank-halo", "circle-radius", exprHalo);
    var ring = [];
    for (var j = 0; j < scaled.length; j += 2) ring.push(scaled[j], Math.max(5, scaled[j + 1] * 0.78));
    map.setPaintProperty("rank-ring", "circle-radius", ["interpolate", ["linear"], ["get", "val"]].concat(ring));
  }

  function updatePoints() {
    var fc = { type: "FeatureCollection", features: items.map(function (c) {
      return { type: "Feature", geometry: { type: "Point", coordinates: [c.lng, c.lat] },
        properties: { id: c.id, name: c.name, val: val(c), launch: c.launches, mass: c.mass,
          lr: c.launchRank, mr: c.massRank } };
    }) };
    var src = map.getSource("points");
    if (src) src.setData(fc);
  }

  function updateLabels() {
    if (!labelOn || !items.length) { labelsEl.innerHTML = ""; return; }
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 326 : 40;
    var collapsed = document.getElementById("side-panel").classList.contains("collapsed");
    var bottomEdge = isMobile ? (collapsed ? h - 110 : Math.min(h * 0.30, 260)) : h - 54;
    var z = map.getZoom();
    var arr = items.slice().sort(function (a, b) { return val(b) - val(a); }).slice(0, isMobile ? 8 : 12);
    var html = "", used = [];
    for (var i = 0; i < arr.length; i++) {
      var c = arr[i];
      for (var k = -1; k <= 1; k++) {
        var p = map.project([c.lng + k * 360, c.lat]);
        if (p.x < leftEdge || p.x > w - 90 || p.y < 96 || p.y > bottomEdge) continue;
        var clash = false;
        for (var u = 0; u < used.length; u++) {
          var dx = used[u][0] - p.x, dy = used[u][1] - p.y;
          if (dx * dx + dy * dy < (isMobile ? 46 : 68) * (isMobile ? 46 : 68)) { clash = true; break; }
        }
        if (clash) continue;
        used.push([p.x, p.y]);
        html += '<div class="city-lbl' + (i < 2 ? " has-gold" : "") + '" data-code="' + esc(c.id) +
          '" style="left:' + p.x + 'px;top:' + p.y + 'px">' + esc(c.name) +
          '<span class="star">' + fmt(val(c)) + "</span></div>";
        break;
      }
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".city-lbl");
    for (var m = 0; m < els.length; m++) {
      els[m].addEventListener("click", function () { focusCountry(this.getAttribute("data-code"), null); });
    }
  }
  function requestLabels() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { updateLabels(); rafPending = false; });
  }

  // ---------- 交互 ----------
  var sidePanel = document.getElementById("side-panel");
  var drawerHandle = document.getElementById("drawer-handle");
  if (isMobile) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () {
    var c = sidePanel.classList.toggle("collapsed");
    this.setAttribute("aria-expanded", String(!c));
    requestLabels();
  });
  document.getElementById("panel-close").addEventListener("click", function () {
    sidePanel.classList.add("collapsed");
    document.getElementById("panel-open").setAttribute("aria-expanded", "false");
    requestLabels();
  });
  document.getElementById("panel-open").addEventListener("click", function () {
    sidePanel.classList.remove("collapsed");
    this.setAttribute("aria-expanded", "true");
    requestLabels();
  });

  var modeSeg = document.getElementById("mode-seg");
  modeSeg.addEventListener("click", function (e) {
    var btn = e.target.closest(".mode-btn");
    if (!btn || btn.dataset.mode === mode) return;
    mode = btn.dataset.mode;
    var all = modeSeg.querySelectorAll(".mode-btn");
    for (var i = 0; i < all.length; i++) all[i].classList.toggle("active", all[i] === btn);
    buildList(); updateBanner(); setPaint(); updatePoints(); requestLabels();
  });

  document.getElementById("continent-select").addEventListener("change", function () {
    continent = this.value; buildList();
  });

  var searchInput = document.getElementById("search");
  var searchResult = document.getElementById("searchResult");
  searchInput.addEventListener("input", function () {
    searchKw = this.value.trim();
    if (!searchKw) { searchResult.innerHTML = ""; buildList(); return; }
    var arr = items.filter(matched).slice(0, 8);
    searchResult.innerHTML = arr.map(function (c) {
      return '<li data-code="' + esc(c.id) + '"><b>' + esc(c.name) + "</b><span>" +
        esc(c.en) + " · " + fmt(c.launches) + " 次 / " + fmt(c.mass) + " 吨</span></li>";
    }).join("") || '<li class="sr-empty">无匹配结果</li>';
    buildList();
  });
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      var li = searchResult.querySelector("li[data-code]");
      if (li) { focusCountry(li.getAttribute("data-code"), null); searchResult.innerHTML = ""; }
    } else if (e.key === "Escape") {
      searchInput.value = ""; searchKw = ""; searchResult.innerHTML = ""; buildList();
    }
  });
  searchResult.addEventListener("click", function (e) {
    var li = e.target.closest("li[data-code]");
    if (!li) return;
    focusCountry(li.getAttribute("data-code"), null);
    searchResult.innerHTML = "";
  });

  var optsBtn = document.getElementById("map-opts-btn");
  var opts = document.getElementById("map-opts");
  optsBtn.addEventListener("click", function () {
    var open = opts.classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function (e) {
    if (!opts.contains(e.target) && e.target !== optsBtn && !optsBtn.contains(e.target)) {
      opts.classList.remove("open"); optsBtn.setAttribute("aria-expanded", "false");
    }
  });
  var radios = document.querySelectorAll('input[name="basemap"]');
  for (var r = 0; r < radios.length; r++) {
    radios[r].addEventListener("change", function () {
      var v = this.value;
      map.setLayoutProperty("esri-img", "visibility", v === "img" ? "visible" : "none");
      map.setLayoutProperty("esri-relief", "visibility", v === "vec" ? "visible" : "none");
      map.setPaintProperty("country-fill", "fill-opacity",
        ["interpolate", ["linear"], ["zoom"], 1.2, v === "none" ? 0.62 : 0.48, 4.5, 0.34, 7, 0]);
    });
  }
  document.getElementById("toggleProv").addEventListener("click", function () {
    showFill = !showFill;
    this.setAttribute("aria-pressed", String(showFill));
    map.setLayoutProperty("country-fill", "visibility", showFill ? "visible" : "none");
    map.setLayoutProperty("country-line", "visibility", showFill ? "visible" : "none");
  });
  document.getElementById("toggleLabel").addEventListener("click", function () {
    labelOn = !labelOn;
    this.setAttribute("aria-pressed", String(labelOn));
    updateLabels();
  });

  map.on("load", function () {
    fetch("data/countries.json").then(function (r) { return r.json(); }).then(function (d) {
      meta = d.meta || {};
      items = d.countries || [];
      byId = {};
      for (var i = 0; i < items.length; i++) byId[items[i].id] = items[i];
      document.getElementById("stat-total").textContent = fmt(meta.totalLaunches);
      document.getElementById("stat-mass").textContent = fmt(meta.totalMass);
      buildList(); updateBanner(); updatePoints(); setPaint(); requestLabels();
    }).catch(function (e) { console.error("排名数据载入失败", e); });
  });

  map.on("click", "rank-core", function (e) {
    var f = e.features && e.features[0];
    if (!f) return;
    var c = byId[f.properties.id];
    if (c) showPopup(c, e.lngLat.toArray());
  });
  map.on("click", "rank-ring", function (e) {
    var f = e.features && e.features[0];
    if (!f) return;
    var c = byId[f.properties.id];
    if (c) showPopup(c, e.lngLat.toArray());
  });
  map.on("click", "country-fill", function (e) {
    var f = e.features && e.features[0];
    if (!f) return;
    var c = byId[f.properties.rid];
    if (c) showPopup(c, e.lngLat.toArray());
  });
  map.on("mouseenter", "rank-core", function () { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", "rank-core", function () { map.getCanvas().style.cursor = ""; });
  map.on("move", requestLabels);
  map.on("moveend", requestLabels);
  map.on("zoomend", requestLabels);
  map.on("resize", requestLabels);
})();
