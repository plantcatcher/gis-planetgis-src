---
slug: gadm41-usa-shp
title: GADM 4.1 United States Administrative Divisions Vector Data SHP (Country Boundary / 51 States / 3,148 Counties, WGS84)
summary: GADM 4.1 administrative divisions dataset of the United States, three levels of Shapefiles: national boundary, 51 state-level units (50 states + the District of Columbia) and 3,148 county-level divisions including Alaska and Hawaii, in the WGS84 coordinate system — ready for spatial analysis in QGIS / ArcGIS / Python.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, United States, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM美国
keywordAliases: 美国行政区划, 美国SHP, 美国县shp
code: NSH-GIS-034
download: https://pan.baidu.com/s/1RcijhDY38UeFXaj-IBWrLw?pwd=zxfk
downloadType: baidu
panCode: zxfk
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-usa-shp-cover.jpg
format: SHP (ZIP archive)
size: 50.6 MB
---

> This dataset is the **United States** portion of GADM (Global Administrative Areas) v4.1 — three levels of Shapefiles, 15 files in total, in a zip archive of about **50.6 MB (50,609,414 bytes)**. The US has a flat two-tier "state—county" structure: 50 states + the District of Columbia at level 1, and 3,148 county-level units (county / county equivalent) at level 2 — the two most commonly used levels for US socio-economic analysis. Alaska and Hawaii are included, and the data straddles the 180° meridian (the Aleutian Islands) — a technical detail worth noting. All figures in this page were computed feature by feature with Python geopandas — not copied from official documentation.



## Data Content

The package is divided into 3 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of the United States (including Alaska and Hawaii). Fields `GID_0` (USA), `COUNTRY`.
- **Level 1 (state level)**: **51 features** — 50 states plus 1 federal district (the District of Columbia). Fields include `NAME_1`, `VARNAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (e.g. US-CA for California), `HASC_1`, `CC_1` — 12 fields in total.
- **Level 2 (county level)**: **3,148 features** — the county / county equivalent level, broadly aligned with the county-level statistics commonly used in the US (population, elections, climate).

The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes (e.g. `USA.1.1_1`) and can be aggregated or drilled down at will.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, no garbled characters.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude -179.15° to 179.77° (**the Aleutian Islands straddle the 180° meridian**), latitude 18.91°N to 72.69°N; the national outline area is about **9.473 million km²** (computed in the EPSG:6933 equal-area projection, land portion excluding water).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; for US thematic maps choose L1 (51 state-level units) or L2 (3,148 counties) and join public datasets such as census or election data by state / county name.
2. **Python spatial analysis**: `geopandas.read_file("gadm41_USA_2.shp")`; use `sjoin` to attach POI / weather-station data, and `dissolve(by="NAME_1")` to aggregate up to states.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` / `tippecanoe` and plug into MapLibre / Leaflet; render county-level maps in an Albers USA-type projection to avoid distortion of high-latitude Alaska.

## Known Data Issues (found in testing — important)

- **Puerto Rico and other overseas territories are not in this package**: L1 has only the 50 states + the District of Columbia (51 units); Puerto Rico, Guam, American Samoa, etc. are not included — supplement them separately for statistics covering the entire United States.
- **The Aleutian Islands straddle the 180° meridian**, and the package-wide longitude range is -179.15° to 179.77°; a naive bbox check would make the data look like it spans the entire world — QGIS / ArcGIS / geopandas read it correctly, but custom rendering needs antimeridian shifting.
- The county count of 3,148 differs slightly from the US Census Bureau's current figure (about 3,143 county equivalents, adjusted slightly year by year), because GADM 4.1 is benchmarked to a different reference year — keep this in mind for strict table joins.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.

## Use Cases

Teaching the regional geography of the United States; statistical mapping of population and elections at state / county level; clipping environmental and climate data by administrative units; aligning with the Canada / Mexico packages in a North American administrative framework; a classic starter dataset for GIS teaching.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [United States Administrative Divisions Interactive Map](/maps/usa-regions)


