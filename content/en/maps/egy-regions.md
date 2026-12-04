---
slug: egy-regions
title: Egypt Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-egy-regions-cover.jpg
summary: Click anywhere on the map of Egypt to see each of the 27 governorates (Muhafazah) — Chinese translated name, capital, population, area and a highlight; switch coloring between population, area and region, and expand 342 districts (Markaz) below. Boundary data from GADM 4.1.
link: /maps/egy-regions/full
order: 17
date: 2026-10-09
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: Egypt, administrative divisions, governorates, Nile, interactive map, geographic visualization, population, area, GADM
---

## Introduction

Egypt is a country of extreme "misalignment": nearly **1 million km²** of territory, 30th in the world; yet **over 95% of its population** is squeezed into the Nile valley and delta — on a population-colored map, most of the canvas is empty Sahara, and the real "Egypt" is just a thin line beside the oasis. Its administrative divisions are correspondingly distinctive: **27 governorates (Muhafazah)** nationwide, subdivided into **340-plus districts (Markaz)** — among them the New Valley Governorate, occupying forty percent of the national area, and Cairo, a city-governorate packing over ten million people into 2,900 km².

This map spreads Egypt's governorates on a single map: **click any governorate and its fact card pops up on the right** — Chinese translated name, Arabic original, capital, population, area and a one-line highlight.

The map body is built on GADM 4.1's Egyptian administrative boundaries, colored by **population** in graded shades — darker means more people. The top bar switches between **人口 (population) / 面积 (area) / 区域 (region)**: area coloring instantly reveals the fact that "New Valley alone takes forty percent of the country"; pick "region" and the nation splits into four blocks — Greater Cairo, Lower Egypt, Upper Egypt and the desert frontier — the spatial skeleton of Egypt at a glance.

Not satisfied with the governorate level? Check "区 (Markaz)" (districts) in the lower left to see the administrative boundaries below the governorates.

## Features

- **Three metrics, switchable coloring**: population and area use log-scale sand-gold grading; pick "region" for categorical coloring by the four regions.
- **Click a governorate, get its fact card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline.
- **Three basemaps**: Esri satellite imagery (default, dimmed for thematic work) / terrain hillshade / dark no-basemap. Against the desert backdrop, "深色" (dark) gives the clearest contrast.
- **Chinese and Arabic names side by side**: each governorate's Chinese translation is shown alongside GADM's Arabic original (NL_NAME_1).
- **Expandable districts (Markaz)**: the boundaries of 342 districts form an overlay layer; once enabled, click any district to see its governorate.
- **Graticule and share links**: a 5° graticule can be overlaid; once a governorate is selected the address bar carries the location state — share the link and it opens on that governorate.

## Data Sources and Compliance

Governorate and district boundaries come from **GADM 4.1** (dataset `gadm41_EGY_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap with no coordinate offset. Chinese translations follow common usage; population is a public estimate (approximate) and areas are computed geometrically on the sphere — for quick reference only. Egypt's administrative divisions are **27 governorates → 340-plus districts** in two levels, and this map strictly follows that structure.

**Note**: this map's data is a third-party administrative boundary compilation by a foreign project; its boundary representation does not reflect the Chinese government's position — for cartography involving Chinese territory, please use the official data of the Ministry of Natural Resources' standard map service.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **three levels: national boundary, 27 governorates, 342 districts, with Arabic original names included**:

👉 **[GADM 4.1 Egypt Vector Data Download](/downloads/gadm41-egy-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any governorate floats its name, population and capital.
2. Click "人口 / 面积 / 区域" (population / area / region) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a governorate**: the fact card pops up on the right, the map zooms to that governorate's extent and rings it with color. Arabic original, region, capital, population, area and highlight are right in the card.
4. To see below the governorate level: check "区 (Markaz)" (districts) in the lower left; once the boundaries appear, click any district to see its governorate.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: Why is most of the country empty on Egypt's population map?</summary>

About 96% of Egypt is desert; the habitable band is the Nile valley, the delta and a few narrow coastal strips. Of the nation's hundred-million-plus people, Greater Cairo alone holds about 25 million — while the New Valley Governorate, roughly forty percent of the national area, has only about 200,000. So "large but unlit" is the norm on the population map — which is exactly why population and area are made two separate coloring dimensions.

</details>

<details>
<summary>Q: What is the relationship between "governorates" and "districts"?</summary>

Egypt's first-level division is the governorate (Muhafazah, محافظة) — 27 nationwide, mostly headed by governors appointed by the president; below them are districts (Markaz, مركز) and cities, 340-plus nationwide, forming the backbone of agriculture and grassroots services. This map makes the districts an overlay layer — check it to see how the governorates subdivide.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

Governorate / district boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by Egypt (the Central Agency for Public Mobilization and Statistics, CAPMAS). Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

<details>
<summary>Q: Why is the Sinai Peninsula two governorates on the map?</summary>

The Sinai is split along the Suez Canal–Mitla Pass line into North Sinai (capital Arish) and South Sinai (capital El-Tor). South Sinai has only about 110,000 people yet holds two calling cards — Sharm el-Sheikh and Saint Catherine's Monastery; North Sinai faces the Gaza and Israeli borders, its terrain rising from coastal dunes into mountains.

</details>

## A Reading

Color Egypt once by population and once by area, and you get a map where the "shape of the country" and the "reality of the country" are exact opposites.

Under area coloring, Egypt is a tidy big square — three desert governorates, New Valley (440,000 km²), Matrouh (160,000 km²) and Red Sea (120,000 km²), occupy seventy percent of the territory; switch to population coloring and the square almost entirely goes dark — what lights up is a thin line along the Nile, a small patch of delta, and the ports at both ends of the Suez Canal. In other words, **the "Egypt" you see on the map has the shape of the Sahara, while the real Egypt has the shape of a river**. Administrative divisions cut this river into 27 segments — and inside each segment's fact card hides the same story of how an oasis civilization is defined by desert. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
