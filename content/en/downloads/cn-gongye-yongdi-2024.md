---
slug: cn-gongye-yongdi-2024
title: 2024 National Industrial Land Vector Data SHP (WGS84, Polygon, 134,000 parcels)
summary: A 2024 nationwide industrial land vector dataset extracted from OpenStreetMap (OSM) land-use data, in Shapefile format, with 134,589 industrial land polygon features, in the WGS84 coordinate system, with attributes for land-use type and name — suitable for analysing industrial land distribution, industrial agglomeration and territorial spatial planning.
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: industrial land, national industrial land, land use, OSM, Shapefile, WGS84, vector data, industrial parcels, territorial space, geographic data
access: gated
trigger: 全国工业用地矢量数据
keywordAliases: 工业用地矢量, 工业用地数据, 工业用地shp
code: NSH-GIS-014
download: https://downloads.planetgis.cn/GIS/cn-gongye-yongdi-2024.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 17.95 MB
---

> This dataset is **2024 national industrial land vector data**, extracted from OpenStreetMap (OSM) land-use data and provided as a Shapefile with **134,589** industrial land polygon features. The coordinate system is **GCS_WGS_1984 (WGS84, EPSG:4326 latitude/longitude)**; the attributes include osm_id, code, fclass (land-use type) and name (name), and it can be used directly in QGIS / ArcGIS / Python for industrial land distribution mapping. It carries **no official map review number**.

View the distribution directly in a browser: open the [China Industrial Land Distribution Interactive Map](/maps/cn-gongye-yongdi-2024), filter by province / city, click a parcel to see its name and area, and download the complete dataset with one click.



![gy_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_1.jpg)

![gy_5](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_5.jpg)

![gy_2](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_2.jpg)

![gy_3](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_3.jpg)

![gy_4](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_4.jpg)



## Data Content

- **National industrial land (Polygon, 134,589 features)**: the polygon boundaries of individual industrial parcels, with the following attribute fields:
  - `osm_id`: OSM feature ID;
  - `code`: land-use type code;
  - `fclass`: land-use type (e.g. industrial and its subtypes);
  - `name`: parcel name (empty for some features).
- The data covers the whole country and is suitable for analysing total industrial land, spatial agglomeration and urban industrial land structure.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_list.jpg" alt="gy_list" style="zoom:67%;" />

## Coordinate System and Format

The coordinate system is **WGS84 geographic (EPSG:4326, latitude/longitude)**; the `.prj` is included in the package and recognised directly by mainstream GIS software, so there is no need to define the projection yourself. It aligns naturally with base maps such as Tianditu, OSM and Google.

## How to Use

1. **QGIS / ArcGIS**: use "Add Vector Layer" and select the .shp to load it; graduated symbology by fclass shows the industrial land distribution at a glance.
2. **Python spatial analysis**: read it with `geopandas.read_file()`, plot with `matplotlib` / `keplergl`, or run a spatial join with administrative polygons to count industrial land area by province and city.
3. **WebGIS base map**: convert to GeoJSON with `ogr2ogr`, generate vector tiles with `tippecanoe`, and display them in MapLibre / Leaflet.

## Notes on Use

- This data comes from OpenStreetMap crowdsourced data and carries **no official map review number**; administrative and national boundaries follow OSM. For public or formal use, check the latest standard maps of the Ministry of Natural Resources and the expression of the ten-dash line in the South China Sea.
- **It is strictly prohibited** to delete, alter, displace or distort any administrative boundary, national border or the ten-dash line in the South China Sea. The data is for study, research and teaching mapping reference only; for commercial use, apply to the competent authority for authorization yourself.
- OSM data has local gaps and errors; base analytical conclusions on official statistics.

## Use Cases

Industrial land distribution and agglomeration analysis, research on urban industrial land structure, site-selection reference for development zones and industrial parks, territorial spatial planning teaching, and WebGIS thematic base maps of industrial land.
