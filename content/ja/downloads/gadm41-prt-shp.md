---
slug: gadm41-prt-shp
title: GADM 4.1 ポルトガル行政区画ベクターデータ SHP（国境 / 区 / 自治区 / 自治市、WGS84）
summary: GADM 4.1 のポルトガル行政区画データセット。国境、20の区・自治区、308の自治市のShapefileを収録し、WGS84地理座標系で、QGIS / ArcGIS / Pythonでの空間解析と作図にそのまま使えます。
date: 2026-10-15
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, ポルトガル, 行政区画, SHP, ベクターデータ, WGS84, QGIS, 地理データ
access: gated
download: https://pan.baidu.com/s/1uQOXmxFN2_qSn9zAbgGNYg?pwd=9asi
downloadType: baidu
panCode: 9asi
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 61.5 MB (61,513,701 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-15-gadm41-prt-shp-cover.jpg
---

> 本データセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**ポルトガル**部分で、Shapefile 形式で行政区画の境界を提供します。圧縮パッケージは約 **61.5 MB（61,513,701 バイト）**です。GADM は国際的な学術界で広く引用される世界行政区画データプロジェクトで、世界 400 以上の国・地域の高精度な行政境界をカバーします。

## データ内容

パッケージ内は行政階層ごとに Shapefile に分かれています（各階層とも `.shp / .shx / .dbf / .prj / .cpg` が揃っています）：

- **Level 0（国境）**：1 フィーチャ、ポルトガル全国の境界。フィールドは `GID_0`（国コード PRT）と `COUNTRY`（国名）。
- **Level 1（区 / 自治区）**：**20 フィーチャ**。フィールドに `NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2 コード）、`HASC_1` などがあります。
- **Level 2（自治市）**：**308 フィーチャ**。

3つの階層は `GID_0 → GID_1 → GID_2` のコードで厳密に階層をなしており、任意の集計やドリルダウンができ、グループ別の色分け、空間結合、地域統計を直接支えます。

## 座標系とフォーマット

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84 経緯度）**。`.prj` ファイルがパッケージに同梱されており、投影の定義は不要です。
- テキストエンコード：`.cpg` で **UTF-8** を指定。属性表は英語で格納されており、QGIS / ArcGIS / Python で文字化けしません。
- ジオメトリタイプ：各階層とも POLYGON（MultiPolygon）。

## 使い方

1. **QGIS / ArcGIS**：解凍後、「ベクタレイヤの追加」で `.shp` をそのまま読み込み、`TYPE_1` で1級の区分を、`TYPE_2` で2級の区分色分けを行います。人口／経済表と `NAME_2` または `ISO_1` でテーブル結合すれば主題図が作れます。
2. **Python 空間解析**：`geopandas.read_file("gadm41_PRT_1.shp")` で読み込み、`geopandas.sjoin` で観測点／グリッドデータを行政区に紐付けたり、`dissolve(by="NAME_1")` で1級へ集約したりできます。
3. **WebGIS**：`ogr2ogr` で GeoJSON / MBTiles に変換したうえで MapLibre / Leaflet に組み込み、クリック可能な行政区画検索を実装できます。

## 使用上の注意

- GADM データは独自のライセンスを採用しています。**学術研究その他の非商業用途では無料**です。商業製品への組み込みや外部への再配布は、GADM 公式サイトのライセンス条項を確認し、ご自身で判断してください。
- 本データは海外プロジェクトが整理したもので、**境界の描き方はいかなる立場も表しません**。中国の領域に関わる正式な作図には、自然資源部標準地図サービスが提供する公式データを使用してください。データには審図号も付されていないため、公開利用の際は『地図管理条例』を守ってください。
- WGS84 と中国の正式な作図で一般的に使われる CGCS2000 にはセンチメートル級の差があります。正式な成果では先に変換して確認することをおすすめします。

## 利用シーン

ポルトガルの地域地理教育、各級行政区画ごとの人口／経済／生態の主題図作成、空間補間と地域統計、リモートセンシング影像の行政区での切り出し、多国間研究での統一的な行政枠組みへの対応付けなど。

## オンラインインタラクティブマップ

本データセットはインタラクティブなオンライン地図としても公開されており、階級色分け、ポイントごとの照会、モバイル閲覧に対応しています：

- [ポルトガル行政区画インタラクティブマップ](/maps/prt-regions)
