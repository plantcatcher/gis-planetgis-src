---
slug: cn-gongye-yongdi-2024
title: 2024年全国工業用地ベクターデータ SHP（WGS84、Polygon、13.4万筆）
summary: OpenStreetMap（OSM）の土地利用データから抽出した2024年全国工業用地ベクターデータセット。Shapefile形式で、134,589個の工業用地ポリゴンフィーチャを含み、WGS84座標系、属性に用地タイプと名称を持ちます。工業用地の分布、産業集積、国土空間計画の分析に適しています。
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 工業用地, 全国工業用地, 土地利用, OSM, Shapefile, WGS84, ベクターデータ, 産業用地, 国土空間, 地理データ
access: gated
trigger: 全国工业用地矢量数据
keywordAliases: 工业用地矢量, 工业用地数据, 工业用地shp
code: NSH-GIS-014
download: https://downloads.planetgis.cn/GIS/cn-gongye-yongdi-2024.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP（ZIPアーカイブ）
size: 17.95 MB
---

> 本データセットは **2024年全国工業用地ベクターデータ**で、OpenStreetMap（OSM）の土地利用データから抽出し、Shapefile形式で提供しています。合計 **134,589個** の工業用地ポリゴンフィーチャ（Polygon）を含みます。座標系は **GCS_WGS_1984（WGS84、EPSG:4326 経緯度）**、属性には osm_id、code、fclass（用地タイプ）、name（名称）があり、QGIS / ArcGIS / Python で工業用地の分布把握と作図にそのまま使えます。**公式の審図番号は未表記**です。

ブラウザで分布を直接確認： [中国工業用地分布インタラクティブマップ](/maps/cn-gongye-yongdi-2024) を開くと、省／都市で絞り込み、クリックで名称と面積を確認し、完全なデータをワンクリックでダウンロードできます。



![gy_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_1.jpg)

![gy_5](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_5.jpg)

![gy_2](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_2.jpg)

![gy_3](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_3.jpg)

![gy_4](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_4.jpg)



## データ内容

- **全国工業用地（Polygon、134,589個）**：1筆ごとの工業用地の面境界。属性テーブルのフィールドは：
  - `osm_id`：OSMフィーチャID；
  - `code`：用地タイプコード；
  - `fclass`：用地タイプ（industrial およびその細分タイプなど）；
  - `name`：用地名称（一部のフィーチャは空）。
- データは全国をカバーし、工業用地の総量、空間集積、都市の産業用地構造の分析に適しています。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_list.jpg" alt="gy_list" style="zoom:67%;" />

## 座標系と形式

座標系は **WGS84地理座標系（EPSG:4326、経緯度）** で、`.prj` はアーカイブに同梱済み。主要なGISソフトウェアがそのまま認識でき、投影を自分で定義する必要はありません。天地図、OSM、Googleなどのベースマップと自然に位置が一致します。

## 使い方

1. **QGIS / ArcGIS**：直接「ベクターレイヤーを追加」から .shp を選択して読み込み、fclass 別に段階的な色分けを行えば工業用地の分布を直感的に表現できます。
2. **Python空間分析**：`geopandas.read_file()` で読み取り、`matplotlib` / `keplergl` と組み合わせて作図。または行政区画ポリゴンと空間結合（Spatial Join）して各省・市の工業用地面積を集計できます。
3. **WebGISベースマップ**：`ogr2geojson` で GeoJSON に変換した後、`tippecanoe` でベクトルタイルを生成し、MapLibre / Leaflet に読み込みます。

## 使用上の注意

- 本データはOpenStreetMapのクラウドソーシングデータに由来し、**公式の審図番号は未表記**です。行政界と国境の描き方はOSMに従います。公開・正式用途では、自然資源部の最新の標準地図と南シナ海十段線の表現を確認してください。
- 任意の行政界、国境、南シナ海十段線を削除・改変・移動・歪曲することは**厳に禁止**します。データは学習・研究・教育用の作図参考に限ります。商用利用は主管部門に自ら許可を申請してください。
- OSMデータには局所的な欠落や誤差があるため、分析の結論は公式統計を基準にしてください。

## 想定用途

工業用地の分布と集積分析、都市の産業用地構造研究、開発区・産業団地の立地参考、国土空間計画の教育、WebGISの工業用地テーマベースマップ。
