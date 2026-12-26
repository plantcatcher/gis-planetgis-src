---
slug: land-sea-use-classification-codes
title: "中国の土地・海域用途分類コード（2023年正式版）：24の第1級・113の第2級クラス全表と定義"
summary: 自然資源部『国土空間調査・計画・用途管制の土地・海域用途分類指針』（自然資発〔2023〕234号）に基づく土地・海域用途分類コードの全表です。第1級・第2級・第3級コード、名称、公式定義を収録し、コードまたは名称で検索できます。コード規則、利用する分類レベル、都市・鎮・村および工業・鉱業用地の集計コード、地下空間のUGコード、土地管理法の三大分類と湿地保護法との対応も説明します。
date: 2026-11-15
category: Geography Basics
subject: Geoinformation Technology
tags: 土地・海域用途分類, 国土空間計画, 国土調査, 土地類コード, 自然資発〔2023〕234号, 土地利用分類, 第三次全国国土調査
tableSearch: true
tableSearchPlaceholder: 土地利用コードまたは名称を入力（例：0701 / 都市住宅）
---

> 本ページは自然資源部の公式文書 **『国土空間調査・計画・用途管制用地・海域用途分類指針』（自然資発〔2023〕234号、2023年11月22日発行）** に基づき、表2.1の175コードと付録Aの定義を収録しています。上部の検索ボックスでコードまたは名称を検索できます。`0701`や「駐車場」を試してください。

## 1. この分類は何のためにあるか

国土空間計画、国土変更調査、用地審査に携わる人は、日々このコードを扱います。従来の土地利用現状分類（GB/T 21010）、都市・農村用地分類（GB 50137）、海域使用分類という3つの基準を一つに統合し、**調査・計画・用途管制が1枚の基図で同じ地類コードを共有**できるようにしたものです。

2020年11月に試行版が発行され、3年間の試行を経て、自然資源部が2023年11月に改訂・正式施行した版が本ページの版です。

## 2. 3段階の分類体系とコード規則

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>レベル</th><th>コード桁数</th><th>件数（公式）</th><th>例</th></tr>
  </thead>
  <tbody>
    <tr><td>第1級</td><td>2桁</td><td>24</td><td><code>07</code> 居住用地</td></tr>
    <tr><td>第2級</td><td>4桁</td><td>113</td><td><code>0701</code> 都市住宅用地</td></tr>
    <tr><td>第3級</td><td>6桁</td><td>140</td><td><code>070101</code> 一類都市住宅用地</td></tr>
  </tbody>
</table>
</div>

表には二級コードが111個、三級コードが40個しかないのに、公式には113個、140個とされるのはなぜでしょうか。公式の数え方では、**下位に細分されない類も次の級の1類として数える**ためです。`16`留保用地と`24`その他の海域には二級類がありませんが、それぞれ二級の1類として数えます（111 + 2 = 113）。同様に、三級に細分されない98の二級類に留保用地とその他の海域を加え、それぞれ三級の1類として数えるためです（40 + 100 = 140）。

使用規則（指針1.5節）：
- **二級類は国土調査と国土空間計画の基幹分類です**;
- 全国国土調査は一級・二級類を基本分類とし、三級類は専門調査・補足調査に使います;
- 国土空間総体計画は原則一級類を使い二級まで細分できます。詳細計画と市・県の関連専門計画は原則二級・三級類を使います。

## 3. 24の第1級クラス一覧

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>第1級クラス</th><th>第2級数</th><th>第3級数</th><th>陸地 / 海域</th></tr>
  </thead>
  <tbody>
    <tr><td><code>01</code></td><td>耕地</td><td>3</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>02</code></td><td>園地</td><td>5</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>03</code></td><td>林地</td><td>4</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>04</code></td><td>草地</td><td>3</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>05</code></td><td>湿地</td><td>7</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>06</code></td><td>農業施設建設用地</td><td>2</td><td>5</td><td>陸地</td></tr>
    <tr><td><code>07</code></td><td>居住用地</td><td>4</td><td>5</td><td>陸地</td></tr>
    <tr><td><code>08</code></td><td>公共管理・公共サービス用地</td><td>7</td><td>16</td><td>陸地</td></tr>
    <tr><td><code>09</code></td><td>商業サービス業用地</td><td>4</td><td>5</td><td>陸地</td></tr>
    <tr><td><code>10</code></td><td>工鉱用地</td><td>3</td><td>3</td><td>陸地</td></tr>
    <tr><td><code>11</code></td><td>倉庫用地</td><td>2</td><td>3</td><td>陸地</td></tr>
    <tr><td><code>12</code></td><td>交通運輸用地</td><td>9</td><td>3</td><td>陸地</td></tr>
    <tr><td><code>13</code></td><td>公用施設用地</td><td>12</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>14</code></td><td>緑地・開放空間用地</td><td>3</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>15</code></td><td>特殊用地</td><td>7</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>16</code></td><td>留保用地</td><td>—（細分なし）</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>17</code></td><td>陸地水域</td><td>6</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>18</code></td><td>漁業用海域</td><td>4</td><td>—</td><td>海域</td></tr>
    <tr><td><code>19</code></td><td>工鉱・通信利用海域</td><td>6</td><td>—</td><td>海域</td></tr>
    <tr><td><code>20</code></td><td>交通運輸用海域</td><td>5</td><td>—</td><td>海域</td></tr>
    <tr><td><code>21</code></td><td>遊憩用海域</td><td>2</td><td>—</td><td>海域</td></tr>
    <tr><td><code>22</code></td><td>特殊利用海域</td><td>6</td><td>—</td><td>海域</td></tr>
    <tr><td><code>23</code></td><td>その他の土地</td><td>7</td><td>—</td><td>陸地</td></tr>
    <tr><td><code>24</code></td><td>その他の海域</td><td>—（細分なし）</td><td>—</td><td>海域</td></tr>
  </tbody>
</table>
</div>

## 4. 分類コード全表（定義付き）

