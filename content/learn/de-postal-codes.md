---
slug: de-postal-codes
title: 德国邮政编码表（8,320 个 PLZ）：按州、两位邮政区、城市查询
summary: 德国 16 个联邦州与 96 个两位邮政区的 PLZ 全表，讲清 5 位纯数字规则、Leitregion 编号、州与号段的差别，以及与中美日英邮编的对照。
date: 2026-12-07
updated: 2026-12-07
category: 地理基础
subject: 人文地理
tags: 德国邮政编码,德国邮编,PLZ,Postleitzahl,Leitregion,邮编查询,地理编码
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-de-postal-codes-cover.jpg
tableSearch: true
tableSearchPlaceholder: 输入 PLZ、两位区号或城市，如 10115 / 80 / München
---

> 数据快照：**2026-12-07**（GeoNames 派生德语区邮编表）。收录德国 **8,320 个**州内 PLZ，覆盖 **16 个**联邦州、**96 个**两位邮政区与 **14,235 个**地名。顶部搜索框可输入 5 位 PLZ（如 `10115`）、两位区号（如 `80`）或城市名（如 `München`）。

> 想看成图？打开[德国邮政编码互动地图](/maps/de-postal-codes)：16 个州按四大地理分区着色，输入 PLZ 即可定位；点开一个州还能看它的两位邮政区与主要城市。

## 一、德国 PLZ 怎么读

德国邮编叫 **PLZ**（Postleitzahl），是 5 位纯数字，没有空格、没有字母。写法比英国简单，但两位区号的信息量很大。

<code>10115</code> → <code>10</code> 是柏林邮政区，<code>115</code> 是区内投递段。前两位叫 **Leitregion**（邮政区），全国 96 个；后三位定具体投递区。

**四条要点：**

- **前两位定大区。** `01—09` 覆盖萨克森与图林根东部，`10/12` 是柏林周边，`20—22` 汉堡，`50/51` 科隆，`80/81` 慕尼黑。大城市的邮政区常常只占两位中的一位，郊区再用相邻号段。
- **邮政区不等于州界。** 同一个两位邮政区可能跨州，例如 `39` 跨萨克森-安哈尔特与萨克森；同一州也含多个邮政区。做 GIS 分析时不能把号段直接当行政界。
- **没有 ZIP+4 那种后缀。** 德国不设 PLZ+4，地址精度靠街道与门牌号，不靠扩展邮编。
- **写地址时 PLZ 放在城市名前。** 标准格式是「街道 门牌号，PLZ 城市」，如 `Unter den Linden 1, 10117 Berlin`。

**一个常见坑：** 德国、奥地利、瑞士都用 5 位纯数字邮编。跨国地址必须带国名或国别码，否则 `10115` 既可能是柏林，也可能被当成其他德语区城市的号码。

## 二、四大地理分组

本页与互动地图用同一套分组：北部、西部、南部、东部。这是**为浏览方便的编辑分组**，不是德国官方统计口径。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>分组</th><th>州数</th><th>PLZ 数</th><th>地名数</th></tr>
  </thead>
  <tbody>
    <tr><td>北部</td><td>5</td><td>1,614</td><td>3,785</td></tr>
    <tr><td>西部</td><td>4</td><td>2,152</td><td>3,144</td></tr>
    <tr><td>南部</td><td>2</td><td>3,285</td><td>3,233</td></tr>
    <tr><td>东部</td><td>5</td><td>1,269</td><td>4,073</td></tr>
  </tbody>
</table>
</div>

## 三、16 个联邦州对照表

`代表 PLZ` 取州府所在城市的最小 PLZ；`地名数` 按州内去重的 `place` 字段统计；`PLZ 数` 与 `两位区数` 由快照实测。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>缩写</th><th>中文州名</th><th>德文州名</th><th>分组</th><th>PLZ 数</th><th>地名数</th><th>两位区数</th><th>代表 PLZ</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HB</code></td><td>不来梅州</td><td>Bremen</td><td>北部</td><td>41</td><td>2</td><td>2</td><td><code>28195</code></td></tr>
    <tr><td><code>HH</code></td><td>汉堡州</td><td>Hamburg</td><td>北部</td><td>101</td><td>105</td><td>4</td><td><code>20038</code></td></tr>
    <tr><td><code>MV</code></td><td>梅克伦堡-前波美拉尼亚州</td><td>Mecklenburg-Vorpommern</td><td>北部</td><td>196</td><td>947</td><td>4</td><td><code>19053</code></td></tr>
    <tr><td><code>NI</code></td><td>下萨克森州</td><td>Niedersachsen</td><td>北部</td><td>824</td><td>1,612</td><td>13</td><td><code>30159</code></td></tr>
    <tr><td><code>SH</code></td><td>石勒苏益格-荷尔斯泰因州</td><td>Schleswig-Holstein</td><td>北部</td><td>452</td><td>1,119</td><td>6</td><td><code>24103</code></td></tr>
    <tr><td><code>HE</code></td><td>黑森州</td><td>Hessen</td><td>西部</td><td>553</td><td>441</td><td>13</td><td><code>65183</code></td></tr>
    <tr><td><code>NW</code></td><td>北莱茵-威斯特法伦州</td><td>Nordrhein-Westfalen</td><td>西部</td><td>869</td><td>420</td><td>20</td><td><code>40210</code></td></tr>
    <tr><td><code>RP</code></td><td>莱茵兰-普法尔茨州</td><td>Rheinland-Pfalz</td><td>西部</td><td>661</td><td>2,231</td><td>10</td><td><code>55116</code></td></tr>
    <tr><td><code>SL</code></td><td>萨尔州</td><td>Saarland</td><td>西部</td><td>69</td><td>52</td><td>1</td><td><code>66111</code></td></tr>
    <tr><td><code>BW</code></td><td>巴登-符腾堡州</td><td>Baden-Württemberg</td><td>南部</td><td>1,209</td><td>1,191</td><td>15</td><td><code>70173</code></td></tr>
    <tr><td><code>BY</code></td><td>巴伐利亚州</td><td>Bayern</td><td>南部</td><td>2,076</td><td>2,042</td><td>19</td><td><code>80331</code></td></tr>
    <tr><td><code>BB</code></td><td>勃兰登堡州</td><td>Brandenburg</td><td>东部</td><td>226</td><td>1,198</td><td>9</td><td><code>14461</code></td></tr>
    <tr><td><code>BE</code></td><td>柏林州</td><td>Berlin</td><td>东部</td><td>195</td><td>5</td><td>6</td><td><code>10115</code></td></tr>
    <tr><td><code>SN</code></td><td>萨克森州</td><td>Sachsen</td><td>东部</td><td>404</td><td>590</td><td>6</td><td><code>01067</code></td></tr>
    <tr><td><code>ST</code></td><td>萨克森-安哈尔特州</td><td>Sachsen-Anhalt</td><td>东部</td><td>218</td><td>1,281</td><td>5</td><td><code>39014</code></td></tr>
    <tr><td><code>TH</code></td><td>图林根州</td><td>Thüringen</td><td>东部</td><td>226</td><td>999</td><td>8</td><td><code>99084</code></td></tr>
  </tbody>
</table>
</div>

