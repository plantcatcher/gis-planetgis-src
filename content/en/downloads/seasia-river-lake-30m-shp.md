---
slug: seasia-river-lake-30m-shp
title: Southeast Asia 30 m River and Lake Base Vector Data SHP (with the Hawaiian Island Chain, 554,000 Waterbody Polygons, WGS84)
summary: The Southeast Asia–Pacific part of the global 30 m river and lake base vector data, a single Shapefile with 554,000 waterbody polygon features in the GCS_WGS_1984 latitude/longitude coordinate system, with GRIDCODE=60 marking waterbodies. It covers the Indochina Peninsula, the Indonesian and Philippine archipelagos and the tropical Pacific island chain; the archive is 53 MB.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: Southeast Asia, Hawaii, rivers and lakes, waterbodies, 30m, SHP, vector data, WGS84, hydrology, geographic data
access: gated
trigger: 东南亚河湖30m
keywordAliases: 东南亚河湖矢量, 东南亚水体SHP, 东南亚30m水体
code: NSH-GIS-041
download: https://pan.baidu.com/s/1Ax7ytTQau0llJCy89d9ZQA?pwd=aksv
downloadType: baidu
panCode: aksv
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 53 MB
---

> This package is the **Southeast Asia–Pacific island chain part** of the global 30 m river and lake base vector data. The archive contains a single layer (file name `东南亚_夏威夷岛链.shp`) with **553,579 waterbody polygon features**, geometry type Polygon, coordinate system **GCS_WGS_1984 (EPSG:4326 latitude/longitude)**, and a file header extent of **longitude -160.38° to 179.89°, latitude 18.79°S to 18.96°N**. The attribute table's `GRIDCODE` is always **60** (the waterbody class code in the 30 m global land cover classification). The archive is about **53 MB**, about **111 MB** unzipped. All figures in this article were computed directly by Python from the file header and attribute table inside the archive.

## Data Content

A single Shapefile with 9 files in the package (`.shp / .shx / .dbf / .prj / .CPG / .sbn / .sbx` plus 2 `.xml` files):

- **Feature count**: 553,579 polygon features.
- **Attribute fields (2)**: `ID`, `GRIDCODE` (=60).
- **Size breakdown**: `.shp` 91.6 MB, `.dbf` 11.1 MB, `.sbn` 4.4 MB, `.shx` 4.2 MB.

This is the only **trans-Pacific** regional package: the "Hawaiian island chain" in the layer name means it also covers waterbodies of the central Pacific island chain, packaged together with those of the Indochina Peninsula (Mekong, Chao Phraya, Irrawaddy), Indonesia and the Philippine archipelago. This is also why its longitude span runs from -160° all the way to 180°.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-dongnanya.jpg" alt="dongnanya" style="zoom:67%;" />

## Data Sources and Processing

The data was produced by converting a 30 m resolution raster waterbody layer with ArcGIS "Raster to Polygon" in 5°×5° tiles and then appending and merging them. The processing chain preserved in the metadata shows source tile names such as `n50_15` and `s48_05` (n/s for northern/southern latitude, with numbers giving the latitude band and 5° longitude step), corresponding to the 2010 baseline global land cover waterbody layer; one tile, `n04_00`, also underwent a UTM Zone 4N projection transformation (the record of this Project operation is preserved in the metadata). This produces the following characteristics:

1. **Waterbodies are a collection of fragments**: rivers are cut into strings of small blocks, with no dissolve or centreline extraction, so the "feature count" is not the "number of rivers".
2. **Polygon sizes are highly polarized**: from a single 30 m raster cell to the whole polygon of large lakes and reservoirs or wide river mouths.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with `.prj` included (although UTM Zone 4N was used during processing, the final result is back in latitude/longitude).
- Text encoding: **UTF-8** (with `.cpg` included).
- Geometry type: Polygon (shapeType=5), coordinate unit degrees. The attribute table **does not** contain `Shape_Length` / `Shape_Area`; compute geometry yourself.

## How to Use

1. **QGIS / ArcGIS**: load directly after unzipping; 554,000 polygons run smoothly on a desktop, suitable for direct archipelago-scale waterbody mapping.
2. **Python spatial analysis**: `geopandas.read_file()` → `dissolve()` to merge adjacent fragments → project to an equal-area coordinate system (EPSG:102028 for Southeast Asia or global EPSG:6933) to compute water area; combine with GADM administrative boundaries for per-country statistics.
3. **WebGIS**: small in size; after simplification, convert to GeoPackage / MBTiles for a front-end map.

## Known Data Issues (found in testing, important)

- **The package contains two copies of metadata**: `东南亚_夏威夷岛链.shp.xml` and a `- Copy.xml` duplicate have identical content; just ignore one.
- **Crosses the 180° meridian**: the longitude range is -160.38° to 179.89°, and some GIS and web maps may render a line spanning the whole map when crossing the antimeridian; split by eastern/western hemisphere or normalize longitudes to 0–360° before processing.
- **Attributes carry no semantics**: only `ID` and `GRIDCODE`, with no waterbody names or river orders.
- **30 m accuracy limits**: mangrove tidal creeks, small streams and seasonal waterbodies may be missed.

## Notes on Use

- The data contains only waterbody outlines and **no administrative boundaries or national border depictions**; for formal mapping involving China's territory (South China Sea islands), boundaries must follow the standard maps issued by the Ministry of Natural Resources' standard map service.
- For study, research and teaching reference only; for commercial use, confirm licensing with the original land cover data provider.

## Use Cases

River network mapping of the Mekong and Chao Phraya basins, lake and reservoir statistics for the Indonesian and Philippine archipelagos, coastal and lagoon waterbody extraction for Pacific island countries, mangrove and coastal zone change baselines, land-water masks for hydrological models, and reference for validating remote-sensing waterbody extraction results.

## Same Series

This page covers a single regional package. For the **complete global version** (7 regions combined, 22.765 million polygons, 2.82 GB), download:

- [Global 30m River and Lake Base Vector Data SHP (7-region collection)](/downloads/global-river-lake-30m-shp)

Other regional packages:

- [Eurasia 30m River and Lake Base Vector Data SHP](/downloads/eurasia-river-lake-30m-shp) (12.047 million polygons, 1.39 GB)
- [North America 30m River and Lake Base Vector Data SHP](/downloads/namerica-river-lake-30m-shp) (6.792 million polygons, 988 MB)
- [South America 30m River and Lake Base Vector Data SHP](/downloads/samerica-river-lake-30m-shp) (1.394 million polygons, 188 MB)
- [Africa 30m River and Lake Base Vector Data SHP](/downloads/africa-river-lake-30m-shp) (999,000 polygons, 116 MB)
- [Oceania 30m River and Lake Base Vector Data SHP](/downloads/oceania-river-lake-30m-shp) (903,000 polygons, 80 MB)
- [Greenland 30m River and Lake Base Vector Data SHP](/downloads/greenland-river-lake-30m-shp) (77,000 polygons, 12 MB)

For a Chinese river system layer **with river names and orders**, see [China 1–5 Order River System SHP Data](/downloads/cn-zhuyao-shuixi-shp).
