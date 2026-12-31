---
slug: japan-railways
title: Japan Railway & Station Map | Shinkansen, JR, Private Railways & Subway
cover: /maps/japan-railways/cover.svg
summary: Interactive map of Japan's railways and stations built on MLIT National Land Numerical Information Railway Data N02-25 (FY2025, base date 2025-12-31). 596 line entities and 9,046 stations across all 47 prefectures, filtered by operator type and railway type as two independent dimensions, with instant search by station, line, operator or prefecture (kanji first, plus kana, romaji and verified Chinese/Korean aliases). Click a station or line for lines served, operator, coordinates and data version. Available in Chinese, English, Japanese and Korean. Not a timetable, live operation feed or transfer guide.
link: /maps/japan-railways/full
order: 149
date: 2026-12-30
category: Interactive Map
topics: Human Geography
scope: World
tags: Japan railways, Japan railway map, Japan train map, Japanese stations, Shinkansen, JR, private railways, Japan subway, monorail, tram, station search, interactive map, MLIT, N02
---

## Introduction

**Japan is an ideal sample for seeing Shinkansen, JR conventional lines, private railways, subways and third-sector local lines on one map.** This interactive map is built on the Ministry of Land, Infrastructure, Transport and Tourism (MLIT) National Land Numerical Information **Railway Data N02-25 (FY2025)** and places **596 line entities** and **9,046 stations** on real geographic coordinates: from Wakkanai and Sapporo in Hokkaido, through Honshu, Shikoku and Kyushu, to the urban monorail in Naha, Okinawa — all **47 prefectures** are covered. Lines are merged from the original railroad sections of JR, public, private and third-sector operators; trunk lines such as the Shinkansen stand out at low zoom, and stations and station names appear as you zoom in.

The map keeps two **independent** dimensions: colour shows **operator type** (Shinkansen, JR conventional, public railway, private railway, third-sector railway), while the line pattern shows **railway type** (railway, subway, tramway, monorail, automated guideway, cable car, maglev). The left panel filters by both dimensions and by prefecture, or you can search stations, lines, operators and prefectures directly. Kanji comes first, with kana, romaji and verified Chinese/Korean aliases alongside. Clicking a station or a line opens a detail card with lines served, operating company, coordinates, station count, route length and data version; the result list and the map stay in sync in both directions.

The data base date is **2025-12-31**, published by MLIT in **April 2026** under **CC BY 4.0**. Prefecture boundaries come from MLIT **Administrative Boundary Data N03-2025**. This is a geographic distribution map of lines and stations with static attributes only.

> **Disclaimer**: This page is a **geographic distribution map** of Japanese railways and stations. It is **not a timetable, not real-time operation information, not a transfer guide (norikae annai) and not an official navigation service**. It does not show service frequency, departure/arrival times, fares, live status or transfer routes. For travel planning, use the official channels of the railway operators.

## Features

