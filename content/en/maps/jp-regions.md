---
slug: jp-regions
title: Japan Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-jp-regions-cover.jpg
summary: Click anywhere on the map of Japan to see each of the 47 prefectures — its kanji name, type, which of the 8 regions it belongs to, capital, 2020 population, area and a highlight; switch coloring between population, area and region, and expand 1,811 municipalities to see the most basic level of administration. Boundary data from GADM 4.1.
link: /maps/jp-regions/full
order: 16
date: 2026-10-08
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Japan, administrative divisions, prefectures, regions of Japan, interactive map, geographic visualization, population, area, GADM
---

## Introduction

Any account of Japan's geography runs into its one-of-a-kind administrative system: there are no provinces, only **47 first-level divisions** in four flavors of name — **1 to (metropolis: Tokyo) · 1 do (circuit: Hokkaido) · 2 fu (urban prefectures: Kyoto, Osaka) · 43 ken (prefectures)**. Even more distinctive, these prefectures are grouped by geography and history into **8 "regions" (chihō)**: Hokkaido, Tōhoku, Kantō, Chūbu, Kinki, Chūgoku, Shikoku and Kyūshū. Most people can name Tokyo and Osaka offhand, but sorting out which prefectures "Kantō" and "Kinki" each govern, or whether Aichi or Fukuoka has more people, is not so easy.

This map spreads Japan's administrative divisions of every level on a single map: **click any prefecture and its fact card pops up on the right** — kanji name, which type it is, which region it belongs to, where its capital sits, how many people live there, how large it is, plus a one-line "highlight."

The map body is built on GADM 4.1 boundaries of Japan, colored by **population** in graded shades by default — darker means more people. The top bar switches between **人口 (population) / 面积 (area) / 地方 (region)** — population and area reveal the contrast of "small prefectures, big cities," while "region" cuts the whole country into 8 blocks and lays out Japan's regional pattern at a glance.

If the prefecture level is not enough, check "市町村" (municipalities) in the lower left to see the most basic administrative divisions: all of Japan is cut into **1,811 municipalities** (shi cities, machi towns, mura villages and special wards) — click any one to see which prefecture governs it.

## Features

- **Three metrics, switchable coloring**: population (2020 national census) and area (km²) use log-scale red shading; pick "地方" (region) for categorical coloring by the 8 regions, presenting the regional pattern directly.
- **Click a prefecture, get its fact card**: the selected block turns transparent to reveal the basemap, ringed by a glowing red outline — no hunting through dense prefecture borders for the one you just clicked.
- **Three basemaps**: Esri satellite imagery (default, dimmed for thematic work) / terrain hillshade / dark no-basemap. Switch to dark for pure data distribution.
- **Names and labels drawn in-page**: the kanji names of all 47 prefectures and the 8 region labels are positioned and drawn by the page itself — no extra label tiles or external fonts are requested.
- **Expandable municipalities**: the boundaries of 1,811 municipalities form an overlay layer; once enabled, click any one for its prefecture and type.
- **Graticule and share links**: a 5° graticule can be overlaid; once a prefecture is selected the address bar carries the location state — share the link and it opens on that prefecture.

## Data Sources and Compliance

