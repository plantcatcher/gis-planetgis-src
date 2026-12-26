---
slug: world-heritage-2025
title: 2025年 世界遺産リストベクターデータセット SHP（世界中 1,248 件 ＋ 中国 59 件・WGS84）
summary: 2025年の世界遺産リストの空間ベクターデータセットで、世界中の 1,248 件の世界遺産（文化遺産 972、自然遺産 235、複合遺産 41）と、独立した中国サブセット 59 件を含みます。Shapefile 形式、WGS84 座標系、多言語および登録基準の属性フィールド 49 個を備え、QGIS / ArcGIS / Python による空間分析と世界遺産の主題図作成にすぐに使えます。
date: 2026-09-20
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 世界遺産, 世界遺産リスト, UNESCO, SHP, ベクターデータ, WGS84, 文化遺産, 自然遺産, 地理データ
access: gated
trigger: 世界遗产名录2025
keywordAliases: 世界遗产SHP, 世界遗产矢量, 世界遗产名录数据
code: NSH-WH-001
download: https://downloads.planetgis.cn/GIS/world-heritage-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP（ZIP 圧縮パッケージ）
size: 1.33 MB
---

> 本データセットは **2025 年世界遺産リスト（World Heritage List）の空間ベクターデータ**で、ユネスコ世界遺産センター（UNESCO World Heritage Centre）が公開したリストの空間データから整理したものです。座標系は **GCS_WGS_1984（EPSG:4326、WGS84 地理座標）**、エンコーディングは **UTF-8** で、Shapefile（.shp）形式で提供され、圧縮ファイルは約 **1.33 MB** です。**公式の地図審査番号はなく**、国際公開データセットであり、フィールド構造は UNESCO 公式スキーマと一致しています。



<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_2.jpg" alt="sjyc_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_3.jpg" alt="sjyc_3" style="zoom:50%;" />

## データ内容

圧縮ファイルの中には **2 つの Shapefile データセット**があります。

- **世界全体のデータセット（2025世界遺産リストデータセット）**：世界遺産要素 **1,248** 件で、文化遺産 **972** 件、自然遺産 **235** 件、複合遺産 **41** 件です。地域別ではヨーロッパと北アメリカ 579 件、アジア・太平洋 303 件、ラテンアメリカとカリブ海 153 件、アフリカ 112 件、アラブ諸国 97 件です（一部の多国間遺産は複数の地域にまたがって計上されています）。
- **中国サブセット（2025世界遺産リストデータセット_中国）**：**59** 件で、泰山、万里の長城、明清宮殿、莫高窟、秦始皇帝陵および兵馬俑坑、黄山、九寨溝などが含まれます。

各データセットの属性テーブルは **49 個のフィールド**を持ち、主要なフィールドは `name_zh` / `name_en`（中国語・英語の名称）、`category`（遺産の種類 Cultural/Natural/Mixed）、`criteria_t`（登録基準 i–x）、`region_en`（所属地域）、`states_nam`（所属国）、`date_inscr`（登録年）、`longitude` / `latitude`（中心点の経緯度）、`danger`（危機遺産かどうか）、`iso_code`（ISO 国コード）などです。種類、地域、国別にすぐにフィルタリング・集計したり、地図上で段階的に色分けして表示したりできます。

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_1.jpg" alt="sjyc_1" style="zoom:50%;" />



## 座標系と形式

すべてのレイヤーは **GCS_WGS_1984 / EPSG:4326** 地理座標系（経緯度）を統一して使用し、`.prj` 投影ファイルがパッケージに含まれているため、投影を自分で定義する必要はありません。各データセットは `.shp / .shx / .dbf / .prj / .cpg` を備えており、世界全体のデータセットにはさらに `.sbn / .sbx` 空間インデックスと `.xml` メタデータが入っています。テキストエンコーディングは `.cpg` が指定し（UTF-8）、中国語の名称も正常に表示されます。

## 使用方法

1. **QGIS / ArcGIS**：「ベクターレイヤーを追加」で .shp を選択すればすぐに読み込めます。`category` で文化／自然／複合遺産を区別して段階的に色分けしたり、`region_en` で大陸別の統計を出したりできます。
2. **Python 空間分析**：`geopandas.read_file()` で読み込み、`matplotlib` / `keplergl` で描画したり、国／地域別の数量統計やカーネル密度分析を行ったりできます。
3. **WebGIS 可視化**：`tippecanoe` で MBTiles / Vector PG に変換するか、MapLibre / Leaflet / Cesium に読み込んで世界遺産分布のインタラクティブ地図を作成します。
4. **教育と普及**：`longitude` / `latitude` の中心点で Google Earth / 天地図に素早く位置を特定し、世界遺産巡礼をテーマとする作品を作れます。

## 使用時の注意事項

- このデータは **UNESCO 世界遺産センターの公開データセット**です。公開利用時には出典（UNESCO World Heritage Centre）とデータの年を明記することをお勧めします。属性フィールドの公式な意味は UNESCO の公表文書を基準とします。
- データはポイント／ポリゴン要素の空間表現です。中国とその周辺地域を扱う地図を作成する際には、国境、行政境界、南シナ海の十段線の表記を **変更してはならず**、公開用途は『地図管理条例』および測量成果の機密保持に関する規定を遵守する必要があります。
- WGS84 と、国内の公式地図作成で主に使われる CGCS2000 にはセンチメートル級の差があります。正式な出版や教育用の壁地図に使う前に、最新の公式データと座標基準を確認することをお勧めします。
- データは学習、科学研究および教育用の地図作成の参考としてのみ提供し、商業的利用はデータ提供者に直接許可を申請してください。

## 適用分野

世界遺産分布の主題図、文化遺産／自然遺産の空間構造研究、地理・歴史教育と普及、文化観光ルートの可視化、UNESCO リストデータを活用したニュース・レポートの挿絵、QGIS / ArcGIS 入門の空間分析演習など。
