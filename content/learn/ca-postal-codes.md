---
slug: ca-postal-codes
title: 加拿大邮政编码表（899,779 个 postal code）：按省、FSA、城市查询
summary: 加拿大 13 个省与地区、1,665 个 FSA 的 postal code 全表，讲清 A1A 1A1 规则、FSA 与 LDU 的差别、字母分区，以及与中美日英德邮编的对照。
date: 2026-12-07
updated: 2026-12-07
category: 地理基础
subject: 人文地理
tags: 加拿大邮政编码,加拿大邮编,postal code,FSA,LDU,邮编查询,地理编码
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-ca-postal-codes-cover.jpg
tableSearch: true
tableSearchPlaceholder: 输入 postal code、FSA 或城市，如 M5V 2T6 / M5V / Toronto
---

> 数据快照：**2026-12-07**（GeoNames CA_full，CC BY 4.0）。收录加拿大 **899,779 个**唯一 postal code，覆盖 **13 个**省与地区、**1,665 个** FSA 与 **7,324 个**地名。顶部搜索框可输入完整 postcode（如 `M5V 2T6`）、FSA（如 `M5V`）或城市名（如 `Toronto`）。

> 想看成图？打开[加拿大邮政编码互动地图](/maps/ca-postal-codes)：13 个省与地区按四大分区着色，输入 postal code 或 FSA 即可定位；点开一个省还能看它的 FSA 与主要城市。

## 一、加拿大 postal code 怎么读

加拿大邮编叫 **postal code**，6 位，字母数字交替，中间留一个空格：`A1A 1A1`。

<code>M5V 2T6</code> → <code>M5V</code> 是 **FSA**（Forward Sortation Area，前向分拣区），<code>2T6</code> 是 **LDU**（Local Delivery Unit，本地投递单元）。全国有 1,665 个 FSA。

**五条要点：**

- **字母与数字交替。** 格式固定为「字母-数字-字母 数字-字母-数字」。第 2、4 位必须是数字，其余四位是字母。
- **不用五个字母。** 为避免混淆，字母 `D`、`F`、`I`、`O`、`Q`、`U` 不出现在 postal code 中。`O` 与 `0`、`I` 与 `1` 容易看错。
- **FSA 首位定大区。** `A` 是纽芬兰与拉布拉多，`M` 是多伦多都会区，`V` 是不列颠哥伦比亚，`X` 是北部两个地区。首位字母比美国 ZIP 首位更有规律。
- **FSA 大致贴省界，但不严格。** 绝大多数 FSA 只落在一个省；少数边境 FSA 会跨省。做 GIS 统计时请用省代码，不要用 FSA 首位字母代替。
- **标准写法留空格。** <code>M5V 2T6</code> 是规范写法。电商表单常接受无空格输入并自动补全，但数据库存储、正则匹配与空间关联要统一格式。正则用 `^[A-Z]\d[A-Z] \d[A-Z]\d$`。

**一个常见坑：** 加拿大 postal code 与英国 postcode 都是字母数字混排，但长度不同。加拿大是 6 位（3+3），英国是 5—7 位（外向码+内向码）。把 `M5V 2T6` 送进英国校验规则会直接失败。

## 二、四大地理分组

本页与互动地图用同一套分组：西部、中部、大西洋、北部。这是**为浏览方便的编辑分组**，不是加拿大统计局官方口径。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>分组</th><th>省与地区数</th><th>postal code 数</th><th>地名数</th></tr>
  </thead>
  <tbody>
    <tr><td>西部</td><td>4</td><td>265,783</td><td>2,279</td></tr>
    <tr><td>中部</td><td>2</td><td>525,039</td><td>2,530</td></tr>
    <tr><td>大西洋</td><td>4</td><td>107,278</td><td>2,441</td></tr>
    <tr><td>北部</td><td>3</td><td>1,679</td><td>74</td></tr>
  </tbody>
</table>
</div>

## 三、13 个省与地区对照表

