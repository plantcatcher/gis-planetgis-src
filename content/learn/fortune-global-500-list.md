---
slug: fortune-global-500-list
title: 2026《财富》世界500强完整名单：500家企业逐家列出
summary: 把 2026 年《财富》世界 500 强按名次逐家列全：中文名、英文名、国家、营收、利润，可用搜索框定位任意企业。附 35 国分布、七张统计图，讲清企业数量与营收规模为什么是两张不同的榜。数据与全球500强企业分布图同源。
date: 2026-12-02
category: 地理基础
subject: 人文地理
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-02-learn-fortune500-list-cover.jpg
tags: 财富500强,世界500强,企业名单,营收,利润,总部经济,美国,中国,日本,经济地理,数据可视化
tableSearch: true
tableSearchPlaceholder: 输入名次、公司名或国家，如 1 / 亚马逊 / 中国 / Walmart
takeaways: 500家企业合计营收43.1万亿美元 | 美国141家、中国122家、日本40家 | 数量榜与营收榜不是同一张榜
---

> 想按国家逐格点开这张榜，打开[全球500强企业分布图](/maps/world-fortune500)：四档名次口径可切换，可对比企业数量与营收规模，点国家看该国上榜企业。本文是这张图的数据底稿，把 500 家企业逐行列全。

## 一、先把口径摆平

《财富》世界 500 强按营业收入给全球公司排位。2026 年榜单于 7 月 28 日发布，依据 2025 财年营收。上榜 500 家企业合计营收 43.06 万亿美元，合计利润 3.39 万亿美元；第 500 名营收 331.7 亿美元，这是榜单门槛。

本文只做三件事：把榜单逐家列出；按国家聚合；用统计图讲清这份名单的结构。所有数字从财富中文网公布的榜单表格逐行抓取，原始快照和生成脚本放在项目 `_g/` 目录，可复现。

- **营收与利润单位**：榜单原始单位为百万美元。正文与表格换算为亿美元或万亿美元，保留一位或两位小数。
- **国家归属**：沿用榜单自带的国家列。该列已把台湾地区企业并入中国，本文不再二次合并，也不单列。
- **排名口径**：《财富》500 强按名次排序，无并列名次。前 100 恰好 100 家，前 50 恰好 50 家。
- **名单范围**：仅含 500 家上榜企业。未上榜公司、榜单之外的子公司均不在内。

:::chart bar
title: 上榜企业数前 12 名：美国 141 家，中国 122 家
items: 美国=141; 中国=122; 日本=40; 德国=28; 法国=24; 英国=21; 加拿大=14; 韩国=13; 瑞士=12; 印度=10; 荷兰=9; 西班牙=9
unit: 家
note: 按榜单国家列统计。中国数字已含台湾地区企业。35 个国家有企业上榜，前三国合计 303 家，占 60.6%。
:::

美国 141 家、中国 122 家、日本 40 家，三国合计 303 家，占榜单的 60.6%。前十国合计 425 家。余下 25 国分掉 75 家。

## 二、500 家企业完整名单

页面顶部的搜索框逐行筛选。输入名次（`1`）、中文名（`亚马逊`）、英文名（`Walmart`）或国家（`中国`），表格立刻收窄到命中行；清空输入恢复全部。利润为负的企业在数字前加负号，共 34 家。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>名次</th><th>公司（中文）</th><th>公司（英文）</th><th>国家 / 地区</th><th>营收（亿美元）</th><th>利润（亿美元）</th></tr>
  </thead>
  <tbody>
