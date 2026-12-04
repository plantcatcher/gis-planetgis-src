---
slug: moon-lola-dem
title: Lunar Global DEM Elevation Dataset (LOLA, Three Resolutions · Original IMG + GeoTIFF)
summary: The global lunar digital elevation model (DEM) acquired by the LOLA laser altimeter aboard NASA's Lunar Reconnaissance Orbiter (LRO), covering the entire Moon. It includes the official original IMG (PDS) data at three resolutions — 4 / 16 / 128 pixels per degree — plus matching GeoTIFF rasters, along with a full-Moon rendered map, four high-resolution landmark tiles and an interactive 3D preview page. Suitable for terrain mapping in QGIS / ArcGIS, 3D visualization, games and science outreach. Shared via Baidu Netdisk; follow the WeChat account for the access code.
date: 2026-10-15
category: Geographic Data
group: Geographic Data
region: Other
dataFormat: GeoTIFF
tags: Moon, LOLA, DEM, digital elevation model, terrain data, Lunar Reconnaissance Orbiter, NASA, 3D visualization, planetary science, remote sensing, geographic data
access: gated
trigger: 月球DEM
keywordAliases: 月球DEM数据, 月球高程, 月球地形, 月球三维地形, LOLA月球高程
code: NSH-MOON-001
downloadType: baidu
download: https://pan.baidu.com/s/1lwWqFdeM4UO0RtVDojSCOA?pwd=qije
panCode: qije
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-15-moon_dem_2.jpg
format: GeoTIFF (ZIP archive)
size: 4.13 GB
---

> **Overview**: this pack is the global lunar digital elevation model (DEM, terrain height data), measured by the **LOLA laser altimeter** aboard NASA's Lunar Reconnaissance Orbiter (LRO) and covering the whole Moon. The data comes at three resolutions — **4 / 16 / 128 pixels per degree** — each with the official original data (PDS IMG format) and a matching GeoTIFF raster, plus a full-Moon rendered map, four high-resolution landmark tiles and one interactive 3D preview page. In total **35 files, about 4.13 GB**. Suitable for terrain mapping in QGIS / ArcGIS, 3D visualization, games and science outreach.

