---
slug: us-zip-codes
title: 美国邮政编码表（41,977 个 ZIP Code）：按州、城市查询
summary: 美国 50 州与哥伦比亚特区的 41,977 个 5 位 ZIP Code，按 910 个前三位号段与 29,977 个城市汇总；讲清 ZIP+4 的编码规则、ZIP 首位数与地理分区、中美日三种邮编的差别，以及海外领地与军事邮件代码。
date: 2026-12-07
updated: 2026-12-07
category: 地理基础
subject: 人文地理
tags: 美国邮政编码,美国邮编,ZIP Code,ZIP+4,美国地址,邮编查询,地理编码
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-us-zip-codes-cover.jpg
tableSearch: true
tableSearchPlaceholder: 输入 ZIP 或城市，如 10001 / New York / CA
---

> 数据快照：**2026-12-07**（开源美国 ZIP 全表）。收录美国 **41977 个** 5 位 ZIP Code，覆盖 50 州 + 哥伦比亚特区、**29,977 个**城市，按 **910 个**前三位号段汇总。顶部搜索框可输入 ZIP（如 `10001`）或城市名（如 `New York`）查询。

> 想看成图？打开[美国邮政编码互动地图](/maps/us-zip-codes)：51 个州与特区按 Census 九大分区着色，输入 5 位 ZIP 或城市名即可在地图上定位，点开一个州还能看它的主要城市与 ZIP 号段。

## 一、美国 ZIP Code 怎么读

美国邮政编码叫 **ZIP Code**（Zone Improvement Plan），是 **5 位数字**，如 `10001`。1983 年起 USPS 又推出 **ZIP+4**：在 5 位后加 4 位，写成 `10001-1234`，后 4 位把投递范围缩到街区、楼栋甚至一层楼。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>写法</th><th>位数</th><th>投递精度</th><th>使用场景</th></tr>
  </thead>
  <tbody>
    <tr><td><code>10001</code></td><td>5 位</td><td>投递局或邮路片区</td><td>日常填地址、电商结账</td></tr>
    <tr><td><code>10001-1234</code></td><td>9 位</td><td>街区 / 大楼 / 楼层</td><td>大宗邮件、企业账单、精确定位</td></tr>
  </tbody>
</table>
</div>

例：`10001` 指向纽约曼哈顿中城西部，`90001` 指向洛杉矶南部的弗洛伦斯。`ZIP` 五个字母本来就是缩写，USPS 在宣传里常把它写成带重音的 `ZIP`，口语里直接念 "zip code"。

**四个容易踩的坑：**

- **开头的 0 不能丢**：`00501` 是纽约州 Holtsville 美国国税局的专用 ZIP，`01001` 在马萨诸塞州。Excel 会把前导 0 吃掉，导入 GIS 前必须按文本读并补足 5 位。
- **ZIP 不等于城市**：同一个大城会拆成几十上百个 ZIP（纽约市 10001、10002、10003 是不同街区）；反过来，一个 ZIP 也可能覆盖几个小镇。
- **ZIP 不等于县界**：ZIP 是邮路，县是行政界，两者交错。一个 ZIP 跨两个县很常见，做空间分析时不能直接把 ZIP 当县用。
- **ZIP+4 不是必填**：绝大多数邮件只写 5 位就能送达；后 4 位由分拣设备根据门牌号自动补。

## 二、ZIP 首位数与地理分区

ZIP 的第一位大致按 USPS 的大区划分：0、1 在东北，2、3 在东南，4、5 在中北，6、7 在中南，8、9 在西部。下表是这份数据的实测结果——先看首位覆盖多少州，再看主要州是谁。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>首位号段</th><th>主要覆盖州（按 ZIP 数取前 4）</th><th>ZIP 数</th><th>覆盖州数</th></tr>
  </thead>
  <tbody>
    <tr><td><code>0xxxx</code></td><td>新泽西州、马萨诸塞州、缅因州、康涅狄格州</td><td>3074</td><td>8</td></tr>
    <tr><td><code>1xxxx</code></td><td>纽约州、宾夕法尼亚州、特拉华州</td><td>4554</td><td>3</td></tr>
    <tr><td><code>2xxxx</code></td><td>弗吉尼亚州、北卡罗来纳州、西弗吉尼亚州、马里兰州</td><td>4709</td><td>6</td></tr>
    <tr><td><code>3xxxx</code></td><td>佛罗里达州、佐治亚州、亚拉巴马州、田纳西州</td><td>4627</td><td>5</td></tr>
    <tr><td><code>4xxxx</code></td><td>俄亥俄州、密歇根州、肯塔基州、印第安纳州</td><td>4646</td><td>4</td></tr>
    <tr><td><code>5xxxx</code></td><td>艾奥瓦州、明尼苏达州、威斯康星州、北达科他州</td><td>4265</td><td>6</td></tr>
    <tr><td><code>6xxxx</code></td><td>伊利诺伊州、密苏里州、堪萨斯州、内布拉斯加州</td><td>4188</td><td>4</td></tr>
    <tr><td><code>7xxxx</code></td><td>得克萨斯州、俄克拉何马州、路易斯安那州、阿肯色州</td><td>4834</td><td>4</td></tr>
    <tr><td><code>8xxxx</code></td><td>科罗拉多州、亚利桑那州、新墨西哥州、犹他州</td><td>2789</td><td>8</td></tr>
    <tr><td><code>9xxxx</code></td><td>加利福尼亚州、华盛顿州、俄勒冈州、阿拉斯加州</td><td>4291</td><td>5</td></tr>
  </tbody>
</table>
</div>

要注意：**首位不是州代码**。第一位相同的州可以相隔很远（8 既在落基山也在内华达），同一个州也会跨两个首位（纽约既有 1 也有 0，得州既有 7 也有 8）。前三位才比较接近「邮区中心局辖区」，这就是下一节用它做号段的原因。

## 三、50 州 + 特区的 ZIP 号段对照

下表按 Census 九大分区排列。`号段` 列列出该州出现过的全部前三位号段（超出显示长度时省略），`代表 ZIP` 取州府所在城市的最小 ZIP。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>州缩写</th><th>州名</th><th>地区</th><th>前三位号段</th><th>ZIP 数</th><th>城市数</th><th>代表 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CT</code></td><td>康涅狄格州</td><td>新英格兰</td><td><code>060, 061, 062, 063, 064, 065, 066, 067, 068, 0…</code></td><td>436</td><td>270</td><td><code>06101</code></td></tr>
    <tr><td><code>MA</code></td><td>马萨诸塞州</td><td>新英格兰</td><td><code>010, 011, 012, 013, 014, 015, 016, 017, 018, 0…</code></td><td>713</td><td>508</td><td><code>02101</code></td></tr>
    <tr><td><code>ME</code></td><td>缅因州</td><td>新英格兰</td><td><code>039, 040, 041, 042, 043, 044, 045, 046, 047, 0…</code></td><td>505</td><td>478</td><td><code>04330</code></td></tr>
    <tr><td><code>NH</code></td><td>新罕布什尔州</td><td>新英格兰</td><td><code>030, 031, 032, 033, 034, 035, 036, 037, 038</code></td><td>281</td><td>251</td><td><code>03301</code></td></tr>
    <tr><td><code>RI</code></td><td>罗得岛州</td><td>新英格兰</td><td><code>028, 029</code></td><td>91</td><td>70</td><td><code>02901</code></td></tr>
    <tr><td><code>VT</code></td><td>佛蒙特州</td><td>新英格兰</td><td><code>050, 051, 052, 053, 054, 056, 057, 058, 059</code></td><td>308</td><td>287</td><td><code>05601</code></td></tr>
    <tr><td><code>NJ</code></td><td>新泽西州</td><td>中大西洋</td><td><code>070, 071, 072, 073, 074, 075, 076, 077, 078, 0…</code></td><td>737</td><td>579</td><td><code>08601</code></td></tr>
    <tr><td><code>NY</code></td><td>纽约州</td><td>中大西洋</td><td><code>005, 063, 100, 101, 102, 103, 104, 105, 106, 1…</code></td><td>2233</td><td>1618</td><td><code>12201</code></td></tr>
    <tr><td><code>PA</code></td><td>宾夕法尼亚州</td><td>中大西洋</td><td><code>150, 151, 152, 153, 154, 155, 156, 157, 158, 1…</code></td><td>2226</td><td>1822</td><td><code>17101</code></td></tr>
    <tr><td><code>IL</code></td><td>伊利诺伊州</td><td>东中北</td><td><code>600, 601, 602, 603, 604, 605, 606, 607, 608, 6…</code></td><td>1596</td><td>1300</td><td><code>62701</code></td></tr>
    <tr><td><code>IN</code></td><td>印第安纳州</td><td>东中北</td><td><code>460, 461, 462, 463, 464, 465, 466, 467, 468, 4…</code></td><td>991</td><td>743</td><td><code>46201</code></td></tr>
    <tr><td><code>MI</code></td><td>密歇根州</td><td>东中北</td><td><code>480, 481, 482, 483, 484, 485, 486, 487, 488, 4…</code></td><td>1167</td><td>887</td><td><code>48901</code></td></tr>
    <tr><td><code>OH</code></td><td>俄亥俄州</td><td>东中北</td><td><code>430, 431, 432, 433, 434, 435, 436, 437, 438, 4…</code></td><td>1472</td><td>1072</td><td><code>43001</code></td></tr>
    <tr><td><code>WI</code></td><td>威斯康星州</td><td>东中北</td><td><code>530, 531, 532, 534, 535, 537, 538, 539, 540, 5…</code></td><td>913</td><td>760</td><td><code>53701</code></td></tr>
    <tr><td><code>IA</code></td><td>艾奥瓦州</td><td>西中北</td><td><code>500, 501, 502, 503, 504, 505, 506, 507, 508, 5…</code></td><td>1071</td><td>944</td><td><code>50301</code></td></tr>
    <tr><td><code>KS</code></td><td>堪萨斯州</td><td>西中北</td><td><code>660, 661, 662, 664, 665, 666, 667, 668, 669, 6…</code></td><td>772</td><td>632</td><td><code>66601</code></td></tr>
    <tr><td><code>MN</code></td><td>明尼苏达州</td><td>西中北</td><td><code>550, 551, 553, 554, 555, 556, 557, 558, 559, 5…</code></td><td>1036</td><td>813</td><td><code>55001</code></td></tr>
    <tr><td><code>MO</code></td><td>密苏里州</td><td>西中北</td><td><code>630, 631, 633, 634, 635, 636, 637, 638, 639, 6…</code></td><td>1192</td><td>960</td><td><code>65101</code></td></tr>
    <tr><td><code>ND</code></td><td>北达科他州</td><td>西中北</td><td><code>580, 581, 582, 583, 584, 585, 586, 587, 588</code></td><td>418</td><td>383</td><td><code>58501</code></td></tr>
    <tr><td><code>NE</code></td><td>内布拉斯加州</td><td>西中北</td><td><code>680, 681, 683, 684, 685, 686, 687, 688, 689, 6…</code></td><td>628</td><td>536</td><td><code>68501</code></td></tr>
    <tr><td><code>SD</code></td><td>南达科他州</td><td>西中北</td><td><code>570, 571, 572, 573, 574, 575, 576, 577</code></td><td>416</td><td>386</td><td><code>57501</code></td></tr>
    <tr><td><code>DC</code></td><td>哥伦比亚特区</td><td>南大西洋</td><td><code>200, 202, 203, 204, 205</code></td><td>278</td><td>2</td><td><code>20001</code></td></tr>
    <tr><td><code>DE</code></td><td>特拉华州</td><td>南大西洋</td><td><code>197, 198, 199</code></td><td>98</td><td>57</td><td><code>19901</code></td></tr>
    <tr><td><code>FL</code></td><td>佛罗里达州</td><td>南大西洋</td><td><code>320, 321, 322, 323, 324, 325, 326, 327, 328, 3…</code></td><td>1470</td><td>517</td><td><code>32301</code></td></tr>
    <tr><td><code>GA</code></td><td>佐治亚州</td><td>南大西洋</td><td><code>300, 301, 302, 303, 304, 305, 306, 307, 308, 3…</code></td><td>967</td><td>629</td><td><code>30301</code></td></tr>
    <tr><td><code>MD</code></td><td>马里兰州</td><td>南大西洋</td><td><code>206, 207, 208, 209, 210, 211, 212, 214, 215, 2…</code></td><td>619</td><td>435</td><td><code>20701</code></td></tr>
    <tr><td><code>NC</code></td><td>北卡罗来纳州</td><td>南大西洋</td><td><code>270, 271, 272, 273, 274, 275, 276, 277, 278, 2…</code></td><td>1087</td><td>764</td><td><code>27601</code></td></tr>
    <tr><td><code>SC</code></td><td>南卡罗来纳州</td><td>南大西洋</td><td><code>290, 291, 292, 293, 294, 295, 296, 297, 298, 2…</code></td><td>538</td><td>377</td><td><code>29201</code></td></tr>
    <tr><td><code>VA</code></td><td>弗吉尼亚州</td><td>南大西洋</td><td><code>201, 220, 221, 222, 223, 224, 225, 226, 227, 2…</code></td><td>1257</td><td>851</td><td><code>23218</code></td></tr>
    <tr><td><code>WV</code></td><td>西弗吉尼亚州</td><td>南大西洋</td><td><code>247, 248, 249, 250, 251, 252, 253, 254, 255, 2…</code></td><td>930</td><td>826</td><td><code>25301</code></td></tr>
    <tr><td><code>AL</code></td><td>亚拉巴马州</td><td>东中南</td><td><code>350, 351, 352, 354, 355, 356, 357, 358, 359, 3…</code></td><td>847</td><td>587</td><td><code>36101</code></td></tr>
    <tr><td><code>KY</code></td><td>肯塔基州</td><td>东中南</td><td><code>400, 401, 402, 403, 404, 405, 406, 407, 408, 4…</code></td><td>1016</td><td>843</td><td><code>40601</code></td></tr>
    <tr><td><code>MS</code></td><td>密西西比州</td><td>东中南</td><td><code>386, 387, 388, 389, 390, 391, 392, 393, 394, 3…</code></td><td>538</td><td>444</td><td><code>39201</code></td></tr>
    <tr><td><code>TN</code></td><td>田纳西州</td><td>东中南</td><td><code>370, 371, 372, 373, 374, 375, 376, 377, 378, 3…</code></td><td>805</td><td>554</td><td><code>37201</code></td></tr>
    <tr><td><code>AR</code></td><td>阿肯色州</td><td>西中南</td><td><code>716, 717, 718, 719, 720, 721, 722, 723, 724, 7…</code></td><td>720</td><td>617</td><td><code>72001</code></td></tr>
    <tr><td><code>LA</code></td><td>路易斯安那州</td><td>西中南</td><td><code>700, 701, 703, 704, 705, 706, 707, 708, 710, 7…</code></td><td>731</td><td>491</td><td><code>70801</code></td></tr>
    <tr><td><code>OK</code></td><td>俄克拉何马州</td><td>西中南</td><td><code>730, 731, 734, 735, 736, 737, 738, 739, 740, 7…</code></td><td>778</td><td>588</td><td><code>73101</code></td></tr>
    <tr><td><code>TX</code></td><td>得克萨斯州</td><td>西中南</td><td><code>733, 750, 751, 752, 753, 754, 755, 756, 757, 7…</code></td><td>2682</td><td>1481</td><td><code>73301</code></td></tr>
    <tr><td><code>AZ</code></td><td>亚利桑那州</td><td>山地</td><td><code>850, 852, 853, 855, 856, 857, 859, 860, 863, 8…</code></td><td>515</td><td>265</td><td><code>85001</code></td></tr>
    <tr><td><code>CO</code></td><td>科罗拉多州</td><td>山地</td><td><code>800, 801, 802, 803, 804, 805, 806, 807, 808, 8…</code></td><td>662</td><td>403</td><td><code>80201</code></td></tr>
    <tr><td><code>ID</code></td><td>爱达荷州</td><td>山地</td><td><code>832, 833, 834, 835, 836, 837, 838</code></td><td>332</td><td>270</td><td><code>83701</code></td></tr>
    <tr><td><code>MT</code></td><td>蒙大拿州</td><td>山地</td><td><code>590, 591, 592, 593, 594, 595, 596, 597, 598, 5…</code></td><td>411</td><td>365</td><td><code>59601</code></td></tr>
    <tr><td><code>NM</code></td><td>新墨西哥州</td><td>山地</td><td><code>870, 871, 872, 873, 874, 875, 877, 878, 879, 8…</code></td><td>427</td><td>349</td><td><code>87501</code></td></tr>
    <tr><td><code>NV</code></td><td>内华达州</td><td>山地</td><td><code>889, 890, 891, 893, 894, 895, 897, 898</code></td><td>227</td><td>98</td><td><code>89701</code></td></tr>
    <tr><td><code>UT</code></td><td>犹他州</td><td>山地</td><td><code>840, 841, 842, 843, 844, 845, 846, 847</code></td><td>352</td><td>251</td><td><code>84101</code></td></tr>
    <tr><td><code>WY</code></td><td>怀俄明州</td><td>山地</td><td><code>820, 821, 822, 823, 824, 825, 826, 827, 828, 8…</code></td><td>197</td><td>178</td><td><code>82001</code></td></tr>
    <tr><td><code>AK</code></td><td>阿拉斯加州</td><td>太平洋</td><td><code>995, 996, 997, 998, 999</code></td><td>269</td><td>229</td><td><code>99801</code></td></tr>
    <tr><td><code>CA</code></td><td>加利福尼亚州</td><td>太平洋</td><td><code>900, 901, 902, 903, 904, 905, 906, 907, 908, 9…</code></td><td>2678</td><td>1236</td><td><code>94203</code></td></tr>
    <tr><td><code>HI</code></td><td>夏威夷州</td><td>太平洋</td><td><code>967, 968</code></td><td>143</td><td>94</td><td><code>96801</code></td></tr>
    <tr><td><code>OR</code></td><td>俄勒冈州</td><td>太平洋</td><td><code>970, 971, 972, 973, 974, 975, 976, 977, 978, 9…</code></td><td>485</td><td>383</td><td><code>97301</code></td></tr>
    <tr><td><code>WA</code></td><td>华盛顿州</td><td>太平洋</td><td><code>980, 981, 982, 983, 984, 985, 986, 988, 989, 9…</code></td><td>716</td><td>494</td><td><code>98501</code></td></tr>
  </tbody>
</table>
</div>

## 四、美国、中国、日本邮编对照

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>对比项</th><th>美国</th><th>中国</th><th>日本</th></tr>
  </thead>
  <tbody>
    <tr><td>基本位数</td><td>5 位（ZIP+4 为 9 位）</td><td>6 位</td><td>7 位（3+4）</td></tr>
    <tr><td>编码逻辑</td><td>按邮路与分拣中心，不贴行政界</td><td>前 2 位省、后 4 位投递局</td><td>前 3 位集配局、后 4 位町域</td></tr>
    <tr><td>最细精度</td><td>ZIP+4 到街区 / 楼栋</td><td>县区或投递支局</td><td>町域、丁目，可达单栋大楼</td></tr>
    <tr><td>地址顺序</td><td>门牌号在州名之前</td><td>省市区从大到小</td><td>邮编在前、地址从大到小</td></tr>
    <tr><td>GIS 用途</td><td>常当近似点定位，精度参差</td><td>最多到县区，做不了地址解析</td><td>可当地理编码入口</td></tr>
  </tbody>
</table>
</div>

把三张表放一起看：**美国 ZIP 是最不像行政区划的邮编**。中国邮编的前两位基本是省，日本邮编前两位大致是都道府县，美国 ZIP 前两位却常常跨州。原因是 USPS 按投递网络编号，邮路沿铁路、公路和集散中心走，不为州界停留。做 GIS 时把这当成特性而不是缺陷：ZIP 反映的是「邮件怎么走」，行政区反映的是「法律怎么管」。

## 五、各州 ZIP 号段明细

按州分节，列出每个**前三位号段**的 ZIP 数、ZIP 数最多的三个城市和一个示例 ZIP。查更细的 5 位 ZIP，可在页面顶部搜索框输入城市名或 ZIP 前缀。

