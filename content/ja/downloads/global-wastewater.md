---
slug: global-wastewater
title: 世界の廃水処理場データ SHP（HydroWASTE v1.0、WGS84、Point、4.4万施設）
summary: 世界の廃水処理場分布ベクトルデータセット（HydroWASTE v1.0）。Shapefile 形式で 43,980 の廃水処理場ポイントを含み、WGS84 座標系。属性には施設名、国名および ISO コード、経緯度、データ出典を収録し、圧縮パッケージには README と CSV 明細も同梱。世界の下水処理施設の空間分析に適しています。
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 廃水処理場, 下水処理場, HydroWASTE, 世界の廃水, Shapefile, WGS84, ベクターデータ, 環境インフラ, 地理データ
access: gated
trigger: 全球废水处理厂数据
keywordAliases: 废水处理厂, 废水厂数据, 污水处理设施
code: NSH-GIS-016
download: https://downloads.planetgis.cn/GIS/global-wastewater.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 6.15 MB
---

> 本データセットは**世界の廃水処理場データ（HydroWASTE v1.0）**で、Shapefile 形式で提供され、**43,980 の廃水処理場ポイント**（Point）を含み、世界の主要な国と地域をカバーします。座標系は **GCS_WGS_1984（WGS84、EPSG:4326 経緯度）**。属性には WWTP_NAME（施設名）、COUNTRY / CNTRY_ISO（国名および ISO コード）、LAT_WWTP / LON_WWTP（経緯度）、SOURCE / ORG_ID（データ出典）などを収録し、圧縮パッケージには README と CSV 明細も同梱されています。世界の下水処理施設の空間分析にそのまま利用できます。**公式の審図番号は表記されていません**。

![waste_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-waste_1.jpg)

## データ内容

- **世界の廃水処理場（Point、43,980 施設）**：各ポイントは 1 つの廃水処理場を表し、属性テーブルのフィールドは次のとおりです。
  - `WASTE_ID`：処理場の一意 ID；
  - `WWTP_NAME`：処理場名；
  - `COUNTRY` / `CNTRY_ISO`：所在国および ISO 国コード；
  - `LAT_WWTP` / `LON_WWTP`：緯度 / 経度（十進法）;
  - `SOURCE` / `ORG_ID`：データ出典および出典機関コード。
- 圧縮パッケージには `HydroWASTE_v10/README.txt` と同名の CSV が付属し、フィールドの意味、データ出典、引用方法を説明しています。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-waste_0.jpg" alt="waste_0" style="zoom:67%;" />

## 座標系と形式

座標系は **WGS84 地理座標系（EPSG:4326、経緯度）**で、`.prj` がパッケージに付属するため、一般的な GIS ソフトウェアでそのまま認識できます。天地図や OSM などの背景地図とは自然に位置が一致します。

## 使い方

1. **QGIS / ArcGIS**：そのまま「ベクタレイヤを追加」で .shp を選択して読み込みます。COUNTRY / CNTRY_ISO で分類すると、各国の処理場分布密度を表現できます。
2. **Python 空間分析**：`geopandas.read_file()` で読み込み、`matplotlib` / `keplergl` で描画します。国別に集計して処理場の数と空間パターンを統計することもできます。
3. **WebGIS 背景地図**：`ogr2geojson` で GeoJSON に変換した後、`tippecanoe` でベクタタイルを生成し、MapLibre / Leaflet に読み込んで世界の下水処理施設を可視化できます。

## 使用上の注意

- 本データセットは第三者が整理したオープンな地理資料（HydroWASTE v1.0）で、**公式の審図番号は表記されていません**。国境と行政区画の画き方はデータ出典に従うため、公開または正式に利用する場合は、公式の標準地図と南シナ海の十段線の表現を照合してください。
- 行政界、国境、南シナ海の十段線を削除、改変、移動、歪曲することは**厳禁**です。データは学習・研究・教育用の作図参考のみに利用してください。商用利用はご自身で許諾を申請してください。
- 施設の点位と名称には局所的な誤差や欠落が含まれる可能性があります。引用時は元データセットの署名と引用規約に従ってください。

## 想定用途

世界の下水処理施設の空間分布分析、都市環境インフラ研究、水環境と水質汚濁対策の教育、WebGIS 環境施設テーママップの背景地図。