### 01 耕地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>01</code></td><td>第1級</td><td>耕地</td><td>穀物、綿花、油料作物、糖料作物、野菜、飼草・飼料などを地表の耕作層で栽培し、毎年1作以上（1年に1作以上の輪作で多年生作物を栽培する場合を含む）できる土地。熟地、新規開発・復墾・整備地、休閑地（輪作休閑地を含む）、点在する果樹・桑などを含む。南方で幅1.0m未満、北方で2.0m未満の固定された溝・水路・道・畦、地表の耕作層を直接使う温室・ビニールハウス・マルチの土地も含む。</td></tr>
    <tr class="level-city"><td><code>0101</code></td><td>第2級</td><td>水田</td><td>水稲、レンコンなどの水生作物を栽培する耕地。水生作物と旱生作物を輪作する耕地を含む。</td></tr>
    <tr class="level-city"><td><code>0102</code></td><td>第2級</td><td>灌漑農地</td><td>水源と灌漑施設が確保され、通常の年に正常に灌漑でき、旱生作物（野菜を含む）を栽培する耕地。</td></tr>
    <tr class="level-city"><td><code>0103</code></td><td>第2級</td><td>旱地</td><td>灌漑施設がなく、主に自然降水に頼って旱生作物を栽培する耕地。灌漑施設がなく、洪水を引いて泥を堆積させる灌漑だけを行う耕地も含む。</td></tr>
  </tbody>
</table>
</div>

### 02 園地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>02</code></td><td>第1級</td><td>園地</td><td>果実・葉・根・茎・樹液などの収穫を主目的として集約管理する多年生作物の土地。樹冠被覆率が50%を超えるか、1ムー当たりの株数が適正密度の70%を超える土地で、育苗地を含む。</td></tr>
    <tr class="level-city"><td><code>0201</code></td><td>第2級</td><td>果樹園</td><td>果樹を植えた園地。</td></tr>
    <tr class="level-city"><td><code>0202</code></td><td>第2級</td><td>茶園</td><td>茶樹を植えた園地。</td></tr>
    <tr class="level-city"><td><code>0203</code></td><td>第2級</td><td>ゴム園</td><td>ゴムノキを植えた園地。</td></tr>
    <tr class="level-city"><td><code>0204</code></td><td>第2級</td><td>油料作物園</td><td>油茶、アブラヤシ、オリーブ、文冠果など木本油料作物を植えた園地。</td></tr>
    <tr class="level-city"><td><code>0205</code></td><td>第2級</td><td>その他の園地</td><td>桑、カカオ、コーヒー、花椒、薬用植物など他の多年生作物を植えた園地。育苗地を含む。</td></tr>
  </tbody>
</table>
</div>

### 03 林地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>03</code></td><td>第1級</td><td>林地</td><td>高木、竹、灌木が生育する土地。自然に生える堅果樹などの林地を含む。樹木が生える湿地、都市・鎮・村内の緑化林、鉄道・道路の収用範囲内の樹木、河川・溝渠の堤防保護林は含まない。</td></tr>
    <tr class="level-city"><td><code>0301</code></td><td>第2級</td><td>高木林地</td><td>高木の鬱閉度が0.2以上の林地。森林沼沢を除く。</td></tr>
    <tr class="level-city"><td><code>0302</code></td><td>第2級</td><td>竹林地</td><td>竹類が生育し、鬱閉度が0.2以上の林地。</td></tr>
    <tr class="level-city"><td><code>0303</code></td><td>第2級</td><td>灌木林地</td><td>灌木被覆率が40%以上の林地。灌木沼沢を除く。</td></tr>
    <tr class="level-city"><td><code>0304</code></td><td>第2級</td><td>その他の林地</td><td>疎林地（樹木の鬱閉度が0.1以上0.2未満）、未成林地、伐採跡地、苗圃、種子・苗木の育成保管など林業の生産経営に直接供する国家基準適合施設用地。</td></tr>
  </tbody>
</table>
</div>

### 04 草地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>04</code></td><td>第1級</td><td>草地</td><td>草本植物を主とする土地。高木鬱閉度0.1未満の疎林草地、灌木被覆率40%未満の灌木草地を含む。草本植物が生える湿地を除く。</td></tr>
    <tr class="level-city"><td><code>0401</code></td><td>第2級</td><td>天然牧草地</td><td>天然草本植物を主とし、放牧または採草に使う草地。禁牧措置を実施する草地を含む。</td></tr>
    <tr class="level-city"><td><code>0402</code></td><td>第2級</td><td>人工牧草地</td><td>人工的に牧草を植えた草地。飼草・飼料を植える耕地を除く。</td></tr>
    <tr class="level-city"><td><code>0403</code></td><td>第2級</td><td>その他の草地</td><td>天然牧草地と人工牧草地以外の草地。補充耕地として開発できる土地を除く。</td></tr>
  </tbody>
</table>
</div>

### 05 湿地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>05</code></td><td>第1級</td><td>湿地</td><td>陸地と水域の接する場所で、水位が地表近くまたは地表にあり、浅い水がたまり、自然状態にある土地。</td></tr>
    <tr class="level-city"><td><code>0501</code></td><td>第2級</td><td>森林沼沢</td><td>高木群落を優占とし、鬱閉度0.2以上の淡水沼沢。</td></tr>
    <tr class="level-city"><td><code>0502</code></td><td>第2級</td><td>灌木沼沢</td><td>灌木群落を優占とし、被覆率40%以上の淡水沼沢。</td></tr>
    <tr class="level-city"><td><code>0503</code></td><td>第2級</td><td>沼沢草地</td><td>天然草本植物を主とする沼沢化した低地草甸・高寒草甸。</td></tr>
    <tr class="level-city"><td><code>0504</code></td><td>第2級</td><td>その他の沼沢地</td><td>森林沼沢・灌木沼沢・沼沢草地以外で、地表が常に過湿または薄い水層を持ち、沼生・湿生・水生・塩生植物の一部または全部が生える土地。草本沼沢、蘚苔沼沢、内陸塩沼を含む。</td></tr>
    <tr class="level-city"><td><code>0505</code></td><td>第2級</td><td>沿岸干潟</td><td>沿岸の大潮高潮位と低潮位の間の潮汐浸水帯。海島の干潟を含むが、既に利用されている干潟を除く。</td></tr>
    <tr class="level-city"><td><code>0506</code></td><td>第2級</td><td>内陸干潟</td><td>河川・湖沼の常水位から洪水位まで、季節河川・湖沼の洪水位以下、または貯水池の通常貯水位から洪水位までの干潟。海島の内陸干潟を含むが、既に利用された干潟を除く。</td></tr>
    <tr class="level-city"><td><code>0507</code></td><td>第2級</td><td>マングローブ地</td><td>沿岸にマングローブ植物が生える土地。マングローブ苗圃を含む。</td></tr>
  </tbody>
