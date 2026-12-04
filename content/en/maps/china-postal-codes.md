---
slug: china-postal-codes
title: Interactive Map of China's Postal Codes · Nine Postal Regions · Look Up Postcodes by County
summary: All 2,857 county-level divisions of China colored by the first digit of their postal codes — 0 North China, 1 Northeast, 2 East China, 3 Southeast, 4 Central, 5 South China, 6 Southwest, 7 Northwest, 8 Qinghai-Tibet & Xinjiang. The colors cross provincial borders: postal regions are not administrative regions. Type a 6-digit postcode or a county name to locate it, click a county to read all of its postcodes. Cross-linked both ways with the China Postal Code lookup page.
link: /maps/china-postal-codes/full
order: 65
date: 2026-11-17
cover: https://blogphoto.planetgis.cn/PicGo/2026-11-17-vizmap-china-postal-codes-cover.jpg
category: Interactive Map
topics: Human Geography
scope: China
tags: geography, interactive map, postal codes, postcode lookup, postal regions, administrative divisions, human geography
---

## Introduction

**In every 6-digit postcode you write, the first digit answers one question: which part of China does this letter go to first?**

Lay the postcodes of all 2,857 county-level divisions onto a map, colored by their first digit, and you see a partitioning that **does not quite coincide** with provincial boundaries. This is China's system of postal regions — the digits 0 to 8, nine numbers slicing the country into nine delivery networks. Blue 0 sits on the Beijing-Tianjin-Hebei-Shanxi area, indigo 1 covers the Northeast, cyan 2 spreads over the Yangtze Delta and Shandong, and further down come the Southeast, Central China, South China, the Southwest, the Northwest, and Qinghai-Tibet & Xinjiang.

The same color band **crosses provincial borders**. Inner Mongolia's postcodes start with 0, 1 and 7 alike; Hebei straddles 0 and 2; Zhejiang runs from 2 into 3. This is not a drafting error — postal regions follow delivery routes, administrative divisions follow governance, and the two boundary systems were never the same thing.

This map draws out that invisible postal China. Click any county and its detail card lists **all of its 6-digit postcodes** — anywhere from a handful to over two hundred. It is the first time you realize why one county occupies so many codes: the final two digits identify the delivery office, and the urban core, the townships, the branch offices and sub-offices each have their own number.

## Features

- **County-level coloring, nine postal regions**: all 2,834 counties with postcode data, colored by the modal first digit of the county's codes. The skeleton of "postal China" — and its mismatch with provincial borders — is visible at first glance.
- **Reverse lookup by 6-digit postcode**: type `518000` and the map flies to Shenzhen's Nanshan District, highlighting and listing the counties containing that code. Also supports 4-digit prefixes, county names, prefecture-city names and province names — the lookup-table search power, transplanted onto a map.
- **Click a county for all its postcodes**: the detail card shows the count of codes, the first-digit postal region, the main prefixes (such as the first two digits `51`), and the full scrollable list of 6-digit codes. Prefecture-level cities without districts, like Dongguan and Zhongshan, can carry around two hundred codes.
- **Legend highlighting**: click any postal region in the lower-right legend and the other colors dim, so you can see at a glance which provinces this region stretches across.
- **Three basemaps + layer toggles**: dark (default, crispest for the color blocks), Tianditu satellite imagery (to see how postal boundaries echo mountains and cities), and Tianditu vector roads. County-level administrative boundaries and a graticule can be overlaid. WGS84 throughout, same source as the county boundaries, no offset.
- **Compliant county boundaries**: reuses the site's unified compliant county-level polygons, including Taiwan, Hong Kong, Macao and the South China Sea islands. Hong Kong, Macao and Taiwan have no mainland postal codes and are shown in gray with a note; newly created or abolished divisions likewise appear gray.
- **Cross-linked with the lookup page**: both the detail card and the info panel link to the China Postal Code lookup page, and the lookup page links back to this map. Use the map for patterns, the lookup page for the full table.

## How to Use