Prefecture and municipality boundaries come from **GADM 4.1** (dataset `gadm41_JPN_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap with no coordinate offset. Kanji names come from GADM's local-name field (NL_NAME_1); population is from the **2020 national census (Statistics Bureau, Ministry of Internal Affairs and Communications)** and areas are approximate — for quick reference only. Japan's administrative divisions comprise **1 to · 1 do · 2 fu · 43 ken**, subdivided into 8 regions and 1,811 municipalities; this map follows those terms exactly.

**Note**: the capital region (Tokyo) and Hokkaido's outlying islands (the Ogasawara Islands, Amami, Sōya etc.) are grouped into their respective divisions in GADM; the framing focuses on the main Japanese archipelago — pan the map yourself to reach the outlying islands.

### Statement on the Diaoyu Islands and Their Affiliated Islands

**The Diaoyu Islands and their affiliated islands have been an inherent part of Chinese territory since ancient times, and China holds indisputable sovereignty over them.**

The original GADM 4.1 data, following the Japanese position, incorporates the Diaoyu Islands and their affiliated islands into "Ishigaki City, Okinawa Prefecture." That representation neither reflects nor changes the position of the Chinese government. This site has **removed the Diaoyu Islands and their affiliated islands entirely** from this map's vector data: no prefecture or municipality polygon feature or derived image on this map contains their geometry — in other words, the extent of Japanese administrative divisions shown here does not constitute recognition of any island's attribution.

## Want the Raw Data?

If you are making your own maps or analysis, download this official vector dataset directly — **three levels: national boundary, 47 prefectures, 1,811 municipalities, with Japanese kanji names**:

👉 **[GADM 4.1 Japan Vector Data Download](https://planetgis.cn/downloads/gadm41-jpn-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any prefecture floats its name, population and capital.
2. Click "人口 / 面积 / 地方" (population / area / region) in the top bar to switch the statistic; read the exact magnitudes behind the color depth in the lower-right legend.
3. **Click a prefecture**: the fact card pops up on the right, the map zooms to that prefecture's extent and outlines it in red. Type, region, capital, population, area and highlight are right in the card.
4. To see the most basic administration: check "市町村" (municipalities) in the lower left; once the boundaries appear, click any division to see its prefecture and type.
5. To see data without imagery: switch the basemap to "深色" (dark) — the block contrast is clearest.
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: Why is Tokyo a "to" (metropolis) rather than a "ken" (prefecture)?</summary>

Japan's first-level divisions come in four natures: exactly one "to" (Tokyo Metropolis), one "do" (Hokkaido), two "fu" (Kyoto-fu, Osaka-fu), and 43 "ken" — everything else. This naming has been inherited since the Meiji Restoration, and "to-dō-fu-ken" together is the collective term for all of Japan's first-level divisions. Tokyo Metropolis additionally governs 23 special wards (such as Shinjuku and Shibuya), making it administratively distinctive.

</details>

<details>
<summary>Q: What is the relationship between "regions" and prefectures?</summary>

The "regions" are Japan's traditional geographic macro-divisions (chihō kubun) — eight nationwide: Hokkaido, Tōhoku, Kantō, Chūbu, Kinki, Chūgoku, Shikoku, Kyūshū. They form an **informal but conventional** regional layer above the prefectures — weather forecasts, economic spheres and courier zones all follow them. Aichi and Shizuoka, for instance, both belong to the Chūbu region; Tokyo and Kanagawa both belong to Kantō. This map makes "region" an independent coloring dimension precisely to help you read this regional logic.

</details>

<details>
<summary>Q: Why doesn't the color grading look evenly spaced?</summary>

Population and area both use a **log scale** rather than equal intervals: Japan's population spans from Tottori's 550,000 to Tokyo's 14 million — more than twenty-fold; areas span from Kagawa (smallest) to Hokkaido (largest), more than forty-fold. With equal intervals nearly every prefecture would squeeze into the palest one or two grades and the map would effectively be uncolored. A log scale reads "rank by order of magnitude," not absolute differences.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Prefecture / municipality boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by Japan (the Geospatial Information Authority / the Ministry of Internal Affairs and Communications). Basemap tiles come from Esri — copyright belongs to Esri and its data providers; this map is for learning and reference. The Diaoyu Islands and their affiliated islands have been removed from the original data — see the statement above.

</details>

<details>
<summary>Q: Why can't I find the Diaoyu Islands on the map?</summary>

Because the Diaoyu Islands and their affiliated islands **have been an inherent part of Chinese territory since ancient times** and do not belong to Japan's administrative divisions. The original GADM data drew them into "Ishigaki City, Okinawa Prefecture" — a representation that does not reflect the Chinese government's position — and this site has removed them from this map's vectors. For territorial boundaries in the official Chinese position, use the data published by the Ministry of Natural Resources' standard map service.

</details>

## A Reading

Color Japan's prefectures once by population and once by area, and a fact the map betrays at a glance emerges: **in this country, "people" and "land" are mismatched too.**

Under population coloring, the Kantō region (Tokyo, Kanagawa, Saitama, Chiba) alone accounts for over forty percent of the nation, Tokyo glowing deep red as a single dominant pole; switch to area coloring and the protagonist instantly becomes Hokkaido (about a fifth of the country) plus those vast, sparsely peopled prefectures of the north and west. Hokkaido and Iwate — so pale on the population map — turn darkest on the area map, while Tokyo and Kanagawa, densest in people, shrink to near-invisibility. Same boundaries, same prefectures — change the metric and the protagonist changes. That is exactly the point of putting several dimensions in one map: Japan's "large" is at its edges, its "dense" is in Kantō, and the two have never been in the same place. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