### 康涅狄格州（CT）· 436 个 ZIP · 10 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>060xx</code></td><td>76</td><td>New Britain、Farmington、Manchester</td><td><code>06001</code></td></tr>
    <tr><td><code>061xx</code></td><td>51</td><td>Hartford、W Hartford、East Hartford</td><td><code>06101</code></td></tr>
    <tr><td><code>062xx</code></td><td>41</td><td>Storrs Mansfield、Willimantic、Abington</td><td><code>06226</code></td></tr>
    <tr><td><code>063xx</code></td><td>40</td><td>Groton、Waterford、New London</td><td><code>06320</code></td></tr>
    <tr><td><code>064xx</code></td><td>70</td><td>Wallingford、Cheshire、Fairfield</td><td><code>06401</code></td></tr>
    <tr><td><code>065xx</code></td><td>33</td><td>New Haven、Hamden、East Haven</td><td><code>06501</code></td></tr>
    <tr><td><code>066xx</code></td><td>15</td><td>Bridgeport、Stratford、Trumbull</td><td><code>06601</code></td></tr>
    <tr><td><code>067xx</code></td><td>49</td><td>Waterbury、Prospect、Wolcott</td><td><code>06701</code></td></tr>
    <tr><td><code>068xx</code></td><td>42</td><td>Norwalk、Danbury、Greenwich</td><td><code>06801</code></td></tr>
    <tr><td><code>069xx</code></td><td>19</td><td>Stamford</td><td><code>06901</code></td></tr>
  </tbody>
</table>
</div>

### 马萨诸塞州（MA）· 713 个 ZIP · 19 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>010xx</code></td><td>70</td><td>Chicopee、Amherst、Northampton</td><td><code>01001</code></td></tr>
    <tr><td><code>011xx</code></td><td>24</td><td>Springfield、Longmeadow、Indian Orchard</td><td><code>01101</code></td></tr>
    <tr><td><code>012xx</code></td><td>37</td><td>Pittsfield、Dalton、Stockbridge</td><td><code>01201</code></td></tr>
    <tr><td><code>013xx</code></td><td>32</td><td>Greenfield、Turners Falls、Northfield</td><td><code>01301</code></td></tr>
    <tr><td><code>014xx</code></td><td>26</td><td>Groton、Westminster、Fitchburg</td><td><code>01420</code></td></tr>
    <tr><td><code>015xx</code></td><td>54</td><td>Westborough、Shrewsbury、Auburn</td><td><code>01501</code></td></tr>
    <tr><td><code>016xx</code></td><td>18</td><td>Worcester、Cherry Valley、Paxton</td><td><code>01601</code></td></tr>
    <tr><td><code>017xx</code></td><td>31</td><td>Framingham、Village Of Nagog Woods、Boxborough</td><td><code>01701</code></td></tr>
    <tr><td><code>018xx</code></td><td>49</td><td>Woburn、Lowell、Haverhill</td><td><code>01801</code></td></tr>
    <tr><td><code>019xx</code></td><td>38</td><td>Lynn、Gloucester、Peabody</td><td><code>01901</code></td></tr>
    <tr><td><code>020xx</code></td><td>39</td><td>Dedham、Hingham、Accord</td><td><code>02018</code></td></tr>
    <tr><td><code>021xx</code></td><td>70</td><td>Boston、Cambridge、Weymouth</td><td><code>02101</code></td></tr>
    <tr><td><code>022xx</code></td><td>27</td><td>Boston、Cambridge、East Boston</td><td><code>02201</code></td></tr>
    <tr><td><code>023xx</code></td><td>45</td><td>Brockton、Middleboro、Plymouth</td><td><code>02301</code></td></tr>
    <tr><td><code>024xx</code></td><td>36</td><td>Waltham、Watertown、Lexington</td><td><code>02420</code></td></tr>
    <tr><td><code>025xx</code></td><td>30</td><td>Buzzards Bay、Falmouth、Nantucket</td><td><code>02532</code></td></tr>
    <tr><td><code>026xx</code></td><td>41</td><td>Centerville、Hyannis、Barnstable</td><td><code>02601</code></td></tr>
    <tr><td><code>027xx</code></td><td>44</td><td>New Bedford、Fall River、Somerset</td><td><code>02702</code></td></tr>
    <tr><td><code>055xx</code></td><td>2</td><td>Andover</td><td><code>05501</code></td></tr>
  </tbody>
</table>
</div>

### 缅因州（ME）· 505 个 ZIP · 11 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>039xx</code></td><td>11</td><td>Berwick、Cape Neddick、Eliot</td><td><code>03901</code></td></tr>
    <tr><td><code>040xx</code></td><td>80</td><td>Freeport、Biddeford、Scarborough</td><td><code>04001</code></td></tr>
    <tr><td><code>041xx</code></td><td>15</td><td>Portland、South Portland、Falmouth</td><td><code>04101</code></td></tr>
    <tr><td><code>042xx</code></td><td>62</td><td>Auburn、Lewiston、Andover</td><td><code>04210</code></td></tr>
    <tr><td><code>043xx</code></td><td>26</td><td>Augusta、Coopers Mills、Dresden</td><td><code>04330</code></td></tr>
    <tr><td><code>044xx</code></td><td>70</td><td>Bangor、Castine、Orono</td><td><code>04401</code></td></tr>
    <tr><td><code>045xx</code></td><td>34</td><td>Bath、Alna、Bayville</td><td><code>04530</code></td></tr>
    <tr><td><code>046xx</code></td><td>67</td><td>Ellsworth、Addison、Gouldsboro</td><td><code>04605</code></td></tr>
    <tr><td><code>047xx</code></td><td>48</td><td>Limestone、Houlton、Ashland</td><td><code>04730</code></td></tr>
    <tr><td><code>048xx</code></td><td>22</td><td>Rockland、Camden、Glen Cove</td><td><code>04841</code></td></tr>
    <tr><td><code>049xx</code></td><td>70</td><td>Waterville、Albion、Anson</td><td><code>04901</code></td></tr>
  </tbody>
</table>
</div>

### 新罕布什尔州（NH）· 281 个 ZIP · 9 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>030xx</code></td><td>38</td><td>Nashua、Amherst、Auburn</td><td><code>03031</code></td></tr>
    <tr><td><code>031xx</code></td><td>11</td><td>Manchester、Hooksett、Bedford</td><td><code>03101</code></td></tr>
    <tr><td><code>032xx</code></td><td>65</td><td>Tilton、Laconia、Waterville Valley</td><td><code>03215</code></td></tr>
    <tr><td><code>033xx</code></td><td>6</td><td>Concord、Bow、Loudon</td><td><code>03301</code></td></tr>
    <tr><td><code>034xx</code></td><td>28</td><td>Keene、Antrim、Ashuelot</td><td><code>03431</code></td></tr>
    <tr><td><code>035xx</code></td><td>20</td><td>Littleton、Berlin、Bethlehem</td><td><code>03561</code></td></tr>
    <tr><td><code>036xx</code></td><td>8</td><td>Acworth、Alstead、Charlestown</td><td><code>03601</code></td></tr>
    <tr><td><code>037xx</code></td><td>29</td><td>Lebanon、Bath、Canaan</td><td><code>03740</code></td></tr>
    <tr><td><code>038xx</code></td><td>76</td><td>Portsmouth、Rochester、Dover</td><td><code>03801</code></td></tr>
  </tbody>
</table>
</div>

### 罗得岛州（RI）· 91 个 ZIP · 2 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>028xx</code></td><td>70</td><td>Warwick、Pawtucket、Newport</td><td><code>02801</code></td></tr>
    <tr><td><code>029xx</code></td><td>21</td><td>Providence、Cranston、North Providence</td><td><code>02901</code></td></tr>
  </tbody>
</table>
</div>

### 佛蒙特州（VT）· 308 个 ZIP · 9 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>050xx</code></td><td>54</td><td>White River Junction、East Corinth、Ascutney</td><td><code>05001</code></td></tr>
    <tr><td><code>051xx</code></td><td>18</td><td>Bellows Falls、Cambridgeport、Cavendish</td><td><code>05101</code></td></tr>
    <tr><td><code>052xx</code></td><td>11</td><td>Bennington、Arlington、Dorset</td><td><code>05201</code></td></tr>
    <tr><td><code>053xx</code></td><td>25</td><td>Brattleboro、Bondville、East Dover</td><td><code>05301</code></td></tr>
    <tr><td><code>054xx</code></td><td>59</td><td>Burlington、Colchester、South Burlington</td><td><code>05401</code></td></tr>
    <tr><td><code>056xx</code></td><td>43</td><td>Montpelier、Waterbury、Adamant</td><td><code>05601</code></td></tr>
    <tr><td><code>057xx</code></td><td>45</td><td>Rutland、Belmont、Benson</td><td><code>05701</code></td></tr>
    <tr><td><code>058xx</code></td><td>46</td><td>Saint Johnsbury、Albany、Barnet</td><td><code>05819</code></td></tr>
    <tr><td><code>059xx</code></td><td>7</td><td>Averill、Beecher Falls、Canaan</td><td><code>05901</code></td></tr>
  </tbody>
</table>
</div>

### 新泽西州（NJ）· 737 个 ZIP · 20 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>070xx</code></td><td>88</td><td>Clifton、Plainfield、East Orange</td><td><code>07001</code></td></tr>
    <tr><td><code>071xx</code></td><td>26</td><td>Newark、Belleville、Nutley</td><td><code>07101</code></td></tr>
    <tr><td><code>072xx</code></td><td>8</td><td>Elizabeth、Roselle、Roselle Park</td><td><code>07201</code></td></tr>
    <tr><td><code>073xx</code></td><td>11</td><td>Jersey City</td><td><code>07302</code></td></tr>
    <tr><td><code>074xx</code></td><td>43</td><td>Mahwah、Wayne、Ridgewood</td><td><code>07401</code></td></tr>
    <tr><td><code>075xx</code></td><td>20</td><td>Paterson、Hawthorne、Haledon</td><td><code>07501</code></td></tr>
    <tr><td><code>076xx</code></td><td>41</td><td>Hackensack、Paramus、Bogota</td><td><code>07601</code></td></tr>
    <tr><td><code>077xx</code></td><td>50</td><td>Allenhurst、Belmar、Eatontown</td><td><code>07701</code></td></tr>
    <tr><td><code>078xx</code></td><td>56</td><td>Dover、Branchville、Mine Hill</td><td><code>07801</code></td></tr>
    <tr><td><code>079xx</code></td><td>36</td><td>Morristown、Whippany、Summit</td><td><code>07901</code></td></tr>
    <tr><td><code>080xx</code></td><td>91</td><td>Cherry Hill、Bellmawr、Riverton</td><td><code>08001</code></td></tr>
    <tr><td><code>081xx</code></td><td>10</td><td>Camden、Audubon、Oaklyn</td><td><code>08101</code></td></tr>
    <tr><td><code>082xx</code></td><td>37</td><td>Absecon、Avalon、Brigantine</td><td><code>08201</code></td></tr>
    <tr><td><code>083xx</code></td><td>38</td><td>Vineland、Bridgeton、Buena</td><td><code>08302</code></td></tr>
    <tr><td><code>084xx</code></td><td>6</td><td>Atlantic City、Margate City、Longport</td><td><code>08401</code></td></tr>
    <tr><td><code>085xx</code></td><td>38</td><td>Princeton、Cranbury、Allentown</td><td><code>08501</code></td></tr>
    <tr><td><code>086xx</code></td><td>30</td><td>Trenton</td><td><code>08601</code></td></tr>
    <tr><td><code>087xx</code></td><td>28</td><td>Toms River、Brick、Lakewood</td><td><code>08701</code></td></tr>
    <tr><td><code>088xx</code></td><td>70</td><td>Edison、Piscataway、Perth Amboy</td><td><code>08801</code></td></tr>
    <tr><td><code>089xx</code></td><td>10</td><td>New Brunswick、North Brunswick、Highland Park</td><td><code>08901</code></td></tr>
  </tbody>
</table>
</div>

### 纽约州（NY）· 2233 个 ZIP · 52 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>005xx</code></td><td>2</td><td>Holtsville</td><td><code>00501</code></td></tr>
    <tr><td><code>063xx</code></td><td>1</td><td>Fishers Island</td><td><code>06390</code></td></tr>
    <tr><td><code>100xx</code></td><td>62</td><td>New York</td><td><code>10001</code></td></tr>
    <tr><td><code>101xx</code></td><td>69</td><td>New York</td><td><code>10101</code></td></tr>
    <tr><td><code>102xx</code></td><td>31</td><td>New York</td><td><code>10203</code></td></tr>
    <tr><td><code>103xx</code></td><td>14</td><td>Staten Island</td><td><code>10301</code></td></tr>
    <tr><td><code>104xx</code></td><td>26</td><td>Bronx</td><td><code>10451</code></td></tr>
    <tr><td><code>105xx</code></td><td>73</td><td>Mount Vernon、Pleasantville、Croton On Hudson</td><td><code>10501</code></td></tr>
    <tr><td><code>106xx</code></td><td>12</td><td>White Plains、West Harrison</td><td><code>10601</code></td></tr>
    <tr><td><code>107xx</code></td><td>10</td><td>Yonkers、Hastings On Hudson、Tuckahoe</td><td><code>10701</code></td></tr>
    <tr><td><code>108xx</code></td><td>5</td><td>New Rochelle、Pelham</td><td><code>10801</code></td></tr>
    <tr><td><code>109xx</code></td><td>66</td><td>Middletown、West Nyack、West Point</td><td><code>10901</code></td></tr>
    <tr><td><code>110xx</code></td><td>28</td><td>Great Neck、New Hyde Park、Port Washington</td><td><code>11001</code></td></tr>
    <tr><td><code>111xx</code></td><td>8</td><td>Astoria、Long Island City、Sunnyside</td><td><code>11101</code></td></tr>
    <tr><td><code>112xx</code></td><td>52</td><td>Brooklyn</td><td><code>11201</code></td></tr>
    <tr><td><code>113xx</code></td><td>32</td><td>Flushing、Bayside、Little Neck</td><td><code>11351</code></td></tr>
    <tr><td><code>114xx</code></td><td>31</td><td>Jamaica、Queens Village、Ozone Park</td><td><code>11405</code></td></tr>
    <tr><td><code>115xx</code></td><td>56</td><td>Garden City、Westbury、Uniondale</td><td><code>11501</code></td></tr>
    <tr><td><code>116xx</code></td><td>7</td><td>Far Rockaway、Arverne、Rockaway Park</td><td><code>11690</code></td></tr>
    <tr><td><code>117xx</code></td><td>87</td><td>Farmingdale、Amityville、West Babylon</td><td><code>11701</code></td></tr>
    <tr><td><code>118xx</code></td><td>10</td><td>Hicksville、Plainview、Old Bethpage</td><td><code>11801</code></td></tr>
    <tr><td><code>119xx</code></td><td>45</td><td>Southampton、Riverhead、Amagansett</td><td><code>11901</code></td></tr>
    <tr><td><code>120xx</code></td><td>71</td><td>Alcove、Alplaus、Altamont</td><td><code>12007</code></td></tr>
    <tr><td><code>121xx</code></td><td>75</td><td>Troy、Latham、Stephentown</td><td><code>12106</code></td></tr>
    <tr><td><code>122xx</code></td><td>51</td><td>Albany</td><td><code>12201</code></td></tr>
    <tr><td><code>123xx</code></td><td>11</td><td>Schenectady</td><td><code>12301</code></td></tr>
    <tr><td><code>124xx</code></td><td>83</td><td>Kingston、Accord、Acra</td><td><code>12401</code></td></tr>
    <tr><td><code>125xx</code></td><td>75</td><td>Newburgh、Amenia、Ancram</td><td><code>12501</code></td></tr>
    <tr><td><code>126xx</code></td><td>4</td><td>Poughkeepsie</td><td><code>12601</code></td></tr>
    <tr><td><code>127xx</code></td><td>62</td><td>Monticello、Barryville、Bethel</td><td><code>12701</code></td></tr>
    <tr><td><code>128xx</code></td><td>67</td><td>Newcomb、Glens Falls、South Glens Falls</td><td><code>12801</code></td></tr>
    <tr><td><code>129xx</code></td><td>74</td><td>Keeseville、Plattsburgh、Lyon Mountain</td><td><code>12901</code></td></tr>
    <tr><td><code>130xx</code></td><td>56</td><td>Auburn、Liverpool、Apulia Station</td><td><code>13020</code></td></tr>
    <tr><td><code>131xx</code></td><td>55</td><td>Mc Graw、Mc Lean、Mallory</td><td><code>13101</code></td></tr>
    <tr><td><code>132xx</code></td><td>29</td><td>Syracuse</td><td><code>13201</code></td></tr>
    <tr><td><code>133xx</code></td><td>55</td><td>Alder Creek、Altmar、Ava</td><td><code>13301</code></td></tr>
    <tr><td><code>134xx</code></td><td>68</td><td>Rome、Mc Connellsville、Madison</td><td><code>13401</code></td></tr>
    <tr><td><code>135xx</code></td><td>6</td><td>Utica</td><td><code>13501</code></td></tr>
    <tr><td><code>136xx</code></td><td>89</td><td>Watertown、Potsdam、Fort Drum</td><td><code>13601</code></td></tr>
    <tr><td><code>137xx</code></td><td>47</td><td>Endicott、Afton、Andes</td><td><code>13730</code></td></tr>
    <tr><td><code>138xx</code></td><td>46</td><td>Vestal、Mc Donough、Maine</td><td><code>13801</code></td></tr>
    <tr><td><code>139xx</code></td><td>5</td><td>Binghamton</td><td><code>13901</code></td></tr>
    <tr><td><code>140xx</code></td><td>66</td><td>Batavia、Lockport、Akron</td><td><code>14001</code></td></tr>
    <tr><td><code>141xx</code></td><td>41</td><td>Tonawanda、Machias、Marilla</td><td><code>14101</code></td></tr>
    <tr><td><code>142xx</code></td><td>44</td><td>Buffalo</td><td><code>14201</code></td></tr>
    <tr><td><code>143xx</code></td><td>5</td><td>Niagara Falls</td><td><code>14301</code></td></tr>
    <tr><td><code>144xx</code></td><td>53</td><td>Adams Basin、Albion、Alton</td><td><code>14410</code></td></tr>
    <tr><td><code>145xx</code></td><td>63</td><td>Macedon、Manchester、Marion</td><td><code>14502</code></td></tr>
    <tr><td><code>146xx</code></td><td>46</td><td>Rochester</td><td><code>14601</code></td></tr>
    <tr><td><code>147xx</code></td><td>71</td><td>Jamestown、Allegany、Allentown</td><td><code>14701</code></td></tr>
    <tr><td><code>148xx</code></td><td>82</td><td>Ithaca、Corning、Horseheads</td><td><code>14801</code></td></tr>
    <tr><td><code>149xx</code></td><td>6</td><td>Elmira</td><td><code>14901</code></td></tr>
  </tbody>
</table>
</div>

