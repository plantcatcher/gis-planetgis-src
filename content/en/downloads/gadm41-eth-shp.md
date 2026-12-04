---
slug: gadm41-eth-shp
title: GADM 4.1 Ethiopia Administrative Divisions Vector Data SHP (Country Boundary / Regional States / Chartered Cities / Zones, WGS84)
summary: GADM 4.1 administrative divisions dataset of Ethiopia, with Shapefiles for the national boundary, 11 Regional States / Chartered Cities and 79 Zones, in the WGS84 geographic coordinate system — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-11
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Ethiopia, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_ETH_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 1.3 MB (1,338,970 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-13-gadm41-eth-shp-cover.jpg
---

> This dataset is the **Ethiopia** portion of GADM (Global Administrative Areas) v4.1, providing administrative division boundaries in Shapefile format; the zip archive is about **1.3 MB（1,338,970 bytes）**. GADM is a global administrative areas project widely cited in international academia, covering high-precision administrative boundaries of 400+ countries and territories. A landlocked nation on the East African highlands — the only African country never subjected to long-term colonization — whose 11 regional states and 2 chartered cities are drawn along ethno-linguistic lines; the birthplace of coffee and home of the Lalibela rock-hewn churches.

## Data Content

The package is divided into Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: the national boundary of Ethiopia. Fields are `GID_0` and `COUNTRY` (country name).
- **Level 1 (Regional States / Chartered Cities)**: **11 features**. Fields include `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (ISO 3166-2 code), `HASC_1`, etc.
- **Level 2 (Zones)**: **79 features**. Fields include `NAME_2`, `TYPE_2 / ENGTYPE_2`, `HASC_2`, and `NAME_1` of the parent level-1 unit.
- **Level 3 (finer level)**: **690 features** (unique to this package — for most countries GADM stops at L2).
The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes and can be aggregated or drilled down at will, directly supporting grouped coloring, spatial joins and regional statistics.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; the `.prj` file ships in the package — no need to define the projection yourself.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in the language of the source data, and opens without garbled characters in QGIS / ArcGIS / Python.
- Geometry type: all levels are POLYGON (MultiPolygon).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; use `TYPE_1` to distinguish level-1 types and `TYPE_2` to color level-2 units in graduated shades; join population / economic tables via `NAME_2` or `ISO_1` and you have a thematic map.
2. **Python spatial analysis**: read it with `geopandas.read_file("gadm41_ETH_1.shp")`; use `geopandas.sjoin` to attach station / grid data to the administrative units, or `dissolve(by="NAME_1")` to aggregate up to level 1.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` and plug into MapLibre / Leaflet for clickable administrative division queries.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent any position**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Ethiopia regional geography teaching; thematic mapping of population / economy / ecology by administrative level; spatial interpolation and regional statistics; clipping remote sensing imagery by administrative units; aligning with a unified administrative framework in cross-country research, etc.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Ethiopia Administrative Divisions Interactive Map](/maps/eth-regions)