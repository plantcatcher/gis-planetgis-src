---
slug: gadm41-mmr-shp
title: GADM 4.1 ミャンマー行政区画ベクターデータ SHP（国境 / 省 / 邦 / 連邦区 / 県、WGS84）
summary: GADM 4.1 のミャンマー行政区画データセット。国境、15の省・邦・連邦区、63の県の Shapefile を収録し、WGS84 地理座標系で、QGIS / ArcGIS / Python による空間分析・作図にそのまま使えます。
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, ミャンマー, 行政区画, SHP, ベクターデータ, WGS84, QGIS, 地理データ
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_MMR_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP（ZIP圧縮パッケージ）
size: 10.8 MB（10,811,225 バイト）
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-mmr-shp-cover.jpg
---

> 本データセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**ミャンマー**部分で、Shapefile 形式で行政区画の境界を提供します。圧縮パッケージは約 **10.8 MB（10,811,225 バイト）**。GADM は国際的な学界で広く引用される世界の行政区画データプロジェクトで、世界400以上の国・地域の高精度な行政境界を網羅しています。

## データ内容

パッケージ内は行政階層ごとに Shapefile に分かれています（各級とも `.shp / .shx / .dbf / .prj / .cpg` が揃っています）：

- **Level 0（国境）**：1フィーチャ、ミャンマーの全国境界。フィールドは `GID_0`（国コード MMR）と `COUNTRY`（国名）。
- **Level 1（省 / 邦 / 連邦区）**：**15フィーチャ**。フィールドは `NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2 コード）、`HASC_1` などを含みます。
- **Level 2（県）**：**63フィーチャ**。

3級は `GID_0 → GID_1 → GID_2` のコードで厳密に段階的にネストしており、任意に集計またはドリルダウンでき、グループごとの色分け、空間結合、区域統計を直接支えます。

## 座標系と形式

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84経緯度）**。`.prj` ファイルはパックに付属し、投影を自分で定義する必要はありません。
- テキストエンコーディング：`.cpg` が **UTF-8** を指定しており、属性表は英語で格納されているため、QGIS / ArcGIS / Python で文字化けせずに開けます。
- ジオメトリタイプ：各級のデータはすべて POLYGON（MultiPolygon）。

## 使い方

1. **QGIS / ArcGIS**：解凍後、「ベクターレイヤーを追加」で `.shp` を直接読み込み、`TYPE_1` で1級の種類を分け、`TYPE_2` で2級を階級色分けします。人口 / 経済表を `NAME_2` または `ISO_1` でテーブル結合すればテーマ図が作れます。
2. **Python空間解析**：`geopandas.read_file("gadm41_MMR_1.shp")` で読み込み、`geopandas.sjoin` で地点 / グリッドデータを行政区に結合するか、`dissolve(by="NAME_1")` で1級に集計します。
3. **WebGIS**：`ogr2ogr` で GeoJSON / MBTiles に変換してから MapLibre / Leaflet に接続し、クリックで選択できる行政区画検索を実現します。

## 使用上の注意

- GADM データは独自のライセンスを採用しています：**学術研究およびその他の非商用利用は無料**。商用製品への組み込みや対外的な再配布については、GADM 公式サイトのライセンス条項を参照し、自ら確認してください。
- 本データは国外のプロジェクトが整理したもので、**境界の画き方はいかなる立場も代表しません**。中国の領域に関わる正式な作図には、自然資源部標準地図サービスが公開する公式データを使用してください。データには審図番号も付いていないため、公開利用は『地図管理条例』を遵守してください。
- WGS84 と中国の正式な地図作成で一般的な CGCS2000 にはセンチメートル級の差があります。正式な成果物では、まず変換して照合することをおすすめします。

## 想定用途

ミャンマーの地域地理教育、各級行政区画の人口 / 経済 / 生態のテーマ別作図、空間補間と区域統計、リモートセンシング画像の行政区によるクリップ、国際比較研究における統一的な行政枠組みの整合など。

## インタラクティブオンライン地図

本データセットは操作可能なオンライン地図にもなっています。級ごとの色分け、点ごとの検索、モバイルでの閲覧に対応：

- [ミャンマー行政区画インタラクティブ地図](/maps/mmr-regions)
