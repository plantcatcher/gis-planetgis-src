---
slug: world-currents
title: World Ocean Currents Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-22-vizmap-world-currents-cover.jpg
summary: All 32 major ocean currents of the world on one map — red for warm currents, blue for cold, particle trails flowing continuously along true directions with cold currents slowed by half. Filter by type or by the five oceans; the North Indian Ocean is the world's only ocean to reverse wholesale — "counterclockwise in winter, clockwise in summer" — switchable with one click; six coastal upwelling fishing grounds (Peru, Benguela, Canary…) are overlaid. Every current carries approximate figures for length, surface speed and transport.
link: /maps/world-currents/full
order: 11
date: 2026-10-22
category: Interactive Map
topics: Rivers and Terrain
scope: World
tags: geography, geographic visualization, interactive map, ocean currents, warm currents, cold currents, ocean, monsoon, upwelling, Peru Current, Gulf Stream, Kuroshio, world geography, data visualization
---

## Introduction

**Ocean currents are the Earth's conveyor belt for heat — and for nutrients.** This map spreads all 32 major ocean currents on a single map: red lines for warm currents, blue for cold, with particle trails streaming continuously along their true directions. At first glance you see two interlocking great rings — the east-west equatorial current systems driven by the low-latitude trade winds, and the east-west mid-latitude systems driven by the westerlies.

**The longest, highest-volume current in the world is not the Gulf Stream — it is the Antarctic Circumpolar Current (the West Wind Drift).** It circles Antarctica once over 21,923 km with no continent in the way, transporting 110–145 Sv (1 Sv = one million cubic meters per second) — more than a hundred times the combined discharge of all the world's rivers into the sea. It locks the cold Antarctic water inside the Southern Ocean, acting as the "thermal isolation belt" of the Earth's climate system. By comparison, the famous Gulf Stream runs about 30 Sv — a quarter of it.

**What truly carries tropical heat to rescue Europe is the Gulf Stream–North Atlantic Current system.** Warm Caribbean water passes through the Florida Strait, runs north along the North American east coast, and turns northeast off Newfoundland to spread out. At the same latitude, Liverpool's average winter temperature is more than 10°C higher than Newfoundland's. The current doing the same job on the Pacific side is the Kuroshio — about 50 Sv, delivered from east of Taiwan all the way to the central Pacific.

**The North Indian Ocean is the world's only ocean to reverse wholesale — "counterclockwise in winter, clockwise in summer."** The winter northeast monsoon pushes its currents westward; the summer southwest monsoon turns the whole sea around to flow east. Switch to "夏季" (summer) and you will also see an anomalous cold current — the Somali Current — flowing southwest along the Horn of Africa, the result of offshore winds stripping away surface water and deep cold water welling up.

**The cold currents along continental west coasts hide four great fishing grounds.** The Peru, Benguela, Canary and California currents are all eastern boundary currents: offshore winds push surface water away, deep nutrients well up, plankton blooms, fish gather. The six gold dots on the map mark these upwelling zones — the Peruvian upwelling once supported about a quarter of the world's fishmeal production.

## Features

