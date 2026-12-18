---
slug: china-city-elevation
title: "418 Cities Ranked by Elevation: The Highest Is Not Lhasa — Nagqu at 4,512 m, and Tianjin Below Sea Level"
summary: Rank the center-point elevations of 418 Chinese cities and the highest turns out to be Nagqu in Tibet at 4,512 m — not Lhasa — while the lowest is Tianjin at −4 m. 240 cities sit below 200 m; only 19 rise above 2,000 m. With charts and complete tables, this article explains where these height differences come from.
date: 2026-12-03
category: Geography Basics
subject: Physical Geography
tags: city elevation,China topography,three terrain steps,Nagqu,Lhasa,Qinghai-Tibet Plateau,geographic visualization,interactive map
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-03-learn-city-elevation-cover.jpg
tableSearch: true
takeaways: Nagqu leads at 4,512 m; Lhasa ranks fourth at 3,642 m | 240 cities sit below 200 m, 57.4% of the total | 19 cities exceed 2,000 m, half of them in Tibet and Qinghai
---

> To zoom into each of the 418 cities one by one, open the [Map of Chinese City Elevations](/maps/cn-city-elevation): dot size grows with elevation, click a city for its national rank and sibling cities in the same province, click a provincial boundary for the provincial mean. This article lays out all the numbers and explains how China's three great terrain steps land on specific cities. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

Slice a map of China from west to east and the height of its cities drops away sharply. On a relief map this change is a gradient of color; in city data it is a string of numbers you can sort. We sampled the center-point elevation of 418 cities against Open-Meteo's Copernicus DEM at a 90 m grid, producing a ranking that runs from 4,512 m down to −4 m. The highest city is not Lhasa — that is the first surprise on the list.

## 1. Ground Rules First: Center-Point Elevation Is Not Whole-City Elevation

A city is not a point. Lhasa's urban area stretches long and narrow along a river valley, with over a thousand meters between the valley floor and the ridges on either side; within Chongqing's boundaries, the highest and lowest points differ by more than 2,500 m. Using one center-point sample to stand for an entire city necessarily discards all that relief.

This article and the map use the same measure: the DEM-sampled elevation at the city center point, on a roughly 90 m grid. It is an approximation — not the elevation officially published by any government, and not a whole-city average. The error is more pronounced for plateau cities and cities with strong relief. The advantage of this measure is consistency: all 418 cities measured by the same ruler can be compared side by side.

The data comes from the site's table of center coordinates for 437 cities (in GCJ-02, the coordinate system used by Chinese map services), converted back to WGS84 before sampling. After dropping entries that were province names or duplicates of administrative abbreviations, and adding four cities from Hong Kong, Macau and Taiwan, the final list holds 418 cities covering all 34 province-level divisions.

## 2. The Highest Is Nagqu, Not Lhasa

The top ten are swept entirely by Tibet, Qinghai and Yunnan. Nagqu ranks first at 4,512 m — 870 m higher than Lhasa. Shigatse follows at 3,841 m, then Yushu at 3,689 m, Lhasa at 3,642 m and Shannan at 3,560 m.

:::chart bar
title: "Top 15 cities by elevation: Nagqu 4,512 m, Lhasa fourth"
items: Nagqu=4512; Shigatse=3841; Yushu=3689; Lhasa=3642; Shannan=3560; Diqing=3281; Qamdo=3245; Nyingchi=2997; Lijiang=2940; Gannan=2893; Hainan Pref.=2853; Haidong=2821; Ili=2438; Xining=2307; Qujing=2237
unit: m
note: Center-point samples of 418 cities, not officially published values. Of the top 15, six are in Tibet, three in Qinghai and two in Yunnan.
:::

Nagqu sits deep inside the Changtang Plateau, its urban area resting on flat ground around 4,500 m. Lhasa lies in the valley of the Lhasa River, a tributary of the Yarlung Tsangpo, where the city sits far lower than the surrounding mountains. The two cities are only about 200 km apart, yet differ in elevation by nearly 900 m — the joint product of the plateau surface and its carved river valleys.

Only 7 cities exceed 3,000 m. Nineteen exceed 2,000 m — 4.5% of all cities in the list.

## 3. Most Cities Live Down Low

Of the 418 cities, 240 sit below 200 m — 57.4%. Add the 54 cities between 200 and 500 m, and the lowlands plus hills account for 294 cities, 70.3% of the total. Only 123 cities stand above 1,000 m, less than a third.

:::chart bar
title: "Elevation bands of the 418 cities: 240 below 200 m"
items: Below sea level=1; 0–200 m=240; 200–500 m=54; 500–1000 m=44; 1000–2000 m=60; Above 2000 m=19
unit: cities
note: The six bands sum to 418. Only Tianjin falls below sea level, with a center-point sample of −4 m.
:::