<tr><td>1</td><td>亚马逊</td><td>AMAZON.COM</td><td>美国</td><td>7169.2</td><td>776.7</td></tr>
<tr><td>2</td><td>沃尔玛</td><td>WALMART</td><td>美国</td><td>7131.6</td><td>218.9</td></tr>
<tr><td>3</td><td>国家电网有限公司</td><td>STATE GRID</td><td>中国</td><td>5553.7</td><td>111.2</td></tr>
<tr><td>4</td><td>联合健康集团</td><td>UNITEDHEALTH GROUP</td><td>美国</td><td>4475.7</td><td>120.6</td></tr>
<tr><td>5</td><td>沙特阿美公司</td><td>SAUDI ARAMCO</td><td>沙特阿拉伯</td><td>4455.3</td><td>927.9</td></tr>
<tr><td>6</td><td>苹果公司</td><td>APPLE</td><td>美国</td><td>4161.6</td><td>1120.1</td></tr>
<tr><td>7</td><td>麦克森公司</td><td>MCKESSON</td><td>美国</td><td>4034.3</td><td>47.6</td></tr>
<tr><td>8</td><td>Alphabet公司</td><td>ALPHABET</td><td>美国</td><td>4028.4</td><td>1321.7</td></tr>
<tr><td>9</td><td>CVS Health公司</td><td>CVS HEALTH</td><td>美国</td><td>4020.7</td><td>17.7</td></tr>
<tr><td>10</td><td>中国石油天然气集团有限公司</td><td>CHINA NATIONAL PETROLEUM</td><td>中国</td><td>4019.3</td><td>211.6</td></tr>
<tr><td>11</td><td>伯克希尔－哈撒韦公司</td><td>BERKSHIRE HATHAWAY</td><td>美国</td><td>3714.4</td><td>669.7</td></tr>
<tr><td>12</td><td>中国石油化工集团有限公司</td><td>SINOPEC GROUP</td><td>中国</td><td>3640.3</td><td>50.9</td></tr>
<tr><td>13</td><td>大众公司</td><td>VOLKSWAGEN</td><td>德国</td><td>3630.9</td><td>82.6</td></tr>
<tr><td>14</td><td>丰田汽车公司</td><td>TOYOTA MOTOR</td><td>日本</td><td>3363.1</td><td>255.3</td></tr>
<tr><td>15</td><td>埃克森美孚</td><td>EXXON MOBIL</td><td>美国</td><td>3322.4</td><td>288.4</td></tr>
<tr><td>16</td><td>Cencora公司</td><td>CENCORA</td><td>美国</td><td>3213.3</td><td>15.5</td></tr>
<tr><td>17</td><td>中国建筑集团有限公司</td><td>CHINA STATE CONSTRUCTION ENGINEERING</td><td>中国</td><td>2898.9</td><td>31.2</td></tr>
<tr><td>18</td><td>微软</td><td>MICROSOFT</td><td>美国</td><td>2817.2</td><td>1018.3</td></tr>
<tr><td>19</td><td>摩根大通公司</td><td>JPMORGAN CHASE</td><td>美国</td><td>2803.4</td><td>570.5</td></tr>
<tr><td>20</td><td>开市客</td><td>COSTCO WHOLESALE</td><td>美国</td><td>2752.3</td><td>81.0</td></tr>
<tr><td>21</td><td>信诺集团</td><td>CIGNA GROUP</td><td>美国</td><td>2749.0</td><td>59.6</td></tr>
<tr><td>22</td><td>壳牌公司</td><td>SHELL</td><td>英国</td><td>2737.3</td><td>178.4</td></tr>
<tr><td>23</td><td>鸿海精密工业股份有限公司</td><td>HON HAI PRECISION INDUSTRY</td><td>中国</td><td>2600.8</td><td>60.8</td></tr>
<tr><td>24</td><td>嘉能可</td><td>GLENCORE</td><td>瑞士</td><td>2475.3</td><td>3.6</td></tr>
<tr><td>25</td><td>托克集团</td><td>TRAFIGURA GROUP</td><td>新加坡</td><td>2402.7</td><td>26.7</td></tr>
<tr><td>26</td><td>三星电子</td><td>SAMSUNG ELECTRONICS</td><td>韩国</td><td>2346.8</td><td>311.4</td></tr>
<tr><td>27</td><td>嘉德诺健康集团</td><td>CARDINAL HEALTH</td><td>美国</td><td>2225.8</td><td>15.6</td></tr>
<tr><td>28</td><td>英伟达公司</td><td>NVIDIA</td><td>美国</td><td>2159.4</td><td>1200.7</td></tr>
<tr><td>29</td><td>中国工商银行股份有限公司</td><td>INDUSTRIAL &amp; COMMERCIAL BANK OF CHINA</td><td>中国</td><td>2105.9</td><td>512.8</td></tr>
<tr><td>30</td><td>Meta Platforms公司</td><td>META PLATFORMS</td><td>美国</td><td>2009.7</td><td>604.6</td></tr>
<tr><td>31</td><td>Elevance Health公司</td><td>ELEVANCE HEALTH</td><td>美国</td><td>1991.2</td><td>56.6</td></tr>
<tr><td>32</td><td>Centene公司</td><td>CENTENE</td><td>美国</td><td>1947.8</td><td>-66.7</td></tr>
<tr><td>33</td><td>英国石油公司</td><td>BP</td><td>英国</td><td>1925.5</td><td>0.6</td></tr>
<tr><td>34</td><td>美国银行</td><td>BANK OF AMERICA</td><td>美国</td><td>1915.7</td><td>305.1</td></tr>
<tr><td>35</td><td>中国农业银行股份有限公司</td><td>AGRICULTURAL BANK OF CHINA</td><td>中国</td><td>1907.1</td><td>404.9</td></tr>
<tr><td>36</td><td>雪佛龙</td><td>CHEVRON</td><td>美国</td><td>1890.3</td><td>123.0</td></tr>
<tr><td>37</td><td>中国建设银行股份有限公司</td><td>CHINA CONSTRUCTION BANK</td><td>中国</td><td>1886.6</td><td>471.5</td></tr>
<tr><td>38</td><td>福特汽车公司</td><td>FORD MOTOR</td><td>美国</td><td>1872.7</td><td>-81.8</td></tr>
<tr><td>39</td><td>通用汽车公司</td><td>GENERAL MOTORS</td><td>美国</td><td>1850.2</td><td>27.0</td></tr>
<tr><td>40</td><td>道达尔能源公司</td><td>TOTALENERGIES</td><td>法国</td><td>1823.4</td><td>131.3</td></tr>
<tr><td>41</td><td>京东集团股份有限公司</td><td>JD.COM</td><td>中国</td><td>1821.3</td><td>27.3</td></tr>
<tr><td>42</td><td>中国人寿保险（集团）公司</td><td>CHINA LIFE INSURANCE</td><td>中国</td><td>1782.2</td><td>35.5</td></tr>
<tr><td>43</td><td>Stellantis集团</td><td>STELLANTIS</td><td>荷兰</td><td>1731.4</td><td>-252.3</td></tr>
<tr><td>44</td><td>中国银行股份有限公司</td><td>BANK OF CHINA</td><td>中国</td><td>1715.8</td><td>338.1</td></tr>
<tr><td>45</td><td>花旗集团</td><td>CITIGROUP</td><td>美国</td><td>1683.0</td><td>143.1</td></tr>
<tr><td>46</td><td>家得宝</td><td>HOME DEPOT</td><td>美国</td><td>1646.8</td><td>141.6</td></tr>
<tr><td>47</td><td>房利美</td><td>FANNIE MAE</td><td>美国</td><td>1591.7</td><td>143.6</td></tr>
<tr><td>48</td><td>中国平安保险（集团）股份有限公司</td><td>PING AN INSURANCE</td><td>中国</td><td>1586.5</td><td>187.5</td></tr>
<tr><td>49</td><td>中国铁路工程集团有限公司</td><td>CHINA RAILWAY ENGINEERING GROUP</td><td>中国</td><td>1522.0</td><td>12.5</td></tr>
<tr><td>50</td><td>宝马集团</td><td>BMW GROUP</td><td>德国</td><td>1505.2</td><td>82.3</td></tr>
<tr><td>51</td><td>梅赛德斯-奔驰集团</td><td>MERCEDES-BENZ GROUP</td><td>德国</td><td>1491.3</td><td>58.0</td></tr>
<tr><td>52</td><td>克罗格</td><td>KROGER</td><td>美国</td><td>1476.4</td><td>10.2</td></tr>
<tr><td>53</td><td>中国移动通信集团有限公司</td><td>CHINA MOBILE COMMUNICATIONS</td><td>中国</td><td>1465.5</td><td>147.9</td></tr>
<tr><td>54</td><td>西班牙国家银行</td><td>BANCO SANTANDER</td><td>西班牙</td><td>1450.7</td><td>159.0</td></tr>
<tr><td>55</td><td>本田汽车</td><td>HONDA MOTOR</td><td>日本</td><td>1446.3</td><td>-28.1</td></tr>
<tr><td>56</td><td>阿里巴巴集团控股有限公司</td><td>ALIBABA GROUP HOLDING</td><td>中国</td><td>1441.7</td><td>145.9</td></tr>
<tr><td>57</td><td>中国铁道建筑集团有限公司</td><td>CHINA RAILWAY CONSTRUCTION</td><td>中国</td><td>1435.1</td><td>11.5</td></tr>
<tr><td>58</td><td>法国巴黎银行</td><td>BNP PARIBAS</td><td>法国</td><td>1416.4</td><td>137.9</td></tr>
<tr><td>59</td><td>中国中信集团有限公司</td><td>CITIC GROUP</td><td>中国</td><td>1392.8</td><td>41.7</td></tr>
<tr><td>60</td><td>威瑞森电信</td><td>VERIZON COMMUNICATIONS</td><td>美国</td><td>1381.9</td><td>171.7</td></tr>
<tr><td>61</td><td>Phillips 66公司</td><td>PHILLIPS 66</td><td>美国</td><td>1365.6</td><td>44.0</td></tr>
<tr><td>62</td><td>汇丰银行控股公司</td><td>HSBC HOLDINGS</td><td>英国</td><td>1356.2</td><td>222.8</td></tr>
<tr><td>63</td><td>马拉松原油公司</td><td>MARATHON PETROLEUM</td><td>美国</td><td>1352.2</td><td>40.5</td></tr>
<tr><td>64</td><td>俄罗斯联邦储蓄银行</td><td>SBERBANK</td><td>俄罗斯</td><td>1350.8</td><td>203.6</td></tr>
<tr><td>65</td><td>德国电信</td><td>DEUTSCHE TELEKOM</td><td>德国</td><td>1343.1</td><td>108.4</td></tr>
<tr><td>66</td><td>中国交通建设集团有限公司</td><td>CHINA COMMUNICATIONS CONSTRUCTION</td><td>中国</td><td>1340.9</td><td>2.8</td></tr>
<tr><td>67</td><td>安联保险集团</td><td>ALLIANZ</td><td>德国</td><td>1339.8</td><td>121.5</td></tr>
<tr><td>68</td><td>中国华润有限公司</td><td>CHINA RESOURCES</td><td>中国</td><td>1332.9</td><td>36.1</td></tr>
<tr><td>69</td><td>StoneX集团</td><td>STONEX GROUP</td><td>美国</td><td>1323.8</td><td>3.1</td></tr>
<tr><td>70</td><td>州立农业保险公司</td><td>STATE FARM INSURANCE</td><td>美国</td><td>1323.1</td><td>129.4</td></tr>
<tr><td>71</td><td>房地美</td><td>FREDDIE MAC</td><td>美国</td><td>1316.9</td><td>107.3</td></tr>
<tr><td>72</td><td>现代汽车</td><td>HYUNDAI MOTOR</td><td>韩国</td><td>1310.2</td><td>66.4</td></tr>
<tr><td>73</td><td>哈门那公司</td><td>HUMANA</td><td>美国</td><td>1296.6</td><td>11.9</td></tr>
<tr><td>74</td><td>法国电力公司</td><td>ELECTRICITÉ DE FRANCE</td><td>法国</td><td>1277.5</td><td>94.4</td></tr>
<tr><td>75</td><td>美国电话电报公司</td><td>AT&amp;T</td><td>美国</td><td>1256.5</td><td>219.5</td></tr>
<tr><td>76</td><td>三菱商事株式会社</td><td>MITSUBISHI</td><td>日本</td><td>1255.1</td><td>53.1</td></tr>
<tr><td>77</td><td>高盛集团</td><td>GOLDMAN SACHS GROUP</td><td>美国</td><td>1251.0</td><td>171.8</td></tr>
<tr><td>78</td><td>恒力集团有限公司</td><td>HENGLI GROUP</td><td>中国</td><td>1250.8</td><td>4.4</td></tr>
<tr><td>79</td><td>美国康卡斯特电信公司</td><td>COMCAST</td><td>美国</td><td>1237.1</td><td>200.0</td></tr>
<tr><td>80</td><td>美国富国银行</td><td>WELLS FARGO</td><td>美国</td><td>1235.3</td><td>213.4</td></tr>
<tr><td>81</td><td>华为投资控股有限公司</td><td>HUAWEI INVESTMENT &amp; HOLDING</td><td>中国</td><td>1225.6</td><td>93.4</td></tr>
<tr><td>82</td><td>台积公司</td><td>TAIWAN SEMICONDUCTOR MANUFACTURING</td><td>中国</td><td>1222.6</td><td>544.9</td></tr>
<tr><td>83</td><td>中国海洋石油集团有限公司</td><td>CHINA NATIONAL OFFSHORE OIL</td><td>中国</td><td>1209.1</td><td>126.6</td></tr>
<tr><td>84</td><td>摩根士丹利</td><td>MORGAN STANLEY</td><td>美国</td><td>1196.6</td><td>168.6</td></tr>
<tr><td>85</td><td>信实工业公司</td><td>RELIANCE INDUSTRIES</td><td>印度</td><td>1196.5</td><td>91.4</td></tr>
<tr><td>86</td><td>中国南方电网有限责任公司</td><td>CHINA SOUTHERN POWER GRID</td><td>中国</td><td>1188.0</td><td>33.4</td></tr>
<tr><td>87</td><td>山东能源集团有限公司</td><td>SHANDONG ENERGY GROUP</td><td>中国</td><td>1165.6</td><td>-5.5</td></tr>
<tr><td>88</td><td>瓦莱罗能源公司</td><td>VALERO ENERGY</td><td>美国</td><td>1159.4</td><td>23.5</td></tr>
<tr><td>89</td><td>俄罗斯天然气工业股份公司</td><td>GAZPROM</td><td>俄罗斯</td><td>1148.7</td><td>155.8</td></tr>
<tr><td>90</td><td>戴尔科技公司</td><td>DELL TECHNOLOGIES</td><td>美国</td><td>1135.4</td><td>59.4</td></tr>
<tr><td>91</td><td>比亚迪股份有限公司</td><td>BYD</td><td>中国</td><td>1118.5</td><td>45.4</td></tr>
<tr><td>92</td><td>印度人寿保险公司</td><td>LIFE INSURANCE CORP. OF INDIA</td><td>印度</td><td>1103.2</td><td>65.0</td></tr>
<tr><td>93</td><td>雀巢公司</td><td>NESTLÉ</td><td>瑞士</td><td>1077.4</td><td>108.7</td></tr>
<tr><td>94</td><td>安盛</td><td>AXA</td><td>法国</td><td>1077.1</td><td>110.5</td></tr>
<tr><td>95</td><td>Equinor公司</td><td>EQUINOR</td><td>挪威</td><td>1064.6</td><td>50.4</td></tr>
<tr><td>96</td><td>塔吉特公司</td><td>TARGET</td><td>美国</td><td>1047.8</td><td>37.0</td></tr>
<tr><td>97</td><td>腾讯控股有限公司</td><td>TENCENT HOLDINGS</td><td>中国</td><td>1045.9</td><td>312.8</td></tr>
<tr><td>98</td><td>皇家阿霍德德尔海兹集团</td><td>ROYAL AHOLD DELHAIZE</td><td>荷兰</td><td>1041.7</td><td>25.5</td></tr>
<tr><td>99</td><td>中国五矿集团有限公司</td><td>CHINA MINMETALS</td><td>中国</td><td>1041.4</td><td>2.5</td></tr>
<tr><td>100</td><td>中国宝武钢铁集团有限公司</td><td>CHINA BAOWU STEEL GROUP</td><td>中国</td><td>1029.8</td><td>23.5</td></tr>
<tr><td>101</td><td>REWE集团</td><td>REWE GROUP</td><td>德国</td><td>1027.6</td><td>5.7</td></tr>
<tr><td>102</td><td>博世集团</td><td>BOSCH GROUP</td><td>德国</td><td>1026.1</td><td>-9.5</td></tr>
<tr><td>103</td><td>法国兴业银行</td><td>SOCIÉTÉ GÉNÉRALE</td><td>法国</td><td>1024.2</td><td>67.7</td></tr>
<tr><td>104</td><td>中国电力建设集团有限公司</td><td>POWERCHINA</td><td>中国</td><td>1018.5</td><td>4.3</td></tr>
<tr><td>105</td><td>乐购</td><td>TESCO</td><td>英国</td><td>985.0</td><td>23.9</td></tr>
<tr><td>106</td><td>家乐福</td><td>CARREFOUR</td><td>法国</td><td>983.8</td><td>3.6</td></tr>
<tr><td>107</td><td>日本伊藤忠商事株式会社</td><td>ITOCHU</td><td>日本</td><td>983.5</td><td>59.7</td></tr>
<tr><td>108</td><td>国家能源投资集团有限责任公司</td><td>CHINA ENERGY INVESTMENT</td><td>中国</td><td>983.4</td><td>76.8</td></tr>
<tr><td>109</td><td>俄罗斯石油公司</td><td>ROSNEFT OIL</td><td>俄罗斯</td><td>982.2</td><td>34.9</td></tr>
<tr><td>110</td><td>加拿大皇家银行</td><td>ROYAL BANK OF CANADA</td><td>加拿大</td><td>981.3</td><td>145.4</td></tr>
<tr><td>111</td><td>日本生命保险公司</td><td>NIPPON LIFE INSURANCE</td><td>日本</td><td>980.3</td><td>40.2</td></tr>
<tr><td>112</td><td>厦门建发集团有限公司</td><td>XIAMEN C&amp;D</td><td>中国</td><td>970.3</td><td>-5.1</td></tr>
<tr><td>113</td><td>三菱日联金融集团</td><td>MITSUBISHI UFJ FINANCIAL GROUP</td><td>日本</td><td>970.1</td><td>161.1</td></tr>
<tr><td>114</td><td>日本电报电话公司</td><td>NTT</td><td>日本</td><td>956.1</td><td>68.8</td></tr>
<tr><td>115</td><td>浙江荣盛控股集团有限公司</td><td>ZHEJIANG RONGSHENG HOLDING GROUP</td><td>中国</td><td>948.3</td><td>0.1</td></tr>
<tr><td>116</td><td>特斯拉</td><td>TESLA</td><td>美国</td><td>948.3</td><td>37.9</td></tr>
<tr><td>117</td><td>华特迪士尼公司</td><td>WALT DISNEY</td><td>美国</td><td>944.2</td><td>124.0</td></tr>
<tr><td>118</td><td>埃尼石油公司</td><td>ENI</td><td>意大利</td><td>943.3</td><td>29.4</td></tr>
<tr><td>119</td><td>中国邮政集团有限公司</td><td>CHINA POST GROUP</td><td>中国</td><td>942.2</td><td>29.3</td></tr>
<tr><td>120</td><td>强生</td><td>JOHNSON &amp; JOHNSON</td><td>美国</td><td>941.9</td><td>268.0</td></tr>
<tr><td>121</td><td>百事公司</td><td>PEPSICO</td><td>美国</td><td>939.2</td><td>82.4</td></tr>
<tr><td>122</td><td>敦豪集团</td><td>DHL GROUP</td><td>德国</td><td>934.5</td><td>39.5</td></tr>
<tr><td>123</td><td>中国人民保险集团股份有限公司</td><td>PEOPLE'S INSURANCE CO. OF CHINA</td><td>中国</td><td>931.1</td><td>64.3</td></tr>
<tr><td>124</td><td>三井物产株式会社</td><td>MITSUI</td><td>日本</td><td>928.6</td><td>55.3</td></tr>
<tr><td>125</td><td>上海汽车集团股份有限公司</td><td>SAIC MOTOR</td><td>中国</td><td>913.0</td><td>14.1</td></tr>
<tr><td>126</td><td>迪奥公司</td><td>CHRISTIAN DIOR</td><td>法国</td><td>911.4</td><td>51.1</td></tr>
<tr><td>127</td><td>意大利国家电力公司</td><td>ENEL</td><td>意大利</td><td>906.2</td><td>47.7</td></tr>
<tr><td>128</td><td>波音</td><td>BOEING</td><td>美国</td><td>894.6</td><td>22.4</td></tr>
<tr><td>129</td><td>中国医药集团有限公司</td><td>SINOPHARM</td><td>中国</td><td>893.5</td><td>8.1</td></tr>
<tr><td>130</td><td>印度石油公司</td><td>INDIAN OIL</td><td>印度</td><td>892.5</td><td>47.6</td></tr>
<tr><td>131</td><td>巴西国家石油公司</td><td>PETROBRAS</td><td>巴西</td><td>892.0</td><td>196.3</td></tr>
<tr><td>132</td><td>意昂集团</td><td>E.ON</td><td>德国</td><td>887.7</td><td>19.6</td></tr>
<tr><td>133</td><td>联合包裹速递服务公司</td><td>UNITED PARCEL SERVICE</td><td>美国</td><td>886.6</td><td>55.7</td></tr>
<tr><td>134</td><td>中国电信集团有限公司</td><td>CHINA TELECOMMUNICATIONS</td><td>中国</td><td>886.3</td><td>27.3</td></tr>
<tr><td>135</td><td>雷神技术公司</td><td>RTX</td><td>美国</td><td>886.0</td><td>67.3</td></tr>
<tr><td>136</td><td>Rajesh Exports公司</td><td>RAJESH EXPORTS</td><td>印度</td><td>881.6</td><td>0.1</td></tr>
<tr><td>137</td><td>联邦快递</td><td>FEDEX</td><td>美国</td><td>879.3</td><td>40.9</td></tr>
<tr><td>138</td><td>浙江吉利控股集团有限公司</td><td>ZHEJIANG GEELY HOLDING GROUP</td><td>中国</td><td>878.7</td><td>-9.0</td></tr>
<tr><td>139</td><td>前进保险公司</td><td>PROGRESSIVE</td><td>美国</td><td>876.7</td><td>113.1</td></tr>
<tr><td>140</td><td>多伦多道明银行</td><td>TORONTO-DOMINION BANK</td><td>加拿大</td><td>873.5</td><td>146.6</td></tr>
<tr><td>141</td><td>索尼</td><td>SONY</td><td>日本</td><td>873.0</td><td>-21.7</td></tr>
<tr><td>142</td><td>SK集团</td><td>SK</td><td>韩国</td><td>872.4</td><td>11.2</td></tr>
<tr><td>143</td><td>西门子</td><td>SIEMENS</td><td>德国</td><td>870.7</td><td>106.1</td></tr>
<tr><td>144</td><td>西班牙对外银行</td><td>BANCO BILBAO VIZCAYA ARGENTARIA</td><td>西班牙</td><td>870.1</td><td>118.6</td></tr>
<tr><td>145</td><td>美国劳氏公司</td><td>LOWE'S</td><td>美国</td><td>862.9</td><td>66.5</td></tr>
<tr><td>146</td><td>巴西JBS公司</td><td>JBS</td><td>荷兰</td><td>861.8</td><td>20.2</td></tr>
<tr><td>147</td><td>Energy Transfer公司</td><td>ENERGY TRANSFER</td><td>美国</td><td>855.4</td><td>44.3</td></tr>
<tr><td>148</td><td>英国劳埃德银行集团</td><td>LLOYDS BANKING GROUP</td><td>英国</td><td>854.3</td><td>61.4</td></tr>
<tr><td>149</td><td>万喜集团</td><td>VINCI</td><td>法国</td><td>853.9</td><td>55.3</td></tr>
<tr><td>150</td><td>法国农业信贷银行</td><td>CRÉDIT AGRICOLE</td><td>法国</td><td>843.7</td><td>79.8</td></tr>
<tr><td>151</td><td>宝洁公司</td><td>PROCTER &amp; GAMBLE</td><td>美国</td><td>842.8</td><td>159.7</td></tr>
<tr><td>152</td><td>艾伯森公司</td><td>ALBERTSONS</td><td>美国</td><td>831.7</td><td>2.2</td></tr>
<tr><td>153</td><td>联想集团有限公司</td><td>LENOVO GROUP</td><td>中国</td><td>830.7</td><td>19.1</td></tr>
<tr><td>154</td><td>物产中大集团股份有限公司</td><td>WUCHAN ZHONGDA GROUP</td><td>中国</td><td>829.8</td><td>5.0</td></tr>
<tr><td>155</td><td>空中客车公司</td><td>AIRBUS</td><td>荷兰</td><td>828.1</td><td>58.9</td></tr>
<tr><td>156</td><td>山东魏桥创业集团有限公司</td><td>SHANDONG WEIQIAO PIONEERING GROUP</td><td>中国</td><td>823.0</td><td>23.5</td></tr>
<tr><td>157</td><td>中粮集团有限公司</td><td>COFCO</td><td>中国</td><td>819.5</td><td>3.3</td></tr>
<tr><td>158</td><td>盛虹控股集团有限公司</td><td>SHENGHONG HOLDING GROUP</td><td>中国</td><td>818.1</td><td>4.9</td></tr>
<tr><td>159</td><td>西斯科公司</td><td>SYSCO</td><td>美国</td><td>813.7</td><td>18.3</td></tr>
<tr><td>160</td><td>Engie集团</td><td>ENGIE</td><td>法国</td><td>811.5</td><td>43.2</td></tr>
<tr><td>161</td><td>泰国国家石油有限公司</td><td>PTT</td><td>泰国</td><td>810.4</td><td>27.4</td></tr>
<tr><td>162</td><td>印度国家银行</td><td>STATE BANK OF INDIA</td><td>印度</td><td>806.5</td><td>94.3</td></tr>
<tr><td>163</td><td>美国邮政</td><td>U.S. POSTAL SERVICE</td><td>美国</td><td>805.8</td><td>-89.8</td></tr>
<tr><td>164</td><td>江西铜业集团有限公司</td><td>JIANGXI COPPER</td><td>中国</td><td>804.9</td><td>5.2</td></tr>
<tr><td>165</td><td>美国运通公司</td><td>AMERICAN EXPRESS</td><td>美国</td><td>804.6</td><td>108.3</td></tr>
<tr><td>166</td><td>起亚公司</td><td>KIA</td><td>韩国</td><td>802.9</td><td>53.2</td></tr>
<tr><td>167</td><td>ADM公司</td><td>ARCHER DANIELS MIDLAND</td><td>美国</td><td>802.7</td><td>10.8</td></tr>
<tr><td>168</td><td>日产汽车</td><td>NISSAN MOTOR</td><td>日本</td><td>796.7</td><td>-35.4</td></tr>
<tr><td>169</td><td>墨西哥石油公司</td><td>PEMEX</td><td>墨西哥</td><td>795.7</td><td>-42.5</td></tr>
<tr><td>170</td><td>太平洋建设集团有限公司</td><td>PACIFIC CONSTRUCTION GROUP</td><td>中国</td><td>792.9</td><td>51.6</td></tr>
<tr><td>171</td><td>法国BPCE银行集团</td><td>GROUPE BPCE</td><td>法国</td><td>789.4</td><td>45.8</td></tr>
<tr><td>172</td><td>瑞银集团</td><td>UBS GROUP</td><td>瑞士</td><td>787.9</td><td>77.7</td></tr>
<tr><td>173</td><td>美国大都会集团</td><td>METLIFE</td><td>美国</td><td>770.8</td><td>33.8</td></tr>
<tr><td>174</td><td>伊塔乌联合银行控股公司</td><td>ITAÚ UNIBANCO HOLDING</td><td>巴西</td><td>767.9</td><td>80.2</td></tr>
<tr><td>175</td><td>丰田通商公司</td><td>TOYOTA TSUSHO</td><td>日本</td><td>767.2</td><td>24.6</td></tr>
<tr><td>176</td><td>瑞士罗氏公司</td><td>ROCHE GROUP</td><td>瑞士</td><td>762.7</td><td>155.1</td></tr>
<tr><td>177</td><td>日本邮政控股公司</td><td>JAPAN POST HOLDINGS</td><td>日本</td><td>759.1</td><td>24.9</td></tr>
<tr><td>178</td><td>HCA 医疗保健公司</td><td>HCA HEALTHCARE</td><td>美国</td><td>756.0</td><td>67.8</td></tr>
<tr><td>179</td><td>EP集团</td><td>EP GROUP</td><td>捷克</td><td>753.9</td><td>25.7</td></tr>
<tr><td>180</td><td>博枫公司</td><td>BROOKFIELD</td><td>加拿大</td><td>751.0</td><td>13.1</td></tr>
<tr><td>181</td><td>洛克希德－马丁</td><td>LOCKHEED MARTIN</td><td>美国</td><td>750.5</td><td>50.2</td></tr>
<tr><td>182</td><td>第一生命保险集团</td><td>DAIICHI LIFE GROUP</td><td>日本</td><td>750.3</td><td>29.0</td></tr>
<tr><td>183</td><td>中国第一汽车集团有限公司</td><td>CHINA FAW GROUP</td><td>中国</td><td>744.0</td><td>14.4</td></tr>
<tr><td>184</td><td>美国纽约人寿保险公司</td><td>NEW YORK LIFE INSURANCE</td><td>美国</td><td>731.5</td><td>12.1</td></tr>
<tr><td>185</td><td>Alimentation Couche-Tard公司</td><td>ALIMENTATION COUCHE-TARD</td><td>加拿大</td><td>728.6</td><td>25.8</td></tr>
<tr><td>186</td><td>巴克莱</td><td>BARCLAYS</td><td>英国</td><td>719.3</td><td>94.5</td></tr>
<tr><td>187</td><td>荷兰国际集团</td><td>ING GROUP</td><td>荷兰</td><td>719.0</td><td>93.9</td></tr>
<tr><td>188</td><td>交通银行股份有限公司</td><td>BANK OF COMMUNICATIONS</td><td>中国</td><td>717.9</td><td>133.0</td></tr>
<tr><td>189</td><td>德意志银行</td><td>DEUTSCHE BANK</td><td>德国</td><td>716.2</td><td>74.5</td></tr>
<tr><td>190</td><td>日本三井住友金融集团</td><td>SUMITOMO MITSUI FINANCIAL GROUP</td><td>日本</td><td>716.0</td><td>105.0</td></tr>
<tr><td>191</td><td>巴斯夫公司</td><td>BASF</td><td>德国</td><td>715.1</td><td>18.3</td></tr>
<tr><td>192</td><td>日本永旺集团</td><td>AEON</td><td>日本</td><td>714.8</td><td>4.8</td></tr>
<tr><td>193</td><td>波兰国营石油公司</td><td>ORLEN</td><td>波兰</td><td>712.8</td><td>6.7</td></tr>
<tr><td>194</td><td>印尼国家石油公司</td><td>PERTAMINA</td><td>印度尼西亚</td><td>708.9</td><td>33.5</td></tr>
<tr><td>195</td><td>丰益国际</td><td>WILMAR INTERNATIONAL</td><td>新加坡</td><td>704.2</td><td>14.1</td></tr>
<tr><td>196</td><td>邦吉公司</td><td>BUNGE GLOBAL</td><td>瑞士</td><td>703.3</td><td>8.2</td></tr>
<tr><td>197</td><td>日立</td><td>HITACHI</td><td>日本</td><td>702.5</td><td>53.2</td></tr>
<tr><td>198</td><td>纬创集团</td><td>WISTRON</td><td>中国</td><td>701.8</td><td>8.8</td></tr>
<tr><td>199</td><td>俄罗斯外贸银行</td><td>VTB BANK</td><td>俄罗斯</td><td>698.7</td><td>57.7</td></tr>
<tr><td>200</td><td>慕尼黑再保险集团</td><td>MUNICH RE GROUP</td><td>德国</td><td>698.2</td><td>69.0</td></tr>
<tr><td>201</td><td>浙江恒逸集团有限公司</td><td>ZHEJIANG HENGYI GROUP</td><td>中国</td><td>697.8</td><td>0.6</td></tr>
<tr><td>202</td><td>苏黎世保险集团</td><td>ZURICH INSURANCE GROUP</td><td>瑞士</td><td>697.8</td><td>68.0</td></tr>
<tr><td>203</td><td>KOC集团</td><td>KOÇ HOLDING</td><td>土耳其</td><td>697.4</td><td>5.6</td></tr>
<tr><td>204</td><td>埃森哲</td><td>ACCENTURE</td><td>爱尔兰</td><td>696.7</td><td>76.8</td></tr>
<tr><td>205</td><td>Seven &amp; I 控股公司</td><td>SEVEN &amp; I HOLDINGS</td><td>日本</td><td>695.8</td><td>19.5</td></tr>
<tr><td>206</td><td>第一资本金融公司</td><td>CAPITAL ONE FINANCIAL</td><td>美国</td><td>692.5</td><td>24.5</td></tr>
<tr><td>207</td><td>中国铝业集团有限公司</td><td>ALUMINUM CORP. OF CHINA</td><td>中国</td><td>689.1</td><td>13.4</td></tr>
<tr><td>208</td><td>印度石油天然气公司</td><td>OIL &amp; NATURAL GAS</td><td>印度</td><td>688.9</td><td>46.9</td></tr>
<tr><td>209</td><td>Uniper公司</td><td>UNIPER</td><td>德国</td><td>687.5</td><td>15.8</td></tr>
<tr><td>210</td><td>SK海力士公司</td><td>SK HYNIX</td><td>韩国</td><td>683.4</td><td>301.9</td></tr>
<tr><td>211</td><td>广达电脑公司</td><td>QUANTA COMPUTER</td><td>中国</td><td>681.6</td><td>24.1</td></tr>
<tr><td>212</td><td>中国保利集团有限公司</td><td>CHINA POLY GROUP</td><td>中国</td><td>681.2</td><td>5.0</td></tr>
<tr><td>213</td><td>金川集团股份有限公司</td><td>JINCHUAN GROUP</td><td>中国</td><td>681.2</td><td>9.8</td></tr>
<tr><td>214</td><td>韩国电力公司</td><td>KOREA ELECTRIC POWER</td><td>韩国</td><td>679.3</td><td>60.1</td></tr>
<tr><td>215</td><td>好事达</td><td>ALLSTATE</td><td>美国</td><td>676.9</td><td>102.8</td></tr>
<tr><td>216</td><td>卡特彼勒</td><td>CATERPILLAR</td><td>美国</td><td>675.9</td><td>88.8</td></tr>
<tr><td>217</td><td>国际商业机器公司</td><td>INTERNATIONAL BUSINESS MACHINES</td><td>美国</td><td>675.4</td><td>105.9</td></tr>
<tr><td>218</td><td>意大利忠利保险公司</td><td>ASSICURAZIONI GENERALI</td><td>意大利</td><td>673.2</td><td>47.1</td></tr>
<tr><td>219</td><td>日本制铁公司</td><td>NIPPON STEEL</td><td>日本</td><td>667.7</td><td>1.1</td></tr>
<tr><td>220</td><td>巴西银行</td><td>BANCO DO BRASIL</td><td>巴西</td><td>667.7</td><td>24.5</td></tr>
<tr><td>221</td><td>招商银行股份有限公司</td><td>CHINA MERCHANTS BANK</td><td>中国</td><td>663.0</td><td>208.9</td></tr>
<tr><td>222</td><td>联合利华</td><td>UNILEVER</td><td>英国</td><td>656.4</td><td>106.8</td></tr>
<tr><td>223</td><td>雷诺</td><td>RENAULT</td><td>法国</td><td>653.3</td><td>-123.3</td></tr>
<tr><td>224</td><td>美国礼来公司</td><td>ELI LILLY</td><td>美国</td><td>651.8</td><td>206.4</td></tr>
<tr><td>225</td><td>默沙东</td><td>MERCK</td><td>美国</td><td>650.1</td><td>182.5</td></tr>
<tr><td>226</td><td>美国全国保险公司</td><td>NATIONWIDE</td><td>美国</td><td>649.3</td><td>28.3</td></tr>
<tr><td>227</td><td>厦门象屿集团有限公司</td><td>XMXYG</td><td>中国</td><td>645.4</td><td>1.2</td></tr>
<tr><td>228</td><td>引能仕控股株式会社</td><td>ENEOS HOLDINGS</td><td>日本</td><td>643.4</td><td>17.2</td></tr>
<tr><td>229</td><td>法国布伊格集团</td><td>BOUYGUES</td><td>法国</td><td>641.9</td><td>12.8</td></tr>
<tr><td>230</td><td>博通公司</td><td>BROADCOM</td><td>美国</td><td>638.9</td><td>231.3</td></tr>
<tr><td>231</td><td>美的集团股份有限公司</td><td>MIDEA GROUP</td><td>中国</td><td>637.9</td><td>61.1</td></tr>
<tr><td>232</td><td>小米集团</td><td>XIAOMI</td><td>中国</td><td>636.2</td><td>57.9</td></tr>
<tr><td>233</td><td>德国艾德卡公司</td><td>EDEKA ZENTRALE</td><td>德国</td><td>635.3</td><td>4.1</td></tr>
<tr><td>234</td><td>中国能源建设集团有限公司</td><td>CHINA ENERGY ENGINEERING GROUP</td><td>中国</td><td>634.4</td><td>3.4</td></tr>
<tr><td>235</td><td>达美航空</td><td>DELTA AIR LINES</td><td>美国</td><td>633.6</td><td>50.0</td></tr>
<tr><td>236</td><td>大众超级市场公司</td><td>PUBLIX SUPER MARKETS</td><td>美国</td><td>632.1</td><td>47.3</td></tr>
<tr><td>237</td><td>中国远洋海运集团有限公司</td><td>COSCO SHIPPING</td><td>中国</td><td>632.0</td><td>53.6</td></tr>
<tr><td>238</td><td>LG电子</td><td>LG ELECTRONICS</td><td>韩国</td><td>627.5</td><td>6.8</td></tr>
<tr><td>239</td><td>卢克石油公司</td><td>LUKOIL</td><td>俄罗斯</td><td>626.4</td><td>-126.9</td></tr>
<tr><td>240</td><td>辉瑞制药有限公司</td><td>PFIZER</td><td>美国</td><td>625.8</td><td>77.7</td></tr>
<tr><td>241</td><td>TD Synnex公司</td><td>TD SYNNEX</td><td>美国</td><td>625.1</td><td>8.3</td></tr>
<tr><td>242</td><td>马来西亚国家石油公司</td><td>PETRONAS</td><td>马来西亚</td><td>621.7</td><td>95.3</td></tr>
<tr><td>243</td><td>康菲石油公司</td><td>CONOCOPHILLIPS</td><td>美国</td><td>615.5</td><td>79.9</td></tr>
<tr><td>244</td><td>Galaxy Digital公司</td><td>GALAXY DIGITAL</td><td>美国</td><td>613.6</td><td>-2.4</td></tr>
<tr><td>245</td><td>安赛乐米塔尔</td><td>ARCELORMITTAL</td><td>卢森堡</td><td>613.5</td><td>31.5</td></tr>
<tr><td>246</td><td>艾伯维</td><td>ABBVIE</td><td>美国</td><td>611.6</td><td>42.3</td></tr>
<tr><td>247</td><td>保德信金融集团</td><td>PRUDENTIAL FINANCIAL</td><td>美国</td><td>607.7</td><td>35.8</td></tr>
<tr><td>248</td><td>中国太平洋保险(集团)股份有限公司</td><td>CHINA PACIFIC INSURANCE (GROUP)</td><td>中国</td><td>605.4</td><td>74.4</td></tr>
<tr><td>249</td><td>陕西煤业化工集团有限责任公司</td><td>SHAANXI COAL &amp; CHEMICAL INDUSTRY</td><td>中国</td><td>605.4</td><td>12.5</td></tr>
<tr><td>250</td><td>巴西布拉德斯科银行</td><td>BANCO BRADESCO</td><td>巴西</td><td>605.2</td><td>42.3</td></tr>
<tr><td>251</td><td>TJX公司</td><td>TJX</td><td>美国</td><td>603.7</td><td>54.9</td></tr>
<tr><td>252</td><td>厦门国贸控股集团有限公司</td><td>XIAMEN ITG HOLDING GROUP</td><td>中国</td><td>603.0</td><td>-1.3</td></tr>
<tr><td>253</td><td>日本瑞穗金融集团</td><td>MIZUHO FINANCIAL GROUP</td><td>日本</td><td>602.8</td><td>82.8</td></tr>
<tr><td>254</td><td>青山控股集团有限公司</td><td>TSINGSHAN HOLDING GROUP</td><td>中国</td><td>601.3</td><td>8.6</td></tr>
<tr><td>255</td><td>拼多多控股公司</td><td>PDD HOLDINGS</td><td>中国</td><td>600.8</td><td>136.1</td></tr>
<tr><td>256</td><td>Performance Food Group公司</td><td>PERFORMANCE FOOD GROUP</td><td>美国</td><td>599.0</td><td>3.4</td></tr>
<tr><td>257</td><td>安达保险公司</td><td>CHUBB</td><td>瑞士</td><td>594.0</td><td>103.1</td></tr>
<tr><td>258</td><td>百威英博</td><td>ANHEUSER-BUSCH INBEV</td><td>比利时</td><td>593.2</td><td>68.4</td></tr>
<tr><td>259</td><td>联合航空控股公司</td><td>UNITED AIRLINES HOLDINGS</td><td>美国</td><td>590.7</td><td>33.5</td></tr>
<tr><td>260</td><td>宁德时代新能源科技股份有限公司</td><td>CONTEMPORARY AMPEREX TECHNOLOGY</td><td>中国</td><td>589.5</td><td>100.5</td></tr>
<tr><td>261</td><td>东京海上日动火灾保险公司</td><td>TOKIO MARINE HOLDINGS</td><td>日本</td><td>588.7</td><td>65.1</td></tr>
<tr><td>262</td><td>阿斯利康</td><td>ASTRAZENECA</td><td>英国</td><td>587.4</td><td>102.2</td></tr>
<tr><td>263</td><td>力拓集团</td><td>RIO TINTO GROUP</td><td>英国</td><td>576.4</td><td>99.7</td></tr>
<tr><td>264</td><td>法国国民互助信贷银行集团</td><td>CRÉDIT MUTUEL GROUP</td><td>法国</td><td>575.2</td><td>53.7</td></tr>
<tr><td>265</td><td>甲骨文公司</td><td>ORACLE</td><td>美国</td><td>574.0</td><td>124.4</td></tr>
<tr><td>266</td><td>河钢集团有限公司</td><td>HBIS GROUP</td><td>中国</td><td>573.0</td><td>2.1</td></tr>
<tr><td>267</td><td>诺华公司</td><td>NOVARTIS</td><td>瑞士</td><td>566.7</td><td>139.8</td></tr>
<tr><td>268</td><td>思科公司</td><td>CISCO SYSTEMS</td><td>美国</td><td>566.5</td><td>101.8</td></tr>
<tr><td>269</td><td>Talanx公司</td><td>TALANX</td><td>德国</td><td>566.5</td><td>28.0</td></tr>
<tr><td>270</td><td>西班牙ACS集团</td><td>ACS</td><td>西班牙</td><td>562.2</td><td>10.7</td></tr>
<tr><td>271</td><td>国家电力投资集团有限公司</td><td>STATE POWER INVESTMENT</td><td>中国</td><td>562.2</td><td>23.8</td></tr>
<tr><td>272</td><td>HDFC银行</td><td>HDFC BANK</td><td>印度</td><td>560.7</td><td>86.0</td></tr>
<tr><td>273</td><td>蒙特利尔银行</td><td>BANK OF MONTREAL</td><td>加拿大</td><td>559.2</td><td>62.2</td></tr>
<tr><td>274</td><td>戴姆勒卡车控股股份公司</td><td>DAIMLER TRUCK HOLDING</td><td>德国</td><td>557.0</td><td>22.2</td></tr>
<tr><td>275</td><td>X5集团</td><td>X5 GROUP</td><td>俄罗斯</td><td>553.6</td><td>9.9</td></tr>
<tr><td>276</td><td>惠普公司</td><td>HP</td><td>美国</td><td>553.0</td><td>25.3</td></tr>
<tr><td>277</td><td>丸红株式会社</td><td>MARUBENI</td><td>日本</td><td>548.5</td><td>36.1</td></tr>
<tr><td>278</td><td>特许通讯公司</td><td>CHARTER COMMUNICATIONS</td><td>美国</td><td>547.7</td><td>49.9</td></tr>
<tr><td>279</td><td>赛诺菲</td><td>SANOFI</td><td>法国</td><td>546.5</td><td>88.1</td></tr>
<tr><td>280</td><td>美国航空集团</td><td>AMERICAN AIRLINES GROUP</td><td>美国</td><td>546.3</td><td>1.1</td></tr>
<tr><td>281</td><td>中国联合网络通信股份有限公司</td><td>CHINA UNITED NETWORK COMMUNICATIONS</td><td>中国</td><td>545.7</td><td>12.7</td></tr>
<tr><td>282</td><td>雷普索尔公司</td><td>REPSOL</td><td>西班牙</td><td>545.3</td><td>21.4</td></tr>
<tr><td>283</td><td>泰森食品</td><td>TYSON FOODS</td><td>美国</td><td>544.4</td><td>4.7</td></tr>
<tr><td>284</td><td>马士基集团</td><td>MAERSK GROUP</td><td>丹麦</td><td>539.9</td><td>27.2</td></tr>
<tr><td>285</td><td>中国华能集团有限公司</td><td>CHINA HUANENG GROUP</td><td>中国</td><td>538.4</td><td>27.5</td></tr>
<tr><td>286</td><td>松下控股公司</td><td>PANASONIC HOLDINGS</td><td>日本</td><td>534.0</td><td>12.6</td></tr>
<tr><td>287</td><td>路易达孚集团</td><td>LOUIS DREYFUS</td><td>荷兰</td><td>532.0</td><td>6.5</td></tr>
<tr><td>288</td><td>兴业银行股份有限公司</td><td>INDUSTRIAL BANK</td><td>中国</td><td>530.5</td><td>107.8</td></tr>
<tr><td>289</td><td>英特尔公司</td><td>INTEL</td><td>美国</td><td>528.5</td><td>-2.7</td></tr>
<tr><td>290</td><td>加拿大丰业银行</td><td>BANK OF NOVA SCOTIA</td><td>加拿大</td><td>527.1</td><td>55.6</td></tr>
<tr><td>291</td><td>韩华集团</td><td>HANWHA</td><td>韩国</td><td>526.1</td><td>2.6</td></tr>
<tr><td>292</td><td>Enterprise Products Partners公司</td><td>ENTERPRISE PRODUCTS PARTNERS</td><td>美国</td><td>526.0</td><td>58.1</td></tr>
<tr><td>293</td><td>英迈公司</td><td>INGRAM MICRO HOLDING</td><td>美国</td><td>525.6</td><td>3.3</td></tr>
<tr><td>294</td><td>通用动力</td><td>GENERAL DYNAMICS</td><td>美国</td><td>525.5</td><td>42.1</td></tr>
<tr><td>295</td><td>圣戈班集团</td><td>SAINT-GOBAIN</td><td>法国</td><td>524.3</td><td>32.5</td></tr>
<tr><td>296</td><td>Uber Technologies公司</td><td>UBER TECHNOLOGIES</td><td>美国</td><td>520.2</td><td>100.5</td></tr>
<tr><td>297</td><td>泰康保险集团股份有限公司</td><td>TAIKANG INSURANCE GROUP</td><td>中国</td><td>519.2</td><td>10.2</td></tr>
<tr><td>298</td><td>巴拉特石油公司</td><td>BHARAT PETROLEUM</td><td>印度</td><td>518.9</td><td>29.2</td></tr>
<tr><td>299</td><td>广州汽车工业集团有限公司</td><td>GUANGZHOU AUTOMOBILE INDUSTRY GROUP</td><td>中国</td><td>518.4</td><td>-6.7</td></tr>
<tr><td>300</td><td>软银集团</td><td>SOFTBANK GROUP</td><td>日本</td><td>517.5</td><td>331.9</td></tr>
<tr><td>301</td><td>联合服务汽车协会</td><td>UNITED SERVICES AUTOMOBILE ASSN.</td><td>美国</td><td>515.0</td><td>55.0</td></tr>
<tr><td>302</td><td>新加坡奥兰集团</td><td>OLAM GROUP</td><td>新加坡</td><td>514.9</td><td>3.4</td></tr>
<tr><td>303</td><td>意大利联合圣保罗银行</td><td>INTESA SANPAOLO</td><td>意大利</td><td>514.5</td><td>105.1</td></tr>
<tr><td>304</td><td>拜耳集团</td><td>BAYER</td><td>德国</td><td>514.0</td><td>-40.8</td></tr>
<tr><td>305</td><td>Iberdrola公司</td><td>IBERDROLA</td><td>西班牙</td><td>513.7</td><td>70.9</td></tr>
<tr><td>306</td><td>敬业集团有限公司</td><td>JINGYE GROUP</td><td>中国</td><td>513.5</td><td>4.8</td></tr>
<tr><td>307</td><td>必和必拓集团</td><td>BHP GROUP</td><td>澳大利亚</td><td>512.6</td><td>90.2</td></tr>
<tr><td>308</td><td>巴西联邦储蓄银行</td><td>CAIXA ECONÔMICA FEDERAL</td><td>巴西</td><td>511.0</td><td>28.7</td></tr>
<tr><td>309</td><td>浙江省交通投资集团有限公司</td><td>ZHEJIANG COMMUNICATIONS INVESTMENT GROUP</td><td>中国</td><td>508.2</td><td>3.8</td></tr>
<tr><td>310</td><td>MS&amp;AD保险集团控股有限公司</td><td>MS&amp;AD INSURANCE GROUP HOLDINGS</td><td>日本</td><td>507.8</td><td>52.2</td></tr>
<tr><td>311</td><td>美团公司</td><td>MEITUAN</td><td>中国</td><td>507.6</td><td>-32.5</td></tr>
<tr><td>312</td><td>美国教师退休基金会</td><td>TIAA</td><td>美国</td><td>506.0</td><td>6.2</td></tr>
<tr><td>313</td><td>美国利宝互助保险集团</td><td>LIBERTY MUTUAL INSURANCE GROUP</td><td>美国</td><td>504.6</td><td>67.9</td></tr>
<tr><td>314</td><td>HD现代公司</td><td>HD HYUNDAI</td><td>韩国</td><td>501.3</td><td>6.8</td></tr>
<tr><td>315</td><td>法国威立雅环境集团</td><td>VEOLIA ENVIRONNEMENT</td><td>法国</td><td>500.7</td><td>13.7</td></tr>
<tr><td>316</td><td>电装公司</td><td>DENSO</td><td>日本</td><td>500.3</td><td>29.4</td></tr>
<tr><td>317</td><td>欧莱雅</td><td>L'ORÉAL</td><td>法国</td><td>496.9</td><td>69.1</td></tr>
<tr><td>318</td><td>日本明治安田生命保险公司</td><td>MEIJI YASUDA LIFE INSURANCE</td><td>日本</td><td>493.8</td><td>8.4</td></tr>
<tr><td>319</td><td>东风汽车集团有限公司</td><td>DONGFENG MOTOR</td><td>中国</td><td>492.5</td><td>2.9</td></tr>
<tr><td>320</td><td>美洲电信</td><td>AMÉRICA MÓVIL</td><td>墨西哥</td><td>491.2</td><td>43.1</td></tr>
<tr><td>321</td><td>Travelers公司</td><td>TRAVELERS</td><td>美国</td><td>488.3</td><td>62.9</td></tr>
<tr><td>322</td><td>沃尔沃集团</td><td>VOLVO GROUP</td><td>瑞典</td><td>488.3</td><td>35.1</td></tr>
<tr><td>323</td><td>贺利氏控股集团</td><td>HERAEUS HOLDING</td><td>德国</td><td>487.2</td><td>2.8</td></tr>
<tr><td>324</td><td>住友商事</td><td>SUMITOMO</td><td>日本</td><td>486.8</td><td>39.8</td></tr>
<tr><td>325</td><td>紫金矿业集团股份有限公司</td><td>ZIJIN MINING GROUP</td><td>中国</td><td>485.7</td><td>72.0</td></tr>
<tr><td>326</td><td>浦项制铁控股公司</td><td>POSCO HOLDINGS</td><td>韩国</td><td>485.3</td><td>4.9</td></tr>
<tr><td>327</td><td>法国国营铁路集团</td><td>SNCF GROUP</td><td>法国</td><td>484.9</td><td>20.3</td></tr>
<tr><td>328</td><td>百时美施贵宝公司</td><td>BRISTOL-MYERS SQUIBB</td><td>美国</td><td>481.9</td><td>70.5</td></tr>
<tr><td>329</td><td>可口可乐公司</td><td>COCA-COLA</td><td>美国</td><td>479.4</td><td>131.1</td></tr>
<tr><td>330</td><td>日本出光兴产株式会社</td><td>IDEMITSU KOSAN</td><td>日本</td><td>472.9</td><td>11.4</td></tr>
<tr><td>331</td><td>沃达丰集团</td><td>VODAFONE GROUP</td><td>英国</td><td>469.1</td><td>-4.6</td></tr>
<tr><td>332</td><td>乔治威斯顿公司</td><td>GEORGE WESTON</td><td>加拿大</td><td>468.2</td><td>8.2</td></tr>
<tr><td>333</td><td>诺和诺德公司</td><td>NOVO NORDISK</td><td>丹麦</td><td>467.1</td><td>154.8</td></tr>
<tr><td>334</td><td>加拿大枫信金融控股公司</td><td>FAIRFAX FINANCIAL HOLDINGS</td><td>加拿大</td><td>466.7</td><td>47.7</td></tr>
<tr><td>335</td><td>Enbridge公司</td><td>ENBRIDGE</td><td>加拿大</td><td>466.6</td><td>53.6</td></tr>
<tr><td>336</td><td>耐克公司</td><td>NIKE</td><td>美国</td><td>463.1</td><td>32.2</td></tr>
<tr><td>337</td><td>立讯精密工业股份有限公司</td><td>LUXSHARE PRECISION INDUSTRY</td><td>中国</td><td>462.4</td><td>23.1</td></tr>
<tr><td>338</td><td>康帕斯集团</td><td>COMPASS GROUP</td><td>英国</td><td>460.7</td><td>18.7</td></tr>
<tr><td>339</td><td>万通互惠理财公司</td><td>MASSACHUSETTS MUTUAL LIFE INSURANCE</td><td>美国</td><td>460.5</td><td>3.0</td></tr>
<tr><td>340</td><td>苏商建设集团有限公司</td><td>SUSUN CONSTRUCTION GROUP</td><td>中国</td><td>459.1</td><td>0.7</td></tr>
<tr><td>341</td><td>GE航空航天公司</td><td>GE AEROSPACE</td><td>美国</td><td>458.6</td><td>87.0</td></tr>
<tr><td>342</td><td>迪尔公司</td><td>DEERE</td><td>美国</td><td>456.8</td><td>50.3</td></tr>
<tr><td>343</td><td>Plains GP Holdings公司</td><td>PLAINS GP HOLDINGS</td><td>美国</td><td>455.8</td><td>2.6</td></tr>
<tr><td>344</td><td>Orange公司</td><td>ORANGE</td><td>法国</td><td>455.6</td><td>6.1</td></tr>
<tr><td>345</td><td>英格卡集团</td><td>INGKA GROUP</td><td>荷兰</td><td>455.3</td><td>15.5</td></tr>
<tr><td>346</td><td>Inditex公司</td><td>INDITEX</td><td>西班牙</td><td>454.5</td><td>70.9</td></tr>
<tr><td>347</td><td>Molina Healthcare公司</td><td>MOLINA HEALTHCARE</td><td>美国</td><td>454.3</td><td>4.7</td></tr>
<tr><td>348</td><td>施耐德电气</td><td>SCHNEIDER ELECTRIC</td><td>法国</td><td>452.9</td><td>47.0</td></tr>
<tr><td>349</td><td>上海浦东发展银行股份有限公司</td><td>SHANGHAI PUDONG DEVELOPMENT BANK</td><td>中国</td><td>452.5</td><td>69.6</td></tr>
<tr><td>350</td><td>森宝利公司</td><td>J. SAINSBURY</td><td>英国</td><td>452.3</td><td>5.3</td></tr>
<tr><td>351</td><td>Netflix公司</td><td>NETFLIX</td><td>美国</td><td>451.8</td><td>109.8</td></tr>
<tr><td>352</td><td>澳洲联邦银行</td><td>COMMONWEALTH BANK OF AUSTRALIA</td><td>澳大利亚</td><td>451.1</td><td>65.5</td></tr>
<tr><td>353</td><td>联合信贷集团</td><td>UNICREDIT GROUP</td><td>意大利</td><td>447.1</td><td>123.1</td></tr>
<tr><td>354</td><td>伍尔沃斯集团</td><td>WOOLWORTHS GROUP</td><td>澳大利亚</td><td>446.9</td><td>6.2</td></tr>
<tr><td>355</td><td>汉莎集团</td><td>LUFTHANSA GROUP</td><td>德国</td><td>446.6</td><td>15.1</td></tr>
<tr><td>356</td><td>赛默飞世尔科技公司</td><td>THERMO FISHER SCIENTIFIC</td><td>美国</td><td>445.6</td><td>67.0</td></tr>
<tr><td>357</td><td>加拿大帝国商业银行</td><td>CANADIAN IMPERIAL BANK OF COMMERCE</td><td>加拿大</td><td>443.6</td><td>60.2</td></tr>
<tr><td>358</td><td>雅培公司</td><td>ABBOTT LABORATORIES</td><td>美国</td><td>443.3</td><td>65.2</td></tr>
<tr><td>359</td><td>高通</td><td>QUALCOMM</td><td>美国</td><td>442.8</td><td>55.4</td></tr>
<tr><td>360</td><td>瑞士再保险股份有限公司</td><td>SWISS RE</td><td>瑞士</td><td>440.9</td><td>47.4</td></tr>
<tr><td>361</td><td>中国通用技术(集团)控股有限责任公司</td><td>CHINA GENERAL TECHNOLOGY</td><td>中国</td><td>440.3</td><td>0.5</td></tr>
<tr><td>362</td><td>澳新银行集团</td><td>ANZ GROUP HOLDINGS</td><td>澳大利亚</td><td>438.4</td><td>37.9</td></tr>
<tr><td>363</td><td>Fomento Económico Mexicano公司</td><td>FOMENTO ECONÓMICO MEXICANO</td><td>墨西哥</td><td>437.8</td><td>10.1</td></tr>
<tr><td>364</td><td>采埃孚</td><td>ZF FRIEDRICHSHAFEN</td><td>德国</td><td>437.7</td><td>-25.6</td></tr>
<tr><td>365</td><td>西北互助人寿保险公司</td><td>NORTHWESTERN MUTUAL</td><td>美国</td><td>436.8</td><td>5.0</td></tr>
<tr><td>366</td><td>中国华电集团有限公司</td><td>CHINA HUADIAN</td><td>中国</td><td>434.1</td><td>28.8</td></tr>
<tr><td>367</td><td>俄罗斯铁路公司</td><td>RUSSIAN RAILWAYS</td><td>俄罗斯</td><td>433.9</td><td>0.3</td></tr>
<tr><td>368</td><td>西门子能源</td><td>SIEMENS ENERGY</td><td>德国</td><td>431.1</td><td>15.6</td></tr>
<tr><td>369</td><td>Mercadona公司</td><td>MERCADONA</td><td>西班牙</td><td>430.6</td><td>19.5</td></tr>
<tr><td>370</td><td>葛兰素史克集团</td><td>GSK</td><td>英国</td><td>430.3</td><td>75.3</td></tr>
<tr><td>371</td><td>现代摩比斯公司</td><td>HYUNDAI MOBIS</td><td>韩国</td><td>429.9</td><td>25.7</td></tr>
<tr><td>372</td><td>顺丰控股股份有限公司</td><td>S.F. HOLDING</td><td>中国</td><td>428.8</td><td>15.5</td></tr>
<tr><td>373</td><td>美国合众银行</td><td>U.S. BANCORP</td><td>美国</td><td>428.6</td><td>75.7</td></tr>
<tr><td>374</td><td>Dollar General公司</td><td>DOLLAR GENERAL</td><td>美国</td><td>427.2</td><td>15.1</td></tr>
<tr><td>375</td><td>Coop集团</td><td>COOP GROUP</td><td>瑞士</td><td>427.0</td><td>7.3</td></tr>
<tr><td>376</td><td>西班牙电话公司</td><td>TELEFÓNICA</td><td>西班牙</td><td>425.4</td><td>-48.7</td></tr>
<tr><td>377</td><td>中国机械工业集团有限公司</td><td>SINOMACH</td><td>中国</td><td>424.4</td><td>2.1</td></tr>
<tr><td>378</td><td>海尔智家股份有限公司</td><td>HAIER SMART HOME</td><td>中国</td><td>420.6</td><td>27.2</td></tr>
<tr><td>379</td><td>麦格纳国际</td><td>MAGNA INTERNATIONAL</td><td>加拿大</td><td>420.1</td><td>8.3</td></tr>
<tr><td>380</td><td>东京电力公司</td><td>TOKYO ELECTRIC POWER</td><td>日本</td><td>419.9</td><td>-30.1</td></tr>
<tr><td>381</td><td>美国诺斯洛普格拉曼公司</td><td>NORTHROP GRUMMAN</td><td>美国</td><td>419.5</td><td>41.8</td></tr>
<tr><td>382</td><td>Magnit公司</td><td>MAGNIT</td><td>俄罗斯</td><td>418.5</td><td>-3.7</td></tr>
<tr><td>383</td><td>奇瑞汽车股份有限公司</td><td>CHERY AUTOMOBILE</td><td>中国</td><td>417.8</td><td>26.5</td></tr>
<tr><td>384</td><td>铃木汽车</td><td>SUZUKI MOTOR</td><td>日本</td><td>417.6</td><td>29.1</td></tr>
<tr><td>385</td><td>百思买</td><td>BEST BUY</td><td>美国</td><td>416.9</td><td>10.7</td></tr>
<tr><td>386</td><td>赛富时</td><td>SALESFORCE</td><td>美国</td><td>415.2</td><td>74.6</td></tr>
<tr><td>387</td><td>SAP公司</td><td>SAP</td><td>德国</td><td>415.1</td><td>80.8</td></tr>
<tr><td>388</td><td>KB金融集团</td><td>KB FINANCIAL GROUP</td><td>韩国</td><td>412.8</td><td>41.0</td></tr>
<tr><td>389</td><td>广州工业投资控股集团有限公司</td><td>GUANGZHOU INDUSTRIAL INVESTMENT HOLDINGS</td><td>中国</td><td>411.8</td><td>0.7</td></tr>
<tr><td>390</td><td>晋能控股集团有限公司</td><td>JINNENG HOLDING GROUP</td><td>中国</td><td>411.3</td><td>-5.8</td></tr>
<tr><td>391</td><td>山东高速集团有限公司</td><td>SHANDONG HI-SPEED GROUP</td><td>中国</td><td>409.8</td><td>5.9</td></tr>
<tr><td>392</td><td>中国建材集团有限公司</td><td>CHINA NATIONAL BUILDING MATERIAL GROUP</td><td>中国</td><td>409.8</td><td>-3.6</td></tr>
<tr><td>393</td><td>陕西延长石油（集团）有限责任公司</td><td>SHAANXI YANCHANG PETROLEUM (GROUP)</td><td>中国</td><td>408.1</td><td>11.6</td></tr>
<tr><td>394</td><td>纽约梅隆银行</td><td>BANK OF NEW YORK (BNY)</td><td>美国</td><td>407.6</td><td>55.5</td></tr>
<tr><td>395</td><td>霍尼韦尔国际公司</td><td>HONEYWELL INTERNATIONAL</td><td>美国</td><td>406.9</td><td>47.3</td></tr>
<tr><td>396</td><td>菲利普－莫里斯国际公司</td><td>PHILIP MORRIS INTERNATIONAL</td><td>美国</td><td>406.5</td><td>113.5</td></tr>
<tr><td>397</td><td>渣打银行</td><td>STANDARD CHARTERED</td><td>英国</td><td>406.3</td><td>50.9</td></tr>
<tr><td>398</td><td>Jerónimo Martins公司</td><td>JERÓNIMO MARTINS</td><td>葡萄牙</td><td>405.9</td><td>7.3</td></tr>
<tr><td>399</td><td>塔塔汽车乘用车公司</td><td>TATA MOTORS PASSENGER VEHICLES</td><td>印度</td><td>405.6</td><td>93.2</td></tr>
<tr><td>400</td><td>世邦魏理仕集团</td><td>CBRE GROUP</td><td>美国</td><td>405.5</td><td>11.6</td></tr>
<tr><td>401</td><td>日本KDDI电信公司</td><td>KDDI</td><td>日本</td><td>402.9</td><td>46.9</td></tr>
<tr><td>402</td><td>德国中央合作银行</td><td>DZ BANK</td><td>德国</td><td>401.5</td><td>29.7</td></tr>
<tr><td>403</td><td>Visa公司</td><td>VISA</td><td>美国</td><td>400.0</td><td>200.6</td></tr>
<tr><td>404</td><td>陶氏公司</td><td>DOW</td><td>美国</td><td>399.7</td><td>-26.2</td></tr>
<tr><td>405</td><td>国民威斯敏斯特银行集团</td><td>NATWEST GROUP</td><td>英国</td><td>398.3</td><td>76.8</td></tr>
<tr><td>406</td><td>广东省广新控股集团有限公司</td><td>GUANGDONG GUANGXIN HOLDINGS GROUP</td><td>中国</td><td>397.9</td><td>1.6</td></tr>
<tr><td>407</td><td>St. James's Place公司</td><td>ST. JAMES'S PLACE</td><td>英国</td><td>397.3</td><td>7.0</td></tr>
<tr><td>408</td><td>住友生命保险公司</td><td>SUMITOMO LIFE INSURANCE</td><td>日本</td><td>396.4</td><td>1.7</td></tr>
<tr><td>409</td><td>友邦保险控股有限公司</td><td>AIA GROUP</td><td>中国</td><td>396.4</td><td>62.3</td></tr>
<tr><td>410</td><td>中国中车集团有限公司</td><td>CRRC GROUP</td><td>中国</td><td>395.0</td><td>8.3</td></tr>
<tr><td>411</td><td>上海医药集团股份有限公司</td><td>SHANGHAI PHARMACEUTICALS HOLDING</td><td>中国</td><td>394.5</td><td>8.0</td></tr>
<tr><td>412</td><td>US Foods Holding公司</td><td>US FOODS HOLDING</td><td>美国</td><td>394.2</td><td>6.8</td></tr>
<tr><td>413</td><td>北京汽车集团有限公司</td><td>BEIJING AUTOMOTIVE GROUP</td><td>中国</td><td>393.9</td><td>0.1</td></tr>
<tr><td>414</td><td>新华人寿保险股份有限公司</td><td>NEW CHINA LIFE INSURANCE</td><td>中国</td><td>393.8</td><td>8.3</td></tr>
<tr><td>415</td><td>杭州钢铁集团有限公司</td><td>HANGZHOU IRON AND STEEL GROUP</td><td>中国</td><td>392.4</td><td>1.5</td></tr>
<tr><td>416</td><td>三菱电机股份有限公司</td><td>MITSUBISHI ELECTRIC</td><td>日本</td><td>391.1</td><td>27.1</td></tr>
<tr><td>417</td><td>巴登-符腾堡州能源公司</td><td>ENERGIE BADEN-WÜRTTEMBERG</td><td>德国</td><td>387.9</td><td>-2.3</td></tr>
<tr><td>418</td><td>法国邮政</td><td>LA POSTE</td><td>法国</td><td>387.9</td><td>13.1</td></tr>
<tr><td>419</td><td>杭州市实业投资集团有限公司</td><td>HANGZHOU INDUSTRIAL INVESTMENT GROUP</td><td>中国</td><td>387.6</td><td>3.7</td></tr>
<tr><td>420</td><td>澳大利亚国民银行</td><td>NATIONAL AUSTRALIA BANK</td><td>澳大利亚</td><td>387.5</td><td>43.5</td></tr>
<tr><td>421</td><td>深圳市投资控股有限公司</td><td>SHENZHEN INVESTMENT HOLDINGS</td><td>中国</td><td>386.6</td><td>7.9</td></tr>
<tr><td>422</td><td>亿滋国际</td><td>MONDELEZ INTERNATIONAL</td><td>美国</td><td>385.4</td><td>24.5</td></tr>
<tr><td>423</td><td>曼福集团</td><td>MAPFRE GROUP</td><td>西班牙</td><td>384.3</td><td>12.8</td></tr>
<tr><td>424</td><td>巴西淡水河谷公司</td><td>VALE</td><td>巴西</td><td>384.0</td><td>23.5</td></tr>
<tr><td>425</td><td>CDP集团</td><td>CDP GROUP</td><td>意大利</td><td>381.7</td><td>35.9</td></tr>
<tr><td>426</td><td>Lithia Motors公司</td><td>LITHIA MOTORS</td><td>美国</td><td>381.3</td><td>8.2</td></tr>
<tr><td>427</td><td>GE Vernova公司</td><td>GE VERNOVA</td><td>美国</td><td>380.7</td><td>48.8</td></tr>
<tr><td>428</td><td>山东黄金集团有限公司</td><td>SHANDONG GOLD GROUP</td><td>中国</td><td>379.4</td><td>0.9</td></tr>
<tr><td>429</td><td>卡塔尔国民银行</td><td>QNB GROUP</td><td>卡塔尔</td><td>378.3</td><td>46.6</td></tr>
<tr><td>430</td><td>广州市建筑集团有限公司</td><td>GUANGZHOU MUNICIPAL CONSTRUCTION GROUP</td><td>中国</td><td>378.2</td><td>1.2</td></tr>
<tr><td>431</td><td>文晔科技公司</td><td>WT MICROELECTRONICS</td><td>中国</td><td>378.1</td><td>4.3</td></tr>
<tr><td>432</td><td>英国标准人寿保险公司</td><td>STANDARD LIFE</td><td>英国</td><td>377.8</td><td>-5.8</td></tr>
<tr><td>433</td><td>海亮集团有限公司</td><td>HAILIANG GROUP</td><td>中国</td><td>374.7</td><td>0.1</td></tr>
<tr><td>434</td><td>国际航空集团</td><td>INTERNATIONAL AIRLINES GROUP</td><td>英国</td><td>374.6</td><td>37.7</td></tr>
<tr><td>435</td><td>CRH公司</td><td>CRH</td><td>爱尔兰</td><td>374.5</td><td>37.5</td></tr>
<tr><td>436</td><td>铜陵有色金属集团控股有限公司</td><td>TONGLING NONFERROUS METALS GROUP</td><td>中国</td><td>373.9</td><td>0.0</td></tr>
<tr><td>437</td><td>DSV公司</td><td>DSV</td><td>丹麦</td><td>373.8</td><td>12.2</td></tr>
<tr><td>438</td><td>美光科技公司</td><td>MICRON TECHNOLOGY</td><td>美国</td><td>373.8</td><td>85.4</td></tr>
<tr><td>439</td><td>德国联邦铁路公司</td><td>DEUTSCHE BAHN</td><td>德国</td><td>373.6</td><td>60.3</td></tr>
<tr><td>440</td><td>西太平洋银行</td><td>WESTPAC BANKING</td><td>澳大利亚</td><td>373.4</td><td>44.5</td></tr>
<tr><td>441</td><td>BAE系统公司</td><td>BAE SYSTEMS</td><td>英国</td><td>373.2</td><td>27.2</td></tr>
<tr><td>442</td><td>华纳兄弟探索公司</td><td>WARNER BROS. DISCOVERY</td><td>美国</td><td>373.0</td><td>7.3</td></tr>
<tr><td>443</td><td>日本三菱重工业股份有限公司</td><td>MITSUBISHI HEAVY INDUSTRIES</td><td>日本</td><td>372.7</td><td>22.0</td></tr>
<tr><td>444</td><td>法国航空－荷兰皇家航空集团</td><td>AIR FRANCE-KLM GROUP</td><td>法国</td><td>372.3</td><td>18.0</td></tr>
<tr><td>445</td><td>蜀道投资集团有限责任公司</td><td>SHUDAO INVESTMENT GROUP</td><td>中国</td><td>372.1</td><td>0.0</td></tr>
<tr><td>446</td><td>星巴克公司</td><td>STARBUCKS</td><td>美国</td><td>371.8</td><td>18.6</td></tr>
<tr><td>447</td><td>中国民生银行股份有限公司</td><td>CHINA MINSHENG BANKING</td><td>中国</td><td>370.4</td><td>42.5</td></tr>
<tr><td>448</td><td>Migros集团</td><td>MIGROS GROUP</td><td>瑞士</td><td>370.2</td><td>13.6</td></tr>
<tr><td>449</td><td>大和房建</td><td>DAIWA HOUSE INDUSTRY</td><td>日本</td><td>370.0</td><td>23.3</td></tr>
<tr><td>450</td><td>江苏沙钢集团有限公司</td><td>JIANGSU SHAGANG GROUP</td><td>中国</td><td>369.8</td><td>1.3</td></tr>
<tr><td>451</td><td>中国电子信息产业集团有限公司</td><td>CHINA ELECTRONICS</td><td>中国</td><td>369.8</td><td>3.8</td></tr>
<tr><td>452</td><td>World Kinect公司</td><td>WORLD KINECT</td><td>美国</td><td>369.2</td><td>-6.1</td></tr>
<tr><td>453</td><td>阿斯麦公司</td><td>ASML HOLDING</td><td>荷兰</td><td>368.5</td><td>108.4</td></tr>
<tr><td>454</td><td>安进</td><td>AMGEN</td><td>美国</td><td>367.5</td><td>77.1</td></tr>
<tr><td>455</td><td>蒂森克虏伯</td><td>THYSSENKRUPP</td><td>德国</td><td>362.3</td><td>5.1</td></tr>
<tr><td>456</td><td>中国大唐集团有限公司</td><td>CHINA DATANG</td><td>中国</td><td>361.7</td><td>8.6</td></tr>
<tr><td>457</td><td>长江和记实业有限公司</td><td>CK HUTCHISON HOLDINGS</td><td>中国</td><td>359.2</td><td>15.2</td></tr>
<tr><td>458</td><td>奥地利石油天然气集团</td><td>OMV GROUP</td><td>奥地利</td><td>359.1</td><td>12.1</td></tr>
<tr><td>459</td><td>和硕</td><td>PEGATRON</td><td>中国</td><td>358.6</td><td>4.6</td></tr>
<tr><td>460</td><td>斯伦贝谢公司</td><td>SLB</td><td>美国</td><td>357.1</td><td>33.7</td></tr>
<tr><td>461</td><td>赛峰集团</td><td>SAFRAN</td><td>法国</td><td>357.1</td><td>81.0</td></tr>
<tr><td>462</td><td>损保控股有限公司</td><td>SOMPO HOLDINGS</td><td>日本</td><td>356.5</td><td>42.5</td></tr>
<tr><td>463</td><td>湖南钢铁集团有限公司</td><td>HUNAN IRON &amp; STEEL GROUP</td><td>中国</td><td>356.2</td><td>5.9</td></tr>
<tr><td>464</td><td>通威集团有限公司</td><td>TONGWEI GROUP</td><td>中国</td><td>356.0</td><td>0.1</td></tr>
<tr><td>465</td><td>Cenovus Energy公司</td><td>CENOVUS ENERGY</td><td>加拿大</td><td>355.7</td><td>28.1</td></tr>
<tr><td>466</td><td>瑞士ABB集团</td><td>ABB</td><td>瑞士</td><td>355.5</td><td>47.3</td></tr>
<tr><td>467</td><td>广州医药集团有限公司</td><td>GUANGZHOU PHARMACEUTICAL HOLDINGS</td><td>中国</td><td>355.1</td><td>3.5</td></tr>
<tr><td>468</td><td>CHS公司</td><td>CHS</td><td>美国</td><td>354.6</td><td>6.0</td></tr>
<tr><td>469</td><td>Perusahaan Listrik Negara公司</td><td>PERUSAHAAN LISTRIK NEGARA</td><td>印度尼西亚</td><td>354.1</td><td>4.3</td></tr>
<tr><td>470</td><td>CFE公司</td><td>CFE</td><td>墨西哥</td><td>353.7</td><td>67.8</td></tr>
<tr><td>471</td><td>印度工业信贷投资银行</td><td>ICICI BANK</td><td>印度</td><td>353.2</td><td>61.4</td></tr>
<tr><td>472</td><td>森科能源公司</td><td>SUNCOR ENERGY</td><td>加拿大</td><td>352.9</td><td>42.4</td></tr>
<tr><td>473</td><td>德国巴登-符腾堡州银行</td><td>LANDESBANK BADEN-WÜRTTEMBERG</td><td>德国</td><td>351.1</td><td>10.7</td></tr>
<tr><td>474</td><td>阿联酋航空集团</td><td>EMIRATES GROUP</td><td>阿拉伯联合酋长国</td><td>350.5</td><td>53.5</td></tr>
<tr><td>475</td><td>德龙钢铁产业集团有限公司</td><td>DELONG STEEL INDUSTRY GROUP</td><td>中国</td><td>349.3</td><td>3.5</td></tr>
<tr><td>476</td><td>加拿大鲍尔集团</td><td>POWER CORP. OF CANADA</td><td>加拿大</td><td>349.0</td><td>18.8</td></tr>
<tr><td>477</td><td>荷兰合作银行集团</td><td>RABOBANK GROUP</td><td>荷兰</td><td>348.7</td><td>55.3</td></tr>
<tr><td>478</td><td>超威半导体公司</td><td>ADVANCED MICRO DEVICES</td><td>美国</td><td>346.4</td><td>43.4</td></tr>
<tr><td>479</td><td>Coupang公司</td><td>COUPANG</td><td>美国</td><td>345.3</td><td>2.1</td></tr>
<tr><td>480</td><td>新希望控股集团有限公司</td><td>NEW HOPE HOLDING GROUP</td><td>中国</td><td>344.6</td><td>-1.0</td></tr>
<tr><td>481</td><td>慧与公司</td><td>HEWLETT PACKARD ENTERPRISE</td><td>美国</td><td>343.0</td><td>0.6</td></tr>
<tr><td>482</td><td>D.R. Horton公司</td><td>D.R. HORTON</td><td>美国</td><td>342.5</td><td>35.9</td></tr>
<tr><td>483</td><td>怡和集团</td><td>JARDINE MATHESON</td><td>中国</td><td>342.2</td><td>11.1</td></tr>
<tr><td>484</td><td>北京建龙重工集团有限公司</td><td>BEIJING JIANLONG HEAVY INDUSTRY GROUP</td><td>中国</td><td>342.0</td><td>3.1</td></tr>
<tr><td>485</td><td>莱纳公司</td><td>LENNAR</td><td>美国</td><td>341.9</td><td>20.8</td></tr>
<tr><td>486</td><td>俄罗斯天然气工业银行‌</td><td>GAZPROMBANK</td><td>俄罗斯</td><td>341.6</td><td>15.6</td></tr>
<tr><td>487</td><td>美国PNC金融服务集团</td><td>PNC FINANCIAL SERVICES GROUP</td><td>美国</td><td>340.0</td><td>69.4</td></tr>
<tr><td>488</td><td>林德集团</td><td>LINDE</td><td>英国</td><td>339.9</td><td>69.0</td></tr>
<tr><td>489</td><td>爱信</td><td>AISIN</td><td>日本</td><td>339.6</td><td>11.4</td></tr>
<tr><td>490</td><td>住友电工</td><td>SUMITOMO ELECTRIC INDUSTRIES</td><td>日本</td><td>339.1</td><td>24.5</td></tr>
<tr><td>491</td><td>鞍钢集团有限公司</td><td>ANSTEEL GROUP</td><td>中国</td><td>338.9</td><td>-7.5</td></tr>
<tr><td>492</td><td>Vibra Energia公司</td><td>VIBRA ENERGIA</td><td>巴西</td><td>338.6</td><td>3.6</td></tr>
<tr><td>493</td><td>英美烟草集团</td><td>BRITISH AMERICAN TOBACCO</td><td>英国</td><td>337.3</td><td>102.3</td></tr>
<tr><td>494</td><td>康明斯公司</td><td>CUMMINS</td><td>美国</td><td>336.7</td><td>28.4</td></tr>
<tr><td>495</td><td>Oneok公司</td><td>ONEOK</td><td>美国</td><td>336.3</td><td>33.9</td></tr>
<tr><td>496</td><td>美敦力公司</td><td>MEDTRONIC</td><td>爱尔兰</td><td>335.4</td><td>46.6</td></tr>
<tr><td>497</td><td>广西投资集团有限公司</td><td>GUANGXI INVESTMENT GROUP</td><td>中国</td><td>334.0</td><td>0.4</td></tr>
<tr><td>498</td><td>大金集团</td><td>DAIKIN INDUSTRIES</td><td>日本</td><td>332.8</td><td>18.3</td></tr>
<tr><td>499</td><td>LG化学公司</td><td>LG CHEM</td><td>韩国</td><td>331.9</td><td>-12.8</td></tr>
<tr><td>500</td><td>贝宝公司</td><td>PAYPAL HOLDINGS</td><td>美国</td><td>331.7</td><td>52.3</td></tr>
  </tbody>
