---
slug: china-epsg-codes
title: "中国で使われる座標系の EPSG コード早見表：CGCS2000・西安 80・北京 54 ガウス・クリューゲル投影全表"
summary: "中国で常用される座標系の EPSG コードを1ページで引ける早見表：CGCS2000（EPSG:4490）、WGS 84、西安 80、北京 54 の地理座標系、および三者それぞれの 3° 帯・6° 帯ガウス・クリューゲル投影の帯番号付き版と帯番号なし版の全コード。コードとパラメータは EPSG データベースから読み取って検証し、帯の見分け方、UTM との対照、よくある落とし穴も併記する。"
date: 2026-11-15
category: Geography Basics
subject: Geoinformation Technology
tags: EPSG, CGCS2000, 座標系, ガウス・クリューゲル投影, 西安80, 北京54, 投影座標系, GIS
tableSearch: true
tableSearchPlaceholder: EPSG コードまたは座標系名を入力、例：4549 / CGCS2000
---

> 本ページの EPSG コード、名称、投影パラメータはすべて PROJ 9.3.0 同梱の EPSG データベースから直接読み取り、1件ずつ検証したもの（中央経線・偽東偏移・帯番号の三者が一致）で、手作業で書き写したものではない。上部の検索ボックスでは `4549`、`120°E`、`CGCS2000` などを直接検索できる。

## 一、まず2つの区別：地理座標系 vs 投影座標系

- **地理座標系**（経緯度、単位は度）：どの楕円体・どの測地系を使うかを表す。たとえば `EPSG:4490` は CGCS2000 の経緯度座標だ。
- **投影座標系**（平面座標、単位はメートル）：地理座標系の上に投影を施したもの。中国の大縮尺測量や計画の成果物はほぼすべて**ガウス・クリューゲル投影**を使い、3° または 6° ごとに分帯する。

データを受け取ったら、まず座標を見よう。経緯度は「3桁.小数」、投影座標は「6〜7桁」のメートル値なので、そのおおよその形からどちらの種類かを判別できる。

## 二、よく使う地理座標系

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>EPSG</th><th>日本語名</th><th>EPSG 名称</th><th>楕円体</th><th>長半径 / 逆扁平率</th><th>説明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EPSG:4490</code></td><td>CGCS2000 地理座標</td><td>China Geodetic Coordinate System 2000</td><td>CGCS2000</td><td>6,378,137 m / 1:298.257222</td><td>中国の現行法定測地座標系。2008年7月1日から施行。天地図（国家地図サービス）や自然資源部門の成果物のデフォルト</td></tr>
    <tr><td><code>EPSG:4326</code></td><td>WGS 84 地理座標</td><td>WGS 84</td><td>WGS 84</td><td>6,378,137 m / 1:298.257224</td><td>GPS が使う座標系。一般的な地図作成の精度では CGCS2000 と同一視できる（差はセンチメートル級）</td></tr>
    <tr><td><code>EPSG:4610</code></td><td>西安 80 地理座標</td><td>Xian 1980</td><td>IAG 1975</td><td>6,378,140 m / 1:298.257</td><td>1980年西安座標系。2000〜2010年代の国土・計画データの多くが今もこれを使っている</td></tr>
    <tr><td><code>EPSG:4214</code></td><td>北京 54 地理座標</td><td>Beijing 1954</td><td>Krassowsky 1940</td><td>6,378,245 m / 1:298.3</td><td>1954年北京座標系。より古い地形図や測量成果物で使われる</td></tr>
    <tr><td><code>EPSG:4555</code></td><td>新北京 54 地理座標</td><td>New Beijing</td><td>Krassowsky 1940</td><td>6,378,245 m / 1:298.3</td><td>北京 54 を IAG-75 楕円体に置き換えた過渡的な座標系。一部の旧ソフトウェアやデータで見られる</td></tr>
  </tbody>
</table>
</div>

