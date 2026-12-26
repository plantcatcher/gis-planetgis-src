---
slug: global-nuclear-power-2025
title: 世界の原子力発電ユニット・施設分布データ SHP（GNPT 2025-09、WGS84、Point、1,387 基 / 485 サイト）
summary: Global Energy Monitor「Global Nuclear Power Tracker」（GNPT、2025年9月リリース版）に基づく世界の原子力発電ベクターデータセット。ユニット単位（1,387 基）とサイト単位（485 サイト）の2つの Point レイヤを含み、WGS84 座標系。属性には国別、プロジェクト名、ユニット名、正味容量、運転状態、炉型、型式、運転開始・廃止日、所有者、運営者、GEM 項目リンクを収録し、世界の原子力発電設備の格局、炉型構成、建設中・廃止の傾向分析に適しています。データライセンスは CC BY 4.0。
date: 2026-10-07
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 世界の原子力発電, 原子力発電所, 原子力ユニット, GNPT, Global Energy Monitor, 炉型, Shapefile, WGS84, ベクターデータ, エネルギー地理, 地理データ
access: gated
trigger: 全球核电站分布数据
keywordAliases: 全球核电数据, 核电站分布数据, 全球核电SHP, GNPT
code: NSH-GIS-017
download: https://downloads.planetgis.cn/GIS/global-nuclear-power-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-global-nuclear-power-2025-cover.jpg
format: SHP（ZIP圧縮パッケージ）
size: 0.19 MB
source: Global Energy Monitor, Global Nuclear Power Tracker（2025-09 リリース版、CC BY 4.0）
---

> 本データセットは **Global Energy Monitor（GEM）** の **Global Nuclear Power Tracker（GNPT）** 2025年9月リリース版（ファイル名に 2025-09 と表記）に基づくもので、Shapefile 形式で **2 つのレイヤ**を納品します：**ユニット単位 1,387 基**と**サイト単位 485 サイト**。いずれも Point（点）フィーチャで、座標系は統一して **GCS_WGS_1984（WGS84、EPSG:4326 経緯度）**、`.prj` がパッケージに付属します。属性は国別、プロジェクト名、ユニット名、正味容量、運転状態、原子炉型式、型式、建設着工／初臨界／初並網／商業運転／廃止日、所有者と運営者、経緯度、UN 地理区分、GEM 項目リンクを網羅し、パッケージ内には中英2言語のデータ出典説明書 `_README.txt` も付属します。データライセンスは **Creative Commons Attribution 4.0（CC BY 4.0）**で、自由に利用できますが出典の明記が必要です。



![hedian_1](https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_1.jpg)

![hedian_2](https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_2.jpg)

## データ内容

データパッケージには **2 つの Point レイヤ**が含まれ、`.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx` がすべて揃っています。**2 つのレイヤは1対1で対応しており、`GEM locati` フィールドで結合できます**：

- **世界の原子力ユニット_GNPT_2025-09（1,387 基）**：各レコードは**1 基のユニット**を表します。同じ原子力発電所に複数のユニットがあればその数だけレコードがあるため、米国のような大型ユニットの多い国が最も多くのレコード（410 件）を持ちます。これは「設備容量、ユニット数、炉型構成」を統計するための主レイヤです。
- **世界の原子力施設地点_GNPT_2025-09（485 サイト）**：**GEM location ID** で重複を除去し、同一プロジェクトサイトの複数ユニットを1レコードに統合しています。属性には `Unit Count`（ユニット数）、`Total Capa`（サイト総容量）、`Unit Statu`（状態の集合）、`Reactor Ty`（炉型の集合）を含みます。**ポイント作図、シンボルによる階級化、背景地図への打点**にはこのレイヤを使い、同一地点に複数の点が重なるのを避けます。

両者のユニット数の定義は一致しています：サイトレイヤの `Unit Count` の合計は 1,387 で、ユニットレイヤのレコード数と完全に一致します。



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_0.jpg" alt="hedian_0" style="zoom:67%;" />

## フィールド説明

Shapefile のフィールド名は最大 **10 文字**のため、ソースファイル内の長いフィールド名は強制的に切り捨てられています。これがこのデータで最も理解を妨げる点です。復元後の対応関係は次のとおりです（公式 XLSX と KML に基づく推定。使用前に確認をおすすめします）：