</table>
</div>

## 三、国别版图：数量与营收是两张榜

把每家企业归到所属国家，再按营收求和，得到第二张榜。两张榜的次序并不一致。

:::chart duo
title: 数量与营收错位：有的国家上榜多，营收却不在同一档
items: 美国=141|15.50; 中国=122|10.45; 日本=40|2.84; 德国=28|2.32; 法国=24|1.83; 英国=21|1.52; 加拿大=14|0.77; 韩国=13|1.00; 瑞士=12|0.93; 印度=10|0.74
labelA: 上榜企业数（家）
labelB: 营收合计（万亿美元）
note: 两侧独立归一化，看的是同一国家两端的高低错位，不是两侧的绝对长度。美国两项均第一；日本 40 家排第三，营收 2.84 万亿美元排在德国之前；中国 122 家排第二，营收 10.45 万亿美元同样第二。
:::

下表按上榜企业数降序列出全部 35 国。前 100 数指排名在前 100 名的企业数，利润率 = 该国上榜企业利润合计 ÷ 营收合计。搜索框同样对这张表生效。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>#</th><th>国家 / 地区</th><th>大洲</th><th>上榜数</th><th>营收（万亿美元）</th><th>利润（万亿美元）</th><th>前100数</th><th>利润率</th></tr>
  </thead>
  <tbody>
