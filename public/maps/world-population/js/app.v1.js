/* 全球各国人口数量分布图 · 互动逻辑
   数据：Our World in Data / grapher population（原始引用 UN World Population Prospects 2024）
   构建：_g/build_world_population.py；国界沿用本站全球地图统一底图。
   口径：年中总人口（男女合计），JSON 单位为百万人；1950—2023 为估计值。
   合规：台湾已并入中国国界底图；港澳台数据单列在中国详情卡，不单独成国。 */
(function () {
  "use strict";

  // 色阶（单位：百万人）：低档贴近背景，中段青绿，头部金色。对数感觉分级。
  var STOPS = [
    { v: 1, c: "#1b2b3f", l: "< 100万" },
    { v: 10, c: "#205368", l: "100万–1000万" },
    { v: 50, c: "#2c8188", l: "1000万–5000万" },
    { v: 100, c: "#4b9874", l: "5000万–1亿" },
    { v: 500, c: "#bd8a3f", l: "1亿–5亿" },
    { v: 1e9, c: "#e07436", l: "≥ 5亿" }
  ];
  var NO_DATA = "#121b2b";
  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.15 : 1.5;
  var MIN_ZOOM = isMobile ? 0 : 1.5;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";

  var fillColor = ["case", ["==", ["get", "pop"], -1], NO_DATA,
    ["step", ["get", "pop"], STOPS[0].c,
      STOPS[0].v, STOPS[1].c, STOPS[1].v, STOPS[2].c, STOPS[2].v, STOPS[3].c,
      STOPS[3].v, STOPS[4].c, STOPS[4].v, STOPS[5].c]];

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
        paint: { "fill-color": fillColor, "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.5, 0.58, 4.5, 0.44, 7.5, 0.18] } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#93a9bd", "line-width": 0.55, "line-opacity": 0.38 } },
      { id: "country-outline", type: "line", source: "countries",
        paint: {
          "line-color": "#ffe6b8",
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
    /* 允许横向无限拖动：false 会把经度锁在 ±34°，看不到跨 180° 的区域 */
    renderWorldCopies: true, attributionControl: false
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");
  if (!isMobile) map.setPadding({ top: 78, left: 316, right: 0, bottom: 92 });
  else map.setPadding({ top: 0, left: 0, right: 0, bottom: 92 });
  window.__map = map;

  var labelsEl = document.createElement("div");
  labelsEl.id = "labels";
  map.getContainer().appendChild(labelsEl);
  var ringsEl = document.createElement("div");
  ringsEl.id = "rings";
  map.getContainer().appendChild(ringsEl);

  // ---------- 状态 ----------
  var DATA = null, rows = [], rowById = {}, geo = null;
  var yi = 0, searchKw = "", labelOn = true, ringsOn = true;
  var detailEl = document.getElementById("detail-card"), detailBody = document.getElementById("detail-body");
  var popupIso = null, pinned = false, hoveredId = null, selectedId = null;
  var playing = null, rafPending = false;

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
  // 人口 JSON 单位为百万人 → 中文「万 / 亿」
  function fmtPop(v) {
    if (v == null || !isFinite(v)) return "—";
    var p = v * 1e6;
    if (p >= 1e8) return (p / 1e8).toFixed(2) + "亿";
    if (p >= 1e4) { var w = p / 1e4; return (w >= 1000 ? Math.round(w) : w.toFixed(w >= 100 ? 0 : 1)) + "万"; }
    return Math.round(p) + "";
  }
  function bigPop(v) {
    if (v == null || !isFinite(v)) return ["—", ""];
    var p = v * 1e6;
    if (p >= 1e8) return [(p / 1e8).toFixed(2), " 亿人"];
    if (p >= 1e4) return [(p / 1e4).toFixed(0), " 万人"];
    return [Math.round(p) + "", " 人"];
  }
  function fmtDelta(v) {
    if (v == null || !isFinite(v)) return "—";
    var s = v >= 0 ? "+" : "−";
    var a = Math.abs(v) * 1e6;
    if (a >= 1e8) return s + (a / 1e8).toFixed(2) + "亿";
    if (a >= 1e4) { var w = a / 1e4; return s + (w >= 1000 ? Math.round(w) : w.toFixed(w >= 100 ? 0 : 1)) + "万"; }
    return s + Math.round(a);
  }
  function valueOf(a2, idx) {
    if (!DATA || !a2 || !DATA.countries[a2]) return null;
    var v = DATA.countries[a2][idx];
    return v == null || !isFinite(v) ? null : v;
  }
  function regionValue(k, idx) {
    if (!DATA || !DATA.regions || !DATA.regions[k]) return null;
    var v = DATA.regions[k][idx];
    return v == null || !isFinite(v) ? null : v;
  }
  function worldValue(idx) {
    if (!DATA || !DATA.world) return null;
    var v = DATA.world[idx];
    return v == null || !isFinite(v) ? null : v;
  }
  function colorFor(v) {
    if (v == null) return NO_DATA;
    for (var i = 0; i < STOPS.length; i++) if (v < STOPS[i].v) return STOPS[i].c;
    return STOPS[STOPS.length - 1].c;
  }
  function rankOf(a2) {
    var v = valueOf(a2, yi);
    if (v == null) return null;
    var better = 0;
    for (var i = 0; i < rows.length; i++) {
      var x = valueOf(rows[i].a2, yi);
      if (x != null && x > v) better++;
    }
    return better + 1;
  }
  function coveredCount() {
    var n = 0;
    for (var i = 0; i < rows.length; i++) if (valueOf(rows[i].a2, yi) != null) n++;
    return n;
  }

  // ---------- 详情卡 ----------
  function trendHTML(r) {
    var arr = DATA && DATA.countries && DATA.countries[r.a2];
    if (!arr || !arr.length) return "";
    var min = Infinity, max = -Infinity, first = -1, last = -1;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] == null || !isFinite(arr[i])) continue;
      if (min > arr[i]) min = arr[i];
      if (max < arr[i]) max = arr[i];
      if (first < 0) first = i;
      last = i;
    }
    if (first < 0 || last <= first) return "";
    var W = 280, H = 58, P = 6, span = max - min || 1;
    function px(i) { return P + i / (arr.length - 1) * (W - 2 * P); }
    function py(v) { return H - P - (v - min) / span * (H - 2 * P); }
    var d = "", area = "";
    for (var j = first; j <= last; j++) {
      if (arr[j] == null || !isFinite(arr[j])) continue;
      d += (d ? " L" : "M") + px(j).toFixed(1) + "," + py(arr[j]).toFixed(1);
    }
    area = d + " L" + px(last).toFixed(1) + "," + (H - P) + " L" + px(first).toFixed(1) + "," + (H - P) + " Z";
    var cv = valueOf(r.a2, yi);
    var cx = cv == null ? px(last) : px(yi), cy = cv == null ? py(arr[last]) : py(cv);
    return '<div class="trend"><div class="tr-title">' + DATA.years[0] + "—" + DATA.years[DATA.years.length - 1] + " 走势 · " +
      "低 " + fmtPop(min) + " / 高 " + fmtPop(max) + "</div>" +
      '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="历年人口走势">' +
      '<line class="tr-grid" x1="' + P + '" y1="' + (H - P) + '" x2="' + (W - P) + '" y2="' + (H - P) + '"></line>' +
      '<path d="' + area + '" fill="rgba(232,163,61,0.10)" stroke="none"></path>' +
      '<path class="tr-line" d="' + d + '"></path>' +
      '<circle class="tr-dot" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="3.2"></circle>' +
      '<text class="tr-lbl" x="' + P + '" y="' + (H - 1) + '">' + DATA.years[0] + "</text>" +
      '<text class="tr-lbl" x="' + (W - P) + '" y="' + (H - 1) + '" text-anchor="end">' + DATA.years[DATA.years.length - 1] + "</text>" +
      "</svg></div>";
  }

  function chinaRegionsHTML(r) {
    if (r.a2 !== "CN") return "";
    var special = [["HK", "中国香港"], ["MO", "中国澳门"], ["TW", "中国台湾"]];
    var h = '<div class="region-list"><span class="rl-title">中国各地区 · ' + DATA.years[yi] + " 年人口</span>";
    for (var i = 0; i < special.length; i++) {
      h += '<span class="rl-item">' + special[i][1] + " <b>" + fmtPop(regionValue(special[i][0], yi)) + "</b></span>";
    }
    return h + "</div>";
  }

  function popupHTML(r) {
    var v = valueOf(r.a2, yi), w = worldValue(yi), rk = rankOf(r.a2);
    var prev = yi > 0 ? valueOf(r.a2, yi - 1) : null;
    var delta = prev == null || v == null ? "—" : fmtDelta(v - prev);
    var share = v != null && w != null ? (v / w * 100).toFixed(2) + "%" : "—";
    var big = bigPop(v);
    var h = '<div class="pop" style="--c:' + colorFor(v) + '">';
    h += '<div class="bigshare">' + big[0] + "<small>" + big[1] + "</small></div>";
    h += "<h3>" + esc(r.name) + '<span class="era-tag" style="background:rgba(232,163,61,0.20);color:#f7d99a">' +
      DATA.years[yi] + "年" + (rk ? " · 第 " + rk + " 位" : "") + "</span></h3>";
    h += '<div class="sharehint">' + DATA.years[yi] + "年 · 年中人口" +
      (r.noISO ? " · 无统一 ISO 码" : "") + "</div>";
    var t = "";
    t += "<tr><td class='k'>国家 / 地区</td><td>" + esc(r.name) + (r.en && r.en !== r.name ? " · " + esc(r.en) : "") + "</td></tr>";
    t += "<tr><td class='k'>年中人口</td><td>" + fmtPop(v) + "</td></tr>";
    t += "<tr><td class='k'>占全球</td><td>" + share + "</td></tr>";
    t += "<tr><td class='k'>全球排名</td><td>" + (rk ? "第 " + rk + " 位 / " + coveredCount() + " 国" : "—") + "</td></tr>";
    t += "<tr><td class='k'>较上年</td><td>" + delta + "</td></tr>";
    t += "<tr><td class='k'>ISO 代码</td><td>" + (r.noISO ? "—" : esc(r.a2 || "—")) + "</td></tr>";
    h += '<table class="kv">' + t + "</table>";
    h += trendHTML(r);
    h += chinaRegionsHTML(r);
    h += '<div class="note">人口为年中总人口（男女合计）。数据源 Our World in Data，原始引用 UN World Population Prospects 2024；1950—2023 为估计值。国界数据已将台湾并入中国。</div>';
    return h + "</div>";
  }

  function setFeatureId(id, key, on) {
    if (id == null) return;
    var s = {}; s[key] = !!on;
    try { map.setFeatureState({ source: "countries", id: id }, s); } catch (e) {}
  }
  function showPopup(r, lngLat, id) {
    /* 详情固定在右上角，不跟随地图坐标定位；lngLat 仅为兼容原有调用签名。 */
    if (selectedId != null && selectedId !== id) setFeatureId(selectedId, "selected", false);
    if (id != null) { selectedId = id; setFeatureId(id, "selected", true); }
    detailBody.innerHTML = popupHTML(r);
    detailEl.classList.add("open");
    detailEl.setAttribute("aria-hidden", "false");
    detailEl.scrollTop = 0;
    popupIso = r.a2;
    pinned = true;
  }
  function removePopup() {
    detailEl.classList.remove("open");
    detailEl.setAttribute("aria-hidden", "true");
    detailBody.innerHTML = "";
    popupIso = null; pinned = false;
    if (selectedId != null) { setFeatureId(selectedId, "selected", false); selectedId = null; }
  }
  document.getElementById("detail-close").addEventListener("click", function () { removePopup(); writeHash(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && pinned) { removePopup(); writeHash(); }
  });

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
      } else {
        map.getCanvas().style.cursor = "";
        if (hoveredId != null) { setFeatureId(hoveredId, "hover", false); hoveredId = null; }
      }
    });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
      if (fs.length) {
        var f = fs[0], r = rowByFeature(f);
        if (r) { showPopup(r, e.lngLat.toArray(), f.id); writeHash(); }
      } else { removePopup(); writeHash(); }
    });
  }

  // ---------- 环形节点：半径 ∝ √人口，stroke-only + 亮核 + 柔光 ----------
  var RING_MIN = isMobile ? 12 : 30; // 仅画人口 ≥ 该值（百万人）的国家
  function updateRings() {
    if (!ringsOn || !DATA) { ringsEl.innerHTML = ""; return; }
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 322 : 20;
    var svg = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">';
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i], c = asArray(r.center), v = valueOf(r.a2, yi);
      if (c.length < 2 || !isFinite(c[0]) || v == null || v < RING_MIN) continue;
      var rad = 3.5 + Math.sqrt(v) * 0.78;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([c[0] + k * 360, c[1]]);
        if (p.x < leftEdge - 40 || p.x > w - 8 || p.y < 8 || p.y > h - 40) continue;
        svg += '<g class="ring-node" data-key="' + esc(r.a2) + '" style="cursor:pointer">' +
          '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + rad.toFixed(1) +
          '" fill="rgba(232,163,61,0.05)" stroke="rgba(240,197,131,0.88)" stroke-width="1.4" style="filter:drop-shadow(0 0 4px rgba(232,163,61,0.55))"></circle>' +
          '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="2.2" fill="#ffe6b8"></circle>' +
          "</g>";
      }
    }
    ringsEl.innerHTML = svg + "</svg>";
    var gs = ringsEl.querySelectorAll(".ring-node");
    for (var m = 0; m < gs.length; m++) gs[m].addEventListener("click", function () {
      focusRow(rowById[this.getAttribute("data-key")], null);
    });
  }

  // ---------- 标注：国家名 + 当前人口，碰撞网格 ----------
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
      var v = valueOf(r.a2, yi);
      /* renderWorldCopies=true：标注必须按 k=-1..1 投影世界副本 */
      for (var k = -1; k <= 1; k++) {
        var p = map.project([c[0] + k * 360, c[1]]);
        if (p.x < leftEdge || p.x > w - 54 || p.y < 24 || p.y > h - 60) continue;
        cands.push({ r: r, v: v, x: p.x, y: p.y, rank: (v == null ? 2 : 0) + (v != null && v >= 100 ? 0 : 1) });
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
        esc(t.r.name) + '<span class="cc">' + fmtPop(t.v) + "</span></div>";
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
    requestAnimationFrame(function () { rafPending = false; updateLabels(); updateRings(); });
  }

  // ---------- 榜单与统计 ----------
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
      (r.a2 || "").toLowerCase() === q;
  }
  function buildList() {
    var list = document.getElementById("city-list");
    var items = rows.filter(function (r) { return matchRow(r, searchKw); });
    items.sort(function (a, b) {
      var av = valueOf(a.a2, yi), bv = valueOf(b.a2, yi);
      return (bv == null ? -1 : bv) - (av == null ? -1 : av) || a.name.localeCompare(b.name, "zh");
    });
    if (!items.length) list.innerHTML = '<div class="list-empty">没有匹配的国家</div>';
    else {
      list.innerHTML = items.map(function (r, i) {
        var v = valueOf(r.a2, yi);
        return '<button class="city-item" data-key="' + esc(r.a2) + '" style="border-left-color:' + colorFor(v) + '">' +
          '<div class="ci-top"><span class="ci-name"><span class="ci-rank">' + (i + 1) + "</span>" + esc(r.name) + "</span>" +
          '<span class="ci-count">' + fmtPop(v) + "</span></div>" +
          '<div class="ci-meta">' + esc(r.en || "") + " · " + (r.noISO ? "无统一 ISO 码" : esc(r.a2)) + "</div></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () {
      focusRow(rowById[this.getAttribute("data-key")], this);
    });
    document.getElementById("list-count").textContent = "共 " + items.length + " 个国家/地区 · 按人口降序";
  }
  function updateStats() {
    var covered = 0, topIso = null, topV = -1;
    for (var i = 0; i < rows.length; i++) {
      var v = valueOf(rows[i].a2, yi);
      if (v != null) { covered++; if (v > topV) { topV = v; topIso = rows[i].a2; } }
    }
    document.getElementById("stat-countries").textContent = covered;
    document.getElementById("stat-global").textContent = fmtPop(worldValue(yi));
    document.getElementById("stat-top").textContent = topIso ? fmtPop(topV) : "—";
    document.getElementById("stat-year").textContent = DATA.years[yi];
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
        '<span class="tag">' + fmtPop(valueOf(r.a2, yi)) + "</span></li>";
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
  function buildTimeline() {
    var slider = document.getElementById("tl-slider");
    slider.max = String(DATA.years.length - 1);
    slider.value = String(yi);
    var ys = DATA.years, mid = ys[Math.floor((ys.length - 1) / 2)];
    document.getElementById("tl-scale").innerHTML = "<span>" + ys[0] + "</span><span>" + mid + "</span><span>" + ys[ys.length - 1] + "</span>";
    slider.addEventListener("input", function () { setYear(parseInt(this.value, 10)); });
  }
  function updateTimeline() {
    document.getElementById("tl-year").textContent = DATA.years[yi] + "年";
    document.getElementById("tl-cum").innerHTML = "全球 <b>" + fmtPop(worldValue(yi)) + "</b>";
    document.getElementById("tl-slider").value = String(yi);
  }

  // ---------- 核心：年份切换 ----------
  function refreshMap() {
    if (!geo || !DATA) return;
    var src = map.getSource("countries");
    if (!src) return;
    var fc = { type: "FeatureCollection", features: [] };
    for (var i = 0; i < geo.features.length; i++) {
      var f = geo.features[i], a2 = f.properties && f.properties.a2;
      var v = valueOf(a2, yi);
      f.properties.pop = v == null ? -1 : v;
      fc.features.push(f);
    }
    src.setData(fc);
  }
  function refreshAll() {
    updateStats(); buildList(); updateTimeline();
    refreshMap(); requestLabelUpdate();
    if (popupIso && detailEl.classList.contains("open")) {
      var r = rowById[popupIso];
      if (r) detailBody.innerHTML = popupHTML(r);
    }
  }
  function setYear(v) {
    if (!DATA || v < 0 || v >= DATA.years.length) return;
    yi = v; refreshAll(); writeHash();
  }
  function togglePlay() {
    var btn = document.getElementById("tl-play");
    if (playing) {
      clearInterval(playing); playing = null;
      btn.classList.remove("playing"); btn.textContent = "▶"; btn.setAttribute("aria-label", "播放年份变化");
      return;
    }
    btn.classList.add("playing"); btn.textContent = "❚❚"; btn.setAttribute("aria-label", "暂停年份变化");
    playing = setInterval(function () { setYear((yi + 1) % DATA.years.length); }, 320);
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
  bindToggle("toggleRings", function (on) { ringsOn = on; requestLabelUpdate(); });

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
    p.y = String(yi);
    if (popupIso) p.c = popupIso; else delete p.c;
    var s = Object.keys(p).map(function (k) { return k + "=" + encodeURIComponent(p[k]); }).join("&");
    try { history.replaceState(null, "", "#" + s); } catch (e) { location.hash = s; }
  }
  function applyHash() {
    if (!DATA) return;
    var p = readHash(), idx = parseInt(p.y, 10);
    yi = !isNaN(idx) && idx >= 0 && idx < DATA.years.length ? idx : DATA.years.length - 1;
  }

  // ---------- 启动 ----------
  map.on("load", function () { bindCountryEvents(); });
  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);

  Promise.all([
    fetch("data/countries.geojson").then(function (r) { return r.json(); }),
    fetch("data/population.json").then(function (r) { return r.json(); })
  ]).then(function (res) {
    geo = res[0]; DATA = res[1];
    rows = geo.features.map(function (f) {
      var p = f.properties;
      return { a2: p.a2, name: p.name_zh || p.name, en: p.name, center: p.center, noISO: !!p.noISO };
    }).filter(function (r) { return r.a2 && r.name && r.a2 !== "AQ"; });
    for (var i = 0; i < rows.length; i++) rowById[rows[i].a2] = rows[i];
    applyHash();
    buildLegend(); buildTimeline(); refreshAll();
    var p = readHash();
    if (p.c && rowById[p.c]) setTimeout(function () { focusRow(rowById[p.c], null); }, 500);
  }).catch(function (e) {
    console.error("数据加载失败", e);
    document.getElementById("list-count").textContent = "数据加载失败，请检查网络后刷新";
  });
})();
