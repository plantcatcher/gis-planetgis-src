---
slug: gadm41-kor-shp
title: GADM 4.1 South Korea Administrative Divisions Vector Data SHP (Country Boundary / 17 Provinces and Cities / 229 Si-Gun-Gu / 3,503 Eup-Myeon-Dong, with Korean-Hanja Names, WGS84)
summary: GADM 4.1 administrative divisions dataset of South Korea, with four levels of Shapefiles: national boundary, 17 level-1 divisions, 229 cities / counties / districts and 3,503 eup / myeon / dong; the NL_NAME_1 field gives official names in paired "Korean | Hanja" form, in the WGS84 coordinate system — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, South Korea, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM韩国
keywordAliases: 韩国行政区划, 韩国SHP, 韩国行政区shp
code: NSH-GIS-023
download: https://downloads.planetgis.cn/GIS/gadm41_KOR_shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-kor-shp-cover.jpg
format: SHP (ZIP archive)
size: 17.7 MB
---

> This dataset is the **South Korea (Republic of Korea)** portion of GADM (Global Administrative Areas) v4.1 — **4 administrative levels**, 20 files, in a zip archive of about **17.7 MB (18,546,868 bytes)**. The biggest highlight: the `NL_NAME_1` field of level-1 divisions gives official names in paired "Korean | Hanja" form (`부산광역시 | 釜山廣域市`), populated for all 17 records — Chinese-speaking users can use it directly as a place-name cross-reference. All figures in this page were computed feature by feature with Python (including ring and vertex counts) — not copied from official documentation.



## Data Content

The package is divided into 4 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the entire national boundary, made of 1,316 rings and 237,119 vertices. Fields `GID_0` (KOR), `COUNTRY` (South Korea).
- **Level 1 (provinces / metropolitan cities)**: **17 features** = 9 province-level units (8 provinces ending in `-do` plus Jeju) + 6 metropolitan cities + Seoul Special City + Sejong Special Autonomous City, matching South Korea's current count of 17 level-1 divisions. 11 fields, including `NAME_1`, `VARNAME_1` (romanized variants), `NL_NAME_1` (paired Korean + Hanja), `TYPE_1 / ENGTYPE_1`, `HASC_1` (in `KR.PU` form), `ISO_1` (in `KR-11` form, populated for all 17).
- **Level 2 (cities / counties / districts)**: **229 features**. Composition by `TYPE_2` (computed): Gun (counties) 82, Si (cities) 76, Gu (districts) 69, plus **2 non-standard records with `TYPE_2` NA**. 13 fields.
- **Level 3 (eup / myeon / dong)**: **3,503 features**. Composition by `TYPE_3` (computed): Dong 2,091, Myeon 1,186, Eup 226. 16 fields, including the parent-lookup fields `GID_1 / NAME_1 / GID_2 / NAME_2`.

The four levels are strictly nested through the `GID_0 → GID_1 → GID_2 → GID_3` codes (e.g. `KOR.1.1.1_2`) and can be aggregated or drilled down at will, directly supporting grouped coloring, spatial joins and regional statistics.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; the `.prj` file ships in the package — no need to define the projection yourself.
- Text encoding: `.cpg` specifies **UTF-8**; Korean and Hanja are stored directly in UTF-8 and open without garbled characters in QGIS / ArcGIS / Python.
- Geometry type: POLYGON (MultiPolygon). National extent: longitude 124.61°E to 131.87°E, latitude 33.11°N to 38.61°N (including Jeju Island and the many outlying islands in the southwestern waters).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; color level-1 divisions by `NAME_1`, render cities / counties / districts by `TYPE_2`, and label with `NL_NAME_1` for Hanja names.
2. **Python spatial analysis**: read with `geopandas.read_file("gadm41_KOR_2.shp")`; use `sjoin` to attach population / economic data to the si / gun / gu, or `dissolve(by="NAME_1")` to aggregate up to the province level.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` / `tippecanoe` and plug into MapLibre / Leaflet; the 3,503 eup / myeon / dong are moderate in size — the frontend can render everything with click queries.

## Known Data Issues (found in testing)

- **Sejong's `TYPE_1` is `Do`**, but its `ENGTYPE_1` is `Metropolitan Autonomous City` — the type fields contradict each other within the same record.
- **Ulsan's `TYPE_1` is written directly as `Metropolitan City`**, while the other 5 metropolitan cities uniformly use `Gwangyeoksi` — same kind, different spellings; watch out when filtering by type.
- L2 contains **2 records with `TYPE_2 = NA`**; remove them before strict statistics against the official count (about 226 basic local authorities: 75 si / 82 gun / 69 gu).
- `NL_NAME_2` and `NL_NAME_3` are **entirely empty** (no values in any of the 229 or 3,503 records) — only the level-1 divisions carry paired Korean-Hanja names.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Teaching the regional geography of the Korean Peninsula; statistical mapping of population and disasters at si / gun / gu scale; Korean–Hanja place-name cross-referencing and translation work; clipping remote sensing imagery by administrative units; aligning administrative units in China–Japan–Korea cross-country research.


## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [South Korea Administrative Divisions Interactive Map](/maps/kor-regions)
