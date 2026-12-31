---
slug: china-admin-division-codes
title: 全国行政区划代码查询｜省、市、县六位代码对照表（2026 年版）
summary: 全国县以上行政区划 6 位代码全表（3214 条，截至 2026 年），依据 GB/T 2260 与民政部最新公布数据整理，可按代码或名称即时检索。讲清前两位省、中间两位地级、后两位县级的编码规则，附各省地级、县级数量统计、2016 年以来的代码变更对照，以及在 GIS 数据挂接中的用法。
date: 2026-09-20
updated: 2027-01-01
category: 地理基础
subject: 人文地理
tags: 行政区划代码, GB/T 2260, 身份证前六位, 地理编码, GIS数据, 城市代码, 民政部
tableSearch: true
tableSearchPlaceholder: 输入代码或地名，如 440300 / 深圳 / 南山区
---

> 数据更新：**2026-11-15**。现行代码以民政部 / 国家地名信息库公布的 **2025 年县以上行政区划代码**（截至 2025 年 12 月 31 日）为底，并补入 2026 年已公布新设的岑岭县、草湖市。页面顶部的搜索框支持按代码或名称即时筛选，例如输入 `440300` 或 `深圳`。
>
> 🗺️ 同一份代码表的地图版：→ [行政区划代码地图](/maps/cn-adcode)，点地级市看下辖县级代码，同样支持按代码或地名搜索。

## 一、这是什么

「行政区划代码」是国家给每个省级、地级、县级行政区编制的**唯一 6 位数字代号**，编码规则来自国家标准 **GB/T 2260《中华人民共和国行政区划代码》**，具体代码由民政部每年更新发布。

它的用处很多：
- **身份证号前 6 位**就是首次办证时户籍所在县级行政区的代码，详见[身份证前六位地区码对照（含历年旧码）](/learn/id-card-region-codes)；
- 统计年鉴、人口普查、政务系统都用它当地区主键；
- GIS 里把 Excel 统计表和行政区划矢量数据挂接，最稳妥的字段就是它，比用地名匹配可靠得多。地名会重名（全国有好几个「朝阳区」「鼓楼区」），代码不会。

## 二、6 位代码怎么读

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>位置</th><th>含义</th><th>取值规律</th><th>示例</th></tr>
  </thead>
  <tbody>
    <tr><td>第 1–2 位</td><td>省级行政区</td><td>按大区分段：1 华北、2 东北、3 华东、4 中南、5 西南、6 西北；71 台湾，81 香港，82 澳门</td><td><code>44</code> 广东省</td></tr>
    <tr><td>第 3–4 位</td><td>地级行政区</td><td>01–20、51–70 一般为地级市；21–50 为地区、自治州、盟；90 为省（自治区）直辖县级行政区划</td><td><code>4403</code> 深圳市</td></tr>
    <tr><td>第 5–6 位</td><td>县级行政区</td><td>01–20 一般为市辖区；21–80 为县、自治县、旗等；81–99 为县级市</td><td><code>440304</code> 福田区</td></tr>
  </tbody>
</table>
</div>

读法口诀：**以 `0000` 结尾是省，以 `00` 结尾是地级，其余是县级**。例如 `440300` 深圳市 = `44` 广东 + `03` 深圳 + `00`；`440304` 福田区 = `44` + `03` + `04`。

几个容易踩的坑：
- **直辖市没有地级这一层**。北京、天津、上海、重庆的区县直接挂在省级下面，代码第 3–4 位是 `01`（市辖区）或 `02`（县，现仅重庆还有）。
- **省直辖县级行政区划用 `90`**。如湖北的仙桃 `429004`、河南的济源 `419001`、新疆兵团各市 `6590xx`，它们不属于任何地级市。
- **取值规律有例外**。重庆的区已经排到 `500157`（两江新区），超出了 01–20 的范围；判断类型请以名称和民政部公布为准，不要只看数字。
- **民政部代码表不列「市辖区」占位码**（如 `110100`），本表也不收；部分旧数据或统计用代码里会出现。

## 三、全国县以上行政区划统计

