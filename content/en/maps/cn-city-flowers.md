---
slug: cn-city-flowers
title: China City Flowers and Provincial Flowers Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-03-vizmap-cn-city-flowers-cover.jpg
summary: The city flowers of 396 cities and the provincial flowers of 34 province-level divisions, drawn on a single map. Click a dot for its city flower, click a colored province for its provincial flower; search by city or by flower name to find out which cities share your pick.
link: /maps/cn-city-flowers/full
order: 6
date: 2026-12-03
category: Interactive Map
topics: Administrative Divisions
scope: China
tags: city flowers, provincial flowers, regional flowers, city culture, Chinese rose, azalea, osmanthus, interactive map
---

## Introduction

When a city chooses a flower, the reason often lies beyond the flower itself.

Luoyang chose the peony for its Tang-dynasty peony lore; Guangzhou chose the kapok because the tree is called the hero flower; Shenzhen chose the bougainvillea because it blooms along its streets all year round. Provincial flowers are no different: Jiangsu chose the jasmine — the folk song traveled ahead of the floras; Hainan chose the bougainvillea in 2013 through a public vote and provincial-government approval.

This map overlays the two lists: **province-level color fills are provincial flowers, regional flowers, or the city flowers of direct-administered municipalities; city dots are city flowers**. Click a city and you see its flower — plus how many other cities nationwide chose the same one. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## Data and Methodology

- Cities: 396 in total, taken from the entries with definite flower names in Baidu Baike's "市花" (city flowers) article, covering prefecture-level cities, county-level cities, direct-administered municipalities, and cities in Taiwan China. Cities marked "undetermined" in the source are not plotted.
- Province level: 34 province-level divisions, taken from the "China province list" in Baidu Baike's "省花" (provincial flowers) article, including 4 municipalities, 5 autonomous regions, 2 special administrative regions, and Taiwan Province.
- Flower names: detail cards keep the source table's exact wording, with aliases in parentheses (e.g. "camellia (山茶花)"). For statistics, synonymous names are merged — 茶花/山茶花 (camellia), 映山红/杜鹃 (azalea), 荷花/莲花 (lotus), 三角梅/叶子花/宝巾花 (bougainvillea).
- Coordinates: city points come from the site's 437-city center-point table and county-boundary centroids; Hong Kong, Macao, and Taiwan cities were supplemented separately. Amap basemap tiles use GCJ-02, carrying a systematic offset of about 500 m against CGCS2000 boundaries — a normal methodological difference.
- A note on provincial flowers: some provinces' flowers are common sayings rather than formally established designations. Where the source text explicitly records this, the detail cards note it entry by entry — no verdict is passed on the reader's behalf.

## Features

- **Provincial-flower fills**: the 34 province-level divisions are colored by their provincial flower's primary species. Opacity is held at 0.30, so the terrain beneath satellite imagery stays visible.
- **City points**: 396 cities grouped and colored by merged flower species. Dots enlarge automatically at high zoom levels — no guessing colors off a legend: open the card and it gives you the flower name directly.
- **Search by city or flower name**: type "深圳" (Shenzhen) to locate the city; type "月季" (Chinese rose) to list every city that chose it. Province names work too.
- **Same-flower cities**: each city card lists every city nationwide sharing its flower, click-through for chain browsing. The Chinese rose leads with 69 cities, followed by the azalea (35) and the osmanthus (28).
- **In-province directory**: the left panel groups all cities by province-level division, with the provincial flower right after the province name.
- **Share links**: selecting a city puts `#c/city@province` in the address bar, selecting a province `#p/province` — whoever opens the link lands at exactly this spot.
- **Zoom-adaptive labels**: province names + provincial flowers from zoom 4, city names from zoom 6, city names + flower names from zoom 7. Can be turned off via the gear at lower left.
- **Three basemaps**: Amap satellite imagery (default, darkened) / vector road network / dark (no basemap). Provincial fills, city dots, province borders, and labels each toggle independently.

## How to Use

1. Open the map: 396 city dots spread over the provincial-flower fills. Zoom in with the wheel: province names and provincial flowers at zoom 4, city names at zoom 6, flower names added at zoom 7.
2. Click a dot: the card at upper right shows the city name, its province, and its city flower, with all same-flower cities nationwide listed below.
3. Click a province-level color fill: the card shows the provincial flower, the number of cities in the province, and the province's most common flower.
4. Type a flower name in the search box — say "桂花" (osmanthus) — and the results mix cities, provinces, and same-flower cities; clicking any entry flies you there.
5. Click a province or city name in the left directory to locate it directly; the selected row highlights.
6. Click "全国总览" (national overview) or press `Esc` to return to the national view. The gear at lower left switches basemaps and layers.

## FAQ

<details>
<summary>Q: Why can't I click certain cities?</summary>

Only cities with definite flower names in the source entries are included. Cities the source marks as "undetermined" (such as Yingkou, Xinyu, Baise, Sansha) are not plotted — without a record, we don't invent one for them.

</details>

<details>
<summary>Q: Are provincial flowers, municipal city flowers, and autonomous-region flowers the same thing?</summary>

On this map they are handled as one layer: the province-level fill is uniformly labeled "省花 / 区花" (provincial / regional flower). Beijing, Tianjin, Shanghai, and Chongqing are municipality city flowers; Inner Mongolia, Guangxi, Tibet, Ningxia, and Xinjiang are autonomous-region flowers; Hong Kong and Macao are special-administrative-region flowers. The detail cards state which kind of designation each entry is.

</details>

<details>
<summary>Q: Why is Xinjiang labeled with the snow lotus while a note says it is not formally established?</summary>

The source table lists the snow lotus, while the article text also states it is "not yet formally established; the snow lotus is often regarded as Xinjiang's representative flower". Both versions are preserved — we do not choose between them for the reader. Hunan and Sichuan have similar situations: the table lists hibiscus/cotton rose, while the text separately records how the azalea performed in the selection process.

</details>

<details>
<summary>Q: Do city-flower counts change?</summary>

Yes. Cities can re-run their selections — Xichang, for example, once had the Chinese rose as its city flower and later switched to bougainvillea; the source entries also get revised. This map is a snapshot of 2026-12-03; future updates will be reflected in the `updated` field.

</details>

<details>
<summary>Q: Are the points precise locations?</summary>

No. Dots are city center points or county-boundary centroids, meant for reading spatial distribution — they do not mean a city flower is literally planted on some street. The basemap and boundaries carry a systematic offset of about 500 m; for formal use, defer to the standard maps of the Ministry of Natural Resources.

</details>

## Further Reading

- [396 Cities, 78 Flowers: The Complete City-Flower and Provincial-Flower Tables](/learn/china-city-province-flowers): the knowledge-base version of this map's data, with searchable full tables for 396 cities and 34 province-level divisions, plus five charts on the city-flower ranking, the distribution of the Chinese rose, and provincial-flower overlaps.
