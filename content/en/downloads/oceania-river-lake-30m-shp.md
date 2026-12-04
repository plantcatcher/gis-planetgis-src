---
slug: oceania-river-lake-30m-shp
title: Oceania 30m River and Lake Base Vector Data SHP (903,000 water-body polygons, WGS84)
summary: The Oceania part of the global 30 m river and lake base vector data, a single Shapefile with 903,342 water-body polygon features in the GCS_WGS_1984 geographic coordinate system. The attribute GRIDCODE=60 marks water bodies, the layer covers Australia, New Zealand and the South Pacific islands, the file header records latitudes down to 54.7°S, and the archive is 80 MB.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: Oceania, rivers and lakes, water bodies, 30m, SHP, vector data, WGS84, hydrology, Australia, geographic data
access: gated
trigger: 大洋洲河湖30m
keywordAliases: 大洋洲河湖矢量, 澳洲水体SHP, 大洋洲30m水体
code: NSH-GIS-040
download: https://pan.baidu.com/s/1mVIRmSDozlpzNTvmsIM9Pw?pwd=qcid
downloadType: baidu
panCode: qcid
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 80 MB
---

> This package is the **Oceania part** of the global 30 m resolution river and lake base vector data. The archive contains a single layer (file name `大洋洲_intersect_result.shp`) with **903,342 water-body polygon features**, geometry type Polygon, coordinate system **GCS_WGS_1984 (EPSG:4326 geographic)**, and a file header recording the extent **longitude 113.04°–178.48°, latitude 54.70°S–10.00°S**. The attribute `GRIDCODE` is constantly **60** (the water-body class code in the 30 m global land-cover classification). The archive is about **80 MB**, expanding to about **176 MB**. All figures on this page were computed directly by Python from the file header and attribute table inside the archive.

## Data Content

A single Shapefile, with 8 files in the package (`.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx / .xml`):

- **Feature count**: 903,342 polygon features.
- **Attribute fields (2)**: `ID`, `GRIDCODE` (=60).
- **Size breakdown**: `.shp` 143.5 MB, `.dbf` 18.1 MB, `.sbn` 7.2 MB, `.shx` 6.9 MB.

The features come mainly from salt lakes and seasonal drainage networks on the Australian mainland (the Lake Eyre area accounts for a large share), the river systems of Tasmania and southern New Guinea, the lakes and rivers of New Zealand, and the lagoons and coastal waters of South Pacific islands.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-dayang.jpg" alt="Oceania rivers and lakes" style="zoom:67%;" />

## Data Sources and Processing

The data was converted in batches from a 30 m resolution raster water-body layer with the ArcGIS "Raster to Polygon" tool in 5°×5° tiles, then clipped to continental extent with "Intersect" (the `intersect_result` in the layer name is the product of this step) and merged. It corresponds to the 2010 baseline year of the global land-cover water layer. The resulting characteristics:

1. **Water bodies are a collection of fragments**: rivers are cut into strings of small blocks, with no dissolve or centreline extraction, so the "feature count" does not equal the "number of rivers".
2. **Polygon sizes are polarized**: from a single 30 m raster cell up to the vast salt-lake shell of Lake Eyre.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with the `.prj` included in the package.
- Text encoding: **UTF-8** (`.cpg` included in the package).
- Geometry type: Polygon (shapeType=5), coordinate unit degrees. The attribute table **does not** contain `Shape_Length` / `Shape_Area`, so geometry must be computed separately.

## How to Use

1. **QGIS / ArcGIS**: load directly after extraction; 900,000 polygons run smoothly on the desktop, and can be overlaid directly on Australian administrative divisions for state-level statistics.
2. **Python spatial analysis**: `geopandas.read_file()` → `dissolve()` to merge adjacent patches → project to an equal-area coordinate system (EPSG:3577 for Australia, EPSG:6933 globally) to compute water area; dry-wet changes of salt lakes can be analysed together with multi-temporal imagery.
3. **WebGIS**: the volume is small; simplify and convert to GeoPackage / MBTiles for use in MapLibre / Leaflet.

## Known Data Issues (found in testing, important)

- **The northern latitude boundary stops at 10°S**: island water bodies between the equator and 10°S (northern New Guinea, eastern Indonesia, etc.) are not in this package and require the [Southeast Asia package](/downloads/seasia-river-lake-30m-shp). The two packages overlap between 10°S and 18.8°S, so deduplicate after merging.
- **Dry salt lakes are counted as water bodies**: salt-crust depressions in central Australia are often classified as water/wetland in land cover, so exclude them or overlay precipitation/water-frequency data for "permanently wet" statistics.
- **Attributes carry no semantics**: only `ID` and `GRIDCODE`, with no water-body name, river order or similar fields.
- **30 m resolution limits**: seasonal streams and coastal lagoons smaller than one pixel are missed.

## Notes on Use

- The data contains water-body outlines only, **without any administrative boundaries or national border depictions**; where national borders are represented, the official standard map must be used.
- For study, research and teaching reference only; for commercial use, confirm licensing with the original land-cover data provider.

## Use Cases

State-level water and salt-lake statistics for Australia, lake and reservoir mapping for New Zealand, extraction of lagoons and coastal waters in South Pacific island countries, baselines for seasonal water-body change in arid regions, land-water masks for hydrological models, and reference validation for remote-sensing water extraction.

## Same Series

This page is a single regional package. For the **complete global version** (7 regions combined, 22.765 million polygons, 2.82 GB), download:

- [Global 30m River and Lake Base Vector Data SHP (7-region collection)](/downloads/global-river-lake-30m-shp)

Other regional packages:

- [Eurasia 30m River and Lake Base Vector Data SHP](/downloads/eurasia-river-lake-30m-shp) (12.047 million polygons, 1.39 GB)
- [North America 30m River and Lake Base Vector Data SHP](/downloads/namerica-river-lake-30m-shp) (6.792 million polygons, 988 MB)
- [South America 30m River and Lake Base Vector Data SHP](/downloads/samerica-river-lake-30m-shp) (1.394 million polygons, 188 MB)
- [Africa 30m River and Lake Base Vector Data SHP](/downloads/africa-river-lake-30m-shp) (999,000 polygons, 116 MB)
- [Southeast Asia 30m River and Lake Base Vector Data SHP (including the Hawaiian chain)](/downloads/seasia-river-lake-30m-shp) (554,000 polygons, 53 MB)
- [Greenland 30m River and Lake Base Vector Data SHP](/downloads/greenland-river-lake-30m-shp) (77,000 polygons, 12 MB)

For a Chinese river network layer **with river names and orders**, see [China 1–5 Order River System SHP Data](/downloads/cn-zhuyao-shuixi-shp).
