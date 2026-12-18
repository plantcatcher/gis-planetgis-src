---
slug: gauss-kruger-zone-table
title: 高斯-克吕格 3° 带 / 6° 带带号与中央经线对照表（含各省所在带）
summary: 我国高斯-克吕格投影 6° 带 13–23 带、3° 带 25–45 带的经度范围与中央经线全表，附由经度求带号、由带号求中央经线的公式与例题，并按 34 个省级行政区列出覆盖的带号、省会所在带及对应的 CGCS2000 EPSG 代码。
date: 2026-11-15
category: 地理基础
subject: 地理信息技术
tags: 高斯-克吕格投影, 3度带, 6度带, 中央经线, 带号, CGCS2000, 测绘, GIS
tableSearch: true
tableSearchPlaceholder: 输入带号、中央经线或省份，如 39 / 117°E / 北京
---

> 本页给出我国范围内（约 73°E–135°E）高斯-克吕格投影 **6° 带 13–23 带、3° 带 25–45 带**的经度范围与中央经线，并按省列出覆盖的带号和省会所在带。顶部搜索框可搜省份、带号或经度，如 `浙江`、`39`、`117°`。

## 一、为什么要分带

高斯-克吕格投影离中央经线越远，长度变形越大。为了把变形控制在允许范围内，就把地球按经度切成一条条窄带，**每条带用自己的中央经线单独投影**。

- **6° 分带**：从 0° 经线起每 6° 一带，全球 60 带。主要用于 1:2.5 万–1:50 万的中小比例尺地形图。
- **3° 分带**：从 1.5°E 起每 3° 一带，全球 120 带。变形更小，用于 1:1 万及更大比例尺测图、城市测量和规划成果，**国内项目最常用**。

## 二、带号和中央经线怎么算

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th></th><th>6° 带</th><th>3° 带</th></tr>
  </thead>
  <tbody>
    <tr><td>由经度 L 求带号 n</td><td>n = ⌊L / 6⌋ + 1</td><td>n = ⌊(L + 1.5) / 3⌋，也就是 L / 3 四舍五入</td></tr>
    <tr><td>由带号 n 求中央经线 L₀</td><td>L₀ = 6n − 3</td><td>L₀ = 3n</td></tr>
    <tr><td>中国范围内的带号</td><td>13–23</td><td>25–45</td></tr>
  </tbody>
</table>
</div>

举例：杭州约 120.2°E，6° 带 n = ⌊120.2 / 6⌋ + 1 = 21，中央经线 123°E；3° 带 n = ⌊121.7 / 3⌋ = 40，中央经线 120°E。

小技巧：国内 6° 带号和 3° 带号不会重叠（13–23 和 25–45），拿到一个带号就能直接判断是哪种分带。

## 三、6° 带对照表（13–23 带）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>带号</th><th>经度范围</th><th>中央经线</th></tr>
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

## 四、3° 带对照表（25–45 带）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>带号</th><th>经度范围</th><th>中央经线</th></tr>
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

## 五、各省覆盖的带号

经度范围按省级行政区边界计算。一个省往往跨好几个带，具体项目用哪个带，以当地测绘或自然资源主管部门的规定为准（很多城市还有自己的地方独立坐标系）。

<div data-lazy-table="0"></div>

## 六、省会所在带与 CGCS2000 EPSG

<div data-lazy-table="1"></div>

完整的 EPSG 代码（含西安 80、北京 54）见[中国常用坐标系 EPSG 代码速查](/learn/china-epsg-codes)。

## 常见问题 FAQ

<details>
<summary>Q: 3° 带和 6° 带的中央经线有什么关系？</summary>

3° 带的中央经线是 3 的倍数，6° 带的中央经线是 6n − 3（如 75°、81°、87°……）。6° 带的中央经线一定也是某个 3° 带的中央经线，但 3° 带的中央经线只有一半是 6° 带的中央经线。

</details>

<details>
<summary>Q: 一个市跨了两个 3° 带，用哪个？</summary>

一般选覆盖面积最大、或主城区所在的那个带，整个项目统一用同一个中央经线，避免拼接时出现接缝。很多城市的测绘主管部门对此有明确规定，以当地规定为准。

</details>

<details>
<summary>Q: 坐标横坐标前两位是 39，代表什么？</summary>

代表 3° 带第 39 带，中央经线 117°E（39 × 3）。这是「带号版」坐标，对应 CGCS2000 的 EPSG:4527。

</details>

<details>
<summary>Q: 为什么我算出来的带号和别人说的不一样？</summary>

先确认是 3° 带还是 6° 带。另外有些地方采用 1.5° 带或任意中央经线的地方独立坐标系，这些不在标准分带里。

</details>

## 七、数据来源

- 分带规则：我国测绘通用的高斯-克吕格 6° / 3° 分带方案；带号、中央经线与 EPSG 代码均经 PROJ 9.3.0 数据库校验。
- 各省经度范围：按省级行政区划边界（阿里云 DataV 公开 GeoJSON）计算，保留 1 位小数，仅供选带参考，不作为权威界线。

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
- [用地用海分类代码表](/learn/land-sea-use-classification-codes)
- [河流国标码](/learn/china-river-codes)
