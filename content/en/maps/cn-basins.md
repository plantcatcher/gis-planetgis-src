---
slug: cn-basins
title: Map of China's Major Basins
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-23-vizmap-cn-basins-cover.jpg
summary: A clickable inventory map of China's basins — the four great basins of Tarim, Junggar, Qaidam and Sichuan plus 8 more including Turpan–Hami, Ordos, Songliao, North China and the Pearl River Mouth, all colored by real geological boundaries. Every basin is labeled by name (the big four with badges, the rest in plain text); clicking pops up location, type, elevation, characteristics and a highlight, with one-click switching between satellite imagery, vector roads or no basemap.
link: /maps/cn-basins/full
order: 3
date: 2026-10-22
category: Interactive Map
topics: Rivers and Terrain
scope: China
tags: geography, geographic visualization, interactive map, basins, terrain
---

## Introduction

When textbooks teach China's terrain, the basins are forever only the four kings: Tarim, Junggar, Qaidam, Sichuan. But widen the view a little — the Turpan basin floor hides China's lowest land point, the coal and gas beneath the Ordos Basin could power the country for decades, the Daqing oilfield sits entirely inside the Songliao Basin, and the North China Plain is itself a giant basin filled flat with sediment. **There are far more than four basins on China's map.**

This map puts **12 major basins** on a single map for a full inventory: beyond the four great basins (Tarim, Junggar, Qaidam, Sichuan), it includes Turpan–Hami, Ordos, Songliao, North China (Bohai), Jianghan, Nanyang, Pearl River Mouth and Jiuquan (Hexi Corridor). Each basin is one color block, bigger areas rendered bigger; one click pops up its location, type, elevation, characteristics and a "highlight" — for instance, why Qaidam is called the "treasure basin", why Ayding Lake in Turpan lies 154 meters below sea level.

One caveat: basins have no authoritative boundary standard the way administrative divisions do. The polygons here come from the **USGS dataset "Tectonic Sedimentary Basins of China and Adjacent Seas"** (Open-File Report 00-047, scale 1:5,000,000, digitized from the 1992 Energy and Mineral Resources Map of China and Adjacent Seas) — real geological boundaries of sedimentary basins, converted to GCJ-02 coordinates aligned with the Amap basemap. The data is generalized at geographic scale: fine for locating, inventorying and comparing sizes, but not for geological analysis or engineering use. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## Features

- **12 basins inventoried on one map**: the four great basins + 8 major basins, each block in its own theme color; areas follow common figures, with methodological differences honestly noted in the popups.
- **Exclusive badges for the big four**: list and popup both carry the "four great" mark for the four great basins, matching textbook usage.
- **Click for an instant profile card**: location, type, area, elevation and characteristics in a row, plus a "highlight" line at the bottom telling one fact the textbooks skip.
- **Inventory panel**: the left panel lists all basins sorted by area — click one to fly there, from Tarim to Nanyang in a single click.
- **Tiered name labels**: all 12 basins are directly labeled — dark badges for the big four, plain text for the rest, the hierarchy obvious at a glance, nudged apart automatically when crowded.
- **Three basemaps**: satellite imagery (default, Amap pure imagery, no key required), vector road network, or no basemap (basin blocks alone on dark background — good for screenshots in courseware).
- **Provincial boundary overlay**: toggleable, convenient for cross-referencing basins against provinces.
- **Mobile adaptation**: the control panel becomes a bottom drawer — pull up to expand, pull down to collapse.

## How to Use

1. Open the map — default is the whole-country view over the satellite basemap, with all 12 basin blocks and name labels directly visible.
2. Sweep the mouse over any basin: its outline turns white and the profile card pops up; click to pin the card, click blank space to release it.
3. In the left "图层与盆地盘点" (layers & basin inventory) panel, click any basin and the map flies there with its details.
4. Want a clean thematic basin map: switch the basemap to "无底图" (no basemap) and turn off provincial boundaries — pure basin distribution on a dark background.
5. All 12 basin names are always shown: dark badge labels for the big four, plain text for the rest; when crowded they nudge apart automatically to avoid overlap.
6. The "×" at the panel's upper right closes the panel for a full view; once closed, a "图层与盆地盘点" button appears at upper left — click it to reopen the panel.

## FAQ

<details>
<summary>Q: Are the basin boundaries accurate?</summary>