そのほか、よく出会う Web 座標が2つある：
- `EPSG:3857`（WGS 84 / Pseudo-Mercator、Web メルカトル）：グーグル、OSM、天地図のタイルなどネット地図の共通投影で、中央経線は 0°。**表示には適するが、面積や距離の計測には適さない。**
- **GCJ-02（「火星座標」）と BD-09（百度座標）には EPSG コードがない。** これらは WGS 84 に非線形オフセットを加えた暗号化座標で、専用の変換アルゴリズムが必要だ。本サイトの[座標変換ツール](/tools/coord-tool)で WGS 84 / GCJ-02 / BD-09 を相互に変換できる。

## 三、CGCS2000 ガウス・クリューゲル投影 EPSG 全表

現在の新規プロジェクトはほぼこの組を使う。各帯には **EPSG コードが2つ**あり、違いは横座標の前に帯番号を付けるかどうかだけだ（第6節参照）。

**6° 分帯**（11 帯）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>帯番号</th><th>中央経線</th><th>帯番号付き版（帯番号あり）</th><th>帯番号なし版（CM）</th></tr>
  </thead>
  <tbody>
    <tr><td>13</td><td>75°E</td><td><code>EPSG:4491</code></td><td><code>EPSG:4502</code></td></tr>
    <tr><td>14</td><td>81°E</td><td><code>EPSG:4492</code></td><td><code>EPSG:4503</code></td></tr>
    <tr><td>15</td><td>87°E</td><td><code>EPSG:4493</code></td><td><code>EPSG:4504</code></td></tr>
    <tr><td>16</td><td>93°E</td><td><code>EPSG:4494</code></td><td><code>EPSG:4505</code></td></tr>
    <tr><td>17</td><td>99°E</td><td><code>EPSG:4495</code></td><td><code>EPSG:4506</code></td></tr>
    <tr><td>18</td><td>105°E</td><td><code>EPSG:4496</code></td><td><code>EPSG:4507</code></td></tr>
    <tr><td>19</td><td>111°E</td><td><code>EPSG:4497</code></td><td><code>EPSG:4508</code></td></tr>
    <tr><td>20</td><td>117°E</td><td><code>EPSG:4498</code></td><td><code>EPSG:4509</code></td></tr>
    <tr><td>21</td><td>123°E</td><td><code>EPSG:4499</code></td><td><code>EPSG:4510</code></td></tr>
    <tr><td>22</td><td>129°E</td><td><code>EPSG:4500</code></td><td><code>EPSG:4511</code></td></tr>
    <tr><td>23</td><td>135°E</td><td><code>EPSG:4501</code></td><td><code>EPSG:4512</code></td></tr>
  </tbody>
</table>
</div>

