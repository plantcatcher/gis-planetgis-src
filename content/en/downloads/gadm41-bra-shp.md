---
slug: gadm41-bra-shp
title: GADM 4.1 Brazil Administrative Divisions Vector Data SHP (Country Boundary / 27 States / 5,572 Municipalities, WGS84)
summary: GADM 4.1 administrative divisions dataset of Brazil, with three levels of Shapefiles: national boundary, 27 state-level units (26 states + the Federal District) and 5,572 municipalities, in the WGS84 coordinate system with ISO/HASC administrative codes — ready for spatial analysis in QGIS / ArcGIS / Python.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Brazil, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM巴西
keywordAliases: 巴西行政区划, 巴西SHP, 巴西shp
code: NSH-GIS-029
download: https://pan.baidu.com/s/1DTtPqQx1NGRDMxd-K3fSNA?pwd=tc3s
downloadType: baidu
panCode: tc3s
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-bra-shp-cover.jpg
format: SHP (ZIP archive)
size: 212.6 MB
---

> This dataset is the **Brazil** portion of GADM (Global Administrative Areas) v4.1 — three levels of Shapefiles, 15 files in total, in a zip archive of about **212.6 MB (212,631,948 bytes)**. Brazil has a flat two-tier "state—municipality" structure with no intermediate prefecture level: for country-scale analysis, the 27 level-1 units alone can aggregate most thematic data. All figures in this page were computed feature by feature with Python geopandas — not copied from official documentation.



## Data Content

The package is divided into 3 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of Brazil. Fields `GID_0` (BRA), `COUNTRY`.
- **Level 1 (state level)**: **27 features** — 26 states plus 1 Federal District (where the capital Brasília sits). Fields include `NAME_1`, `VARNAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (e.g. BR-SP for São Paulo), `HASC_1`, `CC_1` — 12 fields in total.
- **Level 2 (municipalities)**: **5,572 features** — the município, Brazil's most basic level of self-government. Fields include `NAME_2`, `TYPE_2 / ENGTYPE_2`, `CC_2`, `HASC_2` — 14 fields in total.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes (e.g. `BRA.1.1_1`) and can be aggregated or drilled down at will.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, no garbled characters.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude -73.99° to -28.85°, latitude -33.75° to 5.26°N; the national outline area is about **8.509 million km²** (computed in the EPSG:6933 equal-area projection), the fifth largest in the world.

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; for thematic maps of Brazil, L1 (27 units) is usually enough, while L2 serves municipality-scale fine analysis (5,572 features — build a spatial index first).
2. **Python spatial analysis**: `geopandas.read_file("gadm41_BRA_2.shp")`; use `sjoin` to attach population / environmental monitoring data, and `dissolve(by="NAME_1")` to aggregate up to states.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` / `tippecanoe` and plug into MapLibre / Leaflet; simplify the L2 geometry first (`mapshaper -simplify`) before putting it online.

## Known Data Issues (found in testing)

- **The L2 municipality count is 5,572**, slightly different from Brazil's current official count of 5,570 municipalities, because GADM 4.1 is benchmarked to a different reference year; for strict year-by-year statistics, cross-check against the municipality list of the relevant year yourself.
- Some municipality polygons have very dense vertices (riverside boundaries in the Amazon rainforest); the L2 file alone accounts for over 90% of the package size — always simplify before web use.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.

## Use Cases

Teaching the regional geography of Brazil; statistical mapping of population and agriculture at state / municipality scale; clipping administrative units for monitoring forest change in the Amazon basin; cross-referencing Portuguese place names with Chinese translations; aligning administrative units in BRICS research.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Brazil Administrative Divisions Interactive Map](/maps/bra-regions)
