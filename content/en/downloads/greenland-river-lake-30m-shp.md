---
slug: greenland-river-lake-30m-shp
title: Greenland 30m River and Lake Base Vector Data SHP (77,000 water-body polygons, WGS84)
summary: The Greenland part of the global 30 m river and lake base vector data, a single Shapefile with 77,064 water-body polygon features in the GCS_WGS_1984 geographic coordinate system. The attribute GRIDCODE=60 marks water bodies, the layer covers meltwater lakes, rivers and coastal waters along the margin of the Greenland ice sheet, and the archive is only 12 MB — the smallest of the seven regional packages.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: Greenland, rivers and lakes, water bodies, 30m, SHP, vector data, WGS84, hydrology, glaciers, geographic data
access: gated
trigger: 格陵兰河湖30m
keywordAliases: 格陵兰河湖矢量, 格陵兰水体SHP, 格陵兰30m水体
code: NSH-GIS-042
download: https://pan.baidu.com/s/1JxdA3RPpqKS20E_1rgpuKg?pwd=8p9c
downloadType: baidu
panCode: 8p9c
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 12 MB
---

> This package is the **Greenland part** of the global 30 m resolution river and lake base vector data. The archive contains a single layer (file name `格陵兰岛_Intersect result.shp`) with **77,064 water-body polygon features**, geometry type Polygon, coordinate system **GCS_WGS_1984 (EPSG:4326 geographic)**, and a file header recording the extent **longitude -71.85°–-13.21°, latitude 37.75°N–81.88°N**. The attribute `GRIDCODE` is constantly **60** (the water-body class code in the 30 m global land-cover classification). The archive is about **12 MB**, expanding to about **20 MB** — the smallest and easiest to start with of the seven regional packages. All figures on this page were computed directly by Python from the file header and attribute table inside the archive.

## Data Content

A single Shapefile, with 8 files in the package (`.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx / .xml`):

- **Feature count**: 77,064 polygon features.
- **Attribute fields (2)**: `ID`, `GRIDCODE` (=60).
- **Size breakdown**: `.shp` 17.3 MB, `.dbf` 1.5 MB, `.sbn` 0.7 MB, `.shx` 0.6 MB.

The features consist mainly of **proglacial lakes, meltwater rivers and coastal fjord waters** along the margin of the Greenland ice sheet; the ice-sheet interior itself has no water-body features. For those studying ice-sheet ablation, proglacial lake expansion and Arctic freshwater flux, this is a rare 30 m baseline dataset.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-gelinglan.jpg" alt="Greenland rivers and lakes" style="zoom:67%;" />

## Data Sources and Processing

The data was converted in batches from a 30 m resolution raster water-body layer with the ArcGIS "Raster to Polygon" tool in 5°×5° tiles, then clipped to extent with "Intersect" (the `Intersect result` in the layer name is the product of this step). It corresponds to the 2010 baseline year of the global land-cover water layer. The resulting characteristics:

1. **Water bodies are a collection of fragments**: meltwater rivers are cut into strings of small blocks, with no dissolve or centreline extraction, so the "feature count" does not equal the "number of rivers".
2. **Polygon sizes are polarized**: from a single 30 m raster cell up to whole proglacial lakes of several square kilometres.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with the `.prj` included in the package.
- Text encoding: **UTF-8** (`.cpg` included in the package).
- Geometry type: Polygon (shapeType=5), coordinate unit degrees. The attribute table **does not** contain `Shape_Length` / `Shape_Area`, so geometry must be computed separately.
- ⚠️ High-latitude areas are extremely enlarged under Web Mercator (EPSG:3857); use a polar projection for mapping (such as EPSG:3413, the Greenland Lambert Conformal Conic, or EPSG:3995, the Arctic Polar Stereographic).

## How to Use

1. **QGIS / ArcGIS**: load directly after extraction; 77,000 polygons are very light and can be overlaid confidently with ice-sheet boundaries and ice-flow velocity data.
2. **Python spatial analysis**: `geopandas.read_file()` → `dissolve()` to merge adjacent patches → project to EPSG:3413 to compute lake area; use `sjoin` by basin or ice-flow sector to count meltwater-lake numbers and area change.
3. **WebGIS**: the smallest package of all; after conversion to GeoJSON it can even be loaded directly in MapLibre / Leaflet (remember to switch to a polar projection).

## Known Data Issues (found in testing, important)

- **Possible duplication with the North America package**: the North America package's file-header extent (longitude -179.13°–179.66°, latitude 27.12°S–81.66°N) fully covers Greenland's range, so the two packages may contain overlapping features over Greenland. **Deduplicate or clip to the island boundary before doing whole-North-America statistics**, and do not simply add the feature counts of the two packages.
- **The layer name contains a space** (`格陵兰岛_Intersect result`): command-line tools such as ogr2ogr and tippecanoe are sensitive to spaces in paths, so rename the file after extraction.
- **Attributes carry no semantics**: only `ID` and `GRIDCODE`, with no lake name, area, type or similar fields.
- **The time slice is the 2010 baseline year**: proglacial lakes vary greatly from year to year, so trend analysis requires additional years of data; do not treat this dataset as current conditions.

## Notes on Use

- The data contains water-body outlines only, **without any administrative boundaries or national border depictions**; where national borders are represented, the official standard map must be used.
- For study, research and teaching reference only; for commercial use, confirm licensing with the original land-cover data provider.

## Use Cases

Extraction of Greenland proglacial lakes and meltwater rivers, research on ice-sheet ablation and Arctic freshwater flux, high-latitude water-body mapping and projection practice, Arctic lake count and area statistics, reference validation for remote-sensing water extraction, and a lightweight teaching sample of large vector datasets.

## Same Series

This page is a single regional package. For the **complete global version** (7 regions combined, 22.765 million polygons, 2.82 GB), download:

- [Global 30m River and Lake Base Vector Data SHP (7-region collection)](/downloads/global-river-lake-30m-shp)

Other regional packages:

- [Eurasia 30m River and Lake Base Vector Data SHP](/downloads/eurasia-river-lake-30m-shp) (12.047 million polygons, 1.39 GB)
- [North America 30m River and Lake Base Vector Data SHP](/downloads/namerica-river-lake-30m-shp) (6.792 million polygons, 988 MB)
- [South America 30m River and Lake Base Vector Data SHP](/downloads/samerica-river-lake-30m-shp) (1.394 million polygons, 188 MB)
- [Africa 30m River and Lake Base Vector Data SHP](/downloads/africa-river-lake-30m-shp) (999,000 polygons, 116 MB)
- [Oceania 30m River and Lake Base Vector Data SHP](/downloads/oceania-river-lake-30m-shp) (903,000 polygons, 80 MB)
- [Southeast Asia 30m River and Lake Base Vector Data SHP (including the Hawaiian chain)](/downloads/seasia-river-lake-30m-shp) (554,000 polygons, 53 MB)

For a Chinese river network layer **with river names and orders**, see [China 1–5 Order River System SHP Data](/downloads/cn-zhuyao-shuixi-shp).