<tr><td>1</td><td>美国</td><td>北美洲</td><td>141</td><td>15.50</td><td>1.58</td><td>42</td><td>10.2%</td></tr>
<tr><td>2</td><td>中国</td><td>亚洲</td><td>122</td><td>10.45</td><td>0.59</td><td>29</td><td>5.7%</td></tr>
<tr><td>3</td><td>日本</td><td>亚洲</td><td>40</td><td>2.84</td><td>0.18</td><td>3</td><td>6.3%</td></tr>
<tr><td>4</td><td>德国</td><td>欧洲</td><td>28</td><td>2.32</td><td>0.10</td><td>5</td><td>4.3%</td></tr>
<tr><td>5</td><td>法国</td><td>欧洲</td><td>24</td><td>1.83</td><td>0.12</td><td>4</td><td>6.3%</td></tr>
<tr><td>6</td><td>英国</td><td>欧洲</td><td>21</td><td>1.52</td><td>0.13</td><td>3</td><td>8.9%</td></tr>
<tr><td>7</td><td>加拿大</td><td>北美洲</td><td>14</td><td>0.77</td><td>0.07</td><td>0</td><td>9.2%</td></tr>
<tr><td>8</td><td>韩国</td><td>亚洲</td><td>13</td><td>1.00</td><td>0.09</td><td>2</td><td>8.8%</td></tr>
<tr><td>9</td><td>瑞士</td><td>欧洲</td><td>12</td><td>0.93</td><td>0.08</td><td>2</td><td>8.4%</td></tr>
<tr><td>10</td><td>印度</td><td>亚洲</td><td>10</td><td>0.74</td><td>0.06</td><td>2</td><td>8.3%</td></tr>
<tr><td>11</td><td>荷兰</td><td>欧洲</td><td>9</td><td>0.69</td><td>0.01</td><td>2</td><td>1.9%</td></tr>
<tr><td>12</td><td>西班牙</td><td>欧洲</td><td>9</td><td>0.56</td><td>0.04</td><td>1</td><td>7.7%</td></tr>
<tr><td>13</td><td>俄罗斯</td><td>欧洲</td><td>9</td><td>0.66</td><td>0.03</td><td>2</td><td>5.3%</td></tr>
<tr><td>14</td><td>巴西</td><td>南美洲</td><td>7</td><td>0.42</td><td>0.04</td><td>0</td><td>9.6%</td></tr>
<tr><td>15</td><td>意大利</td><td>欧洲</td><td>6</td><td>0.39</td><td>0.04</td><td>0</td><td>10.0%</td></tr>
<tr><td>16</td><td>澳大利亚</td><td>大洋洲</td><td>6</td><td>0.26</td><td>0.03</td><td>0</td><td>11.0%</td></tr>
<tr><td>17</td><td>墨西哥</td><td>北美洲</td><td>4</td><td>0.21</td><td>0.01</td><td>0</td><td>3.8%</td></tr>
<tr><td>18</td><td>新加坡</td><td>亚洲</td><td>3</td><td>0.36</td><td>0.00</td><td>1</td><td>1.2%</td></tr>
<tr><td>19</td><td>爱尔兰</td><td>欧洲</td><td>3</td><td>0.14</td><td>0.02</td><td>0</td><td>11.4%</td></tr>
<tr><td>20</td><td>丹麦</td><td>欧洲</td><td>3</td><td>0.14</td><td>0.02</td><td>0</td><td>14.1%</td></tr>
<tr><td>21</td><td>印度尼西亚</td><td>亚洲</td><td>2</td><td>0.11</td><td>0.00</td><td>0</td><td>3.6%</td></tr>
<tr><td>22</td><td>沙特阿拉伯</td><td>亚洲</td><td>1</td><td>0.45</td><td>0.09</td><td>1</td><td>20.8%</td></tr>
<tr><td>23</td><td>挪威</td><td>欧洲</td><td>1</td><td>0.11</td><td>0.01</td><td>1</td><td>4.7%</td></tr>
<tr><td>24</td><td>泰国</td><td>亚洲</td><td>1</td><td>0.08</td><td>0.00</td><td>0</td><td>3.4%</td></tr>
<tr><td>25</td><td>捷克</td><td>欧洲</td><td>1</td><td>0.08</td><td>0.00</td><td>0</td><td>3.4%</td></tr>
<tr><td>26</td><td>波兰</td><td>欧洲</td><td>1</td><td>0.07</td><td>0.00</td><td>0</td><td>0.9%</td></tr>
<tr><td>27</td><td>土耳其</td><td>欧洲</td><td>1</td><td>0.07</td><td>0.00</td><td>0</td><td>0.8%</td></tr>
<tr><td>28</td><td>马来西亚</td><td>亚洲</td><td>1</td><td>0.06</td><td>0.01</td><td>0</td><td>15.3%</td></tr>
<tr><td>29</td><td>卢森堡</td><td>欧洲</td><td>1</td><td>0.06</td><td>0.00</td><td>0</td><td>5.1%</td></tr>
<tr><td>30</td><td>比利时</td><td>欧洲</td><td>1</td><td>0.06</td><td>0.01</td><td>0</td><td>11.5%</td></tr>
<tr><td>31</td><td>瑞典</td><td>欧洲</td><td>1</td><td>0.05</td><td>0.00</td><td>0</td><td>7.2%</td></tr>
<tr><td>32</td><td>葡萄牙</td><td>欧洲</td><td>1</td><td>0.04</td><td>0.00</td><td>0</td><td>1.8%</td></tr>
<tr><td>33</td><td>卡塔尔</td><td>亚洲</td><td>1</td><td>0.04</td><td>0.00</td><td>0</td><td>12.3%</td></tr>
<tr><td>34</td><td>奥地利</td><td>欧洲</td><td>1</td><td>0.04</td><td>0.00</td><td>0</td><td>3.4%</td></tr>
<tr><td>35</td><td>阿拉伯联合酋长国</td><td>亚洲</td><td>1</td><td>0.04</td><td>0.01</td><td>0</td><td>15.3%</td></tr>
  </tbody>
