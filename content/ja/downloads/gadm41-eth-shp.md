---
slug: gadm41-eth-shp
title: GADM 4.1 エチオピア行政区画ベクターデータ SHP（国境 / 州 / 特別市 / ゾーン、WGS84）
summary: エチオピアの GADM 4.1 行政区画データセット。国境、11の州・特別市、79のゾーンのShapefileを収録し、WGS84地理座標系で、QGIS / ArcGIS / Pythonの空間解析と作図にそのまま利用できます。
date: 2026-10-11
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, エチオピア, 行政区画, ベクターデータ, SHP, WGS84, QGIS, 地理データ
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_ETH_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 1.3 MB (1,338,970 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-13-gadm41-eth-shp-cover.jpg
---

> このデータセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**エチオピア**部分で、Shapefile形式の行政区画境界を提供します。圧縮アーカイブは約 **1.3 MB (1,338,970 bytes)** です。GADMは国際的な学術界で広く参照される世界行政区画データプロジェクトで、世界400以上の国・地域の高精度な行政境界を収録しています。東アフリカ高地に位置し、11の州と2つの特別市が民族・言語の分布に沿って区分されるコーヒー発祥の国です。

## データ内容

パッケージ内は行政階層ごとにShapefileに分かれています（各階層とも `.shp / .shx / .dbf / .prj / .cpg` が揃っています）：

- **Level 0（国境）**：1フィーチャ、エチオピア全国の境界。フィールドは `GID_0`（国コード ETH）と `COUNTRY`（国名）です。
- **Level 1（州・特別市）**：**11フィーチャ**。`NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2コード）、`HASC_1` などのフィールドがあります。
- **Level 2（ゾーン）**：**79フィーチャ**。
- **Level 3（より詳細な階層）**：**690フィーチャ**（このパッケージ固有の構成で、多くの国ではGADMはL2までです）。

各階層は `GID_0 → GID_1 → GID_2` のコードで厳密にネストされ、集計やドリルダウンができます。

## 座標系とフォーマット

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84経緯度）**。`.prj` ファイルがパッケージに含まれています。
- テキストエンコード：`.cpg` は **UTF-8** を指定し、属性表は元データの言語（英語）で保存されています。
- ジオメトリタイプ：全階層がPOLYGON（MultiPolygon）です。

## 使い方

1. **QGIS / ArcGIS**：解凍後、「ベクタレイヤーの追加」で `.shp` を読み込み、`TYPE_1` と `TYPE_2` で階層を色分けします。統計表は `NAME_2` または `ISO_1` で結合できます。
2. **Python空間解析**：`geopandas.read_file("gadm41_ETH_1.shp")`、`geopandas.sjoin`、`dissolve(by="NAME_1")` を利用できます。
3. **WebGIS**：`ogr2ogr` で GeoJSON / MBTiles に変換し、MapLibre / Leaflet に組み込みます。

## 使用上の注意

- GADMデータは独自ライセンスです。**学術研究その他の非商業用途では無料**です。商業利用・再配布は公式条項を確認してください。
- 本データは中国国外のプロジェクトが整理したもので、**境界の描き方は中国政府の立場を示すものではありません**。中国領域の正式な地図作成には自然資源部標準地図サービスの公式データを使用し、公開利用時は「地図管理条例」を遵守してください。
- WGS84とCGCS2000にはセンチメートル級の差があります。正式な成果物では先に変換して確認してください。

## 利用シーン

エチオピアの地域地理教育、行政レベル別の人口・経済・生態の主題図作成、空間補間と地域統計、リモートセンシング画像の行政区画別クリッピング、多国間研究で統一した行政枠組みに対応付ける作業など。

## オンラインインタラクティブマップ

- [エチオピア行政区画インタラクティブマップ](/maps/eth-regions)
