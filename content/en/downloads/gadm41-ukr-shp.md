---
slug: gadm41-ukr-shp
title: GADM 4.1 Ukraine Administrative Divisions Vector Data SHP (Country Boundary / 28 Oblasts / 629 Districts and Cities, with Cyrillic Names, WGS84)
summary: GADM 4.1 administrative divisions dataset of Ukraine, with two levels of Shapefiles: national boundary, 28 oblast-level units and 629 district / city-level units; the NL_NAME fields carry original Cyrillic names, in the WGS84 coordinate system with UTF-8 encoding — usable for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Ukraine, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM乌克兰
keywordAliases: 乌克兰行政区划, 乌克兰SHP, 乌克兰行政区shp
code: NSH-GIS-025
download: https://downloads.planetgis.cn/GIS/gadm41_UKR_shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-ukr-shp-cover.jpg
format: SHP (ZIP archive)
size: 3.1 MB
---

> This dataset is the **Ukraine** portion of GADM (Global Administrative Areas) v4.1 — **3 administrative levels**, 15 files, in a zip archive of about **3.1 MB (3,230,416 bytes)**: lightweight and fast to load. The level-1 units carry original Cyrillic names (`NL_NAME_1`, e.g. `Черкаська`), good for place-name transliteration cross-referencing; note in particular that **its district structure reflects the old system before the 2020 administrative reform** (see "Known Data Issues"). All figures in this page were computed feature by feature with Python (including ring and vertex counts) — not copied from official documentation.



## Data Content

The package is divided into 3 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, made of 65 rings and 123,275 vertices. Fields `GID_0` (UKR), `COUNTRY` (Ukraine).
- **Level 1 (oblast level)**: **28 features**. Composition by `TYPE_1` (computed): `Oblast'` 24, `Autonomous Republic` 2, `Independent City` 1, plus **1 anomalous record with `TYPE_1 = ?`**. 11 fields, including `NAME_1`, `VARNAME_1` (Latin transliteration variants), `NL_NAME_1` (original Cyrillic names, populated for 27/28), `HASC_1` (in `UA.CK` form).
- **Level 2 (districts / cities)**: **629 features**. Composition by `TYPE_2` (computed): `Raion` (districts) 497, `Misto` (cities) 71, `Mis'ka Rada` (city-council jurisdictions) 60, plus **1 record with `TYPE_2 = ?`**. 13 fields, including the parent-lookup fields `GID_1 / NAME_1` and `HASC_2` (in `UA.CK.CM` form).

The two levels are nested through the `GID_0 → GID_1 → GID_2` codes (e.g. `UKR.1.1_1`) and can be aggregated or drilled down.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; Cyrillic letters are stored correctly. A `VARNAME_1` Latin-transliteration field (e.g. `Cherkas'ka Oblast'`) is also available for contexts unfamiliar with Cyrillic.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude 22.14°E to 40.22°E, latitude 44.39°N to 52.38°N.

## How to Use

1. **QGIS / ArcGIS**: load directly with "Add Vector Layer" after unzipping; color oblasts with `NAME_1`, and use `TYPE_2` to distinguish districts (Raion) from cities (Misto / Mis'ka Rada).
2. **Python spatial analysis**: read with `geopandas.read_file("gadm41_UKR_2.shp")`; `dissolve(by="NAME_1")` aggregates up to oblast level, or use `sjoin` to attach population / agricultural statistics for thematic mapping.
3. **WebGIS**: at 629 polygons the payload is small — convert to GeoJSON with `ogr2ogr` and the frontend can render everything with click queries.

## Known Data Issues (found in testing)

- **The district structure predates the 2020 reform**: the 497 `Raion` at L2 reflect the old divisions (about 490 districts nationwide before the reform, merged into 136 in July 2020). For statistics on the **current** basis, you must re-aggregate into the new raions yourself — this layer cannot be used directly.
- **11 anomalous records exist**: 1 L1 and 1 L2 record have `?` in all fields; 10 more L2 records have placeholder `NAME_2` values like `n.a. ( 181)` — remove them before name matching or regional statistics.
- `NL_NAME_2` coverage is extremely low: only 25 of 629 records carry original Cyrillic names — level-2 units exist essentially in Latin transliteration only.
- ✋ **Political sensitivity note**: this data includes entries such as Crimea (listed as an autonomous republic) and `Sevastopol'` (listed as an independent city); their **attribution and boundary drawing follow the GADM source data entirely and do not represent any position**. For formal cartography involving these areas or any national boundary, defer to official Chinese publications and the standard map service of the Ministry of Natural Resources.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Teaching the regional geography of Eastern Europe; statistical mapping of population, agriculture and land cover at oblast scale; Cyrillic–Latin place-name transliteration cross-referencing; clipping remote sensing imagery by administrative units; aligning administrative units in Eastern European cross-country research.


## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Ukraine Administrative Divisions Interactive Map](/maps/ukr-regions)