### 宾夕法尼亚州（PA）· 2226 个 ZIP · 47 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>150xx</code></td><td>77</td><td>Warrendale、New Kensington、Aliquippa</td><td><code>15001</code></td></tr>
    <tr><td><code>151xx</code></td><td>32</td><td>Mc Keesport、West Mifflin、Sewickley</td><td><code>15101</code></td></tr>
    <tr><td><code>152xx</code></td><td>77</td><td>Pittsburgh</td><td><code>15201</code></td></tr>
    <tr><td><code>153xx</code></td><td>58</td><td>Washington、Aleppo、Amity</td><td><code>15301</code></td></tr>
    <tr><td><code>154xx</code></td><td>73</td><td>Uniontown、Adah、Addison</td><td><code>15401</code></td></tr>
    <tr><td><code>155xx</code></td><td>40</td><td>Somerset、Hidden Valley、Acosta</td><td><code>15501</code></td></tr>
    <tr><td><code>156xx</code></td><td>78</td><td>Greensburg、Acme、Adamsburg</td><td><code>15601</code></td></tr>
    <tr><td><code>157xx</code></td><td>66</td><td>Indiana、Alverda、Anita</td><td><code>15701</code></td></tr>
    <tr><td><code>158xx</code></td><td>31</td><td>Du Bois、Benezett、Brandy Camp</td><td><code>15801</code></td></tr>
    <tr><td><code>159xx</code></td><td>46</td><td>Johnstown、Armagh、Beaverdale</td><td><code>15901</code></td></tr>
    <tr><td><code>160xx</code></td><td>42</td><td>Boyers、Butler、Branchton</td><td><code>16001</code></td></tr>
    <tr><td><code>161xx</code></td><td>45</td><td>New Castle、New Wilmington、Adamsville</td><td><code>16101</code></td></tr>
    <tr><td><code>162xx</code></td><td>46</td><td>Kittanning、Adrian、Beyer</td><td><code>16201</code></td></tr>
    <tr><td><code>163xx</code></td><td>49</td><td>Warren、Meadville、Oil City</td><td><code>16301</code></td></tr>
    <tr><td><code>164xx</code></td><td>35</td><td>Albion、Edinboro、Bear Lake</td><td><code>16401</code></td></tr>
    <tr><td><code>165xx</code></td><td>30</td><td>Erie</td><td><code>16501</code></td></tr>
    <tr><td><code>166xx</code></td><td>75</td><td>Altoona、Cresson、Houtzdale</td><td><code>16601</code></td></tr>
    <tr><td><code>167xx</code></td><td>24</td><td>Bradford、Austin、Crosby</td><td><code>16701</code></td></tr>
    <tr><td><code>168xx</code></td><td>59</td><td>State College、University Park、Aaronsburg</td><td><code>16801</code></td></tr>
    <tr><td><code>169xx</code></td><td>34</td><td>Genesee、Wellsboro、Alba</td><td><code>16901</code></td></tr>
    <tr><td><code>170xx</code></td><td>94</td><td>Camp Hill、Lebanon、Mechanicsburg</td><td><code>17001</code></td></tr>
    <tr><td><code>171xx</code></td><td>26</td><td>Harrisburg</td><td><code>17101</code></td></tr>
    <tr><td><code>172xx</code></td><td>52</td><td>Chambersburg、Amberson、Artemas</td><td><code>17201</code></td></tr>
    <tr><td><code>173xx</code></td><td>58</td><td>Hanover、Gettysburg、Abbottstown</td><td><code>17301</code></td></tr>
    <tr><td><code>174xx</code></td><td>8</td><td>York</td><td><code>17401</code></td></tr>
    <tr><td><code>175xx</code></td><td>61</td><td>Ronks、Akron、Bainbridge</td><td><code>17501</code></td></tr>
    <tr><td><code>176xx</code></td><td>9</td><td>Lancaster</td><td><code>17601</code></td></tr>
    <tr><td><code>177xx</code></td><td>50</td><td>Williamsport、Jersey Shore、Antes Fort</td><td><code>17701</code></td></tr>
    <tr><td><code>178xx</code></td><td>63</td><td>Beaver Springs、Danville、Sunbury</td><td><code>17801</code></td></tr>
    <tr><td><code>179xx</code></td><td>49</td><td>Frackville、Pottsville、Aristes</td><td><code>17901</code></td></tr>
    <tr><td><code>180xx</code></td><td>70</td><td>Bethlehem、Easton、Lehigh Valley</td><td><code>18001</code></td></tr>
    <tr><td><code>181xx</code></td><td>9</td><td>Allentown</td><td><code>18101</code></td></tr>
    <tr><td><code>182xx</code></td><td>39</td><td>Hazleton、Albrightsville、Andreas</td><td><code>18201</code></td></tr>
    <tr><td><code>183xx</code></td><td>40</td><td>East Stroudsburg、Analomink、Bartonsville</td><td><code>18301</code></td></tr>
    <tr><td><code>184xx</code></td><td>58</td><td>Olyphant、Aldenville、Archbald</td><td><code>18401</code></td></tr>
    <tr><td><code>185xx</code></td><td>18</td><td>Scranton、Moosic、Taylor</td><td><code>18501</code></td></tr>
    <tr><td><code>186xx</code></td><td>41</td><td>Pittston、Dallas、Beach Haven</td><td><code>18601</code></td></tr>
    <tr><td><code>187xx</code></td><td>22</td><td>Wilkes Barre、Kingston、Mountain Top</td><td><code>18701</code></td></tr>
    <tr><td><code>188xx</code></td><td>38</td><td>Montrose、Athens、Brackney</td><td><code>18801</code></td></tr>
    <tr><td><code>189xx</code></td><td>60</td><td>Warminster、Doylestown、Bedminster</td><td><code>18901</code></td></tr>
    <tr><td><code>190xx</code></td><td>85</td><td>Levittown、Philadelphia、Wayne</td><td><code>19001</code></td></tr>
    <tr><td><code>191xx</code></td><td>78</td><td>Philadelphia</td><td><code>19101</code></td></tr>
    <tr><td><code>192xx</code></td><td>2</td><td>Philadelphia</td><td><code>19244</code></td></tr>
    <tr><td><code>193xx</code></td><td>54</td><td>West Chester、Concordville、Southeastern</td><td><code>19301</code></td></tr>
    <tr><td><code>194xx</code></td><td>66</td><td>Valley Forge、Norristown、King Of Prussia</td><td><code>19401</code></td></tr>
    <tr><td><code>195xx</code></td><td>46</td><td>Adamstown、Bally、Barto</td><td><code>19501</code></td></tr>
    <tr><td><code>196xx</code></td><td>13</td><td>Reading</td><td><code>19601</code></td></tr>
  </tbody>
</table>
</div>

### 伊利诺伊州（IL）· 1596 个 ZIP · 29 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>600xx</code></td><td>85</td><td>Palatine、Des Plaines、Arlington Heights</td><td><code>60001</code></td></tr>
    <tr><td><code>601xx</code></td><td>90</td><td>Schaumburg、Carol Stream、Elgin</td><td><code>60101</code></td></tr>
    <tr><td><code>602xx</code></td><td>6</td><td>Evanston</td><td><code>60201</code></td></tr>
    <tr><td><code>603xx</code></td><td>6</td><td>Oak Park、River Forest、Bensenville</td><td><code>60301</code></td></tr>
    <tr><td><code>604xx</code></td><td>76</td><td>Joliet、Chicago Heights、Bolingbrook</td><td><code>60401</code></td></tr>
    <tr><td><code>605xx</code></td><td>62</td><td>Aurora、Naperville、Hinsdale</td><td><code>60501</code></td></tr>
    <tr><td><code>606xx</code></td><td>85</td><td>Chicago、Amf Ohare</td><td><code>60601</code></td></tr>
    <tr><td><code>607xx</code></td><td>5</td><td>Chicago、Harwood Heights、Elmwood Park</td><td><code>60701</code></td></tr>
    <tr><td><code>608xx</code></td><td>4</td><td>Alsip、Cicero、Evergreen Park</td><td><code>60803</code></td></tr>
    <tr><td><code>609xx</code></td><td>57</td><td>Kankakee、Aroma Park、Ashkum</td><td><code>60901</code></td></tr>
    <tr><td><code>610xx</code></td><td>68</td><td>Apple River、Ashton、Baileyville</td><td><code>61001</code></td></tr>
    <tr><td><code>611xx</code></td><td>19</td><td>Rockford、Loves Park、Machesney Park</td><td><code>61101</code></td></tr>
    <tr><td><code>612xx</code></td><td>47</td><td>Rock Island、Moline、Albany</td><td><code>61201</code></td></tr>
    <tr><td><code>613xx</code></td><td>62</td><td>La Salle、Amboy、Ancona</td><td><code>61301</code></td></tr>
    <tr><td><code>614xx</code></td><td>73</td><td>Galesburg、Abingdon、Adair</td><td><code>61401</code></td></tr>
    <tr><td><code>615xx</code></td><td>48</td><td>Pekin、Astoria、Benson</td><td><code>61501</code></td></tr>
    <tr><td><code>616xx</code></td><td>37</td><td>Peoria、Creve Coeur、East Peoria</td><td><code>61601</code></td></tr>
    <tr><td><code>617xx</code></td><td>59</td><td>Bloomington、Normal、Anchor</td><td><code>61701</code></td></tr>
    <tr><td><code>618xx</code></td><td>62</td><td>Champaign、Urbana、Danville</td><td><code>61801</code></td></tr>
    <tr><td><code>619xx</code></td><td>30</td><td>Arcola、Arthur、Ashmore</td><td><code>61910</code></td></tr>
    <tr><td><code>620xx</code></td><td>78</td><td>Edwardsville、Alhambra、Alton</td><td><code>62001</code></td></tr>
    <tr><td><code>622xx</code></td><td>81</td><td>East Saint Louis、Belleville、Mascoutah</td><td><code>62201</code></td></tr>
    <tr><td><code>623xx</code></td><td>56</td><td>Quincy、Adrian、Augusta</td><td><code>62301</code></td></tr>
    <tr><td><code>624xx</code></td><td>62</td><td>Effingham、Allendale、Altamont</td><td><code>62401</code></td></tr>
    <tr><td><code>625xx</code></td><td>56</td><td>Decatur、Argenta、Assumption</td><td><code>62501</code></td></tr>
    <tr><td><code>626xx</code></td><td>63</td><td>Jacksonville、Alexander、Alsey</td><td><code>62601</code></td></tr>
    <tr><td><code>627xx</code></td><td>39</td><td>Springfield</td><td><code>62701</code></td></tr>
    <tr><td><code>628xx</code></td><td>94</td><td>Centralia、Hoyleton、Akin</td><td><code>62801</code></td></tr>
    <tr><td><code>629xx</code></td><td>86</td><td>Carbondale、Alto Pass、Anna</td><td><code>62901</code></td></tr>
  </tbody>
</table>
</div>

### 印第安纳州（IN）· 991 个 ZIP · 20 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>460xx</code></td><td>49</td><td>Anderson、Carmel、Noblesville</td><td><code>46001</code></td></tr>
    <tr><td><code>461xx</code></td><td>64</td><td>Greenwood、Advance、Amo</td><td><code>46102</code></td></tr>
    <tr><td><code>462xx</code></td><td>61</td><td>Indianapolis</td><td><code>46201</code></td></tr>
    <tr><td><code>463xx</code></td><td>53</td><td>Hammond、Valparaiso、Crown Point</td><td><code>46301</code></td></tr>
    <tr><td><code>464xx</code></td><td>11</td><td>Gary、Merrillville、Lake Station</td><td><code>46401</code></td></tr>
    <tr><td><code>465xx</code></td><td>53</td><td>Elkhart、Goshen、Mishawaka</td><td><code>46501</code></td></tr>
    <tr><td><code>466xx</code></td><td>20</td><td>South Bend</td><td><code>46601</code></td></tr>
    <tr><td><code>467xx</code></td><td>67</td><td>Albion、Andrews、Angola</td><td><code>46701</code></td></tr>
    <tr><td><code>468xx</code></td><td>43</td><td>Fort Wayne</td><td><code>46801</code></td></tr>
    <tr><td><code>469xx</code></td><td>71</td><td>Kokomo、Marion、Akron</td><td><code>46901</code></td></tr>
    <tr><td><code>470xx</code></td><td>31</td><td>Aurora、West College Corner、Batesville</td><td><code>47001</code></td></tr>
    <tr><td><code>471xx</code></td><td>55</td><td>Jeffersonville、New Albany、Austin</td><td><code>47102</code></td></tr>
    <tr><td><code>472xx</code></td><td>39</td><td>Columbus、Brownstown、Butlerville</td><td><code>47201</code></td></tr>
    <tr><td><code>473xx</code></td><td>63</td><td>Muncie、Richmond、Albany</td><td><code>47302</code></td></tr>
    <tr><td><code>474xx</code></td><td>50</td><td>Bloomington、Avoca、Bedford</td><td><code>47401</code></td></tr>
    <tr><td><code>475xx</code></td><td>57</td><td>Jasper、Washington、Bicknell</td><td><code>47501</code></td></tr>
    <tr><td><code>476xx</code></td><td>31</td><td>Newburgh、Boonville、Chandler</td><td><code>47601</code></td></tr>
    <tr><td><code>477xx</code></td><td>36</td><td>Evansville</td><td><code>47701</code></td></tr>
    <tr><td><code>478xx</code></td><td>60</td><td>Terre Haute、Bellmore、Blanford</td><td><code>47801</code></td></tr>
    <tr><td><code>479xx</code></td><td>77</td><td>Crawfordsville、Lafayette、West Lafayette</td><td><code>47901</code></td></tr>
  </tbody>
</table>
</div>

### 密歇根州（MI）· 1167 个 ZIP · 20 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>480xx</code></td><td>78</td><td>Troy、Warren、Southfield</td><td><code>48001</code></td></tr>
    <tr><td><code>481xx</code></td><td>80</td><td>Ann Arbor、Dearborn、Livonia</td><td><code>48101</code></td></tr>
    <tr><td><code>482xx</code></td><td>57</td><td>Detroit、Grosse Pointe、Redford</td><td><code>48201</code></td></tr>
    <tr><td><code>483xx</code></td><td>69</td><td>Farmington、Sterling Heights、Bloomfield Hills</td><td><code>48301</code></td></tr>
    <tr><td><code>484xx</code></td><td>59</td><td>Applegate、Argyle、Atlas</td><td><code>48401</code></td></tr>
    <tr><td><code>485xx</code></td><td>21</td><td>Flint、Burton</td><td><code>48501</code></td></tr>
    <tr><td><code>486xx</code></td><td>59</td><td>Saginaw、Midland、Alger</td><td><code>48601</code></td></tr>
    <tr><td><code>487xx</code></td><td>56</td><td>Bay City、Frankenmuth、Tawas City</td><td><code>48701</code></td></tr>
    <tr><td><code>488xx</code></td><td>89</td><td>East Lansing、Mount Pleasant、Alma</td><td><code>48801</code></td></tr>
    <tr><td><code>489xx</code></td><td>25</td><td>Lansing</td><td><code>48901</code></td></tr>
    <tr><td><code>490xx</code></td><td>92</td><td>Kalamazoo、Battle Creek、Portage</td><td><code>49001</code></td></tr>
    <tr><td><code>491xx</code></td><td>21</td><td>Berrien Springs、Niles、Baroda</td><td><code>49101</code></td></tr>
    <tr><td><code>492xx</code></td><td>65</td><td>Jackson、Addison、Adrian</td><td><code>49201</code></td></tr>
    <tr><td><code>493xx</code></td><td>49</td><td>Ada、Rockford、Alto</td><td><code>49301</code></td></tr>
    <tr><td><code>494xx</code></td><td>57</td><td>Muskegon、Holland、Fremont</td><td><code>49401</code></td></tr>
    <tr><td><code>495xx</code></td><td>26</td><td>Grand Rapids</td><td><code>49501</code></td></tr>
    <tr><td><code>496xx</code></td><td>70</td><td>Traverse City、Cadillac、Acme</td><td><code>49601</code></td></tr>
    <tr><td><code>497xx</code></td><td>78</td><td>Kincheloe、Brimley、Gaylord</td><td><code>49701</code></td></tr>
    <tr><td><code>498xx</code></td><td>69</td><td>Iron Mountain、Kingsford、Allouez</td><td><code>49801</code></td></tr>
    <tr><td><code>499xx</code></td><td>47</td><td>Ahmeek、Alpha、Amasa</td><td><code>49901</code></td></tr>
  </tbody>
</table>
</div>

### 俄亥俄州（OH）· 1472 个 ZIP · 30 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>430xx</code></td><td>70</td><td>Newark、Westerville、Dublin</td><td><code>43001</code></td></tr>
    <tr><td><code>431xx</code></td><td>50</td><td>Groveport、Adelphi、Amanda</td><td><code>43101</code></td></tr>
    <tr><td><code>432xx</code></td><td>46</td><td>Columbus</td><td><code>43201</code></td></tr>
    <tr><td><code>433xx</code></td><td>45</td><td>Marion、Belle Center、Bellefontaine</td><td><code>43301</code></td></tr>
    <tr><td><code>434xx</code></td><td>44</td><td>Bowling Green、Bradner、Burgoon</td><td><code>43402</code></td></tr>
    <tr><td><code>435xx</code></td><td>55</td><td>Perrysburg、Alvordton、Archbold</td><td><code>43501</code></td></tr>
    <tr><td><code>436xx</code></td><td>38</td><td>Toledo、Oregon、Northwood</td><td><code>43601</code></td></tr>
    <tr><td><code>437xx</code></td><td>60</td><td>Zanesville、Ava、Barnesville</td><td><code>43701</code></td></tr>
    <tr><td><code>438xx</code></td><td>19</td><td>Adamsville、Bakersville、Baltic</td><td><code>43802</code></td></tr>
    <tr><td><code>439xx</code></td><td>63</td><td>Steubenville、Adena、Alledonia</td><td><code>43901</code></td></tr>
    <tr><td><code>440xx</code></td><td>65</td><td>Lorain、Ashtabula、Chagrin Falls</td><td><code>44001</code></td></tr>
    <tr><td><code>441xx</code></td><td>66</td><td>Cleveland、Euclid、Strongsville</td><td><code>44101</code></td></tr>
    <tr><td><code>442xx</code></td><td>53</td><td>Cuyahoga Falls、Hudson、Kent</td><td><code>44201</code></td></tr>
    <tr><td><code>443xx</code></td><td>32</td><td>Akron、Fairlawn</td><td><code>44301</code></td></tr>
    <tr><td><code>444xx</code></td><td>60</td><td>Warren、Berlin Center、Bristolville</td><td><code>44401</code></td></tr>
    <tr><td><code>445xx</code></td><td>17</td><td>Youngstown</td><td><code>44501</code></td></tr>
    <tr><td><code>446xx</code></td><td>78</td><td>Massillon、Alliance、Apple Creek</td><td><code>44601</code></td></tr>
    <tr><td><code>447xx</code></td><td>23</td><td>Canton</td><td><code>44701</code></td></tr>
    <tr><td><code>448xx</code></td><td>65</td><td>Sandusky、Willard、Adrian</td><td><code>44801</code></td></tr>
    <tr><td><code>449xx</code></td><td>8</td><td>Mansfield</td><td><code>44901</code></td></tr>
    <tr><td><code>450xx</code></td><td>46</td><td>Hamilton、Middletown、Monroe</td><td><code>45001</code></td></tr>
    <tr><td><code>451xx</code></td><td>53</td><td>Greenfield、Aberdeen、Amelia</td><td><code>45101</code></td></tr>
    <tr><td><code>452xx</code></td><td>72</td><td>Cincinnati</td><td><code>45201</code></td></tr>
    <tr><td><code>453xx</code></td><td>80</td><td>Miamisburg、Sidney、Troy</td><td><code>45301</code></td></tr>
    <tr><td><code>454xx</code></td><td>49</td><td>Dayton</td><td><code>45401</code></td></tr>
    <tr><td><code>455xx</code></td><td>6</td><td>Springfield</td><td><code>45501</code></td></tr>
    <tr><td><code>456xx</code></td><td>69</td><td>Lucasville、Chillicothe、Bainbridge</td><td><code>45601</code></td></tr>
    <tr><td><code>457xx</code></td><td>53</td><td>Athens、Albany、Amesville</td><td><code>45701</code></td></tr>
    <tr><td><code>458xx</code></td><td>85</td><td>Lima、Findlay、Beaverdam</td><td><code>45801</code></td></tr>
    <tr><td><code>459xx</code></td><td>2</td><td>Cincinnati</td><td><code>45944</code></td></tr>
  </tbody>
</table>
</div>