</table>
</div>

### 06 農業施設建設用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>06</code></td><td>第1級</td><td>農業施設建設用地</td><td>地表の耕作層を破壊し、農業生産と農村生活に供する農村道路、作物栽培施設、家畜・家禽飼育施設、水産養殖施設の建設用地。</td></tr>
    <tr class="level-city"><td><code>0601</code></td><td>第2級</td><td>農村道路</td><td>村落外にあり、南方で幅1.0〜8.0m、北方で2.0〜8.0m、村間・田間の交通に使い、国家道路網（郷道以上）外で農村農業生産を主用途とする道路。農機道を含む。</td></tr>
    <tr><td><code>060101</code></td><td>第3級</td><td>村道用地</td><td>村間・田間の交通に使い農村生活・生産に供する舗装道路（農機道を含む）。村内道路と田間道を除く。</td></tr>
    <tr><td><code>060102</code></td><td>第3級</td><td>田間道</td><td>農業生産と農村生活に供する田間交通用の未舗装道路。</td></tr>
    <tr class="level-city"><td><code>0602</code></td><td>第2級</td><td>施設農用地</td><td>経営型の家畜・家禽飼育の生産施設・付属施設、作物栽培・水産養殖など農産物生産施設・付属施設、施設農業の補助生産施設、乾燥場・穀物果実乾燥施設・穀物農資の一時保管所・大型農機具の一時保管所など大規模穀物生産に必要な付帯施設に直接使う土地。</td></tr>
    <tr><td><code>060201</code></td><td>第3級</td><td>栽培施設建設用地</td><td>工場型作物生産と看守室・農資農機具保管所などのサービス施設、乾燥・選別・包装・鮮度保持保管など生産に直接関係する施設用地。地表を直接使う温室・マルチを除く。</td></tr>
    <tr><td><code>060202</code></td><td>第3級</td><td>畜禽飼育施設建設用地</td><td>経営型の家畜・家禽飼育と、直接関係する畜舎、廃棄物処理、検査検疫施設の土地。屠殺・食肉加工場を除く。</td></tr>
    <tr><td><code>060203</code></td><td>第3級</td><td>水産養殖施設建設用地</td><td>工場型水産養殖と、直接関係する舗装養殖池、看守室、糞尿処理、検査検疫施設の土地。</td></tr>
  </tbody>
</table>
</div>

### 07 居住用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>07</code></td><td>第1級</td><td>居住用地</td><td>都市・農村の住宅用地と、居住生活を支えるコミュニティサービス施設用地。</td></tr>
    <tr class="level-city"><td><code>0701</code></td><td>第2級</td><td>都市住宅用地</td><td>都市の居住機能に供する各種住宅建築と付属施設の土地。</td></tr>
    <tr><td><code>070101</code></td><td>第3級</td><td>一類都市住宅用地</td><td>付帯施設が整い環境が良く、3階以下の住宅を主とする住宅用地。付属道路・緑地・駐車場を含む。</td></tr>
    <tr><td><code>070102</code></td><td>第3級</td><td>二類都市住宅用地</td><td>付帯施設が比較的整い環境が良く、4階以上の住宅を主とする住宅用地。付属道路・緑地・駐車場を含む。</td></tr>
    <tr><td><code>070103</code></td><td>第3級</td><td>三類都市住宅用地</td><td>付帯施設が不足し環境が悪く、改修が必要な粗末な住宅を主とする住宅用地。危険住宅、スラム、仮設住宅と付属道路・緑地・駐車場を含む。</td></tr>
    <tr class="level-city"><td><code>0702</code></td><td>第2級</td><td>都市コミュニティサービス施設用地</td><td>都市の居住生活を支えるコミュニティサービス施設用地。サービスステーション、保育所、地域衛生サービス、文化活動、小規模体育施設、小型スーパー、老人デイケアなどを含む。小中学校と幼稚園を除く。</td></tr>
    <tr class="level-city"><td><code>0703</code></td><td>第2級</td><td>農村宅地</td><td>農村住民が住宅と付属生活施設を建てる土地。住宅と付属建物を含む。</td></tr>
    <tr><td><code>070301</code></td><td>第3級</td><td>一類農村宅地</td><td>農村で戸別住宅を建てる土地。</td></tr>
    <tr><td><code>070302</code></td><td>第3級</td><td>二類農村宅地</td><td>農村で集合住宅を建てる土地。</td></tr>
    <tr class="level-city"><td><code>0704</code></td><td>第2級</td><td>農村コミュニティサービス施設用地</td><td>農村の生産・生活を支えるサービス施設用地。サービスステーション、村民委員会、供銷社、獣医・農機施設、保育所、文化活動室、小規模運動場、多目的ホール、農村店舗、小型スーパー、衛生所、村郵便所、宗祠などを含む。小中学校と幼稚園を除く。</td></tr>
  </tbody>
</table>
</div>

### 08 公共管理・公共サービス用地

<div data-lazy-table="0"></div>

### 09 商業サービス業用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>09</code></td><td>第1級</td><td>商業サービス業用地</td><td>商業、ビジネス・金融、娯楽・レクリエーション施設の土地。農村・都市コミュニティサービス施設用地を除く。</td></tr>
    <tr class="level-city"><td><code>0901</code></td><td>第2級</td><td>商業用地</td><td>小売、卸売市場、飲食店、旅館、公用施設の営業所などサービス業の土地。</td></tr>
    <tr><td><code>090101</code></td><td>第3級</td><td>小売商業用地</td><td>店舗、ショッピングモール、スーパー、衣料品・小商品市場などの土地。</td></tr>
    <tr><td><code>090102</code></td><td>第3級</td><td>卸売市場用地</td><td>卸売を主機能とする市場の土地。</td></tr>
    <tr><td><code>090103</code></td><td>第3級</td><td>飲食用地</td><td>ホテル、飲食店、バーなどの土地。</td></tr>
    <tr><td><code>090104</code></td><td>第3級</td><td>旅館用地</td><td>ホテル、旅館、招待所、サービス型アパート、宿泊機能を持つリゾートなどの土地。</td></tr>
    <tr><td><code>090105</code></td><td>第3級</td><td>公用施設営業所用地</td><td>小売給油・給ガス、充電交換、通信、郵便、給水、ガス、電力、熱供給など公用施設営業所の土地。</td></tr>
    <tr class="level-city"><td><code>0902</code></td><td>第2級</td><td>ビジネス・金融用地</td><td>金融保険、芸術メディア、設計、技術サービス、物流管理センターなどの総合事務所用地。</td></tr>
    <tr class="level-city"><td><code>0903</code></td><td>第2級</td><td>娯楽用地</td><td>劇場、音楽ホール、映画館、ダンスホール、ネットカフェ、緑地率65%未満の大型遊戯施設などの土地。</td></tr>
    <tr class="level-city"><td><code>0904</code></td><td>第2級</td><td>その他商業サービス業用地</td><td>上記以外の商業サービス業用地。ゴルフ練習場、競馬場、観光用ヘリポートなどの一般航空施設、自動車修理、ペット病院、洗車、クリーニング、写真館、美容室、浴場、廃品回収、車両・電子製品・日用品の修理、物流営業所などを含む。</td></tr>
  </tbody>
