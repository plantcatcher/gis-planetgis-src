---
slug: mars-mola-dem-463m
title: NASA MGS MOLA Mars Global Digital Elevation Model (463 m resolution DEM / GeoTIFF)
summary: A global Mars digital elevation model acquired by the MOLA laser altimeter aboard NASA's Mars Global Surveyor (MGS), with an equatorial resolution of about 463 m/pixel. It covers the full global extent, comes as a single GeoTIFF file, and contains terrain elevations relative to the Martian datum (areoid), ready for 3D terrain visualization and scientific mapping in QGIS / ArcGIS / Python / Blender.
date: 2026-09-16
category: Geographic Data
group: Geographic Data
region: Other
dataFormat: GeoTIFF
tags: Mars, MOLA, DEM, digital elevation model, terrain, NASA, planetary science, 3D visualization, remote sensing, geographic data
access: gated
trigger: 火星MOLA
keywordAliases: 火星DEM, 火星高程, 火星地形
code: NSH-MARS-001
downloadType: baidu
download: https://pan.baidu.com/s/1ZowGzMq9YZYq3nxMAYcp5A?pwd=ya6f
panCode: ya6f
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: GeoTIFF (single .tif file, ZIP archive)
size: 1.17G
---

> This dataset is the global digital elevation model (DEM) acquired by the **Mars Orbiter Laser Altimeter (MOLA)** aboard NASA's Mars Global Surveyor (MGS) mission. The equatorial resolution is about **463 m/pixel**, covering the full globe (longitude −180° to 180°, latitude −90° to 90°). It is provided as a single **GeoTIFF** file; elevations are terrain relief relative to the Martian datum (areoid, mean radius 3,396,000 m), in metres. The archive contains only one .tif file with no external projection file — the georeferencing is embedded in the TIFF tags.

![Mars_3](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_3.jpg)

## Data Content

- **Global elevation raster**: a single GeoTIFF covering all of Mars row by row; each pixel records the terrain elevation at that point (metres), usable for generating hillshade, slope and aspect, drainage networks and impact-crater morphology analysis.
- **Georeferencing**: an equirectangular (Plate Carrée) latitude/longitude grid with coordinates in degrees; elevations are in metres relative to the Martian areoid (IAU 2000 mean radius 3,396,000 m). Planetary data usually have no standard EPSG code — when loading, project directly as latitude/longitude.
- **File size**: a single TIFF file with an equatorial resolution of about 463 m/pixel; the global extent is large, so confirm available disk space and memory before loading.

![Mars_1](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_1.jpg)

![Mars_2](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_2.jpg)

## Coordinate System and Format

The data uses an equirectangular (direct latitude/longitude) grid, with a ground pixel size of about 463 m (at the equator), corresponding to a latitude/longitude step of about 0.0036°. The elevation data type is integer or floating point (in metres), with the origin relative to the Martian areoid. Because this is planetary data, **do not apply Earth's CGCS2000 / WGS84 coordinate systems** — when loading in QGIS / ArcGIS, set the coordinate system to "unknown / custom latitude/longitude" to prevent the software from mistaking it for Earth coordinates and incorrectly overlaying it on an Earth basemap.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_d.jpg" alt="Mars_d" style="zoom:50%;" />

## How to Use

1. **QGIS / ArcGIS**: open the .tif directly with "Add Raster Layer"; apply hillshade or reclassification to view the whole Martian terrain. Some software defaults to dark for low values; invert the colour ramp or multiply by −1 as needed to match the intuition that "higher is brighter".
2. **Python spatial processing**: read with `rasterio` / `GDAL`, compute slope and extract profiles with `numpy`, or export directly as a heightmap for 3D rendering.
3. **3D visualization**: use it as a heightmap in Blender / Three.js / Unity to generate a Mars terrain mesh; add textures for an immersive planet model.
4. **WebGIS**: after converting to COG / MBTiles with GDAL, build a 3D Mars globe display in MapLibre / Cesium, suitable for interactive science-popularization screens.

## Notes on Use

- The data copyright belongs to NASA / USGS; follow their open-access and attribution requirements. It can generally be used freely for research and teaching; for public use, citing the source **NASA MGS MOLA DEM** is recommended.
- This data is a scientific observation product rather than an official survey; it has altimetry noise and coverage gaps in the polar regions. Before use in formal results, check the accuracy statements in the original PDS / MEAD documentation.
- Martian terrain has no national boundaries or administrative boundary issues, but when used in outreach / teaching illustrations, avoid confusing labels with Earth maps and make sure the audience understands this is Mars, not Earth.

## Use Cases

Planetary science teaching and outreach; 3D modelling and rendering of Martian terrain; research on impact craters and valley landforms; sci-fi / educational visualization projects; planetarium and exhibition interactive screens; astronomy enlightenment for children, etc.

## Official Sources and Extensions

This dataset was originally released by the NASA Planetary Data System (PDS) and the USGS Astrogeology Science Center. For higher resolution (e.g. 200 m or region-specific DEMs), gridded versions, or companion colour / shaded products, search the official channels above. For public use, citing the data source is still recommended, and the NASA / USGS open data terms of use apply.
