---
slug: gadm41-nzl-shp
title: GADM 4.1 ニュージーランド行政区画ベクターデータ SHP（国境 / 19地域評議会 / 75地方自治体、WGS84）
summary: ニュージーランドの GADM 4.1 行政区画データセット。国境、19の第1級単元（16地域＋2島嶼群＋1領域）、75の第2級区画という3レベルのShapefileを収録し、チャタム諸島などの離島も含みます。WGS84座標系で空間解析に利用できます。
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, ニュージーランド, 行政区画, ベクターデータ, SHP, WGS84, QGIS, 地理データ
access: gated
trigger: GADM新西兰
keywordAliases: 新西兰行政区划, 新西兰SHP, 新西兰shp
code: NSH-GIS-032
download: https://pan.baidu.com/s/1j-CHL6HKS29zGZ9_VF6gzw?pwd=fqfy
downloadType: baidu
panCode: fqfy
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-nzl-shp-cover.jpg
format: SHP (ZIP archive)
size: 43.0 MB
---

> このデータセットは GADM 4.1 の**ニュージーランド**部分で、3レベル・15ファイル、圧縮サイズは約 **43.0 MB（43,034,797バイト）**です。パッケージ全体は95フィーチャで、チャタム諸島などの離島を含み、180度経線をまたぎます。

## データ内容

- **Level 0（国境）**：1フィーチャ（離島を含む）。
- **Level 1（地域レベル）**：**19フィーチャ**（Region 16、Group of islands 2、Territory 1）。
- **Level 2**：**75フィーチャ**（地区・市・領域自治体）。

階層は `GID_0 → GID_1 → GID_2`（例：`NZL.1.1_1`）でネストされます。

## 座標系とフォーマット

- **GCS_WGS_1984（EPSG:4326、WGS84経緯度）**、`.prj`同梱。
- `.cpg`はUTF-8、属性表は英語です。
- POLYGON（MultiPolygon）、経度 -178.83°〜179.07°（本土は166°E〜179°E、チャタム諸島は約176.5°Wで180度経線をまたぐ）、緯度 -52.62°〜-29.23°S、面積約 **269,000 km²**（EPSG:6933で計算）。

## 使い方

QGIS / ArcGISで全95フィーチャを描画できます。Pythonでは `geopandas.read_file("gadm41_NZL_2.shp")`、`sjoin`、`dissolve(by="NAME_1")`を利用し、WebGISでは`ogr2ogr`でGeoJSON化します。

## 既知のデータ上の問題

チャタム諸島は約176.5°Wにあり本土の反対側なので、経度範囲は-178.8°〜179.1°です。Web描画では日付変更線を処理してください。L1のGroup of islands 2単位はGADM独自分類のため、厳密な統計では`ENGTYPE_1`で再分類します。

## 使用上の注意

GADMデータは学術研究その他の非商業用途で無料です。商業利用・再配布は公式条項を確認し、正式な地図作成には公式標準地図データを使用してください。

## 利用シーン

ニュージーランドの地域地理教育、農業・地震災害統計、南半球比較、マオリ語・英語地名の照合、海上航路分析など。

## オンラインインタラクティブマップ

- [ニュージーランド行政区画インタラクティブマップ](/maps/nzl-regions)
