---
slug: global-nuclear-power-2025
title: Global Nuclear Power Units and Facilities Distribution Data SHP (GNPT 2025-09, WGS84, Point, 1,387 units / 485 sites)
summary: A global nuclear power vector dataset compiled from Global Energy Monitor's Global Nuclear Power Tracker (GNPT, September 2025 release), with two Point layers at unit level (1,387 units) and site level (485 sites) in the WGS84 coordinate system. Attributes include country, project name, unit name, net capacity, operating status, reactor type, model, commissioning and retirement dates, owner, operator and GEM wiki links. It is suitable for analysing the global nuclear capacity landscape, reactor type structure and construction/retirement trends. Data license CC BY 4.0.
date: 2026-10-07
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: global nuclear power, nuclear power plant, nuclear power unit, GNPT, Global Energy Monitor, reactor type, Shapefile, WGS84, vector data, energy geography, geographic data
access: gated
trigger: 全球核电站分布数据
keywordAliases: 全球核电数据, 核电站分布数据, 全球核电SHP, GNPT
code: NSH-GIS-017
download: https://downloads.planetgis.cn/GIS/global-nuclear-power-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-global-nuclear-power-2025-cover.jpg
format: SHP (ZIP archive)
size: 0.19 MB
source: Global Energy Monitor, Global Nuclear Power Tracker (September 2025 release, CC BY 4.0)
---

> This dataset is compiled from the September 2025 release (file name marked 2025-09) of **Global Energy Monitor (GEM)**'s **Global Nuclear Power Tracker (GNPT)** and delivered as Shapefile in **two layers**: **1,387 units at unit level** and **485 sites at site level**, all Point features, in the uniform coordinate system **GCS_WGS_1984 (WGS84, EPSG:4326 latitude/longitude)** with the `.prj` included. Attributes cover country, project name, unit name, net capacity, operating status, reactor type, model, construction start / first criticality / first grid connection / commercial operation / retirement dates, owner and operator, latitude and longitude, UN geoscheme region and GEM wiki links. The package also includes a bilingual data-source readme `_README.txt`. The data license is **Creative Commons Attribution 4.0 (CC BY 4.0)**: free to use but attribution is required.



![hedian_1](https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_1.jpg)

![hedian_2](https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_2.jpg)

## Data Content

The package contains **2 Point layers** with the complete `.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx` set. **The two layers correspond one-to-one and can be joined on the `GEM locati` field**:

- **Global nuclear units_GNPT_2025-09 (1,387 units)**: each record is **one unit**. A plant with several units has several records, so a country with many large units such as the United States has the most records (410). This is the primary layer for statistics on "installed capacity, unit count, reactor type structure".
- **Global nuclear facility sites_GNPT_2025-09 (485 sites)**: deduplicated by **GEM location ID**, merging the multiple units of the same project site into one record. Attributes include `Unit Count` (number of units), `Total Capa` (total site capacity), `Unit Statu` (set of statuses) and `Reactor Ty` (set of reactor types). Use this layer for **point mapping, graduated symbology and basemap plotting** to avoid multiple overlapping points at the same address.

The unit counts in the two layers are consistent: the site layer's `Unit Count` sums to 1,387, exactly matching the record count of the unit layer.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_0.jpg" alt="hedian_0" style="zoom:67%;" />

## Field Description

Shapefile field names are limited to **10 characters**, so long field names in the source file were forcibly truncated — the most confusing aspect of this data. The restored correspondences are as follows (inferred from the official XLSX and KML; check before use):

- **Identifier and location**: `Date Last` (data update date), `Country/Ar` (Country/Area), `Project Na` (project name), `Unit Name` (unit identifier), `Latitude` / `Longitude`, `City`, `State/Prov`, `Local Area`, `Major Area`, `Subregion` / `Region` (UN subregion / continent)
- **Scale and status**: `Capacity (` (Capacity (MW), unit net capacity in MW), `Reference` (reference net capacity), `Design Net` (design net capacity), `Thermal Ca` (thermal power), `Status` (unit status)
- **Reactor type**: `Reactor Ty` (Reactor Type), `Model` (specific model, e.g. Hualong One, PHWR KWU)
- **Timeline**: `Constructi` (construction start), `First Crit` (first criticality), `First Grid` (first grid connection), `Commercial` (commercial operation), `Start Year` (commissioning year), `Retirement` (retirement year), `Retireme_1` (retirement date), `Cancellati` (cancellation year), `Planned Re` (whether retirement is planned)
- **Ownership**: `Owner` / `Owner Name` (owner and shareholding), `Operator` / `Operator N` (operator)
- **Location and provenance**: `Location A` (Location Accuracy), `GEM locati` (site ID), `GEM unit I` (unit ID), `Wiki URL` (GEM official wiki entry)

**The `.cpg` declares UTF-8**, and QGIS / ArcGIS generally detect it automatically; if some non-ASCII names display incorrectly (e.g. Latin American or French names), specify UTF-8 manually when loading.

## Coverage and Known Gaps

