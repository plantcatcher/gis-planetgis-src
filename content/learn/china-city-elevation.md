---
slug: china-city-elevation
title: 418 座城，最高的不是拉萨：那曲 4512 米，天津低于海平面
summary: 把 418 座中国城市的中心点海拔排成一队，最高的是西藏那曲 4512 米，不是拉萨；最低的是天津 −4 米。240 座城落在 200 米以下，19 座城超过 2000 米。本文用统计图和完整表格，讲清这座城市的高度差从哪里来。
date: 2026-12-03
category: 地理基础
subject: 自然地理
tags: 城市海拔,中国地势,三级阶梯,那曲,拉萨,青藏高原,地理可视化,互动地图
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-03-learn-city-elevation-cover.jpg
tableSearch: true
takeaways: 那曲 4512 米居首，拉萨 3642 米排第四 | 240 座城在 200 米以下，占 57.4% | 19 座城超过 2000 米，西藏与青海占一半
---

> 想把 418 座城逐一放大看，打开[中国城市海拔地图](/maps/cn-city-elevation)：圆点大小随海拔升高，点城市出全国排名与省内城市，点省界看省域平均高度。本文把这些数字排开，解释中国地势的三级阶梯如何落到具体城市上。

把中国地图从西向东划一刀，城市的高度会掉下来一大截。这个变化在地形图上是渐变色带，在城市数据上是一串可以排序的数字。我们取 418 座城市的中心点海拔，按 Open-Meteo 的 Copernicus DEM 90 米网格采样，得到一张从 4512 米到 −4 米的榜单。最高那座城不是拉萨，是最先让人意外的答案。

## 一、先说口径：中心点海拔不等于全市海拔

城市不是一个点。拉萨市区南北狭长，河谷底部与两侧山脊相差上千米；重庆境内最高点与最低点相差超过 2500 米。用一个中心点的采样值代表整座城，必然丢掉这些起伏。

本文与地图使用同一口径：城市中心点的 DEM 采样海拔，约 90 米网格。这是近似值，不是政府公布的城市海拔，也不代表全市平均。高原城市与地形起伏大的城市，误差更明显。这个口径的好处是统一——418 座城用同一把尺子量，可以横向比较。

数据来自站内 437 城中心点坐标表（GCJ-02），先反解到 WGS84，再采样。剔除省份名条目与行政区简称重复后，补入中国香港、中国澳门、中国台湾 4 城，共 418 座，覆盖 34 个省级行政区。

## 二、最高的是那曲，不是拉萨

榜单前十被西藏、青海、云南包揽。那曲 4512 米排第一，比拉萨高 870 米。日喀则 3841 米、玉树 3689 米、拉萨 3642 米、山南 3560 米，依次排开。

:::chart bar
title: 城市海拔前 15：那曲 4512 米，拉萨排第四
items: 那曲=4512; 日喀则=3841; 玉树=3689; 拉萨=3642; 山南=3560; 迪庆=3281; 昌都=3245; 林芝=2997; 丽江=2940; 甘南=2893; 海南州=2853; 海东=2821; 伊犁=2438; 西宁=2307; 曲靖=2237
unit: 米
note: 418 座城市中心点采样值，非官方公布值。前 15 名中西藏 6 座、青海 3 座、云南 2 座。
:::

那曲位于羌塘高原腹地，城区坐落在海拔 4500 米左右的坦地上。拉萨在雅鲁藏布江支流拉萨河谷地，城区海拔比周边山地低得多。两个城市相距约 200 公里，海拔差接近 900 米。这个差值，是高原面与河谷地形共同作用的结果。

超过 3000 米的城市只有 7 座。超过 2000 米的有 19 座，占全部城市的 4.5%。

## 三、多数城市住在低处

418 座城里，240 座落在 200 米以下，占 57.4%。加上 200—500 米的 54 座，低海拔与丘陵合计 294 座，占 70.3%。海拔超过 1000 米的只有 123 座，不到三成。

:::chart bar
title: 418 座城的海拔分档：200 米以下有 240 座
items: 低于海平面=1; 0—200 米=240; 200—500 米=54; 500—1000 米=44; 1000—2000 米=60; 2000 米以上=19
unit: 座
note: 六档合计 418 座。低于海平面的只有天津一座，中心点采样值 −4 米。
:::

这个分布，和人口分布几乎重合。东部平原与盆地容纳了绝大多数城市，高原与山地城市数量少但海拔跨度大。中国地势西高东低的三级阶梯，在城市数量上表现为「低处密集、高处稀疏」。

## 四、省域均高：西藏 3633 米，天津 −4 米

把省内已收录城市的海拔取平均，得到省域均高。西藏 3633 米居首，青海 2918 米第二。甘肃 1745 米、云南 1569 米、宁夏 1454 米，进入前五。

:::chart bar
title: 省域平均海拔前 15：西藏 3633 米，青海 2918 米
items: 西藏=3633; 青海=2918; 甘肃=1745; 云南=1569; 宁夏=1454; 贵州=1144; 内蒙古=984; 山西=982; 新疆=879; 陕西=662; 四川=530; 吉林=302; 重庆=296; 黑龙江=191; 福建=157
unit: 米
note: 省域均高为本图已收录城市中心点海拔的平均值，不是全省地形平均海拔。重庆、上海、天津等直辖市只收录一个城市点。
:::

