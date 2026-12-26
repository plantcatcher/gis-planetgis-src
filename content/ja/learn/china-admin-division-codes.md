---
slug: china-admin-division-codes
title: "行政区画コード検索（2025–2026最新）：全国省・市・県の6桁コード全表"
summary: 全国の県級以上の行政区画6桁コードの全表（3214件、2026年現在）。GB/T 2260と民政部の最新公表データに基づいて整理し、コードまたは名称で即時に検索できます。先頭2桁が省、中間2桁が地級、後ろ2桁が県級という符号化規則を解説し、省別の地級・県級数の統計、2016年以降のコード変更対照、GISデータでの結合方法を添えます。
date: 2026-09-20
updated: 2026-11-15
category: Geography Basics
subject: Human Geography
tags: 行政区画コード, GB/T 2260, 身分証の先頭6桁, 地理コーディング, GISデータ, 都市コード, 民政部
tableSearch: true
tableSearchPlaceholder: "コードまたは地名を入力。例：440300 / Shenzhen / Nanshan"
---

> データ更新：**2026-11-15**。現行コードは民政部 / 国家地名情報ライブラリが公表した**2025年の県級以上の行政区画コード**（2025年12月31日現在）をベースに、2026年に公表された新設の岑嶺県、草湖市を加えています。ページ上部の検索ボックスはコードや名称で即時に絞り込み、たとえば `440300` や `Shenzhen` を入力できます。
>
> 🗺️ 同じコード表の地図版：→ [行政区画コードマップ](/maps/cn-adcode)。地級市をクリックすると管轄下の県級コードを確認でき、コードや地名での検索にも対応しています。

## 一、これは何か

「行政区画コード」は、国家が省級・地級・県級の各行政区に付けた**唯一の6桁の数字の記号**です。符号化規則は国家標準 **GB/T 2260「中華人民共和国行政区画コード」**に由来し、具体的なコードは民政部が毎年更新して公表します。

用途は多くあります。
- **身分証番号の先頭6桁**は、初めて身分証を交付されたときの戸籍所在地である県級行政区のコードです。詳しくは[身分証の先頭6桁地域コード対照（歴年の旧コードを含む）](/learn/id-card-region-codes)をご覧ください。
- 統計年鑑、国勢調査、行政システムはどれも地区の主キーとしてこれを使います。
- GISでExcelの統計表と行政区画のベクターデータを結合するとき、最も確実なフィールドはこれで、地名で照合するよりはるかに信頼できます。地名は重複します（全国に「朝陽区」「鼓楼区」がいくつもあります）が、コードは重複しません。

## 二、6桁コードの読み方

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>位置</th><th>意味</th><th>取り得る値の規則</th><th>例</th></tr>
  </thead>
  <tbody>
    <tr><td>第1–2位</td><td>省級行政区</td><td>大区ごとに区分：1 華北、2 東北、3 華東、4 中南、5 西南、6 西北。71 台湾、81 香港、82 マカオ</td><td><code>44</code> 広東省</td></tr>
    <tr><td>第3–4位</td><td>地級行政区</td><td>01–20、51–70は通常地級市。21–50は地区、自治州、盟。90は省（自治区）直轄の県級行政区画</td><td><code>4403</code> 深セン市</td></tr>
    <tr><td>第5–6位</td><td>県級行政区</td><td>01–20は通常市轄区。21–80は県、自治県、旗など。81–99は県級市</td><td><code>440304</code> 福田区</td></tr>
  </tbody>
</table>
</div>

読み方の合言葉：**`0000` で終われば省、`00` で終われば地級、それ以外は県級**。たとえば `440300` 深セン市 = `44` 広東 + `03` 深セン + `00`、`440304` 福田区 = `44` + `03` + `04`。

つまずきやすい点：
- **直轄市には地級の層がありません**。北京、天津、上海、重慶の区・県は省級の直下にあり、コードの第3–4位は `01`（市轄区）または `02`（県、現在は重慶にのみ残る）です。
- **省直轄の県級行政区画は `90`** を使います。湖北省の仙桃 `429004`、河南省の済源 `419001`、新疆生産建設兵団の各市 `6590xx` などで、どの地級市にも属しません。
- **取り得る値の規則には例外があります**。重慶の区はすでに `500157`（両江新区）まで並び、01–20の範囲を超えています。種類は名称と民政部の公表で判断し、数字だけを見ないでください。
- **民政部のコード表は「市轄区」のプレースホルダーコード**（`110100` など）を載せておらず、本表も収録していません。一部の古いデータや統計用コードには現れます。