## 四、中国、美国、日本、英国、德国邮编对照

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>对比项</th><th>中国</th><th>美国</th><th>日本</th><th>英国</th><th>德国</th></tr>
  </thead>
  <tbody>
    <tr><td>基本写法</td><td>6 位数字</td><td>5 位数字</td><td>7 位（3+4）</td><td>5—7 位字母混排</td><td>5 位纯数字</td></tr>
    <tr><td>编码逻辑</td><td>前 2 位省、后 4 位投递局</td><td>按邮路与分拣中心</td><td>前 3 位集配局</td><td>字母定邮政区</td><td>前 2 位 Leitregion</td></tr>
    <tr><td>是否贴行政界</td><td>大致贴省界</td><td>不贴</td><td>大致贴都道府县</td><td>不贴，常跨郡</td><td>不贴，号段常跨州</td></tr>
    <tr><td>最细精度</td><td>县区或支局</td><td>街区 / 楼栋</td><td>町域、丁目</td><td>约 15 户</td><td>投递区，无扩展码</td></tr>
    <tr><td>扩展码</td><td>无</td><td>ZIP+4</td><td>无</td><td>无</td><td>无</td></tr>
  </tbody>
</table>
</div>

五国放一起看：**德国是结构最简单的一种**。5 位纯数字、无空格、无扩展码，正则只要 `^\d{5}$`。但前两位不是行政代码，想从 PLZ 推州，必须用对照表或空间数据，不能自己按数字区间硬切。

## 五、96 个两位邮政区对照表