`代表 FSA` 取省府城市内 postal code 数最多的 FSA；`地名数` 按省内去重的 `place` 字段统计；`postal code 数` 与 `FSA 数` 由快照实测。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>缩写</th><th>中文省名</th><th>英文省名</th><th>分组</th><th>postal code 数</th><th>地名数</th><th>FSA 数</th><th>代表 FSA</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AB</code></td><td>阿尔伯塔省</td><td>Alberta</td><td>西部</td><td>92,666</td><td>628</td><td>155</td><td><code>T5T</code></td></tr>
    <tr><td><code>BC</code></td><td>不列颠哥伦比亚省</td><td>British Columbia</td><td>西部</td><td>122,334</td><td>481</td><td>193</td><td><code>V9B</code></td></tr>
    <tr><td><code>MB</code></td><td>曼尼托巴省</td><td>Manitoba</td><td>西部</td><td>27,042</td><td>481</td><td>75</td><td><code>R3T</code></td></tr>
    <tr><td><code>SK</code></td><td>萨斯喀彻温省</td><td>Saskatchewan</td><td>西部</td><td>23,741</td><td>689</td><td>51</td><td><code>S4R</code></td></tr>
    <tr><td><code>ON</code></td><td>安大略省</td><td>Ontario</td><td>中部</td><td>298,398</td><td>1,261</td><td>530</td><td><code>M5A</code></td></tr>
    <tr><td><code>QC</code></td><td>魁北克省</td><td>Québec</td><td>中部</td><td>226,641</td><td>1,269</td><td>422</td><td><code>G1C</code></td></tr>
    <tr><td><code>NB</code></td><td>新不伦瑞克省</td><td>New Brunswick</td><td>大西洋</td><td>61,053</td><td>1,170</td><td>112</td><td><code>E3B</code></td></tr>
    <tr><td><code>NL</code></td><td>纽芬兰与拉布拉多省</td><td>Newfoundland and Labrador</td><td>大西洋</td><td>11,968</td><td>452</td><td>35</td><td><code>A1A</code></td></tr>
    <tr><td><code>NS</code></td><td>新斯科舍省</td><td>Nova Scotia</td><td>大西洋</td><td>29,933</td><td>715</td><td>77</td><td><code>B3K</code></td></tr>
    <tr><td><code>PE</code></td><td>爱德华王子岛省</td><td>Prince Edward Island</td><td>大西洋</td><td>4,324</td><td>104</td><td>7</td><td><code>C1A</code></td></tr>
    <tr><td><code>NT</code></td><td>西北地区</td><td>Northwest Territories</td><td>北部</td><td>571</td><td>29</td><td>3</td><td><code>X1A</code></td></tr>
    <tr><td><code>NU</code></td><td>努纳武特地区</td><td>Nunavut</td><td>北部</td><td>53</td><td>27</td><td>3</td><td><code>X0A</code></td></tr>
    <tr><td><code>YT</code></td><td>育空地区</td><td>Yukon</td><td>北部</td><td>1,055</td><td>18</td><td>3</td><td><code>Y1A</code></td></tr>
  </tbody>
</table>
</div>

## 四、中国、美国、日本、英国、德国、加拿大邮编对照

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>对比项</th><th>中国</th><th>美国</th><th>日本</th><th>英国</th><th>德国</th><th>加拿大</th></tr>
  </thead>
  <tbody>
    <tr><td>基本写法</td><td>6 位数字</td><td>5 位数字</td><td>7 位（3+4）</td><td>5—7 位字母混排</td><td>5 位纯数字</td><td>6 位（3+3）字母混排</td></tr>
    <tr><td>编码逻辑</td><td>前 2 位省、后 4 位投递局</td><td>按邮路与分拣中心</td><td>前 3 位集配局</td><td>字母定邮政区</td><td>前 2 位 Leitregion</td><td>前 3 位 FSA、后 3 位 LDU</td></tr>
    <tr><td>是否贴行政界</td><td>大致贴省界</td><td>不贴</td><td>大致贴都道府县</td><td>不贴，常跨郡</td><td>不贴，号段常跨州</td><td>FSA 大致贴省界</td></tr>
    <tr><td>最细精度</td><td>县区或支局</td><td>街区 / 楼栋</td><td>町域、丁目</td><td>约 15 户</td><td>投递区，无扩展码</td><td>街区 / 楼栋</td></tr>
    <tr><td>扩展码</td><td>无</td><td>ZIP+4</td><td>无</td><td>无</td><td>无</td><td>无</td></tr>
  </tbody>
</table>
</div>

六国放一起看：**加拿大是少数把字母与数字固定交替编码的国家**。FSA 首位就有地理含义，这一点比美国 ZIP 首位更直观；但完整 6 位 postal code 的精度要靠 Canada Post 的地址库，单看前三位只能到片区。

## 五、1,665 个 FSA 首字母分区对照表

按首字母汇总。完整 FSA 清单在互动地图中按省展开。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>首字母</th><th>覆盖区域</th><th>涉及省与地区</th><th>FSA 数</th><th>postal code 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>A</code></td><td>纽芬兰与拉布拉多</td><td>纽芬兰与拉布拉多省</td><td>35</td><td>11,968</td></tr>
    <tr><td><code>B</code></td><td>新斯科舍</td><td>新斯科舍省</td><td>77</td><td>29,933</td></tr>
    <tr><td><code>C</code></td><td>爱德华王子岛</td><td>爱德华王子岛省</td><td>7</td><td>4,324</td></tr>
    <tr><td><code>E</code></td><td>新不伦瑞克</td><td>新不伦瑞克省</td><td>112</td><td>61,053</td></tr>
    <tr><td><code>G</code></td><td>魁北克东部</td><td>魁北克省</td><td>140</td><td>75,670</td></tr>
    <tr><td><code>H</code></td><td>魁北克西部与蒙特利尔</td><td>魁北克省</td><td>122</td><td>56,261</td></tr>
    <tr><td><code>J</code></td><td>魁北克西南部</td><td>魁北克省</td><td>159</td><td>94,688</td></tr>
    <tr><td><code>K</code></td><td>安大略东部（渥太华）</td><td>安大略省</td><td>84</td><td>47,107</td></tr>
    <tr><td><code>L</code></td><td>安大略中南部</td><td>安大略省</td><td>166</td><td>115,146</td></tr>
    <tr><td><code>M</code></td><td>多伦多都会区</td><td>安大略省</td><td>103</td><td>51,094</td></tr>
    <tr><td><code>N</code></td><td>安大略西南部</td><td>安大略省</td><td>119</td><td>63,669</td></tr>
    <tr><td><code>P</code></td><td>安大略北部</td><td>安大略省</td><td>58</td><td>21,404</td></tr>
    <tr><td><code>R</code></td><td>曼尼托巴</td><td>曼尼托巴省</td><td>75</td><td>27,042</td></tr>
    <tr><td><code>S</code></td><td>萨斯喀彻温</td><td>萨斯喀彻温省</td><td>51</td><td>23,741</td></tr>
    <tr><td><code>T</code></td><td>阿尔伯塔</td><td>阿尔伯塔省</td><td>155</td><td>92,666</td></tr>
    <tr><td><code>V</code></td><td>不列颠哥伦比亚</td><td>不列颠哥伦比亚省</td><td>193</td><td>122,334</td></tr>
    <tr><td><code>X</code></td><td>西北地区与努纳武特</td><td>努纳武特地区、西北地区</td><td>6</td><td>624</td></tr>
    <tr><td><code>Y</code></td><td>育空</td><td>育空地区</td><td>3</td><td>1,055</td></tr>
  </tbody>
