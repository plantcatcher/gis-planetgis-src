---
slug: gauss-kruger-zone-table
title: "Gauss-Kruger 3° / 6° Zone Numbers and Central Meridians: Full Lookup Table with the Zones of Every Chinese Province"
summary: The complete table of longitude ranges and central meridians for China's Gauss-Kruger 6-degree zones 13–23 and 3-degree zones 25–45, with formulas and worked examples for deriving the zone number from a longitude and the central meridian from a zone number — plus, for each of the 34 province-level divisions, the zones it spans, the zone of its capital, and the matching CGCS2000 EPSG codes.
date: 2026-11-15
category: Geography Basics
subject: Geoinformation Technology
tags: Gauss-Kruger projection, 3-degree zones, 6-degree zones, central meridian, zone number, CGCS2000, surveying, GIS
tableSearch: true
tableSearchPlaceholder: Enter a zone, central meridian or province, e.g. 39 / 117°E / Beijing
---

> This page gives the longitude ranges and central meridians of the Gauss-Kruger **6-degree zones 13–23 and 3-degree zones 25–45** within China (roughly 73°E–135°E), plus the zones covering each province and the zone of its capital. The search box at the top accepts a province, zone number or longitude, such as `Zhejiang`, `39` or `117°`.

## 1. Why Zones at All?

In the Gauss-Kruger projection, length distortion grows with distance from the central meridian. To keep distortion within acceptable limits, the Earth is sliced by longitude into narrow strips, **each projected on its own central meridian**.

- **6-degree zoning**: strips 6° wide starting from the 0° meridian, 60 zones for the globe. Used mainly for small- and medium-scale topographic maps from 1:25,000 to 1:500,000.
- **3-degree zoning**: strips 3° wide starting from 1.5°E, 120 zones for the globe. Distortion is smaller; used for mapping at 1:10,000 and larger, urban surveying and planning output — **the most common scheme in Chinese projects**.

## 2. How to Compute the Zone Number and Central Meridian

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th></th><th>6° zone</th><th>3° zone</th></tr>
  </thead>
  <tbody>
    <tr><td>Zone number n from longitude L</td><td>n = ⌊L / 6⌋ + 1</td><td>n = ⌊(L + 1.5) / 3⌋ — equivalently, L / 3 rounded to the nearest integer</td></tr>
    <tr><td>Central meridian L₀ from zone n</td><td>L₀ = 6n − 3</td><td>L₀ = 3n</td></tr>
    <tr><td>Zone numbers within China</td><td>13–23</td><td>25–45</td></tr>
  </tbody>
</table>
</div>

Example: Hangzhou is at about 120.2°E. For 6° zones, n = ⌊120.2 / 6⌋ + 1 = 21, central meridian 123°E. For 3° zones, n = ⌊121.7 / 3⌋ = 40, central meridian 120°E.

Handy trick: within China the 6° and 3° zone numbers never overlap (13–23 vs 25–45), so a zone number alone tells you which zoning scheme is in use.

## 3. 6° Zone Lookup Table (Zones 13–23)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Zone</th><th>Longitude range</th><th>Central meridian</th></tr>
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

## 4. 3° Zone Lookup Table (Zones 25–45)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Zone</th><th>Longitude range</th><th>Central meridian</th></tr>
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

## 5. The Zones Each Province Spans

