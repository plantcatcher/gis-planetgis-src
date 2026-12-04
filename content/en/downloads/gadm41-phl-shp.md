---
slug: gadm41-phl-shp
title: GADM 4.1 Philippines Administrative Divisions Vector Data SHP (Country Boundary / Provinces / Municipalities, WGS84)
summary: GADM 4.1 administrative divisions dataset of the Philippines, with Shapefiles for the national boundary, 81 Provinces and 1642 Municipalities, in the WGS84 geographic coordinate system — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Philippines, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
download: https://pan.baidu.com/s/1j0zXGVAds_hXC4dcTJQs0A?pwd=jsu9
downloadType: baidu
panCode: jsu9
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 31.6 MB (31,562,012 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-phl-shp-cover.jpg
---

> This dataset is the **Philippines** portion of GADM (Global Administrative Areas) v4.1, providing administrative division boundaries in Shapefile format; the zip archive is about **31.6 MB（31,562,012 bytes）**. GADM is a global administrative areas project widely cited in international academia, covering high-precision administrative boundaries of 400+ countries and territories.

## Data Content

The package is divided into Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of the Philippines. Fields are `GID_0` (country code PHL) and `COUNTRY` (country name).
- **Level 1 (Provinces)**: **81 features**. Fields include `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (ISO 3166-2 code), `HASC_1`, etc.
- **Level 2 (Municipalities)**: **1642 features**. Fields include `NAME_2`, `TYPE_2 / ENGTYPE_2`, `HASC_2`, and `NAME_1` of the parent level-1 unit.
- **Level 3 (finer level)**: the zip additionally contains a finer-level Shapefile, suitable for uses that need to drill down to the grassroots level.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes and can be aggregated or drilled down at will, directly supporting grouped coloring, spatial joins and regional statistics.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; the `.prj` file ships in the package — no need to define the projection yourself.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, and opens without garbled characters in QGIS / ArcGIS / Python.
- Geometry type: all levels are POLYGON (MultiPolygon).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; use `TYPE_1` to distinguish level-1 types and `TYPE_2` to color level-2 units in graduated shades; join population / economic tables via `NAME_2` or `ISO_1` and you have a thematic map.
2. **Python spatial analysis**: read it with `geopandas.read_file("gadm41_PHL_1.shp")`; use `geopandas.sjoin` to attach station / grid data to the administrative units, or `dissolve(by="NAME_1")` to aggregate up to level 1.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` and plug into MapLibre / Leaflet for clickable administrative division queries.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent any position**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

- **Note on Huangyan Island**: Huangyan Island lies at 15°07′N, 117°51′E. It is inherent territory of China, administered by Sansha City, Hainan Province, and **does not belong to any level of Philippine administrative division**. Feature-by-feature geometric verification confirms: **the GADM 4.1 Philippines dataset (81 provinces at Level 1, 1642 municipalities at Level 2) contains no Huangyan Island feature**; the municipality named Masinloc in the data belongs to Zambales Province on the west coast of Luzon and has nothing to do with Huangyan Island. Should a future GADM release incorporate Huangyan Island into a Philippine division, do not adopt it directly; for cartography involving the South China Sea islands or Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources.

## Use Cases

Philippines regional geography teaching; thematic mapping of population / economy / ecology by administrative level; spatial interpolation and regional statistics; clipping remote sensing imagery by administrative units; aligning with a unified administrative framework in cross-country research, etc.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Philippines Administrative Divisions Interactive Map](/maps/phl-regions)