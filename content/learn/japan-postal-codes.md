---
slug: japan-postal-codes
title: 日本邮政编码表（120725 个邮编，2026 最新）：按都道府县、市区町村查询
summary: 日本 47 个都道府县、1892 个市区町村的 120725 个 7 位邮政编码，按五位数段汇总对照，输入邮编或地名即可查询；讲清 3+4 位邮编的分拣区域与町域两级编码规则、前两位号段与都道府县的对照，以及中日邮编在位数、精度和 GIS 用途上的根本差别。
date: 2026-12-05
updated: 2026-12-05
category: 地理基础
subject: 人文地理
tags: 日本邮政编码, 日本邮编, 郵便番号, 日本邮编查询, 日本地址, 邮编对照
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-japan-postal-codes-cover.jpg
tableSearch: true
tableSearchPlaceholder: 输入邮编或地名，如 100-00 / 10000 / 千代田
---

> 数据更新：**2026-12-05**（日本邮政 2026 年 11 月版）。收录日本 **120725 个** 7 位邮政编码，覆盖 47 个都道府县、**1892 个**市区町村，按 **6028 个**五位数段汇总。顶部搜索框可输入邮编（如 `100-00` 或 `10000`）或地名（如 `千代田`）查询。

> 想看成图？打开[日本邮政编码互动地图](/maps/japan-postal-codes)：47 个都道府县按八大地区着色，输入 7 位邮编或地名即可在地图上定位，点开一个县还能看它的市区町村与邮区段。

## 一、日本邮政编码怎么读

日本的邮政编码（郵便番号，俗称〒）是 **7 位数字，写成 `3+4` 两段**（如 `〒100-0001`）。1998 年 2 月起从 3 位/5 位制统一改为 7 位制：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>位次</th><th>含义</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>第 1–3 位</code></td><td>分拣区域</td><td>大致对应地域中央邮局（集配局）的辖区，前两位能看出哪个都道府县</td></tr>
    <tr><td><code>第 4–7 位</code></td><td>町域 / 丁目</td><td>市区町村内具体的町、丁目，一栋大楼或一条街区可以独占一个码</td></tr>
  </tbody>
</table>
</div>

例：`〒100-0001` 读作：`100` 东京都千代田区一带（东京中央邮局辖区）、`0001` 千代田町。后 4 位是町域级编号，**同一个五位数段（如 `100-00`）内可以有几十上百个不同的邮编**，彼此只差最后两位。

**三个容易踩的坑：**

- **末尾 `0000` 的码是真实邮编**：如 `060-0000`（札幌市中央区），表示「该市区町村中没有单独编列邮编的区域」，是全境兜底码，不是占位符。全国共有 711 种。
- **一个邮编可以跨市共用**：134 个邮编同时覆盖两个以上市区町村的交界地带，本表中会重复出现在每个市区町村名下。
- **大企业 / 大楼有专属邮编**：东京站、霞关的政府机关、大型商社等使用「大口事業所個別番号」（事业所专用邮编），不在本表收录范围内——那些码只寄给特定单位，普通地址查不到也用不上。

## 二、前两位号段与都道府县的对照

前两位数字基本能锁定都道府县，但**不是严格的一一对应**：东京占 10–20 共 11 段，而号段不够分的县会向邻县段「借号」（如新潟 94–95、宮城 98、沖縄 90），还有少数段被两县共享（31 茨城/栃木、43 静岡/愛知、68 鳥取/島根等）。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前两位</th><th>都道府县</th></tr>
  </thead>
  <tbody>
    <tr><td><code>00</code></td><td>北海道</td></tr>
    <tr><td><code>01</code></td><td>青森県、秋田県</td></tr>
    <tr><td><code>02</code></td><td>岩手県</td></tr>
    <tr><td><code>03</code></td><td>青森県</td></tr>
    <tr><td><code>04</code></td><td>北海道</td></tr>
    <tr><td><code>05</code></td><td>北海道</td></tr>
    <tr><td><code>06</code></td><td>北海道</td></tr>
    <tr><td><code>07</code></td><td>北海道</td></tr>
    <tr><td><code>08</code></td><td>北海道</td></tr>
    <tr><td><code>09</code></td><td>北海道</td></tr>
    <tr><td><code>10</code></td><td>東京都</td></tr>
    <tr><td><code>11</code></td><td>東京都</td></tr>
    <tr><td><code>12</code></td><td>東京都</td></tr>
    <tr><td><code>13</code></td><td>東京都</td></tr>
    <tr><td><code>14</code></td><td>東京都</td></tr>
    <tr><td><code>15</code></td><td>東京都</td></tr>
    <tr><td><code>16</code></td><td>東京都</td></tr>
    <tr><td><code>17</code></td><td>東京都</td></tr>
    <tr><td><code>18</code></td><td>東京都</td></tr>
    <tr><td><code>19</code></td><td>東京都</td></tr>
    <tr><td><code>20</code></td><td>東京都</td></tr>
    <tr><td><code>21</code></td><td>神奈川県</td></tr>
    <tr><td><code>22</code></td><td>神奈川県</td></tr>
    <tr><td><code>23</code></td><td>神奈川県</td></tr>
    <tr><td><code>24</code></td><td>神奈川県</td></tr>
    <tr><td><code>25</code></td><td>神奈川県</td></tr>
    <tr><td><code>26</code></td><td>千葉県</td></tr>
    <tr><td><code>27</code></td><td>千葉県</td></tr>
    <tr><td><code>28</code></td><td>千葉県</td></tr>
    <tr><td><code>29</code></td><td>千葉県</td></tr>
    <tr><td><code>30</code></td><td>茨城県</td></tr>
    <tr><td><code>31</code></td><td>茨城県、栃木県</td></tr>
    <tr><td><code>32</code></td><td>栃木県</td></tr>
    <tr><td><code>33</code></td><td>埼玉県</td></tr>
    <tr><td><code>34</code></td><td>栃木県、埼玉県</td></tr>
    <tr><td><code>35</code></td><td>埼玉県</td></tr>
    <tr><td><code>36</code></td><td>埼玉県</td></tr>
    <tr><td><code>37</code></td><td>群馬県、埼玉県</td></tr>
    <tr><td><code>38</code></td><td>群馬県、新潟県、長野県</td></tr>
    <tr><td><code>39</code></td><td>長野県</td></tr>
    <tr><td><code>40</code></td><td>山梨県</td></tr>
    <tr><td><code>41</code></td><td>静岡県</td></tr>
    <tr><td><code>42</code></td><td>静岡県</td></tr>
    <tr><td><code>43</code></td><td>静岡県、愛知県</td></tr>
    <tr><td><code>44</code></td><td>愛知県</td></tr>
    <tr><td><code>45</code></td><td>愛知県</td></tr>
    <tr><td><code>46</code></td><td>愛知県</td></tr>
    <tr><td><code>47</code></td><td>愛知県</td></tr>
    <tr><td><code>48</code></td><td>愛知県</td></tr>
    <tr><td><code>49</code></td><td>愛知県、三重県</td></tr>
    <tr><td><code>50</code></td><td>岐阜県</td></tr>
    <tr><td><code>51</code></td><td>三重県</td></tr>
    <tr><td><code>52</code></td><td>滋賀県、京都府</td></tr>
    <tr><td><code>53</code></td><td>大阪府</td></tr>
    <tr><td><code>54</code></td><td>大阪府</td></tr>
    <tr><td><code>55</code></td><td>大阪府</td></tr>
    <tr><td><code>56</code></td><td>大阪府、兵庫県</td></tr>
    <tr><td><code>57</code></td><td>大阪府</td></tr>
    <tr><td><code>58</code></td><td>大阪府</td></tr>
    <tr><td><code>59</code></td><td>大阪府</td></tr>
    <tr><td><code>60</code></td><td>京都府</td></tr>
    <tr><td><code>61</code></td><td>京都府、大阪府</td></tr>
    <tr><td><code>62</code></td><td>京都府</td></tr>
    <tr><td><code>63</code></td><td>大阪府、奈良県</td></tr>
    <tr><td><code>64</code></td><td>三重県、奈良県、和歌山県</td></tr>
    <tr><td><code>65</code></td><td>兵庫県</td></tr>
    <tr><td><code>66</code></td><td>兵庫県</td></tr>
    <tr><td><code>67</code></td><td>兵庫県</td></tr>
    <tr><td><code>68</code></td><td>鳥取県、島根県</td></tr>
    <tr><td><code>69</code></td><td>島根県</td></tr>
    <tr><td><code>70</code></td><td>岡山県</td></tr>
    <tr><td><code>71</code></td><td>岡山県</td></tr>
    <tr><td><code>72</code></td><td>広島県</td></tr>
    <tr><td><code>73</code></td><td>広島県</td></tr>
    <tr><td><code>74</code></td><td>山口県</td></tr>
    <tr><td><code>75</code></td><td>山口県</td></tr>
    <tr><td><code>76</code></td><td>香川県</td></tr>
    <tr><td><code>77</code></td><td>徳島県</td></tr>
    <tr><td><code>78</code></td><td>高知県</td></tr>
    <tr><td><code>79</code></td><td>愛媛県</td></tr>
    <tr><td><code>80</code></td><td>福岡県</td></tr>
    <tr><td><code>81</code></td><td>福岡県、長崎県</td></tr>
    <tr><td><code>82</code></td><td>福岡県</td></tr>
    <tr><td><code>83</code></td><td>福岡県、大分県</td></tr>
    <tr><td><code>84</code></td><td>佐賀県、長崎県</td></tr>
    <tr><td><code>85</code></td><td>長崎県</td></tr>
    <tr><td><code>86</code></td><td>熊本県</td></tr>
    <tr><td><code>87</code></td><td>福岡県、大分県</td></tr>
    <tr><td><code>88</code></td><td>宮崎県</td></tr>
    <tr><td><code>89</code></td><td>鹿児島県</td></tr>
    <tr><td><code>90</code></td><td>沖縄県</td></tr>
    <tr><td><code>91</code></td><td>福井県</td></tr>
    <tr><td><code>92</code></td><td>石川県、福井県</td></tr>
    <tr><td><code>93</code></td><td>富山県、石川県</td></tr>
    <tr><td><code>94</code></td><td>新潟県、長野県</td></tr>
    <tr><td><code>95</code></td><td>新潟県</td></tr>
    <tr><td><code>96</code></td><td>福島県</td></tr>
    <tr><td><code>97</code></td><td>福島県</td></tr>
    <tr><td><code>98</code></td><td>宮城県</td></tr>
    <tr><td><code>99</code></td><td>山形県</td></tr>
  </tbody>
</table>
</div>

**段内邮编最密集的号段**（多为大城市中心商务区，一个町一个码甚至一层一个码）：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>号段</th><th>都道府县</th><th>市区町村</th><th>段内邮编数</th></tr>
  </thead>
  <tbody>
    <tr><td>京都市下京区</td><td>京都府</td><td><code>600-81</code></td><td>98</td></tr>
    <tr><td>京都市下京区</td><td>京都府</td><td><code>600-84</code></td><td>97</td></tr>
    <tr><td>京都市下京区</td><td>京都府</td><td><code>600-80</code></td><td>96</td></tr>
    <tr><td>中津市</td><td>大分県</td><td><code>871-00</code></td><td>92</td></tr>
    <tr><td>掛川市</td><td>静岡県</td><td><code>436-00</code></td><td>91</td></tr>
    <tr><td>名古屋市守山区</td><td>愛知県</td><td><code>463-00</code></td><td>90</td></tr>
    <tr><td>京都市南区</td><td>京都府</td><td><code>601-83</code></td><td>90</td></tr>
    <tr><td>山形市</td><td>山形県</td><td><code>990-08</code></td><td>88</td></tr>
    <tr><td>瀬戸市</td><td>愛知県</td><td><code>489-08</code></td><td>88</td></tr>
    <tr><td>上越市</td><td>新潟県</td><td><code>943-08</code></td><td>87</td></tr>
  </tbody>
</table>
</div>

## 三、日本邮编与中国邮编的对照

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>对比项</th><th>日本</th><th>中国</th></tr>
  </thead>
  <tbody>
    <tr><td>位数</td><td>7 位（3+4）</td><td>6 位</td></tr>
    <tr><td>精度</td><td>町域、丁目，可达单栋大楼</td><td>投递局（县区内支局）</td></tr>
    <tr><td>前几位含义</td><td>前 3 位：地域中央邮局辖区</td><td>前 2 位省、第 3 位邮区、第 4 位县市</td></tr>
    <tr><td>书写惯例</td><td>`〒` 符号 + 连字符 `100-0001`</td><td>纯 6 位数字</td></tr>
    <tr><td>反向查询</td><td>邮编 → 町名（官方支持）</td><td>邮编 → 投递局，地址优先</td></tr>
  </tbody>
</table>
</div>

日本邮编比中国邮编细一到两个数量级：全国 120725 个 7 位码对应约 1,892 个市区町村，平均每个市区町村六十多个码，而中国大陆是 1.7 万个邮编摊到近 3 千个县区。给 GIS 开发者的实用推论：**在日本，邮编是可以当地理编码（geocoding）入口用的**——输入 7 位码能定位到町域级；在中国，邮编最多到县区，做不了地址解析。

## 四、全国邮政编码表（按都道府县）

按 47 个都道府县分节，列出每个市区町村的全部**五位数段**：`段内邮编数` 是该段内不同 7 位邮编的个数，`町域示例` 列出段内一至两个町名帮助定位。查具体町域的 7 位邮编，先按地名找到号段，再到[日本邮政官网邮编查询](https://www.post.japanpost.jp/zipcode/)核对；输入邮编查询时，带不带连字符都可以（`100-00` 和 `10000` 都认）。

### 北海道（188 个市区町村，525 个号段，7974 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>札幌市中央区</td><td><code>060-00</code><span class="search-alias">06000</span></td><td>39</td><td>北二十二条西・北二十一条西</td></tr>
    <tr><td>札幌市中央区</td><td><code>064-08</code><span class="search-alias">06408</span></td><td>18</td><td>南十一条西・北三条西</td></tr>
    <tr><td>札幌市中央区</td><td><code>064-09</code><span class="search-alias">06409</span></td><td>32</td><td>南二十六条西・南二十九条西</td></tr>
    <tr><td>札幌市北区</td><td><code>001-00</code><span class="search-alias">00100</span></td><td>33</td><td>北三十九条西・北三十二条西</td></tr>
    <tr><td>札幌市北区</td><td><code>001-09</code><span class="search-alias">00109</span></td><td>27</td><td>新琴似十二条・新琴似十一条</td></tr>
    <tr><td>札幌市北区</td><td><code>002-08</code><span class="search-alias">00208</span></td><td>12</td><td>屯田十一条・屯田二条</td></tr>
    <tr><td>札幌市北区</td><td><code>002-80</code><span class="search-alias">00280</span></td><td>56</td><td>あいの里二条・あいの里四条</td></tr>
    <tr><td>札幌市北区</td><td><code>060-08</code><span class="search-alias">06008</span></td><td>15</td><td>北十六条西・北十四条西</td></tr>
    <tr><td>札幌市東区</td><td><code>007-00</code><span class="search-alias">00700</span></td><td>12</td><td>東雁来十三条・東雁来十一条</td></tr>
    <tr><td>札幌市東区</td><td><code>007-08</code><span class="search-alias">00708</span></td><td>72</td><td>北三十四条東・北五十一条東</td></tr>
    <tr><td>札幌市東区</td><td><code>060-09</code><span class="search-alias">06009</span></td><td>5</td><td>北六条東・北九条東</td></tr>
    <tr><td>札幌市東区</td><td><code>065-00</code><span class="search-alias">06500</span></td><td>33</td><td>北二十六条東・北三十二条東</td></tr>
    <tr><td>札幌市白石区</td><td><code>003-00</code><span class="search-alias">00300</span></td><td>20</td><td>南郷通（北）・平和通（南）</td></tr>
    <tr><td>札幌市白石区</td><td><code>003-08</code><span class="search-alias">00308</span></td><td>52</td><td>菊水元町七条・菊水元町一条</td></tr>
    <tr><td>札幌市豊平区</td><td><code>062-00</code><span class="search-alias">06200</span></td><td>34</td><td>月寒中央通・月寒西五条</td></tr>
    <tr><td>札幌市豊平区</td><td><code>062-09</code><span class="search-alias">06209</span></td><td>21</td><td>中の島一条・中の島二条</td></tr>
    <tr><td>札幌市南区</td><td><code>005-00</code><span class="search-alias">00500</span></td><td>31</td><td>真駒内（１７番地）・南三十一条西</td></tr>
    <tr><td>札幌市南区</td><td><code>005-08</code><span class="search-alias">00508</span></td><td>46</td><td>藤野（４００、４００−２番地）・真駒内（その他）</td></tr>
    <tr><td>札幌市南区</td><td><code>061-22</code><span class="search-alias">06122</span></td><td>18</td><td>簾舞（その他）・藤野（その他）</td></tr>
    <tr><td>札幌市南区</td><td><code>061-23</code><span class="search-alias">06123</span></td><td>3</td><td>定山渓温泉東・定山渓温泉西</td></tr>
    <tr><td>札幌市西区</td><td><code>063-00</code><span class="search-alias">06300</span></td><td>37</td><td>山の手七条・山の手四条</td></tr>
    <tr><td>札幌市西区</td><td><code>063-08</code><span class="search-alias">06308</span></td><td>45</td><td>二十四軒二条・二十四軒一条</td></tr>
    <tr><td>札幌市厚別区</td><td><code>004-00</code><span class="search-alias">00400</span></td><td>39</td><td>下野幌テクノパーク・厚別中央二条</td></tr>
    <tr><td>札幌市手稲区</td><td><code>006-00</code><span class="search-alias">00600</span></td><td>33</td><td>手稲本町六条・西宮の沢三条</td></tr>
    <tr><td>札幌市手稲区</td><td><code>006-08</code><span class="search-alias">00608</span></td><td>39</td><td>新発寒六条・新発寒五条</td></tr>
    <tr><td>札幌市清田区</td><td><code>004-00</code><span class="search-alias">00400</span></td><td>1</td><td></td></tr>
    <tr><td>札幌市清田区</td><td><code>004-08</code><span class="search-alias">00408</span></td><td>50</td><td>美しが丘四条・美しが丘五条</td></tr>
    <tr><td>函館市</td><td><code>040-00</code><span class="search-alias">04000</span></td><td>53</td><td>日乃出町・千代台町</td></tr>
    <tr><td>函館市</td><td><code>041-02</code><span class="search-alias">04102</span></td><td>8</td><td>小安山町・古川町</td></tr>
    <tr><td>函館市</td><td><code>041-03</code><span class="search-alias">04103</span></td><td>9</td><td>新二見町・瀬田来町</td></tr>
    <tr><td>函館市</td><td><code>041-04</code><span class="search-alias">04104</span></td><td>8</td><td>日和山町・女那川町</td></tr>
    <tr><td>函館市</td><td><code>041-05</code><span class="search-alias">04105</span></td><td>6</td><td>古武井町・日ノ浜町</td></tr>
    <tr><td>函館市</td><td><code>041-06</code><span class="search-alias">04106</span></td><td>9</td><td>新恵山町・恵山岬町</td></tr>
    <tr><td>函館市</td><td><code>041-08</code><span class="search-alias">04108</span></td><td>28</td><td>亀田中野町・亀田港町</td></tr>
    <tr><td>函館市</td><td><code>041-16</code><span class="search-alias">04116</span></td><td>10</td><td>尾札部町・古部町</td></tr>
    <tr><td>函館市</td><td><code>042-09</code><span class="search-alias">04209</span></td><td>37</td><td>瀬戸川町・志海苔町</td></tr>
    <tr><td>小樽市</td><td><code>047-00</code><span class="search-alias">04700</span></td><td>41</td><td>梅ケ枝町・信香町</td></tr>
    <tr><td>小樽市</td><td><code>047-01</code><span class="search-alias">04701</span></td><td>7</td><td>朝里川温泉・船浜町</td></tr>
    <tr><td>小樽市</td><td><code>047-02</code><span class="search-alias">04702</span></td><td>6</td><td>桂岡町・星野町</td></tr>
    <tr><td>小樽市</td><td><code>048-25</code><span class="search-alias">04825</span></td><td>2</td><td>蘭島・忍路</td></tr>
    <tr><td>小樽市</td><td><code>048-26</code><span class="search-alias">04826</span></td><td>3</td><td>オタモイ・塩谷</td></tr>
    <tr><td>小樽市</td><td><code>061-32</code><span class="search-alias">06132</span></td><td>1</td><td>銭函</td></tr>
    <tr><td>旭川市</td><td><code>070-00</code><span class="search-alias">07000</span></td><td>49</td><td>パルプ町１条・パルプ町２条</td></tr>
    <tr><td>旭川市</td><td><code>070-08</code><span class="search-alias">07008</span></td><td>29</td><td>川端町３条・川端町５条</td></tr>
    <tr><td>旭川市</td><td><code>070-09</code><span class="search-alias">07009</span></td><td>5</td><td>４区１条・４区３条</td></tr>
    <tr><td>旭川市</td><td><code>070-80</code><span class="search-alias">07080</span></td><td>45</td><td>神居町春志内・江丹別町嵐山</td></tr>
    <tr><td>旭川市</td><td><code>071-01</code><span class="search-alias">07101</span></td><td>7</td><td>西神楽北１条・西神楽南１条</td></tr>
    <tr><td>旭川市</td><td><code>071-11</code><span class="search-alias">07111</span></td><td>7</td><td>江丹別町西里・江丹別町中央</td></tr>
    <tr><td>旭川市</td><td><code>071-81</code><span class="search-alias">07181</span></td><td>43</td><td>東鷹栖１０線・東鷹栖東３条</td></tr>
    <tr><td>旭川市</td><td><code>074-11</code><span class="search-alias">07411</span></td><td>2</td><td>神居町西丘（その他）・神居町豊里</td></tr>
    <tr><td>旭川市</td><td><code>078-01</code><span class="search-alias">07801</span></td><td>2</td><td>神居町神居古潭・神居町西丘</td></tr>
    <tr><td>旭川市</td><td><code>078-12</code><span class="search-alias">07812</span></td><td>4</td><td>東旭川町東桜岡（その他）・東旭川町豊田（その他）</td></tr>
    <tr><td>旭川市</td><td><code>078-82</code><span class="search-alias">07882</span></td><td>45</td><td>東旭川町上兵村・東旭川町下兵村</td></tr>
    <tr><td>旭川市</td><td><code>078-83</code><span class="search-alias">07883</span></td><td>70</td><td>神楽岡１２条・神楽岡１３条</td></tr>
    <tr><td>旭川市</td><td><code>078-88</code><span class="search-alias">07888</span></td><td>15</td><td>緑が丘南２条・緑が丘南４条</td></tr>
    <tr><td>旭川市</td><td><code>079-84</code><span class="search-alias">07984</span></td><td>26</td><td>流通団地１条・流通団地４条</td></tr>
    <tr><td>室蘭市</td><td><code>050-00</code><span class="search-alias">05000</span></td><td>27</td><td>本輪西町・みゆき町</td></tr>
    <tr><td>室蘭市</td><td><code>051-00</code><span class="search-alias">05100</span></td><td>26</td><td>御前水町・母恋南町</td></tr>
    <tr><td>釧路市</td><td><code>084-09</code><span class="search-alias">08409</span></td><td>27</td><td>星が浦大通・大楽毛南</td></tr>
    <tr><td>釧路市</td><td><code>085-00</code><span class="search-alias">08500</span></td><td>53</td><td>新橋大通・住之江町</td></tr>
    <tr><td>釧路市</td><td><code>085-02</code><span class="search-alias">08502</span></td><td>35</td><td>阿寒町下仁々志別・阿寒町上仁々志別</td></tr>
    <tr><td>釧路市</td><td><code>085-04</code><span class="search-alias">08504</span></td><td>2</td><td>阿寒町オクルシュベ・阿寒町阿寒湖温泉</td></tr>
    <tr><td>釧路市</td><td><code>085-08</code><span class="search-alias">08508</span></td><td>33</td><td>千代ノ浦・弁天ケ浜</td></tr>
    <tr><td>釧路市</td><td><code>088-01</code><span class="search-alias">08801</span></td><td>28</td><td>音別町音別原野基線（二俣川向）・音別町音別原野基線（二俣）</td></tr>
    <tr><td>帯広市</td><td><code>080-00</code><span class="search-alias">08000</span></td><td>49</td><td>西十九条南（３５〜３８、４１、４２丁目）・白樺十六条西</td></tr>
    <tr><td>帯広市</td><td><code>080-08</code><span class="search-alias">08008</span></td><td>43</td><td>自由が丘（１、２丁目）・緑ケ丘三条通</td></tr>
    <tr><td>帯広市</td><td><code>080-21</code><span class="search-alias">08021</span></td><td>17</td><td>美栄町（その他）・岩内町第１基線</td></tr>
    <tr><td>帯広市</td><td><code>080-23</code><span class="search-alias">08023</span></td><td>7</td><td>美栄町（西５〜８線７９〜１１０番地）・富士町（西４〜８線４９〜７８番地）</td></tr>
    <tr><td>帯広市</td><td><code>080-24</code><span class="search-alias">08024</span></td><td>15</td><td>西二十五条南・西二十一条南</td></tr>
    <tr><td>帯広市</td><td><code>089-11</code><span class="search-alias">08911</span></td><td>4</td><td>愛国町・別府町</td></tr>
    <tr><td>帯広市</td><td><code>089-12</code><span class="search-alias">08912</span></td><td>9</td><td>富士町（その他）・大正本町</td></tr>
    <tr><td>北見市</td><td><code>090-00</code><span class="search-alias">09000</span></td><td>62</td><td>北十一条東・美山町西</td></tr>
    <tr><td>北見市</td><td><code>090-08</code><span class="search-alias">09008</span></td><td>32</td><td>とん田東町・とん田西町</td></tr>
    <tr><td>北見市</td><td><code>091-00</code><span class="search-alias">09100</span></td><td>22</td><td>留辺蘂町旭中央・留辺蘂町旭３区</td></tr>
    <tr><td>北見市</td><td><code>091-01</code><span class="search-alias">09101</span></td><td>10</td><td>留辺蘂町温根湯温泉・留辺蘂町富士見</td></tr>
    <tr><td>北見市</td><td><code>093-02</code><span class="search-alias">09302</span></td><td>6</td><td>常呂町土佐・常呂町共立</td></tr>
    <tr><td>北見市</td><td><code>093-03</code><span class="search-alias">09303</span></td><td>6</td><td>常呂町日吉・常呂町豊川</td></tr>
    <tr><td>北見市</td><td><code>099-08</code><span class="search-alias">09908</span></td><td>9</td><td>東相内町・相内町</td></tr>
    <tr><td>北見市</td><td><code>099-15</code><span class="search-alias">09915</span></td><td>7</td><td>上ところ・北上</td></tr>
    <tr><td>北見市</td><td><code>099-21</code><span class="search-alias">09921</span></td><td>9</td><td>端野町忠志・端野町豊実</td></tr>
    <tr><td>北見市</td><td><code>099-22</code><span class="search-alias">09922</span></td><td>1</td><td>端野町緋牛内</td></tr>
    <tr><td>夕張市</td><td><code>068-04</code><span class="search-alias">06804</span></td><td>20</td><td>鹿の谷山手町・鹿の谷東丘町</td></tr>
    <tr><td>夕張市</td><td><code>068-05</code><span class="search-alias">06805</span></td><td>16</td><td>清水沢清湖町・清水沢清陵町</td></tr>
    <tr><td>夕張市</td><td><code>068-06</code><span class="search-alias">06806</span></td><td>10</td><td>鹿島富士見町・鹿島代々木町</td></tr>
    <tr><td>夕張市</td><td><code>068-07</code><span class="search-alias">06807</span></td><td>6</td><td>紅葉山・滝ノ上</td></tr>
    <tr><td>岩見沢市</td><td><code>068-00</code><span class="search-alias">06800</span></td><td>49</td><td>元町二条東・有明町中央</td></tr>
    <tr><td>岩見沢市</td><td><code>068-01</code><span class="search-alias">06801</span></td><td>24</td><td>栗沢町宮村（その他）・栗沢町南本町</td></tr>
    <tr><td>岩見沢市</td><td><code>068-08</code><span class="search-alias">06808</span></td><td>48</td><td>志文本町二条・志文本町四条</td></tr>
    <tr><td>岩見沢市</td><td><code>068-11</code><span class="search-alias">06811</span></td><td>1</td><td>北村北都（新中島）</td></tr>
    <tr><td>岩見沢市</td><td><code>068-12</code><span class="search-alias">06812</span></td><td>10</td><td>北村北都（その他）・北村美唄達布</td></tr>
    <tr><td>岩見沢市</td><td><code>068-31</code><span class="search-alias">06831</span></td><td>31</td><td>栗沢町宮村（２４８、３３９、７２６、７８０、８００、８０６番地）・栗沢町美流渡吉野町</td></tr>
    <tr><td>岩見沢市</td><td><code>069-03</code><span class="search-alias">06903</span></td><td>17</td><td>上幌向南二条・上幌向南一条</td></tr>
    <tr><td>岩見沢市</td><td><code>079-01</code><span class="search-alias">07901</span></td><td>3</td><td>峰延町・大願町</td></tr>
    <tr><td>網走市</td><td><code>093-00</code><span class="search-alias">09300</span></td><td>68</td><td>南十一条西・北十一条東</td></tr>
    <tr><td>網走市</td><td><code>093-01</code><span class="search-alias">09301</span></td><td>6</td><td>能取港町・二見ケ岡</td></tr>
    <tr><td>網走市</td><td><code>093-02</code><span class="search-alias">09302</span></td><td>1</td><td>能取</td></tr>
    <tr><td>網走市</td><td><code>099-24</code><span class="search-alias">09924</span></td><td>4</td><td>東網走・呼人</td></tr>
    <tr><td>網走市</td><td><code>099-31</code><span class="search-alias">09931</span></td><td>9</td><td>豊郷・昭和</td></tr>
    <tr><td>網走市</td><td><code>099-35</code><span class="search-alias">09935</span></td><td>4</td><td>浦士別・音根内</td></tr>
    <tr><td>留萌市</td><td><code>077-00</code><span class="search-alias">07700</span></td><td>38</td><td>留萌原野（１〜１２線）・五十嵐町</td></tr>
    <tr><td>留萌市</td><td><code>078-31</code><span class="search-alias">07831</span></td><td>8</td><td>留萌原野（その他）・留萌村（峠下）</td></tr>
    <tr><td>苫小牧市</td><td><code>053-00</code><span class="search-alias">05300</span></td><td>41</td><td>晴海町（４３番地）・あけぼの町</td></tr>
    <tr><td>苫小牧市</td><td><code>053-08</code><span class="search-alias">05308</span></td><td>29</td><td>有珠の沢町・はまなす町</td></tr>
    <tr><td>苫小牧市</td><td><code>059-12</code><span class="search-alias">05912</span></td><td>13</td><td>はまなす町・ときわ町</td></tr>
    <tr><td>苫小牧市</td><td><code>059-13</code><span class="search-alias">05913</span></td><td>18</td><td>あけぼの町（１、２丁目）・晴海町（その他）</td></tr>
    <tr><td>苫小牧市</td><td><code>066-02</code><span class="search-alias">06602</span></td><td>1</td><td>丸山</td></tr>
    <tr><td>稚内市</td><td><code>097-00</code><span class="search-alias">09700</span></td><td>25</td><td>抜海村（クトネベツ）・抜海村（バッカイ）</td></tr>
    <tr><td>稚内市</td><td><code>098-45</code><span class="search-alias">09845</span></td><td>2</td><td>抜海村（上勇知、下勇知、夕来、オネトマナイ）・声問村（更喜苫内）</td></tr>
    <tr><td>稚内市</td><td><code>098-63</code><span class="search-alias">09863</span></td><td>2</td><td>宗谷村（東浦）・宗谷村（峰岡）</td></tr>
    <tr><td>稚内市</td><td><code>098-65</code><span class="search-alias">09865</span></td><td>11</td><td>声問村（上豊別）・声問村（下豊別）</td></tr>
    <tr><td>稚内市</td><td><code>098-66</code><span class="search-alias">09866</span></td><td>4</td><td>声問村（メクマ）・声問村（声問）</td></tr>
    <tr><td>稚内市</td><td><code>098-67</code><span class="search-alias">09867</span></td><td>6</td><td>宗谷村（増幌浜）・宗谷村（宗谷）</td></tr>
    <tr><td>美唄市</td><td><code>068-21</code><span class="search-alias">06821</span></td><td>1</td><td>光珠内町南（２７９４−１２番地）</td></tr>
    <tr><td>美唄市</td><td><code>072-00</code><span class="search-alias">07200</span></td><td>49</td><td>西美唄町元村美富・上美唄町沼の端</td></tr>
    <tr><td>美唄市</td><td><code>072-08</code><span class="search-alias">07208</span></td><td>41</td><td>南美唄町中央通り・我路町公園通り</td></tr>
    <tr><td>美唄市</td><td><code>079-01</code><span class="search-alias">07901</span></td><td>13</td><td>光珠内町南（その他）・上美唄町（協和、南）</td></tr>
    <tr><td>美唄市</td><td><code>079-02</code><span class="search-alias">07902</span></td><td>11</td><td>茶志内町本町・茶志内町協和</td></tr>
    <tr><td>芦別市</td><td><code>075-00</code><span class="search-alias">07500</span></td><td>25</td><td>南三条東・北四条西</td></tr>
    <tr><td>芦別市</td><td><code>075-01</code><span class="search-alias">07501</span></td><td>7</td><td>中の丘町・東頼城町</td></tr>
    <tr><td>芦別市</td><td><code>075-02</code><span class="search-alias">07502</span></td><td>4</td><td>黄金町・豊岡町</td></tr>
    <tr><td>芦別市</td><td><code>076-00</code><span class="search-alias">07600</span></td><td>1</td><td>泉</td></tr>
    <tr><td>芦別市</td><td><code>079-13</code><span class="search-alias">07913</span></td><td>2</td><td>上芦別町・野花南町</td></tr>
    <tr><td>江別市</td><td><code>067-00</code><span class="search-alias">06700</span></td><td>48</td><td>豊幌はみんぐ町・萌えぎ野中央</td></tr>
    <tr><td>江別市</td><td><code>069-08</code><span class="search-alias">06908</span></td><td>44</td><td>元野幌（その他）・大麻ひかり町</td></tr>
    <tr><td>赤平市</td><td><code>079-11</code><span class="search-alias">07911</span></td><td>27</td><td>西文京町・西豊里町</td></tr>
    <tr><td>赤平市</td><td><code>079-12</code><span class="search-alias">07912</span></td><td>19</td><td>茂尻中央町南・茂尻新春日町</td></tr>
    <tr><td>紋別市</td><td><code>094-00</code><span class="search-alias">09400</span></td><td>21</td><td>上鴻之舞・海洋公園</td></tr>
    <tr><td>紋別市</td><td><code>099-51</code><span class="search-alias">09951</span></td><td>5</td><td>渚滑町宇津々・渚滑町元新</td></tr>
    <tr><td>紋別市</td><td><code>099-53</code><span class="search-alias">09953</span></td><td>10</td><td>上渚滑町中渚滑・上渚滑町上古丹</td></tr>
    <tr><td>紋別市</td><td><code>099-61</code><span class="search-alias">09961</span></td><td>3</td><td>一本松・八十士</td></tr>
    <tr><td>紋別市</td><td><code>099-62</code><span class="search-alias">09962</span></td><td>2</td><td>沼の上・志文</td></tr>
    <tr><td>士別市</td><td><code>095-00</code><span class="search-alias">09500</span></td><td>48</td><td>西士別町・中士別町</td></tr>
    <tr><td>士別市</td><td><code>095-01</code><span class="search-alias">09501</span></td><td>3</td><td>温根別町北静川・温根別町伊文</td></tr>
    <tr><td>士別市</td><td><code>095-03</code><span class="search-alias">09503</span></td><td>1</td><td>上士別町</td></tr>
    <tr><td>士別市</td><td><code>095-04</code><span class="search-alias">09504</span></td><td>6</td><td>朝日町南朝日・朝日町岩尾内</td></tr>
    <tr><td>士別市</td><td><code>098-04</code><span class="search-alias">09804</span></td><td>1</td><td>多寄町</td></tr>
    <tr><td>名寄市</td><td><code>096-00</code><span class="search-alias">09600</span></td><td>60</td><td>西十三条南・西十二条南</td></tr>
    <tr><td>名寄市</td><td><code>098-05</code><span class="search-alias">09805</span></td><td>15</td><td>風連町東風連・風連町西風連</td></tr>
    <tr><td>名寄市</td><td><code>098-06</code><span class="search-alias">09806</span></td><td>2</td><td>風連町日進・風連町東生</td></tr>
    <tr><td>名寄市</td><td><code>098-21</code><span class="search-alias">09821</span></td><td>1</td><td>智恵文</td></tr>
    <tr><td>三笠市</td><td><code>068-21</code><span class="search-alias">06821</span></td><td>56</td><td>幾春別滝見町・幾春別中島町</td></tr>
    <tr><td>根室市</td><td><code>086-00</code><span class="search-alias">08600</span></td><td>11</td><td>初田牛・西厚床</td></tr>
    <tr><td>根室市</td><td><code>087-00</code><span class="search-alias">08700</span></td><td>48</td><td>松ケ枝町・梅ケ枝町</td></tr>
    <tr><td>根室市</td><td><code>087-01</code><span class="search-alias">08701</span></td><td>7</td><td>珸瑤瑁・納沙布</td></tr>
    <tr><td>根室市</td><td><code>088-17</code><span class="search-alias">08817</span></td><td>5</td><td>落石東・落石西</td></tr>
    <tr><td>千歳市</td><td><code>066-00</code><span class="search-alias">06600</span></td><td>72</td><td>協和（８８−２、２７１−１０、３４３−２、４０４−１、４２７−３、４３１−１２、４４３−６、６０８−２、６４１−８、８１４、８４２−５、１１３７−３、１３９２、１６５７、１７５２番地）・みどり台北</td></tr>
    <tr><td>千歳市</td><td><code>066-02</code><span class="search-alias">06602</span></td><td>7</td><td>支笏湖温泉・モラップ</td></tr>
    <tr><td>千歳市</td><td><code>069-11</code><span class="search-alias">06911</span></td><td>4</td><td>協和（その他）・東丘</td></tr>
    <tr><td>滝川市</td><td><code>073-00</code><span class="search-alias">07300</span></td><td>34</td><td>滝の川町西・滝の川町東</td></tr>
    <tr><td>滝川市</td><td><code>079-04</code><span class="search-alias">07904</span></td><td>3</td><td>江部乙町東・江部乙町西</td></tr>
    <tr><td>砂川市</td><td><code>073-00</code><span class="search-alias">07300</span></td><td>1</td><td>富平（その他）</td></tr>
    <tr><td>砂川市</td><td><code>073-01</code><span class="search-alias">07301</span></td><td>65</td><td>空知太（その他）・日の出一条南</td></tr>
    <tr><td>砂川市</td><td><code>079-11</code><span class="search-alias">07911</span></td><td>1</td><td>富平（３３１、４５９−４、５４３番地）</td></tr>
    <tr><td>歌志内市</td><td><code>073-04</code><span class="search-alias">07304</span></td><td>8</td><td>歌神・神威</td></tr>
    <tr><td>深川市</td><td><code>074-00</code><span class="search-alias">07400</span></td><td>25</td><td>深川町オーホ・あけぼの町</td></tr>
    <tr><td>深川市</td><td><code>074-01</code><span class="search-alias">07401</span></td><td>7</td><td>多度志南・ウッカ</td></tr>
    <tr><td>深川市</td><td><code>074-11</code><span class="search-alias">07411</span></td><td>4</td><td>音江町（国見２３〜２９８番地）・音江町（吉住）</td></tr>
    <tr><td>深川市</td><td><code>074-12</code><span class="search-alias">07412</span></td><td>6</td><td>音江町（国見その他）・音江町（音江）</td></tr>
    <tr><td>深川市</td><td><code>078-01</code><span class="search-alias">07801</span></td><td>4</td><td>納内町グリーンタウン・音江町（内園）</td></tr>
    <tr><td>富良野市</td><td><code>076-00</code><span class="search-alias">07600</span></td><td>52</td><td>西学田二区・布部市街地</td></tr>
    <tr><td>富良野市</td><td><code>076-01</code><span class="search-alias">07601</span></td><td>15</td><td>布礼別市街地・麓郷市街地</td></tr>
    <tr><td>富良野市</td><td><code>076-02</code><span class="search-alias">07602</span></td><td>4</td><td>東山（その他）・西達布</td></tr>
    <tr><td>富良野市</td><td><code>079-15</code><span class="search-alias">07915</span></td><td>10</td><td>山部東２１線・山部西１７線</td></tr>
    <tr><td>富良野市</td><td><code>079-21</code><span class="search-alias">07921</span></td><td>1</td><td>東山（１７１０番地）</td></tr>
    <tr><td>登別市</td><td><code>059-00</code><span class="search-alias">05900</span></td><td>27</td><td>札内町（５、９、１１−１２、３６、４２−２、６２、８０、９５、１８４、２３１、３８９−２、４９９、５００番地）・上鷲別町</td></tr>
    <tr><td>登別市</td><td><code>059-04</code><span class="search-alias">05904</span></td><td>6</td><td>札内町（その他）・登別東町</td></tr>
    <tr><td>登別市</td><td><code>059-05</code><span class="search-alias">05905</span></td><td>3</td><td>カルルス町・登別温泉町</td></tr>
    <tr><td>恵庭市</td><td><code>061-13</code><span class="search-alias">06113</span></td><td>18</td><td>恵み野里美・島松東町</td></tr>
    <tr><td>恵庭市</td><td><code>061-14</code><span class="search-alias">06114</span></td><td>37</td><td>黄金中央・北柏木町</td></tr>
    <tr><td>伊達市</td><td><code>044-04</code><span class="search-alias">04404</span></td><td>4</td><td>大滝区愛地町・大滝区清原町</td></tr>
    <tr><td>伊達市</td><td><code>052-00</code><span class="search-alias">05200</span></td><td>28</td><td>上館山町・松ケ枝町</td></tr>
    <tr><td>伊達市</td><td><code>052-03</code><span class="search-alias">05203</span></td><td>10</td><td>大滝区北湯沢温泉町・大滝区三階滝町</td></tr>
    <tr><td>伊達市</td><td><code>059-01</code><span class="search-alias">05901</span></td><td>7</td><td>北有珠町・東有珠町</td></tr>
    <tr><td>伊達市</td><td><code>059-02</code><span class="search-alias">05902</span></td><td>5</td><td>南黄金町・南稀府町</td></tr>
    <tr><td>北広島市</td><td><code>061-11</code><span class="search-alias">06111</span></td><td>39</td><td>中の沢（その他）・Ｆビレッジ</td></tr>
    <tr><td>北広島市</td><td><code>061-12</code><span class="search-alias">06112</span></td><td>18</td><td>大曲工業団地・輪厚工業団地</td></tr>
    <tr><td>石狩市</td><td><code>061-31</code><span class="search-alias">06131</span></td><td>13</td><td>浜益千代志別・浜益御料地</td></tr>
    <tr><td>石狩市</td><td><code>061-32</code><span class="search-alias">06132</span></td><td>47</td><td>樽川（その他）・花畔（その他）</td></tr>
    <tr><td>石狩市</td><td><code>061-33</code><span class="search-alias">06133</span></td><td>17</td><td>厚田聚富（中央、シラツカリ）・八幡（その他）</td></tr>
    <tr><td>石狩市</td><td><code>061-34</code><span class="search-alias">06134</span></td><td>6</td><td>八幡（５丁目１番地）・厚田聚富（その他）</td></tr>
    <tr><td>石狩市</td><td><code>061-35</code><span class="search-alias">06135</span></td><td>3</td><td>厚田嶺泊・厚田古潭</td></tr>
    <tr><td>石狩市</td><td><code>061-36</code><span class="search-alias">06136</span></td><td>5</td><td>厚田別狩・厚田安瀬</td></tr>
    <tr><td>石狩市</td><td><code>077-03</code><span class="search-alias">07703</span></td><td>1</td><td>浜益雄冬</td></tr>
    <tr><td>北斗市</td><td><code>041-12</code><span class="search-alias">04112</span></td><td>18</td><td>南大野・一本木</td></tr>
    <tr><td>北斗市</td><td><code>049-01</code><span class="search-alias">04901</span></td><td>25</td><td>公園通・中野通</td></tr>
    <tr><td>北斗市</td><td><code>049-02</code><span class="search-alias">04902</span></td><td>6</td><td>茂辺地市ノ渡・湯ノ沢</td></tr>
    <tr><td>石狩郡当別町</td><td><code>002-80</code><span class="search-alias">00280</span></td><td>1</td><td>ビトエ（中島）</td></tr>
    <tr><td>石狩郡当別町</td><td><code>061-02</code><span class="search-alias">06102</span></td><td>34</td><td>青山中央（青山奥）・川下（その他）</td></tr>
    <tr><td>石狩郡当別町</td><td><code>061-37</code><span class="search-alias">06137</span></td><td>10</td><td>川下（７８２−１３、５３６３−７〜８、５３８２−３、５４０５−４、５４０７−５、５４４５〜５４４６−４番地）・スウェーデンヒルズ</td></tr>
    <tr><td>石狩郡新篠津村</td><td><code>068-11</code><span class="search-alias">06811</span></td><td>36</td><td>あけぼの・新西篠津</td></tr>
    <tr><td>松前郡松前町</td><td><code>049-15</code><span class="search-alias">04915</span></td><td>19</td><td>弁天・福山</td></tr>
    <tr><td>松前郡松前町</td><td><code>049-16</code><span class="search-alias">04916</span></td><td>5</td><td>館浜・札前</td></tr>
    <tr><td>松前郡松前町</td><td><code>049-17</code><span class="search-alias">04917</span></td><td>9</td><td>江良・小浜</td></tr>
    <tr><td>松前郡福島町</td><td><code>049-13</code><span class="search-alias">04913</span></td><td>12</td><td>丸山団地・日の出</td></tr>
    <tr><td>松前郡福島町</td><td><code>049-14</code><span class="search-alias">04914</span></td><td>6</td><td>吉岡・松浦</td></tr>
    <tr><td>上磯郡知内町</td><td><code>049-11</code><span class="search-alias">04911</span></td><td>8</td><td>小谷石・中ノ川</td></tr>
    <tr><td>上磯郡知内町</td><td><code>049-12</code><span class="search-alias">04912</span></td><td>1</td><td>湯ノ里</td></tr>
    <tr><td>上磯郡木古内町</td><td><code>049-04</code><span class="search-alias">04904</span></td><td>20</td><td>木古内・二乃岱</td></tr>
    <tr><td>亀田郡七飯町</td><td><code>041-11</code><span class="search-alias">04111</span></td><td>16</td><td>上藤城・鳴川町</td></tr>
    <tr><td>亀田郡七飯町</td><td><code>041-13</code><span class="search-alias">04113</span></td><td>5</td><td>東大沼・西大沼</td></tr>
    <tr><td>茅部郡鹿部町</td><td><code>041-14</code><span class="search-alias">04114</span></td><td>6</td><td>大岩・本別</td></tr>
    <tr><td>茅部郡森町</td><td><code>049-21</code><span class="search-alias">04921</span></td><td>2</td><td>赤井川・駒ケ岳</td></tr>
    <tr><td>茅部郡森町</td><td><code>049-22</code><span class="search-alias">04922</span></td><td>3</td><td>砂原東・砂原西</td></tr>
    <tr><td>茅部郡森町</td><td><code>049-23</code><span class="search-alias">04923</span></td><td>19</td><td>鷲ノ木町・尾白内町</td></tr>
    <tr><td>茅部郡森町</td><td><code>049-24</code><span class="search-alias">04924</span></td><td>5</td><td>本茅部町・蛯谷町</td></tr>
    <tr><td>二海郡八雲町</td><td><code>043-03</code><span class="search-alias">04303</span></td><td>5</td><td>熊石黒岩町・熊石相沼町</td></tr>
    <tr><td>二海郡八雲町</td><td><code>043-04</code><span class="search-alias">04304</span></td><td>10</td><td>熊石見日町・熊石鮎川町</td></tr>
    <tr><td>二海郡八雲町</td><td><code>049-25</code><span class="search-alias">04925</span></td><td>6</td><td>上の湯・下の湯</td></tr>
    <tr><td>二海郡八雲町</td><td><code>049-26</code><span class="search-alias">04926</span></td><td>5</td><td>わらび野・野田生</td></tr>
    <tr><td>二海郡八雲町</td><td><code>049-31</code><span class="search-alias">04931</span></td><td>24</td><td>富士見町・東雲町</td></tr>
    <tr><td>二海郡八雲町</td><td><code>049-33</code><span class="search-alias">04933</span></td><td>2</td><td>山崎・黒岩</td></tr>
    <tr><td>山越郡長万部町</td><td><code>049-34</code><span class="search-alias">04934</span></td><td>5</td><td>茶屋川・豊野</td></tr>
    <tr><td>山越郡長万部町</td><td><code>049-35</code><span class="search-alias">04935</span></td><td>15</td><td>静狩（３−１番地）・南栄町</td></tr>
    <tr><td>山越郡長万部町</td><td><code>049-51</code><span class="search-alias">04951</span></td><td>1</td><td>静狩（その他）</td></tr>
    <tr><td>檜山郡江差町</td><td><code>043-00</code><span class="search-alias">04300</span></td><td>39</td><td>江差港北埠頭・五厘沢町</td></tr>
    <tr><td>檜山郡上ノ国町</td><td><code>049-05</code><span class="search-alias">04905</span></td><td>4</td><td>湯ノ岱・早瀬</td></tr>
    <tr><td>檜山郡上ノ国町</td><td><code>049-06</code><span class="search-alias">04906</span></td><td>19</td><td>上ノ国・木ノ子</td></tr>
    <tr><td>檜山郡上ノ国町</td><td><code>049-07</code><span class="search-alias">04907</span></td><td>4</td><td>小砂子・早川</td></tr>
    <tr><td>檜山郡厚沢部町</td><td><code>043-11</code><span class="search-alias">04311</span></td><td>13</td><td>上の山・赤沼町</td></tr>
    <tr><td>檜山郡厚沢部町</td><td><code>043-12</code><span class="search-alias">04312</span></td><td>8</td><td>社の山（その他）・木間内</td></tr>
    <tr><td>檜山郡厚沢部町</td><td><code>043-13</code><span class="search-alias">04313</span></td><td>9</td><td>社の山（中の沢）・南館町</td></tr>
    <tr><td>爾志郡乙部町</td><td><code>043-01</code><span class="search-alias">04301</span></td><td>12</td><td>元和・館浦</td></tr>
    <tr><td>爾志郡乙部町</td><td><code>043-02</code><span class="search-alias">04302</span></td><td>4</td><td>三ツ谷・潮見</td></tr>
    <tr><td>奥尻郡奥尻町</td><td><code>043-14</code><span class="search-alias">04314</span></td><td>7</td><td>湯浜（その他）・球浦</td></tr>
    <tr><td>奥尻郡奥尻町</td><td><code>043-15</code><span class="search-alias">04315</span></td><td>5</td><td>湯浜（神威脇、幌内）・松江</td></tr>
    <tr><td>瀬棚郡今金町</td><td><code>049-41</code><span class="search-alias">04941</span></td><td>7</td><td>美利河・上種川</td></tr>
    <tr><td>瀬棚郡今金町</td><td><code>049-43</code><span class="search-alias">04943</span></td><td>31</td><td>商工団地・日の出町</td></tr>
    <tr><td>久遠郡せたな町</td><td><code>043-04</code><span class="search-alias">04304</span></td><td>1</td><td>大成区長磯</td></tr>
    <tr><td>久遠郡せたな町</td><td><code>043-05</code><span class="search-alias">04305</span></td><td>10</td><td>大成区貝取澗・大成区太田</td></tr>
    <tr><td>久遠郡せたな町</td><td><code>049-44</code><span class="search-alias">04944</span></td><td>4</td><td>北檜山区東丹羽・北檜山区西丹羽</td></tr>
    <tr><td>久遠郡せたな町</td><td><code>049-45</code><span class="search-alias">04945</span></td><td>10</td><td>北檜山区北檜山・北檜山区太櫓</td></tr>
    <tr><td>久遠郡せたな町</td><td><code>049-47</code><span class="search-alias">04947</span></td><td>5</td><td>北檜山区富里・北檜山区二俣</td></tr>
    <tr><td>久遠郡せたな町</td><td><code>049-48</code><span class="search-alias">04948</span></td><td>19</td><td>瀬棚区本町（１０区）・瀬棚区本町（７区）</td></tr>
    <tr><td>島牧郡島牧村</td><td><code>048-06</code><span class="search-alias">04806</span></td><td>16</td><td>永豊町・江の島</td></tr>
    <tr><td>寿都郡寿都町</td><td><code>048-03</code><span class="search-alias">04803</span></td><td>1</td><td>磯谷町</td></tr>
    <tr><td>寿都郡寿都町</td><td><code>048-04</code><span class="search-alias">04804</span></td><td>12</td><td>大磯町・六条町</td></tr>
    <tr><td>寿都郡黒松内町</td><td><code>048-01</code><span class="search-alias">04801</span></td><td>28</td><td>チョポシナイ・西熱郛原野</td></tr>
    <tr><td>磯谷郡蘭越町</td><td><code>048-12</code><span class="search-alias">04812</span></td><td>9</td><td>上目名・目名町</td></tr>
    <tr><td>磯谷郡蘭越町</td><td><code>048-13</code><span class="search-alias">04813</span></td><td>22</td><td>トンカラ・昆布温泉</td></tr>
    <tr><td>虻田郡ニセコ町</td><td><code>048-15</code><span class="search-alias">04815</span></td><td>19</td><td>中央通・富士見</td></tr>
    <tr><td>虻田郡真狩村</td><td><code>048-16</code><span class="search-alias">04816</span></td><td>16</td><td>美原・加野</td></tr>
    <tr><td>虻田郡留寿都村</td><td><code>048-17</code><span class="search-alias">04817</span></td><td>11</td><td>留寿都・三ノ原</td></tr>
    <tr><td>虻田郡喜茂別町</td><td><code>044-02</code><span class="search-alias">04402</span></td><td>12</td><td>富士見台・末広町</td></tr>
    <tr><td>虻田郡喜茂別町</td><td><code>044-04</code><span class="search-alias">04404</span></td><td>7</td><td>上尻別・福丘</td></tr>
    <tr><td>虻田郡京極町</td><td><code>044-01</code><span class="search-alias">04401</span></td><td>12</td><td>北岡・脇方</td></tr>
    <tr><td>虻田郡倶知安町</td><td><code>044-00</code><span class="search-alias">04400</span></td><td>63</td><td>ニセコひらふ五条・ニセコひらふ三条</td></tr>
    <tr><td>岩内郡共和町</td><td><code>045-00</code><span class="search-alias">04500</span></td><td>2</td><td>梨野舞納・老古美</td></tr>
    <tr><td>岩内郡共和町</td><td><code>045-01</code><span class="search-alias">04501</span></td><td>3</td><td>発足・宮丘</td></tr>
    <tr><td>岩内郡共和町</td><td><code>048-21</code><span class="search-alias">04821</span></td><td>3</td><td>ワイス・小沢</td></tr>
    <tr><td>岩内郡共和町</td><td><code>048-22</code><span class="search-alias">04822</span></td><td>3</td><td>南幌似・前田</td></tr>
    <tr><td>岩内郡岩内町</td><td><code>045-00</code><span class="search-alias">04500</span></td><td>13</td><td>敷島内・万代</td></tr>
    <tr><td>古宇郡泊村</td><td><code>045-02</code><span class="search-alias">04502</span></td><td>6</td><td>興志内村・堀株村</td></tr>
    <tr><td>古宇郡神恵内村</td><td><code>045-03</code><span class="search-alias">04503</span></td><td>4</td><td>神恵内村・赤石村</td></tr>
    <tr><td>積丹郡積丹町</td><td><code>046-02</code><span class="search-alias">04602</span></td><td>3</td><td>婦美町・美国町</td></tr>
    <tr><td>積丹郡積丹町</td><td><code>046-03</code><span class="search-alias">04603</span></td><td>8</td><td>幌武意町・日司町</td></tr>
    <tr><td>古平郡古平町</td><td><code>046-01</code><span class="search-alias">04601</span></td><td>12</td><td>入船町・群来町</td></tr>
    <tr><td>余市郡仁木町</td><td><code>048-23</code><span class="search-alias">04823</span></td><td>5</td><td>大江（２丁目６５１、６６２、６６８番地、３丁目１０３、１１８、２１０、２５４、２６７、３７２、４４４、４６９番地）・長沢西</td></tr>
    <tr><td>余市郡仁木町</td><td><code>048-24</code><span class="search-alias">04824</span></td><td>10</td><td>大江（１丁目、２丁目「６５１、６６２、６６８番地」以外、３丁目５、１３−４、２０、６７８、６８７番地）・東町緑ケ丘</td></tr>
    <tr><td>余市郡余市町</td><td><code>046-00</code><span class="search-alias">04600</span></td><td>18</td><td>入舟町・豊丘町</td></tr>
    <tr><td>余市郡赤井川村</td><td><code>046-05</code><span class="search-alias">04605</span></td><td>13</td><td>赤井川・日ノ出</td></tr>
    <tr><td>空知郡南幌町</td><td><code>069-02</code><span class="search-alias">06902</span></td><td>25</td><td>南１３線西・南１２線西</td></tr>
    <tr><td>空知郡奈井江町</td><td><code>079-03</code><span class="search-alias">07903</span></td><td>14</td><td>キナウスナイ・茶志内</td></tr>
    <tr><td>空知郡上砂川町</td><td><code>073-02</code><span class="search-alias">07302</span></td><td>12</td><td>緑が丘・鶉本町</td></tr>
    <tr><td>夕張郡由仁町</td><td><code>069-11</code><span class="search-alias">06911</span></td><td>10</td><td>西三川（その他）・本三川（その他）</td></tr>
    <tr><td>夕張郡由仁町</td><td><code>069-12</code><span class="search-alias">06912</span></td><td>18</td><td>熊本（１０、３８、３１４、６２３、６２６番地）・本三川（８９、２１０、２１２番地）</td></tr>
    <tr><td>夕張郡長沼町</td><td><code>069-13</code><span class="search-alias">06913</span></td><td>36</td><td>東１１線北・東１０線北</td></tr>
    <tr><td>夕張郡長沼町</td><td><code>069-14</code><span class="search-alias">06914</span></td><td>29</td><td>東１１線南・西１３線南</td></tr>
    <tr><td>夕張郡栗山町</td><td><code>068-03</code><span class="search-alias">06803</span></td><td>11</td><td>桜山（２００、２６９番地）・円山東山</td></tr>
    <tr><td>夕張郡栗山町</td><td><code>069-15</code><span class="search-alias">06915</span></td><td>18</td><td>桜山（その他）・雨煙別</td></tr>
    <tr><td>樺戸郡月形町</td><td><code>061-05</code><span class="search-alias">06105</span></td><td>26</td><td>五耕地山・南札比内</td></tr>
    <tr><td>樺戸郡月形町</td><td><code>068-12</code><span class="search-alias">06812</span></td><td>1</td><td>雁里</td></tr>
    <tr><td>樺戸郡浦臼町</td><td><code>061-06</code><span class="search-alias">06106</span></td><td>15</td><td>晩生内第３・晩生内第１</td></tr>
    <tr><td>樺戸郡新十津川町</td><td><code>073-01</code><span class="search-alias">07301</span></td><td>1</td><td>弥生（堤防用地）</td></tr>
    <tr><td>樺戸郡新十津川町</td><td><code>073-11</code><span class="search-alias">07311</span></td><td>8</td><td>弥生（その他）・トップ</td></tr>
    <tr><td>樺戸郡新十津川町</td><td><code>073-13</code><span class="search-alias">07313</span></td><td>3</td><td>学園・吉野</td></tr>
    <tr><td>樺戸郡新十津川町</td><td><code>078-26</code><span class="search-alias">07826</span></td><td>1</td><td>美沢</td></tr>
    <tr><td>雨竜郡妹背牛町</td><td><code>079-05</code><span class="search-alias">07905</span></td><td>12</td><td>１０区・１１区</td></tr>
    <tr><td>雨竜郡秩父別町</td><td><code>078-21</code><span class="search-alias">07821</span></td><td>16</td><td>南１条・南２条</td></tr>
    <tr><td>雨竜郡雨竜町</td><td><code>078-25</code><span class="search-alias">07825</span></td><td>1</td><td>第５町内（３）</td></tr>
    <tr><td>雨竜郡雨竜町</td><td><code>078-26</code><span class="search-alias">07826</span></td><td>12</td><td>第５町内（その他）・第１１町内</td></tr>
    <tr><td>雨竜郡北竜町</td><td><code>078-25</code><span class="search-alias">07825</span></td><td>10</td><td>美葉牛・恵岱別</td></tr>
    <tr><td>雨竜郡沼田町</td><td><code>078-22</code><span class="search-alias">07822</span></td><td>16</td><td>恵比島・南一条</td></tr>
    <tr><td>上川郡鷹栖町</td><td><code>071-12</code><span class="search-alias">07112</span></td><td>35</td><td>北野西一条・北野東五条</td></tr>
    <tr><td>上川郡東神楽町</td><td><code>071-15</code><span class="search-alias">07115</span></td><td>56</td><td>ひじり野北二条・ひじり野南一条</td></tr>
    <tr><td>上川郡当麻町</td><td><code>078-13</code><span class="search-alias">07813</span></td><td>17</td><td>四条南・三条西</td></tr>
    <tr><td>上川郡比布町</td><td><code>078-03</code><span class="search-alias">07803</span></td><td>27</td><td>北１４線・北１３線</td></tr>
    <tr><td>上川郡愛別町</td><td><code>078-14</code><span class="search-alias">07814</span></td><td>11</td><td>金富・徳星</td></tr>
    <tr><td>上川郡愛別町</td><td><code>078-16</code><span class="search-alias">07816</span></td><td>4</td><td>愛山町・豊里</td></tr>
    <tr><td>上川郡上川町</td><td><code>078-17</code><span class="search-alias">07817</span></td><td>24</td><td>新光町・中央町</td></tr>
    <tr><td>上川郡東川町</td><td><code>071-14</code><span class="search-alias">07114</span></td><td>55</td><td>西１２号北・キトウシ西</td></tr>
    <tr><td>上川郡美瑛町</td><td><code>071-02</code><span class="search-alias">07102</span></td><td>49</td><td>美瑛原野（原野）・福富（福富瑛進）</td></tr>
    <tr><td>上川郡美瑛町</td><td><code>071-03</code><span class="search-alias">07103</span></td><td>4</td><td>朗根内・俵真布</td></tr>
    <tr><td>上川郡美瑛町</td><td><code>071-04</code><span class="search-alias">07104</span></td><td>11</td><td>美馬牛市街地・美馬牛南</td></tr>
    <tr><td>上川郡美瑛町</td><td><code>071-14</code><span class="search-alias">07114</span></td><td>1</td><td>忠別</td></tr>
    <tr><td>空知郡上富良野町</td><td><code>071-05</code><span class="search-alias">07105</span></td><td>63</td><td>第１安井牧場・第２安井牧場</td></tr>
    <tr><td>空知郡中富良野町</td><td><code>071-07</code><span class="search-alias">07107</span></td><td>35</td><td>田中農場（鈴和、山仁農場、山仁牧場）・ベベルイ（本幸、北１３号沢）</td></tr>
    <tr><td>空知郡南富良野町</td><td><code>079-21</code><span class="search-alias">07921</span></td><td>2</td><td>下金山・金山</td></tr>
    <tr><td>空知郡南富良野町</td><td><code>079-24</code><span class="search-alias">07924</span></td><td>7</td><td>幾寅（住吉町）・幾寅（朝日町）</td></tr>
    <tr><td>空知郡南富良野町</td><td><code>079-25</code><span class="search-alias">07925</span></td><td>2</td><td>北落合・落合</td></tr>
    <tr><td>勇払郡占冠村</td><td><code>079-22</code><span class="search-alias">07922</span></td><td>8</td><td>下トマム・中トマム</td></tr>
    <tr><td>上川郡和寒町</td><td><code>098-01</code><span class="search-alias">09801</span></td><td>21</td><td>日ノ出・東丘</td></tr>
    <tr><td>上川郡剣淵町</td><td><code>098-03</code><span class="search-alias">09803</span></td><td>12</td><td>西原町・屯田町</td></tr>
    <tr><td>上川郡下川町</td><td><code>098-12</code><span class="search-alias">09812</span></td><td>14</td><td>上名寄・共栄町</td></tr>
    <tr><td>上川郡下川町</td><td><code>098-13</code><span class="search-alias">09813</span></td><td>2</td><td>二の橋・一の橋</td></tr>
    <tr><td>中川郡美深町</td><td><code>098-22</code><span class="search-alias">09822</span></td><td>36</td><td>東五条北・東一条北</td></tr>
    <tr><td>中川郡美深町</td><td><code>098-23</code><span class="search-alias">09823</span></td><td>8</td><td>紋穂内・恩根内</td></tr>
    <tr><td>中川郡音威子府村</td><td><code>098-25</code><span class="search-alias">09825</span></td><td>3</td><td>音威子府・咲来</td></tr>
    <tr><td>中川郡中川町</td><td><code>098-26</code><span class="search-alias">09826</span></td><td>6</td><td>安川（３）・安川</td></tr>
    <tr><td>中川郡中川町</td><td><code>098-28</code><span class="search-alias">09828</span></td><td>7</td><td>琴平・国府</td></tr>
    <tr><td>雨竜郡幌加内町</td><td><code>074-04</code><span class="search-alias">07404</span></td><td>18</td><td>上幌加内・政和第一</td></tr>
    <tr><td>雨竜郡幌加内町</td><td><code>074-07</code><span class="search-alias">07407</span></td><td>7</td><td>朱鞠内・添牛内</td></tr>
    <tr><td>増毛郡増毛町</td><td><code>077-01</code><span class="search-alias">07701</span></td><td>4</td><td>舎熊（その他）・信砂</td></tr>
    <tr><td>増毛郡増毛町</td><td><code>077-02</code><span class="search-alias">07702</span></td><td>23</td><td>舎熊（９１７番地）・暑寒海岸町</td></tr>
    <tr><td>増毛郡増毛町</td><td><code>077-03</code><span class="search-alias">07703</span></td><td>3</td><td>岩老・岩尾</td></tr>
    <tr><td>留萌郡小平町</td><td><code>077-04</code><span class="search-alias">07704</span></td><td>6</td><td>平和（２区）・住吉</td></tr>
    <tr><td>留萌郡小平町</td><td><code>078-33</code><span class="search-alias">07833</span></td><td>13</td><td>平和（１区）・小平町</td></tr>
    <tr><td>留萌郡小平町</td><td><code>078-34</code><span class="search-alias">07834</span></td><td>9</td><td>鬼鹿秀浦・鬼鹿千松</td></tr>
    <tr><td>苫前郡苫前町</td><td><code>078-35</code><span class="search-alias">07835</span></td><td>1</td><td>力昼</td></tr>
    <tr><td>苫前郡苫前町</td><td><code>078-36</code><span class="search-alias">07836</span></td><td>9</td><td>古丹別・三渓</td></tr>
    <tr><td>苫前郡苫前町</td><td><code>078-37</code><span class="search-alias">07837</span></td><td>10</td><td>香川（その他）・興津</td></tr>
    <tr><td>苫前郡羽幌町</td><td><code>078-38</code><span class="search-alias">07838</span></td><td>1</td><td>焼尻</td></tr>
    <tr><td>苫前郡羽幌町</td><td><code>078-39</code><span class="search-alias">07839</span></td><td>5</td><td>天売（相影）・天売（前浜）</td></tr>
    <tr><td>苫前郡羽幌町</td><td><code>078-41</code><span class="search-alias">07841</span></td><td>34</td><td>築別炭砿・北五条</td></tr>
    <tr><td>苫前郡初山別村</td><td><code>078-44</code><span class="search-alias">07844</span></td><td>8</td><td>初山別・千代田</td></tr>
    <tr><td>天塩郡遠別町</td><td><code>098-33</code><span class="search-alias">09833</span></td><td>1</td><td>北里（１５号の沢）</td></tr>
    <tr><td>天塩郡遠別町</td><td><code>098-35</code><span class="search-alias">09835</span></td><td>17</td><td>北里（その他）・富士見</td></tr>
    <tr><td>天塩郡天塩町</td><td><code>098-31</code><span class="search-alias">09831</span></td><td>10</td><td>下コクネップ・オヌプナイ</td></tr>
    <tr><td>天塩郡天塩町</td><td><code>098-33</code><span class="search-alias">09833</span></td><td>13</td><td>山手裏通・新栄通</td></tr>
    <tr><td>宗谷郡猿払村</td><td><code>098-61</code><span class="search-alias">09861</span></td><td>6</td><td>浅茅野台地・浜猿払</td></tr>
    <tr><td>宗谷郡猿払村</td><td><code>098-62</code><span class="search-alias">09862</span></td><td>9</td><td>鬼志別北町・鬼志別西町</td></tr>
    <tr><td>宗谷郡猿払村</td><td><code>098-63</code><span class="search-alias">09863</span></td><td>1</td><td>知来別</td></tr>
    <tr><td>枝幸郡浜頓別町</td><td><code>098-57</code><span class="search-alias">09857</span></td><td>33</td><td>クッチャロ湖畔・ポン仁達内</td></tr>
    <tr><td>枝幸郡中頓別町</td><td><code>098-51</code><span class="search-alias">09851</span></td><td>6</td><td>上頓別・小頓別</td></tr>
    <tr><td>枝幸郡中頓別町</td><td><code>098-55</code><span class="search-alias">09855</span></td><td>11</td><td>中頓別・松音知</td></tr>
    <tr><td>枝幸郡枝幸町</td><td><code>098-52</code><span class="search-alias">09852</span></td><td>11</td><td>歌登パンケナイ・歌登辺毛内</td></tr>
    <tr><td>枝幸郡枝幸町</td><td><code>098-54</code><span class="search-alias">09854</span></td><td>5</td><td>歌登上徳志別・歌登志美宇丹</td></tr>
    <tr><td>枝幸郡枝幸町</td><td><code>098-58</code><span class="search-alias">09858</span></td><td>19</td><td>梅ケ枝町・北幸町</td></tr>
    <tr><td>枝幸郡枝幸町</td><td><code>098-59</code><span class="search-alias">09859</span></td><td>5</td><td>乙忠部・上音標</td></tr>
    <tr><td>天塩郡豊富町</td><td><code>098-41</code><span class="search-alias">09841</span></td><td>33</td><td>落合（その他）・三条通り</td></tr>
    <tr><td>天塩郡豊富町</td><td><code>098-44</code><span class="search-alias">09844</span></td><td>12</td><td>落合（４４６８番地）・阿沙流</td></tr>
    <tr><td>礼文郡礼文町</td><td><code>097-11</code><span class="search-alias">09711</span></td><td>1</td><td>船泊村（その他）</td></tr>
    <tr><td>礼文郡礼文町</td><td><code>097-12</code><span class="search-alias">09712</span></td><td>3</td><td>船泊村（ウヱンナイ）・香深村</td></tr>
    <tr><td>利尻郡利尻町</td><td><code>097-03</code><span class="search-alias">09703</span></td><td>1</td><td>仙法志</td></tr>
    <tr><td>利尻郡利尻町</td><td><code>097-04</code><span class="search-alias">09704</span></td><td>2</td><td>沓形</td></tr>
    <tr><td>利尻郡利尻富士町</td><td><code>097-01</code><span class="search-alias">09701</span></td><td>2</td><td>鴛泊</td></tr>
    <tr><td>利尻郡利尻富士町</td><td><code>097-02</code><span class="search-alias">09702</span></td><td>1</td><td>鬼脇</td></tr>
    <tr><td>天塩郡幌延町</td><td><code>098-29</code><span class="search-alias">09829</span></td><td>3</td><td>問寒別・上問寒</td></tr>
    <tr><td>天塩郡幌延町</td><td><code>098-32</code><span class="search-alias">09832</span></td><td>24</td><td>上幌延・一条北</td></tr>
    <tr><td>網走郡美幌町</td><td><code>092-00</code><span class="search-alias">09200</span></td><td>44</td><td>美富（その他）・駒生（その他）</td></tr>
    <tr><td>網走郡美幌町</td><td><code>092-01</code><span class="search-alias">09201</span></td><td>8</td><td>美富（１２７〜１５１、１８３〜５７９番地）・野崎（１０３、１２２番地）</td></tr>
    <tr><td>網走郡津別町</td><td><code>092-02</code><span class="search-alias">09202</span></td><td>25</td><td>東三条・東四条</td></tr>
    <tr><td>網走郡津別町</td><td><code>092-03</code><span class="search-alias">09203</span></td><td>10</td><td>木樋・恩根</td></tr>
    <tr><td>斜里郡斜里町</td><td><code>099-41</code><span class="search-alias">09941</span></td><td>28</td><td>以久科南・以久科北</td></tr>
    <tr><td>斜里郡斜里町</td><td><code>099-43</code><span class="search-alias">09943</span></td><td>7</td><td>ウトロ中島・ウトロ高原</td></tr>
    <tr><td>斜里郡清里町</td><td><code>099-44</code><span class="search-alias">09944</span></td><td>8</td><td>上斜里・水元町</td></tr>
    <tr><td>斜里郡清里町</td><td><code>099-45</code><span class="search-alias">09945</span></td><td>6</td><td>札弦町・神威</td></tr>
    <tr><td>斜里郡小清水町</td><td><code>099-34</code><span class="search-alias">09934</span></td><td>4</td><td>浜小清水・北斗</td></tr>
    <tr><td>斜里郡小清水町</td><td><code>099-36</code><span class="search-alias">09936</span></td><td>14</td><td>もこと山・神浦</td></tr>
    <tr><td>常呂郡訓子府町</td><td><code>099-14</code><span class="search-alias">09914</span></td><td>30</td><td>若富町・東幸町</td></tr>
    <tr><td>常呂郡置戸町</td><td><code>099-11</code><span class="search-alias">09911</span></td><td>26</td><td>中央・新和</td></tr>
    <tr><td>常呂郡置戸町</td><td><code>099-12</code><span class="search-alias">09912</span></td><td>4</td><td>勝山・常元</td></tr>
    <tr><td>常呂郡置戸町</td><td><code>099-13</code><span class="search-alias">09913</span></td><td>7</td><td>境野・秋田</td></tr>
    <tr><td>常呂郡佐呂間町</td><td><code>091-04</code><span class="search-alias">09104</span></td><td>3</td><td>大成・共立</td></tr>
    <tr><td>常呂郡佐呂間町</td><td><code>091-05</code><span class="search-alias">09105</span></td><td>8</td><td>啓生・武士</td></tr>
    <tr><td>常呂郡佐呂間町</td><td><code>093-04</code><span class="search-alias">09304</span></td><td>4</td><td>浜佐呂間・浪速</td></tr>
    <tr><td>常呂郡佐呂間町</td><td><code>093-05</code><span class="search-alias">09305</span></td><td>10</td><td>富武士・宮前町</td></tr>
    <tr><td>紋別郡遠軽町</td><td><code>099-01</code><span class="search-alias">09901</span></td><td>10</td><td>白滝上支湧別・白滝北支湧別</td></tr>
    <tr><td>紋別郡遠軽町</td><td><code>099-02</code><span class="search-alias">09902</span></td><td>13</td><td>丸瀬布天神町・丸瀬布上武利</td></tr>
    <tr><td>紋別郡遠軽町</td><td><code>099-03</code><span class="search-alias">09903</span></td><td>7</td><td>瀬戸瀬東町・瀬戸瀬西町</td></tr>
    <tr><td>紋別郡遠軽町</td><td><code>099-04</code><span class="search-alias">09904</span></td><td>26</td><td>二条通北・岩見通北</td></tr>
    <tr><td>紋別郡遠軽町</td><td><code>099-06</code><span class="search-alias">09906</span></td><td>4</td><td>生田原水穂・生田原安国</td></tr>
    <tr><td>紋別郡遠軽町</td><td><code>099-07</code><span class="search-alias">09907</span></td><td>5</td><td>生田原八重・生田原岩戸</td></tr>
    <tr><td>紋別郡湧別町</td><td><code>093-06</code><span class="search-alias">09306</span></td><td>2</td><td>計呂地・志撫子</td></tr>
    <tr><td>紋別郡湧別町</td><td><code>093-07</code><span class="search-alias">09307</span></td><td>5</td><td>福島（５３６番地）・東芭露</td></tr>
    <tr><td>紋別郡湧別町</td><td><code>099-62</code><span class="search-alias">09962</span></td><td>2</td><td>信部内・緑蔭</td></tr>
    <tr><td>紋別郡湧別町</td><td><code>099-63</code><span class="search-alias">09963</span></td><td>8</td><td>北兵村二区・北兵村一区</td></tr>
    <tr><td>紋別郡湧別町</td><td><code>099-64</code><span class="search-alias">09964</span></td><td>10</td><td>福島（その他）・登栄床</td></tr>
    <tr><td>紋別郡湧別町</td><td><code>099-65</code><span class="search-alias">09965</span></td><td>8</td><td>上湧別屯田市街地・南兵村三区</td></tr>
    <tr><td>紋別郡滝上町</td><td><code>099-55</code><span class="search-alias">09955</span></td><td>7</td><td>濁川みどり町・濁川中央</td></tr>
    <tr><td>紋別郡滝上町</td><td><code>099-56</code><span class="search-alias">09956</span></td><td>11</td><td>あけぼの町・第２区</td></tr>
    <tr><td>紋別郡興部町</td><td><code>098-16</code><span class="search-alias">09816</span></td><td>18</td><td>興部（新泉町）・興部（宮下町）</td></tr>
    <tr><td>紋別郡興部町</td><td><code>098-19</code><span class="search-alias">09819</span></td><td>4</td><td>豊野・富丘</td></tr>
    <tr><td>紋別郡西興部村</td><td><code>098-14</code><span class="search-alias">09814</span></td><td>4</td><td>上興部・奥興部</td></tr>
    <tr><td>紋別郡西興部村</td><td><code>098-15</code><span class="search-alias">09815</span></td><td>7</td><td>忍路子・西興部</td></tr>
    <tr><td>紋別郡雄武町</td><td><code>098-17</code><span class="search-alias">09817</span></td><td>9</td><td>上幌内・上雄武</td></tr>
    <tr><td>紋別郡雄武町</td><td><code>098-18</code><span class="search-alias">09818</span></td><td>1</td><td>中幌内・北幌内</td></tr>
    <tr><td>網走郡大空町</td><td><code>099-23</code><span class="search-alias">09923</span></td><td>29</td><td>女満別眺湖台・女満別西六条</td></tr>
    <tr><td>網走郡大空町</td><td><code>099-32</code><span class="search-alias">09932</span></td><td>17</td><td>東藻琴（中央区）・東藻琴（北２区）</td></tr>
    <tr><td>虻田郡豊浦町</td><td><code>049-53</code><span class="search-alias">04953</span></td><td>3</td><td>礼文華・大岸</td></tr>
    <tr><td>虻田郡豊浦町</td><td><code>049-54</code><span class="search-alias">04954</span></td><td>15</td><td>海岸町・新山梨</td></tr>
    <tr><td>有珠郡壮瞥町</td><td><code>049-57</code><span class="search-alias">04957</span></td><td>1</td><td>洞爺湖温泉</td></tr>
    <tr><td>有珠郡壮瞥町</td><td><code>052-01</code><span class="search-alias">05201</span></td><td>14</td><td>洞爺湖温泉（その他）・昭和新山</td></tr>
    <tr><td>白老郡白老町</td><td><code>059-06</code><span class="search-alias">05906</span></td><td>2</td><td>虎杖浜・竹浦</td></tr>
    <tr><td>白老郡白老町</td><td><code>059-09</code><span class="search-alias">05909</span></td><td>18</td><td>日の出町・末広町</td></tr>
    <tr><td>勇払郡厚真町</td><td><code>059-16</code><span class="search-alias">05916</span></td><td>18</td><td>豊沢・美里</td></tr>
    <tr><td>勇払郡厚真町</td><td><code>059-17</code><span class="search-alias">05917</span></td><td>13</td><td>上厚真・浜厚真</td></tr>
    <tr><td>虻田郡洞爺湖町</td><td><code>049-56</code><span class="search-alias">04956</span></td><td>12</td><td>清水（その他）・大磯町</td></tr>
    <tr><td>虻田郡洞爺湖町</td><td><code>049-57</code><span class="search-alias">04957</span></td><td>4</td><td>清水（３３６番地）・洞爺湖温泉</td></tr>
    <tr><td>虻田郡洞爺湖町</td><td><code>049-58</code><span class="search-alias">04958</span></td><td>11</td><td>洞爺町・岩屋</td></tr>
    <tr><td>勇払郡安平町</td><td><code>059-14</code><span class="search-alias">05914</span></td><td>4</td><td>早来富岡・早来新栄</td></tr>
    <tr><td>勇払郡安平町</td><td><code>059-15</code><span class="search-alias">05915</span></td><td>10</td><td>早来北町・早来緑丘</td></tr>
    <tr><td>勇払郡安平町</td><td><code>059-19</code><span class="search-alias">05919</span></td><td>14</td><td>追分柏が丘・追分緑が丘</td></tr>
    <tr><td>勇払郡むかわ町</td><td><code>054-00</code><span class="search-alias">05400</span></td><td>25</td><td>二宮・駒場</td></tr>
    <tr><td>勇払郡むかわ町</td><td><code>054-01</code><span class="search-alias">05401</span></td><td>4</td><td>穂別豊田（その他）・穂別仁和</td></tr>
    <tr><td>勇払郡むかわ町</td><td><code>054-02</code><span class="search-alias">05402</span></td><td>5</td><td>穂別豊田（新興）・穂別平丘（川向）</td></tr>
    <tr><td>勇払郡むかわ町</td><td><code>054-03</code><span class="search-alias">05403</span></td><td>4</td><td>穂別平丘（その他）・穂別富内</td></tr>
    <tr><td>沙流郡日高町</td><td><code>055-00</code><span class="search-alias">05500</span></td><td>9</td><td>富川駒丘・富川東</td></tr>
    <tr><td>沙流郡日高町</td><td><code>055-23</code><span class="search-alias">05523</span></td><td>15</td><td>日高（１区）・日高（２区）</td></tr>
    <tr><td>沙流郡日高町</td><td><code>059-21</code><span class="search-alias">05921</span></td><td>7</td><td>門別本町・幾千世</td></tr>
    <tr><td>沙流郡日高町</td><td><code>059-22</code><span class="search-alias">05922</span></td><td>5</td><td>厚賀町・美原</td></tr>
    <tr><td>沙流郡日高町</td><td><code>059-23</code><span class="search-alias">05923</span></td><td>2</td><td>正和・三和</td></tr>
    <tr><td>沙流郡平取町</td><td><code>055-01</code><span class="search-alias">05501</span></td><td>8</td><td>紫雲古津・二風谷</td></tr>
    <tr><td>沙流郡平取町</td><td><code>055-03</code><span class="search-alias">05503</span></td><td>5</td><td>貫気別・長知内</td></tr>
    <tr><td>沙流郡平取町</td><td><code>055-04</code><span class="search-alias">05504</span></td><td>5</td><td>振内町・幌毛志</td></tr>
    <tr><td>新冠郡新冠町</td><td><code>059-22</code><span class="search-alias">05922</span></td><td>3</td><td>大狩部（４３６、５１６、５６７番地）・共栄</td></tr>
    <tr><td>新冠郡新冠町</td><td><code>059-23</code><span class="search-alias">05923</span></td><td>4</td><td>里平・美宇</td></tr>
    <tr><td>新冠郡新冠町</td><td><code>059-24</code><span class="search-alias">05924</span></td><td>20</td><td>大狩部（その他）・北星町</td></tr>
    <tr><td>浦河郡浦河町</td><td><code>057-00</code><span class="search-alias">05700</span></td><td>26</td><td>東町ちのみ・東町かしわ</td></tr>
    <tr><td>浦河郡浦河町</td><td><code>057-01</code><span class="search-alias">05701</span></td><td>4</td><td>上杵臼・上西舎</td></tr>
    <tr><td>浦河郡浦河町</td><td><code>058-00</code><span class="search-alias">05800</span></td><td>1</td><td>東幌別（その他）</td></tr>
    <tr><td>浦河郡浦河町</td><td><code>059-34</code><span class="search-alias">05934</span></td><td>6</td><td>荻伏町・野深</td></tr>
    <tr><td>様似郡様似町</td><td><code>058-00</code><span class="search-alias">05800</span></td><td>20</td><td>潮見台・会所町</td></tr>
    <tr><td>幌泉郡えりも町</td><td><code>058-02</code><span class="search-alias">05802</span></td><td>8</td><td>東洋（歌露、坂岸、エンドモ、エンドマカゲ）・歌別</td></tr>
    <tr><td>幌泉郡えりも町</td><td><code>058-03</code><span class="search-alias">05803</span></td><td>3</td><td>東洋（油駒、南東洋、１３２〜１５６、１５８〜３５４、３６６、３６７番地）・えりも岬</td></tr>
    <tr><td>幌泉郡えりも町</td><td><code>058-04</code><span class="search-alias">05804</span></td><td>2</td><td>目黒・庶野</td></tr>
    <tr><td>日高郡新ひだか町</td><td><code>056-00</code><span class="search-alias">05600</span></td><td>24</td><td>静内目名（その他）・静内こうせい町</td></tr>
    <tr><td>日高郡新ひだか町</td><td><code>056-01</code><span class="search-alias">05601</span></td><td>6</td><td>静内目名（１８、１２７、４５３、４６５−２、４６６、４８０番地）・静内農屋</td></tr>
    <tr><td>日高郡新ひだか町</td><td><code>059-25</code><span class="search-alias">05925</span></td><td>7</td><td>静内東別・静内川合</td></tr>
    <tr><td>日高郡新ひだか町</td><td><code>059-31</code><span class="search-alias">05931</span></td><td>10</td><td>三石越海町・三石東蓬莱</td></tr>
    <tr><td>日高郡新ひだか町</td><td><code>059-32</code><span class="search-alias">05932</span></td><td>3</td><td>三石美野和・三石本桐</td></tr>
    <tr><td>日高郡新ひだか町</td><td><code>059-33</code><span class="search-alias">05933</span></td><td>5</td><td>三石稲見・三石清瀬</td></tr>
    <tr><td>河東郡音更町</td><td><code>080-01</code><span class="search-alias">08001</span></td><td>31</td><td>ひびき野仲町・ひびき野西町</td></tr>
    <tr><td>河東郡音更町</td><td><code>080-02</code><span class="search-alias">08002</span></td><td>5</td><td>十勝川温泉北・十勝川温泉南</td></tr>
    <tr><td>河東郡音更町</td><td><code>080-03</code><span class="search-alias">08003</span></td><td>40</td><td>すずらん台南町・すずらん台北町</td></tr>
    <tr><td>河東郡音更町</td><td><code>080-05</code><span class="search-alias">08005</span></td><td>16</td><td>駒場南３条通・駒場南２条通</td></tr>
    <tr><td>河東郡士幌町</td><td><code>080-11</code><span class="search-alias">08011</span></td><td>1</td><td>中士幌</td></tr>
    <tr><td>河東郡士幌町</td><td><code>080-12</code><span class="search-alias">08012</span></td><td>19</td><td>士幌東（１線〜１９線）・士幌東（１条〜６条）</td></tr>
    <tr><td>河東郡上士幌町</td><td><code>080-14</code><span class="search-alias">08014</span></td><td>9</td><td>ぬかびら源泉郷・上士幌</td></tr>
    <tr><td>河東郡鹿追町</td><td><code>081-02</code><span class="search-alias">08102</span></td><td>22</td><td>上然別西・鹿追基線</td></tr>
    <tr><td>河東郡鹿追町</td><td><code>081-03</code><span class="search-alias">08103</span></td><td>6</td><td>中瓜幕西・東瓜幕西</td></tr>
    <tr><td>上川郡新得町</td><td><code>081-00</code><span class="search-alias">08100</span></td><td>25</td><td>西一条南・西一条北</td></tr>
    <tr><td>上川郡新得町</td><td><code>081-01</code><span class="search-alias">08101</span></td><td>10</td><td>屈足旭町東・屈足柏町東</td></tr>
    <tr><td>上川郡清水町</td><td><code>089-01</code><span class="search-alias">08901</span></td><td>31</td><td>南六条西・北四条西</td></tr>
    <tr><td>上川郡清水町</td><td><code>089-02</code><span class="search-alias">08902</span></td><td>3</td><td>上然別・熊牛</td></tr>
    <tr><td>上川郡清水町</td><td><code>089-03</code><span class="search-alias">08903</span></td><td>18</td><td>御影東一条南・御影東二条南</td></tr>
    <tr><td>河西郡芽室町</td><td><code>082-00</code><span class="search-alias">08200</span></td><td>65</td><td>栄（柏友、光栄、豊来、常盤、丸山）・芽室南（南弥生、高岩）</td></tr>
    <tr><td>河西郡芽室町</td><td><code>082-03</code><span class="search-alias">08203</span></td><td>5</td><td>渋山（上渋山）・上伏古</td></tr>
    <tr><td>河西郡芽室町</td><td><code>082-08</code><span class="search-alias">08208</span></td><td>6</td><td>東めむろ二条北・東めむろ一条南</td></tr>
    <tr><td>河西郡中札内村</td><td><code>089-13</code><span class="search-alias">08913</span></td><td>36</td><td>中札内基線・新札内南</td></tr>
    <tr><td>河西郡更別村</td><td><code>089-15</code><span class="search-alias">08915</span></td><td>25</td><td>上更別（南区）・上更別（１区）</td></tr>
    <tr><td>広尾郡大樹町</td><td><code>089-18</code><span class="search-alias">08918</span></td><td>2</td><td>生花・晩成</td></tr>
    <tr><td>広尾郡大樹町</td><td><code>089-21</code><span class="search-alias">08921</span></td><td>44</td><td>二条通・下芽武</td></tr>
    <tr><td>広尾郡大樹町</td><td><code>089-22</code><span class="search-alias">08922</span></td><td>6</td><td>光地園・住吉</td></tr>
    <tr><td>広尾郡広尾町</td><td><code>089-24</code><span class="search-alias">08924</span></td><td>5</td><td>カシュウンナイ・トヨイベツ</td></tr>
    <tr><td>広尾郡広尾町</td><td><code>089-25</code><span class="search-alias">08925</span></td><td>4</td><td>野塚西通・野塚東通</td></tr>
    <tr><td>広尾郡広尾町</td><td><code>089-26</code><span class="search-alias">08926</span></td><td>28</td><td>丸山通北・公園通南</td></tr>
    <tr><td>広尾郡広尾町</td><td><code>089-27</code><span class="search-alias">08927</span></td><td>6</td><td>音調津区画外・ビタタヌンケ</td></tr>
    <tr><td>中川郡幕別町</td><td><code>089-05</code><span class="search-alias">08905</span></td><td>33</td><td>明倫（７８、２０８番地）・札内あかしや町</td></tr>
    <tr><td>中川郡幕別町</td><td><code>089-06</code><span class="search-alias">08906</span></td><td>20</td><td>新和（その他）・西猿別</td></tr>
    <tr><td>中川郡幕別町</td><td><code>089-07</code><span class="search-alias">08907</span></td><td>8</td><td>新和（新田牧場）・明倫（その他）</td></tr>
    <tr><td>中川郡幕別町</td><td><code>089-17</code><span class="search-alias">08917</span></td><td>18</td><td>忠類元忠類・忠類白銀町</td></tr>
    <tr><td>中川郡幕別町</td><td><code>089-18</code><span class="search-alias">08918</span></td><td>1</td><td>忠類晩成</td></tr>
    <tr><td>中川郡池田町</td><td><code>083-00</code><span class="search-alias">08300</span></td><td>23</td><td>清見ケ丘・利別南町</td></tr>
    <tr><td>中川郡池田町</td><td><code>089-31</code><span class="search-alias">08931</span></td><td>6</td><td>美加登・信取</td></tr>
    <tr><td>中川郡豊頃町</td><td><code>089-52</code><span class="search-alias">08952</span></td><td>12</td><td>豊頃佐々田町・中央若葉町</td></tr>
    <tr><td>中川郡豊頃町</td><td><code>089-53</code><span class="search-alias">08953</span></td><td>15</td><td>茂岩新和町・茂岩末広町</td></tr>
    <tr><td>中川郡豊頃町</td><td><code>089-54</code><span class="search-alias">08954</span></td><td>6</td><td>大津元町・大津幸町</td></tr>
    <tr><td>中川郡本別町</td><td><code>089-32</code><span class="search-alias">08932</span></td><td>4</td><td>勇足元町・美蘭別</td></tr>
    <tr><td>中川郡本別町</td><td><code>089-33</code><span class="search-alias">08933</span></td><td>24</td><td>上本別（フラツナイ）・西美里別（その他）</td></tr>
    <tr><td>中川郡本別町</td><td><code>089-34</code><span class="search-alias">08934</span></td><td>2</td><td>西美里別（１１３〜７９１番地、西活込、西上、西中）・美里別（拓農、東活込、東上、東中）</td></tr>
    <tr><td>中川郡本別町</td><td><code>089-36</code><span class="search-alias">08936</span></td><td>13</td><td>追名牛（６７−４〜１１３−７番地）・美里別（２４６−７番地）</td></tr>
    <tr><td>足寄郡足寄町</td><td><code>089-37</code><span class="search-alias">08937</span></td><td>31</td><td>里見が丘・茂喜登牛</td></tr>
    <tr><td>足寄郡足寄町</td><td><code>089-38</code><span class="search-alias">08938</span></td><td>5</td><td>茂喜登牛・芽登本町</td></tr>
    <tr><td>足寄郡足寄町</td><td><code>089-39</code><span class="search-alias">08939</span></td><td>6</td><td>上足寄本町・螺湾本町</td></tr>
    <tr><td>足寄郡足寄町</td><td><code>089-41</code><span class="search-alias">08941</span></td><td>4</td><td>大誉地（１０−１番地）・上利別本町</td></tr>
    <tr><td>足寄郡足寄町</td><td><code>089-42</code><span class="search-alias">08942</span></td><td>2</td><td>大誉地（その他）・大誉地本町</td></tr>
    <tr><td>足寄郡陸別町</td><td><code>089-42</code><span class="search-alias">08942</span></td><td>2</td><td>登良利・薫別</td></tr>
    <tr><td>足寄郡陸別町</td><td><code>089-43</code><span class="search-alias">08943</span></td><td>41</td><td>東一条二区・ポントマム</td></tr>
    <tr><td>十勝郡浦幌町</td><td><code>088-01</code><span class="search-alias">08801</span></td><td>1</td><td>直別</td></tr>
    <tr><td>十勝郡浦幌町</td><td><code>089-35</code><span class="search-alias">08935</span></td><td>11</td><td>川流布・貴老路</td></tr>
    <tr><td>十勝郡浦幌町</td><td><code>089-55</code><span class="search-alias">08955</span></td><td>16</td><td>昆布刈石（３０番地）・ヌタベット</td></tr>
    <tr><td>十勝郡浦幌町</td><td><code>089-56</code><span class="search-alias">08956</span></td><td>25</td><td>千歳町・住吉町</td></tr>
    <tr><td>十勝郡浦幌町</td><td><code>089-58</code><span class="search-alias">08958</span></td><td>5</td><td>昆布刈石（３番地）・チプネオコッペ</td></tr>
    <tr><td>釧路郡釧路町</td><td><code>085-22</code><span class="search-alias">08522</span></td><td>3</td><td>跡永賀村・昆布森村</td></tr>
    <tr><td>釧路郡釧路町</td><td><code>088-06</code><span class="search-alias">08806</span></td><td>26</td><td>上別保原野・東陽大通西</td></tr>
    <tr><td>釧路郡釧路町</td><td><code>088-08</code><span class="search-alias">08808</span></td><td>5</td><td>仙鳳趾村（オタクパウシ）・仙鳳趾村（老者舞）</td></tr>
    <tr><td>釧路郡釧路町</td><td><code>088-21</code><span class="search-alias">08821</span></td><td>16</td><td>鳥通西・わらび</td></tr>
    <tr><td>厚岸郡厚岸町</td><td><code>088-07</code><span class="search-alias">08807</span></td><td>1</td><td>上尾幌</td></tr>
    <tr><td>厚岸郡厚岸町</td><td><code>088-08</code><span class="search-alias">08808</span></td><td>8</td><td>門静（４丁目５５〜１１４番地）・ルークシュポール</td></tr>
    <tr><td>厚岸郡厚岸町</td><td><code>088-11</code><span class="search-alias">08811</span></td><td>45</td><td>チライカリベツ・門静（その他）</td></tr>
    <tr><td>厚岸郡厚岸町</td><td><code>088-13</code><span class="search-alias">08813</span></td><td>1</td><td>トライベツ</td></tr>
    <tr><td>厚岸郡浜中町</td><td><code>086-00</code><span class="search-alias">08600</span></td><td>1</td><td>厚陽</td></tr>
    <tr><td>厚岸郡浜中町</td><td><code>088-13</code><span class="search-alias">08813</span></td><td>17</td><td>散布村（北の沢）・茶内東１線</td></tr>
    <tr><td>厚岸郡浜中町</td><td><code>088-14</code><span class="search-alias">08814</span></td><td>13</td><td>後静村（熊牛原野）・ムギカラシナイ</td></tr>
    <tr><td>厚岸郡浜中町</td><td><code>088-15</code><span class="search-alias">08815</span></td><td>24</td><td>霧多布西二条・霧多布西一条</td></tr>
    <tr><td>厚岸郡浜中町</td><td><code>088-16</code><span class="search-alias">08816</span></td><td>8</td><td>姉別緑栄・姉別基線</td></tr>
    <tr><td>川上郡標茶町</td><td><code>088-22</code><span class="search-alias">08822</span></td><td>11</td><td>塘路（３２番地）・塘路（その他）</td></tr>
    <tr><td>川上郡標茶町</td><td><code>088-23</code><span class="search-alias">08823</span></td><td>28</td><td>多和（その他）・中チャンベツ</td></tr>
    <tr><td>川上郡標茶町</td><td><code>088-24</code><span class="search-alias">08824</span></td><td>5</td><td>虹別（中虹）・虹別（萩野）</td></tr>
    <tr><td>川上郡標茶町</td><td><code>088-31</code><span class="search-alias">08831</span></td><td>16</td><td>栄（１４５、１６９番地）・多和（１２０番地）</td></tr>
    <tr><td>川上郡弟子屈町</td><td><code>088-32</code><span class="search-alias">08832</span></td><td>19</td><td>奥オソベツ・弟子屈原野</td></tr>
    <tr><td>川上郡弟子屈町</td><td><code>088-33</code><span class="search-alias">08833</span></td><td>4</td><td>屈斜路市街地・美留和原野</td></tr>
    <tr><td>川上郡弟子屈町</td><td><code>088-34</code><span class="search-alias">08834</span></td><td>5</td><td>アトサヌプリ原野・サワンチサップ</td></tr>
    <tr><td>阿寒郡鶴居村</td><td><code>085-11</code><span class="search-alias">08511</span></td><td>11</td><td>アトコシヤラカ・支幌呂</td></tr>
    <tr><td>阿寒郡鶴居村</td><td><code>085-12</code><span class="search-alias">08512</span></td><td>13</td><td>中雪裡（西）・中雪裡（南）</td></tr>
    <tr><td>白糠郡白糠町</td><td><code>088-03</code><span class="search-alias">08803</span></td><td>24</td><td>茶路（共栄）・下和天別</td></tr>
    <tr><td>白糠郡白糠町</td><td><code>088-05</code><span class="search-alias">08805</span></td><td>22</td><td>西庶路西四条南・西庶路西三条北</td></tr>
    <tr><td>野付郡別海町</td><td><code>086-01</code><span class="search-alias">08601</span></td><td>1</td><td>上風連</td></tr>
    <tr><td>野付郡別海町</td><td><code>086-02</code><span class="search-alias">08602</span></td><td>12</td><td>別海新栄町・別海鶴舞町</td></tr>
    <tr><td>野付郡別海町</td><td><code>086-03</code><span class="search-alias">08603</span></td><td>6</td><td>矢臼別（その他）・中西別朝日町</td></tr>
    <tr><td>野付郡別海町</td><td><code>086-05</code><span class="search-alias">08605</span></td><td>3</td><td>床丹（その他）・本別海</td></tr>
    <tr><td>野付郡別海町</td><td><code>086-06</code><span class="search-alias">08606</span></td><td>7</td><td>床丹（１番地）・中春別西町</td></tr>
    <tr><td>野付郡別海町</td><td><code>086-16</code><span class="search-alias">08616</span></td><td>5</td><td>尾岱沼潮見町・尾岱沼港町</td></tr>
    <tr><td>野付郡別海町</td><td><code>088-25</code><span class="search-alias">08825</span></td><td>14</td><td>矢臼別（４０の１番地、４１の２番地）・西春別駅前寿町</td></tr>
    <tr><td>野付郡別海町</td><td><code>088-26</code><span class="search-alias">08826</span></td><td>2</td><td>本別・大成</td></tr>
    <tr><td>野付郡別海町</td><td><code>088-27</code><span class="search-alias">08827</span></td><td>5</td><td>上春別旭町・上春別南町</td></tr>
    <tr><td>標津郡中標津町</td><td><code>086-10</code><span class="search-alias">08610</span></td><td>82</td><td>東１８条北・東３９条北</td></tr>
    <tr><td>標津郡中標津町</td><td><code>086-11</code><span class="search-alias">08611</span></td><td>51</td><td>西１２条北・西１０条南</td></tr>
    <tr><td>標津郡中標津町</td><td><code>086-12</code><span class="search-alias">08612</span></td><td>3</td><td>俣落（その他）・武佐</td></tr>
    <tr><td>標津郡中標津町</td><td><code>088-26</code><span class="search-alias">08826</span></td><td>6</td><td>俣落（１６２９−１、１６５３−３、１６８４−５、１８８６−２、１８９３、１８９６−２、１８９６−３、１９０６−８、１９３２−２、１９３６、１９３６−２、１９５１−２、１９５６−２、１９６７−２、１９８０−２、１９９７−３、２０００−２、２０００−８、２００３、２０１５−４、２０２３−２、２０３８−２、２２５３−２、２２５３−５、２２５３−２１、２２５３−２４、２２５３−３５、２２５３−６３）・上標津</td></tr>
    <tr><td>標津郡標津町</td><td><code>086-14</code><span class="search-alias">08614</span></td><td>1</td><td>川北</td></tr>
    <tr><td>標津郡標津町</td><td><code>086-16</code><span class="search-alias">08616</span></td><td>26</td><td>茶志骨（パイロット）・茶志骨（東茶志骨）</td></tr>
    <tr><td>標津郡標津町</td><td><code>086-17</code><span class="search-alias">08617</span></td><td>3</td><td>古多糠・崎無異</td></tr>
    <tr><td>目梨郡羅臼町</td><td><code>086-17</code><span class="search-alias">08617</span></td><td>2</td><td>幌萌町（その他）・峯浜町</td></tr>
    <tr><td>目梨郡羅臼町</td><td><code>086-18</code><span class="search-alias">08618</span></td><td>26</td><td>幌萌町（４０−１、６２３番地）・富士見町</td></tr>
  </tbody>
</table>
</div>

### 青森県（40 个市区町村，104 个号段，2033 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>青森市</td><td><code>030-01</code><span class="search-alias">03001</span></td><td>25</td><td>第二問屋町・田茂木野</td></tr>
    <tr><td>青森市</td><td><code>030-08</code><span class="search-alias">03008</span></td><td>24</td><td>北金沢・西大野</td></tr>
    <tr><td>青森市</td><td><code>030-09</code><span class="search-alias">03009</span></td><td>47</td><td>滝沢（下川原１９０−１）・駒込（その他）</td></tr>
    <tr><td>青森市</td><td><code>030-12</code><span class="search-alias">03012</span></td><td>5</td><td>六枚橋・四戸橋</td></tr>
    <tr><td>青森市</td><td><code>038-00</code><span class="search-alias">03800</span></td><td>32</td><td>浪館前田・久須志</td></tr>
    <tr><td>青森市</td><td><code>038-13</code><span class="search-alias">03813</span></td><td>22</td><td>浪岡王余魚沢・浪岡北中野</td></tr>
    <tr><td>青森市</td><td><code>039-35</code><span class="search-alias">03935</span></td><td>8</td><td>滝沢（その他）・久栗坂</td></tr>
    <tr><td>弘前市</td><td><code>036-00</code><span class="search-alias">03600</span></td><td>1</td><td></td></tr>
    <tr><td>弘前市</td><td><code>036-12</code><span class="search-alias">03612</span></td><td>6</td><td>十面沢・十腰内</td></tr>
    <tr><td>弘前市</td><td><code>036-13</code><span class="search-alias">03613</span></td><td>23</td><td>常盤野・鳥井野</td></tr>
    <tr><td>弘前市</td><td><code>036-14</code><span class="search-alias">03614</span></td><td>11</td><td>中野（その他）・米ケ袋</td></tr>
    <tr><td>弘前市</td><td><code>036-15</code><span class="search-alias">03615</span></td><td>12</td><td>水木在家・紙漉沢</td></tr>
    <tr><td>弘前市</td><td><code>036-80</code><span class="search-alias">03680</span></td><td>65</td><td>津賀野（瀬ノ上）・徒町川端町</td></tr>
    <tr><td>弘前市</td><td><code>036-81</code><span class="search-alias">03681</span></td><td>54</td><td>新鍛冶町・富士見台</td></tr>
    <tr><td>弘前市</td><td><code>036-82</code><span class="search-alias">03682</span></td><td>53</td><td>新寺町新割町・清水富田</td></tr>
    <tr><td>弘前市</td><td><code>036-83</code><span class="search-alias">03683</span></td><td>54</td><td>元寺町小路・百石町小路</td></tr>
    <tr><td>弘前市</td><td><code>038-36</code><span class="search-alias">03836</span></td><td>5</td><td>青女子・笹舘</td></tr>
    <tr><td>弘前市</td><td><code>038-38</code><span class="search-alias">03838</span></td><td>2</td><td>津賀野（その他）・百田</td></tr>
    <tr><td>八戸市</td><td><code>031-00</code><span class="search-alias">03100</span></td><td>52</td><td>櫛引（土橋）・鳥屋部町</td></tr>
    <tr><td>八戸市</td><td><code>031-01</code><span class="search-alias">03101</span></td><td>5</td><td>南郷泥障作・南郷泉清水</td></tr>
    <tr><td>八戸市</td><td><code>031-02</code><span class="search-alias">03102</span></td><td>2</td><td>南郷頃巻沢・南郷島守</td></tr>
    <tr><td>八戸市</td><td><code>031-08</code><span class="search-alias">03108</span></td><td>22</td><td>新井田西・湊高台</td></tr>
    <tr><td>八戸市</td><td><code>039-11</code><span class="search-alias">03911</span></td><td>24</td><td>櫛引（その他）・卸センター</td></tr>
    <tr><td>八戸市</td><td><code>039-22</code><span class="search-alias">03922</span></td><td>5</td><td>北インター工業団地・桔梗野工業団地</td></tr>
    <tr><td>黒石市</td><td><code>036-03</code><span class="search-alias">03603</span></td><td>69</td><td>株梗木横丁・乙徳兵衛町</td></tr>
    <tr><td>黒石市</td><td><code>036-04</code><span class="search-alias">03604</span></td><td>10</td><td>上山形・大川原</td></tr>
    <tr><td>黒石市</td><td><code>036-05</code><span class="search-alias">03605</span></td><td>29</td><td>馬場尻東・馬場尻北</td></tr>
    <tr><td>五所川原市</td><td><code>037-00</code><span class="search-alias">03700</span></td><td>69</td><td>上平井町・下平井町</td></tr>
    <tr><td>五所川原市</td><td><code>037-02</code><span class="search-alias">03702</span></td><td>8</td><td>金木町中柏木・金木町喜良市</td></tr>
    <tr><td>五所川原市</td><td><code>037-04</code><span class="search-alias">03704</span></td><td>5</td><td>十三・脇元</td></tr>
    <tr><td>五所川原市</td><td><code>037-06</code><span class="search-alias">03706</span></td><td>13</td><td>前田野目・羽野木沢</td></tr>
    <tr><td>十和田市</td><td><code>018-55</code><span class="search-alias">01855</span></td><td>1</td><td>奥瀬（青撫、小畳石、十和田、十和田湖畔宇樽部、十和田湖畔子ノ口、十和田湖畔休屋）</td></tr>
    <tr><td>十和田市</td><td><code>034-00</code><span class="search-alias">03400</span></td><td>44</td><td>西二十三番町・東二十二番町</td></tr>
    <tr><td>十和田市</td><td><code>034-01</code><span class="search-alias">03401</span></td><td>7</td><td>馬洗場・大沢田</td></tr>
    <tr><td>十和田市</td><td><code>034-02</code><span class="search-alias">03402</span></td><td>3</td><td>大不動・滝沢</td></tr>
    <tr><td>十和田市</td><td><code>034-03</code><span class="search-alias">03403</span></td><td>3</td><td>奥瀬（その他）・沢田</td></tr>
    <tr><td>三沢市</td><td><code>033-00</code><span class="search-alias">03300</span></td><td>26</td><td>古間木山・千代田町</td></tr>
    <tr><td>三沢市</td><td><code>033-01</code><span class="search-alias">03301</span></td><td>28</td><td>さつきヶ丘・四川目</td></tr>
    <tr><td>むつ市</td><td><code>035-00</code><span class="search-alias">03500</span></td><td>51</td><td>田名部町・大湊新町</td></tr>
    <tr><td>むつ市</td><td><code>039-44</code><span class="search-alias">03944</span></td><td>2</td><td>大畑町正津川・大畑町</td></tr>
    <tr><td>むつ市</td><td><code>039-47</code><span class="search-alias">03947</span></td><td>1</td><td>川内町（板家戸、野平、福浦山）</td></tr>
    <tr><td>むつ市</td><td><code>039-52</code><span class="search-alias">03952</span></td><td>4</td><td>川内町蛎崎（その他）・川内町（その他）</td></tr>
    <tr><td>むつ市</td><td><code>039-53</code><span class="search-alias">03953</span></td><td>21</td><td>川内町蛎崎（半右エ門沢）・脇野沢瀬野川目</td></tr>
    <tr><td>つがる市</td><td><code>037-01</code><span class="search-alias">03701</span></td><td>9</td><td>稲垣町下繁田・稲垣町福富</td></tr>
    <tr><td>つがる市</td><td><code>038-28</code><span class="search-alias">03828</span></td><td>13</td><td>森田町下相野・森田町妙堂崎</td></tr>
    <tr><td>つがる市</td><td><code>038-31</code><span class="search-alias">03831</span></td><td>52</td><td>木造千代町・柏桑野木田</td></tr>
    <tr><td>つがる市</td><td><code>038-32</code><span class="search-alias">03832</span></td><td>16</td><td>木造下遠山里・木造亀ケ岡</td></tr>
    <tr><td>つがる市</td><td><code>038-33</code><span class="search-alias">03833</span></td><td>6</td><td>下車力町・下牛潟町</td></tr>
    <tr><td>平川市</td><td><code>036-01</code><span class="search-alias">03601</span></td><td>33</td><td>大光寺一早稲田・大光寺二早稲田</td></tr>
    <tr><td>平川市</td><td><code>036-02</code><span class="search-alias">03602</span></td><td>15</td><td>南田中西林元・新屋町北鶉野</td></tr>
    <tr><td>平川市</td><td><code>038-01</code><span class="search-alias">03801</span></td><td>3</td><td>碇ケ関古懸不動沢大石・碇ケ関古懸西不動野</td></tr>
    <tr><td>東津軽郡平内町</td><td><code>039-33</code><span class="search-alias">03933</span></td><td>28</td><td>薬師野・清水川</td></tr>
    <tr><td>東津軽郡今別町</td><td><code>030-15</code><span class="search-alias">03015</span></td><td>11</td><td>奥平部・大川平</td></tr>
    <tr><td>東津軽郡蓬田村</td><td><code>030-12</code><span class="search-alias">03012</span></td><td>8</td><td>阿弥陀川・瀬辺地</td></tr>
    <tr><td>東津軽郡外ヶ浜町</td><td><code>030-13</code><span class="search-alias">03013</span></td><td>10</td><td>蟹田南沢・蟹田小国</td></tr>
    <tr><td>東津軽郡外ヶ浜町</td><td><code>030-14</code><span class="search-alias">03014</span></td><td>10</td><td>平舘石崎沢・平舘弥蔵釜</td></tr>
    <tr><td>東津軽郡外ヶ浜町</td><td><code>030-17</code><span class="search-alias">03017</span></td><td>26</td><td>三厩源兵衛間・三厩梨ノ木間</td></tr>
    <tr><td>西津軽郡鰺ヶ沢町</td><td><code>038-27</code><span class="search-alias">03827</span></td><td>33</td><td>七ツ石町・日照田町</td></tr>
    <tr><td>西津軽郡深浦町</td><td><code>038-22</code><span class="search-alias">03822</span></td><td>8</td><td>正道尻・大間越</td></tr>
    <tr><td>西津軽郡深浦町</td><td><code>038-23</code><span class="search-alias">03823</span></td><td>8</td><td>上長慶平・長慶平</td></tr>
    <tr><td>西津軽郡深浦町</td><td><code>038-24</code><span class="search-alias">03824</span></td><td>3</td><td>風合瀬・追良瀬</td></tr>
    <tr><td>西津軽郡深浦町</td><td><code>038-25</code><span class="search-alias">03825</span></td><td>5</td><td>北金ケ沢・田野沢</td></tr>
    <tr><td>中津軽郡西目屋村</td><td><code>036-14</code><span class="search-alias">03614</span></td><td>10</td><td>砂子瀬・杉ケ沢</td></tr>
    <tr><td>南津軽郡藤崎町</td><td><code>038-12</code><span class="search-alias">03812</span></td><td>13</td><td>久井名舘・郷山前</td></tr>
    <tr><td>南津軽郡藤崎町</td><td><code>038-38</code><span class="search-alias">03838</span></td><td>18</td><td>西中野目・下俵舛</td></tr>
    <tr><td>南津軽郡大鰐町</td><td><code>038-02</code><span class="search-alias">03802</span></td><td>16</td><td>三ツ目内・早瀬野</td></tr>
    <tr><td>南津軽郡田舎館村</td><td><code>038-11</code><span class="search-alias">03811</span></td><td>20</td><td>前田屋敷・十二川原</td></tr>
    <tr><td>北津軽郡板柳町</td><td><code>038-36</code><span class="search-alias">03836</span></td><td>28</td><td>いたや町・五林平</td></tr>
    <tr><td>北津軽郡鶴田町</td><td><code>038-35</code><span class="search-alias">03835</span></td><td>19</td><td>胡桃舘・瀬良沢</td></tr>
    <tr><td>北津軽郡中泊町</td><td><code>030-17</code><span class="search-alias">03017</span></td><td>1</td><td>小泊袰内</td></tr>
    <tr><td>北津軽郡中泊町</td><td><code>037-03</code><span class="search-alias">03703</span></td><td>18</td><td>大沢内・宮野沢</td></tr>
    <tr><td>北津軽郡中泊町</td><td><code>037-05</code><span class="search-alias">03705</span></td><td>22</td><td>小泊梨子木平・小泊大山長根</td></tr>
    <tr><td>上北郡野辺地町</td><td><code>039-31</code><span class="search-alias">03931</span></td><td>62</td><td>二本木向前田・下松ノ木平</td></tr>
    <tr><td>上北郡七戸町</td><td><code>039-25</code><span class="search-alias">03925</span></td><td>78</td><td>笊田川久保・馬門川原</td></tr>
    <tr><td>上北郡七戸町</td><td><code>039-27</code><span class="search-alias">03927</span></td><td>49</td><td>二ツ森家ノ後・二ツ森家ノ下</td></tr>
    <tr><td>上北郡七戸町</td><td><code>039-28</code><span class="search-alias">03928</span></td><td>50</td><td>野崎森ノ下・天間舘寒水</td></tr>
    <tr><td>上北郡六戸町</td><td><code>033-00</code><span class="search-alias">03300</span></td><td>4</td><td>犬落瀬（内金矢、内山、岡沼、金沢、金矢、上淋代、木越、権現沢、四木、七百、下久保「１７４を除く」、下淋代、高森、通目木、坪毛沢「２５、６３７、６４１、６４３、６４７を除く」、中屋敷、沼久保、根古橋、堀切沢、南平、柳沢、大曲）・折茂（今熊「２１３〜２３４、２４０、２４７、２６２、２６６、２７５、２７７、２８０、２９５、１１９９、１２０６、１５０４を除く」、大原、沖山、上折茂「１−１３、７１−１９２を除く」）</td></tr>
    <tr><td>上北郡六戸町</td><td><code>039-23</code><span class="search-alias">03923</span></td><td>8</td><td>犬落瀬（その他）・折茂（その他）</td></tr>
    <tr><td>上北郡横浜町</td><td><code>039-41</code><span class="search-alias">03941</span></td><td>38</td><td>上イタヤノ木・下苗代川目</td></tr>
    <tr><td>上北郡東北町</td><td><code>039-24</code><span class="search-alias">03924</span></td><td>7</td><td>上北南・上北北</td></tr>
    <tr><td>上北郡東北町</td><td><code>039-26</code><span class="search-alias">03926</span></td><td>67</td><td>保戸沢家ノ上・外蛯沢北久保</td></tr>
    <tr><td>上北郡六ヶ所村</td><td><code>039-32</code><span class="search-alias">03932</span></td><td>6</td><td>平沼・鷹架</td></tr>
    <tr><td>上北郡六ヶ所村</td><td><code>039-43</code><span class="search-alias">03943</span></td><td>1</td><td>泊</td></tr>
    <tr><td>上北郡おいらせ町</td><td><code>039-21</code><span class="search-alias">03921</span></td><td>57</td><td>中平下長根山・犬毛谷地</td></tr>
    <tr><td>上北郡おいらせ町</td><td><code>039-22</code><span class="search-alias">03922</span></td><td>31</td><td>東前川原・苗振谷地</td></tr>
    <tr><td>下北郡大間町</td><td><code>039-46</code><span class="search-alias">03946</span></td><td>3</td><td>大間・奥戸</td></tr>
    <tr><td>下北郡東通村</td><td><code>035-00</code><span class="search-alias">03500</span></td><td>6</td><td>野牛（稲崎平３０２番地・３１５番地、トクサ沢）・蒲野沢（その他）</td></tr>
    <tr><td>下北郡東通村</td><td><code>035-01</code><span class="search-alias">03501</span></td><td>5</td><td>蒲野沢（稲崎、浜の平）・野牛（その他）</td></tr>
    <tr><td>下北郡東通村</td><td><code>039-42</code><span class="search-alias">03942</span></td><td>4</td><td>小田野沢・砂子又</td></tr>
    <tr><td>下北郡風間浦村</td><td><code>039-45</code><span class="search-alias">03945</span></td><td>4</td><td>易国間・下風呂</td></tr>
    <tr><td>下北郡佐井村</td><td><code>039-47</code><span class="search-alias">03947</span></td><td>3</td><td>長後・佐井</td></tr>
    <tr><td>三戸郡三戸町</td><td><code>039-01</code><span class="search-alias">03901</span></td><td>15</td><td>在府小路町・川守田町</td></tr>
    <tr><td>三戸郡三戸町</td><td><code>039-04</code><span class="search-alias">03904</span></td><td>3</td><td>袴田・貝守</td></tr>
    <tr><td>三戸郡五戸町</td><td><code>039-15</code><span class="search-alias">03915</span></td><td>62</td><td>切谷内（その他）・治郎左エ門長根</td></tr>
    <tr><td>三戸郡五戸町</td><td><code>039-17</code><span class="search-alias">03917</span></td><td>3</td><td>倉石又重・倉石中市</td></tr>
    <tr><td>三戸郡五戸町</td><td><code>039-23</code><span class="search-alias">03923</span></td><td>1</td><td>切谷内（北田ノ沢）</td></tr>
    <tr><td>三戸郡田子町</td><td><code>039-02</code><span class="search-alias">03902</span></td><td>3</td><td>田子・相米</td></tr>
    <tr><td>三戸郡田子町</td><td><code>039-03</code><span class="search-alias">03903</span></td><td>7</td><td>遠瀬・夏坂</td></tr>
    <tr><td>三戸郡南部町</td><td><code>039-01</code><span class="search-alias">03901</span></td><td>7</td><td>相内（その他）・沖田面</td></tr>
    <tr><td>三戸郡南部町</td><td><code>039-05</code><span class="search-alias">03905</span></td><td>7</td><td>下名久井・上名久井</td></tr>
    <tr><td>三戸郡南部町</td><td><code>039-06</code><span class="search-alias">03906</span></td><td>5</td><td>相内（柏木久保、鴨ノ首、留ノ沢、沼久保、屋敷久保）・虎渡</td></tr>
    <tr><td>三戸郡南部町</td><td><code>039-08</code><span class="search-alias">03908</span></td><td>10</td><td>法師岡・苫米地</td></tr>
    <tr><td>三戸郡階上町</td><td><code>039-12</code><span class="search-alias">03912</span></td><td>11</td><td>金山沢・蒼前東</td></tr>
    <tr><td>三戸郡新郷村</td><td><code>039-18</code><span class="search-alias">03918</span></td><td>3</td><td>戸来・西越</td></tr>
  </tbody>
</table>
</div>

### 岩手県（33 个市区町村，129 个号段，1918 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>盛岡市</td><td><code>020-00</code><span class="search-alias">02000</span></td><td>39</td><td>上田（１〜４丁目、北山）・盛岡駅前北通</td></tr>
    <tr><td>盛岡市</td><td><code>020-01</code><span class="search-alias">02001</span></td><td>37</td><td>上田（その他）・北天昌寺町</td></tr>
    <tr><td>盛岡市</td><td><code>020-02</code><span class="search-alias">02002</span></td><td>4</td><td>上田（糠森、小野松）・玉山</td></tr>
    <tr><td>盛岡市</td><td><code>020-03</code><span class="search-alias">02003</span></td><td>3</td><td>砂子沢・根田茂</td></tr>
    <tr><td>盛岡市</td><td><code>020-04</code><span class="search-alias">02004</span></td><td>4</td><td>手代森・大ケ生</td></tr>
    <tr><td>盛岡市</td><td><code>020-08</code><span class="search-alias">02008</span></td><td>65</td><td>流通センター北・津志田中央</td></tr>
    <tr><td>盛岡市</td><td><code>028-27</code><span class="search-alias">02827</span></td><td>1</td><td>薮川</td></tr>
    <tr><td>盛岡市</td><td><code>028-41</code><span class="search-alias">02841</span></td><td>11</td><td>玉山永井・玉山馬場</td></tr>
    <tr><td>宮古市</td><td><code>027-00</code><span class="search-alias">02700</span></td><td>74</td><td>日立浜町・蛸の浜町</td></tr>
    <tr><td>宮古市</td><td><code>027-01</code><span class="search-alias">02701</span></td><td>2</td><td>音部・重茂</td></tr>
    <tr><td>宮古市</td><td><code>027-02</code><span class="search-alias">02702</span></td><td>3</td><td>津軽石・赤前</td></tr>
    <tr><td>宮古市</td><td><code>027-03</code><span class="search-alias">02703</span></td><td>58</td><td>田老重津部北・田老青野滝南</td></tr>
    <tr><td>宮古市</td><td><code>028-21</code><span class="search-alias">02821</span></td><td>5</td><td>和井内・腹帯</td></tr>
    <tr><td>宮古市</td><td><code>028-23</code><span class="search-alias">02823</span></td><td>4</td><td>箱石（その他）・川井（その他）</td></tr>
    <tr><td>宮古市</td><td><code>028-24</code><span class="search-alias">02824</span></td><td>3</td><td>川井（第９地割〜第１１地割）・江繋</td></tr>
    <tr><td>宮古市</td><td><code>028-25</code><span class="search-alias">02825</span></td><td>4</td><td>箱石（第２地割「７０〜１３６」〜第４地割「３〜１１」）・鈴久名</td></tr>
    <tr><td>宮古市</td><td><code>028-26</code><span class="search-alias">02826</span></td><td>3</td><td>平津戸・区界</td></tr>
    <tr><td>大船渡市</td><td><code>022-00</code><span class="search-alias">02200</span></td><td>8</td><td>大船渡町・日頃市町</td></tr>
    <tr><td>大船渡市</td><td><code>022-01</code><span class="search-alias">02201</span></td><td>2</td><td>三陸町越喜来・三陸町吉浜</td></tr>
    <tr><td>大船渡市</td><td><code>022-02</code><span class="search-alias">02202</span></td><td>1</td><td>三陸町綾里</td></tr>
    <tr><td>花巻市</td><td><code>025-00</code><span class="search-alias">02500</span></td><td>78</td><td>湯口（石川原、田屋、二ツ堰、的場）・上北万丁目</td></tr>
    <tr><td>花巻市</td><td><code>025-01</code><span class="search-alias">02501</span></td><td>7</td><td>尻平川・横志田</td></tr>
    <tr><td>花巻市</td><td><code>025-02</code><span class="search-alias">02502</span></td><td>4</td><td>湯口（その他）・下シ沢</td></tr>
    <tr><td>花巻市</td><td><code>025-03</code><span class="search-alias">02503</span></td><td>14</td><td>二枚橋町大通り・二枚橋町南</td></tr>
    <tr><td>花巻市</td><td><code>028-01</code><span class="search-alias">02801</span></td><td>32</td><td>東和町北小山田・東和町北成島</td></tr>
    <tr><td>花巻市</td><td><code>028-31</code><span class="search-alias">02831</span></td><td>23</td><td>石鳥谷町八重畑・石鳥谷町南寺林</td></tr>
    <tr><td>花巻市</td><td><code>028-32</code><span class="search-alias">02832</span></td><td>4</td><td>大迫町内川目・大迫町亀ケ森</td></tr>
    <tr><td>北上市</td><td><code>024-00</code><span class="search-alias">02400</span></td><td>52</td><td>北工業団地（その他）・流通センター</td></tr>
    <tr><td>北上市</td><td><code>024-01</code><span class="search-alias">02401</span></td><td>5</td><td>北工業団地（３、５番地）・二子町</td></tr>
    <tr><td>北上市</td><td><code>024-02</code><span class="search-alias">02402</span></td><td>1</td><td>口内町</td></tr>
    <tr><td>北上市</td><td><code>024-03</code><span class="search-alias">02403</span></td><td>11</td><td>和賀町岩崎新田・和賀町竪川目</td></tr>
    <tr><td>久慈市</td><td><code>028-00</code><span class="search-alias">02800</span></td><td>34</td><td>二十八日町・新中の橋</td></tr>
    <tr><td>久慈市</td><td><code>028-78</code><span class="search-alias">02878</span></td><td>1</td><td>侍浜町</td></tr>
    <tr><td>久慈市</td><td><code>028-81</code><span class="search-alias">02881</span></td><td>1</td><td>宇部町</td></tr>
    <tr><td>久慈市</td><td><code>028-85</code><span class="search-alias">02885</span></td><td>1</td><td>山根町</td></tr>
    <tr><td>久慈市</td><td><code>028-86</code><span class="search-alias">02886</span></td><td>5</td><td>山形町戸呂町・山形町荷軽部</td></tr>
    <tr><td>久慈市</td><td><code>028-87</code><span class="search-alias">02887</span></td><td>3</td><td>山形町小国・山形町霜畑</td></tr>
    <tr><td>遠野市</td><td><code>028-03</code><span class="search-alias">02803</span></td><td>5</td><td>宮守町上鱒沢・宮守町達曽部</td></tr>
    <tr><td>遠野市</td><td><code>028-04</code><span class="search-alias">02804</span></td><td>1</td><td>小友町</td></tr>
    <tr><td>遠野市</td><td><code>028-05</code><span class="search-alias">02805</span></td><td>32</td><td>松崎町光興寺・綾織町みさ崎</td></tr>
    <tr><td>遠野市</td><td><code>028-06</code><span class="search-alias">02806</span></td><td>4</td><td>附馬牛町下附馬牛・附馬牛町上附馬牛</td></tr>
    <tr><td>遠野市</td><td><code>028-07</code><span class="search-alias">02807</span></td><td>6</td><td>上郷町平野原・上郷町佐比内</td></tr>
    <tr><td>一関市</td><td><code>021-00</code><span class="search-alias">02100</span></td><td>37</td><td>山目（泥田山下）・中里（その他）</td></tr>
    <tr><td>一関市</td><td><code>021-01</code><span class="search-alias">02101</span></td><td>2</td><td>萩荘（赤猪子、芦ノ口、甘蕨、老流、大沢、上宇津野、上本郷、上要害、化粧坂、三月田、下宇津野、下本郷、外山、堂の沢、栃倉、栃倉南、長倉、中沢、八森、馬場、広面、平場、古釜場、曲淵、松原、南沢、谷起、焼切、八瀬、八幡、山ノ沢）・厳美町</td></tr>
    <tr><td>一関市</td><td><code>021-02</code><span class="search-alias">02102</span></td><td>1</td><td>舞川</td></tr>
    <tr><td>一関市</td><td><code>021-08</code><span class="search-alias">02108</span></td><td>51</td><td>北ほうりょう・南ほうりょう</td></tr>
    <tr><td>一関市</td><td><code>021-09</code><span class="search-alias">02109</span></td><td>2</td><td>萩荘（その他）・真柴</td></tr>
    <tr><td>一関市</td><td><code>029-01</code><span class="search-alias">02901</span></td><td>2</td><td>狐禅寺・滝沢</td></tr>
    <tr><td>一関市</td><td><code>029-02</code><span class="search-alias">02902</span></td><td>3</td><td>川崎町薄衣・川崎町門崎</td></tr>
    <tr><td>一関市</td><td><code>029-03</code><span class="search-alias">02903</span></td><td>3</td><td>東山町田河津・東山町松川</td></tr>
    <tr><td>一関市</td><td><code>029-04</code><span class="search-alias">02904</span></td><td>1</td><td>大東町猿沢</td></tr>
    <tr><td>一関市</td><td><code>029-05</code><span class="search-alias">02905</span></td><td>3</td><td>大東町曽慶・大東町摺沢</td></tr>
    <tr><td>一関市</td><td><code>029-06</code><span class="search-alias">02906</span></td><td>3</td><td>大東町中川・大東町沖田</td></tr>
    <tr><td>一関市</td><td><code>029-07</code><span class="search-alias">02907</span></td><td>1</td><td>大東町大原</td></tr>
    <tr><td>一関市</td><td><code>029-08</code><span class="search-alias">02908</span></td><td>4</td><td>千厩町磐清水・千厩町清田</td></tr>
    <tr><td>一関市</td><td><code>029-11</code><span class="search-alias">02911</span></td><td>1</td><td>千厩町奥玉</td></tr>
    <tr><td>一関市</td><td><code>029-12</code><span class="search-alias">02912</span></td><td>3</td><td>室根町津谷川・室根町折壁</td></tr>
    <tr><td>一関市</td><td><code>029-31</code><span class="search-alias">02931</span></td><td>5</td><td>花泉町涌津（一ノ町、二ノ町、上原、境、古川、道下）・花泉町花泉</td></tr>
    <tr><td>一関市</td><td><code>029-32</code><span class="search-alias">02932</span></td><td>3</td><td>花泉町涌津（その他）・花泉町永井</td></tr>
    <tr><td>一関市</td><td><code>029-33</code><span class="search-alias">02933</span></td><td>1</td><td>藤沢町黄海</td></tr>
    <tr><td>一関市</td><td><code>029-34</code><span class="search-alias">02934</span></td><td>6</td><td>藤沢町砂子田・藤沢町徳田</td></tr>
    <tr><td>一関市</td><td><code>029-35</code><span class="search-alias">02935</span></td><td>2</td><td>藤沢町保呂羽・藤沢町大籠</td></tr>
    <tr><td>陸前高田市</td><td><code>029-22</code><span class="search-alias">02922</span></td><td>9</td><td>横田町・小友町</td></tr>
    <tr><td>釜石市</td><td><code>026-00</code><span class="search-alias">02600</span></td><td>34</td><td>唐丹町（鍋倉）・小佐野町</td></tr>
    <tr><td>釜石市</td><td><code>026-01</code><span class="search-alias">02601</span></td><td>1</td><td>唐丹町（その他）</td></tr>
    <tr><td>釜石市</td><td><code>026-03</code><span class="search-alias">02603</span></td><td>4</td><td>鵜住居町・両石町</td></tr>
    <tr><td>釜石市</td><td><code>026-04</code><span class="search-alias">02604</span></td><td>2</td><td>栗林町・橋野町</td></tr>
    <tr><td>二戸市</td><td><code>028-57</code><span class="search-alias">02857</span></td><td>4</td><td>下斗米（外芹沢、月折、土橋）・野々上</td></tr>
    <tr><td>二戸市</td><td><code>028-61</code><span class="search-alias">02861</span></td><td>9</td><td>下斗米（その他）・石切所</td></tr>
    <tr><td>二戸市</td><td><code>028-67</code><span class="search-alias">02867</span></td><td>4</td><td>福田・安比</td></tr>
    <tr><td>二戸市</td><td><code>028-68</code><span class="search-alias">02868</span></td><td>61</td><td>浄法寺町漆沢下モ前田・浄法寺町漆沢上前田</td></tr>
    <tr><td>二戸市</td><td><code>028-69</code><span class="search-alias">02869</span></td><td>75</td><td>浄法寺町大清水下モ平・浄法寺町大清水空久保</td></tr>
    <tr><td>八幡平市</td><td><code>028-71</code><span class="search-alias">02871</span></td><td>4</td><td>平笠・田頭</td></tr>
    <tr><td>八幡平市</td><td><code>028-73</code><span class="search-alias">02873</span></td><td>6</td><td>八幡平温泉郷・松尾寄木</td></tr>
    <tr><td>八幡平市</td><td><code>028-74</code><span class="search-alias">02874</span></td><td>6</td><td>西根寺田・荒木田</td></tr>
    <tr><td>八幡平市</td><td><code>028-75</code><span class="search-alias">02875</span></td><td>45</td><td>安代寺田・荒屋新町</td></tr>
    <tr><td>八幡平市</td><td><code>028-76</code><span class="search-alias">02876</span></td><td>59</td><td>和屋敷道ノ上・和屋敷道ノ下</td></tr>
    <tr><td>奥州市</td><td><code>023-00</code><span class="search-alias">02300</span></td><td>69</td><td>水沢虚空蔵小路・水沢工業団地</td></tr>
    <tr><td>奥州市</td><td><code>023-01</code><span class="search-alias">02301</span></td><td>10</td><td>水沢羽田町（その他）・水沢羽田町宝柳木</td></tr>
    <tr><td>奥州市</td><td><code>023-04</code><span class="search-alias">02304</span></td><td>3</td><td>胆沢南都田・胆沢小山</td></tr>
    <tr><td>奥州市</td><td><code>023-08</code><span class="search-alias">02308</span></td><td>68</td><td>水沢羽田町（草井沼、下沼、谷木、元谷木）・水沢天文台通り</td></tr>
    <tr><td>奥州市</td><td><code>023-11</code><span class="search-alias">02311</span></td><td>22</td><td>江刺西大通り・江刺南大通り</td></tr>
    <tr><td>奥州市</td><td><code>023-13</code><span class="search-alias">02313</span></td><td>1</td><td>江刺梁川</td></tr>
    <tr><td>奥州市</td><td><code>023-15</code><span class="search-alias">02315</span></td><td>1</td><td>江刺米里</td></tr>
    <tr><td>奥州市</td><td><code>023-17</code><span class="search-alias">02317</span></td><td>2</td><td>江刺藤里・江刺伊手</td></tr>
    <tr><td>奥州市</td><td><code>029-42</code><span class="search-alias">02942</span></td><td>10</td><td>前沢二十人町裏・前沢三日町新裏</td></tr>
    <tr><td>奥州市</td><td><code>029-43</code><span class="search-alias">02943</span></td><td>61</td><td>衣川能登屋敷・衣川桧山沢山</td></tr>
    <tr><td>奥州市</td><td><code>029-44</code><span class="search-alias">02944</span></td><td>70</td><td>衣川六日市場・衣川後滝の沢</td></tr>
    <tr><td>滝沢市</td><td><code>020-06</code><span class="search-alias">02006</span></td><td>73</td><td>鵜飼諸葛川・鵜飼御庭田</td></tr>
    <tr><td>滝沢市</td><td><code>020-07</code><span class="search-alias">02007</span></td><td>67</td><td>篠木参郷の森・大釜塩の森</td></tr>
    <tr><td>岩手郡雫石町</td><td><code>020-05</code><span class="search-alias">02005</span></td><td>58</td><td>下曽根田・上曽根田</td></tr>
    <tr><td>岩手郡葛巻町</td><td><code>028-51</code><span class="search-alias">02851</span></td><td>1</td><td>葛巻（第４０地割「５７番地１２５、１７６を除く」〜第４５地割）</td></tr>
    <tr><td>岩手郡葛巻町</td><td><code>028-54</code><span class="search-alias">02854</span></td><td>4</td><td>葛巻（その他）・江刈</td></tr>
    <tr><td>岩手郡岩手町</td><td><code>028-42</code><span class="search-alias">02842</span></td><td>1</td><td>川口</td></tr>
    <tr><td>岩手郡岩手町</td><td><code>028-43</code><span class="search-alias">02843</span></td><td>8</td><td>江刈内・五日市</td></tr>
    <tr><td>岩手郡岩手町</td><td><code>028-44</code><span class="search-alias">02844</span></td><td>6</td><td>葉木田・一方井</td></tr>
    <tr><td>紫波郡紫波町</td><td><code>028-33</code><span class="search-alias">02833</span></td><td>25</td><td>紫波中央駅前・日詰駅前</td></tr>
    <tr><td>紫波郡紫波町</td><td><code>028-34</code><span class="search-alias">02834</span></td><td>11</td><td>南伝法寺・上松本</td></tr>
    <tr><td>紫波郡紫波町</td><td><code>028-35</code><span class="search-alias">02835</span></td><td>6</td><td>船久保・山屋</td></tr>
    <tr><td>紫波郡矢巾町</td><td><code>020-08</code><span class="search-alias">02008</span></td><td>1</td><td>流通センター南</td></tr>
    <tr><td>紫波郡矢巾町</td><td><code>028-36</code><span class="search-alias">02836</span></td><td>25</td><td>又兵エ新田・北伝法寺</td></tr>
    <tr><td>和賀郡西和賀町</td><td><code>024-03</code><span class="search-alias">02403</span></td><td>1</td><td>杉名畑４４地割（湯田ダム管理事務所、後口山、当楽）</td></tr>
    <tr><td>和賀郡西和賀町</td><td><code>029-55</code><span class="search-alias">02955</span></td><td>15</td><td>下左草７７地割〜下左草８０地割・小繋沢５４地割〜小繋沢５６地割</td></tr>
    <tr><td>和賀郡西和賀町</td><td><code>029-56</code><span class="search-alias">02956</span></td><td>10</td><td>沢内長瀬野・沢内大野</td></tr>
    <tr><td>和賀郡西和賀町</td><td><code>029-57</code><span class="search-alias">02957</span></td><td>3</td><td>沢内川舟・沢内貝沢</td></tr>
    <tr><td>胆沢郡金ケ崎町</td><td><code>029-45</code><span class="search-alias">02945</span></td><td>6</td><td>三ケ尻・永沢</td></tr>
    <tr><td>西磐井郡平泉町</td><td><code>029-41</code><span class="search-alias">02941</span></td><td>3</td><td>平泉・長島</td></tr>
    <tr><td>気仙郡住田町</td><td><code>029-23</code><span class="search-alias">02923</span></td><td>2</td><td>世田米</td></tr>
    <tr><td>気仙郡住田町</td><td><code>029-25</code><span class="search-alias">02925</span></td><td>2</td><td>下有住・上有住</td></tr>
    <tr><td>上閉伊郡大槌町</td><td><code>028-11</code><span class="search-alias">02811</span></td><td>18</td><td>吉里吉里・末広町</td></tr>
    <tr><td>下閉伊郡山田町</td><td><code>028-13</code><span class="search-alias">02813</span></td><td>16</td><td>中央町・後楽町</td></tr>
    <tr><td>下閉伊郡岩泉町</td><td><code>027-04</code><span class="search-alias">02704</span></td><td>4</td><td>袰野・中島</td></tr>
    <tr><td>下閉伊郡岩泉町</td><td><code>027-05</code><span class="search-alias">02705</span></td><td>9</td><td>上有芸・下有芸</td></tr>
    <tr><td>下閉伊郡岩泉町</td><td><code>027-06</code><span class="search-alias">02706</span></td><td>1</td><td>安家</td></tr>
    <tr><td>下閉伊郡岩泉町</td><td><code>028-22</code><span class="search-alias">02822</span></td><td>3</td><td>釜津田（その他）・浅内</td></tr>
    <tr><td>下閉伊郡岩泉町</td><td><code>028-56</code><span class="search-alias">02856</span></td><td>4</td><td>釜津田（上栗宿、栗宿、権現）・穴沢</td></tr>
    <tr><td>下閉伊郡田野畑村</td><td><code>028-84</code><span class="search-alias">02884</span></td><td>8</td><td>子木屋敷・年呂部</td></tr>
    <tr><td>下閉伊郡普代村</td><td><code>028-83</code><span class="search-alias">02883</span></td><td>32</td><td>太田名部・天拝坂</td></tr>
    <tr><td>九戸郡軽米町</td><td><code>028-62</code><span class="search-alias">02862</span></td><td>3</td><td>晴山・山内</td></tr>
    <tr><td>九戸郡軽米町</td><td><code>028-63</code><span class="search-alias">02863</span></td><td>5</td><td>長倉・上舘</td></tr>
    <tr><td>九戸郡軽米町</td><td><code>028-64</code><span class="search-alias">02864</span></td><td>3</td><td>小軽米・蛇口</td></tr>
    <tr><td>九戸郡野田村</td><td><code>028-82</code><span class="search-alias">02882</span></td><td>3</td><td>野田・玉川</td></tr>
    <tr><td>九戸郡九戸村</td><td><code>028-65</code><span class="search-alias">02865</span></td><td>8</td><td>伊保内・長興寺</td></tr>
    <tr><td>九戸郡九戸村</td><td><code>028-66</code><span class="search-alias">02866</span></td><td>2</td><td>山根・戸田</td></tr>
    <tr><td>九戸郡洋野町</td><td><code>028-79</code><span class="search-alias">02879</span></td><td>15</td><td>種市第２２地割〜第２３地割（一区、二区、三区、四区、大町、小橋、住吉町）・種市第１５地割〜第２１地割（鹿糠、小路合、緑町、大久保、高取）</td></tr>
    <tr><td>九戸郡洋野町</td><td><code>028-88</code><span class="search-alias">02888</span></td><td>5</td><td>阿子木・水沢</td></tr>
    <tr><td>二戸郡一戸町</td><td><code>028-51</code><span class="search-alias">02851</span></td><td>4</td><td>中山（その他）・奥中山</td></tr>
    <tr><td>二戸郡一戸町</td><td><code>028-52</code><span class="search-alias">02852</span></td><td>5</td><td>中山（新田１７−２、３７番地、東火行１番地）・小鳥谷</td></tr>
    <tr><td>二戸郡一戸町</td><td><code>028-53</code><span class="search-alias">02853</span></td><td>13</td><td>西法寺・高善寺</td></tr>
  </tbody>
</table>
</div>

### 宮城県（39 个市区町村，131 个号段，2870 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>仙台市青葉区</td><td><code>980-00</code><span class="search-alias">98000</span></td><td>14</td><td>土樋（１丁目「１１を除く」）・中央（次のビルを除く）</td></tr>
    <tr><td>仙台市青葉区</td><td><code>980-08</code><span class="search-alias">98008</span></td><td>32</td><td>荒巻（その他）・川内亀岡北裏丁</td></tr>
    <tr><td>仙台市青葉区</td><td><code>980-60</code><span class="search-alias">98060</span></td><td>31</td><td>中央ＳＳ３０住友生命仙台中央ビル</td></tr>
    <tr><td>仙台市青葉区</td><td><code>980-61</code><span class="search-alias">98061</span></td><td>32</td><td>中央アエル</td></tr>
    <tr><td>仙台市青葉区</td><td><code>981-09</code><span class="search-alias">98109</span></td><td>41</td><td>荒巻（西雷神、仁田谷地、坊主門）・台原森林公園</td></tr>
    <tr><td>仙台市青葉区</td><td><code>989-31</code><span class="search-alias">98931</span></td><td>11</td><td>愛子中央・愛子東</td></tr>
    <tr><td>仙台市青葉区</td><td><code>989-32</code><span class="search-alias">98932</span></td><td>13</td><td>中山台西・みやぎ台</td></tr>
    <tr><td>仙台市青葉区</td><td><code>989-34</code><span class="search-alias">98934</span></td><td>4</td><td>熊ケ根・ニッカ</td></tr>
    <tr><td>仙台市宮城野区</td><td><code>983-00</code><span class="search-alias">98300</span></td><td>33</td><td>東宮城野・福田町南</td></tr>
    <tr><td>仙台市宮城野区</td><td><code>983-08</code><span class="search-alias">98308</span></td><td>42</td><td>小田原金剛院丁・小田原清水沼通</td></tr>
    <tr><td>仙台市宮城野区</td><td><code>985-09</code><span class="search-alias">98509</span></td><td>1</td><td>港</td></tr>
    <tr><td>仙台市若林区</td><td><code>984-00</code><span class="search-alias">98400</span></td><td>49</td><td>六丁の目南町・六丁の目中町</td></tr>
    <tr><td>仙台市若林区</td><td><code>984-08</code><span class="search-alias">98408</span></td><td>35</td><td>保春院前丁・五十人町</td></tr>
    <tr><td>仙台市太白区</td><td><code>981-11</code><span class="search-alias">98111</span></td><td>7</td><td>中田町・西中田</td></tr>
    <tr><td>仙台市太白区</td><td><code>982-00</code><span class="search-alias">98200</span></td><td>27</td><td>あすと長町・砂押南町</td></tr>
    <tr><td>仙台市太白区</td><td><code>982-02</code><span class="search-alias">98202</span></td><td>15</td><td>山田（山田山２４−２）・山田自由ケ丘</td></tr>
    <tr><td>仙台市太白区</td><td><code>982-08</code><span class="search-alias">98208</span></td><td>36</td><td>山田（その他）・長町（越路）</td></tr>
    <tr><td>仙台市泉区</td><td><code>981-31</code><span class="search-alias">98131</span></td><td>30</td><td>八乙女中央・みずほ台</td></tr>
    <tr><td>仙台市泉区</td><td><code>981-32</code><span class="search-alias">98132</span></td><td>21</td><td>長命ケ丘東・住吉台東</td></tr>
    <tr><td>仙台市泉区</td><td><code>981-80</code><span class="search-alias">98180</span></td><td>7</td><td>南光台南・南光台東</td></tr>
    <tr><td>石巻市</td><td><code>986-00</code><span class="search-alias">98600</span></td><td>28</td><td>鹿妻本町・鹿妻南</td></tr>
    <tr><td>石巻市</td><td><code>986-01</code><span class="search-alias">98601</span></td><td>18</td><td>東福田・小船越</td></tr>
    <tr><td>石巻市</td><td><code>986-02</code><span class="search-alias">98602</span></td><td>4</td><td>北上町十三浜・北上町女川</td></tr>
    <tr><td>石巻市</td><td><code>986-03</code><span class="search-alias">98603</span></td><td>13</td><td>桃生町給人町・桃生町高須賀</td></tr>
    <tr><td>石巻市</td><td><code>986-08</code><span class="search-alias">98608</span></td><td>66</td><td>あけぼの北・駅前北通り</td></tr>
    <tr><td>石巻市</td><td><code>986-11</code><span class="search-alias">98611</span></td><td>1</td><td>鹿又</td></tr>
    <tr><td>石巻市</td><td><code>986-13</code><span class="search-alias">98613</span></td><td>15</td><td>雄勝町下雄勝・雄勝町伊勢畑</td></tr>
    <tr><td>石巻市</td><td><code>986-21</code><span class="search-alias">98621</span></td><td>21</td><td>さくら町・宇田川町</td></tr>
    <tr><td>石巻市</td><td><code>986-23</code><span class="search-alias">98623</span></td><td>12</td><td>小積浜・福貴浦</td></tr>
    <tr><td>石巻市</td><td><code>986-24</code><span class="search-alias">98624</span></td><td>11</td><td>小網倉浜・大谷川浜</td></tr>
    <tr><td>石巻市</td><td><code>986-25</code><span class="search-alias">98625</span></td><td>7</td><td>鮎川浜丁・十八成浜</td></tr>
    <tr><td>石巻市</td><td><code>987-11</code><span class="search-alias">98711</span></td><td>3</td><td>前谷地・北村</td></tr>
    <tr><td>石巻市</td><td><code>987-12</code><span class="search-alias">98712</span></td><td>2</td><td>須江・広渕</td></tr>
    <tr><td>塩竈市</td><td><code>985-00</code><span class="search-alias">98500</span></td><td>60</td><td>大日向町・袖野田町</td></tr>
    <tr><td>塩竈市</td><td><code>985-01</code><span class="search-alias">98501</span></td><td>5</td><td>浦戸寒風沢・浦戸野々島</td></tr>
    <tr><td>気仙沼市</td><td><code>988-00</code><span class="search-alias">98800</span></td><td>63</td><td>西みなと町・中みなと町</td></tr>
    <tr><td>気仙沼市</td><td><code>988-01</code><span class="search-alias">98801</span></td><td>46</td><td>赤岩水梨子・松崎上赤田</td></tr>
    <tr><td>気仙沼市</td><td><code>988-02</code><span class="search-alias">98802</span></td><td>65</td><td>本吉町高瀬ヶ森・本吉町天ヶ沢</td></tr>
    <tr><td>気仙沼市</td><td><code>988-03</code><span class="search-alias">98803</span></td><td>72</td><td>本吉町津谷新明戸・本吉町馬籠町頭</td></tr>
    <tr><td>気仙沼市</td><td><code>988-05</code><span class="search-alias">98805</span></td><td>37</td><td>唐桑町西舞根（その他）・唐桑町上川原</td></tr>
    <tr><td>気仙沼市</td><td><code>988-06</code><span class="search-alias">98806</span></td><td>17</td><td>大初平・浦の浜</td></tr>
    <tr><td>気仙沼市</td><td><code>988-08</code><span class="search-alias">98808</span></td><td>51</td><td>上東側根・西八幡前</td></tr>
    <tr><td>気仙沼市</td><td><code>988-09</code><span class="search-alias">98809</span></td><td>1</td><td>唐桑町西舞根（２００番以上）</td></tr>
    <tr><td>白石市</td><td><code>989-01</code><span class="search-alias">98901</span></td><td>3</td><td>越河五賀・越河平</td></tr>
    <tr><td>白石市</td><td><code>989-02</code><span class="search-alias">98902</span></td><td>63</td><td>福岡長袋（その他）・大鷹沢鷹巣</td></tr>
    <tr><td>白石市</td><td><code>989-07</code><span class="search-alias">98907</span></td><td>4</td><td>福岡長袋（川寺山、芹沢）・福岡八宮</td></tr>
    <tr><td>白石市</td><td><code>989-11</code><span class="search-alias">98911</span></td><td>4</td><td>白川犬卒都婆・白川小奥</td></tr>
    <tr><td>名取市</td><td><code>981-12</code><span class="search-alias">98112</span></td><td>35</td><td>下増田（その他）・杜せきのした</td></tr>
    <tr><td>名取市</td><td><code>982-00</code><span class="search-alias">98200</span></td><td>6</td><td>高舘熊野堂・相互台東</td></tr>
    <tr><td>名取市</td><td><code>989-24</code><span class="search-alias">98924</span></td><td>3</td><td>下増田（南原無番地、仙台空港関係施設）・堀内</td></tr>
    <tr><td>角田市</td><td><code>981-15</code><span class="search-alias">98115</span></td><td>24</td><td>神次郎・坂津田</td></tr>
    <tr><td>多賀城市</td><td><code>985-00</code><span class="search-alias">98500</span></td><td>1</td><td></td></tr>
    <tr><td>多賀城市</td><td><code>985-08</code><span class="search-alias">98508</span></td><td>24</td><td>伝上山・留ケ谷</td></tr>
    <tr><td>岩沼市</td><td><code>989-24</code><span class="search-alias">98924</span></td><td>48</td><td>たけくま・あさひ野</td></tr>
    <tr><td>登米市</td><td><code>986-04</code><span class="search-alias">98604</span></td><td>2</td><td>津山町横山・津山町柳津</td></tr>
    <tr><td>登米市</td><td><code>987-03</code><span class="search-alias">98703</span></td><td>49</td><td>豊里町十五貫谷地・豊里町本地土手下</td></tr>
    <tr><td>登米市</td><td><code>987-04</code><span class="search-alias">98704</span></td><td>26</td><td>南方町後屋敷待井・南方町薬師島屋敷</td></tr>
    <tr><td>登米市</td><td><code>987-05</code><span class="search-alias">98705</span></td><td>4</td><td>迫町佐沼・迫町北方</td></tr>
    <tr><td>登米市</td><td><code>987-06</code><span class="search-alias">98706</span></td><td>6</td><td>中田町宝江新井田・中田町宝江黒沼</td></tr>
    <tr><td>登米市</td><td><code>987-07</code><span class="search-alias">98707</span></td><td>4</td><td>登米町日根牛・登米町日野渡</td></tr>
    <tr><td>登米市</td><td><code>987-09</code><span class="search-alias">98709</span></td><td>3</td><td>東和町米川・東和町錦織</td></tr>
    <tr><td>登米市</td><td><code>989-46</code><span class="search-alias">98946</span></td><td>1</td><td>迫町新田</td></tr>
    <tr><td>登米市</td><td><code>989-47</code><span class="search-alias">98947</span></td><td>3</td><td>石越町北郷・石越町南郷</td></tr>
    <tr><td>栗原市</td><td><code>987-20</code><span class="search-alias">98720</span></td><td>37</td><td>高清水茂路具多・高清水忽滑沢</td></tr>
    <tr><td>栗原市</td><td><code>987-21</code><span class="search-alias">98721</span></td><td>53</td><td>高清水松の木沢田・高清水勝負ケ町</td></tr>
    <tr><td>栗原市</td><td><code>987-22</code><span class="search-alias">98722</span></td><td>47</td><td>築館新八ツ沢・築館新成田西</td></tr>
    <tr><td>栗原市</td><td><code>987-23</code><span class="search-alias">98723</span></td><td>67</td><td>一迫鍛冶屋敷・一迫中屋敷浦</td></tr>
    <tr><td>栗原市</td><td><code>987-25</code><span class="search-alias">98725</span></td><td>2</td><td>花山草木沢・花山本沢</td></tr>
    <tr><td>栗原市</td><td><code>989-45</code><span class="search-alias">98945</span></td><td>82</td><td>瀬峰宮小路原西・瀬峰坂ノ下前北</td></tr>
    <tr><td>栗原市</td><td><code>989-48</code><span class="search-alias">98948</span></td><td>6</td><td>金成片馬合・金成藤渡戸</td></tr>
    <tr><td>栗原市</td><td><code>989-51</code><span class="search-alias">98951</span></td><td>51</td><td>金成大林寺沢・金成山中堤下</td></tr>
    <tr><td>栗原市</td><td><code>989-53</code><span class="search-alias">98953</span></td><td>19</td><td>栗駒片子沢・栗駒岩ケ崎</td></tr>
    <tr><td>栗原市</td><td><code>989-54</code><span class="search-alias">98954</span></td><td>3</td><td>鶯沢北郷・鶯沢南郷</td></tr>
    <tr><td>栗原市</td><td><code>989-55</code><span class="search-alias">98955</span></td><td>9</td><td>若柳大林新寺浦・若柳上畑岡</td></tr>
    <tr><td>栗原市</td><td><code>989-56</code><span class="search-alias">98956</span></td><td>26</td><td>志波姫新上戸・志波姫新八樟</td></tr>
    <tr><td>栗原市</td><td><code>989-67</code><span class="search-alias">98967</span></td><td>1</td><td>花山草木沢上原</td></tr>
    <tr><td>東松島市</td><td><code>981-03</code><span class="search-alias">98103</span></td><td>9</td><td>西福田・上下堤</td></tr>
    <tr><td>東松島市</td><td><code>981-04</code><span class="search-alias">98104</span></td><td>6</td><td>野蒜ケ丘・新東名</td></tr>
    <tr><td>東松島市</td><td><code>981-05</code><span class="search-alias">98105</span></td><td>8</td><td>みそら・あおい</td></tr>
    <tr><td>大崎市</td><td><code>987-13</code><span class="search-alias">98713</span></td><td>6</td><td>松山下伊場野・松山須摩屋</td></tr>
    <tr><td>大崎市</td><td><code>989-41</code><span class="search-alias">98941</span></td><td>6</td><td>鹿島台木間塚・鹿島台平渡</td></tr>
    <tr><td>大崎市</td><td><code>989-43</code><span class="search-alias">98943</span></td><td>8</td><td>田尻北小牛田・田尻桜田高野</td></tr>
    <tr><td>大崎市</td><td><code>989-44</code><span class="search-alias">98944</span></td><td>9</td><td>田尻北牧目・田尻諏訪峠</td></tr>
    <tr><td>大崎市</td><td><code>989-61</code><span class="search-alias">98961</span></td><td>52</td><td>古川荒川小金町・古川小稲葉町</td></tr>
    <tr><td>大崎市</td><td><code>989-62</code><span class="search-alias">98962</span></td><td>44</td><td>古川清水沢・古川若葉町</td></tr>
    <tr><td>大崎市</td><td><code>989-63</code><span class="search-alias">98963</span></td><td>15</td><td>三本木上伊場野・三本木伊場野</td></tr>
    <tr><td>大崎市</td><td><code>989-64</code><span class="search-alias">98964</span></td><td>37</td><td>岩出山（磯田、下真山）・岩出山（上真山、葛岡）</td></tr>
    <tr><td>大崎市</td><td><code>989-67</code><span class="search-alias">98967</span></td><td>2</td><td>鳴子温泉新小身川原・鳴子温泉小身川原</td></tr>
    <tr><td>大崎市</td><td><code>989-68</code><span class="search-alias">98968</span></td><td>23</td><td>鳴子温泉見手野原・鳴子温泉奥羽岳</td></tr>
    <tr><td>大崎市</td><td><code>989-69</code><span class="search-alias">98969</span></td><td>1</td><td>鳴子温泉鬼首</td></tr>
    <tr><td>富谷市</td><td><code>981-33</code><span class="search-alias">98133</span></td><td>28</td><td>ひより台・高屋敷西</td></tr>
    <tr><td>刈田郡蔵王町</td><td><code>989-07</code><span class="search-alias">98907</span></td><td>1</td><td>宮</td></tr>
    <tr><td>刈田郡蔵王町</td><td><code>989-08</code><span class="search-alias">98908</span></td><td>7</td><td>円田（その他）・小村崎</td></tr>
    <tr><td>刈田郡蔵王町</td><td><code>989-09</code><span class="search-alias">98909</span></td><td>7</td><td>円田（釜沢、善舞森、土浮谷地、土浮山２〜５番地）・遠刈田温泉仲町</td></tr>
    <tr><td>刈田郡七ヶ宿町</td><td><code>989-05</code><span class="search-alias">98905</span></td><td>51</td><td>中ノ沢原道下・西島田原</td></tr>
    <tr><td>刈田郡七ヶ宿町</td><td><code>989-06</code><span class="search-alias">98906</span></td><td>42</td><td>柳沢山国有林・侭ノ上地蔵前</td></tr>
    <tr><td>柴田郡大河原町</td><td><code>989-12</code><span class="search-alias">98912</span></td><td>54</td><td>南海道下・中島町</td></tr>
    <tr><td>柴田郡村田町</td><td><code>989-13</code><span class="search-alias">98913</span></td><td>10</td><td>足立（その他）・西ケ丘</td></tr>
    <tr><td>柴田郡村田町</td><td><code>989-15</code><span class="search-alias">98915</span></td><td>1</td><td>足立（北向）</td></tr>
    <tr><td>柴田郡柴田町</td><td><code>989-16</code><span class="search-alias">98916</span></td><td>16</td><td>船岡土手内・船岡中央</td></tr>
    <tr><td>柴田郡柴田町</td><td><code>989-17</code><span class="search-alias">98917</span></td><td>20</td><td>槻木新町・槻木下町</td></tr>
    <tr><td>柴田郡川崎町</td><td><code>989-09</code><span class="search-alias">98909</span></td><td>2</td><td>前川（青根、手代塚山、沼ノ平山、名号下山、権現塚、火の塚山、峩々）・青根温泉</td></tr>
    <tr><td>柴田郡川崎町</td><td><code>989-15</code><span class="search-alias">98915</span></td><td>8</td><td>前川（その他）・本砂金</td></tr>
    <tr><td>伊具郡丸森町</td><td><code>981-21</code><span class="search-alias">98121</span></td><td>56</td><td>舘矢間舘山・舘矢間木沼</td></tr>
    <tr><td>伊具郡丸森町</td><td><code>981-22</code><span class="search-alias">98122</span></td><td>1</td><td>筆甫</td></tr>
    <tr><td>伊具郡丸森町</td><td><code>981-23</code><span class="search-alias">98123</span></td><td>3</td><td>大張川張・大張大蔵</td></tr>
    <tr><td>伊具郡丸森町</td><td><code>981-24</code><span class="search-alias">98124</span></td><td>2</td><td>金山・小斎</td></tr>
    <tr><td>伊具郡丸森町</td><td><code>981-25</code><span class="search-alias">98125</span></td><td>1</td><td>大内</td></tr>
    <tr><td>亘理郡亘理町</td><td><code>989-23</code><span class="search-alias">98923</span></td><td>24</td><td>逢隈（郡）・逢隈神宮寺</td></tr>
    <tr><td>亘理郡山元町</td><td><code>989-21</code><span class="search-alias">98921</span></td><td>2</td><td>真庭・坂元</td></tr>
    <tr><td>亘理郡山元町</td><td><code>989-22</code><span class="search-alias">98922</span></td><td>9</td><td>つばめの杜・浅生原</td></tr>
    <tr><td>宮城郡松島町</td><td><code>981-02</code><span class="search-alias">98102</span></td><td>11</td><td>桜渡戸・北小泉</td></tr>
    <tr><td>宮城郡七ヶ浜町</td><td><code>985-00</code><span class="search-alias">98500</span></td><td>1</td><td></td></tr>
    <tr><td>宮城郡七ヶ浜町</td><td><code>985-08</code><span class="search-alias">98508</span></td><td>12</td><td>汐見台南・菖蒲田浜</td></tr>
    <tr><td>宮城郡利府町</td><td><code>981-01</code><span class="search-alias">98101</span></td><td>21</td><td>しらかし台・新中道</td></tr>
    <tr><td>黒川郡大和町</td><td><code>981-32</code><span class="search-alias">98132</span></td><td>1</td><td>学苑</td></tr>
    <tr><td>黒川郡大和町</td><td><code>981-34</code><span class="search-alias">98134</span></td><td>18</td><td>鶴巣北目大崎・落合桧和田</td></tr>
    <tr><td>黒川郡大和町</td><td><code>981-36</code><span class="search-alias">98136</span></td><td>13</td><td>吉岡まほろば・テクノヒルズ</td></tr>
    <tr><td>黒川郡大郷町</td><td><code>981-35</code><span class="search-alias">98135</span></td><td>13</td><td>東成田・大松沢</td></tr>
    <tr><td>黒川郡大衡村</td><td><code>981-36</code><span class="search-alias">98136</span></td><td>12</td><td>ときわ台南・ときわ台</td></tr>
    <tr><td>加美郡色麻町</td><td><code>981-41</code><span class="search-alias">98141</span></td><td>13</td><td>小栗山・一の関</td></tr>
    <tr><td>加美郡加美町</td><td><code>981-42</code><span class="search-alias">98142</span></td><td>41</td><td>百目木３番・百目木１番</td></tr>
    <tr><td>加美郡加美町</td><td><code>981-43</code><span class="search-alias">98143</span></td><td>70</td><td>月崎（皆屋敷）・月崎（その他）</td></tr>
    <tr><td>加美郡加美町</td><td><code>981-44</code><span class="search-alias">98144</span></td><td>12</td><td>鳥屋ケ崎・沼ケ袋</td></tr>
    <tr><td>遠田郡涌谷町</td><td><code>987-01</code><span class="search-alias">98701</span></td><td>42</td><td>古道下二本杉・鷹野橋下中瀬</td></tr>
    <tr><td>遠田郡涌谷町</td><td><code>987-02</code><span class="search-alias">98702</span></td><td>6</td><td>猪岡短台・小里</td></tr>
    <tr><td>遠田郡美里町</td><td><code>987-00</code><span class="search-alias">98700</span></td><td>50</td><td>新妻の神・新一本柳</td></tr>
    <tr><td>遠田郡美里町</td><td><code>989-42</code><span class="search-alias">98942</span></td><td>9</td><td>鳥谷坂一・和多田沼</td></tr>
    <tr><td>牡鹿郡女川町</td><td><code>986-22</code><span class="search-alias">98622</span></td><td>34</td><td>海岸通り・市場通り</td></tr>
    <tr><td>本吉郡南三陸町</td><td><code>986-07</code><span class="search-alias">98607</span></td><td>56</td><td>志津川上保呂毛・志津川下保呂毛</td></tr>
    <tr><td>本吉郡南三陸町</td><td><code>988-04</code><span class="search-alias">98804</span></td><td>52</td><td>歌津田の頭・歌津南の沢</td></tr>
  </tbody>
</table>
</div>

### 秋田県（25 个市区町村，118 个号段，2156 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>秋田市</td><td><code>010-00</code><span class="search-alias">01000</span></td><td>47</td><td>楢山南新町下丁・楢山南新町上丁</td></tr>
    <tr><td>秋田市</td><td><code>010-01</code><span class="search-alias">01001</span></td><td>26</td><td>上新城湯ノ里・上新城石名坂</td></tr>
    <tr><td>秋田市</td><td><code>010-08</code><span class="search-alias">01008</span></td><td>41</td><td>旭川新藤田西町・手形からみでん</td></tr>
    <tr><td>秋田市</td><td><code>010-09</code><span class="search-alias">01009</span></td><td>51</td><td>保戸野千代田町・八橋運動公園</td></tr>
    <tr><td>秋田市</td><td><code>010-11</code><span class="search-alias">01011</span></td><td>6</td><td>太平目長崎・太平中関</td></tr>
    <tr><td>秋田市</td><td><code>010-12</code><span class="search-alias">01012</span></td><td>13</td><td>雄和芝野新田・雄和下黒瀬</td></tr>
    <tr><td>秋田市</td><td><code>010-13</code><span class="search-alias">01013</span></td><td>6</td><td>雄和神ケ村・雄和萱ケ沢</td></tr>
    <tr><td>秋田市</td><td><code>010-14</code><span class="search-alias">01014</span></td><td>35</td><td>四ツ小屋末戸松本・四ツ小屋小阿地</td></tr>
    <tr><td>秋田市</td><td><code>010-15</code><span class="search-alias">01015</span></td><td>6</td><td>下浜名ケ沢・下浜楢田</td></tr>
    <tr><td>秋田市</td><td><code>010-16</code><span class="search-alias">01016</span></td><td>36</td><td>新屋松美ガ丘北町・新屋松美ガ丘東町</td></tr>
    <tr><td>秋田市</td><td><code>011-09</code><span class="search-alias">01109</span></td><td>43</td><td>土崎港穀保町・飯島長野上町</td></tr>
    <tr><td>秋田市</td><td><code>019-26</code><span class="search-alias">01926</span></td><td>12</td><td>河辺北野田高屋・河辺大張野</td></tr>
    <tr><td>秋田市</td><td><code>019-27</code><span class="search-alias">01927</span></td><td>2</td><td>河辺三内・河辺岩見</td></tr>
    <tr><td>能代市</td><td><code>016-00</code><span class="search-alias">01600</span></td><td>13</td><td>荷八田・比八田</td></tr>
    <tr><td>能代市</td><td><code>016-01</code><span class="search-alias">01601</span></td><td>64</td><td>中嶋（その他）・九郎左衛門笹台</td></tr>
    <tr><td>能代市</td><td><code>016-08</code><span class="search-alias">01608</span></td><td>67</td><td>中嶋（１−９７〜１１６）・仙遊長根</td></tr>
    <tr><td>能代市</td><td><code>018-28</code><span class="search-alias">01828</span></td><td>11</td><td>外割田・久喜沢</td></tr>
    <tr><td>能代市</td><td><code>018-31</code><span class="search-alias">01831</span></td><td>45</td><td>二ツ井町飛根（その他）・二ツ井町飛根（富根）</td></tr>
    <tr><td>横手市</td><td><code>013-00</code><span class="search-alias">01300</span></td><td>64</td><td>清水町新田・前郷一番町</td></tr>
    <tr><td>横手市</td><td><code>013-01</code><span class="search-alias">01301</span></td><td>7</td><td>平鹿町上吉田・平鹿町下吉田</td></tr>
    <tr><td>横手市</td><td><code>013-02</code><span class="search-alias">01302</span></td><td>16</td><td>雄物川町谷地新田・雄物川町二井山</td></tr>
    <tr><td>横手市</td><td><code>013-03</code><span class="search-alias">01303</span></td><td>72</td><td>大雄本庄道北堰間・大雄根田谷地西</td></tr>
    <tr><td>横手市</td><td><code>013-04</code><span class="search-alias">01304</span></td><td>74</td><td>大雄大慈寺谷地・大雄乗阿気下</td></tr>
    <tr><td>横手市</td><td><code>013-05</code><span class="search-alias">01305</span></td><td>34</td><td>大森町高口下水戸堤・大森町文天鏡田</td></tr>
    <tr><td>横手市</td><td><code>013-08</code><span class="search-alias">01308</span></td><td>10</td><td>金沢中野・金沢本町</td></tr>
    <tr><td>横手市</td><td><code>019-05</code><span class="search-alias">01905</span></td><td>28</td><td>十文字町十五野新田・十文字町西原一番町</td></tr>
    <tr><td>横手市</td><td><code>019-07</code><span class="search-alias">01907</span></td><td>10</td><td>増田町湯野沢・増田町狙半内</td></tr>
    <tr><td>横手市</td><td><code>019-11</code><span class="search-alias">01911</span></td><td>9</td><td>山内小松川・山内平野沢</td></tr>
    <tr><td>大館市</td><td><code>017-00</code><span class="search-alias">01700</span></td><td>36</td><td>小釈迦内道下・小釈迦内道上</td></tr>
    <tr><td>大館市</td><td><code>017-08</code><span class="search-alias">01708</span></td><td>74</td><td>根下戸新町・相染沢中岱</td></tr>
    <tr><td>大館市</td><td><code>018-35</code><span class="search-alias">01835</span></td><td>6</td><td>外川原・山田</td></tr>
    <tr><td>大館市</td><td><code>018-56</code><span class="search-alias">01856</span></td><td>6</td><td>軽井沢・十二所</td></tr>
    <tr><td>大館市</td><td><code>018-57</code><span class="search-alias">01857</span></td><td>18</td><td>比内町白沢水沢・比内町小坪沢</td></tr>
    <tr><td>大館市</td><td><code>018-58</code><span class="search-alias">01858</span></td><td>1</td><td>比内町大葛</td></tr>
    <tr><td>男鹿市</td><td><code>010-03</code><span class="search-alias">01003</span></td><td>12</td><td>五里合中石・五里合鮪川</td></tr>
    <tr><td>男鹿市</td><td><code>010-04</code><span class="search-alias">01004</span></td><td>8</td><td>松木沢・福米沢</td></tr>
    <tr><td>男鹿市</td><td><code>010-05</code><span class="search-alias">01005</span></td><td>13</td><td>船川港本山門前・船川港南平沢</td></tr>
    <tr><td>男鹿市</td><td><code>010-06</code><span class="search-alias">01006</span></td><td>19</td><td>男鹿中国有地内・男鹿中浜間口</td></tr>
    <tr><td>湯沢市</td><td><code>012-00</code><span class="search-alias">01200</span></td><td>43</td><td>西中川原・上二井田</td></tr>
    <tr><td>湯沢市</td><td><code>012-01</code><span class="search-alias">01201</span></td><td>5</td><td>皆瀬（その他）・稲庭町</td></tr>
    <tr><td>湯沢市</td><td><code>012-08</code><span class="search-alias">01208</span></td><td>45</td><td>カツクイ沢山・西金堀沢山</td></tr>
    <tr><td>湯沢市</td><td><code>019-01</code><span class="search-alias">01901</span></td><td>3</td><td>院内銀山町・上院内</td></tr>
    <tr><td>湯沢市</td><td><code>019-02</code><span class="search-alias">01902</span></td><td>5</td><td>桑崎・小野</td></tr>
    <tr><td>湯沢市</td><td><code>019-03</code><span class="search-alias">01903</span></td><td>1</td><td>秋ノ宮</td></tr>
    <tr><td>湯沢市</td><td><code>019-04</code><span class="search-alias">01904</span></td><td>5</td><td>皆瀬（水上沢）・宇留院内</td></tr>
    <tr><td>鹿角市</td><td><code>018-51</code><span class="search-alias">01851</span></td><td>1</td><td>八幡平</td></tr>
    <tr><td>鹿角市</td><td><code>018-52</code><span class="search-alias">01852</span></td><td>3</td><td>尾去沢・花輪</td></tr>
    <tr><td>鹿角市</td><td><code>018-53</code><span class="search-alias">01853</span></td><td>7</td><td>十和田瀬田石・十和田毛馬内</td></tr>
    <tr><td>鹿角市</td><td><code>018-54</code><span class="search-alias">01854</span></td><td>2</td><td>十和田草木・十和田大湯</td></tr>
    <tr><td>由利本荘市</td><td><code>015-00</code><span class="search-alias">01500</span></td><td>58</td><td>石脇（山ノ神）・山内（その他）</td></tr>
    <tr><td>由利本荘市</td><td><code>015-02</code><span class="search-alias">01502</span></td><td>9</td><td>山内（三ツ方森）・東由利杉森</td></tr>
    <tr><td>由利本荘市</td><td><code>015-03</code><span class="search-alias">01503</span></td><td>23</td><td>小菅野・新上条</td></tr>
    <tr><td>由利本荘市</td><td><code>015-04</code><span class="search-alias">01504</span></td><td>12</td><td>矢島町七日町・矢島町田中町</td></tr>
    <tr><td>由利本荘市</td><td><code>015-05</code><span class="search-alias">01505</span></td><td>11</td><td>鳥海町戈之神・鳥海町中直根</td></tr>
    <tr><td>由利本荘市</td><td><code>015-07</code><span class="search-alias">01507</span></td><td>2</td><td>鳥海町下笹子・鳥海町上笹子</td></tr>
    <tr><td>由利本荘市</td><td><code>015-08</code><span class="search-alias">01508</span></td><td>71</td><td>出戸町（赤沼下道）・下川原中島</td></tr>
    <tr><td>由利本荘市</td><td><code>018-06</code><span class="search-alias">01806</span></td><td>4</td><td>西目町海士剥・西目町西目</td></tr>
    <tr><td>由利本荘市</td><td><code>018-07</code><span class="search-alias">01807</span></td><td>11</td><td>大内三川・岩谷町</td></tr>
    <tr><td>由利本荘市</td><td><code>018-08</code><span class="search-alias">01808</span></td><td>10</td><td>加賀沢・高尾</td></tr>
    <tr><td>由利本荘市</td><td><code>018-09</code><span class="search-alias">01809</span></td><td>7</td><td>岩野目沢・小栗山</td></tr>
    <tr><td>由利本荘市</td><td><code>018-12</code><span class="search-alias">01812</span></td><td>14</td><td>岩城亀田愛宕町・岩城亀田最上町</td></tr>
    <tr><td>由利本荘市</td><td><code>018-13</code><span class="search-alias">01813</span></td><td>5</td><td>岩城内道川・岩城君ケ野</td></tr>
    <tr><td>潟上市</td><td><code>010-01</code><span class="search-alias">01001</span></td><td>1</td><td>天王（追分、追分西、上北野、長沼）</td></tr>
    <tr><td>潟上市</td><td><code>010-02</code><span class="search-alias">01002</span></td><td>2</td><td>天王（その他）・天王大崎</td></tr>
    <tr><td>潟上市</td><td><code>018-14</code><span class="search-alias">01814</span></td><td>10</td><td>昭和豊川岡井戸・昭和豊川上虻川</td></tr>
    <tr><td>潟上市</td><td><code>018-15</code><span class="search-alias">01815</span></td><td>4</td><td>飯田川和田妹川・飯田川下虻川</td></tr>
    <tr><td>大仙市</td><td><code>014-00</code><span class="search-alias">01400</span></td><td>51</td><td>大曲あけぼの町・大曲日の出町</td></tr>
    <tr><td>大仙市</td><td><code>014-01</code><span class="search-alias">01401</span></td><td>8</td><td>高関上郷・新谷地</td></tr>
    <tr><td>大仙市</td><td><code>014-02</code><span class="search-alias">01402</span></td><td>7</td><td>長戸呂・上鶯野</td></tr>
    <tr><td>大仙市</td><td><code>014-07</code><span class="search-alias">01407</span></td><td>4</td><td>大神成・豊川</td></tr>
    <tr><td>大仙市</td><td><code>014-08</code><span class="search-alias">01408</span></td><td>5</td><td>戸地谷・上野田</td></tr>
    <tr><td>大仙市</td><td><code>014-14</code><span class="search-alias">01414</span></td><td>3</td><td>角間川町・六郷西根</td></tr>
    <tr><td>大仙市</td><td><code>019-16</code><span class="search-alias">01916</span></td><td>11</td><td>太田町小神成・太田町東今泉</td></tr>
    <tr><td>大仙市</td><td><code>019-17</code><span class="search-alias">01917</span></td><td>2</td><td>北楢岡・神宮寺</td></tr>
    <tr><td>大仙市</td><td><code>019-18</code><span class="search-alias">01918</span></td><td>60</td><td>南外坊田石兀ノ下・南外北田山田ケ沢</td></tr>
    <tr><td>大仙市</td><td><code>019-19</code><span class="search-alias">01919</span></td><td>55</td><td>南外西ノ又滝ノ沢・南外巣ノ沢石切場</td></tr>
    <tr><td>大仙市</td><td><code>019-21</code><span class="search-alias">01921</span></td><td>6</td><td>大沢郷寺・北野目</td></tr>
    <tr><td>大仙市</td><td><code>019-22</code><span class="search-alias">01922</span></td><td>4</td><td>大沢郷宿・正手沢</td></tr>
    <tr><td>大仙市</td><td><code>019-23</code><span class="search-alias">01923</span></td><td>5</td><td>金山沢・木原田</td></tr>
    <tr><td>大仙市</td><td><code>019-24</code><span class="search-alias">01924</span></td><td>9</td><td>協和上淀川・協和中淀川</td></tr>
    <tr><td>大仙市</td><td><code>019-25</code><span class="search-alias">01925</span></td><td>1</td><td>協和稲沢</td></tr>
    <tr><td>北秋田市</td><td><code>018-33</code><span class="search-alias">01833</span></td><td>20</td><td>鷹巣（平崎上岱）・鷹巣（その他）</td></tr>
    <tr><td>北秋田市</td><td><code>018-34</code><span class="search-alias">01834</span></td><td>4</td><td>中屋敷・七日市</td></tr>
    <tr><td>北秋田市</td><td><code>018-42</code><span class="search-alias">01842</span></td><td>16</td><td>八幡岱新田・新田目</td></tr>
    <tr><td>北秋田市</td><td><code>018-43</code><span class="search-alias">01843</span></td><td>3</td><td>米内沢・浦田</td></tr>
    <tr><td>北秋田市</td><td><code>018-45</code><span class="search-alias">01845</span></td><td>6</td><td>阿仁前田・五味堀</td></tr>
    <tr><td>北秋田市</td><td><code>018-46</code><span class="search-alias">01846</span></td><td>11</td><td>阿仁真木沢鉱山・阿仁荒瀬川櫃畑</td></tr>
    <tr><td>北秋田市</td><td><code>018-47</code><span class="search-alias">01847</span></td><td>11</td><td>阿仁戸鳥内・阿仁比立内</td></tr>
    <tr><td>にかほ市</td><td><code>018-01</code><span class="search-alias">01801</span></td><td>71</td><td>象潟町２丁目塩越・象潟町３丁目塩越</td></tr>
    <tr><td>にかほ市</td><td><code>018-03</code><span class="search-alias">01803</span></td><td>5</td><td>前川・金浦</td></tr>
    <tr><td>にかほ市</td><td><code>018-04</code><span class="search-alias">01804</span></td><td>17</td><td>伊勢居地・中三地</td></tr>
    <tr><td>仙北市</td><td><code>014-03</code><span class="search-alias">01403</span></td><td>60</td><td>角館町外ノ山官有地・角館町岩瀬下タ野</td></tr>
    <tr><td>仙北市</td><td><code>014-05</code><span class="search-alias">01405</span></td><td>6</td><td>西木町小山田・西木町西荒井</td></tr>
    <tr><td>仙北市</td><td><code>014-06</code><span class="search-alias">01406</span></td><td>2</td><td>西木町上桧木内・西木町桧木内</td></tr>
    <tr><td>仙北市</td><td><code>014-11</code><span class="search-alias">01411</span></td><td>6</td><td>田沢湖角館東前郷・田沢湖小松</td></tr>
    <tr><td>仙北市</td><td><code>014-12</code><span class="search-alias">01412</span></td><td>5</td><td>田沢湖生保内・田沢湖玉川</td></tr>
    <tr><td>鹿角郡小坂町</td><td><code>017-02</code><span class="search-alias">01702</span></td><td>6</td><td>小坂鉱山・荒谷</td></tr>
    <tr><td>鹿角郡小坂町</td><td><code>018-55</code><span class="search-alias">01855</span></td><td>1</td><td>十和田湖</td></tr>
    <tr><td>北秋田郡上小阿仁村</td><td><code>018-44</code><span class="search-alias">01844</span></td><td>10</td><td>沖田面・五反沢</td></tr>
    <tr><td>山本郡藤里町</td><td><code>018-32</code><span class="search-alias">01832</span></td><td>6</td><td>藤琴・大沢</td></tr>
    <tr><td>山本郡三種町</td><td><code>018-21</code><span class="search-alias">01821</span></td><td>4</td><td>上岩川・天瀬川</td></tr>
    <tr><td>山本郡三種町</td><td><code>018-23</code><span class="search-alias">01823</span></td><td>5</td><td>豊岡金田・志戸橋</td></tr>
    <tr><td>山本郡三種町</td><td><code>018-24</code><span class="search-alias">01824</span></td><td>8</td><td>久米岡新田・富岡新田</td></tr>
    <tr><td>山本郡八峰町</td><td><code>018-25</code><span class="search-alias">01825</span></td><td>12</td><td>峰浜目名潟・峰浜小手萩</td></tr>
    <tr><td>山本郡八峰町</td><td><code>018-26</code><span class="search-alias">01826</span></td><td>63</td><td>八森小入川家の上・八森寺の後川向</td></tr>
    <tr><td>南秋田郡五城目町</td><td><code>018-17</code><span class="search-alias">01817</span></td><td>28</td><td>石田六ケ村堰添・大川下樋口</td></tr>
    <tr><td>南秋田郡五城目町</td><td><code>018-18</code><span class="search-alias">01818</span></td><td>7</td><td>富津内中津又・富津内下山内</td></tr>
    <tr><td>南秋田郡八郎潟町</td><td><code>018-16</code><span class="search-alias">01816</span></td><td>29</td><td>上沖谷地・一日市</td></tr>
    <tr><td>南秋田郡井川町</td><td><code>018-15</code><span class="search-alias">01815</span></td><td>15</td><td>八田大倉・保野子</td></tr>
    <tr><td>南秋田郡大潟村</td><td><code>010-04</code><span class="search-alias">01004</span></td><td>12</td><td>中央・方上</td></tr>
    <tr><td>仙北郡美郷町</td><td><code>019-12</code><span class="search-alias">01912</span></td><td>7</td><td>金沢西根・上深井</td></tr>
    <tr><td>仙北郡美郷町</td><td><code>019-13</code><span class="search-alias">01913</span></td><td>2</td><td>野荒町・金沢</td></tr>
    <tr><td>仙北郡美郷町</td><td><code>019-14</code><span class="search-alias">01914</span></td><td>5</td><td>六郷東根・野中</td></tr>
    <tr><td>仙北郡美郷町</td><td><code>019-15</code><span class="search-alias">01915</span></td><td>11</td><td>羽貫谷地・金沢東根</td></tr>
    <tr><td>雄勝郡羽後町</td><td><code>012-11</code><span class="search-alias">01211</span></td><td>26</td><td>西馬音内堀回・嶋田新田</td></tr>
    <tr><td>雄勝郡羽後町</td><td><code>012-12</code><span class="search-alias">01212</span></td><td>3</td><td>軽井沢・上到米</td></tr>
    <tr><td>雄勝郡羽後町</td><td><code>012-13</code><span class="search-alias">01213</span></td><td>3</td><td>上仙道・中仙道</td></tr>
    <tr><td>雄勝郡東成瀬村</td><td><code>019-08</code><span class="search-alias">01908</span></td><td>4</td><td>田子内・岩井川</td></tr>
  </tbody>
</table>
</div>

### 山形県（35 个市区町村，110 个号段，1958 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>山形市</td><td><code>990-00</code><span class="search-alias">99000</span></td><td>61</td><td>上宝沢（その他）・流通センター</td></tr>
    <tr><td>山形市</td><td><code>990-08</code><span class="search-alias">99008</span></td><td>88</td><td>くぬぎざわ西・馬見ケ崎</td></tr>
    <tr><td>山形市</td><td><code>990-21</code><span class="search-alias">99021</span></td><td>9</td><td>あけぼの・伊達城</td></tr>
    <tr><td>山形市</td><td><code>990-22</code><span class="search-alias">99022</span></td><td>21</td><td>立谷川・上東山</td></tr>
    <tr><td>山形市</td><td><code>990-23</code><span class="search-alias">99023</span></td><td>64</td><td>上宝沢（不動上）・みはらしの丘</td></tr>
    <tr><td>山形市</td><td><code>990-24</code><span class="search-alias">99024</span></td><td>49</td><td>あかねケ丘・南四番町</td></tr>
    <tr><td>山形市</td><td><code>999-33</code><span class="search-alias">99933</span></td><td>1</td><td>山寺</td></tr>
    <tr><td>米沢市</td><td><code>992-00</code><span class="search-alias">99200</span></td><td>71</td><td>六郷町西藤泉・窪田町東江股</td></tr>
    <tr><td>米沢市</td><td><code>992-01</code><span class="search-alias">99201</span></td><td>9</td><td>アルカディア・上新田</td></tr>
    <tr><td>米沢市</td><td><code>992-11</code><span class="search-alias">99211</span></td><td>8</td><td>万世町牛森・万世町金谷</td></tr>
    <tr><td>米沢市</td><td><code>992-12</code><span class="search-alias">99212</span></td><td>6</td><td>大沢（大沢、笠松）・赤崩（その他）</td></tr>
    <tr><td>米沢市</td><td><code>992-13</code><span class="search-alias">99213</span></td><td>2</td><td>大沢（その他）・板谷</td></tr>
    <tr><td>米沢市</td><td><code>992-14</code><span class="search-alias">99214</span></td><td>18</td><td>赤崩（山王浦）・南原猪苗代町</td></tr>
    <tr><td>米沢市</td><td><code>992-15</code><span class="search-alias">99215</span></td><td>3</td><td>入田沢・口田沢</td></tr>
    <tr><td>鶴岡市</td><td><code>997-00</code><span class="search-alias">99700</span></td><td>55</td><td>大宝寺（その他）・東新斎町</td></tr>
    <tr><td>鶴岡市</td><td><code>997-01</code><span class="search-alias">99701</span></td><td>35</td><td>羽黒町馬渡ノ内下・大宝寺（中野）</td></tr>
    <tr><td>鶴岡市</td><td><code>997-02</code><span class="search-alias">99702</span></td><td>1</td><td>羽黒町手向</td></tr>
    <tr><td>鶴岡市</td><td><code>997-03</code><span class="search-alias">99703</span></td><td>27</td><td>たらのき代・西片屋</td></tr>
    <tr><td>鶴岡市</td><td><code>997-04</code><span class="search-alias">99704</span></td><td>10</td><td>中野新田・上名川</td></tr>
    <tr><td>鶴岡市</td><td><code>997-05</code><span class="search-alias">99705</span></td><td>2</td><td>田麦俣・大網</td></tr>
    <tr><td>鶴岡市</td><td><code>997-06</code><span class="search-alias">99706</span></td><td>6</td><td>下田沢・上田沢</td></tr>
    <tr><td>鶴岡市</td><td><code>997-07</code><span class="search-alias">99707</span></td><td>8</td><td>少連寺・坂野下</td></tr>
    <tr><td>鶴岡市</td><td><code>997-08</code><span class="search-alias">99708</span></td><td>51</td><td>小真木原町・伊勢横内</td></tr>
    <tr><td>鶴岡市</td><td><code>997-11</code><span class="search-alias">99711</span></td><td>18</td><td>大山（その他）・千安京田</td></tr>
    <tr><td>鶴岡市</td><td><code>997-12</code><span class="search-alias">99712</span></td><td>6</td><td>湯野浜・今泉</td></tr>
    <tr><td>鶴岡市</td><td><code>999-66</code><span class="search-alias">99966</span></td><td>1</td><td>添川（渡戸沢「筍沢温泉」）</td></tr>
    <tr><td>鶴岡市</td><td><code>999-71</code><span class="search-alias">99971</span></td><td>6</td><td>小名部・大岩川</td></tr>
    <tr><td>鶴岡市</td><td><code>999-72</code><span class="search-alias">99972</span></td><td>7</td><td>山五十川・小菅野代</td></tr>
    <tr><td>鶴岡市</td><td><code>999-73</code><span class="search-alias">99973</span></td><td>6</td><td>菅野代・温海川</td></tr>
    <tr><td>鶴岡市</td><td><code>999-74</code><span class="search-alias">99974</span></td><td>4</td><td>堅苔沢・小波渡</td></tr>
    <tr><td>鶴岡市</td><td><code>999-75</code><span class="search-alias">99975</span></td><td>8</td><td>みずほ・中沢</td></tr>
    <tr><td>鶴岡市</td><td><code>999-76</code><span class="search-alias">99976</span></td><td>39</td><td>添川（その他）・箕升新田</td></tr>
    <tr><td>酒田市</td><td><code>998-00</code><span class="search-alias">99800</span></td><td>51</td><td>穂積（その他）・北千日堂前</td></tr>
    <tr><td>酒田市</td><td><code>998-01</code><span class="search-alias">99801</span></td><td>10</td><td>坂野辺新田・広野新田</td></tr>
    <tr><td>酒田市</td><td><code>998-02</code><span class="search-alias">99802</span></td><td>1</td><td>飛島</td></tr>
    <tr><td>酒田市</td><td><code>998-08</code><span class="search-alias">99808</span></td><td>56</td><td>東中の口町・大野新田</td></tr>
    <tr><td>酒田市</td><td><code>999-67</code><span class="search-alias">99967</span></td><td>23</td><td>桜林興野・山谷新田</td></tr>
    <tr><td>酒田市</td><td><code>999-68</code><span class="search-alias">99968</span></td><td>35</td><td>総光寺沢・地見興屋</td></tr>
    <tr><td>酒田市</td><td><code>999-77</code><span class="search-alias">99977</span></td><td>7</td><td>落野目・新堀</td></tr>
    <tr><td>酒田市</td><td><code>999-81</code><span class="search-alias">99981</span></td><td>25</td><td>穂積（門田）・中野曽根</td></tr>
    <tr><td>酒田市</td><td><code>999-82</code><span class="search-alias">99982</span></td><td>30</td><td>大久保・上青沢</td></tr>
    <tr><td>酒田市</td><td><code>999-84</code><span class="search-alias">99984</span></td><td>3</td><td>千代田・宮内</td></tr>
    <tr><td>新庄市</td><td><code>996-00</code><span class="search-alias">99600</span></td><td>41</td><td>十日町（その他）・東谷地田町</td></tr>
    <tr><td>新庄市</td><td><code>996-01</code><span class="search-alias">99601</span></td><td>2</td><td>本合海・升形</td></tr>
    <tr><td>新庄市</td><td><code>999-51</code><span class="search-alias">99951</span></td><td>4</td><td>十日町（猫屋敷３２９〜３５６）・萩野</td></tr>
    <tr><td>寒河江市</td><td><code>990-05</code><span class="search-alias">99005</span></td><td>14</td><td>中央工業団地（１番地）・清助新田</td></tr>
    <tr><td>寒河江市</td><td><code>991-00</code><span class="search-alias">99100</span></td><td>48</td><td>中央工業団地（その他）・越井坂町</td></tr>
    <tr><td>上山市</td><td><code>999-31</code><span class="search-alias">99931</span></td><td>47</td><td>みはらしの丘・蔵王の森</td></tr>
    <tr><td>上山市</td><td><code>999-32</code><span class="search-alias">99932</span></td><td>30</td><td>けやきの森・阿弥陀地</td></tr>
    <tr><td>村山市</td><td><code>995-00</code><span class="search-alias">99500</span></td><td>36</td><td>楯岡新高田・楯岡鶴ケ町</td></tr>
    <tr><td>村山市</td><td><code>995-01</code><span class="search-alias">99501</span></td><td>3</td><td>湯野沢・大久保</td></tr>
    <tr><td>村山市</td><td><code>995-02</code><span class="search-alias">99502</span></td><td>9</td><td>雪の観音郷・長善寺</td></tr>
    <tr><td>長井市</td><td><code>993-00</code><span class="search-alias">99300</span></td><td>46</td><td>下伊佐沢・中伊佐沢</td></tr>
    <tr><td>天童市</td><td><code>994-00</code><span class="search-alias">99400</span></td><td>63</td><td>芳賀タウン南・芳賀タウン北</td></tr>
    <tr><td>天童市</td><td><code>994-01</code><span class="search-alias">99401</span></td><td>4</td><td>川原子・田麦野</td></tr>
    <tr><td>東根市</td><td><code>999-37</code><span class="search-alias">99937</span></td><td>78</td><td>神町営団三条通り・神町営団一条通り</td></tr>
    <tr><td>尾花沢市</td><td><code>999-42</code><span class="search-alias">99942</span></td><td>24</td><td>上ノ畑（１７５−８）・新町中央</td></tr>
    <tr><td>尾花沢市</td><td><code>999-43</code><span class="search-alias">99943</span></td><td>8</td><td>上ノ畑（その他）・銀山新畑</td></tr>
    <tr><td>尾花沢市</td><td><code>999-44</code><span class="search-alias">99944</span></td><td>5</td><td>細野・延沢</td></tr>
    <tr><td>尾花沢市</td><td><code>999-45</code><span class="search-alias">99945</span></td><td>7</td><td>名木沢・野黒沢</td></tr>
    <tr><td>南陽市</td><td><code>992-04</code><span class="search-alias">99204</span></td><td>9</td><td>宮内・竹原</td></tr>
    <tr><td>南陽市</td><td><code>992-05</code><span class="search-alias">99205</span></td><td>4</td><td>太郎・小滝</td></tr>
    <tr><td>南陽市</td><td><code>999-22</code><span class="search-alias">99922</span></td><td>34</td><td>若狭郷屋・二色根</td></tr>
    <tr><td>東村山郡山辺町</td><td><code>990-03</code><span class="search-alias">99003</span></td><td>17</td><td>三河尻・緑ケ丘</td></tr>
    <tr><td>東村山郡中山町</td><td><code>990-04</code><span class="search-alias">99004</span></td><td>11</td><td>向新田・あおば</td></tr>
    <tr><td>西村山郡河北町</td><td><code>999-35</code><span class="search-alias">99935</span></td><td>14</td><td>谷地ひな市・谷地荒町東</td></tr>
    <tr><td>西村山郡西川町</td><td><code>990-07</code><span class="search-alias">99007</span></td><td>17</td><td>本道寺・月山沢</td></tr>
    <tr><td>西村山郡朝日町</td><td><code>990-13</code><span class="search-alias">99013</span></td><td>6</td><td>大暮山・玉ノ井</td></tr>
    <tr><td>西村山郡朝日町</td><td><code>990-14</code><span class="search-alias">99014</span></td><td>14</td><td>四ノ沢・和合平</td></tr>
    <tr><td>西村山郡朝日町</td><td><code>990-15</code><span class="search-alias">99015</span></td><td>10</td><td>大船木・石須部</td></tr>
    <tr><td>西村山郡大江町</td><td><code>990-11</code><span class="search-alias">99011</span></td><td>27</td><td>左沢（その他）・十八才甲</td></tr>
    <tr><td>西村山郡大江町</td><td><code>990-12</code><span class="search-alias">99012</span></td><td>6</td><td>小清・月布</td></tr>
    <tr><td>西村山郡大江町</td><td><code>991-08</code><span class="search-alias">99108</span></td><td>1</td><td>左沢（１５１８−３、１７５０−１〜２２２８−１８、２２５５−１〜２２５７−２８、２３１６〜２３１８、２４３０−１〜２４３１−７５）</td></tr>
    <tr><td>北村山郡大石田町</td><td><code>999-41</code><span class="search-alias">99941</span></td><td>17</td><td>鷹巣（その他）・駅前通り</td></tr>
    <tr><td>北村山郡大石田町</td><td><code>999-45</code><span class="search-alias">99945</span></td><td>1</td><td>鷹巣（岡草山）</td></tr>
    <tr><td>最上郡金山町</td><td><code>999-54</code><span class="search-alias">99954</span></td><td>12</td><td>谷口銀山・下野明</td></tr>
    <tr><td>最上郡最上町</td><td><code>999-61</code><span class="search-alias">99961</span></td><td>8</td><td>東法田・堺田</td></tr>
    <tr><td>最上郡最上町</td><td><code>999-62</code><span class="search-alias">99962</span></td><td>5</td><td>月楯・若宮</td></tr>
    <tr><td>最上郡舟形町</td><td><code>999-46</code><span class="search-alias">99946</span></td><td>6</td><td>長者原・富田</td></tr>
    <tr><td>最上郡真室川町</td><td><code>999-53</code><span class="search-alias">99953</span></td><td>6</td><td>川ノ内（その他）・木ノ下</td></tr>
    <tr><td>最上郡真室川町</td><td><code>999-55</code><span class="search-alias">99955</span></td><td>2</td><td>差首鍋・大沢</td></tr>
    <tr><td>最上郡真室川町</td><td><code>999-56</code><span class="search-alias">99956</span></td><td>4</td><td>川ノ内（２〜１２８番地、４１９〜６１４番地、１７１７番地、三滝、春木）・大滝</td></tr>
    <tr><td>最上郡大蔵村</td><td><code>996-02</code><span class="search-alias">99602</span></td><td>5</td><td>南山（その他）・合海</td></tr>
    <tr><td>最上郡大蔵村</td><td><code>996-03</code><span class="search-alias">99603</span></td><td>1</td><td>南山（４３０番地以上「１７７０−１〜２、１８６２−４２、１９２３−５を除く」、大谷地、折渡、鍵金野、金山、滝ノ沢、豊牧、沼の台、肘折、平林）</td></tr>
    <tr><td>最上郡鮭川村</td><td><code>999-52</code><span class="search-alias">99952</span></td><td>9</td><td>石名坂・中渡</td></tr>
    <tr><td>最上郡戸沢村</td><td><code>999-63</code><span class="search-alias">99963</span></td><td>5</td><td>岩清水・松坂</td></tr>
    <tr><td>最上郡戸沢村</td><td><code>999-64</code><span class="search-alias">99964</span></td><td>4</td><td>古口（その他）・角川</td></tr>
    <tr><td>最上郡戸沢村</td><td><code>999-68</code><span class="search-alias">99968</span></td><td>1</td><td>古口（柏沢）</td></tr>
    <tr><td>東置賜郡高畠町</td><td><code>992-02</code><span class="search-alias">99202</span></td><td>5</td><td>元和田・下和田</td></tr>
    <tr><td>東置賜郡高畠町</td><td><code>992-03</code><span class="search-alias">99203</span></td><td>24</td><td>入生田・安久津</td></tr>
    <tr><td>東置賜郡高畠町</td><td><code>999-21</code><span class="search-alias">99921</span></td><td>9</td><td>小其塚・福沢南</td></tr>
    <tr><td>東置賜郡川西町</td><td><code>992-06</code><span class="search-alias">99206</span></td><td>3</td><td>東大塚・西大塚</td></tr>
    <tr><td>東置賜郡川西町</td><td><code>999-01</code><span class="search-alias">99901</span></td><td>15</td><td>上奥田・上小松</td></tr>
    <tr><td>東置賜郡川西町</td><td><code>999-02</code><span class="search-alias">99902</span></td><td>4</td><td>下平柳・尾長島</td></tr>
    <tr><td>東置賜郡川西町</td><td><code>999-03</code><span class="search-alias">99903</span></td><td>1</td><td>玉庭</td></tr>
    <tr><td>西置賜郡小国町</td><td><code>999-12</code><span class="search-alias">99912</span></td><td>9</td><td>市野々・河原角</td></tr>
    <tr><td>西置賜郡小国町</td><td><code>999-13</code><span class="search-alias">99913</span></td><td>36</td><td>小国小坂町・あけぼの</td></tr>
    <tr><td>西置賜郡小国町</td><td><code>999-14</code><span class="search-alias">99914</span></td><td>19</td><td>網代瀬・太鼓沢</td></tr>
    <tr><td>西置賜郡小国町</td><td><code>999-15</code><span class="search-alias">99915</span></td><td>13</td><td>玉川中里・足水中里</td></tr>
    <tr><td>西置賜郡白鷹町</td><td><code>992-07</code><span class="search-alias">99207</span></td><td>9</td><td>箕和田・横田尻</td></tr>
    <tr><td>西置賜郡白鷹町</td><td><code>992-08</code><span class="search-alias">99208</span></td><td>15</td><td>荒砥乙・佐野原</td></tr>
    <tr><td>西置賜郡飯豊町</td><td><code>999-04</code><span class="search-alias">99904</span></td><td>13</td><td>川内戸・宇津沢</td></tr>
    <tr><td>西置賜郡飯豊町</td><td><code>999-06</code><span class="search-alias">99906</span></td><td>7</td><td>添川・黒沢</td></tr>
    <tr><td>西置賜郡飯豊町</td><td><code>999-11</code><span class="search-alias">99911</span></td><td>3</td><td>手ノ子・小白川</td></tr>
    <tr><td>東田川郡三川町</td><td><code>997-13</code><span class="search-alias">99713</span></td><td>20</td><td>押切新田・角田二口</td></tr>
    <tr><td>東田川郡庄内町</td><td><code>999-66</code><span class="search-alias">99966</span></td><td>9</td><td>三ケ沢・千本杉</td></tr>
    <tr><td>東田川郡庄内町</td><td><code>999-77</code><span class="search-alias">99977</span></td><td>53</td><td>本小野方・西小野方</td></tr>
    <tr><td>飽海郡遊佐町</td><td><code>999-83</code><span class="search-alias">99983</span></td><td>12</td><td>白井新田・鹿野沢</td></tr>
    <tr><td>飽海郡遊佐町</td><td><code>999-84</code><span class="search-alias">99984</span></td><td>8</td><td>菅里（十里塚）・宮田</td></tr>
    <tr><td>飽海郡遊佐町</td><td><code>999-85</code><span class="search-alias">99985</span></td><td>6</td><td>菅里（その他）・富岡</td></tr>
  </tbody>
</table>
</div>

### 福島県（59 个市区町村，197 个号段，3642 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>福島市</td><td><code>960-00</code><span class="search-alias">96000</span></td><td>1</td><td></td></tr>
    <tr><td>福島市</td><td><code>960-01</code><span class="search-alias">96001</span></td><td>9</td><td>本内（その他）・南矢野目</td></tr>
    <tr><td>福島市</td><td><code>960-02</code><span class="search-alias">96002</span></td><td>9</td><td>飯坂町東湯野・飯坂町茂庭</td></tr>
    <tr><td>福島市</td><td><code>960-08</code><span class="search-alias">96008</span></td><td>1</td><td>大波</td></tr>
    <tr><td>福島市</td><td><code>960-11</code><span class="search-alias">96011</span></td><td>8</td><td>下鳥渡・永井川</td></tr>
    <tr><td>福島市</td><td><code>960-12</code><span class="search-alias">96012</span></td><td>10</td><td>松川町下川崎・松川町浅川</td></tr>
    <tr><td>福島市</td><td><code>960-13</code><span class="search-alias">96013</span></td><td>5</td><td>飯野町大久保・飯野町明治</td></tr>
    <tr><td>福島市</td><td><code>960-21</code><span class="search-alias">96021</span></td><td>10</td><td>桜本（その他）・土湯温泉町</td></tr>
    <tr><td>福島市</td><td><code>960-22</code><span class="search-alias">96022</span></td><td>4</td><td>桜本（木通沢）・町庭坂</td></tr>
    <tr><td>福島市</td><td><code>960-80</code><span class="search-alias">96080</span></td><td>49</td><td>三河南町・曽根田町</td></tr>
    <tr><td>福島市</td><td><code>960-81</code><span class="search-alias">96081</span></td><td>42</td><td>北五老内町・五老内町</td></tr>
    <tr><td>福島市</td><td><code>960-82</code><span class="search-alias">96082</span></td><td>35</td><td>大森（２−２）・本内（南下釜）</td></tr>
    <tr><td>会津若松市</td><td><code>965-00</code><span class="search-alias">96500</span></td><td>81</td><td>高野町橋本木流・町北町上荒久田</td></tr>
    <tr><td>会津若松市</td><td><code>965-01</code><span class="search-alias">96501</span></td><td>25</td><td>北会津町ほたるの森・北会津町宮袋新田</td></tr>
    <tr><td>会津若松市</td><td><code>965-02</code><span class="search-alias">96502</span></td><td>5</td><td>湊町静潟・湊町平潟</td></tr>
    <tr><td>会津若松市</td><td><code>965-08</code><span class="search-alias">96508</span></td><td>70</td><td>門田町工業団地・神指町南四合</td></tr>
    <tr><td>会津若松市</td><td><code>969-34</code><span class="search-alias">96934</span></td><td>16</td><td>河東町工業団地・河東町大田原</td></tr>
    <tr><td>会津若松市</td><td><code>969-51</code><span class="search-alias">96951</span></td><td>17</td><td>大戸町上三寄大豆田・大戸町小谷湯ノ平</td></tr>
    <tr><td>会津若松市</td><td><code>969-60</code><span class="search-alias">96960</span></td><td>12</td><td>北会津町水季の里・北会津町麻生新田</td></tr>
    <tr><td>会津若松市</td><td><code>969-61</code><span class="search-alias">96961</span></td><td>8</td><td>北会津町三本松・北会津町上米塚</td></tr>
    <tr><td>郡山市</td><td><code>963-00</code><span class="search-alias">96300</span></td><td>1</td><td></td></tr>
    <tr><td>郡山市</td><td><code>963-01</code><span class="search-alias">96301</span></td><td>27</td><td>安積町（柴宮東）・三穂田町下守屋</td></tr>
    <tr><td>郡山市</td><td><code>963-02</code><span class="search-alias">96302</span></td><td>18</td><td>逢瀬町多田野・逢瀬町河内</td></tr>
    <tr><td>郡山市</td><td><code>963-05</code><span class="search-alias">96305</span></td><td>13</td><td>喜久田町堀之内・喜久田町前田沢</td></tr>
    <tr><td>郡山市</td><td><code>963-06</code><span class="search-alias">96306</span></td><td>10</td><td>富久山町北小泉・富久山町南小泉</td></tr>
    <tr><td>郡山市</td><td><code>963-07</code><span class="search-alias">96307</span></td><td>14</td><td>田村町上行合・田村町下行合</td></tr>
    <tr><td>郡山市</td><td><code>963-08</code><span class="search-alias">96308</span></td><td>7</td><td>中田町牛縊本郷・中田町木目沢</td></tr>
    <tr><td>郡山市</td><td><code>963-09</code><span class="search-alias">96309</span></td><td>13</td><td>西田町三町目・西田町根木屋</td></tr>
    <tr><td>郡山市</td><td><code>963-11</code><span class="search-alias">96311</span></td><td>11</td><td>田村町御代田・田村町大善寺</td></tr>
    <tr><td>郡山市</td><td><code>963-12</code><span class="search-alias">96312</span></td><td>8</td><td>田村町下道渡・田村町栃山神</td></tr>
    <tr><td>郡山市</td><td><code>963-13</code><span class="search-alias">96313</span></td><td>10</td><td>熱海町下伊豆島・熱海町上伊豆島</td></tr>
    <tr><td>郡山市</td><td><code>963-14</code><span class="search-alias">96314</span></td><td>4</td><td>湖南町浜路・湖南町横沢</td></tr>
    <tr><td>郡山市</td><td><code>963-15</code><span class="search-alias">96315</span></td><td>2</td><td>湖南町中野・湖南町三代</td></tr>
    <tr><td>郡山市</td><td><code>963-16</code><span class="search-alias">96316</span></td><td>3</td><td>湖南町馬入新田・湖南町福良</td></tr>
    <tr><td>郡山市</td><td><code>963-80</code><span class="search-alias">96380</span></td><td>44</td><td>富久山町久保田・富久山町八山田</td></tr>
    <tr><td>郡山市</td><td><code>963-88</code><span class="search-alias">96388</span></td><td>55</td><td>桑野清水台・菜根屋敷</td></tr>
    <tr><td>いわき市</td><td><code>970-00</code><span class="search-alias">97000</span></td><td>1</td><td></td></tr>
    <tr><td>いわき市</td><td><code>970-01</code><span class="search-alias">97001</span></td><td>13</td><td>平原高野・平上大越</td></tr>
    <tr><td>いわき市</td><td><code>970-02</code><span class="search-alias">97002</span></td><td>9</td><td>平沼ノ内諏訪原・平下山口</td></tr>
    <tr><td>いわき市</td><td><code>970-03</code><span class="search-alias">97003</span></td><td>7</td><td>小名浜上神白・小名浜下神白</td></tr>
    <tr><td>いわき市</td><td><code>970-11</code><span class="search-alias">97011</span></td><td>10</td><td>好間町上好間・好間町中好間</td></tr>
    <tr><td>いわき市</td><td><code>970-12</code><span class="search-alias">97012</span></td><td>4</td><td>三和町渡戸（その他）・三和町下永井</td></tr>
    <tr><td>いわき市</td><td><code>970-13</code><span class="search-alias">97013</span></td><td>8</td><td>三和町渡戸（川前）・三和町上三坂</td></tr>
    <tr><td>いわき市</td><td><code>970-80</code><span class="search-alias">97080</span></td><td>41</td><td>平下平窪山土内町・平下平窪中島町</td></tr>
    <tr><td>いわき市</td><td><code>971-81</code><span class="search-alias">97181</span></td><td>48</td><td>小名浜西君ケ塚町・小名浜南君ケ塚町</td></tr>
    <tr><td>いわき市</td><td><code>972-01</code><span class="search-alias">97201</span></td><td>4</td><td>遠野町深山田・遠野町上遠野</td></tr>
    <tr><td>いわき市</td><td><code>972-02</code><span class="search-alias">97202</span></td><td>3</td><td>遠野町入遠野・遠野町上根本</td></tr>
    <tr><td>いわき市</td><td><code>972-83</code><span class="search-alias">97283</span></td><td>23</td><td>常磐下湯長谷町・常磐上湯長谷町</td></tr>
    <tr><td>いわき市</td><td><code>973-84</code><span class="search-alias">97384</span></td><td>11</td><td>内郷御台境町・内郷高野町</td></tr>
    <tr><td>いわき市</td><td><code>974-01</code><span class="search-alias">97401</span></td><td>3</td><td>田人町旅人（その他）・田人町南大平</td></tr>
    <tr><td>いわき市</td><td><code>974-02</code><span class="search-alias">97402</span></td><td>4</td><td>田人町旅人（水呑場）・田人町荷路夫</td></tr>
    <tr><td>いわき市</td><td><code>974-82</code><span class="search-alias">97482</span></td><td>18</td><td>錦町中央・仁井田町</td></tr>
    <tr><td>いわき市</td><td><code>979-01</code><span class="search-alias">97901</span></td><td>12</td><td>勿来町（九面）・勿来町（白米）</td></tr>
    <tr><td>いわき市</td><td><code>979-02</code><span class="search-alias">97902</span></td><td>20</td><td>四倉町上仁井田・四倉町下仁井田</td></tr>
    <tr><td>いわき市</td><td><code>979-03</code><span class="search-alias">97903</span></td><td>8</td><td>久之浜町久之浜・久之浜町金ケ沢</td></tr>
    <tr><td>いわき市</td><td><code>979-31</code><span class="search-alias">97931</span></td><td>12</td><td>小川町下小川・小川町西小川</td></tr>
    <tr><td>いわき市</td><td><code>979-32</code><span class="search-alias">97932</span></td><td>4</td><td>川前町小白井・川前町上桶売</td></tr>
    <tr><td>白河市</td><td><code>961-00</code><span class="search-alias">96100</span></td><td>65</td><td>五番町川原・金勝寺東</td></tr>
    <tr><td>白河市</td><td><code>961-03</code><span class="search-alias">96103</span></td><td>9</td><td>東工業団地・東下野出島</td></tr>
    <tr><td>白河市</td><td><code>961-04</code><span class="search-alias">96104</span></td><td>15</td><td>表郷河東田・表郷深渡戸</td></tr>
    <tr><td>白河市</td><td><code>961-08</code><span class="search-alias">96108</span></td><td>62</td><td>十三原道上・十三原道下</td></tr>
    <tr><td>白河市</td><td><code>961-09</code><span class="search-alias">96109</span></td><td>65</td><td>北登り町・南堀川端</td></tr>
    <tr><td>白河市</td><td><code>961-80</code><span class="search-alias">96180</span></td><td>1</td><td>大信隈戸（北小萱）</td></tr>
    <tr><td>白河市</td><td><code>969-03</code><span class="search-alias">96903</span></td><td>9</td><td>大信隈戸（その他）・大信田園町府</td></tr>
    <tr><td>須賀川市</td><td><code>962-00</code><span class="search-alias">96200</span></td><td>48</td><td>北山寺町・池ノ下町</td></tr>
    <tr><td>須賀川市</td><td><code>962-01</code><span class="search-alias">96201</span></td><td>6</td><td>花の里・木之崎</td></tr>
    <tr><td>須賀川市</td><td><code>962-02</code><span class="search-alias">96202</span></td><td>6</td><td>滝（赤土、雁田、北久保、白砂、白砂山、大新畑、大日前、滝西、チャクの下、日向前、本郷、前田）・勢至堂</td></tr>
    <tr><td>須賀川市</td><td><code>962-03</code><span class="search-alias">96203</span></td><td>10</td><td>滝（その他）・北横田</td></tr>
    <tr><td>須賀川市</td><td><code>962-04</code><span class="search-alias">96204</span></td><td>6</td><td>宮の杜・向陽町</td></tr>
    <tr><td>須賀川市</td><td><code>962-07</code><span class="search-alias">96207</span></td><td>12</td><td>上小山田・下小山田</td></tr>
    <tr><td>須賀川市</td><td><code>962-08</code><span class="search-alias">96208</span></td><td>56</td><td>高久田境・六郎兵衛</td></tr>
    <tr><td>喜多方市</td><td><code>966-00</code><span class="search-alias">96600</span></td><td>72</td><td>関柴町三津井・岩月町入田付</td></tr>
    <tr><td>喜多方市</td><td><code>966-01</code><span class="search-alias">96601</span></td><td>8</td><td>熱塩加納町加納・熱塩加納町居廻</td></tr>
    <tr><td>喜多方市</td><td><code>966-08</code><span class="search-alias">96608</span></td><td>78</td><td>小田付道上・さつきが丘</td></tr>
    <tr><td>喜多方市</td><td><code>966-09</code><span class="search-alias">96609</span></td><td>18</td><td>上三宮町上三宮・豊川町高堂太</td></tr>
    <tr><td>喜多方市</td><td><code>969-35</code><span class="search-alias">96935</span></td><td>30</td><td>塩川町新井田谷地・塩川町源太屋敷</td></tr>
    <tr><td>喜多方市</td><td><code>969-41</code><span class="search-alias">96941</span></td><td>61</td><td>山都町上ノ原道東・山都町弥左エ門田</td></tr>
    <tr><td>喜多方市</td><td><code>969-43</code><span class="search-alias">96943</span></td><td>10</td><td>高郷町池ノ原・高郷町大田賀</td></tr>
    <tr><td>相馬市</td><td><code>976-00</code><span class="search-alias">97600</span></td><td>32</td><td>北小泉・北飯渕</td></tr>
    <tr><td>相馬市</td><td><code>976-01</code><span class="search-alias">97601</span></td><td>4</td><td>東玉野・粟津</td></tr>
    <tr><td>相馬市</td><td><code>979-25</code><span class="search-alias">97925</span></td><td>10</td><td>日下石・坪田</td></tr>
    <tr><td>二本松市</td><td><code>964-00</code><span class="search-alias">96400</span></td><td>72</td><td>永田（長坂国有林）・岳温泉西大和</td></tr>
    <tr><td>二本松市</td><td><code>964-01</code><span class="search-alias">96401</span></td><td>1</td><td>太田</td></tr>
    <tr><td>二本松市</td><td><code>964-02</code><span class="search-alias">96402</span></td><td>3</td><td>木幡・戸沢</td></tr>
    <tr><td>二本松市</td><td><code>964-03</code><span class="search-alias">96403</span></td><td>11</td><td>東新殿・西勝田</td></tr>
    <tr><td>二本松市</td><td><code>964-04</code><span class="search-alias">96404</span></td><td>3</td><td>百目木・田沢</td></tr>
    <tr><td>二本松市</td><td><code>964-08</code><span class="search-alias">96408</span></td><td>81</td><td>杉田駄子内・杉田仲之内</td></tr>
    <tr><td>二本松市</td><td><code>964-09</code><span class="search-alias">96409</span></td><td>74</td><td>平石三丁目・平石高田</td></tr>
    <tr><td>二本松市</td><td><code>969-14</code><span class="search-alias">96914</span></td><td>5</td><td>智恵子の森・渋川</td></tr>
    <tr><td>二本松市</td><td><code>969-15</code><span class="search-alias">96915</span></td><td>3</td><td>上川崎・下川崎</td></tr>
    <tr><td>田村市</td><td><code>963-36</code><span class="search-alias">96336</span></td><td>3</td><td>滝根町菅谷・滝根町広瀬</td></tr>
    <tr><td>田村市</td><td><code>963-41</code><span class="search-alias">96341</span></td><td>5</td><td>大越町早稲川・大越町下大越</td></tr>
    <tr><td>田村市</td><td><code>963-42</code><span class="search-alias">96342</span></td><td>5</td><td>船引町遠山沢・船引町椚山</td></tr>
    <tr><td>田村市</td><td><code>963-43</code><span class="search-alias">96343</span></td><td>13</td><td>船引町光陽台・船引町荒和田</td></tr>
    <tr><td>田村市</td><td><code>963-44</code><span class="search-alias">96344</span></td><td>6</td><td>船引町長外路・船引町北鹿又</td></tr>
    <tr><td>田村市</td><td><code>963-45</code><span class="search-alias">96345</span></td><td>5</td><td>船引町中山・船引町北移</td></tr>
    <tr><td>田村市</td><td><code>963-46</code><span class="search-alias">96346</span></td><td>10</td><td>常葉町新田作・常葉町小桧山</td></tr>
    <tr><td>田村市</td><td><code>963-47</code><span class="search-alias">96347</span></td><td>2</td><td>都路町岩井沢・都路町古道</td></tr>
    <tr><td>南相馬市</td><td><code>975-00</code><span class="search-alias">97500</span></td><td>65</td><td>原町区上北高平・原町区下北高平</td></tr>
    <tr><td>南相馬市</td><td><code>979-21</code><span class="search-alias">97921</span></td><td>41</td><td>小高区大田和・小高区井田川</td></tr>
    <tr><td>南相馬市</td><td><code>979-23</code><span class="search-alias">97923</span></td><td>19</td><td>鹿島区北海老・鹿島区北屋形</td></tr>
    <tr><td>南相馬市</td><td><code>979-24</code><span class="search-alias">97924</span></td><td>12</td><td>鹿島区岡和田・鹿島区牛河内</td></tr>
    <tr><td>伊達市</td><td><code>960-04</code><span class="search-alias">96004</span></td><td>76</td><td>上志和田・中志和田</td></tr>
    <tr><td>伊達市</td><td><code>960-05</code><span class="search-alias">96005</span></td><td>2</td><td>伏黒・箱崎</td></tr>
    <tr><td>伊達市</td><td><code>960-06</code><span class="search-alias">96006</span></td><td>84</td><td>保原町１０丁目・保原町１１丁目</td></tr>
    <tr><td>伊達市</td><td><code>960-07</code><span class="search-alias">96007</span></td><td>71</td><td>梁川町やながわ工業団地・梁川町希望ケ丘</td></tr>
    <tr><td>伊達市</td><td><code>960-08</code><span class="search-alias">96008</span></td><td>9</td><td>霊山町下小国・霊山町山野川</td></tr>
    <tr><td>伊達市</td><td><code>960-09</code><span class="search-alias">96009</span></td><td>6</td><td>月舘町御代田・月舘町下手渡</td></tr>
    <tr><td>本宮市</td><td><code>969-11</code><span class="search-alias">96911</span></td><td>69</td><td>本宮南河原田・本宮北川原田</td></tr>
    <tr><td>本宮市</td><td><code>969-12</code><span class="search-alias">96912</span></td><td>6</td><td>白岩・長屋</td></tr>
    <tr><td>伊達郡桑折町</td><td><code>969-16</code><span class="search-alias">96916</span></td><td>42</td><td>東八串・伊達崎</td></tr>
    <tr><td>伊達郡国見町</td><td><code>969-17</code><span class="search-alias">96917</span></td><td>23</td><td>大木戸・小坂南</td></tr>
    <tr><td>伊達郡川俣町</td><td><code>960-14</code><span class="search-alias">96014</span></td><td>70</td><td>西戸ノ内・海老ケ作</td></tr>
    <tr><td>伊達郡川俣町</td><td><code>960-15</code><span class="search-alias">96015</span></td><td>1</td><td>山木屋</td></tr>
    <tr><td>安達郡大玉村</td><td><code>964-00</code><span class="search-alias">96400</span></td><td>1</td><td>玉井（馬場平）</td></tr>
    <tr><td>安達郡大玉村</td><td><code>969-13</code><span class="search-alias">96913</span></td><td>3</td><td>玉井（その他）・大山</td></tr>
    <tr><td>岩瀬郡鏡石町</td><td><code>969-04</code><span class="search-alias">96904</span></td><td>5</td><td>鏡田かげ沼町・南高久田</td></tr>
    <tr><td>岩瀬郡天栄村</td><td><code>962-05</code><span class="search-alias">96205</span></td><td>11</td><td>上松本・下松本</td></tr>
    <tr><td>岩瀬郡天栄村</td><td><code>962-06</code><span class="search-alias">96206</span></td><td>3</td><td>田良尾・羽鳥</td></tr>
    <tr><td>南会津郡下郷町</td><td><code>969-52</code><span class="search-alias">96952</span></td><td>8</td><td>湯野上・小沼崎</td></tr>
    <tr><td>南会津郡下郷町</td><td><code>969-53</code><span class="search-alias">96953</span></td><td>25</td><td>野際新田・志源行</td></tr>
    <tr><td>南会津郡檜枝岐村</td><td><code>967-05</code><span class="search-alias">96705</span></td><td>11</td><td>尾瀬沼・燧ケ岳</td></tr>
    <tr><td>南会津郡只見町</td><td><code>968-04</code><span class="search-alias">96804</span></td><td>18</td><td>田子倉・蒲生</td></tr>
    <tr><td>南会津郡只見町</td><td><code>968-06</code><span class="search-alias">96806</span></td><td>7</td><td>二軒在家・塩ノ岐</td></tr>
    <tr><td>南会津郡南会津町</td><td><code>967-00</code><span class="search-alias">96700</span></td><td>20</td><td>福米沢・栗生沢</td></tr>
    <tr><td>南会津郡南会津町</td><td><code>967-03</code><span class="search-alias">96703</span></td><td>32</td><td>八木ノ沢・松戸原</td></tr>
    <tr><td>南会津郡南会津町</td><td><code>967-05</code><span class="search-alias">96705</span></td><td>12</td><td>多々石・小立岩</td></tr>
    <tr><td>南会津郡南会津町</td><td><code>967-06</code><span class="search-alias">96706</span></td><td>14</td><td>和泉田・小野島</td></tr>
    <tr><td>耶麻郡北塩原村</td><td><code>966-04</code><span class="search-alias">96604</span></td><td>6</td><td>桧原（雄子沢、雄子沢原、細野、南黄連沢、南黄連沢山、黄連沢山、黄連原山）・大塩</td></tr>
    <tr><td>耶麻郡北塩原村</td><td><code>966-05</code><span class="search-alias">96605</span></td><td>1</td><td>桧原（苧畑沢、金山、五十両原、巣ノ山、滝ノ原、道前原、墓下、桧原、無縁原、早稲沢、小屋沢、水梨原、中原、楢木平原、焼桂山、館山）</td></tr>
    <tr><td>耶麻郡北塩原村</td><td><code>969-27</code><span class="search-alias">96927</span></td><td>1</td><td>桧原（秋元、荒砂沢山、裏磐梯、大府平、大府平原、小野川、小野川原、剣ケ峯、狐鷹森、五色沼、甚九郎沢山、甚九郎山、曽原山、寺沢山、蛇平原山、湯平山、簗部沢山）</td></tr>
    <tr><td>耶麻郡西会津町</td><td><code>969-44</code><span class="search-alias">96944</span></td><td>7</td><td>登世島・尾野本</td></tr>
    <tr><td>耶麻郡西会津町</td><td><code>969-45</code><span class="search-alias">96945</span></td><td>5</td><td>宝坂宝坂・宝坂屋敷</td></tr>
    <tr><td>耶麻郡西会津町</td><td><code>969-46</code><span class="search-alias">96946</span></td><td>4</td><td>新郷笹川・新郷冨士</td></tr>
    <tr><td>耶麻郡西会津町</td><td><code>969-47</code><span class="search-alias">96947</span></td><td>7</td><td>奥川高陽根・奥川大綱木</td></tr>
    <tr><td>耶麻郡磐梯町</td><td><code>969-33</code><span class="search-alias">96933</span></td><td>5</td><td>磐梯・更科</td></tr>
    <tr><td>耶麻郡猪苗代町</td><td><code>969-22</code><span class="search-alias">96922</span></td><td>5</td><td>中小松・壺楊</td></tr>
    <tr><td>耶麻郡猪苗代町</td><td><code>969-26</code><span class="search-alias">96926</span></td><td>3</td><td>三郷・八幡</td></tr>
    <tr><td>耶麻郡猪苗代町</td><td><code>969-27</code><span class="search-alias">96927</span></td><td>2</td><td>若宮・蚕養</td></tr>
    <tr><td>耶麻郡猪苗代町</td><td><code>969-31</code><span class="search-alias">96931</span></td><td>14</td><td>オヒテ川・新堀田東</td></tr>
    <tr><td>耶麻郡猪苗代町</td><td><code>969-32</code><span class="search-alias">96932</span></td><td>8</td><td>西葉山・三ツ和</td></tr>
    <tr><td>河沼郡会津坂下町</td><td><code>969-65</code><span class="search-alias">96965</span></td><td>70</td><td>市中二番甲・市中四番甲</td></tr>
    <tr><td>河沼郡湯川村</td><td><code>969-35</code><span class="search-alias">96935</span></td><td>13</td><td>美田園・清水田</td></tr>
    <tr><td>河沼郡柳津町</td><td><code>969-72</code><span class="search-alias">96972</span></td><td>10</td><td>軽井沢・猪倉野</td></tr>
    <tr><td>河沼郡柳津町</td><td><code>969-73</code><span class="search-alias">96973</span></td><td>11</td><td>湯八木沢・四つ谷</td></tr>
    <tr><td>大沼郡三島町</td><td><code>969-74</code><span class="search-alias">96974</span></td><td>8</td><td>桧原（小和瀬）・大石田</td></tr>
    <tr><td>大沼郡三島町</td><td><code>969-75</code><span class="search-alias">96975</span></td><td>10</td><td>桧原（その他）・滝谷</td></tr>
    <tr><td>大沼郡金山町</td><td><code>968-00</code><span class="search-alias">96800</span></td><td>13</td><td>太郎布・小栗山</td></tr>
    <tr><td>大沼郡金山町</td><td><code>968-03</code><span class="search-alias">96803</span></td><td>6</td><td>大塩・横田</td></tr>
    <tr><td>大沼郡昭和村</td><td><code>968-01</code><span class="search-alias">96801</span></td><td>5</td><td>小中津川・下中津川</td></tr>
    <tr><td>大沼郡昭和村</td><td><code>968-02</code><span class="search-alias">96802</span></td><td>5</td><td>小野川・大芦</td></tr>
    <tr><td>大沼郡会津美里町</td><td><code>969-60</code><span class="search-alias">96960</span></td><td>58</td><td>本郷入口中道上甲・本郷入口道上甲</td></tr>
    <tr><td>大沼郡会津美里町</td><td><code>969-61</code><span class="search-alias">96961</span></td><td>59</td><td>本郷入口道上・上村西道上</td></tr>
    <tr><td>大沼郡会津美里町</td><td><code>969-62</code><span class="search-alias">96962</span></td><td>45</td><td>高田中川原道下・坂ノ下道下甲</td></tr>
    <tr><td>大沼郡会津美里町</td><td><code>969-63</code><span class="search-alias">96963</span></td><td>40</td><td>本郷村西甲・本郷千苅乙</td></tr>
    <tr><td>大沼郡会津美里町</td><td><code>969-64</code><span class="search-alias">96964</span></td><td>10</td><td>佐賀瀬川・新屋敷</td></tr>
    <tr><td>西白河郡西郷村</td><td><code>961-00</code><span class="search-alias">96100</span></td><td>1</td><td></td></tr>
    <tr><td>西白河郡西郷村</td><td><code>961-80</code><span class="search-alias">96180</span></td><td>21</td><td>屋敷裏東・下前田西</td></tr>
    <tr><td>西白河郡泉崎村</td><td><code>969-01</code><span class="search-alias">96901</span></td><td>7</td><td>関和久（八雲神社）・関和久（その他）</td></tr>
    <tr><td>西白河郡中島村</td><td><code>961-01</code><span class="search-alias">96101</span></td><td>7</td><td>川原田・二子塚</td></tr>
    <tr><td>西白河郡矢吹町</td><td><code>969-02</code><span class="search-alias">96902</span></td><td>59</td><td>中野目東・諏訪清水</td></tr>
    <tr><td>東白川郡棚倉町</td><td><code>963-56</code><span class="search-alias">96356</span></td><td>11</td><td>下山本・上手沢</td></tr>
    <tr><td>東白川郡棚倉町</td><td><code>963-61</code><span class="search-alias">96361</span></td><td>26</td><td>仁公儀・金沢内</td></tr>
    <tr><td>東白川郡矢祭町</td><td><code>963-51</code><span class="search-alias">96351</span></td><td>10</td><td>下関河内・大ぬかり</td></tr>
    <tr><td>東白川郡矢祭町</td><td><code>963-52</code><span class="search-alias">96352</span></td><td>3</td><td>下石井・中石井</td></tr>
    <tr><td>東白川郡矢祭町</td><td><code>963-53</code><span class="search-alias">96353</span></td><td>3</td><td>内川・関岡</td></tr>
    <tr><td>東白川郡塙町</td><td><code>963-53</code><span class="search-alias">96353</span></td><td>4</td><td>真名畑・伊香</td></tr>
    <tr><td>東白川郡塙町</td><td><code>963-54</code><span class="search-alias">96354</span></td><td>10</td><td>常世北野・常世中野</td></tr>
    <tr><td>東白川郡塙町</td><td><code>963-55</code><span class="search-alias">96355</span></td><td>11</td><td>田野作・木野反</td></tr>
    <tr><td>東白川郡鮫川村</td><td><code>963-55</code><span class="search-alias">96355</span></td><td>1</td><td>渡瀬（越虫６８）</td></tr>
    <tr><td>東白川郡鮫川村</td><td><code>963-84</code><span class="search-alias">96384</span></td><td>9</td><td>渡瀬（その他）・赤坂東野</td></tr>
    <tr><td>石川郡石川町</td><td><code>963-78</code><span class="search-alias">96378</span></td><td>70</td><td>新屋敷（その他）・新屋敷（番地）</td></tr>
    <tr><td>石川郡玉川村</td><td><code>963-63</code><span class="search-alias">96363</span></td><td>13</td><td>四辻新田・南須釜</td></tr>
    <tr><td>石川郡平田村</td><td><code>963-81</code><span class="search-alias">96381</span></td><td>7</td><td>西山・北方</td></tr>
    <tr><td>石川郡平田村</td><td><code>963-82</code><span class="search-alias">96382</span></td><td>7</td><td>蓬田新田・上蓬田</td></tr>
    <tr><td>石川郡浅川町</td><td><code>963-62</code><span class="search-alias">96362</span></td><td>17</td><td>里白石・松野入</td></tr>
    <tr><td>石川郡古殿町</td><td><code>963-83</code><span class="search-alias">96383</span></td><td>9</td><td>大久田・論田</td></tr>
    <tr><td>田村郡三春町</td><td><code>963-77</code><span class="search-alias">96377</span></td><td>64</td><td>小浜海道・烏帽子石</td></tr>
    <tr><td>田村郡小野町</td><td><code>963-33</code><span class="search-alias">96333</span></td><td>6</td><td>南田原井・上羽出庭</td></tr>
    <tr><td>田村郡小野町</td><td><code>963-34</code><span class="search-alias">96334</span></td><td>7</td><td>小野赤沼・小野新町</td></tr>
    <tr><td>田村郡小野町</td><td><code>963-35</code><span class="search-alias">96335</span></td><td>5</td><td>小野山神・吉野辺</td></tr>
    <tr><td>双葉郡広野町</td><td><code>979-04</code><span class="search-alias">97904</span></td><td>9</td><td>上浅見川・下浅見川</td></tr>
    <tr><td>双葉郡楢葉町</td><td><code>979-05</code><span class="search-alias">97905</span></td><td>5</td><td>山田浜・下小塙</td></tr>
    <tr><td>双葉郡楢葉町</td><td><code>979-06</code><span class="search-alias">97906</span></td><td>7</td><td>下繁岡・上繁岡</td></tr>
    <tr><td>双葉郡富岡町</td><td><code>979-06</code><span class="search-alias">97906</span></td><td>1</td><td>毛萱（前川原２３２〜２４４、３１１、３１２、３３７〜８６２番地〔東京電力福島第二原子力発電所構内〕）</td></tr>
    <tr><td>双葉郡富岡町</td><td><code>979-11</code><span class="search-alias">97911</span></td><td>16</td><td>毛萱（その他）・小良ケ浜</td></tr>
    <tr><td>双葉郡川内村</td><td><code>979-12</code><span class="search-alias">97912</span></td><td>3</td><td>下川内・上川内</td></tr>
    <tr><td>双葉郡大熊町</td><td><code>979-13</code><span class="search-alias">97913</span></td><td>9</td><td>大川原・小入野</td></tr>
    <tr><td>双葉郡双葉町</td><td><code>979-14</code><span class="search-alias">97914</span></td><td>21</td><td>下羽鳥・上羽鳥</td></tr>
    <tr><td>双葉郡浪江町</td><td><code>979-15</code><span class="search-alias">97915</span></td><td>27</td><td>室原（その他）・北幾世橋</td></tr>
    <tr><td>双葉郡浪江町</td><td><code>979-17</code><span class="search-alias">97917</span></td><td>8</td><td>室原（小伝谷６７）・赤宇木</td></tr>
    <tr><td>双葉郡葛尾村</td><td><code>979-16</code><span class="search-alias">97916</span></td><td>5</td><td>上野川・野川</td></tr>
    <tr><td>相馬郡新地町</td><td><code>979-26</code><span class="search-alias">97926</span></td><td>1</td><td>駒ケ嶺</td></tr>
    <tr><td>相馬郡新地町</td><td><code>979-27</code><span class="search-alias">97927</span></td><td>11</td><td>谷地小屋・埓木崎</td></tr>
    <tr><td>相馬郡飯舘村</td><td><code>960-16</code><span class="search-alias">96016</span></td><td>7</td><td>二枚橋・臼石</td></tr>
    <tr><td>相馬郡飯舘村</td><td><code>960-17</code><span class="search-alias">96017</span></td><td>4</td><td>蕨平・長泥</td></tr>
    <tr><td>相馬郡飯舘村</td><td><code>960-18</code><span class="search-alias">96018</span></td><td>9</td><td>伊丹沢・八木沢</td></tr>
  </tbody>
</table>
</div>

### 茨城県（44 个市区町村，120 个号段，2867 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>水戸市</td><td><code>310-00</code><span class="search-alias">31000</span></td><td>43</td><td>自由が丘・上河内町</td></tr>
    <tr><td>水戸市</td><td><code>310-08</code><span class="search-alias">31008</span></td><td>36</td><td>けやき台・元吉田町</td></tr>
    <tr><td>水戸市</td><td><code>310-09</code><span class="search-alias">31009</span></td><td>9</td><td>石川町・田野町</td></tr>
    <tr><td>水戸市</td><td><code>311-11</code><span class="search-alias">31111</span></td><td>16</td><td>百合が丘町・下入野町</td></tr>
    <tr><td>水戸市</td><td><code>311-41</code><span class="search-alias">31141</span></td><td>16</td><td>木葉下町・河和田町</td></tr>
    <tr><td>水戸市</td><td><code>311-42</code><span class="search-alias">31142</span></td><td>8</td><td>下国井町・上国井町</td></tr>
    <tr><td>水戸市</td><td><code>319-03</code><span class="search-alias">31903</span></td><td>19</td><td>三野輪町・赤尾関町</td></tr>
    <tr><td>日立市</td><td><code>311-04</code><span class="search-alias">31104</span></td><td>4</td><td>東河内町・中深荻町</td></tr>
    <tr><td>日立市</td><td><code>316-00</code><span class="search-alias">31600</span></td><td>24</td><td>みかの原町・東成沢町</td></tr>
    <tr><td>日立市</td><td><code>317-00</code><span class="search-alias">31700</span></td><td>20</td><td>滑川本町・東滑川町</td></tr>
    <tr><td>日立市</td><td><code>319-12</code><span class="search-alias">31912</span></td><td>10</td><td>下土木内町・南高野町</td></tr>
    <tr><td>日立市</td><td><code>319-13</code><span class="search-alias">31913</span></td><td>8</td><td>十王町伊師本郷・十王町城の丘</td></tr>
    <tr><td>日立市</td><td><code>319-14</code><span class="search-alias">31914</span></td><td>8</td><td>かみあい町・小木津町</td></tr>
    <tr><td>土浦市</td><td><code>300-00</code><span class="search-alias">30000</span></td><td>56</td><td>木田余東台・木田余西台</td></tr>
    <tr><td>土浦市</td><td><code>300-08</code><span class="search-alias">30008</span></td><td>47</td><td>中荒川沖町・千鳥ケ丘町</td></tr>
    <tr><td>土浦市</td><td><code>300-41</code><span class="search-alias">30041</span></td><td>16</td><td>藤沢新田・東城寺</td></tr>
    <tr><td>古河市</td><td><code>306-00</code><span class="search-alias">30600</span></td><td>41</td><td>けやき平・中田新田</td></tr>
    <tr><td>古河市</td><td><code>306-01</code><span class="search-alias">30601</span></td><td>23</td><td>長左エ門新田・北間中橋</td></tr>
    <tr><td>古河市</td><td><code>306-02</code><span class="search-alias">30602</span></td><td>24</td><td>砂井新田・北利根</td></tr>
    <tr><td>石岡市</td><td><code>315-00</code><span class="search-alias">31500</span></td><td>46</td><td>東大橋・北根本</td></tr>
    <tr><td>石岡市</td><td><code>315-01</code><span class="search-alias">31501</span></td><td>48</td><td>嘉良寿理・加生野</td></tr>
    <tr><td>結城市</td><td><code>307-00</code><span class="search-alias">30700</span></td><td>45</td><td>善右ヱ門新田・新堤仲通り</td></tr>
    <tr><td>龍ケ崎市</td><td><code>301-00</code><span class="search-alias">30100</span></td><td>35</td><td>庄兵衛新田町・長沖新田町</td></tr>
    <tr><td>龍ケ崎市</td><td><code>301-08</code><span class="search-alias">30108</span></td><td>42</td><td>上大徳新町・貝原塚町</td></tr>
    <tr><td>下妻市</td><td><code>304-00</code><span class="search-alias">30400</span></td><td>61</td><td>小野子町・砂沼新田</td></tr>
    <tr><td>下妻市</td><td><code>304-08</code><span class="search-alias">30408</span></td><td>19</td><td>伊古立・本宗道</td></tr>
    <tr><td>常総市</td><td><code>300-25</code><span class="search-alias">30025</span></td><td>17</td><td>伊左衛門新田町・五郎兵衛新田町</td></tr>
    <tr><td>常総市</td><td><code>300-27</code><span class="search-alias">30027</span></td><td>35</td><td>古間木沼新田・左平太新田</td></tr>
    <tr><td>常総市</td><td><code>303-00</code><span class="search-alias">30300</span></td><td>31</td><td>内守谷町きぬの里・水海道亀岡町</td></tr>
    <tr><td>常陸太田市</td><td><code>311-03</code><span class="search-alias">31103</span></td><td>10</td><td>西河内下町・西河内上町</td></tr>
    <tr><td>常陸太田市</td><td><code>311-05</code><span class="search-alias">31105</span></td><td>9</td><td>上深荻町・里川町</td></tr>
    <tr><td>常陸太田市</td><td><code>313-00</code><span class="search-alias">31300</span></td><td>50</td><td>上土木内町・まいづる町</td></tr>
    <tr><td>常陸太田市</td><td><code>313-01</code><span class="search-alias">31301</span></td><td>24</td><td>下宮河内町・上宮河内町</td></tr>
    <tr><td>常陸太田市</td><td><code>313-02</code><span class="search-alias">31302</span></td><td>10</td><td>東連地町・和田町</td></tr>
    <tr><td>常陸太田市</td><td><code>313-03</code><span class="search-alias">31303</span></td><td>3</td><td>天下野町・下高倉町</td></tr>
    <tr><td>高萩市</td><td><code>318-00</code><span class="search-alias">31800</span></td><td>19</td><td>上手綱・東本町</td></tr>
    <tr><td>高萩市</td><td><code>318-01</code><span class="search-alias">31801</span></td><td>6</td><td>中戸川・下君田</td></tr>
    <tr><td>北茨城市</td><td><code>319-15</code><span class="search-alias">31915</span></td><td>25</td><td>華川町上小津田・中郷町小野矢指</td></tr>
    <tr><td>北茨城市</td><td><code>319-17</code><span class="search-alias">31917</span></td><td>16</td><td>関本町富士ケ丘・関南町神岡上</td></tr>
    <tr><td>笠間市</td><td><code>309-16</code><span class="search-alias">30916</span></td><td>27</td><td>上加賀田・南吉原</td></tr>
    <tr><td>笠間市</td><td><code>309-17</code><span class="search-alias">30917</span></td><td>27</td><td>下加賀田・友部駅前</td></tr>
    <tr><td>笠間市</td><td><code>319-02</code><span class="search-alias">31902</span></td><td>10</td><td>泉市野谷入会地・市野谷</td></tr>
    <tr><td>取手市</td><td><code>300-15</code><span class="search-alias">30015</span></td><td>34</td><td>小浮気・宮和田</td></tr>
    <tr><td>取手市</td><td><code>302-00</code><span class="search-alias">30200</span></td><td>31</td><td>長兵衛新田・井野団地</td></tr>
    <tr><td>牛久市</td><td><code>300-12</code><span class="search-alias">30012</span></td><td>35</td><td>庄兵衛新田町・ひたち野東</td></tr>
    <tr><td>つくば市</td><td><code>300-12</code><span class="search-alias">30012</span></td><td>37</td><td>池の台（その他）・松の里（その他）</td></tr>
    <tr><td>つくば市</td><td><code>300-26</code><span class="search-alias">30026</span></td><td>46</td><td>南原（その他）・旭（その他）</td></tr>
    <tr><td>つくば市</td><td><code>300-32</code><span class="search-alias">30032</span></td><td>14</td><td>大穂（その他）・花畑（その他）</td></tr>
    <tr><td>つくば市</td><td><code>300-42</code><span class="search-alias">30042</span></td><td>33</td><td>高野原新田・田水山</td></tr>
    <tr><td>つくば市</td><td><code>300-43</code><span class="search-alias">30043</span></td><td>4</td><td>上大島・沼田</td></tr>
    <tr><td>つくば市</td><td><code>305-00</code><span class="search-alias">30500</span></td><td>61</td><td>さくらの森・岡村新田</td></tr>
    <tr><td>つくば市</td><td><code>305-08</code><span class="search-alias">30508</span></td><td>56</td><td>花畑（１−７−１）・立原（１、２、３）</td></tr>
    <tr><td>つくば市</td><td><code>305-09</code><span class="search-alias">30509</span></td><td>3</td><td>西の沢（畜産試験場圃場）・池の台（２）</td></tr>
    <tr><td>ひたちなか市</td><td><code>311-12</code><span class="search-alias">31112</span></td><td>53</td><td>西十三奉行・阿字ケ浦町</td></tr>
    <tr><td>ひたちなか市</td><td><code>312-00</code><span class="search-alias">31200</span></td><td>48</td><td>勝田中原町・勝田中央</td></tr>
    <tr><td>鹿嶋市</td><td><code>311-22</code><span class="search-alias">31122</span></td><td>16</td><td>大小志崎・奈良毛</td></tr>
    <tr><td>鹿嶋市</td><td><code>314-00</code><span class="search-alias">31400</span></td><td>42</td><td>木滝佐田谷原入会・大船津</td></tr>
    <tr><td>潮来市</td><td><code>311-24</code><span class="search-alias">31124</span></td><td>40</td><td>小泉南・あやめ</td></tr>
    <tr><td>守谷市</td><td><code>302-01</code><span class="search-alias">30201</span></td><td>28</td><td>けやき台・御所ケ丘</td></tr>
    <tr><td>常陸大宮市</td><td><code>311-45</code><span class="search-alias">31145</span></td><td>3</td><td>野口平・門井</td></tr>
    <tr><td>常陸大宮市</td><td><code>311-46</code><span class="search-alias">31146</span></td><td>8</td><td>下伊勢畑・上伊勢畑</td></tr>
    <tr><td>常陸大宮市</td><td><code>319-21</code><span class="search-alias">31921</span></td><td>11</td><td>工業団地・宇留野</td></tr>
    <tr><td>常陸大宮市</td><td><code>319-22</code><span class="search-alias">31922</span></td><td>29</td><td>田子内町・抽ケ台町</td></tr>
    <tr><td>常陸大宮市</td><td><code>319-24</code><span class="search-alias">31924</span></td><td>13</td><td>松之草・小瀬沢</td></tr>
    <tr><td>常陸大宮市</td><td><code>319-25</code><span class="search-alias">31925</span></td><td>3</td><td>上檜沢・下檜沢</td></tr>
    <tr><td>常陸大宮市</td><td><code>319-26</code><span class="search-alias">31926</span></td><td>3</td><td>小田野・高部</td></tr>
    <tr><td>常陸大宮市</td><td><code>319-31</code><span class="search-alias">31931</span></td><td>14</td><td>照田（その他）・北富田</td></tr>
    <tr><td>那珂市</td><td><code>311-01</code><span class="search-alias">31101</span></td><td>31</td><td>額田北郷・額田南郷</td></tr>
    <tr><td>那珂市</td><td><code>319-21</code><span class="search-alias">31921</span></td><td>6</td><td>下大賀・瓜連</td></tr>
    <tr><td>筑西市</td><td><code>300-45</code><span class="search-alias">30045</span></td><td>33</td><td>下川中子・上西郷谷</td></tr>
    <tr><td>筑西市</td><td><code>308-00</code><span class="search-alias">30800</span></td><td>40</td><td>みどり町・子思儀</td></tr>
    <tr><td>筑西市</td><td><code>308-01</code><span class="search-alias">30801</span></td><td>24</td><td>関本分中・中村新田</td></tr>
    <tr><td>筑西市</td><td><code>308-08</code><span class="search-alias">30808</span></td><td>50</td><td>嘉家佐和・上川中子</td></tr>
    <tr><td>筑西市</td><td><code>309-11</code><span class="search-alias">30911</span></td><td>22</td><td>井出蛯沢・向川澄</td></tr>
    <tr><td>坂東市</td><td><code>306-05</code><span class="search-alias">30605</span></td><td>11</td><td>孫兵エ新田・左平太新田</td></tr>
    <tr><td>坂東市</td><td><code>306-06</code><span class="search-alias">30606</span></td><td>42</td><td>庄右衛門新田・神田山新田</td></tr>
    <tr><td>稲敷市</td><td><code>300-05</code><span class="search-alias">30005</span></td><td>25</td><td>江戸崎みらい・君賀の森</td></tr>
    <tr><td>稲敷市</td><td><code>300-06</code><span class="search-alias">30006</span></td><td>31</td><td>柏木古渡・下馬渡</td></tr>
    <tr><td>稲敷市</td><td><code>300-07</code><span class="search-alias">30007</span></td><td>23</td><td>手賀組新田・佐原組新田</td></tr>
    <tr><td>稲敷市</td><td><code>300-14</code><span class="search-alias">30014</span></td><td>14</td><td>下太田・南太田</td></tr>
    <tr><td>稲敷市</td><td><code>301-09</code><span class="search-alias">30109</span></td><td>2</td><td>上根本・下根本</td></tr>
    <tr><td>かすみがうら市</td><td><code>300-01</code><span class="search-alias">30001</span></td><td>13</td><td>上大堤・三ツ木</td></tr>
    <tr><td>かすみがうら市</td><td><code>300-02</code><span class="search-alias">30002</span></td><td>9</td><td>志戸崎・下軽部</td></tr>
    <tr><td>かすみがうら市</td><td><code>315-00</code><span class="search-alias">31500</span></td><td>26</td><td>中佐谷・中志筑</td></tr>
    <tr><td>桜川市</td><td><code>300-44</code><span class="search-alias">30044</span></td><td>24</td><td>真壁町大塚新田・真壁町下谷貝</td></tr>
    <tr><td>桜川市</td><td><code>309-12</code><span class="search-alias">30912</span></td><td>30</td><td>上野原地新田・富士見台</td></tr>
    <tr><td>桜川市</td><td><code>309-13</code><span class="search-alias">30913</span></td><td>14</td><td>南飯田・池亀</td></tr>
    <tr><td>桜川市</td><td><code>309-14</code><span class="search-alias">30914</span></td><td>14</td><td>加茂部・西小塙</td></tr>
    <tr><td>神栖市</td><td><code>314-00</code><span class="search-alias">31400</span></td><td>2</td><td>居切（１９０１、１９０９−１６、１９０９−２０）・光</td></tr>
    <tr><td>神栖市</td><td><code>314-01</code><span class="search-alias">31401</span></td><td>31</td><td>平泉外１２入会・居切（その他）</td></tr>
    <tr><td>神栖市</td><td><code>314-02</code><span class="search-alias">31402</span></td><td>7</td><td>若松中央・太田新町</td></tr>
    <tr><td>神栖市</td><td><code>314-03</code><span class="search-alias">31403</span></td><td>7</td><td>土合中央・土合本町</td></tr>
    <tr><td>神栖市</td><td><code>314-04</code><span class="search-alias">31404</span></td><td>2</td><td>波崎新港・波崎</td></tr>
    <tr><td>行方市</td><td><code>311-17</code><span class="search-alias">31117</span></td><td>16</td><td>長野江・南高岡</td></tr>
    <tr><td>行方市</td><td><code>311-35</code><span class="search-alias">31135</span></td><td>16</td><td>井上藤井・玉造乙</td></tr>
    <tr><td>行方市</td><td><code>311-38</code><span class="search-alias">31138</span></td><td>28</td><td>根小屋・五町田</td></tr>
    <tr><td>鉾田市</td><td><code>311-14</code><span class="search-alias">31114</span></td><td>19</td><td>勝下新田・柏熊新田</td></tr>
    <tr><td>鉾田市</td><td><code>311-15</code><span class="search-alias">31115</span></td><td>30</td><td>新鉾田西・駒木根</td></tr>
    <tr><td>鉾田市</td><td><code>311-21</code><span class="search-alias">31121</span></td><td>13</td><td>上幡木・二重作</td></tr>
    <tr><td>つくばみらい市</td><td><code>300-23</code><span class="search-alias">30023</span></td><td>45</td><td>重右衛門新田・長渡呂新田</td></tr>
    <tr><td>つくばみらい市</td><td><code>300-24</code><span class="search-alias">30024</span></td><td>39</td><td>福岡工業団地・仁左衛門新田</td></tr>
    <tr><td>小美玉市</td><td><code>311-34</code><span class="search-alias">31134</span></td><td>26</td><td>栗又四ケ・上吉影</td></tr>
    <tr><td>小美玉市</td><td><code>319-01</code><span class="search-alias">31901</span></td><td>28</td><td>竹原下郷・竹原中郷</td></tr>
    <tr><td>東茨城郡茨城町</td><td><code>311-31</code><span class="search-alias">31131</span></td><td>43</td><td>中央工業団地・下雨ケ谷</td></tr>
    <tr><td>東茨城郡大洗町</td><td><code>311-13</code><span class="search-alias">31113</span></td><td>11</td><td>磯浜町・神山町</td></tr>
    <tr><td>東茨城郡城里町</td><td><code>311-43</code><span class="search-alias">31143</span></td><td>28</td><td>下阿野沢・上阿野沢</td></tr>
    <tr><td>東茨城郡城里町</td><td><code>311-44</code><span class="search-alias">31144</span></td><td>7</td><td>上赤沢・下赤沢</td></tr>
    <tr><td>那珂郡東海村</td><td><code>319-11</code><span class="search-alias">31911</span></td><td>19</td><td>舟石川駅東・舟石川駅西</td></tr>
    <tr><td>久慈郡大子町</td><td><code>319-33</code><span class="search-alias">31933</span></td><td>6</td><td>北富田・盛金</td></tr>
    <tr><td>久慈郡大子町</td><td><code>319-35</code><span class="search-alias">31935</span></td><td>30</td><td>芦野倉・下野宮</td></tr>
    <tr><td>久慈郡大子町</td><td><code>319-37</code><span class="search-alias">31937</span></td><td>5</td><td>上野宮・北吉沢</td></tr>
    <tr><td>稲敷郡美浦村</td><td><code>300-04</code><span class="search-alias">30004</span></td><td>36</td><td>みどり台・大須賀津</td></tr>
    <tr><td>稲敷郡阿見町</td><td><code>300-03</code><span class="search-alias">30003</span></td><td>26</td><td>香澄の里・うずら野</td></tr>
    <tr><td>稲敷郡阿見町</td><td><code>300-11</code><span class="search-alias">30011</span></td><td>10</td><td>よしわら・荒川本郷</td></tr>
    <tr><td>稲敷郡河内町</td><td><code>300-13</code><span class="search-alias">30013</span></td><td>21</td><td>田川（４９０５−１）・大徳鍋子新田</td></tr>
    <tr><td>稲敷郡河内町</td><td><code>300-14</code><span class="search-alias">30014</span></td><td>6</td><td>田川（その他）・十三間戸</td></tr>
    <tr><td>結城郡八千代町</td><td><code>300-35</code><span class="search-alias">30035</span></td><td>50</td><td>芦ケ谷新田・大戸新田</td></tr>
    <tr><td>猿島郡五霞町</td><td><code>306-03</code><span class="search-alias">30603</span></td><td>16</td><td>ごかみらい・原宿台</td></tr>
    <tr><td>猿島郡境町</td><td><code>306-04</code><span class="search-alias">30604</span></td><td>28</td><td>境町の次に番地がくる場合・みらい平</td></tr>
    <tr><td>北相馬郡利根町</td><td><code>300-16</code><span class="search-alias">30016</span></td><td>25</td><td>東奥山新田・もえぎ野台</td></tr>
  </tbody>
</table>
</div>

### 栃木県（25 个市区町村，100 个号段，1836 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>宇都宮市</td><td><code>320-00</code><span class="search-alias">32000</span></td><td>55</td><td>南一の沢町・中一の沢町</td></tr>
    <tr><td>宇都宮市</td><td><code>320-08</code><span class="search-alias">32008</span></td><td>54</td><td>下砥上町・鷺の谷町</td></tr>
    <tr><td>宇都宮市</td><td><code>321-00</code><span class="search-alias">32100</span></td><td>1</td><td></td></tr>
    <tr><td>宇都宮市</td><td><code>321-01</code><span class="search-alias">32101</span></td><td>56</td><td>大和（１、２丁目）・インターパーク</td></tr>
    <tr><td>宇都宮市</td><td><code>321-03</code><span class="search-alias">32103</span></td><td>7</td><td>古賀志町・下荒針町</td></tr>
    <tr><td>宇都宮市</td><td><code>321-04</code><span class="search-alias">32104</span></td><td>14</td><td>松田新田町・上小倉町</td></tr>
    <tr><td>宇都宮市</td><td><code>321-09</code><span class="search-alias">32109</span></td><td>56</td><td>平出工業団地・さるやま町</td></tr>
    <tr><td>宇都宮市</td><td><code>321-21</code><span class="search-alias">32121</span></td><td>13</td><td>上金井町・下横倉町</td></tr>
    <tr><td>宇都宮市</td><td><code>321-32</code><span class="search-alias">32132</span></td><td>13</td><td>清原工業団地・満美穴町</td></tr>
    <tr><td>宇都宮市</td><td><code>329-11</code><span class="search-alias">32911</span></td><td>15</td><td>相野沢町・中岡本町</td></tr>
    <tr><td>足利市</td><td><code>326-00</code><span class="search-alias">32600</span></td><td>52</td><td>助戸東山町・東砂原後町</td></tr>
    <tr><td>足利市</td><td><code>326-01</code><span class="search-alias">32601</span></td><td>7</td><td>小俣南町・葉鹿南町</td></tr>
    <tr><td>足利市</td><td><code>326-03</code><span class="search-alias">32603</span></td><td>16</td><td>久保田町・福富新町</td></tr>
    <tr><td>足利市</td><td><code>326-08</code><span class="search-alias">32608</span></td><td>34</td><td>西新井町・里矢場町</td></tr>
    <tr><td>足利市</td><td><code>329-42</code><span class="search-alias">32942</span></td><td>7</td><td>多田木町・西場町</td></tr>
    <tr><td>栃木市</td><td><code>322-06</code><span class="search-alias">32206</span></td><td>6</td><td>西方町真名子・西方町金崎</td></tr>
    <tr><td>栃木市</td><td><code>323-11</code><span class="search-alias">32311</span></td><td>8</td><td>藤岡町大田和・藤岡町大前</td></tr>
    <tr><td>栃木市</td><td><code>328-00</code><span class="search-alias">32800</span></td><td>51</td><td>嘉右衛門町・皆川城内町</td></tr>
    <tr><td>栃木市</td><td><code>328-01</code><span class="search-alias">32801</span></td><td>21</td><td>都賀町臼久保・都賀町合戦場</td></tr>
    <tr><td>栃木市</td><td><code>328-02</code><span class="search-alias">32802</span></td><td>6</td><td>大久保町・尻内町</td></tr>
    <tr><td>栃木市</td><td><code>329-03</code><span class="search-alias">32903</span></td><td>9</td><td>藤岡町西前原・藤岡町緑川</td></tr>
    <tr><td>栃木市</td><td><code>329-43</code><span class="search-alias">32943</span></td><td>15</td><td>岩舟町下津原・岩舟町小野寺</td></tr>
    <tr><td>栃木市</td><td><code>329-44</code><span class="search-alias">32944</span></td><td>17</td><td>大平町下高島・大平町西山田</td></tr>
    <tr><td>栃木市</td><td><code>349-12</code><span class="search-alias">34912</span></td><td>1</td><td>藤岡町下宮</td></tr>
    <tr><td>佐野市</td><td><code>327-00</code><span class="search-alias">32700</span></td><td>34</td><td>金屋下町・船津川町</td></tr>
    <tr><td>佐野市</td><td><code>327-01</code><span class="search-alias">32701</span></td><td>4</td><td>寺久保町・出流原町</td></tr>
    <tr><td>佐野市</td><td><code>327-02</code><span class="search-alias">32702</span></td><td>1</td><td>飛駒町</td></tr>
    <tr><td>佐野市</td><td><code>327-03</code><span class="search-alias">32703</span></td><td>20</td><td>御神楽町・長谷場町</td></tr>
    <tr><td>佐野市</td><td><code>327-05</code><span class="search-alias">32705</span></td><td>18</td><td>仙波町（その他）・あくと町</td></tr>
    <tr><td>佐野市</td><td><code>327-08</code><span class="search-alias">32708</span></td><td>36</td><td>犬伏上町・犬伏新町</td></tr>
    <tr><td>佐野市</td><td><code>328-02</code><span class="search-alias">32802</span></td><td>1</td><td>仙波町（坂東、松ケ坂）</td></tr>
    <tr><td>鹿沼市</td><td><code>321-11</code><span class="search-alias">32111</span></td><td>1</td><td>板荷</td></tr>
    <tr><td>鹿沼市</td><td><code>322-00</code><span class="search-alias">32200</span></td><td>71</td><td>流通センター・鳥居跡町</td></tr>
    <tr><td>鹿沼市</td><td><code>322-01</code><span class="search-alias">32201</span></td><td>3</td><td>上大久保・下大久保</td></tr>
    <tr><td>鹿沼市</td><td><code>322-02</code><span class="search-alias">32202</span></td><td>6</td><td>上久我・下久我</td></tr>
    <tr><td>鹿沼市</td><td><code>322-03</code><span class="search-alias">32203</span></td><td>13</td><td>上南摩町・下南摩町</td></tr>
    <tr><td>鹿沼市</td><td><code>322-04</code><span class="search-alias">32204</span></td><td>3</td><td>下粕尾・中粕尾</td></tr>
    <tr><td>鹿沼市</td><td><code>322-05</code><span class="search-alias">32205</span></td><td>14</td><td>日光奈良部町・上奈良部町</td></tr>
    <tr><td>鹿沼市</td><td><code>328-02</code><span class="search-alias">32802</span></td><td>2</td><td>上永野・下永野</td></tr>
    <tr><td>日光市</td><td><code>321-11</code><span class="search-alias">32111</span></td><td>8</td><td>文挾町・長畑</td></tr>
    <tr><td>日光市</td><td><code>321-12</code><span class="search-alias">32112</span></td><td>14</td><td>小百（その他）・今市本町</td></tr>
    <tr><td>日光市</td><td><code>321-13</code><span class="search-alias">32113</span></td><td>6</td><td>中小来川・南小来川</td></tr>
    <tr><td>日光市</td><td><code>321-14</code><span class="search-alias">32114</span></td><td>33</td><td>清滝桜ケ丘町・清滝中安戸町</td></tr>
    <tr><td>日光市</td><td><code>321-15</code><span class="search-alias">32115</span></td><td>17</td><td>足尾町上の平・足尾町上間藤</td></tr>
    <tr><td>日光市</td><td><code>321-16</code><span class="search-alias">32116</span></td><td>2</td><td>中宮祠・湯元</td></tr>
    <tr><td>日光市</td><td><code>321-23</code><span class="search-alias">32123</span></td><td>17</td><td>塩野室町・木和田島</td></tr>
    <tr><td>日光市</td><td><code>321-24</code><span class="search-alias">32124</span></td><td>16</td><td>小百（鳥屋下）・小百（楢原）</td></tr>
    <tr><td>日光市</td><td><code>321-25</code><span class="search-alias">32125</span></td><td>6</td><td>鬼怒川温泉大原・藤原（その他）</td></tr>
    <tr><td>日光市</td><td><code>321-26</code><span class="search-alias">32126</span></td><td>10</td><td>藤原（１０４７〜１２６８及び下平）・五十里（東山）</td></tr>
    <tr><td>日光市</td><td><code>321-27</code><span class="search-alias">32127</span></td><td>8</td><td>土呂部・上栗山</td></tr>
    <tr><td>日光市</td><td><code>321-28</code><span class="search-alias">32128</span></td><td>6</td><td>五十里（その他）・上三依</td></tr>
    <tr><td>小山市</td><td><code>323-00</code><span class="search-alias">32300</span></td><td>54</td><td>下国府塚・駅東通り</td></tr>
    <tr><td>小山市</td><td><code>323-01</code><span class="search-alias">32301</span></td><td>8</td><td>延島新田・中河原</td></tr>
    <tr><td>小山市</td><td><code>323-08</code><span class="search-alias">32308</span></td><td>28</td><td>神鳥谷（番地）・雨ケ谷新田</td></tr>
    <tr><td>小山市</td><td><code>329-02</code><span class="search-alias">32902</span></td><td>23</td><td>東間々田・美しが丘</td></tr>
    <tr><td>真岡市</td><td><code>321-43</code><span class="search-alias">32143</span></td><td>54</td><td>若旅（その他）・大谷本町</td></tr>
    <tr><td>真岡市</td><td><code>321-44</code><span class="search-alias">32144</span></td><td>12</td><td>下大田和・上大田和</td></tr>
    <tr><td>真岡市</td><td><code>321-45</code><span class="search-alias">32145</span></td><td>35</td><td>若旅（五丁歩）・谷貝新田</td></tr>
    <tr><td>大田原市</td><td><code>324-00</code><span class="search-alias">32400</span></td><td>52</td><td>北大和久・上奥沢</td></tr>
    <tr><td>大田原市</td><td><code>324-02</code><span class="search-alias">32402</span></td><td>29</td><td>黒羽田町・黒羽向町</td></tr>
    <tr><td>大田原市</td><td><code>324-04</code><span class="search-alias">32404</span></td><td>10</td><td>片府田・中の原</td></tr>
    <tr><td>矢板市</td><td><code>329-15</code><span class="search-alias">32915</span></td><td>9</td><td>こぶし台・山苗代</td></tr>
    <tr><td>矢板市</td><td><code>329-21</code><span class="search-alias">32921</span></td><td>27</td><td>川崎反町・早川町</td></tr>
    <tr><td>矢板市</td><td><code>329-25</code><span class="search-alias">32925</span></td><td>10</td><td>下伊佐野・上伊佐野</td></tr>
    <tr><td>那須塩原市</td><td><code>325-00</code><span class="search-alias">32500</span></td><td>53</td><td>豊浦南町・東大和町</td></tr>
    <tr><td>那須塩原市</td><td><code>325-01</code><span class="search-alias">32501</span></td><td>16</td><td>鹿野崎新田・西岩崎</td></tr>
    <tr><td>那須塩原市</td><td><code>329-27</code><span class="search-alias">32927</span></td><td>41</td><td>あたご町・北二つ室</td></tr>
    <tr><td>那須塩原市</td><td><code>329-28</code><span class="search-alias">32928</span></td><td>13</td><td>下田野・遅野沢</td></tr>
    <tr><td>那須塩原市</td><td><code>329-29</code><span class="search-alias">32929</span></td><td>4</td><td>湯本塩原・中塩原</td></tr>
    <tr><td>那須塩原市</td><td><code>329-31</code><span class="search-alias">32931</span></td><td>27</td><td>前弥六南町・塩野崎新田</td></tr>
    <tr><td>さくら市</td><td><code>329-13</code><span class="search-alias">32913</span></td><td>25</td><td>柿木沢新田・氏家新田</td></tr>
    <tr><td>さくら市</td><td><code>329-14</code><span class="search-alias">32914</span></td><td>13</td><td>フィオーレ喜連川・喜連川</td></tr>
    <tr><td>那須烏山市</td><td><code>321-05</code><span class="search-alias">32105</span></td><td>25</td><td>南大和久・下川井</td></tr>
    <tr><td>那須烏山市</td><td><code>321-06</code><span class="search-alias">32106</span></td><td>29</td><td>谷浅見・小原沢</td></tr>
    <tr><td>下野市</td><td><code>323-01</code><span class="search-alias">32301</span></td><td>13</td><td>別当河原・上坪山</td></tr>
    <tr><td>下野市</td><td><code>329-04</code><span class="search-alias">32904</span></td><td>20</td><td>国分寺・下文狹</td></tr>
    <tr><td>下野市</td><td><code>329-05</code><span class="search-alias">32905</span></td><td>16</td><td>花の木・上古山</td></tr>
    <tr><td>河内郡上三川町</td><td><code>329-05</code><span class="search-alias">32905</span></td><td>10</td><td>ゆうきが丘・天神町</td></tr>
    <tr><td>河内郡上三川町</td><td><code>329-06</code><span class="search-alias">32906</span></td><td>17</td><td>しらさぎ・東蓼沼</td></tr>
    <tr><td>芳賀郡益子町</td><td><code>321-41</code><span class="search-alias">32141</span></td><td>7</td><td>七井中央・大沢</td></tr>
    <tr><td>芳賀郡益子町</td><td><code>321-42</code><span class="search-alias">32142</span></td><td>16</td><td>上大羽・東田井</td></tr>
    <tr><td>芳賀郡茂木町</td><td><code>311-44</code><span class="search-alias">31144</span></td><td>1</td><td>桧山（道木橋）</td></tr>
    <tr><td>芳賀郡茂木町</td><td><code>321-35</code><span class="search-alias">32135</span></td><td>27</td><td>桧山（その他）・烏生田</td></tr>
    <tr><td>芳賀郡茂木町</td><td><code>321-36</code><span class="search-alias">32136</span></td><td>8</td><td>北高岡・天子</td></tr>
    <tr><td>芳賀郡茂木町</td><td><code>321-37</code><span class="search-alias">32137</span></td><td>7</td><td>牧野・河又</td></tr>
    <tr><td>芳賀郡市貝町</td><td><code>321-34</code><span class="search-alias">32134</span></td><td>18</td><td>刈生田・多田羅</td></tr>
    <tr><td>芳賀郡芳賀町</td><td><code>321-33</code><span class="search-alias">32133</span></td><td>19</td><td>上稲毛田・祖母井南</td></tr>
    <tr><td>下都賀郡壬生町</td><td><code>321-02</code><span class="search-alias">32102</span></td><td>33</td><td>みぶ羽生田産業団地・おもちゃのまち</td></tr>
    <tr><td>下都賀郡野木町</td><td><code>329-01</code><span class="search-alias">32901</span></td><td>11</td><td>佐川野・南赤塚</td></tr>
    <tr><td>塩谷郡塩谷町</td><td><code>321-25</code><span class="search-alias">32125</span></td><td>1</td><td>上寺島（１６５３、１６６１、１６７８、１６９４番地）</td></tr>
    <tr><td>塩谷郡塩谷町</td><td><code>329-22</code><span class="search-alias">32922</span></td><td>13</td><td>上寺島（その他）・芦場新田</td></tr>
    <tr><td>塩谷郡塩谷町</td><td><code>329-23</code><span class="search-alias">32923</span></td><td>9</td><td>風見山田・大久保</td></tr>
    <tr><td>塩谷郡塩谷町</td><td><code>329-24</code><span class="search-alias">32924</span></td><td>2</td><td>船生・佐貫</td></tr>
    <tr><td>塩谷郡高根沢町</td><td><code>329-12</code><span class="search-alias">32912</span></td><td>26</td><td>中阿久津・上高根沢</td></tr>
    <tr><td>那須郡那須町</td><td><code>325-00</code><span class="search-alias">32500</span></td><td>3</td><td>高久丙（穂積、山梨子）・寺子乙（７２０番地）</td></tr>
    <tr><td>那須郡那須町</td><td><code>325-03</code><span class="search-alias">32503</span></td><td>4</td><td>高久甲（２８８８、４５９５、５２３５〜６０１９、６０２１〜６１１２、６１１４〜６１４１、６３２８、６４３７、６４３８）・高久丙（その他）</td></tr>
    <tr><td>那須郡那須町</td><td><code>329-32</code><span class="search-alias">32932</span></td><td>11</td><td>横岡（１５６３、１６６０、１６７０、１７２８、１７３６、１７４８、１７６７−４番地）・寺子乙（その他）</td></tr>
    <tr><td>那須郡那須町</td><td><code>329-34</code><span class="search-alias">32934</span></td><td>14</td><td>横岡（その他）・沼野井</td></tr>
    <tr><td>那須郡那珂川町</td><td><code>324-05</code><span class="search-alias">32405</span></td><td>12</td><td>浄法寺・東戸田</td></tr>
    <tr><td>那須郡那珂川町</td><td><code>324-06</code><span class="search-alias">32406</span></td><td>17</td><td>大山田上郷・大山田下郷</td></tr>
  </tbody>
</table>
</div>

### 群馬県（35 个市区町村，87 个号段，1499 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>前橋市</td><td><code>370-35</code><span class="search-alias">37035</span></td><td>4</td><td>上青梨子町・青梨子町</td></tr>
    <tr><td>前橋市</td><td><code>371-00</code><span class="search-alias">37100</span></td><td>45</td><td>西片貝町・東片貝町</td></tr>
    <tr><td>前橋市</td><td><code>371-01</code><span class="search-alias">37101</span></td><td>23</td><td>富士見町市之木場・富士見町赤城山</td></tr>
    <tr><td>前橋市</td><td><code>371-02</code><span class="search-alias">37102</span></td><td>31</td><td>粕川町下東田面・粕川町上東田面</td></tr>
    <tr><td>前橋市</td><td><code>371-08</code><span class="search-alias">37108</span></td><td>40</td><td>総社町桜が丘・総社町植野</td></tr>
    <tr><td>前橋市</td><td><code>379-21</code><span class="search-alias">37921</span></td><td>41</td><td>天川大島町・鶴光路町</td></tr>
    <tr><td>高崎市</td><td><code>370-00</code><span class="search-alias">37000</span></td><td>72</td><td>新保田中町・宿大類町</td></tr>
    <tr><td>高崎市</td><td><code>370-08</code><span class="search-alias">37008</span></td><td>69</td><td>和田多中町・上中居町</td></tr>
    <tr><td>高崎市</td><td><code>370-12</code><span class="search-alias">37012</span></td><td>12</td><td>倉賀野町・東中里町</td></tr>
    <tr><td>高崎市</td><td><code>370-13</code><span class="search-alias">37013</span></td><td>1</td><td>新町</td></tr>
    <tr><td>高崎市</td><td><code>370-21</code><span class="search-alias">37021</span></td><td>30</td><td>吉井町吉井川・吉井町下奥平</td></tr>
    <tr><td>高崎市</td><td><code>370-31</code><span class="search-alias">37031</span></td><td>14</td><td>箕郷町東明屋・箕郷町西明屋</td></tr>
    <tr><td>高崎市</td><td><code>370-33</code><span class="search-alias">37033</span></td><td>16</td><td>三ツ子沢町・中室田町</td></tr>
    <tr><td>高崎市</td><td><code>370-34</code><span class="search-alias">37034</span></td><td>5</td><td>倉渕町三ノ倉・倉渕町水沼</td></tr>
    <tr><td>高崎市</td><td><code>370-35</code><span class="search-alias">37035</span></td><td>18</td><td>稲荷台町・保渡田町</td></tr>
    <tr><td>桐生市</td><td><code>376-00</code><span class="search-alias">37600</span></td><td>39</td><td>広沢町間ノ島・小曾根町</td></tr>
    <tr><td>桐生市</td><td><code>376-01</code><span class="search-alias">37601</span></td><td>17</td><td>黒保根町下田沢・黒保根町八木原</td></tr>
    <tr><td>桐生市</td><td><code>376-06</code><span class="search-alias">37606</span></td><td>1</td><td>梅田町</td></tr>
    <tr><td>伊勢崎市</td><td><code>370-01</code><span class="search-alias">37001</span></td><td>25</td><td>境百々東・境西今井</td></tr>
    <tr><td>伊勢崎市</td><td><code>372-00</code><span class="search-alias">37200</span></td><td>44</td><td>上植木本町・華蔵寺町</td></tr>
    <tr><td>伊勢崎市</td><td><code>372-08</code><span class="search-alias">37208</span></td><td>32</td><td>東上之宮町・西上之宮町</td></tr>
    <tr><td>伊勢崎市</td><td><code>379-22</code><span class="search-alias">37922</span></td><td>23</td><td>赤堀今井町・赤堀鹿島町</td></tr>
    <tr><td>太田市</td><td><code>370-03</code><span class="search-alias">37003</span></td><td>28</td><td>新田多村新田町・新田権右衛門町</td></tr>
    <tr><td>太田市</td><td><code>370-04</code><span class="search-alias">37004</span></td><td>21</td><td>すずかけ町・二ツ小屋町</td></tr>
    <tr><td>太田市</td><td><code>373-00</code><span class="search-alias">37300</span></td><td>53</td><td>上小林町・鳥山中町</td></tr>
    <tr><td>太田市</td><td><code>373-08</code><span class="search-alias">37308</span></td><td>42</td><td>安良岡町・東長岡町</td></tr>
    <tr><td>太田市</td><td><code>379-23</code><span class="search-alias">37923</span></td><td>6</td><td>山之神町・大久保町</td></tr>
    <tr><td>沼田市</td><td><code>378-00</code><span class="search-alias">37800</span></td><td>55</td><td>発知新田町・西原新町</td></tr>
    <tr><td>沼田市</td><td><code>378-01</code><span class="search-alias">37801</span></td><td>7</td><td>白沢町上古語父・白沢町下古語父</td></tr>
    <tr><td>沼田市</td><td><code>378-03</code><span class="search-alias">37803</span></td><td>20</td><td>利根町石戸新田・利根町日影南郷</td></tr>
    <tr><td>館林市</td><td><code>374-00</code><span class="search-alias">37400</span></td><td>69</td><td>赤生田本町・上早川田町</td></tr>
    <tr><td>渋川市</td><td><code>377-00</code><span class="search-alias">37700</span></td><td>23</td><td>北橘町分郷八崎・北橘町下南室</td></tr>
    <tr><td>渋川市</td><td><code>377-01</code><span class="search-alias">37701</span></td><td>3</td><td>伊香保町伊香保・伊香保町湯中子</td></tr>
    <tr><td>渋川市</td><td><code>377-02</code><span class="search-alias">37702</span></td><td>6</td><td>上白井・中郷</td></tr>
    <tr><td>渋川市</td><td><code>377-03</code><span class="search-alias">37703</span></td><td>2</td><td>小野子・村上</td></tr>
    <tr><td>渋川市</td><td><code>379-11</code><span class="search-alias">37911</span></td><td>18</td><td>赤城町長井小川田・赤城町南赤城山</td></tr>
    <tr><td>藤岡市</td><td><code>370-14</code><span class="search-alias">37014</span></td><td>6</td><td>保美濃山・浄法寺</td></tr>
    <tr><td>藤岡市</td><td><code>375-00</code><span class="search-alias">37500</span></td><td>39</td><td>立石新田・下大塚</td></tr>
    <tr><td>富岡市</td><td><code>370-23</code><span class="search-alias">37023</span></td><td>29</td><td>上黒岩・下高瀬</td></tr>
    <tr><td>富岡市</td><td><code>370-24</code><span class="search-alias">37024</span></td><td>16</td><td>妙義町下高田・妙義町上高田</td></tr>
    <tr><td>富岡市</td><td><code>379-02</code><span class="search-alias">37902</span></td><td>9</td><td>妙義町中里・妙義町古立</td></tr>
    <tr><td>安中市</td><td><code>379-01</code><span class="search-alias">37901</span></td><td>31</td><td>秋間みのりが丘・西上磯部</td></tr>
    <tr><td>安中市</td><td><code>379-02</code><span class="search-alias">37902</span></td><td>13</td><td>松井田町二軒在家・松井田町下増田</td></tr>
    <tr><td>安中市</td><td><code>379-03</code><span class="search-alias">37903</span></td><td>7</td><td>松井田町西野牧・松井田町北野牧</td></tr>
    <tr><td>安中市</td><td><code>389-01</code><span class="search-alias">38901</span></td><td>1</td><td>松井田町峠</td></tr>
    <tr><td>みどり市</td><td><code>376-01</code><span class="search-alias">37601</span></td><td>11</td><td>大間々町長尾根・大間々町高津戸</td></tr>
    <tr><td>みどり市</td><td><code>376-03</code><span class="search-alias">37603</span></td><td>8</td><td>東町小夜戸・東町沢入</td></tr>
    <tr><td>みどり市</td><td><code>379-23</code><span class="search-alias">37923</span></td><td>4</td><td>笠懸町阿左美・笠懸町西鹿田</td></tr>
    <tr><td>北群馬郡榛東村</td><td><code>370-35</code><span class="search-alias">37035</span></td><td>6</td><td>山子田・広馬場</td></tr>
    <tr><td>北群馬郡吉岡町</td><td><code>370-36</code><span class="search-alias">37036</span></td><td>9</td><td>下野田・上野田</td></tr>
    <tr><td>多野郡上野村</td><td><code>370-16</code><span class="search-alias">37016</span></td><td>8</td><td>野栗沢・乙母</td></tr>
    <tr><td>多野郡神流町</td><td><code>370-15</code><span class="search-alias">37015</span></td><td>11</td><td>青梨・船子</td></tr>
    <tr><td>多野郡神流町</td><td><code>370-16</code><span class="search-alias">37016</span></td><td>5</td><td>神ケ原・魚尾</td></tr>
    <tr><td>甘楽郡下仁田町</td><td><code>370-26</code><span class="search-alias">37026</span></td><td>20</td><td>南野牧・東野牧</td></tr>
    <tr><td>甘楽郡南牧村</td><td><code>370-28</code><span class="search-alias">37028</span></td><td>13</td><td>大仁田・大日向</td></tr>
    <tr><td>甘楽郡甘楽町</td><td><code>370-22</code><span class="search-alias">37022</span></td><td>14</td><td>善慶寺・造石</td></tr>
    <tr><td>吾妻郡中之条町</td><td><code>377-04</code><span class="search-alias">37704</span></td><td>17</td><td>折田（その他）・山田（その他）</td></tr>
    <tr><td>吾妻郡中之条町</td><td><code>377-05</code><span class="search-alias">37705</span></td><td>4</td><td>山田（寺社原、細尾）・折田（戦道）</td></tr>
    <tr><td>吾妻郡中之条町</td><td><code>377-06</code><span class="search-alias">37706</span></td><td>1</td><td>四万</td></tr>
    <tr><td>吾妻郡中之条町</td><td><code>377-13</code><span class="search-alias">37713</span></td><td>2</td><td>赤岩・日影</td></tr>
    <tr><td>吾妻郡中之条町</td><td><code>377-17</code><span class="search-alias">37717</span></td><td>4</td><td>小雨・生須</td></tr>
    <tr><td>吾妻郡長野原町</td><td><code>377-13</code><span class="search-alias">37713</span></td><td>11</td><td>応桑（堂光原）・長野原</td></tr>
    <tr><td>吾妻郡長野原町</td><td><code>377-14</code><span class="search-alias">37714</span></td><td>2</td><td>応桑（その他）・北軽井沢</td></tr>
    <tr><td>吾妻郡嬬恋村</td><td><code>377-14</code><span class="search-alias">37714</span></td><td>5</td><td>鎌原（モロシコ「浅間園」）・鎌原（あやめケ原）</td></tr>
    <tr><td>吾妻郡嬬恋村</td><td><code>377-15</code><span class="search-alias">37715</span></td><td>10</td><td>干俣（吾妻鉱山、万座温泉）・大前（細原２２５９〜）</td></tr>
    <tr><td>吾妻郡嬬恋村</td><td><code>377-16</code><span class="search-alias">37716</span></td><td>7</td><td>干俣（その他）・大前（その他）</td></tr>
    <tr><td>吾妻郡嬬恋村</td><td><code>384-00</code><span class="search-alias">38400</span></td><td>1</td><td>鎌原（高峰高原）</td></tr>
    <tr><td>吾妻郡草津町</td><td><code>377-17</code><span class="search-alias">37717</span></td><td>3</td><td>草津・前口</td></tr>
    <tr><td>吾妻郡高山村</td><td><code>377-07</code><span class="search-alias">37707</span></td><td>3</td><td>尻高・中山</td></tr>
    <tr><td>吾妻郡東吾妻町</td><td><code>370-33</code><span class="search-alias">37033</span></td><td>3</td><td>泉沢（烏帽子「榛名湖畔」、烏帽子国有林７７林班）・川戸（烏帽子「榛名湖畔」）</td></tr>
    <tr><td>吾妻郡東吾妻町</td><td><code>377-03</code><span class="search-alias">37703</span></td><td>5</td><td>岡崎（その他）・五町田</td></tr>
    <tr><td>吾妻郡東吾妻町</td><td><code>377-08</code><span class="search-alias">37708</span></td><td>14</td><td>川戸（その他）・泉沢（その他）</td></tr>
    <tr><td>吾妻郡東吾妻町</td><td><code>377-09</code><span class="search-alias">37709</span></td><td>5</td><td>須賀尾・大柏木</td></tr>
    <tr><td>利根郡片品村</td><td><code>378-04</code><span class="search-alias">37804</span></td><td>15</td><td>御座入・東小川</td></tr>
    <tr><td>利根郡川場村</td><td><code>378-01</code><span class="search-alias">37801</span></td><td>11</td><td>川場湯原・小田川</td></tr>
    <tr><td>利根郡昭和村</td><td><code>379-12</code><span class="search-alias">37912</span></td><td>8</td><td>貝野瀬・赤城原</td></tr>
    <tr><td>利根郡みなかみ町</td><td><code>379-13</code><span class="search-alias">37913</span></td><td>14</td><td>月夜野・奈女沢</td></tr>
    <tr><td>利根郡みなかみ町</td><td><code>379-14</code><span class="search-alias">37914</span></td><td>13</td><td>猿ヶ京温泉・湯宿温泉</td></tr>
    <tr><td>利根郡みなかみ町</td><td><code>379-16</code><span class="search-alias">37916</span></td><td>10</td><td>鹿野沢・小日向</td></tr>
    <tr><td>利根郡みなかみ町</td><td><code>379-17</code><span class="search-alias">37917</span></td><td>8</td><td>湯桧曽・夜後</td></tr>
    <tr><td>佐波郡玉村町</td><td><code>370-11</code><span class="search-alias">37011</span></td><td>26</td><td>上茂木・上飯島</td></tr>
    <tr><td>邑楽郡板倉町</td><td><code>374-01</code><span class="search-alias">37401</span></td><td>19</td><td>西岡新田・内蔵新田</td></tr>
    <tr><td>邑楽郡明和町</td><td><code>370-07</code><span class="search-alias">37007</span></td><td>17</td><td>上江黒・入ケ谷</td></tr>
    <tr><td>邑楽郡千代田町</td><td><code>370-05</code><span class="search-alias">37005</span></td><td>8</td><td>新福寺・赤岩西</td></tr>
    <tr><td>邑楽郡千代田町</td><td><code>370-07</code><span class="search-alias">37007</span></td><td>7</td><td>上中森・上五箇</td></tr>
    <tr><td>邑楽郡大泉町</td><td><code>370-05</code><span class="search-alias">37005</span></td><td>20</td><td>上小泉・下小泉</td></tr>
    <tr><td>邑楽郡邑楽町</td><td><code>370-06</code><span class="search-alias">37006</span></td><td>13</td><td>新中野・光善寺</td></tr>
  </tbody>
</table>
</div>

### 埼玉県（72 个市区町村，107 个号段，2972 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>さいたま市西区</td><td><code>331-00</code><span class="search-alias">33100</span></td><td>32</td><td>植田谷本村新田・平方領々家</td></tr>
    <tr><td>さいたま市北区</td><td><code>331-08</code><span class="search-alias">33108</span></td><td>16</td><td>東大成町・大成町</td></tr>
    <tr><td>さいたま市大宮区</td><td><code>330-08</code><span class="search-alias">33008</span></td><td>21</td><td>堀の内町・大成町</td></tr>
    <tr><td>さいたま市見沼区</td><td><code>337-00</code><span class="search-alias">33700</span></td><td>38</td><td>新右ェ門新田・加田屋新田</td></tr>
    <tr><td>さいたま市中央区</td><td><code>330-00</code><span class="search-alias">33000</span></td><td>2</td><td>新都心（次のビルを除く）</td></tr>
    <tr><td>さいたま市中央区</td><td><code>330-60</code><span class="search-alias">33060</span></td><td>36</td><td>新都心明治安田生命さいたま新都心ビル</td></tr>
    <tr><td>さいたま市中央区</td><td><code>338-00</code><span class="search-alias">33800</span></td><td>11</td><td>新中里・上落合</td></tr>
    <tr><td>さいたま市桜区</td><td><code>338-08</code><span class="search-alias">33808</span></td><td>21</td><td>大久保領家・下大久保</td></tr>
    <tr><td>さいたま市浦和区</td><td><code>330-00</code><span class="search-alias">33000</span></td><td>23</td><td>東高砂町・皇山町</td></tr>
    <tr><td>さいたま市南区</td><td><code>336-00</code><span class="search-alias">33600</span></td><td>22</td><td>広ヶ谷戸・南浦和</td></tr>
    <tr><td>さいたま市緑区</td><td><code>336-09</code><span class="search-alias">33609</span></td><td>36</td><td>下山口新田・玄蕃新田</td></tr>
    <tr><td>さいたま市岩槻区</td><td><code>339-00</code><span class="search-alias">33900</span></td><td>67</td><td>尾ヶ崎新田・笹久保新田</td></tr>
    <tr><td>川越市</td><td><code>350-00</code><span class="search-alias">35000</span></td><td>45</td><td>西小仙波町・並木西町</td></tr>
    <tr><td>川越市</td><td><code>350-08</code><span class="search-alias">35008</span></td><td>46</td><td>平塚新田・天沼新田</td></tr>
    <tr><td>川越市</td><td><code>350-11</code><span class="search-alias">35011</span></td><td>73</td><td>かわつる三芳野・むさし野南</td></tr>
    <tr><td>熊谷市</td><td><code>360-00</code><span class="search-alias">36000</span></td><td>36</td><td>四方寺・上川上</td></tr>
    <tr><td>熊谷市</td><td><code>360-01</code><span class="search-alias">36001</span></td><td>29</td><td>御正新田・平塚新田</td></tr>
    <tr><td>熊谷市</td><td><code>360-02</code><span class="search-alias">36002</span></td><td>30</td><td>妻沼中央・妻沼小島</td></tr>
    <tr><td>熊谷市</td><td><code>360-08</code><span class="search-alias">36008</span></td><td>40</td><td>御稜威ケ原・川原明戸</td></tr>
    <tr><td>熊谷市</td><td><code>369-01</code><span class="search-alias">36901</span></td><td>8</td><td>小八林・船木台</td></tr>
    <tr><td>川口市</td><td><code>332-00</code><span class="search-alias">33200</span></td><td>29</td><td>並木元町・荒川町</td></tr>
    <tr><td>川口市</td><td><code>333-08</code><span class="search-alias">33308</span></td><td>52</td><td>久左衛門新田・源左衛門新田</td></tr>
    <tr><td>川口市</td><td><code>334-00</code><span class="search-alias">33400</span></td><td>33</td><td>鳩ヶ谷緑町・鳩ヶ谷本町</td></tr>
    <tr><td>行田市</td><td><code>361-00</code><span class="search-alias">36100</span></td><td>62</td><td>水城公園・壱里山町</td></tr>
    <tr><td>秩父市</td><td><code>368-00</code><span class="search-alias">36800</span></td><td>42</td><td>みどりが丘・滝の上町</td></tr>
    <tr><td>秩父市</td><td><code>369-15</code><span class="search-alias">36915</span></td><td>5</td><td>吉田石間・吉田阿熊</td></tr>
    <tr><td>秩父市</td><td><code>369-18</code><span class="search-alias">36918</span></td><td>8</td><td>荒川上田野・荒川小野原</td></tr>
    <tr><td>秩父市</td><td><code>369-19</code><span class="search-alias">36919</span></td><td>5</td><td>荒川贄川・荒川白久</td></tr>
    <tr><td>秩父市</td><td><code>370-15</code><span class="search-alias">37015</span></td><td>1</td><td>吉田太田部</td></tr>
    <tr><td>所沢市</td><td><code>359-00</code><span class="search-alias">35900</span></td><td>36</td><td>東所沢和田・くすのき台</td></tr>
    <tr><td>所沢市</td><td><code>359-11</code><span class="search-alias">35911</span></td><td>46</td><td>西狭山ケ丘・東狭山ケ丘</td></tr>
    <tr><td>飯能市</td><td><code>357-00</code><span class="search-alias">35700</span></td><td>50</td><td>上直竹上分・上直竹下分</td></tr>
    <tr><td>飯能市</td><td><code>357-01</code><span class="search-alias">35701</span></td><td>10</td><td>中藤下郷・中藤中郷</td></tr>
    <tr><td>飯能市</td><td><code>357-02</code><span class="search-alias">35702</span></td><td>14</td><td>坂石町分・上長沢</td></tr>
    <tr><td>加須市</td><td><code>347-00</code><span class="search-alias">34700</span></td><td>55</td><td>向川岸町・中樋遣川</td></tr>
    <tr><td>加須市</td><td><code>347-01</code><span class="search-alias">34701</span></td><td>21</td><td>外田ケ谷・内田ケ谷</td></tr>
    <tr><td>加須市</td><td><code>349-11</code><span class="search-alias">34911</span></td><td>21</td><td>松永新田・新井新田</td></tr>
    <tr><td>加須市</td><td><code>349-12</code><span class="search-alias">34912</span></td><td>11</td><td>伊賀袋・陽光台</td></tr>
    <tr><td>本庄市</td><td><code>367-00</code><span class="search-alias">36700</span></td><td>56</td><td>早稲田の杜・四季の里</td></tr>
    <tr><td>本庄市</td><td><code>367-02</code><span class="search-alias">36702</span></td><td>25</td><td>児玉町下浅見・児玉町入浅見</td></tr>
    <tr><td>東松山市</td><td><code>355-00</code><span class="search-alias">35500</span></td><td>62</td><td>御茶山町・あずま町</td></tr>
    <tr><td>春日部市</td><td><code>344-00</code><span class="search-alias">34400</span></td><td>52</td><td>下大増新田・上大増新田</td></tr>
    <tr><td>春日部市</td><td><code>344-01</code><span class="search-alias">34401</span></td><td>27</td><td>新宿新田・西宝珠花</td></tr>
    <tr><td>狭山市</td><td><code>350-13</code><span class="search-alias">35013</span></td><td>32</td><td>柏原新田・東三ツ木</td></tr>
    <tr><td>羽生市</td><td><code>348-00</code><span class="search-alias">34800</span></td><td>53</td><td>喜右エ門新田・与兵エ新田</td></tr>
    <tr><td>鴻巣市</td><td><code>365-00</code><span class="search-alias">36500</span></td><td>60</td><td>ひばり野・下生出塚</td></tr>
    <tr><td>鴻巣市</td><td><code>369-01</code><span class="search-alias">36901</span></td><td>17</td><td>吹上富士見・吹上本町</td></tr>
    <tr><td>深谷市</td><td><code>366-00</code><span class="search-alias">36600</span></td><td>42</td><td>二ツ小屋・南阿賀野</td></tr>
    <tr><td>深谷市</td><td><code>366-08</code><span class="search-alias">36608</span></td><td>30</td><td>西島町（西島）・曲田（錦町）</td></tr>
    <tr><td>深谷市</td><td><code>369-02</code><span class="search-alias">36902</span></td><td>15</td><td>榛沢新田・後榛沢</td></tr>
    <tr><td>深谷市</td><td><code>369-11</code><span class="search-alias">36911</span></td><td>10</td><td>川本明戸・長在家</td></tr>
    <tr><td>深谷市</td><td><code>369-12</code><span class="search-alias">36912</span></td><td>8</td><td>武蔵野・小前田</td></tr>
    <tr><td>上尾市</td><td><code>362-00</code><span class="search-alias">36200</span></td><td>64</td><td>平方領々家・大谷本郷</td></tr>
    <tr><td>草加市</td><td><code>340-00</code><span class="search-alias">34000</span></td><td>43</td><td>両新田西町・両新田東町</td></tr>
    <tr><td>越谷市</td><td><code>343-00</code><span class="search-alias">34300</span></td><td>35</td><td>越ケ谷（番地）・下間久里</td></tr>
    <tr><td>越谷市</td><td><code>343-08</code><span class="search-alias">34308</span></td><td>45</td><td>レイクタウン・蒲生愛宕町</td></tr>
    <tr><td>蕨市</td><td><code>335-00</code><span class="search-alias">33500</span></td><td>6</td><td>中央・錦町</td></tr>
    <tr><td>戸田市</td><td><code>335-00</code><span class="search-alias">33500</span></td><td>22</td><td>笹目北町・戸田公園</td></tr>
    <tr><td>入間市</td><td><code>358-00</code><span class="search-alias">35800</span></td><td>42</td><td>駒形富士山・三ツ木台</td></tr>
    <tr><td>朝霞市</td><td><code>351-00</code><span class="search-alias">35100</span></td><td>26</td><td>上内間木・朝志ケ丘</td></tr>
    <tr><td>志木市</td><td><code>353-00</code><span class="search-alias">35300</span></td><td>9</td><td>下宗岡・中宗岡</td></tr>
    <tr><td>和光市</td><td><code>351-01</code><span class="search-alias">35101</span></td><td>13</td><td>諏訪原団地・西大和団地</td></tr>
    <tr><td>新座市</td><td><code>352-00</code><span class="search-alias">35200</span></td><td>24</td><td>あたご・堀ノ内</td></tr>
    <tr><td>桶川市</td><td><code>363-00</code><span class="search-alias">36300</span></td><td>28</td><td>下日出谷西・上日出谷南</td></tr>
    <tr><td>久喜市</td><td><code>340-02</code><span class="search-alias">34002</span></td><td>14</td><td>鷲宮中央・久本寺</td></tr>
    <tr><td>久喜市</td><td><code>346-00</code><span class="search-alias">34600</span></td><td>31</td><td>久喜中央・河原井町</td></tr>
    <tr><td>久喜市</td><td><code>346-01</code><span class="search-alias">34601</span></td><td>11</td><td>菖蒲町柴山枝郷・菖蒲町上栢間</td></tr>
    <tr><td>久喜市</td><td><code>349-11</code><span class="search-alias">34911</span></td><td>21</td><td>伊坂中央・小右衛門</td></tr>
    <tr><td>北本市</td><td><code>364-00</code><span class="search-alias">36400</span></td><td>25</td><td>下石戸上・下石戸下</td></tr>
    <tr><td>八潮市</td><td><code>340-08</code><span class="search-alias">34008</span></td><td>26</td><td>鶴ケ曽根・南川崎</td></tr>
    <tr><td>富士見市</td><td><code>354-00</code><span class="search-alias">35400</span></td><td>29</td><td>みどり野西・ふじみ野東</td></tr>
    <tr><td>三郷市</td><td><code>341-00</code><span class="search-alias">34100</span></td><td>51</td><td>新三郷ららシティ・ピアラシティ</td></tr>
    <tr><td>蓮田市</td><td><code>349-01</code><span class="search-alias">34901</span></td><td>31</td><td>見沼町・西新宿</td></tr>
    <tr><td>坂戸市</td><td><code>350-02</code><span class="search-alias">35002</span></td><td>71</td><td>にっさい花みず木・伊豆の山町</td></tr>
    <tr><td>幸手市</td><td><code>340-01</code><span class="search-alias">34001</span></td><td>40</td><td>下宇和田・上宇和田</td></tr>
    <tr><td>鶴ヶ島市</td><td><code>350-22</code><span class="search-alias">35022</span></td><td>24</td><td>三ツ木新田・三ツ木新町</td></tr>
    <tr><td>日高市</td><td><code>350-12</code><span class="search-alias">35012</span></td><td>42</td><td>駒寺野新田・下高萩新田</td></tr>
    <tr><td>吉川市</td><td><code>342-00</code><span class="search-alias">34200</span></td><td>49</td><td>平方新田・深井新田</td></tr>
    <tr><td>ふじみ野市</td><td><code>356-00</code><span class="search-alias">35600</span></td><td>52</td><td>福岡武蔵野・大井武蔵野</td></tr>
    <tr><td>白岡市</td><td><code>349-02</code><span class="search-alias">34902</span></td><td>21</td><td>爪田ケ谷・荒井新田</td></tr>
    <tr><td>北足立郡伊奈町</td><td><code>362-08</code><span class="search-alias">36208</span></td><td>13</td><td>小針新宿・小針内宿</td></tr>
    <tr><td>入間郡三芳町</td><td><code>354-00</code><span class="search-alias">35400</span></td><td>7</td><td>竹間沢東・みよし台</td></tr>
    <tr><td>入間郡毛呂山町</td><td><code>350-04</code><span class="search-alias">35004</span></td><td>29</td><td>西大久保・前久保南</td></tr>
    <tr><td>入間郡越生町</td><td><code>350-04</code><span class="search-alias">35004</span></td><td>21</td><td>龍ケ谷・上野東</td></tr>
    <tr><td>比企郡滑川町</td><td><code>355-08</code><span class="search-alias">35508</span></td><td>14</td><td>みなみ野・月の輪</td></tr>
    <tr><td>比企郡嵐山町</td><td><code>355-02</code><span class="search-alias">35502</span></td><td>20</td><td>むさし台・将軍沢</td></tr>
    <tr><td>比企郡小川町</td><td><code>355-03</code><span class="search-alias">35503</span></td><td>30</td><td>みどりが丘・ひばり台</td></tr>
    <tr><td>比企郡川島町</td><td><code>350-01</code><span class="search-alias">35001</span></td><td>54</td><td>鳥羽井新田・牛ケ谷戸</td></tr>
    <tr><td>比企郡吉見町</td><td><code>355-01</code><span class="search-alias">35501</span></td><td>45</td><td>久保田新田・須ノ子新田</td></tr>
    <tr><td>比企郡鳩山町</td><td><code>350-03</code><span class="search-alias">35003</span></td><td>16</td><td>楓ケ丘・高野倉</td></tr>
    <tr><td>比企郡ときがわ町</td><td><code>355-03</code><span class="search-alias">35503</span></td><td>19</td><td>瀬戸元下・瀬戸元上</td></tr>
    <tr><td>秩父郡横瀬町</td><td><code>368-00</code><span class="search-alias">36800</span></td><td>3</td><td>芦ケ久保・横瀬</td></tr>
    <tr><td>秩父郡皆野町</td><td><code>369-14</code><span class="search-alias">36914</span></td><td>4</td><td>下田野・三沢</td></tr>
    <tr><td>秩父郡皆野町</td><td><code>369-16</code><span class="search-alias">36916</span></td><td>7</td><td>上日野沢・下日野沢</td></tr>
    <tr><td>秩父郡長瀞町</td><td><code>369-13</code><span class="search-alias">36913</span></td><td>9</td><td>野上下郷・中野上</td></tr>
    <tr><td>秩父郡小鹿野町</td><td><code>368-01</code><span class="search-alias">36801</span></td><td>11</td><td>下小鹿野・小鹿野</td></tr>
    <tr><td>秩父郡小鹿野町</td><td><code>368-02</code><span class="search-alias">36802</span></td><td>2</td><td>両神小森・両神薄</td></tr>
    <tr><td>秩父郡東秩父村</td><td><code>355-03</code><span class="search-alias">35503</span></td><td>8</td><td>大内沢・坂本</td></tr>
    <tr><td>児玉郡美里町</td><td><code>367-01</code><span class="search-alias">36701</span></td><td>18</td><td>下児玉・南十条</td></tr>
    <tr><td>児玉郡神川町</td><td><code>367-02</code><span class="search-alias">36702</span></td><td>17</td><td>四軒在家・熊野堂</td></tr>
    <tr><td>児玉郡神川町</td><td><code>367-03</code><span class="search-alias">36703</span></td><td>4</td><td>下阿久原・上阿久原</td></tr>
    <tr><td>児玉郡上里町</td><td><code>369-03</code><span class="search-alias">36903</span></td><td>17</td><td>神保原町・八町河原</td></tr>
    <tr><td>大里郡寄居町</td><td><code>369-12</code><span class="search-alias">36912</span></td><td>24</td><td>露梨子・保田原</td></tr>
    <tr><td>南埼玉郡宮代町</td><td><code>345-00</code><span class="search-alias">34500</span></td><td>1</td><td></td></tr>
    <tr><td>南埼玉郡宮代町</td><td><code>345-08</code><span class="search-alias">34508</span></td><td>25</td><td>和戸横町・西粂原</td></tr>
    <tr><td>北葛飾郡杉戸町</td><td><code>345-00</code><span class="search-alias">34500</span></td><td>30</td><td>高野台西・高野台東</td></tr>
    <tr><td>北葛飾郡松伏町</td><td><code>343-01</code><span class="search-alias">34301</span></td><td>15</td><td>ゆめみ野東・ゆめみ野</td></tr>
  </tbody>
</table>
</div>

### 千葉県（59 个市区町村，130 个号段，3605 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>千葉市中央区</td><td><code>260-00</code><span class="search-alias">26000</span></td><td>32</td><td>汐見丘町・本千葉町</td></tr>
    <tr><td>千葉市中央区</td><td><code>260-08</code><span class="search-alias">26008</span></td><td>36</td><td>大巌寺町・星久喜町</td></tr>
    <tr><td>千葉市花見川区</td><td><code>262-00</code><span class="search-alias">26200</span></td><td>34</td><td>朝日ケ丘町・こてはし台</td></tr>
    <tr><td>千葉市稲毛区</td><td><code>263-00</code><span class="search-alias">26300</span></td><td>30</td><td>長沼原町・宮野木町</td></tr>
    <tr><td>千葉市若葉区</td><td><code>264-00</code><span class="search-alias">26400</span></td><td>31</td><td>千城台北・東寺山町</td></tr>
    <tr><td>千葉市若葉区</td><td><code>265-00</code><span class="search-alias">26500</span></td><td>23</td><td>多部田町・大井戸町</td></tr>
    <tr><td>千葉市緑区</td><td><code>266-00</code><span class="search-alias">26600</span></td><td>22</td><td>おゆみ野有吉・おゆみ野中央</td></tr>
    <tr><td>千葉市緑区</td><td><code>267-00</code><span class="search-alias">26700</span></td><td>14</td><td>あすみが丘東・上大和田町</td></tr>
    <tr><td>千葉市美浜区</td><td><code>261-00</code><span class="search-alias">26100</span></td><td>16</td><td>中瀬（次のビルを除く）・稲毛海岸</td></tr>
    <tr><td>千葉市美浜区</td><td><code>261-71</code><span class="search-alias">26171</span></td><td>36</td><td>中瀬ワールドビジネスガーデン</td></tr>
    <tr><td>銚子市</td><td><code>288-00</code><span class="search-alias">28800</span></td><td>58</td><td>小畑新町・西小川町</td></tr>
    <tr><td>銚子市</td><td><code>288-08</code><span class="search-alias">28808</span></td><td>53</td><td>松岸見晴台・四日市場町</td></tr>
    <tr><td>市川市</td><td><code>272-00</code><span class="search-alias">27200</span></td><td>21</td><td>上妙典（その他）・東大和田</td></tr>
    <tr><td>市川市</td><td><code>272-01</code><span class="search-alias">27201</span></td><td>33</td><td>行徳駅前・加藤新田</td></tr>
    <tr><td>市川市</td><td><code>272-08</code><span class="search-alias">27208</span></td><td>25</td><td>北方町・下貝塚</td></tr>
    <tr><td>船橋市</td><td><code>270-14</code><span class="search-alias">27014</span></td><td>1</td><td>小室町</td></tr>
    <tr><td>船橋市</td><td><code>273-00</code><span class="search-alias">27300</span></td><td>39</td><td>海神町西・海神町東</td></tr>
    <tr><td>船橋市</td><td><code>273-08</code><span class="search-alias">27308</span></td><td>12</td><td>米ケ崎町・金杉町</td></tr>
    <tr><td>船橋市</td><td><code>274-00</code><span class="search-alias">27400</span></td><td>25</td><td>習志野台・楠が山町</td></tr>
    <tr><td>船橋市</td><td><code>274-08</code><span class="search-alias">27408</span></td><td>21</td><td>八木が谷町・飯山満町</td></tr>
    <tr><td>館山市</td><td><code>294-00</code><span class="search-alias">29400</span></td><td>51</td><td>北条正木・長須賀</td></tr>
    <tr><td>館山市</td><td><code>294-02</code><span class="search-alias">29402</span></td><td>11</td><td>大神宮・犬石</td></tr>
    <tr><td>館山市</td><td><code>294-03</code><span class="search-alias">29403</span></td><td>14</td><td>西川名・波左間</td></tr>
    <tr><td>木更津市</td><td><code>292-00</code><span class="search-alias">29200</span></td><td>51</td><td>中島地先海ほたる・清見台南</td></tr>
    <tr><td>木更津市</td><td><code>292-02</code><span class="search-alias">29202</span></td><td>14</td><td>茅野七曲・山本七曲</td></tr>
    <tr><td>木更津市</td><td><code>292-08</code><span class="search-alias">29208</span></td><td>33</td><td>かずさ鎌足・桜井新町</td></tr>
    <tr><td>木更津市</td><td><code>299-02</code><span class="search-alias">29902</span></td><td>1</td><td>坂戸市場</td></tr>
    <tr><td>松戸市</td><td><code>270-00</code><span class="search-alias">27000</span></td><td>30</td><td>小金きよしケ丘・二ツ木二葉町</td></tr>
    <tr><td>松戸市</td><td><code>270-22</code><span class="search-alias">27022</span></td><td>35</td><td>常盤平松葉町・常盤平陣屋前</td></tr>
    <tr><td>松戸市</td><td><code>271-00</code><span class="search-alias">27100</span></td><td>42</td><td>二十世紀が丘美野里町・二十世紀が丘柿の木町</td></tr>
    <tr><td>野田市</td><td><code>270-02</code><span class="search-alias">27002</span></td><td>31</td><td>関宿三軒家・関宿江戸町</td></tr>
    <tr><td>野田市</td><td><code>278-00</code><span class="search-alias">27800</span></td><td>48</td><td>中野台鹿島町・清水公園東</td></tr>
    <tr><td>茂原市</td><td><code>297-00</code><span class="search-alias">29700</span></td><td>66</td><td>中之郷飛地・北高根飛地</td></tr>
    <tr><td>茂原市</td><td><code>299-41</code><span class="search-alias">29941</span></td><td>23</td><td>にいはる工業団地・榎神房飛地</td></tr>
    <tr><td>成田市</td><td><code>282-00</code><span class="search-alias">28200</span></td><td>13</td><td>三里塚（御料牧場・成田国際空港内）・東三里塚（成田国際空港内）</td></tr>
    <tr><td>成田市</td><td><code>286-00</code><span class="search-alias">28600</span></td><td>40</td><td>ウイング土屋・はなのき台</td></tr>
    <tr><td>成田市</td><td><code>286-01</code><span class="search-alias">28601</span></td><td>30</td><td>東三里塚（その他）・堀之内（その他）</td></tr>
    <tr><td>成田市</td><td><code>286-08</code><span class="search-alias">28608</span></td><td>37</td><td>久住中央・下福田</td></tr>
    <tr><td>成田市</td><td><code>287-02</code><span class="search-alias">28702</span></td><td>28</td><td>吉岡（その他）・大栄十余三</td></tr>
    <tr><td>成田市</td><td><code>289-01</code><span class="search-alias">28901</span></td><td>22</td><td>地蔵原新田・西大須賀</td></tr>
    <tr><td>佐倉市</td><td><code>285-00</code><span class="search-alias">28500</span></td><td>59</td><td>鏑木仲田町・海隣寺町</td></tr>
    <tr><td>佐倉市</td><td><code>285-08</code><span class="search-alias">28508</span></td><td>52</td><td>西ユーカリが丘・南ユーカリが丘</td></tr>
    <tr><td>東金市</td><td><code>283-00</code><span class="search-alias">28300</span></td><td>52</td><td>不動堂飛地・西野飛地</td></tr>
    <tr><td>東金市</td><td><code>283-08</code><span class="search-alias">28308</span></td><td>22</td><td>季美の森東・極楽寺</td></tr>
    <tr><td>旭市</td><td><code>289-05</code><span class="search-alias">28905</span></td><td>15</td><td>さくら台・南堀之内</td></tr>
    <tr><td>旭市</td><td><code>289-25</code><span class="search-alias">28925</span></td><td>22</td><td>江ケ崎（その他）・琴田（その他）</td></tr>
    <tr><td>旭市</td><td><code>289-26</code><span class="search-alias">28926</span></td><td>13</td><td>琴田（８５〜１６０、１３８６〜１８１５、２５９３〜２８２０、３５９８〜３６１４番地）・江ケ崎（１２〜２２、１２７〜１４０、１７０９、１７２３−３、１７２８−４番地）</td></tr>
    <tr><td>旭市</td><td><code>289-27</code><span class="search-alias">28927</span></td><td>13</td><td>権田沼新田・上永井</td></tr>
    <tr><td>習志野市</td><td><code>275-00</code><span class="search-alias">27500</span></td><td>22</td><td>実籾本郷・東習志野</td></tr>
    <tr><td>柏市</td><td><code>270-14</code><span class="search-alias">27014</span></td><td>20</td><td>染井入新田・鷲野谷新田</td></tr>
    <tr><td>柏市</td><td><code>277-00</code><span class="search-alias">27700</span></td><td>57</td><td>柏堀之内新田・つくしが丘</td></tr>
    <tr><td>柏市</td><td><code>277-08</code><span class="search-alias">27708</span></td><td>53</td><td>青田新田飛地・柏インター南</td></tr>
    <tr><td>柏市</td><td><code>277-09</code><span class="search-alias">27709</span></td><td>17</td><td>しいの木台・藤ケ谷新田</td></tr>
    <tr><td>勝浦市</td><td><code>299-52</code><span class="search-alias">29952</span></td><td>52</td><td>大森上植野入会地・興津久保山台</td></tr>
    <tr><td>市原市</td><td><code>290-00</code><span class="search-alias">29000</span></td><td>62</td><td>草刈（その他）・国分寺台中央</td></tr>
    <tr><td>市原市</td><td><code>290-01</code><span class="search-alias">29001</span></td><td>28</td><td>草刈（１６５６〜１９９９）・ちはら台南</td></tr>
    <tr><td>市原市</td><td><code>290-02</code><span class="search-alias">29002</span></td><td>53</td><td>浅井小向・二日市場</td></tr>
    <tr><td>市原市</td><td><code>290-05</code><span class="search-alias">29005</span></td><td>53</td><td>田淵旧日竹・小谷田</td></tr>
    <tr><td>市原市</td><td><code>299-01</code><span class="search-alias">29901</span></td><td>27</td><td>姉崎海岸・青柳海岸</td></tr>
    <tr><td>流山市</td><td><code>270-01</code><span class="search-alias">27001</span></td><td>58</td><td>森のロジスティクスパーク・おおたかの森南</td></tr>
    <tr><td>八千代市</td><td><code>276-00</code><span class="search-alias">27600</span></td><td>43</td><td>大和田新田（高津団地）・大和田新田（その他）</td></tr>
    <tr><td>我孫子市</td><td><code>270-11</code><span class="search-alias">27011</span></td><td>65</td><td>布佐下新田・都部村新田</td></tr>
    <tr><td>鴨川市</td><td><code>296-00</code><span class="search-alias">29600</span></td><td>26</td><td>東元浜荻飛地・田原西</td></tr>
    <tr><td>鴨川市</td><td><code>296-01</code><span class="search-alias">29601</span></td><td>17</td><td>吉尾平塚・南小町</td></tr>
    <tr><td>鴨川市</td><td><code>296-02</code><span class="search-alias">29602</span></td><td>7</td><td>大山平塚・奈良林</td></tr>
    <tr><td>鴨川市</td><td><code>299-28</code><span class="search-alias">29928</span></td><td>22</td><td>江見内遠野・江見西真門</td></tr>
    <tr><td>鴨川市</td><td><code>299-55</code><span class="search-alias">29955</span></td><td>6</td><td>四方木・浜荻</td></tr>
    <tr><td>鎌ケ谷市</td><td><code>273-01</code><span class="search-alias">27301</span></td><td>32</td><td>道野辺本町・道野辺中央</td></tr>
    <tr><td>君津市</td><td><code>292-04</code><span class="search-alias">29204</span></td><td>28</td><td>久留里大和田・久留里大谷</td></tr>
    <tr><td>君津市</td><td><code>292-05</code><span class="search-alias">29205</span></td><td>23</td><td>大戸見旧名殿・黄和田畑</td></tr>
    <tr><td>君津市</td><td><code>292-11</code><span class="search-alias">29211</span></td><td>35</td><td>かずさ小糸・糠田飛地</td></tr>
    <tr><td>君津市</td><td><code>299-11</code><span class="search-alias">29911</span></td><td>54</td><td>大鷲新田・北久保</td></tr>
    <tr><td>富津市</td><td><code>293-00</code><span class="search-alias">29300</span></td><td>34</td><td>西大和田・千種新田</td></tr>
    <tr><td>富津市</td><td><code>299-16</code><span class="search-alias">29916</span></td><td>19</td><td>梨沢（その他）・桜井総稱鬼泪山</td></tr>
    <tr><td>富津市</td><td><code>299-17</code><span class="search-alias">29917</span></td><td>23</td><td>梨沢（東井戸堀）・東大和田</td></tr>
    <tr><td>富津市</td><td><code>299-18</code><span class="search-alias">29918</span></td><td>1</td><td>金谷</td></tr>
    <tr><td>浦安市</td><td><code>279-00</code><span class="search-alias">27900</span></td><td>20</td><td>鉄鋼通り・富士見</td></tr>
    <tr><td>四街道市</td><td><code>284-00</code><span class="search-alias">28400</span></td><td>36</td><td>さつきケ丘・下志津新田</td></tr>
    <tr><td>袖ケ浦市</td><td><code>299-02</code><span class="search-alias">29902</span></td><td>49</td><td>袖ケ浦駅前・坂戸市場</td></tr>
    <tr><td>八街市</td><td><code>289-11</code><span class="search-alias">28911</span></td><td>34</td><td>みどり台・希望ケ丘</td></tr>
    <tr><td>印西市</td><td><code>270-13</code><span class="search-alias">27013</span></td><td>52</td><td>浦部村新田・小林大門下</td></tr>
    <tr><td>印西市</td><td><code>270-16</code><span class="search-alias">27016</span></td><td>17</td><td>平賀学園台・つくりや台</td></tr>
    <tr><td>印西市</td><td><code>270-23</code><span class="search-alias">27023</span></td><td>27</td><td>安食卜杭・みどり台</td></tr>
    <tr><td>白井市</td><td><code>270-14</code><span class="search-alias">27014</span></td><td>30</td><td>けやき台・西白井</td></tr>
    <tr><td>富里市</td><td><code>286-02</code><span class="search-alias">28602</span></td><td>17</td><td>立沢新田・根木名</td></tr>
    <tr><td>南房総市</td><td><code>294-08</code><span class="search-alias">29408</span></td><td>19</td><td>海老敷・下滝田</td></tr>
    <tr><td>南房総市</td><td><code>295-00</code><span class="search-alias">29500</span></td><td>17</td><td>千倉町南朝夷・千倉町白間津</td></tr>
    <tr><td>南房総市</td><td><code>295-01</code><span class="search-alias">29501</span></td><td>4</td><td>白浜町滝口・白浜町乙浜</td></tr>
    <tr><td>南房総市</td><td><code>299-22</code><span class="search-alias">29922</span></td><td>18</td><td>平久里下・平久里中</td></tr>
    <tr><td>南房総市</td><td><code>299-24</code><span class="search-alias">29924</span></td><td>13</td><td>富浦町南無谷・富浦町多田良</td></tr>
    <tr><td>南房総市</td><td><code>299-25</code><span class="search-alias">29925</span></td><td>21</td><td>珠師ケ谷・丸山平塚</td></tr>
    <tr><td>南房総市</td><td><code>299-27</code><span class="search-alias">29927</span></td><td>19</td><td>和田町五十蔵・和田町上三原</td></tr>
    <tr><td>匝瑳市</td><td><code>289-21</code><span class="search-alias">28921</span></td><td>59</td><td>八日市場ホ・八日市場ハ</td></tr>
    <tr><td>匝瑳市</td><td><code>289-31</code><span class="search-alias">28931</span></td><td>6</td><td>野手・堀川</td></tr>
    <tr><td>香取市</td><td><code>287-00</code><span class="search-alias">28700</span></td><td>51</td><td>みずほ台・大倉丁子</td></tr>
    <tr><td>香取市</td><td><code>287-01</code><span class="search-alias">28701</span></td><td>7</td><td>西田部・苅毛</td></tr>
    <tr><td>香取市</td><td><code>287-08</code><span class="search-alias">28708</span></td><td>18</td><td>附洲新田・野間谷原</td></tr>
    <tr><td>香取市</td><td><code>289-03</code><span class="search-alias">28903</span></td><td>38</td><td>木内虫幡上小堀入会地大平・北原地新田</td></tr>
    <tr><td>香取市</td><td><code>289-04</code><span class="search-alias">28904</span></td><td>18</td><td>米野井・竹之内</td></tr>
    <tr><td>山武市</td><td><code>289-12</code><span class="search-alias">28912</span></td><td>20</td><td>板中新田・麻生新田</td></tr>
    <tr><td>山武市</td><td><code>289-13</code><span class="search-alias">28913</span></td><td>33</td><td>富田幸谷・真行寺</td></tr>
    <tr><td>山武市</td><td><code>289-15</code><span class="search-alias">28915</span></td><td>28</td><td>松尾町借毛本郷・松尾町富士見台</td></tr>
    <tr><td>山武市</td><td><code>289-18</code><span class="search-alias">28918</span></td><td>6</td><td>蓮沼ロ・蓮沼ホ</td></tr>
    <tr><td>いすみ市</td><td><code>298-00</code><span class="search-alias">29800</span></td><td>24</td><td>新田若山深堀入会地・大原最上台</td></tr>
    <tr><td>いすみ市</td><td><code>298-01</code><span class="search-alias">29801</span></td><td>24</td><td>国府台・八乙女</td></tr>
    <tr><td>いすみ市</td><td><code>299-45</code><span class="search-alias">29945</span></td><td>8</td><td>岬町和泉（その他）・岬町市野々</td></tr>
    <tr><td>いすみ市</td><td><code>299-46</code><span class="search-alias">29946</span></td><td>11</td><td>岬町和泉（４４００番以上）・岬町江場土</td></tr>
    <tr><td>大網白里市</td><td><code>299-32</code><span class="search-alias">29932</span></td><td>47</td><td>みどりが丘・季美の森南</td></tr>
    <tr><td>印旛郡酒々井町</td><td><code>285-09</code><span class="search-alias">28509</span></td><td>20</td><td>今倉新田・ふじき野</td></tr>
    <tr><td>印旛郡栄町</td><td><code>270-15</code><span class="search-alias">27015</span></td><td>33</td><td>安食卜杭新田・生板鍋子新田</td></tr>
    <tr><td>香取郡神崎町</td><td><code>289-01</code><span class="search-alias">28901</span></td><td>1</td><td></td></tr>
    <tr><td>香取郡神崎町</td><td><code>289-02</code><span class="search-alias">28902</span></td><td>18</td><td>四季の丘・十三間戸</td></tr>
    <tr><td>香取郡多古町</td><td><code>282-00</code><span class="search-alias">28200</span></td><td>1</td><td>一鍬田（成田国際空港内）</td></tr>
    <tr><td>香取郡多古町</td><td><code>289-22</code><span class="search-alias">28922</span></td><td>21</td><td>一鍬田（その他）・中村新田</td></tr>
    <tr><td>香取郡多古町</td><td><code>289-23</code><span class="search-alias">28923</span></td><td>18</td><td>東松崎・高津原</td></tr>
    <tr><td>香取郡東庄町</td><td><code>289-06</code><span class="search-alias">28906</span></td><td>26</td><td>東和田・窪野谷</td></tr>
    <tr><td>山武郡九十九里町</td><td><code>283-01</code><span class="search-alias">28301</span></td><td>15</td><td>真亀新田・田中荒生</td></tr>
    <tr><td>山武郡芝山町</td><td><code>282-00</code><span class="search-alias">28200</span></td><td>4</td><td>香山新田（成田国際空港内）・岩山（成田国際空港内）</td></tr>
    <tr><td>山武郡芝山町</td><td><code>289-16</code><span class="search-alias">28916</span></td><td>24</td><td>香山新田（その他）・大里（その他）</td></tr>
    <tr><td>山武郡横芝光町</td><td><code>289-17</code><span class="search-alias">28917</span></td><td>48</td><td>両国新田・鳥喰新田</td></tr>
    <tr><td>長生郡一宮町</td><td><code>299-43</code><span class="search-alias">29943</span></td><td>13</td><td>新地丙・船頭給</td></tr>
    <tr><td>長生郡睦沢町</td><td><code>299-44</code><span class="search-alias">29944</span></td><td>17</td><td>北山田寺崎新田・河須ケ谷</td></tr>
    <tr><td>長生郡長生村</td><td><code>299-43</code><span class="search-alias">29943</span></td><td>24</td><td>一松飛地甲・六ツ野飛地</td></tr>
    <tr><td>長生郡白子町</td><td><code>299-42</code><span class="search-alias">29942</span></td><td>15</td><td>南日当・北高根</td></tr>
    <tr><td>長生郡長柄町</td><td><code>297-02</code><span class="search-alias">29702</span></td><td>27</td><td>中野台・長柄山</td></tr>
    <tr><td>長生郡長南町</td><td><code>297-01</code><span class="search-alias">29701</span></td><td>34</td><td>下小野田・上小野田</td></tr>
    <tr><td>夷隅郡大多喜町</td><td><code>298-02</code><span class="search-alias">29802</span></td><td>59</td><td>上原西部田柳原入会・小内笛倉入会</td></tr>
    <tr><td>夷隅郡御宿町</td><td><code>299-51</code><span class="search-alias">29951</span></td><td>12</td><td>岩和田・高山田</td></tr>
    <tr><td>安房郡鋸南町</td><td><code>299-19</code><span class="search-alias">29919</span></td><td>9</td><td>市井原・大帷子</td></tr>
    <tr><td>安房郡鋸南町</td><td><code>299-21</code><span class="search-alias">29921</span></td><td>9</td><td>中佐久間・上佐久間</td></tr>
  </tbody>
</table>
</div>

### 東京都（62 个市区町村，186 个号段，4161 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>千代田区</td><td><code>100-00</code><span class="search-alias">10000</span></td><td>11</td><td>永田町（次のビルを除く）・霞が関（次のビルを除く）</td></tr>
    <tr><td>千代田区</td><td><code>100-60</code><span class="search-alias">10060</span></td><td>37</td><td>霞が関霞が関ビル</td></tr>
    <tr><td>千代田区</td><td><code>100-61</code><span class="search-alias">10061</span></td><td>45</td><td>永田町山王パークタワー</td></tr>
    <tr><td>千代田区</td><td><code>100-62</code><span class="search-alias">10062</span></td><td>32</td><td>丸の内パシフィックセンチュリープレイス丸の内</td></tr>
    <tr><td>千代田区</td><td><code>100-63</code><span class="search-alias">10063</span></td><td>38</td><td>丸の内丸の内ビルディング</td></tr>
    <tr><td>千代田区</td><td><code>100-64</code><span class="search-alias">10064</span></td><td>34</td><td>丸の内東京ビルディング</td></tr>
    <tr><td>千代田区</td><td><code>100-65</code><span class="search-alias">10065</span></td><td>39</td><td>丸の内新丸の内ビルディング</td></tr>
    <tr><td>千代田区</td><td><code>100-66</code><span class="search-alias">10066</span></td><td>43</td><td>丸の内グラントウキョウサウスタワー</td></tr>
    <tr><td>千代田区</td><td><code>100-67</code><span class="search-alias">10067</span></td><td>44</td><td>丸の内グラントウキョウノースタワー</td></tr>
    <tr><td>千代田区</td><td><code>100-68</code><span class="search-alias">10068</span></td><td>38</td><td>大手町ＪＡビル</td></tr>
    <tr><td>千代田区</td><td><code>100-69</code><span class="search-alias">10069</span></td><td>35</td><td>丸の内丸の内パークビルディング</td></tr>
    <tr><td>千代田区</td><td><code>100-70</code><span class="search-alias">10070</span></td><td>39</td><td>丸の内ＪＰタワー</td></tr>
    <tr><td>千代田区</td><td><code>101-00</code><span class="search-alias">10100</span></td><td>35</td><td>神田佐久間河岸・神田東紺屋町</td></tr>
    <tr><td>千代田区</td><td><code>102-00</code><span class="search-alias">10200</span></td><td>15</td><td>北の丸公園・紀尾井町</td></tr>
    <tr><td>中央区</td><td><code>103-00</code><span class="search-alias">10300</span></td><td>23</td><td>日本橋（次のビルを除く）・日本橋大伝馬町</td></tr>
    <tr><td>中央区</td><td><code>103-60</code><span class="search-alias">10360</span></td><td>36</td><td>日本橋東京日本橋タワー</td></tr>
    <tr><td>中央区</td><td><code>103-61</code><span class="search-alias">10361</span></td><td>33</td><td>日本橋日本橋高島屋三井ビルディング</td></tr>
    <tr><td>中央区</td><td><code>104-00</code><span class="search-alias">10400</span></td><td>16</td><td>晴海（次のビルを除く）・浜離宮庭園</td></tr>
    <tr><td>中央区</td><td><code>104-60</code><span class="search-alias">10460</span></td><td>45</td><td>晴海オフィスタワーＸ</td></tr>
    <tr><td>中央区</td><td><code>104-61</code><span class="search-alias">10461</span></td><td>40</td><td>晴海オフィスタワーＹ</td></tr>
    <tr><td>中央区</td><td><code>104-62</code><span class="search-alias">10462</span></td><td>34</td><td>晴海オフィスタワーＺ</td></tr>
    <tr><td>港区</td><td><code>105-00</code><span class="search-alias">10500</span></td><td>12</td><td>浜松町（次のビルを除く）・東新橋（次のビルを除く）</td></tr>
    <tr><td>港区</td><td><code>105-51</code><span class="search-alias">10551</span></td><td>39</td><td>浜松町世界貿易センタービルディング南館</td></tr>
    <tr><td>港区</td><td><code>105-55</code><span class="search-alias">10555</span></td><td>46</td><td>虎ノ門虎ノ門ヒルズステーションタワー</td></tr>
    <tr><td>港区</td><td><code>105-60</code><span class="search-alias">10560</span></td><td>38</td><td>虎ノ門城山トラストタワー</td></tr>
    <tr><td>港区</td><td><code>105-62</code><span class="search-alias">10562</span></td><td>43</td><td>愛宕愛宕グリーンヒルズＭＯＲＩタワー</td></tr>
    <tr><td>港区</td><td><code>105-63</code><span class="search-alias">10563</span></td><td>37</td><td>虎ノ門虎ノ門ヒルズ森タワー</td></tr>
    <tr><td>港区</td><td><code>105-64</code><span class="search-alias">10564</span></td><td>37</td><td>虎ノ門虎ノ門ヒルズビジネスタワー</td></tr>
    <tr><td>港区</td><td><code>105-69</code><span class="search-alias">10569</span></td><td>31</td><td>虎ノ門神谷町トラストタワー</td></tr>
    <tr><td>港区</td><td><code>105-70</code><span class="search-alias">10570</span></td><td>48</td><td>東新橋電通本社ビル</td></tr>
    <tr><td>港区</td><td><code>105-71</code><span class="search-alias">10571</span></td><td>44</td><td>東新橋汐留シティセンター</td></tr>
    <tr><td>港区</td><td><code>105-72</code><span class="search-alias">10572</span></td><td>35</td><td>東新橋汐留メディアタワー</td></tr>
    <tr><td>港区</td><td><code>105-73</code><span class="search-alias">10573</span></td><td>38</td><td>東新橋東京汐留ビルディング</td></tr>
    <tr><td>港区</td><td><code>105-74</code><span class="search-alias">10574</span></td><td>33</td><td>東新橋日本テレビタワー</td></tr>
    <tr><td>港区</td><td><code>105-75</code><span class="search-alias">10575</span></td><td>40</td><td>海岸東京ポートシティ竹芝オフィスタワー</td></tr>
    <tr><td>港区</td><td><code>106-00</code><span class="search-alias">10600</span></td><td>9</td><td>六本木（次のビルを除く）・麻布永坂町</td></tr>
    <tr><td>港区</td><td><code>106-60</code><span class="search-alias">10660</span></td><td>46</td><td>六本木泉ガーデンタワー</td></tr>
    <tr><td>港区</td><td><code>106-61</code><span class="search-alias">10661</span></td><td>55</td><td>六本木六本木ヒルズ森タワー</td></tr>
    <tr><td>港区</td><td><code>106-62</code><span class="search-alias">10662</span></td><td>44</td><td>六本木住友不動産六本木グランドタワー</td></tr>
    <tr><td>港区</td><td><code>107-00</code><span class="search-alias">10700</span></td><td>4</td><td>赤坂（次のビルを除く）・元赤坂</td></tr>
    <tr><td>港区</td><td><code>107-60</code><span class="search-alias">10760</span></td><td>38</td><td>赤坂赤坂アークヒルズ・アーク森ビル</td></tr>
    <tr><td>港区</td><td><code>107-61</code><span class="search-alias">10761</span></td><td>31</td><td>赤坂赤坂パークビル</td></tr>
    <tr><td>港区</td><td><code>107-62</code><span class="search-alias">10762</span></td><td>46</td><td>赤坂ミッドタウン・タワー</td></tr>
    <tr><td>港区</td><td><code>107-63</code><span class="search-alias">10763</span></td><td>40</td><td>赤坂赤坂Ｂｉｚタワー</td></tr>
    <tr><td>港区</td><td><code>107-64</code><span class="search-alias">10764</span></td><td>37</td><td>赤坂赤坂トラストタワー</td></tr>
    <tr><td>港区</td><td><code>108-00</code><span class="search-alias">10800</span></td><td>8</td><td>港南（次のビルを除く）・三田（次のビルを除く）</td></tr>
    <tr><td>港区</td><td><code>108-60</code><span class="search-alias">10860</span></td><td>33</td><td>港南品川インターシティＡ棟</td></tr>
    <tr><td>港区</td><td><code>108-61</code><span class="search-alias">10861</span></td><td>32</td><td>港南品川インターシティＢ棟</td></tr>
    <tr><td>港区</td><td><code>108-62</code><span class="search-alias">10862</span></td><td>32</td><td>港南品川インターシティＣ棟</td></tr>
    <tr><td>港区</td><td><code>108-63</code><span class="search-alias">10863</span></td><td>31</td><td>三田住友不動産東京三田サウスタワー</td></tr>
    <tr><td>港区</td><td><code>135-00</code><span class="search-alias">13500</span></td><td>1</td><td>台場</td></tr>
    <tr><td>新宿区</td><td><code>160-00</code><span class="search-alias">16000</span></td><td>20</td><td>西新宿（次のビルを除く）・四谷本塩町</td></tr>
    <tr><td>新宿区</td><td><code>160-61</code><span class="search-alias">16061</span></td><td>40</td><td>西新宿住友不動産新宿グランドタワー</td></tr>
    <tr><td>新宿区</td><td><code>161-00</code><span class="search-alias">16100</span></td><td>5</td><td>上落合・下落合</td></tr>
    <tr><td>新宿区</td><td><code>162-00</code><span class="search-alias">16200</span></td><td>18</td><td>西早稲田（２丁目１番１〜２３号、２番）・戸山（その他）</td></tr>
    <tr><td>新宿区</td><td><code>162-08</code><span class="search-alias">16208</span></td><td>47</td><td>市谷船河原町・市谷長延寺町</td></tr>
    <tr><td>新宿区</td><td><code>163-02</code><span class="search-alias">16302</span></td><td>53</td><td>西新宿新宿住友ビル</td></tr>
    <tr><td>新宿区</td><td><code>163-04</code><span class="search-alias">16304</span></td><td>56</td><td>西新宿新宿三井ビル</td></tr>
    <tr><td>新宿区</td><td><code>163-05</code><span class="search-alias">16305</span></td><td>51</td><td>西新宿新宿野村ビル</td></tr>
    <tr><td>新宿区</td><td><code>163-06</code><span class="search-alias">16306</span></td><td>55</td><td>西新宿新宿センタービル</td></tr>
    <tr><td>新宿区</td><td><code>163-07</code><span class="search-alias">16307</span></td><td>27</td><td>西新宿新宿第一生命ビルディング</td></tr>
    <tr><td>新宿区</td><td><code>163-08</code><span class="search-alias">16308</span></td><td>31</td><td>西新宿新宿ＮＳビル</td></tr>
    <tr><td>新宿区</td><td><code>163-09</code><span class="search-alias">16309</span></td><td>31</td><td>西新宿新宿モノリス</td></tr>
    <tr><td>新宿区</td><td><code>163-10</code><span class="search-alias">16310</span></td><td>53</td><td>西新宿新宿パークタワー</td></tr>
    <tr><td>新宿区</td><td><code>163-11</code><span class="search-alias">16311</span></td><td>31</td><td>西新宿新宿スクエアタワー</td></tr>
    <tr><td>新宿区</td><td><code>163-13</code><span class="search-alias">16313</span></td><td>45</td><td>西新宿新宿アイランドタワー</td></tr>
    <tr><td>新宿区</td><td><code>163-14</code><span class="search-alias">16314</span></td><td>55</td><td>西新宿東京オペラシティ</td></tr>
    <tr><td>新宿区</td><td><code>163-15</code><span class="search-alias">16315</span></td><td>32</td><td>西新宿新宿エルタワー</td></tr>
    <tr><td>新宿区</td><td><code>163-60</code><span class="search-alias">16360</span></td><td>39</td><td>西新宿住友不動産新宿オークタワー</td></tr>
    <tr><td>新宿区</td><td><code>169-00</code><span class="search-alias">16900</span></td><td>7</td><td>戸山（３丁目１８・２１番）・西早稲田（その他）</td></tr>
    <tr><td>文京区</td><td><code>112-00</code><span class="search-alias">11200</span></td><td>12</td><td>小日向・目白台</td></tr>
    <tr><td>文京区</td><td><code>113-00</code><span class="search-alias">11300</span></td><td>9</td><td>千駄木・本駒込</td></tr>
    <tr><td>台東区</td><td><code>110-00</code><span class="search-alias">11000</span></td><td>15</td><td>上野桜木・上野公園</td></tr>
    <tr><td>台東区</td><td><code>111-00</code><span class="search-alias">11100</span></td><td>20</td><td>日本堤・元浅草</td></tr>
    <tr><td>墨田区</td><td><code>130-00</code><span class="search-alias">13000</span></td><td>17</td><td>東駒形・吾妻橋</td></tr>
    <tr><td>墨田区</td><td><code>131-00</code><span class="search-alias">13100</span></td><td>10</td><td>東墨田・東向島</td></tr>
    <tr><td>江東区</td><td><code>135-00</code><span class="search-alias">13500</span></td><td>39</td><td>豊洲（次のビルを除く）・中央防波堤</td></tr>
    <tr><td>江東区</td><td><code>135-60</code><span class="search-alias">13560</span></td><td>38</td><td>豊洲豊洲センタービル</td></tr>
    <tr><td>江東区</td><td><code>136-00</code><span class="search-alias">13600</span></td><td>9</td><td>夢の島・新木場</td></tr>
    <tr><td>品川区</td><td><code>135-00</code><span class="search-alias">13500</span></td><td>1</td><td>東八潮</td></tr>
    <tr><td>品川区</td><td><code>140-00</code><span class="search-alias">14000</span></td><td>11</td><td>東品川・南品川</td></tr>
    <tr><td>品川区</td><td><code>141-00</code><span class="search-alias">14100</span></td><td>6</td><td>大崎（次のビルを除く）・北品川（５、６丁目）</td></tr>
    <tr><td>品川区</td><td><code>141-60</code><span class="search-alias">14160</span></td><td>31</td><td>大崎ＴｈｉｎｋＰａｒｋＴｏｗｅｒ</td></tr>
    <tr><td>品川区</td><td><code>142-00</code><span class="search-alias">14200</span></td><td>11</td><td>旗の台・東中延</td></tr>
    <tr><td>目黒区</td><td><code>152-00</code><span class="search-alias">15200</span></td><td>16</td><td>自由が丘・目黒本町</td></tr>
    <tr><td>目黒区</td><td><code>153-00</code><span class="search-alias">15300</span></td><td>12</td><td>中目黒・下目黒</td></tr>
    <tr><td>大田区</td><td><code>135-00</code><span class="search-alias">13500</span></td><td>1</td><td>令和島</td></tr>
    <tr><td>大田区</td><td><code>143-00</code><span class="search-alias">14300</span></td><td>20</td><td>ふるさとの浜辺公園・平和の森公園</td></tr>
    <tr><td>大田区</td><td><code>144-00</code><span class="search-alias">14400</span></td><td>19</td><td>蒲田本町・羽田旭町</td></tr>
    <tr><td>大田区</td><td><code>145-00</code><span class="search-alias">14500</span></td><td>13</td><td>田園調布本町・雪谷大塚町</td></tr>
    <tr><td>大田区</td><td><code>146-00</code><span class="search-alias">14600</span></td><td>10</td><td>南久が原・下丸子</td></tr>
    <tr><td>世田谷区</td><td><code>154-00</code><span class="search-alias">15400</span></td><td>17</td><td>駒沢公園・三軒茶屋</td></tr>
    <tr><td>世田谷区</td><td><code>155-00</code><span class="search-alias">15500</span></td><td>3</td><td>代沢・北沢</td></tr>
    <tr><td>世田谷区</td><td><code>156-00</code><span class="search-alias">15600</span></td><td>12</td><td>八幡山・桜上水</td></tr>
    <tr><td>世田谷区</td><td><code>157-00</code><span class="search-alias">15700</span></td><td>15</td><td>上祖師谷・宇奈根</td></tr>
    <tr><td>世田谷区</td><td><code>158-00</code><span class="search-alias">15800</span></td><td>15</td><td>玉川田園調布・東玉川</td></tr>
    <tr><td>渋谷区</td><td><code>150-00</code><span class="search-alias">15000</span></td><td>21</td><td>桜丘町（次のビルを除く）・恵比寿（次のビルを除く）</td></tr>
    <tr><td>渋谷区</td><td><code>150-60</code><span class="search-alias">15060</span></td><td>40</td><td>恵比寿恵比寿ガーデンプレイス</td></tr>
    <tr><td>渋谷区</td><td><code>150-61</code><span class="search-alias">15061</span></td><td>48</td><td>渋谷渋谷スクランブルスクエア</td></tr>
    <tr><td>渋谷区</td><td><code>150-62</code><span class="search-alias">15062</span></td><td>34</td><td>桜丘町渋谷サクラステージＳＨＩＢＵＹＡサイドＳＨＩＢＵＹＡタワー</td></tr>
    <tr><td>渋谷区</td><td><code>151-00</code><span class="search-alias">15100</span></td><td>12</td><td>代々木神園町・元代々木町</td></tr>
    <tr><td>中野区</td><td><code>164-00</code><span class="search-alias">16400</span></td><td>8</td><td>上高田・東中野</td></tr>
    <tr><td>中野区</td><td><code>165-00</code><span class="search-alias">16500</span></td><td>12</td><td>江原町・上鷺宮</td></tr>
    <tr><td>杉並区</td><td><code>166-00</code><span class="search-alias">16600</span></td><td>11</td><td>高円寺北・高円寺南</td></tr>
    <tr><td>杉並区</td><td><code>167-00</code><span class="search-alias">16700</span></td><td>15</td><td>下井草・上井草</td></tr>
    <tr><td>杉並区</td><td><code>168-00</code><span class="search-alias">16800</span></td><td>11</td><td>下高井戸・高井戸東</td></tr>
    <tr><td>豊島区</td><td><code>170-00</code><span class="search-alias">17000</span></td><td>10</td><td>東池袋（次のビルを除く）・池袋本町</td></tr>
    <tr><td>豊島区</td><td><code>170-60</code><span class="search-alias">17060</span></td><td>61</td><td>東池袋サンシャイン６０</td></tr>
    <tr><td>豊島区</td><td><code>171-00</code><span class="search-alias">17100</span></td><td>12</td><td>雑司が谷・西池袋</td></tr>
    <tr><td>北区</td><td><code>114-00</code><span class="search-alias">11400</span></td><td>20</td><td>田端新町・十条仲原</td></tr>
    <tr><td>北区</td><td><code>115-00</code><span class="search-alias">11500</span></td><td>11</td><td>赤羽北・桐ケ丘</td></tr>
    <tr><td>荒川区</td><td><code>116-00</code><span class="search-alias">11600</span></td><td>8</td><td>西日暮里・東日暮里</td></tr>
    <tr><td>板橋区</td><td><code>173-00</code><span class="search-alias">17300</span></td><td>25</td><td>大谷口上町・大山金井町</td></tr>
    <tr><td>板橋区</td><td><code>174-00</code><span class="search-alias">17400</span></td><td>24</td><td>富士見町・南常盤台</td></tr>
    <tr><td>板橋区</td><td><code>175-00</code><span class="search-alias">17500</span></td><td>10</td><td>赤塚新町・高島平</td></tr>
    <tr><td>練馬区</td><td><code>176-00</code><span class="search-alias">17600</span></td><td>16</td><td>中村南・豊玉南</td></tr>
    <tr><td>練馬区</td><td><code>177-00</code><span class="search-alias">17700</span></td><td>14</td><td>上石神井南町・下石神井</td></tr>
    <tr><td>練馬区</td><td><code>178-00</code><span class="search-alias">17800</span></td><td>6</td><td>大泉学園町・西大泉町</td></tr>
    <tr><td>練馬区</td><td><code>179-00</code><span class="search-alias">17900</span></td><td>11</td><td>土支田・光が丘</td></tr>
    <tr><td>足立区</td><td><code>120-00</code><span class="search-alias">12000</span></td><td>33</td><td>中央本町（１、２丁目）・千住橋戸町</td></tr>
    <tr><td>足立区</td><td><code>121-00</code><span class="search-alias">12100</span></td><td>19</td><td>北加平町・東六月町</td></tr>
    <tr><td>足立区</td><td><code>121-08</code><span class="search-alias">12108</span></td><td>18</td><td>古千谷本町・西伊興町</td></tr>
    <tr><td>足立区</td><td><code>123-08</code><span class="search-alias">12308</span></td><td>21</td><td>西新井本町・西新井栄町</td></tr>
    <tr><td>葛飾区</td><td><code>124-00</code><span class="search-alias">12400</span></td><td>16</td><td>西亀有（１、２丁目）・東新小岩</td></tr>
    <tr><td>葛飾区</td><td><code>125-00</code><span class="search-alias">12500</span></td><td>16</td><td>西亀有（３、４丁目）・金町浄水場</td></tr>
    <tr><td>江戸川区</td><td><code>132-00</code><span class="search-alias">13200</span></td><td>18</td><td>江戸川（１〜３丁目、４丁目１〜１４番）・西瑞江（３丁目、４丁目３〜９番）</td></tr>
    <tr><td>江戸川区</td><td><code>133-00</code><span class="search-alias">13300</span></td><td>20</td><td>南篠崎町・下篠崎町</td></tr>
    <tr><td>江戸川区</td><td><code>134-00</code><span class="search-alias">13400</span></td><td>14</td><td>西瑞江（４丁目１〜２番・１０〜２７番、５丁目）・春江町（４、５丁目）</td></tr>
    <tr><td>八王子市</td><td><code>192-00</code><span class="search-alias">19200</span></td><td>49</td><td>元本郷町・久保山町</td></tr>
    <tr><td>八王子市</td><td><code>192-01</code><span class="search-alias">19201</span></td><td>6</td><td>下恩方町・西寺方町</td></tr>
    <tr><td>八王子市</td><td><code>192-03</code><span class="search-alias">19203</span></td><td>14</td><td>上柚木・南陽台</td></tr>
    <tr><td>八王子市</td><td><code>192-09</code><span class="search-alias">19209</span></td><td>14</td><td>みなみ野・宇津貫町</td></tr>
    <tr><td>八王子市</td><td><code>193-08</code><span class="search-alias">19308</span></td><td>28</td><td>上壱分方町・元八王子町</td></tr>
    <tr><td>八王子市</td><td><code>193-09</code><span class="search-alias">19309</span></td><td>9</td><td>小比企町・山田町</td></tr>
    <tr><td>立川市</td><td><code>190-00</code><span class="search-alias">19000</span></td><td>17</td><td>富士見町・砂川町</td></tr>
    <tr><td>武蔵野市</td><td><code>180-00</code><span class="search-alias">18000</span></td><td>14</td><td>吉祥寺北町・吉祥寺本町</td></tr>
    <tr><td>三鷹市</td><td><code>181-00</code><span class="search-alias">18100</span></td><td>12</td><td>下連雀・上連雀</td></tr>
    <tr><td>青梅市</td><td><code>198-00</code><span class="search-alias">19800</span></td><td>40</td><td>千ケ瀬町・天ケ瀬町</td></tr>
    <tr><td>青梅市</td><td><code>198-01</code><span class="search-alias">19801</span></td><td>5</td><td>御岳本町・二俣尾</td></tr>
    <tr><td>府中市</td><td><code>183-00</code><span class="search-alias">18300</span></td><td>39</td><td>清水が丘・西原町</td></tr>
    <tr><td>昭島市</td><td><code>196-00</code><span class="search-alias">19600</span></td><td>21</td><td>もくせいの杜・つつじが丘</td></tr>
    <tr><td>調布市</td><td><code>182-00</code><span class="search-alias">18200</span></td><td>27</td><td>西つつじケ丘・東つつじケ丘</td></tr>
    <tr><td>町田市</td><td><code>194-00</code><span class="search-alias">19400</span></td><td>29</td><td>藤の台（１、２丁目）・南つくし野</td></tr>
    <tr><td>町田市</td><td><code>194-02</code><span class="search-alias">19402</span></td><td>9</td><td>小山田桜台・上小山田町</td></tr>
    <tr><td>町田市</td><td><code>195-00</code><span class="search-alias">19500</span></td><td>18</td><td>野津田町・真光寺町</td></tr>
    <tr><td>小金井市</td><td><code>184-00</code><span class="search-alias">18400</span></td><td>11</td><td>貫井南町・貫井北町</td></tr>
    <tr><td>小平市</td><td><code>187-00</code><span class="search-alias">18700</span></td><td>23</td><td>花小金井南町・学園西町</td></tr>
    <tr><td>日野市</td><td><code>191-00</code><span class="search-alias">19100</span></td><td>31</td><td>豊田（大字）・川辺堀之内</td></tr>
    <tr><td>東村山市</td><td><code>189-00</code><span class="search-alias">18900</span></td><td>14</td><td>久米川町・多摩湖町</td></tr>
    <tr><td>国分寺市</td><td><code>185-00</code><span class="search-alias">18500</span></td><td>20</td><td>東恋ケ窪・西恋ケ窪</td></tr>
    <tr><td>国立市</td><td><code>186-00</code><span class="search-alias">18600</span></td><td>11</td><td>富士見台・矢川</td></tr>
    <tr><td>福生市</td><td><code>197-00</code><span class="search-alias">19700</span></td><td>14</td><td>横田基地内・福生二宮</td></tr>
    <tr><td>狛江市</td><td><code>201-00</code><span class="search-alias">20100</span></td><td>12</td><td>和泉本町・岩戸北</td></tr>
    <tr><td>東大和市</td><td><code>207-00</code><span class="search-alias">20700</span></td><td>18</td><td>多摩湖・桜が丘</td></tr>
    <tr><td>清瀬市</td><td><code>204-00</code><span class="search-alias">20400</span></td><td>12</td><td>旭が丘・上清戸</td></tr>
    <tr><td>東久留米市</td><td><code>203-00</code><span class="search-alias">20300</span></td><td>24</td><td>ひばりが丘団地・上の原</td></tr>
    <tr><td>武蔵村山市</td><td><code>208-00</code><span class="search-alias">20800</span></td><td>16</td><td>三ツ木（大字）・三ツ木</td></tr>
    <tr><td>多摩市</td><td><code>206-00</code><span class="search-alias">20600</span></td><td>23</td><td>一ノ宮・連光寺</td></tr>
    <tr><td>稲城市</td><td><code>206-00</code><span class="search-alias">20600</span></td><td>1</td><td></td></tr>
    <tr><td>稲城市</td><td><code>206-08</code><span class="search-alias">20608</span></td><td>10</td><td>向陽台・東長沼</td></tr>
    <tr><td>羽村市</td><td><code>205-00</code><span class="search-alias">20500</span></td><td>15</td><td>富士見平・神明台</td></tr>
    <tr><td>あきる野市</td><td><code>190-01</code><span class="search-alias">19001</span></td><td>20</td><td>五日市・小中野</td></tr>
    <tr><td>あきる野市</td><td><code>197-08</code><span class="search-alias">19708</span></td><td>22</td><td>下代継・原小宮</td></tr>
    <tr><td>西東京市</td><td><code>188-00</code><span class="search-alias">18800</span></td><td>8</td><td>芝久保町・西原町</td></tr>
    <tr><td>西東京市</td><td><code>202-00</code><span class="search-alias">20200</span></td><td>15</td><td>ひばりが丘北・ひばりが丘</td></tr>
    <tr><td>西多摩郡瑞穂町</td><td><code>190-12</code><span class="search-alias">19012</span></td><td>17</td><td>箱根ケ崎東松原・箱根ケ崎西松原</td></tr>
    <tr><td>西多摩郡日の出町</td><td><code>190-01</code><span class="search-alias">19001</span></td><td>3</td><td>大久野・平井</td></tr>
    <tr><td>西多摩郡檜原村</td><td><code>190-02</code><span class="search-alias">19002</span></td><td>13</td><td>下元郷・上元郷</td></tr>
    <tr><td>西多摩郡奥多摩町</td><td><code>198-00</code><span class="search-alias">19800</span></td><td>1</td><td></td></tr>
    <tr><td>西多摩郡奥多摩町</td><td><code>198-01</code><span class="search-alias">19801</span></td><td>7</td><td>大丹波・丹三郎</td></tr>
    <tr><td>西多摩郡奥多摩町</td><td><code>198-02</code><span class="search-alias">19802</span></td><td>8</td><td>留浦・日原</td></tr>
    <tr><td>大島町</td><td><code>100-01</code><span class="search-alias">10001</span></td><td>5</td><td>野増・泉津</td></tr>
    <tr><td>大島町</td><td><code>100-02</code><span class="search-alias">10002</span></td><td>2</td><td>波浮港・差木地</td></tr>
    <tr><td>利島村</td><td><code>100-03</code><span class="search-alias">10003</span></td><td>1</td><td>利島村一円</td></tr>
    <tr><td>新島村</td><td><code>100-04</code><span class="search-alias">10004</span></td><td>3</td><td>本村・若郷</td></tr>
    <tr><td>新島村</td><td><code>100-05</code><span class="search-alias">10005</span></td><td>1</td><td>式根島</td></tr>
    <tr><td>神津島村</td><td><code>100-06</code><span class="search-alias">10006</span></td><td>1</td><td>神津島村一円</td></tr>
    <tr><td>三宅島三宅村</td><td><code>100-11</code><span class="search-alias">10011</span></td><td>4</td><td>伊ケ谷・神着</td></tr>
    <tr><td>三宅島三宅村</td><td><code>100-12</code><span class="search-alias">10012</span></td><td>3</td><td>坪田・雄山</td></tr>
    <tr><td>御蔵島村</td><td><code>100-13</code><span class="search-alias">10013</span></td><td>1</td><td>御蔵島村一円</td></tr>
    <tr><td>八丈島八丈町</td><td><code>100-14</code><span class="search-alias">10014</span></td><td>2</td><td>大賀郷</td></tr>
    <tr><td>八丈島八丈町</td><td><code>100-15</code><span class="search-alias">10015</span></td><td>1</td><td>三根</td></tr>
    <tr><td>八丈島八丈町</td><td><code>100-16</code><span class="search-alias">10016</span></td><td>3</td><td>中之郷・末吉</td></tr>
    <tr><td>青ヶ島村</td><td><code>100-17</code><span class="search-alias">10017</span></td><td>1</td><td>青ヶ島村一円</td></tr>
    <tr><td>小笠原村</td><td><code>100-21</code><span class="search-alias">10021</span></td><td>2</td><td>父島</td></tr>
    <tr><td>小笠原村</td><td><code>100-22</code><span class="search-alias">10022</span></td><td>1</td><td>母島</td></tr>
  </tbody>
</table>
</div>

### 神奈川県（58 个市区町村，96 个号段，2299 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>横浜市鶴見区</td><td><code>230-00</code><span class="search-alias">23000</span></td><td>52</td><td>市場富士見町・三ツ池公園</td></tr>
    <tr><td>横浜市神奈川区</td><td><code>221-00</code><span class="search-alias">22100</span></td><td>46</td><td>神奈川本町・神之木町</td></tr>
    <tr><td>横浜市神奈川区</td><td><code>221-08</code><span class="search-alias">22108</span></td><td>33</td><td>三ツ沢中町・三ツ沢下町</td></tr>
    <tr><td>横浜市西区</td><td><code>220-00</code><span class="search-alias">22000</span></td><td>37</td><td>みなとみらい（次のビルを除く）・南軽井沢</td></tr>
    <tr><td>横浜市西区</td><td><code>220-60</code><span class="search-alias">22060</span></td><td>36</td><td>みなとみらいクイーンズタワーＡ</td></tr>
    <tr><td>横浜市西区</td><td><code>220-61</code><span class="search-alias">22061</span></td><td>29</td><td>みなとみらいクイーンズタワーＢ</td></tr>
    <tr><td>横浜市西区</td><td><code>220-62</code><span class="search-alias">22062</span></td><td>22</td><td>みなとみらいクイーンズタワーＣ</td></tr>
    <tr><td>横浜市西区</td><td><code>220-81</code><span class="search-alias">22081</span></td><td>71</td><td>みなとみらいランドマークタワー</td></tr>
    <tr><td>横浜市中区</td><td><code>231-00</code><span class="search-alias">23100</span></td><td>53</td><td>福富町東通・福富町西通</td></tr>
    <tr><td>横浜市中区</td><td><code>231-08</code><span class="search-alias">23108</span></td><td>54</td><td>根岸加曽台・本牧十二天</td></tr>
    <tr><td>横浜市南区</td><td><code>232-00</code><span class="search-alias">23200</span></td><td>56</td><td>井土ケ谷上町・井土ケ谷下町</td></tr>
    <tr><td>横浜市保土ケ谷区</td><td><code>240-00</code><span class="search-alias">24000</span></td><td>44</td><td>保土ケ谷町・瀬戸ケ谷町</td></tr>
    <tr><td>横浜市磯子区</td><td><code>235-00</code><span class="search-alias">23500</span></td><td>33</td><td>新杉田町・氷取沢町</td></tr>
    <tr><td>横浜市金沢区</td><td><code>236-00</code><span class="search-alias">23600</span></td><td>45</td><td>釜利谷南・東朝比奈</td></tr>
    <tr><td>横浜市港北区</td><td><code>222-00</code><span class="search-alias">22200</span></td><td>20</td><td>篠原西町・大曽根台</td></tr>
    <tr><td>横浜市港北区</td><td><code>223-00</code><span class="search-alias">22300</span></td><td>15</td><td>北新横浜・日吉本町</td></tr>
    <tr><td>横浜市戸塚区</td><td><code>244-00</code><span class="search-alias">24400</span></td><td>5</td><td>鳥が丘・小雀町</td></tr>
    <tr><td>横浜市戸塚区</td><td><code>244-08</code><span class="search-alias">24408</span></td><td>13</td><td>上倉田町・上柏尾町</td></tr>
    <tr><td>横浜市戸塚区</td><td><code>245-00</code><span class="search-alias">24500</span></td><td>10</td><td>上矢部町・東俣野町</td></tr>
    <tr><td>横浜市港南区</td><td><code>233-00</code><span class="search-alias">23300</span></td><td>15</td><td>港南中央通・上大岡東</td></tr>
    <tr><td>横浜市港南区</td><td><code>234-00</code><span class="search-alias">23400</span></td><td>6</td><td>日野中央・野庭町</td></tr>
    <tr><td>横浜市旭区</td><td><code>241-00</code><span class="search-alias">24100</span></td><td>20</td><td>鶴ケ峰本町・上白根町</td></tr>
    <tr><td>横浜市旭区</td><td><code>241-08</code><span class="search-alias">24108</span></td><td>25</td><td>東希望が丘・中希望が丘</td></tr>
    <tr><td>横浜市緑区</td><td><code>226-00</code><span class="search-alias">22600</span></td><td>24</td><td>長津田みなみ台・十日市場町</td></tr>
    <tr><td>横浜市瀬谷区</td><td><code>246-00</code><span class="search-alias">24600</span></td><td>26</td><td>阿久和西・上瀬谷町</td></tr>
    <tr><td>横浜市栄区</td><td><code>244-08</code><span class="search-alias">24408</span></td><td>5</td><td>長尾台町・飯島町</td></tr>
    <tr><td>横浜市栄区</td><td><code>247-00</code><span class="search-alias">24700</span></td><td>28</td><td>小菅ケ谷町・鍛冶ケ谷町</td></tr>
    <tr><td>横浜市泉区</td><td><code>245-00</code><span class="search-alias">24500</span></td><td>23</td><td>和泉中央南・和泉中央北</td></tr>
    <tr><td>横浜市青葉区</td><td><code>225-00</code><span class="search-alias">22500</span></td><td>17</td><td>もみの木台・みすずが丘</td></tr>
    <tr><td>横浜市青葉区</td><td><code>227-00</code><span class="search-alias">22700</span></td><td>29</td><td>たちばな台・しらとり台</td></tr>
    <tr><td>横浜市都筑区</td><td><code>224-00</code><span class="search-alias">22400</span></td><td>47</td><td>すみれが丘・あゆみが丘</td></tr>
    <tr><td>川崎市川崎区</td><td><code>210-00</code><span class="search-alias">21000</span></td><td>19</td><td>駅前本町・堀之内町</td></tr>
    <tr><td>川崎市川崎区</td><td><code>210-08</code><span class="search-alias">21008</span></td><td>57</td><td>渡田山王町・渡田東町</td></tr>
    <tr><td>川崎市幸区</td><td><code>212-00</code><span class="search-alias">21200</span></td><td>32</td><td>小向東芝町・小向仲野町</td></tr>
    <tr><td>川崎市中原区</td><td><code>211-00</code><span class="search-alias">21100</span></td><td>42</td><td>上丸子山王町・上丸子天神町</td></tr>
    <tr><td>川崎市高津区</td><td><code>213-00</code><span class="search-alias">21300</span></td><td>25</td><td>千年新町・東野川</td></tr>
    <tr><td>川崎市多摩区</td><td><code>214-00</code><span class="search-alias">21400</span></td><td>25</td><td>登戸新町・菅野戸呂</td></tr>
    <tr><td>川崎市宮前区</td><td><code>216-00</code><span class="search-alias">21600</span></td><td>27</td><td>野川本町・神木本町</td></tr>
    <tr><td>川崎市麻生区</td><td><code>215-00</code><span class="search-alias">21500</span></td><td>29</td><td>千代ケ丘・東百合丘</td></tr>
    <tr><td>相模原市緑区</td><td><code>252-01</code><span class="search-alias">25201</span></td><td>51</td><td>寸沢嵐（その他）・寸沢嵐（新戸）</td></tr>
    <tr><td>相模原市中央区</td><td><code>252-02</code><span class="search-alias">25202</span></td><td>42</td><td>すすきの町・淵野辺本町</td></tr>
    <tr><td>相模原市南区</td><td><code>252-03</code><span class="search-alias">25203</span></td><td>32</td><td>相模台団地・相武台団地</td></tr>
    <tr><td>横須賀市</td><td><code>237-00</code><span class="search-alias">23700</span></td><td>17</td><td>田浦大作町・田浦泉町</td></tr>
    <tr><td>横須賀市</td><td><code>238-00</code><span class="search-alias">23800</span></td><td>44</td><td>不入斗町・楠ケ浦町</td></tr>
    <tr><td>横須賀市</td><td><code>238-03</code><span class="search-alias">23803</span></td><td>7</td><td>御幸浜・山科台</td></tr>
    <tr><td>横須賀市</td><td><code>239-08</code><span class="search-alias">23908</span></td><td>37</td><td>グリーンハイツ・ハイランド</td></tr>
    <tr><td>横須賀市</td><td><code>240-01</code><span class="search-alias">24001</span></td><td>8</td><td>湘南国際村・佐島の丘</td></tr>
    <tr><td>平塚市</td><td><code>254-00</code><span class="search-alias">25400</span></td><td>59</td><td>豊田平等寺・豊田打間木</td></tr>
    <tr><td>平塚市</td><td><code>254-08</code><span class="search-alias">25408</span></td><td>18</td><td>千石河岸・八重咲町</td></tr>
    <tr><td>平塚市</td><td><code>254-09</code><span class="search-alias">25409</span></td><td>11</td><td>日向岡・根坂間</td></tr>
    <tr><td>平塚市</td><td><code>259-12</code><span class="search-alias">25912</span></td><td>17</td><td>めぐみが丘・ふじみ野</td></tr>
    <tr><td>鎌倉市</td><td><code>247-00</code><span class="search-alias">24700</span></td><td>17</td><td>山ノ内・上町屋</td></tr>
    <tr><td>鎌倉市</td><td><code>248-00</code><span class="search-alias">24800</span></td><td>28</td><td>七里ガ浜東・稲村ガ崎</td></tr>
    <tr><td>藤沢市</td><td><code>251-00</code><span class="search-alias">25100</span></td><td>43</td><td>片瀬目白山・辻堂西海岸</td></tr>
    <tr><td>藤沢市</td><td><code>251-08</code><span class="search-alias">25108</span></td><td>9</td><td>善行団地・みその台</td></tr>
    <tr><td>藤沢市</td><td><code>252-08</code><span class="search-alias">25208</span></td><td>19</td><td>西俣野・桐原町</td></tr>
    <tr><td>小田原市</td><td><code>250-00</code><span class="search-alias">25000</span></td><td>32</td><td>水之尾・入生田</td></tr>
    <tr><td>小田原市</td><td><code>250-02</code><span class="search-alias">25002</span></td><td>16</td><td>曽我別所・曽我谷津</td></tr>
    <tr><td>小田原市</td><td><code>250-08</code><span class="search-alias">25008</span></td><td>22</td><td>清水新田・穴部新田</td></tr>
    <tr><td>小田原市</td><td><code>256-08</code><span class="search-alias">25608</span></td><td>15</td><td>小八幡・東ヶ丘</td></tr>
    <tr><td>茅ヶ崎市</td><td><code>253-00</code><span class="search-alias">25300</span></td><td>60</td><td>平太夫新田・ひばりが丘</td></tr>
    <tr><td>逗子市</td><td><code>249-00</code><span class="search-alias">24900</span></td><td>9</td><td>山の根・久木</td></tr>
    <tr><td>三浦市</td><td><code>238-01</code><span class="search-alias">23801</span></td><td>10</td><td>南下浦町上宮田・南下浦町毘沙門</td></tr>
    <tr><td>三浦市</td><td><code>238-02</code><span class="search-alias">23802</span></td><td>19</td><td>三崎町小網代・三崎町城ケ島</td></tr>
    <tr><td>秦野市</td><td><code>257-00</code><span class="search-alias">25700</span></td><td>46</td><td>ひばりケ丘・上今川町</td></tr>
    <tr><td>秦野市</td><td><code>259-13</code><span class="search-alias">25913</span></td><td>25</td><td>栃窪（その他）・沼代新町</td></tr>
    <tr><td>厚木市</td><td><code>243-00</code><span class="search-alias">24300</span></td><td>34</td><td>下津古久・愛甲東</td></tr>
    <tr><td>厚木市</td><td><code>243-01</code><span class="search-alias">24301</span></td><td>7</td><td>森の里紅葉台・森の里青山</td></tr>
    <tr><td>厚木市</td><td><code>243-02</code><span class="search-alias">24302</span></td><td>16</td><td>まつかげ台・みはる野</td></tr>
    <tr><td>厚木市</td><td><code>243-08</code><span class="search-alias">24308</span></td><td>14</td><td>猿ケ島・下依知</td></tr>
    <tr><td>大和市</td><td><code>242-00</code><span class="search-alias">24200</span></td><td>26</td><td>中央林間西・中央林間</td></tr>
    <tr><td>伊勢原市</td><td><code>259-11</code><span class="search-alias">25911</span></td><td>40</td><td>下糟屋東・下平間</td></tr>
    <tr><td>海老名市</td><td><code>243-04</code><span class="search-alias">24304</span></td><td>32</td><td>国分寺台・東柏ケ谷</td></tr>
    <tr><td>座間市</td><td><code>252-00</code><span class="search-alias">25200</span></td><td>20</td><td>ひばりが丘・相模が丘</td></tr>
    <tr><td>南足柄市</td><td><code>250-01</code><span class="search-alias">25001</span></td><td>28</td><td>和田河原・駒形新宿</td></tr>
    <tr><td>綾瀬市</td><td><code>252-11</code><span class="search-alias">25211</span></td><td>29</td><td>厚木航空基地・上土棚北</td></tr>
    <tr><td>三浦郡葉山町</td><td><code>240-01</code><span class="search-alias">24001</span></td><td>7</td><td>下山口・上山口</td></tr>
    <tr><td>高座郡寒川町</td><td><code>253-01</code><span class="search-alias">25301</span></td><td>11</td><td>一之宮・小動</td></tr>
    <tr><td>中郡大磯町</td><td><code>255-00</code><span class="search-alias">25500</span></td><td>6</td><td>東小磯・西小磯</td></tr>
    <tr><td>中郡大磯町</td><td><code>259-01</code><span class="search-alias">25901</span></td><td>9</td><td>国府新宿・国府本郷</td></tr>
    <tr><td>中郡二宮町</td><td><code>259-01</code><span class="search-alias">25901</span></td><td>10</td><td>富士見が丘・百合が丘</td></tr>
    <tr><td>足柄上郡中井町</td><td><code>259-01</code><span class="search-alias">25901</span></td><td>16</td><td>古怒田・半分形</td></tr>
    <tr><td>足柄上郡大井町</td><td><code>258-00</code><span class="search-alias">25800</span></td><td>11</td><td>大井中央・上大井</td></tr>
    <tr><td>足柄上郡松田町</td><td><code>258-00</code><span class="search-alias">25800</span></td><td>5</td><td>松田庶子・松田惣領</td></tr>
    <tr><td>足柄上郡山北町</td><td><code>258-01</code><span class="search-alias">25801</span></td><td>12</td><td>都夫良野・山市場</td></tr>
    <tr><td>足柄上郡山北町</td><td><code>258-02</code><span class="search-alias">25802</span></td><td>4</td><td>神尾田・中川</td></tr>
    <tr><td>足柄上郡開成町</td><td><code>258-00</code><span class="search-alias">25800</span></td><td>10</td><td>みなみ・吉田島</td></tr>
    <tr><td>足柄下郡箱根町</td><td><code>250-03</code><span class="search-alias">25003</span></td><td>5</td><td>湯本茶屋・須雲川</td></tr>
    <tr><td>足柄下郡箱根町</td><td><code>250-04</code><span class="search-alias">25004</span></td><td>8</td><td>小涌谷・宮ノ下</td></tr>
    <tr><td>足柄下郡箱根町</td><td><code>250-05</code><span class="search-alias">25005</span></td><td>4</td><td>芦之湯・元箱根</td></tr>
    <tr><td>足柄下郡箱根町</td><td><code>250-06</code><span class="search-alias">25006</span></td><td>1</td><td>仙石原</td></tr>
    <tr><td>足柄下郡真鶴町</td><td><code>259-02</code><span class="search-alias">25902</span></td><td>3</td><td>真鶴・岩</td></tr>
    <tr><td>足柄下郡湯河原町</td><td><code>259-03</code><span class="search-alias">25903</span></td><td>13</td><td>福浦鍛冶屋・吉浜福浦</td></tr>
    <tr><td>愛甲郡愛川町</td><td><code>243-03</code><span class="search-alias">24303</span></td><td>9</td><td>春日台・八菅山</td></tr>
    <tr><td>愛甲郡清川村</td><td><code>243-01</code><span class="search-alias">24301</span></td><td>3</td><td>煤ヶ谷（その他）・宮ヶ瀬</td></tr>
    <tr><td>愛甲郡清川村</td><td><code>257-00</code><span class="search-alias">25700</span></td><td>1</td><td>煤ヶ谷（丹沢山札掛）</td></tr>
  </tbody>
</table>
</div>

### 新潟県（37 个市区町村，214 个号段，5399 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>新潟市北区</td><td><code>950-00</code><span class="search-alias">95000</span></td><td>1</td><td></td></tr>
    <tr><td>新潟市北区</td><td><code>950-01</code><span class="search-alias">95001</span></td><td>1</td><td>細山</td></tr>
    <tr><td>新潟市北区</td><td><code>950-31</code><span class="search-alias">95031</span></td><td>24</td><td>太夫浜新町・松浜みなと</td></tr>
    <tr><td>新潟市北区</td><td><code>950-33</code><span class="search-alias">95033</span></td><td>67</td><td>長戸呂新田・かぶとやま</td></tr>
    <tr><td>新潟市東区</td><td><code>950-00</code><span class="search-alias">95000</span></td><td>49</td><td>河渡新町・河渡本町</td></tr>
    <tr><td>新潟市東区</td><td><code>950-01</code><span class="search-alias">95001</span></td><td>4</td><td>亀田中島・北山</td></tr>
    <tr><td>新潟市東区</td><td><code>950-08</code><span class="search-alias">95008</span></td><td>50</td><td>海老ケ瀬新町・はなみずき</td></tr>
    <tr><td>新潟市東区</td><td><code>950-09</code><span class="search-alias">95009</span></td><td>1</td><td>紫竹山</td></tr>
    <tr><td>新潟市中央区</td><td><code>950-00</code><span class="search-alias">95000</span></td><td>16</td><td>東万代町・沼垂西</td></tr>
    <tr><td>新潟市中央区</td><td><code>950-01</code><span class="search-alias">95001</span></td><td>2</td><td>亀田早通・鵜ノ子</td></tr>
    <tr><td>新潟市中央区</td><td><code>950-08</code><span class="search-alias">95008</span></td><td>4</td><td>西馬越・山木戸</td></tr>
    <tr><td>新潟市中央区</td><td><code>950-09</code><span class="search-alias">95009</span></td><td>57</td><td>鳥屋野南・東出来島</td></tr>
    <tr><td>新潟市中央区</td><td><code>950-11</code><span class="search-alias">95011</span></td><td>12</td><td>太右エ門新田・久蔵興野</td></tr>
    <tr><td>新潟市中央区</td><td><code>951-80</code><span class="search-alias">95180</span></td><td>72</td><td>礎町通上一ノ町・下大川前通</td></tr>
    <tr><td>新潟市中央区</td><td><code>951-81</code><span class="search-alias">95181</span></td><td>49</td><td>関屋下川原町・白山浦新町通</td></tr>
    <tr><td>新潟市江南区</td><td><code>950-00</code><span class="search-alias">95000</span></td><td>1</td><td></td></tr>
    <tr><td>新潟市江南区</td><td><code>950-01</code><span class="search-alias">95001</span></td><td>59</td><td>丸山ノ内善之丞組・亀田工業団地</td></tr>
    <tr><td>新潟市江南区</td><td><code>950-02</code><span class="search-alias">95002</span></td><td>17</td><td>木津工業団地・横越川根町</td></tr>
    <tr><td>新潟市江南区</td><td><code>950-03</code><span class="search-alias">95003</span></td><td>9</td><td>上和田・花ノ牧</td></tr>
    <tr><td>新潟市江南区</td><td><code>950-08</code><span class="search-alias">95008</span></td><td>2</td><td>中野山・粟山</td></tr>
    <tr><td>新潟市江南区</td><td><code>950-09</code><span class="search-alias">95009</span></td><td>4</td><td>長潟（番地）・清五郎</td></tr>
    <tr><td>新潟市江南区</td><td><code>950-11</code><span class="search-alias">95011</span></td><td>12</td><td>太右エ門新田・久蔵興野</td></tr>
    <tr><td>新潟市秋葉区</td><td><code>956-00</code><span class="search-alias">95600</span></td><td>41</td><td>新津四ツ興野・北上新田</td></tr>
    <tr><td>新潟市秋葉区</td><td><code>956-01</code><span class="search-alias">95601</span></td><td>11</td><td>矢代田・天ヶ沢</td></tr>
    <tr><td>新潟市秋葉区</td><td><code>956-08</code><span class="search-alias">95608</span></td><td>48</td><td>古田ノ内大野開・新津東町</td></tr>
    <tr><td>新潟市南区</td><td><code>950-11</code><span class="search-alias">95011</span></td><td>1</td><td>天野</td></tr>
    <tr><td>新潟市南区</td><td><code>950-12</code><span class="search-alias">95012</span></td><td>46</td><td>助次右エ門組・白根四ツ興野</td></tr>
    <tr><td>新潟市南区</td><td><code>950-13</code><span class="search-alias">95013</span></td><td>10</td><td>大別當・上曲通</td></tr>
    <tr><td>新潟市南区</td><td><code>950-14</code><span class="search-alias">95014</span></td><td>56</td><td>次郎右エ門興野・東笠巻新田</td></tr>
    <tr><td>新潟市西区</td><td><code>950-00</code><span class="search-alias">95000</span></td><td>1</td><td></td></tr>
    <tr><td>新潟市西区</td><td><code>950-11</code><span class="search-alias">95011</span></td><td>18</td><td>ときめき東・ときめき西</td></tr>
    <tr><td>新潟市西区</td><td><code>950-20</code><span class="search-alias">95020</span></td><td>48</td><td>寺尾中央公園・流通センター</td></tr>
    <tr><td>新潟市西区</td><td><code>950-21</code><span class="search-alias">95021</span></td><td>44</td><td>五十嵐三の町中・五十嵐三の町北</td></tr>
    <tr><td>新潟市西区</td><td><code>950-22</code><span class="search-alias">95022</span></td><td>11</td><td>みずき野・四ツ郷屋</td></tr>
    <tr><td>新潟市西区</td><td><code>951-81</code><span class="search-alias">95181</span></td><td>2</td><td>関屋堀割町・関屋</td></tr>
    <tr><td>新潟市西区</td><td><code>959-04</code><span class="search-alias">95904</span></td><td>1</td><td>與兵衛野新田</td></tr>
    <tr><td>新潟市西蒲区</td><td><code>950-00</code><span class="search-alias">95000</span></td><td>1</td><td></td></tr>
    <tr><td>新潟市西蒲区</td><td><code>950-12</code><span class="search-alias">95012</span></td><td>1</td><td>味方</td></tr>
    <tr><td>新潟市西蒲区</td><td><code>950-13</code><span class="search-alias">95013</span></td><td>23</td><td>針ケ曽根・釣寄新</td></tr>
    <tr><td>新潟市西蒲区</td><td><code>953-00</code><span class="search-alias">95300</span></td><td>44</td><td>堀山新田・桔梗ケ丘</td></tr>
    <tr><td>新潟市西蒲区</td><td><code>953-01</code><span class="search-alias">95301</span></td><td>27</td><td>岩室温泉・植野新田</td></tr>
    <tr><td>新潟市西蒲区</td><td><code>959-04</code><span class="search-alias">95904</span></td><td>29</td><td>與兵衛野新田・兵右衛門新田</td></tr>
    <tr><td>新潟市西蒲区</td><td><code>959-05</code><span class="search-alias">95905</span></td><td>18</td><td>山口新田・卯八郎受</td></tr>
    <tr><td>長岡市</td><td><code>940-00</code><span class="search-alias">94000</span></td><td>75</td><td>東坂之上町・下々条町</td></tr>
    <tr><td>長岡市</td><td><code>940-01</code><span class="search-alias">94001</span></td><td>42</td><td>栃尾原町・栃尾島田</td></tr>
    <tr><td>長岡市</td><td><code>940-02</code><span class="search-alias">94002</span></td><td>40</td><td>栃尾岩野外新田・栃尾大野町</td></tr>
    <tr><td>長岡市</td><td><code>940-08</code><span class="search-alias">94008</span></td><td>69</td><td>西片貝町・東片貝町</td></tr>
    <tr><td>長岡市</td><td><code>940-11</code><span class="search-alias">94011</span></td><td>49</td><td>釜ケ島（土手畑・藤場）・岩野（仲島）</td></tr>
    <tr><td>長岡市</td><td><code>940-20</code><span class="search-alias">94020</span></td><td>40</td><td>宮本堀之内町・宮本東方町</td></tr>
    <tr><td>長岡市</td><td><code>940-21</code><span class="search-alias">94021</span></td><td>46</td><td>大積三島谷町・大積灰下町</td></tr>
    <tr><td>長岡市</td><td><code>940-23</code><span class="search-alias">94023</span></td><td>17</td><td>三島中条・三島新保</td></tr>
    <tr><td>長岡市</td><td><code>940-24</code><span class="search-alias">94024</span></td><td>24</td><td>脇川新田町（その他）・与板町東与板</td></tr>
    <tr><td>長岡市</td><td><code>940-25</code><span class="search-alias">94025</span></td><td>25</td><td>寺泊中曽根・寺泊当新田</td></tr>
    <tr><td>長岡市</td><td><code>947-02</code><span class="search-alias">94702</span></td><td>5</td><td>山古志東竹沢・山古志種苧原</td></tr>
    <tr><td>長岡市</td><td><code>949-45</code><span class="search-alias">94945</span></td><td>19</td><td>三瀬ケ谷・和島中沢</td></tr>
    <tr><td>長岡市</td><td><code>949-51</code><span class="search-alias">94951</span></td><td>4</td><td>千谷沢・塚野山</td></tr>
    <tr><td>長岡市</td><td><code>949-52</code><span class="search-alias">94952</span></td><td>11</td><td>小国町上谷内新田・小国町七日町</td></tr>
    <tr><td>長岡市</td><td><code>949-53</code><span class="search-alias">94953</span></td><td>13</td><td>小国町小国沢・小国町山野田</td></tr>
    <tr><td>長岡市</td><td><code>949-54</code><span class="search-alias">94954</span></td><td>15</td><td>釜ケ島（その他）・岩野（その他）</td></tr>
    <tr><td>長岡市</td><td><code>949-75</code><span class="search-alias">94975</span></td><td>11</td><td>川口牛ケ島（その他）・川口和南津</td></tr>
    <tr><td>長岡市</td><td><code>949-87</code><span class="search-alias">94987</span></td><td>1</td><td>川口牛ケ島（鷲巣）</td></tr>
    <tr><td>長岡市</td><td><code>954-01</code><span class="search-alias">95401</span></td><td>42</td><td>脇川新田町（９７０番地）・海老島勇次新田</td></tr>
    <tr><td>長岡市</td><td><code>954-02</code><span class="search-alias">95402</span></td><td>17</td><td>西高山新田・松ケ崎新田</td></tr>
    <tr><td>長岡市</td><td><code>959-01</code><span class="search-alias">95901</span></td><td>21</td><td>寺泊平野新村新田・寺泊敦ケ曽根</td></tr>
    <tr><td>三条市</td><td><code>955-00</code><span class="search-alias">95500</span></td><td>55</td><td>三貫地新田・大宮新田</td></tr>
    <tr><td>三条市</td><td><code>955-01</code><span class="search-alias">95501</span></td><td>55</td><td>南五百川・北五百川</td></tr>
    <tr><td>三条市</td><td><code>955-08</code><span class="search-alias">95508</span></td><td>34</td><td>南四日町・入蔵新田</td></tr>
    <tr><td>三条市</td><td><code>959-11</code><span class="search-alias">95911</span></td><td>44</td><td>一ツ屋敷新田・福島新田甲</td></tr>
    <tr><td>柏崎市</td><td><code>945-00</code><span class="search-alias">94500</span></td><td>48</td><td>東長浜町・東本町</td></tr>
    <tr><td>柏崎市</td><td><code>945-01</code><span class="search-alias">94501</span></td><td>10</td><td>下大新田・土合新田</td></tr>
    <tr><td>柏崎市</td><td><code>945-02</code><span class="search-alias">94502</span></td><td>9</td><td>曽地新田・五十土</td></tr>
    <tr><td>柏崎市</td><td><code>945-04</code><span class="search-alias">94504</span></td><td>3</td><td>宮川・椎谷</td></tr>
    <tr><td>柏崎市</td><td><code>945-08</code><span class="search-alias">94508</span></td><td>36</td><td>朝日が丘・米山台東</td></tr>
    <tr><td>柏崎市</td><td><code>945-11</code><span class="search-alias">94511</span></td><td>20</td><td>大河内新田・小田山新田</td></tr>
    <tr><td>柏崎市</td><td><code>945-12</code><span class="search-alias">94512</span></td><td>11</td><td>市野新田・宮川新田</td></tr>
    <tr><td>柏崎市</td><td><code>945-13</code><span class="search-alias">94513</span></td><td>9</td><td>佐藤池新田・下田尻</td></tr>
    <tr><td>柏崎市</td><td><code>945-14</code><span class="search-alias">94514</span></td><td>8</td><td>石曽根・山室</td></tr>
    <tr><td>柏崎市</td><td><code>945-15</code><span class="search-alias">94515</span></td><td>10</td><td>高柳町荻ノ島・高柳町岡野町</td></tr>
    <tr><td>柏崎市</td><td><code>949-36</code><span class="search-alias">94936</span></td><td>9</td><td>上輪新田・青海川</td></tr>
    <tr><td>柏崎市</td><td><code>949-37</code><span class="search-alias">94937</span></td><td>11</td><td>吉井黒川・旧広田</td></tr>
    <tr><td>柏崎市</td><td><code>949-41</code><span class="search-alias">94941</span></td><td>27</td><td>西山町下山田・西山町尾野内</td></tr>
    <tr><td>柏崎市</td><td><code>949-42</code><span class="search-alias">94942</span></td><td>6</td><td>西山町大崎・西山町石地</td></tr>
    <tr><td>新発田市</td><td><code>957-00</code><span class="search-alias">95700</span></td><td>71</td><td>東塚ノ目・太田新田</td></tr>
    <tr><td>新発田市</td><td><code>957-02</code><span class="search-alias">95702</span></td><td>25</td><td>真野原外・長者館</td></tr>
    <tr><td>新発田市</td><td><code>957-03</code><span class="search-alias">95703</span></td><td>20</td><td>本間新田・宮古木</td></tr>
    <tr><td>新発田市</td><td><code>957-04</code><span class="search-alias">95704</span></td><td>6</td><td>東赤谷・中々山</td></tr>
    <tr><td>新発田市</td><td><code>959-23</code><span class="search-alias">95923</span></td><td>28</td><td>中ノ目新田・下中ノ目</td></tr>
    <tr><td>新発田市</td><td><code>959-24</code><span class="search-alias">95924</span></td><td>54</td><td>新保小路・下小中山</td></tr>
    <tr><td>新発田市</td><td><code>959-25</code><span class="search-alias">95925</span></td><td>23</td><td>下石川・北中江</td></tr>
    <tr><td>小千谷市</td><td><code>947-00</code><span class="search-alias">94700</span></td><td>36</td><td>平沢新田・上ノ山</td></tr>
    <tr><td>小千谷市</td><td><code>947-01</code><span class="search-alias">94701</span></td><td>3</td><td>片貝山屋町・片貝町</td></tr>
    <tr><td>小千谷市</td><td><code>947-02</code><span class="search-alias">94702</span></td><td>3</td><td>南荷頃・小栗山</td></tr>
    <tr><td>小千谷市</td><td><code>949-87</code><span class="search-alias">94987</span></td><td>8</td><td>豊久新田・池中新田</td></tr>
    <tr><td>加茂市</td><td><code>959-13</code><span class="search-alias">95913</span></td><td>62</td><td>加茂新田・山島新田</td></tr>
    <tr><td>十日町市</td><td><code>942-13</code><span class="search-alias">94213</span></td><td>8</td><td>松之山黒倉・木和田原</td></tr>
    <tr><td>十日町市</td><td><code>942-14</code><span class="search-alias">94214</span></td><td>28</td><td>松之山五十子平・松之山猪之名</td></tr>
    <tr><td>十日町市</td><td><code>942-15</code><span class="search-alias">94215</span></td><td>30</td><td>松代下山・松代東山</td></tr>
    <tr><td>十日町市</td><td><code>948-00</code><span class="search-alias">94800</span></td><td>83</td><td>稲荷町（３丁目本通り）・稲荷町三丁目本通り</td></tr>
    <tr><td>十日町市</td><td><code>948-01</code><span class="search-alias">94801</span></td><td>28</td><td>新町新田・伊勢平治</td></tr>
    <tr><td>十日町市</td><td><code>948-02</code><span class="search-alias">94802</span></td><td>9</td><td>中仙田・越ケ沢</td></tr>
    <tr><td>十日町市</td><td><code>948-03</code><span class="search-alias">94803</span></td><td>6</td><td>大白倉・小白倉</td></tr>
    <tr><td>十日町市</td><td><code>949-84</code><span class="search-alias">94984</span></td><td>37</td><td>中里下山・田沢本村</td></tr>
    <tr><td>十日町市</td><td><code>949-85</code><span class="search-alias">94985</span></td><td>29</td><td>水沢市之沢・本屋敷</td></tr>
    <tr><td>十日町市</td><td><code>949-86</code><span class="search-alias">94986</span></td><td>12</td><td>新座乙・中条庚</td></tr>
    <tr><td>見附市</td><td><code>954-00</code><span class="search-alias">95400</span></td><td>69</td><td>戸代新田町・山崎興野町</td></tr>
    <tr><td>見附市</td><td><code>954-01</code><span class="search-alias">95401</span></td><td>9</td><td>上新田町・田之尻町</td></tr>
    <tr><td>村上市</td><td><code>958-00</code><span class="search-alias">95800</span></td><td>43</td><td>岩船岸見寺町・岩船横新町</td></tr>
    <tr><td>村上市</td><td><code>958-02</code><span class="search-alias">95802</span></td><td>44</td><td>あけぼの・朝日中野</td></tr>
    <tr><td>村上市</td><td><code>958-08</code><span class="search-alias">95808</span></td><td>58</td><td>中川原団地・飯野桜ケ丘</td></tr>
    <tr><td>村上市</td><td><code>959-31</code><span class="search-alias">95931</span></td><td>25</td><td>荒川縁新田・上鍜冶屋</td></tr>
    <tr><td>村上市</td><td><code>959-34</code><span class="search-alias">95934</span></td><td>38</td><td>岩船駅前・岩野沢</td></tr>
    <tr><td>村上市</td><td><code>959-36</code><span class="search-alias">95936</span></td><td>9</td><td>浜新保・寒川</td></tr>
    <tr><td>村上市</td><td><code>959-39</code><span class="search-alias">95939</span></td><td>40</td><td>中津原・北黒川</td></tr>
    <tr><td>燕市</td><td><code>959-01</code><span class="search-alias">95901</span></td><td>43</td><td>分水東学校町・分水あけぼの</td></tr>
    <tr><td>燕市</td><td><code>959-02</code><span class="search-alias">95902</span></td><td>52</td><td>吉田（吉田桃山町）・吉田（その他）</td></tr>
    <tr><td>燕市</td><td><code>959-12</code><span class="search-alias">95912</span></td><td>56</td><td>物流センター・小古津新</td></tr>
    <tr><td>糸魚川市</td><td><code>941-00</code><span class="search-alias">94100</span></td><td>62</td><td>市野々・中谷内</td></tr>
    <tr><td>糸魚川市</td><td><code>949-01</code><span class="search-alias">94901</span></td><td>2</td><td>市振・上路</td></tr>
    <tr><td>糸魚川市</td><td><code>949-03</code><span class="search-alias">94903</span></td><td>8</td><td>今村新田・外波</td></tr>
    <tr><td>糸魚川市</td><td><code>949-04</code><span class="search-alias">94904</span></td><td>4</td><td>西山（大前）・山之坊</td></tr>
    <tr><td>糸魚川市</td><td><code>949-05</code><span class="search-alias">94905</span></td><td>19</td><td>西山（その他）・大工屋敷</td></tr>
    <tr><td>糸魚川市</td><td><code>949-12</code><span class="search-alias">94912</span></td><td>19</td><td>中川原新田・五十原</td></tr>
    <tr><td>糸魚川市</td><td><code>949-13</code><span class="search-alias">94913</span></td><td>40</td><td>能生小泊・大道寺</td></tr>
    <tr><td>妙高市</td><td><code>389-22</code><span class="search-alias">38922</span></td><td>1</td><td>樽本（１１０１番地）</td></tr>
    <tr><td>妙高市</td><td><code>944-00</code><span class="search-alias">94400</span></td><td>76</td><td>姫川原（その他）・小丸山新田</td></tr>
    <tr><td>妙高市</td><td><code>944-02</code><span class="search-alias">94402</span></td><td>18</td><td>上堀之内・上濁川</td></tr>
    <tr><td>妙高市</td><td><code>944-03</code><span class="search-alias">94403</span></td><td>10</td><td>大原新田・大沢新田</td></tr>
    <tr><td>妙高市</td><td><code>949-21</code><span class="search-alias">94921</span></td><td>10</td><td>関山（熊堂山、妙高山国有林第２８班）・杉野沢</td></tr>
    <tr><td>妙高市</td><td><code>949-22</code><span class="search-alias">94922</span></td><td>29</td><td>樽本（その他）・関山（その他）</td></tr>
    <tr><td>五泉市</td><td><code>959-10</code><span class="search-alias">95910</span></td><td>32</td><td>村松御徒士町・村松上根木町</td></tr>
    <tr><td>五泉市</td><td><code>959-16</code><span class="search-alias">95916</span></td><td>26</td><td>東四ツ屋・四ツ屋新</td></tr>
    <tr><td>五泉市</td><td><code>959-17</code><span class="search-alias">95917</span></td><td>57</td><td>村松工業団地・下阿弥陀瀬</td></tr>
    <tr><td>五泉市</td><td><code>959-18</code><span class="search-alias">95918</span></td><td>51</td><td>五十嵐新田・北五泉駅前</td></tr>
    <tr><td>上越市</td><td><code>942-00</code><span class="search-alias">94200</span></td><td>54</td><td>頸城区西福島（１〜２２５、２２７〜２８８、１０６０番地）・大豆（１の２、３の２〜６、４の２・４・６、１１の１番地）</td></tr>
    <tr><td>上越市</td><td><code>942-01</code><span class="search-alias">94201</span></td><td>58</td><td>大潟区潟守新田（５３の１〜６０の９番地）・頸城区西福島（その他）</td></tr>
    <tr><td>上越市</td><td><code>942-02</code><span class="search-alias">94202</span></td><td>52</td><td>三和区山腰新田・三和区末野新田</td></tr>
    <tr><td>上越市</td><td><code>942-03</code><span class="search-alias">94203</span></td><td>33</td><td>浦川原区中猪子田・浦川原区上猪子田</td></tr>
    <tr><td>上越市</td><td><code>942-04</code><span class="search-alias">94204</span></td><td>10</td><td>安塚区牧野・安塚区本郷</td></tr>
    <tr><td>上越市</td><td><code>942-05</code><span class="search-alias">94205</span></td><td>18</td><td>安塚区下船倉・安塚区円平坊</td></tr>
    <tr><td>上越市</td><td><code>942-11</code><span class="search-alias">94211</span></td><td>7</td><td>大島区上達・大島区田麦</td></tr>
    <tr><td>上越市</td><td><code>942-12</code><span class="search-alias">94212</span></td><td>6</td><td>大島区牛ケ鼻・大島区菖蒲</td></tr>
    <tr><td>上越市</td><td><code>943-00</code><span class="search-alias">94300</span></td><td>1</td><td></td></tr>
    <tr><td>上越市</td><td><code>943-01</code><span class="search-alias">94301</span></td><td>72</td><td>戸野目古新田・天野原新田</td></tr>
    <tr><td>上越市</td><td><code>943-02</code><span class="search-alias">94302</span></td><td>16</td><td>三和区法花寺・三和区日和町</td></tr>
    <tr><td>上越市</td><td><code>943-03</code><span class="search-alias">94303</span></td><td>15</td><td>三和区三村新田・三和区宮崎新田</td></tr>
    <tr><td>上越市</td><td><code>943-04</code><span class="search-alias">94304</span></td><td>14</td><td>十二ノ木・下曾根</td></tr>
    <tr><td>上越市</td><td><code>943-05</code><span class="search-alias">94305</span></td><td>28</td><td>清里区岡嶺新田・清里区上田島</td></tr>
    <tr><td>上越市</td><td><code>943-06</code><span class="search-alias">94306</span></td><td>37</td><td>牧区東松ノ木・牧区棚広新田</td></tr>
    <tr><td>上越市</td><td><code>943-08</code><span class="search-alias">94308</span></td><td>87</td><td>大豆（その他）・栄町（その他）</td></tr>
    <tr><td>上越市</td><td><code>944-01</code><span class="search-alias">94401</span></td><td>47</td><td>板倉区南四ツ屋新田・板倉区上中島新田</td></tr>
    <tr><td>上越市</td><td><code>949-16</code><span class="search-alias">94916</span></td><td>24</td><td>名立区西蒲生田・名立区名立大町</td></tr>
    <tr><td>上越市</td><td><code>949-17</code><span class="search-alias">94917</span></td><td>30</td><td>小池新田・茶屋ケ原</td></tr>
    <tr><td>上越市</td><td><code>949-23</code><span class="search-alias">94923</span></td><td>16</td><td>中郷区稲荷山・中郷区四ツ屋</td></tr>
    <tr><td>上越市</td><td><code>949-31</code><span class="search-alias">94931</span></td><td>22</td><td>大潟区潟守新田（その他）・大潟区上小船津浜</td></tr>
    <tr><td>上越市</td><td><code>949-32</code><span class="search-alias">94932</span></td><td>33</td><td>柿崎区阿弥陀瀬・柿崎区三ツ屋浜</td></tr>
    <tr><td>上越市</td><td><code>949-33</code><span class="search-alias">94933</span></td><td>16</td><td>柿崎区下灰庭新田・柿崎区上中山</td></tr>
    <tr><td>上越市</td><td><code>949-34</code><span class="search-alias">94934</span></td><td>46</td><td>吉川区伯母ケ沢・吉川区杜氏の郷</td></tr>
    <tr><td>上越市</td><td><code>949-35</code><span class="search-alias">94935</span></td><td>12</td><td>吉川区山直海・吉川区名木山</td></tr>
    <tr><td>阿賀野市</td><td><code>959-19</code><span class="search-alias">95919</span></td><td>71</td><td>真光寺ヴィレッジ・上小中山</td></tr>
    <tr><td>阿賀野市</td><td><code>959-20</code><span class="search-alias">95920</span></td><td>58</td><td>みそら野町・熊居新田</td></tr>
    <tr><td>阿賀野市</td><td><code>959-21</code><span class="search-alias">95921</span></td><td>35</td><td>京ケ瀬工業団地・法柳新田</td></tr>
    <tr><td>阿賀野市</td><td><code>959-22</code><span class="search-alias">95922</span></td><td>20</td><td>かがやき・羽多屋</td></tr>
    <tr><td>佐渡市</td><td><code>952-00</code><span class="search-alias">95200</span></td><td>22</td><td>両津福浦・北五十里</td></tr>
    <tr><td>佐渡市</td><td><code>952-01</code><span class="search-alias">95201</span></td><td>15</td><td>新穂正明寺・新穂瓜生屋</td></tr>
    <tr><td>佐渡市</td><td><code>952-02</code><span class="search-alias">95202</span></td><td>13</td><td>目黒町・栗野江</td></tr>
    <tr><td>佐渡市</td><td><code>952-03</code><span class="search-alias">95203</span></td><td>17</td><td>真野新町・真野大川</td></tr>
    <tr><td>佐渡市</td><td><code>952-04</code><span class="search-alias">95204</span></td><td>7</td><td>羽茂小泊・羽茂亀脇</td></tr>
    <tr><td>佐渡市</td><td><code>952-05</code><span class="search-alias">95205</span></td><td>10</td><td>羽茂小泊（その他）・羽茂上山田</td></tr>
    <tr><td>佐渡市</td><td><code>952-06</code><span class="search-alias">95206</span></td><td>17</td><td>小木金田新田・小木木野浦</td></tr>
    <tr><td>佐渡市</td><td><code>952-07</code><span class="search-alias">95207</span></td><td>12</td><td>杉野浦・南新保</td></tr>
    <tr><td>佐渡市</td><td><code>952-08</code><span class="search-alias">95208</span></td><td>11</td><td>浜河内・松ケ崎</td></tr>
    <tr><td>佐渡市</td><td><code>952-12</code><span class="search-alias">95212</span></td><td>12</td><td>金井新保・吉井本郷</td></tr>
    <tr><td>佐渡市</td><td><code>952-13</code><span class="search-alias">95213</span></td><td>19</td><td>河原田諏訪町・河原田本町</td></tr>
    <tr><td>佐渡市</td><td><code>952-14</code><span class="search-alias">95214</span></td><td>5</td><td>沢根炭屋町・沢根五十里</td></tr>
    <tr><td>佐渡市</td><td><code>952-15</code><span class="search-alias">95215</span></td><td>66</td><td>相川下戸炭屋裏町・相川三町目新浜町</td></tr>
    <tr><td>佐渡市</td><td><code>952-16</code><span class="search-alias">95216</span></td><td>6</td><td>相川大浦・稲鯨</td></tr>
    <tr><td>佐渡市</td><td><code>952-21</code><span class="search-alias">95221</span></td><td>6</td><td>達者・戸地</td></tr>
    <tr><td>佐渡市</td><td><code>952-22</code><span class="search-alias">95222</span></td><td>17</td><td>北田野浦・北片辺</td></tr>
    <tr><td>佐渡市</td><td><code>952-31</code><span class="search-alias">95231</span></td><td>9</td><td>北松ケ崎・和木</td></tr>
    <tr><td>佐渡市</td><td><code>952-32</code><span class="search-alias">95232</span></td><td>7</td><td>真更川・北小浦</td></tr>
    <tr><td>佐渡市</td><td><code>952-34</code><span class="search-alias">95234</span></td><td>10</td><td>両津大川・久知河内</td></tr>
    <tr><td>佐渡市</td><td><code>952-35</code><span class="search-alias">95235</span></td><td>6</td><td>東強清水・月布施</td></tr>
    <tr><td>魚沼市</td><td><code>946-00</code><span class="search-alias">94600</span></td><td>53</td><td>湯之谷芋川・折立又新田</td></tr>
    <tr><td>魚沼市</td><td><code>946-01</code><span class="search-alias">94601</span></td><td>19</td><td>小庭名新田・宮沢新田</td></tr>
    <tr><td>魚沼市</td><td><code>946-02</code><span class="search-alias">94602</span></td><td>19</td><td>上長鳥新田・福山新田</td></tr>
    <tr><td>魚沼市</td><td><code>946-03</code><span class="search-alias">94603</span></td><td>7</td><td>大白川・平野又</td></tr>
    <tr><td>魚沼市</td><td><code>949-74</code><span class="search-alias">94974</span></td><td>17</td><td>与五郎新田・下新田</td></tr>
    <tr><td>南魚沼市</td><td><code>949-63</code><span class="search-alias">94963</span></td><td>9</td><td>上一日市・下一日市</td></tr>
    <tr><td>南魚沼市</td><td><code>949-64</code><span class="search-alias">94964</span></td><td>32</td><td>中子新田甲・大木六新田</td></tr>
    <tr><td>南魚沼市</td><td><code>949-65</code><span class="search-alias">94965</span></td><td>12</td><td>蟹沢新田・姥沢新田</td></tr>
    <tr><td>南魚沼市</td><td><code>949-66</code><span class="search-alias">94966</span></td><td>15</td><td>青木新田（６９５、７２９、９９２〜１０７４番地）・宇津野新田（７１７、７１８番地）</td></tr>
    <tr><td>南魚沼市</td><td><code>949-67</code><span class="search-alias">94967</span></td><td>23</td><td>津久野下新田・津久野上新田</td></tr>
    <tr><td>南魚沼市</td><td><code>949-71</code><span class="search-alias">94971</span></td><td>31</td><td>宇津野新田（その他）・青木新田（その他）</td></tr>
    <tr><td>南魚沼市</td><td><code>949-72</code><span class="search-alias">94972</span></td><td>29</td><td>海士ケ島新田・茗荷沢新田</td></tr>
    <tr><td>南魚沼市</td><td><code>949-73</code><span class="search-alias">94973</span></td><td>11</td><td>市野江乙（後山）・市野江丙（辻又）</td></tr>
    <tr><td>胎内市</td><td><code>959-26</code><span class="search-alias">95926</span></td><td>69</td><td>平木田駅前・つつじが丘</td></tr>
    <tr><td>胎内市</td><td><code>959-27</code><span class="search-alias">95927</span></td><td>18</td><td>下高田・北成田</td></tr>
    <tr><td>胎内市</td><td><code>959-28</code><span class="search-alias">95928</span></td><td>23</td><td>栗木野新田・下赤谷</td></tr>
    <tr><td>北蒲原郡聖籠町</td><td><code>957-01</code><span class="search-alias">95701</span></td><td>21</td><td>道賀新田・上大谷内</td></tr>
    <tr><td>西蒲原郡弥彦村</td><td><code>959-03</code><span class="search-alias">95903</span></td><td>23</td><td>麓村新田・田中新田</td></tr>
    <tr><td>南蒲原郡田上町</td><td><code>959-15</code><span class="search-alias">95915</span></td><td>13</td><td>原ケ崎新田・千苅新田</td></tr>
    <tr><td>東蒲原郡阿賀町</td><td><code>959-43</code><span class="search-alias">95943</span></td><td>4</td><td>向鹿瀬・日出谷</td></tr>
    <tr><td>東蒲原郡阿賀町</td><td><code>959-44</code><span class="search-alias">95944</span></td><td>20</td><td>上ノ山・八ツ田</td></tr>
    <tr><td>東蒲原郡阿賀町</td><td><code>959-45</code><span class="search-alias">95945</span></td><td>27</td><td>三宝分乙・日野川乙</td></tr>
    <tr><td>東蒲原郡阿賀町</td><td><code>959-46</code><span class="search-alias">95946</span></td><td>25</td><td>あが野北・あが野南</td></tr>
    <tr><td>三島郡出雲崎町</td><td><code>949-43</code><span class="search-alias">94943</span></td><td>42</td><td>別ケ谷・石井町</td></tr>
    <tr><td>南魚沼郡湯沢町</td><td><code>949-61</code><span class="search-alias">94961</span></td><td>4</td><td>土樽・神立</td></tr>
    <tr><td>南魚沼郡湯沢町</td><td><code>949-62</code><span class="search-alias">94962</span></td><td>2</td><td>三国・三俣</td></tr>
    <tr><td>中魚沼郡津南町</td><td><code>949-81</code><span class="search-alias">94981</span></td><td>7</td><td>結東（その他）・上郷子種新田</td></tr>
    <tr><td>中魚沼郡津南町</td><td><code>949-82</code><span class="search-alias">94982</span></td><td>8</td><td>上郷上田乙（その他）・芦ケ崎（その他）</td></tr>
    <tr><td>中魚沼郡津南町</td><td><code>949-83</code><span class="search-alias">94983</span></td><td>7</td><td>結東（逆巻・前倉・結東）・芦ケ崎（石坂）</td></tr>
    <tr><td>刈羽郡刈羽村</td><td><code>945-03</code><span class="search-alias">94503</span></td><td>21</td><td>滝谷新田・赤田北方</td></tr>
    <tr><td>岩船郡関川村</td><td><code>959-32</code><span class="search-alias">95932</span></td><td>55</td><td>小見前新田・田麦千刈</td></tr>
    <tr><td>岩船郡粟島浦村</td><td><code>958-00</code><span class="search-alias">95800</span></td><td>1</td><td>粟島浦村一円</td></tr>
  </tbody>
</table>
</div>

### 富山県（15 个市区町村，77 个号段，2980 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>富山市</td><td><code>930-00</code><span class="search-alias">93000</span></td><td>87</td><td>東田地方町・太田口通り</td></tr>
    <tr><td>富山市</td><td><code>930-01</code><span class="search-alias">93001</span></td><td>54</td><td>呉羽つつじが丘・呉羽新富田町</td></tr>
    <tr><td>富山市</td><td><code>930-08</code><span class="search-alias">93008</span></td><td>80</td><td>寺町けや木台・桜谷みどり町</td></tr>
    <tr><td>富山市</td><td><code>930-09</code><span class="search-alias">93009</span></td><td>59</td><td>荏原駅前通り・大江干新町</td></tr>
    <tr><td>富山市</td><td><code>930-12</code><span class="search-alias">93012</span></td><td>21</td><td>東福沢（火土呂）・東福沢（津毛）</td></tr>
    <tr><td>富山市</td><td><code>930-13</code><span class="search-alias">93013</span></td><td>27</td><td>三室荒屋（新栄町）・田畠（明日美野）</td></tr>
    <tr><td>富山市</td><td><code>930-14</code><span class="search-alias">93014</span></td><td>15</td><td>本宮（粟巣野）・本宮（花切割）</td></tr>
    <tr><td>富山市</td><td><code>930-21</code><span class="search-alias">93021</span></td><td>23</td><td>山田中瀬（竹の内）・山田中瀬（上中瀬）</td></tr>
    <tr><td>富山市</td><td><code>930-22</code><span class="search-alias">93022</span></td><td>45</td><td>四方西野割町・金山新桜ケ丘</td></tr>
    <tr><td>富山市</td><td><code>931-83</code><span class="search-alias">93183</span></td><td>58</td><td>米田すずかけ台・岩瀬松原町</td></tr>
    <tr><td>富山市</td><td><code>931-84</code><span class="search-alias">93184</span></td><td>41</td><td>東富山寿町・海岸通新町</td></tr>
    <tr><td>富山市</td><td><code>939-00</code><span class="search-alias">93900</span></td><td>1</td><td></td></tr>
    <tr><td>富山市</td><td><code>939-05</code><span class="search-alias">93905</span></td><td>51</td><td>水橋大町（中部地区）・水橋下砂子坂新</td></tr>
    <tr><td>富山市</td><td><code>939-21</code><span class="search-alias">93921</span></td><td>20</td><td>太田薄波・加賀沢</td></tr>
    <tr><td>富山市</td><td><code>939-22</code><span class="search-alias">93922</span></td><td>43</td><td>下大久保（若草町）・上大久保北新町</td></tr>
    <tr><td>富山市</td><td><code>939-23</code><span class="search-alias">93923</span></td><td>50</td><td>八尾町小長谷新・八尾町上高善寺</td></tr>
    <tr><td>富山市</td><td><code>939-24</code><span class="search-alias">93924</span></td><td>54</td><td>八尾町道畑下中山・八尾町猟師ケ原</td></tr>
    <tr><td>富山市</td><td><code>939-26</code><span class="search-alias">93926</span></td><td>31</td><td>婦中町上吉川ニュータウン・婦中町余川（西余川）</td></tr>
    <tr><td>富山市</td><td><code>939-27</code><span class="search-alias">93927</span></td><td>53</td><td>婦中町余川（東余川）・婦中町ねむの木</td></tr>
    <tr><td>富山市</td><td><code>939-35</code><span class="search-alias">93935</span></td><td>39</td><td>水橋大町（西部地区）・水橋新保新町</td></tr>
    <tr><td>富山市</td><td><code>939-80</code><span class="search-alias">93980</span></td><td>71</td><td>山室荒屋新町・大泉１区南部</td></tr>
    <tr><td>富山市</td><td><code>939-81</code><span class="search-alias">93981</span></td><td>61</td><td>月岡東緑町・月岡西緑町</td></tr>
    <tr><td>富山市</td><td><code>939-82</code><span class="search-alias">93982</span></td><td>39</td><td>今泉北部町・西田地方町</td></tr>
    <tr><td>高岡市</td><td><code>933-00</code><span class="search-alias">93300</span></td><td>66</td><td>志貴野しらとり台・荻布四つ葉町</td></tr>
    <tr><td>高岡市</td><td><code>933-01</code><span class="search-alias">93301</span></td><td>26</td><td>伏木矢田（万葉台）・太田（辰ノ口）</td></tr>
    <tr><td>高岡市</td><td><code>933-03</code><span class="search-alias">93303</span></td><td>46</td><td>大源寺（大源寺新町）・柴野内島（柴園町）</td></tr>
    <tr><td>高岡市</td><td><code>933-08</code><span class="search-alias">93308</span></td><td>71</td><td>蓮花寺新町・出来田新町</td></tr>
    <tr><td>高岡市</td><td><code>933-09</code><span class="search-alias">93309</span></td><td>77</td><td>五十里東町・五十里西町</td></tr>
    <tr><td>高岡市</td><td><code>934-00</code><span class="search-alias">93400</span></td><td>9</td><td>牧野金屋・堀岡又新</td></tr>
    <tr><td>高岡市</td><td><code>939-01</code><span class="search-alias">93901</span></td><td>38</td><td>福岡町荒屋敷（中央通り）・福岡町福岡新（早稲田町）</td></tr>
    <tr><td>高岡市</td><td><code>939-11</code><span class="search-alias">93911</span></td><td>27</td><td>グリーンパーク・オフィスパーク</td></tr>
    <tr><td>高岡市</td><td><code>939-12</code><span class="search-alias">93912</span></td><td>17</td><td>常国みどり台・下麻生伸町</td></tr>
    <tr><td>魚津市</td><td><code>937-00</code><span class="search-alias">93700</span></td><td>60</td><td>駅前新町・天神野新</td></tr>
    <tr><td>魚津市</td><td><code>937-08</code><span class="search-alias">93708</span></td><td>50</td><td>下村木町・本江新町</td></tr>
    <tr><td>氷見市</td><td><code>935-00</code><span class="search-alias">93500</span></td><td>50</td><td>伊勢大町・下久津呂</td></tr>
    <tr><td>氷見市</td><td><code>935-01</code><span class="search-alias">93501</span></td><td>14</td><td>大浦新町・矢田部</td></tr>
    <tr><td>氷見市</td><td><code>935-02</code><span class="search-alias">93502</span></td><td>25</td><td>小久米・日名田</td></tr>
    <tr><td>氷見市</td><td><code>935-03</code><span class="search-alias">93503</span></td><td>14</td><td>上余川・針木</td></tr>
    <tr><td>氷見市</td><td><code>935-04</code><span class="search-alias">93504</span></td><td>19</td><td>五十谷・戸津宮</td></tr>
    <tr><td>滑川市</td><td><code>936-00</code><span class="search-alias">93600</span></td><td>69</td><td>上小泉（雇用促進住宅）・吾妻町（雇用促進住宅）</td></tr>
    <tr><td>滑川市</td><td><code>936-08</code><span class="search-alias">93608</span></td><td>67</td><td>東福寺野・東福寺開</td></tr>
    <tr><td>黒部市</td><td><code>938-00</code><span class="search-alias">93800</span></td><td>65</td><td>生地（四十物町）・生地（阿弥陀堂）</td></tr>
    <tr><td>黒部市</td><td><code>938-01</code><span class="search-alias">93801</span></td><td>9</td><td>宇奈月町音澤（１〜９９９）・宇奈月町愛本橋爪東官林地内</td></tr>
    <tr><td>黒部市</td><td><code>938-02</code><span class="search-alias">93802</span></td><td>4</td><td>宇奈月町音澤（１０００〜）・宇奈月町内山</td></tr>
    <tr><td>黒部市</td><td><code>938-08</code><span class="search-alias">93808</span></td><td>32</td><td>宇奈月町下立・宇奈月町浦山</td></tr>
    <tr><td>砺波市</td><td><code>932-03</code><span class="search-alias">93203</span></td><td>12</td><td>庄川町高儀新・庄川町古上野</td></tr>
    <tr><td>砺波市</td><td><code>939-13</code><span class="search-alias">93913</span></td><td>74</td><td>出町中央・となみ町</td></tr>
    <tr><td>砺波市</td><td><code>939-14</code><span class="search-alias">93914</span></td><td>32</td><td>東別所新・三合新</td></tr>
    <tr><td>小矢部市</td><td><code>932-00</code><span class="search-alias">93200</span></td><td>58</td><td>今石動町・小矢部町</td></tr>
    <tr><td>小矢部市</td><td><code>932-01</code><span class="search-alias">93201</span></td><td>28</td><td>小森谷・内御堂</td></tr>
    <tr><td>小矢部市</td><td><code>932-08</code><span class="search-alias">93208</span></td><td>45</td><td>フロンティアパーク・メルヘンランド</td></tr>
    <tr><td>南砺市</td><td><code>932-02</code><span class="search-alias">93202</span></td><td>47</td><td>井波末広町・山見町並</td></tr>
    <tr><td>南砺市</td><td><code>932-03</code><span class="search-alias">93203</span></td><td>1</td><td>利賀村大牧・利賀村下原</td></tr>
    <tr><td>南砺市</td><td><code>939-15</code><span class="search-alias">93915</span></td><td>60</td><td>福野（駅前通り）・福野（田中町）</td></tr>
    <tr><td>南砺市</td><td><code>939-16</code><span class="search-alias">93916</span></td><td>52</td><td>福光（中央通り）・福光（味噌屋町）</td></tr>
    <tr><td>南砺市</td><td><code>939-17</code><span class="search-alias">93917</span></td><td>39</td><td>立野原西・一日市</td></tr>
    <tr><td>南砺市</td><td><code>939-18</code><span class="search-alias">93918</span></td><td>59</td><td>大鋸屋（大谷島）・是安（末広町）</td></tr>
    <tr><td>南砺市</td><td><code>939-19</code><span class="search-alias">93919</span></td><td>40</td><td>上平細島・西赤尾町</td></tr>
    <tr><td>南砺市</td><td><code>939-25</code><span class="search-alias">93925</span></td><td>18</td><td>利賀村百瀬川・利賀村大勘場</td></tr>
    <tr><td>射水市</td><td><code>933-00</code><span class="search-alias">93300</span></td><td>1</td><td>川口宮袋</td></tr>
    <tr><td>射水市</td><td><code>933-02</code><span class="search-alias">93302</span></td><td>39</td><td>堀岡新明神（その他）・本江（道番）</td></tr>
    <tr><td>射水市</td><td><code>934-00</code><span class="search-alias">93400</span></td><td>45</td><td>堀岡新明神（西浜）・作道（その他）</td></tr>
    <tr><td>射水市</td><td><code>939-02</code><span class="search-alias">93902</span></td><td>33</td><td>大門本江・大島北野</td></tr>
    <tr><td>射水市</td><td><code>939-03</code><span class="search-alias">93903</span></td><td>29</td><td>流通センター（青井谷１、２丁目）・小杉白石（小白石）</td></tr>
    <tr><td>射水市</td><td><code>939-04</code><span class="search-alias">93904</span></td><td>16</td><td>流通センター水戸田・生源寺新</td></tr>
    <tr><td>中新川郡舟橋村</td><td><code>930-02</code><span class="search-alias">93002</span></td><td>10</td><td>古海老江・東芦原</td></tr>
    <tr><td>中新川郡上市町</td><td><code>930-03</code><span class="search-alias">93003</span></td><td>67</td><td>相ノ木新町・放士ケ瀬新</td></tr>
    <tr><td>中新川郡上市町</td><td><code>930-04</code><span class="search-alias">93004</span></td><td>50</td><td>斉ノ神新・湯神子野</td></tr>
    <tr><td>中新川郡上市町</td><td><code>936-08</code><span class="search-alias">93608</span></td><td>1</td><td>護摩堂</td></tr>
    <tr><td>中新川郡立山町</td><td><code>930-02</code><span class="search-alias">93002</span></td><td>66</td><td>寺田ことぶき町・米道（その他）</td></tr>
    <tr><td>中新川郡立山町</td><td><code>930-13</code><span class="search-alias">93013</span></td><td>10</td><td>米道（谷内、東谷）・横江（立山地区）</td></tr>
    <tr><td>中新川郡立山町</td><td><code>930-14</code><span class="search-alias">93014</span></td><td>16</td><td>千寿ケ原・弥陀ケ原</td></tr>
    <tr><td>中新川郡立山町</td><td><code>930-32</code><span class="search-alias">93032</span></td><td>48</td><td>横江（高野地区）・日中上野</td></tr>
    <tr><td>下新川郡入善町</td><td><code>938-01</code><span class="search-alias">93801</span></td><td>6</td><td>野中・今江</td></tr>
    <tr><td>下新川郡入善町</td><td><code>939-06</code><span class="search-alias">93906</span></td><td>53</td><td>上飯野新・下飯野新</td></tr>
    <tr><td>下新川郡朝日町</td><td><code>938-01</code><span class="search-alias">93801</span></td><td>9</td><td>山崎（小在池）・山崎（花房）</td></tr>
    <tr><td>下新川郡朝日町</td><td><code>939-07</code><span class="search-alias">93907</span></td><td>39</td><td>舟川新・浜草野</td></tr>
  </tbody>
</table>
</div>

### 石川県（19 个市区町村，78 个号段，2482 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>金沢市</td><td><code>920-00</code><span class="search-alias">92000</span></td><td>54</td><td>大豆田本町（その他）・諸江町（下丁）</td></tr>
    <tr><td>金沢市</td><td><code>920-01</code><span class="search-alias">92001</span></td><td>60</td><td>加賀朝日町・花園八幡町</td></tr>
    <tr><td>金沢市</td><td><code>920-02</code><span class="search-alias">92002</span></td><td>22</td><td>大野町（ソ、タ、ヌ、ヨ、レ）・木越町（瑞樹団地）</td></tr>
    <tr><td>金沢市</td><td><code>920-03</code><span class="search-alias">92003</span></td><td>56</td><td>大野町（その他）・金石上越前町</td></tr>
    <tr><td>金沢市</td><td><code>920-08</code><span class="search-alias">92008</span></td><td>58</td><td>木ノ新保町・堀川新町</td></tr>
    <tr><td>金沢市</td><td><code>920-09</code><span class="search-alias">92009</span></td><td>83</td><td>大桑町（カ、コ、サ乙、サ甲、ソ、タ、ツ甲、ナ、メ、ユ、ヨ、ラ、ワ、穴欠、穴淵欠、子、庚、葭島、下葭島欠）・池田町四番丁</td></tr>
    <tr><td>金沢市</td><td><code>920-11</code><span class="search-alias">92011</span></td><td>59</td><td>湯涌田子島町・湯涌荒屋町</td></tr>
    <tr><td>金沢市</td><td><code>920-13</code><span class="search-alias">92013</span></td><td>29</td><td>大平沢町・二又新町</td></tr>
    <tr><td>金沢市</td><td><code>920-31</code><span class="search-alias">92031</span></td><td>25</td><td>観法寺町・八田町東</td></tr>
    <tr><td>金沢市</td><td><code>920-82</code><span class="search-alias">92082</span></td><td>13</td><td>御供田町・直江東</td></tr>
    <tr><td>金沢市</td><td><code>921-80</code><span class="search-alias">92180</span></td><td>44</td><td>大桑町（ア、イ、ヰ、ウ、上野、ヲ、オ乙、鐘搗山、上川原、上猫下、ク、ケ、御所谷、小寺山、シ、下上野、下西欠、平、チ、ツ乙、ツ丙、テ、ト、中上野、中尾山、中平、中ノ大平、西ノ山、猫シタイ、ノ、ハ、開、法師山、坊山、マ、鱒川淵、ム、元末、元涌波庚、ヤ、リ、ル、レ乙、レ甲、ロ乙、ロ甲、和）・大豆田本町（ハ、ロ）</td></tr>
    <tr><td>金沢市</td><td><code>921-81</code><span class="search-alias">92181</span></td><td>48</td><td>円光寺本町・つつじが丘</td></tr>
    <tr><td>七尾市</td><td><code>926-00</code><span class="search-alias">92600</span></td><td>47</td><td>天神川原町・小池川原町</td></tr>
    <tr><td>七尾市</td><td><code>926-01</code><span class="search-alias">92601</span></td><td>9</td><td>石崎町（香島）・和倉町ひばり</td></tr>
    <tr><td>七尾市</td><td><code>926-02</code><span class="search-alias">92602</span></td><td>21</td><td>能登島祖母ケ浦町・能登島日出ケ島町</td></tr>
    <tr><td>七尾市</td><td><code>926-03</code><span class="search-alias">92603</span></td><td>22</td><td>熊淵町（滝の尻町）・山崎町（小川内町）</td></tr>
    <tr><td>七尾市</td><td><code>926-08</code><span class="search-alias">92608</span></td><td>51</td><td>つつじが浜・西藤橋町</td></tr>
    <tr><td>七尾市</td><td><code>929-21</code><span class="search-alias">92921</span></td><td>17</td><td>上野ケ丘町・田鶴浜町</td></tr>
    <tr><td>七尾市</td><td><code>929-22</code><span class="search-alias">92922</span></td><td>35</td><td>中島町山戸田・中島町奥吉田</td></tr>
    <tr><td>小松市</td><td><code>923-00</code><span class="search-alias">92300</span></td><td>51</td><td>あけぼの町・みどり町</td></tr>
    <tr><td>小松市</td><td><code>923-01</code><span class="search-alias">92301</span></td><td>27</td><td>五国寺町・上リ江町</td></tr>
    <tr><td>小松市</td><td><code>923-03</code><span class="search-alias">92303</span></td><td>31</td><td>津波倉町・おびし町</td></tr>
    <tr><td>小松市</td><td><code>923-08</code><span class="search-alias">92308</span></td><td>39</td><td>八幡（加賀八幡）・八日市町地方</td></tr>
    <tr><td>小松市</td><td><code>923-09</code><span class="search-alias">92309</span></td><td>76</td><td>丸の内公園町・浜佐美本町</td></tr>
    <tr><td>輪島市</td><td><code>927-21</code><span class="search-alias">92721</span></td><td>54</td><td>門前町高根尾・門前町黒島町</td></tr>
    <tr><td>輪島市</td><td><code>927-22</code><span class="search-alias">92722</span></td><td>13</td><td>門前町百成大角間・門前町井守上坂</td></tr>
    <tr><td>輪島市</td><td><code>927-23</code><span class="search-alias">92723</span></td><td>36</td><td>門前町山是清・門前町神明原</td></tr>
    <tr><td>輪島市</td><td><code>928-00</code><span class="search-alias">92800</span></td><td>61</td><td>鳳至町（袖ケ浜）・海士町（舳倉島）</td></tr>
    <tr><td>輪島市</td><td><code>928-02</code><span class="search-alias">92802</span></td><td>38</td><td>町野町徳成谷内・町野町南時国</td></tr>
    <tr><td>輪島市</td><td><code>929-23</code><span class="search-alias">92923</span></td><td>16</td><td>三井町三洲穂・三井町与呂見</td></tr>
    <tr><td>珠洲市</td><td><code>927-12</code><span class="search-alias">92712</span></td><td>32</td><td>宝立町大町泥木・宝立町二艘丹</td></tr>
    <tr><td>珠洲市</td><td><code>927-13</code><span class="search-alias">92713</span></td><td>19</td><td>若山町上正力・若山町吉ケ池</td></tr>
    <tr><td>珠洲市</td><td><code>927-14</code><span class="search-alias">92714</span></td><td>22</td><td>三崎町二本松・唐笠町八ケ山</td></tr>
    <tr><td>加賀市</td><td><code>922-00</code><span class="search-alias">92200</span></td><td>52</td><td>大聖寺耳聞山仲町・大聖寺木呂場町</td></tr>
    <tr><td>加賀市</td><td><code>922-01</code><span class="search-alias">92201</span></td><td>35</td><td>山中温泉上原町（しらさぎ団地）・山中温泉長谷田町（日の出団地）</td></tr>
    <tr><td>加賀市</td><td><code>922-02</code><span class="search-alias">92202</span></td><td>32</td><td>別所町（富士見ケ丘）・山代温泉（万松園通）</td></tr>
    <tr><td>加賀市</td><td><code>922-03</code><span class="search-alias">92203</span></td><td>26</td><td>上野町（その他）・七日市新町</td></tr>
    <tr><td>加賀市</td><td><code>922-04</code><span class="search-alias">92204</span></td><td>31</td><td>片山津温泉・西山田町</td></tr>
    <tr><td>加賀市</td><td><code>922-05</code><span class="search-alias">92205</span></td><td>10</td><td>田尻町・高尾町</td></tr>
    <tr><td>加賀市</td><td><code>922-06</code><span class="search-alias">92206</span></td><td>3</td><td>大聖寺瀬越町・吉崎町</td></tr>
    <tr><td>加賀市</td><td><code>922-08</code><span class="search-alias">92208</span></td><td>40</td><td>大聖寺越前三ツ屋町・大聖寺三ツ屋町</td></tr>
    <tr><td>羽咋市</td><td><code>925-00</code><span class="search-alias">92500</span></td><td>48</td><td>鹿島路町・御坊山町</td></tr>
    <tr><td>羽咋市</td><td><code>925-06</code><span class="search-alias">92506</span></td><td>21</td><td>垣内田町・宇土野町</td></tr>
    <tr><td>かほく市</td><td><code>929-11</code><span class="search-alias">92911</span></td><td>26</td><td>下山田・上山田</td></tr>
    <tr><td>かほく市</td><td><code>929-12</code><span class="search-alias">92912</span></td><td>14</td><td>内高松・瀬戸町</td></tr>
    <tr><td>白山市</td><td><code>920-21</code><span class="search-alias">92021</span></td><td>44</td><td>鶴来下東町・鶴来大国町</td></tr>
    <tr><td>白山市</td><td><code>920-23</code><span class="search-alias">92023</span></td><td>58</td><td>河内町きりの里・河内町ふじが丘</td></tr>
    <tr><td>白山市</td><td><code>920-25</code><span class="search-alias">92025</span></td><td>3</td><td>下田原・桑島</td></tr>
    <tr><td>白山市</td><td><code>924-00</code><span class="search-alias">92400</span></td><td>71</td><td>西美沢野町・東美沢野町</td></tr>
    <tr><td>白山市</td><td><code>924-08</code><span class="search-alias">92408</span></td><td>74</td><td>八ツ矢新町・内方新保町</td></tr>
    <tr><td>白山市</td><td><code>929-02</code><span class="search-alias">92902</span></td><td>22</td><td>美川本吉町・美川神幸町</td></tr>
    <tr><td>能美市</td><td><code>923-11</code><span class="search-alias">92311</span></td><td>19</td><td>東任田町・小長野町</td></tr>
    <tr><td>能美市</td><td><code>923-12</code><span class="search-alias">92312</span></td><td>37</td><td>三ツ口町・和佐谷町</td></tr>
    <tr><td>能美市</td><td><code>929-01</code><span class="search-alias">92901</span></td><td>20</td><td>吉原釜屋町・中ノ江町</td></tr>
    <tr><td>野々市市</td><td><code>921-00</code><span class="search-alias">92100</span></td><td>1</td><td></td></tr>
    <tr><td>野々市市</td><td><code>921-88</code><span class="search-alias">92188</span></td><td>37</td><td>二日市町・蓮花寺町</td></tr>
    <tr><td>能美郡川北町</td><td><code>923-12</code><span class="search-alias">92312</span></td><td>22</td><td>サンコーポラス・木呂場新</td></tr>
    <tr><td>河北郡津幡町</td><td><code>929-03</code><span class="search-alias">92903</span></td><td>38</td><td>井上の荘・上大田</td></tr>
    <tr><td>河北郡津幡町</td><td><code>929-04</code><span class="search-alias">92904</span></td><td>48</td><td>井野河内・彦太郎畠</td></tr>
    <tr><td>河北郡内灘町</td><td><code>920-02</code><span class="search-alias">92002</span></td><td>17</td><td>ハマナス・アカシア</td></tr>
    <tr><td>羽咋郡志賀町</td><td><code>925-01</code><span class="search-alias">92501</span></td><td>36</td><td>梨谷小山・清水今江</td></tr>
    <tr><td>羽咋郡志賀町</td><td><code>925-02</code><span class="search-alias">92502</span></td><td>12</td><td>火打谷・牧山</td></tr>
    <tr><td>羽咋郡志賀町</td><td><code>925-03</code><span class="search-alias">92503</span></td><td>24</td><td>富来牛下（巌門）・釈迦堂</td></tr>
    <tr><td>羽咋郡志賀町</td><td><code>925-04</code><span class="search-alias">92504</span></td><td>30</td><td>富来牛下（その他）・富来領家町</td></tr>
    <tr><td>羽咋郡志賀町</td><td><code>925-05</code><span class="search-alias">92505</span></td><td>14</td><td>西海千ノ浦・西海風戸</td></tr>
    <tr><td>羽咋郡宝達志水町</td><td><code>929-13</code><span class="search-alias">92913</span></td><td>27</td><td>南吉田・北川尻</td></tr>
    <tr><td>羽咋郡宝達志水町</td><td><code>929-14</code><span class="search-alias">92914</span></td><td>18</td><td>杉野屋・所司原</td></tr>
    <tr><td>羽咋郡宝達志水町</td><td><code>939-01</code><span class="search-alias">93901</span></td><td>1</td><td>沢川</td></tr>
    <tr><td>鹿島郡中能登町</td><td><code>929-16</code><span class="search-alias">92916</span></td><td>14</td><td>能登部下・能登部上</td></tr>
    <tr><td>鹿島郡中能登町</td><td><code>929-17</code><span class="search-alias">92917</span></td><td>20</td><td>廿九日・花見月</td></tr>
    <tr><td>鹿島郡中能登町</td><td><code>929-18</code><span class="search-alias">92918</span></td><td>13</td><td>二宮あおば台・石動山</td></tr>
    <tr><td>鳳珠郡穴水町</td><td><code>927-00</code><span class="search-alias">92700</span></td><td>50</td><td>由比ケ丘・乙ケ崎</td></tr>
    <tr><td>鳳珠郡穴水町</td><td><code>927-02</code><span class="search-alias">92702</span></td><td>22</td><td>小又（山中）・女良川</td></tr>
    <tr><td>鳳珠郡能登町</td><td><code>927-03</code><span class="search-alias">92703</span></td><td>15</td><td>豊ケ丘・太田原</td></tr>
    <tr><td>鳳珠郡能登町</td><td><code>927-04</code><span class="search-alias">92704</span></td><td>14</td><td>宇出津山分・宇出津新港</td></tr>
    <tr><td>鳳珠郡能登町</td><td><code>927-05</code><span class="search-alias">92705</span></td><td>10</td><td>羽生（い）・羽生（ろ）</td></tr>
    <tr><td>鳳珠郡能登町</td><td><code>927-06</code><span class="search-alias">92706</span></td><td>21</td><td>内浦長尾・九里川尻</td></tr>
    <tr><td>鳳珠郡能登町</td><td><code>928-03</code><span class="search-alias">92803</span></td><td>24</td><td>五郎左エ門分・小間生</td></tr>
  </tbody>
</table>
</div>

### 福井県（17 个市区町村，73 个号段，2133 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>福井市</td><td><code>910-00</code><span class="search-alias">91000</span></td><td>59</td><td>里別所新町・北楢原町</td></tr>
    <tr><td>福井市</td><td><code>910-01</code><span class="search-alias">91001</span></td><td>36</td><td>下森田藤巻町・上野本町新</td></tr>
    <tr><td>福井市</td><td><code>910-08</code><span class="search-alias">91008</span></td><td>49</td><td>中藤新保町・中ノ郷町</td></tr>
    <tr><td>福井市</td><td><code>910-21</code><span class="search-alias">91021</span></td><td>31</td><td>安波賀中島町・下毘沙門町</td></tr>
    <tr><td>福井市</td><td><code>910-22</code><span class="search-alias">91022</span></td><td>19</td><td>吉山町（その他）・吉山町（下吉山）</td></tr>
    <tr><td>福井市</td><td><code>910-23</code><span class="search-alias">91023</span></td><td>24</td><td>薬師町（その他）・薬師町（下薬師）</td></tr>
    <tr><td>福井市</td><td><code>910-24</code><span class="search-alias">91024</span></td><td>11</td><td>味見河内町・南野津又町</td></tr>
    <tr><td>福井市</td><td><code>910-31</code><span class="search-alias">91031</span></td><td>39</td><td>テクノポート・島山梨子町</td></tr>
    <tr><td>福井市</td><td><code>910-32</code><span class="search-alias">91032</span></td><td>14</td><td>清水平町・中河内町</td></tr>
    <tr><td>福井市</td><td><code>910-33</code><span class="search-alias">91033</span></td><td>14</td><td>西二ツ屋町・南菅生町</td></tr>
    <tr><td>福井市</td><td><code>910-34</code><span class="search-alias">91034</span></td><td>5</td><td>大丹生町・小丹生町</td></tr>
    <tr><td>福井市</td><td><code>910-35</code><span class="search-alias">91035</span></td><td>22</td><td>二ツ屋町・西別所町</td></tr>
    <tr><td>福井市</td><td><code>910-36</code><span class="search-alias">91036</span></td><td>30</td><td>グリーンハイツ・田尻栃谷町</td></tr>
    <tr><td>福井市</td><td><code>918-00</code><span class="search-alias">91800</span></td><td>1</td><td></td></tr>
    <tr><td>福井市</td><td><code>918-80</code><span class="search-alias">91880</span></td><td>65</td><td>新下江守町・加茂緑苑町</td></tr>
    <tr><td>福井市</td><td><code>918-81</code><span class="search-alias">91881</span></td><td>46</td><td>三十八社町・江尻ケ丘町</td></tr>
    <tr><td>福井市</td><td><code>918-82</code><span class="search-alias">91882</span></td><td>33</td><td>フェア河増・南四ツ居町</td></tr>
    <tr><td>福井市</td><td><code>919-03</code><span class="search-alias">91903</span></td><td>22</td><td>下東郷町（新村）・北山新保町</td></tr>
    <tr><td>敦賀市</td><td><code>914-00</code><span class="search-alias">91400</span></td><td>64</td><td>泉ケ丘町・藤ケ丘町</td></tr>
    <tr><td>敦賀市</td><td><code>914-01</code><span class="search-alias">91401</span></td><td>20</td><td>みどりケ丘町・ひばりケ丘町</td></tr>
    <tr><td>敦賀市</td><td><code>914-02</code><span class="search-alias">91402</span></td><td>12</td><td>泉（東浦）・元比田</td></tr>
    <tr><td>敦賀市</td><td><code>914-03</code><span class="search-alias">91403</span></td><td>13</td><td>奥麻生・麻生口</td></tr>
    <tr><td>敦賀市</td><td><code>914-08</code><span class="search-alias">91408</span></td><td>26</td><td>新松島町・鋳物師町</td></tr>
    <tr><td>敦賀市</td><td><code>919-12</code><span class="search-alias">91912</span></td><td>1</td><td>白木</td></tr>
    <tr><td>小浜市</td><td><code>917-00</code><span class="search-alias">91700</span></td><td>81</td><td>小浜白鳥・小浜白鬚</td></tr>
    <tr><td>小浜市</td><td><code>917-01</code><span class="search-alias">91701</span></td><td>14</td><td>甲ケ崎・西小川</td></tr>
    <tr><td>小浜市</td><td><code>917-02</code><span class="search-alias">91702</span></td><td>23</td><td>三分一・四分一</td></tr>
    <tr><td>小浜市</td><td><code>917-03</code><span class="search-alias">91703</span></td><td>7</td><td>田茂谷・和多田</td></tr>
    <tr><td>大野市</td><td><code>912-00</code><span class="search-alias">91200</span></td><td>68</td><td>阿難祖地頭方・阿難祖領家</td></tr>
    <tr><td>大野市</td><td><code>912-01</code><span class="search-alias">91201</span></td><td>23</td><td>南六呂師・東勝原</td></tr>
    <tr><td>大野市</td><td><code>912-02</code><span class="search-alias">91202</span></td><td>17</td><td>朝日前坂・角野前坂</td></tr>
    <tr><td>大野市</td><td><code>912-04</code><span class="search-alias">91204</span></td><td>25</td><td>森政地頭・下若生子</td></tr>
    <tr><td>大野市</td><td><code>912-08</code><span class="search-alias">91208</span></td><td>17</td><td>下麻生嶋・上麻生嶋</td></tr>
    <tr><td>勝山市</td><td><code>911-00</code><span class="search-alias">91100</span></td><td>39</td><td>荒土町堀名中清水・野向町北野津又</td></tr>
    <tr><td>勝山市</td><td><code>911-08</code><span class="search-alias">91108</span></td><td>35</td><td>平泉寺町小矢谷・平泉寺町岩ケ野</td></tr>
    <tr><td>鯖江市</td><td><code>916-00</code><span class="search-alias">91600</span></td><td>73</td><td>三尾野出作町・つつじケ丘町</td></tr>
    <tr><td>鯖江市</td><td><code>916-11</code><span class="search-alias">91611</span></td><td>15</td><td>乙坂今北町・中戸口町</td></tr>
    <tr><td>鯖江市</td><td><code>916-12</code><span class="search-alias">91612</span></td><td>12</td><td>東清水町・上河内町</td></tr>
    <tr><td>あわら市</td><td><code>910-41</code><span class="search-alias">91041</span></td><td>27</td><td>堀江十楽・東善寺</td></tr>
    <tr><td>あわら市</td><td><code>910-42</code><span class="search-alias">91042</span></td><td>7</td><td>富津（北潟）・十三（城）</td></tr>
    <tr><td>あわら市</td><td><code>919-06</code><span class="search-alias">91906</span></td><td>18</td><td>河原井手・自由ケ丘</td></tr>
    <tr><td>あわら市</td><td><code>919-07</code><span class="search-alias">91907</span></td><td>23</td><td>権世市野々・畝市野々</td></tr>
    <tr><td>あわら市</td><td><code>919-08</code><span class="search-alias">91908</span></td><td>14</td><td>山西方寺・青ノ木</td></tr>
    <tr><td>あわら市</td><td><code>922-06</code><span class="search-alias">92206</span></td><td>1</td><td>吉崎</td></tr>
    <tr><td>越前市</td><td><code>915-00</code><span class="search-alias">91500</span></td><td>67</td><td>上真柄宮谷入会地・五分市町</td></tr>
    <tr><td>越前市</td><td><code>915-02</code><span class="search-alias">91502</span></td><td>46</td><td>粟田部町中央・東庄境町</td></tr>
    <tr><td>越前市</td><td><code>915-08</code><span class="search-alias">91508</span></td><td>66</td><td>富士見が丘・上四目町</td></tr>
    <tr><td>越前市</td><td><code>915-12</code><span class="search-alias">91512</span></td><td>27</td><td>下中津原町・中津原町</td></tr>
    <tr><td>坂井市</td><td><code>910-02</code><span class="search-alias">91002</span></td><td>50</td><td>丸岡町上竹田（その他）・丸岡町上竹田（曽谷）</td></tr>
    <tr><td>坂井市</td><td><code>910-03</code><span class="search-alias">91003</span></td><td>62</td><td>丸岡町上久米田・丸岡町磯部新保</td></tr>
    <tr><td>坂井市</td><td><code>913-00</code><span class="search-alias">91300</span></td><td>48</td><td>三国町米納津（テクノポート）・三国町山岸（テクノポート）</td></tr>
    <tr><td>坂井市</td><td><code>919-04</code><span class="search-alias">91904</span></td><td>66</td><td>春江町江留下宇和江・春江町江留上日の出</td></tr>
    <tr><td>坂井市</td><td><code>919-05</code><span class="search-alias">91905</span></td><td>35</td><td>坂井町木部新保・坂井町蔵垣内</td></tr>
    <tr><td>吉田郡永平寺町</td><td><code>910-11</code><span class="search-alias">91011</span></td><td>35</td><td>松岡西野中・松岡御公領</td></tr>
    <tr><td>吉田郡永平寺町</td><td><code>910-12</code><span class="search-alias">91012</span></td><td>22</td><td>けやき台・下浄法寺</td></tr>
    <tr><td>吉田郡永平寺町</td><td><code>910-13</code><span class="search-alias">91013</span></td><td>17</td><td>市右エ門島・せせらぎ</td></tr>
    <tr><td>今立郡池田町</td><td><code>910-25</code><span class="search-alias">91025</span></td><td>37</td><td>土合皿尾・安善寺</td></tr>
    <tr><td>南条郡南越前町</td><td><code>915-11</code><span class="search-alias">91511</span></td><td>10</td><td>糠（神土）・糠（杉山）</td></tr>
    <tr><td>南条郡南越前町</td><td><code>919-01</code><span class="search-alias">91901</span></td><td>27</td><td>南今庄・八乙女</td></tr>
    <tr><td>南条郡南越前町</td><td><code>919-02</code><span class="search-alias">91902</span></td><td>21</td><td>関ケ鼻・鋳物師</td></tr>
    <tr><td>丹生郡越前町</td><td><code>916-01</code><span class="search-alias">91601</span></td><td>42</td><td>宮の西団地・下糸生</td></tr>
    <tr><td>丹生郡越前町</td><td><code>916-02</code><span class="search-alias">91602</span></td><td>42</td><td>八田新保・宇須尾</td></tr>
    <tr><td>丹生郡越前町</td><td><code>916-03</code><span class="search-alias">91603</span></td><td>10</td><td>梨子ヶ平・城ケ谷</td></tr>
    <tr><td>丹生郡越前町</td><td><code>916-04</code><span class="search-alias">91604</span></td><td>8</td><td>午房ケ平・六呂師</td></tr>
    <tr><td>三方郡美浜町</td><td><code>919-11</code><span class="search-alias">91911</span></td><td>22</td><td>興道寺・久々子</td></tr>
    <tr><td>三方郡美浜町</td><td><code>919-12</code><span class="search-alias">91912</span></td><td>8</td><td>菅浜・丹生</td></tr>
    <tr><td>大飯郡高浜町</td><td><code>919-22</code><span class="search-alias">91922</span></td><td>23</td><td>紫水ケ丘・上車持</td></tr>
    <tr><td>大飯郡高浜町</td><td><code>919-23</code><span class="search-alias">91923</span></td><td>25</td><td>難波江・神野浦</td></tr>
    <tr><td>大飯郡おおい町</td><td><code>917-03</code><span class="search-alias">91703</span></td><td>17</td><td>名田庄虫鹿野・名田庄奥坂本</td></tr>
    <tr><td>大飯郡おおい町</td><td><code>919-21</code><span class="search-alias">91921</span></td><td>28</td><td>小車田・万願寺</td></tr>
    <tr><td>三方上中郡若狭町</td><td><code>919-13</code><span class="search-alias">91913</span></td><td>27</td><td>三十三団地・能登野</td></tr>
    <tr><td>三方上中郡若狭町</td><td><code>919-14</code><span class="search-alias">91914</span></td><td>9</td><td>島の内・塩坂越</td></tr>
    <tr><td>三方上中郡若狭町</td><td><code>919-15</code><span class="search-alias">91915</span></td><td>41</td><td>若狭テクノバレー・上野木</td></tr>
  </tbody>
</table>
</div>

### 山梨県（27 个市区町村，63 个号段，945 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>甲府市</td><td><code>400-00</code><span class="search-alias">40000</span></td><td>63</td><td>下積翠寺町・上条新居町</td></tr>
    <tr><td>甲府市</td><td><code>400-08</code><span class="search-alias">40008</span></td><td>47</td><td>下小河原町・下鍛冶屋町</td></tr>
    <tr><td>甲府市</td><td><code>400-12</code><span class="search-alias">40012</span></td><td>9</td><td>竹日向町・草鹿沢町</td></tr>
    <tr><td>甲府市</td><td><code>400-15</code><span class="search-alias">40015</span></td><td>8</td><td>下向山町・上向山町</td></tr>
    <tr><td>甲府市</td><td><code>409-37</code><span class="search-alias">40937</span></td><td>2</td><td>古関町・梯町</td></tr>
    <tr><td>富士吉田市</td><td><code>403-00</code><span class="search-alias">40300</span></td><td>21</td><td>ときわ台・上吉田東</td></tr>
    <tr><td>都留市</td><td><code>402-00</code><span class="search-alias">40200</span></td><td>34</td><td>十日市場・四日市場</td></tr>
    <tr><td>山梨市</td><td><code>404-00</code><span class="search-alias">40400</span></td><td>13</td><td>牧丘町千野々宮・牧丘町城古寺</td></tr>
    <tr><td>山梨市</td><td><code>404-02</code><span class="search-alias">40402</span></td><td>6</td><td>三富下荻原・三富下釜口</td></tr>
    <tr><td>山梨市</td><td><code>405-00</code><span class="search-alias">40500</span></td><td>35</td><td>東後屋敷・一町田中</td></tr>
    <tr><td>大月市</td><td><code>401-00</code><span class="search-alias">40100</span></td><td>18</td><td>賑岡町ゆりケ丘・笹子町黒野田</td></tr>
    <tr><td>大月市</td><td><code>409-05</code><span class="search-alias">40905</span></td><td>6</td><td>梁川町綱の上・梁川町塩瀬</td></tr>
    <tr><td>大月市</td><td><code>409-06</code><span class="search-alias">40906</span></td><td>15</td><td>猿橋町朝日小沢・猿橋町伊良原</td></tr>
    <tr><td>韮崎市</td><td><code>407-00</code><span class="search-alias">40700</span></td><td>38</td><td>大草町下條西割・龍岡町若尾新田</td></tr>
    <tr><td>韮崎市</td><td><code>407-01</code><span class="search-alias">40701</span></td><td>6</td><td>穂坂町宮久保・穂坂町上今井</td></tr>
    <tr><td>韮崎市</td><td><code>407-02</code><span class="search-alias">40702</span></td><td>3</td><td>中田町小田川・中田町中條</td></tr>
    <tr><td>南アルプス市</td><td><code>400-02</code><span class="search-alias">40002</span></td><td>23</td><td>曲輪田新田・芦安安通</td></tr>
    <tr><td>南アルプス市</td><td><code>400-03</code><span class="search-alias">40003</span></td><td>23</td><td>あやめが丘・上市之瀬</td></tr>
    <tr><td>南アルプス市</td><td><code>400-04</code><span class="search-alias">40004</span></td><td>19</td><td>下宮地・東南湖</td></tr>
    <tr><td>北杜市</td><td><code>407-03</code><span class="search-alias">40703</span></td><td>5</td><td>大泉町西井出８２４０−１（美森、たかね荘、清泉寮、サンメドウズスキー場）・須玉町下津金</td></tr>
    <tr><td>北杜市</td><td><code>408-00</code><span class="search-alias">40800</span></td><td>31</td><td>高根町箕輪新町・長坂町大井ケ森</td></tr>
    <tr><td>北杜市</td><td><code>408-01</code><span class="search-alias">40801</span></td><td>12</td><td>須玉町若神子新町・須玉町大豆生田</td></tr>
    <tr><td>北杜市</td><td><code>408-02</code><span class="search-alias">40802</span></td><td>7</td><td>明野町浅尾新田・明野町三之蔵</td></tr>
    <tr><td>北杜市</td><td><code>408-03</code><span class="search-alias">40803</span></td><td>16</td><td>白州町上教来石・白州町下教来石</td></tr>
    <tr><td>北杜市</td><td><code>409-15</code><span class="search-alias">40915</span></td><td>2</td><td>大泉町西井出（その他）・大泉町谷戸</td></tr>
    <tr><td>甲斐市</td><td><code>400-01</code><span class="search-alias">40001</span></td><td>25</td><td>富竹新田・団子新居</td></tr>
    <tr><td>甲斐市</td><td><code>400-11</code><span class="search-alias">40011</span></td><td>15</td><td>亀沢（大明神、６９４９番地）・亀沢（その他）</td></tr>
    <tr><td>笛吹市</td><td><code>405-00</code><span class="search-alias">40500</span></td><td>27</td><td>一宮町上矢作・一宮町北都塚</td></tr>
    <tr><td>笛吹市</td><td><code>406-00</code><span class="search-alias">40600</span></td><td>31</td><td>春日居町熊野堂・石和町四日市場</td></tr>
    <tr><td>笛吹市</td><td><code>406-08</code><span class="search-alias">40608</span></td><td>37</td><td>御坂町大野寺・境川町坊ケ峰</td></tr>
    <tr><td>笛吹市</td><td><code>409-37</code><span class="search-alias">40937</span></td><td>4</td><td>芦川町新井原・芦川町上芦川</td></tr>
    <tr><td>上野原市</td><td><code>401-02</code><span class="search-alias">40102</span></td><td>1</td><td>秋山</td></tr>
    <tr><td>上野原市</td><td><code>409-01</code><span class="search-alias">40901</span></td><td>21</td><td>コモアしおつ・上野原</td></tr>
    <tr><td>甲州市</td><td><code>404-00</code><span class="search-alias">40400</span></td><td>27</td><td>塩山中萩原（その他）・塩山小屋敷（その他）</td></tr>
    <tr><td>甲州市</td><td><code>404-02</code><span class="search-alias">40402</span></td><td>1</td><td>塩山小屋敷（滑沢）</td></tr>
    <tr><td>甲州市</td><td><code>409-12</code><span class="search-alias">40912</span></td><td>8</td><td>塩山上萩原（４０５１、４７８３、４７８４、すずらん荘、東電上部ダム）・塩山牛奥（５５３２〜５５５０、奥野田開拓、嵯峨塩開拓、嵯峨塩温泉）</td></tr>
    <tr><td>甲州市</td><td><code>409-13</code><span class="search-alias">40913</span></td><td>13</td><td>塩山牛奥（５２８８、５２８８−１、５２８８−３、５２８９、５２８９−２、５２８９−１５）・勝沼町下岩崎</td></tr>
    <tr><td>中央市</td><td><code>400-15</code><span class="search-alias">40015</span></td><td>5</td><td>大鳥居・木原</td></tr>
    <tr><td>中央市</td><td><code>409-38</code><span class="search-alias">40938</span></td><td>23</td><td>臼井阿原・今福新田</td></tr>
    <tr><td>西八代郡市川三郷町</td><td><code>409-32</code><span class="search-alias">40932</span></td><td>9</td><td>鴨狩津向・葛籠沢</td></tr>
    <tr><td>西八代郡市川三郷町</td><td><code>409-36</code><span class="search-alias">40936</span></td><td>16</td><td>市川大門・下大鳥居</td></tr>
    <tr><td>南巨摩郡早川町</td><td><code>409-27</code><span class="search-alias">40927</span></td><td>22</td><td>京ケ島・奈良田</td></tr>
    <tr><td>南巨摩郡身延町</td><td><code>409-24</code><span class="search-alias">40924</span></td><td>11</td><td>下八木沢・上八木沢</td></tr>
    <tr><td>南巨摩郡身延町</td><td><code>409-25</code><span class="search-alias">40925</span></td><td>14</td><td>小田船原・波木井</td></tr>
    <tr><td>南巨摩郡身延町</td><td><code>409-29</code><span class="search-alias">40929</span></td><td>15</td><td>市之瀬・桃ケ窪</td></tr>
    <tr><td>南巨摩郡身延町</td><td><code>409-31</code><span class="search-alias">40931</span></td><td>21</td><td>大磯小磯・切房木</td></tr>
    <tr><td>南巨摩郡身延町</td><td><code>409-33</code><span class="search-alias">40933</span></td><td>10</td><td>日向南沢・下田原</td></tr>
    <tr><td>南巨摩郡身延町</td><td><code>409-34</code><span class="search-alias">40934</span></td><td>11</td><td>八日市場・古長谷</td></tr>
    <tr><td>南巨摩郡南部町</td><td><code>409-21</code><span class="search-alias">40921</span></td><td>4</td><td>楮根・万沢</td></tr>
    <tr><td>南巨摩郡南部町</td><td><code>409-22</code><span class="search-alias">40922</span></td><td>7</td><td>柳島・中野</td></tr>
    <tr><td>南巨摩郡南部町</td><td><code>409-23</code><span class="search-alias">40923</span></td><td>5</td><td>上佐野・下佐野</td></tr>
    <tr><td>南巨摩郡富士川町</td><td><code>400-05</code><span class="search-alias">40005</span></td><td>12</td><td>天神中條・青柳町</td></tr>
    <tr><td>南巨摩郡富士川町</td><td><code>400-06</code><span class="search-alias">40006</span></td><td>8</td><td>駅前通・長知沢</td></tr>
    <tr><td>中巨摩郡昭和町</td><td><code>409-38</code><span class="search-alias">40938</span></td><td>12</td><td>紙漉阿原・西条新田</td></tr>
    <tr><td>南都留郡道志村</td><td><code>402-02</code><span class="search-alias">40202</span></td><td>27</td><td>下善之木・上善之木</td></tr>
    <tr><td>南都留郡西桂町</td><td><code>403-00</code><span class="search-alias">40300</span></td><td>4</td><td>下暮地・小沼</td></tr>
    <tr><td>南都留郡忍野村</td><td><code>401-05</code><span class="search-alias">40105</span></td><td>3</td><td>内野・忍草</td></tr>
    <tr><td>南都留郡山中湖村</td><td><code>401-05</code><span class="search-alias">40105</span></td><td>3</td><td>山中・平野</td></tr>
    <tr><td>南都留郡鳴沢村</td><td><code>401-03</code><span class="search-alias">40103</span></td><td>1</td><td>鳴沢村一円</td></tr>
    <tr><td>南都留郡富士河口湖町</td><td><code>401-03</code><span class="search-alias">40103</span></td><td>15</td><td>富士ケ嶺・西湖西</td></tr>
    <tr><td>北都留郡小菅村</td><td><code>409-01</code><span class="search-alias">40901</span></td><td>1</td><td>小菅村の次に１〜６６３番地がくる場合</td></tr>
    <tr><td>北都留郡小菅村</td><td><code>409-02</code><span class="search-alias">40902</span></td><td>2</td><td>小菅村の次に６６４番地以降がくる場合</td></tr>
    <tr><td>北都留郡丹波山村</td><td><code>409-03</code><span class="search-alias">40903</span></td><td>15</td><td>杉奈久保・押垣外</td></tr>
  </tbody>
</table>
</div>

### 長野県（77 个市区町村，180 个号段，1695 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>長野市</td><td><code>380-08</code><span class="search-alias">38008</span></td><td>64</td><td>鶴賀（南千歳町）・鶴賀（西鶴賀町）</td></tr>
    <tr><td>長野市</td><td><code>380-09</code><span class="search-alias">38009</span></td><td>38</td><td>鶴賀（七瀬南部）・鶴賀（七瀬中町）</td></tr>
    <tr><td>長野市</td><td><code>381-00</code><span class="search-alias">38100</span></td><td>63</td><td>浅川押田・若槻西条</td></tr>
    <tr><td>長野市</td><td><code>381-01</code><span class="search-alias">38101</span></td><td>4</td><td>若穂牛島（その他）・若穂綿内</td></tr>
    <tr><td>長野市</td><td><code>381-12</code><span class="search-alias">38112</span></td><td>16</td><td>松代町小島田・松代町東寺尾</td></tr>
    <tr><td>長野市</td><td><code>381-22</code><span class="search-alias">38122</span></td><td>33</td><td>青木島町青木島乙・川中島町四ツ屋</td></tr>
    <tr><td>長野市</td><td><code>381-23</code><span class="search-alias">38123</span></td><td>16</td><td>信更町田野口・信更町氷ノ田</td></tr>
    <tr><td>長野市</td><td><code>381-24</code><span class="search-alias">38124</span></td><td>17</td><td>信州新町山穂刈・信州新町下市場</td></tr>
    <tr><td>長野市</td><td><code>381-27</code><span class="search-alias">38127</span></td><td>5</td><td>大岡弘崎・大岡中牧</td></tr>
    <tr><td>長野市</td><td><code>381-31</code><span class="search-alias">38131</span></td><td>6</td><td>七二会戊・七二会丁</td></tr>
    <tr><td>長野市</td><td><code>381-32</code><span class="search-alias">38132</span></td><td>5</td><td>中条日下野・中条御山里</td></tr>
    <tr><td>長野市</td><td><code>381-41</code><span class="search-alias">38141</span></td><td>4</td><td>戸隠豊岡・戸隠祖山</td></tr>
    <tr><td>長野市</td><td><code>381-43</code><span class="search-alias">38143</span></td><td>3</td><td>鬼無里日下野・鬼無里日影</td></tr>
    <tr><td>長野市</td><td><code>388-80</code><span class="search-alias">38880</span></td><td>18</td><td>篠ノ井布施高田・篠ノ井布施五明</td></tr>
    <tr><td>長野市</td><td><code>389-11</code><span class="search-alias">38911</span></td><td>7</td><td>豊野町南郷・豊野町豊野</td></tr>
    <tr><td>松本市</td><td><code>390-02</code><span class="search-alias">39002</span></td><td>2</td><td>入山辺・里山辺</td></tr>
    <tr><td>松本市</td><td><code>390-03</code><span class="search-alias">39003</span></td><td>13</td><td>岡田下岡田・岡田伊深</td></tr>
    <tr><td>松本市</td><td><code>390-08</code><span class="search-alias">39008</span></td><td>53</td><td>石芝（１、２丁目）・宮渕本村</td></tr>
    <tr><td>松本市</td><td><code>390-11</code><span class="search-alias">39011</span></td><td>2</td><td>空港東・今井</td></tr>
    <tr><td>松本市</td><td><code>390-12</code><span class="search-alias">39012</span></td><td>3</td><td>新村・和田</td></tr>
    <tr><td>松本市</td><td><code>390-14</code><span class="search-alias">39014</span></td><td>1</td><td>波田</td></tr>
    <tr><td>松本市</td><td><code>390-15</code><span class="search-alias">39015</span></td><td>13</td><td>安曇（大野田）・安曇（宮の原）</td></tr>
    <tr><td>松本市</td><td><code>390-16</code><span class="search-alias">39016</span></td><td>1</td><td>奈川</td></tr>
    <tr><td>松本市</td><td><code>390-17</code><span class="search-alias">39017</span></td><td>3</td><td>梓川上野・梓川倭</td></tr>
    <tr><td>松本市</td><td><code>399-00</code><span class="search-alias">39900</span></td><td>25</td><td>石芝（３、４丁目）・村井町北</td></tr>
    <tr><td>松本市</td><td><code>399-74</code><span class="search-alias">39974</span></td><td>13</td><td>保福寺町・刈谷原町</td></tr>
    <tr><td>上田市</td><td><code>386-00</code><span class="search-alias">38600</span></td><td>28</td><td>二の丸・中央北</td></tr>
    <tr><td>上田市</td><td><code>386-01</code><span class="search-alias">38601</span></td><td>5</td><td>林之郷・蒼久保</td></tr>
    <tr><td>上田市</td><td><code>386-03</code><span class="search-alias">38603</span></td><td>3</td><td>鹿教湯温泉・平井</td></tr>
    <tr><td>上田市</td><td><code>386-04</code><span class="search-alias">38604</span></td><td>11</td><td>下丸子・藤原田</td></tr>
    <tr><td>上田市</td><td><code>386-05</code><span class="search-alias">38605</span></td><td>8</td><td>武石小沢根・武石上本入</td></tr>
    <tr><td>上田市</td><td><code>386-11</code><span class="search-alias">38611</span></td><td>8</td><td>下之条・上田原</td></tr>
    <tr><td>上田市</td><td><code>386-12</code><span class="search-alias">38612</span></td><td>4</td><td>下之郷乙・下之郷</td></tr>
    <tr><td>上田市</td><td><code>386-13</code><span class="search-alias">38613</span></td><td>7</td><td>八木沢・舞田</td></tr>
    <tr><td>上田市</td><td><code>386-14</code><span class="search-alias">38614</span></td><td>7</td><td>別所温泉・山田</td></tr>
    <tr><td>上田市</td><td><code>386-15</code><span class="search-alias">38615</span></td><td>6</td><td>上室賀・仁古田</td></tr>
    <tr><td>上田市</td><td><code>386-22</code><span class="search-alias">38622</span></td><td>4</td><td>真田町本原・真田町傍陽</td></tr>
    <tr><td>岡谷市</td><td><code>394-00</code><span class="search-alias">39400</span></td><td>45</td><td>岡谷市の次に番地がくる場合・長地片間町</td></tr>
    <tr><td>飯田市</td><td><code>395-00</code><span class="search-alias">39500</span></td><td>63</td><td>東中央通り・羽場上河原</td></tr>
    <tr><td>飯田市</td><td><code>395-01</code><span class="search-alias">39501</span></td><td>7</td><td>三日市場・下殿岡</td></tr>
    <tr><td>飯田市</td><td><code>395-02</code><span class="search-alias">39502</span></td><td>5</td><td>山本二ツ山団地・久米</td></tr>
    <tr><td>飯田市</td><td><code>395-08</code><span class="search-alias">39508</span></td><td>21</td><td>松尾常盤台・松尾新井</td></tr>
    <tr><td>飯田市</td><td><code>399-12</code><span class="search-alias">39912</span></td><td>1</td><td>南信濃南和田（万古）</td></tr>
    <tr><td>飯田市</td><td><code>399-13</code><span class="search-alias">39913</span></td><td>3</td><td>南信濃南和田（その他）・南信濃八重河内</td></tr>
    <tr><td>飯田市</td><td><code>399-14</code><span class="search-alias">39914</span></td><td>2</td><td>南信濃木沢・上村</td></tr>
    <tr><td>飯田市</td><td><code>399-22</code><span class="search-alias">39922</span></td><td>3</td><td>龍江・千栄</td></tr>
    <tr><td>飯田市</td><td><code>399-24</code><span class="search-alias">39924</span></td><td>4</td><td>伊豆木・川路</td></tr>
    <tr><td>飯田市</td><td><code>399-25</code><span class="search-alias">39925</span></td><td>6</td><td>長野原・上川路</td></tr>
    <tr><td>飯田市</td><td><code>399-26</code><span class="search-alias">39926</span></td><td>9</td><td>下久堅柿野沢・下久堅知久平</td></tr>
    <tr><td>諏訪市</td><td><code>392-00</code><span class="search-alias">39200</span></td><td>25</td><td>湖岸通り・小和田南</td></tr>
    <tr><td>諏訪市</td><td><code>392-01</code><span class="search-alias">39201</span></td><td>1</td><td>湖南</td></tr>
    <tr><td>須坂市</td><td><code>382-00</code><span class="search-alias">38200</span></td><td>69</td><td>光ケ丘ニュータウン・須坂ハイランド町</td></tr>
    <tr><td>須坂市</td><td><code>382-09</code><span class="search-alias">38209</span></td><td>29</td><td>仁礼（その他）・北相之島</td></tr>
    <tr><td>須坂市</td><td><code>386-22</code><span class="search-alias">38622</span></td><td>1</td><td>仁礼（３１５３−１〜３１５３−１１００「峰の原高原」）</td></tr>
    <tr><td>小諸市</td><td><code>384-00</code><span class="search-alias">38400</span></td><td>70</td><td>ひばりケ丘・富士見平</td></tr>
    <tr><td>小諸市</td><td><code>384-08</code><span class="search-alias">38408</span></td><td>9</td><td>御影新田・滋野甲</td></tr>
    <tr><td>伊那市</td><td><code>396-00</code><span class="search-alias">39600</span></td><td>30</td><td>ますみヶ丘・荒井内の萱</td></tr>
    <tr><td>伊那市</td><td><code>396-01</code><span class="search-alias">39601</span></td><td>4</td><td>美原・美篶</td></tr>
    <tr><td>伊那市</td><td><code>396-02</code><span class="search-alias">39602</span></td><td>7</td><td>高遠町東高遠・高遠町上山田</td></tr>
    <tr><td>伊那市</td><td><code>396-03</code><span class="search-alias">39603</span></td><td>5</td><td>高遠町長藤（その他）・高遠町荊口</td></tr>
    <tr><td>伊那市</td><td><code>396-04</code><span class="search-alias">39604</span></td><td>7</td><td>長谷市野瀬・長谷黒河内</td></tr>
    <tr><td>伊那市</td><td><code>396-06</code><span class="search-alias">39606</span></td><td>1</td><td>富県</td></tr>
    <tr><td>伊那市</td><td><code>399-44</code><span class="search-alias">39944</span></td><td>2</td><td>西春近・東春近</td></tr>
    <tr><td>駒ヶ根市</td><td><code>399-41</code><span class="search-alias">39941</span></td><td>16</td><td>下平（その他）・上穂栄町</td></tr>
    <tr><td>駒ヶ根市</td><td><code>399-42</code><span class="search-alias">39942</span></td><td>2</td><td>下平（２０７０〜２１１９、２３０９〜２３１１、２４１９、２４２１〜２４２６、２４３３〜２４５０）・中沢</td></tr>
    <tr><td>駒ヶ根市</td><td><code>399-43</code><span class="search-alias">39943</span></td><td>1</td><td>東伊那</td></tr>
    <tr><td>中野市</td><td><code>383-00</code><span class="search-alias">38300</span></td><td>45</td><td>田上（その他）・三好町</td></tr>
    <tr><td>中野市</td><td><code>389-21</code><span class="search-alias">38921</span></td><td>4</td><td>上今井・穴田</td></tr>
    <tr><td>中野市</td><td><code>389-23</code><span class="search-alias">38923</span></td><td>1</td><td>田上</td></tr>
    <tr><td>大町市</td><td><code>398-00</code><span class="search-alias">39800</span></td><td>5</td><td>常盤・大町</td></tr>
    <tr><td>大町市</td><td><code>399-73</code><span class="search-alias">39973</span></td><td>2</td><td>八坂菖蒲・八坂</td></tr>
    <tr><td>大町市</td><td><code>399-91</code><span class="search-alias">39991</span></td><td>1</td><td>美麻</td></tr>
    <tr><td>飯山市</td><td><code>389-22</code><span class="search-alias">38922</span></td><td>18</td><td>斑尾高原・野坂田</td></tr>
    <tr><td>飯山市</td><td><code>389-23</code><span class="search-alias">38923</span></td><td>2</td><td>瑞穂豊・瑞穂</td></tr>
    <tr><td>飯山市</td><td><code>389-24</code><span class="search-alias">38924</span></td><td>8</td><td>中曽根・常郷</td></tr>
    <tr><td>飯山市</td><td><code>389-26</code><span class="search-alias">38926</span></td><td>2</td><td>一山・照岡</td></tr>
    <tr><td>茅野市</td><td><code>391-00</code><span class="search-alias">39100</span></td><td>9</td><td>仲町・城山</td></tr>
    <tr><td>茅野市</td><td><code>391-02</code><span class="search-alias">39102</span></td><td>6</td><td>北山（渋御殿湯・渋の湯）・中大塩</td></tr>
    <tr><td>茅野市</td><td><code>391-03</code><span class="search-alias">39103</span></td><td>1</td><td>北山（その他）</td></tr>
    <tr><td>塩尻市</td><td><code>399-00</code><span class="search-alias">39900</span></td><td>1</td><td>片丘（３６３５、３６８０、５７９４、６１１４番地）</td></tr>
    <tr><td>塩尻市</td><td><code>399-06</code><span class="search-alias">39906</span></td><td>1</td><td>北小野</td></tr>
    <tr><td>塩尻市</td><td><code>399-07</code><span class="search-alias">39907</span></td><td>35</td><td>片丘（その他）・大門（番地）</td></tr>
    <tr><td>塩尻市</td><td><code>399-63</code><span class="search-alias">39963</span></td><td>3</td><td>木曽平沢・奈良井</td></tr>
    <tr><td>塩尻市</td><td><code>399-64</code><span class="search-alias">39964</span></td><td>2</td><td>宗賀・洗馬</td></tr>
    <tr><td>佐久市</td><td><code>384-03</code><span class="search-alias">38403</span></td><td>7</td><td>下小田切・上小田切</td></tr>
    <tr><td>佐久市</td><td><code>384-04</code><span class="search-alias">38404</span></td><td>4</td><td>三分・田口</td></tr>
    <tr><td>佐久市</td><td><code>384-06</code><span class="search-alias">38406</span></td><td>2</td><td>入澤・平林</td></tr>
    <tr><td>佐久市</td><td><code>384-21</code><span class="search-alias">38421</span></td><td>7</td><td>御馬寄・塩名田</td></tr>
    <tr><td>佐久市</td><td><code>384-22</code><span class="search-alias">38422</span></td><td>6</td><td>茂田井・協和</td></tr>
    <tr><td>佐久市</td><td><code>385-00</code><span class="search-alias">38500</span></td><td>45</td><td>佐久平駅北・佐久平駅東</td></tr>
    <tr><td>千曲市</td><td><code>387-00</code><span class="search-alias">38700</span></td><td>20</td><td>鋳物師屋・稲荷山</td></tr>
    <tr><td>千曲市</td><td><code>389-08</code><span class="search-alias">38908</span></td><td>14</td><td>上山田温泉・戸倉温泉</td></tr>
    <tr><td>東御市</td><td><code>389-04</code><span class="search-alias">38904</span></td><td>7</td><td>八重原・下之城</td></tr>
    <tr><td>東御市</td><td><code>389-05</code><span class="search-alias">38905</span></td><td>16</td><td>滋野（乙）・滋野（甲）</td></tr>
    <tr><td>安曇野市</td><td><code>399-71</code><span class="search-alias">39971</span></td><td>5</td><td>明科中川手・明科南陸郷</td></tr>
    <tr><td>安曇野市</td><td><code>399-81</code><span class="search-alias">39981</span></td><td>3</td><td>三郷明盛・三郷小倉</td></tr>
    <tr><td>安曇野市</td><td><code>399-82</code><span class="search-alias">39982</span></td><td>8</td><td>豊科南穂高・豊科田沢</td></tr>
    <tr><td>安曇野市</td><td><code>399-83</code><span class="search-alias">39983</span></td><td>5</td><td>穂高北穂高・穂高柏原</td></tr>
    <tr><td>南佐久郡小海町</td><td><code>384-11</code><span class="search-alias">38411</span></td><td>6</td><td>東馬流・千代里</td></tr>
    <tr><td>南佐久郡川上村</td><td><code>384-14</code><span class="search-alias">38414</span></td><td>9</td><td>川端下・大深山</td></tr>
    <tr><td>南佐久郡南牧村</td><td><code>384-13</code><span class="search-alias">38413</span></td><td>7</td><td>野辺山・海ノ口</td></tr>
    <tr><td>南佐久郡南相木村</td><td><code>384-12</code><span class="search-alias">38412</span></td><td>1</td><td>南相木村一円</td></tr>
    <tr><td>南佐久郡北相木村</td><td><code>384-12</code><span class="search-alias">38412</span></td><td>1</td><td>北相木村一円</td></tr>
    <tr><td>南佐久郡佐久穂町</td><td><code>384-05</code><span class="search-alias">38405</span></td><td>3</td><td>大日向・海瀬</td></tr>
    <tr><td>南佐久郡佐久穂町</td><td><code>384-06</code><span class="search-alias">38406</span></td><td>5</td><td>高野町・平林</td></tr>
    <tr><td>南佐久郡佐久穂町</td><td><code>384-07</code><span class="search-alias">38407</span></td><td>4</td><td>千代里・八郡</td></tr>
    <tr><td>北佐久郡軽井沢町</td><td><code>389-01</code><span class="search-alias">38901</span></td><td>10</td><td>軽井沢（その他）・軽井沢（大字）</td></tr>
    <tr><td>北佐久郡御代田町</td><td><code>389-02</code><span class="search-alias">38902</span></td><td>9</td><td>御代田・馬瀬口</td></tr>
    <tr><td>北佐久郡立科町</td><td><code>384-22</code><span class="search-alias">38422</span></td><td>1</td><td>茂田井（その他）</td></tr>
    <tr><td>北佐久郡立科町</td><td><code>384-23</code><span class="search-alias">38423</span></td><td>10</td><td>茂田井（１〜５００「２１１番地を除く」「古町」、２５２７〜２５２９「土遠」）・芦田八ケ野（その他）</td></tr>
    <tr><td>北佐久郡立科町</td><td><code>391-03</code><span class="search-alias">39103</span></td><td>1</td><td>芦田八ケ野（１５１９〜１６３５）・池の平</td></tr>
    <tr><td>小県郡青木村</td><td><code>386-16</code><span class="search-alias">38616</span></td><td>8</td><td>奈良本・沓掛</td></tr>
    <tr><td>小県郡長和町</td><td><code>386-06</code><span class="search-alias">38606</span></td><td>4</td><td>長久保・大門</td></tr>
    <tr><td>小県郡長和町</td><td><code>386-07</code><span class="search-alias">38607</span></td><td>1</td><td>和田</td></tr>
    <tr><td>諏訪郡下諏訪町</td><td><code>393-00</code><span class="search-alias">39300</span></td><td>69</td><td>横町木の下・小湯の上</td></tr>
    <tr><td>諏訪郡富士見町</td><td><code>391-00</code><span class="search-alias">39100</span></td><td>1</td><td>富士見（入笠湖）</td></tr>
    <tr><td>諏訪郡富士見町</td><td><code>399-01</code><span class="search-alias">39901</span></td><td>2</td><td>落合（３０６０、３６００〜４６００番地）・境</td></tr>
    <tr><td>諏訪郡富士見町</td><td><code>399-02</code><span class="search-alias">39902</span></td><td>5</td><td>富士見（その他）・落合（その他）</td></tr>
    <tr><td>諏訪郡原村</td><td><code>391-01</code><span class="search-alias">39101</span></td><td>16</td><td>ペンション・やつがね</td></tr>
    <tr><td>上伊那郡辰野町</td><td><code>399-04</code><span class="search-alias">39904</span></td><td>9</td><td>伊那富・中央</td></tr>
    <tr><td>上伊那郡辰野町</td><td><code>399-05</code><span class="search-alias">39905</span></td><td>2</td><td>上島・横川</td></tr>
    <tr><td>上伊那郡辰野町</td><td><code>399-06</code><span class="search-alias">39906</span></td><td>1</td><td>小野</td></tr>
    <tr><td>上伊那郡箕輪町</td><td><code>399-46</code><span class="search-alias">39946</span></td><td>6</td><td>東箕輪・三日町</td></tr>
    <tr><td>上伊那郡飯島町</td><td><code>399-37</code><span class="search-alias">39937</span></td><td>6</td><td>七久保・日曽利</td></tr>
    <tr><td>上伊那郡南箕輪村</td><td><code>399-45</code><span class="search-alias">39945</span></td><td>1</td><td>南箕輪村一円</td></tr>
    <tr><td>上伊那郡中川村</td><td><code>399-38</code><span class="search-alias">39938</span></td><td>5</td><td>片桐・大草</td></tr>
    <tr><td>上伊那郡宮田村</td><td><code>399-43</code><span class="search-alias">39943</span></td><td>1</td><td>宮田村一円</td></tr>
    <tr><td>下伊那郡松川町</td><td><code>399-33</code><span class="search-alias">39933</span></td><td>5</td><td>元大島・上片桐</td></tr>
    <tr><td>下伊那郡高森町</td><td><code>399-31</code><span class="search-alias">39931</span></td><td>8</td><td>下市田・上市田</td></tr>
    <tr><td>下伊那郡阿南町</td><td><code>399-15</code><span class="search-alias">39915</span></td><td>6</td><td>富草・東條</td></tr>
    <tr><td>下伊那郡阿南町</td><td><code>399-16</code><span class="search-alias">39916</span></td><td>2</td><td>新野・和合</td></tr>
    <tr><td>下伊那郡阿智村</td><td><code>395-03</code><span class="search-alias">39503</span></td><td>6</td><td>駒場・伍和</td></tr>
    <tr><td>下伊那郡阿智村</td><td><code>395-04</code><span class="search-alias">39504</span></td><td>1</td><td>清内路</td></tr>
    <tr><td>下伊那郡阿智村</td><td><code>395-05</code><span class="search-alias">39505</span></td><td>1</td><td>浪合</td></tr>
    <tr><td>下伊那郡平谷村</td><td><code>395-06</code><span class="search-alias">39506</span></td><td>1</td><td>平谷村一円</td></tr>
    <tr><td>下伊那郡根羽村</td><td><code>395-07</code><span class="search-alias">39507</span></td><td>1</td><td>根羽村一円</td></tr>
    <tr><td>下伊那郡下條村</td><td><code>399-21</code><span class="search-alias">39921</span></td><td>3</td><td>陽皐・睦沢</td></tr>
    <tr><td>下伊那郡売木村</td><td><code>399-16</code><span class="search-alias">39916</span></td><td>1</td><td>売木村一円</td></tr>
    <tr><td>下伊那郡天龍村</td><td><code>399-12</code><span class="search-alias">39912</span></td><td>4</td><td>平岡・長島</td></tr>
    <tr><td>下伊那郡泰阜村</td><td><code>399-18</code><span class="search-alias">39918</span></td><td>1</td><td>泰阜村一円</td></tr>
    <tr><td>下伊那郡喬木村</td><td><code>395-11</code><span class="search-alias">39511</span></td><td>9</td><td>加々須・大和知</td></tr>
    <tr><td>下伊那郡豊丘村</td><td><code>399-32</code><span class="search-alias">39932</span></td><td>3</td><td>河野（その他）・神稲</td></tr>
    <tr><td>下伊那郡豊丘村</td><td><code>399-33</code><span class="search-alias">39933</span></td><td>1</td><td>河野</td></tr>
    <tr><td>下伊那郡大鹿村</td><td><code>399-35</code><span class="search-alias">39935</span></td><td>3</td><td>大河原・鹿塩</td></tr>
    <tr><td>木曽郡上松町</td><td><code>399-56</code><span class="search-alias">39956</span></td><td>10</td><td>本町通り・駅前通り</td></tr>
    <tr><td>木曽郡南木曽町</td><td><code>399-53</code><span class="search-alias">39953</span></td><td>4</td><td>吾妻・読書</td></tr>
    <tr><td>木曽郡木祖村</td><td><code>399-62</code><span class="search-alias">39962</span></td><td>4</td><td>小木曽・薮原</td></tr>
    <tr><td>木曽郡王滝村</td><td><code>397-02</code><span class="search-alias">39702</span></td><td>1</td><td>王滝村一円</td></tr>
    <tr><td>木曽郡大桑村</td><td><code>399-55</code><span class="search-alias">39955</span></td><td>5</td><td>須原・長野</td></tr>
    <tr><td>木曽郡木曽町</td><td><code>397-00</code><span class="search-alias">39700</span></td><td>4</td><td>新開福・新開</td></tr>
    <tr><td>木曽郡木曽町</td><td><code>397-01</code><span class="search-alias">39701</span></td><td>1</td><td>三岳</td></tr>
    <tr><td>木曽郡木曽町</td><td><code>397-03</code><span class="search-alias">39703</span></td><td>2</td><td>開田高原西野・開田高原末川</td></tr>
    <tr><td>木曽郡木曽町</td><td><code>399-61</code><span class="search-alias">39961</span></td><td>1</td><td>日義</td></tr>
    <tr><td>東筑摩郡麻績村</td><td><code>399-77</code><span class="search-alias">39977</span></td><td>3</td><td>麻・日</td></tr>
    <tr><td>東筑摩郡生坂村</td><td><code>399-72</code><span class="search-alias">39972</span></td><td>3</td><td>生坂村の次に番地がくる場合・北陸郷</td></tr>
    <tr><td>東筑摩郡生坂村</td><td><code>399-73</code><span class="search-alias">39973</span></td><td>1</td><td>東広津</td></tr>
    <tr><td>東筑摩郡山形村</td><td><code>390-13</code><span class="search-alias">39013</span></td><td>1</td><td>山形村一円</td></tr>
    <tr><td>東筑摩郡朝日村</td><td><code>390-11</code><span class="search-alias">39011</span></td><td>5</td><td>西洗馬・小野沢</td></tr>
    <tr><td>東筑摩郡筑北村</td><td><code>399-75</code><span class="search-alias">39975</span></td><td>5</td><td>大沢新田・乱橋</td></tr>
    <tr><td>東筑摩郡筑北村</td><td><code>399-76</code><span class="search-alias">39976</span></td><td>1</td><td>坂北</td></tr>
    <tr><td>東筑摩郡筑北村</td><td><code>399-77</code><span class="search-alias">39977</span></td><td>1</td><td>坂井</td></tr>
    <tr><td>北安曇郡池田町</td><td><code>399-86</code><span class="search-alias">39986</span></td><td>6</td><td>広津・中鵜</td></tr>
    <tr><td>北安曇郡松川村</td><td><code>399-85</code><span class="search-alias">39985</span></td><td>1</td><td>松川村一円</td></tr>
    <tr><td>北安曇郡白馬村</td><td><code>399-92</code><span class="search-alias">39992</span></td><td>1</td><td>神城</td></tr>
    <tr><td>北安曇郡白馬村</td><td><code>399-93</code><span class="search-alias">39993</span></td><td>2</td><td>北城</td></tr>
    <tr><td>北安曇郡小谷村</td><td><code>399-94</code><span class="search-alias">39994</span></td><td>3</td><td>中小谷・千国</td></tr>
    <tr><td>北安曇郡小谷村</td><td><code>399-95</code><span class="search-alias">39995</span></td><td>1</td><td>中土</td></tr>
    <tr><td>北安曇郡小谷村</td><td><code>399-96</code><span class="search-alias">39996</span></td><td>1</td><td>北小谷</td></tr>
    <tr><td>埴科郡坂城町</td><td><code>389-06</code><span class="search-alias">38906</span></td><td>7</td><td>上五明・中之条</td></tr>
    <tr><td>上高井郡小布施町</td><td><code>381-02</code><span class="search-alias">38102</span></td><td>12</td><td>小布施・山王島</td></tr>
    <tr><td>上高井郡高山村</td><td><code>382-08</code><span class="search-alias">38208</span></td><td>27</td><td>山田牧場・なかひら</td></tr>
    <tr><td>下高井郡山ノ内町</td><td><code>381-04</code><span class="search-alias">38104</span></td><td>6</td><td>夜間瀬・寒沢</td></tr>
    <tr><td>下高井郡木島平村</td><td><code>389-23</code><span class="search-alias">38923</span></td><td>4</td><td>上木島・穂高</td></tr>
    <tr><td>下高井郡野沢温泉村</td><td><code>389-25</code><span class="search-alias">38925</span></td><td>4</td><td>豊郷・坪山</td></tr>
    <tr><td>下高井郡野沢温泉村</td><td><code>389-26</code><span class="search-alias">38926</span></td><td>4</td><td>東大滝・七ケ巻</td></tr>
    <tr><td>上水内郡信濃町</td><td><code>389-13</code><span class="search-alias">38913</span></td><td>13</td><td>野尻（大学村）・神山国際村</td></tr>
    <tr><td>上水内郡小川村</td><td><code>381-33</code><span class="search-alias">38133</span></td><td>5</td><td>小根山・瀬戸川</td></tr>
    <tr><td>上水内郡飯綱町</td><td><code>389-12</code><span class="search-alias">38912</span></td><td>19</td><td>地蔵久保・袖之山</td></tr>
    <tr><td>下水内郡栄村</td><td><code>389-27</code><span class="search-alias">38927</span></td><td>4</td><td>堺（その他）・北信</td></tr>
    <tr><td>下水内郡栄村</td><td><code>949-83</code><span class="search-alias">94983</span></td><td>1</td><td>堺</td></tr>
  </tbody>
</table>
</div>

### 岐阜県（42 个市区町村，155 个号段，3349 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>岐阜市</td><td><code>500-00</code><span class="search-alias">50000</span></td><td>1</td><td></td></tr>
    <tr><td>岐阜市</td><td><code>500-80</code><span class="search-alias">50080</span></td><td>81</td><td>上大久和町・上竹屋町</td></tr>
    <tr><td>岐阜市</td><td><code>500-81</code><span class="search-alias">50081</span></td><td>81</td><td>旭見ケ池町・梅林西町</td></tr>
    <tr><td>岐阜市</td><td><code>500-82</code><span class="search-alias">50082</span></td><td>64</td><td>加納花ノ木町・茜部神清寺</td></tr>
    <tr><td>岐阜市</td><td><code>500-83</code><span class="search-alias">50083</span></td><td>80</td><td>南本荘一条通・南本荘四条通</td></tr>
    <tr><td>岐阜市</td><td><code>500-84</code><span class="search-alias">50084</span></td><td>81</td><td>加納北広江町・加納南広江町</td></tr>
    <tr><td>岐阜市</td><td><code>500-88</code><span class="search-alias">50088</span></td><td>82</td><td>西野町六丁目北町・西野町七丁目北町</td></tr>
    <tr><td>岐阜市</td><td><code>501-01</code><span class="search-alias">50101</span></td><td>18</td><td>一日市場北町・鏡島市場</td></tr>
    <tr><td>岐阜市</td><td><code>501-11</code><span class="search-alias">50111</span></td><td>71</td><td>西改田東改田入会地・西改田上の町</td></tr>
    <tr><td>岐阜市</td><td><code>501-25</code><span class="search-alias">50125</span></td><td>60</td><td>三輪ぷりんとぴあ・春近古市場南</td></tr>
    <tr><td>岐阜市</td><td><code>501-31</code><span class="search-alias">50131</span></td><td>39</td><td>コモンヒルズ北山・石原（その他）</td></tr>
    <tr><td>岐阜市</td><td><code>501-61</code><span class="search-alias">50161</span></td><td>17</td><td>柳津町流通センター・柳津町上佐波東</td></tr>
    <tr><td>岐阜市</td><td><code>502-00</code><span class="search-alias">50200</span></td><td>60</td><td>長良法久寺町・長良（番地）</td></tr>
    <tr><td>岐阜市</td><td><code>502-08</code><span class="search-alias">50208</span></td><td>57</td><td>鷺山緑ケ丘新町・早田（その他）</td></tr>
    <tr><td>岐阜市</td><td><code>502-09</code><span class="search-alias">50209</span></td><td>34</td><td>旦島西町・萱場北町</td></tr>
    <tr><td>大垣市</td><td><code>503-00</code><span class="search-alias">50300</span></td><td>32</td><td>和合本町・荒尾玉池</td></tr>
    <tr><td>大垣市</td><td><code>503-01</code><span class="search-alias">50301</span></td><td>7</td><td>平町（揖斐川東）・墨俣町二ツ木</td></tr>
    <tr><td>大垣市</td><td><code>503-08</code><span class="search-alias">50308</span></td><td>80</td><td>平町（その他）・恵比寿町南</td></tr>
    <tr><td>大垣市</td><td><code>503-09</code><span class="search-alias">50309</span></td><td>70</td><td>南切石町・東外側町</td></tr>
    <tr><td>大垣市</td><td><code>503-16</code><span class="search-alias">50316</span></td><td>20</td><td>上石津町上鍛治屋・上石津町一之瀬</td></tr>
    <tr><td>大垣市</td><td><code>503-22</code><span class="search-alias">50322</span></td><td>21</td><td>南市橋町・赤坂東町</td></tr>
    <tr><td>高山市</td><td><code>501-54</code><span class="search-alias">50154</span></td><td>19</td><td>荘川町尾上郷・荘川町寺河戸</td></tr>
    <tr><td>高山市</td><td><code>506-00</code><span class="search-alias">50600</span></td><td>45</td><td>西之一色町・下岡本町</td></tr>
    <tr><td>高山市</td><td><code>506-01</code><span class="search-alias">50601</span></td><td>7</td><td>清見町三ツ谷・清見町三日町</td></tr>
    <tr><td>高山市</td><td><code>506-02</code><span class="search-alias">50602</span></td><td>7</td><td>清見町二本木・清見町上小鳥</td></tr>
    <tr><td>高山市</td><td><code>506-08</code><span class="search-alias">50608</span></td><td>44</td><td>漆垣内町・上二之町</td></tr>
    <tr><td>高山市</td><td><code>506-13</code><span class="search-alias">50613</span></td><td>17</td><td>上宝町芋生茂・上宝町金木戸</td></tr>
    <tr><td>高山市</td><td><code>506-14</code><span class="search-alias">50614</span></td><td>13</td><td>奥飛騨温泉郷神坂（新穂高）・奥飛騨温泉郷一重ケ根</td></tr>
    <tr><td>高山市</td><td><code>506-21</code><span class="search-alias">50621</span></td><td>23</td><td>丹生川町三之瀬・丹生川町折敷地</td></tr>
    <tr><td>高山市</td><td><code>506-22</code><span class="search-alias">50622</span></td><td>8</td><td>丹生川町池之俣・丹生川町岩井谷</td></tr>
    <tr><td>高山市</td><td><code>509-27</code><span class="search-alias">50927</span></td><td>2</td><td>清見町楢谷・清見町大原</td></tr>
    <tr><td>高山市</td><td><code>509-32</code><span class="search-alias">50932</span></td><td>15</td><td>久々野町久々野・久々野町久須母</td></tr>
    <tr><td>高山市</td><td><code>509-33</code><span class="search-alias">50933</span></td><td>20</td><td>朝日町西洞（スズラン高原）・朝日町小瀬ケ洞</td></tr>
    <tr><td>高山市</td><td><code>509-34</code><span class="search-alias">50934</span></td><td>14</td><td>高根町小日和田・高根町阿多野郷</td></tr>
    <tr><td>高山市</td><td><code>509-35</code><span class="search-alias">50935</span></td><td>1</td><td>一之宮町</td></tr>
    <tr><td>高山市</td><td><code>509-41</code><span class="search-alias">50941</span></td><td>22</td><td>国府町広瀬町（桜野）・国府町木曽垣内</td></tr>
    <tr><td>多治見市</td><td><code>507-00</code><span class="search-alias">50700</span></td><td>67</td><td>小名田町西ケ洞・小名田町岩ケ根</td></tr>
    <tr><td>多治見市</td><td><code>507-08</code><span class="search-alias">50708</span></td><td>39</td><td>大畑町西仲根・大畑町大洞</td></tr>
    <tr><td>多治見市</td><td><code>507-09</code><span class="search-alias">50709</span></td><td>1</td><td>笠原町</td></tr>
    <tr><td>関市</td><td><code>501-26</code><span class="search-alias">50126</span></td><td>7</td><td>武芸川町宇多院・武芸川町小知野</td></tr>
    <tr><td>関市</td><td><code>501-28</code><span class="search-alias">50128</span></td><td>14</td><td>洞戸小瀬見・洞戸通元寺</td></tr>
    <tr><td>関市</td><td><code>501-29</code><span class="search-alias">50129</span></td><td>1</td><td>板取</td></tr>
    <tr><td>関市</td><td><code>501-32</code><span class="search-alias">50132</span></td><td>58</td><td>小瀬長池町・のぞみケ丘</td></tr>
    <tr><td>関市</td><td><code>501-35</code><span class="search-alias">50135</span></td><td>3</td><td>富之保・中之保</td></tr>
    <tr><td>関市</td><td><code>501-36</code><span class="search-alias">50136</span></td><td>1</td><td>上之保</td></tr>
    <tr><td>関市</td><td><code>501-38</code><span class="search-alias">50138</span></td><td>74</td><td>西旭ケ丘・東日吉町</td></tr>
    <tr><td>関市</td><td><code>501-39</code><span class="search-alias">50139</span></td><td>70</td><td>希望ケ丘町・西欠ノ下</td></tr>
    <tr><td>中津川市</td><td><code>508-00</code><span class="search-alias">50800</span></td><td>30</td><td>阿木（７６３７〜７９８５）・かやの木町</td></tr>
    <tr><td>中津川市</td><td><code>508-01</code><span class="search-alias">50801</span></td><td>2</td><td>瀬戸・苗木</td></tr>
    <tr><td>中津川市</td><td><code>508-02</code><span class="search-alias">50802</span></td><td>4</td><td>田瀬・高山</td></tr>
    <tr><td>中津川市</td><td><code>508-03</code><span class="search-alias">50803</span></td><td>1</td><td>付知町</td></tr>
    <tr><td>中津川市</td><td><code>508-04</code><span class="search-alias">50804</span></td><td>1</td><td>加子母</td></tr>
    <tr><td>中津川市</td><td><code>508-05</code><span class="search-alias">50805</span></td><td>2</td><td>馬籠・山口</td></tr>
    <tr><td>中津川市</td><td><code>509-73</code><span class="search-alias">50973</span></td><td>2</td><td>阿木（その他）・飯沼</td></tr>
    <tr><td>中津川市</td><td><code>509-83</code><span class="search-alias">50983</span></td><td>1</td><td>蛭川</td></tr>
    <tr><td>中津川市</td><td><code>509-91</code><span class="search-alias">50991</span></td><td>2</td><td>茄子川・千旦林</td></tr>
    <tr><td>中津川市</td><td><code>509-92</code><span class="search-alias">50992</span></td><td>3</td><td>坂下・川上</td></tr>
    <tr><td>美濃市</td><td><code>501-37</code><span class="search-alias">50137</span></td><td>57</td><td>美濃市の次に番地がくる場合・もみじが丘</td></tr>
    <tr><td>瑞浪市</td><td><code>509-61</code><span class="search-alias">50961</span></td><td>28</td><td>明世町山野内・稲津町小里</td></tr>
    <tr><td>瑞浪市</td><td><code>509-62</code><span class="search-alias">50962</span></td><td>1</td><td>日吉町</td></tr>
    <tr><td>瑞浪市</td><td><code>509-63</code><span class="search-alias">50963</span></td><td>3</td><td>陶町大川・陶町水上</td></tr>
    <tr><td>瑞浪市</td><td><code>509-64</code><span class="search-alias">50964</span></td><td>2</td><td>釜戸町・大湫町</td></tr>
    <tr><td>羽島市</td><td><code>501-62</code><span class="search-alias">50162</span></td><td>58</td><td>正木町須賀池端・正木町須賀赤松</td></tr>
    <tr><td>羽島市</td><td><code>501-63</code><span class="search-alias">50163</span></td><td>30</td><td>堀津町（その他）・下中町加賀野井</td></tr>
    <tr><td>恵那市</td><td><code>509-71</code><span class="search-alias">50971</span></td><td>6</td><td>三郷町佐々良木・武並町新竹折</td></tr>
    <tr><td>恵那市</td><td><code>509-72</code><span class="search-alias">50972</span></td><td>11</td><td>長島町久須見・笠置町毛呂窪</td></tr>
    <tr><td>恵那市</td><td><code>509-74</code><span class="search-alias">50974</span></td><td>3</td><td>岩村町飯羽間・岩村町富田</td></tr>
    <tr><td>恵那市</td><td><code>509-75</code><span class="search-alias">50975</span></td><td>11</td><td>上矢作町（飯田洞）・上矢作町（小笹原）</td></tr>
    <tr><td>恵那市</td><td><code>509-76</code><span class="search-alias">50976</span></td><td>8</td><td>山岡町馬場山田・山岡町久保原</td></tr>
    <tr><td>恵那市</td><td><code>509-77</code><span class="search-alias">50977</span></td><td>23</td><td>明智町（滝坂住宅）・明智町（新井町）</td></tr>
    <tr><td>恵那市</td><td><code>509-78</code><span class="search-alias">50978</span></td><td>19</td><td>串原（川ケ渡）・串原（閑羅瀬）</td></tr>
    <tr><td>恵那市</td><td><code>509-82</code><span class="search-alias">50982</span></td><td>2</td><td>中野方町・飯地町</td></tr>
    <tr><td>美濃加茂市</td><td><code>505-00</code><span class="search-alias">50500</span></td><td>50</td><td>加茂野町鷹之巣・加茂野町加茂野</td></tr>
    <tr><td>土岐市</td><td><code>509-51</code><span class="search-alias">50951</span></td><td>42</td><td>肥田町肥田（その他）・肥田浅野梅ノ木町</td></tr>
    <tr><td>土岐市</td><td><code>509-52</code><span class="search-alias">50952</span></td><td>3</td><td>下石阿庄町・下石陶史台</td></tr>
    <tr><td>土岐市</td><td><code>509-53</code><span class="search-alias">50953</span></td><td>4</td><td>鶴里町細野・鶴里町柿野</td></tr>
    <tr><td>土岐市</td><td><code>509-54</code><span class="search-alias">50954</span></td><td>3</td><td>肥田町肥田・駄知町</td></tr>
    <tr><td>各務原市</td><td><code>501-60</code><span class="search-alias">50160</span></td><td>9</td><td>川島河田町・川島小網町</td></tr>
    <tr><td>各務原市</td><td><code>504-00</code><span class="search-alias">50400</span></td><td>39</td><td>那加御屋敷町・那加西市場町</td></tr>
    <tr><td>各務原市</td><td><code>504-08</code><span class="search-alias">50408</span></td><td>47</td><td>那加雄飛ケ丘町・蘇原古市場町</td></tr>
    <tr><td>各務原市</td><td><code>504-09</code><span class="search-alias">50409</span></td><td>51</td><td>那加桐野外二ケ所大字入会地・蘇原三柿野町</td></tr>
    <tr><td>各務原市</td><td><code>509-01</code><span class="search-alias">50901</span></td><td>37</td><td>鵜沼宝積寺町・鵜沼大伊木町</td></tr>
    <tr><td>可児市</td><td><code>505-01</code><span class="search-alias">50501</span></td><td>1</td><td>兼山</td></tr>
    <tr><td>可児市</td><td><code>509-02</code><span class="search-alias">50902</span></td><td>57</td><td>下恵土（１、２丁目）・久々利柿下入会</td></tr>
    <tr><td>山県市</td><td><code>501-21</code><span class="search-alias">50121</span></td><td>21</td><td>西深瀬・東深瀬</td></tr>
    <tr><td>山県市</td><td><code>501-22</code><span class="search-alias">50122</span></td><td>9</td><td>中洞・富永</td></tr>
    <tr><td>山県市</td><td><code>501-23</code><span class="search-alias">50123</span></td><td>10</td><td>徳永・谷合</td></tr>
    <tr><td>瑞穂市</td><td><code>501-02</code><span class="search-alias">50102</span></td><td>26</td><td>生津外宮前町・生津外宮東町</td></tr>
    <tr><td>瑞穂市</td><td><code>501-03</code><span class="search-alias">50103</span></td><td>15</td><td>美江寺・十七条</td></tr>
    <tr><td>飛騨市</td><td><code>506-02</code><span class="search-alias">50602</span></td><td>1</td><td>河合町舟原</td></tr>
    <tr><td>飛騨市</td><td><code>506-11</code><span class="search-alias">50611</span></td><td>41</td><td>神岡町夕陽ケ丘・神岡町旭ケ丘</td></tr>
    <tr><td>飛騨市</td><td><code>506-12</code><span class="search-alias">50612</span></td><td>13</td><td>神岡町西茂住・神岡町東茂住</td></tr>
    <tr><td>飛騨市</td><td><code>509-42</code><span class="search-alias">50942</span></td><td>43</td><td>古川町末広町・古川町貴船町</td></tr>
    <tr><td>飛騨市</td><td><code>509-43</code><span class="search-alias">50943</span></td><td>14</td><td>河合町中沢上・河合町上ケ島</td></tr>
    <tr><td>飛騨市</td><td><code>509-44</code><span class="search-alias">50944</span></td><td>15</td><td>宮川町巣之内・宮川町大無雁</td></tr>
    <tr><td>飛騨市</td><td><code>509-45</code><span class="search-alias">50945</span></td><td>10</td><td>宮川町祢宜ケ沢上・宮川町小豆沢</td></tr>
    <tr><td>本巣市</td><td><code>501-04</code><span class="search-alias">50104</span></td><td>30</td><td>上高屋・下真桑</td></tr>
    <tr><td>本巣市</td><td><code>501-12</code><span class="search-alias">50112</span></td><td>10</td><td>宝珠ハイツ・曽井中島</td></tr>
    <tr><td>本巣市</td><td><code>501-15</code><span class="search-alias">50115</span></td><td>30</td><td>根尾西板屋・根尾東板屋</td></tr>
    <tr><td>郡上市</td><td><code>501-41</code><span class="search-alias">50141</span></td><td>7</td><td>美並町上田・美並町大原</td></tr>
    <tr><td>郡上市</td><td><code>501-42</code><span class="search-alias">50142</span></td><td>34</td><td>八幡町鍛冶屋町・八幡町城南町</td></tr>
    <tr><td>郡上市</td><td><code>501-43</code><span class="search-alias">50143</span></td><td>7</td><td>明宝二間手・明宝気良</td></tr>
    <tr><td>郡上市</td><td><code>501-44</code><span class="search-alias">50144</span></td><td>5</td><td>八幡町野々倉・八幡町小那比</td></tr>
    <tr><td>郡上市</td><td><code>501-45</code><span class="search-alias">50145</span></td><td>18</td><td>和良町法師丸・和良町上土京</td></tr>
    <tr><td>郡上市</td><td><code>501-46</code><span class="search-alias">50146</span></td><td>18</td><td>大和町小間見・大和町大間見</td></tr>
    <tr><td>郡上市</td><td><code>501-51</code><span class="search-alias">50151</span></td><td>17</td><td>白鳥町向小駄良・白鳥町二日町</td></tr>
    <tr><td>郡上市</td><td><code>501-52</code><span class="search-alias">50152</span></td><td>1</td><td>白鳥町石徹白</td></tr>
    <tr><td>郡上市</td><td><code>501-53</code><span class="search-alias">50153</span></td><td>5</td><td>高鷲町鷲見（上野）・高鷲町ひるがの</td></tr>
    <tr><td>下呂市</td><td><code>509-16</code><span class="search-alias">50916</span></td><td>17</td><td>金山町菅田笹洞・金山町菅田桐洞</td></tr>
    <tr><td>下呂市</td><td><code>509-21</code><span class="search-alias">50921</span></td><td>8</td><td>三ツ渕・保井戸</td></tr>
    <tr><td>下呂市</td><td><code>509-22</code><span class="search-alias">50922</span></td><td>8</td><td>湯之島・東上田</td></tr>
    <tr><td>下呂市</td><td><code>509-23</code><span class="search-alias">50923</span></td><td>4</td><td>御厩野・乗政</td></tr>
    <tr><td>下呂市</td><td><code>509-24</code><span class="search-alias">50924</span></td><td>4</td><td>蛇之尾・門和佐</td></tr>
    <tr><td>下呂市</td><td><code>509-25</code><span class="search-alias">50925</span></td><td>17</td><td>萩原町西上田・萩原町山之口</td></tr>
    <tr><td>下呂市</td><td><code>509-26</code><span class="search-alias">50926</span></td><td>9</td><td>馬瀬堀之内・馬瀬黒石</td></tr>
    <tr><td>下呂市</td><td><code>509-31</code><span class="search-alias">50931</span></td><td>12</td><td>小坂町赤沼田・小坂町無数原</td></tr>
    <tr><td>海津市</td><td><code>503-03</code><span class="search-alias">50303</span></td><td>14</td><td>平田町仏師川・平田町者結</td></tr>
    <tr><td>海津市</td><td><code>503-04</code><span class="search-alias">50304</span></td><td>13</td><td>南濃町駒野新田・南濃町上野河戸</td></tr>
    <tr><td>海津市</td><td><code>503-05</code><span class="search-alias">50305</span></td><td>6</td><td>南濃町安江・南濃町吉田</td></tr>
    <tr><td>海津市</td><td><code>503-06</code><span class="search-alias">50306</span></td><td>45</td><td>海津町七右衛門新田・海津町本阿弥新田</td></tr>
    <tr><td>羽島郡岐南町</td><td><code>501-60</code><span class="search-alias">50160</span></td><td>15</td><td>みやまち・薬師寺</td></tr>
    <tr><td>羽島郡岐南町</td><td><code>501-61</code><span class="search-alias">50161</span></td><td>1</td><td></td></tr>
    <tr><td>羽島郡笠松町</td><td><code>501-60</code><span class="search-alias">50160</span></td><td>52</td><td>西金池町・下柳川町</td></tr>
    <tr><td>羽島郡笠松町</td><td><code>501-61</code><span class="search-alias">50161</span></td><td>1</td><td></td></tr>
    <tr><td>養老郡養老町</td><td><code>503-12</code><span class="search-alias">50312</span></td><td>27</td><td>養老公園・根古地</td></tr>
    <tr><td>養老郡養老町</td><td><code>503-13</code><span class="search-alias">50313</span></td><td>33</td><td>高田馬場町・祖父江</td></tr>
    <tr><td>不破郡垂井町</td><td><code>503-21</code><span class="search-alias">50321</span></td><td>19</td><td>垂井町の次に番地がくる場合・東神田</td></tr>
    <tr><td>不破郡関ケ原町</td><td><code>503-15</code><span class="search-alias">50315</span></td><td>18</td><td>御祭田・陣場野</td></tr>
    <tr><td>安八郡神戸町</td><td><code>503-23</code><span class="search-alias">50323</span></td><td>25</td><td>更屋敷・丈六道</td></tr>
    <tr><td>安八郡輪之内町</td><td><code>503-02</code><span class="search-alias">50302</span></td><td>19</td><td>下大榑新田・福束新田</td></tr>
    <tr><td>安八郡安八町</td><td><code>503-01</code><span class="search-alias">50301</span></td><td>18</td><td>南今ケ渕・北今ケ渕</td></tr>
    <tr><td>揖斐郡揖斐川町</td><td><code>501-06</code><span class="search-alias">50106</span></td><td>30</td><td>下岡島・上東野</td></tr>
    <tr><td>揖斐郡揖斐川町</td><td><code>501-07</code><span class="search-alias">50107</span></td><td>8</td><td>東津汲・外津汲</td></tr>
    <tr><td>揖斐郡揖斐川町</td><td><code>501-08</code><span class="search-alias">50108</span></td><td>11</td><td>西横山・東横山</td></tr>
    <tr><td>揖斐郡揖斐川町</td><td><code>501-09</code><span class="search-alias">50109</span></td><td>3</td><td>坂内坂本・坂内川上</td></tr>
    <tr><td>揖斐郡揖斐川町</td><td><code>501-13</code><span class="search-alias">50113</span></td><td>10</td><td>谷汲木曽屋・谷汲有鳥</td></tr>
    <tr><td>揖斐郡揖斐川町</td><td><code>503-25</code><span class="search-alias">50325</span></td><td>6</td><td>春日小宮神・春日中山</td></tr>
    <tr><td>揖斐郡大野町</td><td><code>501-05</code><span class="search-alias">50105</span></td><td>31</td><td>下座倉・中之元</td></tr>
    <tr><td>揖斐郡池田町</td><td><code>503-24</code><span class="search-alias">50324</span></td><td>28</td><td>六之井・般若畑</td></tr>
    <tr><td>本巣郡北方町</td><td><code>501-04</code><span class="search-alias">50104</span></td><td>34</td><td>高屋伊勢田・柱本池之頭</td></tr>
    <tr><td>加茂郡坂祝町</td><td><code>505-00</code><span class="search-alias">50500</span></td><td>8</td><td>加茂山・黒岩</td></tr>
    <tr><td>加茂郡富加町</td><td><code>501-33</code><span class="search-alias">50133</span></td><td>8</td><td>大平賀・加治田</td></tr>
    <tr><td>加茂郡川辺町</td><td><code>509-03</code><span class="search-alias">50903</span></td><td>13</td><td>上川辺・西栃井</td></tr>
    <tr><td>加茂郡七宗町</td><td><code>509-04</code><span class="search-alias">50904</span></td><td>4</td><td>上麻生・中麻生</td></tr>
    <tr><td>加茂郡七宗町</td><td><code>509-05</code><span class="search-alias">50905</span></td><td>1</td><td>神渕</td></tr>
    <tr><td>加茂郡八百津町</td><td><code>505-03</code><span class="search-alias">50503</span></td><td>8</td><td>伊岐津志・八百津</td></tr>
    <tr><td>加茂郡八百津町</td><td><code>505-04</code><span class="search-alias">50504</span></td><td>3</td><td>上吉田・久田見</td></tr>
    <tr><td>加茂郡八百津町</td><td><code>505-05</code><span class="search-alias">50505</span></td><td>2</td><td>潮見・南戸</td></tr>
    <tr><td>加茂郡白川町</td><td><code>509-11</code><span class="search-alias">50911</span></td><td>12</td><td>坂ノ東・水戸野</td></tr>
    <tr><td>加茂郡白川町</td><td><code>509-12</code><span class="search-alias">50912</span></td><td>2</td><td>上佐見・下佐見</td></tr>
    <tr><td>加茂郡白川町</td><td><code>509-14</code><span class="search-alias">50914</span></td><td>1</td><td>黒川</td></tr>
    <tr><td>加茂郡東白川村</td><td><code>509-13</code><span class="search-alias">50913</span></td><td>4</td><td>越原・五加</td></tr>
    <tr><td>可児郡御嵩町</td><td><code>505-01</code><span class="search-alias">50501</span></td><td>21</td><td>上恵土・大久後</td></tr>
    <tr><td>大野郡白川村</td><td><code>501-55</code><span class="search-alias">50155</span></td><td>7</td><td>御母衣・保木脇</td></tr>
    <tr><td>大野郡白川村</td><td><code>501-56</code><span class="search-alias">50156</span></td><td>11</td><td>有家ケ原・小白川</td></tr>
  </tbody>
</table>
</div>

### 静岡県（39 个市区町村，140 个号段，2888 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>静岡市葵区</td><td><code>420-00</code><span class="search-alias">42000</span></td><td>63</td><td>南安倍（１、２丁目）・上桶屋町</td></tr>
    <tr><td>静岡市葵区</td><td><code>420-08</code><span class="search-alias">42008</span></td><td>63</td><td>大岩宮下町・西千代田町</td></tr>
    <tr><td>静岡市葵区</td><td><code>420-09</code><span class="search-alias">42009</span></td><td>49</td><td>流通センター・松富上組</td></tr>
    <tr><td>静岡市葵区</td><td><code>421-12</code><span class="search-alias">42112</span></td><td>15</td><td>羽鳥大門町・羽鳥本町</td></tr>
    <tr><td>静岡市葵区</td><td><code>421-13</code><span class="search-alias">42113</span></td><td>15</td><td>奈良間・小布杉</td></tr>
    <tr><td>静岡市葵区</td><td><code>421-14</code><span class="search-alias">42114</span></td><td>9</td><td>諸子沢・湯ノ島</td></tr>
    <tr><td>静岡市葵区</td><td><code>421-21</code><span class="search-alias">42121</span></td><td>22</td><td>与左衛門新田・足久保奥組</td></tr>
    <tr><td>静岡市葵区</td><td><code>421-22</code><span class="search-alias">42122</span></td><td>17</td><td>奥池ケ谷・上落合</td></tr>
    <tr><td>静岡市葵区</td><td><code>421-23</code><span class="search-alias">42123</span></td><td>9</td><td>梅ケ島・有東木</td></tr>
    <tr><td>静岡市葵区</td><td><code>422-00</code><span class="search-alias">42200</span></td><td>1</td><td></td></tr>
    <tr><td>静岡市葵区</td><td><code>428-05</code><span class="search-alias">42805</span></td><td>5</td><td>上坂本・小河内</td></tr>
    <tr><td>静岡市駿河区</td><td><code>421-01</code><span class="search-alias">42101</span></td><td>27</td><td>丸子芹が谷町・用宗小石町</td></tr>
    <tr><td>静岡市駿河区</td><td><code>422-00</code><span class="search-alias">42200</span></td><td>1</td><td></td></tr>
    <tr><td>静岡市駿河区</td><td><code>422-80</code><span class="search-alias">42280</span></td><td>62</td><td>南八幡町・中田本町</td></tr>
    <tr><td>静岡市清水区</td><td><code>421-31</code><span class="search-alias">42131</span></td><td>11</td><td>由比東山寺・由比東倉澤</td></tr>
    <tr><td>静岡市清水区</td><td><code>421-32</code><span class="search-alias">42132</span></td><td>8</td><td>蒲原神沢・蒲原新田</td></tr>
    <tr><td>静岡市清水区</td><td><code>422-00</code><span class="search-alias">42200</span></td><td>1</td><td></td></tr>
    <tr><td>静岡市清水区</td><td><code>424-00</code><span class="search-alias">42400</span></td><td>57</td><td>半左衛門新田・蜂ケ谷南町</td></tr>
    <tr><td>静岡市清水区</td><td><code>424-01</code><span class="search-alias">42401</span></td><td>11</td><td>新丹谷・伊佐布</td></tr>
    <tr><td>静岡市清水区</td><td><code>424-02</code><span class="search-alias">42402</span></td><td>8</td><td>興津清見寺町・興津井上町</td></tr>
    <tr><td>静岡市清水区</td><td><code>424-03</code><span class="search-alias">42403</span></td><td>6</td><td>小島本町・小島町</td></tr>
    <tr><td>静岡市清水区</td><td><code>424-04</code><span class="search-alias">42404</span></td><td>11</td><td>中河内・茂野島</td></tr>
    <tr><td>静岡市清水区</td><td><code>424-08</code><span class="search-alias">42408</span></td><td>74</td><td>馬走坂の上・草薙一里山</td></tr>
    <tr><td>静岡市清水区</td><td><code>424-09</code><span class="search-alias">42409</span></td><td>42</td><td>清水村松地先新田・三保松原町</td></tr>
    <tr><td>浜松市中央区</td><td><code>430-08</code><span class="search-alias">43008</span></td><td>43</td><td>四本松町・江之島町</td></tr>
    <tr><td>浜松市中央区</td><td><code>430-09</code><span class="search-alias">43009</span></td><td>40</td><td>板屋町（次のビルを除く）・下池川町</td></tr>
    <tr><td>浜松市中央区</td><td><code>430-77</code><span class="search-alias">43077</span></td><td>46</td><td>板屋町浜松アクトタワー</td></tr>
    <tr><td>浜松市中央区</td><td><code>431-01</code><span class="search-alias">43101</span></td><td>3</td><td>雄踏町宇布見・雄踏町山崎</td></tr>
    <tr><td>浜松市中央区</td><td><code>431-02</code><span class="search-alias">43102</span></td><td>7</td><td>舞阪町長十新田・舞阪町弁天島</td></tr>
    <tr><td>浜松市中央区</td><td><code>431-11</code><span class="search-alias">43111</span></td><td>9</td><td>大人見町・古人見町</td></tr>
    <tr><td>浜松市中央区</td><td><code>431-12</code><span class="search-alias">43112</span></td><td>9</td><td>舘山寺町・深萩町</td></tr>
    <tr><td>浜松市中央区</td><td><code>431-31</code><span class="search-alias">43131</span></td><td>19</td><td>笠井新田町・西ケ崎町</td></tr>
    <tr><td>浜松市中央区</td><td><code>432-00</code><span class="search-alias">43200</span></td><td>1</td><td></td></tr>
    <tr><td>浜松市中央区</td><td><code>432-80</code><span class="search-alias">43280</span></td><td>56</td><td>東若林町・大久保町</td></tr>
    <tr><td>浜松市中央区</td><td><code>433-81</code><span class="search-alias">43381</span></td><td>22</td><td>東三方町・三方原町</td></tr>
    <tr><td>浜松市中央区</td><td><code>435-00</code><span class="search-alias">43500</span></td><td>48</td><td>天龍川町・上新屋町</td></tr>
    <tr><td>浜松市浜名区</td><td><code>431-13</code><span class="search-alias">43113</span></td><td>5</td><td>細江町中川・細江町小野</td></tr>
    <tr><td>浜松市浜名区</td><td><code>431-14</code><span class="search-alias">43114</span></td><td>19</td><td>三ヶ日町摩訶耶・三ヶ日町上尾奈</td></tr>
    <tr><td>浜松市浜名区</td><td><code>431-21</code><span class="search-alias">43121</span></td><td>4</td><td>都田町・新都田</td></tr>
    <tr><td>浜松市浜名区</td><td><code>431-22</code><span class="search-alias">43122</span></td><td>19</td><td>引佐町東久留女木（その他）・引佐町西黒田</td></tr>
    <tr><td>浜松市浜名区</td><td><code>431-25</code><span class="search-alias">43125</span></td><td>7</td><td>引佐町東久留女木・引佐町西久留女木</td></tr>
    <tr><td>浜松市浜名区</td><td><code>432-00</code><span class="search-alias">43200</span></td><td>1</td><td></td></tr>
    <tr><td>浜松市浜名区</td><td><code>434-00</code><span class="search-alias">43400</span></td><td>38</td><td>横須賀・染地台</td></tr>
    <tr><td>浜松市天竜区</td><td><code>431-33</code><span class="search-alias">43133</span></td><td>11</td><td>二俣町南鹿島・二俣町阿蔵</td></tr>
    <tr><td>浜松市天竜区</td><td><code>431-34</code><span class="search-alias">43134</span></td><td>8</td><td>緑恵台・渡ケ島</td></tr>
    <tr><td>浜松市天竜区</td><td><code>431-35</code><span class="search-alias">43135</span></td><td>6</td><td>西藤平・東藤平</td></tr>
    <tr><td>浜松市天竜区</td><td><code>431-36</code><span class="search-alias">43136</span></td><td>3</td><td>大栗安・神沢</td></tr>
    <tr><td>浜松市天竜区</td><td><code>431-37</code><span class="search-alias">43137</span></td><td>10</td><td>東雲名・西雲名</td></tr>
    <tr><td>浜松市天竜区</td><td><code>431-38</code><span class="search-alias">43138</span></td><td>4</td><td>龍山町下平山・龍山町瀬尻</td></tr>
    <tr><td>浜松市天竜区</td><td><code>431-39</code><span class="search-alias">43139</span></td><td>8</td><td>佐久間町上平山・佐久間町佐久間</td></tr>
    <tr><td>浜松市天竜区</td><td><code>431-41</code><span class="search-alias">43141</span></td><td>5</td><td>佐久間町奥領家・水窪町地頭方</td></tr>
    <tr><td>浜松市天竜区</td><td><code>432-00</code><span class="search-alias">43200</span></td><td>1</td><td></td></tr>
    <tr><td>浜松市天竜区</td><td><code>437-06</code><span class="search-alias">43706</span></td><td>22</td><td>春野町筏戸大上・春野町小俣京丸</td></tr>
    <tr><td>沼津市</td><td><code>410-00</code><span class="search-alias">41000</span></td><td>49</td><td>北高島町・富士見町</td></tr>
    <tr><td>沼津市</td><td><code>410-01</code><span class="search-alias">41001</span></td><td>6</td><td>獅子浜・口野</td></tr>
    <tr><td>沼津市</td><td><code>410-02</code><span class="search-alias">41002</span></td><td>14</td><td>西浦河内・内浦重寺</td></tr>
    <tr><td>沼津市</td><td><code>410-03</code><span class="search-alias">41003</span></td><td>19</td><td>東椎路・西椎路</td></tr>
    <tr><td>沼津市</td><td><code>410-08</code><span class="search-alias">41008</span></td><td>67</td><td>松下七反田・千本常盤町</td></tr>
    <tr><td>沼津市</td><td><code>410-34</code><span class="search-alias">41034</span></td><td>2</td><td>井田・戸田</td></tr>
    <tr><td>熱海市</td><td><code>413-00</code><span class="search-alias">41300</span></td><td>36</td><td>紅葉ガ丘町・笹良ケ台町</td></tr>
    <tr><td>熱海市</td><td><code>413-01</code><span class="search-alias">41301</span></td><td>3</td><td>下多賀・上多賀</td></tr>
    <tr><td>三島市</td><td><code>411-00</code><span class="search-alias">41100</span></td><td>37</td><td>富士ビレッジ・佐野見晴台</td></tr>
    <tr><td>三島市</td><td><code>411-08</code><span class="search-alias">41108</span></td><td>43</td><td>広小路町・南二日町</td></tr>
    <tr><td>富士宮市</td><td><code>418-00</code><span class="search-alias">41800</span></td><td>64</td><td>富士見ケ丘・ひばりが丘</td></tr>
    <tr><td>富士宮市</td><td><code>418-01</code><span class="search-alias">41801</span></td><td>16</td><td>上井出・猪之頭</td></tr>
    <tr><td>富士宮市</td><td><code>419-03</code><span class="search-alias">41903</span></td><td>12</td><td>下柚野・下稲子</td></tr>
    <tr><td>伊東市</td><td><code>413-01</code><span class="search-alias">41301</span></td><td>1</td><td>グリーンヒル別荘地</td></tr>
    <tr><td>伊東市</td><td><code>413-02</code><span class="search-alias">41302</span></td><td>5</td><td>大室高原・八幡野</td></tr>
    <tr><td>伊東市</td><td><code>414-00</code><span class="search-alias">41400</span></td><td>42</td><td>玖須美元和田・松原湯端町</td></tr>
    <tr><td>島田市</td><td><code>427-00</code><span class="search-alias">42700</span></td><td>55</td><td>元島田東町・ばらの丘</td></tr>
    <tr><td>島田市</td><td><code>427-01</code><span class="search-alias">42701</span></td><td>11</td><td>牧之原（その他）・大柳南</td></tr>
    <tr><td>島田市</td><td><code>427-02</code><span class="search-alias">42702</span></td><td>3</td><td>笹間下・伊久美</td></tr>
    <tr><td>島田市</td><td><code>428-00</code><span class="search-alias">42800</span></td><td>41</td><td>牧之原（２５０〜３４３番地「２５５、２５６、２５８、２５９、２６２、２７６、２９４〜３００、３０２〜３０４番地を除く」）・金谷上十五軒</td></tr>
    <tr><td>島田市</td><td><code>428-01</code><span class="search-alias">42801</span></td><td>6</td><td>川根町笹間渡・川根町上河内</td></tr>
    <tr><td>島田市</td><td><code>428-02</code><span class="search-alias">42802</span></td><td>2</td><td>川根町笹間下・川根町笹間上</td></tr>
    <tr><td>富士市</td><td><code>416-09</code><span class="search-alias">41609</span></td><td>45</td><td>中河原（その他）・水戸島元町</td></tr>
    <tr><td>富士市</td><td><code>417-00</code><span class="search-alias">41700</span></td><td>48</td><td>中河原（６６、８８、９３、１９７、２９２−４、３１５番地）・依田原新田</td></tr>
    <tr><td>富士市</td><td><code>417-08</code><span class="search-alias">41708</span></td><td>46</td><td>宇東川西町・東柏原新田</td></tr>
    <tr><td>富士市</td><td><code>419-02</code><span class="search-alias">41902</span></td><td>5</td><td>鷹岡本町・入山瀬</td></tr>
    <tr><td>富士市</td><td><code>421-33</code><span class="search-alias">42133</span></td><td>6</td><td>北松野・中野台</td></tr>
    <tr><td>磐田市</td><td><code>437-12</code><span class="search-alias">43712</span></td><td>17</td><td>南田伊兵衛新田・大原（その他）</td></tr>
    <tr><td>磐田市</td><td><code>438-00</code><span class="search-alias">43800</span></td><td>73</td><td>大原（１番地〜２０６１番地、２７５７番地〜２７６８番地）・平松掛下入作</td></tr>
    <tr><td>磐田市</td><td><code>438-01</code><span class="search-alias">43801</span></td><td>21</td><td>惣兵衛下新田・松之木島</td></tr>
    <tr><td>磐田市</td><td><code>438-02</code><span class="search-alias">43802</span></td><td>25</td><td>須恵新田・竜洋稗原</td></tr>
    <tr><td>磐田市</td><td><code>438-08</code><span class="search-alias">43808</span></td><td>29</td><td>豊田西之島・源平新田</td></tr>
    <tr><td>焼津市</td><td><code>421-02</code><span class="search-alias">42102</span></td><td>14</td><td>利右衛門・下江留</td></tr>
    <tr><td>焼津市</td><td><code>425-00</code><span class="search-alias">42500</span></td><td>74</td><td>三右衛門新田・下小田上町</td></tr>
    <tr><td>掛川市</td><td><code>436-00</code><span class="search-alias">43600</span></td><td>91</td><td>菖蒲ヶ池・北池新田</td></tr>
    <tr><td>掛川市</td><td><code>436-01</code><span class="search-alias">43601</span></td><td>13</td><td>中西之谷・上西之谷</td></tr>
    <tr><td>掛川市</td><td><code>436-02</code><span class="search-alias">43602</span></td><td>7</td><td>家代の里・下垂木</td></tr>
    <tr><td>掛川市</td><td><code>436-03</code><span class="search-alias">43603</span></td><td>11</td><td>上西郷・大和田</td></tr>
    <tr><td>掛川市</td><td><code>437-13</code><span class="search-alias">43713</span></td><td>6</td><td>西大渕・沖之須</td></tr>
    <tr><td>掛川市</td><td><code>437-14</code><span class="search-alias">43714</span></td><td>27</td><td>上土方旦付新田・上土方工業団地</td></tr>
    <tr><td>藤枝市</td><td><code>421-11</code><span class="search-alias">42111</span></td><td>14</td><td>岡部町羽佐間・岡部町野田沢</td></tr>
    <tr><td>藤枝市</td><td><code>426-00</code><span class="search-alias">42600</span></td><td>75</td><td>久兵衛市右衛門請新田・善左衛門</td></tr>
    <tr><td>藤枝市</td><td><code>426-01</code><span class="search-alias">42601</span></td><td>4</td><td>瀬戸ノ谷・宮原</td></tr>
    <tr><td>藤枝市</td><td><code>426-02</code><span class="search-alias">42602</span></td><td>12</td><td>下之郷・上藪田</td></tr>
    <tr><td>御殿場市</td><td><code>412-00</code><span class="search-alias">41200</span></td><td>46</td><td>六日市場・富士見原</td></tr>
    <tr><td>袋井市</td><td><code>437-00</code><span class="search-alias">43700</span></td><td>54</td><td>上田町・高尾町</td></tr>
    <tr><td>袋井市</td><td><code>437-01</code><span class="search-alias">43701</span></td><td>7</td><td>可睡の杜・月見町</td></tr>
    <tr><td>袋井市</td><td><code>437-11</code><span class="search-alias">43711</span></td><td>20</td><td>浅羽一色・西同笠</td></tr>
    <tr><td>袋井市</td><td><code>437-13</code><span class="search-alias">43713</span></td><td>2</td><td>山崎・岡崎</td></tr>
    <tr><td>下田市</td><td><code>413-07</code><span class="search-alias">41307</span></td><td>11</td><td>北湯ケ野・宇土金</td></tr>
    <tr><td>下田市</td><td><code>415-00</code><span class="search-alias">41500</span></td><td>28</td><td>下田市の次に番地がくる場合・旧岡方村</td></tr>
    <tr><td>裾野市</td><td><code>410-11</code><span class="search-alias">41011</span></td><td>26</td><td>伊豆島田・千福が丘</td></tr>
    <tr><td>裾野市</td><td><code>410-12</code><span class="search-alias">41012</span></td><td>1</td><td>須山</td></tr>
    <tr><td>湖西市</td><td><code>431-03</code><span class="search-alias">43103</span></td><td>4</td><td>新居町中之郷・新居町新居</td></tr>
    <tr><td>湖西市</td><td><code>431-04</code><span class="search-alias">43104</span></td><td>25</td><td>新所・岡崎・梅田入会地・新所原東</td></tr>
    <tr><td>伊豆市</td><td><code>410-24</code><span class="search-alias">41024</span></td><td>16</td><td>小立野・修善寺</td></tr>
    <tr><td>伊豆市</td><td><code>410-25</code><span class="search-alias">41025</span></td><td>18</td><td>下白岩・地蔵堂</td></tr>
    <tr><td>伊豆市</td><td><code>410-32</code><span class="search-alias">41032</span></td><td>16</td><td>大平柿木・本柿木</td></tr>
    <tr><td>伊豆市</td><td><code>410-33</code><span class="search-alias">41033</span></td><td>4</td><td>八木沢・小土肥</td></tr>
    <tr><td>御前崎市</td><td><code>437-16</code><span class="search-alias">43716</span></td><td>14</td><td>上朝比奈・下朝比奈</td></tr>
    <tr><td>菊川市</td><td><code>437-15</code><span class="search-alias">43715</span></td><td>15</td><td>堂山新田・下平川</td></tr>
    <tr><td>菊川市</td><td><code>439-00</code><span class="search-alias">43900</span></td><td>32</td><td>中内田・東横地</td></tr>
    <tr><td>伊豆の国市</td><td><code>410-21</code><span class="search-alias">41021</span></td><td>18</td><td>富士見ニュータウン・エメラルドタウン</td></tr>
    <tr><td>伊豆の国市</td><td><code>410-22</code><span class="search-alias">41022</span></td><td>12</td><td>墹之上・北江間</td></tr>
    <tr><td>伊豆の国市</td><td><code>410-23</code><span class="search-alias">41023</span></td><td>17</td><td>宗光寺（星和）・田原野</td></tr>
    <tr><td>牧之原市</td><td><code>421-04</code><span class="search-alias">42104</span></td><td>16</td><td>白井（１２９１〜１６８２、１８３９〜１８４０番地）・牧之原（その他）</td></tr>
    <tr><td>牧之原市</td><td><code>421-05</code><span class="search-alias">42105</span></td><td>29</td><td>白井（その他）・鬼女新田</td></tr>
    <tr><td>賀茂郡東伊豆町</td><td><code>413-03</code><span class="search-alias">41303</span></td><td>5</td><td>奈良本・北川</td></tr>
    <tr><td>賀茂郡東伊豆町</td><td><code>413-04</code><span class="search-alias">41304</span></td><td>1</td><td>稲取</td></tr>
    <tr><td>賀茂郡河津町</td><td><code>413-05</code><span class="search-alias">41305</span></td><td>16</td><td>下佐ケ野・川津筏場</td></tr>
    <tr><td>賀茂郡南伊豆町</td><td><code>415-01</code><span class="search-alias">41501</span></td><td>6</td><td>石廊崎・手石</td></tr>
    <tr><td>賀茂郡南伊豆町</td><td><code>415-03</code><span class="search-alias">41503</span></td><td>18</td><td>毛倉野・下小野</td></tr>
    <tr><td>賀茂郡南伊豆町</td><td><code>415-05</code><span class="search-alias">41505</span></td><td>3</td><td>天神原・一町田</td></tr>
    <tr><td>賀茂郡松崎町</td><td><code>410-36</code><span class="search-alias">41036</span></td><td>23</td><td>岩科南側・岩科北側</td></tr>
    <tr><td>賀茂郡西伊豆町</td><td><code>410-35</code><span class="search-alias">41035</span></td><td>8</td><td>宇久須・安良里</td></tr>
    <tr><td>田方郡函南町</td><td><code>411-00</code><span class="search-alias">41100</span></td><td>1</td><td>桑原（箱根峠）・桑原（茨ケ平）</td></tr>
    <tr><td>田方郡函南町</td><td><code>419-01</code><span class="search-alias">41901</span></td><td>19</td><td>南箱根ダイヤランド・桑原（その他）</td></tr>
    <tr><td>駿東郡清水町</td><td><code>411-00</code><span class="search-alias">41100</span></td><td>1</td><td></td></tr>
    <tr><td>駿東郡清水町</td><td><code>411-09</code><span class="search-alias">41109</span></td><td>15</td><td>徳倉（上徳倉、下徳倉、外原）・久米田</td></tr>
    <tr><td>駿東郡長泉町</td><td><code>411-00</code><span class="search-alias">41100</span></td><td>1</td><td></td></tr>
    <tr><td>駿東郡長泉町</td><td><code>411-09</code><span class="search-alias">41109</span></td><td>12</td><td>納米里・上土狩</td></tr>
    <tr><td>駿東郡小山町</td><td><code>410-13</code><span class="search-alias">41013</span></td><td>23</td><td>中日向・大胡田</td></tr>
    <tr><td>駿東郡小山町</td><td><code>410-14</code><span class="search-alias">41014</span></td><td>2</td><td>自衛隊富士学校・須走</td></tr>
    <tr><td>榛原郡吉田町</td><td><code>421-03</code><span class="search-alias">42103</span></td><td>6</td><td>川尻・神戸</td></tr>
    <tr><td>榛原郡川根本町</td><td><code>428-03</code><span class="search-alias">42803</span></td><td>12</td><td>壱町河内・元藤川</td></tr>
    <tr><td>榛原郡川根本町</td><td><code>428-04</code><span class="search-alias">42804</span></td><td>10</td><td>桑野山・東藤川</td></tr>
    <tr><td>周智郡森町</td><td><code>437-02</code><span class="search-alias">43702</span></td><td>23</td><td>向天方・草ケ谷</td></tr>
  </tbody>
</table>
</div>

### 愛知県（69 个市区町村，197 个号段，7247 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>名古屋市千種区</td><td><code>464-00</code><span class="search-alias">46400</span></td><td>77</td><td>田代町（四観音道東）・田代町（四観音道西）</td></tr>
    <tr><td>名古屋市千種区</td><td><code>464-08</code><span class="search-alias">46408</span></td><td>50</td><td>田代町（瓶杁）・星が丘山手</td></tr>
    <tr><td>名古屋市東区</td><td><code>461-00</code><span class="search-alias">46100</span></td><td>42</td><td>東大曽根町・上竪杉町</td></tr>
    <tr><td>名古屋市北区</td><td><code>462-00</code><span class="search-alias">46200</span></td><td>54</td><td>楠町喜惣治新田・北久手町</td></tr>
    <tr><td>名古屋市北区</td><td><code>462-08</code><span class="search-alias">46208</span></td><td>56</td><td>東大曽根町上・上飯田南町</td></tr>
    <tr><td>名古屋市西区</td><td><code>451-00</code><span class="search-alias">45100</span></td><td>47</td><td>牛島町（次のビルを除く）・上名古屋</td></tr>
    <tr><td>名古屋市西区</td><td><code>451-60</code><span class="search-alias">45160</span></td><td>41</td><td>牛島町名古屋ルーセントタワー</td></tr>
    <tr><td>名古屋市西区</td><td><code>452-08</code><span class="search-alias">45208</span></td><td>38</td><td>上小田井・あし原町</td></tr>
    <tr><td>名古屋市中村区</td><td><code>450-00</code><span class="search-alias">45000</span></td><td>7</td><td>名駅（その他）・下広井町</td></tr>
    <tr><td>名古屋市中村区</td><td><code>450-60</code><span class="search-alias">45060</span></td><td>52</td><td>名駅ＪＲセントラルタワーズ</td></tr>
    <tr><td>名古屋市中村区</td><td><code>450-62</code><span class="search-alias">45062</span></td><td>48</td><td>名駅ミッドランドスクエア（高層棟）</td></tr>
    <tr><td>名古屋市中村区</td><td><code>450-63</code><span class="search-alias">45063</span></td><td>41</td><td>名駅ＪＰタワー名古屋</td></tr>
    <tr><td>名古屋市中村区</td><td><code>450-64</code><span class="search-alias">45064</span></td><td>35</td><td>名駅大名古屋ビルヂング</td></tr>
    <tr><td>名古屋市中村区</td><td><code>450-66</code><span class="search-alias">45066</span></td><td>47</td><td>名駅ＪＲゲートタワー</td></tr>
    <tr><td>名古屋市中村区</td><td><code>453-00</code><span class="search-alias">45300</span></td><td>51</td><td>名駅（１−１−８、１−１−１２、１−１−１３、１−１−１４、１−３−４、１−３−７）・稲葉地本通</td></tr>
    <tr><td>名古屋市中村区</td><td><code>453-08</code><span class="search-alias">45308</span></td><td>63</td><td>平池町（次のビルを除く）・荒輪井町</td></tr>
    <tr><td>名古屋市中村区</td><td><code>453-61</code><span class="search-alias">45361</span></td><td>37</td><td>平池町グローバルゲート</td></tr>
    <tr><td>名古屋市中区</td><td><code>460-00</code><span class="search-alias">46000</span></td><td>25</td><td>富士見町・二の丸</td></tr>
    <tr><td>名古屋市昭和区</td><td><code>466-00</code><span class="search-alias">46600</span></td><td>48</td><td>御器所通・御器所町</td></tr>
    <tr><td>名古屋市昭和区</td><td><code>466-08</code><span class="search-alias">46608</span></td><td>45</td><td>八事富士見・川名山町</td></tr>
    <tr><td>名古屋市瑞穂区</td><td><code>467-00</code><span class="search-alias">46700</span></td><td>59</td><td>弥富町清水ケ岡・弥富町月見ケ岡</td></tr>
    <tr><td>名古屋市瑞穂区</td><td><code>467-08</code><span class="search-alias">46708</span></td><td>59</td><td>瑞穂町（西藤塚）・瑞穂町（山の畑）</td></tr>
    <tr><td>名古屋市熱田区</td><td><code>456-00</code><span class="search-alias">45600</span></td><td>63</td><td>熱田新田東組・外土居町</td></tr>
    <tr><td>名古屋市中川区</td><td><code>454-00</code><span class="search-alias">45400</span></td><td>47</td><td>熱田新田東組・元中野町</td></tr>
    <tr><td>名古屋市中川区</td><td><code>454-08</code><span class="search-alias">45408</span></td><td>70</td><td>東中島町・篠原橋通</td></tr>
    <tr><td>名古屋市中川区</td><td><code>454-09</code><span class="search-alias">45409</span></td><td>72</td><td>岩塚町（本地）・富田町千音寺</td></tr>
    <tr><td>名古屋市港区</td><td><code>455-00</code><span class="search-alias">45500</span></td><td>63</td><td>熱田前新田・南十一番町</td></tr>
    <tr><td>名古屋市港区</td><td><code>455-08</code><span class="search-alias">45508</span></td><td>62</td><td>南陽町福田前新田・南陽町茶屋後新田</td></tr>
    <tr><td>名古屋市南区</td><td><code>457-00</code><span class="search-alias">45700</span></td><td>66</td><td>星崎町（殿海道）・星崎町（阿原）</td></tr>
    <tr><td>名古屋市南区</td><td><code>457-08</code><span class="search-alias">45708</span></td><td>51</td><td>鳴尾町（丹後江）・東又兵ヱ町</td></tr>
    <tr><td>名古屋市守山区</td><td><code>463-00</code><span class="search-alias">46300</span></td><td>90</td><td>瀬古（大字）・守山（番地）</td></tr>
    <tr><td>名古屋市守山区</td><td><code>463-08</code><span class="search-alias">46308</span></td><td>14</td><td>百合が丘・笹ヶ根</td></tr>
    <tr><td>名古屋市緑区</td><td><code>458-00</code><span class="search-alias">45800</span></td><td>37</td><td>作の山町・潮見が丘</td></tr>
    <tr><td>名古屋市緑区</td><td><code>458-08</code><span class="search-alias">45808</span></td><td>49</td><td>鳴海町（有松裏）・鳴海町（伝治山）</td></tr>
    <tr><td>名古屋市緑区</td><td><code>458-09</code><span class="search-alias">45809</span></td><td>21</td><td>有松町桶狭間（その他）・有松町桶狭間（愛宕西）</td></tr>
    <tr><td>名古屋市緑区</td><td><code>459-80</code><span class="search-alias">45980</span></td><td>16</td><td>有松南・南大高</td></tr>
    <tr><td>名古屋市名東区</td><td><code>465-00</code><span class="search-alias">46500</span></td><td>80</td><td>猪高町上社・猪高町高針</td></tr>
    <tr><td>名古屋市天白区</td><td><code>468-00</code><span class="search-alias">46800</span></td><td>66</td><td>天白町島田・天白町平針</td></tr>
    <tr><td>名古屋市天白区</td><td><code>468-08</code><span class="search-alias">46808</span></td><td>1</td><td>相川</td></tr>
    <tr><td>豊橋市</td><td><code>440-00</code><span class="search-alias">44000</span></td><td>72</td><td>花田町西宿（１１０−２、１１０−７、１１０−１０番地を除く）・花田町官有地（無番地を除く）</td></tr>
    <tr><td>豊橋市</td><td><code>440-08</code><span class="search-alias">44008</span></td><td>66</td><td>高師町（北原、その他）・飯村町（西山、高山）</td></tr>
    <tr><td>豊橋市</td><td><code>441-00</code><span class="search-alias">44100</span></td><td>1</td><td></td></tr>
    <tr><td>豊橋市</td><td><code>441-01</code><span class="search-alias">44101</span></td><td>6</td><td>日色野町・梅薮西町</td></tr>
    <tr><td>豊橋市</td><td><code>441-11</code><span class="search-alias">44111</span></td><td>11</td><td>石巻小野田町・石巻中山町</td></tr>
    <tr><td>豊橋市</td><td><code>441-31</code><span class="search-alias">44131</span></td><td>33</td><td>大脇町（大脇ノ谷）・大岩町（北元屋敷）</td></tr>
    <tr><td>豊橋市</td><td><code>441-32</code><span class="search-alias">44132</span></td><td>7</td><td>東赤沢町・伊古部町</td></tr>
    <tr><td>豊橋市</td><td><code>441-33</code><span class="search-alias">44133</span></td><td>2</td><td>老津町・杉山町</td></tr>
    <tr><td>豊橋市</td><td><code>441-80</code><span class="search-alias">44180</span></td><td>83</td><td>花田町（その他）・花田町（西郷）</td></tr>
    <tr><td>豊橋市</td><td><code>441-81</code><span class="search-alias">44181</span></td><td>42</td><td>高師町（北原１、１−５７、５８、７６、８０〜８６、４４番地）・山田町（瀬戸、郷、西山）</td></tr>
    <tr><td>岡崎市</td><td><code>444-00</code><span class="search-alias">44400</span></td><td>66</td><td>箱柳町（その他）・井田町茨坪</td></tr>
    <tr><td>岡崎市</td><td><code>444-02</code><span class="search-alias">44402</span></td><td>29</td><td>上三ツ木町・下三ツ木町</td></tr>
    <tr><td>岡崎市</td><td><code>444-08</code><span class="search-alias">44408</span></td><td>76</td><td>明大寺町（西郷中）・明大寺町（仲ケ入）</td></tr>
    <tr><td>岡崎市</td><td><code>444-09</code><span class="search-alias">44409</span></td><td>42</td><td>西本郷町和志山・橋目町御小屋西</td></tr>
    <tr><td>岡崎市</td><td><code>444-21</code><span class="search-alias">44421</span></td><td>36</td><td>西阿知和町・井ノ口新町</td></tr>
    <tr><td>岡崎市</td><td><code>444-31</code><span class="search-alias">44431</span></td><td>15</td><td>箱柳町（中立）・真伝吉祥</td></tr>
    <tr><td>岡崎市</td><td><code>444-33</code><span class="search-alias">44433</span></td><td>9</td><td>茅原沢町・古部町</td></tr>
    <tr><td>岡崎市</td><td><code>444-34</code><span class="search-alias">44434</span></td><td>16</td><td>千万町町・小久田町</td></tr>
    <tr><td>岡崎市</td><td><code>444-35</code><span class="search-alias">44435</span></td><td>22</td><td>山綱町（その他）・みはらし台</td></tr>
    <tr><td>岡崎市</td><td><code>444-36</code><span class="search-alias">44436</span></td><td>18</td><td>鹿勝川町・東河原町</td></tr>
    <tr><td>一宮市</td><td><code>491-00</code><span class="search-alias">49100</span></td><td>65</td><td>今伊勢町馬寄（その他）・今伊勢町馬寄（舟入）</td></tr>
    <tr><td>一宮市</td><td><code>491-01</code><span class="search-alias">49101</span></td><td>25</td><td>浅井町尾関（長田）・浅井町大日比野</td></tr>
    <tr><td>一宮市</td><td><code>491-02</code><span class="search-alias">49102</span></td><td>1</td><td>奥町</td></tr>
    <tr><td>一宮市</td><td><code>491-03</code><span class="search-alias">49103</span></td><td>16</td><td>萩原町河田方・萩原町西御堂</td></tr>
    <tr><td>一宮市</td><td><code>491-08</code><span class="search-alias">49108</span></td><td>62</td><td>千秋町穂積塚本・大和町宮地花池</td></tr>
    <tr><td>一宮市</td><td><code>491-09</code><span class="search-alias">49109</span></td><td>32</td><td>大和町妙興寺・大和町南高井</td></tr>
    <tr><td>一宮市</td><td><code>493-00</code><span class="search-alias">49300</span></td><td>7</td><td>木曽川町三ツ法寺・木曽川町玉ノ井</td></tr>
    <tr><td>一宮市</td><td><code>493-80</code><span class="search-alias">49380</span></td><td>3</td><td>北方町曽根・北方町北方</td></tr>
    <tr><td>一宮市</td><td><code>494-00</code><span class="search-alias">49400</span></td><td>17</td><td>東加賀野井・小信中島</td></tr>
    <tr><td>瀬戸市</td><td><code>480-12</code><span class="search-alias">48012</span></td><td>16</td><td>上半田川町・下半田川町</td></tr>
    <tr><td>瀬戸市</td><td><code>489-00</code><span class="search-alias">48900</span></td><td>68</td><td>東古瀬戸町・西十三塚町</td></tr>
    <tr><td>瀬戸市</td><td><code>489-08</code><span class="search-alias">48908</span></td><td>88</td><td>南仲之切町・せいれい町</td></tr>
    <tr><td>瀬戸市</td><td><code>489-09</code><span class="search-alias">48909</span></td><td>75</td><td>ききょう台・北みずの坂</td></tr>
    <tr><td>半田市</td><td><code>475-00</code><span class="search-alias">47500</span></td><td>77</td><td>乙川源内林町・乙川西ノ宮町</td></tr>
    <tr><td>半田市</td><td><code>475-08</code><span class="search-alias">47508</span></td><td>71</td><td>乙川末広町・清水東町</td></tr>
    <tr><td>半田市</td><td><code>475-09</code><span class="search-alias">47509</span></td><td>64</td><td>北二ツ坂町・岩滑南浜町</td></tr>
    <tr><td>春日井市</td><td><code>480-03</code><span class="search-alias">48003</span></td><td>6</td><td>西尾町・明知町</td></tr>
    <tr><td>春日井市</td><td><code>486-00</code><span class="search-alias">48600</span></td><td>1</td><td></td></tr>
    <tr><td>春日井市</td><td><code>486-08</code><span class="search-alias">48608</span></td><td>52</td><td>大手田酉町・六軒屋町西</td></tr>
    <tr><td>春日井市</td><td><code>486-09</code><span class="search-alias">48609</span></td><td>59</td><td>春日井上ノ町・味美上ノ町</td></tr>
    <tr><td>春日井市</td><td><code>487-00</code><span class="search-alias">48700</span></td><td>26</td><td>高蔵寺町北・東神明町</td></tr>
    <tr><td>豊川市</td><td><code>441-01</code><span class="search-alias">44101</span></td><td>6</td><td>小坂井町・平井町</td></tr>
    <tr><td>豊川市</td><td><code>441-02</code><span class="search-alias">44102</span></td><td>9</td><td>御油町（炮六土）・御油町（その他）</td></tr>
    <tr><td>豊川市</td><td><code>441-03</code><span class="search-alias">44103</span></td><td>13</td><td>御津町上佐脇西ノ貝津・御津町下佐脇新梅田</td></tr>
    <tr><td>豊川市</td><td><code>441-12</code><span class="search-alias">44112</span></td><td>13</td><td>大木新町通・上長山町</td></tr>
    <tr><td>豊川市</td><td><code>442-00</code><span class="search-alias">44200</span></td><td>59</td><td>豊川西町・豊川栄町</td></tr>
    <tr><td>豊川市</td><td><code>442-08</code><span class="search-alias">44208</span></td><td>71</td><td>牛久保駅通・西香ノ木町</td></tr>
    <tr><td>津島市</td><td><code>496-00</code><span class="search-alias">49600</span></td><td>46</td><td>中一色町・鹿伏兎町</td></tr>
    <tr><td>津島市</td><td><code>496-08</code><span class="search-alias">49608</span></td><td>68</td><td>瑠璃小路町・下新田町</td></tr>
    <tr><td>碧南市</td><td><code>447-00</code><span class="search-alias">44700</span></td><td>74</td><td>大久手町・三度山町</td></tr>
    <tr><td>碧南市</td><td><code>447-08</code><span class="search-alias">44708</span></td><td>79</td><td>源氏神明町・棚尾本町</td></tr>
    <tr><td>刈谷市</td><td><code>448-00</code><span class="search-alias">44800</span></td><td>41</td><td>井ケ谷町・一ツ木町</td></tr>
    <tr><td>刈谷市</td><td><code>448-08</code><span class="search-alias">44808</span></td><td>47</td><td>半城土西町・半城土中町</td></tr>
    <tr><td>豊田市</td><td><code>441-25</code><span class="search-alias">44125</span></td><td>13</td><td>御所貝津町・小田木町</td></tr>
    <tr><td>豊田市</td><td><code>444-22</code><span class="search-alias">44422</span></td><td>21</td><td>松平志賀町・九久平町</td></tr>
    <tr><td>豊田市</td><td><code>444-23</code><span class="search-alias">44423</span></td><td>27</td><td>岩神町（その他）・井ノ口町</td></tr>
    <tr><td>豊田市</td><td><code>444-24</code><span class="search-alias">44424</span></td><td>20</td><td>岩神町（足助高等学校）・山ノ中立町</td></tr>
    <tr><td>豊田市</td><td><code>444-25</code><span class="search-alias">44425</span></td><td>25</td><td>足助白山町・北小田町</td></tr>
    <tr><td>豊田市</td><td><code>444-26</code><span class="search-alias">44426</span></td><td>8</td><td>上八木町・五反田町</td></tr>
    <tr><td>豊田市</td><td><code>444-28</code><span class="search-alias">44428</span></td><td>39</td><td>小滝野町・日下部町</td></tr>
    <tr><td>豊田市</td><td><code>444-32</code><span class="search-alias">44432</span></td><td>22</td><td>下山田代町・田平沢町</td></tr>
    <tr><td>豊田市</td><td><code>470-03</code><span class="search-alias">47003</span></td><td>56</td><td>手呂町樋田・保見ケ丘</td></tr>
    <tr><td>豊田市</td><td><code>470-04</code><span class="search-alias">47004</span></td><td>19</td><td>西市野々町・藤岡飯野町</td></tr>
    <tr><td>豊田市</td><td><code>470-05</code><span class="search-alias">47005</span></td><td>43</td><td>小原大倉町・三ツ久保町</td></tr>
    <tr><td>豊田市</td><td><code>470-12</code><span class="search-alias">47012</span></td><td>16</td><td>畝部東町・桝塚西町</td></tr>
    <tr><td>豊田市</td><td><code>471-00</code><span class="search-alias">47100</span></td><td>72</td><td>日之出町・東梅坪町</td></tr>
    <tr><td>豊田市</td><td><code>471-08</code><span class="search-alias">47108</span></td><td>69</td><td>鴻ノ巣町・野見山町</td></tr>
    <tr><td>豊田市</td><td><code>473-09</code><span class="search-alias">47309</span></td><td>33</td><td>若林東町中外根・西岡町星ケ丘</td></tr>
    <tr><td>安城市</td><td><code>444-11</code><span class="search-alias">44411</span></td><td>11</td><td>姫小川町・藤井町</td></tr>
    <tr><td>安城市</td><td><code>444-12</code><span class="search-alias">44412</span></td><td>16</td><td>城ケ入町（北立出）・和泉町（北大木）</td></tr>
    <tr><td>安城市</td><td><code>446-00</code><span class="search-alias">44600</span></td><td>61</td><td>三河安城南町・三河安城本町</td></tr>
    <tr><td>西尾市</td><td><code>444-03</code><span class="search-alias">44403</span></td><td>28</td><td>羽塚西ノ山・上矢田町</td></tr>
    <tr><td>西尾市</td><td><code>444-04</code><span class="search-alias">44404</span></td><td>22</td><td>一色町坂田新田・一色町佐久島</td></tr>
    <tr><td>西尾市</td><td><code>444-05</code><span class="search-alias">44405</span></td><td>24</td><td>吉良町下横須賀・吉良町上横須賀</td></tr>
    <tr><td>西尾市</td><td><code>444-07</code><span class="search-alias">44407</span></td><td>4</td><td>東幡豆町・西幡豆町</td></tr>
    <tr><td>西尾市</td><td><code>445-00</code><span class="search-alias">44500</span></td><td>56</td><td>つくしが丘・下永良町</td></tr>
    <tr><td>西尾市</td><td><code>445-08</code><span class="search-alias">44508</span></td><td>68</td><td>上道目記町・下道目記町</td></tr>
    <tr><td>蒲郡市</td><td><code>443-00</code><span class="search-alias">44300</span></td><td>40</td><td>新井形町南・新井形町</td></tr>
    <tr><td>蒲郡市</td><td><code>443-01</code><span class="search-alias">44301</span></td><td>6</td><td>形原町春日浦・形原町北浜</td></tr>
    <tr><td>犬山市</td><td><code>484-00</code><span class="search-alias">48400</span></td><td>86</td><td>もえぎケ丘・池野安楽寺</td></tr>
    <tr><td>犬山市</td><td><code>484-08</code><span class="search-alias">48408</span></td><td>83</td><td>九左エ門廻り・羽黒恩田島</td></tr>
    <tr><td>犬山市</td><td><code>484-09</code><span class="search-alias">48409</span></td><td>55</td><td>五郎丸二タ俣・楽田勝部前</td></tr>
    <tr><td>常滑市</td><td><code>479-00</code><span class="search-alias">47900</span></td><td>70</td><td>長峰一ノ切・長峰四ノ切</td></tr>
    <tr><td>常滑市</td><td><code>479-08</code><span class="search-alias">47908</span></td><td>66</td><td>大谷朝陽ケ丘・セントレア</td></tr>
    <tr><td>江南市</td><td><code>483-00</code><span class="search-alias">48300</span></td><td>1</td><td></td></tr>
    <tr><td>江南市</td><td><code>483-80</code><span class="search-alias">48380</span></td><td>72</td><td>草井町（南、榊戸、千代見）・中般若町（川端、北浦）</td></tr>
    <tr><td>江南市</td><td><code>483-81</code><span class="search-alias">48381</span></td><td>74</td><td>北野町（旭、郷浦）・小折町（八反畑）</td></tr>
    <tr><td>江南市</td><td><code>483-82</code><span class="search-alias">48382</span></td><td>67</td><td>上奈良町（瑞穂、観音寺、久保、郷）・上奈良町（栄、旭、錦、天王、緑）</td></tr>
    <tr><td>江南市</td><td><code>483-83</code><span class="search-alias">48383</span></td><td>79</td><td>飛高町（夫見添、栄）・後飛保町神明野</td></tr>
    <tr><td>江南市</td><td><code>483-84</code><span class="search-alias">48384</span></td><td>30</td><td>小杁町長者毛西・小杁町長者毛東</td></tr>
    <tr><td>小牧市</td><td><code>485-00</code><span class="search-alias">48500</span></td><td>74</td><td>大山（小牧大山）・北外山入鹿新田</td></tr>
    <tr><td>小牧市</td><td><code>485-08</code><span class="search-alias">48508</span></td><td>22</td><td>大山（篠岡大山）・小牧原</td></tr>
    <tr><td>稲沢市</td><td><code>490-13</code><span class="search-alias">49013</span></td><td>13</td><td>平和町（光和、塩川、下起北、下起中、下起東、下起南、勝幡新田、城西、城之内、須ケ脇、那古良、平六、前平、明和、嫁振、嫁振北、嫁振東、領内）・平和町（丸渕上、丸渕下、鷲尾）</td></tr>
    <tr><td>稲沢市</td><td><code>492-00</code><span class="search-alias">49200</span></td><td>1</td><td></td></tr>
    <tr><td>稲沢市</td><td><code>492-80</code><span class="search-alias">49280</span></td><td>65</td><td>下津北信正寺町・下津南信正寺町</td></tr>
    <tr><td>稲沢市</td><td><code>492-81</code><span class="search-alias">49281</span></td><td>71</td><td>小池正明寺町北街道・井之口小番戸町</td></tr>
    <tr><td>稲沢市</td><td><code>492-82</code><span class="search-alias">49282</span></td><td>85</td><td>奥田北花ノ木町・奥田南花ノ木町</td></tr>
    <tr><td>稲沢市</td><td><code>492-83</code><span class="search-alias">49283</span></td><td>74</td><td>一色跡之口町・一色中屋敷町</td></tr>
    <tr><td>稲沢市</td><td><code>492-84</code><span class="search-alias">49284</span></td><td>59</td><td>中之庄元屋敷町・大矢浄土寺町</td></tr>
    <tr><td>稲沢市</td><td><code>495-00</code><span class="search-alias">49500</span></td><td>20</td><td>祖父江町西鵜之本・祖父江町高熊西</td></tr>
    <tr><td>新城市</td><td><code>441-13</code><span class="search-alias">44113</span></td><td>70</td><td>平井（東原、西原、原）・井道、奥井道、内井道</td></tr>
    <tr><td>新城市</td><td><code>441-14</code><span class="search-alias">44114</span></td><td>12</td><td>作手木和田・作手中河内</td></tr>
    <tr><td>新城市</td><td><code>441-15</code><span class="search-alias">44115</span></td><td>6</td><td>作手大和田・作手高松</td></tr>
    <tr><td>新城市</td><td><code>441-16</code><span class="search-alias">44116</span></td><td>21</td><td>門谷（鳳来寺７番地）・七郷一色</td></tr>
    <tr><td>新城市</td><td><code>441-19</code><span class="search-alias">44119</span></td><td>12</td><td>門谷（その他）・玖老勢</td></tr>
    <tr><td>東海市</td><td><code>476-00</code><span class="search-alias">47600</span></td><td>12</td><td>富木島町伏見・荒尾町水深</td></tr>
    <tr><td>東海市</td><td><code>477-00</code><span class="search-alias">47700</span></td><td>7</td><td>高横須賀町・加木屋町</td></tr>
    <tr><td>大府市</td><td><code>474-00</code><span class="search-alias">47400</span></td><td>37</td><td>共和町（キョウワマチ）・森岡町（その他）</td></tr>
    <tr><td>知多市</td><td><code>478-00</code><span class="search-alias">47800</span></td><td>56</td><td>岡田緑が丘・新舞子東町</td></tr>
    <tr><td>知立市</td><td><code>472-00</code><span class="search-alias">47200</span></td><td>45</td><td>谷田町本林・八ツ田町</td></tr>
    <tr><td>尾張旭市</td><td><code>488-00</code><span class="search-alias">48800</span></td><td>63</td><td>北原山町大久保見・北原山町陀摩屋敷</td></tr>
    <tr><td>尾張旭市</td><td><code>488-08</code><span class="search-alias">48808</span></td><td>52</td><td>西大道町八瀬の木前・東大道町曽我廻間</td></tr>
    <tr><td>高浜市</td><td><code>444-13</code><span class="search-alias">44413</span></td><td>21</td><td>芳川町・論地町</td></tr>
    <tr><td>岩倉市</td><td><code>482-00</code><span class="search-alias">48200</span></td><td>34</td><td>大山寺元町・稲荷町羽根</td></tr>
    <tr><td>豊明市</td><td><code>470-11</code><span class="search-alias">47011</span></td><td>46</td><td>三崎町（ゆたか台）・阿野町（北上ノ山）</td></tr>
    <tr><td>日進市</td><td><code>470-01</code><span class="search-alias">47001</span></td><td>28</td><td>米野木町・浅田平子</td></tr>
    <tr><td>田原市</td><td><code>441-34</code><span class="search-alias">44134</span></td><td>32</td><td>東神戸町・西神戸町</td></tr>
    <tr><td>田原市</td><td><code>441-35</code><span class="search-alias">44135</span></td><td>5</td><td>赤羽根町・若見町</td></tr>
    <tr><td>田原市</td><td><code>441-36</code><span class="search-alias">44136</span></td><td>25</td><td>小塩津町・八王子町</td></tr>
    <tr><td>愛西市</td><td><code>496-00</code><span class="search-alias">49600</span></td><td>1</td><td></td></tr>
    <tr><td>愛西市</td><td><code>496-09</code><span class="search-alias">49609</span></td><td>34</td><td>新右エ門新田町・善太新田町</td></tr>
    <tr><td>愛西市</td><td><code>496-80</code><span class="search-alias">49680</span></td><td>40</td><td>二子町上丸島・二子町小判山</td></tr>
    <tr><td>清須市</td><td><code>452-00</code><span class="search-alias">45200</span></td><td>52</td><td>西枇杷島町一反五畝割・西枇杷島町西笹子原</td></tr>
    <tr><td>清須市</td><td><code>452-09</code><span class="search-alias">45209</span></td><td>33</td><td>助七（１、２丁目）・助七（その他）</td></tr>
    <tr><td>北名古屋市</td><td><code>481-00</code><span class="search-alias">48100</span></td><td>27</td><td>鍜治ケ一色・加島新田</td></tr>
    <tr><td>弥富市</td><td><code>490-14</code><span class="search-alias">49014</span></td><td>20</td><td>四郎兵衛町・上押萩町</td></tr>
    <tr><td>弥富市</td><td><code>498-00</code><span class="search-alias">49800</span></td><td>61</td><td>平島町（喜右味名）・鯏浦町（西前新田）</td></tr>
    <tr><td>みよし市</td><td><code>470-02</code><span class="search-alias">47002</span></td><td>29</td><td>三好丘あおば・ひばりヶ丘</td></tr>
    <tr><td>あま市</td><td><code>490-11</code><span class="search-alias">49011</span></td><td>13</td><td>新居屋・西今宿</td></tr>
    <tr><td>あま市</td><td><code>490-12</code><span class="search-alias">49012</span></td><td>18</td><td>乙之子・東溝口</td></tr>
    <tr><td>あま市</td><td><code>497-00</code><span class="search-alias">49700</span></td><td>12</td><td>七宝町下之森・七宝町沖之島</td></tr>
    <tr><td>長久手市</td><td><code>480-11</code><span class="search-alias">48011</span></td><td>70</td><td>岩作琵琶ケ池・岩作八瀬ノ木</td></tr>
    <tr><td>長久手市</td><td><code>480-13</code><span class="search-alias">48013</span></td><td>42</td><td>茨ケ廻間・葭ケ廻間</td></tr>
    <tr><td>愛知郡東郷町</td><td><code>470-01</code><span class="search-alias">47001</span></td><td>13</td><td>和合ケ丘・北山台</td></tr>
    <tr><td>西春日井郡豊山町</td><td><code>480-02</code><span class="search-alias">48002</span></td><td>3</td><td>青山・豊場</td></tr>
    <tr><td>丹羽郡大口町</td><td><code>480-01</code><span class="search-alias">48001</span></td><td>27</td><td>さつきケ丘・中小口</td></tr>
    <tr><td>丹羽郡扶桑町</td><td><code>480-01</code><span class="search-alias">48001</span></td><td>8</td><td>南山名・高雄</td></tr>
    <tr><td>海部郡大治町</td><td><code>490-11</code><span class="search-alias">49011</span></td><td>13</td><td>八ツ屋・堀之内</td></tr>
    <tr><td>海部郡蟹江町</td><td><code>497-00</code><span class="search-alias">49700</span></td><td>28</td><td>鍋蓋新田・蟹江新町</td></tr>
    <tr><td>海部郡飛島村</td><td><code>490-14</code><span class="search-alias">49014</span></td><td>16</td><td>飛島新田（元起之郷）・梅之郷</td></tr>
    <tr><td>知多郡阿久比町</td><td><code>470-22</code><span class="search-alias">47022</span></td><td>15</td><td>陽なたの丘・卯坂南</td></tr>
    <tr><td>知多郡東浦町</td><td><code>470-21</code><span class="search-alias">47021</span></td><td>6</td><td>石浜・緒川</td></tr>
    <tr><td>知多郡南知多町</td><td><code>470-33</code><span class="search-alias">47033</span></td><td>3</td><td>山海・内海</td></tr>
    <tr><td>知多郡南知多町</td><td><code>470-34</code><span class="search-alias">47034</span></td><td>2</td><td>豊丘・豊浜</td></tr>
    <tr><td>知多郡南知多町</td><td><code>470-35</code><span class="search-alias">47035</span></td><td>5</td><td>日間賀島・師崎</td></tr>
    <tr><td>知多郡美浜町</td><td><code>470-24</code><span class="search-alias">47024</span></td><td>13</td><td>河和（上前田）・河和（北田面）</td></tr>
    <tr><td>知多郡美浜町</td><td><code>470-32</code><span class="search-alias">47032</span></td><td>7</td><td>美浜緑苑・小野浦</td></tr>
    <tr><td>知多郡武豊町</td><td><code>470-23</code><span class="search-alias">47023</span></td><td>79</td><td>沢田新田・ヲヲガケ</td></tr>
    <tr><td>知多郡武豊町</td><td><code>470-25</code><span class="search-alias">47025</span></td><td>31</td><td>道仙田・一号地</td></tr>
    <tr><td>額田郡幸田町</td><td><code>444-01</code><span class="search-alias">44401</span></td><td>19</td><td>上六栗・久保田</td></tr>
    <tr><td>北設楽郡設楽町</td><td><code>441-22</code><span class="search-alias">44122</span></td><td>4</td><td>三都橋・田峯</td></tr>
    <tr><td>北設楽郡設楽町</td><td><code>441-23</code><span class="search-alias">44123</span></td><td>11</td><td>長江・松戸</td></tr>
    <tr><td>北設楽郡設楽町</td><td><code>441-24</code><span class="search-alias">44124</span></td><td>4</td><td>西納庫（その他）・東納庫</td></tr>
    <tr><td>北設楽郡設楽町</td><td><code>441-25</code><span class="search-alias">44125</span></td><td>1</td><td>西納庫（沖ノ平）</td></tr>
    <tr><td>北設楽郡設楽町</td><td><code>441-26</code><span class="search-alias">44126</span></td><td>1</td><td>津具</td></tr>
    <tr><td>北設楽郡東栄町</td><td><code>449-02</code><span class="search-alias">44902</span></td><td>13</td><td>東薗目・西薗目</td></tr>
    <tr><td>北設楽郡豊根村</td><td><code>431-41</code><span class="search-alias">43141</span></td><td>1</td><td>富山</td></tr>
    <tr><td>北設楽郡豊根村</td><td><code>449-04</code><span class="search-alias">44904</span></td><td>6</td><td>上黒川・坂宇場</td></tr>
  </tbody>
</table>
</div>

### 三重県（29 个市区町村，131 个号段，2457 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>津市</td><td><code>510-03</code><span class="search-alias">51003</span></td><td>16</td><td>河芸町千里ケ丘・河芸町南黒田</td></tr>
    <tr><td>津市</td><td><code>514-00</code><span class="search-alias">51400</span></td><td>70</td><td>一身田上津部田・片田長谷場町</td></tr>
    <tr><td>津市</td><td><code>514-01</code><span class="search-alias">51401</span></td><td>17</td><td>一身田大古曽・大里小野田町</td></tr>
    <tr><td>津市</td><td><code>514-03</code><span class="search-alias">51403</span></td><td>15</td><td>香良洲町（その他）・香良洲町（川原）</td></tr>
    <tr><td>津市</td><td><code>514-08</code><span class="search-alias">51408</span></td><td>29</td><td>高茶屋小森上野町・下弁財町津興</td></tr>
    <tr><td>津市</td><td><code>514-11</code><span class="search-alias">51411</span></td><td>31</td><td>久居西鷹跡町・久居東鷹跡町</td></tr>
    <tr><td>津市</td><td><code>514-12</code><span class="search-alias">51412</span></td><td>8</td><td>久居緑が丘町・久居一色町</td></tr>
    <tr><td>津市</td><td><code>514-21</code><span class="search-alias">51421</span></td><td>12</td><td>美里町五百野・美里町日南田</td></tr>
    <tr><td>津市</td><td><code>514-22</code><span class="search-alias">51422</span></td><td>14</td><td>芸濃町北神山・芸濃町小野平</td></tr>
    <tr><td>津市</td><td><code>514-23</code><span class="search-alias">51423</span></td><td>24</td><td>安濃町田端上野・安濃町東観音寺</td></tr>
    <tr><td>津市</td><td><code>515-25</code><span class="search-alias">51525</span></td><td>18</td><td>一志町小山（小山台地）・一志町八太（一志団地）</td></tr>
    <tr><td>津市</td><td><code>515-26</code><span class="search-alias">51526</span></td><td>16</td><td>グリンタウン榊原・白山町八対野</td></tr>
    <tr><td>津市</td><td><code>515-31</code><span class="search-alias">51531</span></td><td>9</td><td>白山町福田山・白山町北家城</td></tr>
    <tr><td>津市</td><td><code>515-32</code><span class="search-alias">51532</span></td><td>3</td><td>美杉町下之川・美杉町八手俣</td></tr>
    <tr><td>津市</td><td><code>515-33</code><span class="search-alias">51533</span></td><td>3</td><td>美杉町丹生俣・美杉町上多気</td></tr>
    <tr><td>津市</td><td><code>515-34</code><span class="search-alias">51534</span></td><td>1</td><td>美杉町八知</td></tr>
    <tr><td>津市</td><td><code>515-35</code><span class="search-alias">51535</span></td><td>6</td><td>美杉町太郎生・美杉町石名原</td></tr>
    <tr><td>四日市市</td><td><code>510-00</code><span class="search-alias">51000</span></td><td>78</td><td>南いかるが町・沖の島町</td></tr>
    <tr><td>四日市市</td><td><code>510-01</code><span class="search-alias">51001</span></td><td>7</td><td>楠町南五味塚・楠町北五味塚</td></tr>
    <tr><td>四日市市</td><td><code>510-08</code><span class="search-alias">51008</span></td><td>69</td><td>阿倉川新町・みゆきケ丘</td></tr>
    <tr><td>四日市市</td><td><code>510-09</code><span class="search-alias">51009</span></td><td>20</td><td>波木が丘町・西日野町</td></tr>
    <tr><td>四日市市</td><td><code>510-80</code><span class="search-alias">51080</span></td><td>33</td><td>下さざらい町・天カ須賀新町</td></tr>
    <tr><td>四日市市</td><td><code>512-03</code><span class="search-alias">51203</span></td><td>1</td><td>水沢野田町</td></tr>
    <tr><td>四日市市</td><td><code>512-09</code><span class="search-alias">51209</span></td><td>23</td><td>山之一色町・川島新町</td></tr>
    <tr><td>四日市市</td><td><code>512-11</code><span class="search-alias">51211</span></td><td>10</td><td>堂ケ山町・和無田町</td></tr>
    <tr><td>四日市市</td><td><code>512-12</code><span class="search-alias">51212</span></td><td>14</td><td>あがたが丘・桜台本町</td></tr>
    <tr><td>四日市市</td><td><code>512-13</code><span class="search-alias">51213</span></td><td>6</td><td>まきの木台・西村町</td></tr>
    <tr><td>四日市市</td><td><code>512-80</code><span class="search-alias">51280</span></td><td>20</td><td>あさけが丘・あかつき台</td></tr>
    <tr><td>伊勢市</td><td><code>515-05</code><span class="search-alias">51505</span></td><td>11</td><td>御薗町上條（三軒屋）・西豊浜町</td></tr>
    <tr><td>伊勢市</td><td><code>516-00</code><span class="search-alias">51600</span></td><td>61</td><td>朝熊町（その他）・宇治中之切町</td></tr>
    <tr><td>伊勢市</td><td><code>516-08</code><span class="search-alias">51608</span></td><td>6</td><td>御薗町上條（その他）・御薗町王中島</td></tr>
    <tr><td>伊勢市</td><td><code>516-11</code><span class="search-alias">51611</span></td><td>8</td><td>矢持町・佐八町</td></tr>
    <tr><td>伊勢市</td><td><code>517-00</code><span class="search-alias">51700</span></td><td>1</td><td>朝熊町（池の浦、箕曲瀬）</td></tr>
    <tr><td>伊勢市</td><td><code>519-05</code><span class="search-alias">51905</span></td><td>7</td><td>小俣町湯田・小俣町本町</td></tr>
    <tr><td>伊勢市</td><td><code>519-06</code><span class="search-alias">51906</span></td><td>10</td><td>二見町山田原・二見町今一色</td></tr>
    <tr><td>松阪市</td><td><code>515-00</code><span class="search-alias">51500</span></td><td>70</td><td>南虹が丘町・朝日町一区</td></tr>
    <tr><td>松阪市</td><td><code>515-01</code><span class="search-alias">51501</span></td><td>21</td><td>垣内田町・大垣内町</td></tr>
    <tr><td>松阪市</td><td><code>515-02</code><span class="search-alias">51502</span></td><td>15</td><td>上七見町・伊勢場町</td></tr>
    <tr><td>松阪市</td><td><code>515-08</code><span class="search-alias">51508</span></td><td>30</td><td>新松ケ島町・外五曲町</td></tr>
    <tr><td>松阪市</td><td><code>515-11</code><span class="search-alias">51511</span></td><td>7</td><td>大河内町・阪内町</td></tr>
    <tr><td>松阪市</td><td><code>515-12</code><span class="search-alias">51512</span></td><td>5</td><td>小片野町・六呂木町</td></tr>
    <tr><td>松阪市</td><td><code>515-13</code><span class="search-alias">51513</span></td><td>4</td><td>飯南町下仁柿・飯南町上仁柿</td></tr>
    <tr><td>松阪市</td><td><code>515-14</code><span class="search-alias">51514</span></td><td>3</td><td>飯南町向粥見・飯南町有間野</td></tr>
    <tr><td>松阪市</td><td><code>515-15</code><span class="search-alias">51515</span></td><td>6</td><td>飯高町野々口・飯高町下滝野</td></tr>
    <tr><td>松阪市</td><td><code>515-16</code><span class="search-alias">51516</span></td><td>8</td><td>飯高町七日市・飯高町青田</td></tr>
    <tr><td>松阪市</td><td><code>515-17</code><span class="search-alias">51517</span></td><td>11</td><td>飯高町草鹿野・飯高町太良木</td></tr>
    <tr><td>松阪市</td><td><code>515-21</code><span class="search-alias">51521</span></td><td>21</td><td>喜多村新田町・小舟江町</td></tr>
    <tr><td>松阪市</td><td><code>515-23</code><span class="search-alias">51523</span></td><td>33</td><td>嬉野川原木造町・嬉野井之上町</td></tr>
    <tr><td>松阪市</td><td><code>515-24</code><span class="search-alias">51524</span></td><td>13</td><td>嬉野釜生田町・嬉野滝之川町</td></tr>
    <tr><td>松阪市</td><td><code>519-21</code><span class="search-alias">51921</span></td><td>8</td><td>御麻生薗町・阿波曽町</td></tr>
    <tr><td>桑名市</td><td><code>511-00</code><span class="search-alias">51100</span></td><td>79</td><td>上之輪新田・千代田町</td></tr>
    <tr><td>桑名市</td><td><code>511-01</code><span class="search-alias">51101</span></td><td>20</td><td>多度町大鳥居・多度町南之郷</td></tr>
    <tr><td>桑名市</td><td><code>511-08</code><span class="search-alias">51108</span></td><td>58</td><td>陽だまりの丘・さくらの丘</td></tr>
    <tr><td>桑名市</td><td><code>511-09</code><span class="search-alias">51109</span></td><td>28</td><td>広見ケ丘・星見ケ丘</td></tr>
    <tr><td>桑名市</td><td><code>511-11</code><span class="search-alias">51111</span></td><td>39</td><td>長島町西外面市街・長島町又木市街</td></tr>
    <tr><td>鈴鹿市</td><td><code>510-02</code><span class="search-alias">51002</span></td><td>48</td><td>稲生こがね園・鈴鹿ハイツ</td></tr>
    <tr><td>鈴鹿市</td><td><code>513-00</code><span class="search-alias">51300</span></td><td>54</td><td>釆女が丘町・加佐登町</td></tr>
    <tr><td>鈴鹿市</td><td><code>513-08</code><span class="search-alias">51308</span></td><td>46</td><td>神戸本多町・飯野寺家町</td></tr>
    <tr><td>鈴鹿市</td><td><code>513-11</code><span class="search-alias">51311</span></td><td>4</td><td>下大久保町・自由ヶ丘</td></tr>
    <tr><td>鈴鹿市</td><td><code>519-02</code><span class="search-alias">51902</span></td><td>2</td><td>東庄内町・西庄内町</td></tr>
    <tr><td>鈴鹿市</td><td><code>519-03</code><span class="search-alias">51903</span></td><td>10</td><td>小岐須町・椿一宮町</td></tr>
    <tr><td>名張市</td><td><code>518-04</code><span class="search-alias">51804</span></td><td>74</td><td>つつじが丘北１０番町・つつじが丘北９番町</td></tr>
    <tr><td>名張市</td><td><code>518-05</code><span class="search-alias">51805</span></td><td>5</td><td>上長瀬・奈垣</td></tr>
    <tr><td>名張市</td><td><code>518-06</code><span class="search-alias">51806</span></td><td>38</td><td>桔梗が丘西３番町・桔梗が丘西１番町</td></tr>
    <tr><td>名張市</td><td><code>518-07</code><span class="search-alias">51807</span></td><td>57</td><td>梅が丘南３番町・梅が丘南１番町</td></tr>
    <tr><td>尾鷲市</td><td><code>519-34</code><span class="search-alias">51934</span></td><td>1</td><td>須賀利町</td></tr>
    <tr><td>尾鷲市</td><td><code>519-36</code><span class="search-alias">51936</span></td><td>46</td><td>南浦（クチスボ）・南浦（倉ノ谷）</td></tr>
    <tr><td>尾鷲市</td><td><code>519-37</code><span class="search-alias">51937</span></td><td>2</td><td>九鬼町・早田町</td></tr>
    <tr><td>尾鷲市</td><td><code>519-38</code><span class="search-alias">51938</span></td><td>4</td><td>三木浦町・三木里町</td></tr>
    <tr><td>尾鷲市</td><td><code>519-39</code><span class="search-alias">51939</span></td><td>4</td><td>賀田町・古江町</td></tr>
    <tr><td>亀山市</td><td><code>519-01</code><span class="search-alias">51901</span></td><td>58</td><td>みずきが丘・アイリス町</td></tr>
    <tr><td>亀山市</td><td><code>519-02</code><span class="search-alias">51902</span></td><td>8</td><td>長明寺町・辺法寺町</td></tr>
    <tr><td>亀山市</td><td><code>519-11</code><span class="search-alias">51911</span></td><td>26</td><td>関町富士ハイツ・関町白木一色</td></tr>
    <tr><td>鳥羽市</td><td><code>517-00</code><span class="search-alias">51700</span></td><td>29</td><td>大明東町・大明西町</td></tr>
    <tr><td>熊野市</td><td><code>519-42</code><span class="search-alias">51942</span></td><td>7</td><td>二木島里町・波田須町</td></tr>
    <tr><td>熊野市</td><td><code>519-43</code><span class="search-alias">51943</span></td><td>8</td><td>久生屋町・金山町</td></tr>
    <tr><td>熊野市</td><td><code>519-44</code><span class="search-alias">51944</span></td><td>9</td><td>育生町尾川・育生町赤倉</td></tr>
    <tr><td>熊野市</td><td><code>519-45</code><span class="search-alias">51945</span></td><td>6</td><td>飛鳥町大又・飛鳥町野口</td></tr>
    <tr><td>熊野市</td><td><code>519-46</code><span class="search-alias">51946</span></td><td>5</td><td>五郷町大井谷・五郷町寺谷</td></tr>
    <tr><td>熊野市</td><td><code>519-54</code><span class="search-alias">51954</span></td><td>13</td><td>紀和町湯ノ口・紀和町小栗須</td></tr>
    <tr><td>熊野市</td><td><code>647-13</code><span class="search-alias">64713</span></td><td>5</td><td>紀和町楊枝川・紀和町楊枝</td></tr>
    <tr><td>いなべ市</td><td><code>511-02</code><span class="search-alias">51102</span></td><td>41</td><td>大安町丹生川久下・員弁町坂東新田</td></tr>
    <tr><td>いなべ市</td><td><code>511-04</code><span class="search-alias">51104</span></td><td>30</td><td>北勢町千司久連新田・北勢町京ケ野新田</td></tr>
    <tr><td>いなべ市</td><td><code>511-05</code><span class="search-alias">51105</span></td><td>21</td><td>藤原町志礼石新田・藤原町上之山田</td></tr>
    <tr><td>志摩市</td><td><code>517-02</code><span class="search-alias">51702</span></td><td>17</td><td>磯部町渡鹿野・磯部町下之郷</td></tr>
    <tr><td>志摩市</td><td><code>517-04</code><span class="search-alias">51704</span></td><td>5</td><td>浜島町桧山路・浜島町塩屋</td></tr>
    <tr><td>志摩市</td><td><code>517-05</code><span class="search-alias">51705</span></td><td>8</td><td>阿児町国府・阿児町安乗</td></tr>
    <tr><td>志摩市</td><td><code>517-06</code><span class="search-alias">51706</span></td><td>4</td><td>大王町波切・大王町船越</td></tr>
    <tr><td>志摩市</td><td><code>517-07</code><span class="search-alias">51707</span></td><td>5</td><td>志摩町布施田・志摩町和具</td></tr>
    <tr><td>伊賀市</td><td><code>518-00</code><span class="search-alias">51800</span></td><td>29</td><td>佐那具町・東高倉</td></tr>
    <tr><td>伊賀市</td><td><code>518-01</code><span class="search-alias">51801</span></td><td>22</td><td>朝日ケ丘町・ゆめが丘</td></tr>
    <tr><td>伊賀市</td><td><code>518-02</code><span class="search-alias">51802</span></td><td>22</td><td>青山羽根・伊勢路</td></tr>
    <tr><td>伊賀市</td><td><code>518-08</code><span class="search-alias">51808</span></td><td>70</td><td>上野西大手町・上野恵美須町</td></tr>
    <tr><td>伊賀市</td><td><code>518-11</code><span class="search-alias">51811</span></td><td>12</td><td>古山界外・湯屋谷</td></tr>
    <tr><td>伊賀市</td><td><code>518-13</code><span class="search-alias">51813</span></td><td>22</td><td>川合（東山タウン）・阿山ハイツ</td></tr>
    <tr><td>伊賀市</td><td><code>518-14</code><span class="search-alias">51814</span></td><td>19</td><td>奥馬野・下阿波</td></tr>
    <tr><td>伊賀市</td><td><code>519-14</code><span class="search-alias">51914</span></td><td>18</td><td>希望ケ丘西・希望ケ丘東</td></tr>
    <tr><td>伊賀市</td><td><code>519-17</code><span class="search-alias">51917</span></td><td>9</td><td>島ケ原（不見上）・島ケ原（川南）</td></tr>
    <tr><td>桑名郡木曽岬町</td><td><code>498-00</code><span class="search-alias">49800</span></td><td>1</td><td></td></tr>
    <tr><td>桑名郡木曽岬町</td><td><code>498-08</code><span class="search-alias">49808</span></td><td>22</td><td>西対海地・見入流作</td></tr>
    <tr><td>員弁郡東員町</td><td><code>511-02</code><span class="search-alias">51102</span></td><td>16</td><td>六把野新田・八幡新田</td></tr>
    <tr><td>三重郡菰野町</td><td><code>510-12</code><span class="search-alias">51012</span></td><td>22</td><td>大羽根園松ケ枝町・大羽根園新林町</td></tr>
    <tr><td>三重郡菰野町</td><td><code>510-13</code><span class="search-alias">51013</span></td><td>10</td><td>田口新田・根の平</td></tr>
    <tr><td>三重郡朝日町</td><td><code>510-00</code><span class="search-alias">51000</span></td><td>1</td><td></td></tr>
    <tr><td>三重郡朝日町</td><td><code>510-81</code><span class="search-alias">51081</span></td><td>7</td><td>白梅の丘東・白梅の丘西</td></tr>
    <tr><td>三重郡川越町</td><td><code>510-00</code><span class="search-alias">51000</span></td><td>1</td><td></td></tr>
    <tr><td>三重郡川越町</td><td><code>510-81</code><span class="search-alias">51081</span></td><td>9</td><td>亀尾新田・亀須新田</td></tr>
    <tr><td>多気郡多気町</td><td><code>519-21</code><span class="search-alias">51921</span></td><td>36</td><td>ヴィソン・井内林</td></tr>
    <tr><td>多気郡多気町</td><td><code>519-22</code><span class="search-alias">51922</span></td><td>10</td><td>下出江・上出江</td></tr>
    <tr><td>多気郡明和町</td><td><code>515-03</code><span class="search-alias">51503</span></td><td>33</td><td>大堀川新田・八木戸</td></tr>
    <tr><td>多気郡大台町</td><td><code>519-24</code><span class="search-alias">51924</span></td><td>18</td><td>弥起井・上三瀬</td></tr>
    <tr><td>多気郡大台町</td><td><code>519-25</code><span class="search-alias">51925</span></td><td>20</td><td>本田木屋・小切畑</td></tr>
    <tr><td>多気郡大台町</td><td><code>519-26</code><span class="search-alias">51926</span></td><td>4</td><td>岩井・久豆</td></tr>
    <tr><td>度会郡玉城町</td><td><code>519-04</code><span class="search-alias">51904</span></td><td>32</td><td>小社曽根・下田辺</td></tr>
    <tr><td>度会郡度会町</td><td><code>516-12</code><span class="search-alias">51612</span></td><td>15</td><td>和井野・駒ケ野</td></tr>
    <tr><td>度会郡度会町</td><td><code>516-21</code><span class="search-alias">51621</span></td><td>18</td><td>大野木・上久具</td></tr>
    <tr><td>度会郡大紀町</td><td><code>519-27</code><span class="search-alias">51927</span></td><td>11</td><td>三瀬川・打見</td></tr>
    <tr><td>度会郡大紀町</td><td><code>519-28</code><span class="search-alias">51928</span></td><td>2</td><td>柏野・崎</td></tr>
    <tr><td>度会郡大紀町</td><td><code>519-29</code><span class="search-alias">51929</span></td><td>1</td><td>錦</td></tr>
    <tr><td>度会郡大紀町</td><td><code>519-31</code><span class="search-alias">51931</span></td><td>1</td><td>大内山</td></tr>
    <tr><td>度会郡南伊勢町</td><td><code>516-01</code><span class="search-alias">51601</span></td><td>18</td><td>五ケ所浦・中津浜浦</td></tr>
    <tr><td>度会郡南伊勢町</td><td><code>516-02</code><span class="search-alias">51602</span></td><td>2</td><td>田曽浦・宿浦</td></tr>
    <tr><td>度会郡南伊勢町</td><td><code>516-13</code><span class="search-alias">51613</span></td><td>9</td><td>阿曽浦・道行竈</td></tr>
    <tr><td>度会郡南伊勢町</td><td><code>516-14</code><span class="search-alias">51614</span></td><td>3</td><td>神前浦・河内</td></tr>
    <tr><td>度会郡南伊勢町</td><td><code>516-15</code><span class="search-alias">51615</span></td><td>6</td><td>方座浦・栃木竈</td></tr>
    <tr><td>北牟婁郡紀北町</td><td><code>519-32</code><span class="search-alias">51932</span></td><td>9</td><td>東長島・古里</td></tr>
    <tr><td>北牟婁郡紀北町</td><td><code>519-34</code><span class="search-alias">51934</span></td><td>14</td><td>小山浦・島勝浦</td></tr>
    <tr><td>南牟婁郡御浜町</td><td><code>519-52</code><span class="search-alias">51952</span></td><td>8</td><td>阿田和（平見）・上市木</td></tr>
    <tr><td>南牟婁郡御浜町</td><td><code>519-53</code><span class="search-alias">51953</span></td><td>7</td><td>中立・栗須</td></tr>
    <tr><td>南牟婁郡紀宝町</td><td><code>519-57</code><span class="search-alias">51957</span></td><td>10</td><td>北桧杖・浅里</td></tr>
    <tr><td>南牟婁郡紀宝町</td><td><code>519-58</code><span class="search-alias">51958</span></td><td>5</td><td>阪松原・平尾井</td></tr>
  </tbody>
</table>
</div>

### 滋賀県（19 个市区町村，62 个号段，1842 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>大津市</td><td><code>520-00</code><span class="search-alias">52000</span></td><td>52</td><td>朝日が丘・三井寺町</td></tr>
    <tr><td>大津市</td><td><code>520-01</code><span class="search-alias">52001</span></td><td>13</td><td>木の岡町・坂本本町</td></tr>
    <tr><td>大津市</td><td><code>520-02</code><span class="search-alias">52002</span></td><td>21</td><td>真野谷口町・真野佐川町</td></tr>
    <tr><td>大津市</td><td><code>520-03</code><span class="search-alias">52003</span></td><td>10</td><td>伊香立上在地町・伊香立下在地町</td></tr>
    <tr><td>大津市</td><td><code>520-04</code><span class="search-alias">52004</span></td><td>8</td><td>葛川梅ノ木町・葛川木戸口町</td></tr>
    <tr><td>大津市</td><td><code>520-05</code><span class="search-alias">52005</span></td><td>21</td><td>和邇今宿・和邇高城</td></tr>
    <tr><td>大津市</td><td><code>520-08</code><span class="search-alias">52008</span></td><td>52</td><td>膳所上別保町・膳所池ノ内町</td></tr>
    <tr><td>大津市</td><td><code>520-21</code><span class="search-alias">52021</span></td><td>35</td><td>上田上桐生町・上田上芝原町</td></tr>
    <tr><td>大津市</td><td><code>520-22</code><span class="search-alias">52022</span></td><td>16</td><td>大石小田原町・大石富川町</td></tr>
    <tr><td>彦根市</td><td><code>521-11</code><span class="search-alias">52111</span></td><td>29</td><td>南三ツ谷町・野良田町</td></tr>
    <tr><td>彦根市</td><td><code>522-00</code><span class="search-alias">52200</span></td><td>76</td><td>宇尾町（その他）・長曽根南町</td></tr>
    <tr><td>彦根市</td><td><code>522-02</code><span class="search-alias">52202</span></td><td>17</td><td>宇尾町（８９７番地及び中島５０５〜５１８番地）・川瀬馬場町</td></tr>
    <tr><td>彦根市</td><td><code>529-11</code><span class="search-alias">52911</span></td><td>6</td><td>安食中町・賀田山町</td></tr>
    <tr><td>長浜市</td><td><code>526-00</code><span class="search-alias">52600</span></td><td>50</td><td>八幡中山町・三ツ矢元町</td></tr>
    <tr><td>長浜市</td><td><code>526-01</code><span class="search-alias">52601</span></td><td>25</td><td>小観音寺町・下八木町</td></tr>
    <tr><td>長浜市</td><td><code>526-02</code><span class="search-alias">52602</span></td><td>56</td><td>北ノ郷町・西主計町</td></tr>
    <tr><td>長浜市</td><td><code>526-08</code><span class="search-alias">52608</span></td><td>34</td><td>東上坂町・西上坂町</td></tr>
    <tr><td>長浜市</td><td><code>529-01</code><span class="search-alias">52901</span></td><td>16</td><td>月ヶ瀬町・西大井町</td></tr>
    <tr><td>長浜市</td><td><code>529-02</code><span class="search-alias">52902</span></td><td>31</td><td>高月町西物部・高月町西阿閉</td></tr>
    <tr><td>長浜市</td><td><code>529-03</code><span class="search-alias">52903</span></td><td>35</td><td>湖北東尾上町・小谷美濃山町</td></tr>
    <tr><td>長浜市</td><td><code>529-04</code><span class="search-alias">52904</span></td><td>22</td><td>木之本町飯浦（その他）・木之本町アットリ</td></tr>
    <tr><td>長浜市</td><td><code>529-05</code><span class="search-alias">52905</span></td><td>26</td><td>木之本町飯浦（坂尻）・余呉町上丹生</td></tr>
    <tr><td>長浜市</td><td><code>529-07</code><span class="search-alias">52907</span></td><td>19</td><td>西浅井町集福寺・西浅井町塩津中</td></tr>
    <tr><td>近江八幡市</td><td><code>521-13</code><span class="search-alias">52113</span></td><td>15</td><td>安土町常楽寺・安土町下豊浦</td></tr>
    <tr><td>近江八幡市</td><td><code>523-00</code><span class="search-alias">52300</span></td><td>59</td><td>御所内町・南津田町</td></tr>
    <tr><td>近江八幡市</td><td><code>523-08</code><span class="search-alias">52308</span></td><td>81</td><td>慈恩寺町中・西本郷町西</td></tr>
    <tr><td>草津市</td><td><code>525-00</code><span class="search-alias">52500</span></td><td>57</td><td>南草津プリムタウン・志那中町</td></tr>
    <tr><td>守山市</td><td><code>524-00</code><span class="search-alias">52400</span></td><td>36</td><td>焔魔堂町・赤野井町</td></tr>
    <tr><td>守山市</td><td><code>524-01</code><span class="search-alias">52401</span></td><td>4</td><td>洲本町・今浜町</td></tr>
    <tr><td>守山市</td><td><code>524-02</code><span class="search-alias">52402</span></td><td>6</td><td>環境学習都市宣言記念公園・幸津川町</td></tr>
    <tr><td>栗東市</td><td><code>520-30</code><span class="search-alias">52030</span></td><td>35</td><td>北中小路・伊勢落</td></tr>
    <tr><td>甲賀市</td><td><code>520-33</code><span class="search-alias">52033</span></td><td>23</td><td>甲南町希望ケ丘本町・甲南町希望ケ丘</td></tr>
    <tr><td>甲賀市</td><td><code>520-34</code><span class="search-alias">52034</span></td><td>23</td><td>甲賀町大原市場・甲賀町大原上田</td></tr>
    <tr><td>甲賀市</td><td><code>528-00</code><span class="search-alias">52800</span></td><td>64</td><td>水口町虫生野虹の町・水口町虫生野中央</td></tr>
    <tr><td>甲賀市</td><td><code>528-02</code><span class="search-alias">52802</span></td><td>20</td><td>土山町山女原・土山町大河原</td></tr>
    <tr><td>甲賀市</td><td><code>529-18</code><span class="search-alias">52918</span></td><td>19</td><td>信楽町小川出・信楽町下朝宮</td></tr>
    <tr><td>野洲市</td><td><code>520-23</code><span class="search-alias">52023</span></td><td>30</td><td>近江富士・冨波甲</td></tr>
    <tr><td>野洲市</td><td><code>520-24</code><span class="search-alias">52024</span></td><td>21</td><td>小比江・西河原</td></tr>
    <tr><td>湖南市</td><td><code>520-31</code><span class="search-alias">52031</span></td><td>16</td><td>石部が丘・石部中央</td></tr>
    <tr><td>湖南市</td><td><code>520-32</code><span class="search-alias">52032</span></td><td>33</td><td>サイドタウン・日枝あおい</td></tr>
    <tr><td>高島市</td><td><code>520-11</code><span class="search-alias">52011</span></td><td>16</td><td>武曽横山・鹿ケ瀬</td></tr>
    <tr><td>高島市</td><td><code>520-12</code><span class="search-alias">52012</span></td><td>21</td><td>安曇川町五番領・安曇川町常磐木</td></tr>
    <tr><td>高島市</td><td><code>520-14</code><span class="search-alias">52014</span></td><td>23</td><td>朽木木地山・朽木小入谷</td></tr>
    <tr><td>高島市</td><td><code>520-15</code><span class="search-alias">52015</span></td><td>10</td><td>新旭町熊野本・新旭町安井川</td></tr>
    <tr><td>高島市</td><td><code>520-16</code><span class="search-alias">52016</span></td><td>31</td><td>今津町大供大門・今津町下弘部</td></tr>
    <tr><td>高島市</td><td><code>520-18</code><span class="search-alias">52018</span></td><td>23</td><td>マキノ町寺久保・マキノ町小荒路</td></tr>
    <tr><td>東近江市</td><td><code>521-12</code><span class="search-alias">52112</span></td><td>25</td><td>栗見出在家町・阿弥陀堂町</td></tr>
    <tr><td>東近江市</td><td><code>527-00</code><span class="search-alias">52700</span></td><td>72</td><td>八日市野々宮町・八日市東本町</td></tr>
    <tr><td>東近江市</td><td><code>527-01</code><span class="search-alias">52701</span></td><td>53</td><td>百済寺甲町・南菩提寺町</td></tr>
    <tr><td>東近江市</td><td><code>527-02</code><span class="search-alias">52702</span></td><td>25</td><td>永源寺高野町・永源寺相谷町</td></tr>
    <tr><td>東近江市</td><td><code>529-14</code><span class="search-alias">52914</span></td><td>25</td><td>五個荘清水鼻町・五個荘北町屋町</td></tr>
    <tr><td>東近江市</td><td><code>529-15</code><span class="search-alias">52915</span></td><td>29</td><td>蒲生大森町・市子松井町</td></tr>
    <tr><td>米原市</td><td><code>521-00</code><span class="search-alias">52100</span></td><td>36</td><td>梅ケ原栄・朝妻筑摩</td></tr>
    <tr><td>米原市</td><td><code>521-02</code><span class="search-alias">52102</span></td><td>30</td><td>加勢野・野一色</td></tr>
    <tr><td>米原市</td><td><code>521-03</code><span class="search-alias">52103</span></td><td>19</td><td>大清水・大久保</td></tr>
    <tr><td>蒲生郡日野町</td><td><code>529-16</code><span class="search-alias">52916</span></td><td>55</td><td>十禅師・佐久良</td></tr>
    <tr><td>蒲生郡竜王町</td><td><code>520-25</code><span class="search-alias">52025</span></td><td>25</td><td>西横関・山之上</td></tr>
    <tr><td>愛知郡愛荘町</td><td><code>529-12</code><span class="search-alias">52912</span></td><td>27</td><td>南野々目・常安寺</td></tr>
    <tr><td>愛知郡愛荘町</td><td><code>529-13</code><span class="search-alias">52913</span></td><td>15</td><td>東円堂・山川原</td></tr>
    <tr><td>犬上郡豊郷町</td><td><code>529-11</code><span class="search-alias">52911</span></td><td>17</td><td>四十九院・安食南</td></tr>
    <tr><td>犬上郡甲良町</td><td><code>522-02</code><span class="search-alias">52202</span></td><td>13</td><td>正楽寺・小川原</td></tr>
    <tr><td>犬上郡多賀町</td><td><code>522-03</code><span class="search-alias">52203</span></td><td>40</td><td>大君ケ畑・霜ケ原</td></tr>
  </tbody>
</table>
</div>

### 京都府（36 个市区町村，158 个号段，6433 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>京都市北区</td><td><code>601-01</code><span class="search-alias">60101</span></td><td>20</td><td>小野宮ノ上町・中川北山町</td></tr>
    <tr><td>京都市北区</td><td><code>603-00</code><span class="search-alias">60300</span></td><td>1</td><td></td></tr>
    <tr><td>京都市北区</td><td><code>603-80</code><span class="search-alias">60380</span></td><td>65</td><td>上賀茂烏帽子ケ垣内町・上賀茂中嶋河原町</td></tr>
    <tr><td>京都市北区</td><td><code>603-81</code><span class="search-alias">60381</span></td><td>63</td><td>紫竹下梅ノ木町・小山上内河原町</td></tr>
    <tr><td>京都市北区</td><td><code>603-82</code><span class="search-alias">60382</span></td><td>37</td><td>紫竹東桃ノ本町・紫竹西桃ノ本町</td></tr>
    <tr><td>京都市北区</td><td><code>603-83</code><span class="search-alias">60383</span></td><td>53</td><td>衣笠東御所ノ内町・衣笠西御所ノ内町</td></tr>
    <tr><td>京都市北区</td><td><code>603-84</code><span class="search-alias">60384</span></td><td>75</td><td>大宮西小野堀町・衣笠東尊上院町</td></tr>
    <tr><td>京都市北区</td><td><code>603-88</code><span class="search-alias">60388</span></td><td>47</td><td>西賀茂北鎮守菴町・西賀茂北山ノ森町</td></tr>
    <tr><td>京都市上京区</td><td><code>602-00</code><span class="search-alias">60200</span></td><td>78</td><td>仲之町（大宮通上御霊前上る、大宮通上御霊前下る、大宮通蘆山寺上る、大宮通寺之内上る、大宮通寺之内上る２丁目、上御霊前通大宮西入、上御霊前通大宮東入、蘆山寺通大宮西入）・西大路町（上立売通小川東入、上立売通新町西入、上立売通新町東入、上立売通新町東入上る、新町通上立売上る）</td></tr>
    <tr><td>京都市上京区</td><td><code>602-08</code><span class="search-alias">60208</span></td><td>76</td><td>毘沙門町（上立売通寺町西入、上立売通寺町西入上る、上立売通寺町西入下る、上立売通寺町西入４筋目下る、寺町通今出川上る１筋目西入、寺町通今出川上る２丁目、寺町通今出川上る２丁目西入、寺町通今出川上る３丁目、寺町通今出川上る３丁目西入、寺町通今出川上る４丁目、寺町通今出川上る４丁目西入、寺町通今出川西入、寺町通今出川２丁目上る西入、塔之段寺町通今出川上る）・栄町（石薬師通河原西入、河原町通石薬師上る、河原町通石薬師下る、河原町通今出川下る、河原町通今出川２筋目下る西、河原町通今出川下る２丁目、河原町通今出川下る２筋目西、河原町通今出川下る３丁目）</td></tr>
    <tr><td>京都市上京区</td><td><code>602-09</code><span class="search-alias">60209</span></td><td>47</td><td>仲之町（油小路通今出川下る、油小路通元誓願寺上る、元誓願寺通油小路西入、元誓願寺通油小路東入、元誓願寺通堀川東入）・西町（東堀川通元誓願寺下る、元誓願寺通油小路西入、元誓願寺通東堀川東入）</td></tr>
    <tr><td>京都市上京区</td><td><code>602-80</code><span class="search-alias">60280</span></td><td>64</td><td>四町目（出水通油小路西入、出水通堀川東入、出水通堀川東入下る、出水通東堀川東入、下立売通堀川東入、下立売通堀川東入上る、下立売通堀川東入下る、東堀川通下立売上る、東堀川通出水下る）・仲之町（新町通下長者町上る、新町通中長者町下る、中長者町通新町西入、中長者町通西洞院東入、中長者町通西洞院西入、西洞院通中長者町上る、西洞院通上長者町下る）</td></tr>
    <tr><td>京都市上京区</td><td><code>602-81</code><span class="search-alias">60281</span></td><td>69</td><td>亀屋町（葭屋町通下長者町下る、葭屋町通出水上る、下長者町通堀川西入、下長者町通葭屋町東入、下長者町通葭屋町西入、出水通葭屋町西入、出水通葭屋町東入、出水通堀川西入）・蛭子町（猪熊通出水上る、猪熊通下長者町下る、下長者町通猪熊西入、下長者町通猪熊東入、出水通猪熊西入、出水通猪熊東入）</td></tr>
    <tr><td>京都市上京区</td><td><code>602-82</code><span class="search-alias">60282</span></td><td>85</td><td>菊屋町（葭屋町通上長者町下る、葭屋町通下長者町上る、上長者町通葭屋町西入、上長者町通葭屋町東入、下長者町通葭屋町西入、下長者町通葭屋町東入、下長者町通堀川西入）・毘沙門町（大宮通一条上る東入、黒門通一条上る、黒門通元誓願寺下る、黒門通元誓願寺下る西入、黒門通一条上る西入）</td></tr>
    <tr><td>京都市上京区</td><td><code>602-83</code><span class="search-alias">60283</span></td><td>77</td><td>北町（上の下立売通天神道西入上る、上の下立売通御前西入、上の下立売通御前西入上る、上の下立売通御前西入２丁目、上の下立売通御前西入２筋目、下長者町通御前西入、天神道上の下立売上る、天神道仁和寺街道下る、天神道下立売上る、天神道妙心寺道上る、天神道妙心寺道上る西入、仁和寺街道天神道西入下る、仁和寺街道天神道東入下る、御前通上の下立売上る、御前通上の下立売上る西入、御前通下立売上る、御前通下長者町上る西入、御前通仁和寺街道下る西入、御前通妙心寺道上る西入、御前通西裏上の下立売上る、御前通西裏下立売上る）・西町（一条通御前西入、一条通紙屋川東入、一条通天神道西入、一条通御前３丁目西入、一条通御前西入上る、一条通御前西入上る西入、一条通御前西入２丁目、一条通御前西入２丁目上る、一条通御前西入２丁目下る、一条通御前西入２筋目下る、一条通御前西入３丁目、一条通御前西入３丁目上る、一条通御前西入３丁目下る、一条通御前西入３筋目、一条通御前西入下る、一条通御前西入下る３丁目、一条通紙屋川東入上る、一条通紙屋川東入下る、天神道一条上る、天神道一条下る、天神道仁和寺街道上る）</td></tr>
    <tr><td>京都市上京区</td><td><code>602-84</code><span class="search-alias">60284</span></td><td>81</td><td>西北小路町（猪熊通上立売上る、猪熊通寺之内下る、大宮通寺之内下る東入、大宮通寺之内半丁下る東入、大宮通寺之内下る東入１丁目、寺之内通大宮東入下る、寺之内通大宮東入１丁目下る）・西北小路町（今出川通浄福寺東入、今出川通智恵光院西入、今出川通智恵光院東入、智恵光院通今出川上る、智恵光院通今出川下る、五辻通浄福寺東入）</td></tr>
    <tr><td>京都市左京区</td><td><code>520-04</code><span class="search-alias">52004</span></td><td>5</td><td>久多宮の町・久多川合町</td></tr>
    <tr><td>京都市左京区</td><td><code>601-11</code><span class="search-alias">60111</span></td><td>13</td><td>岩倉上蔵町（２６７、２６８番地）・岩倉木野町（２５１番地）</td></tr>
    <tr><td>京都市左京区</td><td><code>601-12</code><span class="search-alias">60112</span></td><td>18</td><td>上高野東山（５５、５７−６、６４、６５、７１−１、７１−２１、７２、１８９、１８９−１番地）・八瀬野瀬町（その他）</td></tr>
    <tr><td>京都市左京区</td><td><code>606-00</code><span class="search-alias">60600</span></td><td>86</td><td>八瀬野瀬町（２７７の２、２７９の１、３〜５、２８１の２〜９、１１〜１８、２０〜２２、２４〜２６、３２、２８７、３００番地）・上高野東山（その他）</td></tr>
    <tr><td>京都市左京区</td><td><code>606-08</code><span class="search-alias">60608</span></td><td>48</td><td>下鴨南茶ノ木町・下鴨北野々神町</td></tr>
    <tr><td>京都市左京区</td><td><code>606-09</code><span class="search-alias">60609</span></td><td>50</td><td>松ケ崎井出ケ海道町・松ケ崎西池ノ内町</td></tr>
    <tr><td>京都市左京区</td><td><code>606-80</code><span class="search-alias">60680</span></td><td>55</td><td>修学院茶屋ノ前町・修学院開根坊町</td></tr>
    <tr><td>京都市左京区</td><td><code>606-81</code><span class="search-alias">60681</span></td><td>63</td><td>一乗寺東杉ノ宮町・一乗寺西杉ノ宮町</td></tr>
    <tr><td>京都市左京区</td><td><code>606-82</code><span class="search-alias">60682</span></td><td>67</td><td>北白川東瀬ノ内町・北白川東久保田町</td></tr>
    <tr><td>京都市左京区</td><td><code>606-83</code><span class="search-alias">60683</span></td><td>65</td><td>聖護院東寺領町・聖護院円頓美町</td></tr>
    <tr><td>京都市左京区</td><td><code>606-84</code><span class="search-alias">60684</span></td><td>41</td><td>鹿ケ谷下宮ノ前町・鹿ケ谷法然院西町</td></tr>
    <tr><td>京都市中京区</td><td><code>604-00</code><span class="search-alias">60400</span></td><td>59</td><td>大文字町（丸太町通堀川東入、丸太町通油小路西入、丸太町通油小路東入、丸太町通小川西入、油小路通竹屋町上る、竹屋町通油小路東入）・大炊町（新町通丸太町下る、新町通竹屋町上る、丸太町通新町西入、丸太町通新町東入、竹屋町通新町西入、竹屋町通新町東入）</td></tr>
    <tr><td>京都市中京区</td><td><code>604-08</code><span class="search-alias">60408</span></td><td>57</td><td>清水町（竹屋町通烏丸東入、竹屋町通東洞院西入、竹屋町通車屋町西入、竹屋町通車屋町東入、車屋町通竹屋町下る）・亀屋町（竹屋町通烏丸西入、竹屋町通両替町東入、竹屋町通両替町西入、竹屋町通室町東入、両替町通室町下る）</td></tr>
    <tr><td>京都市中京区</td><td><code>604-09</code><span class="search-alias">60409</span></td><td>58</td><td>梅之木町（新烏丸通竹屋町上る、新烏丸通竹屋町下る、新烏丸通夷川上る、夷川通新烏丸東入、夷川通新椹木町西入、竹屋町通新烏丸東入、竹屋町通椹木町西入、新烏丸通御霊図子下る）・毘沙門町（御幸町通丸太町下る、御幸町通竹屋町上る、丸太町通御幸町西入、丸太町通御幸町東入、竹屋町通御幸町西入、竹屋町通御幸町東入、竹屋町通麩屋町東入）</td></tr>
    <tr><td>京都市中京区</td><td><code>604-80</code><span class="search-alias">60480</span></td><td>63</td><td>大黒町（麩屋町通六角上る、麩屋町通六角下る、六角通麩屋町西入、富小路通六角上る、富小路通六角下る、六角通富小路西入、六角通富小路東入、六角通柳馬場東入）・中之町（寺町通錦小路下る、寺町通四条上る、新京極通錦小路下る、新京極通四条上る、錦小路通寺町東入、裏寺町通蛸薬師下る、裏寺町通四条上る）</td></tr>
    <tr><td>京都市中京区</td><td><code>604-81</code><span class="search-alias">60481</span></td><td>59</td><td>桝屋町（柳馬場通三条上る、柳馬場通三条下る、堺町通三条上る、堺町通三条下る、高倉通三条上る、高倉通三条下る、三条通柳馬場西入、三条通堺町西入、三条通堺町東入、三条通高倉東入）・笹屋町（御池通東洞院東入、御池通東洞院西入、御池通烏丸東入、東洞院通姉小路上る、姉小路通東洞院東入）</td></tr>
    <tr><td>京都市中京区</td><td><code>604-82</code><span class="search-alias">60482</span></td><td>57</td><td>三文字町（錦小路通堀川東入、錦小路通油小路西入、堀川通錦小路下る、醒ケ井通錦小路下る、醒ケ井通錦小路東入、醒ケ井通錦小路西入）・突抜町（釜座通姉小路下る、釜座通三条上る、姉小路通新町西入、姉小路通釜座西入、姉小路通釜座東入、姉小路通西洞院東入）</td></tr>
    <tr><td>京都市中京区</td><td><code>604-83</code><span class="search-alias">60483</span></td><td>51</td><td>大文字町（黒門通御池下る、黒門通姉小路上る、御池通黒門西入、御池通黒門東入、御池通猪熊西入）・鍛冶屋町（六角通猪熊西入、六角通黒門東入、六角通黒門西入、六角通大宮東入）</td></tr>
    <tr><td>京都市中京区</td><td><code>604-84</code><span class="search-alias">60484</span></td><td>63</td><td>西ノ京南大炊御門町・西ノ京中御門西町</td></tr>
    <tr><td>京都市中京区</td><td><code>604-88</code><span class="search-alias">60488</span></td><td>33</td><td>壬生西土居ノ内町・壬生東土居ノ内町</td></tr>
    <tr><td>京都市東山区</td><td><code>605-00</code><span class="search-alias">60500</span></td><td>71</td><td>中之町（三条通神宮道東入２丁目、三条通白川橋東入４丁目、三条通白川橋東４丁目）・五軒町（三条通白川橋東入、三条通白川橋下る東入、白川筋三条下る）</td></tr>
    <tr><td>京都市東山区</td><td><code>605-08</code><span class="search-alias">60508</span></td><td>62</td><td>大黒町（大黒町通柿町下る、大黒町通五条上る、大黒町通五条上る２丁目、大黒町通松原下る３丁目）・常盤町（東大路通渋谷上る、渋谷通東大路東入、渋谷通東大路東入２丁目、東大路五条下る）</td></tr>
    <tr><td>京都市東山区</td><td><code>605-09</code><span class="search-alias">60509</span></td><td>77</td><td>七軒町（大和大路通七条下る３丁目、塩小路通大和大路西入）・辰巳町（大和大路通七条下る２丁目）</td></tr>
    <tr><td>京都市下京区</td><td><code>600-00</code><span class="search-alias">60000</span></td><td>1</td><td></td></tr>
    <tr><td>京都市下京区</td><td><code>600-80</code><span class="search-alias">60080</span></td><td>96</td><td>植松町（河原町通松原下る、河原町通万寿寺上る、寺町通松原下る、寺町通万寿寺上る、松原通寺町西入、松原通寺町東入、万寿寺通河原町西入、万寿寺通寺町西入）・富永町（河原町通四条下る２丁目、河原町通高辻上る、河原町通仏光寺下る、河原町通松原上る、河原町通松原上る２丁目、高辻通河原町西入、仏光寺通河原町西入）</td></tr>
    <tr><td>京都市下京区</td><td><code>600-81</code><span class="search-alias">60081</span></td><td>98</td><td>材木町（間之町通七条下る、間之町通七条上る、河原町通七条上る、河原町通七条下る、七条通間之町西入、七条通間之町東入、七条通河原町西入、七条通河原町東入、七条通高倉西入、七条通高倉東入、七条通土手町西入、七条通東洞院東入、高倉通七条上る、高倉通七条下る、土手町通七条上る、東洞院通七条下る、柳馬場通七条上る）・仏具屋町（不明門通五条下る２丁目、不明門通花屋町上る、不明門通六条上る、不明門通六条下る、花屋町通烏丸東入、花屋町通不明門西入、花屋町通不明門東入、六条通不明門西入、六条通不明門東入、六条通烏丸東入、六条通東洞院西入）</td></tr>
    <tr><td>京都市下京区</td><td><code>600-82</code><span class="search-alias">60082</span></td><td>64</td><td>大工町（猪熊通七条上る、猪熊通七条下る、猪熊通下魚棚上る、七条通猪熊西入、七条通大宮東入、下魚棚通猪熊西入、下魚棚通大宮東入、下魚棚通大宮東入下る、下魚棚通黒門東入）・若宮町（加茂川筋七条下る、木屋町通七条下る、木屋町通七条下る東入、三ノ宮通七条下る、須原通七条下る、七条大橋西入、七条通加茂川筋西入、七条通加茂川筋西入下る）</td></tr>
    <tr><td>京都市下京区</td><td><code>600-83</code><span class="search-alias">60083</span></td><td>86</td><td>若宮町（新花屋町通若宮西入、新花屋町通若宮東入、六条通新町西入、六条通西洞院東入、六条通若宮西入、六条通若宮東入、若宮通新花屋町上る、若宮通新花屋町下る、若宮通花屋町上る、若宮通花屋町下る、若宮通六条下る）・夷之町（七条通新町西入、七条通新町東入、七条通新町上る東入、七条通西洞院東入、新町通七条上る、新町通七条下る、新町通七条下る東入、西洞院通七条上る）</td></tr>
    <tr><td>京都市下京区</td><td><code>600-84</code><span class="search-alias">60084</span></td><td>97</td><td>住吉町（新花屋町通西中筋東入、西中筋通新花屋町上る、西中筋通新花屋町下る、西中筋通花屋町上る、西中筋通六条下る、新花屋町通堀川東入、堀川通新花屋町上る、堀川通新花屋町下る、堀川通花屋町上る、堀川通六条下る）・橘町（醒ケ井通松原上る、醒ケ井通松原下る、松原通油小路西入、松原通醒ケ井西入、松原通醒ケ井東入、松原通東堀川東入、松原通堀川東入）</td></tr>
    <tr><td>京都市下京区</td><td><code>600-88</code><span class="search-alias">60088</span></td><td>74</td><td>八条坊門町（八条通大宮西入）・七条御所ノ内西町</td></tr>
    <tr><td>京都市南区</td><td><code>601-00</code><span class="search-alias">60100</span></td><td>1</td><td></td></tr>
    <tr><td>京都市南区</td><td><code>601-80</code><span class="search-alias">60180</span></td><td>38</td><td>東九条南松ノ木町・東九条北松ノ木町</td></tr>
    <tr><td>京都市南区</td><td><code>601-81</code><span class="search-alias">60181</span></td><td>63</td><td>上鳥羽塔ノ森上開ノ内・上鳥羽塔ノ森四ツ谷町</td></tr>
    <tr><td>京都市南区</td><td><code>601-82</code><span class="search-alias">60182</span></td><td>10</td><td>久世上久世町・久世東土川町</td></tr>
    <tr><td>京都市南区</td><td><code>601-83</code><span class="search-alias">60183</span></td><td>90</td><td>吉祥院西ノ庄猪之馬場町・吉祥院石原堂ノ後西町</td></tr>
    <tr><td>京都市南区</td><td><code>601-84</code><span class="search-alias">60184</span></td><td>64</td><td>西九条東御幸田町・西九条東柳ノ内町</td></tr>
    <tr><td>京都市右京区</td><td><code>601-02</code><span class="search-alias">60102</span></td><td>16</td><td>京北五本松町・京北矢代中町</td></tr>
    <tr><td>京都市右京区</td><td><code>601-03</code><span class="search-alias">60103</span></td><td>10</td><td>京北比賀江町・京北初川町</td></tr>
    <tr><td>京都市右京区</td><td><code>601-04</code><span class="search-alias">60104</span></td><td>6</td><td>京北下黒田町・京北上黒田町</td></tr>
    <tr><td>京都市右京区</td><td><code>601-05</code><span class="search-alias">60105</span></td><td>9</td><td>京北下弓削町・京北上弓削町</td></tr>
    <tr><td>京都市右京区</td><td><code>615-00</code><span class="search-alias">61500</span></td><td>66</td><td>山ノ内西八反田町・山ノ内北ノ口町</td></tr>
    <tr><td>京都市右京区</td><td><code>615-08</code><span class="search-alias">61508</span></td><td>61</td><td>西京極徳大寺西団子田町・西京極徳大寺団子田町</td></tr>
    <tr><td>京都市右京区</td><td><code>615-09</code><span class="search-alias">61509</span></td><td>28</td><td>梅津フケノ川町・梅津東構口町</td></tr>
    <tr><td>京都市右京区</td><td><code>616-00</code><span class="search-alias">61600</span></td><td>1</td><td></td></tr>
    <tr><td>京都市右京区</td><td><code>616-80</code><span class="search-alias">61680</span></td><td>68</td><td>太秦安井北御所町・太秦安井藤ノ木町</td></tr>
    <tr><td>京都市右京区</td><td><code>616-81</code><span class="search-alias">61681</span></td><td>70</td><td>太秦御所ノ内町・太秦百合ケ本町</td></tr>
    <tr><td>京都市右京区</td><td><code>616-82</code><span class="search-alias">61682</span></td><td>82</td><td>音戸山山ノ茶屋町・梅ケ畑御所ノ口町</td></tr>
    <tr><td>京都市右京区</td><td><code>616-83</code><span class="search-alias">61683</span></td><td>69</td><td>嵯峨天龍寺芒ノ馬場町・嵯峨小倉山田渕山町</td></tr>
    <tr><td>京都市右京区</td><td><code>616-84</code><span class="search-alias">61684</span></td><td>70</td><td>嵯峨二尊院門前善光寺山町・嵯峨釈迦堂門前瀬戸川町</td></tr>
    <tr><td>京都市伏見区</td><td><code>601-13</code><span class="search-alias">60113</span></td><td>66</td><td>醍醐御陵西裏町・醍醐赤間南裏町</td></tr>
    <tr><td>京都市伏見区</td><td><code>601-14</code><span class="search-alias">60114</span></td><td>44</td><td>小栗栖森ケ淵町・小栗栖中山田町</td></tr>
    <tr><td>京都市伏見区</td><td><code>612-00</code><span class="search-alias">61200</span></td><td>75</td><td>深草大亀谷金森出雲町・桃山羽柴長吉西町</td></tr>
    <tr><td>京都市伏見区</td><td><code>612-08</code><span class="search-alias">61208</span></td><td>78</td><td>深草大亀谷西久宝寺町・深草大亀谷東古御香町</td></tr>
    <tr><td>京都市伏見区</td><td><code>612-80</code><span class="search-alias">61280</span></td><td>77</td><td>桃山町金森出雲・桃山町松平筑前</td></tr>
    <tr><td>京都市伏見区</td><td><code>612-81</code><span class="search-alias">61281</span></td><td>35</td><td>向島吹田河原町・向島立河原町</td></tr>
    <tr><td>京都市伏見区</td><td><code>612-82</code><span class="search-alias">61282</span></td><td>82</td><td>横大路下三栖城ノ前町・横大路三栖池田屋敷町</td></tr>
    <tr><td>京都市伏見区</td><td><code>612-83</code><span class="search-alias">61283</span></td><td>78</td><td>下鳥羽浄春ケ前町・聚楽町（番地）</td></tr>
    <tr><td>京都市伏見区</td><td><code>612-84</code><span class="search-alias">61284</span></td><td>81</td><td>竹田西小屋ノ内町・下鳥羽南円面田町</td></tr>
    <tr><td>京都市伏見区</td><td><code>613-09</code><span class="search-alias">61309</span></td><td>13</td><td>向島下五反田・淀大下津町</td></tr>
    <tr><td>京都市山科区</td><td><code>607-00</code><span class="search-alias">60700</span></td><td>1</td><td></td></tr>
    <tr><td>京都市山科区</td><td><code>607-80</code><span class="search-alias">60780</span></td><td>67</td><td>四ノ宮南河原町・安朱馬場ノ東町</td></tr>
    <tr><td>京都市山科区</td><td><code>607-81</code><span class="search-alias">60781</span></td><td>73</td><td>大宅早稲ノ内町・小山御坊ノ内町</td></tr>
    <tr><td>京都市山科区</td><td><code>607-82</code><span class="search-alias">60782</span></td><td>43</td><td>勧修寺西栗栖野町・勧修寺東金ケ崎町</td></tr>
    <tr><td>京都市山科区</td><td><code>607-83</code><span class="search-alias">60783</span></td><td>42</td><td>西野山桜ノ馬場町・川田清水焼団地町</td></tr>
    <tr><td>京都市山科区</td><td><code>607-84</code><span class="search-alias">60784</span></td><td>64</td><td>日ノ岡ホッパラ町・日ノ岡一切経谷町</td></tr>
    <tr><td>京都市西京区</td><td><code>610-00</code><span class="search-alias">61000</span></td><td>1</td><td></td></tr>
    <tr><td>京都市西京区</td><td><code>610-11</code><span class="search-alias">61011</span></td><td>33</td><td>大原野上里南ノ町・大原野上里鳥見町</td></tr>
    <tr><td>京都市西京区</td><td><code>615-80</code><span class="search-alias">61580</span></td><td>62</td><td>下津林東芝ノ宮町・下津林南大般若町</td></tr>
    <tr><td>京都市西京区</td><td><code>615-81</code><span class="search-alias">61581</span></td><td>66</td><td>樫原茶ノ木本町・川島松ノ木本町</td></tr>
    <tr><td>京都市西京区</td><td><code>615-82</code><span class="search-alias">61582</span></td><td>70</td><td>御陵塚ノ越町・上桂北ノ口町</td></tr>
    <tr><td>京都市西京区</td><td><code>615-83</code><span class="search-alias">61583</span></td><td>3</td><td>桂徳大寺北町・桂徳大寺南町</td></tr>
    <tr><td>京都市西京区</td><td><code>616-00</code><span class="search-alias">61600</span></td><td>21</td><td>嵐山虚空蔵山町・嵐山谷ケ辻子町</td></tr>
    <tr><td>福知山市</td><td><code>620-00</code><span class="search-alias">62000</span></td><td>62</td><td>篠尾（篠尾新町）・北本町一区</td></tr>
    <tr><td>福知山市</td><td><code>620-02</code><span class="search-alias">62002</span></td><td>6</td><td>下野条・上野条</td></tr>
    <tr><td>福知山市</td><td><code>620-03</code><span class="search-alias">62003</span></td><td>28</td><td>大江町北有路・大江町市原谷</td></tr>
    <tr><td>福知山市</td><td><code>620-08</code><span class="search-alias">62008</span></td><td>79</td><td>土師（新町）・土師（宮町）</td></tr>
    <tr><td>福知山市</td><td><code>620-09</code><span class="search-alias">62009</span></td><td>73</td><td>篠尾（夕陽が丘）・篠尾（上篠尾）</td></tr>
    <tr><td>福知山市</td><td><code>620-13</code><span class="search-alias">62013</span></td><td>6</td><td>三和町下川合・三和町上川合</td></tr>
    <tr><td>福知山市</td><td><code>620-14</code><span class="search-alias">62014</span></td><td>15</td><td>三和町菟原下・三和町田ノ谷</td></tr>
    <tr><td>福知山市</td><td><code>629-13</code><span class="search-alias">62913</span></td><td>13</td><td>夜久野町今西中・夜久野町大油子</td></tr>
    <tr><td>舞鶴市</td><td><code>624-01</code><span class="search-alias">62401</span></td><td>16</td><td>滝ケ宇呂・岡田由里</td></tr>
    <tr><td>舞鶴市</td><td><code>624-08</code><span class="search-alias">62408</span></td><td>32</td><td>池ノ内下・大内野町</td></tr>
    <tr><td>舞鶴市</td><td><code>624-09</code><span class="search-alias">62409</span></td><td>49</td><td>福来問屋町・清道新町</td></tr>
    <tr><td>舞鶴市</td><td><code>625-00</code><span class="search-alias">62500</span></td><td>71</td><td>八反田北町・つつじケ丘</td></tr>
    <tr><td>舞鶴市</td><td><code>625-01</code><span class="search-alias">62501</span></td><td>22</td><td>河辺由里・多祢寺</td></tr>
    <tr><td>綾部市</td><td><code>623-00</code><span class="search-alias">62300</span></td><td>44</td><td>神宮寺町・井倉新町</td></tr>
    <tr><td>綾部市</td><td><code>623-01</code><span class="search-alias">62301</span></td><td>15</td><td>とよさか町・七百石町</td></tr>
    <tr><td>綾部市</td><td><code>623-02</code><span class="search-alias">62302</span></td><td>12</td><td>鍛治屋町・小貝町</td></tr>
    <tr><td>綾部市</td><td><code>623-03</code><span class="search-alias">62303</span></td><td>13</td><td>金河内町・内久井町</td></tr>
    <tr><td>綾部市</td><td><code>623-11</code><span class="search-alias">62311</span></td><td>8</td><td>故屋岡町・五津合町</td></tr>
    <tr><td>綾部市</td><td><code>629-12</code><span class="search-alias">62912</span></td><td>20</td><td>十倉名畑町・十倉志茂町</td></tr>
    <tr><td>宇治市</td><td><code>601-13</code><span class="search-alias">60113</span></td><td>6</td><td>莵道東垣内・西笠取</td></tr>
    <tr><td>宇治市</td><td><code>611-00</code><span class="search-alias">61100</span></td><td>26</td><td>莵道（その他）・伊勢田町名木</td></tr>
    <tr><td>宮津市</td><td><code>626-00</code><span class="search-alias">62600</span></td><td>62</td><td>万年新地・小田宿野</td></tr>
    <tr><td>宮津市</td><td><code>626-02</code><span class="search-alias">62602</span></td><td>16</td><td>里波見・奥波見</td></tr>
    <tr><td>宮津市</td><td><code>629-22</code><span class="search-alias">62922</span></td><td>9</td><td>難波野・成相寺</td></tr>
    <tr><td>亀岡市</td><td><code>621-00</code><span class="search-alias">62100</span></td><td>44</td><td>ひえ田野町芦ノ山・大井町かすみケ丘</td></tr>
    <tr><td>亀岡市</td><td><code>621-01</code><span class="search-alias">62101</span></td><td>16</td><td>西別院町犬甘野・西別院町大槻並</td></tr>
    <tr><td>亀岡市</td><td><code>621-02</code><span class="search-alias">62102</span></td><td>16</td><td>東本梅町東大谷・畑野町土ケ畑</td></tr>
    <tr><td>亀岡市</td><td><code>621-08</code><span class="search-alias">62108</span></td><td>52</td><td>西つつじケ丘霧島台・西つつじケ丘雲仙台</td></tr>
    <tr><td>城陽市</td><td><code>610-01</code><span class="search-alias">61001</span></td><td>14</td><td>令涼つむぎ・観音堂</td></tr>
    <tr><td>向日市</td><td><code>617-00</code><span class="search-alias">61700</span></td><td>8</td><td>ニデックパーク・鶏冠井町</td></tr>
    <tr><td>長岡京市</td><td><code>617-00</code><span class="search-alias">61700</span></td><td>1</td><td></td></tr>
    <tr><td>長岡京市</td><td><code>617-08</code><span class="search-alias">61708</span></td><td>38</td><td>こがねが丘・うぐいす台</td></tr>
    <tr><td>八幡市</td><td><code>613-08</code><span class="search-alias">61308</span></td><td>3</td><td>八幡樋ノ口・八幡長町</td></tr>
    <tr><td>八幡市</td><td><code>614-00</code><span class="search-alias">61400</span></td><td>1</td><td></td></tr>
    <tr><td>八幡市</td><td><code>614-80</code><span class="search-alias">61480</span></td><td>78</td><td>八幡源氏垣外・八幡柿木垣内</td></tr>
    <tr><td>八幡市</td><td><code>614-81</code><span class="search-alias">61481</span></td><td>68</td><td>下奈良蜻蛉尻筋・上奈良サグリ前</td></tr>
    <tr><td>八幡市</td><td><code>614-82</code><span class="search-alias">61482</span></td><td>82</td><td>美濃山宮ノ背・美濃山千原谷</td></tr>
    <tr><td>八幡市</td><td><code>614-83</code><span class="search-alias">61483</span></td><td>52</td><td>橋本東浄土ケ原・橋本北浄土ケ原</td></tr>
    <tr><td>京田辺市</td><td><code>610-03</code><span class="search-alias">61003</span></td><td>28</td><td>同志社山手・田辺中央</td></tr>
    <tr><td>京丹後市</td><td><code>627-00</code><span class="search-alias">62700</span></td><td>36</td><td>峰山町光明寺・峰山町富貴屋</td></tr>
    <tr><td>京丹後市</td><td><code>627-01</code><span class="search-alias">62701</span></td><td>15</td><td>弥栄町和田野・弥栄町等楽寺</td></tr>
    <tr><td>京丹後市</td><td><code>627-02</code><span class="search-alias">62702</span></td><td>34</td><td>丹後町家ノ谷・丹後町願興寺</td></tr>
    <tr><td>京丹後市</td><td><code>629-25</code><span class="search-alias">62925</span></td><td>16</td><td>大宮町下常吉・大宮町五十河</td></tr>
    <tr><td>京丹後市</td><td><code>629-31</code><span class="search-alias">62931</span></td><td>15</td><td>網野町仲禅寺・網野町浅茂川</td></tr>
    <tr><td>京丹後市</td><td><code>629-32</code><span class="search-alias">62932</span></td><td>6</td><td>網野町日和田・網野町木津</td></tr>
    <tr><td>京丹後市</td><td><code>629-34</code><span class="search-alias">62934</span></td><td>37</td><td>久美浜町東本町・久美浜町西本町</td></tr>
    <tr><td>京丹後市</td><td><code>629-35</code><span class="search-alias">62935</span></td><td>25</td><td>久美浜町布袋野・久美浜町尉ケ畑</td></tr>
    <tr><td>南丹市</td><td><code>601-07</code><span class="search-alias">60107</span></td><td>42</td><td>美山町内久保・美山町佐々里</td></tr>
    <tr><td>南丹市</td><td><code>622-00</code><span class="search-alias">62200</span></td><td>45</td><td>園部町上木崎町・園部町小山西町</td></tr>
    <tr><td>南丹市</td><td><code>629-01</code><span class="search-alias">62901</span></td><td>26</td><td>八木町室河原・八木町北廣瀬</td></tr>
    <tr><td>南丹市</td><td><code>629-02</code><span class="search-alias">62902</span></td><td>1</td><td>八木町神吉</td></tr>
    <tr><td>南丹市</td><td><code>629-03</code><span class="search-alias">62903</span></td><td>14</td><td>日吉町佐々江・日吉町中世木</td></tr>
    <tr><td>木津川市</td><td><code>619-02</code><span class="search-alias">61902</span></td><td>20</td><td>山城町北河原・山城町神童子</td></tr>
    <tr><td>木津川市</td><td><code>619-11</code><span class="search-alias">61911</span></td><td>31</td><td>加茂町法花寺野・加茂町南大門</td></tr>
    <tr><td>乙訓郡大山崎町</td><td><code>618-00</code><span class="search-alias">61800</span></td><td>4</td><td>下植野・大山崎</td></tr>
    <tr><td>久世郡久御山町</td><td><code>613-00</code><span class="search-alias">61300</span></td><td>19</td><td>北川顔・下津屋</td></tr>
    <tr><td>綴喜郡井手町</td><td><code>610-03</code><span class="search-alias">61003</span></td><td>4</td><td>田村新田・井手</td></tr>
    <tr><td>綴喜郡宇治田原町</td><td><code>610-02</code><span class="search-alias">61002</span></td><td>13</td><td>郷之口・禅定寺</td></tr>
    <tr><td>相楽郡笠置町</td><td><code>619-13</code><span class="search-alias">61913</span></td><td>5</td><td>飛鳥路・有市</td></tr>
    <tr><td>相楽郡和束町</td><td><code>619-12</code><span class="search-alias">61912</span></td><td>15</td><td>釜塚・杣田</td></tr>
    <tr><td>相楽郡精華町</td><td><code>619-02</code><span class="search-alias">61902</span></td><td>18</td><td>北稲八間・南稲八妻</td></tr>
    <tr><td>相楽郡南山城村</td><td><code>619-14</code><span class="search-alias">61914</span></td><td>7</td><td>北大河原・南大河原</td></tr>
    <tr><td>船井郡京丹波町</td><td><code>622-02</code><span class="search-alias">62202</span></td><td>18</td><td>塩田谷・口八田</td></tr>
    <tr><td>船井郡京丹波町</td><td><code>622-03</code><span class="search-alias">62203</span></td><td>17</td><td>三ノ宮・保井谷</td></tr>
    <tr><td>船井郡京丹波町</td><td><code>622-04</code><span class="search-alias">62204</span></td><td>8</td><td>下大久保・上大久保</td></tr>
    <tr><td>船井郡京丹波町</td><td><code>629-11</code><span class="search-alias">62911</span></td><td>27</td><td>下乙見・安栖里</td></tr>
    <tr><td>与謝郡伊根町</td><td><code>626-04</code><span class="search-alias">62604</span></td><td>21</td><td>本庄宇治・本庄上</td></tr>
    <tr><td>与謝郡与謝野町</td><td><code>629-22</code><span class="search-alias">62922</span></td><td>4</td><td>弓木・男山</td></tr>
    <tr><td>与謝郡与謝野町</td><td><code>629-23</code><span class="search-alias">62923</span></td><td>7</td><td>下山田・三河内</td></tr>
    <tr><td>与謝郡与謝野町</td><td><code>629-24</code><span class="search-alias">62924</span></td><td>10</td><td>加悦奥・香河</td></tr>
  </tbody>
</table>
</div>

### 大阪府（72 个市区町村，122 个号段，3834 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>大阪市都島区</td><td><code>534-00</code><span class="search-alias">53400</span></td><td>16</td><td>都島中通・都島北通</td></tr>
    <tr><td>大阪市福島区</td><td><code>553-00</code><span class="search-alias">55300</span></td><td>8</td><td>海老江・吉野</td></tr>
    <tr><td>大阪市此花区</td><td><code>554-00</code><span class="search-alias">55400</span></td><td>20</td><td>春日出南・春日出中</td></tr>
    <tr><td>大阪市西区</td><td><code>550-00</code><span class="search-alias">55000</span></td><td>19</td><td>江之子島・京町堀</td></tr>
    <tr><td>大阪市港区</td><td><code>552-00</code><span class="search-alias">55200</span></td><td>17</td><td>市岡元町・八幡屋</td></tr>
    <tr><td>大阪市大正区</td><td><code>551-00</code><span class="search-alias">55100</span></td><td>13</td><td>三軒家西・三軒家東</td></tr>
    <tr><td>大阪市天王寺区</td><td><code>543-00</code><span class="search-alias">54300</span></td><td>46</td><td>北河堀町・夕陽丘町</td></tr>
    <tr><td>大阪市浪速区</td><td><code>556-00</code><span class="search-alias">55600</span></td><td>24</td><td>恵美須東・日本橋西</td></tr>
    <tr><td>大阪市西淀川区</td><td><code>555-00</code><span class="search-alias">55500</span></td><td>18</td><td>出来島・御幣島</td></tr>
    <tr><td>大阪市東淀川区</td><td><code>533-00</code><span class="search-alias">53300</span></td><td>20</td><td>北江口・井高野</td></tr>
    <tr><td>大阪市東成区</td><td><code>537-00</code><span class="search-alias">53700</span></td><td>13</td><td>大今里西・大今里南</td></tr>
    <tr><td>大阪市生野区</td><td><code>544-00</code><span class="search-alias">54400</span></td><td>21</td><td>生野西・生野東</td></tr>
    <tr><td>大阪市旭区</td><td><code>535-00</code><span class="search-alias">53500</span></td><td>12</td><td>太子橋・森小路</td></tr>
    <tr><td>大阪市城東区</td><td><code>536-00</code><span class="search-alias">53600</span></td><td>21</td><td>新喜多東・天王田</td></tr>
    <tr><td>大阪市阿倍野区</td><td><code>545-00</code><span class="search-alias">54500</span></td><td>26</td><td>阿倍野筋（次のビルを除く）・天王寺町南</td></tr>
    <tr><td>大阪市阿倍野区</td><td><code>545-60</code><span class="search-alias">54560</span></td><td>61</td><td>阿倍野筋あべのハルカス</td></tr>
    <tr><td>大阪市住吉区</td><td><code>558-00</code><span class="search-alias">55800</span></td><td>30</td><td>山之内元町・帝塚山東</td></tr>
    <tr><td>大阪市東住吉区</td><td><code>546-00</code><span class="search-alias">54600</span></td><td>21</td><td>公園南矢田・照ケ丘矢田</td></tr>
    <tr><td>大阪市西成区</td><td><code>557-00</code><span class="search-alias">55700</span></td><td>33</td><td>天下茶屋北・天下茶屋東</td></tr>
    <tr><td>大阪市淀川区</td><td><code>532-00</code><span class="search-alias">53200</span></td><td>24</td><td>十三元今里・十三本町</td></tr>
    <tr><td>大阪市鶴見区</td><td><code>538-00</code><span class="search-alias">53800</span></td><td>16</td><td>緑地公園・茨田大宮</td></tr>
    <tr><td>大阪市住之江区</td><td><code>559-00</code><span class="search-alias">55900</span></td><td>25</td><td>東加賀屋・中加賀屋</td></tr>
    <tr><td>大阪市平野区</td><td><code>547-00</code><span class="search-alias">54700</span></td><td>33</td><td>長吉長原西・加美正覚寺</td></tr>
    <tr><td>大阪市北区</td><td><code>530-00</code><span class="search-alias">53000</span></td><td>44</td><td>天満橋（次のビルを除く）・中之島（次のビルを除く）</td></tr>
    <tr><td>大阪市北区</td><td><code>530-60</code><span class="search-alias">53060</span></td><td>40</td><td>天満橋ＯＡＰタワー</td></tr>
    <tr><td>大阪市北区</td><td><code>530-61</code><span class="search-alias">53061</span></td><td>36</td><td>中之島中之島ダイビル</td></tr>
    <tr><td>大阪市北区</td><td><code>531-00</code><span class="search-alias">53100</span></td><td>12</td><td>大淀中（次のビルを除く）・天神橋（７、８丁目）</td></tr>
    <tr><td>大阪市北区</td><td><code>531-60</code><span class="search-alias">53160</span></td><td>40</td><td>大淀中梅田スカイビルタワーイースト</td></tr>
    <tr><td>大阪市北区</td><td><code>531-61</code><span class="search-alias">53161</span></td><td>40</td><td>大淀中梅田スカイビルタワーウエスト</td></tr>
    <tr><td>大阪市中央区</td><td><code>539-00</code><span class="search-alias">53900</span></td><td>1</td><td></td></tr>
    <tr><td>大阪市中央区</td><td><code>540-00</code><span class="search-alias">54000</span></td><td>36</td><td>城見（次のビルを除く）・松屋町住吉</td></tr>
    <tr><td>大阪市中央区</td><td><code>540-60</code><span class="search-alias">54060</span></td><td>38</td><td>城見クリスタルタワー</td></tr>
    <tr><td>大阪市中央区</td><td><code>540-61</code><span class="search-alias">54061</span></td><td>39</td><td>城見ＭＩＤタワー</td></tr>
    <tr><td>大阪市中央区</td><td><code>540-62</code><span class="search-alias">54062</span></td><td>39</td><td>城見ＪＹＯタワー</td></tr>
    <tr><td>大阪市中央区</td><td><code>540-63</code><span class="search-alias">54063</span></td><td>27</td><td>城見松下ＩＭＰビル</td></tr>
    <tr><td>大阪市中央区</td><td><code>541-00</code><span class="search-alias">54100</span></td><td>17</td><td>南久宝寺町・北久宝寺町</td></tr>
    <tr><td>大阪市中央区</td><td><code>542-00</code><span class="search-alias">54200</span></td><td>21</td><td>道頓堀（１丁目東）・道頓堀（その他）</td></tr>
    <tr><td>堺市堺区</td><td><code>590-00</code><span class="search-alias">59000</span></td><td>62</td><td>三国ヶ丘御幸通・北三国ヶ丘町</td></tr>
    <tr><td>堺市堺区</td><td><code>590-08</code><span class="search-alias">59008</span></td><td>30</td><td>東上野芝町（１丁）・百舌鳥夕雲町</td></tr>
    <tr><td>堺市堺区</td><td><code>590-09</code><span class="search-alias">59009</span></td><td>73</td><td>松屋大和川通・新在家町東</td></tr>
    <tr><td>堺市中区</td><td><code>599-00</code><span class="search-alias">59900</span></td><td>1</td><td></td></tr>
    <tr><td>堺市中区</td><td><code>599-82</code><span class="search-alias">59982</span></td><td>33</td><td>八田寺町（その他）・八田南之町</td></tr>
    <tr><td>堺市東区</td><td><code>599-00</code><span class="search-alias">59900</span></td><td>1</td><td></td></tr>
    <tr><td>堺市東区</td><td><code>599-81</code><span class="search-alias">59981</span></td><td>19</td><td>日置荘田中町・日置荘原寺町</td></tr>
    <tr><td>堺市西区</td><td><code>592-83</code><span class="search-alias">59283</span></td><td>16</td><td>浜寺諏訪森町中・浜寺諏訪森町東</td></tr>
    <tr><td>堺市西区</td><td><code>593-00</code><span class="search-alias">59300</span></td><td>1</td><td></td></tr>
    <tr><td>堺市西区</td><td><code>593-83</code><span class="search-alias">59383</span></td><td>24</td><td>八田寺町（４０−１〜４０−３番地）・小代（２９２−１番地）</td></tr>
    <tr><td>堺市南区</td><td><code>590-01</code><span class="search-alias">59001</span></td><td>42</td><td>太平寺（５０８−５、６９６−２〜６９６−３、７２４−１、７２５−１、７２６−１、７２７、７２８、７２８−１、７２９、７３０、７３１、７３２、７３３−１〜７３３−２、７３５、７８６−３番地）・小代（その他）</td></tr>
    <tr><td>堺市北区</td><td><code>591-00</code><span class="search-alias">59100</span></td><td>1</td><td></td></tr>
    <tr><td>堺市北区</td><td><code>591-80</code><span class="search-alias">59180</span></td><td>30</td><td>東上野芝町（２丁）・東三国ヶ丘町</td></tr>
    <tr><td>堺市美原区</td><td><code>587-00</code><span class="search-alias">58700</span></td><td>25</td><td>さつき野西・さつき野東</td></tr>
    <tr><td>岸和田市</td><td><code>596-00</code><span class="search-alias">59600</span></td><td>57</td><td>春木大小路町・春木宮本町</td></tr>
    <tr><td>岸和田市</td><td><code>596-01</code><span class="search-alias">59601</span></td><td>11</td><td>上白原町・山直中町</td></tr>
    <tr><td>岸和田市</td><td><code>596-08</code><span class="search-alias">59608</span></td><td>34</td><td>阿間河滝町・東大路町</td></tr>
    <tr><td>豊中市</td><td><code>560-00</code><span class="search-alias">56000</span></td><td>41</td><td>新千里北町・新千里東町</td></tr>
    <tr><td>豊中市</td><td><code>561-08</code><span class="search-alias">56108</span></td><td>64</td><td>庄内東町・原田西町</td></tr>
    <tr><td>池田市</td><td><code>563-00</code><span class="search-alias">56300</span></td><td>43</td><td>ダイハツ町・中川原町</td></tr>
    <tr><td>吹田市</td><td><code>564-00</code><span class="search-alias">56400</span></td><td>48</td><td>南清和園町・朝日が丘町</td></tr>
    <tr><td>吹田市</td><td><code>565-08</code><span class="search-alias">56508</span></td><td>48</td><td>千里山松が丘・千里山霧が丘</td></tr>
    <tr><td>泉大津市</td><td><code>595-00</code><span class="search-alias">59500</span></td><td>56</td><td>尾井千原町・北豊中町</td></tr>
    <tr><td>高槻市</td><td><code>569-00</code><span class="search-alias">56900</span></td><td>71</td><td>上牧南駅前町・上牧北駅前町</td></tr>
    <tr><td>高槻市</td><td><code>569-08</code><span class="search-alias">56908</span></td><td>42</td><td>南総持寺町・登美の里町</td></tr>
    <tr><td>高槻市</td><td><code>569-10</code><span class="search-alias">56910</span></td><td>43</td><td>宮之川原元町・成合中の町</td></tr>
    <tr><td>高槻市</td><td><code>569-11</code><span class="search-alias">56911</span></td><td>39</td><td>安満御所の町・安満中の町</td></tr>
    <tr><td>貝塚市</td><td><code>590-04</code><span class="search-alias">59004</span></td><td>1</td><td>三ツ松（２５７６番地）</td></tr>
    <tr><td>貝塚市</td><td><code>597-00</code><span class="search-alias">59700</span></td><td>45</td><td>三ツ松（５９６、８９４−１、９１５−４、９２５、９２７−２、９３２−４、９３４〜９６８、１０１３−１、１４６４番地）・地藏堂（その他）</td></tr>
    <tr><td>貝塚市</td><td><code>597-01</code><span class="search-alias">59701</span></td><td>10</td><td>地藏堂（６１１、６９５、７３２、６７５）・畠中（６３２−１、６３３、６４２−３）</td></tr>
    <tr><td>守口市</td><td><code>570-00</code><span class="search-alias">57000</span></td><td>79</td><td>橋波東之町・橋波西之町</td></tr>
    <tr><td>枚方市</td><td><code>573-00</code><span class="search-alias">57300</span></td><td>75</td><td>香里園山之手町・香里園東之町</td></tr>
    <tr><td>枚方市</td><td><code>573-01</code><span class="search-alias">57301</span></td><td>53</td><td>山田池南町・山田池北町</td></tr>
    <tr><td>枚方市</td><td><code>573-11</code><span class="search-alias">57311</span></td><td>80</td><td>甲斐田東町・御殿山南町</td></tr>
    <tr><td>茨木市</td><td><code>567-00</code><span class="search-alias">56700</span></td><td>71</td><td>彩都やまぶき・彩都あけぼの</td></tr>
    <tr><td>茨木市</td><td><code>567-08</code><span class="search-alias">56708</span></td><td>80</td><td>総持寺駅前町・中総持寺町</td></tr>
    <tr><td>茨木市</td><td><code>568-00</code><span class="search-alias">56800</span></td><td>17</td><td>山手台東町・粟生岩阪</td></tr>
    <tr><td>八尾市</td><td><code>581-00</code><span class="search-alias">58100</span></td><td>78</td><td>八尾木（大字）・南小阪合町</td></tr>
    <tr><td>八尾市</td><td><code>581-08</code><span class="search-alias">58108</span></td><td>53</td><td>上之島町北・福万寺町北</td></tr>
    <tr><td>泉佐野市</td><td><code>549-00</code><span class="search-alias">54900</span></td><td>1</td><td>泉州空港北</td></tr>
    <tr><td>泉佐野市</td><td><code>598-00</code><span class="search-alias">59800</span></td><td>53</td><td>りんくう往来南・りんくう往来北</td></tr>
    <tr><td>富田林市</td><td><code>584-00</code><span class="search-alias">58400</span></td><td>79</td><td>金剛伏山台・南旭ケ丘町</td></tr>
    <tr><td>寝屋川市</td><td><code>572-00</code><span class="search-alias">57200</span></td><td>82</td><td>香里南之町・香里北之町</td></tr>
    <tr><td>寝屋川市</td><td><code>572-08</code><span class="search-alias">57208</span></td><td>59</td><td>高宮あさひ丘・寝屋川公園</td></tr>
    <tr><td>河内長野市</td><td><code>586-00</code><span class="search-alias">58600</span></td><td>80</td><td>緑ケ丘南町・千代田台町</td></tr>
    <tr><td>松原市</td><td><code>580-00</code><span class="search-alias">58000</span></td><td>30</td><td>高見の里・天美我堂</td></tr>
    <tr><td>大東市</td><td><code>574-00</code><span class="search-alias">57400</span></td><td>55</td><td>南楠の里町・平野屋新町</td></tr>
    <tr><td>和泉市</td><td><code>594-00</code><span class="search-alias">59400</span></td><td>36</td><td>井ノ口町・一条院町</td></tr>
    <tr><td>和泉市</td><td><code>594-11</code><span class="search-alias">59411</span></td><td>39</td><td>テクノステージ・鍛治屋町</td></tr>
    <tr><td>箕面市</td><td><code>562-00</code><span class="search-alias">56200</span></td><td>33</td><td>粟生間谷東・粟生間谷西</td></tr>
    <tr><td>箕面市</td><td><code>563-02</code><span class="search-alias">56302</span></td><td>6</td><td>下止々呂美・上止々呂美</td></tr>
    <tr><td>柏原市</td><td><code>582-00</code><span class="search-alias">58200</span></td><td>30</td><td>国分東条町・山ノ井町</td></tr>
    <tr><td>羽曳野市</td><td><code>583-00</code><span class="search-alias">58300</span></td><td>1</td><td></td></tr>
    <tr><td>羽曳野市</td><td><code>583-08</code><span class="search-alias">58308</span></td><td>36</td><td>南恵我之荘・羽曳が丘西</td></tr>
    <tr><td>門真市</td><td><code>571-00</code><span class="search-alias">57100</span></td><td>69</td><td>南野口町・ひえ島町</td></tr>
    <tr><td>摂津市</td><td><code>566-00</code><span class="search-alias">56600</span></td><td>37</td><td>安威川南町・千里丘新町</td></tr>
    <tr><td>高石市</td><td><code>592-00</code><span class="search-alias">59200</span></td><td>11</td><td>羽衣公園丁・高師浜丁</td></tr>
    <tr><td>高石市</td><td><code>595-00</code><span class="search-alias">59500</span></td><td>1</td><td>南高砂</td></tr>
    <tr><td>藤井寺市</td><td><code>583-00</code><span class="search-alias">58300</span></td><td>32</td><td>小山藤の里町・小山藤美町</td></tr>
    <tr><td>東大阪市</td><td><code>577-00</code><span class="search-alias">57700</span></td><td>48</td><td>西堤本通東・西堤本通西</td></tr>
    <tr><td>東大阪市</td><td><code>577-08</code><span class="search-alias">57708</span></td><td>40</td><td>岸田堂北町・岸田堂南町</td></tr>
    <tr><td>東大阪市</td><td><code>578-09</code><span class="search-alias">57809</span></td><td>57</td><td>鴻池徳庵町・若江西新町</td></tr>
    <tr><td>東大阪市</td><td><code>579-80</code><span class="search-alias">57980</span></td><td>47</td><td>上石切町（その他）・出雲井本町</td></tr>
    <tr><td>東大阪市</td><td><code>630-02</code><span class="search-alias">63002</span></td><td>2</td><td>山手町（２０１７、２０１８、２０２７、２０２８番地）・上石切町（２丁目８６３、１４５１番地）</td></tr>
    <tr><td>泉南市</td><td><code>549-00</code><span class="search-alias">54900</span></td><td>1</td><td>泉州空港南</td></tr>
    <tr><td>泉南市</td><td><code>590-05</code><span class="search-alias">59005</span></td><td>22</td><td>りんくう南浜・信達大苗代</td></tr>
    <tr><td>四條畷市</td><td><code>575-00</code><span class="search-alias">57500</span></td><td>33</td><td>南野（番地）・中野（番地）</td></tr>
    <tr><td>交野市</td><td><code>576-00</code><span class="search-alias">57600</span></td><td>35</td><td>倉治（番地）・私市（番地）</td></tr>
    <tr><td>大阪狭山市</td><td><code>589-00</code><span class="search-alias">58900</span></td><td>25</td><td>池尻自由丘・東茱萸木</td></tr>
    <tr><td>阪南市</td><td><code>599-02</code><span class="search-alias">59902</span></td><td>23</td><td>桃の木台・和泉鳥取</td></tr>
    <tr><td>三島郡島本町</td><td><code>618-00</code><span class="search-alias">61800</span></td><td>14</td><td>水無瀬・東大寺</td></tr>
    <tr><td>豊能郡豊能町</td><td><code>563-01</code><span class="search-alias">56301</span></td><td>6</td><td>東ときわ台・新光風台</td></tr>
    <tr><td>豊能郡豊能町</td><td><code>563-02</code><span class="search-alias">56302</span></td><td>9</td><td>希望ケ丘・野間口</td></tr>
    <tr><td>豊能郡能勢町</td><td><code>563-01</code><span class="search-alias">56301</span></td><td>12</td><td>野間稲地・野間西山</td></tr>
    <tr><td>豊能郡能勢町</td><td><code>563-03</code><span class="search-alias">56303</span></td><td>19</td><td>山田・下田</td></tr>
    <tr><td>泉北郡忠岡町</td><td><code>595-00</code><span class="search-alias">59500</span></td><td>1</td><td></td></tr>
    <tr><td>泉北郡忠岡町</td><td><code>595-08</code><span class="search-alias">59508</span></td><td>9</td><td>高月北・忠岡北</td></tr>
    <tr><td>泉南郡熊取町</td><td><code>590-04</code><span class="search-alias">59004</span></td><td>47</td><td>つばさが丘東・つばさが丘北</td></tr>
    <tr><td>泉南郡田尻町</td><td><code>549-00</code><span class="search-alias">54900</span></td><td>1</td><td>泉州空港中</td></tr>
    <tr><td>泉南郡田尻町</td><td><code>598-00</code><span class="search-alias">59800</span></td><td>5</td><td>りんくうポート北・りんくうポート南</td></tr>
    <tr><td>泉南郡岬町</td><td><code>599-03</code><span class="search-alias">59903</span></td><td>9</td><td>多奈川東畑・多奈川谷川</td></tr>
    <tr><td>南河内郡太子町</td><td><code>583-00</code><span class="search-alias">58300</span></td><td>1</td><td></td></tr>
    <tr><td>南河内郡太子町</td><td><code>583-09</code><span class="search-alias">58309</span></td><td>6</td><td>聖和台・山田</td></tr>
    <tr><td>南河内郡河南町</td><td><code>585-00</code><span class="search-alias">58500</span></td><td>23</td><td>さくら坂南・さくら坂</td></tr>
    <tr><td>南河内郡千早赤阪村</td><td><code>585-00</code><span class="search-alias">58500</span></td><td>11</td><td>二河原辺・中津原</td></tr>
  </tbody>
</table>
</div>

### 兵庫県（49 个市区町村，189 个号段，5182 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>神戸市東灘区</td><td><code>657-01</code><span class="search-alias">65701</span></td><td>1</td><td>本山町森（７４８−１番地）</td></tr>
    <tr><td>神戸市東灘区</td><td><code>658-00</code><span class="search-alias">65800</span></td><td>47</td><td>本山町北畑・本山町田中</td></tr>
    <tr><td>神戸市灘区</td><td><code>657-00</code><span class="search-alias">65700</span></td><td>50</td><td>篠原伯母野山町・篠原（その他）</td></tr>
    <tr><td>神戸市灘区</td><td><code>657-01</code><span class="search-alias">65701</span></td><td>5</td><td>上野（小ヤバ三ノ休原）・畑原（ノタ山）</td></tr>
    <tr><td>神戸市灘区</td><td><code>657-08</code><span class="search-alias">65708</span></td><td>42</td><td>新在家北町・摩耶海岸通</td></tr>
    <tr><td>神戸市兵庫区</td><td><code>652-00</code><span class="search-alias">65200</span></td><td>44</td><td>下三条町・上三条町</td></tr>
    <tr><td>神戸市兵庫区</td><td><code>652-08</code><span class="search-alias">65208</span></td><td>59</td><td>南逆瀬川町・今出在家町</td></tr>
    <tr><td>神戸市長田区</td><td><code>653-00</code><span class="search-alias">65300</span></td><td>35</td><td>駒ケ林南町・東尻池新町</td></tr>
    <tr><td>神戸市長田区</td><td><code>653-08</code><span class="search-alias">65308</span></td><td>60</td><td>五位ノ池町・長田天神町</td></tr>
    <tr><td>神戸市須磨区</td><td><code>654-00</code><span class="search-alias">65400</span></td><td>64</td><td>月見山本町・須磨浦通</td></tr>
    <tr><td>神戸市須磨区</td><td><code>654-01</code><span class="search-alias">65401</span></td><td>25</td><td>多井畑東町・多井畑南町</td></tr>
    <tr><td>神戸市垂水区</td><td><code>655-00</code><span class="search-alias">65500</span></td><td>48</td><td>小束山本町・小束台東</td></tr>
    <tr><td>神戸市垂水区</td><td><code>655-08</code><span class="search-alias">65508</span></td><td>26</td><td>つつじが丘・みずき台</td></tr>
    <tr><td>神戸市北区</td><td><code>651-11</code><span class="search-alias">65111</span></td><td>26</td><td>山田町下谷上（大上谷、修法ケ原、中一里山「９番地の４、１２番地を除く」、長尾山、再度公園）・ひよどり台南町</td></tr>
    <tr><td>神戸市北区</td><td><code>651-12</code><span class="search-alias">65112</span></td><td>32</td><td>山田町下谷上（その他）・山田町与左衛門新田</td></tr>
    <tr><td>神戸市北区</td><td><code>651-13</code><span class="search-alias">65113</span></td><td>24</td><td>八多町下小名田・八多町上小名田</td></tr>
    <tr><td>神戸市北区</td><td><code>651-14</code><span class="search-alias">65114</span></td><td>1</td><td>有馬町</td></tr>
    <tr><td>神戸市北区</td><td><code>651-15</code><span class="search-alias">65115</span></td><td>17</td><td>道場町生野（その他）・大沢町中大沢</td></tr>
    <tr><td>神戸市北区</td><td><code>651-16</code><span class="search-alias">65116</span></td><td>13</td><td>淡河町北僧尾・淡河町南僧尾</td></tr>
    <tr><td>神戸市北区</td><td><code>652-00</code><span class="search-alias">65200</span></td><td>1</td><td>山田町下谷上（菊水山、高座川向、中一里山「９番地の４、１２番地」、念仏堂、ひよどり越）</td></tr>
    <tr><td>神戸市北区</td><td><code>669-11</code><span class="search-alias">66911</span></td><td>1</td><td>道場町生野（１１７２番地）</td></tr>
    <tr><td>神戸市中央区</td><td><code>650-00</code><span class="search-alias">65000</span></td><td>39</td><td>元町高架通・神戸港地方</td></tr>
    <tr><td>神戸市中央区</td><td><code>651-00</code><span class="search-alias">65100</span></td><td>40</td><td>脇浜海岸通・小野柄通</td></tr>
    <tr><td>神戸市西区</td><td><code>650-00</code><span class="search-alias">65000</span></td><td>1</td><td></td></tr>
    <tr><td>神戸市西区</td><td><code>651-21</code><span class="search-alias">65121</span></td><td>42</td><td>伊川谷町布施畑・伊川谷町有瀬</td></tr>
    <tr><td>神戸市西区</td><td><code>651-22</code><span class="search-alias">65122</span></td><td>57</td><td>押部谷町押部・押部谷町木見</td></tr>
    <tr><td>神戸市西区</td><td><code>651-23</code><span class="search-alias">65123</span></td><td>12</td><td>神出町小束野・神出町五百蔵</td></tr>
    <tr><td>神戸市西区</td><td><code>651-24</code><span class="search-alias">65124</span></td><td>9</td><td>岩岡町西脇・岩岡町印路</td></tr>
    <tr><td>姫路市</td><td><code>670-00</code><span class="search-alias">67000</span></td><td>74</td><td>北夢前台（その他）・新在家中の町</td></tr>
    <tr><td>姫路市</td><td><code>670-08</code><span class="search-alias">67008</span></td><td>75</td><td>野里慶雲寺前町・城東町中河原</td></tr>
    <tr><td>姫路市</td><td><code>670-09</code><span class="search-alias">67009</span></td><td>67</td><td>三左衛門堀東の町・三左衛門堀西の町</td></tr>
    <tr><td>姫路市</td><td><code>671-01</code><span class="search-alias">67101</span></td><td>5</td><td>大塩町汐咲・的形町福泊</td></tr>
    <tr><td>姫路市</td><td><code>671-02</code><span class="search-alias">67102</span></td><td>40</td><td>御国野町西御着・飾東町夕陽ケ丘</td></tr>
    <tr><td>姫路市</td><td><code>671-11</code><span class="search-alias">67111</span></td><td>37</td><td>大津区勘兵衛町・大津区北天満町</td></tr>
    <tr><td>姫路市</td><td><code>671-12</code><span class="search-alias">67112</span></td><td>35</td><td>網干区大江島寺前町・網干区大江島古川町</td></tr>
    <tr><td>姫路市</td><td><code>671-21</code><span class="search-alias">67121</span></td><td>23</td><td>夢前町古知之庄・夢前町山之内</td></tr>
    <tr><td>姫路市</td><td><code>671-22</code><span class="search-alias">67122</span></td><td>25</td><td>北夢前台（１丁目１〜７７番地）・西夢前台</td></tr>
    <tr><td>姫路市</td><td><code>671-24</code><span class="search-alias">67124</span></td><td>13</td><td>安富町植木野・安富町三森</td></tr>
    <tr><td>姫路市</td><td><code>672-01</code><span class="search-alias">67201</span></td><td>3</td><td>家島町坊勢・家島町真浦</td></tr>
    <tr><td>姫路市</td><td><code>672-80</code><span class="search-alias">67280</span></td><td>80</td><td>飾磨区富士見ケ丘町・飾磨区英賀保駅前町</td></tr>
    <tr><td>姫路市</td><td><code>679-21</code><span class="search-alias">67921</span></td><td>28</td><td>山田町南山田・山田町北山田</td></tr>
    <tr><td>姫路市</td><td><code>679-42</code><span class="search-alias">67942</span></td><td>17</td><td>林田町下伊勢・林田町奥佐見</td></tr>
    <tr><td>尼崎市</td><td><code>660-00</code><span class="search-alias">66000</span></td><td>30</td><td>平左衛門町・大庄川田町</td></tr>
    <tr><td>尼崎市</td><td><code>660-08</code><span class="search-alias">66008</span></td><td>61</td><td>潮江（１丁目１番、５丁目１番）・東向島東之町</td></tr>
    <tr><td>尼崎市</td><td><code>661-00</code><span class="search-alias">66100</span></td><td>25</td><td>武庫之荘本町・南武庫之荘</td></tr>
    <tr><td>尼崎市</td><td><code>661-09</code><span class="search-alias">66109</span></td><td>25</td><td>潮江（その他）・弥生ケ丘町</td></tr>
    <tr><td>明石市</td><td><code>673-00</code><span class="search-alias">67300</span></td><td>45</td><td>藤江（中谷山）・藤江（中谷町）</td></tr>
    <tr><td>明石市</td><td><code>673-08</code><span class="search-alias">67308</span></td><td>46</td><td>朝霧山手町・松が丘北町</td></tr>
    <tr><td>明石市</td><td><code>674-00</code><span class="search-alias">67400</span></td><td>32</td><td>大久保町ゆりのき通・大久保町松陰山手</td></tr>
    <tr><td>西宮市</td><td><code>651-14</code><span class="search-alias">65114</span></td><td>10</td><td>山口町阪神流通センター・山口町上山口</td></tr>
    <tr><td>西宮市</td><td><code>662-00</code><span class="search-alias">66200</span></td><td>73</td><td>甲陽園日之出町・甲陽園目神山町</td></tr>
    <tr><td>西宮市</td><td><code>662-08</code><span class="search-alias">66208</span></td><td>58</td><td>上ケ原山手町・上ケ原五番町</td></tr>
    <tr><td>西宮市</td><td><code>662-09</code><span class="search-alias">66209</span></td><td>47</td><td>御茶家所町・上葭原町</td></tr>
    <tr><td>西宮市</td><td><code>663-80</code><span class="search-alias">66380</span></td><td>23</td><td>下大市西町・下大市東町</td></tr>
    <tr><td>西宮市</td><td><code>663-81</code><span class="search-alias">66381</span></td><td>57</td><td>甲子園口北町・甲子園網引町</td></tr>
    <tr><td>西宮市</td><td><code>663-82</code><span class="search-alias">66382</span></td><td>29</td><td>今津久寿川町・今津出在家町</td></tr>
    <tr><td>西宮市</td><td><code>669-11</code><span class="search-alias">66911</span></td><td>24</td><td>塩瀬町名塩（その他）・名塩ガーデン</td></tr>
    <tr><td>西宮市</td><td><code>669-12</code><span class="search-alias">66912</span></td><td>1</td><td>塩瀬町名塩（４２０５−１、５２０５、５３１３−２０、５３１３−３３、５３１３−３５番地）</td></tr>
    <tr><td>洲本市</td><td><code>656-00</code><span class="search-alias">65600</span></td><td>34</td><td>中川原町中川原・中川原町二ツ石</td></tr>
    <tr><td>洲本市</td><td><code>656-01</code><span class="search-alias">65601</span></td><td>2</td><td>鮎屋・納</td></tr>
    <tr><td>洲本市</td><td><code>656-13</code><span class="search-alias">65613</span></td><td>30</td><td>五色町鮎原三野畑・五色町鮎原鮎の郷</td></tr>
    <tr><td>洲本市</td><td><code>656-21</code><span class="search-alias">65621</span></td><td>6</td><td>安乎町山田原・安乎町平安浦</td></tr>
    <tr><td>洲本市</td><td><code>656-25</code><span class="search-alias">65625</span></td><td>6</td><td>由良町内田・由良町由良</td></tr>
    <tr><td>芦屋市</td><td><code>659-00</code><span class="search-alias">65900</span></td><td>61</td><td>打出小槌町・朝日ケ丘町</td></tr>
    <tr><td>伊丹市</td><td><code>563-08</code><span class="search-alias">56308</span></td><td>1</td><td>小阪田（食田）</td></tr>
    <tr><td>伊丹市</td><td><code>664-00</code><span class="search-alias">66400</span></td><td>26</td><td>瑞穂町・瑞ケ丘</td></tr>
    <tr><td>伊丹市</td><td><code>664-08</code><span class="search-alias">66408</span></td><td>50</td><td>小阪田（都賀元）・安堂寺町</td></tr>
    <tr><td>相生市</td><td><code>678-00</code><span class="search-alias">67800</span></td><td>42</td><td>若狭野町西後明・若狭野町下土井</td></tr>
    <tr><td>相生市</td><td><code>678-01</code><span class="search-alias">67801</span></td><td>1</td><td>相生（５１３３番地２〜５１８７番地、５３１６番地１〜５３１６番地１６７）</td></tr>
    <tr><td>豊岡市</td><td><code>668-00</code><span class="search-alias">66800</span></td><td>55</td><td>九日市上町・九日市中町</td></tr>
    <tr><td>豊岡市</td><td><code>668-02</code><span class="search-alias">66802</span></td><td>58</td><td>出石町口小野・出石町日野辺</td></tr>
    <tr><td>豊岡市</td><td><code>668-03</code><span class="search-alias">66803</span></td><td>42</td><td>但東町出合市場・但東町大河内</td></tr>
    <tr><td>豊岡市</td><td><code>668-08</code><span class="search-alias">66808</span></td><td>42</td><td>金剛寺・下鶴井</td></tr>
    <tr><td>豊岡市</td><td><code>669-53</code><span class="search-alias">66953</span></td><td>62</td><td>日高町久田谷・日高町観音寺</td></tr>
    <tr><td>豊岡市</td><td><code>669-61</code><span class="search-alias">66961</span></td><td>16</td><td>城崎町楽々浦・城崎町上山</td></tr>
    <tr><td>豊岡市</td><td><code>669-62</code><span class="search-alias">66962</span></td><td>20</td><td>竹野町田久日・竹野町鬼神谷</td></tr>
    <tr><td>豊岡市</td><td><code>669-63</code><span class="search-alias">66963</span></td><td>14</td><td>竹野町桑野本・竹野町川南谷</td></tr>
    <tr><td>加古川市</td><td><code>675-00</code><span class="search-alias">67500</span></td><td>59</td><td>東神吉町西井ノ口・加古川町寺家町</td></tr>
    <tr><td>加古川市</td><td><code>675-01</code><span class="search-alias">67501</span></td><td>27</td><td>別府町新野辺北町・平岡町つつじ野</td></tr>
    <tr><td>加古川市</td><td><code>675-03</code><span class="search-alias">67503</span></td><td>24</td><td>志方町西飯坂・志方町細工所</td></tr>
    <tr><td>加古川市</td><td><code>675-12</code><span class="search-alias">67512</span></td><td>26</td><td>上荘町井ノ口・平荘町一本松</td></tr>
    <tr><td>赤穂市</td><td><code>678-01</code><span class="search-alias">67801</span></td><td>12</td><td>北野中・南野中</td></tr>
    <tr><td>赤穂市</td><td><code>678-02</code><span class="search-alias">67802</span></td><td>53</td><td>西有年（湯の内）・加里屋中洲</td></tr>
    <tr><td>赤穂市</td><td><code>678-11</code><span class="search-alias">67811</span></td><td>6</td><td>西有年（その他）・有年楢原</td></tr>
    <tr><td>西脇市</td><td><code>677-00</code><span class="search-alias">67700</span></td><td>50</td><td>野村町茜が丘・高田井町</td></tr>
    <tr><td>西脇市</td><td><code>679-03</code><span class="search-alias">67903</span></td><td>14</td><td>黒田庄町津万井・黒田庄町田高</td></tr>
    <tr><td>宝塚市</td><td><code>665-00</code><span class="search-alias">66500</span></td><td>53</td><td>伊孑志（武庫山）・仁川うぐいす台</td></tr>
    <tr><td>宝塚市</td><td><code>665-08</code><span class="search-alias">66508</span></td><td>65</td><td>切畑（長尾山「その他」）・花屋敷つつじガ丘</td></tr>
    <tr><td>宝塚市</td><td><code>666-01</code><span class="search-alias">66601</span></td><td>2</td><td>切畑（長尾山１９−１４）・花屋敷緑ガ丘</td></tr>
    <tr><td>宝塚市</td><td><code>669-12</code><span class="search-alias">66912</span></td><td>10</td><td>切畑（長尾山１９−６４）・切畑（その他）</td></tr>
    <tr><td>三木市</td><td><code>673-04</code><span class="search-alias">67304</span></td><td>35</td><td>別所町朝日ケ丘・別所町下石野</td></tr>
    <tr><td>三木市</td><td><code>673-05</code><span class="search-alias">67305</span></td><td>21</td><td>志染町中自由が丘・志染町西自由が丘</td></tr>
    <tr><td>三木市</td><td><code>673-07</code><span class="search-alias">67307</span></td><td>30</td><td>口吉川町吉祥寺・口吉川町善祥寺</td></tr>
    <tr><td>三木市</td><td><code>673-11</code><span class="search-alias">67311</span></td><td>26</td><td>吉川町みなぎ台・吉川町上荒川</td></tr>
    <tr><td>三木市</td><td><code>673-12</code><span class="search-alias">67312</span></td><td>10</td><td>吉川町毘沙門・吉川町市野瀬</td></tr>
    <tr><td>高砂市</td><td><code>671-01</code><span class="search-alias">67101</span></td><td>3</td><td>北浜町牛谷・北浜町西浜</td></tr>
    <tr><td>高砂市</td><td><code>676-00</code><span class="search-alias">67600</span></td><td>67</td><td>高砂町次郎助町・高砂町南渡海町</td></tr>
    <tr><td>高砂市</td><td><code>676-08</code><span class="search-alias">67608</span></td><td>23</td><td>阿弥陀町阿弥陀（番地）・阿弥陀町魚橋</td></tr>
    <tr><td>川西市</td><td><code>665-08</code><span class="search-alias">66508</span></td><td>1</td><td>満願寺町</td></tr>
    <tr><td>川西市</td><td><code>666-00</code><span class="search-alias">66600</span></td><td>28</td><td>萩原台西（１、２丁目、３丁目１番〜２８２番）・花屋敷山手町</td></tr>
    <tr><td>川西市</td><td><code>666-01</code><span class="search-alias">66601</span></td><td>47</td><td>萩原台西（３丁目２８３番以上）・多田院多田所町</td></tr>
    <tr><td>小野市</td><td><code>675-13</code><span class="search-alias">67513</span></td><td>69</td><td>本町（その他）・青野ケ原町</td></tr>
    <tr><td>三田市</td><td><code>669-13</code><span class="search-alias">66913</span></td><td>44</td><td>つつじが丘南・つつじが丘北</td></tr>
    <tr><td>三田市</td><td><code>669-14</code><span class="search-alias">66914</span></td><td>14</td><td>市之瀬・下槻瀬</td></tr>
    <tr><td>三田市</td><td><code>669-15</code><span class="search-alias">66915</span></td><td>38</td><td>三田市の次に番地がくる場合・弥生が丘</td></tr>
    <tr><td>加西市</td><td><code>675-00</code><span class="search-alias">67500</span></td><td>1</td><td></td></tr>
    <tr><td>加西市</td><td><code>675-21</code><span class="search-alias">67521</span></td><td>9</td><td>桑原田町・下宮木町</td></tr>
    <tr><td>加西市</td><td><code>675-22</code><span class="search-alias">67522</span></td><td>17</td><td>戸田井町・琵琶甲町</td></tr>
    <tr><td>加西市</td><td><code>675-23</code><span class="search-alias">67523</span></td><td>33</td><td>北条町西高室・北条町東高室</td></tr>
    <tr><td>加西市</td><td><code>675-24</code><span class="search-alias">67524</span></td><td>34</td><td>上万願寺町・下万願寺町</td></tr>
    <tr><td>加西市</td><td><code>679-01</code><span class="search-alias">67901</span></td><td>9</td><td>青野原町・玉野町</td></tr>
    <tr><td>丹波篠山市</td><td><code>669-21</code><span class="search-alias">66921</span></td><td>34</td><td>今田町佐曽良新田・今田町今田新田</td></tr>
    <tr><td>丹波篠山市</td><td><code>669-22</code><span class="search-alias">66922</span></td><td>15</td><td>東古佐・味間新</td></tr>
    <tr><td>丹波篠山市</td><td><code>669-23</code><span class="search-alias">66923</span></td><td>53</td><td>北新町・山内町</td></tr>
    <tr><td>丹波篠山市</td><td><code>669-24</code><span class="search-alias">66924</span></td><td>47</td><td>真南条上・真南条下</td></tr>
    <tr><td>丹波篠山市</td><td><code>669-25</code><span class="search-alias">66925</span></td><td>29</td><td>小野奥谷・小野新</td></tr>
    <tr><td>丹波篠山市</td><td><code>669-26</code><span class="search-alias">66926</span></td><td>11</td><td>市野々・藤坂</td></tr>
    <tr><td>丹波篠山市</td><td><code>669-27</code><span class="search-alias">66927</span></td><td>27</td><td>西木之部・川北新田</td></tr>
    <tr><td>丹波篠山市</td><td><code>669-28</code><span class="search-alias">66928</span></td><td>17</td><td>荒子新田・北野新田</td></tr>
    <tr><td>養父市</td><td><code>667-00</code><span class="search-alias">66700</span></td><td>26</td><td>八鹿町今滝寺・八鹿町下小田</td></tr>
    <tr><td>養父市</td><td><code>667-01</code><span class="search-alias">66701</span></td><td>29</td><td>養父市場・鉄屋米地</td></tr>
    <tr><td>養父市</td><td><code>667-03</code><span class="search-alias">66703</span></td><td>16</td><td>大屋町大屋市場・大屋町おうみ</td></tr>
    <tr><td>養父市</td><td><code>667-04</code><span class="search-alias">66704</span></td><td>6</td><td>大屋町糸原・大屋町明延</td></tr>
    <tr><td>養父市</td><td><code>667-11</code><span class="search-alias">66711</span></td><td>22</td><td>万久里・小路頃</td></tr>
    <tr><td>丹波市</td><td><code>669-31</code><span class="search-alias">66931</span></td><td>43</td><td>山南町きらら通・山南町小野尻</td></tr>
    <tr><td>丹波市</td><td><code>669-33</code><span class="search-alias">66933</span></td><td>16</td><td>柏原町下小倉・柏原町大新屋</td></tr>
    <tr><td>丹波市</td><td><code>669-34</code><span class="search-alias">66934</span></td><td>17</td><td>春日町牛河内・春日町歌道谷</td></tr>
    <tr><td>丹波市</td><td><code>669-35</code><span class="search-alias">66935</span></td><td>8</td><td>氷上町稲畑・氷上町新郷</td></tr>
    <tr><td>丹波市</td><td><code>669-36</code><span class="search-alias">66936</span></td><td>30</td><td>氷上町上新庄・氷上町日比宇</td></tr>
    <tr><td>丹波市</td><td><code>669-38</code><span class="search-alias">66938</span></td><td>20</td><td>青垣町西芦田・青垣町奥塩久</td></tr>
    <tr><td>丹波市</td><td><code>669-41</code><span class="search-alias">66941</span></td><td>11</td><td>春日町小多利・春日町七日市</td></tr>
    <tr><td>丹波市</td><td><code>669-42</code><span class="search-alias">66942</span></td><td>12</td><td>春日町下三井庄・春日町上三井庄</td></tr>
    <tr><td>丹波市</td><td><code>669-43</code><span class="search-alias">66943</span></td><td>26</td><td>市島町上鴨阪・市島町下鴨阪</td></tr>
    <tr><td>南あわじ市</td><td><code>656-01</code><span class="search-alias">65601</span></td><td>11</td><td>倭文安住寺・倭文土井</td></tr>
    <tr><td>南あわじ市</td><td><code>656-03</code><span class="search-alias">65603</span></td><td>24</td><td>松帆宝明寺・松帆古津路</td></tr>
    <tr><td>南あわじ市</td><td><code>656-04</code><span class="search-alias">65604</span></td><td>45</td><td>志知佐礼尾・八木大久保</td></tr>
    <tr><td>南あわじ市</td><td><code>656-05</code><span class="search-alias">65605</span></td><td>23</td><td>北阿万新田（北、中）・北阿万伊賀野</td></tr>
    <tr><td>南あわじ市</td><td><code>656-06</code><span class="search-alias">65606</span></td><td>4</td><td>阿那賀志知川・阿那賀西路</td></tr>
    <tr><td>南あわじ市</td><td><code>656-09</code><span class="search-alias">65609</span></td><td>1</td><td>沼島</td></tr>
    <tr><td>朝来市</td><td><code>669-51</code><span class="search-alias">66951</span></td><td>26</td><td>山東町矢名瀬町・山東町楽音寺</td></tr>
    <tr><td>朝来市</td><td><code>669-52</code><span class="search-alias">66952</span></td><td>51</td><td>和田山町弥生が丘・和田山町枚田岡</td></tr>
    <tr><td>朝来市</td><td><code>679-33</code><span class="search-alias">67933</span></td><td>12</td><td>生野町口銀谷・生野町猪野々</td></tr>
    <tr><td>朝来市</td><td><code>679-34</code><span class="search-alias">67934</span></td><td>19</td><td>多々良木・伊由市場</td></tr>
    <tr><td>淡路市</td><td><code>656-15</code><span class="search-alias">65615</span></td><td>21</td><td>草香北・下河合</td></tr>
    <tr><td>淡路市</td><td><code>656-16</code><span class="search-alias">65616</span></td><td>6</td><td>生田田尻・生田大坪</td></tr>
    <tr><td>淡路市</td><td><code>656-17</code><span class="search-alias">65617</span></td><td>18</td><td>野島江崎（その他）・野島蟇浦</td></tr>
    <tr><td>淡路市</td><td><code>656-21</code><span class="search-alias">65621</span></td><td>17</td><td>塩田新島・志筑新浜</td></tr>
    <tr><td>淡路市</td><td><code>656-22</code><span class="search-alias">65622</span></td><td>9</td><td>佐野新島・津名の郷</td></tr>
    <tr><td>淡路市</td><td><code>656-23</code><span class="search-alias">65623</span></td><td>15</td><td>南鵜崎・久留麻</td></tr>
    <tr><td>淡路市</td><td><code>656-24</code><span class="search-alias">65624</span></td><td>2</td><td>野島江崎（１３、１４番地、１０番地の２、５）・岩屋</td></tr>
    <tr><td>宍粟市</td><td><code>671-25</code><span class="search-alias">67125</span></td><td>65</td><td>山崎町下牧谷・山崎町東下野</td></tr>
    <tr><td>宍粟市</td><td><code>671-32</code><span class="search-alias">67132</span></td><td>12</td><td>千種町岩野辺・千種町西河内</td></tr>
    <tr><td>宍粟市</td><td><code>671-41</code><span class="search-alias">67141</span></td><td>31</td><td>一宮町百千家満・一宮町三方町</td></tr>
    <tr><td>宍粟市</td><td><code>671-42</code><span class="search-alias">67142</span></td><td>18</td><td>波賀町日見谷・波賀町日ノ原</td></tr>
    <tr><td>加東市</td><td><code>673-13</code><span class="search-alias">67313</span></td><td>22</td><td>掎鹿谷・東垂水</td></tr>
    <tr><td>加東市</td><td><code>673-14</code><span class="search-alias">67314</span></td><td>43</td><td>ひろのが丘・下鴨川</td></tr>
    <tr><td>加東市</td><td><code>679-02</code><span class="search-alias">67902</span></td><td>13</td><td>滝野団地・多井田</td></tr>
    <tr><td>たつの市</td><td><code>671-13</code><span class="search-alias">67113</span></td><td>8</td><td>御津町中島・御津町釜屋</td></tr>
    <tr><td>たつの市</td><td><code>671-16</code><span class="search-alias">67116</span></td><td>18</td><td>揖保川町神戸北山・揖保川町金剛山</td></tr>
    <tr><td>たつの市</td><td><code>679-40</code><span class="search-alias">67940</span></td><td>22</td><td>揖西町芦原台・揖西町中垣内</td></tr>
    <tr><td>たつの市</td><td><code>679-41</code><span class="search-alias">67941</span></td><td>66</td><td>龍野町上霞城・龍野町中霞城</td></tr>
    <tr><td>たつの市</td><td><code>679-43</code><span class="search-alias">67943</span></td><td>27</td><td>新宮町段之上・新宮町中野庄</td></tr>
    <tr><td>たつの市</td><td><code>679-51</code><span class="search-alias">67951</span></td><td>10</td><td>新宮町下莇原・新宮町鍛冶屋</td></tr>
    <tr><td>川辺郡猪名川町</td><td><code>666-02</code><span class="search-alias">66602</span></td><td>40</td><td>つつじが丘・下阿古谷</td></tr>
    <tr><td>多可郡多可町</td><td><code>677-01</code><span class="search-alias">67701</span></td><td>13</td><td>八千代区下三原・八千代区中野間</td></tr>
    <tr><td>多可郡多可町</td><td><code>679-11</code><span class="search-alias">67911</span></td><td>22</td><td>中区東安田・中区鍛冶屋</td></tr>
    <tr><td>多可郡多可町</td><td><code>679-12</code><span class="search-alias">67912</span></td><td>10</td><td>加美区岩座神・加美区山野部</td></tr>
    <tr><td>多可郡多可町</td><td><code>679-13</code><span class="search-alias">67913</span></td><td>15</td><td>加美区観音寺・加美区山寄上</td></tr>
    <tr><td>加古郡稲美町</td><td><code>675-11</code><span class="search-alias">67511</span></td><td>19</td><td>中一色・下草谷</td></tr>
    <tr><td>加古郡播磨町</td><td><code>675-01</code><span class="search-alias">67501</span></td><td>21</td><td>上野添・北古田</td></tr>
    <tr><td>神崎郡市川町</td><td><code>679-23</code><span class="search-alias">67923</span></td><td>27</td><td>西田中・上牛尾</td></tr>
    <tr><td>神崎郡福崎町</td><td><code>679-22</code><span class="search-alias">67922</span></td><td>14</td><td>西田原・福崎新</td></tr>
    <tr><td>神崎郡神河町</td><td><code>679-24</code><span class="search-alias">67924</span></td><td>19</td><td>東柏尾・粟賀町</td></tr>
    <tr><td>神崎郡神河町</td><td><code>679-31</code><span class="search-alias">67931</span></td><td>16</td><td>高朝田・南小田</td></tr>
    <tr><td>揖保郡太子町</td><td><code>671-15</code><span class="search-alias">67115</span></td><td>34</td><td>下阿曽・上太田</td></tr>
    <tr><td>赤穂郡上郡町</td><td><code>678-12</code><span class="search-alias">67812</span></td><td>45</td><td>佐用谷・山野里</td></tr>
    <tr><td>佐用郡佐用町</td><td><code>679-51</code><span class="search-alias">67951</span></td><td>15</td><td>乃井野・上本郷</td></tr>
    <tr><td>佐用郡佐用町</td><td><code>679-52</code><span class="search-alias">67952</span></td><td>19</td><td>西下野・中三河</td></tr>
    <tr><td>佐用郡佐用町</td><td><code>679-53</code><span class="search-alias">67953</span></td><td>33</td><td>本位田・奥金近</td></tr>
    <tr><td>佐用郡佐用町</td><td><code>679-55</code><span class="search-alias">67955</span></td><td>19</td><td>大垣内・南中山</td></tr>
    <tr><td>佐用郡佐用町</td><td><code>679-56</code><span class="search-alias">67956</span></td><td>10</td><td>小赤松・上秋里</td></tr>
    <tr><td>美方郡香美町</td><td><code>667-13</code><span class="search-alias">66713</span></td><td>43</td><td>村岡区池ケ平・村岡区口大谷</td></tr>
    <tr><td>美方郡香美町</td><td><code>667-15</code><span class="search-alias">66715</span></td><td>19</td><td>小代区鍛治屋・小代区久須部</td></tr>
    <tr><td>美方郡香美町</td><td><code>669-64</code><span class="search-alias">66964</span></td><td>19</td><td>香住区西下岡・香住区本見塚</td></tr>
    <tr><td>美方郡香美町</td><td><code>669-65</code><span class="search-alias">66965</span></td><td>21</td><td>香住区一日市・香住区七日市</td></tr>
    <tr><td>美方郡香美町</td><td><code>669-66</code><span class="search-alias">66966</span></td><td>2</td><td>香住区余部・香住区鎧</td></tr>
    <tr><td>美方郡新温泉町</td><td><code>669-67</code><span class="search-alias">66967</span></td><td>30</td><td>竹田（後山、細見谷）・正法庵</td></tr>
    <tr><td>美方郡新温泉町</td><td><code>669-68</code><span class="search-alias">66968</span></td><td>18</td><td>竹田（その他）・中辻</td></tr>
    <tr><td>美方郡新温泉町</td><td><code>669-69</code><span class="search-alias">66969</span></td><td>10</td><td>石橋・鐘尾</td></tr>
  </tbody>
</table>
</div>

### 奈良県（39 个市区町村，93 个号段，1906 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>奈良市</td><td><code>630-00</code><span class="search-alias">63000</span></td><td>1</td><td></td></tr>
    <tr><td>奈良市</td><td><code>630-11</code><span class="search-alias">63011</span></td><td>14</td><td>中ノ川町（１０６〜３０５、４０５−３、６３８）・平清水町</td></tr>
    <tr><td>奈良市</td><td><code>630-12</code><span class="search-alias">63012</span></td><td>12</td><td>大慈仙町・興ヶ原町</td></tr>
    <tr><td>奈良市</td><td><code>630-21</code><span class="search-alias">63021</span></td><td>19</td><td>菩提山町（１７３〜２５７番地「鉢伏峠」）・田原春日野町</td></tr>
    <tr><td>奈良市</td><td><code>630-23</code><span class="search-alias">63023</span></td><td>6</td><td>月ヶ瀬桃香野・月ヶ瀬月瀬</td></tr>
    <tr><td>奈良市</td><td><code>630-80</code><span class="search-alias">63080</span></td><td>30</td><td>中町（５１１５〜５１４９、５１７１、５１８３、５１８６、５１９２〜５１９６、５１９８〜５２１２、５２２７〜５２２９、５２３９〜５２５７、５２６３、５２６９〜５２７１、５２７５、５２７６−４、５２７６−５、５２７７〜５２８０、５２８４〜５３１２、５３１４、５３１６〜５３２７、５３４６、５３４９、５３５１〜５３５２、５３５５〜５３６２、５３６４〜５４２４、５４２６、５４２９〜５４３０、５４４５、５４５５、５４６１、５４６３、５４７０、５４７２、５４７５、５４８２〜５５２９）・四条大路南町</td></tr>
    <tr><td>奈良市</td><td><code>630-81</code><span class="search-alias">63081</span></td><td>33</td><td>三条川西町・法蓮佐保山</td></tr>
    <tr><td>奈良市</td><td><code>630-82</code><span class="search-alias">63082</span></td><td>78</td><td>中ノ川町（その他）・西新在家号所町</td></tr>
    <tr><td>奈良市</td><td><code>630-83</code><span class="search-alias">63083</span></td><td>64</td><td>京終地方西側町・京終地方東側町</td></tr>
    <tr><td>奈良市</td><td><code>630-84</code><span class="search-alias">63084</span></td><td>28</td><td>菩提山町（その他）・北之庄西町</td></tr>
    <tr><td>奈良市</td><td><code>631-00</code><span class="search-alias">63100</span></td><td>53</td><td>中町（その他）・学園朝日元町</td></tr>
    <tr><td>奈良市</td><td><code>631-08</code><span class="search-alias">63108</span></td><td>34</td><td>西大寺野神町・西大寺新田町</td></tr>
    <tr><td>奈良市</td><td><code>632-01</code><span class="search-alias">63201</span></td><td>6</td><td>都祁馬場町・針ヶ別所町</td></tr>
    <tr><td>奈良市</td><td><code>632-02</code><span class="search-alias">63202</span></td><td>11</td><td>都祁こぶしが丘・都祁南之庄町</td></tr>
    <tr><td>大和高田市</td><td><code>635-00</code><span class="search-alias">63500</span></td><td>69</td><td>曽大根（番地）・日之出西本町</td></tr>
    <tr><td>大和郡山市</td><td><code>639-10</code><span class="search-alias">63910</span></td><td>47</td><td>額田部南町・額田部寺町</td></tr>
    <tr><td>大和郡山市</td><td><code>639-11</code><span class="search-alias">63911</span></td><td>62</td><td>伊豆七条町・西奈良口町</td></tr>
    <tr><td>天理市</td><td><code>632-00</code><span class="search-alias">63200</span></td><td>76</td><td>二階堂北菅田町・二階堂南菅田町</td></tr>
    <tr><td>天理市</td><td><code>632-01</code><span class="search-alias">63201</span></td><td>3</td><td>長滝町・山田町</td></tr>
    <tr><td>橿原市</td><td><code>634-00</code><span class="search-alias">63400</span></td><td>48</td><td>南妙法寺町・大久保町</td></tr>
    <tr><td>橿原市</td><td><code>634-08</code><span class="search-alias">63408</span></td><td>35</td><td>北妙法寺町・慈明寺町</td></tr>
    <tr><td>桜井市</td><td><code>633-00</code><span class="search-alias">63300</span></td><td>68</td><td>安倍木材団地・朝倉台西</td></tr>
    <tr><td>桜井市</td><td><code>633-01</code><span class="search-alias">63301</span></td><td>15</td><td>小夫嵩方・修理枝</td></tr>
    <tr><td>五條市</td><td><code>637-00</code><span class="search-alias">63700</span></td><td>66</td><td>阪合部新田町・大野新田町</td></tr>
    <tr><td>五條市</td><td><code>637-01</code><span class="search-alias">63701</span></td><td>12</td><td>西吉野町向加名生・西吉野町賀名生</td></tr>
    <tr><td>五條市</td><td><code>637-02</code><span class="search-alias">63702</span></td><td>17</td><td>西吉野町立川渡・西吉野町西日裏</td></tr>
    <tr><td>五條市</td><td><code>637-04</code><span class="search-alias">63704</span></td><td>17</td><td>大塔町中井傍示・大塔町飛養曽</td></tr>
    <tr><td>五條市</td><td><code>638-06</code><span class="search-alias">63806</span></td><td>14</td><td>西吉野町平沼田・西吉野町西新子</td></tr>
    <tr><td>御所市</td><td><code>639-22</code><span class="search-alias">63922</span></td><td>66</td><td>ＪＲ御所駅前通り・西久保本町</td></tr>
    <tr><td>御所市</td><td><code>639-23</code><span class="search-alias">63923</span></td><td>35</td><td>柳田町・極楽寺</td></tr>
    <tr><td>生駒市</td><td><code>630-01</code><span class="search-alias">63001</span></td><td>20</td><td>あすか野南・ひかりが丘</td></tr>
    <tr><td>生駒市</td><td><code>630-02</code><span class="search-alias">63002</span></td><td>50</td><td>東生駒月見町・生駒台北</td></tr>
    <tr><td>香芝市</td><td><code>639-02</code><span class="search-alias">63902</span></td><td>32</td><td>すみれ野・真美ケ丘</td></tr>
    <tr><td>葛城市</td><td><code>639-02</code><span class="search-alias">63902</span></td><td>6</td><td>今在家・新在家</td></tr>
    <tr><td>葛城市</td><td><code>639-21</code><span class="search-alias">63921</span></td><td>38</td><td>南花内・北道穂</td></tr>
    <tr><td>宇陀市</td><td><code>632-02</code><span class="search-alias">63202</span></td><td>7</td><td>室生上笠間・室生下笠間</td></tr>
    <tr><td>宇陀市</td><td><code>633-02</code><span class="search-alias">63302</span></td><td>44</td><td>榛原あかね台・榛原ひのき坂</td></tr>
    <tr><td>宇陀市</td><td><code>633-03</code><span class="search-alias">63303</span></td><td>7</td><td>室生三本松・室生砥取</td></tr>
    <tr><td>宇陀市</td><td><code>633-04</code><span class="search-alias">63304</span></td><td>5</td><td>室生田口元上田口・室生田口元角川</td></tr>
    <tr><td>宇陀市</td><td><code>633-21</code><span class="search-alias">63321</span></td><td>56</td><td>大宇陀小出口・大宇陀白鳥居</td></tr>
    <tr><td>宇陀市</td><td><code>633-22</code><span class="search-alias">63322</span></td><td>17</td><td>菟田野上芳野・菟田野古市場</td></tr>
    <tr><td>山辺郡山添村</td><td><code>630-00</code><span class="search-alias">63000</span></td><td>1</td><td></td></tr>
    <tr><td>山辺郡山添村</td><td><code>630-22</code><span class="search-alias">63022</span></td><td>16</td><td>三ケ谷・岩屋</td></tr>
    <tr><td>山辺郡山添村</td><td><code>630-23</code><span class="search-alias">63023</span></td><td>13</td><td>中之庄・西波多</td></tr>
    <tr><td>生駒郡平群町</td><td><code>636-00</code><span class="search-alias">63600</span></td><td>1</td><td></td></tr>
    <tr><td>生駒郡平群町</td><td><code>636-09</code><span class="search-alias">63609</span></td><td>30</td><td>北信貴ケ丘・初香台</td></tr>
    <tr><td>生駒郡三郷町</td><td><code>636-00</code><span class="search-alias">63600</span></td><td>1</td><td></td></tr>
    <tr><td>生駒郡三郷町</td><td><code>636-08</code><span class="search-alias">63608</span></td><td>18</td><td>美松ケ丘東・東信貴ケ丘</td></tr>
    <tr><td>生駒郡斑鳩町</td><td><code>636-01</code><span class="search-alias">63601</span></td><td>28</td><td>法隆寺山内・法隆寺北</td></tr>
    <tr><td>生駒郡安堵町</td><td><code>639-10</code><span class="search-alias">63910</span></td><td>6</td><td>かしの木台・東安堵</td></tr>
    <tr><td>生駒郡安堵町</td><td><code>639-11</code><span class="search-alias">63911</span></td><td>1</td><td></td></tr>
    <tr><td>磯城郡川西町</td><td><code>636-02</code><span class="search-alias">63602</span></td><td>6</td><td>保田・下永</td></tr>
    <tr><td>磯城郡川西町</td><td><code>636-03</code><span class="search-alias">63603</span></td><td>1</td><td></td></tr>
    <tr><td>磯城郡三宅町</td><td><code>636-02</code><span class="search-alias">63602</span></td><td>7</td><td>上但馬・屏風</td></tr>
    <tr><td>磯城郡三宅町</td><td><code>636-03</code><span class="search-alias">63603</span></td><td>1</td><td></td></tr>
    <tr><td>磯城郡田原本町</td><td><code>636-02</code><span class="search-alias">63602</span></td><td>21</td><td>為川北方・為川南方</td></tr>
    <tr><td>磯城郡田原本町</td><td><code>636-03</code><span class="search-alias">63603</span></td><td>45</td><td>金剛寺・根太口</td></tr>
    <tr><td>宇陀郡曽爾村</td><td><code>633-12</code><span class="search-alias">63312</span></td><td>10</td><td>伊賀見・太良路</td></tr>
    <tr><td>宇陀郡御杖村</td><td><code>633-13</code><span class="search-alias">63313</span></td><td>5</td><td>土屋原・菅野</td></tr>
    <tr><td>高市郡高取町</td><td><code>635-01</code><span class="search-alias">63501</span></td><td>25</td><td>田井庄・観覚寺</td></tr>
    <tr><td>高市郡明日香村</td><td><code>634-01</code><span class="search-alias">63401</span></td><td>35</td><td>阿部山・地ノ窪</td></tr>
    <tr><td>北葛城郡上牧町</td><td><code>639-02</code><span class="search-alias">63902</span></td><td>15</td><td>ささゆり台・中筋出作</td></tr>
    <tr><td>北葛城郡王寺町</td><td><code>636-00</code><span class="search-alias">63600</span></td><td>12</td><td>南元町・久度</td></tr>
    <tr><td>北葛城郡広陵町</td><td><code>635-00</code><span class="search-alias">63500</span></td><td>1</td><td></td></tr>
    <tr><td>北葛城郡広陵町</td><td><code>635-08</code><span class="search-alias">63508</span></td><td>23</td><td>みささぎ台・弁財天</td></tr>
    <tr><td>北葛城郡河合町</td><td><code>636-00</code><span class="search-alias">63600</span></td><td>19</td><td>彩りの杜・久美ケ丘</td></tr>
    <tr><td>吉野郡吉野町</td><td><code>639-31</code><span class="search-alias">63931</span></td><td>17</td><td>河原屋・津風呂</td></tr>
    <tr><td>吉野郡吉野町</td><td><code>639-33</code><span class="search-alias">63933</span></td><td>5</td><td>三茶屋・色生</td></tr>
    <tr><td>吉野郡吉野町</td><td><code>639-34</code><span class="search-alias">63934</span></td><td>13</td><td>南大野・南国栖</td></tr>
    <tr><td>吉野郡大淀町</td><td><code>638-00</code><span class="search-alias">63800</span></td><td>1</td><td></td></tr>
    <tr><td>吉野郡大淀町</td><td><code>638-08</code><span class="search-alias">63808</span></td><td>15</td><td>佐名伝・桧垣本</td></tr>
    <tr><td>吉野郡大淀町</td><td><code>639-31</code><span class="search-alias">63931</span></td><td>8</td><td>北六田・比曽</td></tr>
    <tr><td>吉野郡下市町</td><td><code>638-00</code><span class="search-alias">63800</span></td><td>25</td><td>梨子堂・阿知賀</td></tr>
    <tr><td>吉野郡黒滝村</td><td><code>638-02</code><span class="search-alias">63802</span></td><td>13</td><td>粟飯谷・御吉野</td></tr>
    <tr><td>吉野郡天川村</td><td><code>638-03</code><span class="search-alias">63803</span></td><td>13</td><td>南日裏・北小原</td></tr>
    <tr><td>吉野郡天川村</td><td><code>638-04</code><span class="search-alias">63804</span></td><td>1</td><td>洞川</td></tr>
    <tr><td>吉野郡天川村</td><td><code>638-05</code><span class="search-alias">63805</span></td><td>10</td><td>籠山・塩野</td></tr>
    <tr><td>吉野郡野迫川村</td><td><code>637-04</code><span class="search-alias">63704</span></td><td>5</td><td>柞原・今井</td></tr>
    <tr><td>吉野郡野迫川村</td><td><code>648-03</code><span class="search-alias">64803</span></td><td>10</td><td>弓手原・中津川</td></tr>
    <tr><td>吉野郡十津川村</td><td><code>637-11</code><span class="search-alias">63711</span></td><td>8</td><td>沼田原・宇宮原</td></tr>
    <tr><td>吉野郡十津川村</td><td><code>637-12</code><span class="search-alias">63712</span></td><td>12</td><td>五百瀬・池穴</td></tr>
    <tr><td>吉野郡十津川村</td><td><code>637-13</code><span class="search-alias">63713</span></td><td>6</td><td>湯之原・小森</td></tr>
    <tr><td>吉野郡十津川村</td><td><code>637-14</code><span class="search-alias">63714</span></td><td>6</td><td>込之上・山手谷</td></tr>
    <tr><td>吉野郡十津川村</td><td><code>637-15</code><span class="search-alias">63715</span></td><td>10</td><td>那知合・谷垣内</td></tr>
    <tr><td>吉野郡十津川村</td><td><code>637-16</code><span class="search-alias">63716</span></td><td>8</td><td>玉垣内・小坪瀬</td></tr>
    <tr><td>吉野郡十津川村</td><td><code>647-12</code><span class="search-alias">64712</span></td><td>1</td><td>竹筒</td></tr>
    <tr><td>吉野郡十津川村</td><td><code>647-15</code><span class="search-alias">64715</span></td><td>4</td><td>上葛川・玉置川</td></tr>
    <tr><td>吉野郡下北山村</td><td><code>639-38</code><span class="search-alias">63938</span></td><td>10</td><td>上池原・下池原</td></tr>
    <tr><td>吉野郡上北山村</td><td><code>639-37</code><span class="search-alias">63937</span></td><td>6</td><td>東ノ川・白川</td></tr>
    <tr><td>吉野郡川上村</td><td><code>639-35</code><span class="search-alias">63935</span></td><td>12</td><td>井戸（その他）・高原土場</td></tr>
    <tr><td>吉野郡川上村</td><td><code>639-36</code><span class="search-alias">63936</span></td><td>15</td><td>井戸（ネジ畑）・伯母谷</td></tr>
    <tr><td>吉野郡東吉野村</td><td><code>633-23</code><span class="search-alias">63323</span></td><td>8</td><td>伊豆尾・萩原</td></tr>
    <tr><td>吉野郡東吉野村</td><td><code>633-24</code><span class="search-alias">63324</span></td><td>12</td><td>大豆生・小栗栖</td></tr>
  </tbody>
</table>
</div>

### 和歌山県（30 个市区町村，94 个号段，1600 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>和歌山市</td><td><code>640-00</code><span class="search-alias">64000</span></td><td>1</td><td></td></tr>
    <tr><td>和歌山市</td><td><code>640-01</code><span class="search-alias">64001</span></td><td>8</td><td>つつじが丘・磯の浦</td></tr>
    <tr><td>和歌山市</td><td><code>640-03</code><span class="search-alias">64003</span></td><td>32</td><td>伊太祈曽・奥須佐</td></tr>
    <tr><td>和歌山市</td><td><code>640-80</code><span class="search-alias">64080</span></td><td>69</td><td>中ノ店南ノ丁・鷺ノ森西ノ丁</td></tr>
    <tr><td>和歌山市</td><td><code>640-81</code><span class="search-alias">64081</span></td><td>50</td><td>三木町中ノ丁・三木町南ノ丁</td></tr>
    <tr><td>和歌山市</td><td><code>640-82</code><span class="search-alias">64082</span></td><td>80</td><td>有田屋町南ノ丁・雑賀屋町東ノ丁</td></tr>
    <tr><td>和歌山市</td><td><code>640-83</code><span class="search-alias">64083</span></td><td>77</td><td>畑屋敷円福院西ノ丁・畑屋敷円福院東ノ丁</td></tr>
    <tr><td>和歌山市</td><td><code>640-84</code><span class="search-alias">64084</span></td><td>37</td><td>島橋西ノ丁・島橋東ノ丁</td></tr>
    <tr><td>和歌山市</td><td><code>641-00</code><span class="search-alias">64100</span></td><td>37</td><td>堀止南ノ丁・東小二里町</td></tr>
    <tr><td>和歌山市</td><td><code>649-62</code><span class="search-alias">64962</span></td><td>9</td><td>上三毛・大垣内</td></tr>
    <tr><td>和歌山市</td><td><code>649-63</code><span class="search-alias">64963</span></td><td>31</td><td>和佐関戸・中筋日延</td></tr>
    <tr><td>海南市</td><td><code>640-04</code><span class="search-alias">64004</span></td><td>7</td><td>下津野・原野</td></tr>
    <tr><td>海南市</td><td><code>640-11</code><span class="search-alias">64011</span></td><td>12</td><td>野上新・次ケ谷</td></tr>
    <tr><td>海南市</td><td><code>642-00</code><span class="search-alias">64200</span></td><td>28</td><td>北赤坂・山崎町</td></tr>
    <tr><td>海南市</td><td><code>649-01</code><span class="search-alias">64901</span></td><td>26</td><td>下津町百垣内・下津町小松原</td></tr>
    <tr><td>橋本市</td><td><code>648-00</code><span class="search-alias">64800</span></td><td>66</td><td>隅田町上兵庫・隅田町下兵庫</td></tr>
    <tr><td>橋本市</td><td><code>649-72</code><span class="search-alias">64972</span></td><td>13</td><td>高野口町名古曽・高野口町嵯峨谷</td></tr>
    <tr><td>有田市</td><td><code>649-03</code><span class="search-alias">64903</span></td><td>15</td><td>初島町浜・初島町里</td></tr>
    <tr><td>有田市</td><td><code>649-04</code><span class="search-alias">64904</span></td><td>9</td><td>宮原町滝川原・宮原町新町</td></tr>
    <tr><td>御坊市</td><td><code>644-00</code><span class="search-alias">64400</span></td><td>20</td><td>塩屋町南塩屋・湯川町小松原</td></tr>
    <tr><td>御坊市</td><td><code>649-13</code><span class="search-alias">64913</span></td><td>2</td><td>藤田町吉田・藤田町藤井</td></tr>
    <tr><td>田辺市</td><td><code>645-03</code><span class="search-alias">64503</span></td><td>3</td><td>龍神村甲斐ノ川・龍神村小家</td></tr>
    <tr><td>田辺市</td><td><code>645-04</code><span class="search-alias">64504</span></td><td>7</td><td>龍神村丹生ノ川・龍神村安井</td></tr>
    <tr><td>田辺市</td><td><code>645-05</code><span class="search-alias">64505</span></td><td>5</td><td>龍神村広井原・龍神村小又川</td></tr>
    <tr><td>田辺市</td><td><code>646-00</code><span class="search-alias">64600</span></td><td>48</td><td>たきない町・あけぼの</td></tr>
    <tr><td>田辺市</td><td><code>646-01</code><span class="search-alias">64601</span></td><td>2</td><td>秋津川・上芳養</td></tr>
    <tr><td>田辺市</td><td><code>646-02</code><span class="search-alias">64602</span></td><td>7</td><td>城山台・中三栖</td></tr>
    <tr><td>田辺市</td><td><code>646-11</code><span class="search-alias">64611</span></td><td>1</td><td>鮎川</td></tr>
    <tr><td>田辺市</td><td><code>646-12</code><span class="search-alias">64612</span></td><td>4</td><td>下川下・下川上</td></tr>
    <tr><td>田辺市</td><td><code>646-13</code><span class="search-alias">64613</span></td><td>15</td><td>東伏菟野・谷野口</td></tr>
    <tr><td>田辺市</td><td><code>646-14</code><span class="search-alias">64614</span></td><td>19</td><td>中辺路町大内川・中辺路町小松原</td></tr>
    <tr><td>田辺市</td><td><code>647-17</code><span class="search-alias">64717</span></td><td>31</td><td>本宮町上切原・本宮町皆瀬川</td></tr>
    <tr><td>新宮市</td><td><code>647-00</code><span class="search-alias">64700</span></td><td>44</td><td>別当屋敷町・田鶴原町</td></tr>
    <tr><td>新宮市</td><td><code>647-11</code><span class="search-alias">64711</span></td><td>3</td><td>南檜杖（土ノ河）・高田</td></tr>
    <tr><td>新宮市</td><td><code>647-12</code><span class="search-alias">64712</span></td><td>21</td><td>熊野川町能城山本・熊野川町玉置口</td></tr>
    <tr><td>紀の川市</td><td><code>640-04</code><span class="search-alias">64004</span></td><td>16</td><td>貴志川町岸小野・貴志川町上野山</td></tr>
    <tr><td>紀の川市</td><td><code>640-13</code><span class="search-alias">64013</span></td><td>3</td><td>桃山町中畑・桃山町垣内</td></tr>
    <tr><td>紀の川市</td><td><code>649-61</code><span class="search-alias">64961</span></td><td>14</td><td>竹房（４５１番地以上）・桃山町段新田</td></tr>
    <tr><td>紀の川市</td><td><code>649-64</code><span class="search-alias">64964</span></td><td>38</td><td>竹房（４５０番地以下）・田中馬場</td></tr>
    <tr><td>紀の川市</td><td><code>649-65</code><span class="search-alias">64965</span></td><td>31</td><td>上丹生谷・下丹生谷</td></tr>
    <tr><td>紀の川市</td><td><code>649-66</code><span class="search-alias">64966</span></td><td>17</td><td>名手西野・麻生津中</td></tr>
    <tr><td>岩出市</td><td><code>649-62</code><span class="search-alias">64962</span></td><td>47</td><td>新田広芝・西安上</td></tr>
    <tr><td>海草郡紀美野町</td><td><code>640-11</code><span class="search-alias">64011</span></td><td>12</td><td>下佐々・奥佐々</td></tr>
    <tr><td>海草郡紀美野町</td><td><code>640-12</code><span class="search-alias">64012</span></td><td>29</td><td>神野市場・花野原</td></tr>
    <tr><td>海草郡紀美野町</td><td><code>640-13</code><span class="search-alias">64013</span></td><td>10</td><td>円明寺・松ケ峯</td></tr>
    <tr><td>海草郡紀美野町</td><td><code>640-14</code><span class="search-alias">64014</span></td><td>6</td><td>毛原宮・毛原中</td></tr>
    <tr><td>伊都郡かつらぎ町</td><td><code>640-14</code><span class="search-alias">64014</span></td><td>1</td><td>新城</td></tr>
    <tr><td>伊都郡かつらぎ町</td><td><code>643-06</code><span class="search-alias">64306</span></td><td>4</td><td>花園池ノ窪・花園北寺</td></tr>
    <tr><td>伊都郡かつらぎ町</td><td><code>648-02</code><span class="search-alias">64802</span></td><td>2</td><td>花園中南・花園久木</td></tr>
    <tr><td>伊都郡かつらぎ町</td><td><code>649-71</code><span class="search-alias">64971</span></td><td>43</td><td>笠田中・丁ノ町</td></tr>
    <tr><td>伊都郡九度山町</td><td><code>648-01</code><span class="search-alias">64801</span></td><td>14</td><td>慈尊院・丹生川</td></tr>
    <tr><td>伊都郡高野町</td><td><code>648-01</code><span class="search-alias">64801</span></td><td>1</td><td>西郷（その他）</td></tr>
    <tr><td>伊都郡高野町</td><td><code>648-02</code><span class="search-alias">64802</span></td><td>15</td><td>西郷（神谷）・杖ケ薮</td></tr>
    <tr><td>伊都郡高野町</td><td><code>648-04</code><span class="search-alias">64804</span></td><td>5</td><td>東富貴・西富貴</td></tr>
    <tr><td>有田郡湯浅町</td><td><code>643-00</code><span class="search-alias">64300</span></td><td>8</td><td>青木・山田</td></tr>
    <tr><td>有田郡広川町</td><td><code>643-00</code><span class="search-alias">64300</span></td><td>17</td><td>上中野・上津木</td></tr>
    <tr><td>有田郡有田川町</td><td><code>643-00</code><span class="search-alias">64300</span></td><td>11</td><td>下津野・明王寺</td></tr>
    <tr><td>有田郡有田川町</td><td><code>643-01</code><span class="search-alias">64301</span></td><td>35</td><td>彦ケ瀬・中井原</td></tr>
    <tr><td>有田郡有田川町</td><td><code>643-03</code><span class="search-alias">64303</span></td><td>10</td><td>北野川・岩野河</td></tr>
    <tr><td>有田郡有田川町</td><td><code>643-05</code><span class="search-alias">64305</span></td><td>15</td><td>久野原・下湯川</td></tr>
    <tr><td>有田郡有田川町</td><td><code>643-06</code><span class="search-alias">64306</span></td><td>5</td><td>杉野原・押手</td></tr>
    <tr><td>有田郡有田川町</td><td><code>643-08</code><span class="search-alias">64308</span></td><td>19</td><td>西丹生図・東丹生図</td></tr>
    <tr><td>日高郡美浜町</td><td><code>644-00</code><span class="search-alias">64400</span></td><td>6</td><td>浜ノ瀬・吉原</td></tr>
    <tr><td>日高郡日高町</td><td><code>649-12</code><span class="search-alias">64912</span></td><td>16</td><td>津久野・萩原</td></tr>
    <tr><td>日高郡由良町</td><td><code>649-11</code><span class="search-alias">64911</span></td><td>15</td><td>三尾川・戸津井</td></tr>
    <tr><td>日高郡印南町</td><td><code>644-02</code><span class="search-alias">64402</span></td><td>10</td><td>田ノ垣内・西神ノ川</td></tr>
    <tr><td>日高郡印南町</td><td><code>649-15</code><span class="search-alias">64915</span></td><td>16</td><td>西ノ地・宮ノ前</td></tr>
    <tr><td>日高郡みなべ町</td><td><code>645-00</code><span class="search-alias">64500</span></td><td>19</td><td>東本庄・熊瀬川</td></tr>
    <tr><td>日高郡みなべ町</td><td><code>645-02</code><span class="search-alias">64502</span></td><td>8</td><td>東神野川・島之瀬</td></tr>
    <tr><td>日高郡日高川町</td><td><code>644-11</code><span class="search-alias">64411</span></td><td>18</td><td>三十井川・高津尾川</td></tr>
    <tr><td>日高郡日高川町</td><td><code>644-12</code><span class="search-alias">64412</span></td><td>12</td><td>上初湯川・上越方</td></tr>
    <tr><td>日高郡日高川町</td><td><code>645-05</code><span class="search-alias">64505</span></td><td>1</td><td>寒川（小川）</td></tr>
    <tr><td>日高郡日高川町</td><td><code>649-13</code><span class="search-alias">64913</span></td><td>14</td><td>中津川・三百瀬</td></tr>
    <tr><td>日高郡日高川町</td><td><code>649-14</code><span class="search-alias">64914</span></td><td>4</td><td>山野・和佐</td></tr>
    <tr><td>西牟婁郡白浜町</td><td><code>646-03</code><span class="search-alias">64603</span></td><td>9</td><td>竹垣内・市鹿野</td></tr>
    <tr><td>西牟婁郡白浜町</td><td><code>649-22</code><span class="search-alias">64922</span></td><td>3</td><td>白浜町の次に番地がくる場合・堅田</td></tr>
    <tr><td>西牟婁郡白浜町</td><td><code>649-23</code><span class="search-alias">64923</span></td><td>10</td><td>十九渕・内ノ川</td></tr>
    <tr><td>西牟婁郡白浜町</td><td><code>649-25</code><span class="search-alias">64925</span></td><td>15</td><td>宇津木・田野井</td></tr>
    <tr><td>西牟婁郡上富田町</td><td><code>649-21</code><span class="search-alias">64921</span></td><td>9</td><td>南紀の台・市ノ瀬</td></tr>
    <tr><td>西牟婁郡すさみ町</td><td><code>649-26</code><span class="search-alias">64926</span></td><td>9</td><td>周参見・太間川</td></tr>
    <tr><td>西牟婁郡すさみ町</td><td><code>649-31</code><span class="search-alias">64931</span></td><td>15</td><td>佐本西栗垣内・佐本東栗垣内</td></tr>
    <tr><td>東牟婁郡那智勝浦町</td><td><code>649-51</code><span class="search-alias">64951</span></td><td>15</td><td>市屋（その他）・西中野川</td></tr>
    <tr><td>東牟婁郡那智勝浦町</td><td><code>649-53</code><span class="search-alias">64953</span></td><td>18</td><td>市屋（大浦、１０５４−９）・狗子ノ川</td></tr>
    <tr><td>東牟婁郡那智勝浦町</td><td><code>649-54</code><span class="search-alias">64954</span></td><td>10</td><td>熊瀬川・田垣内</td></tr>
    <tr><td>東牟婁郡太地町</td><td><code>649-51</code><span class="search-alias">64951</span></td><td>3</td><td>太地（その他）・森浦</td></tr>
    <tr><td>東牟婁郡太地町</td><td><code>649-53</code><span class="search-alias">64953</span></td><td>1</td><td>太地</td></tr>
    <tr><td>東牟婁郡古座川町</td><td><code>649-41</code><span class="search-alias">64941</span></td><td>7</td><td>宇津木・池野山</td></tr>
    <tr><td>東牟婁郡古座川町</td><td><code>649-42</code><span class="search-alias">64942</span></td><td>20</td><td>立合川・小森川</td></tr>
    <tr><td>東牟婁郡古座川町</td><td><code>649-44</code><span class="search-alias">64944</span></td><td>9</td><td>添野川・三尾川</td></tr>
    <tr><td>東牟婁郡古座川町</td><td><code>649-45</code><span class="search-alias">64945</span></td><td>5</td><td>成川・松根</td></tr>
    <tr><td>東牟婁郡北山村</td><td><code>647-16</code><span class="search-alias">64716</span></td><td>6</td><td>下尾井・七色</td></tr>
    <tr><td>東牟婁郡串本町</td><td><code>649-35</code><span class="search-alias">64935</span></td><td>17</td><td>サンゴ台・鬮野川</td></tr>
    <tr><td>東牟婁郡串本町</td><td><code>649-36</code><span class="search-alias">64936</span></td><td>3</td><td>須江・大島</td></tr>
    <tr><td>東牟婁郡串本町</td><td><code>649-41</code><span class="search-alias">64941</span></td><td>13</td><td>神野川・上田原</td></tr>
  </tbody>
</table>
</div>

### 鳥取県（19 个市区町村，59 个号段，1392 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>鳥取市</td><td><code>680-00</code><span class="search-alias">68000</span></td><td>47</td><td>大工町頭・庖丁人町</td></tr>
    <tr><td>鳥取市</td><td><code>680-01</code><span class="search-alias">68001</span></td><td>18</td><td>国府町三代寺・国府町法花寺</td></tr>
    <tr><td>鳥取市</td><td><code>680-02</code><span class="search-alias">68002</span></td><td>20</td><td>国府町下木原・国府町中河原</td></tr>
    <tr><td>鳥取市</td><td><code>680-08</code><span class="search-alias">68008</span></td><td>41</td><td>永楽温泉町・末広温泉町</td></tr>
    <tr><td>鳥取市</td><td><code>680-09</code><span class="search-alias">68009</span></td><td>30</td><td>湖山町西・賀露町西</td></tr>
    <tr><td>鳥取市</td><td><code>680-11</code><span class="search-alias">68011</span></td><td>30</td><td>西円通寺・西今在家</td></tr>
    <tr><td>鳥取市</td><td><code>680-12</code><span class="search-alias">68012</span></td><td>34</td><td>河原町西円通寺・河原町袋河原</td></tr>
    <tr><td>鳥取市</td><td><code>680-14</code><span class="search-alias">68014</span></td><td>29</td><td>吉岡温泉町・三山口</td></tr>
    <tr><td>鳥取市</td><td><code>680-80</code><span class="search-alias">68080</span></td><td>7</td><td>福部町久志羅（上野）・福部町左近（上野）</td></tr>
    <tr><td>鳥取市</td><td><code>689-01</code><span class="search-alias">68901</span></td><td>13</td><td>福部町久志羅（その他）・福部町左近（その他）</td></tr>
    <tr><td>鳥取市</td><td><code>689-02</code><span class="search-alias">68902</span></td><td>20</td><td>気高町下光元・気高町下坂本</td></tr>
    <tr><td>鳥取市</td><td><code>689-03</code><span class="search-alias">68903</span></td><td>16</td><td>気高町八束水・気高町勝見</td></tr>
    <tr><td>鳥取市</td><td><code>689-04</code><span class="search-alias">68904</span></td><td>14</td><td>鹿野町乙亥正・鹿野町小別所</td></tr>
    <tr><td>鳥取市</td><td><code>689-05</code><span class="search-alias">68905</span></td><td>26</td><td>青谷町八葉寺・青谷町北河原</td></tr>
    <tr><td>鳥取市</td><td><code>689-11</code><span class="search-alias">68911</span></td><td>20</td><td>若葉台北・若葉台南</td></tr>
    <tr><td>鳥取市</td><td><code>689-12</code><span class="search-alias">68912</span></td><td>15</td><td>用瀬町旭ケ丘・用瀬町古用瀬</td></tr>
    <tr><td>鳥取市</td><td><code>689-13</code><span class="search-alias">68913</span></td><td>19</td><td>佐治町加瀬木・佐治町つく谷</td></tr>
    <tr><td>米子市</td><td><code>683-00</code><span class="search-alias">68300</span></td><td>50</td><td>観音寺新町・法勝寺町</td></tr>
    <tr><td>米子市</td><td><code>683-01</code><span class="search-alias">68301</span></td><td>5</td><td>大篠津町・和田町</td></tr>
    <tr><td>米子市</td><td><code>683-02</code><span class="search-alias">68302</span></td><td>7</td><td>上安曇・下安曇</td></tr>
    <tr><td>米子市</td><td><code>683-08</code><span class="search-alias">68308</span></td><td>34</td><td>日ノ出町・西倉吉町</td></tr>
    <tr><td>米子市</td><td><code>689-34</code><span class="search-alias">68934</span></td><td>16</td><td>淀江町西尾原・淀江町中西尾</td></tr>
    <tr><td>米子市</td><td><code>689-35</code><span class="search-alias">68935</span></td><td>24</td><td>みのり町・流通町</td></tr>
    <tr><td>倉吉市</td><td><code>682-00</code><span class="search-alias">68200</span></td><td>31</td><td>海田東町・海田西町</td></tr>
    <tr><td>倉吉市</td><td><code>682-04</code><span class="search-alias">68204</span></td><td>14</td><td>関金町松河原・関金町泰久寺</td></tr>
    <tr><td>倉吉市</td><td><code>682-06</code><span class="search-alias">68206</span></td><td>27</td><td>下福田・上大立</td></tr>
    <tr><td>倉吉市</td><td><code>682-08</code><span class="search-alias">68208</span></td><td>60</td><td>駄経寺町・みどり町</td></tr>
    <tr><td>倉吉市</td><td><code>682-09</code><span class="search-alias">68209</span></td><td>32</td><td>西福守町・秋喜西町</td></tr>
    <tr><td>境港市</td><td><code>684-00</code><span class="search-alias">68400</span></td><td>49</td><td>西工業団地・中海干拓地</td></tr>
    <tr><td>岩美郡岩美町</td><td><code>681-00</code><span class="search-alias">68100</span></td><td>41</td><td>小羽尾・田河内</td></tr>
    <tr><td>八頭郡若桜町</td><td><code>680-07</code><span class="search-alias">68007</span></td><td>26</td><td>茗荷谷・来見野</td></tr>
    <tr><td>八頭郡智頭町</td><td><code>689-14</code><span class="search-alias">68914</span></td><td>43</td><td>東宇塚・真鹿野</td></tr>
    <tr><td>八頭郡八頭町</td><td><code>680-03</code><span class="search-alias">68003</span></td><td>13</td><td>覚王寺・下津黒</td></tr>
    <tr><td>八頭郡八頭町</td><td><code>680-04</code><span class="search-alias">68004</span></td><td>49</td><td>石田百井・土師百井</td></tr>
    <tr><td>八頭郡八頭町</td><td><code>680-05</code><span class="search-alias">68005</span></td><td>19</td><td>三山口・日下部</td></tr>
    <tr><td>八頭郡八頭町</td><td><code>680-06</code><span class="search-alias">68006</span></td><td>11</td><td>志谷・重枝</td></tr>
    <tr><td>東伯郡三朝町</td><td><code>682-01</code><span class="search-alias">68201</span></td><td>36</td><td>西小鹿・小河内</td></tr>
    <tr><td>東伯郡三朝町</td><td><code>682-03</code><span class="search-alias">68203</span></td><td>12</td><td>上西谷・曹源寺</td></tr>
    <tr><td>東伯郡湯梨浜町</td><td><code>682-07</code><span class="search-alias">68207</span></td><td>14</td><td>はわい温泉・はわい長瀬</td></tr>
    <tr><td>東伯郡湯梨浜町</td><td><code>689-06</code><span class="search-alias">68906</span></td><td>7</td><td>宇谷・小浜</td></tr>
    <tr><td>東伯郡湯梨浜町</td><td><code>689-07</code><span class="search-alias">68907</span></td><td>28</td><td>羽衣石・小鹿谷</td></tr>
    <tr><td>東伯郡琴浦町</td><td><code>689-23</code><span class="search-alias">68923</span></td><td>37</td><td>下伊勢・中津原</td></tr>
    <tr><td>東伯郡琴浦町</td><td><code>689-25</code><span class="search-alias">68925</span></td><td>20</td><td>太一垣・勝田</td></tr>
    <tr><td>東伯郡北栄町</td><td><code>689-21</code><span class="search-alias">68921</span></td><td>11</td><td>北条島・下神</td></tr>
    <tr><td>東伯郡北栄町</td><td><code>689-22</code><span class="search-alias">68922</span></td><td>18</td><td>西穂波・東高尾</td></tr>
    <tr><td>西伯郡日吉津村</td><td><code>689-35</code><span class="search-alias">68935</span></td><td>4</td><td>日吉津・今吉</td></tr>
    <tr><td>西伯郡大山町</td><td><code>689-31</code><span class="search-alias">68931</span></td><td>21</td><td>松河原・殿河内</td></tr>
    <tr><td>西伯郡大山町</td><td><code>689-32</code><span class="search-alias">68932</span></td><td>16</td><td>御来屋・古御堂</td></tr>
    <tr><td>西伯郡大山町</td><td><code>689-33</code><span class="search-alias">68933</span></td><td>31</td><td>今在家・福尾</td></tr>
    <tr><td>西伯郡南部町</td><td><code>683-02</code><span class="search-alias">68302</span></td><td>19</td><td>御内谷・田住</td></tr>
    <tr><td>西伯郡南部町</td><td><code>683-03</code><span class="search-alias">68303</span></td><td>33</td><td>清水川・馬佐良</td></tr>
    <tr><td>西伯郡伯耆町</td><td><code>689-41</code><span class="search-alias">68941</span></td><td>23</td><td>福岡原・口別所</td></tr>
    <tr><td>西伯郡伯耆町</td><td><code>689-42</code><span class="search-alias">68942</span></td><td>33</td><td>金屋谷・根雨原</td></tr>
    <tr><td>日野郡日南町</td><td><code>689-52</code><span class="search-alias">68952</span></td><td>13</td><td>上萩山・丸山</td></tr>
    <tr><td>日野郡日南町</td><td><code>689-55</code><span class="search-alias">68955</span></td><td>11</td><td>下阿毘縁・福万来</td></tr>
    <tr><td>日野郡日南町</td><td><code>689-56</code><span class="search-alias">68956</span></td><td>9</td><td>神戸上・中石見</td></tr>
    <tr><td>日野郡日野町</td><td><code>689-45</code><span class="search-alias">68945</span></td><td>20</td><td>板井原・下榎</td></tr>
    <tr><td>日野郡日野町</td><td><code>689-51</code><span class="search-alias">68951</span></td><td>7</td><td>小河内・下黒坂</td></tr>
    <tr><td>日野郡江府町</td><td><code>689-44</code><span class="search-alias">68944</span></td><td>19</td><td>下安井・小江尾</td></tr>
  </tbody>
</table>
</div>

### 島根県（19 个市区町村，114 个号段，1179 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>松江市</td><td><code>690-00</code><span class="search-alias">69000</span></td><td>51</td><td>御手船場町・乃木福富町</td></tr>
    <tr><td>松江市</td><td><code>690-01</code><span class="search-alias">69001</span></td><td>8</td><td>西浜佐陀町・古曽志町</td></tr>
    <tr><td>松江市</td><td><code>690-02</code><span class="search-alias">69002</span></td><td>6</td><td>上大野町・大野町</td></tr>
    <tr><td>松江市</td><td><code>690-03</code><span class="search-alias">69003</span></td><td>7</td><td>鹿島町佐陀本郷・鹿島町佐陀宮内</td></tr>
    <tr><td>松江市</td><td><code>690-04</code><span class="search-alias">69004</span></td><td>3</td><td>鹿島町御津・島根町大芦</td></tr>
    <tr><td>松江市</td><td><code>690-08</code><span class="search-alias">69008</span></td><td>61</td><td>鹿島町南講武・鹿島町北講武</td></tr>
    <tr><td>松江市</td><td><code>690-11</code><span class="search-alias">69011</span></td><td>9</td><td>上宇部尾町・上本庄町</td></tr>
    <tr><td>松江市</td><td><code>690-12</code><span class="search-alias">69012</span></td><td>6</td><td>美保関町笠浦・美保関町北浦</td></tr>
    <tr><td>松江市</td><td><code>690-13</code><span class="search-alias">69013</span></td><td>5</td><td>美保関町森山（その他）・美保関町下宇部尾</td></tr>
    <tr><td>松江市</td><td><code>690-14</code><span class="search-alias">69014</span></td><td>8</td><td>八束町江島・八束町寺津</td></tr>
    <tr><td>松江市</td><td><code>690-15</code><span class="search-alias">69015</span></td><td>5</td><td>美保関町森山（古金崎）・美保関町美保関</td></tr>
    <tr><td>松江市</td><td><code>690-21</code><span class="search-alias">69021</span></td><td>5</td><td>八雲町西岩坂・八雲町東岩坂</td></tr>
    <tr><td>松江市</td><td><code>699-01</code><span class="search-alias">69901</span></td><td>12</td><td>東出雲町上意東・東出雲町錦新町</td></tr>
    <tr><td>松江市</td><td><code>699-02</code><span class="search-alias">69902</span></td><td>5</td><td>玉湯町布志名・玉湯町大谷</td></tr>
    <tr><td>松江市</td><td><code>699-04</code><span class="search-alias">69904</span></td><td>8</td><td>宍道町佐々布・宍道町伊志見</td></tr>
    <tr><td>浜田市</td><td><code>695-01</code><span class="search-alias">69501</span></td><td>3</td><td>下有福町・大金町</td></tr>
    <tr><td>浜田市</td><td><code>697-00</code><span class="search-alias">69700</span></td><td>48</td><td>内村町（十文字原）・内田町（百万騎）</td></tr>
    <tr><td>浜田市</td><td><code>697-01</code><span class="search-alias">69701</span></td><td>3</td><td>金城町上来原・金城町下来原</td></tr>
    <tr><td>浜田市</td><td><code>697-02</code><span class="search-alias">69702</span></td><td>3</td><td>金城町小国・金城町長田</td></tr>
    <tr><td>浜田市</td><td><code>697-03</code><span class="search-alias">69703</span></td><td>7</td><td>金城町宇津井・金城町今福</td></tr>
    <tr><td>浜田市</td><td><code>697-04</code><span class="search-alias">69704</span></td><td>8</td><td>旭町坂本（その他）・旭町山ノ内</td></tr>
    <tr><td>浜田市</td><td><code>697-05</code><span class="search-alias">69705</span></td><td>4</td><td>旭町坂本（八ツ木）・旭町市木</td></tr>
    <tr><td>浜田市</td><td><code>697-11</code><span class="search-alias">69711</span></td><td>3</td><td>弥栄町田野原・弥栄町木都賀</td></tr>
    <tr><td>浜田市</td><td><code>697-12</code><span class="search-alias">69712</span></td><td>9</td><td>弥栄町長安本郷・弥栄町高内</td></tr>
    <tr><td>浜田市</td><td><code>697-13</code><span class="search-alias">69713</span></td><td>15</td><td>内村町（その他）・内田町（その他）</td></tr>
    <tr><td>浜田市</td><td><code>699-32</code><span class="search-alias">69932</span></td><td>13</td><td>三隅町西河内・三隅町古市場</td></tr>
    <tr><td>浜田市</td><td><code>699-33</code><span class="search-alias">69933</span></td><td>3</td><td>三隅町芦谷・三隅町室谷</td></tr>
    <tr><td>出雲市</td><td><code>691-00</code><span class="search-alias">69100</span></td><td>38</td><td>小伊津町・上岡田町</td></tr>
    <tr><td>出雲市</td><td><code>693-00</code><span class="search-alias">69300</span></td><td>59</td><td>今市町北本町・今市町南本町</td></tr>
    <tr><td>出雲市</td><td><code>693-01</code><span class="search-alias">69301</span></td><td>6</td><td>宇那手町・稗原町</td></tr>
    <tr><td>出雲市</td><td><code>693-02</code><span class="search-alias">69302</span></td><td>6</td><td>見々久町・馬木北町</td></tr>
    <tr><td>出雲市</td><td><code>693-05</code><span class="search-alias">69305</span></td><td>14</td><td>佐田町上橋波・佐田町八幡原</td></tr>
    <tr><td>出雲市</td><td><code>699-05</code><span class="search-alias">69905</span></td><td>10</td><td>斐川町上庄原・斐川町三分市</td></tr>
    <tr><td>出雲市</td><td><code>699-06</code><span class="search-alias">69906</span></td><td>14</td><td>斐川町今在家・斐川町上直江</td></tr>
    <tr><td>出雲市</td><td><code>699-07</code><span class="search-alias">69907</span></td><td>14</td><td>大社町杵築東・大社町杵築北</td></tr>
    <tr><td>出雲市</td><td><code>699-08</code><span class="search-alias">69908</span></td><td>12</td><td>湖陵町常楽寺・湖陵町畑村</td></tr>
    <tr><td>出雲市</td><td><code>699-09</code><span class="search-alias">69909</span></td><td>6</td><td>多伎町奥田儀・多伎町口田儀</td></tr>
    <tr><td>益田市</td><td><code>698-00</code><span class="search-alias">69800</span></td><td>37</td><td>内田町（石見空港）・あけぼの本町</td></tr>
    <tr><td>益田市</td><td><code>698-02</code><span class="search-alias">69802</span></td><td>11</td><td>美都町宇津川・美都町板井川</td></tr>
    <tr><td>益田市</td><td><code>698-04</code><span class="search-alias">69804</span></td><td>4</td><td>下波田町・波田町</td></tr>
    <tr><td>益田市</td><td><code>698-12</code><span class="search-alias">69812</span></td><td>7</td><td>匹見町澄川・匹見町紙祖</td></tr>
    <tr><td>益田市</td><td><code>698-21</code><span class="search-alias">69821</span></td><td>6</td><td>内田町（その他）・中垣内町</td></tr>
    <tr><td>益田市</td><td><code>698-22</code><span class="search-alias">69822</span></td><td>5</td><td>上黒谷町・桂平町</td></tr>
    <tr><td>益田市</td><td><code>699-35</code><span class="search-alias">69935</span></td><td>6</td><td>西平原町・金山町</td></tr>
    <tr><td>益田市</td><td><code>699-36</code><span class="search-alias">69936</span></td><td>6</td><td>津田町・遠田町</td></tr>
    <tr><td>益田市</td><td><code>699-37</code><span class="search-alias">69937</span></td><td>6</td><td>美濃地町・喜阿弥町</td></tr>
    <tr><td>益田市</td><td><code>699-51</code><span class="search-alias">69951</span></td><td>11</td><td>向横田町・猪木谷町</td></tr>
    <tr><td>大田市</td><td><code>694-00</code><span class="search-alias">69400</span></td><td>30</td><td>富山町山中（押ケ峠）・山口町佐津目</td></tr>
    <tr><td>大田市</td><td><code>694-02</code><span class="search-alias">69402</span></td><td>4</td><td>三瓶町小屋原・三瓶町上山</td></tr>
    <tr><td>大田市</td><td><code>694-03</code><span class="search-alias">69403</span></td><td>5</td><td>水上町三久須・水上町荻原</td></tr>
    <tr><td>大田市</td><td><code>694-04</code><span class="search-alias">69404</span></td><td>3</td><td>大代町新屋・大代町大家</td></tr>
    <tr><td>大田市</td><td><code>699-22</code><span class="search-alias">69922</span></td><td>6</td><td>富山町山中（その他）・朝山町朝倉</td></tr>
    <tr><td>大田市</td><td><code>699-23</code><span class="search-alias">69923</span></td><td>5</td><td>仁摩町天河内・仁摩町仁万</td></tr>
    <tr><td>大田市</td><td><code>699-25</code><span class="search-alias">69925</span></td><td>13</td><td>温泉津町温泉津・温泉津町今浦</td></tr>
    <tr><td>安来市</td><td><code>692-00</code><span class="search-alias">69200</span></td><td>58</td><td>西恵乃島町・西荒島町</td></tr>
    <tr><td>安来市</td><td><code>692-02</code><span class="search-alias">69202</span></td><td>15</td><td>伯太町須山福冨・伯太町安田山形</td></tr>
    <tr><td>安来市</td><td><code>692-03</code><span class="search-alias">69203</span></td><td>6</td><td>伯太町下十年畑・伯太町上十年畑</td></tr>
    <tr><td>安来市</td><td><code>692-04</code><span class="search-alias">69204</span></td><td>8</td><td>広瀬町菅原（下田原）・広瀬町上山佐</td></tr>
    <tr><td>安来市</td><td><code>692-06</code><span class="search-alias">69206</span></td><td>5</td><td>広瀬町菅原（その他）・広瀬町奥田原</td></tr>
    <tr><td>安来市</td><td><code>692-07</code><span class="search-alias">69207</span></td><td>3</td><td>広瀬町梶福留・広瀬町東比田</td></tr>
    <tr><td>江津市</td><td><code>695-00</code><span class="search-alias">69500</span></td><td>19</td><td>川平町南川上・松川町下河戸</td></tr>
    <tr><td>江津市</td><td><code>695-01</code><span class="search-alias">69501</span></td><td>6</td><td>有福温泉町本明・有福温泉町</td></tr>
    <tr><td>江津市</td><td><code>699-28</code><span class="search-alias">69928</span></td><td>9</td><td>松川町上河戸・松川町上津井</td></tr>
    <tr><td>江津市</td><td><code>699-31</code><span class="search-alias">69931</span></td><td>2</td><td>波子町・敬川町</td></tr>
    <tr><td>江津市</td><td><code>699-41</code><span class="search-alias">69941</span></td><td>1</td><td>桜江町谷住郷</td></tr>
    <tr><td>江津市</td><td><code>699-42</code><span class="search-alias">69942</span></td><td>6</td><td>桜江町川戸・桜江町市山</td></tr>
    <tr><td>江津市</td><td><code>699-44</code><span class="search-alias">69944</span></td><td>2</td><td>桜江町八戸・桜江町長谷</td></tr>
    <tr><td>江津市</td><td><code>699-45</code><span class="search-alias">69945</span></td><td>5</td><td>桜江町田津・桜江町大貫</td></tr>
    <tr><td>雲南市</td><td><code>690-23</code><span class="search-alias">69023</span></td><td>4</td><td>吉田町深野・吉田町川手</td></tr>
    <tr><td>雲南市</td><td><code>690-24</code><span class="search-alias">69024</span></td><td>7</td><td>三刀屋町下熊谷・三刀屋町三刀屋</td></tr>
    <tr><td>雲南市</td><td><code>690-25</code><span class="search-alias">69025</span></td><td>8</td><td>三刀屋町坂本（森谷）・三刀屋町上熊谷</td></tr>
    <tr><td>雲南市</td><td><code>690-26</code><span class="search-alias">69026</span></td><td>5</td><td>三刀屋町坂本（その他）・三刀屋町根波別所</td></tr>
    <tr><td>雲南市</td><td><code>690-27</code><span class="search-alias">69027</span></td><td>6</td><td>掛合町多根・掛合町穴見</td></tr>
    <tr><td>雲南市</td><td><code>690-28</code><span class="search-alias">69028</span></td><td>2</td><td>吉田町民谷・吉田町吉田</td></tr>
    <tr><td>雲南市</td><td><code>699-11</code><span class="search-alias">69911</span></td><td>16</td><td>加茂町砂子原・加茂町南加茂</td></tr>
    <tr><td>雲南市</td><td><code>699-12</code><span class="search-alias">69912</span></td><td>32</td><td>大東町大東下分・大東町東阿用</td></tr>
    <tr><td>雲南市</td><td><code>699-13</code><span class="search-alias">69913</span></td><td>13</td><td>木次町北原（その他）・木次町上熊谷</td></tr>
    <tr><td>雲南市</td><td><code>699-14</code><span class="search-alias">69914</span></td><td>1</td><td>木次町北原（尾白）</td></tr>
    <tr><td>仁多郡奥出雲町</td><td><code>699-14</code><span class="search-alias">69914</span></td><td>4</td><td>上三所・八代</td></tr>
    <tr><td>仁多郡奥出雲町</td><td><code>699-15</code><span class="search-alias">69915</span></td><td>8</td><td>下阿井（宇根路）・鴨倉</td></tr>
    <tr><td>仁多郡奥出雲町</td><td><code>699-16</code><span class="search-alias">69916</span></td><td>2</td><td>下阿井（その他）・上阿井</td></tr>
    <tr><td>仁多郡奥出雲町</td><td><code>699-17</code><span class="search-alias">69917</span></td><td>3</td><td>高田・亀嵩</td></tr>
    <tr><td>仁多郡奥出雲町</td><td><code>699-18</code><span class="search-alias">69918</span></td><td>8</td><td>下横田・大呂</td></tr>
    <tr><td>仁多郡奥出雲町</td><td><code>699-19</code><span class="search-alias">69919</span></td><td>2</td><td>小馬木・大馬木</td></tr>
    <tr><td>飯石郡飯南町</td><td><code>690-32</code><span class="search-alias">69032</span></td><td>6</td><td>都加賀・頓原</td></tr>
    <tr><td>飯石郡飯南町</td><td><code>690-33</code><span class="search-alias">69033</span></td><td>4</td><td>志津見・角井</td></tr>
    <tr><td>飯石郡飯南町</td><td><code>690-34</code><span class="search-alias">69034</span></td><td>5</td><td>上来島・下来島</td></tr>
    <tr><td>飯石郡飯南町</td><td><code>690-35</code><span class="search-alias">69035</span></td><td>6</td><td>下赤名・上赤名</td></tr>
    <tr><td>邑智郡川本町</td><td><code>696-00</code><span class="search-alias">69600</span></td><td>11</td><td>久座仁・馬野原</td></tr>
    <tr><td>邑智郡川本町</td><td><code>696-12</code><span class="search-alias">69612</span></td><td>6</td><td>南佐木・北佐木</td></tr>
    <tr><td>邑智郡美郷町</td><td><code>696-07</code><span class="search-alias">69607</span></td><td>9</td><td>都賀本郷・都賀西</td></tr>
    <tr><td>邑智郡美郷町</td><td><code>696-11</code><span class="search-alias">69611</span></td><td>12</td><td>京覧原・久喜原</td></tr>
    <tr><td>邑智郡美郷町</td><td><code>699-46</code><span class="search-alias">69946</span></td><td>12</td><td>奥山・野井</td></tr>
    <tr><td>邑智郡美郷町</td><td><code>699-47</code><span class="search-alias">69947</span></td><td>11</td><td>九日市・上川戸</td></tr>
    <tr><td>邑智郡邑南町</td><td><code>696-01</code><span class="search-alias">69601</span></td><td>6</td><td>高水・矢上</td></tr>
    <tr><td>邑智郡邑南町</td><td><code>696-02</code><span class="search-alias">69602</span></td><td>5</td><td>上田所・上亀谷</td></tr>
    <tr><td>邑智郡邑南町</td><td><code>696-03</code><span class="search-alias">69603</span></td><td>7</td><td>三日市・岩屋</td></tr>
    <tr><td>邑智郡邑南町</td><td><code>696-04</code><span class="search-alias">69604</span></td><td>7</td><td>八色石・原村</td></tr>
    <tr><td>邑智郡邑南町</td><td><code>696-05</code><span class="search-alias">69605</span></td><td>6</td><td>宇都井・木須田</td></tr>
    <tr><td>邑智郡邑南町</td><td><code>696-06</code><span class="search-alias">69606</span></td><td>3</td><td>上口羽・下口羽</td></tr>
    <tr><td>邑智郡邑南町</td><td><code>697-06</code><span class="search-alias">69706</span></td><td>1</td><td>市木</td></tr>
    <tr><td>邑智郡邑南町</td><td><code>699-43</code><span class="search-alias">69943</span></td><td>1</td><td>日貫</td></tr>
    <tr><td>鹿足郡津和野町</td><td><code>699-52</code><span class="search-alias">69952</span></td><td>15</td><td>商人（９２９〜１１１７、１３４３〜１７３４番地）・相撲ケ原</td></tr>
    <tr><td>鹿足郡津和野町</td><td><code>699-56</code><span class="search-alias">69956</span></td><td>24</td><td>商人（その他）・中曽野</td></tr>
    <tr><td>鹿足郡吉賀町</td><td><code>699-53</code><span class="search-alias">69953</span></td><td>7</td><td>大野原・木部谷</td></tr>
    <tr><td>鹿足郡吉賀町</td><td><code>699-55</code><span class="search-alias">69955</span></td><td>20</td><td>注連川・六日市</td></tr>
    <tr><td>隠岐郡海士町</td><td><code>684-04</code><span class="search-alias">68404</span></td><td>8</td><td>知々井・宇受賀</td></tr>
    <tr><td>隠岐郡西ノ島町</td><td><code>684-02</code><span class="search-alias">68402</span></td><td>1</td><td>浦郷</td></tr>
    <tr><td>隠岐郡西ノ島町</td><td><code>684-03</code><span class="search-alias">68403</span></td><td>4</td><td>別府・宇賀</td></tr>
    <tr><td>隠岐郡知夫村</td><td><code>684-01</code><span class="search-alias">68401</span></td><td>8</td><td>仁夫・薄毛</td></tr>
    <tr><td>隠岐郡隠岐の島町</td><td><code>685-00</code><span class="search-alias">68500</span></td><td>22</td><td>城北町・加茂</td></tr>
    <tr><td>隠岐郡隠岐の島町</td><td><code>685-01</code><span class="search-alias">68501</span></td><td>6</td><td>那久・蔵田</td></tr>
    <tr><td>隠岐郡隠岐の島町</td><td><code>685-03</code><span class="search-alias">68503</span></td><td>10</td><td>伊後（向ケ丘）・苗代田</td></tr>
    <tr><td>隠岐郡隠岐の島町</td><td><code>685-04</code><span class="search-alias">68504</span></td><td>8</td><td>伊後（その他）・元屋</td></tr>
  </tbody>
</table>
</div>

### 岡山県（30 个市区町村，136 个号段，2182 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>岡山市北区</td><td><code>700-00</code><span class="search-alias">70000</span></td><td>63</td><td>津島桑の木町・大安寺中町</td></tr>
    <tr><td>岡山市北区</td><td><code>700-08</code><span class="search-alias">70008</span></td><td>49</td><td>十日市中町・七日市東町</td></tr>
    <tr><td>岡山市北区</td><td><code>700-09</code><span class="search-alias">70009</span></td><td>49</td><td>東古松南町・北長瀬表町</td></tr>
    <tr><td>岡山市北区</td><td><code>701-01</code><span class="search-alias">70101</span></td><td>19</td><td>花尻ききょう町・花尻あかね町</td></tr>
    <tr><td>岡山市北区</td><td><code>701-11</code><span class="search-alias">70111</span></td><td>13</td><td>日応寺・横井上</td></tr>
    <tr><td>岡山市北区</td><td><code>701-12</code><span class="search-alias">70112</span></td><td>15</td><td>辛川市場・一宮山崎</td></tr>
    <tr><td>岡山市北区</td><td><code>701-13</code><span class="search-alias">70113</span></td><td>20</td><td>高松原古才・高松田中</td></tr>
    <tr><td>岡山市北区</td><td><code>701-14</code><span class="search-alias">70114</span></td><td>5</td><td>上土田・下足守</td></tr>
    <tr><td>岡山市北区</td><td><code>701-15</code><span class="search-alias">70115</span></td><td>7</td><td>下高田・上高田</td></tr>
    <tr><td>岡山市北区</td><td><code>701-16</code><span class="search-alias">70116</span></td><td>8</td><td>西山内・東山内</td></tr>
    <tr><td>岡山市北区</td><td><code>701-21</code><span class="search-alias">70121</span></td><td>9</td><td>高野尻・金山寺</td></tr>
    <tr><td>岡山市北区</td><td><code>703-82</code><span class="search-alias">70382</span></td><td>2</td><td>後楽園・祇園</td></tr>
    <tr><td>岡山市北区</td><td><code>709-21</code><span class="search-alias">70921</span></td><td>27</td><td>御津国ケ原・御津平岡西</td></tr>
    <tr><td>岡山市北区</td><td><code>709-31</code><span class="search-alias">70931</span></td><td>22</td><td>建部町建部上・建部町下神目</td></tr>
    <tr><td>岡山市中区</td><td><code>700-00</code><span class="search-alias">70000</span></td><td>1</td><td></td></tr>
    <tr><td>岡山市中区</td><td><code>702-80</code><span class="search-alias">70280</span></td><td>6</td><td>新築港・沖元</td></tr>
    <tr><td>岡山市中区</td><td><code>703-82</code><span class="search-alias">70382</span></td><td>71</td><td>門田屋敷本町・赤坂南新町</td></tr>
    <tr><td>岡山市東区</td><td><code>700-00</code><span class="search-alias">70000</span></td><td>1</td><td></td></tr>
    <tr><td>岡山市東区</td><td><code>703-82</code><span class="search-alias">70382</span></td><td>6</td><td>古都南方・古都宿</td></tr>
    <tr><td>岡山市東区</td><td><code>704-81</code><span class="search-alias">70481</span></td><td>65</td><td>西大寺中野本町・西大寺新地</td></tr>
    <tr><td>岡山市東区</td><td><code>709-06</code><span class="search-alias">70906</span></td><td>24</td><td>城東台西・城東台東</td></tr>
    <tr><td>岡山市東区</td><td><code>709-08</code><span class="search-alias">70908</span></td><td>23</td><td>瀬戸町光明谷・瀬戸町旭ヶ丘</td></tr>
    <tr><td>岡山市南区</td><td><code>700-00</code><span class="search-alias">70000</span></td><td>1</td><td></td></tr>
    <tr><td>岡山市南区</td><td><code>700-08</code><span class="search-alias">70008</span></td><td>2</td><td>豊浜町・浜野</td></tr>
    <tr><td>岡山市南区</td><td><code>700-09</code><span class="search-alias">70009</span></td><td>10</td><td>下中野・当新田</td></tr>
    <tr><td>岡山市南区</td><td><code>701-02</code><span class="search-alias">70102</span></td><td>12</td><td>妹尾崎・古新田</td></tr>
    <tr><td>岡山市南区</td><td><code>702-80</code><span class="search-alias">70280</span></td><td>37</td><td>築港ひかり町・あけぼの町</td></tr>
    <tr><td>岡山市南区</td><td><code>709-12</code><span class="search-alias">70912</span></td><td>10</td><td>西紅陽台・北七区</td></tr>
    <tr><td>岡山市南区</td><td><code>710-01</code><span class="search-alias">71001</span></td><td>1</td><td>植松</td></tr>
    <tr><td>倉敷市</td><td><code>701-01</code><span class="search-alias">70101</span></td><td>10</td><td>庄新町・二子</td></tr>
    <tr><td>倉敷市</td><td><code>710-00</code><span class="search-alias">71000</span></td><td>49</td><td>倉敷ハイツ・粒江団地</td></tr>
    <tr><td>倉敷市</td><td><code>710-01</code><span class="search-alias">71001</span></td><td>9</td><td>藤戸町藤戸・藤戸町天城</td></tr>
    <tr><td>倉敷市</td><td><code>710-02</code><span class="search-alias">71002</span></td><td>6</td><td>船穂町柳井原・新倉敷駅前</td></tr>
    <tr><td>倉敷市</td><td><code>710-08</code><span class="search-alias">71008</span></td><td>34</td><td>西阿知町西原・西阿知町新田</td></tr>
    <tr><td>倉敷市</td><td><code>710-11</code><span class="search-alias">71011</span></td><td>2</td><td>茶屋町早沖・茶屋町</td></tr>
    <tr><td>倉敷市</td><td><code>710-13</code><span class="search-alias">71013</span></td><td>11</td><td>真備町下二万・真備町上二万</td></tr>
    <tr><td>倉敷市</td><td><code>711-09</code><span class="search-alias">71109</span></td><td>28</td><td>児島味野山田町・下津井田之浦</td></tr>
    <tr><td>倉敷市</td><td><code>712-80</code><span class="search-alias">71280</span></td><td>53</td><td>連島町亀島新田・水島南瑞穂町</td></tr>
    <tr><td>倉敷市</td><td><code>713-81</code><span class="search-alias">71381</span></td><td>16</td><td>玉島黒崎新町・玉島阿賀崎</td></tr>
    <tr><td>津山市</td><td><code>708-00</code><span class="search-alias">70800</span></td><td>49</td><td>上紺屋町・下紺屋町</td></tr>
    <tr><td>津山市</td><td><code>708-08</code><span class="search-alias">70808</span></td><td>54</td><td>勝間田町・上横野</td></tr>
    <tr><td>津山市</td><td><code>708-11</code><span class="search-alias">70811</span></td><td>18</td><td>下高倉東・高野山西</td></tr>
    <tr><td>津山市</td><td><code>708-12</code><span class="search-alias">70812</span></td><td>18</td><td>加茂町下津川（奥津川）・新野山形</td></tr>
    <tr><td>津山市</td><td><code>709-39</code><span class="search-alias">70939</span></td><td>23</td><td>加茂町下津川・加茂町斉野谷</td></tr>
    <tr><td>津山市</td><td><code>709-46</code><span class="search-alias">70946</span></td><td>23</td><td>久米川南・里公文上</td></tr>
    <tr><td>玉野市</td><td><code>706-00</code><span class="search-alias">70600</span></td><td>15</td><td>羽根崎町・向日比</td></tr>
    <tr><td>玉野市</td><td><code>706-01</code><span class="search-alias">70601</span></td><td>12</td><td>東紅陽台・小島地</td></tr>
    <tr><td>玉野市</td><td><code>706-02</code><span class="search-alias">70602</span></td><td>6</td><td>八浜町波知・八浜町見石</td></tr>
    <tr><td>玉野市</td><td><code>706-03</code><span class="search-alias">70603</span></td><td>13</td><td>西田井地・東田井地</td></tr>
    <tr><td>笠岡市</td><td><code>714-00</code><span class="search-alias">71400</span></td><td>70</td><td>カブト中央町・カブト東町</td></tr>
    <tr><td>笠岡市</td><td><code>714-03</code><span class="search-alias">71403</span></td><td>2</td><td>北木島町・飛島</td></tr>
    <tr><td>井原市</td><td><code>714-14</code><span class="search-alias">71414</span></td><td>12</td><td>美星町東水砂・美星町宇戸谷</td></tr>
    <tr><td>井原市</td><td><code>714-21</code><span class="search-alias">71421</span></td><td>13</td><td>芳井町天神山・芳井町宇戸川</td></tr>
    <tr><td>井原市</td><td><code>714-22</code><span class="search-alias">71422</span></td><td>4</td><td>芳井町西三原・芳井町上鴫</td></tr>
    <tr><td>井原市</td><td><code>714-23</code><span class="search-alias">71423</span></td><td>1</td><td>芳井町東三原</td></tr>
    <tr><td>井原市</td><td><code>715-00</code><span class="search-alias">71500</span></td><td>22</td><td>上出部町四季が丘・下出部町</td></tr>
    <tr><td>総社市</td><td><code>710-12</code><span class="search-alias">71012</span></td><td>3</td><td>久代・新本</td></tr>
    <tr><td>総社市</td><td><code>719-11</code><span class="search-alias">71911</span></td><td>50</td><td>清音上中島・清音三因</td></tr>
    <tr><td>総社市</td><td><code>719-13</code><span class="search-alias">71913</span></td><td>10</td><td>美袋・延原</td></tr>
    <tr><td>高梁市</td><td><code>716-00</code><span class="search-alias">71600</span></td><td>56</td><td>高倉町大瀬八長・松原町大津寄</td></tr>
    <tr><td>高梁市</td><td><code>716-01</code><span class="search-alias">71601</span></td><td>7</td><td>成羽町下日名・成羽町佐々木</td></tr>
    <tr><td>高梁市</td><td><code>716-02</code><span class="search-alias">71602</span></td><td>12</td><td>川上町下大竹・川上町高山市</td></tr>
    <tr><td>高梁市</td><td><code>716-03</code><span class="search-alias">71603</span></td><td>13</td><td>備中町志藤用瀬・備中町東油野</td></tr>
    <tr><td>高梁市</td><td><code>716-13</code><span class="search-alias">71613</span></td><td>3</td><td>有漢町上有漢・有漢町有漢</td></tr>
    <tr><td>高梁市</td><td><code>719-21</code><span class="search-alias">71921</span></td><td>3</td><td>高倉町飯部・高倉町田井</td></tr>
    <tr><td>高梁市</td><td><code>719-22</code><span class="search-alias">71922</span></td><td>4</td><td>宇治町本郷・宇治町遠原</td></tr>
    <tr><td>高梁市</td><td><code>719-23</code><span class="search-alias">71923</span></td><td>3</td><td>成羽町坂本・成羽町中野</td></tr>
    <tr><td>高梁市</td><td><code>719-24</code><span class="search-alias">71924</span></td><td>2</td><td>中井町津々・中井町西方</td></tr>
    <tr><td>新見市</td><td><code>718-00</code><span class="search-alias">71800</span></td><td>15</td><td>下熊谷・上熊谷</td></tr>
    <tr><td>新見市</td><td><code>718-01</code><span class="search-alias">71801</span></td><td>4</td><td>千屋井原・千屋花見</td></tr>
    <tr><td>新見市</td><td><code>718-02</code><span class="search-alias">71802</span></td><td>1</td><td>菅生</td></tr>
    <tr><td>新見市</td><td><code>718-03</code><span class="search-alias">71803</span></td><td>10</td><td>哲多町宮河内・哲多町花木</td></tr>
    <tr><td>新見市</td><td><code>719-25</code><span class="search-alias">71925</span></td><td>2</td><td>法曽・井倉</td></tr>
    <tr><td>新見市</td><td><code>719-26</code><span class="search-alias">71926</span></td><td>3</td><td>草間（その他）・土橋（その他）</td></tr>
    <tr><td>新見市</td><td><code>719-27</code><span class="search-alias">71927</span></td><td>5</td><td>草間（下湯川、横畑）・土橋（落方、寺内）</td></tr>
    <tr><td>新見市</td><td><code>719-28</code><span class="search-alias">71928</span></td><td>2</td><td>神郷釜村・神郷高瀬</td></tr>
    <tr><td>新見市</td><td><code>719-35</code><span class="search-alias">71935</span></td><td>7</td><td>大佐田治部・大佐小阪部</td></tr>
    <tr><td>新見市</td><td><code>719-36</code><span class="search-alias">71936</span></td><td>2</td><td>神郷下神代・神郷油野</td></tr>
    <tr><td>新見市</td><td><code>719-37</code><span class="search-alias">71937</span></td><td>2</td><td>哲西町上神代・哲西町矢田</td></tr>
    <tr><td>新見市</td><td><code>719-38</code><span class="search-alias">71938</span></td><td>4</td><td>哲西町大野部・哲西町八鳥</td></tr>
    <tr><td>備前市</td><td><code>701-32</code><span class="search-alias">70132</span></td><td>4</td><td>日生町大多府・日生町寺山</td></tr>
    <tr><td>備前市</td><td><code>705-00</code><span class="search-alias">70500</span></td><td>22</td><td>東片上・香登西</td></tr>
    <tr><td>備前市</td><td><code>705-01</code><span class="search-alias">70501</span></td><td>3</td><td>八木山・野谷</td></tr>
    <tr><td>備前市</td><td><code>709-02</code><span class="search-alias">70902</span></td><td>10</td><td>吉永町吉永中・吉永町和意谷</td></tr>
    <tr><td>備前市</td><td><code>709-03</code><span class="search-alias">70903</span></td><td>4</td><td>吉永町都留岐・吉永町加賀美</td></tr>
    <tr><td>瀬戸内市</td><td><code>701-42</code><span class="search-alias">70142</span></td><td>38</td><td>邑久町下笠加・邑久町上笠加</td></tr>
    <tr><td>瀬戸内市</td><td><code>701-43</code><span class="search-alias">70143</span></td><td>4</td><td>牛窓町鹿忍・牛窓町千手</td></tr>
    <tr><td>瀬戸内市</td><td><code>701-45</code><span class="search-alias">70145</span></td><td>2</td><td>邑久町虫明・邑久町福谷</td></tr>
    <tr><td>赤磐市</td><td><code>701-22</code><span class="search-alias">70122</span></td><td>17</td><td>北佐古田・南佐古田</td></tr>
    <tr><td>赤磐市</td><td><code>701-24</code><span class="search-alias">70124</span></td><td>13</td><td>仁堀中・仁堀東</td></tr>
    <tr><td>赤磐市</td><td><code>701-25</code><span class="search-alias">70125</span></td><td>14</td><td>八島田・河原屋</td></tr>
    <tr><td>赤磐市</td><td><code>709-07</code><span class="search-alias">70907</span></td><td>22</td><td>桜が丘東・河田原</td></tr>
    <tr><td>赤磐市</td><td><code>709-08</code><span class="search-alias">70908</span></td><td>30</td><td>桜が丘西・五日市</td></tr>
    <tr><td>真庭市</td><td><code>716-14</code><span class="search-alias">71614</span></td><td>9</td><td>上中津井・下中津井</td></tr>
    <tr><td>真庭市</td><td><code>717-00</code><span class="search-alias">71700</span></td><td>21</td><td>後谷畝・山久世</td></tr>
    <tr><td>真庭市</td><td><code>717-01</code><span class="search-alias">71701</span></td><td>5</td><td>延風・鉄山</td></tr>
    <tr><td>真庭市</td><td><code>717-04</code><span class="search-alias">71704</span></td><td>18</td><td>三世七原・釘貫小川</td></tr>
    <tr><td>真庭市</td><td><code>717-05</code><span class="search-alias">71705</span></td><td>12</td><td>蒜山富山根・蒜山上長田</td></tr>
    <tr><td>真庭市</td><td><code>717-06</code><span class="search-alias">71706</span></td><td>7</td><td>蒜山下徳山・蒜山東茅部</td></tr>
    <tr><td>真庭市</td><td><code>717-07</code><span class="search-alias">71707</span></td><td>13</td><td>古呂々尾中・高田山上</td></tr>
    <tr><td>真庭市</td><td><code>719-31</code><span class="search-alias">71931</span></td><td>40</td><td>落合垂水・田原山上</td></tr>
    <tr><td>真庭市</td><td><code>719-32</code><span class="search-alias">71932</span></td><td>18</td><td>草加部・余野上</td></tr>
    <tr><td>美作市</td><td><code>701-26</code><span class="search-alias">70126</span></td><td>17</td><td>英田青野・中河内</td></tr>
    <tr><td>美作市</td><td><code>707-00</code><span class="search-alias">70700</span></td><td>45</td><td>大井が丘・楢原中</td></tr>
    <tr><td>美作市</td><td><code>707-01</code><span class="search-alias">70701</span></td><td>11</td><td>真加部・長谷内</td></tr>
    <tr><td>美作市</td><td><code>707-02</code><span class="search-alias">70702</span></td><td>6</td><td>東谷上・東谷下</td></tr>
    <tr><td>美作市</td><td><code>707-04</code><span class="search-alias">70704</span></td><td>28</td><td>東吉田・下庄町</td></tr>
    <tr><td>美作市</td><td><code>709-42</code><span class="search-alias">70942</span></td><td>38</td><td>江見吉田・上福原</td></tr>
    <tr><td>浅口市</td><td><code>714-01</code><span class="search-alias">71401</span></td><td>1</td><td>寄島町</td></tr>
    <tr><td>浅口市</td><td><code>719-01</code><span class="search-alias">71901</span></td><td>9</td><td>金光町上竹（その他）・金光町占見新田</td></tr>
    <tr><td>浅口市</td><td><code>719-02</code><span class="search-alias">71902</span></td><td>14</td><td>金光町上竹（遙照山）・鴨方町みどりケ丘</td></tr>
    <tr><td>和気郡和気町</td><td><code>709-04</code><span class="search-alias">70904</span></td><td>21</td><td>日笠下・田原上</td></tr>
    <tr><td>和気郡和気町</td><td><code>709-05</code><span class="search-alias">70905</span></td><td>18</td><td>北山方・南山方</td></tr>
    <tr><td>都窪郡早島町</td><td><code>701-03</code><span class="search-alias">70103</span></td><td>5</td><td>矢尾・若宮</td></tr>
    <tr><td>浅口郡里庄町</td><td><code>719-03</code><span class="search-alias">71903</span></td><td>5</td><td>新庄グリーンクレスト・浜中</td></tr>
    <tr><td>小田郡矢掛町</td><td><code>714-12</code><span class="search-alias">71412</span></td><td>19</td><td>西川面・里山田</td></tr>
    <tr><td>真庭郡新庄村</td><td><code>717-02</code><span class="search-alias">71702</span></td><td>1</td><td>新庄村一円</td></tr>
    <tr><td>苫田郡鏡野町</td><td><code>708-03</code><span class="search-alias">70803</span></td><td>37</td><td>貞永寺・下森原</td></tr>
    <tr><td>苫田郡鏡野町</td><td><code>708-04</code><span class="search-alias">70804</span></td><td>12</td><td>久田上原・久田下原</td></tr>
    <tr><td>苫田郡鏡野町</td><td><code>708-05</code><span class="search-alias">70805</span></td><td>6</td><td>羽出西谷・奥津川西</td></tr>
    <tr><td>苫田郡鏡野町</td><td><code>708-06</code><span class="search-alias">70806</span></td><td>1</td><td>上齋原</td></tr>
    <tr><td>苫田郡鏡野町</td><td><code>708-07</code><span class="search-alias">70807</span></td><td>5</td><td>富仲間・富西谷</td></tr>
    <tr><td>勝田郡勝央町</td><td><code>709-43</code><span class="search-alias">70943</span></td><td>23</td><td>東吉田・小矢田</td></tr>
    <tr><td>勝田郡奈義町</td><td><code>708-13</code><span class="search-alias">70813</span></td><td>19</td><td>上町川・荒内西</td></tr>
    <tr><td>英田郡西粟倉村</td><td><code>707-05</code><span class="search-alias">70705</span></td><td>7</td><td>大茅・筏津</td></tr>
    <tr><td>久米郡久米南町</td><td><code>709-36</code><span class="search-alias">70936</span></td><td>27</td><td>下弓削・神目中</td></tr>
    <tr><td>久米郡美咲町</td><td><code>708-15</code><span class="search-alias">70815</span></td><td>33</td><td>大戸上・吉ケ原</td></tr>
    <tr><td>久米郡美咲町</td><td><code>709-34</code><span class="search-alias">70934</span></td><td>14</td><td>中垪和・西垪和</td></tr>
    <tr><td>久米郡美咲町</td><td><code>709-37</code><span class="search-alias">70937</span></td><td>21</td><td>大垪和西・大垪和東</td></tr>
    <tr><td>加賀郡吉備中央町</td><td><code>709-23</code><span class="search-alias">70923</span></td><td>9</td><td>加茂市場・上加茂</td></tr>
    <tr><td>加賀郡吉備中央町</td><td><code>709-24</code><span class="search-alias">70924</span></td><td>9</td><td>三納谷・上田東</td></tr>
    <tr><td>加賀郡吉備中央町</td><td><code>709-25</code><span class="search-alias">70925</span></td><td>4</td><td>下土井・富永</td></tr>
    <tr><td>加賀郡吉備中央町</td><td><code>709-26</code><span class="search-alias">70926</span></td><td>10</td><td>粟井谷・豊岡下</td></tr>
    <tr><td>加賀郡吉備中央町</td><td><code>716-11</code><span class="search-alias">71611</span></td><td>8</td><td>豊野・田土</td></tr>
    <tr><td>加賀郡吉備中央町</td><td><code>716-12</code><span class="search-alias">71612</span></td><td>2</td><td>吉川・黒山</td></tr>
    <tr><td>加賀郡吉備中央町</td><td><code>716-15</code><span class="search-alias">71615</span></td><td>4</td><td>宮地・岨谷</td></tr>
  </tbody>
</table>
</div>

### 広島県（30 个市区町村，174 个号段，2125 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>広島市中区</td><td><code>730-00</code><span class="search-alias">73000</span></td><td>43</td><td>白島九軒町・南千田西町</td></tr>
    <tr><td>広島市中区</td><td><code>730-08</code><span class="search-alias">73008</span></td><td>36</td><td>舟入川口町・江波二本松</td></tr>
    <tr><td>広島市東区</td><td><code>732-00</code><span class="search-alias">73200</span></td><td>57</td><td>戸坂くるめ木・戸坂城山町</td></tr>
    <tr><td>広島市南区</td><td><code>732-08</code><span class="search-alias">73208</span></td><td>22</td><td>比治山本町・比治山公園</td></tr>
    <tr><td>広島市南区</td><td><code>734-00</code><span class="search-alias">73400</span></td><td>47</td><td>向洋大原町・仁保新町</td></tr>
    <tr><td>広島市西区</td><td><code>733-00</code><span class="search-alias">73300</span></td><td>23</td><td>観音本町・三篠北町</td></tr>
    <tr><td>広島市西区</td><td><code>733-08</code><span class="search-alias">73308</span></td><td>39</td><td>商工センター・井口鈴が台</td></tr>
    <tr><td>広島市安佐南区</td><td><code>731-01</code><span class="search-alias">73101</span></td><td>26</td><td>毘沙門台東・山本新町</td></tr>
    <tr><td>広島市安佐南区</td><td><code>731-31</code><span class="search-alias">73131</span></td><td>13</td><td>大塚西町・大塚東町</td></tr>
    <tr><td>広島市安佐南区</td><td><code>731-32</code><span class="search-alias">73132</span></td><td>2</td><td>沼田町阿戸・沼田町吉山</td></tr>
    <tr><td>広島市安佐北区</td><td><code>731-02</code><span class="search-alias">73102</span></td><td>20</td><td>可部町今井田・可部町綾ケ谷</td></tr>
    <tr><td>広島市安佐北区</td><td><code>731-11</code><span class="search-alias">73111</span></td><td>3</td><td>安佐町小河内・安佐町鈴張</td></tr>
    <tr><td>広島市安佐北区</td><td><code>731-33</code><span class="search-alias">73133</span></td><td>8</td><td>安佐町くすの木台・安佐町動物園</td></tr>
    <tr><td>広島市安佐北区</td><td><code>739-13</code><span class="search-alias">73913</span></td><td>3</td><td>白木町古屋・白木町志路</td></tr>
    <tr><td>広島市安佐北区</td><td><code>739-14</code><span class="search-alias">73914</span></td><td>4</td><td>白木町有留・白木町市川</td></tr>
    <tr><td>広島市安佐北区</td><td><code>739-15</code><span class="search-alias">73915</span></td><td>1</td><td>白木町三田</td></tr>
    <tr><td>広島市安佐北区</td><td><code>739-17</code><span class="search-alias">73917</span></td><td>12</td><td>小河原町・狩留家町</td></tr>
    <tr><td>広島市安芸区</td><td><code>731-42</code><span class="search-alias">73142</span></td><td>1</td><td>阿戸町</td></tr>
    <tr><td>広島市安芸区</td><td><code>736-00</code><span class="search-alias">73600</span></td><td>10</td><td>矢野新町・矢野東</td></tr>
    <tr><td>広島市安芸区</td><td><code>739-03</code><span class="search-alias">73903</span></td><td>12</td><td>中野東町・上瀬野町</td></tr>
    <tr><td>広島市佐伯区</td><td><code>731-51</code><span class="search-alias">73151</span></td><td>49</td><td>五日市町下小深川・五日市町上小深川</td></tr>
    <tr><td>広島市佐伯区</td><td><code>738-05</code><span class="search-alias">73805</span></td><td>4</td><td>湯来町菅沢（黒谷）・湯来町葛原</td></tr>
    <tr><td>広島市佐伯区</td><td><code>738-06</code><span class="search-alias">73806</span></td><td>3</td><td>湯来町麦谷・湯来町和田</td></tr>
    <tr><td>広島市佐伯区</td><td><code>738-07</code><span class="search-alias">73807</span></td><td>2</td><td>湯来町菅沢（その他）・湯来町多田</td></tr>
    <tr><td>呉市</td><td><code>734-01</code><span class="search-alias">73401</span></td><td>3</td><td>豊浜町大浜・豊浜町豊島</td></tr>
    <tr><td>呉市</td><td><code>734-03</code><span class="search-alias">73403</span></td><td>4</td><td>豊町御手洗・豊町沖友</td></tr>
    <tr><td>呉市</td><td><code>737-00</code><span class="search-alias">73700</span></td><td>51</td><td>広町（大空山）・下山田町</td></tr>
    <tr><td>呉市</td><td><code>737-01</code><span class="search-alias">73701</span></td><td>41</td><td>仁方町（その他）・広町（その他）</td></tr>
    <tr><td>呉市</td><td><code>737-03</code><span class="search-alias">73703</span></td><td>4</td><td>下蒲刈町三之瀬・下蒲刈町大地蔵</td></tr>
    <tr><td>呉市</td><td><code>737-04</code><span class="search-alias">73704</span></td><td>3</td><td>蒲刈町宮盛・蒲刈町大浦</td></tr>
    <tr><td>呉市</td><td><code>737-08</code><span class="search-alias">73708</span></td><td>63</td><td>荘山田村（二河山）・吉浦町（乙廻り）</td></tr>
    <tr><td>呉市</td><td><code>737-09</code><span class="search-alias">73709</span></td><td>23</td><td>焼山町（その他）・焼山町（山の神）</td></tr>
    <tr><td>呉市</td><td><code>737-12</code><span class="search-alias">73712</span></td><td>14</td><td>音戸町北隠渡・音戸町波多見</td></tr>
    <tr><td>呉市</td><td><code>737-13</code><span class="search-alias">73713</span></td><td>1</td><td>倉橋町</td></tr>
    <tr><td>呉市</td><td><code>737-25</code><span class="search-alias">73725</span></td><td>18</td><td>安浦町中切（その他）・安浦町中畑（その他）</td></tr>
    <tr><td>呉市</td><td><code>737-26</code><span class="search-alias">73726</span></td><td>20</td><td>安浦町中畑（膳棚山）・安浦町中畑（立小路）</td></tr>
    <tr><td>竹原市</td><td><code>725-00</code><span class="search-alias">72500</span></td><td>15</td><td>田万里町・東野町</td></tr>
    <tr><td>竹原市</td><td><code>729-23</code><span class="search-alias">72923</span></td><td>7</td><td>忠海中町・忠海東町</td></tr>
    <tr><td>三原市</td><td><code>722-13</code><span class="search-alias">72213</span></td><td>4</td><td>久井町江木・久井町吉田</td></tr>
    <tr><td>三原市</td><td><code>722-14</code><span class="search-alias">72214</span></td><td>8</td><td>本郷町船木（芋堀）・久井町山中野</td></tr>
    <tr><td>三原市</td><td><code>722-15</code><span class="search-alias">72215</span></td><td>7</td><td>八幡町宮内・八幡町美生</td></tr>
    <tr><td>三原市</td><td><code>723-00</code><span class="search-alias">72300</span></td><td>39</td><td>鷺浦町向田野浦・鷺浦町須波</td></tr>
    <tr><td>三原市</td><td><code>723-01</code><span class="search-alias">72301</span></td><td>12</td><td>沼田東町末光・沼田東町両名</td></tr>
    <tr><td>三原市</td><td><code>729-03</code><span class="search-alias">72903</span></td><td>5</td><td>鉢ケ峰町・奥野山町</td></tr>
    <tr><td>三原市</td><td><code>729-04</code><span class="search-alias">72904</span></td><td>14</td><td>本郷町船木（その他）・本郷町善入寺</td></tr>
    <tr><td>三原市</td><td><code>729-12</code><span class="search-alias">72912</span></td><td>3</td><td>大和町姥ケ原・大和町大草</td></tr>
    <tr><td>三原市</td><td><code>729-13</code><span class="search-alias">72913</span></td><td>6</td><td>大和町下草井・大和町上草井</td></tr>
    <tr><td>三原市</td><td><code>729-14</code><span class="search-alias">72914</span></td><td>6</td><td>大和町下徳良・大和町上徳良</td></tr>
    <tr><td>三原市</td><td><code>729-22</code><span class="search-alias">72922</span></td><td>3</td><td>幸崎町久和喜・幸崎町能地</td></tr>
    <tr><td>三原市</td><td><code>729-23</code><span class="search-alias">72923</span></td><td>1</td><td>小泉町</td></tr>
    <tr><td>尾道市</td><td><code>720-05</code><span class="search-alias">72005</span></td><td>1</td><td>浦崎町</td></tr>
    <tr><td>尾道市</td><td><code>722-00</code><span class="search-alias">72200</span></td><td>48</td><td>向島町岩子島・向島町立花</td></tr>
    <tr><td>尾道市</td><td><code>722-02</code><span class="search-alias">72202</span></td><td>13</td><td>木ノ庄町木梨山方・木ノ庄町木門田</td></tr>
    <tr><td>尾道市</td><td><code>722-03</code><span class="search-alias">72203</span></td><td>28</td><td>御調町丸門田・御調町丸河南</td></tr>
    <tr><td>尾道市</td><td><code>722-04</code><span class="search-alias">72204</span></td><td>3</td><td>御調町下山田・御調町大山田</td></tr>
    <tr><td>尾道市</td><td><code>722-15</code><span class="search-alias">72215</span></td><td>5</td><td>御調町福井・御調町野間</td></tr>
    <tr><td>尾道市</td><td><code>722-21</code><span class="search-alias">72221</span></td><td>2</td><td>因島大浜町・因島重井町</td></tr>
    <tr><td>尾道市</td><td><code>722-22</code><span class="search-alias">72222</span></td><td>3</td><td>因島中庄町・因島鏡浦町</td></tr>
    <tr><td>尾道市</td><td><code>722-23</code><span class="search-alias">72223</span></td><td>4</td><td>因島三庄町・因島土生町</td></tr>
    <tr><td>尾道市</td><td><code>722-24</code><span class="search-alias">72224</span></td><td>14</td><td>瀬戸田町鹿田原・瀬戸田町瀬戸田</td></tr>
    <tr><td>尾道市</td><td><code>729-01</code><span class="search-alias">72901</span></td><td>2</td><td>高須町・西藤町</td></tr>
    <tr><td>福山市</td><td><code>720-00</code><span class="search-alias">72000</span></td><td>51</td><td>御幸町上岩成・御幸町中津原</td></tr>
    <tr><td>福山市</td><td><code>720-02</code><span class="search-alias">72002</span></td><td>4</td><td>鞆町後地・走島町</td></tr>
    <tr><td>福山市</td><td><code>720-03</code><span class="search-alias">72003</span></td><td>3</td><td>沼隈町能登原・沼隈町草深</td></tr>
    <tr><td>福山市</td><td><code>720-04</code><span class="search-alias">72004</span></td><td>4</td><td>沼隈町下山南・沼隈町中山南</td></tr>
    <tr><td>福山市</td><td><code>720-05</code><span class="search-alias">72005</span></td><td>3</td><td>金江町藁江・金江町金見</td></tr>
    <tr><td>福山市</td><td><code>720-08</code><span class="search-alias">72008</span></td><td>37</td><td>芦田町福田（３７６−１０「聖宝寺」）・津之郷町津之郷</td></tr>
    <tr><td>福山市</td><td><code>720-11</code><span class="search-alias">72011</span></td><td>12</td><td>駅家町弥生ケ丘・駅家町万能倉</td></tr>
    <tr><td>福山市</td><td><code>720-12</code><span class="search-alias">72012</span></td><td>5</td><td>芦田町福田（３７６−１０を除く）・芦田町上有地</td></tr>
    <tr><td>福山市</td><td><code>720-21</code><span class="search-alias">72021</span></td><td>22</td><td>神辺町十九軒屋・神辺町十三軒屋</td></tr>
    <tr><td>福山市</td><td><code>720-24</code><span class="search-alias">72024</span></td><td>10</td><td>駅家町法成寺・加茂町下加茂</td></tr>
    <tr><td>福山市</td><td><code>720-25</code><span class="search-alias">72025</span></td><td>5</td><td>駅家町服部本郷・駅家町服部永谷</td></tr>
    <tr><td>福山市</td><td><code>720-26</code><span class="search-alias">72026</span></td><td>2</td><td>山野町矢川・山野町山野</td></tr>
    <tr><td>福山市</td><td><code>721-00</code><span class="search-alias">72100</span></td><td>1</td><td></td></tr>
    <tr><td>福山市</td><td><code>721-09</code><span class="search-alias">72109</span></td><td>47</td><td>大門町日之出丘・大門町津之下</td></tr>
    <tr><td>福山市</td><td><code>722-26</code><span class="search-alias">72226</span></td><td>4</td><td>内海町ロ・内海町イ</td></tr>
    <tr><td>福山市</td><td><code>729-01</code><span class="search-alias">72901</span></td><td>11</td><td>高西町川尻・高西町真田</td></tr>
    <tr><td>福山市</td><td><code>729-02</code><span class="search-alias">72902</span></td><td>2</td><td>東村町・本郷町</td></tr>
    <tr><td>福山市</td><td><code>729-31</code><span class="search-alias">72931</span></td><td>9</td><td>新市町下安井・新市町上安井</td></tr>
    <tr><td>府中市</td><td><code>722-04</code><span class="search-alias">72204</span></td><td>2</td><td>小国町・諸毛町</td></tr>
    <tr><td>府中市</td><td><code>726-00</code><span class="search-alias">72600</span></td><td>23</td><td>三郎丸町・栗柄町</td></tr>
    <tr><td>府中市</td><td><code>729-32</code><span class="search-alias">72932</span></td><td>6</td><td>木野山町・斗升町</td></tr>
    <tr><td>府中市</td><td><code>729-34</code><span class="search-alias">72934</span></td><td>15</td><td>上下町矢多田・上下町井永</td></tr>
    <tr><td>三次市</td><td><code>728-00</code><span class="search-alias">72800</span></td><td>22</td><td>十日市中・四拾貫町</td></tr>
    <tr><td>三次市</td><td><code>728-01</code><span class="search-alias">72801</span></td><td>14</td><td>作木町伊賀和志・作木町上作木</td></tr>
    <tr><td>三次市</td><td><code>728-02</code><span class="search-alias">72802</span></td><td>4</td><td>布野町下布野・布野町上布野</td></tr>
    <tr><td>三次市</td><td><code>728-04</code><span class="search-alias">72804</span></td><td>7</td><td>君田町泉吉田・君田町東入君</td></tr>
    <tr><td>三次市</td><td><code>728-06</code><span class="search-alias">72806</span></td><td>5</td><td>海渡町・上田町</td></tr>
    <tr><td>三次市</td><td><code>729-41</code><span class="search-alias">72941</span></td><td>9</td><td>甲奴町太郎丸・甲奴町有田</td></tr>
    <tr><td>三次市</td><td><code>729-42</code><span class="search-alias">72942</span></td><td>16</td><td>吉舎町吉舎川之内・吉舎町上安田</td></tr>
    <tr><td>三次市</td><td><code>729-43</code><span class="search-alias">72943</span></td><td>8</td><td>三良坂町三良坂・三良坂町光清</td></tr>
    <tr><td>三次市</td><td><code>729-62</code><span class="search-alias">72962</span></td><td>11</td><td>江田川之内町・向江田町</td></tr>
    <tr><td>三次市</td><td><code>729-63</code><span class="search-alias">72963</span></td><td>5</td><td>下志和地町・上志和地町</td></tr>
    <tr><td>三次市</td><td><code>729-66</code><span class="search-alias">72966</span></td><td>6</td><td>三和町敷名（鉾畦）・三和町下板木</td></tr>
    <tr><td>三次市</td><td><code>729-67</code><span class="search-alias">72967</span></td><td>2</td><td>三和町敷名（その他）・三和町飯田</td></tr>
    <tr><td>庄原市</td><td><code>727-00</code><span class="search-alias">72700</span></td><td>22</td><td>三日市町・大久保町</td></tr>
    <tr><td>庄原市</td><td><code>727-01</code><span class="search-alias">72701</span></td><td>4</td><td>口和町金田・口和町永田</td></tr>
    <tr><td>庄原市</td><td><code>727-02</code><span class="search-alias">72702</span></td><td>3</td><td>濁川町・川北町</td></tr>
    <tr><td>庄原市</td><td><code>727-03</code><span class="search-alias">72703</span></td><td>5</td><td>比和町木屋原・比和町三河内</td></tr>
    <tr><td>庄原市</td><td><code>727-04</code><span class="search-alias">72704</span></td><td>11</td><td>高野町下門田・高野町和南原</td></tr>
    <tr><td>庄原市</td><td><code>727-06</code><span class="search-alias">72706</span></td><td>4</td><td>峰田町・上谷町</td></tr>
    <tr><td>庄原市</td><td><code>728-05</code><span class="search-alias">72805</span></td><td>4</td><td>口和町竹地谷・口和町向泉</td></tr>
    <tr><td>庄原市</td><td><code>729-37</code><span class="search-alias">72937</span></td><td>8</td><td>総領町中領家・総領町下領家</td></tr>
    <tr><td>庄原市</td><td><code>729-51</code><span class="search-alias">72951</span></td><td>12</td><td>東城町受原（隠地、中ノ谷）・東城町新福代</td></tr>
    <tr><td>庄原市</td><td><code>729-52</code><span class="search-alias">72952</span></td><td>4</td><td>東城町帝釈宇山・東城町帝釈始終</td></tr>
    <tr><td>庄原市</td><td><code>729-54</code><span class="search-alias">72954</span></td><td>6</td><td>東城町受原（その他）・東城町保田</td></tr>
    <tr><td>庄原市</td><td><code>729-55</code><span class="search-alias">72955</span></td><td>6</td><td>東城町小奴可・東城町塩原</td></tr>
    <tr><td>庄原市</td><td><code>729-56</code><span class="search-alias">72956</span></td><td>6</td><td>西城町八鳥（明賀、杉ノ原、落合駅前、石塚、二重坂）・西城町熊野（上梶谷、下梶谷、落合、明賀）</td></tr>
    <tr><td>庄原市</td><td><code>729-57</code><span class="search-alias">72957</span></td><td>11</td><td>西城町八鳥（その他）・西城町熊野（その他）</td></tr>
    <tr><td>庄原市</td><td><code>729-58</code><span class="search-alias">72958</span></td><td>3</td><td>川西町・小用町</td></tr>
    <tr><td>庄原市</td><td><code>729-61</code><span class="search-alias">72961</span></td><td>8</td><td>殿垣内町・尾引町</td></tr>
    <tr><td>大竹市</td><td><code>739-06</code><span class="search-alias">73906</span></td><td>42</td><td>栗谷町大栗林・栗谷町奥谷尻</td></tr>
    <tr><td>東広島市</td><td><code>739-00</code><span class="search-alias">73900</span></td><td>39</td><td>西条町上三永・寺家産業団地</td></tr>
    <tr><td>東広島市</td><td><code>739-01</code><span class="search-alias">73901</span></td><td>12</td><td>八本松町宗吉・八本松町吉川</td></tr>
    <tr><td>東広島市</td><td><code>739-02</code><span class="search-alias">73902</span></td><td>9</td><td>志和町七条椛坂・志和町志和堀</td></tr>
    <tr><td>東広島市</td><td><code>739-21</code><span class="search-alias">73921</span></td><td>18</td><td>高屋高美が丘・高屋町高屋東</td></tr>
    <tr><td>東広島市</td><td><code>739-22</code><span class="search-alias">73922</span></td><td>10</td><td>河内町下河内・河内町中河内</td></tr>
    <tr><td>東広島市</td><td><code>739-23</code><span class="search-alias">73923</span></td><td>12</td><td>福富町上竹仁・福富町上戸野</td></tr>
    <tr><td>東広島市</td><td><code>739-24</code><span class="search-alias">73924</span></td><td>5</td><td>安芸津町小松原・安芸津町風早</td></tr>
    <tr><td>東広島市</td><td><code>739-25</code><span class="search-alias">73925</span></td><td>4</td><td>黒瀬町宗近柳国・黒瀬町小多田</td></tr>
    <tr><td>東広島市</td><td><code>739-26</code><span class="search-alias">73926</span></td><td>19</td><td>黒瀬町南方（賀茂精神医療センター）・黒瀬切田が丘</td></tr>
    <tr><td>東広島市</td><td><code>739-27</code><span class="search-alias">73927</span></td><td>2</td><td>黒瀬町兼沢・黒瀬町津江</td></tr>
    <tr><td>廿日市市</td><td><code>738-00</code><span class="search-alias">73800</span></td><td>41</td><td>阿品台山の手・宮内工業団地</td></tr>
    <tr><td>廿日市市</td><td><code>738-02</code><span class="search-alias">73802</span></td><td>13</td><td>大野鴉ケ岡・大野渡ノ瀬</td></tr>
    <tr><td>廿日市市</td><td><code>738-03</code><span class="search-alias">73803</span></td><td>1</td><td>吉和</td></tr>
    <tr><td>廿日市市</td><td><code>739-04</code><span class="search-alias">73904</span></td><td>51</td><td>大野（１、２丁目）・大野（その他）</td></tr>
    <tr><td>廿日市市</td><td><code>739-05</code><span class="search-alias">73905</span></td><td>40</td><td>宮島町（北之町東表）・宮島町（ひの木団地）</td></tr>
    <tr><td>廿日市市</td><td><code>739-06</code><span class="search-alias">73906</span></td><td>5</td><td>大野奴メリ谷・大野猪ノウツ</td></tr>
    <tr><td>安芸高田市</td><td><code>731-03</code><span class="search-alias">73103</span></td><td>6</td><td>八千代町佐々井・八千代町向山</td></tr>
    <tr><td>安芸高田市</td><td><code>731-05</code><span class="search-alias">73105</span></td><td>20</td><td>吉田町下入江・吉田町上入江</td></tr>
    <tr><td>安芸高田市</td><td><code>731-06</code><span class="search-alias">73106</span></td><td>2</td><td>美土里町本郷・美土里町横田</td></tr>
    <tr><td>安芸高田市</td><td><code>731-07</code><span class="search-alias">73107</span></td><td>3</td><td>美土里町桑田・美土里町生田</td></tr>
    <tr><td>安芸高田市</td><td><code>739-11</code><span class="search-alias">73911</span></td><td>8</td><td>甲田町下甲立・甲田町下小原</td></tr>
    <tr><td>安芸高田市</td><td><code>739-12</code><span class="search-alias">73912</span></td><td>5</td><td>向原町戸島・向原町保垣</td></tr>
    <tr><td>安芸高田市</td><td><code>739-18</code><span class="search-alias">73918</span></td><td>7</td><td>高宮町来女木・高宮町佐々部</td></tr>
    <tr><td>江田島市</td><td><code>737-21</code><span class="search-alias">73721</span></td><td>14</td><td>江田島町大原特借宿舎・江田島町国有無番地</td></tr>
    <tr><td>江田島市</td><td><code>737-22</code><span class="search-alias">73722</span></td><td>5</td><td>大柿町小古江・大柿町大君</td></tr>
    <tr><td>江田島市</td><td><code>737-23</code><span class="search-alias">73723</span></td><td>9</td><td>沖美町岡大王・能美町鹿川</td></tr>
    <tr><td>安芸郡府中町</td><td><code>735-00</code><span class="search-alias">73500</span></td><td>26</td><td>瀬戸ハイム・浜田本町</td></tr>
    <tr><td>安芸郡海田町</td><td><code>736-00</code><span class="search-alias">73600</span></td><td>42</td><td>南つくも町・南堀川町</td></tr>
    <tr><td>安芸郡熊野町</td><td><code>731-42</code><span class="search-alias">73142</span></td><td>15</td><td>城之堀・出来庭</td></tr>
    <tr><td>安芸郡坂町</td><td><code>731-43</code><span class="search-alias">73143</span></td><td>12</td><td>坂町の次に番地がくる場合・平成ケ浜</td></tr>
    <tr><td>山県郡安芸太田町</td><td><code>731-34</code><span class="search-alias">73134</span></td><td>2</td><td>坪野・穴</td></tr>
    <tr><td>山県郡安芸太田町</td><td><code>731-35</code><span class="search-alias">73135</span></td><td>6</td><td>平見谷・津浪</td></tr>
    <tr><td>山県郡安芸太田町</td><td><code>731-36</code><span class="search-alias">73136</span></td><td>3</td><td>下殿河内・下筒賀</td></tr>
    <tr><td>山県郡安芸太田町</td><td><code>731-37</code><span class="search-alias">73137</span></td><td>2</td><td>上筒賀・中筒賀</td></tr>
    <tr><td>山県郡安芸太田町</td><td><code>731-38</code><span class="search-alias">73138</span></td><td>15</td><td>吉和郷・板ケ谷</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-12</code><span class="search-alias">73112</span></td><td>3</td><td>吉木（その他）・今吉田</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-15</code><span class="search-alias">73115</span></td><td>24</td><td>丁保余原・石井谷</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-17</code><span class="search-alias">73117</span></td><td>10</td><td>吉木（水根）・志路原</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-21</code><span class="search-alias">73121</span></td><td>7</td><td>大塚・筏津</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-22</code><span class="search-alias">73122</span></td><td>6</td><td>溝口・小原</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-23</code><span class="search-alias">73123</span></td><td>11</td><td>細見（その他）・大利原</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-24</code><span class="search-alias">73124</span></td><td>9</td><td>荒神原・吉見坂</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-25</code><span class="search-alias">73125</span></td><td>2</td><td>西八幡原・東八幡原</td></tr>
    <tr><td>山県郡北広島町</td><td><code>731-35</code><span class="search-alias">73135</span></td><td>1</td><td>細見（下山）</td></tr>
    <tr><td>豊田郡大崎上島町</td><td><code>725-02</code><span class="search-alias">72502</span></td><td>2</td><td>東野</td></tr>
    <tr><td>豊田郡大崎上島町</td><td><code>725-03</code><span class="search-alias">72503</span></td><td>3</td><td>中野・原田</td></tr>
    <tr><td>豊田郡大崎上島町</td><td><code>725-04</code><span class="search-alias">72504</span></td><td>3</td><td>木江・明石</td></tr>
    <tr><td>世羅郡世羅町</td><td><code>722-04</code><span class="search-alias">72204</span></td><td>1</td><td>宇津戸</td></tr>
    <tr><td>世羅郡世羅町</td><td><code>722-11</code><span class="search-alias">72211</span></td><td>11</td><td>東神崎・西上原</td></tr>
    <tr><td>世羅郡世羅町</td><td><code>722-12</code><span class="search-alias">72212</span></td><td>4</td><td>京丸（石川、水の別）・安田</td></tr>
    <tr><td>世羅郡世羅町</td><td><code>722-16</code><span class="search-alias">72216</span></td><td>7</td><td>京丸（その他）・堀越</td></tr>
    <tr><td>世羅郡世羅町</td><td><code>722-17</code><span class="search-alias">72217</span></td><td>4</td><td>山中福田・黒渕</td></tr>
    <tr><td>世羅郡世羅町</td><td><code>729-33</code><span class="search-alias">72933</span></td><td>7</td><td>東上原・川尻</td></tr>
    <tr><td>世羅郡世羅町</td><td><code>729-67</code><span class="search-alias">72967</span></td><td>6</td><td>上津田・下津田</td></tr>
    <tr><td>神石郡神石高原町</td><td><code>720-14</code><span class="search-alias">72014</span></td><td>7</td><td>木津和・父木野</td></tr>
    <tr><td>神石郡神石高原町</td><td><code>720-15</code><span class="search-alias">72015</span></td><td>5</td><td>亀石・阿下</td></tr>
    <tr><td>神石郡神石高原町</td><td><code>720-16</code><span class="search-alias">72016</span></td><td>8</td><td>坂瀬川・井関</td></tr>
    <tr><td>神石郡神石高原町</td><td><code>720-17</code><span class="search-alias">72017</span></td><td>5</td><td>下豊松・上豊松</td></tr>
    <tr><td>神石郡神石高原町</td><td><code>720-18</code><span class="search-alias">72018</span></td><td>3</td><td>安田・油木</td></tr>
    <tr><td>神石郡神石高原町</td><td><code>720-19</code><span class="search-alias">72019</span></td><td>2</td><td>新免・小野</td></tr>
    <tr><td>神石郡神石高原町</td><td><code>729-35</code><span class="search-alias">72935</span></td><td>6</td><td>草木・古川</td></tr>
    <tr><td>神石郡神石高原町</td><td><code>729-36</code><span class="search-alias">72936</span></td><td>2</td><td>永野・相渡</td></tr>
  </tbody>
</table>
</div>

### 山口県（19 个市区町村，128 个号段，1675 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>下関市</td><td><code>750-00</code><span class="search-alias">75000</span></td><td>79</td><td>彦島弟子待東町・彦島竹ノ子島町</td></tr>
    <tr><td>下関市</td><td><code>750-02</code><span class="search-alias">75002</span></td><td>3</td><td>内日上・内日下</td></tr>
    <tr><td>下関市</td><td><code>750-03</code><span class="search-alias">75003</span></td><td>19</td><td>菊川町樅ノ木・菊川町東中山</td></tr>
    <tr><td>下関市</td><td><code>750-04</code><span class="search-alias">75004</span></td><td>30</td><td>豊田町西長野・豊田町東長野</td></tr>
    <tr><td>下関市</td><td><code>750-11</code><span class="search-alias">75011</span></td><td>37</td><td>木屋川本町・小月公園町</td></tr>
    <tr><td>下関市</td><td><code>751-08</code><span class="search-alias">75108</span></td><td>83</td><td>山の田中央町・一の宮学園町</td></tr>
    <tr><td>下関市</td><td><code>752-09</code><span class="search-alias">75209</span></td><td>81</td><td>長府中土居本町・長府松小田西町</td></tr>
    <tr><td>下関市</td><td><code>759-51</code><span class="search-alias">75951</span></td><td>1</td><td>豊北町粟野</td></tr>
    <tr><td>下関市</td><td><code>759-52</code><span class="search-alias">75952</span></td><td>1</td><td>豊北町阿川</td></tr>
    <tr><td>下関市</td><td><code>759-53</code><span class="search-alias">75953</span></td><td>2</td><td>豊北町神田・豊北町角島</td></tr>
    <tr><td>下関市</td><td><code>759-55</code><span class="search-alias">75955</span></td><td>3</td><td>豊北町北宇賀・豊北町神田上</td></tr>
    <tr><td>下関市</td><td><code>759-61</code><span class="search-alias">75961</span></td><td>2</td><td>豊北町神田上（その他）・豊北町矢玉</td></tr>
    <tr><td>下関市</td><td><code>759-63</code><span class="search-alias">75963</span></td><td>10</td><td>豊浦町豊洋台新町・豊浦町涌田後地</td></tr>
    <tr><td>下関市</td><td><code>759-65</code><span class="search-alias">75965</span></td><td>11</td><td>吉見竜王町・吉見古宿町</td></tr>
    <tr><td>下関市</td><td><code>759-66</code><span class="search-alias">75966</span></td><td>10</td><td>安岡駅前・安岡本町</td></tr>
    <tr><td>宇部市</td><td><code>754-13</code><span class="search-alias">75413</span></td><td>5</td><td>棯小野・藤河内</td></tr>
    <tr><td>宇部市</td><td><code>755-00</code><span class="search-alias">75500</span></td><td>84</td><td>東小羽山町・南小羽山町</td></tr>
    <tr><td>宇部市</td><td><code>755-01</code><span class="search-alias">75501</span></td><td>5</td><td>あすとぴあ・今村北</td></tr>
    <tr><td>宇部市</td><td><code>755-02</code><span class="search-alias">75502</span></td><td>1</td><td>東岐波</td></tr>
    <tr><td>宇部市</td><td><code>755-08</code><span class="search-alias">75508</span></td><td>10</td><td>南中山町・岩鼻町</td></tr>
    <tr><td>宇部市</td><td><code>757-02</code><span class="search-alias">75702</span></td><td>7</td><td>奥万倉・芦河内</td></tr>
    <tr><td>宇部市</td><td><code>757-04</code><span class="search-alias">75704</span></td><td>2</td><td>東吉部・西吉部</td></tr>
    <tr><td>宇部市</td><td><code>759-01</code><span class="search-alias">75901</span></td><td>10</td><td>瓜生野・車地</td></tr>
    <tr><td>宇部市</td><td><code>759-02</code><span class="search-alias">75902</span></td><td>12</td><td>西宇部南・中野開作</td></tr>
    <tr><td>山口市</td><td><code>747-02</code><span class="search-alias">74702</span></td><td>5</td><td>徳地伊賀地・徳地小古祖</td></tr>
    <tr><td>山口市</td><td><code>747-03</code><span class="search-alias">74703</span></td><td>4</td><td>徳地三谷・徳地引谷</td></tr>
    <tr><td>山口市</td><td><code>747-04</code><span class="search-alias">74704</span></td><td>2</td><td>徳地柚木・徳地野谷</td></tr>
    <tr><td>山口市</td><td><code>747-05</code><span class="search-alias">74705</span></td><td>4</td><td>徳地島地・徳地藤木</td></tr>
    <tr><td>山口市</td><td><code>747-06</code><span class="search-alias">74706</span></td><td>2</td><td>徳地鯖河内・徳地串</td></tr>
    <tr><td>山口市</td><td><code>747-12</code><span class="search-alias">74712</span></td><td>1</td><td>鋳銭司</td></tr>
    <tr><td>山口市</td><td><code>753-00</code><span class="search-alias">75300</span></td><td>69</td><td>円政寺町・富田原町</td></tr>
    <tr><td>山口市</td><td><code>753-02</code><span class="search-alias">75302</span></td><td>13</td><td>大内矢田北・大内小京都</td></tr>
    <tr><td>山口市</td><td><code>753-03</code><span class="search-alias">75303</span></td><td>3</td><td>仁保上郷・仁保中郷</td></tr>
    <tr><td>山口市</td><td><code>753-08</code><span class="search-alias">75308</span></td><td>22</td><td>小郡上郷流通センター・山口県流通センター</td></tr>
    <tr><td>山口市</td><td><code>754-00</code><span class="search-alias">75400</span></td><td>38</td><td>小郡かぜの丘・小郡円座西町</td></tr>
    <tr><td>山口市</td><td><code>754-08</code><span class="search-alias">75408</span></td><td>7</td><td>秋穂二島・名田島</td></tr>
    <tr><td>山口市</td><td><code>754-11</code><span class="search-alias">75411</span></td><td>2</td><td>秋穂東・秋穂西</td></tr>
    <tr><td>山口市</td><td><code>754-12</code><span class="search-alias">75412</span></td><td>1</td><td>阿知須</td></tr>
    <tr><td>山口市</td><td><code>759-12</code><span class="search-alias">75912</span></td><td>2</td><td>阿東生雲東分・阿東篠目</td></tr>
    <tr><td>山口市</td><td><code>759-13</code><span class="search-alias">75913</span></td><td>3</td><td>阿東生雲西分・阿東蔵目喜</td></tr>
    <tr><td>山口市</td><td><code>759-14</code><span class="search-alias">75914</span></td><td>2</td><td>阿東地福下・阿東地福上</td></tr>
    <tr><td>山口市</td><td><code>759-15</code><span class="search-alias">75915</span></td><td>3</td><td>阿東徳佐中・阿東徳佐下</td></tr>
    <tr><td>山口市</td><td><code>759-16</code><span class="search-alias">75916</span></td><td>2</td><td>阿東嘉年下・阿東嘉年上</td></tr>
    <tr><td>萩市</td><td><code>753-01</code><span class="search-alias">75301</span></td><td>1</td><td>佐々並</td></tr>
    <tr><td>萩市</td><td><code>754-04</code><span class="search-alias">75404</span></td><td>1</td><td>明木</td></tr>
    <tr><td>萩市</td><td><code>758-00</code><span class="search-alias">75800</span></td><td>43</td><td>浜崎新町・平安古町</td></tr>
    <tr><td>萩市</td><td><code>758-01</code><span class="search-alias">75801</span></td><td>1</td><td>川上</td></tr>
    <tr><td>萩市</td><td><code>758-02</code><span class="search-alias">75802</span></td><td>3</td><td>福井下・福井上</td></tr>
    <tr><td>萩市</td><td><code>758-03</code><span class="search-alias">75803</span></td><td>5</td><td>吉部上・高佐下</td></tr>
    <tr><td>萩市</td><td><code>758-05</code><span class="search-alias">75805</span></td><td>1</td><td>紫福</td></tr>
    <tr><td>萩市</td><td><code>758-07</code><span class="search-alias">75807</span></td><td>1</td><td>見島</td></tr>
    <tr><td>萩市</td><td><code>759-31</code><span class="search-alias">75931</span></td><td>3</td><td>上田万・下田万</td></tr>
    <tr><td>萩市</td><td><code>759-32</code><span class="search-alias">75932</span></td><td>4</td><td>上小川西分・上小川東分</td></tr>
    <tr><td>萩市</td><td><code>759-33</code><span class="search-alias">75933</span></td><td>3</td><td>弥富下・鈴野川</td></tr>
    <tr><td>萩市</td><td><code>759-34</code><span class="search-alias">75934</span></td><td>1</td><td>須佐</td></tr>
    <tr><td>萩市</td><td><code>759-36</code><span class="search-alias">75936</span></td><td>1</td><td>大井</td></tr>
    <tr><td>萩市</td><td><code>759-37</code><span class="search-alias">75937</span></td><td>1</td><td>三見</td></tr>
    <tr><td>防府市</td><td><code>747-00</code><span class="search-alias">74700</span></td><td>47</td><td>上天神町・東松崎町</td></tr>
    <tr><td>防府市</td><td><code>747-01</code><span class="search-alias">74701</span></td><td>7</td><td>奈美・奥畑</td></tr>
    <tr><td>防府市</td><td><code>747-08</code><span class="search-alias">74708</span></td><td>38</td><td>三田尻本町・東仁井令町</td></tr>
    <tr><td>防府市</td><td><code>747-11</code><span class="search-alias">74711</span></td><td>1</td><td>富海</td></tr>
    <tr><td>防府市</td><td><code>747-12</code><span class="search-alias">74712</span></td><td>2</td><td>台道・切畑</td></tr>
    <tr><td>下松市</td><td><code>744-00</code><span class="search-alias">74400</span></td><td>48</td><td>河内（下松セントシティ）・生野屋（東万ノ木団地）</td></tr>
    <tr><td>下松市</td><td><code>744-02</code><span class="search-alias">74402</span></td><td>6</td><td>下谷（下谷二区）・下谷（下谷三区）</td></tr>
    <tr><td>岩国市</td><td><code>740-00</code><span class="search-alias">74000</span></td><td>35</td><td>海土路町・南岩国町</td></tr>
    <tr><td>岩国市</td><td><code>740-03</code><span class="search-alias">74003</span></td><td>20</td><td>相ノ谷・保木</td></tr>
    <tr><td>岩国市</td><td><code>740-05</code><span class="search-alias">74005</span></td><td>5</td><td>美川町四馬神・美川町小川</td></tr>
    <tr><td>岩国市</td><td><code>740-06</code><span class="search-alias">74006</span></td><td>5</td><td>本郷町西黒沢・本郷町波野</td></tr>
    <tr><td>岩国市</td><td><code>740-07</code><span class="search-alias">74007</span></td><td>5</td><td>錦町中ノ瀬・錦町広瀬</td></tr>
    <tr><td>岩国市</td><td><code>740-08</code><span class="search-alias">74008</span></td><td>2</td><td>錦町須川・錦町深川</td></tr>
    <tr><td>岩国市</td><td><code>740-09</code><span class="search-alias">74009</span></td><td>4</td><td>錦町宇佐郷（その他）・錦町宇佐郷（向峠）</td></tr>
    <tr><td>岩国市</td><td><code>740-12</code><span class="search-alias">74012</span></td><td>20</td><td>美和町瀬戸ノ内・美和町上駄床</td></tr>
    <tr><td>岩国市</td><td><code>740-14</code><span class="search-alias">74014</span></td><td>22</td><td>由宇町（その他）・由宇町（清水）</td></tr>
    <tr><td>岩国市</td><td><code>741-00</code><span class="search-alias">74100</span></td><td>17</td><td>牛野谷町・六呂師</td></tr>
    <tr><td>岩国市</td><td><code>742-03</code><span class="search-alias">74203</span></td><td>24</td><td>玖珂町（番地のみ）・玖珂町（久門給）</td></tr>
    <tr><td>岩国市</td><td><code>742-04</code><span class="search-alias">74204</span></td><td>14</td><td>周東町西長野・周東町明見谷</td></tr>
    <tr><td>光市</td><td><code>743-00</code><span class="search-alias">74300</span></td><td>37</td><td>室積西ノ庄・室積東ノ庄</td></tr>
    <tr><td>光市</td><td><code>743-01</code><span class="search-alias">74301</span></td><td>5</td><td>岩田立野・岩田</td></tr>
    <tr><td>長門市</td><td><code>759-38</code><span class="search-alias">75938</span></td><td>3</td><td>三隅上・三隅中</td></tr>
    <tr><td>長門市</td><td><code>759-41</code><span class="search-alias">75941</span></td><td>8</td><td>深川湯本・東深川</td></tr>
    <tr><td>長門市</td><td><code>759-42</code><span class="search-alias">75942</span></td><td>1</td><td>俵山</td></tr>
    <tr><td>長門市</td><td><code>759-44</code><span class="search-alias">75944</span></td><td>5</td><td>日置蔵小田・日置野田</td></tr>
    <tr><td>長門市</td><td><code>759-45</code><span class="search-alias">75945</span></td><td>5</td><td>油谷蔵小田・油谷新別名</td></tr>
    <tr><td>長門市</td><td><code>759-46</code><span class="search-alias">75946</span></td><td>3</td><td>油谷向津具下（久津）・油谷向津具下（大浦）</td></tr>
    <tr><td>長門市</td><td><code>759-47</code><span class="search-alias">75947</span></td><td>3</td><td>油谷津黄・油谷角山</td></tr>
    <tr><td>柳井市</td><td><code>742-00</code><span class="search-alias">74200</span></td><td>24</td><td>ニュータウン南町・片野西</td></tr>
    <tr><td>柳井市</td><td><code>742-01</code><span class="search-alias">74201</span></td><td>1</td><td>日積</td></tr>
    <tr><td>柳井市</td><td><code>742-02</code><span class="search-alias">74202</span></td><td>1</td><td>伊陸</td></tr>
    <tr><td>柳井市</td><td><code>742-13</code><span class="search-alias">74213</span></td><td>3</td><td>旭ケ丘・伊保庄</td></tr>
    <tr><td>柳井市</td><td><code>749-01</code><span class="search-alias">74901</span></td><td>3</td><td>遠崎・神代</td></tr>
    <tr><td>美祢市</td><td><code>750-06</code><span class="search-alias">75006</span></td><td>6</td><td>豊田前町古烏帽子・豊田前町麻生下</td></tr>
    <tr><td>美祢市</td><td><code>754-01</code><span class="search-alias">75401</span></td><td>3</td><td>美東町真名・美東町小野</td></tr>
    <tr><td>美祢市</td><td><code>754-02</code><span class="search-alias">75402</span></td><td>4</td><td>美東町（その他）・美東町長登</td></tr>
    <tr><td>美祢市</td><td><code>754-03</code><span class="search-alias">75403</span></td><td>2</td><td>美東町絵堂・美東町赤</td></tr>
    <tr><td>美祢市</td><td><code>754-05</code><span class="search-alias">75405</span></td><td>4</td><td>秋芳町（その他）・秋芳町岩永下郷</td></tr>
    <tr><td>美祢市</td><td><code>754-06</code><span class="search-alias">75406</span></td><td>3</td><td>秋芳町嘉万・秋芳町青景</td></tr>
    <tr><td>美祢市</td><td><code>759-21</code><span class="search-alias">75921</span></td><td>5</td><td>東厚保町山中・西厚保町本郷</td></tr>
    <tr><td>美祢市</td><td><code>759-22</code><span class="search-alias">75922</span></td><td>8</td><td>伊佐町奥万倉・大嶺町北分</td></tr>
    <tr><td>美祢市</td><td><code>759-23</code><span class="search-alias">75923</span></td><td>2</td><td>於福町上（駅前、岡田、上田代、栗ケ原、下田代、神柳、大明、立石、西寺、平野、古屋、宗済、横道、竜現地）・於福町下（入水、榎田、金山、小杉、砂地、台、西畑、萩原、東中村、平国木、緑ケ丘、宮の前）</td></tr>
    <tr><td>周南市</td><td><code>745-00</code><span class="search-alias">74500</span></td><td>55</td><td>桜馬場通り・代々木通り</td></tr>
    <tr><td>周南市</td><td><code>745-01</code><span class="search-alias">74501</span></td><td>5</td><td>徳山（杉ケ峠）・須々万本郷</td></tr>
    <tr><td>周南市</td><td><code>745-02</code><span class="search-alias">74502</span></td><td>2</td><td>大道理・大向</td></tr>
    <tr><td>周南市</td><td><code>745-03</code><span class="search-alias">74503</span></td><td>4</td><td>鹿野下・鹿野上</td></tr>
    <tr><td>周南市</td><td><code>745-04</code><span class="search-alias">74504</span></td><td>2</td><td>須万・金峰</td></tr>
    <tr><td>周南市</td><td><code>745-05</code><span class="search-alias">74505</span></td><td>3</td><td>中須北・中須南</td></tr>
    <tr><td>周南市</td><td><code>745-06</code><span class="search-alias">74506</span></td><td>23</td><td>熊毛中央町・呼坂本町</td></tr>
    <tr><td>周南市</td><td><code>745-08</code><span class="search-alias">74508</span></td><td>69</td><td>徳山（その他）・一ノ井手</td></tr>
    <tr><td>周南市</td><td><code>745-11</code><span class="search-alias">74511</span></td><td>2</td><td>戸田・湯野</td></tr>
    <tr><td>周南市</td><td><code>746-00</code><span class="search-alias">74600</span></td><td>56</td><td>かせ河原町・西千代田町</td></tr>
    <tr><td>周南市</td><td><code>746-01</code><span class="search-alias">74601</span></td><td>5</td><td>馬神・高瀬</td></tr>
    <tr><td>周南市</td><td><code>747-06</code><span class="search-alias">74706</span></td><td>1</td><td>巣山</td></tr>
    <tr><td>山陽小野田市</td><td><code>756-00</code><span class="search-alias">75600</span></td><td>72</td><td>ひがんだ団地・烏帽子岩団地</td></tr>
    <tr><td>山陽小野田市</td><td><code>756-08</code><span class="search-alias">75608</span></td><td>66</td><td>東須田の木・木戸中ノ町</td></tr>
    <tr><td>山陽小野田市</td><td><code>757-00</code><span class="search-alias">75700</span></td><td>9</td><td>山野井・津布田</td></tr>
    <tr><td>大島郡周防大島町</td><td><code>742-21</code><span class="search-alias">74221</span></td><td>9</td><td>小松開作・東三蒲</td></tr>
    <tr><td>大島郡周防大島町</td><td><code>742-23</code><span class="search-alias">74223</span></td><td>2</td><td>久賀・椋野</td></tr>
    <tr><td>大島郡周防大島町</td><td><code>742-25</code><span class="search-alias">74225</span></td><td>8</td><td>神浦・和佐</td></tr>
    <tr><td>大島郡周防大島町</td><td><code>742-26</code><span class="search-alias">74226</span></td><td>2</td><td>伊保田（小伊保田）・伊保田（両源田）</td></tr>
    <tr><td>大島郡周防大島町</td><td><code>742-27</code><span class="search-alias">74227</span></td><td>6</td><td>津海木・家房</td></tr>
    <tr><td>大島郡周防大島町</td><td><code>742-28</code><span class="search-alias">74228</span></td><td>7</td><td>東安下庄・西安下庄</td></tr>
    <tr><td>大島郡周防大島町</td><td><code>742-29</code><span class="search-alias">74229</span></td><td>4</td><td>地家室（佐連）・西方（船越）</td></tr>
    <tr><td>玖珂郡和木町</td><td><code>740-00</code><span class="search-alias">74000</span></td><td>4</td><td>関ケ浜・和木</td></tr>
    <tr><td>熊毛郡上関町</td><td><code>742-14</code><span class="search-alias">74214</span></td><td>5</td><td>八島・祝島</td></tr>
    <tr><td>熊毛郡田布施町</td><td><code>742-15</code><span class="search-alias">74215</span></td><td>12</td><td>上田布施・麻郷団地</td></tr>
    <tr><td>熊毛郡平生町</td><td><code>742-11</code><span class="search-alias">74211</span></td><td>12</td><td>佐合島・大野南</td></tr>
    <tr><td>阿武郡阿武町</td><td><code>758-06</code><span class="search-alias">75806</span></td><td>3</td><td>福田上・宇生賀</td></tr>
    <tr><td>阿武郡阿武町</td><td><code>759-35</code><span class="search-alias">75935</span></td><td>2</td><td>宇田・惣郷</td></tr>
    <tr><td>阿武郡阿武町</td><td><code>759-36</code><span class="search-alias">75936</span></td><td>3</td><td>奈古・木与</td></tr>
  </tbody>
</table>
</div>

### 徳島県（24 个市区町村，78 个号段，961 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>徳島市</td><td><code>770-00</code><span class="search-alias">77000</span></td><td>41</td><td>南佐古八番町・南佐古六番町</td></tr>
    <tr><td>徳島市</td><td><code>770-08</code><span class="search-alias">77008</span></td><td>48</td><td>中常三島町・北常三島町</td></tr>
    <tr><td>徳島市</td><td><code>770-09</code><span class="search-alias">77009</span></td><td>39</td><td>かちどき橋・西船場町</td></tr>
    <tr><td>徳島市</td><td><code>770-80</code><span class="search-alias">77080</span></td><td>43</td><td>上八万町西山（しらさぎ台）・上八万町（その他）</td></tr>
    <tr><td>徳島市</td><td><code>771-01</code><span class="search-alias">77101</span></td><td>36</td><td>川内町（平石夷野番外）・川内町（平石流通団地）</td></tr>
    <tr><td>徳島市</td><td><code>771-11</code><span class="search-alias">77111</span></td><td>6</td><td>応神町応神産業団地・応神町西貞方</td></tr>
    <tr><td>徳島市</td><td><code>771-42</code><span class="search-alias">77142</span></td><td>7</td><td>丈六町（その他）・丈六町（丈領）</td></tr>
    <tr><td>徳島市</td><td><code>773-00</code><span class="search-alias">77300</span></td><td>1</td><td>大原町（小神子、小神子山）</td></tr>
    <tr><td>徳島市</td><td><code>779-31</code><span class="search-alias">77931</span></td><td>27</td><td>国府町観音寺・国府町北岩延</td></tr>
    <tr><td>鳴門市</td><td><code>771-03</code><span class="search-alias">77103</span></td><td>18</td><td>瀬戸町明神（その他）・瀬戸町北泊（その他）</td></tr>
    <tr><td>鳴門市</td><td><code>772-00</code><span class="search-alias">77200</span></td><td>27</td><td>瀬戸町明神（楠谷、弐軒家、水汲谷）・鳴門町土佐泊浦</td></tr>
    <tr><td>鳴門市</td><td><code>779-02</code><span class="search-alias">77902</span></td><td>14</td><td>大麻町板東（その他）・大麻町板東（西山田）</td></tr>
    <tr><td>鳴門市</td><td><code>779-03</code><span class="search-alias">77903</span></td><td>10</td><td>大麻町牛屋島・大麻町西馬詰</td></tr>
    <tr><td>小松島市</td><td><code>773-00</code><span class="search-alias">77300</span></td><td>27</td><td>和田島町（松田新田）・和田島町（その他）</td></tr>
    <tr><td>阿南市</td><td><code>771-51</code><span class="search-alias">77151</span></td><td>10</td><td>十八女町・大田井町</td></tr>
    <tr><td>阿南市</td><td><code>774-00</code><span class="search-alias">77400</span></td><td>30</td><td>橘町（その他）・上大野町</td></tr>
    <tr><td>阿南市</td><td><code>774-17</code><span class="search-alias">77417</span></td><td>1</td><td>伊島町</td></tr>
    <tr><td>阿南市</td><td><code>779-11</code><span class="search-alias">77911</span></td><td>21</td><td>羽ノ浦町岩脇（奥ノ谷）・羽ノ浦町岩脇（その他）</td></tr>
    <tr><td>阿南市</td><td><code>779-12</code><span class="search-alias">77912</span></td><td>12</td><td>那賀川町みどり台・那賀川町大京原</td></tr>
    <tr><td>阿南市</td><td><code>779-14</code><span class="search-alias">77914</span></td><td>4</td><td>阿瀬比町・山口町</td></tr>
    <tr><td>阿南市</td><td><code>779-15</code><span class="search-alias">77915</span></td><td>1</td><td>新野町</td></tr>
    <tr><td>阿南市</td><td><code>779-16</code><span class="search-alias">77916</span></td><td>3</td><td>橘町（タテアジロ、袴、袴傍示、棒面）・橘町（小勝）</td></tr>
    <tr><td>阿南市</td><td><code>779-17</code><span class="search-alias">77917</span></td><td>2</td><td>椿泊町・椿町</td></tr>
    <tr><td>吉野川市</td><td><code>776-00</code><span class="search-alias">77600</span></td><td>22</td><td>鴨島町呉郷団地・鴨島町喜来乙</td></tr>
    <tr><td>吉野川市</td><td><code>779-33</code><span class="search-alias">77933</span></td><td>7</td><td>川島町三ツ島・川島町宮島</td></tr>
    <tr><td>吉野川市</td><td><code>779-34</code><span class="search-alias">77934</span></td><td>7</td><td>山川町土橋ノ上・山川町川田天神</td></tr>
    <tr><td>吉野川市</td><td><code>779-35</code><span class="search-alias">77935</span></td><td>5</td><td>美郷土井ノ奥・美郷中村中筋</td></tr>
    <tr><td>阿波市</td><td><code>771-14</code><span class="search-alias">77114</span></td><td>3</td><td>吉野町柿原・吉野町五条</td></tr>
    <tr><td>阿波市</td><td><code>771-15</code><span class="search-alias">77115</span></td><td>9</td><td>土成町宮川内・土成町浦池</td></tr>
    <tr><td>阿波市</td><td><code>771-16</code><span class="search-alias">77116</span></td><td>18</td><td>市場町市場（上野段）・市場町香美（その他）</td></tr>
    <tr><td>阿波市</td><td><code>771-17</code><span class="search-alias">77117</span></td><td>8</td><td>市場町犬墓（小竹）・阿波町伊沢谷東縁</td></tr>
    <tr><td>美馬市</td><td><code>771-21</code><span class="search-alias">77121</span></td><td>7</td><td>美馬町（家ノ前、大池、大上、大北、大佐古、大前、岡ノ内、押上、茅原、川ノ上、観音、栗林、黒砂、狙ケ内、猿坂、下白地、白地、炭釜、芹佐古、惣後、惣田、外墓、滝ノ上、立見山、田ノ岡、狙坂、中岡、中野田ノ井、中横尾、長地、西浦、西ノ谷、野田ノ井、橋谷、場シ所、東筋、平尾、平野、藤宇、前坂、水ノ岡、味噌ケ久保、道ノ上、宮ノ岡、南畠、薬師ケ久保、山西屋敷、山橋谷、横尾）・美馬町（鵜飼口、岡、小長谷、小長谷端、笠仏、川縁、荒神、助松、高畑、辰角、谷頭、玉振前、チゲジ、天神東、轟、中黒、中須、中道北、中道南、ノツゴ、ノリコヘ、橋本、東岸ノ下、東段、東宗重、坊僧、丸山、南原、明神原、宗重、薬師）</td></tr>
    <tr><td>美馬市</td><td><code>777-00</code><span class="search-alias">77700</span></td><td>7</td><td>穴吹町三島（舞中島）・穴吹町三島（三谷）</td></tr>
    <tr><td>美馬市</td><td><code>777-03</code><span class="search-alias">77703</span></td><td>3</td><td>木屋平（市初、今丸、尾山、カゴミ、樫原、木中、桑柄、ケヤキヒラ、小日浦、地神滝、菅蔵、杖谷、葛尾、ハジコノ、ビヤガイチ、二戸、三ツ木、貢、南張、向樫原）・木屋平（川上、川上カケ、太合、太合カケ、谷口、谷口カケ、森遠、八幡、弓道）</td></tr>
    <tr><td>美馬市</td><td><code>779-36</code><span class="search-alias">77936</span></td><td>17</td><td>脇町（芋尻、小丸、白木、段、段名、中段、羽出床）・脇町（上中野、下中野、平帽子、舟木）</td></tr>
    <tr><td>美馬市</td><td><code>779-37</code><span class="search-alias">77937</span></td><td>5</td><td>脇町（東赤谷名）・脇町（西赤谷）</td></tr>
    <tr><td>三好市</td><td><code>771-23</code><span class="search-alias">77123</span></td><td>6</td><td>三野町太刀野山・三野町加茂野宮</td></tr>
    <tr><td>三好市</td><td><code>778-00</code><span class="search-alias">77800</span></td><td>19</td><td>池田町西山（乳ノ木道北）・池田町西山（上久保）</td></tr>
    <tr><td>三好市</td><td><code>778-01</code><span class="search-alias">77801</span></td><td>6</td><td>池田町松尾（祖谷温泉、松本３６７−２番地）・西祖谷山村尾井ノ内</td></tr>
    <tr><td>三好市</td><td><code>778-02</code><span class="search-alias">77802</span></td><td>6</td><td>東祖谷麦生土・東祖谷奥の井</td></tr>
    <tr><td>三好市</td><td><code>778-52</code><span class="search-alias">77852</span></td><td>4</td><td>山城町佐連（ミネ畑）・池田町馬路</td></tr>
    <tr><td>三好市</td><td><code>779-48</code><span class="search-alias">77948</span></td><td>7</td><td>井川町野津後流・井川町タクミ田</td></tr>
    <tr><td>三好市</td><td><code>779-51</code><span class="search-alias">77951</span></td><td>9</td><td>池田町松尾（その他）・西祖谷山村小祖谷</td></tr>
    <tr><td>三好市</td><td><code>779-53</code><span class="search-alias">77953</span></td><td>35</td><td>山城町重実（その他）・山城町佐連（その他）</td></tr>
    <tr><td>三好市</td><td><code>779-54</code><span class="search-alias">77954</span></td><td>4</td><td>山城町重実（殿野）・山城町西宇</td></tr>
    <tr><td>勝浦郡勝浦町</td><td><code>771-43</code><span class="search-alias">77143</span></td><td>9</td><td>久国・坂本</td></tr>
    <tr><td>勝浦郡上勝町</td><td><code>771-45</code><span class="search-alias">77145</span></td><td>6</td><td>傍示・福原</td></tr>
    <tr><td>名東郡佐那河内村</td><td><code>771-41</code><span class="search-alias">77141</span></td><td>3</td><td>下・上</td></tr>
    <tr><td>名西郡石井町</td><td><code>779-32</code><span class="search-alias">77932</span></td><td>31</td><td>高川原（加茂野）・高川原（高川原）</td></tr>
    <tr><td>名西郡神山町</td><td><code>771-32</code><span class="search-alias">77132</span></td><td>4</td><td>阿野（二ノ宮）・阿野（宇度木）</td></tr>
    <tr><td>名西郡神山町</td><td><code>771-33</code><span class="search-alias">77133</span></td><td>2</td><td>神領（本野間）・神領（その他）</td></tr>
    <tr><td>名西郡神山町</td><td><code>771-34</code><span class="search-alias">77134</span></td><td>2</td><td>下分・上分</td></tr>
    <tr><td>那賀郡那賀町</td><td><code>771-52</code><span class="search-alias">77152</span></td><td>10</td><td>小仁宇・和食郷</td></tr>
    <tr><td>那賀郡那賀町</td><td><code>771-53</code><span class="search-alias">77153</span></td><td>10</td><td>請ノ谷・井ノ谷</td></tr>
    <tr><td>那賀郡那賀町</td><td><code>771-54</code><span class="search-alias">77154</span></td><td>13</td><td>簗ノ上・大久保</td></tr>
    <tr><td>那賀郡那賀町</td><td><code>771-55</code><span class="search-alias">77155</span></td><td>18</td><td>桧曽根・臼ケ谷</td></tr>
    <tr><td>那賀郡那賀町</td><td><code>771-61</code><span class="search-alias">77161</span></td><td>15</td><td>阿津江・木頭名</td></tr>
    <tr><td>那賀郡那賀町</td><td><code>771-63</code><span class="search-alias">77163</span></td><td>8</td><td>御所谷・丈ケ谷</td></tr>
    <tr><td>那賀郡那賀町</td><td><code>771-64</code><span class="search-alias">77164</span></td><td>5</td><td>木頭和無田・木頭西宇</td></tr>
    <tr><td>那賀郡那賀町</td><td><code>771-65</code><span class="search-alias">77165</span></td><td>2</td><td>木頭北川・木頭折宇</td></tr>
    <tr><td>海部郡牟岐町</td><td><code>775-00</code><span class="search-alias">77500</span></td><td>12</td><td>牟岐浦（その他）・牟岐浦（出羽島）</td></tr>
    <tr><td>海部郡美波町</td><td><code>779-21</code><span class="search-alias">77921</span></td><td>9</td><td>志和岐・西の地</td></tr>
    <tr><td>海部郡美波町</td><td><code>779-23</code><span class="search-alias">77923</span></td><td>8</td><td>日和佐浦・恵比須浜</td></tr>
    <tr><td>海部郡海陽町</td><td><code>775-01</code><span class="search-alias">77501</span></td><td>1</td><td>浅川</td></tr>
    <tr><td>海部郡海陽町</td><td><code>775-02</code><span class="search-alias">77502</span></td><td>6</td><td>四方原・多良</td></tr>
    <tr><td>海部郡海陽町</td><td><code>775-03</code><span class="search-alias">77503</span></td><td>10</td><td>富田・高園</td></tr>
    <tr><td>海部郡海陽町</td><td><code>775-04</code><span class="search-alias">77504</span></td><td>5</td><td>相川・若松</td></tr>
    <tr><td>海部郡海陽町</td><td><code>775-05</code><span class="search-alias">77505</span></td><td>13</td><td>宍喰浦（その他）・宍喰浦（竹ケ島）</td></tr>
    <tr><td>板野郡松茂町</td><td><code>771-02</code><span class="search-alias">77102</span></td><td>11</td><td>笹木野・中喜来</td></tr>
    <tr><td>板野郡北島町</td><td><code>771-02</code><span class="search-alias">77102</span></td><td>8</td><td>太郎八須・新喜来</td></tr>
    <tr><td>板野郡藍住町</td><td><code>771-12</code><span class="search-alias">77112</span></td><td>31</td><td>東中富（長江傍示）・東中富（大塚傍示）</td></tr>
    <tr><td>板野郡板野町</td><td><code>779-01</code><span class="search-alias">77901</span></td><td>18</td><td>大寺（その他）・川端（その他）</td></tr>
    <tr><td>板野郡上板町</td><td><code>771-13</code><span class="search-alias">77113</span></td><td>15</td><td>鍛冶屋原・第十新田</td></tr>
    <tr><td>美馬郡つるぎ町</td><td><code>779-41</code><span class="search-alias">77941</span></td><td>10</td><td>貞光（太田西、太田東、太田東山、小長谷、小山北、柴内、柴山、僧地、僧山）・貞光（大久保、皆瀬川向、捨子谷南、捨子谷北、谷向、中山、西谷、白村）</td></tr>
    <tr><td>美馬郡つるぎ町</td><td><code>779-43</code><span class="search-alias">77943</span></td><td>7</td><td>一宇（出羽、臼木、漆日浦、大屋内、白井、平、明谷）・一宇（漆野瀬、河内、桑平、葛籠、平井、廣澤、法正）</td></tr>
    <tr><td>美馬郡つるぎ町</td><td><code>779-44</code><span class="search-alias">77944</span></td><td>7</td><td>半田（青野、折坂、小井野、高清、坂根、下尾尻、下竹、上蓮、日谷尾）・半田（木ノ内、京都、猿飼、白石、西久保、東久保、平良石）</td></tr>
    <tr><td>三好郡東みよし町</td><td><code>771-25</code><span class="search-alias">77125</span></td><td>3</td><td>足代・東山</td></tr>
    <tr><td>三好郡東みよし町</td><td><code>779-47</code><span class="search-alias">77947</span></td><td>8</td><td>毛田（その他）・毛田（黒長谷）</td></tr>
  </tbody>
</table>
</div>

### 香川県（17 个市区町村，51 个号段，710 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>高松市</td><td><code>760-00</code><span class="search-alias">76000</span></td><td>79</td><td>鶴市町（台山）・サンポート</td></tr>
    <tr><td>高松市</td><td><code>761-01</code><span class="search-alias">76101</span></td><td>11</td><td>牟礼町牟礼・牟礼町大町</td></tr>
    <tr><td>高松市</td><td><code>761-03</code><span class="search-alias">76103</span></td><td>9</td><td>前田東町・前田西町</td></tr>
    <tr><td>高松市</td><td><code>761-04</code><span class="search-alias">76104</span></td><td>11</td><td>十川西町・東植田町</td></tr>
    <tr><td>高松市</td><td><code>761-14</code><span class="search-alias">76114</span></td><td>6</td><td>香南町池内・香南町由佐</td></tr>
    <tr><td>高松市</td><td><code>761-15</code><span class="search-alias">76115</span></td><td>4</td><td>塩江町安原下（第２号）・塩江町安原下（その他）</td></tr>
    <tr><td>高松市</td><td><code>761-16</code><span class="search-alias">76116</span></td><td>6</td><td>塩江町安原下（上小田）・塩江町安原下（炭谷）</td></tr>
    <tr><td>高松市</td><td><code>761-17</code><span class="search-alias">76117</span></td><td>8</td><td>香川町川東下・香川町川東上</td></tr>
    <tr><td>高松市</td><td><code>761-80</code><span class="search-alias">76180</span></td><td>52</td><td>鶴市町（その他）・鬼無町是竹</td></tr>
    <tr><td>高松市</td><td><code>769-01</code><span class="search-alias">76901</span></td><td>5</td><td>国分寺町新居・国分寺町柏原</td></tr>
    <tr><td>丸亀市</td><td><code>761-24</code><span class="search-alias">76124</span></td><td>8</td><td>綾歌町富熊（富士見坂）・綾歌町富熊（その他）</td></tr>
    <tr><td>丸亀市</td><td><code>762-00</code><span class="search-alias">76200</span></td><td>7</td><td>飯山町下法軍寺・飯山町上法軍寺</td></tr>
    <tr><td>丸亀市</td><td><code>763-00</code><span class="search-alias">76300</span></td><td>62</td><td>飯野町東二・飯野町東分</td></tr>
    <tr><td>丸亀市</td><td><code>763-01</code><span class="search-alias">76301</span></td><td>9</td><td>広島町江の浦・広島町小手島</td></tr>
    <tr><td>丸亀市</td><td><code>763-02</code><span class="search-alias">76302</span></td><td>9</td><td>本島町生ノ浜・本島町甲生</td></tr>
    <tr><td>坂出市</td><td><code>762-00</code><span class="search-alias">76200</span></td><td>56</td><td>加茂町（その他）・加茂町甲（氏部）</td></tr>
    <tr><td>善通寺市</td><td><code>765-00</code><span class="search-alias">76500</span></td><td>23</td><td>上吉田町（その他）・善通寺町（その他）</td></tr>
    <tr><td>観音寺市</td><td><code>768-00</code><span class="search-alias">76800</span></td><td>35</td><td>池之尻町・木之郷町</td></tr>
    <tr><td>観音寺市</td><td><code>769-16</code><span class="search-alias">76916</span></td><td>16</td><td>大野原町内野々・大野原町海老済</td></tr>
    <tr><td>さぬき市</td><td><code>761-09</code><span class="search-alias">76109</span></td><td>5</td><td>大川町富田中・大川町富田西</td></tr>
    <tr><td>さぬき市</td><td><code>769-21</code><span class="search-alias">76921</span></td><td>5</td><td>鴨庄・鴨部</td></tr>
    <tr><td>さぬき市</td><td><code>769-23</code><span class="search-alias">76923</span></td><td>15</td><td>造田（オレンジタウン）・寒川町石田西</td></tr>
    <tr><td>さぬき市</td><td><code>769-24</code><span class="search-alias">76924</span></td><td>2</td><td>津田町津田・津田町鶴羽</td></tr>
    <tr><td>東かがわ市</td><td><code>769-25</code><span class="search-alias">76925</span></td><td>11</td><td>落合・小砂</td></tr>
    <tr><td>東かがわ市</td><td><code>769-26</code><span class="search-alias">76926</span></td><td>6</td><td>三本松・横内</td></tr>
    <tr><td>東かがわ市</td><td><code>769-27</code><span class="search-alias">76927</span></td><td>11</td><td>入野山・与田山</td></tr>
    <tr><td>東かがわ市</td><td><code>769-29</code><span class="search-alias">76929</span></td><td>8</td><td>南野・黒羽</td></tr>
    <tr><td>三豊市</td><td><code>767-00</code><span class="search-alias">76700</span></td><td>14</td><td>三野町下高瀬・高瀬町比地中</td></tr>
    <tr><td>三豊市</td><td><code>768-01</code><span class="search-alias">76801</span></td><td>5</td><td>山本町財田西・山本町大野</td></tr>
    <tr><td>三豊市</td><td><code>769-04</code><span class="search-alias">76904</span></td><td>2</td><td>財田町財田中・財田町財田上</td></tr>
    <tr><td>三豊市</td><td><code>769-11</code><span class="search-alias">76911</span></td><td>9</td><td>詫間町志々島・詫間町粟島</td></tr>
    <tr><td>三豊市</td><td><code>769-14</code><span class="search-alias">76914</span></td><td>9</td><td>仁尾町仁尾丁・仁尾町仁尾辛</td></tr>
    <tr><td>三豊市</td><td><code>769-15</code><span class="search-alias">76915</span></td><td>8</td><td>豊中町笠田竹田・豊中町笠田笠岡</td></tr>
    <tr><td>小豆郡土庄町</td><td><code>761-41</code><span class="search-alias">76141</span></td><td>28</td><td>甲、乙（吉ケ浦）・甲、乙（港新町）</td></tr>
    <tr><td>小豆郡土庄町</td><td><code>761-46</code><span class="search-alias">76146</span></td><td>4</td><td>伊喜末（小豊島）・豊島家浦</td></tr>
    <tr><td>小豆郡小豆島町</td><td><code>761-41</code><span class="search-alias">76141</span></td><td>1</td><td>中山（美しの原高原）・中山（蛙子鳴滝）</td></tr>
    <tr><td>小豆郡小豆島町</td><td><code>761-43</code><span class="search-alias">76143</span></td><td>9</td><td>中山（その他）・二面</td></tr>
    <tr><td>小豆郡小豆島町</td><td><code>761-44</code><span class="search-alias">76144</span></td><td>17</td><td>草壁本町・神懸通</td></tr>
    <tr><td>木田郡三木町</td><td><code>761-06</code><span class="search-alias">76106</span></td><td>5</td><td>上高岡・朝倉</td></tr>
    <tr><td>木田郡三木町</td><td><code>761-07</code><span class="search-alias">76107</span></td><td>6</td><td>下高岡・井上</td></tr>
    <tr><td>木田郡三木町</td><td><code>761-08</code><span class="search-alias">76108</span></td><td>3</td><td>井戸・奥山</td></tr>
    <tr><td>香川郡直島町</td><td><code>761-31</code><span class="search-alias">76131</span></td><td>1</td><td>直島町一円</td></tr>
    <tr><td>綾歌郡宇多津町</td><td><code>769-02</code><span class="search-alias">76902</span></td><td>22</td><td>宇多津町の次に番地がくる場合・浜三番丁</td></tr>
    <tr><td>綾歌郡綾川町</td><td><code>761-21</code><span class="search-alias">76121</span></td><td>3</td><td>千疋・畑田</td></tr>
    <tr><td>綾歌郡綾川町</td><td><code>761-22</code><span class="search-alias">76122</span></td><td>8</td><td>枌所東・枌所西</td></tr>
    <tr><td>綾歌郡綾川町</td><td><code>761-23</code><span class="search-alias">76123</span></td><td>6</td><td>羽床下・萱原</td></tr>
    <tr><td>仲多度郡琴平町</td><td><code>766-00</code><span class="search-alias">76600</span></td><td>8</td><td>琴平町の次に１〜４２６番地がくる場合（川東）・琴平町の次に４２７番地以降がくる場合（川西）</td></tr>
    <tr><td>仲多度郡多度津町</td><td><code>764-00</code><span class="search-alias">76400</span></td><td>33</td><td>日の出町・道福寺</td></tr>
    <tr><td>仲多度郡まんのう町</td><td><code>766-00</code><span class="search-alias">76600</span></td><td>15</td><td>吉野下・炭所東</td></tr>
    <tr><td>仲多度郡まんのう町</td><td><code>766-02</code><span class="search-alias">76602</span></td><td>4</td><td>川東・中通</td></tr>
    <tr><td>仲多度郡まんのう町</td><td><code>769-03</code><span class="search-alias">76903</span></td><td>12</td><td>宮田・追上</td></tr>
  </tbody>
</table>
</div>

### 愛媛県（20 个市区町村，99 个号段，1743 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>松山市</td><td><code>790-00</code><span class="search-alias">79000</span></td><td>47</td><td>空港通（１、２丁目）・南堀端町</td></tr>
    <tr><td>松山市</td><td><code>790-08</code><span class="search-alias">79008</span></td><td>58</td><td>道後町（１、２丁目）・道後鷺谷町</td></tr>
    <tr><td>松山市</td><td><code>790-09</code><span class="search-alias">79009</span></td><td>37</td><td>北久米町・市坪西町</td></tr>
    <tr><td>松山市</td><td><code>790-26</code><span class="search-alias">79026</span></td><td>8</td><td>神次郎町・柳谷町</td></tr>
    <tr><td>松山市</td><td><code>791-00</code><span class="search-alias">79100</span></td><td>2</td><td>空港通</td></tr>
    <tr><td>松山市</td><td><code>791-01</code><span class="search-alias">79101</span></td><td>25</td><td>上伊台町・湯の山東</td></tr>
    <tr><td>松山市</td><td><code>791-02</code><span class="search-alias">79102</span></td><td>5</td><td>南梅本町・北梅本町</td></tr>
    <tr><td>松山市</td><td><code>791-11</code><span class="search-alias">79111</span></td><td>24</td><td>久米窪田町・南土居町</td></tr>
    <tr><td>松山市</td><td><code>791-43</code><span class="search-alias">79143</span></td><td>4</td><td>元怒和・津和地</td></tr>
    <tr><td>松山市</td><td><code>791-44</code><span class="search-alias">79144</span></td><td>2</td><td>野忽那・睦月</td></tr>
    <tr><td>松山市</td><td><code>791-45</code><span class="search-alias">79145</span></td><td>11</td><td>中島粟井・中島大浦</td></tr>
    <tr><td>松山市</td><td><code>791-80</code><span class="search-alias">79180</span></td><td>69</td><td>ひばりケ丘・みどりケ丘</td></tr>
    <tr><td>松山市</td><td><code>799-24</code><span class="search-alias">79924</span></td><td>59</td><td>立岩米之野・河野中須賀</td></tr>
    <tr><td>松山市</td><td><code>799-26</code><span class="search-alias">79926</span></td><td>9</td><td>東大栗町・太山寺町</td></tr>
    <tr><td>今治市</td><td><code>792-00</code><span class="search-alias">79200</span></td><td>1</td><td>宮窪町四阪島</td></tr>
    <tr><td>今治市</td><td><code>794-00</code><span class="search-alias">79400</span></td><td>65</td><td>クリエイティブヒルズ・高橋ふれあいの丘</td></tr>
    <tr><td>今治市</td><td><code>794-01</code><span class="search-alias">79401</span></td><td>21</td><td>玉川町與和木・玉川町法界寺</td></tr>
    <tr><td>今治市</td><td><code>794-08</code><span class="search-alias">79408</span></td><td>24</td><td>郷新屋敷町・郷六ケ内町</td></tr>
    <tr><td>今治市</td><td><code>794-11</code><span class="search-alias">79411</span></td><td>3</td><td>関前小大下・関前岡村</td></tr>
    <tr><td>今治市</td><td><code>794-13</code><span class="search-alias">79413</span></td><td>9</td><td>大三島町野々江・大三島町宗方</td></tr>
    <tr><td>今治市</td><td><code>794-14</code><span class="search-alias">79414</span></td><td>4</td><td>上浦町瀬戸・上浦町甘崎</td></tr>
    <tr><td>今治市</td><td><code>794-21</code><span class="search-alias">79421</span></td><td>14</td><td>吉海町幸新田・吉海町椋名</td></tr>
    <tr><td>今治市</td><td><code>794-22</code><span class="search-alias">79422</span></td><td>4</td><td>宮窪町余所国・宮窪町友浦</td></tr>
    <tr><td>今治市</td><td><code>794-23</code><span class="search-alias">79423</span></td><td>5</td><td>伯方町有津・伯方町伊方</td></tr>
    <tr><td>今治市</td><td><code>799-15</code><span class="search-alias">79915</span></td><td>25</td><td>喜田村（番地）・東村（番地）</td></tr>
    <tr><td>今治市</td><td><code>799-16</code><span class="search-alias">79916</span></td><td>8</td><td>朝倉南丙・朝倉南甲</td></tr>
    <tr><td>今治市</td><td><code>799-21</code><span class="search-alias">79921</span></td><td>21</td><td>波止浜（番地）・来島（その他）</td></tr>
    <tr><td>今治市</td><td><code>799-22</code><span class="search-alias">79922</span></td><td>9</td><td>大西町山之内・大西町大井浜</td></tr>
    <tr><td>今治市</td><td><code>799-23</code><span class="search-alias">79923</span></td><td>12</td><td>菊間町河之内・菊間町田之尻</td></tr>
    <tr><td>宇和島市</td><td><code>798-00</code><span class="search-alias">79800</span></td><td>82</td><td>伊吹町（北宇和島町）・伊吹町（その他）</td></tr>
    <tr><td>宇和島市</td><td><code>798-01</code><span class="search-alias">79801</span></td><td>4</td><td>三浦西・三浦東</td></tr>
    <tr><td>宇和島市</td><td><code>798-02</code><span class="search-alias">79802</span></td><td>2</td><td>戸島・蒋渕</td></tr>
    <tr><td>宇和島市</td><td><code>798-11</code><span class="search-alias">79811</span></td><td>28</td><td>三間町土居垣内・三間町三間中間</td></tr>
    <tr><td>宇和島市</td><td><code>798-21</code><span class="search-alias">79821</span></td><td>1</td><td>野川（滑床）</td></tr>
    <tr><td>宇和島市</td><td><code>798-32</code><span class="search-alias">79832</span></td><td>2</td><td>津島町御内・津島町槇川</td></tr>
    <tr><td>宇和島市</td><td><code>798-33</code><span class="search-alias">79833</span></td><td>35</td><td>津島町北灘丁（大日提、小日提）・津島町下畑地（乙を除く）</td></tr>
    <tr><td>宇和島市</td><td><code>799-37</code><span class="search-alias">79937</span></td><td>20</td><td>吉田町鶴間（鶴間団地）・吉田町鶴間（御殿内）</td></tr>
    <tr><td>八幡浜市</td><td><code>796-00</code><span class="search-alias">79600</span></td><td>70</td><td>八幡浜市の次に番地がくる場合・矢野町（その他）</td></tr>
    <tr><td>八幡浜市</td><td><code>796-01</code><span class="search-alias">79601</span></td><td>3</td><td>保内町須川・保内町喜木</td></tr>
    <tr><td>八幡浜市</td><td><code>796-02</code><span class="search-alias">79602</span></td><td>5</td><td>保内町喜木津・保内町川之石</td></tr>
    <tr><td>八幡浜市</td><td><code>796-80</code><span class="search-alias">79680</span></td><td>27</td><td>矢野町（徳雲坊）・川上町川名津</td></tr>
    <tr><td>新居浜市</td><td><code>792-00</code><span class="search-alias">79200</span></td><td>39</td><td>西の土居町・新居浜乙</td></tr>
    <tr><td>新居浜市</td><td><code>792-08</code><span class="search-alias">79208</span></td><td>70</td><td>立川町（立川山を含む）・阿島（その他）</td></tr>
    <tr><td>新居浜市</td><td><code>799-06</code><span class="search-alias">79906</span></td><td>1</td><td>別子山</td></tr>
    <tr><td>西条市</td><td><code>791-05</code><span class="search-alias">79105</span></td><td>28</td><td>小松町石鎚（上戸石）・丹原町田野上方</td></tr>
    <tr><td>西条市</td><td><code>793-00</code><span class="search-alias">79300</span></td><td>51</td><td>下島山乙・下島山甲</td></tr>
    <tr><td>西条市</td><td><code>793-01</code><span class="search-alias">79301</span></td><td>3</td><td>藤之石・荒川</td></tr>
    <tr><td>西条市</td><td><code>793-02</code><span class="search-alias">79302</span></td><td>6</td><td>兎之山・大保木</td></tr>
    <tr><td>西条市</td><td><code>799-11</code><span class="search-alias">79911</span></td><td>11</td><td>小松町石鎚（その他）・小松町石鎚（湯浪）</td></tr>
    <tr><td>西条市</td><td><code>799-13</code><span class="search-alias">79913</span></td><td>37</td><td>高田（正法寺）・高田（その他）</td></tr>
    <tr><td>大洲市</td><td><code>795-00</code><span class="search-alias">79500</span></td><td>54</td><td>平野町平地（その他）・平野町平地（横野）</td></tr>
    <tr><td>大洲市</td><td><code>797-15</code><span class="search-alias">79715</span></td><td>8</td><td>肱川町名荷谷・肱川町山鳥坂</td></tr>
    <tr><td>大洲市</td><td><code>797-16</code><span class="search-alias">79716</span></td><td>8</td><td>河辺町山鳥坂・河辺町横山</td></tr>
    <tr><td>大洲市</td><td><code>799-34</code><span class="search-alias">79934</span></td><td>30</td><td>長浜町下須戒甲・長浜町上老松甲</td></tr>
    <tr><td>伊予市</td><td><code>791-32</code><span class="search-alias">79132</span></td><td>6</td><td>中山町出渕（豊岡・東町）・中山町中山（その他）</td></tr>
    <tr><td>伊予市</td><td><code>799-31</code><span class="search-alias">79931</span></td><td>25</td><td>上唐川・下吾川</td></tr>
    <tr><td>伊予市</td><td><code>799-32</code><span class="search-alias">79932</span></td><td>3</td><td>双海町高野川・双海町上灘</td></tr>
    <tr><td>伊予市</td><td><code>799-33</code><span class="search-alias">79933</span></td><td>4</td><td>双海町串（その他）・双海町串（上浜）</td></tr>
    <tr><td>四国中央市</td><td><code>799-01</code><span class="search-alias">79901</span></td><td>14</td><td>川之江町余木・川之江町長須</td></tr>
    <tr><td>四国中央市</td><td><code>799-03</code><span class="search-alias">79903</span></td><td>4</td><td>新宮町新瀬川・新宮町上山</td></tr>
    <tr><td>四国中央市</td><td><code>799-04</code><span class="search-alias">79904</span></td><td>18</td><td>豊岡町五良野・豊岡町長田</td></tr>
    <tr><td>四国中央市</td><td><code>799-06</code><span class="search-alias">79906</span></td><td>5</td><td>金砂町小川山・富郷町寒川山</td></tr>
    <tr><td>四国中央市</td><td><code>799-07</code><span class="search-alias">79907</span></td><td>13</td><td>土居町蕪崎・土居町小林</td></tr>
    <tr><td>西予市</td><td><code>796-09</code><span class="search-alias">79609</span></td><td>15</td><td>三瓶町蔵貫浦・三瓶町有太刀</td></tr>
    <tr><td>西予市</td><td><code>797-00</code><span class="search-alias">79700</span></td><td>42</td><td>宇和町ひまわり・宇和町田苗真土</td></tr>
    <tr><td>西予市</td><td><code>797-01</code><span class="search-alias">79701</span></td><td>3</td><td>明浜町俵津・明浜町狩浜</td></tr>
    <tr><td>西予市</td><td><code>797-02</code><span class="search-alias">79702</span></td><td>3</td><td>明浜町田之浜・明浜町宮野浦</td></tr>
    <tr><td>西予市</td><td><code>797-11</code><span class="search-alias">79711</span></td><td>7</td><td>野村町鳥鹿野・野村町四郎谷</td></tr>
    <tr><td>西予市</td><td><code>797-12</code><span class="search-alias">79712</span></td><td>7</td><td>野村町富野川・野村町阿下</td></tr>
    <tr><td>西予市</td><td><code>797-13</code><span class="search-alias">79713</span></td><td>8</td><td>野村町予子林・野村町中通川</td></tr>
    <tr><td>西予市</td><td><code>797-14</code><span class="search-alias">79714</span></td><td>4</td><td>野村町大野ケ原・野村町惣川</td></tr>
    <tr><td>西予市</td><td><code>797-17</code><span class="search-alias">79717</span></td><td>12</td><td>城川町川津南・城川町野井川</td></tr>
    <tr><td>東温市</td><td><code>791-02</code><span class="search-alias">79102</span></td><td>16</td><td>志津川南・南野田</td></tr>
    <tr><td>東温市</td><td><code>791-03</code><span class="search-alias">79103</span></td><td>11</td><td>則之内丙・則之内甲</td></tr>
    <tr><td>越智郡上島町</td><td><code>794-24</code><span class="search-alias">79424</span></td><td>1</td><td>岩城</td></tr>
    <tr><td>越智郡上島町</td><td><code>794-25</code><span class="search-alias">79425</span></td><td>20</td><td>魚島一番耕地・魚島二番耕地</td></tr>
    <tr><td>上浮穴郡久万高原町</td><td><code>791-12</code><span class="search-alias">79112</span></td><td>14</td><td>下畑野川・上畑野川</td></tr>
    <tr><td>上浮穴郡久万高原町</td><td><code>791-15</code><span class="search-alias">79115</span></td><td>10</td><td>日野浦・黒藤川</td></tr>
    <tr><td>上浮穴郡久万高原町</td><td><code>791-17</code><span class="search-alias">79117</span></td><td>10</td><td>相の木・河の子</td></tr>
    <tr><td>上浮穴郡久万高原町</td><td><code>791-18</code><span class="search-alias">79118</span></td><td>3</td><td>柳井川・中津</td></tr>
    <tr><td>伊予郡松前町</td><td><code>791-31</code><span class="search-alias">79131</span></td><td>21</td><td>西高柳・西古泉</td></tr>
    <tr><td>伊予郡砥部町</td><td><code>791-21</code><span class="search-alias">79121</span></td><td>28</td><td>高尾田（砥部団地）・高尾田（上野団地）</td></tr>
    <tr><td>伊予郡砥部町</td><td><code>791-22</code><span class="search-alias">79122</span></td><td>7</td><td>多居谷・中野川</td></tr>
    <tr><td>喜多郡内子町</td><td><code>791-33</code><span class="search-alias">79133</span></td><td>17</td><td>大瀬中央（鵜川、大久保、乙成、中野、本町１〜３）・大瀬北（乙影山、熊の滝、甲影山、程内）</td></tr>
    <tr><td>喜多郡内子町</td><td><code>791-35</code><span class="search-alias">79135</span></td><td>14</td><td>小田深山・上田渡</td></tr>
    <tr><td>喜多郡内子町</td><td><code>795-03</code><span class="search-alias">79503</span></td><td>9</td><td>五十崎・大久喜</td></tr>
    <tr><td>西宇和郡伊方町</td><td><code>796-03</code><span class="search-alias">79603</span></td><td>12</td><td>仁田之浜・中之浜</td></tr>
    <tr><td>西宇和郡伊方町</td><td><code>796-04</code><span class="search-alias">79604</span></td><td>2</td><td>九町・二見</td></tr>
    <tr><td>西宇和郡伊方町</td><td><code>796-05</code><span class="search-alias">79605</span></td><td>6</td><td>塩成・志津</td></tr>
    <tr><td>西宇和郡伊方町</td><td><code>796-06</code><span class="search-alias">79606</span></td><td>5</td><td>川之浜・田部</td></tr>
    <tr><td>西宇和郡伊方町</td><td><code>796-08</code><span class="search-alias">79608</span></td><td>14</td><td>大佐田・二名津</td></tr>
    <tr><td>北宇和郡松野町</td><td><code>798-21</code><span class="search-alias">79821</span></td><td>10</td><td>奥野川・延野々</td></tr>
    <tr><td>北宇和郡鬼北町</td><td><code>798-13</code><span class="search-alias">79813</span></td><td>38</td><td>奈良（その他）・近永（本町）</td></tr>
    <tr><td>北宇和郡鬼北町</td><td><code>798-15</code><span class="search-alias">79815</span></td><td>7</td><td>父野川中・父野川下</td></tr>
    <tr><td>南宇和郡愛南町</td><td><code>798-37</code><span class="search-alias">79837</span></td><td>8</td><td>須ノ川・魚神山</td></tr>
    <tr><td>南宇和郡愛南町</td><td><code>798-41</code><span class="search-alias">79841</span></td><td>19</td><td>御荘和口・御荘菊川</td></tr>
    <tr><td>南宇和郡愛南町</td><td><code>798-42</code><span class="search-alias">79842</span></td><td>18</td><td>大成川・武者泊</td></tr>
    <tr><td>南宇和郡愛南町</td><td><code>798-43</code><span class="search-alias">79843</span></td><td>12</td><td>蓮乗寺・柿ノ浦</td></tr>
    <tr><td>南宇和郡愛南町</td><td><code>798-44</code><span class="search-alias">79844</span></td><td>8</td><td>上大道・一本松</td></tr>
  </tbody>
</table>
</div>

### 高知県（34 个市区町村，98 个号段，1692 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>高知市</td><td><code>780-00</code><span class="search-alias">78000</span></td><td>38</td><td>愛宕山南町・西秦泉寺</td></tr>
    <tr><td>高知市</td><td><code>780-08</code><span class="search-alias">78008</span></td><td>20</td><td>南はりまや町・はりまや町</td></tr>
    <tr><td>高知市</td><td><code>780-09</code><span class="search-alias">78009</span></td><td>68</td><td>西塚ノ原・一ツ橋町</td></tr>
    <tr><td>高知市</td><td><code>780-80</code><span class="search-alias">78080</span></td><td>52</td><td>鴨部（その他）・大谷公園町</td></tr>
    <tr><td>高知市</td><td><code>781-00</code><span class="search-alias">78100</span></td><td>16</td><td>薊野西町・薊野中町</td></tr>
    <tr><td>高知市</td><td><code>781-01</code><span class="search-alias">78101</span></td><td>4</td><td>仁井田・十津</td></tr>
    <tr><td>高知市</td><td><code>781-02</code><span class="search-alias">78102</span></td><td>14</td><td>長浜蒔絵台・瀬戸南町</td></tr>
    <tr><td>高知市</td><td><code>781-03</code><span class="search-alias">78103</span></td><td>15</td><td>春野町西諸木・春野町東諸木</td></tr>
    <tr><td>高知市</td><td><code>781-08</code><span class="search-alias">78108</span></td><td>13</td><td>日の出町・稲荷町</td></tr>
    <tr><td>高知市</td><td><code>781-31</code><span class="search-alias">78131</span></td><td>18</td><td>鏡大河内・鏡柿ノ又</td></tr>
    <tr><td>高知市</td><td><code>781-32</code><span class="search-alias">78132</span></td><td>10</td><td>土佐山桑尾・土佐山東川</td></tr>
    <tr><td>高知市</td><td><code>781-51</code><span class="search-alias">78151</span></td><td>8</td><td>介良（その他）・大津甲</td></tr>
    <tr><td>高知市</td><td><code>781-80</code><span class="search-alias">78180</span></td><td>10</td><td>南ノ丸町・北新田町</td></tr>
    <tr><td>高知市</td><td><code>781-81</code><span class="search-alias">78181</span></td><td>22</td><td>一宮しなね・一宮南町</td></tr>
    <tr><td>室戸市</td><td><code>781-67</code><span class="search-alias">78167</span></td><td>2</td><td>羽根町甲・羽根町乙</td></tr>
    <tr><td>室戸市</td><td><code>781-68</code><span class="search-alias">78168</span></td><td>3</td><td>吉良川町乙・吉良川町丙</td></tr>
    <tr><td>室戸市</td><td><code>781-71</code><span class="search-alias">78171</span></td><td>10</td><td>浮津二番町・浮津三番町</td></tr>
    <tr><td>室戸市</td><td><code>781-72</code><span class="search-alias">78172</span></td><td>1</td><td>佐喜浜町</td></tr>
    <tr><td>安芸市</td><td><code>784-00</code><span class="search-alias">78400</span></td><td>42</td><td>安芸ノ川乙・安芸ノ川甲</td></tr>
    <tr><td>安芸市</td><td><code>784-02</code><span class="search-alias">78402</span></td><td>8</td><td>奈比賀・大井甲</td></tr>
    <tr><td>南国市</td><td><code>783-00</code><span class="search-alias">78300</span></td><td>78</td><td>岡豊町常通寺島・日章あけぼの</td></tr>
    <tr><td>土佐市</td><td><code>781-11</code><span class="search-alias">78111</span></td><td>33</td><td>宇佐町福島・宇佐町宇佐</td></tr>
    <tr><td>須崎市</td><td><code>785-00</code><span class="search-alias">78500</span></td><td>51</td><td>大間西町・桑田山甲</td></tr>
    <tr><td>須崎市</td><td><code>785-01</code><span class="search-alias">78501</span></td><td>11</td><td>浦ノ内東分（鳴無・坂内）・浦ノ内東分（その他）</td></tr>
    <tr><td>宿毛市</td><td><code>788-00</code><span class="search-alias">78800</span></td><td>48</td><td>橋上町還住薮・橋上町奥奈路</td></tr>
    <tr><td>宿毛市</td><td><code>788-02</code><span class="search-alias">78802</span></td><td>12</td><td>小筑紫町都賀ノ川・小筑紫町内外ノ浦</td></tr>
    <tr><td>宿毛市</td><td><code>788-06</code><span class="search-alias">78806</span></td><td>3</td><td>沖の島町鵜来島・沖の島町母島</td></tr>
    <tr><td>宿毛市</td><td><code>788-07</code><span class="search-alias">78807</span></td><td>6</td><td>平田町戸内・山奈町芳奈</td></tr>
    <tr><td>土佐清水市</td><td><code>787-02</code><span class="search-alias">78702</span></td><td>5</td><td>下ノ加江・久百々</td></tr>
    <tr><td>土佐清水市</td><td><code>787-03</code><span class="search-alias">78703</span></td><td>37</td><td>加久見（その他）・グリーンハイツ</td></tr>
    <tr><td>土佐清水市</td><td><code>787-04</code><span class="search-alias">78704</span></td><td>7</td><td>下益野・三崎浦</td></tr>
    <tr><td>土佐清水市</td><td><code>787-05</code><span class="search-alias">78705</span></td><td>8</td><td>宗呂甲・宗呂丙</td></tr>
    <tr><td>四万十市</td><td><code>787-00</code><span class="search-alias">78700</span></td><td>42</td><td>中村丸の内（丸の内ハイランド）・中村丸の内（その他）</td></tr>
    <tr><td>四万十市</td><td><code>787-01</code><span class="search-alias">78701</span></td><td>14</td><td>津蔵渕・坂本</td></tr>
    <tr><td>四万十市</td><td><code>787-06</code><span class="search-alias">78706</span></td><td>5</td><td>江ノ村・楠島</td></tr>
    <tr><td>四万十市</td><td><code>787-07</code><span class="search-alias">78707</span></td><td>6</td><td>上ノ土居・生ノ川</td></tr>
    <tr><td>四万十市</td><td><code>787-11</code><span class="search-alias">78711</span></td><td>9</td><td>中村（大用寺）・奥鴨川</td></tr>
    <tr><td>四万十市</td><td><code>787-12</code><span class="search-alias">78712</span></td><td>10</td><td>勝間（その他）・勝間（勝間川）</td></tr>
    <tr><td>四万十市</td><td><code>787-13</code><span class="search-alias">78713</span></td><td>6</td><td>西土佐奥屋内・西土佐口屋内</td></tr>
    <tr><td>四万十市</td><td><code>787-14</code><span class="search-alias">78714</span></td><td>4</td><td>伊才原・蕨岡乙</td></tr>
    <tr><td>四万十市</td><td><code>787-15</code><span class="search-alias">78715</span></td><td>10</td><td>大西ノ川・小西ノ川</td></tr>
    <tr><td>四万十市</td><td><code>787-16</code><span class="search-alias">78716</span></td><td>15</td><td>西土佐西ケ方・西土佐下家地</td></tr>
    <tr><td>香南市</td><td><code>781-52</code><span class="search-alias">78152</span></td><td>21</td><td>野市町みどり野東・野市町みどり野</td></tr>
    <tr><td>香南市</td><td><code>781-53</code><span class="search-alias">78153</span></td><td>3</td><td>香我美町徳王子・香我美町岸本</td></tr>
    <tr><td>香南市</td><td><code>781-54</code><span class="search-alias">78154</span></td><td>14</td><td>香我美町口西川・香我美町奥西川</td></tr>
    <tr><td>香南市</td><td><code>781-56</code><span class="search-alias">78156</span></td><td>14</td><td>夜須町夜須川・夜須町上夜須</td></tr>
    <tr><td>香美市</td><td><code>781-42</code><span class="search-alias">78142</span></td><td>35</td><td>香北町日ノ御子・香北町朴ノ木</td></tr>
    <tr><td>香美市</td><td><code>781-44</code><span class="search-alias">78144</span></td><td>11</td><td>物部町山崎（その他）・物部町中谷川</td></tr>
    <tr><td>香美市</td><td><code>781-45</code><span class="search-alias">78145</span></td><td>11</td><td>物部町楮佐古・物部町五王堂</td></tr>
    <tr><td>香美市</td><td><code>781-46</code><span class="search-alias">78146</span></td><td>5</td><td>物部町山崎（桑ノ川）・物部町岡ノ内</td></tr>
    <tr><td>香美市</td><td><code>782-00</code><span class="search-alias">78200</span></td><td>61</td><td>土佐山田町楠目（油石、前行、談議所、中村、平田、伏原、予岳）・土佐山田町山田（小島、八王子、原）</td></tr>
    <tr><td>香美市</td><td><code>784-00</code><span class="search-alias">78400</span></td><td>1</td><td>物部町中津尾</td></tr>
    <tr><td>香美市</td><td><code>789-05</code><span class="search-alias">78905</span></td><td>7</td><td>土佐山田町平山（岡田丸、双子岩、向田）・土佐山田町北滝本</td></tr>
    <tr><td>安芸郡東洋町</td><td><code>781-73</code><span class="search-alias">78173</span></td><td>5</td><td>野根丙・野根丁</td></tr>
    <tr><td>安芸郡東洋町</td><td><code>781-74</code><span class="search-alias">78174</span></td><td>4</td><td>生見・甲浦</td></tr>
    <tr><td>安芸郡奈半利町</td><td><code>781-64</code><span class="search-alias">78164</span></td><td>4</td><td>甲・乙</td></tr>
    <tr><td>安芸郡田野町</td><td><code>781-64</code><span class="search-alias">78164</span></td><td>1</td><td>田野町一円</td></tr>
    <tr><td>安芸郡安田町</td><td><code>781-64</code><span class="search-alias">78164</span></td><td>18</td><td>日々入・内京坊</td></tr>
    <tr><td>安芸郡北川村</td><td><code>781-64</code><span class="search-alias">78164</span></td><td>21</td><td>久江ノ上・野友甲</td></tr>
    <tr><td>安芸郡馬路村</td><td><code>781-62</code><span class="search-alias">78162</span></td><td>3</td><td>魚梁瀬・馬路</td></tr>
    <tr><td>安芸郡芸西村</td><td><code>781-57</code><span class="search-alias">78157</span></td><td>9</td><td>西分乙・和食甲</td></tr>
    <tr><td>長岡郡本山町</td><td><code>781-36</code><span class="search-alias">78136</span></td><td>24</td><td>北山丙・瓜生野</td></tr>
    <tr><td>長岡郡大豊町</td><td><code>789-01</code><span class="search-alias">78901</span></td><td>19</td><td>大平（その他）・大滝（その他）</td></tr>
    <tr><td>長岡郡大豊町</td><td><code>789-02</code><span class="search-alias">78902</span></td><td>21</td><td>梶ケ内（石堂、佐賀井）・寺内（大田口）</td></tr>
    <tr><td>長岡郡大豊町</td><td><code>789-03</code><span class="search-alias">78903</span></td><td>19</td><td>葛原（その他）・津家（桧生）</td></tr>
    <tr><td>長岡郡大豊町</td><td><code>789-04</code><span class="search-alias">78904</span></td><td>3</td><td>葛原（千野々）・立川下名</td></tr>
    <tr><td>土佐郡土佐町</td><td><code>781-33</code><span class="search-alias">78133</span></td><td>7</td><td>東石原・西石原</td></tr>
    <tr><td>土佐郡土佐町</td><td><code>781-34</code><span class="search-alias">78134</span></td><td>10</td><td>宮古野・南泉</td></tr>
    <tr><td>土佐郡土佐町</td><td><code>781-35</code><span class="search-alias">78135</span></td><td>6</td><td>上津川・井尻</td></tr>
    <tr><td>土佐郡土佐町</td><td><code>781-37</code><span class="search-alias">78137</span></td><td>2</td><td>柚ノ木・南川</td></tr>
    <tr><td>土佐郡大川村</td><td><code>781-37</code><span class="search-alias">78137</span></td><td>18</td><td>船戸（その他）・船戸（桃ケ谷）</td></tr>
    <tr><td>吾川郡いの町</td><td><code>781-21</code><span class="search-alias">78121</span></td><td>39</td><td>いの町の次に番地がくる場合・内野北町</td></tr>
    <tr><td>吾川郡いの町</td><td><code>781-23</code><span class="search-alias">78123</span></td><td>10</td><td>小川西津賀才・小川樅ノ木山</td></tr>
    <tr><td>吾川郡いの町</td><td><code>781-24</code><span class="search-alias">78124</span></td><td>2</td><td>上八川甲（枝川、大久保、木ノ瀬、土居、西川、本郷、柚ノ木野）・上八川丙（柿薮、小申田、津賀谷、寺野、古江、連行）</td></tr>
    <tr><td>吾川郡いの町</td><td><code>781-25</code><span class="search-alias">78125</span></td><td>2</td><td>清水下分（馬路、大野、川口、日比原、槇川、松ノ木）・清水上分（伊守川、川窪、敷槇、土居、程野）</td></tr>
    <tr><td>吾川郡いの町</td><td><code>781-26</code><span class="search-alias">78126</span></td><td>11</td><td>越裏門・脇ノ山</td></tr>
    <tr><td>吾川郡仁淀川町</td><td><code>781-15</code><span class="search-alias">78115</span></td><td>25</td><td>峯岩戸・藤ノ野</td></tr>
    <tr><td>吾川郡仁淀川町</td><td><code>781-16</code><span class="search-alias">78116</span></td><td>28</td><td>用居乙（瓜生野、折尾、桧谷）・用居甲（出丸、舟形、用居）</td></tr>
    <tr><td>吾川郡仁淀川町</td><td><code>781-17</code><span class="search-alias">78117</span></td><td>20</td><td>名野川大平・上名野川</td></tr>
    <tr><td>吾川郡仁淀川町</td><td><code>781-18</code><span class="search-alias">78118</span></td><td>4</td><td>別枝・高瀬</td></tr>
    <tr><td>吾川郡仁淀川町</td><td><code>781-19</code><span class="search-alias">78119</span></td><td>5</td><td>長者丙・長者乙</td></tr>
    <tr><td>高岡郡中土佐町</td><td><code>789-13</code><span class="search-alias">78913</span></td><td>5</td><td>上ノ加江・矢井賀甲</td></tr>
    <tr><td>高岡郡中土佐町</td><td><code>789-14</code><span class="search-alias">78914</span></td><td>19</td><td>大野見島ノ川・大野見神母野</td></tr>
    <tr><td>高岡郡佐川町</td><td><code>789-12</code><span class="search-alias">78912</span></td><td>24</td><td>川ノ内組・二ツ野</td></tr>
    <tr><td>高岡郡越知町</td><td><code>781-13</code><span class="search-alias">78113</span></td><td>30</td><td>鎌井田日ノ浦・鎌井田清助</td></tr>
    <tr><td>高岡郡檮原町</td><td><code>785-06</code><span class="search-alias">78506</span></td><td>48</td><td>上西の川・初瀬本村</td></tr>
    <tr><td>高岡郡檮原町</td><td><code>785-07</code><span class="search-alias">78507</span></td><td>6</td><td>久保谷・家籠戸</td></tr>
    <tr><td>高岡郡日高村</td><td><code>781-21</code><span class="search-alias">78121</span></td><td>13</td><td>名越屋・宮ノ谷</td></tr>
    <tr><td>高岡郡津野町</td><td><code>785-02</code><span class="search-alias">78502</span></td><td>20</td><td>貝ノ川床鍋・杉ノ川甲</td></tr>
    <tr><td>高岡郡津野町</td><td><code>785-04</code><span class="search-alias">78504</span></td><td>3</td><td>桑ケ市・烏出川</td></tr>
    <tr><td>高岡郡津野町</td><td><code>785-05</code><span class="search-alias">78505</span></td><td>5</td><td>芳生野丙・芳生野甲</td></tr>
    <tr><td>高岡郡四万十町</td><td><code>786-00</code><span class="search-alias">78600</span></td><td>83</td><td>興津（その他）・窪川中津川</td></tr>
    <tr><td>高岡郡四万十町</td><td><code>786-03</code><span class="search-alias">78603</span></td><td>21</td><td>大正（葛籠川、轟崎を含む）・大正中津川</td></tr>
    <tr><td>高岡郡四万十町</td><td><code>786-05</code><span class="search-alias">78605</span></td><td>21</td><td>昭和（その他）・十和川口</td></tr>
    <tr><td>幡多郡大月町</td><td><code>788-03</code><span class="search-alias">78803</span></td><td>26</td><td>古満目・周防形</td></tr>
    <tr><td>幡多郡三原村</td><td><code>787-08</code><span class="search-alias">78708</span></td><td>14</td><td>上下長谷・下長谷</td></tr>
    <tr><td>幡多郡黒潮町</td><td><code>789-17</code><span class="search-alias">78917</span></td><td>20</td><td>佐賀（その他）・佐賀（坂折）</td></tr>
    <tr><td>幡多郡黒潮町</td><td><code>789-19</code><span class="search-alias">78919</span></td><td>20</td><td>上田の口・大方橘川</td></tr>
  </tbody>
</table>
</div>

### 福岡県（72 个市区町村，148 个号段，3307 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>北九州市門司区</td><td><code>800-00</code><span class="search-alias">80000</span></td><td>55</td><td>葛葉（２、３丁目）・大里桜ケ丘</td></tr>
    <tr><td>北九州市門司区</td><td><code>800-01</code><span class="search-alias">80001</span></td><td>10</td><td>新門司北・吉志新町</td></tr>
    <tr><td>北九州市門司区</td><td><code>801-08</code><span class="search-alias">80108</span></td><td>45</td><td>田野浦海岸・丸山吉野町</td></tr>
    <tr><td>北九州市若松区</td><td><code>808-00</code><span class="search-alias">80800</span></td><td>54</td><td>小竹（１〜１９５３、３００６〜３００８番地、相川、鬼ケ坂、唐木、椿、脇ノ浦）・赤岩町（その他）</td></tr>
    <tr><td>北九州市若松区</td><td><code>808-01</code><span class="search-alias">80801</span></td><td>33</td><td>小竹（その他）・小敷ひびきの</td></tr>
    <tr><td>北九州市戸畑区</td><td><code>804-00</code><span class="search-alias">80400</span></td><td>48</td><td>中原（先の浜）・西鞘ケ谷町</td></tr>
    <tr><td>北九州市小倉北区</td><td><code>802-00</code><span class="search-alias">80200</span></td><td>62</td><td>片野新町・赤坂海岸</td></tr>
    <tr><td>北九州市小倉北区</td><td><code>803-08</code><span class="search-alias">80308</span></td><td>46</td><td>鋳物師町・朝日ケ丘</td></tr>
    <tr><td>北九州市小倉南区</td><td><code>800-02</code><span class="search-alias">80002</span></td><td>52</td><td>吉田にれの木坂・長野（番地）</td></tr>
    <tr><td>北九州市小倉南区</td><td><code>800-03</code><span class="search-alias">80003</span></td><td>1</td><td>空港北町</td></tr>
    <tr><td>北九州市小倉南区</td><td><code>802-00</code><span class="search-alias">80200</span></td><td>1</td><td></td></tr>
    <tr><td>北九州市小倉南区</td><td><code>802-08</code><span class="search-alias">80208</span></td><td>27</td><td>横代北町・蜷田若園</td></tr>
    <tr><td>北九州市小倉南区</td><td><code>802-09</code><span class="search-alias">80209</span></td><td>15</td><td>志井鷹羽台・徳力新町</td></tr>
    <tr><td>北九州市小倉南区</td><td><code>803-01</code><span class="search-alias">80301</span></td><td>10</td><td>母原（紫水団地）・石原町</td></tr>
    <tr><td>北九州市小倉南区</td><td><code>803-02</code><span class="search-alias">80302</span></td><td>17</td><td>徳吉東・長行東</td></tr>
    <tr><td>北九州市八幡東区</td><td><code>805-00</code><span class="search-alias">80500</span></td><td>63</td><td>前田（大字）・尾倉（大字）</td></tr>
    <tr><td>北九州市八幡西区</td><td><code>806-00</code><span class="search-alias">80600</span></td><td>60</td><td>南八千代町・東王子町</td></tr>
    <tr><td>北九州市八幡西区</td><td><code>807-00</code><span class="search-alias">80700</span></td><td>13</td><td>下上津役元町・町上津役西</td></tr>
    <tr><td>北九州市八幡西区</td><td><code>807-08</code><span class="search-alias">80708</span></td><td>59</td><td>浅川（番地）・折尾（番地）</td></tr>
    <tr><td>北九州市八幡西区</td><td><code>807-11</code><span class="search-alias">80711</span></td><td>29</td><td>茶屋の原・馬場山緑</td></tr>
    <tr><td>北九州市八幡西区</td><td><code>807-12</code><span class="search-alias">80712</span></td><td>6</td><td>木屋瀬東・星ケ丘</td></tr>
    <tr><td>福岡市東区</td><td><code>811-02</code><span class="search-alias">81102</span></td><td>12</td><td>美和台新町・奈多団地</td></tr>
    <tr><td>福岡市東区</td><td><code>811-03</code><span class="search-alias">81103</span></td><td>5</td><td>西戸崎・志賀島</td></tr>
    <tr><td>福岡市東区</td><td><code>812-00</code><span class="search-alias">81200</span></td><td>14</td><td>松島（１、２丁目）・二又瀬新町</td></tr>
    <tr><td>福岡市東区</td><td><code>813-00</code><span class="search-alias">81300</span></td><td>31</td><td>みどりが丘・みなと香椎</td></tr>
    <tr><td>福岡市博多区</td><td><code>810-08</code><span class="search-alias">81008</span></td><td>2</td><td>中洲中島町・中洲</td></tr>
    <tr><td>福岡市博多区</td><td><code>812-00</code><span class="search-alias">81200</span></td><td>42</td><td>博多駅中央街・吉塚本町</td></tr>
    <tr><td>福岡市博多区</td><td><code>812-08</code><span class="search-alias">81208</span></td><td>34</td><td>東平尾公園・南八幡町</td></tr>
    <tr><td>福岡市中央区</td><td><code>810-00</code><span class="search-alias">81000</span></td><td>53</td><td>平尾浄水町・梅光園団地</td></tr>
    <tr><td>福岡市南区</td><td><code>811-13</code><span class="search-alias">81113</span></td><td>25</td><td>弥永団地・横手南町</td></tr>
    <tr><td>福岡市南区</td><td><code>815-00</code><span class="search-alias">81500</span></td><td>24</td><td>大橋団地・若久団地</td></tr>
    <tr><td>福岡市西区</td><td><code>819-00</code><span class="search-alias">81900</span></td><td>37</td><td>橋本（大字）・下山門団地</td></tr>
    <tr><td>福岡市西区</td><td><code>819-01</code><span class="search-alias">81901</span></td><td>9</td><td>今宿上ノ原・今宿駅前</td></tr>
    <tr><td>福岡市西区</td><td><code>819-02</code><span class="search-alias">81902</span></td><td>5</td><td>玄界島・宮浦</td></tr>
    <tr><td>福岡市西区</td><td><code>819-03</code><span class="search-alias">81903</span></td><td>22</td><td>宇田川原・九大新町</td></tr>
    <tr><td>福岡市城南区</td><td><code>814-01</code><span class="search-alias">81401</span></td><td>27</td><td>宝台団地・荒江団地</td></tr>
    <tr><td>福岡市早良区</td><td><code>811-11</code><span class="search-alias">81111</span></td><td>14</td><td>小笠木・東入部</td></tr>
    <tr><td>福岡市早良区</td><td><code>814-00</code><span class="search-alias">81400</span></td><td>20</td><td>有田団地・室住団地</td></tr>
    <tr><td>福岡市早良区</td><td><code>814-01</code><span class="search-alias">81401</span></td><td>12</td><td>星の原団地・四箇田団地</td></tr>
    <tr><td>大牟田市</td><td><code>836-00</code><span class="search-alias">83600</span></td><td>71</td><td>東萩尾町・早米来町</td></tr>
    <tr><td>大牟田市</td><td><code>836-08</code><span class="search-alias">83608</span></td><td>69</td><td>延命寺町・臼井新町</td></tr>
    <tr><td>大牟田市</td><td><code>837-09</code><span class="search-alias">83709</span></td><td>23</td><td>中白川町・下白川町</td></tr>
    <tr><td>久留米市</td><td><code>830-00</code><span class="search-alias">83000</span></td><td>67</td><td>荒木町下荒木・大善寺町宮本</td></tr>
    <tr><td>久留米市</td><td><code>830-01</code><span class="search-alias">83001</span></td><td>11</td><td>三潴町西牟田・三潴町高三潴</td></tr>
    <tr><td>久留米市</td><td><code>830-02</code><span class="search-alias">83002</span></td><td>19</td><td>城島町原中牟田・城島町江上本</td></tr>
    <tr><td>久留米市</td><td><code>830-11</code><span class="search-alias">83011</span></td><td>21</td><td>北野町千代島・北野町十郎丸</td></tr>
    <tr><td>久留米市</td><td><code>839-00</code><span class="search-alias">83900</span></td><td>1</td><td></td></tr>
    <tr><td>久留米市</td><td><code>839-08</code><span class="search-alias">83908</span></td><td>41</td><td>宮ノ陣町五郎丸・宮ノ陣町八丁島</td></tr>
    <tr><td>久留米市</td><td><code>839-12</code><span class="search-alias">83912</span></td><td>24</td><td>田主丸町田主丸・田主丸町以真恵</td></tr>
    <tr><td>直方市</td><td><code>822-00</code><span class="search-alias">82200</span></td><td>27</td><td>新知町・永満寺</td></tr>
    <tr><td>飯塚市</td><td><code>820-00</code><span class="search-alias">82000</span></td><td>61</td><td>柏の森・鶴三緒</td></tr>
    <tr><td>飯塚市</td><td><code>820-01</code><span class="search-alias">82001</span></td><td>12</td><td>庄内元吉・入水</td></tr>
    <tr><td>飯塚市</td><td><code>820-07</code><span class="search-alias">82007</span></td><td>12</td><td>筑穂元吉・北古賀</td></tr>
    <tr><td>飯塚市</td><td><code>820-11</code><span class="search-alias">82011</span></td><td>4</td><td>鹿毛馬・佐與</td></tr>
    <tr><td>田川市</td><td><code>825-00</code><span class="search-alias">82500</span></td><td>14</td><td>日の出町・中央町</td></tr>
    <tr><td>田川市</td><td><code>826-00</code><span class="search-alias">82600</span></td><td>15</td><td>奈良（青葉町、大浦、会社町、霞ケ丘、後藤寺西団地、後藤寺東団地、希望ケ丘、松の木、三井後藤寺、緑町、月見ケ丘）・弓削田（角銅原、野上、船尾、見立、文字山）</td></tr>
    <tr><td>柳川市</td><td><code>832-00</code><span class="search-alias">83200</span></td><td>73</td><td>小道具町・西魚屋町</td></tr>
    <tr><td>柳川市</td><td><code>832-08</code><span class="search-alias">83208</span></td><td>21</td><td>三橋町下百町・三橋町五拾町</td></tr>
    <tr><td>柳川市</td><td><code>839-02</code><span class="search-alias">83902</span></td><td>12</td><td>大和町鷹ノ尾・大和町永田開</td></tr>
    <tr><td>八女市</td><td><code>834-00</code><span class="search-alias">83400</span></td><td>52</td><td>立花町上辺春・立花町遠久谷</td></tr>
    <tr><td>八女市</td><td><code>834-02</code><span class="search-alias">83402</span></td><td>1</td><td>星野村</td></tr>
    <tr><td>八女市</td><td><code>834-11</code><span class="search-alias">83411</span></td><td>4</td><td>上陽町上横山・上陽町久木原</td></tr>
    <tr><td>八女市</td><td><code>834-12</code><span class="search-alias">83412</span></td><td>14</td><td>黒木町鹿子生・黒木町北木屋</td></tr>
    <tr><td>八女市</td><td><code>834-14</code><span class="search-alias">83414</span></td><td>2</td><td>矢部村北矢部・矢部村矢部</td></tr>
    <tr><td>筑後市</td><td><code>833-00</code><span class="search-alias">83300</span></td><td>42</td><td>中牟田・四ケ所</td></tr>
    <tr><td>大川市</td><td><code>831-00</code><span class="search-alias">83100</span></td><td>34</td><td>下牟田口・下木佐木</td></tr>
    <tr><td>行橋市</td><td><code>824-00</code><span class="search-alias">82400</span></td><td>67</td><td>天生田・泉中央</td></tr>
    <tr><td>豊前市</td><td><code>828-00</code><span class="search-alias">82800</span></td><td>57</td><td>求菩提・久路土</td></tr>
    <tr><td>中間市</td><td><code>809-00</code><span class="search-alias">80900</span></td><td>33</td><td>上底井野・下蓮花寺</td></tr>
    <tr><td>小郡市</td><td><code>838-01</code><span class="search-alias">83801</span></td><td>36</td><td>上西鰺坂・下西鰺坂</td></tr>
    <tr><td>筑紫野市</td><td><code>818-00</code><span class="search-alias">81800</span></td><td>53</td><td>むさしケ丘・二日市中央</td></tr>
    <tr><td>春日市</td><td><code>816-00</code><span class="search-alias">81600</span></td><td>1</td><td></td></tr>
    <tr><td>春日市</td><td><code>816-08</code><span class="search-alias">81608</span></td><td>42</td><td>紅葉ケ丘西・春日原東町</td></tr>
    <tr><td>大野城市</td><td><code>816-00</code><span class="search-alias">81600</span></td><td>1</td><td></td></tr>
    <tr><td>大野城市</td><td><code>816-09</code><span class="search-alias">81609</span></td><td>36</td><td>下大利団地・つつじケ丘</td></tr>
    <tr><td>宗像市</td><td><code>811-34</code><span class="search-alias">81134</span></td><td>31</td><td>曲（その他）・ひかりケ丘</td></tr>
    <tr><td>宗像市</td><td><code>811-35</code><span class="search-alias">81135</span></td><td>13</td><td>公園通り・牟田尻</td></tr>
    <tr><td>宗像市</td><td><code>811-37</code><span class="search-alias">81137</span></td><td>1</td><td>大島</td></tr>
    <tr><td>宗像市</td><td><code>811-41</code><span class="search-alias">81141</span></td><td>33</td><td>城山ニュータウン・曲（２５、３５）</td></tr>
    <tr><td>太宰府市</td><td><code>818-01</code><span class="search-alias">81801</span></td><td>27</td><td>都府楼南・観世音寺</td></tr>
    <tr><td>古賀市</td><td><code>811-31</code><span class="search-alias">81131</span></td><td>32</td><td>花鶴丘・小山田</td></tr>
    <tr><td>福津市</td><td><code>811-32</code><span class="search-alias">81132</span></td><td>29</td><td>福津市の次に番地がくる場合・光陽台南</td></tr>
    <tr><td>福津市</td><td><code>811-33</code><span class="search-alias">81133</span></td><td>11</td><td>宮司元町・宮司ヶ丘</td></tr>
    <tr><td>福津市</td><td><code>811-35</code><span class="search-alias">81135</span></td><td>2</td><td>奴山・勝浦</td></tr>
    <tr><td>うきは市</td><td><code>839-13</code><span class="search-alias">83913</span></td><td>18</td><td>吉井町八和田・吉井町鷹取</td></tr>
    <tr><td>うきは市</td><td><code>839-14</code><span class="search-alias">83914</span></td><td>14</td><td>浮羽町東隈上・浮羽町西隈上</td></tr>
    <tr><td>宮若市</td><td><code>822-01</code><span class="search-alias">82201</span></td><td>21</td><td>三ケ畑・縁山畑</td></tr>
    <tr><td>宮若市</td><td><code>823-00</code><span class="search-alias">82300</span></td><td>13</td><td>上大隈・上有木</td></tr>
    <tr><td>嘉麻市</td><td><code>820-02</code><span class="search-alias">82002</span></td><td>8</td><td>稲築才田・漆生</td></tr>
    <tr><td>嘉麻市</td><td><code>820-03</code><span class="search-alias">82003</span></td><td>20</td><td>大隈町（その他）・大隈（その他）</td></tr>
    <tr><td>嘉麻市</td><td><code>820-05</code><span class="search-alias">82005</span></td><td>6</td><td>下臼井・上臼井</td></tr>
    <tr><td>嘉麻市</td><td><code>821-00</code><span class="search-alias">82100</span></td><td>6</td><td>大隈町（猪之鼻）・熊ケ畑</td></tr>
    <tr><td>朝倉市</td><td><code>838-00</code><span class="search-alias">83800</span></td><td>62</td><td>美奈宜の杜・秋月野鳥</td></tr>
    <tr><td>朝倉市</td><td><code>838-13</code><span class="search-alias">83813</span></td><td>14</td><td>烏集院・比良松</td></tr>
    <tr><td>朝倉市</td><td><code>838-15</code><span class="search-alias">83815</span></td><td>13</td><td>杷木久喜宮・杷木大山</td></tr>
    <tr><td>みやま市</td><td><code>835-00</code><span class="search-alias">83500</span></td><td>22</td><td>瀬高町東津留・瀬高町泰仙寺</td></tr>
    <tr><td>みやま市</td><td><code>835-01</code><span class="search-alias">83501</span></td><td>15</td><td>山川町河原内・山川町甲田</td></tr>
    <tr><td>みやま市</td><td><code>839-02</code><span class="search-alias">83902</span></td><td>15</td><td>高田町上楠田・高田町黒崎開</td></tr>
    <tr><td>糸島市</td><td><code>819-11</code><span class="search-alias">81911</span></td><td>53</td><td>波多江駅南・波多江駅北</td></tr>
    <tr><td>糸島市</td><td><code>819-13</code><span class="search-alias">81913</span></td><td>25</td><td>志摩ひかりが丘・志摩井田原南</td></tr>
    <tr><td>糸島市</td><td><code>819-15</code><span class="search-alias">81915</span></td><td>12</td><td>高来寺・瑞梅寺</td></tr>
    <tr><td>糸島市</td><td><code>819-16</code><span class="search-alias">81916</span></td><td>18</td><td>二丈一貴山・二丈上深江</td></tr>
    <tr><td>那珂川市</td><td><code>811-12</code><span class="search-alias">81112</span></td><td>32</td><td>観晴が丘・五ケ山</td></tr>
    <tr><td>糟屋郡宇美町</td><td><code>811-21</code><span class="search-alias">81121</span></td><td>21</td><td>ひばりが丘・四王寺坂</td></tr>
    <tr><td>糟屋郡篠栗町</td><td><code>811-24</code><span class="search-alias">81124</span></td><td>15</td><td>彩り台・津波黒</td></tr>
    <tr><td>糟屋郡志免町</td><td><code>811-22</code><span class="search-alias">81122</span></td><td>21</td><td>東公園台・片峰中央</td></tr>
    <tr><td>糟屋郡須恵町</td><td><code>811-21</code><span class="search-alias">81121</span></td><td>6</td><td>上須恵・佐谷</td></tr>
    <tr><td>糟屋郡須恵町</td><td><code>811-22</code><span class="search-alias">81122</span></td><td>1</td><td>旅石</td></tr>
    <tr><td>糟屋郡新宮町</td><td><code>811-01</code><span class="search-alias">81101</span></td><td>22</td><td>中央駅前・上府北</td></tr>
    <tr><td>糟屋郡久山町</td><td><code>811-25</code><span class="search-alias">81125</span></td><td>4</td><td>猪野・山田</td></tr>
    <tr><td>糟屋郡粕屋町</td><td><code>811-23</code><span class="search-alias">81123</span></td><td>23</td><td>内橋西（その他）・長者原東</td></tr>
    <tr><td>糟屋郡粕屋町</td><td><code>813-00</code><span class="search-alias">81300</span></td><td>1</td><td>内橋西（３丁目１１番５〜８号「多の津団地」）</td></tr>
    <tr><td>遠賀郡芦屋町</td><td><code>807-01</code><span class="search-alias">80701</span></td><td>15</td><td>祇園町・船頭町</td></tr>
    <tr><td>遠賀郡水巻町</td><td><code>807-00</code><span class="search-alias">80700</span></td><td>30</td><td>梅ノ木団地・おかの台</td></tr>
    <tr><td>遠賀郡岡垣町</td><td><code>811-42</code><span class="search-alias">81142</span></td><td>35</td><td>海老津駅南・海老津駅前</td></tr>
    <tr><td>遠賀郡遠賀町</td><td><code>811-43</code><span class="search-alias">81143</span></td><td>23</td><td>駅みなみ・虫生津南</td></tr>
    <tr><td>鞍手郡小竹町</td><td><code>820-11</code><span class="search-alias">82011</span></td><td>7</td><td>南良津・新山崎</td></tr>
    <tr><td>鞍手郡鞍手町</td><td><code>807-13</code><span class="search-alias">80713</span></td><td>14</td><td>上木月・弥生</td></tr>
    <tr><td>嘉穂郡桂川町</td><td><code>820-06</code><span class="search-alias">82006</span></td><td>10</td><td>内山田・九郎丸</td></tr>
    <tr><td>朝倉郡筑前町</td><td><code>838-00</code><span class="search-alias">83800</span></td><td>1</td><td></td></tr>
    <tr><td>朝倉郡筑前町</td><td><code>838-02</code><span class="search-alias">83802</span></td><td>20</td><td>三箇山・中牟田</td></tr>
    <tr><td>朝倉郡筑前町</td><td><code>838-08</code><span class="search-alias">83808</span></td><td>16</td><td>原地蔵・上高場</td></tr>
    <tr><td>朝倉郡東峰村</td><td><code>838-16</code><span class="search-alias">83816</span></td><td>2</td><td>小石原鼓・小石原</td></tr>
    <tr><td>朝倉郡東峰村</td><td><code>838-17</code><span class="search-alias">83817</span></td><td>3</td><td>宝珠山・福井</td></tr>
    <tr><td>三井郡大刀洗町</td><td><code>830-12</code><span class="search-alias">83012</span></td><td>17</td><td>下高橋・上高橋</td></tr>
    <tr><td>三潴郡大木町</td><td><code>830-04</code><span class="search-alias">83004</span></td><td>19</td><td>上木佐木・八町牟田</td></tr>
    <tr><td>八女郡広川町</td><td><code>834-01</code><span class="search-alias">83401</span></td><td>14</td><td>小椎尾・吉常</td></tr>
    <tr><td>田川郡香春町</td><td><code>822-14</code><span class="search-alias">82214</span></td><td>7</td><td>中津原・採銅所</td></tr>
    <tr><td>田川郡添田町</td><td><code>824-04</code><span class="search-alias">82404</span></td><td>1</td><td>津野</td></tr>
    <tr><td>田川郡添田町</td><td><code>824-06</code><span class="search-alias">82406</span></td><td>5</td><td>中元寺・野田</td></tr>
    <tr><td>田川郡添田町</td><td><code>824-07</code><span class="search-alias">82407</span></td><td>3</td><td>英彦山・桝田</td></tr>
    <tr><td>田川郡糸田町</td><td><code>822-13</code><span class="search-alias">82213</span></td><td>22</td><td>自由ケ丘・宮床団地</td></tr>
    <tr><td>田川郡川崎町</td><td><code>826-00</code><span class="search-alias">82600</span></td><td>1</td><td>池尻（上原、小倉畔）</td></tr>
    <tr><td>田川郡川崎町</td><td><code>827-00</code><span class="search-alias">82700</span></td><td>5</td><td>池尻（その他）・安眞木</td></tr>
    <tr><td>田川郡大任町</td><td><code>824-05</code><span class="search-alias">82405</span></td><td>3</td><td>今任原・大行事</td></tr>
    <tr><td>田川郡赤村</td><td><code>824-04</code><span class="search-alias">82404</span></td><td>3</td><td>内田・赤</td></tr>
    <tr><td>田川郡福智町</td><td><code>822-11</code><span class="search-alias">82211</span></td><td>3</td><td>市場・赤池</td></tr>
    <tr><td>田川郡福智町</td><td><code>822-12</code><span class="search-alias">82212</span></td><td>5</td><td>神崎・金田</td></tr>
    <tr><td>京都郡苅田町</td><td><code>800-03</code><span class="search-alias">80003</span></td><td>42</td><td>近衛ケ丘・空港南町</td></tr>
    <tr><td>京都郡みやこ町</td><td><code>824-01</code><span class="search-alias">82401</span></td><td>17</td><td>吉岡・上坂</td></tr>
    <tr><td>京都郡みやこ町</td><td><code>824-02</code><span class="search-alias">82402</span></td><td>33</td><td>犀川下伊良原・犀川上伊良原</td></tr>
    <tr><td>京都郡みやこ町</td><td><code>824-08</code><span class="search-alias">82408</span></td><td>13</td><td>勝山浦河内・勝山大久保</td></tr>
    <tr><td>築上郡吉富町</td><td><code>871-00</code><span class="search-alias">87100</span></td><td>1</td><td></td></tr>
    <tr><td>築上郡吉富町</td><td><code>871-08</code><span class="search-alias">87108</span></td><td>10</td><td>小犬丸・直江</td></tr>
    <tr><td>築上郡上毛町</td><td><code>871-02</code><span class="search-alias">87102</span></td><td>1</td><td>原井（有野）</td></tr>
    <tr><td>築上郡上毛町</td><td><code>871-09</code><span class="search-alias">87109</span></td><td>20</td><td>原井（その他）・土佐井</td></tr>
    <tr><td>築上郡築上町</td><td><code>829-01</code><span class="search-alias">82901</span></td><td>22</td><td>西八田（航空自衛隊築城基地）・弓の師</td></tr>
    <tr><td>築上郡築上町</td><td><code>829-03</code><span class="search-alias">82903</span></td><td>21</td><td>西八田（その他）・上ノ河内</td></tr>
  </tbody>
</table>
</div>

### 佐賀県（20 个市区町村，55 个号段，869 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>佐賀市</td><td><code>840-00</code><span class="search-alias">84000</span></td><td>41</td><td>西与賀町高太郎・西与賀町相応津</td></tr>
    <tr><td>佐賀市</td><td><code>840-02</code><span class="search-alias">84002</span></td><td>10</td><td>大和町八反原・大和町久留間</td></tr>
    <tr><td>佐賀市</td><td><code>840-05</code><span class="search-alias">84005</span></td><td>24</td><td>富士町下無津呂・富士町上無津呂</td></tr>
    <tr><td>佐賀市</td><td><code>840-08</code><span class="search-alias">84008</span></td><td>41</td><td>嘉瀬町扇町・鍋島町八戸</td></tr>
    <tr><td>佐賀市</td><td><code>840-21</code><span class="search-alias">84021</span></td><td>6</td><td>諸富町寺井津・諸富町諸富津</td></tr>
    <tr><td>佐賀市</td><td><code>840-22</code><span class="search-alias">84022</span></td><td>12</td><td>川副町早津江津・東与賀町下古賀</td></tr>
    <tr><td>佐賀市</td><td><code>842-03</code><span class="search-alias">84203</span></td><td>3</td><td>三瀬村三瀬・三瀬村藤原</td></tr>
    <tr><td>佐賀市</td><td><code>849-00</code><span class="search-alias">84900</span></td><td>1</td><td></td></tr>
    <tr><td>佐賀市</td><td><code>849-02</code><span class="search-alias">84902</span></td><td>5</td><td>久保田町久保田・久保田町徳万</td></tr>
    <tr><td>佐賀市</td><td><code>849-09</code><span class="search-alias">84909</span></td><td>31</td><td>高木瀬町東高木・久保泉町上和泉</td></tr>
    <tr><td>唐津市</td><td><code>847-00</code><span class="search-alias">84700</span></td><td>54</td><td>和多田東百人町・和多田大土井</td></tr>
    <tr><td>唐津市</td><td><code>847-01</code><span class="search-alias">84701</span></td><td>19</td><td>佐志浜町・佐志中里</td></tr>
    <tr><td>唐津市</td><td><code>847-03</code><span class="search-alias">84703</span></td><td>20</td><td>呼子町加部島・鎮西町加唐島</td></tr>
    <tr><td>唐津市</td><td><code>847-04</code><span class="search-alias">84704</span></td><td>6</td><td>鎮西町馬渡島・鎮西町名護屋</td></tr>
    <tr><td>唐津市</td><td><code>847-08</code><span class="search-alias">84708</span></td><td>43</td><td>南富士見町・西大島町</td></tr>
    <tr><td>唐津市</td><td><code>847-11</code><span class="search-alias">84711</span></td><td>8</td><td>七山馬川・七山白木</td></tr>
    <tr><td>唐津市</td><td><code>847-12</code><span class="search-alias">84712</span></td><td>12</td><td>北波多行合野・北波多上平野</td></tr>
    <tr><td>唐津市</td><td><code>847-15</code><span class="search-alias">84715</span></td><td>21</td><td>肥前町仁田野尾・肥前町万賀里川</td></tr>
    <tr><td>唐津市</td><td><code>849-31</code><span class="search-alias">84931</span></td><td>15</td><td>厳木町うつぼ木・厳木町瀬戸木場</td></tr>
    <tr><td>唐津市</td><td><code>849-32</code><span class="search-alias">84932</span></td><td>19</td><td>相知町長部田・相知町平山上</td></tr>
    <tr><td>唐津市</td><td><code>849-51</code><span class="search-alias">84951</span></td><td>13</td><td>浜玉町横田上・浜玉町五反田</td></tr>
    <tr><td>鳥栖市</td><td><code>841-00</code><span class="search-alias">84100</span></td><td>67</td><td>あさひ新町・田代大官町</td></tr>
    <tr><td>多久市</td><td><code>846-00</code><span class="search-alias">84600</span></td><td>19</td><td>北多久町メイプルタウン・南多久町下多久</td></tr>
    <tr><td>伊万里市</td><td><code>848-00</code><span class="search-alias">84800</span></td><td>34</td><td>南波多町井手野・南波多町小麦原</td></tr>
    <tr><td>伊万里市</td><td><code>848-01</code><span class="search-alias">84801</span></td><td>27</td><td>黒川町（名村団地）・波多津町津留主屋</td></tr>
    <tr><td>伊万里市</td><td><code>849-42</code><span class="search-alias">84942</span></td><td>20</td><td>東山代町東大久保・東山代町大久保</td></tr>
    <tr><td>伊万里市</td><td><code>849-52</code><span class="search-alias">84952</span></td><td>11</td><td>松浦町中野原・大川町大川野</td></tr>
    <tr><td>武雄市</td><td><code>843-00</code><span class="search-alias">84300</span></td><td>12</td><td>武雄町富岡・武雄町武雄</td></tr>
    <tr><td>武雄市</td><td><code>843-01</code><span class="search-alias">84301</span></td><td>3</td><td>若木町本部・若木町川古</td></tr>
    <tr><td>武雄市</td><td><code>843-02</code><span class="search-alias">84302</span></td><td>4</td><td>西川登町小田志・東川登町永野</td></tr>
    <tr><td>武雄市</td><td><code>849-22</code><span class="search-alias">84922</span></td><td>4</td><td>北方町大崎・北方町芦原</td></tr>
    <tr><td>武雄市</td><td><code>849-23</code><span class="search-alias">84923</span></td><td>7</td><td>武内町真手野・山内町三間坂</td></tr>
    <tr><td>鹿島市</td><td><code>849-13</code><span class="search-alias">84913</span></td><td>14</td><td>重ノ木・高津原</td></tr>
    <tr><td>小城市</td><td><code>845-00</code><span class="search-alias">84500</span></td><td>20</td><td>三日月町三ケ島・三日月町甲柳原</td></tr>
    <tr><td>小城市</td><td><code>849-03</code><span class="search-alias">84903</span></td><td>12</td><td>芦刈町下古賀・牛津町下砥川</td></tr>
    <tr><td>嬉野市</td><td><code>843-03</code><span class="search-alias">84303</span></td><td>6</td><td>嬉野町岩屋川内・嬉野町不動山</td></tr>
    <tr><td>嬉野市</td><td><code>849-14</code><span class="search-alias">84914</span></td><td>16</td><td>塩田町大草野乙・塩田町馬場下乙</td></tr>
    <tr><td>神埼市</td><td><code>842-00</code><span class="search-alias">84200</span></td><td>27</td><td>神埼町鶴（３０００番地以降）・神埼町西小津ケ里</td></tr>
    <tr><td>神埼市</td><td><code>842-01</code><span class="search-alias">84201</span></td><td>4</td><td>神埼町志波屋・神埼町城原</td></tr>
    <tr><td>神埼市</td><td><code>842-02</code><span class="search-alias">84202</span></td><td>3</td><td>脊振町服巻・脊振町広滝</td></tr>
    <tr><td>神埼郡吉野ヶ里町</td><td><code>842-00</code><span class="search-alias">84200</span></td><td>6</td><td>田手・立野</td></tr>
    <tr><td>神埼郡吉野ヶ里町</td><td><code>842-01</code><span class="search-alias">84201</span></td><td>4</td><td>大曲・石動</td></tr>
    <tr><td>三養基郡基山町</td><td><code>841-02</code><span class="search-alias">84102</span></td><td>6</td><td>けやき台・宮浦</td></tr>
    <tr><td>三養基郡上峰町</td><td><code>849-01</code><span class="search-alias">84901</span></td><td>5</td><td>前牟田・江迎</td></tr>
    <tr><td>三養基郡みやき町</td><td><code>840-11</code><span class="search-alias">84011</span></td><td>6</td><td>天建寺・坂口</td></tr>
    <tr><td>三養基郡みやき町</td><td><code>849-01</code><span class="search-alias">84901</span></td><td>7</td><td>原古賀・中津隈</td></tr>
    <tr><td>東松浦郡玄海町</td><td><code>847-14</code><span class="search-alias">84714</span></td><td>28</td><td>値賀川内・花の木</td></tr>
    <tr><td>西松浦郡有田町</td><td><code>844-00</code><span class="search-alias">84400</span></td><td>26</td><td>岩谷川内・外尾山</td></tr>
    <tr><td>西松浦郡有田町</td><td><code>849-41</code><span class="search-alias">84941</span></td><td>24</td><td>北ノ川内・山谷切口</td></tr>
    <tr><td>杵島郡大町町</td><td><code>849-21</code><span class="search-alias">84921</span></td><td>3</td><td>福母・大町</td></tr>
    <tr><td>杵島郡江北町</td><td><code>849-05</code><span class="search-alias">84905</span></td><td>7</td><td>惣領分・上小田</td></tr>
    <tr><td>杵島郡白石町</td><td><code>849-04</code><span class="search-alias">84904</span></td><td>3</td><td>福富下分・福富</td></tr>
    <tr><td>杵島郡白石町</td><td><code>849-11</code><span class="search-alias">84911</span></td><td>13</td><td>大渡・遠江</td></tr>
    <tr><td>杵島郡白石町</td><td><code>849-12</code><span class="search-alias">84912</span></td><td>9</td><td>戸ケ里・田野上</td></tr>
    <tr><td>藤津郡太良町</td><td><code>849-16</code><span class="search-alias">84916</span></td><td>10</td><td>大浦丁・大浦戊</td></tr>
  </tbody>
</table>
</div>

### 長崎県（21 个市区町村，129 个号段，1893 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>長崎市</td><td><code>850-00</code><span class="search-alias">85000</span></td><td>65</td><td>出来大工町・西立神町</td></tr>
    <tr><td>長崎市</td><td><code>850-08</code><span class="search-alias">85008</span></td><td>35</td><td>八つ尾町・鍛冶屋町</td></tr>
    <tr><td>長崎市</td><td><code>850-09</code><span class="search-alias">85009</span></td><td>61</td><td>ダイヤランド・小ケ倉町</td></tr>
    <tr><td>長崎市</td><td><code>851-01</code><span class="search-alias">85101</span></td><td>23</td><td>つつじが丘・鶴の尾町</td></tr>
    <tr><td>長崎市</td><td><code>851-02</code><span class="search-alias">85102</span></td><td>10</td><td>飯香浦町・太田尾町</td></tr>
    <tr><td>長崎市</td><td><code>851-03</code><span class="search-alias">85103</span></td><td>3</td><td>深堀町・大籠町</td></tr>
    <tr><td>長崎市</td><td><code>851-04</code><span class="search-alias">85104</span></td><td>8</td><td>椿が丘町・晴海台町</td></tr>
    <tr><td>長崎市</td><td><code>851-05</code><span class="search-alias">85105</span></td><td>7</td><td>野母崎樺島町・以下宿町</td></tr>
    <tr><td>長崎市</td><td><code>851-11</code><span class="search-alias">85111</span></td><td>12</td><td>小江原・式見町</td></tr>
    <tr><td>長崎市</td><td><code>851-12</code><span class="search-alias">85112</span></td><td>1</td><td>伊王島町</td></tr>
    <tr><td>長崎市</td><td><code>851-13</code><span class="search-alias">85113</span></td><td>1</td><td>高島町</td></tr>
    <tr><td>長崎市</td><td><code>851-22</code><span class="search-alias">85122</span></td><td>13</td><td>さくらの里・三重田町</td></tr>
    <tr><td>長崎市</td><td><code>851-23</code><span class="search-alias">85123</span></td><td>7</td><td>上黒崎町・西出津町</td></tr>
    <tr><td>長崎市</td><td><code>851-24</code><span class="search-alias">85124</span></td><td>13</td><td>神浦北大中尾町・神浦上大中尾町</td></tr>
    <tr><td>長崎市</td><td><code>851-31</code><span class="search-alias">85131</span></td><td>3</td><td>琴海戸根町・琴海村松町</td></tr>
    <tr><td>長崎市</td><td><code>851-32</code><span class="search-alias">85132</span></td><td>5</td><td>琴海戸根原町・琴海尾戸町</td></tr>
    <tr><td>長崎市</td><td><code>852-80</code><span class="search-alias">85280</span></td><td>46</td><td>エミネント葉山町・平戸小屋町</td></tr>
    <tr><td>長崎市</td><td><code>852-81</code><span class="search-alias">85281</span></td><td>43</td><td>けやき台町・三ツ山町</td></tr>
    <tr><td>長崎市</td><td><code>857-00</code><span class="search-alias">85700</span></td><td>1</td><td>池島町</td></tr>
    <tr><td>佐世保市</td><td><code>857-00</code><span class="search-alias">85700</span></td><td>54</td><td>西大久保町・東大久保町</td></tr>
    <tr><td>佐世保市</td><td><code>857-01</code><span class="search-alias">85701</span></td><td>29</td><td>瀬戸越町・下宇戸町</td></tr>
    <tr><td>佐世保市</td><td><code>857-04</code><span class="search-alias">85704</span></td><td>11</td><td>小佐々町岳ノ木場・小佐々町臼ノ浦</td></tr>
    <tr><td>佐世保市</td><td><code>857-08</code><span class="search-alias">85708</span></td><td>36</td><td>小佐世保町・白南風町</td></tr>
    <tr><td>佐世保市</td><td><code>857-11</code><span class="search-alias">85711</span></td><td>16</td><td>もみじが丘町・十郎新町</td></tr>
    <tr><td>佐世保市</td><td><code>857-12</code><span class="search-alias">85712</span></td><td>5</td><td>下船越町・俵ケ浦町</td></tr>
    <tr><td>佐世保市</td><td><code>857-32</code><span class="search-alias">85732</span></td><td>1</td><td>黒島町</td></tr>
    <tr><td>佐世保市</td><td><code>857-48</code><span class="search-alias">85748</span></td><td>6</td><td>宇久町大久保・宇久町本飯良</td></tr>
    <tr><td>佐世保市</td><td><code>857-49</code><span class="search-alias">85749</span></td><td>4</td><td>宇久町太田江・宇久町野方</td></tr>
    <tr><td>佐世保市</td><td><code>858-09</code><span class="search-alias">85809</span></td><td>24</td><td>小野町（その他）・八の久保町</td></tr>
    <tr><td>佐世保市</td><td><code>859-31</code><span class="search-alias">85931</span></td><td>14</td><td>三川内新町・三川内本町</td></tr>
    <tr><td>佐世保市</td><td><code>859-32</code><span class="search-alias">85932</span></td><td>28</td><td>ハウステンボス町・浦川内町</td></tr>
    <tr><td>佐世保市</td><td><code>859-34</code><span class="search-alias">85934</span></td><td>4</td><td>針尾中町・針尾北町</td></tr>
    <tr><td>佐世保市</td><td><code>859-61</code><span class="search-alias">85961</span></td><td>26</td><td>鹿町町土肥ノ浦・江迎町奥川内</td></tr>
    <tr><td>佐世保市</td><td><code>859-62</code><span class="search-alias">85962</span></td><td>7</td><td>鹿町町下歌ヶ浦・鹿町町上歌ヶ浦</td></tr>
    <tr><td>佐世保市</td><td><code>859-63</code><span class="search-alias">85963</span></td><td>18</td><td>吉井町橋川内・吉井町乙石尾</td></tr>
    <tr><td>佐世保市</td><td><code>859-64</code><span class="search-alias">85964</span></td><td>14</td><td>世知原町赤木場・世知原町上野原</td></tr>
    <tr><td>島原市</td><td><code>855-00</code><span class="search-alias">85500</span></td><td>61</td><td>島原市の次に番地がくる場合・北千本木町</td></tr>
    <tr><td>島原市</td><td><code>855-08</code><span class="search-alias">85508</span></td><td>59</td><td>南下川尻町・南上木場町</td></tr>
    <tr><td>島原市</td><td><code>859-14</code><span class="search-alias">85914</span></td><td>9</td><td>有明町大三東丁・有明町大三東甲</td></tr>
    <tr><td>諫早市</td><td><code>854-00</code><span class="search-alias">85400</span></td><td>72</td><td>土師野尾町・上大渡野町</td></tr>
    <tr><td>諫早市</td><td><code>854-01</code><span class="search-alias">85401</span></td><td>6</td><td>早見町・松里町</td></tr>
    <tr><td>諫早市</td><td><code>854-02</code><span class="search-alias">85402</span></td><td>9</td><td>森山町下井牟田・森山町上井牟田</td></tr>
    <tr><td>諫早市</td><td><code>854-11</code><span class="search-alias">85411</span></td><td>14</td><td>飯盛町平古場・飯盛町古場</td></tr>
    <tr><td>諫早市</td><td><code>859-01</code><span class="search-alias">85901</span></td><td>42</td><td>小長井町小川原浦・高来町小江干拓</td></tr>
    <tr><td>諫早市</td><td><code>859-03</code><span class="search-alias">85903</span></td><td>12</td><td>小豆崎町・白木峰町</td></tr>
    <tr><td>諫早市</td><td><code>859-04</code><span class="search-alias">85904</span></td><td>15</td><td>多良見町シーサイド・多良見町西川内</td></tr>
    <tr><td>大村市</td><td><code>856-00</code><span class="search-alias">85600</span></td><td>42</td><td>徳泉川内町・小路口本町</td></tr>
    <tr><td>大村市</td><td><code>856-08</code><span class="search-alias">85608</span></td><td>41</td><td>西大村本町・西乾馬場町</td></tr>
    <tr><td>平戸市</td><td><code>859-48</code><span class="search-alias">85948</span></td><td>19</td><td>田平町小手田免・田平町大久保免</td></tr>
    <tr><td>平戸市</td><td><code>859-51</code><span class="search-alias">85951</span></td><td>28</td><td>中野大久保町・明の川内町</td></tr>
    <tr><td>平戸市</td><td><code>859-53</code><span class="search-alias">85953</span></td><td>16</td><td>朶の原町・大川原町</td></tr>
    <tr><td>平戸市</td><td><code>859-55</code><span class="search-alias">85955</span></td><td>23</td><td>上中津良町・下中津良町</td></tr>
    <tr><td>平戸市</td><td><code>859-57</code><span class="search-alias">85957</span></td><td>7</td><td>生月町壱部浦・生月町山田免</td></tr>
    <tr><td>平戸市</td><td><code>859-58</code><span class="search-alias">85958</span></td><td>6</td><td>大島村的山戸田・大島村的山川内</td></tr>
    <tr><td>松浦市</td><td><code>848-04</code><span class="search-alias">84804</span></td><td>8</td><td>福島町喜内瀬免・福島町鍋串免</td></tr>
    <tr><td>松浦市</td><td><code>859-43</code><span class="search-alias">85943</span></td><td>9</td><td>鷹島町船唐津免・鷹島町阿翁浦免</td></tr>
    <tr><td>松浦市</td><td><code>859-45</code><span class="search-alias">85945</span></td><td>31</td><td>志佐町柚木川内免・志佐町横辺田免</td></tr>
    <tr><td>松浦市</td><td><code>859-47</code><span class="search-alias">85947</span></td><td>30</td><td>御厨町西木場免・御厨町下登木免</td></tr>
    <tr><td>対馬市</td><td><code>817-00</code><span class="search-alias">81700</span></td><td>21</td><td>厳原町今屋敷・厳原町大手橋</td></tr>
    <tr><td>対馬市</td><td><code>817-01</code><span class="search-alias">81701</span></td><td>7</td><td>厳原町与良内院・厳原町豆酘内院</td></tr>
    <tr><td>対馬市</td><td><code>817-02</code><span class="search-alias">81702</span></td><td>8</td><td>厳原町久根田舎・厳原町久根浜</td></tr>
    <tr><td>対馬市</td><td><code>817-03</code><span class="search-alias">81703</span></td><td>6</td><td>美津島町久須保・美津島町大船越</td></tr>
    <tr><td>対馬市</td><td><code>817-04</code><span class="search-alias">81704</span></td><td>5</td><td>美津島町今里・美津島町加志</td></tr>
    <tr><td>対馬市</td><td><code>817-05</code><span class="search-alias">81705</span></td><td>4</td><td>美津島町昼ケ浦・美津島町竹敷</td></tr>
    <tr><td>対馬市</td><td><code>817-11</code><span class="search-alias">81711</span></td><td>7</td><td>美津島町小船越・美津島町鴨居瀬</td></tr>
    <tr><td>対馬市</td><td><code>817-12</code><span class="search-alias">81712</span></td><td>20</td><td>豊玉町千尋藻・豊玉町志多浦</td></tr>
    <tr><td>対馬市</td><td><code>817-13</code><span class="search-alias">81713</span></td><td>7</td><td>峰町吉田・峰町三根</td></tr>
    <tr><td>対馬市</td><td><code>817-14</code><span class="search-alias">81714</span></td><td>3</td><td>峰町志多賀・峰町佐賀</td></tr>
    <tr><td>対馬市</td><td><code>817-15</code><span class="search-alias">81715</span></td><td>11</td><td>上県町犬ケ浦・上県町志多留</td></tr>
    <tr><td>対馬市</td><td><code>817-16</code><span class="search-alias">81716</span></td><td>3</td><td>上県町西津屋・上県町佐須奈</td></tr>
    <tr><td>対馬市</td><td><code>817-17</code><span class="search-alias">81717</span></td><td>14</td><td>上対馬町浜久須・上対馬町唐舟志</td></tr>
    <tr><td>対馬市</td><td><code>817-22</code><span class="search-alias">81722</span></td><td>3</td><td>上対馬町一重・上対馬町小鹿</td></tr>
    <tr><td>対馬市</td><td><code>817-23</code><span class="search-alias">81723</span></td><td>3</td><td>上対馬町五根緒・上対馬町舟志</td></tr>
    <tr><td>壱岐市</td><td><code>811-51</code><span class="search-alias">81151</span></td><td>38</td><td>郷ノ浦町長峰本村触・郷ノ浦町物部本村触</td></tr>
    <tr><td>壱岐市</td><td><code>811-52</code><span class="search-alias">81152</span></td><td>15</td><td>石田町湯岳射手吉触・石田町池田仲触</td></tr>
    <tr><td>壱岐市</td><td><code>811-53</code><span class="search-alias">81153</span></td><td>13</td><td>芦辺町深江鶴亀触・芦辺町諸吉大石触</td></tr>
    <tr><td>壱岐市</td><td><code>811-54</code><span class="search-alias">81154</span></td><td>8</td><td>芦辺町箱崎釘ノ尾触・芦辺町箱崎大左右触</td></tr>
    <tr><td>壱岐市</td><td><code>811-55</code><span class="search-alias">81155</span></td><td>22</td><td>勝本町立石西触・勝本町立石東触</td></tr>
    <tr><td>壱岐市</td><td><code>811-57</code><span class="search-alias">81157</span></td><td>15</td><td>芦辺町中野郷本村触・芦辺町国分川迎触</td></tr>
    <tr><td>五島市</td><td><code>853-00</code><span class="search-alias">85300</span></td><td>40</td><td>三尾野町・武家屋敷</td></tr>
    <tr><td>五島市</td><td><code>853-02</code><span class="search-alias">85302</span></td><td>13</td><td>富江町狩立・富江町黒島</td></tr>
    <tr><td>五島市</td><td><code>853-03</code><span class="search-alias">85303</span></td><td>3</td><td>岐宿町二本楠・岐宿町中嶽</td></tr>
    <tr><td>五島市</td><td><code>853-04</code><span class="search-alias">85304</span></td><td>3</td><td>玉之浦町玉之浦・玉之浦町立谷</td></tr>
    <tr><td>五島市</td><td><code>853-05</code><span class="search-alias">85305</span></td><td>8</td><td>玉之浦町幾久山・玉之浦町上の平</td></tr>
    <tr><td>五島市</td><td><code>853-06</code><span class="search-alias">85306</span></td><td>12</td><td>三井楽町渕ノ元・三井楽町濱ノ畔</td></tr>
    <tr><td>五島市</td><td><code>853-07</code><span class="search-alias">85307</span></td><td>6</td><td>岐宿町戸岐ノ首・岐宿町唐船ノ浦</td></tr>
    <tr><td>五島市</td><td><code>853-21</code><span class="search-alias">85321</span></td><td>4</td><td>田ノ浦町・猪之木町</td></tr>
    <tr><td>五島市</td><td><code>853-22</code><span class="search-alias">85322</span></td><td>4</td><td>奈留町大串・奈留町船廻</td></tr>
    <tr><td>五島市</td><td><code>853-24</code><span class="search-alias">85324</span></td><td>2</td><td>伊福貴町・本窯町</td></tr>
    <tr><td>西海市</td><td><code>851-33</code><span class="search-alias">85133</span></td><td>11</td><td>西彼町鳥加郷（川山）・西彼町白似田郷</td></tr>
    <tr><td>西海市</td><td><code>851-34</code><span class="search-alias">85134</span></td><td>6</td><td>西彼町鳥加郷（その他）・西彼町伊ノ浦郷</td></tr>
    <tr><td>西海市</td><td><code>851-35</code><span class="search-alias">85135</span></td><td>11</td><td>西海町太田原郷・西海町天久保郷</td></tr>
    <tr><td>西海市</td><td><code>857-22</code><span class="search-alias">85722</span></td><td>3</td><td>西海町中浦北郷・西海町中浦南郷</td></tr>
    <tr><td>西海市</td><td><code>857-23</code><span class="search-alias">85723</span></td><td>17</td><td>大瀬戸町雪浦久良木郷・大瀬戸町瀬戸羽出川郷</td></tr>
    <tr><td>西海市</td><td><code>857-24</code><span class="search-alias">85724</span></td><td>17</td><td>大島町の次に番地がくる場合・大島町中央地区</td></tr>
    <tr><td>西海市</td><td><code>857-25</code><span class="search-alias">85725</span></td><td>2</td><td>大瀬戸町松島内郷・大瀬戸町松島外郷</td></tr>
    <tr><td>西海市</td><td><code>857-31</code><span class="search-alias">85731</span></td><td>3</td><td>崎戸町蠣浦郷・崎戸町本郷</td></tr>
    <tr><td>西海市</td><td><code>857-33</code><span class="search-alias">85733</span></td><td>1</td><td>崎戸町平島</td></tr>
    <tr><td>雲仙市</td><td><code>854-03</code><span class="search-alias">85403</span></td><td>2</td><td>愛野町甲・愛野町乙</td></tr>
    <tr><td>雲仙市</td><td><code>854-04</code><span class="search-alias">85404</span></td><td>7</td><td>千々石町乙・千々石町丙</td></tr>
    <tr><td>雲仙市</td><td><code>854-05</code><span class="search-alias">85405</span></td><td>13</td><td>小浜町マリーナ・小浜町南本町</td></tr>
    <tr><td>雲仙市</td><td><code>854-06</code><span class="search-alias">85406</span></td><td>1</td><td>小浜町雲仙</td></tr>
    <tr><td>雲仙市</td><td><code>854-07</code><span class="search-alias">85407</span></td><td>3</td><td>南串山町甲・南串山町乙</td></tr>
    <tr><td>雲仙市</td><td><code>859-11</code><span class="search-alias">85911</span></td><td>13</td><td>吾妻町田之平名・吾妻町大木場名</td></tr>
    <tr><td>雲仙市</td><td><code>859-12</code><span class="search-alias">85912</span></td><td>12</td><td>瑞穂町西郷甲・瑞穂町西郷己</td></tr>
    <tr><td>雲仙市</td><td><code>859-13</code><span class="search-alias">85913</span></td><td>20</td><td>国見町多比良丙・国見町多比良甲</td></tr>
    <tr><td>南島原市</td><td><code>859-15</code><span class="search-alias">85915</span></td><td>5</td><td>深江町丙・深江町甲</td></tr>
    <tr><td>南島原市</td><td><code>859-21</code><span class="search-alias">85921</span></td><td>6</td><td>有家町原尾・有家町大苑</td></tr>
    <tr><td>南島原市</td><td><code>859-22</code><span class="search-alias">85922</span></td><td>12</td><td>西有家町慈恩寺・西有家町龍石</td></tr>
    <tr><td>南島原市</td><td><code>859-23</code><span class="search-alias">85923</span></td><td>7</td><td>南有馬町己（古園轟河）・北有馬町戊</td></tr>
    <tr><td>南島原市</td><td><code>859-24</code><span class="search-alias">85924</span></td><td>6</td><td>南有馬町己（その他）・南有馬町丙</td></tr>
    <tr><td>南島原市</td><td><code>859-25</code><span class="search-alias">85925</span></td><td>4</td><td>口之津町乙・口之津町丁</td></tr>
    <tr><td>南島原市</td><td><code>859-26</code><span class="search-alias">85926</span></td><td>7</td><td>加津佐町丁・加津佐町丙</td></tr>
    <tr><td>西彼杵郡長与町</td><td><code>851-21</code><span class="search-alias">85121</span></td><td>12</td><td>本川内郷・吉無田郷</td></tr>
    <tr><td>西彼杵郡時津町</td><td><code>851-21</code><span class="search-alias">85121</span></td><td>10</td><td>久留里郷・子々川郷</td></tr>
    <tr><td>東彼杵郡東彼杵町</td><td><code>859-38</code><span class="search-alias">85938</span></td><td>12</td><td>口木田郷・法音寺郷</td></tr>
    <tr><td>東彼杵郡東彼杵町</td><td><code>859-39</code><span class="search-alias">85939</span></td><td>12</td><td>太ノ浦郷・千綿宿郷</td></tr>
    <tr><td>東彼杵郡川棚町</td><td><code>859-36</code><span class="search-alias">85936</span></td><td>18</td><td>猪乗川内郷・小音琴郷</td></tr>
    <tr><td>東彼杵郡波佐見町</td><td><code>859-37</code><span class="search-alias">85937</span></td><td>21</td><td>湯無田郷・岳辺田郷</td></tr>
    <tr><td>北松浦郡小値賀町</td><td><code>857-47</code><span class="search-alias">85747</span></td><td>12</td><td>班島郷・六島郷</td></tr>
    <tr><td>北松浦郡佐々町</td><td><code>857-03</code><span class="search-alias">85703</span></td><td>26</td><td>羽須和免・本田原免</td></tr>
    <tr><td>南松浦郡新上五島町</td><td><code>853-23</code><span class="search-alias">85323</span></td><td>10</td><td>西神ノ浦郷・宿ノ浦郷</td></tr>
    <tr><td>南松浦郡新上五島町</td><td><code>853-31</code><span class="search-alias">85331</span></td><td>2</td><td>奈良尾郷・岩瀬浦郷</td></tr>
    <tr><td>南松浦郡新上五島町</td><td><code>853-33</code><span class="search-alias">85333</span></td><td>3</td><td>東神ノ浦郷・阿瀬津郷</td></tr>
    <tr><td>南松浦郡新上五島町</td><td><code>857-41</code><span class="search-alias">85741</span></td><td>3</td><td>江ノ浜郷・赤尾郷</td></tr>
    <tr><td>南松浦郡新上五島町</td><td><code>857-42</code><span class="search-alias">85742</span></td><td>4</td><td>小河原郷・有川郷</td></tr>
    <tr><td>南松浦郡新上五島町</td><td><code>857-44</code><span class="search-alias">85744</span></td><td>11</td><td>三日ノ浦郷・飯ノ瀬戸郷</td></tr>
    <tr><td>南松浦郡新上五島町</td><td><code>857-45</code><span class="search-alias">85745</span></td><td>4</td><td>似首郷・浦桑郷</td></tr>
    <tr><td>南松浦郡新上五島町</td><td><code>857-46</code><span class="search-alias">85746</span></td><td>4</td><td>津和崎郷・小串郷</td></tr>
  </tbody>
</table>
</div>

### 熊本県（49 个市区町村，144 个号段，1861 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>熊本市中央区</td><td><code>860-00</code><span class="search-alias">86000</span></td><td>44</td><td>紺屋阿弥陀寺町・西阿弥陀寺町</td></tr>
    <tr><td>熊本市中央区</td><td><code>860-08</code><span class="search-alias">86008</span></td><td>40</td><td>南千反畑町・北千反畑町</td></tr>
    <tr><td>熊本市中央区</td><td><code>861-00</code><span class="search-alias">86100</span></td><td>1</td><td></td></tr>
    <tr><td>熊本市中央区</td><td><code>861-80</code><span class="search-alias">86180</span></td><td>1</td><td>室園町</td></tr>
    <tr><td>熊本市中央区</td><td><code>862-09</code><span class="search-alias">86209</span></td><td>24</td><td>水前寺公園・大江本町</td></tr>
    <tr><td>熊本市東区</td><td><code>861-00</code><span class="search-alias">86100</span></td><td>1</td><td></td></tr>
    <tr><td>熊本市東区</td><td><code>861-21</code><span class="search-alias">86121</span></td><td>9</td><td>秋津町秋田・秋津新町</td></tr>
    <tr><td>熊本市東区</td><td><code>861-80</code><span class="search-alias">86180</span></td><td>24</td><td>戸島本町・鹿帰瀬町</td></tr>
    <tr><td>熊本市東区</td><td><code>862-09</code><span class="search-alias">86209</span></td><td>38</td><td>花立（５、６丁目）・画図町下江津</td></tr>
    <tr><td>熊本市西区</td><td><code>860-00</code><span class="search-alias">86000</span></td><td>31</td><td>城山上代町・城山薬師</td></tr>
    <tr><td>熊本市西区</td><td><code>861-00</code><span class="search-alias">86100</span></td><td>1</td><td></td></tr>
    <tr><td>熊本市西区</td><td><code>861-52</code><span class="search-alias">86152</span></td><td>13</td><td>松尾町平山・松尾町近津</td></tr>
    <tr><td>熊本市西区</td><td><code>861-53</code><span class="search-alias">86153</span></td><td>8</td><td>河内町東門寺・河内町大多尾</td></tr>
    <tr><td>熊本市南区</td><td><code>860-08</code><span class="search-alias">86008</span></td><td>5</td><td>八王寺町・十禅寺</td></tr>
    <tr><td>熊本市南区</td><td><code>861-00</code><span class="search-alias">86100</span></td><td>1</td><td></td></tr>
    <tr><td>熊本市南区</td><td><code>861-41</code><span class="search-alias">86141</span></td><td>53</td><td>富合町釈迦堂・富合町志々水</td></tr>
    <tr><td>熊本市南区</td><td><code>861-42</code><span class="search-alias">86142</span></td><td>24</td><td>城南町さんさん・城南町下宮地</td></tr>
    <tr><td>熊本市南区</td><td><code>861-52</code><span class="search-alias">86152</span></td><td>10</td><td>土河原町・無田口町</td></tr>
    <tr><td>熊本市南区</td><td><code>862-09</code><span class="search-alias">86209</span></td><td>7</td><td>田迎町田井島・田迎町良町</td></tr>
    <tr><td>熊本市北区</td><td><code>860-00</code><span class="search-alias">86000</span></td><td>7</td><td>清水町打越・打越町</td></tr>
    <tr><td>熊本市北区</td><td><code>860-08</code><span class="search-alias">86008</span></td><td>2</td><td>黒髪町坪井・黒髪</td></tr>
    <tr><td>熊本市北区</td><td><code>861-00</code><span class="search-alias">86100</span></td><td>1</td><td></td></tr>
    <tr><td>熊本市北区</td><td><code>861-01</code><span class="search-alias">86101</span></td><td>43</td><td>植木町伊知坊・植木町後古閑</td></tr>
    <tr><td>熊本市北区</td><td><code>861-55</code><span class="search-alias">86155</span></td><td>24</td><td>大鳥居町・鹿子木町</td></tr>
    <tr><td>熊本市北区</td><td><code>861-80</code><span class="search-alias">86180</span></td><td>19</td><td>清水亀井町・清水町室園</td></tr>
    <tr><td>八代市</td><td><code>866-00</code><span class="search-alias">86600</span></td><td>49</td><td>郡築十二番町・郡築十一番町</td></tr>
    <tr><td>八代市</td><td><code>866-08</code><span class="search-alias">86608</span></td><td>60</td><td>西松江城町・田中東町</td></tr>
    <tr><td>八代市</td><td><code>869-42</code><span class="search-alias">86942</span></td><td>15</td><td>鏡町下有佐・鏡町北新地</td></tr>
    <tr><td>八代市</td><td><code>869-43</code><span class="search-alias">86943</span></td><td>4</td><td>東陽町小浦・東陽町河俣</td></tr>
    <tr><td>八代市</td><td><code>869-44</code><span class="search-alias">86944</span></td><td>3</td><td>泉町柿迫（その他）・泉町下岳</td></tr>
    <tr><td>八代市</td><td><code>869-45</code><span class="search-alias">86945</span></td><td>6</td><td>泉町柿迫（８６２８番地）・泉町仁田尾</td></tr>
    <tr><td>八代市</td><td><code>869-46</code><span class="search-alias">86946</span></td><td>6</td><td>岡町谷川・岡町小路</td></tr>
    <tr><td>八代市</td><td><code>869-47</code><span class="search-alias">86947</span></td><td>7</td><td>千丁町古閑出・千丁町太牟田</td></tr>
    <tr><td>八代市</td><td><code>869-51</code><span class="search-alias">86951</span></td><td>32</td><td>日奈久竹之内町・日奈久塩南町</td></tr>
    <tr><td>八代市</td><td><code>869-52</code><span class="search-alias">86952</span></td><td>5</td><td>坂本町百済来上・坂本町百済来下</td></tr>
    <tr><td>八代市</td><td><code>869-61</code><span class="search-alias">86961</span></td><td>10</td><td>坂本町市ノ俣・坂本町中津道</td></tr>
    <tr><td>人吉市</td><td><code>868-00</code><span class="search-alias">86800</span></td><td>66</td><td>下薩摩瀬町・南願成寺町</td></tr>
    <tr><td>人吉市</td><td><code>868-08</code><span class="search-alias">86808</span></td><td>11</td><td>赤池水無町・大畑麓町</td></tr>
    <tr><td>荒尾市</td><td><code>864-00</code><span class="search-alias">86400</span></td><td>31</td><td>川登（１７７３〜１９７９、１９８１〜２０１０、２０５０〜２１００番地）・宮内出目</td></tr>
    <tr><td>荒尾市</td><td><code>864-01</code><span class="search-alias">86401</span></td><td>7</td><td>川登（その他）・八幡台</td></tr>
    <tr><td>水俣市</td><td><code>867-00</code><span class="search-alias">86700</span></td><td>53</td><td>薄原（桜野、桜野上場、芦刈赤林）・ひばりケ丘</td></tr>
    <tr><td>水俣市</td><td><code>867-01</code><span class="search-alias">86701</span></td><td>5</td><td>薄原（その他）・市渡瀬</td></tr>
    <tr><td>水俣市</td><td><code>867-02</code><span class="search-alias">86702</span></td><td>4</td><td>久木野・越小場</td></tr>
    <tr><td>玉名市</td><td><code>861-54</code><span class="search-alias">86154</span></td><td>6</td><td>天水町野部田・天水町部田見</td></tr>
    <tr><td>玉名市</td><td><code>865-00</code><span class="search-alias">86500</span></td><td>55</td><td>横島町横島・横島町大園</td></tr>
    <tr><td>玉名市</td><td><code>869-02</code><span class="search-alias">86902</span></td><td>17</td><td>岱明町西照寺（その他）・岱明町西照寺（雲雀丘）</td></tr>
    <tr><td>山鹿市</td><td><code>861-03</code><span class="search-alias">86103</span></td><td>17</td><td>鹿本町中分田・鹿本町御宇田</td></tr>
    <tr><td>山鹿市</td><td><code>861-04</code><span class="search-alias">86104</span></td><td>16</td><td>菊鹿町上内田・菊鹿町下永野</td></tr>
    <tr><td>山鹿市</td><td><code>861-05</code><span class="search-alias">86105</span></td><td>48</td><td>鹿央町仁王堂・鹿央町梅木谷</td></tr>
    <tr><td>山鹿市</td><td><code>861-06</code><span class="search-alias">86106</span></td><td>5</td><td>鹿北町芋生・鹿北町多久</td></tr>
    <tr><td>菊池市</td><td><code>861-12</code><span class="search-alias">86112</span></td><td>9</td><td>泗水町南田島・泗水町田島</td></tr>
    <tr><td>菊池市</td><td><code>861-13</code><span class="search-alias">86113</span></td><td>45</td><td>七城町瀬戸口・七城町甲佐町</td></tr>
    <tr><td>菊池市</td><td><code>861-14</code><span class="search-alias">86114</span></td><td>2</td><td>四町分・原</td></tr>
    <tr><td>菊池市</td><td><code>861-16</code><span class="search-alias">86116</span></td><td>9</td><td>西迫間・班蛇口</td></tr>
    <tr><td>菊池市</td><td><code>869-12</code><span class="search-alias">86912</span></td><td>8</td><td>旭志弁利・旭志小原</td></tr>
    <tr><td>宇土市</td><td><code>869-04</code><span class="search-alias">86904</span></td><td>48</td><td>新松原町・岩古曽町</td></tr>
    <tr><td>宇土市</td><td><code>869-31</code><span class="search-alias">86931</span></td><td>5</td><td>上網田町・下網田町</td></tr>
    <tr><td>上天草市</td><td><code>861-61</code><span class="search-alias">86161</span></td><td>5</td><td>松島町内野河内・松島町教良木</td></tr>
    <tr><td>上天草市</td><td><code>866-01</code><span class="search-alias">86601</span></td><td>2</td><td>姫戸町二間戸・姫戸町姫浦</td></tr>
    <tr><td>上天草市</td><td><code>866-02</code><span class="search-alias">86602</span></td><td>3</td><td>龍ケ岳町樋島・龍ケ岳町大道</td></tr>
    <tr><td>上天草市</td><td><code>869-36</code><span class="search-alias">86936</span></td><td>5</td><td>大矢野町登立・大矢野町維和</td></tr>
    <tr><td>上天草市</td><td><code>869-37</code><span class="search-alias">86937</span></td><td>1</td><td>大矢野町湯島</td></tr>
    <tr><td>宇城市</td><td><code>861-43</code><span class="search-alias">86143</span></td><td>7</td><td>豊野町安見・豊野町山崎</td></tr>
    <tr><td>宇城市</td><td><code>869-05</code><span class="search-alias">86905</span></td><td>28</td><td>不知火町小曽部・松橋町両仲間</td></tr>
    <tr><td>宇城市</td><td><code>869-06</code><span class="search-alias">86906</span></td><td>22</td><td>小川町西北小川・小川町東小川</td></tr>
    <tr><td>宇城市</td><td><code>869-32</code><span class="search-alias">86932</span></td><td>10</td><td>三角町大田尾・三角町三角浦</td></tr>
    <tr><td>宇城市</td><td><code>869-34</code><span class="search-alias">86934</span></td><td>3</td><td>不知火町大見・不知火町松合</td></tr>
    <tr><td>阿蘇市</td><td><code>869-22</code><span class="search-alias">86922</span></td><td>13</td><td>跡ケ瀬・役犬原</td></tr>
    <tr><td>阿蘇市</td><td><code>869-23</code><span class="search-alias">86923</span></td><td>13</td><td>山田（その他）・西湯浦</td></tr>
    <tr><td>阿蘇市</td><td><code>869-24</code><span class="search-alias">86924</span></td><td>1</td><td>山田（蔵床、橋台、茗ケ原）</td></tr>
    <tr><td>阿蘇市</td><td><code>869-26</code><span class="search-alias">86926</span></td><td>9</td><td>一の宮町中坂梨・一の宮町荻の草</td></tr>
    <tr><td>阿蘇市</td><td><code>869-28</code><span class="search-alias">86928</span></td><td>7</td><td>波野新波野・波野赤仁田</td></tr>
    <tr><td>天草市</td><td><code>861-63</code><span class="search-alias">86163</span></td><td>5</td><td>栖本町湯船原・栖本町古江</td></tr>
    <tr><td>天草市</td><td><code>861-64</code><span class="search-alias">86164</span></td><td>3</td><td>倉岳町宮田・倉岳町棚底</td></tr>
    <tr><td>天草市</td><td><code>861-65</code><span class="search-alias">86165</span></td><td>1</td><td>下浦町</td></tr>
    <tr><td>天草市</td><td><code>861-72</code><span class="search-alias">86172</span></td><td>4</td><td>有明町須子・有明町赤崎</td></tr>
    <tr><td>天草市</td><td><code>861-73</code><span class="search-alias">86173</span></td><td>4</td><td>有明町小島子・有明町大島子</td></tr>
    <tr><td>天草市</td><td><code>863-00</code><span class="search-alias">86300</span></td><td>40</td><td>本渡町本戸馬場・本渡町本渡</td></tr>
    <tr><td>天草市</td><td><code>863-01</code><span class="search-alias">86301</span></td><td>3</td><td>新和町小宮地・新和町大多尾</td></tr>
    <tr><td>天草市</td><td><code>863-11</code><span class="search-alias">86311</span></td><td>3</td><td>新和町中田・新和町碇石</td></tr>
    <tr><td>天草市</td><td><code>863-12</code><span class="search-alias">86312</span></td><td>11</td><td>天草町高浜北（４００１−２３、４１３５番地）・河浦町今富（その他）</td></tr>
    <tr><td>天草市</td><td><code>863-14</code><span class="search-alias">86314</span></td><td>5</td><td>河浦町今富（１９３３、１９３９、１９４５、１９５５−４、１９６０、１９７０、１９７４、１９７６、１９８３、１９８８−３、１９９０−５、２００３、２０５１）・河浦町崎津（１６４４、１６４７−１、１６５９）</td></tr>
    <tr><td>天草市</td><td><code>863-15</code><span class="search-alias">86315</span></td><td>1</td><td>深海町</td></tr>
    <tr><td>天草市</td><td><code>863-17</code><span class="search-alias">86317</span></td><td>1</td><td>魚貫町</td></tr>
    <tr><td>天草市</td><td><code>863-19</code><span class="search-alias">86319</span></td><td>2</td><td>牛深町・久玉町</td></tr>
    <tr><td>天草市</td><td><code>863-21</code><span class="search-alias">86321</span></td><td>3</td><td>五和町城河原・佐伊津町</td></tr>
    <tr><td>天草市</td><td><code>863-22</code><span class="search-alias">86322</span></td><td>1</td><td>五和町御領</td></tr>
    <tr><td>天草市</td><td><code>863-23</code><span class="search-alias">86323</span></td><td>1</td><td>五和町鬼池</td></tr>
    <tr><td>天草市</td><td><code>863-24</code><span class="search-alias">86324</span></td><td>2</td><td>五和町手野・五和町二江</td></tr>
    <tr><td>天草市</td><td><code>863-28</code><span class="search-alias">86328</span></td><td>6</td><td>天草町高浜北（その他）・天草町大江軍浦</td></tr>
    <tr><td>天草市</td><td><code>866-03</code><span class="search-alias">86603</span></td><td>3</td><td>御所浦町御所浦・御所浦町牧島</td></tr>
    <tr><td>合志市</td><td><code>861-11</code><span class="search-alias">86111</span></td><td>12</td><td>御代志・野々島</td></tr>
    <tr><td>下益城郡美里町</td><td><code>861-44</code><span class="search-alias">86144</span></td><td>21</td><td>木早川内・白石野</td></tr>
    <tr><td>下益城郡美里町</td><td><code>861-47</code><span class="search-alias">86147</span></td><td>27</td><td>甲佐平・大井早</td></tr>
    <tr><td>玉名郡玉東町</td><td><code>869-03</code><span class="search-alias">86903</span></td><td>11</td><td>上白木・西安寺</td></tr>
    <tr><td>玉名郡南関町</td><td><code>861-08</code><span class="search-alias">86108</span></td><td>21</td><td>四ツ原・関外目</td></tr>
    <tr><td>玉名郡長洲町</td><td><code>869-01</code><span class="search-alias">86901</span></td><td>13</td><td>姫ケ浦・清源寺</td></tr>
    <tr><td>玉名郡和水町</td><td><code>861-09</code><span class="search-alias">86109</span></td><td>16</td><td>中和仁・東吉地</td></tr>
    <tr><td>玉名郡和水町</td><td><code>865-01</code><span class="search-alias">86501</span></td><td>24</td><td>志口永・長小田</td></tr>
    <tr><td>菊池郡大津町</td><td><code>869-12</code><span class="search-alias">86912</span></td><td>24</td><td>矢護川・高尾野</td></tr>
    <tr><td>菊池郡菊陽町</td><td><code>869-11</code><span class="search-alias">86911</span></td><td>16</td><td>武蔵ヶ丘北・武蔵ヶ丘</td></tr>
    <tr><td>阿蘇郡南小国町</td><td><code>869-24</code><span class="search-alias">86924</span></td><td>4</td><td>赤馬場・満願寺</td></tr>
    <tr><td>阿蘇郡小国町</td><td><code>869-25</code><span class="search-alias">86925</span></td><td>7</td><td>宮原・黒渕</td></tr>
    <tr><td>阿蘇郡産山村</td><td><code>869-27</code><span class="search-alias">86927</span></td><td>6</td><td>大利・田尻</td></tr>
    <tr><td>阿蘇郡高森町</td><td><code>869-16</code><span class="search-alias">86916</span></td><td>4</td><td>上色見・高森</td></tr>
    <tr><td>阿蘇郡高森町</td><td><code>869-18</code><span class="search-alias">86918</span></td><td>11</td><td>矢津田・永野原</td></tr>
    <tr><td>阿蘇郡西原村</td><td><code>861-24</code><span class="search-alias">86124</span></td><td>6</td><td>鳥子・布田</td></tr>
    <tr><td>阿蘇郡南阿蘇村</td><td><code>869-14</code><span class="search-alias">86914</span></td><td>7</td><td>下野・立野</td></tr>
    <tr><td>阿蘇郡南阿蘇村</td><td><code>869-15</code><span class="search-alias">86915</span></td><td>5</td><td>中松（その他）・白川</td></tr>
    <tr><td>阿蘇郡南阿蘇村</td><td><code>869-22</code><span class="search-alias">86922</span></td><td>1</td><td>中松（古坊中）</td></tr>
    <tr><td>上益城郡御船町</td><td><code>861-31</code><span class="search-alias">86131</span></td><td>1</td><td>豊秋</td></tr>
    <tr><td>上益城郡御船町</td><td><code>861-32</code><span class="search-alias">86132</span></td><td>10</td><td>辺田見・水越</td></tr>
    <tr><td>上益城郡御船町</td><td><code>861-33</code><span class="search-alias">86133</span></td><td>3</td><td>七滝（その他）・田代</td></tr>
    <tr><td>上益城郡御船町</td><td><code>861-34</code><span class="search-alias">86134</span></td><td>1</td><td>七滝（松ノ生）</td></tr>
    <tr><td>上益城郡嘉島町</td><td><code>861-31</code><span class="search-alias">86131</span></td><td>10</td><td>北甘木・上六嘉</td></tr>
    <tr><td>上益城郡益城町</td><td><code>861-22</code><span class="search-alias">86122</span></td><td>23</td><td>辻の城・小池</td></tr>
    <tr><td>上益城郡甲佐町</td><td><code>861-32</code><span class="search-alias">86132</span></td><td>5</td><td>糸田・吉田</td></tr>
    <tr><td>上益城郡甲佐町</td><td><code>861-46</code><span class="search-alias">86146</span></td><td>26</td><td>上早川・麻生原</td></tr>
    <tr><td>上益城郡山都町</td><td><code>861-34</code><span class="search-alias">86134</span></td><td>5</td><td>田小野・北中島</td></tr>
    <tr><td>上益城郡山都町</td><td><code>861-35</code><span class="search-alias">86135</span></td><td>29</td><td>下名連石・下馬尾</td></tr>
    <tr><td>上益城郡山都町</td><td><code>861-36</code><span class="search-alias">86136</span></td><td>8</td><td>長原・白藤</td></tr>
    <tr><td>上益城郡山都町</td><td><code>861-37</code><span class="search-alias">86137</span></td><td>9</td><td>上川井野・下川井野</td></tr>
    <tr><td>上益城郡山都町</td><td><code>861-38</code><span class="search-alias">86138</span></td><td>19</td><td>市野原・郷野原</td></tr>
    <tr><td>上益城郡山都町</td><td><code>861-39</code><span class="search-alias">86139</span></td><td>29</td><td>柳井原・馬見原</td></tr>
    <tr><td>八代郡氷川町</td><td><code>869-46</code><span class="search-alias">86946</span></td><td>9</td><td>宮原栄久・立神</td></tr>
    <tr><td>八代郡氷川町</td><td><code>869-48</code><span class="search-alias">86948</span></td><td>11</td><td>高塚・鹿野</td></tr>
    <tr><td>葦北郡芦北町</td><td><code>869-53</code><span class="search-alias">86953</span></td><td>7</td><td>小田浦・横居木</td></tr>
    <tr><td>葦北郡芦北町</td><td><code>869-54</code><span class="search-alias">86954</span></td><td>17</td><td>芦北（その他）・乙千屋</td></tr>
    <tr><td>葦北郡芦北町</td><td><code>869-55</code><span class="search-alias">86955</span></td><td>10</td><td>芦北（北田、中割、西割、松崎）・大川内</td></tr>
    <tr><td>葦北郡芦北町</td><td><code>869-62</code><span class="search-alias">86962</span></td><td>6</td><td>黒岩・吉尾</td></tr>
    <tr><td>葦北郡芦北町</td><td><code>869-63</code><span class="search-alias">86963</span></td><td>8</td><td>市野瀬・白木</td></tr>
    <tr><td>葦北郡津奈木町</td><td><code>869-56</code><span class="search-alias">86956</span></td><td>6</td><td>小津奈木・津奈木</td></tr>
    <tr><td>球磨郡錦町</td><td><code>868-03</code><span class="search-alias">86803</span></td><td>4</td><td>一武・木上</td></tr>
    <tr><td>球磨郡多良木町</td><td><code>868-05</code><span class="search-alias">86805</span></td><td>6</td><td>多良木・黒肥地</td></tr>
    <tr><td>球磨郡湯前町</td><td><code>868-06</code><span class="search-alias">86806</span></td><td>19</td><td>上染田・野中田</td></tr>
    <tr><td>球磨郡水上村</td><td><code>868-07</code><span class="search-alias">86807</span></td><td>4</td><td>湯山・江代</td></tr>
    <tr><td>球磨郡相良村</td><td><code>868-00</code><span class="search-alias">86800</span></td><td>4</td><td>柳瀬・川辺</td></tr>
    <tr><td>球磨郡相良村</td><td><code>868-01</code><span class="search-alias">86801</span></td><td>1</td><td>四浦</td></tr>
    <tr><td>球磨郡五木村</td><td><code>868-02</code><span class="search-alias">86802</span></td><td>4</td><td>甲・乙</td></tr>
    <tr><td>球磨郡山江村</td><td><code>868-00</code><span class="search-alias">86800</span></td><td>3</td><td>山田・万江</td></tr>
    <tr><td>球磨郡球磨村</td><td><code>869-64</code><span class="search-alias">86964</span></td><td>6</td><td>一勝地・三ケ浦</td></tr>
    <tr><td>球磨郡あさぎり町</td><td><code>868-04</code><span class="search-alias">86804</span></td><td>15</td><td>深田西・免田東</td></tr>
    <tr><td>天草郡苓北町</td><td><code>863-25</code><span class="search-alias">86325</span></td><td>8</td><td>上津深江・坂瀬川</td></tr>
    <tr><td>天草郡苓北町</td><td><code>863-26</code><span class="search-alias">86326</span></td><td>1</td><td>都呂々</td></tr>
  </tbody>
</table>
</div>

### 大分県（18 个市区町村，120 个号段，1846 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>大分市</td><td><code>870-00</code><span class="search-alias">87000</span></td><td>46</td><td>東春日町・西春日町</td></tr>
    <tr><td>大分市</td><td><code>870-01</code><span class="search-alias">87001</span></td><td>70</td><td>高城西町（その他）・鶴崎コスモス団地</td></tr>
    <tr><td>大分市</td><td><code>870-02</code><span class="search-alias">87002</span></td><td>25</td><td>宮河内ハイランド・つるさき陽光台</td></tr>
    <tr><td>大分市</td><td><code>870-03</code><span class="search-alias">87003</span></td><td>25</td><td>大分流通業務団地・坂ノ市中央</td></tr>
    <tr><td>大分市</td><td><code>870-08</code><span class="search-alias">87008</span></td><td>85</td><td>王子山の手町・城南山手台</td></tr>
    <tr><td>大分市</td><td><code>870-09</code><span class="search-alias">87009</span></td><td>55</td><td>城東町（３の２２、４の２、４の３０）・牧（１〜３丁目、白滝Ｂ・Ｃ、高見）</td></tr>
    <tr><td>大分市</td><td><code>870-11</code><span class="search-alias">87011</span></td><td>78</td><td>曲（６３５、６３９、６５０、６６９、６７６、６７８、６８９、６９５、７１８、７３３、１４８１、１５５５、１６１８番地）・廻栖野（１〜６５７、７７６〜８２９、８４２〜１３０５、２６９１、２９２５番地）</td></tr>
    <tr><td>大分市</td><td><code>870-12</code><span class="search-alias">87012</span></td><td>13</td><td>廻栖野（その他）・野津原</td></tr>
    <tr><td>大分市</td><td><code>879-21</code><span class="search-alias">87921</span></td><td>5</td><td>志生木・木佐上</td></tr>
    <tr><td>大分市</td><td><code>879-22</code><span class="search-alias">87922</span></td><td>3</td><td>佐賀関・一尺屋</td></tr>
    <tr><td>大分市</td><td><code>879-75</code><span class="search-alias">87975</span></td><td>4</td><td>河原内・安藤</td></tr>
    <tr><td>大分市</td><td><code>879-77</code><span class="search-alias">87977</span></td><td>5</td><td>けやき台・美園団地</td></tr>
    <tr><td>大分市</td><td><code>879-78</code><span class="search-alias">87978</span></td><td>10</td><td>吉野原・梅が丘</td></tr>
    <tr><td>別府市</td><td><code>874-00</code><span class="search-alias">87400</span></td><td>30</td><td>スパランド豊海・亀川四の湯町</td></tr>
    <tr><td>別府市</td><td><code>874-08</code><span class="search-alias">87408</span></td><td>44</td><td>鶴見（大字、番地）・南立石中津留町</td></tr>
    <tr><td>別府市</td><td><code>874-09</code><span class="search-alias">87409</span></td><td>46</td><td>南的ケ浜町・中須賀東町</td></tr>
    <tr><td>別府市</td><td><code>879-55</code><span class="search-alias">87955</span></td><td>2</td><td>古賀原・内成</td></tr>
    <tr><td>中津市</td><td><code>871-00</code><span class="search-alias">87100</span></td><td>92</td><td>金谷（上ノ丁、中ノ丁、西ノ丁、本町、南ノ丁、森ノ丁、山ノ神）・小祝（上方町、中島町、本町、港町）</td></tr>
    <tr><td>中津市</td><td><code>871-01</code><span class="search-alias">87101</span></td><td>21</td><td>相原（２８０３−１、２８０３−２４、２８０３−２５、２８０３−２７、２８０３−３７、２８０３−３８、２８０３−３９、２８０３−４３、２８０３−６９、２８０３−７７、２８０３−９１、２８１８、２８２８、２９２５−７）・三光土田</td></tr>
    <tr><td>中津市</td><td><code>871-02</code><span class="search-alias">87102</span></td><td>8</td><td>本耶馬渓町多志田・本耶馬渓町冠石野</td></tr>
    <tr><td>中津市</td><td><code>871-03</code><span class="search-alias">87103</span></td><td>5</td><td>本耶馬渓町跡田・本耶馬渓町西谷</td></tr>
    <tr><td>中津市</td><td><code>871-04</code><span class="search-alias">87104</span></td><td>18</td><td>耶馬溪町深耶馬・耶馬溪町多志田</td></tr>
    <tr><td>中津市</td><td><code>871-07</code><span class="search-alias">87107</span></td><td>10</td><td>山国町藤野木・山国町平小野</td></tr>
    <tr><td>中津市</td><td><code>879-01</code><span class="search-alias">87901</span></td><td>14</td><td>昭和新田・伊藤田</td></tr>
    <tr><td>中津市</td><td><code>879-02</code><span class="search-alias">87902</span></td><td>5</td><td>三光上深水・三光下深水</td></tr>
    <tr><td>日田市</td><td><code>839-14</code><span class="search-alias">83914</span></td><td>1</td><td>前津江町柚木（１〜８００番地、千蔵木、塔ノ本、仁田原、本村）</td></tr>
    <tr><td>日田市</td><td><code>877-00</code><span class="search-alias">87700</span></td><td>72</td><td>田島（大字）・三芳小渕町</td></tr>
    <tr><td>日田市</td><td><code>877-01</code><span class="search-alias">87701</span></td><td>4</td><td>天瀬町五馬市・天瀬町塚田</td></tr>
    <tr><td>日田市</td><td><code>877-02</code><span class="search-alias">87702</span></td><td>5</td><td>前津江町柚木（その他）・前津江町赤石</td></tr>
    <tr><td>日田市</td><td><code>877-03</code><span class="search-alias">87703</span></td><td>4</td><td>上津江町上野田・上津江町川原</td></tr>
    <tr><td>日田市</td><td><code>877-11</code><span class="search-alias">87711</span></td><td>11</td><td>源栄町（池ノ鶴、皿山）・大肥本町</td></tr>
    <tr><td>日田市</td><td><code>877-12</code><span class="search-alias">87712</span></td><td>13</td><td>源栄町（その他）・小河内町</td></tr>
    <tr><td>日田市</td><td><code>877-13</code><span class="search-alias">87713</span></td><td>19</td><td>東羽田町・あやめ台</td></tr>
    <tr><td>日田市</td><td><code>879-41</code><span class="search-alias">87941</span></td><td>3</td><td>天瀬町女子畑・天瀬町合田</td></tr>
    <tr><td>日田市</td><td><code>879-42</code><span class="search-alias">87942</span></td><td>3</td><td>天瀬町桜竹・天瀬町湯山</td></tr>
    <tr><td>佐伯市</td><td><code>876-00</code><span class="search-alias">87600</span></td><td>45</td><td>日向泊浦・鶴岡西町</td></tr>
    <tr><td>佐伯市</td><td><code>876-01</code><span class="search-alias">87601</span></td><td>12</td><td>弥生山梨子・弥生大坂本</td></tr>
    <tr><td>佐伯市</td><td><code>876-02</code><span class="search-alias">87602</span></td><td>12</td><td>本匠井ノ上・本匠堂ノ間</td></tr>
    <tr><td>佐伯市</td><td><code>876-08</code><span class="search-alias">87608</span></td><td>38</td><td>中ノ島東町・城下西町</td></tr>
    <tr><td>佐伯市</td><td><code>876-11</code><span class="search-alias">87611</span></td><td>6</td><td>霞ケ浦・海崎</td></tr>
    <tr><td>佐伯市</td><td><code>876-12</code><span class="search-alias">87612</span></td><td>6</td><td>鶴見中越浦（その他）・鶴見有明浦</td></tr>
    <tr><td>佐伯市</td><td><code>876-13</code><span class="search-alias">87613</span></td><td>5</td><td>米水津浦代浦（間越、芳ケ浦）・鶴見中越浦（猿戸、広浦）</td></tr>
    <tr><td>佐伯市</td><td><code>876-14</code><span class="search-alias">87614</span></td><td>5</td><td>米水津浦代浦（その他）・米水津宮野浦</td></tr>
    <tr><td>佐伯市</td><td><code>876-15</code><span class="search-alias">87615</span></td><td>3</td><td>堅田・青山</td></tr>
    <tr><td>佐伯市</td><td><code>876-21</code><span class="search-alias">87621</span></td><td>1</td><td>木立</td></tr>
    <tr><td>佐伯市</td><td><code>876-22</code><span class="search-alias">87622</span></td><td>3</td><td>蒲江楠本浦・蒲江畑野浦</td></tr>
    <tr><td>佐伯市</td><td><code>876-23</code><span class="search-alias">87623</span></td><td>2</td><td>蒲江竹野浦河内・蒲江西野浦</td></tr>
    <tr><td>佐伯市</td><td><code>876-24</code><span class="search-alias">87624</span></td><td>7</td><td>蒲江野々河内浦・蒲江波当津浦</td></tr>
    <tr><td>佐伯市</td><td><code>879-26</code><span class="search-alias">87926</span></td><td>3</td><td>上浦浅海井浦・上浦最勝海浦</td></tr>
    <tr><td>佐伯市</td><td><code>879-31</code><span class="search-alias">87931</span></td><td>5</td><td>直川仁田原・直川下直見</td></tr>
    <tr><td>佐伯市</td><td><code>879-32</code><span class="search-alias">87932</span></td><td>5</td><td>宇目塩見園・宇目重岡</td></tr>
    <tr><td>佐伯市</td><td><code>879-33</code><span class="search-alias">87933</span></td><td>2</td><td>宇目南田原・宇目小野市</td></tr>
    <tr><td>佐伯市</td><td><code>879-34</code><span class="search-alias">87934</span></td><td>2</td><td>宇目木浦鉱山・宇目木浦内</td></tr>
    <tr><td>臼杵市</td><td><code>875-00</code><span class="search-alias">87500</span></td><td>40</td><td>久木小野・板知屋</td></tr>
    <tr><td>臼杵市</td><td><code>875-02</code><span class="search-alias">87502</span></td><td>20</td><td>野津町東谷（その他）・野津町前河内</td></tr>
    <tr><td>臼杵市</td><td><code>875-03</code><span class="search-alias">87503</span></td><td>8</td><td>野津町東谷（三重谷）・野津町西神野</td></tr>
    <tr><td>津久見市</td><td><code>879-24</code><span class="search-alias">87924</span></td><td>35</td><td>セメント町・井無田町</td></tr>
    <tr><td>津久見市</td><td><code>879-25</code><span class="search-alias">87925</span></td><td>1</td><td>保戸島</td></tr>
    <tr><td>津久見市</td><td><code>879-26</code><span class="search-alias">87926</span></td><td>3</td><td>四浦・日見</td></tr>
    <tr><td>竹田市</td><td><code>878-00</code><span class="search-alias">87800</span></td><td>24</td><td>向山田・穴井迫</td></tr>
    <tr><td>竹田市</td><td><code>878-01</code><span class="search-alias">87801</span></td><td>16</td><td>久保（その他）・下志土知</td></tr>
    <tr><td>竹田市</td><td><code>878-02</code><span class="search-alias">87802</span></td><td>7</td><td>久保（１４４９番地）・久住町添ケ津留</td></tr>
    <tr><td>竹田市</td><td><code>878-04</code><span class="search-alias">87804</span></td><td>4</td><td>直入町下田北・直入町上田北</td></tr>
    <tr><td>竹田市</td><td><code>878-05</code><span class="search-alias">87805</span></td><td>6</td><td>九重野・中角</td></tr>
    <tr><td>竹田市</td><td><code>879-61</code><span class="search-alias">87961</span></td><td>26</td><td>荻町西福寺・荻町高練木</td></tr>
    <tr><td>豊後高田市</td><td><code>872-11</code><span class="search-alias">87211</span></td><td>7</td><td>大岩屋・西真玉</td></tr>
    <tr><td>豊後高田市</td><td><code>872-12</code><span class="search-alias">87212</span></td><td>7</td><td>上香々地・香々地</td></tr>
    <tr><td>豊後高田市</td><td><code>879-06</code><span class="search-alias">87906</span></td><td>27</td><td>鍛治屋町・中央通</td></tr>
    <tr><td>豊後高田市</td><td><code>879-07</code><span class="search-alias">87907</span></td><td>9</td><td>長岩屋・加礼川</td></tr>
    <tr><td>豊後高田市</td><td><code>879-08</code><span class="search-alias">87908</span></td><td>9</td><td>田染上野・田染小崎</td></tr>
    <tr><td>杵築市</td><td><code>873-00</code><span class="search-alias">87300</span></td><td>24</td><td>大田俣水（天堤）・大片平</td></tr>
    <tr><td>杵築市</td><td><code>879-09</code><span class="search-alias">87909</span></td><td>7</td><td>大田俣水（その他）・大田波多方</td></tr>
    <tr><td>杵築市</td><td><code>879-13</code><span class="search-alias">87913</span></td><td>13</td><td>山香町久木野尾・山香町内河野</td></tr>
    <tr><td>宇佐市</td><td><code>872-00</code><span class="search-alias">87200</span></td><td>21</td><td>北鶴田新田・久兵衛新田</td></tr>
    <tr><td>宇佐市</td><td><code>872-01</code><span class="search-alias">87201</span></td><td>8</td><td>上矢部・下矢部</td></tr>
    <tr><td>宇佐市</td><td><code>872-03</code><span class="search-alias">87203</span></td><td>29</td><td>院内町小野川内・上拝田（新洞）</td></tr>
    <tr><td>宇佐市</td><td><code>872-04</code><span class="search-alias">87204</span></td><td>22</td><td>院内町羽馬礼・院内町上恵良</td></tr>
    <tr><td>宇佐市</td><td><code>872-05</code><span class="search-alias">87205</span></td><td>27</td><td>安心院町正覚寺・安心院町有徳原</td></tr>
    <tr><td>宇佐市</td><td><code>872-06</code><span class="search-alias">87206</span></td><td>14</td><td>安心院町内川野・安心院町口ノ坪</td></tr>
    <tr><td>宇佐市</td><td><code>872-07</code><span class="search-alias">87207</span></td><td>12</td><td>安心院町東恵良・安心院町五郎丸</td></tr>
    <tr><td>宇佐市</td><td><code>872-08</code><span class="search-alias">87208</span></td><td>19</td><td>安心院町上内河野・安心院町下内河野</td></tr>
    <tr><td>宇佐市</td><td><code>879-01</code><span class="search-alias">87901</span></td><td>7</td><td>中敷田・上敷田</td></tr>
    <tr><td>宇佐市</td><td><code>879-02</code><span class="search-alias">87902</span></td><td>7</td><td>南敷田・大根川</td></tr>
    <tr><td>宇佐市</td><td><code>879-03</code><span class="search-alias">87903</span></td><td>16</td><td>乙女新田・下時枝</td></tr>
    <tr><td>宇佐市</td><td><code>879-04</code><span class="search-alias">87904</span></td><td>22</td><td>上拝田（その他）・下元重</td></tr>
    <tr><td>宇佐市</td><td><code>879-05</code><span class="search-alias">87905</span></td><td>10</td><td>岳ノ首・山袋</td></tr>
    <tr><td>宇佐市</td><td><code>879-11</code><span class="search-alias">87911</span></td><td>16</td><td>東大堀・苅宇田</td></tr>
    <tr><td>豊後大野市</td><td><code>879-62</code><span class="search-alias">87962</span></td><td>9</td><td>朝地町上尾塚・朝地町板井迫</td></tr>
    <tr><td>豊後大野市</td><td><code>879-63</code><span class="search-alias">87963</span></td><td>4</td><td>朝地町鳥田・朝地町綿田</td></tr>
    <tr><td>豊後大野市</td><td><code>879-64</code><span class="search-alias">87964</span></td><td>24</td><td>大野町中土師・大野町代三五</td></tr>
    <tr><td>豊後大野市</td><td><code>879-66</code><span class="search-alias">87966</span></td><td>22</td><td>緒方町馬背畑・緒方町下自在</td></tr>
    <tr><td>豊後大野市</td><td><code>879-67</code><span class="search-alias">87967</span></td><td>9</td><td>緒方町上冬原・緒方町上年野</td></tr>
    <tr><td>豊後大野市</td><td><code>879-68</code><span class="search-alias">87968</span></td><td>5</td><td>緒方町尾平鉱山・緒方町上畑</td></tr>
    <tr><td>豊後大野市</td><td><code>879-69</code><span class="search-alias">87969</span></td><td>11</td><td>清川町左右知・清川町大白谷</td></tr>
    <tr><td>豊後大野市</td><td><code>879-71</code><span class="search-alias">87971</span></td><td>25</td><td>三重町上田原・三重町井迫</td></tr>
    <tr><td>豊後大野市</td><td><code>879-72</code><span class="search-alias">87972</span></td><td>4</td><td>三重町大白谷・三重町中津留</td></tr>
    <tr><td>豊後大野市</td><td><code>879-73</code><span class="search-alias">87973</span></td><td>13</td><td>犬飼町西寒田・犬飼町高津原</td></tr>
    <tr><td>豊後大野市</td><td><code>879-74</code><span class="search-alias">87974</span></td><td>8</td><td>千歳町下山・千歳町石田</td></tr>
    <tr><td>由布市</td><td><code>879-51</code><span class="search-alias">87951</span></td><td>8</td><td>湯布院町下湯平・湯布院町川西</td></tr>
    <tr><td>由布市</td><td><code>879-54</code><span class="search-alias">87954</span></td><td>24</td><td>庄内町直野内山・庄内町東大津留</td></tr>
    <tr><td>由布市</td><td><code>879-55</code><span class="search-alias">87955</span></td><td>22</td><td>挾間町医大ケ丘・挾間町七蔵司</td></tr>
    <tr><td>国東市</td><td><code>872-13</code><span class="search-alias">87213</span></td><td>4</td><td>国見町竹田津・国見町西方寺</td></tr>
    <tr><td>国東市</td><td><code>872-14</code><span class="search-alias">87214</span></td><td>6</td><td>国見町伊美・国見町赤根</td></tr>
    <tr><td>国東市</td><td><code>872-16</code><span class="search-alias">87216</span></td><td>7</td><td>国見町小熊毛・国見町大熊毛</td></tr>
    <tr><td>国東市</td><td><code>873-00</code><span class="search-alias">87300</span></td><td>1</td><td>安岐町矢川（天堤）</td></tr>
    <tr><td>国東市</td><td><code>873-02</code><span class="search-alias">87302</span></td><td>15</td><td>安岐町瀬戸田・安岐町油留木</td></tr>
    <tr><td>国東市</td><td><code>873-03</code><span class="search-alias">87303</span></td><td>6</td><td>安岐町矢川（その他）・安岐町朝来</td></tr>
    <tr><td>国東市</td><td><code>873-04</code><span class="search-alias">87304</span></td><td>14</td><td>武蔵町向陽台・武蔵町志和利</td></tr>
    <tr><td>国東市</td><td><code>873-05</code><span class="search-alias">87305</span></td><td>18</td><td>国東町安国寺・国東町治郎丸</td></tr>
    <tr><td>国東市</td><td><code>873-06</code><span class="search-alias">87306</span></td><td>6</td><td>国東町富来浦・国東町東堅来</td></tr>
    <tr><td>東国東郡姫島村</td><td><code>872-15</code><span class="search-alias">87215</span></td><td>1</td><td>姫島村一円</td></tr>
    <tr><td>速見郡日出町</td><td><code>879-15</code><span class="search-alias">87915</span></td><td>10</td><td>日出町の次に番地がくる場合・真那井</td></tr>
    <tr><td>玖珠郡九重町</td><td><code>879-46</code><span class="search-alias">87946</span></td><td>3</td><td>右田（その他）・松木</td></tr>
    <tr><td>玖珠郡九重町</td><td><code>879-47</code><span class="search-alias">87947</span></td><td>4</td><td>粟野・菅原</td></tr>
    <tr><td>玖珠郡九重町</td><td><code>879-48</code><span class="search-alias">87948</span></td><td>4</td><td>後野上・右田</td></tr>
    <tr><td>玖珠郡九重町</td><td><code>879-49</code><span class="search-alias">87949</span></td><td>2</td><td>湯坪・田野</td></tr>
    <tr><td>玖珠郡玖珠町</td><td><code>879-43</code><span class="search-alias">87943</span></td><td>3</td><td>山浦（秋畑、荻原、下園、下ノ寺、杉河内、千重、早水、中野、中泊里、花香、牧場）・四日市（その他）</td></tr>
    <tr><td>玖珠郡玖珠町</td><td><code>879-44</code><span class="search-alias">87944</span></td><td>11</td><td>四日市・日出生</td></tr>
    <tr><td>玖珠郡玖珠町</td><td><code>879-45</code><span class="search-alias">87945</span></td><td>3</td><td>古後・山下</td></tr>
    <tr><td>玖珠郡玖珠町</td><td><code>879-47</code><span class="search-alias">87947</span></td><td>1</td><td>山浦（第一大原野、第二大原野、阿蘇釣）</td></tr>
  </tbody>
</table>
</div>

### 宮崎県（26 个市区町村，82 个号段，876 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>宮崎市</td><td><code>880-00</code><span class="search-alias">88000</span></td><td>43</td><td>大瀬町（その他）・瓜生野（その他）</td></tr>
    <tr><td>宮崎市</td><td><code>880-01</code><span class="search-alias">88001</span></td><td>5</td><td>島之内・新名爪</td></tr>
    <tr><td>宮崎市</td><td><code>880-02</code><span class="search-alias">88002</span></td><td>5</td><td>佐土原町下田島・佐土原町松小路</td></tr>
    <tr><td>宮崎市</td><td><code>880-03</code><span class="search-alias">88003</span></td><td>5</td><td>佐土原町東上那珂・佐土原町西上那珂</td></tr>
    <tr><td>宮崎市</td><td><code>880-08</code><span class="search-alias">88008</span></td><td>57</td><td>阿波岐原町・出来島町</td></tr>
    <tr><td>宮崎市</td><td><code>880-09</code><span class="search-alias">88009</span></td><td>48</td><td>福島町（番地）・恒久（番地）</td></tr>
    <tr><td>宮崎市</td><td><code>880-21</code><span class="search-alias">88021</span></td><td>11</td><td>細江（その他）・小松台北町</td></tr>
    <tr><td>宮崎市</td><td><code>880-22</code><span class="search-alias">88022</span></td><td>13</td><td>高岡町上倉永（その他）・高岡町小山田</td></tr>
    <tr><td>宮崎市</td><td><code>880-23</code><span class="search-alias">88023</span></td><td>4</td><td>高岡町浦之名（その他）・高岡町五町（その他）</td></tr>
    <tr><td>宮崎市</td><td><code>889-16</code><span class="search-alias">88916</span></td><td>12</td><td>清武町加納（番地）・清武町池田台北</td></tr>
    <tr><td>宮崎市</td><td><code>889-17</code><span class="search-alias">88917</span></td><td>6</td><td>高岡町上倉永（１２０６〜１２６８番地、内の八重）・田野町あけぼの</td></tr>
    <tr><td>宮崎市</td><td><code>889-21</code><span class="search-alias">88921</span></td><td>10</td><td>学園木花台西・学園木花台北</td></tr>
    <tr><td>宮崎市</td><td><code>889-23</code><span class="search-alias">88923</span></td><td>1</td><td>内海</td></tr>
    <tr><td>都城市</td><td><code>880-23</code><span class="search-alias">88023</span></td><td>1</td><td>山之口町山之口（上平野、仲田）</td></tr>
    <tr><td>都城市</td><td><code>885-00</code><span class="search-alias">88500</span></td><td>62</td><td>志比田町・菖蒲原町</td></tr>
    <tr><td>都城市</td><td><code>885-01</code><span class="search-alias">88501</span></td><td>4</td><td>菓子野町・関之尾町</td></tr>
    <tr><td>都城市</td><td><code>885-02</code><span class="search-alias">88502</span></td><td>5</td><td>吉之元町・御池町</td></tr>
    <tr><td>都城市</td><td><code>885-11</code><span class="search-alias">88511</span></td><td>5</td><td>野々美谷町・下水流町</td></tr>
    <tr><td>都城市</td><td><code>885-12</code><span class="search-alias">88512</span></td><td>5</td><td>高城町大井手・高城町穂満坊</td></tr>
    <tr><td>都城市</td><td><code>885-13</code><span class="search-alias">88513</span></td><td>2</td><td>高城町有水・高城町四家</td></tr>
    <tr><td>都城市</td><td><code>889-18</code><span class="search-alias">88918</span></td><td>3</td><td>山之口町山之口（その他）・山之口町花木</td></tr>
    <tr><td>都城市</td><td><code>889-45</code><span class="search-alias">88945</span></td><td>6</td><td>高崎町大牟田・高崎町東霧島</td></tr>
    <tr><td>都城市</td><td><code>889-46</code><span class="search-alias">88946</span></td><td>2</td><td>山田町中霧島・山田町山田</td></tr>
    <tr><td>延岡市</td><td><code>882-00</code><span class="search-alias">88200</span></td><td>70</td><td>北川町川内名（祝子川）・柚の木田町</td></tr>
    <tr><td>延岡市</td><td><code>882-01</code><span class="search-alias">88201</span></td><td>13</td><td>北方町北久保山・北方町南久保山</td></tr>
    <tr><td>延岡市</td><td><code>882-02</code><span class="search-alias">88202</span></td><td>13</td><td>北方町美々地・北方町上鹿川</td></tr>
    <tr><td>延岡市</td><td><code>882-08</code><span class="search-alias">88208</span></td><td>58</td><td>東本小路・上三輪町</td></tr>
    <tr><td>延岡市</td><td><code>889-01</code><span class="search-alias">88901</span></td><td>2</td><td>北川町川内名（その他）・北川町長井</td></tr>
    <tr><td>延岡市</td><td><code>889-03</code><span class="search-alias">88903</span></td><td>6</td><td>北浦町三川内・北浦町宮野浦</td></tr>
    <tr><td>延岡市</td><td><code>889-05</code><span class="search-alias">88905</span></td><td>14</td><td>北一ケ岡・土々呂町</td></tr>
    <tr><td>日南市</td><td><code>887-00</code><span class="search-alias">88700</span></td><td>24</td><td>上平野町・中央通</td></tr>
    <tr><td>日南市</td><td><code>887-01</code><span class="search-alias">88701</span></td><td>3</td><td>伊比井・富土</td></tr>
    <tr><td>日南市</td><td><code>889-24</code><span class="search-alias">88924</span></td><td>3</td><td>北郷町郷之原・北郷町北河内</td></tr>
    <tr><td>日南市</td><td><code>889-25</code><span class="search-alias">88925</span></td><td>16</td><td>東弁分甲・東弁分乙</td></tr>
    <tr><td>日南市</td><td><code>889-31</code><span class="search-alias">88931</span></td><td>9</td><td>毛吉田・塚田乙</td></tr>
    <tr><td>日南市</td><td><code>889-32</code><span class="search-alias">88932</span></td><td>14</td><td>南郷町谷之口・南郷町津屋野</td></tr>
    <tr><td>小林市</td><td><code>886-00</code><span class="search-alias">88600</span></td><td>10</td><td>東方（その他）・南西方</td></tr>
    <tr><td>小林市</td><td><code>886-01</code><span class="search-alias">88601</span></td><td>6</td><td>東方（５７４１、５８７１番地）・須木鳥田町</td></tr>
    <tr><td>小林市</td><td><code>886-02</code><span class="search-alias">88602</span></td><td>3</td><td>野尻町三ケ野山・野尻町紙屋</td></tr>
    <tr><td>日向市</td><td><code>883-00</code><span class="search-alias">88300</span></td><td>41</td><td>財光寺往還町・日知屋古田町</td></tr>
    <tr><td>日向市</td><td><code>883-01</code><span class="search-alias">88301</span></td><td>10</td><td>東郷町山陰戊（５１３の１以内）・東郷町山陰乙（その他）</td></tr>
    <tr><td>日向市</td><td><code>883-02</code><span class="search-alias">88302</span></td><td>3</td><td>東郷町山陰戊（その他）・東郷町下三ケ</td></tr>
    <tr><td>日向市</td><td><code>889-11</code><span class="search-alias">88911</span></td><td>4</td><td>東郷町山陰乙（鳥川）・東郷町山陰甲</td></tr>
    <tr><td>串間市</td><td><code>888-00</code><span class="search-alias">88800</span></td><td>13</td><td>奴久見・西浜</td></tr>
    <tr><td>串間市</td><td><code>888-02</code><span class="search-alias">88802</span></td><td>2</td><td>都井・大納</td></tr>
    <tr><td>串間市</td><td><code>889-33</code><span class="search-alias">88933</span></td><td>1</td><td>市木</td></tr>
    <tr><td>串間市</td><td><code>889-35</code><span class="search-alias">88935</span></td><td>4</td><td>大矢取・奈留</td></tr>
    <tr><td>西都市</td><td><code>880-03</code><span class="search-alias">88003</span></td><td>1</td><td>現王島</td></tr>
    <tr><td>西都市</td><td><code>881-00</code><span class="search-alias">88100</span></td><td>27</td><td>水流崎町・小野崎町</td></tr>
    <tr><td>西都市</td><td><code>881-01</code><span class="search-alias">88101</span></td><td>12</td><td>都於郡町・下三財</td></tr>
    <tr><td>西都市</td><td><code>881-11</code><span class="search-alias">88111</span></td><td>3</td><td>尾八重・片内</td></tr>
    <tr><td>西都市</td><td><code>881-12</code><span class="search-alias">88112</span></td><td>3</td><td>銀鏡・八重</td></tr>
    <tr><td>えびの市</td><td><code>889-41</code><span class="search-alias">88941</span></td><td>10</td><td>柳水流・昌明寺</td></tr>
    <tr><td>えびの市</td><td><code>889-42</code><span class="search-alias">88942</span></td><td>10</td><td>東長江浦・西長江浦</td></tr>
    <tr><td>えびの市</td><td><code>889-43</code><span class="search-alias">88943</span></td><td>11</td><td>大明司・杉水流</td></tr>
    <tr><td>北諸県郡三股町</td><td><code>889-19</code><span class="search-alias">88919</span></td><td>12</td><td>五本松・新馬場</td></tr>
    <tr><td>西諸県郡高原町</td><td><code>889-44</code><span class="search-alias">88944</span></td><td>5</td><td>蒲牟田・後川内</td></tr>
    <tr><td>東諸県郡国富町</td><td><code>880-11</code><span class="search-alias">88011</span></td><td>14</td><td>伊左生（吹上）・岩知野</td></tr>
    <tr><td>東諸県郡国富町</td><td><code>880-12</code><span class="search-alias">88012</span></td><td>4</td><td>伊左生（その他）・八代南俣</td></tr>
    <tr><td>東諸県郡綾町</td><td><code>880-13</code><span class="search-alias">88013</span></td><td>4</td><td>南俣・入野</td></tr>
    <tr><td>児湯郡高鍋町</td><td><code>884-00</code><span class="search-alias">88400</span></td><td>7</td><td>南高鍋・蚊口浦</td></tr>
    <tr><td>児湯郡新富町</td><td><code>889-14</code><span class="search-alias">88914</span></td><td>12</td><td>富田東・富田西</td></tr>
    <tr><td>児湯郡西米良村</td><td><code>881-13</code><span class="search-alias">88113</span></td><td>3</td><td>越野尾・横野</td></tr>
    <tr><td>児湯郡西米良村</td><td><code>881-14</code><span class="search-alias">88114</span></td><td>5</td><td>上米良・板谷</td></tr>
    <tr><td>児湯郡木城町</td><td><code>884-01</code><span class="search-alias">88401</span></td><td>6</td><td>石河内・中之又</td></tr>
    <tr><td>児湯郡川南町</td><td><code>889-13</code><span class="search-alias">88913</span></td><td>3</td><td>平田・川南</td></tr>
    <tr><td>児湯郡都農町</td><td><code>889-12</code><span class="search-alias">88912</span></td><td>2</td><td>川北</td></tr>
    <tr><td>東臼杵郡門川町</td><td><code>889-06</code><span class="search-alias">88906</span></td><td>19</td><td>門川尾末・城ケ丘</td></tr>
    <tr><td>東臼杵郡諸塚村</td><td><code>883-13</code><span class="search-alias">88313</span></td><td>3</td><td>七ツ山（その他）・家代</td></tr>
    <tr><td>東臼杵郡諸塚村</td><td><code>883-14</code><span class="search-alias">88314</span></td><td>1</td><td>七ツ山（飯干、小原井、川内、立岩、八重の平、本村）</td></tr>
    <tr><td>東臼杵郡椎葉村</td><td><code>883-04</code><span class="search-alias">88304</span></td><td>1</td><td>大河内</td></tr>
    <tr><td>東臼杵郡椎葉村</td><td><code>883-16</code><span class="search-alias">88316</span></td><td>5</td><td>大河内（その他）・下福良</td></tr>
    <tr><td>東臼杵郡美郷町</td><td><code>883-03</code><span class="search-alias">88303</span></td><td>6</td><td>南郷上渡川・南郷山三ヶ</td></tr>
    <tr><td>東臼杵郡美郷町</td><td><code>883-11</code><span class="search-alias">88311</span></td><td>3</td><td>西郷立石・西郷田代</td></tr>
    <tr><td>東臼杵郡美郷町</td><td><code>883-12</code><span class="search-alias">88312</span></td><td>2</td><td>西郷山三ヶ・西郷小原</td></tr>
    <tr><td>東臼杵郡美郷町</td><td><code>889-09</code><span class="search-alias">88909</span></td><td>3</td><td>北郷宇納間・北郷黒木</td></tr>
    <tr><td>西臼杵郡高千穂町</td><td><code>882-11</code><span class="search-alias">88211</span></td><td>4</td><td>三田井・向山</td></tr>
    <tr><td>西臼杵郡高千穂町</td><td><code>882-14</code><span class="search-alias">88214</span></td><td>5</td><td>五ケ所・下野</td></tr>
    <tr><td>西臼杵郡高千穂町</td><td><code>882-16</code><span class="search-alias">88216</span></td><td>2</td><td>上岩戸・岩戸</td></tr>
    <tr><td>西臼杵郡日之影町</td><td><code>882-03</code><span class="search-alias">88203</span></td><td>3</td><td>七折（阿下、笠戸、椛木、鹿川、新町、滝ノ内、中川、西ノ内、舟ノ尾、八戸、簗崎）・岩井川（境野）</td></tr>
    <tr><td>西臼杵郡日之影町</td><td><code>882-04</code><span class="search-alias">88204</span></td><td>4</td><td>岩井川（その他）・七折（その他）</td></tr>
    <tr><td>西臼杵郡五ヶ瀬町</td><td><code>882-12</code><span class="search-alias">88212</span></td><td>4</td><td>三ヶ所・桑野内</td></tr>
  </tbody>
</table>
</div>

### 鹿児島県（43 个市区町村，175 个号段，1453 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>鹿児島市</td><td><code>890-00</code><span class="search-alias">89000</span></td><td>63</td><td>桜ケ丘（７、８丁目）・小野町（その他）</td></tr>
    <tr><td>鹿児島市</td><td><code>891-01</code><span class="search-alias">89101</span></td><td>29</td><td>希望ケ丘町・五ケ別府町</td></tr>
    <tr><td>鹿児島市</td><td><code>891-02</code><span class="search-alias">89102</span></td><td>6</td><td>喜入瀬々串町・喜入前之浜町</td></tr>
    <tr><td>鹿児島市</td><td><code>891-11</code><span class="search-alias">89111</span></td><td>8</td><td>郡山岳町・有屋田町</td></tr>
    <tr><td>鹿児島市</td><td><code>891-12</code><span class="search-alias">89112</span></td><td>10</td><td>川上町（３６４９、３６６１、３６６７、３６６７−３、３６６９−４、３６７１、３６７２、３６７３−１、３６７４、３６７４−２、３６７４−８、３６８０−１、３７０１、３７０４、３７２３−３、３７２３−５、４１２５、４１２８、４１２８−３、４１２８−４、４１２８−５、４１３２、４１３２−４、４１３３、４１３３−２、４１３８、４２０３、４２０３−１、４２０９、４２０９−６、４２１１−１、４２１５、４２１５−１、４２１６−３、４２１６−１０、４２１６−１２、４２３６−１、４２３８、４２３８−１、４２３８−２、４２４１、４２４２、４２４２−３、４２４４、４２４４−１、４２４４−３、４２４４−４番地）・伊敷町（４７１０〜４７４１、４７４７〜４７６１−３番地）</td></tr>
    <tr><td>鹿児島市</td><td><code>891-13</code><span class="search-alias">89113</span></td><td>6</td><td>西佐多町・宮之浦町</td></tr>
    <tr><td>鹿児島市</td><td><code>891-14</code><span class="search-alias">89114</span></td><td>13</td><td>黒神町（その他）・桜島赤生原町</td></tr>
    <tr><td>鹿児島市</td><td><code>891-15</code><span class="search-alias">89115</span></td><td>6</td><td>黒神町（枦ノ木ケ谷）・東桜島町</td></tr>
    <tr><td>鹿児島市</td><td><code>892-08</code><span class="search-alias">89208</span></td><td>55</td><td>岡之原町（８３２の２・４、８５２の３）・玉里団地（２、３丁目）</td></tr>
    <tr><td>鹿児島市</td><td><code>899-25</code><span class="search-alias">89925</span></td><td>1</td><td>小山田町（５１９９、５２００、５２０５番地）</td></tr>
    <tr><td>鹿児島市</td><td><code>899-27</code><span class="search-alias">89927</span></td><td>9</td><td>入佐町（その他）・松陽台町</td></tr>
    <tr><td>鹿児島市</td><td><code>899-32</code><span class="search-alias">89932</span></td><td>1</td><td>入佐町（１７３８、１７３９番地）</td></tr>
    <tr><td>鹿屋市</td><td><code>891-23</code><span class="search-alias">89123</span></td><td>12</td><td>根木原町・小野原町</td></tr>
    <tr><td>鹿屋市</td><td><code>893-00</code><span class="search-alias">89300</span></td><td>51</td><td>大姶良町・永野田町</td></tr>
    <tr><td>鹿屋市</td><td><code>893-01</code><span class="search-alias">89301</span></td><td>2</td><td>上高隈町・下高隈町</td></tr>
    <tr><td>鹿屋市</td><td><code>893-02</code><span class="search-alias">89302</span></td><td>3</td><td>輝北町上百引・輝北町下百引</td></tr>
    <tr><td>鹿屋市</td><td><code>893-11</code><span class="search-alias">89311</span></td><td>3</td><td>吾平町下名・吾平町上名</td></tr>
    <tr><td>鹿屋市</td><td><code>893-16</code><span class="search-alias">89316</span></td><td>5</td><td>串良町下小原・串良町細山田</td></tr>
    <tr><td>鹿屋市</td><td><code>899-85</code><span class="search-alias">89985</span></td><td>2</td><td>輝北町諏訪原・輝北町市成</td></tr>
    <tr><td>枕崎市</td><td><code>898-00</code><span class="search-alias">89800</span></td><td>83</td><td>火之神岬町・火之神北町</td></tr>
    <tr><td>阿久根市</td><td><code>899-11</code><span class="search-alias">89911</span></td><td>1</td><td>脇本</td></tr>
    <tr><td>阿久根市</td><td><code>899-16</code><span class="search-alias">89916</span></td><td>21</td><td>鶴川内・赤瀬川</td></tr>
    <tr><td>阿久根市</td><td><code>899-17</code><span class="search-alias">89917</span></td><td>1</td><td>大川</td></tr>
    <tr><td>出水市</td><td><code>899-01</code><span class="search-alias">89901</span></td><td>13</td><td>米ノ津町・下知識町</td></tr>
    <tr><td>出水市</td><td><code>899-02</code><span class="search-alias">89902</span></td><td>16</td><td>西出水町・五万石町</td></tr>
    <tr><td>出水市</td><td><code>899-03</code><span class="search-alias">89903</span></td><td>2</td><td>下大川内・上大川内</td></tr>
    <tr><td>出水市</td><td><code>899-04</code><span class="search-alias">89904</span></td><td>8</td><td>高尾野町下高尾野・高尾野町大久保</td></tr>
    <tr><td>出水市</td><td><code>899-05</code><span class="search-alias">89905</span></td><td>2</td><td>野田町上名・野田町下名</td></tr>
    <tr><td>指宿市</td><td><code>891-03</code><span class="search-alias">89103</span></td><td>6</td><td>東方（６００〜５９７４、５９７６〜７８１６、７８３３、７８３４、１０６０３〜１１０１５）・新西方</td></tr>
    <tr><td>指宿市</td><td><code>891-04</code><span class="search-alias">89104</span></td><td>7</td><td>東方（その他）・十二町</td></tr>
    <tr><td>指宿市</td><td><code>891-05</code><span class="search-alias">89105</span></td><td>13</td><td>山川大山（その他）・山川浜児ケ水</td></tr>
    <tr><td>指宿市</td><td><code>891-06</code><span class="search-alias">89106</span></td><td>6</td><td>開聞仙田・山川大山</td></tr>
    <tr><td>西之表市</td><td><code>891-31</code><span class="search-alias">89131</span></td><td>13</td><td>安納（１〜３０４８、４９０１〜４９３０番地）・桜が丘</td></tr>
    <tr><td>西之表市</td><td><code>891-32</code><span class="search-alias">89132</span></td><td>3</td><td>安納（その他）・伊関</td></tr>
    <tr><td>西之表市</td><td><code>891-34</code><span class="search-alias">89134</span></td><td>2</td><td>古田・安城</td></tr>
    <tr><td>垂水市</td><td><code>891-21</code><span class="search-alias">89121</span></td><td>21</td><td>南松原町・潮彩町</td></tr>
    <tr><td>垂水市</td><td><code>899-46</code><span class="search-alias">89946</span></td><td>3</td><td>牛根麓・牛根境</td></tr>
    <tr><td>薩摩川内市</td><td><code>895-00</code><span class="search-alias">89500</span></td><td>48</td><td>運動公園町（その他）・東大小路町</td></tr>
    <tr><td>薩摩川内市</td><td><code>895-01</code><span class="search-alias">89501</span></td><td>3</td><td>久見崎町・高江町</td></tr>
    <tr><td>薩摩川内市</td><td><code>895-02</code><span class="search-alias">89502</span></td><td>4</td><td>運動公園町（３０３０番地）・高城町</td></tr>
    <tr><td>薩摩川内市</td><td><code>895-11</code><span class="search-alias">89511</span></td><td>6</td><td>東郷町斧渕・東郷町藤川</td></tr>
    <tr><td>薩摩川内市</td><td><code>895-12</code><span class="search-alias">89512</span></td><td>3</td><td>樋脇町塔之原・樋脇町市比野</td></tr>
    <tr><td>薩摩川内市</td><td><code>895-14</code><span class="search-alias">89514</span></td><td>2</td><td>入来町浦之名・入来町副田</td></tr>
    <tr><td>薩摩川内市</td><td><code>895-15</code><span class="search-alias">89515</span></td><td>4</td><td>祁答院町藺牟田・祁答院町下手</td></tr>
    <tr><td>薩摩川内市</td><td><code>896-11</code><span class="search-alias">89611</span></td><td>1</td><td>里町里</td></tr>
    <tr><td>薩摩川内市</td><td><code>896-12</code><span class="search-alias">89612</span></td><td>7</td><td>上甑町桑之浦・上甑町江石</td></tr>
    <tr><td>薩摩川内市</td><td><code>896-13</code><span class="search-alias">89613</span></td><td>1</td><td>鹿島町藺牟田</td></tr>
    <tr><td>薩摩川内市</td><td><code>896-14</code><span class="search-alias">89614</span></td><td>2</td><td>下甑町瀬々野浦（１７００番地〜、内川内）・下甑町長浜</td></tr>
    <tr><td>薩摩川内市</td><td><code>896-15</code><span class="search-alias">89615</span></td><td>2</td><td>下甑町瀬々野浦（その他）・下甑町青瀬</td></tr>
    <tr><td>薩摩川内市</td><td><code>896-16</code><span class="search-alias">89616</span></td><td>2</td><td>下甑町片野浦・下甑町手打</td></tr>
    <tr><td>薩摩川内市</td><td><code>899-18</code><span class="search-alias">89918</span></td><td>2</td><td>西方町・湯田町</td></tr>
    <tr><td>薩摩川内市</td><td><code>899-19</code><span class="search-alias">89919</span></td><td>6</td><td>サーキュラーパーク・網津町</td></tr>
    <tr><td>日置市</td><td><code>899-22</code><span class="search-alias">89922</span></td><td>4</td><td>東市来町神之川・東市来町伊作田</td></tr>
    <tr><td>日置市</td><td><code>899-23</code><span class="search-alias">89923</span></td><td>1</td><td>東市来町養母</td></tr>
    <tr><td>日置市</td><td><code>899-24</code><span class="search-alias">89924</span></td><td>8</td><td>東市来町南神之川・伊集院町寺脇</td></tr>
    <tr><td>日置市</td><td><code>899-25</code><span class="search-alias">89925</span></td><td>17</td><td>伊集院町大田（その他）・伊集院町恋之原</td></tr>
    <tr><td>日置市</td><td><code>899-31</code><span class="search-alias">89931</span></td><td>4</td><td>日吉町吉利（５６１４、５６１９、５６４７、５６５３番地）・伊集院町大田（久木野々石塚）</td></tr>
    <tr><td>日置市</td><td><code>899-32</code><span class="search-alias">89932</span></td><td>2</td><td>日吉町吉利（その他）・吹上町永吉</td></tr>
    <tr><td>日置市</td><td><code>899-33</code><span class="search-alias">89933</span></td><td>10</td><td>吹上町湯之浦・吹上町花熟里</td></tr>
    <tr><td>曽於市</td><td><code>899-41</code><span class="search-alias">89941</span></td><td>3</td><td>財部町下財部・財部町南俣</td></tr>
    <tr><td>曽於市</td><td><code>899-81</code><span class="search-alias">89981</span></td><td>6</td><td>末吉町岩崎（池原、岩之上、岩南、前田、牧原、道添、宮原）・大隅町鳴神町</td></tr>
    <tr><td>曽於市</td><td><code>899-82</code><span class="search-alias">89982</span></td><td>3</td><td>大隅町荒谷（荒谷、大迫、中大迫）・大隅町境木町</td></tr>
    <tr><td>曽於市</td><td><code>899-83</code><span class="search-alias">89983</span></td><td>1</td><td>大隅町荒谷（その他）</td></tr>
    <tr><td>曽於市</td><td><code>899-84</code><span class="search-alias">89984</span></td><td>4</td><td>大隅町須田木・大隅町大谷</td></tr>
    <tr><td>曽於市</td><td><code>899-86</code><span class="search-alias">89986</span></td><td>10</td><td>末吉町岩崎（その他）・末吉町二之方</td></tr>
    <tr><td>霧島市</td><td><code>899-42</code><span class="search-alias">89942</span></td><td>4</td><td>霧島田口・霧島永水</td></tr>
    <tr><td>霧島市</td><td><code>899-43</code><span class="search-alias">89943</span></td><td>33</td><td>国分上野原テクノパーク・国分上野原縄文の森</td></tr>
    <tr><td>霧島市</td><td><code>899-44</code><span class="search-alias">89944</span></td><td>3</td><td>国分上之段・国分敷根</td></tr>
    <tr><td>霧島市</td><td><code>899-45</code><span class="search-alias">89945</span></td><td>4</td><td>福山町佳例川・福山町福地</td></tr>
    <tr><td>霧島市</td><td><code>899-51</code><span class="search-alias">89951</span></td><td>15</td><td>隼人町野久美田・隼人町嘉例川</td></tr>
    <tr><td>霧島市</td><td><code>899-63</code><span class="search-alias">89963</span></td><td>3</td><td>横川町下ノ・横川町中ノ</td></tr>
    <tr><td>霧島市</td><td><code>899-64</code><span class="search-alias">89964</span></td><td>5</td><td>溝辺町崎森・溝辺町有川</td></tr>
    <tr><td>霧島市</td><td><code>899-65</code><span class="search-alias">89965</span></td><td>7</td><td>牧園町上中津川（その他）・牧園町三体堂（その他）</td></tr>
    <tr><td>霧島市</td><td><code>899-66</code><span class="search-alias">89966</span></td><td>4</td><td>牧園町三体堂（１８２４−２、１８２４−９、１８２４−４１、１８３５−８１、１８３５−１０８、１８３５−１０９、１８３５−２２８、１８３５−２３８、１８３５−２５３、２００３−５、２００３−９、２００３−１４、２００３−１７、２００３−１８、２０５７−８）・牧園町高千穂（その他）</td></tr>
    <tr><td>いちき串木野市</td><td><code>896-00</code><span class="search-alias">89600</span></td><td>63</td><td>まぐろ本町・ひばりが丘</td></tr>
    <tr><td>いちき串木野市</td><td><code>899-21</code><span class="search-alias">89921</span></td><td>3</td><td>湊町・川上</td></tr>
    <tr><td>南さつま市</td><td><code>897-00</code><span class="search-alias">89700</span></td><td>11</td><td>加世田ハーモニー・加世田地頭所</td></tr>
    <tr><td>南さつま市</td><td><code>897-11</code><span class="search-alias">89711</span></td><td>5</td><td>加世田唐仁原・加世田益山</td></tr>
    <tr><td>南さつま市</td><td><code>897-12</code><span class="search-alias">89712</span></td><td>1</td><td>大浦町（その他）</td></tr>
    <tr><td>南さつま市</td><td><code>897-13</code><span class="search-alias">89713</span></td><td>2</td><td>笠沙町赤生木・笠沙町片浦</td></tr>
    <tr><td>南さつま市</td><td><code>898-01</code><span class="search-alias">89801</span></td><td>2</td><td>坊津町坊・坊津町泊</td></tr>
    <tr><td>南さつま市</td><td><code>898-02</code><span class="search-alias">89802</span></td><td>3</td><td>坊津町秋目・坊津町久志</td></tr>
    <tr><td>南さつま市</td><td><code>899-34</code><span class="search-alias">89934</span></td><td>5</td><td>金峰町大坂・金峰町池辺</td></tr>
    <tr><td>南さつま市</td><td><code>899-35</code><span class="search-alias">89935</span></td><td>6</td><td>金峰町中津野・金峰町浦之名</td></tr>
    <tr><td>南さつま市</td><td><code>899-36</code><span class="search-alias">89936</span></td><td>1</td><td>加世田津貫</td></tr>
    <tr><td>志布志市</td><td><code>899-71</code><span class="search-alias">89971</span></td><td>5</td><td>志布志町志布志・志布志町安楽</td></tr>
    <tr><td>志布志市</td><td><code>899-72</code><span class="search-alias">89972</span></td><td>2</td><td>志布志町内之倉・志布志町田之浦</td></tr>
    <tr><td>志布志市</td><td><code>899-74</code><span class="search-alias">89974</span></td><td>3</td><td>有明町蓬原（春日）・有明町伊崎田</td></tr>
    <tr><td>志布志市</td><td><code>899-75</code><span class="search-alias">89975</span></td><td>4</td><td>有明町蓬原（その他）・有明町野神（その他）</td></tr>
    <tr><td>志布志市</td><td><code>899-76</code><span class="search-alias">89976</span></td><td>3</td><td>松山町尾野見・松山町新橋</td></tr>
    <tr><td>志布志市</td><td><code>899-83</code><span class="search-alias">89983</span></td><td>1</td><td>有明町野神（抜谷、塗木、本地、曲、水ノ谷）</td></tr>
    <tr><td>奄美市</td><td><code>894-00</code><span class="search-alias">89400</span></td><td>42</td><td>名瀬浦上（その他）・名瀬朝仁新町</td></tr>
    <tr><td>奄美市</td><td><code>894-01</code><span class="search-alias">89401</span></td><td>1</td><td>名瀬浦上（小又）</td></tr>
    <tr><td>奄美市</td><td><code>894-03</code><span class="search-alias">89403</span></td><td>2</td><td>名瀬芦花部・名瀬有良</td></tr>
    <tr><td>奄美市</td><td><code>894-05</code><span class="search-alias">89405</span></td><td>11</td><td>笠利町中金久・笠利町手花部</td></tr>
    <tr><td>奄美市</td><td><code>894-06</code><span class="search-alias">89406</span></td><td>7</td><td>笠利町笠利・笠利町川上</td></tr>
    <tr><td>奄美市</td><td><code>894-07</code><span class="search-alias">89407</span></td><td>6</td><td>名瀬伊津部勝・名瀬名瀬勝</td></tr>
    <tr><td>奄美市</td><td><code>894-11</code><span class="search-alias">89411</span></td><td>6</td><td>住用町東仲間・住用町和瀬</td></tr>
    <tr><td>奄美市</td><td><code>894-12</code><span class="search-alias">89412</span></td><td>5</td><td>住用町山間（その他）・住用町西仲間</td></tr>
    <tr><td>奄美市</td><td><code>894-13</code><span class="search-alias">89413</span></td><td>2</td><td>住用町山間（４９３〜５９２番地、戸玉）・住用町市</td></tr>
    <tr><td>南九州市</td><td><code>891-07</code><span class="search-alias">89107</span></td><td>5</td><td>頴娃町上別府・頴娃町牧之内</td></tr>
    <tr><td>南九州市</td><td><code>891-09</code><span class="search-alias">89109</span></td><td>2</td><td>知覧町南別府・知覧町塩屋</td></tr>
    <tr><td>南九州市</td><td><code>897-01</code><span class="search-alias">89701</span></td><td>3</td><td>川辺町上山田・川辺町下山田</td></tr>
    <tr><td>南九州市</td><td><code>897-02</code><span class="search-alias">89702</span></td><td>15</td><td>川辺町田部田・川辺町本別府</td></tr>
    <tr><td>南九州市</td><td><code>897-03</code><span class="search-alias">89703</span></td><td>6</td><td>知覧町東別府・知覧町西元</td></tr>
    <tr><td>伊佐市</td><td><code>895-24</code><span class="search-alias">89524</span></td><td>2</td><td>大口針持・大口曽木</td></tr>
    <tr><td>伊佐市</td><td><code>895-25</code><span class="search-alias">89525</span></td><td>20</td><td>大口金波田・大口木ノ氏</td></tr>
    <tr><td>伊佐市</td><td><code>895-26</code><span class="search-alias">89526</span></td><td>5</td><td>大口小川内・大口平出水</td></tr>
    <tr><td>伊佐市</td><td><code>895-27</code><span class="search-alias">89527</span></td><td>8</td><td>菱刈下手・菱刈川北</td></tr>
    <tr><td>伊佐市</td><td><code>895-28</code><span class="search-alias">89528</span></td><td>3</td><td>菱刈荒田・菱刈南浦</td></tr>
    <tr><td>姶良市</td><td><code>899-52</code><span class="search-alias">89952</span></td><td>14</td><td>加治木町小山田・加治木町仮屋町</td></tr>
    <tr><td>姶良市</td><td><code>899-53</code><span class="search-alias">89953</span></td><td>8</td><td>蒲生町下久徳・蒲生町上久徳</td></tr>
    <tr><td>姶良市</td><td><code>899-54</code><span class="search-alias">89954</span></td><td>15</td><td>西宮島町・東餠田</td></tr>
    <tr><td>姶良市</td><td><code>899-55</code><span class="search-alias">89955</span></td><td>5</td><td>木津志・北山</td></tr>
    <tr><td>姶良市</td><td><code>899-56</code><span class="search-alias">89956</span></td><td>6</td><td>永池町・西姶良</td></tr>
    <tr><td>鹿児島郡三島村</td><td><code>890-00</code><span class="search-alias">89000</span></td><td>1</td><td></td></tr>
    <tr><td>鹿児島郡三島村</td><td><code>890-09</code><span class="search-alias">89009</span></td><td>3</td><td>硫黄島・竹島</td></tr>
    <tr><td>鹿児島郡十島村</td><td><code>891-51</code><span class="search-alias">89151</span></td><td>1</td><td>口之島</td></tr>
    <tr><td>鹿児島郡十島村</td><td><code>891-52</code><span class="search-alias">89152</span></td><td>6</td><td>諏訪之瀬島・中之島</td></tr>
    <tr><td>鹿児島郡十島村</td><td><code>891-53</code><span class="search-alias">89153</span></td><td>1</td><td>宝島</td></tr>
    <tr><td>薩摩郡さつま町</td><td><code>895-17</code><span class="search-alias">89517</span></td><td>3</td><td>久富木・二渡</td></tr>
    <tr><td>薩摩郡さつま町</td><td><code>895-18</code><span class="search-alias">89518</span></td><td>15</td><td>宮之城屋地・白男川</td></tr>
    <tr><td>薩摩郡さつま町</td><td><code>895-21</code><span class="search-alias">89521</span></td><td>5</td><td>鶴田・紫尾</td></tr>
    <tr><td>薩摩郡さつま町</td><td><code>895-22</code><span class="search-alias">89522</span></td><td>3</td><td>中津川・求名</td></tr>
    <tr><td>出水郡長島町</td><td><code>899-12</code><span class="search-alias">89912</span></td><td>2</td><td>山門野・川床</td></tr>
    <tr><td>出水郡長島町</td><td><code>899-13</code><span class="search-alias">89913</span></td><td>5</td><td>下山門野・城川内</td></tr>
    <tr><td>出水郡長島町</td><td><code>899-14</code><span class="search-alias">89914</span></td><td>4</td><td>諸浦・鷹巣</td></tr>
    <tr><td>出水郡長島町</td><td><code>899-15</code><span class="search-alias">89915</span></td><td>1</td><td>獅子島</td></tr>
    <tr><td>姶良郡湧水町</td><td><code>899-61</code><span class="search-alias">89961</span></td><td>5</td><td>般若寺・中津川</td></tr>
    <tr><td>姶良郡湧水町</td><td><code>899-62</code><span class="search-alias">89962</span></td><td>8</td><td>田尾原・稲葉崎</td></tr>
    <tr><td>曽於郡大崎町</td><td><code>899-73</code><span class="search-alias">89973</span></td><td>10</td><td>岡別府・菱田</td></tr>
    <tr><td>曽於郡大崎町</td><td><code>899-83</code><span class="search-alias">89983</span></td><td>1</td><td>野方</td></tr>
    <tr><td>肝属郡東串良町</td><td><code>893-16</code><span class="search-alias">89316</span></td><td>6</td><td>新川西・池之原</td></tr>
    <tr><td>肝属郡錦江町</td><td><code>893-23</code><span class="search-alias">89323</span></td><td>4</td><td>神川・城元</td></tr>
    <tr><td>肝属郡錦江町</td><td><code>893-24</code><span class="search-alias">89324</span></td><td>2</td><td>田代川原・田代麓</td></tr>
    <tr><td>肝属郡南大隅町</td><td><code>893-25</code><span class="search-alias">89325</span></td><td>6</td><td>根占横別府・根占山本</td></tr>
    <tr><td>肝属郡南大隅町</td><td><code>893-26</code><span class="search-alias">89326</span></td><td>4</td><td>佐多伊座敷・佐多馬籠</td></tr>
    <tr><td>肝属郡肝付町</td><td><code>893-12</code><span class="search-alias">89312</span></td><td>8</td><td>宮下・野崎</td></tr>
    <tr><td>肝属郡肝付町</td><td><code>893-14</code><span class="search-alias">89314</span></td><td>2</td><td>南方・北方</td></tr>
    <tr><td>肝属郡肝付町</td><td><code>893-15</code><span class="search-alias">89315</span></td><td>1</td><td>岸良</td></tr>
    <tr><td>熊毛郡中種子町</td><td><code>891-36</code><span class="search-alias">89136</span></td><td>8</td><td>増田・納官</td></tr>
    <tr><td>熊毛郡南種子町</td><td><code>891-37</code><span class="search-alias">89137</span></td><td>7</td><td>中之下・中之上</td></tr>
    <tr><td>熊毛郡屋久島町</td><td><code>891-42</code><span class="search-alias">89142</span></td><td>9</td><td>口永良部島・小瀬田</td></tr>
    <tr><td>熊毛郡屋久島町</td><td><code>891-43</code><span class="search-alias">89143</span></td><td>2</td><td>船行・安房</td></tr>
    <tr><td>熊毛郡屋久島町</td><td><code>891-44</code><span class="search-alias">89144</span></td><td>9</td><td>麦生（その他）・麦生（高平）</td></tr>
    <tr><td>大島郡大和村</td><td><code>894-31</code><span class="search-alias">89431</span></td><td>8</td><td>湯湾釜・大金久</td></tr>
    <tr><td>大島郡大和村</td><td><code>894-32</code><span class="search-alias">89432</span></td><td>4</td><td>志戸勘・戸円</td></tr>
    <tr><td>大島郡宇検村</td><td><code>894-33</code><span class="search-alias">89433</span></td><td>6</td><td>田検・湯湾</td></tr>
    <tr><td>大島郡宇検村</td><td><code>894-34</code><span class="search-alias">89434</span></td><td>3</td><td>宇検・久志</td></tr>
    <tr><td>大島郡宇検村</td><td><code>894-35</code><span class="search-alias">89435</span></td><td>3</td><td>部連・佐念</td></tr>
    <tr><td>大島郡宇検村</td><td><code>894-36</code><span class="search-alias">89436</span></td><td>3</td><td>屋鈍・平田</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-15</code><span class="search-alias">89415</span></td><td>21</td><td>古仁屋（瀬久井）・古仁屋瀬久井西</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-17</code><span class="search-alias">89417</span></td><td>6</td><td>小名瀬・久根津</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-18</code><span class="search-alias">89418</span></td><td>5</td><td>西古見・古志</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-21</code><span class="search-alias">89421</span></td><td>4</td><td>諸数・生間</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-22</code><span class="search-alias">89422</span></td><td>7</td><td>伊子茂・野見山</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-23</code><span class="search-alias">89423</span></td><td>3</td><td>西阿室・瀬相</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-24</code><span class="search-alias">89424</span></td><td>11</td><td>知之浦・須子茂</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-25</code><span class="search-alias">89425</span></td><td>2</td><td>請阿室・池地</td></tr>
    <tr><td>大島郡瀬戸内町</td><td><code>894-26</code><span class="search-alias">89426</span></td><td>1</td><td>与路</td></tr>
    <tr><td>大島郡龍郷町</td><td><code>894-01</code><span class="search-alias">89401</span></td><td>8</td><td>玉里・戸口</td></tr>
    <tr><td>大島郡龍郷町</td><td><code>894-03</code><span class="search-alias">89403</span></td><td>7</td><td>安木屋場・久場</td></tr>
    <tr><td>大島郡龍郷町</td><td><code>894-04</code><span class="search-alias">89404</span></td><td>2</td><td>赤尾木・芦徳</td></tr>
    <tr><td>大島郡喜界町</td><td><code>891-61</code><span class="search-alias">89161</span></td><td>12</td><td>花良治（蒲生）・花良治</td></tr>
    <tr><td>大島郡喜界町</td><td><code>891-62</code><span class="search-alias">89162</span></td><td>23</td><td>中熊（先内）・手久津久</td></tr>
    <tr><td>大島郡徳之島町</td><td><code>891-71</code><span class="search-alias">89171</span></td><td>12</td><td>下久志・井之川</td></tr>
    <tr><td>大島郡徳之島町</td><td><code>891-74</code><span class="search-alias">89174</span></td><td>6</td><td>轟木・手々</td></tr>
    <tr><td>大島郡天城町</td><td><code>891-76</code><span class="search-alias">89176</span></td><td>12</td><td>平土野・与名間</td></tr>
    <tr><td>大島郡天城町</td><td><code>891-77</code><span class="search-alias">89177</span></td><td>1</td><td>西阿木名</td></tr>
    <tr><td>大島郡伊仙町</td><td><code>891-81</code><span class="search-alias">89181</span></td><td>7</td><td>検福（その他）・目手久</td></tr>
    <tr><td>大島郡伊仙町</td><td><code>891-82</code><span class="search-alias">89182</span></td><td>3</td><td>阿三（７９９の１〜８６７番地）・検福</td></tr>
    <tr><td>大島郡伊仙町</td><td><code>891-83</code><span class="search-alias">89183</span></td><td>10</td><td>阿三（その他）・糸木名</td></tr>
    <tr><td>大島郡和泊町</td><td><code>891-91</code><span class="search-alias">89191</span></td><td>22</td><td>上手々知名・手々知名</td></tr>
    <tr><td>大島郡知名町</td><td><code>891-92</code><span class="search-alias">89192</span></td><td>21</td><td>上平川・下平川</td></tr>
    <tr><td>大島郡与論町</td><td><code>891-93</code><span class="search-alias">89193</span></td><td>10</td><td>西区・古里</td></tr>
  </tbody>
</table>
</div>

### 沖縄県（41 个市区町村，72 个号段，802 个邮编）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>市区町村</th><th>五位数段</th><th>段内邮编数</th><th>町域示例</th></tr>
  </thead>
  <tbody>
    <tr><td>那覇市</td><td><code>900-00</code><span class="search-alias">90000</span></td><td>29</td><td>おもろまち・奥武山町</td></tr>
    <tr><td>那覇市</td><td><code>901-01</code><span class="search-alias">90101</span></td><td>14</td><td>安次嶺・宇栄原</td></tr>
    <tr><td>那覇市</td><td><code>902-00</code><span class="search-alias">90200</span></td><td>17</td><td>仲井真・繁多川</td></tr>
    <tr><td>那覇市</td><td><code>903-08</code><span class="search-alias">90308</span></td><td>19</td><td>首里真和志町・首里久場川町</td></tr>
    <tr><td>宜野湾市</td><td><code>901-22</code><span class="search-alias">90122</span></td><td>21</td><td>宜野湾・真志喜</td></tr>
    <tr><td>石垣市</td><td><code>907-00</code><span class="search-alias">90700</span></td><td>15</td><td>登野城尖閣・南ぬ浜町</td></tr>
    <tr><td>石垣市</td><td><code>907-02</code><span class="search-alias">90702</span></td><td>4</td><td>宮良・白保</td></tr>
    <tr><td>石垣市</td><td><code>907-03</code><span class="search-alias">90703</span></td><td>3</td><td>伊原間・平久保</td></tr>
    <tr><td>石垣市</td><td><code>907-04</code><span class="search-alias">90704</span></td><td>3</td><td>崎枝・川平</td></tr>
    <tr><td>浦添市</td><td><code>901-21</code><span class="search-alias">90121</span></td><td>21</td><td>伊奈武瀬・安波茶</td></tr>
    <tr><td>名護市</td><td><code>905-00</code><span class="search-alias">90500</span></td><td>25</td><td>宇茂佐の森・数久田</td></tr>
    <tr><td>名護市</td><td><code>905-11</code><span class="search-alias">90511</span></td><td>13</td><td>我部祖河・伊差川</td></tr>
    <tr><td>名護市</td><td><code>905-16</code><span class="search-alias">90516</span></td><td>5</td><td>運天原・饒平名</td></tr>
    <tr><td>名護市</td><td><code>905-21</code><span class="search-alias">90521</span></td><td>3</td><td>辺野古・豊原</td></tr>
    <tr><td>名護市</td><td><code>905-22</code><span class="search-alias">90522</span></td><td>9</td><td>天仁屋・安部</td></tr>
    <tr><td>糸満市</td><td><code>901-03</code><span class="search-alias">90103</span></td><td>36</td><td>真栄里・摩文仁</td></tr>
    <tr><td>沖縄市</td><td><code>904-00</code><span class="search-alias">90400</span></td><td>19</td><td>仲宗根町・嘉間良</td></tr>
    <tr><td>沖縄市</td><td><code>904-21</code><span class="search-alias">90421</span></td><td>22</td><td>古謝津嘉山町・美里仲原町</td></tr>
    <tr><td>豊見城市</td><td><code>901-02</code><span class="search-alias">90102</span></td><td>25</td><td>真玉橋・保栄茂</td></tr>
    <tr><td>うるま市</td><td><code>904-11</code><span class="search-alias">90411</span></td><td>13</td><td>石川東山本町・石川東恩納崎</td></tr>
    <tr><td>うるま市</td><td><code>904-22</code><span class="search-alias">90422</span></td><td>28</td><td>みどり町・栄野比</td></tr>
    <tr><td>うるま市</td><td><code>904-23</code><span class="search-alias">90423</span></td><td>14</td><td>与那城安勢理・与那城屋慶名</td></tr>
    <tr><td>うるま市</td><td><code>904-24</code><span class="search-alias">90424</span></td><td>8</td><td>与那城平安座・与那城池味</td></tr>
    <tr><td>宮古島市</td><td><code>906-00</code><span class="search-alias">90600</span></td><td>14</td><td>平良東仲宗根添・平良東仲宗根</td></tr>
    <tr><td>宮古島市</td><td><code>906-01</code><span class="search-alias">90601</span></td><td>9</td><td>城辺西里添・城辺下里添</td></tr>
    <tr><td>宮古島市</td><td><code>906-02</code><span class="search-alias">90602</span></td><td>4</td><td>上野宮国・上野野原</td></tr>
    <tr><td>宮古島市</td><td><code>906-03</code><span class="search-alias">90603</span></td><td>6</td><td>下地与那覇・下地嘉手苅</td></tr>
    <tr><td>宮古島市</td><td><code>906-04</code><span class="search-alias">90604</span></td><td>2</td><td>平良前里・平良池間</td></tr>
    <tr><td>宮古島市</td><td><code>906-05</code><span class="search-alias">90605</span></td><td>7</td><td>伊良部伊良部・伊良部池間添</td></tr>
    <tr><td>南城市</td><td><code>901-06</code><span class="search-alias">90106</span></td><td>17</td><td>玉城仲村渠・玉城志堅原</td></tr>
    <tr><td>南城市</td><td><code>901-12</code><span class="search-alias">90112</span></td><td>8</td><td>大里大城・大里平良</td></tr>
    <tr><td>南城市</td><td><code>901-14</code><span class="search-alias">90114</span></td><td>13</td><td>佐敷仲伊保・佐敷冨祖崎</td></tr>
    <tr><td>南城市</td><td><code>901-15</code><span class="search-alias">90115</span></td><td>11</td><td>知念久手堅・知念具志堅</td></tr>
    <tr><td>国頭郡国頭村</td><td><code>905-14</code><span class="search-alias">90514</span></td><td>17</td><td>辺土名・宜名真</td></tr>
    <tr><td>国頭郡国頭村</td><td><code>905-15</code><span class="search-alias">90515</span></td><td>4</td><td>安田・楚洲</td></tr>
    <tr><td>国頭郡大宜味村</td><td><code>905-13</code><span class="search-alias">90513</span></td><td>18</td><td>喜如嘉・大宜味</td></tr>
    <tr><td>国頭郡東村</td><td><code>905-12</code><span class="search-alias">90512</span></td><td>7</td><td>慶佐次・有銘</td></tr>
    <tr><td>国頭郡今帰仁村</td><td><code>905-04</code><span class="search-alias">90504</span></td><td>20</td><td>与那嶺・仲宗根</td></tr>
    <tr><td>国頭郡本部町</td><td><code>905-02</code><span class="search-alias">90502</span></td><td>28</td><td>嘉津宇・伊野波</td></tr>
    <tr><td>国頭郡恩納村</td><td><code>904-04</code><span class="search-alias">90404</span></td><td>12</td><td>喜瀬武原・瀬良垣</td></tr>
    <tr><td>国頭郡宜野座村</td><td><code>904-13</code><span class="search-alias">90413</span></td><td>5</td><td>宜野座・惣慶</td></tr>
    <tr><td>国頭郡金武町</td><td><code>904-12</code><span class="search-alias">90412</span></td><td>4</td><td>伊芸・屋嘉</td></tr>
    <tr><td>国頭郡伊江村</td><td><code>905-05</code><span class="search-alias">90505</span></td><td>6</td><td>西江前・東江上</td></tr>
    <tr><td>中頭郡読谷村</td><td><code>904-03</code><span class="search-alias">90403</span></td><td>21</td><td>ときわ・渡具知</td></tr>
    <tr><td>中頭郡嘉手納町</td><td><code>904-02</code><span class="search-alias">90402</span></td><td>6</td><td>嘉手納・兼久</td></tr>
    <tr><td>中頭郡北谷町</td><td><code>904-01</code><span class="search-alias">90401</span></td><td>15</td><td>上勢頭・桃原</td></tr>
    <tr><td>中頭郡北中城村</td><td><code>901-23</code><span class="search-alias">90123</span></td><td>15</td><td>ライカム・屋宜原</td></tr>
    <tr><td>中頭郡中城村</td><td><code>901-24</code><span class="search-alias">90124</span></td><td>19</td><td>南上原・和宇慶</td></tr>
    <tr><td>中頭郡西原町</td><td><code>903-01</code><span class="search-alias">90301</span></td><td>23</td><td>小橋川・嘉手苅</td></tr>
    <tr><td>島尻郡与那原町</td><td><code>901-13</code><span class="search-alias">90113</span></td><td>5</td><td>上与那原・板良敷</td></tr>
    <tr><td>島尻郡南風原町</td><td><code>901-11</code><span class="search-alias">90111</span></td><td>13</td><td>喜屋武・津嘉山</td></tr>
    <tr><td>島尻郡渡嘉敷村</td><td><code>901-35</code><span class="search-alias">90135</span></td><td>3</td><td>阿波連・渡嘉敷</td></tr>
    <tr><td>島尻郡座間味村</td><td><code>901-33</code><span class="search-alias">90133</span></td><td>2</td><td>慶留間・阿嘉</td></tr>
    <tr><td>島尻郡座間味村</td><td><code>901-34</code><span class="search-alias">90134</span></td><td>4</td><td>座間味・阿佐</td></tr>
    <tr><td>島尻郡粟国村</td><td><code>901-37</code><span class="search-alias">90137</span></td><td>4</td><td>浜・西</td></tr>
    <tr><td>島尻郡渡名喜村</td><td><code>901-36</code><span class="search-alias">90136</span></td><td>1</td><td>渡名喜村一円</td></tr>
    <tr><td>島尻郡南大東村</td><td><code>901-38</code><span class="search-alias">90138</span></td><td>7</td><td>池之沢・在所</td></tr>
    <tr><td>島尻郡北大東村</td><td><code>901-39</code><span class="search-alias">90139</span></td><td>4</td><td>中野・南</td></tr>
    <tr><td>島尻郡伊平屋村</td><td><code>905-07</code><span class="search-alias">90507</span></td><td>6</td><td>我喜屋・野甫</td></tr>
    <tr><td>島尻郡伊是名村</td><td><code>905-06</code><span class="search-alias">90506</span></td><td>6</td><td>伊是名・勢理客</td></tr>
    <tr><td>島尻郡久米島町</td><td><code>901-31</code><span class="search-alias">90131</span></td><td>27</td><td>宇江城・具志川</td></tr>
    <tr><td>島尻郡八重瀬町</td><td><code>901-04</code><span class="search-alias">90104</span></td><td>14</td><td>屋宜原・志多伯</td></tr>
    <tr><td>島尻郡八重瀬町</td><td><code>901-05</code><span class="search-alias">90105</span></td><td>10</td><td>具志頭・玻名城</td></tr>
    <tr><td>宮古郡多良間村</td><td><code>906-06</code><span class="search-alias">90606</span></td><td>4</td><td>塩川・水納</td></tr>
    <tr><td>八重山郡竹富町</td><td><code>907-00</code><span class="search-alias">90700</span></td><td>1</td><td></td></tr>
    <tr><td>八重山郡竹富町</td><td><code>907-11</code><span class="search-alias">90711</span></td><td>1</td><td>竹富</td></tr>
    <tr><td>八重山郡竹富町</td><td><code>907-12</code><span class="search-alias">90712</span></td><td>1</td><td>小浜</td></tr>
    <tr><td>八重山郡竹富町</td><td><code>907-13</code><span class="search-alias">90713</span></td><td>1</td><td>黒島</td></tr>
    <tr><td>八重山郡竹富町</td><td><code>907-14</code><span class="search-alias">90714</span></td><td>5</td><td>南風見仲・南風見</td></tr>
    <tr><td>八重山郡竹富町</td><td><code>907-15</code><span class="search-alias">90715</span></td><td>4</td><td>西表・上原</td></tr>
    <tr><td>八重山郡竹富町</td><td><code>907-17</code><span class="search-alias">90717</span></td><td>1</td><td>波照間</td></tr>
    <tr><td>八重山郡与那国町</td><td><code>907-18</code><span class="search-alias">90718</span></td><td>2</td><td>与那国</td></tr>
  </tbody>
</table>
</div>

## 常见问题 FAQ

<details>
<summary>Q: 日本邮编为什么有 7 位？</summary>

1998 年 2 月之前日本用 3 位（如 `100`）或 5 位（如 `100-00`）邮编，分拣精度只到地域邮局辖区。改为 3+4 位后，后 4 位直接编码町域、丁目，大城市里一栋大楼、一个大型机构可以独占一个邮编，自动分拣机能直接把信分到町级。

</details>

<details>
<summary>Q: `〒` 符号是什么意思？</summary>

`〒` 是日本邮政的符号标记（郵便記号），源自日文「テ」（通信/逓信的テ），写在邮编前面表示「后面这串数字是邮政编码」。填日本地址时写不写都行，但邮编本身必须准确，3 位和 4 位之间的连字符也推荐保留。

</details>

<details>
<summary>Q: 搜 `100-0001` 这样的完整 7 位邮编为什么定位不到？</summary>

本表按五位数段汇总（单页放不下 12 万个町域级明细）。输入 7 位码的前 5 位（`100-00` 或不带连字符的 `10000`）即可定位到所在号段和市区町村；町域级的精确归属以日本邮政官网查询为准。

</details>

<details>
<summary>Q: 末尾是 0000 的邮编（如 060-0000）是占位符吗？</summary>

不是，它是日本邮政正式分配的真实邮编，含义是「这个市区町村里没有单独编列邮编的其他区域」。寄件时如果不知道具体町域的邮编，填写该市区町村的 0000 兜底码也能投递。

</details>

<details>
<summary>Q: 什么是大口事业所专用邮编？</summary>

日本的政府机关、大型企业、高层建筑等邮件量巨大的单位，可以申请专属邮编（大口事業所個別番号），与普通町域邮编并行使用。这类邮编不在本表收录范围，寄给这类单位时按其公示的专属邮编填写即可，不知道时写町域邮编同样能送达。

</details>

<details>
<summary>Q: 日本的邮编能在 GIS 里直接用吗？</summary>

可以，这是中日邮编最大的差别。日本 7 位邮编对应町域级区域，官方数据附带的市区町村代码还是 JIS X 0402 全国地方公共团体代码（本表市区町村即按此排序），所以邮编数据可以直接接地理编码管线。开源实现有基于同一官方数据的简易郵便番号検索 API（madefor/postal-code-api）等。

</details>

## 五、数据来源与核对

- 数据：日本邮政（Japan Post）官方[郵便番号データ](https://www.post.japanpost.jp/zipcode/dl/) UTF-8 版全国一括表（utf_ken_all.csv，每月更新，本页为 2026 年 11 月版），含 124531 条町域级记录。
- 汇总口径：前 5 位相同的邮编合并为一个号段，`段内邮编数` 为段内不同 7 位邮编的个数；町名尾部的丁目、番地范围括注（如「（１〜１９丁目）」）在统计町域示例时略去。
- 大口事业所专用邮编（事业所个别番号）属另一套数据，未收录；约 134 个町域邮编跨市区町村共用，在每个相关市区町村名下重复出现，故各县段内邮编数之和略大于全国总数。
- 市区町村顺序按全国地方公共团体代码（JIS X 0402，即官方数据首列）排列，大体与行政层级一致。
- 邮编会随町域调整、邮局改制而变化，寄件前以[日本邮政官网](https://www.post.japanpost.jp/zipcode/)查询为准。

## 延伸阅读

- [日本邮政编码互动地图](/maps/japan-postal-codes)：120725 个邮编铺到 47 个都道府县上，按八大地区着色，支持 7 位邮编与地名反查。
- [全国邮政编码互动地图](/maps/china-postal-codes)：中国九大邮区着色，对照中日两套邮编逻辑。

## 地理编码速查系列

- [行政区划代码全表](/learn/china-admin-division-codes)
- [身份证前六位地区码对照](/learn/id-card-region-codes)
- [34 个省级行政区一览](/learn/china-provinces-overview)
- [全国车牌代码对照表](/learn/china-license-plate-codes)
- [全国电话区号表](/learn/china-telephone-area-codes)
- [全国邮政编码表](/learn/china-postal-codes)
- [全国机场三字码 / 四字码](/learn/china-airport-codes)
- [世界国家和地区代码（ISO 3166）](/learn/iso-3166-country-codes)
- [中国常用坐标系 EPSG 代码](/learn/china-epsg-codes)
- [高斯-克吕格分带带号对照](/learn/gauss-kruger-zone-table)
- [用地用海分类代码表](/learn/land-sea-use-classification-codes)
- [河流国标码](/learn/china-river-codes)