</table>
</div>

## 六、各省主要城市明细

按省分节，列出 FSA 数最多的 24 个城市或地名。完整列表可在互动地图中搜索。

### 阿尔伯塔省（AB）· 92,666 个 postal code · 628 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>T2E</code></td><td>Calgary</td><td>40</td></tr>
    <tr><td><code>T5T</code></td><td>Edmonton</td><td>40</td></tr>
    <tr><td><code>T4A</code></td><td>Rocky View County</td><td>7</td></tr>
    <tr><td><code>T8A</code></td><td>Sherwood Park</td><td>6</td></tr>
    <tr><td><code>T8T</code></td><td>Sturgeon County</td><td>6</td></tr>
    <tr><td><code>T4M</code></td><td>Lacombe County</td><td>4</td></tr>
    <tr><td><code>T4X</code></td><td>Leduc County</td><td>4</td></tr>
    <tr><td><code>T7Y</code></td><td>Parkland County</td><td>4</td></tr>
    <tr><td><code>T1S</code></td><td>Foothills</td><td>3</td></tr>
    <tr><td><code>T9H</code></td><td>Fort Mcmurray</td><td>3</td></tr>
    <tr><td><code>T8V</code></td><td>Grande Prairie</td><td>3</td></tr>
    <tr><td><code>T1K</code></td><td>Lethbridge</td><td>3</td></tr>
    <tr><td><code>T1A</code></td><td>Medicine Hat</td><td>3</td></tr>
    <tr><td><code>T4N</code></td><td>Red Deer</td><td>3</td></tr>
    <tr><td><code>T4E</code></td><td>Red Deer County</td><td>3</td></tr>
    <tr><td><code>T4B</code></td><td>Airdrie</td><td>2</td></tr>
    <tr><td><code>T8E</code></td><td>Ardrossan</td><td>2</td></tr>
    <tr><td><code>T0M</code></td><td>Balzac</td><td>2</td></tr>
    <tr><td><code>T4M</code></td><td>Blackfalds</td><td>2</td></tr>
    <tr><td><code>T0B</code></td><td>Camrose County</td><td>2</td></tr>
    <tr><td><code>T0E</code></td><td>Carvel</td><td>2</td></tr>
    <tr><td><code>T8X</code></td><td>Clairmont</td><td>2</td></tr>
    <tr><td><code>T8X</code></td><td>County Of Grande Prairie No. 1</td><td>2</td></tr>
    <tr><td><code>T1B</code></td><td>Cypress County</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本省另有 604 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 628 条。
### 不列颠哥伦比亚省（BC）· 122,334 个 postal code · 481 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>V6P</code></td><td>Vancouver</td><td>33</td></tr>
    <tr><td><code>V9B</code></td><td>Victoria</td><td>14</td></tr>
    <tr><td><code>V5C</code></td><td>Burnaby</td><td>13</td></tr>
    <tr><td><code>V3S</code></td><td>Surrey</td><td>10</td></tr>
    <tr><td><code>V7L</code></td><td>North Vancouver</td><td>9</td></tr>
    <tr><td><code>V7E</code></td><td>Richmond</td><td>9</td></tr>
    <tr><td><code>V3J</code></td><td>Coquitlam</td><td>7</td></tr>
    <tr><td><code>V4C</code></td><td>Delta</td><td>7</td></tr>
    <tr><td><code>V1Y</code></td><td>Kelowna</td><td>7</td></tr>
    <tr><td><code>V3A</code></td><td>Langley</td><td>6</td></tr>
    <tr><td><code>V2B</code></td><td>Kamloops</td><td>5</td></tr>
    <tr><td><code>V9R</code></td><td>Nanaimo</td><td>5</td></tr>
    <tr><td><code>V7V</code></td><td>West Vancouver</td><td>5</td></tr>
    <tr><td><code>V2S</code></td><td>Abbotsford</td><td>4</td></tr>
    <tr><td><code>V2M</code></td><td>Prince George</td><td>4</td></tr>
    <tr><td><code>V2P</code></td><td>Chilliwack</td><td>3</td></tr>
    <tr><td><code>V2X</code></td><td>Maple Ridge</td><td>3</td></tr>
    <tr><td><code>V3B</code></td><td>Port Coquitlam</td><td>3</td></tr>
    <tr><td><code>V1T</code></td><td>Vernon</td><td>3</td></tr>
    <tr><td><code>V4W</code></td><td>Aldergrove</td><td>2</td></tr>
    <tr><td><code>V0C</code></td><td>Baldonnel</td><td>2</td></tr>
    <tr><td><code>V0G</code></td><td>Balfour</td><td>2</td></tr>
    <tr><td><code>V8B</code></td><td>Britannia Beach</td><td>2</td></tr>
    <tr><td><code>V9W</code></td><td>Campbell River</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本省另有 457 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 481 条。
