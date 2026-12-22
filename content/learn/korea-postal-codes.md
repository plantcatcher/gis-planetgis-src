---
slug: korea-postal-codes
title: 韩国邮政编码表（34249 个邮编，2026 最新）：按道市、市郡区查询
summary: 韩国 17 个道市级单位、1540 个地名的 34249 个 5 位邮政编码（우편번호），按道市与两位号段汇总对照，输入邮编或地名即可查询；讲清 2015 年启用的基础区域号码规则、前两位号段与道市的一一对应，以及与中美日邮编的差别。
date: 2026-12-23
updated: 2026-12-23
category: 地理基础
subject: 人文地理
tags: 韩国邮政编码,韩国邮编,우편번호,韩国邮编查询,韩国地址,邮编对照
tableSearch: true
tableSearchPlaceholder: 输入邮编或地名，如 06236 / 江南 / 首尔
---

> 数据快照：**2026-12-23**（GeoNames KR，CC BY 4.0，2026 年 12 月）。收录韩国 **34,249 个** 5 位邮编（우편번호），覆盖 **17 个**道市级单位、**1,540 个**地名与 **59 个**两位号段、**452 个**三位号段。顶部搜索框可输入邮编（如 `06236`）、两位号段（如 `06`）或地名（如 `江南`）查询。

> 想看成图？打开[韩国邮政编码互动地图](/maps/korea-postal-codes)：17 个道市按六大圈域着色，输入 5 位邮编或地名即可在地图上定位，点开一个道市还能看它的市郡区与邮编段。

## 一、韩国邮政编码怎么读

韩国邮编叫 **우편번호（郵便番號）**，现行是 **5 位纯数字**（如 `06236`），没有连字符、没有字母。2015 年 8 月 1 日起，韩国启用这套「国家基础区域号码」（국가기초구역번호），取代此前的 6 位「3+3」旧制。

<code>06236</code> → <code>06</code> 是首尔特别市所在的两位号段，<code>236</code> 是市内的基础区域编号。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>位次</th><th>含义</th><th>说明</th></tr>
  </thead>
  <tbody>
    <tr><td><code>第 1–2 位</code></td><td>道市级号段</td><td>17 个道市各占互不重叠的两位号段，前两位即可锁定道市</td></tr>
    <tr><td><code>第 3–5 位</code></td><td>基础区域</td><td>按投递路线编排的基础区域（기초구역），通常对应一个邑、面或洞的街区</td></tr>
  </tbody>
</table>
</div>

**四条要点：**

- **5 位纯数字。** 正则用 `^\d{5}$`。与德国 PLZ 位数相同，但号段分配逻辑不同。
- **前两位与道市一一对应。** 首尔占 `01–08`，京畿道 `10–18`，仁川 `21–23`，釜山 `46–49`，大邱 `41–43`，蔚山 `44–45`，大田 `34–35`，光州 `61–62`，济州 `63`，世宗 `30`。与日本不同，韩国没有跨道共用的两位号段。
- **旧制 6 位邮编已停用。** 2015 年前是「3+3」，如 `135-081`，对应的是行政区划口径，不是投递路线。现在查到的 5 位码与前两位的道市并不等于行政代码。
- **写法不带连字符。** 韩国邮政与快递单据通常直接写 `06236`，不写 `06-236`。数据库存储注意保留前导 0（`01000` 一类首尔邮编不能当整数存）。

## 二、六大圈域分组

本页与互动地图用同一套圈域分组：首都圈、忠清圈、湖南圈、岭南圈、江原圈、济州。这是**便于浏览的编辑分组**，不是韩国官方统计口径。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>圈域</th><th>道市数</th><th>邮编数</th><th>地名数</th></tr>
  </thead>
  <tbody>
    <tr><td>首都圈</td><td>3</td><td>13,079</td><td>230</td></tr>
    <tr><td>忠清圈</td><td>4</td><td>4,458</td><td>292</td></tr>
    <tr><td>湖南圈</td><td>3</td><td>4,480</td><td>392</td></tr>
    <tr><td>岭南圈</td><td>5</td><td>9,919</td><td>502</td></tr>
    <tr><td>江原圈</td><td>1</td><td>1,802</td><td>110</td></tr>
    <tr><td>济州</td><td>1</td><td>511</td><td>14</td></tr>
  </tbody>
</table>
</div>

## 三、17 个道市级单位对照表