- **識別子と位置**：`Date Last`（データ更新日）、`Country/Ar`（Country/Area、国・地域）、`Project Na`（プロジェクト名）、`Unit Name`（ユニット番号）、`Latitude` / `Longitude`（緯度 / 経度）、`City`、`State/Prov`（州 / 省）、`Local Area`、`Major Area`、`Subregion` / `Region`（UN 次地域 / 大陸）
- **規模と状態**：`Capacity (`（Capacity (MW)、ユニット正味容量、単位 MW）、`Reference`（参考正味容量）、`Design Net`（設計正味容量）、`Thermal Ca`（熱出力）、`Status`（ユニット状態）
- **炉型**：`Reactor Ty`（Reactor Type、原子炉型式）、`Model`（具体的な型式、例：Hualong One、PHWR KWU）
- **年表**：`Constructi`（着工）、`First Crit`（初臨界）、`First Grid`（初並網）、`Commercial`（商業運転）、`Start Year`（運転開始年）、`Retirement`（廃止年）、`Retireme_1`（廃止日）、`Cancellati`（取消年）、`Planned Re`（廃止計画の有無）
- **権属**：`Owner` / `Owner Name`（所有者および持株比率）、`Operator` / `Operator N`（運営者）
- **位置とトレーサビリティ**：`Location A`（Location Accuracy、位置精度）、`GEM locati`（サイト ID）、`GEM unit I`（ユニット ID）、`Wiki URL`（GEM 公式項目）

**`.cpg` は UTF-8 を宣言**しており、QGIS / ArcGIS は通常自動で認識します。一部の非 ASCII 名（ラテンアメリカやフランスの人名など）が正しく表示されない場合は、読み込み時に手動で UTF-8 を指定してください。

## カバー範囲と既知の欠落

- **実測カバー範囲は 59 の国・地域、1,387 基**（ユニットレイヤ）。大陸別では欧州 576 基、米州 481 基、アジア 284 基、アフリカ 46 基。ユニット数順の上位5か国は米国（410）、ロシア（124）、英国（88）、フランス（83）、日本（81）です。
- **運転中は 363 基、合計 340,443 MW（約 340 GW）**で、31 の国・地域に分布します。運転基数の上位は、米国 94 基、フランス 57 基、ロシア 36 基、韓国 26 基、インド 21 基、カナダ 19 基、ウクライナ 15 基、日本 14 基です。
- **状態は 10 分類**：operating（運転中）363、cancelled（取消済み）310、announced（発表済み）235、retired（廃止済み）221、pre-construction（着工前）117、cancelled - inferred 4 y（4年以上進展がなく取消と推定）47、construction（建設中）43、mothballed（休止）25、shelved（棚上げ）15、shelved - inferred 2 y 11。「現在運転中」の特集を作る際は**必ず先に Status でフィルタ**してください。そうしないと歴史的に取消・廃止されたプロジェクトも集計してしまいます。
- **炉型構成（17 分類）**：加圧水型炉 pressurized water reactor 665 基、沸騰水型炉 boiling water reactor 184 基、小型モジュール炉 small modular reactor 140 基、未表記 127 基、重水加圧水型炉（PHWR/CANDU 類）pressurized heavy water reactor 87 基、ガス冷却炉 gas-cooled reactor 58 基、黒鉛水冷炉 light water graphite reactor 34 基、高温ガス炉 high temperature gas reactor 26 基、高速増殖炉 fast breeder reactor 22 基。その他は改良型沸騰水型炉、液体金属高速炉、溶融塩炉、マイクロ炉などの少数炉型です。
- **運転開始年の範囲は 1951—2040**（後者は建設中・計画プロジェクトの見込み年）で、炉齢構成の分析に利用できます。
- **位置精度**：ユニットレイヤは 1,025 件が exact（正確）、362 件が approximate（近似）。計画中プロジェクトの座標は多くがおおよその位置であり、工学規模の分析には適しません。
- ⚠️ **重要な欠落：本パッケージの実測データには中国本土と中国台湾の原子力ユニットが含まれていません**。59 の国・地域のリストに China / Taiwan という値はなく、これは元データの整理過程におけるフィルタリングの結果であり、座標系や読み込み方法による欠落ではありません。**完全な世界の原子力発電ビューを作るには、中国の原子力発電データを自分で補う必要があります**（中国核能行業協会の公開ユニットリストを参照できます）。そうしないと深刻な地域構造の偏りが生じます。
- ⚠️ **数量の定義の相違**：パッケージ内の `_README.txt` には「1,749 地点 / 571 地点 / 61 か国」と表記されていますが、パッケージ内の実際の Shapefile の **1,387 / 485 / 59** とは一致しません。**すべての統計は実際に読み込んだデータに基づいてください**。当サイトの上記の数字は Shapefile の実測結果です。
- 本データセットでいう「原子力施設地点」は GNPT の**原子力発電プロジェクトサイト**を指し、ウラン鉱山、ウラン濃縮工場、核燃料製造工場、核廃棄物処分場、純粋な研究用原子炉は**含みません**。