### 威斯康星州（WI）· 913 个 ZIP · 18 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>530xx</code></td><td>83</td><td>Brookfield、Sheboygan、Menomonee Falls</td><td><code>53001</code></td></tr>
    <tr><td><code>531xx</code></td><td>66</td><td>Kenosha、Waukesha、New Berlin</td><td><code>53101</code></td></tr>
    <tr><td><code>532xx</code></td><td>48</td><td>Milwaukee</td><td><code>53201</code></td></tr>
    <tr><td><code>534xx</code></td><td>9</td><td>Racine</td><td><code>53401</code></td></tr>
    <tr><td><code>535xx</code></td><td>87</td><td>Janesville、Sun Prairie、Beloit</td><td><code>53501</code></td></tr>
    <tr><td><code>537xx</code></td><td>38</td><td>Madison</td><td><code>53701</code></td></tr>
    <tr><td><code>538xx</code></td><td>22</td><td>Bagley、Beetown、Benton</td><td><code>53801</code></td></tr>
    <tr><td><code>539xx</code></td><td>52</td><td>Beaver Dam、Randolph、Reedsburg</td><td><code>53901</code></td></tr>
    <tr><td><code>540xx</code></td><td>26</td><td>Amery、Baldwin、Beldenville</td><td><code>54001</code></td></tr>
    <tr><td><code>541xx</code></td><td>56</td><td>Abrams、Amberg、Armstrong Creek</td><td><code>54101</code></td></tr>
    <tr><td><code>542xx</code></td><td>31</td><td>Manitowoc、Algoma、Baileys Harbor</td><td><code>54201</code></td></tr>
    <tr><td><code>543xx</code></td><td>12</td><td>Green Bay</td><td><code>54301</code></td></tr>
    <tr><td><code>544xx</code></td><td>86</td><td>Wausau、Marshfield、Stevens Point</td><td><code>54401</code></td></tr>
    <tr><td><code>545xx</code></td><td>47</td><td>Rhinelander、Argonne、Boulder Junction</td><td><code>54501</code></td></tr>
    <tr><td><code>546xx</code></td><td>59</td><td>La Crosse、Alma、Alma Center</td><td><code>54601</code></td></tr>
    <tr><td><code>547xx</code></td><td>56</td><td>Eau Claire、Chippewa Falls、Altoona</td><td><code>54701</code></td></tr>
    <tr><td><code>548xx</code></td><td>67</td><td>Spooner、Almena、Ashland</td><td><code>54801</code></td></tr>
    <tr><td><code>549xx</code></td><td>68</td><td>Appleton、Oshkosh、Fond Du Lac</td><td><code>54901</code></td></tr>
  </tbody>
</table>
</div>

### 艾奥瓦州（IA）· 1071 个 ZIP · 26 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>500xx</code></td><td>67</td><td>Ames、Ankeny、Boone</td><td><code>50001</code></td></tr>
    <tr><td><code>501xx</code></td><td>72</td><td>Knoxville、Grinnell、Galt</td><td><code>50101</code></td></tr>
    <tr><td><code>502xx</code></td><td>65</td><td>West Des Moines、Nevada、New Providence</td><td><code>50201</code></td></tr>
    <tr><td><code>503xx</code></td><td>58</td><td>Des Moines、Urbandale、Clive</td><td><code>50301</code></td></tr>
    <tr><td><code>504xx</code></td><td>57</td><td>Mason City、Alexander、Belmond</td><td><code>50401</code></td></tr>
    <tr><td><code>505xx</code></td><td>75</td><td>Clarion、Fort Dodge、Albert City</td><td><code>50501</code></td></tr>
    <tr><td><code>506xx</code></td><td>70</td><td>Cedar Falls、Ackley、Allison</td><td><code>50601</code></td></tr>
    <tr><td><code>507xx</code></td><td>7</td><td>Waterloo、Evansdale</td><td><code>50701</code></td></tr>
    <tr><td><code>508xx</code></td><td>28</td><td>Creston、Afton、Arispe</td><td><code>50801</code></td></tr>
    <tr><td><code>509xx</code></td><td>6</td><td>Des Moines</td><td><code>50936</code></td></tr>
    <tr><td><code>510xx</code></td><td>57</td><td>Akron、Alta、Alton</td><td><code>51001</code></td></tr>
    <tr><td><code>511xx</code></td><td>9</td><td>Sioux City</td><td><code>51101</code></td></tr>
    <tr><td><code>512xx</code></td><td>20</td><td>Sheldon、Alvord、Archer</td><td><code>51201</code></td></tr>
    <tr><td><code>513xx</code></td><td>26</td><td>Spencer、Allendorf、Arnolds Park</td><td><code>51301</code></td></tr>
    <tr><td><code>514xx</code></td><td>32</td><td>Carroll、Arcadia、Arthur</td><td><code>51401</code></td></tr>
    <tr><td><code>515xx</code></td><td>58</td><td>Council Bluffs、Harlan、Red Oak</td><td><code>51501</code></td></tr>
    <tr><td><code>516xx</code></td><td>22</td><td>Shenandoah、Blanchard、Braddyville</td><td><code>51601</code></td></tr>
    <tr><td><code>520xx</code></td><td>47</td><td>Dubuque、Andrew、Bellevue</td><td><code>52001</code></td></tr>
    <tr><td><code>521xx</code></td><td>33</td><td>Decorah、Calmar、Castalia</td><td><code>52101</code></td></tr>
    <tr><td><code>522xx</code></td><td>51</td><td>Iowa City、Amana、Ainsworth</td><td><code>52201</code></td></tr>
    <tr><td><code>523xx</code></td><td>55</td><td>Marengo、Marion、Martelle</td><td><code>52301</code></td></tr>
    <tr><td><code>524xx</code></td><td>14</td><td>Cedar Rapids</td><td><code>52401</code></td></tr>
    <tr><td><code>525xx</code></td><td>51</td><td>Fairfield、Ottumwa、Agency</td><td><code>52501</code></td></tr>
    <tr><td><code>526xx</code></td><td>36</td><td>Burlington、Argyle、Bonaparte</td><td><code>52601</code></td></tr>
    <tr><td><code>527xx</code></td><td>46</td><td>Clinton、Andover、Atalissa</td><td><code>52701</code></td></tr>
    <tr><td><code>528xx</code></td><td>9</td><td>Davenport</td><td><code>52801</code></td></tr>
  </tbody>
</table>
</div>

### 堪萨斯州（KS）· 772 个 ZIP · 19 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>660xx</code></td><td>73</td><td>Lawrence、Olathe、Atchison</td><td><code>66002</code></td></tr>
    <tr><td><code>661xx</code></td><td>16</td><td>Kansas City、Edwardsville</td><td><code>66101</code></td></tr>
    <tr><td><code>662xx</code></td><td>35</td><td>Shawnee Mission</td><td><code>66201</code></td></tr>
    <tr><td><code>664xx</code></td><td>38</td><td>Alma、Auburn、Axtell</td><td><code>66401</code></td></tr>
    <tr><td><code>665xx</code></td><td>46</td><td>Manhattan、Marysville、Mc Farland</td><td><code>66501</code></td></tr>
    <tr><td><code>666xx</code></td><td>40</td><td>Topeka</td><td><code>66601</code></td></tr>
    <tr><td><code>667xx</code></td><td>54</td><td>Fort Scott、Altoona、Arcadia</td><td><code>66701</code></td></tr>
    <tr><td><code>668xx</code></td><td>36</td><td>Emporia、Admire、Allen</td><td><code>66801</code></td></tr>
    <tr><td><code>669xx</code></td><td>34</td><td>Concordia、Agenda、Athol</td><td><code>66901</code></td></tr>
    <tr><td><code>670xx</code></td><td>58</td><td>Andale、Andover、Anthony</td><td><code>67001</code></td></tr>
    <tr><td><code>671xx</code></td><td>43</td><td>Maize、Maple City、Mayfield</td><td><code>67101</code></td></tr>
    <tr><td><code>672xx</code></td><td>40</td><td>Wichita、Mcconnell Afb</td><td><code>67201</code></td></tr>
    <tr><td><code>673xx</code></td><td>27</td><td>Independence、Altamont、Bartlett</td><td><code>67301</code></td></tr>
    <tr><td><code>674xx</code></td><td>58</td><td>Salina、Abilene、Assaria</td><td><code>67401</code></td></tr>
    <tr><td><code>675xx</code></td><td>55</td><td>Hutchinson、South Hutchinson、Abbyville</td><td><code>67501</code></td></tr>
    <tr><td><code>676xx</code></td><td>46</td><td>Hays、Agra、Almena</td><td><code>67601</code></td></tr>
    <tr><td><code>677xx</code></td><td>28</td><td>Colby、Atwood、Bird City</td><td><code>67701</code></td></tr>
    <tr><td><code>678xx</code></td><td>38</td><td>Dodge City、Ashland、Bucklin</td><td><code>67801</code></td></tr>
    <tr><td><code>679xx</code></td><td>7</td><td>Liberal、Elkhart、Hugoton</td><td><code>67901</code></td></tr>
  </tbody>
</table>
</div>

### 明尼苏达州（MN）· 1036 个 ZIP · 17 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>550xx</code></td><td>74</td><td>Inver Grove Heights、Stacy、Stillwater</td><td><code>55001</code></td></tr>
    <tr><td><code>551xx</code></td><td>51</td><td>Saint Paul、Mendota</td><td><code>55101</code></td></tr>
    <tr><td><code>553xx</code></td><td>97</td><td>Eden Prairie、Maple Plain、Young America</td><td><code>55301</code></td></tr>
    <tr><td><code>554xx</code></td><td>69</td><td>Minneapolis</td><td><code>55401</code></td></tr>
    <tr><td><code>555xx</code></td><td>50</td><td>Young America、Monticello、Maple Plain</td><td><code>55550</code></td></tr>
    <tr><td><code>556xx</code></td><td>13</td><td>Beaver Bay、Brimson、Finland</td><td><code>55601</code></td></tr>
    <tr><td><code>557xx</code></td><td>76</td><td>Grand Rapids、Hibbing、Virginia</td><td><code>55701</code></td></tr>
    <tr><td><code>558xx</code></td><td>14</td><td>Duluth</td><td><code>55801</code></td></tr>
    <tr><td><code>559xx</code></td><td>73</td><td>Rochester、Adams、Altura</td><td><code>55901</code></td></tr>
    <tr><td><code>560xx</code></td><td>77</td><td>Mankato、Albert Lea、Alden</td><td><code>56001</code></td></tr>
    <tr><td><code>561xx</code></td><td>67</td><td>Windom、Adrian、Alpha</td><td><code>56101</code></td></tr>
    <tr><td><code>562xx</code></td><td>75</td><td>Willmar、Alberta、Appleton</td><td><code>56201</code></td></tr>
    <tr><td><code>563xx</code></td><td>83</td><td>Saint Cloud、Waite Park、Albany</td><td><code>56301</code></td></tr>
    <tr><td><code>564xx</code></td><td>44</td><td>Brainerd、Baxter、Ah Gwah Ching</td><td><code>56401</code></td></tr>
    <tr><td><code>565xx</code></td><td>77</td><td>Moorhead、Detroit Lakes、Fergus Falls</td><td><code>56501</code></td></tr>
    <tr><td><code>566xx</code></td><td>53</td><td>Bemidji、Bagley、Baudette</td><td><code>56601</code></td></tr>
    <tr><td><code>567xx</code></td><td>43</td><td>Thief River Falls、Alvarado、Angle Inlet</td><td><code>56701</code></td></tr>
  </tbody>
</table>
</div>

### 密苏里州（MO）· 1192 个 ZIP · 26 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>630xx</code></td><td>66</td><td>Ballwin、Florissant、Chesterfield</td><td><code>63001</code></td></tr>
    <tr><td><code>631xx</code></td><td>71</td><td>Saint Louis</td><td><code>63101</code></td></tr>
    <tr><td><code>633xx</code></td><td>49</td><td>Saint Charles、Annada、Augusta</td><td><code>63301</code></td></tr>
    <tr><td><code>634xx</code></td><td>42</td><td>Hannibal、Alexandria、Anabel</td><td><code>63401</code></td></tr>
    <tr><td><code>635xx</code></td><td>33</td><td>Kirksville、Atlanta、Baring</td><td><code>63501</code></td></tr>
    <tr><td><code>636xx</code></td><td>39</td><td>Park Hills、Annapolis、Arcadia</td><td><code>63601</code></td></tr>
    <tr><td><code>637xx</code></td><td>45</td><td>Cape Girardeau、Advance、Altenburg</td><td><code>63701</code></td></tr>
    <tr><td><code>638xx</code></td><td>49</td><td>Sikeston、Anniston、Arbyrd</td><td><code>63801</code></td></tr>
    <tr><td><code>639xx</code></td><td>34</td><td>Poplar Bluff、Briar、Broseley</td><td><code>63901</code></td></tr>
    <tr><td><code>640xx</code></td><td>68</td><td>Independence、Lees Summit、Blue Springs</td><td><code>64001</code></td></tr>
    <tr><td><code>641xx</code></td><td>80</td><td>Kansas City、Riverside</td><td><code>64101</code></td></tr>
    <tr><td><code>644xx</code></td><td>72</td><td>Agency、Albany、Allendale</td><td><code>64401</code></td></tr>
    <tr><td><code>645xx</code></td><td>8</td><td>Saint Joseph</td><td><code>64501</code></td></tr>
    <tr><td><code>646xx</code></td><td>56</td><td>Chillicothe、Altamont、Bogard</td><td><code>64601</code></td></tr>
    <tr><td><code>647xx</code></td><td>50</td><td>Harrisonville、Adrian、Amoret</td><td><code>64701</code></td></tr>
    <tr><td><code>648xx</code></td><td>39</td><td>Joplin、Alba、Anderson</td><td><code>64801</code></td></tr>
    <tr><td><code>649xx</code></td><td>2</td><td>Kansas City</td><td><code>64944</code></td></tr>
    <tr><td><code>650xx</code></td><td>60</td><td>Argyle、Ashland、Barnett</td><td><code>65001</code></td></tr>
    <tr><td><code>651xx</code></td><td>11</td><td>Jefferson City</td><td><code>65101</code></td></tr>
    <tr><td><code>652xx</code></td><td>52</td><td>Columbia、Armstrong、Auxvasse</td><td><code>65201</code></td></tr>
    <tr><td><code>653xx</code></td><td>32</td><td>Sedalia、Whiteman Air Force Base、Arrow Rock</td><td><code>65301</code></td></tr>
    <tr><td><code>654xx</code></td><td>30</td><td>Rolla、Bendavis、Beulah</td><td><code>65401</code></td></tr>
    <tr><td><code>655xx</code></td><td>36</td><td>Jadwin、Jerome、Lake Spring</td><td><code>65501</code></td></tr>
    <tr><td><code>656xx</code></td><td>76</td><td>Branson、Hollister、Aldrich</td><td><code>65601</code></td></tr>
    <tr><td><code>657xx</code></td><td>77</td><td>Mc Clurg、Macomb、Mansfield</td><td><code>65701</code></td></tr>
    <tr><td><code>658xx</code></td><td>15</td><td>Springfield</td><td><code>65801</code></td></tr>
  </tbody>
</table>
</div>

### 北达科他州（ND）· 418 个 ZIP · 9 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>580xx</code></td><td>62</td><td>Wahpeton、Abercrombie、Absaraka</td><td><code>58001</code></td></tr>
    <tr><td><code>581xx</code></td><td>14</td><td>Fargo</td><td><code>58102</code></td></tr>
    <tr><td><code>582xx</code></td><td>62</td><td>Grand Forks、Grand Forks Afb、Adams</td><td><code>58201</code></td></tr>
    <tr><td><code>583xx</code></td><td>54</td><td>Devils Lake、Agate、Alsen</td><td><code>58301</code></td></tr>
    <tr><td><code>584xx</code></td><td>64</td><td>Jamestown、Ashley、Berlin</td><td><code>58401</code></td></tr>
    <tr><td><code>585xx</code></td><td>49</td><td>Bismarck、Almont、Baldwin</td><td><code>58501</code></td></tr>
    <tr><td><code>586xx</code></td><td>32</td><td>Dickinson、Amidon、Beach</td><td><code>58601</code></td></tr>
    <tr><td><code>587xx</code></td><td>65</td><td>Minot、Minot Afb、Anamoose</td><td><code>58701</code></td></tr>
    <tr><td><code>588xx</code></td><td>16</td><td>Williston、Alamo、Alexander</td><td><code>58801</code></td></tr>
  </tbody>
</table>
</div>

### 内布拉斯加州（NE）· 628 个 ZIP · 13 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>680xx</code></td><td>59</td><td>Blair、Fremont、Abie</td><td><code>68001</code></td></tr>
    <tr><td><code>681xx</code></td><td>54</td><td>Omaha、Bellevue、Offutt A F B</td><td><code>68101</code></td></tr>
    <tr><td><code>683xx</code></td><td>69</td><td>Adams、Alexandria、Alvo</td><td><code>68301</code></td></tr>
    <tr><td><code>684xx</code></td><td>56</td><td>Mc Cool Junction、Malcolm、Manley</td><td><code>68401</code></td></tr>
    <tr><td><code>685xx</code></td><td>28</td><td>Lincoln</td><td><code>68501</code></td></tr>
    <tr><td><code>686xx</code></td><td>43</td><td>Columbus、Albion、Ames</td><td><code>68601</code></td></tr>
    <tr><td><code>687xx</code></td><td>77</td><td>Norfolk、Allen、Amelia</td><td><code>68701</code></td></tr>
    <tr><td><code>688xx</code></td><td>68</td><td>Kearney、Grand Island、Alda</td><td><code>68801</code></td></tr>
    <tr><td><code>689xx</code></td><td>58</td><td>Hastings、Alma、Arapahoe</td><td><code>68901</code></td></tr>
    <tr><td><code>690xx</code></td><td>27</td><td>Mc Cook、Bartley、Benkelman</td><td><code>69001</code></td></tr>
    <tr><td><code>691xx</code></td><td>47</td><td>North Platte、Oshkosh、Sidney</td><td><code>69101</code></td></tr>
    <tr><td><code>692xx</code></td><td>11</td><td>Valentine、Ainsworth、Cody</td><td><code>69201</code></td></tr>
    <tr><td><code>693xx</code></td><td>31</td><td>Scottsbluff、Alliance、Angora</td><td><code>69301</code></td></tr>
  </tbody>
</table>
</div>

### 南达科他州（SD）· 416 个 ZIP · 8 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>570xx</code></td><td>72</td><td>Brookings、Yankton、Alcester</td><td><code>57001</code></td></tr>
    <tr><td><code>571xx</code></td><td>22</td><td>Sioux Falls、Buffalo Ridge</td><td><code>57101</code></td></tr>
    <tr><td><code>572xx</code></td><td>59</td><td>Milbank、Watertown、Waverly</td><td><code>57201</code></td></tr>
    <tr><td><code>573xx</code></td><td>63</td><td>Chamberlain、Huron、Mitchell</td><td><code>57301</code></td></tr>
    <tr><td><code>574xx</code></td><td>51</td><td>Aberdeen、Akaska、Amherst</td><td><code>57401</code></td></tr>
    <tr><td><code>575xx</code></td><td>47</td><td>Pierre、Agar、Belvidere</td><td><code>57501</code></td></tr>
    <tr><td><code>576xx</code></td><td>37</td><td>Mobridge、Bison、Bullhead</td><td><code>57601</code></td></tr>
    <tr><td><code>577xx</code></td><td>65</td><td>Rapid City、Spearfish、Ellsworth Afb</td><td><code>57701</code></td></tr>
  </tbody>
</table>
</div>

### 哥伦比亚特区（DC）· 278 个 ZIP · 5 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>200xx</code></td><td>75</td><td>Washington</td><td><code>20001</code></td></tr>
    <tr><td><code>202xx</code></td><td>52</td><td>Washington</td><td><code>20201</code></td></tr>
    <tr><td><code>203xx</code></td><td>33</td><td>Washington、Anacostia Annex</td><td><code>20301</code></td></tr>
    <tr><td><code>204xx</code></td><td>49</td><td>Washington</td><td><code>20401</code></td></tr>
    <tr><td><code>205xx</code></td><td>69</td><td>Washington</td><td><code>20500</code></td></tr>
  </tbody>
</table>
</div>

### 特拉华州（DE）· 98 个 ZIP · 3 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>197xx</code></td><td>27</td><td>Newark、New Castle、Bear</td><td><code>19701</code></td></tr>
    <tr><td><code>198xx</code></td><td>27</td><td>Wilmington</td><td><code>19801</code></td></tr>
    <tr><td><code>199xx</code></td><td>44</td><td>Dover、Dover Afb、Bethany Beach</td><td><code>19901</code></td></tr>
  </tbody>
</table>
</div>