截至本次更新，全国共 **34 个省级、333 个地级、2847 个县级**行政区划单位（本表共收 3214 个代码）：
- 地级：293 个地级市、7 个地区、30 个自治州、3 个盟；
- 县级：976 个市辖区、398 个县级市、1302 个县、117 个自治县、49 个旗、3 个自治旗、1 个特区、1 个林区。

<div data-lazy-table="0"></div>

## 四、现行代码全表（按省级行政区排列）

表格列为 **代码 / 省级 / 地级 / 县级**。省级行加粗，地级行稍粗；直辖市的区县「地级」列显示为「（直辖）」。

### 北京市（110000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级</th><th>地级</th><th>县级</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>110000</code></td><td>北京市</td><td></td><td></td></tr>
    <tr><td><code>110101</code></td><td>北京市</td><td>（直辖）</td><td>东城区</td></tr>
    <tr><td><code>110102</code></td><td>北京市</td><td>（直辖）</td><td>西城区</td></tr>
    <tr><td><code>110105</code></td><td>北京市</td><td>（直辖）</td><td>朝阳区</td></tr>
    <tr><td><code>110106</code></td><td>北京市</td><td>（直辖）</td><td>丰台区</td></tr>
    <tr><td><code>110107</code></td><td>北京市</td><td>（直辖）</td><td>石景山区</td></tr>
    <tr><td><code>110108</code></td><td>北京市</td><td>（直辖）</td><td>海淀区</td></tr>
    <tr><td><code>110109</code></td><td>北京市</td><td>（直辖）</td><td>门头沟区</td></tr>
    <tr><td><code>110111</code></td><td>北京市</td><td>（直辖）</td><td>房山区</td></tr>
    <tr><td><code>110112</code></td><td>北京市</td><td>（直辖）</td><td>通州区</td></tr>
    <tr><td><code>110113</code></td><td>北京市</td><td>（直辖）</td><td>顺义区</td></tr>
    <tr><td><code>110114</code></td><td>北京市</td><td>（直辖）</td><td>昌平区</td></tr>
    <tr><td><code>110115</code></td><td>北京市</td><td>（直辖）</td><td>大兴区</td></tr>
    <tr><td><code>110116</code></td><td>北京市</td><td>（直辖）</td><td>怀柔区</td></tr>
    <tr><td><code>110117</code></td><td>北京市</td><td>（直辖）</td><td>平谷区</td></tr>
    <tr><td><code>110118</code></td><td>北京市</td><td>（直辖）</td><td>密云区</td></tr>
    <tr><td><code>110119</code></td><td>北京市</td><td>（直辖）</td><td>延庆区</td></tr>
  </tbody>
</table>
</div>

### 天津市（120000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级</th><th>地级</th><th>县级</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>120000</code></td><td>天津市</td><td></td><td></td></tr>
    <tr><td><code>120101</code></td><td>天津市</td><td>（直辖）</td><td>和平区</td></tr>
    <tr><td><code>120102</code></td><td>天津市</td><td>（直辖）</td><td>河东区</td></tr>
    <tr><td><code>120103</code></td><td>天津市</td><td>（直辖）</td><td>河西区</td></tr>
    <tr><td><code>120104</code></td><td>天津市</td><td>（直辖）</td><td>南开区</td></tr>
    <tr><td><code>120105</code></td><td>天津市</td><td>（直辖）</td><td>河北区</td></tr>
    <tr><td><code>120106</code></td><td>天津市</td><td>（直辖）</td><td>红桥区</td></tr>
    <tr><td><code>120110</code></td><td>天津市</td><td>（直辖）</td><td>东丽区</td></tr>
    <tr><td><code>120111</code></td><td>天津市</td><td>（直辖）</td><td>西青区</td></tr>
    <tr><td><code>120112</code></td><td>天津市</td><td>（直辖）</td><td>津南区</td></tr>
    <tr><td><code>120113</code></td><td>天津市</td><td>（直辖）</td><td>北辰区</td></tr>
    <tr><td><code>120114</code></td><td>天津市</td><td>（直辖）</td><td>武清区</td></tr>
    <tr><td><code>120115</code></td><td>天津市</td><td>（直辖）</td><td>宝坻区</td></tr>
    <tr><td><code>120116</code></td><td>天津市</td><td>（直辖）</td><td>滨海新区</td></tr>
    <tr><td><code>120117</code></td><td>天津市</td><td>（直辖）</td><td>宁河区</td></tr>
    <tr><td><code>120118</code></td><td>天津市</td><td>（直辖）</td><td>静海区</td></tr>
    <tr><td><code>120119</code></td><td>天津市</td><td>（直辖）</td><td>蓟州区</td></tr>
  </tbody>