## 座標系と形式

統一して **GCS_WGS_1984（WGS84、EPSG:4326 経緯度）**で、`.prj` がパッケージに付属し、天地図、高徳、OSM などの Web 背景地図と自然に位置が一致します。圧縮後は **0.19 MB**、解凍後は約 **4.04 MB**（15 ファイル）で、投影変換なしで直接読み込めます。

## 使い方

1. **QGIS / ArcGIS**：サイトレイヤは作図用です。`Total Capa` で階級シンボル（Graduated）にしてバブルの大きさを表します。`Status` フィールドは統合後の多値集合ですが、式 `strpos("Unit Statu", 'operating') >= 0` でサイトに運転中ユニットが含まれるか判定できます。ユニットレイヤは統計用です。`Country/Ar` で地区別集計を行い、`Start Year` で炉齢のヒストグラムを作ります。
2. **Python 空間分析**：`geopandas.read_file()` で読み込み、`df.groupby('Status')['Capacity ('].sum()` で状態別の設備容量を取得します。`matplotlib` や `plotly` で炉型構成の円グラフと設備容量ランキングの棒グラフを作成できます。
3. **WebGIS テーママップ**：サイトレイヤを `ogr2ogr` で GeoJSON に変換すれば、MapLibre / Leaflet のデータソースとしてそのまま使えます。`GEM locati` を join key として、ユニットレイヤを `sum(capacity)` で集約した結果をサイトレイヤの属性に書き込めば、フロントエンドは 485 点のみを読み込み、インタラクション性能と情報量を両立できます。

## 使用上の注意

- データ出典は **Global Energy Monitor, Global Nuclear Power Tracker, September 2025 release**、ライセンスは **CC BY 4.0**：自由に複製、改変、再配布できますが、**出典の明記**とライセンス声明の保持が**必須**です。推奨引用形式：Global Energy Monitor, Global Nuclear Power Tracker, September 2025 release.（公式ページ https://globalenergymonitor.org/projects/global-nuclear-power-tracker/）
- データ中の国・地域名は GEM の元の表現に従います。本データセットは**いかなる国境・行政界の画き方も含みません**。地図で国境、海岸線、南シナ海の十段線を表現する必要がある場合は、自然資源部が公表する標準地図を基準にしてください。国境と十段線を削除、改変、移動、歪曲することは**厳禁**です。
- 同一座標に複数のプロジェクトサイトや複数期のユニットが存在する場合があります。「運転中」の容量はバージョンごとに毎月更新されるため、正式なレポートに使う前に GEM 公式サイトの最新リリース版を確認してください。
- データは学習・研究・教育用の作図参考のみに利用してください。原子力施設の高精度座標の公開にあたっては、所在国の関連法規を遵守してください。

## 想定用途

世界の原子力発電設備の格局と炉型構成の分析、運転中／建設中／廃止ユニットの時間的変遷、世界のエネルギー転換と低炭素電源の地理、所有者集中度と原子力産業チェーンの分析、世界地理・エネルギー地理の教育デモ、WebGIS 世界原子力テーママップの背景地図。

## オンラインインタラクティブマップ

本データセットはインタラクティブなオンラインマップにもなっており、階級別フィルタ、ポイント単位の検索、モバイル閲覧に対応しています：

- [世界の原子力発電所分布インタラクティブマップ](/maps/world-nuclear)
