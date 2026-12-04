---
slug: cn-city-elevation
title: China City Elevation Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-03-vizmap-cn-city-elevation-cover.jpg
summary: The center-point elevations of 418 Chinese cities on a single map. From Nagqu at 4,512 m to Tianjin at −4 m, dots grow with altitude while province fills show mean height. Click a city for its national rank and its provincial siblings.
link: /maps/cn-city-elevation/full
order: 7
date: 2026-12-03
category: Interactive Map
topics: Physical Geography
scope: China
tags: city elevation, three topographic steps, Qinghai-Tibet Plateau, Nagqu, Lhasa, interactive map
---

## Introduction

The highest city is not Lhasa.

Nagqu sits at 4,512 m, Shigatse 3,841 m, Yushu 3,689 m — Lhasa ranks fourth at 3,642 m. From west to east, the cities step down one rung at a time: on the Qinghai-Tibet Plateau they are measured in kilometers; on the eastern plains most lie below 200 m.

This map spreads the center-point elevations of 418 cities across a map of China. **The larger and redder the dot, the higher the elevation; province fills show the mean elevation of the province's recorded cities.** Click a city for its national rank, provincial rank, and fellow cities in the province; click a province for its mean elevation and city list. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## Data and Methodology

- Cities: 418 in total, covering 34 province-level divisions. Base coordinates come from the site's 437-city center-point table (GCJ-02), converted back to WGS84 before sampling; province-name entries and duplicated abbreviated names were removed, and 4 cities in Hong Kong China, Macao China, and Taiwan China were added.
- Elevation: Open-Meteo Elevation API, Copernicus DEM GLO-90, roughly a 90 m grid. Values are center-point samples — approximations, not officially published figures, and not the mean elevation of the whole city.
- Provincial mean elevation: the average over this map's recorded city center points in that province, not the mean terrain elevation of the whole province. Sample sizes vary widely — Chongqing, Shanghai, and Tianjin each have only one city point — so direct comparison is not advised.
- Coordinates: Amap tiles use GCJ-02, which carries a systematic offset of about 500 m against CGCS2000 boundaries — a normal methodological difference. For formal use, defer to the standard maps of the Ministry of Natural Resources.

## Features

- **Ring nodes**: dot radius grows with elevation, colored in six brackets — cyan (below sea level), green (0–200 m), yellow-green (200–500 m), yellow (500–1,000 m), orange (1,000–2,000 m), red (above 2,000 m).
- **Province fills**: shaded by the mean elevation of the province's recorded cities, on the same color scale as the city dots, without covering the basemap.
- **Search**: enter a city name, province name, or elevation figure. Typing "4000" finds cities between 3,950 and 4,050 m.
- **Elevation ranking**: the left panel lists the top 20; one click flies you there.
- **Browse by province**: the directory sorts provinces by mean elevation and expands into their cities with elevations.
- **Zoom-adaptive labels**: province names + mean elevations appear from zoom 4, city names from zoom 6, city names + elevations from zoom 7. Can be turned off via the gear at lower left.
- **Share links**: after selection the address bar carries `#c/city@province` or `#p/province`, ready to share; `Esc` returns to the national overview.
- **Three basemaps**: Amap satellite imagery (default, darkened) / vector road network / dark (no basemap).

## How to Use

1. Open the map: 418 ring nodes spread over the province fills. Redder in the west, greener-cyan in the east — the west-high-east-low terrain is visible at a glance.
2. Zoom in with the wheel: province names and mean elevations at zoom 4, city names at zoom 6, elevation figures added at zoom 7.
3. Type "那曲" (Nagqu) or "4000" in the search box and click a result to locate it. The detail card gives national rank, provincial rank, and the province's other cities.
4. Click "日喀则" (Shigatse) in the left ranking to see where a 3,841 m city sits; click Tibet in "按省份浏览" (browse by province) to see its 6 cities.
5. Click empty space or press `Esc` to return to the national overview. The gear at lower left switches basemaps and toggles fills and labels.

## FAQ

<details>
<summary>Q: Why isn't Lhasa the highest?</summary>

Lhasa's urban core lies in the Lhasa river valley at about 3,650 m; Nagqu sits deep in the Qiangtang Plateau at about 4,500 m. The terrain difference between a river valley and the plateau surface puts nearly 900 m between two cities only about 200 km apart.

</details>

<details>
<summary>Q: What kind of figure is Tianjin's −4 m?</summary>

It is the center-point DEM sample under this map's methodology, not an officially published figure. China's lowest land point is Ayding Lake in the Turpan Depression, at about −154 m — not within any city center-point sample.

</details>

<details>
<summary>Q: Does the province fill represent the whole province's elevation?</summary>

No. The provincial mean averages only the city center points recorded on this map. Sample sizes vary widely, and for province-level units with few samples the mean is close to a single city's elevation.

</details>

<details>
<summary>Q: Can these figures be used for engineering or navigation?</summary>

No. DEM sampling carries grid error, and a city center point is not a specific address. For engineering, navigation, or surveying purposes, use official surveying results and the standard maps of the Ministry of Natural Resources.

</details>

## Further Reading

- [418 Cities, and the Highest Is Not Lhasa: Nagqu at 4,512 m, Tianjin Below Sea Level](/learn/china-city-elevation): the knowledge-base version of this map's data, with searchable full tables for 418 cities and 34 province-level divisions, plus five charts on city rankings, elevation brackets, and provincial means.
