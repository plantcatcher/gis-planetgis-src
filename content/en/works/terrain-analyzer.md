---
slug: terrain-analyzer
title: Terrain Analyzer
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-03-dixing_cover.jpg
summary: Draw a region on the map and get a complete terrain analysis report in seconds — elevation, slope, cross-section, river network and a written read of the terrain features. Every figure is computed from real DEM data, entirely in your browser, with nothing uploaded to any server.
link: https://terrain.planetgis.cn
order: 2
date: 2026-10-03
category: Terrain Analysis
tags: geography, GIS, DEM, terrain analysis, geovisualization, visualization
---

## Overview

**"What is the terrain of this place actually like?" — one of the oldest questions in geography, and one that used to require a full professional GIS stack to answer.**

Install software, download a DEM, set the projection, run slope, export the map… half a day gone. What most people want is simply: draw an area, see how high and how steep it is, how much it undulates, and ideally walk away with a report they can keep.

The Terrain Analyzer is built for exactly that. It is not "complex GIS software"; it does one thing: **open the page → draw a region → click analyze → get a report**. From opening the site to holding a full terrain analysis — map, charts and written interpretation — usually takes under a minute.

The key point: **all computation happens locally in your browser**. Elevation data comes from a public global DEM, but your drawn region and analysis results never leave the browser — no upload, no logging, no login. Where the terrain data is computed is where it stays.

![dixing_1](https://blogphoto.planetgis.cn/PicGo/2026-10-03-dixing_1.jpg)

![dixing_2](https://blogphoto.planetgis.cn/PicGo/2026-10-03-dixing_2.jpg)

## Features

- **Two ways to select**: a rectangle or a hand-drawn polygon (up to 100 vertices), with an automatic area limit (100 km² by default) and self-intersecting polygons rejected; built-in place-name search flies straight to the target region.
- **Real DEM-derived base metrics**: area, minimum / maximum / mean elevation, total relief, mean / maximum slope, area share by slope class, and an elevation histogram — every value from actual raster computation, not estimation.
- **Seven terrain layers**: contour lines (Marching Squares, with index contours thickened and water noise filtered out), elevation ramp, hypsometric tint, hillshade blend (hypsometric + relief shading), relief shading, slope and aspect.
- **Four derived analyses**:
  - **River network**: Priority-Flood depression filling → D8 flow direction → flow accumulation → adaptive thresholding to extract the network and its density;
  - **Topographic Wetness Index (TWI)**: fixed breakpoint classes, so different regions compare on the same scale;
  - **Curvature**: Zevenbergen & Thorne plan / profile curvature to identify ridges (convex) and valley bottoms (concave);
  - **Viewshed**: ray scanning with Earth-curvature and atmospheric-refraction corrections, default eye height 2 m.
- **Elevation profile**: draw a line on the map to sample a profile along it, with route distance, highest / lowest point, total ascent, total descent and mean slope — directly usable for hike planning and route survey.
- **Extreme-point interaction**: the map automatically marks the highest and lowest points; click either for a card explaining its elevation, coordinates and what it means for the analysis.
- **One-click export**: a PNG screenshot, or a **PDF terrain analysis report** laid out by a custom Canvas 2D engine (region map, metrics, slope / elevation analysis, profile and written interpretation), with complete Chinese glyph rendering.
- **Five basemaps**: AMap satellite imagery first by default (with road labels), plus AMap vector, OSM, Esri satellite and Esri terrain.
- **Mobile-ready with local persistence**: result cards collapse and expand on narrow screens; projects are saved to IndexedDB automatically and survive a refresh or browser restart.

![dixing_3](https://blogphoto.planetgis.cn/PicGo/2026-10-03-dixing_3.jpg)

![dixing_4](https://blogphoto.planetgis.cn/PicGo/2026-10-03-dixing_4.jpg)

## How to Use

1. Open [terrain.planetgis.cn](https://terrain.planetgis.cn); the default basemap is AMap satellite imagery. Type a place name (such as "Mount Everest" or "Qinling") in the search box and the map flies to it.
2. Choose **rectangle select** or **polygon select** and draw the region you want to analyze. If it exceeds 100 km² you are prompted to shrink it.
3. Click **Start analysis**; progress runs through data retrieval, elevation, slope, profile and feature detection — the heavy computation runs in a background Web Worker, so the page never freezes.
4. When it finishes, the result panel on the right is a complete report: base-metric cards at the top, then terrain layers (switch among contour / hillshade / slope and the other five), derived analyses (river network / wetness index / curvature), and elevation distribution plus a profile chart.
5. To see "how the terrain changes from A to B": draw a profile line on the map and total ascent, total descent and mean slope are computed instantly.
6. Click the red dot (highest point) and blue dot (lowest point) on the map for cards explaining their significance.
7. Export when you are happy: keep a **map PNG** for the record, or take away a **PDF report** with the full laid-out analysis document.

## FAQ

<details>
<summary>Q: Where does the elevation data come from, and how accurate is it?</summary>

Elevation comes from the Open-Meteo Elevation API (Copernicus GLO-30 / GLO-90 global DEM), at roughly 30 m resolution, with Terrarium tiles as a fallback source. It is more than enough for regional-scale understanding, teaching and quick reconnaissance; it is not engineering-survey grade and must not be used for cut-and-fill volume accounting or other fine-scale work.

</details>

<details>
<summary>Q: Is my analysis data uploaded?</summary>

No. The Terrain Analyzer is a pure front-end application; your drawn region and every computed result are processed and stored only in your browser (IndexedDB), with no login, no backend and no data upload.

</details>

<details>
<summary>Q: Why is the analysis area capped at 100 km²?</summary>

All computation happens locally in the browser, and larger areas mean far more DEM sampling plus slope and hydrology derivative work. The 100 km² cap exists to preserve the core experience — "results in tens of seconds, page never freezes"; for very large areas the system also automatically lowers the sampling density as a fallback.

</details>

<details>
<summary>Q: Can it replace ArcGIS / QGIS?</summary>

No, and it is not positioned to. Professional GIS is a general-purpose toolbox; the Terrain Analyzer answers one specific question: "What is the terrain of this place actually like?" — draw, get results, get a report. It suits education, teaching, outdoor route survey and the preliminary read of a rapid field reconnaissance.

</details>