</table>
</div>

### 10 工鉱用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>10</code></td><td>第1級</td><td>工鉱用地</td><td>工業・鉱業生産に使う土地。</td></tr>
    <tr class="level-city"><td><code>1001</code></td><td>第2級</td><td>工業用地</td><td>工鉱企業の生産工場、設備修理、自用倉庫と付属施設の土地。専用鉄道・埠頭・道路・駐車場、工業生産に必要な研究開発・設計・試験・中間試験の土地を含み、採鉱用地を除く。</td></tr>
    <tr><td><code>100101</code></td><td>第3級</td><td>一類工業用地</td><td>居住・公共環境への干渉、汚染、安全リスクがほぼなく、配置上の特別な制御を要しない工業用地。</td></tr>
    <tr><td><code>100102</code></td><td>第3級</td><td>二類工業用地</td><td>居住・公共環境に一定の干渉、汚染、安全リスクがあり、居住区や公共施設集中地区内に配置できない工業用地。</td></tr>
    <tr><td><code>100103</code></td><td>第3級</td><td>三類工業用地</td><td>居住・公共環境への干渉、汚染、安全リスクが深刻で、防護・隔離措置を要する工業用地。</td></tr>
    <tr class="level-city"><td><code>1002</code></td><td>第2級</td><td>採鉱用地</td><td>採鉱・採石・採砂場、れんが瓦窯などの地上生産用地、捨石・尾鉱の堆積用地。</td></tr>
    <tr class="level-city"><td><code>1003</code></td><td>第2級</td><td>塩田</td><td>自然蒸発で製塩する土地。塩干し場、塩池、付属施設を含む。</td></tr>
  </tbody>
</table>
</div>

### 11 倉庫用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>11</code></td><td>第1級</td><td>倉庫用地</td><td>物資保管、物流倉庫、戦略物資備蓄庫の土地。</td></tr>
    <tr class="level-city"><td><code>1101</code></td><td>第2級</td><td>物流倉庫用地</td><td>国家・省級戦略備蓄庫以外で、都市・鎮・村の物資保管、積替え、配送施設に使う土地。付属施設、道路、駐車場を含む。</td></tr>
    <tr><td><code>110101</code></td><td>第3級</td><td>一類物流倉庫用地</td><td>居住・公共環境への干渉、汚染、安全リスクがほぼなく、配置上の特別な制御を要しない物流倉庫用地。</td></tr>
    <tr><td><code>110102</code></td><td>第3級</td><td>二類物流倉庫用地</td><td>居住・公共環境に一定の干渉、汚染、安全リスクがあり、居住区や公共施設集中地区内に配置できない物流倉庫用地。</td></tr>
    <tr><td><code>110103</code></td><td>第3級</td><td>三類物流倉庫用地</td><td>可燃・爆発性・劇毒など危険物を保管し、防護・隔離措置を要する物流倉庫用地。</td></tr>
    <tr class="level-city"><td><code>1102</code></td><td>第2級</td><td>備蓄庫用地</td><td>国家・省級の穀物、綿花、石油など戦略備蓄庫の土地。</td></tr>
  </tbody>
</table>
</div>

### 12 交通運輸用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>12</code></td><td>第1級</td><td>交通運輸用地</td><td>鉄道、公路、空港、港湾・埠頭、パイプライン、都市鉄道、各種道路、交通ターミナルなどの交通施設と付属施設の土地。他用途地内の付属道路・駐車場を除く。</td></tr>
    <tr class="level-city"><td><code>1201</code></td><td>第2級</td><td>鉄道用地</td><td>鉄道操車場・線路（都市間鉄道を含む）の土地。鉄道旅客・貨物駅などターミナル用地を除く。</td></tr>
    <tr class="level-city"><td><code>1202</code></td><td>第2級</td><td>公路用地</td><td>国道・省道・県道・郷道と付属施設の土地。都市の連続市街地に組み込まれて内部道路として機能する区間、長距離バスターミナルなどを除く。</td></tr>
    <tr class="level-city"><td><code>1203</code></td><td>第2級</td><td>空港用地</td><td>民用および軍民共用空港の土地。飛行場区域・ターミナル区域を含み、障害物制限区域内の他用途地を除く。</td></tr>
    <tr class="level-city"><td><code>1204</code></td><td>第2級</td><td>港湾・埠頭用地</td><td>海港・河港の陸域部分。荷捌き場、貨物埠頭などを含み、旅客ターミナルなどを除く。</td></tr>
    <tr class="level-city"><td><code>1205</code></td><td>第2級</td><td>パイプライン運輸用地</td><td>鉱石・石油・天然ガスを運ぶ地上パイプラインの土地。地下パイプラインの地上管理範囲は実際の地表用途で分類する。</td></tr>
    <tr class="level-city"><td><code>1206</code></td><td>第2級</td><td>都市鉄道交通用地</td><td>独立して占有する都市鉄道交通の地上線路・駅の土地。</td></tr>
    <tr class="level-city"><td><code>1207</code></td><td>第2級</td><td>都市・村道路用地</td><td>都市・鎮・村内の公共道路と街路樹の土地。高速・幹線・補助幹線・支路、専用歩道・非自動車道と交差点を含む。</td></tr>
    <tr class="level-city"><td><code>1208</code></td><td>第2級</td><td>交通ターミナル用地</td><td>交通サービス施設の土地。交通指揮センターや交通警察など行政事務施設を除く。</td></tr>
    <tr><td><code>120801</code></td><td>第3級</td><td>対外交通ターミナル用地</td><td>鉄道旅客・貨物駅、長距離道路旅客駅、港湾旅客ターミナルと付属施設の土地。</td></tr>
    <tr><td><code>120802</code></td><td>第3級</td><td>公共交通ターミナル用地</td><td>都市鉄道車両基地、バス・トロリーバスの始発終着場、駐車・整備場、タクシー施設、フェリー・ロープウェーなどの地上部分と付属施設の土地。</td></tr>
    <tr><td><code>120803</code></td><td>第3級</td><td>公共駐車場用地</td><td>独立して占有する公共駐車場・車庫（充電器付き含む）の土地。他の建設用地に付設されたものを除く。</td></tr>
    <tr class="level-city"><td><code>1209</code></td><td>第2級</td><td>その他交通施設用地</td><td>上記以外の交通施設用地。教習場などを含む。</td></tr>
  </tbody>
