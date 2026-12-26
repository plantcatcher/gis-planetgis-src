---
slug: gadm41-idn-shp
title: GADM 4.1 インドネシア行政区画ベクターデータ SHP（国境 / 34省 / 県・市、WGS84）
summary: GADM 4.1 のインドネシア行政区画データセット。国境、34省、497の県・市の Shapefile を収録し、WGS84 地理座標系で、QGIS / ArcGIS / Python による空間分析・作図にそのまま利用できます。
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, インドネシア, 行政区画, SHP, ベクターデータ, WGS84, QGIS, 地理データ
access: gated
download: https://pan.baidu.com/s/15fXHlvzf_6keAiiYubKFLg?pwd=4v9k
downloadType: baidu
panCode: 4v9k
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP（ZIP圧縮パッケージ）
size: 234.2 MB（234,180,968 バイト）
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-idn-shp-cover.jpg
---

> 本データセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**インドネシア**部分で、Shapefile 形式で行政区画境界を提供します。圧縮パッケージは約 **234.2 MB（234,180,968 バイト）**です。GADM は国際学術界で広く引用される世界の行政区画データプロジェクトで、世界400以上の国・地域の高精度な行政境界を網羅しています。

## データ内容

パッケージ内は行政階層ごとに Shapefile に分かれています（各級とも `.shp / .shx / .dbf / .prj / .cpg` 付き）：

- **Level 0（国境）**：1フィーチャ、インドネシア全国の境界。フィールドは `GID_0`（国コード IDN）と `COUNTRY`（国名）。
- **Level 1（省）**：**34フィーチャ**。フィールドは `NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2 コード）、`HASC_1` など。
- **Level 2（県・市）**：**497フィーチャ**。フィールドは `NAME_2`、`TYPE_2 / ENGTYPE_2`、`HASC_2`、および所属する1級の `NAME_1`。
- **Level 3（さらに細かい階層）**：圧縮パッケージ内にさらに細かい階層の Shapefile も収録しており、末端レベルまで掘り下げたい用途に適しています。

各級は `GID_0 → GID_1 → GID_2` のコードで厳密に逐級ネストしており、任意に集計・ドリルダウンでき、階級別の色分け、空間結合、地域統計をそのまま支えます。

## 座標系と形式

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84 経緯度）**。`.prj` ファイルがパッケージに付属しており、投影を自分で定義する必要はありません。
- テキストエンコーディング：`.cpg` が **UTF-8** を指定しています。属性テーブルは英語で格納されており、QGIS / ArcGIS / Python で文字化けせずに開けます。
- ジオメトリタイプ：各級のデータはすべて POLYGON（MultiPolygon）。

## 使い方

1. **QGIS / ArcGIS**：解凍後、「ベクターレイヤーを追加」で `.shp` を直接読み込みます。`TYPE_1` で1級の類型を区別し、`TYPE_2` で2級を階級別に色分けします。人口・経済テーブルと `NAME_2` または `ISO_1` でテーブル結合すれば、そのまま主題図が作れます。
2. **Python空間解析**：`geopandas.read_file("gadm41_IDN_1.shp")` で読み込み、`geopandas.sjoin` で観測点・グリッドデータを行政区画にひも付け、`dissolve(by="NAME_1")` で1級に集計します。
3. **WebGIS**：`ogr2ogr` で GeoJSON / MBTiles に変換して MapLibre / Leaflet に組み込み、クリックで選択できる行政区画検索を実装します。

## 使用上の注意

- GADM データは独自のライセンスを採用しています：**学術研究およびその他の非商用利用は無料**。商業製品への組み込みや対外的な再配布については、GADM 公式サイトのライセンス条項を参照し、自ら確認してください。
- 本データは国外のプロジェクトが整理したもので、**境界の描き方はいかなる立場も代表しません**。中国の領域に関わる正式な作図には、自然資源部標準地図サービスが提供する公式データを使用してください。データには審図番号が付いておらず、公開利用は『地図管理条例』を遵守してください。
- WGS84 と、中国の公式出図で一般に使われる CGCS2000 にはセンチメートル単位の差があるため、正式成果では先に変換して照合することをお勧めします。

## 想定用途

インドネシアの地域地理教育、各級行政区画単位の人口・経済・生態の主題図作成、空間補間と地域統計、リモートセンシング画像の行政区画によるクリップ、国際比較研究における共通行政枠組みの整合など。

## インタラクティブオンライン地図

本データセットは操作可能なオンライン地図にもなっています。階級別の色分け、点ごとの検索、モバイルでの閲覧に対応：

- [インドネシア行政区画インタラクティブ地図](/maps/idn-regions)
