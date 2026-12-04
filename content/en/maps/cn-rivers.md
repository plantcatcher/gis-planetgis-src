---
slug: cn-rivers
title: Map of China's Major Rivers
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_cover.jpg
summary: A clickable map of China's river systems — 1,681 rivers colored by their level (first through fifth grade plus artificial canals), 721 water bodies for lakes and reservoirs, hover for a river's name, the trunk stream it belongs to, aliases, length and segment count, with search in Chinese, pinyin and alias names, and free switching between satellite imagery, vector roads or no basemap.
link: /maps/cn-rivers/full
order: 2
date: 2026-09-25
category: Interactive Map
topics: Rivers and Terrain
scope: China
tags: geography, geographic visualization, interactive map, rivers, river systems, hydrology
---

## Introduction

The map of China's river systems in a textbook is static: the Yangtze, the Yellow River and the Pearl River drawn as lines of different thickness, and once you've seen it, that's it. This map solves a different problem — **making "what is this river called, what grade is it, which great river does it ultimately flow into" something you can look up on the spot.**

The map holds **1,681 rivers and canals** (25 first-grade, 25 second-grade, 47 third-grade, 157 fourth-grade, 1,424 fifth-grade, 3 artificial canals) and **721 water bodies** (lakes, reservoirs and double-line river surfaces), all from the national fundamental geographic information 1:1,000,000 hydrology dataset, colored by the hierarchy of the data source itself.

:::chart bar
title: Grade composition of the 1,681 rivers and canals
unit: rivers
items: Fifth-grade tributaries=1424; Fourth grade=157; Third grade=47; Second grade=25; First grade=25; Artificial canals=3
note: Fifth-grade tributaries account for 84.7%. Grades come from the internal grading of the national fundamental geographic information 1:1,000,000 hydrology dataset.
:::

Sweep your mouse across the map and the nearest river segment gets "snapped" onto, popping up its name, grade, **trunk-stream affiliation**, aliases, length and segment count; click once to pin the card for a slower look. To find a river, type its name in Chinese, pinyin or alias — "渭河", "weihe" or "汉水" — and the map flies there.

This is not a pretty but untouchable picture; it is **a basemap of China's river systems you can ask questions of**.

## Features

- **Five graded layers + canals as their own layer**: first grade (red, basin trunks), second grade (blue, major tributaries), third grade (orange, larger tributaries), fourth grade (green), fifth grade (gray, finer secondary tributaries), plus artificial canals (purple dashed) listed separately. Each layer can be toggled independently; fine tributary names only fade in as you zoom in, so the map never starts as a blur.
- **Every river tells you which trunk stream it joins**: the "干流归属" (trunk-stream affiliation) field is the most useful column in the card — the Wei River joins the Yellow River, the Gan River joins the Yangtze, the Nen River reaches the Heilong (Amur) via the Songhua — you can read the hierarchy of the river systems at a glance. 1,046 rivers carry an affiliation; the remaining 635 are outbound or inland rivers (like the Tarim or the Yalu) that simply have no downstream trunk, and the card honestly leaves the field blank.
- **Snapping pick**: the mouse need not land precisely on a hairline — within a 16-pixel radius it snaps automatically to the nearest segment, so even fine tributaries are easy to hit.
- **Details on hover**: name, grade, trunk-stream affiliation, aliases, river length, trunk span and segment count, without opening a new page.
- **Aliases are searchable too**: synonymous names preserved in the source data — "汉江(汉水)" (Han River / Hanshui), "京杭运河(里运河、江南运河…)" (Grand Canal / Inner Canal, Jiangnan Canal…) — mean searching "汉水" finds the Han River and searching "里运河" finds the Grand Canal. 313 rivers carry aliases.
- **Clickable water bodies**: 721 lakes, reservoirs and double-line river surfaces, of which 182 with names or area ≥ 20 km² are clickable for type, scale and area (km²). Same-name lakes have been merged by name — Poyang Lake's 88 fragments are merged into one record, so clicking any piece yields the same lake.
- **Three basemaps**: satellite imagery (default, pure Amap imagery without labels), vector road network, or no basemap (dark background — just rivers and water bodies, great for thematic-map screenshots).
- **Provincial boundary overlay**: toggleable, so you can align rivers with provinces.
- **Mobile adaptation**: on small screens the river catalog is a bottom drawer — collapsed it leaves just a small bar at the bottom, tap it to expand or collapse, and it auto-collapses after you pick a river; the search box spans the top of the map without blocking it.

![river_hd_1](https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_hd_1.jpg)

![river_hd_2](https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_hd_2.jpg)

![river_hd_3](https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_hd_3.jpg)

## How to Use

1. Open the map — default is the national view with the satellite basemap, first- and second-grade rivers and their name labels already on.
2. In the search box at the upper right, type a river name (Chinese, pinyin or alias all work), pick one from the dropdown, and the map flies there with the detail card open. The "河流目录" (river catalog) on the left also lists cards for all rivers — clicking a card works the same way.
3. Move your mouse over any river segment and the card snaps into view; click to pin it, click blank space or the close button to release.
4. To see tributaries: make sure third, fourth and fifth grades are checked in the legend card of the "河流目录" (river catalog) — click a grade name to toggle it — then zoom in; names of these grades only appear beyond a certain zoom level. First and second grades are always labeled. The basemap, water bodies, provincial boundaries and other overlay switches live in the "⚙" popup next to the search box at the upper right.
5. To find the Grand Canal: it is an artificial excavation and lives in the separate "canal" layer (purple dashed line), outside the grade 1–5 classification.
6. To see only the shape of the river systems: switch the basemap to "no basemap" and turn off provincial boundaries — a pure hydrology thematic map, ideal for screenshots in courseware or illustrations.
7. Click named lakes and reservoirs for type and area; for the raw data fields, use the original SHP download link at the bottom of the page.

