---
slug: gauss-kruger-zone-table
title: "ガウス・クリューゲル 3° 帯 / 6° 帯の帯番号と中央経線の対照表（各省の属する帯も収録）"
summary: "中国で用いられるガウス・クリューゲル投影の 6° 帯 13–23 帯、3° 帯 25–45 帯の経度範囲と中央経線の全一覧です。経度から帯番号を求める式、帯番号から中央経線を求める式と例題を添え、34 の省級行政区ごとに覆う帯番号、省都の属する帯、対応する CGCS2000 の EPSG コードを掲載しています。"
date: 2026-11-15
category: Geography Basics
subject: Geoinformation Technology
tags: ガウス・クリューゲル投影, 3度帯, 6度帯, 中央経線, 帯番号, CGCS2000, 測量, GIS
tableSearch: true
tableSearchPlaceholder: "帯番号、中央経線、省名を入力。例：39 / 117°E / 北京"
---

> このページでは、中国の範囲（およそ 73°E–135°E）におけるガウス・クリューゲル投影の **6° 帯 13–23 帯、3° 帯 25–45 帯**の経度範囲と中央経線を示し、省ごとに覆う帯番号と省都の属する帯を並べています。上部の検索ボックスで省名、帯番号、経度を検索できます。例：`浙江`、`39`、`117°`。

## 一、なぜ帯に分けるのか

ガウス・クリューゲル投影は、中央経線から離れるほど長さのひずみが大きくなります。ひずみを許容範囲に収めるため、地球を経度で細い帯に切り分け、**各帯をそれぞれの中央経線で個別に投影**します。

- **6° 分帯**：0° 経線から 6° ごとに 1 帯、地球全体で 60 帯。主に 1:2.5 万〜1:50 万の中・小縮尺地形図に使います。
- **3° 分帯**：1.5°E から 3° ごとに 1 帯、地球全体で 120 帯。ひずみがより小さく、1:1 万以上の大縮尺測図、都市測量、計画成果に使います。**中国国内のプロジェクトで最もよく使われる**方式です。

## 二、帯番号と中央経線の求め方

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th></th><th>6° 帯</th><th>3° 帯</th></tr>
  </thead>
  <tbody>
    <tr><td>経度 L から帯番号 n を求める</td><td>n = ⌊L / 6⌋ + 1</td><td>n = ⌊(L + 1.5) / 3⌋、つまり L / 3 を四捨五入</td></tr>
    <tr><td>帯番号 n から中央経線 L₀ を求める</td><td>L₀ = 6n − 3</td><td>L₀ = 3n</td></tr>
    <tr><td>中国の範囲での帯番号</td><td>13–23</td><td>25–45</td></tr>
  </tbody>
</table>
</div>

例：杭州はおよそ 120.2°E。6° 帯では n = ⌊120.2 / 6⌋ + 1 = 21、中央経線は 123°E。3° 帯では n = ⌊121.7 / 3⌋ = 40、中央経線は 120°E です。

豆知識：中国国内では 6° 帯の帯番号と 3° 帯の帯番号は重なりません（13–23 と 25–45）。帯番号が一つあれば、どちらの分帯方式かすぐに判断できます。

## 三、6° 帯の対照表（13–23 帯）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>帯番号</th><th>経度範囲</th><th>中央経線</th></tr>
  </thead>
  <tbody>
    <tr><td>13</td><td>72°–78°E</td><td>75°E</td></tr>
    <tr><td>14</td><td>78°–84°E</td><td>81°E</td></tr>
    <tr><td>15</td><td>84°–90°E</td><td>87°E</td></tr>
    <tr><td>16</td><td>90°–96°E</td><td>93°E</td></tr>
    <tr><td>17</td><td>96°–102°E</td><td>99°E</td></tr>
    <tr><td>18</td><td>102°–108°E</td><td>105°E</td></tr>
    <tr><td>19</td><td>108°–114°E</td><td>111°E</td></tr>
    <tr><td>20</td><td>114°–120°E</td><td>117°E</td></tr>
    <tr><td>21</td><td>120°–126°E</td><td>123°E</td></tr>
    <tr><td>22</td><td>126°–132°E</td><td>129°E</td></tr>
    <tr><td>23</td><td>132°–138°E</td><td>135°E</td></tr>
  </tbody>
</table>
</div>