Longitude ranges are computed from province-level administrative boundaries. A province often straddles several zones; which one a given project should use is governed by the local surveying or natural-resources authority (many cities also run their own local independent coordinate systems).

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Province-level division</th><th>Longitude range</th><th>6° zones spanned (central meridian)</th><th>3° zones spanned (central meridian)</th></tr>
  </thead>
  <tbody>
    <tr><td>Beijing</td><td>115.4°–117.5°E</td><td>20 (117°)</td><td>38 (114°), 39 (117°)</td></tr>
    <tr><td>Tianjin</td><td>116.7°–118.1°E</td><td>20 (117°)</td><td>39 (117°)</td></tr>
    <tr><td>Hebei</td><td>113.5°–119.9°E</td><td>19 (111°), 20 (117°)</td><td>38 (114°), 39 (117°), 40 (120°)</td></tr>
    <tr><td>Shanxi</td><td>110.2°–114.6°E</td><td>19 (111°), 20 (117°)</td><td>37 (111°), 38 (114°)</td></tr>
    <tr><td>Inner Mongolia</td><td>97.2°–126.1°E</td><td>17 (99°), 18 (105°), 19 (111°), 20 (117°), 21 (123°), 22 (129°)</td><td>32 (96°), 33 (99°), 34 (102°), 35 (105°), 36 (108°), 37 (111°), 38 (114°), 39 (117°), 40 (120°), 41 (123°), 42 (126°)</td></tr>
    <tr><td>Liaoning</td><td>118.8°–125.8°E</td><td>20 (117°), 21 (123°)</td><td>40 (120°), 41 (123°), 42 (126°)</td></tr>
    <tr><td>Jilin</td><td>121.6°–131.3°E</td><td>21 (123°), 22 (129°)</td><td>41 (123°), 42 (126°), 43 (129°), 44 (132°)</td></tr>
    <tr><td>Heilongjiang</td><td>121.2°–135.1°E</td><td>21 (123°), 22 (129°), 23 (135°)</td><td>40 (120°), 41 (123°), 42 (126°), 43 (129°), 44 (132°), 45 (135°)</td></tr>
    <tr><td>Shanghai</td><td>120.9°–122.1°E</td><td>21 (123°)</td><td>40 (120°), 41 (123°)</td></tr>
    <tr><td>Jiangsu</td><td>116.4°–122.0°E</td><td>20 (117°), 21 (123°)</td><td>39 (117°), 40 (120°), 41 (123°)</td></tr>
    <tr><td>Zhejiang</td><td>118.0°–122.8°E</td><td>20 (117°), 21 (123°)</td><td>39 (117°), 40 (120°), 41 (123°)</td></tr>
    <tr><td>Anhui</td><td>114.9°–119.6°E</td><td>20 (117°)</td><td>38 (114°), 39 (117°), 40 (120°)</td></tr>
    <tr><td>Fujian</td><td>115.9°–120.5°E</td><td>20 (117°), 21 (123°)</td><td>39 (117°), 40 (120°)</td></tr>
    <tr><td>Jiangxi</td><td>113.6°–118.5°E</td><td>19 (111°), 20 (117°)</td><td>38 (114°), 39 (117°)</td></tr>
    <tr><td>Shandong</td><td>114.8°–122.7°E</td><td>20 (117°), 21 (123°)</td><td>38 (114°), 39 (117°), 40 (120°), 41 (123°)</td></tr>
    <tr><td>Henan</td><td>110.4°–116.6°E</td><td>19 (111°), 20 (117°)</td><td>37 (111°), 38 (114°), 39 (117°)</td></tr>
    <tr><td>Hubei</td><td>108.4°–116.1°E</td><td>19 (111°), 20 (117°)</td><td>36 (108°), 37 (111°), 38 (114°), 39 (117°)</td></tr>
    <tr><td>Hunan</td><td>108.8°–114.3°E</td><td>19 (111°), 20 (117°)</td><td>36 (108°), 37 (111°), 38 (114°)</td></tr>
    <tr><td>Guangdong</td><td>109.7°–117.2°E</td><td>19 (111°), 20 (117°)</td><td>37 (111°), 38 (114°), 39 (117°)</td></tr>
    <tr><td>Guangxi</td><td>104.5°–112.1°E</td><td>18 (105°), 19 (111°)</td><td>35 (105°), 36 (108°), 37 (111°)</td></tr>
    <tr><td>Hainan</td><td>108.6°–117.8°E (including the South China Sea islands; Hainan island itself 108.6°–111.1°E)</td><td>19 (111°), 20 (117°)</td><td>36 (108°), 37 (111°), 38 (114°), 39 (117°)</td></tr>
    <tr><td>Chongqing</td><td>105.3°–110.2°E</td><td>18 (105°), 19 (111°)</td><td>35 (105°), 36 (108°), 37 (111°)</td></tr>
    <tr><td>Sichuan</td><td>97.3°–108.5°E</td><td>17 (99°), 18 (105°), 19 (111°)</td><td>32 (96°), 33 (99°), 34 (102°), 35 (105°), 36 (108°)</td></tr>
    <tr><td>Guizhou</td><td>103.6°–109.6°E</td><td>18 (105°), 19 (111°)</td><td>35 (105°), 36 (108°), 37 (111°)</td></tr>
    <tr><td>Yunnan</td><td>97.5°–106.2°E</td><td>17 (99°), 18 (105°)</td><td>33 (99°), 34 (102°), 35 (105°)</td></tr>
    <tr><td>Tibet</td><td>78.4°–99.1°E</td><td>14 (81°), 15 (87°), 16 (93°), 17 (99°)</td><td>26 (78°), 27 (81°), 28 (84°), 29 (87°), 30 (90°), 31 (93°), 32 (96°), 33 (99°)</td></tr>
    <tr><td>Shaanxi</td><td>105.5°–111.2°E</td><td>18 (105°), 19 (111°)</td><td>35 (105°), 36 (108°), 37 (111°)</td></tr>
    <tr><td>Gansu</td><td>92.3°–108.7°E</td><td>16 (93°), 17 (99°), 18 (105°), 19 (111°)</td><td>31 (93°), 32 (96°), 33 (99°), 34 (102°), 35 (105°), 36 (108°)</td></tr>
    <tr><td>Qinghai</td><td>89.4°–103.1°E</td><td>15 (87°), 16 (93°), 17 (99°), 18 (105°)</td><td>30 (90°), 31 (93°), 32 (96°), 33 (99°), 34 (102°)</td></tr>
    <tr><td>Ningxia</td><td>104.3°–107.7°E</td><td>18 (105°)</td><td>35 (105°), 36 (108°)</td></tr>
    <tr><td>Xinjiang</td><td>73.5°–96.4°E</td><td>13 (75°), 14 (81°), 15 (87°), 16 (93°), 17 (99°)</td><td>25 (75°), 26 (78°), 27 (81°), 28 (84°), 29 (87°), 30 (90°), 31 (93°), 32 (96°)</td></tr>
    <tr><td>Taiwan</td><td>119.4°–124.6°E (including the Penghu archipelago, the Diaoyu Islands and their affiliated islets; Taiwan island itself 120.0°–122.0°E)</td><td>20 (117°), 21 (123°)</td><td>40 (120°), 41 (123°), 42 (126°)</td></tr>
    <tr><td>Hong Kong SAR</td><td>113.8°–114.4°E</td><td>19 (111°), 20 (117°)</td><td>38 (114°)</td></tr>
    <tr><td>Macao SAR</td><td>113.5°–113.6°E</td><td>19 (111°)</td><td>38 (114°)</td></tr>
  </tbody>