`代表邮编` 取该道市内最靠近其邮编重心（各邮编坐标均值）的 5 位邮编；`三位号段` 是道市内不同前三位号段的个数；`两位号段` 列出该道市占用的全部前两位号段。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>中文名</th><th>韩文名</th><th>英文名</th><th>圈域</th><th>邮编数</th><th>地名数</th><th>三位号段</th><th>两位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>01</code></td><td>济州特别自治道</td><td>제주특별자치도</td><td>Jeju</td><td>济州</td><td>511</td><td>14</td><td>6</td><td>63</td><td><code>63080</code></td></tr>
    <tr><td><code>02</code></td><td>全罗北道</td><td>전라북도</td><td>Jeollabuk-do</td><td>湖南圈</td><td>1,557</td><td>161</td><td>22</td><td>54, 55, 56</td><td><code>55078</code></td></tr>
    <tr><td><code>03</code></td><td>忠清南道</td><td>충청남도</td><td>Chungcheongnam-do</td><td>忠清圈</td><td>1,685</td><td>169</td><td>24</td><td>31, 32, 33</td><td><code>33313</code></td></tr>
    <tr><td><code>05</code></td><td>忠清北道</td><td>충청북도</td><td>Chungcheongbuk-do</td><td>忠清圈</td><td>1,525</td><td>107</td><td>22</td><td>27, 28, 29</td><td><code>28051</code></td></tr>
    <tr><td><code>06</code></td><td>江原道</td><td>강원도</td><td>Gangwon-do</td><td>江原圈</td><td>1,802</td><td>110</td><td>26</td><td>24, 25, 26</td><td><code>25169</code></td></tr>
    <tr><td><code>10</code></td><td>釜山广域市</td><td>부산광역시</td><td>Busan</td><td>岭南圈</td><td>2,295</td><td>20</td><td>31</td><td>46, 47, 48, 49</td><td><code>47257</code></td></tr>
    <tr><td><code>11</code></td><td>首尔特别市</td><td>서울특별시</td><td>Seoul</td><td>首都圈</td><td>5,628</td><td>25</td><td>70</td><td>01, 02, 03, 04, 05, 06, 07, 08</td><td><code>04340</code></td></tr>
    <tr><td><code>12</code></td><td>仁川广域市</td><td>인천광역시</td><td>Incheon</td><td>首都圈</td><td>1,296</td><td>28</td><td>19</td><td>21, 22, 23</td><td><code>22848</code></td></tr>
    <tr><td><code>13</code></td><td>京畿道</td><td>경기도</td><td>Gyeonggi-do</td><td>首都圈</td><td>6,155</td><td>177</td><td>78</td><td>10, 11, 12, 13, 14, 15, 16, 17, 18</td><td><code>13829</code></td></tr>
    <tr><td><code>14</code></td><td>庆尚北道</td><td>경상북도</td><td>Gyeongsangbuk-do</td><td>岭南圈</td><td>3,168</td><td>244</td><td>41</td><td>36, 37, 38, 39, 40</td><td><code>37359</code></td></tr>
    <tr><td><code>15</code></td><td>大邱广域市</td><td>대구광역시</td><td>Daegu</td><td>岭南圈</td><td>1,494</td><td>16</td><td>18</td><td>41, 42, 43</td><td><code>41969</code></td></tr>
    <tr><td><code>16</code></td><td>全罗南道</td><td>전라남도</td><td>Jeollanam-do</td><td>湖南圈</td><td>1,920</td><td>226</td><td>27</td><td>57, 58, 59</td><td><code>58162</code></td></tr>
    <tr><td><code>18</code></td><td>光州广域市</td><td>광주광역시</td><td>Gwangju</td><td>湖南圈</td><td>1,003</td><td>5</td><td>12</td><td>61, 62</td><td><code>61971</code></td></tr>
    <tr><td><code>19</code></td><td>大田广域市</td><td>대전광역시</td><td>Daejeon</td><td>忠清圈</td><td>1,106</td><td>5</td><td>14</td><td>34, 35</td><td><code>35254</code></td></tr>
    <tr><td><code>20</code></td><td>庆尚南道</td><td>경상남도</td><td>Gyeongsangnam-do</td><td>岭南圈</td><td>2,334</td><td>206</td><td>31</td><td>50, 51, 52, 53</td><td><code>51220</code></td></tr>
    <tr><td><code>21</code></td><td>蔚山广域市</td><td>울산광역시</td><td>Ulsan</td><td>岭南圈</td><td>628</td><td>16</td><td>9</td><td>44, 45</td><td><code>44694</code></td></tr>
    <tr><td><code>22</code></td><td>世宗特别自治市</td><td>세종특별자치시</td><td>Sejong</td><td>忠清圈</td><td>142</td><td>11</td><td>2</td><td>30</td><td><code>30047</code></td></tr>
  </tbody>
</table>
</div>

## 四、59 个两位号段对照表

两位号段是韩国邮编最粗的一级。本数据中每个两位号段只属于一个道市，没有跨道市共享。

<div data-lazy-table="0"></div>