**3° 分帯**（21 帯）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>帯番号</th><th>中央経線</th><th>帯番号付き版（帯番号あり）</th><th>帯番号なし版（CM）</th></tr>
  </thead>
  <tbody>
    <tr><td>25</td><td>75°E</td><td><code>EPSG:4513</code></td><td><code>EPSG:4534</code></td></tr>
    <tr><td>26</td><td>78°E</td><td><code>EPSG:4514</code></td><td><code>EPSG:4535</code></td></tr>
    <tr><td>27</td><td>81°E</td><td><code>EPSG:4515</code></td><td><code>EPSG:4536</code></td></tr>
    <tr><td>28</td><td>84°E</td><td><code>EPSG:4516</code></td><td><code>EPSG:4537</code></td></tr>
    <tr><td>29</td><td>87°E</td><td><code>EPSG:4517</code></td><td><code>EPSG:4538</code></td></tr>
    <tr><td>30</td><td>90°E</td><td><code>EPSG:4518</code></td><td><code>EPSG:4539</code></td></tr>
    <tr><td>31</td><td>93°E</td><td><code>EPSG:4519</code></td><td><code>EPSG:4540</code></td></tr>
    <tr><td>32</td><td>96°E</td><td><code>EPSG:4520</code></td><td><code>EPSG:4541</code></td></tr>
    <tr><td>33</td><td>99°E</td><td><code>EPSG:4521</code></td><td><code>EPSG:4542</code></td></tr>
    <tr><td>34</td><td>102°E</td><td><code>EPSG:4522</code></td><td><code>EPSG:4543</code></td></tr>
    <tr><td>35</td><td>105°E</td><td><code>EPSG:4523</code></td><td><code>EPSG:4544</code></td></tr>
    <tr><td>36</td><td>108°E</td><td><code>EPSG:4524</code></td><td><code>EPSG:4545</code></td></tr>
    <tr><td>37</td><td>111°E</td><td><code>EPSG:4525</code></td><td><code>EPSG:4546</code></td></tr>
    <tr><td>38</td><td>114°E</td><td><code>EPSG:4526</code></td><td><code>EPSG:4547</code></td></tr>
    <tr><td>39</td><td>117°E</td><td><code>EPSG:4527</code></td><td><code>EPSG:4548</code></td></tr>
    <tr><td>40</td><td>120°E</td><td><code>EPSG:4528</code></td><td><code>EPSG:4549</code></td></tr>
    <tr><td>41</td><td>123°E</td><td><code>EPSG:4529</code></td><td><code>EPSG:4550</code></td></tr>
    <tr><td>42</td><td>126°E</td><td><code>EPSG:4530</code></td><td><code>EPSG:4551</code></td></tr>
    <tr><td>43</td><td>129°E</td><td><code>EPSG:4531</code></td><td><code>EPSG:4552</code></td></tr>
    <tr><td>44</td><td>132°E</td><td><code>EPSG:4532</code></td><td><code>EPSG:4553</code></td></tr>
    <tr><td>45</td><td>135°E</td><td><code>EPSG:4533</code></td><td><code>EPSG:4554</code></td></tr>
  </tbody>
</table>
</div>

## 四、西安 80 ガウス・クリューゲル投影 EPSG 全表

**6° 分帯**（11 帯）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>帯番号</th><th>中央経線</th><th>帯番号付き版（帯番号あり）</th><th>帯番号なし版（CM）</th></tr>
  </thead>
  <tbody>
    <tr><td>13</td><td>75°E</td><td><code>EPSG:2327</code></td><td><code>EPSG:2338</code></td></tr>
    <tr><td>14</td><td>81°E</td><td><code>EPSG:2328</code></td><td><code>EPSG:2339</code></td></tr>
    <tr><td>15</td><td>87°E</td><td><code>EPSG:2329</code></td><td><code>EPSG:2340</code></td></tr>
    <tr><td>16</td><td>93°E</td><td><code>EPSG:2330</code></td><td><code>EPSG:2341</code></td></tr>
    <tr><td>17</td><td>99°E</td><td><code>EPSG:2331</code></td><td><code>EPSG:2342</code></td></tr>
    <tr><td>18</td><td>105°E</td><td><code>EPSG:2332</code></td><td><code>EPSG:2343</code></td></tr>
    <tr><td>19</td><td>111°E</td><td><code>EPSG:2333</code></td><td><code>EPSG:2344</code></td></tr>
    <tr><td>20</td><td>117°E</td><td><code>EPSG:2334</code></td><td><code>EPSG:2345</code></td></tr>
    <tr><td>21</td><td>123°E</td><td><code>EPSG:2335</code></td><td><code>EPSG:2346</code></td></tr>
    <tr><td>22</td><td>129°E</td><td><code>EPSG:2336</code></td><td><code>EPSG:2347</code></td></tr>
    <tr><td>23</td><td>135°E</td><td><code>EPSG:2337</code></td><td><code>EPSG:2348</code></td></tr>
  </tbody>
</table>
</div>