This distribution nearly overlaps with the population distribution. The eastern plains and basins hold the vast majority of cities, while plateau and mountain cities are few but span a huge range of elevations. China's terrain — high in the west, low in the east, in three great steps — shows up in city counts as dense at the bottom, sparse at the top.

## 4. Provincial Means: Tibet 3,633 m, Tianjin −4 m

Averaging the elevations of each province's sampled cities gives a provincial mean elevation. Tibet leads at 3,633 m, Qinghai second at 2,918 m. Gansu (1,745 m), Yunnan (1,569 m) and Ningxia (1,454 m) round out the top five.

:::chart bar
title: "Top 15 provincial mean elevations: Tibet 3,633 m, Qinghai 2,918 m"
items: Tibet=3633; Qinghai=2918; Gansu=1745; Yunnan=1569; Ningxia=1454; Guizhou=1144; Inner Mongolia=984; Shanxi=982; Xinjiang=879; Shaanxi=662; Sichuan=530; Jilin=302; Chongqing=296; Heilongjiang=191; Fujian=157
unit: m
note: The provincial mean is the average of center-point elevations of cities sampled in this dataset — not the mean terrain elevation of the whole province. Direct-administered municipalities such as Chongqing, Shanghai and Tianjin contribute only one city point each.
:::

At the bottom are Tianjin at −4 m, Shanghai at 6 m and Taiwan at 10 m. The spread between the extremes approaches 3,640 m. But this ranking is sensitive to sample size: Chongqing contributes just one city to the table, and so does Beijing. Divisions with few samples have means closer to a single city's elevation and should not be compared directly with well-sampled provinces.

:::chart bar
title: "The 10 lowest cities: Tianjin −4 m, Guangzhou 0 m"
items: Tianjin=-4; Guangzhou=0; Shantou=1; Ma'anshan=2; Suzhou=2; Yancheng=2; Huzhou=2; Jiangmen=2; Taicang=3; Yingkou=4
unit: m
note: All are center-point DEM samples. Tianjin is the only city in the 418 whose sample falls below sea level.
:::

## 5. The 19 Cities Above 2,000 m — Half of Them Tibetan Areas

The 19 cities above 2,000 m are spread across 7 province-level divisions. Tibet has 6, Qinghai 4 and Yunnan 4 — together 14 cities, 73.7% of the total. The rest are 2 in Gansu and 1 each in Xinjiang, Shanxi and Ningxia.

:::chart bar
title: "Cities above 2,000 m by province: Tibet 6, Qinghai and Yunnan 4 each"
items: Tibet=6; Qinghai=4; Yunnan=4; Gansu=2; Xinjiang=1; Shanxi=1; Ningxia=1
unit: cities
note: Breakdown of the 19 cities above 2,000 m. Luliang in Shanxi (2,125 m) and Guyuan in Ningxia (2,101 m) represent the Loess Plateau.
:::

Luliang in Shanxi at 2,125 m and Guyuan in Ningxia at 2,101 m show that high-elevation cities are not exclusive to the Qinghai-Tibet Plateau. Both sit in the western Loess Plateau, where erosion cuts the terrain deeply and the urban areas rest on relatively intact loess ridges. Only by placing them on the same list as Nagqu can you see that "plateau" does not come in just one shape.

