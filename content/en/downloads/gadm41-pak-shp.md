---
slug: gadm41-pak-shp
title: GADM 4.1 Pakistan Administrative Divisions Vector Data SHP (Country Boundary / Provinces / Federal Territories / Divisions, WGS84)
summary: GADM 4.1 administrative divisions dataset of Pakistan, with Shapefiles for the national boundary, 8 Provinces / Federal Territories and 32 Zones, in the WGS84 geographic coordinate system — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-11
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Pakistan, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_PAK_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 2.2 MB (2,184,380 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-13-gadm41-pak-shp-cover.jpg
---

> This dataset is the **Pakistan** portion of GADM (Global Administrative Areas) v4.1, providing administrative division boundaries in Shapefile format; the zip archive is about **2.2 MB（2,184,380 bytes）**. GADM is a global administrative areas project widely cited in international academia, covering high-precision administrative boundaries of 400+ countries and territories. The land of the Indus in the northwest of the South Asian subcontinent — 4 provinces plus 1 capital territory and 2 federal territories; the irrigated plain of the Indus feeds the vast majority of its population, and the Karakoram Highway links it with China.

## Data Content

The package is divided into Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: the national boundary of Pakistan. Fields are `GID_0` and `COUNTRY` (country name).
- **Level 1 (Provinces / Federal Territories)**: **8 features**. Fields include `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (ISO 3166-2 code), `HASC_1`, etc.
- **Level 2 (Zones)**: **32 features**. Fields include `NAME_2`, `TYPE_2 / ENGTYPE_2`, `HASC_2`, and `NAME_1` of the parent level-1 unit.
- **Level 3 (finer level)**: **141 features** (unique to this package — for most countries GADM stops at L2).
The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes and can be aggregated or drilled down at will, directly supporting grouped coloring, spatial joins and regional statistics.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; the `.prj` file ships in the package — no need to define the projection yourself.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in the language of the source data, and opens without garbled characters in QGIS / ArcGIS / Python.
- Geometry type: all levels are POLYGON (MultiPolygon).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; use `TYPE_1` to distinguish level-1 types and `TYPE_2` to color level-2 units in graduated shades; join population / economic tables via `NAME_2` or `ISO_1` and you have a thematic map.
2. **Python spatial analysis**: read it with `geopandas.read_file("gadm41_PAK_1.shp")`; use `geopandas.sjoin` to attach station / grid data to the administrative units, or `dissolve(by="NAME_1")` to aggregate up to level 1.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` and plug into MapLibre / Leaflet for clickable administrative division queries.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent any position**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

### Note on Disputed Areas

**Note on the Kashmir region**: this dataset includes two level-1 divisions — "Azad Kashmir" and "Gilgit-Baltistan" — that GADM lists under Pakistan according to its own sources. Kashmir is a disputed region between India and Pakistan; counts on this page such as "8 level-1 divisions" are objective descriptions of the dataset only and **do not represent any position, nor constitute a judgment on sovereignty**. For formal cartography involving this region or involving Chinese territory, use the standard map data officially published by China.

## Use Cases

Pakistan regional geography teaching; thematic mapping of population / economy / ecology by administrative level; spatial interpolation and regional statistics; clipping remote sensing imagery by administrative units; aligning with a unified administrative framework in cross-country research, etc.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Pakistan Administrative Divisions Interactive Map](/maps/pak-regions)