- **Nationwide real alignments**: Covers Hokkaido, Honshu, Shikoku, Kyushu and Okinawa. Lines are merged by line name + operator + operator type using the original N02-25 geometry — no invented topology.
- **Operator type and railway type are separate**: Colour = N02_002 operator type (Shinkansen 9, JR conventional 170, public 44, private 277, third-sector 96 lines); line pattern = railway type. Public railways are not all subways (Kagoshima, Kumamoto and Hakodate run trams), and private railways are not all conventional lines (Tokyo Metro and Osaka Metro are marked as subways). The subway label applies only to the **47 lines** with a verified line list. Three lines that mix railway and tram sections (Toyama Chihō Railway's Toyama Port Line and Main Line, Fukui Railway's Fukubu Line) appear under both type filters.
- **Kanji-first multilingual search**: Search by station, line, operator or prefecture. Verified kana, romaji and Chinese/Korean aliases cover 83 station names, 44 operators and 22 lines — try `東京` / `Tokyo`, `新宿` / `Shinjuku`, `新大阪`, `札幌`, `博多`, `県庁前` or `那覇`. Every result row shows prefecture and operator, so the seven same-name `県庁前` stations never blur together.
- **Two-way map and list linking**: Click a result row to fly to the station or line and highlight it; click a station or line on the map and the result list scrolls to and highlights the matching row. Lines in a station card lead to the line card, and stations in a line card lead back to the station card.
- **Complete detail fields**: A station shows its Japanese name, prefecture, lines served, operators, operator type, latitude/longitude, station ID and data version (N02-25 · 2025-12-31). A line shows its name, company, operator type, railway type, station count, geometric length, prefectures crossed and its station list. Line station lists are sorted by station name and **do not imply running order, direction or transfers**.
- **Quick views and share links**: Jump to Shinkansen, Greater Tokyo, Greater Osaka, Hokkaido or Okinawa with one click, plus Reset. The URL records the view, filters, query and selection (for example `#f=shinkansen`, `#q=東京&s=003766`, `#l=578`); use "Copy current view link" or the detail-card Share button to reproduce the exact view.
- **Basemaps and overlays**: Esri World Imagery satellite (dimmed) / World Shaded Relief / dark no-basemap. Toggle station labels, graticule and prefecture boundaries. No new paid external map API is used.
- **Tiered rendering and mobile layout**: At low zoom only simplified lines are drawn (lines_low, about 53,000 points) with Shinkansen labels highlighting trunk lines; stations appear at z≥7.2, station labels at z≥7.4 (capped by zoom with rectangle collision avoidance), and high-detail lines (lines_high, about 74,000 points) load on demand only at z≥8. On phones the left panel becomes a collapsible drawer and the detail card becomes a bottom sheet that does not cover the map.

## How to use

1. Open the map: the default view is all of Japan on satellite imagery, with trunk lines and Shinkansen labels visible at low zoom.
2. Search: type `東京`, `Tokyo`, `新宿`, `Shinjuku`, `新大阪`, `札幌`, `博多`, `県庁前` or `那覇` in the search box. The map and the result list narrow together; the first badge in a row is STN or LINE, and the second line shows prefecture and operator.
3. Pick a station: searching `県庁前` returns seven same-name stations — Toyama (Toyama Chihō Railway), Chiba (Chiba Urban Monorail), Hyogo (Kobe Municipal Subway), Hiroshima (Hiroshima Rapid Transit), Ehime (Iyotetsu), Kochi (Tosaden Kōtsū) and Okinawa (Okinawa Urban Monorail). Click any row to fly there and open its detail card.
4. Pick a line: click a line in "Lines served" on a station card, or click a line row in the result list. The line is highlighted with its company, type, station count and station list; click a station in that list to return to the station card.
5. Filter: click an operator-type or railway-type chip (click again to clear), or click the matching row in the legend at bottom right. The counts beside the panel headings show the current matches.
6. Quick views: "Shinkansen" shows the nine Shinkansen lines; "Greater Tokyo", "Greater Osaka", "Hokkaido" and "Okinawa" jump to those areas; "Reset map" clears filters, query and selection and returns to the nationwide view.
7. Share: use "Copy current view link" in the gear panel or "Share" in the detail card. Opening the link restores the view, filters and selection.
8. Basemap and layers: the gear panel switches between satellite imagery, shaded relief and dark basemap, and toggles station labels, graticule and prefecture boundaries.

## FAQ

<details>
<summary>Q: Can I look up timetables, live operations or transfers here?</summary>

No. The map shows line alignments, station locations and static attributes such as lines served and operators. It is **not a timetable, not real-time operation information, not a transfer guide and not an official navigation service**. It does not show service frequency, departure/arrival times, fares, accessibility or crowding; check the railway operators' official channels for travel.

</details>

<details>
<summary>Q: Why is "public railway" not the same as "subway"?</summary>

N02_002 operator type records the **nature of the operating body** (public, private, third-sector, etc.), while N02_001 railway class records the **technical form of the line**. They are independent: Kagoshima, Kumamoto and Hakodate city trams are public railways but technically tramways; Tokyo Metro and Osaka Metro are private railways in the data yet are labelled subways here. The subway label is applied only to the 47 lines with a verified operator/line list covering the ten city subway operators (Sapporo, Sendai, Tokyo Metro, Toei, Yokohama, Nagoya, Kyoto, Osaka, Kobe and Fukuoka).

