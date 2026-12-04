---
slug: can-regions
title: Canada Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-can-regions-cover.jpg
summary: Click anywhere on the map of Canada to see each of the 10 provinces and 3 territories — its Chinese name, capital, population, area and division type; switch coloring between population, area and type, and expand 293 census divisions below. Boundary data from GADM 4.1.
link: /maps/can-regions/full
order: 30
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Canada, administrative divisions, provinces, territories, population, capitals, interactive map, GADM
---

## Introduction

The world's second-largest country by area: 10 provinces plus 3 territories, the three northern territories alone taking up nearly 70% of the national land. This map spreads Canada's provinces and territories on a single map: **click any province or territory and a card pops up on the right** — its Chinese name, capital, population, area (computed geometrically) and division type.

The map body is built on **GADM 4.1** administrative boundaries, colored by **population** in graded shades by default; the top bar switches between **人口 (population) / 面积 (area) / 类型 (type)** — pick "type" for categorical coloring by province / territory.

Not satisfied with the first level? Check "普查分区" (census divisions) in the lower left to expand **293 census divisions** — the administrative divisions below the first level.

## Features

- **Three metrics, switchable coloring**: **population / area / type** switch with one click; darker means larger values.
- **Click for an instant card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline; the card gives **Chinese name, capital, population, area and division type**.
- **Population on census terms**: taken from the country's most recent census or official estimate (approximate), with the source year noted.
- **Area computed geometrically**: each first-level division's area is computed on the sphere from its geometry (approximate), independent of external statistics.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 293 census divisions**: census-division boundaries as an overlay layer; once enabled, click any unit to see which province or territory it belongs to.
- **Graticule and share links**: a 5° graticule can be overlaid; once a unit is selected, the address bar carries the location state.

## Data Sources and Compliance

Province/territory and census-division boundaries come from **GADM 4.1** (dataset `gadm41_CAN_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Chinese names and capitals follow common translations; population is from the **2022 Canadian official estimate** (approximate); areas are computed geometrically on the sphere (approximate); division types come from GADM's ENGTYPE field.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the full GADM 4.1 hierarchy in Shapefile format (national boundary / provinces / territories / 293 census divisions), complete in both volume and levels**:

👉 **[GADM 4.1 Canada Vector Data Download](/downloads/gadm41-can-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any region floats its name and value.
2. Click "人口 / 面积 / 类型" (population / area / type) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a province**: a card pops up on the right, the map zooms to that unit's extent and rings it with color. Capital, population, area and type are right in the card.
4. To see below the first level: check "普查分区" (census divisions) in the lower left; once the boundaries appear, click any unit to see which province or territory it belongs to.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: Where does the population data come from, and for which year?</summary>

Population comes from the country's most recent **census or official estimate** (approximate), with the terms noted in the page's "data sources" section: the **2022 Canadian official estimate** (approximate). Census years differ between countries, so no cross-country comparison is intended — the figures serve only for coloring and reference within this map.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by each country. Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

## A Reading

Color Canada once by population and virtually everything north of the 60th parallel turns pale — Nunavut and the Northwest Territories together exceed a third of the national area yet hold fewer than 90,000 people. Ontario, Quebec and British Columbia alone pack in nearly three-quarters of all Canadians, lined up in a narrow ribbon hugging the US border. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
