---
slug: gadm41-aus-shp
title: GADM 4.1 オーストラリア行政区画ベクターデータ SHP（国境 / 州・準州 / 地方政府区の3級、WGS84）
summary: GADM 4.1 オーストラリア行政区分データセット。国境、6 州 + 5 準州、568 の地方政府区（LGA）の3級 Shapefile を収録し、WGS84 地理座標系・UTF-8 エンコーディングで QGIS / ArcGIS / Python の空間解析と作図にそのまま利用できます。
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, オーストラリア, 行政区分, SHP, ベクターデータ, WGS84, QGIS, 地理データ
access: gated
trigger: GADM澳大利亚
keywordAliases: 澳大利亚行政区划, 澳大利亚行政区shp, 澳大利亚SHP
code: NSH-GIS-020
download: https://pan.baidu.com/s/1gTD0oB6yV7fy0DgfR32X4A?pwd=hgzc
downloadType: baidu
panCode: hgzc
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-aus-shp-cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 50.5 MB
---

> 本データセットは GADM（Global Administrative Areas、世界行政区画データベース）v4.1 の**オーストラリア**部分で、3 級の行政区画の境界を Shapefile 形式で提供します。圧縮パッケージは約 **50.5 MB（52,947,189 バイト）**、全 15 ファイル。GADM は国際的な学界で広く引用されている世界の行政区画データプロジェクトで、世界 400 以上の国・地域の高精度な行政境界をカバーしています。**学術研究などの非商業利用に限ります**（詳しくは使用上の注意を参照）。本ページの数値はすべて Python の pyshp でフィーチャごとに実測計算したもので、公式文書の転記ではありません。

![aus_0](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_0.jpg)

![aus_1](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_1.jpg)

![aus_2](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_2.jpg)

## データ内容

パッケージ内は行政レベルごとに 3 つの独立した Shapefile に分かれています（各レベルとも `.shp / .shx / .dbf / .prj / .cpg` が揃っています）：

- **Level 0（国境）**：1 フィーチャ、オーストラリア全国の境界（海外領土の範囲を含む）。フィールドは `GID_0`（国コード AUS）と `COUNTRY`（国名）。
- **Level 1（州・準州）**：**11 フィーチャ** = **6 州（State）** + **5 準州（Territory）**。6 州はニューサウスウェールズ、ビクトリア、クイーンズランド、南オーストラリア、西オーストラリア、タスマニア。5 準州は北部準州、首都準州（ACT）、ジェルビス湾準州、コーラル海諸島準州、アッシュモア・カーティエ島。フィールドは `NAME_1`、`TYPE_1 / ENGTYPE_1`、`ISO_1`（ISO 3166-2 コード）、`HASC_1` など 11 個。
- **Level 2（地方政府区 LGA）**：**568 フィーチャ**、すなわちオーストラリアの Local Government Area のレベル。`TYPE_2` による内訳（実測）は、Shire 199、City 129、Area 104、District Council 41、Region 31、Municipality 27、Town 15、Rural City 8、Unincorporated Area 4、Territory 3、Aboriginal Council 2、ほかに Regional Council、State reserve、Borough、Islands が各 1。フィールドは `NAME_2`、`TYPE_2 / ENGTYPE_2`、`CC_2`（統計区コード）、`HASC_2` など 13 個。

3 つのレベルは `GID_0 → GID_1 → GID_2` のコードで厳密に階層的に対応しています（例えば `AUS.4.130_1` はニューサウスウェールズ州の 130 番目の LGA を表します）。自由に集計したり掘り下げたりできるため、グループ別の色分け、空間結合、地域集計にそのまま使えます。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_list.jpg" alt="aus_list" style="zoom:67%;" />

## 座標系と形式

- 座標系：**GCS_WGS_1984（EPSG:4326、WGS84 経緯度）**。`.prj` ファイルがパッケージに付属するので、投影を自分で定義する必要はありません。
- テキストエンコーディング：`.cpg` が **UTF-8** を指定。属性表は英語で格納されており、QGIS / ArcGIS / Python で開いても文字化けしません。
- ジオメトリタイプ：3 レベルのデータはいずれも POLYGON（MultiPolygon）。全国の範囲は経度 112.92°E—159.11°E、緯度 -55.12°—-9.14°（南はマッコーリー島、東はロード・ハウ島より東の海域まで）。

## 使い方

1. **QGIS / ArcGIS**：解凍後「ベクタレイヤを追加」で `.shp` をそのまま読み込み、`TYPE_1` で州と準州を区別し、`TYPE_2` で LGA を段階色分けします。人口・経済の表と `CC_2` や `NAME_2` でテーブル結合すれば主題図ができます。
2. **Python 空間解析**：`geopandas.read_file("gadm41_AUS_2.shp")` で読み込み、`geopandas.sjoin` で地点・グリッドデータを行政区に紐付けたり、`dissolve(by="NAME_1")` で州レベルに集約したりできます。
3. **WebGIS**：`tippecanoe` または `ogr2ogr` で GeoJSON / MBTiles に変換してから MapLibre / Leaflet に接続し、クリック選択可能な行政区画検索を実装できます。

## 既知のデータ瑕疵（実測で判明）

- L2 のニューサウスウェールズの「Unincorporated New South Wales」フィーチャは、`TYPE_2` フィールドの値が `Unincorporated AreaUnincorporate`（ソースデータの文字列連結ミス）。類型別の集計や絞り込みの際はこの値に注意が必要です。
- マッコーリー島（State reserve）、Queenscliffe（Borough）、Scott and Seringapatam Reefs（Islands）などの非典型的な LGA 類型も L2 に含まれ、合計 568 となります。他の統計口径（例：ABS 公式の 537 LGA）とは差異がありますが、これは GADM が各州のデータを統合した結果として自然なものです。

## 使用上の注意

- GADM データは独自のライセンスに従います。**学術研究およびその他の非商業利用は無料**です。商用製品への組み込みや外部への再配布については、GADM 公式サイトのライセンス条項を確認し、ご自身で判断してください。
- 本データは海外のプロジェクトが整理したもので、**境界の描き方は中国政府の立場を代表するものではありません**。中国の領域に関わる正式な作図には、自然資源部標準地図サービスが提供する公式データを使用してください。本データには審図号も付いていないため、公開使用の際は『地図管理条例』を遵守してください。
- WGS84 と中国の正式な作図で常用される CGCS2000 にはセンチメートル級の差があるため、正式な成果では先に変換して照合することをおすすめします。

## 適した利用場面

オーストラリアの地域地理教育、LGA スケールの人口・気候・生態の主題図作成、空間補間と地域統計、リモートセンシング画像の行政区域によるクリッピング、国際比較研究における統一的な行政枠組みの整合など。

## オンラインインタラクティブマップ

本データセットはインタラクティブなオンラインマップにもなっており、段階色分け、地点ごとの検索、モバイルでの閲覧に対応しています：

- [オーストラリア行政区画インタラクティブマップ](/maps/au-regions)
