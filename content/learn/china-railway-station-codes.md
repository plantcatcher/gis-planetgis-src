---
slug: china-railway-station-codes
title: 全国铁路车站电报码查询表（3423 站）：站名 / 拼音码 / 末位字母规律
summary: 12306 官方数据整理的全国 3,423 个火车站电报码全表，含 VNP=北京南、BJP=北京、GZQ=广州 等常用代码，支持按电报码、站名、拼音、城市即时检索。讲清电报码与拼音码、城市码、TMIS 码的区别，揭示末位字母对应铁路局的规律，附分省与热门城市车站数统计。
date: 2026-12-15
updated: 2026-12-15
category: 地理基础
subject: 人文地理
tags: 铁路车站代码, 电报码, 12306, 车站三字码, 拼音码, 铁路局, 交通地理, 地理编码
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-15-learn-railway-station-codes-cover.jpg
tableSearch: true
tableSearchPlaceholder: 输入电报码、拼音码、站名或城市，如 VNP / 北京南 / beijing
---

> 数据更新：**2026-12-15**。车站名单与电报码来自 12306 官方车站数据（3,423 站），省份与铁路局信息由公开车站资料补全，覆盖 97.5%。
>
> 🗺️ 地图版：→ [全国铁路车站代码地图](/maps/china-railway-stations)，按城市聚合，点城市看全部车站与电报码，支持按电报码 / 站名 / 城市搜索。

## 一、这是什么

买火车票时你在 12306 上选「北京南」，系统内部认的却是一个三字母代码 `VNP`。这个代码叫**车站电报码**（Telegraph Code / 电报略号），是铁路系统给每个车站编的**唯一三字母代号**，用于售票、调度、行车指挥和货运单据。

它和日常看到的几个代码不是一回事：

- **电报码**：`VNP`，3 位字母，铁路内部系统用，本文主角；
- **拼音码**：`beijingnan`，12306 网址和程序里的站名转写；
- **城市码**：`0357`，12306 给城市编的 4 位数字码，和车站是两回事；
- **TMIS 码**：5 位数字，早期铁路信息系统的车站码，现在官方数据里已不公开列出。

一个容易踩的坑：全国有多个「北京」站（北京、北京北、北京东、北京南、北京西、北京朝阳……），它们的电报码各不相同。**拍电报或写货运单时写错一个字母，货就发到另一个站了**。

## 二、20 个常见站的代码

| 车站 | 电报码 | 拼音码 | 城市 |
|---|---|---|---|
| 北京 | BJP | beijing | 北京 |
| 北京北 | VAP | beijingbei | 北京 |
| 北京南 | VNP | beijingnan | 北京 |
| 北京西 | BXP | beijingxi | 北京 |
| 上海 | SHH | shanghai | 上海 |
| 上海虹桥 | AOH | shanghaihongqiao | 上海 |
| 广州 | GZQ | guangzhou | 广州 |
| 广州南 | IZQ | guangzhounan | 广州 |
| 深圳 | SZQ | shenzhen | 深圳 |
| 深圳北 | IOQ | shenzhenbei | 深圳 |
| 长沙 | CSQ | changsha | 长沙 |
| 武汉 | WHN | wuhan | 武汉 |
| 成都 | CDW | chengdu | 成都 |
| 重庆北 | CUW | chongqingbei | 重庆 |
| 西安 | XAY | xian | 西安 |
| 杭州东 | HGH | hangzhoudong | 杭州 |
| 南京南 | NKH | nanjingnan | 南京 |
| 郑州 | ZZF | zhengzhou | 郑州 |
| 哈尔滨 | HBB | haerbin | 哈尔滨 |
| 昆明 | KMM | kunming | 昆明 |

（上表代码按 12306 数据核对，完整的 3,423 站在第六节。）

## 三、电报码怎么读：末位字母藏着铁路局

电报码不是按拼音首字母随便编的。观察大量车站会发现一个规律：**末尾字母往往对应所属的铁路局**（老称铁路管理局）。例如北京地区各站几乎都以 `P` 结尾（VAP/BJP/VNP/BXP），广州地区以 `Q` 结尾（GZQ/IZQ），哈尔滨地区以 `B` 结尾（HBB）。