**3° 分帯**（21 帯）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>帯番号</th><th>中央経線</th><th>帯番号付き版（帯番号あり）</th><th>帯番号なし版（CM）</th></tr>
  </thead>
  <tbody>
    <tr><td>25</td><td>75°E</td><td><code>EPSG:2349</code></td><td><code>EPSG:2370</code></td></tr>
    <tr><td>26</td><td>78°E</td><td><code>EPSG:2350</code></td><td><code>EPSG:2371</code></td></tr>
    <tr><td>27</td><td>81°E</td><td><code>EPSG:2351</code></td><td><code>EPSG:2372</code></td></tr>
    <tr><td>28</td><td>84°E</td><td><code>EPSG:2352</code></td><td><code>EPSG:2373</code></td></tr>
    <tr><td>29</td><td>87°E</td><td><code>EPSG:2353</code></td><td><code>EPSG:2374</code></td></tr>
    <tr><td>30</td><td>90°E</td><td><code>EPSG:2354</code></td><td><code>EPSG:2375</code></td></tr>
    <tr><td>31</td><td>93°E</td><td><code>EPSG:2355</code></td><td><code>EPSG:2376</code></td></tr>
    <tr><td>32</td><td>96°E</td><td><code>EPSG:2356</code></td><td><code>EPSG:2377</code></td></tr>
    <tr><td>33</td><td>99°E</td><td><code>EPSG:2357</code></td><td><code>EPSG:2378</code></td></tr>
    <tr><td>34</td><td>102°E</td><td><code>EPSG:2358</code></td><td><code>EPSG:2379</code></td></tr>
    <tr><td>35</td><td>105°E</td><td><code>EPSG:2359</code></td><td><code>EPSG:2380</code></td></tr>
    <tr><td>36</td><td>108°E</td><td><code>EPSG:2360</code></td><td><code>EPSG:2381</code></td></tr>
    <tr><td>37</td><td>111°E</td><td><code>EPSG:2361</code></td><td><code>EPSG:2382</code></td></tr>
    <tr><td>38</td><td>114°E</td><td><code>EPSG:2362</code></td><td><code>EPSG:2383</code></td></tr>
    <tr><td>39</td><td>117°E</td><td><code>EPSG:2363</code></td><td><code>EPSG:2384</code></td></tr>
    <tr><td>40</td><td>120°E</td><td><code>EPSG:2364</code></td><td><code>EPSG:2385</code></td></tr>
    <tr><td>41</td><td>123°E</td><td><code>EPSG:2365</code></td><td><code>EPSG:2386</code></td></tr>
    <tr><td>42</td><td>126°E</td><td><code>EPSG:2366</code></td><td><code>EPSG:2387</code></td></tr>
    <tr><td>43</td><td>129°E</td><td><code>EPSG:2367</code></td><td><code>EPSG:2388</code></td></tr>
    <tr><td>44</td><td>132°E</td><td><code>EPSG:2368</code></td><td><code>EPSG:2389</code></td></tr>
    <tr><td>45</td><td>135°E</td><td><code>EPSG:2369</code></td><td><code>EPSG:2390</code></td></tr>
  </tbody>
</table>
</div>

## 五、北京 54 ガウス・クリューゲル投影 EPSG 全表

**6° 分帯**（11 帯）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>帯番号</th><th>中央経線</th><th>帯番号付き版（帯番号あり）</th><th>帯番号なし版（CM）</th></tr>
  </thead>
  <tbody>
    <tr><td>13</td><td>75°E</td><td><code>EPSG:21413</code></td><td><code>EPSG:21453</code></td></tr>
    <tr><td>14</td><td>81°E</td><td><code>EPSG:21414</code></td><td><code>EPSG:21454</code></td></tr>
    <tr><td>15</td><td>87°E</td><td><code>EPSG:21415</code></td><td><code>EPSG:21455</code></td></tr>
    <tr><td>16</td><td>93°E</td><td><code>EPSG:21416</code></td><td><code>EPSG:21456</code></td></tr>
    <tr><td>17</td><td>99°E</td><td><code>EPSG:21417</code></td><td><code>EPSG:21457</code></td></tr>
    <tr><td>18</td><td>105°E</td><td><code>EPSG:21418</code></td><td><code>EPSG:21458</code></td></tr>
    <tr><td>19</td><td>111°E</td><td><code>EPSG:21419</code></td><td><code>EPSG:21459</code></td></tr>
    <tr><td>20</td><td>117°E</td><td><code>EPSG:21420</code></td><td><code>EPSG:21460</code></td></tr>
    <tr><td>21</td><td>123°E</td><td><code>EPSG:21421</code></td><td><code>EPSG:21461</code></td></tr>
    <tr><td>22</td><td>129°E</td><td><code>EPSG:21422</code></td><td><code>EPSG:21462</code></td></tr>
    <tr><td>23</td><td>135°E</td><td><code>EPSG:21423</code></td><td><code>EPSG:21463</code></td></tr>
  </tbody>