## 五、中国、美国、日本、韩国邮编对照

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>对比项</th><th>中国</th><th>美国</th><th>日本</th><th>韩国</th></tr>
  </thead>
  <tbody>
    <tr><td>基本写法</td><td>6 位数字</td><td>5 位数字</td><td>7 位（3+4）</td><td>5 位纯数字</td></tr>
    <tr><td>编码逻辑</td><td>前 2 位省、后 4 位投递局</td><td>按邮路与分拣中心</td><td>前 3 位集配局</td><td>前 2 位道市号段、后 3 位基础区域</td></tr>
    <tr><td>是否贴行政界</td><td>大致贴省界</td><td>不贴</td><td>大致贴都道府县</td><td>前两位贴道市，后三位贴投递路线</td></tr>
    <tr><td>最细精度</td><td>县区或支局</td><td>街区 / 楼栋</td><td>町域、丁目</td><td>基础区域（街区 / 村落）</td></tr>
    <tr><td>扩展码</td><td>无</td><td>ZIP+4</td><td>无</td><td>无</td></tr>
  </tbody>
</table>
</div>

把韩国放进东亚邮编号段里看：它比日本短、比中国细。**前两位刚好把 17 个道市分开**，这一点在亚洲主要国家里最干净；但后三位是按投递路线重划的基础区域，不等于「洞」「里」这类行政区，也不能拿行政区划代码去反推。

## 六、全国邮政编码明细（按道市）

按 17 个道市分节，列出每个地名（市·郡·区与邑·面）的邮编数、三位号段与代表邮编。`三位号段` 中的区间写作 `060–062`，表示 `060` 至 `062` 三个号段。想看某个 5 位邮编落在哪个地名，用[韩国邮政编码互动地图](/maps/korea-postal-codes)的搜索框直接输入即可。

### 济州特别自治道（제주특별자치도）· 511 个邮编 · 14 个地名 · 前两位 63

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>济州市</td><td>제주시</td><td>Jeju</td><td>263</td><td>630–633</td><td><code>63201</code></td></tr>
    <tr><td>西归浦市</td><td>서귀포시</td><td>Seogwipo</td><td>73</td><td>635–636</td><td><code>63565</code></td></tr>
    <tr><td>涯月邑</td><td>애월읍</td><td>Aewoleup</td><td>34</td><td>630</td><td><code>63055</code></td></tr>
    <tr><td>翰林邑</td><td>한림읍</td><td>Hanrimeup</td><td>24</td><td>630</td><td><code>63014</code></td></tr>
    <tr><td>大静邑</td><td>대정읍</td><td>Daejeongeup</td><td>23</td><td>635–636</td><td><code>63509</code></td></tr>
    <tr><td>旧左邑</td><td>구좌읍</td><td>Gujwaeup</td><td>18</td><td>633</td><td><code>63350</code></td></tr>
    <tr><td>朝天邑</td><td>조천읍</td><td>Joceoneup</td><td>16</td><td>633</td><td><code>63343</code></td></tr>
    <tr><td>南元邑</td><td>남원읍</td><td>Namwoneup</td><td>15</td><td>636</td><td><code>63610</code></td></tr>
    <tr><td>安德面</td><td>안덕면</td><td>Andeokmyeon</td><td>15</td><td>635</td><td><code>63529</code></td></tr>
    <tr><td>城山邑</td><td>성산읍</td><td>Seongsaneup</td><td>14</td><td>636</td><td><code>63633</code></td></tr>
    <tr><td>表善面</td><td>표선면</td><td>Pyoseonmyeon</td><td>8</td><td>636</td><td><code>63623</code></td></tr>
    <tr><td>翰京面</td><td>한경면</td><td>Hangyeongmyeon</td><td>8</td><td>630</td><td><code>63004</code></td></tr>
    <tr><td>楸子面</td><td>추자면</td><td>Cujamyeon</td><td>2</td><td>630</td><td><code>63000</code></td></tr>
    <tr><td>牛岛面</td><td>우도면</td><td>Udomyeon</td><td>1</td><td>633</td><td><code>63365</code></td></tr>
  </tbody>
</table>
</div>

### 全罗北道（전라북도）· 1,557 个邮编 · 161 个地名 · 前两位 54、55、56

<div data-lazy-table="1"></div>

### 忠清南道（충청남도）· 1,685 个邮编 · 169 个地名 · 前两位 31、32、33

<div data-lazy-table="2"></div>

### 忠清北道（충청북도）· 1,525 个邮编 · 107 个地名 · 前两位 27、28、29

<div data-lazy-table="3"></div>

### 江原道（강원도）· 1,802 个邮编 · 110 个地名 · 前两位 24、25、26

<div data-lazy-table="4"></div>

