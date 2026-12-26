---
slug: china-railway-station-codes
title: 全国鉄道駅の電報略号検索表（3423駅）：駅名 / ピンインコード / 末尾文字の法則
summary: 12306の公式データをもとに整理した全国3,423駅の電報略号の全一覧です。VNP=北京南、BJP=北京、GZQ=広州などの常用コードを含み、電報略号、駅名、ピンイン、都市から即時に検索できます。電報略号とピンインコード、都市コード、TMISコードの違いを整理し、末尾の文字が鉄路局に対応する法則を明らかにし、省別と主要都市別の駅数統計を添えています。
date: 2026-12-15
updated: 2026-12-15
category: Geography Basics
subject: Human Geography
tags: 鉄道駅コード, 電報略号, 12306, 駅3文字コード, ピンインコード, 鉄路局, 交通地理, 地理コーディング
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-15-learn-railway-station-codes-cover.jpg
tableSearch: true
tableSearchPlaceholder: 電報略号、ピンインコード、駅名、都市を入力。例：VNP / 北京南 / beijing
---

> データ更新：**2026-12-15**。駅名リストと電報略号は12306の公式駅データ（3,423駅）によります。省と鉄路局の情報は公開されている駅資料で補完し、カバー率は97.5%です。
>
> 🗺️ 地図版：→ [全国鉄道駅コードマップ](/maps/china-railway-stations)。都市ごとに集約しており、都市をクリックするとすべての駅と電報略号を確認できます。電報略号・駅名・都市での検索に対応しています。

## 一、これは何か

切符を買うときに12306で「北京南」を選ぶと、システムが内部で認識するのは3文字のコード `VNP` です。このコードを**駅電報略号**（Telegraph Code / 電報略号）と呼び、鉄道システムが各駅に付けた**唯一の3文字の記号**です。発券、ダイヤ管理、運転指令、貨物伝票に使われます。

普段目にする次のコードとは別物です。

- **電報略号**：`VNP`、3文字のアルファベット。鉄道内部システムで使い、本記事の主役です。
- **ピンインコード**：`beijingnan`、12306のURLやプログラムで使う駅名のローマ字表記。
- **都市コード**：`0357`、12306が都市に付けた4桁の数字コードで、駅とは別物です。
- **TMISコード**：5桁の数字。初期の鉄道情報システムの駅コードで、現在の公式データには公開されていません。

陥りやすい例：全国には「北京」を名乗る駅がいくつもあります（北京、北京北、北京東、北京南、北京西、北京朝陽……）。電報略号はそれぞれ異なります。**電報を打つときや貨物伝票を書くときに1文字間違えると、貨物は別の駅へ送られてしまいます**。

## 二、よく使う20駅のコード

| 駅 | 電報略号 | ピンインコード | 都市 |
|---|---|---|---|
| 北京 | BJP | beijing | 北京 |
| 北京北 | VAP | beijingbei | 北京 |
| 北京南 | VNP | beijingnan | 北京 |
| 北京西 | BXP | beijingxi | 北京 |
| 上海 | SHH | shanghai | 上海 |
| 上海虹橋 | AOH | shanghaihongqiao | 上海 |
| 広州 | GZQ | guangzhou | 広州 |
| 広州南 | IZQ | guangzhounan | 広州 |
| 深セン | SZQ | shenzhen | 深セン |
| 深セン北 | IOQ | shenzhenbei | 深セン |
| 長沙 | CSQ | changsha | 長沙 |
| 武漢 | WHN | wuhan | 武漢 |
| 成都 | CDW | chengdu | 成都 |
| 重慶北 | CUW | chongqingbei | 重慶 |
| 西安 | XAY | xian | 西安 |
| 杭州東 | HGH | hangzhoudong | 杭州 |
| 南京南 | NKH | nanjingnan | 南京 |
| 鄭州 | ZZF | zhengzhou | 鄭州 |
| ハルビン | HBB | haerbin | ハルビン |
| 昆明 | KMM | kunming | 昆明 |

（上表のコードは12306のデータで照合済みです。3,423駅の完全な一覧は第六節にあります。）

## 三、電報略号の読み方：末尾の文字に鉄路局が隠れている

電報略号はピンインの頭文字を適当に取ったものではありません。多くの駅を眺めると、ひとつの法則が見えてきます。**末尾の文字は所属する鉄路局（旧称・鉄路管理局）に対応することが多い**のです。たとえば北京地区の駅はほぼすべて `P` で終わり（VAP/BJP/VNP/BXP）、広州地区は `Q` で終わり（GZQ/IZQ）、ハルビン地区は `B` で終わります（HBB）。

