---
slug: gadm41-rus-shp
title: GADM 4.1 Russia Administrative Divisions Vector Data SHP (Country Boundary / 83 Federal Subjects / 2,445 / 2,562, WGS84)
summary: GADM 4.1 administrative divisions dataset of Russia, four levels of Shapefiles: national boundary, 83 federal subjects (GADM count), 2,445 level-2 divisions and 2,562 level-3 units, spanning about 170 degrees of longitude east to west, in the WGS84 coordinate system — ready for spatial analysis in QGIS / ArcGIS / Python.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Russia, administrative divisions, federal subjects, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM俄罗斯
keywordAliases: 俄罗斯行政区划, 俄罗斯SHP, 联邦主体shp
code: NSH-GIS-033
download: https://pan.baidu.com/s/1KpjzMre40hp6XTrzw4TQ3Q?pwd=9ar1
downloadType: baidu
panCode: 9ar1
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-rus-shp-cover.jpg
format: SHP (ZIP archive)
size: 39.4 MB
---

> This dataset is the **Russia** portion of GADM (Global Administrative Areas) v4.1 — four levels of Shapefiles, 20 files in total, in a zip archive of only about **39.4 MB (39,408,514 bytes)** — the largest country in the world by land area, yet lighter than the Germany package, because the geometry is strongly simplified throughout. Level 1 holds 83 federal subjects (GADM count), spreading across 170 degrees of longitude from the East European Plain to Chukotka in one go — very handy for Eurasia-scale analysis. All figures in this page were computed feature by feature with Python geopandas — not copied from official documentation.



## Data Content

The package is divided into 4 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of Russia. Fields `GID_0` (RUS), `COUNTRY`.
- **Level 1 (federal subjects)**: **83 features**; composition by `ENGTYPE_1` (computed): Region (oblasts) 46, Republic 21, Territory (krais) 9, Autonomous Province 4, City (federal cities: Moscow, Saint Petersburg) 2, Autonomous Region 1 (the Jewish Autonomous Oblast). Fields include `NAME_1`, `VARNAME_1`, `ISO_1`, `HASC_1`, `CC_1` — 12 fields in total.
- **Level 2**: **2,445 features** — the district / city level (rayon / city district, etc.).
- **Level 3**: **2,562 features** — finer municipal-level units.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2 → GID_3` codes (e.g. `RUS.1.2.1_1`); fields include `NAME_x / VARNAME_x / TYPE_x / ENGTYPE_x / HASC_x` at each level.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, no garbled characters.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude -180° to 180° (**Chukotka at the eastern end straddles the 180° meridian**), latitude 41.19°N to 81.86°N; the national outline area is about **16.926 million km²** (computed in the EPSG:6933 equal-area projection), the largest in the world.

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; for thematic maps of Russia, L1 (83 federal subjects) is the usual choice. For high-latitude areas, render in an equal-area or conformal conic projection — under Mercator, Siberia is grossly inflated.
2. **Python spatial analysis**: `geopandas.read_file("gadm41_RUS_1.shp")`; use `sjoin` to attach oil-and-gas field / railway point data, and `dissolve(by="ENGTYPE_1")` to group statistics by federal-subject type.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` / `tippecanoe` and plug into MapLibre / Leaflet; for data straddling the 180° meridian, handle coordinate shifting in custom rendering.

## Known Data Issues (found in testing — important)

- **The federal-subject count is 83 (GADM count)**, inconsistent with Russia's current official claim of "89 federal subjects": GADM 4.1 does not count Crimea, Sevastopol and other areas that Russia unilaterally announced as incorporated since 2014 as part of Russia (in its dataset these units are still grouped under their original Ukrainian administrative divisions). This package is an **unmodified copy of the original data**; that drawing neither represents nor changes the position of the Chinese government — for formal cartography involving boundaries, use the official data published by the standard map service of the Ministry of Natural Resources.
- **The Chukotka Autonomous Okrug and other eastern features straddle the 180° meridian**, and the package-wide longitude range is -180° to 180°; a naive bbox check would make the data look like it spans the entire world — QGIS / ArcGIS / geopandas read it correctly, but custom rendering needs antimeridian shifting.
- The package geometry is heavily simplified (the zip is only 39.4 MB), with visible trade-offs along the fragmented coastlines of the Far East; for fine coastline research, look for a higher-precision data source.

### Statement on Boundaries

This zip archive is an **unmodified copy** of the GADM 4.1 Russia dataset, in which the boundaries with neighboring countries including China are drawn according to GADM's own sources. **That drawing neither represents nor changes the position of the Chinese government** and must not be used as a basis for territorial attribution. When mapping, publishing, teaching or in any outward-facing scenario, users must use the official data published by the standard map service of the Ministry of Natural Resources for anything involving Chinese territory (including land boundaries and island attribution); any China-related map made with this data must be submitted for review and obtain a map review number under the Regulations on the Administration of Maps.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.

## Use Cases

Teaching the regional geography of Russia; statistical mapping of oil and gas / forests / permafrost at federal-subject scale; clipping administrative units for analysis of the Trans-Siberian Railway and Arctic shipping routes; aligning administrative units across Russia, Kazakhstan, Mongolia and others in Eurasian research; cross-referencing Russian place names with Chinese translations.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Russia Administrative Divisions Interactive Map](/maps/rus-regions)
