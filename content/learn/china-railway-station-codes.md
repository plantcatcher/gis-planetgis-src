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

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>电报码</th><th>站名</th><th>拼音码</th><th>缩写</th><th>城市</th><th>省份</th><th>铁路局</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AAP</code></td><td>百里峡</td><td><code>bailixia</code></td><td><code>blx</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>AAV</code></td><td>应县西</td><td><code>yingxianxi</code></td><td><code>yxx</code></td><td>朔州</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>AAX</code></td><td>昂昂溪</td><td><code>angangxi</code></td><td><code>aax</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>ABB</code></td><td>阿城北</td><td><code>achengbei</code></td><td><code>acb</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>ABJ</code></td><td>永登北</td><td><code>yongdengbei</code></td><td><code>ydb</code></td><td>兰州</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>ABN</code></td><td>宜昌北</td><td><code>yichangbei</code></td><td><code>ycb</code></td><td>宜昌</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>ABV</code></td><td>运城北</td><td><code>yunchengbei</code></td><td><code>ycb</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>ABZ</code></td><td>玉林北</td><td><code>yulinbei</code></td><td><code>ylb</code></td><td>玉林</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>ACB</code></td><td>阿城</td><td><code>acheng</code></td><td><code>ac</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>ACG</code></td><td>永修</td><td><code>yongxiu</code></td><td><code>yx</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>ACI</code></td><td>安次</td><td><code>anci</code></td><td><code>ac</code></td><td>廊坊</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>ACP</code></td><td>云彩岭</td><td><code>yuncailing</code></td><td><code>ycl</code></td><td>大同</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>ACQ</code></td><td>老城镇</td><td><code>laochengzhen</code></td><td><code>lcz</code></td><td>澄迈</td><td>河南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ACS</code></td><td>永春</td><td><code>yongchun</code></td><td><code>yc</code></td><td>泉州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>ADA</code></td><td>安江东</td><td><code>anjiangdong</code></td><td><code>ajd</code></td><td>怀化</td><td>浙江省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ADF</code></td><td>安阳东</td><td><code>anyangdong</code></td><td><code>ayd</code></td><td>安阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>ADO</code></td><td>安多</td><td><code>anduo</code></td><td><code>ad</code></td><td>那曲</td><td>西藏自治区</td><td>青藏铁路公司</td></tr>
    <tr><td><code>ADP</code></td><td>安定</td><td><code>anding</code></td><td><code>ad</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>ADS</code></td><td>延平东</td><td><code>yanpingdong</code></td><td><code>ypd</code></td><td>南平</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>ADX</code></td><td>安达</td><td><code>anda</code></td><td><code>ad</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>AEH</code></td><td>盐城北</td><td><code>yanchengbei</code></td><td><code>ycb</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>AEM</code></td><td>羊者窝</td><td><code>yangzhewo</code></td><td><code>yzw</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>AEP</code></td><td>岩会</td><td><code>yanhui</code></td><td><code>yh</code></td><td>阳泉</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>AEQ</code></td><td>益阳</td><td><code>yiyang</code></td><td><code>yy</code></td><td>益阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>AER</code></td><td>阿克陶</td><td><code>aketao</code></td><td><code>akt</code></td><td>阿图什</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>AEV</code></td><td>安泽</td><td><code>anze</code></td><td><code>az</code></td><td>临汾</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>AFH</code></td><td>盐城</td><td><code>yancheng</code></td><td><code>yc</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>AFP</code></td><td>云居寺</td><td><code>yunjusi</code></td><td><code>yjs</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>AFW</code></td><td>酉阳</td><td><code>youyang</code></td><td><code>yy</code></td><td>酉阳</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>AGK</code></td><td>阳谷东</td><td><code>yanggudong</code></td><td><code>ygd</code></td><td>聊城</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>AGM</code></td><td>野象谷</td><td><code>yexianggu</code></td><td><code>yxg</code></td><td>景洪</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>AGT</code></td><td>安广</td><td><code>anguang</code></td><td><code>ag</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>AGV</code></td><td>阳高南</td><td><code>yanggaonan</code></td><td><code>ygn</code></td><td>大同</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>AHP</code></td><td>艾河</td><td><code>aihe</code></td><td><code>ah</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>AHQ</code></td><td>四会</td><td><code>sihui</code></td><td><code>sh</code></td><td>肇庆</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>AHX</code></td><td>阿里河</td><td><code>alihe</code></td><td><code>alh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>AIH</code></td><td>阳澄湖</td><td><code>yangchenghu</code></td><td><code>ych</code></td><td>苏州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>AIM</code></td><td>云县</td><td><code>yunxian</code></td><td><code>yx</code></td><td>临沧</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>AIP</code></td><td>野三坡</td><td><code>yesanpo</code></td><td><code>ysp</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>AIU</code></td><td>安庆西</td><td><code>anqingxi</code></td><td><code>aqx</code></td><td>安庆</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>AJB</code></td><td>安家</td><td><code>anjia</code></td><td><code>aj</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>AJH</code></td><td>建湖</td><td><code>jianhu</code></td><td><code>jh</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>AJJ</code></td><td>艾家村</td><td><code>aijiacun</code></td><td><code>ajc</code></td><td>吴忠</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>AJM</code></td><td>元江</td><td><code>yuanjiang</code></td><td><code>yj</code></td><td>元江</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>AJP</code></td><td>燕郊</td><td><code>yanjiao</code></td><td><code>yj</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>AJU</code></td><td>安吉</td><td><code>anji</code></td><td><code>aj</code></td><td>湖州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>AJV</code></td><td>永济北</td><td><code>yongjibei</code></td><td><code>yjb</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>AKH</code></td><td>阜宁</td><td><code>funing</code></td><td><code>fn</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>AKJ</code></td><td>阿克塞</td><td><code>akesai</code></td><td><code>aks</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>AKR</code></td><td>阿拉山口</td><td><code>alashankou</code></td><td><code>alsk</code></td><td>博乐</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>AKY</code></td><td>安康</td><td><code>ankang</code></td><td><code>ak</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ALD</code></td><td>敖力布告</td><td><code>aolibugao</code></td><td><code>albg</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>ALN</code></td><td>安陆</td><td><code>anlu</code></td><td><code>al</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ALY</code></td><td>榆林</td><td><code>yulin</code></td><td><code>yl</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>AMH</code></td><td>淮安南</td><td><code>huaiannan</code></td><td><code>han</code></td><td>淮安</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>AMM</code></td><td>元谋西</td><td><code>yuanmouxi</code></td><td><code>ymx</code></td><td>楚雄</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ANM</code></td><td>云南驿</td><td><code>yunnanyi</code></td><td><code>yny</code></td><td>大理</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ANS</code></td><td>安溪东</td><td><code>anxidong</code></td><td><code>axd</code></td><td>泉州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>AOH</code></td><td>上海虹桥</td><td><code>shanghaihongqiao</code></td><td><code>shhq</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>AOJ</code></td><td>姚渡</td><td><code>yaodu</code></td><td><code>yd</code></td><td>广元</td><td>四川省</td><td>兰州铁路局</td></tr>
    <tr><td><code>AOM</code></td><td>阳宗</td><td><code>yangzong</code></td><td><code>yz</code></td><td>玉溪</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>AOP</code></td><td>燕山</td><td><code>yanshan</code></td><td><code>ys</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>AOQ</code></td><td>永州</td><td><code>yongzhou</code></td><td><code>yz</code></td><td>永州</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>AOR</code></td><td>阿拉尔</td><td><code>alaer</code></td><td><code>ale</code></td><td>阿克苏</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>APH</code></td><td>怀宁</td><td><code>huaining</code></td><td><code>hn</code></td><td>安庆</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>APM</code></td><td>永平县</td><td><code>yongpingxian</code></td><td><code>ypx</code></td><td>永平</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>APY</code></td><td>安康西</td><td><code>ankangxi</code></td><td><code>akx</code></td><td>安康</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>AQC</code></td><td>阿巴嘎旗</td><td><code>abagaqi</code></td><td><code>abgq</code></td><td>锡林郭勒</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>AQH</code></td><td>安庆</td><td><code>anqing</code></td><td><code>aq</code></td><td>安庆</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>AQK</code></td><td>源迁</td><td><code>yuanqian</code></td><td><code>yq</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>AQN</code></td><td>郧西</td><td><code>yunxi</code></td><td><code>yx</code></td><td>十堰</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>AQP</code></td><td>阳泉</td><td><code>yangquan</code></td><td><code>yq</code></td><td>阳泉</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>AQW</code></td><td>施秉</td><td><code>shibing</code></td><td><code>sb</code></td><td>凯里</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>ARG</code></td><td>安仁</td><td><code>anren</code></td><td><code>ar</code></td><td>郴州</td><td>湖南省</td><td>南昌铁路局</td></tr>
    <tr><td><code>ARH</code></td><td>平阳</td><td><code>pingyang</code></td><td><code>py</code></td><td>温州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>ARM</code></td><td>永仁</td><td><code>yongren</code></td><td><code>yr</code></td><td>楚雄</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ARP</code></td><td>阳邑</td><td><code>yangyi</code></td><td><code>yy</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ARQ</code></td><td>三水北</td><td><code>sanshuibei</code></td><td><code>ssb</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ART</code></td><td>阿尔山</td><td><code>aershan</code></td><td><code>aes</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>ARW</code></td><td>安德</td><td><code>ande</code></td><td><code>ad</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>ARX</code></td><td>阿尔山北</td><td><code>aershanbei</code></td><td><code>aesb</code></td><td>兴安</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>ASE</code></td><td>安顺西</td><td><code>anshunxi</code></td><td><code>asx</code></td><td>安顺</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>ASH</code></td><td>安亭北</td><td><code>antingbei</code></td><td><code>atb</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>ASR</code></td><td>阿克苏</td><td><code>akesu</code></td><td><code>aks</code></td><td>阿克苏</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>AST</code></td><td>鞍山</td><td><code>anshan</code></td><td><code>as</code></td><td>鞍山</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>ASW</code></td><td>安顺</td><td><code>anshun</code></td><td><code>as</code></td><td>安顺</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>ASX</code></td><td>阿龙山</td><td><code>alongshan</code></td><td><code>als</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>ASY</code></td><td>永寿</td><td><code>yongshou</code></td><td><code>ys</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ATL</code></td><td>安图</td><td><code>antu</code></td><td><code>at</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>ATP</code></td><td>玉田县</td><td><code>yutianxian</code></td><td><code>ytx</code></td><td>唐山</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ATR</code></td><td>阿图什</td><td><code>atushi</code></td><td><code>ats</code></td><td>阿图什</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>ATV</code></td><td>安塘</td><td><code>antang</code></td><td><code>at</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>AUH</code></td><td>淮安</td><td><code>huaian</code></td><td><code>ha</code></td><td>淮安</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>AUM</code></td><td>玉舍</td><td><code>yushe</code></td><td><code>ys</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>AUR</code></td><td>阿勒泰</td><td><code>aletai</code></td><td><code>alt</code></td><td>阿勒泰</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>AUY</code></td><td>永寿西</td><td><code>yongshouxi</code></td><td><code>ysx</code></td><td>咸阳</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>AUZ</code></td><td>安龙</td><td><code>anlong</code></td><td><code>al</code></td><td>兴义</td><td>贵州省</td><td>南宁铁路局</td></tr>
    <tr><td><code>AVM</code></td><td>漾濞</td><td><code>yangbi</code></td><td><code>yb</code></td><td>漾濞</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>AWR</code></td><td>阿瓦提</td><td><code>awati</code></td><td><code>awt</code></td><td>阿克苏</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>AWW</code></td><td>岳池</td><td><code>yuechi</code></td><td><code>yc</code></td><td>广安</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>AXB</code></td><td>伊春西</td><td><code>yichunxi</code></td><td><code>ycx</code></td><td>伊春</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>AXJ</code></td><td>宁县</td><td><code>ningxian</code></td><td><code>nx</code></td><td>庆阳</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>AXL</code></td><td>安图西</td><td><code>antuxi</code></td><td><code>atx</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>AXM</code></td><td>玉溪</td><td><code>yuxi</code></td><td><code>yx</code></td><td>玉溪</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>AXN</code></td><td>安陆西</td><td><code>anluxi</code></td><td><code>alx</code></td><td>孝感</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>AXS</code></td><td>安溪</td><td><code>anxi</code></td><td><code>ax</code></td><td>安溪</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>AXT</code></td><td>鞍山西</td><td><code>anshanxi</code></td><td><code>asx</code></td><td>鞍山</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>AXU</code></td><td>安亭西</td><td><code>antingxi</code></td><td><code>atx</code></td><td>上海</td><td>上海市</td><td class="td-empty"></td></tr>
    <tr><td><code>AXV</code></td><td>榆社西</td><td><code>yushexi</code></td><td><code>ysx</code></td><td>晋中</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>AYF</code></td><td>安阳</td><td><code>anyang</code></td><td><code>ay</code></td><td>安阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>AYP</code></td><td>阳泉东</td><td><code>yangquandong</code></td><td><code>yqd</code></td><td>阳泉</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>AYS</code></td><td>杨源</td><td><code>yangyuan</code></td><td><code>yy</code></td><td>三明</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>AYY</code></td><td>安口窑</td><td><code>ankouyao</code></td><td><code>aky</code></td><td>宝鸡</td><td>甘肃省</td><td>西安铁路局</td></tr>
    <tr><td><code>AZE</code></td><td>安州</td><td><code>anzhou</code></td><td><code>az</code></td><td>绵阳</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>AZK</code></td><td>燕家庄</td><td><code>yanjiazhuang</code></td><td><code>yjz</code></td><td>泰安</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>AZM</code></td><td>阿南庄</td><td><code>ananzhuang</code></td><td><code>anz</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>BAB</code></td><td>北安</td><td><code>beian</code></td><td><code>ba</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BAC</code></td><td>巴彦高勒</td><td><code>bayangaole</code></td><td><code>bygl</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>BAM</code></td><td>保山</td><td><code>baoshan</code></td><td><code>bs</code></td><td>保山</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>BAP</code></td><td>白涧</td><td><code>baijian</code></td><td><code>bj</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>BAT</code></td><td>白狼</td><td><code>bailang</code></td><td><code>bl</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>BAU</code></td><td>宝应</td><td><code>baoying</code></td><td><code>by</code></td><td>扬州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>BAY</code></td><td>巴山</td><td><code>bashan</code></td><td><code>bs</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>BBA</code></td><td>白云机场北</td><td><code>baiyunjichangbei</code></td><td><code>byjcb</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>BBB</code></td><td>宾西北</td><td><code>binxibei</code></td><td><code>bxb</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BBE</code></td><td>八步</td><td><code>babu</code></td><td><code>bb</code></td><td>毕节</td><td>广西壮族自治区</td><td>成都铁路局</td></tr>
    <tr><td><code>BBH</code></td><td>蚌埠</td><td><code>bengbu</code></td><td><code>bb</code></td><td>蚌埠</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>BBM</code></td><td>白鸡坡</td><td><code>baijipo</code></td><td><code>bjp</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>BBN</code></td><td>巴东</td><td><code>badong</code></td><td><code>bd</code></td><td>恩施</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>BBY</code></td><td>宝鸡南</td><td><code>baojinan</code></td><td><code>bjn</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>BBZ</code></td><td>博白</td><td><code>bobai</code></td><td><code>bb</code></td><td>玉林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>BCD</code></td><td>白音胡硕</td><td><code>baiyinhushuo</code></td><td><code>byhs</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>BCR</code></td><td>巴楚</td><td><code>bachu</code></td><td><code>bc</code></td><td>喀什</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>BCT</code></td><td>白城</td><td><code>baicheng</code></td><td><code>bc</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>BCV</code></td><td>白文东</td><td><code>baiwendong</code></td><td><code>bwd</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>BDA</code></td><td>白云机场东</td><td><code>baiyunjichangdong</code></td><td><code>byjcd</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>BDC</code></td><td>包头东</td><td><code>baotoudong</code></td><td><code>btd</code></td><td>包头</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>BDE</code></td><td>巴中东</td><td><code>bazhongdong</code></td><td><code>bzd</code></td><td>巴中</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>BDH</code></td><td>上虞</td><td><code>shangyu</code></td><td><code>sy</code></td><td>绍兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>BDL</code></td><td>白山东</td><td><code>baishandong</code></td><td><code>bsd</code></td><td>白山</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>BDP</code></td><td>保定</td><td><code>baoding</code></td><td><code>bd</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>BEC</code></td><td>白云鄂博</td><td><code>baiyunebo</code></td><td><code>byeb</code></td><td>包头</td><td>贵州省</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>BEJ</code></td><td>北滩</td><td><code>beitan</code></td><td><code>bt</code></td><td>白银</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>BEL</code></td><td>白河</td><td><code>baihe</code></td><td><code>bh</code></td><td>延边</td><td>陕西省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>BEP</code></td><td>北戴河</td><td><code>beidaihe</code></td><td><code>bdh</code></td><td>秦皇岛</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>BER</code></td><td>博乐</td><td><code>bole</code></td><td><code>bl</code></td><td>博乐</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>BEY</code></td><td>白河县</td><td><code>baihexian</code></td><td><code>bhx</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>BFF</code></td><td>宝丰</td><td><code>baofeng</code></td><td><code>bf</code></td><td>平顶山</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>BFQ</code></td><td>白马井</td><td><code>baimajing</code></td><td><code>bmj</code></td><td>儋州</td><td>广西壮族自治区</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>BFY</code></td><td>彬州东</td><td><code>binzhoudong</code></td><td><code>bzd</code></td><td>咸阳</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>BGM</code></td><td>柏果</td><td><code>baiguo</code></td><td><code>bg</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>BGT</code></td><td>伯官</td><td><code>boguan</code></td><td><code>bg</code></td><td>沈阳</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>BGU</code></td><td>滨海港</td><td><code>binhaigang</code></td><td><code>bhg</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>BGV</code></td><td>白壁关</td><td><code>baibiguan</code></td><td><code>bbg</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>BGY</code></td><td>白水县</td><td><code>baishuixian</code></td><td><code>bsx</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>BHA</code></td><td>白云湖</td><td><code>baiyunhu</code></td><td><code>byh</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>BHZ</code></td><td>北海</td><td><code>beihai</code></td><td><code>bh</code></td><td>北海</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>BID</code></td><td>白音他拉</td><td><code>baiyintala</code></td><td><code>bytl</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>BII</code></td><td>北辰</td><td><code>beichen</code></td><td><code>bc</code></td><td>天津</td><td>天津市</td><td class="td-empty"></td></tr>
    <tr><td><code>BIK</code></td><td>滨州</td><td><code>binzhou</code></td><td><code>bz</code></td><td>滨州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>BIV</code></td><td>北营</td><td><code>beiying</code></td><td><code>by</code></td><td>太原</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>BIY</code></td><td>白河东</td><td><code>baihedong</code></td><td><code>bhd</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>BIZ</code></td><td>百色</td><td><code>baise</code></td><td><code>bs</code></td><td>百色</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>BJA</code></td><td>北滘西</td><td><code>beijiaoxi</code></td><td><code>bjx</code></td><td>佛山</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>BJJ</code></td><td>白芨沟</td><td><code>baijigou</code></td><td><code>bjg</code></td><td>石嘴山</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>BJP</code></td><td>北京</td><td><code>beijing</code></td><td><code>bj</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>BJQ</code></td><td>深圳东</td><td><code>shenzhendong</code></td><td><code>szd</code></td><td>深圳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>BJY</code></td><td>宝鸡</td><td><code>baoji</code></td><td><code>bj</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>BKB</code></td><td>白奎堡</td><td><code>baikuipu</code></td><td><code>bkp</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BKD</code></td><td>保康</td><td><code>baokang</code></td><td><code>bk</code></td><td>通辽</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>BKN</code></td><td>保康县</td><td><code>baokangxian</code></td><td><code>bkx</code></td><td>襄阳</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>BKX</code></td><td>博克图</td><td><code>boketu</code></td><td><code>bkt</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>BLA</code></td><td>博罗北</td><td><code>boluobei</code></td><td><code>blb</code></td><td>惠州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>BLB</code></td><td>勃利</td><td><code>boli</code></td><td><code>bl</code></td><td>七台河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BLQ</code></td><td>碧江</td><td><code>bijiang</code></td><td><code>bj</code></td><td>佛山</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>BLR</code></td><td>布列开</td><td><code>buliekai</code></td><td><code>blk</code></td><td>伊宁</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>BLT</code></td><td>八里甸子</td><td><code>balidianzi</code></td><td><code>bldz</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>BLX</code></td><td>巴林</td><td><code>balin</code></td><td><code>bl</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>BMB</code></td><td>八面通</td><td><code>bamiantong</code></td><td><code>bmt</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BMD</code></td><td>八面城</td><td><code>bamiancheng</code></td><td><code>bmc</code></td><td>铁岭</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>BME</code></td><td>白马北</td><td><code>baimabei</code></td><td><code>bmb</code></td><td>内江</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>BMH</code></td><td>蚌埠南</td><td><code>bengbunan</code></td><td><code>bbn</code></td><td>蚌埠</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>BMP</code></td><td>保定东</td><td><code>baodingdong</code></td><td><code>bdd</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>BNA</code></td><td>白云机场南</td><td><code>baiyunjichangnan</code></td><td><code>byjcn</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>BNB</code></td><td>宝林</td><td><code>baolin</code></td><td><code>bl</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BND</code></td><td>宝龙山</td><td><code>baolongshan</code></td><td><code>bls</code></td><td>通辽</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>BNE</code></td><td>巴南</td><td><code>banan</code></td><td><code>bn</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>BNJ</code></td><td>白银市</td><td><code>baiyinshi</code></td><td><code>bys</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>BNM</code></td><td>班猫箐</td><td><code>banmaoqing</code></td><td><code>bmq</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>BNN</code></td><td>野三关</td><td><code>yesanguan</code></td><td><code>ysg</code></td><td>恩施</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>BNQ</code></td><td>麓谷</td><td><code>lugu</code></td><td><code>lg</code></td><td>长沙</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>BNU</code></td><td>亳州南</td><td><code>bozhounan</code></td><td><code>bzn</code></td><td>亳州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>BOA</code></td><td>博罗</td><td><code>boluo</code></td><td><code>bl</code></td><td>惠州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>BOD</code></td><td>白音华南</td><td><code>baiyinhuanan</code></td><td><code>byhn</code></td><td>兴安</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>BOE</code></td><td>毕节</td><td><code>bijie</code></td><td><code>bj</code></td><td>毕节</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>BOI</code></td><td>宝坻南</td><td><code>baodinan</code></td><td><code>bdn</code></td><td>天津</td><td>天津市</td><td class="td-empty"></td></tr>
    <tr><td><code>BOP</code></td><td>北京东</td><td><code>beijingdong</code></td><td><code>bjd</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>BOR</code></td><td>博乐东</td><td><code>boledong</code></td><td><code>bld</code></td><td>博乐</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>BOZ</code></td><td>北流</td><td><code>beiliu</code></td><td><code>bl</code></td><td>玉林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>BPM</code></td><td>白沙坡</td><td><code>baishapo</code></td><td><code>bsp</code></td><td>曲靖</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>BPP</code></td><td>宝坻北</td><td><code>baodibei</code></td><td><code>bdb</code></td><td>天津</td><td>天津市</td><td class="td-empty"></td></tr>
    <tr><td><code>BPT</code></td><td>北票</td><td><code>beipiao</code></td><td><code>bp</code></td><td>朝阳</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>BQB</code></td><td>宝泉岭</td><td><code>baoquanling</code></td><td><code>bql</code></td><td>鹤岗</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BQL</code></td><td>白泉</td><td><code>baiquan</code></td><td><code>bq</code></td><td>辽源</td><td>浙江省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>BQP</code></td><td>白旗</td><td><code>baiqi</code></td><td><code>bq</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>BRP</code></td><td>北马圈子</td><td><code>beimajuanzi</code></td><td><code>bmqz</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>BRT</code></td><td>北井子</td><td><code>beijingzi</code></td><td><code>bjz</code></td><td>丹东</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>BRZ</code></td><td>百浪</td><td><code>bailang</code></td><td><code>bl</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>BSB</code></td><td>笔架山</td><td><code>bijiashan</code></td><td><code>bjs</code></td><td>双鸭山</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BSN</code></td><td>白沙铺</td><td><code>baishapu</code></td><td><code>bsp</code></td><td>黄石</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>BSY</code></td><td>白水江</td><td><code>baishuijiang</code></td><td><code>bsj</code></td><td>汉中</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>BTC</code></td><td>包头</td><td><code>baotou</code></td><td><code>bt</code></td><td>包头</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>BTD</code></td><td>八角台</td><td><code>bajiaotai</code></td><td><code>bjt</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>BTE</code></td><td>保田</td><td><code>baotian</code></td><td><code>bt</code></td><td>六盘水</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>BTQ</code></td><td>坂田</td><td><code>bantian</code></td><td><code>bt</code></td><td>深圳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>BUB</code></td><td>宝清</td><td><code>baoqing</code></td><td><code>bq</code></td><td>双鸭山</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>BUI</code></td><td>北京通州</td><td><code>beijingtongzhou</code></td><td><code>bjtz</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>BUM</code></td><td>白水镇</td><td><code>baishuizhen</code></td><td><code>bsz</code></td><td>曲靖</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>BUP</code></td><td>板城</td><td><code>bancheng</code></td><td><code>bc</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>BVE</code></td><td>白云北</td><td><code>baiyunbei</code></td><td><code>byb</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>BVJ</code></td><td>白银南</td><td><code>baiyinnan</code></td><td><code>byn</code></td><td>白银</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>BVP</code></td><td>北宅</td><td><code>beizhai</code></td><td><code>bz</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>BVT</code></td><td>本溪新城</td><td><code>benxixincheng</code></td><td><code>bxxc</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>BWH</code></td><td>宝华山</td><td><code>baohuashan</code></td><td><code>bhs</code></td><td>镇江</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>BWQ</code></td><td>博鳌</td><td><code>boao</code></td><td><code>ba</code></td><td>琼海</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>BWT</code></td><td>巴图营</td><td><code>batuying</code></td><td><code>bty</code></td><td>朝阳</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>BWW</code></td><td>步行街</td><td><code>buxingjie</code></td><td><code>bxj</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>BXE</code></td><td>白云西</td><td><code>baiyunxi</code></td><td><code>byx</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>BXJ</code></td><td>白银西</td><td><code>baiyinxi</code></td><td><code>byx</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>BXK</code></td><td>博兴</td><td><code>boxing</code></td><td><code>bx</code></td><td>滨州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>BXP</code></td><td>北京西</td><td><code>beijingxi</code></td><td><code>bjx</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>BXR</code></td><td>北屯市</td><td><code>beitunshi</code></td><td><code>bts</code></td><td>阿勒泰</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>BXT</code></td><td>本溪</td><td><code>benxi</code></td><td><code>bx</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>BXY</code></td><td>彬州</td><td><code>binzhou</code></td><td><code>bz</code></td><td>咸阳</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>BYB</code></td><td>背荫河</td><td><code>beiyinhe</code></td><td><code>byh</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BYC</code></td><td>白音察干</td><td><code>baiyinchagan</code></td><td><code>bycg</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>BYP</code></td><td>北屯</td><td><code>beitun</code></td><td><code>bt</code></td><td>保定</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>BYT</code></td><td>鲅鱼圈</td><td><code>bayuquan</code></td><td><code>byq</code></td><td>营口</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>BZB</code></td><td>宾州</td><td><code>binzhou</code></td><td><code>bz</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>BZE</code></td><td>巴中西</td><td><code>bazhongxi</code></td><td><code>bzx</code></td><td>巴中</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>BZH</code></td><td>亳州</td><td><code>bozhou</code></td><td><code>bz</code></td><td>亳州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>BZI</code></td><td>宝坻</td><td><code>baodi</code></td><td><code>bd</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>BZP</code></td><td>泊头</td><td><code>botou</code></td><td><code>bt</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>CAA</code></td><td>长安</td><td><code>changan</code></td><td><code>ca</code></td><td>东莞</td><td>陕西省</td><td>上海铁路局</td></tr>
    <tr><td><code>CAF</code></td><td>长治南</td><td><code>changzhinan</code></td><td><code>czn</code></td><td>长治</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>CAJ</code></td><td>陈官营</td><td><code>chenguanying</code></td><td><code>cgy</code></td><td>兰州</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>CAM</code></td><td>岔江</td><td><code>chajiang</code></td><td><code>cj</code></td><td>兴义</td><td>广西壮族自治区</td><td>昆明铁路局</td></tr>
    <tr><td><code>CAS</code></td><td>长乐</td><td><code>changle</code></td><td><code>cl</code></td><td>福州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>CAU</code></td><td>常熟</td><td><code>changshu</code></td><td><code>cs</code></td><td>苏州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>CAX</code></td><td>嵯岗</td><td><code>cuogang</code></td><td><code>cg</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>CAY</code></td><td>引镇</td><td><code>yinzhen</code></td><td><code>yz</code></td><td>西安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>CBC</code></td><td>查布嘎</td><td><code>chabuga</code></td><td><code>cbg</code></td><td>赤峰</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>CBF</code></td><td>长治北</td><td><code>changzhibei</code></td><td><code>czb</code></td><td>长治</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>CBH</code></td><td>长兴</td><td><code>changxing</code></td><td><code>cx</code></td><td>湖州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>CBN</code></td><td>赤壁</td><td><code>chibi</code></td><td><code>cb</code></td><td>咸宁</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>CBP</code></td><td>沧州西</td><td><code>cangzhouxi</code></td><td><code>czx</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>CBQ</code></td><td>潮汕</td><td><code>chaoshan</code></td><td><code>cs</code></td><td>潮州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CBY</code></td><td>城固北</td><td><code>chenggubei</code></td><td><code>cgb</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>CCK</code></td><td>曹县西</td><td><code>caoxianxi</code></td><td><code>cxx</code></td><td>菏泽</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CCP</code></td><td>承德东</td><td><code>chengdedong</code></td><td><code>cdd</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>CCT</code></td><td>长春</td><td><code>changchun</code></td><td><code>cc</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CDB</code></td><td>长汀镇</td><td><code>changtingzhen</code></td><td><code>ctz</code></td><td>牡丹江</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>CDG</code></td><td>茶陵</td><td><code>chaling</code></td><td><code>cl</code></td><td>株洲</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>CDP</code></td><td>承德</td><td><code>chengde</code></td><td><code>cd</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>CDW</code></td><td>成都</td><td><code>chengdu</code></td><td><code>cd</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>CEE</code></td><td>成都龙泉驿</td><td><code>chengdulongquanyi</code></td><td><code>cdlqy</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>CEF</code></td><td>长葛</td><td><code>changge</code></td><td><code>cg</code></td><td>许昌</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>CEH</code></td><td>苍南</td><td><code>cangnan</code></td><td><code>cn</code></td><td>温州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>CEJ</code></td><td>长城</td><td><code>changcheng</code></td><td><code>cc</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>CEK</code></td><td>城阳</td><td><code>chengyang</code></td><td><code>cy</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>CES</code></td><td>长汀</td><td><code>changting</code></td><td><code>ct</code></td><td>长汀</td><td>福建省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>CET</code></td><td>长春南</td><td><code>changchunnan</code></td><td><code>ccn</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CEX</code></td><td>创业村</td><td><code>chuangyecun</code></td><td><code>cyc</code></td><td>大庆</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>CFD</code></td><td>赤峰南</td><td><code>chifengnan</code></td><td><code>cfn</code></td><td>赤峰</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>CFH</code></td><td>长兴南</td><td><code>changxingnan</code></td><td><code>cxn</code></td><td>湖州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>CFP</code></td><td>曹子里</td><td><code>caozili</code></td><td><code>czl</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>CGF</code></td><td>长葛北</td><td><code>changgebei</code></td><td><code>cgb</code></td><td>许昌</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>CGT</code></td><td>柴岗</td><td><code>chaigang</code></td><td><code>cg</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CGV</code></td><td>柴沟堡</td><td><code>chaigoubu</code></td><td><code>cgp</code></td><td>张家口</td><td>河北省</td><td>太原铁路局</td></tr>
    <tr><td><code>CGY</code></td><td>城固</td><td><code>chenggu</code></td><td><code>cg</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>CHA</code></td><td>潮南</td><td><code>chaonan</code></td><td><code>cn</code></td><td>汕头</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CHB</code></td><td>柴河</td><td><code>chaihe</code></td><td><code>ch</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>CHK</code></td><td>茌平</td><td><code>chiping</code></td><td><code>cp</code></td><td>聊城</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CHP</code></td><td>崔黄口</td><td><code>cuihuangkou</code></td><td><code>chk</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>CHZ</code></td><td>册亨</td><td><code>ceheng</code></td><td><code>ch</code></td><td>兴义</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>CIA</code></td><td>城西</td><td><code>chengxi</code></td><td><code>cx</code></td><td>海口</td><td>青海省</td><td class="td-empty"></td></tr>
    <tr><td><code>CID</code></td><td>赤峰</td><td><code>chifeng</code></td><td><code>cf</code></td><td>赤峰</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>CIH</code></td><td>巢湖</td><td><code>chaohu</code></td><td><code>ch</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>CIN</code></td><td>赤壁北</td><td><code>chibibei</code></td><td><code>cbb</code></td><td>咸宁</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>CIP</code></td><td>磁县</td><td><code>cixian</code></td><td><code>cx</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>CIS</code></td><td>长乐东</td><td><code>changledong</code></td><td><code>cld</code></td><td>福州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>CJT</code></td><td>蔡家沟</td><td><code>caijiagou</code></td><td><code>cjg</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CJX</code></td><td>成吉思汗</td><td><code>chengjisihan</code></td><td><code>cjsh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>CJY</code></td><td>蔡家坡</td><td><code>caijiapo</code></td><td><code>cjp</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>CKQ</code></td><td>潮州</td><td><code>chaozhou</code></td><td><code>cz</code></td><td>潮州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CKT</code></td><td>草河口</td><td><code>caohekou</code></td><td><code>chk</code></td><td>本溪</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>CLA</code></td><td>长流</td><td><code>changliu</code></td><td><code>cl</code></td><td>海口</td><td>海南省</td><td>兰州铁路局</td></tr>
    <tr><td><code>CLK</code></td><td>昌乐</td><td><code>changle</code></td><td><code>cl</code></td><td>潍坊</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>CLP</code></td><td>昌黎</td><td><code>changli</code></td><td><code>cl</code></td><td>秦皇岛</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>CLR</code></td><td>策勒</td><td><code>cele</code></td><td><code>cl</code></td><td>和田</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>CLT</code></td><td>长岭子</td><td><code>changlingzi</code></td><td><code>clz</code></td><td>大连</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CMB</code></td><td>晨明</td><td><code>chenming</code></td><td><code>cm</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>CMQ</code></td><td>潮安</td><td><code>chaoan</code></td><td><code>ca</code></td><td>潮州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CMW</code></td><td>成都西</td><td><code>chengduxi</code></td><td><code>cdx</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>CNE</code></td><td>长宁</td><td><code>changning</code></td><td><code>cn</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>CNG</code></td><td>茶陵南</td><td><code>chalingnan</code></td><td><code>cln</code></td><td>株洲</td><td>湖南省</td><td>南昌铁路局</td></tr>
    <tr><td><code>CNJ</code></td><td>长农</td><td><code>changnong</code></td><td><code>cn</code></td><td>中卫</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>CNK</code></td><td>长清</td><td><code>changqing</code></td><td><code>cq</code></td><td>济南</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CNQ</code></td><td>潮阳</td><td><code>chaoyang</code></td><td><code>cy</code></td><td>汕头</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CNS</code></td><td>长汀南</td><td><code>changtingnan</code></td><td><code>ctn</code></td><td>长汀</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>CNW</code></td><td>成都南</td><td><code>chengdunan</code></td><td><code>cdn</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>CNZ</code></td><td>岑溪</td><td><code>cenxi</code></td><td><code>cx</code></td><td>梧州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>COE</code></td><td>重庆东</td><td><code>chongqingdong</code></td><td><code>cqd</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>COH</code></td><td>合肥北城</td><td><code>hefeibeicheng</code></td><td><code>hfbc</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>COK</code></td><td>兰陵北</td><td><code>lanlingbei</code></td><td><code>llb</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>CON</code></td><td>蔡山</td><td><code>caishan</code></td><td><code>cs</code></td><td>黄冈</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>COP</code></td><td>沧州</td><td><code>cangzhou</code></td><td><code>cz</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>COW</code></td><td>长寿北</td><td><code>changshoubei</code></td><td><code>csb</code></td><td>长寿</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>COZ</code></td><td>崇左南</td><td><code>chongzuonan</code></td><td><code>czn</code></td><td>崇左</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>CPK</code></td><td>茌平南</td><td><code>chipingnan</code></td><td><code>cpn</code></td><td>聊城</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CPM</code></td><td>长坡岭</td><td><code>changpoling</code></td><td><code>cpl</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>CPP</code></td><td>昌平</td><td><code>changping</code></td><td><code>cp</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>CPQ</code></td><td>岑村</td><td><code>cencun</code></td><td><code>cc</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CPT</code></td><td>昌图西</td><td><code>changtuxi</code></td><td><code>ctx</code></td><td>铁岭</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CQB</code></td><td>辰清</td><td><code>chenqing</code></td><td><code>cq</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>CQE</code></td><td>长箐</td><td><code>changqing</code></td><td><code>cq</code></td><td>六盘水</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>CQJ</code></td><td>长庆桥</td><td><code>changqingqiao</code></td><td><code>cqq</code></td><td>庆阳</td><td>吉林省</td><td>兰州铁路局</td></tr>
    <tr><td><code>CQQ</code></td><td>春湾</td><td><code>chunwan</code></td><td><code>cw</code></td><td>阳江</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CQW</code></td><td>重庆</td><td><code>chongqing</code></td><td><code>cq</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>CRG</code></td><td>崇仁</td><td><code>chongren</code></td><td><code>cr</code></td><td>崇仁</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>CRK</code></td><td>昌邑</td><td><code>changyi</code></td><td><code>cy</code></td><td>潍坊</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CRP</code></td><td>磁西</td><td><code>cixi</code></td><td><code>cx</code></td><td>邯郸</td><td>广东省</td><td>北京铁路局</td></tr>
    <tr><td><code>CRT</code></td><td>长春西</td><td><code>changchunxi</code></td><td><code>ccx</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CRW</code></td><td>重庆南</td><td><code>chongqingnan</code></td><td><code>cqn</code></td><td>重庆</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>CSB</code></td><td>楚山</td><td><code>chushan</code></td><td><code>cs</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>CSC</code></td><td>察素齐</td><td><code>chasuqi</code></td><td><code>csq</code></td><td>呼和浩特</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>CSE</code></td><td>长寿湖</td><td><code>changshouhu</code></td><td><code>csh</code></td><td>长寿</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>CSP</code></td><td>磁山</td><td><code>cishan</code></td><td><code>cs</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>CSQ</code></td><td>长沙</td><td><code>changsha</code></td><td><code>cs</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CSU</code></td><td>常山</td><td><code>changshan</code></td><td><code>cs</code></td><td>衢州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>CTE</code></td><td>朝天</td><td><code>chaotian</code></td><td><code>ct</code></td><td>广元</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>CTH</code></td><td>余姚北</td><td><code>yuyaobei</code></td><td><code>yyb</code></td><td>宁波</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>CTQ</code></td><td>银滩</td><td><code>yintan</code></td><td><code>yt</code></td><td>儋州</td><td>广西壮族自治区</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CTT</code></td><td>昌图</td><td><code>changtu</code></td><td><code>ct</code></td><td>铁岭</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CTY</code></td><td>朝天南</td><td><code>chaotiannan</code></td><td><code>ctn</code></td><td>广元</td><td>四川省</td><td>西安铁路局</td></tr>
    <tr><td><code>CUF</code></td><td>长治东</td><td><code>changzhidong</code></td><td><code>czd</code></td><td>长治</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>CUH</code></td><td>滁州北</td><td><code>chuzhoubei</code></td><td><code>czb</code></td><td>滁州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>CUL</code></td><td>长白山</td><td><code>changbaishan</code></td><td><code>cbs</code></td><td>延边</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>CUM</code></td><td>楚雄</td><td><code>chuxiong</code></td><td><code>cx</code></td><td>楚雄</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>CUQ</code></td><td>慈利</td><td><code>cili</code></td><td><code>cl</code></td><td>张家界</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CUW</code></td><td>重庆北</td><td><code>chongqingbei</code></td><td><code>cqb</code></td><td>重庆</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>CUY</code></td><td>澄城</td><td><code>chengcheng</code></td><td><code>cc</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>CVA</code></td><td>陈村</td><td><code>chencun</code></td><td><code>cc</code></td><td>佛山</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>CVK</code></td><td>常庄</td><td><code>changzhuang</code></td><td><code>cz</code></td><td>济南</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>CVO</code></td><td>茶卡</td><td><code>chaka</code></td><td><code>ck</code></td><td>海西州</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>CVS</code></td><td>长乐南</td><td><code>changlenan</code></td><td><code>cln</code></td><td>福州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>CVT</code></td><td>长山屯</td><td><code>changshantun</code></td><td><code>cst</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CWJ</code></td><td>褚家湾</td><td><code>zhujiawan</code></td><td><code>zjw</code></td><td>固原</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>CWM</code></td><td>车转湾</td><td><code>chezhuanwan</code></td><td><code>czw</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>CWQ</code></td><td>长沙南</td><td><code>changshanan</code></td><td><code>csn</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CWT</code></td><td>城子坦</td><td><code>chengzitan</code></td><td><code>czt</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CWY</code></td><td>长武</td><td><code>changwu</code></td><td><code>cw</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>CXA</code></td><td>长安西</td><td><code>changanxi</code></td><td><code>cax</code></td><td>东莞</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>CXE</code></td><td>苍溪</td><td><code>cangxi</code></td><td><code>cx</code></td><td>广元</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>CXH</code></td><td>滁州</td><td><code>chuzhou</code></td><td><code>cz</code></td><td>滁州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>CXK</code></td><td>曹县</td><td><code>caoxian</code></td><td><code>cx</code></td><td>菏泽</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>CXQ</code></td><td>辰溪</td><td><code>chenxi</code></td><td><code>cx</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CXT</code></td><td>陈相屯</td><td><code>chenxiangtun</code></td><td><code>cxt</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>CXW</code></td><td>重庆西</td><td><code>chongqingxi</code></td><td><code>cqx</code></td><td>重庆</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>CXY</code></td><td>眉县东</td><td><code>meixiandong</code></td><td><code>mxd</code></td><td>宝鸡</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>CYD</code></td><td>朝阳南</td><td><code>chaoyangnan</code></td><td><code>cyn</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>CYE</code></td><td>朝阳湖</td><td><code>chaoyanghu</code></td><td><code>cyh</code></td><td>成都</td><td>辽宁省</td><td>成都铁路局</td></tr>
    <tr><td><code>CYF</code></td><td>长垣</td><td><code>changyuan</code></td><td><code>cy</code></td><td>新乡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>CYI</code></td><td>房山东</td><td><code>fangshandong</code></td><td><code>fsd</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>CYK</code></td><td>磁窑</td><td><code>ciyao</code></td><td><code>cy</code></td><td>泰安</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>CYN</code></td><td>长阳</td><td><code>changyang</code></td><td><code>cy</code></td><td>宜昌</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>CYP</code></td><td>超梁沟</td><td><code>chaolianggou</code></td><td><code>clg</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>CYW</code></td><td>沙坪坝</td><td><code>shapingba</code></td><td><code>spb</code></td><td>重庆</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>CZB</code></td><td>成高子</td><td><code>chenggaozi</code></td><td><code>cgz</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>CZE</code></td><td>崇州</td><td><code>chongzhou</code></td><td><code>cz</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>CZF</code></td><td>长治</td><td><code>changzhi</code></td><td><code>cz</code></td><td>长治</td><td>山西省</td><td>郑州铁路局</td></tr>
    <tr><td><code>CZH</code></td><td>常州</td><td><code>changzhou</code></td><td><code>cz</code></td><td>常州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>CZJ</code></td><td>长征</td><td><code>changzheng</code></td><td><code>cz</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>CZL</code></td><td>朝阳镇</td><td><code>chaoyangzhen</code></td><td><code>cyz</code></td><td>通化</td><td>辽宁省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>CZQ</code></td><td>郴州</td><td><code>chenzhou</code></td><td><code>cz</code></td><td>郴州</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>CZY</code></td><td>陈庄</td><td><code>chenzhuang</code></td><td><code>cz</code></td><td>蒲城</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>CZZ</code></td><td>崇左</td><td><code>chongzuo</code></td><td><code>cz</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>DAG</code></td><td>德安</td><td><code>dean</code></td><td><code>da</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>DAL</code></td><td>大石头南</td><td><code>dashitounan</code></td><td><code>dstn</code></td><td>延边</td><td>新疆维吾尔自治区</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>DAP</code></td><td>大杖子</td><td><code>dazhangzi</code></td><td><code>dzz</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>DAQ</code></td><td>常平</td><td><code>changping</code></td><td><code>cp</code></td><td>东莞</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>DBB</code></td><td>东边井</td><td><code>dongbianjing</code></td><td><code>dbj</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DBC</code></td><td>大板</td><td><code>daban</code></td><td><code>db</code></td><td>赤峰</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>DBD</code></td><td>大巴</td><td><code>daba</code></td><td><code>db</code></td><td>阜新</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>DBH</code></td><td>东台</td><td><code>dongtai</code></td><td><code>dt</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>DBJ</code></td><td>大坝</td><td><code>daba</code></td><td><code>db</code></td><td>青铜峡</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>DBM</code></td><td>大田边</td><td><code>datianbian</code></td><td><code>dtb</code></td><td>曲靖</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>DBN</code></td><td>大冶北</td><td><code>dayebei</code></td><td><code>dyb</code></td><td>黄石</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>DBV</code></td><td>东淤地</td><td><code>dongyudi</code></td><td><code>dyd</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DCB</code></td><td>达连河</td><td><code>dalianhe</code></td><td><code>dlh</code></td><td>哈尔滨</td><td>辽宁省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DCG</code></td><td>都昌</td><td><code>duchang</code></td><td><code>dc</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>DCH</code></td><td>东至</td><td><code>dongzhi</code></td><td><code>dz</code></td><td>池州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>DCI</code></td><td>大厂</td><td><code>dachang</code></td><td><code>dc</code></td><td>廊坊</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>DCJ</code></td><td>东岔</td><td><code>dongcha</code></td><td><code>dc</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>DCK</code></td><td>烟台西</td><td><code>yantaixi</code></td><td><code>ytx</code></td><td>烟台</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>DCR</code></td><td>达坂城</td><td><code>dabancheng</code></td><td><code>dbc</code></td><td>乌鲁木齐</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>DCT</code></td><td>大成</td><td><code>dacheng</code></td><td><code>dc</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>DCZ</code></td><td>东安东</td><td><code>dongandong</code></td><td><code>dad</code></td><td>永州</td><td>湖南省</td><td>南宁铁路局</td></tr>
    <tr><td><code>DDB</code></td><td>滴道</td><td><code>didao</code></td><td><code>dd</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DDE</code></td><td>独山东</td><td><code>dushandong</code></td><td><code>dsd</code></td><td>都匀</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>DDF</code></td><td>邓州东</td><td><code>dengzhoudong</code></td><td><code>dzd</code></td><td>南阳</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>DDG</code></td><td>德兴东</td><td><code>dexingdong</code></td><td><code>dxd</code></td><td>上饶</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>DDW</code></td><td>都江堰</td><td><code>dujiangyan</code></td><td><code>djy</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>DEE</code></td><td>大邑</td><td><code>dayi</code></td><td><code>dy</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>DEP</code></td><td>洞庙河</td><td><code>dongmiaohe</code></td><td><code>dmh</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>DEU</code></td><td>定远东</td><td><code>dingyuandong</code></td><td><code>dyd</code></td><td>滁州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>DFB</code></td><td>东方红</td><td><code>dongfanghong</code></td><td><code>dfh</code></td><td>鸡西</td><td>海南省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DFE</code></td><td>大方</td><td><code>dafang</code></td><td><code>df</code></td><td>毕节</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>DFJ</code></td><td>大武口</td><td><code>dawukou</code></td><td><code>dwk</code></td><td>石嘴山</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>DFP</code></td><td>大涧</td><td><code>dajian</code></td><td><code>dj</code></td><td>大同</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>DFQ</code></td><td>大源</td><td><code>dayuan</code></td><td><code>dy</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>DFT</code></td><td>大连北</td><td><code>dalianbei</code></td><td><code>dlb</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>DFZ</code></td><td>道州</td><td><code>daozhou</code></td><td><code>dz</code></td><td>永州</td><td>湖南省</td><td>南宁铁路局</td></tr>
    <tr><td><code>DGA</code></td><td>东莞港</td><td><code>dongguangang</code></td><td><code>dgg</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>DGJ</code></td><td>打柴沟</td><td><code>dachaigou</code></td><td><code>dcg</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>DGP</code></td><td>东光</td><td><code>dongguang</code></td><td><code>dg</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>DGT</code></td><td>灯塔</td><td><code>dengta</code></td><td><code>dt</code></td><td>辽阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>DGY</code></td><td>丹凤</td><td><code>danfeng</code></td><td><code>df</code></td><td>商洛</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>DHA</code></td><td>东环</td><td><code>donghuan</code></td><td><code>dh</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>DHB</code></td><td>东海</td><td><code>donghai</code></td><td><code>dh</code></td><td>鸡西</td><td>江苏省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DHD</code></td><td>大虎山</td><td><code>dahushan</code></td><td><code>dhs</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>DHJ</code></td><td>敦煌</td><td><code>dunhuang</code></td><td><code>dh</code></td><td>酒泉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>DHL</code></td><td>敦化</td><td><code>dunhua</code></td><td><code>dh</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>DHO</code></td><td>德令哈</td><td><code>delingha</code></td><td><code>dlh</code></td><td>德令哈</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>DHP</code></td><td>大灰厂</td><td><code>dahuichang</code></td><td><code>dhc</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>DHR</code></td><td>柳园</td><td><code>liuyuan</code></td><td><code>ly</code></td><td>酒泉</td><td>甘肃省</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>DHT</code></td><td>德惠</td><td><code>dehui</code></td><td><code>dh</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>DIC</code></td><td>达拉特旗</td><td><code>dalateqi</code></td><td><code>dltq</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>DIG</code></td><td>定南南</td><td><code>dingnannan</code></td><td><code>dnn</code></td><td>赣州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>DIL</code></td><td>东丰</td><td><code>dongfeng</code></td><td><code>df</code></td><td>辽源</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>DIP</code></td><td>德州东</td><td><code>dezhoudong</code></td><td><code>dzd</code></td><td>德州</td><td>山东省</td><td>北京铁路局</td></tr>
    <tr><td><code>DIQ</code></td><td>张家界</td><td><code>zhangjiajie</code></td><td><code>zjj</code></td><td>张家界</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>DIU</code></td><td>东阳北</td><td><code>dongyangbei</code></td><td><code>dyb</code></td><td>金华</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>DJB</code></td><td>东京城</td><td><code>dongjingcheng</code></td><td><code>djc</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DJE</code></td><td>垫江</td><td><code>dianjiang</code></td><td><code>dj</code></td><td>垫江</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>DJP</code></td><td>大营镇</td><td><code>dayingzhen</code></td><td><code>dyz</code></td><td>衡水</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>DKA</code></td><td>洞口</td><td><code>dongkou</code></td><td><code>dk</code></td><td>邵阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>DKB</code></td><td>东津</td><td><code>dongjin</code></td><td><code>dj</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DKH</code></td><td>砀山</td><td><code>dangshan</code></td><td><code>ds</code></td><td>宿州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>DKJ</code></td><td>大磴沟</td><td><code>dadenggou</code></td><td><code>ddg</code></td><td>石嘴山</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>DKM</code></td><td>大理</td><td><code>dali</code></td><td><code>dl</code></td><td>大理</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>DKP</code></td><td>大口屯</td><td><code>dakoutun</code></td><td><code>dkt</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>DKS</code></td><td>德化</td><td><code>dehua</code></td><td><code>dh</code></td><td>泉州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>DKV</code></td><td>代县</td><td><code>daixian</code></td><td><code>dx</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DLB</code></td><td>带岭</td><td><code>dailing</code></td><td><code>dl</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DLD</code></td><td>大林</td><td><code>dalin</code></td><td><code>dl</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>DLT</code></td><td>大连</td><td><code>dalian</code></td><td><code>dl</code></td><td>大连</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>DLV</code></td><td>豆罗</td><td><code>douluo</code></td><td><code>dl</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DMD</code></td><td>东明村</td><td><code>dongmingcun</code></td><td><code>dmc</code></td><td>通辽</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>DMM</code></td><td>都格</td><td><code>duge</code></td><td><code>dg</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>DMQ</code></td><td>东莞东</td><td><code>dongguandong</code></td><td><code>dgd</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>DMV</code></td><td>大同南</td><td><code>datongnan</code></td><td><code>dtn</code></td><td>大同</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DNA</code></td><td>东莞南</td><td><code>dongguannan</code></td><td><code>dgn</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>DNC</code></td><td>达拉特西</td><td><code>dalatexi</code></td><td><code>dltx</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>DNE</code></td><td>大方南</td><td><code>dafangnan</code></td><td><code>dfn</code></td><td>毕节</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>DNF</code></td><td>东明县</td><td><code>dongmingxian</code></td><td><code>dmx</code></td><td>菏泽</td><td>山东省</td><td>郑州铁路局</td></tr>
    <tr><td><code>DNG</code></td><td>定南</td><td><code>dingnan</code></td><td><code>dn</code></td><td>赣州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>DNJ</code></td><td>定西北</td><td><code>dingxibei</code></td><td><code>dxb</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>DNU</code></td><td>大港南</td><td><code>dagangnan</code></td><td><code>dgn</code></td><td>镇江</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>DNV</code></td><td>东镇</td><td><code>dongzhen</code></td><td><code>dz</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DNY</code></td><td>大荔</td><td><code>dali</code></td><td><code>dl</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>DNZ</code></td><td>大拟</td><td><code>dani</code></td><td><code>dn</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>DOC</code></td><td>东胜</td><td><code>dongsheng</code></td><td><code>ds</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>DOF</code></td><td>邓州</td><td><code>dengzhou</code></td><td><code>dz</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>DOK</code></td><td>东营南</td><td><code>dongyingnan</code></td><td><code>dyn</code></td><td>东营</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>DON</code></td><td>丹江口</td><td><code>danjiangkou</code></td><td><code>djk</code></td><td>十堰</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>DOP</code></td><td>定州东</td><td><code>dingzhoudong</code></td><td><code>dzd</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>DPD</code></td><td>大平房</td><td><code>dapingfang</code></td><td><code>dpf</code></td><td>朝阳</td><td>黑龙江省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>DPI</code></td><td>大埔</td><td><code>dapu</code></td><td><code>dp</code></td><td>梅州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>DPJ</code></td><td>东风南</td><td><code>dongfengnan</code></td><td><code>dfn</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>DPK</code></td><td>东营</td><td><code>dongying</code></td><td><code>dy</code></td><td>东营</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>DQB</code></td><td>对青山</td><td><code>duiqingshan</code></td><td><code>dqs</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>DQH</code></td><td>东海县</td><td><code>donghaixian</code></td><td><code>dhx</code></td><td>连云港</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>DQK</code></td><td>定陶</td><td><code>dingtao</code></td><td><code>dt</code></td><td>菏泽</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>DQT</code></td><td>大石桥</td><td><code>dashiqiao</code></td><td><code>dsq</code></td><td>营口</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>DQU</code></td><td>杜桥</td><td><code>duqiao</code></td><td><code>dq</code></td><td>台州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>DQX</code></td><td>大其拉哈</td><td><code>daqilaha</code></td><td><code>dqlh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>DRB</code></td><td>东二道河</td><td><code>dongerdaohe</code></td><td><code>dedh</code></td><td>佳木斯</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>DRH</code></td><td>德清</td><td><code>deqing</code></td><td><code>dq</code></td><td>湖州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>DRJ</code></td><td>东湾</td><td><code>dongwan</code></td><td><code>dw</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>DRQ</code></td><td>东升</td><td><code>dongsheng</code></td><td><code>ds</code></td><td>中山</td><td>黑龙江省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>DRX</code></td><td>得耳布尔</td><td><code>deerbuer</code></td><td><code>debe</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>DSJ</code></td><td>定西</td><td><code>dingxi</code></td><td><code>dx</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>DTB</code></td><td>得莫利</td><td><code>demoli</code></td><td><code>dml</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>DTJ</code></td><td>大战场</td><td><code>dazhanchang</code></td><td><code>dzc</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>DTK</code></td><td>董家口</td><td><code>dongjiakou</code></td><td><code>djk</code></td><td>青岛</td><td>江西省</td><td>济南铁路局</td></tr>
    <tr><td><code>DTO</code></td><td>大通西</td><td><code>datongxi</code></td><td><code>dtx</code></td><td>西宁</td><td>安徽省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>DTS</code></td><td>大田北</td><td><code>datianbei</code></td><td><code>dtb</code></td><td>三明</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>DTT</code></td><td>大官屯</td><td><code>daguantun</code></td><td><code>dgt</code></td><td>抚顺</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>DTV</code></td><td>大同</td><td><code>datong</code></td><td><code>dt</code></td><td>大同</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DUT</code></td><td>丹东</td><td><code>dandong</code></td><td><code>dd</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>DUU</code></td><td>大洋</td><td><code>dayang</code></td><td><code>dy</code></td><td>建德</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>DUX</code></td><td>大杨树</td><td><code>dayangshu</code></td><td><code>dys</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>DVQ</code></td><td>低庄</td><td><code>dizhuang</code></td><td><code>dz</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>DVW</code></td><td>德昌</td><td><code>dechang</code></td><td><code>dc</code></td><td>西昌</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>DWE</code></td><td>党武</td><td><code>dangwu</code></td><td><code>dw</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>DWG</code></td><td>德兴</td><td><code>dexing</code></td><td><code>dx</code></td><td>上饶</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>DWJ</code></td><td>低窝铺</td><td><code>diwopu</code></td><td><code>dwp</code></td><td>玉门</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>DWT</code></td><td>登沙河</td><td><code>dengshahe</code></td><td><code>dsh</code></td><td>大连</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>DWV</code></td><td>兑镇</td><td><code>duizhen</code></td><td><code>dz</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DXE</code></td><td>德昌西</td><td><code>dechangxi</code></td><td><code>dcx</code></td><td>西昌</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>DXG</code></td><td>东乡</td><td><code>dongxiang</code></td><td><code>dx</code></td><td>抚州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>DXM</code></td><td>甸心</td><td><code>dianxin</code></td><td><code>dx</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>DXN</code></td><td>当阳西</td><td><code>dangyangxi</code></td><td><code>dyx</code></td><td>当阳</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>DXP</code></td><td>定州</td><td><code>dingzhou</code></td><td><code>dz</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>DXT</code></td><td>德惠西</td><td><code>dehuixi</code></td><td><code>dhx</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>DXV</code></td><td>定襄</td><td><code>dingxiang</code></td><td><code>dx</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DXX</code></td><td>大兴</td><td><code>daxing</code></td><td><code>dx</code></td><td>齐齐哈尔</td><td>北京市</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>DYC</code></td><td>东胜西</td><td><code>dongshengxi</code></td><td><code>dsx</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>DYG</code></td><td>大余</td><td><code>dayu</code></td><td><code>dy</code></td><td>赣州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>DYH</code></td><td>丹阳</td><td><code>danyang</code></td><td><code>dy</code></td><td>镇江</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>DYJ</code></td><td>定边</td><td><code>dingbian</code></td><td><code>db</code></td><td>榆林</td><td>陕西省</td><td>兰州铁路局</td></tr>
    <tr><td><code>DYN</code></td><td>当阳</td><td><code>dangyang</code></td><td><code>dy</code></td><td>宜昌</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>DYV</code></td><td>大营</td><td><code>daying</code></td><td><code>dy</code></td><td>忻州</td><td>北京市</td><td>太原铁路局</td></tr>
    <tr><td><code>DYW</code></td><td>德阳</td><td><code>deyang</code></td><td><code>dy</code></td><td>德阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>DYX</code></td><td>大雁</td><td><code>dayan</code></td><td><code>dy</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>DYZ</code></td><td>大元</td><td><code>dayuan</code></td><td><code>dy</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>DZP</code></td><td>德州</td><td><code>dezhou</code></td><td><code>dz</code></td><td>德州</td><td>山东省</td><td>北京铁路局</td></tr>
    <tr><td><code>DZV</code></td><td>东庄</td><td><code>dongzhuang</code></td><td><code>dz</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>DZX</code></td><td>大庆</td><td><code>daqing</code></td><td><code>dq</code></td><td>大庆</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>DZY</code></td><td>大竹园</td><td><code>dazhuyuan</code></td><td><code>dzy</code></td><td>安康</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>DZZ</code></td><td>大王滩</td><td><code>dawangtan</code></td><td><code>dwt</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>EAF</code></td><td>襄垣东</td><td><code>xiangyuandong</code></td><td><code>xyd</code></td><td>长治</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>EAH</code></td><td>嘉善南</td><td><code>jiashannan</code></td><td><code>jsn</code></td><td>嘉兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>EAM</code></td><td>新安</td><td><code>xinan</code></td><td><code>xa</code></td><td>曲靖</td><td>河南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>EAQ</code></td><td>小榄</td><td><code>xiaolan</code></td><td><code>xl</code></td><td>中山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EAV</code></td><td>隰县</td><td><code>xixian</code></td><td><code>xx</code></td><td>临汾</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>EAY</code></td><td>西安北</td><td><code>xianbei</code></td><td><code>xab</code></td><td>西安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>EBC</code></td><td>兴和北</td><td><code>xinghebei</code></td><td><code>xhb</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>EBF</code></td><td>许昌北</td><td><code>xuchangbei</code></td><td><code>xcb</code></td><td>许昌</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>EBP</code></td><td>下板城</td><td><code>xiabancheng</code></td><td><code>xbc</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>EBV</code></td><td>蔡家崖</td><td><code>caijiaya</code></td><td><code>cjy</code></td><td>吕梁</td><td>浙江省</td><td>太原铁路局</td></tr>
    <tr><td><code>EBY</code></td><td>咸阳北</td><td><code>xianyangbei</code></td><td><code>xyb</code></td><td>咸阳</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>ECH</code></td><td>宣城</td><td><code>xuancheng</code></td><td><code>xc</code></td><td>宣城</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>ECN</code></td><td>鄂州</td><td><code>ezhou</code></td><td><code>ez</code></td><td>鄂州</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ECW</code></td><td>西昌</td><td><code>xichang</code></td><td><code>xc</code></td><td>西昌</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>EDE</code></td><td>宜宾东</td><td><code>yibindong</code></td><td><code>ybd</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>EDM</code></td><td>小中甸</td><td><code>xiaozhongdian</code></td><td><code>xzd</code></td><td>香格里拉</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>EDP</code></td><td>邢台东</td><td><code>xingtaidong</code></td><td><code>xtd</code></td><td>邢台</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>EDQ</code></td><td>湘潭北</td><td><code>xiangtanbei</code></td><td><code>xtb</code></td><td>湘潭</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EDW</code></td><td>喜德</td><td><code>xide</code></td><td><code>xd</code></td><td>西昌</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>EEC</code></td><td>鄂尔多斯</td><td><code>eerduosi</code></td><td><code>eeds</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>EEP</code></td><td>斜河涧</td><td><code>xiehejian</code></td><td><code>xhj</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>EEQ</code></td><td>信宜</td><td><code>xinyi</code></td><td><code>xy</code></td><td>茂名</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EFG</code></td><td>信丰</td><td><code>xinfeng</code></td><td><code>xf</code></td><td>赣州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>EFN</code></td><td>鄂州东</td><td><code>ezhoudong</code></td><td><code>ezd</code></td><td>鄂州</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>EFQ</code></td><td>新会</td><td><code>xinhui</code></td><td><code>xh</code></td><td>江门</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EFW</code></td><td>长寿</td><td><code>changshou</code></td><td><code>cs</code></td><td>长寿</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>EGF</code></td><td>新乡东</td><td><code>xinxiangdong</code></td><td><code>xxd</code></td><td>新乡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>EGG</code></td><td>新干</td><td><code>xingan</code></td><td><code>xg</code></td><td>吉安</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>EGH</code></td><td>金山北</td><td><code>jinshanbei</code></td><td><code>jsb</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>EGQ</code></td><td>西平西</td><td><code>xipingxi</code></td><td><code>xpx</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>EGY</code></td><td>西安西</td><td><code>xianxi</code></td><td><code>xax</code></td><td>西安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>EHF</code></td><td>西华</td><td><code>xihua</code></td><td><code>xh</code></td><td>周口</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>EHQ</code></td><td>新化</td><td><code>xinhua</code></td><td><code>xh</code></td><td>娄底</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EIF</code></td><td>襄垣</td><td><code>xiangyuan</code></td><td><code>xy</code></td><td>长治</td><td>山西省</td><td>郑州铁路局</td></tr>
    <tr><td><code>EIP</code></td><td>下台子</td><td><code>xiataizi</code></td><td><code>xtz</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>EJC</code></td><td>额济纳</td><td><code>ejina</code></td><td><code>ejn</code></td><td>阿拉善</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>EJG</code></td><td>峡江</td><td><code>xiajiang</code></td><td><code>xj</code></td><td>吉安</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>EJH</code></td><td>夏邑县</td><td><code>xiayixian</code></td><td><code>xyx</code></td><td>商丘</td><td>河南省</td><td>上海铁路局</td></tr>
    <tr><td><code>EJM</code></td><td>小得江</td><td><code>xiaodejiang</code></td><td><code>xdj</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>EJQ</code></td><td>新化南</td><td><code>xinhuanan</code></td><td><code>xhn</code></td><td>娄底</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EKB</code></td><td>兴凯</td><td><code>xingkai</code></td><td><code>xk</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>EKM</code></td><td>西街口</td><td><code>xijiekou</code></td><td><code>xjk</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>EKN</code></td><td>襄阳东</td><td><code>xiangyangdong</code></td><td><code>xyd</code></td><td>襄阳</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>EKY</code></td><td>小河镇</td><td><code>xiaohezhen</code></td><td><code>xhz</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ELA</code></td><td>二龙山屯</td><td><code>erlongshantun</code></td><td><code>elst</code></td><td>黑河</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>ELP</code></td><td>新乐</td><td><code>xinle</code></td><td><code>xl</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>EMN</code></td><td>兴山</td><td><code>xingshan</code></td><td><code>xs</code></td><td>宜昌</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>EMQ</code></td><td>溆浦南</td><td><code>xupunan</code></td><td><code>xpn</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EMR</code></td><td>额敏</td><td><code>emin</code></td><td><code>em</code></td><td>塔城</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>EMW</code></td><td>峨眉</td><td><code>emei</code></td><td><code>em</code></td><td>乐山</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>ENE</code></td><td>峨边南</td><td><code>ebiannan</code></td><td><code>ebn</code></td><td>乐山</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>ENF</code></td><td>新乡南</td><td><code>xinxiangnan</code></td><td><code>xxn</code></td><td>新乡</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ENH</code></td><td>合肥南</td><td><code>hefeinan</code></td><td><code>hfn</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>ENM</code></td><td>西双版纳</td><td><code>xishuangbanna</code></td><td><code>xsbn</code></td><td>景洪</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ENN</code></td><td>息县</td><td><code>xixian</code></td><td><code>xx</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ENP</code></td><td>辛集</td><td><code>xinji</code></td><td><code>xj</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ENQ</code></td><td>兴宁</td><td><code>xingning</code></td><td><code>xn</code></td><td>梅州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EOH</code></td><td>萧县</td><td><code>xiaoxian</code></td><td><code>xx</code></td><td>宿州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>EPD</code></td><td>新窝铺</td><td><code>xinwopu</code></td><td><code>xwp</code></td><td>赤峰</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>EPH</code></td><td>嘉兴南</td><td><code>jiaxingnan</code></td><td><code>jxn</code></td><td>嘉兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>EPQ</code></td><td>溆浦</td><td><code>xupu</code></td><td><code>xp</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ERN</code></td><td>项城</td><td><code>xiangcheng</code></td><td><code>xc</code></td><td>周口</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ERP</code></td><td>新杖子</td><td><code>xinzhangzi</code></td><td><code>xzz</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ESH</code></td><td>常州北</td><td><code>changzhoubei</code></td><td><code>czb</code></td><td>常州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>ESN</code></td><td>恩施</td><td><code>enshi</code></td><td><code>es</code></td><td>恩施</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ESP</code></td><td>小寺沟</td><td><code>xiaosigou</code></td><td><code>xsg</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ESR</code></td><td>昆玉</td><td><code>kunyu</code></td><td><code>ky</code></td><td>和田</td><td>海南省</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>ETW</code></td><td>秀山</td><td><code>xiushan</code></td><td><code>xs</code></td><td>秀山</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>EUG</code></td><td>兴国</td><td><code>xingguo</code></td><td><code>xg</code></td><td>赣州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>EUH</code></td><td>海宁西</td><td><code>hainingxi</code></td><td><code>hnx</code></td><td>嘉兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>EUM</code></td><td>香格里拉</td><td><code>xianggelila</code></td><td><code>xgll</code></td><td>香格里拉</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>EVH</code></td><td>临平南</td><td><code>linpingnan</code></td><td><code>lpn</code></td><td>杭州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>EVM</code></td><td>峨山</td><td><code>eshan</code></td><td><code>es</code></td><td>峨山</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>EWH</code></td><td>定远</td><td><code>dingyuan</code></td><td><code>dy</code></td><td>滁州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>EWQ</code></td><td>新晃西</td><td><code>xinhuangxi</code></td><td><code>xhx</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>EWW</code></td><td>新都东</td><td><code>xindudong</code></td><td><code>xdd</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>EXF</code></td><td>修武西</td><td><code>xiuwuxi</code></td><td><code>xwx</code></td><td>焦作</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>EXH</code></td><td>丹阳北</td><td><code>danyangbei</code></td><td><code>dyb</code></td><td>镇江</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>EXP</code></td><td>兴隆县</td><td><code>xinglongxian</code></td><td><code>xlx</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>EYB</code></td><td>新友谊</td><td><code>xinyouyi</code></td><td><code>xyy</code></td><td>双鸭山</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>EZF</code></td><td>新郑机场</td><td><code>xinzhengjichang</code></td><td><code>xzjc</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>FAH</code></td><td>肥西</td><td><code>feixi</code></td><td><code>fx</code></td><td>合肥</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>FAQ</code></td><td>怀集</td><td><code>huaiji</code></td><td><code>hj</code></td><td>肇庆</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FAS</code></td><td>福安</td><td><code>fuan</code></td><td><code>fa</code></td><td>宁德</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>FAV</code></td><td>汾阳</td><td><code>fenyang</code></td><td><code>fy</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>FAW</code></td><td>复盛</td><td><code>fusheng</code></td><td><code>fs</code></td><td>重庆</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>FBG</code></td><td>抚州北</td><td><code>fuzhoubei</code></td><td><code>fzb</code></td><td>抚州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FBH</code></td><td>霍邱</td><td><code>huoqiu</code></td><td><code>hq</code></td><td>六安</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>FBK</code></td><td>费县北</td><td><code>feixianbei</code></td><td><code>fxb</code></td><td>临沂</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>FBM</code></td><td>富源北</td><td><code>fuyuanbei</code></td><td><code>fyb</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>FBQ</code></td><td>广宁</td><td><code>guangning</code></td><td><code>gn</code></td><td>肇庆</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>FBT</code></td><td>扶余北</td><td><code>fuyubei</code></td><td><code>fyb</code></td><td>松原</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>FBY</code></td><td>富平南</td><td><code>fupingnan</code></td><td><code>fpn</code></td><td>渭南</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FBZ</code></td><td>防城港北</td><td><code>fangchenggangbei</code></td><td><code>fcgb</code></td><td>防城港</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>FCA</code></td><td>凤凰古城</td><td><code>fenghuanggucheng</code></td><td><code>fhgc</code></td><td>吉首</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>FCG</code></td><td>丰城</td><td><code>fengcheng</code></td><td><code>fc</code></td><td>宜春</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>FCP</code></td><td>滨海北</td><td><code>binhaibei</code></td><td><code>bhb</code></td><td>天津</td><td>江苏省</td><td>北京铁路局</td></tr>
    <tr><td><code>FCQ</code></td><td>肇庆东</td><td><code>zhaoqingdong</code></td><td><code>zqd</code></td><td>肇庆</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FDA</code></td><td>丰顺东</td><td><code>fengshundong</code></td><td><code>fsd</code></td><td>梅州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>FDG</code></td><td>抚州东</td><td><code>fuzhoudong</code></td><td><code>fzd</code></td><td>抚州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>FDT</code></td><td>凤城东</td><td><code>fengchengdong</code></td><td><code>fcd</code></td><td>丹东</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>FDU</code></td><td>阜宁东</td><td><code>funingdong</code></td><td><code>fnd</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>FDY</code></td><td>富县东</td><td><code>fuxiandong</code></td><td><code>fxd</code></td><td>延安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FDZ</code></td><td>富川</td><td><code>fuchuan</code></td><td><code>fc</code></td><td>贺州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>FEA</code></td><td>飞霞</td><td><code>feixia</code></td><td><code>fx</code></td><td>清远</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>FEM</code></td><td>发耳</td><td><code>faer</code></td><td><code>fe</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>FEP</code></td><td>白沟</td><td><code>baigou</code></td><td><code>bg</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>FES</code></td><td>福鼎</td><td><code>fuding</code></td><td><code>fd</code></td><td>宁德</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>FET</code></td><td>抚顺</td><td><code>fushun</code></td><td><code>fs</code></td><td>抚顺</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>FEV</code></td><td>汾河</td><td><code>fenhe</code></td><td><code>fh</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>FEW</code></td><td>涪陵北</td><td><code>fulingbei</code></td><td><code>flb</code></td><td>涪陵</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>FEY</code></td><td>富县</td><td><code>fuxian</code></td><td><code>fx</code></td><td>延安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>FFC</code></td><td>丰镇北</td><td><code>fengzhenbei</code></td><td><code>fzb</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>FFQ</code></td><td>谷山</td><td><code>gushan</code></td><td><code>gs</code></td><td>长沙</td><td>山东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FGF</code></td><td>扶沟南</td><td><code>fugounan</code></td><td><code>fgn</code></td><td>周口</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>FGP</code></td><td>雁栖湖</td><td><code>yanqihu</code></td><td><code>yqh</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>FGQ</code></td><td>八方山</td><td><code>bafangshan</code></td><td><code>bfs</code></td><td>长沙</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>FHA</code></td><td>福海西</td><td><code>fuhaixi</code></td><td><code>fhx</code></td><td>深圳</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>FHH</code></td><td>奉化</td><td><code>fenghua</code></td><td><code>fh</code></td><td>宁波</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>FHP</code></td><td>滨海西</td><td><code>binhaixi</code></td><td><code>bhx</code></td><td>天津</td><td>江苏省</td><td>北京铁路局</td></tr>
    <tr><td><code>FHR</code></td><td>福海</td><td><code>fuhai</code></td><td><code>fh</code></td><td>阿勒泰</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>FHT</code></td><td>凤凰城</td><td><code>fenghuangcheng</code></td><td><code>fhc</code></td><td>丹东</td><td>湖南省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>FHW</code></td><td>百宜</td><td><code>baiyi</code></td><td><code>by</code></td><td>贵阳</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>FHX</code></td><td>富海</td><td><code>fuhai</code></td><td><code>fh</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>FIB</code></td><td>富锦</td><td><code>fujin</code></td><td><code>fj</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>FIG</code></td><td>丰城东</td><td><code>fengchengdong</code></td><td><code>fcd</code></td><td>宜春</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FIH</code></td><td>肥东</td><td><code>feidong</code></td><td><code>fd</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>FIQ</code></td><td>邵东</td><td><code>shaodong</code></td><td><code>sd</code></td><td>邵阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FIW</code></td><td>南江</td><td><code>nanjiang</code></td><td><code>nj</code></td><td>贵阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>FJE</code></td><td>奉节</td><td><code>fengjie</code></td><td><code>fj</code></td><td>奉节</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>FJQ</code></td><td>凤凰机场</td><td><code>fenghuangjichang</code></td><td><code>fhjc</code></td><td>三亚</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>FKP</code></td><td>福山口</td><td><code>fushankou</code></td><td><code>fsk</code></td><td>保定</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>FKQ</code></td><td>观沙岭</td><td><code>guanshaling</code></td><td><code>gsl</code></td><td>长沙</td><td>西藏自治区</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FLA</code></td><td>佛塱</td><td><code>folang</code></td><td><code>fl</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>FLJ</code></td><td>福利区</td><td><code>fuliqu</code></td><td><code>flq</code></td><td>兰州</td><td>广西壮族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>FLN</code></td><td>枫林</td><td><code>fenglin</code></td><td><code>fl</code></td><td>黄石</td><td>湖南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>FLQ</code></td><td>开福寺</td><td><code>kaifusi</code></td><td><code>kfs</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FLV</code></td><td>风陵渡</td><td><code>fenglingdu</code></td><td><code>fld</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>FLW</code></td><td>涪陵</td><td><code>fuling</code></td><td><code>fl</code></td><td>涪陵</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>FMC</code></td><td>巴彦淖尔</td><td><code>bayannaoer</code></td><td><code>byne</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>FMH</code></td><td>沭阳</td><td><code>shuyang</code></td><td><code>sy</code></td><td>宿迁</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>FMQ</code></td><td>树木岭</td><td><code>shumuling</code></td><td><code>sml</code></td><td>长沙</td><td>广西壮族自治区</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FMW</code></td><td>贵定北</td><td><code>guidingbei</code></td><td><code>gdb</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>FNB</code></td><td>方正</td><td><code>fangzheng</code></td><td><code>fz</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>FNF</code></td><td>方城</td><td><code>fangcheng</code></td><td><code>fc</code></td><td>南阳</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>FNG</code></td><td>丰城南</td><td><code>fengchengnan</code></td><td><code>fcn</code></td><td>宜春</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>FNH</code></td><td>阜南</td><td><code>funan</code></td><td><code>fn</code></td><td>阜阳</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>FNM</code></td><td>富宁</td><td><code>funing</code></td><td><code>fn</code></td><td>文山</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>FNP</code></td><td>抚宁</td><td><code>funing</code></td><td><code>fn</code></td><td>秦皇岛</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>FNQ</code></td><td>香樟路</td><td><code>xiangzhanglu</code></td><td><code>xzl</code></td><td>长沙</td><td>湖北省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FNU</code></td><td>阜宁南</td><td><code>funingnan</code></td><td><code>fnn</code></td><td>盐城</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>FNZ</code></td><td>扶绥南</td><td><code>fusuinan</code></td><td><code>fsn</code></td><td>崇左</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>FOP</code></td><td>霸州西</td><td><code>bazhouxi</code></td><td><code>bzx</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>FOQ</code></td><td>佛山西</td><td><code>foshanxi</code></td><td><code>fsx</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FOT</code></td><td>阜新</td><td><code>fuxin</code></td><td><code>fx</code></td><td>阜新</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>FOV</code></td><td>浮山</td><td><code>fushan</code></td><td><code>fs</code></td><td>临汾</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FPC</code></td><td>白彦花西</td><td><code>baiyanhuaxi</code></td><td><code>byhx</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>FPQ</code></td><td>常平南</td><td><code>changpingnan</code></td><td><code>cpn</code></td><td>东莞</td><td>广西壮族自治区</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FPY</code></td><td>富平</td><td><code>fuping</code></td><td><code>fp</code></td><td>富平</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>FQE</code></td><td>法启</td><td><code>faqi</code></td><td><code>fq</code></td><td>毕节</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>FQQ</code></td><td>常平东</td><td><code>changpingdong</code></td><td><code>cpd</code></td><td>东莞</td><td>河南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FQS</code></td><td>福清</td><td><code>fuqing</code></td><td><code>fq</code></td><td>福州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>FQW</code></td><td>大足南</td><td><code>dazunan</code></td><td><code>dzn</code></td><td>大足</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>FRA</code></td><td>芙蓉镇</td><td><code>furongzhen</code></td><td><code>frz</code></td><td>吉首</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>FRX</code></td><td>富拉尔基</td><td><code>fulaerji</code></td><td><code>flej</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>FSE</code></td><td>富顺</td><td><code>fushun</code></td><td><code>fs</code></td><td>自贡</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>FSJ</code></td><td>丰水村</td><td><code>fengshuicun</code></td><td><code>fsc</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>FSL</code></td><td>抚松</td><td><code>fusong</code></td><td><code>fs</code></td><td>白山</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>FSQ</code></td><td>佛山</td><td><code>foshan</code></td><td><code>fs</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FSV</code></td><td>繁峙</td><td><code>fanshi</code></td><td><code>fs</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>FSY</code></td><td>富县北</td><td><code>fuxianbei</code></td><td><code>fxb</code></td><td>延安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FSZ</code></td><td>扶绥</td><td><code>fusui</code></td><td><code>fs</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>FTB</code></td><td>福利屯</td><td><code>fulitun</code></td><td><code>flt</code></td><td>双鸭山</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>FTP</code></td><td>北京丰台</td><td><code>beijingfengtai</code></td><td><code>bjft</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>FTQ</code></td><td>海头</td><td><code>haitou</code></td><td><code>ht</code></td><td>儋州</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>FTU</code></td><td>凤台南</td><td><code>fengtainan</code></td><td><code>ftn</code></td><td>淮南</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>FTX</code></td><td>冯屯</td><td><code>fengtun</code></td><td><code>ft</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>FUH</code></td><td>凤阳</td><td><code>fengyang</code></td><td><code>fy</code></td><td>凤阳</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>FUK</code></td><td>福山</td><td><code>fushan</code></td><td><code>fs</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>FUP</code></td><td>唐山北</td><td><code>tangshanbei</code></td><td><code>tsb</code></td><td>唐山</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>FUQ</code></td><td>丰顺</td><td><code>fengshun</code></td><td><code>fs</code></td><td>梅州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FUU</code></td><td>富阳西</td><td><code>fuyangxi</code></td><td><code>fyx</code></td><td>杭州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>FUV</code></td><td>府谷</td><td><code>fugu</code></td><td><code>fg</code></td><td>榆林</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FUW</code></td><td>丰都</td><td><code>fengdu</code></td><td><code>fd</code></td><td>丰都</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>FUY</code></td><td>佛坪</td><td><code>foping</code></td><td><code>fp</code></td><td>汉中</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FVG</code></td><td>浮梁东</td><td><code>fuliangdong</code></td><td><code>fld</code></td><td>景德镇</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>FVH</code></td><td>长临河</td><td><code>changlinhe</code></td><td><code>clh</code></td><td>合肥</td><td>内蒙古自治区</td><td>上海铁路局</td></tr>
    <tr><td><code>FVQ</code></td><td>湘府路</td><td><code>xiangfulu</code></td><td><code>xfl</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FVS</code></td><td>福清西</td><td><code>fuqingxi</code></td><td><code>fqx</code></td><td>福州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>FVW</code></td><td>龙洞堡</td><td><code>longdongbao</code></td><td><code>ldb</code></td><td>贵阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>FWH</code></td><td>栟茶</td><td><code>bencha</code></td><td><code>bc</code></td><td>南通</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>FWP</code></td><td>白洋淀</td><td><code>baiyangdian</code></td><td><code>byd</code></td><td>保定</td><td>湖北省</td><td>北京铁路局</td></tr>
    <tr><td><code>FWQ</code></td><td>洞井</td><td><code>dongjing</code></td><td><code>dj</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FXD</code></td><td>阜新南</td><td><code>fuxinnan</code></td><td><code>fxn</code></td><td>阜新</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>FXK</code></td><td>费县</td><td><code>feixian</code></td><td><code>fx</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>FXU</code></td><td>阜阳西</td><td><code>fuyangxi</code></td><td><code>fyx</code></td><td>阜阳</td><td>安徽省</td><td>武汉铁路局</td></tr>
    <tr><td><code>FXY</code></td><td>凤县</td><td><code>fengxian</code></td><td><code>fx</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>FYB</code></td><td>抚远</td><td><code>fuyuan</code></td><td><code>fy</code></td><td>佳木斯</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>FYG</code></td><td>分宜</td><td><code>fenyi</code></td><td><code>fy</code></td><td>新余</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>FYH</code></td><td>阜阳</td><td><code>fuyang</code></td><td><code>fy</code></td><td>阜阳</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>FYM</code></td><td>富源</td><td><code>fuyuan</code></td><td><code>fy</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>FYP</code></td><td>浮图峪</td><td><code>futuyu</code></td><td><code>fty</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>FYR</code></td><td>富蕴</td><td><code>fuyun</code></td><td><code>fyu</code></td><td>阿勒泰</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>FYS</code></td><td>福州南</td><td><code>fuzhounan</code></td><td><code>fzn</code></td><td>福州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>FYT</code></td><td>扶余</td><td><code>fuyu</code></td><td><code>fy</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>FYU</code></td><td>富阳</td><td><code>fuyang</code></td><td><code>fy</code></td><td>杭州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>FYW</code></td><td>资阳北</td><td><code>ziyangbei</code></td><td><code>zyb</code></td><td>资阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>FYX</code></td><td>富裕</td><td><code>fuyu</code></td><td><code>fy</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>FZB</code></td><td>丰乐镇</td><td><code>fenglezhen</code></td><td><code>flz</code></td><td>双鸭山</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>FZC</code></td><td>丰镇</td><td><code>fengzhen</code></td><td><code>fz</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>FZG</code></td><td>抚州</td><td><code>fuzhou</code></td><td><code>fz</code></td><td>抚州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>FZQ</code></td><td>福山镇</td><td><code>fushanzhen</code></td><td><code>fsz</code></td><td>澄迈</td><td>山东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>FZS</code></td><td>福州</td><td><code>fuzhou</code></td><td><code>fz</code></td><td>福州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>FZW</code></td><td>璧山</td><td><code>bishan</code></td><td><code>bs</code></td><td>璧山</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>FZY</code></td><td>凤州</td><td><code>fengzhou</code></td><td><code>fz</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>GAE</code></td><td>贵安</td><td><code>guian</code></td><td><code>ga</code></td><td>贵阳</td><td>广西壮族自治区</td><td>成都铁路局</td></tr>
    <tr><td><code>GAG</code></td><td>共青城</td><td><code>gongqingcheng</code></td><td><code>gqc</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>GAJ</code></td><td>高台南</td><td><code>gaotainan</code></td><td><code>gtn</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>GAK</code></td><td>钢城</td><td><code>gangcheng</code></td><td><code>gc</code></td><td>济南</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GAO</code></td><td>岗嘎</td><td><code>gangga</code></td><td><code>gg</code></td><td>岗嘎</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>GAT</code></td><td>盖州西</td><td><code>gaizhouxi</code></td><td><code>gzx</code></td><td>营口</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GAU</code></td><td>高邮</td><td><code>gaoyou</code></td><td><code>gy</code></td><td>扬州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>GAX</code></td><td>甘河</td><td><code>ganhe</code></td><td><code>gh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>GAY</code></td><td>高滩</td><td><code>gaotan</code></td><td><code>gt</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>GAZ</code></td><td>桂平</td><td><code>guiping</code></td><td><code>gp</code></td><td>贵港</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>GBA</code></td><td>广州白云</td><td><code>guangzhoubaiyun</code></td><td><code>gzby</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GBD</code></td><td>沟帮子</td><td><code>goubangzi</code></td><td><code>gbz</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>GBJ</code></td><td>古浪北</td><td><code>gulangbei</code></td><td><code>glb</code></td><td>武威</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>GBN</code></td><td>谷城北</td><td><code>guchengbei</code></td><td><code>gcb</code></td><td>襄阳</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>GBP</code></td><td>高碑店</td><td><code>gaobeidian</code></td><td><code>gbd</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GBQ</code></td><td>广州北</td><td><code>guangzhoubei</code></td><td><code>gzb</code></td><td>广州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>GBS</code></td><td>古田北</td><td><code>gutianbei</code></td><td><code>gtb</code></td><td>宁德</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>GBT</code></td><td>公主岭南</td><td><code>gongzhulingnan</code></td><td><code>gzln</code></td><td>长春</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>GBZ</code></td><td>桂林北</td><td><code>guilinbei</code></td><td><code>glb</code></td><td>桂林</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>GCA</code></td><td>广州长隆</td><td><code>guangzhouchanglong</code></td><td><code>gzcl</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GCE</code></td><td>高川</td><td><code>gaochuan</code></td><td><code>gc</code></td><td>绵阳</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>GCG</code></td><td>高安</td><td><code>gaoan</code></td><td><code>ga</code></td><td>宜春</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>GCN</code></td><td>谷城</td><td><code>gucheng</code></td><td><code>gc</code></td><td>襄阳</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>GCQ</code></td><td>广州大学城</td><td><code>guangzhoudaxuecheng</code></td><td><code>gzdxc</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GCT</code></td><td>西柳</td><td><code>xiliu</code></td><td><code>xl</code></td><td>鞍山</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GCU</code></td><td>观音机场</td><td><code>guanyinjichang</code></td><td><code>gyjc</code></td><td>徐州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>GCV</code></td><td>高村</td><td><code>gaocun</code></td><td><code>gc</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>GCZ</code></td><td>恭城</td><td><code>gongcheng</code></td><td><code>gc</code></td><td>桂林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>GDE</code></td><td>赶水东</td><td><code>ganshuidong</code></td><td><code>gsd</code></td><td>綦江</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>GDJ</code></td><td>甘草店</td><td><code>gancaodian</code></td><td><code>gcd</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>GDN</code></td><td>孝感东</td><td><code>xiaogandong</code></td><td><code>xgd</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>GDV</code></td><td>古东</td><td><code>gudong</code></td><td><code>gd</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>GEH</code></td><td>固镇</td><td><code>guzhen</code></td><td><code>gz</code></td><td>蚌埠</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>GEJ</code></td><td>皋兰</td><td><code>gaolan</code></td><td><code>gl</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>GEM</code></td><td>革居</td><td><code>geju</code></td><td><code>gj</code></td><td>兴义</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>GEP</code></td><td>藁城</td><td><code>gaocheng</code></td><td><code>gc</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GEU</code></td><td>高邮北</td><td><code>gaoyoubei</code></td><td><code>gyb</code></td><td>扬州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>GEX</code></td><td>根河</td><td><code>genhe</code></td><td><code>gh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>GEY</code></td><td>甘泉北</td><td><code>ganquanbei</code></td><td><code>gqb</code></td><td>延安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>GEZ</code></td><td>桂林西</td><td><code>guilinxi</code></td><td><code>glx</code></td><td>桂林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>GFP</code></td><td>固安</td><td><code>guan</code></td><td><code>ga</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GGJ</code></td><td>甘谷</td><td><code>gangu</code></td><td><code>gg</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>GGN</code></td><td>高坪</td><td><code>gaoping</code></td><td><code>gp</code></td><td>恩施</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>GGO</code></td><td>贡嘎</td><td><code>gongga</code></td><td><code>gg</code></td><td>贡嘎</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>GGQ</code></td><td>广州东</td><td><code>guangzhoudong</code></td><td><code>gzd</code></td><td>广州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>GGT</code></td><td>葛根庙</td><td><code>gegenmiao</code></td><td><code>ggm</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GGY</code></td><td>高陵</td><td><code>gaoling</code></td><td><code>gl</code></td><td>西安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>GGZ</code></td><td>贵港</td><td><code>guigang</code></td><td><code>gg</code></td><td>贵港</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>GHP</code></td><td>冠县</td><td><code>guanxian</code></td><td><code>gx</code></td><td>聊城</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GIG</code></td><td>赣县北</td><td><code>ganxianbei</code></td><td><code>gxb</code></td><td>赣州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>GIP</code></td><td>高邑</td><td><code>gaoyi</code></td><td><code>gy</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GIU</code></td><td>灌南</td><td><code>guannan</code></td><td><code>gn</code></td><td>连云港</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>GIW</code></td><td>贵阳</td><td><code>guiyang</code></td><td><code>gy</code></td><td>贵阳</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>GJV</code></td><td>古交</td><td><code>gujiao</code></td><td><code>gj</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>GKP</code></td><td>古北口</td><td><code>gubeikou</code></td><td><code>gbk</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>GKT</code></td><td>孤家子</td><td><code>gujiazi</code></td><td><code>gjz</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GLA</code></td><td>广州莲花山</td><td><code>guangzhoulianhuashan</code></td><td><code>gzlhs</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GLB</code></td><td>高楞</td><td><code>gaoleng</code></td><td><code>gl</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>GLE</code></td><td>关岭</td><td><code>guanling</code></td><td><code>gl</code></td><td>安顺</td><td>云南省</td><td>成都铁路局</td></tr>
    <tr><td><code>GLF</code></td><td>关林</td><td><code>guanlin</code></td><td><code>gl</code></td><td>洛阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>GLJ</code></td><td>古浪</td><td><code>gulang</code></td><td><code>gl</code></td><td>武威</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>GLP</code></td><td>郭磊庄</td><td><code>guoleizhuang</code></td><td><code>glz</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GLT</code></td><td>公主岭</td><td><code>gongzhuling</code></td><td><code>gzl</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GLZ</code></td><td>桂林</td><td><code>guilin</code></td><td><code>gl</code></td><td>桂林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>GMC</code></td><td>公庙子</td><td><code>gongmiaozi</code></td><td><code>gmz</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>GMH</code></td><td>灵璧</td><td><code>lingbi</code></td><td><code>lb</code></td><td>宿州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>GMK</code></td><td>高密</td><td><code>gaomi</code></td><td><code>gm</code></td><td>潍坊</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>GMP</code></td><td>高碑店东</td><td><code>gaobeidiandong</code></td><td><code>gbdd</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GNE</code></td><td>甘洛南</td><td><code>ganluonan</code></td><td><code>gln</code></td><td>西昌</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>GNJ</code></td><td>干塘</td><td><code>gantang</code></td><td><code>gt</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>GNM</code></td><td>广南卫</td><td><code>guangnanwei</code></td><td><code>gnw</code></td><td>昆明</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>GNN</code></td><td>葛店南</td><td><code>gediannan</code></td><td><code>gdn</code></td><td>鄂州</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>GNP</code></td><td>高邑西</td><td><code>gaoyixi</code></td><td><code>gyx</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GNQ</code></td><td>古镇</td><td><code>guzhen</code></td><td><code>gz</code></td><td>中山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>GNT</code></td><td>广宁寺南</td><td><code>guangningsinan</code></td><td><code>gnn</code></td><td>大连</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>GNU</code></td><td>广德南</td><td><code>guangdenan</code></td><td><code>gdn</code></td><td>宣城</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>GOE</code></td><td>古路</td><td><code>gulu</code></td><td><code>gl</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>GOG</code></td><td>赣州西</td><td><code>ganzhouxi</code></td><td><code>gzx</code></td><td>赣州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>GOS</code></td><td>漳州东</td><td><code>zhangzhoudong</code></td><td><code>zzd</code></td><td>漳州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>GOT</code></td><td>官字井</td><td><code>guanzijing</code></td><td><code>gzj</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GOU</code></td><td>灌云</td><td><code>guanyun</code></td><td><code>gy</code></td><td>连云港</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>GPF</code></td><td>高平</td><td><code>gaoping</code></td><td><code>gp</code></td><td>晋城</td><td>山西省</td><td>郑州铁路局</td></tr>
    <tr><td><code>GPH</code></td><td>泗县</td><td><code>sixian</code></td><td><code>sx</code></td><td>宿州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>GPM</code></td><td>广通北</td><td><code>guangtongbei</code></td><td><code>gtb</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>GPP</code></td><td>广平</td><td><code>guangping</code></td><td><code>gp</code></td><td>邯郸</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>GPS</code></td><td>冠豸山</td><td><code>guanzhaishan</code></td><td><code>gzs</code></td><td>龙岩</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>GQA</code></td><td>官桥北</td><td><code>guanqiaobei</code></td><td><code>gqb</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GQD</code></td><td>甘旗卡</td><td><code>ganqika</code></td><td><code>gqk</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>GQH</code></td><td>泗洪</td><td><code>sihong</code></td><td><code>sh</code></td><td>宿迁</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>GQP</code></td><td>固安东</td><td><code>guandong</code></td><td><code>gad</code></td><td>廊坊</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>GQT</code></td><td>广宁寺</td><td><code>guangningsi</code></td><td><code>gns</code></td><td>大连</td><td>广东省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GQY</code></td><td>甘泉</td><td><code>ganquan</code></td><td><code>gq</code></td><td>延安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>GRH</code></td><td>广德</td><td><code>guangde</code></td><td><code>gd</code></td><td>宣城</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>GRO</code></td><td>格尔木</td><td><code>geermu</code></td><td><code>gem</code></td><td>格尔木</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>GRX</code></td><td>古莲</td><td><code>gulian</code></td><td><code>gl</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>GSN</code></td><td>广水</td><td><code>guangshui</code></td><td><code>gs</code></td><td>随州</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>GSP</code></td><td>孤山口</td><td><code>gushankou</code></td><td><code>gsk</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>GSQ</code></td><td>高州</td><td><code>gaozhou</code></td><td><code>gz</code></td><td>茂名</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>GSS</code></td><td>冠豸山南</td><td><code>guanzhaishannan</code></td><td><code>gzn</code></td><td>龙岩</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>GST</code></td><td>灌水</td><td><code>guanshui</code></td><td><code>gs</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GTH</code></td><td>洋河</td><td><code>yanghe</code></td><td><code>yh</code></td><td>宿迁</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>GTJ</code></td><td>高台</td><td><code>gaotai</code></td><td><code>gt</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>GTP</code></td><td>官厅</td><td><code>guanting</code></td><td><code>gt</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GTS</code></td><td>古田</td><td><code>gutian</code></td><td><code>gt</code></td><td>宁德</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>GTW</code></td><td>贵定</td><td><code>guiding</code></td><td><code>gd</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>GUH</code></td><td>巢湖东</td><td><code>chaohudong</code></td><td><code>chd</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>GUJ</code></td><td>固原</td><td><code>guyuan</code></td><td><code>gy</code></td><td>固原</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>GUN</code></td><td>光山</td><td><code>guangshan</code></td><td><code>gs</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>GUP</code></td><td>藁城南</td><td><code>gaochengnan</code></td><td><code>gcn</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>GUU</code></td><td>古城东</td><td><code>guchengdong</code></td><td><code>gcd</code></td><td>亳州</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>GVF</code></td><td>高平东</td><td><code>gaopingdong</code></td><td><code>gpd</code></td><td>晋城</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>GVK</code></td><td>高密北</td><td><code>gaomibei</code></td><td><code>gmb</code></td><td>潍坊</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>GVM</code></td><td>橄榄坝</td><td><code>ganlanba</code></td><td><code>glb</code></td><td>景洪</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>GVP</code></td><td>官高</td><td><code>guangao</code></td><td><code>gg</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>GVW</code></td><td>广汉北</td><td><code>guanghanbei</code></td><td><code>ghb</code></td><td>德阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>GXA</code></td><td>古丈西</td><td><code>guzhangxi</code></td><td><code>gzx</code></td><td>吉首</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>GXF</code></td><td>巩义</td><td><code>gongyi</code></td><td><code>gy</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>GXG</code></td><td>贵溪</td><td><code>guixi</code></td><td><code>gx</code></td><td>鹰潭</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>GXM</code></td><td>广南县</td><td><code>guangnanxian</code></td><td><code>gnx</code></td><td>文山</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>GXN</code></td><td>固始</td><td><code>gushi</code></td><td><code>gs</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>GXQ</code></td><td>广州西</td><td><code>guangzhouxi</code></td><td><code>gzx</code></td><td>广州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>GXT</code></td><td>盖州</td><td><code>gaizhou</code></td><td><code>gz</code></td><td>营口</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>GYD</code></td><td>公营子</td><td><code>gongyingzi</code></td><td><code>gyz</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>GYF</code></td><td>巩义南</td><td><code>gongyinan</code></td><td><code>gyn</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>GYH</code></td><td>涡阳</td><td><code>guoyang</code></td><td><code>gy</code></td><td>亳州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>GYU</code></td><td>赣榆</td><td><code>ganyu</code></td><td><code>gy</code></td><td>连云港</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>GYW</code></td><td>广元</td><td><code>guangyuan</code></td><td><code>gy</code></td><td>广元</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>GZB</code></td><td>古城镇</td><td><code>guchengzhen</code></td><td><code>gcz</code></td><td>牡丹江</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>GZE</code></td><td>果珠</td><td><code>guozhu</code></td><td><code>gz</code></td><td>昭通</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>GZG</code></td><td>赣州</td><td><code>ganzhou</code></td><td><code>gz</code></td><td>赣州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>GZJ</code></td><td>瓜州</td><td><code>guazhou</code></td><td><code>gz</code></td><td>酒泉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>GZK</code></td><td>芝罘</td><td><code>zhifu</code></td><td><code>zf</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GZQ</code></td><td>广州</td><td><code>guangzhou</code></td><td><code>gz</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>GZS</code></td><td>光泽</td><td><code>guangze</code></td><td><code>gz</code></td><td>南平</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>GZT</code></td><td>大连西</td><td><code>dalianxi</code></td><td><code>dlx</code></td><td>大连</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>GZU</code></td><td>固镇南</td><td><code>guzhennan</code></td><td><code>gzn</code></td><td>蚌埠</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>GZY</code></td><td>虢镇</td><td><code>guozhen</code></td><td><code>gz</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>HAA</code></td><td>花都</td><td><code>huadu</code></td><td><code>hd</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HAF</code></td><td>鹤壁</td><td><code>hebi</code></td><td><code>hb</code></td><td>鹤壁</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>HAH</code></td><td>淮南</td><td><code>huainan</code></td><td><code>hn</code></td><td>淮南</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>HAN</code></td><td>宜昌东</td><td><code>yichangdong</code></td><td><code>ycd</code></td><td>宜昌</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>HAU</code></td><td>淮安东</td><td><code>huaiandong</code></td><td><code>had</code></td><td>淮安</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>HAX</code></td><td>哈拉苏</td><td><code>halasu</code></td><td><code>hls</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>HAY</code></td><td>合阳</td><td><code>heyang</code></td><td><code>hy</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>HBA</code></td><td>虎门北</td><td><code>humenbei</code></td><td><code>hmb</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HBB</code></td><td>哈尔滨</td><td><code>haerbin</code></td><td><code>heb</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HBE</code></td><td>黄桶北</td><td><code>huangtongbei</code></td><td><code>htb</code></td><td>安顺</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>HBM</code></td><td>河口北</td><td><code>hekoubei</code></td><td><code>hkb</code></td><td>蒙自</td><td>山东省</td><td>昆明铁路局</td></tr>
    <tr><td><code>HBP</code></td><td>怀柔北</td><td><code>huairoubei</code></td><td><code>hrb</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>HBV</code></td><td>河边</td><td><code>hebian</code></td><td><code>hb</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HCA</code></td><td>花城街</td><td><code>huachengjie</code></td><td><code>hcj</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HCE</code></td><td>湖潮东</td><td><code>huchaodong</code></td><td><code>hcd</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>HCF</code></td><td>黄河景区</td><td><code>huanghejingqu</code></td><td><code>hhjq</code></td><td>郑州</td><td>辽宁省</td><td>郑州铁路局</td></tr>
    <tr><td><code>HCJ</code></td><td>黑冲滩</td><td><code>heichongtan</code></td><td><code>hct</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>HCN</code></td><td>汉川</td><td><code>hanchuan</code></td><td><code>hc</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>HCP</code></td><td>黄村</td><td><code>huangcun</code></td><td><code>hc</code></td><td>北京</td><td>广东省</td><td>北京铁路局</td></tr>
    <tr><td><code>HCQ</code></td><td>惠州</td><td><code>huizhou</code></td><td><code>hz</code></td><td>惠州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>HCT</code></td><td>海城</td><td><code>haicheng</code></td><td><code>hc</code></td><td>鞍山</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>HCY</code></td><td>韩城</td><td><code>hancheng</code></td><td><code>hc</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>HCZ</code></td><td>河唇</td><td><code>hechun</code></td><td><code>hc</code></td><td>湛江</td><td>广东省</td><td>南宁铁路局</td></tr>
    <tr><td><code>HDA</code></td><td>虎门东</td><td><code>humendong</code></td><td><code>hmd</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HDB</code></td><td>横道河子</td><td><code>hengdaohezi</code></td><td><code>hdhz</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HDC</code></td><td>杭锦后旗</td><td><code>hangjinhouqi</code></td><td><code>hjhq</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>HDE</code></td><td>花溪大学城</td><td><code>huaxidaxuecheng</code></td><td><code>hxdxc</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>HDJ</code></td><td>哈达铺</td><td><code>hadapu</code></td><td><code>hdp</code></td><td>陇南</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>HDM</code></td><td>化念</td><td><code>huanian</code></td><td><code>hn</code></td><td>峨山</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>HDO</code></td><td>海东西</td><td><code>haidongxi</code></td><td><code>hdx</code></td><td>海东</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>HDP</code></td><td>邯郸</td><td><code>handan</code></td><td><code>hd</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>HDQ</code></td><td>化龙南</td><td><code>hualongnan</code></td><td><code>hln</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HDU</code></td><td>黄梅东</td><td><code>huangmeidong</code></td><td><code>hmd</code></td><td>黄冈</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>HDV</code></td><td>洪洞</td><td><code>hongtong</code></td><td><code>hd</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HDY</code></td><td>华山北</td><td><code>huashanbei</code></td><td><code>hsb</code></td><td>华阴</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>HEA</code></td><td>河源东</td><td><code>heyuandong</code></td><td><code>hyd</code></td><td>河源</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HEB</code></td><td>海北</td><td><code>haibei</code></td><td><code>hb</code></td><td>绥化</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>HEJ</code></td><td>红寺堡北</td><td><code>hongsibubei</code></td><td><code>hsbb</code></td><td>吴忠</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>HEK</code></td><td>海阳北</td><td><code>haiyangbei</code></td><td><code>hyb</code></td><td>烟台</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>HEM</code></td><td>红果</td><td><code>hongguo</code></td><td><code>hg</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>HEQ</code></td><td>衡山西</td><td><code>hengshanxi</code></td><td><code>hsx</code></td><td>衡阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>HEY</code></td><td>宏庆</td><td><code>hongqing</code></td><td><code>hq</code></td><td>陇南</td><td>甘肃省</td><td>西安铁路局</td></tr>
    <tr><td><code>HFF</code></td><td>鹤壁东</td><td><code>hebidong</code></td><td><code>hbd</code></td><td>鹤壁</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>HFG</code></td><td>横峰</td><td><code>hengfeng</code></td><td><code>hf</code></td><td>上饶</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>HFH</code></td><td>合肥</td><td><code>hefei</code></td><td><code>hf</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>HFJ</code></td><td>河东机场</td><td><code>hedongjichang</code></td><td><code>hdjc</code></td><td>银川</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HFO</code></td><td>海晏</td><td><code>haiyan</code></td><td><code>hy</code></td><td>海北州</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>HFR</code></td><td>霍尔果斯</td><td><code>huoerguosi</code></td><td><code>hegs</code></td><td>伊宁</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>HFU</code></td><td>合肥西</td><td><code>hefeixi</code></td><td><code>hfx</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>HFV</code></td><td>怀仁东</td><td><code>huairendong</code></td><td><code>hrd</code></td><td>朔州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HFZ</code></td><td>环江</td><td><code>huanjiang</code></td><td><code>hj</code></td><td>河池</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>HGA</code></td><td>惠来</td><td><code>huilai</code></td><td><code>hl</code></td><td>揭阳</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HGB</code></td><td>鹤岗</td><td><code>hegang</code></td><td><code>hg</code></td><td>鹤岗</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HGC</code></td><td>化德</td><td><code>huade</code></td><td><code>hd</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>HGD</code></td><td>高花</td><td><code>gaohua</code></td><td><code>gh</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>HGE</code></td><td>黄胜关</td><td><code>huangshengguan</code></td><td><code>hsg</code></td><td>阿坝藏族羌族自治州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>HGH</code></td><td>杭州东</td><td><code>hangzhoudong</code></td><td><code>hzd</code></td><td>杭州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>HGJ</code></td><td>黄羊滩</td><td><code>huangyangtan</code></td><td><code>hyt</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>HGP</code></td><td>汉沽</td><td><code>hangu</code></td><td><code>hg</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>HGY</code></td><td>华山</td><td><code>huashan</code></td><td><code>hs</code></td><td>华阴</td><td>黑龙江省</td><td>西安铁路局</td></tr>
    <tr><td><code>HGZ</code></td><td>横州</td><td><code>hengzhou</code></td><td><code>hz</code></td><td>南宁</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>HHA</code></td><td>汉寿</td><td><code>hanshou</code></td><td><code>hs</code></td><td>常德</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>HHB</code></td><td>浩良河</td><td><code>haolianghe</code></td><td><code>hlh</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HHC</code></td><td>呼和浩特</td><td><code>huhehaote</code></td><td><code>hhht</code></td><td>呼和浩特</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>HHM</code></td><td>红河</td><td><code>honghe</code></td><td><code>hh</code></td><td>蒙自</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>HHP</code></td><td>虎什哈</td><td><code>hushiha</code></td><td><code>hsh</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>HHQ</code></td><td>怀化</td><td><code>huaihua</code></td><td><code>hh</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>HIB</code></td><td>桦林</td><td><code>hualin</code></td><td><code>hl</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HIE</code></td><td>黄龙九寨</td><td><code>huanglongjiuzhai</code></td><td><code>hljz</code></td><td>阿坝藏族羌族自治州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>HIH</code></td><td>海安</td><td><code>haian</code></td><td><code>ha</code></td><td>南通</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>HIK</code></td><td>菏泽</td><td><code>heze</code></td><td><code>hz</code></td><td>菏泽</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>HIM</code></td><td>黑井</td><td><code>heijing</code></td><td><code>hj</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>HIP</code></td><td>后吕村</td><td><code>houlvcun</code></td><td><code>hlc</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>HIT</code></td><td>哈拉海</td><td><code>halahai</code></td><td><code>hlh</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>HIZ</code></td><td>河池西</td><td><code>hechixi</code></td><td><code>hcx</code></td><td>河池</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>HJA</code></td><td>厚街</td><td><code>houjie</code></td><td><code>hj</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HJB</code></td><td>黑河</td><td><code>heihe</code></td><td><code>hh</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HJF</code></td><td>获嘉</td><td><code>huojia</code></td><td><code>hj</code></td><td>新乡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>HJJ</code></td><td>贺家店</td><td><code>hejiadian</code></td><td><code>hjd</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>HJL</code></td><td>白山市</td><td><code>baishanshi</code></td><td><code>bss</code></td><td>白山</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>HJM</code></td><td>花家庄</td><td><code>huajiazhuang</code></td><td><code>hjz</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>HJR</code></td><td>和静</td><td><code>hejing</code></td><td><code>hj</code></td><td>库尔勒</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>HJS</code></td><td>涵江</td><td><code>hanjiang</code></td><td><code>hj</code></td><td>莆田</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>HJT</code></td><td>华家</td><td><code>huajia</code></td><td><code>hj</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>HJU</code></td><td>横店</td><td><code>hengdian</code></td><td><code>hd</code></td><td>金华</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>HJV</code></td><td>河津</td><td><code>hejin</code></td><td><code>hj</code></td><td>运城</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>HKB</code></td><td>寒葱沟</td><td><code>hanconggou</code></td><td><code>hcg</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HKE</code></td><td>淮口南</td><td><code>huaikounan</code></td><td><code>hkn</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>HKG</code></td><td>湖口</td><td><code>hukou</code></td><td><code>hk</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>HKH</code></td><td>黄山</td><td><code>huangshan</code></td><td><code>hs</code></td><td>黄山</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>HKJ</code></td><td>河口南</td><td><code>hekounan</code></td><td><code>hkn</code></td><td>兰州</td><td>山东省</td><td>兰州铁路局</td></tr>
    <tr><td><code>HKN</code></td><td>汉口</td><td><code>hankou</code></td><td><code>hk</code></td><td>武汉</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>HKP</code></td><td>黄土店</td><td><code>huangtudian</code></td><td><code>htd</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>HKU</code></td><td>湖州东</td><td><code>huzhoudong</code></td><td><code>hzd</code></td><td>湖州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>HLA</code></td><td>和乐</td><td><code>hele</code></td><td><code>hl</code></td><td>万宁</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>HLB</code></td><td>海伦</td><td><code>hailun</code></td><td><code>hl</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HLD</code></td><td>葫芦岛</td><td><code>huludao</code></td><td><code>hld</code></td><td>葫芦岛</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>HLL</code></td><td>和龙</td><td><code>helong</code></td><td><code>hl</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>HLN</code></td><td>贺胜桥东</td><td><code>heshengqiaodong</code></td><td><code>hsqd</code></td><td>咸宁</td><td>河北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>HLV</code></td><td>洪洞北</td><td><code>hongtongbei</code></td><td><code>hdb</code></td><td>临汾</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>HMA</code></td><td>洪梅</td><td><code>hongmei</code></td><td><code>hm</code></td><td>东莞</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>HMB</code></td><td>鹤北</td><td><code>hebei</code></td><td><code>hb</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HMJ</code></td><td>惠农</td><td><code>huinong</code></td><td><code>hn</code></td><td>石嘴山</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>HMQ</code></td><td>海口东</td><td><code>haikoudong</code></td><td><code>hkd</code></td><td>海口</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>HMR</code></td><td>哈密</td><td><code>hami</code></td><td><code>hm</code></td><td>哈密</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>HMU</code></td><td>海门</td><td><code>haimen</code></td><td><code>hm</code></td><td>南通</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>HMV</code></td><td>侯马</td><td><code>houma</code></td><td><code>hm</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HMY</code></td><td>神木</td><td><code>shenmu</code></td><td><code>sm</code></td><td>榆林</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>HNB</code></td><td>桦南</td><td><code>huanan</code></td><td><code>hn</code></td><td>桦南</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HNE</code></td><td>花溪南</td><td><code>huaxinan</code></td><td><code>hxn</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>HNG</code></td><td>衡南</td><td><code>hengnan</code></td><td><code>hn</code></td><td>衡阳</td><td>湖南省</td><td>南昌铁路局</td></tr>
    <tr><td><code>HNH</code></td><td>海宁</td><td><code>haining</code></td><td><code>hn</code></td><td>嘉兴</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>HNN</code></td><td>横沟桥东</td><td><code>henggouqiaodong</code></td><td><code>hgqd</code></td><td>咸宁</td><td>河北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>HNO</code></td><td>湟源</td><td><code>huangyuan</code></td><td><code>hy</code></td><td>西宁</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>HNP</code></td><td>和村</td><td><code>hecun</code></td><td><code>hc</code></td><td>邯郸</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>HNS</code></td><td>惠安</td><td><code>huian</code></td><td><code>ha</code></td><td>泉州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>HNU</code></td><td>淮南南</td><td><code>huainannan</code></td><td><code>hnn</code></td><td>淮南</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>HOA</code></td><td>横琴北</td><td><code>hengqinbei</code></td><td><code>hqb</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HOB</code></td><td>鹤立</td><td><code>heli</code></td><td><code>hl</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HOG</code></td><td>南昌南</td><td><code>nanchangnan</code></td><td><code>ncn</code></td><td>南昌</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>HOH</code></td><td>淮南东</td><td><code>huainandong</code></td><td><code>hnd</code></td><td>淮南</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>HOI</code></td><td>衡水南</td><td><code>hengshuinan</code></td><td><code>hsn</code></td><td>衡水</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>HOP</code></td><td>和顺县</td><td><code>heshunxian</code></td><td><code>hsx</code></td><td>晋中</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>HOT</code></td><td>黑水</td><td><code>heishui</code></td><td><code>hs</code></td><td>白城</td><td>四川省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>HOY</code></td><td>汉中</td><td><code>hanzhong</code></td><td><code>hz</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>HPA</code></td><td>和平北</td><td><code>hepingbei</code></td><td><code>hpb</code></td><td>河源</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HPB</code></td><td>洪河</td><td><code>honghe</code></td><td><code>hh</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HPD</code></td><td>葫芦岛北</td><td><code>huludaobei</code></td><td><code>hldb</code></td><td>葫芦岛</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>HPN</code></td><td>华容东</td><td><code>huarongdong</code></td><td><code>hrd</code></td><td>鄂州</td><td>湖南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>HPP</code></td><td>邯郸东</td><td><code>handandong</code></td><td><code>hdd</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>HPV</code></td><td>侯马西</td><td><code>houmaxi</code></td><td><code>hmx</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HQA</code></td><td>横琴</td><td><code>hengqin</code></td><td><code>hq</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HQB</code></td><td>黑台</td><td><code>heitai</code></td><td><code>ht</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HQF</code></td><td>红旗渠</td><td><code>hongqiqu</code></td><td><code>hqq</code></td><td>安阳</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>HQK</code></td><td>红岛</td><td><code>hongdao</code></td><td><code>hd</code></td><td>青岛</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HQM</code></td><td>鹤庆</td><td><code>heqing</code></td><td><code>hq</code></td><td>大理</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>HQT</code></td><td>黑山北</td><td><code>heishanbei</code></td><td><code>hsb</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>HQY</code></td><td>汉阴</td><td><code>hanyin</code></td><td><code>hy</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>HRB</code></td><td>海林</td><td><code>hailin</code></td><td><code>hl</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HRH</code></td><td>淮北</td><td><code>huaibei</code></td><td><code>hb</code></td><td>淮北</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>HRN</code></td><td>华容</td><td><code>huarong</code></td><td><code>hr</code></td><td>鄂州</td><td>湖南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>HRP</code></td><td>怀柔</td><td><code>huairou</code></td><td><code>hr</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>HRV</code></td><td>怀仁</td><td><code>huairen</code></td><td><code>hr</code></td><td>朔州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HRX</code></td><td>海拉尔</td><td><code>hailaer</code></td><td><code>hle</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>HSJ</code></td><td>红寺堡</td><td><code>hongsibu</code></td><td><code>hsp</code></td><td>吴忠</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>HSN</code></td><td>黄石</td><td><code>huangshi</code></td><td><code>hs</code></td><td>黄石</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>HSO</code></td><td>海石湾</td><td><code>haishiwan</code></td><td><code>hsw</code></td><td>兰州</td><td>甘肃省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>HSP</code></td><td>衡水</td><td><code>hengshui</code></td><td><code>hs</code></td><td>衡水</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>HSQ</code></td><td>衡山</td><td><code>hengshan</code></td><td><code>hs</code></td><td>衡阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>HSU</code></td><td>含山南</td><td><code>hanshannan</code></td><td><code>hsn</code></td><td>马鞍山</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>HSY</code></td><td>孟塬</td><td><code>mengyuan</code></td><td><code>my</code></td><td>渭南</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>HTB</code></td><td>哈尔滨北</td><td><code>haerbinbei</code></td><td><code>hebb</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HTH</code></td><td>蜀山东</td><td><code>shushandong</code></td><td><code>ssd</code></td><td>合肥</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>HTJ</code></td><td>红岘台</td><td><code>hongxiantai</code></td><td><code>hxt</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>HTO</code></td><td>茫崖</td><td><code>mangya</code></td><td><code>my</code></td><td>茫崖</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>HTT</code></td><td>皇姑屯</td><td><code>huanggutun</code></td><td><code>hgt</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>HTV</code></td><td>洪洞西</td><td><code>hongtongxi</code></td><td><code>hdx</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HTY</code></td><td>合阳北</td><td><code>heyangbei</code></td><td><code>hyb</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>HUA</code></td><td>惠州北</td><td><code>huizhoubei</code></td><td><code>hzb</code></td><td>惠州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HUB</code></td><td>呼兰</td><td><code>hulan</code></td><td><code>hl</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>HUD</code></td><td>黄花筒</td><td><code>huanghuatong</code></td><td><code>hht</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>HUE</code></td><td>花溪西</td><td><code>huaxixi</code></td><td><code>hxx</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>HUL</code></td><td>珲春</td><td><code>hunchun</code></td><td><code>hc</code></td><td>延边</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>HUN</code></td><td>花园</td><td><code>huayuan</code></td><td><code>hy</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>HUU</code></td><td>壶镇</td><td><code>huzhen</code></td><td><code>hz</code></td><td>丽水</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>HUW</code></td><td>华蓥</td><td><code>huaying</code></td><td><code>hy</code></td><td>广安</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>HVF</code></td><td>淮阳南</td><td><code>huaiyangnan</code></td><td><code>hyn</code></td><td>周口</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>HVN</code></td><td>淮滨</td><td><code>huaibin</code></td><td><code>hb</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>HVP</code></td><td>黑山寺</td><td><code>heishansi</code></td><td><code>hss</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>HVQ</code></td><td>衡阳东</td><td><code>hengyangdong</code></td><td><code>hyd</code></td><td>衡阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>HVU</code></td><td>杭州西</td><td><code>hangzhouxi</code></td><td><code>hzx</code></td><td>杭州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>HVZ</code></td><td>合浦</td><td><code>hepu</code></td><td><code>hp</code></td><td>北海</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>HWD</code></td><td>霍林郭勒</td><td><code>huolinguole</code></td><td><code>hlgl</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>HWF</code></td><td>滑浚</td><td><code>huaxun</code></td><td><code>hx</code></td><td>安阳</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>HWK</code></td><td>黑旺</td><td><code>heiwang</code></td><td><code>hw</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>HWN</code></td><td>红安</td><td><code>hongan</code></td><td><code>ha</code></td><td>黄冈</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>HWU</code></td><td>黄山西</td><td><code>huangshanxi</code></td><td><code>hsx</code></td><td>黄山</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>HWV</code></td><td>霍州东</td><td><code>huozhoudong</code></td><td><code>hzd</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HXJ</code></td><td>韩府湾</td><td><code>hanfuwan</code></td><td><code>hfw</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>HXP</code></td><td>河间西</td><td><code>hejianxi</code></td><td><code>hjx</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>HXT</code></td><td>海城西</td><td><code>haichengxi</code></td><td><code>hcx</code></td><td>鞍山</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>HXY</code></td><td>华州</td><td><code>huazhou</code></td><td><code>hz</code></td><td>渭南</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>HXZ</code></td><td>贺州</td><td><code>hezhou</code></td><td><code>hz</code></td><td>贺州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>HYA</code></td><td>河源北</td><td><code>heyuanbei</code></td><td><code>hyb</code></td><td>河源</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HYJ</code></td><td>黄羊镇</td><td><code>huangyangzhen</code></td><td><code>hyz</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>HYK</code></td><td>徐家店</td><td><code>xujiadian</code></td><td><code>xjd</code></td><td>烟台</td><td>浙江省</td><td>济南铁路局</td></tr>
    <tr><td><code>HYP</code></td><td>韩麻营</td><td><code>hanmaying</code></td><td><code>hmy</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>HYQ</code></td><td>衡阳</td><td><code>hengyang</code></td><td><code>hy</code></td><td>衡阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>HYT</code></td><td>花园口</td><td><code>huayuankou</code></td><td><code>hyk</code></td><td>大连</td><td>河南省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>HYY</code></td><td>徽县</td><td><code>huixian</code></td><td><code>hx</code></td><td>陇南</td><td>甘肃省</td><td>西安铁路局</td></tr>
    <tr><td><code>HZA</code></td><td>花山镇</td><td><code>huashanzhen</code></td><td><code>hsz</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>HZH</code></td><td>杭州</td><td><code>hangzhou</code></td><td><code>hz</code></td><td>杭州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>HZM</code></td><td>花棚子</td><td><code>huapengzi</code></td><td><code>hpz</code></td><td>攀枝花</td><td>四川省</td><td>昆明铁路局</td></tr>
    <tr><td><code>HZV</code></td><td>霍州</td><td><code>huozhou</code></td><td><code>hz</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>HZZ</code></td><td>化州</td><td><code>huazhou</code></td><td><code>hz</code></td><td>茂名</td><td>广东省</td><td>南宁铁路局</td></tr>
    <tr><td><code>IAC</code></td><td>乌海</td><td><code>wuhai</code></td><td><code>wh</code></td><td>乌海</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>IAW</code></td><td>大英东</td><td><code>dayingdong</code></td><td><code>dyd</code></td><td>遂宁</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IBQ</code></td><td>北滘</td><td><code>beijiao</code></td><td><code>bj</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ICQ</code></td><td>郴州西</td><td><code>chenzhouxi</code></td><td><code>czx</code></td><td>郴州</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ICW</code></td><td>成都东</td><td><code>chengdudong</code></td><td><code>cdd</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IDC</code></td><td>乌丹</td><td><code>wudan</code></td><td><code>wd</code></td><td>赤峰</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>IDZ</code></td><td>隆安东</td><td><code>longandong</code></td><td><code>lad</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>IEP</code></td><td>唐海南</td><td><code>tanghainan</code></td><td><code>thn</code></td><td>唐山</td><td>海南省</td><td>北京铁路局</td></tr>
    <tr><td><code>IEW</code></td><td>巴中</td><td><code>bazhong</code></td><td><code>bz</code></td><td>巴中</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IFH</code></td><td>无锡新区</td><td><code>wuxixinqu</code></td><td><code>wxxq</code></td><td>无锡</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>IFP</code></td><td>北京朝阳</td><td><code>beijingchaoyang</code></td><td><code>bjcy</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>IFQ</code></td><td>深圳坪山</td><td><code>shenzhenpingshan</code></td><td><code>szps</code></td><td>深圳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IGW</code></td><td>红光镇</td><td><code>hongguangzhen</code></td><td><code>hgz</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IHN</code></td><td>后湖</td><td><code>houhu</code></td><td><code>hh</code></td><td>武汉</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>IHP</code></td><td>衡水北</td><td><code>hengshuibei</code></td><td><code>hsb</code></td><td>衡水</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>IHQ</code></td><td>翠亨</td><td><code>cuiheng</code></td><td><code>ch</code></td><td>中山</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>IIH</code></td><td>无为</td><td><code>wuwei</code></td><td><code>ww</code></td><td>芜湖</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>IIQ</code></td><td>英德西</td><td><code>yingdexi</code></td><td><code>ydx</code></td><td>清远</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IJP</code></td><td>辛集南</td><td><code>xinjinan</code></td><td><code>xjn</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>IKP</code></td><td>顺义西</td><td><code>shunyixi</code></td><td><code>syx</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>IKW</code></td><td>罗江东</td><td><code>luojiangdong</code></td><td><code>ljd</code></td><td>德阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>ILP</code></td><td>八达岭</td><td><code>badaling</code></td><td><code>bdl</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>ILQ</code></td><td>乐昌东</td><td><code>lechangdong</code></td><td><code>lcd</code></td><td>韶关</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IMH</code></td><td>上海松江</td><td><code>shanghaisongjiang</code></td><td><code>shsj</code></td><td>上海</td><td>上海市</td><td class="td-empty"></td></tr>
    <tr><td><code>IMP</code></td><td>怀柔南</td><td><code>huairounan</code></td><td><code>hrn</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>IMQ</code></td><td>光明城</td><td><code>guangmingcheng</code></td><td><code>gmc</code></td><td>深圳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>INH</code></td><td>全椒</td><td><code>quanjiao</code></td><td><code>qj</code></td><td>滁州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>INJ</code></td><td>陇南</td><td><code>longnan</code></td><td><code>ln</code></td><td>陇南</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>INQ</code></td><td>韶山南</td><td><code>shaoshannan</code></td><td><code>ssn</code></td><td>湘潭</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>INW</code></td><td>离堆公园</td><td><code>liduigongyuan</code></td><td><code>ldgy</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IOQ</code></td><td>深圳北</td><td><code>shenzhenbei</code></td><td><code>szb</code></td><td>深圳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IPP</code></td><td>北京大兴</td><td><code>beijingdaxing</code></td><td><code>bjdx</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>IPQ</code></td><td>始兴</td><td><code>shixing</code></td><td><code>sx</code></td><td>韶关</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IPV</code></td><td>原平西</td><td><code>yuanpingxi</code></td><td><code>ypx</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>IPW</code></td><td>双流机场</td><td><code>shuangliujichang</code></td><td><code>sljc</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IQC</code></td><td>乌拉特前旗</td><td><code>wulateqianqi</code></td><td><code>wltqq</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>IQP</code></td><td>雄安</td><td><code>xiongan</code></td><td><code>xa</code></td><td>保定</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>IQV</code></td><td>阳曲西</td><td><code>yangquxi</code></td><td><code>yqx</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>IQW</code></td><td>双流西</td><td><code>shuangliuxi</code></td><td><code>slx</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IRP</code></td><td>兴隆县西</td><td><code>xinglongxianxi</code></td><td><code>xlxx</code></td><td>承德</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>IRQ</code></td><td>丹霞山</td><td><code>danxiashan</code></td><td><code>dxs</code></td><td>韶关</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>IRW</code></td><td>新津</td><td><code>xinjin</code></td><td><code>xj</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>ITH</code></td><td>苏州新区</td><td><code>suzhouxinqu</code></td><td><code>szxq</code></td><td>苏州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>ITW</code></td><td>新津南</td><td><code>xinjinnan</code></td><td><code>xjn</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IUQ</code></td><td>虎门</td><td><code>humen</code></td><td><code>hm</code></td><td>东莞</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IUW</code></td><td>眉山东</td><td><code>meishandong</code></td><td><code>msd</code></td><td>眉山</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IVP</code></td><td>承德南</td><td><code>chengdenan</code></td><td><code>cdn</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>IVW</code></td><td>乐山</td><td><code>leshan</code></td><td><code>ls</code></td><td>乐山</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IWP</code></td><td>大兴机场</td><td><code>daxingjichang</code></td><td><code>dxjc</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>IXH</code></td><td>虞城县</td><td><code>yuchengxian</code></td><td><code>ycx</code></td><td>商丘</td><td>河南省</td><td>上海铁路局</td></tr>
    <tr><td><code>IXP</code></td><td>张家口南</td><td><code>zhangjiakounan</code></td><td><code>zjkn</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>IXQ</code></td><td>云浮东</td><td><code>yunfudong</code></td><td><code>yfd</code></td><td>云浮</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IXV</code></td><td>忻州西</td><td><code>xinzhouxi</code></td><td><code>xzx</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>IXW</code></td><td>峨眉山</td><td><code>emeishan</code></td><td><code>ems</code></td><td>乐山</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>IYC</code></td><td>五原</td><td><code>wuyuan</code></td><td><code>wy</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>IYH</code></td><td>池州</td><td><code>chizhou</code></td><td><code>cz</code></td><td>池州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>IYN</code></td><td>槐荫</td><td><code>huaiyin</code></td><td><code>hy</code></td><td>孝感</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>IYP</code></td><td>承德县北</td><td><code>chengdexianbei</code></td><td><code>cdxb</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>IYQ</code></td><td>东城南</td><td><code>dongchengnan</code></td><td><code>dcn</code></td><td>东莞</td><td>北京市</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IZJ</code></td><td>榆中</td><td><code>yuzhong</code></td><td><code>yz</code></td><td>兰州</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>IZP</code></td><td>太子城</td><td><code>taizicheng</code></td><td><code>tzc</code></td><td>张家口</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>IZQ</code></td><td>广州南</td><td><code>guangzhounan</code></td><td><code>gzn</code></td><td>广州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>IZW</code></td><td>织金</td><td><code>zhijin</code></td><td><code>zj</code></td><td>毕节</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>JAB</code></td><td>鸡西西</td><td><code>jixixi</code></td><td><code>jxx</code></td><td>鸡西</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>JAC</code></td><td>集宁南</td><td><code>jiningnan</code></td><td><code>jnn</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>JAD</code></td><td>建平</td><td><code>jianping</code></td><td><code>jp</code></td><td>朝阳</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>JAE</code></td><td>江津北</td><td><code>jiangjinbei</code></td><td><code>jjb</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>JAJ</code></td><td>泾川</td><td><code>jingchuan</code></td><td><code>jc</code></td><td>平凉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JAK</code></td><td>大明湖</td><td><code>daminghu</code></td><td><code>dmh</code></td><td>济南</td><td>陕西省</td><td>济南铁路局</td></tr>
    <tr><td><code>JAL</code></td><td>集安</td><td><code>jian</code></td><td><code>ja</code></td><td>通化</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JAU</code></td><td>建德南</td><td><code>jiandenan</code></td><td><code>jdn</code></td><td>建德</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>JBD</code></td><td>金宝屯</td><td><code>jinbaotun</code></td><td><code>jbt</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>JBE</code></td><td>江油北</td><td><code>jiangyoubei</code></td><td><code>jyb</code></td><td>绵阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>JBG</code></td><td>江边村</td><td><code>jiangbiancun</code></td><td><code>jbc</code></td><td>江边村</td><td>湖南省</td><td>南昌铁路局</td></tr>
    <tr><td><code>JBH</code></td><td>金华</td><td><code>jinhua</code></td><td><code>jh</code></td><td>金华</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>JBJ</code></td><td>嘉峪关南</td><td><code>jiayuguannan</code></td><td><code>jygn</code></td><td>嘉峪关</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JBN</code></td><td>荆州</td><td><code>jingzhou</code></td><td><code>jz</code></td><td>荆州</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>JBS</code></td><td>蛟洋</td><td><code>jiaoyang</code></td><td><code>jy</code></td><td>上杭</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>JCE</code></td><td>江北机场</td><td><code>jiangbeijichang</code></td><td><code>jbjc</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>JCF</code></td><td>晋城</td><td><code>jincheng</code></td><td><code>jc</code></td><td>晋城</td><td>山西省</td><td>郑州铁路局</td></tr>
    <tr><td><code>JCG</code></td><td>景德镇</td><td><code>jingdezhen</code></td><td><code>jdz</code></td><td>景德镇</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>JCJ</code></td><td>金昌</td><td><code>jinchang</code></td><td><code>jc</code></td><td>金昌</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JCK</code></td><td>鄄城</td><td><code>juancheng</code></td><td><code>jc</code></td><td>菏泽</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JCN</code></td><td>京山</td><td><code>jingshan</code></td><td><code>js</code></td><td>荆门</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>JCS</code></td><td>建宁县北</td><td><code>jianningxianbei</code></td><td><code>jnxb</code></td><td>建宁</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>JDA</code></td><td>吉首东</td><td><code>jishoudong</code></td><td><code>jsd</code></td><td>吉首</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>JDG</code></td><td>景德镇北</td><td><code>jingdezhenbei</code></td><td><code>jdzb</code></td><td>景德镇</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>JDL</code></td><td>江源东</td><td><code>jiangyuandong</code></td><td><code>jyd</code></td><td>白山</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>JDU</code></td><td>建德</td><td><code>jiande</code></td><td><code>jd</code></td><td>杭州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>JDV</code></td><td>介休东</td><td><code>jiexiudong</code></td><td><code>jxd</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>JEF</code></td><td>晋城北</td><td><code>jinchengbei</code></td><td><code>jcb</code></td><td>晋城</td><td>山西省</td><td>郑州铁路局</td></tr>
    <tr><td><code>JEJ</code></td><td>山丹马场</td><td><code>shandanmachang</code></td><td><code>sdmc</code></td><td>张掖</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>JEP</code></td><td>景州</td><td><code>jingzhou</code></td><td><code>jz</code></td><td>衡水</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>JEQ</code></td><td>靖州</td><td><code>jingzhou</code></td><td><code>jz</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>JES</code></td><td>角美</td><td><code>jiaomei</code></td><td><code>jm</code></td><td>漳州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>JET</code></td><td>建设</td><td><code>jianshe</code></td><td><code>js</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>JEY</code></td><td>锦界</td><td><code>jinjie</code></td><td><code>jj</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>JFA</code></td><td>九佛</td><td><code>jiufo</code></td><td><code>jf</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JFD</code></td><td>建昌</td><td><code>jianchang</code></td><td><code>jc</code></td><td>葫芦岛</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>JFF</code></td><td>嘉峰</td><td><code>jiafeng</code></td><td><code>jf</code></td><td>晋城</td><td>山西省</td><td>郑州铁路局</td></tr>
    <tr><td><code>JFP</code></td><td>井店</td><td><code>jingdian</code></td><td><code>jd</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>JFT</code></td><td>锦州北</td><td><code>jinzhoubei</code></td><td><code>jzb</code></td><td>锦州</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>JFW</code></td><td>江油</td><td><code>jiangyou</code></td><td><code>jy</code></td><td>绵阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>JGA</code></td><td>江高</td><td><code>jianggao</code></td><td><code>jg</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JGC</code></td><td>碱柜</td><td><code>jiangui</code></td><td><code>jg</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>JGF</code></td><td>晋城东</td><td><code>jinchengdong</code></td><td><code>jcd</code></td><td>晋城</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>JGG</code></td><td>井冈山</td><td><code>jinggangshan</code></td><td><code>jgs</code></td><td>吉安</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>JGJ</code></td><td>嘉峪关</td><td><code>jiayuguan</code></td><td><code>jyg</code></td><td>嘉峪关</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JGK</code></td><td>济南西</td><td><code>jinanxi</code></td><td><code>jnx</code></td><td>济南</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JGX</code></td><td>加格达奇</td><td><code>jiagedaqi</code></td><td><code>jgdq</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>JHB</code></td><td>锦河</td><td><code>jinhe</code></td><td><code>jh</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>JHD</code></td><td>近海</td><td><code>jinhai</code></td><td><code>jh</code></td><td>沈阳</td><td>吉林省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>JHE</code></td><td>金口河南</td><td><code>jinkouhenan</code></td><td><code>jkgn</code></td><td>乐山</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>JHG</code></td><td>进贤北</td><td><code>jinxianbei</code></td><td><code>jxb</code></td><td>南昌</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>JHL</code></td><td>蛟河</td><td><code>jiaohe</code></td><td><code>jh</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JHP</code></td><td>静海</td><td><code>jinghai</code></td><td><code>jh</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>JHR</code></td><td>精河</td><td><code>jinghe</code></td><td><code>jh</code></td><td>博乐</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>JHX</code></td><td>金河</td><td><code>jinhe</code></td><td><code>jh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>JHZ</code></td><td>江华</td><td><code>jianghua</code></td><td><code>jh</code></td><td>永州</td><td>湖南省</td><td>南宁铁路局</td></tr>
    <tr><td><code>JIB</code></td><td>建三江</td><td><code>jiansanjiang</code></td><td><code>jsj</code></td><td>佳木斯</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>JID</code></td><td>凌海</td><td><code>linghai</code></td><td><code>lh</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>JIF</code></td><td>焦作西</td><td><code>jiaozuoxi</code></td><td><code>jzx</code></td><td>焦作</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>JIG</code></td><td>吉安西</td><td><code>jianxi</code></td><td><code>jax</code></td><td>吉安</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>JIJ</code></td><td>金塔</td><td><code>jinta</code></td><td><code>jt</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>JIK</code></td><td>济宁</td><td><code>jining</code></td><td><code>jn</code></td><td>济宁</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JIO</code></td><td>加查</td><td><code>jiacha</code></td><td><code>jc</code></td><td>加查</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>JIP</code></td><td>蓟州</td><td><code>jizhou</code></td><td><code>jz</code></td><td>天津</td><td>天津市</td><td class="td-empty"></td></tr>
    <tr><td><code>JIQ</code></td><td>吉首</td><td><code>jishou</code></td><td><code>js</code></td><td>吉首</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>JIR</code></td><td>精河南</td><td><code>jinghenan</code></td><td><code>jhn</code></td><td>博乐</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>JIY</code></td><td>靖边</td><td><code>jingbian</code></td><td><code>jb</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>JJG</code></td><td>九江</td><td><code>jiujiang</code></td><td><code>jj</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>JJH</code></td><td>江宁</td><td><code>jiangning</code></td><td><code>jn</code></td><td>南京</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>JJM</code></td><td>个旧</td><td><code>gejiu</code></td><td><code>gj</code></td><td>个旧</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>JJP</code></td><td>井陉</td><td><code>jingxing</code></td><td><code>jx</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>JJS</code></td><td>晋江</td><td><code>jinjiang</code></td><td><code>jj</code></td><td>泉州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>JJZ</code></td><td>金城江</td><td><code>jinchengjiang</code></td><td><code>jcj</code></td><td>河池</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>JKK</code></td><td>莒县</td><td><code>juxian</code></td><td><code>jx</code></td><td>日照</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JKP</code></td><td>蓟州北</td><td><code>jizhoubei</code></td><td><code>jzb</code></td><td>天津</td><td>天津市</td><td class="td-empty"></td></tr>
    <tr><td><code>JKU</code></td><td>界首南</td><td><code>jieshounan</code></td><td><code>jsn</code></td><td>阜阳</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>JLF</code></td><td>贾鲁河</td><td><code>jialuhe</code></td><td><code>jlh</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>JLJ</code></td><td>芨岭</td><td><code>jiling</code></td><td><code>jl</code></td><td>金昌</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JLL</code></td><td>吉林</td><td><code>jilin</code></td><td><code>jl</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JLS</code></td><td>将乐</td><td><code>jiangle</code></td><td><code>jl</code></td><td>三明</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>JMB</code></td><td>佳木斯</td><td><code>jiamusi</code></td><td><code>jms</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>JME</code></td><td>剑门关</td><td><code>jianmenguan</code></td><td><code>jmg</code></td><td>广元</td><td>广东省</td><td>成都铁路局</td></tr>
    <tr><td><code>JMN</code></td><td>荆门</td><td><code>jingmen</code></td><td><code>jm</code></td><td>荆门</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>JMP</code></td><td>军粮城北</td><td><code>junliangchengbei</code></td><td><code>jlcb</code></td><td>天津</td><td>青海省</td><td>北京铁路局</td></tr>
    <tr><td><code>JMZ</code></td><td>靖西</td><td><code>jingxi</code></td><td><code>jx</code></td><td>百色</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>JNE</code></td><td>金阳南</td><td><code>jinyangnan</code></td><td><code>jyn</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>JNJ</code></td><td>酒泉南</td><td><code>jiuquannan</code></td><td><code>jqn</code></td><td>酒泉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JNK</code></td><td>济南</td><td><code>jinan</code></td><td><code>jn</code></td><td>济南</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JNL</code></td><td>九台南</td><td><code>jiutainan</code></td><td><code>jtn</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JNP</code></td><td>井南</td><td><code>jingnan</code></td><td><code>jn</code></td><td>石家庄</td><td>江苏省</td><td>北京铁路局</td></tr>
    <tr><td><code>JNQ</code></td><td>江海</td><td><code>jianghai</code></td><td><code>jh</code></td><td>江门</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JNV</code></td><td>交城</td><td><code>jiaocheng</code></td><td><code>jc</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>JOB</code></td><td>鸡东</td><td><code>jidong</code></td><td><code>jd</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>JOD</code></td><td>锦州南</td><td><code>jinzhounan</code></td><td><code>jzn</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>JOF</code></td><td>焦作</td><td><code>jiaozuo</code></td><td><code>jz</code></td><td>焦作</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>JOJ</code></td><td>靖远北</td><td><code>jingyuanbei</code></td><td><code>jyb</code></td><td>白银</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>JOK</code></td><td>莒南</td><td><code>junan</code></td><td><code>jn</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JOL</code></td><td>蛟河西</td><td><code>jiaohexi</code></td><td><code>jhx</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JOM</code></td><td>江所田</td><td><code>jiangsuotian</code></td><td><code>jst</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>JOP</code></td><td>甲山</td><td><code>jiashan</code></td><td><code>js</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>JOQ</code></td><td>江门</td><td><code>jiangmen</code></td><td><code>jm</code></td><td>江门</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JOW</code></td><td>简阳南</td><td><code>jianyangnan</code></td><td><code>jyn</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>JPC</code></td><td>经棚</td><td><code>jingpeng</code></td><td><code>jp</code></td><td>赤峰</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>JPQ</code></td><td>尖山</td><td><code>jianshan</code></td><td><code>js</code></td><td>长沙</td><td>黑龙江省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>JQA</code></td><td>建桥</td><td><code>jianqiao</code></td><td><code>jq</code></td><td>梅州</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>JQJ</code></td><td>酒泉</td><td><code>jiuquan</code></td><td><code>jq</code></td><td>酒泉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JQS</code></td><td>建宁南</td><td><code>jianningnan</code></td><td><code>jnn</code></td><td>建宁</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>JQX</code></td><td>江桥</td><td><code>jiangqiao</code></td><td><code>jq</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>JRH</code></td><td>绩溪县</td><td><code>jixixian</code></td><td><code>jxx</code></td><td>宣城</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>JRN</code></td><td>建始</td><td><code>jianshi</code></td><td><code>js</code></td><td>恩施</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>JRQ</code></td><td>揭阳南</td><td><code>jieyangnan</code></td><td><code>jyn</code></td><td>揭阳</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JRU</code></td><td>句容</td><td><code>jurong</code></td><td><code>jr</code></td><td>镇江</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>JSG</code></td><td>吉水西</td><td><code>jishuixi</code></td><td><code>jsx</code></td><td>吉安</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>JSH</code></td><td>嘉善</td><td><code>jiashan</code></td><td><code>js</code></td><td>嘉兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>JSL</code></td><td>吉舒</td><td><code>jishu</code></td><td><code>js</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JSM</code></td><td>建水</td><td><code>jianshui</code></td><td><code>js</code></td><td>蒙自</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>JSR</code></td><td>金山</td><td><code>jinshan</code></td><td><code>js</code></td><td>巴音郭楞蒙古自治州</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>JSU</code></td><td>九华山</td><td><code>jiuhuashan</code></td><td><code>jhs</code></td><td>池州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>JTB</code></td><td>金山屯</td><td><code>jinshantun</code></td><td><code>jst</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>JTJ</code></td><td>景泰</td><td><code>jingtai</code></td><td><code>jt</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JTL</code></td><td>九台</td><td><code>jiutai</code></td><td><code>jt</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JTN</code></td><td>金银潭</td><td><code>jinyintan</code></td><td><code>jyt</code></td><td>武汉</td><td>贵州省</td><td>武汉铁路局</td></tr>
    <tr><td><code>JTU</code></td><td>金坛</td><td><code>jintan</code></td><td><code>jt</code></td><td>常州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>JTX</code></td><td>阿木尔</td><td><code>amuer</code></td><td><code>ame</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>JUA</code></td><td>揭阳机场</td><td><code>jieyangjichang</code></td><td><code>jyjc</code></td><td>揭阳</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JUB</code></td><td>佳木斯西</td><td><code>jiamusixi</code></td><td><code>jmsx</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>JUG</code></td><td>进贤</td><td><code>jinxian</code></td><td><code>jx</code></td><td>南昌</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>JUH</code></td><td>江山</td><td><code>jiangshan</code></td><td><code>js</code></td><td>衢州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>JUK</code></td><td>嘉祥</td><td><code>jiaxiang</code></td><td><code>jx</code></td><td>济宁</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JUL</code></td><td>建安</td><td><code>jianan</code></td><td><code>ja</code></td><td>辽源</td><td>福建省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JUN</code></td><td>界首市</td><td><code>jieshoushi</code></td><td><code>jss</code></td><td>阜阳</td><td>安徽省</td><td>武汉铁路局</td></tr>
    <tr><td><code>JUS</code></td><td>建瓯西</td><td><code>jianouxi</code></td><td><code>jox</code></td><td>南平</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>JUT</code></td><td>碱厂</td><td><code>jianchang</code></td><td><code>jc</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>JVJ</code></td><td>镜铁山</td><td><code>jingtieshan</code></td><td><code>jts</code></td><td>嘉峪关</td><td>湖北省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JVK</code></td><td>即墨北</td><td><code>jimobei</code></td><td><code>jmb</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JVP</code></td><td>旧庄窝</td><td><code>jiuzhuangwo</code></td><td><code>jzw</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>JVS</code></td><td>建瓯</td><td><code>jianou</code></td><td><code>jo</code></td><td>南平</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>JVV</code></td><td>稷山</td><td><code>jishan</code></td><td><code>js</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>JWA</code></td><td>井湾</td><td><code>jingwan</code></td><td><code>jw</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JWE</code></td><td>犍为</td><td><code>qianwei</code></td><td><code>qwe</code></td><td>乐山</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>JWH</code></td><td>句容西</td><td><code>jurongxi</code></td><td><code>jrx</code></td><td>镇江</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>JWQ</code></td><td>江门东</td><td><code>jiangmendong</code></td><td><code>jmd</code></td><td>江门</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>JWX</code></td><td>吉文</td><td><code>jiwen</code></td><td><code>jw</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>JXA</code></td><td>张家界西</td><td><code>zhangjiajiexi</code></td><td><code>zjjx</code></td><td>张家界</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>JXB</code></td><td>鸡西</td><td><code>jixi</code></td><td><code>jx</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>JXF</code></td><td>郏县</td><td><code>jiaxian</code></td><td><code>jx</code></td><td>平顶山</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>JXG</code></td><td>进贤南</td><td><code>jinxiannan</code></td><td><code>jxn</code></td><td>南昌</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>JXH</code></td><td>嘉兴</td><td><code>jiaxing</code></td><td><code>jx</code></td><td>嘉兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>JXJ</code></td><td>靖远西</td><td><code>jingyuanxi</code></td><td><code>jyx</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JXK</code></td><td>胶州</td><td><code>jiaozhou</code></td><td><code>jz</code></td><td>青岛</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>JXP</code></td><td>晋州</td><td><code>jinzhou</code></td><td><code>jz</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>JXT</code></td><td>夹心子</td><td><code>jiaxinzi</code></td><td><code>jxz</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>JXV</code></td><td>介休</td><td><code>jiexiu</code></td><td><code>jx</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>JYA</code></td><td>揭阳</td><td><code>jieyang</code></td><td><code>jy</code></td><td>揭阳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>JYE</code></td><td>金阳</td><td><code>jinyang</code></td><td><code>jy</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>JYF</code></td><td>济源</td><td><code>jiyuan</code></td><td><code>jy</code></td><td>济源</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>JYH</code></td><td>缙云</td><td><code>jinyun</code></td><td><code>jy</code></td><td>丽水</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>JYJ</code></td><td>靖远</td><td><code>jingyuan</code></td><td><code>jy</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>JYK</code></td><td>巨野</td><td><code>juye</code></td><td><code>jy</code></td><td>菏泽</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JYL</code></td><td>靖宇</td><td><code>jingyu</code></td><td><code>jy</code></td><td>白山</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>JYN</code></td><td>太和北</td><td><code>taihebei</code></td><td><code>thb</code></td><td>阜阳</td><td>安徽省</td><td>武汉铁路局</td></tr>
    <tr><td><code>JYS</code></td><td>建阳</td><td><code>jianyang</code></td><td><code>jy</code></td><td>南平</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>JYZ</code></td><td>江永</td><td><code>jiangyong</code></td><td><code>jy</code></td><td>永州</td><td>湖南省</td><td>南宁铁路局</td></tr>
    <tr><td><code>JZD</code></td><td>锦州</td><td><code>jinzhou</code></td><td><code>jz</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>JZE</code></td><td>金华镇</td><td><code>jinhuazhen</code></td><td><code>jhz</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>JZH</code></td><td>金寨</td><td><code>jinzhai</code></td><td><code>jz</code></td><td>六安</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>JZK</code></td><td>胶州北</td><td><code>jiaozhoubei</code></td><td><code>jzb</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>JZS</code></td><td>建瓯东</td><td><code>jianoudong</code></td><td><code>jod</code></td><td>南平</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>JZT</code></td><td>金州</td><td><code>jinzhou</code></td><td><code>jz</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>JZV</code></td><td>晋中</td><td><code>jinzhong</code></td><td><code>jz</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>JZY</code></td><td>绛帐</td><td><code>jiangzhang</code></td><td><code>jz</code></td><td>宝鸡</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>KAB</code></td><td>奎山</td><td><code>kuishan</code></td><td><code>ks</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>KAH</code></td><td>苏州园区</td><td><code>suzhouyuanqu</code></td><td><code>szyq</code></td><td>苏州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>KAM</code></td><td>昆阳</td><td><code>kunyang</code></td><td><code>ky</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>KAN</code></td><td>黄冈东</td><td><code>huanggangdong</code></td><td><code>hgd</code></td><td>黄冈</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>KAQ</code></td><td>怀化南</td><td><code>huaihuanan</code></td><td><code>hhn</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KAT</code></td><td>开安</td><td><code>kaian</code></td><td><code>ka</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>KAW</code></td><td>开江南</td><td><code>kaijiangnan</code></td><td><code>kjn</code></td><td>达州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>KBF</code></td><td>开封北</td><td><code>kaifengbei</code></td><td><code>kfb</code></td><td>开封</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>KBJ</code></td><td>惠安堡</td><td><code>huianpu</code></td><td><code>hap</code></td><td>吴忠</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>KBK</code></td><td>灰埠</td><td><code>huibu</code></td><td><code>hb</code></td><td>青岛</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KBQ</code></td><td>沥林北</td><td><code>lilinbei</code></td><td><code>llb</code></td><td>惠州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KBT</code></td><td>花博山</td><td><code>huaboshan</code></td><td><code>hbs</code></td><td>丹东</td><td>山东省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>KBU</code></td><td>淮北西</td><td><code>huaibeixi</code></td><td><code>hbx</code></td><td>淮北</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>KBX</code></td><td>海林北</td><td><code>hailinbei</code></td><td><code>hlb</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>KCN</code></td><td>潢川</td><td><code>huangchuan</code></td><td><code>hc</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>KCP</code></td><td>康城</td><td><code>kangcheng</code></td><td><code>kc</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>KCQ</code></td><td>芙蓉南</td><td><code>furongnan</code></td><td><code>frn</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KCR</code></td><td>库车</td><td><code>kuche</code></td><td><code>kc</code></td><td>阿克苏</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>KDA</code></td><td>惠东</td><td><code>huidong</code></td><td><code>hd</code></td><td>惠州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KDC</code></td><td>昆都仑召</td><td><code>kundulunzhao</code></td><td><code>kdlz</code></td><td>包头</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>KDK</code></td><td>菏泽东</td><td><code>hezedong</code></td><td><code>hzd</code></td><td>菏泽</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KDQ</code></td><td>惠东南</td><td><code>huidongnan</code></td><td><code>hdn</code></td><td>惠州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KDT</code></td><td>宽甸</td><td><code>kuandian</code></td><td><code>kd</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>KDX</code></td><td>库都尔</td><td><code>kuduer</code></td><td><code>kde</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>KEA</code></td><td>科韵路</td><td><code>keyunlu</code></td><td><code>kyl</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KEP</code></td><td>官厅西</td><td><code>guantingxi</code></td><td><code>gtx</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>KEW</code></td><td>贵阳东</td><td><code>guiyangdong</code></td><td><code>gyd</code></td><td>贵阳</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KFF</code></td><td>开封</td><td><code>kaifeng</code></td><td><code>kf</code></td><td>开封</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>KFN</code></td><td>汉川北</td><td><code>hanchuanbei</code></td><td><code>hcb</code></td><td>汉川</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>KFQ</code></td><td>龙丰</td><td><code>longfeng</code></td><td><code>lf</code></td><td>惠州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KFW</code></td><td>龙里北</td><td><code>longlibei</code></td><td><code>llb</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KGN</code></td><td>黄冈</td><td><code>huanggang</code></td><td><code>hg</code></td><td>黄冈</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>KGQ</code></td><td>临高南</td><td><code>lingaonan</code></td><td><code>lgn</code></td><td>临高</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KHN</code></td><td>花湖</td><td><code>huahu</code></td><td><code>hh</code></td><td>黄石</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>KHQ</code></td><td>惠环</td><td><code>huihuan</code></td><td><code>hh</code></td><td>惠州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KHR</code></td><td>克拉玛依</td><td><code>kelamayi</code></td><td><code>klmy</code></td><td>克拉玛依</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>KHU</code></td><td>开化</td><td><code>kaihua</code></td><td><code>kh</code></td><td>衢州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>KHX</code></td><td>克一河</td><td><code>keyihe</code></td><td><code>kyh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>KIQ</code></td><td>暮云</td><td><code>muyun</code></td><td><code>my</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KIU</code></td><td>湖州南浔</td><td><code>huzhounanxun</code></td><td><code>hznx</code></td><td>湖州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>KIW</code></td><td>贵定县</td><td><code>guidingxian</code></td><td><code>gdx</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KJB</code></td><td>康金井</td><td><code>kangjinjing</code></td><td><code>kjj</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>KJQ</code></td><td>九郎山</td><td><code>jiulangshan</code></td><td><code>jls</code></td><td>株洲</td><td>广西壮族自治区</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KJU</code></td><td>含山</td><td><code>hanshan</code></td><td><code>hs</code></td><td>马鞍山</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>KJW</code></td><td>都匀东</td><td><code>duyundong</code></td><td><code>dyd</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KKQ</code></td><td>陈江南</td><td><code>chenjiangnan</code></td><td><code>cjn</code></td><td>惠州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KKW</code></td><td>三都县</td><td><code>sanduxian</code></td><td><code>sdx</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KLC</code></td><td>开鲁</td><td><code>kailu</code></td><td><code>kl</code></td><td>通辽</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>KLD</code></td><td>库伦</td><td><code>kulun</code></td><td><code>kl</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>KLH</code></td><td>六合</td><td><code>liuhe</code></td><td><code>lh</code></td><td>南京</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>KLJ</code></td><td>河东里</td><td><code>hedongli</code></td><td><code>hdl</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>KLQ</code></td><td>黄流</td><td><code>huangliu</code></td><td><code>hl</code></td><td>乐东</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KLR</code></td><td>库尔勒</td><td><code>kuerle</code></td><td><code>kel</code></td><td>库尔勒</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>KLV</code></td><td>岢岚</td><td><code>kelan</code></td><td><code>kl</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>KLW</code></td><td>凯里</td><td><code>kaili</code></td><td><code>kl</code></td><td>凯里</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KLY</code></td><td>黄陵</td><td><code>huangling</code></td><td><code>hl</code></td><td>延安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>KMM</code></td><td>昆明</td><td><code>kunming</code></td><td><code>km</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>KMQ</code></td><td>鲘门</td><td><code>houmen</code></td><td><code>hm</code></td><td>汕尾</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KNA</code></td><td>惠州南</td><td><code>huizhounan</code></td><td><code>hzn</code></td><td>惠州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KNB</code></td><td>桦南东</td><td><code>huanandong</code></td><td><code>hnd</code></td><td>桦南</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>KNH</code></td><td>昆山南</td><td><code>kunshannan</code></td><td><code>ksn</code></td><td>苏州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>KNJ</code></td><td>惠农南</td><td><code>huinongnan</code></td><td><code>hnn</code></td><td>石嘴山</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>KNN</code></td><td>花山南</td><td><code>huashannan</code></td><td><code>hsn</code></td><td>武汉</td><td>安徽省</td><td>武汉铁路局</td></tr>
    <tr><td><code>KNQ</code></td><td>惠阳</td><td><code>huiyang</code></td><td><code>hy</code></td><td>惠州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KNW</code></td><td>从江</td><td><code>congjiang</code></td><td><code>cj</code></td><td>凯里</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KOB</code></td><td>克东</td><td><code>kedong</code></td><td><code>kd</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>KOH</code></td><td>黄口</td><td><code>huangkou</code></td><td><code>hk</code></td><td>宿州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>KOM</code></td><td>昆明南</td><td><code>kunmingnan</code></td><td><code>kmn</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>KOP</code></td><td>崇礼</td><td><code>chongli</code></td><td><code>cl</code></td><td>张家口</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>KOQ</code></td><td>大朗镇</td><td><code>dalangzhen</code></td><td><code>dlz</code></td><td>东莞</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KPM</code></td><td>茅草坪</td><td><code>maocaoping</code></td><td><code>mcp</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>KPQ</code></td><td>银瓶</td><td><code>yinping</code></td><td><code>yp</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KQQ</code></td><td>田心东</td><td><code>tianxindong</code></td><td><code>txd</code></td><td>株洲</td><td>江西省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KQW</code></td><td>贵阳北</td><td><code>guiyangbei</code></td><td><code>gyb</code></td><td>贵阳</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KQX</code></td><td>喀喇其</td><td><code>kalaqi</code></td><td><code>klq</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>KRN</code></td><td>华容南</td><td><code>huarongnan</code></td><td><code>hrn</code></td><td>鄂州</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>KRQ</code></td><td>大丰</td><td><code>dafeng</code></td><td><code>df</code></td><td>株洲</td><td>江苏省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KRW</code></td><td>洛湾三江</td><td><code>luowansanjiang</code></td><td><code>lwsj</code></td><td>贵阳</td><td>广西壮族自治区</td><td>成都铁路局</td></tr>
    <tr><td><code>KSB</code></td><td>克山</td><td><code>keshan</code></td><td><code>ks</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>KSH</code></td><td>昆山</td><td><code>kunshan</code></td><td><code>ks</code></td><td>苏州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>KSN</code></td><td>黄石北</td><td><code>huangshibei</code></td><td><code>hsb</code></td><td>黄石</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>KSQ</code></td><td>狮山</td><td><code>shishan</code></td><td><code>ss</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KSR</code></td><td>喀什</td><td><code>kashi</code></td><td><code>ks</code></td><td>喀什</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>KTQ</code></td><td>葵潭</td><td><code>kuitan</code></td><td><code>kt</code></td><td>揭阳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KTR</code></td><td>奎屯</td><td><code>kuitun</code></td><td><code>kt</code></td><td>伊宁</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>KTT</code></td><td>通榆</td><td><code>tongyu</code></td><td><code>ty</code></td><td>白城</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>KUM</code></td><td>开远南</td><td><code>kaiyuannan</code></td><td><code>kyn</code></td><td>蒙自</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>KUQ</code></td><td>松山湖北</td><td><code>songshanhubei</code></td><td><code>sshb</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KUX</code></td><td>横道河子东</td><td><code>hengdaohezidong</code></td><td><code>hdhzd</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>KVQ</code></td><td>株洲南</td><td><code>zhuzhounan</code></td><td><code>zzn</code></td><td>株洲</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KVW</code></td><td>开阳</td><td><code>kaiyang</code></td><td><code>ky</code></td><td>贵阳</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>KWQ</code></td><td>昭山</td><td><code>zhaoshan</code></td><td><code>zs</code></td><td>湘潭</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KXH</code></td><td>铜陵北</td><td><code>tonglingbei</code></td><td><code>tlb</code></td><td>铜陵</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>KXJ</code></td><td>环县</td><td><code>huanxian</code></td><td><code>hx</code></td><td>庆阳</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>KXN</code></td><td>黄冈西</td><td><code>huanggangxi</code></td><td><code>hgx</code></td><td>黄冈</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>KXQ</code></td><td>荷塘</td><td><code>hetang</code></td><td><code>ht</code></td><td>湘潭</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KXT</code></td><td>开原西</td><td><code>kaiyuanxi</code></td><td><code>kyx</code></td><td>铁岭</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>KXY</code></td><td>鄠邑</td><td><code>huyi</code></td><td><code>hyi</code></td><td>西安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>KXZ</code></td><td>康熙岭</td><td><code>kangxiling</code></td><td><code>kxl</code></td><td>钦州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>KYB</code></td><td>呼兰北</td><td><code>hulanbei</code></td><td><code>hlb</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>KYH</code></td><td>江阴</td><td><code>jiangyin</code></td><td><code>jy</code></td><td>无锡</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>KYK</code></td><td>海阳</td><td><code>haiyang</code></td><td><code>hy</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>KYT</code></td><td>开原</td><td><code>kaiyuan</code></td><td><code>ky</code></td><td>铁岭</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>KZK</code></td><td>日照西</td><td><code>rizhaoxi</code></td><td><code>rzx</code></td><td>日照</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>KZP</code></td><td>康庄</td><td><code>kangzhuang</code></td><td><code>kz</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>KZQ</code></td><td>云山</td><td><code>yunshan</code></td><td><code>ys</code></td><td>惠州</td><td>甘肃省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>KZT</code></td><td>喀左</td><td><code>kazuo</code></td><td><code>kz</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>KZW</code></td><td>蓬溪</td><td><code>pengxi</code></td><td><code>px</code></td><td>遂宁</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>LAA</code></td><td>陆丰南</td><td><code>lufengnan</code></td><td><code>lfn</code></td><td>汕尾</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>LAB</code></td><td>拉林</td><td><code>lalin</code></td><td><code>ll</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LAE</code></td><td>芦官</td><td><code>luguan</code></td><td><code>lg</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>LAF</code></td><td>鲁山</td><td><code>lushan</code></td><td><code>ls</code></td><td>平顶山</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LAG</code></td><td>龙市</td><td><code>longshi</code></td><td><code>ls</code></td><td>吉安</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>LAJ</code></td><td>兰州西</td><td><code>lanzhouxi</code></td><td><code>lzx</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LAP</code></td><td>良乡</td><td><code>liangxiang</code></td><td><code>lx</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>LAQ</code></td><td>涟源</td><td><code>lianyuan</code></td><td><code>ly</code></td><td>娄底</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LAR</code></td><td>轮台</td><td><code>luntai</code></td><td><code>lt</code></td><td>库尔勒</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>LAS</code></td><td>龙山镇</td><td><code>longshanzhen</code></td><td><code>lsz</code></td><td>漳州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>LAX</code></td><td>老莱</td><td><code>laolai</code></td><td><code>ll</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>LBA</code></td><td>龙山北</td><td><code>longshanbei</code></td><td><code>lsb</code></td><td>吉首</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>LBE</code></td><td>冷坝</td><td><code>lengba</code></td><td><code>lb</code></td><td>六盘水</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>LBF</code></td><td>灵宝</td><td><code>lingbao</code></td><td><code>lb</code></td><td>三门峡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LBG</code></td><td>龙南东</td><td><code>longnandong</code></td><td><code>lnd</code></td><td>赣州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>LBI</code></td><td>廊坊北</td><td><code>langfangbei</code></td><td><code>lfb</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>LBK</code></td><td>莱西</td><td><code>laixi</code></td><td><code>lx</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LBM</code></td><td>龙塘坝</td><td><code>longtangba</code></td><td><code>ltb</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LBN</code></td><td>漯河西</td><td><code>luohexi</code></td><td><code>lhx</code></td><td>漯河</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>LBT</code></td><td>林盛堡</td><td><code>linshengpu</code></td><td><code>lsp</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>LCA</code></td><td>龙川西</td><td><code>longchuanxi</code></td><td><code>lcx</code></td><td>河源</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>LCF</code></td><td>绿博园</td><td><code>lvboyuan</code></td><td><code>lby</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LCG</code></td><td>临川</td><td><code>linchuan</code></td><td><code>lc</code></td><td>临川</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>LCK</code></td><td>蓝村</td><td><code>lancun</code></td><td><code>lc</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LCN</code></td><td>利川</td><td><code>lichuan</code></td><td><code>lc</code></td><td>恩施</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>LCQ</code></td><td>乐昌</td><td><code>lechang</code></td><td><code>lc</code></td><td>韶关</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LCW</code></td><td>隆昌</td><td><code>longchang</code></td><td><code>lc</code></td><td>内江</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>LDA</code></td><td>陆丰东</td><td><code>lufengdong</code></td><td><code>lfd</code></td><td>汕尾</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>LDD</code></td><td>凌源东</td><td><code>lingyuandong</code></td><td><code>lyd</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>LDE</code></td><td>六盘水东</td><td><code>liupanshuidong</code></td><td><code>lpsd</code></td><td>六盘水</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>LDF</code></td><td>洛阳东</td><td><code>luoyangdong</code></td><td><code>lyd</code></td><td>洛阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LDH</code></td><td>溧水</td><td><code>lishui</code></td><td><code>ls</code></td><td>南京</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>LDJ</code></td><td>临泽南</td><td><code>linzenan</code></td><td><code>lzn</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LDL</code></td><td>鹿道</td><td><code>ludao</code></td><td><code>ld</code></td><td>牡丹江</td><td>黑龙江省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>LDO</code></td><td>乐都</td><td><code>ledu</code></td><td><code>ld</code></td><td>海东</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>LDP</code></td><td>梁底下</td><td><code>liangdixia</code></td><td><code>ldx</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>LDQ</code></td><td>娄底</td><td><code>loudi</code></td><td><code>ld</code></td><td>娄底</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LDY</code></td><td>两当</td><td><code>liangdang</code></td><td><code>ld</code></td><td>陇南</td><td>甘肃省</td><td>西安铁路局</td></tr>
    <tr><td><code>LEA</code></td><td>乐同</td><td><code>letong</code></td><td><code>lt</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>LEH</code></td><td>溧阳</td><td><code>liyang</code></td><td><code>ly</code></td><td>常州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>LEJ</code></td><td>临泽</td><td><code>linze</code></td><td><code>lz</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LEM</code></td><td>拉鲊</td><td><code>lazha</code></td><td><code>lz</code></td><td>攀枝花</td><td>四川省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LEQ</code></td><td>澧县北</td><td><code>lixianbei</code></td><td><code>lxb</code></td><td>常德</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>LET</code></td><td>李石寨</td><td><code>lishizhai</code></td><td><code>lsz</code></td><td>抚顺</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>LEX</code></td><td>六合镇</td><td><code>liuhezhen</code></td><td><code>lhz</code></td><td>齐齐哈尔</td><td>江苏省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>LFA</code></td><td>来凤</td><td><code>laifeng</code></td><td><code>lf</code></td><td>恩施</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>LFI</code></td><td>廊坊西</td><td><code>langfangxi</code></td><td><code>lfx</code></td><td>廊坊</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>LFN</code></td><td>武汉东</td><td><code>wuhandong</code></td><td><code>whd</code></td><td>武汉</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>LFP</code></td><td>广阳</td><td><code>guangyang</code></td><td><code>gy</code></td><td>廊坊</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>LFV</code></td><td>临汾</td><td><code>linfen</code></td><td><code>lf</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>LFX</code></td><td>大庆东</td><td><code>daqingdong</code></td><td><code>dqd</code></td><td>大庆</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>LGB</code></td><td>拉古</td><td><code>lagu</code></td><td><code>lg</code></td><td>牡丹江</td><td>辽宁省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LGJ</code></td><td>龙沟</td><td><code>longgou</code></td><td><code>lg</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LGK</code></td><td>陵城</td><td><code>lingcheng</code></td><td><code>lc</code></td><td>德州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LGM</code></td><td>龙骨甸</td><td><code>longgudian</code></td><td><code>lgd</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LGP</code></td><td>良各庄</td><td><code>lianggezhuang</code></td><td><code>lgz</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>LGT</code></td><td>连山关</td><td><code>lianshanguan</code></td><td><code>lsg</code></td><td>本溪</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>LGY</code></td><td>礼泉</td><td><code>liquan</code></td><td><code>lq</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>LHA</code></td><td>隆回</td><td><code>longhui</code></td><td><code>lh</code></td><td>邵阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LHB</code></td><td>莲江口</td><td><code>lianjiangkou</code></td><td><code>ljk</code></td><td>佳木斯</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>LHC</code></td><td>临河</td><td><code>linhe</code></td><td><code>lh</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>LHE</code></td><td>珞璜东</td><td><code>luohuangdong</code></td><td><code>lhd</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>LHM</code></td><td>丽江</td><td><code>lijiang</code></td><td><code>lj</code></td><td>丽江</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LHP</code></td><td>龙华</td><td><code>longhua</code></td><td><code>lh</code></td><td>衡水</td><td>海南省</td><td>北京铁路局</td></tr>
    <tr><td><code>LHU</code></td><td>临海南</td><td><code>linhainan</code></td><td><code>lhn</code></td><td>台州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>LHV</code></td><td>吕梁</td><td><code>lvliang</code></td><td><code>ll</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>LHX</code></td><td>拉哈</td><td><code>laha</code></td><td><code>lh</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>LIE</code></td><td>龙兴</td><td><code>longxing</code></td><td><code>lx</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>LIJ</code></td><td>李家坪</td><td><code>lijiaping</code></td><td><code>ljp</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LIO</code></td><td>朗县</td><td><code>langxian</code></td><td><code>lx</code></td><td>朗县</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>LIP</code></td><td>临水</td><td><code>linshui</code></td><td><code>ls</code></td><td>邯郸</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>LIQ</code></td><td>陵水</td><td><code>lingshui</code></td><td><code>ls</code></td><td>陵水</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LIU</code></td><td>涟水</td><td><code>lianshui</code></td><td><code>ls</code></td><td>淮安</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>LIW</code></td><td>六枝</td><td><code>liuzhi</code></td><td><code>lz</code></td><td>六盘水</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>LIY</code></td><td>临潼</td><td><code>lintong</code></td><td><code>lt</code></td><td>西安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>LIZ</code></td><td>鹿寨</td><td><code>luzhai</code></td><td><code>lz</code></td><td>柳州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>LJB</code></td><td>李家</td><td><code>lijia</code></td><td><code>lj</code></td><td>黑河</td><td>山东省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LJL</code></td><td>龙井</td><td><code>longjing</code></td><td><code>lj</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>LJP</code></td><td>廊坊</td><td><code>langfang</code></td><td><code>lf</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>LJW</code></td><td>罗江</td><td><code>luojiang</code></td><td><code>lj</code></td><td>德阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>LJX</code></td><td>龙江</td><td><code>longjiang</code></td><td><code>lj</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>LJZ</code></td><td>廉江</td><td><code>lianjiang</code></td><td><code>lj</code></td><td>湛江</td><td>广东省</td><td>南宁铁路局</td></tr>
    <tr><td><code>LKB</code></td><td>林口</td><td><code>linkou</code></td><td><code>lk</code></td><td>林口</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LKF</code></td><td>兰考</td><td><code>lankao</code></td><td><code>lk</code></td><td>开封</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LKG</code></td><td>乐平北</td><td><code>lepingbei</code></td><td><code>lpb</code></td><td>景德镇</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>LKQ</code></td><td>路口铺</td><td><code>lukoupu</code></td><td><code>lkp</code></td><td>岳阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LKS</code></td><td>连江</td><td><code>lianjiang</code></td><td><code>lj</code></td><td>福州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>LKT</code></td><td>牛河梁</td><td><code>niuheliang</code></td><td><code>nhl</code></td><td>朝阳</td><td>河北省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>LKU</code></td><td>龙游北</td><td><code>longyoubei</code></td><td><code>lyb</code></td><td>衢州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>LKV</code></td><td>柳林南</td><td><code>liulinnan</code></td><td><code>lln</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>LKZ</code></td><td>陆川</td><td><code>luchuan</code></td><td><code>lc</code></td><td>玉林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>LLB</code></td><td>兰棱</td><td><code>lanling</code></td><td><code>ll</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LLF</code></td><td>洛阳龙门</td><td><code>luoyanglongmen</code></td><td><code>lylm</code></td><td>洛阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LLG</code></td><td>醴陵</td><td><code>liling</code></td><td><code>ll</code></td><td>株洲</td><td>湖南省</td><td>南昌铁路局</td></tr>
    <tr><td><code>LLH</code></td><td>南陵</td><td><code>nanling</code></td><td><code>nl</code></td><td>芜湖</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>LLQ</code></td><td>陆丰</td><td><code>lufeng</code></td><td><code>lf</code></td><td>汕尾</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LMH</code></td><td>龙游</td><td><code>longyou</code></td><td><code>ly</code></td><td>衢州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>LMJ</code></td><td>洛门</td><td><code>luomen</code></td><td><code>lm</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LMK</code></td><td>梁山</td><td><code>liangshan</code></td><td><code>ls</code></td><td>济宁</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LMU</code></td><td>芦庙</td><td><code>lumiao</code></td><td><code>lm</code></td><td>亳州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>LNB</code></td><td>兰岗</td><td><code>langang</code></td><td><code>lg</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LNE</code></td><td>珞璜南</td><td><code>luohuangnan</code></td><td><code>lhn</code></td><td>江津</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>LNF</code></td><td>临颍</td><td><code>linying</code></td><td><code>ly</code></td><td>漯河</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LNJ</code></td><td>灵武</td><td><code>lingwu</code></td><td><code>lw</code></td><td>灵武</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>LNK</code></td><td>利津南</td><td><code>lijinnan</code></td><td><code>ljn</code></td><td>东营</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LNL</code></td><td>柳河</td><td><code>liuhe</code></td><td><code>lh</code></td><td>通化</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>LNR</code></td><td>柳园南</td><td><code>liuyuannan</code></td><td><code>lyn</code></td><td>酒泉</td><td>甘肃省</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>LOE</code></td><td>六枝南</td><td><code>liuzhinan</code></td><td><code>lzn</code></td><td>六盘水</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>LOH</code></td><td>泾县</td><td><code>jingxian</code></td><td><code>jx</code></td><td>宣城</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>LOM</code></td><td>芦沟</td><td><code>lugou</code></td><td><code>lg</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LON</code></td><td>漯河</td><td><code>luohe</code></td><td><code>lh</code></td><td>漯河</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>LOU</code></td><td>临泉</td><td><code>linquan</code></td><td><code>lq</code></td><td>阜阳</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>LPE</code></td><td>梁平南</td><td><code>liangpingnan</code></td><td><code>lpn</code></td><td>梁平</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>LPF</code></td><td>灵宝西</td><td><code>lingbaoxi</code></td><td><code>lbx</code></td><td>三门峡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LPG</code></td><td>乐平市</td><td><code>lepingshi</code></td><td><code>lps</code></td><td>景德镇</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>LPM</code></td><td>罗平</td><td><code>luoping</code></td><td><code>lp</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LPP</code></td><td>落坡岭</td><td><code>luopoling</code></td><td><code>lpl</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>LPQ</code></td><td>耒阳西</td><td><code>leiyangxi</code></td><td><code>lyx</code></td><td>衡阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LPU</code></td><td>利辛</td><td><code>lixin</code></td><td><code>lx</code></td><td>亳州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>LQJ</code></td><td>兰州新区</td><td><code>lanzhouxinqu</code></td><td><code>lzxq</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LQL</code></td><td>临江</td><td><code>linjiang</code></td><td><code>lj</code></td><td>白山</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>LQM</code></td><td>禄丰南</td><td><code>lufengnan</code></td><td><code>lfn</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LQU</code></td><td>龙桥</td><td><code>longqiao</code></td><td><code>lq</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>LRB</code></td><td>林口南</td><td><code>linkounan</code></td><td><code>lkn</code></td><td>林口</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>LRC</code></td><td>林东</td><td><code>lindong</code></td><td><code>ld</code></td><td>赤峰</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>LRJ</code></td><td>狼尾山</td><td><code>langweishan</code></td><td><code>lws</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LRM</code></td><td>陆良</td><td><code>luliang</code></td><td><code>ll</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LRN</code></td><td>罗山</td><td><code>luoshan</code></td><td><code>ls</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>LRT</code></td><td>亮甲店</td><td><code>liangjiadian</code></td><td><code>ljd</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>LRY</code></td><td>洛川北</td><td><code>luochuanbei</code></td><td><code>lcb</code></td><td>延安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>LSB</code></td><td>梨树镇</td><td><code>lishuzhen</code></td><td><code>lsz</code></td><td>鸡西</td><td>吉林省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LSE</code></td><td>娄山关南</td><td><code>loushanguannan</code></td><td><code>lsgn</code></td><td>遵义</td><td>山东省</td><td>成都铁路局</td></tr>
    <tr><td><code>LSG</code></td><td>庐山</td><td><code>lushan</code></td><td><code>ls</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>LSO</code></td><td>拉萨</td><td><code>lasa</code></td><td><code>ls</code></td><td>拉萨</td><td>西藏自治区</td><td>青藏铁路公司</td></tr>
    <tr><td><code>LST</code></td><td>旅顺</td><td><code>lvshun</code></td><td><code>ls</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>LSV</code></td><td>灵石</td><td><code>lingshi</code></td><td><code>ls</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>LSZ</code></td><td>鹿寨北</td><td><code>luzhaibei</code></td><td><code>lzb</code></td><td>柳州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>LTJ</code></td><td>骆驼巷</td><td><code>luotuoxiang</code></td><td><code>ltx</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LTP</code></td><td>芦台</td><td><code>lutai</code></td><td><code>lt</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>LTQ</code></td><td>寮步</td><td><code>liaobu</code></td><td><code>lb</code></td><td>东莞</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LTU</code></td><td>练塘</td><td><code>liantang</code></td><td><code>lt</code></td><td>上海</td><td>上海市</td><td class="td-empty"></td></tr>
    <tr><td><code>LTY</code></td><td>洛川</td><td><code>luochuan</code></td><td><code>lc</code></td><td>延安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>LTZ</code></td><td>黎塘</td><td><code>litang</code></td><td><code>lt</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>LUE</code></td><td>泸州</td><td><code>luzhou</code></td><td><code>lz</code></td><td>泸州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>LUF</code></td><td>兰考南</td><td><code>lankaonan</code></td><td><code>lkn</code></td><td>开封</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LUG</code></td><td>芦溪</td><td><code>luxi</code></td><td><code>lx</code></td><td>芦溪</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>LUK</code></td><td>临邑</td><td><code>linyi</code></td><td><code>ly</code></td><td>德州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LUM</code></td><td>乐善村</td><td><code>leshancun</code></td><td><code>lsc</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LUQ</code></td><td>龙川</td><td><code>longchuan</code></td><td><code>lc</code></td><td>河源</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LUU</code></td><td>庐江西</td><td><code>lujiangxi</code></td><td><code>ljx</code></td><td>合肥</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>LUV</code></td><td>临县</td><td><code>linxian</code></td><td><code>lx</code></td><td>吕梁</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>LVA</code></td><td>罗浮山</td><td><code>luofushan</code></td><td><code>lfs</code></td><td>惠州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>LVB</code></td><td>龙塘镇</td><td><code>longtangzhen</code></td><td><code>ltz</code></td><td>清远</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>LVJ</code></td><td>兰州东</td><td><code>lanzhoudong</code></td><td><code>lzd</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LVK</code></td><td>临沂</td><td><code>linyi</code></td><td><code>ly</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LVM</code></td><td>鲁番</td><td><code>lufan</code></td><td><code>lf</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>LVO</code></td><td>海东</td><td><code>haidong</code></td><td><code>hd</code></td><td>海东</td><td>青海省</td><td class="td-empty"></td></tr>
    <tr><td><code>LVP</code></td><td>六道河子</td><td><code>liudaohezi</code></td><td><code>ldhz</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>LVR</code></td><td>洛浦</td><td><code>luopu</code></td><td><code>lp</code></td><td>和田</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>LVS</code></td><td>罗源</td><td><code>luoyuan</code></td><td><code>ly</code></td><td>福州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>LVT</code></td><td>刘家河</td><td><code>liujiahe</code></td><td><code>ljh</code></td><td>丹东</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>LVU</code></td><td>龙泉市</td><td><code>longquanshi</code></td><td><code>lqs</code></td><td>丽水</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>LVV</code></td><td>灵丘</td><td><code>lingqiu</code></td><td><code>lq</code></td><td>大同</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>LVZ</code></td><td>濑湍</td><td><code>laituan</code></td><td><code>lt</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>LWH</code></td><td>兰溪</td><td><code>lanxi</code></td><td><code>lx</code></td><td>金华</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>LWJ</code></td><td>绿化</td><td><code>lvhua</code></td><td><code>lh</code></td><td>嘉峪关</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LWK</code></td><td>莱芜东</td><td><code>laiwudong</code></td><td><code>lwd</code></td><td>济南</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LWQ</code></td><td>临澧西</td><td><code>linlixi</code></td><td><code>llx</code></td><td>常德</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>LXB</code></td><td>朗乡</td><td><code>langxiang</code></td><td><code>lx</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LXC</code></td><td>林西</td><td><code>linxi</code></td><td><code>lx</code></td><td>赤峰</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>LXE</code></td><td>泸县</td><td><code>luxian</code></td><td><code>lx</code></td><td>泸州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>LXI</code></td><td>礼贤</td><td><code>lixian</code></td><td><code>lx</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>LXJ</code></td><td>陇西</td><td><code>longxi</code></td><td><code>lx</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>LXK</code></td><td>莱西南</td><td><code>laixinan</code></td><td><code>lxn</code></td><td>青岛</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>LXM</code></td><td>临沧</td><td><code>lincang</code></td><td><code>lc</code></td><td>临沧</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>LXQ</code></td><td>临湘</td><td><code>linxiang</code></td><td><code>lx</code></td><td>岳阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LXU</code></td><td>郎溪南</td><td><code>langxinan</code></td><td><code>lxn</code></td><td>宣城</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>LXV</code></td><td>临汾西</td><td><code>linfenxi</code></td><td><code>lfx</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>LXX</code></td><td>林海</td><td><code>linhai</code></td><td><code>lh</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>LXY</code></td><td>陇县</td><td><code>longxian</code></td><td><code>lx</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>LYD</code></td><td>凌源</td><td><code>lingyuan</code></td><td><code>ly</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>LYF</code></td><td>洛阳</td><td><code>luoyang</code></td><td><code>ly</code></td><td>洛阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>LYK</code></td><td>莱阳</td><td><code>laiyang</code></td><td><code>ly</code></td><td>烟台</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>LYL</code></td><td>辽源</td><td><code>liaoyuan</code></td><td><code>ly</code></td><td>辽源</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>LYP</code></td><td>涞源</td><td><code>laiyuan</code></td><td><code>ly</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>LYQ</code></td><td>耒阳</td><td><code>leiyang</code></td><td><code>ly</code></td><td>衡阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>LYS</code></td><td>龙岩</td><td><code>longyan</code></td><td><code>ly</code></td><td>龙岩</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>LYT</code></td><td>辽阳</td><td><code>liaoyang</code></td><td><code>ly</code></td><td>辽阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>LYU</code></td><td>龙游南</td><td><code>longyounan</code></td><td><code>lyn</code></td><td>衢州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>LYY</code></td><td>略阳</td><td><code>lueyang</code></td><td><code>ly</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>LZA</code></td><td>龙镇</td><td><code>longzhen</code></td><td><code>lz</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>LZD</code></td><td>辽中</td><td><code>liaozhong</code></td><td><code>lz</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>LZE</code></td><td>阆中</td><td><code>langzhong</code></td><td><code>lz</code></td><td>南充</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>LZJ</code></td><td>兰州</td><td><code>lanzhou</code></td><td><code>lz</code></td><td>兰州</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>LZO</code></td><td>林芝</td><td><code>linzhi</code></td><td><code>lz</code></td><td>林芝</td><td>西藏自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>LZS</code></td><td>来舟</td><td><code>laizhou</code></td><td><code>lz</code></td><td>来舟</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>LZU</code></td><td>兰溪东</td><td><code>lanxidong</code></td><td><code>lxd</code></td><td>金华</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>LZZ</code></td><td>柳州</td><td><code>liuzhou</code></td><td><code>lz</code></td><td>柳州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>MAB</code></td><td>麻山</td><td><code>mashan</code></td><td><code>ms</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MAE</code></td><td>马鞍</td><td><code>maan</code></td><td><code>ma</code></td><td>南充</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>MAH</code></td><td>马鞍山</td><td><code>maanshan</code></td><td><code>mas</code></td><td>马鞍山</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>MAP</code></td><td>庙城</td><td><code>miaocheng</code></td><td><code>mc</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>MAZ</code></td><td>马山县</td><td><code>mashanxian</code></td><td><code>msx</code></td><td>南宁</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>MBJ</code></td><td>民乐</td><td><code>minle</code></td><td><code>ml</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>MBK</code></td><td>牟平</td><td><code>muping</code></td><td><code>mp</code></td><td>烟台</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>MBN</code></td><td>麻城北</td><td><code>machengbei</code></td><td><code>mcb</code></td><td>黄冈</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>MBS</code></td><td>闽清北</td><td><code>minqingbei</code></td><td><code>mqb</code></td><td>福州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>MBY</code></td><td>毛坝</td><td><code>maoba</code></td><td><code>mb</code></td><td>达州</td><td>四川省</td><td>西安铁路局</td></tr>
    <tr><td><code>MCF</code></td><td>渑池</td><td><code>mianchi</code></td><td><code>mc</code></td><td>三门峡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>MCL</code></td><td>明城</td><td><code>mingcheng</code></td><td><code>mc</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>MCN</code></td><td>麻城</td><td><code>macheng</code></td><td><code>mc</code></td><td>黄冈</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>MCU</code></td><td>蒙城</td><td><code>mengcheng</code></td><td><code>mc</code></td><td>亳州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>MDB</code></td><td>牡丹江</td><td><code>mudanjiang</code></td><td><code>mdj</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MDE</code></td><td>米易东</td><td><code>miyidong</code></td><td><code>myd</code></td><td>攀枝花</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>MDK</code></td><td>济南东</td><td><code>jinandong</code></td><td><code>jnd</code></td><td>济南</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>MDN</code></td><td>明港东</td><td><code>minggangdong</code></td><td><code>mgd</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>MDQ</code></td><td>茂名</td><td><code>maoming</code></td><td><code>mm</code></td><td>茂名</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>MDX</code></td><td>免渡河</td><td><code>mianduhe</code></td><td><code>mdh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>MEB</code></td><td>美溪</td><td><code>meixi</code></td><td><code>mx</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MEY</code></td><td>米脂</td><td><code>mizhi</code></td><td><code>mz</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>MFQ</code></td><td>明珠</td><td><code>mingzhu</code></td><td><code>mz</code></td><td>珠海</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>MFR</code></td><td>民丰</td><td><code>minfeng</code></td><td><code>mf</code></td><td>和田</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>MGB</code></td><td>孟家岗</td><td><code>mengjiagang</code></td><td><code>mjg</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MGE</code></td><td>孟关</td><td><code>mengguan</code></td><td><code>mg</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>MGH</code></td><td>明光</td><td><code>mingguang</code></td><td><code>mg</code></td><td>滁州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>MGM</code></td><td>马龙</td><td><code>malong</code></td><td><code>ml</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>MGN</code></td><td>明港</td><td><code>minggang</code></td><td><code>mg</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>MGY</code></td><td>毛坝关</td><td><code>maobaguan</code></td><td><code>mbg</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>MHB</code></td><td>马莲河</td><td><code>malianhe</code></td><td><code>mlh</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MHL</code></td><td>梅河口</td><td><code>meihekou</code></td><td><code>mhk</code></td><td>通化</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>MHM</code></td><td>磨憨</td><td><code>mohan</code></td><td><code>mh</code></td><td>勐腊</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>MHN</code></td><td>毛陈</td><td><code>maochen</code></td><td><code>mc</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>MHQ</code></td><td>美兰</td><td><code>meilan</code></td><td><code>ml</code></td><td>海口</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>MHX</code></td><td>满归</td><td><code>mangui</code></td><td><code>mg</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>MHY</code></td><td>漫川关</td><td><code>manchuanguan</code></td><td><code>mcg</code></td><td>商洛</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>MHZ</code></td><td>马皇</td><td><code>mahuang</code></td><td><code>mh</code></td><td>钦州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>MIA</code></td><td>麻涌</td><td><code>machong</code></td><td><code>mc</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>MIF</code></td><td>民权北</td><td><code>minquanbei</code></td><td><code>mqb</code></td><td>商丘</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>MIK</code></td><td>济宁北</td><td><code>jiningbei</code></td><td><code>jnb</code></td><td>济宁</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>MIN</code></td><td>京山南</td><td><code>jingshannan</code></td><td><code>jsn</code></td><td>京山</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>MIO</code></td><td>米林</td><td><code>milin</code></td><td><code>ml</code></td><td>米林</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>MIR</code></td><td>米兰</td><td><code>milan</code></td><td><code>ml</code></td><td>库尔勒</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>MJM</code></td><td>墨江</td><td><code>mojiang</code></td><td><code>mj</code></td><td>墨江</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>MJN</code></td><td>闵集</td><td><code>minji</code></td><td><code>mj</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>MJP</code></td><td>安匠</td><td><code>anjiang</code></td><td><code>aj</code></td><td>承德</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>MJT</code></td><td>马三家</td><td><code>masanjia</code></td><td><code>msj</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>MLB</code></td><td>穆棱</td><td><code>muling</code></td><td><code>ml</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MLD</code></td><td>茂林</td><td><code>maolin</code></td><td><code>ml</code></td><td>四平</td><td>黑龙江省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>MLM</code></td><td>弥勒</td><td><code>mile</code></td><td><code>ml</code></td><td>蒙自</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>MLQ</code></td><td>汨罗</td><td><code>miluo</code></td><td><code>ml</code></td><td>岳阳</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>MLR</code></td><td>马兰</td><td><code>malan</code></td><td><code>ml</code></td><td>库尔勒</td><td>山西省</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>MLX</code></td><td>满洲里</td><td><code>manzhouli</code></td><td><code>mzl</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>MLY</code></td><td>麻柳</td><td><code>maliu</code></td><td><code>ml</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>MLZ</code></td><td>茅岭</td><td><code>maoling</code></td><td><code>ml</code></td><td>防城港</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>MMZ</code></td><td>茂名西</td><td><code>maomingxi</code></td><td><code>mmx</code></td><td>茂名</td><td>广东省</td><td>南宁铁路局</td></tr>
    <tr><td><code>MNE</code></td><td>绵竹南</td><td><code>mianzhunan</code></td><td><code>mzn</code></td><td>德阳</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>MNF</code></td><td>渑池南</td><td><code>mianchinan</code></td><td><code>mcn</code></td><td>三门峡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>MNK</code></td><td>济宁东</td><td><code>jiningdong</code></td><td><code>jnd</code></td><td>济宁</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>MNO</code></td><td>民和南</td><td><code>minhenan</code></td><td><code>mhn</code></td><td>海东</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>MNR</code></td><td>玛纳斯湖</td><td><code>manasihu</code></td><td><code>mnsh</code></td><td>塔城</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>MNU</code></td><td>马鞍山南</td><td><code>maanshannan</code></td><td><code>masn</code></td><td>马鞍山</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>MOB</code></td><td>磨刀石</td><td><code>modaoshi</code></td><td><code>mds</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MOH</code></td><td>德清西</td><td><code>deqingxi</code></td><td><code>dqx</code></td><td>湖州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>MOK</code></td><td>蒙山</td><td><code>mengshan</code></td><td><code>ms</code></td><td>临沂</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>MOM</code></td><td>茂舍祖</td><td><code>maoshezu</code></td><td><code>msz</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>MOQ</code></td><td>梅州</td><td><code>meizhou</code></td><td><code>mz</code></td><td>梅州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>MOS</code></td><td>明溪</td><td><code>mingxi</code></td><td><code>mx</code></td><td>三明</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>MPH</code></td><td>泗阳</td><td><code>siyang</code></td><td><code>sy</code></td><td>宿迁</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>MQB</code></td><td>马桥河</td><td><code>maqiaohe</code></td><td><code>mqh</code></td><td>马桥河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MQF</code></td><td>民权</td><td><code>minquan</code></td><td><code>mq</code></td><td>商丘</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>MQQ</code></td><td>汨罗东</td><td><code>miluodong</code></td><td><code>mld</code></td><td>岳阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>MQS</code></td><td>闽清</td><td><code>minqing</code></td><td><code>mq</code></td><td>福州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>MRB</code></td><td>帽儿山</td><td><code>maoershan</code></td><td><code>mes</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MRQ</code></td><td>茂名南</td><td><code>maomingnan</code></td><td><code>mmn</code></td><td>茂名</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>MRX</code></td><td>莫尔道嘎</td><td><code>moerdaoga</code></td><td><code>medg</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>MSB</code></td><td>密山</td><td><code>mishan</code></td><td><code>ms</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>MSE</code></td><td>名山</td><td><code>mingshan</code></td><td><code>ms</code></td><td>雅安</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>MSN</code></td><td>庙山</td><td><code>miaoshan</code></td><td><code>ms</code></td><td>武汉</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>MSR</code></td><td>玛纳斯</td><td><code>manasi</code></td><td><code>mns</code></td><td>昌吉</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>MSW</code></td><td>眉山</td><td><code>meishan</code></td><td><code>ms</code></td><td>眉山</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>MTQ</code></td><td>帽峰山</td><td><code>maofengshan</code></td><td><code>mfs</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>MUB</code></td><td>帽儿山西</td><td><code>mershanxi</code></td><td><code>mesx</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>MUD</code></td><td>木里图</td><td><code>mulitu</code></td><td><code>mlt</code></td><td>通辽</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>MUP</code></td><td>密云北</td><td><code>miyunbei</code></td><td><code>myb</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>MUQ</code></td><td>猛洞河</td><td><code>mengdonghe</code></td><td><code>mdh</code></td><td>吉首</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>MUR</code></td><td>墨玉</td><td><code>moyu</code></td><td><code>my</code></td><td>和田</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>MUT</code></td><td>明水河</td><td><code>mingshuihe</code></td><td><code>msh</code></td><td>兴安</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>MVQ</code></td><td>麻阳</td><td><code>mayang</code></td><td><code>my</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>MVX</code></td><td>漠河</td><td><code>mohe</code></td><td><code>mh</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>MVY</code></td><td>勉县</td><td><code>mianxian</code></td><td><code>mx</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>MWM</code></td><td>勐腊</td><td><code>mengla</code></td><td><code>ml</code></td><td>勐腊</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>MXA</code></td><td>梅州西</td><td><code>meizhouxi</code></td><td><code>mzx</code></td><td>梅州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>MXE</code></td><td>茂县</td><td><code>maoxian</code></td><td><code>mx</code></td><td>阿坝藏族羌族自治州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>MXJ</code></td><td>岷县</td><td><code>minxian</code></td><td><code>mx</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>MXK</code></td><td>嘉祥北</td><td><code>jiaxiangbei</code></td><td><code>jxb</code></td><td>济宁</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>MXN</code></td><td>荆门西</td><td><code>jingmenxi</code></td><td><code>jmx</code></td><td>荆门</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>MXU</code></td><td>明光西</td><td><code>mingguangxi</code></td><td><code>mgx</code></td><td>滁州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>MYA</code></td><td>麻阳西</td><td><code>mayangxi</code></td><td><code>myx</code></td><td>怀化</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>MYK</code></td><td>巨野北</td><td><code>juyebei</code></td><td><code>jyb</code></td><td>菏泽</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>MYO</code></td><td>门源</td><td><code>menyuan</code></td><td><code>my</code></td><td>海北州</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>MYP</code></td><td>密云</td><td><code>miyun</code></td><td><code>my</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>MYS</code></td><td>麦园</td><td><code>maiyuan</code></td><td><code>my</code></td><td>麦园</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>MYW</code></td><td>绵阳</td><td><code>mianyang</code></td><td><code>my</code></td><td>绵阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>MZF</code></td><td>孟庄</td><td><code>mengzhuang</code></td><td><code>mz</code></td><td>郑州</td><td>山东省</td><td>郑州铁路局</td></tr>
    <tr><td><code>MZJ</code></td><td>庙庄</td><td><code>miaozhuang</code></td><td><code>mz</code></td><td>平凉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>MZM</code></td><td>蒙自</td><td><code>mengzi</code></td><td><code>mz</code></td><td>蒙自</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>MZQ</code></td><td>松桃</td><td><code>songtao</code></td><td><code>st</code></td><td>铜仁</td><td>贵州省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NAB</code></td><td>宁安</td><td><code>ningan</code></td><td><code>na</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>NAE</code></td><td>南彭</td><td><code>nanpeng</code></td><td><code>np</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>NAF</code></td><td>南召</td><td><code>nanzhao</code></td><td><code>nz</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>NAM</code></td><td>南华</td><td><code>nanhua</code></td><td><code>nh</code></td><td>楚雄</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>NAQ</code></td><td>云东海</td><td><code>yundonghai</code></td><td><code>ydh</code></td><td>佛山</td><td>江苏省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NAT</code></td><td>农安</td><td><code>nongan</code></td><td><code>na</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>NBB</code></td><td>西岗子</td><td><code>xigangzi</code></td><td><code>xgz</code></td><td>黑河</td><td>辽宁省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>NBE</code></td><td>南部</td><td><code>nanbu</code></td><td><code>nb</code></td><td>南充</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>NBK</code></td><td>南博山</td><td><code>nanboshan</code></td><td><code>nbs</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>NCB</code></td><td>南岔</td><td><code>nancha</code></td><td><code>nc</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>NCD</code></td><td>宁城</td><td><code>ningcheng</code></td><td><code>nc</code></td><td>赤峰</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>NCE</code></td><td>南充北</td><td><code>nanchongbei</code></td><td><code>ncb</code></td><td>南充</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>NCG</code></td><td>南昌</td><td><code>nanchang</code></td><td><code>nc</code></td><td>南昌</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>NCK</code></td><td>南仇</td><td><code>nanqiu</code></td><td><code>nc</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>NCQ</code></td><td>南雄</td><td><code>nanxiong</code></td><td><code>nx</code></td><td>韶关</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NCW</code></td><td>南充</td><td><code>nanchong</code></td><td><code>nc</code></td><td>南充</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>NCZ</code></td><td>宁村</td><td><code>ningcun</code></td><td><code>nc</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>NDC</code></td><td>呼和浩特东</td><td><code>huhehaotedong</code></td><td><code>hhhtd</code></td><td>呼和浩特</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>NDE</code></td><td>内江东</td><td><code>neijiangdong</code></td><td><code>njd</code></td><td>内江</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>NDG</code></td><td>南城</td><td><code>nancheng</code></td><td><code>nc</code></td><td>抚州</td><td>江西省</td><td>北京铁路局</td></tr>
    <tr><td><code>NDJ</code></td><td>宁东南</td><td><code>ningdongnan</code></td><td><code>ndn</code></td><td>银川</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>NDN</code></td><td>南湖东</td><td><code>nanhudong</code></td><td><code>nhd</code></td><td>武汉</td><td>浙江省</td><td>武汉铁路局</td></tr>
    <tr><td><code>NDQ</code></td><td>南江口</td><td><code>nanjiangkou</code></td><td><code>njk</code></td><td>云浮</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>NDZ</code></td><td>南丹</td><td><code>nandan</code></td><td><code>nd</code></td><td>河池</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>NEE</code></td><td>南溪</td><td><code>nanxi</code></td><td><code>nx</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>NEF</code></td><td>南曹</td><td><code>nancao</code></td><td><code>nc</code></td><td>郑州</td><td>福建省</td><td>郑州铁路局</td></tr>
    <tr><td><code>NEH</code></td><td>南翔北</td><td><code>nanxiangbei</code></td><td><code>nxb</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>NEM</code></td><td>宁洱</td><td><code>ninger</code></td><td><code>ne</code></td><td>宁洱</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>NEQ</code></td><td>南山北</td><td><code>nanshanbei</code></td><td><code>nsb</code></td><td>三亚</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>NES</code></td><td>宁德</td><td><code>ningde</code></td><td><code>nd</code></td><td>宁德</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>NFF</code></td><td>南阳</td><td><code>nanyang</code></td><td><code>ny</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>NFG</code></td><td>南丰</td><td><code>nanfeng</code></td><td><code>nf</code></td><td>抚州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>NFP</code></td><td>南宫东</td><td><code>nangongdong</code></td><td><code>ngd</code></td><td>邢台</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>NFQ</code></td><td>双峰北</td><td><code>shuangfengbei</code></td><td><code>sfb</code></td><td>娄底</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NFT</code></td><td>南芬</td><td><code>nanfen</code></td><td><code>nf</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>NFZ</code></td><td>南宁东</td><td><code>nanningdong</code></td><td><code>nnd</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>NGH</code></td><td>宁波</td><td><code>ningbo</code></td><td><code>nb</code></td><td>宁波</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>NGP</code></td><td>南观村</td><td><code>nanguancun</code></td><td><code>ngc</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>NGQ</code></td><td>板塘</td><td><code>bantang</code></td><td><code>bt</code></td><td>湘潭</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NGT</code></td><td>奈林皋</td><td><code>nailingao</code></td><td><code>nlg</code></td><td>朝阳</td><td>山西省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>NGX</code></td><td>嫩江</td><td><code>nenjiang</code></td><td><code>nj</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>NGY</code></td><td>牛背梁</td><td><code>niubeiliang</code></td><td><code>nbl</code></td><td>商洛</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>NHA</code></td><td>牛车河</td><td><code>niuchehe</code></td><td><code>nch</code></td><td>常德</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>NHD</code></td><td>泥河子</td><td><code>nihezi</code></td><td><code>nhz</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>NHH</code></td><td>宁海</td><td><code>ninghai</code></td><td><code>nh</code></td><td>宁波</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>NHJ</code></td><td>南河川</td><td><code>nanhechuan</code></td><td><code>nhc</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>NHS</code></td><td>宁化</td><td><code>ninghua</code></td><td><code>nh</code></td><td>三明</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>NHX</code></td><td>讷河</td><td><code>nehe</code></td><td><code>nh</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>NIE</code></td><td>泥溪</td><td><code>nixi</code></td><td><code>nxi</code></td><td>宜宾</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>NIG</code></td><td>宁都</td><td><code>ningdu</code></td><td><code>ndu</code></td><td>赣州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>NIP</code></td><td>娘子关</td><td><code>niangziguan</code></td><td><code>nzg</code></td><td>阳泉</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>NIR</code></td><td>尼勒克</td><td><code>nileke</code></td><td><code>nlk</code></td><td>伊宁</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>NIU</code></td><td>宁国南</td><td><code>ningguonan</code></td><td><code>ngn</code></td><td>宣城</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>NIW</code></td><td>遂宁</td><td><code>suining</code></td><td><code>sn</code></td><td>遂宁</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>NJB</code></td><td>牛家</td><td><code>niujia</code></td><td><code>nj</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>NJD</code></td><td>能家</td><td><code>nengjia</code></td><td><code>nj</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>NJH</code></td><td>南京</td><td><code>nanjing</code></td><td><code>nj</code></td><td>南京</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>NJS</code></td><td>南靖</td><td><code>nanjing</code></td><td><code>nj</code></td><td>漳州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>NJU</code></td><td>楠溪江</td><td><code>nanxijiang</code></td><td><code>nxj</code></td><td>温州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>NJW</code></td><td>内江</td><td><code>neijiang</code></td><td><code>nj</code></td><td>内江</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>NKH</code></td><td>南京南</td><td><code>nanjingnan</code></td><td><code>njn</code></td><td>南京</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>NKP</code></td><td>南口</td><td><code>nankou</code></td><td><code>nk</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>NKQ</code></td><td>小金口</td><td><code>xiaojinkou</code></td><td><code>xjk</code></td><td>惠州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>NKT</code></td><td>南口前</td><td><code>nankouqian</code></td><td><code>nkq</code></td><td>抚顺</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>NKW</code></td><td>内江北</td><td><code>neijiangbei</code></td><td><code>njb</code></td><td>内江</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>NLD</code></td><td>乃林</td><td><code>nailin</code></td><td><code>nl</code></td><td>赤峰</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>NLF</code></td><td>宁陵县</td><td><code>ninglingxian</code></td><td><code>nlx</code></td><td>商丘</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>NLP</code></td><td>牛栏山</td><td><code>niulanshan</code></td><td><code>nls</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>NMD</code></td><td>奈曼</td><td><code>naiman</code></td><td><code>nm</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>NMO</code></td><td>尼木</td><td><code>nimu</code></td><td><code>nm</code></td><td>拉萨</td><td>西藏自治区</td><td>青藏铁路公司</td></tr>
    <tr><td><code>NMP</code></td><td>南大庙</td><td><code>nandamiao</code></td><td><code>ndm</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>NMX</code></td><td>南木</td><td><code>nanmu</code></td><td><code>nm</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>NMZ</code></td><td>宁明</td><td><code>ningming</code></td><td><code>nm</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>NNH</code></td><td>宁国</td><td><code>ningguo</code></td><td><code>ng</code></td><td>宣城</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>NNQ</code></td><td>南朗</td><td><code>nanlang</code></td><td><code>nl</code></td><td>中山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NNZ</code></td><td>南宁</td><td><code>nanning</code></td><td><code>nn</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>NOE</code></td><td>南溪北</td><td><code>nanxibei</code></td><td><code>nxb</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>NOF</code></td><td>南阳东</td><td><code>nanyangdong</code></td><td><code>nyd</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>NOJ</code></td><td>宁东</td><td><code>ningdong</code></td><td><code>nd</code></td><td>银川</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>NOQ</code></td><td>南头</td><td><code>nantou</code></td><td><code>nt</code></td><td>中山</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>NOS</code></td><td>南平市</td><td><code>nanpingshi</code></td><td><code>nps</code></td><td>南平</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>NOY</code></td><td>宁强南</td><td><code>ningqiangnan</code></td><td><code>nqn</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>NPH</code></td><td>歙县北</td><td><code>shexianbei</code></td><td><code>sxb</code></td><td>黄山</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>NPZ</code></td><td>那铺</td><td><code>napu</code></td><td><code>np</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>NQJ</code></td><td>暖泉</td><td><code>nuanquan</code></td><td><code>nq</code></td><td>银川</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>NQO</code></td><td>那曲</td><td><code>naqu</code></td><td><code>nq</code></td><td>那曲</td><td>西藏自治区</td><td>青藏铁路公司</td></tr>
    <tr><td><code>NQQ</code></td><td>先锋</td><td><code>xianfeng</code></td><td><code>xf</code></td><td>长沙</td><td>黑龙江省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NQY</code></td><td>宁强</td><td><code>ningqiang</code></td><td><code>nq</code></td><td>汉中</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>NQZ</code></td><td>宁明东</td><td><code>ningmingdong</code></td><td><code>nmd</code></td><td>崇左</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>NRH</code></td><td>绩溪北</td><td><code>jixibei</code></td><td><code>jxb</code></td><td>宣城</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>NRZ</code></td><td>南宁北</td><td><code>nanningbei</code></td><td><code>nnb</code></td><td>南宁</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>NSH</code></td><td>旌德</td><td><code>jingde</code></td><td><code>jd</code></td><td>宣城</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>NSP</code></td><td>南城司</td><td><code>nanchengsi</code></td><td><code>ncs</code></td><td>保定</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>NSQ</code></td><td>狮山北</td><td><code>shishanbei</code></td><td><code>ssb</code></td><td>佛山</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>NTR</code></td><td>南屯</td><td><code>nantun</code></td><td><code>nt</code></td><td>巴音郭楞蒙古自治州</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>NUE</code></td><td>南川北</td><td><code>nanchuanbei</code></td><td><code>ncb</code></td><td>南川</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>NUF</code></td><td>内黄</td><td><code>neihuang</code></td><td><code>nh</code></td><td>安阳</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>NUG</code></td><td>南昌东</td><td><code>nanchangdong</code></td><td><code>ncd</code></td><td>南昌</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>NUH</code></td><td>南通</td><td><code>nantong</code></td><td><code>nt</code></td><td>南通</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>NUP</code></td><td>南峪</td><td><code>nanyu</code></td><td><code>ny</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>NUQ</code></td><td>新塘南</td><td><code>xintangnan</code></td><td><code>xtn</code></td><td>广州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>NUS</code></td><td>南安北</td><td><code>nananbei</code></td><td><code>nab</code></td><td>泉州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>NUT</code></td><td>南芬北</td><td><code>nanfenbei</code></td><td><code>nfb</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>NUW</code></td><td>营山</td><td><code>yingshan</code></td><td><code>ys</code></td><td>南充</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>NVH</code></td><td>宁波东</td><td><code>ningbodong</code></td><td><code>nbd</code></td><td>宁波</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>NVQ</code></td><td>鼎湖山</td><td><code>dinghushan</code></td><td><code>dhs</code></td><td>肇庆</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NVT</code></td><td>宁家</td><td><code>ningjia</code></td><td><code>nj</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>NWF</code></td><td>南乐</td><td><code>nanle</code></td><td><code>nl</code></td><td>濮阳</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>NWH</code></td><td>南通东</td><td><code>nantongdong</code></td><td><code>ntd</code></td><td>南通</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>NWP</code></td><td>南湾子</td><td><code>nanwanzi</code></td><td><code>nwz</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>NWQ</code></td><td>电白</td><td><code>dianbai</code></td><td><code>db</code></td><td>茂名</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NWV</code></td><td>宁武</td><td><code>ningwu</code></td><td><code>nw</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>NWW</code></td><td>隆昌北</td><td><code>longchangbei</code></td><td><code>lcb</code></td><td>内江</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>NXA</code></td><td>宁乡西</td><td><code>ningxiangxi</code></td><td><code>nxx</code></td><td>长沙</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>NXF</code></td><td>内乡</td><td><code>neixiang</code></td><td><code>nx</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>NXG</code></td><td>南昌西</td><td><code>nanchangxi</code></td><td><code>ncx</code></td><td>南昌</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>NXQ</code></td><td>宁乡</td><td><code>ningxiang</code></td><td><code>nx</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NXU</code></td><td>南通西</td><td><code>nantongxi</code></td><td><code>ntx</code></td><td>南通</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>NXZ</code></td><td>南宁西</td><td><code>nanningxi</code></td><td><code>nnx</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>NYE</code></td><td>纳雍</td><td><code>nayong</code></td><td><code>ny</code></td><td>毕节</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>NYF</code></td><td>南阳寨</td><td><code>nanyangzhai</code></td><td><code>nyz</code></td><td>郑州</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>NYH</code></td><td>黄山北</td><td><code>huangshanbei</code></td><td><code>hsb</code></td><td>黄山</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>NZN</code></td><td>南漳</td><td><code>nanzhang</code></td><td><code>nz</code></td><td>襄阳</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>NZQ</code></td><td>福田</td><td><code>futian</code></td><td><code>ft</code></td><td>深圳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>NZT</code></td><td>南杂木</td><td><code>nanzamu</code></td><td><code>nzm</code></td><td>抚顺</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>NZX</code></td><td>碾子山</td><td><code>nianzishan</code></td><td><code>nzs</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>OAH</code></td><td>宿松</td><td><code>susong</code></td><td><code>ss</code></td><td>安庆</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>OBJ</code></td><td>石坝</td><td><code>shiba</code></td><td><code>sb</code></td><td>吴忠</td><td>广东省</td><td>兰州铁路局</td></tr>
    <tr><td><code>OBP</code></td><td>上板城南</td><td><code>shangbanchengnan</code></td><td><code>sbcn</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>OCH</code></td><td>舒城</td><td><code>shucheng</code></td><td><code>sc</code></td><td>六安</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>ODP</code></td><td>三家店</td><td><code>sanjiadian</code></td><td><code>sjd</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>ODU</code></td><td>泗县东</td><td><code>sixiandong</code></td><td><code>sxd</code></td><td>宿州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>ODY</code></td><td>绥德</td><td><code>suide</code></td><td><code>sd</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>OEJ</code></td><td>三营</td><td><code>sanying</code></td><td><code>sy</code></td><td>固原</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>OEP</code></td><td>涉县</td><td><code>shexian</code></td><td><code>sx</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>OEY</code></td><td>商洛西</td><td><code>shangluoxi</code></td><td><code>slx</code></td><td>商洛</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>OFB</code></td><td>双丰</td><td><code>shuangfeng</code></td><td><code>sf</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>OGC</code></td><td>桑根达来</td><td><code>sanggendalai</code></td><td><code>sgdl</code></td><td>锡林郭勒</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>OGQ</code></td><td>汕尾</td><td><code>shanwei</code></td><td><code>sw</code></td><td>汕尾</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>OHB</code></td><td>双龙湖</td><td><code>shuanglonghu</code></td><td><code>slh</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>OHD</code></td><td>四合永</td><td><code>siheyong</code></td><td><code>shy</code></td><td>承德</td><td>河北省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>OHH</code></td><td>苏州北</td><td><code>suzhoubei</code></td><td><code>szb</code></td><td>苏州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>OHJ</code></td><td>沙湖</td><td><code>shahu</code></td><td><code>sh</code></td><td>石嘴山</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>OHR</code></td><td>双河市</td><td><code>shuangheshi</code></td><td><code>shs</code></td><td>博乐</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>OJB</code></td><td>沈家</td><td><code>shenjia</code></td><td><code>sj</code></td><td>哈尔滨</td><td>浙江省</td><td>兰州铁路局</td></tr>
    <tr><td><code>OJJ</code></td><td>沈家河</td><td><code>shenjiahe</code></td><td><code>sjh</code></td><td>固原</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>OJN</code></td><td>沙洋西</td><td><code>shayangxi</code></td><td><code>syx</code></td><td>荆门</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>OJQ</code></td><td>顺德学院</td><td><code>shundexueyuan</code></td><td><code>sdxy</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>OJU</code></td><td>双堆集</td><td><code>shuangduiji</code></td><td><code>sdj</code></td><td>淮北</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>OKB</code></td><td>宏克力</td><td><code>hongkeli</code></td><td><code>hkl</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>OKH</code></td><td>江宁西</td><td><code>jiangningxi</code></td><td><code>jnx</code></td><td>南京</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>OKJ</code></td><td>三关口</td><td><code>sanguankou</code></td><td><code>sgk</code></td><td>固原</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>OKP</code></td><td>下花园北</td><td><code>xiahuayuanbei</code></td><td><code>xhyb</code></td><td>张家口</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>OLB</code></td><td>胜利镇</td><td><code>shenglizhen</code></td><td><code>slz</code></td><td>哈尔滨</td><td>内蒙古自治区</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>OLH</code></td><td>乐清东</td><td><code>yueqingdong</code></td><td><code>yqd</code></td><td>温州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>OLK</code></td><td>司家岭</td><td><code>sijialing</code></td><td><code>sjl</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>OLY</code></td><td>商洛</td><td><code>shangluo</code></td><td><code>sl</code></td><td>商洛</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>OMH</code></td><td>马鞍山东</td><td><code>maanshandong</code></td><td><code>masd</code></td><td>马鞍山</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>OMP</code></td><td>什里店</td><td><code>shilidian</code></td><td><code>sld</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>OMQ</code></td><td>石门县</td><td><code>shimenxian</code></td><td><code>smx</code></td><td>常德</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>OMV</code></td><td>神木北</td><td><code>shenmubei</code></td><td><code>smb</code></td><td>榆林</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>OMY</code></td><td>神木南</td><td><code>shenmunan</code></td><td><code>smn</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ONC</code></td><td>苏尼特左旗</td><td><code>sunitezuoqi</code></td><td><code>sntzq</code></td><td>锡林郭勒</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>ONK</code></td><td>泗水南</td><td><code>sishuinan</code></td><td><code>ssn</code></td><td>济宁</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ONN</code></td><td>随州南</td><td><code>suizhounan</code></td><td><code>szn</code></td><td>随州</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>ONY</code></td><td>商南</td><td><code>shangnan</code></td><td><code>sn</code></td><td>商洛</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>OOT</code></td><td>沈阳西</td><td><code>shenyangxi</code></td><td><code>syx</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>OQH</code></td><td>三门县</td><td><code>sanmenxian</code></td><td><code>smx</code></td><td>台州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>ORQ</code></td><td>顺德</td><td><code>shunde</code></td><td><code>sd</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>OSK</code></td><td>泗水</td><td><code>sishui</code></td><td><code>ss</code></td><td>济宁</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>OSN</code></td><td>黄石东</td><td><code>huangshidong</code></td><td><code>hsd</code></td><td>黄石</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>OSQ</code></td><td>深圳西</td><td><code>shenzhenxi</code></td><td><code>szx</code></td><td>深圳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>OSW</code></td><td>石柱县</td><td><code>shizhuxian</code></td><td><code>szx</code></td><td>石柱</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>OTB</code></td><td>石头</td><td><code>shitou</code></td><td><code>st</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>OTQ</code></td><td>汕头</td><td><code>shantou</code></td><td><code>st</code></td><td>汕头</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>OTW</code></td><td>水富</td><td><code>shuifu</code></td><td><code>sf</code></td><td>昭通</td><td>云南省</td><td>成都铁路局</td></tr>
    <tr><td><code>OUD</code></td><td>四道湾</td><td><code>sidaowan</code></td><td><code>sdw</code></td><td>赤峰</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>OUN</code></td><td>十堰东</td><td><code>shiyandong</code></td><td><code>syd</code></td><td>十堰</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>OUY</code></td><td>神木西</td><td><code>shenmuxi</code></td><td><code>smx</code></td><td>榆林</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>OVH</code></td><td>歙县</td><td><code>shexian</code></td><td><code>sx</code></td><td>黄山</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>OVN</code></td><td>随县</td><td><code>suixian</code></td><td><code>sx</code></td><td>随州</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>OVQ</code></td><td>邵阳北</td><td><code>shaoyangbei</code></td><td><code>syb</code></td><td>邵阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>OWH</code></td><td>当涂东</td><td><code>dangtudong</code></td><td><code>dtd</code></td><td>马鞍山</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>OXB</code></td><td>双鸭山西</td><td><code>shuangyashanxi</code></td><td><code>sysx</code></td><td>双鸭山</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>OXH</code></td><td>宿州</td><td><code>suzhou</code></td><td><code>sz</code></td><td>宿州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>OXP</code></td><td>三河县</td><td><code>sanhexian</code></td><td><code>shx</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>OYJ</code></td><td>水源</td><td><code>shuiyuan</code></td><td><code>sy</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>OYN</code></td><td>信阳东</td><td><code>xinyangdong</code></td><td><code>xyd</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>OYP</code></td><td>水洋</td><td><code>shuiyang</code></td><td><code>sy</code></td><td>长治</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>OYT</code></td><td>双阳</td><td><code>shuangyang</code></td><td><code>sy</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>OYV</code></td><td>山阴南</td><td><code>shanyinnan</code></td><td><code>syn</code></td><td>朔州</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>OYY</code></td><td>山阳</td><td><code>shanyang</code></td><td><code>sy</code></td><td>商洛</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>OZB</code></td><td>尚志南</td><td><code>shangzhinan</code></td><td><code>szn</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>OZJ</code></td><td>石嘴山</td><td><code>shizuishan</code></td><td><code>szs</code></td><td>石嘴山</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>OZP</code></td><td>深州</td><td><code>shenzhou</code></td><td><code>sz</code></td><td>衡水</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>OZU</code></td><td>宿州西</td><td><code>suzhouxi</code></td><td><code>szx</code></td><td>宿州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>OZV</code></td><td>朔州东</td><td><code>shuozhoudong</code></td><td><code>szd</code></td><td>朔州</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>OZY</code></td><td>孙镇</td><td><code>sunzhen</code></td><td><code>sz</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>PAD</code></td><td>平庄</td><td><code>pingzhuang</code></td><td><code>pz</code></td><td>赤峰</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>PAE</code></td><td>盘州</td><td><code>panzhou</code></td><td><code>pz</code></td><td>六盘水</td><td>陕西省</td><td>成都铁路局</td></tr>
    <tr><td><code>PAJ</code></td><td>磐安镇</td><td><code>pananzhen</code></td><td><code>paz</code></td><td>天水</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>PAK</code></td><td>平度西</td><td><code>pingduxi</code></td><td><code>pdx</code></td><td>青岛</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>PAM</code></td><td>盘关</td><td><code>panguan</code></td><td><code>pg</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>PAN</code></td><td>普安</td><td><code>puan</code></td><td><code>pa</code></td><td>武汉</td><td>贵州省</td><td>武汉铁路局</td></tr>
    <tr><td><code>PAU</code></td><td>磐安</td><td><code>panan</code></td><td><code>pa</code></td><td>金华</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>PAW</code></td><td>蓬安</td><td><code>pengan</code></td><td><code>pa</code></td><td>南充</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PAZ</code></td><td>平南南</td><td><code>pingnannan</code></td><td><code>pnn</code></td><td>贵港</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>PBD</code></td><td>盘锦北</td><td><code>panjinbei</code></td><td><code>pjb</code></td><td>盘锦</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>PBE</code></td><td>平坝南</td><td><code>pingbanan</code></td><td><code>pbn</code></td><td>安顺</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>PBG</code></td><td>萍乡北</td><td><code>pingxiangbei</code></td><td><code>pxb</code></td><td>萍乡</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>PBM</code></td><td>屏边</td><td><code>pingbian</code></td><td><code>pb</code></td><td>蒙自</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>PBP</code></td><td>平泉北</td><td><code>pingquanbei</code></td><td><code>pqb</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>PCE</code></td><td>平昌</td><td><code>pingchang</code></td><td><code>pc</code></td><td>巴中</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PCJ</code></td><td>平川西</td><td><code>pingchuanxi</code></td><td><code>pcx</code></td><td>白银</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>PCP</code></td><td>彭城</td><td><code>pengcheng</code></td><td><code>pc</code></td><td>邯郸</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>PCW</code></td><td>郫县西</td><td><code>pixianxi</code></td><td><code>pxx</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PCY</code></td><td>蒲城</td><td><code>pucheng</code></td><td><code>pc</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>PDB</code></td><td>裴德</td><td><code>peide</code></td><td><code>pd</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>PDF</code></td><td>平顶山西</td><td><code>pingdingshanxi</code></td><td><code>pdsx</code></td><td>平顶山</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>PDP</code></td><td>潘家店</td><td><code>panjiadian</code></td><td><code>pjd</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>PDQ</code></td><td>唐家湾</td><td><code>tangjiawan</code></td><td><code>tjw</code></td><td>珠海</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PDV</code></td><td>平遥古城</td><td><code>pingyaogucheng</code></td><td><code>pygc</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>PEE</code></td><td>彭水西</td><td><code>pengshuixi</code></td><td><code>psx</code></td><td>彭水</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>PEM</code></td><td>普洱</td><td><code>puer</code></td><td><code>pe</code></td><td>普洱</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>PEN</code></td><td>平顶山</td><td><code>pingdingshan</code></td><td><code>pds</code></td><td>平顶山</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>PEQ</code></td><td>普宁</td><td><code>puning</code></td><td><code>pn</code></td><td>揭阳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PEY</code></td><td>蒲城东</td><td><code>puchengdong</code></td><td><code>pcd</code></td><td>渭南</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>PFB</code></td><td>平房</td><td><code>pingfang</code></td><td><code>pf</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>PFQ</code></td><td>尖峰</td><td><code>jianfeng</code></td><td><code>jf</code></td><td>乐东</td><td>江西省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PGM</code></td><td>平关</td><td><code>pingguan</code></td><td><code>pg</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>PGP</code></td><td>曹妃甸港</td><td><code>caofeidiangang</code></td><td><code>cfdg</code></td><td>唐山</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>PGV</code></td><td>平型关</td><td><code>pingxingguan</code></td><td><code>pxg</code></td><td>大同</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>PGW</code></td><td>普定</td><td><code>puding</code></td><td><code>pd</code></td><td>安顺</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>PGZ</code></td><td>平果</td><td><code>pingguo</code></td><td><code>pg</code></td><td>百色</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>PHM</code></td><td>平河口</td><td><code>pinghekou</code></td><td><code>phk</code></td><td>曲靖</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>PHP</code></td><td>徘徊北</td><td><code>paihuaibei</code></td><td><code>phb</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>PHQ</code></td><td>平湖</td><td><code>pinghu</code></td><td><code>ph</code></td><td>深圳</td><td>浙江省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PHW</code></td><td>彭水</td><td><code>pengshui</code></td><td><code>ps</code></td><td>彭水</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>PIJ</code></td><td>平凉</td><td><code>pingliang</code></td><td><code>pl</code></td><td>平凉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>PIK</code></td><td>平邑</td><td><code>pingyi</code></td><td><code>py</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>PIP</code></td><td>平定</td><td><code>pingding</code></td><td><code>pd</code></td><td>阳泉</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>PIS</code></td><td>平潭</td><td><code>pingtan</code></td><td><code>pt</code></td><td>福州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>PIU</code></td><td>邳州东</td><td><code>pizhoudong</code></td><td><code>pzd</code></td><td>徐州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>PIZ</code></td><td>凭祥东</td><td><code>pingxiangdong</code></td><td><code>pxd</code></td><td>崇左</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>PJE</code></td><td>蒲江</td><td><code>pujiang</code></td><td><code>pj</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>PJH</code></td><td>邳州</td><td><code>pizhou</code></td><td><code>pz</code></td><td>徐州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>PJU</code></td><td>浦江</td><td><code>pujiang</code></td><td><code>pj</code></td><td>金华</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>PKQ</code></td><td>安化</td><td><code>anhua</code></td><td><code>ah</code></td><td>益阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PKT</code></td><td>皮口南</td><td><code>pikounan</code></td><td><code>pk</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>PKW</code></td><td>彭州南</td><td><code>pengzhounan</code></td><td><code>pzn</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PLH</code></td><td>淮北北</td><td><code>huaibeibei</code></td><td><code>hbb</code></td><td>淮北</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>PLT</code></td><td>普兰店</td><td><code>pulandian</code></td><td><code>pld</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>PMW</code></td><td>彭州</td><td><code>pengzhou</code></td><td><code>pz</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PND</code></td><td>平庄南</td><td><code>pingzhuangnan</code></td><td><code>pzn</code></td><td>赤峰</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>PNE</code></td><td>攀枝花南</td><td><code>panzhihuanan</code></td><td><code>pzhn</code></td><td>攀枝花</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>PNK</code></td><td>平度</td><td><code>pingdu</code></td><td><code>pd</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>PNN</code></td><td>盘龙城</td><td><code>panlongcheng</code></td><td><code>plc</code></td><td>武汉</td><td>云南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>PNO</code></td><td>平安驿</td><td><code>pinganyi</code></td><td><code>pay</code></td><td>海东</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>PNS</code></td><td>屏南</td><td><code>pingnan</code></td><td><code>pn</code></td><td>宁德</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>PNU</code></td><td>磐安南</td><td><code>panannan</code></td><td><code>pan</code></td><td>金华</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>POD</code></td><td>泡子</td><td><code>paozi</code></td><td><code>pz</code></td><td>阜新</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>POG</code></td><td>鄱阳</td><td><code>poyang</code></td><td><code>py</code></td><td>上饶</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>POJ</code></td><td>平凉南</td><td><code>pingliangnan</code></td><td><code>pln</code></td><td>平凉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>POK</code></td><td>蓬莱</td><td><code>penglai</code></td><td><code>pl</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>POP</code></td><td>曹妃甸东</td><td><code>caofeidiandong</code></td><td><code>cfdd</code></td><td>唐山</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>POW</code></td><td>普雄</td><td><code>puxiong</code></td><td><code>px</code></td><td>西昌</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PPJ</code></td><td>平原堡</td><td><code>pingyuanpu</code></td><td><code>pyp</code></td><td>张掖</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>PPT</code></td><td>四平东</td><td><code>sipingdong</code></td><td><code>spd</code></td><td>四平</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>PPW</code></td><td>彭山北</td><td><code>pengshanbei</code></td><td><code>psb</code></td><td>眉山</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PQP</code></td><td>平泉</td><td><code>pingquan</code></td><td><code>pq</code></td><td>承德</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>PQQ</code></td><td>双水镇</td><td><code>shuangshuizhen</code></td><td><code>ssz</code></td><td>江门</td><td>重庆市</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PRH</code></td><td>砀山南</td><td><code>dangshannan</code></td><td><code>dsn</code></td><td>宿州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>PRM</code></td><td>朋普</td><td><code>pengpu</code></td><td><code>pp</code></td><td>蒙自</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>PRP</code></td><td>偏店</td><td><code>piandian</code></td><td><code>pd</code></td><td>邯郸</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>PRW</code></td><td>攀枝花</td><td><code>panzhihua</code></td><td><code>pzh</code></td><td>攀枝花</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PSB</code></td><td>平山</td><td><code>pingshan</code></td><td><code>ps</code></td><td>哈尔滨</td><td>河北省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>PSE</code></td><td>屏山</td><td><code>pingshan</code></td><td><code>psh</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>PSK</code></td><td>坪上</td><td><code>pingshang</code></td><td><code>ps</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>PSL</code></td><td>磐石</td><td><code>panshi</code></td><td><code>ps</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>PSQ</code></td><td>坪石</td><td><code>pingshi</code></td><td><code>ps</code></td><td>韶关</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PSR</code></td><td>皮山</td><td><code>pishan</code></td><td><code>ps</code></td><td>和田</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>PST</code></td><td>铁刹山</td><td><code>tiechashan</code></td><td><code>tcs</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>PSV</code></td><td>平社</td><td><code>pingshe</code></td><td><code>ps</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>PSW</code></td><td>彭山</td><td><code>pengshan</code></td><td><code>ps</code></td><td>眉山</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PSY</code></td><td>蒲石</td><td><code>pushi</code></td><td><code>ps</code></td><td>蒲城</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>PTM</code></td><td>平田</td><td><code>pingtian</code></td><td><code>pt</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>PTQ</code></td><td>琶洲</td><td><code>pazhou</code></td><td><code>pz</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>PTS</code></td><td>莆田</td><td><code>putian</code></td><td><code>pt</code></td><td>莆田</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>PTW</code></td><td>葡萄菁</td><td><code>putaojing</code></td><td><code>ptq</code></td><td>六盘水</td><td>新疆维吾尔自治区</td><td>成都铁路局</td></tr>
    <tr><td><code>PUD</code></td><td>盘山</td><td><code>panshan</code></td><td><code>ps</code></td><td>盘锦</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>PUE</code></td><td>普安县</td><td><code>puanxian</code></td><td><code>pax</code></td><td>兴义</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>PUF</code></td><td>濮阳东</td><td><code>puyangdong</code></td><td><code>pyd</code></td><td>濮阳</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>PUH</code></td><td>繁昌西</td><td><code>fanchangxi</code></td><td><code>fcx</code></td><td>芜湖</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>PUK</code></td><td>平原东</td><td><code>pingyuandong</code></td><td><code>pyd</code></td><td>德州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>PUM</code></td><td>蒲缥</td><td><code>pupiao</code></td><td><code>pp</code></td><td>保山</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>PUQ</code></td><td>台山</td><td><code>taishan</code></td><td><code>ts</code></td><td>江门</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PUT</code></td><td>皮口</td><td><code>pikou</code></td><td><code>pk</code></td><td>大连</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>PVD</code></td><td>盘锦</td><td><code>panjin</code></td><td><code>pj</code></td><td>盘锦</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>PVQ</code></td><td>开平南</td><td><code>kaipingnan</code></td><td><code>kpn</code></td><td>江门</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PVT</code></td><td>平台</td><td><code>pingtai</code></td><td><code>pt</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>PWQ</code></td><td>马踏</td><td><code>mata</code></td><td><code>mt</code></td><td>茂名</td><td>四川省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PWT</code></td><td>金普</td><td><code>jinpu</code></td><td><code>jp</code></td><td>大连</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>PWV</code></td><td>平旺</td><td><code>pingwang</code></td><td><code>pw</code></td><td>大同</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>PWW</code></td><td>郫县</td><td><code>pixian</code></td><td><code>px</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>PXE</code></td><td>蓬安西</td><td><code>penganxi</code></td><td><code>pax</code></td><td>南充</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>PXG</code></td><td>萍乡</td><td><code>pingxiang</code></td><td><code>px</code></td><td>萍乡</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>PXJ</code></td><td>坡底下</td><td><code>podixia</code></td><td><code>pdx</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>PXQ</code></td><td>恩平</td><td><code>enping</code></td><td><code>ep</code></td><td>江门</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PXT</code></td><td>铁岭西</td><td><code>tielingxi</code></td><td><code>tlx</code></td><td>铁岭</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>PXV</code></td><td>蒲县</td><td><code>puxian</code></td><td><code>px</code></td><td>临汾</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>PXZ</code></td><td>凭祥</td><td><code>pingxiang</code></td><td><code>px</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>PYA</code></td><td>番禺</td><td><code>panyu</code></td><td><code>py</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>PYF</code></td><td>濮阳</td><td><code>puyang</code></td><td><code>py</code></td><td>濮阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>PYG</code></td><td>鄱阳北</td><td><code>poyangbei</code></td><td><code>pyb</code></td><td>上饶</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>PYH</code></td><td>缙云西</td><td><code>jinyunxi</code></td><td><code>jyx</code></td><td>丽水</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>PYJ</code></td><td>彭阳</td><td><code>pengyang</code></td><td><code>py</code></td><td>固原</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>PYK</code></td><td>平原</td><td><code>pingyuan</code></td><td><code>py</code></td><td>德州</td><td>山东省</td><td>兰州铁路局</td></tr>
    <tr><td><code>PYP</code></td><td>平峪</td><td><code>pingyu</code></td><td><code>py</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>PYQ</code></td><td>金月湾</td><td><code>jinyuewan</code></td><td><code>jyw</code></td><td>东方</td><td>湖北省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>PYV</code></td><td>平遥</td><td><code>pingyao</code></td><td><code>py</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>PYW</code></td><td>安靖</td><td><code>anjing</code></td><td><code>aj</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>PYX</code></td><td>平洋</td><td><code>pingyang</code></td><td><code>py</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>PZD</code></td><td>平庄北</td><td><code>pingzhuangbei</code></td><td><code>pzb</code></td><td>赤峰</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>PZG</code></td><td>彭泽</td><td><code>pengze</code></td><td><code>pz</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>PZM</code></td><td>普者黑</td><td><code>puzhehei</code></td><td><code>pzh</code></td><td>文山</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>PZT</code></td><td>平安镇</td><td><code>pinganzhen</code></td><td><code>paz</code></td><td>白城</td><td>青海省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>QAB</code></td><td>庆安</td><td><code>qingan</code></td><td><code>qa</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>QAK</code></td><td>曲阜东</td><td><code>qufudong</code></td><td><code>qfd</code></td><td>济宁</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>QAP</code></td><td>怀安</td><td><code>huaian</code></td><td><code>ha</code></td><td>张家口</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>QAY</code></td><td>岐山</td><td><code>qishan</code></td><td><code>qs</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>QBD</code></td><td>清河门北</td><td><code>qinghemenbei</code></td><td><code>qhmb</code></td><td>阜新</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>QBM</code></td><td>曲靖北</td><td><code>qujingbei</code></td><td><code>qjb</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>QBP</code></td><td>东花园北</td><td><code>donghuayuanbei</code></td><td><code>dhyb</code></td><td>张家口</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>QBQ</code></td><td>清远</td><td><code>qingyuan</code></td><td><code>qy</code></td><td>清远</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>QBT</code></td><td>祁家堡</td><td><code>qijiapu</code></td><td><code>qjp</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>QBY</code></td><td>乾县</td><td><code>qianxian</code></td><td><code>qx</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>QCA</code></td><td>清城</td><td><code>qingcheng</code></td><td><code>qc</code></td><td>清远</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>QCE</code></td><td>青川</td><td><code>qingchuan</code></td><td><code>qc</code></td><td>广元</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>QCN</code></td><td>蕲春南</td><td><code>qichunnan</code></td><td><code>qcn</code></td><td>蕲春</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>QDE</code></td><td>綦江东</td><td><code>qijiangdong</code></td><td><code>qjd</code></td><td>綦江</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>QDK</code></td><td>青岛</td><td><code>qingdao</code></td><td><code>qd</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>QDM</code></td><td>七甸</td><td><code>qidian</code></td><td><code>qd</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>QDU</code></td><td>千岛湖</td><td><code>qiandaohu</code></td><td><code>qdh</code></td><td>杭州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>QDZ</code></td><td>钦州东</td><td><code>qinzhoudong</code></td><td><code>qzd</code></td><td>钦州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>QEB</code></td><td>前进镇</td><td><code>qianjinzhen</code></td><td><code>qjz</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>QEH</code></td><td>衢州</td><td><code>quzhou</code></td><td><code>qz</code></td><td>衢州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>QEJ</code></td><td>清水北</td><td><code>qingshuibei</code></td><td><code>qsb</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>QEP</code></td><td>乔庄东</td><td><code>qiaozhuangdong</code></td><td><code>qzd</code></td><td>北京</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>QEQ</code></td><td>黔城</td><td><code>qiancheng</code></td><td><code>qc</code></td><td>怀化</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>QET</code></td><td>青堆</td><td><code>qingdui</code></td><td><code>qd</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>QEW</code></td><td>青莲</td><td><code>qinglian</code></td><td><code>ql</code></td><td>绵阳</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>QFB</code></td><td>前锋</td><td><code>qianfeng</code></td><td><code>qf</code></td><td>佳木斯</td><td>四川省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>QFK</code></td><td>曲阜</td><td><code>qufu</code></td><td><code>qf</code></td><td>济宁</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>QFW</code></td><td>青白江东</td><td><code>qingbaijiangdong</code></td><td><code>qbjd</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>QGH</code></td><td>青龙山</td><td><code>qinglongshan</code></td><td><code>qls</code></td><td>淮北</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>QGJ</code></td><td>秦安</td><td><code>qinan</code></td><td><code>qa</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>QGS</code></td><td>泉港</td><td><code>quangang</code></td><td><code>qg</code></td><td>泉州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>QGV</code></td><td>祁县东</td><td><code>qixiandong</code></td><td><code>qxd</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>QHJ</code></td><td>庆城</td><td><code>qingcheng</code></td><td><code>qc</code></td><td>庆阳</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>QHK</code></td><td>青岛北</td><td><code>qingdaobei</code></td><td><code>qdb</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>QHP</code></td><td>清华园</td><td><code>qinghuayuan</code></td><td><code>qhy</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>QHW</code></td><td>三穗</td><td><code>sansui</code></td><td><code>ss</code></td><td>凯里</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>QHX</code></td><td>齐齐哈尔</td><td><code>qiqihaer</code></td><td><code>qqhe</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>QIB</code></td><td>青龙</td><td><code>qinglong</code></td><td><code>ql</code></td><td>鸡西</td><td>河北省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>QIH</code></td><td>祁门</td><td><code>qimen</code></td><td><code>qm</code></td><td>黄山</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>QIJ</code></td><td>清水县</td><td><code>qingshuixian</code></td><td><code>qsx</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>QIK</code></td><td>齐河</td><td><code>qihe</code></td><td><code>qh</code></td><td>德州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>QIM</code></td><td>曲江</td><td><code>qujiang</code></td><td><code>qj</code></td><td>蒙自</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>QIP</code></td><td>清河</td><td><code>qinghe</code></td><td><code>qh</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>QJB</code></td><td>秦家</td><td><code>qinjia</code></td><td><code>qj</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>QJJ</code></td><td>曲子</td><td><code>quzi</code></td><td><code>qz</code></td><td>庆阳</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>QJK</code></td><td>青岛机场</td><td><code>qingdaojichang</code></td><td><code>qdjc</code></td><td>青岛</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>QJM</code></td><td>曲靖</td><td><code>qujing</code></td><td><code>qj</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>QJN</code></td><td>潜江</td><td><code>qianjiang</code></td><td><code>qj</code></td><td>潜江</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>QJZ</code></td><td>渠旧</td><td><code>qujiu</code></td><td><code>qj</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>QKW</code></td><td>凯里南</td><td><code>kailinan</code></td><td><code>kln</code></td><td>凯里</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>QLD</code></td><td>七里河</td><td><code>qilihe</code></td><td><code>qlh</code></td><td>锦州</td><td>甘肃省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>QLE</code></td><td>邛崃</td><td><code>qionglai</code></td><td><code>ql</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>QLS</code></td><td>清流</td><td><code>qingliu</code></td><td><code>ql</code></td><td>三明</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>QLY</code></td><td>秦岭</td><td><code>qinling</code></td><td><code>ql</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>QLZ</code></td><td>渠黎</td><td><code>quli</code></td><td><code>ql</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>QMB</code></td><td>庆安南</td><td><code>qingannan</code></td><td><code>qan</code></td><td>绥化</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>QMQ</code></td><td>祁东</td><td><code>qidong</code></td><td><code>qd</code></td><td>衡阳</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>QMR</code></td><td>且末</td><td><code>qiemo</code></td><td><code>qm</code></td><td>巴音郭楞蒙古自治州</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>QNB</code></td><td>齐齐哈尔南</td><td><code>qiqihaernan</code></td><td><code>qqhen</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>QNC</code></td><td>旗下营南</td><td><code>qixiayingnan</code></td><td><code>qxyn</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>QNS</code></td><td>泉州南</td><td><code>quanzhounan</code></td><td><code>qzn</code></td><td>泉州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>QNU</code></td><td>祁门南</td><td><code>qimennan</code></td><td><code>qmn</code></td><td>黄山</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>QNW</code></td><td>黔江</td><td><code>qianjiang</code></td><td><code>qj</code></td><td>黔江</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>QNY</code></td><td>清涧县</td><td><code>qingjianxian</code></td><td><code>qjx</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>QNZ</code></td><td>全州南</td><td><code>quanzhounan</code></td><td><code>qzn</code></td><td>桂林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>QOJ</code></td><td>庆阳</td><td><code>qingyang</code></td><td><code>qy</code></td><td>庆阳</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>QOK</code></td><td>青州市北</td><td><code>qingzhoushibei</code></td><td><code>qzsb</code></td><td>潍坊</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>QOT</code></td><td>乾安</td><td><code>qianan</code></td><td><code>qa</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>QOU</code></td><td>启东</td><td><code>qidong</code></td><td><code>qd</code></td><td>南通</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>QOY</code></td><td>千阳</td><td><code>qianyang</code></td><td><code>qy</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>QQI</code></td><td>清河西</td><td><code>qinghexi</code></td><td><code>qhx</code></td><td>邢台</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>QQJ</code></td><td>石嘴山南</td><td><code>shizuishannan</code></td><td><code>szsn</code></td><td>石嘴山</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>QQK</code></td><td>曲阜南</td><td><code>qufunan</code></td><td><code>qfn</code></td><td>济宁</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>QQP</code></td><td>迁安</td><td><code>qianan</code></td><td><code>qa</code></td><td>唐山</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>QRN</code></td><td>蕲春</td><td><code>qichun</code></td><td><code>qc</code></td><td>蕲春</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>QRQ</code></td><td>祁东北</td><td><code>qidongbei</code></td><td><code>qd</code></td><td>衡阳</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>QRS</code></td><td>泉州东</td><td><code>quanzhoudong</code></td><td><code>qzd</code></td><td>泉州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>QRW</code></td><td>渠县</td><td><code>quxian</code></td><td><code>qx</code></td><td>达州</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>QRZ</code></td><td>钦州</td><td><code>qinzhou</code></td><td><code>qz</code></td><td>钦州</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>QSB</code></td><td>青山</td><td><code>qingshan</code></td><td><code>qs</code></td><td>牡丹江</td><td>湖北省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>QSH</code></td><td>萧县北</td><td><code>xiaoxianbei</code></td><td><code>xxb</code></td><td>宿州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>QSJ</code></td><td>庆阳山</td><td><code>qingyangshan</code></td><td><code>qys</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>QSL</code></td><td>图们北</td><td><code>tumenbei</code></td><td><code>tmb</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>QSN</code></td><td>确山</td><td><code>queshan</code></td><td><code>qs</code></td><td>驻马店</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>QSO</code></td><td>曲水县</td><td><code>qushuixian</code></td><td><code>qsx</code></td><td>拉萨</td><td>西藏自治区</td><td>青藏铁路公司</td></tr>
    <tr><td><code>QSQ</code></td><td>南沙北</td><td><code>nanshabei</code></td><td><code>nsb</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>QSU</code></td><td>潜山</td><td><code>qianshan</code></td><td><code>qs</code></td><td>安庆</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>QSW</code></td><td>青城山</td><td><code>qingchengshan</code></td><td><code>qcs</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>QTB</code></td><td>七台河</td><td><code>qitaihe</code></td><td><code>qth</code></td><td>七台河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>QTJ</code></td><td>青铜峡</td><td><code>qingtongxia</code></td><td><code>qtx</code></td><td>吴忠</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>QTP</code></td><td>秦皇岛</td><td><code>qinhuangdao</code></td><td><code>qhd</code></td><td>秦皇岛</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>QUE</code></td><td>清镇西</td><td><code>qingzhenxi</code></td><td><code>qzx</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>QUH</code></td><td>永康南</td><td><code>yongkangnan</code></td><td><code>ykn</code></td><td>金华</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>QUJ</code></td><td>清水</td><td><code>qingshui</code></td><td><code>qs</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>QUK</code></td><td>青岛西</td><td><code>qingdaoxi</code></td><td><code>qdx</code></td><td>青岛</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>QUV</code></td><td>清徐</td><td><code>qingxu</code></td><td><code>qx</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>QUY</code></td><td>千河</td><td><code>qianhe</code></td><td><code>qh</code></td><td>宝鸡</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>QVH</code></td><td>青田</td><td><code>qingtian</code></td><td><code>qt</code></td><td>丽水</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>QVP</code></td><td>奇峰塔</td><td><code>qifengta</code></td><td><code>qft</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>QVQ</code></td><td>祁阳北</td><td><code>qiyangbei</code></td><td><code>qy</code></td><td>永州</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>QVV</code></td><td>沁县</td><td><code>qinxian</code></td><td><code>qx</code></td><td>长治</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>QVW</code></td><td>青神</td><td><code>qingshen</code></td><td><code>qs</code></td><td>眉山</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>QWH</code></td><td>天柱山</td><td><code>tianzhushan</code></td><td><code>tzs</code></td><td>安庆</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>QWJ</code></td><td>秦王川</td><td><code>qinwangchuan</code></td><td><code>qwc</code></td><td>兰州</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>QWP</code></td><td>前苇塘</td><td><code>qianweitang</code></td><td><code>qwt</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>QWQ</code></td><td>祁阳</td><td><code>qiyang</code></td><td><code>qy</code></td><td>永州</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>QXB</code></td><td>七台河西</td><td><code>qitaihexi</code></td><td><code>qthx</code></td><td>七台河</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>QXC</code></td><td>旗下营</td><td><code>qixiaying</code></td><td><code>qxy</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>QXE</code></td><td>黔西</td><td><code>qianxi</code></td><td><code>qx</code></td><td>毕节</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>QXJ</code></td><td>桥西</td><td><code>qiaoxi</code></td><td><code>qx</code></td><td>嘉峪关</td><td>河北省</td><td>兰州铁路局</td></tr>
    <tr><td><code>QXP</code></td><td>青县</td><td><code>qingxian</code></td><td><code>qx</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>QXQ</code></td><td>前山</td><td><code>qianshan</code></td><td><code>qs</code></td><td>珠海</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>QXU</code></td><td>衢州西</td><td><code>quzhouxi</code></td><td><code>qzx</code></td><td>衢州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>QXV</code></td><td>祁县</td><td><code>qixian</code></td><td><code>qx</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>QYF</code></td><td>沁阳</td><td><code>qinyang</code></td><td><code>qy</code></td><td>焦作</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>QYH</code></td><td>戚墅堰</td><td><code>qishuyan</code></td><td><code>qsy</code></td><td>常州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>QYJ</code></td><td>七营</td><td><code>qiying</code></td><td><code>qy</code></td><td>固原</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>QYP</code></td><td>清河城</td><td><code>qinghecheng</code></td><td><code>qhc</code></td><td>邢台</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>QYQ</code></td><td>琼海</td><td><code>qionghai</code></td><td><code>qh</code></td><td>琼海</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>QYS</code></td><td>泉州</td><td><code>quanzhou</code></td><td><code>qz</code></td><td>泉州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>QYT</code></td><td>清原</td><td><code>qingyuan</code></td><td><code>qy</code></td><td>抚顺</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>QYU</code></td><td>庆元</td><td><code>qingyuan</code></td><td><code>qy</code></td><td>丽水</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>QZK</code></td><td>青州市</td><td><code>qingzhoushi</code></td><td><code>qzs</code></td><td>潍坊</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>QZQ</code></td><td>棋子湾</td><td><code>qiziwan</code></td><td><code>qzw</code></td><td>昌江</td><td>重庆市</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>QZV</code></td><td>秦家庄</td><td><code>qinjiazhuang</code></td><td><code>qjz</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>RAH</code></td><td>瑞安</td><td><code>ruian</code></td><td><code>ra</code></td><td>温州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>RAT</code></td><td>大安</td><td><code>daan</code></td><td><code>da</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>RAZ</code></td><td>融安</td><td><code>rongan</code></td><td><code>ra</code></td><td>柳州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>RBH</code></td><td>如皋</td><td><code>rugao</code></td><td><code>rg</code></td><td>南通</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>RBT</code></td><td>到保</td><td><code>daobao</code></td><td><code>db</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>RBZ</code></td><td>德保</td><td><code>debao</code></td><td><code>db</code></td><td>百色</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>RCG</code></td><td>瑞昌</td><td><code>ruichang</code></td><td><code>rc</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>RCK</code></td><td>荣成</td><td><code>rongcheng</code></td><td><code>rc</code></td><td>威海</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>RDD</code></td><td>东戴河</td><td><code>dongdaihe</code></td><td><code>ddh</code></td><td>葫芦岛</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>RDP</code></td><td>二道沟门</td><td><code>erdaogoumen</code></td><td><code>edgm</code></td><td>承德</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>RDQ</code></td><td>铜仁</td><td><code>tongren</code></td><td><code>tr</code></td><td>铜仁</td><td>贵州省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>RDT</code></td><td>德伯斯</td><td><code>debosi</code></td><td><code>dbs</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>RDV</code></td><td>雁门关</td><td><code>yanmenguan</code></td><td><code>ymg</code></td><td>忻州</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>RDX</code></td><td>二道湾</td><td><code>erdaowan</code></td><td><code>edw</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>REK</code></td><td>乳山南</td><td><code>rushannan</code></td><td><code>rsn</code></td><td>威海</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>RET</code></td><td>大阳</td><td><code>dayang</code></td><td><code>dy</code></td><td>本溪</td><td>山西省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>RFH</code></td><td>永康</td><td><code>yongkang</code></td><td><code>yk</code></td><td>金华</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>RGH</code></td><td>永城北</td><td><code>yongchengbei</code></td><td><code>ycb</code></td><td>商丘</td><td>河南省</td><td>上海铁路局</td></tr>
    <tr><td><code>RGT</code></td><td>东港北</td><td><code>donggangbei</code></td><td><code>dgb</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>RHB</code></td><td>新香坊北</td><td><code>xinxiangfangbei</code></td><td><code>xxfb</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>RHQ</code></td><td>大石东</td><td><code>dashidong</code></td><td><code>dsd</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>RHX</code></td><td>大庆西</td><td><code>daqingxi</code></td><td><code>dqx</code></td><td>大庆</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>RIH</code></td><td>如东</td><td><code>rudong</code></td><td><code>rd</code></td><td>南通</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>RIZ</code></td><td>东兴市</td><td><code>dongxingshi</code></td><td><code>dxs</code></td><td>防城港</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>RJG</code></td><td>瑞金</td><td><code>ruijin</code></td><td><code>rj</code></td><td>赣州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>RKC</code></td><td>磴口</td><td><code>dengkou</code></td><td><code>dk</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>RKO</code></td><td>日喀则</td><td><code>rikaze</code></td><td><code>rkz</code></td><td>日喀则</td><td>西藏自治区</td><td>青藏铁路公司</td></tr>
    <tr><td><code>RLC</code></td><td>二连</td><td><code>erlian</code></td><td><code>el</code></td><td>二连浩特</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>RML</code></td><td>二密河</td><td><code>ermihe</code></td><td><code>emh</code></td><td>通化</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>RMP</code></td><td>霸州</td><td><code>bazhou</code></td><td><code>bz</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>RMT</code></td><td>大孤山</td><td><code>dagushan</code></td><td><code>dgs</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>RNH</code></td><td>金华南</td><td><code>jinhuanan</code></td><td><code>jhn</code></td><td>金华</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>RNQ</code></td><td>三水南</td><td><code>sanshuinan</code></td><td><code>ssn</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>RNT</code></td><td>大安北</td><td><code>daanbei</code></td><td><code>dab</code></td><td>白城</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>RNU</code></td><td>如皋南</td><td><code>rugaonan</code></td><td><code>rgn</code></td><td>南通</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>ROF</code></td><td>汝州</td><td><code>ruzhou</code></td><td><code>rz</code></td><td>平顶山</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>ROK</code></td><td>乳山</td><td><code>rushan</code></td><td><code>rs</code></td><td>威海</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ROP</code></td><td>豆庄</td><td><code>douzhuang</code></td><td><code>dz</code></td><td>邯郸</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>RPP</code></td><td>大盘石</td><td><code>dapanshi</code></td><td><code>dps</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>RQI</code></td><td>任丘西</td><td><code>renqiuxi</code></td><td><code>rqx</code></td><td>沧州</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>RQJ</code></td><td>汝箕沟</td><td><code>rujigou</code></td><td><code>rjg</code></td><td>石嘴山</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>RQP</code></td><td>任丘</td><td><code>renqiu</code></td><td><code>rq</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>RQR</code></td><td>若羌</td><td><code>ruoqiang</code></td><td><code>rq</code></td><td>库尔勒</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>RQW</code></td><td>荣昌北</td><td><code>rongchangbei</code></td><td><code>rcb</code></td><td>荣昌</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>RRQ</code></td><td>道滘</td><td><code>daojiao</code></td><td><code>dj</code></td><td>东莞</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>RSC</code></td><td>东胜东</td><td><code>dongshengdong</code></td><td><code>dsd</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>RSZ</code></td><td>融水</td><td><code>rongshui</code></td><td><code>rs</code></td><td>柳州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>RTQ</code></td><td>东莞</td><td><code>dongguan</code></td><td><code>dg</code></td><td>东莞</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>RUH</code></td><td>丹徒</td><td><code>dantu</code></td><td><code>dt</code></td><td>镇江</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>RUO</code></td><td>仁布</td><td><code>renbu</code></td><td><code>rb</code></td><td>日喀则</td><td>西藏自治区</td><td>青藏铁路公司</td></tr>
    <tr><td><code>RUQ</code></td><td>容桂</td><td><code>ronggui</code></td><td><code>rg</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>RUZ</code></td><td>都安</td><td><code>duan</code></td><td><code>da</code></td><td>河池</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>RVD</code></td><td>东来</td><td><code>donglai</code></td><td><code>dl</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>RVH</code></td><td>芜湖南</td><td><code>wuhunan</code></td><td><code>whn</code></td><td>芜湖</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>RVP</code></td><td>饶阳</td><td><code>raoyang</code></td><td><code>ry</code></td><td>衡水</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>RVQ</code></td><td>饶平</td><td><code>raoping</code></td><td><code>rp</code></td><td>潮州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>RVW</code></td><td>榕江</td><td><code>rongjiang</code></td><td><code>rj</code></td><td>凯里</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>RWH</code></td><td>海湾</td><td><code>haiwan</code></td><td><code>hw</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>RWQ</code></td><td>岳阳南</td><td><code>yueyangnan</code></td><td><code>yyn</code></td><td>岳阳</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>RWT</code></td><td>丹东西</td><td><code>dandongxi</code></td><td><code>ddx</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>RWW</code></td><td>独山</td><td><code>dushan</code></td><td><code>ds</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>RXG</code></td><td>瑞昌西</td><td><code>ruichangxi</code></td><td><code>rcx</code></td><td>九江</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>RXP</code></td><td>东戌</td><td><code>dongxu</code></td><td><code>dx</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>RXQ</code></td><td>长沙西</td><td><code>changshaxi</code></td><td><code>csx</code></td><td>长沙</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>RXW</code></td><td>达州</td><td><code>dazhou</code></td><td><code>dz</code></td><td>达州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>RXZ</code></td><td>容县</td><td><code>rongxian</code></td><td><code>rx</code></td><td>玉林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>RYB</code></td><td>日月峡</td><td><code>riyuexia</code></td><td><code>ryx</code></td><td>伊春</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>RYF</code></td><td>汝阳</td><td><code>ruyang</code></td><td><code>ry</code></td><td>洛阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>RYH</code></td><td>武义</td><td><code>wuyi</code></td><td><code>wy</code></td><td>金华</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>RYJ</code></td><td>二营</td><td><code>erying</code></td><td><code>ey</code></td><td>固原</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>RYV</code></td><td>岱岳</td><td><code>daiyue</code></td><td><code>dy</code></td><td>朔州</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>RYW</code></td><td>都匀</td><td><code>duyun</code></td><td><code>dy</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>RZH</code></td><td>温州</td><td><code>wenzhou</code></td><td><code>wz</code></td><td>温州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>RZK</code></td><td>日照</td><td><code>rizhao</code></td><td><code>rz</code></td><td>日照</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>RZT</code></td><td>大石寨</td><td><code>dashizhai</code></td><td><code>dsz</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SAA</code></td><td>三灶东</td><td><code>sanzaodong</code></td><td><code>szd</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SAH</code></td><td>松江北</td><td><code>songjiangbei</code></td><td><code>sjb</code></td><td>上海</td><td>上海市</td><td class="td-empty"></td></tr>
    <tr><td><code>SAJ</code></td><td>桑园子</td><td><code>sangyuanzi</code></td><td><code>syz</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>SAO</code></td><td>山南</td><td><code>shannan</code></td><td><code>sna</code></td><td>山南</td><td>西藏自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>SAS</code></td><td>沙县</td><td><code>shaxian</code></td><td><code>sx</code></td><td>沙县</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>SAU</code></td><td>射阳</td><td><code>sheyang</code></td><td><code>sy</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>SAY</code></td><td>三原</td><td><code>sanyuan</code></td><td><code>sy</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>SBA</code></td><td>深圳机场北</td><td><code>shenzhenjichangbei</code></td><td><code>szjcb</code></td><td>深圳</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SBB</code></td><td>双城北</td><td><code>shuangchengbei</code></td><td><code>scb</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SBJ</code></td><td>肃北</td><td><code>subei</code></td><td><code>sb</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>SBM</code></td><td>松河</td><td><code>songhe</code></td><td><code>sh</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>SBN</code></td><td>山坡东</td><td><code>shanpodong</code></td><td><code>spd</code></td><td>武汉</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>SBP</code></td><td>上板城</td><td><code>shangbancheng</code></td><td><code>sbc</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>SBT</code></td><td>沈阳北</td><td><code>shenyangbei</code></td><td><code>syb</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SBY</code></td><td>商洛北</td><td><code>shangluobei</code></td><td><code>slb</code></td><td>商洛</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>SBZ</code></td><td>双牌</td><td><code>shuangpai</code></td><td><code>sp</code></td><td>永州</td><td>湖南省</td><td>南宁铁路局</td></tr>
    <tr><td><code>SCA</code></td><td>深圳机场</td><td><code>shenzhenjichang</code></td><td><code>szjc</code></td><td>深圳</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SCB</code></td><td>双城堡</td><td><code>shuangchengpu</code></td><td><code>scp</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SCE</code></td><td>三岔湖</td><td><code>sanchahu</code></td><td><code>sch</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>SCF</code></td><td>三门峡南</td><td><code>sanmenxianan</code></td><td><code>smxn</code></td><td>三门峡</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>SCL</code></td><td>山城镇</td><td><code>shanchengzhen</code></td><td><code>scz</code></td><td>通化</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>SCP</code></td><td>沙城</td><td><code>shacheng</code></td><td><code>sc</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>SCR</code></td><td>莎车</td><td><code>shache</code></td><td><code>sc</code></td><td>喀什</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>SCS</code></td><td>顺昌</td><td><code>shunchang</code></td><td><code>sc</code></td><td>南平</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>SCU</code></td><td>遂昌</td><td><code>suichang</code></td><td><code>sc</code></td><td>丽水</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>SDE</code></td><td>三星堆</td><td><code>sanxingdui</code></td><td><code>sxd</code></td><td>德阳</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>SDG</code></td><td>石城东</td><td><code>shichengdong</code></td><td><code>scd</code></td><td>赣州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>SDH</code></td><td>三堂集</td><td><code>santangji</code></td><td><code>stj</code></td><td>阜阳</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>SDJ</code></td><td>山丹</td><td><code>shandan</code></td><td><code>sd</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>SDT</code></td><td>沈阳东</td><td><code>shenyangdong</code></td><td><code>syd</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SDU</code></td><td>舒城东</td><td><code>shuchengdong</code></td><td><code>scd</code></td><td>六安</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>SEM</code></td><td>师宗</td><td><code>shizong</code></td><td><code>sz</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>SEP</code></td><td>十渡</td><td><code>shidu</code></td><td><code>sd</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>SEQ</code></td><td>三亚</td><td><code>sanya</code></td><td><code>sy</code></td><td>三亚</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SER</code></td><td>霍城</td><td><code>huocheng</code></td><td><code>hc</code></td><td>伊宁</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>SEU</code></td><td>嵊州北</td><td><code>shengzhoubei</code></td><td><code>szb</code></td><td>绍兴</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>SEV</code></td><td>神头</td><td><code>shentou</code></td><td><code>st</code></td><td>朔州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>SFB</code></td><td>绥芬河</td><td><code>suifenhe</code></td><td><code>sfh</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SFE</code></td><td>什邡西</td><td><code>shifangxi</code></td><td><code>sfx</code></td><td>德阳</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>SFF</code></td><td>宋城路</td><td><code>songchenglu</code></td><td><code>scl</code></td><td>开封</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>SFJ</code></td><td>沙坡头</td><td><code>shapotou</code></td><td><code>spt</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>SFM</code></td><td>沙沱</td><td><code>shatuo</code></td><td><code>st</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>SFX</code></td><td>三间房</td><td><code>sanjianfang</code></td><td><code>sjf</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>SGB</code></td><td>绥化南</td><td><code>suihuanan</code></td><td><code>shn</code></td><td>绥化</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>SGQ</code></td><td>韶关东</td><td><code>shaoguandong</code></td><td><code>sgd</code></td><td>韶关</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SHB</code></td><td>绥化</td><td><code>suihua</code></td><td><code>sh</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SHC</code></td><td>赛汗塔拉</td><td><code>saihantala</code></td><td><code>shtl</code></td><td>锡林郭勒</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>SHD</code></td><td>山海关</td><td><code>shanhaiguan</code></td><td><code>shg</code></td><td>秦皇岛</td><td>河北省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>SHH</code></td><td>上海</td><td><code>shanghai</code></td><td><code>sh</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>SHJ</code></td><td>疏勒河</td><td><code>shulehe</code></td><td><code>slh</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>SHM</code></td><td>施家嘴</td><td><code>shijiazui</code></td><td><code>sjz</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>SHP</code></td><td>沙河</td><td><code>shahe</code></td><td><code>sh</code></td><td>北京</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>SHQ</code></td><td>深井</td><td><code>shenjing</code></td><td><code>sj</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SHS</code></td><td>三明北</td><td><code>sanmingbei</code></td><td><code>smb</code></td><td>三明</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>SHX</code></td><td>索图罕</td><td><code>suotuhan</code></td><td><code>sth</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>SHY</code></td><td>蜀河</td><td><code>shuhe</code></td><td><code>sh</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>SIA</code></td><td>十字门</td><td><code>shizimen</code></td><td><code>szm</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SIB</code></td><td>绥棱</td><td><code>suiling</code></td><td><code>sl</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SID</code></td><td>水泉</td><td><code>shuiquan</code></td><td><code>sq</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>SIF</code></td><td>商丘东</td><td><code>shangqiudong</code></td><td><code>sqd</code></td><td>商丘</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>SIN</code></td><td>松滋西</td><td><code>songzixi</code></td><td><code>szx</code></td><td>荆州</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>SIR</code></td><td>四棵树</td><td><code>sikeshu</code></td><td><code>sks</code></td><td>塔城</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>SIS</code></td><td>松溪</td><td><code>songxi</code></td><td><code>sx</code></td><td>南平</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>SJA</code></td><td>沙井西</td><td><code>shajingxi</code></td><td><code>sjx</code></td><td>深圳</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>SJB</code></td><td>尚家</td><td><code>shangjia</code></td><td><code>sj</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SJD</code></td><td>十家子</td><td><code>shijiazi</code></td><td><code>sjz</code></td><td>阜新</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>SJI</code></td><td>肃宁河间</td><td><code>suninghejian</code></td><td><code>snhj</code></td><td>沧州</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>SJJ</code></td><td>邵家堂</td><td><code>shaojiatang</code></td><td><code>sjt</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>SJL</code></td><td>长白山西</td><td><code>changbaishanxi</code></td><td><code>cbsx</code></td><td>白山</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>SJP</code></td><td>石家庄</td><td><code>shijiazhuang</code></td><td><code>sjz</code></td><td>石家庄</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>SJQ</code></td><td>三水</td><td><code>sanshui</code></td><td><code>ss</code></td><td>佛山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SJU</code></td><td>盛泽</td><td><code>shengze</code></td><td><code>sz</code></td><td>苏州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>SKB</code></td><td>孙吴</td><td><code>sunwu</code></td><td><code>sw</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SKD</code></td><td>三江口</td><td><code>sanjiangkou</code></td><td><code>sjk</code></td><td>铁岭</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>SKF</code></td><td>沈丘北</td><td><code>shenqiubei</code></td><td><code>sqb</code></td><td>周口</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>SKT</code></td><td>沙河口</td><td><code>shahekou</code></td><td><code>shk</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SKU</code></td><td>嵊州新昌</td><td><code>shengzhouxinchang</code></td><td><code>szxc</code></td><td>绍兴</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>SLA</code></td><td>狮岭</td><td><code>shiling</code></td><td><code>sl</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SLC</code></td><td>萨拉齐</td><td><code>salaqi</code></td><td><code>slq</code></td><td>包头</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>SLH</code></td><td>绍兴北</td><td><code>shaoxingbei</code></td><td><code>sxb</code></td><td>绍兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>SLL</code></td><td>舒兰</td><td><code>shulan</code></td><td><code>sl</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>SLM</code></td><td>石林</td><td><code>shilin</code></td><td><code>sl</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>SLP</code></td><td>沙岭子</td><td><code>shalingzi</code></td><td><code>slz</code></td><td>张家口</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>SLQ</code></td><td>石龙</td><td><code>shilong</code></td><td><code>sl</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SME</code></td><td>寿安</td><td><code>shouan</code></td><td><code>sa</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>SMF</code></td><td>三门峡</td><td><code>sanmenxia</code></td><td><code>smx</code></td><td>三门峡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>SML</code></td><td>双吉</td><td><code>shuangji</code></td><td><code>sj</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>SMM</code></td><td>三家寨</td><td><code>sanjiazhai</code></td><td><code>sjz</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>SMN</code></td><td>神农架</td><td><code>shennongjia</code></td><td><code>snj</code></td><td>神农架</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>SMR</code></td><td>鄯善北</td><td><code>shanshanbei</code></td><td><code>ssb</code></td><td>吐鲁番</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>SMS</code></td><td>三元区</td><td><code>sanyuanqu</code></td><td><code>syq</code></td><td>三明</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>SMU</code></td><td>苏州南</td><td><code>suzhounan</code></td><td><code>szn</code></td><td>苏州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>SMV</code></td><td>神池</td><td><code>shenchi</code></td><td><code>sc</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>SNA</code></td><td>汕头南</td><td><code>shantounan</code></td><td><code>stn</code></td><td>汕头</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SND</code></td><td>绥中北</td><td><code>suizhongbei</code></td><td><code>szb</code></td><td>葫芦岛</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>SNE</code></td><td>双龙南</td><td><code>shuanglongnan</code></td><td><code>sln</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>SNH</code></td><td>上海南</td><td><code>shanghainan</code></td><td><code>shn</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>SNK</code></td><td>莘县</td><td><code>shenxian</code></td><td><code>sx</code></td><td>聊城</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SNN</code></td><td>十堰</td><td><code>shiyan</code></td><td><code>sy</code></td><td>十堰</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>SNQ</code></td><td>韶关</td><td><code>shaoguan</code></td><td><code>sg</code></td><td>韶关</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SNS</code></td><td>上杭</td><td><code>shanghang</code></td><td><code>sh</code></td><td>龙岩</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>SNT</code></td><td>索伦</td><td><code>suolun</code></td><td><code>sl</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SNU</code></td><td>睢宁</td><td><code>suining</code></td><td><code>sn</code></td><td>徐州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>SNV</code></td><td>山阴</td><td><code>shanyin</code></td><td><code>sy</code></td><td>朔州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>SNZ</code></td><td>兴业</td><td><code>xingye</code></td><td><code>xy</code></td><td>玉林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>SOA</code></td><td>畲江北</td><td><code>shejiangbei</code></td><td><code>sjb</code></td><td>梅州</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>SOB</code></td><td>宋</td><td><code>song</code></td><td><code>son</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SOE</code></td><td>松潘</td><td><code>songpan</code></td><td><code>sp</code></td><td>阿坝藏族羌族自治州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>SOH</code></td><td>绍兴</td><td><code>shaoxing</code></td><td><code>sx</code></td><td>绍兴</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>SOK</code></td><td>商河北</td><td><code>shanghebei</code></td><td><code>shb</code></td><td>济南</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SON</code></td><td>遂平</td><td><code>suiping</code></td><td><code>sp</code></td><td>驻马店</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>SOP</code></td><td>顺义</td><td><code>shunyi</code></td><td><code>sy</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>SOQ</code></td><td>大禾塘</td><td><code>shaodong</code></td><td><code>dh</code></td><td>邵东</td><td>福建省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SOT</code></td><td>沈阳南</td><td><code>shenyangnan</code></td><td><code>syn</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SOU</code></td><td>寿县</td><td><code>shouxian</code></td><td><code>sx</code></td><td>淮南</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>SOZ</code></td><td>三江县</td><td><code>sanjiangxian</code></td><td><code>sjx</code></td><td>柳州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>SPB</code></td><td>石磷</td><td><code>shilin</code></td><td><code>sl</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SPF</code></td><td>商丘南</td><td><code>shangqiunan</code></td><td><code>sqn</code></td><td>商丘</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>SPJ</code></td><td>上腰墩</td><td><code>shangyaodun</code></td><td><code>syd</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>SPQ</code></td><td>石牌</td><td><code>shipai</code></td><td><code>sp</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SPT</code></td><td>四平</td><td><code>siping</code></td><td><code>sp</code></td><td>四平</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SQB</code></td><td>山市</td><td><code>shanshi</code></td><td><code>ss</code></td><td>牡丹江</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>SQE</code></td><td>石桥</td><td><code>shiqiao</code></td><td><code>sq</code></td><td>达州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>SQF</code></td><td>商丘</td><td><code>shangqiu</code></td><td><code>sq</code></td><td>商丘</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>SQH</code></td><td>水家湖</td><td><code>shuijiahu</code></td><td><code>sjh</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>SQN</code></td><td>沈丘</td><td><code>shenqiu</code></td><td><code>sq</code></td><td>周口</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>SQS</code></td><td>双洋</td><td><code>shuangyang</code></td><td><code>sy</code></td><td>龙岩</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>SQT</code></td><td>石桥子</td><td><code>shiqiaozi</code></td><td><code>sqz</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SQU</code></td><td>宿迁</td><td><code>suqian</code></td><td><code>sq</code></td><td>宿迁</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>SRA</code></td><td>神山</td><td><code>shenshan</code></td><td><code>ss</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SRB</code></td><td>石人城</td><td><code>shirencheng</code></td><td><code>src</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SRD</code></td><td>三十家</td><td><code>sanshijia</code></td><td><code>ssj</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>SRG</code></td><td>上饶</td><td><code>shangrao</code></td><td><code>sr</code></td><td>上饶</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>SRH</code></td><td>宿州东</td><td><code>suzhoudong</code></td><td><code>szd</code></td><td>宿州</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>SRJ</code></td><td>肃州</td><td><code>suzhou</code></td><td><code>sz</code></td><td>酒泉</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>SRO</code></td><td>桑日</td><td><code>sangri</code></td><td><code>sri</code></td><td>桑日</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>SRP</code></td><td>石景山南</td><td><code>shijingshannan</code></td><td><code>sjsn</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>SRQ</code></td><td>神州</td><td><code>shenzhou</code></td><td><code>sz</code></td><td>万宁</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SRS</code></td><td>三元西</td><td><code>sanyuanxi</code></td><td><code>syx</code></td><td>三明</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>SSB</code></td><td>双鸭山</td><td><code>shuangyashan</code></td><td><code>sys</code></td><td>双鸭山</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SSH</code></td><td>绍兴东</td><td><code>shaoxingdong</code></td><td><code>sxd</code></td><td>绍兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>SSQ</code></td><td>韶山</td><td><code>shaoshan</code></td><td><code>ss</code></td><td>湘潭</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SSR</code></td><td>鄯善</td><td><code>shanshan</code></td><td><code>ss</code></td><td>吐鲁番</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>SSS</code></td><td>水茜</td><td><code>shuixi</code></td><td><code>sx</code></td><td>三明</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>SSU</code></td><td>宿松东</td><td><code>susongdong</code></td><td><code>ssd</code></td><td>安庆</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>SSX</code></td><td>九三</td><td><code>jiusan</code></td><td><code>js</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>STB</code></td><td>四方台</td><td><code>sifangtai</code></td><td><code>sft</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>STE</code></td><td>石梯</td><td><code>shiti</code></td><td><code>st</code></td><td>达州</td><td>陕西省</td><td>成都铁路局</td></tr>
    <tr><td><code>STS</code></td><td>古田会址</td><td><code>gutianhuizhi</code></td><td><code>gthz</code></td><td>龙岩</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>STV</code></td><td>石楼县</td><td><code>shilouxian</code></td><td><code>slx</code></td><td>吕梁</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>SUB</code></td><td>孙家</td><td><code>sunjia</code></td><td><code>sj</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SUD</code></td><td>上园</td><td><code>shangyuan</code></td><td><code>sy</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>SUE</code></td><td>水土</td><td><code>shuitu</code></td><td><code>st</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>SUP</code></td><td>胜芳</td><td><code>shengfang</code></td><td><code>sf</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>SUR</code></td><td>疏勒</td><td><code>shule</code></td><td><code>sl</code></td><td>喀什</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>SUU</code></td><td>松阳</td><td><code>songyang</code></td><td><code>sy</code></td><td>丽水</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>SUV</code></td><td>朔州</td><td><code>shuozhou</code></td><td><code>sz</code></td><td>朔州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>SVA</code></td><td>顺德北</td><td><code>shundebei</code></td><td><code>sdb</code></td><td>佛山</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SVE</code></td><td>水江西</td><td><code>shuijiangxi</code></td><td><code>sjx</code></td><td>南川</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>SVK</code></td><td>上高镇</td><td><code>shanggaozhen</code></td><td><code>sgz</code></td><td>泰安</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>SVM</code></td><td>嵩明</td><td><code>songming</code></td><td><code>sm</code></td><td>昆明</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>SVP</code></td><td>三合庄</td><td><code>sanhezhuang</code></td><td><code>shz</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>SVS</code></td><td>三明</td><td><code>sanming</code></td><td><code>sm</code></td><td>三明</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>SVU</code></td><td>上虞南</td><td><code>shangyunan</code></td><td><code>syn</code></td><td>绍兴</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>SWB</code></td><td>神树</td><td><code>shenshu</code></td><td><code>ss</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SWE</code></td><td>沙湾南</td><td><code>shawannan</code></td><td><code>swn</code></td><td>乐山</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>SWN</code></td><td>商城</td><td><code>shangcheng</code></td><td><code>sc</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>SWP</code></td><td>上万</td><td><code>shangwan</code></td><td><code>sw</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>SWS</code></td><td>邵武</td><td><code>shaowu</code></td><td><code>sw</code></td><td>南平</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>SWT</code></td><td>深井子</td><td><code>shenjingzi</code></td><td><code>sjz</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SWZ</code></td><td>三江南</td><td><code>sanjiangnan</code></td><td><code>sjn</code></td><td>柳州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>SXA</code></td><td>邵阳西</td><td><code>shaoyangxi</code></td><td><code>syx</code></td><td>邵阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SXC</code></td><td>商都</td><td><code>shangdu</code></td><td><code>sd</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>SXF</code></td><td>三门峡西</td><td><code>sanmenxiaxi</code></td><td><code>smxx</code></td><td>三门峡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>SXH</code></td><td>上海西</td><td><code>shanghaixi</code></td><td><code>shx</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>SXJ</code></td><td>石峡子</td><td><code>shixiazi</code></td><td><code>sxz</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>SXL</code></td><td>石岘</td><td><code>shixian</code></td><td><code>sx</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>SXM</code></td><td>上西铺</td><td><code>shangxipu</code></td><td><code>sxp</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>SXP</code></td><td>石家庄东</td><td><code>shijiazhuangdong</code></td><td><code>sjzd</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>SXR</code></td><td>沙湾市</td><td><code>shawanshi</code></td><td><code>sws</code></td><td>塔城</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>SXT</code></td><td>苏家屯</td><td><code>sujiatun</code></td><td><code>sjt</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SXY</code></td><td>石泉县</td><td><code>shiquanxian</code></td><td><code>sqx</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>SXZ</code></td><td>遂溪</td><td><code>suixi</code></td><td><code>sx</code></td><td>湛江</td><td>广东省</td><td>南宁铁路局</td></tr>
    <tr><td><code>SYB</code></td><td>绥阳</td><td><code>suiyang</code></td><td><code>sy</code></td><td>牡丹江</td><td>贵州省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SYJ</code></td><td>三阳川</td><td><code>sanyangchuan</code></td><td><code>syc</code></td><td>天水</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>SYL</code></td><td>三源浦</td><td><code>sanyuanpu</code></td><td><code>syp</code></td><td>通化</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>SYM</code></td><td>石林西</td><td><code>shilinxi</code></td><td><code>slx</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>SYP</code></td><td>肃宁</td><td><code>suning</code></td><td><code>sn</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>SYQ</code></td><td>邵阳</td><td><code>shaoyang</code></td><td><code>sy</code></td><td>邵阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SYT</code></td><td>沈阳</td><td><code>shenyang</code></td><td><code>sy</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>SYU</code></td><td>三阳</td><td><code>sanyang</code></td><td><code>sy</code></td><td>黄山</td><td>湖南省</td><td>兰州铁路局</td></tr>
    <tr><td><code>SYV</code></td><td>寿阳</td><td><code>shouyang</code></td><td><code>sy</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>SZA</code></td><td>桑植</td><td><code>sangzhi</code></td><td><code>sz</code></td><td>张家界</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>SZB</code></td><td>尚志</td><td><code>shangzhi</code></td><td><code>sz</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>SZD</code></td><td>绥中</td><td><code>suizhong</code></td><td><code>sz</code></td><td>葫芦岛</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>SZE</code></td><td>黄水</td><td><code>huangshui</code></td><td><code>hs</code></td><td>石柱县</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>SZH</code></td><td>苏州</td><td><code>suzhou</code></td><td><code>sz</code></td><td>苏州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>SZI</code></td><td>深州东</td><td><code>shenzhoudong</code></td><td><code>szd</code></td><td>深州</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>SZN</code></td><td>随州</td><td><code>suizhou</code></td><td><code>sz</code></td><td>随州</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>SZQ</code></td><td>深圳</td><td><code>shenzhen</code></td><td><code>sz</code></td><td>深圳</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>SZR</code></td><td>石河子</td><td><code>shihezi</code></td><td><code>shz</code></td><td>石河子</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>TAB</code></td><td>桃山</td><td><code>taoshan</code></td><td><code>ts</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>TAD</code></td><td>台安南</td><td><code>taiannan</code></td><td><code>tan</code></td><td>鞍山</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>TAJ</code></td><td>通安驿</td><td><code>tonganyi</code></td><td><code>tay</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>TAK</code></td><td>泰山</td><td><code>taishan</code></td><td><code>ts</code></td><td>泰安</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>TAM</code></td><td>通海</td><td><code>tonghai</code></td><td><code>th</code></td><td>玉溪</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>TAP</code></td><td>通州西</td><td><code>tongzhouxi</code></td><td><code>tzx</code></td><td>北京</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>TAR</code></td><td>吐鲁番北</td><td><code>tulufanbei</code></td><td><code>tlfb</code></td><td>吐鲁番</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>TAU</code></td><td>太湖南</td><td><code>taihunan</code></td><td><code>thn</code></td><td>安庆</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>TAZ</code></td><td>藤县</td><td><code>tengxian</code></td><td><code>tx</code></td><td>梧州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>TBB</code></td><td>通北</td><td><code>tongbei</code></td><td><code>tb</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>TBE</code></td><td>桐梓北</td><td><code>tongzibei</code></td><td><code>tzb</code></td><td>遵义</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>TBF</code></td><td>桐柏</td><td><code>tongbai</code></td><td><code>tb</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>TBP</code></td><td>天津北</td><td><code>tianjinbei</code></td><td><code>tjb</code></td><td>天津</td><td>天津市</td><td class="td-empty"></td></tr>
    <tr><td><code>TBU</code></td><td>桐庐东</td><td><code>tongludong</code></td><td><code>tld</code></td><td>杭州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>TBY</code></td><td>铜川</td><td><code>tongchuan</code></td><td><code>tc</code></td><td>铜川</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>TBZ</code></td><td>田东北</td><td><code>tiandongbei</code></td><td><code>tdb</code></td><td>百色</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>TCH</code></td><td>桐乡</td><td><code>tongxiang</code></td><td><code>tx</code></td><td>嘉兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>TCJ</code></td><td>土门子</td><td><code>tumenzi</code></td><td><code>tmz</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>TCK</code></td><td>桃村</td><td><code>taocun</code></td><td><code>tc</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>TCT</code></td><td>汤山城</td><td><code>tangshancheng</code></td><td><code>tsc</code></td><td>丹东</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>TCU</code></td><td>太仓</td><td><code>taicang</code></td><td><code>tc</code></td><td>苏州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>TCX</code></td><td>汤池</td><td><code>tangchi</code></td><td><code>tc</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TCY</code></td><td>铜川东</td><td><code>tongchuandong</code></td><td><code>tcd</code></td><td>铜川</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>TDE</code></td><td>桐梓东</td><td><code>tongzidong</code></td><td><code>tzd</code></td><td>遵义</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>TDU</code></td><td>太和东</td><td><code>taihedong</code></td><td><code>thd</code></td><td>阜阳</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>TDV</code></td><td>太原东</td><td><code>taiyuandong</code></td><td><code>tyd</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>TDY</code></td><td>铜川北</td><td><code>tongchuanbei</code></td><td><code>tcb</code></td><td>铜川</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>TDZ</code></td><td>田东</td><td><code>tiandong</code></td><td><code>td</code></td><td>百色</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>TEB</code></td><td>太平镇</td><td><code>taipingzhen</code></td><td><code>tpz</code></td><td>双鸭山</td><td>辽宁省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>TEK</code></td><td>滕州东</td><td><code>tengzhoudong</code></td><td><code>tzd</code></td><td>枣庄</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>TEN</code></td><td>天河街</td><td><code>tianhejie</code></td><td><code>thj</code></td><td>武汉</td><td>广东省</td><td>武汉铁路局</td></tr>
    <tr><td><code>TEU</code></td><td>台州</td><td><code>taizhou</code></td><td><code>tz</code></td><td>台州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>TEV</code></td><td>太谷东</td><td><code>taigudong</code></td><td><code>tgd</code></td><td>晋中</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>TEX</code></td><td>图里河</td><td><code>tulihe</code></td><td><code>tlh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TFR</code></td><td>吐鲁番</td><td><code>tulufan</code></td><td><code>tlf</code></td><td>吐鲁番</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>TFT</code></td><td>田师府</td><td><code>tianshifu</code></td><td><code>tsf</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TFZ</code></td><td>田林</td><td><code>tianlin</code></td><td><code>tl</code></td><td>百色</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>TGC</code></td><td>土贵乌拉</td><td><code>tuguiwula</code></td><td><code>tgwl</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>TGP</code></td><td>塘沽</td><td><code>tanggu</code></td><td><code>tg</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>TGV</code></td><td>太谷</td><td><code>taigu</code></td><td><code>tg</code></td><td>晋中</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>TGY</code></td><td>潼关</td><td><code>tongguan</code></td><td><code>tg</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>THA</code></td><td>天涯海角</td><td><code>tianyahaijiao</code></td><td><code>tyhj</code></td><td>三亚</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>THB</code></td><td>汤旺河</td><td><code>tangwanghe</code></td><td><code>twh</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>THF</code></td><td>唐河</td><td><code>tanghe</code></td><td><code>th</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>THG</code></td><td>泰和</td><td><code>taihe</code></td><td><code>th</code></td><td>吉安</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>THL</code></td><td>通化</td><td><code>tonghua</code></td><td><code>th</code></td><td>通化</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>THN</code></td><td>汤逊湖</td><td><code>tangxunhu</code></td><td><code>txh</code></td><td>武汉</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>THR</code></td><td>吐哈</td><td><code>tuha</code></td><td><code>th</code></td><td>吐鲁番</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>THX</code></td><td>塔哈</td><td><code>taha</code></td><td><code>th</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TID</code></td><td>台安</td><td><code>taian</code></td><td><code>ta</code></td><td>鞍山</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>TIE</code></td><td>天府机场</td><td><code>tianfujichang</code></td><td><code>tfjc</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>TIJ</code></td><td>天水南</td><td><code>tianshuinan</code></td><td><code>tsn</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>TIP</code></td><td>天津南</td><td><code>tianjinnan</code></td><td><code>tjn</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>TIT</code></td><td>太平川</td><td><code>taipingchuan</code></td><td><code>tpc</code></td><td>松原</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TIU</code></td><td>天台山</td><td><code>tiantaishan</code></td><td><code>tts</code></td><td>台州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>TIV</code></td><td>太谷西</td><td><code>taiguxi</code></td><td><code>tgx</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>TIX</code></td><td>团结</td><td><code>tuanjie</code></td><td><code>tj</code></td><td>齐齐哈尔</td><td>重庆市</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TIZ</code></td><td>亭亮</td><td><code>tingliang</code></td><td><code>tl</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>TJB</code></td><td>同江</td><td><code>tongjiang</code></td><td><code>tj</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>TJH</code></td><td>铜陵</td><td><code>tongling</code></td><td><code>tl</code></td><td>铜陵</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>TJN</code></td><td>天河机场</td><td><code>tianhejichang</code></td><td><code>thjc</code></td><td>武汉</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>TJP</code></td><td>天津</td><td><code>tianjin</code></td><td><code>tj</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>TJR</code></td><td>铁厂沟</td><td><code>tiechanggou</code></td><td><code>tcg</code></td><td>塔城</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>TKH</code></td><td>太湖</td><td><code>taihu</code></td><td><code>th</code></td><td>安庆</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>TKN</code></td><td>天门</td><td><code>tianmen</code></td><td><code>tm</code></td><td>天门</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>TKX</code></td><td>杜尔伯特</td><td><code>duerbote</code></td><td><code>debt</code></td><td>大庆</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TLB</code></td><td>铁力</td><td><code>tieli</code></td><td><code>tl</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>TLD</code></td><td>通辽</td><td><code>tongliao</code></td><td><code>tl</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>TLP</code></td><td>南堡北</td><td><code>nanpubei</code></td><td><code>npb</code></td><td>唐山</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>TLS</code></td><td>太姥山</td><td><code>taimushan</code></td><td><code>tms</code></td><td>宁德</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>TLT</code></td><td>铁岭</td><td><code>tieling</code></td><td><code>tl</code></td><td>铁岭</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TLU</code></td><td>桐庐</td><td><code>tonglu</code></td><td><code>tl</code></td><td>杭州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>TLX</code></td><td>泰来</td><td><code>tailai</code></td><td><code>tl</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TMD</code></td><td>吐列毛杜</td><td><code>tuliemaodu</code></td><td><code>tlmd</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>TMK</code></td><td>泰安</td><td><code>taian</code></td><td><code>ta</code></td><td>泰安</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>TML</code></td><td>图们</td><td><code>tumen</code></td><td><code>tm</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>TMN</code></td><td>天门北</td><td><code>tianmenbei</code></td><td><code>tmb</code></td><td>天门</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>TMR</code></td><td>图木舒克</td><td><code>tumushuke</code></td><td><code>tmsk</code></td><td>喀什</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>TMU</code></td><td>头门港</td><td><code>toumengang</code></td><td><code>tmg</code></td><td>台州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>TND</code></td><td>天义</td><td><code>tianyi</code></td><td><code>ty</code></td><td>赤峰</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>TNJ</code></td><td>谭家井</td><td><code>tanjiajing</code></td><td><code>tjj</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>TNN</code></td><td>天门南</td><td><code>tianmennan</code></td><td><code>tmn</code></td><td>天门</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>TNS</code></td><td>泰宁</td><td><code>taining</code></td><td><code>tn</code></td><td>三明</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>TNU</code></td><td>太仓南</td><td><code>taicangnan</code></td><td><code>tcn</code></td><td>苏州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>TNV</code></td><td>太原南</td><td><code>taiyuannan</code></td><td><code>tyn</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>TNW</code></td><td>铜仁南</td><td><code>tongrennan</code></td><td><code>trn</code></td><td>铜仁</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>TOE</code></td><td>统景</td><td><code>tongjing</code></td><td><code>tj</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>TOK</code></td><td>桃村北</td><td><code>taocunbei</code></td><td><code>tcb</code></td><td>烟台</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>TOP</code></td><td>中仓</td><td><code>zhongcang</code></td><td><code>zc</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>TOU</code></td><td>桐城东</td><td><code>tongchengdong</code></td><td><code>tcd</code></td><td>安庆</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>TPT</code></td><td>陶赖昭</td><td><code>taolaizhao</code></td><td><code>tlz</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TQJ</code></td><td>土桥子</td><td><code>tuqiaozi</code></td><td><code>tqz</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>TQT</code></td><td>太阳升</td><td><code>taiyangsheng</code></td><td><code>tys</code></td><td>大庆</td><td>黑龙江省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TQX</code></td><td>图强</td><td><code>tuqiang</code></td><td><code>tq</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TRC</code></td><td>土牧尔台</td><td><code>tumuertai</code></td><td><code>tmet</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>TRJ</code></td><td>天祝西</td><td><code>tianzhuxi</code></td><td><code>tzx</code></td><td>武威</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>TRQ</code></td><td>通道</td><td><code>tongdao</code></td><td><code>td</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>TRZ</code></td><td>田阳</td><td><code>tianyang</code></td><td><code>ty</code></td><td>百色</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>TSI</code></td><td>唐山西</td><td><code>tangshanxi</code></td><td><code>tsx</code></td><td>唐山</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>TSJ</code></td><td>天水</td><td><code>tianshui</code></td><td><code>ts</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>TSP</code></td><td>唐山</td><td><code>tangshan</code></td><td><code>ts</code></td><td>唐山</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>TST</code></td><td>通远堡西</td><td><code>tongyuanpuxi</code></td><td><code>typx</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TSW</code></td><td>土溪</td><td><code>tuxi</code></td><td><code>tx</code></td><td>达州</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>TTE</code></td><td>天河潭</td><td><code>tianhetan</code></td><td><code>tht</code></td><td>贵阳</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>TTH</code></td><td>桐城</td><td><code>tongcheng</code></td><td><code>tc</code></td><td>安庆</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>TTK</code></td><td>台前</td><td><code>taiqian</code></td><td><code>tq</code></td><td>濮阳</td><td>河南省</td><td>济南铁路局</td></tr>
    <tr><td><code>TTN</code></td><td>土地堂东</td><td><code>tuditangdong</code></td><td><code>tdtd</code></td><td>武汉</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>TUJ</code></td><td>甜水堡</td><td><code>tianshuibu</code></td><td><code>tsb</code></td><td>庆阳</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>TUT</code></td><td>通途</td><td><code>tongtu</code></td><td><code>tt</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TUU</code></td><td>桐城南</td><td><code>tongchengnan</code></td><td><code>tcn</code></td><td>安庆</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>TVC</code></td><td>托克托东</td><td><code>tuoketuodong</code></td><td><code>tktd</code></td><td>呼和浩特</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>TVT</code></td><td>洮南</td><td><code>taonan</code></td><td><code>tn</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TVW</code></td><td>潼南</td><td><code>tongnan</code></td><td><code>tn</code></td><td>潼南</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>TVX</code></td><td>塔尔气</td><td><code>taerqi</code></td><td><code>teq</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TWJ</code></td><td>通渭</td><td><code>tongwei</code></td><td><code>tw</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>TWK</code></td><td>台前东</td><td><code>taiqiandong</code></td><td><code>tqd</code></td><td>濮阳</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>TWQ</code></td><td>亚龙湾</td><td><code>yalongwan</code></td><td><code>ylw</code></td><td>三亚</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>TXJ</code></td><td>同心</td><td><code>tongxin</code></td><td><code>tx</code></td><td>吴忠</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>TXK</code></td><td>滕州</td><td><code>tengzhou</code></td><td><code>tz</code></td><td>枣庄</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>TXL</code></td><td>通化县</td><td><code>tonghuaxian</code></td><td><code>thx</code></td><td>通化</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>TXP</code></td><td>天津西</td><td><code>tianjinxi</code></td><td><code>tjx</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>TXX</code></td><td>塔河</td><td><code>tahe</code></td><td><code>th</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>TYA</code></td><td>桃源</td><td><code>taoyuan</code></td><td><code>ty</code></td><td>常德</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>TYB</code></td><td>汤原</td><td><code>tangyuan</code></td><td><code>ty</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>TYF</code></td><td>汤阴</td><td><code>tangyin</code></td><td><code>ty</code></td><td>安阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>TYJ</code></td><td>太阳山</td><td><code>taiyangshan</code></td><td><code>tys</code></td><td>吴忠</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>TYP</code></td><td>塔崖驿</td><td><code>tayayi</code></td><td><code>tyy</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>TYT</code></td><td>通远堡</td><td><code>tongyuanpu</code></td><td><code>typ</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>TYV</code></td><td>太原</td><td><code>taiyuan</code></td><td><code>ty</code></td><td>太原</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>TZH</code></td><td>台州西</td><td><code>taizhouxi</code></td><td><code>tzx</code></td><td>台州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>TZJ</code></td><td>天祝</td><td><code>tianzhu</code></td><td><code>tz</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>TZK</code></td><td>郯城</td><td><code>tancheng</code></td><td><code>tc</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>TZP</code></td><td>统军庄</td><td><code>tongjunzhuang</code></td><td><code>tjz</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>TZR</code></td><td>塔城</td><td><code>tacheng</code></td><td><code>tc</code></td><td>塔城</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>TZV</code></td><td>天镇</td><td><code>tianzhen</code></td><td><code>tz</code></td><td>大同</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>UAH</code></td><td>六安</td><td><code>luan</code></td><td><code>la</code></td><td>六安</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>UAP</code></td><td>卢龙</td><td><code>lulong</code></td><td><code>ll</code></td><td>秦皇岛</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>UAQ</code></td><td>雷州</td><td><code>leizhou</code></td><td><code>lz</code></td><td>湛江</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>UBE</code></td><td>荔波</td><td><code>libo</code></td><td><code>lb</code></td><td>都匀</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>UBZ</code></td><td>来宾</td><td><code>laibin</code></td><td><code>lb</code></td><td>来宾</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>UCH</code></td><td>芦潮港</td><td><code>luchaogang</code></td><td><code>lcg</code></td><td>上海</td><td>上海市</td><td>上海铁路局</td></tr>
    <tr><td><code>UCK</code></td><td>聊城</td><td><code>liaocheng</code></td><td><code>lc</code></td><td>聊城</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>UCP</code></td><td>黎城</td><td><code>licheng</code></td><td><code>lc</code></td><td>长治</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>UCZ</code></td><td>来宾北</td><td><code>laibinbei</code></td><td><code>lbb</code></td><td>来宾</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>UDE</code></td><td>泸州东</td><td><code>luzhoudong</code></td><td><code>lzd</code></td><td>泸州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>UDH</code></td><td>江都</td><td><code>jiangdu</code></td><td><code>jd</code></td><td>扬州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>UDP</code></td><td>滦河</td><td><code>luanhe</code></td><td><code>lh</code></td><td>唐山</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>UDQ</code></td><td>冷水江东</td><td><code>lengshuijiangdong</code></td><td><code>lsjd</code></td><td>娄底</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>UDV</code></td><td>灵石东</td><td><code>lingshidong</code></td><td><code>lsd</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>UEH</code></td><td>姜堰</td><td><code>jiangyan</code></td><td><code>jy</code></td><td>泰州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>UEK</code></td><td>临淄北</td><td><code>linzibei</code></td><td><code>lzb</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>UEP</code></td><td>临西</td><td><code>linxi</code></td><td><code>lx</code></td><td>邢台</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>UEQ</code></td><td>礼乐</td><td><code>liyue</code></td><td><code>ly</code></td><td>江门</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>UFH</code></td><td>临海</td><td><code>linhai</code></td><td><code>lh</code></td><td>台州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>UFQ</code></td><td>东方</td><td><code>dongfang</code></td><td><code>df</code></td><td>东方</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>UGQ</code></td><td>龙洞</td><td><code>longdong</code></td><td><code>ld</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>UGW</code></td><td>冕宁</td><td><code>mianning</code></td><td><code>mn</code></td><td>西昌</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>UHP</code></td><td>隆化</td><td><code>longhua</code></td><td><code>lh</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>UIH</code></td><td>连云港</td><td><code>lianyungang</code></td><td><code>lyg</code></td><td>连云港</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>UJH</code></td><td>庐江</td><td><code>lujiang</code></td><td><code>lj</code></td><td>合肥</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>UJL</code></td><td>龙嘉</td><td><code>longjia</code></td><td><code>lj</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>UJT</code></td><td>两家</td><td><code>liangjia</code></td><td><code>lj</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>UKH</code></td><td>连云港东</td><td><code>lianyungangdong</code></td><td><code>lygd</code></td><td>连云港</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>UKK</code></td><td>龙口市</td><td><code>longkoushi</code></td><td><code>lks</code></td><td>烟台</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>UKQ</code></td><td>醴陵东</td><td><code>lilingdong</code></td><td><code>lld</code></td><td>株洲</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>UKZ</code></td><td>宾阳</td><td><code>binyang</code></td><td><code>by</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>ULK</code></td><td>蔺家楼</td><td><code>linjialou</code></td><td><code>ljl</code></td><td>济南</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ULY</code></td><td>黄陵东</td><td><code>huanglingdong</code></td><td><code>hld</code></td><td>延安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>ULZ</code></td><td>那罗</td><td><code>naluo</code></td><td><code>nl</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>UMK</code></td><td>临沂北</td><td><code>linyibei</code></td><td><code>lyb</code></td><td>临沂</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>UMW</code></td><td>六盘水</td><td><code>liupanshui</code></td><td><code>lps</code></td><td>六盘水</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>UNG</code></td><td>龙南</td><td><code>longnan</code></td><td><code>ln</code></td><td>赣州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>UNN</code></td><td>咸宁南</td><td><code>xianningnan</code></td><td><code>xnn</code></td><td>咸宁</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>UNP</code></td><td>滦河沿</td><td><code>luanheyan</code></td><td><code>lhy</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>UNT</code></td><td>凌海南</td><td><code>linghainan</code></td><td><code>lhn</code></td><td>锦州</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>UNY</code></td><td>礼泉南</td><td><code>liquannan</code></td><td><code>lqn</code></td><td>咸阳</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>UOQ</code></td><td>娄底南</td><td><code>loudinan</code></td><td><code>ldn</code></td><td>娄底</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>UPH</code></td><td>乐清</td><td><code>yueqing</code></td><td><code>yq</code></td><td>温州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>UPJ</code></td><td>六盘山</td><td><code>liupanshan</code></td><td><code>lps</code></td><td>固原</td><td>辽宁省</td><td>兰州铁路局</td></tr>
    <tr><td><code>UPK</code></td><td>厉家寨</td><td><code>lijiazhai</code></td><td><code>ljz</code></td><td>临沂</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>UPP</code></td><td>滦平</td><td><code>luanping</code></td><td><code>lp</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>UQJ</code></td><td>龙泉寺</td><td><code>longquansi</code></td><td><code>lqs</code></td><td>兰州</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>UQK</code></td><td>临清</td><td><code>linqing</code></td><td><code>lq</code></td><td>聊城</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>UQQ</code></td><td>乐东</td><td><code>ledong</code></td><td><code>ld</code></td><td>乐东</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>UQW</code></td><td>梁平</td><td><code>liangping</code></td><td><code>lp</code></td><td>梁平</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>UQZ</code></td><td>柳江</td><td><code>liujiang</code></td><td><code>lj</code></td><td>柳州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>URH</code></td><td>温州北</td><td><code>wenzhoubei</code></td><td><code>wzb</code></td><td>温州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>USH</code></td><td>丽水</td><td><code>lishui</code></td><td><code>ls</code></td><td>丽水</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>USP</code></td><td>流水沟</td><td><code>liushuigou</code></td><td><code>lsg</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>USV</code></td><td>娄烦</td><td><code>loufan</code></td><td><code>lf</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>UTH</code></td><td>泰州</td><td><code>taizhou</code></td><td><code>tz</code></td><td>泰州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>UTP</code></td><td>潞城</td><td><code>lucheng</code></td><td><code>lc</code></td><td>长治</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>UTW</code></td><td>夹江</td><td><code>jiajiang</code></td><td><code>jj</code></td><td>乐山</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>UTY</code></td><td>蓝田</td><td><code>lantian</code></td><td><code>lt</code></td><td>西安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>UUH</code></td><td>徐州东</td><td><code>xuzhoudong</code></td><td><code>xzd</code></td><td>徐州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>UUP</code></td><td>临城</td><td><code>lincheng</code></td><td><code>lc</code></td><td>邢台</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>UWJ</code></td><td>灵武北</td><td><code>lingwubei</code></td><td><code>lwb</code></td><td>银川</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>UWK</code></td><td>岚山西</td><td><code>lanshanxi</code></td><td><code>lsx</code></td><td>日照</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>UWQ</code></td><td>鼎湖东</td><td><code>dinghudong</code></td><td><code>dhd</code></td><td>肇庆</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>UWZ</code></td><td>零陵</td><td><code>lingling</code></td><td><code>ll</code></td><td>永州</td><td>湖南省</td><td>南宁铁路局</td></tr>
    <tr><td><code>UXK</code></td><td>莱芜西</td><td><code>laiwuxi</code></td><td><code>lwx</code></td><td>莱芜</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>UXP</code></td><td>滦县</td><td><code>luanxian</code></td><td><code>lx</code></td><td>唐山</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>UXV</code></td><td>岚县</td><td><code>lanxian</code></td><td><code>lx</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>UYK</code></td><td>临沂东</td><td><code>linyidong</code></td><td><code>lyd</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>UZH</code></td><td>仪征</td><td><code>yizheng</code></td><td><code>yz</code></td><td>仪征</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>VAB</code></td><td>哈尔滨西</td><td><code>haerbinxi</code></td><td><code>hebx</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>VAG</code></td><td>吉安</td><td><code>jian</code></td><td><code>ja</code></td><td>吉安</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>VAP</code></td><td>北京北</td><td><code>beijingbei</code></td><td><code>bjb</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>VAQ</code></td><td>和平</td><td><code>heping</code></td><td><code>hp</code></td><td>河源</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>VAR</code></td><td>铁干里克</td><td><code>tieganlike</code></td><td><code>tglk</code></td><td>库尔勒</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VAT</code></td><td>查干湖</td><td><code>chaganhu</code></td><td><code>cgh</code></td><td>松原</td><td>青海省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>VAW</code></td><td>麻尾</td><td><code>mawei</code></td><td><code>mw</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>VBB</code></td><td>哈尔滨东</td><td><code>haerbindong</code></td><td><code>hebd</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>VBM</code></td><td>磨丁</td><td><code>moding</code></td><td><code>md</code></td><td>磨丁</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VBP</code></td><td>昌平北</td><td><code>changpingbei</code></td><td><code>cpb</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>VCH</code></td><td>惠山</td><td><code>huishan</code></td><td><code>hs</code></td><td>无锡</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>VCM</code></td><td>纳堆</td><td><code>nadui</code></td><td><code>nd</code></td><td>纳堆</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VCQ</code></td><td>华城</td><td><code>huacheng</code></td><td><code>hc</code></td><td>梅州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>VCZ</code></td><td>罗城</td><td><code>luocheng</code></td><td><code>lc</code></td><td>河池</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>VDK</code></td><td>招远</td><td><code>zhaoyuan</code></td><td><code>zy</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VEH</code></td><td>黄梅</td><td><code>huangmei</code></td><td><code>hm</code></td><td>黄冈</td><td>湖北省</td><td>上海铁路局</td></tr>
    <tr><td><code>VEK</code></td><td>莱阳南</td><td><code>laiyangnan</code></td><td><code>lyn</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VET</code></td><td>辽宁朝阳</td><td><code>liaoningchaoyang</code></td><td><code>lncy</code></td><td>朝阳</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>VFM</code></td><td>孟赛</td><td><code>mengsai</code></td><td><code>ms</code></td><td>孟赛</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VFQ</code></td><td>石门县北</td><td><code>shimenxianbei</code></td><td><code>smxb</code></td><td>常德</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>VGP</code></td><td>金沟屯</td><td><code>jingoutun</code></td><td><code>jgt</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>VGQ</code></td><td>常德</td><td><code>changde</code></td><td><code>cd</code></td><td>常德</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>VHB</code></td><td>红兴隆</td><td><code>hongxinglong</code></td><td><code>hxl</code></td><td>双鸭山</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>VHH</code></td><td>温岭</td><td><code>wenling</code></td><td><code>wl</code></td><td>台州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>VHK</code></td><td>历城</td><td><code>licheng</code></td><td><code>lc</code></td><td>济南</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VIH</code></td><td>新沂</td><td><code>xinyi</code></td><td><code>xy</code></td><td>徐州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>VIK</code></td><td>莱芜北</td><td><code>laiwubei</code></td><td><code>lwb</code></td><td>济南</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VIQ</code></td><td>河源</td><td><code>heyuan</code></td><td><code>hy</code></td><td>河源</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>VIX</code></td><td>红彦</td><td><code>hongyan</code></td><td><code>hy</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>VJD</code></td><td>纪家沟</td><td><code>jijiagou</code></td><td><code>jjg</code></td><td>承德</td><td>河北省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>VJM</code></td><td>琅勃拉邦</td><td><code>langbolabang</code></td><td><code>lblb</code></td><td>琅勃拉邦</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VJP</code></td><td>宣化北</td><td><code>xuanhuabei</code></td><td><code>xhb</code></td><td>张家口</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>VJW</code></td><td>广安</td><td><code>guangan</code></td><td><code>ga</code></td><td>广安</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>VKN</code></td><td>钟祥南</td><td><code>zhongxiangnan</code></td><td><code>zxn</code></td><td>钟祥</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VLB</code></td><td>虎林</td><td><code>hulin</code></td><td><code>hl</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>VLD</code></td><td>舍力虎</td><td><code>shelihu</code></td><td><code>slh</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>VLJ</code></td><td>李旺</td><td><code>liwang</code></td><td><code>lw</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>VLP</code></td><td>八达岭长城</td><td><code>badalingchangcheng</code></td><td><code>bdlcc</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>VLT</code></td><td>乌兰木图</td><td><code>wulanmutu</code></td><td><code>wlmt</code></td><td>阜新</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>VLY</code></td><td>黄陵南</td><td><code>huanglingnan</code></td><td><code>hln</code></td><td>延安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>VMW</code></td><td>福泉</td><td><code>fuquan</code></td><td><code>fq</code></td><td>都匀</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>VNC</code></td><td>乌海南</td><td><code>wuhainan</code></td><td><code>whn</code></td><td>乌海</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>VNH</code></td><td>中华门</td><td><code>zhonghuamen</code></td><td><code>zhm</code></td><td>南京</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>VNJ</code></td><td>中宁</td><td><code>zhongning</code></td><td><code>zn</code></td><td>中卫</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>VNK</code></td><td>莒南北</td><td><code>junanbei</code></td><td><code>jnb</code></td><td>临沂</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VNN</code></td><td>浠水南</td><td><code>xishuinan</code></td><td><code>xsn</code></td><td>浠水</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VNP</code></td><td>北京南</td><td><code>beijingnan</code></td><td><code>bjn</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>VOK</code></td><td>庄寨</td><td><code>zhuangzhai</code></td><td><code>zz</code></td><td>菏泽</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VOM</code></td><td>万荣</td><td><code>wanrong</code></td><td><code>wr</code></td><td>老挝万荣</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VON</code></td><td>黄州</td><td><code>huangzhou</code></td><td><code>hz</code></td><td>黄冈</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>VOP</code></td><td>沙河市</td><td><code>shaheshi</code></td><td><code>shs</code></td><td>邢台</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>VPK</code></td><td>莱州</td><td><code>laizhou</code></td><td><code>lz</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VPP</code></td><td>霸州北</td><td><code>bazhoubei</code></td><td><code>bzb</code></td><td>廊坊</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>VPR</code></td><td>库尔木依</td><td><code>kuermuyi</code></td><td><code>kemy</code></td><td>库尔勒</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>VQH</code></td><td>花桥</td><td><code>huaqiao</code></td><td><code>hq</code></td><td>苏州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>VQK</code></td><td>章丘南</td><td><code>zhangqiunan</code></td><td><code>zqn</code></td><td>济南</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VQP</code></td><td>怀来</td><td><code>huailai</code></td><td><code>hl</code></td><td>张家口</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>VRH</code></td><td>温州南</td><td><code>wenzhounan</code></td><td><code>wzn</code></td><td>温州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>VSB</code></td><td>红山</td><td><code>hongshan</code></td><td><code>hs</code></td><td>伊春</td><td>内蒙古自治区</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>VSJ</code></td><td>红砂岘</td><td><code>hongshaxian</code></td><td><code>hsx</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>VSQ</code></td><td>汉寿南</td><td><code>hanshounan</code></td><td><code>hsn</code></td><td>常德</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>VSR</code></td><td>和什托洛盖</td><td><code>heshituoluogai</code></td><td><code>hstlg</code></td><td>塔城</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>VTB</code></td><td>换新天</td><td><code>huanxintian</code></td><td><code>hxt</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>VTJ</code></td><td>呼鲁斯太</td><td><code>hulusitai</code></td><td><code>hlst</code></td><td>阿拉善</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>VTK</code></td><td>桓台</td><td><code>huantai</code></td><td><code>ht</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>VTM</code></td><td>雨格</td><td><code>yuge</code></td><td><code>yg</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>VTN</code></td><td>仙桃</td><td><code>xiantao</code></td><td><code>xt</code></td><td>仙桃</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>VTQ</code></td><td>会同</td><td><code>huitong</code></td><td><code>ht</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>VTR</code></td><td>和田</td><td><code>hetian</code></td><td><code>ht</code></td><td>和田</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>VUQ</code></td><td>海口</td><td><code>haikou</code></td><td><code>hk</code></td><td>海口</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>VUR</code></td><td>和硕</td><td><code>heshuo</code></td><td><code>hs</code></td><td>库尔勒</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>VUW</code></td><td>广安南</td><td><code>guangannan</code></td><td><code>gan</code></td><td>广安</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>VVK</code></td><td>临清东</td><td><code>linqingdong</code></td><td><code>lqd</code></td><td>聊城</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VVP</code></td><td>石家庄北</td><td><code>shijiazhuangbei</code></td><td><code>sjzb</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>VWW</code></td><td>高兴</td><td><code>gaoxing</code></td><td><code>gx</code></td><td>广安</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>VXB</code></td><td>红星</td><td><code>hongxing</code></td><td><code>hx</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>VXD</code></td><td>八仙筒</td><td><code>baxiantong</code></td><td><code>bxt</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>VXK</code></td><td>聊城西</td><td><code>liaochengxi</code></td><td><code>lcx</code></td><td>聊城</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>VXN</code></td><td>红安西</td><td><code>honganxi</code></td><td><code>hax</code></td><td>黄冈</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>VXQ</code></td><td>惠州西</td><td><code>huizhouxi</code></td><td><code>hzx</code></td><td>惠州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>VYT</code></td><td>松原</td><td><code>songyuan</code></td><td><code>sy</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>VZH</code></td><td>湖州</td><td><code>huzhou</code></td><td><code>hz</code></td><td>湖州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>VZK</code></td><td>范镇</td><td><code>fanzhen</code></td><td><code>fz</code></td><td>泰安</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>VZZ</code></td><td>龙州</td><td><code>longzhou</code></td><td><code>lz</code></td><td>崇左</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>WAG</code></td><td>万安县</td><td><code>wananxian</code></td><td><code>wax</code></td><td>吉安</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>WAH</code></td><td>瓦屋山</td><td><code>wawushan</code></td><td><code>wws</code></td><td>常州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>WAM</code></td><td>威箐</td><td><code>weiqing</code></td><td><code>wj</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>WAP</code></td><td>武安</td><td><code>wuan</code></td><td><code>wa</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>WAQ</code></td><td>吴川</td><td><code>wuchuan</code></td><td><code>wc</code></td><td>湛江</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WAR</code></td><td>乌鲁木齐</td><td><code>wulumuqi</code></td><td><code>wlmq</code></td><td>乌鲁木齐</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>WAS</code></td><td>武夷山</td><td><code>wuyishan</code></td><td><code>wys</code></td><td>南平</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>WBA</code></td><td>湾仔北</td><td><code>wanzaibei</code></td><td><code>wzb</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>WBK</code></td><td>文登</td><td><code>wendeng</code></td><td><code>wd</code></td><td>威海</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>WBL</code></td><td>威虎岭北</td><td><code>weihulingbei</code></td><td><code>whlb</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>WBP</code></td><td>文安</td><td><code>wenan</code></td><td><code>wa</code></td><td>廊坊</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>WBS</code></td><td>武夷山北</td><td><code>wuyishanbei</code></td><td><code>wysb</code></td><td>南平</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>WBT</code></td><td>五龙背</td><td><code>wulongbei</code></td><td><code>wlb</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WBU</code></td><td>芜湖北</td><td><code>wuhubei</code></td><td><code>whb</code></td><td>芜湖</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>WBW</code></td><td>草海</td><td><code>caohai</code></td><td><code>ch</code></td><td>毕节</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>WBY</code></td><td>渭南北</td><td><code>weinanbei</code></td><td><code>wnb</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>WBZ</code></td><td>梧州南</td><td><code>wuzhounan</code></td><td><code>wzn</code></td><td>梧州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>WCB</code></td><td>五常</td><td><code>wuchang</code></td><td><code>wc</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WCJ</code></td><td>吴家川</td><td><code>wujiachuan</code></td><td><code>wjc</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>WCN</code></td><td>武昌</td><td><code>wuchang</code></td><td><code>wc</code></td><td>武汉</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>WCT</code></td><td>五叉沟</td><td><code>wuchagou</code></td><td><code>wcg</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WDB</code></td><td>温春</td><td><code>wenchun</code></td><td><code>wc</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WDH</code></td><td>武义北</td><td><code>wuyibei</code></td><td><code>wyb</code></td><td>金华</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>WDJ</code></td><td>武威东</td><td><code>wuweidong</code></td><td><code>wwd</code></td><td>武威</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>WDP</code></td><td>望都</td><td><code>wangdu</code></td><td><code>wd</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>WDQ</code></td><td>西湖东</td><td><code>xihudong</code></td><td><code>xhd</code></td><td>惠州</td><td>江西省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WDT</code></td><td>瓦房店</td><td><code>wafangdian</code></td><td><code>wfd</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WEB</code></td><td>万乐</td><td><code>wanle</code></td><td><code>wl</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WEF</code></td><td>焦作东</td><td><code>jiaozuodong</code></td><td><code>jzd</code></td><td>焦作</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>WEJ</code></td><td>渭源</td><td><code>weiyuan</code></td><td><code>wy</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>WEQ</code></td><td>文昌</td><td><code>wenchang</code></td><td><code>wc</code></td><td>文昌</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WET</code></td><td>五女山</td><td><code>wunvshan</code></td><td><code>wns</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WEV</code></td><td>文水</td><td><code>wenshui</code></td><td><code>ws</code></td><td>吕梁</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>WFB</code></td><td>万发屯</td><td><code>wanfatun</code></td><td><code>wft</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WFG</code></td><td>五府山</td><td><code>wufushan</code></td><td><code>wfs</code></td><td>上饶</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>WFK</code></td><td>潍坊</td><td><code>weifang</code></td><td><code>wf</code></td><td>潍坊</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>WFN</code></td><td>乌龙泉南</td><td><code>wulongquannan</code></td><td><code>wlqn</code></td><td>武汉</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>WGB</code></td><td>王岗</td><td><code>wanggang</code></td><td><code>wg</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WGC</code></td><td>乌审旗</td><td><code>wushenqi</code></td><td><code>wsq</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>WGH</code></td><td>无锡东</td><td><code>wuxidong</code></td><td><code>wxd</code></td><td>无锡</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>WGK</code></td><td>文登东</td><td><code>wendengdong</code></td><td><code>wdd</code></td><td>威海</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>WGM</code></td><td>吴官田</td><td><code>wuguantian</code></td><td><code>wgt</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>WGQ</code></td><td>东莞西</td><td><code>dongguanxi</code></td><td><code>dgx</code></td><td>东莞</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WGY</code></td><td>武功</td><td><code>wugong</code></td><td><code>wg</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>WHA</code></td><td>五华</td><td><code>wuhua</code></td><td><code>wh</code></td><td>梅州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>WHB</code></td><td>苇河</td><td><code>weihe</code></td><td><code>wh</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WHF</code></td><td>卫辉</td><td><code>weihui</code></td><td><code>wh</code></td><td>新乡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>WHH</code></td><td>芜湖</td><td><code>wuhu</code></td><td><code>wh</code></td><td>芜湖</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>WHK</code></td><td>威海北</td><td><code>weihaibei</code></td><td><code>whb</code></td><td>威海</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>WHN</code></td><td>武汉</td><td><code>wuhan</code></td><td><code>wh</code></td><td>武汉</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>WHP</code></td><td>五道河</td><td><code>wudaohe</code></td><td><code>wdh</code></td><td>承德</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>WHR</code></td><td>瓦石峡</td><td><code>washixia</code></td><td><code>wsx</code></td><td>巴音郭楞蒙古自治州</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>WHU</code></td><td>五河</td><td><code>wuhe</code></td><td><code>wh</code></td><td>蚌埠</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>WHW</code></td><td>汉源</td><td><code>hanyuan</code></td><td><code>hy</code></td><td>雅安</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>WHX</code></td><td>乌尔旗汗</td><td><code>wuerqihan</code></td><td><code>weqh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>WIB</code></td><td>苇河西</td><td><code>weihexi</code></td><td><code>whx</code></td><td>哈尔滨</td><td>天津市</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WIF</code></td><td>武陟</td><td><code>wuzhi</code></td><td><code>wz</code></td><td>焦作</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>WIM</code></td><td>瓦窑田</td><td><code>wayaotian</code></td><td><code>wyt</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>WIO</code></td><td>乌兰</td><td><code>wulan</code></td><td><code>wl</code></td><td>海西州</td><td>青海省</td><td class="td-empty"></td></tr>
    <tr><td><code>WJE</code></td><td>温江</td><td><code>wenjiang</code></td><td><code>wj</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>WJJ</code></td><td>王家湾</td><td><code>wangjiawan</code></td><td><code>wjw</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>WJK</code></td><td>潍坊北</td><td><code>weifangbei</code></td><td><code>wfb</code></td><td>潍坊</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>WJN</code></td><td>武穴北</td><td><code>wuxuebei</code></td><td><code>wxb</code></td><td>武穴</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>WJP</code></td><td>午汲</td><td><code>wuji</code></td><td><code>wj</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>WJR</code></td><td>魏家泉</td><td><code>weijiaquan</code></td><td><code>wjq</code></td><td>昌吉</td><td>山东省</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>WJU</code></td><td>武进</td><td><code>wujin</code></td><td><code>wj</code></td><td>常州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>WJZ</code></td><td>吴圩机场</td><td><code>wuxujichang</code></td><td><code>wxjc</code></td><td>南宁</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>WKD</code></td><td>魏杖子</td><td><code>weizhangzi</code></td><td><code>wzz</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>WKK</code></td><td>威海</td><td><code>weihai</code></td><td><code>wh</code></td><td>威海</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>WKT</code></td><td>五棵树</td><td><code>wukeshu</code></td><td><code>wks</code></td><td>长春</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>WKW</code></td><td>合川</td><td><code>hechuan</code></td><td><code>hc</code></td><td>合川</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>WLE</code></td><td>武隆南</td><td><code>wulongnan</code></td><td><code>wln</code></td><td>武隆</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>WLK</code></td><td>五莲</td><td><code>wulian</code></td><td><code>wl</code></td><td>日照</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>WLQ</code></td><td>阳东</td><td><code>yangdong</code></td><td><code>yd</code></td><td>阳江</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>WLW</code></td><td>武隆</td><td><code>wulong</code></td><td><code>wl</code></td><td>武隆</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>WLY</code></td><td>卧龙寺</td><td><code>wolongsi</code></td><td><code>wls</code></td><td>宝鸡</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>WMQ</code></td><td>阳西</td><td><code>yangxi</code></td><td><code>yx</code></td><td>阳江</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WMR</code></td><td>乌鲁木齐南</td><td><code>wulumuqinan</code></td><td><code>wlmqn</code></td><td>乌鲁木齐</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>WMT</code></td><td>五龙背东</td><td><code>wulongbeidong</code></td><td><code>wlbd</code></td><td>丹东</td><td>黑龙江省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WMW</code></td><td>永川东</td><td><code>yongchuandong</code></td><td><code>ycd</code></td><td>永川</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>WNA</code></td><td>望牛墩</td><td><code>wangniudun</code></td><td><code>wnd</code></td><td>东莞</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>WNJ</code></td><td>渭南镇</td><td><code>weinanzhen</code></td><td><code>wnz</code></td><td>天水</td><td>陕西省</td><td>兰州铁路局</td></tr>
    <tr><td><code>WNQ</code></td><td>万宁</td><td><code>wanning</code></td><td><code>wn</code></td><td>万宁</td><td>海南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WNU</code></td><td>湾沚南</td><td><code>wanzhinan</code></td><td><code>wzn</code></td><td>芜湖</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>WNY</code></td><td>渭南</td><td><code>weinan</code></td><td><code>wn</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>WNZ</code></td><td>文地</td><td><code>wendi</code></td><td><code>wd</code></td><td>玉林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>WOE</code></td><td>巫山</td><td><code>wushan</code></td><td><code>ws</code></td><td>巫山</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>WOM</code></td><td>巍山</td><td><code>weishan</code></td><td><code>ws</code></td><td>大理</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>WOV</code></td><td>闻喜西</td><td><code>wenxixi</code></td><td><code>wxx</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>WPB</code></td><td>乌伊岭</td><td><code>wuyiling</code></td><td><code>wyl</code></td><td>伊春</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>WPC</code></td><td>乌兰察布</td><td><code>wulanchabu</code></td><td><code>wlcb</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>WPS</code></td><td>武平</td><td><code>wuping</code></td><td><code>wp</code></td><td>龙岩</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>WQB</code></td><td>倭肯</td><td><code>woken</code></td><td><code>wk</code></td><td>七台河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WQC</code></td><td>乌拉山西</td><td><code>wulashanxi</code></td><td><code>wlsx</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>WQL</code></td><td>汪清</td><td><code>wangqing</code></td><td><code>wq</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>WQP</code></td><td>微子镇</td><td><code>weizizhen</code></td><td><code>wzz</code></td><td>长治</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>WRB</code></td><td>五大连池</td><td><code>wudalianchi</code></td><td><code>wdlc</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WRK</code></td><td>威海南海</td><td><code>weihainanhai</code></td><td><code>whnh</code></td><td>威海</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>WRN</code></td><td>武当山</td><td><code>wudangshan</code></td><td><code>wds</code></td><td>十堰</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>WRQ</code></td><td>阳江</td><td><code>yangjiang</code></td><td><code>yj</code></td><td>阳江</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WRR</code></td><td>尉犁</td><td><code>yuli</code></td><td><code>yl</code></td><td>库尔勒</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>WRX</code></td><td>乌奴耳</td><td><code>wunuer</code></td><td><code>wne</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>WSE</code></td><td>武胜</td><td><code>wusheng</code></td><td><code>ws</code></td><td>广安</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>WSJ</code></td><td>武山</td><td><code>wushan</code></td><td><code>ws</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>WSM</code></td><td>威舍</td><td><code>weishe</code></td><td><code>ws</code></td><td>兴义</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>WSR</code></td><td>乌苏</td><td><code>wusu</code></td><td><code>ws</code></td><td>塔城</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>WSV</code></td><td>五台山北</td><td><code>wutaishanbei</code></td><td><code>wtsb</code></td><td>忻州</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>WTP</code></td><td>王瞳</td><td><code>wangtong</code></td><td><code>wt</code></td><td>衡水</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>WTZ</code></td><td>五通</td><td><code>wutong</code></td><td><code>wt</code></td><td>桂林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>WUB</code></td><td>五家</td><td><code>wujia</code></td><td><code>wj</code></td><td>哈尔滨</td><td>吉林省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WUJ</code></td><td>武威</td><td><code>wuwei</code></td><td><code>ww</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>WUP</code></td><td>吴桥</td><td><code>wuqiao</code></td><td><code>wq</code></td><td>沧州</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>WUT</code></td><td>王府</td><td><code>wangfu</code></td><td><code>wf</code></td><td>松原</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WUV</code></td><td>武乡</td><td><code>wuxiang</code></td><td><code>wx</code></td><td>长治</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>WUY</code></td><td>吴堡</td><td><code>wubu</code></td><td><code>wb</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>WVB</code></td><td>卫星</td><td><code>weixing</code></td><td><code>wx</code></td><td>鸡西</td><td>吉林省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WVF</code></td><td>卫辉南</td><td><code>weihuinan</code></td><td><code>whn</code></td><td>新乡</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>WVJ</code></td><td>吴忠</td><td><code>wuzhong</code></td><td><code>wz</code></td><td>吴忠</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>WVP</code></td><td>王安镇</td><td><code>wanganzhen</code></td><td><code>waz</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>WVR</code></td><td>五五</td><td><code>wuwu</code></td><td><code>ww</code></td><td>克拉玛依</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>WVT</code></td><td>卫东</td><td><code>weidong</code></td><td><code>wd</code></td><td>兴安</td><td>河南省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WVV</code></td><td>武乡东</td><td><code>wuxiangdong</code></td><td><code>wxd</code></td><td>长治</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>WVX</code></td><td>瓦拉干</td><td><code>walagan</code></td><td><code>wlg</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>WVY</code></td><td>渭南南</td><td><code>weinannan</code></td><td><code>wnn</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>WWB</code></td><td>五营</td><td><code>wuying</code></td><td><code>wy</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>WWG</code></td><td>万年</td><td><code>wannian</code></td><td><code>wn</code></td><td>景德镇</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>WWJ</code></td><td>武威南</td><td><code>wuweinan</code></td><td><code>wwn</code></td><td>武威</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>WWK</code></td><td>文登南</td><td><code>wendengnan</code></td><td><code>wdn</code></td><td>威海</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>WWN</code></td><td>武当山西</td><td><code>wudangshanxi</code></td><td><code>wdsx</code></td><td>十堰</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>WWP</code></td><td>武清</td><td><code>wuqing</code></td><td><code>wq</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>WWQ</code></td><td>大旺</td><td><code>dawang</code></td><td><code>dw</code></td><td>肇庆</td><td>广西壮族自治区</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WWT</code></td><td>乌兰浩特</td><td><code>wulanhaote</code></td><td><code>wlht</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WWU</code></td><td>无为南</td><td><code>wuweinan</code></td><td><code>wwn</code></td><td>芜湖</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>WXC</code></td><td>乌海西</td><td><code>wuhaixi</code></td><td><code>whx</code></td><td>乌海</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>WXE</code></td><td>威信</td><td><code>weixin</code></td><td><code>wx</code></td><td>昭通</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>WXH</code></td><td>无锡</td><td><code>wuxi</code></td><td><code>wx</code></td><td>无锡</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>WXN</code></td><td>武穴</td><td><code>wuxue</code></td><td><code>wx</code></td><td>武穴</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>WXR</code></td><td>乌西</td><td><code>wuxi</code></td><td><code>wx</code></td><td>乌鲁木齐</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>WXT</code></td><td>瓦房店西</td><td><code>wafangdianxi</code></td><td><code>wfdx</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>WXU</code></td><td>温岭西</td><td><code>wenlingxi</code></td><td><code>wlx</code></td><td>温岭</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>WXV</code></td><td>闻喜</td><td><code>wenxi</code></td><td><code>wx</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>WXY</code></td><td>渭南西</td><td><code>weinanxi</code></td><td><code>wnx</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>WYC</code></td><td>刘召</td><td><code>liuzhao</code></td><td><code>lz</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>WYE</code></td><td>威远</td><td><code>weiyuan</code></td><td><code>wy</code></td><td>内江</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>WYG</code></td><td>婺源</td><td><code>wuyuan</code></td><td><code>wy</code></td><td>上饶</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>WYW</code></td><td>万州</td><td><code>wanzhou</code></td><td><code>wz</code></td><td>万州</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>WYY</code></td><td>万源</td><td><code>wanyuan</code></td><td><code>wy</code></td><td>达州</td><td>四川省</td><td>西安铁路局</td></tr>
    <tr><td><code>WYZ</code></td><td>吴圩</td><td><code>wuxu</code></td><td><code>wx</code></td><td>南宁</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>WZA</code></td><td>湾仔</td><td><code>wanzai</code></td><td><code>wz</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>WZE</code></td><td>万州北</td><td><code>wanzhoubei</code></td><td><code>wzb</code></td><td>万州</td><td>重庆市</td><td>成都铁路局</td></tr>
    <tr><td><code>WZJ</code></td><td>王团庄</td><td><code>wangtuanzhuang</code></td><td><code>wtz</code></td><td>吴忠</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>WZL</code></td><td>苇子沟</td><td><code>weizigou</code></td><td><code>wzg</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>WZQ</code></td><td>端州</td><td><code>duanzhou</code></td><td><code>dz</code></td><td>肇庆</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>WZV</code></td><td>五寨</td><td><code>wuzhai</code></td><td><code>wz</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>WZW</code></td><td>资中北</td><td><code>zizhongbei</code></td><td><code>zzb</code></td><td>内江</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>WZY</code></td><td>韦庄</td><td><code>weizhuang</code></td><td><code>wz</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>WZZ</code></td><td>梧州</td><td><code>wuzhou</code></td><td><code>wz</code></td><td>梧州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>XAE</code></td><td>兴文南</td><td><code>xingwennan</code></td><td><code>xwn</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>XAF</code></td><td>新安县</td><td><code>xinanxian</code></td><td><code>xax</code></td><td>洛阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>XAM</code></td><td>小哨</td><td><code>xiaoshao</code></td><td><code>xs</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>XAN</code></td><td>仙桃西</td><td><code>xiantaoxi</code></td><td><code>xtx</code></td><td>仙桃</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XAP</code></td><td>新保安</td><td><code>xinbaoan</code></td><td><code>xba</code></td><td>张家口</td><td>上海市</td><td>北京铁路局</td></tr>
    <tr><td><code>XAR</code></td><td>铁门关</td><td><code>tiemenguan</code></td><td><code>tmg</code></td><td>铁门关</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>XAT</code></td><td>下马塘</td><td><code>xiamatang</code></td><td><code>xmt</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>XAW</code></td><td>犀浦东</td><td><code>xipudong</code></td><td><code>xpd</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>XAY</code></td><td>西安</td><td><code>xian</code></td><td><code>xa</code></td><td>西安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>XAZ</code></td><td>兴安</td><td><code>xingan</code></td><td><code>xa</code></td><td>桂林</td><td>内蒙古自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>XBD</code></td><td>新宾</td><td><code>xinbin</code></td><td><code>xb</code></td><td>抚顺</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>XBG</code></td><td>新余北</td><td><code>xinyubei</code></td><td><code>xyb</code></td><td>新余</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>XBH</code></td><td>利辛西</td><td><code>lixinxi</code></td><td><code>lxx</code></td><td>亳州</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>XBS</code></td><td>厦门高崎</td><td><code>xiamengaoqi</code></td><td><code>xmgq</code></td><td>厦门</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>XBU</code></td><td>新昌北</td><td><code>xinchangbei</code></td><td><code>xcb</code></td><td>绍兴</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>XBY</code></td><td>旬阳北</td><td><code>xunyangbei</code></td><td><code>xyb</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>XCB</code></td><td>下城子</td><td><code>xiachengzi</code></td><td><code>xcz</code></td><td>牡丹江</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>XCD</code></td><td>兴城</td><td><code>xingcheng</code></td><td><code>xc</code></td><td>葫芦岛</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>XCE</code></td><td>西昌西</td><td><code>xichangxi</code></td><td><code>xcx</code></td><td>西昌</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>XCF</code></td><td>许昌</td><td><code>xuchang</code></td><td><code>xc</code></td><td>许昌</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>XCH</code></td><td>徐州</td><td><code>xuzhou</code></td><td><code>xz</code></td><td>徐州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>XDA</code></td><td>西渡</td><td><code>xidu</code></td><td><code>xd</code></td><td>衡阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>XDB</code></td><td>向阳</td><td><code>xiangyang</code></td><td><code>xy</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XDT</code></td><td>杏树屯</td><td><code>xingshutun</code></td><td><code>xst</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>XDY</code></td><td>西安东</td><td><code>xiandong</code></td><td><code>xad</code></td><td>西安</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>XDZ</code></td><td>兴安北</td><td><code>xinganbei</code></td><td><code>xab</code></td><td>桂林</td><td>内蒙古自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>XEC</code></td><td>兴和西</td><td><code>xinghexi</code></td><td><code>xhx</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>XEE</code></td><td>叙永北</td><td><code>xuyongbei</code></td><td><code>xyb</code></td><td>泸州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>XEG</code></td><td>会昌北</td><td><code>huichangbei</code></td><td><code>hcb</code></td><td>赣州</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>XEM</code></td><td>小村</td><td><code>xiaocun</code></td><td><code>xc</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>XEP</code></td><td>昔阳</td><td><code>xiyang</code></td><td><code>xy</code></td><td>晋中</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>XEZ</code></td><td>小董</td><td><code>xiaodong</code></td><td><code>xd</code></td><td>钦州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>XFA</code></td><td>咸丰</td><td><code>xianfeng</code></td><td><code>xf</code></td><td>恩施</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>XFB</code></td><td>香坊</td><td><code>xiangfang</code></td><td><code>xf</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XFG</code></td><td>信丰西</td><td><code>xinfengxi</code></td><td><code>xfx</code></td><td>赣州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>XFM</code></td><td>小月旧</td><td><code>xiaoyuejiu</code></td><td><code>xyj</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>XFN</code></td><td>襄阳</td><td><code>xiangyang</code></td><td><code>xy</code></td><td>襄阳</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XFT</code></td><td>西丰</td><td><code>xifeng</code></td><td><code>xf</code></td><td>铁岭</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>XFV</code></td><td>襄汾</td><td><code>xiangfen</code></td><td><code>xf</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>XFW</code></td><td>息烽</td><td><code>xifeng</code></td><td><code>xf</code></td><td>贵阳</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>XGG</code></td><td>新干东</td><td><code>xingandong</code></td><td><code>xgd</code></td><td>吉安</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>XGJ</code></td><td>夏官营</td><td><code>xiaguanying</code></td><td><code>xgy</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>XGN</code></td><td>孝感</td><td><code>xiaogan</code></td><td><code>xg</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XGQ</code></td><td>新兴县</td><td><code>xinxingxian</code></td><td><code>xxx</code></td><td>云浮</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>XGV</code></td><td>轩岗</td><td><code>xuangang</code></td><td><code>xg</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>XHH</code></td><td>杭州南</td><td><code>hangzhounan</code></td><td><code>hzn</code></td><td>杭州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>XHI</code></td><td>香河</td><td><code>xianghe</code></td><td><code>xh</code></td><td>廊坊</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>XHM</code></td><td>小雨谷</td><td><code>xiaoyugu</code></td><td><code>xyg</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>XHP</code></td><td>宣化</td><td><code>xuanhua</code></td><td><code>xh</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>XHY</code></td><td>宣汉</td><td><code>xuanhan</code></td><td><code>xh</code></td><td>达州</td><td>四川省</td><td>西安铁路局</td></tr>
    <tr><td><code>XIF</code></td><td>西峡</td><td><code>xixia</code></td><td><code>xx</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>XIG</code></td><td>兴国西</td><td><code>xingguoxi</code></td><td><code>xgx</code></td><td>赣州</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>XIJ</code></td><td>西固</td><td><code>xigu</code></td><td><code>xg</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>XIR</code></td><td>新和</td><td><code>xinhe</code></td><td><code>xh</code></td><td>阿克苏</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>XIW</code></td><td>犀浦</td><td><code>xipu</code></td><td><code>xp</code></td><td>成都</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>XIZ</code></td><td>夏石</td><td><code>xiashi</code></td><td><code>xs</code></td><td>崇左</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>XJA</code></td><td>香港西九龙</td><td><code>hkwestkowloon</code></td><td><code>xgxjl</code></td><td>香港</td><td>香港特别行政区</td><td>其他</td></tr>
    <tr><td><code>XJB</code></td><td>徐家</td><td><code>xujia</code></td><td><code>xj</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>XJN</code></td><td>孝感北</td><td><code>xiaoganbei</code></td><td><code>xgb</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XJQ</code></td><td>徐闻</td><td><code>xuwen</code></td><td><code>xw</code></td><td>湛江</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>XJU</code></td><td>仙居</td><td><code>xianju</code></td><td><code>xj</code></td><td>台州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>XJV</code></td><td>新绛</td><td><code>xinjiang</code></td><td><code>xj</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>XKN</code></td><td>咸宁东</td><td><code>xianningdong</code></td><td><code>xnd</code></td><td>咸宁</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XKS</code></td><td>厦门北</td><td><code>xiamenbei</code></td><td><code>xmb</code></td><td>厦门</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>XKU</code></td><td>溪口</td><td><code>xikou</code></td><td><code>xk</code></td><td>宁波</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>XKZ</code></td><td>兴业南</td><td><code>xingyenan</code></td><td><code>xyn</code></td><td>玉林</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>XLA</code></td><td>新龙</td><td><code>xinlong</code></td><td><code>xl</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>XLD</code></td><td>新立屯</td><td><code>xinlitun</code></td><td><code>xlt</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>XLE</code></td><td>西来</td><td><code>xilai</code></td><td><code>xl</code></td><td>成都</td><td>江苏省</td><td>成都铁路局</td></tr>
    <tr><td><code>XLJ</code></td><td>新李</td><td><code>xinli</code></td><td><code>xl</code></td><td>平凉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>XLP</code></td><td>西八里</td><td><code>xibali</code></td><td><code>xbl</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>XLQ</code></td><td>新晃</td><td><code>xinhuang</code></td><td><code>xh</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>XMB</code></td><td>西麻山</td><td><code>ximashan</code></td><td><code>xms</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XMD</code></td><td>新民</td><td><code>xinmin</code></td><td><code>xm</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>XMP</code></td><td>西大庙</td><td><code>xidamiao</code></td><td><code>xdm</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>XMS</code></td><td>厦门</td><td><code>xiamen</code></td><td><code>xm</code></td><td>厦门</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>XNA</code></td><td>兴宁南</td><td><code>xingningnan</code></td><td><code>xnn</code></td><td>梅州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>XNB</code></td><td>香兰</td><td><code>xianglan</code></td><td><code>xl</code></td><td>佳木斯</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XNE</code></td><td>兴文</td><td><code>xingwen</code></td><td><code>xw</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>XNF</code></td><td>新郑</td><td><code>xinzheng</code></td><td><code>xz</code></td><td>郑州</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>XNM</code></td><td>小湾东</td><td><code>xiaowandong</code></td><td><code>xwd</code></td><td>南涧</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>XNN</code></td><td>咸宁</td><td><code>xianning</code></td><td><code>xn</code></td><td>咸宁</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XNO</code></td><td>西宁</td><td><code>xining</code></td><td><code>xn</code></td><td>西宁</td><td>青海省</td><td>青藏铁路公司</td></tr>
    <tr><td><code>XNP</code></td><td>新市区</td><td><code>xinshiqu</code></td><td><code>xsq</code></td><td>邯郸</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>XNU</code></td><td>仙居南</td><td><code>xianjunan</code></td><td><code>xjn</code></td><td>台州</td><td>浙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>XNV</code></td><td>孝南</td><td><code>xiaonan</code></td><td><code>xn</code></td><td>吕梁</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>XOB</code></td><td>新松浦</td><td><code>xinsongpu</code></td><td><code>xsp</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XOD</code></td><td>小东</td><td><code>xiaodong</code></td><td><code>xd</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>XOS</code></td><td>霞浦</td><td><code>xiapu</code></td><td><code>xp</code></td><td>宁德</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>XOT</code></td><td>新民北</td><td><code>xinminbei</code></td><td><code>xmb</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>XOV</code></td><td>孝西</td><td><code>xiaoxi</code></td><td><code>xx</code></td><td>吕梁</td><td>陕西省</td><td>太原铁路局</td></tr>
    <tr><td><code>XOY</code></td><td>咸阳西</td><td><code>xianyangxi</code></td><td><code>xyx</code></td><td>咸阳</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>XPF</code></td><td>郑州西</td><td><code>zhengzhouxi</code></td><td><code>zzx</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>XPH</code></td><td>仙林</td><td><code>xianlin</code></td><td><code>xl</code></td><td>南京</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>XPM</code></td><td>新坪田</td><td><code>xinpingtian</code></td><td><code>xpt</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>XPN</code></td><td>西平</td><td><code>xiping</code></td><td><code>xp</code></td><td>驻马店</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XPP</code></td><td>新坡</td><td><code>xinpo</code></td><td><code>xp</code></td><td>邯郸</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>XPQ</code></td><td>新兴南</td><td><code>xinxingnan</code></td><td><code>xxn</code></td><td>云浮</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>XPX</code></td><td>新林</td><td><code>xinlin</code></td><td><code>xl</code></td><td>加格达奇</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>XPY</code></td><td>兴平</td><td><code>xingping</code></td><td><code>xp</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>XQB</code></td><td>新青</td><td><code>xinqing</code></td><td><code>xq</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XQD</code></td><td>新邱</td><td><code>xinqiu</code></td><td><code>xq</code></td><td>阜新</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>XQF</code></td><td>西阳村</td><td><code>xiyangcun</code></td><td><code>xyc</code></td><td>晋城</td><td>山西省</td><td>郑州铁路局</td></tr>
    <tr><td><code>XQJ</code></td><td>兴泉堡</td><td><code>xingquanbu</code></td><td><code>xqp</code></td><td>白银</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>XQM</code></td><td>祥云</td><td><code>xiangyun</code></td><td><code>xy</code></td><td>大理</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>XQY</code></td><td>西乡</td><td><code>xixiang</code></td><td><code>xx</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>XRD</code></td><td>西哲里木</td><td><code>xizhelimu</code></td><td><code>xzlm</code></td><td>兴安</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>XRN</code></td><td>咸宁北</td><td><code>xianningbei</code></td><td><code>xnb</code></td><td>咸宁</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>XRP</code></td><td>悬钟</td><td><code>xuanzhong</code></td><td><code>xz</code></td><td>邯郸</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>XRX</code></td><td>新绰源</td><td><code>xinchuoyuan</code></td><td><code>xcy</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>XRZ</code></td><td>兴义</td><td><code>xingyi</code></td><td><code>xy</code></td><td>兴义</td><td>贵州省</td><td>南宁铁路局</td></tr>
    <tr><td><code>XSB</code></td><td>杏树</td><td><code>xingshu</code></td><td><code>xs</code></td><td>七台河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XSJ</code></td><td>许三湾</td><td><code>xusanwan</code></td><td><code>xsw</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>XSN</code></td><td>新县</td><td><code>xinxian</code></td><td><code>xx</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XSP</code></td><td>徐水</td><td><code>xushui</code></td><td><code>xs</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>XST</code></td><td>小市</td><td><code>xiaoshi</code></td><td><code>xs</code></td><td>本溪</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>XSU</code></td><td>响水县</td><td><code>xiangshuixian</code></td><td><code>xsx</code></td><td>盐城</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>XSV</code></td><td>下社</td><td><code>xiashe</code></td><td><code>xs</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>XTC</code></td><td>锡林浩特</td><td><code>xilinhaote</code></td><td><code>xlht</code></td><td>锡林郭勒</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>XTG</code></td><td>向塘</td><td><code>xiangtang</code></td><td><code>xt</code></td><td>南昌</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>XTJ</code></td><td>许家台</td><td><code>xujiatai</code></td><td><code>xjt</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>XTP</code></td><td>邢台</td><td><code>xingtai</code></td><td><code>xt</code></td><td>邢台</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>XTQ</code></td><td>湘潭</td><td><code>xiangtan</code></td><td><code>xt</code></td><td>湘潭</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>XTV</code></td><td>襄汾西</td><td><code>xiangfenxi</code></td><td><code>xfx</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>XUG</code></td><td>新余</td><td><code>xinyu</code></td><td><code>xy</code></td><td>新余</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>XUJ</code></td><td>西固城</td><td><code>xigucheng</code></td><td><code>xgc</code></td><td>兰州</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>XUN</code></td><td>信阳</td><td><code>xinyang</code></td><td><code>xy</code></td><td>信阳</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XUY</code></td><td>旬阳</td><td><code>xunyang</code></td><td><code>xy</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>XVE</code></td><td>兴义南</td><td><code>xingyinan</code></td><td><code>xyn</code></td><td>兴义</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>XVF</code></td><td>许昌东</td><td><code>xuchangdong</code></td><td><code>xcd</code></td><td>许昌</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>XWB</code></td><td>兴隆镇西</td><td><code>xinglongzhenxi</code></td><td><code>xlzx</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>XWD</code></td><td>西乌旗</td><td><code>xiwuqi</code></td><td><code>xwq</code></td><td>兴安</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>XWE</code></td><td>修文县</td><td><code>xiuwenxian</code></td><td><code>xwx</code></td><td>贵阳</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>XWF</code></td><td>修武</td><td><code>xiuwu</code></td><td><code>xw</code></td><td>焦作</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>XWJ</code></td><td>宣和</td><td><code>xuanhe</code></td><td><code>xh</code></td><td>中卫</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>XWM</code></td><td>宣威</td><td><code>xuanwei</code></td><td><code>xw</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>XWN</code></td><td>襄州</td><td><code>xiangzhou</code></td><td><code>xz</code></td><td>襄阳</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>XWQ</code></td><td>广州新塘</td><td><code>guangzhouxintang</code></td><td><code>gzxt</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>XWS</code></td><td>仙游</td><td><code>xianyou</code></td><td><code>xy</code></td><td>莆田</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>XXB</code></td><td>襄河</td><td><code>xianghe</code></td><td><code>xh</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XXD</code></td><td>兴城西</td><td><code>xingchengxi</code></td><td><code>xcx</code></td><td>葫芦岛</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>XXE</code></td><td>喜德西</td><td><code>xidexi</code></td><td><code>xdx</code></td><td>西昌</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>XXF</code></td><td>新乡</td><td><code>xinxiang</code></td><td><code>xx</code></td><td>新乡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>XXM</code></td><td>小新街</td><td><code>xiaoxinjie</code></td><td><code>xxj</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>XXP</code></td><td>小西庄</td><td><code>xiaoxizhuang</code></td><td><code>xxz</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>XXQ</code></td><td>湘乡</td><td><code>xiangxiang</code></td><td><code>xx</code></td><td>湘潭</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>XXT</code></td><td>岫岩</td><td><code>xiuyan</code></td><td><code>xy</code></td><td>鞍山</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>XXV</code></td><td>忻州</td><td><code>xinzhou</code></td><td><code>xz</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>XYA</code></td><td>秀英</td><td><code>xiuying</code></td><td><code>xy</code></td><td>海口</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>XYB</code></td><td>西林</td><td><code>xilin</code></td><td><code>xl</code></td><td>伊春</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>XYK</code></td><td>雪野</td><td><code>xueye</code></td><td><code>xy</code></td><td>济南</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>XYP</code></td><td>下花园</td><td><code>xiahuayuan</code></td><td><code>xhy</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>XYT</code></td><td>熊岳城</td><td><code>xiongyuecheng</code></td><td><code>xyc</code></td><td>营口</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>XYU</code></td><td>新沂南</td><td><code>xinyinan</code></td><td><code>xyn</code></td><td>徐州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>XYX</code></td><td>小扬气</td><td><code>xiaoyangqi</code></td><td><code>xyq</code></td><td>加格达奇</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>XYY</code></td><td>咸阳</td><td><code>xianyang</code></td><td><code>xy</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>XZB</code></td><td>兴隆镇</td><td><code>xinglongzhen</code></td><td><code>xlz</code></td><td>哈尔滨</td><td>河北省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>XZC</code></td><td>西小召</td><td><code>xixiaozhao</code></td><td><code>xxz</code></td><td>巴彦淖尔</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>XZJ</code></td><td>新阳镇</td><td><code>xinyangzhen</code></td><td><code>xyz</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>XZK</code></td><td>夏格庄</td><td><code>xiagezhuang</code></td><td><code>xgz</code></td><td>青岛</td><td>西藏自治区</td><td>济南铁路局</td></tr>
    <tr><td><code>XZN</code></td><td>浠水</td><td><code>xishui</code></td><td><code>xs</code></td><td>浠水</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>XZT</code></td><td>新肇</td><td><code>xinzhao</code></td><td><code>xz</code></td><td>大庆</td><td>黑龙江省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>XZX</code></td><td>新帐房</td><td><code>xinzhangfang</code></td><td><code>xzf</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>YAA</code></td><td>益阳南</td><td><code>yiyangnan</code></td><td><code>yyn</code></td><td>益阳</td><td>湖南省</td><td class="td-empty"></td></tr>
    <tr><td><code>YAD</code></td><td>杨树岭</td><td><code>yangshuling</code></td><td><code>ysl</code></td><td>承德</td><td>河北省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>YAE</code></td><td>雅安</td><td><code>yaan</code></td><td><code>ya</code></td><td>雅安</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>YAG</code></td><td>炎陵</td><td><code>yanling</code></td><td><code>yl</code></td><td>株洲</td><td>湖南省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YAJ</code></td><td>园墩</td><td><code>yuandun</code></td><td><code>yd</code></td><td>武威</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>YAK</code></td><td>烟台</td><td><code>yantai</code></td><td><code>yt</code></td><td>烟台</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YAM</code></td><td>营街</td><td><code>yingjie</code></td><td><code>yj</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YAP</code></td><td>雁翅</td><td><code>yanchi</code></td><td><code>yc</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>YAS</code></td><td>永安</td><td><code>yongan</code></td><td><code>ya</code></td><td>三明</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>YAX</code></td><td>依安</td><td><code>yian</code></td><td><code>ya</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>YAY</code></td><td>阳平关</td><td><code>yangpingguan</code></td><td><code>ypg</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>YBB</code></td><td>亚布力</td><td><code>yabuli</code></td><td><code>ybl</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YBD</code></td><td>叶柏寿</td><td><code>yebaishou</code></td><td><code>ybs</code></td><td>朝阳</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>YBE</code></td><td>盐边</td><td><code>yanbian</code></td><td><code>yb</code></td><td>攀枝花</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>YBF</code></td><td>月山</td><td><code>yueshan</code></td><td><code>ys</code></td><td>焦作</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>YBP</code></td><td>杨村</td><td><code>yangcun</code></td><td><code>yc</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>YBQ</code></td><td>阳春东</td><td><code>yangchundong</code></td><td><code>ycd</code></td><td>阳江</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>YBS</code></td><td>云霄</td><td><code>yunxiao</code></td><td><code>yx</code></td><td>漳州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>YBU</code></td><td>颍上北</td><td><code>yingshangbei</code></td><td><code>ysb</code></td><td>阜阳</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>YBW</code></td><td>翠屏</td><td><code>cuiping</code></td><td><code>cp</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>YBZ</code></td><td>永福南</td><td><code>yongfunan</code></td><td><code>yfn</code></td><td>桂林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>YCB</code></td><td>伊春</td><td><code>yichun</code></td><td><code>yc</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YCE</code></td><td>仪陇</td><td><code>yilong</code></td><td><code>yl</code></td><td>南充</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>YCH</code></td><td>叶集</td><td><code>yeji</code></td><td><code>yj</code></td><td>六安</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>YCK</code></td><td>禹城</td><td><code>yucheng</code></td><td><code>yc</code></td><td>德州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YCN</code></td><td>宜昌</td><td><code>yichang</code></td><td><code>yc</code></td><td>宜昌</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>YCT</code></td><td>营城子</td><td><code>yingchengzi</code></td><td><code>ycz</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>YCV</code></td><td>榆次</td><td><code>yuci</code></td><td><code>yc</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>YCZ</code></td><td>阳朔</td><td><code>yangshuo</code></td><td><code>ys</code></td><td>桂林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>YDG</code></td><td>于都</td><td><code>yudu</code></td><td><code>yd</code></td><td>于都</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YDI</code></td><td>永清东</td><td><code>yongqingdong</code></td><td><code>yqd</code></td><td>廊坊</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>YDJ</code></td><td>永登</td><td><code>yongdeng</code></td><td><code>yd</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>YDM</code></td><td>尹地</td><td><code>yindi</code></td><td><code>yd</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YDQ</code></td><td>英德</td><td><code>yingde</code></td><td><code>yd</code></td><td>清远</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>YDU</code></td><td>扬州东</td><td><code>yangzhoudong</code></td><td><code>yzd</code></td><td>扬州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>YDY</code></td><td>永乐店</td><td><code>yongledian</code></td><td><code>yld</code></td><td>西安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>YEB</code></td><td>依兰</td><td><code>yilan</code></td><td><code>yl</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YED</code></td><td>敖汉</td><td><code>aohan</code></td><td><code>ah</code></td><td>赤峰</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>YEF</code></td><td>运粮河</td><td><code>yunlianghe</code></td><td><code>ylh</code></td><td>开封</td><td>江苏省</td><td>郑州铁路局</td></tr>
    <tr><td><code>YEG</code></td><td>宜春</td><td><code>yichun</code></td><td><code>yc</code></td><td>宜春</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>YEK</code></td><td>晏城</td><td><code>yancheng</code></td><td><code>yc</code></td><td>德州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YER</code></td><td>叶城</td><td><code>yecheng</code></td><td><code>yc</code></td><td>喀什</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>YEX</code></td><td>伊图里河</td><td><code>yitulihe</code></td><td><code>ytlh</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>YEY</code></td><td>杨陵南</td><td><code>yanglingnan</code></td><td><code>yln</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>YFG</code></td><td>余干</td><td><code>yugan</code></td><td><code>yg</code></td><td>上饶</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>YFR</code></td><td>玉泉镇</td><td><code>yuquanzhen</code></td><td><code>yqz</code></td><td>和田</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>YFU</code></td><td>盐城大丰</td><td><code>yanchengdafeng</code></td><td><code>ycdf</code></td><td>盐城</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>YFW</code></td><td>迎宾路</td><td><code>yingbinlu</code></td><td><code>ybl</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>YGA</code></td><td>永宁南</td><td><code>yongningnan</code></td><td><code>ynn</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>YGG</code></td><td>玉山南</td><td><code>yushannan</code></td><td><code>ysn</code></td><td>上饶</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YGH</code></td><td>雁荡山</td><td><code>yandangshan</code></td><td><code>yds</code></td><td>温州</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>YGJ</code></td><td>岳家井</td><td><code>yuejiajing</code></td><td><code>yjj</code></td><td>阿拉善</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>YGP</code></td><td>榆树沟</td><td><code>yushugou</code></td><td><code>ysg</code></td><td>承德</td><td>吉林省</td><td>北京铁路局</td></tr>
    <tr><td><code>YGR</code></td><td>鱼儿沟</td><td><code>yuergou</code></td><td><code>yeg</code></td><td>吐鲁番</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>YGS</code></td><td>永定</td><td><code>yongding</code></td><td><code>yd</code></td><td>龙岩</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>YGT</code></td><td>营口东</td><td><code>yingkoudong</code></td><td><code>ykd</code></td><td>营口</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>YGW</code></td><td>燕岗</td><td><code>yangang</code></td><td><code>yg</code></td><td>乐山</td><td>安徽省</td><td>成都铁路局</td></tr>
    <tr><td><code>YHA</code></td><td>燕湖</td><td><code>yanhu</code></td><td><code>yh</code></td><td>清远</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>YHG</code></td><td>余江</td><td><code>yujiang</code></td><td><code>yj</code></td><td>鹰潭</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YHM</code></td><td>羊臼河</td><td><code>yangjiuhe</code></td><td><code>yjh</code></td><td>楚雄</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YHN</code></td><td>应城</td><td><code>yingcheng</code></td><td><code>yc</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>YHP</code></td><td>沿河城</td><td><code>yanhecheng</code></td><td><code>yhc</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>YHU</code></td><td>玉环</td><td><code>yuhuan</code></td><td><code>yh</code></td><td>玉环</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>YIE</code></td><td>越西</td><td><code>yuexi</code></td><td><code>yx</code></td><td>西昌</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>YIF</code></td><td>鄢陵</td><td><code>yanling</code></td><td><code>yl</code></td><td>许昌</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>YIG</code></td><td>弋阳</td><td><code>yiyang</code></td><td><code>yy</code></td><td>上饶</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YIJ</code></td><td>银川</td><td><code>yinchuan</code></td><td><code>yc</code></td><td>银川</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>YIK</code></td><td>阳谷</td><td><code>yanggu</code></td><td><code>yg</code></td><td>聊城</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YIN</code></td><td>宜城南</td><td><code>yichengnan</code></td><td><code>ycn</code></td><td>襄阳</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>YIP</code></td><td>鹰手营子</td><td><code>yingshouyingzi</code></td><td><code>ysyz</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>YIQ</code></td><td>岳阳东</td><td><code>yueyangdong</code></td><td><code>yyd</code></td><td>岳阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>YIR</code></td><td>英吉沙</td><td><code>yingjisha</code></td><td><code>yjs</code></td><td>喀什</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>YIU</code></td><td>黟县东</td><td><code>yixiandong</code></td><td><code>yxd</code></td><td>黄山</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>YIV</code></td><td>永济</td><td><code>yongji</code></td><td><code>yj</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>YJL</code></td><td>延吉</td><td><code>yanji</code></td><td><code>yj</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>YJX</code></td><td>银浪</td><td><code>yinlang</code></td><td><code>yl</code></td><td>大庆</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>YKE</code></td><td>宜宾</td><td><code>yibin</code></td><td><code>yb</code></td><td>宜宾</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>YKG</code></td><td>鹰潭北</td><td><code>yingtanbei</code></td><td><code>ytb</code></td><td>鹰潭</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YKJ</code></td><td>盐池</td><td><code>yanchi</code></td><td><code>yc</code></td><td>吴忠</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>YKM</code></td><td>秧草地</td><td><code>yangcaodi</code></td><td><code>ycd</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YKP</code></td><td>滨海</td><td><code>binhai</code></td><td><code>bh</code></td><td>天津</td><td>江苏省</td><td>北京铁路局</td></tr>
    <tr><td><code>YKQ</code></td><td>郁南</td><td><code>yunan</code></td><td><code>yn</code></td><td>云浮</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>YKT</code></td><td>营口</td><td><code>yingkou</code></td><td><code>yk</code></td><td>营口</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>YKX</code></td><td>牙克石</td><td><code>yakeshi</code></td><td><code>yks</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>YLB</code></td><td>伊林</td><td><code>yilin</code></td><td><code>yl</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YLH</code></td><td>扬州</td><td><code>yangzhou</code></td><td><code>yz</code></td><td>扬州</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>YLK</code></td><td>烟台南</td><td><code>yantainan</code></td><td><code>ytn</code></td><td>烟台</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YLM</code></td><td>杨林</td><td><code>yanglin</code></td><td><code>yl</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YLQ</code></td><td>阳江北</td><td><code>yangjiangbei</code></td><td><code>yjb</code></td><td>阳江</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>YLR</code></td><td>英库勒</td><td><code>yinfkule</code></td><td><code>ykl</code></td><td>库尔勒</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>YLX</code></td><td>伊拉哈</td><td><code>yilaha</code></td><td><code>ylh</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>YLZ</code></td><td>玉林</td><td><code>yulin</code></td><td><code>yl</code></td><td>玉林</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>YME</code></td><td>羊马</td><td><code>yangma</code></td><td><code>ym</code></td><td>成都</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>YMF</code></td><td>义马</td><td><code>yima</code></td><td><code>ym</code></td><td>三门峡</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>YMI</code></td><td>衙门口东</td><td><code>yamenkoudong</code></td><td><code>ymkd</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>YMN</code></td><td>云梦</td><td><code>yunmeng</code></td><td><code>ym</code></td><td>孝感</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>YMR</code></td><td>伊宁</td><td><code>yining</code></td><td><code>yn</code></td><td>伊宁</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>YMS</code></td><td>雁石南</td><td><code>yanshinan</code></td><td><code>ysn</code></td><td>龙岩</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>YMX</code></td><td>伊敏</td><td><code>yimin</code></td><td><code>ym</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>YNB</code></td><td>永安乡</td><td><code>yonganxiang</code></td><td><code>yax</code></td><td>鸡西</td><td>福建省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YNE</code></td><td>永川南</td><td><code>yongchuannan</code></td><td><code>ycn</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>YNF</code></td><td>阳城</td><td><code>yangcheng</code></td><td><code>yc</code></td><td>晋城</td><td>山西省</td><td>郑州铁路局</td></tr>
    <tr><td><code>YNG</code></td><td>玉山</td><td><code>yushan</code></td><td><code>ys</code></td><td>上饶</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YNK</code></td><td>沂南</td><td><code>yinan</code></td><td><code>yn</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YNP</code></td><td>延庆</td><td><code>yanqing</code></td><td><code>yq</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>YNR</code></td><td>伊宁东</td><td><code>yiningdong</code></td><td><code>ynd</code></td><td>伊宁</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>YNV</code></td><td>运城</td><td><code>yuncheng</code></td><td><code>yc</code></td><td>运城</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>YNY</code></td><td>阎良</td><td><code>yanliang</code></td><td><code>yl</code></td><td>西安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>YOB</code></td><td>友好</td><td><code>youhao</code></td><td><code>yh</code></td><td>伊春</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YOG</code></td><td>攸县</td><td><code>youxian</code></td><td><code>yx</code></td><td>株洲</td><td>湖南省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YON</code></td><td>阳新</td><td><code>yangxin</code></td><td><code>yx</code></td><td>黄石</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>YOP</code></td><td>义井</td><td><code>yijing</code></td><td><code>yj</code></td><td>邯郸</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>YOV</code></td><td>阳高</td><td><code>yanggao</code></td><td><code>yg</code></td><td>大同</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>YOY</code></td><td>耀州</td><td><code>yaozhou</code></td><td><code>yz</code></td><td>铜川</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>YPB</code></td><td>一面坡</td><td><code>yimianpo</code></td><td><code>ymp</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YPE</code></td><td>以勒</td><td><code>yile</code></td><td><code>yl</code></td><td>昭通</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>YPK</code></td><td>郓城</td><td><code>yuncheng</code></td><td><code>yc</code></td><td>菏泽</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YPP</code></td><td>阳泉北</td><td><code>yangquanbei</code></td><td><code>yqb</code></td><td>阳泉</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>YPS</code></td><td>延平</td><td><code>yanping</code></td><td><code>yp</code></td><td>南平</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>YPV</code></td><td>原平</td><td><code>yuanping</code></td><td><code>yp</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>YQA</code></td><td>杨桥</td><td><code>yangqiao</code></td><td><code>yq</code></td><td>邵阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>YQB</code></td><td>玉泉</td><td><code>yuquan</code></td><td><code>yq</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>YQL</code></td><td>永庆</td><td><code>yongqing</code></td><td><code>yq</code></td><td>延边</td><td>吉林省</td><td class="td-empty"></td></tr>
    <tr><td><code>YQM</code></td><td>迤资</td><td><code>yizi</code></td><td><code>yz</code></td><td>攀枝花</td><td>四川省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YQP</code></td><td>杨柳青</td><td><code>yangliuqing</code></td><td><code>ylq</code></td><td>天津</td><td>天津市</td><td>北京铁路局</td></tr>
    <tr><td><code>YQQ</code></td><td>阳春</td><td><code>yangchun</code></td><td><code>yc</code></td><td>阳江</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>YQS</code></td><td>永安南</td><td><code>yongannan</code></td><td><code>yan</code></td><td>三明</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>YQU</code></td><td>颍泉北</td><td><code>yingquanbei</code></td><td><code>yqb</code></td><td>阜阳</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>YQV</code></td><td>阳曲</td><td><code>yangqu</code></td><td><code>yq</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>YQW</code></td><td>月华</td><td><code>yuehua</code></td><td><code>yh</code></td><td>西昌</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>YQZ</code></td><td>永安镇</td><td><code>yonganzhen</code></td><td><code>yaz</code></td><td>河池</td><td>广西壮族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>YRB</code></td><td>杨岗</td><td><code>yanggang</code></td><td><code>yg</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YRN</code></td><td>云梦东</td><td><code>yunmengdong</code></td><td><code>ymd</code></td><td>孝感</td><td>湖北省</td><td class="td-empty"></td></tr>
    <tr><td><code>YRT</code></td><td>榆树</td><td><code>yushu</code></td><td><code>ys</code></td><td>长春</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>YRY</code></td><td>宜君</td><td><code>yijun</code></td><td><code>yj</code></td><td>铜川</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>YSB</code></td><td>亚布力西</td><td><code>yabulixi</code></td><td><code>yblx</code></td><td>哈尔滨</td><td>云南省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YSD</code></td><td>义县西</td><td><code>yixianxi</code></td><td><code>yxx</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>YSF</code></td><td>偃师</td><td><code>yanshi</code></td><td><code>ys</code></td><td>洛阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>YSJ</code></td><td>玉石</td><td><code>yushi</code></td><td><code>ys</code></td><td>金昌</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>YSK</code></td><td>禹城东</td><td><code>yuchengdong</code></td><td><code>ycd</code></td><td>德州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YSL</code></td><td>烟筒山</td><td><code>yantongshan</code></td><td><code>yts</code></td><td>吉林</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>YSM</code></td><td>宜良北</td><td><code>yiliangbei</code></td><td><code>ylb</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YSP</code></td><td>元氏</td><td><code>yuanshi</code></td><td><code>ys</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>YSR</code></td><td>焉耆</td><td><code>yanqi</code></td><td><code>yq</code></td><td>库尔勒</td><td>新疆维吾尔自治区</td><td>乌鲁木齐铁路局</td></tr>
    <tr><td><code>YST</code></td><td>一面山</td><td><code>yimianshan</code></td><td><code>yms</code></td><td>丹东</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>YSV</code></td><td>榆社</td><td><code>yushe</code></td><td><code>ys</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>YSX</code></td><td>榆树屯</td><td><code>yushutun</code></td><td><code>yst</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>YSY</code></td><td>杨陵</td><td><code>yangling</code></td><td><code>yl</code></td><td>咸阳</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>YSZ</code></td><td>宜州</td><td><code>yizhou</code></td><td><code>yz</code></td><td>河池</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>YTE</code></td><td>沿滩</td><td><code>yantan</code></td><td><code>yt</code></td><td>自贡</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>YTG</code></td><td>鹰潭</td><td><code>yingtan</code></td><td><code>yt</code></td><td>鹰潭</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YTI</code></td><td>玉田南</td><td><code>yutiannan</code></td><td><code>ytn</code></td><td>唐山</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>YTK</code></td><td>福山北</td><td><code>fushanbei</code></td><td><code>fsb</code></td><td>烟台</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>YTL</code></td><td>伊通</td><td><code>yitong</code></td><td><code>yt</code></td><td>四平</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>YTM</code></td><td>万象</td><td><code>wanxiang</code></td><td><code>wx</code></td><td>万象</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>YTQ</code></td><td>源潭</td><td><code>yuantan</code></td><td><code>yt</code></td><td>清远</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>YTS</code></td><td>永泰</td><td><code>yongtai</code></td><td><code>yt</code></td><td>福州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>YTZ</code></td><td>牙屯堡</td><td><code>yatunpu</code></td><td><code>ytp</code></td><td>怀化</td><td>湖南省</td><td>南宁铁路局</td></tr>
    <tr><td><code>YUE</code></td><td>云阳</td><td><code>yunyang</code></td><td><code>yy</code></td><td>云阳</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>YUH</code></td><td>宜兴</td><td><code>yixing</code></td><td><code>yx</code></td><td>无锡</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>YUK</code></td><td>沂水</td><td><code>yishui</code></td><td><code>ys</code></td><td>临沂</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YUM</code></td><td>月亮田</td><td><code>yueliangtian</code></td><td><code>ylt</code></td><td>六盘水</td><td>贵州省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YUP</code></td><td>亦庄</td><td><code>yizhuang</code></td><td><code>yz</code></td><td>北京</td><td>北京市</td><td class="td-empty"></td></tr>
    <tr><td><code>YUQ</code></td><td>崖州</td><td><code>yazhou</code></td><td><code>yz</code></td><td>三亚</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>YUT</code></td><td>榆树台</td><td><code>yushutai</code></td><td><code>yst</code></td><td>沈阳</td><td>辽宁省</td><td class="td-empty"></td></tr>
    <tr><td><code>YUX</code></td><td>烟筒屯</td><td><code>yantongtun</code></td><td><code>ytt</code></td><td>大庆</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>YVA</code></td><td>永宁北</td><td><code>yongningbei</code></td><td><code>ynb</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>YVE</code></td><td>迎龙</td><td><code>yinglong</code></td><td><code>yl</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>YVH</code></td><td>颍上</td><td><code>yingshang</code></td><td><code>ys</code></td><td>阜阳</td><td>安徽省</td><td>上海铁路局</td></tr>
    <tr><td><code>YVK</code></td><td>阳信</td><td><code>yangxin</code></td><td><code>yx</code></td><td>滨州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YVM</code></td><td>宜耐</td><td><code>yinai</code></td><td><code>yn</code></td><td>昆明</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YVR</code></td><td>依吞布拉克</td><td><code>yitunbulake</code></td><td><code>ytblk</code></td><td>库尔勒</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>YVV</code></td><td>阳明堡</td><td><code>yangmingbu</code></td><td><code>ymb</code></td><td>忻州</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>YWA</code></td><td>崖州湾</td><td><code>yazhouwan</code></td><td><code>yzw</code></td><td>三亚</td><td>海南省</td><td class="td-empty"></td></tr>
    <tr><td><code>YWB</code></td><td>亚布力南</td><td><code>yabulinan</code></td><td><code>ybln</code></td><td>哈尔滨</td><td>黑龙江省</td><td class="td-empty"></td></tr>
    <tr><td><code>YWE</code></td><td>银花</td><td><code>yinhua</code></td><td><code>yh</code></td><td>重庆</td><td>重庆市</td><td class="td-empty"></td></tr>
    <tr><td><code>YWH</code></td><td>义乌</td><td><code>yiwu</code></td><td><code>yw</code></td><td>金华</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>YWM</code></td><td>羊尾哨</td><td><code>yangweishao</code></td><td><code>yws</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>YWR</code></td><td>于田</td><td><code>yutian</code></td><td><code>yt</code></td><td>和田</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>YWS</code></td><td>延平西</td><td><code>yanpingxi</code></td><td><code>ypx</code></td><td>南平</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>YWY</code></td><td>延安</td><td><code>yanan</code></td><td><code>ya</code></td><td>延安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>YXB</code></td><td>一面坡北</td><td><code>yimianpobei</code></td><td><code>ympb</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YXD</code></td><td>义县</td><td><code>yixian</code></td><td><code>yx</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>YXE</code></td><td>宜宾西</td><td><code>yibinxi</code></td><td><code>ybx</code></td><td>宜宾</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>YXG</code></td><td>攸县南</td><td><code>youxiannan</code></td><td><code>yxn</code></td><td>株洲</td><td>湖南省</td><td>南昌铁路局</td></tr>
    <tr><td><code>YXJ</code></td><td>玉门</td><td><code>yumen</code></td><td><code>ym</code></td><td>酒泉</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>YXL</code></td><td>延吉西</td><td><code>yanjixi</code></td><td><code>yjx</code></td><td>延边</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>YXS</code></td><td>尤溪</td><td><code>youxi</code></td><td><code>yx</code></td><td>三明</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>YXY</code></td><td>洋县西</td><td><code>yangxianxi</code></td><td><code>yxx</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>YYB</code></td><td>迎春</td><td><code>yingchun</code></td><td><code>yc</code></td><td>鸡西</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>YYG</code></td><td>于都北</td><td><code>yudubei</code></td><td><code>ydb</code></td><td>于都</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>YYH</code></td><td>余姚</td><td><code>yuyao</code></td><td><code>yy</code></td><td>宁波</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>YYJ</code></td><td>鸳鸯镇</td><td><code>yuanyangzhen</code></td><td><code>yyz</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>YYM</code></td><td>永丰营</td><td><code>yongfengying</code></td><td><code>yfy</code></td><td>昆明</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>YYN</code></td><td>宜城</td><td><code>yicheng</code></td><td><code>yc</code></td><td>宜城</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>YYQ</code></td><td>岳阳</td><td><code>yueyang</code></td><td><code>yy</code></td><td>岳阳</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>YYV</code></td><td>阳泉曲</td><td><code>yangquanqu</code></td><td><code>yqq</code></td><td>吕梁</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>YYY</code></td><td>砚川</td><td><code>yanchuan</code></td><td><code>yc</code></td><td>商洛</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>YZA</code></td><td>银盏</td><td><code>yinzhan</code></td><td><code>yz</code></td><td>清远</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>YZF</code></td><td>禹州</td><td><code>yuzhou</code></td><td><code>yz</code></td><td>许昌</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>YZJ</code></td><td>营盘水</td><td><code>yingpanshui</code></td><td><code>yps</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>YZK</code></td><td>兖州</td><td><code>yanzhou</code></td><td><code>yz</code></td><td>济宁</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>YZV</code></td><td>应县</td><td><code>yingxian</code></td><td><code>yx</code></td><td>朔州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>YZW</code></td><td>玉屏</td><td><code>yuping</code></td><td><code>yp</code></td><td>铜仁</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>YZY</code></td><td>燕子砭</td><td><code>yanzibian</code></td><td><code>yzb</code></td><td>汉中</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ZAA</code></td><td>张槎</td><td><code>zhangcha</code></td><td><code>zc</code></td><td>佛山</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZAD</code></td><td>治安</td><td><code>zhian</code></td><td><code>za</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>ZAF</code></td><td>郑州东</td><td><code>zhengzhoudong</code></td><td><code>zzd</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>ZAL</code></td><td>咋子</td><td><code>zhazi</code></td><td><code>zz</code></td><td>白山</td><td>吉林省</td><td>沈阳铁路局（原吉林铁路局）</td></tr>
    <tr><td><code>ZAP</code></td><td>涿州东</td><td><code>zhuozhoudong</code></td><td><code>zzd</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZAQ</code></td><td>株洲西</td><td><code>zhuzhouxi</code></td><td><code>zzx</code></td><td>株洲</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZAU</code></td><td>张家港</td><td><code>zhangjiagang</code></td><td><code>zjg</code></td><td>苏州</td><td>江苏省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZAZ</code></td><td>钟山西</td><td><code>zhongshanxi</code></td><td><code>zsx</code></td><td>贺州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>ZBK</code></td><td>淄博</td><td><code>zibo</code></td><td><code>zb</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZBP</code></td><td>招柏</td><td><code>zhaobai</code></td><td><code>zb</code></td><td>大同</td><td>山西省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZCA</code></td><td>增城</td><td><code>zengcheng</code></td><td><code>zc</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZCN</code></td><td>枝城</td><td><code>zhicheng</code></td><td><code>zc</code></td><td>宜昌</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZCS</code></td><td>漳浦</td><td><code>zhangpu</code></td><td><code>zp</code></td><td>漳州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>ZCV</code></td><td>赵城</td><td><code>zhaocheng</code></td><td><code>zc</code></td><td>临汾</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>ZCY</code></td><td>柞水西</td><td><code>zhashuixi</code></td><td><code>zsx</code></td><td>商洛</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZDA</code></td><td>钟落潭东</td><td><code>zhongluotandong</code></td><td><code>zltd</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZDB</code></td><td>肇东</td><td><code>zhaodong</code></td><td><code>zd</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>ZDC</code></td><td>卓资东</td><td><code>zhuozidong</code></td><td><code>zzd</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>ZDH</code></td><td>诸暨</td><td><code>zhuji</code></td><td><code>zj</code></td><td>绍兴</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>ZDJ</code></td><td>中宁东</td><td><code>zhongningdong</code></td><td><code>znd</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>ZDN</code></td><td>驻马店</td><td><code>zhumadian</code></td><td><code>zmd</code></td><td>驻马店</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZDP</code></td><td>正定</td><td><code>zhengding</code></td><td><code>zd</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZDS</code></td><td>诏安</td><td><code>zhaoan</code></td><td><code>za</code></td><td>漳州</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>ZDV</code></td><td>镇城底</td><td><code>zhenchengdi</code></td><td><code>zcd</code></td><td>太原</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>ZDW</code></td><td>昭通</td><td><code>zhaotong</code></td><td><code>zt</code></td><td>昭通</td><td>云南省</td><td>成都铁路局</td></tr>
    <tr><td><code>ZEA</code></td><td>镇龙</td><td><code>zhenlong</code></td><td><code>zl</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZEC</code></td><td>准格尔</td><td><code>zhungeer</code></td><td><code>zge</code></td><td>鄂尔多斯</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>ZEE</code></td><td>镇江关</td><td><code>zhenjiangguan</code></td><td><code>zjg</code></td><td>阿坝藏族羌族自治州</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZEH</code></td><td>镇江南</td><td><code>zhenjiangnan</code></td><td><code>zjn</code></td><td>镇江</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>ZEJ</code></td><td>张掖西</td><td><code>zhangyexi</code></td><td><code>zyx</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>ZEK</code></td><td>枣庄</td><td><code>zaozhuang</code></td><td><code>zz</code></td><td>枣庄</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZER</code></td><td>准东</td><td><code>zhundong</code></td><td><code>zd</code></td><td>昌吉</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>ZES</code></td><td>政和</td><td><code>zhenghe</code></td><td><code>zh</code></td><td>南平</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZEY</code></td><td>镇安</td><td><code>zhenan</code></td><td><code>za</code></td><td>商洛</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ZFK</code></td><td>枣庄西</td><td><code>zaozhuangxi</code></td><td><code>zzx</code></td><td>枣庄</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZFM</code></td><td>照福铺</td><td><code>zhaofupu</code></td><td><code>zfp</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>ZGB</code></td><td>赵光</td><td><code>zhaoguang</code></td><td><code>zg</code></td><td>黑河</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>ZGD</code></td><td>章古台</td><td><code>zhanggutai</code></td><td><code>zgt</code></td><td>阜新</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>ZGE</code></td><td>自贡</td><td><code>zigong</code></td><td><code>zg</code></td><td>自贡</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>ZGF</code></td><td>中牟</td><td><code>zhongmu</code></td><td><code>zm</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>ZGQ</code></td><td>中山北</td><td><code>zhongshanbei</code></td><td><code>zsb</code></td><td>中山</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZGU</code></td><td>柘皋</td><td><code>zhegao</code></td><td><code>zg</code></td><td>合肥</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZGW</code></td><td>自贡北</td><td><code>zigongbei</code></td><td><code>zgb</code></td><td>自贡</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZHD</code></td><td>珠斯花</td><td><code>zhusihua</code></td><td><code>zsh</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>ZHP</code></td><td>正定机场</td><td><code>zhengdingjichang</code></td><td><code>zdjc</code></td><td>石家庄</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZHQ</code></td><td>珠海</td><td><code>zhuhai</code></td><td><code>zh</code></td><td>珠海</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZHX</code></td><td>中和</td><td><code>zhonghe</code></td><td><code>zh</code></td><td>齐齐哈尔</td><td>黑龙江省</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>ZHY</code></td><td>子长</td><td><code>zichang</code></td><td><code>zc</code></td><td>延安</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ZIA</code></td><td>洲心</td><td><code>zhouxin</code></td><td><code>zx</code></td><td>清远</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZIE</code></td><td>资阳西</td><td><code>ziyangxi</code></td><td><code>zyx</code></td><td>资阳</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZIF</code></td><td>郑州航空港</td><td><code>zhengzhouhangkonggang</code></td><td><code>zzhkg</code></td><td>郑州</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZIJ</code></td><td>张家川</td><td><code>zhangjiachuan</code></td><td><code>zjc</code></td><td>天水</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>ZIK</code></td><td>邹城</td><td><code>zoucheng</code></td><td><code>zc</code></td><td>济宁</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZIN</code></td><td>枝江北</td><td><code>zhijiangbei</code></td><td><code>zjb</code></td><td>宜昌</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZIP</code></td><td>张辛</td><td><code>zhangxin</code></td><td><code>zx</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>ZIQ</code></td><td>珠海北</td><td><code>zhuhaibei</code></td><td><code>zhb</code></td><td>珠海</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZIS</code></td><td>支提山</td><td><code>zhitishan</code></td><td><code>zts</code></td><td>宁德</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZIT</code></td><td>周水子</td><td><code>zhoushuizi</code></td><td><code>zsz</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>ZIV</code></td><td>枣林</td><td><code>zaolin</code></td><td><code>zl</code></td><td>忻州</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>ZIW</code></td><td>遵义西</td><td><code>zunyixi</code></td><td><code>zyx</code></td><td>遵义</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZIY</code></td><td>治江</td><td><code>zhijiang</code></td><td><code>zj</code></td><td>汉中</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZJA</code></td><td>珠海机场</td><td><code>zhuhaijichang</code></td><td><code>zhjc</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZJD</code></td><td>双辽</td><td><code>shuangliao</code></td><td><code>sl</code></td><td>四平</td><td>吉林省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>ZJE</code></td><td>织金北</td><td><code>zhijinbei</code></td><td><code>zjb</code></td><td>毕节</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZJH</code></td><td>镇江</td><td><code>zhenjiang</code></td><td><code>zj</code></td><td>镇江</td><td>江苏省</td><td>上海铁路局</td></tr>
    <tr><td><code>ZJY</code></td><td>钟家村</td><td><code>zhongjiacun</code></td><td><code>zjc</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ZJZ</code></td><td>湛江</td><td><code>zhanjiang</code></td><td><code>zj</code></td><td>湛江</td><td>广东省</td><td>南宁铁路局</td></tr>
    <tr><td><code>ZKA</code></td><td>仲恺</td><td><code>zhongkai</code></td><td><code>zk</code></td><td>惠州</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZKE</code></td><td>曾口</td><td><code>zengkou</code></td><td><code>zk</code></td><td>巴中</td><td>四川省</td><td>成都铁路局</td></tr>
    <tr><td><code>ZKF</code></td><td>周口东</td><td><code>zhoukoudong</code></td><td><code>zkd</code></td><td>周口</td><td>河南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZKN</code></td><td>周口</td><td><code>zhoukou</code></td><td><code>zk</code></td><td>周口</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZLA</code></td><td>珠海长隆</td><td><code>zhuhaichanglong</code></td><td><code>zhcl</code></td><td>珠海</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZLD</code></td><td>扎鲁特</td><td><code>zhalute</code></td><td><code>zlt</code></td><td>通辽</td><td>内蒙古自治区</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>ZLK</code></td><td>邹平</td><td><code>zouping</code></td><td><code>zp</code></td><td>滨州</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZLN</code></td><td>驻马店西</td><td><code>zhumadianxi</code></td><td><code>zmdx</code></td><td>驻马店</td><td>河南省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZLT</code></td><td>镇赉</td><td><code>zhenlai</code></td><td><code>zl</code></td><td>白城</td><td>吉林省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>ZLV</code></td><td>张兰</td><td><code>zhanglan</code></td><td><code>zl</code></td><td>晋中</td><td>山西省</td><td>太原铁路局</td></tr>
    <tr><td><code>ZLY</code></td><td>庄里</td><td><code>zhuangli</code></td><td><code>zl</code></td><td>富平</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>ZMN</code></td><td>纸坊东</td><td><code>zhifangdong</code></td><td><code>zfd</code></td><td>武汉</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZMP</code></td><td>张家口</td><td><code>zhangjiakou</code></td><td><code>zjk</code></td><td>张家口</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZMQ</code></td><td>湛江北</td><td><code>zhanjiangbei</code></td><td><code>zjb</code></td><td>湛江</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZNE</code></td><td>乌江寨</td><td><code>wujiangzhai</code></td><td><code>wjz</code></td><td>遵义</td><td>贵州省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZNJ</code></td><td>中宁南</td><td><code>zhongningnan</code></td><td><code>znn</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>ZNK</code></td><td>枣庄东</td><td><code>zaozhuangdong</code></td><td><code>zzd</code></td><td>枣庄</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZNO</code></td><td>扎囊</td><td><code>zhanang</code></td><td><code>zn</code></td><td>扎囊</td><td class="td-empty"></td><td class="td-empty"></td></tr>
    <tr><td><code>ZNP</code></td><td>左权</td><td><code>zuoquan</code></td><td><code>zq</code></td><td>晋中</td><td>山西省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZNS</code></td><td>周宁</td><td><code>zhouning</code></td><td><code>zn</code></td><td>宁德</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZOB</code></td><td>周家</td><td><code>zhoujia</code></td><td><code>zj</code></td><td>哈尔滨</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>ZOD</code></td><td>周家屯</td><td><code>zhoujiatun</code></td><td><code>zjt</code></td><td>锦州</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>ZOG</code></td><td>樟树东</td><td><code>zhangshudong</code></td><td><code>zsd</code></td><td>宜春</td><td>江西省</td><td>南昌铁路局</td></tr>
    <tr><td><code>ZOM</code></td><td>珠琳</td><td><code>zhulin</code></td><td><code>zl</code></td><td>文山</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>ZOP</code></td><td>珠窝</td><td><code>zhuwo</code></td><td><code>zw</code></td><td>北京</td><td>北京市</td><td>北京铁路局</td></tr>
    <tr><td><code>ZOQ</code></td><td>樟木头</td><td><code>zhangmutou</code></td><td><code>zmt</code></td><td>东莞</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZOY</code></td><td>棕溪</td><td><code>zongxi</code></td><td><code>zx</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ZPF</code></td><td>镇平</td><td><code>zhenping</code></td><td><code>zp</code></td><td>南阳</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>ZPQ</code></td><td>芷江</td><td><code>zhijiang</code></td><td><code>zj</code></td><td>怀化</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZPR</code></td><td>泽普</td><td><code>zepu</code></td><td><code>zp</code></td><td>喀什</td><td>新疆维吾尔自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>ZPS</code></td><td>漳平</td><td><code>zhangping</code></td><td><code>zp</code></td><td>龙岩</td><td>福建省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>ZPU</code></td><td>郑蒲港</td><td><code>zhengpugang</code></td><td><code>zpg</code></td><td>马鞍山</td><td>安徽省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZQH</code></td><td>庄桥</td><td><code>zhuangqiao</code></td><td><code>zq</code></td><td>宁波</td><td>浙江省</td><td>上海铁路局</td></tr>
    <tr><td><code>ZQI</code></td><td>枣强南</td><td><code>zaoqiangnan</code></td><td><code>zqn</code></td><td>衡水</td><td>河北省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZQK</code></td><td>诸城</td><td><code>zhucheng</code></td><td><code>zc</code></td><td>潍坊</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZQY</code></td><td>张桥</td><td><code>zhangqiao</code></td><td><code>zq</code></td><td>渭南</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ZRC</code></td><td>朱日和</td><td><code>zhurihe</code></td><td><code>zrh</code></td><td>锡林郭勒</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>ZRJ</code></td><td>中川机场东</td><td><code>zhongchuanjichangdong</code></td><td><code>zcjcd</code></td><td>兰州</td><td>甘肃省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZRK</code></td><td>淄博北</td><td><code>zibobei</code></td><td><code>zbb</code></td><td>淄博</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZRQ</code></td><td>樟木头东</td><td><code>zhangmutoudong</code></td><td><code>zmtd</code></td><td>东莞</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZSE</code></td><td>朱砂古镇</td><td><code>zhushaguzhen</code></td><td><code>zsgz</code></td><td>铜仁</td><td>河南省</td><td>成都铁路局</td></tr>
    <tr><td><code>ZSG</code></td><td>樟树</td><td><code>zhangshu</code></td><td><code>zs</code></td><td>宜春</td><td>江西省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZSN</code></td><td>左岭</td><td><code>zuoling</code></td><td><code>zl</code></td><td>武汉</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZSQ</code></td><td>中山</td><td><code>zhongshan</code></td><td><code>zs</code></td><td>中山</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZSY</code></td><td>柞水</td><td><code>zhashui</code></td><td><code>zs</code></td><td>商洛</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ZSZ</code></td><td>钟山</td><td><code>zhongshan</code></td><td><code>zs</code></td><td>贺州</td><td>广西壮族自治区</td><td>南宁铁路局</td></tr>
    <tr><td><code>ZTA</code></td><td>中堂</td><td><code>zhongtang</code></td><td><code>zt</code></td><td>东莞</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZTJ</code></td><td>中卫南</td><td><code>zhongweinan</code></td><td><code>zwn</code></td><td>中卫</td><td>宁夏回族自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>ZTK</code></td><td>章丘</td><td><code>zhangqiu</code></td><td><code>zq</code></td><td>济南</td><td>山东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZTN</code></td><td>钟祥</td><td><code>zhongxiang</code></td><td><code>zx</code></td><td>荆门</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZTX</code></td><td>扎兰屯</td><td><code>zhalantun</code></td><td><code>zlt</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td>哈尔滨铁路局（原齐齐哈尔铁路局）</td></tr>
    <tr><td><code>ZTY</code></td><td>镇安西</td><td><code>zhenanxi</code></td><td><code>zax</code></td><td>商洛</td><td>陕西省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZUA</code></td><td>竹料</td><td><code>zhuliao</code></td><td><code>zl</code></td><td>广州</td><td>广东省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZUB</code></td><td>朱家沟</td><td><code>zhujiagou</code></td><td><code>zjg</code></td><td>牡丹江</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>ZUJ</code></td><td>朱家窑</td><td><code>zhujiayao</code></td><td><code>zjy</code></td><td>兰州</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>ZUM</code></td><td>竹园</td><td><code>zhuyuan</code></td><td><code>zy</code></td><td>蒙自</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZUP</code></td><td>张百湾</td><td><code>zhangbaiwan</code></td><td><code>zbw</code></td><td>承德</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZUS</code></td><td>漳州</td><td><code>zhangzhou</code></td><td><code>zz</code></td><td>漳州</td><td>福建省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZUT</code></td><td>庄河北</td><td><code>zhuanghebei</code></td><td><code>zhb</code></td><td>大连</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>ZUW</code></td><td>镇远</td><td><code>zhenyuan</code></td><td><code>zy</code></td><td>凯里</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>ZVK</code></td><td>章丘北</td><td><code>zhangqiubei</code></td><td><code>zqb</code></td><td>济南</td><td>山东省</td><td>济南铁路局</td></tr>
    <tr><td><code>ZVP</code></td><td>枣强</td><td><code>zaoqiang</code></td><td><code>zq</code></td><td>衡水</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZVQ</code></td><td>肇庆</td><td><code>zhaoqing</code></td><td><code>zq</code></td><td>肇庆</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZVT</code></td><td>镇西</td><td><code>zhenxi</code></td><td><code>zx</code></td><td>白城</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>ZVY</code></td><td>紫阳</td><td><code>ziyang</code></td><td><code>zy</code></td><td>安康</td><td>陕西省</td><td>西安铁路局</td></tr>
    <tr><td><code>ZWB</code></td><td>张维屯</td><td><code>zhangweitun</code></td><td><code>zwt</code></td><td>绥化</td><td>黑龙江省</td><td>哈尔滨铁路局</td></tr>
    <tr><td><code>ZWD</code></td><td>彰武</td><td><code>zhangwu</code></td><td><code>zw</code></td><td>阜新</td><td>辽宁省</td><td>沈阳铁路局（原锦州铁路局）</td></tr>
    <tr><td><code>ZWJ</code></td><td>中卫</td><td><code>zhongwei</code></td><td><code>zw</code></td><td>中卫</td><td>宁夏回族自治区</td><td>兰州铁路局</td></tr>
    <tr><td><code>ZWQ</code></td><td>湛江西</td><td><code>zhanjiangxi</code></td><td><code>zjx</code></td><td>湛江</td><td>广东省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZWT</code></td><td>世博园</td><td><code>shiboyuan</code></td><td><code>sby</code></td><td>沈阳</td><td>辽宁省</td><td>沈阳铁路局</td></tr>
    <tr><td><code>ZXC</code></td><td>正镶白旗</td><td><code>zhengxiangbaiqi</code></td><td><code>zxbq</code></td><td>锡林郭勒</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>ZXE</code></td><td>镇雄</td><td><code>zhenxiong</code></td><td><code>zx</code></td><td>昭通</td><td>云南省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZXG</code></td><td>漳平西</td><td><code>zhangpingxi</code></td><td><code>zpx</code></td><td>龙岩</td><td>福建省</td><td>南昌铁路局</td></tr>
    <tr><td><code>ZXJ</code></td><td>漳县</td><td><code>zhangxian</code></td><td><code>zx</code></td><td>定西</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>ZXP</code></td><td>涿州</td><td><code>zhuozhou</code></td><td><code>zz</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZXS</code></td><td>资溪</td><td><code>zixi</code></td><td><code>zx</code></td><td>资溪</td><td>江西省</td><td>南昌铁路局（原福州铁路分局）</td></tr>
    <tr><td><code>ZXX</code></td><td>扎赉诺尔西</td><td><code>zhalainuoerxi</code></td><td><code>zlnex</code></td><td>呼伦贝尔</td><td>内蒙古自治区</td><td class="td-empty"></td></tr>
    <tr><td><code>ZYE</code></td><td>遵义</td><td><code>zunyi</code></td><td><code>zy</code></td><td>遵义</td><td>贵州省</td><td>成都铁路局</td></tr>
    <tr><td><code>ZYJ</code></td><td>张掖</td><td><code>zhangye</code></td><td><code>zy</code></td><td>张掖</td><td>甘肃省</td><td>兰州铁路局</td></tr>
    <tr><td><code>ZYN</code></td><td>枣阳</td><td><code>zaoyang</code></td><td><code>zy</code></td><td>襄阳</td><td>湖北省</td><td>武汉铁路局</td></tr>
    <tr><td><code>ZYP</code></td><td>紫荆关</td><td><code>zijingguan</code></td><td><code>zjg</code></td><td>保定</td><td>河北省</td><td>北京铁路局</td></tr>
    <tr><td><code>ZZC</code></td><td>卓资山</td><td><code>zhuozishan</code></td><td><code>zzs</code></td><td>乌兰察布</td><td>内蒙古自治区</td><td>呼和浩特铁路局</td></tr>
    <tr><td><code>ZZE</code></td><td>资中西</td><td><code>zizhongxi</code></td><td><code>zzx</code></td><td>内江</td><td>四川省</td><td class="td-empty"></td></tr>
    <tr><td><code>ZZF</code></td><td>郑州</td><td><code>zhengzhou</code></td><td><code>zz</code></td><td>郑州</td><td>河南省</td><td>郑州铁路局</td></tr>
    <tr><td><code>ZZM</code></td><td>中寨</td><td><code>zhongzhai</code></td><td><code>zz</code></td><td>曲靖</td><td>云南省</td><td>昆明铁路局</td></tr>
    <tr><td><code>ZZQ</code></td><td>株洲</td><td><code>zhuzhou</code></td><td><code>zz</code></td><td>株洲</td><td>湖南省</td><td>广州铁路（集团）公司</td></tr>
    <tr><td><code>ZZY</code></td><td>子洲</td><td><code>zizhou</code></td><td><code>zz</code></td><td>榆林</td><td>陕西省</td><td>西安铁路局</td></tr>
  </tbody>
</table>
</div>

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