- **Measured coverage: 59 countries/territories, 1,387 units** (unit layer). By continent: 576 in Europe, 481 in the Americas, 284 in Asia, 46 in Africa. The top five by unit count are the United States (410), Russia (124), the United Kingdom (88), France (83) and Japan (81).
- **363 units in operation, totalling 340,443 MW (about 340 GW)**, across 31 countries/territories. The leading operating counts are the United States 94, France 57, Russia 36, South Korea 26, India 21, Canada 19, Ukraine 15 and Japan 14.
- **Status uses 10 categories**: operating 363, cancelled 310, announced 235, retired 221, pre-construction 117, cancelled - inferred 4 y (inferred cancelled after more than 4 years without progress) 47, construction 43, mothballed 25, shelved 15, shelved - inferred 2 y 11. For a "currently operating" feature you **must filter by Status first**, otherwise historically cancelled or retired projects are counted too.
- **Reactor type composition (17 categories)**: pressurized water reactor 665, boiling water reactor 184, small modular reactor 140, unlabelled 127, pressurized heavy water reactor (PHWR/CANDU type) 87, gas-cooled reactor 58, light water graphite reactor 34, high temperature gas reactor 26, fast breeder reactor 22, with the rest being niche types such as advanced boiling water reactors, liquid metal fast reactors, molten salt reactors and microreactors.
- **Commissioning years span 1951–2040** (the latter being projected years for projects under construction / planned), usable for reactor-age structure analysis.
- **Location accuracy**: 1,025 records in the unit layer are exact, 362 are approximate; the coordinates of proposed projects are mostly approximate positions and are not suitable for engineering-scale analysis.
- ⚠️ **Important gap: the measured data in this package does not include nuclear power units in mainland China or Taiwan, China**. The list of 59 countries/territories contains no China / Taiwan value; this is a filtering result in the source data compilation, not a gap caused by the coordinate system or reading method. **To produce a complete global nuclear power view, you must supplement Chinese nuclear power data yourself** (e.g. the public unit list of the China Nuclear Energy Association), otherwise you will get a serious regional structural bias.
- ⚠️ **Count discrepancy**: the `_README.txt` in the package states "1,749 points / 571 points / 61 countries", which does not match the actual Shapefiles' **1,387 / 485 / 59**. **Base all statistics on the actually loaded data**; the figures above are measured from the Shapefiles.
- The "nuclear facility sites" in this dataset refer to GNPT's **nuclear power project sites**, and **do not include** uranium mines, uranium enrichment plants, nuclear fuel fabrication plants, nuclear waste disposal sites or purely research reactors.

## Coordinate System and Format

Uniform **GCS_WGS_1984 (WGS84, EPSG:4326 latitude/longitude)**, with the `.prj` included, naturally aligned with web basemaps such as Tianditu, Amap and OSM. The archive is **0.19 MB**, about **4.04 MB** unzipped (15 files), ready to load with no projection conversion.

## How to Use

1. **QGIS / ArcGIS**: use the site layer for mapping — scale bubble size by `Total Capa` with graduated symbols; although `Status` is a merged multi-value set, you can use the expression `strpos("Unit Statu", 'operating') >= 0` to determine whether a site has operating units. Use the unit layer for statistics — summarize by `Country/Ar`, or make a reactor-age histogram by `Start Year`.
2. **Python spatial analysis**: read with `geopandas.read_file()`; `df.groupby('Status')['Capacity ('].sum()` gives capacity by status; use `matplotlib` or `plotly` for reactor-type pie charts and capacity ranking bar charts.
3. **WebGIS thematic maps**: after converting the site layer to GeoJSON with `ogr2ogr`, it can serve directly as a MapLibre / Leaflet data source; using `GEM locati` as the join key and writing the aggregated `sum(capacity)` of the unit layer into the site attributes lets the front end load only 485 points, balancing interaction performance and information.

## Notes on Use

- Data source **Global Energy Monitor, Global Nuclear Power Tracker, September 2025 release**, license **CC BY 4.0**: free to copy, modify and redistribute, but **attribution is required** and the license notice must be retained. Suggested citation: Global Energy Monitor, Global Nuclear Power Tracker, September 2025 release. Official page: https://globalenergymonitor.org/projects/global-nuclear-power-tracker/
- Country/territory names follow GEM's original wording. This dataset **contains no** national boundary or administrative boundary drawing; if maps need to show national boundaries, coastlines or the South China Sea ten-dash line, use the standard maps published by the Ministry of Natural Resources. **It is strictly forbidden** to delete, modify, displace or distort national boundaries and the ten-dash line.
- The same coordinate may host multiple project sites and multiple phases of units; "operating" capacity is updated monthly with releases, so check the latest release on the GEM website before formal reports.
- The data is for reference only in study, research and teaching cartography; publishing high-precision coordinates of nuclear facilities must comply with the relevant laws of the country concerned.

## Use Cases

Analysis of the global nuclear capacity landscape and reactor type structure; temporal evolution of operating / under-construction / retired units; global energy transition and low-carbon power geography; owner concentration and nuclear industry chain analysis; world geography and energy geography teaching demonstrations; WebGIS global nuclear energy thematic basemaps.

## Interactive Online Map

This dataset is also available as an interactive online map supporting graduated filtering, point-by-point queries and mobile browsing:

- [Global Nuclear Power Plants Interactive Map](/maps/world-nuclear)
