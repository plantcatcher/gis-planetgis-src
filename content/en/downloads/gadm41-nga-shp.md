---
slug: gadm41-nga-shp
title: GADM 4.1 Nigeria Administrative Divisions Vector Data SHP (Country Boundary / States / Local Government Areas, WGS84)
summary: GADM 4.1 administrative divisions dataset of Nigeria, with Shapefiles for the national boundary, 37 States and 774 Local Government Areas, in the WGS84 geographic coordinate system — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-11
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Nigeria, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_NGA_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 3.5 MB (3,465,524 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-13-gadm41-nga-shp-cover.jpg
---

> This dataset is the **Nigeria** portion of GADM (Global Administrative Areas) v4.1, providing administrative division boundaries in Shapefile format; the zip archive is about **3.5 MB（3,465,524 bytes）**. GADM is a global administrative areas project widely cited in international academia, covering high-precision administrative boundaries of 400+ countries and territories. Africa's most populous country, with 37 states (including the Federal Capital Territory); the oil of the Niger Delta, the megacity of Lagos, and the Muslim–Christian divide between north and south together make up this African giant.

## Data Content

The package is divided into Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: the national boundary of Nigeria. Fields are `GID_0` and `COUNTRY` (country name).
- **Level 1 (States)**: **37 features**. Fields include `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (ISO 3166-2 code), `HASC_1`, etc.
- **Level 2 (Local Government Areas)**: **774 features**. Fields include `NAME_2`, `TYPE_2 / ENGTYPE_2`, `HASC_2`, and `NAME_1` of the parent level-1 unit.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes and can be aggregated or drilled down at will, directly supporting grouped coloring, spatial joins and regional statistics.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; the `.prj` file ships in the package — no need to define the projection yourself.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in the language of the source data, and opens without garbled characters in QGIS / ArcGIS / Python.
- Geometry type: all levels are POLYGON (MultiPolygon).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; use `TYPE_1` to distinguish level-1 types and `TYPE_2` to color level-2 units in graduated shades; join population / economic tables via `NAME_2` or `ISO_1` and you have a thematic map.
2. **Python spatial analysis**: read it with `geopandas.read_file("gadm41_NGA_1.shp")`; use `geopandas.sjoin` to attach station / grid data to the administrative units, or `dissolve(by="NAME_1")` to aggregate up to level 1.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` and plug into MapLibre / Leaflet for clickable administrative division queries.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent any position**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Nigeria regional geography teaching; thematic mapping of population / economy / ecology by administrative level; spatial interpolation and regional statistics; clipping remote sensing imagery by administrative units; aligning with a unified administrative framework in cross-country research, etc.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Nigeria Administrative Divisions Interactive Map](/maps/nga-regions)