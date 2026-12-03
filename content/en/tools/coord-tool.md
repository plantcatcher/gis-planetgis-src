---
slug: coord-tool
title: Coordinate Lookup Tool
summary: Enter an address or click on the map to get precise latitude/longitude coordinates. Supports worldwide forward geocoding (address to coordinates) and reverse geocoding (coordinates to address), free conversion between decimal degrees, degrees-minutes-seconds, degrees-minutes, UTM and MGRS formats, and switchable basemaps including Tianditu, Amap and OpenStreetMap. Ideal for geographic annotation, fieldwork records, map production and coordinate system verification.
link: https://xyz.planetgis.cn
order: 2
date: 2026-07-29
category: Geography Tools
tags: geography, geography tools, coordinate lookup, geocoding
---

## Introduction

The Coordinate Lookup Tool solves one of the most basic and most frequent needs in geographic work: turning a place name into a usable pair of coordinates. Whether you are annotating a map, preparing figures for a paper, or setting waypoints for a drone, the first step is often simply "where is this point?"

It supports geocoding in both Chinese and English, converts coordinates back into place names, and converts freely between decimal degrees and degrees-minutes-seconds.

(Note: the tool interface is currently in Chinese; key buttons are glossed below.)

## Features

- **Worldwide geocoding**: enter any place name and get its latitude/longitude, covering major locations in China and abroad.
- **Format conversion**: one-click switching between decimal degrees (116.39°) and degrees-minutes-seconds (116°23'24").
- **Reverse lookup**: paste coordinates to recover the corresponding location and administrative division.
- **Batch processing**: convert multiple addresses at once, one per line, with results you can copy or export.

## How to Use

1. Type an address into the input box, e.g. "Tiananmen, Beijing" (北京天安门).
2. Click the search button to get coordinates in both decimal degrees and degrees-minutes-seconds.
3. For reverse geocoding, switch to the "坐标转地址" (coordinates-to-address) tab and paste your coordinates.
4. In batch mode, enter one address per line and export the results to CSV in one click.

## FAQ

<details>
<summary>Q: Are the coordinates in WGS84?</summary>

Yes. Results are returned in WGS84 by default, the standard used by the vast majority of maps and GPS devices.

</details>

<details>
<summary>Q: Why can't some small or obscure place names be found?</summary>

Extremely remote locations or places without standardized names may be missing. Try querying the nearest township or a known landmark instead.

</details>

<details>
<summary>Q: Can I use these coordinates directly in Amap or Baidu Maps?</summary>

Not directly. Amap and Baidu use shifted coordinate systems (GCJ-02 / BD-09). Plotting raw WGS84 coordinates on them produces an offset of several hundred meters, so convert the coordinates first.

</details>