12306の全データで交差検証すると、この法則はサンプルの多い文字で一致率が85%を超えます。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>末尾の文字</th><th>対応する鉄路局</th><th>駅数</th><th>法則の適合率</th></tr>
  </thead>
  <tbody>
    <tr><td><code>P</code></td><td>北京鉄路局</td><td>214</td><td>100%</td></tr>
    <tr><td><code>Q</code></td><td>広州鉄路（グループ）公司</td><td>207</td><td>100%</td></tr>
    <tr><td><code>H</code></td><td>上海鉄路局</td><td>179</td><td>100%</td></tr>
    <tr><td><code>B</code></td><td>ハルビン鉄路局</td><td>163</td><td>99%</td></tr>
    <tr><td><code>T</code></td><td>瀋陽鉄路局</td><td>144</td><td>99%</td></tr>
    <tr><td><code>J</code></td><td>蘭州鉄路局</td><td>141</td><td>100%</td></tr>
    <tr><td><code>W</code></td><td>成都鉄路局</td><td>125</td><td>100%</td></tr>
    <tr><td><code>K</code></td><td>済南鉄路局</td><td>107</td><td>99%</td></tr>
    <tr><td><code>N</code></td><td>武漢鉄路局</td><td>103</td><td>100%</td></tr>
    <tr><td><code>Y</code></td><td>西安鉄路局</td><td>96</td><td>100%</td></tr>
    <tr><td><code>Z</code></td><td>南寧鉄路局</td><td>95</td><td>100%</td></tr>
    <tr><td><code>V</code></td><td>太原鉄路局</td><td>95</td><td>100%</td></tr>
    <tr><td><code>M</code></td><td>昆明鉄路局</td><td>92</td><td>100%</td></tr>
    <tr><td><code>D</code></td><td>旧錦州鉄路局（瀋陽局）</td><td>82</td><td>98%</td></tr>
    <tr><td><code>F</code></td><td>鄭州鉄路局</td><td>80</td><td>100%</td></tr>
    <tr><td><code>X</code></td><td>旧斉斉哈爾鉄路局（ハルビン局）</td><td>80</td><td>99%</td></tr>
    <tr><td><code>G</code></td><td>南昌鉄路局</td><td>72</td><td>99%</td></tr>
    <tr><td><code>S</code></td><td>旧福州鉄路分局（南昌局）</td><td>59</td><td>98%</td></tr>
    <tr><td><code>R</code></td><td>ウルムチ鉄路局</td><td>52</td><td>100%</td></tr>
    <tr><td><code>C</code></td><td>フフホト鉄路局</td><td>49</td><td>100%</td></tr>
    <tr><td><code>L</code></td><td>旧吉林鉄路局（瀋陽局）</td><td>46</td><td>100%</td></tr>
    <tr><td><code>E</code></td><td>成都鉄路局（旧コード帯）</td><td>44</td><td>100%</td></tr>
    <tr><td><code>O</code></td><td>青蔵鉄路公司</td><td>20</td><td>100%</td></tr>
    <tr><td><code>U</code></td><td>上海鉄路局</td><td>19</td><td>89%</td></tr>
  </tbody>
</table>
</div>

この表の読み方：`VNP`（北京南）の末尾 `P` → 北京鉄路局。`GZQ`（広州）の末尾 `Q` → 広州鉄路（グループ）公司。

**なぜこの法則があるのでしょうか。** 電報略号は初期に鉄路局ごとの区域で編成され、同じ局の駅は同じ末尾の文字を共有し、先頭の2文字で個別の駅を区別していました。その後、鉄路局の分割と合併を何度も経て、末尾の文字は受け継がれ、今の形になりました。したがって末尾の文字が示すのは**歴史的な所属**であり、現在の行政上の帰属ではありません。たとえば `X` は旧斉斉哈爾鉄路局に対応し、今はハルビン局に統合されています。

注意が必要です。**これは公式に公開された規則ではなく**、データから帰納した法則であり、一部の駅（特に新設駅や小規模駅）は従いません。個別の駅を調べるときは、下の全表を基準にしてください。

## 四、全国の駅の分布

