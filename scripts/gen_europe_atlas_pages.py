#!/usr/bin/env python3
"""从 eu-members 模板精确替换生成三张欧洲专题互动地图页面。

每张替换带命中次数校验，任一处不匹配即中止，不产生半吊子文件。
"""
from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public/maps/eu-members"
OUT = ROOT / "public/maps"

HTML = (SRC / "index.html").read_text(encoding="utf-8")
CSS = (SRC / "css/style.v1.css").read_text(encoding="utf-8")
JS = (SRC / "js/app.v1.js").read_text(encoding="utf-8")


def rep(text: str, old: str, new: str, count: int = 1, label: str = "") -> str:
    found = text.count(old)
    if found != count:
        raise SystemExit(f"REPLACE FAIL [{label}]: expected {count}, found {found}\n  old={old[:160]!r}")
    return text.replace(old, new)


DEFAULT_LINKS = """<a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("四重身份总览", "Four overlays")}</a>
          <a href="${langPath("/maps/eu-members")}" target="_top">${tr("欧盟", "EU")}</a>
          <a href="${langPath("/maps/nato-members")}" target="_top">${tr("北约", "NATO")}</a>
          <a href="${langPath("/maps/schengen-area")}" target="_top">${tr("申根", "Schengen")}</a>
          <a href="${langPath("/maps/eurozone")}" target="_top">${tr("欧元区", "Euro")}</a>
          <a href="${langPath("/maps/{slug}")}" target="_top">${tr("作品介绍", "About")}</a>"""


