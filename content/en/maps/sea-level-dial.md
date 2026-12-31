---
slug: sea-level-dial
title: Global Sea Level Rise & Fall Map · From Ice-Age Land Bridges to Future Coasts
cover: /maps/sea-level-dial/vizmap-sea-level-dial-cover.jpg
summary: Drag a global sea-level dial from −120 m to +65 m and watch marine regression expose Beringia, Doggerland and Sundaland, then marine transgression flood low river deltas and coral atolls. Built on a real NOAA ETOPO1 elevation and bathymetry grid with live shoreline recomputation, point elevation probing, an area–elevation curve, latitude cross-sections and a lockable comparison shoreline.
link: /maps/sea-level-dial/full
order: 145
date: 2026-12-27
category: Interactive Map
topics: Rivers and Terrain
scope: World
tags: sea level rise, sea level fall, marine regression, marine transgression, land bridge, continental shelf, elevation, bathymetry, climate change, interactive map
---

## Introduction

Sea level does not only rise. At the Last Glacial Maximum about 21,000 years ago, enormous volumes of seawater were locked in continental ice sheets and global mean sea level stood roughly **120 metres lower** than today. Shallow continental shelves became dry land: Beringia joined Asia to America, a lowland plain filled the North Sea (Doggerland), and the Malay Peninsula, Sumatra, Java and Borneo formed Sundaland.

This map puts both directions of that story into a draggable **sea-level dial**. Pull it down and the sea retreats, revealing ice-age land bridges and ancient river valleys; push it up and the sea advances, redrawing low deltas, lagoons and coral island nations metre by metre. It follows the geological thread of **regression and transgression**, rather than projecting city-by-city inundation under a single emissions scenario.

The basemap is not a buffer drawn around today's coastline. It comes from a real **NOAA ETOPO1** elevation and bathymetry grid (10 arc-minutes, about 18.5 km per cell): land and seafloor share one elevation field, so each change of level updates the affected cells, redraws the shoreline contour and recomputes global land area.

## Features

- Follow the **Ice age tour** from Beringia to the modern Taiwan Strait. Pinch to zoom on touchscreens.
- Explore five regions on demand at 1 arc-minute spacing using [NOAA ETOPO1](https://www.ncei.noaa.gov/products/etopo-global-relief-model). These cover the Taiwan Strait, Yellow and Bohai Seas, Pearl River Delta, Bering Strait and Sunda Shelf.
- Use **Swipe** to compare the current level on the right with today's coast or a locked level on the left. **Share** copies the current view.
- **Two-way sea-level dial (−120 m to +65 m)**: a non-linear scale gives extra room to the sensitive zone around 0 m; drag, nudge, fine-tune or play the full rise-and-fall cycle.
- **Ten geological presets**: Last Glacial Maximum, deglacial land bridges, drowning of Doggerland, Holocene transgression, modern baseline, 2100 high-emissions scenario, full Greenland melt, full Antarctic melt and more — each with a short historical note.
- **Regression / transgression highlights**: newly exposed shelf is tinted warm sand, newly flooded lowland glows cyan, today's 0 m coastline stays as a dashed reference, and any level can be locked as a second comparison shoreline.
- **Area–elevation curve**: shows how many square kilometres lie in each 1 m band from −150 to +100 m, explaining why changes near sea level matter so much; live stats report current land area, gain of exposed shelf and loss to inundation.
- **17 landmark dossiers**: Beringia, Doggerland, Sundaland, Sahul, the Yellow Sea shelf, the Taiwan Strait land bridge, the Dutch lowlands, the Ganges–Brahmaputra Delta, the Yangtze Delta near Shanghai, the Maldives, Venice and others — their status updates with the water level and each card can fly the map to its location.
- **Point probing**: click anywhere to read the cell's elevation, how far above or below the current waterline it sits, and the exact level at which it would emerge or submerge.
- **Latitude cross-section**: slice the globe along any parallel with a segmented vertical axis that magnifies the critical −30 to +30 m band.
- **Deep links**: share `#level=-60&lon=2.2&lat=53.6&zoom=7` to open a specific water level and view.

## Data and Method

- **Elevation and bathymetry**: NOAA ETOPO1 global relief model (public domain), 10 arc-minute median-filtered ice-surface version, clipped to 84°N–62°S (2161×877 cells), quantised to 1 m and zlib-compressed to 1.14 MB for local decompression in the browser.
- **Bathtub model**: global mean sea level is shifted uniformly and compared cell by cell with elevation. It does not account for post-glacial isostatic rebound, land subsidence, sea defences and pumping, ocean gravity and rotation effects, tides or storm surge. It is meant for continental-scale intuition, not site-specific flood forecasting or engineering decisions.
- **Area accounting**: excludes Antarctica (grid clipped at 62°S), so modern non-Antarctic land is about 134.31 million km² (about 148.9 million km² including Antarctica).
- **Reference figures**: Last Glacial Maximum about −120 m; IPCC AR6 SSP5-8.5 likely range for 2100 is 0.65–1.01 m above 1995–2014; Greenland ice sheet holds about 7.4 m of sea-level equivalent, Antarctica about 58 m, and all land ice combined about 65 m.
- **Landmark elevations**: dossiers use representative elevations compiled from public geographic sources to illustrate landform–water-level relationships; probes sample the active grid. At the global display limits of −1200 m and +3000 m, probes fetch the original value on demand.
- Area always uses the global 10′ grid. Only cells with integer elevations strictly above water count as land.

## How to Explore

1. Pull the dial to **−120 m** and follow the golden exposed shelves that reconnect Asia, America, Europe and Southeast Asia; open the Beringia and Doggerland dossiers.
2. Click **−60 m**, zoom into the North Sea or eastern China shelf, and compare the dashed modern shoreline with the active palaeo-shoreline.
3. Return to **0 m**, open the **Latitude cross-section** and choose 31°N (Yangtze estuary) or 52°N (North Sea) to see how flat the critical elevation band is.
4. Push to **+1 m (2100 high emissions)** and **+7 m (Greenland melted)** to see where cyan inundation concentrates: river deltas, lagoons and low atolls.
5. Lock a comparison shoreline and use **Point probing** on a city you care about to read its threshold water level.

## FAQ

<details>
<summary>Q: Why does a 120 m fall expose more than 22 million km² of land?</summary>

Continental shelves are extraordinarily gentle around the Arctic, the Yellow Sea, the North Sea, Sundaland and eastern North America. Every metre of fall exposes broad shallow areas; cumulatively, non-Antarctic land grows from about 134.3 to about 156.4 million km² at −120 m.

</details>

<details>
<summary>Q: Why do some cities look unchanged at +7 m?</summary>

In this elevation-only model, inundation is confined to low-lying coasts, alluvial deltas and coral islands below the target level. Storm surge, drainage and saltwater intrusion can still reach further inland through estuaries, but those processes are not simulated here.

</details>

<details>
<summary>Q: Why is isostatic rebound ignored?</summary>

Ice-sheet unloading does cause land uplift (still active in Scandinavia and around Hudson Bay), and ocean gravity and rotation make local relative sea level vary. Those effects matter on multi-millennial timescales and require dedicated geophysical models; this map deliberately keeps one uniform global waterline so the basic elevation–shoreline relationship stays clear.

</details>

## Further Reading

- [Sea Level Simulation Lab](/works/sealevel-lab): a separate global simulator focused on future climate scenarios.
- [China 3D Terrain Sandbox](/maps/cn-dem-sandbox): real-elevation 3D terrain exploration.
- [All Interactive Maps](/maps): browse more geographic themes.
