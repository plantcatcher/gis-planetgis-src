/* 全球 QS 大学版图 · 互动逻辑
   数据：梦奇大学排名 2027 QS 世界大学排名完整榜单 1504 所 / 105 个高等教育体系。
   构建：_g/build_world_qs.py；原始快照 _g/qs2027_raw.json。
   口径：中国内地 + 香港 + 台湾 + 澳门合并为中国；前 N 名含并列名次。 */
(function () {
  "use strict";

  var MODES = [
    { key: "a", label: "全部上榜", max: 184, sc: 1.0 },
    { key: "t1000", label: "前1000", max: 130, sc: 1.2 },
    { key: "t500", label: "前500", max: 68, sc: 1.7 },
    { key: "t300", label: "前300", max: 51, sc: 2.0 },
    { key: "t200", label: "前200", max: 38, sc: 2.4 },
    { key: "t100", label: "前100", max: 26, sc: 3.2 }
  ];
  var BASE_STOPS = [
    [0, "#0b1421"], [0.01, "#152a3d"], [0.06, "#1b3b4d"], [0.16, "#245a63"],
    [0.32, "#2f706a"], [0.52, "#3d7a63"], [0.72, "#86762c"], [0.9, "#b8902c"], [1, "#d8a83a"]
  ];
  function stopsExpr(stops, field) {
    var out = ["interpolate", ["linear"], ["coalesce", ["get", field], 0]];
    for (var i = 0; i < stops.length; i++) out.push(stops[i][0], stops[i][1]);
    return out;
  }
  function modeCfg(m) { return MODES[m === undefined ? modeIdx : m] || MODES[0]; }
  function stopsFor(idx) {
    var max = modeCfg(idx).max;
    return BASE_STOPS.map(function (s) { return [Math.max(1, Math.round(s[0] * max)), s[1]]; });
  }

  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.15 : 1.5;
  var MIN_ZOOM = isMobile ? 0 : 1.5;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      esri_relief: { type: "raster", tiles: [ESRI_RELIEF], tileSize: 256, attribution: "Esri World Shaded Relief" },
      countries: { type: "geojson", data: "data/country-fills.geojson" },
      stores: { type: "geojson", data: "data/stores.geojson", promoteId: "id" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0a111d" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.8, "raster-brightness-max": 0.55, "raster-saturation": -0.55 } },
      { id: "esri-relief", type: "raster", source: "esri_relief", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.8 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": stopsExpr(stopsFor(0), "a"),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.5, 0.6, 4.5, 0.38, 7.0, 0]
        } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#7f95ad", "line-width": 0.6, "line-opacity": 0.45 } },
      { id: "country-top-line", type: "line", source: "countries",
        filter: ["==", ["get", "k"], ""],
        paint: { "line-color": "#7dd3fc", "line-width": 1.5, "line-opacity": 0.9 } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [10, 30] : [-4, 25],
    zoom: INIT_ZOOM, minZoom: MIN_ZOOM, maxZoom: 12,
    /* 允许横向无限拖动：false 会把 center 经度锁在 ±34°，拖不到另一半地球。
       开副本后地图可平移到 ±360，标注层已按 k=-1..1 循环绘制。 */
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
  var countries = [], byKey = {}, meta = {};
  var storesFC = null, countryRaw = null;
  var modeIdx = 0, contFilter = "all", searchKw = "";
  var labelOn = true, rafPending = false, popup = null, popupId = null, pinned = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }
  function val(t) { return t[modeCfg().key] || 0; }
  function leaders() {
    if (!countries.length) return [];
    var max = Math.max.apply(null, countries.map(val));
    return countries.filter(function (t) { return val(t) === max && max > 0; })
      .sort(function (a, b) { return a.k.localeCompare(b.k, "zh"); });
  }

  // ---------- 详情卡 ----------
  function countryPopupHTML(t) {
    var max = Math.max(t.a || 0, 1);
    var cells = MODES.map(function (m, i) {
      var v = t[m.key] || 0;
      var h = v > 0 ? Math.max(12, Math.round((v / max) * 100)) : 5;
      return '<button class="gl-cell' + (v > 0 ? " on" : "") + (i === modeIdx ? " now" : "") +
        '" data-idx="' + i + '" style="height:' + h + '%" title="' + m.label + "：" + v + ' 所"></button>';
    }).join("");
    var rows = "";
    rows += row("大　洲", esc(t.cont));
    rows += row("全球名次", "第 " + t.rank + " 位");
    rows += row("上榜总数", fmt(t.a) + " 所 · 占全球 " + (t.a / (meta.total || 1504) * 100).toFixed(2) + "%");
    rows += row("前100 / 前500", t.t100 + " / " + t.t500 + " 所");
    if (Object.keys(t.parts || {}).length) {
      var main = t.a - Object.keys(t.parts).reduce(function (s, k) { return s + t.parts[k]; }, 0);
      var parts = "内地 " + main;
      ["中国香港", "中国台湾", "中国澳门"].forEach(function (k) {
        if (t.parts[k]) parts += " · " + k.replace("中国", "") + " " + t.parts[k];
      });
      rows += row("地区分项", parts + "（共 " + t.a + " 所）");
    }
    var tops = (t.top || []).slice(0, 5).map(function (u) {
      return '<li><b>#' + u.r + "</b> " + esc(u.name) + " <i>" + esc(u.en || "") + "</i></li>";
    }).join("");
    return '<div class="pop" style="--c:#38bdf8">' +
      "<h3>" + esc(t.name) + " <span style='font-size:11px;color:var(--text-muted)'>" + esc(t.nameEn) + "</span> " +
      '<span class="era-tag gold">' + fmt(t.a) + " 所</span></h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="gl-strip">' + cells + "</div>" +
      '<div class="yr-cap">六档口径柱：全部 / 前1000 / 前500 / 前300 / 前200 / 前100。白框为当前档。</div>' +
      (tops ? '<div class="qs-top"><span>该国上榜高校前五</span><ul>' + tops + "</ul></div>" : "") +
      '<div class="note">QS 榜单含并列名次；中国内地、香港、台湾、澳门合并为中国统计。</div>' +
      "</div>";
  }

  function validLngLat(v) {
    if (!v) return null;
    if (Array.isArray(v) && v.length >= 2 && isFinite(v[0]) && isFinite(v[1])) return { lng: v[0], lat: v[1] };
    return (isFinite(v.lng) && isFinite(v.lat)) ? v : null;
  }
  function showPopup(t, lngLat, html) {
    var ll = validLngLat(lngLat) || map.getCenter();
    if (popup && popupId === t.k) { popup.setLngLat(ll); return; }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 0, anchor: "center", closeButton: true, closeOnClick: false,
      className: "wc-popup", maxWidth: "340px" })
      .setLngLat(ll).setHTML(html || countryPopupHTML(t)).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    bindStrip();
    popupId = t.k;
  }
  function bindStrip() {
    if (!popup) return;
    var cells = popup.getElement().querySelectorAll(".gl-cell");
    for (var i = 0; i < cells.length; i++) {
      cells[i].addEventListener("click", function () {
        setMode(Number(this.getAttribute("data-idx")));
        if (popupId && byKey[popupId]) {
          popup.setHTML(countryPopupHTML(byKey[popupId]));
          bindStrip();
        }
      });
    }
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupId = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popup && pinned) removePopup(); });

  // ---------- 点交互 ----------
  function bindStoreEvents() {
    var hovered = null;
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["stores-ring"] });
      if (fs.length) {
        map.getCanvas().style.cursor = "pointer";
        var id = fs[0].properties.id;
        if (hovered !== id) {
          if (hovered != null) map.setFeatureState({ source: "stores", id: hovered }, { hover: false });
          hovered = id;
          map.setFeatureState({ source: "stores", id: hovered }, { hover: true });
        }
        if (!pinned) showPopup(byKey[id], e.lngLat.toArray());
      } else {
        map.getCanvas().style.cursor = "";
        if (hovered != null) { map.setFeatureState({ source: "stores", id: hovered }, { hover: false }); hovered = null; }
        if (!pinned) removePopup();
      }
    });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["stores-ring", "stores-core"] });
      if (fs.length) {
        var id = fs[0].properties.id;
        if (hovered != null && hovered !== id) map.setFeatureState({ source: "stores", id: hovered }, { hover: false });
        hovered = id;
        map.setFeatureState({ source: "stores", id: hovered }, { hover: true });
        showPopup(byKey[id], e.lngLat.toArray()); pinned = true;
      } else removePopup();
    });
  }

  // ---------- 国家标注 ----------
  var LBL_MIN_DIST = isMobile ? 58 : 84;
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom();
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 326 : 40;
    var cands = [];
    for (var i = 0; i < countries.length; i++) {
      var t = countries[i];
      var v = val(t);
      var need = v >= 50 ? 1.4 : v >= 20 ? 2.0 : v >= 8 ? 2.8 : v >= 2 ? 3.6 : 5.0;
      if (isMobile) need -= 1.4;
      if (z < need) continue;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([t.lng + k * 360, t.lat]);
        if (p.x < leftEdge || p.x > w - 60 || p.y < 80 || p.y > h - 52) continue;
        cands.push({ t: t, x: p.x, y: p.y, v: v });
      }
    }
    cands.sort(function (a, b) { return (b.v - a.v) || (b.t.a - a.t.a); });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 14 : 40;
    for (var c = 0; c < cands.length && n < MAX; c++) {
      var it = cands[c];
      var lx = (it.x - 46 < leftEdge) ? it.x + 46 : it.x;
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
      var num = it.v > 0 ? '<span class="star">' + it.v + "</span>" : "";
      html += '<div class="city-lbl' + (it.v > 0 ? " has-gold" : "") + '" data-code="' + esc(it.t.k) +
        '" style="left:' + lx + "px;top:" + it.y + 'px">' + esc(it.t.name) + num + "</div>";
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

  // ---------- 左侧目录 ----------
  function updateStats() {
    var n = 0, sum = 0;
    for (var i = 0; i < countries.length; i++) {
      var v = val(countries[i]);
      if (v > 0) { n++; sum += v; }
    }
    document.getElementById("stat-nations").textContent = n;
    document.getElementById("stat-unis").textContent = fmt(sum);
    document.getElementById("stat-total").textContent = fmt(meta.total || 1504);
  }
  function buildLegend() {
    var el = document.getElementById("era-filter");
    var stops = stopsFor(modeIdx);
    el.innerHTML = stops.map(function (s, i) {
      var label = i === 0 ? "0" : (i === stops.length - 1 ? "≥" + modeCfg().max : String(s[0]));
      return '<span class="lg-item"><i style="background:' + s[1] + '"></i>' + label + "</span>";
    }).join("") + '<span class="lg-item lg-note">单位：所</span>';
  }
  function buildList() {
    var list = document.getElementById("city-list");
    var kw = searchKw.toLowerCase();
    var items = countries.filter(function (t) {
      if (contFilter !== "all" && t.cont !== contFilter) return false;
      if (val(t) <= 0) return false;
      if (!kw) return true;
      return t.name.indexOf(kw) >= 0 || (t.nameEn || "").toLowerCase().indexOf(kw) >= 0 ||
        (t.urlId || "").toLowerCase().indexOf(kw) === 0;
    });
    items.sort(function (a, b) { return val(b) - val(a) || b.a - a.a || a.name.localeCompare(b.name, "zh"); });
    document.getElementById("panel-title").textContent = modeCfg().label + "榜 / 国家目录";
    var champSet = {};
    leaders().forEach(function (t) { champSet[t.k] = 1; });
    if (!items.length) list.innerHTML = '<div class="list-empty">没有匹配的国家</div>';
    else {
      list.innerHTML = items.map(function (t, i) {
        var v = val(t);
        var crown = champSet[t.k] ? " is-champ" : (i < 3 ? " is-top" : "");
        return '<button class="city-item' + crown + '" data-code="' + esc(t.k) + '">' +
          '<div class="ci-top"><span class="ci-rank">' + (i + 1) + "</span>" +
          '<span class="ci-name">' + esc(t.name) + "</span>" +
          '<span class="ci-count">' + v + " 所</span></div>" +
          '<div class="ci-meta">' + esc(t.cont) + " · 全部 " + t.a + " 所 · 前100 " + t.t100 + " 所</div></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i2 = 0; i2 < btns.length; i2++) btns[i2].addEventListener("click", function () { focusCountry(this.dataset.code, this); });
    document.getElementById("list-count").textContent = "共 " + items.length + " 国 · " + meta.year + " 年 QS";
  }

  function focusCountry(k, btn) {
    var t = byKey[k]; if (!t) return;
    if (window.matchMedia("(max-width: 760px)").matches) {
      sidePanel.classList.add("collapsed");
      document.getElementById("panel-open").setAttribute("aria-expanded", "false");
    }
    if (btn) {
      var old = document.querySelectorAll(".city-item.is-selected");
      for (var j = 0; j < old.length; j++) old[j].classList.remove("is-selected");
      btn.classList.add("is-selected");
    }
    var z = t.a > 100 ? 3.0 : t.a > 40 ? 3.8 : 4.8;
    if (!t.face) z = 5.4;
    map.flyTo({ center: [t.lng, t.lat], zoom: z, speed: 1.2, curve: 1.4 });
    map.once("moveend", function () { showPopup(t, [t.lng, t.lat]); pinned = true; });
  }

  // ---------- 版图重算 ----------
  function bubbleExpr(kind) {
    var field = modeCfg().key, sc = modeCfg().sc;
    function band(k) {
      return ["+", k[0], ["*", k[1] * sc, ["sqrt", ["coalesce", ["get", field], 0]]]];
    }
    if (kind === "halo") {
      return ["interpolate", ["linear"], ["zoom"],
        1.4, band([6.5, 3.0]), 3, band([9, 5.0]), 6, band([13, 8.0]), 10, band([17, 12.0])];
    }
    return ["interpolate", ["linear"], ["zoom"],
      1.4, band([1.9, 1.25]), 3, band([3.0, 2.2]), 6, band([4.4, 3.6]), 10, band([6.0, 5.4])];
  }
  function bubbleFilter() {
    return [">", ["coalesce", ["get", modeCfg().key], 0], 0];
  }
  function applyMode() {
    if (map.getLayer("country-fill")) {
      map.setPaintProperty("country-fill", "fill-color", stopsExpr(stopsFor(modeIdx), modeCfg().key));
    }
    var topKeys = countries.filter(function (t) { return val(t) >= modeCfg().max * 0.72; })
      .map(function (t) { return t.k; });
    if (map.getLayer("country-top-line")) {
      map.setFilter("country-top-line", ["in", ["get", "k"], ["literal", topKeys.length ? topKeys : ["#"]]]);
      map.setPaintProperty("country-top-line", "line-width",
        ["interpolate", ["linear"], ["zoom"], 1.5, 1.5, 5, 2.6, 8, 4]);
    }
    ["stores-halo", "stores-ring", "stores-core"].forEach(function (id) {
      if (!map.getLayer(id)) return;
      map.setFilter(id, bubbleFilter());
    });
    if (map.getLayer("stores-ring")) map.setPaintProperty("stores-ring", "circle-radius", bubbleExpr("ring"));
    if (map.getLayer("stores-halo")) map.setPaintProperty("stores-halo", "circle-radius", bubbleExpr("halo"));
    requestLabelUpdate();
  }

  function updateBanner() {
    var ls = leaders();
    var text = ls.length ? ls.map(function (t) { return t.name; }).join(" + ") : "—";
    var num = ls.length ? val(ls[0]) : 0;
    document.getElementById("cb-mode").textContent = modeCfg().label;
    document.getElementById("cb-champion").textContent = text;
    document.getElementById("cb-detail").textContent = num + " 所";
    document.getElementById("cb-apps").textContent = countries.filter(function (t) { return val(t) > 0; }).length + " 国上榜";
    document.getElementById("tl-year").textContent = modeCfg().label + " · " +
      fmt(countries.reduce(function (s, t) { return s + val(t); }, 0)) + " 所大学";
    var b = document.querySelector("#tl-cum b");
    if (b) b.textContent = text + " · " + num + " 所";
  }
  function updateTimelineUI() {
    document.getElementById("tl-slider").value = modeIdx;
    updateBanner();
  }
  function setMode(idx) {
    modeIdx = Math.max(0, Math.min(MODES.length - 1, idx));
    var btns = document.querySelectorAll("#mode-seg .mode-btn");
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle("active", i === modeIdx);
    updateStats(); buildLegend(); buildList(); updateTimelineUI(); applyMode();
  }

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search");
  var searchResult = document.getElementById("searchResult");
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var lq = q.toLowerCase();
    var hits = countries.filter(function (t) {
      return t.name.indexOf(q) >= 0 || (t.nameEn || "").toLowerCase().indexOf(lq) >= 0 ||
        (t.urlId || "").toLowerCase().indexOf(lq) === 0;
    }).slice(0, 20);
    if (!hits.length) { searchResult.innerHTML = '<li class="empty">无匹配国家</li>'; searchResult.classList.add("has-hits"); return; }
    searchResult.innerHTML = hits.map(function (t) {
      return '<li data-code="' + esc(t.k) + '"><span>' + esc(t.name) + "</span>" +
        '<span class="tag">' + fmt(t.a) + " 所</span></li>";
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
    setVis("country-fill", on); setVis("country-line", on); setVis("country-top-line", on);
  });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });

  var contSel = document.getElementById("prov-select");
  function buildContSelect() {
    var cnt = {};
    for (var i = 0; i < countries.length; i++) cnt[countries[i].cont] = (cnt[countries[i].cont] || 0) + 1;
    var names = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; });
    contSel.innerHTML = '<option value="all">全部大洲（' + names.length + "）</option>" +
      names.map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + "（" + cnt[n] + "）</option>"; }).join("");
    contSel.addEventListener("change", function () { contFilter = this.value; buildList(); });
  }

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
    var btn = e.target.closest(".mode-btn"); if (!btn) return;
    setMode(MODES.findIndex(function (m) { return m.key === btn.dataset.mode; }));
  });
  var tlSlider = document.getElementById("tl-slider"), tlPlay = document.getElementById("tl-play");
  tlSlider.addEventListener("input", function () { setMode(Number(this.value)); });
  tlPlay.addEventListener("click", function () { setMode((modeIdx + 1) % MODES.length); });

  // ---------- 启动 ----------
  function refreshUI() {
    if (!countries.length) return;
    updateStats(); buildLegend(); buildContSelect(); buildList(); updateTimelineUI();
    setMode(modeIdx);
  }

  map.on("load", function () {
    map.addLayer({
      id: "stores-halo", type: "circle", source: "stores",
      paint: { "circle-radius": 12, "circle-color": "#7dd3fc", "circle-opacity": 0.16, "circle-blur": 0.9 }
    });
    map.addLayer({
      id: "stores-ring", type: "circle", source: "stores",
      paint: {
        "circle-radius": 8,
        "circle-color": "rgba(0,0,0,0)",
        "circle-stroke-width": ["case", ["boolean", ["feature-state", "hover"], false], 3.4, 1.7],
        "circle-stroke-color": ["case", ["boolean", ["feature-state", "hover"], false], "#7dd3fc", "#ffffff"],
        "circle-stroke-opacity": ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.82]
      }
    });
    map.addLayer({
      id: "stores-core", type: "circle", source: "stores",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.4, 1.4, 4, 2.1, 8, 3.4],
        "circle-color": ["case", ["boolean", ["feature-state", "hover"], false], "#ffffff", "#7dd3fc"],
        "circle-opacity": 0.95,
        "circle-stroke-color": "rgba(6,12,22,0.85)", "circle-stroke-width": 0.6
      }
    });
    map.on("mouseleave", "stores-ring", function () { map.getCanvas().style.cursor = ""; });
    bindStoreEvents();
    applyMode();
    requestLabelUpdate();
  });

  fetch("data/countries.json").then(function (r) { return r.json(); }).then(function (d) {
    meta = d.meta || {}; countries = d.countries || [];
    byKey = {};
    for (var i = 0; i < countries.length; i++) byKey[countries[i].k] = countries[i];
    refreshUI();
  }).catch(function (e) { console.error("countries.json 加载失败", e); });

  fetch("data/stores.geojson").then(function (r) { return r.json(); }).then(function (fc) {
    storesFC = fc;
    if (map.getSource("stores")) map.getSource("stores").setData(fc);
    applyMode(); requestLabelUpdate();
  }).catch(function (e) { console.error("stores.geojson 加载失败", e); });

  fetch("data/country-fills.geojson").then(function (r) { return r.json(); }).then(function (geo) {
    countryRaw = geo;
    if (map.getSource("countries")) map.getSource("countries").setData(geo);
    applyMode();
  }).catch(function (e) { console.error("country-fills.geojson 载入失败", e); });

  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
