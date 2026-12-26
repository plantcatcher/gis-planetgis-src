---
slug: global-airports-2025
title: 2025年 世界空港分布データ SHP（WGS84、Point、8.2万空港）
summary: 2025年の世界空港分布ベクターデータセット。Shapefile 形式で 82,262 の空港ポイントを含み、WGS84 座標系です。属性には ICAO/IATA 識別子、空港タイプ、名称、経緯度、標高、所属大陸を収録し、世界の航空ネットワーク、空港密度、地域のアクセシビリティ分析に適しています。
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 世界の空港, 空港分布, 空港データ, 航空, Shapefile, WGS84, ベクターデータ, 交通地理, 地理データ
access: gated
trigger: 2025全球机场分布数据
keywordAliases: 全球机场数据, 机场分布数据, 全球机场shp
code: NSH-GIS-015
download: https://downloads.planetgis.cn/GIS/global-airports-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 7.85 MB
---

> 本データセットは **2025年の世界空港分布データ**で、Shapefile 形式で提供され、各大陸をカバーする **82,262 の空港ポイント（Point）**を収録しています。座標系は **GCS_WGS_1984（WGS84、EPSG:4326 経緯度）**、属性には ident（ICAO/IATA 識別子）、type（空港タイプ）、name（名称）、latitude_d / longitude_（経緯度）、elevation_（標高）、continent（所属大陸）が含まれ、世界の航空ネットワーク分析と作図にそのまま利用できます。**公式の地図審査番号は付されていません。**

![airport_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_1.jpg)

![airport_2](https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_2.jpg)

## データ内容

- **世界の空港分布（Point、82,262 点）**：各レコードが1つの空港ポイントで、属性テーブルのフィールドは次のとおりです。
  - `ident`：空港識別子（ICAO または IATA コード）。
  - `type`：空港タイプ（large_airport / medium_airport / small_airport / heliport など）。
  - `name`：空港名称。
  - `latitude_d` / `longitude_`：緯度 / 経度（十進度）。
  - `elevation_`：標高（メートル）。
  - `continent`：所属大陸。
- データは世界全体をカバーし、航空ネットワーク密度、空港タイプの構成、地域のアクセシビリティ分析に適しています。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_0.jpg" alt="airport_0" style="zoom: 67%;" />

## 座標系と形式

座標系は **WGS84 地理座標系（EPSG:4326、経緯度）**です。`.prj` はパッケージに付属しており、主要な GIS ソフトでそのまま認識されます。天地図や OSM などのベースマップとも自然に一致します。

## 使い方

1. **QGIS / ArcGIS**：「ベクタレイヤを追加」から .shp を選択して読み込みます。type または continent で等級別にシンボル表示し、空港の等級と分布を表現できます。
2. **Python 空間分析**：`geopandas.read_file()` で読み込み、`matplotlib` / `keplergl` で作図したり、大陸／タイプ別にグループ集計したりできます。
3. **WebGIS ベースマップ**：`ogr2geojson` で GeoJSON に変換した後、`tippecanoe` でベクタタイルを生成し、MapLibre / Leaflet に読み込んで世界の空港を可視化します。

## 使用上の注意

- 本データセットは第三者が整理した公開航空資料であり、**公式の地図審査番号は付されていません**。国境と行政区画の描き方はデータソースに従います。公開・正式利用の際は、公式の標準地図および南シナ海の十段線の表現と照合してください。
- 国境および南シナ海の十段線の削除・移動・歪曲は**厳禁**です。データは学習・研究・教育用の作図参考に限り、商業利用には別途許諾の取得が必要です。
- 空港の経緯度や標高には局所的な誤差がある場合があります。重要な用途では公式の航空情報を基準にしてください。

## 適用シーン

世界の航空ネットワークと空港密度分析、空港タイプ構成の研究、地域のアクセシビリティとハブの識別、交通地理の教育、WebGIS による世界の空港テーマベースマップ。
