---
slug: global-hydro-plants-shp
title: Global Hydropower Plant Distribution Data SHP (GloHydroRes v1, WGS84, Point, 7,778 Plants, with Original CSV)
summary: The GloHydroRes v1 comprehensive global hydropower plant inventory. This package provides both a point Shapefile of the same name and the original CSV ledger, covering 7,778 hydropower plants in 128 countries/regions in the WGS84 latitude/longitude coordinate system. Its 29 fields include installed capacity, commissioning year, development type (storage / run-of-river / pumped storage / canal diversion), dam name and height, reservoir name, area and volume, head, river, and a per-record data source — suitable for analysing global hydropower distribution, dam–reservoir coupling and plant type composition.
date: 2026-10-07
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: global hydropower plants, hydropower distribution, GloHydroRes, hydropower capacity, Shapefile, WGS84, vector data, hydropower resources, energy geography, geographic data
access: gated
trigger: 全球水电站分布数据
keywordAliases: 全球水电数据, 水电站分布数据, 全球水电站SHP, GloHydroRes
code: NSH-GIS-019
download: https://downloads.planetgis.cn/GIS/global-hydro-plants-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-global-hydro-plants-shp-cover.jpg
format: SHP (ZIP archive)
size: 1.67 MB
source: GloHydroRes v1 (global hydropower plant inventory merged from WRI / JRC / EHA / RePP)
---

> This dataset is the comprehensive global hydropower plant inventory **GloHydroRes v1 (Global Hydropower Reservoir / Plants dataset, version 1)**. The package contains a **point Shapefile of the same name (7,778 plants) + the original CSV ledger (`GloHydroRes_vs1.csv`, 2.1 MB) + ArcGIS metadata `.shp.xml`**. The coordinate system is uniformly **GCS_WGS_1984 (WGS84, EPSG:4326 latitude/longitude)**, with the `.prj` file included plus `.sbn / .sbx` spatial indexes. The data integrates several public sources — **WRI (World Resources Institute), JRC (Joint Research Centre of the European Commission), EHA, RePP** and others; each record's original source is given in the `plant_sour` field (WRI 3,983, JRC 2,263, EHA 1,223, RePP 242, and the rest links to individual national official registers). The **29 attribute fields** cover capacity, year, type, dam, reservoir, head, river and provenance links, making this the most information-dense open version available for global hydropower thematic analysis.

> Tip: the data source of this site's "Global Hydropower Plants" interactive map is the same as this package (both derive from `GloHydroRes_vs1.csv`). If you verified a point on that map, recalculating locally with this package should give the same result.

