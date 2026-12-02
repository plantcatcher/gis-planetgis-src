/* 全球发达经济体版图 · 互动逻辑
   数据：世界银行 WDI（FY2027 收入分组 / GNI / 人口 / GDP）
        IMF WEO 2026-10（43 个发达经济体）
        联合国 LDC 名单 2026-11-30（43 国）
   构建：_g/build_world_developed.py；国界 Natural Earth 110m。
   口径：中国香港、中国澳门、中国台湾并入中国；波多黎各并入美国；图上 39 个发达经济体。 */
(function () {
  "use strict";

  var isMobile = window.innerWidth <= 760;
  var INIT_ZOOM = isMobile ? 0.45 : 1.22;
  var MIN_ZOOM = isMobile ? 0.2 : 1.05;
  var ESRI_IMG = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
  var C_DEV = "#e0b24a", C_DEV_SOFT = "#f0d79a", C_AID = "#2f706a", C_LDC = "#b25c6e";
  /* 规模节点：GDP ≥ 2000 亿美元的主权国家，加上 110m 国界缺失、用首都点补位的微型国家 */
  var NODE_FILTER = ["any", [">=", ["coalesce", ["get", "gdp"], 0], 2e11],
    ["==", ["coalesce", ["get", "pt"], 0], 1]];

  var MODES = [
    { key: "imf", label: "IMF 二分", icon: "◆", c: C_DEV },
    { key: "wb", label: "世行四档", icon: "▤", c: "#5ba8a0" },
    { key: "ldc", label: "最不发达", icon: "▲", c: C_LDC },
    { key: "gap", label: "分歧国家", icon: "◇", c: "#f0b429" }
  ];

  var WB_ORDER = [["HIC", "高收入", "#e0b24a"], ["UMC", "中等偏上收入", "#56a887"],
                  ["LMC", "中等偏下收入", "#2b6f7d"], ["LIC", "低收入", "#1d3446"]];
  var WB_ZH = { HIC: "高收入", UMC: "中等偏上收入", LMC: "中等偏下收入", LIC: "低收入" };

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
        paint: { "raster-opacity": 0.8, "raster-brightness-max": 0.55, "raster-saturation": -0.55 } },
      { id: "country-fill", type: "fill", source: "countries",
        paint: {
          "fill-color": fillExpr(0),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 1.4, 0.66, 4.5, 0.44, 7.0, 0]
        } },
      { id: "country-line", type: "line", source: "countries",
        paint: { "line-color": "#7f95ad", "line-width": 0.6, "line-opacity": 0.45 } },
      { id: "country-dev-line", type: "line", source: "countries",
        filter: ["==", ["get", "imf"], 1],
        paint: { "line-color": C_DEV, "line-width": 1.2, "line-opacity": 0.75 } }
    ]
  };

  function fillExpr(mode) {
    var m = MODES[mode].key;
    if (m === "imf") return ["match", ["get", "imf"], 1, C_DEV, C_AID];
    if (m === "wb") return ["match", ["get", "wb"], "HIC", "#e0b24a", "UMC", "#56a887",
      "LMC", "#2b6f7d", "LIC", "#1d3446", "#141d29"];
    if (m === "ldc") return ["match", ["get", "ldc"], 1, C_LDC, "#1f3a45"];
    return ["match", ["get", "gap"], 1, "#f0b429", "#141d29"];
  }

  var map = new maplibregl.Map({
    container: "map", style: mapStyle,
    center: isMobile ? [25, 20] : [22, 18],
    zoom: INIT_ZOOM, minZoom: MIN_ZOOM, maxZoom: 12,
    /* 允许横向无限拖动：false 会把 center 经度锁在 ±34°，拖不到另一半地球 */
    renderWorldCopies: true, attributionControl: false
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-right");
  map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "bottom-right");
  map.addControl(new maplibregl.ScaleControl({ maxWidth: 120, unit: "metric" }), "bottom-right");
  /* 左侧目录占 316px：把地图中心推到剩余区域，避免陆地被面板压住 */
  map.setPadding({ top: isMobile ? 0 : 78, left: isMobile ? 0 : 316, right: 0, bottom: isMobile ? 92 : 92 });
  window.__map = map;

  var labelsEl = document.createElement("div");
  labelsEl.id = "labels";
  map.getContainer().appendChild(labelsEl);

  // ---------- 状态 ----------
  var countries = [], byKey = {}, meta = { counts: {}, shares: {} };
  var modeIdx = 0, contFilter = "all", searchKw = "";
  var labelOn = true, nodeOn = true, rafPending = false, popup = null, popupId = null, pinned = false;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function pct(v, d) { return (v * 100).toFixed(d === undefined ? 1 : d) + "%"; }
  function money(n) {
    if (!n) return "—";
    if (n >= 1e12) return (n / 1e12).toFixed(2) + " 万亿";
    if (n >= 1e8) return (n / 1e8).toFixed(1) + " 亿";
    return fmt(Math.round(n / 1e4)) + " 万";
  }
  function fmtPop(n) {
    if (!n) return "—";
    if (n >= 1e8) return (n / 1e8).toFixed(2) + " 亿";
    if (n >= 1e4) return fmt(Math.round(n / 1e4)) + " 万";
    return fmt(n);
  }
  function row(k, v, cls) {
    if (v === "" || v == null) return "";
    return '<tr><td class="k">' + k + '</td><td' + (cls ? ' class="' + cls + '"' : "") + ">" + v + "</td></tr>";
  }
  function modeKey() { return MODES[modeIdx].key; }

  // ---------- 详情卡 ----------
  function tagsOf(t) {
    var out = [];
    if (t.imf) out.push('<span class="cls-tag dev">IMF 发达经济体</span>');
    else out.push('<span class="cls-tag aid">IMF 新兴与发展中</span>');
    if (t.wb) out.push('<span class="cls-tag aid">世行 ' + WB_ZH[t.wb] + "</span>");
    if (t.ldc) out.push('<span class="cls-tag ldc">联合国最不发达国家</span>');
    if (t.gap) out.push('<span class="cls-tag gap">高收入但非发达</span>');
    return '<div class="cls-row">' + out.join("") + "</div>";
  }

  function countryPopupHTML(t) {
    var sh = meta.shares || {};
    var yr = t.gniYear && t.gniYear !== "2025" ? ' · ' + t.gniYear + " 年值" : " · 2025";
    var rows = "";
    rows += row("人均 GNI", t.gni ? '<span class="vnum">' + fmt(t.gni) + "</span> 美元" + yr : "—");
    if (t.wb) rows += row("世行分组", WB_ZH[t.wb] + "（门槛 " +
      (t.wb === "HIC" ? "&gt; 14,375" : t.wb === "UMC" ? "4,636–14,375" : t.wb === "LMC" ? "1,176–4,635" : "≤ 1,175") + " 美元）");
    rows += row("IMF 口径", t.imf ? "发达经济体" : "新兴市场与发展中经济体");
    rows += row("联合国", t.ldc ? "最不发达国家（43 国之一）" : "不在最不发达名单");
    rows += row("人口", fmtPop(t.pop) + (t.pop && sh.popTotal ? " · 全球 " + pct(t.pop / sh.popTotal) : ""));
    rows += row("GDP", money(t.gdp) + "美元" + (t.gdp && sh.gdpTotal ? " · 全球 " + pct(t.gdp / sh.gdpTotal) : ""));
    rows += row("大洲", esc(t.cont || "—"));
    var note = "";
    if (t.note) note += '<div class="note cn">' + esc(t.note) + "</div>";
    if (t.gap) note += '<div class="note dev">世界银行只看人均 GNI，人均收入过了高收入线，国家就算高收入。' +
      "IMF 的发达经济体名单还看产业结构、出口多元化、融入全球金融体系的深度。" +
      "石油、矿产、旅游、离岸金融撑起来的高人均收入，通常不足以被列为发达。</div>";
    if (t.ldc) note += '<div class="note ldc">最不发达国家名单由联合国发展政策委员会每三年审议一次，' +
      "判定看人均收入、人力资产、经济与环境脆弱性三项。毕业即失去免关税免配额的市场准入待遇。" +
      "老挝 2026 年 11 月 24 日毕业，名单从 44 国降到 43 国。</div>";
    if (t.imf && !t.gap && !t.note) note += '<div class="note">IMF 发达经济体按经济体统计，2026 年 10 月共 43 个。' +
      "本图把中国香港、中国澳门、中国台湾并入中国，把波多黎各并入美国，主权国家口径下为 39 个。</div>";
    return '<div class="pop" style="--c:' + (t.imf ? C_DEV : t.ldc ? C_LDC : "#38bdf8") + '">' +
      "<h3>" + esc(t.name) + " <span style='font-size:11px;font-weight:400;color:var(--text-muted)'>" +
      esc(t.nameEn) + "</span></h3>" + tagsOf(t) + '<table class="kv">' + rows + "</table>" + note + "</div>";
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
      className: "wc-popup", maxWidth: "330px" })
      .setLngLat(ll).setHTML(html || countryPopupHTML(t)).addTo(map);
    popup.on("close", function () { popup = null; popupId = null; pinned = false; });
    popupId = t.k;
  }
  function removePopup() { if (popup) popup.remove(); popup = null; popupId = null; pinned = false; }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") removePopup(); });

  // ---------- 国家交互 ----------
  function bindCountryEvents() {
    var hovered = null;
    function hit(e) {
      var fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill", "node-ring", "node-core"] });
      for (var i = 0; i < fs.length; i++) {
        var k = fs[i].properties.iso3 || fs[i].properties.k;
        if (k && byKey[k]) return byKey[k];
      }
      return null;
    }
    map.on("mousemove", function (e) {
      var t = hit(e);
      map.getCanvas().style.cursor = t ? "pointer" : "";
      if (isMobile) return;
      if (t && !pinned) showPopup(t, e.lngLat.toArray());
      else if (!t && !pinned) removePopup();
      hovered = t ? t.k : null;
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
      if (t.pt && z < 3.2) continue;
      var need = (t.gdp || 0) > 1.5e12 ? 1.1 : (t.gdp || 0) > 4e11 ? 2.2 :
        (t.gdp || 0) > 1e11 ? 3.0 : 3.9;
      if (isMobile) need -= 1.4;
      if (z < need) continue;
      for (var k = -1; k <= 1; k++) {
        var p = map.project([t.lng + k * 360, t.lat]);
        if (p.x < leftEdge || p.x > w - 56 || p.y < 78 || p.y > h - 52) continue;
        cands.push({ t: t, x: p.x, y: p.y, v: t.gdp || 0 });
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
      var cls = it.t.imf ? " has-dev" : it.t.ldc ? " has-ldc" : "";
      html += '<div class="city-lbl' + cls + '" data-code="' + esc(it.t.k) +
        '" style="left:' + lx + "px;top:" + it.y + 'px">' + esc(it.t.name) + "</div>";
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

  // ---------- 分组与列表 ----------
  function groupKey(t) {
    var m = modeKey();
    if (m === "imf") return t.imf ? "dev" : "aid";
    if (m === "wb") return t.wb || "na";
    if (m === "ldc") return t.ldc ? "ldc" : "other";
    return t.gap ? "gap" : "other";
  }
  function groupsForMode() {
    var m = modeKey();
    if (m === "imf") return [{ k: "dev", label: "发达经济体", hint: "IMF 口径" },
      { k: "aid", label: "新兴市场与发展中经济体", hint: "IMF 口径" }];
    if (m === "wb") return WB_ORDER.map(function (w) { return { k: w[0], label: w[1], hint: "世行" }; });
    if (m === "ldc") return [{ k: "ldc", label: "最不发达国家", hint: "联合国 LDC" },
      { k: "other", label: "其他国家", hint: "不在名单" }];
    return [{ k: "gap", label: "高收入但未被列为发达", hint: "分歧国" }];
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
    var gs = groupsForMode();
    var html = "", total = 0;
    gs.forEach(function (g) {
      var items = countries.filter(function (t) { return matches(t) && groupKey(t) === g.k; });
      if (!items.length) return;
      /* 数据年份过旧（世行最新值早于 2020 年）的排到组末，避免 2009 年汇率值抢占榜首 */
      var sv = function (t) { return (t.gniYear && t.gniYear !== "2025") ? -1 : (t.gni || 0); };
      items.sort(function (a, b) { return sv(b) - sv(a); });
      total += items.length;
      html += '<div class="grp-head"><b>' + g.label + "</b><span>" + g.hint +
        '</span><span class="gh-n">' + items.length + " 国</span></div>";
      items.forEach(function (t, i) {
        var m0 = modeKey(), tags = "";
        if (m0 === "imf" && t.imf) tags += '<span class="ci-tag dev">发达</span>';
        if (m0 === "wb" && t.wb) tags += '<span class="ci-tag">' + WB_ZH[t.wb] + "</span>";
        if (m0 === "gap" && t.gap) tags += '<span class="ci-tag gap">非发达</span>';
        if (m0 === "ldc" && t.ldc) tags += '<span class="ci-tag ldc">LDC</span>';
        if (m0 !== "imf" && t.imf) tags += '<span class="ci-tag dev">发达</span>';
        if (t.gniYear && t.gniYear !== "2025") tags += '<span class="ci-tag stale">' + t.gniYear + "</span>";
        var cls = "city-item" + (t.imf ? " is-dev" : t.ldc ? " is-ldc" : t.gap ? " is-gap" : "");
        html += '<button class="' + cls + '" data-code="' + esc(t.k) + '">' +
          '<div class="ci-top"><span class="ci-rank">' + (i + 1) + "</span>" +
          '<span class="ci-name">' + esc(t.name) + "</span>" +
          '<span class="ci-val">' + (t.gni ? fmt(t.gni) : "—") + "</span></div>" +
          '<div class="ci-meta"><span>' + esc(t.cont || "—") + "</span>" + tags + "</div></button>";
      });
    });
    list.innerHTML = html || '<div class="list-empty">没有匹配的国家</div>';
    var btns = list.querySelectorAll(".city-item");
    for (var i2 = 0; i2 < btns.length; i2++) {
      btns[i2].addEventListener("click", function () { focusCountry(this.dataset.code, this); });
    }
    document.getElementById("list-count").textContent =
      "共 " + total + " 国 · 人均 GNI 单位：美元" + (total !== countries.length ? "（已筛选）" : "");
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
    var z = t.pt ? 5.2 : (t.gdp || 0) > 2e12 ? 2.2 : (t.gdp || 0) > 5e11 ? 3.2 : 4.2;
    map.flyTo({ center: [t.lng, t.lat], zoom: z, speed: 1.2, curve: 1.4 });
    map.once("moveend", function () { showPopup(t, [t.lng, t.lat]); pinned = true; });
  }

  // ---------- 统计与图例 ----------
  function sumBy(list, f) { return list.reduce(function (s, t) { return s + (t[f] || 0); }, 0); }

  function updateStats() {
    document.getElementById("stat-all").textContent = countries.length;
    document.getElementById("stat-dev").textContent = countries.filter(function (t) { return t.imf; }).length;
    document.getElementById("stat-ldc").textContent = countries.filter(function (t) { return t.ldc; }).length;
    document.getElementById("stat-hic").textContent = countries.filter(function (t) { return t.wb === "HIC"; }).length;
  }

  function buildLegend() {
    var el = document.getElementById("era-filter");
    var m = modeKey(), html = "";
    if (m === "imf") {
      html = '<span class="lg-item"><i style="background:' + C_DEV + '"></i>发达经济体</span>' +
        '<span class="lg-item"><i style="background:' + C_AID + '"></i>新兴与发展中</span>' +
        '<span class="lg-item"><i style="background:#141d29;border:1px solid #3a4a5e"></i>无数据</span>';
    } else if (m === "wb") {
      html = WB_ORDER.map(function (w) {
        return '<span class="lg-item"><i style="background:' + w[2] + '"></i>' + w[1] + "</span>";
      }).join("");
    } else if (m === "ldc") {
      html = '<span class="lg-item"><i style="background:' + C_LDC + '"></i>最不发达国家（43）</span>' +
        '<span class="lg-item"><i style="background:#1f3a45"></i>其他</span>';
    } else {
      html = '<span class="lg-item"><i style="background:#f0b429"></i>高收入但非发达（24）</span>' +
        '<span class="lg-item"><i style="background:#141d29;border:1px solid #3a4a5e"></i>其余</span>';
    }
    el.innerHTML = html;
  }

  function updateBanner() {
    var m = modeKey(), sh = meta.shares || {};
    var dev = countries.filter(function (t) { return t.imf; });
    var ldc = countries.filter(function (t) { return t.ldc; });
    var gap = countries.filter(function (t) { return t.gap; });
    var hic = countries.filter(function (t) { return t.wb === "HIC"; });
    var head = "", detail = "", tail = "", icon = MODES[modeIdx].icon;
    if (m === "imf") {
      head = dev.length + " 个发达经济体";
      detail = "占全球 GDP " + pct(sumBy(dev, "gdp") / sh.gdpTotal) + " · 人口 " + pct(sumBy(dev, "pop") / sh.popTotal);
      tail = countries.length + " 个经济体";
    } else if (m === "wb") {
      head = hic.length + " 个高收入经济体";
      detail = "占全球 GDP " + pct(sumBy(hic, "gdp") / sh.gdpTotal) + " · 人口 " + pct(sumBy(hic, "pop") / sh.popTotal);
      tail = "四档收入";
    } else if (m === "ldc") {
      head = ldc.length + " 个最不发达国家";
      detail = "人口 " + fmtPop(sumBy(ldc, "pop")) + " · GDP 仅占全球 " + pct(sumBy(ldc, "gdp") / sh.gdpTotal);
      tail = "联合国名单";
    } else {
      head = gap.length + " 国高收入但非发达";
      detail = "人均 GNI 全部高于 14,375 美元";
      tail = "高收入 " + hic.length + " 国";
    }
    document.getElementById("cb-icon").textContent = icon;
    document.getElementById("cb-mode").textContent = MODES[modeIdx].label;
    document.getElementById("cb-champion").textContent = head;
    document.getElementById("cb-detail").textContent = detail;
    document.getElementById("cb-apps").textContent = tail;
    document.getElementById("tl-year").textContent = MODES[modeIdx].label + " · " + head;
    var cum = document.getElementById("tl-cum");
    if (cum) cum.innerHTML = detail;
  }

  function applyMode() {
    if (map.getLayer("country-fill")) {
      map.setPaintProperty("country-fill", "fill-color", fillExpr(modeIdx));
    }
    if (map.getLayer("country-dev-line")) {
      map.setLayoutProperty("country-dev-line", "visibility",
        (modeKey() === "imf" && countryFillOn) ? "visible" : "none");
    }
    var nodeColor = modeKey() === "imf" ? ["match", ["get", "imf"], 1, C_DEV, "#6fbfb4"]
      : modeKey() === "wb" ? ["match", ["get", "wb"], "HIC", "#e0b24a", "UMC", "#5aa892",
        "LMC", "#4f9aa8", "LIC", "#6b8fb0", "#6b8fb0"]
      : modeKey() === "ldc" ? ["match", ["get", "ldc"], 1, "#e08a9c", "#7fb8c9"]
      : ["match", ["get", "gap"], 1, "#f0b429", "#4a5a6e"];
    ["node-ring", "node-core"].forEach(function (id) {
      if (map.getLayer(id)) map.setPaintProperty(id, id === "node-ring" ? "circle-stroke-color" : "circle-color", nodeColor);
    });
    requestLabelUpdate();
  }

  function setMode(idx) {
    modeIdx = Math.max(0, Math.min(MODES.length - 1, idx));
    var btns = document.querySelectorAll("#mode-seg .mode-btn");
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle("active", i === modeIdx);
    buildLegend(); buildList(); updateBanner(); applyMode();
    document.getElementById("tl-slider").value = modeIdx;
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
      return '<li data-code="' + esc(t.k) + '"><span>' + esc(t.name) + "</span>" +
        '<span class="tag">' + (t.imf ? "发达" : t.ldc ? "LDC" : t.gap ? "高收入非发达" : "发展中") + "</span></li>";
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
    setVis("esri-img", m === "img");
    var opts = document.querySelectorAll(".bm-opt");
    for (var i = 0; i < opts.length; i++) { var r = opts[i].querySelector("input"); if (r) opts[i].classList.toggle("active", r.checked); }
  }
  var bmRadios = document.querySelectorAll('input[name="basemap"]');
  for (var bi = 0; bi < bmRadios.length; bi++) bmRadios[bi].addEventListener("change", function () { setBasemap(this.value); });
  var bmChecked = document.querySelector('input[name="basemap"]:checked');
  setBasemap(bmChecked ? bmChecked.value : "none");

  var countryFillOn = true, nodeLayerOn = true;
  function bindToggle(id, fn) {
    var btn = document.getElementById(id); if (!btn) return;
    btn.addEventListener("click", function () {
      var on = this.getAttribute("aria-pressed") !== "true";
      this.setAttribute("aria-pressed", String(on)); fn(on);
    });
  }
  bindToggle("toggleProv", function (on) {
    countryFillOn = on;
    setVis("country-fill", on); setVis("country-line", on);
    if (map.getLayer("country-dev-line")) {
      map.setLayoutProperty("country-dev-line", "visibility", (on && modeKey() === "imf") ? "visible" : "none");
    }
  });
  bindToggle("toggleNode", function (on) {
    nodeLayerOn = on;
    setVis("node-halo", on); setVis("node-ring", on); setVis("node-core", on);
  });
  bindToggle("toggleLabel", function (on) { labelOn = on; requestLabelUpdate(); });

  // 目录开合
  var sidePanel = document.getElementById("side-panel");
  var drawerHandle = document.getElementById("drawer-handle");
  if (isMobile) { sidePanel.classList.add("collapsed"); drawerHandle.setAttribute("aria-expanded", "false"); }
  drawerHandle.addEventListener("click", function () { var c = sidePanel.classList.toggle("collapsed"); this.setAttribute("aria-expanded", String(!c)); });
  document.getElementById("panel-close").addEventListener("click", function () { sidePanel.classList.add("collapsed"); document.getElementById("panel-open").setAttribute("aria-expanded", "false"); });
  document.getElementById("panel-open").addEventListener("click", function () { sidePanel.classList.remove("collapsed"); this.setAttribute("aria-expanded", "true"); });

  // 口径切换
  document.getElementById("mode-seg").addEventListener("click", function (e) {
    var btn = e.target.closest(".mode-btn"); if (!btn) return;
    setMode(Number(btn.dataset.mode));
  });
  var tlSlider = document.getElementById("tl-slider");
  tlSlider.addEventListener("input", function () { setMode(Number(this.value)); });
  document.getElementById("tl-play").addEventListener("click", function () { setMode((modeIdx + 1) % MODES.length); });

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
      id: "node-halo", type: "circle", source: "nodes", filter: NODE_FILTER,
      paint: {
        "circle-radius": ["*", ["+", 2, ["*", 3.6, ["sqrt", ["/", ["coalesce", ["get", "gdp"], 0], 1e12]]]], 1.35],
        "circle-color": "#f0d79a", "circle-opacity": 0.1, "circle-blur": 1
      }
    });
    map.addLayer({
      id: "node-ring", type: "circle", source: "nodes", filter: NODE_FILTER,
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"],
          1.4, ["+", 1.6, ["*", 1.9, ["sqrt", ["/", ["coalesce", ["get", "gdp"], 0], 1e12]]]],
          4, ["+", 2.6, ["*", 3.4, ["sqrt", ["/", ["coalesce", ["get", "gdp"], 0], 1e12]]]],
          8, ["+", 3.6, ["*", 5.2, ["sqrt", ["/", ["coalesce", ["get", "gdp"], 0], 1e12]]]]],
        "circle-color": "rgba(0,0,0,0)",
        "circle-stroke-width": 1.5, "circle-stroke-color": "#e0b24a", "circle-stroke-opacity": 0.85
      }
    });
    map.addLayer({
      id: "node-core", type: "circle", source: "nodes", filter: NODE_FILTER,
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 1.4, 1.3, 4, 2.0, 8, 3.0],
        "circle-color": "#e0b24a", "circle-opacity": 0.95,
        "circle-stroke-color": "rgba(6,12,22,0.85)", "circle-stroke-width": 0.6
      }
    });
    map.on("mouseleave", "node-ring", function () { map.getCanvas().style.cursor = ""; });
    bindCountryEvents();
    applyMode();
    requestLabelUpdate();
  });

  fetch("data/countries.json").then(function (r) { return r.json(); }).then(function (d) {
    meta = d.meta || {}; countries = d.countries || [];
    byKey = {};
    countries.forEach(function (t) { byKey[t.k] = t; });
    updateStats(); buildContSelect(); setMode(0);
    // 直达：?c=US
    var c = (new URLSearchParams(location.search)).get("c");
    if (c && byKey[c.toUpperCase()]) setTimeout(function () { focusCountry(c.toUpperCase(), null); }, 700);
  }).catch(function (e) { console.error("countries.json 加载失败", e); });

  map.on("move", requestLabelUpdate);
  map.on("zoom", requestLabelUpdate);
})();