</table>
</div>

**3° 分帯**（21 帯）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>帯番号</th><th>中央経線</th><th>帯番号付き版（帯番号あり）</th><th>帯番号なし版（CM）</th></tr>
  </thead>
  <tbody>
    <tr><td>25</td><td>75°E</td><td><code>EPSG:2401</code></td><td><code>EPSG:2422</code></td></tr>
    <tr><td>26</td><td>78°E</td><td><code>EPSG:2402</code></td><td><code>EPSG:2423</code></td></tr>
    <tr><td>27</td><td>81°E</td><td><code>EPSG:2403</code></td><td><code>EPSG:2424</code></td></tr>
    <tr><td>28</td><td>84°E</td><td><code>EPSG:2404</code></td><td><code>EPSG:2425</code></td></tr>
    <tr><td>29</td><td>87°E</td><td><code>EPSG:2405</code></td><td><code>EPSG:2426</code></td></tr>
    <tr><td>30</td><td>90°E</td><td><code>EPSG:2406</code></td><td><code>EPSG:2427</code></td></tr>
    <tr><td>31</td><td>93°E</td><td><code>EPSG:2407</code></td><td><code>EPSG:2428</code></td></tr>
    <tr><td>32</td><td>96°E</td><td><code>EPSG:2408</code></td><td><code>EPSG:2429</code></td></tr>
    <tr><td>33</td><td>99°E</td><td><code>EPSG:2409</code></td><td><code>EPSG:2430</code></td></tr>
    <tr><td>34</td><td>102°E</td><td><code>EPSG:2410</code></td><td><code>EPSG:2431</code></td></tr>
    <tr><td>35</td><td>105°E</td><td><code>EPSG:2411</code></td><td><code>EPSG:2432</code></td></tr>
    <tr><td>36</td><td>108°E</td><td><code>EPSG:2412</code></td><td><code>EPSG:2433</code></td></tr>
    <tr><td>37</td><td>111°E</td><td><code>EPSG:2413</code></td><td><code>EPSG:2434</code></td></tr>
    <tr><td>38</td><td>114°E</td><td><code>EPSG:2414</code></td><td><code>EPSG:2435</code></td></tr>
    <tr><td>39</td><td>117°E</td><td><code>EPSG:2415</code></td><td><code>EPSG:2436</code></td></tr>
    <tr><td>40</td><td>120°E</td><td><code>EPSG:2416</code></td><td><code>EPSG:2437</code></td></tr>
    <tr><td>41</td><td>123°E</td><td><code>EPSG:2417</code></td><td><code>EPSG:2438</code></td></tr>
    <tr><td>42</td><td>126°E</td><td><code>EPSG:2418</code></td><td><code>EPSG:2439</code></td></tr>
    <tr><td>43</td><td>129°E</td><td><code>EPSG:2419</code></td><td><code>EPSG:2440</code></td></tr>
    <tr><td>44</td><td>132°E</td><td><code>EPSG:2420</code></td><td><code>EPSG:2441</code></td></tr>
    <tr><td>45</td><td>135°E</td><td><code>EPSG:2421</code></td><td><code>EPSG:2442</code></td></tr>
  </tbody>
</table>
</div>

## 六、帯番号付き版と帯番号なし版：どちらを選ぶか

2つのコードは投影パラメータが完全に同じで、異なるのは**偽東偏移（False Easting）**だけだ：

