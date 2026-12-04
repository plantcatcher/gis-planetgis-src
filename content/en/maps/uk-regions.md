---
slug: uk-regions
title: United Kingdom Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-uk-regions-cover.jpg
summary: Click anywhere on the map of the United Kingdom to see the population, area, capital and devolution status of the four constituent countries — England, Scotland, Wales and Northern Ireland; switch coloring between population and area, and expand 183 second-level divisions to see the most basic local government units. Boundary data from GADM 4.1.
link: /maps/uk-regions/full
order: 15
date: 2026-10-08
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: United Kingdom, administrative divisions, interactive map, geographic visualization, constituent countries, GADM, population, area, devolution
---

## Introduction

To talk about how the UK is administered, the word "country" needs an asterisk: the United Kingdom is not a federation but a **unitary state** made of **four "constituent countries" — England, Scotland, Wales and Northern Ireland**. Even more counterintuitive: since 1998, Scotland, Wales and Northern Ireland have successively gained their own **devolved parliaments** — while **England, home to some 80% of the UK's population, has none**. This structure, where devolution conspicuously skips the largest piece, is the most intriguing aspect of the UK's administrative geography.

This map spreads the four constituent countries on a single map: **click any one of them and its fact card pops up on the right** — where its capital sits, how many people live there, how large it is, whether it has a devolved parliament, plus a one-line "highlight."

The map body is built on GADM 4.1 boundaries of the UK, colored by **population** in graded shades — darker means more people. The top bar switches between **人口 (population) / 面积 (area)** — same map, different metric, and you see two entirely different Britains: population is pressed into the southeastern corner of England, while area is carried by the Scottish Highlands.

If the constituent-country level is not enough, check "二级行政区" (second-level divisions) in the lower left to see the most basic administrative units: the UK is cut into **183 second-level divisions** (counties / unitary authorities / metropolitan boroughs / districts, etc.) — click any one to see which constituent country governs it.

## Features

- **Two metrics, switchable coloring**: population (ONS mid-2022 estimate) and area (km²) switch with one click in the top bar; colors use a log scale, avoiding the effect of "England crushing the other three into a single pale shade."
- **Click a country, get its fact card**: the selected block turns transparent to reveal the basemap, ringed by a glowing blue outline — no hunting through dense borders for the one you just clicked.
- **Three basemaps**: Esri satellite imagery (default, dimmed for thematic work) / terrain hillshade / dark no-basemap. Switch to "深色" (dark) for pure data distribution.
- **Names drawn in-page**: the names of the 4 constituent countries are positioned and drawn by the page itself — no extra label tiles or external fonts are requested.
- **Expandable second-level divisions**: the boundaries of 183 second-level divisions form an overlay layer; once enabled, click any one for its constituent country and type.
- **Graticule and share links**: a 5° graticule can be overlaid; once a constituent country is selected the address bar carries the location state — share the link and it opens on that region.

## Data Sources and Compliance

Constituent-country and second-level division boundaries come from **GADM 4.1** (dataset `gadm41_GBR_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap with no coordinate offset. Capitals, population (ONS mid-2022 estimate, rolled forward from the 2021/2022 censuses), areas and devolution status are hand-compiled, following ONS and the devolved governments; all figures are approximate, for quick reference only.

**Scope note**: this map covers the UK mainland (the island of Great Britain plus the northeast of the island of Ireland). It does **not** include the Crown Dependencies (the Isle of Man, the Channel Islands) or the British Overseas Territories (Gibraltar, the Falkland Islands, etc.) — these are not part of the UK's constituent-country system administratively and are noted separately.

## Want the Raw Data?

If you are making your own maps or analysis, download this official vector dataset directly — **five levels: national boundary, constituent countries, counties/districts, and civil parishes**:

👉 **[GADM 4.1 UK Vector Data Download](https://planetgis.cn/downloads/gadm41-gbr-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it (using level 1 constituent countries and level 2 second-level divisions).

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any constituent country floats its name, population and capital.
2. Click "人口 / 面积" (population / area) in the top bar to switch the statistic; read the exact magnitudes behind the color depth in the lower-right legend.
3. **Click a constituent country**: the fact card pops up on the right, the map zooms to that region's extent and outlines it in blue. Capital, population, area, devolution status and highlight are right in the card.
4. To see the most basic administration: check "二级行政区" (second-level divisions) in the lower left; once the boundaries appear, click any division to see its constituent country and type.
5. To see data without imagery: switch the basemap to "深色" (dark) — the block contrast is clearest.
6. To clear the selection: click the close button at the card's upper right, press `Esc`, or click blank space on the map.

## FAQ

<details>
<summary>Q: Why doesn't England have its own "capital" or devolved parliament?</summary>

London is both England's largest city and the capital and seat of government of the UK as a whole; but England, as a "constituent country," was **deliberately left out** of the 1998 round of devolution — Scotland, Wales and Northern Ireland each established devolved parliaments, while there is no unified English parliament. That is why the "devolution" field on England's card reads "none." It is both a historical legacy and a long-running focus of debate in British politics.

</details>

<details>
<summary>Q: Is Northern Ireland a "country"? Why is it listed alongside England and Scotland?</summary>

In both GADM's and the UK official schema, England, Scotland, Wales and Northern Ireland are **four parallel constituent countries** of equal status; together they form the "United Kingdom of Great Britain and Northern Ireland." Northern Ireland was partitioned from the island of Ireland in 1921, remained in the UK after the Irish Free State's independence in 1922, and established its own devolved government, seated in Belfast, following the 1998 Good Friday Agreement.

</details>

<details>
<summary>Q: Why doesn't the color grading look evenly spaced?</summary>

The coloring uses a **log scale** rather than equal intervals: UK population spans from Northern Ireland's ~1.91 million to England's ~57.1 million — nearly thirty-fold; with equal intervals, Scotland, Wales and Northern Ireland would all squeeze into the palest one or two grades and the map would effectively be uncolored. A log scale reads "rank by order of magnitude," not absolute differences.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Constituent-country / second-level division boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by the UK authorities (ONS / the devolved governments). Basemap tiles come from Esri — copyright belongs to Esri and its data providers; this map is for learning and reference.

</details>

## A Reading

Color the UK's constituent countries once by population and once by area, and a fact the map betrays at a glance emerges: **in this country, "people" and "land" are mismatched too — and the mismatch is subtler than you'd think.**

Under population coloring, England alone accounts for about 84% of the nation, London and the southeast of England glowing deep; switch to area coloring and the protagonist instantly becomes Scotland — it holds roughly a third of the UK's land but less than a tenth of its residents, the northern Highlands a sweeping emptiness. Scotland, so pale on the population map, turns darkest on the area map; while Northern Ireland, smallest in population, is also smallest in area — a "double low" on both metrics.

Same boundaries, same four countries — change the metric and the protagonist changes. Better yet, overlay "whether each has a devolved parliament" and you find devolution has detoured around the most populous England of all. Population, area and governing power — in the UK, these three things have never aligned in the same place. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