</table>
</div>

## 6. The Zone of Each Provincial Capital, with CGCS2000 EPSG Codes

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Province-level division</th><th>Capital longitude</th><th>6° zone</th><th>3° zone</th><th>CGCS2000 3° no-zone variant</th><th>CGCS2000 3° zone-prefixed variant</th></tr>
  </thead>
  <tbody>
    <tr><td>Beijing</td><td>116.41°E</td><td>zone 20 / 117°E</td><td>zone 39 / 117°E</td><td><code>EPSG:4548</code></td><td><code>EPSG:4527</code></td></tr>
    <tr><td>Tianjin</td><td>117.19°E</td><td>zone 20 / 117°E</td><td>zone 39 / 117°E</td><td><code>EPSG:4548</code></td><td><code>EPSG:4527</code></td></tr>
    <tr><td>Hebei</td><td>114.50°E</td><td>zone 20 / 117°E</td><td>zone 38 / 114°E</td><td><code>EPSG:4547</code></td><td><code>EPSG:4526</code></td></tr>
    <tr><td>Shanxi</td><td>112.55°E</td><td>zone 19 / 111°E</td><td>zone 38 / 114°E</td><td><code>EPSG:4547</code></td><td><code>EPSG:4526</code></td></tr>
    <tr><td>Inner Mongolia</td><td>111.67°E</td><td>zone 19 / 111°E</td><td>zone 37 / 111°E</td><td><code>EPSG:4546</code></td><td><code>EPSG:4525</code></td></tr>
    <tr><td>Liaoning</td><td>123.43°E</td><td>zone 21 / 123°E</td><td>zone 41 / 123°E</td><td><code>EPSG:4550</code></td><td><code>EPSG:4529</code></td></tr>
    <tr><td>Jilin</td><td>125.32°E</td><td>zone 21 / 123°E</td><td>zone 42 / 126°E</td><td><code>EPSG:4551</code></td><td><code>EPSG:4530</code></td></tr>
    <tr><td>Heilongjiang</td><td>126.64°E</td><td>zone 22 / 129°E</td><td>zone 42 / 126°E</td><td><code>EPSG:4551</code></td><td><code>EPSG:4530</code></td></tr>
    <tr><td>Shanghai</td><td>121.47°E</td><td>zone 21 / 123°E</td><td>zone 40 / 120°E</td><td><code>EPSG:4549</code></td><td><code>EPSG:4528</code></td></tr>
    <tr><td>Jiangsu</td><td>118.77°E</td><td>zone 20 / 117°E</td><td>zone 40 / 120°E</td><td><code>EPSG:4549</code></td><td><code>EPSG:4528</code></td></tr>
    <tr><td>Zhejiang</td><td>120.15°E</td><td>zone 21 / 123°E</td><td>zone 40 / 120°E</td><td><code>EPSG:4549</code></td><td><code>EPSG:4528</code></td></tr>
    <tr><td>Anhui</td><td>117.28°E</td><td>zone 20 / 117°E</td><td>zone 39 / 117°E</td><td><code>EPSG:4548</code></td><td><code>EPSG:4527</code></td></tr>
    <tr><td>Fujian</td><td>119.31°E</td><td>zone 20 / 117°E</td><td>zone 40 / 120°E</td><td><code>EPSG:4549</code></td><td><code>EPSG:4528</code></td></tr>
    <tr><td>Jiangxi</td><td>115.89°E</td><td>zone 20 / 117°E</td><td>zone 39 / 117°E</td><td><code>EPSG:4548</code></td><td><code>EPSG:4527</code></td></tr>
    <tr><td>Shandong</td><td>117.00°E</td><td>zone 20 / 117°E</td><td>zone 39 / 117°E</td><td><code>EPSG:4548</code></td><td><code>EPSG:4527</code></td></tr>
    <tr><td>Henan</td><td>113.67°E</td><td>zone 19 / 111°E</td><td>zone 38 / 114°E</td><td><code>EPSG:4547</code></td><td><code>EPSG:4526</code></td></tr>
    <tr><td>Hubei</td><td>114.30°E</td><td>zone 20 / 117°E</td><td>zone 38 / 114°E</td><td><code>EPSG:4547</code></td><td><code>EPSG:4526</code></td></tr>
    <tr><td>Hunan</td><td>112.98°E</td><td>zone 19 / 111°E</td><td>zone 38 / 114°E</td><td><code>EPSG:4547</code></td><td><code>EPSG:4526</code></td></tr>
    <tr><td>Guangdong</td><td>113.28°E</td><td>zone 19 / 111°E</td><td>zone 38 / 114°E</td><td><code>EPSG:4547</code></td><td><code>EPSG:4526</code></td></tr>
    <tr><td>Guangxi</td><td>108.32°E</td><td>zone 19 / 111°E</td><td>zone 36 / 108°E</td><td><code>EPSG:4545</code></td><td><code>EPSG:4524</code></td></tr>
    <tr><td>Hainan</td><td>110.33°E</td><td>zone 19 / 111°E</td><td>zone 37 / 111°E</td><td><code>EPSG:4546</code></td><td><code>EPSG:4525</code></td></tr>
    <tr><td>Chongqing</td><td>106.50°E</td><td>zone 18 / 105°E</td><td>zone 36 / 108°E</td><td><code>EPSG:4545</code></td><td><code>EPSG:4524</code></td></tr>
    <tr><td>Sichuan</td><td>104.07°E</td><td>zone 18 / 105°E</td><td>zone 35 / 105°E</td><td><code>EPSG:4544</code></td><td><code>EPSG:4523</code></td></tr>
    <tr><td>Guizhou</td><td>106.71°E</td><td>zone 18 / 105°E</td><td>zone 36 / 108°E</td><td><code>EPSG:4545</code></td><td><code>EPSG:4524</code></td></tr>
    <tr><td>Yunnan</td><td>102.71°E</td><td>zone 18 / 105°E</td><td>zone 34 / 102°E</td><td><code>EPSG:4543</code></td><td><code>EPSG:4522</code></td></tr>
    <tr><td>Tibet</td><td>91.13°E</td><td>zone 16 / 93°E</td><td>zone 30 / 90°E</td><td><code>EPSG:4539</code></td><td><code>EPSG:4518</code></td></tr>
    <tr><td>Shaanxi</td><td>108.95°E</td><td>zone 19 / 111°E</td><td>zone 36 / 108°E</td><td><code>EPSG:4545</code></td><td><code>EPSG:4524</code></td></tr>
    <tr><td>Gansu</td><td>103.82°E</td><td>zone 18 / 105°E</td><td>zone 35 / 105°E</td><td><code>EPSG:4544</code></td><td><code>EPSG:4523</code></td></tr>
    <tr><td>Qinghai</td><td>101.78°E</td><td>zone 17 / 99°E</td><td>zone 34 / 102°E</td><td><code>EPSG:4543</code></td><td><code>EPSG:4522</code></td></tr>
    <tr><td>Ningxia</td><td>106.28°E</td><td>zone 18 / 105°E</td><td>zone 35 / 105°E</td><td><code>EPSG:4544</code></td><td><code>EPSG:4523</code></td></tr>
    <tr><td>Xinjiang</td><td>87.62°E</td><td>zone 15 / 87°E</td><td>zone 29 / 87°E</td><td><code>EPSG:4538</code></td><td><code>EPSG:4517</code></td></tr>
    <tr><td>Taiwan</td><td>121.51°E</td><td>zone 21 / 123°E</td><td>zone 41 / 123°E</td><td><code>EPSG:4550</code></td><td><code>EPSG:4529</code></td></tr>
    <tr><td>Hong Kong SAR</td><td>114.17°E</td><td>zone 20 / 117°E</td><td>zone 38 / 114°E</td><td><code>EPSG:4547</code></td><td><code>EPSG:4526</code></td></tr>
    <tr><td>Macao SAR</td><td>113.55°E</td><td>zone 19 / 111°E</td><td>zone 38 / 114°E</td><td><code>EPSG:4547</code></td><td><code>EPSG:4526</code></td></tr>
  </tbody>
