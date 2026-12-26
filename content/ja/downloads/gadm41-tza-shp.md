---
slug: gadm41-tza-shp
title: GADM 4.1 タンザニア行政区画ベクターデータ SHP（国境 / 州 / 県・区、WGS84）
summary: GADM 4.1 のタンザニア行政区画データセット。国境、31州、186県・区のShapefileを収録し、WGS84地理座標系で、QGIS / ArcGIS / Pythonでの空間解析と作図にそのまま使えます。
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, タンザニア, 行政区画, SHP, ベクターデータ, WGS84, QGIS, 地理データ
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_TZA_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP（ZIP圧縮パッケージ）
size: 19.3 MB（19,314,297 バイト）
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-tza-shp-cover.jpg
---

> 本データセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**タンザニア**部分で、Shapefile形式の行政区画境界を提供します。圧縮パッケージは約 **19.3 MB（19,314,297 バイト）**。GADM は国際学界で広く引用される世界行政区画データプロジェクトで、世界400以上の国・地域の高精度な行政境界をカバーしています。

## データ内容

パッケージは行政階層ごとに Shapefile に分かれています（各階層とも `.shp / .shx / .dbf / .prj / .cpg` が揃っています）：

- **Level 0（国境）**：1フィーチャ、タンザニア全国の境界。フィールドは `GID_0`（国コード TZA）と `COUNTRY`（国名）。
- **Level 1（州）**：**31フィーチャ**。フィールドは `NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2 コード）、`HASC_1` など。
- **Level 2（県・区）**：**186フィーチャ**。

3階層は `GID_0 → GID_1 → GID_2` のコードで厳密に段階的にネストしており、任意に集計したりドリルダウンしたりできます。グループ別の色分け、空間結合、地域統計にそのまま対応します。

## 座標系と形式

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84経緯度）**。`.prj` ファイルがパッケージに付属するため、投影を自分で定義する必要はありません。
- テキストエンコーディング：`.cpg` が **UTF-8** を指定。属性テーブルは英語で格納されおり、QGIS / ArcGIS / Python で文字化けなく開けます。
- ジオメトリタイプ：各階層とも POLYGON（MultiPolygon）。

## 使い方

1. **QGIS / ArcGIS**：解凍後、「ベクターレイヤーを追加」で直接 `.shp` を読み込みます。`TYPE_1` で一級区分の類型を分け、`TYPE_2` で二級区分を階級色分けします。人口／経済テーブルを `NAME_2` または `ISO_1` でテーブル結合すれば、すぐに主題図ができます。
2. **Python空間解析**：`geopandas.read_file("gadm41_TZA_1.shp")` で読み込み、`geopandas.sjoin` で観測点／グリッドデータを行政区に紐づけ、`dissolve(by="NAME_1")` で一級区分に集計します。
3. **WebGIS**：`ogr2ogr` で GeoJSON / MBTiles に変換してから MapLibre / Leaflet に接続し、クリック可能な行政区画検索を実現します。

## 使用上の注意

- GADM データは独自のライセンスを採用しています：**学術研究およびその他の非商用利用は無料**。商用製品への組み込みや対外的な再配布については、GADM 公式サイトのライセンス条項を参照し、自ら確認してください。
- 本データは国外のプロジェクトが整理したもので、**境界の描き方はいかなる立場も代表しません**。中国の領域に関わる正式な作図には、自然資源部標準地図サービスが公開する公式データを使用してください。データには審図番号が付いておらず、公開利用は『地図管理条例』を遵守してください。
- WGS84 は中国の正式な作図で通常用いられる CGCS2000 とセンチメートル級の差があります。正式な成果では事前に変換して照合することをおすすめします。

## 想定用途

タンザニアの地域地理教育、各級行政区画ごとの人口／経済／生態の主題図作成、空間補間と地域統計、リモートセンシング画像の行政区域によるクリップ、国際比較研究における統一された行政区分の枠組みへの整合など。

## インタラクティブオンライン地図

本データセットは操作可能なオンライン地図にもなっており、階級ごとの色分け、点ごとの検索、モバイルでの閲覧に対応しています：

- [タンザニア行政区画インタラクティブ地図](/maps/tza-regions)
