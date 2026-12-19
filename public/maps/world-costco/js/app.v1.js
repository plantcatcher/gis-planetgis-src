/* 全球 Costco（开市客）分布图 · 互动逻辑
   双范围：
   - 全球市场：13 个市场气泡（半径/颜色 = FY2026 10-K 门店数），Natural Earth 国界密度面，
     时间轴按首店年份回放 1983—2026 全球化进程。
   - 美国各州：49 个州/属地气泡 + 州界密度面（Costco 官网按州列表快照 637 家），
     按美国人口普查四大区 + 海外领地筛选。
   数据口径：全球 939 家（截至 2026-08-30，FY2026 10-K）；各州 637 家为官网快照，两者时点不同。
   合规：中国大陆 7 家 + 中国台湾 14 家按一个中国原则合并为「中国」市场；
        坐标为市场/州代表点，非门店门址；国界数据已将台湾并入中国。
   国际化：?lang=en 时共享 map-i18n.js 置 __mapI18nOn，配套 *_En 字段直接出英文。 */
(function () {
  "use strict";

  function isEN() { return window.__mapI18nOn === true; }
  function L(zh, en) { return isEN() ? en : zh; }
  function pick(p, key) { return (isEN() && p[key + "En"]) || p[key]; }

  // 门店数分级配色：深蓝（少）→ Costco 品牌蓝 → 品牌红（多）
  var STOPS = [
    [0, "#1b3b62"], [5, "#1f5f9c"], [20, "#0071CE"],
    [80, "#ffc220"], [300, "#e8452a"], [700, "#ff3b30"]
  ];
  function colorStops() {
    var out = ["interpolate", ["linear"], ["coalesce", ["get", "count"], 0]];
    for (var i = 0; i < STOPS.length; i++) { out.push(STOPS[i][0], STOPS[i][1]); }
    return out;
  }
  function countRadiusExpr() {
    var byCount = function (a, b, c, d, e, f) {
      return ["interpolate", ["linear"], ["coalesce", ["get", "count"], 0],
        1, a, 5, b, 20, c, 80, d, 300, e, 700, f];
    };
    return ["interpolate", ["linear"], ["zoom"],
      0,   byCount(1.5, 2.5, 3.5, 5, 8, 12),
      1.5, byCount(3, 5, 7, 10, 14, 20),
      3,   byCount(4, 6, 9, 13, 18, 26),
      5,   byCount(5, 8, 12, 17, 23, 32),
      8,   byCount(8, 12, 17, 25, 35, 48)
    ];
  }

  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.15 : 1.5;
  var MIN_ZOOM = isMobile ? 0 : 1.5;

  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";

  var mapStyle = {
    version: 8,
    sources: {
      esri_img:    { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      esri_relief: { type: "raster", tiles: [ESRI_RELIEF], tileSize: 256, attribution: "Esri World Shaded Relief" },
      countries:   { type: "geojson", data: "data/country-fills.geojson" },
      usStates:    { type: "geojson", data: "data/us-states.geojson" },
      stores:      { type: "geojson", data: "data/stores.geojson", promoteId: "id" },
      usBubbles:   { type: "geojson", data: "data/us-bubbles.geojson", promoteId: "id" }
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
          "fill-color": ["interpolate", ["linear"], ["coalesce", ["get", "storeCount"], 0],
            0, "#101c30", 20, "#1d3b5c", 100, "#2f6d8f", 400, "#8a6b16",
            647, "#e3182f"],
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.5, 0.72, 4.5, 0.40, 7.0, 0]
        }
      },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#7f95ad", "line-width": 0.6, "line-opacity": 0.5 } },
      {
        id: "us-fill", type: "fill", source: "usStates", layout: { visibility: "none" },
        paint: {
          "fill-color": ["interpolate", ["linear"], ["coalesce", ["get", "costcoCount"], 0],
            0, "#101c30", 5, "#1d3b5c", 15, "#2f6d8f", 35, "#8a6b16",
            100, "#a82119", 136, "#e3182f"],
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 2.2, 0.78, 6, 0.42, 9, 0]
        }
      },
      { id: "us-line", type: "line", source: "usStates", layout: { visibility: "none" },
        paint: { "line-color": "#93a9c0", "line-width": 0.7, "line-opacity": 0.6 } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [20, 25] : [-30, 28],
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
  var scope = "world";                       // world | us
  var markets = [], meta = {}, marketByIso = {}, continentCount = {};
  var usRows = [], usByIso = {}, usRegionCount = {};
  var countryRaw = null;
  var viewYear = 2026, labelOn = true, filterVal = "all", searchKw = "";
  var popup = null, popupId = null, pinned = false, rafPending = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function bandColor(c) {
    for (var i = STOPS.length - 1; i >= 0; i--) if (c >= STOPS[i][0]) return STOPS[i][1];
    return STOPS[0][1];
  }

  // ---------- 详情卡 ----------
  function marketPopup(p) {
    var col = bandColor(p.count);
    var rows = "";
    rows += row(L("大　洲", "Continent"), esc(pick(p, "continent")));
    rows += row(L("门店数", "Warehouses"), fmt(p.count));
    rows += row(L("全球占比", "Worldwide share"), Number(p.share || 0) + "%");
    rows += row(L("首店年份", "First warehouse"), esc(p.enterYear));
    if (pick(p, "note")) rows += row(L("备　注", "Notes"), esc(pick(p, "note")));
    return '<div class="pop" style="--c:' + col + '">' +
      "<h3>" + esc(pick(p, "name")) + '<span class="era-tag" style="background:' + col + ';color:#111">' + fmt(p.count) + "</span></h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="note">' + L(
        "门店数为 Costco FY2026 10-K 口径（2026-08-30）；坐标为市场代表点，非门店位置。中国大陆与中国台湾按一个中国原则合并为「中国」。",
        "Warehouse counts follow Costco FY2026 Form 10-K (2026-08-30). Points are market representative locations, not individual warehouses. Mainland China and Taiwan, China are combined as one China market under the one-China principle."
      ) + "</div></div>";
  }
  function statePopup(p) {
    var col = bandColor(p.count);
    var rows = "";
    rows += row(L("所属区域", "Region"), esc(pick(p, "region")));
    rows += row(L("门店数", "Warehouses"), fmt(p.count));
    rows += row(L("全美占比", "US share"), Number(p.share || 0) + "%");
    return '<div class="pop" style="--c:' + col + '">' +
      "<h3>" + esc(pick(p, "name")) + '<span class="era-tag" style="background:' + col + ';color:#111">' + fmt(p.count) + "</span></h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="note">' + L(
        "数据来自 Costco 官网按州门店列表（快照合计 637 家），与财年末 647 家的口径存在时点差异；坐标为州代表点。",
        "Source: Costco official warehouses-by-state list (snapshot total 637), which differs in timing from the 647 fiscal-year-end figure. Points are state representative locations."
      ) + "</div></div>";
  }

  function validLngLat(v) {
    if (!v) return null;
    if (Array.isArray(v) && v.length >= 2 && isFinite(v[0]) && isFinite(v[1])) return { lng: v[0], lat: v[1] };
    return (isFinite(v.lng) && isFinite(v.lat)) ? v : null;
  }
  function showPopup(id, lngLat, html) {
    var ll = validLngLat(lngLat);
    if (!ll) ll = map.getCenter();
    if (popup && popupId === id) { popup.setLngLat(ll); return; }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 12, closeButton: true, closeOnClick: false, className: "costco-popup", maxWidth: "320px" })
      .setLngLat(ll).setHTML(html).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    popupId = id;
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupId = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popup && pinned) removePopup(); });

  function activeLayers() {
    return scope === "world"
      ? ["stores-circle", "stores-exited"]
      : ["us-circle"];
  }
  function bindStoreEvents() {
    var hovered = null;
    var srcFor = function (layer) { return layer.indexOf("us-") === 0 ? "usBubbles" : "stores"; };
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: activeLayers() });
      if (fs.length) {
        map.getCanvas().style.cursor = "pointer";
        var f = fs[0], id = f.properties.id;
        if (hovered !== id) {
          if (hovered != null) map.setFeatureState({ source: srcFor(f.layer.id), id: hovered }, { hover: false });
          hovered = id;
          map.setFeatureState({ source: srcFor(f.layer.id), id: hovered }, { hover: true });
        }
        showPopup(id, e.lngLat, scope === "world" ? marketPopup(f.properties) : statePopup(f.properties));
      } else {
        map.getCanvas().style.cursor = "";
        if (hovered != null) {
          var s = scope === "world" ? "stores" : "usBubbles";
          map.setFeatureState({ source: s, id: hovered }, { hover: false }); hovered = null;
        }
        if (!pinned) removePopup();
      }
    });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: activeLayers() });
      if (fs.length) {
        var f = fs[0];
        if (hovered != null && hovered !== f.properties.id)
          map.setFeatureState({ source: srcFor(f.layer.id), id: hovered }, { hover: false });
        hovered = f.properties.id;
        map.setFeatureState({ source: srcFor(f.layer.id), id: hovered }, { hover: true });
        showPopup(f.properties.id, e.lngLat, scope === "world" ? marketPopup(f.properties) : statePopup(f.properties));
        pinned = true;
      } else removePopup();
    });
  }

  // ---------- 标注 ----------
  var LBL_MIN_DIST = isMobile ? 58 : 84;
  function currentRows() {
    return scope === "world" ? markets.filter(function (c) {
      return c.firstYear <= viewYear;
    }) : usRows;
  }
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom();
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 320 : 40;
    var cands = [], rows = currentRows();
    for (var i = 0; i < rows.length; i++) {
      var c = rows[i];
      if (filterVal !== "all" && c.iso !== "US" &&
          (scope === "world" ? c.continent : pick(c, "region")) !== filterVal) continue;
      var need = scope === "world"
        ? (c.count >= 300 ? 1.5 : c.count >= 80 ? 2.2 : c.count >= 20 ? 3.0 : c.count >= 5 ? 3.8 : 4.8)
        : (c.count >= 30 ? 2.4 : c.count >= 10 ? 3.0 : c.count >= 4 ? 3.8 : 4.6);
      if (isMobile) need -= 1.4;
      if (z < need) continue;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([c.lng + k * 360, c.lat]);
        if (p.x < leftEdge || p.x > w - 50 || p.y < 30 || p.y > h - 30) continue;
        cands.push({ c: c, x: p.x, y: p.y });
      }
    }
    cands.sort(function (a, b) { return b.c.count - a.c.count; });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 16 : 44;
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
      html += '<div class="city-lbl" data-iso="' + esc(t.c.iso) + '" style="left:' + lx + "px;top:" + t.y + 'px">' +
        esc(pick(t.c, "name")) + '<span class="cc">' + fmt(t.c.count) + "</span></div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".city-lbl");
    for (var m = 0; m < els.length; m++) els[m].addEventListener("click", function () { focusRow(this.getAttribute("data-iso")); });
  }
  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  // ---------- 统计 / 图例 / 目录 ----------
  function updateStats() {
    if (scope === "world") {
      document.getElementById("stat-stores").textContent = fmt(meta.total || 0);
      document.getElementById("stat-cities").textContent = meta.activeMarkets || 0;
      document.getElementById("stat-provs").textContent = meta.continents || 0;
      document.getElementById("stat-date").textContent = "08-30";
      document.getElementById("stat-date-lbl").textContent = "2026";
    } else {
      document.getElementById("stat-stores").textContent = fmt(637);
      document.getElementById("stat-cities").textContent = usRows.length;
      var regions = Object.keys(usRegionCount).length;
      document.getElementById("stat-provs").textContent = regions;
      document.getElementById("stat-date").textContent = "WEB";
      document.getElementById("stat-date-lbl").textContent = L("官网快照", "Site list");
    }
    var labels = scope === "world"
      ? [L("仓库数", "Warehouses"), L("在营市场", "Markets"), L("大洲", "Continents")]
      : [L("仓库数", "Warehouses"), L("州 / 属地", "States"), L("区域", "Regions")];
    document.getElementById("stat-stores-lbl").textContent = labels[0];
    document.getElementById("stat-cities-lbl").textContent = labels[1];
    document.getElementById("stat-provs-lbl").textContent = labels[2];
  }
  function buildLegend() {
    document.getElementById("era-filter").innerHTML = STOPS.map(function (s, i) {
      var label = i === 0 ? "<20" : (i === STOPS.length - 1 ? "≥" + fmt(s[0]) : fmt(s[0]));
      return '<span class="lg-item"><i style="background:' + s[1] + '"></i>' + label + "</span>";
    }).join("");
  }
  function buildFilterSelect() {
    var sel = document.getElementById("prov-select");
    var counts = scope === "world" ? continentCount : usRegionCount;
    var names = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    var allLabel = scope === "world"
      ? L("全部大洲", "All continents") + "（" + names.length + "）"
      : L("全部区域", "All regions") + "（" + names.length + "）";
    sel.innerHTML = '<option value="all">' + esc(allLabel) + "</option>" +
      names.map(function (n) {
        var label = scope === "world" ? n : n;
        return '<option value="' + esc(n) + '">' + esc(label) + "（" + fmt(counts[n]) + "）</option>";
      }).join("");
    // 选项文案英文：continent/region 字段已带 *En，用 value 回查
    if (isEN()) {
      var opts = sel.querySelectorAll("option");
      for (var i = 1; i < opts.length; i++) {
        var v = opts[i].value;
        var found = null;
        if (scope === "world") { for (var j = 0; j < markets.length; j++) if (markets[j].continent === v) { found = markets[j].continentEn; break; } }
        else { for (var k = 0; k < usRows.length; k++) if (usRows[k].region === v) { found = usRows[k].regionEn; break; } }
        if (found) opts[i].textContent = found + " (" + fmt(counts[v]) + ")";
      }
      opts[0].textContent = "All " + (scope === "world" ? "continents" : "regions") + " (" + names.length + ")";
    }
    sel.onchange = function () { filterVal = this.value; buildList(); requestLabelUpdate(); };
  }
  function buildList() {
    var list = document.getElementById("city-list");
    var kw = searchKw.toLowerCase();
    var items = (scope === "world" ? markets : usRows).filter(function (c) {
      if (scope === "world" && c.firstYear > viewYear) return false;
      var group = scope === "world" ? c.continent : c.region;
      if (filterVal !== "all" && group !== filterVal) return false;
      if (!kw) return true;
      return pick(c, "name").toLowerCase().indexOf(kw) >= 0 ||
             c.nameEn.toLowerCase().indexOf(kw) >= 0 || c.iso.toLowerCase().indexOf(kw) >= 0;
    });
    items.sort(function (a, b) { return b.count - a.count || pick(a, "name").localeCompare(pick(b, "name")); });
    if (!items.length) {
      list.innerHTML = '<div class="list-empty">' + L("没有匹配的地区", "No matching area") + "</div>";
    } else {
      list.innerHTML = items.map(function (c) {
        var meta2 = scope === "world"
          ? pick(c, "continent") + " · " + L("首店", "First") + " " + c.firstYear
          : pick(c, "region");
        return '<button class="city-item' + (c.exited ? " is-exited" : "") + '" data-iso="' + esc(c.iso) + '">' +
          '<div class="ci-top"><span class="ci-name">' + esc(pick(c, "name")) + "</span>" +
          '<span class="ci-count">' + fmt(c.count) + " " + L("家", "") + "</span></div>" +
          '<div class="ci-meta">' + esc(meta2) + (pick(c, "note") ? " · " + esc(pick(c, "note")) : "") + "</div></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () { focusRow(this.dataset.iso, this); });
    document.getElementById("list-count").textContent =
      L("共 ", "Total ") + items.length + (scope === "world"
        ? L(" 个市场 · 时间轴按首店年份过滤", " markets · timeline filtered by first-warehouse year")
        : L(" 个州 / 属地 · Costco 官网快照", " states/territories · Costco site snapshot"));
  }
  function rowByIso(iso) { return scope === "world" ? marketByIso[iso] : usByIso[iso]; }
  function fullProps(c) {
    if (scope === "world") return { id: c.iso, name: c.name, nameEn: c.nameEn, continent: c.continent,
      continentEn: c.continentEn, count: c.count, share: c.share, enterYear: c.firstYear,
      note: c.note, noteEn: c.noteEn, exited: c.exited };
    return { id: "US-" + c.iso, name: c.name, nameEn: c.nameEn, region: c.region,
      regionEn: c.regionEn, count: c.count, share: c.share };
  }
  function focusRow(iso, btn) {
    var c = rowByIso(iso);
    if (!c) return;
    if (window.matchMedia("(max-width: 760px)").matches) {
      sidePanel.classList.add("collapsed");
      document.getElementById("panel-open").setAttribute("aria-expanded", "false");
    }
    if (btn) {
      var old = document.querySelectorAll(".city-item.is-selected");
      for (var k = 0; k < old.length; k++) old[k].classList.remove("is-selected");
      btn.classList.add("is-selected");
    }
    var z = scope === "world"
      ? (c.count >= 300 ? 3.4 : c.count >= 80 ? 4.4 : 5.4)
      : (c.count >= 30 ? 5.4 : c.count >= 10 ? 6.2 : 7.0);
    map.flyTo({ center: [c.lng, c.lat], zoom: z, speed: 1.2, curve: 1.4 });
    map.once("moveend", function () {
      var p = fullProps(c);
      showPopup(scope === "world" ? c.iso : "US-" + c.iso, [c.lng, c.lat],
        scope === "world" ? marketPopup(p) : statePopup(p));
      pinned = true;
    });
  }

  // ---------- 时间轴过滤 ----------
  function updateCountryFills() {
    if (!countryRaw || !map.getSource("countries")) return;
    for (var i = 0; i < countryRaw.features.length; i++) {
      var p = countryRaw.features[i].properties;
      var m = marketByIso[p.costcoIso];
      p.storeCount = (m && m.firstYear <= viewYear) ? m.count : 0;
    }
    map.getSource("countries").setData(countryRaw);
  }
  function activeFilter() {
    return ["all", ["==", ["get", "exited"], false], ["<=", ["get", "enterYear"], viewYear]];
  }
  function applyFilter() {
    if (map.getLayer("stores-circle")) map.setFilter("stores-circle", activeFilter());
    if (map.getLayer("stores-halo")) map.setFilter("stores-halo", activeFilter());
    if (map.getLayer("stores-exited"))
      map.setFilter("stores-exited", ["all", ["==", ["get", "exited"], true], ["<=", ["get", "enterYear"], viewYear]]);
    updateCountryFills();
    requestLabelUpdate();
  }

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search");
  var searchResult = document.getElementById("searchResult");
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var hits = (scope === "world" ? markets : usRows).filter(function (c) {
      return pick(c, "name").indexOf(q) >= 0 || c.nameEn.toLowerCase().indexOf(q.toLowerCase()) >= 0 ||
             c.iso.toLowerCase().indexOf(q.toLowerCase()) >= 0;
    }).slice(0, 20);
    if (!hits.length) {
      searchResult.innerHTML = '<li class="empty">' + L("无匹配结果", "No results") + "</li>";
      searchResult.classList.add("has-hits"); return;
    }
    searchResult.innerHTML = hits.map(function (c) {
      return '<li data-iso="' + esc(c.iso) + '"><span>' + esc(pick(c, "name")) + "</span>" +
        '<span class="tag">' + esc(scope === "world" ? pick(c, "continent") : pick(c, "region")) +
        " · " + fmt(c.count) + "</span></li>";
    }).join("");
    searchResult.classList.add("has-hits");
  }
  searchInput.addEventListener("input", function () {
    searchKw = this.value.trim(); renderSearch(searchKw); buildList();
  });
  searchResult.addEventListener("click", function (e) {
    var li = e.target.closest("li"); if (!li || !li.dataset.iso) return;
    var iso = li.dataset.iso;
    searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); searchInput.value = ""; searchKw = "";
    buildList(); focusRow(iso);
  });

  // ---------- 底图与叠加 ----------
  var optsBtn = document.getElementById("map-opts-btn"), optsPanel = document.getElementById("map-opts");
  function setOptsOpen(open) { optsPanel.classList.toggle("open", open); optsBtn.setAttribute("aria-expanded", String(open)); }
  optsBtn.addEventListener("click", function (e) { e.stopPropagation(); setOptsOpen(!optsPanel.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (optsPanel.classList.contains("open") && !optsPanel.contains(e.target)) setOptsOpen(false); });
  function setVis(id, on) { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none"); }
  function setBasemap(mode) {
    setVis("esri-img", mode === "img"); setVis("esri-relief", mode === "vec");
    var opts = document.querySelectorAll(".bm-opt");
    for (var i = 0; i < opts.length; i++) { var r = opts[i].querySelector("input"); if (r) opts[i].classList.toggle("active", r.checked); }
  }
  var bmRadios = document.querySelectorAll('input[name="basemap"]');
  for (var bi = 0; bi < bmRadios.length; bi++) bmRadios[bi].addEventListener("change", function () { setBasemap(this.value); });
  setBasemap("none");
  function bindToggle(id, fn) {
    var btn = document.getElementById(id); if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleProv", function (on) {
    if (scope === "world") { setVis("country-fill", on); setVis("country-line", on); }
    else { setVis("us-fill", on); setVis("us-line", on); }
  });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });

  // ---------- 范围切换 ----------
  var sidePanel = document.getElementById("side-panel");
  function setScope(next) {
    if (next === scope) return;
    scope = next; filterVal = "all"; searchKw = ""; searchInput.value = "";
    removePopup();
    document.getElementById("scope-world").classList.toggle("active", scope === "world");
    document.getElementById("scope-us").classList.toggle("active", scope === "us");
    document.getElementById("scope-world").setAttribute("aria-pressed", String(scope === "world"));
    document.getElementById("scope-us").setAttribute("aria-pressed", String(scope === "us"));
    document.getElementById("timeline").classList.toggle("is-hidden", scope === "us");
    document.getElementById("scale-label").textContent = scope === "world"
      ? L("市场门店数（颜色越暖门店越多）", "Warehouses per market (warmer = more)")
      : L("各州门店数（颜色越暖门店越多）", "Warehouses per state (warmer = more)");
    document.getElementById("filter-label").textContent = scope === "world"
      ? L("大洲筛选", "Filter by continent") : L("区域筛选", "Filter by region");
    document.getElementById("src-note").textContent = scope === "world"
      ? L("数据源：Costco FY2026 10-K（2026-08-30）", "Source: Costco FY2026 Form 10-K (2026-08-30)")
      : L("数据源：Costco 官网按州列表（快照 637 家，与财年末 647 家时点不同）",
         "Source: Costco warehouses-by-state list (snapshot 637 vs fiscal-year-end 647)");
    searchInput.placeholder = scope === "world"
      ? L("搜索国家 / 英文名", "Search country / English name")
      : L("搜索州 / 英文名", "Search state / English name");
    // 图层可见性
    var layers = ["stores-halo", "stores-circle", "stores-exited"];
    for (var i = 0; i < layers.length; i++) setVis(layers[i], scope === "world");
    for (var j = 0; j < ["us-halo", "us-circle"].length; j++) setVis(["us-halo", "us-circle"][j], scope === "us");
    var provOn = document.getElementById("toggleProv").getAttribute("aria-pressed") === "true";
    setVis("country-fill", scope === "world" && provOn); setVis("country-line", scope === "world" && provOn);
    setVis("us-fill", scope === "us" && provOn); setVis("us-line", scope === "us" && provOn);
    if (scope === "us") {
      map.flyTo({ center: isMobile ? [-98, 39] : [-96, 38], zoom: isMobile ? 2.6 : 3.4, speed: 1.1 });
    } else {
      map.flyTo({ center: isMobile ? [20, 25] : [-30, 28], zoom: INIT_ZOOM, speed: 1.1 });
    }
    refreshUI();
  }
  document.getElementById("scope-world").addEventListener("click", function () { setScope("world"); });
  document.getElementById("scope-us").addEventListener("click", function () { setScope("us"); });

  // ---------- 目录开合 ----------
  var drawerHandle = document.getElementById("drawer-handle");
  if (window.matchMedia("(max-width: 760px)").matches) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () { var c = sidePanel.classList.toggle("collapsed"); this.setAttribute("aria-expanded", String(!c)); });
  document.getElementById("panel-close").addEventListener("click", function () { sidePanel.classList.add("collapsed"); document.getElementById("panel-open").setAttribute("aria-expanded", "false"); });
  document.getElementById("panel-open").addEventListener("click", function () { sidePanel.classList.remove("collapsed"); this.setAttribute("aria-expanded", "true"); });

  // ---------- 时间轴 ----------
  var tlSlider = document.getElementById("tl-slider"), tlYear = document.getElementById("tl-year");
  var tlCum = document.getElementById("tl-cum"), tlPlay = document.getElementById("tl-play");
  var playing = false, playTimer = null;
  function cumulative() {
    var n = 0, marketsN = 0;
    for (var i = 0; i < markets.length; i++) if (markets[i].firstYear <= viewYear) { n += markets[i].count; marketsN++; }
    return { stores: n, markets: marketsN };
  }
  function updateTimelineUI() {
    var c = cumulative();
    tlSlider.value = viewYear;
    tlYear.textContent = isMobile ? (viewYear + " " + L("年", "")) :
      (viewYear + " " + L("年 · 累计进入", " · markets entered") + " " + c.markets + " " + L("个市场", "markets"));
    tlCum.innerHTML = L("已进入市场门店 ", "Warehouses in entered markets ") + "<b>" + fmt(c.stores) + "</b> " + L(" 家", "");
  }
  function onYearChange() { viewYear = Number(tlSlider.value); applyFilter(); buildList(); updateTimelineUI(); }
  tlSlider.addEventListener("input", onYearChange);
  function stopPlay() { playing = false; if (playTimer) clearInterval(playTimer); playTimer = null; tlPlay.classList.remove("playing"); tlPlay.textContent = "▶"; }
  function startPlay() {
    if (viewYear >= 2026) { viewYear = 1983; tlSlider.value = 1983; onYearChange(); }
    playing = true; tlPlay.classList.add("playing"); tlPlay.textContent = "⏸";
    playTimer = setInterval(function () {
      if (viewYear >= 2026) { stopPlay(); return; }
      viewYear++; tlSlider.value = viewYear; onYearChange();
    }, 180);
  }
  tlPlay.addEventListener("click", function () { if (playing) stopPlay(); else startPlay(); });

  // ---------- 启动 ----------
  function refreshUI() {
    if (scope === "world" && markets.length) {
      updateStats(); buildLegend(); buildFilterSelect(); buildList(); updateLabels(); updateTimelineUI();
      if (countryRaw) applyFilter();
    } else if (scope === "us" && usRows.length) {
      updateStats(); buildLegend(); buildFilterSelect(); buildList(); updateLabels();
    }
  }
  function syncStaticLang() {
    if (!isEN()) return;
    document.getElementById("scope-world").textContent = "Worldwide";
    document.getElementById("scope-us").textContent = "US by state";
    document.getElementById("src-note").textContent = scope === "world"
      ? "Source: Costco FY2026 Form 10-K (2026-08-30)" : "Source: Costco warehouses-by-state list (snapshot 637 vs 647 at fiscal year end)";
    searchInput.placeholder = scope === "world" ? "Search country / English name" : "Search state / English name";
    var notesLink = document.getElementById("geo-notes-link");
    if (notesLink) notesLink.setAttribute("href", "/en/learn/costco-geography");
  }

  // 分享深链：?scope=us 直接打开美国各州视角（便于把某个范围直接发给别人）
  var qsScope = new URLSearchParams(window.location.search).get("scope");
  var pendingScope = qsScope === "us" ? "us" : null;

  map.on("load", function () {
    bindStoreEvents();
    map.addLayer({
      id: "stores-halo", type: "circle", source: "stores",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.5, 14, 3, 20, 6, 32, 10, 46],
        "circle-color": colorStops(), "circle-opacity": 0.16, "circle-blur": 0.7
      }
    });
    map.addLayer({
      id: "stores-circle", type: "circle", source: "stores",
      paint: {
        "circle-radius": countRadiusExpr(), "circle-color": colorStops(),
        "circle-stroke-width": ["case", ["boolean", ["feature-state", "hover"], false], 2.5, 1.2],
        "circle-stroke-color": "#0b1220",
        "circle-opacity": ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.92],
        "circle-stroke-opacity": 1
      }
    });
    map.addLayer({
      id: "stores-exited", type: "circle", source: "stores",
      filter: ["==", ["get", "exited"], true],
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.5, 3.5, 5, 6],
        "circle-color": "rgba(0,0,0,0)",
        "circle-stroke-width": 1.6, "circle-stroke-color": "#94a3b8", "circle-stroke-opacity": 0.9
      }
    });
    map.addLayer({
      id: "us-halo", type: "circle", source: "usBubbles",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 2, 12, 4, 18, 7, 28],
        "circle-color": colorStops(), "circle-opacity": 0.16, "circle-blur": 0.7
      }
    });
    map.addLayer({
      id: "us-circle", type: "circle", source: "usBubbles",
      layout: { visibility: "none" },
      paint: {
        "circle-radius": countRadiusExpr(), "circle-color": colorStops(),
        "circle-stroke-width": ["case", ["boolean", ["feature-state", "hover"], false], 2.5, 1.2],
        "circle-stroke-color": "#0b1220",
        "circle-opacity": ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.92],
        "circle-stroke-opacity": 1
      }
    });
    applyFilter();
    syncStaticLang();
    refreshUI();
    if (pendingScope === "us") {
      // 等目录数据到位后再切换，保证统计与图层同步
      var tryScope = function () {
        if (usRows.length) setScope("us");
        else setTimeout(tryScope, 120);
      };
      setTimeout(tryScope, 120);
    }
  });

  fetch("data/stores.geojson").then(function (r) { return r.json(); }).then(function (fc) {
    // 坐标由 markets.json 提供，气泡只作为 MapLibre source；此处仅校验可解析。
  }).catch(function (e) { console.error("stores.geojson 加载失败", e); });

  fetch("data/markets.json").then(function (r) { return r.json(); }).then(function (d) {
    markets = d.markets; meta = d.meta; continentCount = d.continentCount || {};
    for (var i = 0; i < markets.length; i++) marketByIso[markets[i].iso] = markets[i];
    tlSlider.min = d.meta.yearMin; tlSlider.max = d.meta.yearMax;
    refreshUI();
  }).catch(function (e) { console.error("markets.json 加载失败", e); });

  fetch("data/us-bubbles.geojson").then(function (r) { return r.json(); }).then(function (fc) {
    for (var i = 0; i < fc.features.length; i++) {
      var p = fc.features[i].properties;
      usRows.push({ iso: p.iso, id: p.id, name: p.name, nameEn: p.nameEn, region: p.region,
        regionEn: p.regionEn, count: p.count, share: p.share, lng: fc.features[i].geometry.coordinates[0],
        lat: fc.features[i].geometry.coordinates[1] });
      usByIso[p.iso] = usRows[usRows.length - 1];
      usRegionCount[p.region] = (usRegionCount[p.region] || 0) + p.count;
    }
    refreshUI();
  }).catch(function (e) { console.error("us-bubbles.geojson 加载失败", e); });

  fetch("data/country-fills.geojson").then(function (r) { return r.json(); }).then(function (geo) {
    countryRaw = geo; updateCountryFills();
  }).catch(function (e) { console.error("country-fills.geojson 加载失败", e); });

  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
