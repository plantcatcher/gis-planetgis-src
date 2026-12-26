---
slug: cn-highways
title: 全国主要道路ベクターデータ（1:400万基礎地理データベース SHP、北京1954座標系）
summary: 国家1:400万基礎地理情報データベースに由来する主要道路レイヤー。151本の主要道路線フィーチャを収録し、北京1954座標系（Krasovsky 1940 楕円体）、Shapefile形式。フィールドには道路名の国家標準コード GBCODE と1:400万フィーチャコードを含み、全国道路網の概観、交通主題図の作成、GIS教育に適しています。
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 道路, 交通, SHP, ベクターデータ, 北京1954, 基礎地理データベース, 国道, 道路網, 地理データ
access: gated
trigger: 主要公路
keywordAliases: 全国公路矢量, 中国主要公路shp, 国家公路数据
code: NSH-SHP-005
download: https://downloads.planetgis.cn/GIS/cn-highways.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 0.23 MB
---

> 本データパックは**国家1:400万基礎地理情報データベース**（全国基礎地理ベクターデータ）から抽出した**主要道路**レイヤーで、座標系は **北京1954（GCS_Beijing_1954、Krasovsky 1940 楕円体）**、Shapefile（.shp）形式で提供されます。**1レイヤー、151本の線フィーチャ**を収録し、.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx の付属ファイルが揃っています。QGIS / ArcGIS に直接読み込んで使え、全国規模の道路網概観や交通主題図の作成に適しています。

![road_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-road_1.jpg)

## データ内容

データには**1レイヤー**が含まれます：

- **主要道路（major roads）**：**151** 本の線フィーチャ。属性テーブルのフィールドには `FNODE_` / `TNODE_`（始点・終点ノード番号）、`LPOLY_` / `RPOLY_`（左右ポリゴン）、`LENGTH`（長さ）、`ROA_4M_` / `ROA_4M_ID`（1:400万道路フィーチャコードとID）、`GBCODE`（国家標準フィーチャ分類コード）があります。`GBCODE` は国道／省道などの等級別の色分けや抽出に使えます。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-road_d.jpg" alt="road_d" style="zoom:50%;" />



## 座標系と形式

レイヤーは**北京1954地理座標系**（GCS_Beijing_1954、Krasovsky 1940 楕円体に基づく経緯度）を採用し、`.prj` 投影ファイルがパッケージに含まれています。WGS84 / CGCS2000 のベースマップに重ねる場合は、QGIS の「レイヤーの再投影」または `ogr2ogr` で座標変換できます。各レイヤーは独立した Shapefile データセットで、`.shp / .shx / .dbf / .prj / .cpg` が揃い、空間インデックス `.sbn / .sbx` も付属します。

## 使い方

1. **QGIS / ArcGIS**：「ベクターレイヤーを追加」で .shp を選んで読み込み、`GBCODE` または `ROA_4M_` フィールドで国道／省道を等級別に色分けします。
2. **Python 空間解析**：`geopandas.read_file()` で読み込み、道路網の連結性、アクセシビリティ（Accessibility）、バッファ解析を行います。
3. **WebGIS ベースマップ**：`tippecanoe` で MBTiles に変換して MapLibre / Leaflet に読み込み、全国道路網の概観ベースマップとして使います。

## 使用上の注意

- 本データは**国家基礎地理情報データベース**の1:400万縮尺成果に由来し、学習・科学研究・教育用の作図参考に適用されます。公開利用は『地図管理条例』および測量成果の機密保持に関する規定に従わなければなりません。
- 任意の行政境界や国境を削除・改変・歪曲しては**なりません**。正式な地図出版には自然資源部が審定した標準地図を使用し、審図番号を表示する必要があります。
- データは学習・科学研究・教育の参考のみです。商業利用は主管部門へ利用許諾を申請してください。

## 適した用途

全国道路網の概観図、交通アクセシビリティ解析、地域交通の主題図作成、GIS と交通地理の教育デモ、他の1:400万基礎地理レイヤー（河川、居住地など）と重ねて総合ベースマップを作成する用途。
