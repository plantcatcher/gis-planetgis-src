---
slug: iso-3166-country-codes
title: "世界の国・地域コード表（ISO 3166-1）：2文字・3文字・数字コードと中国語名・英語名の対応"
summary: "ISO 3166-1 の全 249 の国・地域コードを、中国語名・英語名と対応させた一覧表です。2文字コード（CN）、3文字コード（CHN）、数字コード（156）の3種類と国連 M49 地理区分を収録し、大陸別に分類してその場で検索できます。3種類のコードの用途、オリンピックや国際サッカー連盟（FIFA）のコードとの違い、GIS データの突合や GADM ファイル名での使い方も説明します。"
date: 2026-11-15
category: Geography Basics
subject: Human Geography
tags: ISO 3166, 国コード, 国・地域コード, GB/T 2659, 3文字コード, GADM, GISデータ
tableSearch: true
tableSearchPlaceholder: "2文字・3文字コード、数字コード、国名を入力。例：JPN / 392 / 日本"
---

> このページでは ISO 3166-1 の全 **249 の**国・地域コード（2文字、3文字、数字の3種類）を、中国語名・英語名および国連 M49 地理区分とあわせて大陸別にまとめています。上部の検索ボックスに `JPN`、`392`、`日本`、`Japan` と入力すればすぐに検索できます。中国語名を併記しているのは、この表を中国語のデータと照合する読者が多いためです。

## 一、ISO 3166-1 とは

ISO 3166-1 は国際標準化機構（ISO）が発行する**国・地域コードの標準**で、中国の同等規格は **GB/T 2659.1『世界各国・地域およびその行政区画の名称コード 第1部：国・地域コード』**です。各国・地域に3種類のコードを定めています：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>形式</th><th>主な用途</th></tr>
  </thead>
  <tbody>
    <tr><td>alpha-2（2文字）</td><td><code>CN</code></td><td>国別トップレベルドメイン（.cn）、言語・地域識別子（zh-CN）、IP ジオロケーションデータベース、銀行の SWIFT コードの5–6文字目</td></tr>
    <tr><td>alpha-3（3文字）</td><td><code>CHN</code></td><td>パスポートの機械読み取り領域、国連統計、GIS データ（GADM や Natural Earth の ISO_A3 フィールド）</td></tr>
    <tr><td>numeric（数字）</td><td><code>156</code></td><td>国連 M49 統計コードと一致。ラテン文字に依存しないため、多言語システムに適する</td></tr>
  </tbody>
</table>
</div>

## 二、紛らわしい例

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>2文字</th><th>3文字</th><th>数字</th><th>国</th><th>備考</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CN</code></td><td><code>CHN</code></td><td><code>156</code></td><td>中国</td><td>ドメイン .cn、パスポート国籍 CHN、GADM ファイル名 gadm41_CHN</td></tr>
    <tr><td><code>US</code></td><td><code>USA</code></td><td><code>840</code></td><td>アメリカ合衆国</td><td>ドメイン .us、IP ジオロケーションデータベースの国フィールドは US</td></tr>
    <tr><td><code>JP</code></td><td><code>JPN</code></td><td><code>392</code></td><td>日本</td><td>オリンピックコードも JPN だが、常に ISO と一致するとは限らない</td></tr>
    <tr><td><code>GB</code></td><td><code>GBR</code></td><td><code>826</code></td><td>イギリス</td><td>ドメインは .gb ではなく .uk なので注意</td></tr>
    <tr><td><code>DE</code></td><td><code>DEU</code></td><td><code>276</code></td><td>ドイツ</td><td>オリンピック / FIFA コードは GER で、DEU ではない</td></tr>
  </tbody>
</table>
</div>

オリンピックコード（IOC）、国際サッカー連盟コード（FIFA）、国際自動車識別コード（ドイツの車のナンバーの D など）は**ISO 3166 ではありません**。データを突合するときは混同しないでください。

## 三、GIS での使い方

- **統計データの結合**：世界銀行や国連などの国別データはほぼ必ず ISO alpha-3 フィールドを持っています。これをキーに世界の行政区分ベクターと結合するほうが、国名で照合するよりはるかに信頼できます（名前に略称・旧称・さまざまな表記があるため）。
- **GADM データ**：GADM のファイルは alpha-3 で命名されています（例：`gadm41_JPN_1.shp`）。下の表で「GADM データ」リンクが付いている国は、本サイトで直接ダウンロードできる行政区分ベクターを用意しています。
- **Natural Earth**：一部のフィーチャでは `ISO_A3` フィールドが `-99` になっている（係争地域など）ので、その場合は `ADM0_A3` フィールドを使ってください。

