/* Steam 全球流量亮度图 · 互动逻辑
   数据：Steam 官方统计快照 2026-12-17
     - bright-points.geojson：从 global_traffic.png 提取亮点，0.6° 网格聚类，n=原始像素数(1-9)
     - countries.geojson：World 底图 + Steam 近 7 天下载字节/速率（港澳台并入中国）
   口径：亮点=过去 24h 至少一次 Steam 下载活动的位置，不等于在线人数/玩家数。
   投影：官方 PNG 用等距圆柱，反算经纬度后由 MapLibre 以 Web Mercator 渲染。 */
(function () {
  "use strict";

  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.55 : 1.35;
  var MIN_ZOOM = isMobile ? 0.3 : 1.0;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var STEAM = "#b6e34a";

  /* 下载量色阶（PB / 7 天）：低档贴近背景，头部进荧光绿 */
  /* 国家填色刻意压暗：面积大国不铺高饱和色，避免盖过亮点（本图主角是亮点密度） */
  var BANDS = [
    { lo: 100,   label: "≥ 100 PB",    color: "#4a6b2e" },
    { lo: 30,    label: "30—100 PB",   color: "#3f5c2b" },
    { lo: 10,    label: "10—30 PB",    color: "#354d28" },
    { lo: 3,     label: "3—10 PB",     color: "#2c3f25" },
    { lo: 1,     label: "1—3 PB",      color: "#253322" },
    { lo: 0.1,   label: "0.1—1 PB",    color: "#202b20" },
    { lo: 0.001, label: "< 0.1 PB",    color: "#1b2420" }
  ];
  var C_NONE = "#131b1c";

  function bandOf(v) {
    v = Number(v) || 0;
    for (var i = 0; i < BANDS.length; i++) if (v >= BANDS[i].lo) return BANDS[i];
    return null;
  }
  function fillExpr() {
    var e = ["step", ["coalesce", ["get", "bytesPB"], -1], C_NONE];
    for (var i = BANDS.length - 1; i >= 0; i--) e.push(BANDS[i].lo, BANDS[i].color);
    return e;
  }

  /* 亮点半径：zoom 只作顶层 interpolate 输入，n 权重分档乘在每档输出上 */
  function radiusExpr(mul) {
    var m = mul || 1;
    var byN = function (r) {
      return ["interpolate", ["linear"], ["coalesce", ["get", "n"], 1],
        1, r[0] * m, 3, r[1] * m, 6, r[2] * m, 9, r[3] * m];
    };
    return ["interpolate", ["linear"], ["zoom"],
      0, byN([0.7, 1.0, 1.4, 1.8]), 1.5, byN([1.0, 1.5, 2.1, 2.7]),
      3, byN([1.8, 2.7, 3.8, 4.8]), 5, byN([3.2, 4.8, 6.8, 8.6])];
  }

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      countries: { type: "geojson", data: "data/countries.geojson" },
      bright: { type: "geojson", data: "data/bright-points.geojson" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0b1214" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.55, "raster-brightness-max": 0.5, "raster-saturation": -0.5 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: { "fill-color": fillExpr(),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.2, 0.5, 4.5, 0.34, 7.0, 0] } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#44544a", "line-width": 0.5, "line-opacity": 0.35 } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [20, 22] : [18, 20],
    zoom: INIT_ZOOM, minZoom: MIN_ZOOM, maxZoom: 12,
    renderWorldCopies: true, attributionControl: false
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");
  map.setPadding({ top: isMobile ? 74 : 120, left: isMobile ? 0 : 316, right: 0, bottom: isMobile ? 80 : 46 });
  window.__map = map;

  var labelsEl = document.getElementById("labels");

  // ---------- 状态 ----------
  var countries = [], byKey = {}, meta = {};
  var searchKw = "";
  var labelOn = true, rafPending = false, popup = null, popupId = null, pinned = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function fmtPB(v) {
    if (v == null || v < 0) return "—";
    if (v >= 1000) return (v / 1000).toFixed(2) + " EB";
    if (v >= 10) return v.toFixed(1) + " PB";
    if (v >= 1) return v.toFixed(2) + " PB";
    return (v * 1000).toFixed(0) + " TB";
  }
  function fmtMbps(v) {
    if (v == null || v < 0) return "—";
    if (v >= 1000) return (v / 1000).toFixed(2) + " Gbps";
    return v.toFixed(1) + " Mbps";
  }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }

  // ---------- 详情卡 ----------
  function countryPopupHTML(t) {
    var v = t.bytesPB, band = bandOf(v);
    var col = band ? band.color : STEAM;
    var rows = "";
    rows += row("7 天下载量", '<span class="vnum">' + (v >= 0 ? fmtPB(v) : "无数据") + "</span>");
    if (v >= 0) {
      rows += row("全球排名", "第 " + t.rank + " 位（共 " + meta.countryCount + " 个国家/地区）");
      rows += row("平均下载速率", fmtMbps(t.mbps));
      rows += row("占全球流量", (v / meta.totalBytesPB * 100).toFixed(2) + "%");
    }
    if (t.merged) rows += row("口径合并", "港澳台数据已并入中国");
    var note = '<div class="note">下载量=最近 7 天经 CDN 下发的字节数；<strong>不等于在线人数、玩家数或销量</strong>。' +
      '美国与中国的海量下载也包含大量更新与首次下载流量。</div>';
    return '<div class="pop" style="--c:' + col + '">' +
      "<h3>" + esc(t.name) + " <span style='font-size:11px;font-weight:400;color:#84979a'>" + esc(t.nameEn) + "</span></h3>" +
      '<div class="tagline">ISO3 · ' + esc(t.iso3 || "—") + "</div>" +
      '<table class="kv">' + rows + "</table>" + note + "</div>";
  }
  function brightPopupHTML(n) {
    return '<div class="pop">' +
      "<h3> Steam 下载活动亮点</h3>" +
      '<div class="tagline">0.6° 网格 · 原始亮点像素 ' + n + " 个</div>" +
      '<table class="kv">' +
      row("含义", "过去 24h 内至少一次 Steam 下载活动") +
      row("位置精度", "网格中心，约 60 km") +
      "</table>" +
      '<div class="note">南极科考站、远洋船舶、朝鲜等零星亮点<strong>都真实存在</strong>，' +
      "但只代表一次下载活动，不能推断玩家数量。</div></div>";
  }

  function validLngLat(v) {
    if (!v) return null;
    if (Array.isArray(v) && v.length >= 2 && isFinite(v[0]) && isFinite(v[1])) return { lng: v[0], lat: v[1] };
    return (isFinite(v.lng) && isFinite(v.lat)) ? v : null;
  }
  function showPopup(id, lngLat, html) {
    var ll = validLngLat(lngLat) || map.getCenter();
    if (popup && popupId === id) { popup.setLngLat(ll); popup.setHTML(html); return; }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 0, anchor: "center", closeButton: true, closeOnClick: false,
      className: "sb-popup", maxWidth: "300px" }).setLngLat(ll).setHTML(html).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    popupId = id;
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupId = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") removePopup(); });

  // ---------- 地图交互 ----------
  function hitCountry(e) {
    var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
    for (var i = 0; i < fs.length; i++) {
      var k = fs[i].properties.iso3;
      if (k && byKey[k]) return byKey[k];
    }
    return null;
  }
  function hitBright(e) {
    var fs = map.queryRenderedFeatures(e.point, { layers: ["bright-core"] });
    return fs.length ? fs[0] : null;
  }
  function bindMapEvents() {
    map.on("mousemove", function (e) {
      var t = hitCountry(e), b = t ? null : hitBright(e);
      map.getCanvas().style.cursor = (t || b) ? "pointer" : "";
      if (isMobile) return;
      if (t && !pinned) showPopup("c:" + t.iso3, e.lngLat.toArray(), countryPopupHTML(t));
      else if (b && !pinned) {
        var p = b.geometry.coordinates;
        showPopup("b:" + p.join(","), e.lngLat.toArray(), brightPopupHTML(b.properties.n));
      } else if (!t && !b && !pinned) removePopup();
    });
    map.on("click", function (e) {
      var t = hitCountry(e), b = t ? null : hitBright(e);
      if (t) { showPopup("c:" + t.iso3, e.lngLat.toArray(), countryPopupHTML(t)); pinned = true; }
      else if (b) {
        var p = b.geometry.coordinates;
        showPopup("b:" + p.join(","), e.lngLat.toArray(), brightPopupHTML(b.properties.n)); pinned = true;
      } else removePopup();
    });
    map.on("mouseleave", function () { map.getCanvas().style.cursor = ""; });
  }

  // ---------- 标注 ----------
  var LBL_MIN_DIST = isMobile ? 54 : 80;
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom();
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 326 : 40;
    var cands = [];
    for (var i = 0; i < countries.length; i++) {
      var t = countries[i];
      if (!t.center || t.bytesPB < 3) continue;
      var need = t.bytesPB >= 30 ? 1.1 : 2.2;
      if (isMobile) need -= 0.8;
      if (z < need) continue;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([t.center[0] + k * 360, t.center[1]]);
        if (p.x < leftEdge || p.x > w - 60 || p.y < 116 || p.y > h - 40) continue;
        cands.push({ t: t, x: p.x, y: p.y });
      }
    }
    cands.sort(function (a, b) { return b.t.bytesPB - a.t.bytesPB; });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 12 : 34;
    for (var c = 0; c < cands.length && n < MAX; c++) {
      var it = cands[c];
      var lx = it.x;
      var gx = Math.floor(lx / LBL_MIN_DIST), gy = Math.floor(it.y / LBL_MIN_DIST), hitG = false;
      for (var ax = gx - 1; ax <= gx + 1 && !hitG; ax++)
        for (var ay = gy - 1; ay <= gy + 1 && !hitG; ay++) {
          var bucket = grid[ax + "," + ay];
          if (!bucket) continue;
          for (var bi = 0; bi < bucket.length; bi++) {
            var ddx = bucket[bi][0] - lx, ddy = bucket[bi][1] - it.y;
            if (ddx * ddx + ddy * ddy < LBL_MIN_DIST * LBL_MIN_DIST) { hitG = true; break; }
          }
        }
      if (hitG) continue;
      (grid[gx + "," + gy] || (grid[gx + "," + gy] = [])).push([lx, it.y]);
      html += '<div class="city-lbl" data-code="' + esc(it.t.iso3) + '" style="left:' + lx + "px;top:" + it.y + 'px">' +
        esc(it.t.name) + '<span class="cc">' + fmtPB(it.t.bytesPB) + "</span></div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".city-lbl");
    for (var m = 0; m < els.length; m++) {
      els[m].addEventListener("click", function () { focusCountry(this.getAttribute("data-code"), null); });
    }
  }
  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  // ---------- 榜单 ----------
  function groupOf(t) {
    if (t.bytesPB < 0) return "none";
    var b = bandOf(t.bytesPB);
    return b ? String(b.lo) : "none";
  }
  function matches(t) {
    if (!searchKw) return true;
    var q = searchKw.toLowerCase();
    return t.name.indexOf(searchKw) >= 0 || (t.nameEn || "").toLowerCase().indexOf(q) >= 0 ||
      (t.iso3 || "").toLowerCase() === q;
  }
  function buildList() {
    var list = document.getElementById("city-list");
    var html = "", total = 0;
    var groups = BANDS.map(function (b) { return { k: String(b.lo), label: b.label, color: b.color }; });
    groups.push({ k: "none", label: "无数据 / 0 B", color: C_NONE });
    groups.forEach(function (g) {
      var items = countries.filter(function (t) { return matches(t) && groupOf(t) === g.k; });
      if (!items.length) return;
      items.sort(function (a, b) { return b.bytesPB - a.bytesPB; });
      total += items.length;
      html += '<div class="grp-head"><b>' + g.label + '</b><span class="gh-n">' + items.length + " 国</span></div>";
      items.forEach(function (t, i) {
        html += '<button class="city-item' + (t.bytesPB >= 30 ? " is-dev" : "") + '" data-code="' + esc(t.iso3) + '">' +
          '<div class="ci-top"><span class="ci-rank">' + (t.rank || "—") + "</span>" +
          '<span class="ci-name">' + esc(t.name) + "</span>" +
          '<span class="ci-val">' + fmtPB(t.bytesPB) + "</span></div>" +
          '<div class="ci-meta"><span>' + esc(t.nameEn || "—") + "</span>" +
          '<span class="ci-tag">' + (t.mbps >= 0 ? fmtMbps(t.mbps) : "—") + "</span></div></button>";
      });
    });
    list.innerHTML = html || '<div class="list-empty">没有匹配的国家</div>';
    var btns = list.querySelectorAll(".city-item");
    for (var i2 = 0; i2 < btns.length; i2++) {
      btns[i2].addEventListener("click", function () { focusCountry(this.dataset.code, this); });
    }
    document.getElementById("list-count").textContent =
      "共 " + total + " 国 · 单位：PB / 7 天" + (total !== countries.length ? "（已筛选）" : "");
  }

  function focusCountry(k, btn) {
    var t = byKey[k]; if (!t) return;
    if (window.matchMedia("(max-width: 760px)").matches) {
      document.getElementById("side-panel").classList.add("collapsed");
    }
    if (btn) {
      var old = document.querySelectorAll(".city-item.is-selected");
      for (var j = 0; j < old.length; j++) old[j].classList.remove("is-selected");
      btn.classList.add("is-selected");
    }
    map.flyTo({ center: t.center || [0, 0], zoom: 3.0, speed: 1.2, curve: 1.4 });
    map.once("moveend", function () {
      showPopup("c:" + t.iso3, t.center || map.getCenter(), countryPopupHTML(t)); pinned = true;
    });
  }

  // ---------- 统计 / 图例 / 横幅 ----------
  function updateStats() {
    document.getElementById("stat-bright").textContent = fmt(meta.clusteredPoints || 0);
    document.getElementById("stat-country").textContent = meta.countryCount || 0;
    document.getElementById("stat-px").textContent = fmt(meta.rawBrightPixels || 0);
  }
  function buildLegend() {
    document.getElementById("era-filter").innerHTML = BANDS.map(function (b) {
      return '<span class="lg-item"><i style="background:' + b.color + '"></i>' + b.label + "</span>";
    }).join("") + '<span class="lg-item"><i style="background:' + C_NONE + '"></i>无数据</span>';
  }
  function updateBanner() {
    var top = (meta.tops && meta.tops[0]) || { name: "—", bytesPB: 0 };
    var second = (meta.tops && meta.tops[1]) || { name: "—", bytesPB: 0 };
    document.getElementById("cb-total").textContent = fmtPB(meta.totalBytesPB);
    document.getElementById("cb-champion").textContent = top.name + " " + fmtPB(top.bytesPB) + " · " + second.name + " " + fmtPB(second.bytesPB);
    document.getElementById("cb-detail").textContent = "覆盖 " + meta.countryCount + " 国/地区";
    document.getElementById("cb-apps").textContent = fmt(meta.rawBrightPixels || 0) + " 个亮点";
  }

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search");
  var searchResult = document.getElementById("searchResult");
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var lq = q.toLowerCase();
    var hits = countries.filter(function (t) {
      return t.name.indexOf(q) >= 0 || (t.nameEn || "").toLowerCase().indexOf(lq) >= 0 ||
        (t.iso3 || "").toLowerCase() === lq;
    }).slice(0, 20);
    if (!hits.length) {
      searchResult.innerHTML = '<li class="empty">无匹配国家</li>';
      searchResult.classList.add("has-hits"); return;
    }
    searchResult.innerHTML = hits.map(function (t) {
      return '<li data-code="' + esc(t.iso3) + '"><span>' + esc(t.name) + "</span>" +
        '<span class="tag">' + fmtPB(t.bytesPB) + "</span></li>";
    }).join("");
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
    focusCountry(k, null);
  });

  // ---------- 底图 / 图层开关 ----------
  var optsBtn = document.getElementById("map-opts-btn"), optsPanel = document.getElementById("map-opts-panel");
  optsBtn.addEventListener("click", function (e) { e.stopPropagation(); optsPanel.classList.toggle("open"); });
  document.addEventListener("click", function (e) { if (optsPanel.classList.contains("open") && !optsPanel.contains(e.target)) optsPanel.classList.remove("open"); });
  function setVis(id, on) { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none"); }
  function setBasemap(m) {
    setVis("esri-img", m === "img");
    var opts = document.querySelectorAll(".bm-opt");
    for (var i = 0; i < opts.length; i++) opts[i].classList.toggle("active", opts[i].querySelector("input").checked);
  }
  var bmRadios = document.querySelectorAll('input[name="basemap"]');
  for (var bi = 0; bi < bmRadios.length; bi++) bmRadios[bi].addEventListener("change", function () { setBasemap(this.value); });
  setBasemap("dark");

  function bindToggle(id, fn) {
    var btn = document.getElementById(id); if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleBright", function (on) {
    setVis("bright-halo", on); setVis("bright-core", on);
  });
  bindToggle("toggleFill", function (on) { setVis("country-fill", on); setVis("country-line", on); });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });

  // 目录开合
  var sidePanel = document.getElementById("side-panel");
  var drawerHandle = document.getElementById("drawer-handle");
  if (isMobile) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () { var c = sidePanel.classList.toggle("collapsed"); this.setAttribute("aria-expanded", String(!c)); });
  document.getElementById("panel-close").addEventListener("click", function () { sidePanel.classList.add("collapsed"); });
  document.getElementById("panel-open").addEventListener("click", function () { sidePanel.classList.remove("collapsed"); });

  // ---------- 启动 ----------
  map.on("load", function () {
    map.addLayer({
      id: "bright-halo", type: "circle", source: "bright",
      paint: {
        "circle-radius": radiusExpr(2.6),
        "circle-color": STEAM,
        "circle-opacity": ["interpolate", ["linear"], ["zoom"], 0, 0.09, 3, 0.07, 6, 0.03],
        "circle-blur": 1
      }
    });
    map.addLayer({
      id: "bright-core", type: "circle", source: "bright",
      paint: {
        "circle-radius": radiusExpr(1),
        "circle-color": STEAM,
        "circle-opacity": ["interpolate", ["linear"], ["zoom"], 0, 0.72, 3, 0.85, 6, 0.9]
      }
    });
    bindMapEvents();
    requestLabelUpdate();
  });

  fetch("data/meta.json").then(function (r) { return r.json(); }).then(function (d) {
    meta = d;
    updateStats(); buildLegend(); updateBanner();
    document.getElementById("legend-layer").innerHTML =
      '<span class="lg-item"><i style="background:' + STEAM + '"></i>每个亮点 = 24h 内至少一次下载活动</span>';
  }).catch(function (e) { console.error("meta.json 加载失败", e); });

  fetch("data/countries.geojson").then(function (r) { return r.json(); }).then(function (d) {
    countries = d.features.map(function (f) {
      var p = f.properties;
      return { iso3: p.iso3, name: p.name, nameEn: p.nameEn, center: p.center,
        bytesPB: p.bytesPB, mbps: p.mbps, rank: p.rank, merged: !!p.merged };
    });
    byKey = {}; countries.forEach(function (t) { if (t.iso3) byKey[t.iso3] = t; });
    buildList(); requestLabelUpdate();
    var c = (new URLSearchParams(location.search)).get("c");
    if (c && byKey[c.toUpperCase()]) setTimeout(function () { focusCountry(c.toUpperCase(), null); }, 700);
  }).catch(function (e) { console.error("countries.geojson 加载失败", e); });

  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
