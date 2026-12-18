---
slug: iso-3166-country-codes
title: 世界国家和地区代码表（ISO 3166-1）：二字母、三字母、数字代码中英文对照
summary: ISO 3166-1 全部 249 个国家和地区代码的中英文对照表，含二字母（CN）、三字母（CHN）、数字（156）三种代码与联合国 M49 地理分区，按大洲分组并可即时检索；说明三种代码的用途、与奥运会和国际足联代码的区别，以及在 GIS 数据挂接、GADM 文件命名中的用法。
date: 2026-11-15
category: 地理基础
subject: 人文地理
tags: ISO 3166, 国家代码, 国家和地区代码, GB/T 2659, 三字母代码, GADM, GIS数据
tableSearch: true
tableSearchPlaceholder: 输入二 / 三字母码、数字码或国家名，如 JPN / 392 / 日本
---

> 本页收录 ISO 3166-1 全部 **249 个**国家和地区代码（二字母、三字母、数字三种），配中英文名称和联合国 M49 地理分区，按大洲分组。顶部搜索框可直接输入 `JPN`、`392`、`日本` 或 `Japan` 查询。

## 一、ISO 3166-1 是什么

ISO 3166-1 是国际标准化组织（ISO）发布的**国家和地区代码标准**，我国的等同标准是 **GB/T 2659.1《世界各国和地区及其行政区划名称代码 第 1 部分：国家和地区代码》**。它为每个国家和地区规定了三种代码：

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>形式</th><th>常见用途</th></tr>
  </thead>
  <tbody>
    <tr><td>alpha-2 二字母</td><td><code>CN</code></td><td>国家顶级域名（.cn）、语言区域标识（zh-CN）、IP 地理库、银行 SWIFT 代码第 5–6 位</td></tr>
    <tr><td>alpha-3 三字母</td><td><code>CHN</code></td><td>护照机读区、联合国统计、GIS 数据（GADM、Natural Earth 的 ISO_A3 字段）</td></tr>
    <tr><td>numeric 数字</td><td><code>156</code></td><td>与联合国 M49 统计代码一致，不依赖拉丁字母，适合跨语言系统</td></tr>
  </tbody>
</table>
</div>

## 二、几个容易搞混的例子

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>二字母</th><th>三字母</th><th>数字</th><th>国家</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CN</code></td><td><code>CHN</code></td><td><code>156</code></td><td>中国</td><td>域名 .cn、护照国籍 CHN、GADM 文件名 gadm41_CHN</td></tr>
    <tr><td><code>US</code></td><td><code>USA</code></td><td><code>840</code></td><td>美国</td><td>域名 .us，IP 地理库国家字段 US</td></tr>
    <tr><td><code>JP</code></td><td><code>JPN</code></td><td><code>392</code></td><td>日本</td><td>奥运会代码也是 JPN，但不总是和 ISO 一致</td></tr>
    <tr><td><code>GB</code></td><td><code>GBR</code></td><td><code>826</code></td><td>英国</td><td>注意域名用 .uk，不是 .gb</td></tr>
    <tr><td><code>DE</code></td><td><code>DEU</code></td><td><code>276</code></td><td>德国</td><td>奥运会 / 国际足联代码是 GER，不是 DEU</td></tr>
  </tbody>
</table>
</div>

奥运会代码（IOC）、国际足联代码（FIFA）、国际车辆识别代码（如德国车尾的 D）**都不是 ISO 3166**，做数据匹配时不要混用。

## 三、在 GIS 里怎么用

- **挂接统计数据**：世界银行、联合国等机构的国别数据几乎都带 ISO alpha-3 字段，用它挂接世界行政区划矢量，比用国家名称匹配可靠得多（名称有简称、旧称、各种拼写）。
- **GADM 数据**：GADM 的文件按 alpha-3 命名（如 `gadm41_JPN_1.shp`）。下表里带「GADM 数据」链接的国家，本站已整理了可直接下载的行政区划矢量。
- **Natural Earth**：注意部分要素的 `ISO_A3` 字段为 `-99`（如争议地区），此时可改用 `ADM0_A3` 字段。

