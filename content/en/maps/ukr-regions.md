---
slug: ukr-regions
title: Ukraine Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-ukr-regions-cover.jpg
summary: Click anywhere on the map of Ukraine to see each of the 27 oblast-level units (24 oblasts + Kyiv city + the Autonomous Republic of Crimea + Sevastopol) — Chinese translated name, Cyrillic original, population, area and a highlight; switch coloring between population, area and orientation, and expand 628 raions-and-cities (the pre-2020 scheme). Boundary data from GADM 4.1.
link: /maps/ukr-regions/full
order: 21
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Ukraine, administrative divisions, oblasts, Kyiv, Odesa, Lviv, interactive map, geographic visualization, population, area, GADM
---

## Introduction

Ukraine is Europe's second-largest country by area (about 600,000 km²), yet its administrative divisions are surprisingly legible: **24 oblasts + Kyiv city + the Autonomous Republic of Crimea + the city of Sevastopol** — 27 oblast-level units in all. The Dnieper cuts the country in half from north to south, serving both as the historic divide between "Left-bank / Right-bank Ukraine" and as an axis of today's economic and political geography.

This map spreads Ukraine's oblast-level divisions on a single map: **click any unit and a card pops up on the right** — Chinese translated name, Cyrillic original, capital, population, area and a one-line highlight.

The map body is built on GADM 4.1 administrative boundaries, colored by **population** in blue grading echoing the Black Sea. The top bar switches between **人口 (population) / 面积 (area) / 方位 (orientation)**: area coloring shows the spatial bulk of the big oblasts like Odesa and Dnipropetrovsk; pick "orientation" for categorical coloring by the five compass groupings — north, center, east, south and west.

Not satisfied with the oblast level? Check "区 / 市" (raions / cities) in the lower left to expand **628 raions-and-cities** — note this is the pre-2020 reform scheme, which happens to show exactly how the grassroots divisions were cut before the reform.

## Features

- **Three metrics, switchable coloring**: population and area use log-scale blue grading; pick "orientation" for categorical coloring by the five compass groupings.
- **Click an oblast-level unit, get its card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline.
- **Cyrillic originals side by side**: the detail card gives both the Chinese translation and the Cyrillic original (NL_NAME_1), e.g. "Одеська".
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 628 raions-and-cities**: the old-scheme boundaries as an overlay layer; once enabled, click any unit to see its oblast.
- **Graticule and share links**: a 5° graticule can be overlaid; once a unit is selected, the address bar carries the location state.

## Data Sources and Compliance

Oblast-level and raion/city boundaries come from **GADM 4.1** (dataset `gadm41_UKR_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Cyrillic originals come from NL_NAME_1; Chinese translations follow common usage; population is the official estimate around 2021 (approximate) and areas are computed geometrically on the sphere — for quick reference only. Two methodological notes: (1) GADM's L1 has 28 features, one of which is an anomalous record whose fields are all "?" — it was removed, and this map counts 27 valid oblast-level units; (2) the raions are the **pre-July-2020 reform scheme** (about 490 raions before the reform, consolidated into 136 after) — this map shows them as found in the source data.

**Note**: entries such as Crimea and Sevastopol' follow the GADM source data exactly in their attribution and boundary representation, implying no position of any kind; this map's data is a third-party administrative boundary compilation by a foreign project — for cartography involving national boundaries, defer to official Chinese publications and the Ministry of Natural Resources' standard map service.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **three levels (national boundary / 28 oblast-level / 629 raions-and-cities), with Cyrillic originals and Latin transliterations**:

👉 **[GADM 4.1 Ukraine Vector Data Download](/downloads/gadm41-ukr-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any oblast-level unit floats its name, population and capital.
2. Click "人口 / 面积 / 方位" (population / area / orientation) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click an oblast-level unit**: the card pops up on the right, the map zooms to that unit's extent and rings it with color. Cyrillic original, type (oblast / city with special status / autonomous republic) and capital are right in the card.
4. To see the pre-reform grassroots divisions: check "区 / 市（旧口径）" (raions / cities, old scheme) in the lower left; click any unit to see its oblast.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: Why 27 units instead of the oft-quoted 24+2?</summary>

Ukraine's standard count is **24 oblasts + Kyiv city** (a city with special status) = 26 basic units, plus the Autonomous Republic of Crimea and the city of Sevastopol (whose status is disputed). GADM 4.1 records 28 L1 features (Crimea and Sevastopol listed separately); the anomalous all-"?" record was removed during this map's conversion, leaving 27 valid oblast-level units.

</details>

<details>
<summary>Q: Why doesn't the raion count match the 136 mentioned in the news?</summary>

This map's raion layer comes from GADM 4.1, which records the **pre-July-2020 reform** divisions (497 raions + 131 cities, 628 in total). The reform consolidated the country's roughly 490 raions into 136, and the new boundaries have not yet entered GADM 4.1. For current-scheme statistics, defer to official Ukrainian data; this layer suits looking at how the grassroots were cut "before the reform".

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Oblast-level / raion-and-city boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by the Ukrainian authorities (the State Statistics Service, the State Service of Geodesy, Cartography and Cadastre). Basemap tiles come from Esri — copyright belongs to Esri and its data providers. For the treatment of sensitive entries such as Crimea, see the note above.

</details>

## A Reading

Color Ukraine once by population and once by area, and the "axiality" of the Dnieper and the "weight" of the Donbas both take shape at once.

Under population coloring, the deepest blocks string along two lines: one is Kyiv — nearly 3 million people in a single dominant city; the other runs through Donetsk, Dnipropetrovsk and Kharkiv in the east, where the Soviet-era coal, steel and machinery belt remains densely populated even after years of conflict have pushed people southward and westward. Under area coloring, the darkest shifts to Odesa in the south and Dnipropetrovsk and Luhansk in the east — Black Sea ports and industrial hinterland occupying the spatial core. **The three jigsaw pieces of economic geography — the black-earth farming belt (center-west), the coal-steel belt (east) and the port belt (south) — are cut by 27 oblast-level units into this country's skeleton**. Understand this map, and you understand why those place names keep recurring in the news. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