def build_page(cfg: dict) -> None:
    cfg = dict(cfg)
    cfg.setdefault("founding_label_zh", "首批 + 后续加入")
    cfg.setdefault("founding_label_en", "first + later")
    cfg.setdefault("side_links", DEFAULT_LINKS)
    cfg.setdefault("member_unit_zh", "个成员")
    cfg.setdefault("member_unit_en", "members")
    cfg.setdefault("tab_members_zh", "成员名录")
    cfg.setdefault("tab_members_en", "Members")
    cfg.setdefault("member_eyebrow_zh", cfg["short"] + "成员")
    cfg.setdefault("member_eyebrow_en", cfg["short_en"] + " member")
    slug = cfg["slug"]
    out = OUT / slug
    (out / "css").mkdir(parents=True, exist_ok=True)
    (out / "js").mkdir(parents=True, exist_ok=True)

    # ── index.html ──
    h = HTML
    h = rep(h, "<title>欧盟成员国分布图 · 1957—2020 一体化进程与二十七国版图</title>",
            f"<title>{cfg['title']}</title>", label="html-title")
    h = rep(h, '<meta name="description" content="一张可以按时间轴播放的欧盟成员国互动地图：从 1957 年罗马条约到 2020 年英国脱欧，10 个一体化里程碑串起二十七国版图；点国家看入盟时间、人口、面积与首都，切人口规模看成员国量级。" />',
            f'<meta name="description" content="{cfg["desc"]}" />', label="html-desc")
    h = rep(h, '<meta name="keywords" content="欧盟,欧盟成员国,欧洲联盟,欧盟地图,欧盟版图,入盟时间,欧洲一体化,罗马条约,英国脱欧,互动地图,欧洲地理" />',
            f'<meta name="keywords" content="{cfg["keywords"]}" />', label="html-kw")
    h = rep(h, 'aria-label="展开成员国档案"', 'aria-label="展开成员档案"', label="html-aria-open")
    h = rep(h, '<aside class="side-panel" id="side-panel" aria-label="欧盟成员国档案">',
            f'<aside class="side-panel" id="side-panel" aria-label="{cfg["short"]}档案">', label="html-aria-side")
    h = rep(h, 'aria-label="回到欧洲视角" title="回到欧洲视角"',
            f'aria-label="回到默认视角" title="回到默认视角"', label="html-aria-reset")
    h = rep(h, '<div class="timeline" id="timeline" role="group" aria-label="欧盟一体化进程时间轴"></div>',
            f'<div class="timeline" id="timeline" role="group" aria-label="{cfg["short"]}进程时间轴"></div>', label="html-tl")
    h = rep(h, '<aside class="detail-card" id="detail-card" role="dialog" aria-label="成员国与里程碑档案" aria-hidden="true"></aside>',
            '<aside class="detail-card" id="detail-card" role="dialog" aria-label="成员与里程碑档案" aria-hidden="true"></aside>', label="html-dc")
    h = rep(h, '<link rel="canonical" href="https://planetgis.cn/maps/eu-members" />',
            f'<link rel="canonical" href="https://planetgis.cn/maps/{slug}" />', label="html-canonical")
    (out / "index.html").write_text(h, encoding="utf-8")

    # ── css/style.v1.css ──
    (out / "css/style.v1.css").write_text(CSS, encoding="utf-8")

    # ── js/app.v1.js ──
    j = JS
    j = rep(j, """/* 欧盟成员国分布图 · 互动逻辑
   主题：1957 罗马《欧洲经济共同体条约》→ 2020 英国脱欧，10 个一体化里程碑 + 27 个现任成员国分布。
   互动：时间轴回放 / 里程碑接力金线 / 举办地节点 / 加入批次与人口规模双着色 / 里程碑与成员国档案卡。
   口径：计 27 个现任成员国；英国 1973—2020 为成员，单列为前成员国、不进名录。人口为世行 WDI 最新估计值。
   合规：国界沿用本站统一底图（台湾并入中国）；马耳他以微型示意圆面表示；双语自带，不依赖 map-i18n。 */""",
            f"""/* {cfg['short']} · 互动逻辑
   主题：{cfg['js_head']}
   互动：时间轴回放 / 里程碑接力金线 / 举办地节点 / 加入分组与人口规模双着色 / 里程碑与成员档案卡。
   口径：{cfg['js_basis']}
   合规：国界沿用本站统一底图（台湾并入中国）；微型成员补示意圆面；双语自带，不依赖 map-i18n。 */""",
            label="js-head")

    j = rep(j, "  const WORLD_CENTER = isMobile ? [14, 51] : [14, 51];\n  const WORLD_ZOOM = isMobile ? 3.3 : 4.05;",
            f"  const WORLD_CENTER = isMobile ? {cfg['center_m']} : {cfg['center']};\n  const WORLD_ZOOM = isMobile ? {cfg['zoom_m']} : {cfg['zoom']};",
            label="js-view")
    j = rep(j, '    const latest = summits.findIndex((s) => s.id === "london-exit-2020");\n    activeIndex = latest >= 0 ? latest : Math.max(0, LAST);',
            '    activeIndex = LAST;', label="js-latest")
    j = rep(j, '    const countryCount = members.filter((m) => m.since === 1957).length;',
            '    const countryCount = members.filter((m) => m.founding).length;', label="js-founding")
    j = rep(j, """      <div class="brand-line">EU Member Atlas <i>1957 — 2020</i></div>
      <h1 class="side-title">${tr("欧盟成员国<em>分布地图</em>", "EU <em>Member Atlas</em>")}</h1>
      <p class="side-sub">${tr(
        "从 1957 年罗马的《欧共体条约》，到 2020 年英国脱欧生效。十站关键节点串起二十七国从六国创始到七轮扩容的进程；点开任意国家，看它的入盟时间、人口与地理底色。",
        "From the 1957 Treaties of Rome to Brexit in 2020. Ten milestones trace twenty-seven members from six founders through seven enlargement rounds; open any country for its accession year, population and geographic setting."
      )}</p>
      <div class="side-stats">
        <div class="side-stat"><b>${held}</b><span>${tr("个里程碑", "milestones")}</span></div>
        <div class="side-stat"><b>${members.length}</b><span>${tr("个成员国", "member states")}</span></div>
        <div class="side-stat"><b>${countryCount}<small>+${orgCount}</small></b><span>${tr("创始国 + 后续加入", "founding + later")}</span></div>
      </div>""",
            f"""      <div class="brand-line">{cfg['brand_en']} <i>{cfg['years']}</i></div>
      <h1 class="side-title">${cfg['side_title']}</h1>
      <p class="side-sub">${cfg['side_sub']}</p>
      <div class="side-stats">
        <div class="side-stat"><b>${{held}}</b><span>${{tr("个里程碑", "milestones")}}</span></div>
        <div class="side-stat"><b>${{members.length}}</b><span>${{tr("{cfg['member_unit_zh']}", "{cfg['member_unit_en']}")}}</span></div>
        <div class="side-stat"><b>${{countryCount}}<small>+${{orgCount}}</small></b><span>${{tr("{cfg['founding_label_zh']}", "{cfg['founding_label_en']}")}}</span></div>
      </div>""", label="js-side-shell")
    j = rep(j, 'placeholder="${tr("搜索国家 / 里程碑 / 年份 / 首都", "Search country / milestone / year / capital")}"',
            'placeholder="${tr("搜索国家 / 里程碑 / 年份 / 首都", "Search country / milestone / year / capital")}"',
            label="js-placeholder")
    j = rep(j, '<button class="side-tab" type="button" role="tab" data-tab="summits">${tr("一体化进程", "Milestones")}<span class="n">${scheduled}</span></button>',
            '<button class="side-tab" type="button" role="tab" data-tab="summits">${tr("加入进程", "Milestones")}<span class="n">${scheduled}</span></button>',
            label="js-tab1")
    j = rep(j, '<button class="side-tab" type="button" role="tab" data-tab="members">${tr("成员国", "Members")}<span class="n">${members.length}</span></button>',
            f'<button class="side-tab" type="button" role="tab" data-tab="members">${{tr("{cfg["tab_members_zh"]}", "{cfg["tab_members_en"]}")}}<span class="n">${{members.length}}</span></button>',
            label="js-tab2")
    j = rep(j, """    if (p.eu === 1) {
      const sub = [
        tr(p.regionName, p.regionNameEn),
        tr("欧盟成员国", "EU member state"),
        p.joinYear ? tr(p.joinYear + " 年加入", "Joined " + p.joinYear) : "",
      ]
        .filter(Boolean)
        .join(" · ");
      return `<b>${esc(name)}</b><small>${esc(sub)}</small><span class="ht-hint">${tr("点击查看成员国档案", "Click for the member dossier")}</span>`;
    }""",
            """    if (p.eu === 1) {
      const sub = [
        tr(p.regionName, p.regionNameEn),
        p.joinYear ? tr(p.joinYear + " 年加入", "Joined " + p.joinYear) : "",
      ]
        .filter(Boolean)
        .join(" · ");
      return `<b>${esc(name)}</b><small>${esc(sub)}</small><span class="ht-hint">${tr("点击查看成员档案", "Click for the member dossier")}</span>`;
    }""", label="js-tooltip-eu1")
    j = rep(j, """        <p><b>${tr("数据口径", "Basis")}</b>：${tr(
          `截至 ${meta.asOf || "2026-12-19"}：1957—2020 共 ${held} 个一体化里程碑，${members.length} 个现任成员国。2004 年十国东扩为最大一轮，2020 年英国脱欧后回到二十七国。`,
          `As of ${meta.asOf || "2026-12-19"}: ${held} integration milestones from 1957 to 2020 and ${members.length} current member states. Ten states joined in 2004, the largest round; Brexit returned the count to twenty-seven in 2020.`
        )}</p>
        <p>${tr(
          "国界沿用本站统一底图（台湾并入中国）。英国 1973—2020 为成员，脱欧后单列为前成员国；马耳他在 110m 底图中无面，以微型示意圆面表示。不加载第三方瓦片底图。",
          "Boundaries follow the site's unified base map (Taiwan included in China). The UK was a member from 1973 to 2020 and appears as a former member after Brexit; Malta is drawn as a small schematic disc. No third-party tile basemap is loaded."
        )}</p>
        <div class="side-links">
          <a href="/learn/eu-members-geography" target="_top">${tr("知识解读", "Geo notes")}</a>
          <a href="${langPath("/maps/eu-members")}" target="_top">${tr("作品介绍", "About")}</a>
          <a href="${langPath("/maps")}" target="_top">${tr("全部地图", "All maps")}</a>
        </div>""",
            f"""        <p><b>${{tr("数据口径", "Basis")}}</b>：${{tr(
          `{cfg['basis_zh']}`,
          `{cfg['basis_en']}`
        )}}</p>
        <p>${{tr(
          "国界沿用本站统一底图（台湾并入中国）。微型成员在 110m 底图中无面，以微型示意圆面表示。不加载第三方瓦片底图。",
          "Boundaries follow the site's unified base map (Taiwan included in China). Micro-states without a 110m polygon are drawn as small schematic discs. No third-party tile basemap is loaded."
        )}}</p>
        <div class="side-links">
          {cfg['side_links'].replace('{slug}', slug)}
        </div>""", label="js-side-foot")

    j = rep(j, '${tr("加入批次", "Entry batch")}',
            f'${{tr("{cfg["mode_label_zh"]}", "{cfg["mode_label_en"]}")}}', label="js-mode-label")
    j = rep(j, """        <div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("英国 · 前成员国", "UK · former member")}</span></div>
        <div class="legend-row" style="--c:#12283d"><i></i><span>${tr("非成员国", "Other countries")}</span></div>
                <div class="legend-note">${tr(
          "二十七国按加入批次分为创始与早期成员、东扩成员两组；英国脱欧后单列为前成员国。马耳他以微型示意圆面表示。",
          "Twenty-seven members split into founding/early and post-2004 groups; the UK is shown separately as a former member. Malta appears as a small schematic disc."
        )}</div>""",
            f"""        {cfg['legend_special']}
        <div class="legend-row" style="--c:#12283d"><i></i><span>${{tr("非成员国", "Other countries")}}</span></div>
        <div class="legend-note">${{tr(
          "{cfg['legend_note_zh']}",
          "{cfg['legend_note_en']}"
        )}}</div>""", label="js-legend")
    j = rep(j, """      <div class="legend-row" style="--c:#f0b44c"><i></i><span>${tr("5000 万以上 · 德、法、意、西、波", "50M+ · Germany, France, Italy, Spain, Poland")}</span></div>
      <div class="legend-row" style="--c:#3d9bb0"><i></i><span>${tr("2000 万—5000 万 · 罗、荷、比、捷等", "20M–50M · Romania, Netherlands, Belgium, Czechia, etc.")}</span></div>
      <div class="legend-row" style="--c:#1f6075"><i></i><span>${tr("2000 万以下 · 其余十七国", "Under 20M · seventeen others")}</span></div>""",
            """      <div class="legend-row" style="--c:#f0b44c"><i></i><span>${tr("5000 万以上", "50 million and above")}</span></div>
      <div class="legend-row" style="--c:#3d9bb0"><i></i><span>${tr("2000 万—5000 万", "20–50 million")}</span></div>
      <div class="legend-row" style="--c:#1f6075"><i></i><span>${tr("2000 万以下", "Under 20 million")}</span></div>""",
            label="js-legend-pop")
    j = rep(j, 'html += `<div class="list-head"><span>${tr("入盟进程", "MILESTONE TIMELINE")}</span>',
            'html += `<div class="list-head"><span>${tr("加入进程", "MILESTONE TIMELINE")}</span>', label="js-list-head")
    j = rep(j, '<span class="mi-dot" style="--c:${m.color}"></span>',
            '<span class="mi-dot" style="--c:${m.color || orgColors.euorg}"></span>', label="js-mi-dot")
    j = rep(j, """        const order = regions.map((r) => r.id).concat(["euorg"]);
        const groups = {};
        for (const m of list) {
          const key = m.group === "auorg" ? "euorg" : m.group;
          (groups[key] = groups[key] || []).push(m);
        }
        // 同一组内：按加入年份排序
        html += order
          .filter((g) => groups[g] && groups[g].length)
          .map((g) => {
            const items = groups[g].slice().sort((a, b) => (a.id === "EU" ? -1 : b.id === "EU" ? 1 : 0));
            const isGroupOrg = g === "euorg";
            const reg = regions.find((r) => r.id === g);
            const gname = tr(reg.name, reg.nameEn);
            const gcolor = reg.color;""",
            """        const order = regions.map((r) => r.id);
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
            const gcolor = reg.color;""", label="js-group")

    j = rep(j, '${row("routes", tr("进程连线", "Milestone arcs"), tr("十个里程碑节点之间的大圆航线", "Great-circle legs between ten milestone cities"))}',
            '${row("routes", tr("进程连线", "Milestone arcs"), tr("里程碑节点之间的大圆航线", "Great-circle legs between milestone cities"))}',
            label="js-opt-routes")
    j = rep(j, '${row("hosts", tr("里程碑节点", "Milestone markers"), tr("十个节点城市，当前站高亮", "Ten milestone cities, current stop highlighted"))}',
            '${row("hosts", tr("里程碑节点", "Milestone markers"), tr("关键节点城市，当前站高亮", "Key milestone cities, current stop highlighted"))}',
            label="js-opt-hosts")
    j = rep(j, "    const ticks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];",
            "    const nTicks = Math.min(10, summits.length);\n    const ticks = Array.from({ length: nTicks }, (_, i) => Math.round((i / (nTicks - 1)) * LAST));",
            label="js-ticks")
    j = rep(j, 'aria-label="${tr("播放一体化进程", "Play milestones")}"',
            'aria-label="${tr("播放加入进程", "Play milestones")}"', label="js-play-aria")
    j = rep(j, 'playing ? tr("暂停回放", "Pause playback") : tr("播放一体化进程", "Play milestones")',
            'playing ? tr("暂停回放", "Pause playback") : tr("播放加入进程", "Play milestones")', label="js-play-btn")
    j = rep(j, '${tr("第 " + s.ordinal + " 站 · 一体化里程碑", "EU milestone " + s.ordinal)}',
            f'${{tr("第 " + s.ordinal + " 站 · {cfg["short"]}里程碑", "{cfg["short_en"]} milestone " + s.ordinal)}}',
            label="js-summit-eyebrow")
    j = rep(j, '${tr("里程碑主题", "Milestone theme")}',
            '${tr("里程碑主题", "Milestone theme")}', label="js-summit-theme")
    j = rep(j, 'const sinceTxt = m.since === 1957 ? tr("创始成员（1957）", "Founding member (1957)") : tr(m.since + " 年加入", "Joined in " + m.since);',
            f'const sinceTxt = m.founding ? tr("首批成员（" + m.since + "）", "First-wave member (" + m.since + ")") : tr(m.since + " 年加入", "Joined in " + m.since);',
            label="js-member-since")
    if cfg.get("since_js"):
        j = rep(j, 'const sinceTxt = m.founding ? tr("首批成员（" + m.since + "）", "First-wave member (" + m.since + ")") : tr(m.since + " 年加入", "Joined in " + m.since);',
                cfg["since_js"], label="js-since-js")
    j = rep(j, """    const fallback = tr(
      `${nameMain}于 ${m.since} 年加入欧盟，是 ${groupMain}的成员国。`,
      `${nameMain} joined the EU in ${m.since} and belongs to ${groupMain}.`
    );""",
            f"""    const fallback = tr(
      `${{nameMain}}于 ${{m.since}} 年加入{cfg['short']}，属于${{groupMain}}。`,
      `${{nameMain}} joined {cfg['short_en']} in ${{m.since}} and belongs to ${{groupMain}}.`
    );""", label="js-member-fallback")
    j = rep(j, '<div class="dc-eyebrow">${tr("欧盟成员国", "EU Member")} · ${esc(groupMain)}</div>',
            f'<div class="dc-eyebrow">${{tr("{cfg["member_eyebrow_zh"]}", "{cfg["member_eyebrow_en"]}")}} · ${{esc(groupMain)}}</div>',
            label="js-member-eyebrow")
    j = rep(j, '<span class="badge">${tr("正式成员国", "Member state")}</span>',
            '<span class="badge">${tr("正式成员", "Member")}</span>', label="js-member-badge")
    j = rep(j, '<span class="dc-label">${tr("入盟节点", "Accession milestone")}</span>',
            '<span class="dc-label">${tr("加入节点", "Accession milestone")}</span>', label="js-member-node")
    j = rep(j, """        <p class="dc-meta">${tr(
          "地图国界复用本站统一口径：台湾并入中国。英国 2020 年脱欧后不再计入成员；马耳他以微型示意圆面表示。人口为世行 WDI 最新估计值。",
          "Map boundaries follow the site convention: Taiwan is included in China. The UK left in 2020 and is no longer counted; Malta is a small schematic disc. Population is the latest World Bank WDI estimate."
        )}</p>""",
            """        <p class="dc-meta">${tr(
          "地图国界复用本站统一口径：台湾并入中国。微型成员以示意圆面表示。人口为世行 WDI 最新估计值。",
          "Map boundaries follow the site convention: Taiwan is included in China. Micro-states are drawn as schematic discs. Population is the latest World Bank WDI estimate."
        )}</p>""", label="js-member-meta")
    j = rep(j, """    els.dataNote.textContent = tr(
      `第 ${s.ordinal} 站 · ${s.year} ${s.city} ｜ ${members.length} 个成员国 · ${summits.length} 个一体化里程碑 ｜ 国界按本站统一口径（台湾并入中国）`,
      `Stop ${s.ordinal} · ${s.year} ${s.cityEn}  |  ${members.length} member states · ${summits.length} integration milestones  |  Site boundary convention (Taiwan in China)`
    );""",
            f"""    els.dataNote.textContent = tr(
      `第 ${{s.ordinal}} 站 · ${{s.year}} ${{s.city}} ｜ ${{members.length}} 个{cfg['short']}成员 · ${{summits.length}} 个里程碑 ｜ 国界按本站统一口径（台湾并入中国）`,
      `Stop ${{s.ordinal}} · ${{s.year}} ${{s.cityEn}}  |  ${{members.length}} {cfg['short_en']} members · ${{summits.length}} milestones  |  Site boundary convention (Taiwan in China)`
    );""", label="js-datanote")
    j = rep(j, 'els.panelOpen.innerHTML = ICON_LIST + `<span>${isMobile ? tr("成员国档案", "Atlas") : tr("展开成员国档案", "Open atlas")}</span>`;',
            'els.panelOpen.innerHTML = ICON_LIST + `<span>${isMobile ? tr("成员档案", "Atlas") : tr("展开成员档案", "Open atlas")}</span>`;',
            label="js-panel-open")
    j = rep(j, """    if (p.eu === 2) {
      return `<b>${esc(name)}</b><small>${tr("前成员国 · 1973—2020", "Former member · 1973–2020")}</small><span class="ht-hint">${tr("点击查看脱欧里程碑", "Click for the Brexit milestone")}</span>`;
    }
    return `<b>${esc(name)}</b><small>${tr("非欧盟成员国", "Not an EU member")}</small>`;""",
            f"""    if (p.eu === 2) {{
      return `<b>${{esc(name)}}</b><small>${{tr("{cfg['special_zh']}", "{cfg['special_en']}")}}</small><span class="ht-hint">${{tr("点击查看成员档案", "Click for the member dossier")}}</span>`;
    }}
    if (p.eu === 3) {{
      return `<b>${{esc(name)}}</b><small>${{tr("{cfg['special2_zh']}", "{cfg['special2_en']}")}}</small><span class="ht-hint">${{tr("点击查看成员档案", "Click for the member dossier")}}</span>`;
    }}
    return `<b>${{esc(name)}}</b><small>${{tr("非" + "{cfg['short']}" + "成员", "Not a " + "{cfg['short_en']}" + " member")}}</small>`;""",
            label="js-tooltip")
    if cfg.get("not_member_zh"):
        _tgt = 'tr("非" + "' + cfg["short"] + '" + "成员", "Not a " + "' + cfg["short_en"] + '" + " member")'
        _new = 'tr("' + cfg["not_member_zh"] + '", "' + cfg["not_member_en"] + '")'
        j = rep(j, _tgt, _new, label="js-not-member")
    j = rep(j, """      if (p.eu === 2) {
        applyActive(summits.length - 1, { fly: false, keepHash: true, scroll: true, skipDetail: true, silent: true });
        openSummitDetail(summits.length - 1);
        if (map) flyToSummit(summits.length - 1);
        writeHash();
        return;
      }""",
            """      if ((p.eu === 2 || p.eu === 3) && memberById[p.a2]) {
        openMember(p.a2, { fly: true });
        return;
      }""", label="js-click-special")
    j = rep(j, 'fetch("data/eu.json").then((r) => {\n        if (!r.ok) throw new Error("eu.json " + r.status);',
            f'fetch("data/{cfg["data_file"]}").then((r) => {{\n        if (!r.ok) throw new Error("{cfg["data_file"]} " + r.status);',
            label="js-fetch")
    j = rep(j, 'console.error("[eu-members] load failed", err);\n        els.sideContent.innerHTML = `<div class="brand-line">EU Member Atlas</div>',
            f'console.error("[{slug}] load failed", err);\n        els.sideContent.innerHTML = `<div class="brand-line">{cfg["brand_en"]}</div>',
            label="js-error")

    (out / "js/app.v1.js").write_text(j, encoding="utf-8")
    print(f"[{slug}] generated index.html, css/style.v1.css, js/app.v1.js")


