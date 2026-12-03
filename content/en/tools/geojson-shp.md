---
slug: geojson-shp
title: GeoJSON to Shapefile Converter
summary: Convert GeoJSON to Shapefile in your browser (the complete .shp/.shx/.dbf/.prj file set), or convert SHP back to GeoJSON. Attribute table fields and Chinese character encoding are fully preserved, with support for custom coordinate reference systems and projections. All data is processed locally in memory and never uploaded to a server, making it suitable for sensitive or large GIS datasets.
link: https://covertool.planetgis.cn
order: 3
date: 2026-07-29
category: Geography Tools
tags: geography, geography tools, GeoJSON, Shapefile, format conversion
---

## Introduction

The GeoJSON to Shapefile Converter is built for GIS professionals. GeoJSON is lightweight and browser-friendly, the first choice for web maps — while the Shapefile (SHP) remains the de facto standard for desktop software such as ArcGIS and QGIS. Converting between the two is an everyday step you cannot avoid.

This tool lets you finish the conversion in your browser in seconds: no desktop GIS software to install, and no uploading your data to an untrusted server — everything is converted locally.

(Note: the tool interface is currently in Chinese; key buttons are glossed below.)

## Features

- **Two-way conversion**: GeoJSON and Shapefile supported in both directions.
- **Attributes preserved**: field names, types and values carry over completely into the output file.
- **CRS awareness**: common coordinate reference systems are detected automatically to avoid coordinate misalignment.
- **Local-first**: data is processed inside your browser and never uploaded to any third party.

## How to Use

1. Upload your `.geojson` file (or paste the JSON text).
2. Confirm the encoding and field mapping are correct.
3. Click "转换为 SHP" (convert to SHP); the tool packages a zip archive containing .shp/.shx/.dbf (plus the .prj projection file).
4. Download and open it directly in QGIS or ArcGIS.

## FAQ

<details>
<summary>Q: Why are my coordinates offset by several hundred meters after conversion?</summary>

Most likely a coordinate reference system mismatch. GeoJSON is almost always in WGS84, while some SHP projects use projected coordinate systems. Confirm the target CRS when converting.

</details>

<details>
<summary>Q: Will Chinese attribute names become garbled?</summary>

The tool applies compatibility handling to field names. We recommend using English field names; Chinese attribute values are preserved correctly.

</details>

<details>
<summary>Q: My file is too large to upload — what can I do?</summary>

For very large files, we recommend splitting them first with desktop software, or contact us for a local processing solution.

</details>