The boundaries come from the **USGS Open-File Report 00-047, "Tectonic Sedimentary Basins of China and Adjacent Seas"** — real sedimentary-basin extents digitized by geological survey staff from the 1992 Energy and Mineral Resources Map of China and Adjacent Seas, not hand-drawn estimates. That said, it was digitized from a 1:5,000,000 paper map and generalized at geographic scale, so edges are not meter-precise; and since basins have no official demarcation, published area figures differ widely between sources (the Sichuan Basin has both 165,000 and 260,000 km² in common usage; the Tarim Basin both 400,000 and 530,000). This map suits locating, inventorying and comparing sizes — do not use it for geological analysis or engineering. Popup areas use common figures with their terms noted.

</details>

<details>
<summary>Q: Why these 12? Are there other basins?</summary>

The selection criterion was "frequently tested in class + large enough in area or story": the four great basins are mandatory classics; Turpan–Hami holds China's lowest land point; Ordos is the energy golden triangle; Songliao holds the Daqing oilfield; the North China (Bohai) Basin is the "foundation" beneath China's most densely populated plain; Jianghan and Nanyang are populous historic heartlands; Pearl River Mouth is one of the most important offshore oil-and-gas basins in the northern South China Sea; Jiuquan (Hexi Corridor) is the skeleton of the Silk Road. China actually has hundreds of registered basins large and small (Kumishi, Hanzhong, Hengyang and many more mid-sized and small ones) — this map includes the 12 most representative.

</details>

<details>
<summary>Q: Why is the Qaidam Basin called the "treasure basin"?</summary>

Because its salt lakes and minerals are extraordinarily rich: the Qarhan Salt Lake is China's largest source of potash, and the basin also holds oil, natural gas and enormous lithium resources. Combined with its elevation of 2,600–3,000 m — China's highest inland basin — the name "treasure basin" is well earned.

</details>

<details>
<summary>Q: Where exactly is Turpan's "lowest land point in China"?</summary>

Ayding Lake at the basin floor — its surface **154 meters** below sea level, the lowest land elevation in China. Turpan is also the hottest place in China for this reason: heat accumulates in the basin and cannot escape, and extreme aridity gives rise both to the legend of the "Flaming Mountains" and to the karez underground canals that channel snowmelt into the oases.

</details>

<details>
<summary>Q: Where is the Ordos Basin? Why doesn't it look much like a "basin" on the map?</summary>

It covers a broad area where Shaanxi, Gansu, Ningxia and Inner Mongolia meet — its main body is the Loess Plateau and the Ordos Plateau. It is a **structural basin**: the "basin" shape lives in the form of underground strata, while the surface is filled fairly flat with loess, so the eye cannot easily make out a basin shape. The Yellow River loops around its west, north and east sides, tracing the great "几"-shaped bend.

</details>

<details>
<summary>Q: Is the Hexi Corridor a basin?</summary>

Strictly speaking no — it is a string of basins: the Wuwei, Zhangye, Jiuquan, Yumen and other oasis basins pinched out between the Qilian Mountains and the Beishan, strung together into a corridor over a thousand kilometers long. This map includes the mid-corridor **Jiuquan–Minle basin** as the representative; the Wuwei, Zhangye and other basins each form their own smaller blocks not individually drawn — only together do they show why the Silk Road had to pass through here.

</details>

<details>
<summary>Q: Does it work on mobile?</summary>

Yes. On mobile the control panel becomes a bottom drawer — pull up to expand, pull down to collapse; the data volume is under 100 KB, so opening it on cellular is no burden.

</details>

## A Reading

Put these 12 basins on one map and a clear regularity emerges: **basins are China's "resource drawers" — and where the drawers sit is decided by plate tectonics.**

Tarim, Junggar and Qaidam in the northwest are "compressional sags" pressed out between ancient blocks under the squeeze of the Indian plate — all inland arid country, ringing themselves with oases fed by snowmelt; the Sichuan and Ordos basins are stable old blocks with gentle strata and rich oil, gas and coal — one became the Land of Abundance, the other the energy golden triangle; the Songliao and North China (Bohai) basins in the east are products of extensional rifting, filled flat with river-borne sediment — grain above ground, oil below it.

The most delightful pair is Pearl River Mouth and Turpan — the Pearl River Mouth Basin lies entirely beneath the northern South China Sea floor, oil and gas sealed in kilometers of sediment, the energy reserve of the Greater Bay Area; Turpan carries the basin idea to its extreme: lowest point on land, hottest, driest — yet alive as an oasis thanks to the karez. **The same kind of basin — one hoarding oil and gas under the sea, one basking in the sun on land: the best footnote to how terrain decides destiny.**

To keep playing with terrain interactively, see the [Three Topographic Steps Interactive Map](/maps/cn-terrain-steps) and the [Map of China's Major Rivers](/maps/cn-rivers).
