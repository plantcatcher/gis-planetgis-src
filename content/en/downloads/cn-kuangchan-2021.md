---
slug: cn-kuangchan-2021
title: National Mineral Deposit Distribution Vector Data SHP (2021 Edition, WGS84, Point, 228,000 Sites)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-17-dl-cn-kuangchan-2021-cover-v2.jpg
summary: Vector dataset of the publicly released "National Mineral Deposit Distribution (2021 Edition)" inventory, Shapefile format, with 228,189 deposit records (228,000 valid point locations), WGS84 coordinate system. Attributes include deposit name, mineral type (458 fine categories), deposit size, utilization status, geological work level, deposit genesis and transport location — suited to mineral resource distribution, mining economics and metallogenic analysis.
date: 2026-10-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: mineral distribution, mineral deposits, mineral resources, coal, iron ore, non-ferrous metals, precious metals, rare earths, SHP, vector data, WGS84, geographic data
access: gated
trigger: 全国矿产分布
keywordAliases: 矿产地矢量, 矿产shp数据, 全国矿产地分布
code: NSH-GIS-056
download: https://pan.baidu.com/s/1tlRg8Ct8w5eRybBMEb6bWQ?pwd=zp5x
downloadType: baidu
panCode: zp5x
format: SHP (ZIP archive with CSV)
size: 21.7 MB
---

> This dataset is the **National Mineral Deposit Distribution (2021 Edition)** vector data, provided as a Shapefile with **228,189** deposit records (**228,188** valid coordinate points, Point features). The coordinate system is **GCS_WGS_1984 (WGS84, EPSG:4326 latitude/longitude)**. Attributes include deposit name, mineral type, deposit size, utilization status, geological work level, deposit genesis and transport location, ready for direct use in QGIS / ArcGIS / Python for mineral resource distribution and metallogenic analysis. **This is a third-party compilation of public materials, with no official map approval number.**

View the distribution directly in your browser: open the [National Mineral Distribution interactive map](/maps/cn-kuangchan-2021), which supports filtering by mineral category / size / utilization status / province and city, search by name, scatter and heatmap views, and click-through details for each deposit. If you do not want to install GIS software, the interactive map is enough to start with.

## Data Content

The archive contains the same dataset in three forms, to be used as needed:

- **全国矿产地分布_2021版.shp (Point, 228,189 records)**: vector point features, with the following attribute fields:
  - `OBJECTID` / `序号`: record number;
  - `矿产地`: deposit name (empty for some records);
  - `Longitude` / `Latitude`: longitude and latitude (WGS84);
  - `交通位置`: description of external transport access to the mining area (partly empty);
  - `利用现状`: original wording for producing / mining / undeveloped / closed / under construction / suspended, etc.;
  - `地质工作程度`: exploration / detailed survey / reconnaissance survey / pre-survey / investigation, etc.;
  - `矿床成因`: hydrothermal / sedimentary / magmatic / placer deposits, etc.;
  - `矿种`: mineral types separated by enumeration commas (e.g. "tin ore, niobium ore, tantalum ore"), 458 fine categories in total;
  - `规模`: super-large / exceptionally large / large / medium / small / mineral occurrence / mineralization point, etc.
- **全国矿产地分布（2021版）.csv (26 MB)**: the original inventory table, with fields identical to the SHP attribute table, convenient for direct processing in Excel / pandas.
- The rest are Shapefile auxiliary files (.dbf / .shx / .prj / .cpg / .sbn / .sbx / metadata .xml).

Size distribution for reference: 46 super-large, 581 exceptionally large, 12,102 large, 20,103 medium, 108,295 small, 20,990 mineral occurrences, 6,846 mineralization points, and 59,225 unlabelled; about 107,000 sites are currently "being mined".

## Coordinate System and Format

The coordinate system is **WGS84 geographic (EPSG:4326, latitude/longitude)**. The `.prj` file ships in the package and is recognized by mainstream GIS software; overlaying Tianditu / OSM basemaps needs no correction, while overlaying Amap / Tencent basemaps requires attention to the GCJ-02 offset (about 100–700 m).

## How to Use

1. **QGIS / ArcGIS**: choose "Add Vector Layer" and select the .shp to load it. Colour by `矿种` (mineral type) and symbolize by `规模` (size) to quickly reproduce the interactive map on this site.
2. **Python spatial analysis**: read it with `geopandas.read_file()`, spatial-join it with administrative polygons to count mineral resources per province, or produce interactive maps with `folium` / `keplergl`.
3. **Excel / pandas**: open the CSV directly for pivot statistics — pivoting by mineral type, size or province is a one-liner.

## Notes on Use

- This data is a third-party compilation of a publicly released inventory, **without an official map approval number**. Attributes such as mineral type, size and coordinates follow the original table; point accuracy is roughly township–village level and **must not be used as mining-area boundaries, wellhead coordinates or reserve figures**.
- For formal exploration, reserve accounting, mining rights and planning work, use the authoritative data and latest standard maps issued by the natural resources authorities.
- Deposits in Taiwan Province, Hong Kong, Macao and the waters of the South China Sea islands are largely absent from this inventory, a limitation of the source's coverage.
- The data is for study, research and teaching cartography only; for commercial use, verify data copyright and licensing yourself.

## Use Cases

Mineral resource distribution and metallogenic analysis, mining economics and resource-city research, geology teaching and popular-science mapping, prospecting-direction and metallogenic-belt thematic maps, WebGIS mineral thematic basemaps.

## Related Pages

- 👉 **[National Mineral Distribution interactive map](/maps/cn-kuangchan-2021)**: 228,000 deposits plotted online, coloured by mineral category, filterable by province and city, with scatter and heatmap views — no software required.