</table>
</div>

### 13 公用施設用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>13</code></td><td>第1級</td><td>公用施設用地</td><td>都市・農村および地域の給水、排水、電力、ガス、熱、通信、郵便、放送、環境衛生、消防、水利などの基盤施設用地。</td></tr>
    <tr class="level-city"><td><code>1301</code></td><td>第2級</td><td>給水用地</td><td>取水施設、浄水場、再生水場、加圧ポンプ場、高架水槽などの土地。</td></tr>
    <tr class="level-city"><td><code>1302</code></td><td>第2級</td><td>排水用地</td><td>雨水・汚水ポンプ場、汚水・汚泥処理場と付属構造物の土地。排水水路を除く。</td></tr>
    <tr class="level-city"><td><code>1303</code></td><td>第2級</td><td>電力供給用地</td><td>変電所、開閉所、環状網キャビネットなどの土地。発電所や再生可能エネルギー発電の工業用地を除く。高圧線路の管理範囲は地表の実際用途で分類する。</td></tr>
    <tr class="level-city"><td><code>1304</code></td><td>第2級</td><td>ガス供給用地</td><td>分岐・調圧・ガスゲート・供給・貯配・ガス化・ボンベ充填施設、地上ガス管廊などの土地。ガス製造工場など工業用地を除く。</td></tr>
    <tr class="level-city"><td><code>1305</code></td><td>第2級</td><td>熱供給用地</td><td>集中熱供給所、熱交換所、地域エネルギー所、分散型エネルギー所、地上熱供給管廊などの土地。</td></tr>
    <tr class="level-city"><td><code>1306</code></td><td>第2級</td><td>通信施設用地</td><td>通信鉄塔、基地局、衛星地球局、海底ケーブル陸揚げ局、電話局、マイクロ波局、中継局などの土地。</td></tr>
    <tr class="level-city"><td><code>1307</code></td><td>第2級</td><td>郵便用地</td><td>中央郵便局、郵便支局、郵便処理センターなどの土地。</td></tr>
    <tr class="level-city"><td><code>1308</code></td><td>第2級</td><td>放送テレビ施設用地</td><td>放送・テレビの送信、伝送、監視施設の土地。無線受信・送信区域、放送送信局、中継局、再送信局、監視局を含む。</td></tr>
    <tr class="level-city"><td><code>1309</code></td><td>第2級</td><td>環境衛生用地</td><td>生活ごみ・医療ごみ・有害廃棄物の処理処分、ごみ中継、公衆便所、車両洗浄、衛生車両の駐車・修理施設の土地。</td></tr>
    <tr class="level-city"><td><code>1310</code></td><td>第2級</td><td>消防用地</td><td>消防署、消防通信、指揮訓練センターなどの土地。</td></tr>
    <tr class="level-city"><td><code>1311</code></td><td>第2級</td><td>水利工事施設用地</td><td>閘門、ダム、堤防林道、水力発電所建屋、揚水所など通常水位の岸線より上の人工構造物の土地。防洪堤、防洪拠点、排洪溝を含む。</td></tr>
    <tr class="level-city"><td><code>1312</code></td><td>第2級</td><td>その他公用施設用地</td><td>上記以外の公用施設用地。建設・維持・修理施設を含む。</td></tr>
  </tbody>
</table>
</div>

### 14 緑地・開放空間用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>14</code></td><td>第1級</td><td>緑地・開放空間用地</td><td>都市・鎮・村内の公園緑地、防護緑地、広場など公共開放空間の土地。他の建設用地内の付属緑地を除く。</td></tr>
    <tr class="level-city"><td><code>1401</code></td><td>第2級</td><td>公園緑地</td><td>一般公開され、遊憩を主機能とし、生態・景観・教育・スポーツ・緊急避難機能と一定のサービス施設を備える公園・緑地。総合公園、コミュニティ公園、専門公園、小規模庭園を含む。</td></tr>
    <tr class="level-city"><td><code>1402</code></td><td>第2級</td><td>防護緑地</td><td>衛生、隔離、安全、生態保護の機能を持ち、来訪者の立入りを推奨しない緑地。</td></tr>
    <tr class="level-city"><td><code>1403</code></td><td>第2級</td><td>広場用地</td><td>遊憩、運動、記念、集会、緊急避難を主な機能とする公共活動場。</td></tr>
  </tbody>
</table>
</div>

### 15 特殊用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>15</code></td><td>第1級</td><td>特殊用地</td><td>軍事、外交、宗教、保安、葬祭、文化財・史跡など特殊性を持つ土地。</td></tr>
    <tr class="level-city"><td><code>1501</code></td><td>第2級</td><td>軍事施設用地</td><td>軍事目的に直接使う施設の土地。</td></tr>
    <tr class="level-city"><td><code>1502</code></td><td>第2級</td><td>大使館・領事館用地</td><td>中国駐在外国大使館・領事館、国際機関事務所と付属施設の土地。</td></tr>
    <tr class="level-city"><td><code>1503</code></td><td>第2級</td><td>宗教用地</td><td>宗教活動場所の土地。</td></tr>
    <tr class="level-city"><td><code>1504</code></td><td>第2級</td><td>文化財・史跡用地</td><td>保護価値のある古代遺跡、古建築、古墳、石窟寺、近現代史跡・記念建築などの土地。すでに他用途に使われるものを除く。</td></tr>
    <tr class="level-city"><td><code>1505</code></td><td>第2級</td><td>拘禁・矯正施設用地</td><td>刑務所、拘置所、労働矯正施設、薬物更生施設の範囲内の建設用地。公安局など行政事務施設を除く。</td></tr>
    <tr class="level-city"><td><code>1506</code></td><td>第2級</td><td>葬祭用地</td><td>葬儀場、火葬場、納骨施設、墓園・墓地の土地。</td></tr>
    <tr class="level-city"><td><code>1507</code></td><td>第2級</td><td>その他特殊用地</td><td>上記以外の特殊建設用地。国境口岸、自然保護地などの管理・サービス施設を含む。</td></tr>
  </tbody>