## 三、全国の県級以上行政区画の統計

今回の更新時点で、全国には**34の省級、333の地級、2847の県級**行政区画単位があります（本表は合わせて3214コードを収録）。
- 地級：293の地級市、7の地区、30の自治州、3の盟。
- 県級：976の市轄区、398の県級市、1302の県、117の自治県、49の旗、3の自治旗、1の特区、1の林区。

<div data-lazy-table="0"></div>

## 四、現行コード全表（省級行政区順）

表の列は **コード / 省級 / 地級 / 県級** です。省級の行は太字、地級の行はやや太字、直轄市の区・県は「地級」列に「（直轄）」と表示します。

### 北京市（110000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級</th><th>地級</th><th>県級</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>110000</code></td><td>北京市</td><td></td><td></td></tr>
    <tr><td><code>110101</code></td><td>北京市</td><td>（直轄）</td><td>東城区</td></tr>
    <tr><td><code>110102</code></td><td>北京市</td><td>（直轄）</td><td>西城区</td></tr>
    <tr><td><code>110105</code></td><td>北京市</td><td>（直轄）</td><td>朝陽区</td></tr>
    <tr><td><code>110106</code></td><td>北京市</td><td>（直轄）</td><td>豊台区</td></tr>
    <tr><td><code>110107</code></td><td>北京市</td><td>（直轄）</td><td>石景山区</td></tr>
    <tr><td><code>110108</code></td><td>北京市</td><td>（直轄）</td><td>海淀区</td></tr>
    <tr><td><code>110109</code></td><td>北京市</td><td>（直轄）</td><td>門頭溝区</td></tr>
    <tr><td><code>110111</code></td><td>北京市</td><td>（直轄）</td><td>房山区</td></tr>
    <tr><td><code>110112</code></td><td>北京市</td><td>（直轄）</td><td>通州区</td></tr>
    <tr><td><code>110113</code></td><td>北京市</td><td>（直轄）</td><td>順義区</td></tr>
    <tr><td><code>110114</code></td><td>北京市</td><td>（直轄）</td><td>昌平区</td></tr>
    <tr><td><code>110115</code></td><td>北京市</td><td>（直轄）</td><td>大興区</td></tr>
    <tr><td><code>110116</code></td><td>北京市</td><td>（直轄）</td><td>懐柔区</td></tr>
    <tr><td><code>110117</code></td><td>北京市</td><td>（直轄）</td><td>平谷区</td></tr>
    <tr><td><code>110118</code></td><td>北京市</td><td>（直轄）</td><td>密雲区</td></tr>
    <tr><td><code>110119</code></td><td>北京市</td><td>（直轄）</td><td>延慶区</td></tr>
  </tbody>
</table>
</div>

### 天津市（120000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級</th><th>地級</th><th>県級</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>120000</code></td><td>天津市</td><td></td><td></td></tr>
    <tr><td><code>120101</code></td><td>天津市</td><td>（直轄）</td><td>和平区</td></tr>
    <tr><td><code>120102</code></td><td>天津市</td><td>（直轄）</td><td>河東区</td></tr>
    <tr><td><code>120103</code></td><td>天津市</td><td>（直轄）</td><td>河西区</td></tr>
    <tr><td><code>120104</code></td><td>天津市</td><td>（直轄）</td><td>南開区</td></tr>
    <tr><td><code>120105</code></td><td>天津市</td><td>（直轄）</td><td>河北区</td></tr>
    <tr><td><code>120106</code></td><td>天津市</td><td>（直轄）</td><td>紅橋区</td></tr>
    <tr><td><code>120110</code></td><td>天津市</td><td>（直轄）</td><td>東麗区</td></tr>
    <tr><td><code>120111</code></td><td>天津市</td><td>（直轄）</td><td>西青区</td></tr>
    <tr><td><code>120112</code></td><td>天津市</td><td>（直轄）</td><td>津南区</td></tr>
    <tr><td><code>120113</code></td><td>天津市</td><td>（直轄）</td><td>北辰区</td></tr>
    <tr><td><code>120114</code></td><td>天津市</td><td>（直轄）</td><td>武清区</td></tr>
    <tr><td><code>120115</code></td><td>天津市</td><td>（直轄）</td><td>宝坻区</td></tr>
    <tr><td><code>120116</code></td><td>天津市</td><td>（直轄）</td><td>浜海新区</td></tr>
    <tr><td><code>120117</code></td><td>天津市</td><td>（直轄）</td><td>寧河区</td></tr>
    <tr><td><code>120118</code></td><td>天津市</td><td>（直轄）</td><td>静海区</td></tr>
    <tr><td><code>120119</code></td><td>天津市</td><td>（直轄）</td><td>薊州区</td></tr>
  </tbody>
