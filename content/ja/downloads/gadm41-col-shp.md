---
slug: gadm41-col-shp
title: GADM 4.1 コロンビア行政区画ベクターデータ SHP（国境 / 県・首都区 / 市町村、WGS84）
summary: GADM 4.1 コロンビア行政区分データセット。国境、33 の県・首都区、1118 の市町村の Shapefile を収録し、WGS84 地理座標系で QGIS / ArcGIS / Python の空間解析と作図にそのまま利用できます。
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, コロンビア, 行政区分, SHP, ベクターデータ, WGS84, QGIS, 地理データ
access: gated
download: https://pan.baidu.com/s/1udUMtf13Um38e9oWKs1fcw?pwd=2nmh
downloadType: baidu
panCode: 2nmh
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP（ZIP圧縮パッケージ）
size: 37.9 MB（37,873,927 バイト）
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-col-shp-cover.jpg
---

> 本データセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**コロンビア**部分で、行政区画の境界を Shapefile 形式で提供します。圧縮パッケージは約 **37.9 MB（37,873,927 バイト）**。GADM は国際的な学界で広く引用されている世界の行政区画データプロジェクトで、世界 400 以上の国・地域の高精度な行政境界をカバーしています。

## データ内容

パッケージ内は行政レベルごとに Shapefile に分かれています（各レベルとも `.shp / .shx / .dbf / .prj / .cpg` が揃っています）：

- **Level 0（国境）**：1 フィーチャ、コロンビア全国の境界。フィールドは `GID_0`（国コード COL）と `COUNTRY`（国名）。
- **Level 1（県・首都区）**：**33 フィーチャ**。フィールドは `NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2 コード）、`HASC_1` など。
- **Level 2（市町村）**：**1118 フィーチャ**。

3 つのレベルは `GID_0 → GID_1 → GID_2` のコードで厳密に階層的に対応しており、自由に集計したり掘り下げたりできるため、グループ別の色分け、空間結合、地域集計にそのまま使えます。

## 座標系と形式

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84 経緯度）**。`.prj` ファイルがパッケージに付属するので、投影を自分で定義する必要はありません。
- テキストエンコーディング：`.cpg` が **UTF-8** を指定。属性表は英語で格納されており、QGIS / ArcGIS / Python で開いても文字化けしません。
- ジオメトリタイプ：各レベルのデータはいずれも POLYGON（MultiPolygon）。

## 使い方

1. **QGIS / ArcGIS**：解凍後「ベクタレイヤを追加」で `.shp` をそのまま読み込み、`TYPE_1` で 1 級の類型を区別し、`TYPE_2` で 2 級を段階色分けします。人口・経済の表と `NAME_2` や `ISO_1` でテーブル結合すれば主題図ができます。
2. **Python 空間解析**：`geopandas.read_file("gadm41_COL_1.shp")` で読み込み、`geopandas.sjoin` で地点・グリッドデータを行政区に紐付けたり、`dissolve(by="NAME_1")` で 1 級に集約したりできます。
3. **WebGIS**：`ogr2ogr` で GeoJSON / MBTiles に変換してから MapLibre / Leaflet に接続し、クリック選択可能な行政区画検索を実装できます。

## 使用上の注意

- GADM データは独自のライセンスに従います。**学術研究およびその他の非商業利用は無料**です。商用製品への組み込みや外部への再配布については、GADM 公式サイトのライセンス条項を確認し、ご自身で判断してください。
- 本データは海外のプロジェクトが整理したもので、**境界の描き方はいかなる立場も代表するものではありません**。中国の領域に関わる正式な作図には、自然資源部標準地図サービスが提供する公式データを使用してください。本データには審図号も付いていないため、公開使用の際は『地図管理条例』を遵守してください。
- WGS84 と中国の正式な作図で常用される CGCS2000 にはセンチメートル級の差があるため、正式な成果では先に変換して照合することをおすすめします。

## 適した利用場面

コロンビアの地域地理教育、各級行政区の人口・経済・生態の主題図作成、空間補間と地域統計、リモートセンシング画像の行政区域によるクリッピング、国際比較研究における統一的な行政枠組みの整合など。

## オンラインインタラクティブマップ

本データセットはインタラクティブなオンラインマップにもなっており、段階色分け、地点ごとの検索、モバイルでの閲覧に対応しています：

- [コロンビア行政区画インタラクティブマップ](/maps/col-regions)
