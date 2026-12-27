---
slug: global-airport-codes
title: Global Airport Codes Map · Instant IATA / ICAO Lookup
cover: /maps/global-airport-codes/cover.svg
summary: Explore 86,611 airports from OurAirports Public Domain CSV (2026-12-27 snapshot). Defaults to 4,333 airports with scheduled passenger service. Search by IATA 3-letter code, ICAO 4-letter code, airport name, city or country, with two-way map/list sync, coordinates, elevation and data date. Not live flight information.
link: /maps/global-airport-codes/full
order: 106
date: 2026-12-28
category: Interactive Map
topics: Human Geography
scope: World
tags: global airports, airport codes, IATA, ICAO, airport lookup, interactive map, OurAirports, aviation, transport geography
---

## Introduction

**Your ticket says `PEK`; the flight plan says `ZBAA`. Same airport, two coding systems.**

This map puts both systems on the same canvas. By default it shows **4,333 airports with scheduled passenger service** across 244 countries and territories, drawn from the [OurAirports](https://ourairports.com/data/) Public Domain CSV (nightly update; this build uses the **2026-12-27** snapshot). Type `PEK`, `ZBAA`, `Beijing` or `China`: the map pins and the result list narrow together. Click a pin to read its coordinates, elevation, IATA / ICAO codes and data date, while the matching row highlights in the list.

> **Disclaimer**: This is open airport reference data, **not live flight information and not official aeronautical information (AIP) or navigation data**. Codes and elevations can change; always verify with your airline, civil aviation authority or official aeronautical publications.

## Features

- **Exact-code-first search**: 3-letter queries prioritize IATA codes (`PEK`, `LAX`), 4-letter queries prioritize ICAO codes (`ZBAA`, `KJFK`); airport names, cities and country names in English, Chinese, Japanese and Korean also match. One- and two-letter Latin queries are restricted to code prefixes to avoid substring noise.
- **Scheduled passenger service by default**: the default view loads about 390 KB (4,333 records). Switching to large / medium / small airports, seaplanes & other, heliports or all records loads the extra datasets on demand — no 8 MB download on mobile first paint.
- **Two-way map / result sync**: click a pin to highlight and scroll to its row; click a row to fly the map to that airport. Share a single airport with `#a/PEK` in the URL.
- **Full fields and data date**: IATA / ICAO codes, WGS84 coordinates, elevation in metres, airport type, scheduled-service flag and the `2026-12-27` data date appear in the detail card.
- **Localized query entry**: [中文](/maps/global-airport-codes), [English](/en/maps/global-airport-codes), [日本語](/ja/maps/global-airport-codes), [한국어](/ko/maps/global-airport-codes). Country names (Unicode CLDR) and type labels follow the selected language.

## How to use

1. Open the [full-screen map](/en/maps/global-airport-codes/full). The default view shows 4,333 scheduled-service airports, colored by airport size.
2. Type **`PEK`** or **`ZBAA`** in the search box — both lead to Beijing Capital International Airport. Try `LAX`, `EGLL`, `Heathrow` or `Australia`.
3. Pick a country from the dropdown or a top-country shortcut to fit the map to that country and filter the list.
4. Click a type chip (Large, Medium, Small, Seaplane & other, Heliports, All records) to load extended datasets on demand.
5. Click any pin or result row to open the detail card; press `Esc` or ✕ to clear selection.

## FAQ

<details>
<summary>Q: What is the difference between IATA and ICAO codes?</summary>

IATA assigns 3-letter codes for tickets, boarding passes and baggage (`PEK`, `LHR`); ICAO assigns 4-letter codes for flight plans, ATC, charts and meteorological reports (`ZBAA`, `EGLL`). Many general aviation airfields have an ICAO or local identifier but no IATA code. Both are searchable here.

</details>

<details>
<summary>Q: How is "scheduled passenger service" defined?</summary>

We use OurAirports `scheduled_service = yes` and exclude `type = closed`, giving 4,333 airports, of which 4,135 have IATA codes. This is not the set of all civil aerodromes; switch type filters to explore general aviation and heliports.

</details>

<details>
<summary>Q: Is this live flight data?</summary>

No. It is a static 2026-12-27 snapshot of a volunteer-maintained public-domain dataset, with no flights, runway status or NOTAMs. It is not official aeronautical or navigation data.

</details>

<details>
<summary>Q: How are Hong Kong, China; Macao, China; and Taiwan, China handled?</summary>

Their airports are grouped under China (CN) with subregion labels, not listed as separate countries, consistent with the site's geographic convention.

</details>

## Related

- [China Airport Codes Table](/en/learn/china-airport-codes): 268 transport airports with 2025 passenger throughput, IATA / ICAO codes and ICAO regional rules.
- [2025 Global Airports Shapefile](/en/downloads/global-airports-2025): 82,262 WGS84 airport points for GIS analysis.
- [World Ports Map](/maps/world-ports): compare maritime gateways with air gateways.
- [ISO 3166 Country Codes](/en/learn/iso-3166-country-codes): the two-letter country codes used in this map.

**Source**: [OurAirports Open Data](https://ourairports.com/data/) (Public Domain, 2026-12-27 snapshot); country names from Unicode CLDR. Non-real-time, not official navigation data.