### 釜山广域市（부산광역시）· 2,295 个邮编 · 20 个地名 · 前两位 46、47、48、49

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>釜山镇区</td><td>부산진구</td><td>Busanjin</td><td>297</td><td>471–473</td><td><code>47261</code></td></tr>
    <tr><td>沙下区</td><td>사하구</td><td>Saha</td><td>227</td><td>493–495</td><td><code>49393</code></td></tr>
    <tr><td>东莱区</td><td>동래구</td><td>Dongrae</td><td>206</td><td>477–479</td><td><code>47814</code></td></tr>
    <tr><td>南区</td><td>남구</td><td>Nam</td><td>196</td><td>484–485</td><td><code>48533</code></td></tr>
    <tr><td>沙上区</td><td>사상구</td><td>Sasang</td><td>156</td><td>469–470</td><td><code>46975</code></td></tr>
    <tr><td>北区</td><td>북구</td><td>Buk</td><td>152</td><td>465–466</td><td><code>46555</code></td></tr>
    <tr><td>金井区</td><td>금정구</td><td>Geumjeong</td><td>135</td><td>462–463</td><td><code>46265</code></td></tr>
    <tr><td>影岛区</td><td>영도구</td><td>Yeongdo</td><td>129</td><td>490–491</td><td><code>49087</code></td></tr>
    <tr><td>东区</td><td>동구</td><td>Dong</td><td>123</td><td>487–488</td><td><code>48781</code></td></tr>
    <tr><td>海云台区</td><td>해운대구</td><td>Haeundae</td><td>120</td><td>480–481</td><td><code>48066</code></td></tr>
    <tr><td>水营区</td><td>수영구</td><td>Suyeong</td><td>119</td><td>482–483</td><td><code>48247</code></td></tr>
    <tr><td>莲堤区</td><td>연제구</td><td>Yeonje</td><td>117</td><td>475–476</td><td><code>47577</code></td></tr>
    <tr><td>中区</td><td>중구</td><td>Jung</td><td>85</td><td>489</td><td><code>48971</code></td></tr>
    <tr><td>西区</td><td>서구</td><td>Seo</td><td>78</td><td>492</td><td><code>49241</code></td></tr>
    <tr><td>江西区</td><td>강서구</td><td>Gangseo</td><td>70</td><td>467</td><td><code>46729</code></td></tr>
    <tr><td>机张邑</td><td>기장읍</td><td>Gijangeup</td><td>33</td><td>460</td><td><code>46072</code></td></tr>
    <tr><td>定款邑</td><td>정관읍</td><td>Jeonggwaneup</td><td>27</td><td>460</td><td><code>46004</code></td></tr>
    <tr><td>长安邑</td><td>장안읍</td><td>Janganeup</td><td>11</td><td>460</td><td><code>46034</code></td></tr>
    <tr><td>日光面</td><td>일광면</td><td>Ilgwangmyeon</td><td>10</td><td>460</td><td><code>46043</code></td></tr>
    <tr><td>铁马面</td><td>철마면</td><td>Ceolmamyeon</td><td>4</td><td>460</td><td><code>46049</code></td></tr>
  </tbody>
</table>
</div>

### 首尔特别市（서울특별시）· 5,628 个邮编 · 25 个地名 · 前两位 01、02、03、04、05、06、07、08

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>江南区</td><td>강남구</td><td>Gangnam</td><td>377</td><td>060–063</td><td><code>06198</code></td></tr>
    <tr><td>松坡区</td><td>송파구</td><td>Songpa</td><td>355</td><td>055–058</td><td><code>05672</code></td></tr>
    <tr><td>芦原区</td><td>노원구</td><td>Nowon</td><td>313</td><td>016–019</td><td><code>01786</code></td></tr>
    <tr><td>麻浦区</td><td>마포구</td><td>Mapo</td><td>312</td><td>039–042</td><td><code>04053</code></td></tr>
    <tr><td>江西区</td><td>강서구</td><td>Gangseo</td><td>308</td><td>075–078</td><td><code>07683</code></td></tr>
    <tr><td>瑞草区</td><td>서초구</td><td>Seoco</td><td>306</td><td>065–068</td><td><code>06651</code></td></tr>
    <tr><td>中浪区</td><td>중랑구</td><td>Jungrang</td><td>260</td><td>020–022</td><td><code>02148</code></td></tr>
    <tr><td>东大门区</td><td>동대문구</td><td>Dongdaemun</td><td>246</td><td>024–026</td><td><code>02505</code></td></tr>
    <tr><td>永登浦区</td><td>영등포구</td><td>Yeongdeungpo</td><td>245</td><td>072–074</td><td><code>07366</code></td></tr>
    <tr><td>江北城</td><td>강북구</td><td>Gangbuk</td><td>237</td><td>010–012</td><td><code>01117</code></td></tr>
    <tr><td>广津区</td><td>광진구</td><td>Gwangjin</td><td>220</td><td>049–051</td><td><code>05023</code></td></tr>
    <tr><td>江东区</td><td>강동구</td><td>Gangdong</td><td>211</td><td>052–054</td><td><code>05302</code></td></tr>
    <tr><td>阳川区</td><td>양천구</td><td>Yangceon</td><td>207</td><td>079–081</td><td><code>07943</code></td></tr>
    <tr><td>恩平区</td><td>은평구</td><td>Eunpyeong</td><td>207</td><td>033–035</td><td><code>03400</code></td></tr>
    <tr><td>钟路区</td><td>종로구</td><td>Jongro</td><td>198</td><td>030–031</td><td><code>03056</code></td></tr>
    <tr><td>九老区</td><td>구로구</td><td>Guro</td><td>195</td><td>082–083</td><td><code>08275</code></td></tr>
    <tr><td>道峰区</td><td>도봉구</td><td>Dobong</td><td>190</td><td>013–014</td><td><code>01394</code></td></tr>
    <tr><td>西大门区</td><td>서대문구</td><td>Seodaemun</td><td>187</td><td>036–037</td><td><code>03719</code></td></tr>
    <tr><td>城北区</td><td>성북구</td><td>Seongbuk</td><td>179</td><td>027–028</td><td><code>02801</code></td></tr>
    <tr><td>铜雀区</td><td>동작구</td><td>Dongjak</td><td>174</td><td>069–070</td><td><code>07034</code></td></tr>
    <tr><td>冠岳区</td><td>관악구</td><td>Gwanak</td><td>166</td><td>087–088</td><td><code>08829</code></td></tr>
    <tr><td>衿川区</td><td>금천구</td><td>Geumceon</td><td>158</td><td>085–086</td><td><code>08616</code></td></tr>
    <tr><td>中区</td><td>중구</td><td>Jung</td><td>138</td><td>045–046</td><td><code>04625</code></td></tr>
    <tr><td>龙山区</td><td>용산구</td><td>Yongsan</td><td>129</td><td>043–044</td><td><code>04353</code></td></tr>
    <tr><td>城东区</td><td>성동구</td><td>Seongdong</td><td>110</td><td>047–048</td><td><code>04765</code></td></tr>
  </tbody>
