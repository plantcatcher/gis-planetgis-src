---
slug: kor-regions
title: South Korea Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-kor-regions-cover.jpg
summary: Click anywhere on the map of South Korea to see each of the 17 province-level units (special city / metropolitan cities / special self-governing city / special self-governing province / provinces) — its Chinese translation, Korean name with hanja, population, area and a highlight; switch coloring between population, area and region, and expand 229 cities, counties and districts. Boundary data from GADM 4.1.
link: /maps/kor-regions/full
order: 19
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: South Korea, administrative divisions, Seoul, Gyeonggi Province, metropolitan cities, interactive map, geographic visualization, population, area, GADM
---

## Introduction

South Korea's administrative divisions are a duel of "capital region vs the rest": among the nation's **17 province-level units**, Gyeonggi Province alone holds some **13.6 million** people — add Seoul (9.59 million) and Incheon (2.95 million), and the capital region packs in half the national population; meanwhile North Gyeongsang Province, the largest by area, holds only a fifth of Gyeonggi's people. The patchwork of **1 special city · 6 metropolitan cities · 1 special self-governing city (Sejong) · 1 special self-governing province (Jeju) · 8 provinces**, together with the Korean hanja names (釜山廣域市 for Busan, 全羅南道 for South Jeolla), feels both familiar and foreign to Chinese readers.

This map spreads South Korea's province-level divisions on a single map: **click any province-level unit and a card pops up on the right** — Chinese translation, Korean name with hanja original, type, administrative center, population, area and a one-line highlight.

The map body is built on GADM 4.1 administrative boundaries, colored by **population** in graded shades by default — a teal scale echoing the peninsula's mountains and seas. The top bar switches between **人口 (population) / 面积 (area) / 圈域 (region)** — pick "region" for categorical coloring by the six macro-regions of the capital region, Chungcheong, Honam, Yeongnam, Gangwon and Jeju, laying out the main axis of Korean political geography at a glance.

Not satisfied with the province level? Check "市 / 郡 / 区" (cities / counties / districts) in the lower left to expand **229 si/gun/gu** — the most basic boundaries.

## Features

- **Three metrics, switchable coloring**: population and area use log-scale teal shading; pick "圈域" (region) for categorical coloring by the six macro-regions.
- **Click a unit, get its card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline.
- **Korean names with hanja**: the detail card gives the Korean name and hanja original (NL_NAME_1) directly, e.g. "대구광역시 | 大邱廣域市" (Daegu Metropolitan City).
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable si/gun/gu**: 229 municipal boundaries as an overlay layer; once enabled, click any unit to see which province-level unit governs it.
- **Graticule and share links**: a 5° graticule can be overlaid; once a unit is selected, the address bar carries the location state.

## Data Sources and Compliance

Province-level and municipal boundaries come from **GADM 4.1** (dataset `gadm41_KOR_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Korean names with hanja come from GADM's local-name field (NL_NAME_1); Chinese translations follow common usage; population is a resident-registration estimate (approximate) and areas are computed geometrically on the sphere — for quick reference only. South Korea's administrative divisions comprise **17 province-level units → 229 si/gun/gu**; this map follows those terms exactly (note: GADM's provincial boundaries reflect the schema around 2023 and do not include recent minor adjustments such as Sejong's expansion).

**Note**: this map's data is third-party administrative boundaries compiled by a foreign project; the way lines are drawn does not represent the position of the Chinese government. For formal cartography involving Chinese territory, use the official data from the Ministry of Natural Resources' standard map service.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the most complete four levels (national boundary / 17 province-level units / 229 si/gun/gu / 3,503 dong-eup-myeon), with Korean hanja names**:

👉 **[GADM 4.1 South Korea Vector Data Download](/downloads/gadm41-kor-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any unit floats its name, population and administrative center.
2. Click "人口 / 面积 / 圈域" (population / area / region) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a unit**: a card pops up on the right, the map zooms to that unit's extent and rings it with color.
4. To see the most basic administration: check "市 / 郡 / 区" in the lower left; once the boundaries appear, click any unit to see which province-level unit governs it.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: What exactly distinguishes "special city / metropolitan city / province"?</summary>

South Korea's 17 province-level units come in five kinds: the **special city** is Seoul alone (서울특별시); the **metropolitan cities** are six (Busan, Daegu, Incheon, Gwangju, Daejeon, Ulsan), all cities of a million-plus; the **special self-governing city** is Sejong alone (the administrative capital established in 2012); the **special self-governing province** is Jeju alone; the remaining eight are ordinary provinces. This map's detail card marks each unit's type and hanja name.

</details>

<details>
<summary>Q: Why is the capital region so extreme?</summary>

Gyeonggi (13.6 million) + Seoul (9.59 million) + Incheon (2.95 million) ≈ 26 million people — roughly half of South Korea's total population and nearly half of its GDP. A single Han River basin holds "half the country," and on the population-colored map Gyeonggi will be the deepest block — the same spatial disease of "single-pole concentration" seen in the Tokyo region and Cairo.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Province-level / municipal boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by the Korean authorities (Ministry of the Interior and Safety, KOSIS). Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

<details>
<summary>Q: Why can't I see North Korea on the map?</summary>

This map only covers the GADM data extent of the Republic of Korea (South Korea); anything north of the Military Demarcation Line (near the 38th parallel) is outside the map. GADM's "KOR" is South Korea's national boundary (including Jeju and the outlying islands) — North Korea is not included (PRK is a separate dataset).

</details>

## A Reading

Color South Korea once by population and once by area, and you find the country's "skeleton" and "flesh" grow in entirely different places.

Under area coloring, North Gyeongsang in Yeongnam, Gangwon and South Jeolla are the three deepest blocks — they hold the peninsula's mountains, coasts and breadbaskets; switch to population coloring and the picture instantly narrows to two bright spots: Gyeonggi and Seoul, every other unit fading pale. Busan, the country's second city, has a population (3.36 million) only a quarter of Gyeonggi's. **The pattern of "one capital region + five macro-regions" makes South Korea one of the most capital-concentrated countries in the world** — which is exactly why policies like the "Sejong administrative capital" and the "comprehensive local-era strategy" keep recurring: imbalance on the map eventually becomes a political agenda. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
