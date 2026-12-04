---
slug: eurasia-river-lake-30m-shp
title: Eurasia 30 m River and Lake Base Vector Data SHP (12.047 Million Waterbody Polygons, WGS84)
summary: The Eurasia part of the global 30 m river and lake base vector data, a single Shapefile layer with 12.047 million waterbody polygon features in the GCS_WGS_1984 latitude/longitude coordinate system. The 10-field attribute table includes GRIDCODE=60 plus shape length and area; it is the largest part of the global package, suited to Eurasia-scale waterbody mapping and water area statistics.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: Eurasia, rivers and lakes, waterbodies, 30m, SHP, vector data, WGS84, hydrology, geographic data
access: gated
trigger: 亚欧河湖30m
keywordAliases: 亚欧河湖矢量, 欧亚水体SHP, 亚欧30m水体
code: NSH-GIS-036
download: https://pan.baidu.com/s/1kS4sQ6Z0nTUQqMyZ6oZVZQ?pwd=mnfw
downloadType: baidu
panCode: mnfw
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 1.39 GB
---

> This package is the **Eurasia part** of the global 30 m river and lake base vector data. The archive contains a single layer (file name `欧亚.shp`) with **12,046,870 waterbody polygon features**, geometry type Polygon, coordinate system **GCS_WGS_1984 (EPSG:4326 latitude/longitude)**, and a file header extent of **longitude -180° to 180°, latitude 0.33°N to 79.88°N**. The attribute table's `GRIDCODE` is always **60** (the waterbody class code in the 30 m global land cover classification). The archive is about **1.39 GB**, about **3.47 GB** unzipped — the largest of the 7 regional packages and the one under the most obvious strain from the Shapefile format. All figures in this article were computed directly by Python from the file header and attribute table inside the archive.

## Data Content

A single Shapefile with 8 files in the package (`欧亚.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx / .xml`):

- **Feature count**: 12,046,870 polygon features.
- **Attribute fields (10)**: `OBJECTID`, `ID`, `GRIDCODE` (=60), `FID_2`, `FID_n50_30`, `ID_1`, `FID_44_15`, `FID_n44_15`, `Shape_Length`, `Shape_Area`.
- **Size breakdown**: `.shp` 2000.5 MB, `.dbf` 1367.2 MB, `.sbn` 93.3 MB, `.shx` 91.9 MB.

Unlike the other 6 regional packages, the Eurasia package **additionally retains `Shape_Length` and `Shape_Area`** (in degrees and square degrees, not metres and square metres), plus the `FID_*` remnant fields from the pre-merge tiles. These tile FIDs are meaningful in the production workflow but essentially useless to end users; they can be deleted to reduce the attribute table size.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-yaou.jpg" alt="yaou" style="zoom:67%;" />

## Data Sources and Processing

The data was produced by converting a 30 m resolution raster waterbody layer with ArcGIS "Raster to Polygon" in 5°×5° tiles and then appending and merging them. The processing chain preserved in the metadata shows source tile names such as `n29_35` and `n31_75` (latitude band plus 5° longitude step), corresponding to the 2010 baseline global land cover waterbody layer. This produces the following characteristics:

1. **Waterbodies are a collection of fragments**: rivers are cut into strings of small blocks, with no dissolve or centreline extraction, so the "feature count" is not the "number of rivers".
2. **Polygon sizes are highly polarized**: from a single 30 m raster cell (attribute-table area about 1.4×10⁻⁷ square degrees) to square-kilometre lakes.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with `.prj` included.
- Text encoding: **UTF-8** (with `.cpg` included).
- Geometry type: Polygon (shapeType=5), coordinate unit degrees; `Shape_Area` is in square degrees, so area statistics must first project to an equal-area coordinate system (EPSG:6933 recommended).

## How to Use

1. **QGIS / ArcGIS**: load directly after unzipping, but **always clip to your study area first** — rendering 12 million polygons at once will essentially freeze. Use "Extract by location" to clip the target country / basin, or load it in batches with a 5°×5° fishnet.
2. **Python spatial analysis**: `geopandas.read_file()` → `dissolve()` to merge adjacent fragments → project to an equal-area system to compute water area; use `sjoin` with administrative boundaries / basins to compute river and lake density.
3. **Database loading**: converting to **GeoPackage or PostGIS** is strongly recommended. Attribute queries on 12 million features in Shapefile format are extremely slow.

## Known Data Issues (found in testing, important)

- **The `.shp` file is 2000.5 MB, close to the 2 GB Shapefile format limit**: some older tools will simply fail to read it, and further overlay analysis in the original format is not recommended.
- **The file header latitude starts at 0.33°N**: this package does not cover waterbodies south of the equator (those in Southeast Asia and Oceania are in their own packages), so cross-equatorial study areas require merging with the Southeast Asia / Oceania packages.
- **The extent span is very large**: the file header longitude covers -180° to 180° because the Eurasian continent spans the entire longitude range; this does not mean the package contains Antarctica or the Americas. The actual features are still mainly terrestrial waterbodies.
- **Attributes carry no semantics**: there are no fields for river names, orders or lake names.

## Notes on Use

- The data contains only waterbody outlines and **no administrative boundaries or national border depictions**; for formal mapping involving China's territory, boundaries must follow the standard maps issued by the Ministry of Natural Resources' standard map service.
- At 30 m resolution, small streams, seasonal waterbodies and water surfaces smaller than one pixel are missed; it is not suitable for hydraulic engineering design.
- For study, research and teaching reference only; for commercial use, confirm licensing with the original land cover data provider.

## Use Cases

Eurasia-scale waterbody distribution mapping, water area statistics for transboundary basins (Danube, Rhine, Volga, Yangtze, Mekong, etc.), boundary extraction for large lakes such as the Caspian Sea and Lake Baikal, wetland and surface water change baselines, land-water masks for hydrological models, and teaching cases for large-volume vector processing.

## Same Series

This page covers a single regional package. For the **complete global version** (7 regions combined, 22.765 million polygons, 2.82 GB), download:

- [Global 30m River and Lake Base Vector Data SHP (7-region collection)](/downloads/global-river-lake-30m-shp)

Other regional packages:

- [North America 30m River and Lake Base Vector Data SHP](/downloads/namerica-river-lake-30m-shp) (6.792 million polygons, 988 MB)
- [South America 30m River and Lake Base Vector Data SHP](/downloads/samerica-river-lake-30m-shp) (1.394 million polygons, 188 MB)
- [Africa 30m River and Lake Base Vector Data SHP](/downloads/africa-river-lake-30m-shp) (999,000 polygons, 116 MB)
- [Oceania 30m River and Lake Base Vector Data SHP](/downloads/oceania-river-lake-30m-shp) (903,000 polygons, 80 MB)
- [Southeast Asia 30m River and Lake Base Vector Data SHP (including the Hawaiian island chain)](/downloads/seasia-river-lake-30m-shp) (554,000 polygons, 53 MB)
- [Greenland 30m River and Lake Base Vector Data SHP](/downloads/greenland-river-lake-30m-shp) (77,000 polygons, 12 MB)

For a Chinese river system layer **with river names and orders**, see [China 1–5 Order River System SHP Data](/downloads/cn-zhuyao-shuixi-shp).
