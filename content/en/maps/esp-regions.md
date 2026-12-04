---
slug: esp-regions
title: Spain Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-esp-regions-cover.jpg
summary: Click anywhere on the map of Spain to see each of the 18 autonomous communities (including Ceuta and Melilla) — Chinese translated name, capital, population, area and a highlight; switch coloring between population, area and region, and expand 52 provinces below. Boundary data from GADM 4.1.
link: /maps/esp-regions/full
order: 18
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Spain, administrative divisions, autonomous communities, Andalusia, Catalonia, interactive map, geographic visualization, population, area, GADM
---

## Introduction

Spain is the most thoroughly decentralized country in Europe: after the 1978 constitution, the nation was divided into **17 autonomous communities (Comunidad Autónoma) plus 2 autonomous cities in North Africa (Ceuta, Melilla)**, many communities with their own language, education system and even police force. This patchwork of "historic nationalities" is hard to explain with a static map — why are Galicia, the Basque Country and Catalonia "special", and how does old Castile on the Meseta press down on the whole peninsula?

This map spreads Spain's autonomous communities on a single map: **click any community and a card pops up on the right** — Chinese translated name, original name, capital, population, area and a one-line highlight.

The map body is built on GADM 4.1 administrative boundaries, colored by **population** in graded shades. The top bar switches between **人口 (population) / 面积 (area) / 区域 (region)**: area coloring highlights Castile and León, the community that is "largest yet emptiest"; pick "region" and the nation splits into five blocks — Green Spain, the Meseta, the Mediterranean east coast, Andalusia, and the islands-and-enclaves group.

Not satisfied with the community level? Check "省 (Provincia)" (provinces) in the lower left to expand **52 provinces** and see how the communities subdivide.

## Features

- **Three metrics, switchable coloring**: population and area use log-scale flamenco-red grading; pick "region" for categorical coloring by the five regions.
- **Click a community, get its card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Chinese and original names side by side**: the detail card gives both the Chinese translation and the Spanish original.
- **Expandable 52 provinces**: provincial boundaries as an overlay layer; once enabled, click any province to see its autonomous community.
- **Graticule and share links**: a 5° graticule can be overlaid; once a community is selected, the address bar carries the location state.

## Data Sources and Compliance

Autonomous-community and provincial boundaries come from **GADM 4.1** (dataset `gadm41_ESP_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Note that GADM merges Ceuta and Melilla into a single "Ceuta y Melilla" feature, and this map counts 18 autonomous-community features accordingly. Chinese translations follow common usage; population is an INE estimate (approximate) and areas are computed geometrically on the sphere — for quick reference only. The map frames the Iberian mainland; **the Canary Islands (18°W) and the North African enclaves require dragging to view**.

**Note**: this map's data is a third-party administrative boundary compilation by a foreign project; its boundary representation does not reflect the Chinese government's position — for cartography involving Chinese territory, please use the official data of the Ministry of Natural Resources' standard map service.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the fullest five-level hierarchy (national boundary / 18 autonomous communities / 52 provinces / 369 comarcas / 8,302 municipalities)**:

👉 **[GADM 4.1 Spain Vector Data Download](/downloads/gadm41-esp-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any community floats its name, population and capital.
2. Click "人口 / 面积 / 区域" (population / area / region) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a community**: the card pops up on the right, the map zooms to that community's extent and rings it with color.
4. To see below the community level: check "省 (Provincia)" (provinces) in the lower left; click any province to see its autonomous community.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: Why 18 "autonomous community features" instead of 17?</summary>

Spain's official count is **17 autonomous communities + 2 autonomous cities** (Ceuta and Melilla, both on Morocco's northern coast). GADM 4.1 merges the two autonomous cities into one "Ceuta y Melilla" feature — together with the 17 communities that makes exactly 18 features. Their combined area is under 30 km², mere specks on the North African coast on this map.

</details>

<details>
<summary>Q: What is the relationship between "autonomous communities" and "provinces"?</summary>

Autonomous communities are Spain's first-level divisions (Comunidad Autónoma) with a high degree of self-government; provinces (Provincia) are the traditional subdivisions below them, 52 nationwide. Some communities are single-province autonomies (Madrid, Murcia and five others); others span multiple provinces (Castile and León has 9). This map makes the provinces an overlay layer — check it to see how the communities subdivide.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Community / provincial boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by the Spanish authorities (the National Statistics Institute INE, the National Geographic Institute IGN). Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

<details>
<summary>Q: Why are the Canary Islands not in the default view?</summary>

The Canary Islands lie at 13.3°–18.2°W (in the Atlantic about 100 km west of Morocco); including them in the default frame would shrink the Iberian mainland too much. This map frames the peninsula proper (including the Balearic Islands) — drag the view left to see the Canaries, which share the "islands and North African enclaves" coloring with Ceuta and Melilla.

</details>

## A Reading

Color Spain once by population and once by area, and the story of "the two Spains" emerges at a glance.

Under area coloring, the protagonists are Castile and León (94,000 km²) and Castilla–La Mancha on the Meseta — a vast dry inland plateau; under population coloring, the protagonists instantly become Madrid (6.77 million), Catalonia (7.78 million) and Andalusia (8.59 million) — three "small pieces" each centered on coast or capital. Big and empty inland, small and dense at the edges: population and wealth flow like water off the plateau toward the two seas — toward Mediterranean Barcelona and Valencia on one side, Atlantic Bilbao and Seville on the other. This "hollowing of the plateau" is the geographic background for understanding Spain's high-speed rail network, its migration flows and its regional independence movements. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