用 12306 全量数据交叉验证，这个规律在样本充足的字母上准确率超过 85%：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>末位字母</th><th>对应铁路局</th><th>车站数</th><th>规律符合率</th></tr>
  </thead>
  <tbody>
    <tr><td><code>P</code></td><td>北京铁路局</td><td>214</td><td>100%</td></tr>
    <tr><td><code>Q</code></td><td>广州铁路（集团）公司</td><td>207</td><td>100%</td></tr>
    <tr><td><code>H</code></td><td>上海铁路局</td><td>179</td><td>100%</td></tr>
    <tr><td><code>B</code></td><td>哈尔滨铁路局</td><td>163</td><td>99%</td></tr>
    <tr><td><code>T</code></td><td>沈阳铁路局</td><td>144</td><td>99%</td></tr>
    <tr><td><code>J</code></td><td>兰州铁路局</td><td>141</td><td>100%</td></tr>
    <tr><td><code>W</code></td><td>成都铁路局</td><td>125</td><td>100%</td></tr>
    <tr><td><code>K</code></td><td>济南铁路局</td><td>107</td><td>99%</td></tr>
    <tr><td><code>N</code></td><td>武汉铁路局</td><td>103</td><td>100%</td></tr>
    <tr><td><code>Y</code></td><td>西安铁路局</td><td>96</td><td>100%</td></tr>
    <tr><td><code>Z</code></td><td>南宁铁路局</td><td>95</td><td>100%</td></tr>
    <tr><td><code>V</code></td><td>太原铁路局</td><td>95</td><td>100%</td></tr>
    <tr><td><code>M</code></td><td>昆明铁路局</td><td>92</td><td>100%</td></tr>
    <tr><td><code>D</code></td><td>原锦州铁路局（沈阳局）</td><td>82</td><td>98%</td></tr>
    <tr><td><code>F</code></td><td>郑州铁路局</td><td>80</td><td>100%</td></tr>
    <tr><td><code>X</code></td><td>原齐齐哈尔铁路局（哈尔滨局）</td><td>80</td><td>99%</td></tr>
    <tr><td><code>G</code></td><td>南昌铁路局</td><td>72</td><td>99%</td></tr>
    <tr><td><code>S</code></td><td>原福州铁路分局（南昌局）</td><td>59</td><td>98%</td></tr>
    <tr><td><code>R</code></td><td>乌鲁木齐铁路局</td><td>52</td><td>100%</td></tr>
    <tr><td><code>C</code></td><td>呼和浩特铁路局</td><td>49</td><td>100%</td></tr>
    <tr><td><code>L</code></td><td>原吉林铁路局（沈阳局）</td><td>46</td><td>100%</td></tr>
    <tr><td><code>E</code></td><td>成都铁路局（旧码段）</td><td>44</td><td>100%</td></tr>
    <tr><td><code>O</code></td><td>青藏铁路公司</td><td>20</td><td>100%</td></tr>
    <tr><td><code>U</code></td><td>上海铁路局</td><td>19</td><td>89%</td></tr>
  </tbody>
</table>
</div>

这张表怎么读：`VNP`（北京南）末位 `P` → 北京铁路局；`GZQ`（广州）末位 `Q` → 广州铁路（集团）公司。

**为什么会有这个规律？** 电报码早期按铁路局分区编制，同一局的车站共用一个尾字母，头两位再区分具体车站。后来历经多次铁路局拆分合并，尾字母被继承下来，成了今天看到的局面。所以尾字母反映的是**历史隶属**，不是现在的行政归属——例如 `X` 对应原齐齐哈尔铁路局，如今已并入哈尔滨局。

需要注意：**这不是官方公开规则**，是从数据里归纳出的规律，个别车站（尤其新建站和小站）不遵守。查具体车站，还是以下面的全表为准。

## 四、全国车站分布

