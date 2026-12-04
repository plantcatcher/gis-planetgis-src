---
slug: gadm41-aus-shp
title: GADM 4.1 Australia Administrative Divisions Vector Data SHP (Country Boundary / States and Territories / Local Government Areas, WGS84)
summary: GADM 4.1 administrative divisions dataset of Australia, with three levels of Shapefiles: national boundary, 6 states + 5 territories, and 568 local government areas (LGAs), in the WGS84 geographic coordinate system with UTF-8 encoding — ready for spatial analysis and mapping in QGIS / ArcGIS / Python.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Australia, administrative divisions, SHP, vector data, WGS84, QGIS, geographic data
access: gated
trigger: GADM澳大利亚
keywordAliases: 澳大利亚行政区划, 澳大利亚行政区shp, 澳大利亚SHP
code: NSH-GIS-020
download: https://pan.baidu.com/s/1gTD0oB6yV7fy0DgfR32X4A?pwd=hgzc
downloadType: baidu
panCode: hgzc
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-aus-shp-cover.jpg
format: SHP (ZIP archive)
size: 50.5 MB
---

> This dataset is the **Australia** portion of GADM (Global Administrative Areas) v4.1, providing three levels of administrative division boundaries in Shapefile format; the zip archive is about **50.5 MB (52,947,189 bytes)** and contains 15 files. GADM is a global administrative areas project widely cited in international academia, covering high-precision administrative boundaries of 400+ countries and territories, **licensed for academic research and other non-commercial uses only** (see Notes on Use). All figures in this page were computed feature by feature with Python pyshp — not copied from official documentation.

![aus_0](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_0.jpg)

![aus_1](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_1.jpg)

![aus_2](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_2.jpg)

## Data Content

The package is divided into 3 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of Australia (including external territories). Fields are `GID_0` (country code AUS) and `COUNTRY` (country name).
- **Level 1 (states / territories)**: **11 features** = **6 states** + **5 territories**. The 6 states are New South Wales, Victoria, Queensland, South Australia, Western Australia and Tasmania; the 5 territories are the Northern Territory, the Australian Capital Territory (ACT), the Jervis Bay Territory, the Coral Sea Islands Territory, and Ashmore and Cartier Islands. Fields include `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1` (ISO 3166-2 code), `HASC_1` — 11 fields in total.
- **Level 2 (Local Government Areas, LGAs)**: **568 features**, Australia's local government area level. Composition by `TYPE_2` (computed): Shire 199, City 129, Area 104, District Council 41, Region 31, Municipality 27, Town 15, Rural City 8, Unincorporated Area 4, Territory 3, Aboriginal Council 2, plus Regional Council, State reserve, Borough and Islands at 1 each. Fields include `NAME_2`, `TYPE_2 / ENGTYPE_2`, `CC_2` (statistical area code), `HASC_2` — 13 fields in total.

The three levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes (e.g. `AUS.4.130_1` is the 130th LGA of New South Wales) and can be aggregated or drilled down at will, directly supporting grouped coloring, spatial joins and regional statistics.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_list.jpg" alt="aus_list" style="zoom:67%;" />

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; the `.prj` file ships in the package — no need to define the projection yourself.
- Text encoding: `.cpg` specifies **UTF-8**; the attribute table is stored in English and opens without garbled characters in QGIS / ArcGIS / Python.
- Geometry type: all three levels are POLYGON (MultiPolygon). The national extent runs from 112.92°E to 159.11°E longitude and -55.12° to -9.14° latitude (south to Macquarie Island, east to the waters beyond Lord Howe Island).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; use `TYPE_1` to distinguish states from territories and `TYPE_2` to color LGAs in graduated shades; join population / economic tables via `CC_2` or `NAME_2` and you have a thematic map.
2. **Python spatial analysis**: read it with `geopandas.read_file("gadm41_AUS_2.shp")`; use `geopandas.sjoin` to attach station / grid data to the administrative units, or `dissolve(by="NAME_1")` to aggregate up to state level.
3. **WebGIS**: convert to GeoJSON / MBTiles with `tippecanoe` or `ogr2ogr` and plug into MapLibre / Leaflet for clickable administrative division queries.

## Known Data Issues (found in testing)

- The `TYPE_2` field of the "Unincorporated New South Wales" feature in L2 reads `Unincorporated AreaUnincorporate` (a string concatenation error in the source data) — watch out for this value when counting or filtering by type.
- Atypical LGA types such as Macquarie Island (State reserve), Queenscliffe (Borough) and Scott and Seringapatam Reefs (Islands) are counted into the L2 total of 568, which differs from other official counts (e.g. the ABS figure of 537 LGAs) — a natural consequence of how GADM integrates the state-level data.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; for formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- WGS84 differs at centimeter level from CGCS2000, which is commonly used for official mapping in China; for formal outputs, convert and verify first.

## Use Cases

Teaching the regional geography of Australia; thematic mapping of population / climate / ecology at LGA scale; spatial interpolation and regional statistics; clipping remote sensing imagery by administrative units; aligning with a unified administrative framework in cross-country research, etc.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Australia Administrative Divisions Interactive Map](/maps/au-regions)