</table>
</div>

### 河北省（130000）

<div data-lazy-table="1"></div>

### 山西省（140000）

<div data-lazy-table="2"></div>

### 内蒙古自治区（150000）

<div data-lazy-table="3"></div>

### 辽宁省（210000）

<div data-lazy-table="4"></div>

### 吉林省（220000）

<div data-lazy-table="5"></div>

### 黑龙江省（230000）

<div data-lazy-table="6"></div>

### 上海市（310000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级</th><th>地级</th><th>县级</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>310000</code></td><td>上海市</td><td></td><td></td></tr>
    <tr><td><code>310101</code></td><td>上海市</td><td>（直辖）</td><td>黄浦区</td></tr>
    <tr><td><code>310104</code></td><td>上海市</td><td>（直辖）</td><td>徐汇区</td></tr>
    <tr><td><code>310105</code></td><td>上海市</td><td>（直辖）</td><td>长宁区</td></tr>
    <tr><td><code>310106</code></td><td>上海市</td><td>（直辖）</td><td>静安区</td></tr>
    <tr><td><code>310107</code></td><td>上海市</td><td>（直辖）</td><td>普陀区</td></tr>
    <tr><td><code>310109</code></td><td>上海市</td><td>（直辖）</td><td>虹口区</td></tr>
    <tr><td><code>310110</code></td><td>上海市</td><td>（直辖）</td><td>杨浦区</td></tr>
    <tr><td><code>310112</code></td><td>上海市</td><td>（直辖）</td><td>闵行区</td></tr>
    <tr><td><code>310113</code></td><td>上海市</td><td>（直辖）</td><td>宝山区</td></tr>
    <tr><td><code>310114</code></td><td>上海市</td><td>（直辖）</td><td>嘉定区</td></tr>
    <tr><td><code>310115</code></td><td>上海市</td><td>（直辖）</td><td>浦东新区</td></tr>
    <tr><td><code>310116</code></td><td>上海市</td><td>（直辖）</td><td>金山区</td></tr>
    <tr><td><code>310117</code></td><td>上海市</td><td>（直辖）</td><td>松江区</td></tr>
    <tr><td><code>310118</code></td><td>上海市</td><td>（直辖）</td><td>青浦区</td></tr>
    <tr><td><code>310120</code></td><td>上海市</td><td>（直辖）</td><td>奉贤区</td></tr>
    <tr><td><code>310151</code></td><td>上海市</td><td>（直辖）</td><td>崇明区</td></tr>
  </tbody>
</table>
</div>

### 江苏省（320000）

<div data-lazy-table="7"></div>

### 浙江省（330000）

<div data-lazy-table="8"></div>

### 安徽省（340000）

<div data-lazy-table="9"></div>

### 福建省（350000）

<div data-lazy-table="10"></div>

### 江西省（360000）

<div data-lazy-table="11"></div>

### 山东省（370000）

<div data-lazy-table="12"></div>

### 河南省（410000）

<div data-lazy-table="13"></div>

### 湖北省（420000）

<div data-lazy-table="14"></div>

### 湖南省（430000）

<div data-lazy-table="15"></div>

### 广东省（440000）

<div data-lazy-table="16"></div>

### 广西壮族自治区（450000）

<div data-lazy-table="17"></div>