</table>
</div>

### 河北省（130000）

<div data-lazy-table="1"></div>

### 山西省（140000）

<div data-lazy-table="2"></div>

### 内モンゴル自治区（150000）

<div data-lazy-table="3"></div>

### 遼寧省（210000）

<div data-lazy-table="4"></div>

### 吉林省（220000）

<div data-lazy-table="5"></div>

### 黒竜江省（230000）

<div data-lazy-table="6"></div>

### 上海市（310000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級</th><th>地級</th><th>県級</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>310000</code></td><td>上海市</td><td></td><td></td></tr>
    <tr><td><code>310101</code></td><td>上海市</td><td>（直轄）</td><td>黄浦区</td></tr>
    <tr><td><code>310104</code></td><td>上海市</td><td>（直轄）</td><td>徐匯区</td></tr>
    <tr><td><code>310105</code></td><td>上海市</td><td>（直轄）</td><td>長寧区</td></tr>
    <tr><td><code>310106</code></td><td>上海市</td><td>（直轄）</td><td>静安区</td></tr>
    <tr><td><code>310107</code></td><td>上海市</td><td>（直轄）</td><td>普陀区</td></tr>
    <tr><td><code>310109</code></td><td>上海市</td><td>（直轄）</td><td>虹口区</td></tr>
    <tr><td><code>310110</code></td><td>上海市</td><td>（直轄）</td><td>楊浦区</td></tr>
    <tr><td><code>310112</code></td><td>上海市</td><td>（直轄）</td><td>閔行区</td></tr>
    <tr><td><code>310113</code></td><td>上海市</td><td>（直轄）</td><td>宝山区</td></tr>
    <tr><td><code>310114</code></td><td>上海市</td><td>（直轄）</td><td>嘉定区</td></tr>
    <tr><td><code>310115</code></td><td>上海市</td><td>（直轄）</td><td>浦東新区</td></tr>
    <tr><td><code>310116</code></td><td>上海市</td><td>（直轄）</td><td>金山区</td></tr>
    <tr><td><code>310117</code></td><td>上海市</td><td>（直轄）</td><td>松江区</td></tr>
    <tr><td><code>310118</code></td><td>上海市</td><td>（直轄）</td><td>青浦区</td></tr>
    <tr><td><code>310120</code></td><td>上海市</td><td>（直轄）</td><td>奉賢区</td></tr>
    <tr><td><code>310151</code></td><td>上海市</td><td>（直轄）</td><td>崇明区</td></tr>
  </tbody>
</table>
</div>

### 江蘇省（320000）

<div data-lazy-table="7"></div>

### 浙江省（330000）

<div data-lazy-table="8"></div>

### 安徽省（340000）

<div data-lazy-table="9"></div>

### 福建省（350000）

<div data-lazy-table="10"></div>

### 江西省（360000）

<div data-lazy-table="11"></div>

### 山東省（370000）

<div data-lazy-table="12"></div>

### 河南省（410000）

<div data-lazy-table="13"></div>

### 湖北省（420000）

<div data-lazy-table="14"></div>

### 湖南省（430000）

<div data-lazy-table="15"></div>

### 広東省（440000）

<div data-lazy-table="16"></div>

### 広西チワン族自治区（450000）

<div data-lazy-table="17"></div>

