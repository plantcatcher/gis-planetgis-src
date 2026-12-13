/* 全球避孕套分发量分布图 · 互动逻辑
   指标：每年每千人分发和销售的避孕套只数（UNAIDS 2026 / OWID，owidVariableId=1134530）
   口径：含公共免费发放、补贴社会营销、商业销售；统计离开仓库进入下游的量，不是实际使用量。
   年份：2019 / 2020 / 2022 / 2023 / 2024（2021 无发布值）；每年仅 78—99 国上报。
   合规：国界数据沿用本站统一底图（台湾已并入中国，跨反子午线已切割）。
   切换年份只换 setPaintProperty 表达式与 filter，不 setData。 */
(function () {
  "use strict";

  var YEARS = [2019, 2020, 2022, 2023, 2024];
  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.45 : 1.22;
  var MIN_ZOOM = isMobile ? 0.2 : 1.05;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";

  /* 七档色阶（只/千人/年）。低档贴近背景，中段青绿，头部进金色；
     面积大的版图不用高饱和纯色铺满，视觉冲击交给环形节点。 */
  var BANDS = [
    { lo: 10000, label: "≥ 10,000", color: "#e8d18a", node: "#ffe9a8" },
    { lo: 6000,  label: "6,000—10,000", color: "#a3d0a0", node: "#bdf0bc" },
    { lo: 3000,  label: "3,000—6,000", color: "#5cb392", node: "#86e0bb" },
    { lo: 1000,  label: "1,000—3,000", color: "#2e8f7e", node: "#5ccbb4" },
    { lo: 500,   label: "500—1,000", color: "#1f6b66", node: "#42aaa2" },
    { lo: 100,   label: "100—500", color: "#1b4a4f", node: "#368e91" },
    { lo: 1,     label: "1—100", color: "#16323a", node: "#2b6a72" }
  ];
  var C_NONE = "#141d29";

  function bandOf(v) {
    v = Number(v) || 0;
    for (var i = 0; i < BANDS.length; i++) if (v >= BANDS[i].lo) return BANDS[i];
    return null;
  }
  function fillExpr(y) {
    var f = "g" + y;
    var e = ["step", ["coalesce", ["get", f], 0], C_NONE];
    for (var i = BANDS.length - 1; i >= 0; i--) e.push(BANDS[i].lo, BANDS[i].color);
    return e;
  }
  /* 节点半径：√值驱动，zoom 分五档（zoom 必须是顶层 interpolate 的输入） */
  var SQ = [0, 10, 22.4, 31.6, 54.8, 77.5, 100, 134.2];
  var R_ROWS = [
    [0, 1.2, 1.9, 2.5, 3.6, 4.6, 5.6, 6.6],
    [0, 2.0, 3.1, 4.1, 5.8, 7.4, 9.0, 10.6],
    [0, 3.0, 4.6, 6.1, 8.6, 11.0, 13.4, 15.8],
    [0, 4.6, 7.0, 9.3, 13.1, 16.8, 20.4, 24.0],
    [0, 6.6, 10.0, 13.3, 18.8, 24.0, 29.2, 34.4]
  ];
  function radiusExpr(y, mul) {
    var m = mul || 1, f = "g" + y;
    var byVal = function (r) {
      var e = ["interpolate", ["linear"], ["sqrt", ["coalesce", ["get", f], 0]]];
      for (var i = 0; i < SQ.length; i++) e.push(SQ[i], Math.round(r[i] * m * 10) / 10);
      return e;
    };
    /* zoom 只作顶层 interpolate 的输入；不能把整个 zoom 表达式塞进乘法里 */
    return ["interpolate", ["linear"], ["zoom"],
      0, byVal(R_ROWS[0]), 1.5, byVal(R_ROWS[1]), 3, byVal(R_ROWS[2]),
      5, byVal(R_ROWS[3]), 8, byVal(R_ROWS[4])];
  }
  function colorExpr(y, key) {
    var f = "g" + y;
    var e = ["step", ["coalesce", ["get", f], 0], "rgba(0,0,0,0)"];
    for (var i = BANDS.length - 1; i >= 0; i--) e.push(BANDS[i].lo, BANDS[i][key]);
    return e;
  }
  function hasFilter(y) { return [">", ["coalesce", ["get", "g" + y], 0], 0]; }

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      countries: { type: "geojson", data: "data/country-fills.geojson" },
      nodes: { type: "geojson", data: "data/nodes.geojson" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0a111d" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.78, "raster-brightness-max": 0.55, "raster-saturation": -0.55 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": fillExpr(2024),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.4, 0.72, 4.5, 0.5, 7.0, 0]
        } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#7f95ad", "line-width": 0.6, "line-opacity": 0.45 } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [25, 20] : [22, 18],
    zoom: INIT_ZOOM, minZoom: MIN_ZOOM, maxZoom: 12,
    renderWorldCopies: true, attributionControl: false
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");
  map.setPadding({ top: isMobile ? 0 : 78, left: isMobile ? 0 : 316, right: 0, bottom: isMobile ? 92 : 92 });
  window.__map = map;

  var labelsEl = document.createElement("div");
  labelsEl.id = "labels";
  map.getContainer().appendChild(labelsEl);

  // ---------- 状态 ----------
  var countries = [], byKey = {}, meta = {};
  var yearIdx = 4, contFilter = "all", searchKw = "";
  var labelOn = true, nodeOn = true, rafPending = false, popup = null, popupId = null, pinned = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function yr() { return YEARS[yearIdx]; }
  function val(t, y) { return Number(t["g" + (y || yr())]) || 0; }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }
  function fmtPop(n) {
    if (!n) return "—";
    if (n >= 1e8) return (n / 1e8).toFixed(2) + " 亿";
    if (n >= 1e4) return fmt(Math.round(n / 1e4)) + " 万";
    return fmt(n);
  }

  // ---------- 详情卡 ----------
  function trendStrip(t) {
    var html = '<div class="yr5">';
    for (var i = 0; i < YEARS.length; i++) {
      var y = YEARS[i], v = val(t, y);
      var cls = "yr5-cell" + (i === yearIdx ? " now" : "") + (v > 0 ? " on" : "");
      var tip = y + " 年：" + (v > 0 ? fmt(Math.round(v)) + " 只/千人" : "无数据");
      html += '<button class="' + cls + '" data-yi="' + i + '" title="' + esc(tip) + '">' +
        '<span>' + String(y).slice(2) + "</span><i style='height:" + (v > 0 ? Math.max(4, Math.min(100, Math.sqrt(v) / 1.2)) : 0) + "%'></i></button>";
    }
    return html + "</div>";
  }

  function countryPopupHTML(t) {
    var v = val(t), rk = (t.rank && t.rank[String(yr())]) || 0;
    var band = bandOf(v);
    var col = band ? band.color : "#7f95ad";
    var est = v > 0 && t.pop ? Math.round(v * t.pop / 1000) : 0;
    var rows = "";
    rows += row("当年分发量", '<span class="vnum">' + (v > 0 ? fmt(Math.round(v)) : "无上报") + "</span>" + (v > 0 ? " 只/千人/年" : ""));
    if (v > 0) rows += row("全球排名", "第 " + rk + " 位（" + yr() + " 年，共 " + (meta.coverage ? meta.coverage[String(yr())] : 0) + " 国有值）");
    if (v > 0) rows += row("所处色阶", band ? band.label + " 只/千人" : "—");
    rows += row("大　洲", esc(t.cont || "—"));
    rows += row("人　口", fmtPop(t.pop) + (est ? "（基准表最新值）" : ""));
    if (est) rows += row("年分发量估算", fmt(est) + " 只（按人口 × 每千人值推算，仅供量级参考）");
    rows += row("上报年数", (t.years || 0) + " / 5 年（缺 2021 年）");
    var note = '<div class="note">口径：含公共免费发放、补贴社会营销、商业销售；统计离开仓库进入下游的数量，' +
      "<strong>不是实际使用量</strong>。高值多来自 HIV 防治重点国家的公共投放强度，" +
      "不等于性生活频率。2024 年中国无上报值，2020 / 2022 / 2023 有值。</div>";
    return '<div class="pop" style="--c:' + col + '">' +
      "<h3>" + esc(t.name) + " <span style='font-size:11px;font-weight:400;color:var(--text-muted)'>" +
      esc(t.nameEn) + "</span></h3>" +
      (band && v >= 6000 ? '<span class="era-tag gold">高投放国</span>' : "") +
      '<table class="kv">' + rows + "</table>" + trendStrip(t) + note + "</div>";
  }

  function validLngLat(v) {
    if (!v) return null;
    if (Array.isArray(v) && v.length >= 2 && isFinite(v[0]) && isFinite(v[1])) return { lng: v[0], lat: v[1] };
    return (isFinite(v.lng) && isFinite(v.lat)) ? v : null;
  }
  function showPopup(t, lngLat, html) {
    var ll = validLngLat(lngLat) || map.getCenter();
    if (popup && popupId === t.k) {
      popup.setLngLat(ll);
      if (html) popup.setHTML(html);
      return;
    }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 0, anchor: "center", closeButton: true, closeOnClick: false,
      className: "wc-popup", maxWidth: "340px" })
      .setLngLat(ll).setHTML(html || countryPopupHTML(t)).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    popupId = t.k;
    var strip = popup.getElement().querySelector(".yr5");
    if (strip) strip.addEventListener("click", function (e) {
      var c = e.target.closest(".yr5-cell"); if (!c) return;
      setYear(Number(c.dataset.yi));
      var t2 = byKey[popupId]; if (t2) popup.setHTML(countryPopupHTML(t2));
    });
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupId = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") removePopup(); });

  // ---------- 国家交互 ----------
  function hit(e) {
    var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill", "node-ring", "node-core"] });
    for (var i = 0; i < fs.length; i++) {
      var k = fs[i].properties.iso3 || fs[i].properties.k;
      if (k && byKey[k]) return byKey[k];
    }
    return null;
  }
  function bindCountryEvents() {
    map.on("mousemove", function (e) {
      var t = hit(e);
      map.getCanvas().style.cursor = t ? "pointer" : "";
      if (isMobile) return;
      if (t && !pinned) showPopup(t, e.lngLat.toArray());
      else if (!t && !pinned) removePopup();
    });
    map.on("click", function (e) {
      var t = hit(e);
      if (t) { showPopup(t, e.lngLat.toArray()); pinned = true; }
      else removePopup();
    });
  }

  // ---------- 标注 ----------
  var LBL_MIN_DIST = isMobile ? 58 : 86;
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom();
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 326 : 40;
    var cands = [];
    for (var i = 0; i < countries.length; i++) {
      var t = countries[i];
      var v = val(t);
      if (!v) continue;
      if (t.pt && z < 3.2) continue;
      var need = v >= 6000 ? 1.1 : v >= 3000 ? 2.2 : v >= 1000 ? 3.0 : 3.9;
      if (isMobile) need -= 1.4;
      if (z < need) continue;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([t.lng + k * 360, t.lat]);
        if (p.x < leftEdge || p.x > w - 56 || p.y < 78 || p.y > h - 52) continue;
        cands.push({ t: t, x: p.x, y: p.y, v: v });
      }
    }
    cands.sort(function (a, b) { return b.v - a.v; });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 14 : 46;
    for (var c = 0; c < cands.length && n < MAX; c++) {
      var it = cands[c];
      var lx = (it.x - 46 < leftEdge) ? it.x + 46 : it.x;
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
      var b = bandOf(it.v);
      html += '<div class="city-lbl' + (b && it.v >= 6000 ? " has-gold" : "") +
        '" data-code="' + esc(it.t.k) + '" style="left:' + lx + "px;top:" + it.y + 'px">' +
        esc(it.t.name) + '<span class="cc">' + fmt(Math.round(it.v)) + "</span></div>";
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

  // ---------- 列表 ----------
  function groupOf(t) {
    var v = val(t);
    if (!v) return "none";
    return String((bandOf(v) || BANDS[BANDS.length - 1]).lo);
  }
  function matches(t) {
    if (contFilter !== "all" && t.cont !== contFilter) return false;
    if (!searchKw) return true;
    var q = searchKw.toLowerCase();
    return t.name.indexOf(searchKw) >= 0 || (t.nameEn || "").toLowerCase().indexOf(q) >= 0 ||
      (t.iso3 || "").toLowerCase() === q;
  }
  function buildList() {
    var list = document.getElementById("city-list");
    var html = "", total = 0;
    var groups = BANDS.map(function (b) { return { k: String(b.lo), label: b.label + " 只/千人", color: b.node }; });
    groups.push({ k: "none", label: "本年无上报", color: "#141d29" });
    groups.forEach(function (g) {
      var items = countries.filter(function (t) { return matches(t) && groupOf(t) === g.k; });
      if (!items.length) return;
      items.sort(function (a, b) { return val(b) - val(a) || a.name.localeCompare(b.name); });
      total += items.length;
      html += '<div class="grp-head"><b>' + g.label + "</b><span>" + yr() + " 年" +
        '</span><span class="gh-n">' + items.length + " 国</span></div>";
      items.forEach(function (t, i) {
        var v = val(t);
        html += '<button class="city-item' + (v >= 6000 ? " is-dev" : "") + '" data-code="' + esc(t.k) + '">' +
          '<div class="ci-top"><span class="ci-rank">' + (i + 1) + "</span>" +
          '<span class="ci-name">' + esc(t.name) + "</span>" +
          '<span class="ci-val">' + (v > 0 ? fmt(Math.round(v)) : "—") + "</span></div>" +
          '<div class="ci-meta"><span>' + esc(t.cont || "—") + "</span>" +
          '<span class="ci-tag">' + (t.years || 0) + ' / 5 年</span></div></button>';
      });
    });
    list.innerHTML = html || '<div class="list-empty">没有匹配的国家</div>';
    var btns = list.querySelectorAll(".city-item");
    for (var i2 = 0; i2 < btns.length; i2++) {
      btns[i2].addEventListener("click", function () { focusCountry(this.dataset.code, this); });
    }
    document.getElementById("list-count").textContent =
      "共 " + total + " 国 · 单位：只/千人/年" + (total !== countries.length ? "（已筛选）" : "");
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
    var z = t.pt ? 5.2 : 3.2;
    map.flyTo({ center: [t.lng, t.lat], zoom: z, speed: 1.2, curve: 1.4 });
    map.once("moveend", function () { showPopup(t, [t.lng, t.lat]); pinned = true; });
  }

  // ---------- 统计 / 图例 / 横幅 ----------
  function updateStats() {
    var have = countries.filter(function (t) { return val(t) > 0; });
    var hi = have.filter(function (t) { return val(t) >= 3000; });
    document.getElementById("stat-all").textContent = have.length;
    document.getElementById("stat-hi").textContent = hi.length;
    document.getElementById("stat-na").textContent = countries.length - have.length;
  }
  function buildLegend() {
    var el = document.getElementById("era-filter");
    el.innerHTML = BANDS.map(function (b) {
      return '<span class="lg-item"><i style="background:' + b.node + '"></i>' + b.label + "</span>";
    }).join("") + '<span class="lg-item"><i style="background:#141d29;border:1px solid #3a4a5e"></i>无数据</span>';
  }
  function updateBanner() {
    var y = yr(), cov = (meta.coverage && meta.coverage[String(y)]) || 0;
    var tops = (meta.tops && meta.tops[String(y)]) || [];
    var top = tops[0] || { name: "—", v: 0 };
    document.getElementById("cb-year").textContent = y + " 年";
    document.getElementById("cb-mode").textContent = "每千人分发量";
    document.getElementById("cb-champion").textContent = top.name + " " + fmt(Math.round(top.v)) + " 只/千人";
    document.getElementById("cb-detail").textContent = "覆盖 " + cov + " 国";
    document.getElementById("cb-apps").textContent = "共 " + countries.length + " 国";
    document.getElementById("tl-year").textContent = y + " 年 · " + cov + " 国有上报值";
    document.getElementById("tl-cum").innerHTML = "冠军 <b>" + esc(top.name) + " " + fmt(Math.round(top.v)) + "</b> 只/千人";
  }

  // ---------- 年份切换：只换表达式 ----------
  function applyYear() {
    var y = yr();
    if (map.getLayer("country-fill")) {
      map.setPaintProperty("country-fill", "fill-color", fillExpr(y));
      ["node-halo", "node-ring", "node-core"].forEach(function (id) {
        if (!map.getLayer(id)) return;
        map.setPaintProperty(id, "circle-radius", id === "node-core"
          ? ["interpolate", ["linear"], ["zoom"], 1.4, 1.3, 4, 2.0, 8, 3.0]
          : radiusExpr(y, id === "node-halo" ? 1.5 : 1));
        if (id === "node-ring") map.setPaintProperty(id, "circle-stroke-color", colorExpr(y, "node"));
        if (id === "node-core") map.setPaintProperty(id, "circle-color", colorExpr(y, "node"));
        if (id === "node-halo") map.setPaintProperty(id, "circle-color", colorExpr(y, "node"));
        map.setFilter(id, hasFilter(y));
      });
    }
    buildLegend(); buildList(); updateStats(); updateBanner(); requestLabelUpdate();
    document.getElementById("tl-slider").value = yearIdx;
  }
  function setYear(idx) {
    yearIdx = Math.max(0, Math.min(YEARS.length - 1, idx));
    applyYear();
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
      var v = val(t);
      return '<li data-code="' + esc(t.k) + '"><span>' + esc(t.name) + "</span>" +
        '<span class="tag">' + (v > 0 ? fmt(Math.round(v)) + " 只/千人" : "本年无值") + "</span></li>";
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

  // ---------- 底图 / 叠加 ----------
  var optsBtn = document.getElementById("map-opts-btn"), optsPanel = document.getElementById("map-opts");
  function setOptsOpen(open) { optsPanel.classList.toggle("open", open); optsBtn.setAttribute("aria-expanded", String(open)); }
  optsBtn.addEventListener("click", function (e) { e.stopPropagation(); setOptsOpen(!optsPanel.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (optsPanel.classList.contains("open") && !optsPanel.contains(e.target)) setOptsOpen(false); });
  function setVis(id, on) { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none"); }
  function setBasemap(m) {
    setVis("esri-img", m === "img");
    var opts = document.querySelectorAll(".bm-opt");
    for (var i = 0; i < opts.length; i++) { var r = opts[i].querySelector("input"); if (r) opts[i].classList.toggle("active", r.checked); }
  }
  var bmRadios = document.querySelectorAll('input[name="basemap"]');
  for (var bi = 0; bi < bmRadios.length; bi++) bmRadios[bi].addEventListener("change", function () { setBasemap(this.value); });
  var bmChecked = document.querySelector('input[name="basemap"]:checked');
  setBasemap(bmChecked ? bmChecked.value : "none");

  var countryFillOn = true;
  function bindToggle(id, fn) {
    var btn = document.getElementById(id); if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleProv", function (on) {
    countryFillOn = on; setVis("country-fill", on); setVis("country-line", on);
  });
  bindToggle("toggleNode", function (on) {
    nodeOn = on; setVis("node-halo", on); setVis("node-ring", on); setVis("node-core", on);
  });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });

  // 目录开合
  var sidePanel = document.getElementById("side-panel");
  var drawerHandle = document.getElementById("drawer-handle");
  if (isMobile) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () { var c = sidePanel.classList.toggle("collapsed"); this.setAttribute("aria-expanded", String(!c)); });
  document.getElementById("panel-close").addEventListener("click", function () { sidePanel.classList.add("collapsed"); document.getElementById("panel-open").setAttribute("aria-expanded", "false"); });
  document.getElementById("panel-open").addEventListener("click", function () { sidePanel.classList.remove("collapsed"); this.setAttribute("aria-expanded", "true"); });

  // 时间轴
  var tlSlider = document.getElementById("tl-slider");
  tlSlider.addEventListener("input", function () { setYear(Number(this.value)); });
  var playing = null;
  document.getElementById("tl-play").addEventListener("click", function () {
    if (playing) { clearInterval(playing); playing = null; this.textContent = "▶"; return; }
    var btn = this; btn.textContent = "❚❚";
    playing = setInterval(function () { setYear((yearIdx + 1) % YEARS.length); }, 1100);
  });

  // 大洲
  function buildContSelect() {
    var cnt = {};
    countries.forEach(function (t) { if (t.cont) cnt[t.cont] = (cnt[t.cont] || 0) + 1; });
    var names = Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; });
    var sel = document.getElementById("prov-select");
    sel.innerHTML = '<option value="all">全部大洲（' + countries.length + " 国）</option>" +
      names.map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + "（" + cnt[n] + "）</option>"; }).join("");
    sel.addEventListener("change", function () { contFilter = this.value; buildList(); });
  }

  // ---------- 启动 ----------
  map.on("load", function () {
    map.addLayer({
      id: "node-halo", type: "circle", source: "nodes", filter: hasFilter(2024),
      paint: {
        "circle-radius": radiusExpr(2024, 1.5),
        "circle-color": colorExpr(2024, "node"), "circle-opacity": 0.1, "circle-blur": 1
      }
    });
    map.addLayer({
      id: "node-ring", type: "circle", source: "nodes", filter: hasFilter(2024),
      paint: {
        "circle-radius": radiusExpr(2024),
        "circle-color": "rgba(0,0,0,0)",
        "circle-stroke-width": 1.5, "circle-stroke-color": colorExpr(2024, "node"),
        "circle-stroke-opacity": 0.85
      }
    });
    map.addLayer({
      id: "node-core", type: "circle", source: "nodes", filter: hasFilter(2024),
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.4, 1.3, 4, 2.0, 8, 3.0],
        "circle-color": colorExpr(2024, "node"), "circle-opacity": 0.95,
        "circle-stroke-color": "rgba(6,12,22,0.85)", "circle-stroke-width": 0.6
      }
    });
    map.on("mouseleave", "node-ring", function () { map.getCanvas().style.cursor = ""; });
    bindCountryEvents();
    applyYear();
    requestLabelUpdate();
  });

  fetch("data/countries.json").then(function (r) { return r.json(); }).then(function (d) {
    meta = d.meta || {}; countries = d.countries || [];
    byKey = {}; countries.forEach(function (t) { byKey[t.k] = t; });
    buildContSelect(); applyYear();
    var c = (new URLSearchParams(location.search)).get("c");
    if (c && byKey[c.toUpperCase()]) setTimeout(function () { focusCountry(c.toUpperCase(), null); }, 700);
  }).catch(function (e) { console.error("countries.json 加载失败", e); });

  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