</details>

<details>
<summary>Q: Why are there seven stations called 県庁前 and two called 東京?</summary>

Stations are merged by the official station group code N02_005g, and same-name stations at different places or in different groups are kept separately. There are seven `県庁前` groups: Toyama (Toyama Chihō Railway branch line), Chiba (Chiba Urban Monorail Line 1), Hyogo (Kobe Municipal Subway Yamate Line), Hiroshima (Hiroshima Rapid Transit Line 1), Ehime (Iyotetsu Jōnan Line), Kochi (Tosaden Kōtsū Ino Line) and Okinawa (Okinawa Urban Monorail Line). There are two `東京` groups: the Marunouchi-side main station with six lines (Tōhoku Shinkansen, Tōkaidō Shinkansen, Tōhoku Line, Tōkaidō Line, Sōbu Line and Tokyo Metro Marunouchi Line) and the Keiyō Line's Tokyo station with one line, slightly to the south. Result rows therefore show both prefecture and operators. Group codes only merge records of the same station; they **do not imply real transfer connections**.

</details>

<details>
<summary>Q: How many Shinkansen lines are there? Why does the Hokuriku Shinkansen appear twice?</summary>

After merging by operator there are nine Shinkansen line entities (eight line names): Hokkaido, Tōhoku, Jōetsu, Hokuriku (East Japan Railway), Tōkaidō, Hokuriku (West Japan Railway), Sanyō, Kyushu and Nishi-Kyushu Shinkansen. The Hokuriku Shinkansen is operated in sections by JR East and JR West and registered separately, so it appears as two lines; their cards show 8 stations / 177.2 km and 12 stations / 294.1 km respectively. Shikoku and Okinawa currently have no Shinkansen; Okinawa has only its urban monorail.

</details>

<details>
<summary>Q: Can I read transfers at multi-line stations such as Tokyo or Shinjuku?</summary>

You can see which lines call at the station. `東京` (main station) lists Tōhoku Shinkansen, Tōkaidō Shinkansen, Tōhoku Line, Tōkaidō Line, Sōbu Line and Tokyo Metro Marunouchi Line (Line 4). `新宿` lists the Chūō Line, Yamanote Line, Toei Shinjuku Line (Line 10), Toei Ōedo Line (Line 12), Keiō Line, Odakyu Odawara Line and Tokyo Metro Marunouchi Line. `新大阪` lists Tōkaidō Shinkansen, Sanyō Shinkansen, Osaka Higashi Line, Tōkaidō Line and Osaka Metro Midōsuji Line (Line 1). However, group codes and "multiple lines at one station" are data relationships, **not proof of an in-station transfer, the same station complex or the same fare zone**; this map does not compute transfer routes.

</details>

<details>
<summary>Q: How are station points positioned?</summary>

The original N02 Station geometry is a polyline (LineString) along the station's tracks, not a point. This map uses the midpoint along that polyline as the representative point, guaranteeing that it lies on the original station geometry, then merges multiple records of the same station by N02_005g. The point is for map display only and does not represent the station building centre or a particular entrance.

</details>

<details>
<summary>Q: Does Okinawa have railways?</summary>

Yes. The Okinawa Urban Monorail (Yui Rail) line `沖縄都市モノレール線` is included as a monorail, with 19 stations operated by the third-sector Okinawa Urban Monorail company; `県庁前` in central Naha and `那覇空港` at the airport are both on it. It uses the same basemap, search and filter logic as railways elsewhere in Japan and is not omitted.

</details>

<details>
<summary>Q: How are the station count and route length on a line computed?</summary>

The station count is the number of station groups associated with the merged line. Route length is the approximate length accumulated from the line geometry on the sphere, rounded to one decimal place for comparison; it may differ from operators' official business kilometres. Lines are merged by line name + operating company + operator type, so a line registered by different companies may appear as separate entities. Station lists on a line card are sorted by name and are for browsing only.

</details>

<details>
<summary>Q: Are there missing or anomalous records?</summary>

