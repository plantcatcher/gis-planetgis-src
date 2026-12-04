---
slug: fra-regions
title: France Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-vizmap-fra-regions-cover.jpg
summary: Click anywhere on the map of France to see each of the 13 regions and overseas territories — its Chinese name, capital, population, area and division type; switch coloring between population, area and type, and explore 96 departments/communes. Boundary data from GADM 4.1.
link: /maps/fra-regions/full
order: 30
date: 2026-10-10
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: France, administrative divisions, population, area, type, interactive map, geographic visualization, GADM
---

## Introduction

A core country of Western Europe: 13 metropolitan regions plus a number of overseas territories, an administrative pattern where centralization and regional devolution coexist. This map spreads France's regions and overseas territories on a single map: **click any region or overseas territory and a card pops up on the right** — its Chinese name, capital, population, area (computed geometrically) and division type, plus a one-line highlight.

The map body is built on **GADM 4.1** administrative boundaries, colored by **population** in graded shades by default; the top bar switches between **人口 (population) / 面积 (area) / 类型 (type)** — pick "type" for categorical coloring by division type, laying out the country's structural DNA at a glance.

Not satisfied with the first level? Check "省/市镇" (departments/communes) in the lower left to expand **96 departments/communes** — the administrative divisions below the regions.


## Features

- **Three metrics, switchable coloring**: population uses a log scale (darker means more); area is computed geometrically; pick "类型" (type) for categorical coloring by division type.
- **Click for an instant card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline; the card shows Chinese name / capital / population / area / highlight.
- **Area computed geometrically**: each region and overseas territory's area is computed on the sphere from its geometry (approximate), independent of external statistics.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 96 departments/communes**: department/commune boundaries as an overlay layer; once enabled, click any unit to see which region or overseas territory it belongs to.
- **Graticule and share links**: a 5° graticule can be overlaid; once a unit is selected, the address bar carries the location state.

## Data Sources and Compliance

Region/overseas-territory and department/commune boundaries come from **GADM 4.1** (dataset `gadm41_FRA_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Areas are computed geometrically on the sphere (approximate); division types come from GADM's ENGTYPE field; **population, capitals and Chinese translations are hand-compiled** (common translations + approximate values from national statistical bureaus / censuses), for quick reference only. This map presents administrative boundary geometry only; the way lines are drawn does not represent any position.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the full GADM 4.1 hierarchy in Shapefile format (national boundary / 13 regions and overseas territories / 96 departments/communes / finer levels), complete in both volume and levels**:

👉 **[GADM 4.1 France Vector Data Download](/downloads/gadm41-fra-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any region or overseas territory floats its name, type and area.
2. Click "人口 / 面积 / 类型" (population / area / type) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a region or overseas territory**: a card pops up on the right, the map zooms to that unit's extent and rings it with color. Chinese name, capital, population, area and highlight are right in the card.
4. To see below the first level: check "省/市镇" (departments/communes) in the lower left; once the boundaries appear, click any unit to see which region or overseas territory it belongs to.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: How accurate are the population and capital data?</summary>

Population is taken from approximate values of national statistical bureaus / the most recent census, capitals follow common Chinese translations, and areas are computed geometrically. All three serve quick reference only — for formal use, defer to each country's official publications. GADM data itself carries no population figures; this site's population and capitals are hand-compiled unit by unit.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Region/overseas-territory and department/commune boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by each country. Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

## A Reading

Color France's 13 metropolitan regions by population and Île-de-France (Paris) stands out like a supernova, the surrounding regions cooling off rapidly. Switch to "类型" (type) and beyond the metropolitan regions there are the overseas territories (Corsica, the overseas departments and the like) — equally French, yet sitting at the far ends of the Earth. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
