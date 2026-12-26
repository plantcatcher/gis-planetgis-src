---
slug: cn-rail-2024-shp
title: 2024年全国鉄道（在来線／高速鉄道／地下鉄）ベクターデータセット SHP（WGS84、8分類）
summary: 2024年の全国鉄道ネットワークベクターデータセット。在来線、高速鉄道、地下鉄および都市鉄道などを含み、8分類のサブレイヤーに分かれています。GCS_WGS_1984（EPSG:4326）地理座標系、Shapefile形式で、QGIS / ArcGIS / Python の空間解析や交通地理の作図にそのまま使えます。
date: 2026-09-19
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 鉄道, 高速鉄道, 地下鉄, SHP, ベクターデータ, WGS84, OpenStreetMap, QGIS, 交通地理, 地理データ
access: gated
trigger: 全国铁路2024
keywordAliases: 全国铁路矢量, 高铁矢量数据, 地铁矢量数据
code: NSH-TL-001
download: https://pan.baidu.com/s/1Tgl2V9W3TMeS1E9CkYKx3g?pwd=9i7k 
downloadType: baidu
panCode: 9i7k
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 83.5 MB
---

> 本データセットは2024年に集約した**全国鉄道ネットワークベクターデータ**で、在来線、高速鉄道、地下鉄および各種都市鉄道をカバーしています。座標系は **GCS_WGS_1984（EPSG:4326、WGS84地理座標、経緯度）**、Shapefile（.shp）形式で、圧縮パッケージは約 **83.5 MB**。データはオープンソース地図（OpenStreetMap系ベースマップ）から整理したもので、属性フィールドは `GM_LAYER`（レイヤー分類）と `GM_TYPE`（フィーチャ種別）。**公式の審図番号は付いておらず**、第三者による整理成果です。使用時はコンプライアンスと座標の差異に注意してください（詳細は使用上の注意を参照）。

![road_all](https://blogphoto.planetgis.cn/PicGo/2026-09-19-road_all.jpg)

## データ内容

データセットは **1つの統合メインレイヤー＋8つの分類サブレイヤー**で構成され、統合メインレイヤーには **369,597** 件の鉄道／軌道フィーチャがあります。

- **`rail_铁路`（在来線）**：338,808件。全国の在来線幹線と支線。
- **`subway_地铁交通`（地下鉄／都市軌道）**：24,910件。各都市の軌道交通路線。
- **`tram_有轨电车`（路面電車）**：都市の路面電車網。
- **`light_rai_轻轨`（軽量軌道）**：軽軌路線。
- **`monorail_单轨铁路`（モノレール）**：モノレール（重慶など）路線。
- **`narrow_gauge_窄轨铁路`（狭軌鉄道）**：狭軌鉄道（メーターゲージなど）。
- **`funicular_缆索铁道`（ケーブル鉄道）**：ケーブル／登山鉄道。
- **`miniature_railway_微型火车网络`（ミニ列車ネットワーク）**：ミニ／観光列車ネットワーク。

各分類レイヤーは完全なジオメトリと属性テーブルを持ち、フィールドは `GM_LAYER`、`GM_TYPE`。QGISの属性テーブルやPythonで種別ごとに絞り込み・集計できます。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-list_0.jpg" alt="list_0" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-list.jpg" alt="list" style="zoom:50%;" />

## 座標系と形式

すべてのレイヤーは **GCS_WGS_1984 / EPSG:4326** 地理座標系（経緯度）を統一採用し、`.prj` 投影ファイルが同梱されています。各レイヤーは独立したShapefileデータセットで、`.shp / .shx / .dbf / .prj / .cpg` が揃い、メインレイヤーには `.sbn / .sbx` 空間インデックスも含まれます。テキストエンコーディングは `.cpg` で指定されています（UTF-8）。

## 使い方

1. **QGIS / ArcGIS**：「ベクターレイヤーを追加」から .shp を選ぶだけで読み込めます。`GM_TYPE` で段階的に色分けして在来線／高速鉄道／地下鉄を区別できます。
2. **Python空間解析**：`geopandas.read_file()` で読み込み、`matplotlib` / `keplergl` で作図するか、路線密度、連結性、バッファ解析を行います。
3. **WebGISベースマップ**：`tippecanoe` で MBTiles / Vector PG に変換するか、MapLibre / Leaflet に鉄道網ベースマップとして読み込みます。

## 使用上の注意

- 本データはオープンソース地図から整理したもので、**公式の審図番号はありません**。公開利用する際は『地図管理条例』および測量成果の機密保持に関する規定を遵守し、いかなる行政境界、国境、南海十段線も**削除・改変・移動・歪曲してはなりません**。
- 座標系は **WGS84** で、国内の正式な作図でよく使われる **CGCS2000** とはセンチメートル級の差があります。正式な出版や測量成果に使う前に、座標変換を行い最新の公式データと照合することをおすすめします。
- データは学習・研究・教育用の作図参考のみです。商用利用は主管部門またはデータ提供者に利用許諾を申請してください。

## 想定用途

交通地理の教育、鉄道網密度とアクセシビリティ解析、都市群の軌道連結性研究、WebGISの鉄道ベースマップ、リモートセンシング画像への鉄路線の重ね合わせ、都市・農村計画と拠点立地など。
