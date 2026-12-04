---
slug: gadm41-esp-shp
title: GADM 4.1 Spain Administrative Divisions Vector Data SHP (Country Boundary / 18 Autonomous Communities / 52 Provinces / 369 Comarcas / 8,302 Municipalities — Five Full Levels, WGS84)
summary: GADM 4.1 administrative divisions dataset of Spain, with five levels of Shapefiles: national boundary, 17 autonomous communities + 1 autonomous city, 50 provinces + 2 autonomous cities, 369 comarcas and 8,302 municipalities, in the WGS84 coordinate system with UTF-8 encoding — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Spain, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM西班牙
keywordAliases: 西班牙行政区划, 西班牙SHP, 西班牙行政区shp
code: NSH-GIS-024
download: https://downloads.planetgis.cn/GIS/gadm41_ESP_shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-esp-shp-cover.jpg
format: SHP (ZIP archive)
size: 11.8 MB
---

> This dataset is the **Spain** portion of GADM (Global Administrative Areas) v4.1 — the **deepest** of this batch of country packages: from the national boundary all the way down to municipalities, **5 levels** and 25 files in a zip archive of about **11.8 MB (12,395,844 bytes)**. Ideal for research and mapping that needs the full drill-down chain "autonomous community → province → comarca → municipality" (e.g. population density or electoral spatial analysis by municipality). All figures in this page were computed feature by feature with Python (including ring and vertex counts) — not copied from official documentation.



## Data Content

The package is divided into 5 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, made of 178 rings and 244,258 vertices, covering the mainland, the Balearic Islands and the Canary Islands.
- **Level 1 (autonomous communities)**: **18 features** = 17 `Comunidad Autónoma` + 1 `Ciudad Autónoma`. Note that GADM **merges** the two autonomous cities Ceuta and Melilla **into a single** `Ceuta y Melilla` record.
- **Level 2 (provinces)**: **52 features** = 50 `Provincia` + 2 `Ciudad Autónoma` (the autonomous cities listed separately at province level). Fields include `NAME_2`, `TYPE_2 / ENGTYPE_2`, `CC_2` (official province codes 01–52), `HASC_2` (in `ES.AN.AM` form).
- **Level 3 (comarcas)**: **369 features**, all of type `Comarca`. ⚠️ **292 of them have placeholder names like `n.a. (15)`** — only 77 carry real place names; this is the weakest level and should be used for geometry reference only.
- **Level 4 (municipalities)**: **8,302 features** = 8,298 `Municipality` + 4 plazas de soberanía (`Isla del Perejil`, `Peñón de Vélez de la Gomeral`, `Islas Chafarina`, `Peñón de Alhucemas`).

The five levels are strictly nested through the `GID_0 → GID_1 → … → GID_4` codes (e.g. `ESP.1.1.1.1_1`) and can be aggregated or drilled down at will.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**; Spanish accented characters (`Andalucía`, `Cataluña`, `Cádiz`) are stored correctly; the `NL_NAME_*` fields in this package are **entirely empty** — no local-language alias fields are available.
- Geometry type: all five levels are POLYGON (MultiPolygon). Extent: longitude -18.16°E to 4.33°E, latitude 27.64°N to 43.79°N (west to the Canary Islands, east to the Balearic Islands).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the level you need; for a national municipality map load `gadm41_ESP_4.shp` directly (8,302 polygons) and color autonomous communities with `NAME_1`.
2. **Python spatial analysis**: read municipalities with `geopandas.read_file("gadm41_ESP_4.shp")`; use `dissolve(by="NAME_2")` to aggregate up to provinces, or `sjoin` to attach INE statistical tables to municipalities for thematic mapping.
3. **WebGIS**: the 8,302 municipality polygons are best simplified and zoom-binned first with `tippecanoe` (the -z options) before plugging into MapLibre / Leaflet, to avoid one-shot rendering pressure on the frontend.

## Known Data Issues (found in testing)

- **The L3 "comarca" level has massive missing names**: 292 of 369 records are `n.a. (xx)` placeholders, with only 77 usable place names — filter them out before any comarca-level statistics.
- **The municipality count differs from the official figure**: this package has 8,302 L4 records (including the 4 plazas de soberanía), while the Spanish National Statistics Institute (INE) counts about 8,131 municipalities; the difference comes from how GADM integrates the autonomous-community data and lists the sovereign territories separately.
- **Ceuta and Melilla are merged at L1** (a single `Ceuta y Melilla` record) and only split into 2 records at L2 — mind the inconsistent cardinality across levels when doing cross-level statistics.
- The `ISO_1` field at L1 is **entirely `NA`**; for ISO 3166-2 codes use `HASC_1` (e.g. `ES.AN`) or `CC_1` (official autonomous-community codes) instead.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Teaching the regional geography of Spain; spatial analysis of population / employment / elections at municipality scale; cross-referencing NUTS units with administrative divisions; clipping remote sensing imagery by administrative units; aligning with a unified administrative framework in cross-country research, etc.


## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Spain Administrative Divisions Interactive Map](/maps/esp-regions)