### 佛罗里达州（FL）· 1470 个 ZIP · 26 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>320xx</code></td><td>55</td><td>Saint Augustine、Orange Park、Lake City</td><td><code>32003</code></td></tr>
    <tr><td><code>321xx</code></td><td>68</td><td>Daytona Beach、Palm Coast、Ormond Beach</td><td><code>32102</code></td></tr>
    <tr><td><code>322xx</code></td><td>57</td><td>Jacksonville、Jacksonville Beach、Atlantic Beach</td><td><code>32201</code></td></tr>
    <tr><td><code>323xx</code></td><td>57</td><td>Tallahassee、Quincy、Apalachicola</td><td><code>32301</code></td></tr>
    <tr><td><code>324xx</code></td><td>54</td><td>Panama City、Marianna、Panama City Beach</td><td><code>32401</code></td></tr>
    <tr><td><code>325xx</code></td><td>73</td><td>Pensacola、Milton、Destin</td><td><code>32501</code></td></tr>
    <tr><td><code>326xx</code></td><td>56</td><td>Gainesville、Alachua、Chiefland</td><td><code>32601</code></td></tr>
    <tr><td><code>327xx</code></td><td>73</td><td>Titusville、Altamonte Springs、Deltona</td><td><code>32701</code></td></tr>
    <tr><td><code>328xx</code></td><td>60</td><td>Orlando</td><td><code>32801</code></td></tr>
    <tr><td><code>329xx</code></td><td>54</td><td>Melbourne、Vero Beach、Palm Bay</td><td><code>32901</code></td></tr>
    <tr><td><code>330xx</code></td><td>72</td><td>Pompano Beach、Hollywood、Hialeah</td><td><code>33001</code></td></tr>
    <tr><td><code>331xx</code></td><td>85</td><td>Miami、Miami Beach、Key Biscayne</td><td><code>33101</code></td></tr>
    <tr><td><code>332xx</code></td><td>20</td><td>Miami、Miami Beach</td><td><code>33231</code></td></tr>
    <tr><td><code>333xx</code></td><td>47</td><td>Fort Lauderdale</td><td><code>33301</code></td></tr>
    <tr><td><code>334xx</code></td><td>81</td><td>West Palm Beach、Boca Raton、Delray Beach</td><td><code>33401</code></td></tr>
    <tr><td><code>335xx</code></td><td>52</td><td>Zephyrhills、Brandon、Lutz</td><td><code>33503</code></td></tr>
    <tr><td><code>336xx</code></td><td>60</td><td>Tampa</td><td><code>33601</code></td></tr>
    <tr><td><code>337xx</code></td><td>62</td><td>Saint Petersburg、Clearwater、Largo</td><td><code>33701</code></td></tr>
    <tr><td><code>338xx</code></td><td>68</td><td>Lakeland、Winter Haven、Sebring</td><td><code>33801</code></td></tr>
    <tr><td><code>339xx</code></td><td>59</td><td>Fort Myers、Cape Coral、Port Charlotte</td><td><code>33901</code></td></tr>
    <tr><td><code>341xx</code></td><td>30</td><td>Naples、Bonita Springs、Immokalee</td><td><code>34101</code></td></tr>
    <tr><td><code>342xx</code></td><td>66</td><td>Sarasota、Bradenton、Venice</td><td><code>34201</code></td></tr>
    <tr><td><code>344xx</code></td><td>46</td><td>Ocala、Dunnellon、Inverness</td><td><code>34420</code></td></tr>
    <tr><td><code>346xx</code></td><td>42</td><td>Brooksville、Spring Hill、New Port Richey</td><td><code>34601</code></td></tr>
    <tr><td><code>347xx</code></td><td>41</td><td>Kissimmee、Saint Cloud、Leesburg</td><td><code>34705</code></td></tr>
    <tr><td><code>349xx</code></td><td>32</td><td>Fort Pierce、Port Saint Lucie、Stuart</td><td><code>34945</code></td></tr>
  </tbody>
</table>
</div>

### 佐治亚州（GA）· 967 个 ZIP · 21 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>300xx</code></td><td>89</td><td>Marietta、Decatur、Norcross</td><td><code>30002</code></td></tr>
    <tr><td><code>301xx</code></td><td>75</td><td>Rome、Carrollton、Douglasville</td><td><code>30101</code></td></tr>
    <tr><td><code>302xx</code></td><td>66</td><td>Newnan、Jonesboro、Lagrange</td><td><code>30204</code></td></tr>
    <tr><td><code>303xx</code></td><td>83</td><td>Atlanta</td><td><code>30301</code></td></tr>
    <tr><td><code>304xx</code></td><td>49</td><td>Statesboro、Reidsville、Vidalia</td><td><code>30401</code></td></tr>
    <tr><td><code>305xx</code></td><td>70</td><td>Gainesville、Buford、Commerce</td><td><code>30501</code></td></tr>
    <tr><td><code>306xx</code></td><td>52</td><td>Athens、Monroe、Arnoldsville</td><td><code>30601</code></td></tr>
    <tr><td><code>307xx</code></td><td>36</td><td>Dalton、Calhoun、Chatsworth</td><td><code>30701</code></td></tr>
    <tr><td><code>308xx</code></td><td>25</td><td>Appling、Avera、Blythe</td><td><code>30802</code></td></tr>
    <tr><td><code>309xx</code></td><td>16</td><td>Augusta</td><td><code>30901</code></td></tr>
    <tr><td><code>310xx</code></td><td>92</td><td>Warner Robins、Dublin、Milledgeville</td><td><code>31001</code></td></tr>
    <tr><td><code>311xx</code></td><td>19</td><td>Atlanta</td><td><code>31106</code></td></tr>
    <tr><td><code>312xx</code></td><td>23</td><td>Macon</td><td><code>31201</code></td></tr>
    <tr><td><code>313xx</code></td><td>27</td><td>Hinesville、Fort Stewart、Allenhurst</td><td><code>31301</code></td></tr>
    <tr><td><code>314xx</code></td><td>22</td><td>Savannah</td><td><code>31401</code></td></tr>
    <tr><td><code>315xx</code></td><td>51</td><td>Brunswick、Jesup、Waycross</td><td><code>31501</code></td></tr>
    <tr><td><code>316xx</code></td><td>34</td><td>Valdosta、Adel、Alapaha</td><td><code>31601</code></td></tr>
    <tr><td><code>317xx</code></td><td>93</td><td>Albany、Thomasville、Americus</td><td><code>31701</code></td></tr>
    <tr><td><code>318xx</code></td><td>27</td><td>Box Springs、Buena Vista、Cataula</td><td><code>31801</code></td></tr>
    <tr><td><code>319xx</code></td><td>17</td><td>Columbus、Fort Benning</td><td><code>31901</code></td></tr>
    <tr><td><code>399xx</code></td><td>1</td><td>Atlanta</td><td><code>39901</code></td></tr>
  </tbody>
</table>
</div>

### 马里兰州（MD）· 619 个 ZIP · 13 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>206xx</code></td><td>68</td><td>Waldorf、Abell、Accokeek</td><td><code>20601</code></td></tr>
    <tr><td><code>207xx</code></td><td>79</td><td>Laurel、Bowie、Hyattsville</td><td><code>20701</code></td></tr>
    <tr><td><code>208xx</code></td><td>57</td><td>Bethesda、Gaithersburg、Rockville</td><td><code>20812</code></td></tr>
    <tr><td><code>209xx</code></td><td>17</td><td>Silver Spring、Takoma Park</td><td><code>20901</code></td></tr>
    <tr><td><code>210xx</code></td><td>60</td><td>Ellicott City、Columbia、Glen Burnie</td><td><code>21001</code></td></tr>
    <tr><td><code>211xx</code></td><td>34</td><td>Pasadena、Westminster、Manchester</td><td><code>21102</code></td></tr>
    <tr><td><code>212xx</code></td><td>66</td><td>Baltimore、Towson、Gwynn Oak</td><td><code>21201</code></td></tr>
    <tr><td><code>214xx</code></td><td>7</td><td>Annapolis</td><td><code>21401</code></td></tr>
    <tr><td><code>215xx</code></td><td>30</td><td>Cumberland、Accident、Barton</td><td><code>21501</code></td></tr>
    <tr><td><code>216xx</code></td><td>71</td><td>Ridgely、Easton、Chestertown</td><td><code>21601</code></td></tr>
    <tr><td><code>217xx</code></td><td>69</td><td>Hagerstown、Frederick、Adamstown</td><td><code>21701</code></td></tr>
    <tr><td><code>218xx</code></td><td>44</td><td>Salisbury、Ocean City、Westover</td><td><code>21801</code></td></tr>
    <tr><td><code>219xx</code></td><td>17</td><td>Elkton、North East、Perry Point</td><td><code>21901</code></td></tr>
  </tbody>
</table>
</div>

### 北卡罗来纳州（NC）· 1087 个 ZIP · 20 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>270xx</code></td><td>40</td><td>Rural Hall、Advance、Ararat</td><td><code>27006</code></td></tr>
    <tr><td><code>271xx</code></td><td>27</td><td>Winston Salem</td><td><code>27101</code></td></tr>
    <tr><td><code>272xx</code></td><td>55</td><td>High Point、Burlington、Lexington</td><td><code>27201</code></td></tr>
    <tr><td><code>273xx</code></td><td>44</td><td>Reidsville、Sanford、Thomasville</td><td><code>27301</code></td></tr>
    <tr><td><code>274xx</code></td><td>28</td><td>Greensboro</td><td><code>27401</code></td></tr>
    <tr><td><code>275xx</code></td><td>76</td><td>Cary、Chapel Hill、Goldsboro</td><td><code>27501</code></td></tr>
    <tr><td><code>276xx</code></td><td>44</td><td>Raleigh</td><td><code>27601</code></td></tr>
    <tr><td><code>277xx</code></td><td>16</td><td>Durham</td><td><code>27701</code></td></tr>
    <tr><td><code>278xx</code></td><td>94</td><td>Greenville、Rocky Mount、Wilson</td><td><code>27801</code></td></tr>
    <tr><td><code>279xx</code></td><td>61</td><td>Elizabeth City、Ahoskie、Avon</td><td><code>27906</code></td></tr>
    <tr><td><code>280xx</code></td><td>58</td><td>Gastonia、Concord、Kannapolis</td><td><code>28001</code></td></tr>
    <tr><td><code>281xx</code></td><td>50</td><td>Salisbury、Matthews、Monroe</td><td><code>28101</code></td></tr>
    <tr><td><code>282xx</code></td><td>78</td><td>Charlotte</td><td><code>28201</code></td></tr>
    <tr><td><code>283xx</code></td><td>86</td><td>Fayetteville、Lumberton、Fort Bragg</td><td><code>28301</code></td></tr>
    <tr><td><code>284xx</code></td><td>64</td><td>Wilmington、Shallotte、Ash</td><td><code>28401</code></td></tr>
    <tr><td><code>285xx</code></td><td>71</td><td>New Bern、Kinston、Jacksonville</td><td><code>28501</code></td></tr>
    <tr><td><code>286xx</code></td><td>91</td><td>Hickory、Statesville、North Wilkesboro</td><td><code>28601</code></td></tr>
    <tr><td><code>287xx</code></td><td>86</td><td>Hendersonville、Franklin、Waynesville</td><td><code>28701</code></td></tr>
    <tr><td><code>288xx</code></td><td>11</td><td>Asheville</td><td><code>28801</code></td></tr>
    <tr><td><code>289xx</code></td><td>7</td><td>Andrews、Brasstown、Culberson</td><td><code>28901</code></td></tr>
  </tbody>
</table>
</div>

### 南卡罗来纳州（SC）· 538 个 ZIP · 10 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>290xx</code></td><td>52</td><td>Lexington、Alcolu、Ballentine</td><td><code>29001</code></td></tr>
    <tr><td><code>291xx</code></td><td>55</td><td>Orangeburg、Sumter、West Columbia</td><td><code>29101</code></td></tr>
    <tr><td><code>292xx</code></td><td>34</td><td>Columbia</td><td><code>29201</code></td></tr>
    <tr><td><code>293xx</code></td><td>56</td><td>Spartanburg、Duncan、Gaffney</td><td><code>29301</code></td></tr>
    <tr><td><code>294xx</code></td><td>72</td><td>Charleston、North Charleston、Mount Pleasant</td><td><code>29401</code></td></tr>
    <tr><td><code>295xx</code></td><td>68</td><td>Myrtle Beach、Florence、Conway</td><td><code>29501</code></td></tr>
    <tr><td><code>296xx</code></td><td>89</td><td>Greenville、Anderson、Clemson</td><td><code>29601</code></td></tr>
    <tr><td><code>297xx</code></td><td>31</td><td>Rock Hill、Fort Mill、Lancaster</td><td><code>29702</code></td></tr>
    <tr><td><code>298xx</code></td><td>44</td><td>Aiken、North Augusta、Mc Cormick</td><td><code>29801</code></td></tr>
    <tr><td><code>299xx</code></td><td>37</td><td>Beaufort、Hilton Head Island、Bluffton</td><td><code>29901</code></td></tr>
  </tbody>
</table>
</div>

### 弗吉尼亚州（VA）· 1257 个 ZIP · 28 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>201xx</code></td><td>82</td><td>Manassas、Reston、Dulles</td><td><code>20101</code></td></tr>
    <tr><td><code>220xx</code></td><td>33</td><td>Fairfax、Falls Church、Burke</td><td><code>22002</code></td></tr>
    <tr><td><code>221xx</code></td><td>39</td><td>Springfield、Mc Lean、Vienna</td><td><code>22101</code></td></tr>
    <tr><td><code>222xx</code></td><td>33</td><td>Arlington、Ft Myer</td><td><code>22201</code></td></tr>
    <tr><td><code>223xx</code></td><td>22</td><td>Alexandria</td><td><code>22301</code></td></tr>
    <tr><td><code>224xx</code></td><td>37</td><td>Fredericksburg、Bowling Green、Brooke</td><td><code>22401</code></td></tr>
    <tr><td><code>225xx</code></td><td>43</td><td>Stafford、Ladysmith、Lancaster</td><td><code>22501</code></td></tr>
    <tr><td><code>226xx</code></td><td>34</td><td>Winchester、Strasburg、Middletown</td><td><code>22601</code></td></tr>
    <tr><td><code>227xx</code></td><td>38</td><td>Culpeper、Aroda、Banco</td><td><code>22701</code></td></tr>
    <tr><td><code>228xx</code></td><td>31</td><td>Harrisonburg、Basye、Bergton</td><td><code>22801</code></td></tr>
    <tr><td><code>229xx</code></td><td>51</td><td>Charlottesville、Afton、Arrington</td><td><code>22901</code></td></tr>
    <tr><td><code>230xx</code></td><td>59</td><td>Glen Allen、Achilles、Amelia Court House</td><td><code>23001</code></td></tr>
    <tr><td><code>231xx</code></td><td>63</td><td>Williamsburg、Midlothian、Mechanicsville</td><td><code>23101</code></td></tr>
    <tr><td><code>232xx</code></td><td>54</td><td>Richmond</td><td><code>23218</code></td></tr>
    <tr><td><code>233xx</code></td><td>38</td><td>Chesapeake、Accomac、Assawoman</td><td><code>23301</code></td></tr>
    <tr><td><code>234xx</code></td><td>63</td><td>Virginia Beach、Suffolk、Smithfield</td><td><code>23401</code></td></tr>
    <tr><td><code>235xx</code></td><td>25</td><td>Norfolk</td><td><code>23501</code></td></tr>
    <tr><td><code>236xx</code></td><td>32</td><td>Hampton、Newport News、Yorktown</td><td><code>23601</code></td></tr>
    <tr><td><code>237xx</code></td><td>8</td><td>Portsmouth</td><td><code>23701</code></td></tr>
    <tr><td><code>238xx</code></td><td>59</td><td>Petersburg、Chester、Chesterfield</td><td><code>23801</code></td></tr>
    <tr><td><code>239xx</code></td><td>38</td><td>Farmville、Baskerville、Boydton</td><td><code>23901</code></td></tr>
    <tr><td><code>240xx</code></td><td>80</td><td>Roanoke、Blacksburg、Christiansburg</td><td><code>24001</code></td></tr>
    <tr><td><code>241xx</code></td><td>53</td><td>Martinsville、Salem、Radford</td><td><code>24101</code></td></tr>
    <tr><td><code>242xx</code></td><td>51</td><td>Bristol、Abingdon、Andover</td><td><code>24201</code></td></tr>
    <tr><td><code>243xx</code></td><td>42</td><td>Pulaski、Atkins、Austinville</td><td><code>24301</code></td></tr>
    <tr><td><code>244xx</code></td><td>48</td><td>Staunton、Augusta Springs、Bacova</td><td><code>24401</code></td></tr>
    <tr><td><code>245xx</code></td><td>67</td><td>Lynchburg、Danville、Altavista</td><td><code>24501</code></td></tr>
    <tr><td><code>246xx</code></td><td>34</td><td>Amonate、Bandy、Big Rock</td><td><code>24601</code></td></tr>
  </tbody>
</table>
</div>

### 西弗吉尼亚州（WV）· 930 个 ZIP · 22 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>247xx</code></td><td>19</td><td>Bluefield、Athens、Beeson</td><td><code>24701</code></td></tr>
    <tr><td><code>248xx</code></td><td>72</td><td>Welch、Anawalt、Avondale</td><td><code>24801</code></td></tr>
    <tr><td><code>249xx</code></td><td>43</td><td>Lewisburg、Fairlea、Alderson</td><td><code>24901</code></td></tr>
    <tr><td><code>250xx</code></td><td>57</td><td>Alloy、Alum Creek、Ameagle</td><td><code>25002</code></td></tr>
    <tr><td><code>251xx</code></td><td>56</td><td>Handley、Hansford、Henderson</td><td><code>25102</code></td></tr>
    <tr><td><code>252xx</code></td><td>46</td><td>Tad、Tornado、Turtle Creek</td><td><code>25201</code></td></tr>
    <tr><td><code>253xx</code></td><td>47</td><td>Charleston</td><td><code>25301</code></td></tr>
    <tr><td><code>254xx</code></td><td>27</td><td>Martinsburg、Kearneysville、Bakerton</td><td><code>25401</code></td></tr>
    <tr><td><code>255xx</code></td><td>44</td><td>Alkol、Apple Grove、Ashton</td><td><code>25501</code></td></tr>
    <tr><td><code>256xx</code></td><td>54</td><td>Logan、Accoville、Amherstdale</td><td><code>25601</code></td></tr>
    <tr><td><code>257xx</code></td><td>40</td><td>Huntington</td><td><code>25701</code></td></tr>
    <tr><td><code>258xx</code></td><td>51</td><td>Beckley、Allen Junction、Amigo</td><td><code>25801</code></td></tr>
    <tr><td><code>259xx</code></td><td>49</td><td>Oak Hill、Odd、Pax</td><td><code>25901</code></td></tr>
    <tr><td><code>260xx</code></td><td>24</td><td>Wheeling、Beech Bottom、Benwood</td><td><code>26003</code></td></tr>
    <tr><td><code>261xx</code></td><td>41</td><td>Parkersburg、Mineral Wells、Vienna</td><td><code>26101</code></td></tr>
    <tr><td><code>262xx</code></td><td>54</td><td>Buckhannon、Fenwick、Erbacon</td><td><code>26201</code></td></tr>
    <tr><td><code>263xx</code></td><td>38</td><td>Clarksburg、Alma、Alum Bridge</td><td><code>26301</code></td></tr>
    <tr><td><code>264xx</code></td><td>32</td><td>Meadowbrook、Moatsville、Mountain</td><td><code>26404</code></td></tr>
    <tr><td><code>265xx</code></td><td>52</td><td>Morgantown、Fairmont、Albright</td><td><code>26501</code></td></tr>
    <tr><td><code>266xx</code></td><td>35</td><td>Sutton、Birch River、Cedarville</td><td><code>26601</code></td></tr>
    <tr><td><code>267xx</code></td><td>24</td><td>Augusta、Aurora、Bayard</td><td><code>26704</code></td></tr>
    <tr><td><code>268xx</code></td><td>25</td><td>Baker、Brandywine、Circleville</td><td><code>26801</code></td></tr>
  </tbody>
</table>
</div>

