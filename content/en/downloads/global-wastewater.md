---
slug: global-wastewater
title: Global Wastewater Treatment Plant Data SHP (HydroWASTE v1.0, WGS84, Point, 44,000 Plants)
summary: A global vector dataset of wastewater treatment plant locations (HydroWASTE v1.0), Shapefile format, with 43,980 treatment plant points in the WGS84 coordinate system. Attributes include plant name, country and ISO code, latitude/longitude and data source; the archive also contains a README and a CSV detail file — suited to spatial analysis of wastewater treatment facilities worldwide.
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: wastewater treatment plants, sewage treatment plants, HydroWASTE, global wastewater, Shapefile, WGS84, vector data, environmental infrastructure, geographic data
access: gated
trigger: 全球废水处理厂数据
keywordAliases: 废水处理厂, 废水厂数据, 污水处理设施
code: NSH-GIS-016
download: https://downloads.planetgis.cn/GIS/global-wastewater.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 6.15 MB
---

> This dataset is the **Global Wastewater Treatment Plant Data (HydroWASTE v1.0)**, provided as a Shapefile with **43,980** treatment plant points (Point), covering major countries and regions worldwide. The coordinate system is **GCS_WGS_1984 (WGS84, EPSG:4326 latitude/longitude)**. Attributes include WWTP_NAME (plant name), COUNTRY / CNTRY_ISO (country and ISO code), LAT_WWTP / LON_WWTP (latitude/longitude), SOURCE / ORG_ID (data source), and the archive also contains a README and a CSV detail file — ready for spatial analysis of wastewater treatment facilities worldwide. **No official map approval number is provided.**

![waste_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-waste_1.jpg)

## Data Content

- **Global wastewater treatment plants (Point, 43,980 plants)**: each point is one treatment plant, with the following attribute fields:
  - `WASTE_ID`: unique plant ID;
  - `WWTP_NAME`: treatment plant name;
  - `COUNTRY` / `CNTRY_ISO`: country and ISO country code;
  - `LAT_WWTP` / `LON_WWTP`: latitude / longitude (decimal degrees);
  - `SOURCE` / `ORG_ID`: data source and source organization code.
- The archive also includes `HydroWASTE_v10/README.txt` and a CSV of the same name, explaining field meanings, data sources and citation methods.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-waste_0.jpg" alt="waste_0" style="zoom:67%;" />

## Coordinate System and Format

The coordinate system is the **WGS84 geographic coordinate system (EPSG:4326, latitude/longitude)**; `.prj` is included and recognized by mainstream GIS software; the layer aligns naturally with basemaps such as Tianditu and OSM.

## How to Use

1. **QGIS / ArcGIS**: choose "Add Vector Layer" and select the .shp to load. Classify by COUNTRY / CNTRY_ISO to show the distribution density of treatment plants by country.
2. **Python spatial analysis**: read with `geopandas.read_file()`, plot with `matplotlib` / `keplergl`, or group by country to count plant numbers and spatial patterns.
3. **WebGIS basemaps**: convert to GeoJSON with `ogr2geojson`, generate vector tiles with `tippecanoe`, and import into MapLibre / Leaflet for visualizing wastewater treatment facilities worldwide.

## Notes on Use

- This dataset is a third-party compilation of open geographic materials (HydroWASTE v1.0), **without an official map approval number**. National borders and administrative divisions follow the data source; for public or formal use, check against official standard maps and the expression of the ten-dash line in the South China Sea.
- **It is strictly forbidden** to delete, alter, displace or distort any administrative boundary, national border or the ten-dash line in the South China Sea. The data is for study, research and teaching cartography only; for commercial use, apply for authorization yourself.
- Facility points and names may contain local errors or omissions; when citing, follow the attribution and citation rules of the original dataset.

## Use Cases

Spatial distribution analysis of wastewater treatment facilities worldwide, urban environmental infrastructure research, teaching of water environment and water pollution control, and WebGIS thematic basemaps for environmental facilities.
