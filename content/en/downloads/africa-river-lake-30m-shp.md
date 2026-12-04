---
slug: africa-river-lake-30m-shp
title: Africa 30 m River and Lake Base Vector Data SHP (999,000 Water Polygons, WGS84)
summary: The Africa portion of the global 30 m river and lake base vector data, a single Shapefile with 999,000 water-body polygon features in the GCS_WGS_1984 geographic coordinate system, with the attribute GRIDCODE=60 identifying water. It covers the Nile, Congo and Niger river systems and the East African Great Lakes, and the archive is 116 MB — suitable for Africa-scale water mapping and water-area statistics.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: Africa, rivers and lakes, water bodies, 30m, SHP, vector data, WGS84, hydrology, East African Great Lakes, geographic data
access: gated
trigger: 非洲河湖30m
keywordAliases: 非洲河湖矢量, 非洲水体SHP, 非洲30m水体
code: NSH-GIS-039
download: https://pan.baidu.com/s/18YfKFxoBUjtyeXGUv0K1uA?pwd=en23
downloadType: baidu
panCode: en23
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 116 MB
---

> This data package is the **Africa portion** of the global 30 m resolution river and lake base vector data. The archive contains a single layer (file name `非洲_Intersect result.shp`) with **998,599 water-body polygon features**, geometry type Polygon, coordinate system **GCS_WGS_1984 (EPSG:4326 latitude/longitude)**, and the attribute-table field `GRIDCODE` is always **60** (the water-body class code in the 30 m global land-cover classification). The archive is about **116 MB**, about **224 MB** after extraction. All figures in this article were computed directly in Python from the file header and attribute table inside the archive.

## Data Content

A single Shapefile, with 8 files in the package (`.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx / .xml`):

- **Feature count**: 998,599 polygon features.
- **Attribute fields (2)**: `ID`, `GRIDCODE` (=60).
- **Size breakdown**: `.shp` 187.9 MB, `.dbf` 20.0 MB, `.sbn` 7.9 MB, `.shx` 7.6 MB.

The features come mainly from the river networks of the Nile, Congo, Niger and Zambezi systems, the East African Great Lakes such as Lake Victoria, Lake Tanganyika and Lake Malawi, and seasonal depression water bodies in the Sahara and Kalahari.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-feizhou.jpg" alt="Africa" style="zoom:67%;" />

## Data Sources and Processing

The data was produced by converting a 30 m resolution raster water layer with ArcGIS "Raster to Polygon" in batches by **5°×5°** tiles, then merging with "Intersect" clipped to the continental extent (the `Intersect result` in the layer name is the product of this step), corresponding to the 2010 baseline global land-cover water layer. The resulting characteristics:

1. **Water bodies are a collection of small polygons**: a river is cut into chains of small squares, with no dissolve and no centreline extraction, so the "feature count" is not the "number of rivers".
2. **Polygon size is highly polarised**: the smallest is a single 30 m raster cell, while the largest are giant patches such as Lake Victoria.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with `.prj` included.
- Text encoding: **UTF-8** (`.cpg` included).
- Geometry type: Polygon (shapeType=5), with coordinates in degrees. The attribute table does **not** contain `Shape_Length` / `Shape_Area`, so geometry must be computed yourself.

## How to Use

1. **QGIS / ArcGIS**: unzip and load directly; nearly a million polygons render normally on the desktop, and clipping by administrative boundaries for per-country statistics is the most convenient approach.
2. **Python spatial analysis**: `geopandas.read_file()` → `dissolve()` to merge adjacent patches → project to an equal-area coordinate system (EPSG:102022 for Africa, or EPSG:6933 globally) to compute water area.
3. **WebGIS**: the volume is moderate; after simplification, convert to GeoPackage / MBTiles for front-end maps.

## Known Data Issues (found in testing, important)

- **The file-header extent far exceeds the African continent**: the recorded extent is longitude **-179.15°—173.40°**, latitude **-54.04°—37.31°**, spanning almost all longitude bands and inconsistent with Africa itself (-17°—51°, 37°N—35°S). This appears to carry over the extent recorded by the upstream layer or to include offshore islands towards the Indian and Atlantic Oceans. **Before use, check the actual feature distribution in GIS, then clip by your study-area bbox or administrative boundary**; do not assume the package contains only Africa.
- **The layer name contains spaces** (`非洲_Intersect result`): command-line tools such as ogr2ogr and tippecanoe are sensitive to paths with spaces, so rename the file after extraction.
- **Attributes have no semantics**: only `ID` and `GRIDCODE`, with no water-body name, river order or similar fields.
- **30 m resolution limits**: seasonal floodplains, wadis and small streams may be missed.

## Notes on Use

- The data contains only water-body outlines and **no administrative boundaries or national-border drawing**; where national borders are shown, the official standard maps must be used.
- For study, research and teaching reference only; for commercial use, confirm authorization with the original land-cover data provider yourself.

## Use Cases

Per-country water-area statistics in Africa, river-network mapping of the Nile and Congo basins, boundary extraction of the East African Great Lakes, baseline for seasonal water-body change in the Sahel, water-resource and drought research, and accuracy-validation reference for remote-sensing water extraction.

## Same Series

This page is a single regional package. For the **complete global version** (7 regions combined, 22.765 million polygons, 2.82 GB), download:

- [Global 30 m River and Lake Base Vector Data SHP (7-Region Collection)](/downloads/global-river-lake-30m-shp)

Other regional packages:

- [Eurasia 30 m River and Lake Base Vector Data SHP](/downloads/eurasia-river-lake-30m-shp) (12.047 million polygons, 1.39 GB)
- [North America 30 m River and Lake Base Vector Data SHP](/downloads/namerica-river-lake-30m-shp) (6.792 million polygons, 988 MB)
- [South America 30 m River and Lake Base Vector Data SHP](/downloads/samerica-river-lake-30m-shp) (1.394 million polygons, 188 MB)
- [Oceania 30 m River and Lake Base Vector Data SHP](/downloads/oceania-river-lake-30m-shp) (903,000 polygons, 80 MB)
- [Southeast Asia 30 m River and Lake Base Vector Data SHP (incl. Hawaiian Island Chain)](/downloads/seasia-river-lake-30m-shp) (554,000 polygons, 53 MB)
- [Greenland 30 m River and Lake Base Vector Data SHP](/downloads/greenland-river-lake-30m-shp) (77,000 polygons, 12 MB)

For a Chinese water-system layer **with river names and orders**, see [China 1–5 Order Water System SHP Data](/downloads/cn-zhuyao-shuixi-shp).
