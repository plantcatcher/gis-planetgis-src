/* 全球海底光缆地图 · 互动逻辑
   主体：714 条现代海底光缆（734 段几何），按公开投产年份着色，底部时间轴回放 1989—2026；
   1930 个登陆点按连接光缆数做环形节点；国界底色表示登陆点密度（主权国家口径，台湾并入中国）。
   数据：SubmarineCableMap v3 公开 API（TeleGeography 汇编），快照 2026-12-07。
   口径：光缆走向为运营商公开示意图，非勘测路由；长度为公开标称长度；回放累计值为已投运光缆长度之和。 */
(function () {
  "use strict";

  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.25 : 1.45;
  var MIN_ZOOM = isMobile ? 0 : 1.45;

  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var ESRI_RELIEF = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}";
  var GOLD = "#fbbf24";

  // 投运年份 → 颜色：老缆暗青，近十年转亮
  function yearColor() {
    return ["interpolate", ["linear"], ["coalesce", ["get", "rfs"], 2026],
      1989, "#3a7f9b", 1996, "#4a97b0", 2003, "#63b3c6", 2010, "#84d3e0",
      2017, "#a8e8f2", 2022, "#cdf6fb", 2026, "#f2ffff"];
  }

  // 登陆点半径 ∝ √连接缆数：面积正比才公平
  function lpRadius(k) {
    var by = function (a, b, c, d, e) {
      return ["interpolate", ["linear"], ["coalesce", ["get", "cables"], 1],
        1, a * k, 3, b * k, 8, c * k, 20, d * k, 50, e * k];
    };
    return ["interpolate", ["linear"], ["zoom"],
      0, by(2.4, 3.4, 4.6, 6.2, 8),
      2.5, by(3.6, 5, 6.8, 9, 11.5),
      5, by(5, 7.2, 9.8, 13, 17),
      9, by(8, 11.5, 16, 21, 27)
    ];
  }

  var mapStyle = {
    version: 8,
    sources: {
      esri_img: { type: "raster", tiles: [ESRI_IMG], tileSize: 256, attribution: "Esri World Imagery" },
      esri_relief: { type: "raster", tiles: [ESRI_RELIEF], tileSize: 256, attribution: "Esri World Shaded Relief" },
      countries: { type: "geojson", data: "data/country-fills.geojson" },
      cables: { type: "geojson", data: "data/cables.geojson" },
      landing: { type: "geojson", data: { type: "FeatureCollection", features: [] } }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#04090f" } },
      { id: "esri-img", type: "raster", source: "esri_img", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.9, "raster-brightness-max": 0.58, "raster-saturation": -0.5 } },
      { id: "esri-relief", type: "raster", source: "esri_relief", layout: { visibility: "none" },
        paint: { "raster-opacity": 0.85 } },
      {
        id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": ["interpolate", ["linear"], ["coalesce", ["get", "lpCount"], 0],
            0, "rgba(5,12,19,0.55)", 5, "#0a1e2c", 25, "#0c2b3d", 70, "#0f3a4f", 120, "#124a63", 200, "#165c7c"],
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.2, 0.8, 5, 0.32, 9, 0.2]
        }
      },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#7d9db3", "line-width": 0.6, "line-opacity": 0.45 } },
      { id: "cables-glow", type: "line", source: "cables",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": yearColor(),
          "line-width": ["interpolate", ["linear"], ["zoom"], 0, 2.6, 2, 4, 5, 6.4, 9, 9.6],
          "line-opacity": 0.22, "line-blur": 6
        }
      },
      { id: "cables-line", type: "line", source: "cables",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": yearColor(),
          "line-width": ["interpolate", ["linear"], ["zoom"], 0, 1.1, 1.5, 1.6, 3, 2.4, 6, 3.6, 10, 5.2],
          "line-opacity": 0.95
        }
      },
      { id: "cables-planned", type: "line", source: "cables",
        filter: ["==", ["get", "planned"], 1],
        layout: { "line-cap": "butt", "line-join": "round" },
        paint: {
          "line-color": GOLD,
          "line-width": ["interpolate", ["linear"], ["zoom"], 0, 1.2, 3, 2, 6, 3, 10, 4.4],
          "line-opacity": 0.85, "line-dasharray": [2, 1.5]
        }
      },
      { id: "landing-halo", type: "circle", source: "landing",
        paint: {
          "circle-radius": lpRadius(2.4),
          "circle-color": "#22d3ee", "circle-opacity": 0.12, "circle-blur": 0.85
        }
      },
      { id: "landing-ring", type: "circle", source: "landing",
        paint: {
          "circle-radius": lpRadius(1),
          "circle-color": "rgba(0,0,0,0)",
          "circle-stroke-width": 1.2, "circle-stroke-color": "#8aeaf6", "circle-stroke-opacity": 0.9
        }
      },
      { id: "landing-core", type: "circle", source: "landing",
        paint: {
          "circle-radius": lpRadius(0.34),
          "circle-color": "#dcfaff", "circle-opacity": 0.95
        }
      }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [34, 6] : [-12, 20],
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
  var cables = [], cableIndex = {}, landing = [], meta = {};
  var viewYear = 2026, YEAR_MIN = 1989, YEAR_MAX = 2026;
  var labelOn = true, densityOn = true, plannedOn = true, stateFilter = "all";
  var popup = null, popupId = null, pinned = false, rafPending = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function row(k, v) { if (v === "" || v == null) return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function kmText(n) {
    if (!n) return "";
    if (n >= 10000) return fmt(Math.round(n / 1000) ) + " 公里";
    return fmt(n) + " 公里";
  }
  function wanText(n) {
    var v = n / 10000;
    return v >= 10 ? v.toFixed(0) : v.toFixed(1);
  }

  // ---------- 详情卡 ----------
  function cableHTML(p) {
    var c = cableIndex[p.id] || {};
    var planned = p.planned === 1 || p.planned === true;
    var tag = planned ? '<span class="era-tag gold">在建 / 规划</span>' : '<span class="era-tag">在营</span>';
    var rows = "";
    rows += row("长　度", c.len ? fmt(c.len) + " 公里" : "未公开");
    rows += row("投　产", c.rfs ? c.rfs + " 年" : "未公开");
    rows += row("登陆点", fmt(p.lps) + " 个");
    rows += row("国家／地区", fmt(p.ctry) + " 个");
    if (p.owners) rows += row("投资方", esc(p.owners));
    if (p.suppliers) rows += row("承建方", esc(p.suppliers));
    if (c.countries && c.countries.length) rows += row("主要登陆国", esc(c.countries.slice(0, 6).join("、")));
    return '<div class="pop" style="--c:' + (planned ? GOLD : "#22d3ee") + '">' +
      "<h3>" + esc(p.name) + tag + "</h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="note">光缆走向为运营商公开示意图，非勘测路由。长度为公开标称长度。' +
      "同一光缆可能由多段几何绘制，地图上合并计为一条。</div></div>";
  }

  function landingHTML(p) {
    var rows = "";
    rows += row("国　家", esc(p.countryZh || p.country || "未标注"));
    rows += row("连接光缆", fmt(p.cables) + " 条");
    var names = String(p.cableNames || "").split(", ").filter(Boolean);
    var ids = String(p.cableIds || "").split("|").filter(Boolean);
    var list = "";
    for (var i = 0; i < names.length; i++) {
      list += '<div class="cable-row" data-cid="' + esc(ids[i] || "") + '">' +
        '<span class="cn">' + esc(names[i]) + "</span></div>";
    }
    return '<div class="pop" style="--c:#22d3ee">' +
      "<h3>" + esc(p.name) + '<span class="era-tag">' + fmt(p.cables) + " 条</span></h3>" +
      '<table class="kv">' + rows + "</table>" +
      (list ? '<div style="margin-top:6px">' + list + "</div>" : "") +
      (p.cables > names.length ? '<div class="more">共 ' + fmt(p.cables) + " 条，列前 " + names.length + " 条</div>" : "") +
      '<div class="note">登陆点按公开资料整理；国家归属按主权国家口径合并属地。</div></div>';
  }

  function validLngLat(v) {
    if (!v) return null;
    if (Array.isArray(v) && v.length >= 2 && isFinite(v[0]) && isFinite(v[1])) return { lng: v[0], lat: v[1] };
    return (isFinite(v.lng) && isFinite(v.lat)) ? v : null;
  }
  function showPopup(key, lngLat, html) {
    var ll = validLngLat(lngLat) || map.getCenter();
    if (popup && popupId === key) { popup.setLngLat(ll); return; }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 12, closeButton: true, closeOnClick: false, className: "sc-popup", maxWidth: "330px" })
      .setLngLat(ll).setHTML(html).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    popupId = key;
  }
  function removePopup() { if (popup) { popup.remove(); popup = null; popupId = null; pinned = false; } }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popup) removePopup(); });

  // 详情卡内点击光缆名 → 跳到该光缆
  document.addEventListener("click", function (e) {
    var el = (e.target && e.target.closest) ? e.target.closest(".cable-row") : null;
    if (!el) return;
    var cid = el.getAttribute("data-cid");
    if (cid) focusCable(cid, null);
  });

  // ---------- 交互 ----------
  var HOVER = ["cables-line", "cables-planned", "landing-circle", "landing-ring", "landing-core"];
  function bindEvents() {
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: HOVER });
      if (fs.length) {
        map.getCanvas().style.cursor = "pointer";
        var f = fs[0];
        var p = f.properties;
        var isLanding = p.cables != null && p.len == null;
        var key = (isLanding ? "l:" : "c:") + p.id;
        showPopup(key, e.lngLat.toArray(), isLanding ? landingHTML(p) : cableHTML(p));
      } else {
        map.getCanvas().style.cursor = "";
        if (!pinned) removePopup();
      }
    });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: HOVER });
      if (fs.length) {
        var p = fs[0].properties;
        var isLanding = p.cables != null && p.len == null;
        var key = (isLanding ? "l:" : "c:") + p.id;
        showPopup(key, e.lngLat.toArray(), isLanding ? landingHTML(p) : cableHTML(p));
        pinned = true;
      } else {
        removePopup();
      }
    });
  }

  // ---------- 标注（登陆点，±360 世界副本 + 碰撞网格） ----------
  var LBL_MIN_DIST = isMobile ? 62 : 88;
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom();
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 ? 320 : 36;
    if (z < 2.9) { labelsEl.innerHTML = ""; return; }
    var cands = [];
    for (var i = 0; i < landing.length; i++) {
      var c = landing[i];
      if (c.cables < 3) continue;
      var need = c.cables >= 20 ? 2.9 : c.cables >= 8 ? 3.8 : 4.8;
      if (z < need) continue;
      for (var k = -1; k <= 1; k++) {
        var pt = map.project([c.lng + k * 360, c.lat]);
        if (pt.x < leftEdge || pt.x > w - 46 || pt.y < 34 || pt.y > h - 34) continue;
        cands.push({ c: c, x: pt.x, y: pt.y });
      }
    }
    cands.sort(function (a, b) { return b.c.cables - a.c.cables; });
    var html = "", grid = {}, n = 0, MAX = isMobile ? 14 : 36;
    for (var q = 0; q < cands.length && n < MAX; q++) {
      var t = cands[q];
      var lx = (t.x - 52 < leftEdge) ? t.x + 52 : t.x;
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
      html += '<div class="city-lbl" data-lid="' + esc(t.c.id) + '" style="left:' + lx + "px;top:" + t.y + 'px">' +
        esc(t.c.name.split(",")[0]) + '<span class="cc">' + t.c.cables + "</span></div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".city-lbl");
    for (var m = 0; m < els.length; m++) {
      els[m].addEventListener("click", function () { focusLanding(this.getAttribute("data-lid"), null); });
    }
  }
  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  // ---------- 目录 ----------
  function updateStats() {
    document.getElementById("stat-cables").textContent = fmt(meta.total || 0);
    document.getElementById("stat-km").textContent = wanText(meta.totalKm || 0);
    document.getElementById("stat-landing").textContent = fmt(meta.landingPoints || 0);
    document.getElementById("stat-active").textContent = fmt(meta.active || 0);
  }
  function buildLegend() {
    var bands = [
      ["#0c4257", "1989–1999"], ["#1c7f96", "2000–2009"], ["#4cc8dc", "2010–2019"],
      ["#c6faff", "2020–2026"]
    ];
    var html = bands.map(function (b) {
      return '<span class="lg-item"><i style="background:' + b[0] + '"></i>' + b[1] + "</span>";
    }).join("");
    html += '<span class="lg-item"><i class="dash"></i>在建</span>';
    document.getElementById("era-filter").innerHTML = html;
  }

  var searchKw = "";
  var LIST_LIMIT = 120;
  function buildCableList() {
    var list = document.getElementById("cable-list");
    var kw = searchKw.toLowerCase();
    var items = cables.filter(function (c) {
      if (stateFilter === "active" && c.planned) return false;
      if (stateFilter === "planned" && !c.planned) return false;
      if (!kw) return true;
      return c.name.toLowerCase().indexOf(kw) >= 0 ||
        (c.countries || []).join("").indexOf(searchKw) >= 0;
    });
    items.sort(function (a, b) { return (b.len || 0) - (a.len || 0) || a.name.localeCompare(b.name); });
    var shown = items.slice(0, LIST_LIMIT);
    if (!items.length) { list.innerHTML = '<div class="list-empty">没有匹配的光缆</div>'; }
    else {
      list.innerHTML = shown.map(function (c) {
        var cls = "city-item" + (c.planned ? " is-planned" : "");
        var lenTxt = c.len ? fmt(c.len) + " km" : "长度未公开";
        var metaTxt = lenTxt + " · " + c.lps + " 登陆点 · " + c.ctry + " 国";
        return '<button class="' + cls + '" data-cid="' + esc(c.id) + '">' +
          '<div class="ci-top"><span class="ci-name">' + esc(c.name) + "</span>" +
          '<span class="ci-count">' + (c.planned ? "在建" : (c.rfs || "—")) + "</span></div>" +
          '<div class="ci-meta">' + esc(metaTxt) + "</div></button>";
      }).join("");
    }
    var btns = list.querySelectorAll(".city-item");
    for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () { focusCable(this.dataset.cid, this); });
    document.getElementById("list-count").textContent =
      "共 " + fmt(items.length) + " 条 · 按长度排序" + (items.length > LIST_LIMIT ? "，列前 " + LIST_LIMIT : "");
  }

  function markSelected(btn) {
    if (!btn) return;
    var old = document.querySelectorAll(".city-item.is-selected");
    for (var k = 0; k < old.length; k++) old[k].classList.remove("is-selected");
    btn.classList.add("is-selected");
  }
  function collapseOnMobile() {
    if (window.matchMedia("(max-width: 760px)").matches) {
      sidePanel.classList.add("collapsed");
      document.getElementById("panel-open").setAttribute("aria-expanded", "false");
    }
  }

  function focusCable(cid, btn) {
    var c = cableIndex[cid];
    if (!c) return;
    collapseOnMobile();
    markSelected(btn);
    var b = c.bbox && isFinite(c.bbox[0]) ? c.bbox : null;
    var pad = { left: window.innerWidth > 760 ? 340 : 20, top: 90, right: 40, bottom: 100 };
    if (b && b[2] - b[0] > 2) {
      map.fitBounds([[b[0], b[1]], [b[2], b[3]]], { padding: pad, maxZoom: 4.6, duration: 950 });
    } else if (b) {
      map.flyTo({ center: [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], zoom: 4.2, speed: 1.2 });
    }
    var mid = b ? [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2] : [0, 0];
    map.once("moveend", function () {
      showPopup("c:" + cid, mid, cableHTML({
        id: cid, name: c.name, len: c.len, rfs: c.rfs, planned: c.planned ? 1 : 0,
        lps: c.lps, ctry: c.ctry, owners: c.owners, suppliers: c.suppliers
      }));
      pinned = true;
    });
  }

  function focusLanding(lid, btn) {
    var l = null;
    for (var i = 0; i < landing.length; i++) if (landing[i].id === lid) { l = landing[i]; break; }
    if (!l) return;
    collapseOnMobile();
    markSelected(btn);
    map.flyTo({ center: [l.lng, l.lat], zoom: Math.max(map.getZoom(), 4.6), speed: 1.2, curve: 1.4 });
    map.once("moveend", function () {
      showPopup("l:" + lid, [l.lng, l.lat], landingHTML({
        id: l.id, name: l.name, countryZh: l.countryZh, cables: l.cables,
        cableNames: l.cableNames, cableIds: l.cableIds
      }));
      pinned = true;
    });
  }

  // ---------- 搜索 ----------
  var searchInput = document.getElementById("search");
  var searchResult = document.getElementById("searchResult");
  function renderSearch(q) {
    if (!q) { searchResult.innerHTML = ""; searchResult.classList.remove("has-hits"); return; }
    var ql = q.toLowerCase();
    var cl = cables.filter(function (c) { return c.name.toLowerCase().indexOf(ql) >= 0; }).slice(0, 7);
    var ll = landing.filter(function (l) {
      return l.name.toLowerCase().indexOf(ql) >= 0 || (l.countryZh || "").indexOf(q) >= 0;
    }).sort(function (a, b) { return b.cables - a.cables; }).slice(0, 9);
    var html = "";
    cl.forEach(function (c) {
      html += '<li data-t="c" data-id="' + esc(c.id) + '"><span>' + esc(c.name) + "</span>" +
        '<span class="tag' + (c.planned ? " gold" : "") + '">' + (c.planned ? "在建" : (c.rfs || "—")) +
        " · " + (c.len ? fmt(c.len) + " km" : "—") + "</span></li>";
    });
    ll.forEach(function (l) {
      html += '<li data-t="l" data-id="' + esc(l.id) + '"><span>' + esc(l.name) + "</span>" +
        '<span class="tag">' + esc(l.countryZh || "") + " · " + l.cables + " 条</span></li>";
    });
    if (!html) { searchResult.innerHTML = '<li class="empty">没有匹配的光缆或登陆点</li>'; }
    else searchResult.innerHTML = html;
    searchResult.classList.add("has-hits");
  }
  searchInput.addEventListener("input", function () { searchKw = this.value.trim(); renderSearch(searchKw); buildCableList(); });
  searchResult.addEventListener("click", function (e) {
    var li = e.target.closest("li");
    if (!li || !li.dataset.id) return;
    var t = li.dataset.t, id = li.dataset.id;
    searchResult.innerHTML = ""; searchResult.classList.remove("has-hits");
    searchInput.value = ""; searchKw = "";
    buildCableList();
    if (t === "c") focusCable(id, null); else focusLanding(id, null);
  });

  // ---------- 底图与叠加 ----------
  var optsBtn = document.getElementById("map-opts-btn");
  var optsPanel = document.getElementById("map-opts");
  function setOptsOpen(open) { optsPanel.classList.toggle("open", open); optsBtn.setAttribute("aria-expanded", String(open)); }
  optsBtn.addEventListener("click", function (e) { e.stopPropagation(); setOptsOpen(!optsPanel.classList.contains("open")); });
  document.addEventListener("click", function (e) { if (optsPanel.classList.contains("open") && !optsPanel.contains(e.target)) setOptsOpen(false); });

  function setVis(id, on) {
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  }
  function setBasemap(mode) {
    setVis("esri-img", mode === "img");
    setVis("esri-relief", mode === "vec");
    var opts = document.querySelectorAll(".bm-opt");
    for (var i = 0; i < opts.length; i++) {
      var r = opts[i].querySelector("input");
      if (r) opts[i].classList.toggle("active", r.checked);
    }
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
  bindToggle("toggleProv", function (on) {
    densityOn = on;
    setVis("country-fill", on); setVis("country-line", on);
  });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });
  bindToggle("togglePlanned", function (on) { plannedOn = on; applyFilters(); });

  var stateSel = document.getElementById("state-select");
  stateSel.addEventListener("change", function () { stateFilter = this.value; applyFilters(); buildCableList(); });

  // ---------- 目录开合 ----------
  var sidePanel = document.getElementById("side-panel");
  var drawerHandle = document.getElementById("drawer-handle");
  if (window.matchMedia("(max-width: 760px)").matches) {
    sidePanel.classList.add("collapsed");
    drawerHandle.setAttribute("aria-expanded", "false");
  }
  drawerHandle.addEventListener("click", function () {
    var c = sidePanel.classList.toggle("collapsed");
    this.setAttribute("aria-expanded", String(!c));
  });
  document.getElementById("panel-close").addEventListener("click", function () {
    sidePanel.classList.add("collapsed");
    document.getElementById("panel-open").setAttribute("aria-expanded", "false");
  });
  document.getElementById("panel-open").addEventListener("click", function () {
    sidePanel.classList.remove("collapsed");
    this.setAttribute("aria-expanded", "true");
  });

  // ---------- 年份过滤 ----------
  function yearFilter() {
    // rfs=0 为未知年份，始终显示，避免静默丢缆
    return ["any", ["==", ["get", "rfs"], 0], ["<=", ["get", "rfs"], viewYear]];
  }
  function applyFilters() {
    if (map.getLayer("cables-line")) map.setFilter("cables-line", yearFilter());
    if (map.getLayer("cables-glow")) map.setFilter("cables-glow", yearFilter());
    var showPlanned = plannedOn && stateFilter !== "active";
    var showActive = stateFilter !== "planned";
    setVis("cables-planned", showPlanned);
    setVis("cables-line", showActive);
    setVis("cables-glow", showActive);
    setVis("landing-halo", true);
    setVis("landing-ring", true);
    setVis("landing-core", true);
  }

  // ---------- 时间轴 ----------
  var tlSlider = document.getElementById("tl-slider");
  var tlYear = document.getElementById("tl-year");
  var tlCum = document.getElementById("tl-cum");
  var tlPlay = document.getElementById("tl-play");
  var playing = false, playTimer = null;

  function cumulative() {
    var n = 0, km = 0;
    for (var i = 0; i < cables.length; i++) {
      var c = cables[i];
      if (c.planned) continue;
      if (!c.rfs || c.rfs <= viewYear) { n++; km += c.len || 0; }
    }
    return { n: n, km: km };
  }
  function updateTimelineUI() {
    var s = cumulative();
    tlSlider.value = viewYear;
    tlYear.textContent = viewYear + " 年 · 已投运 " + fmt(s.n) + " 条";
    tlCum.innerHTML = "已投运里程 <b>" + wanText(s.km) + "</b> 万公里";
  }
  function onYearChange() {
    viewYear = Number(tlSlider.value);
    applyFilters(); updateTimelineUI();
  }
  tlSlider.addEventListener("input", onYearChange);

  function stopPlay() {
    playing = false;
    if (playTimer) clearInterval(playTimer);
    playTimer = null;
    tlPlay.classList.remove("playing");
    tlPlay.textContent = "▶";
  }
  function startPlay() {
    if (viewYear >= YEAR_MAX) { viewYear = YEAR_MIN; tlSlider.value = YEAR_MIN; onYearChange(); }
    playing = true;
    tlPlay.classList.add("playing");
    tlPlay.textContent = "⏸";
    playTimer = setInterval(function () {
      if (viewYear >= YEAR_MAX) { stopPlay(); return; }
      viewYear++;
      tlSlider.value = viewYear;
      onYearChange();
    }, 150);
  }
  tlPlay.addEventListener("click", function () { if (playing) stopPlay(); else startPlay(); });

  // ---------- 启动 ----------
  function boot() {
    if (cables.length) {
      updateStats(); buildLegend(); buildCableList(); updateTimelineUI();
    }
    applyFilters();
    requestLabelUpdate();
  }

  map.on("load", function () {
    bindEvents();
    applyFilters();
  });

  fetch("data/cables.json").then(function (r) { return r.json(); }).then(function (d) {
    cables = d.list; meta = d.meta || {};
    for (var i = 0; i < cables.length; i++) cableIndex[cables[i].id] = cables[i];
    YEAR_MIN = Math.max(1980, meta.yearMin || 1989);
    YEAR_MAX = Math.min(new Date().getFullYear(), meta.yearMax || 2026);
    tlSlider.min = YEAR_MIN; tlSlider.max = YEAR_MAX;
    if (viewYear > YEAR_MAX) viewYear = YEAR_MAX;
    tlSlider.value = viewYear;
    boot();
  }).catch(function (e) { console.error("cables.json 加载失败", e); });

  fetch("data/landing.geojson").then(function (r) { return r.json(); }).then(function (fc) {
    landing = [];
    for (var i = 0; i < fc.features.length; i++) {
      var f = fc.features[i], p = f.properties, c = f.geometry.coordinates;
      landing.push({
        id: p.id, name: p.name, countryZh: p.countryZh, cables: p.cables,
        cableNames: p.cableNames, cableIds: p.cableIds,
        lng: c[0], lat: c[1]
      });
    }
    if (map.isStyleLoaded() && map.getSource("landing")) map.getSource("landing").setData(fc);
    else map.once("load", function () { if (map.getSource("landing")) map.getSource("landing").setData(fc); });
    requestLabelUpdate();
  }).catch(function (e) { console.error("landing.geojson 加载失败", e); });

  // ---------- 分享链接 ----------
  function applyHash() {
    var h = decodeURIComponent(location.hash || "");
    var mc = /^#c\/(.+)$/.exec(h);
    var ml = /^#l\/(.+)$/.exec(h);
    if (mc) { var c = cableIndex[mc[1]]; if (c) focusCable(mc[1], null); }
    else if (ml) { focusLanding(ml[1], null); }
  }
  window.addEventListener("hashchange", applyHash);
  map.on("load", function () { setTimeout(applyHash, 400); });

  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