按区号升序列出。跨州的区号把所属州并列写出。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>区号</th><th>所属州</th><th>PLZ 数</th><th>代表 PLZ</th></tr>
  </thead>
  <tbody>
    <tr><td><code>01</code></td><td>勃兰登堡州、萨克森州</td><td>97</td><td><code>01067</code></td></tr>
    <tr><td><code>02</code></td><td>萨克森州</td><td>47</td><td><code>02625</code></td></tr>
    <tr><td><code>03</code></td><td>勃兰登堡州</td><td>32</td><td><code>03042</code></td></tr>
    <tr><td><code>04</code></td><td>勃兰登堡州、图林根州、萨克森州</td><td>106</td><td><code>04103</code></td></tr>
    <tr><td><code>06</code></td><td>图林根州、萨克森-安哈尔特州</td><td>134</td><td><code>06108</code></td></tr>
    <tr><td><code>07</code></td><td>图林根州、萨克森州</td><td>66</td><td><code>07318</code></td></tr>
    <tr><td><code>08</code></td><td>萨克森州</td><td>80</td><td><code>08056</code></td></tr>
    <tr><td><code>09</code></td><td>萨克森州</td><td>99</td><td><code>09028</code></td></tr>
    <tr><td><code>10</code></td><td>柏林州</td><td>59</td><td><code>10115</code></td></tr>
    <tr><td><code>11</code></td><td>柏林州</td><td>1</td><td><code>11011</code></td></tr>
    <tr><td><code>12</code></td><td>勃兰登堡州、柏林州</td><td>66</td><td><code>12043</code></td></tr>
    <tr><td><code>13</code></td><td>柏林州</td><td>50</td><td><code>13047</code></td></tr>
    <tr><td><code>14</code></td><td>勃兰登堡州、柏林州、萨克森-安哈尔特州</td><td>70</td><td><code>14050</code></td></tr>
    <tr><td><code>15</code></td><td>勃兰登堡州、柏林州</td><td>59</td><td><code>15230</code></td></tr>
    <tr><td><code>16</code></td><td>勃兰登堡州</td><td>51</td><td><code>16225</code></td></tr>
    <tr><td><code>17</code></td><td>勃兰登堡州、梅克伦堡-前波美拉尼亚州</td><td>76</td><td><code>17033</code></td></tr>
    <tr><td><code>18</code></td><td>梅克伦堡-前波美拉尼亚州</td><td>67</td><td><code>18055</code></td></tr>
    <tr><td><code>19</code></td><td>下萨克森州、勃兰登堡州、梅克伦堡-前波美拉尼亚州</td><td>47</td><td><code>19053</code></td></tr>
    <tr><td><code>20</code></td><td>汉堡州</td><td>23</td><td><code>20038</code></td></tr>
    <tr><td><code>21</code></td><td>下萨克森州、汉堡州、石勒苏益格-荷尔斯泰因州</td><td>135</td><td><code>21029</code></td></tr>
    <tr><td><code>22</code></td><td>汉堡州、石勒苏益格-荷尔斯泰因州</td><td>88</td><td><code>22041</code></td></tr>
    <tr><td><code>23</code></td><td>梅克伦堡-前波美拉尼亚州、石勒苏益格-荷尔斯泰因州</td><td>88</td><td><code>23539</code></td></tr>
    <tr><td><code>24</code></td><td>石勒苏益格-荷尔斯泰因州</td><td>191</td><td><code>24103</code></td></tr>
    <tr><td><code>25</code></td><td>石勒苏益格-荷尔斯泰因州</td><td>146</td><td><code>25335</code></td></tr>
    <tr><td><code>26</code></td><td>下萨克森州</td><td>96</td><td><code>26121</code></td></tr>
    <tr><td><code>27</code></td><td>下萨克森州、不来梅州、汉堡州、石勒苏益格-荷尔斯泰因州</td><td>76</td><td><code>27211</code></td></tr>
    <tr><td><code>28</code></td><td>下萨克森州、不来梅州</td><td>43</td><td><code>28195</code></td></tr>
    <tr><td><code>29</code></td><td>下萨克森州、萨克森-安哈尔特州</td><td>107</td><td><code>29221</code></td></tr>
    <tr><td><code>30</code></td><td>下萨克森州</td><td>46</td><td><code>30159</code></td></tr>
    <tr><td><code>31</code></td><td>下萨克森州</td><td>121</td><td><code>31008</code></td></tr>
    <tr><td><code>32</code></td><td>北莱茵-威斯特法伦州</td><td>45</td><td><code>32049</code></td></tr>
    <tr><td><code>33</code></td><td>北莱茵-威斯特法伦州</td><td>56</td><td><code>33014</code></td></tr>
    <tr><td><code>34</code></td><td>下萨克森州、北莱茵-威斯特法伦州、黑森州</td><td>82</td><td><code>34117</code></td></tr>
    <tr><td><code>35</code></td><td>黑森州</td><td>109</td><td><code>35037</code></td></tr>
    <tr><td><code>36</code></td><td>图林根州、黑森州</td><td>74</td><td><code>36037</code></td></tr>
    <tr><td><code>37</code></td><td>下萨克森州、北莱茵-威斯特法伦州、图林根州、黑森州</td><td>87</td><td><code>37073</code></td></tr>
    <tr><td><code>38</code></td><td>下萨克森州、萨克森-安哈尔特州</td><td>132</td><td><code>38023</code></td></tr>
    <tr><td><code>39</code></td><td>萨克森-安哈尔特州</td><td>68</td><td><code>39014</code></td></tr>
    <tr><td><code>40</code></td><td>北莱茵-威斯特法伦州</td><td>53</td><td><code>40210</code></td></tr>
    <tr><td><code>41</code></td><td>北莱茵-威斯特法伦州</td><td>44</td><td><code>41061</code></td></tr>
    <tr><td><code>42</code></td><td>北莱茵-威斯特法伦州</td><td>48</td><td><code>42103</code></td></tr>
    <tr><td><code>44</code></td><td>北莱茵-威斯特法伦州</td><td>61</td><td><code>44135</code></td></tr>
    <tr><td><code>45</code></td><td>北莱茵-威斯特法伦州</td><td>76</td><td><code>45127</code></td></tr>
    <tr><td><code>46</code></td><td>北莱茵-威斯特法伦州</td><td>40</td><td><code>46045</code></td></tr>
    <tr><td><code>47</code></td><td>北莱茵-威斯特法伦州</td><td>66</td><td><code>47051</code></td></tr>
    <tr><td><code>48</code></td><td>下萨克森州、北莱茵-威斯特法伦州</td><td>63</td><td><code>48079</code></td></tr>
    <tr><td><code>49</code></td><td>下萨克森州、北莱茵-威斯特法伦州</td><td>102</td><td><code>49074</code></td></tr>
    <tr><td><code>50</code></td><td>北莱茵-威斯特法伦州</td><td>46</td><td><code>50126</code></td></tr>
    <tr><td><code>51</code></td><td>北莱茵-威斯特法伦州、莱茵兰-普法尔茨州</td><td>44</td><td><code>51061</code></td></tr>
    <tr><td><code>52</code></td><td>北莱茵-威斯特法伦州</td><td>43</td><td><code>52062</code></td></tr>
    <tr><td><code>53</code></td><td>北莱茵-威斯特法伦州、莱茵兰-普法尔茨州</td><td>75</td><td><code>53111</code></td></tr>
    <tr><td><code>54</code></td><td>莱茵兰-普法尔茨州</td><td>108</td><td><code>54290</code></td></tr>
    <tr><td><code>55</code></td><td>莱茵兰-普法尔茨州、黑森州</td><td>97</td><td><code>55116</code></td></tr>
    <tr><td><code>56</code></td><td>莱茵兰-普法尔茨州</td><td>138</td><td><code>56068</code></td></tr>
    <tr><td><code>57</code></td><td>北莱茵-威斯特法伦州、莱茵兰-普法尔茨州</td><td>57</td><td><code>57072</code></td></tr>
    <tr><td><code>58</code></td><td>北莱茵-威斯特法伦州</td><td>47</td><td><code>58089</code></td></tr>
    <tr><td><code>59</code></td><td>北莱茵-威斯特法伦州、黑森州</td><td>57</td><td><code>59063</code></td></tr>
    <tr><td><code>60</code></td><td>黑森州</td><td>36</td><td><code>60306</code></td></tr>
    <tr><td><code>61</code></td><td>黑森州</td><td>30</td><td><code>61118</code></td></tr>
    <tr><td><code>63</code></td><td>巴伐利亚州、黑森州</td><td>116</td><td><code>63065</code></td></tr>
    <tr><td><code>64</code></td><td>黑森州</td><td>64</td><td><code>64283</code></td></tr>
    <tr><td><code>65</code></td><td>莱茵兰-普法尔茨州、黑森州</td><td>88</td><td><code>65183</code></td></tr>
    <tr><td><code>66</code></td><td>莱茵兰-普法尔茨州、萨尔州</td><td>113</td><td><code>66111</code></td></tr>
    <tr><td><code>67</code></td><td>莱茵兰-普法尔茨州</td><td>176</td><td><code>67059</code></td></tr>
    <tr><td><code>68</code></td><td>巴登-符腾堡州、黑森州</td><td>33</td><td><code>68159</code></td></tr>
    <tr><td><code>69</code></td><td>巴登-符腾堡州、黑森州</td><td>45</td><td><code>69115</code></td></tr>
    <tr><td><code>70</code></td><td>巴登-符腾堡州</td><td>42</td><td><code>70173</code></td></tr>
    <tr><td><code>71</code></td><td>巴登-符腾堡州</td><td>82</td><td><code>71032</code></td></tr>
    <tr><td><code>72</code></td><td>巴登-符腾堡州</td><td>132</td><td><code>72070</code></td></tr>
    <tr><td><code>73</code></td><td>巴登-符腾堡州</td><td>124</td><td><code>73033</code></td></tr>
    <tr><td><code>74</code></td><td>巴登-符腾堡州</td><td>148</td><td><code>74072</code></td></tr>
    <tr><td><code>75</code></td><td>巴登-符腾堡州</td><td>57</td><td><code>75015</code></td></tr>
    <tr><td><code>76</code></td><td>巴登-符腾堡州、莱茵兰-普法尔茨州</td><td>91</td><td><code>76006</code></td></tr>
    <tr><td><code>77</code></td><td>巴登-符腾堡州</td><td>58</td><td><code>77652</code></td></tr>
    <tr><td><code>78</code></td><td>巴登-符腾堡州</td><td>104</td><td><code>78048</code></td></tr>
    <tr><td><code>79</code></td><td>巴登-符腾堡州</td><td>151</td><td><code>79098</code></td></tr>
    <tr><td><code>80</code></td><td>巴伐利亚州</td><td>37</td><td><code>80331</code></td></tr>
    <tr><td><code>81</code></td><td>巴伐利亚州</td><td>37</td><td><code>81241</code></td></tr>
    <tr><td><code>82</code></td><td>巴伐利亚州</td><td>108</td><td><code>82008</code></td></tr>
    <tr><td><code>83</code></td><td>巴伐利亚州</td><td>144</td><td><code>83022</code></td></tr>
    <tr><td><code>84</code></td><td>巴伐利亚州</td><td>127</td><td><code>84028</code></td></tr>
    <tr><td><code>85</code></td><td>巴伐利亚州</td><td>138</td><td><code>85049</code></td></tr>
    <tr><td><code>86</code></td><td>巴伐利亚州</td><td>209</td><td><code>86150</code></td></tr>
    <tr><td><code>87</code></td><td>巴伐利亚州</td><td>104</td><td><code>87435</code></td></tr>
    <tr><td><code>88</code></td><td>巴伐利亚州、巴登-符腾堡州</td><td>119</td><td><code>88045</code></td></tr>
    <tr><td><code>89</code></td><td>巴伐利亚州、巴登-符腾堡州</td><td>120</td><td><code>89040</code></td></tr>
    <tr><td><code>90</code></td><td>巴伐利亚州</td><td>61</td><td><code>90402</code></td></tr>
    <tr><td><code>91</code></td><td>巴伐利亚州</td><td>200</td><td><code>91052</code></td></tr>
    <tr><td><code>92</code></td><td>巴伐利亚州</td><td>108</td><td><code>92224</code></td></tr>
    <tr><td><code>93</code></td><td>巴伐利亚州</td><td>105</td><td><code>93047</code></td></tr>
    <tr><td><code>94</code></td><td>巴伐利亚州</td><td>154</td><td><code>94032</code></td></tr>
    <tr><td><code>95</code></td><td>巴伐利亚州</td><td>114</td><td><code>95028</code></td></tr>
    <tr><td><code>96</code></td><td>图林根州、巴伐利亚州</td><td>102</td><td><code>96047</code></td></tr>
    <tr><td><code>97</code></td><td>巴伐利亚州、巴登-符腾堡州</td><td>220</td><td><code>97070</code></td></tr>
    <tr><td><code>98</code></td><td>图林根州</td><td>42</td><td><code>98527</code></td></tr>
    <tr><td><code>99</code></td><td>图林根州</td><td>84</td><td><code>99084</code></td></tr>
  </tbody>
</table>
</div>

## 六、各州主要城市明细

按州分节，列出 PLZ 数最多的 24 个城市或地名。完整列表可在互动地图中搜索。