按省级行政区统计，广东（230 站）、黑龙江（227 站）、河北（195 站）位列前三。黑龙江车站多，是因为国有林区、垦区铁路支线密集，很多小镇都有自己的车站。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级行政区</th><th>车站数</th></tr>
  </thead>
  <tbody>
    <tr><td>广东省</td><td>广东省</td><td>230</td></tr>
    <tr><td>黑龙江省</td><td>黑龙江省</td><td>227</td></tr>
    <tr><td>河北省</td><td>河北省</td><td>195</td></tr>
    <tr><td>山东省</td><td>山东省</td><td>167</td></tr>
    <tr><td>辽宁省</td><td>辽宁省</td><td>166</td></tr>
    <tr><td>四川省</td><td>四川省</td><td>157</td></tr>
    <tr><td>内蒙古自治区</td><td>内蒙古自治区</td><td>154</td></tr>
    <tr><td>山西省</td><td>山西省</td><td>149</td></tr>
    <tr><td>陕西省</td><td>陕西省</td><td>145</td></tr>
    <tr><td>甘肃省</td><td>甘肃省</td><td>140</td></tr>
    <tr><td>河南省</td><td>河南省</td><td>129</td></tr>
    <tr><td>安徽省</td><td>安徽省</td><td>127</td></tr>
    <tr><td>湖南省</td><td>湖南省</td><td>115</td></tr>
    <tr><td>湖北省</td><td>湖北省</td><td>110</td></tr>
    <tr><td>广西壮族自治区</td><td>广西壮族自治区</td><td>108</td></tr>
    <tr><td>江苏省</td><td>江苏省</td><td>108</td></tr>
    <tr><td>浙江省</td><td>浙江省</td><td>104</td></tr>
    <tr><td>福建省</td><td>福建省</td><td>102</td></tr>
    <tr><td>贵州省</td><td>贵州省</td><td>101</td></tr>
    <tr><td>云南省</td><td>云南省</td><td>98</td></tr>
    <tr><td>江西省</td><td>江西省</td><td>95</td></tr>
    <tr><td>吉林省</td><td>吉林省</td><td>93</td></tr>
    <tr><td>未标注</td><td>未标注</td><td>85</td></tr>
    <tr><td>新疆维吾尔自治区</td><td>新疆维吾尔自治区</td><td>66</td></tr>
    <tr><td>北京市</td><td>北京市</td><td>64</td></tr>
    <tr><td>重庆市</td><td>重庆市</td><td>49</td></tr>
    <tr><td>宁夏回族自治区</td><td>宁夏回族自治区</td><td>46</td></tr>
    <tr><td>海南省</td><td>海南省</td><td>29</td></tr>
    <tr><td>天津市</td><td>天津市</td><td>21</td></tr>
    <tr><td>青海省</td><td>青海省</td><td>17</td></tr>
    <tr><td>上海市</td><td>上海市</td><td>14</td></tr>
    <tr><td>西藏自治区</td><td>西藏自治区</td><td>11</td></tr>
    <tr><td>香港特别行政区</td><td>香港特别行政区</td><td>1</td></tr>
    <tr><td></td><td>合计</td><td>3,423</td></tr>
  </tbody>
</table>
</div>

从城市看，北京以 65 个车站遥遥领先（含各方向客站、货运站、乘降所），哈尔滨 58 个次之。铁路枢纽城市的「多站」现象，正是电报码必须精确到站、不能只到城市的原因。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>城市</th><th>车站数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>北京</code></td><td>北京</td><td>65</td></tr>
    <tr><td><code>哈尔滨</code></td><td>哈尔滨</td><td>58</td></tr>
    <tr><td><code>广州</code></td><td>广州</td><td>45</td></tr>
    <tr><td><code>承德</code></td><td>承德</td><td>43</td></tr>
    <tr><td><code>成都</code></td><td>成都</td><td>38</td></tr>
    <tr><td><code>呼伦贝尔</code></td><td>呼伦贝尔</td><td>37</td></tr>
    <tr><td><code>六盘水</code></td><td>六盘水</td><td>32</td></tr>
    <tr><td><code>牡丹江</code></td><td>牡丹江</td><td>31</td></tr>
    <tr><td><code>保定</code></td><td>保定</td><td>29</td></tr>
    <tr><td><code>兰州</code></td><td>兰州</td><td>28</td></tr>
    <tr><td><code>东莞</code></td><td>东莞</td><td>28</td></tr>
    <tr><td><code>齐齐哈尔</code></td><td>齐齐哈尔</td><td>27</td></tr>
    <tr><td><code>贵阳</code></td><td>贵阳</td><td>26</td></tr>
    <tr><td><code>大连</code></td><td>大连</td><td>25</td></tr>
    <tr><td><code>曲靖</code></td><td>曲靖</td><td>25</td></tr>
    <tr><td><code>忻州</code></td><td>忻州</td><td>25</td></tr>
    <tr><td><code>天津</code></td><td>天津</td><td>24</td></tr>
    <tr><td><code>邯郸</code></td><td>邯郸</td><td>24</td></tr>
    <tr><td><code>伊春</code></td><td>伊春</td><td>22</td></tr>
    <tr><td><code>沈阳</code></td><td>沈阳</td><td>21</td></tr>
  </tbody>
