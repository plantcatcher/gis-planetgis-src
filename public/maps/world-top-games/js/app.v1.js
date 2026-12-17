/* 各国代表游戏地图 · 街机霓虹风格
   口径：各国一款代表游戏（本土诞生 / 国民现象级），通俗文化整理，非官方榜单。
   着色按 游戏类型 / 开发商地区 / 发行年代 切换；发行年代时间轴；环形节点 ∝ √公开销量。
   合规：国界数据沿用本站统一底图，台湾已并入中国；港澳台只在详情卡作为地区提及。 */
(function () {
  "use strict";

  var NO_DATA = "#1a1430";
  var DIM_LABEL = { genre: "游戏类型", region: "开发商地区", era: "发行年代" };
  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.15 : 1.42;
  var MIN_ZOOM = isMobile ? 0 : 1.05;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      esri_relief: { type: "raster", tiles: [ESRI_RELIEF], tileSize: 256, attribution: "Esri World Shaded Relief" },
      countries: { type: "geojson", data: "data/countries.geojson" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0a0715" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.82, "raster-brightness-max": 0.58, "raster-saturation": -0.5 } },
      { id: "esri-relief", type: "raster", source: "esri_relief", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.8 } },
      { id: "glow-base", type: "fill", source: "countries",
        paint: { "fill-color": "#120c24", "fill-opacity": 0.5 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: { "fill-color": NO_DATA, "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.42, 0.6, 4.5, 0.46, 7.5, 0.24] } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#b98fe0", "line-width": 0.5, "line-opacity": 0.34 } },
      { id: "node-glow", type: "circle", source: "countries",
        filter: [">", ["get", "salesNum"], 0],
        paint: {
          "circle-radius": ["interpolate", ["exponential", 0.5], ["zoom"], 1.42,
            ["interpolate", ["exponential", 0.5], ["get", "salesNum"], 1, 3, 500, 15], 5,
            ["interpolate", ["exponential", 0.5], ["get", "salesNum"], 1, 8, 500, 42]],
          "circle-color": ["get", "nodeColor"], "circle-opacity": 0.16, "circle-blur": 0.9 } },
      { id: "node-ring", type: "circle", source: "countries",
        filter: [">", ["get", "salesNum"], 0],
        paint: {
          "circle-radius": ["interpolate", ["exponential", 0.5], ["zoom"], 1.42,
            ["interpolate", ["exponential", 0.5], ["get", "salesNum"], 1, 2.6, 500, 11], 5,
            ["interpolate", ["exponential", 0.5], ["get", "salesNum"], 1, 6, 500, 30]],
          "circle-color": "rgba(0,0,0,0)",
          "circle-stroke-color": ["get", "nodeColor"], "circle-stroke-width": 1.8, "circle-stroke-opacity": 0.92 } },
      { id: "node-core", type: "circle", source: "countries",
        filter: [">", ["get", "salesNum"], 0],
        paint: {
          "circle-radius": ["interpolate", ["exponential", 0.5], ["zoom"], 1.42, 2, 5, 4.5],
          "circle-color": "#fff", "circle-opacity": 0.95,
          "circle-stroke-color": ["get", "nodeColor"], "circle-stroke-width": 2 } },
      { id: "country-outline", type: "line", source: "countries",
        paint: {
          "line-color": "#fff0fb",
          "line-width": ["case", ["boolean", ["feature-state", "selected"], false], 2.4,
            ["boolean", ["feature-state", "hover"], false], 1.6, 0],
          "line-opacity": ["case", ["any",
            ["boolean", ["feature-state", "selected"], false],
            ["boolean", ["feature-state", "hover"], false]], 0.95, 0] } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [110, 26] : [-16, 24],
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
  var DATA = null, geo = null;
  var gameById = {}, rowByA2 = {}, rows = [];
  var dim = "genre", eraIdx = -1, selectedGame = null;
  var searchKw = "", labelOn = true, nodeOn = true;
  var hoveredId = null, selectedId = null, currentDetailA2 = null;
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
  function gameOf(a2) { var r = DATA && DATA.countries[a2]; return r && r.g ? gameById[r.g] : null; }
  function metaOf(a2) { return DATA && DATA.countries[a2] || {}; }
  function colorOf(g) {
    if (!g) return NO_DATA;
    if (dim === "genre") return DATA.genreColor[g.genre] || NO_DATA;
    if (dim === "region") return DATA.regionColor[g.region] || NO_DATA;
    return DATA.eraColor[g.era] || NO_DATA;
  }
  function dimExpr() {
    if (selectedGame) return ["!=", ["get", "gid"], selectedGame];
    if (eraIdx >= 0 && DATA) return ["!=", ["get", "era"], DATA.eras[eraIdx]];
    return ["boolean", false];
  }
  function isDimmed(g) {
    if (!g) return true;
    if (selectedGame && g.id !== selectedGame) return true;
    if (eraIdx >= 0 && DATA && g.era !== DATA.eras[eraIdx]) return true;
    return false;
  }

  // ---------- paint 表达式：切维度只换表达式，不 setData ----------
  function matchExpr(field, colorMap) {
    var m = ["match", ["get", field]];
    for (var k in colorMap) if (Object.prototype.hasOwnProperty.call(colorMap, k)) m.push(k, colorMap[k]);
    m.push(NO_DATA);
    return ["case", ["==", ["get", "hasGame"], 0], NO_DATA, m];
  }
  function applyPaint() {
    if (!DATA) return;
    if (!map.getLayer("country-fill")) return;
    var fill = dim === "genre" ? matchExpr("genre", DATA.genreColor)
      : dim === "region" ? matchExpr("devRegion", DATA.regionColor)
      : matchExpr("era", DATA.eraColor);
    map.setPaintProperty("country-fill", "fill-color", fill);
    // zoom 只能作顶层 interpolate 输入；状态判断放在每一档的输出 case 内
    function opAt(v) {
      return ["case", ["==", ["get", "hasGame"], 0], (v * 0.45).toFixed(3) * 1,
        dimExpr(), (v * 0.22).toFixed(3) * 1, v];
    }
    map.setPaintProperty("country-fill", "fill-opacity",
      ["interpolate", ["linear"], ["zoom"], 1.42, opAt(0.6), 4.5, opAt(0.46), 7.5, opAt(0.24)]);
    map.setPaintProperty("node-glow", "circle-opacity", ["case", dimExpr(), 0.04, 0.18]);
    map.setPaintProperty("node-ring", "circle-stroke-opacity", ["case", dimExpr(), 0.18, 0.92]);
    map.setPaintProperty("node-core", "circle-opacity", ["case", dimExpr(), 0.25, 0.95]);
  }

  // ---------- 详情卡 ----------
  function chinaRegionsHTML(a2) {
    if (a2 !== "CN") return "";
    return '<div class="china-region">按本站口径，中国香港、中国澳门、中国台湾并入中国呈现，不单独成面；它们的游戏文化同属中华文化圈。</div>';
  }
  function detailHTML(a2, r) {
    var g = gameOf(a2), m = metaOf(a2);
    if (!g) {
      return '<div class="cart-top" style="--gc:#8b7fb0"><span class="cart-tag">NO DATA</span>' +
        '<h3 class="cart-cn">' + esc(r.name) + '</h3><div class="cart-en">' + esc(r.en || "") + '</div></div>' +
        '<div class="dp-body"><p class="dp-why">这张图未为该国收录代表游戏。要么缺乏可靠公开资料，要么是微型经济体未单独收录。不代表当地没有游戏文化。</p>' +
        chinaRegionsHTML(a2) + '</div>';
    }
    var c = colorOf(g);
    var t = "";
    t += "<tr><td class='k'>国家 / 地区</td><td class='v'>" + esc(r.name) + (r.en && r.en !== r.name ? " · " + esc(r.en) : "") + "</td></tr>";
    t += "<tr><td class='k'>发行年份</td><td class='v'>" + g.year + " 年</td></tr>";
    t += "<tr><td class='k'>开发商</td><td class='v'>" + esc(g.dev) + "</td></tr>";
    t += "<tr><td class='k'>开发商所在国</td><td class='v'>" + esc(g.devC) + "</td></tr>";
    t += "<tr><td class='k'>游戏类型</td><td class='v'>" + esc(g.genreName) + "</td></tr>";
    t += "<tr><td class='k'>平台</td><td class='v'>" + esc(g.platform) + "</td></tr>";
    t += "<tr><td class='k'>公开销量</td><td class='v'>" + esc(g.sales) + "</td></tr>";
    var kindCls = m.kind === "native" ? "native" : "iconic";
    var kindTxt = m.kind === "native" ? "本土工作室诞生" : "国民现象级";
    var h = '<div class="cart-top" style="--gc:' + c + '">' +
      '<span class="cart-tag">GAME CARD · ' + esc(DIM_LABEL[dim]) + '</span>' +
      '<h3 class="cart-cn">' + esc(g.cn) + '</h3>' +
      '<div class="cart-en">' + esc(g.en) + '</div>' +
      '<div class="cart-badges"><span>' + g.year + '</span><span>' + esc(g.genreName) + '</span><span>' + esc(g.regionName) + '</span></div></div>';
    h += '<div class="dp-body"><table class="dp-kv">' + t + "</table>";
    h += '<div class="dp-story">' + esc(g.story) + "</div>";
    h += '<div class="dp-why"><span class="dp-kind ' + kindCls + '">' + kindTxt + '</span> ' + esc(m.note || "") + "</div>";
    h += chinaRegionsHTML(a2);
    h += '<p class="dp-note">代表游戏为通俗文化整理，非官方榜单、非销量排名；发行年、开发商、平台、销量为可核实事实。国界已按本站口径将台湾并入中国。</p>';
    return h + "</div>";
  }
  function openDetail(a2) {
    var r = rowByA2[a2]; if (!r) return;
    currentDetailA2 = a2;
    var card = document.getElementById("detail-card");
    document.getElementById("dp-body").innerHTML = detailHTML(a2, r);
    card.classList.add("open"); card.setAttribute("aria-hidden", "false");
    if (selectedId != null && selectedId !== r._fid) setFeatureId(selectedId, "selected", false);
    if (r._fid != null) { selectedId = r._fid; setFeatureId(selectedId, "selected", true); }
  }
  function closeDetail() {
    currentDetailA2 = null;
    var card = document.getElementById("detail-card");
    card.classList.remove("open"); card.setAttribute("aria-hidden", "true");
    if (selectedId != null) { setFeatureId(selectedId, "selected", false); selectedId = null; }
  }
  document.getElementById("dp-close").addEventListener("click", closeDetail);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeDetail(); searchResult.classList.remove("has-hits"); searchInput.value = ""; searchKw = ""; }
  });

  function setFeatureId(id, key, on) {
    if (id == null) return;
    var s = {}; s[key] = !!on;
    try { map.setFeatureState({ source: "countries", id: id }, s); } catch (e) {}
  }
  function rowByFeature(f) { return f && f.properties && f.properties.a2 ? rowByA2[f.properties.a2] || null : null; }
  function bindCountryEvents() {
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
      if (fs.length) {
        map.getCanvas().style.cursor = "pointer";
        var fid = fs[0].id;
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
        var r = rowByFeature(fs[0]);
        if (r) { r._fid = fs[0].id; openDetail(r.a2); writeHash(); }
      } else closeDetail();
    });
    // 节点（环/核）点击：找到该诞生国对应的国家面并开卡
    ["node-ring", "node-core", "node-glow"].forEach(function (ly) {
      map.on("click", ly, function (e) {
        var f = e.features && e.features[0]; if (!f) return;
        var a2 = f.properties && f.properties.a2;
        var r = a2 && rowByA2[a2];
        if (!r) {
          // 回退：按节点坐标查国家面
          var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
          if (fs.length) r = rowByFeature(fs[0]);
        }
        if (r) { openDetail(r.a2); writeHash(); }
      });
    });
  }

  // ---------- 标注 ----------
  var LBL_MIN_DIST = isMobile ? 54 : 84;
  function updateLabels() {
    if (!labelOn || !DATA) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom(), w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 322 : 40;
    if (z < (isMobile ? 2.7 : 2.0)) { labelsEl.innerHTML = ""; return; }
    var cands = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i], c = asArray(r.center);
      if (c.length < 2 || !isFinite(c[0])) continue;
      var g = gameOf(r.a2), dm = isDimmed(g);
      for (var k = -1; k <= 1; k++) {
        var p = map.project([c[0] + k * 360, c[1]]);
        if (p.x < leftEdge || p.x > w - 60 || p.y < 68 || p.y > h - 62) continue;
        cands.push({ r: r, g: g, dm: dm, x: p.x, y: p.y, rank: (dm ? 2 : 0) + (g ? 0 : 1) });
      }
    }
    cands.sort(function (a, b) { return a.rank - b.rank || a.r.name.localeCompare(b.r.name, "zh"); });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 12 : 40;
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
      var col = t.g ? colorOf(t.g) : "#8b7fb0";
      html += '<div class="city-lbl" data-key="' + esc(t.r.a2) + '" style="left:' + t.x + "px;top:" + t.y + 'px' +
        (t.dm ? ";opacity:.38" : "") + '">' + esc(t.r.name) +
        (t.g ? '<span class="cc" style="color:' + col + '">' + esc(t.g.cn) + "</span>" : "") + "</div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".city-lbl");
    for (var m = 0; m < els.length; m++) els[m].addEventListener("click", function () {
      focusRow(rowByA2[this.getAttribute("data-key")]);
    });
  }
  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  // ---------- 图鉴列表与统计 ----------
  function buildLegend() {
    var items, fields;
    if (dim === "genre") { items = DATA.genres; fields = "id|name|color"; }
    else if (dim === "region") { items = DATA.regions; fields = "id|name|__region"; }
    else { items = DATA.eras.map(function (e) { return { id: e, name: e }; }); fields = "id|name|__era"; }
    var colorOfItem = function (it) {
      if (dim === "genre") return it.color;
      if (dim === "region") return DATA.regionColor[it.id];
      return DATA.eraColor[it.id];
    };
    document.getElementById("legend").innerHTML = items.map(function (it) {
      return '<div class="legend-row"><i style="background:' + colorOfItem(it) + ';color:' + colorOfItem(it) + '"></i><span>' + esc(it.name) + "</span></div>";
    }).join("");
  }
  function countFor(gid) {
    var n = 0;
    for (var a2 in DATA.countries) if (DATA.countries[a2].g === gid) n++;
    return n;
  }
  function buildGameList() {
    var list = document.getElementById("game-list");
    var gs = DATA.games.slice();
    if (searchKw) {
      var q = searchKw.toLowerCase();
      gs = gs.filter(function (g) {
        return (g.cn + g.en + g.dev + g.devC + g.genreName).toLowerCase().indexOf(q) >= 0;
      });
    }
    gs.sort(function (a, b) { return countFor(b.id) - countFor(a.id) || a.year - b.year; });
    if (!gs.length) { list.innerHTML = '<div class="list-empty" style="padding:14px;color:#a89cc4;font-size:12px">没有匹配的游戏</div>'; }
    else {
      list.innerHTML = gs.map(function (g) {
        var n = countFor(g.id), c = colorOf(g);
        return '<button class="game-item' + (g.id === selectedGame ? " active" : "") + '" data-g="' + esc(g.id) +
          '" style="border-left-color:' + c + '">' +
          '<span class="gi-badge" style="color:' + c + '">' + esc(g.genreName.slice(0, 2)) + "</span>" +
          '<span class="gi-mid"><span class="gi-name">' + esc(g.cn) + "</span>" +
          '<span class="gi-en">' + esc(g.en) + " · " + g.year + "</span></span>" +
          '<span class="gi-cnt">' + n + " 国</span></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".game-item");
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () {
      setGame(this.getAttribute("data-g") === selectedGame ? null : this.getAttribute("data-g"));
    });
    document.getElementById("list-count").textContent = "共 " + gs.length + " 款游戏 · 点选筛选版图";
  }
  function updateStats() {
    var native = 0, minYear = 9999;
    for (var a2 in DATA.countries) if (DATA.countries[a2].kind === "native") native++;
    for (var i = 0; i < DATA.games.length; i++) minYear = Math.min(minYear, DATA.games[i].year);
    document.getElementById("stat-countries").textContent = DATA.meta.counts.countriesIndexed;
    document.getElementById("stat-games").textContent = DATA.games.length;
    document.getElementById("stat-native").textContent = native;
    document.getElementById("stat-era").textContent = minYear;
  }
  function setGame(gid) {
    selectedGame = gid;
    buildGameList(); applyPaint(); requestLabelUpdate(); writeHash();
    if (gid) {
      var arr = [];
      for (var a2 in DATA.countries) if (DATA.countries[a2].g === gid) arr.push(rowByA2[a2]);
      if (arr.length) {
        var c = asArray(arr[0].center);
        if (c.length >= 2 && isFinite(c[0])) map.flyTo({ center: c, zoom: Math.max(map.getZoom(), 2.2), speed: 1.1, curve: 1.35 });
      }
    }
    // 详情卡若开着，刷新内容以反映新维度
    if (document.getElementById("detail-card").classList.contains("open")) {
      var a2 = currentDetailA2;
      if (a2 && rowByA2[a2]) document.getElementById("dp-body").innerHTML = detailHTML(a2, rowByA2[a2]);
    }
  }
  function setDim(d) {
    dim = d;
    var tabs = document.querySelectorAll(".dim-tab");
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle("active", tabs[i].getAttribute("data-dim") === d);
    buildLegend(); applyPaint(); requestLabelUpdate();
    if (currentDetailA2 && rowByA2[currentDetailA2]) document.getElementById("dp-body").innerHTML = detailHTML(currentDetailA2, rowByA2[currentDetailA2]);
    writeHash();
  }
  document.getElementById("dim-tabs").addEventListener("click", function (e) {
    var b = e.target.closest(".dim-tab"); if (b) setDim(b.getAttribute("data-dim"));
  });

  function focusRow(r) {
    if (!r) return;
    var c = asArray(r.center);
    if (c.length < 2 || !isFinite(c[0])) return;
    if (isMobile) {
      document.getElementById("side-panel").classList.add("collapsed");
      document.getElementById("drawer-handle").setAttribute("aria-expanded", "false");
    }
    map.flyTo({ center: c, zoom: Math.max(map.getZoom(), 3.8), speed: 1.2, curve: 1.4 });
    map.once("moveend", function () {
      var f = null;
      try { var fs = map.queryRenderedFeatures(map.project(c), { layers: ["country-fill"] }); f = fs.length ? fs[0] : null; } catch (e) {}
      r._fid = f ? f.id : null; openDetail(r.a2); writeHash();
    });
  }

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search"), searchResult = document.getElementById("searchResult");
  function matchRow(r, kw) {
    if (!kw) return false;
    var q = kw.toLowerCase(), g = gameOf(r.a2);
    return (r.name || "").toLowerCase().indexOf(q) >= 0 ||
      (r.en || "").toLowerCase().indexOf(q) >= 0 ||
      (r.a2 || "").toLowerCase() === q ||
      (g && (g.cn + g.en + g.dev + g.devC).toLowerCase().indexOf(q) >= 0);
  }
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var hits = rows.filter(function (r) { return matchRow(r, q); }).slice(0, 20);
    if (!hits.length) { searchResult.innerHTML = '<li class="empty">无匹配国家 / 游戏</li>'; searchResult.classList.add("has-hits"); return; }
    searchResult.innerHTML = hits.map(function (r) {
      var g = gameOf(r.a2);
      return '<li data-key="' + esc(r.a2) + '"><span>' + esc(r.name) +
        (g ? " <em>" + esc(g.cn) + "</em>" : "") + "</span>" +
        '<span class="tag">' + esc(r.a2) + "</span></li>";
    }).join("");
    searchResult.classList.add("has-hits");
  }
  searchInput.addEventListener("input", function () { searchKw = this.value.trim(); renderSearch(searchKw); buildGameList(); });
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { var first = searchResult.querySelector("li[data-key]"); if (first) first.click(); }
  });
  searchResult.addEventListener("click", function (e) {
    var li = e.target.closest("li[data-key]"); if (!li) return;
    var r = rowByA2[li.getAttribute("data-key")];
    searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); searchInput.value = ""; searchKw = "";
    buildGameList(); focusRow(r);
  });

  // ---------- 年代时间轴 ----------
  function buildTimeline() {
    var slider = document.getElementById("tl-slider");
    var labels = ["1980s", "1990s", "2000s", "2010s", "2020s", "全部"];
    document.getElementById("tl-scale").innerHTML = "<span>" + labels[0] + "</span><span>" + labels[2] + "</span><span>" + labels[4] + "</span><span>全部</span>";
    slider.addEventListener("input", function () { setEra(parseInt(this.value, 10)); });
  }
  function updateTimeline() {
    var label = eraIdx < 0 ? "全部年代" : DATA.eras[eraIdx];
    document.getElementById("tl-year").textContent = label;
    var n = 0;
    for (var a2 in DATA.countries) {
      var g = gameOf(a2);
      if (g && (eraIdx < 0 || g.era === DATA.eras[eraIdx])) n++;
    }
    document.getElementById("tl-cum").innerHTML = "共 <b>" + n + "</b> 国";
    document.getElementById("tl-slider").value = String(eraIdx < 0 ? 5 : eraIdx);
  }
  function setEra(v) {
    eraIdx = v > 4 ? -1 : v;
    applyPaint(); updateTimeline(); requestLabelUpdate(); writeHash();
  }
  function togglePlay() {
    var btn = document.getElementById("tl-play");
    if (playing) {
      clearInterval(playing); playing = null;
      btn.classList.remove("playing"); btn.textContent = "▶"; btn.setAttribute("aria-label", "按年代回放");
      return;
    }
    btn.classList.add("playing"); btn.textContent = "❚❚"; btn.setAttribute("aria-label", "暂停年代回放");
    playing = setInterval(function () { setEra(eraIdx >= 4 ? 5 : eraIdx + 2); }, 1500);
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
    if (optsPanel.classList.contains("open") && !optsPanel.contains(e.target) && e.target !== optsBtn) {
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
    var btn = document.getElementById(id); if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleFill", function (on) {
    setVis("glow-base", on); setVis("country-fill", on); setVis("country-line", on); setVis("country-outline", on);
  });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });
  bindToggle("toggleNode", function (on) { nodeOn = on; setVis("node-glow", on); setVis("node-ring", on); setVis("node-core", on); });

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

  // ---------- URL hash ----------
  function readHash() {
    var h = String(location.hash || "").replace(/^#/, ""), o = {};
    h.split("&").forEach(function (kv) { var a = kv.split("="); if (a.length === 2) { try { o[a[0]] = decodeURIComponent(a[1]); } catch (e) { o[a[0]] = a[1]; } } });
    return o;
  }
  function writeHash() {
    if (!DATA) return;
    var p = readHash();
    p.dim = dim;
    if (selectedGame) p.game = selectedGame; else delete p.game;
    p.era = eraIdx < 0 ? "all" : String(eraIdx);
    if (currentDetailA2) p.c = currentDetailA2; else delete p.c;
    var s = Object.keys(p).map(function (k) { return k + "=" + encodeURIComponent(p[k]); }).join("&");
    try { history.replaceState(null, "", "#" + s); } catch (e) { location.hash = s; }
  }
  function applyHash() {
    if (!DATA) return;
    var p = readHash();
    if (p.dim && DIM_LABEL[p.dim]) dim = p.dim;
    if (p.game && gameById[p.game]) selectedGame = p.game;
    if (p.era) { eraIdx = p.era === "all" ? -1 : Math.max(-1, Math.min(4, parseInt(p.era, 10))); }
  }

  // ---------- 启动 ----------
  map.on("load", function () { bindCountryEvents(); });
  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);

  Promise.all([
    fetch("data/countries.geojson").then(function (r) { return r.json(); }),
    fetch("data/games.json").then(function (r) { return r.json(); })
  ]).then(function (res) {
    geo = res[0]; DATA = res[1];
    for (var i = 0; i < DATA.games.length; i++) {
      var g = DATA.games[i];
      gameById[g.id] = g;
      g.nodeColor = DATA.genreColor[g.genre] || "#a78bfa";
    }
    rows = [];
    for (var j = 0; j < geo.features.length; j++) {
      var f = geo.features[j], p = f.properties, a2 = p.a2;
      if (!a2 || a2 === "AQ") continue;
      // salesNum / nodeColor 由构建脚本预置（只在诞生国画节点），不要在此覆盖
      var rec = { a2: a2, name: p.name_zh || p.name, en: p.name, center: p.center, _fid: f.id };
      rows.push(rec); rowByA2[a2] = rec;
    }
    applyHash();
    var tabs = document.querySelectorAll(".dim-tab");
    for (var k = 0; k < tabs.length; k++) tabs[k].classList.toggle("active", tabs[k].getAttribute("data-dim") === dim);
    document.getElementById("dim-tabs").querySelector('.dim-tab[data-dim="' + dim + '"]');
    updateStats(); buildLegend(); buildGameList(); buildTimeline();
    applyPaint(); updateTimeline(); requestLabelUpdate();
  }).catch(function (e) {
    console.error("数据加载失败", e);
    document.getElementById("list-count").textContent = "数据加载失败，请检查网络后刷新";
  });
})();
