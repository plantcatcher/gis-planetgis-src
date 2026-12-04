---
slug: tur-regions
title: Turkey Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-vizmap-tur-regions-cover.jpg
summary: Click anywhere on the map of Turkey to see each of the 81 provinces — its Chinese name, capital, population, area and division type; switch coloring between population, area and type, and explore 929 districts/counties. Boundary data from GADM 4.1.
link: /maps/tur-regions/full
order: 30
date: 2026-10-10
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Turkey, administrative divisions, population, area, type, interactive map, geographic visualization, GADM
---

## Introduction

A NATO country straddling Europe and Asia: 81 provinces, with the Anatolian plateau and Istanbul's Europe-Asia junction as its most distinctive geographic features. This map spreads Turkey's provinces on a single map: **click any province and a card pops up on the right** — its Chinese name, capital, population, area (computed geometrically) and division type, plus a one-line highlight.

The map body is built on **GADM 4.1** administrative boundaries, colored by **population** in graded shades by default; the top bar switches between **人口 (population) / 面积 (area) / 类型 (type)** — pick "type" for categorical coloring by division type, laying out the country's structural DNA at a glance.

Not satisfied with the first level? Check "区/县" (districts/counties) in the lower left to expand **929 districts/counties** — the administrative divisions below the provinces.


## Features

- **Three metrics, switchable coloring**: population uses a log scale (darker means more); area is computed geometrically; pick "类型" (type) for categorical coloring by division type.
- **Click for an instant card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline; the card shows Chinese name / capital / population / area / highlight.
- **Area computed geometrically**: each province's area is computed on the sphere from its geometry (approximate), independent of external statistics.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 929 districts/counties**: district/county boundaries as an overlay layer; once enabled, click any unit to see which province it belongs to.
- **Graticule and share links**: a 5° graticule can be overlaid; once a unit is selected, the address bar carries the location state.

## Data Sources and Compliance

Province and district/county boundaries come from **GADM 4.1** (dataset `gadm41_TUR_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Areas are computed geometrically on the sphere (approximate); division types come from GADM's ENGTYPE field; **population, capitals and Chinese translations are hand-compiled** (common translations + approximate values from national statistical bureaus / censuses), for quick reference only. This map presents administrative boundary geometry only; the way lines are drawn does not represent any position.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the full GADM 4.1 hierarchy in Shapefile format (national boundary / 81 provinces / 929 districts/counties / finer levels), complete in both volume and levels**:

👉 **[GADM 4.1 Turkey Vector Data Download](/downloads/gadm41-tur-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any province floats its name, type and area.
2. Click "人口 / 面积 / 类型" (population / area / type) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a province**: a card pops up on the right, the map zooms to that unit's extent and rings it with color. Chinese name, capital, population, area and highlight are right in the card.
4. To see below the provinces: check "区/县" (districts/counties) in the lower left; once the boundaries appear, click any unit to see which province it belongs to.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: How accurate are the population and capital data?</summary>

Population is taken from approximate values of national statistical bureaus / the most recent census, capitals follow common Chinese translations, and areas are computed geometrically. All three serve quick reference only — for formal use, defer to each country's official publications. GADM data itself carries no population figures; this site's population and capitals are hand-compiled unit by unit.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Province and district/county boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by each country. Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

## A Reading

Color Turkey's 81 provinces by population and the western triangle of Istanbul–Izmir–Ankara clusters dense, while the mountainous east and southeast thin out. Switch to "面积" (area) and the whole picture evens out considerably. As a country straddling Europe and Asia, its first-level provinces subdivide further into nearly a thousand districts and counties. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