</table>
</div>

:::chart stack
title: 500 家企业的国别份额
items: 美国=141; 中国=122; 日本=40; 德国=28; 其他31国=169
note: 美国与中国合计 263 家，占全部榜单的 52.6%。其他 31 国共 169 家。份额按上榜家数计算，不按营收。
:::

营收榜的头名同样是美国：15.50 万亿美元，占全球上榜企业总营收的 36.0%。中国 10.45 万亿美元，占 24.3%。第三名日本 2.84 万亿美元，德国 2.32 万亿美元。瑞士只有 12 家上榜，营收 0.93 万亿美元，靠单家规模进入营收榜前十。

## 四、头部浓度：前 50 家拿走三分之一营收

榜单头部比国别总量更集中。前 10 家企业营收合计 4.90 万亿美元，占总营收 11.4%；前 50 家合计 14.06 万亿美元，占 32.7%。换句话说，一半的营收来自十分之一的企业。

:::chart line
title: 名次越靠后，营收门槛下降越快
x: 1,10,50,100,200,300,400,500
series: 营收（亿美元）=7169.2,4019.3,1505.2,1029.8,698.2,517.5,405.5,331.7
unit: 亿美元
max: 7500
note: 取第 1、10、50、100、200、300、400、500 名的营收。第 1 名亚马逊 7169.2 亿美元，第 100 名中国宝武 1029.8 亿美元，第 500 名贝宝 331.7 亿美元。前 100 名之间落差最大，之后曲线趋于平缓。
:::