## 四、3° 帯の対照表（25–45 帯）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>帯番号</th><th>経度範囲</th><th>中央経線</th></tr>
  </thead>
  <tbody>
    <tr><td>25</td><td>73.5°–76.5°E</td><td>75°E</td></tr>
    <tr><td>26</td><td>76.5°–79.5°E</td><td>78°E</td></tr>
    <tr><td>27</td><td>79.5°–82.5°E</td><td>81°E</td></tr>
    <tr><td>28</td><td>82.5°–85.5°E</td><td>84°E</td></tr>
    <tr><td>29</td><td>85.5°–88.5°E</td><td>87°E</td></tr>
    <tr><td>30</td><td>88.5°–91.5°E</td><td>90°E</td></tr>
    <tr><td>31</td><td>91.5°–94.5°E</td><td>93°E</td></tr>
    <tr><td>32</td><td>94.5°–97.5°E</td><td>96°E</td></tr>
    <tr><td>33</td><td>97.5°–100.5°E</td><td>99°E</td></tr>
    <tr><td>34</td><td>100.5°–103.5°E</td><td>102°E</td></tr>
    <tr><td>35</td><td>103.5°–106.5°E</td><td>105°E</td></tr>
    <tr><td>36</td><td>106.5°–109.5°E</td><td>108°E</td></tr>
    <tr><td>37</td><td>109.5°–112.5°E</td><td>111°E</td></tr>
    <tr><td>38</td><td>112.5°–115.5°E</td><td>114°E</td></tr>
    <tr><td>39</td><td>115.5°–118.5°E</td><td>117°E</td></tr>
    <tr><td>40</td><td>118.5°–121.5°E</td><td>120°E</td></tr>
    <tr><td>41</td><td>121.5°–124.5°E</td><td>123°E</td></tr>
    <tr><td>42</td><td>124.5°–127.5°E</td><td>126°E</td></tr>
    <tr><td>43</td><td>127.5°–130.5°E</td><td>129°E</td></tr>
    <tr><td>44</td><td>130.5°–133.5°E</td><td>132°E</td></tr>
    <tr><td>45</td><td>133.5°–136.5°E</td><td>135°E</td></tr>
  </tbody>
</table>
</div>

## 五、各省が覆う帯番号

経度範囲は省級行政区の境界から計算しています。一つの省がいくつもの帯にまたがることは多く、実際のプロジェクトでどの帯を使うかは、地元の測量または自然資源主管部門の規定に従います（多くの都市は独自の地方独立座標系を持っています）。

<div data-lazy-table="0"></div>

## 六、省都の属する帯と CGCS2000 EPSG

<div data-lazy-table="1"></div>

完全な EPSG コード（西安 80、北京 54 を含む）は[中国でよく使われる座標系の EPSG コード早見表](/learn/china-epsg-codes)をご覧ください。

## よくある質問 FAQ

<details>
<summary>Q: 3° 帯と 6° 帯の中央経線にはどんな関係がありますか？</summary>

3° 帯の中央経線は 3 の倍数、6° 帯の中央経線は 6n − 3（75°、81°、87°……）です。6° 帯の中央経線は必ずどれかの 3° 帯の中央経線にもなりますが、3° 帯の中央経線のうち半分だけが 6° 帯の中央経線です。

</details>

<details>
<summary>Q: 一つの市が二つの 3° 帯にまたがる場合、どちらを使いますか？</summary>

一般には、覆う面積が最大の帯、または主たる市街地を含む帯を選び、プロジェクト全体で同じ中央経線を使い、接合時に継ぎ目が出ないようにします。多くの都市の測量主管部門はこれについて明確な規定を設けていますので、地元の規定に従ってください。

</details>

<details>
<summary>Q: 座標の横座標の先頭 2 桁が 39 なら、何を意味しますか？</summary>

3° 帯の第 39 帯を意味し、中央経線は 117°E（39 × 3）です。これは「帯番号付き」の座標で、CGCS2000 の EPSG:4527 に対応します。

</details>

<details>
<summary>Q: 自分で計算した帯番号が、人に聞いたものと違うのはなぜですか？</summary>

まず 3° 帯か 6° 帯かを確認してください。また、一部の地域では 1.5° 帯や任意の中央経線を持つ地方独立座標系を採用しており、これらは標準の分帯には含まれません。

</details>

## 七、データの出典

- 分帯規則：中国の測量で通用するガウス・クリューゲル 6° / 3° 分帯方式。帯番号、中央経線、EPSG コードは PROJ 9.3.0 のデータベースで検証しています。
- 各省の経度範囲：省級行政区の境界（Alibaba Cloud DataV の公開 GeoJSON）から計算し、小数第 1 位まで残しています。帯の選択の参考用であり、権威ある境界線ではありません。

## 地理コーディング早見表シリーズ

- [行政区画コード全一覧](/learn/china-admin-division-codes)
- [身分証の先頭 6 桁の地域コード対照](/learn/id-card-region-codes)
- [34 の省級行政区一覧](/learn/china-provinces-overview)
- [全国のナンバープレートコード対照表](/learn/china-license-plate-codes)
- [全国の電話市外局番表](/learn/china-telephone-area-codes)
- [全国の郵便番号表](/learn/china-postal-codes)
- [日本の郵便番号表](/learn/japan-postal-codes)
- [全国の空港 IATA 3 文字 / ICAO 4 文字コード](/learn/china-airport-codes)
- [世界の国・地域コード（ISO 3166）](/learn/iso-3166-country-codes)
- [中国でよく使われる座標系の EPSG コード](/learn/china-epsg-codes)
- [用地・用海分類コード表](/learn/land-sea-use-classification-codes)
- [河川の国家標準コード](/learn/china-river-codes)