## 四、国・地域コード一覧（大陸別）

### アジア（51）

<div data-lazy-table="0"></div>

### ヨーロッパ（51）

<div data-lazy-table="1"></div>

### アフリカ（60）

<div data-lazy-table="2"></div>

### アメリカ（57）

<div data-lazy-table="3"></div>

### オセアニア（29）

<div data-lazy-table="4"></div>

### その他（1）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>2文字</th><th>3文字</th><th>数字</th><th>中国語名</th><th>英語名（ISO）</th><th>区分（UN M49）</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AQ</code></td><td><code>ATA</code></td><td><code>010</code></td><td>南極大陸</td><td>Antarctica</td><td>—</td></tr>
  </tbody>
</table>
</div>

## よくある質問 FAQ

<details>
<summary>Q: 中国の ISO コードは何ですか？</summary>

2文字 `CN`、3文字 `CHN`、数字 `156` です。中国香港、中国マカオ、中国台湾には ISO 3166-1 で別のコードがあります（HK / HKG / 344、MO / MAC / 446、TW / TWN / 158）。本ページの中国語名は中国の規範に沿った表記で記載しています。

</details>

<details>
<summary>Q: ISO 3166-1 には全部でいくつのコードがありますか？</summary>

現在、ISO 3166-1 には249の正式に割り当てられたコードがあります。主権国家だけでなく、従属地域や特別地域（南極大陸 AQ など）も含むため、国連加盟国（193）より多い数になります。

</details>

<details>
<summary>Q: ISO 3166-2 とは何ですか？</summary>

ISO 3166-2 は各国の**第一級行政区画**のコードで、形式は「国の2文字コード-行政区画コード」です。たとえば `CN-GD` は広東省、`JP-13` は東京都、`US-CA` はカリフォルニア州です。

</details>

<details>
<summary>Q: なぜイギリスのコードは GB なのにドメインは .uk なのですか？</summary>

イギリスの ISO コードは GB / GBR ですが、インターネットの初期から .uk が使われており、その後もそのまま定着しました。そのためドメインだけが唯一の例外になっています。

</details>

<details>
<summary>Q: 国名が変わるとコードも変わりますか？</summary>

名称の変更で必ずコードが変わるわけではありません。たとえばトルコの英語名は Türkiye に、スワジランドは Eswatini になりましたが、コードはそれぞれ TR / TUR、SZ / SWZ のままです。コードが新設・廃止されるのは、主に国家の分裂や統合などの場合です。

</details>

## 五、データ出典

- コードと区分：ISO 3166-1 および国連統計部 M49 標準。オープンデータセット [lukes/ISO-3166-Countries-with-Regional-Codes](https://github.com/lukes/ISO-3166-Countries-with-Regional-Codes) から整理；
- 中国語名：Unicode CLDR の簡体字中国語地域名を、中国台湾・中国香港・中国マカオなどの名称について中国の規範に合わせて調整。正式文書の名称は GB/T 2659.1 および中国外交部が公表する国・地域名を基準にしてください。
- 関連資料：[GADM 世界各国の行政区分ベクターデータ](/downloads)（ダウンロード資料内で「GADM」を検索）。

## 地理コーディング早見シリーズ

- [行政区画コード一覧](/learn/china-admin-division-codes)
- [身分証の先頭6桁地域コード対照](/learn/id-card-region-codes)
- [34の省級行政区一覧](/learn/china-provinces-overview)
- [全国ナンバープレートコード対照表](/learn/china-license-plate-codes)
- [全国電話市外局番表](/learn/china-telephone-area-codes)
- [世界の携帯電話国番号表](/learn/world-phone-country-codes)
- [全国郵便番号表](/learn/china-postal-codes)
- [日本郵便番号表](/learn/japan-postal-codes)
- [全国空港3文字コード / 4文字コード](/learn/china-airport-codes)
- [中国でよく使う座標系 EPSG コード](/learn/china-epsg-codes)
- [ガウス・クリューゲル帯番号対照](/learn/gauss-kruger-zone-table)
- [用地・用海分類コード表](/learn/land-sea-use-classification-codes)
- [河川の国家標準コード](/learn/china-river-codes)
