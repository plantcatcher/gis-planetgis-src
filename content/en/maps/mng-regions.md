---
slug: mng-regions
title: Mongolia Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-mng-regions-cover.jpg
summary: Click anywhere on the map of Mongolia to see each of the 21 provinces (Aimag) plus the capital Ulaanbaatar — Chinese translated name, provincial capital, population, area and a highlight; switch coloring between population, area and natural regions, and expand 327 sums to see the most basic administrative units. Boundary data from GADM 4.1.
link: /maps/mng-regions/full
order: 20
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Mongolia, administrative divisions, provinces, Ulaanbaatar, Gobi, sums, interactive map, geographic visualization, population, area, GADM
---

## Introduction

Mongolia is one of the least densely populated countries on Earth: **1.56 million km² of territory (18th in the world) holds only about 3.4 million people** — barely more than 2 per square kilometer. The administrative divisions are accordingly "giant provinces, tiny populations": **21 provinces (Aimag) plus the capital Ulaanbaatar** nationwide, subdivided into **330-plus sums (Sum)** averaging under 1,000 people each. Half the population lives in the single city of Ulaanbaatar; the other half is scattered across 1.55 million km² of steppe, Gobi and mountains.

This map spreads Mongolia's provincial divisions on a single map: **click any province or city and a card pops up on the right** — Chinese translated name, provincial capital, population, area and a one-line highlight.

The map body is built on GADM 4.1 administrative boundaries, colored by **population** in steppe-green grading. The top bar switches between **人口 (population) / 面积 (area) / 自然区域 (natural regions)**: area coloring showcases the vastness of Ömnögovi's 160,000 km²; pick "natural regions" and the nation splits into four blocks — the western mountains, the Khangai center, the Gobi belt and the eastern steppe — the zonation of the nomadic economy at a glance.

Not satisfied with the provincial level? Check "苏木 (Sum)" in the lower left to expand **327 sums** and see the most basic administrative divisions.

## Features

- **Three metrics, switchable coloring**: population and area use log-scale steppe-green grading; pick "natural regions" for categorical coloring by the four regions.
- **Click a province or city, get its card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap. "Terrain hillshade" also brings out the texture of the steppe beautifully.
- **Expandable sums**: the boundaries of 327 sums form an overlay layer (with Cyrillic original names); once enabled, click any sum to see its province.
- **Graticule and share links**: a 5° graticule can be overlaid; once a unit is selected, the address bar carries the location state.

## Data Sources and Compliance

Provincial/city and sum boundaries come from **GADM 4.1** (dataset `gadm41_MNG_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Chinese translations follow common usage; population is a public estimate (approximate) and areas are computed geometrically on the sphere — for quick reference only. Mongolia's administrative divisions are **21 provinces + the capital → 330-plus sums**, and this map strictly follows that structure.

**Note**: this map's data is a third-party administrative boundary compilation by a foreign project; its boundary representation does not reflect the Chinese government's position — for cartography involving Chinese territory, please use the official data of the Ministry of Natural Resources' standard map service.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the lightest three-level set (national boundary / 22 provinces-and-city / 327 sums, archive only 0.49 MB), with Cyrillic original names at the sum level**:

👉 **[GADM 4.1 Mongolia Vector Data Download](/downloads/gadm41-mng-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any province or city floats its name, population and capital.
2. Click "人口 / 面积 / 自然区域" (population / area / natural regions) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a province or city**: the card pops up on the right, the map zooms to that unit's extent and rings it with color.
4. To see the most basic administration: check "苏木 (Sum)" in the lower left; once the boundaries appear, click any sum to see its province and Cyrillic original name.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: What is the relationship between "provinces (Aimag)" and "sums (Sum)"?</summary>

The aimag (аймаг) is Mongolia's first-level division — 21 nationwide, with the capital Ulaanbaatar a separate municipal unit. Below them are sums (сум), 330-plus nationwide, roughly township-level; sums subdivide further into bags. This map makes the sums an overlay layer — check it to see how the provinces subdivide.

</details>

<details>
<summary>Q: Why is Ulaanbaatar the only bright spot on the population map?</summary>

Of Mongolia's ~3.4 million people, Ulaanbaatar alone holds about half (1.66 million); with herders continuing to migrate to the city, most other provinces have only tens of thousands — the least populous, Govisümber, only about 16,000. This is classic single-pole concentration: everything but the capital is pale on the map not because the data is wrong, but because reality is.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Provincial/city and sum boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by the Mongolian authorities (the National Statistics Office, NSO). Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

<details>
<summary>Q: Why is Bayan-Ölgii special?</summary>

It is Mongolia's only province with a Kazakh majority (about ninety percent of its population is Kazakh), at the country's westernmost tip, bordering in the direction of Russia, China and Kazakhstan. The golden-eagle hunting tradition (berkutchi) survives to this day — the annual autumn Golden Eagle Festival is held near the provincial capital Ölgii, a fact also recorded in this map's detail card.

</details>

## A Reading

Color Mongolia once by population and once by area, and you get two nearly "mutually exclusive" maps.

Under area coloring, the Gobi provinces — Ömnögovi (163,000 km²), Dornogovi, Govi-Altai — dominate the canvas completely: home to dinosaur fossils, the Tavan Tolgoi coal mine and the Oyu Tolgoi copper mine, they are the engine of Mongolia's economic future; under population coloring, these same provinces fade almost entirely to the palest shade, and the only deep block is Ulaanbaatar in the Tuul river valley. **A country whose "center of resources" and "center of population" sit a thousand kilometers apart** — that is why Mongolia builds railways across the Gobi, and why Ulaanbaatar's ger districts swell by tens of thousands a year: the roads of the steppe have always run from pasture toward coal. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
