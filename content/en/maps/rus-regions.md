---
slug: rus-regions
title: Russia Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-rus-regions-cover.jpg
summary: Click anywhere on the map of Russia to see each of the 83 federal subjects — republics, krais, oblasts, autonomous okrugs, federal cities — with its Chinese name, capital, population, area and division type; switch coloring between population, area and type, and expand 2,445 districts and cities below. Boundary data from GADM 4.1.
link: /maps/rus-regions/full
order: 30
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Russia, administrative divisions, federal subjects, republics, krais, population, capitals, GADM
---

## Introduction

The largest country in the world by area, divided into 83 federal subjects (republics, krais, oblasts, autonomous okrugs, federal cities). This map spreads Russia's federal subjects on a single map: **click any subject and a card pops up on the right** — its Chinese name, capital, population, area (computed geometrically) and division type.

The map body is built on **GADM 4.1** administrative boundaries, colored by **population** in graded shades by default; the top bar switches between **人口 (population) / 面积 (area) / 类型 (type)** — pick "type" and the subjects are colored by their six categories: republic / krai / oblast / autonomous okrug / autonomous oblast / federal city.

Not satisfied with the first level? Check "区市" (districts/cities) in the lower left to expand **2,445 districts and cities** — the administrative divisions below the federal subjects.

## Features

- **Three metrics, switchable coloring**: **population / area / type** switch with one click; darker means larger values.
- **Click for an instant card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline; the card gives **Chinese name, capital, population, area and division type**.
- **Population on census terms**: taken from the country's most recent census or official estimate (approximate), with the source year noted.
- **Area computed geometrically**: each first-level division's area is computed on the sphere from its geometry (approximate), independent of external statistics.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 2,445 districts and cities**: district/city boundaries as an overlay layer; once enabled, click any unit to see which federal subject it belongs to.
- **Graticule and share links**: a 5° graticule can be overlaid; once a subject is selected, the address bar carries the location state.

## Data Sources and Compliance

Federal subject and district/city boundaries come from **GADM 4.1** (dataset `gadm41_RUS_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Chinese names and capitals follow common translations; population is from the **2021 Russian census** (approximate); areas are computed geometrically on the sphere (approximate); division types come from GADM's ENGTYPE field.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the full GADM 4.1 hierarchy in Shapefile format (national boundary / federal subjects / 2,445 districts and cities), complete in both volume and levels**:

👉 **[GADM 4.1 Russia Vector Data Download](/downloads/gadm41-rus-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any region floats its name and value.
2. Click "人口 / 面积 / 类型" (population / area / type) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a federal subject**: a card pops up on the right, the map zooms to that unit's extent and rings it with color. Capital, population, area and type are right in the card.
4. To see below the first level: check "区 / 市" (districts/cities) in the lower left; once the boundaries appear, click any unit to see which federal subject it belongs to.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: Where does the population data come from, and for which year?</summary>

Population comes from the country's most recent **census or official estimate** (approximate), with the terms noted in the page's "data sources" section: the **2021 Russian census** (approximate). Census years differ between countries, so no cross-country comparison is intended — the figures serve only for coloring and reference within this map.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by each country. Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

## A Reading

Russia is the extreme specimen of "vast land, sparse people": the Sakha (Yakutia) Republic alone covers more than 3 million square kilometers — larger than India — with a population under one million, while the city of Moscow and Moscow Oblast crowd into a corner of the northwest with over 21 million combined. Switch to "类型" (type) and the geographic distribution of the six kinds of federal subjects is interesting too — republics concentrate in the Caucasus and the Volga basin, while krais and oblasts carpet Siberia. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