### 海南省（460000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级</th><th>地级</th><th>县级</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>460000</code></td><td>海南省</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>460100</code></td><td>海南省</td><td>海口市</td><td></td></tr>
    <tr><td><code>460105</code></td><td>海南省</td><td>海口市</td><td>秀英区</td></tr>
    <tr><td><code>460106</code></td><td>海南省</td><td>海口市</td><td>龙华区</td></tr>
    <tr><td><code>460107</code></td><td>海南省</td><td>海口市</td><td>琼山区</td></tr>
    <tr><td><code>460108</code></td><td>海南省</td><td>海口市</td><td>美兰区</td></tr>
    <tr class="level-city"><td><code>460200</code></td><td>海南省</td><td>三亚市</td><td></td></tr>
    <tr><td><code>460202</code></td><td>海南省</td><td>三亚市</td><td>海棠区</td></tr>
    <tr><td><code>460203</code></td><td>海南省</td><td>三亚市</td><td>吉阳区</td></tr>
    <tr><td><code>460204</code></td><td>海南省</td><td>三亚市</td><td>天涯区</td></tr>
    <tr><td><code>460205</code></td><td>海南省</td><td>三亚市</td><td>崖州区</td></tr>
    <tr class="level-city"><td><code>460300</code></td><td>海南省</td><td>三沙市</td><td></td></tr>
    <tr><td><code>460302</code></td><td>海南省</td><td>三沙市</td><td>西沙区</td></tr>
    <tr><td><code>460303</code></td><td>海南省</td><td>三沙市</td><td>南沙区</td></tr>
    <tr class="level-city"><td><code>460400</code></td><td>海南省</td><td>儋州市</td><td></td></tr>
    <tr><td><code>469001</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>五指山市</td></tr>
    <tr><td><code>469002</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>琼海市</td></tr>
    <tr><td><code>469005</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>文昌市</td></tr>
    <tr><td><code>469006</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>万宁市</td></tr>
    <tr><td><code>469007</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>东方市</td></tr>
    <tr><td><code>469021</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>定安县</td></tr>
    <tr><td><code>469022</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>屯昌县</td></tr>
    <tr><td><code>469023</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>澄迈县</td></tr>
    <tr><td><code>469024</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>临高县</td></tr>
    <tr><td><code>469025</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>白沙黎族自治县</td></tr>
    <tr><td><code>469026</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>昌江黎族自治县</td></tr>
    <tr><td><code>469027</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>乐东黎族自治县</td></tr>
    <tr><td><code>469028</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>陵水黎族自治县</td></tr>
    <tr><td><code>469029</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>保亭黎族苗族自治县</td></tr>
    <tr><td><code>469030</code></td><td>海南省</td><td>省直辖县级行政区划</td><td>琼中黎族苗族自治县</td></tr>
  </tbody>
</table>
</div>

### 重庆市（500000）

<div data-lazy-table="18"></div>

### 四川省（510000）

<div data-lazy-table="19"></div>

### 贵州省（520000）

<div data-lazy-table="20"></div>

### 云南省（530000）

<div data-lazy-table="21"></div>

### 西藏自治区（540000）

<div data-lazy-table="22"></div>

### 陕西省（610000）

<div data-lazy-table="23"></div>

### 甘肃省（620000）

<div data-lazy-table="24"></div>

### 青海省（630000）

<div data-lazy-table="25"></div>