- **帯番号付き版**（名称は `CGCS2000 / 3-degree Gauss-Kruger zone 40` のような形）：偽東偏移 = 帯番号 × 1,000,000 + 500,000 メートル。横座標 Y は8桁の数で、上位2桁が帯番号になる。例：`40 512345.67`。
- **帯番号なし版**（名称は `CGCS2000 / 3-degree Gauss-Kruger CM 120E` のような形）：偽東偏移 = 500,000 メートル。横座標は6桁。例：`512345.67`。

見分け方：**横座標（東向き）の整数部分が6桁か8桁か**を見る。8桁なら帯番号付き版、6桁なら帯番号なし版だ。選び間違えると、データが数千キロメートル離れた場所に落ちたり、ベースマップと重ならなくなるのが典型的な症状だ。

もう一つ、中国の測量の慣習に注意しよう：**X が北向き（ノーシング）、Y が東向き（イースティング）**で、数学の座標系とは逆になっている。CAD や Excel に座標を取り込んだとき、点がすべて「横倒し」になったなら、まず X と Y の列が入れ替わっていると考えてよい。

## 七、各省はどの帯を使うか

自分の地域がどの中央経線に属するかわからないときは、[ガウス・クリューゲル分帯の帯番号と中央経線の対照表](/learn/gauss-kruger-zone-table)を参照しよう。各省を覆う 3° 帯・6° 帯と、省都が属する帯が載っている。よく使う例：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>地域</th><th>省都の経度（約）</th><th>3° 帯の中央経線</th><th>よく使う EPSG（CGCS2000 帯番号なし版）</th></tr>
  </thead>
  <tbody>
    <tr><td>北京</td><td>116.4°E</td><td>117°E</td><td><code>EPSG:4548</code></td></tr>
    <tr><td>上海</td><td>121.5°E</td><td>120°E</td><td><code>EPSG:4549</code></td></tr>
    <tr><td>広州 / 深圳</td><td>113.3°E / 114.1°E</td><td>114°E</td><td><code>EPSG:4547</code></td></tr>
    <tr><td>成都</td><td>104.1°E</td><td>105°E</td><td><code>EPSG:4544</code></td></tr>
    <tr><td>武漢</td><td>114.3°E</td><td>114°E</td><td><code>EPSG:4547</code></td></tr>
    <tr><td>西安</td><td>108.9°E</td><td>108°E</td><td><code>EPSG:4545</code></td></tr>
  </tbody>
</table>
</div>

## 八、UTM 投影（WGS 84、中国をカバーする帯）

国際プロジェクトやリモートセンシング画像（Landsat や Sentinel-2 の L1C / L2A プロダクトなど）では UTM 投影がよく使われる。ガウス・クリューゲルと同じ横軸メルカトル投影だが、縮尺係数が 0.9996 で、帯番号と中央経線の割り当てが異なる（UTM の帯番号 = ガウス・クリューゲルの6°帯番号 + 30）。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>EPSG</th><th>UTM 帯</th><th>中央経線</th><th>EPSG 名称</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EPSG:32643</code></td><td>UTM 43N</td><td>75°E</td><td>WGS 84 / UTM zone 43N</td></tr>
    <tr><td><code>EPSG:32644</code></td><td>UTM 44N</td><td>81°E</td><td>WGS 84 / UTM zone 44N</td></tr>
    <tr><td><code>EPSG:32645</code></td><td>UTM 45N</td><td>87°E</td><td>WGS 84 / UTM zone 45N</td></tr>
    <tr><td><code>EPSG:32646</code></td><td>UTM 46N</td><td>93°E</td><td>WGS 84 / UTM zone 46N</td></tr>
    <tr><td><code>EPSG:32647</code></td><td>UTM 47N</td><td>99°E</td><td>WGS 84 / UTM zone 47N</td></tr>
    <tr><td><code>EPSG:32648</code></td><td>UTM 48N</td><td>105°E</td><td>WGS 84 / UTM zone 48N</td></tr>
    <tr><td><code>EPSG:32649</code></td><td>UTM 49N</td><td>111°E</td><td>WGS 84 / UTM zone 49N</td></tr>
    <tr><td><code>EPSG:32650</code></td><td>UTM 50N</td><td>117°E</td><td>WGS 84 / UTM zone 50N</td></tr>
    <tr><td><code>EPSG:32651</code></td><td>UTM 51N</td><td>123°E</td><td>WGS 84 / UTM zone 51N</td></tr>
    <tr><td><code>EPSG:32652</code></td><td>UTM 52N</td><td>129°E</td><td>WGS 84 / UTM zone 52N</td></tr>
    <tr><td><code>EPSG:32653</code></td><td>UTM 53N</td><td>135°E</td><td>WGS 84 / UTM zone 53N</td></tr>
  </tbody>
