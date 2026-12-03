---
slug: boundary
title: Vector Boundary Downloader
summary: Free online download of vector boundaries for China's province, city and county-level administrative divisions plus 234 countries and territories worldwide. Export in 8 formats — SVG, GeoJSON, TopoJSON, Shapefile, KML, GPX, WKT and PNG — with customizable projection, color scheme, simplification tolerance and coordinate precision. Batch packaging supported, no registration or login required. China's national boundary is processed according to the national standard map data, including Taiwan Province, the Hong Kong and Macao Special Administrative Regions, the South China Sea islands and the nine-dash line.
link: https://boundary.planetgis.cn
order: 4
date: 2026-10-14
category: Geography Tools
tags: geography, geography tools, administrative boundaries, vector data download
---

## Introduction

The Vector Boundary Downloader compresses the chore of "finding boundary data" from hours into tens of seconds. For map illustrations, data visualizations and slide decks, you often just need one clean administrative boundary layer — which used to mean picking data across multiple sources, converting formats and fixing topology. Now you select a region, adjust its appearance and export, all in one web page.

Coverage comes in two parts: within China, down to province, city and county-level divisions; outside China, 234 countries and territories worldwide. Once you pick a region, the page reports in real time the number of regions, vertex count, approximate area, center point and lat/lon extent — so you can judge whether the dataset fits your needs before exporting.

(Note: the tool interface is currently in Chinese; key buttons are glossed below.)

## Features

- **Three levels of administrative divisions**: China data goes down to the county level. Tick "含下级边界" (include subordinate boundaries) to expand all subdivisions in one click.
- **Global coverage**: besides China, boundary data for 234 countries and territories.
- **8 export formats**: SVG, GeoJSON, TopoJSON, Shapefile, KML, GPX, WKT and PNG (2x high resolution) — ready to use in Illustrator and Figma layouts, QGIS, ArcGIS, PostGIS, Google Earth and GPS devices.
- **Adjustable styling**: 7 style templates (line art / planet blue / magazine cyan / dark presentation / terracotta orange / academic gray / terrain brown) apply in one click, then fine-tune fill opacity, boundary and subdivision line widths, background and label colors.
- **Projection and precision control**: choose from automatic, Albers (China standard), Mercator or Plate Carrée projections; set the simplification tolerance and coordinate decimal places (3–6) to trade file size against accuracy as you need.
- **Free, no registration**: open and use, no account or payment required.

## How to Use

1. Search or click to select a target region (e.g. "深圳市" / Shenzhen), or enter an administrative division code directly (e.g. 440300).
2. Tick "含下级边界" (include subordinate boundaries) and "显示名称" (show names) as needed; the panel shows the region count, vertex count, approximate area, center point and lat/lon extent.
3. Under "外观与导出" (appearance & export), apply a style template first, then choose the projection, simplification tolerance, coordinate precision and export width for your purpose.
4. Pick an export format and download: SVG / PNG batches are zipped as one file per region; other formats can be merged into a single file or split.

## FAQ

<details>
<summary>Q: Do I need to register or pay?</summary>

No. It is free to use online, with no registration or login — select a region and export directly.

</details>

<details>
<summary>Q: What data is the boundary based on?</summary>

China's national boundary is processed according to the national standard map data, and fully includes Taiwan Province, the Hong Kong Special Administrative Region, the Macao Special Administrative Region, the South China Sea islands and the nine-dash line. It does not adopt the incorrect renderings found in overseas data sources.

</details>

<details>
<summary>Q: How should I choose the projection?</summary>

For a full map of China, choose Albers (China standard) — it minimizes distortion of area and shape. For web maps or whenever you need WGS84 lat/lon, choose Plate Carrée (equirectangular). If unsure, keep "automatic" and let the data extent decide.

</details>

<details>
<summary>Q: What if the exported file is too large or has too many vertices?</summary>

Increase the simplification tolerance and reduce coordinate precision (3 decimal places is roughly 110 m accuracy), or export as TopoJSON, which is significantly smaller. For printing or close-up viewing, set the tolerance to 0.

</details>

<details>
<summary>Q: Can SVG be used directly for design and layout?</summary>

Yes. SVG is a vector format and imports directly into Illustrator, Figma or PowerPoint layouts without losing sharpness when scaled. When you need a raster image, export the 2x high-resolution PNG instead.

</details>