![shuidian_1](https://blogphoto.planetgis.cn/PicGo/2026-10-07-shuidian_1.jpg)

![shuidian_2](https://blogphoto.planetgis.cn/PicGo/2026-10-07-shuidian_2.jpg)



## Data Content

- **Features and geometry**: a single Point layer with **7,778 hydropower plants** (**4 of which have Null Shape empty geometry** — defects in the source data itself; after loading they appear in the attribute table as blank / without geometry and should be excluded before statistics).
- **Covers 128 countries/regions**. Top by plant count: United States 1,223, China 938, Norway 709, Brazil 569, Canada 519, France 346, Italy 283, Switzerland 249, India 239, Sweden 177. Ranked by **total installed capacity**, the picture is completely different: China **254.8 GW**, Brazil 105.8 GW, United States 101.8 GW, Canada 80.7 GW, Russia 48.8 GW, India 46.1 GW, Norway 32.2 GW, Japan 28.7 GW, France 21.6 GW, Italy 19.0 GW.
- **Total installed capacity 1,101,414 MW (about 1,101 GW)**; `capacity_m` has a valid value for all 7,778 records, with no missing data.
- **Development type (`plant_type`)**: run-of-river `ROR` 3,236, storage (reservoir) `STO` 2,662, **unlabelled** 1,251, pumped storage `PS` 332, canal diversion `Canal` 297. The 1,251 unlabelled plants are about 16%; handle them as a separate category in type-composition analysis.
- **Commissioning year**: measured range **1830–2024** (spanning nearly two centuries), but **663 records lack a year**. Binned by era: about 32 plants before 1900, about 2,029 in 1900–1959, about 2,693 in 1960–1999, and about 2,361 after 2000 — the data itself reveals a clear rhythm in the history of hydropower development.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-07-2026-10-07-shuidian_0.jpeg" alt="shuidian_0" style="zoom:67%;" />

## Field Descriptions (29)

The raw Shapefile field names are short English names; the main fields are described below:

- **Identity and location**: `ID` (GHR-prefixed sequential number, e.g. GHR00001, the first GloHydroRes record), `name` (plant name), `country`, `plant_lat` / `plant_lon` (unit latitude/longitude), `man_dam_la` / `man_dam_lo` (manually calibrated dam site coordinates; 0 means not calibrated)
- **Scale and timing**: `capacity_m` (capacity, MW), `year` (commissioning year), `plant_type` (type code), `plant_ty_1` (source of the type determination), `plant_sour` / `plant_so_1` (data source and its internal ID)
- **Dam**: `dam_name`, `dam_height` (dam height, metres; maximum **305 m**), `dam_heig_1` (source of dam height)
- **Reservoir**: `res_name`, `res_avg_de` (mean depth, metres), `res_area_k` (reservoir area, km²), `res_vol_km` (storage volume, km³), `res_attr_s` / `res_attr_i` (reservoir attribute source and GranD reservoir ID), `res_dam_so` / `res_dam__1` (dam–reservoir linkage source and GranD ID; 4,557 non-zero), `hydrolakes` (HydroLAKES polygon ID; 3,394 non-zero)
- **Hydrology**: `river` (river; 6,371 with values), `head_m` (head, metres; maximum **2,000 m**), `head_sourc` (source of head)
- **Quality control**: `final_comm` (574 non-empty, containing JRC annotations, "Not sure if dam location is correct", "Location is wrong in WRI" and other verification notes)

**Several high-value cross fields**: `res_area_k` totals about **551,011 km²**, and together with `res_vol_km` supports storage–area relationship analysis; `hydrolakes` and `res_dam__1` allow direct foreign-key joins to the public HydroLAKES and GranD databases, attaching hydropower attributes to reservoir polygons; records with a non-empty `final_comm` should be verified first in formal outputs.

## Coordinate System and Format

Uniform **WGS84 geographic coordinate system (EPSG:4326 latitude/longitude)**, with the `.prj` file included; aligns naturally with Tianditu, Esri World Imagery, OSM and other web basemaps.

- The archive is **1.67 MB** compressed and **32.35 MB** uncompressed (8 files); most of the volume comes from the `.dbf` (30 MB).
- ⚠️ **Encoding note**: there is **no `.cpg` file** in the package. Testing shows the DBF is **GBK (CP936) encoded**; opening it with QGIS's default UTF-8 will show accented characters in European (Portuguese, German, French) plant names as garbled text or question marks. **Correct approach**: in QGIS "Add Vector Layer" → Encoding, choose **GBK / CP936**, or read with `gpd.read_file(path, encoding='gbk')`. In addition, a few names were already replaced with `?` during source data cleaning (e.g. `Apol?nio Sales`); this is character loss in the source data itself, not archive corruption.

## How to Use

1. **QGIS / ArcGIS**: after loading, use `plant_type` for categorical colouring (4 classes + unlabelled) and `capacity_m` for graduated bubbles; overlay Esri World Imagery to visually verify dam coordinates (this data is for global scale — Amap / Baidu basemaps are blank outside China). Filter by `country` first; 7,778 points are extremely dense on a world map.
2. **Python spatial analysis**: read with `geopandas.read_file(path, encoding='gbk')`, drop the 4 empty geometries with `df.dropna(subset=['geometry'])`, then group statistics by `country` / `plant_type`; with HydroLAKES you can further analyse "capacity per unit storage" or "dam height–capacity regression".
3. **WebGIS thematic maps**: either the CSV or the SHP works — the CSV is convenient for cleaning with pandas and generating GeoJSON directly. Layered rendering is recommended: at global zoom show only giant plants with `capacity_m` ≥ 1,000 MW, and render the rest as clustered bubbles by `plant_type` for the best interactive performance.
4. **Cross-check with the original CSV**: the SHP attribute table has the same row count as `GloHydroRes_vs1.csv`. When you need complete long text (such as very long provenance URLs), use the CSV — Shapefile text fields have a 254-byte limit, so some long links may be truncated.

## Notes on Use

- The dataset integrates public sources such as WRI / JRC / EHA / RePP (JRC Open Data is generally licensed under CC BY 4.0-type terms). **When citing, credit GloHydroRes v1 and the original source of each record (the `plant_sour` field)**.
- ⚠️ **Compliance note:** the original `country` field contains a separate **`Taiwan`** value (7 plants in total). This is not a statement of sovereign statehood — this site's policy is to **merge it into China** (`country == 'China'` 938 + `Taiwan` 7), and both mapping and statistics treat it as the Taiwan region of China; it must never be described as an independent country.
- This layer contains **no national borders or administrative boundaries**. Where national borders, coastlines or the ten-dash line in the South China Sea are shown, use the standard maps published by the Ministry of Natural Resources; **strictly prohibit** deleting, altering, displacing or distorting borders and the ten-dash line.
- Installed capacity and commissioning year differ in definition because of the multi-source merge; `final_comm` flags some records with doubtful locations. For engineering or publication use, verify against the latest official data from national energy authorities / plant owners.
- The data is for study, research and teaching cartography reference only.

## Use Cases

Global hydropower resource distribution and development intensity mapping, comparison of hydropower capacity and type composition (storage / run-of-river / pumped storage), dam–reservoir–river coupling analysis, reservoir inundation area and storage statistics, time-series visualization of hydropower history (1830–2024), energy geography and world geography teaching demonstrations, and local in-depth analysis paired with this site's "Global Hydropower Plants" interactive map.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated filtering, point-by-point queries and mobile browsing:

- [Global Hydropower Plant Distribution Interactive Map](/maps/world-hydro)