</table>
</div>

## FAQ

<details>
<summary>CGCS2000 と WGS 84 は同じものとして扱えるか？</summary>

1:1万以下の縮尺での一般的な地図作成や可視化では、はい——両者の差はセンチメートル級だ。ただし高精度測量や工事の現地測設（スタケアウト）では区別が必要で、座標エポックにも注意が必要だ。

</details>

<details>
<summary>西安 80 のデータを CGCS2000 に変換するには？</summary>

楕円体も測地系も異なるため、EPSG コードを変えるだけでは不十分で、測地系変換が必要だ。小範囲であれば七パラメータ変換または四パラメータ変換が使え、パラメータは地元の測量主管部門が公表した値か、基準点から求めた値を用いる。GIS で2つの EPSG コードを直接選んで変換するだけでは、通常はメートル級の精度しか得られない。

</details>

<details>
<summary>手元のデータに .prj ファイルがない場合、どの座標系かはどう見分けるか？</summary>

まず座標の大きさを見る：経緯度は 73–135 / 3–54 の範囲の小数、平面座標では東向きが6桁か8桁、北向きが7桁だ。8桁の東向きの上位2桁が帯番号で、25–45 は3°帯、13–23 は6°帯を意味する。次にデータの年代から測地系を推測する：2018年以降の自然資源成果物はたいてい CGCS2000 で、それより古い計画・国土データの多くは西安 80 だ。

</details>

<details>
<summary>EPSG:4547 と EPSG:4526 の違いは？</summary>

どちらも中央経線 114°E の CGCS2000 3°帯の投影だ。4547 は帯番号なし版（偽東偏移 500 km）、4526 は帯番号付き版（第38帯、偽東偏移 38,500 km）。

</details>

<details>
<summary>Amap や Baidu からダウンロードした座標が重ならないのはなぜ？</summary>

Amap と Tencent は GCJ-02、Baidu は BD-09 を使い、どちらも WGS 84 に暗号化オフセットを加えたもので、誤差は数百メートルに達することがある。先に変換する必要がある。[座標変換ツール](/tools/coord-tool)で一括処理できる。

</details>

## 九、データ出典

- EPSG コードとパラメータ：EPSG Geodetic Parameter Dataset。PROJ 9.3.0 のデータベースを通じて読み取り、検証した。
- 関連ツール：[座標変換ツール](/tools/coord-tool)（WGS 84 / GCJ-02 / BD-09）と [GeoJSON–SHP 変換ツール](/tools/geojson-shp)。

## ジオコード早見シリーズ

- [行政区画コード全表](/learn/china-admin-division-codes)
- [身分証の先頭6桁地域コード](/learn/id-card-region-codes)
- [34の省級行政区一覧](/learn/china-provinces-overview)
- [車両ナンバープレートコード対照表](/learn/china-license-plate-codes)
- [全国電話市外局番表](/learn/china-telephone-area-codes)
- [全国郵便番号表](/learn/china-postal-codes)
- [空港 IATA / ICAO コード](/learn/china-airport-codes)
- [国・地域コード（ISO 3166）](/learn/iso-3166-country-codes)
- [ガウス・クリューゲル分帯の帯番号対照](/learn/gauss-kruger-zone-table)
- [用地・用海分類コード表](/learn/land-sea-use-classification-codes)
- [主要河川の国家標準コード](/learn/china-river-codes)
