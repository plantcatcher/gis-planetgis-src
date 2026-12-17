/* 全国盒马门店分布图 · 互动逻辑
   双业态城市气泡：盒马鲜生（青）/ 超盒算 NB（黄）叠加同一城市锚点；
   半径与颜色按当前业态门店数分级；省级密度按两种业态筛选汇总；
   左侧城市目录按门店合计排序，支持省份筛选、搜索、全国/长三角快速视角。
   数据：盒马官网门店列表 store.json（Last-Modified 2026-12-15），城市级 GCJ-02 锚点。 */
(function () {
  "use strict";

  var FORMATS = {
    fresh: { name: "盒马鲜生", short: "鲜生店", color: "#00b2a9" },
    nb: { name: "超盒算 NB", short: "NB", color: "#ffc857" }
  };
  var FORMAT_ORDER = ["fresh", "nb"];
  var formatOn = { fresh: true, nb: true };

  function amapTiles(styleId) {
    return ["01", "02", "03", "04"].map(function (s) {
      return "https://wprd" + s + ".is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=" + styleId;
    });
  }

  function countColor(fmt) { return FORMATS[fmt].color; }
  function byCount(s1, s2, s3, s4, s5) {
    return ["interpolate", ["linear"], ["coalesce", ["get", "count"], 0],
      1, s1, 5, s2, 20, s3, 60, s4, 150, s5, 300, s5 * 1.35];
  }
  function radiusExpr() {
    return ["interpolate", ["linear"], ["zoom"],
      3, byCount(2.2, 3.2, 4.5, 6.5, 9),
      7, byCount(4.5, 7, 11, 16, 23),
      14, byCount(8, 13, 20, 29, 41)];
  }
  /* 两种业态在同一城市锚点上上下错开，避免互相遮盖（circle-translate 不支持 data expression，按业态分图层用常量） */
  function offsetFor(fmt) {
    return fmt === "fresh" ? [0, -5] : [0, 5];
  }

  var mapStyle = {
    version: 8,
    sources: {
      amap_vec: { type: "raster", tiles: amapTiles(7), tileSize: 256, attribution: "高德地图" },
      amap_img: { type: "raster", tiles: amapTiles(6), tileSize: 256, attribution: "高德地图" },
      provinces: { type: "geojson", data: "/maps/_shared/china-provinces.json" },
      cities: { type: "geojson", data: "data/cities.geojson" }
    },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": "#0b1220" } },
      { id: "amap-vec", type: "raster", source: "amap_vec", layout: { "visibility": "none" }, paint: { "raster-opacity": 1 } },
      { id: "amap-img", type: "raster", source: "amap_img", paint: { "raster-opacity": 1 } },
      {
        id: "province-fill", type: "fill", source: "provinces",
        paint: {
          "fill-color": ["interpolate", ["linear"], ["coalesce", ["get", "hemaCount"], 0],
            0, "#0d1b30", 20, "#1d3b5c", 100, "#276c78", 300, "#009c96", 700, "#ffc857", 1200, "#ff7a45"],
          "fill-opacity": ["interpolate", ["linear"], ["zoom"],
            4.5, ["interpolate", ["linear"], ["coalesce", ["get", "hemaCount"], 0],
              0, 0.18, 20, 0.34, 100, 0.48, 300, 0.60, 700, 0.72, 1200, 0.82],
            7.0, 0]
        }
      },
      { id: "province-line", type: "line", source: "provinces",
        paint: { "line-color": "#cbd5e1", "line-width": 0.8, "line-opacity": 0.85 } }
    ]
  };

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: [112, 33], zoom: 3.7, minZoom: 2.8, maxZoom: 14, attributionControl: false
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");
  window.__map = map;

  var labelsEl = document.createElement("div");
  labelsEl.id = "labels";
  map.getContainer().appendChild(labelsEl);

  var allCities = [], cityIndex = {}, provCount = {};
  var selectedProv = "", query = "", labelOn = true;
  var popup = null, popupId = null, pinned = false;
  var rafPending = false, sourceReady = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fmt(n) { return Number(n || 0).toLocaleString("zh-CN"); }
  function visibleCount(c) {
    return (formatOn.fresh ? c.fresh : 0) + (formatOn.nb ? c.nb : 0);
  }
  function formatState(c) {
    if (formatOn.fresh && formatOn.nb) return c.fresh > 0 && c.nb > 0 ? "双业态" : (c.fresh > 0 ? "仅鲜生" : "仅 NB");
    if (formatOn.fresh) return "盒马鲜生";
    return "超盒算 NB";
  }

  function cityPopupHTML(c) {
    var fOn = formatOn.fresh && c.fresh > 0;
    var nOn = formatOn.nb && c.nb > 0;
    var col = fOn ? FORMATS.fresh.color : (nOn ? FORMATS.nb.color : "#64748b");
    var rows = "";
    rows += row("省　份", esc(c.province));
    rows += row("盒马鲜生", fmt(c.fresh) + " 家");
    rows += row("超盒算 NB", fmt(c.nb) + " 家");
    rows += row("合计", fmt(c.fresh + c.nb) + " 家");
    return '<div class="pop" style="--c:' + col + '">' +
      "<h3>" + esc(c.city) + '<span class="era-tag" style="background:' + col + '">' + formatState(c) + "</span></h3>" +
      '<table class="kv">' + rows + "</table>" +
      '<div class="note">官网清单只有城市/区县与地址，不含坐标。青/黄气泡分别表示该城市两种业态的门店数，锚定在 GCJ-02 城市级位置。数据截至 2026-12-16。</div>' +
      "</div>";
  }
  function row(k, v) { if (v == null || v === "") return ""; return '<tr><td class="k">' + k + "</td><td>" + v + "</td></tr>"; }

  function validLngLat(v) {
    if (!v) return null;
    if (Array.isArray(v) && v.length >= 2 && isFinite(v[0]) && isFinite(v[1])) return { lng: v[0], lat: v[1] };
    return (isFinite(v.lng) && isFinite(v.lat)) ? v : null;
  }
  function showPopup(c, lngLat) {
    var ll = validLngLat(lngLat) || map.getCenter();
    if (popup && popupId === c.city) { popup.setLngLat(ll); return; }
    if (popup) popup.remove();
    popup = new maplibregl.Popup({ offset: 12, closeButton: true, closeOnClick: false, className: "sams-popup", maxWidth: "300px" })
      .setLngLat(ll).setHTML(cityPopupHTML(c)).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    popupId = c.city;
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupId = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popup && pinned) removePopup(); });

  function bindCityEvents() {
    var hoveredCity = null;
    function setHover(cityName, on) {
      var c = cityName ? cityIndex[cityName] : null;
      if (!c) return;
      map.setFeatureState({ source: "cities", id: c.id * 2 - 1 }, { hover: on });
      map.setFeatureState({ source: "cities", id: c.id * 2 }, { hover: on });
    }
    /* 城市图层要等 addCityLayers() 之后才存在；之前的 mousemove 直接忽略，避免 queryRenderedFeatures 抛错 */
    var cityLayerIds = function () {
      return FORMAT_ORDER.map(function (f) { return "hema-" + f; }).filter(function (id) { return map.getLayer(id); });
    };
    map.on("mousemove", function (e) {
      var layers = cityLayerIds();
      if (!layers.length) return;
      var fs = map.queryRenderedFeatures(e.point, { layers: layers });
      if (fs.length) {
        map.getCanvas().style.cursor = "pointer";
        var cityName = fs[0].properties.cityId;
        if (hoveredCity !== cityName) {
          if (hoveredCity != null) setHover(hoveredCity, false);
          hoveredCity = cityName;
          setHover(hoveredCity, true);
        }
        var c = cityIndex[cityName];
        if (c && !pinned) showPopup(c, e.lngLat);
      } else {
        map.getCanvas().style.cursor = "";
        if (hoveredCity != null) { setHover(hoveredCity, false); hoveredCity = null; }
        if (!pinned) removePopup();
      }
    });
    map.on("click", function (e) {
      var layers = cityLayerIds();
      if (!layers.length) return;
      var fs = map.queryRenderedFeatures(e.point, { layers: layers });
      if (fs.length) {
        var c = cityIndex[fs[0].properties.cityId];
        if (c) { showPopup(c, e.lngLat); pinned = true; }
      } else removePopup();
    });
  }

  var CITY_MIN_DIST = 30;
  function updateLabels() {
    if (!labelOn) { labelsEl.innerHTML = ""; return; }
    var z = map.getZoom();
    var w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight;
    var bd = map.getBounds();
    var wmin = bd.getWest(), wmax = bd.getEast(), smin = bd.getSouth(), smax = bd.getNorth();
    var html = "", used = [];
    var visible = allCities.filter(function (c) {
      return visibleCount(c) > 0 && (!selectedProv || c.province === selectedProv);
    });
    visible.sort(function (a, b) { return visibleCount(b) - visibleCount(a); });
    for (var i = 0; i < visible.length; i++) {
      var c = visible[i], n = visibleCount(c);
      if (z < (n >= 30 ? 3.6 : n >= 10 ? 4.5 : 6.0)) continue;
      if (c.lng < wmin || c.lng > wmax || c.lat < smin || c.lat > smax) continue;
      var p = map.project([c.lng, c.lat]);
      if (p.x < 0 || p.x > w || p.y < 0 || p.y > h) continue;
      var conflict = false;
      for (var j = 0; j < used.length; j++) {
        var u = used[j];
        if (Math.abs(p.x - u[0]) < CITY_MIN_DIST && Math.abs(p.y - u[1]) < 18) { conflict = true; break; }
      }
      if (conflict) continue;
      used.push([p.x, p.y]);
      html += '<div class="city-lbl" data-city="' + esc(c.city) + '" style="left:' + p.x + 'px;top:' + p.y + 'px">' + esc(c.city) + '<span class="cc">' + fmt(n) + "</span></div>";
    }
    labelsEl.innerHTML = html;
  }
  labelsEl.addEventListener("click", function (e) {
    var el = e.target.closest(".city-lbl");
    if (!el) return;
    var c = cityIndex[el.dataset.city];
    if (!c) return;
    map.flyTo({ center: [c.lng, c.lat], zoom: Math.max(map.getZoom(), 8), essential: true });
    showPopup(c, [c.lng, c.lat]); pinned = true;
  });

  function requestLabelUpdate() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(function () { rafPending = false; updateLabels(); });
  }

  function buildFormatFilter() {
    var el = document.getElementById("era-filter");
    if (!el) return;
    el.innerHTML = FORMAT_ORDER.map(function (k) {
      var f = FORMATS[k];
      return '<label class="era-check' + (formatOn[k] ? "" : " off") + '">' +
        '<input type="checkbox" data-format="' + k + '"' + (formatOn[k] ? " checked" : "") + ">" +
        '<span class="dot" style="background:' + f.color + '"></span>' +
        "<span>" + f.name + "</span></label>";
    }).join("");
    Array.prototype.forEach.call(el.querySelectorAll("input"), function (input) {
      input.addEventListener("change", function () {
        formatOn[input.dataset.format] = input.checked;
        applyFilter();
      });
    });
  }

  function buildProvSelect() {
    var sel = document.getElementById("prov-select");
    var names = {};
    for (var i = 0; i < allCities.length; i++) names[allCities[i].province] = true;
    var list = Object.keys(names).sort(function (a, b) { return a.localeCompare(b, "zh"); });
    sel.innerHTML = '<option value="">全部省份</option>' + list.map(function (p) {
      return '<option value="' + esc(p) + '">' + esc(p) + "</option>";
    }).join("");
    sel.value = selectedProv;
  }

  function buildCityList() {
    var list = document.getElementById("city-list");
    var q = query.trim().toLowerCase();
    var arr = allCities.filter(function (c) {
      if (selectedProv && c.province !== selectedProv) return false;
      if (q && (c.city + c.province).toLowerCase().indexOf(q) < 0) return false;
      return visibleCount(c) > 0;
    });
    arr.sort(function (a, b) { return visibleCount(b) - visibleCount(a); });
    list.innerHTML = arr.map(function (c) {
      var n = visibleCount(c);
      return '<button class="city-item" data-city="' + esc(c.city) + '" type="button">' +
        '<span class="ci-top"><span class="ci-name">' + esc(c.city) + '</span><span class="ci-count">' + fmt(n) + "</span></span>" +
        '<span class="ci-sub"><span>' + esc(c.province) + "</span></span></button>";
    }).join("");
    Array.prototype.forEach.call(list.querySelectorAll(".city-item"), function (btn) {
      btn.addEventListener("click", function () {
        var c = cityIndex[btn.dataset.city];
        if (!c) return;
        map.flyTo({ center: [c.lng, c.lat], zoom: Math.max(map.getZoom(), 8), essential: true });
        showPopup(c, [c.lng, c.lat]); pinned = true;
      });
    });
    document.getElementById("list-count").textContent = "显示 " + arr.length + " / " + allCities.length + " 城";
  }

  function updateStats() {
    var totalFresh = 0, totalNb = 0, cities = 0;
    for (var i = 0; i < allCities.length; i++) {
      totalFresh += allCities[i].fresh;
      totalNb += allCities[i].nb;
      if (visibleCount(allCities[i]) > 0) cities++;
    }
    document.getElementById("stat-stores").textContent = fmt(totalFresh + totalNb);
    document.getElementById("stat-fresh").textContent = fmt(totalFresh);
    document.getElementById("stat-nb").textContent = fmt(totalNb);
    document.getElementById("stat-cities").textContent = fmt(cities);
  }

  function syncGeoJSON() {
    if (!sourceReady) return;
    var src = map.getSource("cities");
    if (!src) return;
    var fc = { type: "FeatureCollection", features: [] };
    for (var i = 0; i < allCities.length; i++) {
      var c = allCities[i];
      for (var k = 0; k < FORMAT_ORDER.length; k++) {
        var f = FORMAT_ORDER[k];
        var count = formatOn[f] ? c[f] : 0;
        if (!(count > 0)) continue;
        fc.features.push({
          type: "Feature", id: c.id * 2 - (f === "fresh" ? 1 : 0),
          properties: {
            cityId: c.city, name: c.city, province: c.province,
            fmt: f, count: count,
            fresh: c.fresh, nb: c.nb, total: c.fresh + c.nb
          },
          geometry: { type: "Point", coordinates: [c.lng, c.lat] }
        });
      }
    }
    src.setData(fc);
  }

  function syncProvinces() {
    fetch("/maps/_shared/china-provinces.json").then(function (r) { return r.json(); }).then(function (geo) {
      for (var i = 0; i < geo.features.length; i++) {
        var ad = geo.features[i].properties.adcode;
        var v = provCount[ad] || { fresh: 0, nb: 0 };
        geo.features[i].properties.hemaCount = (formatOn.fresh ? v.fresh : 0) + (formatOn.nb ? v.nb : 0);
      }
      var src = map.getSource("provinces");
      if (src) src.setData(geo);
    }).catch(function (e) { console.error("provinces 加载失败", e); });
  }

  function applyFilter() {
    syncGeoJSON();
    syncProvinces();
    buildCityList();
    updateLabels();
    if (popup && popupId) {
      var c = cityIndex[popupId];
      if (!c || visibleCount(c) === 0 || (selectedProv && c.province !== selectedProv)) removePopup();
    }
  }

  function addCityLayers() {
    FORMAT_ORDER.forEach(function (f) {
      map.addLayer({
        id: "hema-halo-" + f, type: "circle", source: "cities",
        filter: ["==", ["get", "fmt"], f],
        paint: {
          "circle-radius": byCount(5, 7, 10, 14, 19),
          "circle-color": countColor(f),
          "circle-translate": offsetFor(f),
          "circle-opacity": 0.2, "circle-blur": 0.6
        }
      });
      map.addLayer({
        id: "hema-" + f, type: "circle", source: "cities",
        filter: ["==", ["get", "fmt"], f],
        paint: {
          "circle-radius": radiusExpr(),
          "circle-color": countColor(f),
          "circle-translate": offsetFor(f),
          "circle-stroke-width": ["case", ["boolean", ["feature-state", "hover"], false], 2.5, 1.2],
          "circle-stroke-color": "#071618",
          "circle-opacity": ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.9],
          "circle-stroke-opacity": 1
        }
      });
    });
    sourceReady = true;
    applyFilter();
  }

  // ---------- 面板交互 ----------
  function bindUI() {
    function togglePanel(open) {
      document.getElementById("side-panel").classList.toggle("collapsed", !open);
      var b = document.getElementById("panel-open");
      if (b) b.setAttribute("aria-expanded", open ? "true" : "false");
    }
    var pc = document.getElementById("panel-close");
    var po = document.getElementById("panel-open");
    if (pc) pc.addEventListener("click", function () { togglePanel(false); });
    if (po) po.addEventListener("click", function () { togglePanel(true); });

    var optsBtn = document.getElementById("map-opts-btn");
    var opts = document.getElementById("map-opts");
    if (optsBtn && opts) {
      optsBtn.addEventListener("click", function () {
        var open = opts.classList.toggle("open");
        optsBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('input[name="basemap"]'), function (input) {
      input.addEventListener("change", function () {
        var v = input.value;
        if (v === "img") {
          map.setLayoutProperty("amap-vec", "visibility", "none");
          map.setLayoutProperty("amap-img", "visibility", "visible");
        } else if (v === "vec") {
          map.setLayoutProperty("amap-vec", "visibility", "visible");
          map.setLayoutProperty("amap-img", "visibility", "none");
        } else {
          map.setLayoutProperty("amap-vec", "visibility", "none");
          map.setLayoutProperty("amap-img", "visibility", "none");
        }
      });
    });

    var tp = document.getElementById("toggleProv");
    if (tp) tp.addEventListener("click", function () {
      var on = tp.getAttribute("aria-pressed") !== "true";
      tp.setAttribute("aria-pressed", on ? "true" : "false");
      ["province-fill", "province-line"].forEach(function (id) {
        map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
      });
    });
    var tl = document.getElementById("toggleLabel");
    if (tl) tl.addEventListener("click", function () {
      labelOn = tl.getAttribute("aria-pressed") !== "true";
      tl.setAttribute("aria-pressed", labelOn ? "true" : "false");
      updateLabels();
    });

    var sp = document.getElementById("prov-select");
    if (sp) sp.addEventListener("change", function () { selectedProv = sp.value; applyFilter(); });

    var search = document.getElementById("search");
    var results = document.getElementById("searchResult");
    if (search && results) {
      search.addEventListener("input", function () {
        query = search.value.trim();
        buildCityList();
        var q = query.toLowerCase();
        var arr = q ? allCities.filter(function (c) { return (c.city + c.province).toLowerCase().indexOf(q) >= 0; }).slice(0, 8) : [];
        results.innerHTML = arr.map(function (c) {
          return '<li data-city="' + esc(c.city) + '"><span>' + esc(c.city) + '</span><span class="tag expansion">' + esc(c.province) + "</span></li>";
        }).join("");
        results.classList.toggle("has-hits", arr.length > 0);
      });
      results.addEventListener("click", function (e) {
        var li = e.target.closest("li");
        if (!li) return;
        var c = cityIndex[li.dataset.city];
        if (!c) return;
        map.flyTo({ center: [c.lng, c.lat], zoom: Math.max(map.getZoom(), 8), essential: true });
        showPopup(c, [c.lng, c.lat]); pinned = true;
        results.innerHTML = "";
        results.classList.remove("has-hits");
        search.value = c.city;
        query = c.city;
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll(".view-btn"), function (btn) {
      btn.addEventListener("click", function () {
        Array.prototype.forEach.call(document.querySelectorAll(".view-btn"), function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        if (btn.dataset.view === "cn") map.flyTo({ center: [112, 33], zoom: 3.7, essential: true });
        else map.flyTo({ center: [119.7, 31.3], zoom: 6.3, essential: true });
      });
    });
  }

  map.on("load", function () {
    bindCityEvents();
    addCityLayers();
    syncProvinces();
  });

  fetch("data/cities.json").then(function (r) { return r.json(); }).then(function (d) {
    allCities = d.cities;
    cityIndex = {};
    allCities.forEach(function (c, i) { c.id = i + 1; cityIndex[c.city] = c; });
    provCount = {};
    Object.keys(d.provinceCount || {}).forEach(function (ad) {
      provCount[ad] = d.provinceCount[ad];
    });
    updateStats();
    buildFormatFilter();
    buildProvSelect();
    buildCityList();
    syncGeoJSON();
    updateLabels();
  }).catch(function (e) { console.error("cities.json 加载失败", e); });

  bindUI();
  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