### 曼尼托巴省（MB）· 27,042 个 postal code · 481 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>R3T</code></td><td>Winnipeg</td><td>34</td></tr>
    <tr><td><code>R3X</code></td><td>Springfield</td><td>4</td></tr>
    <tr><td><code>R7A</code></td><td>Brandon</td><td>3</td></tr>
    <tr><td><code>R4A</code></td><td>West St Paul</td><td>3</td></tr>
    <tr><td><code>R5L</code></td><td>Anola</td><td>2</td></tr>
    <tr><td><code>R5K</code></td><td>Dufresne</td><td>2</td></tr>
    <tr><td><code>R5P</code></td><td>Dugald</td><td>2</td></tr>
    <tr><td><code>R2E</code></td><td>East St Paul</td><td>2</td></tr>
    <tr><td><code>R4H</code></td><td>Headingley</td><td>2</td></tr>
    <tr><td><code>R1A</code></td><td>Lockport</td><td>2</td></tr>
    <tr><td><code>R5K</code></td><td>Lorette</td><td>2</td></tr>
    <tr><td><code>R4G</code></td><td>Oak Bluff</td><td>2</td></tr>
    <tr><td><code>R5N</code></td><td>Oakbank</td><td>2</td></tr>
    <tr><td><code>R0G</code></td><td>Springstein</td><td>2</td></tr>
    <tr><td><code>R6P</code></td><td>Stanley</td><td>2</td></tr>
    <tr><td><code>R0G</code></td><td>Thornhill</td><td>2</td></tr>
    <tr><td><code>R0K</code></td><td>Alexander</td><td>1</td></tr>
    <tr><td><code>R0H</code></td><td>Alonsa</td><td>1</td></tr>
    <tr><td><code>R0G</code></td><td>Altamont</td><td>1</td></tr>
    <tr><td><code>R0G</code></td><td>Altona</td><td>1</td></tr>
    <tr><td><code>R0H</code></td><td>Amaranth</td><td>1</td></tr>
    <tr><td><code>R0J</code></td><td>Angusville</td><td>1</td></tr>
    <tr><td><code>R0C</code></td><td>Arborg</td><td>1</td></tr>
    <tr><td><code>R0J</code></td><td>Arden</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本省另有 457 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 481 条。
### 萨斯喀彻温省（SK）· 23,741 个 postal code · 689 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>S7K</code></td><td>Saskatoon</td><td>12</td></tr>
    <tr><td><code>S4R</code></td><td>Regina</td><td>11</td></tr>
    <tr><td><code>S7T</code></td><td>Corman Park</td><td>4</td></tr>
    <tr><td><code>S6H</code></td><td>Moose Jaw</td><td>3</td></tr>
    <tr><td><code>S6V</code></td><td>Prince Albert</td><td>3</td></tr>
    <tr><td><code>S0M</code></td><td>Waterhen Lake</td><td>2</td></tr>
    <tr><td><code>S0N</code></td><td>Abbey</td><td>1</td></tr>
    <tr><td><code>S0K</code></td><td>Aberdeen</td><td>1</td></tr>
    <tr><td><code>S0A</code></td><td>Abernethy</td><td>1</td></tr>
    <tr><td><code>S0N</code></td><td>Admiral</td><td>1</td></tr>
    <tr><td><code>S0J</code></td><td>Air Ronge</td><td>1</td></tr>
    <tr><td><code>S0C</code></td><td>Alameda</td><td>1</td></tr>
    <tr><td><code>S0J</code></td><td>Albertville</td><td>1</td></tr>
    <tr><td><code>S0C</code></td><td>Alida</td><td>1</td></tr>
    <tr><td><code>S0K</code></td><td>Allan</td><td>1</td></tr>
    <tr><td><code>S0L</code></td><td>Alsask</td><td>1</td></tr>
    <tr><td><code>S0M</code></td><td>Alticane</td><td>1</td></tr>
    <tr><td><code>S0K</code></td><td>Alvena</td><td>1</td></tr>
    <tr><td><code>S0N</code></td><td>Aneroid</td><td>1</td></tr>
    <tr><td><code>S0K</code></td><td>Annaheim</td><td>1</td></tr>
    <tr><td><code>S0C</code></td><td>Antler</td><td>1</td></tr>
    <tr><td><code>S0E</code></td><td>Arborfield</td><td>1</td></tr>
    <tr><td><code>S0E</code></td><td>Archerwill</td><td>1</td></tr>
    <tr><td><code>S0C</code></td><td>Arcola</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本省另有 665 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 689 条。