从 1 名到 100 名，营收门槛从 7169 亿美元降到 1030 亿美元，掉到约七分之一。从 100 名到 500 名，门槛只再降到 332 亿美元。头部与腰部的距离，比腰部与尾部的距离更大。

:::chart progress
title: 前 100 名渗透率：上榜企业里有多少进入头部
items: 美国=29.8; 中国=23.8; 德国=17.9; 法国=16.7; 英国=14.3; 韩国=15.4; 日本=7.5
note: 渗透率 = 该国前 100 名企业数 ÷ 该国上榜企业数。美国 42/141，为 29.8%；日本 40 家上榜只有 3 家进前 100，渗透率 7.5%。比例口径与绝对数量不同：中国 29 家进前 100，绝对数第二，比例排在美国之后。
:::

## 五、大洲与盈利能力

按上榜企业所属国家归到大洲，亚洲与欧洲各占一片，北美洲由美国一国撑起大部分。

:::chart bar
title: 上榜企业的大洲分布
items: 亚洲=195; 欧洲=133; 北美洲=159; 南美洲=7; 大洋洲=6
unit: 家
note: 大洲归属按榜单国家列映射到 Natural Earth 大洲口径。俄罗斯计入欧洲，土耳其计入欧洲，韩国与日本计入亚洲。
:::

