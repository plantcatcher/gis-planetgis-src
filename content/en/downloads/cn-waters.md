---
slug: cn-waters
title: China Waters Vector Data Pack (Waterway Lines + Water Polygons SHP, WGS84)
summary: A nationwide water vector pack compiled from OpenStreetMap hydrography data, with two layers — waterway lines (325,000 rivers, ditches, canals and more) and water polygons (457,000 lakes, reservoirs, ponds and sea areas). WGS84 geographic coordinates, Shapefile format, suitable for national-scale hydrological analysis, hydrographic mapping and GIS teaching.
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: water, hydrography, SHP, vector data, WGS84, OpenStreetMap, hydrology, lakes, rivers, geographic data
access: gated
trigger: 我国水域
keywordAliases: 全国水域矢量包, 中国水域shp数据, 我国水域shapefile
code: NSH-SHP-004
downloadType: baidu
panCode: zfsj
download: https://pan.baidu.com/s/1XID9kn0mMiPplZ94AoENnQ?pwd=zfsj
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 415.11 MB
---

> This data pack is extracted from the public hydrography data of **OpenStreetMap (OSM)** and contains two vector layers at **national scale** — **waterway lines** and **water polygons**. The coordinate system is **WGS84 (GCS_WGS_1984, latitude/longitude)**, delivered as Shapefiles (.shp) with **2 layers** and about **782,000 features**. The `.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx` files are all included, so the data can be loaded directly into QGIS / ArcGIS. It contains no administrative boundaries and represents only natural and artificial water bodies, making it a good base layer for hydrological analysis, hydrographic thematic mapping and GIS teaching.

![water_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_1.jpg)

![water_3](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_3.jpg)

## Data Content

The pack has **2 layers**, both with complete geometry and attribute tables:

- **Waterway lines**: **325,614** line features, with fields `osm_id` (OSM feature ID), `code` (feature code), `fclass` (feature class, such as river / stream / canal / ditch), `width` (width) and `name` (name). Covers rivers, streams, channels and canals nationwide.
- **Water polygons**: **456,700** polygon features, with fields `osm_id`, `code`, `fclass` and `name`. Covers lakes, reservoirs, ponds, aquaculture water surfaces and coastal sea areas.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-2026-09-17-water_d.jpeg" alt="water_d" style="zoom:50%;" />

## Coordinate System and Format

All layers use the **WGS84 geographic coordinate system** (GCS_WGS_1984, latitude/longitude, which overlays directly on mainstream basemaps such as Google, Amap and Tianditu). The `.prj` projection file ships with the pack, so there is no need to define the projection yourself. Each layer is a separate Shapefile dataset with `.shp / .shx / .dbf / .prj / .cpg` plus spatial indexes `.sbn / .sbx`; the text encoding is set to UTF-8 by `.cpg`.

![water_2](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_2.jpg)

## How to Use

1. **QGIS / ArcGIS**: use "Add Vector Layer" and select the `.shp` to load it; symbolize by `fclass` to distinguish rivers / lakes / reservoirs and other water body types.
2. **Python spatial analysis**: read it with `geopandas.read_file()` and map it with `matplotlib` / `keplergl`, or compute drainage density, river-network connectivity and lake-area statistics.
3. **WebGIS basemap**: convert to MBTiles / vector tiles with `tippecanoe`, or load into MapLibre / Leaflet as a hydrographic basemap.

## Notes on Use

- The data comes from the **OpenStreetMap** community and is shared under the ODbL licence; it is suitable for study, research and teaching cartography. For public use, comply with the OSM attribution and share-alike terms.
- The data contains **no** administrative boundaries or national-border representation and **must not** be used for formal map publication that requires a map review number; for national borders and coastlines, use the standard maps published by the Ministry of Natural Resources.
- The data is for study, research and teaching reference only; for commercial use, assess compliance risk yourself and obtain authorization.

## Use Cases

National-scale hydrological analysis, river-network / lake thematic mapping, GIS and hydrology teaching demonstrations, WebGIS hydrographic basemaps, and spatial research on ecology and water resources.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [China Rivers Interactive Map](/maps/cn-rivers)
