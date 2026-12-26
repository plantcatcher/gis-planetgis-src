---
slug: cn-coastline-shp
title: 中国海岸線ベクターデータ SHP（WGS84、単一レイヤー）
summary: 中国海岸線のベクターデータセット。Shapefile形式、GCS_WGS_1984（EPSG:4326）地理座標系。単一レイヤー「中国海岸線」に2フィーチャを収録し、.shp/.shx/.dbf/.prj/.sbn/.sbx が揃っています。QGIS / ArcGIS / Python の海岸帯解析や海面上昇シミュレーションのベースマップにそのまま使えます。
date: 2026-09-19
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 海岸線, 中国海岸線, SHP, ベクターデータ, WGS84, QGIS, 海岸帯, 地理データ
access: gated
trigger: 中国海岸线
keywordAliases: 海岸线矢量, 中国海岸线shp, 海岸线数据
code: NSH-CL-001
download: https://downloads.planetgis.cn/GIS/cn-coastline-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_2.jpg
format: SHP（ZIP圧縮パッケージ）
size: 0.22 MB
home: true
homeOrder: 5
---

> 本データセットは**中国海岸線ベクターデータ**で、Shapefile（.shp）形式、圧縮パッケージは約 **0.22 MB**。座標系は **GCS_WGS_1984（EPSG:4326、WGS84地理座標、経緯度）** で、2026-01-19 に DefineProjection により投影を明示的に定義しました。**単一レイヤー「中国海岸線」**に **2本**の海岸線フィーチャを収録し、属性テーブルは `OBJECTID` フィールドのみ。**公式の審図番号は付いていません**。使用時はコンプライアンス要件に注意してください（詳細は使用上の注意を参照）。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_1.jpg" alt="sealine_1" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_2.jpg" alt="sealine_2" style="zoom:50%;" />

## データ内容

データセットは **1レイヤー**で、構造はごくシンプルです：

- **中国海岸線**：2フィーチャで、中国大陸の海岸線と島嶼の海岸線（または区間ごとに分割された2区間）をカバーします。ジオメトリは完全で、そのまま読み込めます。
- 属性フィールドは `OBJECTID`（フィーチャ連番）のみで、追加の分類／名称フィールドはありません。ベースマップの線または面として重ね合わせ解析に参加でき、属性テーブルに依存せず使用できます。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_list.jpg" alt="s_list" style="zoom:50%;" />

## 座標系と形式

レイヤーは **GCS_WGS_1984 / EPSG:4326** 地理座標系（経緯度）を採用し、`.prj` 投影ファイルが同梱されています。`.shp / .shx / .dbf / .prj / .sbn / .sbx` および `.shp.xml` メタデータが揃っています（独立した `.cpg` はなく、中国語のレイヤー名は既定でUTF-8として読み込みます）。

## 使い方

1. **QGIS / ArcGIS**：「ベクターレイヤーを追加」から .shp を選ぶだけで読み込めます。線に沿ってバッファを作成し、海岸線の長さを計測するか、行政区ベースマップと重ね合わせます。
2. **Python空間解析**：`geopandas.read_file()` で読み込み、`matplotlib` / `cartopy` で作図するか、DEMや海面ラスターとオーバーレイでクリップします。
3. **WebGISベースマップ**：`tippecanoe` で MBTiles / Vector PG に変換するか、MapLibre / Leaflet に海岸線ベースマップとして読み込みます。

## 使用上の注意

- 本データには**公式の審図番号がなく**、整理成果です。公開利用する際は『地図管理条例』および測量成果の機密保持に関する規定を遵守してください。海岸線は南海諸島などの敏感な区域に関わるため、いかなる国境、行政境界、南海十段線、島礁も**削除・改変・移動・歪曲してはなりません**。
- 座標系は **WGS84** で、国内の正式な作図でよく使われる **CGCS2000** とはセンチメートル級の差があります。正式な出版や測量成果に使う前に、座標変換を行い最新の公式データと照合することをおすすめします。
- データは学習・研究・教育用の作図参考のみです。商用利用は主管部門またはデータ提供者に利用許諾を申請してください。

## 想定用途

海岸帯と海面上昇シミュレーションのベースマップ、臨海都市の空間解析、海洋／海岸の主題図作成、海岸線長の計測、WebGISの海岸線ベースマップ、リモートセンシング画像への海岸線の重ね合わせなど。

<div class="shot-grid">
<img alt="内ページ 1" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_1.jpg" />
<img alt="内ページ 2" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_2.jpg" />
<img alt="内ページ 3" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_3.jpg" />
<img alt="内ページ 4" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_4.jpg" />
<img alt="内ページ 5" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_5.jpg" />

</div>
