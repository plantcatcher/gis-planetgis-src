---
slug: cn-land-dem
title: 中国陸域DEMデジタル標高モデル（DEM）地形データ
summary: 中国の陸域をカバーするデジタル標高モデル（DEM）ラスターのデータセット。規則的なグリッドで画素ごとに地面の標高を記録し、地形解析、流域抽出、3D地形可視化、傾斜・斜面方位の計算などのGIS・リモートセンシング用途に適しています。百度網盤で共有、公式アカウントをフォローして抽出コードを取得します。
date: 2026-09-15
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: GeoTIFF
tags: DEM, デジタル標高モデル, 地形データ, 標高ラスター, 中国陸域, GIS, 地形解析, リモートセンシング
access: gated
downloadType: baidu
trigger: 中国陆地DEM
keywordAliases: 中国DEM地形, 陆地DEM高程
code: NSH-DEM-002
download: https://pan.baidu.com/s/15RwTIO8_HeToI5FudLj23w?pwd=r79b
panCode: r79b
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: ラスターDEM（ZIP圧縮パッケージ）
size: 85.75 MB
home: true
homeOrder: 3
---

> **データ概要**：中国陸域のデジタル標高モデル（DEM, Digital Elevation Model）ラスターデータセット。座標系 **WGS84（EPSG:4326、経緯度）**、形式 **GeoTIFF（.tif、ZIP圧縮パッケージ）**、単一ファイルサイズ約 **85.75 MB**。本データは標高ラスターであり、行政区画地図ではないため審図番号には関係しません。公開利用の際は元データの著作権に従ってください。

## データ内容

- **カバー範囲**：中国陸域の主要範囲。規則的な経緯度矩形グリッドで画素ごとに地表面の標高（単位：メートル）を記録し、全国の「西高東低、三段の階段」という地形の起伏を直感的に示します。
- **データ形式**：規則グリッドのラスター（Raster）。各画素が1つの標高値に対応する純粋な数値ラスターで、属性テーブルはありません。
- **代表的なパラメータ**（パッケージ内の実際のファイルを優先）：空間解像度**90m**；座標系 **WGS84地理座標系**；形式は主に **GeoTIFF（.tif）**、併せて `.tfw` ワールドファイルと `.prj` 投影ファイルを同梱。
- **ファイル一覧**：パッケージ内は標高ラスターのメインファイルと付属のジオメトリ／投影情報で、解凍してすぐ使え、追加のジオリファレンスは不要です。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_5.jpg" alt="dem_5" style="zoom:50%;" />

## 座標系と形式

データは統一して **WGS84地理座標系**（EPSG:4326）を採用し、Google Earth、OpenStreetMap、ほとんどのオンラインベースマップと自然に整合するため、重ね合わせや位置合わせが容易です。ラスター形式は **GeoTIFF** で地理参照を内蔵し、QGIS / ArcGIS の「ラスターレイヤーを追加」で自動的に位置合わせされ、投影を手動定義する必要はありません。パッケージに `.asc` テキストラスターが含まれる場合は、テキストエディタでヘッダー（ncols / nrows / xllcorner / cellsize など）を直接確認できます。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_3.jpg" alt="dem_3" style="zoom: 50%;" />



## 使い方

1. **QGIS / ArcGIS**：「レイヤー → ラスターレイヤーを追加」から `.tif` を選んで読み込みます。「傾斜／斜面方位」「窪地埋め」「水文解析」などのツールで地形プロダクトを派生させられます。
2. **Python空間解析**：`rasterio` や `xarray` で配列として読み込み、`numpy` / `matplotlib` で作図するか、`richdem` で地形指数を計算します。
3. **3D可視化**：Blender（BlenderGIS含む）、Cesium / Mapbox / Three.js に読み込み、標高を変位として3D地形を生成します。または `gdal2tiles` でタイル化し、WebGISの地形ベースマップとして公開します。
4. **水文・地形分析**：DEMから流域、河川網、尾根線を抽出し、傾斜長・傾斜度（LS因子）を計算して土壌侵食評価に使います。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_1.jpg" alt="dem_1" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_2.jpg" alt="dem_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_4.jpg" alt="dem_4" style="zoom:50%;" />



## 使用上の注意

- 本データは**標高ラスター**であり行政区分地図ではなく、**審図番号には関係しません**。公開利用の際は元データの著作権および『測量成果管理条例』の関連要件に従ってください。
- データには行政境界、国境、南海十段線の要素を**含みません**。その上に行政区画の境界や国境の描き方を勝手に追加・変更しては**いけません**。境界を重ねて作図する必要がある場合は、当サイトの GS(2024)0650 標準地図ベクターパックを使い、審図番号を保持してください。
- データは学習・研究・教育のみに使用できます。商用利用は元の提供者に許諾を申請してください。

## 想定用途

地形の3D可視化、傾斜・斜面方位・地形分類の作図、流域・水文解析、土壌侵食・地質災害評価、都市・農村計画の用地適性評価、リモートセンシング画像の地形補正、小中高・大学の地理教育など。
