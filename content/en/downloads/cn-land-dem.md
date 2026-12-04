---
slug: cn-land-dem
title: China Land-Area Digital Elevation Model (DEM) Terrain Data
summary: A digital elevation model (DEM) raster dataset covering the land area of China, recording ground elevation pixel by pixel on a regular grid. Suitable for terrain analysis, watershed extraction, 3D terrain visualization, slope and aspect calculation and other GIS and remote-sensing applications. Shared via Baidu Netdisk; follow the WeChat account for the access code.
date: 2026-09-15
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: GeoTIFF
tags: DEM, digital elevation model, terrain data, elevation raster, China land area, GIS, terrain analysis, remote sensing
access: gated
downloadType: baidu
trigger: 中国陆地DEM
keywordAliases: 中国DEM地形, 陆地DEM高程
code: NSH-DEM-002
download: https://pan.baidu.com/s/15RwTIO8_HeToI5FudLj23w?pwd=r79b
panCode: r79b
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: Raster DEM (ZIP archive)
size: 85.75 MB
home: true
homeOrder: 3
---

> **Overview**: a digital elevation model (DEM) raster dataset of the land area of China; coordinate system **WGS84 (EPSG:4326, latitude/longitude)**; format **GeoTIFF (.tif, ZIP archive)**; single-file size about **85.75 MB**. This is an elevation raster, not an administrative map, so it carries no map review number; for public use, comply with the original data copyright.

## Data Content

- **Coverage**: the main land area of China, recording ground elevation (in metres) pixel by pixel on a regular latitude/longitude grid, and showing at a glance the national relief — high in the west, low in the east, in three great steps.
- **Data form**: a regular-grid raster in which each pixel holds one elevation value — a pure numeric raster with no attribute table.
- **Typical parameters** (subject to the actual files in the archive): spatial resolution **90 m**; coordinate system **WGS84 geographic**; format mainly **GeoTIFF (.tif)**, accompanied by a `.tfw` world file and a `.prj` projection file.
- **File list**: the archive contains the elevation raster plus its geometry / projection information; unzip and use, with no extra georeferencing needed.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_5.jpg" alt="dem_5" style="zoom:50%;" />

## Coordinate System and Format

The data uses the **WGS84 geographic coordinate system** (EPSG:4326) throughout, so it aligns naturally with Google Earth, OpenStreetMap and most online basemaps and is easy to overlay and register. The raster format is **GeoTIFF** with built-in georeferencing: "Add Raster Layer" in QGIS / ArcGIS positions it automatically, with no need to define the projection by hand. If the archive contains an `.asc` text raster, you can open the header directly in a text editor (ncols / nrows / xllcorner / cellsize and so on).

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_3.jpg" alt="dem_3" style="zoom: 50%;" />



## How to Use

1. **QGIS / ArcGIS**: "Layer → Add Raster Layer" and select the `.tif`; derive terrain products with the "Slope / Aspect", "Fill Sinks" and "Hydrological Analysis" tools.
2. **Python spatial analysis**: read it into arrays with `rasterio` or `xarray`, map with `numpy` / `matplotlib`, or compute terrain indices with `richdem`.
3. **3D visualization**: import into Blender (with BlenderGIS), Cesium / Mapbox / Three.js and use elevation as displacement to build 3D terrain; or tile it with `gdal2tiles` and publish it as a WebGIS terrain basemap.
4. **Hydrological and geomorphological analysis**: extract watersheds, river networks and ridge lines from the DEM, and compute slope length and steepness (the LS factor) for soil-erosion assessment.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_1.jpg" alt="dem_1" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_2.jpg" alt="dem_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_4.jpg" alt="dem_4" style="zoom:50%;" />



## Notes on Use

- This is an **elevation raster**, not an administrative map, and **carries no map review number**; for public use, comply with the original data copyright and the requirements of the Regulations on the Administration of Surveying and Mapping Results.
- The data contains **no** administrative boundaries, national borders or the ten-dash line in the South China Sea, and you **must not** add or alter administrative boundaries or national-border drawing on top of it; if you need to overlay boundaries for mapping, use this site's GS(2024)0650 standard map vector pack and retain the map review number.
- The data is for study, research and teaching only; for commercial use, apply to the original data provider for authorization.

## Use Cases

3D terrain visualization; slope, aspect and landform-type mapping; watershed and hydrological analysis; soil erosion and geological hazard assessment; land suitability for urban and rural planning; terrain correction of remote-sensing imagery; geography teaching in schools and universities, and more.
