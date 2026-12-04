---
slug: gadm41-gbr-shp
title: GADM 4.1 United Kingdom Administrative Divisions Vector Data SHP (Five Levels down to Wards: Constituent Countries / Counties / Districts / Civil Parishes, WGS84)
summary: GADM 4.1 administrative divisions dataset of the United Kingdom, five levels deep: national boundary, constituent countries, 183 level-2 divisions, 406 level-3 divisions and 9,111 level-4 wards, as Shapefiles in the WGS84 coordinate system — usable for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, United Kingdom, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM英国
keywordAliases: 英国行政区划, 英国行政区shp, 英国SHP
code: NSH-GIS-021
download: https://pan.baidu.com/s/1AVwW8DKg0GRanfvlRV4DAA?pwd=4nfp
downloadType: baidu
panCode: 4nfp
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-gbr-shp-cover.jpg
format: SHP (ZIP archive)
size: 272 MB
---

> This dataset is the **United Kingdom** portion of GADM (Global Administrative Areas) v4.1 — the deepest and largest of the three-country batch: **5 levels of Shapefiles, 25 files in total, in a zip archive of about 272 MB (285,226,908 bytes)**, drilling down to England's ward level. GADM is a global administrative areas project widely cited in international academia, **licensed for academic research and other non-commercial uses only** (see Notes on Use). All figures in this page were computed feature by feature with Python pyshp — not copied from official documentation.

![gbr_0](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_0.jpg)

![gbr_1](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_1.jpg)

![gbr_2](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_2.jpg)

![gbr_3](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_3.jpg)

![gbr_4](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_4.jpg)




## Data Content

The package is divided into 5 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of the United Kingdom. Fields `GID_0` (GBR), `COUNTRY`.
- **Level 1 (constituent countries)**: **5 features** — the 4 constituent countries England, Scotland, Wales and Northern Ireland, plus 1 shell record whose fields are almost all `NA` (see "Known Data Issues").
- **Level 2**: **183 features** — England's unitary authorities / administrative counties, London boroughs and metropolitan boroughs, and the corresponding tiers of Scotland / Wales / Northern Ireland. Composition by `TYPE_2` (computed): Unitary Authority 64, Administrative County 26, Metropolitan Borough 25, Unitary District 25, District 11, Metropolitan Borough (City) 10, Unitary Authority (City) 10, Unitary District (City) 4, Island area 2, Unitary Authority (County) 1, plus 5 features whose type field is `NA`.
- **Level 3**: **406 features** — mainly Administrative county district 200, Unitary authority 44, District 26, Metropolitan borough 25, Unitary district 25, London borough 24, Unitary authority (Wales) 22, etc.
- **Level 4**: **9,111 features** — England's ward / civil parish level (the `TYPE_4` field is not annotated); this single level's `.shp` is about 204 MB and accounts for most of the package size.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2 → GID_3 → GID_4` codes (e.g. `GBR.1.2.1_1`); fields include `NAME_x / VARNAME_x / TYPE_x / ENGTYPE_x / HASC_x / ISO_x` at each level, and the VARNAME fields keep local-language names for Scotland and Wales (Alba / Cymru).



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_lsit.jpg" alt="gbr_lsit" style="zoom:67%;" />

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, no garbled characters.
- Geometry type: POLYGON (MultiPolygon). National extent: longitude -8.65° to 1.76°, latitude 49.87°N to 60.85°N (north to the Shetland Islands).

## How to Use

1. **QGIS / ArcGIS**: load directly after unzipping; L4 is heavy (9,111 features) — build a spatial index first. For thematic maps of the UK, L2 or L3 is usually enough; L4 serves ward-scale fine analysis.
2. **Python spatial analysis**: `geopandas.read_file("gadm41_GBR_2.shp")`; use `sjoin` to attach point / polygon data, and `dissolve(by="NAME_1")` to aggregate up to constituent countries.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` / `tippecanoe` and plug into MapLibre / Leaflet; simplify the L4 geometry first (`mapshaper -simplify`) before putting it online.

## Known Data Issues (found in testing — important)

- **England's Level 1 metadata is missing**: the record `GBR.1_1` has `NA` for `NAME_1 / TYPE_1 / ISO_1` and other fields (while its L2 / L3 / L4 child features correctly show "England" in `NAME_1`). **When filtering England by constituent country, use `GID_1 = 'GBR.1_1'`, not `NAME_1`**.
- L1 contains one shell record with nearly all fields `NA` (`GID_1 = 'NA'`), and a few L2 features hang under `NA` in `GID_1` while their `NAME_1` is actually England / Scotland — clean by GID before strict level-by-level aggregation.
- About 5 L2 and 12 L3 features have `NA` in their type fields; count them separately as "unannotated" in type statistics.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.

## Use Cases

Teaching the regional and urban geography of the UK; socio-economic analysis at ward scale; research on administrative boundary change; clipping remote sensing imagery by administrative units; aligning administrative frameworks across Commonwealth countries such as the UK, Canada, Australia and New Zealand.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [United Kingdom Administrative Divisions Interactive Map](/maps/uk-regions)