### 亚拉巴马州（AL）· 847 个 ZIP · 19 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>350xx</code></td><td>64</td><td>Bessemer、Cullman、Alexander City</td><td><code>35004</code></td></tr>
    <tr><td><code>351xx</code></td><td>50</td><td>Pell City、Sylacauga、Talladega</td><td><code>35111</code></td></tr>
    <tr><td><code>352xx</code></td><td>74</td><td>Birmingham</td><td><code>35201</code></td></tr>
    <tr><td><code>354xx</code></td><td>46</td><td>Tuscaloosa、Northport、Abernant</td><td><code>35401</code></td></tr>
    <tr><td><code>355xx</code></td><td>44</td><td>Jasper、Addison、Arley</td><td><code>35501</code></td></tr>
    <tr><td><code>356xx</code></td><td>44</td><td>Decatur、Florence、Athens</td><td><code>35601</code></td></tr>
    <tr><td><code>357xx</code></td><td>35</td><td>Madison、Scottsboro、Ardmore</td><td><code>35739</code></td></tr>
    <tr><td><code>358xx</code></td><td>24</td><td>Huntsville</td><td><code>35801</code></td></tr>
    <tr><td><code>359xx</code></td><td>41</td><td>Gadsden、Albertville、Boaz</td><td><code>35901</code></td></tr>
    <tr><td><code>360xx</code></td><td>66</td><td>Prattville、Troy、Eufaula</td><td><code>36003</code></td></tr>
    <tr><td><code>361xx</code></td><td>35</td><td>Montgomery</td><td><code>36101</code></td></tr>
    <tr><td><code>362xx</code></td><td>36</td><td>Anniston、Oxford、Alexandria</td><td><code>36201</code></td></tr>
    <tr><td><code>363xx</code></td><td>39</td><td>Dothan、Enterprise、Ozark</td><td><code>36301</code></td></tr>
    <tr><td><code>364xx</code></td><td>39</td><td>Monroeville、Brewton、Evergreen</td><td><code>36401</code></td></tr>
    <tr><td><code>365xx</code></td><td>69</td><td>Atmore、Spanish Fort、Fairhope</td><td><code>36501</code></td></tr>
    <tr><td><code>366xx</code></td><td>44</td><td>Mobile、Eight Mile</td><td><code>36601</code></td></tr>
    <tr><td><code>367xx</code></td><td>50</td><td>Selma、Alberta、Annemanie</td><td><code>36701</code></td></tr>
    <tr><td><code>368xx</code></td><td>33</td><td>Opelika、Phenix City、Auburn</td><td><code>36801</code></td></tr>
    <tr><td><code>369xx</code></td><td>14</td><td>Bellamy、Butler、Cromwell</td><td><code>36901</code></td></tr>
  </tbody>
</table>
</div>

### 肯塔基州（KY）· 1016 个 ZIP · 28 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>400xx</code></td><td>54</td><td>La Grange、Shelbyville、Bagdad</td><td><code>40003</code></td></tr>
    <tr><td><code>401xx</code></td><td>35</td><td>Radcliff、Battletown、Boston</td><td><code>40104</code></td></tr>
    <tr><td><code>402xx</code></td><td>66</td><td>Louisville</td><td><code>40201</code></td></tr>
    <tr><td><code>403xx</code></td><td>50</td><td>Versailles、Nicholasville、Paris</td><td><code>40310</code></td></tr>
    <tr><td><code>404xx</code></td><td>37</td><td>Berea、Danville、Lancaster</td><td><code>40402</code></td></tr>
    <tr><td><code>405xx</code></td><td>49</td><td>Lexington</td><td><code>40502</code></td></tr>
    <tr><td><code>406xx</code></td><td>9</td><td>Frankfort</td><td><code>40601</code></td></tr>
    <tr><td><code>407xx</code></td><td>20</td><td>London、Corbin、Bush</td><td><code>40701</code></td></tr>
    <tr><td><code>408xx</code></td><td>37</td><td>Ages Brookside、Asher、Baxter</td><td><code>40801</code></td></tr>
    <tr><td><code>409xx</code></td><td>37</td><td>Arjay、Artemus、Barbourville</td><td><code>40902</code></td></tr>
    <tr><td><code>410xx</code></td><td>66</td><td>Covington、Newport、Florence</td><td><code>41001</code></td></tr>
    <tr><td><code>411xx</code></td><td>37</td><td>Ashland、Argillite、Blaine</td><td><code>41101</code></td></tr>
    <tr><td><code>412xx</code></td><td>31</td><td>Adams、Beauty、Boons Camp</td><td><code>41201</code></td></tr>
    <tr><td><code>413xx</code></td><td>29</td><td>Campton、Athol、Bays</td><td><code>41301</code></td></tr>
    <tr><td><code>414xx</code></td><td>16</td><td>Cannel City、Cisco、Crockett</td><td><code>41408</code></td></tr>
    <tr><td><code>415xx</code></td><td>45</td><td>Pikeville、South Williamson、Ashcamp</td><td><code>41501</code></td></tr>
    <tr><td><code>416xx</code></td><td>34</td><td>Allen、Auxier、Banner</td><td><code>41601</code></td></tr>
    <tr><td><code>417xx</code></td><td>38</td><td>Hazard、Ary、Avawam</td><td><code>41701</code></td></tr>
    <tr><td><code>418xx</code></td><td>33</td><td>Blackey、Cromona、Deane</td><td><code>41804</code></td></tr>
    <tr><td><code>419xx</code></td><td>6</td><td>Migrate</td><td><code>41901</code></td></tr>
    <tr><td><code>420xx</code></td><td>54</td><td>Paducah、Almo、Arlington</td><td><code>42001</code></td></tr>
    <tr><td><code>421xx</code></td><td>34</td><td>Bowling Green、Franklin、Glasgow</td><td><code>42101</code></td></tr>
    <tr><td><code>422xx</code></td><td>45</td><td>Hopkinsville、Aberdeen、Adairville</td><td><code>42201</code></td></tr>
    <tr><td><code>423xx</code></td><td>47</td><td>Owensboro、Beaver Dam、Beech Creek</td><td><code>42301</code></td></tr>
    <tr><td><code>424xx</code></td><td>33</td><td>Henderson、Baskett、Blackford</td><td><code>42402</code></td></tr>
    <tr><td><code>425xx</code></td><td>17</td><td>Somerset、Bethelridge、Bronston</td><td><code>42501</code></td></tr>
    <tr><td><code>426xx</code></td><td>13</td><td>Albany、Alpha、Jamestown</td><td><code>42602</code></td></tr>
    <tr><td><code>427xx</code></td><td>44</td><td>Elizabethtown、Campbellsville、Leitchfield</td><td><code>42701</code></td></tr>
  </tbody>
</table>
</div>

### 密西西比州（MS）· 538 个 ZIP · 12 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>386xx</code></td><td>64</td><td>Holly Springs、Southaven、Walls</td><td><code>38601</code></td></tr>
    <tr><td><code>387xx</code></td><td>48</td><td>Greenville、Cleveland、Alligator</td><td><code>38701</code></td></tr>
    <tr><td><code>388xx</code></td><td>51</td><td>Tupelo、Corinth、Algoma</td><td><code>38801</code></td></tr>
    <tr><td><code>389xx</code></td><td>46</td><td>Grenada、Greenwood、Avalon</td><td><code>38901</code></td></tr>
    <tr><td><code>390xx</code></td><td>44</td><td>Brandon、Clinton、Belzoni</td><td><code>39038</code></td></tr>
    <tr><td><code>391xx</code></td><td>58</td><td>Vicksburg、Natchez、Madison</td><td><code>39107</code></td></tr>
    <tr><td><code>392xx</code></td><td>33</td><td>Jackson、Pearl、Richland</td><td><code>39201</code></td></tr>
    <tr><td><code>393xx</code></td><td>43</td><td>Meridian、Bailey、Buckatunna</td><td><code>39301</code></td></tr>
    <tr><td><code>394xx</code></td><td>45</td><td>Hattiesburg、Laurel、Bassfield</td><td><code>39401</code></td></tr>
    <tr><td><code>395xx</code></td><td>41</td><td>Gulfport、Biloxi、Pascagoula</td><td><code>39501</code></td></tr>
    <tr><td><code>396xx</code></td><td>30</td><td>Brookhaven、Mccomb、Bogue Chitto</td><td><code>39601</code></td></tr>
    <tr><td><code>397xx</code></td><td>35</td><td>Columbus、Starkville、Aberdeen</td><td><code>39701</code></td></tr>
  </tbody>
</table>
</div>

### 田纳西州（TN）· 805 个 ZIP · 16 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>370xx</code></td><td>77</td><td>Clarksville、Franklin、Lebanon</td><td><code>37010</code></td></tr>
    <tr><td><code>371xx</code></td><td>59</td><td>Murfreesboro、Shelbyville、Mc Minnville</td><td><code>37101</code></td></tr>
    <tr><td><code>372xx</code></td><td>45</td><td>Nashville</td><td><code>37201</code></td></tr>
    <tr><td><code>373xx</code></td><td>89</td><td>Cleveland、Athens、Manchester</td><td><code>37301</code></td></tr>
    <tr><td><code>374xx</code></td><td>20</td><td>Chattanooga</td><td><code>37401</code></td></tr>
    <tr><td><code>375xx</code></td><td>1</td><td>Memphis</td><td><code>37501</code></td></tr>
    <tr><td><code>376xx</code></td><td>42</td><td>Johnson City、Kingsport、Bristol</td><td><code>37601</code></td></tr>
    <tr><td><code>377xx</code></td><td>53</td><td>Greeneville、Clinton、Lenoir City</td><td><code>37701</code></td></tr>
    <tr><td><code>378xx</code></td><td>68</td><td>Maryville、Morristown、Sevierville</td><td><code>37801</code></td></tr>
    <tr><td><code>379xx</code></td><td>31</td><td>Knoxville</td><td><code>37901</code></td></tr>
    <tr><td><code>380xx</code></td><td>62</td><td>Millington、Cordova、Bolivar</td><td><code>38001</code></td></tr>
    <tr><td><code>381xx</code></td><td>70</td><td>Memphis、Germantown</td><td><code>38101</code></td></tr>
    <tr><td><code>382xx</code></td><td>32</td><td>Martin、Union City、Mc Kenzie</td><td><code>38201</code></td></tr>
    <tr><td><code>383xx</code></td><td>72</td><td>Jackson、Adamsville、Bath Springs</td><td><code>38301</code></td></tr>
    <tr><td><code>384xx</code></td><td>35</td><td>Columbia、Clifton、Ardmore</td><td><code>38401</code></td></tr>
    <tr><td><code>385xx</code></td><td>49</td><td>Cookeville、Crossville、Allardt</td><td><code>38501</code></td></tr>
  </tbody>
</table>
</div>

### 阿肯色州（AR）· 720 个 ZIP · 14 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>716xx</code></td><td>42</td><td>Pine Bluff、Monticello、White Hall</td><td><code>71601</code></td></tr>
    <tr><td><code>717xx</code></td><td>36</td><td>Camden、El Dorado、Hampton</td><td><code>71701</code></td></tr>
    <tr><td><code>718xx</code></td><td>39</td><td>Hope、Alleene、Ashdown</td><td><code>71801</code></td></tr>
    <tr><td><code>719xx</code></td><td>46</td><td>Hot Springs National Park、Arkadelphia、Hot Springs Village</td><td><code>71901</code></td></tr>
    <tr><td><code>720xx</code></td><td>81</td><td>Conway、Benton、Bryant</td><td><code>72001</code></td></tr>
    <tr><td><code>721xx</code></td><td>69</td><td>North Little Rock、Searcy、Mc Crory</td><td><code>72101</code></td></tr>
    <tr><td><code>722xx</code></td><td>24</td><td>Little Rock</td><td><code>72201</code></td></tr>
    <tr><td><code>723xx</code></td><td>68</td><td>West Memphis、Blytheville、Forrest City</td><td><code>72301</code></td></tr>
    <tr><td><code>724xx</code></td><td>66</td><td>Jonesboro、Paragould、Alicia</td><td><code>72401</code></td></tr>
    <tr><td><code>725xx</code></td><td>61</td><td>Batesville、Cherokee Village、Heber Springs</td><td><code>72501</code></td></tr>
    <tr><td><code>726xx</code></td><td>55</td><td>Harrison、Eureka Springs、Mountain Home</td><td><code>72601</code></td></tr>
    <tr><td><code>727xx</code></td><td>51</td><td>Fayetteville、Springdale、Rogers</td><td><code>72701</code></td></tr>
    <tr><td><code>728xx</code></td><td>38</td><td>Russellville、Alix、Altus</td><td><code>72801</code></td></tr>
    <tr><td><code>729xx</code></td><td>44</td><td>Fort Smith、Van Buren、Alma</td><td><code>72901</code></td></tr>
  </tbody>
</table>
</div>

### 路易斯安那州（LA）· 731 个 ZIP · 13 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>700xx</code></td><td>65</td><td>Metairie、Kenner、Gretna</td><td><code>70001</code></td></tr>
    <tr><td><code>701xx</code></td><td>63</td><td>New Orleans</td><td><code>70112</code></td></tr>
    <tr><td><code>703xx</code></td><td>39</td><td>Houma、Thibodaux、Morgan City</td><td><code>70301</code></td></tr>
    <tr><td><code>704xx</code></td><td>47</td><td>Slidell、Hammond、Covington</td><td><code>70401</code></td></tr>
    <tr><td><code>705xx</code></td><td>75</td><td>Lafayette、New Iberia、Abbeville</td><td><code>70501</code></td></tr>
    <tr><td><code>706xx</code></td><td>45</td><td>Lake Charles、Sulphur、Bell City</td><td><code>70601</code></td></tr>
    <tr><td><code>707xx</code></td><td>72</td><td>Denham Springs、Baker、Gonzales</td><td><code>70704</code></td></tr>
    <tr><td><code>708xx</code></td><td>41</td><td>Baton Rouge</td><td><code>70801</code></td></tr>
    <tr><td><code>710xx</code></td><td>58</td><td>Minden、Arcadia、Ashland</td><td><code>71001</code></td></tr>
    <tr><td><code>711xx</code></td><td>40</td><td>Shreveport、Bossier City、Barksdale Afb</td><td><code>71101</code></td></tr>
    <tr><td><code>712xx</code></td><td>63</td><td>Monroe、Ruston、West Monroe</td><td><code>71201</code></td></tr>
    <tr><td><code>713xx</code></td><td>53</td><td>Alexandria、Pineville、Acme</td><td><code>71301</code></td></tr>
    <tr><td><code>714xx</code></td><td>70</td><td>Leesville、Natchitoches、Aimwell</td><td><code>71401</code></td></tr>
  </tbody>
</table>
</div>

### 俄克拉何马州（OK）· 778 个 ZIP · 17 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>730xx</code></td><td>88</td><td>Norman、Edmond、Chickasha</td><td><code>73001</code></td></tr>
    <tr><td><code>731xx</code></td><td>81</td><td>Oklahoma City</td><td><code>73101</code></td></tr>
    <tr><td><code>734xx</code></td><td>36</td><td>Ardmore、Countyline、Burneyville</td><td><code>73401</code></td></tr>
    <tr><td><code>735xx</code></td><td>56</td><td>Lawton、Duncan、Altus</td><td><code>73501</code></td></tr>
    <tr><td><code>736xx</code></td><td>34</td><td>Elk City、Clinton、Arapaho</td><td><code>73601</code></td></tr>
    <tr><td><code>737xx</code></td><td>51</td><td>Enid、Aline、Alva</td><td><code>73701</code></td></tr>
    <tr><td><code>738xx</code></td><td>21</td><td>Woodward、Arnett、Buffalo</td><td><code>73801</code></td></tr>
    <tr><td><code>739xx</code></td><td>15</td><td>Adams、Balko、Beaver</td><td><code>73901</code></td></tr>
    <tr><td><code>740xx</code></td><td>75</td><td>Stillwater、Bartlesville、Broken Arrow</td><td><code>74001</code></td></tr>
    <tr><td><code>741xx</code></td><td>56</td><td>Tulsa</td><td><code>74101</code></td></tr>
    <tr><td><code>743xx</code></td><td>34</td><td>Grove、Miami、Pryor</td><td><code>74301</code></td></tr>
    <tr><td><code>744xx</code></td><td>49</td><td>Muskogee、Tahlequah、Wagoner</td><td><code>74401</code></td></tr>
    <tr><td><code>745xx</code></td><td>44</td><td>Mcalester、Atoka、Albion</td><td><code>74501</code></td></tr>
    <tr><td><code>746xx</code></td><td>20</td><td>Ponca City、Billings、Blackwell</td><td><code>74601</code></td></tr>
    <tr><td><code>747xx</code></td><td>36</td><td>Durant、Achille、Albany</td><td><code>74701</code></td></tr>
    <tr><td><code>748xx</code></td><td>50</td><td>Shawnee、Seminole、Ada</td><td><code>74801</code></td></tr>
    <tr><td><code>749xx</code></td><td>32</td><td>Arkoma、Pocola、Bokoshe</td><td><code>74901</code></td></tr>
  </tbody>
</table>
</div>

### 得克萨斯州（TX）· 2682 个 ZIP · 51 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>733xx</code></td><td>2</td><td>Austin</td><td><code>73301</code></td></tr>
    <tr><td><code>750xx</code></td><td>81</td><td>Irving、Plano、Garland</td><td><code>75001</code></td></tr>
    <tr><td><code>751xx</code></td><td>61</td><td>Mesquite、Corsicana、Duncanville</td><td><code>75101</code></td></tr>
    <tr><td><code>752xx</code></td><td>71</td><td>Dallas</td><td><code>75201</code></td></tr>
    <tr><td><code>753xx</code></td><td>48</td><td>Dallas</td><td><code>75301</code></td></tr>
    <tr><td><code>754xx</code></td><td>84</td><td>Greenville、Paris、Commerce</td><td><code>75401</code></td></tr>
    <tr><td><code>755xx</code></td><td>28</td><td>Texarkana、Annona、Atlanta</td><td><code>75501</code></td></tr>
    <tr><td><code>756xx</code></td><td>57</td><td>Longview、Henderson、Marshall</td><td><code>75601</code></td></tr>
    <tr><td><code>757xx</code></td><td>46</td><td>Tyler、Athens、Arp</td><td><code>75701</code></td></tr>
    <tr><td><code>758xx</code></td><td>33</td><td>Palestine、Tennessee Colony、Buffalo</td><td><code>75801</code></td></tr>
    <tr><td><code>759xx</code></td><td>51</td><td>Lufkin、Nacogdoches、Woodville</td><td><code>75901</code></td></tr>
    <tr><td><code>760xx</code></td><td>71</td><td>Arlington、Weatherford、Bedford</td><td><code>76001</code></td></tr>
    <tr><td><code>761xx</code></td><td>59</td><td>Fort Worth、North Richland Hills、Haltom City</td><td><code>76101</code></td></tr>
    <tr><td><code>762xx</code></td><td>47</td><td>Denton、Gainesville、Keller</td><td><code>76201</code></td></tr>
    <tr><td><code>763xx</code></td><td>32</td><td>Wichita Falls、Vernon、Sheppard Afb</td><td><code>76301</code></td></tr>
    <tr><td><code>764xx</code></td><td>53</td><td>Stephenville、Breckenridge、Bridgeport</td><td><code>76401</code></td></tr>
    <tr><td><code>765xx</code></td><td>60</td><td>Killeen、Temple、Gatesville</td><td><code>76501</code></td></tr>
    <tr><td><code>766xx</code></td><td>60</td><td>Abbott、Aquilla、Avalon</td><td><code>76621</code></td></tr>
    <tr><td><code>767xx</code></td><td>18</td><td>Waco、Woodway</td><td><code>76701</code></td></tr>
    <tr><td><code>768xx</code></td><td>54</td><td>Brownwood、Early、Art</td><td><code>76801</code></td></tr>
    <tr><td><code>769xx</code></td><td>27</td><td>San Angelo、Goodfellow Afb、Barnhart</td><td><code>76901</code></td></tr>
    <tr><td><code>770xx</code></td><td>99</td><td>Houston</td><td><code>77001</code></td></tr>
    <tr><td><code>772xx</code></td><td>82</td><td>Houston</td><td><code>77201</code></td></tr>
    <tr><td><code>773xx</code></td><td>73</td><td>Spring、Conroe、Huntsville</td><td><code>77301</code></td></tr>
    <tr><td><code>774xx</code></td><td>82</td><td>Katy、Sugar Land、Cypress</td><td><code>77401</code></td></tr>
    <tr><td><code>775xx</code></td><td>70</td><td>Pasadena、Galveston、Baytown</td><td><code>77501</code></td></tr>
    <tr><td><code>776xx</code></td><td>36</td><td>Port Arthur、Orange、Vidor</td><td><code>77611</code></td></tr>
    <tr><td><code>777xx</code></td><td>14</td><td>Beaumont、Voth</td><td><code>77701</code></td></tr>
    <tr><td><code>778xx</code></td><td>49</td><td>Bryan、College Station、Brenham</td><td><code>77801</code></td></tr>
    <tr><td><code>779xx</code></td><td>40</td><td>Victoria、Austwell、Bloomington</td><td><code>77901</code></td></tr>
    <tr><td><code>780xx</code></td><td>61</td><td>Laredo、Boerne、Kerrville</td><td><code>78001</code></td></tr>
    <tr><td><code>781xx</code></td><td>46</td><td>New Braunfels、Beeville、Universal City</td><td><code>78101</code></td></tr>
    <tr><td><code>782xx</code></td><td>89</td><td>San Antonio</td><td><code>78201</code></td></tr>
    <tr><td><code>783xx</code></td><td>49</td><td>Alice、Aransas Pass、Kingsville</td><td><code>78330</code></td></tr>
    <tr><td><code>784xx</code></td><td>39</td><td>Corpus Christi</td><td><code>78401</code></td></tr>
    <tr><td><code>785xx</code></td><td>65</td><td>Mcallen、Brownsville、Harlingen</td><td><code>78501</code></td></tr>
    <tr><td><code>786xx</code></td><td>75</td><td>Round Rock、Georgetown、Leander</td><td><code>78602</code></td></tr>
    <tr><td><code>787xx</code></td><td>78</td><td>Austin</td><td><code>78701</code></td></tr>
    <tr><td><code>788xx</code></td><td>36</td><td>Del Rio、Uvalde、Eagle Pass</td><td><code>78801</code></td></tr>
    <tr><td><code>789xx</code></td><td>28</td><td>Round Top、Bleiblerville、Carmine</td><td><code>78931</code></td></tr>
    <tr><td><code>790xx</code></td><td>74</td><td>Borger、Canyon、Pampa</td><td><code>79001</code></td></tr>
    <tr><td><code>791xx</code></td><td>41</td><td>Amarillo</td><td><code>79101</code></td></tr>
    <tr><td><code>792xx</code></td><td>36</td><td>Childress、Afton、Aiken</td><td><code>79201</code></td></tr>
    <tr><td><code>793xx</code></td><td>49</td><td>Levelland、Abernathy、Amherst</td><td><code>79311</code></td></tr>
    <tr><td><code>794xx</code></td><td>27</td><td>Lubbock</td><td><code>79401</code></td></tr>
    <tr><td><code>795xx</code></td><td>49</td><td>Rule、Snyder、Anson</td><td><code>79501</code></td></tr>
    <tr><td><code>796xx</code></td><td>11</td><td>Abilene、Dyess Afb</td><td><code>79601</code></td></tr>
    <tr><td><code>797xx</code></td><td>61</td><td>Midland、Odessa、Big Spring</td><td><code>79701</code></td></tr>
    <tr><td><code>798xx</code></td><td>23</td><td>Alpine、Anthony、Big Bend National Park</td><td><code>79821</code></td></tr>
    <tr><td><code>799xx</code></td><td>80</td><td>El Paso</td><td><code>79901</code></td></tr>
    <tr><td><code>885xx</code></td><td>77</td><td>El Paso</td><td><code>88510</code></td></tr>
  </tbody>
