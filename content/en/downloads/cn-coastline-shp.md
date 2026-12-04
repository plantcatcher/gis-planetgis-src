---
slug: cn-coastline-shp
title: China Coastline Vector Data SHP (WGS84, Single Layer)
summary: A China coastline vector dataset in Shapefile format, GCS_WGS_1984 (EPSG:4326) geographic coordinate system, with a single layer "China Coastline" containing 2 features. The .shp/.shx/.dbf/.prj/.sbn/.sbx set is complete, ready for use in QGIS / ArcGIS / Python for coastal zone analysis and sea-level rise simulation basemaps.
date: 2026-09-19
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: coastline, China coastline, SHP, vector data, WGS84, QGIS, coastal zone, geographic data
access: gated
trigger: 中国海岸线
keywordAliases: 海岸线矢量, 中国海岸线shp, 海岸线数据
code: NSH-CL-001
download: https://downloads.planetgis.cn/GIS/cn-coastline-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_2.jpg
format: SHP (ZIP archive)
size: 0.22 MB
home: true
homeOrder: 5
---

> This dataset is **China coastline vector data**, provided as Shapefile (.shp); the archive is about **0.22 MB**. The coordinate system is **GCS_WGS_1984 (EPSG:4326, WGS84 geographic coordinates, latitude/longitude)**, explicitly defined via DefineProjection on 2026-01-19. It is a **single layer, "China Coastline"**, with **2** coastline features; the attribute table contains only the `OBJECTID` field and carries **no official map review number** — please observe the compliance requirements described under Notes on Use.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_1.jpg" alt="sealine_1" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_2.jpg" alt="sealine_2" style="zoom:50%;" />

## Data Content

The dataset is **1 layer** with a very simple structure:

- **China Coastline**: 2 features covering the mainland coastline and the island coastline (or two segments split by section); the geometry is complete and loads directly.
- The only attribute field is `OBJECTID` (feature sequence number); there are no additional classification / name fields, so it works as a basemap line or participates in overlay analysis without relying on the attribute table.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_list.jpg" alt="s_list" style="zoom:50%;" />



## Coordinate System and Format

The layer uses the **GCS_WGS_1984 / EPSG:4326** geographic coordinate system (latitude/longitude); the `.prj` file ships with the package, so no projection definition is needed. The file set is complete with `.shp / .shx / .dbf / .prj / .sbn / .sbx` and `.shp.xml` metadata (there is no separate `.cpg`; the Chinese layer name is read as UTF-8 by default).

## How to Use

1. **QGIS / ArcGIS**: use "Add Vector Layer" and select the .shp to load it; buffer along the line, measure coastline length, or overlay an administrative basemap.
2. **Python spatial analysis**: read with `geopandas.read_file()` and plot with `matplotlib` / `cartopy`, or overlay and clip against DEM and sea-level rasters.
3. **WebGIS basemap**: convert to MBTiles / Vector PG with `tippecanoe`, or import into MapLibre / Leaflet as a coastline basemap.

## Notes on Use

- The data has **no official map review number** and is a compiled result. Public use must comply with the Regulations on the Administration of Maps and the confidentiality rules for surveying and mapping results. The coastline touches sensitive areas such as the South China Sea islands; do **not** delete, alter, displace or distort any national border, administrative boundary, the ten-dash line in the South China Sea, or islands and reefs.
- The coordinate system is **WGS84**, which differs from the **CGCS2000** commonly used for official mapping in China at the centimetre level. Before formal publication or use in surveying results, convert the coordinates and check against the latest official data.
- The data is for study, research and teaching cartography reference only. For commercial use, apply to the competent authority or the data provider for authorization.

## Use Cases

Coastal zone and sea-level rise simulation basemaps, coastal city spatial analysis, marine / coastal thematic mapping, coastline length measurement, WebGIS coastline basemaps, overlaying coastlines on remote sensing imagery, etc.





<div class="shot-grid">
<img alt="Page 1" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_1.jpg" />
<img alt="Page 2" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_2.jpg" />
<img alt="Page 3" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_3.jpg" />
<img alt="Page 4" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_4.jpg" />
<img alt="Page 5" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_5.jpg" />

</div>