### 不来梅州（HB）· 41 个 PLZ · 2 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>28195</code></td><td>Bremen</td><td>34</td></tr>
    <tr><td><code>27568</code></td><td>Bremerhaven</td><td>7</td></tr>
  </tbody>
</table>
</div>

### 汉堡州（HH）· 101 个 PLZ · 105 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>20038</code></td><td>Hamburg</td><td>100</td></tr>
    <tr><td><code>20144</code></td><td>Hamburg Eimsbüttel</td><td>9</td></tr>
    <tr><td><code>22047</code></td><td>Hamburg Bramfeld</td><td>8</td></tr>
    <tr><td><code>22525</code></td><td>Hamburg Bahrenfeld</td><td>7</td></tr>
    <tr><td><code>20354</code></td><td>Hamburg Sankt Pauli</td><td>7</td></tr>
    <tr><td><code>20144</code></td><td>Hamburg Harvestehude</td><td>6</td></tr>
    <tr><td><code>20144</code></td><td>Hamburg Rotherbaum</td><td>6</td></tr>
    <tr><td><code>22041</code></td><td>Hamburg Tonndorf</td><td>6</td></tr>
    <tr><td><code>20249</code></td><td>Hamburg Winterhude</td><td>6</td></tr>
    <tr><td><code>20357</code></td><td>Hamburg Altona-Altstadt</td><td>5</td></tr>
    <tr><td><code>22297</code></td><td>Hamburg Barmbek-Nord</td><td>5</td></tr>
    <tr><td><code>22457</code></td><td>Hamburg Eidelstedt</td><td>5</td></tr>
    <tr><td><code>22339</code></td><td>Hamburg Hummelsbüttel</td><td>5</td></tr>
    <tr><td><code>20354</code></td><td>Hamburg Neustadt</td><td>5</td></tr>
    <tr><td><code>22453</code></td><td>Hamburg Niendorf</td><td>5</td></tr>
    <tr><td><code>22547</code></td><td>Hamburg Osdorf</td><td>5</td></tr>
    <tr><td><code>20255</code></td><td>Hamburg Stellingen</td><td>5</td></tr>
    <tr><td><code>20251</code></td><td>Hamburg Alsterdorf</td><td>4</td></tr>
    <tr><td><code>20257</code></td><td>Hamburg Altona-Nord</td><td>4</td></tr>
    <tr><td><code>22081</code></td><td>Hamburg Barmbek-Süd</td><td>4</td></tr>
    <tr><td><code>21029</code></td><td>Hamburg Bergedorf</td><td>4</td></tr>
    <tr><td><code>22111</code></td><td>Hamburg Billstedt</td><td>4</td></tr>
    <tr><td><code>22335</code></td><td>Hamburg Fuhlsbüttel</td><td>4</td></tr>
    <tr><td><code>22297</code></td><td>Hamburg Groß Borstel</td><td>4</td></tr>
  </tbody>
</table>
</div>

> 本州另有 81 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 105 条。
### 梅克伦堡-前波美拉尼亚州（MV）· 196 个 PLZ · 947 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>18055</code></td><td>Rostock</td><td>10</td></tr>
    <tr><td><code>19053</code></td><td>Schwerin</td><td>6</td></tr>
    <tr><td><code>17166</code></td><td>Bülow</td><td>4</td></tr>
    <tr><td><code>17039</code></td><td>Neuenkirchen</td><td>4</td></tr>
    <tr><td><code>17489</code></td><td>Greifswald</td><td>3</td></tr>
    <tr><td><code>17094</code></td><td>Lindetal</td><td>3</td></tr>
    <tr><td><code>17506</code></td><td>Lüssow</td><td>3</td></tr>
    <tr><td><code>17033</code></td><td>Neubrandenburg</td><td>3</td></tr>
    <tr><td><code>18435</code></td><td>Stralsund</td><td>3</td></tr>
    <tr><td><code>23966</code></td><td>Wismar</td><td>3</td></tr>
    <tr><td><code>17375</code></td><td>Ahlbeck</td><td>2</td></tr>
    <tr><td><code>17091</code></td><td>Altenhagen</td><td>2</td></tr>
    <tr><td><code>17429</code></td><td>Benz</td><td>2</td></tr>
    <tr><td><code>17237</code></td><td>Blankensee</td><td>2</td></tr>
    <tr><td><code>17179</code></td><td>Boddin</td><td>2</td></tr>
    <tr><td><code>17091</code></td><td>Breesen</td><td>2</td></tr>
    <tr><td><code>19230</code></td><td>Bresegard</td><td>2</td></tr>
    <tr><td><code>17094</code></td><td>Cammin</td><td>2</td></tr>
    <tr><td><code>18196</code></td><td>Damm</td><td>2</td></tr>
    <tr><td><code>18510</code></td><td>Elmenhorst</td><td>2</td></tr>
    <tr><td><code>17258</code></td><td>Feldberger Seenlandschaft</td><td>2</td></tr>
    <tr><td><code>17419</code></td><td>Garz</td><td>2</td></tr>
    <tr><td><code>17322</code></td><td>Grambow</td><td>2</td></tr>
    <tr><td><code>18586</code></td><td>Göhren</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本州另有 923 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 947 条。
### 下萨克森州（NI）· 824 个 PLZ · 1,612 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>30159</code></td><td>Hannover</td><td>29</td></tr>
    <tr><td><code>38023</code></td><td>Braunschweig</td><td>15</td></tr>
    <tr><td><code>26121</code></td><td>Oldenburg (Oldenburg)</td><td>9</td></tr>
    <tr><td><code>49074</code></td><td>Osnabrück</td><td>9</td></tr>
    <tr><td><code>37073</code></td><td>Göttingen</td><td>7</td></tr>
    <tr><td><code>29221</code></td><td>Celle</td><td>5</td></tr>
    <tr><td><code>31134</code></td><td>Hildesheim</td><td>5</td></tr>
    <tr><td><code>21640</code></td><td>Neuenkirchen</td><td>5</td></tr>
    <tr><td><code>38226</code></td><td>Salzgitter</td><td>5</td></tr>
    <tr><td><code>26382</code></td><td>Wilhelmshaven</td><td>5</td></tr>
    <tr><td><code>38440</code></td><td>Wolfsburg</td><td>5</td></tr>
    <tr><td><code>27472</code></td><td>Cuxhaven</td><td>4</td></tr>
    <tr><td><code>27749</code></td><td>Delmenhorst</td><td>4</td></tr>
    <tr><td><code>21680</code></td><td>Stade</td><td>4</td></tr>
    <tr><td><code>38281</code></td><td>Wolfenbüttel</td><td>4</td></tr>
    <tr><td><code>26603</code></td><td>Aurich</td><td>3</td></tr>
    <tr><td><code>26721</code></td><td>Emden</td><td>3</td></tr>
    <tr><td><code>30823</code></td><td>Garbsen</td><td>3</td></tr>
    <tr><td><code>38640</code></td><td>Goslar</td><td>3</td></tr>
    <tr><td><code>31785</code></td><td>Hameln</td><td>3</td></tr>
    <tr><td><code>30851</code></td><td>Langenhagen</td><td>3</td></tr>
    <tr><td><code>49808</code></td><td>Lingen</td><td>3</td></tr>
    <tr><td><code>21335</code></td><td>Lüneburg</td><td>3</td></tr>
    <tr><td><code>49324</code></td><td>Melle</td><td>3</td></tr>
  </tbody>
