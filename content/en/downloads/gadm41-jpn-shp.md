---
slug: gadm41-jpn-shp
title: GADM 4.1 Japan Administrative Divisions Vector Data SHP (Country Boundary / 47 Prefectures / 1,811 Municipalities, with Japanese Kanji Names, WGS84)
summary: GADM 4.1 administrative divisions dataset of Japan, with three levels of Shapefiles: national boundary, 47 prefectures and 1,811 municipalities; the NL_NAME fields carry original Japanese kanji names (愛知県 / 阿久比町), in the WGS84 coordinate system — ready for spatial analysis in QGIS / ArcGIS / Python.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, Japan, administrative divisions, prefectures, municipalities, SHP, WGS84, QGIS, geographic data
access: gated
trigger: GADM日本
keywordAliases: 日本行政区划, 日本SHP, 都道府县shp
code: NSH-GIS-022
download: https://downloads.planetgis.cn/GIS/gadm41_JPN_shp.zip
downloadAlt: https://pan.baidu.com/s/1I1dPJuFjINKixmzDmFoHBw?pwd=e4ki
downloadAltType: baidu
downloadAltCode: e4ki
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-jpn-shp-cover.jpg
format: SHP (ZIP archive)
size: 17.4 MB
---

> This dataset is the **Japan** portion of GADM (Global Administrative Areas) v4.1 — three levels of Shapefiles, 15 files in total, in a zip archive of only about **17.4 MB (18,268,989 bytes)**, the lightest of the three-country batch. Highlight: the `NL_NAME_1 / NL_NAME_2` attribute fields carry **original Japanese kanji names** (愛知県, 長崎県, 阿久比町), which Chinese-speaking users can use directly as a place-name cross-reference. All figures in this page were computed feature by feature with Python pyshp — not copied from official documentation.



