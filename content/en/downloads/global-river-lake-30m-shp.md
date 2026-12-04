---
slug: global-river-lake-30m-shp
title: Global 30 m River and Lake Base Vector Data SHP (7-Region Collection, 22.765 Million Water Polygons, WGS84)
summary: The complete global 30 m resolution river and lake (water body) base vector dataset, comprising 7 Shapefile layers — Eurasia, North America, South America, Africa, Oceania, Southeast Asia_Hawaiian Island Chain and Greenland — with a total of 22.765 million water-body polygon features, in the GCS_WGS_1984 geographic coordinate system, with the attribute GRIDCODE=60 identifying water. Suitable for global-scale water distribution mapping, water area statistics and hydrological analysis base maps.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: global, rivers and lakes, water bodies, 30m, SHP, vector data, WGS84, hydrology, remote sensing interpretation, geographic data
access: gated
trigger: 全球河湖30m
keywordAliases: 全球河湖矢量, 全球水体SHP, 30m河湖数据
code: NSH-GIS-035
download: https://pan.baidu.com/s/1LNESWBa4v3KV-ztYuR2m3A?pwd=v3n9
downloadType: baidu
panCode: v3n9
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 2.82 GB
---

> This data package is the complete collection of **global 30 m resolution river and lake base vector data**, made up of **7 regional layers**: Eurasia, North America, South America, Africa, Oceania, Southeast Asia_Hawaiian Island Chain and Greenland, with a total of **22.765 million water-body polygon features**, a uniform geometry type of Polygon, and a uniform coordinate system of **GCS_WGS_1984 (EPSG:4326 latitude/longitude)**. The attribute `GRIDCODE` is always **60**, corresponding to the "water body" class in the 30 m global land-cover classification — that is, this data provides the **water-body outlines themselves**, without semantic fields such as river name, order or basin. The archive is about **2.82 GB**, about **6.2 GB** after extraction. All figures in this article were computed directly in Python from the Shapefile headers and attribute tables inside the archive, not transcribed from documentation.

## Data Content

The package contains 7 independent Shapefiles, each with `.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx` plus ArcGIS metadata `.xml` (57 files in total):

- **Eurasia**: 12.047 million polygons, `.shp` 2.00 GB, file-header extent longitude -180°—180°, latitude 0.33°N—79.88°N.
- **North America**: 6.792 million polygons, `.shp` 1.49 GB, longitude -179.13°—179.66°, latitude 27.12°S—81.66°N.
- **South America**: 1.394 million polygons, `.shp` 288 MB, longitude -81.32°—-34.80°, latitude 55.91°S—14.86°N.
- **Africa**: 999,000 polygons, `.shp` 184 MB, longitude -179.15°—173.40°, latitude 54.04°S—37.31°N.
- **Oceania**: 903,000 polygons, `.shp` 140 MB, longitude 113.04°—178.48°, latitude 54.70°S—10.00°S.
- **Southeast Asia_Hawaiian Island Chain**: 554,000 polygons, `.shp` 89 MB, longitude -160.38°—179.89°, latitude 18.79°S—18.96°N.
- **Greenland**: 77,000 polygons, `.shp` 17 MB, longitude -71.85°—-13.21°, latitude 37.75°N—81.88°N.
- **Total 22.765 million polygons**, `.shp` total about 4.16 GB.

The **Eurasia** layer has 10 fields in its attribute table (`OBJECTID`, `ID`, `GRIDCODE`, the per-tile `FID_*` fields, `Shape_Length`, `Shape_Area`); the other 6 layers have only two fields, `ID` and `GRIDCODE`. The layers are independent of each other and their fields are not fully consistent; **no whole-layer Merge has been done**, so merge them yourself if you need a single global layer.

> The "file-header extent" of each package above is the bounding rectangle recorded in the Shapefile header and does not equal the actual continental boundary (see "Known Data Issues"). When downloading a single regional package, use this extent as a quick guide.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-gheliu_l.jpg" alt="gheliu_l" style="zoom:67%;" />

## Data Sources and Processing

The data was produced by converting a 30 m resolution raster water layer with ArcGIS "Raster to Polygon" (Conversion Tools → Raster to Polygon) in batches by **5°×5° tiles**, then merging with Append. The processing chain retained in the metadata shows source tile directories named like `n29_35`, `s48_05` (latitude band + 5° longitude step). This production method brings two characteristics you must know:

1. **Water bodies are cut into a huge number of small polygons**: a river is a chain of small squares, with no cross-tile dissolve and no centreline extraction, so counting "the number of rivers" is meaningless.
2. **Polygon size varies enormously**: the smallest is a single 30 m raster cell (about 1.4×10⁻⁷ square degrees in area), while the largest are square-kilometre-scale lake and reservoir patches.

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with `.prj` included, consistent across the 7 layers.
- Text encoding: **UTF-8** (`.cpg` included); layer and field names are in Chinese and English, with no risk of garbled text.
- Geometry type: Polygon (shapefile shapeType=5); the attribute-table area unit is **square degrees**, not square metres, so project to an equal-area coordinate system before computing areas.
- Geometric detail: high. This is also why single files are often GB-sized; the global package is about 6.2 GB after extraction.

## How to Use

1. **QGIS / ArcGIS**: unzip and load the `.shp` directly. For the global package, **clip to your study area before loading** — rendering 22.76 million polygons at once will freeze any desktop GIS; use "Extract by Location" or build a spatial index first (`.sbn / .sbx` are included).
2. **Python spatial analysis**: read with `geopandas.read_file()`, use `dissolve()` to merge adjacent water patches into complete lake surfaces / river reaches, then compute area in an equal-area projection (e.g. EPSG:6933); for density statistics, use `sjoin` onto a fishnet.
3. **WebGIS**: at global scale, first simplify with `ogr2ogr` and convert to GeoPackage / MBTiles; feeding the raw SHP straight to the front end is unrealistic.

## Known Data Issues (found in testing, important)

- **The Eurasia layer's single file is 2.00 GB, close to the 2 GB Shapefile specification limit**: some tools will fail or be extremely slow to read it; strongly consider converting to GeoPackage / PostGIS before processing.
- **Regions are split by processing directory, not administrative boundary**: as the file-header extents show, the Africa package spans longitude -179°—173° (including offshore islands in the Indian and South Atlantic Oceans), and the Oceania package reaches 54.7°S; the packages overlap in extent. Clip by your own study-area bbox in practice, and do not assume "the Africa package contains only Africa".
- **Minimal attributes**: only `ID` and `GRIDCODE`, with no fields for water-body name, type, order or basin; for a named water-system layer, find a separately named hydrographic dataset.
- **The Southeast Asia layer ships with two copies of metadata**: the package contains both `东南亚_夏威夷岛链.shp.xml` and a `- Copy.xml` duplicate; the content is repeated and can be ignored.

## Notes on Use

- This data is **base water-body outline data** and contains no administrative boundaries or national-border drawing; for formal mapping involving Chinese territory, boundaries must follow the standard maps published by the Ministry of Natural Resources standard map service.
- At 30 m resolution, small streams, seasonal water bodies and water surfaces smaller than one pixel may be missed, so it is not suitable for high-precision hydraulic engineering design.
- For study, research and teaching reference only; for commercial use, confirm authorization with the original land-cover data provider yourself.

## Use Cases

Global / continental water distribution mapping, water area and lake count statistics, wetland and surface-water change baselines, hydrological model and catchment mask extraction, accuracy-validation reference for remote-sensing water extraction, and typical cases in GIS teaching of "raster to vector" and large-volume vector processing.

## Same Series

The global package is the collection of the 7 regional packages below. If you only need one continent, download the corresponding package directly — it is faster:

- [Eurasia 30 m River and Lake Base Vector Data SHP](/downloads/eurasia-river-lake-30m-shp) (12.047 million polygons, 1.39 GB)
- [North America 30 m River and Lake Base Vector Data SHP](/downloads/namerica-river-lake-30m-shp) (6.792 million polygons, 988 MB)
- [South America 30 m River and Lake Base Vector Data SHP](/downloads/samerica-river-lake-30m-shp) (1.394 million polygons, 188 MB)
- [Africa 30 m River and Lake Base Vector Data SHP](/downloads/africa-river-lake-30m-shp) (999,000 polygons, 116 MB)
- [Oceania 30 m River and Lake Base Vector Data SHP](/downloads/oceania-river-lake-30m-shp) (903,000 polygons, 80 MB)
- [Southeast Asia 30 m River and Lake Base Vector Data SHP (incl. Hawaiian Island Chain)](/downloads/seasia-river-lake-30m-shp) (554,000 polygons, 53 MB)
- [Greenland 30 m River and Lake Base Vector Data SHP](/downloads/greenland-river-lake-30m-shp) (77,000 polygons, 12 MB)

For a Chinese water-system layer **with river names and orders**, see [China 1–5 Order Water System SHP Data](/downloads/cn-zhuyao-shuixi-shp).