### 安大略省（ON）· 298,398 个 postal code · 1,261 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>M5A</code></td><td>Toronto</td><td>58</td></tr>
    <tr><td><code>M2N</code></td><td>North York</td><td>35</td></tr>
    <tr><td><code>L5M</code></td><td>Mississauga</td><td>25</td></tr>
    <tr><td><code>K1G</code></td><td>Ottawa</td><td>25</td></tr>
    <tr><td><code>M1B</code></td><td>Scarborough</td><td>21</td></tr>
    <tr><td><code>L9C</code></td><td>Hamilton</td><td>17</td></tr>
    <tr><td><code>N6G</code></td><td>London</td><td>17</td></tr>
    <tr><td><code>N9A</code></td><td>Windsor</td><td>17</td></tr>
    <tr><td><code>M9W</code></td><td>Etobicoke</td><td>13</td></tr>
    <tr><td><code>N2H</code></td><td>Kitchener</td><td>13</td></tr>
    <tr><td><code>L6Y</code></td><td>Brampton</td><td>11</td></tr>
    <tr><td><code>K2J</code></td><td>Nepean</td><td>11</td></tr>
    <tr><td><code>M6E</code></td><td>York</td><td>11</td></tr>
    <tr><td><code>M4C</code></td><td>East York</td><td>10</td></tr>
    <tr><td><code>K1J</code></td><td>Gloucester</td><td>8</td></tr>
    <tr><td><code>L2M</code></td><td>St Catharines</td><td>8</td></tr>
    <tr><td><code>L7L</code></td><td>Burlington</td><td>7</td></tr>
    <tr><td><code>N1R</code></td><td>Cambridge</td><td>7</td></tr>
    <tr><td><code>K2L</code></td><td>Kanata</td><td>7</td></tr>
    <tr><td><code>L3R</code></td><td>Markham</td><td>7</td></tr>
    <tr><td><code>P7A</code></td><td>Thunder Bay</td><td>7</td></tr>
    <tr><td><code>N1H</code></td><td>Guelph</td><td>6</td></tr>
    <tr><td><code>L4C</code></td><td>Richmond Hill</td><td>6</td></tr>
    <tr><td><code>N3S</code></td><td>Brantford</td><td>5</td></tr>
  </tbody>
</table>
</div>

> 本省另有 1,237 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 1,261 条。
### 魁北克省（QC）· 226,641 个 postal code · 1,269 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>H1E</code></td><td>Montreal</td><td>70</td></tr>
    <tr><td><code>G1C</code></td><td>Quebec</td><td>34</td></tr>
    <tr><td><code>H7P</code></td><td>Laval</td><td>19</td></tr>
    <tr><td><code>J8P</code></td><td>Gatineau</td><td>13</td></tr>
    <tr><td><code>J1H</code></td><td>Sherbrooke</td><td>11</td></tr>
    <tr><td><code>G6V</code></td><td>Levis</td><td>10</td></tr>
    <tr><td><code>H4L</code></td><td>Saint-Laurent</td><td>9</td></tr>
    <tr><td><code>J4J</code></td><td>Longueuil</td><td>8</td></tr>
    <tr><td><code>J6W</code></td><td>Terrebonne</td><td>8</td></tr>
    <tr><td><code>G8T</code></td><td>Trois-Rivieres</td><td>8</td></tr>
    <tr><td><code>G7X</code></td><td>Jonquiere</td><td>7</td></tr>
    <tr><td><code>H3P</code></td><td>Mont-Royal</td><td>7</td></tr>
    <tr><td><code>G7H</code></td><td>Chicoutimi</td><td>6</td></tr>
    <tr><td><code>H9B</code></td><td>Dollard-Des-Ormeaux</td><td>6</td></tr>
    <tr><td><code>H8Z</code></td><td>Pierrefonds</td><td>6</td></tr>
    <tr><td><code>J3B</code></td><td>Saint-Jean-Sur-Richelieu</td><td>6</td></tr>
    <tr><td><code>J4Z</code></td><td>Brossard</td><td>5</td></tr>
    <tr><td><code>H9S</code></td><td>Dorval</td><td>5</td></tr>
    <tr><td><code>J2B</code></td><td>Drummondville</td><td>5</td></tr>
    <tr><td><code>H9R</code></td><td>Pointe-Claire</td><td>5</td></tr>
    <tr><td><code>H1K</code></td><td>Anjou</td><td>4</td></tr>
    <tr><td><code>J7C</code></td><td>Blainville</td><td>4</td></tr>
    <tr><td><code>H4W</code></td><td>Cote Saint-Luc</td><td>4</td></tr>
    <tr><td><code>H8P</code></td><td>Lasalle</td><td>4</td></tr>
  </tbody>
</table>
</div>

