---
slug: cn-greenland-shp-2024
title: China Green Space (Parks / Sports Pitches / Scenic Areas) SHP Data 2024 (OSM Extract, 188,000 Polygons, WGS84)
summary: Vector data of China's green and recreational land extracted from OpenStreetMap. A single Shapefile contains 188,000 polygon features (parks, sports pitches, scenic areas, theme parks, zoos and more than ten other categories) in the GCS_WGS_1984 latitude/longitude coordinate system, with four fields — osm_id / code / fclass / name. The projected total area is about 12,300 km² and the archive is about 28.7 MB; suitable for urban green space, park accessibility, heat island and landscape analysis.
date: 2026-10-16
category: Geographic Data
group: Geographic Data
region: China
dataFormat: SHP
tags: China green space, parks, sports pitches, OSM, green space data, recreational land, urban green space, SHP, WGS84, vector data, geographic data
access: gated
code: NSH-GIS-055
trigger: 中国绿地2024
keywordAliases: 中国绿地, 绿地数据, 公园绿地SHP
download: https://downloads.planetgis.cn/GIS/cn-greenland-shp-2024.zip
downloadType: direct
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-16-dl-cn-greenland-shp-2024-cover.jpg
format: SHP (ZIP archive)
size: about 28.7 MB
---

> This package is **green and recreational land** vector data for China, extracted from **OpenStreetMap (OSM)**. The archive contains a single layer (file name `greenland.shp`, named after a temporary identifier used during extraction; the data extent is **all of China**, not Greenland). It holds **187,840 polygon features**, geometry type Polygon, coordinate system **GCS_WGS_1984 (EPSG:4326 latitude/longitude)**, and an attribute table with four fields: `osm_id / code / fclass / name`. The archive is about **28.7 MB** and expands to about **75 MB**. All figures in this page were calculated by Python reading the file header, attribute table and geometry directly from the archive.

## Data Content

A single Shapefile, 8 files in the package (`.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx / .xml`):

- **Feature count**: 187,840 polygon features (including about 49,000 fragments with no `fclass` tag).
- **Total vertices**: 2,154,203 (a large volume; simplify before use on the web, see below).
- **Extent**: longitude **73.88°–134.76°**, latitude **15.78°–53.49°**, covering all of China.
- **Projected total area**: about **12,250 km²** (≈12,300 km², computed from spherical geometry with holes excluded).
- **Largest single feature**: about **644.6 km²** (an individual large forest park / scenic area).

### Category composition (by `fclass`, full dataset)

The data comes from OSM's `leisure` / `tourism` / related `landuse` tags and falls mainly into the following categories (descending by feature count):

- **Sports pitch (pitch)**: 84,657
- **Park / green space (park)**: 46,261
- **Attraction / scenic area (attraction)**: 2,736
- **Sports centre (sports_centre)**: 2,537
- **Playground (playground)**: 1,932
- **Theme park (theme_park)**: 882
- **Golf course (golf_course)**: 628
- **Zoo (zoo)**: 212
- **Dog park (dog_park)**: 49
- **Caravan site (caravan_site)**: 46
- **Greengrocer (greengrocer)**: 34
- **Garden centre (garden_centre)**: 33
- **Unlabelled category (empty)**: about 47,833

> Want to see the distribution before deciding whether to download? Open the companion [China Green Space Distribution Interactive Map](/maps/cn-greenland-shp-2024) to colour by type and click features to see their names — the map is built from a simplified version of this package.

## Attribute Fields

- **osm_id** (text, 12 characters): OpenStreetMap feature ID, usable to look the feature up in OSM.
- **code** (numeric, 4 digits): internal code of the OSM feature.
- **fclass** (text, 28 characters): category of green / recreational land; values are listed under "Category composition" above.
- **name** (text, 100 characters): name (UTF-8 encoded; about 49,000 polygons are empty).

## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326)**, with the `.prj` file included.
- Text encoding: **UTF-8** (the `.cpg` file is included, so Chinese names display correctly).
- Geometry type: Polygon (shapeType=5), coordinates in degrees. The attribute table does **not** contain `Shape_Length` / `Shape_Area`; calculate areas yourself.

## Data Sources and Processing

The data is extracted from **OpenStreetMap (ODbL licence)** by filtering green / recreational land polygon features tagged `leisure=*`, `tourism=*` and a small number of related `landuse` tags, clipping to the China extent and exporting as a single Shapefile (2024 baseline). This produces the following characteristics:

1. **Green space is a collection of fragments**: parks are cut into boundary polygons, but small features such as pitches and playgrounds are extremely numerous (pitch alone accounts for 84,000), so the "feature count" is far larger than the "number of green spaces".
2. **Lightweight attributes**: only four fields, with no derived attributes such as area or grade; compute these from the geometry yourself.
3. **Uneven regional completeness**: eastern China and dense urban areas are well labelled, while remote western areas may have gaps — an inherent characteristic of OSM crowdsourced data.

## How to Use

1. **QGIS / ArcGIS**: load directly after unzipping; 188,000 polygons render fine on the desktop. Colour by `fclass` to see the distribution.
2. **Python spatial analysis**: `geopandas.read_file()` → filter by `fclass` (e.g. only `park`) → project to an equal-area coordinate system (EPSG:4549 or EPSG:4490 for area measurement across China) to compute green space area and density.
3. **WebGIS**: the volume is large, so first simplify with a Douglas-Peucker tolerance of about 33 m, filter out fragments, then convert to GeoJSON / MBTiles for the front end (this site's interactive map follows this approach and retains about 69,000 polygons).

## Known Data Issues (found in testing, important)

- **Huge vertex count**: 2.15 million vertices in total; converting directly to GeoJSON produces 50 MB+, which is heavy for the browser. **Always simplify before web display** — do not put the raw file into the browser.
- **Convert coordinates before overlaying domestic basemaps**: the data is WGS84; Amap / Tencent basemaps use GCJ-02 (Mars coordinates) and Baidu uses BD-09, with a systematic nationwide offset of about 100–700 m, so a direct overlay will be misaligned. Convert the coordinates first (this site's interactive map converts to GCJ-02 automatically on load, so no action is needed there). Tianditu uses CGCS2000, which is essentially identical to WGS84 and can be overlaid directly.
- **About 49,000 polygons have no category / name**: OSM contains only boundaries with no tags; classify them separately as "unlabelled" in analysis.
- **Uneven OSM completeness**: dense in cities and the east, sparse in the west and remote areas; beware of sampling bias in nationwide statistics.

## Notes on Use

- The data contains green / recreational land outlines only and **no administrative boundaries or national border depictions**; where national borders are shown, use the official standard maps.
- **Copyright and licence**: the data is copyright **OpenStreetMap contributors** and licensed under the **ODbL (Open Database License)**. Attribute OSM contributors in your use and share derivative works under the same licence. Commercial use must follow the ODbL attribution and ShareAlike requirements.
- For study, research and teaching reference only.

## Use Cases

Urban park green space inventory, park accessibility and service radius analysis, urban heat island and green space cooling research, green space equity (green space per capita) assessment, scenic area / theme park distribution, sports facility (pitch / sports centre) layout research, OSM feature extraction and data quality validation.

## Related Resources

- Preview the distribution and colours of this green space: [China Green Space Distribution Interactive Map](/maps/cn-greenland-shp-2024)
- Need China water system layers with river names and levels? See [China Level 1-5 River Systems SHP Data](/downloads/cn-zhuyao-shuixi-shp)
- Need administrative boundaries at every level? See [China Province / City / County Administrative Divisions SHP Collection](/downloads/cn-xingzhengquhua-shp)
