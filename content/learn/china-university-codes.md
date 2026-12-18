---
slug: china-university-codes
title: 全国高校院校代码查询（2919 所，2025 教育部名单）：5 位院校码全表
summary: 全国 2919 所普通高等学校（本科 1365、专科 1554）的 5 位院校代码全表，依据教育部 2025 年 6 月 20 日名单整理，可按院校码、校名或城市即时检索。讲清 10 位学校标识码的类别码、省码、顺序码规则，5 位院校码与高考 4 位招生代码的区别，以及各省高校数量统计。
date: 2026-12-15
updated: 2026-12-15
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-15-learn-university-codes-cover.jpg
category: 地理基础
subject: 人文地理
tags: 院校代码, 高校代码, 学校代码, 五位院校码, 大学代码, 高考志愿, 教育部, 普通高等学校
tableSearch: true
tableSearchPlaceholder: 输入院校码 / 校名 / 城市，如 10001 / 北京大学 / 武汉
---

> 数据更新：**2026-12-15**。依据教育部 **《全国普通高等学校名单（截至 2025 年 6 月 20 日）》**，收录全国 **2919 所普通高等学校**（本科 1365、专科 1554，其中民办 829）。搜索框可输入 5 位院校码（如 `10001`）、校名（如 `北京大学`）或城市（如 `武汉`）即时筛选。
>
> 🗺️ 同一份名单的地图版：→ [全国高校院校代码互动地图](/maps/china-university-codes)，点城市看它的全部高校和院校码，青色圈本科多、紫色圈专科多。

## 一、什么是院校代码

每所大学都有两个常被混淆的「代码」：

- **院校代码（5 位）**：教育部给每所高校的五位数编号，如北京大学 `10001`、清华大学 `10003`。全国唯一、长期不变，用于学籍、学历、招生统计。本文收录的就是这套。
- **招生代码（通常 4 位）**：高考填志愿时各省考试院另编的代码，**每个省都不一样**。同一所北京大学，在 A 省可能是 `0001`，在 B 省可能是 `0315`。填志愿请以本省考试院当年公布的《招生计划》为准。

一句话记：**院校码认学校，招生码认省份。**

## 二、10 位学校标识码怎么读

5 位院校码其实是教育部 **10 位学校标识码** 的一部分。按照教育部教育管理信息中心的代码规则，10 位标识码分三层：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>位次</th><th>含义</th><th>取值</th><th>示例（北京大学 4111010001）</th></tr>
  </thead>
  <tbody>
    <tr><td>第 1–2 位</td><td>学校类别码</td><td>41 普通高校 / 42 成人高校 / 36 中职</td><td><code>41</code> 普通高等学校</td></tr>
    <tr><td>第 3–4 位</td><td>学校所在省码</td><td>与 GB/T 2260 行政区划前两位一致，11 北京、31 上海、44 广东…</td><td><code>11</code> 北京市</td></tr>
    <tr><td>第 5–10 位</td><td>6 位顺序码</td><td>高等教育学校为「0 + 原 5 位院校码」</td><td><code>010001</code> → 院校码 <code>10001</code></td></tr>
  </tbody>
</table>
</div>

所以 **`4111010001` 的后五位 `10001` 就是北京大学的院校码**。这套规则对绝大多数高校成立：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>学校</th><th>10 位学校标识码</th><th>5 位院校码</th></tr>
  </thead>
  <tbody>
    <tr><td>北京大学</td><td><code>4111010001</code></td><td><code>10001</code></td></tr>
    <tr><td>清华大学</td><td><code>4111010003</code></td><td><code>10003</code></td></tr>
    <tr><td>上海交通大学</td><td><code>4131010248</code></td><td><code>10248</code></td></tr>
    <tr><td>复旦大学</td><td><code>4131010246</code></td><td><code>10246</code></td></tr>
  </tbody>
</table>
</div>

