---
slug: cn-rail-2024-shp
title: 2024 National Railway (Conventional / High-Speed / Metro) Vector Dataset SHP (WGS84, 8 Categories)
summary: A 2024 national railway network vector dataset covering conventional railways, high-speed railways, metro and urban rail, split into 8 category layers. GCS_WGS_1984 (EPSG:4326) geographic coordinate system, Shapefile format, ready for spatial analysis and transport-geography mapping in QGIS / ArcGIS / Python.
date: 2026-09-19
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: railway, high-speed rail, metro, SHP, vector data, WGS84, OpenStreetMap, QGIS, transport geography, geographic data
access: gated
trigger: 全国铁路2024
keywordAliases: 全国铁路矢量, 高铁矢量数据, 地铁矢量数据
code: NSH-TL-001
download: https://pan.baidu.com/s/1Tgl2V9W3TMeS1E9CkYKx3g?pwd=9i7k 
downloadType: baidu
panCode: 9i7k
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 83.5 MB
---

> This dataset is a **national railway network vector dataset** compiled in 2024, covering conventional railways, high-speed railways, metro and various urban rail lines. It uses the **GCS_WGS_1984 (EPSG:4326, WGS84 geographic coordinates, longitude/latitude)** coordinate system and is supplied as Shapefiles (.shp); the archive is about **83.5 MB**. The data was compiled from open-source map sources (OpenStreetMap-type basemaps), with the attribute fields `GM_LAYER` (layer category) and `GM_TYPE` (feature type). It carries **no official map approval number** and is a third-party compilation; observe the compliance and coordinate-system caveats described under Notes on Use.

![road_all](https://blogphoto.planetgis.cn/PicGo/2026-09-19-road_all.jpg)

## Data Content

The dataset consists of **1 merged master layer plus 8 category sub-layers**. The merged master layer holds **369,597** railway / rail features:

- **rail_railway (conventional rail)**: 338,808 features, national conventional trunk and branch lines.
- **subway_metro (metro / urban rail)**: 24,910 features, urban rail transit lines.
- **tram**: urban tram networks.
- **light_rai_light rail**: light rail lines.
- **monorail**: monorail lines (e.g. in Chongqing and elsewhere).
- **narrow_gauge**: narrow-gauge railways (such as metre-gauge lines).
- **funicular**: funicular / mountain railways.
- **miniature_railway**: miniature / tourist train networks.

Each category layer has full geometry and an attribute table with the fields `GM_LAYER` and `GM_TYPE`, so features can be filtered and counted by type directly in the QGIS attribute table or in Python.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-list_0.jpg" alt="list_0" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-list.jpg" alt="list" style="zoom:50%;" />

## Coordinate System and Format

All layers use the **GCS_WGS_1984 / EPSG:4326** geographic coordinate system (longitude/latitude). The `.prj` projection file ships with the package, so no projection needs to be defined manually. Each layer is an independent Shapefile dataset with a complete set of `.shp / .shx / .dbf / .prj / .cpg` files; the master layer also includes `.sbn / .sbx` spatial indexes. Text encoding is declared in `.cpg` (UTF-8).

## How to Use

1. **QGIS / ArcGIS**: choose "Add Vector Layer" and select the .shp file, then style by `GM_TYPE` with graduated colors to distinguish conventional rail, high-speed rail and metro.
2. **Python spatial analysis**: read with `geopandas.read_file()` and plot with `matplotlib` / `keplergl`, or run line-density, connectivity and buffer analyses.
3. **WebGIS basemap**: convert to MBTiles / Vector PG with `tippecanoe`, or import into MapLibre / Leaflet as a railway network basemap.

## Notes on Use

- The data is compiled from open-source map sources and has **no official map approval number**. Public use must comply with the *Map Management Regulations* and the confidentiality rules for surveying and mapping results, and **must not** delete, alter, displace or distort any administrative boundary, national boundary or the ten-dash line of the South China Sea.
- The coordinate system is **WGS84**, which differs from the **CGCS2000** commonly used for official Chinese maps by a few centimeters. Before use in formal publication or surveying results, reproject the data and check the latest official data.
- The data is for study, research and teaching cartography only. For commercial use, apply to the competent authority or the data provider for authorization.

## Use Cases

Transport geography teaching, railway network density and accessibility analysis, research on rail connectivity within urban agglomerations, WebGIS railway basemaps, overlaying railway lines on remote-sensing imagery, and urban-rural planning and hub siting.
