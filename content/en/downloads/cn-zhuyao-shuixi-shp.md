---
slug: cn-zhuyao-shuixi-shp
title: China Level 1-5 River Systems SHP Data (National Fundamental Geographic Information Database SHP, WGS84 Albers Projection)
summary: A collection of major hydrographic layers extracted from the National Fundamental Geographic Information System data, comprising four layers — rivers of level 3 and above (lines), lakes and water bodies of level 3 and above (polygons), level-4 rivers (lines) and level-5 rivers (lines) — with about 6,928 features. The coordinate system is WGS_1984_Albers (Albers equal-area conic projection, WGS84 datum); the format is Shapefile, and the fields include river names, the national standard code GBCODE, river level and basin/tributary codes. Suitable for nationwide hydrographic mapping, hydrological analysis and GIS teaching basemaps.
date: 2026-09-24
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: major river systems, water systems, rivers, lakes, SHP, vector data, National Fundamental Geographic Information System, hydrology, WGS84_Albers, geographic data
access: gated
trigger: 中国主要水系
keywordAliases: 主要水系矢量, 主要河流SHP, 中国水系SHP
code: NSH-SHP-007
download: https://downloads.planetgis.cn/GIS/cn-zhuyao-shuixi-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_cover.jpg
format: SHP (ZIP archive)
size: 7.97 MB
home: true
homeOrder: 1
---

> This package is extracted from the **National Fundamental Geographic Information System data** (the national fundamental geographic vector database) and contains its **Major River Systems** layer collection, provided as Shapefiles (.shp). The coordinate system is **WGS_1984_Albers (Albers equal-area conic projection, WGS84 datum, central meridian 105°E, standard parallels 25°N / 47°N, units in metres)**. It holds **4 layers** and about **6,928 line / polygon features**, with the complete set of .shp / .shx / .dbf / .prj / .sbn / .sbx files (the archive also contains a 0-byte ArcGIS lock file, which can be ignored), and loads directly into QGIS / ArcGIS. The data contains no administrative boundaries or national borders and represents natural and artificial water systems only, making it suitable for nationwide hydrographic mapping, hydrological analysis and GIS teaching basemaps.

![R_1](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_1.jpg)

![R_4](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_4.jpg)

![R_5](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_5.jpg)

## Data Content

The package contains **4 layers**, each with complete geometry and attribute tables:

- **Rivers of level 3 and above (lines) R12**: **2,143** line features. Fields include `FNODE_` / `TNODE_` (from/to nodes), `LPOLY_` / `RPOLY_` (left/right polygons), `LENGTH` (length in metres), `HYD2_4M_` / `HYD2_4M_ID` (1:4,000,000 hydrographic feature code and ID), `GBCODE` (national standard feature classification code), `NAME` (river name), `LEVEL_RIVE` (river level) and `LEVEL_LAKE` (level of the associated lake).
- **Lakes / water bodies of level 3 and above (polygons) R12P**: **826** polygon features. Fields include `AREA`, `PERIMETER`, `HYD2_4M_` / `HYD2_4M_ID`, `GBCODE`, `NAME`, `LEVEL_LAKE` (lake level) and `CODE_LAKE` (lake code).
- **Level-4 rivers (lines) R4**: **992** line features. Fields add to those of R12: `HYDNTG_` / `HYDNTG_ID`, `SHARE` (shared flag), `CLASS`, `R_CODE` (river code), `BASIN1` / `BASIN2` (level-1 / level-2 basin codes), `BRANCH` / `BRANCH2` (level-1 / level-2 tributary codes) and `LEVEL` (level).
- **Level-5 rivers (lines) R5**: **2,967** line features, with exactly the same field structure as R4.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_d.jpg" alt="R_d" style="zoom:50%;" />

## Coordinate System and Format

All layers share the **WGS_1984_Albers projected coordinate system** (Albers equal-area conic projection, WGS84 datum), and the `.prj` file ships with the package. This is a common projection for maps of all China; area and length measurements show no significant distortion, but the coordinates are projected plane coordinates (metres) rather than latitude/longitude. To overlay the data on a WGS84 / CGCS2000 latitude/longitude basemap (Tianditu, Amap, etc.), reproject it in QGIS or convert it with `ogr2ogr`. Each layer has a complete `.shp / .shx / .dbf / .prj` set plus the spatial indexes `.sbn / .sbx`.

## How to Use

1. **QGIS / ArcGIS**: use "Add Vector Layer" and select the .shp to load it. Label rivers / lakes by `NAME`, classify colours by `LEVEL_RIVE` / `LEVEL` to distinguish river levels, or filter by `GBCODE` to extract a specific type of water feature.
2. **Python spatial analysis**: read with `geopandas.read_file()` and plot with `matplotlib` / `cartopy`; compute river length statistics, drainage density, lake area totals, or aggregate by basin using `BASIN1` / `BASIN2`.
3. **WebGIS basemap**: convert to MBTiles / Vector PG with `tippecanoe`, or import into MapLibre / Leaflet as a nationwide overview of water systems (reproject to Web Mercator EPSG:3857 first).

## Notes on Use

- The data comes from the **National Fundamental Geographic Information System data** (the national fundamental geographic vector database) and is intended for study, research and teaching cartography. Public use must comply with the Regulations on the Administration of Maps and the confidentiality rules for surveying and mapping results.
- The data contains natural and artificial water features only and **does not** include any administrative boundaries or national border depictions. Where administrative boundaries, coastlines or the ten-dash line in the South China Sea must be shown, use the standard maps published by the Ministry of Natural Resources; do **not** add, remove, displace or distort them.
- The data is for study, research and teaching reference only. For commercial use, apply to the competent authority or the data provider for authorization.

## Use Cases

Nationwide / basin-scale hydrographic thematic maps, river-level and name labelling, drainage density and lake area statistics, hydrological and water-resource analysis, GIS and hydrology teaching demonstrations, and composite basemaps overlaid with other 1:4,000,000 fundamental geographic layers (administrative areas, roads, settlements, etc.).

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated colouring, point-by-point queries and mobile browsing:

- [China Rivers and Water Systems Interactive Map](/maps/cn-rivers)

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_cover.jpg" alt="R_cover" style="zoom: 33%;" />