数量之外，盈利能力更能区分国家。美国上榜企业合计利润 1.58 万亿美元，利润率 10.2%；中国 0.59 万亿美元，利润率 5.7%。按家数平均，美国企业营收 1099.5 亿美元、利润 112.4 亿美元；中国企业营收 856.1 亿美元、利润 48.4 亿美元。规模差距不到三成，利润差距超过一倍。

:::chart bar
title: 主要国家的上榜企业利润率
items: 美国=10.2; 中国=5.7; 日本=6.3; 德国=4.3; 法国=6.3; 英国=8.9; 韩国=8.8
unit: %
note: 利润率 = 该国上榜企业利润合计 ÷ 营收合计。美国 10.2% 居首，中国 5.7%，德国 4.3%。500 强中有 34 家利润为负，名单里以负号标出。
:::

利润率受行业结构影响很大。保险、银行、能源企业的利润与营收比，和零售、物流、制造业不在一个量级。榜单不含行业字段，本文不做行业拆分，也不把利润率高低直接解释为国家竞争力。

## 六、常见问题 FAQ

<details><summary>数据从哪里来？</summary>

数据来自财富中文网 2026 年 7 月 28 日发布的《财富》世界 500 强排行榜，依据 2025 财年营业收入。榜单表格逐家抓取，共 500 条记录，含名次、公司中英文名、营收、利润、国家。文章与互动地图使用同一份快照。
</details>

