---
slug: gadm41-can-shp
title: GADM 4.1 カナダ行政区画ベクターデータ SHP（国境 / 13州・準州 / 293 / 5,581、WGS84）
summary: カナダの GADM 4.1 行政区画データセット。国境、10州＋3準州、293の第2級区画、5,581の第3級単元という4レベルのShapefileを収録し、北緯83°までをカバーします。WGS84座標系で、QGIS / ArcGIS / Pythonの空間解析にそのまま利用できます。
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, カナダ, 行政区画, ベクターデータ, SHP, WGS84, QGIS, 地理データ
access: gated
trigger: GADM加拿大
keywordAliases: 加拿大行政区划, 加拿大SHP, 加拿大shp
code: NSH-GIS-030
download: https://pan.baidu.com/s/1bpguIwu8sNe03suanZLGow?pwd=tg2b
downloadType: baidu
panCode: tg2b
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-can-shp-cover.jpg
format: SHP (ZIP archive)
size: 138.5 MB
---

> カナダのGADM 4.1行政区画データセットです。4レベル・18ファイル、圧縮サイズは約 **138.5 MB**（138,486,911 bytes）で、北緯83.1°までを収録します。

## データ内容

- **Level 0（国境）**：1フィーチャ。
- **Level 1（州・準州）**：**13フィーチャ**（10州＋3準州）。
- **Level 2**：**293フィーチャ**。
- **Level 3**：**5,581フィーチャ**。

各階層は `GID_0 → GID_1 → GID_2 → GID_3`（例：`CAN.1.2.1_1`）でネストされます。

## 座標系とフォーマット

- **GCS_WGS_1984（EPSG:4326、WGS84経緯度）**、L2以外は`.prj`同梱。
- L2には`.prj`と`.cpg`がなく、その他はUTF-8です。
- POLYGON（MultiPolygon）、経度 -141.01°〜-52.62°、緯度41.68°N〜83.11°N、面積約 **9.955 million km²**（EPSG:6933で計算）。

## 使い方

QGIS / ArcGISでL1を州・準州の主題図に、L2 / L3を郡・市町村分析に使用できます。Pythonでは `geopandas.read_file("gadm41_CAN_3.shp", encoding="utf-8")` と `dissolve(by="NAME_1")`、WebGISでは `ogr2ogr` / `tippecanoe` を利用してください。

## 使用上の注意

L2はEPSG:4326を手動指定してください。高緯度島嶼を簡略化する場合は最小面積の下限を設けます。GADMデータは学術研究その他の非商業用途で無料ですが、商用利用・再配布は公式条項を確認してください。

## 利用シーン

カナダの地域地理教育、人口・資源統計、北方林・永久凍土研究、極地航路分析、北米行政枠組みの整合など。

## オンラインインタラクティブマップ

- [カナダ行政区画インタラクティブマップ](/maps/can-regions)
