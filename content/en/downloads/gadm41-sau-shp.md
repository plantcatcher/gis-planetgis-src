---
slug: gadm41-sau-shp
title: GADM 4.1 Saudi Arabia Administrative Divisions Vector Data SHP (Country Boundary / Regions / Governorates / Sub-governorates, WGS84)
summary: GADM 4.1 administrative divisions dataset of Saudi Arabia, with Shapefiles for the national boundary, 13 Regions and 147 Governorates, in the WGS84 geographic coordinate system — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Saudi Arabia, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_SAU_shp.zip
downloadType: direct
trigger: GADM沙特阿拉伯
keywordAliases: 沙特阿拉伯行政区划,沙特阿拉伯行政区shp,沙特阿拉伯SHP
code: NSH-GIS-051
format: SHP (ZIP archive)
size: 6.7 MB (6,651,811 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-13-gadm41-sau-shp-cover.jpg
---

> This dataset is the **Saudi Arabia** portion of GADM (Global Administrative Areas) v4.1, providing administrative division boundaries in Shapefile format; the zip archive is about **6.7 MB（6,651,811 bytes）**. GADM is a global administrative areas project widely cited in international academia, covering high-precision administrative boundaries of 400+ countries and territories.

## Data Content

The package is divided into Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of Saudi Arabia. Fields are `GID_0` (country code SAU) and `COUNTRY` (country name).
- **Level 1 (Regions)**: **13 features**. Fields include `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (ISO 3166-2 code), `HASC_1`, etc.
- **Level 2 (Governorates)**: **147 features**.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes and can be aggregated or drilled down at will, directly supporting grouped coloring, spatial joins and regional statistics.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; the `.prj` file ships in the package — no need to define the projection yourself.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, and opens without garbled characters in QGIS / ArcGIS / Python.
- Geometry type: all levels are POLYGON (MultiPolygon).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; use `TYPE_1` to distinguish level-1 types and `TYPE_2` to color level-2 units in graduated shades; join population / economic tables via `NAME_2` or `ISO_1` and you have a thematic map.
2. **Python spatial analysis**: read it with `geopandas.read_file("gadm41_SAU_1.shp")`; use `geopandas.sjoin` to attach station / grid data to the administrative units, or `dissolve(by="NAME_1")` to aggregate up to level 1.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` and plug into MapLibre / Leaflet for clickable administrative division queries.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent any position**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Saudi Arabia regional geography teaching; thematic mapping of population / economy / ecology by administrative level; spatial interpolation and regional statistics; clipping remote sensing imagery by administrative units; aligning with a unified administrative framework in cross-country research, etc.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Saudi Arabia Administrative Divisions Interactive Map](/maps/sau-regions)