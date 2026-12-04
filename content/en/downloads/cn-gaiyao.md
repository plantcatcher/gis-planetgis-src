---
slug: cn-gaiyao
title: National 1:4,000,000 Basic Geographic Outline Data SHP (Provincial Boundaries / National Border / Rivers / Roads / Railways / Lakes · Beijing 1954 Lambert Projection)
summary: The classic national 1:4,000,000 basic geographic outline dataset in Shapefile format, with 7 layers — provincial administrative areas, provincial capitals, national boundary, major rivers, major roads, major railways and lakes of China — in a Beijing 1954 datum Lambert conformal conic projection with two standard parallels (metres). Suited to nationwide geography teaching, provincial visualization and GIS course exercises.
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: shp
tags: national outline data, basic geographic data, 1:4,000,000, Shapefile, Beijing 1954, Lambert projection, provincial boundaries, national boundary, major rivers, major roads, major railways, lakes of China, QGIS, geographic data
access: gated
trigger: 全国概要数据
keywordAliases: 全国概要shp, 全国基础地理
code: NSH-GIS-013
download: https://downloads.planetgis.cn/GIS/cn-gaiyao.rar
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: RAR
size: 3.40 MB
---

> This is the classic **national 1:4,000,000 basic geographic outline data** (digitized from the national 1:4,000,000 basic geographic base map), supplied as Shapefiles in **7 layers**: provincial administrative areas, provincial capitals, national boundary, major rivers, major roads, major railways, and lakes of China. The coordinate system is a **Lambert conformal conic projection with two standard parallels on the GCS_Beijing_1954 (Beijing 1954) datum (China_Lambert_Conformal_Conic, units: metres)**. It carries **no official map approval number** and is for study, research and teaching reference only.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_2.jpg" alt="china_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_3.jpg" alt="china_3" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_4.jpg" alt="china_4" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_5.jpg" alt="china_5" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_6.jpg" alt="china_6" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_7.jpg" alt="china_7" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_8.jpg" alt="china_8" style="zoom:50%;" />

## Data Content

The package contains **7 layers** covering basic geographic features at the national scale:

- **Provincial administrative areas (Polygon, 34)**: the richest attribute table, with NAME, PINYIN_NAM, AREA, PERIMETER, PROVINCE_/PROVINCE_I, plus 1990s population figures (Pop_1990, urban and rural population, ethnic composition, illiteracy rate), GDP (1994/1997/1998/1999/2000) and socio-economic indicators — over a hundred fields in all. It is a common base table for provincial statistical mapping and spatial analysis.
- **Provincial capitals (Point, 34)**: fields name and id, one for each of the 34 provincial-level administrative centres.
- **National boundary (PolyLine, 1,382)**: fields include GBCODE (border code), LENGTH and BOU1_4M_ID — the national boundary at 1:4,000,000 scale.
- **Major rivers (PolyLine, 3,040)**: field JB; the national backbone river network.
- **Major roads (PolyLine, 1,742)**: field Id; the national trunk road network.
- **Major railways (PolyLine, 504)**: field Id; the national trunk railway network.
- **Lakes of China (Polygon, 263)**: field CODE; the areal distribution of major national lakes.

Each layer comes with .shp / .shx / .dbf / .prj / .sbn / .sbx / .shp.xml files and loads directly into mainstream GIS software.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_1.jpg" alt="china_1" style="zoom:50%;" />

## Coordinate System and Format

All layers use the **Beijing 1954 (GCS_Beijing_1954) datum with a Lambert conformal conic projection with two standard parallels** (central meridian 105°E, standard parallels 30°N and 62°N, units in metres). This is a **projected planar coordinate system (metres), not longitude/latitude**. To overlay it on a WGS84 / CGCS2000 longitude/latitude basemap you must first **reproject** it (e.g. use "Reproject Layer" in QGIS to EPSG:4326 or EPSG:4490) before the layers align.

## How to Use

1. **QGIS / ArcGIS**: choose "Add Vector Layer" and select the .shp file. When overlaying across coordinate systems, use "Reproject Layer / Project" to convert to WGS84 or CGCS2000.
2. **Python spatial analysis**: read with `geopandas.read_file()`, reproject with `.to_crs()`, then plot with matplotlib / keplergl, or join statistical tables by NAME / GBCODE.
3. **WebGIS basemap**: convert to GeoJSON with `ogr2ogr`, generate vector tiles with `tippecanoe`, and import into MapLibre / Leaflet.

## Notes on Use

- This dataset is an **early 1:4,000,000-scale basic geographic product with no official map approval number**. National and provincial boundaries follow the original digitized source and **must not** be treated as an authoritative boundary reference. For public or formal use, check the latest standard maps from the Ministry of Natural Resources (with approval numbers) and their representation of the ten-dash line of the South China Sea.
- **It is strictly forbidden** to delete, alter, displace or distort any administrative boundary, national boundary or the ten-dash line of the South China Sea. The data is for study, research and teaching cartography only; for commercial use, apply to the competent authority for authorization.
- The population, GDP and other statistics in the attribute table are historical 1990s figures, useful only as a time-slice reference and not a reflection of current conditions.

## Use Cases

Nationwide geography teaching basemaps, provincial and regional comparison visualizations, 1990s socio-economic spatial analysis, cartographic practice, GIS course exercise data, and WebGIS administrative / transport / hydrographic basemaps.

## Get More Vector Data

If you need newer administrative boundaries and standard maps with approval numbers or in WGS84 / CGCS2000 coordinates, we recommend the Alibaba Cloud DataV.GeoAtlas online tool:

[Alibaba Cloud DataV.GeoAtlas online tool](https://datav.aliyun.com/portal/school/atlas/area_selector)

The platform offers free downloads of national provincial / municipal / county administrative boundaries in GeoJSON, SVG and other formats. Public use must comply with the *Map Management Regulations* and approval-number requirements.
