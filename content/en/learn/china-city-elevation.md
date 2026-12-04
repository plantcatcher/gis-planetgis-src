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

<div class="admin-table-wrapper">
<table>
<thead><tr><th>National rank</th><th>City</th><th>Province-level division</th><th>Center elevation</th><th>Elevation band</th></tr></thead>
<tbody>
<tr><td>1</td><td>Nagqu</td><td>Tibet</td><td>4512 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>2</td><td>Shigatse</td><td>Tibet</td><td>3841 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>3</td><td>Yushu</td><td>Qinghai</td><td>3689 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>4</td><td>Lhasa</td><td>Tibet</td><td>3642 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>5</td><td>Shannan</td><td>Tibet</td><td>3560 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>6</td><td>Diqing</td><td>Yunnan</td><td>3281 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>7</td><td>Qamdo</td><td>Tibet</td><td>3245 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>8</td><td>Nyingchi</td><td>Tibet</td><td>2997 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>9</td><td>Lijiang</td><td>Yunnan</td><td>2940 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>10</td><td>Gannan</td><td>Gansu</td><td>2893 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>11</td><td>Hainan Prefecture</td><td>Qinghai</td><td>2853 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>12</td><td>Haidong</td><td>Qinghai</td><td>2821 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>13</td><td>Ili</td><td>Xinjiang</td><td>2438 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>14</td><td>Xining</td><td>Qinghai</td><td>2307 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>15</td><td>Qujing</td><td>Yunnan</td><td>2237 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>16</td><td>Chuxiong</td><td>Yunnan</td><td>2203 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>17</td><td>Lvliang</td><td>Shanxi</td><td>2125 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>18</td><td>Dingxi</td><td>Gansu</td><td>2125 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>19</td><td>Guyuan</td><td>Ningxia</td><td>2101 m</td><td>Above 2000 m · high mountains</td></tr>
<tr><td>20</td><td>Dali</td><td>Yunnan</td><td>1977 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>21</td><td>Jiuquan</td><td>Gansu</td><td>1914 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>22</td><td>Kunming</td><td>Yunnan</td><td>1900 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>23</td><td>Liupanshui</td><td>Guizhou</td><td>1891 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>24</td><td>Linxia</td><td>Gansu</td><td>1888 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>25</td><td>Lanzhou</td><td>Gansu</td><td>1858 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>26</td><td>Baiyin</td><td>Gansu</td><td>1799 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>27</td><td>Chuxiong Prefecture</td><td>Yunnan</td><td>1786 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>28</td><td>Lincang</td><td>Yunnan</td><td>1746 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>29</td><td>Zhaotong</td><td>Yunnan</td><td>1729 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>30</td><td>Bijie</td><td>Guizhou</td><td>1725 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>31</td><td>Jinchang</td><td>Gansu</td><td>1725 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>32</td><td>Yuxi</td><td>Yunnan</td><td>1723 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>33</td><td>Gejiu</td><td>Yunnan</td><td>1697 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>34</td><td>Wenshan Zhuang-Miao Prefecture</td><td>Yunnan</td><td>1667 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>35</td><td>Jiayuguan</td><td>Gansu</td><td>1665 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>36</td><td>Alashan</td><td>Inner Mongolia</td><td>1664 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>37</td><td>Tianshui</td><td>Gansu</td><td>1625 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>38</td><td>Zhongwei</td><td>Ningxia</td><td>1598 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>39</td><td>Shuozhou</td><td>Shanxi</td><td>1591 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>40</td><td>Longnan</td><td>Gansu</td><td>1590 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>41</td><td>Pingliang</td><td>Gansu</td><td>1542 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>42</td><td>Liangshan</td><td>Sichuan</td><td>1524 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>43</td><td>Zhangye</td><td>Gansu</td><td>1481 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>44</td><td>Wuwei</td><td>Gansu</td><td>1475 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>45</td><td>Wulanchabu</td><td>Inner Mongolia</td><td>1471 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>46</td><td>Shangluo</td><td>Shaanxi</td><td>1448 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>47</td><td>Qingyang</td><td>Gansu</td><td>1447 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>48</td><td>Mile</td><td>Yunnan</td><td>1437 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>49</td><td>E'erduosi</td><td>Inner Mongolia</td><td>1412 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>50</td><td>Hetian</td><td>Xinjiang</td><td>1382 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>51</td><td>Wuzhong</td><td>Ningxia</td><td>1361 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>52</td><td>Anshun</td><td>Guizhou</td><td>1320 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>53</td><td>Honghe Prefecture</td><td>Yunnan</td><td>1314 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>54</td><td>Kashi</td><td>Xinjiang</td><td>1301 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>55</td><td>Honghe</td><td>Yunnan</td><td>1295 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>56</td><td>Pu'er</td><td>Yunnan</td><td>1294 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>57</td><td>Wenshan</td><td>Yunnan</td><td>1289 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>58</td><td>Enshi</td><td>Hubei</td><td>1283 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>59</td><td>Xinzhou</td><td>Shanxi</td><td>1281 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>60</td><td>Qianxinan</td><td>Guizhou</td><td>1254 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>61</td><td>Other (Inner Mongolia)</td><td>Inner Mongolia</td><td>1246 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>62</td><td>Tongren</td><td>Guizhou</td><td>1208 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>63</td><td>Yulin</td><td>Shaanxi</td><td>1198 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>64</td><td>Guiyang</td><td>Guizhou</td><td>1182 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>65</td><td>Mengzi</td><td>Yunnan</td><td>1162 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>66</td><td>Dunhuang</td><td>Gansu</td><td>1143 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>67</td><td>Zunyi</td><td>Guizhou</td><td>1136 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>68</td><td>Yan'an</td><td>Shaanxi</td><td>1112 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>69</td><td>Yinchuan</td><td>Ningxia</td><td>1112 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>70</td><td>Akesu</td><td>Xinjiang</td><td>1111 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>71</td><td>Wuhai</td><td>Inner Mongolia</td><td>1100 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>72</td><td>Baotou</td><td>Inner Mongolia</td><td>1099 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>73</td><td>Shizuishan</td><td>Ningxia</td><td>1098 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>74</td><td>Hohhot</td><td>Inner Mongolia</td><td>1058 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>75</td><td>Kaiyuan</td><td>Yunnan</td><td>1054 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>76</td><td>Datong</td><td>Shanxi</td><td>1035 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>77</td><td>Bayannao'er</td><td>Inner Mongolia</td><td>1033 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>78</td><td>Ala'er</td><td>Xinjiang</td><td>1014 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>79</td><td>Panzhihua</td><td>Sichuan</td><td>1010 m</td><td>1000–2000 m · plateau</td></tr>
<tr><td>80</td><td>Xilinhaote</td><td>Inner Mongolia</td><td>996 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>81</td><td>Xilinguolei</td><td>Inner Mongolia</td><td>993 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>82</td><td>Dushan</td><td>Guizhou</td><td>984 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>83</td><td>Bayingolin</td><td>Xinjiang</td><td>945 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>84</td><td>Bayingolin Mongol Prefecture</td><td>Xinjiang</td><td>930 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>85</td><td>Dehong</td><td>Yunnan</td><td>929 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>86</td><td>Ya'an</td><td>Sichuan</td><td>906 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>87</td><td>Zhangzhi</td><td>Shanxi</td><td>902 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>88</td><td>Jinghong</td><td>Yunnan</td><td>881 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>89</td><td>Fuquan</td><td>Guizhou</td><td>877 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>90</td><td>Aleitai</td><td>Xinjiang</td><td>855 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>91</td><td>Nujiang</td><td>Yunnan</td><td>829 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>92</td><td>Huolinguolei</td><td>Inner Mongolia</td><td>828 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>93</td><td>Tonghua</td><td>Jilin</td><td>806 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>94</td><td>Urumqi</td><td>Xinjiang</td><td>801 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>95</td><td>Qiannan</td><td>Guizhou</td><td>793 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>96</td><td>Taiyuan</td><td>Shanxi</td><td>785 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>97</td><td>Jinzhong</td><td>Shanxi</td><td>774 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>98</td><td>Baishan</td><td>Jilin</td><td>773 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>99</td><td>Sanmenxia</td><td>Henan</td><td>768 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>100</td><td>Hami</td><td>Xinjiang</td><td>768 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>101</td><td>Chengde</td><td>Hebei</td><td>766 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>102</td><td>Jincheng</td><td>Shanxi</td><td>765 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>103</td><td>Guangyuan</td><td>Sichuan</td><td>751 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>104</td><td>Baoshan</td><td>Yunnan</td><td>727 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>105</td><td>Zhangjiakou</td><td>Hebei</td><td>716 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>106</td><td>Chifeng</td><td>Inner Mongolia</td><td>715 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>107</td><td>Yangquan</td><td>Shanxi</td><td>693 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>108</td><td>Kaili</td><td>Guizhou</td><td>679 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>109</td><td>Qiandongnan</td><td>Guizhou</td><td>679 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>110</td><td>Hulunbei'er</td><td>Inner Mongolia</td><td>654 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>111</td><td>Changji</td><td>Xinjiang</td><td>579 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>112</td><td>Baoji</td><td>Shaanxi</td><td>569 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>113</td><td>Xishuangbanna</td><td>Yunnan</td><td>561 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>114</td><td>Tacheng</td><td>Xinjiang</td><td>555 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>115</td><td>Jiangyou</td><td>Sichuan</td><td>540 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>116</td><td>Shenfang</td><td>Sichuan</td><td>530 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>117</td><td>Sanming</td><td>Fujian</td><td>528 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>118</td><td>Hanzhong</td><td>Shaanxi</td><td>517 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>119</td><td>Xianyang</td><td>Shaanxi</td><td>515 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>120</td><td>Beitun</td><td>Xinjiang</td><td>513 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>121</td><td>Bortala Mongol Prefecture</td><td>Xinjiang</td><td>513 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>122</td><td>Mianyang</td><td>Sichuan</td><td>512 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>123</td><td>Hechi</td><td>Guangxi</td><td>508 m</td><td>500–1000 m · plateau transition</td></tr>
<tr><td>124</td><td>Deyang</td><td>Sichuan</td><td>495 m</td><td>200–500 m · hilly</td></tr>
<tr><td>125</td><td>Chengdu</td><td>Sichuan</td><td>494 m</td><td>200–500 m · hilly</td></tr>
<tr><td>126</td><td>Bazhong</td><td>Sichuan</td><td>493 m</td><td>200–500 m · hilly</td></tr>
<tr><td>127</td><td>Yunfu</td><td>Guangdong</td><td>492 m</td><td>200–500 m · hilly</td></tr>
<tr><td>128</td><td>Shihezi</td><td>Xinjiang</td><td>467 m</td><td>200–500 m · hilly</td></tr>
<tr><td>129</td><td>Linfen</td><td>Shanxi</td><td>456 m</td><td>200–500 m · hilly</td></tr>
<tr><td>130</td><td>Dazhou</td><td>Sichuan</td><td>445 m</td><td>200–500 m · hilly</td></tr>
<tr><td>131</td><td>Hancheng</td><td>Shaanxi</td><td>444 m</td><td>200–500 m · hilly</td></tr>
<tr><td>132</td><td>Meishan</td><td>Sichuan</td><td>439 m</td><td>200–500 m · hilly</td></tr>
<tr><td>133</td><td>Jianyang</td><td>Sichuan</td><td>439 m</td><td>200–500 m · hilly</td></tr>
<tr><td>134</td><td>Longyan</td><td>Fujian</td><td>437 m</td><td>200–500 m · hilly</td></tr>
<tr><td>135</td><td>Tongchuan</td><td>Shaanxi</td><td>416 m</td><td>200–500 m · hilly</td></tr>
<tr><td>136</td><td>Xi'an</td><td>Shaanxi</td><td>413 m</td><td>200–500 m · hilly</td></tr>
<tr><td>137</td><td>Yuncheng</td><td>Shanxi</td><td>395 m</td><td>200–500 m · hilly</td></tr>
<tr><td>138</td><td>Leshan</td><td>Sichuan</td><td>392 m</td><td>200–500 m · hilly</td></tr>
<tr><td>139</td><td>Heihe</td><td>Heilongjiang</td><td>390 m</td><td>200–500 m · hilly</td></tr>
<tr><td>140</td><td>Tulufan</td><td>Xinjiang</td><td>389 m</td><td>200–500 m · hilly</td></tr>
<tr><td>141</td><td>Mudanjiang</td><td>Heilongjiang</td><td>378 m</td><td>200–500 m · hilly</td></tr>
<tr><td>142</td><td>Ganzhou</td><td>Jiangxi</td><td>378 m</td><td>200–500 m · hilly</td></tr>
<tr><td>143</td><td>Kelamayi</td><td>Xinjiang</td><td>374 m</td><td>200–500 m · hilly</td></tr>
<tr><td>144</td><td>Shaoyang</td><td>Hunan</td><td>370 m</td><td>200–500 m · hilly</td></tr>
<tr><td>145</td><td>Guang'an</td><td>Sichuan</td><td>367 m</td><td>200–500 m · hilly</td></tr>
<tr><td>146</td><td>Neijiang</td><td>Sichuan</td><td>366 m</td><td>200–500 m · hilly</td></tr>
<tr><td>147</td><td>Weinan</td><td>Shaanxi</td><td>361 m</td><td>200–500 m · hilly</td></tr>
<tr><td>148</td><td>Ziyang</td><td>Sichuan</td><td>360 m</td><td>200–500 m · hilly</td></tr>
<tr><td>149</td><td>Zigong</td><td>Sichuan</td><td>358 m</td><td>200–500 m · hilly</td></tr>
<tr><td>150</td><td>Xiangxi</td><td>Hunan</td><td>342 m</td><td>200–500 m · hilly</td></tr>
<tr><td>151</td><td>Luzhou</td><td>Sichuan</td><td>337 m</td><td>200–500 m · hilly</td></tr>
<tr><td>152</td><td>Zhaoyang</td><td>Liaoning</td><td>327 m</td><td>200–500 m · hilly</td></tr>
<tr><td>153</td><td>Meihekou</td><td>Jilin</td><td>323 m</td><td>200–500 m · hilly</td></tr>
<tr><td>154</td><td>Panshi</td><td>Jilin</td><td>316 m</td><td>200–500 m · hilly</td></tr>
<tr><td>155</td><td>Wuyishan</td><td>Fujian</td><td>314 m</td><td>200–500 m · hilly</td></tr>
<tr><td>156</td><td>Linzhou</td><td>Henan</td><td>310 m</td><td>200–500 m · hilly</td></tr>
<tr><td>157</td><td>Lianyungang</td><td>Jiangsu</td><td>307 m</td><td>200–500 m · hilly</td></tr>
<tr><td>158</td><td>Shiyan</td><td>Hubei</td><td>303 m</td><td>200–500 m · hilly</td></tr>
<tr><td>159</td><td>Huaihua</td><td>Hunan</td><td>302 m</td><td>200–500 m · hilly</td></tr>
<tr><td>160</td><td>Nanchong</td><td>Sichuan</td><td>300 m</td><td>200–500 m · hilly</td></tr>
<tr><td>161</td><td>Yibin</td><td>Sichuan</td><td>297 m</td><td>200–500 m · hilly</td></tr>
<tr><td>162</td><td>Suining</td><td>Sichuan</td><td>296 m</td><td>200–500 m · hilly</td></tr>
<tr><td>163</td><td>Chongqing</td><td>Chongqing</td><td>296 m</td><td>200–500 m · hilly</td></tr>
<tr><td>164</td><td>Xing'an</td><td>Inner Mongolia</td><td>290 m</td><td>200–500 m · hilly</td></tr>
<tr><td>165</td><td>Ankang</td><td>Shaanxi</td><td>289 m</td><td>200–500 m · hilly</td></tr>
<tr><td>166</td><td>Jiaohe</td><td>Jilin</td><td>278 m</td><td>200–500 m · hilly</td></tr>
<tr><td>167</td><td>Zhangjiajie</td><td>Hunan</td><td>277 m</td><td>200–500 m · hilly</td></tr>
<tr><td>168</td><td>Liaoyuan</td><td>Jilin</td><td>275 m</td><td>200–500 m · hilly</td></tr>
<tr><td>169</td><td>Shangrao</td><td>Jiangxi</td><td>236 m</td><td>200–500 m · hilly</td></tr>
<tr><td>170</td><td>Heyuan</td><td>Guangdong</td><td>236 m</td><td>200–500 m · hilly</td></tr>
<tr><td>171</td><td>Yichun</td><td>Heilongjiang</td><td>233 m</td><td>200–500 m · hilly</td></tr>
<tr><td>172</td><td>Changchun</td><td>Jilin</td><td>222 m</td><td>200–500 m · hilly</td></tr>
<tr><td>173</td><td>Guilin</td><td>Guangxi</td><td>211 m</td><td>200–500 m · hilly</td></tr>
<tr><td>174</td><td>Qitaihe</td><td>Heilongjiang</td><td>209 m</td><td>200–500 m · hilly</td></tr>
<tr><td>175</td><td>Tai'an</td><td>Shandong</td><td>207 m</td><td>200–500 m · hilly</td></tr>
<tr><td>176</td><td>Laiwu</td><td>Shandong</td><td>207 m</td><td>200–500 m · hilly</td></tr>
<tr><td>177</td><td>Tongliao</td><td>Inner Mongolia</td><td>202 m</td><td>200–500 m · hilly</td></tr>
<tr><td>178</td><td>Wuchang</td><td>Heilongjiang</td><td>199 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>179</td><td>Nanping</td><td>Fujian</td><td>198 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>180</td><td>Jixi</td><td>Heilongjiang</td><td>196 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>181</td><td>Luoyang</td><td>Henan</td><td>192 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>182</td><td>Hegang</td><td>Heilongjiang</td><td>192 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>183</td><td>Benxi</td><td>Liaoning</td><td>189 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>184</td><td>Yantai</td><td>Shandong</td><td>188 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>185</td><td>Fuxin</td><td>Liaoning</td><td>187 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>186</td><td>Zhangzhou</td><td>Fujian</td><td>182 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>187</td><td>Yueqing</td><td>Zhejiang</td><td>181 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>188</td><td>Chongzuo</td><td>Guangxi</td><td>181 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>189</td><td>Shuangyashan</td><td>Heilongjiang</td><td>180 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>190</td><td>Yanbian</td><td>Jilin</td><td>180 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>191</td><td>Yanji</td><td>Jilin</td><td>177 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>192</td><td>Siping</td><td>Jilin</td><td>174 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>193</td><td>Loudi</td><td>Hunan</td><td>169 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>194</td><td>Henan province-administered cities</td><td>Henan</td><td>167 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>195</td><td>Huangshan</td><td>Anhui</td><td>162 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>196</td><td>Anda</td><td>Heilongjiang</td><td>157 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>197</td><td>Qiqiha'er</td><td>Heilongjiang</td><td>153 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>198</td><td>Anqing</td><td>Anhui</td><td>149 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>199</td><td>Meizhou</td><td>Guangdong</td><td>148 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>200</td><td>Jiyuan</td><td>Henan</td><td>148 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>201</td><td>Xuancheng</td><td>Anhui</td><td>145 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>202</td><td>Putian</td><td>Fujian</td><td>145 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>203</td><td>Baicheng</td><td>Jilin</td><td>143 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>204</td><td>Xingyang</td><td>Henan</td><td>143 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>205</td><td>Chenzhou</td><td>Hunan</td><td>143 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>206</td><td>Danzhou</td><td>Hainan</td><td>142 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>207</td><td>Daqing</td><td>Heilongjiang</td><td>141 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>208</td><td>Jingdezhen</td><td>Jiangxi</td><td>141 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>209</td><td>Nanyang</td><td>Henan</td><td>138 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>210</td><td>Yongzhou</td><td>Hunan</td><td>138 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>211</td><td>Suihua</td><td>Heilongjiang</td><td>138 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>212</td><td>Songyuan</td><td>Jilin</td><td>135 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>213</td><td>Yueyang</td><td>Hunan</td><td>126 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>214</td><td>Harbin</td><td>Heilongjiang</td><td>125 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>215</td><td>Nan'an</td><td>Fujian</td><td>124 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>216</td><td>Shuangliao</td><td>Jilin</td><td>121 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>217</td><td>Weihai</td><td>Shandong</td><td>119 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>218</td><td>Liuzhou</td><td>Guangxi</td><td>119 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>219</td><td>Shenzhen</td><td>Guangdong</td><td>118 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>220</td><td>Shaoguan</td><td>Guangdong</td><td>117 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>221</td><td>Baise</td><td>Guangxi</td><td>114 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>222</td><td>Hezhou</td><td>Guangxi</td><td>113 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>223</td><td>Jiamusi</td><td>Heilongjiang</td><td>110 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>224</td><td>Pingxiang</td><td>Jiangxi</td><td>107 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>225</td><td>Jiaozuo</td><td>Henan</td><td>106 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>226</td><td>Pingdingshan</td><td>Henan</td><td>104 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>227</td><td>Jian'ou</td><td>Fujian</td><td>103 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>228</td><td>Taizhou</td><td>Zhejiang</td><td>100 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>229</td><td>Zhengzhou</td><td>Henan</td><td>100 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>230</td><td>Changde</td><td>Hunan</td><td>98 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>231</td><td>Anyang</td><td>Henan</td><td>96 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>232</td><td>Yichang</td><td>Hubei</td><td>93 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>233</td><td>Nanning</td><td>Guangxi</td><td>91 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>234</td><td>Laibin</td><td>Guangxi</td><td>87 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>235</td><td>Hebi</td><td>Henan</td><td>86 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>236</td><td>Fushun</td><td>Liaoning</td><td>85 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>237</td><td>Xuchang</td><td>Henan</td><td>82 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>238</td><td>Weifang</td><td>Shandong</td><td>80 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>239</td><td>Zhuzhou</td><td>Hunan</td><td>79 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>240</td><td>Zoucheng</td><td>Shandong</td><td>78 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>241</td><td>Linyi</td><td>Shandong</td><td>77 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>242</td><td>Ji'an</td><td>Jiangxi</td><td>77 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>243</td><td>Zaozhuang</td><td>Shandong</td><td>76 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>244</td><td>Suizhou</td><td>Hubei</td><td>76 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>245</td><td>Xianning</td><td>Hubei</td><td>75 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>246</td><td>Xinxiang</td><td>Henan</td><td>74 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>247</td><td>Xinyu</td><td>Jiangxi</td><td>73 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>248</td><td>Kaifeng</td><td>Henan</td><td>72 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>249</td><td>Fuzhou</td><td>Jiangxi</td><td>72 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>250</td><td>Qingyuan</td><td>Guangdong</td><td>72 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>251</td><td>Shijiazhuang</td><td>Hebei</td><td>70 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>252</td><td>Jingmen</td><td>Hubei</td><td>70 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>253</td><td>Shanwei</td><td>Guangdong</td><td>69 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>254</td><td>Yiwu</td><td>Zhejiang</td><td>68 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>255</td><td>Yulin</td><td>Guangxi</td><td>68 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>256</td><td>Xiangyang</td><td>Hubei</td><td>68 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>257</td><td>Quzhou</td><td>Zhejiang</td><td>66 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>258</td><td>Tieling</td><td>Liaoning</td><td>66 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>259</td><td>Huanggang</td><td>Hubei</td><td>66 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>260</td><td>Jinjiang</td><td>Fujian</td><td>65 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>261</td><td>Fujin</td><td>Heilongjiang</td><td>64 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>262</td><td>Qufu</td><td>Shandong</td><td>64 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>263</td><td>Macheng</td><td>Hubei</td><td>62 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>264</td><td>Lishui</td><td>Zhejiang</td><td>61 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>265</td><td>Ningguo</td><td>Anhui</td><td>61 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>266</td><td>Tahe</td><td>Henan</td><td>59 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>267</td><td>Hengyang</td><td>Hunan</td><td>59 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>268</td><td>Dingzhou</td><td>Hebei</td><td>58 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>269</td><td>Laixi</td><td>Shandong</td><td>58 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>270</td><td>Tang⼭</td><td>Hebei</td><td>55 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>271</td><td>Handan</td><td>Hebei</td><td>55 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>272</td><td>Zhumadian</td><td>Henan</td><td>55 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>273</td><td>Qian'an</td><td>Hebei</td><td>54 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>274</td><td>Zunhua</td><td>Hebei</td><td>54 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>275</td><td>Xinyang</td><td>Henan</td><td>53 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>276</td><td>Jinhua</td><td>Zhejiang</td><td>52 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>277</td><td>Yichun</td><td>Jiangxi</td><td>51 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>278</td><td>Puyang</td><td>Henan</td><td>51 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>279</td><td>Guixi</td><td>Jiangxi</td><td>51 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>280</td><td>Heze</td><td>Shandong</td><td>50 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>281</td><td>Changsha</td><td>Hunan</td><td>50 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>282</td><td>Beijing</td><td>Beijing</td><td>49 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>283</td><td>Shangqiu</td><td>Henan</td><td>48 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>284</td><td>Zibo</td><td>Shandong</td><td>48 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>285</td><td>Chuzhou</td><td>Anhui</td><td>48 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>286</td><td>Wuzhou</td><td>Guangxi</td><td>47 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>287</td><td>Gaozhou</td><td>Guangdong</td><td>47 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>288</td><td>Zhoukou</td><td>Henan</td><td>45 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>289</td><td>Guigang</td><td>Guangxi</td><td>45 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>290</td><td>Qinzhou</td><td>Guangxi</td><td>45 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>291</td><td>Anshan</td><td>Liaoning</td><td>45 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>292</td><td>Yingtan</td><td>Jiangxi</td><td>45 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>293</td><td>Jinan</td><td>Shandong</td><td>44 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>294</td><td>Shenyang</td><td>Liaoning</td><td>42 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>295</td><td>Laiyang</td><td>Shandong</td><td>42 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>296</td><td>Jinzhou</td><td>Liaoning</td><td>41 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>297</td><td>Lu'an</td><td>Anhui</td><td>40 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>298</td><td>Jinshi</td><td>Hunan</td><td>39 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>299</td><td>Jining</td><td>Shandong</td><td>39 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>300</td><td>Maoming</td><td>Guangdong</td><td>39 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>301</td><td>Fuqing</td><td>Fujian</td><td>38 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>302</td><td>Fengcheng</td><td>Jiangxi</td><td>37 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>303</td><td>Chizhou</td><td>Anhui</td><td>37 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>304</td><td>Zhuozhou</td><td>Hebei</td><td>37 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>305</td><td>Xiantao</td><td>Hubei</td><td>36 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>306</td><td>Rizhao</td><td>Shandong</td><td>36 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>307</td><td>Huaibei</td><td>Anhui</td><td>36 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>308</td><td>Liaocheng</td><td>Shandong</td><td>35 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>309</td><td>Huludao</td><td>Liaoning</td><td>35 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>310</td><td>Jiujiang</td><td>Jiangxi</td><td>34 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>311</td><td>Tangshan</td><td>Hebei</td><td>34 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>312</td><td>Xingtai</td><td>Hebei</td><td>34 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>313</td><td>Bozhou</td><td>Anhui</td><td>33 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>314</td><td>Hefei</td><td>Anhui</td><td>33 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>315</td><td>Tianmen</td><td>Hubei</td><td>33 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>316</td><td>Xiaogan</td><td>Hubei</td><td>33 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>317</td><td>Xuzhou</td><td>Jiangsu</td><td>33 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>318</td><td>Tongling</td><td>Anhui</td><td>33 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>319</td><td>Lanxi</td><td>Zhejiang</td><td>32 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>320</td><td>Ningde</td><td>Fujian</td><td>32 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>321</td><td>Anguo</td><td>Hebei</td><td>32 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>322</td><td>Xinyi</td><td>Jiangsu</td><td>32 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>323</td><td>Qianjiang</td><td>Hubei</td><td>31 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>324</td><td>Macau</td><td>Macau</td><td>31 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>325</td><td>Huainan</td><td>Anhui</td><td>30 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>326</td><td>Jingzhou</td><td>Hubei</td><td>29 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>327</td><td>Shouguang</td><td>Shandong</td><td>28 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>328</td><td>Hubei province-administered cities</td><td>Hubei</td><td>28 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>329</td><td>Xiangtan</td><td>Hunan</td><td>28 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>330</td><td>Yiyang</td><td>Hunan</td><td>28 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>331</td><td>Fuyang</td><td>Anhui</td><td>28 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>332</td><td>Qinhuangdao</td><td>Hebei</td><td>27 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>333</td><td>Suzhou</td><td>Anhui</td><td>26 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>334</td><td>Liaoyang</td><td>Liaoning</td><td>25 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>335</td><td>Jimo</td><td>Shandong</td><td>24 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>336</td><td>Nanchang</td><td>Jiangxi</td><td>23 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>337</td><td>Chaohu</td><td>Anhui</td><td>23 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>338</td><td>Ezhou</td><td>Hubei</td><td>23 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>339</td><td>Jizhou</td><td>Hebei</td><td>22 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>340</td><td>Suqian</td><td>Jiangsu</td><td>22 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>341</td><td>Hong Kong</td><td>Hong Kong</td><td>21 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>342</td><td>Wuxi</td><td>Jiangsu</td><td>19 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>343</td><td>Haikou</td><td>Hainan</td><td>19 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>344</td><td>Wenling</td><td>Zhejiang</td><td>19 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>345</td><td>Hengshui</td><td>Hebei</td><td>19 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>346</td><td>Xiamen</td><td>Fujian</td><td>18 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>347</td><td>Dezhou</td><td>Shandong</td><td>18 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>348</td><td>Fangchenggang</td><td>Guangxi</td><td>18 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>349</td><td>Xingcheng</td><td>Liaoning</td><td>17 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>350</td><td>Bengbu</td><td>Anhui</td><td>17 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>351</td><td>Yangjiang</td><td>Guangdong</td><td>17 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>352</td><td>Baoding</td><td>Hebei</td><td>16 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>353</td><td>Langfang</td><td>Hebei</td><td>16 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>354</td><td>Jiangyin</td><td>Jiangsu</td><td>16 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>355</td><td>Zhenjiang</td><td>Jiangsu</td><td>16 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>356</td><td>Sanya</td><td>Hainan</td><td>15 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>357</td><td>Wuhan</td><td>Hubei</td><td>15 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>358</td><td>Jingjiang</td><td>Jiangsu</td><td>15 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>359</td><td>Yizheng</td><td>Jiangsu</td><td>14 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>360</td><td>Beihai</td><td>Guangxi</td><td>14 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>361</td><td>Tianzhang</td><td>Anhui</td><td>14 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>362</td><td>Huizhou</td><td>Guangdong</td><td>14 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>363</td><td>Huangshi</td><td>Hubei</td><td>14 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>364</td><td>Yuyao</td><td>Zhejiang</td><td>13 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>365</td><td>Wenchang</td><td>Hainan</td><td>13 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>366</td><td>Binzhou</td><td>Shandong</td><td>13 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>367</td><td>Chaozhou</td><td>Guangdong</td><td>13 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>368</td><td>Rongcheng</td><td>Shandong</td><td>13 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>369</td><td>Dandong</td><td>Liaoning</td><td>12 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>370</td><td>Leling</td><td>Shandong</td><td>12 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>371</td><td>Lingshui</td><td>Hainan</td><td>12 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>372</td><td>Taipei</td><td>Taiwan</td><td>12 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>373</td><td>Wanning</td><td>Hainan</td><td>11 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>374</td><td>Linhai</td><td>Zhejiang</td><td>11 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>375</td><td>Changzhou</td><td>Jiangsu</td><td>11 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>376</td><td>Zhuanghe</td><td>Liaoning</td><td>11 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>377</td><td>Huai'an</td><td>Jiangsu</td><td>11 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>378</td><td>Fuzhou</td><td>Fujian</td><td>11 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>379</td><td>Yangzhou</td><td>Jiangsu</td><td>9 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>380</td><td>Kunshan</td><td>Jiangsu</td><td>9 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>381</td><td>Wenzhou</td><td>Zhejiang</td><td>9 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>382</td><td>Qionghai</td><td>Hainan</td><td>9 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>383</td><td>Shaoxing</td><td>Zhejiang</td><td>9 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>384</td><td>Jieyang</td><td>Guangdong</td><td>8 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>385</td><td>Hangzhou</td><td>Zhejiang</td><td>8 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>386</td><td>Zhanjiang</td><td>Guangdong</td><td>8 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>387</td><td>Kaohsiung</td><td>Taiwan</td><td>8 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>388</td><td>Cangzhou</td><td>Hebei</td><td>7 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>389</td><td>Zhuhai</td><td>Guangdong</td><td>7 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>390</td><td>Wuhu</td><td>Anhui</td><td>7 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>391</td><td>Shanghai</td><td>Shanghai</td><td>6 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>392</td><td>Nanjing</td><td>Jiangsu</td><td>6 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>393</td><td>Dalian</td><td>Liaoning</td><td>6 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>394</td><td>Ningbo</td><td>Zhejiang</td><td>6 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>395</td><td>Cixi</td><td>Zhejiang</td><td>6 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>396</td><td>Taizhou</td><td>Jiangsu</td><td>6 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>397</td><td>Panjin</td><td>Liaoning</td><td>6 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>398</td><td>Zhaoqing</td><td>Guangdong</td><td>6 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>399</td><td>Dongying</td><td>Shandong</td><td>5 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>400</td><td>Changshu</td><td>Jiangsu</td><td>5 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>401</td><td>Qingdao</td><td>Shandong</td><td>5 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>402</td><td>Dongguan</td><td>Guangdong</td><td>4 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>403</td><td>Zhongshan</td><td>Guangdong</td><td>4 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>404</td><td>Foshan</td><td>Guangdong</td><td>4 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>405</td><td>Nantong</td><td>Jiangsu</td><td>4 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>406</td><td>Jiaxing</td><td>Zhejiang</td><td>4 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>407</td><td>Quanzhou</td><td>Fujian</td><td>4 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>408</td><td>Zhoushan</td><td>Zhejiang</td><td>4 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>409</td><td>Yingkou</td><td>Liaoning</td><td>4 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>410</td><td>Taicang</td><td>Jiangsu</td><td>3 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>411</td><td>Jiangmen</td><td>Guangdong</td><td>2 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>412</td><td>Huzhou</td><td>Zhejiang</td><td>2 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>413</td><td>Yancheng</td><td>Jiangsu</td><td>2 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>414</td><td>Suzhou</td><td>Jiangsu</td><td>2 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>415</td><td>Ma'anshan</td><td>Anhui</td><td>2 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>416</td><td>Shantou</td><td>Guangdong</td><td>1 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>417</td><td>Guangzhou</td><td>Guangdong</td><td>0 m</td><td>0–200 m · low elevation</td></tr>
<tr><td>418</td><td>Tianjin</td><td>Tianjin</td><td>-4 m</td><td>Below sea level</td></tr>
</tbody>
</table>
</div>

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
