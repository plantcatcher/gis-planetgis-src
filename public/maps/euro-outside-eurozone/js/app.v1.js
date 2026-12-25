/* 区外欧元 · 互动逻辑
   主题：1999 欧元启动与丹麦进入 ERM II → 2026 保加利亚入区后 ERM II 只剩丹麦，8 个里程碑 + 6 个区外使用实体与丹麦。
   互动：时间轴回放 / 里程碑接力金线 / 举办地节点 / 加入分组与人口规模双着色 / 里程碑与成员档案卡。
   口径：计 6 个欧元区外使用欧元的实体（4 个货币协议国 + 2 个单方面使用）与丹麦 1 条 ERM II 档案；欧元区 21 国作暗色背景，均不计入主角。科索沃地区按欧盟脚注与联合国安理会第 1244 号决议表述。人口为世行 WDI 最新估计值。
   合规：国界沿用本站统一底图（台湾并入中国）；微型成员补示意圆面；双语自带，不依赖 map-i18n。 */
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
  const pad2 = (n) => (n < 10 ? "0" + n : String(n));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const langPath = (p) => (LANG === "en" ? "/en" + p : p);

  const els = {
    sidePanel: document.getElementById("side-panel"),
    sideContent: document.getElementById("side-content"),
    panelOpen: document.getElementById("panel-open"),
    drawerHandle: document.getElementById("drawer-handle"),
    timeline: document.getElementById("timeline"),
    detailCard: document.getElementById("detail-card"),
    optsBtn: document.getElementById("opts-btn"),
    optsPanel: document.getElementById("opts-panel"),
    resetBtn: document.getElementById("reset-view-btn"),
    dataNote: document.getElementById("data-note"),
    hoverTip: document.getElementById("hover-tip"),
    labels: document.getElementById("labels"),
  };

  let DATA = null;
  let geo = null;
  let grat = null;
  let map = null;
  let summits = [];
  let members = [];
  let memberById = {};
  let regions = [];
  let regionColors = {};
  let orgColors = {};
  let LAST = 0;
  let activeIndex = 0;
  let mode = "region";
  let tab = "summits";
  let searchQ = "";
  let selectedMember = null;
  let currentDetail = null; // { type:'summit', idx } | { type:'member', id }
  let detailOpen = false;
  let sidebarOpen = true;
  let playing = null;
  let dashTimer = null;
  let dashStep = 0;
  let initialMemberId = null;
  let rafPending = false;
  let hoverCountryId = null;
  let highlightedFeatureIds = [];
  let featureIdByA2 = {};
  let featureIdsByA2 = {};
  let featureIdsByEu = {};
  let layersOn = { labels: true, routes: true, hosts: true, graticule: true };
  let timelineEls = null;

  // ── 世界视角 ──
  const WORLD_CENTER = isMobile ? [10, 48] : [10, 48];
  const WORLD_ZOOM = isMobile ? 3.3 : 3.95;

  // ── 图标 ──
  const ICON_PLAY =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.8l10.2-6.8c.6-.4.6-1.2 0-1.6L9.6 4.4C8.9 3.9 8 4.4 8 5.2z" fill="currentColor"/></svg>';
  const ICON_LIST =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg>';
  const ICON_SEARCH =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.2 4.2"/></svg>';

  // ── 配色表达式 ──
  function regionFillColorExpr() {
    const pairs = [];
    for (const r of regions) pairs.push(r.id, r.color);
    pairs.push("#0c1e32");
    return ["match", ["get", "regionKey"]].concat(pairs);
  }

  function fillColorExpr() {
    if (mode === "count") {
      return [
        "case",
        ["==", ["get", "eu"], 1],
        ["match", ["coalesce", ["get", "popTier"], 0], 3, "#f0b44c", 2, "#3d9bb0", 1, "#1f6075", "#12283d"],
        ["==", ["get", "eu"], 2],
        "#0f2338",
        ["==", ["get", "eu"], 3],
        "#0f2338",
        "#0a1828",
      ];
    }
    return [
      "case",
      ["==", ["get", "eu"], 1],
      regionFillColorExpr(),
      ["==", ["get", "eu"], 2],
      orgColors.euorg || "#476a9e",
      ["==", ["get", "eu"], 3],
      orgColors.auorg || "#a8894a",
      "#0c1e32",
    ];
  }

  function fillOpacityExpr() {
    if (mode === "count") {
      return [
        "interpolate",
        ["linear"],
        ["zoom"],
        0,
        ["case", ["==", ["get", "eu"], 1], 0.9, 0.36],
        4,
        ["case", ["==", ["get", "eu"], 1], 0.82, 0.3],
        7.5,
        ["case", ["==", ["get", "eu"], 1], 0.64, 0.22],
      ];
    }
    return [
      "interpolate",
      ["linear"],
      ["zoom"],
      0,
      ["case", ["==", ["get", "eu"], 1], 0.9, ["==", ["get", "eu"], 2], 0.44, ["==", ["get", "eu"], 3], 0.4, 0.48],
      4,
      ["case", ["==", ["get", "eu"], 1], 0.82, ["==", ["get", "eu"], 2], 0.38, ["==", ["get", "eu"], 3], 0.34, 0.4],
      7.5,
      ["case", ["==", ["get", "eu"], 1], 0.64, ["==", ["get", "eu"], 2], 0.24, ["==", ["get", "eu"], 3], 0.22, 0.26],
    ];
  }

  // ── 大圆弧线（跨日界线自动切成两段） ──
  function toRad(d) {
    return (d * Math.PI) / 180;
  }
  function toDeg(r) {
    return (r * 180) / Math.PI;
  }
  function gcPoint(lon1, lat1, lon2, lat2, f) {
    const p1 = toRad(lat1);
    const l1 = toRad(lon1);
    const p2 = toRad(lat2);
    const l2 = toRad(lon2);
    const d = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin((p2 - p1) / 2), 2) + Math.cos(p1) * Math.cos(p2) * Math.pow(Math.sin((l2 - l1) / 2), 2)));
    if (d < 1e-9) return [lon1, lat1];
    const A = Math.sin((1 - f) * d) / Math.sin(d);
    const B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    const z = A * Math.sin(p1) + B * Math.sin(p2);
    return [toDeg(Math.atan2(y, x)), toDeg(Math.atan2(z, Math.sqrt(x * x + y * y)))];
  }
  function arcGeometry(a, b) {
    const n = 64;
    const unwrapped = [];
    let prevLon = null;
    for (let i = 0; i <= n; i++) {
      const p = gcPoint(a.lon, a.lat, b.lon, b.lat, i / n);
      if (prevLon !== null) {
        while (p[0] - prevLon > 180) p[0] -= 360;
        while (p[0] - prevLon < -180) p[0] += 360;
      }
      prevLon = p[0];
      unwrapped.push(p);
    }
    const segs = [];
    let cur = [];
    let curK = null;
    for (const p of unwrapped) {
      const k = Math.floor((p[0] + 180) / 360);
      if (curK === null) curK = k;
      if (k !== curK) {
        const boundary = Math.max(curK, k) * 360 - 180;
        const prev = cur[cur.length - 1];
        const t = (boundary - prev[0]) / (p[0] - prev[0]);
        const bp = [boundary, prev[1] + (p[1] - prev[1]) * t];
        cur.push([bp[0] - curK * 360, bp[1]]);
        segs.push(cur);
        cur = [[bp[0] - k * 360, bp[1]]];
        curK = k;
      }
      cur.push([p[0] - k * 360, p[1]]);
    }
    if (cur.length) segs.push(cur);
    return segs.length > 1 ? { type: "MultiLineString", coordinates: segs } : { type: "LineString", coordinates: segs[0] };
  }

  function buildRoutes() {
    const features = [];
    for (let i = 1; i < summits.length; i++) {
      const a = summits[i - 1];
      const b = summits[i];
      features.push({
        type: "Feature",
        properties: { from: i - 1, to: i },
        geometry: arcGeometry(a, b),
      });
    }
    return { type: "FeatureCollection", features };
  }
  function activeRouteFC() {
    if (activeIndex <= 0) return { type: "FeatureCollection", features: [] };
    const a = summits[activeIndex - 1];
    const b = summits[activeIndex];
    return {
      type: "FeatureCollection",
      features: [{ type: "Feature", properties: { from: activeIndex - 1, to: activeIndex }, geometry: arcGeometry(a, b) }],
    };
  }
  function buildHosts() {
    return {
      type: "FeatureCollection",
      features: summits.map((s, i) => ({
        type: "Feature",
        properties: {
          idx: i,
          ordinal: s.ordinal,
          year: s.year,
          city: s.city,
          cityEn: s.cityEn,
          upcoming: s.upcoming ? 1 : 0,
        },
        geometry: { type: "Point", coordinates: [s.lon, s.lat] },
      })),
    };
  }

  // ── 数据预处理 ──
  function normalizeData() {
    summits = DATA.summits.map((s, i) => Object.assign({}, s, { index: i, upcoming: s.status === "upcoming" }));
    members = DATA.members.slice();
    memberById = {};
    for (const m of members) memberById[m.id] = m;
    regions = DATA.regions.slice();
    regionColors = {};
    for (const r of regions) regionColors[r.id] = r.color;
    orgColors = DATA.orgColors || { euorg: "#476a9e", auorg: "#a8894a" };
    LAST = summits.length - 1;
    activeIndex = LAST;

    featureIdByA2 = {};
    featureIdsByA2 = {};
    featureIdsByEu = {};
    for (const f of geo.features) {
      if (f.id == null) continue;
      const p = f.properties || {};
      if (p.eu === 1 && p.a2) featureIdByA2[p.a2] = f.id;
      if (p.a2) (featureIdsByA2[p.a2] = featureIdsByA2[p.a2] || []).push(f.id);
      (featureIdsByEu[p.eu] = featureIdsByEu[p.eu] || []).push(f.id);
    }
  }

  // ── 文案辅助 ──
  function field(obj, key) {
    return LANG === "en" && obj[key + "En"] ? obj[key + "En"] : obj[key];
  }
  function fieldAlt(obj, key) {
    return LANG === "en" ? obj[key] : obj[key + "En"];
  }
  function cityOf(s) {
    return tr(s.city, s.cityEn);
  }
  function countryOf(s) {
    return tr(s.country, s.countryEn);
  }
  function memberName(m) {
    return tr(m.name, m.nameEn);
  }
  function isOrgMember(m) {
    return m.group === "euorg" || m.group === "auorg";
  }

  // ── 搜索过滤 ──
  function summitHaystack(s) {
    return [
      s.ordinal,
      "第" + s.ordinal + "站",
      s.year,
      s.city,
      s.cityEn,
      s.country,
      s.countryEn,
      s.venue,
      s.venueEn,
      s.theme,
      s.themeEn,
      s.dates,
      s.datesEn,
      s.iso2,
    ]
      .join(" ")
      .toLowerCase();
  }
  function memberHaystack(m) {
    const hosted = (m.hosted || [])
      .map((i) => {
        const s = summits[i];
        return [s.year, s.city, s.cityEn, s.country, s.countryEn].join(" ");
      })
      .join(" ");
    return [m.id, m.name, m.nameEn, m.groupName, m.groupNameEn, m.since, hosted].join(" ").toLowerCase();
  }
  function filteredSummits() {
    const q = searchQ.trim().toLowerCase();
    if (!q) return summits;
    return summits.filter((s) => summitHaystack(s).includes(q));
  }
  function filteredMembers() {
    const q = searchQ.trim().toLowerCase();
    if (!q) return members;
    return members.filter((m) => memberHaystack(m).includes(q));
  }

  // ── 侧栏外壳 ──
  function renderSideShell() {
    const held = summits.filter((s) => !s.upcoming).length;
    const scheduled = summits.length;
    const countryCount = members.filter((m) => m.founding).length;
    const orgCount = members.length - countryCount;
    const meta = DATA.meta || {};
    const side = `
      <div class="brand-line">Euro Beyond the Euro Area <i>1999 — 2026</i></div>
      <h1 class="side-title">${tr("区外欧元<em>使用地图</em>", "Euro <em>Beyond the Euro Area</em>")}</h1>
      <p class="side-sub">${tr(
        "用欧元，不等于在欧元区里。四个微型国靠一纸货币协议、黑山与科索沃地区干脆单方面采用，丹麦则把克朗锚在欧元上却始终不换币。八站节点从 1999 年欧元启动，讲到 2026 年 ERM II 只剩丹麦一国。",
        "Using the euro is not the same as being in the euro area. Four micro-states rely on monetary agreements, Montenegro and Kosovo* simply adopted it, and Denmark pegs the krone to the euro without ever switching. Eight milestones run from the 1999 launch to Denmark alone in ERM II in 2026."
      )}</p>
      <div class="side-stats">
        <div class="side-stat"><b>${held}</b><span>${tr("个里程碑", "milestones")}</span></div>
        <div class="side-stat"><b>${members.length}</b><span>${tr("个成员", "members")}</span></div>
        <div class="side-stat"><b>${countryCount}<small>+${orgCount}</small></b><span>${tr("早期采用 + 后续协议", "early + later deals")}</span></div>
      </div>
      <div class="search-wrap">
        ${ICON_SEARCH}
        <input class="search-input" id="search-input" type="text" autocomplete="off" spellcheck="false"
          placeholder="${tr("搜索国家 / 里程碑 / 年份 / 首都", "Search country / milestone / year / capital")}"
          aria-label="${tr("搜索里程碑或成员国", "Search milestones or members")}" />
        <button class="search-clear" id="search-clear" type="button" aria-label="${tr("清空搜索", "Clear search")}">×</button>
      </div>
      <div class="side-tabs" role="tablist" aria-label="${tr("档案视图", "Atlas views")}">
        <button class="side-tab" type="button" role="tab" data-tab="summits">${tr("加入进程", "Milestones")}<span class="n">${scheduled}</span></button>
        <button class="side-tab" type="button" role="tab" data-tab="members">${tr("成员名录", "Members")}<span class="n">${members.length}</span></button>
      </div>
      <div id="tab-body"></div>
      <div class="side-foot">
        <p><b>${tr("数据口径", "Basis")}</b>：${tr(
          `截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个里程碑，${members.length} 条档案（6 个区外使用实体 + 丹麦 ERM II）。摩纳哥、圣马力诺、梵蒂冈、安道尔凭货币协议用欧元并可铸少量硬币；黑山与科索沃地区单方面使用；丹麦保留克朗、以 ERM II 锚定欧元。`,
          `As of ${meta.asOf || '2026-12-25'}: ${held} milestones and ${members.length} dossiers (six outside users plus Denmark in ERM II). Monaco, San Marino, the Vatican and Andorra use the euro under agreements; Montenegro and Kosovo* use it unilaterally; Denmark keeps the krone pegged in ERM II.`
        )}</p>
        <p>${tr(
          "国界沿用本站统一底图（台湾并入中国）。微型成员在 110m 底图中无面，以微型示意圆面表示。不加载第三方瓦片底图。",
          "Boundaries follow the site's unified base map (Taiwan included in China). Micro-states without a 110m polygon are drawn as small schematic discs. No third-party tile basemap is loaded."
        )}</p>
        <div class="side-links">
          <a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("四重身份总览", "Four overlays")}</a>
          <a href="${langPath("/maps/eurozone")}" target="_top">${tr("欧元区 21 国", "Euro area 21")}</a>
          <a href="${langPath("/maps/eu-candidates")}" target="_top">${tr("扩员队列", "Enlargement queue")}</a>
          <a href="${langPath("/maps/eea-single-market")}" target="_top">${tr("EEA 单一市场", "EEA market")}</a>
          <a href="${langPath("/maps/euro-outside-eurozone")}" target="_top">${tr("作品介绍", "About")}</a>
        </div>
      </div>`;
    els.sideContent.innerHTML = side;
    els.sideContent.querySelector(".side-tabs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]");
      if (!b) return;
      setTab(b.getAttribute("data-tab"));
    });
    const input = document.getElementById("search-input");
    input.addEventListener("input", () => {
      searchQ = input.value;
      document.getElementById("search-clear").classList.toggle("show", !!searchQ);
      renderTabBody();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const first = els.sideContent.querySelector(".summit-item, .member-item");
        if (first) first.click();
      }
      if (e.key === "Escape") {
        input.value = "";
        searchQ = "";
        document.getElementById("search-clear").classList.remove("show");
        renderTabBody();
        input.blur();
      }
    });
    document.getElementById("search-clear").addEventListener("click", () => {
      input.value = "";
      searchQ = "";
      document.getElementById("search-clear").classList.remove("show");
      renderTabBody();
      input.focus();
    });
    // 列表点击（事件委托，tab-body 重绘后仍生效）
    document.getElementById("tab-body").addEventListener("click", (e) => {
      const modeBtn = e.target.closest("[data-mode]");
      if (modeBtn) {
        setMode(modeBtn.getAttribute("data-mode"));
        return;
      }
      const sm = e.target.closest("[data-idx]");
      if (sm) {
        selectSummit(Number(sm.getAttribute("data-idx")), { fly: true });
        return;
      }
      const mm = e.target.closest("[data-member]");
      if (mm) {
        openMember(mm.getAttribute("data-member"), { fly: true, fromList: true });
      }
    });
  }

  function modeRowHTML() {
    return `<div class="mode-row">
      <span class="mode-label">${tr("地图着色", "COLOUR BY")}</span>
      <div class="seg" role="group" aria-label="${tr("地图着色方式", "Map colouring")}">
        <button type="button" data-mode="region" class="${mode === "region" ? "active" : ""}" aria-pressed="${mode === "region"}">${tr("使用依据", "Legal basis")}</button>
        <button type="button" data-mode="count" class="${mode === "count" ? "active" : ""}" aria-pressed="${mode === "count"}">${tr("人口规模", "Population")}</button>
      </div>
    </div>`;
  }

  function legendHTML(forceRegion) {
    const useRegion = forceRegion || mode === "region";
    if (useRegion) {
      const rows = regions
        .map((r) => {
          const n = members.filter((m) => m.group === r.id).length;
          return `<div class="legend-row" style="--c:${r.color}"><i></i><span>${esc(tr(r.name, r.nameEn))}${n ? " " + n : ""}</span></div>`;
        })
        .join("");
      return `<div class="legend">
        ${rows}
        <div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("ERM II · 锚定欧元但保留本币（丹麦）", "ERM II peg, keeps the krone (Denmark)")}</span></div>
        <div class="legend-row" style="--c:#31506d"><i></i><span>${tr("欧元区 21 国 · 正式成员背景", "Euro area 21 · background")}</span></div>
        <div class="legend-row" style="--c:#12283d"><i></i><span>${tr("非成员国", "Other countries")}</span></div>
        <div class="legend-note">${tr(
          "六个区外使用实体分两组：摩纳哥、圣马力诺、梵蒂冈、安道尔与欧盟有货币协议，黑山与科索沃地区单方面使用。丹麦通过 ERM II 锚定欧元但保留克朗，2026 年保加利亚入区后 ERM II 只剩丹麦。欧元区二十一国以暗色背景呈现，不计入本图主角。",
          "Six outside users split into four agreement states (Monaco, San Marino, Vatican City, Andorra) and two unilateral users (Montenegro, Kosovo*). Denmark pegs the krone in ERM II without adopting the euro; Bulgaria's 2026 entry left Denmark alone. The 21 euro-area states are a dim background, not the subject here."
        )}</div>
      </div>`;
    }
    return `<div class="legend">
      <div class="legend-row" style="--c:#f0b44c"><i></i><span>${tr("5000 万以上", "50 million and above")}</span></div>
      <div class="legend-row" style="--c:#3d9bb0"><i></i><span>${tr("2000 万—5000 万", "20–50 million")}</span></div>
      <div class="legend-row" style="--c:#1f6075"><i></i><span>${tr("2000 万以下", "Under 20 million")}</span></div>
      <div class="legend-note">${tr(
        "人口为世界银行 WDI 最新估计值（多数为 2025 年，取整到万）。颜色只表达量级，不表达发展水平。",
        "Population is the latest World Bank WDI estimate (mostly 2025, rounded to ten thousand). Colour shows scale only, not development level."
      )}</div>
    </div>`;
  }

  function summitItemHTML(s) {
    const active = s.index === activeIndex;
    const sub = field(s, "theme");
    return `<button class="summit-item${active ? " active" : ""}" type="button" data-idx="${s.index}" aria-current="${active ? "true" : "false"}">
      <span class="si-ord">${pad2(s.ordinal)}</span>
      <span class="si-mid">
        <span class="si-title"><b>${s.year}</b><span>${esc(cityOf(s))}</span></span>
        <span class="si-sub">${esc(countryOf(s))} · ${esc(sub)}</span>
      </span>
      <span class="si-tag ${s.upcoming ? "" : "held"}">${s.upcoming ? tr("待观察", "Pending") : tr("已达成", "Reached")}</span>
    </button>`;
  }

  function memberItemHTML(m) {
    const active = selectedMember === m.id;
    const hostTxt = tr(m.since + " 年加入", "Joined " + m.since);
    return `<button class="member-item${active ? " active" : ""}" type="button" data-member="${esc(m.id)}">
      <span class="mi-dot" style="--c:${m.color || orgColors.euorg}"></span>
      <span class="mi-name">${esc(memberName(m))}<small>${esc(LANG === "en" ? m.name : m.nameEn)}</small></span>
      <span class="mi-host">${hostTxt}</span>
    </button>`;
  }

  function renderTabBody() {
    const body = document.getElementById("tab-body");
    if (!body) return;
    // tabs active
    const tabs = els.sideContent.querySelectorAll(".side-tab");
    tabs.forEach((b) => {
      const on = b.getAttribute("data-tab") === tab;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });
    if (tab === "summits") {
      const list = filteredSummits();
      let html = modeRowHTML() + legendHTML(false);
      html += `<div class="list-head"><span>${tr("加入进程", "MILESTONE TIMELINE")}</span><b>${list.length} / ${summits.length} ${tr("站", "stops")}</b></div>`;
      if (!list.length) {
        html += `<div class="empty-tip">${tr(`没有匹配“${esc(searchQ.trim())}”的里程碑`, `No milestone matches “${esc(searchQ.trim())}”`)}<br/>${tr("试试国家、城市、年份或首都关键词", "Try a country, city, year or capital")}</div>`;
      } else {
        html += `<div class="summit-list">${list.map(summitItemHTML).join("")}</div>`;
      }
      body.innerHTML = html;
    } else {
      const list = filteredMembers();
      let html = legendHTML(true);
      html += `<div class="list-head"><span>${tr("成员名录", "MEMBER DIRECTORY")}</span><b>${list.length} / ${members.length} ${tr("国", "states")}</b></div>`;
      if (!list.length) {
        html += `<div class="empty-tip">${tr(`没有匹配“${esc(searchQ.trim())}”的成员`, `No member matches “${esc(searchQ.trim())}”`)}<br/>${tr("试试国家、区域或入盟年份", "Try a country, region or accession year")}</div>`;
      } else {
        const order = regions.map((r) => r.id);
        const groups = {};
        for (const m of list) {
          (groups[m.group] = groups[m.group] || []).push(m);
        }
        html += order
          .filter((g) => groups[g] && groups[g].length)
          .map((g) => {
            const items = groups[g].slice();
            const reg = regions.find((r) => r.id === g);
            const gname = tr(reg.name, reg.nameEn);
            const gcolor = reg.color;
            return `<div class="member-group">
              <div class="member-group-title" style="--c:${gcolor}"><i></i>${esc(gname)}</div>
              ${items.map(memberItemHTML).join("")}
            </div>`;
          })
          .join("");
      }
      body.innerHTML = html;
    }
    updateMemberActive();
  }

  function setTab(next, opts) {
    tab = next === "members" ? "members" : "summits";
    renderTabBody();
    updateListActive(false);
    if (!opts || !opts.silent) writeHash();
  }

  function setMode(next) {
    mode = next === "count" ? "count" : "region";
    applyFillPaint();
    renderTabBody();
    updateListActive(false);
    updateLabels();
    writeHash();
  }

  function applyFillPaint() {
    if (!map || !map.getLayer("country-fill")) return;
    map.setPaintProperty("country-fill", "fill-color", fillColorExpr());
    map.setPaintProperty("country-fill", "fill-opacity", fillOpacityExpr());
  }

  function updateListActive(scroll) {
    if (!els.sideContent) return;
    els.sideContent.querySelectorAll(".summit-item").forEach((el) => {
      const on = Number(el.getAttribute("data-idx")) === activeIndex;
      el.classList.toggle("active", on);
      el.setAttribute("aria-current", on ? "true" : "false");
      if (on && scroll && sidebarOpen) el.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
    });
    updateMemberActive();
  }
  function updateMemberActive() {
    if (!els.sideContent) return;
    els.sideContent.querySelectorAll(".member-item").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-member") === selectedMember);
    });
  }

  // ── 选项面板 ──
  function renderOptsPanel() {
    const row = (key, label, sub) => `<div class="opt-row">
      <label for="opt-${key}">${label}<small>${sub}</small></label>
      <button class="switch" id="opt-${key}" type="button" role="switch" data-layer="${key}" aria-pressed="${!!layersOn[key]}" aria-label="${label}"></button>
    </div>`;
    els.optsPanel.innerHTML = `<div class="opts-title">${tr("图层与显示", "Layers & display")}<span>${tr("实时生效", "live")}</span></div>
      ${row("routes", tr("进程连线", "Milestone arcs"), tr("里程碑节点之间的大圆航线", "Great-circle legs between milestone cities"))}
      ${row("hosts", tr("里程碑节点", "Milestone markers"), tr("关键节点城市，当前站高亮", "Key milestone cities, current stop highlighted"))}
      ${row("labels", tr("地图标注", "Map labels"), tr("城市标签与成员国名（放大后显示）", "City labels and member names when zoomed in"))}
      ${row("graticule", tr("30° 经纬网", "30° graticule"), tr("低对比度参考网格", "Low-contrast reference grid"))}
      <p class="opts-note">${tr(
        "底图为本站统一的 Natural Earth 110m 国界（台湾并入中国），不调用任何第三方瓦片服务。双指/滚轮缩放，点击城市或国家查看档案。",
        "The base map is this site's unified Natural Earth 110m boundary set (Taiwan included in China); no third-party tile service is called. Scroll or pinch to zoom, then click a city or country for its dossier."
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

  function setVis(id, on) {
    if (map && map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  }
  function applyLayerVisibility() {
    setVis("graticule", layersOn.graticule);
    setVis("routes-all", layersOn.routes);
    setVis("active-route-glow", layersOn.routes);
    setVis("active-route", layersOn.routes);
    [
      "host-past-glow",
      "host-past",
      "host-future",
      "host-upcoming",
      "host-active-halo",
      "host-active-ring",
      "host-active-core",
      "host-hit",
    ].forEach((id) => setVis(id, layersOn.hosts));
    if (!layersOn.labels) {
      els.labels.innerHTML = "";
    } else {
      updateLabels();
    }
  }

  function toggleOpts(force) {
    const open = typeof force === "boolean" ? force : !els.optsPanel.classList.contains("open");
    els.optsPanel.classList.toggle("open", open);
    els.optsBtn.setAttribute("aria-expanded", String(open));
  }

  // ── 时间轴 ──
  function renderTimeline() {
    const nTicks = Math.min(10, summits.length);
    const ticks = Array.from({ length: nTicks }, (_, i) => Math.round((i / (nTicks - 1)) * LAST));
    els.timeline.innerHTML = `<div class="tl-main">
      <button class="tl-play" id="tl-play" type="button" aria-label="${tr("播放加入进程", "Play milestones")}">${ICON_PLAY}</button>
      <div class="tl-center">
        <div class="tl-head">
          <span class="tl-step" id="tl-step"></span>
          <span class="tl-place" id="tl-place"></span>
          <span class="tl-status" id="tl-status"></span>
          <span class="tl-frac" id="tl-frac"></span>
        </div>
        <input class="tl-slider" id="tl-slider" type="range" min="0" max="${LAST}" step="1" value="${activeIndex}" aria-label="${tr("选择里程碑", "Select milestone")}" />
        <div class="tl-scale" id="tl-scale">${ticks
          .map((i) => `<span style="left:${(i / LAST) * 100}%">${summits[i].year}</span>`)
          .join("")}</div>
      </div>
      <div class="tl-nav">
        <button type="button" id="tl-next" aria-label="${tr("下一站", "Next milestone")}">›</button>
        <button type="button" id="tl-prev" aria-label="${tr("上一站", "Previous milestone")}">‹</button>
      </div>
    </div>`;
    timelineEls = {
      play: document.getElementById("tl-play"),
      step: document.getElementById("tl-step"),
      place: document.getElementById("tl-place"),
      status: document.getElementById("tl-status"),
      frac: document.getElementById("tl-frac"),
      slider: document.getElementById("tl-slider"),
      prev: document.getElementById("tl-prev"),
      next: document.getElementById("tl-next"),
    };
    timelineEls.play.addEventListener("click", togglePlay);
    timelineEls.slider.addEventListener("input", () => {
      stopPlay();
      applyActive(Number(timelineEls.slider.value), { fly: false, keepHash: true, scroll: false, skipDetail: false });
      writeHash();
    });
    timelineEls.slider.addEventListener("change", () => {
      flyToSummit(activeIndex);
      if (isMobile && sidebarOpen) setSidebar(false);
    });
    timelineEls.prev.addEventListener("click", () => {
      stopPlay();
      stepSummit(activeIndex - 1, { fly: true });
    });
    timelineEls.next.addEventListener("click", () => {
      stopPlay();
      stepSummit(activeIndex + 1, { fly: true });
    });
  }

  function updateTimelineUI() {
    if (!timelineEls) return;
    const s = summits[activeIndex];
    const status = s.upcoming ? tr("待观察", "Pending") : s.online ? tr("线上举行", "Virtual") : tr("已达成", "Reached");
    timelineEls.step.textContent = tr("第 " + s.ordinal + " 站", "Stop " + s.ordinal);
    timelineEls.place.innerHTML = `${s.year} · ${esc(cityOf(s))}<small>${esc(countryOf(s))}</small>`;
    timelineEls.status.textContent = status;
    timelineEls.status.classList.toggle("held", !s.upcoming && !s.online);
    timelineEls.frac.textContent = `${s.ordinal} / ${summits.length}`;
    timelineEls.slider.value = String(activeIndex);
    timelineEls.slider.style.setProperty("--p", ((activeIndex / LAST) * 100).toFixed(2) + "%");
    timelineEls.slider.setAttribute("aria-valuetext", `${s.year} ${cityOf(s)}`);
    timelineEls.prev.disabled = activeIndex <= 0;
    timelineEls.next.disabled = activeIndex >= LAST;
  }

  function setPlayButton() {
    if (!timelineEls) return;
    timelineEls.play.classList.toggle("playing", !!playing);
    timelineEls.play.setAttribute("aria-label", playing ? tr("暂停回放", "Pause playback") : tr("播放加入进程", "Play milestones"));
  }
  function stopPlay() {
    if (playing) {
      clearInterval(playing);
      playing = null;
      setPlayButton();
    }
  }
  function togglePlay() {
    if (playing) {
      stopPlay();
      return;
    }
    if (detailOpen && currentDetail && currentDetail.type === "member") closeDetail();
    playing = setInterval(() => {
      stepSummit(activeIndex >= LAST ? 0 : activeIndex + 1, { fly: true, fromPlay: true, zoom: isMobile ? 2.1 : 2.9 });
    }, 1750);
    setPlayButton();
    stepSummit(activeIndex >= LAST ? 0 : activeIndex + 1, { fly: true, fromPlay: true, zoom: isMobile ? 2.1 : 2.9 });
  }

  function stepSummit(next, opts) {
    opts = opts || {};
    const idx = clamp(next, 0, LAST);
    const summitCardOpen = detailOpen && currentDetail && currentDetail.type === "summit";
    applyActive(idx, { fly: false, keepHash: true, scroll: true, skipDetail: true, silent: true });
    if (summitCardOpen) renderDetail();
    if (opts.fly !== false) flyToSummit(activeIndex, opts.zoom);
    writeHash();
  }

  // ── 地图相机 / 视图 ──
  function mapPadding() {
    if (isMobile) {
      return { top: 56, left: 10, right: 10, bottom: detailOpen ? Math.round(window.innerHeight * 0.46) + 96 : 96 };
    }
    return {
      top: 66,
      left: sidebarOpen ? 356 : 32,
      right: detailOpen ? 392 : 32,
      bottom: 98,
    };
  }
  function flyToSummit(idx, zoomOverride) {
    if (!map) return;
    const s = summits[idx];
    const z = zoomOverride || Math.max(map.getZoom(), isMobile ? 3.2 : 3.7);
    map.flyTo({ center: [s.lon, s.lat], zoom: z, padding: mapPadding(), speed: 1.25, curve: 1.32, essential: true });
  }
  function flyToMember(m) {
    if (!map) return;
    map.flyTo({
      center: m.center,
      zoom: m.zoom || 3.4,
      padding: mapPadding(),
      speed: 1.2,
      curve: 1.3,
      essential: true,
    });
  }
  function resetView() {
    stopPlay();
    closeDetail();
    if (!map) return;
    map.flyTo({
      center: WORLD_CENTER,
      zoom: WORLD_ZOOM,
      padding: isMobile ? { top: 0, left: 0, right: 0, bottom: 0 } : { top: 0, left: sidebarOpen ? 356 : 0, right: 0, bottom: 0 },
      speed: 1.1,
      curve: 1.25,
      essential: true,
    });
  }

  // ── 高亮与要素状态 ──
  function setFeatureStateSafe(id, state) {
    try {
      map.setFeatureState({ source: "countries", id }, state);
    } catch (e) {
      /* feature-state 在样式未就绪时忽略 */
    }
  }
  function clearHighlight() {
    for (const id of highlightedFeatureIds) setFeatureStateSafe(id, { active: false });
    highlightedFeatureIds = [];
  }
  function setHighlight(ids) {
    clearHighlight();
    const seen = {};
    for (const id of ids) {
      if (id == null || seen[id]) continue;
      seen[id] = true;
      setFeatureStateSafe(id, { active: true });
      highlightedFeatureIds.push(id);
    }
  }
  function highlightHostCountry() {
    const s = summits[activeIndex];
    const id = s ? featureIdByA2[s.iso2] : null;
    setHighlight(id != null ? [id] : []);
  }
  function highlightMember(m) {
    let ids = [];
    if (m.id === "EU") ids = featureIdsByEu[2] || [];
    else if (m.id === "AU-ORG") ids = featureIdsByEu[3] || [];
    else ids = featureIdsByA2[m.id] || [];
    setHighlight(ids);
  }

  function syncMapToActive() {
    if (!map || !map.isStyleLoaded()) return;
    const a = activeIndex;
    map.setFilter("routes-all", ["<", ["get", "to"], a]);
    const src = map.getSource("activeRoute");
    if (src) src.setData(activeRouteFC());
    const past = ["all", ["<=", ["get", "idx"], a], ["!=", ["get", "idx"], a]];
    const active = ["==", ["get", "idx"], a];
    const future = ["all", [">", ["get", "idx"], a], ["==", ["get", "upcoming"], 0]];
    const upcoming = ["all", ["==", ["get", "upcoming"], 1], ["!=", ["get", "idx"], a]];
    if (map.getLayer("host-past")) {
      map.setFilter("host-past", past);
      map.setFilter("host-past-glow", past);
      map.setFilter("host-active-halo", active);
      map.setFilter("host-active-ring", active);
      map.setFilter("host-active-core", active);
      map.setFilter("host-future", future);
      map.setFilter("host-upcoming", upcoming);
    }
    highlightHostCountry();
  }

  // ── 详情卡 ──
  function summitDetailHTML(s) {
    const themeMain = field(s, "theme");
    const themeAlt = fieldAlt(s, "theme");
    const outcomeMain = field(s, "outcome");
    const outcomeAlt = fieldAlt(s, "outcome");
    const statusBadge = s.upcoming ? `<span class="badge teal">${tr("即将举行", "Upcoming")}</span>` : `<span class="badge">${tr("已举行", "Held")}</span>`;
    const onlineBadge = s.online ? `<span class="badge dash">${tr("线上举行", "Virtual summit")}</span>` : "";
    const nextLabel = tr("意义与成果", "Significance & outcomes");
    return `<div class="dc-hero">
        <button class="dc-close" type="button" data-close aria-label="${tr("关闭详情", "Close")}">×</button>
        <div class="dc-ord" aria-hidden="true">${pad2(s.ordinal)}</div>
        <div class="dc-eyebrow">${tr("第 " + s.ordinal + " 站 · 区外欧元里程碑", "outer euro milestone " + s.ordinal)} · ${s.year}</div>
        <h2 class="dc-title">${esc(cityOf(s))}</h2>
        <p class="dc-sub">${esc(LANG === "en" ? s.cityEn + " · " + s.countryEn : s.cityEn + " · " + s.countryEn)}</p>
        <div class="dc-badges">${statusBadge}${onlineBadge}<span class="badge">${esc(countryOf(s))}</span><span class="badge">${esc(tr("第 " + s.ordinal + " / " + summits.length + " 站", "Stop " + s.ordinal + " of " + summits.length))}</span></div>
      </div>
      <div class="dc-body">
        <div class="dc-theme">
          <span class="dc-label">${tr("里程碑主题", "Milestone theme")}</span>
          <p>${esc(themeMain)}${themeAlt ? `<span class="en">${esc(themeAlt)}</span>` : ""}</p>
        </div>
        <table class="dc-table">
          <tr><td class="k">${tr("日期", "Dates")}</td><td class="v">${esc(field(s, "dates"))}<small>${esc(fieldAlt(s, "dates"))}</small></td></tr>
          <tr><td class="k">${tr("举办国", "Host country")}</td><td class="v">${esc(countryOf(s))}<small>${esc(LANG === "en" ? s.country : s.countryEn)}</small></td></tr>
          <tr><td class="k">${tr("地点 / 文件", "Venue / document")}</td><td class="v">${esc(field(s, "venue"))}<small>${esc(fieldAlt(s, "venue"))}</small></td></tr>
        </table>
        <div class="dc-outcome">
          <span class="dc-label">${nextLabel}</span>
          <p>${esc(outcomeMain)}${outcomeAlt ? `<span class="en">${esc(outcomeAlt)}</span>` : ""}</p>
        </div>
        <div class="dc-nav">
          <button type="button" data-step="-1" ${activeIndex <= 0 ? "disabled" : ""}><b>${tr("上一站", "PREVIOUS")}</b>${activeIndex > 0 ? esc(summits[activeIndex - 1].year + " · " + cityOf(summits[activeIndex - 1])) : "—"}</button>
          <button type="button" data-step="1" ${activeIndex >= LAST ? "disabled" : ""}><b>${tr("下一站", "NEXT")}</b>${activeIndex < LAST ? esc(summits[activeIndex + 1].year + " · " + cityOf(summits[activeIndex + 1])) : "—"}</button>
        </div>
      </div>`;
  }

  function memberDetailHTML(m) {
    const nameMain = memberName(m);
    const nameAlt = LANG === "en" ? m.name : m.nameEn;
    const groupMain = tr(m.groupName, m.groupNameEn);
    const sinceTxt = m.founding ? tr("首批成员（" + m.since + "）", "First-wave member (" + m.since + ")") : tr(m.since + " 年加入", "Joined in " + m.since);
    const joinIdx = m.joinMilestone;
    const joinS = joinIdx != null ? summits[joinIdx] : null;
    const popZh = m.population >= 10000 ? (m.population / 10000).toFixed(2) + " 亿人" : m.population + " 万人";
    const popEn = (m.population / 100).toFixed(m.population < 1000 ? 1 : 0) + " million";
    const chips = joinS
      ? `<div class="member-hosts"><button class="host-chip" type="button" data-summit="${joinIdx}"><small>${joinS.year}</small>${esc(cityOf(joinS))}</button></div>`
      : `<p class="dc-meta">—</p>`;
    const customNote = LANG === "en" ? m.noteEn : m.noteZh;
    const altNote = LANG === "en" ? m.noteZh : m.noteEn;
    const fallback = tr(
      `${nameMain}于 ${m.since} 年加入区外欧元，属于${groupMain}。`,
      `${nameMain} joined outer euro in ${m.since} and belongs to ${groupMain}.`
    );
    const noteMain = customNote || fallback;
    return `<div class="dc-hero">
        <button class="dc-close" type="button" data-close aria-label="${tr("关闭详情", "Close")}">×</button>
        <div class="dc-ord" aria-hidden="true">${esc(m.id)}</div>
        <div class="dc-eyebrow">${tr("区外欧元成员", "outer euro member")} · ${esc(groupMain)}</div>
        <h2 class="dc-title">${esc(nameMain)}</h2>
        <p class="dc-sub">${esc(nameAlt)}</p>
        <div class="dc-badges"><span class="badge gold">${esc(sinceTxt)}</span><span class="badge">${tr("正式成员", "Member")}</span></div>
      </div>
      <div class="dc-body">
        <table class="dc-table">
          <tr><td class="k">${tr("加入时间", "Joined")}</td><td class="v">${esc(sinceTxt)}</td></tr>
          <tr><td class="k">${tr("所属区域", "Group")}</td><td class="v">${esc(groupMain)}</td></tr>
          <tr><td class="k">${tr("人口（最新）", "Population (latest)")}</td><td class="v">${esc(LANG === "en" ? popEn : popZh)}</td></tr>
          <tr><td class="k">${tr("国土面积", "Area")}</td><td class="v">${m.areaKm2.toLocaleString()} km²</td></tr>
          <tr><td class="k">${tr("首都", "Capital")}</td><td class="v">${esc(LANG === "en" ? m.capitalEn : m.capital)}<small>${esc(LANG === "en" ? m.capital : m.capitalEn)}</small></td></tr>
          <tr><td class="k">${tr("官方语言", "Official language")}</td><td class="v">${esc(LANG === "en" ? m.languageEn : m.language)}</td></tr>
        </table>
        <div class="dc-outcome">
          <span class="dc-label">${tr("加入节点", "Accession milestone")}</span>
          ${chips}
        </div>
        <div class="dc-member-note">${esc(noteMain)}${altNote && customNote ? `<span class="en">${esc(altNote)}</span>` : ""}</div>
        <p class="dc-meta">${tr(
          "地图国界复用本站统一口径：台湾并入中国。微型成员以示意圆面表示。人口为世行 WDI 最新估计值。",
          "Map boundaries follow the site convention: Taiwan is included in China. Micro-states are drawn as schematic discs. Population is the latest World Bank WDI estimate."
        )}</p>
      </div>`;
  }

  function renderDetail() {
    if (!currentDetail) return;
    if (currentDetail.type === "summit") {
      const s = summits[currentDetail.idx];
      if (!s) return;
      els.detailCard.innerHTML = summitDetailHTML(s);
    } else {
      const m = memberById[currentDetail.id];
      if (!m) return;
      els.detailCard.innerHTML = memberDetailHTML(m);
    }
  }

  function showDetailCard() {
    detailOpen = true;
    els.detailCard.classList.add("open");
    els.detailCard.setAttribute("aria-hidden", "false");
    els.detailCard.scrollTop = 0;
    updateLabels();
  }

  function clearDetailState() {
    currentDetail = null;
    detailOpen = false;
    selectedMember = null;
    els.detailCard.classList.remove("open");
    els.detailCard.setAttribute("aria-hidden", "true");
    updateMemberActive();
  }

  function openSummitDetail(idx) {
    currentDetail = { type: "summit", idx };
    selectedMember = null;
    updateMemberActive();
    renderDetail();
    showDetailCard();
  }

  function selectSummit(idx, opts) {
    opts = opts || {};
    stopPlay();
    applyActive(idx, { fly: false, keepHash: true, scroll: true, skipDetail: true, silent: true });
    openSummitDetail(activeIndex);
    if (opts.fly !== false) flyToSummit(activeIndex, opts.zoom);
    writeHash();
    if (isMobile && sidebarOpen) setSidebar(false);
  }

  function openMember(id, opts) {
    opts = opts || {};
    const m = memberById[id];
    if (!m) return;
    if (!opts.fromPlay) stopPlay();
    currentDetail = { type: "member", id };
    selectedMember = id;
    renderDetail();
    showDetailCard();
    highlightMember(m);
    updateMemberActive();
    updateListActive(false);
    if (opts.fly !== false && map) flyToMember(m);
    writeHash();
    if (isMobile && opts.fromList) setSidebar(false);
  }

  function closeDetail() {
    const wasMember = currentDetail && currentDetail.type === "member";
    clearDetailState();
    if (wasMember) highlightHostCountry();
    updateLabels();
    writeHash();
  }

  // 时间轴 / 播放改变当前站点：不打开详情，但若详情已开则跟随更新
  function applyActive(idx, opts) {
    opts = opts || {};
    activeIndex = clamp(idx, 0, LAST);
    if (currentDetail && currentDetail.type === "member") {
      currentDetail = null;
      detailOpen = false;
      selectedMember = null;
      els.detailCard.classList.remove("open");
      els.detailCard.setAttribute("aria-hidden", "true");
      updateMemberActive();
    }
    if (currentDetail && currentDetail.type === "summit") {
      currentDetail.idx = activeIndex;
      if (!opts.skipDetail) renderDetail();
    }
    if (opts.clearMember !== false) selectedMember = null;
    syncMapToActive();
    updateTimelineUI();
    updateListActive(!!opts.scroll);
    updateDataNote();
    updateLabels();
    if (!opts.keepHash) writeHash();
  }

  function updateDataNote() {
    const s = summits[activeIndex];
    if (!s) return;
    els.dataNote.textContent = tr(
      `第 ${s.ordinal} 站 · ${s.year} ${s.city} ｜ ${members.length} 个区外欧元成员 · ${summits.length} 个里程碑 ｜ 国界按本站统一口径（台湾并入中国）`,
      `Stop ${s.ordinal} · ${s.year} ${s.cityEn}  |  ${members.length} outer euro members · ${summits.length} milestones  |  Site boundary convention (Taiwan in China)`
    );
  }

  // ── 侧栏开合 ──
  function setSidebar(open, opts) {
    opts = opts || {};
    sidebarOpen = !!open;
    els.sidePanel.classList.toggle("collapsed", !sidebarOpen);
    document.body.classList.toggle("panel-collapsed", !sidebarOpen);
    els.panelOpen.classList.toggle("show", !sidebarOpen);
    els.drawerHandle.setAttribute("aria-expanded", String(sidebarOpen));
    els.panelOpen.setAttribute("aria-expanded", String(sidebarOpen));
    els.panelOpen.innerHTML = ICON_LIST + `<span>${isMobile ? tr("成员档案", "Atlas") : tr("展开成员档案", "Open atlas")}</span>`;
    if (!opts.silent) updateLabels();
  }

  function bindChrome() {
    els.drawerHandle.addEventListener("click", () => setSidebar(false));
    els.panelOpen.addEventListener("click", () => setSidebar(true));
    els.optsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleOpts();
    });
    document.addEventListener("click", (e) => {
      if (els.optsPanel.classList.contains("open") && !els.optsPanel.contains(e.target) && !els.optsBtn.contains(e.target)) toggleOpts(false);
    });
    els.resetBtn.addEventListener("click", resetView);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.optsPanel.classList.contains("open")) {
          toggleOpts(false);
          return;
        }
        if (detailOpen) {
          closeDetail();
          return;
        }
        const ae = document.activeElement;
        if (isMobile && sidebarOpen && (!ae || !["INPUT", "TEXTAREA"].includes(ae.tagName))) setSidebar(false);
      }
      const ae = document.activeElement;
      if (ae && ["INPUT", "TEXTAREA"].includes(ae.tagName)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stopPlay();
        stepSummit(activeIndex - 1, { fly: true });
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stopPlay();
        stepSummit(activeIndex + 1, { fly: true });
      }
    });
    // 详情卡事件委托
    els.detailCard.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) {
        closeDetail();
        return;
      }
      const chip = e.target.closest("[data-summit]");
      if (chip) {
        selectSummit(Number(chip.getAttribute("data-summit")), { fly: true });
        return;
      }
      const step = e.target.closest("[data-step]");
      if (step && !step.disabled) {
        stopPlay();
        stepSummit(activeIndex + Number(step.getAttribute("data-step")), { fly: true });
      }
    });
    // 地图 DOM 标注点击
    els.labels.addEventListener("click", (e) => {
      const hl = e.target.closest(".host-lbl");
      if (hl) {
        selectSummit(Number(hl.getAttribute("data-idx")), { fly: true });
        return;
      }
      const ml = e.target.closest(".mem-lbl");
      if (ml) openMember(ml.getAttribute("data-member"), { fly: true });
    });
  }

  // ── 地图初始化 ──
  function initMap() {
    const emptyFC = { type: "FeatureCollection", features: [] };
    const style = {
      version: 8,
      sources: {
        countries: { type: "geojson", data: geo },
        graticule: { type: "geojson", data: grat },
        routes: { type: "geojson", data: buildRoutes() },
        activeRoute: { type: "geojson", data: activeRouteFC() },
        hosts: { type: "geojson", data: buildHosts() },
      },
      layers: [
        { id: "background", type: "background", paint: { "background-color": "#06111e" } },
        {
          id: "graticule",
          type: "line",
          source: "graticule",
          paint: { "line-color": "#3a6285", "line-width": 0.55, "line-opacity": 0.32 },
        },
        {
          id: "country-fill",
          type: "fill",
          source: "countries",
          paint: { "fill-color": fillColorExpr(), "fill-opacity": fillOpacityExpr() },
        },
        {
          id: "country-line",
          type: "line",
          source: "countries",
          paint: { "line-color": "#7ba2c2", "line-width": 0.55, "line-opacity": 0.38 },
        },
        {
          id: "country-outline",
          type: "line",
          source: "countries",
          paint: {
            "line-color": ["case", ["boolean", ["feature-state", "active"], false], "#ffd68a", "#d3e8f7"],
            "line-width": [
              "case",
              ["boolean", ["feature-state", "active"], false],
              2.2,
              ["boolean", ["feature-state", "hover"], false],
              1.25,
              0,
            ],
            "line-opacity": [
              "case",
              ["boolean", ["feature-state", "active"], false],
              0.98,
              ["boolean", ["feature-state", "hover"], false],
              0.8,
              0,
            ],
          },
        },
        {
          id: "routes-all",
          type: "line",
          source: "routes",
          filter: ["<", ["get", "to"], activeIndex],
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": "#e8b45c",
            "line-width": ["interpolate", ["linear"], ["zoom"], 0, 0.9, 3, 1.35, 6, 1.9],
            "line-opacity": 0.28,
            "line-dasharray": [2, 2.4],
          },
        },
        {
          id: "active-route-glow",
          type: "line",
          source: "activeRoute",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": "#ffd68a",
            "line-width": ["interpolate", ["linear"], ["zoom"], 0, 6, 3, 9, 6, 12],
            "line-opacity": 0.2,
            "line-blur": 4,
          },
        },
        {
          id: "active-route",
          type: "line",
          source: "activeRoute",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: {
            "line-color": "#ffe1a3",
            "line-width": ["interpolate", ["linear"], ["zoom"], 0, 1.7, 3, 2.6, 6, 3.6],
            "line-opacity": 0.96,
            "line-dasharray": [0, 4, 3],
          },
        },
        {
          id: "host-future",
          type: "circle",
          source: "hosts",
          filter: ["all", [">", ["get", "idx"], activeIndex], ["==", ["get", "upcoming"], 0]],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 3.2, 3, 4.2, 6, 5.5],
            "circle-color": "#0b1b2c",
            "circle-opacity": 0.55,
            "circle-stroke-color": "#9bb5cc",
            "circle-stroke-width": 1.1,
            "circle-stroke-opacity": 0.58,
          },
        },
        {
          id: "host-past-glow",
          type: "circle",
          source: "hosts",
          filter: ["all", ["<=", ["get", "idx"], activeIndex], ["!=", ["get", "idx"], activeIndex]],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 6, 3, 9, 6, 12],
            "circle-color": "#e8b45c",
            "circle-opacity": 0.14,
            "circle-blur": 0.85,
          },
        },
        {
          id: "host-past",
          type: "circle",
          source: "hosts",
          filter: ["all", ["<=", ["get", "idx"], activeIndex], ["!=", ["get", "idx"], activeIndex]],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 3.1, 3, 4.3, 6, 5.8],
            "circle-color": "#0b1b2c",
            "circle-opacity": 0.96,
            "circle-stroke-color": "#e8b45c",
            "circle-stroke-width": 1.55,
            "circle-stroke-opacity": 0.95,
          },
        },
        {
          id: "host-upcoming",
          type: "circle",
          source: "hosts",
          filter: ["all", ["==", ["get", "upcoming"], 1], ["!=", ["get", "idx"], activeIndex]],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 4, 3, 5.4, 6, 7],
            "circle-color": "#0b1b2c",
            "circle-opacity": 0.8,
            "circle-stroke-color": "#63c7d4",
            "circle-stroke-width": 1.7,
            "circle-stroke-opacity": 0.9,
          },
        },
        {
          id: "host-active-halo",
          type: "circle",
          source: "hosts",
          filter: ["==", ["get", "idx"], activeIndex],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 15, 3, 23, 6, 33],
            "circle-color": "#ffd68a",
            "circle-opacity": 0.18,
            "circle-blur": 0.75,
          },
        },
        {
          id: "host-active-ring",
          type: "circle",
          source: "hosts",
          filter: ["==", ["get", "idx"], activeIndex],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 8.2, 3, 10.8, 6, 14],
            "circle-color": "rgba(0,0,0,0)",
            "circle-stroke-color": "#ffe1a3",
            "circle-stroke-width": 1.7,
            "circle-stroke-opacity": 0.95,
          },
        },
        {
          id: "host-active-core",
          type: "circle",
          source: "hosts",
          filter: ["==", ["get", "idx"], activeIndex],
          paint: {
            "circle-radius": ["interpolate", ["linear"], ["zoom"], 0, 4.4, 3, 5.6, 6, 7.4],
            "circle-color": "#fff4d9",
            "circle-stroke-color": "#e8b45c",
            "circle-stroke-width": 2.1,
          },
        },
        {
          id: "host-hit",
          type: "circle",
          source: "hosts",
          paint: { "circle-radius": 16, "circle-color": "rgba(0,0,0,0.001)", "circle-opacity": 1 },
        },
      ],
    };

    map = new maplibregl.Map({
      container: "map",
      style,
      center: WORLD_CENTER,
      zoom: WORLD_ZOOM,
      minZoom: isMobile ? 0.2 : 0.85,
      maxZoom: 9,
      renderWorldCopies: true,
      attributionControl: false,
      padding: isMobile ? { top: 0, left: 0, right: 0, bottom: 0 } : { top: 0, left: sidebarOpen ? 356 : 0, right: 0, bottom: 0 },
      fadeDuration: 150,
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: true, visualizePitch: false }), "bottom-right");
    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
        customAttribution: tr("国界：Natural Earth 110m · PlanetGIS 统一口径", "Boundaries: Natural Earth 110m · PlanetGIS convention"),
      }),
      "bottom-right"
    );
    window.__map = map;

    map.on("load", () => {
      applyLayerVisibility();
      syncMapToActive();
      updateLabels();
      if (initialMemberId && memberById[initialMemberId]) openMember(initialMemberId, { fly: false });
      if (!REDUCED) startDash();
    });

    map.on("mousemove", onMapHover);
    map.on("mouseout", clearHover);
    map.on("click", onMapClick);
    map.on("move", requestLabels);
    map.on("zoom", requestLabels);
    map.on("resize", requestLabels);
    map.on("dragstart", clearHover);
  }

  // ── 线条流动动画 ──
  const DASH_SEQ = [
    [0, 4, 3],
    [0.5, 4, 2.5],
    [1, 4, 2],
    [1.5, 4, 1.5],
    [2, 4, 1],
    [2.5, 4, 0.5],
    [3, 4, 0],
    [0, 0.5, 3, 3.5],
    [0, 1, 3, 3],
    [0, 1.5, 3, 2.5],
    [0, 2, 3, 2],
    [0, 2.5, 3, 1.5],
    [0, 3, 3, 1],
    [0, 3.5, 3, 0.5],
  ];
  function startDash() {
    if (dashTimer) return;
    dashTimer = setInterval(() => {
      if (!map || !map.getLayer("active-route")) return;
      dashStep = (dashStep + 1) % DASH_SEQ.length;
      map.setPaintProperty("active-route", "line-dasharray", DASH_SEQ[dashStep]);
    }, 95);
  }

  // ── 悬停与提示 ──
  function setHoverState(id, state) {
    try {
      map.setFeatureState({ source: "countries", id }, state);
    } catch (e) {
      /* noop */
    }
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
  function hideTip() {
    els.hoverTip.style.display = "none";
  }
  function clearHover() {
    hideTip();
    if (hoverCountryId != null) {
      setHoverState(hoverCountryId, { hover: false });
      hoverCountryId = null;
    }
    if (map) map.getCanvas().style.cursor = "";
  }
  function hostTooltip(s) {
    const status = s.upcoming ? tr("待观察", "Pending") : s.online ? tr("线上举行", "Virtual") : tr("已达成", "Reached");
    return `<b>${s.year} · ${esc(cityOf(s))}</b><small>${tr("第 " + s.ordinal + " 站 · ", "Milestone " + s.ordinal + " · ")}${status}</small><span class="ht-hint">${tr("点击查看里程碑档案", "Click for the milestone dossier")}</span>`;
  }
  function countryTooltip(p) {
    const name = LANG === "en" ? p.name : p.name_zh || p.name;
    if (p.eu === 1) {
      const sub = [
        tr(p.regionName, p.regionNameEn),
        p.joinYear ? tr(p.joinYear + " 年加入", "Joined " + p.joinYear) : "",
      ]
        .filter(Boolean)
        .join(" · ");
      return `<b>${esc(name)}</b><small>${esc(sub)}</small><span class="ht-hint">${tr("点击查看成员档案", "Click for the member dossier")}</span>`;
    }
    if (p.eu === 2) {
      return `<b>${esc(name)}</b><small>${tr("ERM II · 保留本币", "ERM II · keeps the krone")}</small><span class="ht-hint">${tr("点击查看成员档案", "Click for the member dossier")}</span>`;
    }
    if (p.eu === 3) {
      return `<b>${esc(name)}</b><small>${tr("欧元区正式成员 · 本图主角是区外使用", "Euro-area member · this map covers users outside it")}</small><span class="ht-hint">${tr("点击查看成员档案", "Click for the member dossier")}</span>`;
    }
    return `<b>${esc(name)}</b><small>${tr("非" + "区外欧元" + "成员", "Not a " + "outer euro" + " member")}</small>`;
  }

  function onMapHover(e) {
    if (!map || !map.isStyleLoaded()) return;
    const hs = map.queryRenderedFeatures(e.point, { layers: ["host-hit"] });
    if (hs.length) {
      const idx = Number(hs[0].properties.idx);
      if (hoverCountryId != null) {
        setHoverState(hoverCountryId, { hover: false });
        hoverCountryId = null;
      }
      map.getCanvas().style.cursor = "pointer";
      showTip(hostTooltip(summits[idx]), e.originalEvent.clientX, e.originalEvent.clientY);
      return;
    }
    const fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
    if (!fs.length) {
      clearHover();
      return;
    }
    const f = fs[0];
    const p = f.properties;
    if (hoverCountryId !== f.id) {
      if (hoverCountryId != null) setHoverState(hoverCountryId, { hover: false });
      hoverCountryId = f.id;
      setHoverState(hoverCountryId, { hover: true });
    }
    map.getCanvas().style.cursor = p.eu ? "pointer" : "";
    showTip(countryTooltip(p), e.originalEvent.clientX, e.originalEvent.clientY);
  }

  function onMapClick(e) {
    if (!map || !map.isStyleLoaded()) return;
    if (els.optsPanel.classList.contains("open")) toggleOpts(false);
    const hs = map.queryRenderedFeatures(e.point, { layers: ["host-hit"] });
    if (hs.length) {
      selectSummit(Number(hs[0].properties.idx), { fly: true });
      return;
    }
    const fs = map.queryRenderedFeatures(e.point, { layers: ["country-fill"] });
    if (fs.length) {
      const p = fs[0].properties;
      if (p.eu === 1 && memberById[p.a2]) {
        openMember(p.a2, { fly: true });
        return;
      }
      if ((p.eu === 2 || p.eu === 3) && memberById[p.a2]) {
        openMember(p.a2, { fly: true });
        return;
      }
    }
    if (detailOpen) closeDetail();
  }

  // ── 地图标注（DOM，碰撞避让，不依赖 glyph 字体服务） ──
  function requestLabels() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      updateLabels();
    });
  }
  function insideGrid(grid, x, y, dist) {
    const gx = Math.floor(x / dist);
    const gy = Math.floor(y / dist);
    for (let ax = gx - 1; ax <= gx + 1; ax++) {
      for (let ay = gy - 1; ay <= gy + 1; ay++) {
        const bucket = grid[ax + "," + ay];
        if (!bucket) continue;
        for (const q of bucket) {
          const dx = q[0] - x;
          const dy = q[1] - y;
          if (dx * dx + dy * dy < dist * dist) return true;
        }
      }
    }
    return false;
  }
  function addToGrid(grid, x, y, dist) {
    const key = Math.floor(x / dist) + "," + Math.floor(y / dist);
    (grid[key] = grid[key] || []).push([x, y]);
  }

  function updateLabels() {
    if (!els.labels) return;
    if (!map || !DATA || !layersOn.labels) {
      els.labels.innerHTML = "";
      return;
    }
    const w = map.getCanvas().clientWidth;
    const h = map.getCanvas().clientHeight;
    const z = map.getZoom();
    const left = isMobile ? 8 : (sidebarOpen ? 352 : 12);
    let right = w - 12;
    let bottom = h - (isMobile ? 94 : 104);
    const top = isMobile ? 58 : 68;
    if (detailOpen) {
      if (isMobile) {
        right = w - 8;
        bottom = Math.max(150, h * 0.48);
      } else {
        right = w - 388;
      }
    }
    if (right - left < 160) right = left + 160;

    const cands = [];
    summits.forEach((s, i) => {
      const rank = i === activeIndex ? 0 : s.upcoming ? 1 : 2 + (LAST - i) * 0.04;
      for (let k = -1; k <= 1; k++) {
        const p = map.project([s.lon + k * 360, s.lat]);
        if (p.x >= left + 26 && p.x <= right - 26 && p.y >= top + 26 && p.y <= bottom - 6) {
          cands.push({ kind: "host", i, x: p.x, y: p.y, rank, dist: isMobile ? 62 : 78 });
        }
      }
    });
    if (z >= 3.2) {
      members.forEach((m, mi) => {
        if (!m.iso2 || m.id === "EU" || m.id === "AU-ORG") return;
        for (let k = -1; k <= 1; k++) {
          const p = map.project([m.center[0] + k * 360, m.center[1]]);
          if (p.x >= left + 18 && p.x <= right - 18 && p.y >= top + 12 && p.y <= bottom - 4) {
            cands.push({ kind: "member", m, x: p.x, y: p.y, rank: 20 + mi, dist: isMobile ? 56 : 70 });
          }
        }
      });
    }
    cands.sort((a, b) => a.rank - b.rank || (b.kind === "host") - (a.kind === "host"));
    const grid = {};
    let html = "";
    let nHost = 0;
    let nMem = 0;
    const maxHost = isMobile ? 8 : 16;
    const maxMem = isMobile ? 8 : 18;
    for (const c of cands) {
      // 以当前候选的避让半径做碰撞检测，重叠的标签直接跳过（放大后会自然显现）
      const probeDist = c.kind === "host" && c.i === activeIndex ? c.dist * 0.92 : c.dist;
      if (insideGrid(grid, c.x, c.y, probeDist)) continue;
      if (c.kind === "host" && nHost >= maxHost) continue;
      if (c.kind === "member" && nMem >= maxMem) continue;
      addToGrid(grid, c.x, c.y, probeDist);
      if (c.kind === "host") {
        const s = summits[c.i];
        const cls = "host-lbl" + (c.i === activeIndex ? " active" : "") + (s.upcoming ? " upcoming" : "");
        html += `<div class="${cls}" data-idx="${c.i}" style="left:${c.x.toFixed(1)}px;top:${c.y.toFixed(1)}px"><span class="yr">${s.year}</span><span>${esc(cityOf(s))}</span>${s.online ? `<span class="st">${tr("线上", "Virtual")}</span>` : ""}</div>`;
        nHost++;
      } else {
        const m = c.m;
        html += `<div class="mem-lbl" data-member="${esc(m.id)}" style="left:${c.x.toFixed(1)}px;top:${c.y.toFixed(1)}px;--c:${m.color}"><i></i><span>${esc(memberName(m))}</span></div>`;
        nMem++;
      }
    }
    els.labels.innerHTML = html;
  }

  // ── URL hash ──
  function parseHash() {
    const out = {};
    String(location.hash || "")
      .replace(/^#/, "")
      .split("&")
      .forEach((kv) => {
        const i = kv.indexOf("=");
        if (i > 0) {
          const k = kv.slice(0, i);
          const v = kv.slice(i + 1);
          try {
            out[k] = decodeURIComponent(v);
          } catch (e) {
            out[k] = v;
          }
        }
      });
    return out;
  }
  function readHash() {
    const h = parseHash();
    if (h.s != null && h.s !== "") {
      const n = parseInt(h.s, 10);
      if (Number.isFinite(n)) activeIndex = clamp(n, 0, LAST);
    }
    if (h.mode === "count" || h.mode === "region") mode = h.mode;
    if (h.tab === "members" || h.tab === "summits") tab = h.tab;
    if (h.m) initialMemberId = h.m;
    if (h.layers) {
      const off = h.layers.split(",");
      if (off.includes("routes")) layersOn.routes = false;
      if (off.includes("hosts")) layersOn.hosts = false;
      if (off.includes("labels")) layersOn.labels = false;
      if (off.includes("graticule")) layersOn.graticule = false;
    }
  }
  function writeHash() {
    if (!DATA) return;
    const parts = ["s=" + activeIndex];
    if (mode !== "region") parts.push("mode=" + mode);
    if (tab !== "summits") parts.push("tab=" + tab);
    if (currentDetail && currentDetail.type === "member") parts.push("m=" + encodeURIComponent(currentDetail.id));
    const offLayers = ["routes", "hosts", "labels", "graticule"].filter((k) => !layersOn[k]);
    if (offLayers.length) parts.push("layers=" + offLayers.join(","));
    const hash = "#" + parts.join("&");
    try {
      history.replaceState(null, "", hash);
    } catch (e) {
      location.hash = hash;
    }
  }

  // ── 启动 ──
  function boot() {
    Promise.all([
      fetch("data/euro-outside.json").then((r) => {
        if (!r.ok) throw new Error("euro-outside.json " + r.status);
        return r.json();
      }),
      fetch("data/countries.geojson").then((r) => {
        if (!r.ok) throw new Error("countries.geojson " + r.status);
        return r.json();
      }),
      fetch("data/graticule.geojson").then((r) => {
        if (!r.ok) throw new Error("graticule.geojson " + r.status);
        return r.json();
      }),
    ])
      .then((res) => {
        DATA = res[0];
        geo = res[1];
        grat = res[2];
        normalizeData();
        readHash();
        renderSideShell();
        renderTimeline();
        renderOptsPanel();
        bindChrome();
        setSidebar(!isMobile, { silent: true });
        setTab(tab === "members" ? "members" : "summits", { silent: true });
        // 初始化阶段不重写 hash，保留用户进入时的 #s=/#m=/layers= 深链
        syncUIOnly();
        initMap();
      })
      .catch((err) => {
        console.error("[euro-outside-eurozone] load failed", err);
        els.sideContent.innerHTML = `<div class="brand-line">Euro Beyond the Euro Area</div><h1 class="side-title">${tr("数据加载失败", "Failed to load data")}</h1><p class="side-sub">${tr("请检查网络后刷新页面重试。", "Please check your connection and refresh.")}</p>`;
        document.getElementById("timeline").style.display = "none";
      });
  }

  function syncUIOnly() {
    // 首次渲染：不依赖地图实例的界面同步（active 类、时间轴、数据条、成员按钮）
    renderTabBody();
    updateTimelineUI();
    updateListActive(false);
    updateDataNote();
    updateMemberActive();
  }

  boot();
})();