### 宁夏回族自治区（640000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级</th><th>地级</th><th>县级</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>640000</code></td><td>宁夏回族自治区</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>640100</code></td><td>宁夏回族自治区</td><td>银川市</td><td></td></tr>
    <tr><td><code>640104</code></td><td>宁夏回族自治区</td><td>银川市</td><td>兴庆区</td></tr>
    <tr><td><code>640105</code></td><td>宁夏回族自治区</td><td>银川市</td><td>西夏区</td></tr>
    <tr><td><code>640106</code></td><td>宁夏回族自治区</td><td>银川市</td><td>金凤区</td></tr>
    <tr><td><code>640121</code></td><td>宁夏回族自治区</td><td>银川市</td><td>永宁县</td></tr>
    <tr><td><code>640122</code></td><td>宁夏回族自治区</td><td>银川市</td><td>贺兰县</td></tr>
    <tr><td><code>640181</code></td><td>宁夏回族自治区</td><td>银川市</td><td>灵武市</td></tr>
    <tr class="level-city"><td><code>640200</code></td><td>宁夏回族自治区</td><td>石嘴山市</td><td></td></tr>
    <tr><td><code>640202</code></td><td>宁夏回族自治区</td><td>石嘴山市</td><td>大武口区</td></tr>
    <tr><td><code>640205</code></td><td>宁夏回族自治区</td><td>石嘴山市</td><td>惠农区</td></tr>
    <tr><td><code>640221</code></td><td>宁夏回族自治区</td><td>石嘴山市</td><td>平罗县</td></tr>
    <tr class="level-city"><td><code>640300</code></td><td>宁夏回族自治区</td><td>吴忠市</td><td></td></tr>
    <tr><td><code>640302</code></td><td>宁夏回族自治区</td><td>吴忠市</td><td>利通区</td></tr>
    <tr><td><code>640303</code></td><td>宁夏回族自治区</td><td>吴忠市</td><td>红寺堡区</td></tr>
    <tr><td><code>640323</code></td><td>宁夏回族自治区</td><td>吴忠市</td><td>盐池县</td></tr>
    <tr><td><code>640324</code></td><td>宁夏回族自治区</td><td>吴忠市</td><td>同心县</td></tr>
    <tr><td><code>640381</code></td><td>宁夏回族自治区</td><td>吴忠市</td><td>青铜峡市</td></tr>
    <tr class="level-city"><td><code>640400</code></td><td>宁夏回族自治区</td><td>固原市</td><td></td></tr>
    <tr><td><code>640402</code></td><td>宁夏回族自治区</td><td>固原市</td><td>原州区</td></tr>
    <tr><td><code>640422</code></td><td>宁夏回族自治区</td><td>固原市</td><td>西吉县</td></tr>
    <tr><td><code>640423</code></td><td>宁夏回族自治区</td><td>固原市</td><td>隆德县</td></tr>
    <tr><td><code>640424</code></td><td>宁夏回族自治区</td><td>固原市</td><td>泾源县</td></tr>
    <tr><td><code>640425</code></td><td>宁夏回族自治区</td><td>固原市</td><td>彭阳县</td></tr>
    <tr class="level-city"><td><code>640500</code></td><td>宁夏回族自治区</td><td>中卫市</td><td></td></tr>
    <tr><td><code>640502</code></td><td>宁夏回族自治区</td><td>中卫市</td><td>沙坡头区</td></tr>
    <tr><td><code>640521</code></td><td>宁夏回族自治区</td><td>中卫市</td><td>中宁县</td></tr>
    <tr><td><code>640522</code></td><td>宁夏回族自治区</td><td>中卫市</td><td>海原县</td></tr>
  </tbody>
</table>
</div>

### 新疆维吾尔自治区（650000）

<div data-lazy-table="26"></div>

### 台湾省（710000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级</th><th>地级</th><th>县级</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>710000</code></td><td>台湾省</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

### 香港特别行政区（810000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级</th><th>地级</th><th>县级</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>810000</code></td><td>香港特别行政区</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

### 澳门特别行政区（820000）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>省级</th><th>地级</th><th>县级</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>820000</code></td><td>澳门特别行政区</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

## 五、近年代码变更（2016 年以来）

区划调整后，旧代码会停用，所辖范围并入新代码。下表列出 2016 年以来停用或更名的 184 条记录及 2026 年新设的代码，方便核对旧数据。1981 年以来的**完整历史代码**见[身份证前六位地区码对照](/learn/id-card-region-codes)。

<div data-lazy-table="27"></div>

## 六、在 GIS 里怎么用

1. **统计表挂接矢量**：把代码列统一设成**文本型**再连接（Join），否则 Excel 会把 `110101` 当数字处理，部分软件还会补成 `110101.0`。
2. **只取上级**：县级代码取前 4 位补 `00` 得地级代码，取前 2 位补 `0000` 得省级代码，可以直接用来做分级汇总。
3. **老数据要对版本**：2016 年的数据拿 2025 年的代码去挂，会有上百条对不上。先用第五节的变更表把旧码映射到新码，再连接。
4. 制作分区统计图，可[下载省市县行政区划边界（SHP、GeoJSON）](/downloads/gs-2026-4921)。例如，先用 `440300` 找到深圳市，再用 `440305` 匹配南山区。只需点位时，可以下载[全国行政区划矢量点数据（省 / 市 / 县 / 乡四级）](/downloads/xzqh-point)，或用[行政区划边界下载工具](/tools/boundary)直接取边界。
5. **边查边看位置**：同一份代码表的地图版在[行政区划代码地图](/maps/cn-adcode)——点地级市展开下辖县级边界，搜代码或地名直接飞到对应位置。

