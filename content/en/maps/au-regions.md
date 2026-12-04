---
slug: au-regions
title: Australia Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-au-regions-cover.jpg
summary: Click anywhere on the map of Australia to see each of the 6 states, 2 territories and the external territories — population, area, capital, year of joining the federation and a highlight; switch coloring between population and area, and expand 568 local government areas (LGAs) to see the most basic level of administration. Boundary data from GADM 4.1.
link: /maps/au-regions/full
order: 14
date: 2026-10-08
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Australia, administrative divisions, interactive map, geographic visualization, states and territories, GADM, population, area
---

## Introduction

Any account of Australia's geography runs into its one-of-a-kind administrative system: there are no provinces — the federation is made of **6 states plus 2 territories**, with a handful of external territories directly administered by the Commonwealth scattered offshore. Most people can name Sydney and Melbourne offhand, but sorting out how much land New South Wales, Victoria and Queensland each govern, or how many people live in each, is not so easy.

This map spreads Australia's administrative divisions of every level on a single map: **click any state or territory and its fact card pops up on the right** — where its capital sits, how many people live there, how large it is, which year it joined the federation, plus a one-line "highlight."

The map body is built on GADM 4.1 boundaries of Australia, colored by **population** in graded shades — darker means more people. The top bar switches between **人口 (population) / 面积 (area)** — same map, different metric, and you see two entirely different Australias: population is pressed into the southeastern corner, while area sprawls out into the giants of the northwest.

If the state level is not enough, check "地方政府区 (LGA)" (local government areas) in the lower left to see the most basic administrative divisions: all of Australia is cut into **568 local government areas**, typed as City / Region / Area / Shire — click any one to see which state governs it.

## Features

- **Two metrics, switchable coloring**: population (2021 census) and area (km²) switch with one click in the top bar; colors use a log scale, avoiding the effect of "big cities crushing small places into a single shade."
- **Click a state, get its fact card**: the selected block turns transparent to reveal the basemap, ringed by a glowing golden outline — no hunting through dense state borders for the one you just clicked.
- **Three basemaps**: Esri satellite imagery (default, dimmed for thematic work) / terrain hillshade / dark no-basemap. Switch to "深色" (dark) for pure data distribution.
- **Names drawn in-page**: the names of the 11 states and territories are positioned and drawn by the page itself — no extra label tiles or external fonts are requested.
- **Expandable LGAs**: the boundaries of 568 LGAs form an overlay layer; once enabled, click any one for its state and type.
- **Graticule and share links**: a 5° graticule can be overlaid; once a state is selected the address bar carries the location state — share the link and it opens on that state.

## Data Sources and Compliance

State/territory and LGA boundaries come from **GADM 4.1** (dataset `gadm41_AUS_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap with no coordinate offset. Capitals, population (2021 census, ABS), areas and years of joining the federation are hand-compiled, following the Australian Bureau of Statistics (ABS) and state government publications; all figures are approximate, for quick reference only.

**Note on external territories**: the Ashmore and Cartier Islands, the Coral Sea Islands and Jervis Bay are external territories directly administered by the Commonwealth. The first two have no permanent residents, and the Coral Sea Islands serve mainly ecological and meteorological purposes; they are labeled separately on this map and are not counted in the population and area totals of the "major divisions."

## Want the Raw Data?

If you are making your own maps or analysis, download this official vector dataset directly — **three levels: national boundary, states/territories, and local government areas**:

👉 **[GADM 4.1 Australia Vector Data Download](https://planetgis.cn/downloads/gadm41-aus-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any state floats its name, population and capital.
2. Click "人口 / 面积" (population / area) in the top bar to switch the statistic; read the exact magnitudes behind the color depth in the lower-right legend.
3. **Click a state**: the fact card pops up on the right, the map zooms to that state's extent and outlines it in gold. Capital, population, area and highlight are right in the card.
4. To see the most basic administration: check "地方政府区 (LGA)" in the lower left; once the boundaries appear, click any division to see its state and type.
5. To see data without imagery: switch the basemap to "深色" (dark) — the block contrast is clearest.
6. To clear the selection: click the close button at the card's upper right, press `Esc`, or click blank space on the map.

## FAQ

<details>
<summary>Q: Why is Tasmania so far south, and why does it carry an even more southern dot?</summary>

Tasmania's administrative division in GADM includes **Macquarie Island (about 54.5° S)** under its jurisdiction — a sub-Antarctic island, small but administratively part of Tasmania. The default framing therefore focuses on mainland Australia and Tasmania proper; Macquarie Island lies further south — pan the map southward yourself to see it.

</details>

<details>
<summary>Q: Why don't the Coral Sea Islands and the Ashmore and Cartier Islands show population?</summary>

They are Australia's **external territories** with virtually no permanent residents (the Coral Sea Islands are mainly reefs and meteorological stations; the Ashmore and Cartier Islands are a nature reserve). Population is a meaningless metric for them; the cards explicitly note "no permanent residents," and they are excluded from the "major divisions" in the totals.

</details>

<details>
<summary>Q: Why doesn't the color grading look evenly spaced?</summary>

The coloring uses a **log scale** rather than equal intervals: Australia's population spans from the Northern Territory's two hundred-odd thousand to New South Wales' eight-plus million — more than thirty-fold; with equal intervals, nearly every state would squeeze into the palest one or two grades and the map would effectively be uncolored. A log scale reads "rank by order of magnitude," not absolute differences.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

State/territory/LGA boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by the Australian authorities (ABS / state governments). Basemap tiles come from Esri — copyright belongs to Esri and its data providers; this map is for learning and reference.

</details>

## A Reading

Color Australia's states once by population and once by area, and a fact the map betrays at a glance emerges: **in this country, "people" and "land" are mismatched.**

Under population coloring, New South Wales and Victoria alone account for over half the nation, the Sydney–Melbourne corridor along the southeast coast glowing warm; switch to area coloring and the protagonists instantly become Western Australia (about a third of the whole country) plus the vast, sparsely peopled giants of Queensland and the Northern Territory. Queensland, so deep on the population map, turns out merely mid-rank on the area map; while the Northern Territory, sparsest in people, ranks top-three in area. Same boundaries, same states — change the metric and the protagonist changes. That is exactly the point of putting two dimensions in one map: Australia's "large" is in the northwest, its "dense" is in the southeast, and the two have never been in the same place. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
