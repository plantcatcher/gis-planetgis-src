---
slug: xzqh-point
title: National Administrative Division Vector Points (Province / City / County / Township Centroid Points, SHP)
summary: Representative vector points for China's four administrative levels — province, city, county and township — in the WGS84 geographic coordinate system, Shapefile format, 42,046 points in total. Ready to use in QGIS / ArcGIS for labelling, thematic map annotation and spatial analysis base layers.
date: 2026-09-14
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: administrative divisions, vector points, SHP, WGS84, province, city, county, township, centroid, QGIS, geographic data
access: gated
trigger: 行政区点
keywordAliases: 行政区划点, 省市县乡点, 行政中心点
code: NSH-SHP-003
download: https://downloads.planetgis.cn/GIS/xzqh-point.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 1.02 MB
---

> I picked up this dataset during my undergraduate years and can no longer remember where it came from. I recently reorganized it and am sharing it for free. When you use it, check the names in the [point data] — this is not a recent version, so some place names may not have been updated. I will keep organizing and sharing more geographic data. Feel free to subscribe to the WeChat account "那山那海那座城" (That Mountain, That Sea, That City).

## Data Content

The package is divided into 4 point layers by administrative level, with **42,046** points in total:

- **Province points (provincial capitals)**: 34 points, the representative capital points of the 34 provincial-level divisions (provinces, autonomous regions, municipalities and special administrative regions), with attribute fields `NAME` and `KIND`.
- **City points (prefecture-level cities)**: 304 points, the prefecture-level administrative centres nationwide, with attribute fields `NAME` and `CLASS`.
- **County points**: 2,857 points, corresponding to district- and county-level administrative units, with attribute fields `NAME` and `CLASS`.
- **Township points**: 38,851 points, split into one file per provincial-level division (e.g. `北京乡镇、街道_POINTS`, `广东乡镇、街道_POINTS`), with attribute fields `NAME`, `LAYER` and `KML_FOLDER`. Suited to fine-grained labelling and mapping down to the township and subdistrict level.

Each point layer includes the full set of `.shp / .shx / .dbf / .prj / .cpg` files. The province, city and county layers also ship with `.sbn / .sbx` spatial indexes and `.shp.xml` metadata, and can be loaded directly into mainstream GIS software.

![sheng_point](https://blogphoto.planetgis.cn/PicGo/2026-09-14-sheng_point.jpg)

![shi_point](https://blogphoto.planetgis.cn/PicGo/2026-09-14-shi_point.jpg)

![xian_point](https://blogphoto.planetgis.cn/PicGo/2026-09-14-xian_point.jpg)

![xiang_point](https://blogphoto.planetgis.cn/PicGo/2026-09-14-xiang_point.jpg)

---

## Coordinate System and Format

- Coordinate system: **WGS84 (GCS_WGS_1984)**, geographic latitude/longitude. The `.prj` projection file is included in the package, so no manual projection definition is needed.
- Text encoding: the attribute table is **GBK (code page 936 / OEM)**, and the `.cpg` file specifies the encoding. QGIS / ArcGIS generally detect the Chinese text automatically; if you see garbled characters, specify `GBK` or `GB18030` manually when loading.
- Format: Shapefile point dataset. Each file holds point geometry plus an attribute table; the coordinates mark representative centres of each administrative division (not administrative boundary lines).

## Notes on Use

- This data consists of **WGS84** coordinate points compiled from public administrative division materials, without an official map approval number from the Ministry of Natural Resources. Its coordinates differ from CGCS2000 standard maps by centimetres to metres, so **overlaying it on standard map boundaries may show offsets**. For formal mapping, use the standard maps as the authority.
- Use for internet map services, public publication or commercial purposes must comply with the *Regulations on Map Administration* and the confidentiality rules for surveying and mapping results. Administrative boundaries and the depiction of islands and reefs must follow the latest standard maps (with approval numbers) issued by the Ministry of Natural Resources, and must not be altered.
- The data is for study, research, teaching and internal analysis only; for public use, re-check against the latest administrative divisions and standard map versions.

## Use Cases

Thematic map annotation for administrative divisions, place-name labelling and symbolization, spatial attachment of population / economic data, campus geography teaching, fine-grained township-level mapping, WebGIS administrative annotation layers, and spatial joins with boundary polygon data.

---