</table>
</div>

> 本州另有 1,588 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 1,612 条。
### 石勒苏益格-荷尔斯泰因州（SH）· 452 个 PLZ · 1,119 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>24103</code></td><td>Kiel</td><td>17</td></tr>
    <tr><td><code>23539</code></td><td>Lübeck</td><td>12</td></tr>
    <tr><td><code>24937</code></td><td>Flensburg</td><td>5</td></tr>
    <tr><td><code>22844</code></td><td>Norderstedt</td><td>5</td></tr>
    <tr><td><code>24534</code></td><td>Neumünster</td><td>4</td></tr>
    <tr><td><code>25335</code></td><td>Elmshorn</td><td>3</td></tr>
    <tr><td><code>22946</code></td><td>Hohenfelde</td><td>3</td></tr>
    <tr><td><code>24376</code></td><td>Arnis</td><td>2</td></tr>
    <tr><td><code>24802</code></td><td>Bokel</td><td>2</td></tr>
    <tr><td><code>24398</code></td><td>Brodersby</td><td>2</td></tr>
    <tr><td><code>23911</code></td><td>Buchholz</td><td>2</td></tr>
    <tr><td><code>25582</code></td><td>Drage</td><td>2</td></tr>
    <tr><td><code>21493</code></td><td>Elmenhorst</td><td>2</td></tr>
    <tr><td><code>21493</code></td><td>Grabau</td><td>2</td></tr>
    <tr><td><code>24976</code></td><td>Handewitt</td><td>2</td></tr>
    <tr><td><code>23738</code></td><td>Harmsdorf</td><td>2</td></tr>
    <tr><td><code>25581</code></td><td>Hennstedt</td><td>2</td></tr>
    <tr><td><code>24876</code></td><td>Hollingstedt</td><td>2</td></tr>
    <tr><td><code>25488</code></td><td>Holm</td><td>2</td></tr>
    <tr><td><code>25554</code></td><td>Kleve</td><td>2</td></tr>
    <tr><td><code>23779</code></td><td>Neukirchen</td><td>2</td></tr>
    <tr><td><code>24594</code></td><td>Nindorf</td><td>2</td></tr>
    <tr><td><code>24589</code></td><td>Nortorf</td><td>2</td></tr>
    <tr><td><code>24790</code></td><td>Ostenfeld</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本州另有 1,095 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 1,119 条。
### 黑森州（HE）· 553 个 PLZ · 441 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>60306</code></td><td>Frankfurt am Main</td><td>41</td></tr>
    <tr><td><code>65183</code></td><td>Wiesbaden</td><td>13</td></tr>
    <tr><td><code>34117</code></td><td>Kassel</td><td>11</td></tr>
    <tr><td><code>35576</code></td><td>Wetzlar</td><td>10</td></tr>
    <tr><td><code>64283</code></td><td>Darmstadt</td><td>8</td></tr>
    <tr><td><code>35683</code></td><td>Dillenburg</td><td>8</td></tr>
    <tr><td><code>65549</code></td><td>Limburg an der Lahn</td><td>8</td></tr>
    <tr><td><code>65219</code></td><td>Taunusstein</td><td>7</td></tr>
    <tr><td><code>63405</code></td><td>Hanau</td><td>6</td></tr>
    <tr><td><code>63065</code></td><td>Offenbach</td><td>6</td></tr>
    <tr><td><code>37213</code></td><td>Witzenhausen</td><td>6</td></tr>
    <tr><td><code>65343</code></td><td>Eltville am Rhein</td><td>5</td></tr>
    <tr><td><code>35390</code></td><td>Gießen</td><td>5</td></tr>
    <tr><td><code>36037</code></td><td>Fulda</td><td>4</td></tr>
    <tr><td><code>35037</code></td><td>Marburg</td><td>4</td></tr>
    <tr><td><code>61348</code></td><td>Bad Homburg vor der Höhe</td><td>3</td></tr>
    <tr><td><code>36369</code></td><td>Lautertal</td><td>2</td></tr>
    <tr><td><code>61203</code></td><td>Reichelsheim</td><td>2</td></tr>
    <tr><td><code>65326</code></td><td>Aarbergen</td><td>1</td></tr>
    <tr><td><code>69518</code></td><td>Abtsteinach</td><td>1</td></tr>
    <tr><td><code>34292</code></td><td>Ahnatal</td><td>1</td></tr>
    <tr><td><code>36211</code></td><td>Alheim</td><td>1</td></tr>
    <tr><td><code>35108</code></td><td>Allendorf (Eder)</td><td>1</td></tr>
    <tr><td><code>35108</code></td><td>Allendorf (Eder) Battenfeld</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本州另有 417 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 441 条。
### 北莱茵-威斯特法伦州（NW）· 869 个 PLZ · 420 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>50667</code></td><td>Köln</td><td>45</td></tr>
    <tr><td><code>40210</code></td><td>Düsseldorf</td><td>37</td></tr>
    <tr><td><code>45127</code></td><td>Essen</td><td>32</td></tr>
    <tr><td><code>44135</code></td><td>Dortmund</td><td>27</td></tr>
    <tr><td><code>47051</code></td><td>Duisburg</td><td>25</td></tr>
    <tr><td><code>42103</code></td><td>Wuppertal</td><td>23</td></tr>
    <tr><td><code>33519</code></td><td>Bielefeld</td><td>19</td></tr>
    <tr><td><code>44787</code></td><td>Bochum</td><td>18</td></tr>
    <tr><td><code>53111</code></td><td>Bonn</td><td>17</td></tr>
    <tr><td><code>48079</code></td><td>Münster</td><td>14</td></tr>
    <tr><td><code>45879</code></td><td>Gelsenkirchen</td><td>13</td></tr>
    <tr><td><code>41061</code></td><td>Mönchengladbach</td><td>13</td></tr>
    <tr><td><code>47798</code></td><td>Krefeld</td><td>11</td></tr>
    <tr><td><code>52062</code></td><td>Aachen</td><td>10</td></tr>
    <tr><td><code>45403</code></td><td>Mülheim an der Ruhr</td><td>10</td></tr>
    <tr><td><code>44623</code></td><td>Herne</td><td>9</td></tr>
    <tr><td><code>58089</code></td><td>Hagen</td><td>8</td></tr>
    <tr><td><code>59063</code></td><td>Hamm</td><td>8</td></tr>
    <tr><td><code>41460</code></td><td>Neuss</td><td>8</td></tr>
    <tr><td><code>46045</code></td><td>Oberhausen</td><td>8</td></tr>
    <tr><td><code>42651</code></td><td>Solingen</td><td>8</td></tr>
    <tr><td><code>51371</code></td><td>Leverkusen</td><td>6</td></tr>
    <tr><td><code>40832</code></td><td>Ratingen</td><td>6</td></tr>
    <tr><td><code>42853</code></td><td>Remscheid</td><td>6</td></tr>
  </tbody>
</table>
</div>