</table>
</div>

### 亚利桑那州（AZ）· 515 个 ZIP · 11 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>850xx</code></td><td>79</td><td>Phoenix、New River</td><td><code>85001</code></td></tr>
    <tr><td><code>852xx</code></td><td>85</td><td>Mesa、Scottsdale、Tempe</td><td><code>85201</code></td></tr>
    <tr><td><code>853xx</code></td><td>78</td><td>Glendale、Peoria、Yuma</td><td><code>85301</code></td></tr>
    <tr><td><code>855xx</code></td><td>24</td><td>Globe、Payson、Safford</td><td><code>85501</code></td></tr>
    <tr><td><code>856xx</code></td><td>52</td><td>Sierra Vista、Douglas、Nogales</td><td><code>85601</code></td></tr>
    <tr><td><code>857xx</code></td><td>53</td><td>Tucson、Catalina</td><td><code>85701</code></td></tr>
    <tr><td><code>859xx</code></td><td>26</td><td>Show Low、Cibecue、White Mountain Lake</td><td><code>85901</code></td></tr>
    <tr><td><code>860xx</code></td><td>36</td><td>Flagstaff、Bellemont、Gray Mountain</td><td><code>86001</code></td></tr>
    <tr><td><code>863xx</code></td><td>32</td><td>Prescott、Sedona、Prescott Valley</td><td><code>86301</code></td></tr>
    <tr><td><code>864xx</code></td><td>29</td><td>Lake Havasu City、Bullhead City、Kingman</td><td><code>86401</code></td></tr>
    <tr><td><code>865xx</code></td><td>21</td><td>Chambers、Chinle、Fort Defiance</td><td><code>86502</code></td></tr>
  </tbody>
</table>
</div>

### 科罗拉多州（CO）· 662 个 ZIP · 17 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>800xx</code></td><td>40</td><td>Aurora、Arvada、Westminster</td><td><code>80001</code></td></tr>
    <tr><td><code>801xx</code></td><td>42</td><td>Littleton、Englewood、Parker</td><td><code>80101</code></td></tr>
    <tr><td><code>802xx</code></td><td>75</td><td>Denver</td><td><code>80201</code></td></tr>
    <tr><td><code>803xx</code></td><td>16</td><td>Boulder</td><td><code>80301</code></td></tr>
    <tr><td><code>804xx</code></td><td>63</td><td>Golden、Steamboat Springs、Evergreen</td><td><code>80401</code></td></tr>
    <tr><td><code>805xx</code></td><td>42</td><td>Fort Collins、Longmont、Loveland</td><td><code>80501</code></td></tr>
    <tr><td><code>806xx</code></td><td>32</td><td>Greeley、Brighton、Ault</td><td><code>80601</code></td></tr>
    <tr><td><code>807xx</code></td><td>33</td><td>Fort Morgan、Log Lane Village、Akron</td><td><code>80701</code></td></tr>
    <tr><td><code>808xx</code></td><td>41</td><td>Limon、U S A F Academy、Woodland Park</td><td><code>80801</code></td></tr>
    <tr><td><code>809xx</code></td><td>49</td><td>Colorado Springs</td><td><code>80901</code></td></tr>
    <tr><td><code>810xx</code></td><td>65</td><td>Pueblo、Crowley、Walsenburg</td><td><code>81001</code></td></tr>
    <tr><td><code>811xx</code></td><td>35</td><td>Alamosa、Pagosa Springs、Antonito</td><td><code>81101</code></td></tr>
    <tr><td><code>812xx</code></td><td>34</td><td>Canon City、Gunnison、Crested Butte</td><td><code>81201</code></td></tr>
    <tr><td><code>813xx</code></td><td>17</td><td>Durango、Cahone、Cortez</td><td><code>81301</code></td></tr>
    <tr><td><code>814xx</code></td><td>26</td><td>Montrose、Austin、Bedrock</td><td><code>81401</code></td></tr>
    <tr><td><code>815xx</code></td><td>14</td><td>Grand Junction、Clifton、Fruita</td><td><code>81501</code></td></tr>
    <tr><td><code>816xx</code></td><td>38</td><td>Glenwood Springs、Dinosaur、Aspen</td><td><code>81601</code></td></tr>
  </tbody>
</table>
</div>

### 爱达荷州（ID）· 332 个 ZIP · 7 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>832xx</code></td><td>57</td><td>Pocatello、Fort Hall、Aberdeen</td><td><code>83201</code></td></tr>
    <tr><td><code>833xx</code></td><td>39</td><td>Twin Falls、Sun Valley、Rogerson</td><td><code>83301</code></td></tr>
    <tr><td><code>834xx</code></td><td>46</td><td>Idaho Falls、Rexburg、Ashton</td><td><code>83401</code></td></tr>
    <tr><td><code>835xx</code></td><td>29</td><td>Lewiston、Ahsahka、Cottonwood</td><td><code>83501</code></td></tr>
    <tr><td><code>836xx</code></td><td>58</td><td>Nampa、Caldwell、Meridian</td><td><code>83601</code></td></tr>
    <tr><td><code>837xx</code></td><td>37</td><td>Boise、Garden City</td><td><code>83701</code></td></tr>
    <tr><td><code>838xx</code></td><td>66</td><td>Coeur D Alene、Moscow、Post Falls</td><td><code>83801</code></td></tr>
  </tbody>
</table>
</div>

### 蒙大拿州（MT）· 411 个 ZIP · 10 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>590xx</code></td><td>75</td><td>Ashland、Roundup、Absarokee</td><td><code>59001</code></td></tr>
    <tr><td><code>591xx</code></td><td>14</td><td>Billings</td><td><code>59101</code></td></tr>
    <tr><td><code>592xx</code></td><td>42</td><td>Wolf Point、Antelope、Bainville</td><td><code>59201</code></td></tr>
    <tr><td><code>593xx</code></td><td>32</td><td>Miles City、Alzada、Angela</td><td><code>59301</code></td></tr>
    <tr><td><code>594xx</code></td><td>66</td><td>Great Falls、Malmstrom A F B、Augusta</td><td><code>59401</code></td></tr>
    <tr><td><code>595xx</code></td><td>23</td><td>Havre、Big Sandy、Box Elder</td><td><code>59501</code></td></tr>
    <tr><td><code>596xx</code></td><td>24</td><td>Helena、Basin、Boulder</td><td><code>59601</code></td></tr>
    <tr><td><code>597xx</code></td><td>50</td><td>Bozeman、Butte、Alder</td><td><code>59701</code></td></tr>
    <tr><td><code>598xx</code></td><td>54</td><td>Missoula、Alberton、Arlee</td><td><code>59801</code></td></tr>
    <tr><td><code>599xx</code></td><td>31</td><td>Kalispell、Big Arm、Bigfork</td><td><code>59901</code></td></tr>
  </tbody>
</table>
</div>

### 新墨西哥州（NM）· 427 个 ZIP · 14 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>870xx</code></td><td>59</td><td>Algodones、Belen、Bernalillo</td><td><code>87001</code></td></tr>
    <tr><td><code>871xx</code></td><td>45</td><td>Albuquerque、Rio Rancho、Kirtland Afb</td><td><code>87101</code></td></tr>
    <tr><td><code>872xx</code></td><td>1</td><td>Albuquerque</td><td><code>87201</code></td></tr>
    <tr><td><code>873xx</code></td><td>24</td><td>Gallup、Brimhall、Church Rock</td><td><code>87301</code></td></tr>
    <tr><td><code>874xx</code></td><td>15</td><td>Farmington、Aztec、Blanco</td><td><code>87401</code></td></tr>
    <tr><td><code>875xx</code></td><td>71</td><td>Santa Fe、Espanola、Los Alamos</td><td><code>87500</code></td></tr>
    <tr><td><code>877xx</code></td><td>30</td><td>Las Vegas、Angel Fire、Anton Chico</td><td><code>87701</code></td></tr>
    <tr><td><code>878xx</code></td><td>12</td><td>Socorro、Aragon、Datil</td><td><code>87801</code></td></tr>
    <tr><td><code>879xx</code></td><td>12</td><td>Truth Or Consequences、Arrey、Caballo</td><td><code>87901</code></td></tr>
    <tr><td><code>880xx</code></td><td>50</td><td>Las Cruces、Deming、Silver City</td><td><code>88001</code></td></tr>
    <tr><td><code>881xx</code></td><td>23</td><td>Clovis、Cannon Afb、Broadview</td><td><code>88101</code></td></tr>
    <tr><td><code>882xx</code></td><td>28</td><td>Hobbs、Roswell、Artesia</td><td><code>88201</code></td></tr>
    <tr><td><code>883xx</code></td><td>33</td><td>Alamogordo、Ruidoso、Carrizozo</td><td><code>88301</code></td></tr>
    <tr><td><code>884xx</code></td><td>24</td><td>Tucumcari、Amistad、Bard</td><td><code>88401</code></td></tr>
  </tbody>
</table>
</div>

### 内华达州（NV）· 227 个 ZIP · 8 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>889xx</code></td><td>2</td><td>The Lakes</td><td><code>88901</code></td></tr>
    <tr><td><code>890xx</code></td><td>52</td><td>Henderson、North Las Vegas、Pahrump</td><td><code>89001</code></td></tr>
    <tr><td><code>891xx</code></td><td>66</td><td>Las Vegas、The Lakes、Nellis Afb</td><td><code>89101</code></td></tr>
    <tr><td><code>893xx</code></td><td>9</td><td>Ely、Austin、Baker</td><td><code>89301</code></td></tr>
    <tr><td><code>894xx</code></td><td>48</td><td>Sparks、Fallon、Incline Village</td><td><code>89402</code></td></tr>
    <tr><td><code>895xx</code></td><td>20</td><td>Reno</td><td><code>89501</code></td></tr>
    <tr><td><code>897xx</code></td><td>11</td><td>Carson City、Washoe Valley</td><td><code>89701</code></td></tr>
    <tr><td><code>898xx</code></td><td>19</td><td>Elko、Spring Creek、Battle Mountain</td><td><code>89801</code></td></tr>
  </tbody>
</table>
</div>

### 犹他州（UT）· 352 个 ZIP · 8 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>840xx</code></td><td>89</td><td>Sandy、Orem、Clearfield</td><td><code>84001</code></td></tr>
    <tr><td><code>841xx</code></td><td>62</td><td>Salt Lake City</td><td><code>84101</code></td></tr>
    <tr><td><code>842xx</code></td><td>2</td><td>Ogden</td><td><code>84201</code></td></tr>
    <tr><td><code>843xx</code></td><td>40</td><td>Logan、Bear River City、Brigham City</td><td><code>84301</code></td></tr>
    <tr><td><code>844xx</code></td><td>11</td><td>Ogden</td><td><code>84401</code></td></tr>
    <tr><td><code>845xx</code></td><td>28</td><td>Price、Aneth、Blanding</td><td><code>84501</code></td></tr>
    <tr><td><code>846xx</code></td><td>48</td><td>Provo、Aurora、Axtell</td><td><code>84601</code></td></tr>
    <tr><td><code>847xx</code></td><td>72</td><td>Saint George、Cedar City、Richfield</td><td><code>84701</code></td></tr>
  </tbody>
</table>
</div>

### 怀俄明州（WY）· 197 个 ZIP · 12 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>820xx</code></td><td>28</td><td>Cheyenne、Laramie、Fe Warren Afb</td><td><code>82001</code></td></tr>
    <tr><td><code>821xx</code></td><td>1</td><td>Yellowstone National Park</td><td><code>82190</code></td></tr>
    <tr><td><code>822xx</code></td><td>20</td><td>Wheatland、Chugwater、Fort Laramie</td><td><code>82201</code></td></tr>
    <tr><td><code>823xx</code></td><td>14</td><td>Rawlins、Jeffrey City、Baggs</td><td><code>82301</code></td></tr>
    <tr><td><code>824xx</code></td><td>23</td><td>Worland、Basin、Burlington</td><td><code>82401</code></td></tr>
    <tr><td><code>825xx</code></td><td>10</td><td>Riverton、Arapahoe、Crowheart</td><td><code>82501</code></td></tr>
    <tr><td><code>826xx</code></td><td>22</td><td>Casper、Shirley Basin、Alcova</td><td><code>82601</code></td></tr>
    <tr><td><code>827xx</code></td><td>19</td><td>Gillette、Newcastle、Aladdin</td><td><code>82701</code></td></tr>
    <tr><td><code>828xx</code></td><td>14</td><td>Sheridan、Arvada、Banner</td><td><code>82801</code></td></tr>
    <tr><td><code>829xx</code></td><td>21</td><td>Rock Springs、Evanston、Bondurant</td><td><code>82901</code></td></tr>
    <tr><td><code>830xx</code></td><td>7</td><td>Jackson、Kelly、Moose</td><td><code>83001</code></td></tr>
    <tr><td><code>831xx</code></td><td>18</td><td>Kemmerer、Afton、Auburn</td><td><code>83101</code></td></tr>
  </tbody>
</table>
</div>

### 阿拉斯加州（AK）· 269 个 ZIP · 5 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>995xx</code></td><td>68</td><td>Anchorage、Fort Richardson、Elmendorf Afb</td><td><code>99501</code></td></tr>
    <tr><td><code>996xx</code></td><td>87</td><td>Kodiak、Wasilla、Holy Cross</td><td><code>99602</code></td></tr>
    <tr><td><code>997xx</code></td><td>82</td><td>Fairbanks、Eielson Afb、Fort Wainwright</td><td><code>99701</code></td></tr>
    <tr><td><code>998xx</code></td><td>19</td><td>Juneau、Angoon、Auke Bay</td><td><code>99801</code></td></tr>
    <tr><td><code>999xx</code></td><td>13</td><td>Ketchikan、Meyers Chuck、Coffman Cove</td><td><code>99901</code></td></tr>
  </tbody>
</table>
</div>