## 四、国家和地区代码全表（按大洲）

### 亚洲（51 个）

<div data-lazy-table="0"></div>

### 欧洲（51 个）

<div data-lazy-table="1"></div>

### 非洲（60 个）

<div data-lazy-table="2"></div>

### 美洲（57 个）

<div data-lazy-table="3"></div>

### 大洋洲（29 个）

<div data-lazy-table="4"></div>

### 其他（1 个）

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>二字母</th><th>三字母</th><th>数字</th><th>中文名称</th><th>英文名称（ISO）</th><th>分区（UN M49）</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AQ</code></td><td><code>ATA</code></td><td><code>010</code></td><td>南极洲</td><td>Antarctica</td><td>—</td></tr>
  </tbody>
</table>
</div>

## 常见问题 FAQ

<details>
<summary>Q: 中国的 ISO 代码是什么？</summary>

二字母 `CN`，三字母 `CHN`，数字 `156`。中国香港、中国澳门、中国台湾在 ISO 3166-1 中另有代码（HK / HKG / 344、MO / MAC / 446、TW / TWN / 158），本页中文名称按我国规范写法列出。

</details>

<details>
<summary>Q: ISO 3166-1 一共有多少个代码？</summary>

目前 ISO 3166-1 共有 249 个正式分配的代码，其中既包括主权国家，也包括依附领土和特殊地区（如南极洲 AQ）。所以这个数字比联合国会员国（193 个）多。

</details>

<details>
<summary>Q: ISO 3166-2 又是什么？</summary>

ISO 3166-2 是各国**一级行政区**的代码，格式为「国家二字母-区划代码」，例如 `CN-GD` 广东省、`JP-13` 东京都、`US-CA` 加利福尼亚州。

</details>

<details>
<summary>Q: 为什么英国的代码是 GB，域名却是 .uk？</summary>

英国的 ISO 代码是 GB / GBR，但互联网早期已经启用了 .uk，后来一直沿用，所以域名是唯一的例外。

</details>

<details>
<summary>Q: 国家改名后代码会变吗？</summary>

名称变化不一定改代码。例如土耳其英文名改为 Türkiye、斯威士兰改为 Eswatini，代码仍是 TR / TUR、SZ / SWZ。只有国家分立、合并等情况才会新增或撤销代码。

</details>

## 五、数据来源

- 代码与分区：ISO 3166-1 及联合国统计司 M49 标准，整理自开源数据集 [lukes/ISO-3166-Countries-with-Regional-Codes](https://github.com/lukes/ISO-3166-Countries-with-Regional-Codes)；
- 中文名称：Unicode CLDR 简体中文区域名称，并按我国规范对中国台湾、中国香港、中国澳门等名称做了调整；正式文件中的中文名称请以 GB/T 2659.1 和外交部公布的国家和地区名称为准。
- 相关资料：[GADM 世界各国行政区划矢量数据](/downloads)（在资料下载中搜索「GADM」）。

## 地理编码速查系列

- [行政区划代码全表](/learn/china-admin-division-codes)
- [身份证前六位地区码对照](/learn/id-card-region-codes)
- [34 个省级行政区一览](/learn/china-provinces-overview)
- [全国车牌代码对照表](/learn/china-license-plate-codes)
- [全国电话区号表](/learn/china-telephone-area-codes)
- [全球手机国家区号表](/learn/world-phone-country-codes)
- [全国邮政编码表](/learn/china-postal-codes)
- [日本邮政编码表](/learn/japan-postal-codes)
- [全国机场三字码 / 四字码](/learn/china-airport-codes)
- [中国常用坐标系 EPSG 代码](/learn/china-epsg-codes)
- [高斯-克吕格分带带号对照](/learn/gauss-kruger-zone-table)
- [用地用海分类代码表](/learn/land-sea-use-classification-codes)
- [河流国标码](/learn/china-river-codes)
