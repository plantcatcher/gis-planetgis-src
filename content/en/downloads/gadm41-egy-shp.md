---
slug: gadm41-egy-shp
title: GADM 4.1 Egypt Administrative Divisions Vector Data SHP (Country Boundary / 27 Governorates / 343 Districts, with Arabic Names, WGS84)
summary: GADM 4.1 administrative divisions dataset of Egypt, with two levels of Shapefiles: national boundary, 27 governorates (Muhafazah) and 343 districts (Markaz / Kism); the NL_NAME_1 field carries original Arabic names, in the WGS84 coordinate system with UTF-8 encoding — usable for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Egypt, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM埃及
keywordAliases: 埃及行政区划, 埃及SHP, 埃及行政区shp
code: NSH-GIS-026
download: https://downloads.planetgis.cn/GIS/gadm41_EGY_shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-egy-shp-cover.jpg
format: SHP (ZIP archive)
size: 1.8 MB
---

> This dataset is the **Egypt** portion of GADM (Global Administrative Areas) v4.1 — **2 administrative levels** (3 levels including the country boundary), 15 files, in a zip archive of only about **1.8 MB (1,925,035 bytes)**: the lightest administrative base map in this batch for Nile basin and North Africa research. The governorate names carry original Arabic names (`NL_NAME_1`, e.g. `الدقهلية`), ready to use as a place-name cross-reference. All figures in this page were computed feature by feature with Python (including ring and vertex counts) — not copied from official documentation.



## Data Content

The package is divided into 3 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, made of 58 rings and 117,090 vertices. Fields `GID_0` (EGY), `COUNTRY` (Egypt).
- **Level 1 (governorates / Muhafazah)**: **27 features**, all with `TYPE_1 = Muhafazah` and `ENGTYPE_1 = Governorate`, consistent with Egypt's current count of 27 governorate-level units (including `Al Wadi al Jadid` — the New Valley governorate, which alone covers about two-thirds of the country — and the two Sinai governorates `Janub Sina'` / `Shamal Sina'`). 11 fields, including `NAME_1`, `VARNAME_1` (multiple Latin spelling variants), `NL_NAME_1` (original Arabic name, **populated for 20/27**), `HASC_1` (in `EG.DQ` form) and `ISO_1` (in `EG-DK` form).
- **Level 2 (districts)**: **343 features**. Composition by `TYPE_2` (computed): `Markaz` (rural district) 159, `Kism` (urban subdivision) 158, `unorganized` 14, `City` 9, `Police-administered area` 3.

The two levels are nested through the `GID_0 → GID_1 → GID_2` codes (e.g. `EGY.1.1_1`) and can be aggregated or drilled down.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; Arabic characters are stored correctly and open without garbled characters in QGIS / ArcGIS / Python (choose a font with Arabic support when rendering).
- Geometry type: POLYGON (MultiPolygon). Extent: longitude 24.70°E to 36.25°E, latitude 21.73°N to 31.67°N (including the Red Sea islands in the southeast and the desert along the Libyan border in the west).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; color governorates by `NAME_1`, and use `TYPE_2` to tell rural from urban at district level (`Markaz` is rural, `Kism` is urban).
2. **Python spatial analysis**: read with `geopandas.read_file("gadm41_EGY_2.shp")`; `dissolve(by="NAME_1")` aggregates up to governorates, or use `sjoin` to attach population / farmland / water-rights allocation data for thematic maps of the Nile Delta.
3. **WebGIS**: at just 343 polygons the payload is tiny — convert to GeoJSON with `ogr2ogr` and the frontend can render everything with click queries.

## Known Data Issues (found in testing)

- **`ENGTYPE_2` is `Subdivision` for every feature**, lumping rural districts (Markaz) and urban subdivisions (Kism) into a single English type; to distinguish urban from rural you **must use `TYPE_2`** — do not rely on `ENGTYPE_2`.
- L2 contains **14 `unorganized` records** and **3 `Police-administered area` records** — non-standard administrative units of the western desert and border zones; remove them before formal division statistics.
- `NL_NAME_1` coverage is about 74% (20/27 have Arabic names), and `NL_NAME_2` is **entirely empty** — level-2 districts exist only in Latin transliteration.
- Governorate names use Latin transliterations of Arabic (e.g. `Al Qahirah` = Cairo, `Al Iskandariyah` = Alexandria), which do not map one-to-one onto familiar Chinese translations; the companion `VARNAME_1` field helps with matching.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Teaching the regional geography of North Africa and the Nile basin; statistical mapping of population and farmland at governorate / district scale; Arabic–Latin place-name cross-referencing; clipping remote sensing imagery by administrative units (e.g. monitoring urban expansion in the Delta); aligning administrative units in Middle East–North Africa research.


## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Egypt Administrative Divisions Interactive Map](/maps/egy-regions)
