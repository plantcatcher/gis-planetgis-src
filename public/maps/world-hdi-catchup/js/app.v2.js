/* 全球极高人类发展追平分布图 · 互动逻辑
   1990—2025 逐年回放各国 HDI 四档（低/中/高/极高），极高门槛 0.800；
   国界 choropleth 预置 h<年>/g<年> 字段，切年只换 fill-color 表达式字段名，不逐帧 setData；
   微型国家用代表点；左侧榜单按当年 HDI 排序，可筛极高组 / 高组 / 追平者；
   点击国家看详情卡（HDI、排名、四档、首次入极高组年份、1990→2025 增幅）。
   数据口径：UNDP《2026 年人类发展报告》统计附表 1/2（2026-12-01 发布），
   195 国/地区逐年的 HDI 与 2025 分组、排名；中国香港并入中国，台湾已并入中国国界。
   中国 2022 年三位小数值 0.800，按报告官方口径 2025 年首次入极高组，本图按官方口径处理。
   合规：全球 WGS84 不转 GCJ-02；renderWorldCopies=true；跨 180° 国界已切割。 */
(function () {
  "use strict";

  // 四档配色：低=深灰蓝（贴近背景）/ 中=青 / 高=亮青 / 极高=金（头部才进金色）
  var BANDS = [
    { g: 0, name: "低", range: "< 0.550", color: "#1d2b3a" },
    { g: 1, name: "中", range: "0.550–0.699", color: "#2f8f9d" },
    { g: 2, name: "高", range: "0.700–0.799", color: "#5cc8c0" },
    { g: 3, name: "极高", range: "≥ 0.800", color: "#e7b24a" }
  ];
  var COLOR_BY_G = ["#1d2b3a", "#2f8f9d", "#5cc8c0", "#e7b24a"];
  function bandOf(h) {
    if (h == null || !isFinite(h)) return -1;
    if (h >= 0.8) return 3;
    if (h >= 0.7) return 2;
    if (h >= 0.55) return 1;
    return 0;
  }
  function colorOf(h) { return COLOR_BY_G[bandOf(h)] || "#64748b"; }

  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.15 : 1.5;
  var MIN_ZOOM = isMobile ? 0 : 1.5;

  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";

  function fillExpr(year) {
    // 预置字段 g<年>：-1 无数据 / 0 低 / 1 中 / 2 高 / 3 极高
    return ["match", ["get", "g" + year], 0, COLOR_BY_G[0], 1, COLOR_BY_G[1],
            2, COLOR_BY_G[2], 3, COLOR_BY_G[3], "rgba(0,0,0,0)"];
  }

  var mapStyle = {
    version: 8,
    sources: {
      esri_img:    { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      esri_relief: { type: "raster", tiles: [ESRI_RELIEF], tileSize: 256, attribution: "Esri World Shaded Relief" },
      countries:   { type: "geojson", data: "data/country-fills.geojson" },
      stores:      { type: "geojson", data: "data/stores.geojson", promoteId: "id" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0b1220" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.9, "raster-brightness-max": 0.62, "raster-saturation": -0.45 } },
      { id: "esri-relief", type: "raster", source: "esri_relief", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.85 } },
      {
        id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": fillExpr(2025),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.5, 0.68, 4.5, 0.42, 7.0, 0]
        }
      },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#7590a8", "line-width": 0.6, "line-opacity": 0.42 } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [-20, 28] : [-4, 25],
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
  var countries = [], meta = {}, byIso = {}, storePts = [];
  var viewYear = 2025, filter = "all", searchKw = "";
  var labelOn = true, popup = null, popupId = null, pinned = false;
  var rafPending = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }
  function hdi3(v) { return (v == null || !isFinite(v)) ? "–" : Number(v).toFixed(3); }
  function isCatchup(r) { return r && r.hdi1990 != null && r.hdi1990 < 0.55 && r.hdi != null && r.hdi >= 0.8; }
  function valueAt(r, y) { return r.series && r.series[y] != null ? r.series[y] : null; }
  function groupAt(r, y) { return r.groups && r.groups[y] ? r.groups[y] : (bandOf(valueAt(r, y)) >= 0 ? BANDS[bandOf(valueAt(r, y))].name : "未知"); }
  function rankOf(r) { return r.rank || "–"; }

  // ---------- 详情卡 ----------
  function popupHTML(r, y) {
    var h = valueAt(r, y), g = groupAt(r, y), col = colorOf(h);
    var tagCls = g === "极高" ? "vh" : g === "高" ? "high" : g === "中" ? "mid" : "low";
    var tag = '<span class="era-tag ' + tagCls + '">' + esc(g) + "</span>";
    if (isCatchup(r)) tag += '<span class="era-tag catchup">低组起步 · 追平</span>';
    var rows = "";
    rows += row("地区", esc(r.region));
    rows += row(y + " 年 HDI", "<b>" + hdi3(h) + "</b>");
    rows += row("2025 排名", "第 " + esc(rankOf(r)) + " 位");
    rows += row("1990 HDI", hdi3(r.hdi1990) + (r.hdi1990 != null ? "（" + (r.hdi1990 < 0.55 ? "低" : r.hdi1990 < 0.7 ? "中" : r.hdi1990 < 0.8 ? "高" : "极高") + "）" : ""));
    if (r.hdi1990 != null && r.hdi != null) {
      var delta = Math.round((r.hdi / r.hdi1990 - 1) * 1000) / 10;
      rows += row("35 年变化", '<span class="delta-up">+' + delta + "%</span>");
    }
    rows += row("首次进极高组", r.firstVH ? r.firstVH + " 年" : "截至 2025 未入组");
    if (r.iso === "CHN") {
      rows += row("中国香港", "HDI " + hdi3(r.hkHdi) + " · 第 " + esc(r.hkRank) + " 位（并入中国口径）");
      rows += row("口径说明", "2022 年三位小数值为 0.800，按 UNDP 官方口径 2025 年首次入极高组");
    }
    var note = "HDI 由健康（预期寿命）、教育（受教育年限）与收入（人均 GNI）三个维度合成，"
             + "极高门槛为 0.800。数据源：UNDP《2026 年人类发展报告》统计附表（2026-12-01 发布）。";
    return '<div class="pop" style="--c:' + col + '">' +
      "<h3>" + esc(r.name) + tag + "</h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="note">' + note + "</div></div>";
  }

  function validLngLat(v) {
    if (!v) return null;
    if (Array.isArray(v) && v.length >= 2 && isFinite(v[0]) && isFinite(v[1])) return { lng: v[0], lat: v[1] };
    return (isFinite(v.lng) && isFinite(v.lat)) ? v : null;
  }
  function showPopup(r, lngLat) {
    var ll = validLngLat(lngLat);
    if (!ll) ll = map.getCenter();
    var html = popupHTML(r, viewYear);
    if (popup && popupId === r.iso) {
      popup.setLngLat(ll).setHTML(html);
      return;
    }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 12, closeButton: true, closeOnClick: false,
      className: "wmt-popup", maxWidth: "330px" })
      .setLngLat(ll).setHTML(html).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    popupId = r.iso;
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupId = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popup && pinned) removePopup(); });

  // ---------- 国家点位（详情卡定位用） ----------
  var pointByIso = {};
  function ensurePoint(r) {
    if (pointByIso[r.iso]) return pointByIso[r.iso];
    var c = null;
    for (var i = 0; i < storePts.length; i++) {
      if (storePts[i].properties.id === r.iso) { c = storePts[i].geometry.coordinates; break; }
    }
    if (!c) {
      var fs = map.querySourceFeatures("countries", { sourceLayer: undefined }) || [];
      for (var j = 0; j < fs.length; j++) {
        if (fs[j].properties.iso3 === r.iso) {
          var g = fs[j].geometry;
          var ring = g.type === "Polygon" ? g.coordinates[0] : (g.coordinates[0] && g.coordinates[0][0]);
          if (ring && ring.length) {
            c = centroid(ring);
            break;
          }
        }
      }
    }
    pointByIso[r.iso] = c || [-4, 25];
    return pointByIso[r.iso];
  }
  function centroid(ring) {
    var x = 0, y = 0, n = 0;
    for (var i = 0; i < ring.length - 1; i += Math.max(1, Math.floor(ring.length / 64))) {
      x += ring[i][0]; y += ring[i][1]; n++;
    }
    return n ? [x / n, y / n] : [-4, 25];
  }

  // ---------- 国家标注（DOM，按 ±360 世界副本投影） ----------
  var LBL_MIN_DIST = isMobile ? 52 : 74;
  // 顶部 UI（标题 / 副标题 / 追平横幅）会遮挡标注，按实际高度让位
  var LBL_TOP_EDGE = isMobile ? 138 : 118;
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom();
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 320 : 40;
    var cands = [];
    for (var i = 0; i < countries.length; i++) {
      var r = countries[i];
      var hval = valueAt(r, viewYear);
      if (hval == null) continue;
      // 极高组与追平者优先标注；zoom 越高显示越多的高组
      var priority = isCatchup(r) ? 3 : bandOf(hval) === 3 ? 2 : bandOf(hval) === 2 ? 1 : 0;
      var need = priority === 3 ? 0.6 : priority === 2 ? (isMobile ? 0.3 : 1.4) : 2.4;
      if (z < need) continue;
      var c = ensurePoint(r);
      for (var k = -1; k <= 1; k++) {
        var p = map.project([c[0] + k * 360, c[1]]);
        if (p.x < leftEdge || p.x > w - 50 || p.y < Math.min(LBL_TOP_EDGE, h * 0.34) || p.y > h - 30) continue;
        cands.push({ r: r, x: p.x, y: p.y, p: priority });
      }
    }
    cands.sort(function (a, b) { return b.p - a.p || (valueAt(b.r, viewYear) || 0) - (valueAt(a.r, viewYear) || 0); });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 14 : 30;
    for (var q = 0; q < cands.length && n < MAX; q++) {
      var t = cands[q];
      var lx = (t.x - 46 < leftEdge) ? t.x + 46 : t.x;
      var gx = Math.floor(lx / LBL_MIN_DIST), gy = Math.floor(t.y / LBL_MIN_DIST), hit = false;
      for (var ax = gx - 1; ax <= gx + 1 && !hit; ax++)
        for (var ay = gy - 1; ay <= gy + 1 && !hit; ay++) {
          var bucket = grid[ax + "," + ay];
          if (!bucket) continue;
          for (var bi = 0; bi < bucket.length; bi++) {
            var o = bucket[bi], dx = o[0] - lx, dy = o[1] - t.y;
            if (dx * dx + dy * dy < LBL_MIN_DIST * LBL_MIN_DIST) { hit = true; break; }
          }
        }
      if (hit) continue;
      (grid[gx + "," + gy] || (grid[gx + "," + gy] = [])).push([lx, t.y]);
      html += '<div class="city-lbl' + (isCatchup(t.r) ? " is-catchup" : "") + '" data-iso="' + esc(t.r.iso) +
        '" style="left:' + lx + "px;top:" + t.y + 'px">' + esc(t.r.name) +
        '<span class="cc">' + hdi3(valueAt(t.r, viewYear)) + "</span></div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".city-lbl");
    for (var m = 0; m < els.length; m++) {
      els[m].addEventListener("click", function () { focusCountry(this.getAttribute("data-iso"), null); });
    }
  }
  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  // ---------- 左侧榜单 ----------
  function updateStats() {
    var vh = 0;
    for (var i = 0; i < countries.length; i++) if (bandOf(valueAt(countries[i], viewYear)) === 3) vh++;
    document.getElementById("stat-vh").textContent = vh;
    var cn = byIso.CHN;
    document.getElementById("stat-cn").textContent = cn ? hdi3(valueAt(cn, viewYear)) : "–";
    document.getElementById("stat-rank").textContent = cn ? (cn.rank ? "第 " + cn.rank : "–") : "–";
  }
  function buildLegend() {
    document.getElementById("era-filter").innerHTML = BANDS.map(function (b) {
      return '<span class="lg-item"><i style="background:' + b.color + '"></i>' + b.name + " " + b.range + "</span>";
    }).join("");
  }
  function buildList() {
    var list = document.getElementById("city-list");
    var kw = searchKw.toLowerCase();
    var items = countries.filter(function (r) {
      var h = valueAt(r, viewYear);
      if (h == null) return false;
      if (filter === "catchup") return isCatchup(r);
      if (filter === "极高" || filter === "高") return groupAt(r, viewYear) === filter;
      return true;
    }).filter(function (r) {
      if (!kw) return true;
      return r.name.toLowerCase().indexOf(kw) >= 0 || (r.nameEn || "").toLowerCase().indexOf(kw) >= 0 || r.iso.toLowerCase().indexOf(kw) >= 0;
    });
    items.sort(function (a, b) { return (valueAt(b, viewYear) || 0) - (valueAt(a, viewYear) || 0); });
    if (!items.length) {
      list.innerHTML = '<div class="list-empty">没有匹配的国家 / 地区</div>';
    } else {
      list.innerHTML = items.map(function (r) {
        var h = valueAt(r, viewYear);
        var mark = isCatchup(r) ? " ★" : "";
        return '<button class="city-item' + (isCatchup(r) ? " is-catchup" : "") + '" data-iso="' + esc(r.iso) + '">' +
          '<div class="ci-top"><span class="ci-name">' + esc(r.name) + mark + "</span>" +
          '<span class="ci-count">' + hdi3(h) + "</span></div>" +
          '<div class="ci-meta">' + esc(r.region) + " · " + esc(groupAt(r, viewYear)) +
          " · 第 " + esc(rankOf(r)) + " 位" + (r.firstVH ? " · " + r.firstVH + " 入极高" : "") + "</div></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () { focusCountry(this.dataset.iso, this); });
    document.getElementById("list-count").textContent = "共 " + items.length + " 个国家 / 地区 · ★ 追平者";
  }
  function focusCountry(iso, btn) {
    var r = byIso[iso];
    if (!r) return;
    if (window.matchMedia("(max-width: 760px)").matches) {
      sidePanel.classList.add("collapsed");
      document.getElementById("panel-open").setAttribute("aria-expanded", "false");
    }
    if (btn) {
      var old = document.querySelectorAll(".city-item.is-selected");
      for (var k = 0; k < old.length; k++) old[k].classList.remove("is-selected");
      btn.classList.add("is-selected");
    }
    var c = ensurePoint(r);
    map.flyTo({ center: c, zoom: 4.4, speed: 1.2, curve: 1.4 });
    map.once("moveend", function () { showPopup(r, c); pinned = true; });
  }

  // ---------- 点击填色 / 代表点 ----------
  function bindCountryEvents() {
    var hovered = null;
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill", "stores-circle"] });
      if (fs.length) {
        map.getCanvas().style.cursor = "pointer";
        var f = fs[0];
        var iso = f.properties.iso3 || f.properties.id;
        var r = byIso[iso];
        if (r && !pinned) showPopup(r, e.lngLat.toArray());
      } else {
        map.getCanvas().style.cursor = "";
        if (!pinned) removePopup();
      }
    });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill", "stores-circle"] });
      if (fs.length) {
        var f = fs[0];
        var iso = f.properties.iso3 || f.properties.id;
        var r = byIso[iso];
        if (r) { showPopup(r, e.lngLat.toArray()); pinned = true; }
      } else {
        removePopup();
      }
    });
  }

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search");
  var searchResult = document.getElementById("searchResult");
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var hits = countries.filter(function (r) {
      return r.name.indexOf(q) >= 0 || (r.nameEn || "").toLowerCase().indexOf(q.toLowerCase()) >= 0 ||
             r.iso.toLowerCase().indexOf(q.toLowerCase()) >= 0;
    }).slice(0, 20);
    if (!hits.length) { searchResult.innerHTML = '<li class="empty">无匹配国家</li>'; searchResult.classList.add("has-hits"); return; }
    searchResult.innerHTML = hits.map(function (r) {
      return '<li data-iso="' + esc(r.iso) + '"><span>' + esc(r.name) + "</span>" +
        '<span class="tag">' + esc(groupAt(r, viewYear)) + " · " + hdi3(valueAt(r, viewYear)) + "</span></li>";
    }).join("");
    searchResult.classList.add("has-hits");
  }
  searchInput.addEventListener("input", function () { searchKw = this.value.trim(); renderSearch(searchKw); buildList(); });
  searchResult.addEventListener("click", function (e) {
    var li = e.target.closest("li"); if (!li || !li.dataset.iso) return;
    var iso = li.dataset.iso;
    searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); searchInput.value = ""; searchKw = "";
    buildList();
    focusCountry(iso, null);
  });

  // ---------- 底图与叠加 ----------
  var optsBtn = document.getElementById("map-opts-btn");
  var optsPanel = document.getElementById("map-opts");
  function setOptsOpen(open) { optsPanel.classList.toggle("open", open); optsBtn.setAttribute("aria-expanded", String(open)); }
  optsBtn.addEventListener("click", function (e) { e.stopPropagation(); setOptsOpen(!optsPanel.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (optsPanel.classList.contains("open") && !optsPanel.contains(e.target)) setOptsOpen(false); });

  function setVis(id, on) { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none"); }
  function setBasemap(mode) {
    setVis("esri-img", mode === "img");
    setVis("esri-relief", mode === "vec");
    var opts = document.querySelectorAll(".bm-opt");
    for (var i = 0; i < opts.length; i++) { var r = opts[i].querySelector("input"); if (r) opts[i].classList.toggle("active", r.checked); }
  }
  var bmRadios = document.querySelectorAll('input[name="basemap"]');
  for (var bi = 0; bi < bmRadios.length; bi++) bmRadios[bi].addEventListener("change", function () { setBasemap(this.value); });
  var bmChecked = document.querySelector('input[name="basemap"]:checked');
  setBasemap(bmChecked ? bmChecked.value : "none");

  function bindToggle(id, fn) {
    var btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleProv", function (on) { setVis("country-fill", on); setVis("country-line", on); setVis("stores-circle", on); });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });

  var provSel = document.getElementById("prov-select");
  provSel.addEventListener("change", function () { filter = this.value; buildList(); });

  // ---------- 目录开合 ----------
  var sidePanel = document.getElementById("side-panel");
  var drawerHandle = document.getElementById("drawer-handle");
  if (window.matchMedia("(max-width: 760px)").matches) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () { var c = sidePanel.classList.toggle("collapsed"); this.setAttribute("aria-expanded", String(!c)); });
  document.getElementById("panel-close").addEventListener("click", function () { sidePanel.classList.add("collapsed"); document.getElementById("panel-open").setAttribute("aria-expanded", "false"); });
  document.getElementById("panel-open").addEventListener("click", function () { sidePanel.classList.remove("collapsed"); this.setAttribute("aria-expanded", "true"); });

  // ---------- 时间轴 ----------
  var tlSlider = document.getElementById("tl-slider");
  var tlYear = document.getElementById("tl-year");
  var tlCum = document.getElementById("tl-cum");
  var tlPlay = document.getElementById("tl-play");
  function updateTimelineUI() {
    var vh = 0;
    for (var i = 0; i < countries.length; i++) if (bandOf(valueAt(countries[i], viewYear)) === 3) vh++;
    tlSlider.value = viewYear;
    tlYear.textContent = isMobile ? (viewYear + " 年") : (viewYear + " 年 · 极高组 " + vh + " 国");
    var cn = byIso.CHN;
    var h = cn ? valueAt(cn, viewYear) : null;
    tlCum.innerHTML = "中国 HDI <b>" + hdi3(h) + "</b> · " +
      (cn && groupAt(cn, viewYear) === "极高" ? "极高组" : "未入极高组");
  }
  function onYearChange() {
    viewYear = Number(tlSlider.value);
    if (map.getLayer("country-fill")) map.setPaintProperty("country-fill", "fill-color", fillExpr(viewYear));
    updateStats(); buildList(); updateTimelineUI(); requestLabelUpdate();
    if (popup && popupId) {
      var r = byIso[popupId];
      if (r) popup.setHTML(popupHTML(r, viewYear));
    }
  }
  tlSlider.addEventListener("input", onYearChange);
  var playing = false, playTimer = null;
  function stopPlay() { playing = false; if (playTimer) clearInterval(playTimer); playTimer = null; tlPlay.classList.remove("playing"); tlPlay.textContent = "▶"; }
  function startPlay() {
    if (viewYear >= 2025) { viewYear = 1990; tlSlider.value = 1990; onYearChange(); }
    playing = true; tlPlay.classList.add("playing"); tlPlay.textContent = "⏸";
    playTimer = setInterval(function () {
      if (viewYear >= 2025) { stopPlay(); return; }
      viewYear++; tlSlider.value = viewYear; onYearChange();
    }, 220);
  }
  tlPlay.addEventListener("click", function () { if (playing) stopPlay(); else startPlay(); });

  // ---------- 启动 ----------
  map.on("load", function () {
    bindCountryEvents();
    map.addLayer({
      id: "stores-halo", type: "circle", source: "stores",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.5, 11, 3, 16, 6, 26],
        "circle-color": "#e7b24a", "circle-opacity": 0.14, "circle-blur": 0.8
      }
    });
    map.addLayer({
      id: "stores-circle", type: "circle", source: "stores",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.5, 4.5, 3, 7, 6, 11],
        "circle-color": "#e7b24a",
        "circle-stroke-width": 1.4, "circle-stroke-color": "#fef3c7", "circle-stroke-opacity": 0.9,
        "circle-opacity": 0.9
      }
    });
  });

  fetch("data/countries.json").then(function (r) { return r.json(); }).then(function (d) {
    meta = d.meta; countries = d.countries;
    for (var i = 0; i < countries.length; i++) byIso[countries[i].iso] = countries[i];
    tlSlider.min = meta.yearMin; tlSlider.max = meta.yearMax;
    updateStats(); buildLegend(); buildList(); updateTimelineUI();
  }).catch(function (e) { console.error("countries.json 加载失败", e); });

  fetch("data/stores.geojson").then(function (r) { return r.json(); }).then(function (d) {
    storePts = d.features;
  }).catch(function (e) { console.error("stores.geojson 加载失败", e); });

  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
  map.on("styledata", requestLabelUpdate);
})();