省級行政区別に見ると、広東（230駅）、黒竜江（227駅）、河北（195駅）が上位3位です。黒竜江の駅が多いのは、国有林区や開拓区の鉄道支線が密で、多くの小さな町にそれぞれ駅があるためです。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級行政区</th><th>駅数</th></tr>
  </thead>
  <tbody>
    <tr><td>広東省</td><td>広東省</td><td>230</td></tr>
    <tr><td>黒竜江省</td><td>黒竜江省</td><td>227</td></tr>
    <tr><td>河北省</td><td>河北省</td><td>195</td></tr>
    <tr><td>山東省</td><td>山東省</td><td>167</td></tr>
    <tr><td>遼寧省</td><td>遼寧省</td><td>166</td></tr>
    <tr><td>四川省</td><td>四川省</td><td>157</td></tr>
    <tr><td>内モンゴル自治区</td><td>内モンゴル自治区</td><td>154</td></tr>
    <tr><td>山西省</td><td>山西省</td><td>149</td></tr>
    <tr><td>陝西省</td><td>陝西省</td><td>145</td></tr>
    <tr><td>甘粛省</td><td>甘粛省</td><td>140</td></tr>
    <tr><td>河南省</td><td>河南省</td><td>129</td></tr>
    <tr><td>安徽省</td><td>安徽省</td><td>127</td></tr>
    <tr><td>湖南省</td><td>湖南省</td><td>115</td></tr>
    <tr><td>湖北省</td><td>湖北省</td><td>110</td></tr>
    <tr><td>広西チワン族自治区</td><td>広西チワン族自治区</td><td>108</td></tr>
    <tr><td>江蘇省</td><td>江蘇省</td><td>108</td></tr>
    <tr><td>浙江省</td><td>浙江省</td><td>104</td></tr>
    <tr><td>福建省</td><td>福建省</td><td>102</td></tr>
    <tr><td>貴州省</td><td>貴州省</td><td>101</td></tr>
    <tr><td>雲南省</td><td>雲南省</td><td>98</td></tr>
    <tr><td>江西省</td><td>江西省</td><td>95</td></tr>
    <tr><td>吉林省</td><td>吉林省</td><td>93</td></tr>
    <tr><td>未記載</td><td>未記載</td><td>85</td></tr>
    <tr><td>新疆ウイグル自治区</td><td>新疆ウイグル自治区</td><td>66</td></tr>
    <tr><td>北京市</td><td>北京市</td><td>64</td></tr>
    <tr><td>重慶市</td><td>重慶市</td><td>49</td></tr>
    <tr><td>寧夏回族自治区</td><td>寧夏回族自治区</td><td>46</td></tr>
    <tr><td>海南省</td><td>海南省</td><td>29</td></tr>
    <tr><td>天津市</td><td>天津市</td><td>21</td></tr>
    <tr><td>青海省</td><td>青海省</td><td>17</td></tr>
    <tr><td>上海市</td><td>上海市</td><td>14</td></tr>
    <tr><td>西蔵自治区</td><td>西蔵自治区</td><td>11</td></tr>
    <tr><td>香港特別行政区</td><td>香港特別行政区</td><td>1</td></tr>
    <tr><td></td><td>合計</td><td>3,423</td></tr>
  </tbody>
</table>
</div>

都市別に見ると、北京が65駅で大きくリードし（各方面の旅客駅、貨物駅、乗降所を含む）、ハルビンが58駅で続きます。鉄道の結節点都市に「駅が多い」現象は、電報略号が都市ではなく駅単位で正確でなければならない理由でもあります。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>都市</th><th>駅数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>北京</code></td><td>北京</td><td>65</td></tr>
    <tr><td><code>ハルビン</code></td><td>ハルビン</td><td>58</td></tr>
    <tr><td><code>広州</code></td><td>広州</td><td>45</td></tr>
    <tr><td><code>承徳</code></td><td>承徳</td><td>43</td></tr>
    <tr><td><code>成都</code></td><td>成都</td><td>38</td></tr>
    <tr><td><code>フルンボイル</code></td><td>フルンボイル</td><td>37</td></tr>
    <tr><td><code>六盤水</code></td><td>六盤水</td><td>32</td></tr>
    <tr><td><code>牡丹江</code></td><td>牡丹江</td><td>31</td></tr>
    <tr><td><code>保定</code></td><td>保定</td><td>29</td></tr>
    <tr><td><code>蘭州</code></td><td>蘭州</td><td>28</td></tr>
    <tr><td><code>東莞</code></td><td>東莞</td><td>28</td></tr>
    <tr><td><code>斉斉哈爾</code></td><td>斉斉哈爾</td><td>27</td></tr>
    <tr><td><code>貴陽</code></td><td>貴陽</td><td>26</td></tr>
    <tr><td><code>大連</code></td><td>大連</td><td>25</td></tr>
    <tr><td><code>曲靖</code></td><td>曲靖</td><td>25</td></tr>
    <tr><td><code>忻州</code></td><td>忻州</td><td>25</td></tr>
    <tr><td><code>天津</code></td><td>天津</td><td>24</td></tr>
    <tr><td><code>邯鄲</code></td><td>邯鄲</td><td>24</td></tr>
    <tr><td><code>伊春</code></td><td>伊春</td><td>22</td></tr>
    <tr><td><code>瀋陽</code></td><td>瀋陽</td><td>21</td></tr>
  </tbody>
</table>
</div>

## 五、身分証・行政区画コードとの違い

