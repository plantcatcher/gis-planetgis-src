---
slug: gadm41-nzl-shp
title: GADM 4.1 New Zealand Administrative Divisions Vector Data SHP (Country Boundary / 19 Regional Councils / 75 Territorial Authorities, WGS84)
summary: GADM 4.1 administrative divisions dataset of New Zealand, three levels of Shapefiles: national boundary, 19 level-1 units (16 regions + 2 island groups + 1 territory) and 75 level-2 divisions, including outlying islands such as the Chatham Islands, in the WGS84 coordinate system — ready for spatial analysis in QGIS / ArcGIS / Python.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, New Zealand, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM新西兰
keywordAliases: 新西兰行政区划, 新西兰SHP, 新西兰shp
code: NSH-GIS-032
download: https://pan.baidu.com/s/1j-CHL6HKS29zGZ9_VF6gzw?pwd=fqfy
downloadType: baidu
panCode: fqfy
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-nzl-shp-cover.jpg
format: SHP (ZIP archive)
size: 43.0 MB
---

> This dataset is the **New Zealand** portion of GADM (Global Administrative Areas) v4.1 — three levels of Shapefiles, 15 files in total, in a zip archive of only about **43.0 MB (43,034,797 bytes)**: the lightest and least feature-dense of the six-country batch (95 features in the whole package). New Zealand is a two-tier "region—district/city" system; the outlying islands beyond the North Island, South Island and Stewart Island (the Chatham Islands, etc.) are included too, and the data straddles the 180° meridian — a technical detail worth noting. All figures in this page were computed feature by feature with Python geopandas — not copied from official documentation.



## Data Content

The package is divided into 3 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of New Zealand (including outlying islands). Fields `GID_0` (NZL), `COUNTRY`.
- **Level 1 (regional level)**: **19 features**; composition by `ENGTYPE_1` (computed): Region 16, Group of islands 2, Territory 1 (the Chatham Islands).
- **Level 2**: **75 features** — the district / city level (district / city / territorial authority, etc.).

The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes (e.g. `NZL.1.1_1`); fields include `NAME_x`, `VARNAME_x`, `TYPE_x / ENGTYPE_x`, `ISO_x`, `HASC_x`, `CC_x`, etc.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, no garbled characters.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude -178.83° to 179.07° (**straddling the 180° meridian** — see below), latitude -52.62° to -29.23°S; the national outline area is about **269,000 km²** (computed in the EPSG:6933 equal-area projection).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; at 95 features the payload is tiny — render everything without pressure; use L1 for regional thematic maps and L2 for district/city analysis.
2. **Python spatial analysis**: `geopandas.read_file("gadm41_NZL_2.shp")`; use `sjoin` to attach earthquake / climate station data, and `dissolve(by="NAME_1")` to aggregate up to regions.
3. **WebGIS**: convert to GeoJSON with `ogr2ogr` and plug straight into MapLibre / Leaflet; 95 features can render entirely in the frontend, no tiling needed.

## Known Data Issues (found in testing — important)

- **The data straddles the 180° meridian**: the Chatham Islands lie just west of the 180° line (about 176.5°W), on the opposite side of the meridian from mainland New Zealand (166°E–179°E), so the package-wide longitude range runs from -178.8° to 179.1°. A naive bbox check would make the data look like it spans the entire world; QGIS / ArcGIS / geopandas read and display it correctly — for custom web rendering, handle the antimeridian shift.
- The 2 "Group of islands" units at L1 are a non-standard GADM classification, slightly different from New Zealand's official framing of "16 regions + the Chatham Islands Territory + outlying islands"; regroup them yourself by `ENGTYPE_1` for strict statistics.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.

## Use Cases

Teaching the regional geography of New Zealand; statistical mapping of agriculture and earthquake hazards at region / district scale; Southern Hemisphere comparative studies (aligned with Australia and Chile); cross-referencing Māori and English place names; clipping administrative units for ocean shipping-route analysis.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [New Zealand Administrative Divisions Interactive Map](/maps/nzl-regions)


