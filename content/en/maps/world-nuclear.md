---
slug: world-nuclear
title: Global Nuclear Power Plant Distribution Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-world-nuclear-cover.jpg
summary: All 1,387 nuclear power reactor units worldwide spread across a single map: dot size is unit capacity, color is unit status (green operating / blue under construction / yellow planned / orange suspended / gray retired / red cancelled), overlaid with national total-capacity bubbles. Filter by status, filter by capacity threshold, drag the 1950–2040 commissioning timeline — per unit, look up capacity, reactor type, owner and commissioning year; per country, total capacity and status composition.
link: /maps/world-nuclear/full
order: 12
date: 2026-10-07
category: Interactive Map
topics: Energy and Industry
scope: World
tags: geography, geographic visualization, interactive map, nuclear power plants, nuclear power, energy geography, reactors, installed capacity, world geography, data visualization
---

## Introduction

**A distribution map of nuclear power plants is really a chronicle of what was built, what was kept, and what was abandoned.**

Open this map and what jumps out first is not the green dots — it is the **red and gray ones**. Of the 1,387 nuclear units worldwide, **only 363 are operating, while 221 are retired, 357 cancelled, and 51 suspended or mothballed** — **of all the units ever planned or actually built, nearly half never stayed on the grid**. This is information no "nuclear capacity ranking" table can show you: capacity statistics count the living, not the buried.

:::chart stack
title: The six statuses of 1,387 units
items: Operating=363; Cancelled=357; Planned=352; Retired=221; Suspended/mothballed=51; Under construction=43
note: Cancelled and retired together total 578 units — more than the operating fleet. Source: GEM Global Nuclear Power Tracker 2025-09.
:::

The green dots have plenty of character too. Almost all of them crowd into the mid-latitudes of the Northern Hemisphere, along coasts and river mouths: the dense belt of the US East Coast, France's northern littoral, both shores of the English Channel, Ukraine's Dnieper, Russia's Volga, Japan's Pacific coast, Korea's Nakdong River. **The geographic logic of nuclear siting is remarkably single-minded — you need cooling water, stable bedrock, distance from dense population, and a grid connection.** Only a few dozen places in the world satisfy all four at once.