> 本州另有 396 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 420 条。
### 莱茵兰-普法尔茨州（RP）· 661 个 PLZ · 2,231 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>55116</code></td><td>Mainz</td><td>11</td></tr>
    <tr><td><code>56068</code></td><td>Koblenz</td><td>7</td></tr>
    <tr><td><code>67059</code></td><td>Ludwigshafen am Rhein</td><td>7</td></tr>
    <tr><td><code>67653</code></td><td>Kaiserslautern</td><td>6</td></tr>
    <tr><td><code>54290</code></td><td>Trier</td><td>6</td></tr>
    <tr><td><code>54597</code></td><td>Roth</td><td>5</td></tr>
    <tr><td><code>67547</code></td><td>Worms</td><td>4</td></tr>
    <tr><td><code>54636</code></td><td>Hamm</td><td>3</td></tr>
    <tr><td><code>55606</code></td><td>Horbach</td><td>3</td></tr>
    <tr><td><code>67433</code></td><td>Neustadt an der Weinstraße</td><td>3</td></tr>
    <tr><td><code>56564</code></td><td>Neuwied</td><td>3</td></tr>
    <tr><td><code>66953</code></td><td>Pirmasens</td><td>3</td></tr>
    <tr><td><code>55490</code></td><td>Rohrbach</td><td>3</td></tr>
    <tr><td><code>55469</code></td><td>Schönborn</td><td>3</td></tr>
    <tr><td><code>56377</code></td><td>Seelbach</td><td>3</td></tr>
    <tr><td><code>55413</code></td><td>Weiler</td><td>3</td></tr>
    <tr><td><code>54668</code></td><td>Alsdorf</td><td>2</td></tr>
    <tr><td><code>57610</code></td><td>Altenkirchen</td><td>2</td></tr>
    <tr><td><code>53567</code></td><td>Asbach</td><td>2</td></tr>
    <tr><td><code>55543</code></td><td>Bad Kreuznach</td><td>2</td></tr>
    <tr><td><code>53534</code></td><td>Bauler</td><td>2</td></tr>
    <tr><td><code>56288</code></td><td>Bell</td><td>2</td></tr>
    <tr><td><code>53505</code></td><td>Berg</td><td>2</td></tr>
    <tr><td><code>55608</code></td><td>Berschweiler</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本州另有 2,207 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 2,231 条。
### 萨尔州（SL）· 69 个 PLZ · 52 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>66111</code></td><td>Saarbrücken</td><td>16</td></tr>
    <tr><td><code>66538</code></td><td>Neunkirchen/Saar</td><td>3</td></tr>
    <tr><td><code>66701</code></td><td>Beckingen</td><td>1</td></tr>
    <tr><td><code>66450</code></td><td>Bexbach</td><td>1</td></tr>
    <tr><td><code>66440</code></td><td>Blieskastel</td><td>1</td></tr>
    <tr><td><code>66359</code></td><td>Bous</td><td>1</td></tr>
    <tr><td><code>66763</code></td><td>Dillingen</td><td>1</td></tr>
    <tr><td><code>66806</code></td><td>Ensdorf</td><td>1</td></tr>
    <tr><td><code>66571</code></td><td>Eppelborn</td><td>1</td></tr>
    <tr><td><code>66629</code></td><td>Freisen</td><td>1</td></tr>
    <tr><td><code>66299</code></td><td>Friedrichsthal</td><td>1</td></tr>
    <tr><td><code>66453</code></td><td>Gersheim</td><td>1</td></tr>
    <tr><td><code>66352</code></td><td>Großrosseln</td><td>1</td></tr>
    <tr><td><code>66265</code></td><td>Heusweiler</td><td>1</td></tr>
    <tr><td><code>66424</code></td><td>Homburg</td><td>1</td></tr>
    <tr><td><code>66557</code></td><td>Illingen</td><td>1</td></tr>
    <tr><td><code>66459</code></td><td>Kirkel</td><td>1</td></tr>
    <tr><td><code>66271</code></td><td>Kleinblittersdorf</td><td>1</td></tr>
    <tr><td><code>66822</code></td><td>Lebach</td><td>1</td></tr>
    <tr><td><code>66679</code></td><td>Losheim am See</td><td>1</td></tr>
    <tr><td><code>66399</code></td><td>Mandelbachtal</td><td>1</td></tr>
    <tr><td><code>66646</code></td><td>Marpingen</td><td>1</td></tr>
    <tr><td><code>66589</code></td><td>Merchweiler</td><td>1</td></tr>
    <tr><td><code>66663</code></td><td>Merzig</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本州另有 28 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 52 条。
### 巴登-符腾堡州（BW）· 1,209 个 PLZ · 1,191 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>70173</code></td><td>Stuttgart</td><td>35</td></tr>
    <tr><td><code>76006</code></td><td>Karlsruhe</td><td>14</td></tr>
    <tr><td><code>68159</code></td><td>Mannheim</td><td>14</td></tr>
    <tr><td><code>79098</code></td><td>Freiburg im Breisgau</td><td>12</td></tr>
    <tr><td><code>70173</code></td><td>Stuttgart Stuttgart-Mitte</td><td>9</td></tr>
    <tr><td><code>69115</code></td><td>Heidelberg</td><td>8</td></tr>
    <tr><td><code>75172</code></td><td>Pforzheim</td><td>7</td></tr>
    <tr><td><code>74072</code></td><td>Heilbronn</td><td>6</td></tr>
    <tr><td><code>72760</code></td><td>Reutlingen</td><td>6</td></tr>
    <tr><td><code>89040</code></td><td>Ulm</td><td>6</td></tr>
    <tr><td><code>73430</code></td><td>Aalen</td><td>5</td></tr>
    <tr><td><code>73728</code></td><td>Esslingen am Neckar</td><td>5</td></tr>
    <tr><td><code>71634</code></td><td>Ludwigsburg</td><td>5</td></tr>
    <tr><td><code>70184</code></td><td>Stuttgart Stuttgart-Ost</td><td>5</td></tr>
    <tr><td><code>70176</code></td><td>Stuttgart Stuttgart-West</td><td>5</td></tr>
    <tr><td><code>70435</code></td><td>Stuttgart Zuffenhausen</td><td>5</td></tr>
    <tr><td><code>78048</code></td><td>Villingen-Schwenningen</td><td>5</td></tr>
    <tr><td><code>78462</code></td><td>Konstanz</td><td>4</td></tr>
    <tr><td><code>71063</code></td><td>Sindelfingen</td><td>4</td></tr>
    <tr><td><code>70191</code></td><td>Stuttgart Bad Cannstatt</td><td>4</td></tr>
    <tr><td><code>70563</code></td><td>Stuttgart Möhringen</td><td>4</td></tr>
    <tr><td><code>70174</code></td><td>Stuttgart Stuttgart-Nord</td><td>4</td></tr>
    <tr><td><code>70178</code></td><td>Stuttgart Stuttgart-Süd</td><td>4</td></tr>
    <tr><td><code>72070</code></td><td>Tübingen</td><td>4</td></tr>
  </tbody>
</table>
</div>