<div class="admin-table-wrapper">
<table>
<thead><tr><th>Rank</th><th>Province-level division</th><th>Mean elevation</th><th>Cities sampled</th><th>Highest city in province</th></tr></thead>
<tbody>
<tr><td>1</td><td>Tibet</td><td>3633 m</td><td>6</td><td>Nagqu 4512 m</td></tr>
<tr><td>2</td><td>Qinghai</td><td>2918 m</td><td>4</td><td>Yushu 3689 m</td></tr>
<tr><td>3</td><td>Gansu</td><td>1745 m</td><td>15</td><td>Gannan 2893 m</td></tr>
<tr><td>4</td><td>Yunnan</td><td>1569 m</td><td>24</td><td>Diqing 3281 m</td></tr>
<tr><td>5</td><td>Ningxia</td><td>1454 m</td><td>5</td><td>Guyuan 2101 m</td></tr>
<tr><td>6</td><td>Guizhou</td><td>1144 m</td><td>12</td><td>Liupanshui 1891 m</td></tr>
<tr><td>7</td><td>Inner Mongolia</td><td>984 m</td><td>15</td><td>Alashan 1664 m</td></tr>
<tr><td>8</td><td>Shanxi</td><td>982 m</td><td>11</td><td>Lvliang 2125 m</td></tr>
<tr><td>9</td><td>Xinjiang</td><td>879 m</td><td>17</td><td>Ili 2438 m</td></tr>
<tr><td>10</td><td>Shaanxi</td><td>662 m</td><td>11</td><td>Shangluo 1448 m</td></tr>
<tr><td>11</td><td>Sichuan</td><td>530 m</td><td>22</td><td>Liangshan 1524 m</td></tr>
<tr><td>12</td><td>Jilin</td><td>302 m</td><td>13</td><td>Tonghua 806 m</td></tr>
<tr><td>13</td><td>Chongqing</td><td>296 m</td><td>1</td><td>Chongqing 296 m</td></tr>
<tr><td>14</td><td>Heilongjiang</td><td>191 m</td><td>15</td><td>Heihe 390 m</td></tr>
<tr><td>15</td><td>Fujian</td><td>157 m</td><td>14</td><td>Sanming 528 m</td></tr>
<tr><td>16</td><td>Hunan</td><td>150 m</td><td>15</td><td>Shaoyang 370 m</td></tr>
<tr><td>17</td><td>Henan</td><td>138 m</td><td>21</td><td>Sanmenxia 768 m</td></tr>
<tr><td>18</td><td>Hubei</td><td>130 m</td><td>18</td><td>Enshi 1283 m</td></tr>
<tr><td>19</td><td>Guangxi</td><td>119 m</td><td>14</td><td>Hechi 508 m</td></tr>
<tr><td>20</td><td>Hebei</td><td>115 m</td><td>18</td><td>Chengde 766 m</td></tr>
<tr><td>21</td><td>Jiangxi</td><td>102 m</td><td>13</td><td>Ganzhou 378 m</td></tr>
<tr><td>22</td><td>Liaoning</td><td>69 m</td><td>16</td><td>Zhaoyang 327 m</td></tr>
<tr><td>23</td><td>Guangdong</td><td>65 m</td><td>22</td><td>Yunfu 492 m</td></tr>
<tr><td>24</td><td>Shandong</td><td>63 m</td><td>25</td><td>Tai'an 207 m</td></tr>
<tr><td>25</td><td>Beijing</td><td>49 m</td><td>1</td><td>Beijing 49 m</td></tr>
<tr><td>26</td><td>Anhui</td><td>49 m</td><td>19</td><td>Huangshan 162 m</td></tr>
<tr><td>27</td><td>Zhejiang</td><td>36 m</td><td>18</td><td>Yueqing 181 m</td></tr>
<tr><td>28</td><td>Hainan</td><td>32 m</td><td>7</td><td>Danzhou 142 m</td></tr>
<tr><td>29</td><td>Macau</td><td>31 m</td><td>1</td><td>Macau 31 m</td></tr>
<tr><td>30</td><td>Jiangsu</td><td>27 m</td><td>20</td><td>Lianyungang 307 m</td></tr>
<tr><td>31</td><td>Hong Kong</td><td>21 m</td><td>1</td><td>Hong Kong 21 m</td></tr>
<tr><td>32</td><td>Taiwan</td><td>10 m</td><td>2</td><td>Taipei 12 m</td></tr>
<tr><td>33</td><td>Shanghai</td><td>6 m</td><td>1</td><td>Shanghai 6 m</td></tr>
<tr><td>34</td><td>Tianjin</td><td>-4 m</td><td>1</td><td>Tianjin -4 m</td></tr>
</tbody>
</table>
</div>

<div data-lazy-table="0"></div>

## 6. FAQ

<details>
<summary>Why isn't Lhasa the highest?</summary>

Lhasa's urban area lies in the Lhasa River valley at about 3,650 m. Nagqu sits deep in the Changtang Plateau at around 4,500 m. The difference between valley floor and plateau surface leaves two cities only about 200 km apart nearly 900 m apart in elevation.
</details>

<details>
<summary>Is Tianjin's −4 m real?</summary>

It is a sampled value under this dataset's measure: Tianjin's center point falls on extremely low ground close to sea level. The number is an approximation on a 90 m grid, not an officially published figure. China's lowest land point is Ayding Lake in the Turpan Depression at about −154 m, which is not a city center and falls outside this dataset.
</details>

<details>
<summary>Can a provincial mean represent the whole province's terrain?</summary>

No. The provincial mean only averages the center points of cities sampled in this dataset, and sample sizes differ widely — six cities for Tibet versus one for Chongqing are not directly comparable. The mean terrain elevation of a whole province requires statistics over a regular grid, which is a different measure.
</details>

<details>
<summary>Can these numbers be used for engineering or navigation?</summary>

No. DEM samples carry grid error, and a city center point is not any specific address. For engineering, navigation or surveying purposes, use official surveying results and the standard maps published by the Ministry of Natural Resources.
</details>

## Further Reading

- [Map of Chinese City Elevations](/maps/cn-city-elevation): all 418 cities — click through for national ranks and sibling cities within each province, searchable by city name, province or elevation value. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
- [Map details page](/maps/cn-city-elevation/): data methodology, feature guide and FAQ.
