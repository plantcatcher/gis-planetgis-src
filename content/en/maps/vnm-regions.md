---
slug: vnm-regions
title: Vietnam Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-vnm-regions-cover.jpg
summary: Click anywhere on the map of Vietnam to see each of the 63 province-level divisions (57 provinces + 6 municipalities) — its Chinese translation, capital, population, area and a highlight; switch coloring between population, area and macro-region, and expand 710 districts. Boundary data from GADM 4.1.
link: /maps/vnm-regions/full
order: 22
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Vietnam, administrative divisions, provinces, Hanoi, Ho Chi Minh City, Da Nang, interactive map, geographic visualization, population, area, GADM
---

## Introduction

Vietnam is one of the world's most finely subdivided large countries: this narrow strip of a nation stretching **1,650 km** north to south is cut into **63 province-level divisions (57 provinces + 6 municipalities)** — averaging only about 520,000 people and 5,200 km² each, smaller than many Chinese prefecture-level cities. There is a "sea of people" at each end: the Red River Delta (Hanoi) and the Mekong Delta (the Ho Chi Minh City orbit), joined by a narrow corridor along the South China Sea. For Chinese readers, Vietnamese place names come with built-in "Han-character genes" — Hanoi (河内), Haiphong (海防), Quang Ninh (广宁), Nghe An (义安), Thanh Hoa (清化) are all direct descendants of Sino-Vietnamese readings.

This map spreads Vietnam's province-level divisions on a single map: **click any province or municipality and a card pops up on the right** — Chinese translation, type (province / municipality), the macro-region it belongs to, capital, population, area and a one-line highlight.

The map body is built on GADM 4.1 administrative boundaries, colored by **population** in graded shades by default, in red steps that echo the Vietnamese red. The top bar switches between **人口 (population) / 面积 (area) / 大区 (macro-region)** — pick "macro-region" for categorical coloring by Vietnam's eight official economic regions: the Red River Delta, the Mekong Delta, the Central Highlands (Tay Nguyen), the North Central Coast… The spatial pattern of "a carrying pole shouldering two rice baskets" becomes clear at a glance.

Not satisfied with the provincial level? Check "县 / 郡 / 市社" (districts) in the lower left to expand **710 districts** — the divisions below the provinces.

## Features

- **Three metrics, switchable coloring**: population and area use log-scale red shading; pick "大区" (macro-region) for categorical coloring by the eight economic regions.
- **Click a province for an instant card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline.
- **Chinese translations throughout**: all 63 provinces and municipalities carry their common Chinese renderings (An Giang 安江, Ben Tre 槟椥, Ca Mau 金瓯…) — no need to consult a Sino-Vietnamese dictionary.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 710 districts**: the boundaries of districts (Huyện), urban districts (Quận) and towns (Thị xã) form an overlay layer; once enabled, click any unit to see which province it belongs to.
- **Graticule and share links**: a 5° graticule can be overlaid; once a division is selected the address bar carries the location state.

## Data Sources and Compliance

Province and district boundaries come from **GADM 4.1** (dataset `gadm41_VNM_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Chinese translations follow common usage; population is on the 2019 census terms (approximate) and areas are computed geometrically on the sphere — for quick reference only. Vietnam's administrative divisions run **63 provinces/municipalities → 700-plus districts/towns**; this map follows those terms exactly (the province-merger reform Vietnam has been rolling out around 2025 is not included — GADM 4.1 still reflects the 63-province scheme).

**Territorial statement**: **The Xisha (Paracel) Islands and the Nansha (Spratly) Islands have been an inherent part of Chinese territory since ancient times**, and China holds indisputable sovereignty over them. Verified measurement shows the GADM 4.1 Vietnam data contains no geometry of the above (the data's longitude range is 102.14°E–109.47°E), and this map displays no related content either. This map's data is a third-party administrative boundary compilation by a foreign project; its boundary representation does not reflect the Chinese government's position — for cartography involving China, please use the official data of the Ministry of Natural Resources' standard map service.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **four levels (national boundary / 63 provinces / 710 districts / 11,163 communes and wards), complete in both volume and levels**:

👉 **[GADM 4.1 Vietnam Vector Data Download](/downloads/gadm41-vnm-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any province floats its name, population and capital.
2. Click "人口 / 面积 / 大区" (population / area / macro-region) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a province**: a card pops up on the right, the map zooms to that province's extent and rings it with color. Type (province / municipality), macro-region, capital, population, area and highlight are right in the card.
4. To see below the provincial level: check "县 / 郡 / 市社" (districts) in the lower left; once the boundaries appear, click any unit to see which province it belongs to.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: Why does Vietnam have so many provinces?</summary>

Historically Vietnam long followed a governance tradition of "finely cut provinces," and combined with its long narrow terrain (1,650 km — roughly Beijing to Changsha and back to Zhengzhou), one province's management radius is naturally limited. Sixty-three province-level units bring fierce intra-national competition and investment-promotion flexibility — the institutional signature of Vietnam's "small-province model," in contrast to China's "large-province model" and Japan's "to-dō-fu-ken."

</details>

<details>
<summary>Q: How do "provinces" differ from "municipalities"?</summary>

Of Vietnam's 63 province-level divisions, 6 are centrally-governed municipalities (Thành phố Trung ương): Hanoi, Haiphong, Da Nang, Ho Chi Minh City, Can Tho — and Hue (before its 2025 upgrade Hue was Thua Thien-Hue Province; GADM 4.1 still treats it as a province). The other 57 are provinces (Tỉnh). A municipality subdivides into urban districts (Quận), a province into rural districts (Huyện) — this map's detail cards label each unit's type.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Province / district boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by Vietnam (the General Statistics Office). Basemap tiles come from Esri — copyright belongs to Esri and its data providers. For the territorial compliance statement, see above.

</details>

<details>
<summary>Q: Why can't I see the Xisha and Nansha Islands on the map?</summary>

Because the Xisha (Paracel) Islands and the Nansha (Spratly) Islands are an inherent part of Chinese territory and do not belong to Vietnam's administrative divisions. Verified measurement shows the GADM 4.1 Vietnam data itself (maximum longitude 109.47°E) contains none of that geometry, and this map's conversion additionally applies a positional filter as a backstop, guaranteeing the output never contains related geometry. For territorial boundaries in the official Chinese position, use the data published by the Ministry of Natural Resources' standard map service.

</details>

## A Reading

Color Vietnam once by population and once by area, and this "thin line beside the South China Sea" will tell you its national strategy.

Under population coloring the picture has only two bright spots — Ho Chi Minh City (about 9 million) and Hanoi (about 8.25 million) — plus the dense mid-dark provinces of the two deltas: more than half of Vietnam's population lives in the two great deltas. Switch to area coloring and the protagonists become the big mountainous provinces of the northwest and the Central Highlands (Nghe An, Gia Lai, Dak Lak, Son La) — the domain of hydropower stations, coffee and rubber. **"People at both ends, mountains in the middle, the road on the sea"**: the reason Vietnam cuts its 63 provinces so fine is, at bottom, to allocate resources precisely between two deltas and one corridor. Read this map, then look at Vietnam's manufacturing map — Samsung in Bac Ninh, the Apple supply chain in Nghe An, textiles in Binh Duong — and you will find the foreign-investment distribution and the population coloring are almost the same painting. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