### 海南省（460000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級</th><th>地級</th><th>県級</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>460000</code></td><td>海南省</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>460100</code></td><td>海南省</td><td>海口市</td><td></td></tr>
    <tr><td><code>460105</code></td><td>海南省</td><td>海口市</td><td>秀英区</td></tr>
    <tr><td><code>460106</code></td><td>海南省</td><td>海口市</td><td>龍華区</td></tr>
    <tr><td><code>460107</code></td><td>海南省</td><td>海口市</td><td>瓊山区</td></tr>
    <tr><td><code>460108</code></td><td>海南省</td><td>海口市</td><td>美蘭区</td></tr>
    <tr class="level-city"><td><code>460200</code></td><td>海南省</td><td>三亜市</td><td></td></tr>
    <tr><td><code>460202</code></td><td>海南省</td><td>三亜市</td><td>海棠区</td></tr>
    <tr><td><code>460203</code></td><td>海南省</td><td>三亜市</td><td>吉陽区</td></tr>
    <tr><td><code>460204</code></td><td>海南省</td><td>三亜市</td><td>天涯区</td></tr>
    <tr><td><code>460205</code></td><td>海南省</td><td>三亜市</td><td>崖州区</td></tr>
    <tr class="level-city"><td><code>460300</code></td><td>海南省</td><td>三沙市</td><td></td></tr>
    <tr><td><code>460302</code></td><td>海南省</td><td>三沙市</td><td>西沙区</td></tr>
    <tr><td><code>460303</code></td><td>海南省</td><td>三沙市</td><td>南沙区</td></tr>
    <tr class="level-city"><td><code>460400</code></td><td>海南省</td><td>儋州市</td><td></td></tr>
    <tr><td><code>469001</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>五指山市</td></tr>
    <tr><td><code>469002</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>瓊海市</td></tr>
    <tr><td><code>469005</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>文昌市</td></tr>
    <tr><td><code>469006</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>万寧市</td></tr>
    <tr><td><code>469007</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>東方市</td></tr>
    <tr><td><code>469021</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>定安県</td></tr>
    <tr><td><code>469022</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>屯昌県</td></tr>
    <tr><td><code>469023</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>澄邁県</td></tr>
    <tr><td><code>469024</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>臨高県</td></tr>
    <tr><td><code>469025</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>白沙リー族自治県</td></tr>
    <tr><td><code>469026</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>昌江リー族自治県</td></tr>
    <tr><td><code>469027</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>楽東リー族自治県</td></tr>
    <tr><td><code>469028</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>陵水リー族自治県</td></tr>
    <tr><td><code>469029</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>保亭リー族ミャオ族自治県</td></tr>
    <tr><td><code>469030</code></td><td>海南省</td><td>省直轄県級行政区画</td><td>瓊中リー族ミャオ族自治県</td></tr>
  </tbody>
</table>
</div>

### 重慶市（500000）

<div data-lazy-table="18"></div>

### 四川省（510000）

<div data-lazy-table="19"></div>

### 貴州省（520000）

<div data-lazy-table="20"></div>

### 雲南省（530000）

<div data-lazy-table="21"></div>

### 西蔵自治区（540000）

<div data-lazy-table="22"></div>

### 陝西省（610000）

<div data-lazy-table="23"></div>

### 甘粛省（620000）

<div data-lazy-table="24"></div>

### 青海省（630000）

<div data-lazy-table="25"></div>

