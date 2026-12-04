---
slug: world-shaded-map
title: World Shaded Relief Map 43K (43200×21600 · JPG)
summary: A world shaded relief map covering the whole globe at ultra-high resolution (43200×21600), using hillshade lighting to show surface relief and mountain trends. Pure terrain rendering that normally contains no political boundaries, in JPG format; the ZIP archive is about 43.8 MB and is ideal as a base map for globes, popular-science illustrations for slides, WebGIS / 3D globe textures and geography teaching materials.
date: 2026-09-24
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: Raster imagery
tags: world map, shaded relief, relief map, shaded relief, world terrain, Earth base map, raster map, geographic data
access: gated
trigger: 世界卫星图
keywordAliases: 43K地图
code: NSH-DT-002
download: https://downloads.planetgis.cn/GIS/world-shaded-map.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-24-yazhou.jpg
format: JPG image (ZIP archive)
size: 43.8 MB
home: true
homeOrder: 6
---

> This resource is a **World Shaded Relief** map, using a computer hillshade algorithm to simulate illumination and show global surface relief, mountain trends and the shapes of plateaus and basins. The image is a **pure terrain rendering and normally contains no political boundaries or national borders**; the "43k" in the file name `world_shaded_43k` refers to its ultra-large 43,200-pixel horizontal width. The ZIP archive is about **43.8 MB**, and unzips to a single JPG image (about 52.8 MB). It carries **no official map review number** and is intended as a public terrain-imagery reference.

![worldmap_1](https://blogphoto.planetgis.cn/PicGo/2026-09-24-worldmap_1.jpg)

## Data Content

The archive contains **1 file**:

- **world_shaded_43k.jpg**: a global shaded relief orthophoto, **43,200 × 21,600 pixels** (2:1 aspect ratio), laid out in the Plate Carrée / Equirectangular projection, with longitude −180° to 180° across and latitude −90° to 90° down. The light and shade of the terrain are generated from a simulated solar elevation angle, giving strong three-dimensional form to mountains; oceans are shown in a uniform dark tone, and the whole image covers the surface relief of seven continents and four oceans.

![beimei](https://blogphoto.planetgis.cn/PicGo/2026-09-24-beimei.jpg)

![nanmei](https://blogphoto.planetgis.cn/PicGo/2026-09-24-nanmei.jpg)

![ouzhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-ouzhou.jpg)

![yazhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-yazhou.jpg)

![zhouya](https://blogphoto.planetgis.cn/PicGo/2026-09-24-zhouya.jpg)

![aozhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-aozhou.jpg)



## Coordinate System and Format

The map is a **JPG raster image** and comes without a georeferencing file (.tfw / .jgw, etc.). Under the equirectangular projection convention, the pixel-to-latitude/longitude relationship is: 360° / 43200 ≈ 0.00833° per pixel horizontally and 180° / 21600 ≈ 0.00833° per pixel vertically, i.e. roughly **1 pixel ≈ 1 km** (at the equator). To overlay vector data precisely in GIS, you can use QGIS's Georeferencer to assign WGS84 coordinates from latitude/longitude control points, or simply define its transform directly with the EPSG:4326 equirectangular extent (−180, −90, 180, 90).

## How to Use

1. **Slides / popular-science illustrations**: insert it directly into a slide deck or article as a world-terrain background or as a base for explaining plate tectonics and climate zones; the lighting gives a strong three-dimensional, visually striking effect.
2. **QGIS / ArcGIS base map**: load it as a raster layer, georeference it to WGS84 using the extent above, then overlay boundaries, rivers, cities and other vectors for thematic maps.
3. **WebGIS / 3D globe textures**: crop it for use as the surface texture of a MapLibre / Cesium / Three.js globe, or convert it to WebP / tiles to improve loading performance.
4. **Teaching and posters**: print it as a large-format world relief wall map, or use it for exhibition halls and long-form popular-science graphics on world landforms.

## Notes on Use

- This is a **terrain hillshade image and does not draw national borders or administrative boundaries**. If it is used for formal mapping involving China and its surrounding areas, expressions concerning territory and sovereignty must follow the latest standard maps and the ten-dash line in the South China Sea published by the Ministry of Natural Resources, and must not be wrong or missing.
- The image carries no official map review number; assess compliance risk for public or commercial use and consult the competent authority where necessary. This resource is for study, research, teaching and popular-science creation only.
- The ultra-high-resolution image uses a lot of memory when loaded; for web use, crop, tile or compress it as needed first.

## Use Cases

Popular-science illustrations of world terrain and plate tectonics, base maps for Earth science and geography teaching, textures for WebGIS and 3D globe visualization, backgrounds for slides and long-form popular-science graphics, large-format relief wall maps for exhibition halls, and intuitive demonstrations of terrain relief and mountain trends.