</table>
</div>

### 16 留保用地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>16</code></td><td>第1級</td><td>留保用地</td><td>都市・鎮・村の範囲内で、国土空間計画上の用途がまだ確定せず、計画期間中は開発しないか特定条件でのみ開発する土地。</td></tr>
  </tbody>
</table>
</div>

### 17 陸地水域

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>17</code></td><td>第1級</td><td>陸地水域</td><td>陸域内の河川、湖沼、氷河、常年積雪など天然水域と、貯水池、池塘、水路など人工水域。</td></tr>
    <tr class="level-city"><td><code>1701</code></td><td>第2級</td><td>河流水面</td><td>自然形成または人工掘削河川の常水位岸線間の水面。堤防でせき止めた貯水池区間を除く。</td></tr>
    <tr class="level-city"><td><code>1702</code></td><td>第2級</td><td>湖沼水面</td><td>自然に形成された集水域の常水位岸線に囲まれた水面。</td></tr>
    <tr class="level-city"><td><code>1703</code></td><td>第2級</td><td>貯水池水面</td><td>人工的にせき止めた総設計容量10万m³以上の貯水池の通常貯水位岸線に囲まれた水面。</td></tr>
    <tr class="level-city"><td><code>1704</code></td><td>第2級</td><td>池塘水面</td><td>人工掘削または自然形成で貯水量10万m³未満の池塘の常水位岸線に囲まれた水面。養殖池を含む。</td></tr>
    <tr class="level-city"><td><code>1705</code></td><td>第2級</td><td>溝渠</td><td>南方で幅1.0m以上、北方で2.0m以上の人工水路で、導水・排水・灌漑に使うもの。水路底、堤、付属防護林、小型ポンプ場を含む。</td></tr>
    <tr class="level-city"><td><code>1706</code></td><td>第2級</td><td>氷河・万年雪</td><td>表面が恒常的に氷雪で覆われた土地。</td></tr>
  </tbody>
</table>
</div>

### 18 漁業用海域

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>18</code></td><td>第1級</td><td>漁業用海域</td><td>漁業資源の開発と海洋漁業生産に使う海域・無人島（農林牧業用島を含む）。</td></tr>
    <tr class="level-city"><td><code>1801</code></td><td>第2級</td><td>漁業基盤施設用海域</td><td>漁船の停泊・荷役・避難、重要な種苗の繁殖に使う海域。漁港、桟橋、堤防、養殖工場、看守室、漁港港池・航路、取排水口などの施設が使う海域・無人島を含む。</td></tr>
    <tr class="level-city"><td><code>1802</code></td><td>第2級</td><td>増養殖用海域</td><td>養殖生産、人工魚礁・半潜水式プラットフォーム・養殖船による増養殖に使う海域・無人島。</td></tr>
    <tr class="level-city"><td><code>1803</code></td><td>第2級</td><td>捕獲漁業海域</td><td>適度な捕獲漁業を行う海域。</td></tr>
    <tr class="level-city"><td><code>1804</code></td><td>第2級</td><td>農林牧業用島</td><td>農業・林業・牧業の生産活動に使う無人島。</td></tr>
  </tbody>
</table>
</div>

### 19 工鉱・通信利用海域

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>19</code></td><td>第1級</td><td>工鉱・通信利用海域</td><td>沿海工業生産、工業倉庫、海底ケーブル・パイプライン建設、鉱産・エネルギー開発に使う海域・無人島。</td></tr>
    <tr class="level-city"><td><code>1901</code></td><td>第2級</td><td>工業用海域</td><td>海水総合利用、造船・修理、水産加工、沿海原子力・火力・石油化学など沿海工業に使う海域・無人島。</td></tr>
    <tr class="level-city"><td><code>1902</code></td><td>第2級</td><td>塩田用海域</td><td>製塩に使う海域。塩業埠頭、桟橋・港池、取排水口、貯水池、取排水管、蒸発池、結晶池、塩積場、生産道路などの付属施設を含む。</td></tr>
    <tr class="level-city"><td><code>1903</code></td><td>第2級</td><td>固体鉱産用海域</td><td>海砂など固体鉱産資源を採取する海域・無人島。</td></tr>
    <tr class="level-city"><td><code>1904</code></td><td>第2級</td><td>油ガス用海域</td><td>石油・天然ガス資源を採取する海域・無人島。</td></tr>
    <tr class="level-city"><td><code>1905</code></td><td>第2級</td><td>再生可能エネルギー用海域</td><td>洋上風力、太陽光、潮流、波力などの再生可能エネルギーを利用する海域・無人島。</td></tr>
    <tr class="level-city"><td><code>1906</code></td><td>第2級</td><td>海底ケーブル・パイプライン用海域</td><td>海底通信光・電力ケーブル、送水管など物質を運ぶ管状施設を埋設・架設する海域。</td></tr>
  </tbody>
</table>
</div>

### 20 交通運輸用海域

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>20</code></td><td>第1級</td><td>交通運輸用海域</td><td>港湾、航運、道路・橋梁、空港など交通建設に使う海域・無人島。</td></tr>
    <tr class="level-city"><td><code>2001</code></td><td>第2級</td><td>港湾用海域</td><td>船舶の停泊・荷役・避難・操船に使う海域。港湾埠頭、桟橋、プラットフォーム、港池、堤防、荷捌き場、鉄道・道路の積替え場と付属施設を含む。</td></tr>
    <tr class="level-city"><td><code>2002</code></td><td>第2級</td><td>航運用海域</td><td>船舶の航行、潮待ち、錨泊、合同検査、避難、水上積替えに使う海域。</td></tr>
    <tr class="level-city"><td><code>2003</code></td><td>第2級</td><td>道路・橋梁・トンネル用海域</td><td>陸地・島を結ぶ道路橋梁や海底トンネルの建設に使う海域。跨海橋、沿岸道路、海底トンネルと付属施設を含む。</td></tr>
    <tr class="level-city"><td><code>2004</code></td><td>第2級</td><td>空港用海域</td><td>海上空港と付属施設の建設に使う海域・無人島。</td></tr>
    <tr class="level-city"><td><code>2005</code></td><td>第2級</td><td>その他交通運輸用海域</td><td>港湾、航運、道路・橋梁、海上空港以外の交通運輸用海域。油ガス採取用の連陸・連島道路や桟橋を除く。</td></tr>
  </tbody>
