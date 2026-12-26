---
slug: gaode-shijie-ditu-jianyi
title: 高徳世界地図シンプル版（国ポリゴン＋大陸境界 WGS84 SHP ベクターパッケージ）
summary: 高徳地図（Amap）の公開データをもとに作成した世界地図シンプル版のベクターパッケージ。Shapefile 形式、WGS84 座標系で、242 の国・地域ポリゴンフィーチャと 8 の大陸・地域境界フィーチャを収録し、属性には中国語名・英語名、大陸、国コードなどを含みます。QGIS / ArcGIS / Python での作図や空間解析にそのまま利用できます。
date: 2026-09-12
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 世界地図, 高徳, SHP, ベクターデータ, WGS84, 国境, QGIS, 地理データ
access: gated
trigger: 高德世界地图简易版
keywordAliases: 高德世界地图shp, 简易世界地图shp
code: NSH-SHP-002
download: https://downloads.planetgis.cn/GIS/gaode-shijie-ditu-jianyi.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP（ZIP 圧縮パッケージ）
size: 1.83 MB
---

> 本データパッケージは**高徳地図（Amap / AutoNavi）が公開している世界地図シンプル版**をベクター形式に整理したものです。座標系は **WGS84（GCS_WGS_1984 地理座標系）**、Shapefile（.shp）形式で、**2 つのレイヤー**を収録しています。.shp / .shx / .dbf / .prj / .cpg / .qmd に加え、空間インデックス .sbn / .sbx とメタデータ .shp.xml も揃っており、主要な GIS ソフトウェアにそのまま読み込めます。

---

![world_shp](https://blogphoto.planetgis.cn/PicGo/2026-09-12-world_shp.jpg)

![world_line](https://blogphoto.planetgis.cn/PicGo/2026-09-12-world_line.jpg)

## データ内容

圧縮パッケージには 2 つのレイヤーが含まれます：

- **高徳-世界地図-シンプル**（国・地域ポリゴン）：合計 **242 件**のポリゴンフィーチャで、世界の主要な国・地域をカバーします。属性テーブルは 7 フィールド：`NAME_CHN`（中国語名）、`NAME_ENG`（英語名）、`NR_C` と `NR_C_ID`（国コード / ID）、`SOC`、`大洲`（所属大陸）。国ごとの色分け、統計データの接合、主題図の作図に利用できます。
- **高徳-世界地図-シンプル-境界**（大陸・地域の境界線）：合計 **8 件**の境界フィーチャで、大陸の輪郭や地域の区切り線を描画するための純粋なジオメトリレイヤー（追加属性フィールドなし）です。

各レイヤーの属性テーブルは UTF-8 エンコードで、中国語のフィールド名と属性値も QGIS / ArcGIS で正しく表示され、文字化けは起きません。

## 座標系と形式

すべてのレイヤーは **WGS84 地理座標系**（GCS_WGS_1984、経緯度）を採用しており、`.prj` 投影ファイルも同梱されているため投影を自分で定義する必要はありません。テキストのエンコーディングは `.cpg` により **UTF-8** と指定されています。各レイヤーは独立した Shapefile データセットで、`.shp / .shx / .dbf / .prj / .cpg` が揃い、**QGIS レイヤーメタデータ `.qmd`** も付属します（メインレイヤーにはさらに `.sbn / .sbx` 空間インデックスと `.shp.xml` Esri メタデータを含みます）。そのまま読み込んでシンボロジーを設定できます。

## 使い方

1. **QGIS / ArcGIS**：直接「ベクターレイヤーを追加」から .shp を選んで読み込み、`大洲` または `富豪` フィールドで段階色分けを行い、世界の主題図を作成します。
2. **Python 空間解析**：`geopandas.read_file()` で読み込み、`matplotlib` / `plotly` / `keplergl` で出力するほか、国の隣接関係の分析や面積・統計計算にも使えます。
3. **WebGIS ベースマップ**：`tippecanoe` で MBTiles / Vector PG に変換したり、MapLibre / Leaflet に世界の行政地図ベースマップとして読み込んだりできます。

## 使用上の注意

- 本データは**高徳地図**の公開世界地図をもとに整理したものです。公開利用にあたっては、高徳地図オープンプラットフォームの関連ライセンス条項および「地図管理条例」を遵守してください。
- 任意の国境・領海線について削除・改変・移動・歪曲を**行ってはなりません**。中国の領土（南シナ海諸島、十段線を含む）に関わる描画は公式標準地図に準拠する必要があり、本パッケージはあくまで示意用のベースマップです。
- データは学習・研究・教育用の作図参考に限ります。商用利用の際はデータ提供者に個別に許諾を申請してください。

## 想定用途

世界地理の教学用壁地図、国・大陸の主題図作成、人口・経済データの空間結合（Spatial Join）、地球規模のデータ可視化、WebGIS の世界ベースマップ、国際関係や貿易の地図など。

## その他のベクターデータを入手する

本パッケージ以外のベクターデータ（他年度、他の行政レベル、特定の地域など）が必要な場合は、阿里雲 DataV.GeoAtlas のオンラインツールがおすすめです：

[阿里雲 DataV.GeoAtlas オンラインツール](https://datav.aliyun.com/portal/school/atlas/area_selector)

本プラットフォームは全国の省・市・区県の三級行政境界の無料ダウンロードを提供し、GeoJSON、SVG などの形式に対応、オンラインで Shapefile へ変換することもできます。本パッケージの補完データソースとして利用できます。公開利用にあたっては「地図管理条例」および審図番号に関する要件を引き続き遵守してください。
