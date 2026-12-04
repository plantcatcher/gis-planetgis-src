---
slug: samerica-river-lake-30m-shp
title: South America 30 m River and Lake Base Vector Data SHP (1.394 Million Water Polygons, WGS84)
summary: The South America portion of the global 30 m river and lake base vector data. A single Shapefile contains 1.394 million water polygon features in the GCS_WGS_1984 latitude/longitude coordinate system, with the attribute GRIDCODE=60 identifying water bodies. It covers the Amazon and Río de la Plata systems, Andean high-mountain lakes and Patagonian glacial lakes; the archive is 188 MB, suitable for South America-scale water mapping and water area statistics.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: South America, rivers and lakes, water bodies, 30m, SHP, vector data, WGS84, hydrology, Amazon, geographic data
access: gated
trigger: 南美洲河湖30m
keywordAliases: 南美洲河湖矢量, 南美水体SHP, 南美30m水体
code: NSH-GIS-038
download: https://pan.baidu.com/s/1kJhdBp9vpq0Dj8VQp-5P0A?pwd=piu3
downloadType: baidu
panCode: piu3
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 188 MB
---

> This package is the **South America portion** of the global 30 m resolution river and lake base vector data. The archive contains a single layer (file name `南美洲_intersect result.shp`) with **1,394,070 water polygon features**, geometry type Polygon, coordinate system **GCS_WGS_1984 (EPSG:4326 latitude/longitude)**; the file header records an extent of **longitude -81.32° to -34.80°, latitude 55.91°S to 14.86°N**. The `GRIDCODE` attribute is always **60** (the water body class code in the 30 m global land cover classification). The archive is about **188 MB** and expands to about **345 MB**. All figures on this page were calculated by Python reading the file header and attribute table directly from the archive.

## Data Content

A single Shapefile, 8 files in the package (`.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx / .xml`):

- **Feature count**: 1,394,070 polygon features.
- **Attribute fields (2)**: `ID`, `GRIDCODE` (=60).
- **Size breakdown**: `.shp` 294.7 MB, `.dbf` 27.9 MB, `.sbn` 11.2 MB, `.shx` 10.6 MB.

The features come mainly from the river networks of the Amazon and Río de la Plata systems, lakes and reservoirs in Brazil and Argentina, and high-mountain and glacial lakes in the Andes and Patagonia.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-nanmei.jpg" alt="nanmei" style="zoom:67%;" />

## Data Sources and Processing

The data was produced by batch-converting a 30 m resolution raster water layer with ArcGIS "Raster to Polygon" in 5°×5° tiles, then clipping by continent extent with "Intersect" (the `intersect result` in the layer name is a product of this step) and merging, corresponding to the 2010 baseline global land cover water layer. This produces the following characteristics:

1. **Water bodies are a collection of fragments**: rivers are cut into strings of small blocks, without dissolve or centreline extraction, so the "feature count" is not the "number of rivers."
2. **Extreme size range**: polygons range from a single 30 m raster cell to entire large lakes/reservoirs and wide river surfaces.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with the `.prj` file included.
- Text encoding: **UTF-8** (the `.cpg` file is included).
- Geometry type: Polygon (shapeType=5), coordinates in degrees. The attribute table does **not** contain `Shape_Length` / `Shape_Area`; compute the geometry yourself.

## How to Use

1. **QGIS / ArcGIS**: load directly after unzipping; 1.39 million polygons render fine on the desktop, but use a single fill colour for symbology to avoid slowing things down with graduated rendering.
2. **Python spatial analysis**: `geopandas.read_file()` → `dissolve()` adjacent patches → project to an equal-area coordinate system (EPSG:5880 for South America, EPSG:6933 globally) to compute water area; combine with administrative boundaries for per-country statistics.
3. **WebGIS**: moderate volume; simplify, then convert to GeoPackage or MBTiles to plug into MapLibre / Leaflet.

## Known Data Issues (found in testing, important)

- **File header longitude limit -34.80°**: more easterly Brazilian offshore islands such as Fernando de Noronha (-32.4°) are not in this package; keep this in mind for Brazil-wide statistics.
- **Layer name contains a space** (`南美洲_intersect result`): some command-line tools (ogr2ogr, tippecanoe) are sensitive to paths with spaces; rename it to something like `samerica_water.shp` before processing.
- **Attributes have no semantics**: only `ID` and `GRIDCODE`, with no water body name or river level fields.
- **30 m resolution limit**: small streams, seasonal floodplains and water surfaces smaller than one pixel are missed.

## Notes on Use

- The data contains water body outlines only and **no administrative boundaries or national border depictions**; where national borders are shown, use the official standard maps.
- For study, research and teaching reference only; for commercial use, confirm authorization with the original land cover data provider.

## Use Cases

Amazon and Río de la Plata basin river network mapping, per-country water area statistics in South America, extraction of Andean high-mountain lakes and Patagonian glacial lakes, baseline for wetlands and surface water change, land-water mask for hydrological models, and reference for validating remote sensing water extraction results.

## Same Series

This page covers a single continental package. For the **complete global version** (7 regions combined, 22.765 million polygons, 2.82 GB), download:

- [Global 30 m River and Lake Base Vector Data SHP (7-Region Collection)](/downloads/global-river-lake-30m-shp)

Other continental packages:

- [Eurasia 30 m River and Lake Base Vector Data SHP](/downloads/eurasia-river-lake-30m-shp) (12.047 million polygons, 1.39 GB)
- [North America 30 m River and Lake Base Vector Data SHP](/downloads/namerica-river-lake-30m-shp) (6.792 million polygons, 988 MB)
- [Africa 30 m River and Lake Base Vector Data SHP](/downloads/africa-river-lake-30m-shp) (999,000 polygons, 116 MB)
- [Oceania 30 m River and Lake Base Vector Data SHP](/downloads/oceania-river-lake-30m-shp) (903,000 polygons, 80 MB)
- [Southeast Asia 30 m River and Lake Base Vector Data SHP (including the Hawaiian island chain)](/downloads/seasia-river-lake-30m-shp) (554,000 polygons, 53 MB)
- [Greenland 30 m River and Lake Base Vector Data SHP](/downloads/greenland-river-lake-30m-shp) (77,000 polygons, 12 MB)

For a China water system layer **with river names and levels**, see [China Level 1-5 River Systems SHP Data](/downloads/cn-zhuyao-shuixi-shp).