| 比較項目 | 駅電報略号 | 行政区画コード | 身分証の先頭6桁 |
|---|---|---|---|
| 形式 | 3文字のアルファベット（`VNP`） | 6桁の数字（`110101`） | 6桁の数字（住所コード） |
| 識別対象 | 1つの鉄道駅 | 1つの県級行政区 | 初めて交付されたときの戸籍地 |
| 一意性 | 1駅1コード、同じ都市の複数駅は別コード | 1県1コード | 1人1コード、先頭6桁は重複し得る |
| 主管 | 中国国家鉄路集団 | 民政部 | 公安部 |

3つに直接の対応関係はありません。駅は行政区画の調整後も旧電報略号を使い続けることがあります（地名が変わっても、駅名と電報略号は変わらないなど）。地域から駅を調べたいときは本ページの都市列を使い、コードから行政区を調べたいときは[行政区画コード全一覧](/learn/china-admin-division-codes)をご覧ください。

## 六、全国駅電報略号全表（3,423条）

電報略号のアルファベット順に並んでいます。検索ボックスは電報略号、ピンインコード、駅名、都市に即時対応し、たとえば `VNP` や `北京南` と入力すれば絞り込めます。

<div data-lazy-table="0"></div>

## よくある質問 FAQ

<details>
<summary>Q: 電報略号と駅コードは同じものですか？</summary>

完全には同じではありません。鉄道システムには3種類のコードが併存しました。3文字の**電報略号**（本ページで収録、現在も発券とダイヤ管理システムで使用）、5桁の **TMIS駅コード**（初期の情報システムで使用、現在は公式に公開されていません）、そして12306内部の都市コード（4桁、駅ではなく都市を識別）です。日常的に「駅コード」と言うときは、多くは電報略号を指します。

</details>

<details>
<summary>Q: なぜ北京には電報略号の異なる駅がこんなに多いのですか？</summary>

電報略号が識別するのは**個別の駅**であり、都市ではありません。北京には北京駅（BJP）、北京北（VAP）、北京南（VNP）、北京西（BXP）、北京朝陽（IFP）、北京大興（IPP）などがあり、それぞれ独立した輸送単位です。発券とダイヤ管理で区別する必要があります。ですからコードを調べるときは、必ず駅名をすべて書いてください。

</details>

<details>
<summary>Q: 末尾の文字が鉄路局に対応する法則は信頼できますか？</summary>

ほとんどの古い駅では信頼できます（データ検証の一致率は85%超）。ただしこれはデータから帰納した法則で、公式の規則ではありません。鉄路局は何度も分割・合併しており、末尾の文字が示すのは歴史的な所属です。新設駅や小規模駅は従わないこともあります。個別の駅は全表を基準にしてください。

</details>

<details>
<summary>Q: このデータはどれくらい新しいですか？</summary>

駅名リストと電報略号は12306の公式駅データで、2026-12-15時点で取得した3,423駅です。省と鉄路局の情報は公開されている駅資料（2021年版）によるもので、カバー率は約97.5%です。照合できなかった少数の新駅は「—」としています。駅の座標も公開資料に基づき、地図での位置表示の参考用です。

</details>

<details>
<summary>Q: 電報略号は自分で作れますか？</summary>

できません。電報略号は鉄道主管部門が統一して作成・維持するもので、運転と貨物伝票の法定の識別子です。本ページのデータは検索と学習のためのもので、実際の鉄道業務には使えません。

</details>

## 七、データ出典

- 駅名リストと電報略号：12306の公式駅データ `station_name.js`、2026-12-15取得、全3,423駅。
- 省、鉄路局、座標：TrainVisのオープンソース駅情報データセット（12306とmoerailをもとに整理、2021年）、および本プロジェクトの最近傍都市座標表。
- 末尾の文字の法則：本ページの全データから帰納したもので、公式の規則ではありません。一致率を付記しています。

## 地理コーディング早見シリーズ

- [行政区画コード全一覧](/learn/china-admin-division-codes)
- [身分証の先頭6桁地域コード対照](/learn/id-card-region-codes)
- [34の省級行政区一覧](/learn/china-provinces-overview)
- [全国ナンバープレートコード対照表](/learn/china-license-plate-codes)
- [全国電話市外局番表](/learn/china-telephone-area-codes)
- [全国郵便番号表](/learn/china-postal-codes)
- [日本郵便番号表](/learn/japan-postal-codes)
- [全国空港3文字コード / 4文字コード](/learn/china-airport-codes)
- [世界の国・地域コード（ISO 3166）](/learn/iso-3166-country-codes)
- [中国でよく使う座標系 EPSG コード](/learn/china-epsg-codes)
- [ガウス・クリューゲル帯番号対照](/learn/gauss-kruger-zone-table)
- [用地・用海分類コード表](/learn/land-sea-use-classification-codes)
- [河川の国家標準コード](/learn/china-river-codes)
