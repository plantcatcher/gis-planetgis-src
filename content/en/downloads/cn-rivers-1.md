---
slug: cn-rivers-1
title: China First-Order Rivers Vector Data (1:4,000,000 National Fundamental Geographic Database SHP, Beijing 1954)
summary: A first-order river layer extracted from the national 1:4,000,000 fundamental geographic information database, containing 840 river lines and 544 river water polygons in the Beijing 1954 coordinate system (Krasovsky 1940 ellipsoid), Shapefile format, with fields for river name, national standard code GBCODE and the 1:4,000,000 feature code. Suitable for nationwide hydrographic mapping, hydrological analysis and GIS teaching.
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: rivers, hydrography, SHP, vector data, Beijing 1954, fundamental geographic database, hydrology, first-order rivers, geographic data
access: gated
trigger: 一级河流
keywordAliases: 全国河流矢量, 中国一级河流shp, 主要河流数据
code: NSH-SHP-006
download: https://downloads.planetgis.cn/GIS/cn-rivers-1.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_2.jpg
format: SHP (ZIP archive)
size: 0.76 MB
---

> This pack is extracted from the **national 1:4,000,000 fundamental geographic information database** (national fundamental geographic vector data), specifically its **first-order rivers** layer. The coordinate system is **Beijing 1954 (GCS_Beijing_1954, Krasovsky 1940 ellipsoid)**, delivered as Shapefiles (.shp) with **2 layers** and about **1,384 line / polygon features**. The `.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx` files are all included, so it can be loaded directly into QGIS / ArcGIS and is suitable for nationwide hydrographic mapping and hydrological analysis.

![river_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_1.jpg)

![river_2](https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_2.jpg)

## Data Content

The pack has **2 layers**:

- **First-order rivers (river lines)**: **840** line features, with fields `FNODE_` / `TNODE_` (from / to nodes), `LPOLY_` / `RPOLY_` (left / right polygons), `LENGTH` (length), `HYD1_4M_` / `HYD1_4M_ID` (1:4,000,000 hydrographic feature code and ID), `GBCODE` (national standard feature classification code), `NAME` (river name), `LEVEL_RIVE` (river level) and `LEVEL_LAKE` (associated lake level).
- **First-order river water areas (river water polygons)**: **544** polygon features, with fields `AREA`, `PERIMETER`, `HYD1_4M_` / `HYD1_4M_ID`, `GBCODE`, `NAME`, `LEVEL_LAKE` (lake level) and `CODE_LAKE` (lake code).

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [China Rivers Interactive Map](/maps/cn-rivers)

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_d.jpg" alt="river_d" style="zoom:50%;" />

## Coordinate System and Format

The layers use the **Beijing 1954 geographic coordinate system** (GCS_Beijing_1954, based on the Krasovsky 1940 ellipsoid, latitude/longitude), and the `.prj` projection file ships with the pack. To overlay with WGS84 / CGCS2000 basemaps, transform coordinates in QGIS with "Reproject Layer" or `ogr2ogr`. Each layer is a separate Shapefile dataset with `.shp / .shx / .dbf / .prj / .cpg` plus spatial indexes `.sbn / .sbx`.

## How to Use

1. **QGIS / ArcGIS**: "Add Vector Layer" and select the `.shp`; label rivers by `NAME` / `LEVEL_RIVE` and symbolize by `GBCODE`.
2. **Python spatial analysis**: read with `geopandas.read_file()` for river-length statistics, watershed buffers or overlay with water polygons.
3. **WebGIS basemap**: convert to MBTiles with `tippecanoe` and load into MapLibre / Leaflet as a nationwide hydrographic overview basemap.

## Notes on Use

- The data derives from the **national fundamental geographic information database** at 1:4,000,000 scale and is suitable for study, research and teaching cartography; public use must comply with the Regulations on the Administration of Maps and the confidentiality rules for surveying and mapping results.
- Do **not** delete, alter or distort any administrative boundary or national border; formal map publication must use standard maps approved by the Ministry of Natural Resources with the map review number marked.
- The data is for study, research and teaching reference only; for commercial use, apply to the competent authority for authorization.

## Use Cases

Nationwide hydrographic thematic maps, river-level and name labelling, hydrological and water-resource analysis, GIS and hydrology teaching demonstrations, and overlay with other 1:4,000,000 fundamental geographic layers (roads, settlements, etc.) for a composite basemap.
