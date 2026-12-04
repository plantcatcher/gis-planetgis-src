---
slug: cn-terrain-steps
title: China's Three Topographic Steps · High West, Low East
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-cn-terrain-steps-cover.jpg
summary: The Qinghai-Tibet Plateau, the plateaus and basins, the eastern plains — China's terrain cut into three giant stairs by elevation on a single map. Click any step for its elevation range, approximate area and representative landforms; the default basemap is dimmed satellite imagery, so how the step boundaries align with real mountain ranges is visible at a glance.
link: /maps/cn-terrain-steps/full
order: 6
date: 2026-10-01
category: Interactive Map
topics: Rivers and Terrain
scope: China
tags: geography, geographic visualization, interactive map, terrain, topography, three topographic steps, DEM, Qinghai-Tibet Plateau
---

## Introduction

China's terrain has a skeleton that is remarkably easy to remember: **high in the west, low in the east, descending in three great steps**.

This is more than a mnemonic. It explains many things — why the great rivers all flow west to east, why hydropower concentrates in the southwest, why the eastern plains grow continuous farmland and cities. What this map does is lift that skeleton out of textbook prose and **compute it from real elevation data, draw it, and make it clickable**.

The extent of the three steps is not hand-drawn schematic lines. The composition uses the public elevation dataset [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen's terrarium-encoded tiles): at build time, the tiles covering China are mosaicked into one DEM and graded by elevation. The first step takes the region above 3,000 m connected to the Qinghai-Tibet Plateau proper, with the Qaidam Basin counted in per the geographic-textbook division (its floor dips below 3,000 m in places) — so that its eastern edge naturally falls along the Kunlun–Qilian–Hengduan mountain line; the boundary between the second and third steps follows the mountain-system alignment given in geography textbooks (Greater Khingan–Taihang–Wu–Xuefeng mountains), so that the Sichuan Basin and the Fen-Wei valley correctly land on the second step instead of being misassigned to the eastern plains merely for being below 500 m.

The computed result: the first step covers about 2.48 million km², the second about 3.99 million, the third about 3.11 million — totaling 9.58 million km², within about 0.2% of the commonly cited 9.6 million km² of China's land area. That number is itself a validation of the grading scheme. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## Features

- **Three step surfaces colored by elevation**: purple, orange and green correspond to above 4,000 m, 1,000–2,000 m and below 500 m respectively — the color-block edges are the stair edges.
- **Click any step for details**: clickable from the "三级阶梯" (three steps) list at upper left or the navigation bar at lower right; the map flies to that step, highlights its boundary, and the upper-right card shows its elevation range, share of national area, approximate area and representative landforms.
- **Unselected steps dim**: only the selected step stays lit, making the contour differences between the three stairs obvious at a glance.
- **Mountain ranges and boundary labels**: the eight boundary ranges — Kunlun, Altun, Qilian and Hengduan (the eastern edge of the first stair) plus Greater Khingan, Taihang, Wu and Xuefeng (the eastern edge of the second stair) — are labeled directly on the map, so why the boundary lies there is visible.
- **Switch to satellite imagery for comparison**: change the basemap to satellite imagery and you can directly see how the step boundaries correspond to real mountain alignments — the lines basically hug the ridgelines.
- **Mobile adaptation**: the info panel collapses into a bottom drawer, the navigation bar scrolls horizontally, the layer panel folds into one row.

![mo_1](https://blogphoto.planetgis.cn/PicGo/2026-10-01-mo_1.jpg)

![mo_2](https://blogphoto.planetgis.cn/PicGo/2026-10-01-mo_2.jpg)



## How to Use

1. Open the map — default is "全国总览" (national overview), all three stairs spread out together, color meaning level.
2. To examine one step: click any entry in the left "三级阶梯" (three steps) list or the navigation bar at lower right; the map flies to that step.
3. The upper-right detail card gives **elevation range, share of national area, approximate area, representative landforms**, plus one observation on why this step deserves attention.
4. To see how boundaries relate to real terrain: switch "图层与底图" (layers & basemap) at lower left to **satellite imagery**, then turn on the third item on the left, **mountain ranges and boundary names**.
5. For the big picture: click **全国总览** (national overview) at upper left to return to the full view and clear the selection.
6. To cross-reference provinces: keep **省级行政区边界** (provincial boundaries) on in "layers & basemap".

## FAQ

<details>
<summary>Q: Why is the third step's boundary a zigzag line rather than a natural terrain line?</summary>

Because the second/third step division is itself a **broad geographic generalization** — defined as "east of the Greater Khingan–Taihang–Wu–Xuefeng line" rather than any fixed elevation. Actual elevations along this line vary greatly by segment (near 1,000 m along the Greater Khingan stretch, only a few hundred meters along Xuefeng), so no single contour can express it. The first step uses the natural connected region of the 3,000 m contour (with Qaidam merged per textbook usage), because the Qinghai-Tibet Plateau's boundary genuinely can be defined by elevation; the second/third boundary can only be expressed by mountain alignment.

</details>

<details>
<summary>Q: Xinjiang's Tarim Basin is only about 800 m up — why is it on the second step?</summary>

Because step assignment looks not only at absolute elevation but also at **the relief relationship with neighboring areas**. The Tarim Basin is enclosed on three sides by the Tianshan, Kunlun and Altun mountains; though its average elevation is only 800–1,000 m, the surrounding ranges generally exceed 4,000 m, so it remains "lowland among highlands" and belongs to the second step. Cutting by elevation threshold alone would misassign this basin to the eastern-plain level — clearly unreasonable, and exactly why this map does not use a single elevation threshold for the second/third division.

</details>

<details>
<summary>Q: How precise is the data? Can it be used for measurement?</summary>

No. The basemap uses z=7 elevation tiles, about 1.2 km per pixel at China's latitudes, so the step boundaries carry errors on the order of 1–3 km. This grading is a **broad expression in the geographic-teaching sense**, for understanding the pattern — not for measurement, demarcation or engineering. For precise elevation use professional DEM data (SRTM, ASTER GDEM, ALOS World 3D, etc.).

</details>

<details>
<summary>Q: How is area computed? Why doesn't the sum equal exactly 9.6 million km²?</summary>

Areas are computed from the graded polygons in longitude-latitude coordinates with longitude-shrinkage correction at each block's central latitude (one degree of longitude at 35°N is only about 82% as long as at the equator). The three steps total 9.58 million km² versus the commonly cited 9.6 million — a difference of about 0.2%, mostly from pixel attribution along boundaries at the DEM's resolution and from differing statistical definitions of land area (whether Hong Kong, Macao, Taiwan and inland waters are included).

</details>

## A Reading

The most easily overlooked thing about the three steps is this: **it is simultaneously an elevation map, a population map and a transportation map**.

The third step takes only a third of the national area yet carries the overwhelming majority of population and cities; the second step is the largest but internally the most uneven — the Tarim and Sichuan basins belong to the same step though their elevations differ by nearly a thousand meters; the first step covers nearly a quarter of the country, yet its habitable areas concentrate in river valleys.

It gets more interesting read against the Yangtze basin map in the same series: the Yangtze sets out on the first step, crosses the basins and gorges of the second, and spreads into the plain water-network of the third — its drop, its hydropower, its shipping conditions are nearly all "given" by the three stairs.
