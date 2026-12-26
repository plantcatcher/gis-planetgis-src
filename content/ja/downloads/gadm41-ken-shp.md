---
slug: gadm41-ken-shp
title: GADM 4.1 ケニア行政区画ベクターデータ SHP（国境 / 郡 / 選挙区・準郡、WGS84）
summary: GADM 4.1 のケニア行政区画データセット。国境、47の郡、300の選挙区／準郡の Shapefile を含み、WGS84 地理座標系で、QGIS / ArcGIS / Python での空間解析と作図にそのまま利用できます。
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, ケニア, 行政区画, SHP, ベクターデータ, WGS84, QGIS, 地理データ
access: gated
download: https://pan.baidu.com/s/1xBMSKelc6HjI_E_5aumOtw?pwd=x729
downloadType: baidu
panCode: x729
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP（ZIP圧縮パッケージ）
size: 27.5 MB（27,462,377 バイト）
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-ken-shp-cover.jpg
---

> 本データセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**ケニア**部分で、Shapefile 形式で行政区画境界を提供します。圧縮パッケージは約 **27.5 MB（27,462,377 バイト）**です。GADM は国際学界で広く引用される世界の行政区画データプロジェクトで、世界400以上の国・地域の高精度な行政境界をカバーしています。

## データ内容

パッケージ内は行政階層ごとに Shapefile に分かれています（各階層とも `.shp / .shx / .dbf / .prj / .cpg` を完備）：

- **Level 0（国境）**：1フィーチャ、ケニア全土の国境。フィールドは `GID_0`（国コード KEN）と `COUNTRY`（国名）。
- **Level 1（郡）**：**47フィーチャ**。フィールドは `NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2 コード）、`HASC_1` など。
- **Level 2（選挙区／準郡）**：**300フィーチャ**。

3階層は `GID_0 → GID_1 → GID_2` のコードで厳密に階層的にネストされ、任意に集約・ドリルダウンでき、グループ別色分け、空間結合、地域統計を直接支えます。

## 座標系と形式

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84 経緯度）**。`.prj` ファイルを同梱しており、投影を自分で定義する必要はありません。
- テキストエンコーディング：`.cpg` が **UTF-8** を指定。属性テーブルは英語で格納されており、QGIS / ArcGIS / Python で文字化けなく開けます。
- ジオメトリ型：全階層とも POLYGON（MultiPolygon）。

## 使い方

1. **QGIS / ArcGIS**：解凍後、直接「ベクターレイヤーを追加」で `.shp` を読み込みます。`TYPE_1` でレベル1の類型を区別し、`TYPE_2` でレベル2を段階色分けします。人口／経済表と `NAME_2` または `ISO_1` でテーブル結合すれば主題図ができます。
2. **Python 空間解析**：`geopandas.read_file("gadm41_KEN_1.shp")` で読み込み、`geopandas.sjoin` で観測点／グリッドデータを行政区に紐付け、`dissolve(by="NAME_1")` でレベル1に集約できます。
3. **WebGIS**：`ogr2ogr` で GeoJSON / MBTiles に変換して MapLibre / Leaflet に接続し、クリック可能な行政区画検索を作成します。

## 使用上の注意

- GADM データは独自のライセンスを採用しています：**学術研究およびその他の非商用利用は無料**。商用製品への組み込みや対外的な再配布は、GADM 公式サイトのライセンス条項を確認し、ご自身で判断してください。
- 本データは国外のプロジェクトが整理したもので、**境界の描き方はいかなる立場も表しません**。中国の領域に関わる正式な作図では、自然資源部標準地図サービスが提供する公式データを使用してください。データには審図番号の表示もなく、公開利用にあたっては『地図管理条例』を遵守してください。
- WGS84 と、国内の正式な作図でよく使われる CGCS2000 にはセンチメートル級の差異があります。正式な成果では先に変換して確認することをおすすめします。

## 想定用途

ケニア地域地理の教育、各級行政区画別の人口／経済／生態の主題図作成、空間補間と地域統計、リモートセンシング画像の行政区画によるクリップ、国際比較研究における統一行政枠組みの整合など。

## オンラインインタラクティブマップ

本データセットはインタラクティブなオンラインマップにもなっており、階級色分け、ポイント単位の照会、モバイルでの閲覧に対応しています：

- [ケニア行政区画インタラクティブマップ](/maps/ken-regions)
