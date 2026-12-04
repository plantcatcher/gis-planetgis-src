---
slug: cn-highways
title: National Major Highways Vector Data (1:4,000,000 Fundamental Geographic Database SHP, Beijing 1954)
summary: The major-highways layer from the national 1:4,000,000 fundamental geographic information database, containing 151 major highway line features in the Beijing 1954 coordinate system (Krasovsky 1940 ellipsoid), Shapefile format, with fields for the national standard road code GBCODE and the 1:4,000,000 feature code. Suitable for nationwide highway-network overviews, transport thematic mapping and GIS teaching.
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: highways, transport, SHP, vector data, Beijing 1954, fundamental geographic database, national roads, road network, geographic data
access: gated
trigger: 主要公路
keywordAliases: 全国公路矢量, 中国主要公路shp, 国家公路数据
code: NSH-SHP-005
download: https://downloads.planetgis.cn/GIS/cn-highways.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 0.23 MB
---

> This pack is extracted from the **national 1:4,000,000 fundamental geographic information database** (national fundamental geographic vector data), specifically its **major highways** layer. The coordinate system is **Beijing 1954 (GCS_Beijing_1954, Krasovsky 1940 ellipsoid)**, delivered as Shapefiles (.shp) with **1 layer and 151 line features**. The `.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx` files are all included, so it can be loaded directly into QGIS / ArcGIS and is suitable for nationwide highway-network overviews and transport thematic mapping.

![road_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-road_1.jpg)

## Data Content

The pack contains **1 layer**:

- **Major roads**: **151** line features. Attribute fields include `FNODE_` / `TNODE_` (start and end node numbers), `LPOLY_` / `RPOLY_` (left and right polygons), `LENGTH` (length), `ROA_4M_` / `ROA_4M_ID` (1:4,000,000 road feature code and ID) and `GBCODE` (national standard feature classification code). `GBCODE` can be used to color and filter by class, such as national roads versus provincial roads.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-road_d.jpg" alt="road_d" style="zoom:50%;" />



## Coordinate System and Format

The layer uses the **Beijing 1954 geographic coordinate system** (GCS_Beijing_1954, based on the Krasovsky 1940 ellipsoid, latitude/longitude), and the `.prj` projection file ships with the package. To overlay it on WGS84 / CGCS2000 basemaps, transform the coordinates with "Reproject Layer" in QGIS or with `ogr2ogr`. Each layer is a separate Shapefile dataset with the full set of `.shp / .shx / .dbf / .prj / .cpg` files, plus the spatial indexes `.sbn / .sbx`.

## How to Use

1. **QGIS / ArcGIS**: "Add Vector Layer" and select the `.shp` to load it; color national and provincial roads by class using the `GBCODE` or `ROA_4M_` field.
2. **Python spatial analysis**: read it with `geopandas.read_file()` and run connectivity, accessibility or buffer analysis on the road network.
3. **WebGIS basemap**: convert it to MBTiles with `tippecanoe`, then load it into MapLibre / Leaflet as a nationwide highway-network overview basemap.

## Notes on Use

- The data comes from the **national fundamental geographic information database** at 1:4,000,000 scale and is intended as a reference for study, research and teaching maps; public use must comply with the Regulations on the Administration of Maps and the confidentiality rules for surveying and mapping results.
- You **must not** delete, alter or distort administrative boundaries or national borders; formal map publication must use a standard map reviewed by the Ministry of Natural Resources and carry its map review number.
- The data is for study, research and teaching reference only; for commercial use, apply to the competent authority for authorization.

## Use Cases

Nationwide highway-network overview maps; transport accessibility analysis; regional transport thematic mapping; GIS and transport-geography teaching demonstrations; and overlaying with other 1:4,000,000 fundamental geographic layers (rivers, settlements and so on) to build a composite basemap.
