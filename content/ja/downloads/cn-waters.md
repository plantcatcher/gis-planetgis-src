---

slug: cn-waters
title: 中国水域ベクターデータパック（水域線＋水域ポリゴン SHP、WGS84座標系）
summary: OpenStreetMapの水系データを整理した全国水域ベクターパック。水域線（河川、溝渠、運河など32.5万本）と水域ポリゴン（湖沼、貯水池、ため池、海域など45.7万面）の2レイヤーを含み、WGS84経緯度座標系、Shapefile形式。全国規模の水文解析、水系図作成、GIS教育に適しています。
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 水域, 水系, SHP, ベクターデータ, WGS84, OpenStreetMap, 水文, 湖沼, 河川, 地理データ
access: gated
trigger: 我国水域
keywordAliases: 全国水域矢量包, 中国水域shp数据, 我国水域shapefile
code: NSH-SHP-004
downloadType: baidu
panCode: zfsj
download: https://pan.baidu.com/s/1XID9kn0mMiPplZ94AoENnQ?pwd=zfsj
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 415.11 MB
---

> 本データパックは **OpenStreetMap（OSM）** の公開水系データから抽出・整理したものです。**全国規模**の**水域線**と**水域ポリゴン**の2セットのベクターレイヤーを含み、座標系は **WGS84（GCS_WGS_1984、経緯度）**、Shapefile（.shp）形式で提供します。合計 **2レイヤー**、約 **78.2万フィーチャ**。.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx などの付属ファイルが揃い、QGIS / ArcGIS に直接読み込んで使えます。データには行政境界を含まず、自然・人工の水体のみを表しているため、水文解析、水系主題図、GIS教育のベースデータに適しています。

![water_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_1.jpg)

![water_3](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_3.jpg)

## データ内容

本パックは **2レイヤー**で、いずれも完全なジオメトリと属性テーブルを持ちます。

- **水域線（waterway lines）**：**325,614**本の線フィーチャ。フィールドは `osm_id`（OSMフィーチャID）、`code`（フィーチャコード）、`fclass`（フィーチャ分類、river / stream / canal / ditch など）、`width`（幅）、`name`（名称）。全国の河川、渓流、水路、運河などの線状水体をカバーします。
- **水域ポリゴン（water polygons）**：**456,700**個のポリゴンフィーチャ。フィールドは `osm_id`、`code`、`fclass`、`name`。湖沼、貯水池、ため池、養殖水面、沿岸海域などの面状水体をカバーします。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-2026-09-17-water_d.jpeg" alt="water_d" style="zoom:50%;" />

## 座標系と形式

すべてのレイヤーは **WGS84地理座標系**（GCS_WGS_1984、経緯度、Google / 高徳 / 天地図など主要ベースマップと直接重ねられます）を統一採用しています。`.prj` 投影ファイルがパックに付属し、投影を自分で定義する必要はありません。各レイヤーは独立したShapefileデータセットで、`.shp / .shx / .dbf / .prj / .cpg` が揃い、空間インデックス `.sbn / .sbx` も付属します。テキストエンコーディングは `.cpg` で指定されています（UTF-8）。

![water_2](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_2.jpg)

## 使い方

1. **QGIS / ArcGIS**：「ベクターレイヤーを追加」から .shp を選ぶだけで読み込めます。`fclass` フィールドで階級別に色分けし、河川／湖沼／貯水池などの水体タイプを区別できます。
2. **Python空間解析**：`geopandas.read_file()` で読み込み、`matplotlib` / `keplergl` で作図するか、水系密度、河川網の連結性、湖沼面積の統計を行います。
3. **WebGISベースマップ**：`tippecanoe` で MBTiles / ベクタータイルに変換するか、MapLibre / Leaflet に読み込んで水系ベースマップとして使えます。

## 使用上の注意

- 本データは **OpenStreetMap** コミュニティの協働成果に基づき、ODbLライセンスで共有されています。学習、研究、教育用の作図に適しています。公開利用する場合はOSMの署名と同一条件継承の条項に従ってください。
- データにはいかなる行政境界や国境の描き方も**含みません**。法定の審図番号が必要な正式な地図出版には**使用できません**。国境や海岸線などを表現する場合は、中華人民共和国自然資源部が公表する標準地図に従ってください。
- データは学習・研究・教育の参考用です。商用利用の場合は自らコンプライアンスリスクを評価し、許諾を申請してください。

## 想定用途

全国規模の水文解析、河川網・湖沼の主題図作成、GIS・水文学の教育デモ、WebGISの水系ベースマップ、生態環境や水資源に関する空間研究。

## インタラクティブオンライン地図

本データセットは操作可能なオンライン地図にもなっています。階級ごとの色分け、点ごとの検索、モバイルでの閲覧に対応：

- [中国河川水系インタラクティブ地図](/maps/cn-rivers)