- **32 schematic current paths**: 19 warm currents in red (low → high latitude), 13 cold in blue (high → low latitude), rendered in two layers — a base glow plus the main line — with width adapting to zoom.
- **Flow-field particle animation**: 560 particles scattered in the velocity field along current corridors, advecting freely downstream, aging and respawning (the same flow-field template as leaflet-velocity / earth.nullschool), with fading trails and a dark halo; cold currents run at 0.55× speed. Four speed settings: paused / slow / normal / fast. Zooming past level 2.5 adds low-opacity directional arrows.
- **Type filtering**: show only warm currents and the thick bright particle bands along continental east coasts connect into the global heat-transport network; show only cold currents and the upwelling belt along continental west coasts lines up in a row.
- **Five-ocean filtering**: 12 currents in the Pacific, 12 in the Atlantic, 7 in the Indian Ocean, 1 in the Arctic, 2 in the Southern Ocean.
- **North Indian Ocean seasonal switch**: winter shows the northeast-monsoon circulation; summer shows the southwest-monsoon circulation plus the Somali cold current (with the Somali upwelling gold dot appearing alongside).
- **6 coastal upwellings**: Peru, California, Benguela, Canary, Somalia (summer), and the Antarctic Divergence. Gold dots are clickable — the detail card gives the representative fishing grounds, the mechanism, and the current driving it.
- **Per-current details**: length in km (accumulated haversine along the path), surface speed range, approximate transport, endpoints and a description of characteristics; the selected current is highlighted with a white outline.
- **Three basemaps**: Esri satellite imagery (default, dimmed for thematic work — red and blue current axes with streaming particles feel most realistic over true terrain) / terrain hillshade / dark pure-thematic; current name labels and a 20° graticule can be overlaid independently.
- **Mobile adaptation**: the info panel collapses into a bottom drawer, tap tolerance auto-enlarges, and fingers can hit even 2 px-wide current lines (a 12 px transparent hit layer is laid underneath).