The build report for 21,933 line section records and 10,234 station records found zero missing required fields, zero invalid station geometries, zero coordinates outside Japan, and one corrected swapped line-name/operator record (Echizen Railway / Mikuni Awara Line). Four station groups on administrative boundaries were assigned to the nearest prefecture, while the other 9,042 groups were matched by prefecture polygon containment. Zero station records failed to match a line entity and zero line entities had no station. The full report is in `public/maps/japan-railways/data/meta.json`.

</details>

## Reading the map

Japan's railways are a case of "one country, many companies, many track forms" living side by side. The Shinkansen run along the Pacific and Sea of Japan corridors of Honshu, with the Hokuriku Shinkansen extending to Tsuruga in 2024 and sitting alongside the Hokuriku Main Line and Kosei Line. In the dense Kantō and Kansai metropolitan areas, the major private railways form tight radial and loop networks; many local lines have passed to third-sector operators and are often single-track and non-electrified. City subways in Sapporo, Sendai, Tokyo, Yokohama, Nagoya, Kyoto, Osaka, Kobe and Fukuoka, together with street trams in Hiroshima, Okayama, Matsuyama, Kōchi, Nagasaki, Kumamoto, Kagoshima and Hakodate, create a second, urban railway landscape quite different from the intercity trunk network. Okinawa has no JR conventional line at all — only one monorail linking Naha Airport and Urasoe, a distinctive corner of Japanese railway geography.

## Related

- [Japan Administrative Divisions Map](/en/maps/jp-regions): locate all 47 prefectures by population, area and region.
- [Global Airport Codes Map](/en/maps/global-airport-codes): pair rail stations with airports worldwide.
- [2027 Total Solar Eclipse Map](/en/maps/solar-eclipse-2027): plan a rail journey to the eclipse path.
- [Earthquake Map](/en/maps/earthquake): compare railway corridors with seismic zones and terrain.
- [Japan Prefecture Puzzle](/en/games/japanpuzzle): learn the 47 prefectures by playing.
- [How to read a map](/en/learn/how-to-read-a-map) and [ISO 3166 country codes](/en/learn/iso-3166-country-codes).
- [All interactive maps](/en/maps).

## Data sources and disclaimer

- **Railway data**: MLIT, National Land Numerical Information, Railway Data **N02-25 (FY2025)**, base date **2025-12-31**, published **April 2026**, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Original page: [Railway data N02 (2025)](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html). The FY2025 version and its licence were verified before use; data published from FY2020 onward is CC BY 4.0 and requires attribution to MLIT with the original data link.
- **Prefecture boundaries**: MLIT, National Land Numerical Information, Administrative Boundary Data **N03-2025 (2025-01-01)**, CC BY 4.0, original page: [Administrative boundary data N03 (2025)](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2025.html).
- **PlanetGIS processing**: Reads RailroadSection and Station features, using N02_001 railway class, N02_002 operator type, N02_003 line name, N02_004 operating company, N02_005 station name, N02_005c station record code and N02_005g official station group code. Coordinates are transformed from JGD2011 (EPSG:6668) to WGS84 (EPSG:4326). Stations are merged by N02_005g with the representative point taken at the midpoint of the station geometry; lines are merged and simplified in two tiers (low 0.0015°, high 0.0003°); prefectures are joined spatially against N03-2025. Output: 596 line entities, 9,046 stations and 47 prefectures. See `public/maps/japan-railways/data/meta.json` for full counts, missing-field and anomaly reports; the build script is `scripts/build_japan_railways.py`.
- **Reuse**: When redistributing this page's data or derived layers, credit "MLIT, National Land Numerical Information, Railway Data N02-25 / Administrative Boundary Data N03-2025", link to the original data and the CC BY 4.0 licence, and note PlanetGIS's conversion and merging.
- **Disclaimer**: This is a geographic distribution map, **not a timetable, live operation feed, transfer guide or official navigation service**. Line, station, operator and classification information is provided without guarantee of timeliness, completeness or fitness for any particular purpose. Route lengths are geometric estimates, and lines served or station groups do not imply real transfer connections. For train operations, fares, transfers and accessibility, refer to the railway operators' official information.

![Japan Railway & Station Map cover](/maps/japan-railways/cover.svg)