## 常见问题 FAQ

<details>
<summary>Q: 行政区划代码和邮政编码、电话区号是一回事吗？</summary>

不是。行政区划代码是 6 位纯数字，由民政部按 GB/T 2260 编制；邮政编码也是 6 位，但由邮政部门按投递网络编排，两者数字不相同；电话区号是 3–4 位，由工信部按电信网编排，可参考[全国电话区号表](/learn/china-telephone-area-codes)。

</details>

<details>
<summary>Q: 身份证前 6 位查不到对应地区，是号码有问题吗？</summary>

多数情况不是。身份证地址码是**首次办证时**的县级代码，之后区划调整也不会改号，所以很多老身份证用的是已经停用的旧代码。请到[身份证前六位地区码对照](/learn/id-card-region-codes)里查 1981 年以来的历史代码。

</details>

<details>
<summary>Q: 行政区划代码多久更新一次？</summary>

民政部按年度发布县以上行政区划代码，区划一调整（撤县设区、设立新县、地级市更名等），对应代码就会新增或停用。做数据挂接时一定要确认用的是哪一年的代码。

</details>

<details>
<summary>Q: 统计用区划代码为什么是 12 位？</summary>

国家统计局的「统计用区划和城乡划分代码」在 6 位行政区划代码后面又加了 3 位乡级、3 位村级代码，共 12 位，用于普查和抽样调查。前 6 位与民政部县级代码基本一致，但个别开发区、新区等统计单元会单独编码。

</details>

<details>
<summary>Q: 台湾、香港、澳门有下级代码吗？</summary>

民政部公布的县以上代码表中，台湾省（`710000`）、香港特别行政区（`810000`）、澳门特别行政区（`820000`）只列省级代码，没有下级代码，本表与之保持一致。

</details>

## 七、数据来源与说明

- **现行代码**：民政部「中华人民共和国县级以上行政区划代码」及国家地名信息库 2025 年版，整理自开源数据集 [yescallop/areacodes](https://github.com/yescallop/areacodes)（CC0）；2026 年新设的岑岭县（<code>653132</code>）、草湖市（<code>659013</code>）据新疆维吾尔自治区人民政府公告补入。
- **校验**：各类县级、地级单位数量与区划地名网公布的 2026 年全国行政区划统计（333 个地级、2847 个县级）一致。
- **版本说明**：本页旧版基于约 2016 年的代码快照，已于 2026-11-15 全面更新为现行代码；旧代码并未删除，而是归入第五节和身份证前六位页面的历史对照表。
- 区划调整随时可能发生，正式用途（户籍、公文、法定报送）请以[民政部全国行政区划信息查询平台](http://xzqh.mca.gov.cn/)为准。

## 地理编码速查系列

- [身份证前六位地区码对照](/learn/id-card-region-codes)
- [34 个省级行政区一览](/learn/china-provinces-overview)
- [全国车牌代码对照表](/learn/china-license-plate-codes)
- [全国车牌代码互动地图](/maps/china-license-plate-codes)
- [全国电话区号表](/learn/china-telephone-area-codes)
- [全国邮政编码表](/learn/china-postal-codes)
- [日本邮政编码表](/learn/japan-postal-codes)
- [韩国邮政编码表](/learn/korea-postal-codes)
- [全国机场三字码 / 四字码](/learn/china-airport-codes)
- [世界国家和地区代码（ISO 3166）](/learn/iso-3166-country-codes)
- [中国常用坐标系 EPSG 代码](/learn/china-epsg-codes)
- [高斯-克吕格分带带号对照](/learn/gauss-kruger-zone-table)
- [用地用海分类代码表](/learn/land-sea-use-classification-codes)
- [河流国标码](/learn/china-river-codes)