1. Open the map and take in **the overall pattern of the nine postal regions**: how the nine colors spread out, and which ones cross provincial borders.
2. To verify a postcode: type a **6-digit postcode** (e.g. `518000`) in the upper-left search box and press Enter; the map flies to the corresponding county and highlights it.
3. To look at just one postal region: click its name in the lower-right **legend** to dim the rest; click again to cancel.
4. To see all of a county's postcodes: **click the county on the map**; the detail card lists the full scrollable range, and a button at the bottom jumps to the complete table on the lookup page.
5. To see how postal regions relate to terrain: switch to **satellite imagery** in the lower left — postal boundaries often hug mountain ranges, river systems and city clusters.
6. Click "全国总览" (national overview) to return to the full extent; press `Esc` or the ✕ at the top right of the detail card to clear the selection.

## FAQ

<details>
<summary>Q: Are postal regions (the first digit) the same as administrative divisions?</summary>

**No.** Postcodes are assigned by the postal service along its delivery network; administrative divisions are drawn by civil-affairs authorities for governance. The first digit only **roughly** corresponds to the macro-region: 0 is mostly North China, but southern Hebei uses 2; most of Zhejiang is 2, but its south uses 3; Inner Mongolia shows 0, 1 and 7 simultaneously. That is why this map's colors cross provincial borders — which is exactly what makes it worth looking at. To find the postcode of a specific address, use the search or the lookup page; don't infer it backwards from the first digit.

</details>

<details>
<summary>Q: Why does one county have dozens, even more than two hundred postcodes?</summary>

The 6-digit postcode is a four-level structure: the first two digits indicate the province-level postal region, the third the postal zone, the fourth the county or city, and **the last two digits the delivery office**. A county's urban core, townships, branch offices and sub-offices each carry independent numbers — so the larger the county and the more outlets it has, the more postcodes. Dongguan and Zhongshan, prefecture-level cities without districts, hang all their outlets under one "county-level" unit and reach around two hundred codes. Codes ending in `xx00` are usually the county's central office. See the encoding rules on the [China Postal Code lookup page](/learn/china-postal-codes).

</details>

<details>
<summary>Q: Why are Taiwan, Hong Kong and Macao gray?</summary>

Hong Kong and Macao have no postal codes — mail is delivered by address. Taiwan uses a 3+2 digit postal zone system (e.g. Taipei 100), a separate system from mainland China's 6-digit postcodes. Like the [lookup page](/learn/china-postal-codes), this map only covers postcodes of the 31 provincial-level divisions of mainland China; Hong Kong, Macao, Taiwan and newly created or abolished divisions without independent postcode records are shown in gray. The county boundaries themselves are kept complete, in compliance with national map standards.

</details>

<details>
<summary>Q: Is the coloring based on population or area? Where does the data come from?</summary>

**Neither.** The color only represents the modal first digit of the county's postcodes — a matter of code assignment, not population, area or economy. The postcodes are compiled from the open dataset mumuy/data_post (MIT license, a directory of postal outlets nationwide), assigned by outlet location into the Ministry of Civil Affairs' 2025 county-level-and-above administrative divisions; the county boundaries are clean WGS84 county polygons and the basemap is Tianditu. The build script is `_g/_build_china_postal_map.py` in the repository, and the complete correspondence table is on the [China Postal Code lookup page](/learn/china-postal-codes).

</details>

## A Reading

**A postcode map is an administrative map redrawn by the delivery network.**

Provincial boundaries are drawn for people — they govern household registration, statistics and administration. Postal regions are drawn for letters — they govern which mail route a letter takes out of the provincial sorting center and how many days it needs to reach the county office. Two logics layered on the same territory produce this map's "misplaced colors."

Those mismatches are not noise; they are clues. Inner Mongolia straddles 0, 1 and 7 because its east-west span is so vast that mail enters it from three directions — North China, the Northeast and the Northwest. Southern Hebei starts with 2 because its plains connect more smoothly into the mail routes of Shandong and Henan. The boundaries of postal regions quietly record the real connections of mountains, railways and city clusters.

Next time you ship a parcel, glance at those 6 digits: they are not just a code — they are the road that letter is about to travel. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
