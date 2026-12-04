---
slug: global-airports-2025
title: 2025 Global Airports Distribution Data SHP (WGS84, Point, 82,000 Airports)
summary: A 2025 global airport distribution vector dataset in Shapefile format, with 82,262 airport points in the WGS84 coordinate system. Attributes include ICAO/IATA identifiers, airport type, name, latitude/longitude, elevation and continent — suitable for global aviation network, airport density and regional accessibility analysis.
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: global airports, airport distribution, airport data, aviation, Shapefile, WGS84, vector data, transport geography, geographic data
access: gated
trigger: 2025全球机场分布数据
keywordAliases: 全球机场数据, 机场分布数据, 全球机场shp
code: NSH-GIS-015
download: https://downloads.planetgis.cn/GIS/global-airports-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 7.85 MB
---

> This dataset is the **2025 global airport distribution data**, provided as a Shapefile with **82,262** airport points (Point) covering every continent. The coordinate system is **GCS_WGS_1984 (WGS84, EPSG:4326 latitude/longitude)**, and the attributes include ident (ICAO/IATA identifier), type (airport type), name, latitude_d / longitude_ (latitude/longitude), elevation_ (elevation) and continent. It can be used directly for global aviation network analysis and mapping. **No official map review number is marked.**

![airport_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_1.jpg)

![airport_2](https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_2.jpg)

## Data Content

- **Global airport distribution (Point, 82,262)**: each record is one airport point; attribute fields:
  - `ident`: airport identifier (ICAO or IATA code);
  - `type`: airport type (e.g. large_airport / medium_airport / small_airport / heliport);
  - `name`: airport name;
  - `latitude_d` / `longitude_`: latitude / longitude (decimal degrees);
  - `elevation_`: elevation (metres);
  - `continent`: continent.
- The data covers the whole world and is suitable for aviation network density, airport type structure and regional accessibility analysis.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_0.jpg" alt="airport_0" style="zoom: 67%;" />

## Coordinate System and Format

The coordinate system is **WGS84 geographic (EPSG:4326, latitude/longitude)**; `.prj` ships with the pack and is recognized by mainstream GIS software, aligning naturally with basemaps such as Tianditu and OSM.

## How to Use

1. **QGIS / ArcGIS**: "Add Vector Layer" and select the `.shp`; symbolize by type or continent to show airport class and distribution.
2. **Python spatial analysis**: read with `geopandas.read_file()` and map with `matplotlib` / `keplergl`, or produce grouped statistics by continent / type.
3. **WebGIS basemap**: convert to GeoJSON with `ogr2geojson`, generate vector tiles with `tippecanoe`, and load into MapLibre / Leaflet for global airport visualization.

## Notes on Use

- This dataset is a third-party compilation of public aviation information and **carries no official map review number**; the representation of national borders and administrative divisions follows the data source. For public or formal use, check against official standard maps and the ten-dash line of the South China Sea.
- It is **strictly prohibited** to delete, displace or distort national borders or the ten-dash line of the South China Sea; the data is for study, research and teaching cartography reference only, and commercial use requires separate authorization.
- Airport coordinates and elevations may contain local errors; for critical applications, rely on official aeronautical information.

## Use Cases

Global aviation network and airport density analysis, airport type structure research, regional accessibility and hub identification, transport geography teaching, and WebGIS global airport thematic basemaps.