![hp_1](https://blogphoto.planetgis.cn/PicGo/2026-10-22-vizmap-world-currents-hp1.jpg)

![hp_2](https://blogphoto.planetgis.cn/PicGo/2026-10-22-vizmap-world-currents-hp2.jpg)

## How to Use

1. Open the map — default is **satellite basemap + all 32 currents + winter**. Take in the large scale first: the two east-west equatorial current systems at low latitudes and the two mid-latitude west-wind systems run parallel to each other, with several thick north-south lines along continental east coasts squeezed in between — those are the western boundary currents: the Kuroshio, the Gulf Stream, the Agulhas.
2. Click "暖流 / 寒流" (warm / cold currents) in the lower left to filter. **Warm only**: the global heat-transport network at a glance. **Cold only**: the upwelling belt along continental west coasts (Peru, Benguela, Canary, California) connects into one "cold ring."
3. Click "夏季" (summer) on the left. The whole North Indian Ocean reverses — particles in the Bay of Bengal switch from westward to eastward; the blue Somali cold current appears along the Horn of Africa, and the Somali upwelling gold dot lights up in the southern Arabian Sea at the same time. Switch back to "冬季" (winter) and everything resets — the only operation in the world that demonstrates both "current reversal" and a "summer cold current" on a single map.
4. Click any current line. The detail card gives **length, surface speed, transport**. Click the West Wind Drift to grasp what 21,923 km means; click the Kuroshio to see how it stretches from east of Taiwan all the way into the central Pacific.
5. Click any gold dot (say, the **Peru upwelling**). The card explains why it produces big fish: year-round offshore southeast trade winds → deep nutrient-rich water wells up → the Peruvian anchoveta fishery. A footnote names the current driving it (the Peru Current).

## FAQ

<details>
<summary>Q: Do the currents cross continents?</summary>

**No.** All current paths were **programmatically land-avoiding** at generation time: every point was tested against vector boundaries of 176 countries worldwide, and points falling on land were pushed outward along the "point → nearest coast" direction to about 40 km offshore, with directional scanning as a fallback in multi-country junction zones. The lines themselves are Catmull-Rom spline-smoothed — so what you see are **rounded, coast-hugging curves**, not hard polylines cutting across land. That is how the two monsoon currents in the Bay of Bengal each detour around Sri Lanka and the Indian peninsula.

</details>

<details>
<summary>Q: Are the current paths measured streamlines?</summary>

**No.** The paths are **schematic axes**: hand-drawn from descriptions of each current's endpoints and course in the NOAA Ocean Service, Encyclopaedia Britannica's "Ocean current" entry and standard oceanography textbooks, with adjacent points spaced 1–3 degrees apart. Real currents meander, bend and spawn eddies (like the Kuroshio's large meander); the axes express only the **main direction and approximate position**. Transport figures (Sv) and speeds are approximate values common in the literature — they vary considerably between studies and should be read as orders of magnitude.

</details>

<details>
<summary>Q: Why don't the particles move at true relative speeds?</summary>

Physically the Gulf Stream (2.5 m/s) is five times faster than the West Wind Drift (0.5 m/s), but animating at true proportions would make slow currents look nearly motionless. This map only preserves **differences in magnitude**: a base speed for warm currents, 0.55× for cold, plus four global speed settings. Particle density is uniform — for transport magnitudes, click a current and read the numbers on its detail card.

</details>

<details>
<summary>Q: Why do the Kuroshio and equatorial currents break in two on the map?</summary>

They cross the 180° meridian (the antimeridian). The Kuroshio's tail swings from 178°E to 174°W — drawn as a planar straight line, MapLibre would paint a horizontal streak across the whole map. The renderer **splits such currents into two segments** wherever adjacent points differ in longitude by 180° or more; the two segments join seamlessly at opposite ends of the world — pan the map to either edge of the Pacific and they connect.

</details>

<details>
<summary>Q: What unit is Sv?</summary>

**Sverdrup (Sv)**, the unit of ocean transport: 1 Sv = one million cubic meters per second. For scale: the combined discharge of all the world's rivers into the sea is about 1.2 Sv, while the West Wind Drift alone exceeds 100 Sv.

</details>

<details>
<summary>Q: Why no coastlines or national boundaries drawn?</summary>

Two reasons. First, this map expresses a **global ocean-scale circulation system** — administrative boundaries would only interfere with reading. Second, it avoids the compliance risks of boundary representation: global ocean thematic maps here uniformly draw no national boundaries, and the upwelling points are all chosen in high-seas fishing areas. The coastline imagery built into the basemap (satellite / hillshade) is unaffected.

</details>

## A Reading

**Ocean gyres are asymmetric — narrow on the west, broad on the east.** Compare the North Pacific: the Kuroshio on the western side is about 100 km wide, flowing at 0.5–2.0 m/s, transporting roughly 50 Sv; the California Current on the eastern side is hundreds of kilometers wide, flowing at 0.2–0.4 m/s, transporting about 4 Sv. A full order of magnitude apart. The cause lies in wind stress acting together with the Earth's rotation — the clockwise North Pacific gyre is "pressed" against the ocean's western side, forming narrow, fast western boundary currents. So all the world's western boundary currents (Kuroshio, Gulf Stream, Agulhas, Brazil) are without exception narrow, fast and warm; all the eastern boundary currents (California, Canary, Benguela, Peru) are broad, slow and cold — and nearly all carry upwelling.

**Where warm and cold currents meet, great fishing grounds appear.** The Hokkaido fishery = Oyashio × Kuroshio; the Grand Banks of Newfoundland = Labrador × Gulf Stream (the Titanic sank right in this convergence zone); offshore Argentina = Falkland × Brazil. The principle is one: where warm and cold waters meet, vertical stirring lifts nutrients off the bottom, plankton blooms, fish gather. On the map it is plain to see — these convergence points all concentrate on the **eastern coasts of continents at mid-to-high latitudes**.

**"Counterclockwise in winter, clockwise in summer" happens only in the North Indian Ocean.** Current directions in the other oceans are stable year-round because the trade winds and westerlies driving them exist year-round. The North Indian Ocean is different: it sits in the monsoon zone, where the winter northeast monsoon and the summer southwest monsoon reverse the wind direction by a full 180°, and surface currents can only follow. Add the cold current that summer offshore winds create off Somalia, and the North Indian Ocean becomes the world's most concentrated oceanic specimen of monsoon climate.

**The Agulhas Current is a "smuggling channel" between two oceans.** It runs south along Africa's southeast coast until the West Wind Drift blocks it at Cape Agulhas; most of it retroflects back into the Indian Ocean, but part leaks through as the "Agulhas leakage," injecting warm Indian Ocean water into the South Atlantic. That warm water then joins the global overturning circulation (AMOC) — the conveyor belt redistributing heat and salinity at planetary scale. One unremarkable current on the map, wired into the climate regulator of the entire Earth.