> 本省另有 1,245 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 1,269 条。
### 新不伦瑞克省（NB）· 61,053 个 postal code · 1,170 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>E1A</code></td><td>Dieppe</td><td>13</td></tr>
    <tr><td><code>E2M</code></td><td>Saint John</td><td>10</td></tr>
    <tr><td><code>E1C</code></td><td>Moncton</td><td>6</td></tr>
    <tr><td><code>E3B</code></td><td>Fredericton</td><td>5</td></tr>
    <tr><td><code>E1V</code></td><td>Miramichi</td><td>3</td></tr>
    <tr><td><code>E2E</code></td><td>Quispamsis</td><td>3</td></tr>
    <tr><td><code>E2E</code></td><td>Rothesay</td><td>3</td></tr>
    <tr><td><code>E3G</code></td><td>Douglas</td><td>2</td></tr>
    <tr><td><code>E4Z</code></td><td>Elgin</td><td>2</td></tr>
    <tr><td><code>E4G</code></td><td>Four Corners</td><td>2</td></tr>
    <tr><td><code>E1N</code></td><td>Glenwood</td><td>2</td></tr>
    <tr><td><code>E3Z</code></td><td>Grand Falls</td><td>2</td></tr>
    <tr><td><code>E3Z</code></td><td>Grand-Sault/Grand Falls</td><td>2</td></tr>
    <tr><td><code>E7N</code></td><td>Green Road</td><td>2</td></tr>
    <tr><td><code>E3E</code></td><td>Hanwell</td><td>2</td></tr>
    <tr><td><code>E3A</code></td><td>Killarney Road</td><td>2</td></tr>
    <tr><td><code>E7M</code></td><td>Lower Woodstock</td><td>2</td></tr>
    <tr><td><code>E7M</code></td><td>Mapledale</td><td>2</td></tr>
    <tr><td><code>E7M</code></td><td>Mckenzie Corner</td><td>2</td></tr>
    <tr><td><code>E3C</code></td><td>Nasonworth</td><td>2</td></tr>
    <tr><td><code>E4Z</code></td><td>Parkindale</td><td>2</td></tr>
    <tr><td><code>E4G</code></td><td>Penobsquis</td><td>2</td></tr>
    <tr><td><code>E4G</code></td><td>Sussex East</td><td>2</td></tr>
    <tr><td><code>E5T</code></td><td>Wickham</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本省另有 1,146 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 1,170 条。
### 纽芬兰与拉布拉多省（NL）· 11,968 个 postal code · 452 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>A1A</code></td><td>St. John's</td><td>8</td></tr>
    <tr><td><code>A1X</code></td><td>Conception Bay South</td><td>2</td></tr>
    <tr><td><code>A2A</code></td><td>Grand Falls-Windsor</td><td>2</td></tr>
    <tr><td><code>A0N</code></td><td>Aguathuna</td><td>1</td></tr>
    <tr><td><code>A0K</code></td><td>Anchor Point</td><td>1</td></tr>
    <tr><td><code>A0A</code></td><td>Aquaforte</td><td>1</td></tr>
    <tr><td><code>A0B</code></td><td>Arnolds Cove</td><td>1</td></tr>
    <tr><td><code>A0G</code></td><td>Aspen Cove</td><td>1</td></tr>
    <tr><td><code>A0A</code></td><td>Avondale</td><td>1</td></tr>
    <tr><td><code>A0H</code></td><td>Badger</td><td>1</td></tr>
    <tr><td><code>A0G</code></td><td>Badgers Quay</td><td>1</td></tr>
    <tr><td><code>A0K</code></td><td>Baie Verte</td><td>1</td></tr>
    <tr><td><code>A0E</code></td><td>Baine Harbour</td><td>1</td></tr>
    <tr><td><code>A0N</code></td><td>Barachois Brook</td><td>1</td></tr>
    <tr><td><code>A0K</code></td><td>Bartletts Harbour</td><td>1</td></tr>
    <tr><td><code>A1K</code></td><td>Bauline</td><td>1</td></tr>
    <tr><td><code>A0A</code></td><td>Bay Bulls</td><td>1</td></tr>
    <tr><td><code>A0A</code></td><td>Bay De Verde</td><td>1</td></tr>
    <tr><td><code>A0E</code></td><td>Bay L'Argent</td><td>1</td></tr>
    <tr><td><code>A0A</code></td><td>Bay Roberts</td><td>1</td></tr>
    <tr><td><code>A0G</code></td><td>Baytona</td><td>1</td></tr>
    <tr><td><code>A0J</code></td><td>Beachside</td><td>1</td></tr>
    <tr><td><code>A0J</code></td><td>Beaumont</td><td>1</td></tr>
    <tr><td><code>A0A</code></td><td>Bell Island</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本省另有 428 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 452 条。
