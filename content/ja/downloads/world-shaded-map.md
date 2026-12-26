---
slug: world-shaded-map
title: 世界陰影起伏図43K（Shaded Relief・43200×21600・JPG）
summary: 全球をカバーする超高精細（43200×21600）の世界陰影起伏図（Shaded Relief）。光と影の陰影で地表の起伏と山脈の走向を表現し、純粋な地形レンダリングで通常は政治境界線を含みません。JPG形式、ZIP圧縮パッケージは約43.8 MB。地球のベースマップ、PPTの科学普及用挿絵、WebGIS／3D地球のテクスチャ、地理教育素材に適しています。
date: 2026-09-24
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: Raster imagery
tags: 世界地図, 陰影起伏図, 地形図, shaded relief, 世界地形, 地球ベースマップ, ラスター地図, 地理データ
access: gated
trigger: 世界卫星图
keywordAliases: 43K地图
code: NSH-DT-002
download: https://downloads.planetgis.cn/GIS/world-shaded-map.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-24-yazhou.jpg
format: JPG 画像（ZIP圧縮パッケージ）
size: 43.8 MB
home: true
homeOrder: 6
---

> 本資料は**世界陰影起伏図（World Shaded Relief）**で、コンピュータのヒルシェード（hillshade）アルゴリズムで光の当たり方を模擬し、全球の地表起伏、山脈の走向、高原・盆地の形態を表現しています。画像は**純粋な地形レンダリングであり、通常は政治境界線や国境を含みません**。ファイル名 `world_shaded_43k` の「43k」は横方向 43200 ピクセルの超大判サイズに対応します。ZIP 圧縮パッケージは約 **43.8 MB**、解凍すると1枚の JPG 画像（約 52.8 MB）になります。**公式の審図番号は付いていません**。公開された地形画像の参考資料として使用してください。

![worldmap_1](https://blogphoto.planetgis.cn/PicGo/2026-09-24-worldmap_1.jpg)

## データ内容

圧縮パッケージ内は**1ファイルのみ**です：

- **world_shaded_43k.jpg**：全球の陰影起伏正射画像。サイズは **43200 × 21600 ピクセル**（縦横比 2:1）で、正距円筒図法（Plate Carrée / Equirectangular）で配置され、横方向は経度 −180°〜180°、縦方向は緯度 −90°〜90°に対応します。地形の明暗は模擬した太陽高度角から生成され、山体の立体感が強く、海洋は均一な暗色で表現されています。画像全体が七大陸と四大洋の地表起伏をカバーします。

![beimei](https://blogphoto.planetgis.cn/PicGo/2026-09-24-beimei.jpg)

![nanmei](https://blogphoto.planetgis.cn/PicGo/2026-09-24-nanmei.jpg)

![ouzhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-ouzhou.jpg)

![yazhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-yazhou.jpg)

![zhouya](https://blogphoto.planetgis.cn/PicGo/2026-09-24-zhouya.jpg)

![aozhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-aozhou.jpg)



## 座標系と形式

本図は **JPG ラスター画像**で、ジオリファレンスファイル（.tfw / .jgw など）を備えていません。正距円筒図法の約束に従うと、画素と経緯度の対応関係は、横方向 1 画素 = 360° / 43200 ≈ 0.00833°、縦方向 1 画素 = 180° / 21600 ≈ 0.00833°、つまり約 **1 画素 ≈ 1 キロメートル**（赤道付近）です。GIS でベクターデータを正確に重ねる場合は、QGIS の「ラスターのジオリファレンス（Georeferencer）」で経緯度のコントロールポイントから WGS84 座標を付与するか、EPSG:4326 の正距円筒範囲（−180, −90, 180, 90）でその変換を直接定義できます。

## 使い方

1. **PPT / 普及用の挿絵**：スライドや記事に直接挿入し、世界地形の背景やプレートテクトニクス、気候帯の説明のベースマップとして使えます。光と影の立体感があり、視覚的なインパクトが強いです。
2. **QGIS / ArcGIS のベースマップ**：ラスターレイヤーとして読み込み、上記の範囲で WGS84 にジオリファレンスした後、国境、河川、都市などのベクターを重ねて主題図を作成します。
3. **WebGIS / 3D地球のテクスチャ**：切り抜いて MapLibre / Cesium / Three.js の地球球面の地表テクスチャ（texture）に使うか、WebP / タイルに変換して読み込み性能を高めます。
4. **教育とポスター**：大判の世界地形掛図として印刷したり、展示場や科学普及のロング画像における世界地貌セクションの表示に使えます。

## 使用上の注意

- 本図は**地形陰影画像であり、国境や行政境界を描いていません**。中国およびその周辺地域を含む正式な作図に使う場合、領土と主権に関する表現は自然資源部が公表する最新の標準地図と南海十段線に従う必要があり、誤りや欠落があってはなりません。
- 画像には公式の審図番号が付いていません。公開または商業利用の際はコンプライアンス上のリスクを評価し、必要に応じて主管部門に確認してください。本資料は学習・科学研究・教育・科学普及の創作の参考にのみ供されます。
- 超高解像度の大画像は読み込み時のメモリ消費が大きいため、Web で使う前には必要に応じて切り抜き、分割、圧縮を行ってください。

## 適した用途

世界地形／プレートテクトニクスの普及用挿絵、地球科学・地理教育のベースマップ、WebGIS と3D地球可視化のテクスチャ、PPT や科学普及ロング画像の背景、展示場の大判地形掛図、地形起伏と山脈走向の直感的なデモンストレーションなど。