末位是天津 −4 米，上海 6 米，台湾 10 米。省域均高差异逼近 3640 米。不过这个排序受样本影响：重庆只有 1 座城市入表，北京也只有 1 座。样本少的省级单位，均高更接近单城海拔，不宜与样本多的省直接比较。

:::chart bar
title: 最低的 10 座城：天津 −4 米，广州 0 米
items: 天津=-4; 广州=0; 汕头=1; 马鞍山=2; 苏州=2; 盐城=2; 湖州=2; 江门=2; 太仓=3; 营口=4
unit: 米
note: 均为城市中心点 DEM 采样值。天津是 418 座城中唯一低于海平面的入表城市。
:::

## 五、2000 米以上的 19 座城，半数是藏族聚居区

海拔 2000 米以上的 19 座城市，分布在 7 个省级行政区。西藏 6 座、青海 4 座、云南 4 座，三地合计 14 座，占 73.7%。其余是甘肃 2 座，新疆、山西、宁夏各 1 座。

:::chart bar
title: 2000 米以上城市按省分布：西藏 6 座，青海与云南各 4 座
items: 西藏=6; 青海=4; 云南=4; 甘肃=2; 新疆=1; 山西=1; 宁夏=1
unit: 座
note: 19 座 2000 米以上城市的分省统计。山西的吕梁 2125 米、宁夏的固原 2101 米，是黄土高原上的代表。
:::

山西吕梁 2125 米、宁夏固原 2101 米，说明高海拔城市不只出现在青藏高原。这两座城位于黄土高原西部，地形切割强烈，城区坐落在相对完整的塬梁上。把它们与那曲放在同一张榜单，才能看出「高原」并不只有一种形态。

<div class="admin-table-wrapper">
<table>
<thead><tr><th>排名</th><th>省级行政区</th><th>省域均高</th><th>收录城市</th><th>省内最高城市</th></tr></thead>
<tbody>
<tr><td>1</td><td>西藏</td><td>3633 米</td><td>6</td><td>那曲 4512 米</td></tr>
<tr><td>2</td><td>青海</td><td>2918 米</td><td>4</td><td>玉树 3689 米</td></tr>
<tr><td>3</td><td>甘肃</td><td>1745 米</td><td>15</td><td>甘南 2893 米</td></tr>
<tr><td>4</td><td>云南</td><td>1569 米</td><td>24</td><td>迪庆 3281 米</td></tr>
<tr><td>5</td><td>宁夏</td><td>1454 米</td><td>5</td><td>固原 2101 米</td></tr>
<tr><td>6</td><td>贵州</td><td>1144 米</td><td>12</td><td>六盘水 1891 米</td></tr>
<tr><td>7</td><td>内蒙古</td><td>984 米</td><td>15</td><td>阿拉善 1664 米</td></tr>
<tr><td>8</td><td>山西</td><td>982 米</td><td>11</td><td>吕梁 2125 米</td></tr>
<tr><td>9</td><td>新疆</td><td>879 米</td><td>17</td><td>伊犁 2438 米</td></tr>
<tr><td>10</td><td>陕西</td><td>662 米</td><td>11</td><td>商洛 1448 米</td></tr>
<tr><td>11</td><td>四川</td><td>530 米</td><td>22</td><td>凉山 1524 米</td></tr>
<tr><td>12</td><td>吉林</td><td>302 米</td><td>13</td><td>通化 806 米</td></tr>
<tr><td>13</td><td>重庆</td><td>296 米</td><td>1</td><td>重庆 296 米</td></tr>
<tr><td>14</td><td>黑龙江</td><td>191 米</td><td>15</td><td>黑河 390 米</td></tr>
<tr><td>15</td><td>福建</td><td>157 米</td><td>14</td><td>三明 528 米</td></tr>
<tr><td>16</td><td>湖南</td><td>150 米</td><td>15</td><td>邵阳 370 米</td></tr>
<tr><td>17</td><td>河南</td><td>138 米</td><td>21</td><td>三门峡 768 米</td></tr>
<tr><td>18</td><td>湖北</td><td>130 米</td><td>18</td><td>恩施 1283 米</td></tr>
<tr><td>19</td><td>广西</td><td>119 米</td><td>14</td><td>河池 508 米</td></tr>
<tr><td>20</td><td>河北</td><td>115 米</td><td>18</td><td>承德 766 米</td></tr>
<tr><td>21</td><td>江西</td><td>102 米</td><td>13</td><td>赣州 378 米</td></tr>
<tr><td>22</td><td>辽宁</td><td>69 米</td><td>16</td><td>朝阳 327 米</td></tr>
<tr><td>23</td><td>广东</td><td>65 米</td><td>22</td><td>云浮 492 米</td></tr>
<tr><td>24</td><td>山东</td><td>63 米</td><td>25</td><td>泰安 207 米</td></tr>
<tr><td>25</td><td>北京</td><td>49 米</td><td>1</td><td>北京 49 米</td></tr>
<tr><td>26</td><td>安徽</td><td>49 米</td><td>19</td><td>黄山 162 米</td></tr>
<tr><td>27</td><td>浙江</td><td>36 米</td><td>18</td><td>乐清 181 米</td></tr>
<tr><td>28</td><td>海南</td><td>32 米</td><td>7</td><td>儋州 142 米</td></tr>
<tr><td>29</td><td>澳门</td><td>31 米</td><td>1</td><td>澳门 31 米</td></tr>
<tr><td>30</td><td>江苏</td><td>27 米</td><td>20</td><td>连云港 307 米</td></tr>
<tr><td>31</td><td>香港</td><td>21 米</td><td>1</td><td>香港 21 米</td></tr>
<tr><td>32</td><td>台湾</td><td>10 米</td><td>2</td><td>台北 12 米</td></tr>
<tr><td>33</td><td>上海</td><td>6 米</td><td>1</td><td>上海 6 米</td></tr>
<tr><td>34</td><td>天津</td><td>-4 米</td><td>1</td><td>天津 -4 米</td></tr>
</tbody>
</table>
</div>