![moon_128ppi_elevation_color_4096x2048](https://blogphoto.planetgis.cn/PicGo/2026-10-15-moon_128ppi_elevation_color_4096x2048.jpg)

## Data Content

- **Coverage**: the whole Moon (longitude 0–360°, latitude −90° to +90°), organized as an equirectangular raster with the north pole in row 0 and the 0° meridian in column 0; east longitude is positive.
- **Three resolutions**: 4 ppi (full Moon 1440×720), 16 ppi (5760×2880) and 128 ppi (46080×23040); the higher the resolution, the deeper the impact craters and the higher the peaks it can resolve.
- **File layout**:
  - `01_原始数据/` (raw data): the official PDS IMG files at all three resolutions plus same-named LBL labels; the 16 ppi set also includes a lossy JPEG2000 version;
  - `02_渲染图与地标切片/` (renders and landmark tiles): four full-Moon rendered maps (colored hillshade / elevation color / grayscale hillshade) plus three tiles each for four landmarks — Tycho Crater, Mare Imbrium, the South Pole–Aitken Basin and Mare Tranquillitatis;
  - `03_GeoTIFF/`: GeoTIFFs at all three resolutions, with same-named `.tfw` / `.prj` coordinate sidecar files, opening directly in QGIS / ArcGIS;
  - `moon_3d_preview.html`: a rotatable, zoomable 3D preview page with the terrain data embedded (double-click to open in a browser).



## Comparing the Three Resolutions

- **4 pixels/degree (coarsest)**: full-Moon grid 1440×720, pixel size about 7580.84 m, elevation range −8878.5 to +10504.0 m.
- **16 pixels/degree (medium)**: full-Moon grid 5760×2880, pixel size about 1895.21 m, elevation range −8981.5 to +10685.5 m.
- **128 pixels/degree (finest)**: full-Moon grid 46080×23040, pixel size about 236.90 m, elevation range −9127.0 to +10778.5 m.
- The mean elevation of all three is around −519.5 m, which cross-checks them against each other; the higher the resolution, the more extreme the values it captures.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-15-moon_dem_3.jpg" alt="moon_dem_3" style="zoom:67%;" />

## Elevation Datum and Coordinates

- Every elevation value is **relief relative to the 1737.4 km reference sphere**: the actual lunar surface radius = elevation value + 1737400 m; positive values are above the reference sphere, negative values below it.
- This is a **shape model**, not a geoid-relative terrain; the Moon can be treated as a perfect sphere (flattening 0).
- The projection is equirectangular, in the Moon_2000 coordinate system (geographic, in degrees), with a reference sphere radius of 1737400 m and flattening 0.

## Data Format and Usage

- **Original IMG**: raw binary with no file header, signed 16-bit little-endian integers, elevation (m) = DN × 0.5; the 128 ppi file is about 1.98 GB, so read it on demand with `numpy.memmap` rather than loading it whole.
- **GeoTIFF**: pixel-for-pixel identical to the original IMG, with no downsampling; 16-bit unsigned integers with coordinates embedded. It stores values normalized to 0–65535, and the restore parameters differ across the three resolutions (128 ppi: VMIN −9127.0 / VMAX 10778.5). The exact restore formula is `DN = round(DN_MIN + pixel value × SPAN / 65535)`, then `elevation = DN × 0.5`.
- **3D preview page**: the page embeds about 9.2 MB of terrain data, and the 3D engine loads from the network, so the first open requires an internet connection.

## Suggested Workflow

1. **See the result first**: open the JPG renders and the four landmark relief tiles in `02_渲染图与地标切片`.
2. **Map in GIS**: drag the `.tif` of the desired resolution from `03_GeoTIFF` into QGIS / ArcGIS.
3. **Build 3D / games**: use the 16-bit heightmap tiles, or the GeoTIFF as a displacement map.
4. **Do precise computation**: use the IMG files in `01_原始数据` and convert with the formulas above.

## Notes on Use

- The data is copyright **NASA / PDS**. PDS data is open to the public and free to use; please credit the source: Smith, D. E., et al. (2010), *The Lunar Orbiter Laser Altimeter investigation on the Lunar Reconnaissance Orbiter Mission*, Space Sci. Rev., 150, 209–241.
- The original IMG is raw binary with no file header and must be read with the formulas in this page; the 16 ppi `.JP2` is a lossy version that deviates from the original IMG by about 50 m, so use the `.IMG` for precise computation.
- The equirectangular projection stretches at the poles, and pixels near the poles cover far less actual area than at the equator — keep this in mind when computing areas.
- The 3D preview page needs an internet connection to load its engine. The total size is 4.13 GB, of which the 128 ppi original IMG and GeoTIFF are about 1.98 GB each; it is best to transfer them separately and last.

![moon_dem_2](https://blogphoto.planetgis.cn/PicGo/2026-10-15-moon_dem_2.jpg)

## Free Low-Resolution Direct Links (No Code Needed)

The two lower-resolution GeoTIFFs below can be downloaded directly, **with no need to follow the WeChat account and no access code**, and are suitable for quick previews and lightweight 3D:

- [Lunar DEM 4 ppi GeoTIFF (1440×720, about 1.9 MB)](https://downloads.planetgis.cn/GIS/moon_dem_geotiff_4ppi.zip) — the coarsest resolution, tiny in size, suitable for quick previews and lightweight web 3D.
- [Lunar DEM 16 ppi GeoTIFF (5760×2880, about 29.5 MB)](https://downloads.planetgis.cn/GIS/moon_dem_geotiff_16ppi.zip) — medium resolution, balancing accuracy and size, ready to drag into QGIS / ArcGIS.

> Both archives contain a `.tif` raster plus same-named `.tfw` / `.prj` coordinate files; unzip and use.

For the higher resolution (**128 ppi full-Moon 46080×23040 GeoTIFF**, the official original IMG, the rendered maps and landmark tiles, and the 3D preview page — the complete **4.13 GB** pack), follow the prompt at the bottom of the page to unlock the Baidu Netdisk download.