</table>
</div>

For the complete EPSG tables (including Xian 1980 and Beijing 1954), see [EPSG codes for coordinate systems used in China](/learn/china-epsg-codes).

## FAQ

<details>
<summary>How are the central meridians of 3° and 6° zones related?</summary>

The central meridian of a 3° zone is a multiple of 3; that of a 6° zone is 6n − 3 (75°, 81°, 87° …). Every 6° central meridian is also the central meridian of some 3° zone, but only half of the 3° central meridians are 6° central meridians.

</details>

<details>
<summary>A city straddles two 3° zones — which one should I use?</summary>

Generally the zone covering the largest area, or the one containing the urban core — and use that single central meridian for the whole project to avoid seams when tiles are joined. Many local surveying authorities have explicit rules on this; follow them.

</details>

<details>
<summary>What does an easting starting with 39 mean?</summary>

It means zone 39 of the 3° zoning, whose central meridian is 117°E (39 × 3). This is a "zone-prefixed" coordinate, corresponding to EPSG:4527 for CGCS2000.

</details>

<details>
<summary>Why does my computed zone number differ from what others say?</summary>

First confirm whether the discussion is about 3° or 6° zones. Also, some places use 1.5° zones or local independent coordinate systems with arbitrary central meridians — those fall outside the standard zoning.

</details>

## 7. Data Sources

- Zoning rules: the Gauss-Kruger 6° / 3° schemes standard in Chinese surveying; zone numbers, central meridians and EPSG codes verified against the PROJ 9.3.0 database.
- Provincial longitude ranges: computed from province-level administrative boundaries (Alibaba Cloud DataV public GeoJSON), rounded to one decimal. For zone selection only — not authoritative boundary lines.

## The Geo-Code Lookup Series

- [Complete administrative division codes](/learn/china-admin-division-codes)
- [ID card first-six-digit region codes](/learn/id-card-region-codes)
- [34 province-level divisions at a glance](/learn/china-provinces-overview)
- [License plate code lookup](/learn/china-license-plate-codes)
- [Telephone area codes](/learn/china-telephone-area-codes)
- [Postal codes](/learn/china-postal-codes)
- [Airport IATA / ICAO codes](/learn/china-airport-codes)
- [Country and region codes (ISO 3166)](/learn/iso-3166-country-codes)
- [Common CRS / EPSG codes used in China](/learn/china-epsg-codes)
- [Land and sea use classification codes](/learn/land-sea-use-classification-codes)
- [National standard river codes](/learn/china-river-codes)