### 寧夏回族自治区（640000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級</th><th>地級</th><th>県級</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>640000</code></td><td>寧夏回族自治区</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>640100</code></td><td>寧夏回族自治区</td><td>銀川市</td><td></td></tr>
    <tr><td><code>640104</code></td><td>寧夏回族自治区</td><td>銀川市</td><td>興慶区</td></tr>
    <tr><td><code>640105</code></td><td>寧夏回族自治区</td><td>銀川市</td><td>西夏区</td></tr>
    <tr><td><code>640106</code></td><td>寧夏回族自治区</td><td>銀川市</td><td>金鳳区</td></tr>
    <tr><td><code>640121</code></td><td>寧夏回族自治区</td><td>銀川市</td><td>永寧県</td></tr>
    <tr><td><code>640122</code></td><td>寧夏回族自治区</td><td>銀川市</td><td>賀蘭県</td></tr>
    <tr><td><code>640181</code></td><td>寧夏回族自治区</td><td>銀川市</td><td>霊武市</td></tr>
    <tr class="level-city"><td><code>640200</code></td><td>寧夏回族自治区</td><td>石嘴山市</td><td></td></tr>
    <tr><td><code>640202</code></td><td>寧夏回族自治区</td><td>石嘴山市</td><td>大武口区</td></tr>
    <tr><td><code>640205</code></td><td>寧夏回族自治区</td><td>石嘴山市</td><td>恵農区</td></tr>
    <tr><td><code>640221</code></td><td>寧夏回族自治区</td><td>石嘴山市</td><td>平羅県</td></tr>
    <tr class="level-city"><td><code>640300</code></td><td>寧夏回族自治区</td><td>呉忠市</td><td></td></tr>
    <tr><td><code>640302</code></td><td>寧夏回族自治区</td><td>呉忠市</td><td>利通区</td></tr>
    <tr><td><code>640303</code></td><td>寧夏回族自治区</td><td>呉忠市</td><td>紅寺堡区</td></tr>
    <tr><td><code>640323</code></td><td>寧夏回族自治区</td><td>呉忠市</td><td>塩池県</td></tr>
    <tr><td><code>640324</code></td><td>寧夏回族自治区</td><td>呉忠市</td><td>同心県</td></tr>
    <tr><td><code>640381</code></td><td>寧夏回族自治区</td><td>呉忠市</td><td>青銅峡市</td></tr>
    <tr class="level-city"><td><code>640400</code></td><td>寧夏回族自治区</td><td>固原市</td><td></td></tr>
    <tr><td><code>640402</code></td><td>寧夏回族自治区</td><td>固原市</td><td>原州区</td></tr>
    <tr><td><code>640422</code></td><td>寧夏回族自治区</td><td>固原市</td><td>西吉県</td></tr>
    <tr><td><code>640423</code></td><td>寧夏回族自治区</td><td>固原市</td><td>隆徳県</td></tr>
    <tr><td><code>640424</code></td><td>寧夏回族自治区</td><td>固原市</td><td>涇源県</td></tr>
    <tr><td><code>640425</code></td><td>寧夏回族自治区</td><td>固原市</td><td>彭陽県</td></tr>
    <tr class="level-city"><td><code>640500</code></td><td>寧夏回族自治区</td><td>中衛市</td><td></td></tr>
    <tr><td><code>640502</code></td><td>寧夏回族自治区</td><td>中衛市</td><td>沙坡頭区</td></tr>
    <tr><td><code>640521</code></td><td>寧夏回族自治区</td><td>中衛市</td><td>中寧県</td></tr>
    <tr><td><code>640522</code></td><td>寧夏回族自治区</td><td>中衛市</td><td>海原県</td></tr>
  </tbody>
</table>
</div>

### 新疆ウイグル自治区（650000）

<div data-lazy-table="26"></div>

### 台湾省（710000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級</th><th>地級</th><th>県級</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>710000</code></td><td>台湾省</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

### 香港特別行政区（810000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級</th><th>地級</th><th>県級</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>810000</code></td><td>香港特別行政区</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

### マカオ特別行政区（820000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>コード</th><th>省級</th><th>地級</th><th>県級</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>820000</code></td><td>マカオ特別行政区</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

## 五、近年のコード変更（2016年以降）

区画調整の後、旧コードは停止され、管轄範囲は新しいコードに併合されます。下表は2016年以降に停止または改称された184件の記録と、2026年に新設されたコードを一覧にし、古いデータの照合に役立てます。1981年以降の**完全な履歴コード**は[身分証の先頭6桁地域コード対照](/learn/id-card-region-codes)をご覧ください。

<div data-lazy-table="27"></div>

## 六、GISでの使い方

1. **統計表をベクターに結合**：コード列を**テキスト型**に統一してから結合（Join）してください。そうしないとExcelが `110101` を数値として扱い、ソフトウェアによっては `110101.0` に補完します。
2. **上位だけを取る**：県級コードの先頭4桁に `00` を補えば地級コード、先頭2桁に `0000` を補えば省級コードになり、階層集計にそのまま使えます。
3. **古いデータは版を合わせる**：2016年のデータを2025年のコードで結合すると、百件以上が一致しません。まず第五節の変更表で旧コードを新コードに対応づけてから結合してください。
4. 対応するベクターデータが必要な場合は、[全国行政区画ベクターポイントデータ（省 / 市 / 県 / 郷の4級）](/downloads/xzqh-point)をダウンロードするか、[行政区画境界ダウンロードツール](/tools/boundary)で境界を直接取得できます。
5. **調べながら位置を見る**：同じコード表の地図版は[行政区画コードマップ](/maps/cn-adcode)にあります。地級市をクリックすると管轄する県級の境界が展開され、コードや地名を検索すると該当位置へ直接移動します。