<div class="admin-table-wrapper">
<table>
<thead><tr><th>全国排名</th><th>城市</th><th>省级行政区</th><th>中心点海拔</th><th>海拔分档</th></tr></thead>
<tbody>
<tr><td>1</td><td>那曲</td><td>西藏</td><td>4512 米</td><td>2000 米以上·高山</td></tr>
<tr><td>2</td><td>日喀则</td><td>西藏</td><td>3841 米</td><td>2000 米以上·高山</td></tr>
<tr><td>3</td><td>玉树</td><td>青海</td><td>3689 米</td><td>2000 米以上·高山</td></tr>
<tr><td>4</td><td>拉萨</td><td>西藏</td><td>3642 米</td><td>2000 米以上·高山</td></tr>
<tr><td>5</td><td>山南</td><td>西藏</td><td>3560 米</td><td>2000 米以上·高山</td></tr>
<tr><td>6</td><td>迪庆</td><td>云南</td><td>3281 米</td><td>2000 米以上·高山</td></tr>
<tr><td>7</td><td>昌都</td><td>西藏</td><td>3245 米</td><td>2000 米以上·高山</td></tr>
<tr><td>8</td><td>林芝</td><td>西藏</td><td>2997 米</td><td>2000 米以上·高山</td></tr>
<tr><td>9</td><td>丽江</td><td>云南</td><td>2940 米</td><td>2000 米以上·高山</td></tr>
<tr><td>10</td><td>甘南</td><td>甘肃</td><td>2893 米</td><td>2000 米以上·高山</td></tr>
<tr><td>11</td><td>海南州</td><td>青海</td><td>2853 米</td><td>2000 米以上·高山</td></tr>
<tr><td>12</td><td>海东</td><td>青海</td><td>2821 米</td><td>2000 米以上·高山</td></tr>
<tr><td>13</td><td>伊犁</td><td>新疆</td><td>2438 米</td><td>2000 米以上·高山</td></tr>
<tr><td>14</td><td>西宁</td><td>青海</td><td>2307 米</td><td>2000 米以上·高山</td></tr>
<tr><td>15</td><td>曲靖</td><td>云南</td><td>2237 米</td><td>2000 米以上·高山</td></tr>
<tr><td>16</td><td>楚雄</td><td>云南</td><td>2203 米</td><td>2000 米以上·高山</td></tr>
<tr><td>17</td><td>吕梁</td><td>山西</td><td>2125 米</td><td>2000 米以上·高山</td></tr>
<tr><td>18</td><td>定西</td><td>甘肃</td><td>2125 米</td><td>2000 米以上·高山</td></tr>
<tr><td>19</td><td>固原</td><td>宁夏</td><td>2101 米</td><td>2000 米以上·高山</td></tr>
<tr><td>20</td><td>大理</td><td>云南</td><td>1977 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>21</td><td>酒泉</td><td>甘肃</td><td>1914 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>22</td><td>昆明</td><td>云南</td><td>1900 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>23</td><td>六盘水</td><td>贵州</td><td>1891 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>24</td><td>临夏</td><td>甘肃</td><td>1888 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>25</td><td>兰州</td><td>甘肃</td><td>1858 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>26</td><td>白银</td><td>甘肃</td><td>1799 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>27</td><td>楚雄州</td><td>云南</td><td>1786 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>28</td><td>临沧</td><td>云南</td><td>1746 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>29</td><td>昭通</td><td>云南</td><td>1729 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>30</td><td>毕节</td><td>贵州</td><td>1725 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>31</td><td>金昌</td><td>甘肃</td><td>1725 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>32</td><td>玉溪</td><td>云南</td><td>1723 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>33</td><td>个旧</td><td>云南</td><td>1697 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>34</td><td>文山壮族</td><td>云南</td><td>1667 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>35</td><td>嘉峪关</td><td>甘肃</td><td>1665 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>36</td><td>阿拉善</td><td>内蒙古</td><td>1664 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>37</td><td>天水</td><td>甘肃</td><td>1625 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>38</td><td>中卫</td><td>宁夏</td><td>1598 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>39</td><td>朔州</td><td>山西</td><td>1591 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>40</td><td>陇南</td><td>甘肃</td><td>1590 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>41</td><td>平凉</td><td>甘肃</td><td>1542 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>42</td><td>凉山</td><td>四川</td><td>1524 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>43</td><td>张掖</td><td>甘肃</td><td>1481 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>44</td><td>武威</td><td>甘肃</td><td>1475 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>45</td><td>乌兰察布</td><td>内蒙古</td><td>1471 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>46</td><td>商洛</td><td>陕西</td><td>1448 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>47</td><td>庆阳</td><td>甘肃</td><td>1447 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>48</td><td>弥勒</td><td>云南</td><td>1437 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>49</td><td>鄂尔多斯</td><td>内蒙古</td><td>1412 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>50</td><td>和田</td><td>新疆</td><td>1382 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>51</td><td>吴忠</td><td>宁夏</td><td>1361 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>52</td><td>安顺</td><td>贵州</td><td>1320 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>53</td><td>红河州</td><td>云南</td><td>1314 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>54</td><td>喀什</td><td>新疆</td><td>1301 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>55</td><td>红河</td><td>云南</td><td>1295 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>56</td><td>普洱</td><td>云南</td><td>1294 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>57</td><td>文山</td><td>云南</td><td>1289 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>58</td><td>恩施</td><td>湖北</td><td>1283 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>59</td><td>忻州</td><td>山西</td><td>1281 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>60</td><td>黔西南</td><td>贵州</td><td>1254 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>61</td><td>其它</td><td>内蒙古</td><td>1246 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>62</td><td>铜仁</td><td>贵州</td><td>1208 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>63</td><td>榆林</td><td>陕西</td><td>1198 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>64</td><td>贵阳</td><td>贵州</td><td>1182 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>65</td><td>蒙自</td><td>云南</td><td>1162 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>66</td><td>敦煌</td><td>甘肃</td><td>1143 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>67</td><td>遵义</td><td>贵州</td><td>1136 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>68</td><td>延安</td><td>陕西</td><td>1112 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>69</td><td>银川</td><td>宁夏</td><td>1112 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>70</td><td>阿克苏</td><td>新疆</td><td>1111 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>71</td><td>乌海</td><td>内蒙古</td><td>1100 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>72</td><td>包头</td><td>内蒙古</td><td>1099 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>73</td><td>石嘴山</td><td>宁夏</td><td>1098 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>74</td><td>呼和浩特</td><td>内蒙古</td><td>1058 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>75</td><td>开远</td><td>云南</td><td>1054 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>76</td><td>大同</td><td>山西</td><td>1035 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>77</td><td>巴彦淖尔</td><td>内蒙古</td><td>1033 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>78</td><td>阿拉尔</td><td>新疆</td><td>1014 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>79</td><td>攀枝花</td><td>四川</td><td>1010 米</td><td>1000—2000 米·高原</td></tr>
<tr><td>80</td><td>锡林浩特</td><td>内蒙古</td><td>996 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>81</td><td>锡林郭勒</td><td>内蒙古</td><td>993 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>82</td><td>独山</td><td>贵州</td><td>984 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>83</td><td>巴州</td><td>新疆</td><td>945 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>84</td><td>巴音郭楞蒙古</td><td>新疆</td><td>930 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>85</td><td>德宏</td><td>云南</td><td>929 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>86</td><td>雅安</td><td>四川</td><td>906 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>87</td><td>长治</td><td>山西</td><td>902 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>88</td><td>景洪</td><td>云南</td><td>881 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>89</td><td>福泉</td><td>贵州</td><td>877 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>90</td><td>阿勒泰</td><td>新疆</td><td>855 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>91</td><td>怒江</td><td>云南</td><td>829 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>92</td><td>霍林郭勒</td><td>内蒙古</td><td>828 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>93</td><td>通化</td><td>吉林</td><td>806 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>94</td><td>乌鲁木齐</td><td>新疆</td><td>801 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>95</td><td>黔南</td><td>贵州</td><td>793 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>96</td><td>太原</td><td>山西</td><td>785 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>97</td><td>晋中</td><td>山西</td><td>774 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>98</td><td>白山</td><td>吉林</td><td>773 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>99</td><td>三门峡</td><td>河南</td><td>768 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>100</td><td>哈密</td><td>新疆</td><td>768 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>101</td><td>承德</td><td>河北</td><td>766 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>102</td><td>晋城</td><td>山西</td><td>765 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>103</td><td>广元</td><td>四川</td><td>751 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>104</td><td>保山</td><td>云南</td><td>727 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>105</td><td>张家口</td><td>河北</td><td>716 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>106</td><td>赤峰</td><td>内蒙古</td><td>715 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>107</td><td>阳泉</td><td>山西</td><td>693 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>108</td><td>凯里</td><td>贵州</td><td>679 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>109</td><td>黔东南</td><td>贵州</td><td>679 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>110</td><td>呼伦贝尔</td><td>内蒙古</td><td>654 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>111</td><td>昌吉</td><td>新疆</td><td>579 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>112</td><td>宝鸡</td><td>陕西</td><td>569 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>113</td><td>西双版纳</td><td>云南</td><td>561 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>114</td><td>塔城</td><td>新疆</td><td>555 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>115</td><td>江油</td><td>四川</td><td>540 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>116</td><td>什邡</td><td>四川</td><td>530 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>117</td><td>三明</td><td>福建</td><td>528 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>118</td><td>汉中</td><td>陕西</td><td>517 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>119</td><td>咸阳</td><td>陕西</td><td>515 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>120</td><td>北屯</td><td>新疆</td><td>513 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>121</td><td>博尔塔拉蒙古</td><td>新疆</td><td>513 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>122</td><td>绵阳</td><td>四川</td><td>512 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>123</td><td>河池</td><td>广西</td><td>508 米</td><td>500—1000 米·高原过渡</td></tr>
<tr><td>124</td><td>德阳</td><td>四川</td><td>495 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>125</td><td>成都</td><td>四川</td><td>494 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>126</td><td>巴中</td><td>四川</td><td>493 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>127</td><td>云浮</td><td>广东</td><td>492 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>128</td><td>石河子</td><td>新疆</td><td>467 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>129</td><td>临汾</td><td>山西</td><td>456 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>130</td><td>达州</td><td>四川</td><td>445 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>131</td><td>韩城</td><td>陕西</td><td>444 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>132</td><td>眉山</td><td>四川</td><td>439 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>133</td><td>简阳</td><td>四川</td><td>439 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>134</td><td>龙岩</td><td>福建</td><td>437 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>135</td><td>铜川</td><td>陕西</td><td>416 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>136</td><td>西安</td><td>陕西</td><td>413 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>137</td><td>运城</td><td>山西</td><td>395 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>138</td><td>乐山</td><td>四川</td><td>392 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>139</td><td>黑河</td><td>黑龙江</td><td>390 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>140</td><td>吐鲁番</td><td>新疆</td><td>389 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>141</td><td>牡丹江</td><td>黑龙江</td><td>378 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>142</td><td>赣州</td><td>江西</td><td>378 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>143</td><td>克拉玛依</td><td>新疆</td><td>374 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>144</td><td>邵阳</td><td>湖南</td><td>370 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>145</td><td>广安</td><td>四川</td><td>367 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>146</td><td>内江</td><td>四川</td><td>366 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>147</td><td>渭南</td><td>陕西</td><td>361 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>148</td><td>资阳</td><td>四川</td><td>360 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>149</td><td>自贡</td><td>四川</td><td>358 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>150</td><td>湘西</td><td>湖南</td><td>342 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>151</td><td>泸州</td><td>四川</td><td>337 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>152</td><td>朝阳</td><td>辽宁</td><td>327 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>153</td><td>梅河口</td><td>吉林</td><td>323 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>154</td><td>磐石</td><td>吉林</td><td>316 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>155</td><td>武夷山</td><td>福建</td><td>314 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>156</td><td>林州</td><td>河南</td><td>310 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>157</td><td>连云港</td><td>江苏</td><td>307 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>158</td><td>十堰</td><td>湖北</td><td>303 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>159</td><td>怀化</td><td>湖南</td><td>302 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>160</td><td>南充</td><td>四川</td><td>300 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>161</td><td>宜宾</td><td>四川</td><td>297 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>162</td><td>遂宁</td><td>四川</td><td>296 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>163</td><td>重庆</td><td>重庆</td><td>296 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>164</td><td>兴安</td><td>内蒙古</td><td>290 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>165</td><td>安康</td><td>陕西</td><td>289 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>166</td><td>蛟河</td><td>吉林</td><td>278 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>167</td><td>张家界</td><td>湖南</td><td>277 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>168</td><td>辽源</td><td>吉林</td><td>275 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>169</td><td>上饶</td><td>江西</td><td>236 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>170</td><td>河源</td><td>广东</td><td>236 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>171</td><td>伊春</td><td>黑龙江</td><td>233 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>172</td><td>长春</td><td>吉林</td><td>222 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>173</td><td>桂林</td><td>广西</td><td>211 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>174</td><td>七台河</td><td>黑龙江</td><td>209 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>175</td><td>泰安</td><td>山东</td><td>207 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>176</td><td>莱芜</td><td>山东</td><td>207 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>177</td><td>通辽</td><td>内蒙古</td><td>202 米</td><td>200—500 米·丘陵</td></tr>
<tr><td>178</td><td>五常</td><td>黑龙江</td><td>199 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>179</td><td>南平</td><td>福建</td><td>198 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>180</td><td>鸡西</td><td>黑龙江</td><td>196 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>181</td><td>洛阳</td><td>河南</td><td>192 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>182</td><td>鹤岗</td><td>黑龙江</td><td>192 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>183</td><td>本溪</td><td>辽宁</td><td>189 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>184</td><td>烟台</td><td>山东</td><td>188 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>185</td><td>阜新</td><td>辽宁</td><td>187 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>186</td><td>漳州</td><td>福建</td><td>182 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>187</td><td>乐清</td><td>浙江</td><td>181 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>188</td><td>崇左</td><td>广西</td><td>181 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>189</td><td>双鸭山</td><td>黑龙江</td><td>180 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>190</td><td>延边</td><td>吉林</td><td>180 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>191</td><td>延吉</td><td>吉林</td><td>177 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>192</td><td>四平</td><td>吉林</td><td>174 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>193</td><td>娄底</td><td>湖南</td><td>169 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>194</td><td>河南直管</td><td>河南</td><td>167 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>195</td><td>黄山</td><td>安徽</td><td>162 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>196</td><td>安达</td><td>黑龙江</td><td>157 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>197</td><td>齐齐哈尔</td><td>黑龙江</td><td>153 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>198</td><td>安庆</td><td>安徽</td><td>149 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>199</td><td>梅州</td><td>广东</td><td>148 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>200</td><td>济源</td><td>河南</td><td>148 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>201</td><td>宣城</td><td>安徽</td><td>145 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>202</td><td>莆田</td><td>福建</td><td>145 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>203</td><td>白城</td><td>吉林</td><td>143 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>204</td><td>荥阳</td><td>河南</td><td>143 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>205</td><td>郴州</td><td>湖南</td><td>143 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>206</td><td>儋州</td><td>海南</td><td>142 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>207</td><td>大庆</td><td>黑龙江</td><td>141 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>208</td><td>景德镇</td><td>江西</td><td>141 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>209</td><td>南阳</td><td>河南</td><td>138 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>210</td><td>永州</td><td>湖南</td><td>138 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>211</td><td>绥化</td><td>黑龙江</td><td>138 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>212</td><td>松原</td><td>吉林</td><td>135 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>213</td><td>岳阳</td><td>湖南</td><td>126 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>214</td><td>哈尔滨</td><td>黑龙江</td><td>125 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>215</td><td>南安</td><td>福建</td><td>124 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>216</td><td>双辽</td><td>吉林</td><td>121 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>217</td><td>威海</td><td>山东</td><td>119 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>218</td><td>柳州</td><td>广西</td><td>119 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>219</td><td>深圳</td><td>广东</td><td>118 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>220</td><td>韶关</td><td>广东</td><td>117 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>221</td><td>百色</td><td>广西</td><td>114 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>222</td><td>贺州</td><td>广西</td><td>113 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>223</td><td>佳木斯</td><td>黑龙江</td><td>110 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>224</td><td>萍乡</td><td>江西</td><td>107 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>225</td><td>焦作</td><td>河南</td><td>106 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>226</td><td>平顶山</td><td>河南</td><td>104 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>227</td><td>建瓯</td><td>福建</td><td>103 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>228</td><td>台州</td><td>浙江</td><td>100 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>229</td><td>郑州</td><td>河南</td><td>100 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>230</td><td>常德</td><td>湖南</td><td>98 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>231</td><td>安阳</td><td>河南</td><td>96 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>232</td><td>宜昌</td><td>湖北</td><td>93 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>233</td><td>南宁</td><td>广西</td><td>91 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>234</td><td>来宾</td><td>广西</td><td>87 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>235</td><td>鹤壁</td><td>河南</td><td>86 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>236</td><td>抚顺</td><td>辽宁</td><td>85 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>237</td><td>许昌</td><td>河南</td><td>82 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>238</td><td>潍坊</td><td>山东</td><td>80 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>239</td><td>株洲</td><td>湖南</td><td>79 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>240</td><td>邹城</td><td>山东</td><td>78 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>241</td><td>临沂</td><td>山东</td><td>77 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>242</td><td>吉安</td><td>江西</td><td>77 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>243</td><td>枣庄</td><td>山东</td><td>76 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>244</td><td>随州</td><td>湖北</td><td>76 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>245</td><td>咸宁</td><td>湖北</td><td>75 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>246</td><td>新乡</td><td>河南</td><td>74 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>247</td><td>新余</td><td>江西</td><td>73 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>248</td><td>开封</td><td>河南</td><td>72 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>249</td><td>抚州</td><td>江西</td><td>72 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>250</td><td>清远</td><td>广东</td><td>72 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>251</td><td>石家庄</td><td>河北</td><td>70 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>252</td><td>荆门</td><td>湖北</td><td>70 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>253</td><td>汕尾</td><td>广东</td><td>69 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>254</td><td>义乌</td><td>浙江</td><td>68 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>255</td><td>玉林</td><td>广西</td><td>68 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>256</td><td>襄阳</td><td>湖北</td><td>68 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>257</td><td>衢州</td><td>浙江</td><td>66 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>258</td><td>铁岭</td><td>辽宁</td><td>66 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>259</td><td>黄冈</td><td>湖北</td><td>66 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>260</td><td>晋江</td><td>福建</td><td>65 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>261</td><td>富锦</td><td>黑龙江</td><td>64 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>262</td><td>曲阜</td><td>山东</td><td>64 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>263</td><td>麻城</td><td>湖北</td><td>62 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>264</td><td>丽水</td><td>浙江</td><td>61 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>265</td><td>宁国</td><td>安徽</td><td>61 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>266</td><td>漯河</td><td>河南</td><td>59 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>267</td><td>衡阳</td><td>湖南</td><td>59 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>268</td><td>定州</td><td>河北</td><td>58 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>269</td><td>莱西</td><td>山东</td><td>58 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>270</td><td>唐⼭</td><td>河北</td><td>55 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>271</td><td>邯郸</td><td>河北</td><td>55 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>272</td><td>驻马店</td><td>河南</td><td>55 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>273</td><td>迁安</td><td>河北</td><td>54 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>274</td><td>遵化</td><td>河北</td><td>54 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>275</td><td>信阳</td><td>河南</td><td>53 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>276</td><td>金华</td><td>浙江</td><td>52 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>277</td><td>宜春</td><td>江西</td><td>51 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>278</td><td>濮阳</td><td>河南</td><td>51 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>279</td><td>贵溪</td><td>江西</td><td>51 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>280</td><td>菏泽</td><td>山东</td><td>50 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>281</td><td>长沙</td><td>湖南</td><td>50 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>282</td><td>北京</td><td>北京</td><td>49 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>283</td><td>商丘</td><td>河南</td><td>48 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>284</td><td>淄博</td><td>山东</td><td>48 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>285</td><td>滁州</td><td>安徽</td><td>48 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>286</td><td>梧州</td><td>广西</td><td>47 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>287</td><td>高州</td><td>广东</td><td>47 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>288</td><td>周口</td><td>河南</td><td>45 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>289</td><td>贵港</td><td>广西</td><td>45 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>290</td><td>钦州</td><td>广西</td><td>45 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>291</td><td>鞍山</td><td>辽宁</td><td>45 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>292</td><td>鹰潭</td><td>江西</td><td>45 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>293</td><td>济南</td><td>山东</td><td>44 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>294</td><td>沈阳</td><td>辽宁</td><td>42 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>295</td><td>莱阳</td><td>山东</td><td>42 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>296</td><td>锦州</td><td>辽宁</td><td>41 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>297</td><td>六安</td><td>安徽</td><td>40 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>298</td><td>津市</td><td>湖南</td><td>39 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>299</td><td>济宁</td><td>山东</td><td>39 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>300</td><td>茂名</td><td>广东</td><td>39 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>301</td><td>福清</td><td>福建</td><td>38 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>302</td><td>丰城</td><td>江西</td><td>37 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>303</td><td>池州</td><td>安徽</td><td>37 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>304</td><td>涿州</td><td>河北</td><td>37 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>305</td><td>仙桃</td><td>湖北</td><td>36 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>306</td><td>日照</td><td>山东</td><td>36 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>307</td><td>淮北</td><td>安徽</td><td>36 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>308</td><td>聊城</td><td>山东</td><td>35 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>309</td><td>葫芦岛</td><td>辽宁</td><td>35 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>310</td><td>九江</td><td>江西</td><td>34 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>311</td><td>唐山</td><td>河北</td><td>34 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>312</td><td>邢台</td><td>河北</td><td>34 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>313</td><td>亳州</td><td>安徽</td><td>33 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>314</td><td>合肥</td><td>安徽</td><td>33 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>315</td><td>天门</td><td>湖北</td><td>33 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>316</td><td>孝感</td><td>湖北</td><td>33 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>317</td><td>徐州</td><td>江苏</td><td>33 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>318</td><td>铜陵</td><td>安徽</td><td>33 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>319</td><td>兰溪</td><td>浙江</td><td>32 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>320</td><td>宁德</td><td>福建</td><td>32 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>321</td><td>安国</td><td>河北</td><td>32 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>322</td><td>新沂</td><td>江苏</td><td>32 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>323</td><td>潜江</td><td>湖北</td><td>31 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>324</td><td>澳门</td><td>澳门</td><td>31 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>325</td><td>淮南</td><td>安徽</td><td>30 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>326</td><td>荆州</td><td>湖北</td><td>29 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>327</td><td>寿光</td><td>山东</td><td>28 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>328</td><td>湖北直管</td><td>湖北</td><td>28 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>329</td><td>湘潭</td><td>湖南</td><td>28 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>330</td><td>益阳</td><td>湖南</td><td>28 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>331</td><td>阜阳</td><td>安徽</td><td>28 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>332</td><td>秦皇岛</td><td>河北</td><td>27 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>333</td><td>宿州</td><td>安徽</td><td>26 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>334</td><td>辽阳</td><td>辽宁</td><td>25 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>335</td><td>即墨</td><td>山东</td><td>24 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>336</td><td>南昌</td><td>江西</td><td>23 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>337</td><td>巢湖</td><td>安徽</td><td>23 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>338</td><td>鄂州</td><td>湖北</td><td>23 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>339</td><td>冀州</td><td>河北</td><td>22 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>340</td><td>宿迁</td><td>江苏</td><td>22 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>341</td><td>香港</td><td>香港</td><td>21 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>342</td><td>无锡</td><td>江苏</td><td>19 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>343</td><td>海口</td><td>海南</td><td>19 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>344</td><td>温岭</td><td>浙江</td><td>19 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>345</td><td>衡水</td><td>河北</td><td>19 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>346</td><td>厦门</td><td>福建</td><td>18 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>347</td><td>德州</td><td>山东</td><td>18 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>348</td><td>防城港</td><td>广西</td><td>18 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>349</td><td>兴城</td><td>辽宁</td><td>17 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>350</td><td>蚌埠</td><td>安徽</td><td>17 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>351</td><td>阳江</td><td>广东</td><td>17 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>352</td><td>保定</td><td>河北</td><td>16 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>353</td><td>廊坊</td><td>河北</td><td>16 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>354</td><td>江阴</td><td>江苏</td><td>16 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>355</td><td>镇江</td><td>江苏</td><td>16 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>356</td><td>三亚</td><td>海南</td><td>15 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>357</td><td>武汉</td><td>湖北</td><td>15 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>358</td><td>靖江</td><td>江苏</td><td>15 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>359</td><td>仪征</td><td>江苏</td><td>14 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>360</td><td>北海</td><td>广西</td><td>14 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>361</td><td>天长</td><td>安徽</td><td>14 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>362</td><td>惠州</td><td>广东</td><td>14 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>363</td><td>黄石</td><td>湖北</td><td>14 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>364</td><td>余姚</td><td>浙江</td><td>13 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>365</td><td>文昌</td><td>海南</td><td>13 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>366</td><td>滨州</td><td>山东</td><td>13 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>367</td><td>潮州</td><td>广东</td><td>13 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>368</td><td>荣成</td><td>山东</td><td>13 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>369</td><td>丹东</td><td>辽宁</td><td>12 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>370</td><td>乐陵</td><td>山东</td><td>12 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>371</td><td>陵水</td><td>海南</td><td>12 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>372</td><td>台北</td><td>台湾</td><td>12 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>373</td><td>万宁</td><td>海南</td><td>11 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>374</td><td>临海</td><td>浙江</td><td>11 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>375</td><td>常州</td><td>江苏</td><td>11 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>376</td><td>庄河</td><td>辽宁</td><td>11 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>377</td><td>淮安</td><td>江苏</td><td>11 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>378</td><td>福州</td><td>福建</td><td>11 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>379</td><td>扬州</td><td>江苏</td><td>9 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>380</td><td>昆山</td><td>江苏</td><td>9 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>381</td><td>温州</td><td>浙江</td><td>9 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>382</td><td>琼海</td><td>海南</td><td>9 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>383</td><td>绍兴</td><td>浙江</td><td>9 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>384</td><td>揭阳</td><td>广东</td><td>8 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>385</td><td>杭州</td><td>浙江</td><td>8 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>386</td><td>湛江</td><td>广东</td><td>8 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>387</td><td>高雄</td><td>台湾</td><td>8 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>388</td><td>沧州</td><td>河北</td><td>7 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>389</td><td>珠海</td><td>广东</td><td>7 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>390</td><td>芜湖</td><td>安徽</td><td>7 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>391</td><td>上海</td><td>上海</td><td>6 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>392</td><td>南京</td><td>江苏</td><td>6 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>393</td><td>大连</td><td>辽宁</td><td>6 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>394</td><td>宁波</td><td>浙江</td><td>6 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>395</td><td>慈溪</td><td>浙江</td><td>6 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>396</td><td>泰州</td><td>江苏</td><td>6 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>397</td><td>盘锦</td><td>辽宁</td><td>6 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>398</td><td>肇庆</td><td>广东</td><td>6 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>399</td><td>东营</td><td>山东</td><td>5 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>400</td><td>常熟</td><td>江苏</td><td>5 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>401</td><td>青岛</td><td>山东</td><td>5 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>402</td><td>东莞</td><td>广东</td><td>4 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>403</td><td>中山</td><td>广东</td><td>4 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>404</td><td>佛山</td><td>广东</td><td>4 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>405</td><td>南通</td><td>江苏</td><td>4 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>406</td><td>嘉兴</td><td>浙江</td><td>4 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>407</td><td>泉州</td><td>福建</td><td>4 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>408</td><td>舟山</td><td>浙江</td><td>4 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>409</td><td>营口</td><td>辽宁</td><td>4 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>410</td><td>太仓</td><td>江苏</td><td>3 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>411</td><td>江门</td><td>广东</td><td>2 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>412</td><td>湖州</td><td>浙江</td><td>2 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>413</td><td>盐城</td><td>江苏</td><td>2 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>414</td><td>苏州</td><td>江苏</td><td>2 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>415</td><td>马鞍山</td><td>安徽</td><td>2 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>416</td><td>汕头</td><td>广东</td><td>1 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>417</td><td>广州</td><td>广东</td><td>0 米</td><td>0—200 米·低海拔</td></tr>
<tr><td>418</td><td>天津</td><td>天津</td><td>-4 米</td><td>低于海平面</td></tr>
</tbody>
</table>
</div>