<details><summary>为什么中国是 122 家，有的报道写 116 家？</summary>

116 家只算中国大陆和香港的上榜企业。财富中文网的国家列另外标注台湾地区企业，合计 122 家。本文与互动地图沿用榜单口径，把台湾地区企业计入中国，不单列。
</details>

<details><summary>营收和利润为什么换算成亿美元？</summary>

榜单原始单位是百万美元。直接展示 716924 这样的数字不利于阅读，换算后写成 7169.2 亿美元。换算只改单位，不改数值精度之外的口径。
</details>

<details><summary>名单里的国家是总部所在国吗？</summary>

榜单的国家列按公司总部所在国家或地区归属。本文直接使用该列，不按注册地、不改变按市值或按营收来源国重新归属。
</details>

<details><summary>地图上的点对应企业总部吗？</summary>

不对应。互动地图每个点代表一个国家，位置取国界多边形的面积加权质心，不是首都，也不是任何一家企业的总部坐标。它只用于放置国家节点与标注。本文的表格提供逐家企业名单，地图提供国家尺度的聚合视图。
</details>

<details><summary>为什么有些国家有节点，国界却没有颜色？</summary>

Natural Earth 110m 国界数据未收录新加坡等小国。新加坡有 3 家企业上榜，地图用首都附近固定坐标绘制节点，国界层留空。名单与统计不受影响。
</details>

## 七、延伸阅读

- [全球500强企业分布图](/maps/world-fortune500)：本文数据的地图版。企业数量与营收规模双指标切换，四档名次口径可滑动，点国家看该国上榜企业前六。
- [全球 QS 大学版图](/maps/world-qs-universities)：同为按国家聚合的全球版图。对照看高等教育与大型企业两种资源的分布差异。
