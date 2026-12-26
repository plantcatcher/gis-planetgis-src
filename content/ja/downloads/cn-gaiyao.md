---
slug: cn-gaiyao
title: 全国1:400万基礎地理概要データ SHP（省級行政区／国境／河川／道路／鉄道／湖沼・北京54 Lambert投影）
summary: 古典的な全国1:400万基礎地理概要データセット。Shapefile形式で、省級行政区、省都、国境線、主要河川、主要道路、主要鉄道、中国の湖沼の計7レイヤーを含みます。北京1954基準の Lambert 2標準緯線等角円錐投影（メートル単位）で、全国規模の地理教育、省の特色の可視化、GIS課程の実験に適しています。
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: shp
tags: 全国概要データ, 基礎地理データ, 1:400万, Shapefile, 北京54, Lambert投影, 省級行政区, 国境線, 主要河川, 主要道路, 主要鉄道, 中国湖沼, QGIS, 地理データ
access: gated
trigger: 全国概要数据
keywordAliases: 全国概要shp, 全国基础地理
code: NSH-GIS-013
download: https://downloads.planetgis.cn/GIS/cn-gaiyao.rar
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: RAR
size: 3.40 MB
---

> 本データセットは古典的な**全国1:400万基礎地理概要データ**（国家1:400万基礎地理底図のデジタル化成果に由来）で、Shapefile 形式の **7レイヤー**を提供します：省級行政区、省都、国境線、主要河川、主要道路、主要鉄道、中国の湖沼。座標系は **GCS_Beijing_1954（北京1954基準）における Lambert 2標準緯線等角円錐投影（China_Lambert_Conformal_Conic、単位：メートル）** で、**公式の審図番号は付いていません**。学習・科学研究・教育の参考のみに供されます。



<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_2.jpg" alt="china_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_3.jpg" alt="china_3" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_4.jpg" alt="china_4" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_5.jpg" alt="china_5" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_6.jpg" alt="china_6" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_7.jpg" alt="china_7" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_8.jpg" alt="china_8" style="zoom:50%;" />

## データ内容

データパックには計 **7レイヤー**があり、全国規模の基礎地理要素をカバーしています：

- **省級行政区（Polygon、34個）**：属性テーブルが最も豊富で、NAME、PINYIN_NAM、AREA、PERIMETER、PROVINCE_/PROVINCE_I のほか、1990年代の人口（Pop_1990、都市・農村人口、民族構成、非識字率）、GDP（1994/1997/1998/1999/2000）と社会経済指標など100以上のフィールドを含みます。省級統計の作図と空間解析でよく使われるベーステーブルです。
- **省都（Point、34個）**：フィールドは name、id で、34の省級行政中心に対応します。
- **国境線（PolyLine、1382本）**：フィールドに GBCODE（国境コード）、LENGTH、BOU1_4M_ID などがあり、1:400万縮尺の国境表現です。
- **主要河川（PolyLine、3040本）**：フィールド JB。全国の主要な河川網の骨格です。
- **主要道路（PolyLine、1742本）**：フィールド Id。全国の道路幹線です。
- **主要鉄道（PolyLine、504本）**：フィールド Id。全国の鉄道幹線です。
- **中国の湖沼（Polygon、263個）**：フィールド CODE。全国主要湖沼の面的分布です。

各レイヤーは .shp / .shx / .dbf / .prj / .sbn / .sbx / .shp.xml を備え、主要な GIS ソフトに直接読み込めます。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_1.jpg" alt="china_1" style="zoom:50%;" />



## 座標系と形式

全レイヤーは統一して**北京1954（GCS_Beijing_1954）基準＋Lambert 2標準緯線等角円錐投影**（中央経線 105°E、標準緯線 30°N と 62°N、単位はメートル）を採用します。この投影は**投影平面座標系（メートル）であり経緯度ではありません**。WGS84 / CGCS2000 の経緯度ベースマップに重ねるには、まず**投影変換／再投影**（例：QGIS の「レイヤーの再投影」で EPSG:4326 または EPSG:4490 へ）を行ってから整列します。

## 使い方

1. **QGIS / ArcGIS**：「ベクターレイヤーを追加」で .shp を選べば読み込めます。座標系をまたいで重ねる場合は「レイヤーの再投影／Project」で WGS84 または CGCS2000 に変換します。
2. **Python 空間解析**：`geopandas.read_file()` で読み込み、`.to_crs()` で再投影した後、matplotlib / keplergl で作図するか、統計表と NAME / GBCODE で結合します。
3. **WebGIS ベースマップ**：`ogr2ogr` で GeoJSON に変換し、`tippecanoe` でベクタータイルを生成して MapLibre / Leaflet に読み込みます。

## 使用上の注意

- 本データセットは**初期の1:400万縮尺基礎地理成果であり、公式の審図番号は付いていません**。国境や省境の描き方は元のデジタル化由来に従うもので、権威ある境界の根拠として扱っては**なりません**。公開または正式な用途では、自然資源部の最新標準地図（審図番号を含む）と南海十段線の表現を確認してください。
- **厳禁**：任意の行政境界、国境、南海十段線を削除・改変・移動・歪曲してはなりません。データは学習・科学研究・教育用の作図参考のみに供され、商業利用は主管部門へ利用許諾を申請してください。
- 属性テーブルの人口、GDP などの統計は1990年代の歴史データで、時間断面の参考にすぎず、現状を直接反映するものではありません。

## 適した用途

全国規模の地理教育ベースマップ、省の特色／地域比較の可視化、1990年代の社会経済空間解析、地図作図の練習、GIS 課程の実験データ、WebGIS の行政区／交通／水系ベースマップ。

## ベクターデータをさらに入手する

より新しいデータ、審図番号付き、あるいは WGS84 / CGCS2000 座標系の行政境界と標準地図が必要な場合は、アリババクラウド DataV.GeoAtlas のオンラインツールをおすすめします：

[アリババクラウド DataV.GeoAtlas オンラインツール](https://datav.aliyun.com/portal/school/atlas/area_selector)

このプラットフォームは全国の省／市／県の3級行政境界を無料でダウンロードでき、GeoJSON、SVG などの形式に対応します。公開利用は『地図管理条例』と審図番号に関する要求に従う必要があります。