## FAQ

<details>
<summary>Q: How are the river "grades" determined?</summary>

They come from the hierarchy fields of the data source itself (`LEVEL_RIVE` / `LEVEL`), not a custom classification of ours. Note that in this system, the Songhua, Liao, Hai, Huai, Nu (Salween) and Tarim rivers fall under **second grade**, while the Yangtze, Yellow, Pearl, Heilong (Amur), Yarlung Tsangpo, Lancang (Mekong) and Irtysh are **first grade** — grading reflects trunk relationships within the basin, not popular fame.

The third grade is a layer this map completed in October 2026, adding 47 larger tributaries including the Wei, Fen, Nen, Gan, Min, Yuan and Luan rivers plus the Yalu, Ussuri and Mudan.

</details>

<details>
<summary>Q: What are the "artificial canals" — do they count as rivers?</summary>

Yes. In the data source, the value `LEVEL_RIVE=9` is **not "grade nine" but the marker for artificial canals** — the full Grand Canal in 65 segments (2,034 km, spanning 116.0°E–120.7°E, from Beijing in the north to Hangzhou in the south), the North Canal and the South Canal all sit at this level. They do not participate in the natural grade 1–5 hierarchy, so this map draws them as a separate purple dashed layer.

</details>

<details>
<summary>Q: How is the "trunk-stream affiliation" computed? Is it accurate?</summary>

By geometric topology: take all segment endpoints of a river, find the higher-grade river on which an **endpoint falls** as its parent, then trace up the parent chain to a first-grade trunk. Example: Nen River → Second Songhua → Songhua → Heilong (Amur).

It should be said that the data source does contain a `GBCODE` (national standard code) field, but verification showed **it has no stable correspondence with river names** — of 111 river names, 29 appear with multiple codes at once, even the Yellow River itself mixes two codes, and Qinghai Lake, an endorheic lake, is labeled as part of the Yangtze system. So that field was abandoned in favor of geometric inference.

The result: 1,046 rivers with affiliation, 635 left blank (outbound and inland rivers genuinely have no downstream). This is geometric inference, not authoritative hydrological documentation — **individual affiliations may be wrong**, and corrections are welcome.

</details>

<details>
<summary>Q: Is the "river length" accurate?</summary>

It is estimated on the sphere from the geometry of the vector line features, useful for cross-comparison and quick orders of magnitude — **it must not be cited as authoritative hydrological data**. Different data versions may treat a river's endpoints and trunk differently, producing different lengths. The data source itself contains no length field; this value is computed.

</details>

<details>
<summary>Q: Why do some river names contain underscores or spaces?</summary>

That is **missing characters in the data source itself** (e.g. `_水`, `__河`, `大_溪`) — 14 such names in total, not a processing error on our side. Among the 1,658 distinct river names these are very few, and all in remote locations; just be aware when you see them.

</details>

<details>
<summary>Q: Fifth-grade rivers are so fine — why include them at all?</summary>

Because the "shape" of a river system hides precisely in those fine tributaries. Zoom all the way in and you can see the dense river-network texture of the Yangtze Delta and the Pearl River Delta — the true handwriting a river system leaves at its estuary, invisible if you only draw the trunks.

</details>

<details>
<summary>Q: Does it work on phones?</summary>

Yes, the page is mobile-adapted: the river catalog is a bottom drawer (tap the bottom bar to expand it when collapsed) and the search box spans the top of the map. Note the river data is about 6.4 MB (the third grade and canal layers were added over the old version), so Wi-Fi is recommended.

</details>

<details>
<summary>Q: Can I download the raw data for my own use?</summary>

Yes. The original hydrology SHP data behind this map has been packaged — see [China Grade 1–5 River System SHP Data](/downloads/cn-zhuyao-shuixi-shp).

</details>

## A Reading

Light up every river of grade five and above at once, and you will notice something fascinating: **the density of the river network is almost a direct projection of terrain and rainfall.**

The southeastern half of the country is dense to the point of whitening — monsoon-fed abundant rainfall plus dense drainage carved by the three topographic steps. The northwestern interior is sparse: only endorheic rivers like the Tarim, sustained by snowmelt, draw a few lonely lines that end in the desert. In the Hengduan Mountains, the Jinsha, Lancang and Nu rivers run in parallel — several lines squeezed southward within tens of kilometers of each other, the direct consequence of the Indian plate compressing the Eurasian plate and wrinkling the surface.

The newly added third-grade rivers add another layer of information: the Wei and Fen rivers carve fan-shaped gully textures into the Loess Plateau, the Nen and Ussuri outline the river network of the Northeast Plain, and the Grand Canal's purple dashed line is the only line on the map **dug by hand, without nature's help** — running from Beijing all the way south to Hangzhou, the fruit of two millennia of hydraulic engineering. Natural rivers and artificial canals side by side on the same map: the juxtaposition itself is worth a look.

In other words, no line on this map runs where it does by accident. Behind each one is where the mountains are, where the rain falls, how soft or hard the strata are. **Read the river systems, and you have read half of China's terrain.**

If you want to run your own analysis, download the [original SHP data](/downloads/cn-zhuyao-shuixi-shp); for more geographic interaction, try the [China Map Puzzle Challenge](/games/chinapuzzle). (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