## よくある質問 FAQ

<details>
<summary>Q: 行政区画コードは郵便番号や市外局番と同じものですか？</summary>

いいえ。行政区画コードは6桁の数字で、民政部がGB/T 2260に従って編成します。郵便番号も6桁ですが、郵政部門が配達網に従って編成しており、両者の数字は一致しません。市外局番は3–4桁で、工信部が電気通信網に従って編成しています。[全国電話市外局番表](/learn/china-telephone-area-codes)をご覧ください。

</details>

<details>
<summary>Q: 身分証の先頭6桁に対応する地区が見つからないのは、番号がおかしいからですか？</summary>

多くの場合、そうではありません。身分証の住所コードは**初めて交付されたとき**の県級コードで、その後の区画調整でも番号は書き換えられません。そのため多くの古い身分証は停止された旧コードを使っています。[身分証の先頭6桁地域コード対照](/learn/id-card-region-codes)で1981年以降の履歴コードを調べてください。

</details>

<details>
<summary>Q: 行政区画コードはどのくらいの頻度で更新されますか？</summary>

民政部は毎年、県級以上の行政区画コードを公表します。区画が調整されると（県が区になる、新たな県が設けられる、地級市が改称されるなど）、対応するコードが新設または停止されます。データを結合するときは、どの年のコードを使っているかを必ず確認してください。

</details>

<details>
<summary>Q: 統計用区画コードが12桁なのはなぜですか？</summary>

国家統計局の「統計用区画・都市農村区分コード」は、6桁の行政区画コードの後ろに郷級3桁、村級3桁を加えた12桁で、国勢調査や標本調査に使います。先頭6桁は民政部の県級コードとほぼ一致しますが、一部の開発区や新区などの統計単位は個別に符号化されます。

</details>

<details>
<summary>Q: 台湾、香港、マカオには下位コードがありますか？</summary>

民政部が公表した県級以上のコード表では、台湾省（`710000`）、香港特別行政区（`810000`）、マカオ特別行政区（`820000`）は省級コードのみが載り、下位コードはありません。本表もそれに合わせています。

</details>

## 七、データ出典と注記

- **現行コード**：民政部「中華人民共和国県級以上行政区画コード」および国家地名情報ライブラリ2025年版。オープンデータセット [yescallop/areacodes](https://github.com/yescallop/areacodes)（CC0）から整理しました。2026年に新設された岑嶺県（<code>653132</code>）、草湖市（<code>659013</code>）は新疆ウイグル自治区人民政府の公告に基づいて加えています。
- **検証**：各種の県級・地級単位の数は、区画地名網が公表した2026年の全国行政区画統計（333の地級、2847の県級）と一致しています。
- **版の説明**：本ページの旧版はおおよそ2016年のコードのスナップショットに基づいており、2026-11-15に現行コードへ全面的に更新しました。旧コードは削除せず、第五節と身分証の先頭6桁のページの履歴対照表に移しています。
- 区画調整はいつでも起こり得ます。正式な用途（戸籍、公文書、法定報告）では、[民政部全国行政区画情報検索プラットフォーム](http://xzqh.mca.gov.cn/)を基準にしてください。

## 地理コーディング早見シリーズ

- [身分証の先頭6桁地域コード対照](/learn/id-card-region-codes)
- [34の省級行政区一覧](/learn/china-provinces-overview)
- [全国ナンバープレートコード対照表](/learn/china-license-plate-codes)
- [全国ナンバープレートコードのインタラクティブマップ](/maps/china-license-plate-codes)
- [全国電話市外局番表](/learn/china-telephone-area-codes)
- [全国郵便番号表](/learn/china-postal-codes)
- [日本郵便番号表](/learn/japan-postal-codes)
- [全国空港3文字コード / 4文字コード](/learn/china-airport-codes)
- [世界の国・地域コード（ISO 3166）](/learn/iso-3166-country-codes)
- [中国でよく使う座標系 EPSG コード](/learn/china-epsg-codes)
- [ガウス・クリューゲル帯番号対照](/learn/gauss-kruger-zone-table)
- [用地・用海分類コード表](/learn/land-sea-use-classification-codes)
- [河川の国家標準コード](/learn/china-river-codes)