几个例子帮你验证：`4403…` 开头是广东的高校，`1101…` 是北京，`3101…` 是上海。第 5 位固定是 `0`，这是高等教育顺序码的专门规定。

## 三、为什么有少数学校不是 41 开头

名单主体是 `41` 开头的普通高校，但有 21 所学校保留了别的类别码——这是学校沿革留下的历史痕迹：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>类别码</th><th>含义</th><th>所数</th><th>举例</th></tr>
  </thead>
  <tbody>
    <tr><td>41</td><td>普通高等学校</td><td>2898</td><td>名单主体，绝大多数高校</td></tr>
    <tr><td>42</td><td>成人高等学校（保留原码）</td><td>15</td><td>如河北环境工程学院 4213…</td></tr>
    <tr><td>36</td><td>中等职业学校（保留原码）</td><td>6</td><td>如长春师范高等专科学校 3622…</td></tr>
  </tbody>
</table>
</div>

院校码取的是**后 5 位**，与类别码无关。所以看到 `4213051721`（河北环境工程学院）不用奇怪，它的院校码就是后五位 `51721`。

## 四、各省高校数量

全国 **31 个省级行政区**（不含港澳台，教育部名单口径）共 2919 所普通高校。河南、江苏、山东、广东四省最多，均超过 165 所；西藏、青海、宁夏最少。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>省级行政区</th><th>高校总数</th><th>本科</th><th>专科</th><th>民办</th></tr>
  </thead>
  <tbody>
    <tr><td>河南省</td><td>178</td><td>62</td><td>116</td><td>60</td></tr>
    <tr><td>江苏省</td><td>175</td><td>82</td><td>93</td><td>46</td></tr>
    <tr><td>山东省</td><td>167</td><td>72</td><td>95</td><td>50</td></tr>
    <tr><td>广东省</td><td>166</td><td>77</td><td>89</td><td>52</td></tr>
    <tr><td>湖南省</td><td>147</td><td>54</td><td>93</td><td>42</td></tr>
    <tr><td>四川省</td><td>140</td><td>54</td><td>86</td><td>55</td></tr>
    <tr><td>湖北省</td><td>134</td><td>70</td><td>64</td><td>45</td></tr>
    <tr><td>河北省</td><td>131</td><td>63</td><td>68</td><td>40</td></tr>
    <tr><td>安徽省</td><td>126</td><td>50</td><td>76</td><td>34</td></tr>
    <tr><td>江西省</td><td>117</td><td>49</td><td>68</td><td>36</td></tr>
    <tr><td>辽宁省</td><td>114</td><td>64</td><td>50</td><td>31</td></tr>
    <tr><td>浙江省</td><td>111</td><td>65</td><td>46</td><td>32</td></tr>
    <tr><td>陕西省</td><td>98</td><td>61</td><td>37</td><td>33</td></tr>
    <tr><td>北京市</td><td>93</td><td>70</td><td>23</td><td>16</td></tr>
    <tr><td>云南省</td><td>92</td><td>35</td><td>57</td><td>22</td></tr>
    <tr><td>福建省</td><td>90</td><td>41</td><td>49</td><td>37</td></tr>
    <tr><td>广西壮族自治区</td><td>89</td><td>41</td><td>48</td><td>27</td></tr>
    <tr><td>山西省</td><td>82</td><td>36</td><td>46</td><td>12</td></tr>
    <tr><td>黑龙江省</td><td>80</td><td>40</td><td>40</td><td>20</td></tr>
    <tr><td>贵州省</td><td>80</td><td>32</td><td>48</td><td>16</td></tr>
    <tr><td>重庆市</td><td>75</td><td>29</td><td>46</td><td>32</td></tr>
    <tr><td>上海市</td><td>69</td><td>40</td><td>29</td><td>19</td></tr>
    <tr><td>吉林省</td><td>68</td><td>40</td><td>28</td><td>21</td></tr>
    <tr><td>新疆维吾尔自治区</td><td>67</td><td>26</td><td>41</td><td>7</td></tr>
    <tr><td>天津市</td><td>56</td><td>31</td><td>25</td><td>12</td></tr>
    <tr><td>内蒙古自治区</td><td>54</td><td>21</td><td>33</td><td>10</td></tr>
    <tr><td>甘肃省</td><td>49</td><td>28</td><td>21</td><td>6</td></tr>
    <tr><td>海南省</td><td>28</td><td>11</td><td>17</td><td>11</td></tr>
    <tr><td>宁夏回族自治区</td><td>22</td><td>10</td><td>12</td><td>4</td></tr>
    <tr><td>青海省</td><td>13</td><td>6</td><td>7</td><td>1</td></tr>
    <tr><td>西藏自治区</td><td>8</td><td>5</td><td>3</td><td>0</td></tr>
  </tbody>