</table>
</div>

## 五、和身份证、行政区划代码的区别

| 对比项 | 车站电报码 | 行政区划代码 | 身份证前六位 |
|---|---|---|---|
| 形式 | 3 位字母（`VNP`） | 6 位数字（`110101`） | 6 位数字（地址码） |
| 标识对象 | 一座火车站 | 一个县级行政区 | 首次办证户籍地 |
| 唯一性 | 一站一码，同城多站不同码 | 一县一码 | 一人一码，前六位可重复 |
| 主管 | 中国国家铁路集团 | 民政部 | 公安部 |

三者没有直接对应关系。车站可能在行政区划调整后仍沿用旧电报码（例如地名改了，站名和电报码不变）。想按地区查车站，用本页的城市列；想按代码查行政区，见[行政区划代码全表](/learn/china-admin-division-codes)。

## 六、全国车站电报码全表（3,423 条）

按电报码字母顺序排列。搜索框支持电报码、拼音码、站名、城市即时筛选，例如输入 `VNP` 或 `北京南`。

<div data-lazy-table="0"></div>

## 常见问题 FAQ

<details>
<summary>Q: 电报码和车站代码是一回事吗？</summary>

不完全是。铁路系统里并存过三套编码：3 位字母的**电报码**（本页收录，至今仍在售票和调度系统使用）、5 位数字的 **TMIS 车站码**（早期信息系统用，官方已不再公开列出）、以及 12306 内部的城市码（4 位数字，标识城市而非车站）。日常说「车站代码」多指电报码。

</details>

<details>
<summary>Q: 为什么北京有这么多电报码不同的站？</summary>

电报码标识的是**具体车站**，不是城市。北京有北京站（BJP）、北京北（VAP）、北京南（VNP）、北京西（BXP）、北京朝阳（IFP）、北京大兴（IPP）等，各自是独立的运输单元，售票和调度必须区分。所以查代码时一定要写全站名。

</details>

<details>
<summary>Q: 末位字母对应铁路局的规律可靠吗？</summary>

对多数老站可靠（数据验证符合率超 85%），但这是从数据归纳的规律，不是官方规则。铁路局历经多次拆分合并，尾字母反映的是历史隶属；新建站和小站也可能不遵守。查具体车站请以全表为准。

</details>

<details>
<summary>Q: 这份数据有多新？</summary>

车站名单和电报码来自 12306 官方车站数据，抓取于 2026-12-15，共 3423 站。省份和铁路局信息来自公开车站资料（2021 年版），覆盖约 97.5%；未匹配到的少量新站标「—」。车站坐标同样以公开资料为准，仅供地图定位参考。

</details>

<details>
<summary>Q: 电报码能自己编吗？</summary>

不能。电报码由铁路主管部门统一编制和维护，是行车和货运单据的法定标识。本页数据仅供查询和学习使用，不可用于实际铁路业务。

</details>

## 七、数据来源

- 车站名单与电报码：12306 官方车站数据 `station_name.js`，抓取于 2026-12-15，共 3,423 站。
- 省份、铁路局与坐标：TrainVis 开源车站信息数据集（依据 12306 与 moerail 整理，2021），以及本项目 nearest 城市坐标表。
- 末位字母规律：由本页全量数据归纳，非官方规则，已标注符合率。

## 地理编码速查系列

- [行政区划代码全表](/learn/china-admin-division-codes)
- [身份证前六位地区码对照](/learn/id-card-region-codes)
- [34 个省级行政区一览](/learn/china-provinces-overview)
- [全国车牌代码对照表](/learn/china-license-plate-codes)
- [全国电话区号表](/learn/china-telephone-area-codes)
- [全国邮政编码表](/learn/china-postal-codes)
- [日本邮政编码表](/learn/japan-postal-codes)
- [全国机场三字码 / 四字码](/learn/china-airport-codes)
- [世界国家和地区代码（ISO 3166）](/learn/iso-3166-country-codes)
- [中国常用坐标系 EPSG 代码](/learn/china-epsg-codes)
- [高斯-克吕格分带带号对照](/learn/gauss-kruger-zone-table)
- [用地用海分类代码表](/learn/land-sea-use-classification-codes)
- [河流国标码](/learn/china-river-codes)
