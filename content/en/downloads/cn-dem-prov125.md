---
slug: cn-dem-prov125
title: China Provincial 12.5 m Digital Elevation Model (DEM)
summary: A digital elevation model (DEM) dataset covering all 34 provincial-level administrative regions of China, at about 12.5 m spatial resolution, organized into separate files per province (region / municipality) for easy regional loading and clipping. Suitable for 3D terrain visualization, slope and aspect analysis, hydrological watershed extraction, urban-rural planning and other GIS and remote-sensing applications. Shared via Baidu Netdisk; follow the WeChat account for the access code.
date: 2026-09-04
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: GeoTIFF
tags: DEM, digital elevation model, by province, terrain data, 12.5 m, nationwide, GIS, remote sensing
access: gated
downloadType: baidu
trigger: 全国DEM分省12.5
keywordAliases: 全国DEM12.5, 分省DEM数据, 12.5米分辨率DEM
code: NSH-DEM-003
download: https://pan.baidu.com/s/1lF0A8ZdhHAp_NRLGhVCPlA?pwd=syy4
panCode: syy4
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: GeoTIFF and others, as actually provided in the netdisk
size: 62.18G
---

> **Overview**: a nationwide digital elevation model (DEM) dataset split by province; spatial resolution about **12.5 m**; organized as separate files for each of the **34 provincial-level administrative regions** (provinces, autonomous regions, municipalities, special administrative regions); the coordinate system and format **follow the actual files in the netdisk** (commonly a WGS84 / CGCS2000 geographic coordinate system in GeoTIFF raster). Total size **62.18G** (many files per province, a large volume). This is an elevation raster, not an administrative map, so it carries no map review number; for public use, comply with the original data copyright.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-G_dem_1.jpg" alt="G_dem_1" style="zoom: 50%;" />

## Data Content

- **Coverage**: the national land area (including major islands), split by provincial-level administrative region; each province (region / municipality) corresponds to one or a group of elevation raster files that can be downloaded and loaded separately, so you do not need the whole country for a single province.
- **Data form**: a regular-grid raster recording ground elevation per pixel (in metres) at about **12.5 m** resolution — noticeably finer than the 30 m / 90 m public DEMs, revealing more detail in gullies, ridges and built-up micro-relief.
- **Typical parameters** (subject to the actual files in the netdisk): spatial resolution **12.5 m**; coordinate system commonly **WGS84 (EPSG:4326) or CGCS2000 (EPSG:4490)**; format mainly **GeoTIFF (.tif)**, some possibly with `.tfw` / `.prj` geometry and projection information.
- **File list**: the archive (or per-province subdirectories) is named by provincial-level administrative region; after unzipping, load by province, which is convenient for batch processing and on-demand clipping.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-lish_dem.jpg" alt="lish_dem" style="zoom:50%;" />

## Coordinate System and Format

If the provincial DEM uses the **WGS84 geographic coordinate system** (EPSG:4326), it aligns naturally with Google Earth, OpenStreetMap and most online basemaps; if it uses **CGCS2000** (EPSG:4490, the national 2000 coordinate system), it fits better with official basemaps such as Tianditu and territorial spatial planning. The raster format is **GeoTIFF** with built-in georeferencing, so "Add Raster Layer" in QGIS / ArcGIS positions it automatically without defining a projection. Before loading, check with `.prj` or `gdalinfo` whether the coordinate systems of the provinces agree, and if necessary reproject with `gdalwarp` before mosaicking.

![AH_dem](https://blogphoto.planetgis.cn/PicGo/2026-09-15-AH_dem.jpg)

![FJ_dem](https://blogphoto.planetgis.cn/PicGo/2026-09-15-FJ_dem.jpg)

![HN_dem](https://blogphoto.planetgis.cn/PicGo/2026-09-15-HN_dem.jpg)

## How to Use

1. **QGIS / ArcGIS**: "Layer → Add Raster Layer" and select the `.tif` for the province; derive terrain products with the "Slope / Aspect", "Fill Sinks" and "Hydrology" tools, or clip to the study area with "Clip Raster by Mask Layer".
2. **Python spatial analysis**: read into arrays with `rasterio` / `xarray` and map with `numpy` / `matplotlib`, or compute terrain indices with `richdem`; mosaic provinces with `rioxarray`'s `merge`.
3. **3D visualization**: import into Blender (with BlenderGIS), Cesium / Mapbox / Three.js and use elevation as displacement to build 3D terrain, or tile with `gdal2tiles` and publish as a WebGIS terrain basemap.
4. **Hydrological and geomorphological analysis**: extract watersheds, river networks and ridgelines from the DEM, and compute slope length and steepness (LS factor) for soil-erosion assessment; the 12.5 m resolution clearly outperforms coarser data for small catchments.

## Notes on Use

- This is an **elevation raster**, not an administrative map, so it **carries no map review number**; for public use, comply with the original data copyright and the Regulations on the Administration of Surveying and Mapping Results.
- The data contains **no** administrative boundaries, national borders or the ten-dash line of the South China Sea; do **not** add or alter boundary or border representations on it. To overlay boundaries for mapping, use this site's GS(2024)0650 standard map vector pack and retain the map review number.
- The data is for study, research and teaching only; for commercial use, apply to the original data provider for authorization.

## Use Cases

Regional 3D terrain visualization, provincial-scale slope/aspect and landform-type mapping, small-watershed hydrological analysis, land suitability for urban-rural planning, geological hazard risk assessment, terrain correction of remote-sensing imagery, and geography teaching in schools and universities.
