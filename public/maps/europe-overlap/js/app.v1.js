/* 欧洲四重身份叠加图 · 互动逻辑
   欧盟管规则、欧元区管钱、申根管人、北约管枪。四个图层开关叠加，按命中数实时重算填色。
   数据口径：2026-12-25，欧盟 27 / 欧元区 21 / 申根 29 / 北约 32。
   合规：国界沿用本站统一底图（台湾并入中国）；微型成员补示意圆面；双语自带。 */
(function () {
  "use strict";

  const QS = new URLSearchParams(location.search);
  const LANG = QS.get("lang") === "en" ? "en" : "zh";
  document.documentElement.lang = LANG === "en" ? "en" : "zh-CN";
  const tr = (zh, en) => (LANG === "en" ? en : zh);
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isMobile = window.innerWidth <= 860;
  const REDUCED = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const langPath = (p) => (LANG === "en" ? "/en" + p : p);

  const els = {
    sideContent: document.getElementById("side-content"),
    panelOpen: document.getElementById("panel-open"),
    drawerHandle: document.getElementById("drawer-handle"),
    detailCard: document.getElementById("detail-card"),
    optsBtn: document.getElementById("opts-btn"),
    optsPanel: document.getElementById("opts-panel"),
    resetBtn: document.getElementById("reset-view-btn"),
    dataNote: document.getElementById("data-note"),
    hoverTip: document.getElementById("hover-tip"),
    labels: document.getElementById("labels"),
  };

  const ICON_LIST =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg>';
  const ICON_SEARCH =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.2 4.2"/></svg>';

  const WORLD_CENTER = isMobile ? [14, 50] : [14, 50];
  const WORLD_ZOOM = isMobile ? 3.15 : 3.9;

  const KEYS = [
    { id: "eu", zh: "欧盟", en: "EU", subZh: "共同规则与单一市场", subEn: "Rules & single market", color: "#3d9bb0" },
    { id: "euro", zh: "欧元区", en: "Euro area", subZh: "共同货币", subEn: "Single currency", color: "#e8b45c" },
    { id: "schengen", zh: "申根区", en: "Schengen", subZh: "免内部边检", subEn: "Open internal borders", color: "#63c7d4" },
    { id: "nato", zh: "北约", en: "NATO", subZh: "集体防御", subEn: "Collective defence", color: "#9b8bd4" },
  ];
  const TIERS = [
    { n: 0, color: "#142a42", zh: "0 张票", en: "0 tickets" },
    { n: 1, color: "#1e526b", zh: "1 张票", en: "1 ticket" },
    { n: 2, color: "#2e7d97", zh: "2 张票", en: "2 tickets" },
    { n: 3, color: "#4aa8bd", zh: "3 张票", en: "3 tickets" },
    { n: 4, color: "#e8b45c", zh: "4 张票全中", en: "All 4 tickets" },
  ];
  const CONTRAST = ["GB", "CH", "IE", "AT", "SE", "DK", "PL", "CY", "MT", "BG", "US"];

  let DATA = null;
  let geo = null;
  let grat = null;
  let map = null;
  let countries = [];
  let byId = {};
  let ON = { eu: true, euro: true, schengen: true, nato: true };
  let layersOn = { labels: true, graticule: true };
  let searchQ = "";
  let selected = null;
  let sidebarOpen = true;
  let detailOpen = false;
  let hoverCountryId = null;
  let highlightedIds = [];
  let featureIdByA2 = {};
  let rafPending = false;

  const countOn = (m) => KEYS.reduce((n, k) => n + (ON[k.id] && m.years[k.id] ? 1 : 0), 0);
  const countAll = (m) => KEYS.reduce((n, k) => n + (m.years[k.id] ? 1 : 0), 0);
  const nameOf = (m) => tr(m.name, m.nameEn);
  const keyName = (k) => tr(k.zh, k.en);
  const subName = (k) => tr(k.subZh, k.subEn);

  function hitExpr() {
    return ["+", ["case", ["!=", ["get", "eu"], 0], ON.eu ? 1 : 0, 0],
      ["case", ["!=", ["get", "euro"], 0], ON.euro ? 1 : 0, 0],
      ["case", ["!=", ["get", "schengen"], 0], ON.schengen ? 1 : 0, 0],
      ["case", ["!=", ["get", "nato"], 0], ON.nato ? 1 : 0, 0]];
  }
  function fillColorExpr() {
    const pairs = [];
    for (const t of TIERS) pairs.push(t.n, t.color);
    return ["match", hitExpr()].concat(pairs, ["#142a42"]);
  }
  function fillOpacityExpr() {
    return ["case", ["==", hitExpr(), 0], 0.48, 0.62];
  }

  function mapPadding() {
    if (isMobile) return { top: 56, left: 10, right: 10, bottom: detailOpen ? Math.round(window.innerHeight * 0.46) + 60 : 60 };
    return { top: 66, left: sidebarOpen ? 356 : 32, right: detailOpen ? 392 : 32, bottom: 52 };
  }

  function renderSideShell() {
    const meta = DATA.meta || {};
    const activeNames = KEYS.filter((k) => ON[k.id]).map(keyName).join(" + ");
    els.sideContent.innerHTML = `
      <div class="brand-line">European Four Tickets <i>2026</i></div>
      <h1 class="side-title">${tr("欧洲四重身份<em>叠加图</em>", "European <em>Four Tickets</em>")}</h1>
      <p class="side-sub">${tr(
        "欧盟管规则，欧元区管钱，申根管人，北约管枪。很多人把这四张名单当成一回事，点开四个开关叠加看，每个国家拿到的票完全不同。",
        "The EU sets rules, the euro area shares money, Schengen opens borders, and NATO provides defence. Toggle the four layers: no two countries hold the same set of tickets."
      )}</p>
      <div class="layer-switches" id="layer-switches" role="group" aria-label="${tr("机制图层开关", "Mechanism layers")}"></div>
      <div class="hit-bar" id="hit-bar"></div>
      <div class="scale-note" id="scale-note"></div>
      <div class="contrast-title">${tr("最容易混淆的国家", "MOST SURPRISING CASES")}</div>
      <div class="contrast-chips" id="contrast-chips"></div>
      <div class="search-wrap">
        ${ICON_SEARCH}
        <input class="search-input" id="search-input" type="text" autocomplete="off" spellcheck="false"
          placeholder="${tr("搜索国家 / 首都 / 英文名", "Search country / capital / English name")}"
          aria-label="${tr("搜索国家", "Search countries")}" />
        <button class="search-clear" id="search-clear" type="button" aria-label="${tr("清空搜索", "Clear search")}">×</button>
      </div>
      <div id="tab-body"></div>
      <div class="side-foot">
        <p><b>${tr("数据口径", "Basis")}</b>：${tr(
          `截至 ${meta.asOf || "2026-12-25"}：欧盟 27 国、欧元区 21 国（保加利亚 2026-01-01 加入）、申根 29 国（含 4 个非欧盟国）、北约 32 国（含美国与加拿大）。`,
          `As of ${meta.asOf || "2026-12-25"}: EU 27, euro area 21 (Bulgaria joined 1 January 2026), Schengen 29 (including 4 non-EU states), NATO 32 (including the US and Canada).`
        )}</p>
        <p>${tr(
          "国界沿用本站统一底图（台湾并入中国）；马耳他、列支敦士登等微型成员以示意圆面表示。地图填色按当前开启图层命中数实时重算，点击国家看四行状态与加入年份。",
          "Boundaries follow the site's unified base map (Taiwan included in China); micro-states are drawn as schematic discs. Fill colour follows the number of active layers a country belongs to; click any country for its four-line status."
        )}</p>
        <div class="side-links">
          <a href="${langPath("/maps/eu-members")}" target="_top">${tr("欧盟", "EU")}</a>
          <a href="${langPath("/maps/eurozone")}" target="_top">${tr("欧元区", "Euro")}</a>
          <a href="${langPath("/maps/schengen-area")}" target="_top">${tr("申根", "Schengen")}</a>
          <a href="${langPath("/maps/nato-members")}" target="_top">${tr("北约", "NATO")}</a>
          <a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("作品介绍", "About")}</a>
        </div>
      </div>`;
    document.getElementById("layer-switches").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-key]");
      if (!btn) return;
      const k = btn.getAttribute("data-key");
      ON[k] = !ON[k];
      applyFillPaint();
      renderDynamic();
      writeHash();
    });
    document.getElementById("contrast-chips").addEventListener("click", (e) => {
      const b = e.target.closest("[data-country]");
      if (b) openCountry(b.getAttribute("data-country"), { fly: true });
    });
    const input = document.getElementById("search-input");
    input.addEventListener("input", () => {
      searchQ = input.value;
      document.getElementById("search-clear").classList.toggle("show", !!searchQ);
      renderList();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = els.sideContent.querySelector(".member-item");
        if (first) first.click();
      }
      if (e.key === "Escape") {
        input.value = "";
        searchQ = "";
        document.getElementById("search-clear").classList.remove("show");
        renderList();
        input.blur();
      }
    });
    document.getElementById("search-clear").addEventListener("click", () => {
      input.value = "";
      searchQ = "";
      document.getElementById("search-clear").classList.remove("show");
      renderList();
      input.focus();
    });
    document.getElementById("tab-body").addEventListener("click", (e) => {
      const mm = e.target.closest("[data-member]");
      if (mm) openCountry(mm.getAttribute("data-member"), { fly: true, fromList: true });
    });
  }

  function renderDynamic() {
    const sw = document.getElementById("layer-switches");
    if (sw) {
      sw.innerHTML = KEYS.map((k) => {
        const n = k.count;
        return `<button class="layer-sw" type="button" data-key="${k.id}" aria-pressed="${!!ON[k.id]}" style="--c:${k.color}">
          <i class="sw-dot"></i>
          <span class="sw-name">${esc(keyName(k))}<span class="sw-sub">${esc(subName(k))}</span></span>
          <span class="sw-num">${n}</span>
          <span class="sw-track" aria-hidden="true"></span>
        </button>`;
      }).join("");
    }
    const hist = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
    for (const m of countries) hist[countOn(m)]++;
    const bar = document.getElementById("hit-bar");
    if (bar) {
      bar.innerHTML = TIERS.map((t) =>
        `<div class="hit-cell" style="border-color:${t.color}66"><b style="color:${t.color}">${hist[t.n]}</b><span>${tr(t.n + " 张票", t.n + (t.n === 1 ? " ticket" : " tickets"))}</span></div>`
      ).join("");
    }
    const note = document.getElementById("scale-note");
    if (note) {
      note.innerHTML = TIERS.map((t) =>
        `<div class="scale-row"><i style="background:${t.color}"></i><span>${esc(tr(t.zh, t.en))}</span></div>`
      ).join("") + `<div class="scale-row" style="margin-top:6px;color:var(--muted-2)"><span>${tr("当前开启：", "Active: ")}${esc(KEYS.filter((k) => ON[k.id]).map(keyName).join(" + ") || tr("无", "none"))}</span></div>`;
    }
    const chips = document.getElementById("contrast-chips");
    if (chips) {
      chips.innerHTML = CONTRAST.filter((a) => byId[a]).map((a) =>
        `<button class="contrast-chip${selected === a ? " active" : ""}" type="button" data-country="${a}">${esc(nameOf(byId[a]))}</button>`
      ).join("");
    }
    renderList();
    updateDataNote();
    if (detailOpen && selected) {
      renderDetail();
      updateLabels();
    }
  }

  function renderList() {
    const body = document.getElementById("tab-body");
    if (!body) return;
    const q = searchQ.trim().toLowerCase();
    const list = q
      ? countries.filter((m) => [m.id, m.name, m.nameEn, m.capital, m.capitalEn].join(" ").toLowerCase().includes(q))
      : countries;
    let html = `<div class="list-head"><span>${tr("国家名录", "COUNTRY DIRECTORY")}</span><b>${list.length} / ${countries.length}</b></div>`;
    if (!list.length) {
      html += `<div class="empty-tip">${tr(`没有匹配“${esc(searchQ.trim())}”的国家`, `No country matches “${esc(searchQ.trim())}”`)}</div>`;
    } else {
      const groups = { 4: [], 3: [], 2: [], 1: [], 0: [] };
      for (const m of list) groups[countOn(m)].push(m);
      html += [4, 3, 2, 1, 0].filter((n) => groups[n].length).map((n) => {
        const t = TIERS[n];
        return `<div class="member-group">
          <div class="member-group-title" style="--c:${t.color}"><i></i>${esc(tr(t.zh, t.en))} · ${groups[n].length}</div>
          ${groups[n].map((m) => `<button class="member-item${selected === m.id ? " active" : ""}" type="button" data-member="${esc(m.id)}">
            <span class="mi-dot" style="--c:${t.color}"></span>
            <span class="mi-name">${esc(nameOf(m))}<small>${esc(LANG === "en" ? m.name : m.nameEn)}</small></span>
            <span class="mi-host">${countOn(m)}/4</span>
          </button>`).join("")}
        </div>`;
      }).join("");
    }
    body.innerHTML = html;
  }

  function updateDataNote() {
    const active = KEYS.filter((k) => ON[k.id]).map(keyName).join(" + ") || tr("无开启图层", "no active layer");
    els.dataNote.textContent = tr(
      `当前叠加：${active} ｜ 共 ${countries.length} 国参与对照 ｜ 国界按本站统一口径（台湾并入中国）`,
      `Active layers: ${active}  |  ${countries.length} countries compared  |  Site boundary convention (Taiwan in China)`
    );
  }

  function detailHTML(m) {
    const n = countAll(m);
    const popZh = m.population >= 10000 ? (m.population / 10000).toFixed(2) + " 亿人" : m.population + " 万人";
    const popEn = (m.population / 100).toFixed(m.population < 1000 ? 1 : 0) + " million";
    const rows = KEYS.map((k) => {
      const y = m.years[k.id];
      const on = !!y;
      return `<div class="status-row ${on ? "on" : "off"}" style="--c:${k.color}">
        <i class="st-dot"></i>
        <span class="st-name">${esc(keyName(k))}<small style="display:block;font-size:9.5px;opacity:.7">${esc(subName(k))}</small></span>
        <span class="st-year">${on ? y : "—"}</span>
        <span class="st-flag">${on ? tr("是", "IN") : tr("否", "OUT")}</span>
      </div>`;
    }).join("");
    const note = LANG === "en" ? m.noteEn : m.noteZh;
    return `<div class="dc-hero">
        <button class="dc-close" type="button" data-close aria-label="${tr("关闭详情", "Close")}">×</button>
        <div class="dc-ord" aria-hidden="true">${esc(m.id)}</div>
        <div class="dc-eyebrow">${tr("四重身份", "FOUR TICKETS")} · ${n} / 4</div>
        <h2 class="dc-title">${esc(nameOf(m))}</h2>
        <p class="dc-sub">${esc(LANG === "en" ? m.name : m.nameEn)}</p>
        <div class="dc-badges"><span class="badge gold">${tr("命中 " + n + " / 4", n + " of 4")}</span><span class="badge">${esc(LANG === "en" ? m.capitalEn : m.capital)}</span></div>
      </div>
      <div class="dc-body">
        <div class="status-grid">${rows}</div>
        <div class="dc-member-note">${esc(note)}</div>
        <table class="dc-table">
          <tr><td class="k">${tr("人口（最新）", "Population (latest)")}</td><td class="v">${esc(LANG === "en" ? popEn : popZh)}</td></tr>
          <tr><td class="k">${tr("国土面积", "Area")}</td><td class="v">${m.areaKm2.toLocaleString()} km²</td></tr>
          <tr><td class="k">${tr("首都", "Capital")}</td><td class="v">${esc(LANG === "en" ? m.capitalEn : m.capital)}<small>${esc(LANG === "en" ? m.capital : m.capitalEn)}</small></td></tr>
          <tr><td class="k">${tr("官方语言", "Official language")}</td><td class="v">${esc(LANG === "en" ? m.languageEn : m.language)}</td></tr>
        </table>
        <div class="quick-links">
          <a href="${langPath("/maps/eu-members")}" target="_top">${tr("欧盟图", "EU map")}</a>
          <a href="${langPath("/maps/eurozone")}" target="_top">${tr("欧元区图", "Euro map")}</a>
          <a href="${langPath("/maps/schengen-area")}" target="_top">${tr("申根图", "Schengen map")}</a>
          <a href="${langPath("/maps/nato-members")}" target="_top">${tr("北约图", "NATO map")}</a>
        </div>
        <p class="dc-meta">${tr(
          "地图国界复用本站统一口径：台湾并入中国。微型成员以示意圆面表示。年份为该机制正式加入或协定生效年份；人口为世行 WDI 最新估计值。",
          "Map boundaries follow the site convention: Taiwan is included in China. Micro-states are shown as schematic discs. Years mark formal accession or entry into force; population is the latest World Bank WDI estimate."
        )}</p>
      </div>`;
  }

  function renderDetail() {
    if (selected && byId[selected]) els.detailCard.innerHTML = detailHTML(byId[selected]);
  }
  function showDetail() {
    detailOpen = true;
    els.detailCard.classList.add("open");
    els.detailCard.setAttribute("aria-hidden", "false");
    els.detailCard.scrollTop = 0;
    updateLabels();
  }
  function closeDetail() {
    detailOpen = false;
    selected = null;
    els.detailCard.classList.remove("open");
    els.detailCard.setAttribute("aria-hidden", "true");
    clearHighlight();
    renderDynamic();
  }

  function setFeatureStateSafe(id, state) {
    try { map.setFeatureState({ source: "countries", id }, state); } catch (e) { /* noop */ }
  }
  function clearHighlight() {
    for (const id of highlightedIds) setFeatureStateSafe(id, { active: false });
    highlightedIds = [];
  }
  function setHighlight(ids) {
    clearHighlight();
    const seen = {};
    for (const id of ids) {
      if (id == null || seen[id]) continue;
      seen[id] = true;
      setFeatureStateSafe(id, { active: true });
      highlightedIds.push(id);
    }
  }
  function highlightCountry(a2) {
    setHighlight(featureIdByA2[a2] || []);
  }
  function flyToCountry(m) {
    if (!map) return;
    map.flyTo({ center: m.center, zoom: m.zoom || 4.2, padding: mapPadding(), speed: 1.2, curve: 1.3, essential: true });
  }
  function openCountry(a2, opts) {
    opts = opts || {};
    const m = byId[a2];
    if (!m) return;
    selected = a2;
    renderDetail();
    showDetail();
    highlightCountry(a2);
    renderDynamic();
    if (opts.fly !== false) flyToCountry(m);
    writeHash();
    if (isMobile && opts.fromList) setSidebar(false);
  }
  function resetView() {
    closeDetail();
    if (!map) return;
    map.flyTo({ center: WORLD_CENTER, zoom: WORLD_ZOOM,
      padding: isMobile ? { top: 0, left: 0, right: 0, bottom: 0 } : { top: 0, left: sidebarOpen ? 356 : 0, right: 0, bottom: 0 },
      speed: 1.1, curve: 1.25, essential: true });
  }

  function applyFillPaint() {
    if (!map || !map.getLayer("country-fill")) return;
    map.setPaintProperty("country-fill", "fill-color", fillColorExpr());
    map.setPaintProperty("country-fill", "fill-opacity", fillOpacityExpr());
  }
  function setVis(id, on) {
    if (map && map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  }
  function applyLayerVisibility() {
    setVis("graticule", layersOn.graticule);
    if (!layersOn.labels) els.labels.innerHTML = "";
    else updateLabels();
  }

  function renderOptsPanel() {
    const row = (key, label, sub) => `<div class="opt-row">
      <label for="opt-${key}">${label}<small>${sub}</small></label>
      <button class="switch" id="opt-${key}" type="button" role="switch" data-layer="${key}" aria-pressed="${!!layersOn[key]}" aria-label="${label}"></button>
    </div>`;
    els.optsPanel.innerHTML = `<div class="opts-title">${tr("图层与显示", "Layers & display")}<span>${tr("实时生效", "live")}</span></div>
      ${row("labels", tr("地图标注", "Map labels"), tr("放大到 zoom≥3.2 后显示国名", "Show country names at zoom ≥3.2"))}
      ${row("graticule", tr("30° 经纬网", "30° graticule"), tr("低对比度参考网格", "Low-contrast reference grid"))}
      <p class="opts-note">${tr(
        "底图为本站统一的 Natural Earth 110m 国界（台湾并入中国），不调用任何第三方瓦片服务。左侧四个开关可任意叠加：地图颜色只表达「当前开启机制中命中几个」，具体四行状态请点国家查看。",
        "Base map: this site's unified Natural Earth 110m boundaries (Taiwan included in China); no third-party tiles. Toggle any of the four layers on the left: fill colour only shows how many active mechanisms a country belongs to; click a country for the four-line breakdown."
      )}</p>`;
    els.optsPanel.querySelectorAll("[data-layer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-layer");
        layersOn[key] = !layersOn[key];
        btn.setAttribute("aria-pressed", String(layersOn[key]));
        applyLayerVisibility();
        writeHash();
      });
    });
  }
  function toggleOpts(force) {
    const open = typeof force === "boolean" ? force : !els.optsPanel.classList.contains("open");
    els.optsPanel.classList.toggle("open", open);
    els.optsBtn.setAttribute("aria-expanded", String(open));
  }

  function initMap() {
    const style = {
      version: 8,
      sources: {
        countries: { type: "geojson", data: geo },
        graticule: { type: "geojson", data: grat },
      },
      layers: [
        { id: "background", type: "background", paint: { "background-color": "#06111e" } },
        { id: "graticule", type: "line", source: "graticule",
          paint: { "line-color": "#3a6285", "line-width": 0.55, "line-opacity": 0.32 } },
        { id: "country-fill", type: "fill", source: "countries",
          paint: { "fill-color": fillColorExpr(), "fill-opacity": fillOpacityExpr() } },
        { id: "country-line", type: "line", source: "countries",
          paint: { "line-color": "#7ba2c2", "line-width": 0.55, "line-opacity": 0.38 } },
        { id: "country-outline", type: "line", source: "countries",
          paint: {
            "line-color": ["case", ["boolean", ["feature-state", "active"], false], "#ffd68a", "#d3e8f7"],
            "line-width": ["case", ["boolean", ["feature-state", "active"], false], 2.2,
              ["boolean", ["feature-state", "hover"], false], 1.25, 0],
            "line-opacity": ["case", ["boolean", ["feature-state", "active"], false], 0.98,
              ["boolean", ["feature-state", "hover"], false], 0.8, 0],
          } },
      ],
    };
    map = new maplibregl.Map({
      container: "map", style, center: WORLD_CENTER, zoom: WORLD_ZOOM,
      minZoom: isMobile ? 0.2 : 0.85, maxZoom: 9, renderWorldCopies: true,
      attributionControl: false,
      padding: isMobile ? { top: 0, left: 0, right: 0, bottom: 0 } : { top: 0, left: sidebarOpen ? 356 : 0, right: 0, bottom: 0 },
      fadeDuration: 150,
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: true, visualizePitch: false }), "bottom-right");
    map.addControl(new maplibregl.AttributionControl({ compact: true,
      customAttribution: tr("国界：Natural Earth 110m · PlanetGIS 统一口径", "Boundaries: Natural Earth 110m · PlanetGIS convention") }), "bottom-right");
    window.__map = map;
    map.on("load", () => {
      applyLayerVisibility();
      if (initialCountry && byId[initialCountry]) openCountry(initialCountry, { fly: false });
      updateLabels();
    });
    map.on("mousemove", onMapHover);
    map.on("mouseout", clearHover);
    map.on("click", onMapClick);
    map.on("move", requestLabels);
    map.on("zoom", requestLabels);
    map.on("resize", requestLabels);
    map.on("dragstart", clearHover);
  }

  function showTip(html, x, y) {
    els.hoverTip.innerHTML = html;
    els.hoverTip.style.display = "block";
    const w = els.hoverTip.offsetWidth;
    const h = els.hoverTip.offsetHeight;
    const left = Math.min(x + 16, window.innerWidth - w - 10);
    const top = y + 16 + h > window.innerHeight - 10 ? y - h - 12 : y + 16;
    els.hoverTip.style.left = Math.max(8, left) + "px";
    els.hoverTip.style.top = Math.max(8, top) + "px";
  }
  function hideTip() { els.hoverTip.style.display = "none"; }
  function clearHover() {
    hideTip();
    if (hoverCountryId != null) {
      try { map.setFeatureState({ source: "countries", id: hoverCountryId }, { hover: false }); } catch (e) { /* noop */ }
      hoverCountryId = null;
    }
    if (map) map.getCanvas().style.cursor = "";
  }
  function countryTooltip(p) {
    const m = byId[p.a2];
    const name = LANG === "en" ? p.name : p.name_zh || p.name;
    if (!m) return `<b>${esc(name)}</b><small>${tr("未纳入四机制对照", "Not in the four-mechanism comparison")}</small>`;
    const got = KEYS.filter((k) => ON[k.id] && m.years[k.id]).map(keyName).join(" · ");
    const sub = got ? tr("命中 " + countOn(m) + "/4 · ", countOn(m) + "/4 · ") + got : tr("当前叠加命中 0/4", "0/4 in active layers");
    return `<b>${esc(name)}</b><small>${esc(sub)}</small><span class="ht-hint">${tr("点击查看四行状态", "Click for the four-line status")}</span>`;
  }
  function onMapHover(e) {
    if (!map || !map.isStyleLoaded()) return;
    const fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
    if (!fs.length) { clearHover(); return; }
    const f = fs[0];
    const p = f.properties || {};
    if (hoverCountryId !== f.id) {
      if (hoverCountryId != null) {
        try { map.setFeatureState({ source: "countries", id: hoverCountryId }, { hover: false }); } catch (err) { /* noop */ }
      }
      hoverCountryId = f.id;
      try { map.setFeatureState({ source: "countries", id: hoverCountryId }, { hover: true }); } catch (err) { /* noop */ }
    }
    map.getCanvas().style.cursor = byId[p.a2] ? "pointer" : "";
    showTip(countryTooltip(p), e.originalEvent.clientX, e.originalEvent.clientY);
  }
  function onMapClick(e) {
    if (!map || !map.isStyleLoaded()) return;
    if (els.optsPanel.classList.contains("open")) toggleOpts(false);
    const fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
    if (fs.length) {
      const a2 = (fs[0].properties || {}).a2;
      if (a2 && byId[a2]) { openCountry(a2, { fly: true }); return; }
    }
    if (detailOpen) closeDetail();
  }

  function requestLabels() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => { rafPending = false; updateLabels(); });
  }
  function insideGrid(grid, x, y, dist) {
    const gx = Math.floor(x / dist), gy = Math.floor(y / dist);
    for (let ax = gx - 1; ax <= gx + 1; ax++) for (let ay = gy - 1; ay <= gy + 1; ay++) {
      const bucket = grid[ax + "," + ay];
      if (!bucket) continue;
      for (const q of bucket) if ((q[0] - x) ** 2 + (q[1] - y) ** 2 < dist * dist) return true;
    }
    return false;
  }
  function addToGrid(grid, x, y, dist) {
    const key = Math.floor(x / dist) + "," + Math.floor(y / dist);
    (grid[key] = grid[key] || []).push([x, y]);
  }
  function updateLabels() {
    if (!els.labels) return;
    if (!map || !DATA || !layersOn.labels) { els.labels.innerHTML = ""; return; }
    const w = map.getCanvas().clientWidth, h = map.getCanvas().clientHeight, z = map.getZoom();
    const left = isMobile ? 8 : (sidebarOpen ? 352 : 12);
    let right = w - 12;
    let bottom = h - (isMobile ? 64 : 62);
    const top = isMobile ? 58 : 68;
    if (detailOpen) {
      if (isMobile) { right = w - 8; bottom = Math.max(150, h * 0.48); }
      else right = w - 388;
    }
    if (right - left < 160) right = left + 160;
    if (z < 3.2) { els.labels.innerHTML = ""; return; }
    const cands = [];
    countries.forEach((m, mi) => {
      const rank = (selected === m.id ? -10 : 0) + mi * 0.02;
      for (let k = -1; k <= 1; k++) {
        const p = map.project([m.center[0] + k * 360, m.center[1]]);
        if (p.x >= left + 18 && p.x <= right - 18 && p.y >= top + 12 && p.y <= bottom - 4) {
          cands.push({ m, x: p.x, y: p.y, rank, dist: isMobile ? 56 : 70 });
        }
      }
    });
    cands.sort((a, b) => a.rank - b.rank);
    const grid = {};
    const max = isMobile ? 10 : 22;
    let html = "", n = 0;
    for (const c of cands) {
      if (insideGrid(grid, c.x, c.y, c.dist)) continue;
      if (n >= max) break;
      addToGrid(grid, c.x, c.y, c.dist);
      const t = TIERS[countOn(c.m)];
      html += `<div class="mem-lbl" data-member="${esc(c.m.id)}" style="left:${c.x.toFixed(1)}px;top:${c.y.toFixed(1)}px;--c:${t.color}"><i></i><span>${esc(nameOf(c.m))}</span></div>`;
      n++;
    }
    els.labels.innerHTML = html;
  }

  function parseHash() {
    const out = {};
    String(location.hash || "").replace(/^#/, "").split("&").forEach((kv) => {
      const i = kv.indexOf("=");
      if (i > 0) out[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1));
    });
    return out;
  }
  let initialCountry = null;
  function readHash() {
    const h = parseHash();
    if (h.on != null) {
      const set = h.on.split(",");
      ON = { eu: false, euro: false, schengen: false, nato: false };
      for (const k of set) if (k in ON) ON[k] = true;
    }
    if (h.c) initialCountry = h.c;
    if (h.layers) {
      const off = h.layers.split(",");
      if (off.includes("labels")) layersOn.labels = false;
      if (off.includes("graticule")) layersOn.graticule = false;
    }
  }
  function writeHash() {
    if (!DATA) return;
    const parts = ["on=" + KEYS.filter((k) => ON[k.id]).map((k) => k.id).join(",")];
    if (selected) parts.push("c=" + encodeURIComponent(selected));
    const off = ["labels", "graticule"].filter((k) => !layersOn[k]);
    if (off.length) parts.push("layers=" + off.join(","));
    try { history.replaceState(null, "", "#" + parts.join("&")); } catch (e) { location.hash = "#" + parts.join("&"); }
  }

  function bindChrome() {
    els.drawerHandle.addEventListener("click", () => setSidebar(false));
    els.panelOpen.addEventListener("click", () => setSidebar(true));
    els.optsBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleOpts(); });
    document.addEventListener("click", (e) => {
      if (els.optsPanel.classList.contains("open") && !els.optsPanel.contains(e.target) && !els.optsBtn.contains(e.target)) toggleOpts(false);
    });
    els.resetBtn.addEventListener("click", resetView);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.optsPanel.classList.contains("open")) { toggleOpts(false); return; }
        if (detailOpen) { closeDetail(); return; }
      }
    });
    els.detailCard.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeDetail();
    });
    els.labels.addEventListener("click", (e) => {
      const ml = e.target.closest(".mem-lbl");
      if (ml) openCountry(ml.getAttribute("data-member"), { fly: true });
    });
  }
  function setSidebar(open, opts) {
    opts = opts || {};
    sidebarOpen = !!open;
    els.drawerHandle.parentElement.classList.toggle("collapsed", !sidebarOpen);
    document.body.classList.toggle("panel-collapsed", !sidebarOpen);
    els.panelOpen.classList.toggle("show", !sidebarOpen);
    els.drawerHandle.setAttribute("aria-expanded", String(sidebarOpen));
    els.panelOpen.setAttribute("aria-expanded", String(sidebarOpen));
    els.panelOpen.innerHTML = ICON_LIST + `<span>${isMobile ? tr("身份档案", "Atlas") : tr("展开身份档案", "Open atlas")}</span>`;
    if (!opts.silent) updateLabels();
  }

  function boot() {
    Promise.all([
      fetch("data/overlap.json").then((r) => { if (!r.ok) throw new Error("overlap.json " + r.status); return r.json(); }),
      fetch("data/countries.geojson").then((r) => { if (!r.ok) throw new Error("countries.geojson " + r.status); return r.json(); }),
      fetch("data/graticule.geojson").then((r) => { if (!r.ok) throw new Error("graticule.geojson " + r.status); return r.json(); }),
    ]).then((res) => {
      DATA = res[0]; geo = res[1]; grat = res[2];
      countries = DATA.countries.slice();
      byId = {};
      for (const m of countries) byId[m.id] = m;
      for (const k of KEYS) {
        const meta = (DATA.meta.keys || []).find((x) => x.id === k.id);
        if (meta) k.count = meta.count;
      }
      featureIdByA2 = {};
      for (const f of geo.features) {
        const p = f.properties || {};
        if (p.a2) (featureIdByA2[p.a2] = featureIdByA2[p.a2] || []).push(f.id);
      }
      readHash();
      renderSideShell();
      renderOptsPanel();
      bindChrome();
      setSidebar(!isMobile, { silent: true });
      renderDynamic();
      initMap();
    }).catch((err) => {
      console.error("[europe-overlap] load failed", err);
      els.sideContent.innerHTML = `<div class="brand-line">European Four Tickets</div><h1 class="side-title">${tr("数据加载失败", "Failed to load data")}</h1><p class="side-sub">${tr("请检查网络后刷新页面重试。", "Please check your connection and refresh.")}</p>`;
    });
  }
  boot();
})();