</table>
</div>

### 21 遊憩用海域

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>21</code></td><td>第1級</td><td>遊憩用海域</td><td>沿岸・海上の観光資源を開発し、海上レジャーを行う海域・無人島。</td></tr>
    <tr class="level-city"><td><code>2101</code></td><td>第2級</td><td>景観観光用海域</td><td>沿岸・海上の観光資源を開発する海域・無人島。</td></tr>
    <tr class="level-city"><td><code>2102</code></td><td>第2級</td><td>文化・スポーツ・レジャー用海域</td><td>観光地開発と海上の文化・スポーツ・レジャー施設建設に使う海域。海水浴場、遊園地、遊戯施設を含む。</td></tr>
  </tbody>
</table>
</div>

### 22 特殊利用海域

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>22</code></td><td>第1級</td><td>特殊利用海域</td><td>軍事、科学研究・教育、海洋保護修復・海岸防護、排水・廃棄物投棄、水中文化遺産などに使う海域・無人島。</td></tr>
    <tr class="level-city"><td><code>2201</code></td><td>第2級</td><td>軍事用海域</td><td>軍事施設の建設と軍事活動に使う海域・無人島。</td></tr>
    <tr class="level-city"><td><code>2202</code></td><td>第2級</td><td>科学研究・教育用海域</td><td>科学研究、実験、教育活動に専用する海域・無人島。</td></tr>
    <tr class="level-city"><td><code>2203</code></td><td>第2級</td><td>海洋保護修復・海岸防護工事用海域</td><td>海洋関連自然保護地、海洋生態保護修復工事、海岸防護工事に使う海域。堤防、防潮閘門、船閘、護岸、人工防護林など、波浪・沿岸流や台風・寒波などから沿岸河口の水利・航行安全を守る施設と付属管理施設を含む。</td></tr>
    <tr class="level-city"><td><code>2204</code></td><td>第2級</td><td>排水・投棄用海域</td><td>汚水の排出と廃棄物の投棄に使う海域。</td></tr>
    <tr class="level-city"><td><code>2205</code></td><td>第2級</td><td>水中文化財保護用海域</td><td>各種水中文化財・文化遺産の発掘と保護に使う海域。</td></tr>
    <tr class="level-city"><td><code>2206</code></td><td>第2級</td><td>その他特殊利用海域</td><td>軍事、科学研究・教育、海洋保護修復・海岸防護、排水・投棄、水中文化遺産保護以外の特殊利用海域・島。</td></tr>
  </tbody>
</table>
</div>

### 23 その他の土地

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>23</code></td><td>第1級</td><td>その他の土地</td><td>上記以外の土地。塩性アルカリ地、砂地、裸地、裸岩石礫地など植生の少ない自然荒野、空閑地、後備耕地、田畦を含む。</td></tr>
    <tr class="level-city"><td><code>2301</code></td><td>第2級</td><td>空閑地</td><td>都市・鎮・村内の未利用建設用地。国土調査・監視にのみ使う。</td></tr>
    <tr class="level-city"><td><code>2302</code></td><td>第2級</td><td>後備耕地</td><td>現状が荒草地で、補充耕地として開発できる土地。</td></tr>
    <tr class="level-city"><td><code>2303</code></td><td>第2級</td><td>田畦</td><td>棚田・段畑の耕地にある、保水・斜面保護を主目的とする田畦。南方で幅1.0m以上、北方で2.0m以上。</td></tr>
    <tr class="level-city"><td><code>2304</code></td><td>第2級</td><td>塩性アルカリ地</td><td>表層に塩・アルカリが蓄積し、天然の耐塩性植物が生え、植生被覆率5%以下の土地。沼沢地・沼沢草地を除く。</td></tr>
    <tr class="level-city"><td><code>2305</code></td><td>第2級</td><td>砂地</td><td>表面が砂で覆われ、植生被覆率5%以下の土地。干潟内の砂地を除く。</td></tr>
    <tr class="level-city"><td><code>2306</code></td><td>第2級</td><td>裸地</td><td>表面が土質で植生被覆率5%以下の土地。干潟内の泥地を除く。</td></tr>
    <tr class="level-city"><td><code>2307</code></td><td>第2級</td><td>裸岩石礫地</td><td>表面の岩石・礫の被覆面積が70%以上の土地。干潟内の石浜を除く。</td></tr>
  </tbody>
</table>
</div>

### 24 その他の海域

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>レベル</th><th>名称</th><th>定義（付録A）</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>24</code></td><td>第1級</td><td>その他の海域</td><td>開発を制限すべき、または長期的な発展のため保全すべき海域・無人島。</td></tr>
  </tbody>
</table>
</div>

## 5. 都市・鎮・村および工業・鉱業用地（表2.2）

統計上、都市・農村集落、独立集落、ならびに集落外にある工業・鉱業・国防・景勝地・史跡などの企業・事業単位の用地は、次の表にまとめて集計します（都市・鎮・村の内部でまだ建設されていない土地は、まず表2.1の調査地類に従って調査し、それぞれ所在する都市・建制鎮・村の用地統計に組み入れます）。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>名称</th></tr>
  </thead>
  <tbody>
    <tr><td><code>20</code></td><td>都市・鎮・村・工鉱用地</td></tr>
    <tr><td><code>201</code></td><td>都市用地</td></tr>
    <tr><td><code>202</code></td><td>建制鎮用地</td></tr>
    <tr><td><code>203</code></td><td>村落用地</td></tr>
    <tr><td><code>204</code></td><td>採鉱・塩田用地</td></tr>
    <tr><td><code>205</code></td><td>景勝・特殊用地</td></tr>
  </tbody>
</table>
</div>

ここでの `20` と表2.1の `20 交通運輸用海域` は別々の表に属するため、混同しないでください。

## 6. 地下空間の用途（表2.3）