The **third layer of the map is national attitude**. Drag the timeline back from 2040 and three distinct curves appear: the **1970s** were the first Euro-American wave (94 of America's operating units were commissioned before it, starting in 1951); the **1980s** were the Franco-Soviet sprint (180 of the world's operating units were commissioned in 1980–1989, nearly half the operating fleet); the **post-2010** period is a crop of small-reactor and restart projects (the UAE's Barakah in 2021, new units in Russia and Czechia). This curve is not a technology-progress curve — it is a **social-consensus curve**. Both big construction waves happened amid energy crunches or Cold War competition, and both braked hard with safety incidents and cost overruns.

## First, the Ground Rules

This map has one **known gap that must come first**: the source database (GEM Global Nuclear Power Tracker, September 2025 edition) has **no entries for mainland China** in its country breakdown, so this map contains no Chinese nuclear plants either. In East Asia you can see the operating units of Japan, South Korea, and North Korea, but China is blank. **This is not data lost in processing — it is an omission in the source database itself.** Whenever you use this map to discuss the "global nuclear landscape", remember to add China back in: by public statistics, China's operating nuclear capacity ranks among the world's largest, and this map's coverage is not consistent with that.

Two further ground rules: the "total capacity" shown is **the sum of nameplate capacity of all units in the ledger (including retired and cancelled ones)**, not the country's actual operating capacity — the comparable figure is 340.4 GW across the 363 operating units. Also, 362 units carry coordinates marked as **approximate locations** (Location Accuracy = approximate) in the source database, mostly planned and cancelled projects — those points mean "roughly here", not exact plant sites.

## Features

- **Six-color status grouping**: operating 363 / under construction 43 / planned 352 / suspended-mothballed 51 / retired 221 / cancelled 357. Click any status to inspect the geography of that class alone — pick "cancelled", for instance, and the red dots concentrate almost entirely on the US East Coast and Germany, two very different kinds of abandonment.
- **Capacity grading**: unit dot radius scales across seven capacity brackets (0.2 MW to 1,830 MW), with four thresholds — ≥100 / ≥500 / ≥1000 / ≥1500 MW; at the highest, only the world's few dozen largest units remain.
- **National total-capacity bubbles**: one bubble per country/territory for 59 of them, placed at the **capacity-weighted centroid** of that country's units (not the capital), sized and colored in six brackets by total capacity. No world borders are drawn, sidestepping border-representation issues.
- **90-year commissioning timeline**: draggable from 1950 to 2040, replaying nuclear power's two great construction waves and the small-reactor revival in turn.
- **Two layers**: the units layer (1,387 units, per-unit granularity) and the facility-sites layer (485 project-level sites, multi-unit plants merged — click one for its total capacity and unit count; Canada's Bruce, with 12 units and 10,944 MW, is the largest single nuclear site in the world).
- **Per-unit details**: click a unit for capacity, status, reactor type, commissioning year, owner and operator, with a link to the original GEM record.
- **Per-country details**: click a bubble or a row in the left ranking for unit count, total capacity, operating units, six-way status composition and reactor-type composition, with all of the country's units highlighted.
- **Three basemaps**: satellite imagery (Esri World Imagery, auto-darkened beneath the data) / terrain relief / dark thematic-only; name labels and the graticule toggle independently.
- **Mobile adaptation**: the info panel folds into a bottom drawer, and tap tolerance expands automatically.

![hp_1](https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-world-nuclear-hp1.jpg)

![hp_2](https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-world-nuclear-hp2.jpg)

## How to Use

1. The map opens with **satellite imagery + all 1,387 units + global overview**. First read the color structure: the US East Coast, northern France through Ukraine, and Japan-Korea are the four brightest clusters; Africa and South America are essentially blank.
2. Click **"cancelled"** among the statuses. 357 red dots light up alone — **United States 169, Germany 9, Spain 9, Ukraine 14**. This is the largest episode in nuclear-industry history of "blueprints drawn, plants never built", concentrated in America's 1980s stagnation peak and Germany's nuclear-exit years.
3. Click **"retired"** for the gray dots: **Germany 36, United Kingdom 36, Japan 27, France 15**. Open Germany — a country of 34,000 MW that once held nearly a seventh of world nuclear capacity — and the map shows **zero operating units**, nothing but a field of gray; the last unit, commissioned in 2011, retired in 2023. This is the single country most worth studying on this map.
4. Drag the timeline to **1990**. Only the early fleets of the United States and Western Europe remain — and you immediately grasp why the geography of nuclear power "looks like a map from the 1980s".
5. Turn on the **facility-sites layer** and fly to the English Channel (the second figure shows exactly this, around zoom 5). **The British and French nuclear belts share one screen**: green is operating, yellow is planned, gray is retired, red is cancelled — four statuses coexisting on the same coastline. Click the pre-selected **Dungeness C** (UK, 1650 MW, cancelled) for its owner and reactor type; shift your eyes to the French side, where **Gravelines** — 8 units, 9,006 MW total — is the world's fourth-largest nuclear site, with Cattenom (5,448 MW / 4 units) and Chooz (3,440 MW / 3 units) to its south. **Nearly all of both countries' nuclear power crowds onto the two stretches of coastline along the Channel and the Bay of Biscay**, because those places satisfy all four conditions at once: cooling water at river mouths, stable bedrock, distance from dense population, proximity to load centers. Open the country details for the reactor-type composition: France runs 70 PWRs, 8 gas-cooled reactors, 3 fast breeders; the UK has 41 gas-cooled reactors, 17 PWRs, 16 small modular reactors — **two entirely different technical lineages crowded onto the same coastline**.

## FAQ

<details>
<summary>Q: Why can't I find China on the map?</summary>

Because the source database, the GEM Global Nuclear Power Tracker, has **no entries for mainland China** in its country breakdown — an omission in the source data itself, not something lost in this map's processing. **Any use of this map to discuss the global nuclear landscape must add China back in**: by the public statistics of national energy authorities, China's operating nuclear capacity ranks among the world's largest and is inconsistent with this map's coverage. The units of South Korea, Japan, and North Korea are all on the map — East Asia is not entirely blank.

</details>

<details>
<summary>Q: That huge orange bubble in Africa looks strange — is it a mistake?</summary>

That is **Uganda**: 16 units, 18,000 MW total capacity — all in "planned" status (first and last commissioning years both 2031), with 14 units' reactor types unspecified. So its total capacity ranks 12th in the world, yet it has **zero operating units** — open the country details and you will see no operating units at all. This bubble is exactly what it means for this map to distinguish "plans" from "reality": counting only operating capacity, Uganda would not appear at all. Likewise, **Poland's 56 units (21,000 MW, all planned), Turkey's 12, Vietnam's 8, and Kenya's 5** are all nuclear ambitions not yet on the ground.

</details>

<details>
<summary>Q: Why do "total capacity" and "operating capacity" differ so much?</summary>

Because the map's total capacity is **the nameplate sum of all units in the ledger, including retired and cancelled ones**. Of America's first-place 323,000 MW, only 102,000 MW is operating — the rest is contributed by 169 cancelled, 45 retired, and 92 planned units. **To compare countries' real operating scale, click "operating" among the statuses** (363 units, 340.4 GW combined) — the ranking immediately re-sorts to the United States 102,000 MW, France 66,000, Russia 29,000, South Korea 27,000. **That is the true geography of the 340 GW actually generating power today.**

</details>

<details>
<summary>Q: Do the gray dots mean missing data?</summary>

No. **Capacity figures are complete for all 1,387 units in the database** (minimum 0.2 MW, maximum 1,830 MW); gray means the **status is retired or cancelled**, not missing measurement. What is genuinely missing is the **commissioning year**: 830 units have it recorded, 557 do not — mostly planned and cancelled units (never built, so naturally no year). These are excluded when the timeline filter is applied, and the interface shows the excluded count in real time.

</details>

<details>
<summary>Q: Which nuclear plant has the largest capacity?</summary>

By **single unit**, the world's largest is Finland's Olkiluoto 4 (1,830 MW, PWR) — **but its status is "cancelled"**. The largest operating unit is Olkiluoto 3 (1,720 MW, commissioned 2022). By **site**, Canada's Bruce nuclear plant totals 10,944 MW across 12 units, the largest single nuclear site in the world; followed by India's Jaitapur (6 units / 10,380 MW), Russia's Kursk (9 units / 10,120 MW), and France's Gravelines (8 units / 9,006 MW).

</details>

<details>
<summary>Q: Can this data be used for precise statistics?</summary>

**For geographic patterns, relative relationships, and historical trends, it is reliable; for looking up a country's current operating capacity, it is incomplete.** Known limitations: ① China is missing; ② small reactors and projects under construction not yet in the database may be omitted; ③ proposed-project coordinates are mostly approximate; ④ some reactor-type fields remain untranslated English abbreviations (scattered entries like ABWR, HWGCR). For precise figures, consult national energy authorities or the IAEA's annual statistics.

</details>

## A Reading

Spread 1,387 units out on one map and some things become visible that no capacity ranking can show.

**"Built" and "kept" are two different countries.** Of America's 410 units, only 94 are operating — **169 cancelled, 92 planned** — making it the only country in the world with both the largest operating capacity and the largest cancellation volume. This contrast is not a decision-making failure but a **side effect of industrial capability**: only countries capable of designing, building, financing, and operating 1,000 MW-class units ever queue up dozens of projects at once; and what fraction of queued projects gets built depends on capital costs and regulatory patience. **Germany is the other extreme**: 34,000 MW, 45 units, zero operating. It is not that it lacked the technology — it decided it no longer wanted it.

**The distribution of reactor types is a fossil of each country's technical preferences.** The world's 665 pressurized-water reactors (PWR) form the absolute majority; the 184 boiling-water reactors (BWR) concentrate almost entirely in Japan (45) and the United States (89) — **the BWR is an American specialty, inherited wholesale by Japan**. Meanwhile the UK's 41 gas-cooled reactors, Russia's 25 graphite-moderated water-cooled reactors, and Canada's 26 heavy-water reactors are all imprints of their respective industrial bases. **There is no reactor type that is the "optimal solution" — only the solution "we could build at the time and maintain afterwards".**

**The 352 planned units are a bill forty years overdue.** The world has 363 operating units and 352 planned ones — nearly the same number. And among the planned units' reactor types, **small modular reactors (SMR) number 140**, the third-largest category (after PWR 665 and BWR 184). SMRs are almost entirely unbuilt: they are the protagonists of the post-2010 "nuclear renaissance" narrative, and also the category with the highest cancellation and suspension rates. **These 352 units will mostly never turn into reinforced concrete** — but they mark how much each country is willing to pay for energy security. Poland's 56 all-planned units are the most candid expression of that willingness.

**The age distribution of the operating fleet says more than installed capacity.** Of the 363 operating units, **180 were commissioned in the 1980s and 68 in the 1970s**; the 1990s contributed only 40, the twenty years of 2000–2010 combined just 50, and the post-2020 period 23. **The median age of the world's operating nuclear fleet is over 35 years.** This means the critical task of the next two decades is not new construction but **life extension, refueling, and capacity-factor management** — whether a unit commissioned in 1985 can run to age 60, whether it can win a life-extension license, decides the power structure of its home country. **That is why the number "221 retired" deserves a look of its own: it is not a story of the past — it is becoming the problem of the future.**

One last thing worth saying is **the blank space**. On this map Africa has only a handful of points — Uganda, South Africa, the UAE — South America only Brazil's 3 units and Argentina's 9, and the whole of South Asia (apart from Pakistan's 6 operating units) is almost entirely white. **Nuclear power remains an option that has only ever existed for a small club of countries** — and that club has barely expanded in fifty years: most of the 28 newcomer countries (of the 59 shown, only 31 have nonzero operating units) are still stuck in the planning stage. A data map's credibility depends precisely on its willingness to draw "almost nothing" faithfully as blank.

## Related Resources

- [Global Nuclear Reactor and Facility Distribution Data SHP (GNPT 2025-09)](/downloads/global-nuclear-power-2025): the original vector data behind this map, downloadable for status/capacity statistics and thematic cartography of your own.