> 本州另有 1,167 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 1,191 条。
### 巴伐利亚州（BY）· 2,076 个 PLZ · 2,042 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>80331</code></td><td>München</td><td>74</td></tr>
    <tr><td><code>90402</code></td><td>Nürnberg</td><td>28</td></tr>
    <tr><td><code>86150</code></td><td>Augsburg</td><td>14</td></tr>
    <tr><td><code>97070</code></td><td>Würzburg</td><td>8</td></tr>
    <tr><td><code>93047</code></td><td>Regensburg</td><td>7</td></tr>
    <tr><td><code>90762</code></td><td>Fürth</td><td>5</td></tr>
    <tr><td><code>85049</code></td><td>Ingolstadt</td><td>5</td></tr>
    <tr><td><code>84028</code></td><td>Landshut</td><td>5</td></tr>
    <tr><td><code>96047</code></td><td>Bamberg</td><td>4</td></tr>
    <tr><td><code>95444</code></td><td>Bayreuth</td><td>4</td></tr>
    <tr><td><code>91052</code></td><td>Erlangen</td><td>4</td></tr>
    <tr><td><code>63840</code></td><td>Hausen</td><td>4</td></tr>
    <tr><td><code>97412</code></td><td>Schweinfurt</td><td>4</td></tr>
    <tr><td><code>63739</code></td><td>Aschaffenburg</td><td>3</td></tr>
    <tr><td><code>83344</code></td><td>Bergen</td><td>3</td></tr>
    <tr><td><code>95028</code></td><td>Hof</td><td>3</td></tr>
    <tr><td><code>86684</code></td><td>Holzheim</td><td>3</td></tr>
    <tr><td><code>84556</code></td><td>Kastl</td><td>3</td></tr>
    <tr><td><code>87435</code></td><td>Kempten</td><td>3</td></tr>
    <tr><td><code>94032</code></td><td>Passau</td><td>3</td></tr>
    <tr><td><code>83022</code></td><td>Rosenheim</td><td>3</td></tr>
    <tr><td><code>84184</code></td><td>Tiefenbach</td><td>3</td></tr>
    <tr><td><code>82276</code></td><td>Adelshofen</td><td>2</td></tr>
    <tr><td><code>83539</code></td><td>Albaching</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本州另有 2,018 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 2,042 条。
### 勃兰登堡州（BB）· 226 个 PLZ · 1,198 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>03042</code></td><td>Cottbus</td><td>10</td></tr>
    <tr><td><code>14461</code></td><td>Potsdam</td><td>8</td></tr>
    <tr><td><code>14770</code></td><td>Brandenburg an der Havel</td><td>4</td></tr>
    <tr><td><code>15230</code></td><td>Frankfurt (Oder)</td><td>4</td></tr>
    <tr><td><code>01968</code></td><td>Schipkau</td><td>4</td></tr>
    <tr><td><code>15518</code></td><td>Grünheide (Mark)</td><td>3</td></tr>
    <tr><td><code>14542</code></td><td>Kloster Lehnin</td><td>3</td></tr>
    <tr><td><code>15526</code></td><td>Rietz-Neuendorf</td><td>3</td></tr>
    <tr><td><code>16307</code></td><td>Schönfeld</td><td>3</td></tr>
    <tr><td><code>16278</code></td><td>Wilmersdorf</td><td>3</td></tr>
    <tr><td><code>16921</code></td><td>Alt Krüssow</td><td>2</td></tr>
    <tr><td><code>16352</code></td><td>Basdorf</td><td>2</td></tr>
    <tr><td><code>14641</code></td><td>Berge</td><td>2</td></tr>
    <tr><td><code>16306</code></td><td>Blumberg</td><td>2</td></tr>
    <tr><td><code>03096</code></td><td>Briesen</td><td>2</td></tr>
    <tr><td><code>14641</code></td><td>Börnicke</td><td>2</td></tr>
    <tr><td><code>16225</code></td><td>Eberswalde</td><td>2</td></tr>
    <tr><td><code>15518</code></td><td>Falkenberg</td><td>2</td></tr>
    <tr><td><code>15306</code></td><td>Falkenhagen</td><td>2</td></tr>
    <tr><td><code>15306</code></td><td>Fichtenhöhe</td><td>2</td></tr>
    <tr><td><code>01990</code></td><td>Frauendorf</td><td>2</td></tr>
    <tr><td><code>03253</code></td><td>Friedersdorf</td><td>2</td></tr>
    <tr><td><code>15848</code></td><td>Friedland</td><td>2</td></tr>
    <tr><td><code>16306</code></td><td>Friedrichsthal</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本州另有 1,174 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 1,198 条。
### 柏林州（BE）· 195 个 PLZ · 5 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>10115</code></td><td>Berlin</td><td>182</td></tr>
    <tr><td><code>10961</code></td><td>Berlin Kreuzberg</td><td>7</td></tr>
    <tr><td><code>10243</code></td><td>Berlin Friedrichshain</td><td>4</td></tr>
    <tr><td><code>15537</code></td><td>Gosen</td><td>1</td></tr>
    <tr><td><code>13047</code></td><td>Reinickendorf</td><td>1</td></tr>
  </tbody>
</table>
</div>

### 萨克森州（SN）· 404 个 PLZ · 590 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>04103</code></td><td>Leipzig</td><td>31</td></tr>
    <tr><td><code>01067</code></td><td>Dresden</td><td>29</td></tr>
    <tr><td><code>09111</code></td><td>Chemnitz</td><td>15</td></tr>
    <tr><td><code>08056</code></td><td>Zwickau</td><td>6</td></tr>
    <tr><td><code>08523</code></td><td>Plauen</td><td>4</td></tr>
    <tr><td><code>09028</code></td><td>Chemnitz, Sachsen</td><td>3</td></tr>
    <tr><td><code>01877</code></td><td>Doberschau-Gaußig</td><td>3</td></tr>
    <tr><td><code>02826</code></td><td>Görlitz</td><td>3</td></tr>
    <tr><td><code>01587</code></td><td>Riesa</td><td>3</td></tr>
    <tr><td><code>02994</code></td><td>Bernsdorf</td><td>2</td></tr>
    <tr><td><code>01768</code></td><td>Bärenstein</td><td>2</td></tr>
    <tr><td><code>01277</code></td><td>Dresden Tolkewitz</td><td>2</td></tr>
    <tr><td><code>01561</code></td><td>Ebersbach</td><td>2</td></tr>
    <tr><td><code>02979</code></td><td>Elsterheide</td><td>2</td></tr>
    <tr><td><code>04703</code></td><td>Gersdorf</td><td>2</td></tr>
    <tr><td><code>01920</code></td><td>Haselbachtal</td><td>2</td></tr>
    <tr><td><code>08107</code></td><td>Hirschfeld</td><td>2</td></tr>
    <tr><td><code>04838</code></td><td>Mockrehna</td><td>2</td></tr>
    <tr><td><code>02829</code></td><td>Neißeaue</td><td>2</td></tr>
    <tr><td><code>07952</code></td><td>Vogtländisches Oberland</td><td>2</td></tr>
    <tr><td><code>08626</code></td><td>Adorf</td><td>1</td></tr>
    <tr><td><code>01773</code></td><td>Altenberg</td><td>1</td></tr>
    <tr><td><code>09648</code></td><td>Altmittweida</td><td>1</td></tr>
    <tr><td><code>09439</code></td><td>Amtsberg</td><td>1</td></tr>
  </tbody>
</table>
</div>

