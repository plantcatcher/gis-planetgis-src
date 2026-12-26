---
slug: gadm41-ind-shp
title: GADM 4.1 インド行政区画ベクターデータ SHP（国境 / 州 / 連邦直轄領 / 県、WGS84）
summary: インドの GADM 4.1 行政区画データセット。国境、35の州・連邦直轄領、648の県のShapefileを収録し、WGS84地理座標系で、QGIS / ArcGIS / Pythonの空間解析と作図にそのまま利用できます。
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, インド, 行政区画, ベクターデータ, SHP, WGS84, QGIS, 地理データ
access: gated
download: https://pan.baidu.com/s/1XvmcafI-vQQpZd_LqzcosQ?pwd=ymxe
downloadType: baidu
panCode: ymxe
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 24.7 MB (24,701,451 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-ind-shp-cover.jpg
---

> このデータセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**インド**部分で、Shapefile形式の行政区画境界を提供します。圧縮アーカイブは約 **24.7 MB (24,701,451 bytes)** です。GADMは国際的な学術界で広く参照される世界行政区画データプロジェクトで、世界400以上の国・地域の高精度な行政境界を収録しています。

## データ内容

パッケージ内は行政階層ごとにShapefileに分かれています（各階層とも `.shp / .shx / .dbf / .prj / .cpg` が揃っています）：

- **Level 0（国境）**：1フィーチャ、インド全国の境界。フィールドは `GID_0`（国コード IND）と `COUNTRY`（国名）です。
- **Level 1（州・連邦直轄領）**：**35フィーチャ**。`NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2コード）、`HASC_1` などのフィールドがあります。
- **Level 2（県）**：**648フィーチャ**。

各階層は `GID_0 → GID_1 → GID_2` のコードで厳密にネストされ、集計やドリルダウンができます。

## 座標系とフォーマット

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84経緯度）**。`.prj` ファイルがパッケージに含まれています。
- テキストエンコード：`.cpg` は **UTF-8** を指定し、属性表は元データの言語（英語）で保存されています。
- ジオメトリタイプ：全階層がPOLYGON（MultiPolygon）です。

## 使い方

1. **QGIS / ArcGIS**：解凍後、「ベクタレイヤーの追加」で `.shp` を読み込み、`TYPE_1` と `TYPE_2` で階層を色分けします。統計表は `NAME_2` または `ISO_1` で結合できます。
2. **Python空間解析**：`geopandas.read_file("gadm41_IND_1.shp")`、`geopandas.sjoin`、`dissolve(by="NAME_1")` を利用できます。
3. **WebGIS**：`ogr2ogr` で GeoJSON / MBTiles に変換し、MapLibre / Leaflet に組み込みます。

## 使用上の注意

- GADMデータは独自ライセンスです。**学術研究その他の非商業用途では無料**です。商業利用・再配布は公式条項を確認してください。
- 本データは中国国外のプロジェクトが整理したもので、**境界の描き方は中国政府の立場を示すものではありません**。中国領域の正式な地図作成には自然資源部標準地図サービスの公式データを使用し、公開利用時は「地図管理条例」を遵守してください。
- WGS84とCGCS2000にはセンチメートル級の差があります。正式な成果物では先に変換して確認してください。
- **地図作成上の注記**：本サイトの変換データでは、中国・インド国境に関するGADMの主張側の重複地域を除外し、南チベット地域を表示せず統計にも含めません。アクサイチンとカラコルム回廊は中国に帰属させ、ジャンムー・カシミールはインドが実効支配する部分のみを残しています。正式な地図作成には自然資源部標準地図サービスの公式データを使用してください。

## 利用シーン

インドの地域地理教育、行政レベル別の人口・経済・生態の主題図作成、空間補間と地域統計、リモートセンシング画像の行政区画別クリッピング、多国間研究で統一した行政枠組みに対応付ける作業など。

## オンラインインタラクティブマップ

- [インド行政区画インタラクティブマップ](/maps/ind-regions)