### 新斯科舍省（NS）· 29,933 个 postal code · 715 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>B3K</code></td><td>Halifax</td><td>10</td></tr>
    <tr><td><code>B2W</code></td><td>Dartmouth</td><td>8</td></tr>
    <tr><td><code>B1P</code></td><td>Sydney</td><td>6</td></tr>
    <tr><td><code>B6L</code></td><td>Salmon River</td><td>4</td></tr>
    <tr><td><code>B2V</code></td><td>Cole Harbour</td><td>3</td></tr>
    <tr><td><code>B4V</code></td><td>Pine Grove</td><td>3</td></tr>
    <tr><td><code>B2G</code></td><td>Antigonish</td><td>2</td></tr>
    <tr><td><code>B5A</code></td><td>Arcadia</td><td>2</td></tr>
    <tr><td><code>B4G</code></td><td>Beaver Bank</td><td>2</td></tr>
    <tr><td><code>B4A</code></td><td>Bedford</td><td>2</td></tr>
    <tr><td><code>B6L</code></td><td>Bible Hill</td><td>2</td></tr>
    <tr><td><code>B1X</code></td><td>Black Rock</td><td>2</td></tr>
    <tr><td><code>B5A</code></td><td>Brooklyn</td><td>2</td></tr>
    <tr><td><code>B3T</code></td><td>Brookside</td><td>2</td></tr>
    <tr><td><code>B1M</code></td><td>Caribou Marsh</td><td>2</td></tr>
    <tr><td><code>B5A</code></td><td>Carleton</td><td>2</td></tr>
    <tr><td><code>B1R</code></td><td>Coxheath</td><td>2</td></tr>
    <tr><td><code>B1M</code></td><td>Dutch Brook</td><td>2</td></tr>
    <tr><td><code>B5A</code></td><td>East Kemptville</td><td>2</td></tr>
    <tr><td><code>B2A</code></td><td>Gillis Lake</td><td>2</td></tr>
    <tr><td><code>B6L</code></td><td>Greenfield</td><td>2</td></tr>
    <tr><td><code>B4B</code></td><td>Hammonds Plains</td><td>2</td></tr>
    <tr><td><code>B5A</code></td><td>Hebron</td><td>2</td></tr>
    <tr><td><code>B3R</code></td><td>Herring Cove</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本省另有 691 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 715 条。
### 爱德华王子岛省（PE）· 4,324 个 postal code · 104 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>C1A</code></td><td>Charlottetown</td><td>4</td></tr>
    <tr><td><code>C0B</code></td><td>Central Bedeque</td><td>2</td></tr>
    <tr><td><code>C1B</code></td><td>Pownal</td><td>2</td></tr>
    <tr><td><code>C1B</code></td><td>Stratford</td><td>2</td></tr>
    <tr><td><code>C0A</code></td><td>Warren Grove</td><td>2</td></tr>
    <tr><td><code>C0B</code></td><td>Albany</td><td>1</td></tr>
    <tr><td><code>C0B</code></td><td>Alberton</td><td>1</td></tr>
    <tr><td><code>C1B</code></td><td>Alexandra</td><td>1</td></tr>
    <tr><td><code>C0A</code></td><td>Argyle Shore</td><td>1</td></tr>
    <tr><td><code>C1B</code></td><td>Auburn</td><td>1</td></tr>
    <tr><td><code>C0B</code></td><td>Bedeque</td><td>1</td></tr>
    <tr><td><code>C0A</code></td><td>Belfast</td><td>1</td></tr>
    <tr><td><code>C0A</code></td><td>Belle River</td><td>1</td></tr>
    <tr><td><code>C1B</code></td><td>Bethel</td><td>1</td></tr>
    <tr><td><code>C0B</code></td><td>Bloomfield Station</td><td>1</td></tr>
    <tr><td><code>C0A</code></td><td>Bonshaw</td><td>1</td></tr>
    <tr><td><code>C0B</code></td><td>Borden-Carleton</td><td>1</td></tr>
    <tr><td><code>C1E</code></td><td>Brackley</td><td>1</td></tr>
    <tr><td><code>C1E</code></td><td>Brackley Beach</td><td>1</td></tr>
    <tr><td><code>C0A</code></td><td>Breadalbane</td><td>1</td></tr>
    <tr><td><code>C1B</code></td><td>Bunbury</td><td>1</td></tr>
    <tr><td><code>C0A</code></td><td>Canoe Cove</td><td>1</td></tr>
    <tr><td><code>C0A</code></td><td>Cardigan</td><td>1</td></tr>
    <tr><td><code>C0A</code></td><td>Clyde River</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本省另有 80 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 104 条。
### 西北地区（NT）· 571 个 postal code · 29 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>X0E</code></td><td>Aklavik</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Behchoko</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Colville Lake</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Deline</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Enterprise</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Fort Good Hope</td><td>1</td></tr>
    <tr><td><code>X0G</code></td><td>Fort Liard</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Fort Mcpherson</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Fort Providence</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Fort Resolution</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Fort Simpson</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Fort Smith</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Gameti</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Hay River</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Inuvik</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Lutselk'E</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Nahanni Butte</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Norman Wells</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Paulatuk</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Sachs Harbour</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Trout Lake</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Tsiigehtchic</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Tuktoyaktuk</td><td>1</td></tr>
    <tr><td><code>X0E</code></td><td>Tulita</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本省另有 5 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 29 条。
