/* 俄罗斯护照全球通行版图 · 交互主逻辑
   口径截至 2026-12-25；数据由 scripts/build_ru_visa_map.py 生成。
   底图：站内 Natural Earth 110m 国界（台湾按一个中国原则并入中国），不加载第三方瓦片。 */
(function () {
  "use strict";

  var isMobile = window.innerWidth <= 760;
  var map = new maplibregl.Map({
    container: "map",
    style: {
      version: 8,
      sources: {
        countries: { type: "geojson", data: "data/countries.geojson" },
        markers: { type: "geojson", data: "data/markers.geojson" },
        graticule: { type: "geojson", data: buildGraticule() }
      },
      layers: [
        { id: "bg", type: "background", paint: { "background-color": "#071321" } },
        { id: "graticule", type: "line", source: "graticule", layout: { visibility: "none" },
          paint: { "line-color": "#8fb6d4", "line-width": 0.6, "line-opacity": 0.18 } },
        { id: "country-fill", type: "fill", source: "countries",
          paint: { "fill-color": "#334155", "fill-opacity": 0.9 } },
        { id: "country-line", type: "line", source: "countries",
          paint: { "line-color": "#b7cce0", "line-width": 0.6, "line-opacity": 0.42 } },
        { id: "marker-halo", type: "circle", source: "markers",
          filter: ["==", ["get", "name"], "__none__"],
          paint: { "circle-radius": 12, "circle-color": "rgba(255,255,255,0)",
            "circle-stroke-width": 2, "circle-stroke-color": "#ffffff", "circle-stroke-opacity": 0.9 } },
        { id: "marker-core", type: "circle", source: "markers",
          paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 3.2, 2, 4.8, 5, 7.5],
            "circle-color": "#334155", "circle-stroke-width": 1.1,
            "circle-stroke-color": "#071321", "circle-opacity": 0.95 } }
      ]
    },
    center: isMobile ? [95, 22] : [28, 22],
    zoom: isMobile ? 0.9 : 1.35,
    minZoom: 0.6,
    maxZoom: 10,
    renderWorldCopies: true,
    attributionControl: false
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 110, unit: "metric" }), "bottom-right");
  window.__map = map;

  function buildGraticule() {
    var features = [];
    for (var lon = -180; lon <= 180; lon += 30) {
      var coords = [];
      for (var lat = -80; lat <= 80; lat += 5) coords.push([lon, lat]);
      features.push({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: coords } });
    }
    for (var la = -60; la <= 60; la += 30) {
      var c2 = [];
      for (var lo = -180; lo <= 180; lo += 5) c2.push([lo, la]);
      features.push({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: c2 } });
    }
    return { type: "FeatureCollection", features: features };
  }

  // ---------- 状态 ----------
  var DATA = null, byName = {};
  var mode = "visa";            // visa=签证要求六色 / days=停留天数分级
  var catFilter = "all", regionFilter = "全部", kw = "", sortBy = "name";
  var selected = null, mapReady = false, dataReady = false;
  var labelOn = true, labelsRaf = false;
  var CATS = [], DAY_BANDS = [];
  var REGIONS = ["全部", "亚洲", "欧洲", "非洲", "美洲", "大洋洲", "其他"];
  var PRIORITY = {
    "Russia": 0, "Belarus": 1, "China": 2, "United States of America": 3,
    "United Kingdom": 4, "Germany": 5, "France": 6, "Japan": 7, "South Korea": 8,
    "Israel": 9, "Turkey": 10, "Kazakhstan": 11, "Armenia": 12, "Georgia": 13,
    "Uzbekistan": 14, "Thailand": 15, "Vietnam": 16, "India": 17, "Brazil": 18,
    "Mexico": 19, "Canada": 20, "Australia": 21, "New Zealand": 22, "Estonia": 23,
    "Latvia": 24, "Lithuania": 25, "Finland": 26, "Czechia": 27, "Montenegro": 28,
    "Saudi Arabia": 29
  };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function cats() { return mode === "visa" ? CATS : DAY_BANDS; }
  function catOf(r) { return mode === "visa" ? r.cat : r.band; }
  function catObj(key) {
    var list = cats();
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return list[list.length - 1];
  }
  function pick(list, key) {
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return list[list.length - 1];
  }
  function colorExpr(prop, list) {
    var expr = ["match", ["get", prop]];
    for (var i = 0; i < list.length; i++) expr.push(list[i].key, list[i].color);
    expr.push(list[list.length - 1].color);
    return expr;
  }
  function applyColors() {
    if (!mapReady || !DATA) return;
    var list = cats();
    var prop = mode === "visa" ? "visaCat" : "dayBand";
    map.setPaintProperty("country-fill", "fill-color", colorExpr(prop, list));
    map.setPaintProperty("marker-core", "circle-color", colorExpr(prop, list));
  }

  // ---------- 顶部/侧栏渲染 ----------
  function renderHeader() {
    var sub = document.getElementById("side-sub");
    sub.textContent = mode === "visa"
      ? "俄罗斯普通护照 · 六色填色，点国家看停留期与办理要点"
      : "俄罗斯普通护照 · 按最长短期停留天数分五档，点国家看政策与条件";
    var c = DATA.meta.counts;
    var cells = mode === "visa"
      ? [["免签合计", c.free + c.eta], ["落地签", c.voa], ["电子签", c.evisa],
         ["拒入 / 提示", DATA.meta.travelBanCount || 0]]
      : [["≥180 天", countBand("d365")], ["90—179 天", countBand("d90")],
         ["30—89 天", countBand("d30")], ["1—29 天", countBand("d1")]];
    document.getElementById("side-stats").innerHTML = cells.map(function (x) {
      return '<div class="side-stat"><b>' + x[1] + "</b><span>" + x[0] + "</span></div>";
    }).join("");
    var btns = document.querySelectorAll(".mode-btn");
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-mode") === mode;
      btns[i].classList.toggle("active", on);
      btns[i].setAttribute("aria-pressed", String(on));
    }
  }
  function countBand(key) {
    var n = 0;
    for (var i = 0; i < DATA.countries.length; i++) if (DATA.countries[i].band === key) n++;
    return n;
  }

  function renderFilters() {
    var list = cats();
    document.getElementById("cat-filter").innerHTML =
      '<button type="button" class="chip' + (catFilter === "all" ? " active" : "") + '" data-cat="all">全部</button>' +
      list.map(function (c) {
        return '<button type="button" class="chip' + (catFilter === c.key ? " active" : "") +
          '" data-cat="' + c.key + '" style="--c:' + c.color + '"><i></i>' +
          c.short + '<span class="n">' + countCat(c.key) + "</span></button>";
      }).join("");
    document.getElementById("region-filter").innerHTML = REGIONS.map(function (r) {
      return '<button type="button" class="chip' + (regionFilter === r ? " active" : "") +
        '" data-region="' + r + '">' + r + "</button>";
    }).join("");
    document.getElementById("legend").innerHTML = list.map(function (c) {
      return '<div class="legend-row"><i style="--c:' + c.color + '"></i><div><b>' + c.label +
        "</b> <span>" + (c.desc || "") + "</span></div></div>";
    }).join("");
  }
  function countCat(key) {
    var n = 0;
    for (var i = 0; i < DATA.countries.length; i++) if (catOf(DATA.countries[i]) === key) n++;
    return n;
  }

  function matchList(r) {
    if (catFilter !== "all" && catOf(r) !== catFilter) return false;
    if (regionFilter !== "全部" && r.region !== regionFilter) return false;
    if (kw) {
      var hay = (r.nameZh + " " + r.name + " " + r.note + " " + r.stay + " " + r.badges.join(" ")).toLowerCase();
      if (hay.indexOf(kw) < 0) return false;
    }
    return true;
  }

  function renderList() {
    var items = DATA.countries.filter(matchList);
    if (sortBy === "days") {
      items.sort(function (a, b) {
        return b.days - a.days || a.nameZh.localeCompare(b.nameZh, "zh");
      });
    }
    var box = document.getElementById("country-list");
    if (!items.length) {
      box.innerHTML = '<div class="empty-tip">没有匹配的国家 / 地区<br>试试切换政策或大洲筛选</div>';
    } else {
      box.innerHTML = items.map(function (r) {
        var c = catObj(catOf(r));
        var sub = r.stay + " · " + r.note;
        return '<button type="button" class="c-item' + (selected === r.name ? " active" : "") +
          '" data-name="' + esc(r.name) + '" style="--c:' + c.color + '">' +
          '<div class="ci-left"><div class="ci-name">' + esc(r.nameZh) +
          (r.schematic ? "<em>示意点</em>" : "") + "</div>" +
          '<span class="ci-sub">' + esc(sub) + "</span></div>" +
          '<span class="ci-badge">' + c.short + "</span></button>";
      }).join("");
      var btns = box.querySelectorAll(".c-item");
      for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () {
        focusCountry(this.getAttribute("data-name"), this);
      });
    }
    document.getElementById("list-count").textContent = "共 " + items.length + " / " + DATA.countries.length + " 个";
  }

  // ---------- 详情卡 ----------
  function detailHTML(r) {
    var c = pick(CATS, r.cat), b = pick(DAY_BANDS, r.band);
    var tags = '<span class="dc-tag">' + esc(r.region) + "</span>" +
      (r.schematic ? '<span class="dc-tag">110m 底图无面 · 示意点</span>' : "") +
      (r.territory ? '<span class="dc-tag">非主权属地</span>' : "");
    var badges = r.badges.length
      ? '<div class="dc-badges">' + r.badges.map(function (x) { return '<span class="dc-badge">' + esc(x) + "</span>"; }).join("") + "</div>"
      : "";
    return '<div class="dc-head" style="--c:' + c.color + '"><div>' +
      '<h2 class="dc-title">' + esc(r.nameZh) + "</h2>" +
      '<div class="dc-en">' + esc(r.name) + (r.a2 ? " · " + esc(r.a2) : "") + "</div>" +
      '<div class="dc-tags">' + tags + "</div></div>" +
      '<button class="dc-close" id="dc-close" type="button" aria-label="关闭详情">×</button></div>' +
      '<div class="dc-body" style="--c:' + c.color + '">' +
      '<div class="dc-sec"><div class="dc-sec-title">俄罗斯普通护照 · 签证要求</div>' +
      '<div class="dc-status"><b>' + esc(c.label) + "</b><em>" + esc(r.stay) + "</em></div>" +
      '<div class="dc-note">' + esc(r.note) + "</div>" + badges + "</div>" +
      '<div class="dc-sec"><div class="dc-sec-title">停留天数分级</div>' +
      '<div class="dc-row"><div class="dc-row-top"><b>' + esc(b.label) + '</b><em>' +
      (r.days >= 999 ? "无限期" : (r.days > 0 ? "最长 " + r.days + " 天" : "无免签 / 不适用")) + "</em></div>" +
      "<p>分级依据免签、电子授权或常见落地签的最长短期停留天数；需提前办签与不适用对象统一归入「无免签 / 不适用」。</p></div></div>" +
      '<div class="dc-warn">按一个中国原则，中国台湾并入中国面；中国香港、中国澳门、中国台湾均为中国不同地区，停留口径已在「中国」详情中分列。俄罗斯公民赴白俄罗斯依《联盟国家条约》可无限期居留并可用俄罗斯国内身份证；爱沙尼亚、拉脱维亚、立陶宛、芬兰、捷克自 2022 年起限制俄罗斯公民以旅游、商务、体育或文化目的入境，本图单列为「不适用 / 拒入」；俄罗斯外交部另对阿富汗、伊拉克、泰国、波兰、摩尔多瓦等发布出行风险提示，已在标签中标注；签证与入境政策随时调整，出行前请以目的地移民机关、使领馆及俄罗斯外交部最新公告为准。</div>' +
      "</div>";
  }

  function showDetail(r) {
    var card = document.getElementById("detail-card");
    card.innerHTML = detailHTML(r);
    card.classList.add("open");
    card.setAttribute("aria-hidden", "false");
    document.getElementById("dc-close").addEventListener("click", closeDetail);
    if (mapReady) map.setFilter("marker-halo", ["==", ["get", "name"], r.name]);
  }
  function closeDetail() {
    document.getElementById("detail-card").classList.remove("open");
    document.getElementById("detail-card").setAttribute("aria-hidden", "true");
    if (mapReady) map.setFilter("marker-halo", ["==", ["get", "name"], "__none__"]);
    selected = null;
    highlightList();
    updateHash();
    requestLabelUpdate();
  }

  function highlightList() {
    var active = document.querySelectorAll(".c-item.active");
    for (var i = 0; i < active.length; i++) active[i].classList.remove("active");
    if (!selected) return;
    var el = document.querySelector('.c-item[data-name="' + CSS.escape(selected) + '"]');
    if (el) el.classList.add("active");
  }

  function focusCountry(name, btn) {
    var r = byName[name];
    if (!r) return;
    selected = name;
    if (btn) {
      var old = document.querySelectorAll(".c-item.active");
      for (var k = 0; k < old.length; k++) old[k].classList.remove("active");
      btn.classList.add("active");
    } else highlightList();
    if (isMobile) {
      document.getElementById("side-panel").classList.add("collapsed");
      document.getElementById("drawer-handle").setAttribute("aria-expanded", "false");
      document.getElementById("panel-open").classList.add("show");
    }
    map.flyTo({ center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), r.schematic ? 3.6 : 3.2), speed: 1.2, curve: 1.35 });
    showDetail(r);
    updateHash();
    requestLabelUpdate();
  }

  // ---------- URL hash ----------
  function updateHash() {
    var h = "#m=" + mode + (selected ? "&c=" + encodeURIComponent(selected) : "");
    if (window.location.hash !== h) history.replaceState(null, "", h);
  }
  function applyHash() {
    if (!mapReady || !dataReady) return;
    var h = window.location.hash.replace(/^#/, "");
    if (!h) return;
    var p = {};
    h.split("&").forEach(function (kv) {
      var a = kv.split("=");
      p[a[0]] = decodeURIComponent(a[1] || "");
    });
    if (p.m === "visa" || p.m === "days") {
      mode = p.m;
      catFilter = "all";
      renderHeader(); renderFilters(); renderList(); applyColors();
      var bs = document.querySelectorAll(".mode-btn");
      for (var i = 0; i < bs.length; i++) {
        var on = bs[i].getAttribute("data-mode") === mode;
        bs[i].classList.toggle("active", on);
        bs[i].setAttribute("aria-pressed", String(on));
      }
    }
    if (p.c && byName[p.c]) {
      var r = byName[p.c];
      selected = p.c;
      map.jumpTo({ center: [r.lng, r.lat], zoom: 3.2 });
      showDetail(r);
      highlightList();
      requestLabelUpdate();
    }
  }

  // ---------- 标注（世界副本 + 碰撞避让） ----------
  var labelsEl = document.getElementById("labels");
  function updateLabels() {
    if (!labelOn || !DATA) { labelsEl.innerHTML = ""; return; }
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var leftEdge = w > 760 && !document.getElementById("side-panel").classList.contains("collapsed") ? 350 : 32;
    var cands = [];
    for (var i = 0; i < DATA.countries.length; i++) {
      var r = DATA.countries[i];
      var key = catOf(r);
      if (key === "required" || key === "na" || key === "d0") continue;
      if (r.schematic && !isMobile && map.getZoom() < 2.2) continue;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([r.lng + k * 360, r.lat]);
        if (p.x < leftEdge || p.x > w - 44 || p.y < (isMobile ? 110 : 66) || p.y > h - 44) continue;
        cands.push({ r: r, x: p.x, y: p.y });
      }
    }
    function prio(n) { return PRIORITY[n] == null ? 99 : PRIORITY[n]; }
    cands.sort(function (a, b) {
      return (a.r.name === selected ? -1 : 0) - (b.r.name === selected ? -1 : 0) ||
        prio(a.r.name) - prio(b.r.name) || a.r.nameZh.localeCompare(b.r.nameZh, "zh");
    });
    var minDist = isMobile ? 58 : 76;
    var html = "", grid = {}, n = 0, MAX = isMobile ? 12 : 30;
    for (var q = 0; q < cands.length && n < MAX; q++) {
      var t = cands[q], lx = t.x, ly = t.y;
      var gx = Math.floor(lx / minDist), gy = Math.floor(ly / minDist), hit = false;
      for (var ax = gx - 1; ax <= gx + 1 && !hit; ax++)
        for (var ay = gy - 1; ay <= gy + 1 && !hit; ay++) {
          var bucket = grid[ax + "," + ay];
          if (!bucket) continue;
          for (var bi = 0; bi < bucket.length; bi++) {
            var o = bucket[bi], ddx = o[0] - lx, ddy = o[1] - ly;
            if (ddx * ddx + ddy * ddy < minDist * minDist) { hit = true; break; }
          }
        }
      if (hit) continue;
      (grid[gx + "," + gy] || (grid[gx + "," + gy] = [])).push([lx, ly]);
      html += '<div class="map-lbl' + (t.r.schematic ? " is-schematic" : "") +
        '" data-name="' + esc(t.r.name) + '" style="left:' + lx + "px;top:" + ly + 'px">' +
        esc(t.r.nameZh) + "</div>";
      n++;
    }
    labelsEl.innerHTML = html;
    var els = labelsEl.querySelectorAll(".map-lbl");
    for (var m = 0; m < els.length; m++) els[m].addEventListener("click", function () {
      focusCountry(this.getAttribute("data-name"), null);
    });
  }
  function requestLabelUpdate() {
    if (labelsRaf) return;
    labelsRaf = true;
    requestAnimationFrame(function () { labelsRaf = false; updateLabels(); });
  }

  // ---------- 悬停提示 ----------
  var tip = document.getElementById("tooltip");
  function moveTip(e) {
    var x = e.point.x + 14, y = e.point.y - 10;
    var w = tip.offsetWidth || 180, h = tip.offsetHeight || 50;
    if (x + w > window.innerWidth - 12) x = e.point.x - w - 12;
    if (y + h > window.innerHeight - 12) y = e.point.y - h - 12;
    tip.style.left = Math.max(8, x) + "px";
    tip.style.top = Math.max(8, y) + "px";
  }
  function bindMapEvents() {
    var hitLayers = ["country-fill", "marker-core"];
    map.on("mousemove", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: hitLayers });
      map.getCanvas().style.cursor = fs.length ? "pointer" : "";
      if (!fs.length) { tip.classList.remove("show"); return; }
      var r = byName[fs[0].properties.name];
      if (!r) { tip.classList.remove("show"); return; }
      var c = catObj(r.cat);
      tip.innerHTML = "<b>" + esc(r.nameZh) + "</b> <i style='--tc:" + c.color + "'>· " + esc(c.label) + "</i>" +
        "<span>" + esc(r.stay) + "</span>";
      tip.classList.add("show");
      moveTip(e);
    });
    map.on("mouseout", function () { tip.classList.remove("show"); });
    map.on("click", function (e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: hitLayers });
      if (!fs.length) { closeDetail(); return; }
      var r = byName[fs[0].properties.name];
      if (r) {
        selected = r.name;
        showDetail(r);
        highlightList();
        updateHash();
        requestLabelUpdate();
      }
    });
  }

  // ---------- 事件绑定 ----------
  function bindUI() {
    var ms = document.getElementById("mode-switch");
    ms.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-mode]");
      if (!b || b.getAttribute("data-mode") === mode) return;
      mode = b.getAttribute("data-mode");
      catFilter = "all";
      applyColors();
      renderHeader(); renderFilters(); renderList(); updateHash(); requestLabelUpdate();
      if (selected && byName[selected]) showDetail(byName[selected]);
    });

    document.getElementById("cat-filter").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cat]");
      if (!b) return;
      catFilter = b.getAttribute("data-cat");
      renderFilters(); renderList();
    });
    document.getElementById("region-filter").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-region]");
      if (!b) return;
      regionFilter = b.getAttribute("data-region");
      renderFilters(); renderList();
    });
    function setSort(s) {
      sortBy = s;
      var a = document.getElementById("sort-name"), b = document.getElementById("sort-days");
      a.classList.toggle("active", s === "name"); a.setAttribute("aria-pressed", String(s === "name"));
      b.classList.toggle("active", s === "days"); b.setAttribute("aria-pressed", String(s === "days"));
      renderList();
    }
    document.getElementById("sort-name").addEventListener("click", function () { setSort("name"); });
    document.getElementById("sort-days").addEventListener("click", function () { setSort("days"); });

    var search = document.getElementById("search"), clear = document.getElementById("search-clear");
    search.addEventListener("input", function () {
      kw = this.value.trim().toLowerCase();
      clear.classList.toggle("show", !!kw);
      renderList();
    });
    clear.addEventListener("click", function () {
      search.value = ""; kw = ""; this.classList.remove("show"); renderList(); search.focus();
    });

    var side = document.getElementById("side-panel"), handle = document.getElementById("drawer-handle");
    var panelOpen = document.getElementById("panel-open");
    function setPanel(open) {
      side.classList.toggle("collapsed", !open);
      handle.setAttribute("aria-expanded", String(open));
      panelOpen.classList.toggle("show", !open);
      requestLabelUpdate();
    }
    if (isMobile) setPanel(false);
    handle.addEventListener("click", function () { setPanel(side.classList.contains("collapsed")); });
    panelOpen.addEventListener("click", function () { setPanel(true); });

    document.getElementById("reset-view").addEventListener("click", function () {
      map.flyTo({ center: isMobile ? [95, 22] : [28, 22], zoom: isMobile ? 0.9 : 1.35, speed: 1.1 });
      closeDetail();
    });

    var optsBtn = document.getElementById("opts-btn"), opts = document.getElementById("opts-panel");
    optsBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = opts.classList.toggle("open");
      this.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (e) {
      if (opts.classList.contains("open") && !opts.contains(e.target) && e.target !== optsBtn) {
        opts.classList.remove("open"); optsBtn.setAttribute("aria-expanded", "false");
      }
    });
    function bindLayer(id, fn) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("change", function () { fn(this.checked); });
    }
    bindLayer("ly-fill", function (on) { map.setLayoutProperty("country-fill", "visibility", on ? "visible" : "none"); });
    bindLayer("ly-line", function (on) { map.setLayoutProperty("country-line", "visibility", on ? "visible" : "none"); });
    bindLayer("ly-marker", function (on) {
      map.setLayoutProperty("marker-core", "visibility", on ? "visible" : "none");
      map.setLayoutProperty("marker-halo", "visibility", on ? "visible" : "none");
    });
    bindLayer("ly-label", function (on) { labelOn = on; requestLabelUpdate(); });
    bindLayer("ly-grid", function (on) { map.setLayoutProperty("graticule", "visibility", on ? "visible" : "none"); });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && selected) closeDetail();
    });
  }

  // ---------- 启动 ----------
  map.on("load", function () {
    mapReady = true;
    bindMapEvents();
    applyColors();
    requestLabelUpdate();
    applyHash();
  });
  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
  window.addEventListener("resize", requestLabelUpdate);

  fetch("data/visa.json").then(function (r) { return r.json(); }).then(function (d) {
    DATA = d;
    CATS = d.cats || [];
    DAY_BANDS = d.dayBands || [];
    for (var i = 0; i < d.countries.length; i++) byName[d.countries[i].name] = d.countries[i];
    dataReady = true;
    renderHeader(); renderFilters(); renderList();
    applyColors();
    requestLabelUpdate();
    applyHash();
  }).catch(function (e) { console.error("visa.json 加载失败", e); });

  bindUI();
})();