</table>
</div>

### 仁川广域市（인천광역시）· 1,296 个邮编 · 28 个地名 · 前两位 21、22、23

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>西区</td><td>서구</td><td>Seo</td><td>256</td><td>226–228</td><td><code>22717</code></td></tr>
    <tr><td>南洞区</td><td>남동구</td><td>Namdong</td><td>201</td><td>215–217</td><td><code>21624</code></td></tr>
    <tr><td>富平区</td><td>부평구</td><td>Bupyeong</td><td>161</td><td>213–214</td><td><code>21388</code></td></tr>
    <tr><td>弥邹忽区</td><td>미추홀구</td><td>Micuhol</td><td>144</td><td>221–222</td><td><code>22157</code></td></tr>
    <tr><td>桂阳区</td><td>계양구</td><td>Gyeyang</td><td>130</td><td>210–211</td><td><code>21056</code></td></tr>
    <tr><td>延寿区</td><td>연수구</td><td>Yeonsu</td><td>119</td><td>219–220</td><td><code>21970</code></td></tr>
    <tr><td>中区</td><td>중구</td><td>Jung</td><td>109</td><td>223–224</td><td><code>22409</code></td></tr>
    <tr><td>东区</td><td>동구</td><td>Dong</td><td>76</td><td>225</td><td><code>22541</code></td></tr>
    <tr><td>江华邑</td><td>강화읍</td><td>Ganghwaeup</td><td>18</td><td>230</td><td><code>23031</code></td></tr>
    <tr><td>德积面</td><td>덕적면</td><td>Deokjeokmyeon</td><td>8</td><td>231</td><td><code>23132</code></td></tr>
    <tr><td>北岛面</td><td>북도면</td><td>Bukdomyeon</td><td>7</td><td>231</td><td><code>23113</code></td></tr>
    <tr><td>仙源面</td><td>선원면</td><td>Seonwonmyeon</td><td>7</td><td>230</td><td><code>23040</code></td></tr>
    <tr><td>灵兴面</td><td>영흥면</td><td>Yeongheungmyeon</td><td>7</td><td>231</td><td><code>23119</code></td></tr>
    <tr><td>吉祥面</td><td>길상면</td><td>Gilsangmyeon</td><td>6</td><td>230</td><td><code>23049</code></td></tr>
    <tr><td>白翎面</td><td>백령면</td><td>Baekryeongmyeon</td><td>5</td><td>231</td><td><code>23103</code></td></tr>
    <tr><td>佛恩面</td><td>불은면</td><td>Buleunmyeon</td><td>5</td><td>230</td><td><code>23046</code></td></tr>
    <tr><td>三山面</td><td>삼산면</td><td>Samsanmyeon</td><td>5</td><td>230</td><td><code>23005</code></td></tr>
    <tr><td>良道面</td><td>양도면</td><td>Yangdomyeon</td><td>5</td><td>230</td><td><code>23056</code></td></tr>
    <tr><td>紫月面</td><td>자월면</td><td>Jawolmyeon</td><td>5</td><td>231</td><td><code>23125</code></td></tr>
    <tr><td>河岾面</td><td>하점면</td><td>Hajeommyeon</td><td>5</td><td>230</td><td><code>23015</code></td></tr>
    <tr><td>华道面</td><td>화도면</td><td>Hwadomyeon</td><td>5</td><td>230</td><td><code>23062</code></td></tr>
    <tr><td>乔洞面</td><td>교동면</td><td>Gyodongmyeon</td><td>4</td><td>230</td><td><code>23002</code></td></tr>
    <tr><td>内可面</td><td>내가면</td><td>Naegamyeon</td><td>3</td><td>230</td><td><code>23054</code></td></tr>
    <tr><td>松海面</td><td>송해면</td><td>Songhaemyeon</td><td>3</td><td>230</td><td><code>23020</code></td></tr>
    <tr><td>两寺面</td><td>양사면</td><td>Yangsamyeon</td><td>3</td><td>230</td><td><code>23011</code></td></tr>
    <tr><td>延坪面</td><td>연평면</td><td>Yeonpyeongmyeon</td><td>3</td><td>231</td><td><code>23108</code></td></tr>
    <tr><td>大青面</td><td>대청면</td><td>Daeceongmyeon</td><td>2</td><td>231</td><td><code>23105</code></td></tr>
    <tr><td>西岛面</td><td>서도면</td><td>Seodomyeon</td><td>2</td><td>230</td><td><code>23008</code></td></tr>
  </tbody>
