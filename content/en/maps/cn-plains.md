---
slug: cn-plains
title: Map of China's Major Plains
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-23-vizmap-cn-plains-cover.jpg
summary: A clickable inventory map of China's plains — the Northeast, North China and Middle-Lower Yangtze plains plus 11 regional plains including Chengdu, Guanzhong, Hetao, the Pearl River Delta and the Hexi Corridor. The boundaries are not hand-drawn schematic lines but real flatland computed pixel by pixel from public elevation data by "elevation + terrain relief"; clicking pops up location, composition, elevation, soils and a highlight, with one-click switching between satellite imagery, vector roads or no basemap.
link: /maps/cn-plains/full
order: 4
date: 2026-10-23
category: Interactive Map
topics: Rivers and Terrain
scope: China
tags: geography, geographic visualization, interactive map, plains, terrain, topography
---

## Introduction

When textbooks teach China's terrain, the plains always begin with one line: **the Northeast Plain, the North China Plain, the Middle-Lower Yangtze Plain — the three great plains**. But what lies beyond the big three? The Chengdu Plain of the "Land of Abundance", the Guanzhong Plain of the "eight-hundred-li Qin plain", the Hetao plain that "the Yellow River enriches", the string of oases in the Hexi Corridor living off meltwater from the Qilian Mountains… None of them make the big-three list, yet each carries the population and agriculture of its region. **This map puts 14 major plains on a single map for a full inventory.**

One thing must be explained first: plains have no authoritative boundary standard the way administrative divisions do, and there is virtually no public "plain boundary" vector data. So this map **does not draw schematic lines by hand** — the boundaries are computed pixel by pixel from the public [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) elevation dataset (Mapzen's terrarium tiles, roughly 600 m resolution): a pixel counts as flatland only if it satisfies both "elevation below a cap" and "relief within the surrounding 2 km below a threshold", then connected regions are delineated against each plain's documented extent. So every stretch of boundary you see grew out of real terrain — the alluvial-fan serrations of the North China Plain along the foot of the Taihang and Yan mountains, the concave shore of Bohai Bay, the spreading reaches of the Yangtze delta all emerged from the data.

The cost is that measured areas differ from textbook figures: the Middle-Lower Yangtze Plain measures about 300,000 km² here, larger than the common 260,000, because the algorithm also connects the valley plains of the lower Xiang and Gan rivers; the Hexi Corridor count includes the corridor's gobi gravel flats. Popups give both the **measured value** and the **common figure** — read side by side, the difference is itself informative. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## Features

- **14 plains inventoried on one map**: the three great plains (Northeast, North China, Middle-Lower Yangtze) + 8 regional plains (Pearl River Delta, Chengdu, Guanzhong, Hetao, Fen River, Chaoshan, Hanzhong, western Taiwan) + 3 special landform belts (the Hexi Corridor oasis chain, the Ili Valley, the Qiongbei tableland), colored by area in graded shades.
- **Click for an instant profile card**: location, composition, elevation, area (measured + common figure) and soils in a row, with a "highlight" line at the bottom — for instance, why the lower Yellow River is an "elevated river" suspended above the land, how Dujiangyan irrigated the Land of Abundance into being, why Dongting Lake shrank from 6,000 to 2,600 km².
- **Inventory panel**: the left panel lists all plains grouped by "three great plains / regional plains / oases·valleys·tablelands" — click one to fly there, from the Northeast Plain to the Qiongbei tableland in a single click.
- **Tiered name labels**: the three great plains get dark badges, other plains plain text, nudged apart automatically when crowded.
- **Three basemaps**: satellite imagery (default, Amap pure imagery, no key required), vector road network, or no basemap (plain blocks alone on dark background — good for screenshots in courseware).

## Data and Methodology

- **Elevation data**: AWS Open Data "Terrain Tiles" (public dataset), z=8 at roughly 600 m/pixel; terrain relief is the range within a 3×3-pixel window.
- **Land mask**: provincial administrative boundaries (DataV.GeoAtlas), used to clip out the sea; Taiwan, Hainan, Hong Kong and Macao are all treated as Chinese territory.
- **Area terms**: "measured in this map" in the popup is the spherical accumulation of pixels corrected for latitude shrinkage; the "common figure" follows textbook and encyclopedia usage. Plains have no authoritative demarcation — the difference between the two is itself information.
- **Coordinates**: WGS84 → GCJ-02, aligned with the Amap basemap.
