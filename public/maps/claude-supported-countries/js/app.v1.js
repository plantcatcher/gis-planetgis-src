/* Claude 可用性地图 · 互动逻辑
   口径：Anthropic《Supported Regions Policy》2026-11-12 生效。
   四色填色 = 官方支持 / 不支持 / 附条件 / 未单列。
   警示环与标注只画不支持与附条件国家。坐标 WGS84，不转 GCJ-02。
   合规：国界底本台湾已并入中国。 */
(function () {
  "use strict";

  var STATUS = {
    supported:   { color: "#0f4a47", line: "#2dd4bf", label: "官方支持", bg: "rgba(45,212,191,.18)" },
    unsupported: { color: "#651426", line: "#fb7185", label: "官方不支持", bg: "rgba(251,113,133,.18)" },
    partial:     { color: "#6b4310", line: "#fbbf24", label: "附条件支持", bg: "rgba(251,191,36,.18)" },
    unknown:     { color: "#273449", line: "#94a3b8", label: "未单列", bg: "rgba(148,163,184,.18)" }
  };
  function st(k) { return STATUS[k] || STATUS.unknown; }

  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.15 : 1.5;
  var MIN_ZOOM = isMobile ? 0 : 1.5;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";
  function fillColorExpr() {
    return ["match", ["get", "claudeStatus"],
      "supported", STATUS.supported.color,
      "unsupported", STATUS.unsupported.color,
      "partial", STATUS.partial.color,
      "unknown", STATUS.unknown.color,
      STATUS.unknown.color];
  }
  function ringColorExpr(key) {
    return ["match", ["get", "claudeStatus"],
      "unsupported", STATUS.unsupported[key],
      "partial", STATUS.partial[key],
      STATUS.unknown[key]];
  }
  function radiusExpr(rows) {
    return ["interpolate", ["linear"], ["zoom"],
      0, rows[0], 1.5, rows[1], 3, rows[2], 5, rows[3], 8, rows[4]];
  }

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      esri_relief: { type: "raster", tiles: [ESRI_RELIEF], tileSize: 256, attribution: "Esri World Shaded Relief" },
      countries: { type: "geojson", data: "data/countries.geojson" },
      markers: { type: "geojson", data: "data/markers.geojson" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#080d18" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.88, "raster-brightness-max": 0.58, "raster-saturation": -0.42 } },
      { id: "esri-relief", type: "raster", source: "esri_relief", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.82 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": fillColorExpr(),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.5, 0.94, 4.5, 0.62, 7, 0.22]
        }
      },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#8fa3b8", "line-width": 0.65, "line-opacity": 0.48 } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [150, 25] : [-20, 20],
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
  var meta = {}, legend = {}, countries = [], byName = {};
  var statusFilter = "all", searchKw = "";
  var labelOn = true, rafPending = false;
  var popup = null, popupName = null, pinned = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }

  // ---------- 详情卡 ----------
  function popupHTML(p) {
    var key = p.claudeStatus || "unknown";
    var s = st(key);
    var rows = "";
    rows += row("政策状态", s.label);
    rows += row("官方口径", esc(p.claudeNote || "见官方名单"));
    rows += row("封号风险", esc(p.claudeRisk || s.label));
    return '<div class="pop" style="--c:' + s.line + '">' +
      "<h3>" + esc(p.claudeNameZh || p.name || "未命名") +
      '<span class="era-tag" style="background:' + s.line + '">' + s.label + "</span></h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="note">口径为 Anthropic 官方支持地区政策，不是网络可达性。身份核验、账号行为同样触发风控。2026-11-12 生效。</div>' +
      "</div>";
  }
  function showPopup(props, lngLat) {
    if (!lngLat || !isFinite(lngLat[0]) || !isFinite(lngLat[1])) lngLat = map.getCenter().toArray();
    if (popup && popupName === props.name) { popup.setLngLat(lngLat); return; }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 14, closeButton: true, closeOnClick: false,
      className: "rk-popup", maxWidth: "340px" })
      .setLngLat(lngLat).setHTML(popupHTML(props)).addTo(map);
    popup.on("close", function () { popup = null; popupName = null; pinned = false; });
    popupName = props.name;
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupName = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popup && pinned) removePopup(); });

  function bindMapEvents() {
    var layers = ["country-fill", "marker-core", "marker-ring"];
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: layers });
      map.getCanvas().style.cursor = fs.length ? "pointer" : "";
    });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: layers });
      if (!fs.length) { removePopup(); return; }
      var p = fs[0].properties;
      if (p && p.claudeStatus) { showPopup(p, e.lngLat.toArray()); pinned = true; }
    });
  }

  // ---------- 高风险标注（世界副本 k=-1..1 投影 + 碰撞避让） ----------
  var LBL_MIN_DIST = isMobile ? 62 : 88;
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 320 : 40;
    var cands = [];
    for (var i = 0; i < countries.length; i++) {
      var c = countries[i];
      if (c.status !== "unsupported" && c.status !== "partial") continue;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([c.lng + k * 360, c.lat]);
        if (p.x < leftEdge || p.x > w - 46 || p.y < 34 || p.y > h - 56) continue;
        cands.push({ c: c, x: p.x, y: p.y });
      }
    }
    // 关键国家优先占位，避免中国被邻近国家挤掉
    var PRIORITY = { China: 0, Russia: 1, "North Korea": 2, Iran: 3, Ukraine: 4,
      Belarus: 5, Syria: 6, Myanmar: 7, Afghanistan: 8, Yemen: 9,
      Cuba: 10, Venezuela: 11, Kosovo: 12 };
    function prio(n) { return PRIORITY[n] == null ? 99 : PRIORITY[n]; }
    cands.sort(function (a, b) { return prio(a.c.name) - prio(b.c.name) || a.c.nameZh.localeCompare(b.c.nameZh, "zh"); });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 12 : 26;
    for (var q = 0; q < cands.length && n < MAX; q++) {
      var t = cands[q];
      var lx = (t.x - 46 < leftEdge) ? t.x + 46 : t.x;
      var gx = Math.floor(lx / LBL_MIN_DIST), gy = Math.floor(t.y / LBL_MIN_DIST), hit = false;
      for (var ax = gx - 1; ax <= gx + 1 && !hit; ax++)
        for (var ay = gy - 1; ay <= gy + 1 && !hit; ay++) {
          var bucket = grid[ax + "," + ay];
          if (!bucket) continue;
          for (var bi = 0; bi < bucket.length; bi++) {
            var o = bucket[bi], ddx = o[0] - lx, ddy = o[1] - t.y;
            if (ddx * ddx + ddy * ddy < LBL_MIN_DIST * LBL_MIN_DIST) { hit = true; break; }
          }
        }
      if (hit) continue;
      (grid[gx + "," + gy] || (grid[gx + "," + gy] = [])).push([lx, t.y]);
      html += '<div class="risk-lbl' + (t.c.status === "partial" ? " is-partial" : "") +
        '" data-name="' + esc(t.c.name) + '" style="left:' + lx + "px;top:" + t.y + 'px">' +
        esc(t.c.nameZh) + "</div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".risk-lbl");
    for (var m = 0; m < els.length; m++) {
      els[m].addEventListener("click", function () { focusCountry(this.getAttribute("data-name"), null); });
    }
  }
  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  // ---------- 目录 ----------
  function updateStats() {
    var c = meta.counts || {};
    document.getElementById("stat-supported").textContent = c.supported || 0;
    document.getElementById("stat-unsupported").textContent = c.unsupported || 0;
    document.getElementById("stat-partial").textContent = c.partial || 0;
    document.getElementById("stat-unknown").textContent = c.unknown || 0;
  }
  function buildList() {
    var list = document.getElementById("city-list"), kw = searchKw.toLowerCase();
    var items = countries.filter(function (c) {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (!kw) return true;
      return (c.nameZh + " " + c.name).toLowerCase().indexOf(kw) >= 0;
    });
    if (!items.length) {
      list.innerHTML = '<div class="list-empty">没有匹配的国家 / 地区</div>';
    } else {
      list.innerHTML = items.map(function (c) {
        var s = st(c.status);
        return '<button class="city-item" data-name="' + esc(c.name) + '" style="--sc:' + s.line + ';--sbg:' + s.bg + '">' +
          '<div class="ci-top"><span class="ci-name">' + esc(c.nameZh) + "</span>" +
          '<span class="ci-badge">' + s.label + "</span></div>" +
          '<div class="ci-meta">' + esc(c.note) + "</div></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () {
      focusCountry(this.dataset.name, this);
    });
    document.getElementById("list-count").textContent = "共 " + items.length + " 个国家 / 地区 · 国界底本 " + (meta.sceneCount || 176) + " 面";
  }
  function focusCountry(name, btn) {
    var c = byName[name];
    if (!c) return;
    if (isMobile) {
      document.getElementById("side-panel").classList.add("collapsed");
      document.getElementById("drawer-handle").setAttribute("aria-expanded", "false");
    }
    if (btn) {
      var old = document.querySelectorAll(".city-item.is-selected");
      for (var k = 0; k < old.length; k++) old[k].classList.remove("is-selected");
      btn.classList.add("is-selected");
    }
    map.flyTo({ center: [c.lng, c.lat], zoom: Math.max(map.getZoom(), 3.4), speed: 1.2, curve: 1.4 });
    map.once("moveend", function () {
      var p = {
        name: c.name, claudeNameZh: c.nameZh, claudeStatus: c.status,
        claudeNote: c.note, claudeRisk: c.risk
      };
      showPopup(p, [c.lng, c.lat]);
      pinned = true;
    });
  }

  var filterBox = document.getElementById("status-filter");
  filterBox.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-status]");
    if (!b) return;
    statusFilter = b.getAttribute("data-status");
    var all = filterBox.querySelectorAll("button");
    for (var i = 0; i < all.length; i++) all[i].classList.toggle("active", all[i] === b);
    buildList();
  });

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search"), searchResult = document.getElementById("searchResult");
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var hits = countries.filter(function (c) {
      return (c.nameZh + " " + c.name).toLowerCase().indexOf(q.toLowerCase()) >= 0;
    }).slice(0, 14);
    if (!hits.length) {
      searchResult.innerHTML = '<li class="empty">无匹配国家 / 地区</li>';
      searchResult.classList.add("has-hits"); return;
    }
    searchResult.innerHTML = hits.map(function (c) {
      var s = st(c.status);
      return '<li data-name="' + esc(c.name) + '"><span>' + esc(c.nameZh) + "</span>" +
        '<span class="tag" style="background:' + s.bg + ";color:" + s.line + '">' + s.label + "</span></li>";
    }).join("");
    searchResult.classList.add("has-hits");
  }
  searchInput.addEventListener("input", function () {
    searchKw = this.value.trim(); renderSearch(searchKw); buildList();
  });
  searchResult.addEventListener("click", function (e) {
    var li = e.target.closest("li[data-name]");
    if (!li) return;
    var name = li.dataset.name;
    searchResult.innerHTML = ""; searchResult.classList.remove("has-hits");
    searchInput.value = ""; searchKw = ""; buildList();
    focusCountry(name, null);
  });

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
    for (var i = 0; i < opts.length; i++) {
      var r = opts[i].querySelector("input");
      if (r) opts[i].classList.toggle("active", r.checked);
    }
  }
  var bmRadios = document.querySelectorAll('input[name="basemap"]');
  for (var bi = 0; bi < bmRadios.length; bi++) bmRadios[bi].addEventListener("change", function () { setBasemap(this.value); });
  setBasemap("none");
  function bindToggle(id, fn) {
    var btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleFill", function (on) { setVis("country-fill", on); });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });
  bindToggle("toggleMarker", function (on) {
    setVis("marker-glow", on); setVis("marker-ring", on); setVis("marker-core", on);
  });

  // ---------- 目录开合 ----------
  var sidePanel = document.getElementById("side-panel"), drawerHandle = document.getElementById("drawer-handle");
  if (isMobile) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () {
    var c = sidePanel.classList.toggle("collapsed");
    this.setAttribute("aria-expanded", String(!c));
  });
  document.getElementById("panel-close").addEventListener("click", function () {
    sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false");
  });
  document.getElementById("panel-open").addEventListener("click", function () {
    sidePanel.classList.remove("collapsed"); drawerHandle.setAttribute("aria-expanded", "true");
  });

  // ---------- 启动 ----------
  function refreshUI() {
    updateStats(); buildList(); requestLabelUpdate();
  }
  map.on("load", function () {
    bindMapEvents();
    map.addLayer({
      id: "marker-glow", type: "circle", source: "markers",
      paint: {
        "circle-radius": radiusExpr([7, 10, 14, 19, 26]),
        "circle-color": ringColorExpr("line"),
        "circle-opacity": 0.16, "circle-blur": 1
      }
    });
    map.addLayer({
      id: "marker-ring", type: "circle", source: "markers",
      paint: {
        "circle-radius": radiusExpr([4, 5.6, 7.4, 10, 13.5]),
        "circle-color": "rgba(0,0,0,0)",
        "circle-stroke-width": ["interpolate", ["linear"], ["zoom"], 0, 1.6, 1.5, 2.2, 3, 2.4, 5, 2.8, 8, 3.2],
        "circle-stroke-color": ringColorExpr("line"), "circle-stroke-opacity": 0.95
      }
    });
    map.addLayer({
      id: "marker-core", type: "circle", source: "markers",
      paint: {
        "circle-radius": radiusExpr([1.4, 1.8, 2.3, 3.1, 4.2]),
        "circle-color": ringColorExpr("line"),
        "circle-stroke-width": 0.6, "circle-stroke-color": "rgba(8,13,24,.9)", "circle-opacity": 1
      }
    });
    requestLabelUpdate();
  });
  fetch("data/countries.json").then(function (r) { return r.json(); }).then(function (d) {
    meta = d.meta || {}; legend = d.legend || {}; countries = d.countries || [];
    for (var i = 0; i < countries.length; i++) byName[countries[i].name] = countries[i];
    refreshUI();
  }).catch(function (e) { console.error("countries.json 加载失败", e); });
  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