## 六、常见问题

<details>
<summary>为什么拉萨不是最高？</summary>

拉萨城区在拉萨河谷地，海拔约 3650 米。那曲在羌塘高原腹地，城区海拔约 4500 米。河谷与高原面的地形差别，让两座相距约 200 公里的城市差了近 900 米。
</details>

<details>
<summary>天津 −4 米是真的吗？</summary>

是本图口径下的采样值。天津中心点落在接近海平面的极低处。这个数是 90 米网格的近似采样，不是官方公布值。中国陆地最低点是吐鲁番盆地艾丁湖，约 −154 米，不在城市中心点采样范围内。
</details>

<details>
<summary>省域均高能代表全省地形吗？</summary>

不能。省域均高只对本图已收录的城市中心点取平均，样本数量差很多。西藏 6 座、重庆 1 座，两者不可直接比较。全省地形平均海拔需要规则格网统计，口径不同。
</details>

<details>
<summary>这些数字能用于工程或导航吗？</summary>

不能。DEM 采样值有网格误差，城市中心点也不等于具体地址。工程、导航、测绘用途请使用官方测绘成果与自然资源部标准地图。
</details>

## 延伸阅读

- [中国城市海拔地图](/maps/cn-city-elevation)：418 座城市，点开看全国排名与省内城市，支持按城市名、省份或海拔数值搜索。
- [地图详情页](/maps/cn-city-elevation/)：数据口径、功能说明与常见问题。
