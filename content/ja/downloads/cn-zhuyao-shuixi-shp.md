---
slug: cn-zhuyao-shuixi-shp
title: 中国1〜5級水系SHPデータ（国家基礎地理情報データベース SHP、WGS84 Albers投影）
summary: 国家基礎地理情報システムデータから抽出した主要水系レイヤーのセット。3級以上の河川（線）、3級以上の湖沼／水体（面）、4級河川（線）、5級河川（線）の4レイヤー、約6,928の線／面フィーチャを収録。WGS_1984_Albers（Albers等積円錐投影、WGS84基準）座標系、Shapefile形式で、フィールドには河川名、国家標準コード GBCODE、河川等級、流域／支流コードを含みます。全国規模の水系製図、水文解析、GIS教育のベースマップに適しています。
date: 2026-09-24
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 主要水系, 水系, 河川, 湖沼, SHP, ベクターデータ, 国家基礎地理情報システム, 水文, WGS84_Albers, 地理データ
access: gated
trigger: 中国主要水系
keywordAliases: 主要水系矢量, 主要河流SHP, 中国水系SHP
code: NSH-SHP-007
download: https://downloads.planetgis.cn/GIS/cn-zhuyao-shuixi-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 7.97 MB
home: true
homeOrder: 1
---

> 本データパックは **国家基礎地理情報システムデータ**（全国基礎地理ベクターデータベース）から抽出した**主要水系**レイヤーのセットで、Shapefile（.shp）形式で提供します。座標系は **WGS_1984_Albers（Albers等積円錐投影、WGS84基準、中央経線 105°E、標準緯線 25°N / 47°N、単位：メートル）**。全 **4レイヤー**、約 **6,928の線／面フィーチャ**を収録し、`.shp / .shx / .dbf / .prj / .sbn / .sbx` の付属ファイルが揃っています（圧縮パッケージにはArcGIS由来の0バイトのロックファイルが1つ含まれますが無視できます）。QGIS / ArcGIS に直接読み込めます。データには行政境界や国境を含まず、自然・人工の水系のみを表現しているため、全国規模の水系製図、水文解析、GIS教育のベースマップに適しています。

![R_1](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_1.jpg)

![R_4](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_4.jpg)

![R_5](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_5.jpg)

## データ内容

データパックは全 **4レイヤー**で、いずれも完全なジオメトリと属性テーブルを持ちます：

- **3級以上の河川（線）R12**：**2,143**本の線フィーチャ。フィールドは `FNODE_` / `TNODE_`（始点・終点ノード）、`LPOLY_` / `RPOLY_`（左右ポリゴン）、`LENGTH`（長さ、メートル）、`HYD2_4M_` / `HYD2_4M_ID`（1:400万水文要素コードとID）、`GBCODE`（国家標準要素分類コード）、`NAME`（河川名）、`LEVEL_RIVE`（河川等級）、`LEVEL_LAKE`（関連湖沼の等級）。
- **3級以上の湖沼／水体（面）R12P**：**826**個の面フィーチャ。フィールドは `AREA`（面積）、`PERIMETER`（周長）、`HYD2_4M_` / `HYD2_4M_ID`、`GBCODE`、`NAME`、`LEVEL_LAKE`（湖沼等級）、`CODE_LAKE`（湖沼コード）。
- **4級河川（線）R4**：**992**本の線フィーチャ。フィールドはR12に `HYDNTG_` / `HYDNTG_ID`、`SHARE`（共有フラグ）、`CLASS`、`R_CODE`（河川コード）、`BASIN1` / `BASIN2`（1級／2級流域コード）、`BRANCH` / `BRANCH2`（1級／2級支流コード）、`LEVEL`（等級）を加えた構成。
- **5級河川（線）R5**：**2,967**本の線フィーチャ。フィールド構成はR4と完全に同じです。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_d.jpg" alt="R_d" style="zoom:50%;" />

## 座標系と形式

すべてのレイヤーは **WGS_1984_Albers 投影座標系**（Albers等積円錐投影、WGS84基準）を統一採用し、`.prj` 投影ファイルが同梱されています。この投影は中国全図の作図でよく使われるもので、面積・距離の計測に大きな歪みはありませんが、座標は経緯度ではなく投影平面座標（メートル）です。WGS84 / CGCS2000 の経緯度ベースマップ（天地図、高徳など）と重ねる場合は、QGISで再投影するか `ogr2ogr` で変換してください。各レイヤーは `.shp / .shx / .dbf / .prj` が揃い、空間インデックス `.sbn / .sbx` も付属します。

## 使い方

1. **QGIS / ArcGIS**：「ベクターレイヤーを追加」から .shp を選んで読み込みます。`NAME` で河川／湖沼名をラベル表示し、`LEVEL_RIVE` / `LEVEL` で等級別に色分けして河川等級を区別するか、`GBCODE` で特定タイプの水系を抽出できます。
2. **Python空間解析**：`geopandas.read_file()` で読み込み、`matplotlib` / `cartopy` で作図し、河川延長の統計、河川網密度、湖沼面積の集計、`BASIN1` / `BASIN2` ごとの流域集約を行います。
3. **WebGISベースマップ**：`tippecanoe` で MBTiles / Vector PG に変換するか、MapLibre / Leaflet に読み込んで全国水系概覧のベースマップにします（先に Webメルカトル EPSG:3857 へ再投影してください）。

## 使用上の注意

- 本データは **国家基礎地理情報システムデータ**（全国基礎地理ベクターデータベース）に由来し、学習・研究・教育用の作図参考に適しています。公開利用する際は『地図管理条例』および測量成果の機密保持に関する規定を遵守してください。
- データは自然・人工の水系要素のみを含み、いかなる行政境界や国境の描き方も**含みません**。作図で行政境界、海岸線、南海十段線を表現する必要がある場合は、自然資源部が公表する標準地図に従い、独自に追加・削除・移動・歪曲しては**なりません**。
- データは学習・研究・教育の参考用です。商用利用は主管部門またはデータ提供者に利用許諾を申請してください。

## 想定用途

全国／流域規模の水系主題図、河川等級と名称のラベル表示、河川網密度と湖沼面積の統計、水文・水資源解析、GIS・水文学の教育デモ、1:400万基礎地理の他のレイヤー（行政区、道路、集落など）との重ね合わせによる総合ベースマップ。

## インタラクティブオンライン地図

本データセットは操作可能なオンライン地図にもなっており、等級別の色分け、点ごとの検索、モバイルでの閲覧に対応しています。

- [中国河川水系インタラクティブ地図](/maps/cn-rivers)

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_cover.jpg" alt="R_cover" style="zoom: 33%;" />
