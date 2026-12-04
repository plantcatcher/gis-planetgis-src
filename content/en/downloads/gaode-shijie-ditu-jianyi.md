---
slug: gaode-shijie-ditu-jianyi
title: Amap World Map, Simplified Edition (Country Polygons + Continent Boundaries, WGS84 SHP Vector Package)
summary: A simplified world map vector package compiled from Amap (AutoNavi) public data, in Shapefile format with a WGS84 coordinate system. It contains 242 country/region polygon features and 8 continent/region boundary features, with attributes including Chinese and English names, continent and country codes — ready for mapping and spatial analysis in QGIS / ArcGIS / Python.
date: 2026-09-12
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: world map, Amap, SHP, vector data, WGS84, country boundaries, QGIS, geographic data
access: gated
trigger: 高德世界地图简易版
keywordAliases: 高德世界地图shp, 简易世界地图shp
code: NSH-SHP-002
download: https://downloads.planetgis.cn/GIS/gaode-shijie-ditu-jianyi.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 1.83 MB
---

> This package converts the **simplified world map published by Amap (AutoNavi)** into vector format. The coordinate system is **WGS84 (GCS_WGS_1984 geographic coordinate system)** and the data is provided as Shapefile (.shp), with **2 layers**. The complete set of .shp / .shx / .dbf / .prj / .cpg / .qmd files, the spatial indexes .sbn / .sbx and the .shp.xml metadata are included, and the data loads directly into mainstream GIS software.

---

![world_shp](https://blogphoto.planetgis.cn/PicGo/2026-09-12-world_shp.jpg)

![world_line](https://blogphoto.planetgis.cn/PicGo/2026-09-12-world_line.jpg)

## Data Content

The archive contains 2 layers:

- **Amap World Map - Simple** (country / region polygons): **242** polygon features covering the world's major countries and regions. The attribute table has 7 fields: `NAME_CHN` (Chinese name), `NAME_ENG` (English name), `NR_C` and `NR_C_ID` (country code / ID), `SOC`, and `大洲` (continent). Useful for colouring by country, statistical joins and thematic mapping.
- **Amap World Map - Simple - Boundaries** (continent / region dividing lines): **8** boundary features for drawing continent outlines and regional dividers; this is a pure geometry layer with no additional attribute fields.

The attribute table of each layer is UTF-8 encoded; Chinese field names and values display correctly in QGIS / ArcGIS without garbled characters.

## Coordinate System and Format

All layers use the **WGS84 geographic coordinate system** (GCS_WGS_1984, latitude/longitude), and the `.prj` file ships with the package, so no projection definition is needed. The text encoding is set to **UTF-8** by the `.cpg` file. Each layer is an independent Shapefile dataset with a complete `.shp / .shx / .dbf / .prj / .cpg` set, plus **QGIS layer metadata `.qmd`** (the main layer also has `.sbn / .sbx` spatial indexes and `.shp.xml` Esri metadata), so the data can be loaded and symbolized directly.

## How to Use

1. **QGIS / ArcGIS**: use "Add Vector Layer" and select the .shp to load it; classify colours by the `大洲` (continent) or `富豪` field to make a world thematic map.
2. **Python spatial analysis**: read with `geopandas.read_file()` and plot with `matplotlib` / `plotly` / `keplergl`, or run country adjacency analysis, area and statistical calculations.
3. **WebGIS basemap**: convert to MBTiles / Vector PG with `tippecanoe`, or import into MapLibre / Leaflet as a world administrative basemap.

## Notes on Use

- The data is compiled from Amap's public world map. Public use must comply with the license terms of the Amap Open Platform and the Regulations on the Administration of Maps.
- Do **not** delete, alter, displace or distort any national border or territorial sea boundary. Any depiction of Chinese territory (including the South China Sea islands and the ten-dash line) must follow the official standard maps; this package is an indicative basemap only.
- The data is for study, research and teaching cartography reference only. For commercial use, apply to the data provider for authorization.

## Use Cases

World geography teaching wall maps, country / continent thematic mapping, spatial joins of population and economic data, global-scale data visualization, WebGIS world basemaps, international relations and trade maps, etc.

## Get More Vector Data

If you need vector data beyond this package (other years, other administrative levels or specific regions), the Alibaba Cloud DataV.GeoAtlas online tool is recommended:

[Alibaba Cloud DataV.GeoAtlas online tool](https://datav.aliyun.com/portal/school/atlas/area_selector)

The platform offers free downloads of three-level administrative boundaries (province / city / district and county) for China, supports GeoJSON and SVG formats, and can convert them to Shapefile online, making it a useful supplementary data source. Public use must still comply with the Regulations on the Administration of Maps and map review number requirements.
