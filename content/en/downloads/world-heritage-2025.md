---
slug: world-heritage-2025
title: 2025 World Heritage List Vector Dataset SHP (1,248 sites worldwide + 59 in China · WGS84)
summary: A spatial vector dataset of the 2025 World Heritage List, containing 1,248 World Heritage sites worldwide (972 cultural, 235 natural, 41 mixed) plus a separate China subset of 59 sites. Shapefile format, WGS84 coordinate system, 49 multilingual and inscription-criteria attribute fields, ready for spatial analysis and World Heritage thematic mapping in QGIS / ArcGIS / Python.
date: 2026-09-20
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: World Heritage, World Heritage List, UNESCO, SHP, vector data, WGS84, cultural heritage, natural heritage, geographic data
access: gated
trigger: 世界遗产名录2025
keywordAliases: 世界遗产SHP, 世界遗产矢量, 世界遗产名录数据
code: NSH-WH-001
download: https://downloads.planetgis.cn/GIS/world-heritage-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 1.33 MB
---

> This dataset is **spatial vector data of the 2025 World Heritage List**, compiled from the spatial data of the list published by the UNESCO World Heritage Centre. The coordinate system is **GCS_WGS_1984 (EPSG:4326, WGS84 geographic coordinates)**, the encoding is **UTF-8**, and it is provided as Shapefile (.shp); the archive is about **1.33 MB**. It has **no official map review number** — it is an international public dataset, and the field structure matches the official UNESCO schema.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_2.jpg" alt="sjyc_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_3.jpg" alt="sjyc_3" style="zoom:50%;" />

## Data Content

The archive contains **2 Shapefile datasets**:

- **Global dataset (2025 World Heritage List dataset)**: **1,248** World Heritage features in total, of which **972** are cultural, **235** natural and **41** mixed; by region, 579 in Europe and North America, 303 in Asia-Pacific, 153 in Latin America and the Caribbean, 112 in Africa and 97 in the Arab States (a few transnational properties are counted in more than one region).
- **China subset (2025 World Heritage List dataset_China)**: **59** sites, including Mount Tai, the Great Wall, the Imperial Palaces of the Ming and Qing Dynasties, the Mogao Caves, the Mausoleum of the First Qin Emperor and the Terracotta Warriors, Mount Huangshan, Jiuzhaigou Valley and others.

Each dataset's attribute table has **49 fields**; the core fields include `name_zh` / `name_en` (Chinese and English names), `category` (heritage category: Cultural/Natural/Mixed), `criteria_t` (inscription criteria i–x), `region_en` (region), `states_nam` (state party), `date_inscr` (year inscribed), `longitude` / `latitude` (centroid coordinates), `danger` (whether endangered), `iso_code` (ISO country code), etc. You can filter and count by category, region or country, or apply graduated colours on the map.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_1.jpg" alt="sjyc_1" style="zoom:50%;" />



## Coordinate System and Format

All layers use the **GCS_WGS_1984 / EPSG:4326** geographic coordinate system (latitude/longitude); the `.prj` projection file ships with the package, so there is no need to define the projection yourself. Each dataset comes complete with `.shp / .shx / .dbf / .prj / .cpg`; the global dataset also includes `.sbn / .sbx` spatial indexes and `.xml` metadata. The text encoding is specified by `.cpg` (UTF-8), so Chinese names display correctly.

## How to Use

1. **QGIS / ArcGIS**: load directly with "Add Vector Layer" and select the .shp; colour by `category` to distinguish cultural / natural / mixed heritage, or count by `region_en` by continent.
2. **Python spatial analysis**: read with `geopandas.read_file()`, plot with `matplotlib` / `keplergl`, or count by country / region and run kernel density analysis.
3. **WebGIS visualization**: convert to MBTiles / Vector PG with `tippecanoe`, or import into MapLibre / Leaflet / Cesium to build an interactive World Heritage distribution map.
4. **Teaching and outreach**: use the `longitude` / `latitude` centroids to locate sites quickly in Google Earth / Tianditu and create a World Heritage tour feature.

## Notes on Use

- This data is a **public dataset of the UNESCO World Heritage Centre**. For public use, citing the source (UNESCO World Heritage Centre) and the data year is recommended; the official meanings of the attribute fields follow UNESCO's published documentation.
- The data is a spatial representation of point / polygon features. When making maps involving China and its surrounding areas, you **must not** alter the drawing of national boundaries, administrative boundaries or the South China Sea ten-dash line; public use must comply with the Regulations on the Administration of Maps and the confidentiality rules for surveying and mapping results.
- WGS84 differs at centimetre level from CGCS2000, which is commonly used for official maps in China; before use in formal publication or teaching wall maps, check the latest official data and coordinate datum.
- The data is for reference only in study, research and teaching cartography; for commercial use, apply to the data provider for authorization.

## Use Cases

World Heritage distribution thematic maps; research on the spatial pattern of cultural / natural heritage; geography and history teaching and outreach; cultural tourism route visualization; illustrations for news and reports using UNESCO list data; introductory spatial analysis exercises in QGIS / ArcGIS, etc.