CFGS = [
    dict(
        slug="nato-members",
        data_file="nato.json", short="北约", short_en="NATO",
        brand_en="NATO Member Atlas", years="1949 — 2024",
        title="北约成员国分布图 · 1949—2024 十轮扩张与 32 国",
        desc="一张可以按时间轴播放的北约成员国互动地图：从 1949 年华盛顿《北大西洋公约》到 2024 年瑞典入约，1 个成立节点与 10 轮扩员串起 32 国跨大西洋版图；其中冷战期间三轮，冷战结束后七轮。点国家看入约时间、人口、面积与首都，对照欧盟成员看两者差别。",
        keywords="北约,北约成员国,北大西洋公约组织,NATO,北约地图,北约扩张,芬兰入约,瑞典入约,欧盟与北约区别,互动地图",
        js_head="1949 华盛顿《北大西洋公约》→ 2024 瑞典入约，1 个成立节点 + 10 轮扩员 + 32 个成员国分布。",
        js_basis="计 32 个现任成员国（含美国、加拿大）；欧盟内非北约四国（奥地利、爱尔兰、马耳他、塞浦路斯）单列一档。人口为世行 WDI 最新估计值。",
        center="[-18, 48]", center_m="[-18, 48]", zoom="2.45", zoom_m="1.95",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个时间节点（1 个成立节点 + 10 个扩员节点），${members.length} 个北约成员国。创始 12 国，2023 芬兰、2024 瑞典入约后达到 32 国；北约含美国与加拿大，不等同于欧盟。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} timeline nodes (one founding event plus ten rounds of enlargement) and ${members.length} NATO members. Twelve founders; Finland (2023) and Sweden (2024) brought the total to 32. NATO includes the US and Canada and is distinct from the EU.",
        side_title='{tr("北约成员国<em>分布地图</em>", "NATO <em>Member Atlas</em>")}',
        side_sub='{tr(\n        "从 1949 年华盛顿签下《北大西洋公约》的十二国，到 2024 年瑞典成为第三十二个成员。十一站节点包含一个成立节点和十轮扩员，其中冷战期间三轮、冷战结束后七轮；点开任意国家，看它的入约时间，以及它和欧盟名单的差别。",\n        "From twelve founders signing the North Atlantic Treaty in Washington in 1949 to Sweden becoming the 32nd member in 2024. Eleven milestones comprise the founding event plus ten rounds of enlargement—three during the Cold War and seven post-Cold War rounds of enlargement; open any country for its accession year and how it differs from the EU list."\n      )}',
        mode_label_zh="加入阶段", mode_label_en="Entry wave",
        legend_special='<div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("欧盟成员 · 非北约（4 国）", "EU members · outside NATO (4)")}</span></div>',
        special_zh="欧盟成员 · 非北约", special_en="EU member · outside NATO",
        special2_zh="", special2_en="",
        legend_note_zh="三十二个北约成员按冷战前后分为两组；奥地利、爱尔兰、马耳他、塞浦路斯是欧盟成员却不属北约。美国与加拿大在北约、不在欧盟。",
        legend_note_en="Thirty-two NATO members split into Cold War and post–Cold War waves; Austria, Ireland, Malta and Cyprus are in the EU but not NATO. The US and Canada are in NATO but not the EU.",
    ),
    dict(
        slug="schengen-area",
        data_file="schengen.json", short="申根", short_en="Schengen",
        brand_en="Schengen Area Atlas", years="1985 — 2025",
        title="申根区分布图 · 1985—2025 免检通行版图与二十九国",
        desc="一张可以按时间轴播放的申根区互动地图：从 1985 年《申根协定》签署到 2025 年保加利亚、罗马尼亚全面加入，9 个节点串起 29 国免内部边检版图；点国家看履行日期、人口与首都，辨清申根与欧盟差别。",
        keywords="申根,申根区,申根签证,申根国家,申根协定,申根地图,欧盟与申根区别,免签通行,互动地图",
        js_head="1985 申根镇《申根协定》→ 2025 保加利亚与罗马尼亚全面履行，9 个里程碑 + 29 个申根成员。",
        js_basis="计 29 个申根成员（25 个欧盟国 + 冰岛、列支敦士登、挪威、瑞士）；欧盟内的爱尔兰与塞浦路斯单列为非申根。人口为世行 WDI 最新估计值。",
        center="[12, 50]", center_m="[12, 50]", zoom="3.9", zoom_m="3.2",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个里程碑，${members.length} 个申根成员。其中 25 国属于欧盟，冰岛、列支敦士登、挪威、瑞士 4 国不属于欧盟；欧盟内的爱尔兰与塞浦路斯未加入申根。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} milestones and ${members.length} Schengen states. Twenty-five are EU members; Iceland, Liechtenstein, Norway and Switzerland are not. Ireland and Cyprus are in the EU but outside Schengen.",
        side_title='{tr("申根区<em>分布地图</em>", "Schengen <em>Area Atlas</em>")}',
        side_sub='{tr(\n        "一份在卢森堡小镇签下的协定，让二十九国之间取消常规边境管制。它既包含四个非欧盟国家，也把两个欧盟国家留在外面；点开任意一国，看它何时履行协定、持申根签证能走到哪里。",\n        "An agreement signed in a small Luxembourg town removed routine border checks across twenty-nine countries. It includes four non-EU states and leaves two EU states out; open any country for its implementation year."\n      )}',
        mode_label_zh="成员类型", mode_label_en="Membership",
        legend_special='<div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("欧盟成员 · 非申根（2 国）", "EU members · outside Schengen (2)")}</span></div>',
        special_zh="欧盟成员 · 非申根", special_en="EU member · outside Schengen",
        special2_zh="", special2_en="",
        legend_note_zh="二十九个申根成员分两组：25 个欧盟国与 4 个非欧盟国（冰岛、列支敦士登、挪威、瑞士）。爱尔兰与塞浦路斯是欧盟成员但不履行申根协定。",
        legend_note_en="Twenty-nine Schengen states split into 25 EU members and 4 non-EU states (Iceland, Liechtenstein, Norway, Switzerland). Ireland and Cyprus are in the EU but outside Schengen.",
    ),
    dict(
        slug="eurozone",
        data_file="euro.json", short="欧元区", short_en="Euro area",
        brand_en="Euro Area Atlas", years="1999 — 2026",
        title="欧元区分布图 · 1999—2026 统一货币版图与二十一国",
        desc="一张可以按时间轴播放的欧元区互动地图：从 1999 年十一国锁定汇率、2002 年欧元现金流通，到 2026 年保加利亚成为第 21 国；点国家看采用年份、人口与首都，辨清欧元区与欧盟差别。",
        keywords="欧元区,欧元,欧元国家,欧洲货币联盟,保加利亚加入欧元,欧盟与欧元区别,欧洲央行,互动地图",
        js_head="1999 欧元记账启动 → 2026 保加利亚加入，11 个里程碑 + 21 个欧元区成员。",
        js_basis="计 21 个欧元区成员（2026-01-01 保加利亚为第 21 国）；6 个未采用欧元的欧盟成员单列，黑山单方面使用欧元另列。人口为世行 WDI 最新估计值。",
        center="[14, 50]", center_m="[14, 50]", zoom="3.9", zoom_m="3.2",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个里程碑，${members.length} 个欧元区成员。保加利亚于 2026 年 1 月 1 日成为第 21 国；丹麦有法定豁免，瑞典、波兰、捷克、匈牙利、罗马尼亚尚未采用欧元。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} milestones and ${members.length} euro-area members. Bulgaria became the 21st on 1 January 2026; Denmark holds a legal opt-out while Sweden, Poland, Czechia, Hungary and Romania have not yet adopted the euro.",
        side_title='{tr("欧元区<em>分布地图</em>", "Euro Area <em>Atlas</em>")}',
        side_sub='{tr(\n        "统一货币比统一市场走得更远，却不是每个欧盟成员都买账。从 1999 年十一国锁定汇率，到 2026 年保加利亚换用欧元，十一站节点还原二十一国版图；点开任意国家，看它何时放弃本币。",\n        "A single currency goes further than a single market, and not every EU member has signed up. Eleven milestones trace the path from eleven first-wave states in 1999 to Bulgaria in 2026; open any country for its adoption year."\n      )}',
        mode_label_zh="加入批次", mode_label_en="Entry wave",
        legend_special='<div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("欧盟成员 · 未用欧元（6 国）", "EU members · outside the euro (6)")}</span></div>\n        <div class="legend-row" style="--c:#a8894a"><i></i><span>${tr("非欧盟 · 单方面使用欧元（黑山）", "Non-EU · unilateral euro use (Montenegro)")}</span></div>',
        special_zh="欧盟成员 · 未用欧元", special_en="EU member · outside the euro",
        special2_zh="非欧盟 · 单方面使用欧元", special2_en="Non-EU · unilateral euro use",
        legend_note_zh="二十一个欧元区成员按 1999—2001 首批与 2007 年后加入分组。丹麦拥有法定豁免；安道尔、摩纳哥、圣马力诺、梵蒂冈通过货币协议使用欧元，黑山单方面使用，均不计入欧元区成员。",
        legend_note_en="Twenty-one euro-area members split into first-wave and later entrants. Denmark holds a legal opt-out; Andorra, Monaco, San Marino and Vatican City use the euro under agreements, and Montenegro uses it unilaterally — none count as euro-area members.",
    ),    dict(
        slug="eu-candidates",
        data_file="candidates.json", short="候选国", short_en="EU candidate",
        brand_en="EU Enlargement Queue", years="1993 — 2024",
        title="欧盟候选国与扩员队列分布图 · 九国候选与十站扩员进程",
        desc="一张可以按时间轴播放的欧盟扩员队列互动地图：从 1993 年哥本哈根标准到 2024 年乌克兰、摩尔多瓦开启谈判，10 个节点串起 9 个正式候选国与 1 个潜在候选的分布；点国家看获候选地位年份、谈判进度、人口与首都。",
        keywords="欧盟候选国,欧盟扩员,入盟谈判,西巴尔干,土耳其入盟,乌克兰候选国,格鲁吉亚候选国,哥本哈根标准,潜在候选国,互动地图",
        js_head="1993 哥本哈根标准 → 2024 乌克兰与摩尔多瓦开启谈判，10 个扩员里程碑 + 9 个候选国与 1 个潜在候选。",
        js_basis="计 9 个欧盟正式候选国与 1 个潜在候选（欧盟官方口径）；科索沃地区按欧盟脚注与联合国安理会第 1244 号决议表述。人口为世行 WDI 最新估计值。",
        center="[26, 47]", center_m="[26, 47]", zoom="3.35", zoom_m="2.85",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个扩员里程碑，${members.length} 条档案（9 个正式候选国 + 1 个潜在候选）。2022—2023 年四国集中获候选地位，土耳其谈判自 2018 年冻结、格鲁吉亚进程停滞。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} enlargement milestones and ${members.length} dossiers (nine candidates plus one potential candidate). Four states gained status in 2022–2023; Türkiye's talks have been frozen since 2018 and Georgia's process has stalled.",
        side_title='{tr("欧盟候选国<em>分布地图</em>", "EU <em>Enlargement Queue</em>")}',
        side_sub='{tr(\n        "欧盟门外排着两队人。九个正式候选国从 1999 年土耳其算起，到 2023 年格鲁吉亚才凑齐；另有一个潜在候选至今没拿到候选地位。十站节点串起从哥本哈根标准到首届政府间会议的扩员进程。",\n        "Two queues wait outside the EU. Nine official candidates stretch from Türkiye in 1999 to Georgia in 2023, with one potential candidate still without status. Ten milestones trace the path from the Copenhagen criteria to the first intergovernmental conferences."\n      )}',
        founding_label_zh="早期候选 + 后续", founding_label_en="early + later",
        mode_label_zh="候选批次", mode_label_en="Candidate wave",
        legend_special='<div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("潜在候选 · 未获候选地位（科索沃地区）", "Potential candidate (Kosovo*)")}</span></div>',
        special_zh="潜在候选 · 未获候选地位", special_en="Potential candidate",
        special2_zh="", special2_en="",
        legend_note_zh="九个正式候选国按 1999—2014 早期队列与 2022—2023 新增队列分组；科索沃地区按欧盟官方口径单列为唯一潜在候选，此称法不预断地位问题，符合联合国安理会第 1244 号决议。",
        legend_note_en="Nine candidates split into an early (1999–2014) and a recent (2022–2023) wave; Kosovo* is shown separately as the only potential candidate under EU wording, without prejudice to status in line with UNSCR 1244/1999.",
        side_links='''<a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("四重身份总览", "Four overlays")}</a>
          <a href="${langPath("/maps/eu-members")}" target="_top">${tr("欧盟 27 国", "EU 27")}</a>
          <a href="${langPath("/maps/eea-single-market")}" target="_top">${tr("EEA 单一市场", "EEA market")}</a>
          <a href="${langPath("/maps/euro-outside-eurozone")}" target="_top">${tr("区外欧元", "Outer euro")}</a>
          <a href="${langPath("/maps/{slug}")}" target="_top">${tr("作品介绍", "About")}</a>''',
    ),
    dict(
        slug="eea-single-market",
        data_file="eea.json", short="EEA", short_en="EEA",
        brand_en="EEA & Single Market Atlas", years="1960 — 2004",
        title="EEA / EFTA 与欧洲单一市场分布图 · 三十国版图与瑞士例外",
        desc="一张可以按时间轴播放的欧洲单一市场互动地图：从 1960 年 EFTA 成立、1994 年《欧洲经济区协定》生效，到瑞士以双边协议换取部分准入；点国家看 EEA 30 国与 EFTA 4 国的差别，理解不是欧盟也能进单一市场。",
        keywords="欧洲经济区,EEA,EFTA,欧洲自由贸易联盟,欧洲单一市场,瑞士双边协议,列支敦士登,挪威,冰岛,互动地图",
        js_head="1960 斯德哥尔摩 EFTA 成立 → 2004 欧盟东扩带动 EEA 同步扩容，8 个里程碑 + 30 个 EEA 成员与瑞士双边路径。",
        js_basis="计 30 个 EEA 成员（欧盟 27 + 冰岛、列支敦士登、挪威）与瑞士 1 条双边路径档案；EFTA 现行 4 国 = 上述三国 + 瑞士，瑞士不是 EEA 成员。人口为世行 WDI 最新估计值。",
        center="[10, 51]", center_m="[10, 51]", zoom="3.9", zoom_m="3.2",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个里程碑，${members.length} 条档案（30 个 EEA 成员 + 瑞士）。EEA 让非欧盟成员采纳大部分单一市场立法，但不含共同农业与渔业政策、关税同盟和货币联盟；瑞士 1992 年公投否决后改走双边协议。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} milestones and ${members.length} dossiers (30 EEA members plus Switzerland). The EEA extends most single-market law to non-EU states but excludes the CAP, CFP, customs union and monetary union; Switzerland rejected it in 1992 and uses bilateral treaties.",
        side_title='{tr("EEA 与单一市场<em>分布地图</em>", "EEA & <em>Single Market</em>")}',
        side_sub='{tr(\n        "不加入欧盟，也能进入欧洲单一市场。EEA 把欧盟二十七国与冰岛、列支敦士登、挪威放进同一套四大自由规则里；同属 EFTA 的瑞士却在 1992 年公投否决，改用一叠双边协议逐项接入。八站节点讲清这条分叉路。",\n        "You can enter the European single market without joining the EU. The EEA puts the EU 27 alongside Iceland, Liechtenstein and Norway under the same four freedoms, while fellow EFTA member Switzerland rejected it in 1992 and relies on bilateral treaties. Eight milestones explain the fork."\n      )}',
        founding_label_zh="1994 启动成员 + 后续", founding_label_en="1994 start + later",
        mode_label_zh="成员类型", mode_label_en="Membership",
        legend_special='<div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("EFTA · 非 EEA（瑞士，双边协议）", "EFTA · outside EEA (Switzerland)")}</span></div>',
        special_zh="EFTA · 非 EEA", special_en="EFTA · outside the EEA",
        special2_zh="", special2_en="",
        legend_note_zh="EEA 三十国 = 欧盟二十七国 + 冰岛、列支敦士登、挪威；EFTA 现有四国 = 上述三国 + 瑞士。瑞士不加入 EEA，靠双边协议 I 获得单一市场部分准入，不自动采纳欧盟新法。英国 1960 年是 EFTA 创始国，2020 年脱欧后已不在两者之内。",
        legend_note_en="The EEA's thirty states are the EU 27 plus Iceland, Liechtenstein and Norway; today's EFTA four are those three plus Switzerland. Switzerland stays outside the EEA with partial access via Bilateral Agreements I. The UK was an EFTA founder in 1960 and left both blocs in 2020.",
        side_links='''<a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("四重身份总览", "Four overlays")}</a>
          <a href="${langPath("/maps/eu-members")}" target="_top">${tr("欧盟 27 国", "EU 27")}</a>
          <a href="${langPath("/maps/schengen-area")}" target="_top">${tr("申根区", "Schengen")}</a>
          <a href="${langPath("/maps/eu-candidates")}" target="_top">${tr("扩员队列", "Enlargement queue")}</a>
          <a href="${langPath("/maps/{slug}")}" target="_top">${tr("作品介绍", "About")}</a>''',
    ),
    dict(
        slug="euro-outside-eurozone",
        data_file="euro-outside.json", short="区外欧元", short_en="outer euro",
        brand_en="Euro Beyond the Euro Area", years="1999 — 2026",
        title="欧元区外的欧元使用区分布图 · 协议国、单方面使用与 ERM II",
        desc="一张可以按时间轴播放的「区外欧元」互动地图：四个微型国凭货币协议用欧元，黑山与科索沃地区单方面使用，丹麦锚定欧元却保留克朗；8 个节点讲清使用欧元不等于加入欧元区，点国家看使用依据与起始年份。",
        keywords="欧元区外,欧元使用国,货币协议,安道尔,摩纳哥,圣马力诺,梵蒂冈,黑山,ERM II,丹麦克朗,互动地图",
        js_head="1999 欧元启动与丹麦进入 ERM II → 2026 保加利亚入区后 ERM II 只剩丹麦，8 个里程碑 + 6 个区外使用实体与丹麦。",
        js_basis="计 6 个欧元区外使用欧元的实体（4 个货币协议国 + 2 个单方面使用）与丹麦 1 条 ERM II 档案；欧元区 21 国作暗色背景，均不计入主角。科索沃地区按欧盟脚注与联合国安理会第 1244 号决议表述。人口为世行 WDI 最新估计值。",
        center="[10, 48]", center_m="[10, 48]", zoom="3.95", zoom_m="3.3",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个里程碑，${members.length} 条档案（6 个区外使用实体 + 丹麦 ERM II）。摩纳哥、圣马力诺、梵蒂冈、安道尔凭货币协议用欧元并可铸少量硬币；黑山与科索沃地区单方面使用；丹麦保留克朗、以 ERM II 锚定欧元。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} milestones and ${members.length} dossiers (six outside users plus Denmark in ERM II). Monaco, San Marino, the Vatican and Andorra use the euro under agreements; Montenegro and Kosovo* use it unilaterally; Denmark keeps the krone pegged in ERM II.",
        side_title='{tr("区外欧元<em>使用地图</em>", "Euro <em>Beyond the Euro Area</em>")}',
        side_sub='{tr(\n        "用欧元，不等于在欧元区里。四个微型国靠一纸货币协议、黑山与科索沃地区干脆单方面采用，丹麦则把克朗锚在欧元上却始终不换币。八站节点从 1999 年欧元启动，讲到 2026 年 ERM II 只剩丹麦一国。",\n        "Using the euro is not the same as being in the euro area. Four micro-states rely on monetary agreements, Montenegro and Kosovo* simply adopted it, and Denmark pegs the krone to the euro without ever switching. Eight milestones run from the 1999 launch to Denmark alone in ERM II in 2026."\n      )}',
        founding_label_zh="早期采用 + 后续协议", founding_label_en="early + later deals",
        mode_label_zh="使用依据", mode_label_en="Legal basis",
        legend_special='<div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("ERM II · 锚定欧元但保留本币（丹麦）", "ERM II peg, keeps the krone (Denmark)")}</span></div>\n        <div class="legend-row" style="--c:#31506d"><i></i><span>${tr("欧元区 21 国 · 正式成员背景", "Euro area 21 · background")}</span></div>',
        special_zh="ERM II · 保留本币", special_en="ERM II · keeps the krone",
        special2_zh="欧元区正式成员 · 本图主角是区外使用", special2_en="Euro-area member · this map covers users outside it",
        legend_note_zh="六个区外使用实体分两组：摩纳哥、圣马力诺、梵蒂冈、安道尔与欧盟有货币协议，黑山与科索沃地区单方面使用。丹麦通过 ERM II 锚定欧元但保留克朗，2026 年保加利亚入区后 ERM II 只剩丹麦。欧元区二十一国以暗色背景呈现，不计入本图主角。",
        legend_note_en="Six outside users split into four agreement states (Monaco, San Marino, Vatican City, Andorra) and two unilateral users (Montenegro, Kosovo*). Denmark pegs the krone in ERM II without adopting the euro; Bulgaria's 2026 entry left Denmark alone. The 21 euro-area states are a dim background, not the subject here.",
        side_links='''<a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("四重身份总览", "Four overlays")}</a>
          <a href="${langPath("/maps/eurozone")}" target="_top">${tr("欧元区 21 国", "Euro area 21")}</a>
          <a href="${langPath("/maps/eu-candidates")}" target="_top">${tr("扩员队列", "Enlargement queue")}</a>
          <a href="${langPath("/maps/eea-single-market")}" target="_top">${tr("EEA 单一市场", "EEA market")}</a>
          <a href="${langPath("/maps/{slug}")}" target="_top">${tr("作品介绍", "About")}</a>''',
    ),
    dict(
        slug="nato-partners",
        data_file="nato-partners.json", short="伙伴", short_en="partner",
        brand_en="NATO Partnership Atlas", years="1949 — 2026",
        title="北约伙伴体系分布图 · 和平伙伴、全球伙伴与地中海对话四层网络",
        desc="一张可以按时间轴播放的北约伙伴体系互动地图：从 1994 年布鲁塞尔和平伙伴关系启动到 2024 年华盛顿峰会，11 个节点串起 38 个伙伴国与 32 个北约成员国的差别；点国家看它属于哪层伙伴机制、何时加入。",
        keywords="北约伙伴,和平伙伴关系,PfP,全球伙伴,地中海对话,伊斯坦布尔合作倡议,北约东扩,乌克兰加入北约,北约与欧盟区别,互动地图",
        js_head="1994 布鲁塞尔和平伙伴关系启动 → 2024 华盛顿峰会，11 个里程碑 + 32 个北约成员与 38 个伙伴国。",
        js_basis="计 32 个北约成员国（本图背景）与 38 个伙伴国（和平伙伴关系 18、全球伙伴 9、地中海对话 7、伊斯坦布尔合作倡议 4）；俄罗斯、白俄罗斯参与暂停，阿富汗伙伴关系暂停。人口为世行 WDI 最新估计值。",
        center="[-10, 22]", center_m="[-10, 22]", zoom="1.2", zoom_m="0.98",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个伙伴关系里程碑，${members.length} 条国家档案（32 个北约成员国 + 38 个伙伴国）。和平伙伴关系 18 国中俄罗斯、白俄罗斯参与暂停；全球伙伴 9 国中阿富汗暂停。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} partnership milestones and ${members.length} country dossiers (32 NATO members plus 38 partners). Russia and Belarus are suspended in PfP; Afghanistan is suspended among the global partners.",
        side_title='{tr("北约伙伴体系<em>分布地图</em>", "NATO <em>Partnership Atlas</em>")}',
        side_sub='{tr(\n        "北约之外还有四层伙伴网络：18 国和平伙伴关系、9 国全球伙伴、7 国地中海对话、4 国伊斯坦布尔合作倡议。乌克兰 1994 年就加入和平伙伴关系、2022 年递交入约申请，却至今不是成员；点开任意国家，看它站在哪一层。",\n        "Beyond the 32 members sit four partnership tracks: 18 in the Partnership for Peace, 9 global partners, 7 in the Mediterranean Dialogue and 4 in the Istanbul Cooperation Initiative. Ukraine joined PfP in 1994 and applied in 2022 yet remains outside; open any country to see its track."\n      )}',
        founding_label_zh="1994 首批伙伴 + 后续", founding_label_en="1994 first partners + later",
        member_unit_zh="条国家档案", member_unit_en="dossiers",
        tab_members_zh="国家名录", tab_members_en="Countries",
        member_eyebrow_zh="国家档案", member_eyebrow_en="Country dossier",
        not_member_zh="非北约成员或伙伴", not_member_en="Not a NATO member or partner",
        mode_label_zh="伙伴类型", mode_label_en="Partnership track",
        legend_special='<div class="legend-row" style="--c:#5a7392"><i></i><span>${tr("参与暂停 · 俄、白俄（PfP）与阿富汗（全球伙伴）", "Suspended · Russia, Belarus (PfP), Afghanistan")}</span></div>',
        special_zh="参与暂停 · 仍列名义成员", special_en="Suspended participant",
        special2_zh="北约成员国 · 本图背景", special2_en="NATO member · background",
        legend_note_zh="本图主角是北约之外的四层伙伴网络：和平伙伴关系 18 国、全球伙伴 9 国、地中海对话 7 国、伊斯坦布尔合作倡议 4 国。32 个北约成员国以暗色背景呈现，用来对照；俄罗斯、白俄罗斯在和平伙伴关系中的参与处于暂停状态，阿富汗全球伙伴关系暂停，三者以灰蓝标出；科索沃地区未加入和平伙伴关系。",
        legend_note_en="The subject is NATO's four partner tracks: 18 in the Partnership for Peace, 9 global partners, 7 in the Mediterranean Dialogue and 4 in the Istanbul Cooperation Initiative. The 32 NATO members form a dim background; Russia and Belarus are suspended in PfP, Afghanistan's global partnership is suspended, and Kosovo* is not in PfP.",
        since_js='const sinceTxt = m.group === "nato" ? tr("北约成员（" + m.since + " 年入约）", "NATO member (joined " + m.since + ")") : m.founding ? tr("首批伙伴（" + m.since + "）", "First-wave partner (" + m.since + ")") : tr(m.since + " 年加入伙伴机制", "Partner since " + m.since);',
        side_links='''<a href="${langPath("/maps/nato-members")}" target="_top">${tr("北约 32 国", "NATO 32")}</a>
          <a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("四重身份总览", "Four overlays")}</a>
          <a href="${langPath("/maps/coe-osce")}" target="_top">${tr("欧洲委员会与欧安组织", "CoE & OSCE")}</a>
          <a href="${langPath("/maps/eu-defence")}" target="_top">${tr("欧盟防务合作", "EU defence")}</a>
          <a href="${langPath("/maps/{slug}")}" target="_top">${tr("作品介绍", "About")}</a>''',
    ),
    dict(
        slug="coe-osce",
        data_file="coe-osce.json", short="欧洲委员会", short_en="Council of Europe",
        brand_en="CoE & OSCE Atlas", years="1949 — 2022",
        title="欧洲委员会与欧安组织分布图 · 46 国与 57 国两套版图对照",
        desc="一张可以按时间轴播放的欧洲组织互动地图：从 1949 年伦敦《欧洲委员会规约》、1975 年《赫尔辛基最后文件》到 2022 年俄罗斯被开除，11 个节点讲清欧洲委员会 46 国与欧安组织 57 国谁在里面、谁在外面。",
        keywords="欧洲委员会,欧安组织,OSCE,欧洲安全与合作组织,欧洲人权公约,赫尔辛基最后文件,俄罗斯被开除,泛欧组织,欧盟与欧洲委员会区别,互动地图",
        js_head="1949 伦敦《欧洲委员会规约》→ 2022 俄罗斯被开除，11 个里程碑 + 欧洲委员会 46 国与欧安组织 57 国。",
        js_basis="欧洲委员会 46 国（俄罗斯 2022-03-16 被开除）；欧安组织 57 个参与国（含美国、加拿大、俄罗斯、白俄罗斯、中亚五国、蒙古与梵蒂冈）；科索沃地区未加入两者。人口为世行 WDI 最新估计值。",
        center="[-15, 44]", center_m="[-15, 44]", zoom="1.5", zoom_m="1.15",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个里程碑，${members.length} 条国家档案（欧洲委员会 46 国 + 仅参加欧安组织 11 国）。两会都不是欧盟，欧盟 27 国只是欧洲委员会的一部分。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} milestones and ${members.length} country dossiers (46 Council of Europe members plus 11 OSCE-only states). Neither body is the EU; the EU's 27 states are only part of the Council of Europe.",
        side_title='{tr("欧洲委员会与<em>欧安组织</em>", "CoE & <em>OSCE Atlas</em>")}',
        side_sub='{tr(\n        "两个名字都不带「欧盟」，却常被当成欧盟：欧洲委员会 46 国管人权与法治，欧安组织 57 国从温哥华管到符拉迪沃斯托克。俄罗斯 1996 年加入欧洲委员会、2022 年被开除，却仍是欧安组织参与国；美国、加拿大、蒙古只参加欧安组织。",\n        "Neither name says EU, yet both get mistaken for it: the Council of Europe\'s 46 states cover human rights and rule of law, while the OSCE\'s 57 run from Vancouver to Vladivostok. Russia joined the Council in 1996, was expelled in 2022 and still sits in the OSCE; the US, Canada and Mongolia are OSCE-only."\n      )}',
        founding_label_zh="1949 创始国 + 后续加入", founding_label_en="1949 founders + later",
        member_eyebrow_zh="成员档案", member_eyebrow_en="Member dossier",
        mode_label_zh="成员类别", mode_label_en="Membership",
        not_member_zh="非欧洲委员会或欧安组织成员", not_member_en="Not in the Council of Europe or the OSCE",
        legend_special='',
        special_zh="", special_en="", special2_zh="", special2_en="",
        legend_note_zh="欧洲委员会 46 国 = 欧盟 27 国 + 19 个非欧盟成员；欧安组织 57 个参与国 = 上述 46 国 + 美国、加拿大、俄罗斯、白俄罗斯、中亚五国、蒙古、梵蒂冈 11 个仅参加欧安组织的国家。俄罗斯 1996 年加入欧洲委员会、2022 年 3 月 16 日被开除，仍是欧安组织参与国；白俄罗斯不是欧洲委员会成员，议会特别嘉宾地位已暂停。",
        legend_note_en="The Council of Europe's 46 = EU 27 plus 19 non-EU members; the OSCE's 57 = those 46 plus eleven OSCE-only states (US, Canada, Russia, Belarus, the five Central Asian states, Mongolia and the Holy See). Russia joined the Council in 1996 and was expelled on 16 March 2022 but remains in the OSCE; Belarus is not a member and its special guest status is suspended.",
        since_js='const sinceTxt = m.group === "osce-only" ? tr("欧安组织参与（" + m.since + "）", "OSCE participant (" + m.since + ")") : m.founding ? tr("1949 创始成员", "1949 founder") : tr(m.since + " 年加入欧洲委员会", "Joined the Council of Europe in " + m.since);',
        side_links='''<a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("四重身份总览", "Four overlays")}</a>
          <a href="${langPath("/maps/eu-members")}" target="_top">${tr("欧盟 27 国", "EU 27")}</a>
          <a href="${langPath("/maps/nato-partners")}" target="_top">${tr("北约伙伴体系", "NATO partners")}</a>
          <a href="${langPath("/maps/nato-members")}" target="_top">${tr("北约 32 国", "NATO 32")}</a>
          <a href="${langPath("/maps/{slug}")}" target="_top">${tr("作品介绍", "About")}</a>''',
    ),
    dict(
        slug="eu-defence",
        data_file="eu-defence.json", short="PESCO", short_en="PESCO",
        brand_en="EU Defence & PESCO Atlas", years="1998 — 2025",
        title="欧盟防务合作 PESCO 分布图 · 二十六国常设合作与 CSDP 历程",
        desc="一张可以按时间轴播放的欧盟防务互动地图：从 1998 年圣马洛宣言到 2025 年《2030 准备就绪》白皮书，12 个里程碑串起 CSDP 与 PESCO 26 国；点国家看它是北约成员、中立国还是唯一没加入 PESCO 的马耳他。",
        keywords="PESCO,永久结构性合作,欧盟防务,CSDP,共同安全与防务政策,欧洲防务,战略指南针,欧盟战斗群,欧盟军队,北约与欧盟区别,互动地图",
        js_head="1998 圣马洛宣言 → 2025 防务白皮书，12 个里程碑 + PESCO 26 国与欧盟 27 国。",
        js_basis="计 PESCO 26 个参与国（欧盟 27 国中仅马耳他未加入）；PESCO 参与国中 23 国同时是北约成员，奥地利、爱尔兰、塞浦路斯不是北约成员。人口为世行 WDI 最新估计值。",
        center="[10, 52]", center_m="[10, 52]", zoom="3.8", zoom_m="3.15",
        basis_zh="截至 ${meta.asOf || '2026-12-25'}：共 ${held} 个防务合作里程碑，${members.length} 条国家档案（26 个 PESCO 参与国 + 马耳他）。2023 年 5 月 23 日丹麦加入后 PESCO 为 26 国；马耳他是唯一未加入 PESCO 的欧盟成员。",
        basis_en="As of ${meta.asOf || '2026-12-25'}: ${held} defence milestones and ${members.length} country dossiers (26 PESCO participants plus Malta). Denmark's entry on 23 May 2023 took PESCO to 26; Malta is the only EU member outside it.",
        side_title='{tr("欧盟防务合作<em>分布地图</em>", "EU Defence & <em>PESCO Atlas</em>")}',
        side_sub='{tr(\n        "欧盟有自己的防务合作，却常被当成「欧洲军」或北约的复制品。26 国在 PESCO 里承诺共同投资与产能，其中奥地利、爱尔兰、塞浦路斯不是北约成员，而马耳他是唯一不参加 PESCO 的欧盟国。十二站从圣马洛讲到 2025 年白皮书。",\n        "The EU runs its own defence cooperation, often misread as a European army or a NATO copy. Twenty-six states commit to joint investment under PESCO, including non-NATO Austria, Ireland and Cyprus, while Malta is the only EU state outside PESCO. Twelve milestones run from Saint-Malo to the 2025 white paper."\n      )}',
        founding_label_zh="2017 创始 + 后续", founding_label_en="2017 founders + later",
        member_eyebrow_zh="成员档案", member_eyebrow_en="Member dossier",
        mode_label_zh="成员类型", mode_label_en="Membership",
        legend_special='',
        special_zh="欧盟成员 · 未加入 PESCO", special_en="EU member · outside PESCO",
        special2_zh="", special2_en="",
        legend_note_zh="PESCO 26 个参与国：23 个同时是北约成员，奥地利、爱尔兰、塞浦路斯不是北约成员却加入了 PESCO；马耳他是唯一未加入 PESCO 的欧盟成员。丹麦 2022 年公投废除防务豁免，2023 年 5 月 23 日加入，PESCO 由 25 国增至 26 国。",
        legend_note_en="Twenty-six PESCO participants: 23 are also NATO members, while Austria, Ireland and Cyprus belong to PESCO without being in NATO; Malta is the only EU member outside PESCO. Denmark repealed its defence opt-out in a 2022 referendum and joined on 23 May 2023, taking PESCO from 25 to 26.",
        since_js='const sinceTxt = m.group === "eu-only" ? tr("欧盟成员（" + m.since + " 年入盟）· 未加入 PESCO", "EU member since " + m.since + " · outside PESCO") : m.founding ? tr("PESCO 创始成员（2017）", "PESCO founder (2017)") : tr(m.since + " 年加入 PESCO", "Joined PESCO in " + m.since);',
        side_links='''<a href="${langPath("/maps/europe-overlap")}" target="_top">${tr("四重身份总览", "Four overlays")}</a>
          <a href="${langPath("/maps/nato-members")}" target="_top">${tr("北约 32 国", "NATO 32")}</a>
          <a href="${langPath("/maps/eu-members")}" target="_top">${tr("欧盟 27 国", "EU 27")}</a>
          <a href="${langPath("/maps/eu-candidates")}" target="_top">${tr("扩员队列", "Enlargement queue")}</a>
          <a href="${langPath("/maps/{slug}")}" target="_top">${tr("作品介绍", "About")}</a>''',
    ),
]

if __name__ == "__main__":
    for cfg in CFGS:
        build_page(cfg)