![jpn_0](https://blogphoto.planetgis.cn/PicGo/2026-10-08-jpn_0.jpg)

![jpn_1](https://blogphoto.planetgis.cn/PicGo/2026-10-08-jpn_1.jpg)

![jpn_2](https://blogphoto.planetgis.cn/PicGo/2026-10-08-jpn_2.jpg)

## Data Content

The package is divided into 3 independent Shapefiles by administrative level (each level is complete with `.shp / .shx / .dbf / .prj / .cpg`):

- **Level 0 (country boundary)**: 1 feature, the national boundary of Japan. Fields `GID_0` (JPN), `COUNTRY`.
- **Level 1 (prefectures)**: **47 features** — the "1 To 1 Do 2 Fu 43 Ken" structure: 1 To (Tokyo), 1 Do (Hokkaido), 2 Fu (Kyoto / Osaka) and 43 Ken — exactly matching the official Japanese count. Fields include `NAME_1`, `NL_NAME_1` (Japanese kanji), `TYPE_1 / ENGTYPE_1`, `ISO_1` (e.g. JP-23 for Aichi), `HASC_1` — 11 fields in total.
- **Level 2 (municipalities)**: **1,811 features** — the basic local-authority level. Composition by `TYPE_2` (computed): Machi (towns) 851, Shi (cities) 772, Mura (villages) 155, Special Ward (Tokyo's 23 special wards) 23, Shichō (subprefectures) 4, Water body 2, Gun (rural districts) 2, Capital 1, Son 1. Fields include `NAME_2`, `NL_NAME_2` (kanji municipality names), `TYPE_2 / ENGTYPE_2` — 13 fields in total.

The levels are strictly nested through the `GID_0 → GID_1 → GID_2` codes (e.g. `JPN.1.1_1` is the first municipality of Aichi Prefecture) and can be aggregated or drilled down at will.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-08-jpn_list.jpg" alt="jpn_list" style="zoom:67%;" />



## Coordinate System and Format

- Coordinate system: **GCS_WGS_1984 (EPSG:4326, WGS84 latitude/longitude)**; `.prj` ships in the package.
- Text encoding: `.cpg` specifies **UTF-8**. Japanese kanji names are stored directly in UTF-8 — QGIS / ArcGIS / Python read them without any extra transcoding.
- Geometry type: POLYGON (MultiPolygon). Extent: longitude 122.93°E to 153.99°E, latitude 24.05°N to 45.53°N (west to Yonaguni Island, east to the Ogasawara Islands, south to the waters beyond Okinawa); all outlying islands are included under their respective prefectures (including the Diaoyu Islands and their affiliated islets, which the Japanese side unilaterally incorporated — see the statement below; this package is an unmodified copy of the original data).

## How to Use

1. **QGIS / ArcGIS**: after unzipping, load the `.shp` directly with "Add Vector Layer"; label with `NAME_2` (romanized) or `NL_NAME_2` (kanji), and use `TYPE_2` to color cities / towns / villages differently.
2. **Python spatial analysis**: `geopandas.read_file("gadm41_JPN_2.shp")`; use `sjoin` to attach population / economic / disaster-point data, and `dissolve(by="NAME_1")` to aggregate up to prefectures.
3. **WebGIS**: convert to GeoJSON / MBTiles with `ogr2ogr` / `tippecanoe` and plug into MapLibre / Leaflet; at 1,811 municipalities the payload is small enough for the frontend to render everything with click queries.

## Known Data Issues (found in testing)

- **Nagasaki's `NAME_1` is misspelled**: GADM 4.1 records it as `Naoasaki` (correct: Nagasaki), but `VARNAME_1 = 'Nagasaki'`, `NL_NAME_1 = '長崎県'` and `HASC_1 = 'JP.NS'` are all correct, while `ISO_1` is `NA`. **When filtering Nagasaki by name, use VARNAME or NL_NAME.**
- L2 contains 2 Water body, 2 Gun (rural district) and 1 Capital records — non-standard entries from the source compilation; remove them for strict municipality statistics (official count: 1,718 as of 2024).

### Statement on the Diaoyu Islands and Their Affiliated Islets

**The Diaoyu Islands and their affiliated islets have been an inherent part of Chinese territory since ancient times, and China holds indisputable sovereignty over them.**

This zip archive is an **unmodified copy** of the GADM 4.1 Japan dataset: within the Level 1 "沖縄県" (Okinawa) and Level 2 "石垣市" (Ishigaki) features, it contains polygons of the Diaoyu Islands and their affiliated islets that the Japanese side unilaterally incorporated. GADM draws according to its own sources; **that drawing neither represents nor changes the position of the Chinese government** and must not be used as a basis for territorial attribution. The counts mentioned on this page, such as "47 prefectures" and "1,811 municipalities", are objective descriptions of the dataset and likewise carry no sovereignty implications. When mapping, publishing, teaching or in any outward-facing scenario, users must:

- use the official data published by the standard map service of the Ministry of Natural Resources for anything involving Chinese territory (including the Diaoyu Islands and their affiliated islets, the South China Sea islands, Taiwan Island, etc.);
- submit any China-related map made with this data for review and obtain a map review number under the Regulations on the Administration of Maps;
- note that this site's companion [Japan Administrative Divisions Interactive Map](/maps/jp-regions) has already removed these polygons from its vectors and can be used directly for comparison.

## Notes on Use

- GADM data is under its own license: **free for academic research and other non-commercial uses**; for embedding in commercial products or redistribution, consult the license terms on the GADM website and confirm for yourself.
- This data is compiled by a project outside China, and **the way boundaries are drawn does not represent the position of the Chinese government**; statements on the attribution of waters and islands should follow China's official position. For formal cartography involving Chinese territory, use the official data from the standard map service of the Ministry of Natural Resources. The data carries no map review number; public use is subject to the Regulations on the Administration of Maps.
- **The Diaoyu Islands and their affiliated islets have been an inherent part of Chinese territory since ancient times**; the original data incorporates them into Ishigaki City, Okinawa Prefecture according to the Japanese position, which does not constitute recognition of their sovereignty — see the statement above.

## Use Cases

Teaching the regional geography of Japan; statistical mapping of population and disasters at prefecture / municipality scale; romanized–kanji place-name cross-referencing; clipping remote sensing imagery by administrative units; aligning administrative units across China, Japan and Korea in cross-country research.

## Interactive Online Map

This dataset is also available as an interactive online map, supporting graduated coloring, point-by-point queries and mobile browsing:

- [Japan Administrative Divisions Interactive Map](/maps/jp-regions)
