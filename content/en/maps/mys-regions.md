---
slug: mys-regions
title: Malaysia Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-vizmap-mys-regions-cover.jpg
summary: Click anywhere on the map of Malaysia to see each of the 16 states and federal territories — its Chinese name, capital, population, area and division type; switch coloring between population, area and type, and expand 144 districts below. Boundary data from GADM 4.1.
link: /maps/mys-regions/full
order: 30
date: 2026-10-11
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Malaysia, administrative divisions, population, area, type, interactive map, geographic visualization, GADM
---

## Introduction

A Southeast Asian country split in two by the South China Sea: 13 states plus 3 federal territories, the urban belt of Peninsular Malaysia facing the rainforests of East Malaysia (Borneo) across the water, the Strait of Malacca one of the busiest shipping lanes on Earth. This map spreads Malaysia's states and federal territories on a single map: **click any state or federal territory and a card pops up on the right** — its Chinese name, capital, population, area (computed geometrically) and division type, plus a one-line highlight.

The map body is built on **GADM 4.1** administrative boundaries, colored by **population** in graded shades by default; the top bar switches between **人口 (population) / 面积 (area) / 类型 (type)** — pick "type" for categorical coloring by division type, laying out the country's structural DNA at a glance.

Not satisfied with the first level? Check "县" (districts) in the lower left to expand **144 districts** — the administrative divisions below the states and federal territories.

## Features

- **Three metrics, switchable coloring**: population uses a log scale (darker means more); area is computed geometrically; pick "类型" (type) for categorical coloring by division type.
- **Click for an instant card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline; the card shows Chinese name / capital / population / area / highlight.
- **Area computed geometrically**: each state and federal territory's area is computed on the sphere from its geometry (approximate), independent of external statistics.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 144 districts**: district boundaries as an overlay layer; once enabled, click any unit to see which state or federal territory it belongs to.
- **Graticule and share links**: a 5° graticule can be overlaid; once a unit is selected, the address bar carries the location state.

## Data Sources and Compliance

State/federal-territory and district boundaries come from **GADM 4.1** (dataset `gadm41_MYS_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Areas are computed geometrically on the sphere (approximate); division types come from GADM's ENGTYPE field; **population, capitals and Chinese translations are hand-compiled** (common translations + approximate values from national statistical bureaus / censuses), for quick reference only. This map presents administrative boundary geometry only; the way lines are drawn does not represent any position.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the full GADM 4.1 hierarchy in Shapefile format (national boundary / 16 states and federal territories / 144 districts / finer levels), complete in both volume and levels**:

👉 **[GADM 4.1 Malaysia Vector Data Download](/downloads/gadm41-mys-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any state or federal territory floats its name, type and area.
2. Click "人口 / 面积 / 类型" (population / area / type) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a state or federal territory**: a card pops up on the right, the map zooms to that unit's extent and rings it with color. Chinese name, capital, population, area and highlight are right in the card.
4. To see below the first level: check "县" (districts) in the lower left; once the boundaries appear, click any unit to see which state or federal territory it belongs to.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: How accurate are the population and capital data?</summary>

Population is taken from approximate values of national statistical bureaus / the most recent census, capitals follow common Chinese translations, and areas are computed geometrically. All three serve quick reference only — for formal use, defer to each country's official publications. GADM data itself carries no population figures; this site's population and capitals are hand-compiled unit by unit.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

State/federal-territory and district boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by each country. Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

## A Reading

Color Malaysia's 16 first-level divisions by population and the weight sits firmly on the west coast of the peninsula: Selangor, wrapping around Kuala Lumpur and Port Klang, is the uncontested population number one; Johor in the south leans on Singapore, with Penang and Kedah in the north next in line. Switch to "面积" (area) and the picture flips instantly — Sarawak and Sabah in East Malaysia together take up over sixty percent of the national land yet hold less than twenty percent of its people. Switch to "类型" (type) and beyond the 13 states (Negeri) there are 3 federal territories — Kuala Lumpur, Putrajaya and Labuan — "non-state" units governed directly by the federal government. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
