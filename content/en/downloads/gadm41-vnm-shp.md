---
slug: gadm41-vnm-shp
title: GADM 4.1 Vietnam Administrative Divisions Vector Data SHP (Country Boundary / 63 Provinces / 710 Districts / 11,163 Communes and Wards, WGS84)
summary: GADM 4.1 administrative divisions dataset of Vietnam, with four levels of Shapefiles: national boundary, 63 provinces and centrally-governed cities, 710 district-level units and 11,163 commune-level units, with Vietnamese place names retaining tone marks, in the WGS84 coordinate system with UTF-8 encoding — usable for spatial analysis and mapping in QGIS / ArcGIS / Python (note: pre-2025-merger boundaries).
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Vietnam, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM越南
keywordAliases: 越南行政区划, 越南SHP, 越南行政区shp
code: NSH-GIS-027
download: https://downloads.planetgis.cn/GIS/gadm41_VNM_shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-vnm-shp-cover.jpg
format: SHP (ZIP archive)
size: 8.8 MB
---

> This dataset is the **Vietnam** portion of GADM (Global Administrative Areas) v4.1 — **4 administrative levels**, 20 files, in a zip archive of about **8.8 MB (9,225,308 bytes)**. It is a complete "province → district → commune" three-tier structure, and the commune level (xã / phường / thị trấn) runs to 11,163 units — well suited to grassroots-scale spatial analysis. ⚠️ **But mind the timeliness**: since July 1, 2025 Vietnam has implemented a two-tier local government system (provincial + communal) and abolished the district level; this data still reflects the pre-reform 63-province structure — see "Known Data Issues". All figures in this page were computed feature by feature with Python (including ring and vertex counts) — not copied from official documentation.



## Data Content

The package is divided into 4 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, made of 1,208 rings and 47,353 vertices — the high ring count reflects the long narrow coastline and offshore islands (for how the features treat the islands and reefs related to the Paracels and Spratlys at each level, see "Known Data Issues").
- **Level 1 (provinces / centrally-governed cities)**: **63 features** = 58 `Tỉnh` (provinces) + 5 `Thành phố` (centrally-governed cities: Hanoi, Ho Chi Minh City, Hai Phong, Da Nang, Can Tho; Hue was still a province at this point). 11 fields, including `NAME_1` (Vietnamese with tone marks, e.g. `Bà Rịa - Vũng Tàu`), `VARNAME_1` (unmarked transliteration), `TYPE_1 / ENGTYPE_1`, `HASC_1` (in `VN.AG` form), `ISO_1`.
- **Level 2 (districts / cities / towns / urban districts)**: **710 features**. Composition by `TYPE_2` (computed): `Huyện` (rural districts) 543, `Thành phố` (provincial cities) 68, `Thị xã` (towns) 50, `Quận` (urban districts within cities) 49.
- **Level 3 (communes / wards / townships)**: **11,163 features**. Composition by `TYPE_3` (computed): `Xã` (communes) 8,972, `Phường` (wards) 1,586, `Thị trấn` (townships) 601, plus 2 `Trung tâm huấn luyện` (training centers) and 2 `Đảo` (islands).

The four levels are strictly nested through the `GID_0 → GID_1 → GID_2 → GID_3` codes; the level-1 units with the most districts are Hanoi (30), Thanh Hoa (27) and Ho Chi Minh City (24).

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; the tone marks of Vietnamese Latin script (`Đắk Lắk`, `Thừa Thiên Huế`) are fully preserved; the `VARNAME_*` fields can be used for tone-mark-free matching (`Dak Lak`).
- Geometry type: POLYGON (MultiPolygon). Extent: longitude 102.14°E to 109.47°E, latitude 8.38°N to 23.39°N.

## How to Use

1. **QGIS / ArcGIS**: load what you need after unzipping; color provinces with `NAME_1`, use `TYPE_2` to distinguish districts / cities / towns / urban districts, and simplify the commune layer (11,163 polygons) before rendering.
2. **Python spatial analysis**: read the commune level with `geopandas.read_file("gadm41_VNM_3.shp")`; `dissolve(by="NAME_2")` goes back up to district level and `dissolve(by="NAME_1")` aggregates to provinces.
3. **WebGIS**: the 11,163 commune polygons are best turned into vector tiles with `tippecanoe` (thinned by zoom level) before plugging into MapLibre / Leaflet, to avoid loading everything at once.

## Known Data Issues (found in testing)

- ⚠️ **The administrative divisions are outdated (most important)**: this data reflects the pre-2025 structure of **63 province-level units with the district level retained**. In June 2025 Vietnam's National Assembly resolved that from **July 1, 2025** the province-level units are cut from 63 to **34 (28 provinces + 6 centrally-governed cities)**, commune-level units reduced from 10,035 to **3,321**, and the **district level abolished**, with local government operating in a "province—commune" two-tier model. For statistics or mapping on the **current** basis, you must re-aggregate according to the new scheme yourself — the L1 / L2 layers of this data cannot be used directly.
- **`ENGTYPE_3` lumps communes and wards together**: `Xã` (communes, 8,972) and `Phường` (wards, 1,586) share the single English type `Ward` (10,558 records in total); to tell rural from urban grassroots units you **must use `TYPE_3`**.
- L3 contains 2 `Trung tâm huấn luyện` (training centers) and 2 `Đảo` (islands) — non-standard commune-level units; remove them before strict statistics.
- The `NL_NAME_*` fields are **entirely empty** (no values in any of the 63 / 710 / 11,163 records); no local-language aliases are available — rely on `NAME_*` and `VARNAME_*`.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; statements and drawings concerning the attribution of the South China Sea islands and waters **must not** be used as a basis. For formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Teaching the regional geography of Southeast Asia; statistical mapping of population / land use at district and commune scale; cross-referencing Vietnamese tone-marked place names with transliterations; clipping remote sensing imagery by administrative units (e.g. the Mekong Delta); before-and-after comparative research on the 2025 administrative reform; aligning administrative units in Indochina cross-country research.


## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Vietnam Administrative Divisions Interactive Map](/maps/vnm-regions)
