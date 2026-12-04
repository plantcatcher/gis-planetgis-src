---
slug: namerica-river-lake-30m-shp
title: North America 30 m Rivers and Lakes Vector Data SHP (6.792 Million Water Polygons, WGS84)
summary: The North America portion of the global 30 m rivers-and-lakes vector dataset, a single Shapefile with 6.792 million water polygons in the GCS_WGS_1984 geographic coordinate system, attribute GRIDCODE=60 marking water, covering the Great Lakes, the Mississippi system and the Arctic archipelago. Suitable for continent-scale hydrographic mapping and water-area statistics.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: North America, rivers and lakes, water bodies, 30 m, SHP, vector data, WGS84, hydrology, Great Lakes, geographic data
access: gated
trigger: 北美洲河湖30m
keywordAliases: 北美洲河湖矢量, 北美水体SHP, 北美30m水体
code: NSH-GIS-037
download: https://pan.baidu.com/s/1GliTZqFhfpdmknFv71SULQ?pwd=9jme
downloadType: baidu
panCode: 9jme
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 988 MB
---

> This pack is the **North America portion** of the global 30 m rivers-and-lakes vector dataset. The archive contains a single layer (`北美洲.shp`, "North America.shp") with **6,791,646 water polygon features**, geometry type Polygon, coordinate system **GCS_WGS_1984 (EPSG:4326, latitude/longitude)**. The file header records an extent of **longitude −179.13° to 179.66°, latitude 27.12°S to 81.66°N**. The attribute `GRIDCODE` is constantly **60** (the water class code in the 30 m global land-cover classification). The archive is about **988 MB**, about **1.73 GB** unzipped. All figures in this page were computed by Python reading the file header and attribute table inside the archive directly.

## Data Content

A single Shapefile, with 8 files in the pack (`北美洲.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx / .xml`):

- **Feature count**: 6,791,646 polygon features.
- **Attribute fields (2)**: `ID`, `GRIDCODE` (=60).
- **Size breakdown**: `.shp` 1528.0 MB, `.dbf` 136.0 MB, `.sbn` 52.8 MB, `.shx` 51.8 MB.

North America is the second-largest of the seven regional packs (after Eurasia); the Great Lakes, the Mississippi river system and the dense lake fields of the Canadian Arctic archipelago are the main sources of features.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-beimei.jpg" alt="beimei" style="zoom:67%;" />

## Data Sources and Processing

Produced from the 30 m resolution raster water layer with ArcGIS "Raster to Polygon", converted in batches on 5°×5° tiles and then appended and merged; it corresponds to the water class of the 2010 baseline global land-cover layer. Consequences of this method:

1. **Water bodies are a collection of fragments**: rivers are cut into strings of small blocks, with no dissolve or centreline extraction, so "feature count" does not equal "number of rivers".
2. **Polygon sizes are bimodal**: from a single 30 m raster cell up to whole giant polygons such as the Great Lakes.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with `.prj` included.
- Text encoding: **UTF-8** (`.cpg` included).
- Geometry type: Polygon (shapeType=5), coordinates in degrees. The attribute table **does not include** `Shape_Length` / `Shape_Area` fields, so geometry must be computed yourself.

## How to Use

1. **QGIS / ArcGIS**: load directly after unzipping; with more than 6 million polygons, clip to a state/province or watershed before rendering. The spatial indexes `.sbn / .sbx` are included.
2. **Python spatial analysis**: read with `geopandas.read_file()` and `dissolve()` adjacent fragments, then project to an equal-area CRS (EPSG:5070 for North America, or EPSG:6933 globally) before computing water area.
3. **WebGIS**: simplify and convert to GeoPackage / MBTiles first; do not hand the raw SHP to the front end.

## Known Data Issues (found in testing, important)

- **The `.shp` file alone is 1528.0 MB**, close to 75% of the 2 GB Shapefile size limit; attribute queries and overlay analysis are noticeably slow, so convert to GeoPackage / PostGIS.
- **The header's southern latitude limit of 27.12°S** means the pack includes water features south of the equator (outlying islands toward the Pacific and the Caribbean), not only the North American mainland; for a strict North American study area, clip by administrative boundary or bbox yourself.
- **No semantic attributes**: only `ID` and `GRIDCODE`; there are no water-body names, lake names or river orders.
- **30 m accuracy limit**: small streams and seasonal water bodies are partly missed.

## Notes on Use

- The data contains water outlines only, **with no administrative boundaries or national-border drawing**; where national borders are involved, follow the official standard map.
- For study, research and teaching reference only; for commercial use, confirm authorization with the original land-cover data provider.

## Use Cases

Mapping the Great Lakes and the Mississippi system; lake-density statistics for the Canadian Arctic archipelago; water-area summaries by US state and Canadian province; a baseline for wetland and surface-water change; land-water masks for hydrological models; and reference for validating remote-sensing water extraction.

## Same Series

This page covers a single regional pack. For the **complete global version** (all seven regions combined, 22.765 million polygons, 2.82 GB), download:

- [Global 30 m Rivers and Lakes Vector Data SHP (seven-region collection)](/downloads/global-river-lake-30m-shp)

Other regional packs:

- [Eurasia 30 m Rivers and Lakes Vector Data SHP](/downloads/eurasia-river-lake-30m-shp) (12.047 million polygons, 1.39 GB)
- [South America 30 m Rivers and Lakes Vector Data SHP](/downloads/samerica-river-lake-30m-shp) (1.394 million polygons, 188 MB)
- [Africa 30 m Rivers and Lakes Vector Data SHP](/downloads/africa-river-lake-30m-shp) (999,000 polygons, 116 MB)
- [Oceania 30 m Rivers and Lakes Vector Data SHP](/downloads/oceania-river-lake-30m-shp) (903,000 polygons, 80 MB)
- [Southeast Asia 30 m Rivers and Lakes Vector Data SHP (including the Hawaiian chain)](/downloads/seasia-river-lake-30m-shp) (554,000 polygons, 53 MB)
- [Greenland 30 m Rivers and Lakes Vector Data SHP](/downloads/greenland-river-lake-30m-shp) (77,000 polygons, 12 MB)

For a Chinese water-system layer **with river names and orders**, see [China Level 1–5 Water System SHP Data](/downloads/cn-zhuyao-shuixi-shp).
