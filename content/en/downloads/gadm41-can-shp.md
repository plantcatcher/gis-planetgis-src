---
slug: gadm41-can-shp
title: GADM 4.1 Canada Administrative Divisions Vector Data SHP (Country Boundary / 13 Provinces and Territories / 293 / 5,581, WGS84)
summary: GADM 4.1 administrative divisions dataset of Canada, four levels of Shapefiles: national boundary, 10 provinces + 3 territories, 293 level-2 divisions and 5,581 level-3 units, reaching as far north as 83°N, in the WGS84 coordinate system — ready for spatial analysis in QGIS / ArcGIS / Python.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Canada, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM加拿大
keywordAliases: 加拿大行政区划, 加拿大SHP, 加拿大shp
code: NSH-GIS-030
download: https://pan.baidu.com/s/1bpguIwu8sNe03suanZLGow?pwd=tg2b
downloadType: baidu
panCode: tg2b
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-can-shp-cover.jpg
format: SHP (ZIP archive)
size: 138.5 MB
---

> This dataset is the **Canada** portion of GADM (Global Administrative Areas) v4.1 — four levels of Shapefiles, 18 files in total, in a zip archive of about **138.5 MB (138,486,911 bytes)**. Canada is a "province—county" system: 10 provinces + 3 territories at level 1, then census divisions / counties below. The data reaches as far north as 83.1°N (the Queen Elizabeth Islands), and the fragmented coastline of the Arctic Archipelago is the main source of this dataset's geometric detail. All figures in this page were computed feature by feature with Python geopandas — not copied from official documentation.



## Data Content

The package is divided into 4 independent Shapefiles by administrative level:

- **Level 0 (country boundary)**: 1 feature, the national boundary of Canada. Fields `GID_0` (CAN), `COUNTRY`.
- **Level 1 (province level)**: **13 features** — 10 provinces plus 3 territories (Northwest Territories, Yukon, Nunavut). Fields include `NAME_1`, `VARNAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (e.g. CA-ON for Ontario), `HASC_1`, `CC_1` — 12 fields in total.
- **Level 2**: **293 features** — the county / census division level (county / regional municipality / census division, etc.).
- **Level 3**: **5,581 features** — finer municipality / township units, the main source of the package's bulk.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2 → GID_3` codes (e.g. `CAN.1.2.1_1`); fields include `NAME_x / VARNAME_x / TYPE_x / ENGTYPE_x / HASC_x` at each level.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package (except for L2 — see "Known Data Issues").
- Text encoding: L2 has no `.cpg`; all other levels are **UTF-8**, attribute tables stored in English.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude -141.01° to -52.62°, latitude 41.68°N to 83.11°N; the national outline area is about **9.955 million km²** (computed in the EPSG:6933 equal-area projection), the second largest in the world.

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; for thematic maps of Canada, L1 (13 units) is the usual choice, with L2 / L3 for county- and municipality-scale analysis (L3 has 5,581 features — build a spatial index first).
2. **Python spatial analysis**: `geopandas.read_file("gadm41_CAN_3.shp", encoding="utf-8")` (L2 needs its coordinate system specified manually — see below); `dissolve(by="NAME_1")` aggregates up to provinces.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` / `tippecanoe` and plug into MapLibre / Leaflet; for high-latitude areas, render in an equal-area projection to avoid the exaggerated inflation under Mercator.

## Known Data Issues (found in testing — important)

- **Level 2 is missing `.prj` and `.cpg`**: `gadm41_CAN_2` contains only the three files `.shp / .shx / .dbf`. QGIS will prompt for an undefined coordinate system when loading — just specify EPSG:4326 manually; the `.dbf` is standard ASCII, so reading the table is unaffected.
- The polygons of the northern high-latitude islands (Queen Elizabeth Islands, etc.) are extremely fragmented — a single Nunavut feature in L1 contains thousands of rings. When simplifying geometry, keep a minimum-area floor so small islands don't all vanish.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.

## Use Cases

Teaching the regional geography of Canada; statistical mapping of population and resources at province / county level; clipping administrative units for boreal forest and permafrost research; analysis of polar shipping routes and indigenous settlements; aligning with the US / Mexico packages in a North American administrative framework.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Canada Administrative Divisions Interactive Map](/maps/can-regions)


