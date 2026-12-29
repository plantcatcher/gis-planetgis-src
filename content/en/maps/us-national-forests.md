---
slug: us-national-forests
title: US National Forests Map · Browse by Region & Area
cover: /maps/us-national-forests/cover.svg
summary: Interactive map of US National Forests built from the USDA Forest Service's current AdministrativeForest boundaries: 112 administrative units corresponding to 154 national forests and 20 national grasslands. Color by Forest Service region or acreage, search Chinese/English names, states and regions, and inspect area, rank, states and highlights for each unit, with Chinese, English, Japanese and Korean interfaces.
link: /maps/us-national-forests/full
order: 148
date: 2026-12-30
category: Interactive Map
topics: Rivers and Terrain
scope: United States
tags: US National Forests, National Forest, USDA Forest Service, USFS, Tongass National Forest, forest distribution, physical geography, interactive map
---

## Introduction

**In the United States, vast protected woodlands are usually not called "national parks" — they carry a larger, more everyday name: National Forest.**

The USDA Forest Service (USFS) manages **154 national forests and 20 national grasslands**, together known as the National Forest System. Spanning 44 states plus Puerto Rico and the US Virgin Islands, its officially reported federal lands exceed 193 million acres (about 780,000 km²), roughly 8.5% of the nation's land area. Plot their real boundaries on one map and a sharp geographic divide emerges: vast contiguous mountain forests across the West, versus green fragments cut by farms and towns in the Appalachians and around the Great Lakes.

This map uses neither abstract dots nor simplified shapes. It renders the USFS Automated Lands Program's **current AdministrativeForest boundaries** — 112 administrative units that represent how the 154 national forests and 20 national grasslands are managed today. Each unit has an official English and Chinese name, its Forest Service region, projected area in acres and km², an area rank, the states it overlaps, and notes on notable units and data caveats.