### 努纳武特地区（NU）· 53 个 postal code · 27 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>X0A</code></td><td>Arctic Bay</td><td>1</td></tr>
    <tr><td><code>X0C</code></td><td>Arviat</td><td>1</td></tr>
    <tr><td><code>X0C</code></td><td>Baker Lake</td><td>1</td></tr>
    <tr><td><code>X0B</code></td><td>Bay Chimo</td><td>1</td></tr>
    <tr><td><code>X0B</code></td><td>Cambridge Bay</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Cape Dorset</td><td>1</td></tr>
    <tr><td><code>X0C</code></td><td>Chesterfield Inlet</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Clyde River</td><td>1</td></tr>
    <tr><td><code>X0C</code></td><td>Coral Harbour</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Eureka</td><td>1</td></tr>
    <tr><td><code>X0B</code></td><td>Gjoa Haven</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Grise Fiord</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Hall Beach</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Igloolik</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Iqaluit</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Kimmirut</td><td>1</td></tr>
    <tr><td><code>X0B</code></td><td>Kugaaruk</td><td>1</td></tr>
    <tr><td><code>X0B</code></td><td>Kugluktuk</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Pangnirtung</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Pond Inlet</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Qikiqtarjuaq</td><td>1</td></tr>
    <tr><td><code>X0C</code></td><td>Rankin Inlet</td><td>1</td></tr>
    <tr><td><code>X0C</code></td><td>Repulse Bay</td><td>1</td></tr>
    <tr><td><code>X0A</code></td><td>Resolute</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本省另有 3 个地名未列出。互动地图支持按城市名、FSA 或 6 位 postal code 搜索全部 27 条。
### 育空地区（YT）· 1,055 个 postal code · 18 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 FSA</th><th>城市 / 地名</th><th>FSA 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>Y0B</code></td><td>Beaver Creek</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Burwash Landing</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Carcross</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Carmacks</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Dawson</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Destruction Bay</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Elsa</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Faro</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Haines Junction</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Marsh Lake</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Mayo</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Old Crow</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Pelly Crossing</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Ross River</td><td>1</td></tr>
    <tr><td><code>Y0B</code></td><td>Tagish</td><td>1</td></tr>
    <tr><td><code>Y0A</code></td><td>Teslin</td><td>1</td></tr>
    <tr><td><code>Y0A</code></td><td>Watson Lake</td><td>1</td></tr>
    <tr><td><code>Y1A</code></td><td>Whitehorse</td><td>1</td></tr>
  </tbody>
</table>
</div>

## 常见问题 FAQ

<details>
<summary>Q: FSA 是行政区代码吗？</summary>

不是。FSA（Forward Sortation Area）是 Canada Post 的分拣区，前 3 位由字母-数字-字母组成。多数 FSA 落在一个省内，少数跨省。省代码（AB、BC、ON 等）才是行政区划代码，两者不能互换。

</details>

<details>
<summary>Q: postal code 里为什么没有字母 O 和 I？</summary>

为了避免与数字 0、1 混淆，Canada Post 不使用 D、F、I、O、Q、U 六个字母。所以你看到的 postal code 只有 20 个可用字母，格式永远是一个字母接一个数字。

</details>

<details>
<summary>Q: 加拿大和英国的邮编都是字母混排，怎么区分？</summary>

看长度和格式。加拿大是 6 位，3+3 空格，字母数字交替（A1A 1A1）；英国是 5—7 位，外向码 2—4 位、内向码 3 位（SW1A 1AA）。两国的校验正则不同，电商表单必须先选国家再校验。

</details>

<details>
<summary>Q: 能用 FSA 首位字母直接判断省份吗？</summary>

大多数情况可以，但有例外。`X` 同时覆盖西北地区与努纳武特，`G/H/J` 都属魁北克，`K/L/M/N/P` 都属安大略。要做精确统计请用完整的 FSA → 省对照表，不要只按首字母硬切。

</details>

<details>
<summary>Q: postal code 能定位到门牌吗？</summary>

FSA 只能到片区；完整 6 位 postal code 可到街区或楼栋。本数据集给的是每个 postal code 的代表点，北部地区记录稀疏。要做门级地址匹配请用 Canada Post 的官方地址库。

</details>

<details>
<summary>Q: 这份数据是哪一年的？</summary>

快照为 2026-12-07，源自 GeoNames CA_full（CC BY 4.0），共 899,779 个唯一 postal code。postal code 会随新城区与投递路线调整，正式寄件与地址校验请以 [Canada Post 官方查询](https://www.canadapost-postescanada.ca/cpc/en/tools/find-a-postal-code.page) 为准。

</details>

## 七、数据来源与核对

- 数据：GeoNames CA_full（CC BY 4.0），900676 行 postal code 记录，去重后 899,779 个唯一 6 位码；快照存于 `_g/_ca_full.csv.zip`。
- 口径：按 `admin1code` 聚合成 13 个省与地区；按 postal code 前 3 位聚合成 1,665 个 FSA；城市按 `place` 字段去重；代表 FSA 取省府城市内 postal code 数最多的 FSA。
- 边界：互动地图用站内 `can-regions` 的 13 省与地区 WGS84 边界。源数据里魁北克的 `iso` 写成 `CA-NA`，构建时纠正为 `QC`。
- 分组为编辑分组，非官方统计口径。快照不等于实时数据。寄件、报税、地址校验以 Canada Post 官网为准。

## 八、延伸阅读

- [加拿大邮政编码互动地图](/maps/ca-postal-codes)：13 个省与地区按四大分区着色，输入 6 位 postal code、FSA 或城市名即可定位，点开一个省看它的 FSA 与主要城市。
- [德国邮政编码表](/learn/de-postal-codes)：5 位纯数字 PLZ，按州、两位邮政区、城市查询。
- [英国邮政编码表](/learn/uk-postcodes)：外向码与内向码的写法，按邮政区查询。
- [美国邮政编码表](/learn/us-zip-codes)：5 位 ZIP Code 与 ZIP+4，按州、城市、前三位号段汇总。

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
