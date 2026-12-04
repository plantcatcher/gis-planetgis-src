---
slug: china-river-codes
title: "China's National Standard River Codes: Every River Has Its Own ID Number"
summary: China's major rivers are graded into five levels under the national standard, with Level 1 the highest, and each carries a unique 6-character alphanumeric code — its own "ID number." This article explains the grading criteria, the structure and logic of the codes, how they are used in hydrological data management and cross-department data matching, and includes an interactive map for looking up any river's national standard code.
takeaways: China's major rivers are graded into five national-standard levels (Level 1 highest), based on seven factors including catchment area, length and discharge | The threshold for a "major river" is roughly a catchment area over 1,000 km² and a main-channel length over 500 km | The national code is a 6-character alphanumeric code: the first two letters fix the basin, digits 01–09 in positions 3–4 mean the main stem, 10–99 a first-order tributary | The current national standard GB/T 40760-2021 uses a 14-character code with levels 1–6; SL 249-2012 was abolished on 2025-11-05
date: 2026-09-25
updated: 2026-11-26
category: Geography Basics
subject: Physical Geography
tags: rivers, river codes, drainage systems, geographic codes, GIS data, hydrology
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_cover.jpg
---

> Open this map first — clicking as you read makes everything clearer: **[Map of China's Major Rivers (interactive)](/maps/cn-rivers)** — 1,681 rivers and canals color-coded by level (1st through 5th). Hover over any river segment and a popup shows its **name, level, parent stem, aliases and length** — you can start exploring without memorizing any of the rules below. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

Ever wondered: among China's tens of thousands of rivers — the Yangtze, the Yellow River, the Han River, some nameless creek — how does a database tell them apart? Names repeat, lengths change, basins cross borders. Every river needs a **unique, uniform code**, like a citizen's ID number. That is exactly the problem the national standard river code solves.

![river_cover](https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_cover.jpg)

## 1. How the Five Levels Are Assigned

In the *National River Name Codes* (used for the hydrography layer of China's national 1:1,000,000 topographic database), the country's major rivers are graded into **five levels, with Level 1 the highest**. The grading is not arbitrary — it weighs seven factors:

- Catchment area (basin size)
- River length
- Discharge
- Navigability
- Stem–tributary relationships (which river flows into which)
- River importance
- River density

The rough threshold for counting as a "major river" is a **catchment area over 1,000 km² and a main-channel length over 500 km**; for rivers in the arid west, on islands, or flowing independently into the sea along the coast, the criteria are somewhat relaxed.

The grading follows the drainage hierarchy downward:

- **Level 1 rivers**: the country's principal main stems — the Yangtze, Yellow River, Pearl River, Heilong (Amur), Yarlung Zangbo and Lancang (Mekong) main channels.
- **Level 2 rivers**: major tributaries feeding the Level 1 stems, such as the Han River for the Yangtze, the Songhua for the Heilong, plus the Tarim and the Nu (Salween).
- **Level 3**: the next tier of sizable tributaries — the Wei and Fen for the Yellow River, the Nen for the Songhua, the Gan, Yuan and Min for the Yangtze.
- **Level 4 and below**: progressively finer subdivisions down to Level 5, pulling the drainage network's "capillaries" into the coding system.

A simple mnemonic: **the smaller the level number, the closer to the backbone of the system; the larger the number, the finer the branch.**

> Incidentally: many people intuitively place a famous river at a "higher" level, but this grading reflects **stem–tributary relationships, not fame**. The Songhua, Liao, Hai, Huai, Nu and Tarim all sit at **Level 2** — while the Wei, the largest tributary of the entire Yellow River system, is only **Level 3**: better known than many Level 2 rivers, yet graded lower.

![river_hd_1](https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_hd_1.jpg)

![river_hd_2](https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_hd_2.jpg)

![river_hd_3](https://blogphoto.planetgis.cn/PicGo/2026-09-25-river_hd_3.jpg)



## 2. Anatomy of the Code: A 6-Character Alphanumeric

Each river's national standard code is a **6-character alphanumeric code**, every position with a defined meaning:

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Position</th><th>Meaning</th><th>Value rule</th></tr>
  </thead>
  <tbody>
    <tr><td>1st</td><td>First-order basin / endorheic region</td><td>Letter, sequential from A</td></tr>
    <tr><td>2nd</td><td>Second-order basin / endorheic region</td><td>Letter, sequential from A</td></tr>
    <tr><td>3rd–4th</td><td>Main stem / first-order tributary</td><td><code>01–09</code> for the basin's main stem; <code>10–99</code> for first-order tributaries</td></tr>
    <tr><td>5th</td><td>Second-order and lower tributaries</td><td>Digits and letters: first <code>1–9</code>, then sequential letters from <code>A</code></td></tr>
    <tr><td>6th</td><td>Terminal code</td><td>Digit, for fine subdivision and ordering within the same tier</td></tr>
  </tbody>
</table>
</div>

In other words, **the first two letters pin down which major basin the river belongs to, the middle two digits tell whether it is the main stem or a first-order tributary, and the last two positions keep subdividing toward the outermost branches**. This structure inherently encodes the confluence topology of the drainage network — reading a code, you can roughly tell whether a river sits upstream or downstream, and whether it is a trunk or a branch.

> **A hard-earned practical warning**: the "6-character code" rules above hold within the specification, but **real-world data does not always line up**. In the 1:1,000,000 hydrography dataset I worked with, the `GBCODE` field has **no stable correspondence** with river names — of 111 river names, 29 carry several different codes at once, even the Yellow River itself mixes two codes, and Qinghai Lake (an endorheic lake) is tagged as part of the Yangtze system. That is why the interactive map's popup **deliberately omits this field**: displaying a code you cannot explain misleads people more than not displaying it.
>
> The popup instead shows a more reliable piece of information — **stem attribution** (the Wei → the Yellow River, the Gan → the Yangtze, the Nen → the Heilong via the Songhua), inferred from the actual geometric relationship between each segment's endpoints and the main stem. If you need the native code field in the data, you have to go back to the original SGPB dataset.

## 3. Standards Evolve: Don't Memorize Just One Scheme

River coding is not a single scheme, and knowing how they relate saves you from pitfalls:

- **The *National River Name Codes* (6-character alphanumeric, five levels)**: the classic scheme, long the de facto standard for hydrography in China's national base geographic information system. It emphasizes the basin–tributary hierarchy and is the most common scheme in GIS base maps and drainage datasets.
- **GB/T 40760-2021, *Geographic Entity Coding — Rivers*** (the current **national standard**, effective 2021-10-11, issued by the State Administration for Market Regulation): uses a **14-character alphanumeric code** (2 letters for the zone + 10 digits of sequence + 1 digit of ordering + 1 digit for the level), divides the country's land rivers into **levels 1–6** (1 highest), and defines 38 hydrological zones — better suited to modern unified geographic-entity coding and cross-system sharing.
- **SL 249-2012, *River Codes of China*** (a water-resources industry standard, covering rivers with basin area over 500 km² or length over 30 km): issued by the Ministry of Water Resources, **abolished on 2025-11-05** — new projects should no longer cite it.

One-line summary: **the old 6-character, five-level code is the handiest for reading legacy GIS data; GB/T 40760-2021 is the direction of the current national standard.**

## 4. How the Codes Are Used in GIS and Beyond

The national river code is no textbook ornament — it concretely supports:

- **Drainage database construction and retrieval**: unique codes as primary keys keep same-name and cross-border rivers from colliding in the database.
- **Hydrological and environmental monitoring**: monitoring sections, discharge outlets and water-abstraction permits all attach to specific river-segment codes, so data can align across regions and departments.
- **Cartography and overlay analysis**: color rivers by level (Level 1 red, Level 2 blue, fine tributaries gray) and the drainage skeleton jumps out; overlay provincial boundaries and terrain for thematic maps.
- **Teaching and outreach**: understanding "level = stem–tributary relationship" matters more than memorizing any number of river names.

If you want to run your own drainage analysis, the interactive map page linked above also offers a download of the **raw SHP hydrography data** at the bottom — apply the coding rules from this article directly.

---

> Having read this far, why not actually click around: **[Map of China's Major Rivers (interactive)](/maps/cn-rivers)**. Light up all 1,681 rivers and canals, switch on the satellite basemap, sweep the mouse over any river — its name, level, stem attribution and length appear instantly. Understand the drainage system, and you understand half of China's terrain and rainfall.

## Geographic Code Lookup Series

- [China Administrative Division Codes (Full Table)](/learn/china-admin-division-codes)
- [ID Card First-Six-Digit Region Codes](/learn/id-card-region-codes)
- [China's 34 Province-Level Divisions at a Glance](/learn/china-provinces-overview)
- [China License Plate Code Lookup Table](/learn/china-license-plate-codes)
- [China Telephone Area Codes](/learn/china-telephone-area-codes)
- [China Postal Codes](/learn/china-postal-codes)
- [China Airport IATA / ICAO Codes](/learn/china-airport-codes)
- [World Country and Region Codes (ISO 3166)](/learn/iso-3166-country-codes)
- [Common EPSG Codes for China](/learn/china-epsg-codes)
- [Gauss–Krüger Zone Number Lookup](/learn/gauss-kruger-zone-table)
- [Land and Sea Use Classification Codes](/learn/land-sea-use-classification-codes)

## FAQ

<details>
<summary>How many characters is the national river code, and what does each position mean?</summary>

The national standard river code is a **6-character alphanumeric code**. Positions 1 and 2 are letters indicating the first- and second-order basin or endorheic region; positions 3–4 use 01–09 for the basin main stem and 10–99 for first-order tributaries; position 5 covers second-order and lower tributaries; position 6 is the terminal code for fine subdivision and ordering within a tier.

</details>

<details>
<summary>What level is the Wei River?</summary>

The Wei River is a **Level 3** river. It is the largest tributary of the Yellow River system, but grading follows stem–tributary relationships rather than fame — so it is better known than many Level 2 tributaries yet graded lower.

</details>

<details>
<summary>Which standard should river coding follow today?</summary>

The current national standard is **GB/T 40760-2021, *Geographic Entity Coding — Rivers***, effective 2021-10-11, using a 14-character alphanumeric code with levels 1–6. The water-resources industry standard SL 249-2012 was abolished on 2025-11-05 and should no longer be cited in new projects.

</details>
