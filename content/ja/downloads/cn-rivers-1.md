---
slug: cn-rivers-1
title: 全国一級河川ベクターデータ（1:400万基礎地理データベース SHP、北京1954座標系）
summary: 国家1:400万基礎地理情報データベースに由来する一級河川レイヤー。河川線840本と河川水域ポリゴン544面を収録し、北京1954座標系（Krasovsky 1940楕円体）、Shapefile形式。フィールドには河川名、国家標準コード GBCODE、1:400万フィーチャコードを含みます。全国水系の作図、水文解析、GIS教育に適しています。
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 河川, 水系, SHP, ベクターデータ, 北京1954, 基礎地理データベース, 水文, 一級河川, 地理データ
access: gated
trigger: 一级河流
keywordAliases: 全国河流矢量, 中国一级河流shp, 主要河流数据
code: NSH-SHP-006
download: https://downloads.planetgis.cn/GIS/cn-rivers-1.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_2.jpg
format: SHP（ZIP圧縮パッケージ）
size: 0.76 MB
---

> 本データパックは **国家1:400万基礎地理情報データベース**（全国基礎地理ベクターデータ）から抽出した **一級河川** レイヤーです。座標系は **北京1954（GCS_Beijing_1954、Krasovsky 1940楕円体）** で、Shapefile（.shp）形式にて提供します。合計 **2レイヤー**、約 **1,384のラインポリゴンフィーチャ**。付属の .shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx ファイルが揃っており、QGIS / ArcGIS に直接読み込んで使えます。全国規模の水系作図と水文解析に適しています。

![river_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_1.jpg)

![river_2](https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_2.jpg)



## データ内容

本データパックは **2レイヤー** で構成されます：

- **一級河川（river lines）**：**840** 本の線フィーチャ。フィールドは `FNODE_` / `TNODE_`（始点・終点ノード）、`LPOLY_` / `RPOLY_`（左・右ポリゴン）、`LENGTH`（長さ）、`HYD1_4M_` / `HYD1_4M_ID`（1:400万水文フィーチャコードとID）、`GBCODE`（国家標準フィーチャ分類コード）、`NAME`（河川名）、`LEVEL_RIVE`（河川等級）、`LEVEL_LAKE`（関連湖沼等級）。
- **一級河川_水域（river water polygons）**：**544** 面のポリゴンフィーチャ。フィールドは `AREA`（面積）、`PERIMETER`（周長）、`HYD1_4M_` / `HYD1_4M_ID`、`GBCODE`、`NAME`（名称）、`LEVEL_LAKE`（湖沼等級）、`CODE_LAKE`（湖沼コード）。



## インタラクティブオンライン地図

本データセットは操作可能なオンライン地図にもなっています。階級ごとの色分け、点ごとの検索、モバイルでの閲覧に対応：

- [中国河川水系インタラクティブ地図](/maps/cn-rivers)

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_d.jpg" alt="river_d" style="zoom:50%;" />

## 座標系と形式

レイヤーは **北京1954地理座標系**（GCS_Beijing_1954、Krasovsky 1940楕円体ベース、経緯度）を採用し、`.prj` 投影ファイルがパックに付属します。WGS84 / CGCS2000 のベースマップと重ねる場合は、QGISの「投影変換」または `ogr2ogr` で座標変換できます。各レイヤーは独立したShapefileデータセットで、`.shp / .shx / .dbf / .prj / .cpg` が揃い、空間インデックス `.sbn / .sbx` も付属します。

## 使い方

1. **QGIS / ArcGIS**：直接「ベクターレイヤーを追加」で .shp を選んで読み込み、`NAME` / `LEVEL_RIVE` で河川名と等級をラベル表示し、`GBCODE` で階級別に色分けします。
2. **Python空間解析**：`geopandas.read_file()` で読み込み、河川長の統計、流域バッファ、水系ポリゴンとの重ね合わせ解析を行います。
3. **WebGISベースマップ**：`tippecanoe` で MBTiles に変換した後、MapLibre / Leaflet に読み込んで全国水系概覧のベースマップとして使います。

## 使用上の注意

- 本データは **国家基礎地理情報データベース** の1:400万縮尺成果に由来し、学習・研究・教育用の作図参考に適しています。公開利用は『地図管理条例』および測量成果の機密保持に関する規定を遵守してください。
- 任意の行政境界や国境を **削除・改変・歪曲してはなりません**。正式な地図出版には、自然資源部が審定した標準地図を使用し、審図番号を明記してください。
- データは学習・研究・教育の参考用です。商用利用の場合は主管部門に自ら許諾を申請してください。

## 想定用途

全国水系の主題図、河川等級と名称のラベル表示、水文・水資源分析、GIS・水文学の教育デモ、他の1:400万基礎地理レイヤー（道路、集落など）と重ねた総合ベースマップ作成。