> **Terminology**: "National Forest" is often rendered in Chinese as 「国家森林公园」, but it is a different system from **National Park** (63 units, managed by the Department of the Interior's National Park Service). National forests follow a multiple-use mandate — protecting ecosystems and watersheds while allowing hiking, camping, timber harvesting, grazing, mining and hunting — whereas national parks prioritize strict preservation of natural and cultural resources and generally forbid commercial resource extraction.

## Features

- **Two choropleth modes**: color by one of the nine Forest Service regions (01–06, 08–10; Region 7 was dissolved) to see how the West and East are administered, or switch to five area classes to bring giants such as Tongass, Chugach and Humboldt-Toiyabe straight to the foreground.
- **Region and state filters**: click a legend swatch or region chip to isolate one region (Alaska leaves just Tongass and Chugach), then add a state dropdown to see every unit overlapping that state.
- **Instant Chinese/English search**: matches translated and official names, region names, state names and unit codes; the result list, ranking and map filter stay in sync, and Enter jumps to the first hit.
- **Area ranking and detail card**: sorted by boundary area from largest to smallest; clicking a row flies to the polygon and opens a card with region, acres/km², rank among all 112 units, constituent states with overlap shares, and short highlights for over 30 notable forests.
- **Shareable deep links and four languages**: selecting a unit writes `#f=<unit code>` to the address bar; Chinese, English, Japanese and Korean interfaces switch all UI copy, legends and labels.
- **Self-drawn vector basemap**: state outlines, 10° graticule and major forest labels are drawn in vector with no overseas third-party tiles; each overlay can be toggled independently.

## How to use

1. Open the [full-screen US National Forests map](/maps/us-national-forests/full). By default it shows the contiguous 48 states colored by Forest Service region; press "US overview" to include Alaska and Hawaii.
2. The top row of the area ranking is **Tongass National Forest** (~17.7 million acres / 71,637 km²). Click it to fly to the island fjords of southeast Alaska.
3. Type **`Tongass`**, **`Sequoia`**, **`California`** or a Chinese name into the search box; the map and list converge immediately, and Enter locates the first result.
4. Switch to "By area" for the five-class scale, then click "Alaska Region" in the legend or chips to compare the two Alaskan giants.
5. Choose a state from "Filter by state" to list every unit with ≥1% geometric overlap; use "Copy link" in the detail card to share the selected forest.
6. On mobile the left panel starts collapsed — tap "Expand" for filters and ranking; press `Esc` to close the detail card.

## FAQ

<details>
<summary>Q: How is a National Forest different from a National Park?</summary>

They have different agencies and mandates. National forests are managed by the USDA Forest Service under a multiple-use mandate: ecological protection and watersheds alongside timber, grazing, recreation and hunting, with most areas free of entrance fees and an extensive road and campground network. National parks are managed by the National Park Service within the Department of the Interior, prioritizing preservation of natural and cultural resources, generally excluding commercial extraction and often requiring entrance passes or reservations. Their boundaries can adjoin or interlock — Glacier National Park with Flathead National Forest, or Great Smoky Mountains National Park with Cherokee National Forest.

</details>

<details>
<summary>Q: The official count is 154 national forests — why does the map show 112 units?</summary>

154 counts named national forests, but the USFS groups adjacent forests with shared administrative history into a single **Administrative Forest** for day-to-day management. Beaverhead-Deerlodge National Forest, for example, combines two formerly separate forests, while "National Forests in Alabama" administers four forests in one unit. The 112 administrative units also include the 20 national grasslands and a few national scenic areas, management units and experimental ranges. This map draws the official current administrative boundaries, so the unit count is 112 rather than 154.

</details>

<details>
<summary>Q: Why do the areas sum to 237 million acres rather than the official 193 million?</summary>

The two figures measure different things. `GIS_ACRES` in this dataset is the projected gross area of each administrative boundary (~237 million acres computed in NAD83 Albers Equal Area), including private, state and other federal inholdings inside the boundary. The official ~193 million-acre National Forest System figure counts net federally owned or administered lands. Detail cards always show gross administrative boundary area and should not be read as net USFS ownership.

</details>

<details>
<summary>Q: Why are western forests contiguous while eastern ones look like patches?</summary>

Topography, climate and settlement history explain most of it. The Rockies, Sierra Nevada, Cascades and Alaska's coastal ranges receive abundant precipitation, have steep terrain and marginal farming value, so large public domains were retained and later designated as national forests. The humid East and Midwest were settled and cultivated early, leaving substantial forest only on Appalachian ridges, Great Lakes sand country and the Ozark Plateau. Just two coastal Alaskan forests — Tongass and Chugach — exceed 23.9 million acres combined, roughly a tenth of the mapped total.

</details>

<details>
<summary>Q: Is this suitable for legal or outdoor navigation use?</summary>

No. USFS metadata explicitly states that administrative boundaries are dynamic management boundaries, not legal survey lines, and should not be used to determine title, ownership or jurisdiction. This web map additionally simplifies topology and thins small islands for browser display, and uses self-drawn state outlines; positions therefore differ slightly from authoritative datasets. For hiking, camping, harvesting or land decisions, consult official USFS maps, forest notices and on-site signage.

</details>

<details>
<summary>Q: Why are unit names shown in Chinese or English in the Japanese and Korean versions?</summary>

Chinese translations for all 112 units were curated and checked against the official English names. The Japanese and Korean interfaces fully localize UI copy, region names, state names and explanatory notes, but keep official English names for individual forests to avoid error-prone machine transliteration. The Chinese version shows both Chinese and English names, and search accepts either.

</details>

## Interpretation

**Read this map from west to east and you are reading the history of American public land allocation.**

Tongass hangs like a narrow blue island ribbon in southeast Alaska, first by a wide margin in area. Below it, Cascade and Sierra forests line the mountain spine a single ridge away from West Coast metropolises. Farther east, Rocky Mountain forests run along the ranges until Nebraska National Forest juts onto the Great Plains — a forest planted on the prairie by late-19th-century afforestation policy, quite unlike the ancient western forests.

Cross the Mississippi and the picture shatters: along the Appalachian ridges, George Washington and Jefferson, Cherokee, Daniel Boone and Monongahela form a chain of green islands separated by farmland and interstates; around the Great Lakes, Superior, Chippewa and Huron-Manistee are broken into a mosaic of glacial lakes and forest. This "contiguous West, fragmented East" contrast is a useful key to understanding US forestry, water supply and outdoor recreation geography.

## Further reading

- [United States Administrative Divisions Map](/en/maps/usa-regions): cross-check the 50 states and DC used in this map's state filter.
- [Global Airport Codes Map](/en/maps/global-airport-codes): look up gateway airports for forest trips to Anchorage, Portland or Salt Lake City.

## Sources & disclaimer

- Forest boundaries and acreage: [USDA Forest Service, Enterprise Data Warehouse — Automated Lands Program, `S_USA.BdyAdm_LSRS_AdministrativeForest`](https://data.fs.usda.gov/geodata/edw/datasets.php) (via Esri US Federal Data hosted mirror, CC BY 4.0; WGS84, 112 current administrative units).
- Official counts and land area: [USFS Agency Organization (154 national forests & 20 grasslands)](https://www.fs.usda.gov/about-agency/organization), [Land Areas Reports](https://www.fs.usda.gov/managing-land/lands-minerals-geology/land-area-reports).
- State outlines: this site's US administrative dataset (WGS84); states listed where geometric overlap ≥1%. Dark vector basemap drawn in-page, with no overseas tile providers.
- Build script: `scripts/build_us_national_forests.py`; map app: `public/maps/us-national-forests/`.
- **Disclaimer**: For geographic education, data lookup and visualization only — not legal boundaries, land-title evidence or outdoor navigation. Always refer to official USFS publications for field decisions.