</table>
</div>

民办高校合计 829 所，约占全部普通高校的四分之一。想看高校分布与地形、城市群的关系，打开[互动地图](/maps/china-university-codes)更直观。

## 五、全国 2919 所普通高校院校代码全表

按教育部名单顺序排列。院校代码为 5 位，学校标识码为教育部公布的 10 位原码，两者都可直接搜索。

<div data-lazy-table="0"></div>

## 常见问题 FAQ

<details>
<summary>Q: 院校代码和高考填志愿的代码是一回事吗？</summary>

**不是。** 本文收录的 5 位院校代码是教育部学校标识码的后五位，全国唯一、长期不变，用于学籍、学历与统计；高考填志愿用的是各省考试院另编的招生代码，通常 4 位，且**每个省不同**。同一所大学在不同省的招生代码不一样，填报时务必以本省考试院当年公布的《招生计划》为准。

</details>

<details>
<summary>Q: 为什么叫「院校代码」而不是「学校代码」？</summary>

教育部术语里两者都有使用：学校标识码是 10 位完整编号，其高等教育顺序码里的「原五位学校编码」就是民间通行的院校代码。本文沿用招生和查询场景里最常用的「院校代码」称呼，指这 5 位数字。

</details>

<details>
<summary>Q: 5 位院校码会变吗？</summary>

原则上稳定。学校升格（专科升本科）、合并、更名时主管部门会重新赋码，历史上有个别学校换过院校码。填志愿、查学历请以当年官方发布为准。

</details>

<details>
<summary>Q: 为什么查不到港澳台的大学？</summary>

教育部这份《全国普通高等学校名单》的口径不含港澳台地区高校，本表保持一致。港澳台高校有各自的主管部门与编码体系，不属于这套 5 位院校码。

</details>

<details>
<summary>Q: 成人高等学校为什么不在表里？</summary>

教育部同期公布的成人高等学校有 248 所，使用 42 开头的学校标识码，与 2919 所普通高校分属两张名单。本表按「普通高等学校」口径收录，不含成人高校；普通高校名单里少数保留 42、36 类别码的学校是历史沿革结果，仍在本表内。

</details>

## 数据来源

- 名单：[教育部《全国普通高等学校名单（截至 2025 年 6 月 20 日）》](http://www.moe.gov.cn/)（以教育部官网及各省教育行政部门转发版本为准）。全国高等学校共 3167 所，其中普通高校 2919 所（本科 1365、专科 1554）、成人高校 248 所；本表收录 2919 所普通高校。
- 编码规则：教育部教育管理信息中心《2025 年学校（机构）代码管理信息系统使用手册》——10 位学校标识码 = 2 位类别码 + 2 位省码 + 6 位顺序码，高等教育顺序码为「0 + 原五位院校码」。
- 地图版：[全国高校院校代码互动地图](/maps/china-university-codes)。相关阅读：[2026 年 QS 世界大学排名](/learn/qs-world-rankings-2026)、[各国 QS 上榜大学数量](/learn/qs-universities-by-country-2027)。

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
