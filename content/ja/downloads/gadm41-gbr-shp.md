---
slug: gadm41-gbr-shp
title: GADM 4.1 英国行政区画ベクターデータ SHP（5級・選挙区まで、構成国 / 郡 / 区 / 民政教区、WGS84）
summary: GADM 4.1 の英国行政区画データセット。最深5級：国境、構成国、183の2級行政区、406の3級行政区、9111の4級選挙区を収録したWGS84座標系のShapefileで、QGIS / ArcGIS / Pythonでの空間解析と作図に使えます。
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 英国, 行政区画, SHP, ベクターデータ, WGS84, QGIS, 地理データ
access: gated
trigger: GADM英国
keywordAliases: 英国行政区划, 英国行政区shp, 英国SHP
code: NSH-GIS-021
download: https://pan.baidu.com/s/1AVwW8DKg0GRanfvlRV4DAA?pwd=4nfp
downloadType: baidu
panCode: 4nfp
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-gbr-shp-cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 272 MB
---

> 本データセットは GADM（Global Administrative Areas）v4.1 の**英国**部分で、3か国パックの中で階層が最も深く容量が最大のものです：**5級のShapefile、計25ファイル、圧縮パッケージは約 272 MB（285,226,908 バイト）**。最下層はイングランドの選挙区（ward）レベルまで掘り下げています。GADM は国際的に広く引用される世界の行政区画データプロジェクトで、**学術研究などの非商業利用に限られます**（詳細は使用上の注意を参照）。本ページの数値はすべて Python pyshp でフィーチャごとに実算したもので、公式文書の転記ではありません。

![gbr_0](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_0.jpg)

![gbr_1](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_1.jpg)

![gbr_2](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_2.jpg)

![gbr_3](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_3.jpg)

![gbr_4](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_4.jpg)





## データ内容

パック内は行政階層ごとに5つの独立したShapefileに分かれています（各級とも `.shp / .shx / .dbf / .prj / .cpg` 付き）：

- **Level 0（国境）**：1フィーチャ、英国全国の境界。フィールド `GID_0`（GBR）、`COUNTRY`。
- **Level 1（構成国）**：**5フィーチャ**。イングランド、スコットランド、ウェールズ、北アイルランドの4構成国（Constituent Country）に加え、ほぼ全フィールドが `NA` の空レコード1件（「既知のデータ瑕疵」を参照）。
- **Level 2**：**183フィーチャ**。イングランドの単一自治体（unitary authority）／行政郡、ロンドン特別区、大都市特別区、およびスコットランド／ウェールズ／北アイルランドの対応する階層。タイプ構成（`TYPE_2` で実算）：Unitary Authority 64、Administrative County 26、Metropolitan Borough 25、Unitary District 25、District 11、Metropolitan Borough (City) 10、Unitary Authority (City) 10、Unitary District (City) 4、Island area 2、Unitary Authority (County) 1、このほかタイプフィールドが `NA` のもの5件。
- **Level 3**：**406フィーチャ**。主なものは Administrative county district 200、Unitary authority 44、District 26、Metropolitan borough 25、Unitary district 25、London borough 24、Unitary authority (Wales) 22 など。
- **Level 4**：**9111フィーチャ**。イングランドの選挙区／民政区レベル（`TYPE_4` フィールドは未注記）。この層の `.shp` だけで約 204 MB あり、パッケージ容量の主な部分を占めます。

各階層は `GID_0 → GID_1 → GID_2 → GID_3 → GID_4` のコードで厳密に段階的にネストしており（例：`GBR.1.2.1_1`）、フィールドには各級の `NAME_x / VARNAME_x / TYPE_x / ENGTYPE_x / HASC_x / ISO_x` が含まれます。スコットランドとウェールズの VARNAME は現地語名（Alba / Cymru）を保持しています。



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_lsit.jpg" alt="gbr_lsit" style="zoom:67%;" />

## 座標系と形式

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84経緯度）**。`.prj` はパックに付属します。
- テキストエンコーディング：`.cpg` が **UTF-8** を指定しています。属性テーブルは英語で格納されており、文字化けはありません。
- ジオメトリタイプ：POLYGON（MultiPolygon）。全国の範囲は経度 -8.65°—1.76°、緯度 49.87°N—60.85°N（北はシェトランド諸島まで）。

## 使い方

1. **QGIS / ArcGIS**：解凍後、そのまま読み込みます。L4 は容量が大きい（9111フィーチャ）ため、先に空間インデックスを作成することをおすすめします。英国のテーマ地図は通常 L2 か L3 で十分で、L4 は選挙区レベルの精密分析に使います。
2. **Python空間解析**：`geopandas.read_file("gadm41_GBR_2.shp")`；`sjoin` でポイント／ポリゴンデータを結合し、`dissolve(by="NAME_1")` で構成国に集約します。
3. **WebGIS**：`ogr2ogr` / `tippecanoe` で GeoJSON / MBTiles に変換し、MapLibre / Leaflet に読み込みます。L4 は先にジオメトリを簡素化（`mapshaper -simplify`）してから公開することをおすすめします。

## 既知のデータ瑕疵（実測で発見、重要）

- **イングランドの Level 1 メタデータが欠落**：レコード `GBR.1_1` の `NAME_1 / TYPE_1 / ISO_1` などのフィールド値がすべて `NA` です（一方 L2 / L3 / L4 の子フィーチャの `NAME_1` は "England" と正常に表示されます）。**構成国で England を絞り込む際は `GID_1 = 'GBR.1_1'` を使い、`NAME_1` を使わないでください**。
- L1 にはほぼ全フィールドが `NA` の空のレコードが1件（`GID_1 = 'NA'`）あり、L2 にも少数のフィーチャの `GID_1` が `NA` にぶら下がっているのに `NAME_1` は実際には England / Scotland のものがあります。厳密な段階集約の前に GID でクレンジングすることをおすすめします。
- 約5件の L2 と12件の L3 フィーチャはタイプフィールドが `NA` です。タイプ統計では「未注記」として別枠で集計する必要があります。

## 使用上の注意

- GADMデータは独自のライセンスを採用しています：**学術研究およびその他の非商業利用では無料**。商業製品への組み込みや外部への再配布は、GADM公式サイトのライセンス条項を確認のうえご自身で判断してください。
- 本データは国外プロジェクトが整理したもので、**境界の描き方は中国政府の立場を表しません**。中国の領域に関わる正式な作図には、自然資源部標準地図サービスの公式データを使用してください。データには審図番号が付いていないため、公開利用は『地図管理条例』を遵守してください。

## 想定用途

英国の地域地理・都市地理の教育、選挙区レベルの社会経済分析、行政区画変更の研究、リモートセンシング画像の行政区単位での切り出し、英国・カナダ・オーストラリア・ニュージーランドなど英連邦諸国のデータとの行政枠組みの整合。

## オンラインインタラクティブマップ

本データセットはインタラクティブなオンライン地図にもなっており、段階的な色分け、地点ごとの照会、モバイルでの閲覧に対応しています：

- [英国行政区画インタラクティブマップ](/maps/uk-regions)