### 加利福尼亚州（CA）· 2678 个 ZIP · 60 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>900xx</code></td><td>95</td><td>Los Angeles、West Hollywood</td><td><code>90001</code></td></tr>
    <tr><td><code>901xx</code></td><td>5</td><td>Los Angeles</td><td><code>90101</code></td></tr>
    <tr><td><code>902xx</code></td><td>50</td><td>Beverly Hills、Compton、Culver City</td><td><code>90201</code></td></tr>
    <tr><td><code>903xx</code></td><td>15</td><td>Inglewood</td><td><code>90301</code></td></tr>
    <tr><td><code>904xx</code></td><td>11</td><td>Santa Monica</td><td><code>90401</code></td></tr>
    <tr><td><code>905xx</code></td><td>10</td><td>Torrance</td><td><code>90501</code></td></tr>
    <tr><td><code>906xx</code></td><td>35</td><td>Whittier、Buena Park、Norwalk</td><td><code>90601</code></td></tr>
    <tr><td><code>907xx</code></td><td>30</td><td>Lakewood、San Pedro、Carson</td><td><code>90701</code></td></tr>
    <tr><td><code>908xx</code></td><td>29</td><td>Long Beach</td><td><code>90801</code></td></tr>
    <tr><td><code>910xx</code></td><td>26</td><td>Arcadia、Altadena、Duarte</td><td><code>91001</code></td></tr>
    <tr><td><code>911xx</code></td><td>31</td><td>Pasadena、San Marino</td><td><code>91101</code></td></tr>
    <tr><td><code>912xx</code></td><td>16</td><td>Glendale、La Crescenta</td><td><code>91201</code></td></tr>
    <tr><td><code>913xx</code></td><td>74</td><td>Northridge、Santa Clarita、Woodland Hills</td><td><code>91301</code></td></tr>
    <tr><td><code>914xx</code></td><td>23</td><td>Van Nuys、Sherman Oaks、Encino</td><td><code>91401</code></td></tr>
    <tr><td><code>915xx</code></td><td>13</td><td>Burbank</td><td><code>91501</code></td></tr>
    <tr><td><code>916xx</code></td><td>17</td><td>North Hollywood、Studio City、Valley Village</td><td><code>91601</code></td></tr>
    <tr><td><code>917xx</code></td><td>68</td><td>Pomona、Rancho Cucamonga、Ontario</td><td><code>91701</code></td></tr>
    <tr><td><code>918xx</code></td><td>7</td><td>Alhambra</td><td><code>91801</code></td></tr>
    <tr><td><code>919xx</code></td><td>40</td><td>Chula Vista、La Mesa、Spring Valley</td><td><code>91901</code></td></tr>
    <tr><td><code>920xx</code></td><td>62</td><td>Escondido、Oceanside、El Cajon</td><td><code>92003</code></td></tr>
    <tr><td><code>921xx</code></td><td>85</td><td>San Diego、Coronado、San Ysidro</td><td><code>92101</code></td></tr>
    <tr><td><code>922xx</code></td><td>58</td><td>Palm Desert、Palm Springs、Indio</td><td><code>92201</code></td></tr>
    <tr><td><code>923xx</code></td><td>72</td><td>Fontana、Loma Linda、Redlands</td><td><code>92301</code></td></tr>
    <tr><td><code>924xx</code></td><td>19</td><td>San Bernardino</td><td><code>92401</code></td></tr>
    <tr><td><code>925xx</code></td><td>59</td><td>Riverside、Moreno Valley、Temecula</td><td><code>92501</code></td></tr>
    <tr><td><code>926xx</code></td><td>61</td><td>Irvine、Huntington Beach、Newport Beach</td><td><code>92602</code></td></tr>
    <tr><td><code>927xx</code></td><td>18</td><td>Santa Ana、Tustin、Fountain Valley</td><td><code>92701</code></td></tr>
    <tr><td><code>928xx</code></td><td>61</td><td>Anaheim、Orange、Fullerton</td><td><code>92801</code></td></tr>
    <tr><td><code>930xx</code></td><td>42</td><td>Ventura、Oxnard、Simi Valley</td><td><code>93001</code></td></tr>
    <tr><td><code>931xx</code></td><td>21</td><td>Santa Barbara、Goleta</td><td><code>93101</code></td></tr>
    <tr><td><code>932xx</code></td><td>71</td><td>Visalia、Delano、Frazier Park</td><td><code>93201</code></td></tr>
    <tr><td><code>933xx</code></td><td>23</td><td>Bakersfield</td><td><code>93301</code></td></tr>
    <tr><td><code>934xx</code></td><td>52</td><td>San Luis Obispo、Santa Maria、Lompoc</td><td><code>93401</code></td></tr>
    <tr><td><code>935xx</code></td><td>54</td><td>Lancaster、Palmdale、Mojave</td><td><code>93501</code></td></tr>
    <tr><td><code>936xx</code></td><td>63</td><td>Clovis、Madera、Ahwahnee</td><td><code>93601</code></td></tr>
    <tr><td><code>937xx</code></td><td>55</td><td>Fresno</td><td><code>93701</code></td></tr>
    <tr><td><code>938xx</code></td><td>2</td><td>Fresno</td><td><code>93844</code></td></tr>
    <tr><td><code>939xx</code></td><td>30</td><td>Salinas、Monterey、Carmel</td><td><code>93901</code></td></tr>
    <tr><td><code>940xx</code></td><td>58</td><td>Mountain View、Redwood City、Sunnyvale</td><td><code>94002</code></td></tr>
    <tr><td><code>941xx</code></td><td>71</td><td>San Francisco</td><td><code>94101</code></td></tr>
    <tr><td><code>942xx</code></td><td>62</td><td>Sacramento</td><td><code>94203</code></td></tr>
    <tr><td><code>943xx</code></td><td>10</td><td>Palo Alto、Stanford</td><td><code>94301</code></td></tr>
    <tr><td><code>944xx</code></td><td>10</td><td>San Mateo</td><td><code>94401</code></td></tr>
    <tr><td><code>945xx</code></td><td>90</td><td>Concord、Hayward、Fremont</td><td><code>94501</code></td></tr>
    <tr><td><code>946xx</code></td><td>33</td><td>Oakland、Emeryville、Piedmont</td><td><code>94601</code></td></tr>
    <tr><td><code>947xx</code></td><td>12</td><td>Berkeley、Albany</td><td><code>94701</code></td></tr>
    <tr><td><code>948xx</code></td><td>10</td><td>Richmond、El Sobrante、San Pablo</td><td><code>94801</code></td></tr>
    <tr><td><code>949xx</code></td><td>55</td><td>Petaluma、San Rafael、Novato</td><td><code>94901</code></td></tr>
    <tr><td><code>950xx</code></td><td>59</td><td>Santa Clara、Santa Cruz、Los Gatos</td><td><code>95001</code></td></tr>
    <tr><td><code>951xx</code></td><td>63</td><td>San Jose、Mount Hamilton</td><td><code>95101</code></td></tr>
    <tr><td><code>952xx</code></td><td>54</td><td>Stockton、Lodi、Acampo</td><td><code>95201</code></td></tr>
    <tr><td><code>953xx</code></td><td>82</td><td>Modesto、Tracy、Merced</td><td><code>95301</code></td></tr>
    <tr><td><code>954xx</code></td><td>77</td><td>Santa Rosa、Sebastopol、Albion</td><td><code>95401</code></td></tr>
    <tr><td><code>955xx</code></td><td>51</td><td>Eureka、Arcata、Crescent City</td><td><code>95501</code></td></tr>
    <tr><td><code>956xx</code></td><td>94</td><td>Auburn、Citrus Heights、Vacaville</td><td><code>95601</code></td></tr>
    <tr><td><code>957xx</code></td><td>29</td><td>Rancho Cordova、Elk Grove、West Sacramento</td><td><code>95701</code></td></tr>
    <tr><td><code>958xx</code></td><td>44</td><td>Sacramento、Antelope</td><td><code>95812</code></td></tr>
    <tr><td><code>959xx</code></td><td>78</td><td>Chico、Yuba City、Grass Valley</td><td><code>95901</code></td></tr>
    <tr><td><code>960xx</code></td><td>80</td><td>Redding、Shasta Lake、Adin</td><td><code>96001</code></td></tr>
    <tr><td><code>961xx</code></td><td>53</td><td>South Lake Tahoe、Truckee、Susanville</td><td><code>96101</code></td></tr>
  </tbody>
</table>
</div>

### 夏威夷州（HI）· 143 个 ZIP · 2 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>967xx</code></td><td>88</td><td>Kapolei、Hilo、Kahului</td><td><code>96701</code></td></tr>
    <tr><td><code>968xx</code></td><td>55</td><td>Honolulu、Hickam Afb、Wheeler Army Airfield</td><td><code>96801</code></td></tr>
  </tbody>
</table>
</div>

### 俄勒冈州（OR）· 485 个 ZIP · 10 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>970xx</code></td><td>65</td><td>Beaverton、Gresham、Lake Oswego</td><td><code>97001</code></td></tr>
    <tr><td><code>971xx</code></td><td>42</td><td>Hillsboro、Amity、Arch Cape</td><td><code>97101</code></td></tr>
    <tr><td><code>972xx</code></td><td>62</td><td>Portland</td><td><code>97201</code></td></tr>
    <tr><td><code>973xx</code></td><td>73</td><td>Salem、Corvallis、Keizer</td><td><code>97301</code></td></tr>
    <tr><td><code>974xx</code></td><td>88</td><td>Eugene、Springfield、Agness</td><td><code>97401</code></td></tr>
    <tr><td><code>975xx</code></td><td>26</td><td>Grants Pass、Medford、Central Point</td><td><code>97501</code></td></tr>
    <tr><td><code>976xx</code></td><td>23</td><td>Klamath Falls、Crater Lake、Adel</td><td><code>97601</code></td></tr>
    <tr><td><code>977xx</code></td><td>33</td><td>Bend、Fields、Ashwood</td><td><code>97701</code></td></tr>
    <tr><td><code>978xx</code></td><td>57</td><td>Pendleton、Adams、Arlington</td><td><code>97801</code></td></tr>
    <tr><td><code>979xx</code></td><td>16</td><td>Adrian、Arock、Brogan</td><td><code>97901</code></td></tr>
  </tbody>
</table>
</div>

### 华盛顿州（WA）· 716 个 ZIP · 14 个号段

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>前三位号段</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>980xx</code></td><td>68</td><td>Bellevue、Bothell、Kent</td><td><code>98001</code></td></tr>
    <tr><td><code>981xx</code></td><td>57</td><td>Seattle、Bainbridge Island</td><td><code>98101</code></td></tr>
    <tr><td><code>982xx</code></td><td>75</td><td>Everett、Bellingham、Snohomish</td><td><code>98201</code></td></tr>
    <tr><td><code>983xx</code></td><td>80</td><td>Bremerton、Puyallup、Gig Harbor</td><td><code>98303</code></td></tr>
    <tr><td><code>984xx</code></td><td>44</td><td>Tacoma、Lakewood、Camp Murray</td><td><code>98401</code></td></tr>
    <tr><td><code>985xx</code></td><td>77</td><td>Olympia、Lacey、Tumwater</td><td><code>98501</code></td></tr>
    <tr><td><code>986xx</code></td><td>63</td><td>Vancouver、Amboy、Appleton</td><td><code>98601</code></td></tr>
    <tr><td><code>988xx</code></td><td>46</td><td>Wenatchee、East Wenatchee、Ardenvoir</td><td><code>98801</code></td></tr>
    <tr><td><code>989xx</code></td><td>35</td><td>Yakima、Brownstown、Buena</td><td><code>98901</code></td></tr>
    <tr><td><code>990xx</code></td><td>33</td><td>Airway Heights、Chattaroy、Cheney</td><td><code>99001</code></td></tr>
    <tr><td><code>991xx</code></td><td>69</td><td>Pullman、Saint John、Addy</td><td><code>99101</code></td></tr>
    <tr><td><code>992xx</code></td><td>29</td><td>Spokane</td><td><code>99201</code></td></tr>
    <tr><td><code>993xx</code></td><td>37</td><td>Kennewick、Pasco、Benton City</td><td><code>99301</code></td></tr>
    <tr><td><code>994xx</code></td><td>3</td><td>Anatone、Asotin、Clarkston</td><td><code>99401</code></td></tr>
  </tbody>
</table>
</div>

## 六、ZIP 数最多的城市

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>城市</th><th>州</th><th>缩写</th><th>ZIP 数</th><th>最小 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td>Washington</td><td>哥伦比亚特区</td><td><code>DC</code></td><td>277</td><td><code>20001</code></td></tr>
    <tr><td>Houston</td><td>得克萨斯州</td><td><code>TX</code></td><td>181</td><td><code>77001</code></td></tr>
    <tr><td>New York</td><td>纽约州</td><td><code>NY</code></td><td>162</td><td><code>10001</code></td></tr>
    <tr><td>El Paso</td><td>得克萨斯州</td><td><code>TX</code></td><td>157</td><td><code>79901</code></td></tr>
    <tr><td>Dallas</td><td>得克萨斯州</td><td><code>TX</code></td><td>119</td><td><code>75201</code></td></tr>
    <tr><td>Sacramento</td><td>加利福尼亚州</td><td><code>CA</code></td><td>105</td><td><code>94203</code></td></tr>
    <tr><td>Atlanta</td><td>佐治亚州</td><td><code>GA</code></td><td>103</td><td><code>30301</code></td></tr>
    <tr><td>Los Angeles</td><td>加利福尼亚州</td><td><code>CA</code></td><td>99</td><td><code>90001</code></td></tr>
    <tr><td>Miami</td><td>佛罗里达州</td><td><code>FL</code></td><td>97</td><td><code>33101</code></td></tr>
    <tr><td>San Antonio</td><td>得克萨斯州</td><td><code>TX</code></td><td>89</td><td><code>78201</code></td></tr>
    <tr><td>Chicago</td><td>伊利诺伊州</td><td><code>IL</code></td><td>85</td><td><code>60601</code></td></tr>
    <tr><td>Philadelphia</td><td>宾夕法尼亚州</td><td><code>PA</code></td><td>84</td><td><code>19019</code></td></tr>
    <tr><td>Kansas City</td><td>密苏里州</td><td><code>MO</code></td><td>81</td><td><code>64101</code></td></tr>
    <tr><td>Oklahoma City</td><td>俄克拉何马州</td><td><code>OK</code></td><td>81</td><td><code>73101</code></td></tr>
    <tr><td>San Diego</td><td>加利福尼亚州</td><td><code>CA</code></td><td>81</td><td><code>92101</code></td></tr>
    <tr><td>Austin</td><td>得克萨斯州</td><td><code>TX</code></td><td>80</td><td><code>73301</code></td></tr>
    <tr><td>Charlotte</td><td>北卡罗来纳州</td><td><code>NC</code></td><td>78</td><td><code>28201</code></td></tr>
    <tr><td>Phoenix</td><td>亚利桑那州</td><td><code>AZ</code></td><td>78</td><td><code>85001</code></td></tr>
    <tr><td>Pittsburgh</td><td>宾夕法尼亚州</td><td><code>PA</code></td><td>77</td><td><code>15201</code></td></tr>
    <tr><td>Denver</td><td>科罗拉多州</td><td><code>CO</code></td><td>75</td><td><code>80201</code></td></tr>
    <tr><td>Birmingham</td><td>亚拉巴马州</td><td><code>AL</code></td><td>74</td><td><code>35201</code></td></tr>
    <tr><td>Cincinnati</td><td>俄亥俄州</td><td><code>OH</code></td><td>74</td><td><code>45201</code></td></tr>
    <tr><td>Saint Louis</td><td>密苏里州</td><td><code>MO</code></td><td>71</td><td><code>63101</code></td></tr>
    <tr><td>San Francisco</td><td>加利福尼亚州</td><td><code>CA</code></td><td>71</td><td><code>94101</code></td></tr>
    <tr><td>Minneapolis</td><td>明尼苏达州</td><td><code>MN</code></td><td>69</td><td><code>55401</code></td></tr>
    <tr><td>Memphis</td><td>田纳西州</td><td><code>TN</code></td><td>68</td><td><code>37501</code></td></tr>
    <tr><td>Louisville</td><td>肯塔基州</td><td><code>KY</code></td><td>66</td><td><code>40201</code></td></tr>
    <tr><td>Las Vegas</td><td>内华达州</td><td><code>NV</code></td><td>64</td><td><code>89101</code></td></tr>
    <tr><td>New Orleans</td><td>路易斯安那州</td><td><code>LA</code></td><td>63</td><td><code>70112</code></td></tr>
    <tr><td>Salt Lake City</td><td>犹他州</td><td><code>UT</code></td><td>62</td><td><code>84101</code></td></tr>
    <tr><td>San Jose</td><td>加利福尼亚州</td><td><code>CA</code></td><td>62</td><td><code>95101</code></td></tr>
    <tr><td>Portland</td><td>俄勒冈州</td><td><code>OR</code></td><td>62</td><td><code>97201</code></td></tr>
    <tr><td>Indianapolis</td><td>印第安纳州</td><td><code>IN</code></td><td>61</td><td><code>46201</code></td></tr>
    <tr><td>Orlando</td><td>佛罗里达州</td><td><code>FL</code></td><td>60</td><td><code>32801</code></td></tr>
    <tr><td>Tampa</td><td>佛罗里达州</td><td><code>FL</code></td><td>60</td><td><code>33601</code></td></tr>
    <tr><td>Des Moines</td><td>艾奥瓦州</td><td><code>IA</code></td><td>60</td><td><code>50301</code></td></tr>
    <tr><td>Fresno</td><td>加利福尼亚州</td><td><code>CA</code></td><td>58</td><td><code>93650</code></td></tr>
    <tr><td>Tulsa</td><td>俄克拉何马州</td><td><code>OK</code></td><td>56</td><td><code>74101</code></td></tr>
    <tr><td>Seattle</td><td>华盛顿州</td><td><code>WA</code></td><td>56</td><td><code>98101</code></td></tr>
    <tr><td>Fort Worth</td><td>得克萨斯州</td><td><code>TX</code></td><td>55</td><td><code>76101</code></td></tr>
  </tbody>
</table>
</div>

## 七、海外领地与军事邮件代码

这 11 个代码不是州，不画进州界地图，但在邮寄地址里同样合法：`AA`/`AE`/`AP` 是美军海外邮局（陆军/空军、欧洲、太平洋），`PR`、`GU`、`VI` 等是海外领地或自由联系国。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>ZIP 数</th><th>主要城市</th><th>示例 ZIP</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AA</code></td><td>41</td><td>Apo、Fpo</td><td><code>34002</code></td></tr>
    <tr><td><code>AE</code></td><td>317</td><td>Apo、Fpo</td><td><code>09007</code></td></tr>
    <tr><td><code>AP</code></td><td>181</td><td>APO、FPO</td><td><code>96201</code></td></tr>
    <tr><td><code>AS</code></td><td>1</td><td>Pago Pago</td><td><code>96799</code></td></tr>
    <tr><td><code>FM</code></td><td>4</td><td>Chuuk、Kosrae、Pohnpei</td><td><code>96941</code></td></tr>
    <tr><td><code>GU</code></td><td>21</td><td>Agana Heights、Agat、Asan</td><td><code>96910</code></td></tr>
    <tr><td><code>MH</code></td><td>2</td><td>Ebeye、Majuro</td><td><code>96960</code></td></tr>
    <tr><td><code>MP</code></td><td>3</td><td>Rota、Saipan、Tinian</td><td><code>96950</code></td></tr>
    <tr><td><code>PR</code></td><td>177</td><td>Adjuntas、Aguada、Aguadilla</td><td><code>00601</code></td></tr>
    <tr><td><code>PW</code></td><td>1</td><td>Palau</td><td><code>96940</code></td></tr>
    <tr><td><code>VI</code></td><td>16</td><td>Christiansted、Frederiksted、Kingshill</td><td><code>00801</code></td></tr>
  </tbody>
</table>
</div>

## 常见问题 FAQ

<details>
<summary>Q: ZIP Code 和 ZIP+4 有什么区别？</summary>

ZIP Code 是 5 位数字，定位到投递局或邮路片区；ZIP+4 在后面加 4 位，把范围缩到街区、楼栋或楼层。日常寄信写 5 位即可，ZIP+4 主要用于大宗邮件和企业账单，后 4 位常由分拣设备按门牌号自动补。

</details>

<details>
<summary>Q: 为什么有些 ZIP 以 0 开头？</summary>

美国东北部（纽约、新英格兰一带）的 ZIP 以 0 开头，如 00501、01001、02108。前导 0 是编码的一部分，不能省略。用 Excel 或 CSV 导入 GIS 时，务必把 ZIP 列设为文本并补足 5 位，否则 00501 会变成 501。

</details>

<details>
<summary>Q: ZIP 前两位是州代码吗？</summary>

不是。ZIP 按邮路编号，前两位经常跨州：一位数 8 同时覆盖山地与西部多州，得州横跨 7 和 8，纽约横跨 0 和 1。前三位较接近邮区中心局辖区，但也不与县界严格对齐。需要州代码时请用 FIPS 州码或 USPS 州缩写，不要用 ZIP。

</details>

<details>
<summary>Q: 一个城市为什么有这么多 ZIP？</summary>

ZIP 编码的是投递路线，不是行政边界。纽约、洛杉矶这类大城市按街区和投递局拆成上百个 ZIP；反过来也会有一个 ZIP 服务几个相邻小镇。因此「城市 → ZIP」是一对多，「ZIP → 城市」也未必一对一。

</details>

<details>
<summary>Q: ZIP 能直接在 GIS 里当坐标用吗？</summary>

可以但精度要打折。本数据集给的是每个 ZIP 的代表点（近似质心），适合做分布图、热力图和区域统计；不适合定位具体门牌。ZIP 边界（ZCTA）是另一套面数据，与 ZIP 投递范围并不完全一致，USPS 也不保证两者重合。

</details>

<details>
<summary>Q: 这份数据是哪一年的？</summary>

快照为 2026-12-07，源自开源 ZIP 全表（GitHub millbj92/US-Zip-Codes-JSON，底层为 The Zip Code Database Project）。ZIP 会随邮路调整而增减，USPS 每年都会新增和停用号码；正式寄件、报税或做合规校验时，请以 USPS 官网 ZIP Code Lookup 为准。

</details>

## 八、数据来源与核对

- 数据：开源美国 ZIP 全表（GitHub `millbj92/US-Zip-Codes-JSON`，MIT），共 42,741 条记录，字段为 ZIP、州、城市、县、纬度、经度；快照存于 `_g/_us_zip_raw.json`。
- 口径：51 个州与特区代码共 41,977 个 ZIP、29,977 个城市、910 个前三位号段；另有 11 个领地与军事邮件代码单列，不参与州界着色。
- 州界：复用站内 `usa-regions` 的州级 WGS84 多边形，按 `iso` 字段（如 `US-CA`）与 ZIP 州缩写匹配。
- 汇总：`前三位号段` 把 ZIP 前三位相同的码归为一组；`主要城市` 按该段内 ZIP 数排序取前三；`代表 ZIP` 取州府所在城市的最小 ZIP。
- 使用时请记住：这是快照而非实时数据。寄件、报税、地址校验以 [USPS 官方 ZIP Code Lookup](https://tools.usps.com/zip-code-lookup.htm) 为准。

## 九、延伸阅读

- [美国邮政编码互动地图](/maps/us-zip-codes)：51 州与哥伦比亚特区按 Census 九大分区着色，输入 5 位 ZIP 或城市名即可定位，点开一个州看它的主要城市与 ZIP 号段。看图用地图，查全表用本页。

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