地下空間の用途は、表2.1のコードの前に **`UG`** を付け、「用地」を削って表します。たとえば地下の都市鉄道交通は `UG1206 都市鉄道交通` と表記します。表2.1にない地下用途は、次の表で補います。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>名称</th></tr>
  </thead>
  <tbody>
    <tr><td><code>UG12</code></td><td>地下交通施設</td></tr>
    <tr><td><code>UG1210</code></td><td>地下歩行者通路</td></tr>
    <tr><td><code>UG13</code></td><td>地下公用施設</td></tr>
    <tr><td><code>UG1314</code></td><td>地下市政管線</td></tr>
    <tr><td><code>UG1315</code></td><td>地下市政共同溝</td></tr>
    <tr><td><code>UG25</code></td><td>地下人民防空施設</td></tr>
    <tr><td><code>UG26</code></td><td>その他地下施設</td></tr>
  </tbody>
</table>
</div>

## 7. 土地管理法の「三大分類」との対応（付録C）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>大分類</th><th>含まれる土地・海域用途クラス</th></tr>
  </thead>
  <tbody>
    <tr><td>農用地</td><td>01 耕地、02 園地、03 林地、04 草地、06 農業施設建設用地（いずれも全ての第2級類を含む）；05 湿地のうち0501 森林沼沢、0502 灌木沼沢、0503 沼沢草地、0507 マングローブ地；17 陸地水域のうち1703 貯水池水面、1704 池塘水面、1705 溝渠；23 その他の土地のうち2302 田畦</td></tr>
    <tr><td>建設用地</td><td>都市・鎮・村・工鉱用地（第5節参照）；12 交通運輸用地のうち1201 鉄道用地、1202 公路用地、1203 空港用地、1204 港湾・埠頭用地、1205 パイプライン運輸用地、1206 都市鉄道交通用地；13 公用施設用地のうち1311 水利工事施設用地</td></tr>
    <tr><td>未利用地</td><td>上記以外のすべての陸域類</td></tr>
  </tbody>
</table>
</div>

> 注：付録Cの原表では「23 その他の土地」の下に「2302 田畦」と記載されていますが、表2.1では田畦のコードは `2303` で、`2302` は後備耕地です。本ページは原表の記載をそのまま再現しています。実際の利用時は表2.1のコードを基準とし、主管部門が公表する訂正情報にも注意してください。

## 8. 湿地保護法との対応（付録D）

湿地保護法が定める湿地には、**05 湿地の全7つの第2級類**、17 陸地水域のうち1701 河流水面、1702 湖沼水面、1703 貯水池水面、1704 池塘水面（養殖池を除く）、1705 溝渠、ならびに浅海域（低潮時の水深が6メートル以下の恒常的な水域）が含まれます。水田、養殖に用いる人工水域と干潟は湿地に含まれません。

## よくある質問 FAQ

<details>
<summary>この分類とGB/T 21010「土地利用現状分類」はどう関係しますか？</summary>

土地・海域用途分類は土地利用現状分類、都市・農村用地分類、海域使用分類を統合したもので、現在は国土調査・国土空間計画・用途管制がすべてこの分類に従います。 GB/T 21010—2017は現在も有効な国家標準です。第三次全国国土調査の作業分類はこの標準を基に作成され、両者の対応は指針付録Fに示されています。 元の標準は次からダウンロードできます [土地利用現状分類 (GB/T 21010—2017)](/downloads/gbt-21010-2017).

</details>

<details>
<summary>2023年正式版と2020年試行版の違いは何ですか？</summary>

正式版は、3年間の試行と、調査・監視、「三区三線」の画定、耕地保護、土地・海域用途の審査承認などの管理上の必要に基づいて改訂され、一部の地類が追加・調整されました（第2級類は試行版の106類から113類になりました）。両版では第3級類の数え方が異なるため、件数を直接比較することはできません。試行版に基づいて作成済みの成果は、正式版と照合してコードを一類ずつ確認してください。

</details>

<details>
<summary>計画図ではどのレベルのクラスを使いますか？</summary>

国土空間総体計画は原則として一級類を使い、二級まで細分できます。空間利用に関わる詳細計画と市・県の専門計画は原則として二級・三級類を使います。

</details>

<details>
<summary>コードを自分でさらに細分化できますか？</summary>

はい。指針2.4節では、必要に応じて実施細則で既存類をさらに細分できます。ただし細分類のコードと名称は指針の細分規則に従い、既存コードと重複してはいけません。

</details>

<details>
<summary>「将来指定のために留保された土地」とは何ですか？</summary>

国土空間計画で定めた都市・鎮・村の範囲内で、計画用途がまだ決まっておらず、計画期間中は開発しないか特定条件でのみ開発する土地です。コードは`16`で、下位類はありません。

</details>

## 9. 出典と参考資料

- 原文：自然資源部『国土空間調査・計画・用途管制用地・海域分類指針』（自然資発〔2023〕234号）、[中国政府ウェブサイトの公布ページ](https://www.gov.cn/zhengce/zhengceku/202311/content_6917279.htm)（中国語）。本ページの表は公式文書から1項目ずつ抽出して整理し、定義は付録Aの文言を逐語的に翻訳しています。差異がある場合は原文を優先してください。
- 関連標準：[第三次全国国土調査技術規程（TD/T 1055—2019）](/downloads/tdt-1055-2019)、[土地利用現状分類（GB/T 21010—2017）](/downloads/gbt-21010-2017)。
- 各地の国土空間総体計画の文書と図集は、[資料ダウンロード](/downloads)で都市名から検索できます。

## 地理コード早見シリーズ

- [行政区画コード全表](/learn/china-admin-division-codes)
- [身分証番号前6桁の地域コード対照](/learn/id-card-region-codes)
- [34の省級行政区一覧](/learn/china-provinces-overview)
- [全国ナンバープレートコード対照表](/learn/china-license-plate-codes)
- [全国電話市外局番表](/learn/china-telephone-area-codes)
- [全国郵便番号表](/learn/china-postal-codes)
- [日本の郵便番号表](/learn/japan-postal-codes)
- [全国空港の3レターコード／4レターコード](/learn/china-airport-codes)
- [世界の国・地域コード（ISO 3166）](/learn/iso-3166-country-codes)
- [中国でよく使われる座標系EPSGコード](/learn/china-epsg-codes)
- [ガウス・クリューゲル帯番号対照表](/learn/gauss-kruger-zone-table)
- [河川の国家標準コード](/learn/china-river-codes)