</table>
</div>

### 京畿道（경기도）· 6,155 个邮编 · 177 个地名 · 前两位 10、11、12、13、14、15、16、17、18

<div data-lazy-table="5"></div>

### 庆尚北道（경상북도）· 3,168 个邮编 · 244 个地名 · 前两位 36、37、38、39、40

<div data-lazy-table="6"></div>

### 大邱广域市（대구광역시）· 1,494 个邮编 · 16 个地名 · 前两位 41、42、43

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>寿城区</td><td>수성구</td><td>Suseong</td><td>288</td><td>420–422</td><td><code>42084</code></td></tr>
    <tr><td>东区</td><td>동구</td><td>Dong</td><td>270</td><td>410–412</td><td><code>41138</code></td></tr>
    <tr><td>达西区</td><td>달서구</td><td>Dalseo</td><td>243</td><td>426–428</td><td><code>42727</code></td></tr>
    <tr><td>北区</td><td>북구</td><td>Buk</td><td>200</td><td>414–415</td><td><code>41478</code></td></tr>
    <tr><td>西区</td><td>서구</td><td>Seo</td><td>173</td><td>417–418</td><td><code>41775</code></td></tr>
    <tr><td>南区</td><td>남구</td><td>Nam</td><td>116</td><td>424–425</td><td><code>42421</code></td></tr>
    <tr><td>中区</td><td>중구</td><td>Jung</td><td>79</td><td>419</td><td><code>41936</code></td></tr>
    <tr><td>花园邑</td><td>화원읍</td><td>Hwawoneup</td><td>27</td><td>429</td><td><code>42947</code></td></tr>
    <tr><td>多斯邑</td><td>다사읍</td><td>Dasaeup</td><td>25</td><td>429</td><td><code>42930</code></td></tr>
    <tr><td>玄风邑</td><td>현풍읍</td><td>Hyeonpungeup</td><td>20</td><td>429–430</td><td><code>43004</code></td></tr>
    <tr><td>儒家邑</td><td>유가읍</td><td>Yugaeup</td><td>17</td><td>429–430</td><td><code>43021</code></td></tr>
    <tr><td>论工邑</td><td>논공읍</td><td>Nongongeup</td><td>14</td><td>429</td><td><code>42980</code></td></tr>
    <tr><td>嘉昌面</td><td>가창면</td><td>Gacangmyeon</td><td>10</td><td>429</td><td><code>42938</code></td></tr>
    <tr><td>求智面</td><td>구지면</td><td>Gujimyeon</td><td>10</td><td>429–430</td><td><code>43009</code></td></tr>
    <tr><td>玉浦邑</td><td>옥포읍</td><td>Okpoeup</td><td>8</td><td>429</td><td><code>42970</code></td></tr>
    <tr><td>河滨面</td><td>하빈면</td><td>Habinmyeon</td><td>6</td><td>429</td><td><code>42903</code></td></tr>
  </tbody>
</table>
</div>

### 全罗南道（전라남도）· 1,920 个邮编 · 226 个地名 · 前两位 57、58、59

<div data-lazy-table="7"></div>

