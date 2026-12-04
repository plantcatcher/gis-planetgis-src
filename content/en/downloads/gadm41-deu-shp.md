---
slug: gadm41-deu-shp
title: GADM 4.1 Germany Administrative Divisions Vector Data SHP (Five Levels down to Municipalities: Country Boundary / 16 Federal States / 403 / 4,680 / 11,302, WGS84)
summary: GADM 4.1 administrative divisions dataset of Germany, five levels deep: national boundary, 16 federal states, 403 level-2 divisions, 4,680 level-3 units and 11,302 municipalities (Gemeinde), as Shapefiles in the WGS84 coordinate system — ready for spatial analysis in QGIS / ArcGIS / Python.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Germany, administrative divisions, federal states, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM德国
keywordAliases: 德国行政区划, 德国SHP, 联邦州shp
code: NSH-GIS-031
download: https://pan.baidu.com/s/18NhUtsWDOHcH1HqSQ7TafQ?pwd=xei2
downloadType: baidu
panCode: xei2
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-deu-shp-cover.jpg
format: SHP (ZIP archive)
size: 50.6 MB
---

> This dataset is the **Germany** portion of GADM (Global Administrative Areas) v4.1 — the **deepest** of the six-country batch: 5 levels of Shapefiles, 25 files in total, in a zip archive of only about **50.6 MB (50,593,742 bytes)**, drilling down to the municipality (Gemeinde) level with 11,302 features. Germany's "federal state—district—municipality" structure is fully visible in this data, making it a solid base layer for European comparative research. All figures in this page were computed feature by feature with Python geopandas — not copied from official documentation.



## Data Content

The package is divided into 5 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of Germany. Fields `GID_0` (DEU), `COUNTRY`.
- **Level 1 (federal states)**: **16 features** — the 16 federal states (Bundesland); `TYPE_1` contains 15 "State" plus 1 "Free State" (Bavaria's "Freistaat" title). Fields include `NAME_1`, `VARNAME_1`, `ISO_1` (e.g. DE-BY for Bavaria), `HASC_1` — 12 fields in total.
- **Level 2**: **403 features** — the district / independent city level (Landkreis / kreisfreie Stadt, etc.).
- **Level 3**: **4,680 features** — the administrative association / collective municipality level (Verwaltungsgemeinschaft, etc.), found mainly in eastern Germany and Bavaria.
- **Level 4 (municipalities)**: **11,302 features** — the Gemeinde, Germany's most basic level of self-government and the main source of the package's bulk.

The levels are strictly nested through the `GID_0 → GID_1 → … → GID_4` codes (e.g. `DEU.1.1.1.1_1`); fields include `NAME_x / VARNAME_x / TYPE_x / ENGTYPE_x / CC_x / HASC_x` at each level.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, no garbled characters.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude 5.87°E to 15.04°E, latitude 47.27°N to 55.06°N; the national outline area is about **358,000 km²** (computed in the EPSG:6933 equal-area projection).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; for thematic maps of Germany, L1 (16 states) or L2 (403 districts) is the usual choice, with L4 municipalities for fine analysis (11,302 features — build a spatial index first).
2. **Python spatial analysis**: `geopandas.read_file("gadm41_DEU_4.shp")`; use `sjoin` to attach population / energy facility data, and `dissolve(by="NAME_1")` to aggregate up to federal states.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` / `tippecanoe` and plug into MapLibre / Leaflet; simplify the L4 geometry first (`mapshaper -simplify`) before putting it online.

## Known Data Issues (found in testing)

- **The L4 municipality count is 11,302**, which differs from Germany's current official municipality count (about 10,700 and shrinking through mergers), because GADM 4.1 is benchmarked to a different reference year; German municipalities merge frequently, so for year-by-year statistics cross-check against the relevant year's register yourself.
- The 4,680 association units at L3 do not fully cover large states such as North Rhine-Westphalia (where districts connect directly to municipalities), so cross-state comparison at L3 is inconsistent — prefer the three stable levels L1 / L2 / L4.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.

## Use Cases

Teaching the regional geography of Germany and European integration; socio-economic mapping at federal state / district level; clipping administrative units for analyzing the distribution of renewable energy (wind / solar); cross-referencing German place names with Chinese translations; aligning administrative frameworks with the France / Poland packages and other European datasets.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Germany Administrative Divisions Interactive Map](/maps/deu-regions)
