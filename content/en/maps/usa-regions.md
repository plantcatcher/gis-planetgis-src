---
slug: usa-regions
title: United States Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-usa-regions-cover.jpg
summary: Click anywhere on the map of the United States to see each of the 50 states plus the District of Columbia — Chinese name, capital, population, area and division type; switch coloring between population, area and type, and expand 3,148 counties below. Boundary data from GADM 4.1.
link: /maps/usa-regions/full
order: 30
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: United States, administrative divisions, USA, states, population, capitals, District of Columbia, interactive map, GADM
---

## Introduction

Fifty states plus the District of Columbia, spanning the North American continent and reaching far into the Pacific. This map spreads the states of the US on a single map: **click any state and a card pops up on the right** — its Chinese name, capital, population, area (computed geometrically) and division type.

The map body is built on **GADM 4.1** administrative boundaries, colored by **population** in graded shades by default; the top bar switches between **人口 (population) / 面积 (area) / 类型 (type)** — pick "type" to distinguish states from the federal district.

Not satisfied with the first level? Check "县" (counties) in the lower left to expand **3,148 counties** — the administrative divisions below the states.

## Features

- **Three metrics, switchable coloring**: **population / area / type** switch with one click; darker means larger values.
- **Click for an instant card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline; the card gives **Chinese name, capital, population, area and division type**.
- **Population on census terms**: taken from the country's most recent census or official estimate (approximate), with the source year noted.
- **Area computed geometrically**: each first-level division's area is computed on the sphere from its geometry (approximate), independent of external statistics.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 3,148 counties**: county boundaries as an overlay layer; once enabled, click any unit to see which state or federal district it belongs to.
- **Graticule and share links**: a 5° graticule can be overlaid; once a state is selected, the address bar carries the location state.

## Data Sources and Compliance

State/federal-district and county boundaries come from **GADM 4.1** (dataset `gadm41_USA_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Chinese names and capitals follow common translations; population is from the **2020 United States census** (approximate); areas are computed geometrically on the sphere (approximate); division types come from GADM's ENGTYPE field.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the full GADM 4.1 hierarchy in Shapefile format (national boundary / states / federal district / 3,148 counties), complete in both volume and levels**:

👉 **[GADM 4.1 USA Vector Data Download](/downloads/gadm41-usa-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any region floats its name and value.
2. Click "人口 / 面积 / 类型" (population / area / type) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a state**: a card pops up on the right, the map zooms to that unit's extent and rings it with color. Capital, population, area and type are right in the card.
4. To see below the first level: check "县" (counties) in the lower left; once the boundaries appear, click any unit to see which state or federal district it belongs to.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: Where does the population data come from, and for which year?</summary>

Population comes from the country's most recent **census or official estimate** (approximate), with the terms noted in the page's "data sources" section: the **2020 United States census** (approximate). Census years differ between countries, so no cross-country comparison is intended — the figures serve only for coloring and reference within this map.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by each country. Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

## A Reading

America's population map is one of "dense east, sparse west": California, Texas and Florida alone account for nearly thirty percent of the national population, while the small dense states of New England in the northeast merge into continuous urban fabric; Alaska, meanwhile, is bigger than Texas yet holds fewer than 750,000 people. Switch to "类型" (type) and only the District of Columbia, seat of the capital, stands apart from every state. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