### 光州广域市（광주광역시）· 1,003 个邮编 · 5 个地名 · 前两位 61、62

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>北区</td><td>북구</td><td>Buk</td><td>274</td><td>610–612</td><td><code>61119</code></td></tr>
    <tr><td>光山区</td><td>광산구</td><td>Gwangsan</td><td>267</td><td>622–624</td><td><code>62334</code></td></tr>
    <tr><td>西区</td><td>서구</td><td>Seo</td><td>179</td><td>619–620</td><td><code>62024</code></td></tr>
    <tr><td>南区</td><td>남구</td><td>Nam</td><td>169</td><td>616–617</td><td><code>61724</code></td></tr>
    <tr><td>东区</td><td>동구</td><td>Dong</td><td>114</td><td>614–615</td><td><code>61452</code></td></tr>
  </tbody>
</table>
</div>

### 大田广域市（대전광역시）· 1,106 个邮编 · 5 个地名 · 前两位 34、35

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>中区</td><td>중구</td><td>Jung</td><td>287</td><td>348–350</td><td><code>34955</code></td></tr>
    <tr><td>儒城区</td><td>유성구</td><td>Yuseong</td><td>233</td><td>340–342</td><td><code>34118</code></td></tr>
    <tr><td>西区</td><td>서구</td><td>Seo</td><td>229</td><td>352–354</td><td><code>35344</code></td></tr>
    <tr><td>东区</td><td>동구</td><td>Dong</td><td>212</td><td>345–347</td><td><code>34648</code></td></tr>
    <tr><td>大德区</td><td>대덕구</td><td>Daedeok</td><td>145</td><td>343–344</td><td><code>34353</code></td></tr>
  </tbody>
</table>
</div>

### 庆尚南道（경상남도）· 2,334 个邮编 · 206 个地名 · 前两位 50、51、52、53

<div data-lazy-table="8"></div>

### 蔚山广域市（울산광역시）· 628 个邮编 · 16 个地名 · 前两位 44、45

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>南区</td><td>남구</td><td>Nam</td><td>188</td><td>446–447</td><td><code>44678</code></td></tr>
    <tr><td>中区</td><td>중구</td><td>Jung</td><td>143</td><td>444–445</td><td><code>44428</code></td></tr>
    <tr><td>东区</td><td>동구</td><td>Dong</td><td>116</td><td>440–441</td><td><code>44050</code></td></tr>
    <tr><td>北区</td><td>북구</td><td>Buk</td><td>65</td><td>442</td><td><code>44236</code></td></tr>
    <tr><td>温山邑</td><td>온산읍</td><td>Onsaneup</td><td>23</td><td>449–450</td><td><code>44998</code></td></tr>
    <tr><td>凡西邑</td><td>범서읍</td><td>Beomseoeup</td><td>18</td><td>449</td><td><code>44923</code></td></tr>
    <tr><td>彦阳邑</td><td>언양읍</td><td>Eonyangeup</td><td>14</td><td>449</td><td><code>44939</code></td></tr>
    <tr><td>温阳邑</td><td>온양읍</td><td>Onyangeup</td><td>14</td><td>449–450</td><td><code>44973</code></td></tr>
    <tr><td>青粱邑</td><td>청량읍</td><td>Ceongryangeup</td><td>13</td><td>449</td><td><code>44983</code></td></tr>
    <tr><td>上北面</td><td>상북면</td><td>Sangbukmyeon</td><td>11</td><td>449</td><td><code>44905</code></td></tr>
    <tr><td>三南面</td><td>삼남면</td><td>Samnammyeon</td><td>8</td><td>449</td><td><code>44951</code></td></tr>
    <tr><td>斗西面</td><td>두서면</td><td>Duseomyeon</td><td>6</td><td>449</td><td><code>44911</code></td></tr>
    <tr><td>三同面</td><td>삼동면</td><td>Samdongmyeon</td><td>6</td><td>449</td><td><code>44957</code></td></tr>
    <tr><td>熊村面</td><td>웅촌면</td><td>Ungconmyeon</td><td>6</td><td>449</td><td><code>44966</code></td></tr>
    <tr><td>斗东面</td><td>두동면</td><td>Dudongmyeon</td><td>5</td><td>449</td><td><code>44915</code></td></tr>
    <tr><td>西生面</td><td>서생면</td><td>Seosaengmyeon</td><td>4</td><td>450</td><td><code>45014</code></td></tr>
  </tbody>
</table>
</div>

