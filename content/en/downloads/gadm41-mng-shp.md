---
slug: gadm41-mng-shp
title: GADM 4.1 Mongolia Administrative Divisions Vector Data SHP (Country Boundary / 22 Provinces and Cities / 327 Soums, with Cyrillic Names, WGS84)
summary: GADM 4.1 administrative divisions dataset of Mongolia, with Shapefiles for the national boundary, 22 province- and city-level units, and 327 soums; the level-2 units carry original Mongolian Cyrillic names, in the WGS84 coordinate system with UTF-8 encoding, in a zip of only 0.49 MB — usable for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Mongolia, Mongolia, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM蒙古
keywordAliases: 蒙古行政区划, 蒙古SHP, 蒙古国行政区shp
code: NSH-GIS-028
download: https://downloads.planetgis.cn/GIS/gadm41_MNG_shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-mng-shp-cover.jpg
format: SHP (ZIP archive)
size: 0.49 MB
---

> This dataset is the **Mongolia** portion of GADM (Global Administrative Areas) v4.1 — **3 administrative levels**, 15 files, in a zip archive of only about **0.49 MB (516,176 bytes)**: the lightest of this batch of country packages — the national boundary has only 2 rings and 6,360 vertices, so loading and rendering are nearly effortless. The highlight is that the level-2 soum layer carries **original Mongolian Cyrillic names** (`NL_NAME_2`, e.g. `Батцэнгэл`), populated for 325 of 327 records — good for place-name transliteration cross-referencing. All figures in this page were computed feature by feature with Python (including ring and vertex counts) — not copied from official documentation.



## Data Content

The package is divided into 3 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, made of only 2 rings and 6,360 vertices (the national outline is highly generalized — good as a small-scale base map; pair it with a higher-precision boundary for large-scale mapping). Fields `GID_0` (MNG), `COUNTRY` (Mongolia).
- **Level 1 (provinces / cities)**: **22 features**. Composition by `TYPE_1` (computed): `Aimag` (provinces) 18, `Hot` (cities, English type `Municipality`) 4 — namely Darhan-Uul, Govisümber, Orhon and the capital Ulaanbaatar. 11 fields, including `NAME_1`, `VARNAME_1`, `TYPE_1 / ENGTYPE_1`, `HASC_1` (in `MN.AR` form).
- **Level 2 (soums)**: **327 features**, all of type `Soum` (English `Sum`). 13 fields, including `NAME_2`, `VARNAME_2`, `NL_NAME_2` (original Cyrillic names, **populated for 325/327**), `HASC_2` (in `MN.AR.BA` form). The provinces with the most soums are Töv (26), Hövsgöl (24) and Dzavhan (23).

The three levels are nested through the `GID_0 → GID_1 → GID_2` codes (e.g. `MNG.1_1` → `MNG.1.1_1`) and can be aggregated or drilled down at will.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; Cyrillic letters (`Батцэнгэл`) and Latin diacritics (`Ömnögovi`) are all stored correctly.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude 87.75°E to 119.92°E, latitude 41.57°N to 52.15°N (west to the Altai Mountains, east to the steppe border in the east).

## How to Use

1. **QGIS / ArcGIS**: load directly with "Add Vector Layer" after unzipping; color provinces by `NAME_1`; the soum layer (327 polygons) can be rendered in full, labeled with `NL_NAME_2` for Cyrillic names.
2. **Python spatial analysis**: read soums with `geopandas.read_file("gadm41_MNG_2.shp")`; `dissolve(by="NAME_1")` aggregates up to provinces, or use `sjoin` to attach livestock inventory, NDVI, desertification monitoring and other raster statistics.
3. **WebGIS**: the data volume is tiny — convert to GeoJSON with `ogr2ogr` and load it straight into the frontend with click query support.

## Known Data Issues (found in testing)

- **The level-1 type breakdown differs slightly from the official one**: GADM lists Darhan-Uul, Govisümber, Orhon and Ulaanbaatar as `Hot` (city / Municipality) and the other 18 as `Aimag` (province), while Mongolia's official administrative ordering is usually stated as "21 provinces + the capital Ulaanbaatar", 22 level-1 units in total — different from GADM's 18 + 4 split. Harmonize the definitions before cross-source statistics.
- **The soum count differs from the official figure**: this dataset has 327 at L2; Mongolia's officially published soum count is about 330 (varying slightly by year with mergers).
- **Level-1 unit names use old-style Latin transliteration**: e.g. `Dzavhan` (now usually Zavkhan), `Övörhangay` (now usually Uvurkhangai), `Arhangay` — inconsistent with current common spellings; consult `VARNAME_1` alongside when matching names.
- `NL_NAME_1` is **entirely empty** (none of the 22 records has a Cyrillic name); original Cyrillic names exist only in the level-2 soum layer (325/327).

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Teaching the regional geography of the Mongolian Plateau and the China–Mongolia border region; statistical mapping of population / livestock / desertification at soum scale; Cyrillic–Latin place-name cross-referencing; clipping remote sensing imagery by administrative units; aligning administrative units in Northeast Asia cross-country research.


## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Mongolia Administrative Divisions Interactive Map](/maps/mng-regions)
