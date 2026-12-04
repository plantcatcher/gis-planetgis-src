---
slug: gadm41-ind-shp
title: GADM 4.1 India Administrative Divisions Vector Data SHP (Country Boundary / States / Union Territories / Districts, WGS84)
summary: GADM 4.1 administrative divisions dataset of India, with Shapefiles for the national boundary, 35 States / Union Territories and 648 Districts, in the WGS84 geographic coordinate system — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, India, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
download: https://pan.baidu.com/s/1XvmcafI-vQQpZd_LqzcosQ?pwd=ymxe
downloadType: baidu
panCode: ymxe
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 24.7 MB (24,701,451 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-ind-shp-cover.jpg
---

> This dataset is the **India** portion of GADM (Global Administrative Areas) v4.1, providing administrative division boundaries in Shapefile format; the zip archive is about **24.7 MB（24,701,451 bytes）**. GADM is a global administrative areas project widely cited in international academia, covering high-precision administrative boundaries of 400+ countries and territories.

## Data Content

The package is divided into Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of India. Fields are `GID_0` (country code IND) and `COUNTRY` (country name).
- **Level 1 (States / Union Territories)**: **35 features**. Fields include `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (ISO 3166-2 code), `HASC_1`, etc.
- **Level 2 (Districts)**: **648 features**. Fields include `NAME_2`, `TYPE_2 / ENGTYPE_2`, `HASC_2`, and `NAME_1` of the parent level-1 unit.
- **Level 3 (finer level)**: the zip additionally contains a finer-level Shapefile, suitable for uses that need to drill down to the grassroots level.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes and can be aggregated or drilled down at will, directly supporting grouped coloring, spatial joins and regional statistics.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; the `.prj` file ships in the package — no need to define the projection yourself.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English, and opens without garbled characters in QGIS / ArcGIS / Python.
- Geometry type: all levels are POLYGON (MultiPolygon).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; use `TYPE_1` to distinguish level-1 types and `TYPE_2` to color level-2 units in graduated shades; join population / economic tables via `NAME_2` or `ISO_1` and you have a thematic map.
2. **Python spatial analysis**: read it with `geopandas.read_file("gadm41_IND_1.shp")`; use `geopandas.sjoin` to attach station / grid data to the administrative units, or `dissolve(by="NAME_1")` to aggregate up to level 1.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` and plug into MapLibre / Leaflet for clickable administrative division queries.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent any position**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

- **Cartographic compliance note**: in the original GADM data, drawn according to the Indian position, Aksai Chin and the Karakoram Corridor on the western sector of the China–India boundary, as well as the South Tibet region on the eastern sector, are all counted within Indian administrative divisions. In compliance with Chinese laws, regulations and cartographic standards, this site removed these areas during data conversion along the boundary lines claimed by China: **the South Tibet region (India's so-called "Arunachal Pradesh") belongs in its entirety to Chinese territory — it is not shown on this map and its area is not counted in the statistics**; Aksai Chin and the Karakoram Corridor are assigned to China, and Jammu and Kashmir retains only the part under actual Indian control; the duplicate features GADM uses to mark other countries' claimed versions (the Z series) are removed as well. Boundary lines are drawn according to the Chinese position; for formal cartography, use the official data from the standard map service of the Ministry of Natural Resources.

## Use Cases

India regional geography teaching; thematic mapping of population / economy / ecology by administrative level; spatial interpolation and regional statistics; clipping remote sensing imagery by administrative units; aligning with a unified administrative framework in cross-country research, etc.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [India Administrative Divisions Interactive Map](/maps/ind-regions)