### 世宗特别自治市（세종특별자치시）· 142 个邮编 · 11 个地名 · 前两位 30

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>中文地名</th><th>韩文地名</th><th>英文转写</th><th>邮编数</th><th>三位号段</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td>世宗特别自治市</td><td>세종특별자치시</td><td>Sejongteukbyeoljacisi</td><td>42</td><td>300–301</td><td><code>30062</code></td></tr>
    <tr><td>鸟致院邑</td><td>조치원읍</td><td>Jociwoneup</td><td>27</td><td>300</td><td><code>30029</code></td></tr>
    <tr><td>演技面</td><td>연기면</td><td>Yeongimyeon</td><td>16</td><td>300–301</td><td><code>30095</code></td></tr>
    <tr><td>金南面</td><td>금남면</td><td>Geumnammyeon</td><td>14</td><td>300–301</td><td><code>30079</code></td></tr>
    <tr><td>恋书面</td><td>연서면</td><td>Yeonseomyeon</td><td>11</td><td>300</td><td><code>30043</code></td></tr>
    <tr><td>莲洞面</td><td>연동면</td><td>Yeondongmyeon</td><td>10</td><td>300–301</td><td><code>30132</code></td></tr>
    <tr><td>富强面</td><td>부강면</td><td>Bugangmyeon</td><td>9</td><td>300</td><td><code>30075</code></td></tr>
    <tr><td>将军面</td><td>장군면</td><td>Janggunmyeon</td><td>7</td><td>300</td><td><code>30052</code></td></tr>
    <tr><td>全东面</td><td>전동면</td><td>Jeondongmyeon</td><td>6</td><td>300</td><td><code>30013</code></td></tr>
    <tr><td>全义面</td><td>전의면</td><td>Jeonuimyeon</td><td>6</td><td>300</td><td><code>30006</code></td></tr>
    <tr><td>小井面</td><td>소정면</td><td>Sojeongmyeon</td><td>4</td><td>300</td><td><code>30005</code></td></tr>
  </tbody>
</table>
</div>

## 常见问题 FAQ

<details>
<summary>Q: 韩国邮编为什么从 6 位变成 5 位？</summary>

2015 年 8 月 1 日，韩国把旧「3+3」六位邮编换成 5 位「国家基础区域号码」（국가기초구역번호）。旧制按行政区划与邮政局辖区编号，新制按投递路线划出基础区域，便于自动分拣与快递末端配送；5 位也比 6 位更短、更好记。

</details>

<details>
<summary>Q: 邮编前两位就是道市行政代码吗？</summary>

不是。前两位是邮政号段，恰好把 17 个道市各分到独立区间，所以查起来很直观；但行政代码（如首尔 11、釜山 26）是另一套体系，两套数字不能混用。

</details>

<details>
<summary>Q: `06236` 这样的 5 位码能定位到门牌吗？</summary>

不能到门牌。5 位码对应一个基础区域，通常是一个洞、里或街区的若干号段，精度到街区级。门牌坐标需要地址库或空间数据。

</details>

<details>
<summary>Q: 为什么所有首尔邮编都以 0 开头？</summary>

首尔特别市占用 `01–08` 两位号段，所以首尔的 5 位邮编第一位都是 0，例如 `06236`、`01000`。存数据库时不要用整数类型，否则前导 0 会丢失。

</details>

<details>
<summary>Q: 韩国邮编和朝鲜邮编一样吗？</summary>

不一样。韩国是 5 位纯数字；朝鲜也使用 5 位数字邮编但号段体系独立。跨境寄件必须写清国名（South Korea / Republic of Korea）。

</details>

<details>
<summary>Q: 这份数据是哪一年的？</summary>

快照为 2026-12-23（GeoNames KR，2026 年 12 月），共 34,249 个唯一 5 位邮编。邮编会随基础区域调整而变化，正式寄件与地址校验请以 [韩国邮政（Korea Post）邮编查询](https://www.epost.go.kr/search/zipcode/zipcodeSearch.postal) 为准。

</details>

## 七、数据来源与核对

- 数据：GeoNames KR（CC BY 4.0，`download.geonames.org/export/zip/KR.zip`），快照 2026-12-23，共 34,249 个唯一 5 位邮编、1,540 个地名。
- 口径：按 GeoNames 的 `admin1`（道市）与 `place`（地名，市·郡·区与邑·面混合口径）聚合；一个 5 位邮编只归属一个道市，无跨道共享；代表邮编取最靠近该地名/道市邮编重心的 5 位码（同距取最小）。
- 边界：互动地图用站内 `kor-regions` 的 17 个道市 WGS84 边界（GADM 4.1）；地名汉字对照取自 libhangul 汉字表（地名条目）并转简体，个别新设区名按通行译法补齐。
- 韩国 2015 年启用 5 位基础区域号码，旧 6 位邮编不再使用。快照不等于实时数据，寄件以韩国邮政官网为准。

## 八、延伸阅读

- [韩国邮政编码互动地图](/maps/korea-postal-codes)：17 个道市按六大圈域着色，输入 5 位邮编、两位号段或地名即可定位，点开一个道市看它的地名与邮编段。
- [韩国行政区划地图](/maps/kor-regions)：17 个道市与 229 个市/郡/区的行政边界，可与本图的邮编分区对照。
- [日本邮政编码表](/learn/japan-postal-codes)：7 位 3+4 邮编，按都道府县、市区町村汇总。
- [全国邮政编码表](/learn/china-postal-codes)：中国 6 位邮编与九大邮区。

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