> 本州另有 566 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 590 条。
### 萨克森-安哈尔特州（ST）· 218 个 PLZ · 1,281 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>39014</code></td><td>Magdeburg</td><td>15</td></tr>
    <tr><td><code>06108</code></td><td>Halle</td><td>13</td></tr>
    <tr><td><code>06842</code></td><td>Dessau</td><td>5</td></tr>
    <tr><td><code>06780</code></td><td>Sandersdorf</td><td>3</td></tr>
    <tr><td><code>06179</code></td><td>Schkopau</td><td>3</td></tr>
    <tr><td><code>06408</code></td><td>Aderstedt</td><td>2</td></tr>
    <tr><td><code>39387</code></td><td>Am Großen Bruch</td><td>2</td></tr>
    <tr><td><code>39179</code></td><td>Barleben</td><td>2</td></tr>
    <tr><td><code>06295</code></td><td>Bornstedt</td><td>2</td></tr>
    <tr><td><code>06528</code></td><td>Breitenbach</td><td>2</td></tr>
    <tr><td><code>29410</code></td><td>Chüden</td><td>2</td></tr>
    <tr><td><code>39221</code></td><td>Eickendorf</td><td>2</td></tr>
    <tr><td><code>39307</code></td><td>Elbe-Parey</td><td>2</td></tr>
    <tr><td><code>39343</code></td><td>Erxleben</td><td>2</td></tr>
    <tr><td><code>06295</code></td><td>Hedersleben</td><td>2</td></tr>
    <tr><td><code>39517</code></td><td>Jerchel</td><td>2</td></tr>
    <tr><td><code>06773</code></td><td>Kemberg</td><td>2</td></tr>
    <tr><td><code>39579</code></td><td>Kläden</td><td>2</td></tr>
    <tr><td><code>06667</code></td><td>Langendorf</td><td>2</td></tr>
    <tr><td><code>06886</code></td><td>Lutherstadt Wittenberg</td><td>2</td></tr>
    <tr><td><code>39326</code></td><td>Meseberg</td><td>2</td></tr>
    <tr><td><code>39264</code></td><td>Nedlitz</td><td>2</td></tr>
    <tr><td><code>06188</code></td><td>Peißen</td><td>2</td></tr>
    <tr><td><code>06725</code></td><td>Reuden</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本州另有 1,257 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 1,281 条。
### 图林根州（TH）· 226 个 PLZ · 999 个地名

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代表 PLZ</th><th>城市 / 地名</th><th>PLZ 数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>99084</code></td><td>Erfurt</td><td>12</td></tr>
    <tr><td><code>07545</code></td><td>Gera</td><td>6</td></tr>
    <tr><td><code>07743</code></td><td>Jena</td><td>4</td></tr>
    <tr><td><code>07557</code></td><td>Harth-Pöllnitz</td><td>3</td></tr>
    <tr><td><code>98527</code></td><td>Suhl</td><td>3</td></tr>
    <tr><td><code>99423</code></td><td>Weimar</td><td>3</td></tr>
    <tr><td><code>07768</code></td><td>Bibra</td><td>2</td></tr>
    <tr><td><code>07389</code></td><td>Bucha</td><td>2</td></tr>
    <tr><td><code>07768</code></td><td>Eichenberg</td><td>2</td></tr>
    <tr><td><code>99189</code></td><td>Elxleben</td><td>2</td></tr>
    <tr><td><code>07586</code></td><td>Hartmannsdorf</td><td>2</td></tr>
    <tr><td><code>99735</code></td><td>Hohenstein</td><td>2</td></tr>
    <tr><td><code>99819</code></td><td>Hörselberg</td><td>2</td></tr>
    <tr><td><code>07349</code></td><td>Lehesten</td><td>2</td></tr>
    <tr><td><code>36404</code></td><td>Martinroda</td><td>2</td></tr>
    <tr><td><code>99428</code></td><td>Nohra</td><td>2</td></tr>
    <tr><td><code>96515</code></td><td>Oberland am Rennsteig</td><td>2</td></tr>
    <tr><td><code>06556</code></td><td>Ringleben</td><td>2</td></tr>
    <tr><td><code>07429</code></td><td>Rohrbach</td><td>2</td></tr>
    <tr><td><code>07368</code></td><td>Saalburg-Ebersdorf</td><td>2</td></tr>
    <tr><td><code>04603</code></td><td>Saara</td><td>2</td></tr>
    <tr><td><code>99439</code></td><td>Schwerstedt</td><td>2</td></tr>
    <tr><td><code>36448</code></td><td>Steinbach</td><td>2</td></tr>
    <tr><td><code>99974</code></td><td>Unstruttal</td><td>2</td></tr>
  </tbody>
</table>
</div>

> 本州另有 975 个地名未列出。互动地图支持按城市名或 5 位 PLZ 搜索全部 999 条。

## 常见问题 FAQ

<details>
<summary>Q: PLZ 前两位是州代码吗？</summary>

不是。前两位是 Leitregion（邮政区），按投递网络划分。多数州包含多个两位区，少数两位区跨州。例如 12 覆盖柏林与勃兰登堡一部分，39 跨萨克森-安哈尔特。要按州统计请用州代码（BW、BY、BE 等），不要用 PLZ 前两位。

</details>

<details>
<summary>Q: 德国 PLZ 为什么是 5 位纯数字？</summary>

两德统一后，1993 年引入全国统一的 5 位 PLZ 体系，取代东西德各自旧制。纯数字设计便于分拣设备识别，也方便印刷与口头传播。号码按地理分区大致从东北向西南排布，但不严格按州界。

</details>

<details>
<summary>Q: 东德和西德的邮编一样吗？</summary>

1993 年起全国统一用 5 位 PLZ。原东德地区的号码多以 0、1、3、9 开头，原西德多以 2、4—8 开头，这只是历史分区结果，不是现行制度差异。旧版 4 位邮编已停用。

</details>

<details>
<summary>Q: 德国、奥地利、瑞士的邮编会混吗？</summary>

会。三国都用 5 位纯数字，单看号码不能判断国家。跨境寄件必须写清国名；电商表单要让用户选国家，再按国家校验 PLZ 格式，否则会把 8000 号段误判成德国慕尼黑。

</details>

<details>
<summary>Q: PLZ 能定位到门牌吗？</summary>

不能。本数据集给的是每个 PLZ 的代表点，部分地名只有一个质心。要做门级地址匹配，请用 Deutsche Post 的地址数据或 OpenStreetMap 的门牌数据。

</details>

<details>
<summary>Q: 这份数据是哪一年的？</summary>

快照为 2026-12-07，源自 GeoNames 派生表，共 8,320 个州内 PLZ。PLZ 会随新城区与投递路线调整，正式寄件与地址校验请以 [Deutsche Post PLZ 查询](https://www.deutschepost.de/de/s/suche-postleitzahl.html) 为准。

</details>

## 七、数据来源与核对

- 数据：GeoNames 派生的德语区邮编表（CC BY 4.0），取德国部分 8,320 个州内 PLZ；快照存于 `_g/_de_postal_raw.csv`。
- 口径：按 `state_code` 聚合成 16 个州；按 `zipcode` 前两位聚合成 96 个邮政区；城市按 `place` 字段去重；代表 PLZ 取州府城市的最小号。
- 边界：互动地图用站内 `deu-regions` 的 16 州 WGS84 边界；分组为编辑分组，非官方统计口径。
- 快照不等于实时数据。寄件、报税、地址校验以 Deutsche Post 官网为准。

## 八、延伸阅读

- [德国邮政编码互动地图](/maps/de-postal-codes)：16 个州按四大分区着色，输入 5 位 PLZ 或两位区号即可定位，点开一个州看它的主要城市与邮政区。
- [英国邮政编码表](/learn/uk-postcodes)：外向码与内向码的写法，按邮政区查询。
- [美国邮政编码表](/learn/us-zip-codes)：5 位 ZIP Code 与 ZIP+4，按州、城市、前三位号段汇总。
- [日本邮政编码表](/learn/japan-postal-codes)：7 位邮编，按都道府县与市区町村汇总。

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
