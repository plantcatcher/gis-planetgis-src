---
slug: uk-postcodes
title: 英国邮政编码表（1,779,666 个 postcode）：按邮政区、外向码查询
summary: 英国 121 个邮政区与 2,953 个外向码的 postcode 全表，讲清外向码与内向码的写法、六种格式、伦敦八大中心邮政区，以及与中美日邮编的差别。
date: 2026-12-07
updated: 2026-12-07
category: 地理基础
subject: 人文地理
tags: 英国邮政编码,英国邮编,UK postcode,postcode,外向码,内向码,邮编查询,地理编码
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-07-learn-uk-postcodes-cover.jpg
tableSearch: true
tableSearchPlaceholder: 输入 postcode、外向码或城市，如 SW1A / Manchester / BT
---

> 数据快照：**2026-12-07**（ONSPD 2025 年 11 月版镜像）。收录英国 **1,779,666 个** postcode，覆盖 **121 个**邮政区（postal area）与 **2,953 个**外向码（outward code）。顶部搜索框可输入完整邮编（如 `SW1A 1AA`）、外向码（如 `SW1A`）或城市名（如 `Manchester`）。

> 想看成图？打开[英国邮政编码互动地图](/maps/uk-postcodes)：121 个邮政区按地理分组着色，输入邮编即可定位；点开一个邮政区还能看它的外向码列表。

## 一、英国 postcode 怎么读

英国邮编叫 **postcode**，写法是「外向码 + 空格 + 内向码」，例如 `SW1A 1AA`。前半段指投递区，后半段指区内具体地址。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>写法</th><th>位数</th><th>含义</th><th>例子</th></tr>
  </thead>
  <tbody>
    <tr><td><code>A9 9AA</code></td><td>5 位</td><td>邮政区 + 区号 + 内向码</td><td><code>M1 1AA</code></td></tr>
    <tr><td><code>A99 9AA</code></td><td>6 位</td><td>两位数字邮区</td><td><code>M12 1AA</code></td></tr>
    <tr><td><code>AA9 9AA</code></td><td>6 位</td><td>两位字母邮政区</td><td><code>SW1 1AA</code></td></tr>
    <tr><td><code>AA99 9AA</code></td><td>7 位</td><td>两位字母 + 两位数字</td><td><code>SW10 1AA</code></td></tr>
    <tr><td><code>A9A 9AA</code></td><td>6 位</td><td>伦敦中心区的字母变体</td><td><code>W1A 1AA</code></td></tr>
    <tr><td><code>AA9A 9AA</code></td><td>7 位</td><td>最复杂的格式</td><td><code>SW1A 1AA</code></td></tr>
  </tbody>
</table>
</div>

**三段概念要分清：**

- **邮政区（postal area）**：外向码里的字母部分，如 `SW`、`M`、`BT`。英国全国 121 个。伦敦拆得最细，`EC`、`WC`、`N`、`NW`、`E`、`W`、`SE`、`SW` 八个区都在市中心。
- **外向码（outward code）**：空格前的整段，如 `SW1A`、`M12`。也叫 postal district，全国 2,953 个。本表按它逐条列出。
- **内向码（inward code）**：空格后的三位，固定是「1 位数字 + 2 位字母」，如 `1AA`。它把范围缩到约 15 户地址或一栋楼。

**四个常见误区：**

- **空格不能丢**。`SW1A1AA` 在多数系统里查不到，正确写法是 `SW1A 1AA`。大小写不敏感，但导出时别转成全小写再丢空格。
- **字母有排布规律**。内向码末两位只用 `AA` 到 `ZZ` 的一个子集，且 `CIKMOV` 很少出现，避免与数字混淆。
- **postcode 不等于行政区**。邮政区按投递网络划，常跨郡界；同一个镇可能分属两个邮政区。做 GIS 分析时不能拿它直接当行政边界。
- **不是英国所有邮件都有地理邮编**。海外领地用各自体系；`BF`、`BV`、`BX` 是非地理代码，另有专用号码。

## 二、七大地理分组

本页与互动地图用同一套分组：伦敦单列，英格兰按纬度粗分南、中、北，再加苏格兰、威尔士、北爱尔兰。这是**为浏览方便的编辑分组**，不是英国官方统计口径。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>分组</th><th>邮政区数</th><th>postcode 数</th><th>外向码数</th></tr>
  </thead>
  <tbody>
    <tr><td>伦敦</td><td>20</td><td>217,835</td><td>349</td></tr>
    <tr><td>英格兰南部</td><td>30</td><td>487,408</td><td>717</td></tr>
    <tr><td>英格兰中部</td><td>27</td><td>501,858</td><td>732</td></tr>
    <tr><td>英格兰北部</td><td>22</td><td>296,701</td><td>435</td></tr>
    <tr><td>苏格兰</td><td>16</td><td>162,411</td><td>454</td></tr>
    <tr><td>威尔士</td><td>5</td><td>83,172</td><td>185</td></tr>
    <tr><td>北爱尔兰</td><td>1</td><td>30,281</td><td>81</td></tr>
  </tbody>
</table>
</div>

## 三、121 个邮政区对照表

`代表邮编` 取该邮政区字母序最小的一条完整 postcode。`邮编数` 与 `外向码数` 由快照实测。

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>代码</th><th>中文地名</th><th>英文名</th><th>分组</th><th>邮编数</th><th>外向码数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BR</code></td><td>布罗姆利</td><td>Bromley</td><td>伦敦</td><td>6,773</td><td>8</td><td><code>BR1 1AA</code></td></tr>
    <tr><td><code>CR</code></td><td>克罗伊登</td><td>Croydon</td><td>伦敦</td><td>8,016</td><td>10</td><td><code>CR0 0AA</code></td></tr>
    <tr><td><code>DA</code></td><td>达特福德</td><td>Dartford</td><td>伦敦</td><td>9,206</td><td>18</td><td><code>DA1 1AA</code></td></tr>
    <tr><td><code>E</code></td><td>东伦敦</td><td>East London</td><td>伦敦</td><td>17,009</td><td>22</td><td><code>E1 0AA</code></td></tr>
    <tr><td><code>EC</code></td><td>中东部伦敦</td><td>East Central London</td><td>伦敦</td><td>3,563</td><td>27</td><td><code>EC1A 1AA</code></td></tr>
    <tr><td><code>EN</code></td><td>恩菲尔德</td><td>Enfield</td><td>伦敦</td><td>8,541</td><td>12</td><td><code>EN1 1AA</code></td></tr>
    <tr><td><code>HA</code></td><td>哈罗</td><td>Harrow</td><td>伦敦</td><td>10,248</td><td>10</td><td><code>HA0 1AB</code></td></tr>
    <tr><td><code>IG</code></td><td>伊尔福德</td><td>Ilford</td><td>伦敦</td><td>6,103</td><td>11</td><td><code>IG1 1AR</code></td></tr>
    <tr><td><code>KT</code></td><td>泰晤士河畔金斯顿</td><td>Kingston upon Thames</td><td>伦敦</td><td>14,273</td><td>24</td><td><code>KT1 1AE</code></td></tr>
    <tr><td><code>N</code></td><td>北伦敦</td><td>North London</td><td>伦敦</td><td>17,672</td><td>25</td><td><code>N1 0AA</code></td></tr>
    <tr><td><code>NW</code></td><td>西北伦敦</td><td>North West London</td><td>伦敦</td><td>14,268</td><td>13</td><td><code>NW1 0AA</code></td></tr>
    <tr><td><code>RM</code></td><td>罗姆福德</td><td>Romford</td><td>伦敦</td><td>10,007</td><td>20</td><td><code>RM1 1AA</code></td></tr>
    <tr><td><code>SE</code></td><td>东南伦敦</td><td>South East London</td><td>伦敦</td><td>20,985</td><td>29</td><td><code>SE1 0AA</code></td></tr>
    <tr><td><code>SM</code></td><td>萨顿</td><td>Sutton</td><td>伦敦</td><td>4,330</td><td>7</td><td><code>SM1 1AA</code></td></tr>
    <tr><td><code>SW</code></td><td>西南伦敦</td><td>South West London</td><td>伦敦</td><td>20,097</td><td>28</td><td><code>SW10 0AA</code></td></tr>
    <tr><td><code>TW</code></td><td>特威克纳姆</td><td>Twickenham</td><td>伦敦</td><td>11,125</td><td>21</td><td><code>TW1 1AA</code></td></tr>
    <tr><td><code>UB</code></td><td>阿克斯布里奇</td><td>Uxbridge</td><td>伦敦</td><td>7,216</td><td>12</td><td><code>UB1 1AL</code></td></tr>
    <tr><td><code>W</code></td><td>西伦敦</td><td>West London</td><td>伦敦</td><td>18,469</td><td>26</td><td><code>W10 4AA</code></td></tr>
    <tr><td><code>WC</code></td><td>中西部伦敦</td><td>West Central London</td><td>伦敦</td><td>2,540</td><td>14</td><td><code>WC1A 1AB</code></td></tr>
    <tr><td><code>WD</code></td><td>沃特福德</td><td>Watford</td><td>伦敦</td><td>7,394</td><td>12</td><td><code>WD17 1AA</code></td></tr>
    <tr><td><code>AL</code></td><td>圣奥尔本斯</td><td>St Albans</td><td>英格兰南部</td><td>7,795</td><td>10</td><td><code>AL1 1AG</code></td></tr>
    <tr><td><code>BA</code></td><td>巴斯</td><td>Bath</td><td>英格兰南部</td><td>15,498</td><td>19</td><td><code>BA1 0AH</code></td></tr>
    <tr><td><code>BH</code></td><td>伯恩茅斯</td><td>Bournemouth</td><td>英格兰南部</td><td>15,274</td><td>26</td><td><code>BH1 1AA</code></td></tr>
    <tr><td><code>BN</code></td><td>布莱顿</td><td>Brighton</td><td>英格兰南部</td><td>22,629</td><td>37</td><td><code>BN1 1AA</code></td></tr>
    <tr><td><code>BS</code></td><td>布里斯托尔</td><td>Bristol</td><td>英格兰南部</td><td>27,468</td><td>39</td><td><code>BS1 1AD</code></td></tr>
    <tr><td><code>CM</code></td><td>切尔姆斯福德</td><td>Chelmsford</td><td>英格兰南部</td><td>18,669</td><td>28</td><td><code>CM0 7AA</code></td></tr>
    <tr><td><code>CO</code></td><td>科尔切斯特</td><td>Colchester</td><td>英格兰南部</td><td>13,744</td><td>16</td><td><code>CO1 1AA</code></td></tr>
    <tr><td><code>CT</code></td><td>坎特伯雷</td><td>Canterbury</td><td>英格兰南部</td><td>15,372</td><td>22</td><td><code>CT1 1AA</code></td></tr>
    <tr><td><code>DT</code></td><td>多切斯特</td><td>Dorchester</td><td>英格兰南部</td><td>7,964</td><td>11</td><td><code>DT1 1AA</code></td></tr>
    <tr><td><code>EX</code></td><td>埃克塞特</td><td>Exeter</td><td>英格兰南部</td><td>22,942</td><td>33</td><td><code>EX1 1AE</code></td></tr>
    <tr><td><code>GL</code></td><td>格洛斯特</td><td>Gloucester</td><td>英格兰南部</td><td>21,660</td><td>27</td><td><code>GL1 1AD</code></td></tr>
    <tr><td><code>GU</code></td><td>吉尔福德</td><td>Guildford</td><td>英格兰南部</td><td>22,607</td><td>38</td><td><code>GU1 1AA</code></td></tr>
    <tr><td><code>HP</code></td><td>赫默尔亨普斯特德</td><td>Hemel Hempstead</td><td>英格兰南部</td><td>14,109</td><td>24</td><td><code>HP1 1AB</code></td></tr>
    <tr><td><code>LU</code></td><td>卢顿</td><td>Luton</td><td>英格兰南部</td><td>6,468</td><td>7</td><td><code>LU1 1AA</code></td></tr>
    <tr><td><code>ME</code></td><td>梅德斯通</td><td>Maidstone</td><td>英格兰南部</td><td>17,279</td><td>20</td><td><code>ME1 1AA</code></td></tr>
    <tr><td><code>OX</code></td><td>牛津</td><td>Oxford</td><td>英格兰南部</td><td>20,560</td><td>26</td><td><code>OX1 1AA</code></td></tr>
    <tr><td><code>PL</code></td><td>普利茅斯</td><td>Plymouth</td><td>英格兰南部</td><td>17,899</td><td>36</td><td><code>PL1 1AE</code></td></tr>
    <tr><td><code>PO</code></td><td>朴次茅斯</td><td>Portsmouth</td><td>英格兰南部</td><td>24,491</td><td>35</td><td><code>PO1 1AA</code></td></tr>
    <tr><td><code>RG</code></td><td>雷丁</td><td>Reading</td><td>英格兰南部</td><td>23,839</td><td>30</td><td><code>RG1 1AF</code></td></tr>
    <tr><td><code>RH</code></td><td>雷德希尔</td><td>Redhill</td><td>英格兰南部</td><td>16,339</td><td>21</td><td><code>RH1 1AA</code></td></tr>
    <tr><td><code>SG</code></td><td>史蒂文尼奇</td><td>Stevenage</td><td>英格兰南部</td><td>12,134</td><td>19</td><td><code>SG1 1AA</code></td></tr>
    <tr><td><code>SL</code></td><td>斯劳</td><td>Slough</td><td>英格兰南部</td><td>10,681</td><td>12</td><td><code>SL0 0AA</code></td></tr>
    <tr><td><code>SN</code></td><td>斯温顿</td><td>Swindon</td><td>英格兰南部</td><td>14,718</td><td>21</td><td><code>SN1 1AE</code></td></tr>
    <tr><td><code>SO</code></td><td>南安普敦</td><td>Southampton</td><td>英格兰南部</td><td>18,621</td><td>25</td><td><code>SO14 0AA</code></td></tr>
    <tr><td><code>SP</code></td><td>索尔兹伯里</td><td>Salisbury</td><td>英格兰南部</td><td>8,761</td><td>11</td><td><code>SP1 1AD</code></td></tr>
    <tr><td><code>SS</code></td><td>滨海绍森德</td><td>Southend-on-Sea</td><td>英格兰南部</td><td>11,979</td><td>19</td><td><code>SS0 0AA</code></td></tr>
    <tr><td><code>TA</code></td><td>汤顿</td><td>Taunton</td><td>英格兰南部</td><td>12,056</td><td>24</td><td><code>TA1 1AA</code></td></tr>
    <tr><td><code>TN</code></td><td>汤布里奇</td><td>Tonbridge</td><td>英格兰南部</td><td>23,182</td><td>40</td><td><code>TN1 1AB</code></td></tr>
    <tr><td><code>TQ</code></td><td>托基</td><td>Torquay</td><td>英格兰南部</td><td>10,108</td><td>14</td><td><code>TQ1 1AG</code></td></tr>
    <tr><td><code>TR</code></td><td>特鲁罗</td><td>Truro</td><td>英格兰南部</td><td>12,562</td><td>27</td><td><code>TR1 1AA</code></td></tr>
    <tr><td><code>B</code></td><td>伯明翰</td><td>Birmingham</td><td>英格兰中部</td><td>41,888</td><td>78</td><td><code>B1 1AY</code></td></tr>
    <tr><td><code>CB</code></td><td>剑桥</td><td>Cambridge</td><td>英格兰中部</td><td>11,262</td><td>16</td><td><code>CB1 0AG</code></td></tr>
    <tr><td><code>CH</code></td><td>切斯特</td><td>Chester</td><td>英格兰中部</td><td>19,109</td><td>38</td><td><code>CH1 1AB</code></td></tr>
    <tr><td><code>CV</code></td><td>考文垂</td><td>Coventry</td><td>英格兰中部</td><td>21,264</td><td>24</td><td><code>CV1 1AH</code></td></tr>
    <tr><td><code>CW</code></td><td>克鲁</td><td>Crewe</td><td>英格兰中部</td><td>9,873</td><td>13</td><td><code>CW1 2AF</code></td></tr>
    <tr><td><code>DE</code></td><td>德比</td><td>Derby</td><td>英格兰中部</td><td>18,015</td><td>24</td><td><code>DE1 0FD</code></td></tr>
    <tr><td><code>DY</code></td><td>达德利</td><td>Dudley</td><td>英格兰中部</td><td>11,099</td><td>14</td><td><code>DY1 1AE</code></td></tr>
    <tr><td><code>HR</code></td><td>赫里福德</td><td>Hereford</td><td>英格兰中部</td><td>6,524</td><td>9</td><td><code>HR1 1AA</code></td></tr>
    <tr><td><code>IP</code></td><td>伊普斯维奇</td><td>Ipswich</td><td>英格兰中部</td><td>21,905</td><td>34</td><td><code>IP1 1AA</code></td></tr>
    <tr><td><code>L</code></td><td>利物浦</td><td>Liverpool</td><td>英格兰中部</td><td>20,873</td><td>48</td><td><code>L1 0AA</code></td></tr>
    <tr><td><code>LE</code></td><td>莱斯特</td><td>Leicester</td><td>英格兰中部</td><td>23,359</td><td>26</td><td><code>LE1 1AA</code></td></tr>
    <tr><td><code>LN</code></td><td>林肯</td><td>Lincoln</td><td>英格兰中部</td><td>9,580</td><td>13</td><td><code>LN1 1AB</code></td></tr>
    <tr><td><code>M</code></td><td>曼彻斯特</td><td>Manchester</td><td>英格兰中部</td><td>32,428</td><td>46</td><td><code>M1 1AD</code></td></tr>
    <tr><td><code>MK</code></td><td>米尔顿凯恩斯</td><td>Milton Keynes</td><td>英格兰中部</td><td>16,234</td><td>28</td><td><code>MK1 1AS</code></td></tr>
    <tr><td><code>NG</code></td><td>诺丁汉</td><td>Nottingham</td><td>英格兰中部</td><td>29,917</td><td>31</td><td><code>NG1 1AA</code></td></tr>
    <tr><td><code>NN</code></td><td>北安普敦</td><td>Northampton</td><td>英格兰中部</td><td>17,164</td><td>19</td><td><code>NN1 1AF</code></td></tr>
    <tr><td><code>NR</code></td><td>诺里奇</td><td>Norwich</td><td>英格兰中部</td><td>24,315</td><td>36</td><td><code>NR1 1AA</code></td></tr>
    <tr><td><code>PE</code></td><td>彼得伯勒</td><td>Peterborough</td><td>英格兰中部</td><td>27,799</td><td>36</td><td><code>PE1 1AB</code></td></tr>
    <tr><td><code>S</code></td><td>谢菲尔德</td><td>Sheffield</td><td>英格兰中部</td><td>34,529</td><td>52</td><td><code>S1 1AA</code></td></tr>
    <tr><td><code>SK</code></td><td>斯托克波特</td><td>Stockport</td><td>英格兰中部</td><td>16,702</td><td>19</td><td><code>SK1 1AL</code></td></tr>
    <tr><td><code>ST</code></td><td>特伦特河畔斯托克</td><td>Stoke-on-Trent</td><td>英格兰中部</td><td>17,841</td><td>22</td><td><code>ST1 1AF</code></td></tr>
    <tr><td><code>SY</code></td><td>什鲁斯伯里</td><td>Shrewsbury</td><td>英格兰中部</td><td>14,649</td><td>26</td><td><code>SY1 1AD</code></td></tr>
    <tr><td><code>TF</code></td><td>特尔福德</td><td>Telford</td><td>英格兰中部</td><td>7,236</td><td>13</td><td><code>TF1 1AA</code></td></tr>
    <tr><td><code>WA</code></td><td>沃灵顿</td><td>Warrington</td><td>英格兰中部</td><td>18,345</td><td>18</td><td><code>WA1 1AF</code></td></tr>
    <tr><td><code>WR</code></td><td>伍斯特</td><td>Worcester</td><td>英格兰中部</td><td>8,997</td><td>16</td><td><code>WR1 1AA</code></td></tr>
    <tr><td><code>WS</code></td><td>沃尔索尔</td><td>Walsall</td><td>英格兰中部</td><td>10,305</td><td>15</td><td><code>WS1 1AA</code></td></tr>
    <tr><td><code>WV</code></td><td>伍尔弗汉普顿</td><td>Wolverhampton</td><td>英格兰中部</td><td>10,646</td><td>18</td><td><code>WV1 1AA</code></td></tr>
    <tr><td><code>BB</code></td><td>布莱克本</td><td>Blackburn</td><td>英格兰北部</td><td>13,611</td><td>13</td><td><code>BB1 1AE</code></td></tr>
    <tr><td><code>BD</code></td><td>布拉德福德</td><td>Bradford</td><td>英格兰北部</td><td>17,302</td><td>27</td><td><code>BD1 1AF</code></td></tr>
    <tr><td><code>BL</code></td><td>博尔顿</td><td>Bolton</td><td>英格兰北部</td><td>10,407</td><td>12</td><td><code>BL0 0AA</code></td></tr>
    <tr><td><code>CA</code></td><td>卡莱尔</td><td>Carlisle</td><td>英格兰北部</td><td>12,902</td><td>29</td><td><code>CA1 1AA</code></td></tr>
    <tr><td><code>DH</code></td><td>达勒姆</td><td>Durham</td><td>英格兰北部</td><td>9,181</td><td>12</td><td><code>DH1 1AB</code></td></tr>
    <tr><td><code>DL</code></td><td>达灵顿</td><td>Darlington</td><td>英格兰北部</td><td>13,664</td><td>18</td><td><code>DL1 1AA</code></td></tr>
    <tr><td><code>DN</code></td><td>唐卡斯特</td><td>Doncaster</td><td>英格兰北部</td><td>22,382</td><td>32</td><td><code>DN1 1AB</code></td></tr>
    <tr><td><code>FY</code></td><td>布莱克浦</td><td>Blackpool</td><td>英格兰北部</td><td>7,387</td><td>8</td><td><code>FY1 1AN</code></td></tr>
    <tr><td><code>HD</code></td><td>哈德斯菲尔德</td><td>Huddersfield</td><td>英格兰北部</td><td>7,207</td><td>9</td><td><code>HD1 1AA</code></td></tr>
    <tr><td><code>HG</code></td><td>哈罗盖特</td><td>Harrogate</td><td>英格兰北部</td><td>4,528</td><td>5</td><td><code>HG1 1AA</code></td></tr>
    <tr><td><code>HU</code></td><td>赫尔</td><td>Hull</td><td>英格兰北部</td><td>11,390</td><td>20</td><td><code>HU1 1AA</code></td></tr>
    <tr><td><code>HX</code></td><td>哈利法克斯</td><td>Halifax</td><td>英格兰北部</td><td>5,720</td><td>7</td><td><code>HX1 1AA</code></td></tr>
    <tr><td><code>LA</code></td><td>兰开斯特</td><td>Lancaster</td><td>英格兰北部</td><td>11,942</td><td>23</td><td><code>LA1 1AA</code></td></tr>
    <tr><td><code>LS</code></td><td>利兹</td><td>Leeds</td><td>英格兰北部</td><td>22,205</td><td>33</td><td><code>LS1 1AZ</code></td></tr>
    <tr><td><code>NE</code></td><td>纽卡斯尔</td><td>Newcastle upon Tyne</td><td>英格兰北部</td><td>33,880</td><td>64</td><td><code>NE1 1AD</code></td></tr>
    <tr><td><code>OL</code></td><td>奥尔德姆</td><td>Oldham</td><td>英格兰北部</td><td>13,223</td><td>16</td><td><code>OL1 1AA</code></td></tr>
    <tr><td><code>PR</code></td><td>普雷斯顿</td><td>Preston</td><td>英格兰北部</td><td>13,748</td><td>13</td><td><code>PR0 2AA</code></td></tr>
    <tr><td><code>SR</code></td><td>桑德兰</td><td>Sunderland</td><td>英格兰北部</td><td>6,882</td><td>9</td><td><code>SR1 1AE</code></td></tr>
    <tr><td><code>TS</code></td><td>蒂斯河畔</td><td>Teesside</td><td>英格兰北部</td><td>17,871</td><td>29</td><td><code>TS1 1AA</code></td></tr>
    <tr><td><code>WF</code></td><td>韦克菲尔德</td><td>Wakefield</td><td>英格兰北部</td><td>14,745</td><td>18</td><td><code>WF1 1AA</code></td></tr>
    <tr><td><code>WN</code></td><td>威根</td><td>Wigan</td><td>英格兰北部</td><td>7,292</td><td>8</td><td><code>WN1 1AA</code></td></tr>
    <tr><td><code>YO</code></td><td>约克</td><td>York</td><td>英格兰北部</td><td>19,232</td><td>30</td><td><code>YO1 0DQ</code></td></tr>
    <tr><td><code>AB</code></td><td>阿伯丁</td><td>Aberdeen</td><td>苏格兰</td><td>17,405</td><td>34</td><td><code>AB10 1AB</code></td></tr>
    <tr><td><code>DD</code></td><td>邓迪</td><td>Dundee</td><td>苏格兰</td><td>9,130</td><td>11</td><td><code>DD1 1AD</code></td></tr>
    <tr><td><code>DG</code></td><td>邓弗里斯</td><td>Dumfries</td><td>苏格兰</td><td>6,869</td><td>15</td><td><code>DG1 1AA</code></td></tr>
    <tr><td><code>EH</code></td><td>爱丁堡</td><td>Edinburgh</td><td>苏格兰</td><td>25,493</td><td>57</td><td><code>EH1 1AD</code></td></tr>
    <tr><td><code>FK</code></td><td>福尔柯克</td><td>Falkirk</td><td>苏格兰</td><td>7,787</td><td>21</td><td><code>FK1 1AA</code></td></tr>
    <tr><td><code>G</code></td><td>格拉斯哥</td><td>Glasgow</td><td>苏格兰</td><td>32,435</td><td>54</td><td><code>G1 1AB</code></td></tr>
    <tr><td><code>HS</code></td><td>外赫布里底群岛</td><td>Outer Hebrides</td><td>苏格兰</td><td>980</td><td>9</td><td><code>HS1 2AD</code></td></tr>
    <tr><td><code>IV</code></td><td>因弗内斯</td><td>Inverness</td><td>苏格兰</td><td>7,555</td><td>50</td><td><code>IV1 1AD</code></td></tr>
    <tr><td><code>KA</code></td><td>基尔马诺克</td><td>Kilmarnock</td><td>苏格兰</td><td>11,796</td><td>30</td><td><code>KA1 1AD</code></td></tr>
    <tr><td><code>KW</code></td><td>柯克沃尔</td><td>Kirkwall</td><td>苏格兰</td><td>1,853</td><td>16</td><td><code>KW1 4AA</code></td></tr>
    <tr><td><code>KY</code></td><td>柯科迪</td><td>Kirkcaldy</td><td>苏格兰</td><td>10,339</td><td>17</td><td><code>KY1 1AB</code></td></tr>
    <tr><td><code>ML</code></td><td>马瑟韦尔</td><td>Motherwell</td><td>苏格兰</td><td>9,889</td><td>12</td><td><code>ML1 1AA</code></td></tr>
    <tr><td><code>PA</code></td><td>佩斯利</td><td>Paisley</td><td>苏格兰</td><td>9,470</td><td>67</td><td><code>PA1 1AD</code></td></tr>
    <tr><td><code>PH</code></td><td>珀斯</td><td>Perth</td><td>苏格兰</td><td>6,203</td><td>43</td><td><code>PH1 0AA</code></td></tr>
    <tr><td><code>TD</code></td><td>特威德河畔贝里克</td><td>Berwick-upon-Tweed</td><td>苏格兰</td><td>4,546</td><td>15</td><td><code>TD1 1AA</code></td></tr>
    <tr><td><code>ZE</code></td><td>设得兰</td><td>Shetland</td><td>苏格兰</td><td>661</td><td>3</td><td><code>ZE1 0AA</code></td></tr>
    <tr><td><code>CF</code></td><td>加的夫</td><td>Cardiff</td><td>威尔士</td><td>23,448</td><td>39</td><td><code>CF10 1AA</code></td></tr>
    <tr><td><code>LD</code></td><td>兰德林多德威尔斯</td><td>Llandrindod Wells</td><td>威尔士</td><td>2,214</td><td>8</td><td><code>LD1 5AB</code></td></tr>
    <tr><td><code>LL</code></td><td>兰迪德诺</td><td>Llandudno</td><td>威尔士</td><td>20,333</td><td>67</td><td><code>LL11 0EW</code></td></tr>
    <tr><td><code>NP</code></td><td>纽波特</td><td>Newport</td><td>威尔士</td><td>13,891</td><td>18</td><td><code>NP10 0AA</code></td></tr>
    <tr><td><code>SA</code></td><td>斯旺西</td><td>Swansea</td><td>威尔士</td><td>23,286</td><td>53</td><td><code>SA1 1AA</code></td></tr>
    <tr><td><code>BT</code></td><td>贝尔法斯特</td><td>Belfast</td><td>北爱尔兰</td><td>30,281</td><td>81</td><td><code>BT1 1AA</code></td></tr>
  </tbody>
</table>
</div>

## 四、中国、美国、日本、英国邮编对照

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>对比项</th><th>中国</th><th>美国</th><th>日本</th><th>英国</th></tr>
  </thead>
  <tbody>
    <tr><td>基本写法</td><td>6 位数字</td><td>5 位数字（ZIP+4 为 9 位）</td><td>7 位（3+4）</td><td>5—7 位，字母数字混排 + 空格</td></tr>
    <tr><td>编码逻辑</td><td>前 2 位省、后 4 位投递局</td><td>按邮路与分拣中心</td><td>前 3 位集配局、后 4 位町域</td><td>字母定邮政区，数字定投递区</td></tr>
    <tr><td>最细精度</td><td>县区或投递支局</td><td>街区 / 楼栋（ZIP+4）</td><td>町域、丁目</td><td>约 15 户或一栋楼</td></tr>
    <tr><td>是否贴行政界</td><td>大致贴省界</td><td>不贴</td><td>大致贴都道府县</td><td>不贴，常跨郡</td></tr>
    <tr><td>GIS 用途</td><td>最多到县区</td><td>常当近似点</td><td>可作地理编码入口</td><td>点定位精度高，面数据需另找</td></tr>
  </tbody>
</table>
</div>

四者放一起看：**英国的 postcode 精度最高，但结构最复杂**。中国邮编前两位贴省、日本前两位贴都道府县；英国一开头就是字母，伦敦中心还能在字母后塞一个字母（`W1A`、`EC1A`）。代价是正则、数据库字段长度和用户输入容错都要特殊处理。

## 五、各邮政区外向码明细

按邮政区分节，列出全部 2,953 个外向码。查完整 postcode 可在页面顶部搜索框输入城市名或外向码。

### 布罗姆利（BR）· 6,773 个 postcode · 8 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BR1</code></td><td>1,256</td><td><code>BR1 1AA</code></td></tr>
    <tr><td><code>BR6</code></td><td>1,133</td><td><code>BR6 0AA</code></td></tr>
    <tr><td><code>BR3</code></td><td>1,123</td><td><code>BR3 1AB</code></td></tr>
    <tr><td><code>BR2</code></td><td>1,007</td><td><code>BR2 0AA</code></td></tr>
    <tr><td><code>BR5</code></td><td>934</td><td><code>BR5 1AA</code></td></tr>
    <tr><td><code>BR8</code></td><td>488</td><td><code>BR8 7AA</code></td></tr>
    <tr><td><code>BR7</code></td><td>461</td><td><code>BR7 5AB</code></td></tr>
    <tr><td><code>BR4</code></td><td>371</td><td><code>BR4 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 克罗伊登（CR）· 8,016 个 postcode · 10 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CR0</code></td><td>2,792</td><td><code>CR0 0AA</code></td></tr>
    <tr><td><code>CR2</code></td><td>998</td><td><code>CR2 0AA</code></td></tr>
    <tr><td><code>CR4</code></td><td>912</td><td><code>CR4 1AA</code></td></tr>
    <tr><td><code>CR8</code></td><td>804</td><td><code>CR8 1AA</code></td></tr>
    <tr><td><code>CR3</code></td><td>772</td><td><code>CR3 0AA</code></td></tr>
    <tr><td><code>CR5</code></td><td>701</td><td><code>CR5 1AA</code></td></tr>
    <tr><td><code>CR7</code></td><td>609</td><td><code>CR7 6AA</code></td></tr>
    <tr><td><code>CR6</code></td><td>257</td><td><code>CR6 0BE</code></td></tr>
    <tr><td><code>CR9</code></td><td>125</td><td><code>CR9 0BG</code></td></tr>
    <tr><td><code>CR90</code></td><td>46</td><td><code>CR90 9AB</code></td></tr>
  </tbody>
</table>
</div>

### 达特福德（DA）· 9,206 个 postcode · 18 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DA1</code></td><td>1,264</td><td><code>DA1 1AA</code></td></tr>
    <tr><td><code>DA12</code></td><td>960</td><td><code>DA12 1AA</code></td></tr>
    <tr><td><code>DA11</code></td><td>855</td><td><code>DA11 0AA</code></td></tr>
    <tr><td><code>DA7</code></td><td>673</td><td><code>DA7 4AA</code></td></tr>
    <tr><td><code>DA8</code></td><td>659</td><td><code>DA8 1AB</code></td></tr>
    <tr><td><code>DA16</code></td><td>566</td><td><code>DA16 1AA</code></td></tr>
    <tr><td><code>DA2</code></td><td>516</td><td><code>DA2 6AA</code></td></tr>
    <tr><td><code>DA14</code></td><td>510</td><td><code>DA14 4AA</code></td></tr>
    <tr><td><code>DA15</code></td><td>498</td><td><code>DA15 0BQ</code></td></tr>
    <tr><td><code>DA5</code></td><td>439</td><td><code>DA5 1AA</code></td></tr>
    <tr><td><code>DA13</code></td><td>377</td><td><code>DA13 0AA</code></td></tr>
    <tr><td><code>DA3</code></td><td>355</td><td><code>DA3 7AA</code></td></tr>
    <tr><td><code>DA9</code></td><td>344</td><td><code>DA9 9AA</code></td></tr>
    <tr><td><code>DA17</code></td><td>342</td><td><code>DA17 5AA</code></td></tr>
    <tr><td><code>DA10</code></td><td>287</td><td><code>DA10 0AA</code></td></tr>
    <tr><td><code>DA6</code></td><td>250</td><td><code>DA6 7AA</code></td></tr>
    <tr><td><code>DA4</code></td><td>243</td><td><code>DA4 0AA</code></td></tr>
    <tr><td><code>DA18</code></td><td>68</td><td><code>DA18 4AA</code></td></tr>
  </tbody>
</table>
</div>

### 东伦敦（E）· 17,009 个 postcode · 22 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>E14</code></td><td>1,907</td><td><code>E14 0AA</code></td></tr>
    <tr><td><code>E17</code></td><td>1,534</td><td><code>E17 0AN</code></td></tr>
    <tr><td><code>E1</code></td><td>1,516</td><td><code>E1 0AA</code></td></tr>
    <tr><td><code>E3</code></td><td>1,178</td><td><code>E3 2AA</code></td></tr>
    <tr><td><code>E16</code></td><td>1,072</td><td><code>E16 1AA</code></td></tr>
    <tr><td><code>E2</code></td><td>976</td><td><code>E2 0AA</code></td></tr>
    <tr><td><code>E4</code></td><td>967</td><td><code>E4 0AW</code></td></tr>
    <tr><td><code>E6</code></td><td>902</td><td><code>E6 1AA</code></td></tr>
    <tr><td><code>E11</code></td><td>840</td><td><code>E11 1AA</code></td></tr>
    <tr><td><code>E15</code></td><td>820</td><td><code>E15 1AA</code></td></tr>
    <tr><td><code>E8</code></td><td>730</td><td><code>E8 1AA</code></td></tr>
    <tr><td><code>E9</code></td><td>682</td><td><code>E9 5AA</code></td></tr>
    <tr><td><code>E5</code></td><td>662</td><td><code>E5 0AA</code></td></tr>
    <tr><td><code>E10</code></td><td>603</td><td><code>E10 5AB</code></td></tr>
    <tr><td><code>E13</code></td><td>585</td><td><code>E13 0AA</code></td></tr>
    <tr><td><code>E7</code></td><td>533</td><td><code>E7 0AA</code></td></tr>
    <tr><td><code>E1W</code></td><td>433</td><td><code>E1W 1AA</code></td></tr>
    <tr><td><code>E12</code></td><td>397</td><td><code>E12 5AA</code></td></tr>
    <tr><td><code>E18</code></td><td>364</td><td><code>E18 1AB</code></td></tr>
    <tr><td><code>E20</code></td><td>233</td><td><code>E20 1AA</code></td></tr>
    <tr><td><code>E98</code></td><td>56</td><td><code>E98 1AD</code></td></tr>
    <tr><td><code>E22</code></td><td>19</td><td><code>E22 2AB</code></td></tr>
  </tbody>
</table>
</div>

### 中东部伦敦（EC）· 3,563 个 postcode · 27 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EC1V</code></td><td>482</td><td><code>EC1V 0AA</code></td></tr>
    <tr><td><code>EC2A</code></td><td>337</td><td><code>EC2A 1AE</code></td></tr>
    <tr><td><code>EC1R</code></td><td>265</td><td><code>EC1R 0AA</code></td></tr>
    <tr><td><code>EC1P</code></td><td>261</td><td><code>EC1P 1AD</code></td></tr>
    <tr><td><code>EC1Y</code></td><td>174</td><td><code>EC1Y 0AB</code></td></tr>
    <tr><td><code>EC1M</code></td><td>168</td><td><code>EC1M 3HA</code></td></tr>
    <tr><td><code>EC1A</code></td><td>167</td><td><code>EC1A 1AA</code></td></tr>
    <tr><td><code>EC2M</code></td><td>163</td><td><code>EC2M 1JB</code></td></tr>
    <tr><td><code>EC1N</code></td><td>155</td><td><code>EC1N 2HA</code></td></tr>
    <tr><td><code>EC4Y</code></td><td>123</td><td><code>EC4Y 0AA</code></td></tr>
    <tr><td><code>EC4V</code></td><td>111</td><td><code>EC4V 2AB</code></td></tr>
    <tr><td><code>EC4A</code></td><td>110</td><td><code>EC4A 1AA</code></td></tr>
    <tr><td><code>EC2V</code></td><td>99</td><td><code>EC2V 5AA</code></td></tr>
    <tr><td><code>EC4M</code></td><td>93</td><td><code>EC4M 5AB</code></td></tr>
    <tr><td><code>EC2Y</code></td><td>89</td><td><code>EC2Y 5AG</code></td></tr>
    <tr><td><code>EC3N</code></td><td>81</td><td><code>EC3N 1AB</code></td></tr>
    <tr><td><code>EC3M</code></td><td>79</td><td><code>EC3M 1AA</code></td></tr>
    <tr><td><code>EC3V</code></td><td>79</td><td><code>EC3V 0AA</code></td></tr>
    <tr><td><code>EC3R</code></td><td>78</td><td><code>EC3R 5AA</code></td></tr>
    <tr><td><code>EC2P</code></td><td>71</td><td><code>EC2P 2AP</code></td></tr>
    <tr><td><code>EC2R</code></td><td>71</td><td><code>EC2R 5AA</code></td></tr>
    <tr><td><code>EC4N</code></td><td>68</td><td><code>EC4N 1SA</code></td></tr>
    <tr><td><code>EC3A</code></td><td>66</td><td><code>EC3A 1AT</code></td></tr>
    <tr><td><code>EC4R</code></td><td>56</td><td><code>EC4R 0AN</code></td></tr>
    <tr><td><code>EC2N</code></td><td>46</td><td><code>EC2N 1AP</code></td></tr>
    <tr><td><code>EC4P</code></td><td>45</td><td><code>EC4P 4BF</code></td></tr>
    <tr><td><code>EC3P</code></td><td>26</td><td><code>EC3P 3AS</code></td></tr>
  </tbody>
</table>
</div>

### 恩菲尔德（EN）· 8,541 个 postcode · 12 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EN5</code></td><td>1,045</td><td><code>EN5 1AA</code></td></tr>
    <tr><td><code>EN3</code></td><td>1,003</td><td><code>EN3 4AA</code></td></tr>
    <tr><td><code>EN1</code></td><td>956</td><td><code>EN1 1AA</code></td></tr>
    <tr><td><code>EN8</code></td><td>914</td><td><code>EN8 0AA</code></td></tr>
    <tr><td><code>EN6</code></td><td>872</td><td><code>EN6 1AE</code></td></tr>
    <tr><td><code>EN2</code></td><td>835</td><td><code>EN2 0AA</code></td></tr>
    <tr><td><code>EN9</code></td><td>685</td><td><code>EN9 1AA</code></td></tr>
    <tr><td><code>EN11</code></td><td>659</td><td><code>EN11 0AA</code></td></tr>
    <tr><td><code>EN4</code></td><td>568</td><td><code>EN4 0AA</code></td></tr>
    <tr><td><code>EN7</code></td><td>514</td><td><code>EN7 5AA</code></td></tr>
    <tr><td><code>EN10</code></td><td>432</td><td><code>EN10 6AA</code></td></tr>
    <tr><td><code>EN77</code></td><td>58</td><td><code>EN77 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 哈罗（HA）· 10,248 个 postcode · 10 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HA8</code></td><td>1,400</td><td><code>HA8 0AB</code></td></tr>
    <tr><td><code>HA3</code></td><td>1,261</td><td><code>HA3 0AA</code></td></tr>
    <tr><td><code>HA4</code></td><td>1,135</td><td><code>HA4 0AA</code></td></tr>
    <tr><td><code>HA5</code></td><td>1,095</td><td><code>HA5 1AA</code></td></tr>
    <tr><td><code>HA9</code></td><td>1,006</td><td><code>HA9 0AA</code></td></tr>
    <tr><td><code>HA2</code></td><td>966</td><td><code>HA2 0AA</code></td></tr>
    <tr><td><code>HA1</code></td><td>957</td><td><code>HA1 1AA</code></td></tr>
    <tr><td><code>HA0</code></td><td>862</td><td><code>HA0 1AB</code></td></tr>
    <tr><td><code>HA7</code></td><td>847</td><td><code>HA7 1AA</code></td></tr>
    <tr><td><code>HA6</code></td><td>719</td><td><code>HA6 1AB</code></td></tr>
  </tbody>
</table>
</div>

### 伊尔福德（IG）· 6,103 个 postcode · 11 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>IG11</code></td><td>1,025</td><td><code>IG11 0AA</code></td></tr>
    <tr><td><code>IG1</code></td><td>912</td><td><code>IG1 1AR</code></td></tr>
    <tr><td><code>IG8</code></td><td>793</td><td><code>IG8 0AA</code></td></tr>
    <tr><td><code>IG10</code></td><td>735</td><td><code>IG10 1AD</code></td></tr>
    <tr><td><code>IG6</code></td><td>568</td><td><code>IG6 1AA</code></td></tr>
    <tr><td><code>IG7</code></td><td>499</td><td><code>IG7 4AA</code></td></tr>
    <tr><td><code>IG3</code></td><td>491</td><td><code>IG3 8AA</code></td></tr>
    <tr><td><code>IG2</code></td><td>413</td><td><code>IG2 6AA</code></td></tr>
    <tr><td><code>IG9</code></td><td>291</td><td><code>IG9 5AA</code></td></tr>
    <tr><td><code>IG5</code></td><td>238</td><td><code>IG5 0AA</code></td></tr>
    <tr><td><code>IG4</code></td><td>138</td><td><code>IG4 5AA</code></td></tr>
  </tbody>
</table>
</div>

### 泰晤士河畔金斯顿（KT）· 14,273 个 postcode · 24 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>KT12</code></td><td>1,000</td><td><code>KT12 1AA</code></td></tr>
    <tr><td><code>KT22</code></td><td>900</td><td><code>KT22 0AA</code></td></tr>
    <tr><td><code>KT13</code></td><td>797</td><td><code>KT13 0AA</code></td></tr>
    <tr><td><code>KT15</code></td><td>759</td><td><code>KT15 1AA</code></td></tr>
    <tr><td><code>KT3</code></td><td>751</td><td><code>KT3 3AA</code></td></tr>
    <tr><td><code>KT6</code></td><td>748</td><td><code>KT6 4AA</code></td></tr>
    <tr><td><code>KT17</code></td><td>731</td><td><code>KT17 1AA</code></td></tr>
    <tr><td><code>KT19</code></td><td>729</td><td><code>KT19 0AA</code></td></tr>
    <tr><td><code>KT2</code></td><td>685</td><td><code>KT2 5AA</code></td></tr>
    <tr><td><code>KT1</code></td><td>684</td><td><code>KT1 1AE</code></td></tr>
    <tr><td><code>KT20</code></td><td>671</td><td><code>KT20 5AA</code></td></tr>
    <tr><td><code>KT16</code></td><td>634</td><td><code>KT16 0AA</code></td></tr>
    <tr><td><code>KT10</code></td><td>633</td><td><code>KT10 0AA</code></td></tr>
    <tr><td><code>KT11</code></td><td>525</td><td><code>KT11 1AA</code></td></tr>
    <tr><td><code>KT4</code></td><td>519</td><td><code>KT4 7AA</code></td></tr>
    <tr><td><code>KT18</code></td><td>510</td><td><code>KT18 5AB</code></td></tr>
    <tr><td><code>KT8</code></td><td>434</td><td><code>KT8 0AA</code></td></tr>
    <tr><td><code>KT14</code></td><td>398</td><td><code>KT14 6AA</code></td></tr>
    <tr><td><code>KT9</code></td><td>392</td><td><code>KT9 1AA</code></td></tr>
    <tr><td><code>KT24</code></td><td>388</td><td><code>KT24 5AA</code></td></tr>
    <tr><td><code>KT21</code></td><td>376</td><td><code>KT21 1AA</code></td></tr>
    <tr><td><code>KT23</code></td><td>376</td><td><code>KT23 3AA</code></td></tr>
    <tr><td><code>KT5</code></td><td>374</td><td><code>KT5 8AA</code></td></tr>
    <tr><td><code>KT7</code></td><td>259</td><td><code>KT7 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 北伦敦（N）· 17,672 个 postcode · 25 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>N1</code></td><td>2,293</td><td><code>N1 0AA</code></td></tr>
    <tr><td><code>N17</code></td><td>1,126</td><td><code>N17 0AB</code></td></tr>
    <tr><td><code>N16</code></td><td>1,125</td><td><code>N16 0AA</code></td></tr>
    <tr><td><code>N7</code></td><td>902</td><td><code>N7 0AA</code></td></tr>
    <tr><td><code>N9</code></td><td>879</td><td><code>N9 0AB</code></td></tr>
    <tr><td><code>N4</code></td><td>870</td><td><code>N4 1AA</code></td></tr>
    <tr><td><code>N1P</code></td><td>862</td><td><code>N1P 1AD</code></td></tr>
    <tr><td><code>N22</code></td><td>719</td><td><code>N22 5AA</code></td></tr>
    <tr><td><code>N15</code></td><td>715</td><td><code>N15 3AA</code></td></tr>
    <tr><td><code>N12</code></td><td>698</td><td><code>N12 0AA</code></td></tr>
    <tr><td><code>N8</code></td><td>698</td><td><code>N8 0AA</code></td></tr>
    <tr><td><code>N14</code></td><td>686</td><td><code>N14 4AA</code></td></tr>
    <tr><td><code>N19</code></td><td>642</td><td><code>N19 3AA</code></td></tr>
    <tr><td><code>N3</code></td><td>629</td><td><code>N3 1AA</code></td></tr>
    <tr><td><code>N11</code></td><td>610</td><td><code>N11 1AA</code></td></tr>
    <tr><td><code>N21</code></td><td>561</td><td><code>N21 1AA</code></td></tr>
    <tr><td><code>N18</code></td><td>548</td><td><code>N18 1AA</code></td></tr>
    <tr><td><code>N2</code></td><td>545</td><td><code>N2 0AA</code></td></tr>
    <tr><td><code>N20</code></td><td>534</td><td><code>N20 0AA</code></td></tr>
    <tr><td><code>N13</code></td><td>529</td><td><code>N13 4AA</code></td></tr>
    <tr><td><code>N10</code></td><td>508</td><td><code>N10 1AA</code></td></tr>
    <tr><td><code>N6</code></td><td>494</td><td><code>N6 4AA</code></td></tr>
    <tr><td><code>N5</code></td><td>414</td><td><code>N5 1AB</code></td></tr>
    <tr><td><code>N1C</code></td><td>82</td><td><code>N1C 4AA</code></td></tr>
    <tr><td><code>N81</code></td><td>3</td><td><code>N81 1AB</code></td></tr>
  </tbody>
</table>
</div>

### 西北伦敦（NW）· 14,268 个 postcode · 13 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>NW10</code></td><td>1,848</td><td><code>NW10 0AA</code></td></tr>
    <tr><td><code>NW1</code></td><td>1,662</td><td><code>NW1 0AA</code></td></tr>
    <tr><td><code>NW9</code></td><td>1,484</td><td><code>NW9 0AA</code></td></tr>
    <tr><td><code>NW2</code></td><td>1,331</td><td><code>NW2 1AA</code></td></tr>
    <tr><td><code>NW3</code></td><td>1,317</td><td><code>NW3 1AA</code></td></tr>
    <tr><td><code>NW6</code></td><td>1,295</td><td><code>NW6 1AA</code></td></tr>
    <tr><td><code>NW1W</code></td><td>1,169</td><td><code>NW1W 6AA</code></td></tr>
    <tr><td><code>NW5</code></td><td>896</td><td><code>NW5 1AA</code></td></tr>
    <tr><td><code>NW8</code></td><td>835</td><td><code>NW8 0AA</code></td></tr>
    <tr><td><code>NW11</code></td><td>833</td><td><code>NW11 0AA</code></td></tr>
    <tr><td><code>NW7</code></td><td>803</td><td><code>NW7 0AH</code></td></tr>
    <tr><td><code>NW4</code></td><td>758</td><td><code>NW4 1AA</code></td></tr>
    <tr><td><code>NW26</code></td><td>37</td><td><code>NW26 9FX</code></td></tr>
  </tbody>
</table>
</div>

### 罗姆福德（RM）· 10,007 个 postcode · 20 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>RM3</code></td><td>925</td><td><code>RM3 0AB</code></td></tr>
    <tr><td><code>RM16</code></td><td>698</td><td><code>RM16 2AA</code></td></tr>
    <tr><td><code>RM13</code></td><td>658</td><td><code>RM13 0BE</code></td></tr>
    <tr><td><code>RM12</code></td><td>624</td><td><code>RM12 4AA</code></td></tr>
    <tr><td><code>RM14</code></td><td>618</td><td><code>RM14 1AE</code></td></tr>
    <tr><td><code>RM8</code></td><td>587</td><td><code>RM8 1AA</code></td></tr>
    <tr><td><code>RM10</code></td><td>582</td><td><code>RM10 7AA</code></td></tr>
    <tr><td><code>RM9</code></td><td>575</td><td><code>RM9 4AA</code></td></tr>
    <tr><td><code>RM15</code></td><td>574</td><td><code>RM15 4AA</code></td></tr>
    <tr><td><code>RM11</code></td><td>571</td><td><code>RM11 1AA</code></td></tr>
    <tr><td><code>RM7</code></td><td>570</td><td><code>RM7 0AA</code></td></tr>
    <tr><td><code>RM17</code></td><td>533</td><td><code>RM17 5AA</code></td></tr>
    <tr><td><code>RM6</code></td><td>530</td><td><code>RM6 4AB</code></td></tr>
    <tr><td><code>RM1</code></td><td>517</td><td><code>RM1 1AA</code></td></tr>
    <tr><td><code>RM5</code></td><td>380</td><td><code>RM5 2AA</code></td></tr>
    <tr><td><code>RM18</code></td><td>333</td><td><code>RM18 7AA</code></td></tr>
    <tr><td><code>RM2</code></td><td>268</td><td><code>RM2 5AA</code></td></tr>
    <tr><td><code>RM20</code></td><td>161</td><td><code>RM20 1TX</code></td></tr>
    <tr><td><code>RM4</code></td><td>160</td><td><code>RM4 1AA</code></td></tr>
    <tr><td><code>RM19</code></td><td>143</td><td><code>RM19 1AE</code></td></tr>
  </tbody>
</table>
</div>

### 东南伦敦（SE）· 20,985 个 postcode · 29 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SE1</code></td><td>2,013</td><td><code>SE1 0AA</code></td></tr>
    <tr><td><code>SE18</code></td><td>1,458</td><td><code>SE18 1AA</code></td></tr>
    <tr><td><code>SE9</code></td><td>1,211</td><td><code>SE9 1AA</code></td></tr>
    <tr><td><code>SE15</code></td><td>1,196</td><td><code>SE15 1AA</code></td></tr>
    <tr><td><code>SE16</code></td><td>1,104</td><td><code>SE16 2AA</code></td></tr>
    <tr><td><code>SE1P</code></td><td>928</td><td><code>SE1P 4AA</code></td></tr>
    <tr><td><code>SE5</code></td><td>880</td><td><code>SE5 0AB</code></td></tr>
    <tr><td><code>SE6</code></td><td>860</td><td><code>SE6 1AA</code></td></tr>
    <tr><td><code>SE10</code></td><td>849</td><td><code>SE10 0AA</code></td></tr>
    <tr><td><code>SE3</code></td><td>797</td><td><code>SE3 0AA</code></td></tr>
    <tr><td><code>SE13</code></td><td>733</td><td><code>SE13 5AA</code></td></tr>
    <tr><td><code>SE17</code></td><td>682</td><td><code>SE17 1AA</code></td></tr>
    <tr><td><code>SE25</code></td><td>638</td><td><code>SE25 4AA</code></td></tr>
    <tr><td><code>SE26</code></td><td>627</td><td><code>SE26 4AA</code></td></tr>
    <tr><td><code>SE23</code></td><td>626</td><td><code>SE23 1AA</code></td></tr>
    <tr><td><code>SE19</code></td><td>599</td><td><code>SE19 1AA</code></td></tr>
    <tr><td><code>SE8</code></td><td>589</td><td><code>SE8 3AA</code></td></tr>
    <tr><td><code>SE12</code></td><td>516</td><td><code>SE12 0AA</code></td></tr>
    <tr><td><code>SE22</code></td><td>507</td><td><code>SE22 0AA</code></td></tr>
    <tr><td><code>SE11</code></td><td>496</td><td><code>SE11 4AA</code></td></tr>
    <tr><td><code>SE20</code></td><td>484</td><td><code>SE20 7AA</code></td></tr>
    <tr><td><code>SE2</code></td><td>466</td><td><code>SE2 0AA</code></td></tr>
    <tr><td><code>SE4</code></td><td>465</td><td><code>SE4 1AA</code></td></tr>
    <tr><td><code>SE28</code></td><td>438</td><td><code>SE28 0AB</code></td></tr>
    <tr><td><code>SE7</code></td><td>433</td><td><code>SE7 7AA</code></td></tr>
    <tr><td><code>SE14</code></td><td>420</td><td><code>SE14 5AA</code></td></tr>
    <tr><td><code>SE27</code></td><td>377</td><td><code>SE27 0AA</code></td></tr>
    <tr><td><code>SE21</code></td><td>298</td><td><code>SE21 7AA</code></td></tr>
    <tr><td><code>SE24</code></td><td>295</td><td><code>SE24 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 萨顿（SM）· 4,330 个 postcode · 7 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SM1</code></td><td>847</td><td><code>SM1 1AA</code></td></tr>
    <tr><td><code>SM6</code></td><td>754</td><td><code>SM6 0AA</code></td></tr>
    <tr><td><code>SM5</code></td><td>709</td><td><code>SM5 1AA</code></td></tr>
    <tr><td><code>SM2</code></td><td>591</td><td><code>SM2 5AD</code></td></tr>
    <tr><td><code>SM4</code></td><td>581</td><td><code>SM4 4AB</code></td></tr>
    <tr><td><code>SM7</code></td><td>468</td><td><code>SM7 1AA</code></td></tr>
    <tr><td><code>SM3</code></td><td>380</td><td><code>SM3 8AA</code></td></tr>
  </tbody>
</table>
</div>

### 西南伦敦（SW）· 20,097 个 postcode · 28 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SW19</code></td><td>1,651</td><td><code>SW19 1AA</code></td></tr>
    <tr><td><code>SW11</code></td><td>1,526</td><td><code>SW11 1AA</code></td></tr>
    <tr><td><code>SW6</code></td><td>1,506</td><td><code>SW6 1AA</code></td></tr>
    <tr><td><code>SW16</code></td><td>1,356</td><td><code>SW16 1AA</code></td></tr>
    <tr><td><code>SW18</code></td><td>1,241</td><td><code>SW18 1AA</code></td></tr>
    <tr><td><code>SW15</code></td><td>1,224</td><td><code>SW15 1AA</code></td></tr>
    <tr><td><code>SW2</code></td><td>1,035</td><td><code>SW2 1AA</code></td></tr>
    <tr><td><code>SW17</code></td><td>1,004</td><td><code>SW17 0AA</code></td></tr>
    <tr><td><code>SW9</code></td><td>970</td><td><code>SW9 0AA</code></td></tr>
    <tr><td><code>SW4</code></td><td>936</td><td><code>SW4 0AA</code></td></tr>
    <tr><td><code>SW3</code></td><td>867</td><td><code>SW3 1AB</code></td></tr>
    <tr><td><code>SW8</code></td><td>862</td><td><code>SW8 1AA</code></td></tr>
    <tr><td><code>SW1P</code></td><td>749</td><td><code>SW1P 1AA</code></td></tr>
    <tr><td><code>SW7</code></td><td>638</td><td><code>SW7 1AA</code></td></tr>
    <tr><td><code>SW12</code></td><td>594</td><td><code>SW12 0AA</code></td></tr>
    <tr><td><code>SW1V</code></td><td>572</td><td><code>SW1V 1AA</code></td></tr>
    <tr><td><code>SW20</code></td><td>570</td><td><code>SW20 0AA</code></td></tr>
    <tr><td><code>SW10</code></td><td>467</td><td><code>SW10 0AA</code></td></tr>
    <tr><td><code>SW1X</code></td><td>397</td><td><code>SW1X 0AA</code></td></tr>
    <tr><td><code>SW13</code></td><td>371</td><td><code>SW13 0AA</code></td></tr>
    <tr><td><code>SW14</code></td><td>366</td><td><code>SW14 7AA</code></td></tr>
    <tr><td><code>SW1W</code></td><td>341</td><td><code>SW1W 0AE</code></td></tr>
    <tr><td><code>SW5</code></td><td>306</td><td><code>SW5 0AG</code></td></tr>
    <tr><td><code>SW1Y</code></td><td>180</td><td><code>SW1Y 4AA</code></td></tr>
    <tr><td><code>SW1A</code></td><td>145</td><td><code>SW1A 0AA</code></td></tr>
    <tr><td><code>SW1H</code></td><td>90</td><td><code>SW1H 0AA</code></td></tr>
    <tr><td><code>SW1E</code></td><td>89</td><td><code>SW1E 5BA</code></td></tr>
    <tr><td><code>SW95</code></td><td>44</td><td><code>SW95 9AA</code></td></tr>
  </tbody>
</table>
</div>

### 特威克纳姆（TW）· 11,125 个 postcode · 21 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>TW3</code></td><td>785</td><td><code>TW3 1AA</code></td></tr>
    <tr><td><code>TW7</code></td><td>763</td><td><code>TW7 4AA</code></td></tr>
    <tr><td><code>TW18</code></td><td>745</td><td><code>TW18 1AA</code></td></tr>
    <tr><td><code>TW13</code></td><td>692</td><td><code>TW13 4AA</code></td></tr>
    <tr><td><code>TW1</code></td><td>664</td><td><code>TW1 1AA</code></td></tr>
    <tr><td><code>TW15</code></td><td>661</td><td><code>TW15 1AA</code></td></tr>
    <tr><td><code>TW20</code></td><td>659</td><td><code>TW20 0AA</code></td></tr>
    <tr><td><code>TW9</code></td><td>597</td><td><code>TW9 1AA</code></td></tr>
    <tr><td><code>TW12</code></td><td>561</td><td><code>TW12 1AA</code></td></tr>
    <tr><td><code>TW2</code></td><td>558</td><td><code>TW2 5AA</code></td></tr>
    <tr><td><code>TW11</code></td><td>557</td><td><code>TW11 0AA</code></td></tr>
    <tr><td><code>TW16</code></td><td>539</td><td><code>TW16 5AA</code></td></tr>
    <tr><td><code>TW8</code></td><td>536</td><td><code>TW8 0AE</code></td></tr>
    <tr><td><code>TW10</code></td><td>518</td><td><code>TW10 5AA</code></td></tr>
    <tr><td><code>TW14</code></td><td>477</td><td><code>TW14 0AA</code></td></tr>
    <tr><td><code>TW4</code></td><td>428</td><td><code>TW4 5AA</code></td></tr>
    <tr><td><code>TW17</code></td><td>417</td><td><code>TW17 0AA</code></td></tr>
    <tr><td><code>TW5</code></td><td>401</td><td><code>TW5 0AA</code></td></tr>
    <tr><td><code>TW19</code></td><td>386</td><td><code>TW19 5AA</code></td></tr>
    <tr><td><code>TW6</code></td><td>123</td><td><code>TW6 1AA</code></td></tr>
    <tr><td><code>TW98</code></td><td>58</td><td><code>TW98 7AT</code></td></tr>
  </tbody>
</table>
</div>

### 阿克斯布里奇（UB）· 7,216 个 postcode · 12 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>UB3</code></td><td>993</td><td><code>UB3 1AA</code></td></tr>
    <tr><td><code>UB6</code></td><td>861</td><td><code>UB6 0AA</code></td></tr>
    <tr><td><code>UB5</code></td><td>837</td><td><code>UB5 4AA</code></td></tr>
    <tr><td><code>UB8</code></td><td>821</td><td><code>UB8 1AB</code></td></tr>
    <tr><td><code>UB10</code></td><td>713</td><td><code>UB10 0AA</code></td></tr>
    <tr><td><code>UB4</code></td><td>704</td><td><code>UB4 0AA</code></td></tr>
    <tr><td><code>UB7</code></td><td>631</td><td><code>UB7 0AA</code></td></tr>
    <tr><td><code>UB1</code></td><td>616</td><td><code>UB1 1AL</code></td></tr>
    <tr><td><code>UB2</code></td><td>532</td><td><code>UB2 4AA</code></td></tr>
    <tr><td><code>UB9</code></td><td>431</td><td><code>UB9 4AA</code></td></tr>
    <tr><td><code>UB18</code></td><td>59</td><td><code>UB18 7AT</code></td></tr>
    <tr><td><code>UB11</code></td><td>18</td><td><code>UB11 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 西伦敦（W）· 18,469 个 postcode · 26 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>W3</code></td><td>1,160</td><td><code>W3 0AA</code></td></tr>
    <tr><td><code>W2</code></td><td>1,125</td><td><code>W2 1AB</code></td></tr>
    <tr><td><code>W1U</code></td><td>1,067</td><td><code>W1U 1AT</code></td></tr>
    <tr><td><code>W4</code></td><td>1,020</td><td><code>W4 1AA</code></td></tr>
    <tr><td><code>W5</code></td><td>1,004</td><td><code>W5 1AA</code></td></tr>
    <tr><td><code>W1T</code></td><td>921</td><td><code>W1T 1AF</code></td></tr>
    <tr><td><code>W1K</code></td><td>879</td><td><code>W1K 1AB</code></td></tr>
    <tr><td><code>W12</code></td><td>822</td><td><code>W12 0AA</code></td></tr>
    <tr><td><code>W6</code></td><td>775</td><td><code>W6 0AA</code></td></tr>
    <tr><td><code>W1F</code></td><td>755</td><td><code>W1F 0AA</code></td></tr>
    <tr><td><code>W11</code></td><td>731</td><td><code>W11 1AA</code></td></tr>
    <tr><td><code>W1G</code></td><td>703</td><td><code>W1G 0AB</code></td></tr>
    <tr><td><code>W1D</code></td><td>697</td><td><code>W1D 1AE</code></td></tr>
    <tr><td><code>W10</code></td><td>693</td><td><code>W10 4AA</code></td></tr>
    <tr><td><code>W1H</code></td><td>691</td><td><code>W1H 1AD</code></td></tr>
    <tr><td><code>W8</code></td><td>685</td><td><code>W8 4AA</code></td></tr>
    <tr><td><code>W1J</code></td><td>666</td><td><code>W1J 0AB</code></td></tr>
    <tr><td><code>W14</code></td><td>640</td><td><code>W14 0AA</code></td></tr>
    <tr><td><code>W1W</code></td><td>622</td><td><code>W1W 5AB</code></td></tr>
    <tr><td><code>W13</code></td><td>594</td><td><code>W13 0AA</code></td></tr>
    <tr><td><code>W9</code></td><td>579</td><td><code>W9 1AA</code></td></tr>
    <tr><td><code>W1S</code></td><td>554</td><td><code>W1S 1AA</code></td></tr>
    <tr><td><code>W7</code></td><td>511</td><td><code>W7 1AA</code></td></tr>
    <tr><td><code>W1B</code></td><td>297</td><td><code>W1B 1AA</code></td></tr>
    <tr><td><code>W1C</code></td><td>140</td><td><code>W1C 1AD</code></td></tr>
    <tr><td><code>W1A</code></td><td>138</td><td><code>W1A 0BL</code></td></tr>
  </tbody>
</table>
</div>

### 中西部伦敦（WC）· 2,540 个 postcode · 14 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>WC2H</code></td><td>347</td><td><code>WC2H 0AA</code></td></tr>
    <tr><td><code>WC1X</code></td><td>327</td><td><code>WC1X 0AA</code></td></tr>
    <tr><td><code>WC1H</code></td><td>306</td><td><code>WC1H 0AA</code></td></tr>
    <tr><td><code>WC1N</code></td><td>272</td><td><code>WC1N 1AB</code></td></tr>
    <tr><td><code>WC2B</code></td><td>175</td><td><code>WC2B 4AA</code></td></tr>
    <tr><td><code>WC2E</code></td><td>166</td><td><code>WC2E 7AA</code></td></tr>
    <tr><td><code>WC1B</code></td><td>156</td><td><code>WC1B 3AA</code></td></tr>
    <tr><td><code>WC1A</code></td><td>149</td><td><code>WC1A 1AB</code></td></tr>
    <tr><td><code>WC2N</code></td><td>142</td><td><code>WC2N 4AA</code></td></tr>
    <tr><td><code>WC2A</code></td><td>114</td><td><code>WC2A 1AA</code></td></tr>
    <tr><td><code>WC1E</code></td><td>108</td><td><code>WC1E 6AA</code></td></tr>
    <tr><td><code>WC2R</code></td><td>105</td><td><code>WC2R 0AA</code></td></tr>
    <tr><td><code>WC1V</code></td><td>94</td><td><code>WC1V 6AA</code></td></tr>
    <tr><td><code>WC1R</code></td><td>79</td><td><code>WC1R 4AB</code></td></tr>
  </tbody>
</table>
</div>

### 沃特福德（WD）· 7,394 个 postcode · 12 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>WD3</code></td><td>1,284</td><td><code>WD3 0AJ</code></td></tr>
    <tr><td><code>WD6</code></td><td>1,073</td><td><code>WD6 1AA</code></td></tr>
    <tr><td><code>WD23</code></td><td>768</td><td><code>WD23 1AA</code></td></tr>
    <tr><td><code>WD18</code></td><td>704</td><td><code>WD18 0AA</code></td></tr>
    <tr><td><code>WD19</code></td><td>693</td><td><code>WD19 4AA</code></td></tr>
    <tr><td><code>WD25</code></td><td>687</td><td><code>WD25 0AA</code></td></tr>
    <tr><td><code>WD17</code></td><td>571</td><td><code>WD17 1AA</code></td></tr>
    <tr><td><code>WD24</code></td><td>530</td><td><code>WD24 4AD</code></td></tr>
    <tr><td><code>WD7</code></td><td>428</td><td><code>WD7 0AL</code></td></tr>
    <tr><td><code>WD4</code></td><td>373</td><td><code>WD4 4AG</code></td></tr>
    <tr><td><code>WD5</code></td><td>262</td><td><code>WD5 0AA</code></td></tr>
    <tr><td><code>WD99</code></td><td>21</td><td><code>WD99 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 圣奥尔本斯（AL）· 7,795 个 postcode · 10 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AL1</code></td><td>1,216</td><td><code>AL1 1AG</code></td></tr>
    <tr><td><code>AL5</code></td><td>1,057</td><td><code>AL5 1AA</code></td></tr>
    <tr><td><code>AL3</code></td><td>954</td><td><code>AL3 4AA</code></td></tr>
    <tr><td><code>AL7</code></td><td>897</td><td><code>AL7 1AA</code></td></tr>
    <tr><td><code>AL4</code></td><td>789</td><td><code>AL4 0AA</code></td></tr>
    <tr><td><code>AL10</code></td><td>787</td><td><code>AL10 0AA</code></td></tr>
    <tr><td><code>AL2</code></td><td>737</td><td><code>AL2 1AB</code></td></tr>
    <tr><td><code>AL6</code></td><td>506</td><td><code>AL6 0AA</code></td></tr>
    <tr><td><code>AL9</code></td><td>429</td><td><code>AL9 5AB</code></td></tr>
    <tr><td><code>AL8</code></td><td>423</td><td><code>AL8 6AB</code></td></tr>
  </tbody>
</table>
</div>

### 巴斯（BA）· 15,498 个 postcode · 19 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BA2</code></td><td>2,213</td><td><code>BA2 0AA</code></td></tr>
    <tr><td><code>BA1</code></td><td>1,491</td><td><code>BA1 0AH</code></td></tr>
    <tr><td><code>BA14</code></td><td>1,482</td><td><code>BA14 0AA</code></td></tr>
    <tr><td><code>BA3</code></td><td>1,289</td><td><code>BA3 2AA</code></td></tr>
    <tr><td><code>BA11</code></td><td>1,181</td><td><code>BA11 1AB</code></td></tr>
    <tr><td><code>BA12</code></td><td>1,144</td><td><code>BA12 0AA</code></td></tr>
    <tr><td><code>BA4</code></td><td>836</td><td><code>BA4 4AA</code></td></tr>
    <tr><td><code>BA22</code></td><td>806</td><td><code>BA22 7AA</code></td></tr>
    <tr><td><code>BA5</code></td><td>787</td><td><code>BA5 1AF</code></td></tr>
    <tr><td><code>BA21</code></td><td>773</td><td><code>BA21 3AA</code></td></tr>
    <tr><td><code>BA13</code></td><td>642</td><td><code>BA13 2GA</code></td></tr>
    <tr><td><code>BA6</code></td><td>555</td><td><code>BA6 0DD</code></td></tr>
    <tr><td><code>BA20</code></td><td>490</td><td><code>BA20 1AA</code></td></tr>
    <tr><td><code>BA15</code></td><td>469</td><td><code>BA15 1AA</code></td></tr>
    <tr><td><code>BA16</code></td><td>374</td><td><code>BA16 0AA</code></td></tr>
    <tr><td><code>BA9</code></td><td>372</td><td><code>BA9 0BQ</code></td></tr>
    <tr><td><code>BA8</code></td><td>212</td><td><code>BA8 0AA</code></td></tr>
    <tr><td><code>BA7</code></td><td>203</td><td><code>BA7 7AA</code></td></tr>
    <tr><td><code>BA10</code></td><td>179</td><td><code>BA10 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 伯恩茅斯（BH）· 15,274 个 postcode · 26 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BH23</code></td><td>1,595</td><td><code>BH23 1AB</code></td></tr>
    <tr><td><code>BH21</code></td><td>1,492</td><td><code>BH21 1AA</code></td></tr>
    <tr><td><code>BH15</code></td><td>838</td><td><code>BH15 1AA</code></td></tr>
    <tr><td><code>BH24</code></td><td>809</td><td><code>BH24 1AB</code></td></tr>
    <tr><td><code>BH25</code></td><td>803</td><td><code>BH25 5AA</code></td></tr>
    <tr><td><code>BH12</code></td><td>748</td><td><code>BH12 1AA</code></td></tr>
    <tr><td><code>BH20</code></td><td>723</td><td><code>BH20 4AA</code></td></tr>
    <tr><td><code>BH22</code></td><td>719</td><td><code>BH22 0AD</code></td></tr>
    <tr><td><code>BH9</code></td><td>666</td><td><code>BH9 1AA</code></td></tr>
    <tr><td><code>BH8</code></td><td>646</td><td><code>BH8 0AA</code></td></tr>
    <tr><td><code>BH14</code></td><td>603</td><td><code>BH14 0AA</code></td></tr>
    <tr><td><code>BH1</code></td><td>592</td><td><code>BH1 1AA</code></td></tr>
    <tr><td><code>BH19</code></td><td>555</td><td><code>BH19 1AA</code></td></tr>
    <tr><td><code>BH6</code></td><td>527</td><td><code>BH6 3AA</code></td></tr>
    <tr><td><code>BH11</code></td><td>521</td><td><code>BH11 0GF</code></td></tr>
    <tr><td><code>BH10</code></td><td>512</td><td><code>BH10 4AA</code></td></tr>
    <tr><td><code>BH17</code></td><td>437</td><td><code>BH17 0AA</code></td></tr>
    <tr><td><code>BH16</code></td><td>413</td><td><code>BH16 5AA</code></td></tr>
    <tr><td><code>BH31</code></td><td>301</td><td><code>BH31 6AB</code></td></tr>
    <tr><td><code>BH13</code></td><td>298</td><td><code>BH13 6AA</code></td></tr>
    <tr><td><code>BH18</code></td><td>297</td><td><code>BH18 8AA</code></td></tr>
    <tr><td><code>BH7</code></td><td>291</td><td><code>BH7 6AA</code></td></tr>
    <tr><td><code>BH2</code></td><td>275</td><td><code>BH2 5AA</code></td></tr>
    <tr><td><code>BH5</code></td><td>251</td><td><code>BH5 1AA</code></td></tr>
    <tr><td><code>BH4</code></td><td>232</td><td><code>BH4 0BF</code></td></tr>
    <tr><td><code>BH3</code></td><td>130</td><td><code>BH3 7AA</code></td></tr>
  </tbody>
</table>
</div>

### 布莱顿（BN）· 22,629 个 postcode · 37 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BN2</code></td><td>1,606</td><td><code>BN2 0AA</code></td></tr>
    <tr><td><code>BN1</code></td><td>1,580</td><td><code>BN1 1AA</code></td></tr>
    <tr><td><code>BN3</code></td><td>1,447</td><td><code>BN3 1AE</code></td></tr>
    <tr><td><code>BN27</code></td><td>1,134</td><td><code>BN27 1AA</code></td></tr>
    <tr><td><code>BN11</code></td><td>1,075</td><td><code>BN11 1AA</code></td></tr>
    <tr><td><code>BN16</code></td><td>1,027</td><td><code>BN16 1AA</code></td></tr>
    <tr><td><code>BN21</code></td><td>932</td><td><code>BN21 1AA</code></td></tr>
    <tr><td><code>BN25</code></td><td>884</td><td><code>BN25 1AA</code></td></tr>
    <tr><td><code>BN22</code></td><td>828</td><td><code>BN22 0AA</code></td></tr>
    <tr><td><code>BN13</code></td><td>772</td><td><code>BN13 1AA</code></td></tr>
    <tr><td><code>BN17</code></td><td>770</td><td><code>BN17 5AB</code></td></tr>
    <tr><td><code>BN14</code></td><td>751</td><td><code>BN14 0AA</code></td></tr>
    <tr><td><code>BN15</code></td><td>751</td><td><code>BN15 0AA</code></td></tr>
    <tr><td><code>BN7</code></td><td>748</td><td><code>BN7 1AB</code></td></tr>
    <tr><td><code>BN20</code></td><td>730</td><td><code>BN20 0AA</code></td></tr>
    <tr><td><code>BN8</code></td><td>698</td><td><code>BN8 4AA</code></td></tr>
    <tr><td><code>BN23</code></td><td>688</td><td><code>BN23 5AA</code></td></tr>
    <tr><td><code>BN12</code></td><td>687</td><td><code>BN12 4AA</code></td></tr>
    <tr><td><code>BN6</code></td><td>625</td><td><code>BN6 0AE</code></td></tr>
    <tr><td><code>BN18</code></td><td>589</td><td><code>BN18 0AA</code></td></tr>
    <tr><td><code>BN99</code></td><td>556</td><td><code>BN99 3AQ</code></td></tr>
    <tr><td><code>BN10</code></td><td>539</td><td><code>BN10 7AA</code></td></tr>
    <tr><td><code>BN26</code></td><td>525</td><td><code>BN26 5AA</code></td></tr>
    <tr><td><code>BN43</code></td><td>522</td><td><code>BN43 5AA</code></td></tr>
    <tr><td><code>BN9</code></td><td>416</td><td><code>BN9 0AA</code></td></tr>
    <tr><td><code>BN41</code></td><td>400</td><td><code>BN41 1AA</code></td></tr>
    <tr><td><code>BN24</code></td><td>386</td><td><code>BN24 5AA</code></td></tr>
    <tr><td><code>BN5</code></td><td>289</td><td><code>BN5 0FB</code></td></tr>
    <tr><td><code>BN44</code></td><td>263</td><td><code>BN44 3AA</code></td></tr>
    <tr><td><code>BN42</code></td><td>219</td><td><code>BN42 4AA</code></td></tr>
    <tr><td><code>BN50</code></td><td>66</td><td><code>BN50 8AR</code></td></tr>
    <tr><td><code>BN52</code></td><td>64</td><td><code>BN52 9AN</code></td></tr>
    <tr><td><code>BN45</code></td><td>42</td><td><code>BN45 7AA</code></td></tr>
    <tr><td><code>BN51</code></td><td>10</td><td><code>BN51 9AF</code></td></tr>
    <tr><td><code>BN88</code></td><td>8</td><td><code>BN88 1AH</code></td></tr>
    <tr><td><code>BN91</code></td><td>1</td><td><code>BN91 9AA</code></td></tr>
    <tr><td><code>BN95</code></td><td>1</td><td><code>BN95 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 布里斯托尔（BS）· 27,468 个 postcode · 39 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BS16</code></td><td>2,038</td><td><code>BS16 0BB</code></td></tr>
    <tr><td><code>BS5</code></td><td>1,308</td><td><code>BS5 0AA</code></td></tr>
    <tr><td><code>BS15</code></td><td>1,163</td><td><code>BS15 0DB</code></td></tr>
    <tr><td><code>BS4</code></td><td>1,107</td><td><code>BS4 1AA</code></td></tr>
    <tr><td><code>BS37</code></td><td>1,068</td><td><code>BS37 0AX</code></td></tr>
    <tr><td><code>BS23</code></td><td>1,025</td><td><code>BS23 1AB</code></td></tr>
    <tr><td><code>BS3</code></td><td>981</td><td><code>BS3 1AA</code></td></tr>
    <tr><td><code>BS22</code></td><td>945</td><td><code>BS22 6AA</code></td></tr>
    <tr><td><code>BS34</code></td><td>921</td><td><code>BS34 4AA</code></td></tr>
    <tr><td><code>BS9</code></td><td>886</td><td><code>BS9 0BH</code></td></tr>
    <tr><td><code>BS20</code></td><td>860</td><td><code>BS20 0AA</code></td></tr>
    <tr><td><code>BS8</code></td><td>826</td><td><code>BS8 1AA</code></td></tr>
    <tr><td><code>BS1</code></td><td>805</td><td><code>BS1 1AD</code></td></tr>
    <tr><td><code>BS7</code></td><td>795</td><td><code>BS7 0AA</code></td></tr>
    <tr><td><code>BS6</code></td><td>780</td><td><code>BS6 5AA</code></td></tr>
    <tr><td><code>BS10</code></td><td>779</td><td><code>BS10 5AA</code></td></tr>
    <tr><td><code>BS13</code></td><td>775</td><td><code>BS13 0AA</code></td></tr>
    <tr><td><code>BS48</code></td><td>773</td><td><code>BS48 1AB</code></td></tr>
    <tr><td><code>BS30</code></td><td>758</td><td><code>BS30 5AA</code></td></tr>
    <tr><td><code>BS35</code></td><td>757</td><td><code>BS35 1AA</code></td></tr>
    <tr><td><code>BS14</code></td><td>727</td><td><code>BS14 0AA</code></td></tr>
    <tr><td><code>BS40</code></td><td>721</td><td><code>BS40 5AA</code></td></tr>
    <tr><td><code>BS24</code></td><td>702</td><td><code>BS24 0AA</code></td></tr>
    <tr><td><code>BS21</code></td><td>695</td><td><code>BS21 5AB</code></td></tr>
    <tr><td><code>BS31</code></td><td>689</td><td><code>BS31 1AA</code></td></tr>
    <tr><td><code>BS2</code></td><td>661</td><td><code>BS2 0AF</code></td></tr>
    <tr><td><code>BS39</code></td><td>624</td><td><code>BS39 4AA</code></td></tr>
    <tr><td><code>BS11</code></td><td>574</td><td><code>BS11 0AA</code></td></tr>
    <tr><td><code>BS36</code></td><td>506</td><td><code>BS36 1AA</code></td></tr>
    <tr><td><code>BS32</code></td><td>429</td><td><code>BS32 0AH</code></td></tr>
    <tr><td><code>BS49</code></td><td>347</td><td><code>BS49 4AA</code></td></tr>
    <tr><td><code>BS27</code></td><td>301</td><td><code>BS27 3AA</code></td></tr>
    <tr><td><code>BS25</code></td><td>282</td><td><code>BS25 1AA</code></td></tr>
    <tr><td><code>BS26</code></td><td>227</td><td><code>BS26 2AA</code></td></tr>
    <tr><td><code>BS28</code></td><td>206</td><td><code>BS28 4AA</code></td></tr>
    <tr><td><code>BS41</code></td><td>196</td><td><code>BS41 8AA</code></td></tr>
    <tr><td><code>BS29</code></td><td>138</td><td><code>BS29 6AA</code></td></tr>
    <tr><td><code>BS99</code></td><td>92</td><td><code>BS99 1BF</code></td></tr>
    <tr><td><code>BS98</code></td><td>1</td><td><code>BS98 1AH</code></td></tr>
  </tbody>
</table>
</div>

### 切尔姆斯福德（CM）· 18,669 个 postcode · 28 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CM3</code></td><td>1,592</td><td><code>CM3 1AA</code></td></tr>
    <tr><td><code>CM1</code></td><td>1,559</td><td><code>CM1 1AE</code></td></tr>
    <tr><td><code>CM7</code></td><td>1,326</td><td><code>CM7 0HP</code></td></tr>
    <tr><td><code>CM2</code></td><td>1,313</td><td><code>CM2 0AA</code></td></tr>
    <tr><td><code>CM23</code></td><td>1,211</td><td><code>CM23 0AA</code></td></tr>
    <tr><td><code>CM9</code></td><td>1,077</td><td><code>CM9 4AA</code></td></tr>
    <tr><td><code>CM6</code></td><td>996</td><td><code>CM6 1AB</code></td></tr>
    <tr><td><code>CM8</code></td><td>925</td><td><code>CM8 1AA</code></td></tr>
    <tr><td><code>CM13</code></td><td>702</td><td><code>CM13 1AB</code></td></tr>
    <tr><td><code>CM20</code></td><td>639</td><td><code>CM20 1AA</code></td></tr>
    <tr><td><code>CM14</code></td><td>618</td><td><code>CM14 4AA</code></td></tr>
    <tr><td><code>CM16</code></td><td>610</td><td><code>CM16 4AA</code></td></tr>
    <tr><td><code>CM15</code></td><td>595</td><td><code>CM15 0AA</code></td></tr>
    <tr><td><code>CM0</code></td><td>564</td><td><code>CM0 7AA</code></td></tr>
    <tr><td><code>CM22</code></td><td>561</td><td><code>CM22 6AA</code></td></tr>
    <tr><td><code>CM17</code></td><td>531</td><td><code>CM17 0AA</code></td></tr>
    <tr><td><code>CM12</code></td><td>508</td><td><code>CM12 0AA</code></td></tr>
    <tr><td><code>CM77</code></td><td>465</td><td><code>CM77 6AA</code></td></tr>
    <tr><td><code>CM11</code></td><td>455</td><td><code>CM11 1AA</code></td></tr>
    <tr><td><code>CM5</code></td><td>449</td><td><code>CM5 0AA</code></td></tr>
    <tr><td><code>CM4</code></td><td>442</td><td><code>CM4 0AA</code></td></tr>
    <tr><td><code>CM18</code></td><td>432</td><td><code>CM18 6AA</code></td></tr>
    <tr><td><code>CM19</code></td><td>393</td><td><code>CM19 4AA</code></td></tr>
    <tr><td><code>CM21</code></td><td>318</td><td><code>CM21 0AA</code></td></tr>
    <tr><td><code>CM24</code></td><td>275</td><td><code>CM24 1AE</code></td></tr>
    <tr><td><code>CM99</code></td><td>76</td><td><code>CM99 2AF</code></td></tr>
    <tr><td><code>CM98</code></td><td>19</td><td><code>CM98 1AA</code></td></tr>
    <tr><td><code>CM92</code></td><td>18</td><td><code>CM92 1LA</code></td></tr>
  </tbody>
</table>
</div>

### 科尔切斯特（CO）· 13,744 个 postcode · 16 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CO10</code></td><td>1,682</td><td><code>CO10 0AA</code></td></tr>
    <tr><td><code>CO7</code></td><td>1,343</td><td><code>CO7 0AA</code></td></tr>
    <tr><td><code>CO15</code></td><td>1,335</td><td><code>CO15 1AA</code></td></tr>
    <tr><td><code>CO4</code></td><td>1,195</td><td><code>CO4 0AA</code></td></tr>
    <tr><td><code>CO6</code></td><td>1,030</td><td><code>CO6 1AA</code></td></tr>
    <tr><td><code>CO5</code></td><td>982</td><td><code>CO5 0AA</code></td></tr>
    <tr><td><code>CO2</code></td><td>945</td><td><code>CO2 0AA</code></td></tr>
    <tr><td><code>CO9</code></td><td>926</td><td><code>CO9 1AA</code></td></tr>
    <tr><td><code>CO3</code></td><td>864</td><td><code>CO3 0AB</code></td></tr>
    <tr><td><code>CO16</code></td><td>823</td><td><code>CO16 0AA</code></td></tr>
    <tr><td><code>CO12</code></td><td>645</td><td><code>CO12 3AA</code></td></tr>
    <tr><td><code>CO1</code></td><td>585</td><td><code>CO1 1AA</code></td></tr>
    <tr><td><code>CO11</code></td><td>577</td><td><code>CO11 1AA</code></td></tr>
    <tr><td><code>CO13</code></td><td>440</td><td><code>CO13 0AA</code></td></tr>
    <tr><td><code>CO14</code></td><td>246</td><td><code>CO14 8AA</code></td></tr>
    <tr><td><code>CO8</code></td><td>126</td><td><code>CO8 5AA</code></td></tr>
  </tbody>
</table>
</div>

### 坎特伯雷（CT）· 15,372 个 postcode · 22 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CT9</code></td><td>1,220</td><td><code>CT9 1AE</code></td></tr>
    <tr><td><code>CT14</code></td><td>1,188</td><td><code>CT14 0AA</code></td></tr>
    <tr><td><code>CT6</code></td><td>1,074</td><td><code>CT6 5AA</code></td></tr>
    <tr><td><code>CT5</code></td><td>991</td><td><code>CT5 1AB</code></td></tr>
    <tr><td><code>CT1</code></td><td>910</td><td><code>CT1 1AA</code></td></tr>
    <tr><td><code>CT11</code></td><td>862</td><td><code>CT11 0AA</code></td></tr>
    <tr><td><code>CT20</code></td><td>830</td><td><code>CT20 1AA</code></td></tr>
    <tr><td><code>CT4</code></td><td>811</td><td><code>CT4 5AA</code></td></tr>
    <tr><td><code>CT3</code></td><td>796</td><td><code>CT3 1AA</code></td></tr>
    <tr><td><code>CT2</code></td><td>771</td><td><code>CT2 0AA</code></td></tr>
    <tr><td><code>CT10</code></td><td>742</td><td><code>CT10 1AA</code></td></tr>
    <tr><td><code>CT21</code></td><td>669</td><td><code>CT21 4AA</code></td></tr>
    <tr><td><code>CT19</code></td><td>645</td><td><code>CT19 4AA</code></td></tr>
    <tr><td><code>CT16</code></td><td>638</td><td><code>CT16 1AB</code></td></tr>
    <tr><td><code>CT15</code></td><td>610</td><td><code>CT15 4AA</code></td></tr>
    <tr><td><code>CT12</code></td><td>604</td><td><code>CT12 4AB</code></td></tr>
    <tr><td><code>CT17</code></td><td>536</td><td><code>CT17 0AA</code></td></tr>
    <tr><td><code>CT18</code></td><td>451</td><td><code>CT18 7AA</code></td></tr>
    <tr><td><code>CT7</code></td><td>414</td><td><code>CT7 0AA</code></td></tr>
    <tr><td><code>CT13</code></td><td>387</td><td><code>CT13 0AA</code></td></tr>
    <tr><td><code>CT8</code></td><td>218</td><td><code>CT8 8AA</code></td></tr>
    <tr><td><code>CT50</code></td><td>5</td><td><code>CT50 1AF</code></td></tr>
  </tbody>
</table>
</div>

### 多切斯特（DT）· 7,964 个 postcode · 11 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DT2</code></td><td>1,143</td><td><code>DT2 0AA</code></td></tr>
    <tr><td><code>DT11</code></td><td>1,093</td><td><code>DT11 0AA</code></td></tr>
    <tr><td><code>DT4</code></td><td>999</td><td><code>DT4 0AB</code></td></tr>
    <tr><td><code>DT6</code></td><td>999</td><td><code>DT6 3AA</code></td></tr>
    <tr><td><code>DT9</code></td><td>913</td><td><code>DT9 3AA</code></td></tr>
    <tr><td><code>DT1</code></td><td>795</td><td><code>DT1 1AA</code></td></tr>
    <tr><td><code>DT3</code></td><td>709</td><td><code>DT3 4AA</code></td></tr>
    <tr><td><code>DT10</code></td><td>482</td><td><code>DT10 1AA</code></td></tr>
    <tr><td><code>DT5</code></td><td>313</td><td><code>DT5 1AA</code></td></tr>
    <tr><td><code>DT7</code></td><td>284</td><td><code>DT7 3AA</code></td></tr>
    <tr><td><code>DT8</code></td><td>234</td><td><code>DT8 3AA</code></td></tr>
  </tbody>
</table>
</div>

### 埃克塞特（EX）· 22,942 个 postcode · 33 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EX4</code></td><td>1,466</td><td><code>EX4 0AA</code></td></tr>
    <tr><td><code>EX2</code></td><td>1,440</td><td><code>EX2 0AA</code></td></tr>
    <tr><td><code>EX39</code></td><td>1,399</td><td><code>EX39 1AA</code></td></tr>
    <tr><td><code>EX16</code></td><td>1,350</td><td><code>EX16 0AJ</code></td></tr>
    <tr><td><code>EX5</code></td><td>1,149</td><td><code>EX5 1AA</code></td></tr>
    <tr><td><code>EX8</code></td><td>1,095</td><td><code>EX8 1AA</code></td></tr>
    <tr><td><code>EX20</code></td><td>1,064</td><td><code>EX20 1AA</code></td></tr>
    <tr><td><code>EX17</code></td><td>1,011</td><td><code>EX17 1AA</code></td></tr>
    <tr><td><code>EX31</code></td><td>989</td><td><code>EX31 1AB</code></td></tr>
    <tr><td><code>EX14</code></td><td>971</td><td><code>EX14 0FB</code></td></tr>
    <tr><td><code>EX15</code></td><td>910</td><td><code>EX15 1AA</code></td></tr>
    <tr><td><code>EX1</code></td><td>892</td><td><code>EX1 1AE</code></td></tr>
    <tr><td><code>EX32</code></td><td>838</td><td><code>EX32 0AA</code></td></tr>
    <tr><td><code>EX10</code></td><td>833</td><td><code>EX10 0AA</code></td></tr>
    <tr><td><code>EX6</code></td><td>726</td><td><code>EX6 6AA</code></td></tr>
    <tr><td><code>EX23</code></td><td>703</td><td><code>EX23 0AA</code></td></tr>
    <tr><td><code>EX34</code></td><td>668</td><td><code>EX34 0AA</code></td></tr>
    <tr><td><code>EX22</code></td><td>615</td><td><code>EX22 6AA</code></td></tr>
    <tr><td><code>EX13</code></td><td>604</td><td><code>EX13 5AA</code></td></tr>
    <tr><td><code>EX7</code></td><td>504</td><td><code>EX7 0AA</code></td></tr>
    <tr><td><code>EX12</code></td><td>495</td><td><code>EX12 2AA</code></td></tr>
    <tr><td><code>EX36</code></td><td>422</td><td><code>EX36 3AA</code></td></tr>
    <tr><td><code>EX33</code></td><td>371</td><td><code>EX33 1AA</code></td></tr>
    <tr><td><code>EX11</code></td><td>338</td><td><code>EX11 1AB</code></td></tr>
    <tr><td><code>EX9</code></td><td>315</td><td><code>EX9 6AA</code></td></tr>
    <tr><td><code>EX38</code></td><td>313</td><td><code>EX38 7AB</code></td></tr>
    <tr><td><code>EX21</code></td><td>284</td><td><code>EX21 5AA</code></td></tr>
    <tr><td><code>EX3</code></td><td>224</td><td><code>EX3 0AA</code></td></tr>
    <tr><td><code>EX19</code></td><td>221</td><td><code>EX19 8AA</code></td></tr>
    <tr><td><code>EX24</code></td><td>214</td><td><code>EX24 6AA</code></td></tr>
    <tr><td><code>EX37</code></td><td>202</td><td><code>EX37 9AA</code></td></tr>
    <tr><td><code>EX18</code></td><td>197</td><td><code>EX18 7AA</code></td></tr>
    <tr><td><code>EX35</code></td><td>119</td><td><code>EX35 6AA</code></td></tr>
  </tbody>
</table>
</div>

### 格洛斯特（GL）· 21,660 个 postcode · 27 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>GL7</code></td><td>1,687</td><td><code>GL7 0AB</code></td></tr>
    <tr><td><code>GL51</code></td><td>1,566</td><td><code>GL51 0AA</code></td></tr>
    <tr><td><code>GL2</code></td><td>1,505</td><td><code>GL2 0AA</code></td></tr>
    <tr><td><code>GL52</code></td><td>1,399</td><td><code>GL52 2AA</code></td></tr>
    <tr><td><code>GL4</code></td><td>1,164</td><td><code>GL4 0AA</code></td></tr>
    <tr><td><code>GL5</code></td><td>1,101</td><td><code>GL5 1AA</code></td></tr>
    <tr><td><code>GL3</code></td><td>1,077</td><td><code>GL3 1AA</code></td></tr>
    <tr><td><code>GL54</code></td><td>1,068</td><td><code>GL54 1AA</code></td></tr>
    <tr><td><code>GL6</code></td><td>1,038</td><td><code>GL6 0AA</code></td></tr>
    <tr><td><code>GL1</code></td><td>1,036</td><td><code>GL1 1AD</code></td></tr>
    <tr><td><code>GL20</code></td><td>1,020</td><td><code>GL20 5AB</code></td></tr>
    <tr><td><code>GL50</code></td><td>924</td><td><code>GL50 1AD</code></td></tr>
    <tr><td><code>GL15</code></td><td>809</td><td><code>GL15 4AA</code></td></tr>
    <tr><td><code>GL53</code></td><td>753</td><td><code>GL53 0AA</code></td></tr>
    <tr><td><code>GL11</code></td><td>635</td><td><code>GL11 4AA</code></td></tr>
    <tr><td><code>GL14</code></td><td>625</td><td><code>GL14 1AA</code></td></tr>
    <tr><td><code>GL56</code></td><td>533</td><td><code>GL56 0AA</code></td></tr>
    <tr><td><code>GL17</code></td><td>529</td><td><code>GL17 0AA</code></td></tr>
    <tr><td><code>GL10</code></td><td>508</td><td><code>GL10 2AA</code></td></tr>
    <tr><td><code>GL16</code></td><td>502</td><td><code>GL16 7AA</code></td></tr>
    <tr><td><code>GL12</code></td><td>469</td><td><code>GL12 7AA</code></td></tr>
    <tr><td><code>GL19</code></td><td>392</td><td><code>GL19 3AA</code></td></tr>
    <tr><td><code>GL8</code></td><td>342</td><td><code>GL8 0AX</code></td></tr>
    <tr><td><code>GL18</code></td><td>330</td><td><code>GL18 1AA</code></td></tr>
    <tr><td><code>GL55</code></td><td>292</td><td><code>GL55 6AA</code></td></tr>
    <tr><td><code>GL13</code></td><td>244</td><td><code>GL13 9AA</code></td></tr>
    <tr><td><code>GL9</code></td><td>112</td><td><code>GL9 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 吉尔福德（GU）· 22,607 个 postcode · 38 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>GU14</code></td><td>1,350</td><td><code>GU14 0AA</code></td></tr>
    <tr><td><code>GU34</code></td><td>1,224</td><td><code>GU34 1AA</code></td></tr>
    <tr><td><code>GU21</code></td><td>1,155</td><td><code>GU21 2AA</code></td></tr>
    <tr><td><code>GU1</code></td><td>1,043</td><td><code>GU1 1AA</code></td></tr>
    <tr><td><code>GU9</code></td><td>993</td><td><code>GU9 0AA</code></td></tr>
    <tr><td><code>GU10</code></td><td>984</td><td><code>GU10 1AA</code></td></tr>
    <tr><td><code>GU22</code></td><td>940</td><td><code>GU22 0AA</code></td></tr>
    <tr><td><code>GU15</code></td><td>870</td><td><code>GU15 1AA</code></td></tr>
    <tr><td><code>GU51</code></td><td>828</td><td><code>GU51 1AA</code></td></tr>
    <tr><td><code>GU12</code></td><td>795</td><td><code>GU12 4AA</code></td></tr>
    <tr><td><code>GU7</code></td><td>793</td><td><code>GU7 1AA</code></td></tr>
    <tr><td><code>GU35</code></td><td>760</td><td><code>GU35 0AA</code></td></tr>
    <tr><td><code>GU11</code></td><td>696</td><td><code>GU11 1AA</code></td></tr>
    <tr><td><code>GU2</code></td><td>674</td><td><code>GU2 4AA</code></td></tr>
    <tr><td><code>GU8</code></td><td>668</td><td><code>GU8 4AA</code></td></tr>
    <tr><td><code>GU16</code></td><td>623</td><td><code>GU16 6AA</code></td></tr>
    <tr><td><code>GU27</code></td><td>622</td><td><code>GU27 1AA</code></td></tr>
    <tr><td><code>GU6</code></td><td>576</td><td><code>GU6 7AA</code></td></tr>
    <tr><td><code>GU32</code></td><td>551</td><td><code>GU32 1AA</code></td></tr>
    <tr><td><code>GU24</code></td><td>543</td><td><code>GU24 0AA</code></td></tr>
    <tr><td><code>GU4</code></td><td>493</td><td><code>GU4 7AA</code></td></tr>
    <tr><td><code>GU52</code></td><td>445</td><td><code>GU52 0AB</code></td></tr>
    <tr><td><code>GU31</code></td><td>433</td><td><code>GU31 4AA</code></td></tr>
    <tr><td><code>GU29</code></td><td>431</td><td><code>GU29 0AA</code></td></tr>
    <tr><td><code>GU47</code></td><td>414</td><td><code>GU47 0AB</code></td></tr>
    <tr><td><code>GU3</code></td><td>410</td><td><code>GU3 1AA</code></td></tr>
    <tr><td><code>GU5</code></td><td>394</td><td><code>GU5 0AA</code></td></tr>
    <tr><td><code>GU28</code></td><td>352</td><td><code>GU28 0AA</code></td></tr>
    <tr><td><code>GU33</code></td><td>346</td><td><code>GU33 6AA</code></td></tr>
    <tr><td><code>GU46</code></td><td>343</td><td><code>GU46 6AD</code></td></tr>
    <tr><td><code>GU30</code></td><td>301</td><td><code>GU30 7AA</code></td></tr>
    <tr><td><code>GU17</code></td><td>300</td><td><code>GU17 0AA</code></td></tr>
    <tr><td><code>GU23</code></td><td>278</td><td><code>GU23 6AA</code></td></tr>
    <tr><td><code>GU26</code></td><td>277</td><td><code>GU26 6AA</code></td></tr>
    <tr><td><code>GU25</code></td><td>221</td><td><code>GU25 4AA</code></td></tr>
    <tr><td><code>GU19</code></td><td>174</td><td><code>GU19 5AA</code></td></tr>
    <tr><td><code>GU20</code></td><td>162</td><td><code>GU20 5AH</code></td></tr>
    <tr><td><code>GU18</code></td><td>145</td><td><code>GU18 5AA</code></td></tr>
  </tbody>
</table>
</div>

### 赫默尔亨普斯特德（HP）· 14,109 个 postcode · 24 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HP2</code></td><td>986</td><td><code>HP2 4AA</code></td></tr>
    <tr><td><code>HP22</code></td><td>980</td><td><code>HP22 0AA</code></td></tr>
    <tr><td><code>HP13</code></td><td>847</td><td><code>HP13 5AA</code></td></tr>
    <tr><td><code>HP3</code></td><td>762</td><td><code>HP3 0AA</code></td></tr>
    <tr><td><code>HP4</code></td><td>737</td><td><code>HP4 1AA</code></td></tr>
    <tr><td><code>HP5</code></td><td>730</td><td><code>HP5 1AB</code></td></tr>
    <tr><td><code>HP21</code></td><td>726</td><td><code>HP21 7AA</code></td></tr>
    <tr><td><code>HP18</code></td><td>695</td><td><code>HP18 0AA</code></td></tr>
    <tr><td><code>HP1</code></td><td>684</td><td><code>HP1 1AB</code></td></tr>
    <tr><td><code>HP19</code></td><td>594</td><td><code>HP19 0FA</code></td></tr>
    <tr><td><code>HP23</code></td><td>576</td><td><code>HP23 4AB</code></td></tr>
    <tr><td><code>HP10</code></td><td>565</td><td><code>HP10 0AA</code></td></tr>
    <tr><td><code>HP9</code></td><td>553</td><td><code>HP9 1AA</code></td></tr>
    <tr><td><code>HP14</code></td><td>543</td><td><code>HP14 3AA</code></td></tr>
    <tr><td><code>HP20</code></td><td>530</td><td><code>HP20 1AA</code></td></tr>
    <tr><td><code>HP11</code></td><td>492</td><td><code>HP11 1AA</code></td></tr>
    <tr><td><code>HP12</code></td><td>487</td><td><code>HP12 3AA</code></td></tr>
    <tr><td><code>HP27</code></td><td>445</td><td><code>HP27 0AA</code></td></tr>
    <tr><td><code>HP6</code></td><td>426</td><td><code>HP6 5AA</code></td></tr>
    <tr><td><code>HP15</code></td><td>423</td><td><code>HP15 6AA</code></td></tr>
    <tr><td><code>HP17</code></td><td>375</td><td><code>HP17 0BF</code></td></tr>
    <tr><td><code>HP16</code></td><td>373</td><td><code>HP16 0AA</code></td></tr>
    <tr><td><code>HP7</code></td><td>359</td><td><code>HP7 0AA</code></td></tr>
    <tr><td><code>HP8</code></td><td>221</td><td><code>HP8 4AA</code></td></tr>
  </tbody>
</table>
</div>

### 卢顿（LU）· 6,468 个 postcode · 7 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>LU7</code></td><td>1,401</td><td><code>LU7 0AA</code></td></tr>
    <tr><td><code>LU2</code></td><td>998</td><td><code>LU2 0AA</code></td></tr>
    <tr><td><code>LU1</code></td><td>952</td><td><code>LU1 1AA</code></td></tr>
    <tr><td><code>LU5</code></td><td>840</td><td><code>LU5 4AA</code></td></tr>
    <tr><td><code>LU3</code></td><td>837</td><td><code>LU3 1AB</code></td></tr>
    <tr><td><code>LU4</code></td><td>733</td><td><code>LU4 0AA</code></td></tr>
    <tr><td><code>LU6</code></td><td>707</td><td><code>LU6 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 梅德斯通（ME）· 17,279 个 postcode · 20 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>ME15</code></td><td>1,397</td><td><code>ME15 0AA</code></td></tr>
    <tr><td><code>ME10</code></td><td>1,192</td><td><code>ME10 1AA</code></td></tr>
    <tr><td><code>ME8</code></td><td>1,154</td><td><code>ME8 0AA</code></td></tr>
    <tr><td><code>ME17</code></td><td>1,111</td><td><code>ME17 1AA</code></td></tr>
    <tr><td><code>ME14</code></td><td>1,074</td><td><code>ME14 1AD</code></td></tr>
    <tr><td><code>ME13</code></td><td>1,069</td><td><code>ME13 0AA</code></td></tr>
    <tr><td><code>ME7</code></td><td>1,027</td><td><code>ME7 1AA</code></td></tr>
    <tr><td><code>ME5</code></td><td>1,004</td><td><code>ME5 0AA</code></td></tr>
    <tr><td><code>ME2</code></td><td>950</td><td><code>ME2 1AA</code></td></tr>
    <tr><td><code>ME12</code></td><td>947</td><td><code>ME12 1AA</code></td></tr>
    <tr><td><code>ME1</code></td><td>888</td><td><code>ME1 1AA</code></td></tr>
    <tr><td><code>ME9</code></td><td>879</td><td><code>ME9 0AA</code></td></tr>
    <tr><td><code>ME3</code></td><td>870</td><td><code>ME3 0AB</code></td></tr>
    <tr><td><code>ME16</code></td><td>798</td><td><code>ME16 0AA</code></td></tr>
    <tr><td><code>ME4</code></td><td>796</td><td><code>ME4 3AA</code></td></tr>
    <tr><td><code>ME19</code></td><td>795</td><td><code>ME19 4AB</code></td></tr>
    <tr><td><code>ME20</code></td><td>596</td><td><code>ME20 6AA</code></td></tr>
    <tr><td><code>ME18</code></td><td>315</td><td><code>ME18 5AA</code></td></tr>
    <tr><td><code>ME6</code></td><td>313</td><td><code>ME6 5AA</code></td></tr>
    <tr><td><code>ME11</code></td><td>104</td><td><code>ME11 5AA</code></td></tr>
  </tbody>
</table>
</div>

### 牛津（OX）· 20,560 个 postcode · 26 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>OX4</code></td><td>1,372</td><td><code>OX4 1AA</code></td></tr>
    <tr><td><code>OX16</code></td><td>1,359</td><td><code>OX16 0AA</code></td></tr>
    <tr><td><code>OX14</code></td><td>1,335</td><td><code>OX14 1AA</code></td></tr>
    <tr><td><code>OX11</code></td><td>1,187</td><td><code>OX11 0AA</code></td></tr>
    <tr><td><code>OX7</code></td><td>1,086</td><td><code>OX7 3AA</code></td></tr>
    <tr><td><code>OX12</code></td><td>1,046</td><td><code>OX12 0AA</code></td></tr>
    <tr><td><code>OX10</code></td><td>1,045</td><td><code>OX10 0AB</code></td></tr>
    <tr><td><code>OX2</code></td><td>1,023</td><td><code>OX2 0AA</code></td></tr>
    <tr><td><code>OX29</code></td><td>1,012</td><td><code>OX29 0AA</code></td></tr>
    <tr><td><code>OX3</code></td><td>1,009</td><td><code>OX3 0AA</code></td></tr>
    <tr><td><code>OX26</code></td><td>945</td><td><code>OX26 1AA</code></td></tr>
    <tr><td><code>OX18</code></td><td>931</td><td><code>OX18 1AA</code></td></tr>
    <tr><td><code>OX1</code></td><td>844</td><td><code>OX1 1AA</code></td></tr>
    <tr><td><code>OX15</code></td><td>835</td><td><code>OX15 0AA</code></td></tr>
    <tr><td><code>OX28</code></td><td>777</td><td><code>OX28 1AA</code></td></tr>
    <tr><td><code>OX17</code></td><td>716</td><td><code>OX17 1AA</code></td></tr>
    <tr><td><code>OX5</code></td><td>707</td><td><code>OX5 1AA</code></td></tr>
    <tr><td><code>OX9</code></td><td>563</td><td><code>OX9 0BY</code></td></tr>
    <tr><td><code>OX25</code></td><td>527</td><td><code>OX25 1AA</code></td></tr>
    <tr><td><code>OX13</code></td><td>478</td><td><code>OX13 5AA</code></td></tr>
    <tr><td><code>OX27</code></td><td>369</td><td><code>OX27 0AA</code></td></tr>
    <tr><td><code>OX44</code></td><td>346</td><td><code>OX44 7AF</code></td></tr>
    <tr><td><code>OX33</code></td><td>281</td><td><code>OX33 1AD</code></td></tr>
    <tr><td><code>OX20</code></td><td>275</td><td><code>OX20 1AA</code></td></tr>
    <tr><td><code>OX39</code></td><td>260</td><td><code>OX39 4AA</code></td></tr>
    <tr><td><code>OX49</code></td><td>232</td><td><code>OX49 5AA</code></td></tr>
  </tbody>
</table>
</div>

### 普利茅斯（PL）· 17,899 个 postcode · 36 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>PL14</code></td><td>1,024</td><td><code>PL14 3AA</code></td></tr>
    <tr><td><code>PL9</code></td><td>1,022</td><td><code>PL9 0AA</code></td></tr>
    <tr><td><code>PL6</code></td><td>1,021</td><td><code>PL6 5AB</code></td></tr>
    <tr><td><code>PL5</code></td><td>901</td><td><code>PL5 1AA</code></td></tr>
    <tr><td><code>PL26</code></td><td>893</td><td><code>PL26 6AA</code></td></tr>
    <tr><td><code>PL1</code></td><td>870</td><td><code>PL1 1AE</code></td></tr>
    <tr><td><code>PL4</code></td><td>827</td><td><code>PL4 0AA</code></td></tr>
    <tr><td><code>PL15</code></td><td>811</td><td><code>PL15 0AT</code></td></tr>
    <tr><td><code>PL25</code></td><td>790</td><td><code>PL25 3AA</code></td></tr>
    <tr><td><code>PL12</code></td><td>759</td><td><code>PL12 4AA</code></td></tr>
    <tr><td><code>PL7</code></td><td>742</td><td><code>PL7 1AA</code></td></tr>
    <tr><td><code>PL3</code></td><td>695</td><td><code>PL3 4AA</code></td></tr>
    <tr><td><code>PL19</code></td><td>680</td><td><code>PL19 0AA</code></td></tr>
    <tr><td><code>PL21</code></td><td>657</td><td><code>PL21 0AB</code></td></tr>
    <tr><td><code>PL2</code></td><td>651</td><td><code>PL2 1AB</code></td></tr>
    <tr><td><code>PL27</code></td><td>593</td><td><code>PL27 6AB</code></td></tr>
    <tr><td><code>PL30</code></td><td>544</td><td><code>PL30 3AA</code></td></tr>
    <tr><td><code>PL20</code></td><td>504</td><td><code>PL20 6AA</code></td></tr>
    <tr><td><code>PL31</code></td><td>498</td><td><code>PL31 1AA</code></td></tr>
    <tr><td><code>PL13</code></td><td>445</td><td><code>PL13 1AA</code></td></tr>
    <tr><td><code>PL17</code></td><td>426</td><td><code>PL17 0AR</code></td></tr>
    <tr><td><code>PL11</code></td><td>325</td><td><code>PL11 2AA</code></td></tr>
    <tr><td><code>PL8</code></td><td>317</td><td><code>PL8 1AA</code></td></tr>
    <tr><td><code>PL24</code></td><td>255</td><td><code>PL24 2AA</code></td></tr>
    <tr><td><code>PL28</code></td><td>249</td><td><code>PL28 8AA</code></td></tr>
    <tr><td><code>PL18</code></td><td>229</td><td><code>PL18 9AA</code></td></tr>
    <tr><td><code>PL22</code></td><td>210</td><td><code>PL22 0AB</code></td></tr>
    <tr><td><code>PL10</code></td><td>177</td><td><code>PL10 1AA</code></td></tr>
    <tr><td><code>PL32</code></td><td>172</td><td><code>PL32 9AA</code></td></tr>
    <tr><td><code>PL23</code></td><td>171</td><td><code>PL23 1AA</code></td></tr>
    <tr><td><code>PL16</code></td><td>115</td><td><code>PL16 0AA</code></td></tr>
    <tr><td><code>PL35</code></td><td>80</td><td><code>PL35 0AA</code></td></tr>
    <tr><td><code>PL34</code></td><td>79</td><td><code>PL34 0AA</code></td></tr>
    <tr><td><code>PL33</code></td><td>78</td><td><code>PL33 9AA</code></td></tr>
    <tr><td><code>PL29</code></td><td>59</td><td><code>PL29 3AA</code></td></tr>
    <tr><td><code>PL95</code></td><td>30</td><td><code>PL95 8AA</code></td></tr>
  </tbody>
</table>
</div>

### 朴次茅斯（PO）· 24,491 个 postcode · 35 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>PO21</code></td><td>1,353</td><td><code>PO21 1AA</code></td></tr>
    <tr><td><code>PO20</code></td><td>1,277</td><td><code>PO20 0AA</code></td></tr>
    <tr><td><code>PO7</code></td><td>1,268</td><td><code>PO7 3AA</code></td></tr>
    <tr><td><code>PO19</code></td><td>1,219</td><td><code>PO19 1AA</code></td></tr>
    <tr><td><code>PO9</code></td><td>1,218</td><td><code>PO9 1AA</code></td></tr>
    <tr><td><code>PO30</code></td><td>1,084</td><td><code>PO30 1AE</code></td></tr>
    <tr><td><code>PO12</code></td><td>1,067</td><td><code>PO12 1AA</code></td></tr>
    <tr><td><code>PO14</code></td><td>1,039</td><td><code>PO14 1AA</code></td></tr>
    <tr><td><code>PO33</code></td><td>1,004</td><td><code>PO33 1AA</code></td></tr>
    <tr><td><code>PO16</code></td><td>1,002</td><td><code>PO16 0AB</code></td></tr>
    <tr><td><code>PO22</code></td><td>999</td><td><code>PO22 0AB</code></td></tr>
    <tr><td><code>PO6</code></td><td>915</td><td><code>PO6 1AA</code></td></tr>
    <tr><td><code>PO1</code></td><td>911</td><td><code>PO1 1AA</code></td></tr>
    <tr><td><code>PO8</code></td><td>874</td><td><code>PO8 0AA</code></td></tr>
    <tr><td><code>PO13</code></td><td>789</td><td><code>PO13 0AA</code></td></tr>
    <tr><td><code>PO2</code></td><td>750</td><td><code>PO2 0AA</code></td></tr>
    <tr><td><code>PO4</code></td><td>739</td><td><code>PO4 0AA</code></td></tr>
    <tr><td><code>PO15</code></td><td>706</td><td><code>PO15 5AA</code></td></tr>
    <tr><td><code>PO18</code></td><td>700</td><td><code>PO18 0AA</code></td></tr>
    <tr><td><code>PO5</code></td><td>661</td><td><code>PO5 1AA</code></td></tr>
    <tr><td><code>PO10</code></td><td>615</td><td><code>PO10 7AA</code></td></tr>
    <tr><td><code>PO38</code></td><td>599</td><td><code>PO38 1AA</code></td></tr>
    <tr><td><code>PO36</code></td><td>551</td><td><code>PO36 0AA</code></td></tr>
    <tr><td><code>PO11</code></td><td>472</td><td><code>PO11 0AA</code></td></tr>
    <tr><td><code>PO31</code></td><td>468</td><td><code>PO31 7AA</code></td></tr>
    <tr><td><code>PO3</code></td><td>441</td><td><code>PO3 5AA</code></td></tr>
    <tr><td><code>PO17</code></td><td>337</td><td><code>PO17 4AA</code></td></tr>
    <tr><td><code>PO37</code></td><td>330</td><td><code>PO37 6AA</code></td></tr>
    <tr><td><code>PO40</code></td><td>293</td><td><code>PO40 0AT</code></td></tr>
    <tr><td><code>PO32</code></td><td>253</td><td><code>PO32 6AA</code></td></tr>
    <tr><td><code>PO35</code></td><td>164</td><td><code>PO35 5AA</code></td></tr>
    <tr><td><code>PO41</code></td><td>153</td><td><code>PO41 0AB</code></td></tr>
    <tr><td><code>PO34</code></td><td>122</td><td><code>PO34 5AA</code></td></tr>
    <tr><td><code>PO39</code></td><td>117</td><td><code>PO39 0AA</code></td></tr>
    <tr><td><code>PO24</code></td><td>1</td><td><code>PO24 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 雷丁（RG）· 23,839 个 postcode · 30 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>RG7</code></td><td>1,524</td><td><code>RG7 1AA</code></td></tr>
    <tr><td><code>RG14</code></td><td>1,298</td><td><code>RG14 1AA</code></td></tr>
    <tr><td><code>RG1</code></td><td>1,255</td><td><code>RG1 1AF</code></td></tr>
    <tr><td><code>RG9</code></td><td>1,139</td><td><code>RG9 1AA</code></td></tr>
    <tr><td><code>RG12</code></td><td>1,079</td><td><code>RG12 0AB</code></td></tr>
    <tr><td><code>RG2</code></td><td>1,053</td><td><code>RG2 0AA</code></td></tr>
    <tr><td><code>RG40</code></td><td>1,018</td><td><code>RG40 1AA</code></td></tr>
    <tr><td><code>RG4</code></td><td>1,000</td><td><code>RG4 5AA</code></td></tr>
    <tr><td><code>RG42</code></td><td>970</td><td><code>RG42 1AB</code></td></tr>
    <tr><td><code>RG30</code></td><td>964</td><td><code>RG30 1AA</code></td></tr>
    <tr><td><code>RG20</code></td><td>936</td><td><code>RG20 0AA</code></td></tr>
    <tr><td><code>RG24</code></td><td>898</td><td><code>RG24 4AB</code></td></tr>
    <tr><td><code>RG27</code></td><td>851</td><td><code>RG27 0AA</code></td></tr>
    <tr><td><code>RG8</code></td><td>847</td><td><code>RG8 0AA</code></td></tr>
    <tr><td><code>RG22</code></td><td>776</td><td><code>RG22 4AB</code></td></tr>
    <tr><td><code>RG41</code></td><td>771</td><td><code>RG41 1AA</code></td></tr>
    <tr><td><code>RG21</code></td><td>757</td><td><code>RG21 3AA</code></td></tr>
    <tr><td><code>RG6</code></td><td>749</td><td><code>RG6 1AA</code></td></tr>
    <tr><td><code>RG10</code></td><td>676</td><td><code>RG10 0AA</code></td></tr>
    <tr><td><code>RG17</code></td><td>661</td><td><code>RG17 0AA</code></td></tr>
    <tr><td><code>RG26</code></td><td>655</td><td><code>RG26 3AA</code></td></tr>
    <tr><td><code>RG31</code></td><td>639</td><td><code>RG31 4AA</code></td></tr>
    <tr><td><code>RG18</code></td><td>543</td><td><code>RG18 0AA</code></td></tr>
    <tr><td><code>RG5</code></td><td>504</td><td><code>RG5 3AA</code></td></tr>
    <tr><td><code>RG19</code></td><td>491</td><td><code>RG19 3AA</code></td></tr>
    <tr><td><code>RG45</code></td><td>458</td><td><code>RG45 6AA</code></td></tr>
    <tr><td><code>RG23</code></td><td>423</td><td><code>RG23 7AA</code></td></tr>
    <tr><td><code>RG25</code></td><td>395</td><td><code>RG25 2AA</code></td></tr>
    <tr><td><code>RG29</code></td><td>274</td><td><code>RG29 1AA</code></td></tr>
    <tr><td><code>RG28</code></td><td>235</td><td><code>RG28 7AB</code></td></tr>
  </tbody>
</table>
</div>

### 雷德希尔（RH）· 16,339 个 postcode · 21 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>RH10</code></td><td>1,914</td><td><code>RH10 0AG</code></td></tr>
    <tr><td><code>RH12</code></td><td>1,391</td><td><code>RH12 0AA</code></td></tr>
    <tr><td><code>RH1</code></td><td>1,243</td><td><code>RH1 1AA</code></td></tr>
    <tr><td><code>RH11</code></td><td>1,185</td><td><code>RH11 0AA</code></td></tr>
    <tr><td><code>RH13</code></td><td>1,127</td><td><code>RH13 0AA</code></td></tr>
    <tr><td><code>RH19</code></td><td>1,114</td><td><code>RH19 1AA</code></td></tr>
    <tr><td><code>RH16</code></td><td>1,111</td><td><code>RH16 1AA</code></td></tr>
    <tr><td><code>RH15</code></td><td>914</td><td><code>RH15 0AA</code></td></tr>
    <tr><td><code>RH6</code></td><td>895</td><td><code>RH6 0AA</code></td></tr>
    <tr><td><code>RH20</code></td><td>893</td><td><code>RH20 1AA</code></td></tr>
    <tr><td><code>RH2</code></td><td>836</td><td><code>RH2 0AA</code></td></tr>
    <tr><td><code>RH17</code></td><td>720</td><td><code>RH17 5AA</code></td></tr>
    <tr><td><code>RH4</code></td><td>648</td><td><code>RH4 1AA</code></td></tr>
    <tr><td><code>RH5</code></td><td>642</td><td><code>RH5 4AA</code></td></tr>
    <tr><td><code>RH14</code></td><td>598</td><td><code>RH14 0AA</code></td></tr>
    <tr><td><code>RH8</code></td><td>419</td><td><code>RH8 0AA</code></td></tr>
    <tr><td><code>RH7</code></td><td>236</td><td><code>RH7 6AA</code></td></tr>
    <tr><td><code>RH9</code></td><td>151</td><td><code>RH9 8AA</code></td></tr>
    <tr><td><code>RH3</code></td><td>145</td><td><code>RH3 7AA</code></td></tr>
    <tr><td><code>RH18</code></td><td>141</td><td><code>RH18 5AA</code></td></tr>
    <tr><td><code>RH77</code></td><td>16</td><td><code>RH77 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 史蒂文尼奇（SG）· 12,134 个 postcode · 19 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SG8</code></td><td>1,301</td><td><code>SG8 0AA</code></td></tr>
    <tr><td><code>SG1</code></td><td>1,285</td><td><code>SG1 1AA</code></td></tr>
    <tr><td><code>SG6</code></td><td>978</td><td><code>SG6 1AA</code></td></tr>
    <tr><td><code>SG5</code></td><td>953</td><td><code>SG5 1AB</code></td></tr>
    <tr><td><code>SG12</code></td><td>937</td><td><code>SG12 0AA</code></td></tr>
    <tr><td><code>SG4</code></td><td>909</td><td><code>SG4 0AA</code></td></tr>
    <tr><td><code>SG2</code></td><td>852</td><td><code>SG2 0AA</code></td></tr>
    <tr><td><code>SG18</code></td><td>765</td><td><code>SG18 0AA</code></td></tr>
    <tr><td><code>SG19</code></td><td>679</td><td><code>SG19 1AA</code></td></tr>
    <tr><td><code>SG14</code></td><td>623</td><td><code>SG14 1AB</code></td></tr>
    <tr><td><code>SG13</code></td><td>533</td><td><code>SG13 7AA</code></td></tr>
    <tr><td><code>SG9</code></td><td>516</td><td><code>SG9 0AA</code></td></tr>
    <tr><td><code>SG7</code></td><td>442</td><td><code>SG7 5AA</code></td></tr>
    <tr><td><code>SG11</code></td><td>379</td><td><code>SG11 1AA</code></td></tr>
    <tr><td><code>SG17</code></td><td>351</td><td><code>SG17 5AA</code></td></tr>
    <tr><td><code>SG3</code></td><td>206</td><td><code>SG3 6AA</code></td></tr>
    <tr><td><code>SG16</code></td><td>196</td><td><code>SG16 6AA</code></td></tr>
    <tr><td><code>SG15</code></td><td>121</td><td><code>SG15 6AB</code></td></tr>
    <tr><td><code>SG10</code></td><td>108</td><td><code>SG10 6AA</code></td></tr>
  </tbody>
</table>
</div>

### 斯劳（SL）· 10,681 个 postcode · 12 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SL6</code></td><td>2,314</td><td><code>SL6 0AA</code></td></tr>
    <tr><td><code>SL1</code></td><td>1,662</td><td><code>SL1 0AF</code></td></tr>
    <tr><td><code>SL4</code></td><td>1,378</td><td><code>SL4 1AA</code></td></tr>
    <tr><td><code>SL2</code></td><td>1,131</td><td><code>SL2 1AA</code></td></tr>
    <tr><td><code>SL3</code></td><td>1,075</td><td><code>SL3 0AA</code></td></tr>
    <tr><td><code>SL5</code></td><td>892</td><td><code>SL5 0AA</code></td></tr>
    <tr><td><code>SL9</code></td><td>869</td><td><code>SL9 0AA</code></td></tr>
    <tr><td><code>SL7</code></td><td>696</td><td><code>SL7 1AA</code></td></tr>
    <tr><td><code>SL0</code></td><td>345</td><td><code>SL0 0AA</code></td></tr>
    <tr><td><code>SL8</code></td><td>264</td><td><code>SL8 5AA</code></td></tr>
    <tr><td><code>SL60</code></td><td>32</td><td><code>SL60 1GH</code></td></tr>
    <tr><td><code>SL95</code></td><td>23</td><td><code>SL95 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 斯温顿（SN）· 14,718 个 postcode · 21 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SN15</code></td><td>1,318</td><td><code>SN15 1AA</code></td></tr>
    <tr><td><code>SN3</code></td><td>1,314</td><td><code>SN3 0AD</code></td></tr>
    <tr><td><code>SN10</code></td><td>1,202</td><td><code>SN10 1AB</code></td></tr>
    <tr><td><code>SN14</code></td><td>975</td><td><code>SN14 0AA</code></td></tr>
    <tr><td><code>SN2</code></td><td>954</td><td><code>SN2 1AA</code></td></tr>
    <tr><td><code>SN8</code></td><td>938</td><td><code>SN8 1AA</code></td></tr>
    <tr><td><code>SN4</code></td><td>918</td><td><code>SN4 0AA</code></td></tr>
    <tr><td><code>SN5</code></td><td>897</td><td><code>SN5 0AA</code></td></tr>
    <tr><td><code>SN12</code></td><td>823</td><td><code>SN12 6AA</code></td></tr>
    <tr><td><code>SN25</code></td><td>821</td><td><code>SN25 1AB</code></td></tr>
    <tr><td><code>SN1</code></td><td>797</td><td><code>SN1 1AE</code></td></tr>
    <tr><td><code>SN11</code></td><td>776</td><td><code>SN11 0AA</code></td></tr>
    <tr><td><code>SN6</code></td><td>680</td><td><code>SN6 6AA</code></td></tr>
    <tr><td><code>SN13</code></td><td>666</td><td><code>SN13 0AA</code></td></tr>
    <tr><td><code>SN7</code></td><td>568</td><td><code>SN7 7AA</code></td></tr>
    <tr><td><code>SN16</code></td><td>530</td><td><code>SN16 0AA</code></td></tr>
    <tr><td><code>SN9</code></td><td>323</td><td><code>SN9 5AA</code></td></tr>
    <tr><td><code>SN38</code></td><td>125</td><td><code>SN38 0AD</code></td></tr>
    <tr><td><code>SN26</code></td><td>74</td><td><code>SN26 7AB</code></td></tr>
    <tr><td><code>SN99</code></td><td>18</td><td><code>SN99 8AA</code></td></tr>
    <tr><td><code>SN80</code></td><td>1</td><td><code>SN80 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 南安普敦（SO）· 18,621 个 postcode · 25 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SO16</code></td><td>1,542</td><td><code>SO16 0AA</code></td></tr>
    <tr><td><code>SO50</code></td><td>1,317</td><td><code>SO50 0AB</code></td></tr>
    <tr><td><code>SO19</code></td><td>1,194</td><td><code>SO19 0AB</code></td></tr>
    <tr><td><code>SO31</code></td><td>1,190</td><td><code>SO31 0EW</code></td></tr>
    <tr><td><code>SO15</code></td><td>1,168</td><td><code>SO15 0AB</code></td></tr>
    <tr><td><code>SO40</code></td><td>1,084</td><td><code>SO40 0DL</code></td></tr>
    <tr><td><code>SO41</code></td><td>1,081</td><td><code>SO41 0AA</code></td></tr>
    <tr><td><code>SO45</code></td><td>971</td><td><code>SO45 1AA</code></td></tr>
    <tr><td><code>SO18</code></td><td>938</td><td><code>SO18 1AB</code></td></tr>
    <tr><td><code>SO51</code></td><td>880</td><td><code>SO51 0AA</code></td></tr>
    <tr><td><code>SO53</code></td><td>860</td><td><code>SO53 1AL</code></td></tr>
    <tr><td><code>SO14</code></td><td>850</td><td><code>SO14 0AA</code></td></tr>
    <tr><td><code>SO30</code></td><td>824</td><td><code>SO30 0AE</code></td></tr>
    <tr><td><code>SO23</code></td><td>807</td><td><code>SO23 0AA</code></td></tr>
    <tr><td><code>SO22</code></td><td>751</td><td><code>SO22 4AA</code></td></tr>
    <tr><td><code>SO21</code></td><td>743</td><td><code>SO21 1AA</code></td></tr>
    <tr><td><code>SO32</code></td><td>681</td><td><code>SO32 1AA</code></td></tr>
    <tr><td><code>SO24</code></td><td>450</td><td><code>SO24 0AA</code></td></tr>
    <tr><td><code>SO17</code></td><td>441</td><td><code>SO17 1AB</code></td></tr>
    <tr><td><code>SO20</code></td><td>346</td><td><code>SO20 6AA</code></td></tr>
    <tr><td><code>SO52</code></td><td>186</td><td><code>SO52 9AA</code></td></tr>
    <tr><td><code>SO42</code></td><td>164</td><td><code>SO42 7AA</code></td></tr>
    <tr><td><code>SO43</code></td><td>137</td><td><code>SO43 7AA</code></td></tr>
    <tr><td><code>SO97</code></td><td>15</td><td><code>SO97 4AA</code></td></tr>
    <tr><td><code>SO25</code></td><td>1</td><td><code>SO25 1AH</code></td></tr>
  </tbody>
</table>
</div>

### 索尔兹伯里（SP）· 8,761 个 postcode · 11 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SP11</code></td><td>1,301</td><td><code>SP11 0AA</code></td></tr>
    <tr><td><code>SP4</code></td><td>1,109</td><td><code>SP4 0AA</code></td></tr>
    <tr><td><code>SP5</code></td><td>1,037</td><td><code>SP5 1AA</code></td></tr>
    <tr><td><code>SP10</code></td><td>958</td><td><code>SP10 1AA</code></td></tr>
    <tr><td><code>SP2</code></td><td>922</td><td><code>SP2 0AA</code></td></tr>
    <tr><td><code>SP3</code></td><td>676</td><td><code>SP3 4AA</code></td></tr>
    <tr><td><code>SP1</code></td><td>671</td><td><code>SP1 1AD</code></td></tr>
    <tr><td><code>SP7</code></td><td>639</td><td><code>SP7 0AA</code></td></tr>
    <tr><td><code>SP6</code></td><td>606</td><td><code>SP6 1AA</code></td></tr>
    <tr><td><code>SP8</code></td><td>569</td><td><code>SP8 4AA</code></td></tr>
    <tr><td><code>SP9</code></td><td>273</td><td><code>SP9 7AA</code></td></tr>
  </tbody>
</table>
</div>

### 滨海绍森德（SS）· 11,979 个 postcode · 19 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SS7</code></td><td>1,119</td><td><code>SS7 1AA</code></td></tr>
    <tr><td><code>SS9</code></td><td>1,052</td><td><code>SS9 0AQ</code></td></tr>
    <tr><td><code>SS8</code></td><td>902</td><td><code>SS8 0AA</code></td></tr>
    <tr><td><code>SS17</code></td><td>788</td><td><code>SS17 0AA</code></td></tr>
    <tr><td><code>SS6</code></td><td>746</td><td><code>SS6 0BE</code></td></tr>
    <tr><td><code>SS0</code></td><td>737</td><td><code>SS0 0AA</code></td></tr>
    <tr><td><code>SS14</code></td><td>731</td><td><code>SS14 0DF</code></td></tr>
    <tr><td><code>SS2</code></td><td>712</td><td><code>SS2 4AA</code></td></tr>
    <tr><td><code>SS1</code></td><td>693</td><td><code>SS1 1AA</code></td></tr>
    <tr><td><code>SS16</code></td><td>658</td><td><code>SS16 4AA</code></td></tr>
    <tr><td><code>SS15</code></td><td>640</td><td><code>SS15 4AA</code></td></tr>
    <tr><td><code>SS3</code></td><td>609</td><td><code>SS3 0AA</code></td></tr>
    <tr><td><code>SS4</code></td><td>591</td><td><code>SS4 1AB</code></td></tr>
    <tr><td><code>SS5</code></td><td>544</td><td><code>SS5 4AA</code></td></tr>
    <tr><td><code>SS13</code></td><td>495</td><td><code>SS13 1AB</code></td></tr>
    <tr><td><code>SS11</code></td><td>474</td><td><code>SS11 7AA</code></td></tr>
    <tr><td><code>SS12</code></td><td>402</td><td><code>SS12 0AA</code></td></tr>
    <tr><td><code>SS99</code></td><td>83</td><td><code>SS99 1AA</code></td></tr>
    <tr><td><code>SS22</code></td><td>3</td><td><code>SS22 8QP</code></td></tr>
  </tbody>
</table>
</div>

### 汤顿（TA）· 12,056 个 postcode · 24 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>TA6</code></td><td>1,387</td><td><code>TA6 3AJ</code></td></tr>
    <tr><td><code>TA1</code></td><td>1,148</td><td><code>TA1 1AA</code></td></tr>
    <tr><td><code>TA24</code></td><td>957</td><td><code>TA24 5AA</code></td></tr>
    <tr><td><code>TA4</code></td><td>941</td><td><code>TA4 1AA</code></td></tr>
    <tr><td><code>TA20</code></td><td>847</td><td><code>TA20 1AB</code></td></tr>
    <tr><td><code>TA2</code></td><td>755</td><td><code>TA2 6AA</code></td></tr>
    <tr><td><code>TA21</code></td><td>672</td><td><code>TA21 0AA</code></td></tr>
    <tr><td><code>TA3</code></td><td>663</td><td><code>TA3 5AA</code></td></tr>
    <tr><td><code>TA7</code></td><td>615</td><td><code>TA7 0AA</code></td></tr>
    <tr><td><code>TA5</code></td><td>505</td><td><code>TA5 1AA</code></td></tr>
    <tr><td><code>TA9</code></td><td>468</td><td><code>TA9 3AE</code></td></tr>
    <tr><td><code>TA19</code></td><td>442</td><td><code>TA19 0AD</code></td></tr>
    <tr><td><code>TA10</code></td><td>437</td><td><code>TA10 0AA</code></td></tr>
    <tr><td><code>TA8</code></td><td>436</td><td><code>TA8 1AA</code></td></tr>
    <tr><td><code>TA11</code></td><td>423</td><td><code>TA11 6AA</code></td></tr>
    <tr><td><code>TA18</code></td><td>413</td><td><code>TA18 7AB</code></td></tr>
    <tr><td><code>TA23</code></td><td>255</td><td><code>TA23 0AA</code></td></tr>
    <tr><td><code>TA22</code></td><td>172</td><td><code>TA22 9AA</code></td></tr>
    <tr><td><code>TA12</code></td><td>170</td><td><code>TA12 6AB</code></td></tr>
    <tr><td><code>TA13</code></td><td>145</td><td><code>TA13 5AA</code></td></tr>
    <tr><td><code>TA14</code></td><td>89</td><td><code>TA14 6AA</code></td></tr>
    <tr><td><code>TA16</code></td><td>56</td><td><code>TA16 5AA</code></td></tr>
    <tr><td><code>TA17</code></td><td>35</td><td><code>TA17 8RX</code></td></tr>
    <tr><td><code>TA15</code></td><td>25</td><td><code>TA15 6SH</code></td></tr>
  </tbody>
</table>
</div>

### 汤布里奇（TN）· 23,182 个 postcode · 40 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>TN12</code></td><td>1,262</td><td><code>TN12 0AA</code></td></tr>
    <tr><td><code>TN23</code></td><td>1,033</td><td><code>TN23 1AB</code></td></tr>
    <tr><td><code>TN22</code></td><td>1,003</td><td><code>TN22 1AB</code></td></tr>
    <tr><td><code>TN15</code></td><td>948</td><td><code>TN15 0AA</code></td></tr>
    <tr><td><code>TN6</code></td><td>860</td><td><code>TN6 1AA</code></td></tr>
    <tr><td><code>TN2</code></td><td>818</td><td><code>TN2 3AA</code></td></tr>
    <tr><td><code>TN13</code></td><td>797</td><td><code>TN13 1AA</code></td></tr>
    <tr><td><code>TN4</code></td><td>781</td><td><code>TN4 0AA</code></td></tr>
    <tr><td><code>TN24</code></td><td>771</td><td><code>TN24 0AA</code></td></tr>
    <tr><td><code>TN25</code></td><td>757</td><td><code>TN25 4AB</code></td></tr>
    <tr><td><code>TN34</code></td><td>716</td><td><code>TN34 1AD</code></td></tr>
    <tr><td><code>TN21</code></td><td>713</td><td><code>TN21 0AA</code></td></tr>
    <tr><td><code>TN39</code></td><td>705</td><td><code>TN39 3AA</code></td></tr>
    <tr><td><code>TN17</code></td><td>668</td><td><code>TN17 1AA</code></td></tr>
    <tr><td><code>TN38</code></td><td>663</td><td><code>TN38 0AA</code></td></tr>
    <tr><td><code>TN27</code></td><td>643</td><td><code>TN27 0AA</code></td></tr>
    <tr><td><code>TN16</code></td><td>617</td><td><code>TN16 1AA</code></td></tr>
    <tr><td><code>TN11</code></td><td>594</td><td><code>TN11 0AA</code></td></tr>
    <tr><td><code>TN14</code></td><td>583</td><td><code>TN14 5AA</code></td></tr>
    <tr><td><code>TN8</code></td><td>571</td><td><code>TN8 5AA</code></td></tr>
    <tr><td><code>TN3</code></td><td>567</td><td><code>TN3 0AA</code></td></tr>
    <tr><td><code>TN40</code></td><td>564</td><td><code>TN40 1AA</code></td></tr>
    <tr><td><code>TN9</code></td><td>552</td><td><code>TN9 1AA</code></td></tr>
    <tr><td><code>TN31</code></td><td>539</td><td><code>TN31 6AA</code></td></tr>
    <tr><td><code>TN29</code></td><td>528</td><td><code>TN29 0AA</code></td></tr>
    <tr><td><code>TN26</code></td><td>525</td><td><code>TN26 1AB</code></td></tr>
    <tr><td><code>TN33</code></td><td>491</td><td><code>TN33 0AA</code></td></tr>
    <tr><td><code>TN37</code></td><td>462</td><td><code>TN37 6AA</code></td></tr>
    <tr><td><code>TN5</code></td><td>411</td><td><code>TN5 6AA</code></td></tr>
    <tr><td><code>TN1</code></td><td>401</td><td><code>TN1 1AB</code></td></tr>
    <tr><td><code>TN35</code></td><td>401</td><td><code>TN35 4AA</code></td></tr>
    <tr><td><code>TN10</code></td><td>396</td><td><code>TN10 3AB</code></td></tr>
    <tr><td><code>TN30</code></td><td>383</td><td><code>TN30 6AA</code></td></tr>
    <tr><td><code>TN18</code></td><td>351</td><td><code>TN18 4AA</code></td></tr>
    <tr><td><code>TN28</code></td><td>304</td><td><code>TN28 8AA</code></td></tr>
    <tr><td><code>TN32</code></td><td>243</td><td><code>TN32 5AA</code></td></tr>
    <tr><td><code>TN19</code></td><td>184</td><td><code>TN19 7AA</code></td></tr>
    <tr><td><code>TN20</code></td><td>175</td><td><code>TN20 6AA</code></td></tr>
    <tr><td><code>TN36</code></td><td>104</td><td><code>TN36 4AA</code></td></tr>
    <tr><td><code>TN7</code></td><td>98</td><td><code>TN7 4AA</code></td></tr>
  </tbody>
</table>
</div>

### 托基（TQ）· 10,108 个 postcode · 14 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>TQ12</code></td><td>1,720</td><td><code>TQ12 1AA</code></td></tr>
    <tr><td><code>TQ13</code></td><td>1,047</td><td><code>TQ13 0AA</code></td></tr>
    <tr><td><code>TQ9</code></td><td>936</td><td><code>TQ9 5AA</code></td></tr>
    <tr><td><code>TQ2</code></td><td>933</td><td><code>TQ2 5AA</code></td></tr>
    <tr><td><code>TQ1</code></td><td>922</td><td><code>TQ1 1AG</code></td></tr>
    <tr><td><code>TQ7</code></td><td>921</td><td><code>TQ7 1AA</code></td></tr>
    <tr><td><code>TQ3</code></td><td>749</td><td><code>TQ3 1AA</code></td></tr>
    <tr><td><code>TQ14</code></td><td>659</td><td><code>TQ14 0AA</code></td></tr>
    <tr><td><code>TQ5</code></td><td>650</td><td><code>TQ5 0AA</code></td></tr>
    <tr><td><code>TQ4</code></td><td>600</td><td><code>TQ4 5AA</code></td></tr>
    <tr><td><code>TQ6</code></td><td>456</td><td><code>TQ6 0AA</code></td></tr>
    <tr><td><code>TQ8</code></td><td>180</td><td><code>TQ8 8AA</code></td></tr>
    <tr><td><code>TQ10</code></td><td>178</td><td><code>TQ10 9AA</code></td></tr>
    <tr><td><code>TQ11</code></td><td>157</td><td><code>TQ11 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 特鲁罗（TR）· 12,562 个 postcode · 27 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>TR11</code></td><td>1,038</td><td><code>TR11 2AA</code></td></tr>
    <tr><td><code>TR1</code></td><td>928</td><td><code>TR1 1AA</code></td></tr>
    <tr><td><code>TR18</code></td><td>863</td><td><code>TR18 2AA</code></td></tr>
    <tr><td><code>TR14</code></td><td>855</td><td><code>TR14 0AA</code></td></tr>
    <tr><td><code>TR13</code></td><td>785</td><td><code>TR13 0AA</code></td></tr>
    <tr><td><code>TR15</code></td><td>724</td><td><code>TR15 1AA</code></td></tr>
    <tr><td><code>TR7</code></td><td>681</td><td><code>TR7 1AA</code></td></tr>
    <tr><td><code>TR16</code></td><td>668</td><td><code>TR16 4AA</code></td></tr>
    <tr><td><code>TR26</code></td><td>651</td><td><code>TR26 1AB</code></td></tr>
    <tr><td><code>TR8</code></td><td>604</td><td><code>TR8 4AA</code></td></tr>
    <tr><td><code>TR27</code></td><td>555</td><td><code>TR27 4AA</code></td></tr>
    <tr><td><code>TR2</code></td><td>535</td><td><code>TR2 4AA</code></td></tr>
    <tr><td><code>TR4</code></td><td>524</td><td><code>TR4 8AA</code></td></tr>
    <tr><td><code>TR19</code></td><td>518</td><td><code>TR19 6AA</code></td></tr>
    <tr><td><code>TR20</code></td><td>517</td><td><code>TR20 8AA</code></td></tr>
    <tr><td><code>TR3</code></td><td>490</td><td><code>TR3 6AA</code></td></tr>
    <tr><td><code>TR12</code></td><td>435</td><td><code>TR12 6AA</code></td></tr>
    <tr><td><code>TR10</code></td><td>384</td><td><code>TR10 8AA</code></td></tr>
    <tr><td><code>TR9</code></td><td>286</td><td><code>TR9 6AD</code></td></tr>
    <tr><td><code>TR5</code></td><td>184</td><td><code>TR5 0AA</code></td></tr>
    <tr><td><code>TR6</code></td><td>154</td><td><code>TR6 0AA</code></td></tr>
    <tr><td><code>TR17</code></td><td>93</td><td><code>TR17 0AA</code></td></tr>
    <tr><td><code>TR21</code></td><td>68</td><td><code>TR21 0AB</code></td></tr>
    <tr><td><code>TR24</code></td><td>17</td><td><code>TR24 0AB</code></td></tr>
    <tr><td><code>TR25</code></td><td>3</td><td><code>TR25 0QL</code></td></tr>
    <tr><td><code>TR22</code></td><td>1</td><td><code>TR22 0PL</code></td></tr>
    <tr><td><code>TR23</code></td><td>1</td><td><code>TR23 0PR</code></td></tr>
  </tbody>
</table>
</div>

### 伯明翰（B）· 41,888 个 postcode · 78 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>B31</code></td><td>1,163</td><td><code>B31 1AB</code></td></tr>
    <tr><td><code>B90</code></td><td>1,083</td><td><code>B90 1AA</code></td></tr>
    <tr><td><code>B77</code></td><td>1,006</td><td><code>B77 1AA</code></td></tr>
    <tr><td><code>B91</code></td><td>852</td><td><code>B91 1AA</code></td></tr>
    <tr><td><code>B60</code></td><td>849</td><td><code>B60 1AB</code></td></tr>
    <tr><td><code>B70</code></td><td>835</td><td><code>B70 0AA</code></td></tr>
    <tr><td><code>B23</code></td><td>825</td><td><code>B23 3AG</code></td></tr>
    <tr><td><code>B98</code></td><td>823</td><td><code>B98 0AA</code></td></tr>
    <tr><td><code>B97</code></td><td>807</td><td><code>B97 4AB</code></td></tr>
    <tr><td><code>B29</code></td><td>806</td><td><code>B29 4AA</code></td></tr>
    <tr><td><code>B63</code></td><td>782</td><td><code>B63 1AA</code></td></tr>
    <tr><td><code>B14</code></td><td>770</td><td><code>B14 4AA</code></td></tr>
    <tr><td><code>B32</code></td><td>759</td><td><code>B32 1AA</code></td></tr>
    <tr><td><code>B74</code></td><td>759</td><td><code>B74 2AA</code></td></tr>
    <tr><td><code>B61</code></td><td>747</td><td><code>B61 0AA</code></td></tr>
    <tr><td><code>B92</code></td><td>733</td><td><code>B92 0AA</code></td></tr>
    <tr><td><code>B37</code></td><td>730</td><td><code>B37 5AA</code></td></tr>
    <tr><td><code>B69</code></td><td>727</td><td><code>B69 1AA</code></td></tr>
    <tr><td><code>B45</code></td><td>716</td><td><code>B45 0AJ</code></td></tr>
    <tr><td><code>B79</code></td><td>708</td><td><code>B79 0AA</code></td></tr>
    <tr><td><code>B33</code></td><td>691</td><td><code>B33 0AA</code></td></tr>
    <tr><td><code>B71</code></td><td>687</td><td><code>B71 1AA</code></td></tr>
    <tr><td><code>B13</code></td><td>663</td><td><code>B13 0AA</code></td></tr>
    <tr><td><code>B75</code></td><td>656</td><td><code>B75 5AA</code></td></tr>
    <tr><td><code>B78</code></td><td>650</td><td><code>B78 1AA</code></td></tr>
    <tr><td><code>B44</code></td><td>638</td><td><code>B44 0AA</code></td></tr>
    <tr><td><code>B30</code></td><td>609</td><td><code>B30 1AA</code></td></tr>
    <tr><td><code>B28</code></td><td>604</td><td><code>B28 0AA</code></td></tr>
    <tr><td><code>B11</code></td><td>598</td><td><code>B11 1AA</code></td></tr>
    <tr><td><code>B68</code></td><td>589</td><td><code>B68 0AA</code></td></tr>
    <tr><td><code>B8</code></td><td>579</td><td><code>B8 1AB</code></td></tr>
    <tr><td><code>B24</code></td><td>577</td><td><code>B24 0AA</code></td></tr>
    <tr><td><code>B62</code></td><td>577</td><td><code>B62 0AA</code></td></tr>
    <tr><td><code>B26</code></td><td>576</td><td><code>B26 1AA</code></td></tr>
    <tr><td><code>B36</code></td><td>574</td><td><code>B36 0AA</code></td></tr>
    <tr><td><code>B66</code></td><td>566</td><td><code>B66 1AA</code></td></tr>
    <tr><td><code>B17</code></td><td>556</td><td><code>B17 0AA</code></td></tr>
    <tr><td><code>B43</code></td><td>547</td><td><code>B43 5AA</code></td></tr>
    <tr><td><code>B73</code></td><td>544</td><td><code>B73 5AA</code></td></tr>
    <tr><td><code>B20</code></td><td>533</td><td><code>B20 1AA</code></td></tr>
    <tr><td><code>B76</code></td><td>529</td><td><code>B76 0AA</code></td></tr>
    <tr><td><code>B67</code></td><td>523</td><td><code>B67 5AA</code></td></tr>
    <tr><td><code>B65</code></td><td>517</td><td><code>B65 0AA</code></td></tr>
    <tr><td><code>B93</code></td><td>516</td><td><code>B93 0AA</code></td></tr>
    <tr><td><code>B16</code></td><td>497</td><td><code>B16 0AA</code></td></tr>
    <tr><td><code>B15</code></td><td>486</td><td><code>B15 1AE</code></td></tr>
    <tr><td><code>B46</code></td><td>481</td><td><code>B46 1AA</code></td></tr>
    <tr><td><code>B12</code></td><td>476</td><td><code>B12 0AA</code></td></tr>
    <tr><td><code>B64</code></td><td>474</td><td><code>B64 5AB</code></td></tr>
    <tr><td><code>B38</code></td><td>472</td><td><code>B38 0AA</code></td></tr>
    <tr><td><code>B18</code></td><td>462</td><td><code>B18 4AG</code></td></tr>
    <tr><td><code>B19</code></td><td>452</td><td><code>B19 1AA</code></td></tr>
    <tr><td><code>B42</code></td><td>439</td><td><code>B42 1AA</code></td></tr>
    <tr><td><code>B21</code></td><td>436</td><td><code>B21 0AB</code></td></tr>
    <tr><td><code>B27</code></td><td>432</td><td><code>B27 6AA</code></td></tr>
    <tr><td><code>B5</code></td><td>431</td><td><code>B5 4AA</code></td></tr>
    <tr><td><code>B6</code></td><td>419</td><td><code>B6 4AA</code></td></tr>
    <tr><td><code>B49</code></td><td>395</td><td><code>B49 5AA</code></td></tr>
    <tr><td><code>B9</code></td><td>395</td><td><code>B9 4AA</code></td></tr>
    <tr><td><code>B94</code></td><td>342</td><td><code>B94 5AA</code></td></tr>
    <tr><td><code>B95</code></td><td>328</td><td><code>B95 5AA</code></td></tr>
    <tr><td><code>B34</code></td><td>327</td><td><code>B34 6AA</code></td></tr>
    <tr><td><code>B1</code></td><td>320</td><td><code>B1 1AY</code></td></tr>
    <tr><td><code>B10</code></td><td>315</td><td><code>B10 0AB</code></td></tr>
    <tr><td><code>B35</code></td><td>292</td><td><code>B35 6AA</code></td></tr>
    <tr><td><code>B2</code></td><td>290</td><td><code>B2 2AB</code></td></tr>
    <tr><td><code>B25</code></td><td>277</td><td><code>B25 8AA</code></td></tr>
    <tr><td><code>B7</code></td><td>272</td><td><code>B7 4AA</code></td></tr>
    <tr><td><code>B72</code></td><td>242</td><td><code>B72 1AE</code></td></tr>
    <tr><td><code>B47</code></td><td>241</td><td><code>B47 5BN</code></td></tr>
    <tr><td><code>B80</code></td><td>219</td><td><code>B80 7AA</code></td></tr>
    <tr><td><code>B50</code></td><td>212</td><td><code>B50 4AA</code></td></tr>
    <tr><td><code>B96</code></td><td>211</td><td><code>B96 6AA</code></td></tr>
    <tr><td><code>B48</code></td><td>209</td><td><code>B48 7AA</code></td></tr>
    <tr><td><code>B4</code></td><td>208</td><td><code>B4 6AA</code></td></tr>
    <tr><td><code>B3</code></td><td>195</td><td><code>B3 1AG</code></td></tr>
    <tr><td><code>B99</code></td><td>48</td><td><code>B99 1AA</code></td></tr>
    <tr><td><code>B40</code></td><td>14</td><td><code>B40 1AB</code></td></tr>
  </tbody>
</table>
</div>

### 剑桥（CB）· 11,262 个 postcode · 16 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CB1</code></td><td>1,155</td><td><code>CB1 0AG</code></td></tr>
    <tr><td><code>CB8</code></td><td>1,072</td><td><code>CB8 0AA</code></td></tr>
    <tr><td><code>CB6</code></td><td>926</td><td><code>CB6 1AA</code></td></tr>
    <tr><td><code>CB4</code></td><td>905</td><td><code>CB4 0AB</code></td></tr>
    <tr><td><code>CB23</code></td><td>884</td><td><code>CB23 1AA</code></td></tr>
    <tr><td><code>CB9</code></td><td>844</td><td><code>CB9 0AA</code></td></tr>
    <tr><td><code>CB24</code></td><td>817</td><td><code>CB24 1AA</code></td></tr>
    <tr><td><code>CB7</code></td><td>752</td><td><code>CB7 4AA</code></td></tr>
    <tr><td><code>CB22</code></td><td>610</td><td><code>CB22 3AA</code></td></tr>
    <tr><td><code>CB2</code></td><td>590</td><td><code>CB2 0AA</code></td></tr>
    <tr><td><code>CB10</code></td><td>579</td><td><code>CB10 1AA</code></td></tr>
    <tr><td><code>CB11</code></td><td>550</td><td><code>CB11 3AA</code></td></tr>
    <tr><td><code>CB21</code></td><td>445</td><td><code>CB21 4AA</code></td></tr>
    <tr><td><code>CB25</code></td><td>429</td><td><code>CB25 0AA</code></td></tr>
    <tr><td><code>CB3</code></td><td>423</td><td><code>CB3 0AA</code></td></tr>
    <tr><td><code>CB5</code></td><td>281</td><td><code>CB5 8AA</code></td></tr>
  </tbody>
</table>
</div>

### 切斯特（CH）· 19,109 个 postcode · 38 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CH7</code></td><td>1,589</td><td><code>CH7 1AA</code></td></tr>
    <tr><td><code>CH5</code></td><td>1,175</td><td><code>CH5 1AB</code></td></tr>
    <tr><td><code>CH3</code></td><td>1,112</td><td><code>CH3 5AA</code></td></tr>
    <tr><td><code>CH1</code></td><td>1,055</td><td><code>CH1 1AB</code></td></tr>
    <tr><td><code>CH66</code></td><td>1,001</td><td><code>CH66 0NA</code></td></tr>
    <tr><td><code>CH43</code></td><td>934</td><td><code>CH43 0AD</code></td></tr>
    <tr><td><code>CH4</code></td><td>926</td><td><code>CH4 0AA</code></td></tr>
    <tr><td><code>CH2</code></td><td>853</td><td><code>CH2 1AA</code></td></tr>
    <tr><td><code>CH63</code></td><td>824</td><td><code>CH63 0EA</code></td></tr>
    <tr><td><code>CH62</code></td><td>823</td><td><code>CH62 0AA</code></td></tr>
    <tr><td><code>CH65</code></td><td>820</td><td><code>CH65 0AA</code></td></tr>
    <tr><td><code>CH41</code></td><td>789</td><td><code>CH41 0AA</code></td></tr>
    <tr><td><code>CH44</code></td><td>772</td><td><code>CH44 0AA</code></td></tr>
    <tr><td><code>CH45</code></td><td>759</td><td><code>CH45 0JA</code></td></tr>
    <tr><td><code>CH42</code></td><td>688</td><td><code>CH42 0AA</code></td></tr>
    <tr><td><code>CH8</code></td><td>680</td><td><code>CH8 7AA</code></td></tr>
    <tr><td><code>CH49</code></td><td>673</td><td><code>CH49 0AB</code></td></tr>
    <tr><td><code>CH64</code></td><td>643</td><td><code>CH64 0SA</code></td></tr>
    <tr><td><code>CH46</code></td><td>593</td><td><code>CH46 0PA</code></td></tr>
    <tr><td><code>CH48</code></td><td>502</td><td><code>CH48 0AB</code></td></tr>
    <tr><td><code>CH60</code></td><td>461</td><td><code>CH60 0AA</code></td></tr>
    <tr><td><code>CH6</code></td><td>443</td><td><code>CH6 5AB</code></td></tr>
    <tr><td><code>CH61</code></td><td>418</td><td><code>CH61 0HA</code></td></tr>
    <tr><td><code>CH47</code></td><td>343</td><td><code>CH47 0JY</code></td></tr>
    <tr><td><code>CH34</code></td><td>62</td><td><code>CH34 9BW</code></td></tr>
    <tr><td><code>CH70</code></td><td>42</td><td><code>CH70 8AA</code></td></tr>
    <tr><td><code>CH25</code></td><td>35</td><td><code>CH25 9BJ</code></td></tr>
    <tr><td><code>CH27</code></td><td>19</td><td><code>CH27 9BT</code></td></tr>
    <tr><td><code>CH29</code></td><td>18</td><td><code>CH29 9BJ</code></td></tr>
    <tr><td><code>CH99</code></td><td>17</td><td><code>CH99 9AA</code></td></tr>
    <tr><td><code>CH32</code></td><td>14</td><td><code>CH32 9AX</code></td></tr>
    <tr><td><code>CH33</code></td><td>9</td><td><code>CH33 9BF</code></td></tr>
    <tr><td><code>CH31</code></td><td>6</td><td><code>CH31 9ES</code></td></tr>
    <tr><td><code>CH26</code></td><td>5</td><td><code>CH26 9ES</code></td></tr>
    <tr><td><code>CH28</code></td><td>3</td><td><code>CH28 9AE</code></td></tr>
    <tr><td><code>CH30</code></td><td>1</td><td><code>CH30 9BQ</code></td></tr>
    <tr><td><code>CH88</code></td><td>1</td><td><code>CH88 3AN</code></td></tr>
    <tr><td><code>CH90</code></td><td>1</td><td><code>CH90 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 考文垂（CV）· 21,264 个 postcode · 24 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CV37</code></td><td>1,590</td><td><code>CV37 0AA</code></td></tr>
    <tr><td><code>CV6</code></td><td>1,541</td><td><code>CV6 1AB</code></td></tr>
    <tr><td><code>CV3</code></td><td>1,370</td><td><code>CV3 1AA</code></td></tr>
    <tr><td><code>CV2</code></td><td>1,240</td><td><code>CV2 1AA</code></td></tr>
    <tr><td><code>CV10</code></td><td>1,044</td><td><code>CV10 0AA</code></td></tr>
    <tr><td><code>CV34</code></td><td>1,002</td><td><code>CV34 0AA</code></td></tr>
    <tr><td><code>CV35</code></td><td>986</td><td><code>CV35 0AA</code></td></tr>
    <tr><td><code>CV21</code></td><td>973</td><td><code>CV21 1AA</code></td></tr>
    <tr><td><code>CV11</code></td><td>948</td><td><code>CV11 4AD</code></td></tr>
    <tr><td><code>CV5</code></td><td>942</td><td><code>CV5 6AA</code></td></tr>
    <tr><td><code>CV32</code></td><td>919</td><td><code>CV32 4AA</code></td></tr>
    <tr><td><code>CV23</code></td><td>882</td><td><code>CV23 0AB</code></td></tr>
    <tr><td><code>CV22</code></td><td>845</td><td><code>CV22 5AA</code></td></tr>
    <tr><td><code>CV31</code></td><td>807</td><td><code>CV31 1AA</code></td></tr>
    <tr><td><code>CV7</code></td><td>804</td><td><code>CV7 7AA</code></td></tr>
    <tr><td><code>CV8</code></td><td>796</td><td><code>CV8 1AA</code></td></tr>
    <tr><td><code>CV1</code></td><td>760</td><td><code>CV1 1AH</code></td></tr>
    <tr><td><code>CV4</code></td><td>705</td><td><code>CV4 0AW</code></td></tr>
    <tr><td><code>CV12</code></td><td>666</td><td><code>CV12 0AA</code></td></tr>
    <tr><td><code>CV9</code></td><td>665</td><td><code>CV9 1AA</code></td></tr>
    <tr><td><code>CV47</code></td><td>644</td><td><code>CV47 0AB</code></td></tr>
    <tr><td><code>CV36</code></td><td>415</td><td><code>CV36 4AA</code></td></tr>
    <tr><td><code>CV13</code></td><td>372</td><td><code>CV13 0AA</code></td></tr>
    <tr><td><code>CV33</code></td><td>348</td><td><code>CV33 8AA</code></td></tr>
  </tbody>
</table>
</div>

### 克鲁（CW）· 9,873 个 postcode · 13 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CW1</code></td><td>1,178</td><td><code>CW1 2AF</code></td></tr>
    <tr><td><code>CW8</code></td><td>1,117</td><td><code>CW8 1AB</code></td></tr>
    <tr><td><code>CW12</code></td><td>1,072</td><td><code>CW12 1AB</code></td></tr>
    <tr><td><code>CW9</code></td><td>1,054</td><td><code>CW9 5AA</code></td></tr>
    <tr><td><code>CW2</code></td><td>1,049</td><td><code>CW2 5AA</code></td></tr>
    <tr><td><code>CW5</code></td><td>1,011</td><td><code>CW5 5AA</code></td></tr>
    <tr><td><code>CW7</code></td><td>869</td><td><code>CW7 1AA</code></td></tr>
    <tr><td><code>CW11</code></td><td>820</td><td><code>CW11 1AA</code></td></tr>
    <tr><td><code>CW6</code></td><td>556</td><td><code>CW6 0AB</code></td></tr>
    <tr><td><code>CW10</code></td><td>453</td><td><code>CW10 0AA</code></td></tr>
    <tr><td><code>CW3</code></td><td>348</td><td><code>CW3 0AA</code></td></tr>
    <tr><td><code>CW4</code></td><td>344</td><td><code>CW4 7AB</code></td></tr>
    <tr><td><code>CW98</code></td><td>2</td><td><code>CW98 1AD</code></td></tr>
  </tbody>
</table>
</div>

### 德比（DE）· 18,015 个 postcode · 24 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DE21</code></td><td>1,261</td><td><code>DE21 2AD</code></td></tr>
    <tr><td><code>DE55</code></td><td>1,242</td><td><code>DE55 1AA</code></td></tr>
    <tr><td><code>DE24</code></td><td>1,192</td><td><code>DE24 0AA</code></td></tr>
    <tr><td><code>DE7</code></td><td>1,146</td><td><code>DE7 0AR</code></td></tr>
    <tr><td><code>DE22</code></td><td>1,090</td><td><code>DE22 1AA</code></td></tr>
    <tr><td><code>DE23</code></td><td>1,088</td><td><code>DE23 1AA</code></td></tr>
    <tr><td><code>DE11</code></td><td>1,086</td><td><code>DE11 0AA</code></td></tr>
    <tr><td><code>DE4</code></td><td>1,026</td><td><code>DE4 2AA</code></td></tr>
    <tr><td><code>DE13</code></td><td>998</td><td><code>DE13 0AA</code></td></tr>
    <tr><td><code>DE56</code></td><td>916</td><td><code>DE56 0AB</code></td></tr>
    <tr><td><code>DE6</code></td><td>797</td><td><code>DE6 1AA</code></td></tr>
    <tr><td><code>DE14</code></td><td>793</td><td><code>DE14 1AA</code></td></tr>
    <tr><td><code>DE1</code></td><td>710</td><td><code>DE1 0FD</code></td></tr>
    <tr><td><code>DE12</code></td><td>568</td><td><code>DE12 6AA</code></td></tr>
    <tr><td><code>DE65</code></td><td>557</td><td><code>DE65 5AA</code></td></tr>
    <tr><td><code>DE15</code></td><td>549</td><td><code>DE15 0AA</code></td></tr>
    <tr><td><code>DE5</code></td><td>539</td><td><code>DE5 3AA</code></td></tr>
    <tr><td><code>DE73</code></td><td>538</td><td><code>DE73 5AA</code></td></tr>
    <tr><td><code>DE3</code></td><td>466</td><td><code>DE3 0AA</code></td></tr>
    <tr><td><code>DE72</code></td><td>452</td><td><code>DE72 2AA</code></td></tr>
    <tr><td><code>DE75</code></td><td>346</td><td><code>DE75 7AA</code></td></tr>
    <tr><td><code>DE74</code></td><td>341</td><td><code>DE74 0AB</code></td></tr>
    <tr><td><code>DE45</code></td><td>313</td><td><code>DE45 1AA</code></td></tr>
    <tr><td><code>DE99</code></td><td>1</td><td><code>DE99 3AB</code></td></tr>
  </tbody>
</table>
</div>

### 达德利（DY）· 11,099 个 postcode · 14 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DY8</code></td><td>1,198</td><td><code>DY8 1AA</code></td></tr>
    <tr><td><code>DY10</code></td><td>1,001</td><td><code>DY10 1AA</code></td></tr>
    <tr><td><code>DY4</code></td><td>974</td><td><code>DY4 0AA</code></td></tr>
    <tr><td><code>DY5</code></td><td>945</td><td><code>DY5 1AA</code></td></tr>
    <tr><td><code>DY9</code></td><td>846</td><td><code>DY9 0AA</code></td></tr>
    <tr><td><code>DY3</code></td><td>812</td><td><code>DY3 1AA</code></td></tr>
    <tr><td><code>DY11</code></td><td>811</td><td><code>DY11 5AA</code></td></tr>
    <tr><td><code>DY1</code></td><td>792</td><td><code>DY1 1AE</code></td></tr>
    <tr><td><code>DY2</code></td><td>755</td><td><code>DY2 0AA</code></td></tr>
    <tr><td><code>DY6</code></td><td>750</td><td><code>DY6 0AA</code></td></tr>
    <tr><td><code>DY13</code></td><td>689</td><td><code>DY13 0AA</code></td></tr>
    <tr><td><code>DY14</code></td><td>603</td><td><code>DY14 0AA</code></td></tr>
    <tr><td><code>DY12</code></td><td>580</td><td><code>DY12 1AA</code></td></tr>
    <tr><td><code>DY7</code></td><td>343</td><td><code>DY7 5AA</code></td></tr>
  </tbody>
</table>
</div>

### 赫里福德（HR）· 6,524 个 postcode · 9 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HR2</code></td><td>1,313</td><td><code>HR2 0AA</code></td></tr>
    <tr><td><code>HR1</code></td><td>1,088</td><td><code>HR1 1AA</code></td></tr>
    <tr><td><code>HR4</code></td><td>946</td><td><code>HR4 0AA</code></td></tr>
    <tr><td><code>HR9</code></td><td>832</td><td><code>HR9 5AA</code></td></tr>
    <tr><td><code>HR6</code></td><td>806</td><td><code>HR6 0AA</code></td></tr>
    <tr><td><code>HR8</code></td><td>576</td><td><code>HR8 1AA</code></td></tr>
    <tr><td><code>HR3</code></td><td>435</td><td><code>HR3 5AA</code></td></tr>
    <tr><td><code>HR7</code></td><td>281</td><td><code>HR7 4AA</code></td></tr>
    <tr><td><code>HR5</code></td><td>247</td><td><code>HR5 3AA</code></td></tr>
  </tbody>
</table>
</div>

### 伊普斯维奇（IP）· 21,905 个 postcode · 34 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>IP14</code></td><td>1,626</td><td><code>IP14 1AA</code></td></tr>
    <tr><td><code>IP13</code></td><td>1,184</td><td><code>IP13 0AA</code></td></tr>
    <tr><td><code>IP1</code></td><td>1,114</td><td><code>IP1 1AA</code></td></tr>
    <tr><td><code>IP12</code></td><td>1,025</td><td><code>IP12 1AA</code></td></tr>
    <tr><td><code>IP11</code></td><td>976</td><td><code>IP11 0AA</code></td></tr>
    <tr><td><code>IP4</code></td><td>946</td><td><code>IP4 1AD</code></td></tr>
    <tr><td><code>IP28</code></td><td>879</td><td><code>IP28 1AA</code></td></tr>
    <tr><td><code>IP22</code></td><td>872</td><td><code>IP22 1AA</code></td></tr>
    <tr><td><code>IP33</code></td><td>810</td><td><code>IP33 1AE</code></td></tr>
    <tr><td><code>IP31</code></td><td>798</td><td><code>IP31 1AA</code></td></tr>
    <tr><td><code>IP24</code></td><td>791</td><td><code>IP24 1AA</code></td></tr>
    <tr><td><code>IP3</code></td><td>766</td><td><code>IP3 0AB</code></td></tr>
    <tr><td><code>IP6</code></td><td>760</td><td><code>IP6 0AA</code></td></tr>
    <tr><td><code>IP17</code></td><td>733</td><td><code>IP17 1AA</code></td></tr>
    <tr><td><code>IP7</code></td><td>718</td><td><code>IP7 5AA</code></td></tr>
    <tr><td><code>IP2</code></td><td>717</td><td><code>IP2 0AB</code></td></tr>
    <tr><td><code>IP25</code></td><td>635</td><td><code>IP25 5AB</code></td></tr>
    <tr><td><code>IP30</code></td><td>608</td><td><code>IP30 0AA</code></td></tr>
    <tr><td><code>IP19</code></td><td>598</td><td><code>IP19 0AA</code></td></tr>
    <tr><td><code>IP21</code></td><td>530</td><td><code>IP21 4AA</code></td></tr>
    <tr><td><code>IP27</code></td><td>518</td><td><code>IP27 0AA</code></td></tr>
    <tr><td><code>IP9</code></td><td>496</td><td><code>IP9 1AA</code></td></tr>
    <tr><td><code>IP8</code></td><td>486</td><td><code>IP8 3AA</code></td></tr>
    <tr><td><code>IP5</code></td><td>461</td><td><code>IP5 1AA</code></td></tr>
    <tr><td><code>IP32</code></td><td>458</td><td><code>IP32 6AD</code></td></tr>
    <tr><td><code>IP29</code></td><td>408</td><td><code>IP29 4AA</code></td></tr>
    <tr><td><code>IP26</code></td><td>341</td><td><code>IP26 4AA</code></td></tr>
    <tr><td><code>IP23</code></td><td>340</td><td><code>IP23 7AB</code></td></tr>
    <tr><td><code>IP20</code></td><td>328</td><td><code>IP20 0AA</code></td></tr>
    <tr><td><code>IP16</code></td><td>325</td><td><code>IP16 4AA</code></td></tr>
    <tr><td><code>IP18</code></td><td>295</td><td><code>IP18 6AA</code></td></tr>
    <tr><td><code>IP10</code></td><td>191</td><td><code>IP10 0AA</code></td></tr>
    <tr><td><code>IP15</code></td><td>165</td><td><code>IP15 5AA</code></td></tr>
    <tr><td><code>IP98</code></td><td>7</td><td><code>IP98 1ER</code></td></tr>
  </tbody>
</table>
</div>

### 利物浦（L）· 20,873 个 postcode · 48 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>L20</code></td><td>985</td><td><code>L20 0AD</code></td></tr>
    <tr><td><code>L36</code></td><td>969</td><td><code>L36 0AA</code></td></tr>
    <tr><td><code>L25</code></td><td>858</td><td><code>L25 0LA</code></td></tr>
    <tr><td><code>L31</code></td><td>796</td><td><code>L31 0AA</code></td></tr>
    <tr><td><code>L4</code></td><td>796</td><td><code>L4 0RA</code></td></tr>
    <tr><td><code>L39</code></td><td>759</td><td><code>L39 0EA</code></td></tr>
    <tr><td><code>L35</code></td><td>744</td><td><code>L35 0LA</code></td></tr>
    <tr><td><code>L23</code></td><td>708</td><td><code>L23 0AB</code></td></tr>
    <tr><td><code>L8</code></td><td>701</td><td><code>L8 0AB</code></td></tr>
    <tr><td><code>L37</code></td><td>686</td><td><code>L37 0AA</code></td></tr>
    <tr><td><code>L9</code></td><td>628</td><td><code>L9 0EA</code></td></tr>
    <tr><td><code>L12</code></td><td>588</td><td><code>L12 0AA</code></td></tr>
    <tr><td><code>L3</code></td><td>575</td><td><code>L3 0AB</code></td></tr>
    <tr><td><code>L40</code></td><td>573</td><td><code>L40 0AA</code></td></tr>
    <tr><td><code>L21</code></td><td>572</td><td><code>L21 0DA</code></td></tr>
    <tr><td><code>L13</code></td><td>561</td><td><code>L13 0AA</code></td></tr>
    <tr><td><code>L18</code></td><td>556</td><td><code>L18 0HA</code></td></tr>
    <tr><td><code>L11</code></td><td>549</td><td><code>L11 0AA</code></td></tr>
    <tr><td><code>L33</code></td><td>547</td><td><code>L33 0AB</code></td></tr>
    <tr><td><code>L32</code></td><td>542</td><td><code>L32 0AA</code></td></tr>
    <tr><td><code>L6</code></td><td>504</td><td><code>L6 0AA</code></td></tr>
    <tr><td><code>L19</code></td><td>492</td><td><code>L19 0AA</code></td></tr>
    <tr><td><code>L14</code></td><td>479</td><td><code>L14 0AA</code></td></tr>
    <tr><td><code>L15</code></td><td>473</td><td><code>L15 0AA</code></td></tr>
    <tr><td><code>L34</code></td><td>472</td><td><code>L34 0BA</code></td></tr>
    <tr><td><code>L7</code></td><td>462</td><td><code>L7 0AB</code></td></tr>
    <tr><td><code>L30</code></td><td>460</td><td><code>L30 0AA</code></td></tr>
    <tr><td><code>L1</code></td><td>458</td><td><code>L1 0AA</code></td></tr>
    <tr><td><code>L17</code></td><td>457</td><td><code>L17 0AA</code></td></tr>
    <tr><td><code>L5</code></td><td>436</td><td><code>L5 0BA</code></td></tr>
    <tr><td><code>L24</code></td><td>400</td><td><code>L24 0AA</code></td></tr>
    <tr><td><code>L26</code></td><td>379</td><td><code>L26 0AA</code></td></tr>
    <tr><td><code>L10</code></td><td>292</td><td><code>L10 0AD</code></td></tr>
    <tr><td><code>L22</code></td><td>281</td><td><code>L22 0AB</code></td></tr>
    <tr><td><code>L16</code></td><td>247</td><td><code>L16 0JA</code></td></tr>
    <tr><td><code>L69</code></td><td>224</td><td><code>L69 1BY</code></td></tr>
    <tr><td><code>L2</code></td><td>170</td><td><code>L2 0AA</code></td></tr>
    <tr><td><code>L27</code></td><td>156</td><td><code>L27 0YA</code></td></tr>
    <tr><td><code>L28</code></td><td>116</td><td><code>L28 0QA</code></td></tr>
    <tr><td><code>L38</code></td><td>100</td><td><code>L38 0AA</code></td></tr>
    <tr><td><code>L72</code></td><td>33</td><td><code>L72 0AD</code></td></tr>
    <tr><td><code>L74</code></td><td>25</td><td><code>L74 4AA</code></td></tr>
    <tr><td><code>L29</code></td><td>23</td><td><code>L29 1YB</code></td></tr>
    <tr><td><code>L70</code></td><td>15</td><td><code>L70 1AB</code></td></tr>
    <tr><td><code>L71</code></td><td>12</td><td><code>L71 2AA</code></td></tr>
    <tr><td><code>L75</code></td><td>12</td><td><code>L75 1AX</code></td></tr>
    <tr><td><code>L67</code></td><td>1</td><td><code>L67 1AA</code></td></tr>
    <tr><td><code>L68</code></td><td>1</td><td><code>L68 0AQ</code></td></tr>
  </tbody>
</table>
</div>

### 莱斯特（LE）· 23,359 个 postcode · 26 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>LE2</code></td><td>2,062</td><td><code>LE2 0AA</code></td></tr>
    <tr><td><code>LE4</code></td><td>1,864</td><td><code>LE4 0AA</code></td></tr>
    <tr><td><code>LE3</code></td><td>1,830</td><td><code>LE3 0AA</code></td></tr>
    <tr><td><code>LE12</code></td><td>1,609</td><td><code>LE12 5AA</code></td></tr>
    <tr><td><code>LE67</code></td><td>1,562</td><td><code>LE67 0BE</code></td></tr>
    <tr><td><code>LE5</code></td><td>1,467</td><td><code>LE5 0AA</code></td></tr>
    <tr><td><code>LE9</code></td><td>1,290</td><td><code>LE9 0DA</code></td></tr>
    <tr><td><code>LE7</code></td><td>1,244</td><td><code>LE7 1AD</code></td></tr>
    <tr><td><code>LE11</code></td><td>1,208</td><td><code>LE11 1AB</code></td></tr>
    <tr><td><code>LE10</code></td><td>1,190</td><td><code>LE10 0AA</code></td></tr>
    <tr><td><code>LE15</code></td><td>1,115</td><td><code>LE15 0BZ</code></td></tr>
    <tr><td><code>LE16</code></td><td>1,084</td><td><code>LE16 0AE</code></td></tr>
    <tr><td><code>LE8</code></td><td>888</td><td><code>LE8 0AB</code></td></tr>
    <tr><td><code>LE17</code></td><td>824</td><td><code>LE17 4AB</code></td></tr>
    <tr><td><code>LE18</code></td><td>743</td><td><code>LE18 1AA</code></td></tr>
    <tr><td><code>LE1</code></td><td>721</td><td><code>LE1 1AA</code></td></tr>
    <tr><td><code>LE14</code></td><td>687</td><td><code>LE14 2AA</code></td></tr>
    <tr><td><code>LE13</code></td><td>651</td><td><code>LE13 0AA</code></td></tr>
    <tr><td><code>LE19</code></td><td>513</td><td><code>LE19 0AL</code></td></tr>
    <tr><td><code>LE65</code></td><td>467</td><td><code>LE65 1AA</code></td></tr>
    <tr><td><code>LE6</code></td><td>259</td><td><code>LE6 0AA</code></td></tr>
    <tr><td><code>LE87</code></td><td>39</td><td><code>LE87 2AD</code></td></tr>
    <tr><td><code>LE41</code></td><td>21</td><td><code>LE41 9BF</code></td></tr>
    <tr><td><code>LE21</code></td><td>14</td><td><code>LE21 3FJ</code></td></tr>
    <tr><td><code>LE94</code></td><td>4</td><td><code>LE94 0AA</code></td></tr>
    <tr><td><code>LE95</code></td><td>3</td><td><code>LE95 2AA</code></td></tr>
  </tbody>
</table>
</div>

### 林肯（LN）· 9,580 个 postcode · 13 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>LN6</code></td><td>1,489</td><td><code>LN6 0AA</code></td></tr>
    <tr><td><code>LN11</code></td><td>1,184</td><td><code>LN11 0AA</code></td></tr>
    <tr><td><code>LN2</code></td><td>1,165</td><td><code>LN2 1AA</code></td></tr>
    <tr><td><code>LN4</code></td><td>1,143</td><td><code>LN4 1AA</code></td></tr>
    <tr><td><code>LN5</code></td><td>1,027</td><td><code>LN5 0AA</code></td></tr>
    <tr><td><code>LN1</code></td><td>928</td><td><code>LN1 1AB</code></td></tr>
    <tr><td><code>LN8</code></td><td>693</td><td><code>LN8 2AA</code></td></tr>
    <tr><td><code>LN12</code></td><td>437</td><td><code>LN12 1AA</code></td></tr>
    <tr><td><code>LN9</code></td><td>404</td><td><code>LN9 5AA</code></td></tr>
    <tr><td><code>LN13</code></td><td>335</td><td><code>LN13 0AA</code></td></tr>
    <tr><td><code>LN3</code></td><td>296</td><td><code>LN3 4AA</code></td></tr>
    <tr><td><code>LN7</code></td><td>270</td><td><code>LN7 6AA</code></td></tr>
    <tr><td><code>LN10</code></td><td>209</td><td><code>LN10 5DS</code></td></tr>
  </tbody>
</table>
</div>

### 曼彻斯特（M）· 32,428 个 postcode · 46 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>M33</code></td><td>1,555</td><td><code>M33 0AW</code></td></tr>
    <tr><td><code>M40</code></td><td>1,398</td><td><code>M40 0AB</code></td></tr>
    <tr><td><code>M34</code></td><td>1,283</td><td><code>M34 0AE</code></td></tr>
    <tr><td><code>M24</code></td><td>1,274</td><td><code>M24 0BZ</code></td></tr>
    <tr><td><code>M22</code></td><td>1,207</td><td><code>M22 0AD</code></td></tr>
    <tr><td><code>M20</code></td><td>1,145</td><td><code>M20 1AA</code></td></tr>
    <tr><td><code>M28</code></td><td>1,118</td><td><code>M28 0AA</code></td></tr>
    <tr><td><code>M27</code></td><td>1,103</td><td><code>M27 0AA</code></td></tr>
    <tr><td><code>M9</code></td><td>1,086</td><td><code>M9 0FN</code></td></tr>
    <tr><td><code>M14</code></td><td>1,045</td><td><code>M14 0DW</code></td></tr>
    <tr><td><code>M41</code></td><td>1,020</td><td><code>M41 0AA</code></td></tr>
    <tr><td><code>M30</code></td><td>946</td><td><code>M30 0AA</code></td></tr>
    <tr><td><code>M16</code></td><td>880</td><td><code>M16 0AA</code></td></tr>
    <tr><td><code>M26</code></td><td>867</td><td><code>M26 1AA</code></td></tr>
    <tr><td><code>M6</code></td><td>838</td><td><code>M6 5AA</code></td></tr>
    <tr><td><code>M23</code></td><td>819</td><td><code>M23 0AA</code></td></tr>
    <tr><td><code>M19</code></td><td>807</td><td><code>M19 1AA</code></td></tr>
    <tr><td><code>M8</code></td><td>801</td><td><code>M8 0AA</code></td></tr>
    <tr><td><code>M25</code></td><td>786</td><td><code>M25 0AA</code></td></tr>
    <tr><td><code>M7</code></td><td>779</td><td><code>M7 1AA</code></td></tr>
    <tr><td><code>M11</code></td><td>759</td><td><code>M11 1AA</code></td></tr>
    <tr><td><code>M21</code></td><td>728</td><td><code>M21 0AA</code></td></tr>
    <tr><td><code>M32</code></td><td>682</td><td><code>M32 0AA</code></td></tr>
    <tr><td><code>M3</code></td><td>647</td><td><code>M3 1AA</code></td></tr>
    <tr><td><code>M45</code></td><td>645</td><td><code>M45 0BU</code></td></tr>
    <tr><td><code>M5</code></td><td>639</td><td><code>M5 0AE</code></td></tr>
    <tr><td><code>M15</code></td><td>634</td><td><code>M15 4AB</code></td></tr>
    <tr><td><code>M43</code></td><td>623</td><td><code>M43 0AB</code></td></tr>
    <tr><td><code>M18</code></td><td>596</td><td><code>M18 7AA</code></td></tr>
    <tr><td><code>M46</code></td><td>577</td><td><code>M46 0AA</code></td></tr>
    <tr><td><code>M29</code></td><td>570</td><td><code>M29 2BB</code></td></tr>
    <tr><td><code>M1</code></td><td>552</td><td><code>M1 1AD</code></td></tr>
    <tr><td><code>M4</code></td><td>535</td><td><code>M4 1AA</code></td></tr>
    <tr><td><code>M35</code></td><td>532</td><td><code>M35 0AA</code></td></tr>
    <tr><td><code>M12</code></td><td>505</td><td><code>M12 0DB</code></td></tr>
    <tr><td><code>M13</code></td><td>487</td><td><code>M13 0AE</code></td></tr>
    <tr><td><code>M44</code></td><td>478</td><td><code>M44 0AG</code></td></tr>
    <tr><td><code>M38</code></td><td>332</td><td><code>M38 0AA</code></td></tr>
    <tr><td><code>M31</code></td><td>267</td><td><code>M31 4AA</code></td></tr>
    <tr><td><code>M2</code></td><td>213</td><td><code>M2 1AB</code></td></tr>
    <tr><td><code>M50</code></td><td>202</td><td><code>M50 1AB</code></td></tr>
    <tr><td><code>M17</code></td><td>159</td><td><code>M17 1AB</code></td></tr>
    <tr><td><code>M60</code></td><td>132</td><td><code>M60 0AA</code></td></tr>
    <tr><td><code>M61</code></td><td>85</td><td><code>M61 0AA</code></td></tr>
    <tr><td><code>M90</code></td><td>81</td><td><code>M90 1AF</code></td></tr>
    <tr><td><code>M99</code></td><td>11</td><td><code>M99 1AD</code></td></tr>
  </tbody>
</table>
</div>

### 米尔顿凯恩斯（MK）· 16,234 个 postcode · 28 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>MK45</code></td><td>1,318</td><td><code>MK45 1AA</code></td></tr>
    <tr><td><code>MK42</code></td><td>1,288</td><td><code>MK42 0AA</code></td></tr>
    <tr><td><code>MK18</code></td><td>1,267</td><td><code>MK18 1AA</code></td></tr>
    <tr><td><code>MK43</code></td><td>1,126</td><td><code>MK43 0AA</code></td></tr>
    <tr><td><code>MK41</code></td><td>1,053</td><td><code>MK41 0AA</code></td></tr>
    <tr><td><code>MK40</code></td><td>924</td><td><code>MK40 1AA</code></td></tr>
    <tr><td><code>MK17</code></td><td>909</td><td><code>MK17 0AA</code></td></tr>
    <tr><td><code>MK44</code></td><td>671</td><td><code>MK44 1AA</code></td></tr>
    <tr><td><code>MK3</code></td><td>666</td><td><code>MK3 4AA</code></td></tr>
    <tr><td><code>MK4</code></td><td>629</td><td><code>MK4 1AD</code></td></tr>
    <tr><td><code>MK10</code></td><td>628</td><td><code>MK10 0AA</code></td></tr>
    <tr><td><code>MK6</code></td><td>612</td><td><code>MK6 1AJ</code></td></tr>
    <tr><td><code>MK16</code></td><td>575</td><td><code>MK16 0AD</code></td></tr>
    <tr><td><code>MK8</code></td><td>505</td><td><code>MK8 0AB</code></td></tr>
    <tr><td><code>MK13</code></td><td>496</td><td><code>MK13 0AA</code></td></tr>
    <tr><td><code>MK14</code></td><td>474</td><td><code>MK14 5AA</code></td></tr>
    <tr><td><code>MK5</code></td><td>422</td><td><code>MK5 6AA</code></td></tr>
    <tr><td><code>MK7</code></td><td>399</td><td><code>MK7 6AA</code></td></tr>
    <tr><td><code>MK2</code></td><td>379</td><td><code>MK2 2AA</code></td></tr>
    <tr><td><code>MK19</code></td><td>349</td><td><code>MK19 6AA</code></td></tr>
    <tr><td><code>MK46</code></td><td>307</td><td><code>MK46 4AA</code></td></tr>
    <tr><td><code>MK12</code></td><td>298</td><td><code>MK12 5AB</code></td></tr>
    <tr><td><code>MK11</code></td><td>281</td><td><code>MK11 1AA</code></td></tr>
    <tr><td><code>MK9</code></td><td>263</td><td><code>MK9 1AA</code></td></tr>
    <tr><td><code>MK15</code></td><td>214</td><td><code>MK15 0AA</code></td></tr>
    <tr><td><code>MK1</code></td><td>108</td><td><code>MK1 1AS</code></td></tr>
    <tr><td><code>MK77</code></td><td>64</td><td><code>MK77 1AA</code></td></tr>
    <tr><td><code>MK20</code></td><td>9</td><td><code>MK20 0AF</code></td></tr>
  </tbody>
</table>
</div>

### 诺丁汉（NG）· 29,917 个 postcode · 31 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>NG5</code></td><td>1,927</td><td><code>NG5 0AA</code></td></tr>
    <tr><td><code>NG9</code></td><td>1,653</td><td><code>NG9 1AB</code></td></tr>
    <tr><td><code>NG17</code></td><td>1,646</td><td><code>NG17 0AZ</code></td></tr>
    <tr><td><code>NG16</code></td><td>1,453</td><td><code>NG16 1AA</code></td></tr>
    <tr><td><code>NG2</code></td><td>1,447</td><td><code>NG2 1AA</code></td></tr>
    <tr><td><code>NG34</code></td><td>1,375</td><td><code>NG34 0AA</code></td></tr>
    <tr><td><code>NG24</code></td><td>1,333</td><td><code>NG24 0AQ</code></td></tr>
    <tr><td><code>NG19</code></td><td>1,225</td><td><code>NG19 0AA</code></td></tr>
    <tr><td><code>NG18</code></td><td>1,207</td><td><code>NG18 1AE</code></td></tr>
    <tr><td><code>NG8</code></td><td>1,193</td><td><code>NG8 1AA</code></td></tr>
    <tr><td><code>NG7</code></td><td>1,183</td><td><code>NG7 1AA</code></td></tr>
    <tr><td><code>NG31</code></td><td>1,160</td><td><code>NG31 0AG</code></td></tr>
    <tr><td><code>NG3</code></td><td>1,031</td><td><code>NG3 1AA</code></td></tr>
    <tr><td><code>NG12</code></td><td>1,029</td><td><code>NG12 1AA</code></td></tr>
    <tr><td><code>NG15</code></td><td>1,017</td><td><code>NG15 0AA</code></td></tr>
    <tr><td><code>NG10</code></td><td>992</td><td><code>NG10 1AA</code></td></tr>
    <tr><td><code>NG22</code></td><td>926</td><td><code>NG22 0AA</code></td></tr>
    <tr><td><code>NG4</code></td><td>918</td><td><code>NG4 1AA</code></td></tr>
    <tr><td><code>NG11</code></td><td>910</td><td><code>NG11 0AA</code></td></tr>
    <tr><td><code>NG6</code></td><td>792</td><td><code>NG6 0AA</code></td></tr>
    <tr><td><code>NG23</code></td><td>775</td><td><code>NG23 5AA</code></td></tr>
    <tr><td><code>NG20</code></td><td>741</td><td><code>NG20 0AA</code></td></tr>
    <tr><td><code>NG13</code></td><td>718</td><td><code>NG13 0AA</code></td></tr>
    <tr><td><code>NG1</code></td><td>654</td><td><code>NG1 1AA</code></td></tr>
    <tr><td><code>NG32</code></td><td>624</td><td><code>NG32 1AA</code></td></tr>
    <tr><td><code>NG14</code></td><td>595</td><td><code>NG14 5AA</code></td></tr>
    <tr><td><code>NG21</code></td><td>588</td><td><code>NG21 0AA</code></td></tr>
    <tr><td><code>NG33</code></td><td>476</td><td><code>NG33 4AA</code></td></tr>
    <tr><td><code>NG25</code></td><td>290</td><td><code>NG25 0AA</code></td></tr>
    <tr><td><code>NG80</code></td><td>20</td><td><code>NG80 1AB</code></td></tr>
    <tr><td><code>NG90</code></td><td>19</td><td><code>NG90 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 北安普敦（NN）· 17,164 个 postcode · 19 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>NN3</code></td><td>1,315</td><td><code>NN3 0AN</code></td></tr>
    <tr><td><code>NN8</code></td><td>1,257</td><td><code>NN8 1AA</code></td></tr>
    <tr><td><code>NN14</code></td><td>1,225</td><td><code>NN14 1AA</code></td></tr>
    <tr><td><code>NN6</code></td><td>1,194</td><td><code>NN6 0AA</code></td></tr>
    <tr><td><code>NN11</code></td><td>1,185</td><td><code>NN11 0FW</code></td></tr>
    <tr><td><code>NN4</code></td><td>982</td><td><code>NN4 0AD</code></td></tr>
    <tr><td><code>NN15</code></td><td>951</td><td><code>NN15 4AA</code></td></tr>
    <tr><td><code>NN17</code></td><td>914</td><td><code>NN17 1AB</code></td></tr>
    <tr><td><code>NN5</code></td><td>895</td><td><code>NN5 4AA</code></td></tr>
    <tr><td><code>NN16</code></td><td>885</td><td><code>NN16 0AE</code></td></tr>
    <tr><td><code>NN7</code></td><td>861</td><td><code>NN7 1AA</code></td></tr>
    <tr><td><code>NN10</code></td><td>858</td><td><code>NN10 0AA</code></td></tr>
    <tr><td><code>NN12</code></td><td>838</td><td><code>NN12 6AA</code></td></tr>
    <tr><td><code>NN1</code></td><td>830</td><td><code>NN1 1AF</code></td></tr>
    <tr><td><code>NN2</code></td><td>797</td><td><code>NN2 1AG</code></td></tr>
    <tr><td><code>NN9</code></td><td>675</td><td><code>NN9 5AA</code></td></tr>
    <tr><td><code>NN18</code></td><td>658</td><td><code>NN18 0AB</code></td></tr>
    <tr><td><code>NN13</code></td><td>564</td><td><code>NN13 5AU</code></td></tr>
    <tr><td><code>NN29</code></td><td>280</td><td><code>NN29 7AA</code></td></tr>
  </tbody>
</table>
</div>

### 诺里奇（NR）· 24,315 个 postcode · 36 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>NR31</code></td><td>1,195</td><td><code>NR31 0AA</code></td></tr>
    <tr><td><code>NR13</code></td><td>1,108</td><td><code>NR13 3AA</code></td></tr>
    <tr><td><code>NR32</code></td><td>1,107</td><td><code>NR32 1AB</code></td></tr>
    <tr><td><code>NR30</code></td><td>977</td><td><code>NR30 1AA</code></td></tr>
    <tr><td><code>NR7</code></td><td>958</td><td><code>NR7 0AA</code></td></tr>
    <tr><td><code>NR14</code></td><td>942</td><td><code>NR14 6AA</code></td></tr>
    <tr><td><code>NR33</code></td><td>931</td><td><code>NR33 0AA</code></td></tr>
    <tr><td><code>NR12</code></td><td>924</td><td><code>NR12 0AA</code></td></tr>
    <tr><td><code>NR1</code></td><td>882</td><td><code>NR1 1AA</code></td></tr>
    <tr><td><code>NR20</code></td><td>868</td><td><code>NR20 3AA</code></td></tr>
    <tr><td><code>NR34</code></td><td>856</td><td><code>NR34 0AA</code></td></tr>
    <tr><td><code>NR3</code></td><td>817</td><td><code>NR3 1AA</code></td></tr>
    <tr><td><code>NR21</code></td><td>808</td><td><code>NR21 0AA</code></td></tr>
    <tr><td><code>NR11</code></td><td>776</td><td><code>NR11 6AA</code></td></tr>
    <tr><td><code>NR29</code></td><td>745</td><td><code>NR29 3AA</code></td></tr>
    <tr><td><code>NR10</code></td><td>736</td><td><code>NR10 3AA</code></td></tr>
    <tr><td><code>NR9</code></td><td>733</td><td><code>NR9 3AA</code></td></tr>
    <tr><td><code>NR2</code></td><td>728</td><td><code>NR2 1AB</code></td></tr>
    <tr><td><code>NR18</code></td><td>711</td><td><code>NR18 0AA</code></td></tr>
    <tr><td><code>NR19</code></td><td>666</td><td><code>NR19 1AA</code></td></tr>
    <tr><td><code>NR6</code></td><td>640</td><td><code>NR6 5AA</code></td></tr>
    <tr><td><code>NR5</code></td><td>632</td><td><code>NR5 0AA</code></td></tr>
    <tr><td><code>NR15</code></td><td>607</td><td><code>NR15 1AA</code></td></tr>
    <tr><td><code>NR28</code></td><td>606</td><td><code>NR28 0AA</code></td></tr>
    <tr><td><code>NR17</code></td><td>595</td><td><code>NR17 1AA</code></td></tr>
    <tr><td><code>NR4</code></td><td>569</td><td><code>NR4 6AA</code></td></tr>
    <tr><td><code>NR25</code></td><td>546</td><td><code>NR25 6AA</code></td></tr>
    <tr><td><code>NR16</code></td><td>505</td><td><code>NR16 1AA</code></td></tr>
    <tr><td><code>NR8</code></td><td>484</td><td><code>NR8 5AA</code></td></tr>
    <tr><td><code>NR35</code></td><td>453</td><td><code>NR35 1AA</code></td></tr>
    <tr><td><code>NR27</code></td><td>397</td><td><code>NR27 0AA</code></td></tr>
    <tr><td><code>NR26</code></td><td>296</td><td><code>NR26 8AA</code></td></tr>
    <tr><td><code>NR23</code></td><td>232</td><td><code>NR23 1AA</code></td></tr>
    <tr><td><code>NR24</code></td><td>210</td><td><code>NR24 2AA</code></td></tr>
    <tr><td><code>NR22</code></td><td>68</td><td><code>NR22 6AA</code></td></tr>
    <tr><td><code>NR99</code></td><td>7</td><td><code>NR99 1AB</code></td></tr>
  </tbody>
</table>
</div>

### 彼得伯勒（PE）· 27,799 个 postcode · 36 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>PE28</code></td><td>1,604</td><td><code>PE28 0AA</code></td></tr>
    <tr><td><code>PE11</code></td><td>1,362</td><td><code>PE11 1AE</code></td></tr>
    <tr><td><code>PE7</code></td><td>1,318</td><td><code>PE7 0LA</code></td></tr>
    <tr><td><code>PE12</code></td><td>1,298</td><td><code>PE12 0AA</code></td></tr>
    <tr><td><code>PE19</code></td><td>1,295</td><td><code>PE19 0AA</code></td></tr>
    <tr><td><code>PE30</code></td><td>1,261</td><td><code>PE30 1AA</code></td></tr>
    <tr><td><code>PE1</code></td><td>1,175</td><td><code>PE1 1AB</code></td></tr>
    <tr><td><code>PE21</code></td><td>1,116</td><td><code>PE21 0AA</code></td></tr>
    <tr><td><code>PE13</code></td><td>1,097</td><td><code>PE13 1AA</code></td></tr>
    <tr><td><code>PE6</code></td><td>1,043</td><td><code>PE6 0AA</code></td></tr>
    <tr><td><code>PE9</code></td><td>1,028</td><td><code>PE9 1AA</code></td></tr>
    <tr><td><code>PE29</code></td><td>1,016</td><td><code>PE29 1AA</code></td></tr>
    <tr><td><code>PE2</code></td><td>973</td><td><code>PE2 2AA</code></td></tr>
    <tr><td><code>PE15</code></td><td>972</td><td><code>PE15 0AA</code></td></tr>
    <tr><td><code>PE31</code></td><td>897</td><td><code>PE31 6AA</code></td></tr>
    <tr><td><code>PE22</code></td><td>774</td><td><code>PE22 0AA</code></td></tr>
    <tr><td><code>PE14</code></td><td>719</td><td><code>PE14 0AA</code></td></tr>
    <tr><td><code>PE25</code></td><td>719</td><td><code>PE25 1AA</code></td></tr>
    <tr><td><code>PE10</code></td><td>701</td><td><code>PE10 0AA</code></td></tr>
    <tr><td><code>PE8</code></td><td>652</td><td><code>PE8 4AA</code></td></tr>
    <tr><td><code>PE20</code></td><td>621</td><td><code>PE20 1AB</code></td></tr>
    <tr><td><code>PE32</code></td><td>602</td><td><code>PE32 1AA</code></td></tr>
    <tr><td><code>PE3</code></td><td>601</td><td><code>PE3 6AB</code></td></tr>
    <tr><td><code>PE27</code></td><td>549</td><td><code>PE27 3AB</code></td></tr>
    <tr><td><code>PE33</code></td><td>547</td><td><code>PE33 0AA</code></td></tr>
    <tr><td><code>PE24</code></td><td>540</td><td><code>PE24 4AA</code></td></tr>
    <tr><td><code>PE38</code></td><td>494</td><td><code>PE38 0AA</code></td></tr>
    <tr><td><code>PE4</code></td><td>493</td><td><code>PE4 5AA</code></td></tr>
    <tr><td><code>PE34</code></td><td>441</td><td><code>PE34 3AB</code></td></tr>
    <tr><td><code>PE37</code></td><td>428</td><td><code>PE37 7AA</code></td></tr>
    <tr><td><code>PE23</code></td><td>390</td><td><code>PE23 4AA</code></td></tr>
    <tr><td><code>PE26</code></td><td>369</td><td><code>PE26 1AA</code></td></tr>
    <tr><td><code>PE36</code></td><td>332</td><td><code>PE36 5AA</code></td></tr>
    <tr><td><code>PE16</code></td><td>307</td><td><code>PE16 6AA</code></td></tr>
    <tr><td><code>PE5</code></td><td>52</td><td><code>PE5 7AA</code></td></tr>
    <tr><td><code>PE35</code></td><td>13</td><td><code>PE35 6AB</code></td></tr>
  </tbody>
</table>
</div>

### 谢菲尔德（S）· 34,529 个 postcode · 52 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>S75</code></td><td>1,344</td><td><code>S75 1AA</code></td></tr>
    <tr><td><code>S70</code></td><td>1,292</td><td><code>S70 1AA</code></td></tr>
    <tr><td><code>S6</code></td><td>1,237</td><td><code>S6 1AA</code></td></tr>
    <tr><td><code>S71</code></td><td>1,223</td><td><code>S71 1AA</code></td></tr>
    <tr><td><code>S63</code></td><td>1,160</td><td><code>S63 0AF</code></td></tr>
    <tr><td><code>S43</code></td><td>1,115</td><td><code>S43 1AA</code></td></tr>
    <tr><td><code>S60</code></td><td>1,112</td><td><code>S60 1AA</code></td></tr>
    <tr><td><code>S81</code></td><td>1,108</td><td><code>S81 0AA</code></td></tr>
    <tr><td><code>S66</code></td><td>1,097</td><td><code>S66 1AA</code></td></tr>
    <tr><td><code>S40</code></td><td>1,087</td><td><code>S40 1AA</code></td></tr>
    <tr><td><code>S5</code></td><td>1,052</td><td><code>S5 0AA</code></td></tr>
    <tr><td><code>S80</code></td><td>1,035</td><td><code>S80 1AA</code></td></tr>
    <tr><td><code>S41</code></td><td>1,003</td><td><code>S41 0AA</code></td></tr>
    <tr><td><code>S2</code></td><td>980</td><td><code>S2 1AA</code></td></tr>
    <tr><td><code>S10</code></td><td>924</td><td><code>S10 1AE</code></td></tr>
    <tr><td><code>S35</code></td><td>888</td><td><code>S35 0AA</code></td></tr>
    <tr><td><code>S61</code></td><td>869</td><td><code>S61 1AA</code></td></tr>
    <tr><td><code>S8</code></td><td>853</td><td><code>S8 0AJ</code></td></tr>
    <tr><td><code>S42</code></td><td>851</td><td><code>S42 5AA</code></td></tr>
    <tr><td><code>S65</code></td><td>834</td><td><code>S65 1AA</code></td></tr>
    <tr><td><code>S36</code></td><td>767</td><td><code>S36 0BJ</code></td></tr>
    <tr><td><code>S73</code></td><td>756</td><td><code>S73 0AA</code></td></tr>
    <tr><td><code>S72</code></td><td>716</td><td><code>S72 0AA</code></td></tr>
    <tr><td><code>S9</code></td><td>707</td><td><code>S9 1AA</code></td></tr>
    <tr><td><code>S64</code></td><td>682</td><td><code>S64 0AA</code></td></tr>
    <tr><td><code>S11</code></td><td>659</td><td><code>S11 0AZ</code></td></tr>
    <tr><td><code>S12</code></td><td>654</td><td><code>S12 2AA</code></td></tr>
    <tr><td><code>S20</code></td><td>634</td><td><code>S20 1AA</code></td></tr>
    <tr><td><code>S44</code></td><td>629</td><td><code>S44 5AA</code></td></tr>
    <tr><td><code>S62</code></td><td>620</td><td><code>S62 5AA</code></td></tr>
    <tr><td><code>S18</code></td><td>594</td><td><code>S18 1AA</code></td></tr>
    <tr><td><code>S13</code></td><td>591</td><td><code>S13 7AA</code></td></tr>
    <tr><td><code>S26</code></td><td>548</td><td><code>S26 1AB</code></td></tr>
    <tr><td><code>S3</code></td><td>531</td><td><code>S3 7AA</code></td></tr>
    <tr><td><code>S74</code></td><td>521</td><td><code>S74 0AA</code></td></tr>
    <tr><td><code>S1</code></td><td>519</td><td><code>S1 1AA</code></td></tr>
    <tr><td><code>S45</code></td><td>517</td><td><code>S45 0AB</code></td></tr>
    <tr><td><code>S25</code></td><td>504</td><td><code>S25 1AA</code></td></tr>
    <tr><td><code>S21</code></td><td>468</td><td><code>S21 1AA</code></td></tr>
    <tr><td><code>S17</code></td><td>366</td><td><code>S17 3AA</code></td></tr>
    <tr><td><code>S7</code></td><td>302</td><td><code>S7 1AA</code></td></tr>
    <tr><td><code>S4</code></td><td>299</td><td><code>S4 7AA</code></td></tr>
    <tr><td><code>S32</code></td><td>206</td><td><code>S32 1AA</code></td></tr>
    <tr><td><code>S98</code></td><td>198</td><td><code>S98 1AB</code></td></tr>
    <tr><td><code>S14</code></td><td>183</td><td><code>S14 1AA</code></td></tr>
    <tr><td><code>S33</code></td><td>168</td><td><code>S33 0AA</code></td></tr>
    <tr><td><code>S97</code></td><td>39</td><td><code>S97 3AJ</code></td></tr>
    <tr><td><code>S99</code></td><td>35</td><td><code>S99 1AA</code></td></tr>
    <tr><td><code>S95</code></td><td>28</td><td><code>S95 1AA</code></td></tr>
    <tr><td><code>S96</code></td><td>14</td><td><code>S96 5AL</code></td></tr>
    <tr><td><code>S49</code></td><td>8</td><td><code>S49 1PF</code></td></tr>
    <tr><td><code>S94</code></td><td>2</td><td><code>S94 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 斯托克波特（SK）· 16,702 个 postcode · 19 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SK10</code></td><td>1,483</td><td><code>SK10 1AA</code></td></tr>
    <tr><td><code>SK8</code></td><td>1,328</td><td><code>SK8 1AA</code></td></tr>
    <tr><td><code>SK14</code></td><td>1,309</td><td><code>SK14 1AA</code></td></tr>
    <tr><td><code>SK6</code></td><td>1,274</td><td><code>SK6 0BJ</code></td></tr>
    <tr><td><code>SK17</code></td><td>1,231</td><td><code>SK17 0AA</code></td></tr>
    <tr><td><code>SK9</code></td><td>1,215</td><td><code>SK9 0BB</code></td></tr>
    <tr><td><code>SK11</code></td><td>1,117</td><td><code>SK11 0AA</code></td></tr>
    <tr><td><code>SK7</code></td><td>1,042</td><td><code>SK7 0AF</code></td></tr>
    <tr><td><code>SK13</code></td><td>1,000</td><td><code>SK13 0AA</code></td></tr>
    <tr><td><code>SK4</code></td><td>818</td><td><code>SK4 1AA</code></td></tr>
    <tr><td><code>SK15</code></td><td>671</td><td><code>SK15 1AA</code></td></tr>
    <tr><td><code>SK5</code></td><td>617</td><td><code>SK5 6AA</code></td></tr>
    <tr><td><code>SK3</code></td><td>613</td><td><code>SK3 0AB</code></td></tr>
    <tr><td><code>SK2</code></td><td>601</td><td><code>SK2 5AA</code></td></tr>
    <tr><td><code>SK23</code></td><td>541</td><td><code>SK23 0BA</code></td></tr>
    <tr><td><code>SK1</code></td><td>502</td><td><code>SK1 1AL</code></td></tr>
    <tr><td><code>SK12</code></td><td>493</td><td><code>SK12 1AA</code></td></tr>
    <tr><td><code>SK16</code></td><td>459</td><td><code>SK16 4AA</code></td></tr>
    <tr><td><code>SK22</code></td><td>388</td><td><code>SK22 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 特伦特河畔斯托克（ST）· 17,841 个 postcode · 22 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>ST5</code></td><td>2,048</td><td><code>ST5 0AA</code></td></tr>
    <tr><td><code>ST4</code></td><td>1,687</td><td><code>ST4 1AA</code></td></tr>
    <tr><td><code>ST3</code></td><td>1,650</td><td><code>ST3 1AA</code></td></tr>
    <tr><td><code>ST6</code></td><td>1,650</td><td><code>ST6 1AA</code></td></tr>
    <tr><td><code>ST7</code></td><td>1,356</td><td><code>ST7 1AB</code></td></tr>
    <tr><td><code>ST1</code></td><td>947</td><td><code>ST1 1AF</code></td></tr>
    <tr><td><code>ST16</code></td><td>928</td><td><code>ST16 1AA</code></td></tr>
    <tr><td><code>ST17</code></td><td>917</td><td><code>ST17 0AA</code></td></tr>
    <tr><td><code>ST13</code></td><td>913</td><td><code>ST13 5AB</code></td></tr>
    <tr><td><code>ST10</code></td><td>826</td><td><code>ST10 1AA</code></td></tr>
    <tr><td><code>ST2</code></td><td>757</td><td><code>ST2 0AA</code></td></tr>
    <tr><td><code>ST14</code></td><td>692</td><td><code>ST14 5AA</code></td></tr>
    <tr><td><code>ST15</code></td><td>689</td><td><code>ST15 0AA</code></td></tr>
    <tr><td><code>ST18</code></td><td>613</td><td><code>ST18 0AA</code></td></tr>
    <tr><td><code>ST8</code></td><td>531</td><td><code>ST8 6AA</code></td></tr>
    <tr><td><code>ST19</code></td><td>457</td><td><code>ST19 5AA</code></td></tr>
    <tr><td><code>ST9</code></td><td>334</td><td><code>ST9 0AA</code></td></tr>
    <tr><td><code>ST11</code></td><td>244</td><td><code>ST11 9AA</code></td></tr>
    <tr><td><code>ST20</code></td><td>220</td><td><code>ST20 0AA</code></td></tr>
    <tr><td><code>ST21</code></td><td>218</td><td><code>ST21 6AA</code></td></tr>
    <tr><td><code>ST12</code></td><td>122</td><td><code>ST12 9AA</code></td></tr>
    <tr><td><code>ST55</code></td><td>42</td><td><code>ST55 9GF</code></td></tr>
  </tbody>
</table>
</div>

### 什鲁斯伯里（SY）· 14,649 个 postcode · 26 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SY3</code></td><td>1,116</td><td><code>SY3 0AA</code></td></tr>
    <tr><td><code>SY4</code></td><td>1,084</td><td><code>SY4 1AA</code></td></tr>
    <tr><td><code>SY5</code></td><td>1,070</td><td><code>SY5 0AA</code></td></tr>
    <tr><td><code>SY1</code></td><td>1,033</td><td><code>SY1 1AD</code></td></tr>
    <tr><td><code>SY11</code></td><td>998</td><td><code>SY11 1AA</code></td></tr>
    <tr><td><code>SY23</code></td><td>986</td><td><code>SY23 1AB</code></td></tr>
    <tr><td><code>SY13</code></td><td>883</td><td><code>SY13 1AA</code></td></tr>
    <tr><td><code>SY21</code></td><td>871</td><td><code>SY21 0AA</code></td></tr>
    <tr><td><code>SY10</code></td><td>832</td><td><code>SY10 0AA</code></td></tr>
    <tr><td><code>SY8</code></td><td>823</td><td><code>SY8 1AA</code></td></tr>
    <tr><td><code>SY16</code></td><td>690</td><td><code>SY16 1AA</code></td></tr>
    <tr><td><code>SY2</code></td><td>580</td><td><code>SY2 5AA</code></td></tr>
    <tr><td><code>SY7</code></td><td>566</td><td><code>SY7 0AA</code></td></tr>
    <tr><td><code>SY20</code></td><td>421</td><td><code>SY20 0AQ</code></td></tr>
    <tr><td><code>SY22</code></td><td>420</td><td><code>SY22 5AA</code></td></tr>
    <tr><td><code>SY12</code></td><td>384</td><td><code>SY12 0AA</code></td></tr>
    <tr><td><code>SY14</code></td><td>347</td><td><code>SY14 7AA</code></td></tr>
    <tr><td><code>SY6</code></td><td>322</td><td><code>SY6 6AA</code></td></tr>
    <tr><td><code>SY15</code></td><td>255</td><td><code>SY15 6AA</code></td></tr>
    <tr><td><code>SY18</code></td><td>226</td><td><code>SY18 6AA</code></td></tr>
    <tr><td><code>SY25</code></td><td>218</td><td><code>SY25 6AA</code></td></tr>
    <tr><td><code>SY17</code></td><td>178</td><td><code>SY17 5AA</code></td></tr>
    <tr><td><code>SY24</code></td><td>146</td><td><code>SY24 5AA</code></td></tr>
    <tr><td><code>SY9</code></td><td>137</td><td><code>SY9 5AA</code></td></tr>
    <tr><td><code>SY19</code></td><td>55</td><td><code>SY19 7AA</code></td></tr>
    <tr><td><code>SY99</code></td><td>8</td><td><code>SY99 8AD</code></td></tr>
  </tbody>
</table>
</div>

### 特尔福德（TF）· 7,236 个 postcode · 13 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>TF2</code></td><td>1,139</td><td><code>TF2 0AA</code></td></tr>
    <tr><td><code>TF1</code></td><td>1,109</td><td><code>TF1 1AA</code></td></tr>
    <tr><td><code>TF9</code></td><td>1,030</td><td><code>TF9 1AA</code></td></tr>
    <tr><td><code>TF10</code></td><td>660</td><td><code>TF10 7AA</code></td></tr>
    <tr><td><code>TF3</code></td><td>653</td><td><code>TF3 1AA</code></td></tr>
    <tr><td><code>TF4</code></td><td>622</td><td><code>TF4 2AA</code></td></tr>
    <tr><td><code>TF7</code></td><td>517</td><td><code>TF7 4AA</code></td></tr>
    <tr><td><code>TF11</code></td><td>457</td><td><code>TF11 8AA</code></td></tr>
    <tr><td><code>TF6</code></td><td>306</td><td><code>TF6 5AA</code></td></tr>
    <tr><td><code>TF12</code></td><td>238</td><td><code>TF12 5AA</code></td></tr>
    <tr><td><code>TF13</code></td><td>203</td><td><code>TF13 6AA</code></td></tr>
    <tr><td><code>TF8</code></td><td>183</td><td><code>TF8 7AA</code></td></tr>
    <tr><td><code>TF5</code></td><td>119</td><td><code>TF5 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 沃灵顿（WA）· 18,345 个 postcode · 18 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>WA8</code></td><td>1,571</td><td><code>WA8 0AA</code></td></tr>
    <tr><td><code>WA3</code></td><td>1,520</td><td><code>WA3 1AB</code></td></tr>
    <tr><td><code>WA7</code></td><td>1,516</td><td><code>WA7 1AA</code></td></tr>
    <tr><td><code>WA4</code></td><td>1,446</td><td><code>WA4 1AA</code></td></tr>
    <tr><td><code>WA5</code></td><td>1,322</td><td><code>WA5 0AA</code></td></tr>
    <tr><td><code>WA9</code></td><td>1,314</td><td><code>WA9 1AD</code></td></tr>
    <tr><td><code>WA10</code></td><td>1,273</td><td><code>WA10 1AA</code></td></tr>
    <tr><td><code>WA15</code></td><td>1,190</td><td><code>WA15 0AB</code></td></tr>
    <tr><td><code>WA16</code></td><td>1,190</td><td><code>WA16 0AA</code></td></tr>
    <tr><td><code>WA14</code></td><td>1,131</td><td><code>WA14 1AD</code></td></tr>
    <tr><td><code>WA11</code></td><td>1,032</td><td><code>WA11 0AA</code></td></tr>
    <tr><td><code>WA6</code></td><td>980</td><td><code>WA6 0AA</code></td></tr>
    <tr><td><code>WA2</code></td><td>925</td><td><code>WA2 0AA</code></td></tr>
    <tr><td><code>WA1</code></td><td>777</td><td><code>WA1 1AF</code></td></tr>
    <tr><td><code>WA12</code></td><td>645</td><td><code>WA12 0AA</code></td></tr>
    <tr><td><code>WA13</code></td><td>492</td><td><code>WA13 0AA</code></td></tr>
    <tr><td><code>WA88</code></td><td>13</td><td><code>WA88 1AA</code></td></tr>
    <tr><td><code>WA55</code></td><td>8</td><td><code>WA55 1AQ</code></td></tr>
  </tbody>
</table>
</div>

### 伍斯特（WR）· 8,997 个 postcode · 16 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>WR11</code></td><td>1,218</td><td><code>WR11 1AA</code></td></tr>
    <tr><td><code>WR14</code></td><td>1,064</td><td><code>WR14 1AA</code></td></tr>
    <tr><td><code>WR9</code></td><td>890</td><td><code>WR9 0AA</code></td></tr>
    <tr><td><code>WR2</code></td><td>825</td><td><code>WR2 4AA</code></td></tr>
    <tr><td><code>WR5</code></td><td>821</td><td><code>WR5 1AA</code></td></tr>
    <tr><td><code>WR10</code></td><td>645</td><td><code>WR10 1AA</code></td></tr>
    <tr><td><code>WR4</code></td><td>628</td><td><code>WR4 0AA</code></td></tr>
    <tr><td><code>WR3</code></td><td>536</td><td><code>WR3 7AA</code></td></tr>
    <tr><td><code>WR6</code></td><td>523</td><td><code>WR6 5AA</code></td></tr>
    <tr><td><code>WR1</code></td><td>432</td><td><code>WR1 1AA</code></td></tr>
    <tr><td><code>WR13</code></td><td>378</td><td><code>WR13 5AA</code></td></tr>
    <tr><td><code>WR8</code></td><td>344</td><td><code>WR8 0AA</code></td></tr>
    <tr><td><code>WR15</code></td><td>259</td><td><code>WR15 8AA</code></td></tr>
    <tr><td><code>WR7</code></td><td>223</td><td><code>WR7 4AA</code></td></tr>
    <tr><td><code>WR12</code></td><td>208</td><td><code>WR12 7AA</code></td></tr>
    <tr><td><code>WR99</code></td><td>3</td><td><code>WR99 1AD</code></td></tr>
  </tbody>
</table>
</div>

### 沃尔索尔（WS）· 10,305 个 postcode · 15 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>WS15</code></td><td>1,072</td><td><code>WS15 1AA</code></td></tr>
    <tr><td><code>WS11</code></td><td>1,017</td><td><code>WS11 0AA</code></td></tr>
    <tr><td><code>WS3</code></td><td>1,003</td><td><code>WS3 1AA</code></td></tr>
    <tr><td><code>WS10</code></td><td>934</td><td><code>WS10 0AA</code></td></tr>
    <tr><td><code>WS13</code></td><td>903</td><td><code>WS13 2AA</code></td></tr>
    <tr><td><code>WS12</code></td><td>756</td><td><code>WS12 0AA</code></td></tr>
    <tr><td><code>WS2</code></td><td>739</td><td><code>WS2 0AA</code></td></tr>
    <tr><td><code>WS7</code></td><td>671</td><td><code>WS7 0AA</code></td></tr>
    <tr><td><code>WS9</code></td><td>628</td><td><code>WS9 0AA</code></td></tr>
    <tr><td><code>WS1</code></td><td>622</td><td><code>WS1 1AA</code></td></tr>
    <tr><td><code>WS14</code></td><td>584</td><td><code>WS14 0AA</code></td></tr>
    <tr><td><code>WS5</code></td><td>377</td><td><code>WS5 3AA</code></td></tr>
    <tr><td><code>WS6</code></td><td>339</td><td><code>WS6 6AA</code></td></tr>
    <tr><td><code>WS4</code></td><td>337</td><td><code>WS4 1AA</code></td></tr>
    <tr><td><code>WS8</code></td><td>323</td><td><code>WS8 6AA</code></td></tr>
  </tbody>
</table>
</div>

### 伍尔弗汉普顿（WV）· 10,646 个 postcode · 18 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>WV10</code></td><td>1,161</td><td><code>WV10 0AB</code></td></tr>
    <tr><td><code>WV6</code></td><td>1,044</td><td><code>WV6 0AA</code></td></tr>
    <tr><td><code>WV14</code></td><td>1,039</td><td><code>WV14 0AB</code></td></tr>
    <tr><td><code>WV4</code></td><td>738</td><td><code>WV4 4AA</code></td></tr>
    <tr><td><code>WV11</code></td><td>682</td><td><code>WV11 1AA</code></td></tr>
    <tr><td><code>WV1</code></td><td>677</td><td><code>WV1 1AA</code></td></tr>
    <tr><td><code>WV3</code></td><td>614</td><td><code>WV3 0AA</code></td></tr>
    <tr><td><code>WV16</code></td><td>559</td><td><code>WV16 4AA</code></td></tr>
    <tr><td><code>WV98</code></td><td>559</td><td><code>WV98 1AA</code></td></tr>
    <tr><td><code>WV99</code></td><td>520</td><td><code>WV99 1AA</code></td></tr>
    <tr><td><code>WV13</code></td><td>509</td><td><code>WV13 1AB</code></td></tr>
    <tr><td><code>WV12</code></td><td>503</td><td><code>WV12 4AA</code></td></tr>
    <tr><td><code>WV5</code></td><td>472</td><td><code>WV5 0AA</code></td></tr>
    <tr><td><code>WV2</code></td><td>453</td><td><code>WV2 1AA</code></td></tr>
    <tr><td><code>WV8</code></td><td>432</td><td><code>WV8 1AA</code></td></tr>
    <tr><td><code>WV15</code></td><td>294</td><td><code>WV15 5AA</code></td></tr>
    <tr><td><code>WV7</code></td><td>203</td><td><code>WV7 3AA</code></td></tr>
    <tr><td><code>WV9</code></td><td>187</td><td><code>WV9 5AA</code></td></tr>
  </tbody>
</table>
</div>

### 布莱克本（BB）· 13,611 个 postcode · 13 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BB5</code></td><td>1,554</td><td><code>BB5 0AA</code></td></tr>
    <tr><td><code>BB2</code></td><td>1,415</td><td><code>BB2 1AA</code></td></tr>
    <tr><td><code>BB9</code></td><td>1,395</td><td><code>BB9 0AA</code></td></tr>
    <tr><td><code>BB4</code></td><td>1,335</td><td><code>BB4 0BN</code></td></tr>
    <tr><td><code>BB1</code></td><td>1,308</td><td><code>BB1 1AE</code></td></tr>
    <tr><td><code>BB7</code></td><td>1,232</td><td><code>BB7 0BU</code></td></tr>
    <tr><td><code>BB12</code></td><td>978</td><td><code>BB12 0AD</code></td></tr>
    <tr><td><code>BB3</code></td><td>931</td><td><code>BB3 0AA</code></td></tr>
    <tr><td><code>BB10</code></td><td>893</td><td><code>BB10 1AA</code></td></tr>
    <tr><td><code>BB11</code></td><td>840</td><td><code>BB11 1AD</code></td></tr>
    <tr><td><code>BB8</code></td><td>785</td><td><code>BB8 0AA</code></td></tr>
    <tr><td><code>BB18</code></td><td>572</td><td><code>BB18 5AA</code></td></tr>
    <tr><td><code>BB6</code></td><td>373</td><td><code>BB6 7AA</code></td></tr>
  </tbody>
</table>
</div>

### 布拉德福德（BD）· 17,302 个 postcode · 27 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BD23</code></td><td>1,433</td><td><code>BD23 0AR</code></td></tr>
    <tr><td><code>BD20</code></td><td>1,380</td><td><code>BD20 0AB</code></td></tr>
    <tr><td><code>BD22</code></td><td>1,073</td><td><code>BD22 0AA</code></td></tr>
    <tr><td><code>BD13</code></td><td>975</td><td><code>BD13 1AA</code></td></tr>
    <tr><td><code>BD4</code></td><td>974</td><td><code>BD4 0AA</code></td></tr>
    <tr><td><code>BD21</code></td><td>945</td><td><code>BD21 1AA</code></td></tr>
    <tr><td><code>BD16</code></td><td>833</td><td><code>BD16 1AB</code></td></tr>
    <tr><td><code>BD6</code></td><td>742</td><td><code>BD6 1AA</code></td></tr>
    <tr><td><code>BD2</code></td><td>735</td><td><code>BD2 1AA</code></td></tr>
    <tr><td><code>BD18</code></td><td>732</td><td><code>BD18 1AA</code></td></tr>
    <tr><td><code>BD10</code></td><td>715</td><td><code>BD10 0AA</code></td></tr>
    <tr><td><code>BD19</code></td><td>702</td><td><code>BD19 3AA</code></td></tr>
    <tr><td><code>BD7</code></td><td>633</td><td><code>BD7 1AA</code></td></tr>
    <tr><td><code>BD17</code></td><td>630</td><td><code>BD17 5AA</code></td></tr>
    <tr><td><code>BD8</code></td><td>630</td><td><code>BD8 0AA</code></td></tr>
    <tr><td><code>BD5</code></td><td>621</td><td><code>BD5 0AA</code></td></tr>
    <tr><td><code>BD12</code></td><td>608</td><td><code>BD12 0AA</code></td></tr>
    <tr><td><code>BD3</code></td><td>579</td><td><code>BD3 0AA</code></td></tr>
    <tr><td><code>BD9</code></td><td>541</td><td><code>BD9 4AA</code></td></tr>
    <tr><td><code>BD1</code></td><td>468</td><td><code>BD1 1AF</code></td></tr>
    <tr><td><code>BD15</code></td><td>444</td><td><code>BD15 0AA</code></td></tr>
    <tr><td><code>BD24</code></td><td>337</td><td><code>BD24 0AA</code></td></tr>
    <tr><td><code>BD11</code></td><td>310</td><td><code>BD11 1AA</code></td></tr>
    <tr><td><code>BD14</code></td><td>239</td><td><code>BD14 6AA</code></td></tr>
    <tr><td><code>BD98</code></td><td>14</td><td><code>BD98 1GA</code></td></tr>
    <tr><td><code>BD99</code></td><td>5</td><td><code>BD99 2XE</code></td></tr>
    <tr><td><code>BD97</code></td><td>4</td><td><code>BD97 1AD</code></td></tr>
  </tbody>
</table>
</div>

### 博尔顿（BL）· 10,407 个 postcode · 12 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BL1</code></td><td>1,850</td><td><code>BL1 1AP</code></td></tr>
    <tr><td><code>BL3</code></td><td>1,383</td><td><code>BL3 1AA</code></td></tr>
    <tr><td><code>BL9</code></td><td>1,334</td><td><code>BL9 0AD</code></td></tr>
    <tr><td><code>BL2</code></td><td>1,151</td><td><code>BL2 1AA</code></td></tr>
    <tr><td><code>BL6</code></td><td>1,020</td><td><code>BL6 4AA</code></td></tr>
    <tr><td><code>BL8</code></td><td>1,012</td><td><code>BL8 1AA</code></td></tr>
    <tr><td><code>BL4</code></td><td>849</td><td><code>BL4 0AA</code></td></tr>
    <tr><td><code>BL5</code></td><td>707</td><td><code>BL5 1AA</code></td></tr>
    <tr><td><code>BL0</code></td><td>565</td><td><code>BL0 0AA</code></td></tr>
    <tr><td><code>BL7</code></td><td>508</td><td><code>BL7 0AA</code></td></tr>
    <tr><td><code>BL11</code></td><td>23</td><td><code>BL11 1AF</code></td></tr>
    <tr><td><code>BL78</code></td><td>5</td><td><code>BL78 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 卡莱尔（CA）· 12,902 个 postcode · 29 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CA14</code></td><td>1,309</td><td><code>CA14 1AA</code></td></tr>
    <tr><td><code>CA7</code></td><td>1,229</td><td><code>CA7 0AA</code></td></tr>
    <tr><td><code>CA11</code></td><td>1,118</td><td><code>CA11 0AA</code></td></tr>
    <tr><td><code>CA28</code></td><td>968</td><td><code>CA28 0DG</code></td></tr>
    <tr><td><code>CA2</code></td><td>955</td><td><code>CA2 4AA</code></td></tr>
    <tr><td><code>CA10</code></td><td>692</td><td><code>CA10 1AA</code></td></tr>
    <tr><td><code>CA1</code></td><td>674</td><td><code>CA1 1AA</code></td></tr>
    <tr><td><code>CA8</code></td><td>619</td><td><code>CA8 0AQ</code></td></tr>
    <tr><td><code>CA13</code></td><td>615</td><td><code>CA13 0AA</code></td></tr>
    <tr><td><code>CA15</code></td><td>577</td><td><code>CA15 6AA</code></td></tr>
    <tr><td><code>CA3</code></td><td>536</td><td><code>CA3 0AB</code></td></tr>
    <tr><td><code>CA6</code></td><td>519</td><td><code>CA6 4AA</code></td></tr>
    <tr><td><code>CA4</code></td><td>478</td><td><code>CA4 0AA</code></td></tr>
    <tr><td><code>CA12</code></td><td>471</td><td><code>CA12 4AA</code></td></tr>
    <tr><td><code>CA5</code></td><td>356</td><td><code>CA5 6AA</code></td></tr>
    <tr><td><code>CA22</code></td><td>269</td><td><code>CA22 2AB</code></td></tr>
    <tr><td><code>CA16</code></td><td>267</td><td><code>CA16 6AA</code></td></tr>
    <tr><td><code>CA17</code></td><td>230</td><td><code>CA17 4AA</code></td></tr>
    <tr><td><code>CA25</code></td><td>228</td><td><code>CA25 5AA</code></td></tr>
    <tr><td><code>CA20</code></td><td>196</td><td><code>CA20 1AA</code></td></tr>
    <tr><td><code>CA9</code></td><td>178</td><td><code>CA9 3AA</code></td></tr>
    <tr><td><code>CA26</code></td><td>116</td><td><code>CA26 3AA</code></td></tr>
    <tr><td><code>CA23</code></td><td>73</td><td><code>CA23 3AA</code></td></tr>
    <tr><td><code>CA19</code></td><td>68</td><td><code>CA19 1AB</code></td></tr>
    <tr><td><code>CA27</code></td><td>56</td><td><code>CA27 0AA</code></td></tr>
    <tr><td><code>CA24</code></td><td>39</td><td><code>CA24 3AB</code></td></tr>
    <tr><td><code>CA21</code></td><td>37</td><td><code>CA21 2XA</code></td></tr>
    <tr><td><code>CA18</code></td><td>25</td><td><code>CA18 1RD</code></td></tr>
    <tr><td><code>CA95</code></td><td>4</td><td><code>CA95 1AB</code></td></tr>
  </tbody>
</table>
</div>

### 达勒姆（DH）· 9,181 个 postcode · 12 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DH8</code></td><td>1,336</td><td><code>DH8 0AA</code></td></tr>
    <tr><td><code>DH1</code></td><td>1,323</td><td><code>DH1 1AB</code></td></tr>
    <tr><td><code>DH7</code></td><td>1,261</td><td><code>DH7 0AA</code></td></tr>
    <tr><td><code>DH9</code></td><td>1,215</td><td><code>DH9 0AB</code></td></tr>
    <tr><td><code>DH6</code></td><td>1,041</td><td><code>DH6 1AA</code></td></tr>
    <tr><td><code>DH4</code></td><td>965</td><td><code>DH4 4AB</code></td></tr>
    <tr><td><code>DH3</code></td><td>767</td><td><code>DH3 1AA</code></td></tr>
    <tr><td><code>DH2</code></td><td>713</td><td><code>DH2 1AB</code></td></tr>
    <tr><td><code>DH5</code></td><td>555</td><td><code>DH5 0AA</code></td></tr>
    <tr><td><code>DH99</code></td><td>3</td><td><code>DH99 1NS</code></td></tr>
    <tr><td><code>DH97</code></td><td>1</td><td><code>DH97 1AA</code></td></tr>
    <tr><td><code>DH98</code></td><td>1</td><td><code>DH98 1EE</code></td></tr>
  </tbody>
</table>
</div>

### 达灵顿（DL）· 13,664 个 postcode · 18 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DL1</code></td><td>1,413</td><td><code>DL1 1AA</code></td></tr>
    <tr><td><code>DL14</code></td><td>1,190</td><td><code>DL14 0AA</code></td></tr>
    <tr><td><code>DL8</code></td><td>1,168</td><td><code>DL8 1AA</code></td></tr>
    <tr><td><code>DL3</code></td><td>1,151</td><td><code>DL3 0AA</code></td></tr>
    <tr><td><code>DL13</code></td><td>962</td><td><code>DL13 1AA</code></td></tr>
    <tr><td><code>DL2</code></td><td>849</td><td><code>DL2 1AA</code></td></tr>
    <tr><td><code>DL7</code></td><td>849</td><td><code>DL7 0AA</code></td></tr>
    <tr><td><code>DL10</code></td><td>840</td><td><code>DL10 4AA</code></td></tr>
    <tr><td><code>DL5</code></td><td>803</td><td><code>DL5 4AA</code></td></tr>
    <tr><td><code>DL12</code></td><td>726</td><td><code>DL12 0AA</code></td></tr>
    <tr><td><code>DL15</code></td><td>710</td><td><code>DL15 0AA</code></td></tr>
    <tr><td><code>DL6</code></td><td>687</td><td><code>DL6 1AA</code></td></tr>
    <tr><td><code>DL16</code></td><td>615</td><td><code>DL16 6AA</code></td></tr>
    <tr><td><code>DL17</code></td><td>541</td><td><code>DL17 0AA</code></td></tr>
    <tr><td><code>DL11</code></td><td>453</td><td><code>DL11 6AA</code></td></tr>
    <tr><td><code>DL9</code></td><td>400</td><td><code>DL9 3AA</code></td></tr>
    <tr><td><code>DL4</code></td><td>302</td><td><code>DL4 1AA</code></td></tr>
    <tr><td><code>DL98</code></td><td>5</td><td><code>DL98 1AB</code></td></tr>
  </tbody>
</table>
</div>

### 唐卡斯特（DN）· 22,382 个 postcode · 32 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DN14</code></td><td>1,701</td><td><code>DN14 0AA</code></td></tr>
    <tr><td><code>DN21</code></td><td>1,372</td><td><code>DN21 1AA</code></td></tr>
    <tr><td><code>DN4</code></td><td>1,331</td><td><code>DN4 0AA</code></td></tr>
    <tr><td><code>DN22</code></td><td>1,243</td><td><code>DN22 0AA</code></td></tr>
    <tr><td><code>DN15</code></td><td>990</td><td><code>DN15 0AA</code></td></tr>
    <tr><td><code>DN5</code></td><td>973</td><td><code>DN5 0AA</code></td></tr>
    <tr><td><code>DN17</code></td><td>965</td><td><code>DN17 1AA</code></td></tr>
    <tr><td><code>DN6</code></td><td>859</td><td><code>DN6 0AA</code></td></tr>
    <tr><td><code>DN11</code></td><td>849</td><td><code>DN11 0AA</code></td></tr>
    <tr><td><code>DN35</code></td><td>814</td><td><code>DN35 0AB</code></td></tr>
    <tr><td><code>DN16</code></td><td>749</td><td><code>DN16 1AA</code></td></tr>
    <tr><td><code>DN3</code></td><td>745</td><td><code>DN3 1AA</code></td></tr>
    <tr><td><code>DN9</code></td><td>689</td><td><code>DN9 1AA</code></td></tr>
    <tr><td><code>DN20</code></td><td>677</td><td><code>DN20 0AA</code></td></tr>
    <tr><td><code>DN37</code></td><td>676</td><td><code>DN37 0AA</code></td></tr>
    <tr><td><code>DN36</code></td><td>668</td><td><code>DN36 4AA</code></td></tr>
    <tr><td><code>DN7</code></td><td>662</td><td><code>DN7 4AA</code></td></tr>
    <tr><td><code>DN32</code></td><td>654</td><td><code>DN32 0AA</code></td></tr>
    <tr><td><code>DN12</code></td><td>632</td><td><code>DN12 1AA</code></td></tr>
    <tr><td><code>DN2</code></td><td>577</td><td><code>DN2 4AA</code></td></tr>
    <tr><td><code>DN10</code></td><td>567</td><td><code>DN10 4AA</code></td></tr>
    <tr><td><code>DN33</code></td><td>558</td><td><code>DN33 1AA</code></td></tr>
    <tr><td><code>DN8</code></td><td>494</td><td><code>DN8 4AA</code></td></tr>
    <tr><td><code>DN1</code></td><td>480</td><td><code>DN1 1AB</code></td></tr>
    <tr><td><code>DN34</code></td><td>470</td><td><code>DN34 4AA</code></td></tr>
    <tr><td><code>DN31</code></td><td>459</td><td><code>DN31 1AA</code></td></tr>
    <tr><td><code>DN40</code></td><td>456</td><td><code>DN40 1AA</code></td></tr>
    <tr><td><code>DN18</code></td><td>368</td><td><code>DN18 5AA</code></td></tr>
    <tr><td><code>DN41</code></td><td>245</td><td><code>DN41 7AA</code></td></tr>
    <tr><td><code>DN19</code></td><td>240</td><td><code>DN19 7AA</code></td></tr>
    <tr><td><code>DN39</code></td><td>114</td><td><code>DN39 6AA</code></td></tr>
    <tr><td><code>DN38</code></td><td>105</td><td><code>DN38 6AA</code></td></tr>
  </tbody>
</table>
</div>

### 布莱克浦（FY）· 7,387 个 postcode · 8 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>FY8</code></td><td>1,290</td><td><code>FY8 1AA</code></td></tr>
    <tr><td><code>FY5</code></td><td>1,181</td><td><code>FY5 1AD</code></td></tr>
    <tr><td><code>FY4</code></td><td>1,122</td><td><code>FY4 1AB</code></td></tr>
    <tr><td><code>FY1</code></td><td>947</td><td><code>FY1 1AN</code></td></tr>
    <tr><td><code>FY6</code></td><td>858</td><td><code>FY6 0AA</code></td></tr>
    <tr><td><code>FY3</code></td><td>781</td><td><code>FY3 0AA</code></td></tr>
    <tr><td><code>FY7</code></td><td>648</td><td><code>FY7 6AA</code></td></tr>
    <tr><td><code>FY2</code></td><td>560</td><td><code>FY2 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 哈德斯菲尔德（HD）· 7,207 个 postcode · 9 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HD9</code></td><td>1,207</td><td><code>HD9 1AA</code></td></tr>
    <tr><td><code>HD8</code></td><td>947</td><td><code>HD8 0AA</code></td></tr>
    <tr><td><code>HD1</code></td><td>841</td><td><code>HD1 1AA</code></td></tr>
    <tr><td><code>HD6</code></td><td>799</td><td><code>HD6 1AA</code></td></tr>
    <tr><td><code>HD4</code></td><td>735</td><td><code>HD4 5AA</code></td></tr>
    <tr><td><code>HD3</code></td><td>723</td><td><code>HD3 2AB</code></td></tr>
    <tr><td><code>HD5</code></td><td>720</td><td><code>HD5 0AA</code></td></tr>
    <tr><td><code>HD2</code></td><td>634</td><td><code>HD2 1AA</code></td></tr>
    <tr><td><code>HD7</code></td><td>601</td><td><code>HD7 4AA</code></td></tr>
  </tbody>
</table>
</div>

### 哈罗盖特（HG）· 4,528 个 postcode · 5 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HG3</code></td><td>1,209</td><td><code>HG3 1AA</code></td></tr>
    <tr><td><code>HG4</code></td><td>1,018</td><td><code>HG4 1AA</code></td></tr>
    <tr><td><code>HG1</code></td><td>937</td><td><code>HG1 1AA</code></td></tr>
    <tr><td><code>HG2</code></td><td>726</td><td><code>HG2 0AD</code></td></tr>
    <tr><td><code>HG5</code></td><td>638</td><td><code>HG5 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 赫尔（HU）· 11,390 个 postcode · 20 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HU17</code></td><td>1,326</td><td><code>HU17 0AA</code></td></tr>
    <tr><td><code>HU9</code></td><td>1,067</td><td><code>HU9 1AA</code></td></tr>
    <tr><td><code>HU5</code></td><td>1,046</td><td><code>HU5 1AA</code></td></tr>
    <tr><td><code>HU12</code></td><td>779</td><td><code>HU12 0AA</code></td></tr>
    <tr><td><code>HU7</code></td><td>768</td><td><code>HU7 0AA</code></td></tr>
    <tr><td><code>HU3</code></td><td>753</td><td><code>HU3 1AA</code></td></tr>
    <tr><td><code>HU8</code></td><td>749</td><td><code>HU8 0AA</code></td></tr>
    <tr><td><code>HU15</code></td><td>694</td><td><code>HU15 1AA</code></td></tr>
    <tr><td><code>HU6</code></td><td>660</td><td><code>HU6 0AA</code></td></tr>
    <tr><td><code>HU10</code></td><td>540</td><td><code>HU10 6AA</code></td></tr>
    <tr><td><code>HU16</code></td><td>492</td><td><code>HU16 4AA</code></td></tr>
    <tr><td><code>HU13</code></td><td>430</td><td><code>HU13 0AA</code></td></tr>
    <tr><td><code>HU4</code></td><td>423</td><td><code>HU4 6AB</code></td></tr>
    <tr><td><code>HU11</code></td><td>419</td><td><code>HU11 4AA</code></td></tr>
    <tr><td><code>HU1</code></td><td>295</td><td><code>HU1 1AA</code></td></tr>
    <tr><td><code>HU18</code></td><td>274</td><td><code>HU18 1AB</code></td></tr>
    <tr><td><code>HU14</code></td><td>245</td><td><code>HU14 3AA</code></td></tr>
    <tr><td><code>HU19</code></td><td>203</td><td><code>HU19 2AA</code></td></tr>
    <tr><td><code>HU2</code></td><td>193</td><td><code>HU2 0AA</code></td></tr>
    <tr><td><code>HU20</code></td><td>34</td><td><code>HU20 3AB</code></td></tr>
  </tbody>
</table>
</div>

### 哈利法克斯（HX）· 5,720 个 postcode · 7 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HX3</code></td><td>1,452</td><td><code>HX3 0AB</code></td></tr>
    <tr><td><code>HX2</code></td><td>1,129</td><td><code>HX2 0AA</code></td></tr>
    <tr><td><code>HX1</code></td><td>901</td><td><code>HX1 1AA</code></td></tr>
    <tr><td><code>HX6</code></td><td>794</td><td><code>HX6 1AA</code></td></tr>
    <tr><td><code>HX7</code></td><td>709</td><td><code>HX7 5AA</code></td></tr>
    <tr><td><code>HX4</code></td><td>439</td><td><code>HX4 0AA</code></td></tr>
    <tr><td><code>HX5</code></td><td>296</td><td><code>HX5 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 兰开斯特（LA）· 11,942 个 postcode · 23 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>LA1</code></td><td>1,364</td><td><code>LA1 1AA</code></td></tr>
    <tr><td><code>LA14</code></td><td>1,183</td><td><code>LA14 1AA</code></td></tr>
    <tr><td><code>LA2</code></td><td>990</td><td><code>LA2 0AA</code></td></tr>
    <tr><td><code>LA12</code></td><td>958</td><td><code>LA12 0AA</code></td></tr>
    <tr><td><code>LA9</code></td><td>941</td><td><code>LA9 4AA</code></td></tr>
    <tr><td><code>LA3</code></td><td>751</td><td><code>LA3 1AA</code></td></tr>
    <tr><td><code>LA4</code></td><td>745</td><td><code>LA4 4AA</code></td></tr>
    <tr><td><code>LA6</code></td><td>678</td><td><code>LA6 1AA</code></td></tr>
    <tr><td><code>LA5</code></td><td>587</td><td><code>LA5 0AA</code></td></tr>
    <tr><td><code>LA8</code></td><td>501</td><td><code>LA8 0AA</code></td></tr>
    <tr><td><code>LA13</code></td><td>500</td><td><code>LA13 0AA</code></td></tr>
    <tr><td><code>LA23</code></td><td>490</td><td><code>LA23 1AA</code></td></tr>
    <tr><td><code>LA11</code></td><td>438</td><td><code>LA11 6AA</code></td></tr>
    <tr><td><code>LA22</code></td><td>391</td><td><code>LA22 0AA</code></td></tr>
    <tr><td><code>LA18</code></td><td>300</td><td><code>LA18 4AA</code></td></tr>
    <tr><td><code>LA15</code></td><td>267</td><td><code>LA15 8AA</code></td></tr>
    <tr><td><code>LA10</code></td><td>221</td><td><code>LA10 5AA</code></td></tr>
    <tr><td><code>LA7</code></td><td>210</td><td><code>LA7 7AB</code></td></tr>
    <tr><td><code>LA16</code></td><td>112</td><td><code>LA16 7AA</code></td></tr>
    <tr><td><code>LA21</code></td><td>93</td><td><code>LA21 8AA</code></td></tr>
    <tr><td><code>LA20</code></td><td>89</td><td><code>LA20 6AA</code></td></tr>
    <tr><td><code>LA19</code></td><td>71</td><td><code>LA19 5AB</code></td></tr>
    <tr><td><code>LA17</code></td><td>62</td><td><code>LA17 7AA</code></td></tr>
  </tbody>
</table>
</div>

### 利兹（LS）· 22,205 个 postcode · 33 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>LS17</code></td><td>1,263</td><td><code>LS17 0AA</code></td></tr>
    <tr><td><code>LS29</code></td><td>1,248</td><td><code>LS29 0AA</code></td></tr>
    <tr><td><code>LS12</code></td><td>1,229</td><td><code>LS12 1AA</code></td></tr>
    <tr><td><code>LS25</code></td><td>1,224</td><td><code>LS25 1AA</code></td></tr>
    <tr><td><code>LS28</code></td><td>1,145</td><td><code>LS28 0DJ</code></td></tr>
    <tr><td><code>LS27</code></td><td>1,112</td><td><code>LS27 0AA</code></td></tr>
    <tr><td><code>LS16</code></td><td>1,031</td><td><code>LS16 0AE</code></td></tr>
    <tr><td><code>LS15</code></td><td>1,010</td><td><code>LS15 0AA</code></td></tr>
    <tr><td><code>LS14</code></td><td>1,005</td><td><code>LS14 1AA</code></td></tr>
    <tr><td><code>LS11</code></td><td>976</td><td><code>LS11 0AA</code></td></tr>
    <tr><td><code>LS8</code></td><td>933</td><td><code>LS8 1AA</code></td></tr>
    <tr><td><code>LS10</code></td><td>910</td><td><code>LS10 1AA</code></td></tr>
    <tr><td><code>LS9</code></td><td>906</td><td><code>LS9 0AA</code></td></tr>
    <tr><td><code>LS13</code></td><td>904</td><td><code>LS13 1AA</code></td></tr>
    <tr><td><code>LS6</code></td><td>885</td><td><code>LS6 1AA</code></td></tr>
    <tr><td><code>LS26</code></td><td>799</td><td><code>LS26 0AA</code></td></tr>
    <tr><td><code>LS7</code></td><td>686</td><td><code>LS7 1AB</code></td></tr>
    <tr><td><code>LS21</code></td><td>652</td><td><code>LS21 1AA</code></td></tr>
    <tr><td><code>LS22</code></td><td>573</td><td><code>LS22 4AE</code></td></tr>
    <tr><td><code>LS19</code></td><td>566</td><td><code>LS19 6AA</code></td></tr>
    <tr><td><code>LS18</code></td><td>531</td><td><code>LS18 4AA</code></td></tr>
    <tr><td><code>LS1</code></td><td>529</td><td><code>LS1 1AZ</code></td></tr>
    <tr><td><code>LS24</code></td><td>417</td><td><code>LS24 0AP</code></td></tr>
    <tr><td><code>LS2</code></td><td>374</td><td><code>LS2 3AA</code></td></tr>
    <tr><td><code>LS23</code></td><td>368</td><td><code>LS23 6AA</code></td></tr>
    <tr><td><code>LS20</code></td><td>352</td><td><code>LS20 8AB</code></td></tr>
    <tr><td><code>LS5</code></td><td>212</td><td><code>LS5 2AB</code></td></tr>
    <tr><td><code>LS4</code></td><td>208</td><td><code>LS4 2AB</code></td></tr>
    <tr><td><code>LS3</code></td><td>120</td><td><code>LS3 1AA</code></td></tr>
    <tr><td><code>LS88</code></td><td>32</td><td><code>LS88 8AA</code></td></tr>
    <tr><td><code>LS99</code></td><td>3</td><td><code>LS99 2BD</code></td></tr>
    <tr><td><code>LS78</code></td><td>1</td><td><code>LS78 1LB</code></td></tr>
    <tr><td><code>LS98</code></td><td>1</td><td><code>LS98 1FD</code></td></tr>
  </tbody>
</table>
</div>

### 纽卡斯尔（NE）· 33,880 个 postcode · 64 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>NE61</code></td><td>1,549</td><td><code>NE61 1AA</code></td></tr>
    <tr><td><code>NE3</code></td><td>1,189</td><td><code>NE3 1AA</code></td></tr>
    <tr><td><code>NE5</code></td><td>1,149</td><td><code>NE5 1AA</code></td></tr>
    <tr><td><code>NE24</code></td><td>1,133</td><td><code>NE24 1AA</code></td></tr>
    <tr><td><code>NE65</code></td><td>1,105</td><td><code>NE65 0AA</code></td></tr>
    <tr><td><code>NE23</code></td><td>1,081</td><td><code>NE23 0BG</code></td></tr>
    <tr><td><code>NE6</code></td><td>1,063</td><td><code>NE6 1AA</code></td></tr>
    <tr><td><code>NE28</code></td><td>1,056</td><td><code>NE28 0AA</code></td></tr>
    <tr><td><code>NE34</code></td><td>1,055</td><td><code>NE34 0AB</code></td></tr>
    <tr><td><code>NE66</code></td><td>1,015</td><td><code>NE66 1AA</code></td></tr>
    <tr><td><code>NE29</code></td><td>955</td><td><code>NE29 0AA</code></td></tr>
    <tr><td><code>NE15</code></td><td>917</td><td><code>NE15 0AA</code></td></tr>
    <tr><td><code>NE12</code></td><td>859</td><td><code>NE12 2AP</code></td></tr>
    <tr><td><code>NE46</code></td><td>837</td><td><code>NE46 1AB</code></td></tr>
    <tr><td><code>NE9</code></td><td>833</td><td><code>NE9 5AB</code></td></tr>
    <tr><td><code>NE4</code></td><td>800</td><td><code>NE4 5AA</code></td></tr>
    <tr><td><code>NE63</code></td><td>778</td><td><code>NE63 0AE</code></td></tr>
    <tr><td><code>NE33</code></td><td>763</td><td><code>NE33 1AF</code></td></tr>
    <tr><td><code>NE16</code></td><td>757</td><td><code>NE16 3AA</code></td></tr>
    <tr><td><code>NE10</code></td><td>743</td><td><code>NE10 0AA</code></td></tr>
    <tr><td><code>NE8</code></td><td>738</td><td><code>NE8 1AD</code></td></tr>
    <tr><td><code>NE25</code></td><td>683</td><td><code>NE25 0AA</code></td></tr>
    <tr><td><code>NE32</code></td><td>677</td><td><code>NE32 3AA</code></td></tr>
    <tr><td><code>NE38</code></td><td>652</td><td><code>NE38 0AB</code></td></tr>
    <tr><td><code>NE30</code></td><td>636</td><td><code>NE30 1AB</code></td></tr>
    <tr><td><code>NE47</code></td><td>598</td><td><code>NE47 0AA</code></td></tr>
    <tr><td><code>NE26</code></td><td>543</td><td><code>NE26 1AB</code></td></tr>
    <tr><td><code>NE37</code></td><td>543</td><td><code>NE37 1AA</code></td></tr>
    <tr><td><code>NE21</code></td><td>541</td><td><code>NE21 4AB</code></td></tr>
    <tr><td><code>NE1</code></td><td>538</td><td><code>NE1 1AD</code></td></tr>
    <tr><td><code>NE22</code></td><td>531</td><td><code>NE22 5AA</code></td></tr>
    <tr><td><code>NE40</code></td><td>514</td><td><code>NE40 3AA</code></td></tr>
    <tr><td><code>NE2</code></td><td>511</td><td><code>NE2 1AA</code></td></tr>
    <tr><td><code>NE31</code></td><td>502</td><td><code>NE31 1AA</code></td></tr>
    <tr><td><code>NE13</code></td><td>485</td><td><code>NE13 6AA</code></td></tr>
    <tr><td><code>NE11</code></td><td>480</td><td><code>NE11 0AA</code></td></tr>
    <tr><td><code>NE20</code></td><td>437</td><td><code>NE20 0AA</code></td></tr>
    <tr><td><code>NE48</code></td><td>436</td><td><code>NE48 1AA</code></td></tr>
    <tr><td><code>NE42</code></td><td>370</td><td><code>NE42 5AA</code></td></tr>
    <tr><td><code>NE27</code></td><td>343</td><td><code>NE27 0AA</code></td></tr>
    <tr><td><code>NE39</code></td><td>315</td><td><code>NE39 1AB</code></td></tr>
    <tr><td><code>NE49</code></td><td>287</td><td><code>NE49 0AA</code></td></tr>
    <tr><td><code>NE62</code></td><td>285</td><td><code>NE62 5AA</code></td></tr>
    <tr><td><code>NE7</code></td><td>279</td><td><code>NE7 7AA</code></td></tr>
    <tr><td><code>NE43</code></td><td>220</td><td><code>NE43 7AA</code></td></tr>
    <tr><td><code>NE19</code></td><td>216</td><td><code>NE19 1AA</code></td></tr>
    <tr><td><code>NE36</code></td><td>211</td><td><code>NE36 0AA</code></td></tr>
    <tr><td><code>NE45</code></td><td>198</td><td><code>NE45 5AA</code></td></tr>
    <tr><td><code>NE71</code></td><td>190</td><td><code>NE71 6AA</code></td></tr>
    <tr><td><code>NE64</code></td><td>184</td><td><code>NE64 6AA</code></td></tr>
    <tr><td><code>NE17</code></td><td>169</td><td><code>NE17 7AA</code></td></tr>
    <tr><td><code>NE35</code></td><td>132</td><td><code>NE35 0AE</code></td></tr>
    <tr><td><code>NE70</code></td><td>132</td><td><code>NE70 7AB</code></td></tr>
    <tr><td><code>NE67</code></td><td>114</td><td><code>NE67 5AA</code></td></tr>
    <tr><td><code>NE68</code></td><td>111</td><td><code>NE68 7AA</code></td></tr>
    <tr><td><code>NE41</code></td><td>96</td><td><code>NE41 8AA</code></td></tr>
    <tr><td><code>NE99</code></td><td>89</td><td><code>NE99 1AB</code></td></tr>
    <tr><td><code>NE44</code></td><td>87</td><td><code>NE44 6AA</code></td></tr>
    <tr><td><code>NE18</code></td><td>70</td><td><code>NE18 0AA</code></td></tr>
    <tr><td><code>NE92</code></td><td>40</td><td><code>NE92 1AA</code></td></tr>
    <tr><td><code>NE69</code></td><td>39</td><td><code>NE69 7AB</code></td></tr>
    <tr><td><code>NE98</code></td><td>10</td><td><code>NE98 1AE</code></td></tr>
    <tr><td><code>NE88</code></td><td>7</td><td><code>NE88 1AA</code></td></tr>
    <tr><td><code>NE85</code></td><td>4</td><td><code>NE85 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 奥尔德姆（OL）· 13,223 个 postcode · 16 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>OL12</code></td><td>1,185</td><td><code>OL12 0AA</code></td></tr>
    <tr><td><code>OL16</code></td><td>1,124</td><td><code>OL16 1AE</code></td></tr>
    <tr><td><code>OL2</code></td><td>1,092</td><td><code>OL2 5AA</code></td></tr>
    <tr><td><code>OL11</code></td><td>1,078</td><td><code>OL11 1AB</code></td></tr>
    <tr><td><code>OL4</code></td><td>1,048</td><td><code>OL4 1AA</code></td></tr>
    <tr><td><code>OL9</code></td><td>973</td><td><code>OL9 0AA</code></td></tr>
    <tr><td><code>OL6</code></td><td>898</td><td><code>OL6 0FA</code></td></tr>
    <tr><td><code>OL8</code></td><td>851</td><td><code>OL8 1AA</code></td></tr>
    <tr><td><code>OL10</code></td><td>822</td><td><code>OL10 1AA</code></td></tr>
    <tr><td><code>OL14</code></td><td>790</td><td><code>OL14 5AA</code></td></tr>
    <tr><td><code>OL1</code></td><td>778</td><td><code>OL1 1AA</code></td></tr>
    <tr><td><code>OL13</code></td><td>658</td><td><code>OL13 0AA</code></td></tr>
    <tr><td><code>OL3</code></td><td>595</td><td><code>OL3 5AA</code></td></tr>
    <tr><td><code>OL15</code></td><td>540</td><td><code>OL15 0AA</code></td></tr>
    <tr><td><code>OL7</code></td><td>421</td><td><code>OL7 0AA</code></td></tr>
    <tr><td><code>OL5</code></td><td>370</td><td><code>OL5 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 普雷斯顿（PR）· 13,748 个 postcode · 13 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>PR4</code></td><td>1,838</td><td><code>PR4 0AA</code></td></tr>
    <tr><td><code>PR2</code></td><td>1,798</td><td><code>PR2 0AB</code></td></tr>
    <tr><td><code>PR1</code></td><td>1,694</td><td><code>PR1 0AA</code></td></tr>
    <tr><td><code>PR7</code></td><td>1,509</td><td><code>PR7 1AB</code></td></tr>
    <tr><td><code>PR3</code></td><td>1,474</td><td><code>PR3 0AA</code></td></tr>
    <tr><td><code>PR8</code></td><td>1,253</td><td><code>PR8 1AA</code></td></tr>
    <tr><td><code>PR6</code></td><td>1,059</td><td><code>PR6 0AA</code></td></tr>
    <tr><td><code>PR5</code></td><td>990</td><td><code>PR5 0AA</code></td></tr>
    <tr><td><code>PR9</code></td><td>943</td><td><code>PR9 0AE</code></td></tr>
    <tr><td><code>PR25</code></td><td>768</td><td><code>PR25 1AA</code></td></tr>
    <tr><td><code>PR26</code></td><td>352</td><td><code>PR26 6AA</code></td></tr>
    <tr><td><code>PR11</code></td><td>53</td><td><code>PR11 1AL</code></td></tr>
    <tr><td><code>PR0</code></td><td>17</td><td><code>PR0 2AA</code></td></tr>
  </tbody>
</table>
</div>

### 桑德兰（SR）· 6,882 个 postcode · 9 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SR5</code></td><td>1,049</td><td><code>SR5 1AB</code></td></tr>
    <tr><td><code>SR8</code></td><td>977</td><td><code>SR8 1AA</code></td></tr>
    <tr><td><code>SR4</code></td><td>956</td><td><code>SR4 0AA</code></td></tr>
    <tr><td><code>SR3</code></td><td>935</td><td><code>SR3 1AA</code></td></tr>
    <tr><td><code>SR7</code></td><td>874</td><td><code>SR7 0AA</code></td></tr>
    <tr><td><code>SR2</code></td><td>872</td><td><code>SR2 0AA</code></td></tr>
    <tr><td><code>SR6</code></td><td>736</td><td><code>SR6 0AA</code></td></tr>
    <tr><td><code>SR1</code></td><td>291</td><td><code>SR1 1AE</code></td></tr>
    <tr><td><code>SR43</code></td><td>192</td><td><code>SR43 2AA</code></td></tr>
  </tbody>
</table>
</div>

### 蒂斯河畔（TS）· 17,871 个 postcode · 29 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>TS10</code></td><td>1,104</td><td><code>TS10 1AB</code></td></tr>
    <tr><td><code>TS19</code></td><td>1,066</td><td><code>TS19 0AA</code></td></tr>
    <tr><td><code>TS25</code></td><td>1,066</td><td><code>TS25 1AB</code></td></tr>
    <tr><td><code>TS17</code></td><td>1,034</td><td><code>TS17 0AA</code></td></tr>
    <tr><td><code>TS5</code></td><td>1,025</td><td><code>TS5 4AB</code></td></tr>
    <tr><td><code>TS6</code></td><td>923</td><td><code>TS6 0AB</code></td></tr>
    <tr><td><code>TS18</code></td><td>891</td><td><code>TS18 1AA</code></td></tr>
    <tr><td><code>TS3</code></td><td>881</td><td><code>TS3 0AA</code></td></tr>
    <tr><td><code>TS23</code></td><td>767</td><td><code>TS23 1AB</code></td></tr>
    <tr><td><code>TS24</code></td><td>733</td><td><code>TS24 0AA</code></td></tr>
    <tr><td><code>TS12</code></td><td>671</td><td><code>TS12 1AE</code></td></tr>
    <tr><td><code>TS26</code></td><td>660</td><td><code>TS26 0AA</code></td></tr>
    <tr><td><code>TS1</code></td><td>605</td><td><code>TS1 1AA</code></td></tr>
    <tr><td><code>TS7</code></td><td>602</td><td><code>TS7 0AA</code></td></tr>
    <tr><td><code>TS21</code></td><td>549</td><td><code>TS21 1AA</code></td></tr>
    <tr><td><code>TS9</code></td><td>549</td><td><code>TS9 5AA</code></td></tr>
    <tr><td><code>TS20</code></td><td>524</td><td><code>TS20 1AA</code></td></tr>
    <tr><td><code>TS14</code></td><td>516</td><td><code>TS14 6AB</code></td></tr>
    <tr><td><code>TS4</code></td><td>513</td><td><code>TS4 2AF</code></td></tr>
    <tr><td><code>TS15</code></td><td>463</td><td><code>TS15 0AA</code></td></tr>
    <tr><td><code>TS8</code></td><td>398</td><td><code>TS8 0AA</code></td></tr>
    <tr><td><code>TS13</code></td><td>396</td><td><code>TS13 4AA</code></td></tr>
    <tr><td><code>TS27</code></td><td>391</td><td><code>TS27 3AA</code></td></tr>
    <tr><td><code>TS11</code></td><td>365</td><td><code>TS11 6AA</code></td></tr>
    <tr><td><code>TS16</code></td><td>354</td><td><code>TS16 0AA</code></td></tr>
    <tr><td><code>TS22</code></td><td>342</td><td><code>TS22 5AA</code></td></tr>
    <tr><td><code>TS29</code></td><td>195</td><td><code>TS29 6AB</code></td></tr>
    <tr><td><code>TS28</code></td><td>165</td><td><code>TS28 5AA</code></td></tr>
    <tr><td><code>TS2</code></td><td>123</td><td><code>TS2 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 韦克菲尔德（WF）· 14,745 个 postcode · 18 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>WF2</code></td><td>1,330</td><td><code>WF2 0AA</code></td></tr>
    <tr><td><code>WF4</code></td><td>1,270</td><td><code>WF4 1AA</code></td></tr>
    <tr><td><code>WF10</code></td><td>1,258</td><td><code>WF10 1AD</code></td></tr>
    <tr><td><code>WF1</code></td><td>1,254</td><td><code>WF1 1AA</code></td></tr>
    <tr><td><code>WF9</code></td><td>1,152</td><td><code>WF9 1AA</code></td></tr>
    <tr><td><code>WF17</code></td><td>1,112</td><td><code>WF17 0AA</code></td></tr>
    <tr><td><code>WF8</code></td><td>1,018</td><td><code>WF8 1AA</code></td></tr>
    <tr><td><code>WF3</code></td><td>963</td><td><code>WF3 1AA</code></td></tr>
    <tr><td><code>WF12</code></td><td>821</td><td><code>WF12 0AA</code></td></tr>
    <tr><td><code>WF13</code></td><td>739</td><td><code>WF13 1AA</code></td></tr>
    <tr><td><code>WF5</code></td><td>664</td><td><code>WF5 0AB</code></td></tr>
    <tr><td><code>WF6</code></td><td>587</td><td><code>WF6 1AB</code></td></tr>
    <tr><td><code>WF14</code></td><td>583</td><td><code>WF14 0AA</code></td></tr>
    <tr><td><code>WF7</code></td><td>573</td><td><code>WF7 5AA</code></td></tr>
    <tr><td><code>WF11</code></td><td>547</td><td><code>WF11 0AA</code></td></tr>
    <tr><td><code>WF15</code></td><td>511</td><td><code>WF15 6AA</code></td></tr>
    <tr><td><code>WF16</code></td><td>360</td><td><code>WF16 0AB</code></td></tr>
    <tr><td><code>WF90</code></td><td>3</td><td><code>WF90 8AA</code></td></tr>
  </tbody>
</table>
</div>

### 威根（WN）· 7,292 个 postcode · 8 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>WN2</code></td><td>1,274</td><td><code>WN2 1AA</code></td></tr>
    <tr><td><code>WN7</code></td><td>1,211</td><td><code>WN7 1AA</code></td></tr>
    <tr><td><code>WN5</code></td><td>934</td><td><code>WN5 0AA</code></td></tr>
    <tr><td><code>WN6</code></td><td>933</td><td><code>WN6 0AA</code></td></tr>
    <tr><td><code>WN8</code></td><td>929</td><td><code>WN8 0AA</code></td></tr>
    <tr><td><code>WN3</code></td><td>715</td><td><code>WN3 4AA</code></td></tr>
    <tr><td><code>WN1</code></td><td>691</td><td><code>WN1 1AA</code></td></tr>
    <tr><td><code>WN4</code></td><td>605</td><td><code>WN4 0AA</code></td></tr>
  </tbody>
</table>
</div>

### 约克（YO）· 19,232 个 postcode · 30 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>YO25</code></td><td>1,406</td><td><code>YO25 1AW</code></td></tr>
    <tr><td><code>YO8</code></td><td>1,326</td><td><code>YO8 1BQ</code></td></tr>
    <tr><td><code>YO7</code></td><td>969</td><td><code>YO7 1AA</code></td></tr>
    <tr><td><code>YO12</code></td><td>889</td><td><code>YO12 4AA</code></td></tr>
    <tr><td><code>YO26</code></td><td>887</td><td><code>YO26 0AN</code></td></tr>
    <tr><td><code>YO31</code></td><td>809</td><td><code>YO31 0AA</code></td></tr>
    <tr><td><code>YO17</code></td><td>802</td><td><code>YO17 1BJ</code></td></tr>
    <tr><td><code>YO32</code></td><td>797</td><td><code>YO32 2AA</code></td></tr>
    <tr><td><code>YO11</code></td><td>768</td><td><code>YO11 1AA</code></td></tr>
    <tr><td><code>YO42</code></td><td>739</td><td><code>YO42 1AA</code></td></tr>
    <tr><td><code>YO24</code></td><td>697</td><td><code>YO24 1AA</code></td></tr>
    <tr><td><code>YO21</code></td><td>681</td><td><code>YO21 1AB</code></td></tr>
    <tr><td><code>YO30</code></td><td>679</td><td><code>YO30 1AA</code></td></tr>
    <tr><td><code>YO16</code></td><td>677</td><td><code>YO16 4AA</code></td></tr>
    <tr><td><code>YO61</code></td><td>673</td><td><code>YO61 1AA</code></td></tr>
    <tr><td><code>YO10</code></td><td>647</td><td><code>YO10 3AA</code></td></tr>
    <tr><td><code>YO62</code></td><td>624</td><td><code>YO62 4AA</code></td></tr>
    <tr><td><code>YO23</code></td><td>585</td><td><code>YO23 1AA</code></td></tr>
    <tr><td><code>YO19</code></td><td>495</td><td><code>YO19 4AB</code></td></tr>
    <tr><td><code>YO15</code></td><td>488</td><td><code>YO15 1AA</code></td></tr>
    <tr><td><code>YO43</code></td><td>485</td><td><code>YO43 3AA</code></td></tr>
    <tr><td><code>YO22</code></td><td>443</td><td><code>YO22 4AA</code></td></tr>
    <tr><td><code>YO41</code></td><td>440</td><td><code>YO41 1AA</code></td></tr>
    <tr><td><code>YO1</code></td><td>437</td><td><code>YO1 0DQ</code></td></tr>
    <tr><td><code>YO18</code></td><td>435</td><td><code>YO18 7AA</code></td></tr>
    <tr><td><code>YO13</code></td><td>419</td><td><code>YO13 0AA</code></td></tr>
    <tr><td><code>YO14</code></td><td>406</td><td><code>YO14 0AA</code></td></tr>
    <tr><td><code>YO51</code></td><td>262</td><td><code>YO51 9AA</code></td></tr>
    <tr><td><code>YO60</code></td><td>257</td><td><code>YO60 6AA</code></td></tr>
    <tr><td><code>YO90</code></td><td>10</td><td><code>YO90 1HX</code></td></tr>
  </tbody>
</table>
</div>

### 阿伯丁（AB）· 17,405 个 postcode · 34 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AB42</code></td><td>1,254</td><td><code>AB42 0AA</code></td></tr>
    <tr><td><code>AB51</code></td><td>1,202</td><td><code>AB51 0AA</code></td></tr>
    <tr><td><code>AB15</code></td><td>1,112</td><td><code>AB15 4AA</code></td></tr>
    <tr><td><code>AB21</code></td><td>826</td><td><code>AB21 0AA</code></td></tr>
    <tr><td><code>AB41</code></td><td>825</td><td><code>AB41 1AS</code></td></tr>
    <tr><td><code>AB24</code></td><td>817</td><td><code>AB24 1AW</code></td></tr>
    <tr><td><code>AB12</code></td><td>794</td><td><code>AB12 3AA</code></td></tr>
    <tr><td><code>AB43</code></td><td>773</td><td><code>AB43 1AJ</code></td></tr>
    <tr><td><code>AB16</code></td><td>767</td><td><code>AB16 5AF</code></td></tr>
    <tr><td><code>AB53</code></td><td>684</td><td><code>AB53 4AA</code></td></tr>
    <tr><td><code>AB31</code></td><td>660</td><td><code>AB31 4AA</code></td></tr>
    <tr><td><code>AB10</code></td><td>657</td><td><code>AB10 1AB</code></td></tr>
    <tr><td><code>AB54</code></td><td>657</td><td><code>AB54 4AA</code></td></tr>
    <tr><td><code>AB56</code></td><td>649</td><td><code>AB56 1AA</code></td></tr>
    <tr><td><code>AB11</code></td><td>631</td><td><code>AB11 5AA</code></td></tr>
    <tr><td><code>AB45</code></td><td>614</td><td><code>AB45 1AA</code></td></tr>
    <tr><td><code>AB39</code></td><td>555</td><td><code>AB39 2AA</code></td></tr>
    <tr><td><code>AB25</code></td><td>478</td><td><code>AB25 1AB</code></td></tr>
    <tr><td><code>AB55</code></td><td>429</td><td><code>AB55 4AA</code></td></tr>
    <tr><td><code>AB32</code></td><td>370</td><td><code>AB32 6AA</code></td></tr>
    <tr><td><code>AB23</code></td><td>345</td><td><code>AB23 8AA</code></td></tr>
    <tr><td><code>AB22</code></td><td>328</td><td><code>AB22 8AA</code></td></tr>
    <tr><td><code>AB30</code></td><td>322</td><td><code>AB30 1AA</code></td></tr>
    <tr><td><code>AB34</code></td><td>275</td><td><code>AB34 4JA</code></td></tr>
    <tr><td><code>AB33</code></td><td>272</td><td><code>AB33 8AA</code></td></tr>
    <tr><td><code>AB52</code></td><td>250</td><td><code>AB52 6AB</code></td></tr>
    <tr><td><code>AB35</code></td><td>165</td><td><code>AB35 5AB</code></td></tr>
    <tr><td><code>AB38</code></td><td>165</td><td><code>AB38 7AA</code></td></tr>
    <tr><td><code>AB44</code></td><td>147</td><td><code>AB44 1AA</code></td></tr>
    <tr><td><code>AB14</code></td><td>143</td><td><code>AB14 0AB</code></td></tr>
    <tr><td><code>AB13</code></td><td>101</td><td><code>AB13 0AA</code></td></tr>
    <tr><td><code>AB37</code></td><td>88</td><td><code>AB37 9AA</code></td></tr>
    <tr><td><code>AB36</code></td><td>47</td><td><code>AB36 8TG</code></td></tr>
    <tr><td><code>AB99</code></td><td>3</td><td><code>AB99 8AA</code></td></tr>
  </tbody>
</table>
</div>

### 邓迪（DD）· 9,130 个 postcode · 11 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DD2</code></td><td>1,269</td><td><code>DD2 1AA</code></td></tr>
    <tr><td><code>DD8</code></td><td>1,218</td><td><code>DD8 0BA</code></td></tr>
    <tr><td><code>DD4</code></td><td>1,155</td><td><code>DD4 0AD</code></td></tr>
    <tr><td><code>DD3</code></td><td>1,116</td><td><code>DD3 0AA</code></td></tr>
    <tr><td><code>DD5</code></td><td>979</td><td><code>DD5 1AB</code></td></tr>
    <tr><td><code>DD11</code></td><td>943</td><td><code>DD11 1AA</code></td></tr>
    <tr><td><code>DD10</code></td><td>687</td><td><code>DD10 0AA</code></td></tr>
    <tr><td><code>DD1</code></td><td>599</td><td><code>DD1 1AD</code></td></tr>
    <tr><td><code>DD9</code></td><td>431</td><td><code>DD9 6AA</code></td></tr>
    <tr><td><code>DD7</code></td><td>378</td><td><code>DD7 6AA</code></td></tr>
    <tr><td><code>DD6</code></td><td>355</td><td><code>DD6 8AA</code></td></tr>
  </tbody>
</table>
</div>

### 邓弗里斯（DG）· 6,869 个 postcode · 15 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>DG1</code></td><td>1,022</td><td><code>DG1 1AA</code></td></tr>
    <tr><td><code>DG2</code></td><td>891</td><td><code>DG2 0AA</code></td></tr>
    <tr><td><code>DG8</code></td><td>833</td><td><code>DG8 0AA</code></td></tr>
    <tr><td><code>DG9</code></td><td>808</td><td><code>DG9 0AA</code></td></tr>
    <tr><td><code>DG7</code></td><td>677</td><td><code>DG7 1AA</code></td></tr>
    <tr><td><code>DG11</code></td><td>652</td><td><code>DG11 1AA</code></td></tr>
    <tr><td><code>DG12</code></td><td>479</td><td><code>DG12 5AA</code></td></tr>
    <tr><td><code>DG3</code></td><td>267</td><td><code>DG3 4AB</code></td></tr>
    <tr><td><code>DG6</code></td><td>265</td><td><code>DG6 4AA</code></td></tr>
    <tr><td><code>DG10</code></td><td>222</td><td><code>DG10 0AF</code></td></tr>
    <tr><td><code>DG5</code></td><td>217</td><td><code>DG5 4AA</code></td></tr>
    <tr><td><code>DG4</code></td><td>171</td><td><code>DG4 6AA</code></td></tr>
    <tr><td><code>DG16</code></td><td>148</td><td><code>DG16 5AA</code></td></tr>
    <tr><td><code>DG13</code></td><td>141</td><td><code>DG13 0AA</code></td></tr>
    <tr><td><code>DG14</code></td><td>76</td><td><code>DG14 0AB</code></td></tr>
  </tbody>
</table>
</div>

### 爱丁堡（EH）· 25,493 个 postcode · 57 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EH4</code></td><td>1,703</td><td><code>EH4 1AF</code></td></tr>
    <tr><td><code>EH12</code></td><td>1,240</td><td><code>EH12 0AA</code></td></tr>
    <tr><td><code>EH22</code></td><td>1,125</td><td><code>EH22 1AA</code></td></tr>
    <tr><td><code>EH6</code></td><td>1,017</td><td><code>EH6 4AA</code></td></tr>
    <tr><td><code>EH14</code></td><td>1,009</td><td><code>EH14 1AD</code></td></tr>
    <tr><td><code>EH54</code></td><td>973</td><td><code>EH54 0AT</code></td></tr>
    <tr><td><code>EH11</code></td><td>948</td><td><code>EH11 1AA</code></td></tr>
    <tr><td><code>EH48</code></td><td>939</td><td><code>EH48 1AA</code></td></tr>
    <tr><td><code>EH16</code></td><td>895</td><td><code>EH16 4AA</code></td></tr>
    <tr><td><code>EH10</code></td><td>862</td><td><code>EH10 4AA</code></td></tr>
    <tr><td><code>EH7</code></td><td>780</td><td><code>EH7 4AA</code></td></tr>
    <tr><td><code>EH21</code></td><td>774</td><td><code>EH21 6AA</code></td></tr>
    <tr><td><code>EH3</code></td><td>748</td><td><code>EH3 1AT</code></td></tr>
    <tr><td><code>EH47</code></td><td>745</td><td><code>EH47 0AA</code></td></tr>
    <tr><td><code>EH5</code></td><td>637</td><td><code>EH5 1AB</code></td></tr>
    <tr><td><code>EH15</code></td><td>624</td><td><code>EH15 1AA</code></td></tr>
    <tr><td><code>EH17</code></td><td>598</td><td><code>EH17 7AA</code></td></tr>
    <tr><td><code>EH52</code></td><td>589</td><td><code>EH52 1AA</code></td></tr>
    <tr><td><code>EH26</code></td><td>570</td><td><code>EH26 0AA</code></td></tr>
    <tr><td><code>EH32</code></td><td>566</td><td><code>EH32 0AA</code></td></tr>
    <tr><td><code>EH8</code></td><td>566</td><td><code>EH8 7AA</code></td></tr>
    <tr><td><code>EH9</code></td><td>513</td><td><code>EH9 1AB</code></td></tr>
    <tr><td><code>EH41</code></td><td>473</td><td><code>EH41 3AA</code></td></tr>
    <tr><td><code>EH49</code></td><td>433</td><td><code>EH49 6AA</code></td></tr>
    <tr><td><code>EH19</code></td><td>429</td><td><code>EH19 2AA</code></td></tr>
    <tr><td><code>EH51</code></td><td>429</td><td><code>EH51 0AA</code></td></tr>
    <tr><td><code>EH39</code></td><td>418</td><td><code>EH39 4AA</code></td></tr>
    <tr><td><code>EH33</code></td><td>404</td><td><code>EH33 1AA</code></td></tr>
    <tr><td><code>EH13</code></td><td>377</td><td><code>EH13 0AA</code></td></tr>
    <tr><td><code>EH42</code></td><td>375</td><td><code>EH42 1AA</code></td></tr>
    <tr><td><code>EH45</code></td><td>355</td><td><code>EH45 6AN</code></td></tr>
    <tr><td><code>EH53</code></td><td>327</td><td><code>EH53 0AA</code></td></tr>
    <tr><td><code>EH1</code></td><td>324</td><td><code>EH1 1AD</code></td></tr>
    <tr><td><code>EH30</code></td><td>308</td><td><code>EH30 9AA</code></td></tr>
    <tr><td><code>EH23</code></td><td>303</td><td><code>EH23 4AA</code></td></tr>
    <tr><td><code>EH55</code></td><td>284</td><td><code>EH55 8AA</code></td></tr>
    <tr><td><code>EH20</code></td><td>236</td><td><code>EH20 0AE</code></td></tr>
    <tr><td><code>EH2</code></td><td>197</td><td><code>EH2 1AF</code></td></tr>
    <tr><td><code>EH25</code></td><td>149</td><td><code>EH25 9AA</code></td></tr>
    <tr><td><code>EH28</code></td><td>143</td><td><code>EH28 8AA</code></td></tr>
    <tr><td><code>EH29</code></td><td>127</td><td><code>EH29 9AA</code></td></tr>
    <tr><td><code>EH46</code></td><td>110</td><td><code>EH46 7AA</code></td></tr>
    <tr><td><code>EH44</code></td><td>107</td><td><code>EH44 6AB</code></td></tr>
    <tr><td><code>EH18</code></td><td>106</td><td><code>EH18 1AA</code></td></tr>
    <tr><td><code>EH31</code></td><td>103</td><td><code>EH31 2AA</code></td></tr>
    <tr><td><code>EH37</code></td><td>95</td><td><code>EH37 5AB</code></td></tr>
    <tr><td><code>EH34</code></td><td>88</td><td><code>EH34 5AA</code></td></tr>
    <tr><td><code>EH24</code></td><td>79</td><td><code>EH24 9AA</code></td></tr>
    <tr><td><code>EH27</code></td><td>75</td><td><code>EH27 8AA</code></td></tr>
    <tr><td><code>EH35</code></td><td>73</td><td><code>EH35 5AB</code></td></tr>
    <tr><td><code>EH40</code></td><td>68</td><td><code>EH40 3AA</code></td></tr>
    <tr><td><code>EH43</code></td><td>27</td><td><code>EH43 6AA</code></td></tr>
    <tr><td><code>EH91</code></td><td>20</td><td><code>EH91 5AA</code></td></tr>
    <tr><td><code>EH36</code></td><td>11</td><td><code>EH36 5PA</code></td></tr>
    <tr><td><code>EH38</code></td><td>11</td><td><code>EH38 5YA</code></td></tr>
    <tr><td><code>EH95</code></td><td>6</td><td><code>EH95 1AB</code></td></tr>
    <tr><td><code>EH99</code></td><td>2</td><td><code>EH99 1SP</code></td></tr>
  </tbody>
</table>
</div>

### 福尔柯克（FK）· 7,787 个 postcode · 21 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>FK2</code></td><td>1,234</td><td><code>FK2 0AA</code></td></tr>
    <tr><td><code>FK10</code></td><td>892</td><td><code>FK10 1AA</code></td></tr>
    <tr><td><code>FK1</code></td><td>880</td><td><code>FK1 1AA</code></td></tr>
    <tr><td><code>FK7</code></td><td>862</td><td><code>FK7 0AB</code></td></tr>
    <tr><td><code>FK8</code></td><td>638</td><td><code>FK8 1AA</code></td></tr>
    <tr><td><code>FK5</code></td><td>460</td><td><code>FK5 3AA</code></td></tr>
    <tr><td><code>FK3</code></td><td>458</td><td><code>FK3 0AA</code></td></tr>
    <tr><td><code>FK9</code></td><td>409</td><td><code>FK9 4AB</code></td></tr>
    <tr><td><code>FK15</code></td><td>359</td><td><code>FK15 0AA</code></td></tr>
    <tr><td><code>FK6</code></td><td>351</td><td><code>FK6 5AA</code></td></tr>
    <tr><td><code>FK4</code></td><td>342</td><td><code>FK4 1AA</code></td></tr>
    <tr><td><code>FK13</code></td><td>186</td><td><code>FK13 6AA</code></td></tr>
    <tr><td><code>FK14</code></td><td>173</td><td><code>FK14 7AA</code></td></tr>
    <tr><td><code>FK12</code></td><td>151</td><td><code>FK12 5AA</code></td></tr>
    <tr><td><code>FK17</code></td><td>131</td><td><code>FK17 8AA</code></td></tr>
    <tr><td><code>FK11</code></td><td>75</td><td><code>FK11 7AA</code></td></tr>
    <tr><td><code>FK16</code></td><td>74</td><td><code>FK16 6AA</code></td></tr>
    <tr><td><code>FK21</code></td><td>53</td><td><code>FK21 8RA</code></td></tr>
    <tr><td><code>FK19</code></td><td>28</td><td><code>FK19 8NR</code></td></tr>
    <tr><td><code>FK20</code></td><td>23</td><td><code>FK20 8QN</code></td></tr>
    <tr><td><code>FK18</code></td><td>8</td><td><code>FK18 8NA</code></td></tr>
  </tbody>
</table>
</div>

### 格拉斯哥（G）· 32,435 个 postcode · 54 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>G72</code></td><td>1,283</td><td><code>G72 0AA</code></td></tr>
    <tr><td><code>G66</code></td><td>1,245</td><td><code>G66 1AA</code></td></tr>
    <tr><td><code>G33</code></td><td>1,118</td><td><code>G33 1AA</code></td></tr>
    <tr><td><code>G69</code></td><td>992</td><td><code>G69 0AA</code></td></tr>
    <tr><td><code>G81</code></td><td>990</td><td><code>G81 1AA</code></td></tr>
    <tr><td><code>G32</code></td><td>988</td><td><code>G32 0AA</code></td></tr>
    <tr><td><code>G74</code></td><td>936</td><td><code>G74 1AA</code></td></tr>
    <tr><td><code>G71</code></td><td>912</td><td><code>G71 5AB</code></td></tr>
    <tr><td><code>G73</code></td><td>886</td><td><code>G73 1AA</code></td></tr>
    <tr><td><code>G75</code></td><td>885</td><td><code>G75 0AA</code></td></tr>
    <tr><td><code>G13</code></td><td>877</td><td><code>G13 1AA</code></td></tr>
    <tr><td><code>G84</code></td><td>871</td><td><code>G84 0AA</code></td></tr>
    <tr><td><code>G41</code></td><td>818</td><td><code>G41 1AA</code></td></tr>
    <tr><td><code>G82</code></td><td>811</td><td><code>G82 1AB</code></td></tr>
    <tr><td><code>G61</code></td><td>786</td><td><code>G61 1AB</code></td></tr>
    <tr><td><code>G64</code></td><td>769</td><td><code>G64 1AA</code></td></tr>
    <tr><td><code>G52</code></td><td>761</td><td><code>G52 1AA</code></td></tr>
    <tr><td><code>G20</code></td><td>745</td><td><code>G20 0AA</code></td></tr>
    <tr><td><code>G53</code></td><td>744</td><td><code>G53 5AA</code></td></tr>
    <tr><td><code>G78</code></td><td>712</td><td><code>G78 1AA</code></td></tr>
    <tr><td><code>G77</code></td><td>696</td><td><code>G77 5AA</code></td></tr>
    <tr><td><code>G46</code></td><td>675</td><td><code>G46 6AA</code></td></tr>
    <tr><td><code>G51</code></td><td>674</td><td><code>G51 1AA</code></td></tr>
    <tr><td><code>G31</code></td><td>660</td><td><code>G31 1AA</code></td></tr>
    <tr><td><code>G12</code></td><td>658</td><td><code>G12 0AA</code></td></tr>
    <tr><td><code>G42</code></td><td>651</td><td><code>G42 0AA</code></td></tr>
    <tr><td><code>G21</code></td><td>631</td><td><code>G21 1AA</code></td></tr>
    <tr><td><code>G76</code></td><td>626</td><td><code>G76 0AA</code></td></tr>
    <tr><td><code>G83</code></td><td>626</td><td><code>G83 0AA</code></td></tr>
    <tr><td><code>G44</code></td><td>618</td><td><code>G44 3AB</code></td></tr>
    <tr><td><code>G67</code></td><td>618</td><td><code>G67 1AB</code></td></tr>
    <tr><td><code>G2</code></td><td>527</td><td><code>G2 1AL</code></td></tr>
    <tr><td><code>G11</code></td><td>498</td><td><code>G11 5AA</code></td></tr>
    <tr><td><code>G3</code></td><td>485</td><td><code>G3 6AA</code></td></tr>
    <tr><td><code>G62</code></td><td>454</td><td><code>G62 6AB</code></td></tr>
    <tr><td><code>G40</code></td><td>439</td><td><code>G40 1AA</code></td></tr>
    <tr><td><code>G43</code></td><td>433</td><td><code>G43 1AA</code></td></tr>
    <tr><td><code>G14</code></td><td>429</td><td><code>G14 0AA</code></td></tr>
    <tr><td><code>G22</code></td><td>428</td><td><code>G22 5AA</code></td></tr>
    <tr><td><code>G15</code></td><td>408</td><td><code>G15 6AA</code></td></tr>
    <tr><td><code>G63</code></td><td>404</td><td><code>G63 0AA</code></td></tr>
    <tr><td><code>G65</code></td><td>402</td><td><code>G65 0AA</code></td></tr>
    <tr><td><code>G1</code></td><td>384</td><td><code>G1 1AB</code></td></tr>
    <tr><td><code>G5</code></td><td>354</td><td><code>G5 0AB</code></td></tr>
    <tr><td><code>G4</code></td><td>345</td><td><code>G4 0AA</code></td></tr>
    <tr><td><code>G68</code></td><td>328</td><td><code>G68 0AA</code></td></tr>
    <tr><td><code>G45</code></td><td>308</td><td><code>G45 0AB</code></td></tr>
    <tr><td><code>G34</code></td><td>208</td><td><code>G34 0AA</code></td></tr>
    <tr><td><code>G23</code></td><td>148</td><td><code>G23 5AA</code></td></tr>
    <tr><td><code>G60</code></td><td>139</td><td><code>G60 5AA</code></td></tr>
    <tr><td><code>G90</code></td><td>32</td><td><code>G90 8AB</code></td></tr>
    <tr><td><code>G58</code></td><td>12</td><td><code>G58 1AA</code></td></tr>
    <tr><td><code>G70</code></td><td>6</td><td><code>G70 5AB</code></td></tr>
    <tr><td><code>G79</code></td><td>2</td><td><code>G79 1AA</code></td></tr>
  </tbody>
</table>
</div>

### 外赫布里底群岛（HS）· 980 个 postcode · 9 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>HS2</code></td><td>365</td><td><code>HS2 0AA</code></td></tr>
    <tr><td><code>HS1</code></td><td>265</td><td><code>HS1 2AD</code></td></tr>
    <tr><td><code>HS6</code></td><td>80</td><td><code>HS6 5AA</code></td></tr>
    <tr><td><code>HS3</code></td><td>76</td><td><code>HS3 3AA</code></td></tr>
    <tr><td><code>HS8</code></td><td>76</td><td><code>HS8 5AB</code></td></tr>
    <tr><td><code>HS9</code></td><td>50</td><td><code>HS9 5AB</code></td></tr>
    <tr><td><code>HS7</code></td><td>45</td><td><code>HS7 5AA</code></td></tr>
    <tr><td><code>HS5</code></td><td>14</td><td><code>HS5 3NR</code></td></tr>
    <tr><td><code>HS4</code></td><td>9</td><td><code>HS4 3XU</code></td></tr>
  </tbody>
</table>
</div>

### 因弗内斯（IV）· 7,555 个 postcode · 50 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>IV2</code></td><td>1,269</td><td><code>IV2 3AA</code></td></tr>
    <tr><td><code>IV30</code></td><td>1,076</td><td><code>IV30 1AA</code></td></tr>
    <tr><td><code>IV36</code></td><td>481</td><td><code>IV36 1AA</code></td></tr>
    <tr><td><code>IV3</code></td><td>466</td><td><code>IV3 5AB</code></td></tr>
    <tr><td><code>IV12</code></td><td>439</td><td><code>IV12 4AA</code></td></tr>
    <tr><td><code>IV1</code></td><td>285</td><td><code>IV1 1AD</code></td></tr>
    <tr><td><code>IV31</code></td><td>267</td><td><code>IV31 6AA</code></td></tr>
    <tr><td><code>IV51</code></td><td>235</td><td><code>IV51 0AE</code></td></tr>
    <tr><td><code>IV15</code></td><td>221</td><td><code>IV15 0AR</code></td></tr>
    <tr><td><code>IV18</code></td><td>199</td><td><code>IV18 0AA</code></td></tr>
    <tr><td><code>IV19</code></td><td>198</td><td><code>IV19 1AA</code></td></tr>
    <tr><td><code>IV27</code></td><td>191</td><td><code>IV27 4AA</code></td></tr>
    <tr><td><code>IV17</code></td><td>182</td><td><code>IV17 0AA</code></td></tr>
    <tr><td><code>IV32</code></td><td>173</td><td><code>IV32 7AA</code></td></tr>
    <tr><td><code>IV7</code></td><td>156</td><td><code>IV7 8AA</code></td></tr>
    <tr><td><code>IV25</code></td><td>145</td><td><code>IV25 3AA</code></td></tr>
    <tr><td><code>IV4</code></td><td>130</td><td><code>IV4 7AA</code></td></tr>
    <tr><td><code>IV6</code></td><td>128</td><td><code>IV6 7AB</code></td></tr>
    <tr><td><code>IV40</code></td><td>123</td><td><code>IV40 8AA</code></td></tr>
    <tr><td><code>IV20</code></td><td>118</td><td><code>IV20 1AB</code></td></tr>
    <tr><td><code>IV10</code></td><td>83</td><td><code>IV10 8AA</code></td></tr>
    <tr><td><code>IV22</code></td><td>78</td><td><code>IV22 2AA</code></td></tr>
    <tr><td><code>IV14</code></td><td>75</td><td><code>IV14 9AA</code></td></tr>
    <tr><td><code>IV26</code></td><td>73</td><td><code>IV26 2AB</code></td></tr>
    <tr><td><code>IV63</code></td><td>69</td><td><code>IV63 6AD</code></td></tr>
    <tr><td><code>IV54</code></td><td>59</td><td><code>IV54 8AA</code></td></tr>
    <tr><td><code>IV16</code></td><td>56</td><td><code>IV16 9AD</code></td></tr>
    <tr><td><code>IV55</code></td><td>56</td><td><code>IV55 8GA</code></td></tr>
    <tr><td><code>IV23</code></td><td>50</td><td><code>IV23 2AB</code></td></tr>
    <tr><td><code>IV21</code></td><td>49</td><td><code>IV21 2AA</code></td></tr>
    <tr><td><code>IV9</code></td><td>47</td><td><code>IV9 8AD</code></td></tr>
    <tr><td><code>IV11</code></td><td>45</td><td><code>IV11 8AB</code></td></tr>
    <tr><td><code>IV24</code></td><td>45</td><td><code>IV24 3AA</code></td></tr>
    <tr><td><code>IV49</code></td><td>45</td><td><code>IV49 9AA</code></td></tr>
    <tr><td><code>IV5</code></td><td>42</td><td><code>IV5 7AB</code></td></tr>
    <tr><td><code>IV8</code></td><td>33</td><td><code>IV8 8AB</code></td></tr>
    <tr><td><code>IV28</code></td><td>22</td><td><code>IV28 3TU</code></td></tr>
    <tr><td><code>IV13</code></td><td>20</td><td><code>IV13 7AA</code></td></tr>
    <tr><td><code>IV52</code></td><td>20</td><td><code>IV52 8AB</code></td></tr>
    <tr><td><code>IV47</code></td><td>19</td><td><code>IV47 8SD</code></td></tr>
    <tr><td><code>IV56</code></td><td>14</td><td><code>IV56 8FA</code></td></tr>
    <tr><td><code>IV41</code></td><td>13</td><td><code>IV41 8AB</code></td></tr>
    <tr><td><code>IV45</code></td><td>12</td><td><code>IV45 8RB</code></td></tr>
    <tr><td><code>IV53</code></td><td>11</td><td><code>IV53 8UG</code></td></tr>
    <tr><td><code>IV43</code></td><td>10</td><td><code>IV43 8QH</code></td></tr>
    <tr><td><code>IV44</code></td><td>10</td><td><code>IV44 8AB</code></td></tr>
    <tr><td><code>IV42</code></td><td>7</td><td><code>IV42 8NH</code></td></tr>
    <tr><td><code>IV99</code></td><td>5</td><td><code>IV99 1AA</code></td></tr>
    <tr><td><code>IV46</code></td><td>3</td><td><code>IV46 8SA</code></td></tr>
    <tr><td><code>IV48</code></td><td>2</td><td><code>IV48 8AA</code></td></tr>
  </tbody>
</table>
</div>

### 基尔马诺克（KA）· 11,796 个 postcode · 30 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>KA3</code></td><td>1,193</td><td><code>KA3 1AA</code></td></tr>
    <tr><td><code>KA1</code></td><td>1,021</td><td><code>KA1 1AD</code></td></tr>
    <tr><td><code>KA7</code></td><td>914</td><td><code>KA7 1AA</code></td></tr>
    <tr><td><code>KA18</code></td><td>738</td><td><code>KA18 1AA</code></td></tr>
    <tr><td><code>KA12</code></td><td>589</td><td><code>KA12 0AA</code></td></tr>
    <tr><td><code>KA11</code></td><td>543</td><td><code>KA11 1AE</code></td></tr>
    <tr><td><code>KA8</code></td><td>542</td><td><code>KA8 0AB</code></td></tr>
    <tr><td><code>KA6</code></td><td>532</td><td><code>KA6 5AA</code></td></tr>
    <tr><td><code>KA13</code></td><td>463</td><td><code>KA13 6AA</code></td></tr>
    <tr><td><code>KA9</code></td><td>448</td><td><code>KA9 1AA</code></td></tr>
    <tr><td><code>KA10</code></td><td>433</td><td><code>KA10 6AA</code></td></tr>
    <tr><td><code>KA5</code></td><td>423</td><td><code>KA5 5AA</code></td></tr>
    <tr><td><code>KA26</code></td><td>404</td><td><code>KA26 0AA</code></td></tr>
    <tr><td><code>KA21</code></td><td>373</td><td><code>KA21 5AA</code></td></tr>
    <tr><td><code>KA30</code></td><td>361</td><td><code>KA30 8AA</code></td></tr>
    <tr><td><code>KA22</code></td><td>319</td><td><code>KA22 7AA</code></td></tr>
    <tr><td><code>KA19</code></td><td>315</td><td><code>KA19 7AB</code></td></tr>
    <tr><td><code>KA20</code></td><td>265</td><td><code>KA20 3AB</code></td></tr>
    <tr><td><code>KA15</code></td><td>246</td><td><code>KA15 1AA</code></td></tr>
    <tr><td><code>KA2</code></td><td>227</td><td><code>KA2 0AA</code></td></tr>
    <tr><td><code>KA25</code></td><td>227</td><td><code>KA25 6AA</code></td></tr>
    <tr><td><code>KA24</code></td><td>226</td><td><code>KA24 4AA</code></td></tr>
    <tr><td><code>KA27</code></td><td>205</td><td><code>KA27 8AA</code></td></tr>
    <tr><td><code>KA23</code></td><td>191</td><td><code>KA23 9AA</code></td></tr>
    <tr><td><code>KA4</code></td><td>171</td><td><code>KA4 8AA</code></td></tr>
    <tr><td><code>KA17</code></td><td>140</td><td><code>KA17 0AA</code></td></tr>
    <tr><td><code>KA16</code></td><td>111</td><td><code>KA16 9AA</code></td></tr>
    <tr><td><code>KA28</code></td><td>73</td><td><code>KA28 0AB</code></td></tr>
    <tr><td><code>KA29</code></td><td>66</td><td><code>KA29 0AA</code></td></tr>
    <tr><td><code>KA14</code></td><td>37</td><td><code>KA14 3AA</code></td></tr>
  </tbody>
</table>
</div>

### 柯克沃尔（KW）· 1,853 个 postcode · 16 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>KW14</code></td><td>457</td><td><code>KW14 7AA</code></td></tr>
    <tr><td><code>KW15</code></td><td>364</td><td><code>KW15 1AA</code></td></tr>
    <tr><td><code>KW1</code></td><td>356</td><td><code>KW1 4AA</code></td></tr>
    <tr><td><code>KW17</code></td><td>231</td><td><code>KW17 2AA</code></td></tr>
    <tr><td><code>KW16</code></td><td>141</td><td><code>KW16 3AA</code></td></tr>
    <tr><td><code>KW9</code></td><td>72</td><td><code>KW9 6AB</code></td></tr>
    <tr><td><code>KW10</code></td><td>63</td><td><code>KW10 6AA</code></td></tr>
    <tr><td><code>KW12</code></td><td>48</td><td><code>KW12 6AB</code></td></tr>
    <tr><td><code>KW8</code></td><td>38</td><td><code>KW8 6HH</code></td></tr>
    <tr><td><code>KW3</code></td><td>37</td><td><code>KW3 6AD</code></td></tr>
    <tr><td><code>KW6</code></td><td>18</td><td><code>KW6 6EA</code></td></tr>
    <tr><td><code>KW5</code></td><td>12</td><td><code>KW5 6DG</code></td></tr>
    <tr><td><code>KW11</code></td><td>6</td><td><code>KW11 6UA</code></td></tr>
    <tr><td><code>KW7</code></td><td>5</td><td><code>KW7 6HA</code></td></tr>
    <tr><td><code>KW13</code></td><td>3</td><td><code>KW13 6AB</code></td></tr>
    <tr><td><code>KW2</code></td><td>2</td><td><code>KW2 6AA</code></td></tr>
  </tbody>
</table>
</div>

### 柯科迪（KY）· 10,339 个 postcode · 17 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>KY11</code></td><td>1,394</td><td><code>KY11 1AA</code></td></tr>
    <tr><td><code>KY12</code></td><td>1,140</td><td><code>KY12 0AA</code></td></tr>
    <tr><td><code>KY8</code></td><td>990</td><td><code>KY8 1AA</code></td></tr>
    <tr><td><code>KY7</code></td><td>845</td><td><code>KY7 4AA</code></td></tr>
    <tr><td><code>KY1</code></td><td>808</td><td><code>KY1 1AB</code></td></tr>
    <tr><td><code>KY15</code></td><td>761</td><td><code>KY15 4AA</code></td></tr>
    <tr><td><code>KY16</code></td><td>730</td><td><code>KY16 0AA</code></td></tr>
    <tr><td><code>KY2</code></td><td>633</td><td><code>KY2 5AB</code></td></tr>
    <tr><td><code>KY4</code></td><td>516</td><td><code>KY4 0AA</code></td></tr>
    <tr><td><code>KY5</code></td><td>501</td><td><code>KY5 0AA</code></td></tr>
    <tr><td><code>KY6</code></td><td>467</td><td><code>KY6 1AA</code></td></tr>
    <tr><td><code>KY13</code></td><td>407</td><td><code>KY13 0AA</code></td></tr>
    <tr><td><code>KY10</code></td><td>388</td><td><code>KY10 2AA</code></td></tr>
    <tr><td><code>KY3</code></td><td>351</td><td><code>KY3 0AA</code></td></tr>
    <tr><td><code>KY14</code></td><td>275</td><td><code>KY14 6AA</code></td></tr>
    <tr><td><code>KY9</code></td><td>120</td><td><code>KY9 1AA</code></td></tr>
    <tr><td><code>KY99</code></td><td>13</td><td><code>KY99 0PP</code></td></tr>
  </tbody>
</table>
</div>

### 马瑟韦尔（ML）· 9,889 个 postcode · 12 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>ML1</code></td><td>1,441</td><td><code>ML1 1AA</code></td></tr>
    <tr><td><code>ML3</code></td><td>1,319</td><td><code>ML3 0AA</code></td></tr>
    <tr><td><code>ML6</code></td><td>1,211</td><td><code>ML6 0AA</code></td></tr>
    <tr><td><code>ML11</code></td><td>1,092</td><td><code>ML11 0AA</code></td></tr>
    <tr><td><code>ML5</code></td><td>1,019</td><td><code>ML5 1AA</code></td></tr>
    <tr><td><code>ML2</code></td><td>890</td><td><code>ML2 0AA</code></td></tr>
    <tr><td><code>ML9</code></td><td>694</td><td><code>ML9 1AA</code></td></tr>
    <tr><td><code>ML4</code></td><td>576</td><td><code>ML4 1AB</code></td></tr>
    <tr><td><code>ML8</code></td><td>528</td><td><code>ML8 4AB</code></td></tr>
    <tr><td><code>ML7</code></td><td>414</td><td><code>ML7 4AA</code></td></tr>
    <tr><td><code>ML12</code></td><td>353</td><td><code>ML12 6AB</code></td></tr>
    <tr><td><code>ML10</code></td><td>352</td><td><code>ML10 6AB</code></td></tr>
  </tbody>
</table>
</div>

### 佩斯利（PA）· 9,470 个 postcode · 67 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>PA2</code></td><td>1,000</td><td><code>PA2 0AA</code></td></tr>
    <tr><td><code>PA16</code></td><td>781</td><td><code>PA16 0AA</code></td></tr>
    <tr><td><code>PA3</code></td><td>652</td><td><code>PA3 1AB</code></td></tr>
    <tr><td><code>PA1</code></td><td>607</td><td><code>PA1 1AD</code></td></tr>
    <tr><td><code>PA4</code></td><td>604</td><td><code>PA4 0AA</code></td></tr>
    <tr><td><code>PA5</code></td><td>597</td><td><code>PA5 0AA</code></td></tr>
    <tr><td><code>PA15</code></td><td>594</td><td><code>PA15 1AF</code></td></tr>
    <tr><td><code>PA23</code></td><td>422</td><td><code>PA23 7AA</code></td></tr>
    <tr><td><code>PA14</code></td><td>409</td><td><code>PA14 5AA</code></td></tr>
    <tr><td><code>PA34</code></td><td>366</td><td><code>PA34 4AA</code></td></tr>
    <tr><td><code>PA19</code></td><td>283</td><td><code>PA19 1AA</code></td></tr>
    <tr><td><code>PA20</code></td><td>270</td><td><code>PA20 0AH</code></td></tr>
    <tr><td><code>PA7</code></td><td>268</td><td><code>PA7 5AA</code></td></tr>
    <tr><td><code>PA28</code></td><td>228</td><td><code>PA28 6AA</code></td></tr>
    <tr><td><code>PA31</code></td><td>224</td><td><code>PA31 8AA</code></td></tr>
    <tr><td><code>PA8</code></td><td>219</td><td><code>PA8 6AA</code></td></tr>
    <tr><td><code>PA13</code></td><td>208</td><td><code>PA13 4AB</code></td></tr>
    <tr><td><code>PA11</code></td><td>206</td><td><code>PA11 3AA</code></td></tr>
    <tr><td><code>PA6</code></td><td>170</td><td><code>PA6 7AA</code></td></tr>
    <tr><td><code>PA10</code></td><td>132</td><td><code>PA10 2AB</code></td></tr>
    <tr><td><code>PA12</code></td><td>114</td><td><code>PA12 4AA</code></td></tr>
    <tr><td><code>PA37</code></td><td>102</td><td><code>PA37 1AA</code></td></tr>
    <tr><td><code>PA29</code></td><td>79</td><td><code>PA29 6AA</code></td></tr>
    <tr><td><code>PA17</code></td><td>72</td><td><code>PA17 5AA</code></td></tr>
    <tr><td><code>PA18</code></td><td>63</td><td><code>PA18 6AA</code></td></tr>
    <tr><td><code>PA75</code></td><td>61</td><td><code>PA75 6AB</code></td></tr>
    <tr><td><code>PA9</code></td><td>59</td><td><code>PA9 1AA</code></td></tr>
    <tr><td><code>PA42</code></td><td>58</td><td><code>PA42 7AB</code></td></tr>
    <tr><td><code>PA32</code></td><td>57</td><td><code>PA32 8AA</code></td></tr>
    <tr><td><code>PA21</code></td><td>46</td><td><code>PA21 2AA</code></td></tr>
    <tr><td><code>PA30</code></td><td>43</td><td><code>PA30 8AB</code></td></tr>
    <tr><td><code>PA35</code></td><td>39</td><td><code>PA35 1AG</code></td></tr>
    <tr><td><code>PA43</code></td><td>39</td><td><code>PA43 7AB</code></td></tr>
    <tr><td><code>PA77</code></td><td>38</td><td><code>PA77 6AB</code></td></tr>
    <tr><td><code>PA33</code></td><td>33</td><td><code>PA33 1AA</code></td></tr>
    <tr><td><code>PA38</code></td><td>33</td><td><code>PA38 4AA</code></td></tr>
    <tr><td><code>PA27</code></td><td>23</td><td><code>PA27 8AD</code></td></tr>
    <tr><td><code>PA44</code></td><td>20</td><td><code>PA44 7NY</code></td></tr>
    <tr><td><code>PA60</code></td><td>20</td><td><code>PA60 7AB</code></td></tr>
    <tr><td><code>PA72</code></td><td>20</td><td><code>PA72 6JB</code></td></tr>
    <tr><td><code>PA80</code></td><td>19</td><td><code>PA80 5AB</code></td></tr>
    <tr><td><code>PA48</code></td><td>17</td><td><code>PA48 7AA</code></td></tr>
    <tr><td><code>PA22</code></td><td>16</td><td><code>PA22 3AA</code></td></tr>
    <tr><td><code>PA24</code></td><td>15</td><td><code>PA24 8AA</code></td></tr>
    <tr><td><code>PA47</code></td><td>15</td><td><code>PA47 7SG</code></td></tr>
    <tr><td><code>PA67</code></td><td>15</td><td><code>PA67 6DA</code></td></tr>
    <tr><td><code>PA46</code></td><td>13</td><td><code>PA46 7RB</code></td></tr>
    <tr><td><code>PA26</code></td><td>9</td><td><code>PA26 8AB</code></td></tr>
    <tr><td><code>PA61</code></td><td>9</td><td><code>PA61 7AA</code></td></tr>
    <tr><td><code>PA65</code></td><td>8</td><td><code>PA65 6AY</code></td></tr>
    <tr><td><code>PA66</code></td><td>8</td><td><code>PA66 6BH</code></td></tr>
    <tr><td><code>PA36</code></td><td>7</td><td><code>PA36 4AB</code></td></tr>
    <tr><td><code>PA76</code></td><td>7</td><td><code>PA76 6SG</code></td></tr>
    <tr><td><code>PA45</code></td><td>6</td><td><code>PA45 7QL</code></td></tr>
    <tr><td><code>PA49</code></td><td>6</td><td><code>PA49 7UN</code></td></tr>
    <tr><td><code>PA70</code></td><td>6</td><td><code>PA70 6HB</code></td></tr>
    <tr><td><code>PA73</code></td><td>6</td><td><code>PA73 6LT</code></td></tr>
    <tr><td><code>PA41</code></td><td>5</td><td><code>PA41 7AA</code></td></tr>
    <tr><td><code>PA78</code></td><td>5</td><td><code>PA78 6SY</code></td></tr>
    <tr><td><code>PA69</code></td><td>4</td><td><code>PA69 6ER</code></td></tr>
    <tr><td><code>PA71</code></td><td>4</td><td><code>PA71 6HR</code></td></tr>
    <tr><td><code>PA25</code></td><td>3</td><td><code>PA25 8AZ</code></td></tr>
    <tr><td><code>PA68</code></td><td>3</td><td><code>PA68 6EH</code></td></tr>
    <tr><td><code>PA64</code></td><td>2</td><td><code>PA64 6AB</code></td></tr>
    <tr><td><code>PA62</code></td><td>1</td><td><code>PA62 6AA</code></td></tr>
    <tr><td><code>PA63</code></td><td>1</td><td><code>PA63 6AH</code></td></tr>
    <tr><td><code>PA74</code></td><td>1</td><td><code>PA74 6NH</code></td></tr>
  </tbody>
</table>
</div>

### 珀斯（PH）· 6,203 个 postcode · 43 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>PH1</code></td><td>1,254</td><td><code>PH1 0AA</code></td></tr>
    <tr><td><code>PH2</code></td><td>1,237</td><td><code>PH2 0AA</code></td></tr>
    <tr><td><code>PH10</code></td><td>480</td><td><code>PH10 6AB</code></td></tr>
    <tr><td><code>PH33</code></td><td>440</td><td><code>PH33 6AA</code></td></tr>
    <tr><td><code>PH7</code></td><td>371</td><td><code>PH7 3AA</code></td></tr>
    <tr><td><code>PH3</code></td><td>247</td><td><code>PH3 1AA</code></td></tr>
    <tr><td><code>PH16</code></td><td>228</td><td><code>PH16 5AA</code></td></tr>
    <tr><td><code>PH11</code></td><td>186</td><td><code>PH11 8AA</code></td></tr>
    <tr><td><code>PH13</code></td><td>184</td><td><code>PH13 9AA</code></td></tr>
    <tr><td><code>PH15</code></td><td>179</td><td><code>PH15 2AA</code></td></tr>
    <tr><td><code>PH26</code></td><td>140</td><td><code>PH26 3AB</code></td></tr>
    <tr><td><code>PH22</code></td><td>128</td><td><code>PH22 1AA</code></td></tr>
    <tr><td><code>PH6</code></td><td>115</td><td><code>PH6 2AB</code></td></tr>
    <tr><td><code>PH8</code></td><td>115</td><td><code>PH8 0AA</code></td></tr>
    <tr><td><code>PH21</code></td><td>108</td><td><code>PH21 1AB</code></td></tr>
    <tr><td><code>PH12</code></td><td>97</td><td><code>PH12 8AA</code></td></tr>
    <tr><td><code>PH14</code></td><td>70</td><td><code>PH14 9AB</code></td></tr>
    <tr><td><code>PH20</code></td><td>54</td><td><code>PH20 1AA</code></td></tr>
    <tr><td><code>PH18</code></td><td>46</td><td><code>PH18 5SA</code></td></tr>
    <tr><td><code>PH50</code></td><td>46</td><td><code>PH50 4AB</code></td></tr>
    <tr><td><code>PH9</code></td><td>44</td><td><code>PH9 0LA</code></td></tr>
    <tr><td><code>PH5</code></td><td>43</td><td><code>PH5 2AA</code></td></tr>
    <tr><td><code>PH49</code></td><td>41</td><td><code>PH49 4AA</code></td></tr>
    <tr><td><code>PH41</code></td><td>40</td><td><code>PH41 2RP</code></td></tr>
    <tr><td><code>PH32</code></td><td>38</td><td><code>PH32 4AB</code></td></tr>
    <tr><td><code>PH25</code></td><td>36</td><td><code>PH25 3AA</code></td></tr>
    <tr><td><code>PH36</code></td><td>34</td><td><code>PH36 4AA</code></td></tr>
    <tr><td><code>PH23</code></td><td>33</td><td><code>PH23 3AA</code></td></tr>
    <tr><td><code>PH4</code></td><td>33</td><td><code>PH4 1AA</code></td></tr>
    <tr><td><code>PH34</code></td><td>26</td><td><code>PH34 4AB</code></td></tr>
    <tr><td><code>PH24</code></td><td>24</td><td><code>PH24 3AY</code></td></tr>
    <tr><td><code>PH35</code></td><td>15</td><td><code>PH35 4AA</code></td></tr>
    <tr><td><code>PH39</code></td><td>14</td><td><code>PH39 4AB</code></td></tr>
    <tr><td><code>PH17</code></td><td>13</td><td><code>PH17 2QA</code></td></tr>
    <tr><td><code>PH31</code></td><td>13</td><td><code>PH31 4AD</code></td></tr>
    <tr><td><code>PH40</code></td><td>10</td><td><code>PH40 4PA</code></td></tr>
    <tr><td><code>PH19</code></td><td>7</td><td><code>PH19 1AA</code></td></tr>
    <tr><td><code>PH37</code></td><td>5</td><td><code>PH37 4LP</code></td></tr>
    <tr><td><code>PH38</code></td><td>5</td><td><code>PH38 4LZ</code></td></tr>
    <tr><td><code>PH30</code></td><td>1</td><td><code>PH30 4AA</code></td></tr>
    <tr><td><code>PH42</code></td><td>1</td><td><code>PH42 4RL</code></td></tr>
    <tr><td><code>PH43</code></td><td>1</td><td><code>PH43 4RR</code></td></tr>
    <tr><td><code>PH44</code></td><td>1</td><td><code>PH44 4RS</code></td></tr>
  </tbody>
</table>
</div>

### 特威德河畔贝里克（TD）· 4,546 个 postcode · 15 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>TD9</code></td><td>755</td><td><code>TD9 0AA</code></td></tr>
    <tr><td><code>TD1</code></td><td>639</td><td><code>TD1 1AA</code></td></tr>
    <tr><td><code>TD15</code></td><td>563</td><td><code>TD15 1AA</code></td></tr>
    <tr><td><code>TD5</code></td><td>454</td><td><code>TD5 7AA</code></td></tr>
    <tr><td><code>TD6</code></td><td>421</td><td><code>TD6 0AA</code></td></tr>
    <tr><td><code>TD11</code></td><td>300</td><td><code>TD11 3AA</code></td></tr>
    <tr><td><code>TD7</code></td><td>299</td><td><code>TD7 4AA</code></td></tr>
    <tr><td><code>TD8</code></td><td>273</td><td><code>TD8 6AA</code></td></tr>
    <tr><td><code>TD14</code></td><td>258</td><td><code>TD14 5AA</code></td></tr>
    <tr><td><code>TD12</code></td><td>239</td><td><code>TD12 4AA</code></td></tr>
    <tr><td><code>TD4</code></td><td>109</td><td><code>TD4 6AA</code></td></tr>
    <tr><td><code>TD2</code></td><td>106</td><td><code>TD2 6AA</code></td></tr>
    <tr><td><code>TD3</code></td><td>46</td><td><code>TD3 6AA</code></td></tr>
    <tr><td><code>TD10</code></td><td>42</td><td><code>TD10 6AB</code></td></tr>
    <tr><td><code>TD13</code></td><td>42</td><td><code>TD13 5AA</code></td></tr>
  </tbody>
</table>
</div>

### 设得兰（ZE）· 661 个 postcode · 3 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>ZE1</code></td><td>329</td><td><code>ZE1 0AA</code></td></tr>
    <tr><td><code>ZE2</code></td><td>320</td><td><code>ZE2 9AA</code></td></tr>
    <tr><td><code>ZE3</code></td><td>12</td><td><code>ZE3 9JJ</code></td></tr>
  </tbody>
</table>
</div>

### 加的夫（CF）· 23,448 个 postcode · 39 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CF14</code></td><td>1,663</td><td><code>CF14 0AA</code></td></tr>
    <tr><td><code>CF5</code></td><td>1,444</td><td><code>CF5 1AA</code></td></tr>
    <tr><td><code>CF83</code></td><td>1,209</td><td><code>CF83 1AB</code></td></tr>
    <tr><td><code>CF24</code></td><td>1,058</td><td><code>CF24 0AA</code></td></tr>
    <tr><td><code>CF44</code></td><td>1,017</td><td><code>CF44 0AA</code></td></tr>
    <tr><td><code>CF31</code></td><td>978</td><td><code>CF31 1AB</code></td></tr>
    <tr><td><code>CF64</code></td><td>925</td><td><code>CF64 1AA</code></td></tr>
    <tr><td><code>CF3</code></td><td>924</td><td><code>CF3 0AA</code></td></tr>
    <tr><td><code>CF23</code></td><td>910</td><td><code>CF23 0AS</code></td></tr>
    <tr><td><code>CF62</code></td><td>907</td><td><code>CF62 3AA</code></td></tr>
    <tr><td><code>CF37</code></td><td>887</td><td><code>CF37 1AA</code></td></tr>
    <tr><td><code>CF11</code></td><td>868</td><td><code>CF11 0AA</code></td></tr>
    <tr><td><code>CF32</code></td><td>800</td><td><code>CF32 0AA</code></td></tr>
    <tr><td><code>CF48</code></td><td>753</td><td><code>CF48 1AA</code></td></tr>
    <tr><td><code>CF72</code></td><td>694</td><td><code>CF72 0DG</code></td></tr>
    <tr><td><code>CF10</code></td><td>646</td><td><code>CF10 1AA</code></td></tr>
    <tr><td><code>CF47</code></td><td>633</td><td><code>CF47 0AA</code></td></tr>
    <tr><td><code>CF39</code></td><td>558</td><td><code>CF39 0AB</code></td></tr>
    <tr><td><code>CF15</code></td><td>513</td><td><code>CF15 5BF</code></td></tr>
    <tr><td><code>CF82</code></td><td>500</td><td><code>CF82 6AA</code></td></tr>
    <tr><td><code>CF35</code></td><td>485</td><td><code>CF35 5AA</code></td></tr>
    <tr><td><code>CF40</code></td><td>479</td><td><code>CF40 1AA</code></td></tr>
    <tr><td><code>CF63</code></td><td>477</td><td><code>CF63 1AB</code></td></tr>
    <tr><td><code>CF38</code></td><td>448</td><td><code>CF38 1AA</code></td></tr>
    <tr><td><code>CF45</code></td><td>437</td><td><code>CF45 3AA</code></td></tr>
    <tr><td><code>CF34</code></td><td>417</td><td><code>CF34 0AA</code></td></tr>
    <tr><td><code>CF36</code></td><td>412</td><td><code>CF36 3AA</code></td></tr>
    <tr><td><code>CF81</code></td><td>386</td><td><code>CF81 8AA</code></td></tr>
    <tr><td><code>CF46</code></td><td>350</td><td><code>CF46 5AA</code></td></tr>
    <tr><td><code>CF33</code></td><td>310</td><td><code>CF33 4AA</code></td></tr>
    <tr><td><code>CF42</code></td><td>310</td><td><code>CF42 5AA</code></td></tr>
    <tr><td><code>CF71</code></td><td>284</td><td><code>CF71 7AA</code></td></tr>
    <tr><td><code>CF43</code></td><td>256</td><td><code>CF43 3AA</code></td></tr>
    <tr><td><code>CF41</code></td><td>249</td><td><code>CF41 7AD</code></td></tr>
    <tr><td><code>CF61</code></td><td>231</td><td><code>CF61 1AB</code></td></tr>
    <tr><td><code>CF91</code></td><td>14</td><td><code>CF91 1XN</code></td></tr>
    <tr><td><code>CF30</code></td><td>10</td><td><code>CF30 0BH</code></td></tr>
    <tr><td><code>CF95</code></td><td>5</td><td><code>CF95 1AA</code></td></tr>
    <tr><td><code>CF99</code></td><td>1</td><td><code>CF99 1SN</code></td></tr>
  </tbody>
</table>
</div>

### 兰德林多德威尔斯（LD）· 2,214 个 postcode · 8 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>LD3</code></td><td>874</td><td><code>LD3 0AA</code></td></tr>
    <tr><td><code>LD1</code></td><td>422</td><td><code>LD1 5AB</code></td></tr>
    <tr><td><code>LD2</code></td><td>286</td><td><code>LD2 3AA</code></td></tr>
    <tr><td><code>LD7</code></td><td>196</td><td><code>LD7 1AA</code></td></tr>
    <tr><td><code>LD8</code></td><td>192</td><td><code>LD8 2AA</code></td></tr>
    <tr><td><code>LD6</code></td><td>115</td><td><code>LD6 5AB</code></td></tr>
    <tr><td><code>LD5</code></td><td>71</td><td><code>LD5 4AB</code></td></tr>
    <tr><td><code>LD4</code></td><td>58</td><td><code>LD4 4AA</code></td></tr>
  </tbody>
</table>
</div>

### 兰迪德诺（LL）· 20,333 个 postcode · 67 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>LL11</code></td><td>1,298</td><td><code>LL11 0EW</code></td></tr>
    <tr><td><code>LL18</code></td><td>1,222</td><td><code>LL18 1AA</code></td></tr>
    <tr><td><code>LL14</code></td><td>1,048</td><td><code>LL14 1AA</code></td></tr>
    <tr><td><code>LL13</code></td><td>1,041</td><td><code>LL13 0AA</code></td></tr>
    <tr><td><code>LL65</code></td><td>925</td><td><code>LL65 1AA</code></td></tr>
    <tr><td><code>LL57</code></td><td>905</td><td><code>LL57 1AB</code></td></tr>
    <tr><td><code>LL12</code></td><td>890</td><td><code>LL12 0AA</code></td></tr>
    <tr><td><code>LL53</code></td><td>814</td><td><code>LL53 5AA</code></td></tr>
    <tr><td><code>LL55</code></td><td>739</td><td><code>LL55 1AB</code></td></tr>
    <tr><td><code>LL30</code></td><td>681</td><td><code>LL30 1AB</code></td></tr>
    <tr><td><code>LL22</code></td><td>652</td><td><code>LL22 7AA</code></td></tr>
    <tr><td><code>LL16</code></td><td>651</td><td><code>LL16 3AA</code></td></tr>
    <tr><td><code>LL29</code></td><td>617</td><td><code>LL29 0AR</code></td></tr>
    <tr><td><code>LL19</code></td><td>606</td><td><code>LL19 0BH</code></td></tr>
    <tr><td><code>LL54</code></td><td>522</td><td><code>LL54 5AA</code></td></tr>
    <tr><td><code>LL15</code></td><td>458</td><td><code>LL15 1AA</code></td></tr>
    <tr><td><code>LL28</code></td><td>450</td><td><code>LL28 4AA</code></td></tr>
    <tr><td><code>LL20</code></td><td>384</td><td><code>LL20 7AA</code></td></tr>
    <tr><td><code>LL41</code></td><td>376</td><td><code>LL41 3AA</code></td></tr>
    <tr><td><code>LL21</code></td><td>369</td><td><code>LL21 0AA</code></td></tr>
    <tr><td><code>LL40</code></td><td>354</td><td><code>LL40 1AA</code></td></tr>
    <tr><td><code>LL31</code></td><td>281</td><td><code>LL31 9AA</code></td></tr>
    <tr><td><code>LL32</code></td><td>279</td><td><code>LL32 8AB</code></td></tr>
    <tr><td><code>LL77</code></td><td>253</td><td><code>LL77 7AA</code></td></tr>
    <tr><td><code>LL61</code></td><td>250</td><td><code>LL61 5AB</code></td></tr>
    <tr><td><code>LL36</code></td><td>246</td><td><code>LL36 0AA</code></td></tr>
    <tr><td><code>LL68</code></td><td>236</td><td><code>LL68 0NT</code></td></tr>
    <tr><td><code>LL17</code></td><td>235</td><td><code>LL17 0AA</code></td></tr>
    <tr><td><code>LL26</code></td><td>208</td><td><code>LL26 0AA</code></td></tr>
    <tr><td><code>LL59</code></td><td>201</td><td><code>LL59 5AA</code></td></tr>
    <tr><td><code>LL23</code></td><td>199</td><td><code>LL23 7AA</code></td></tr>
    <tr><td><code>LL49</code></td><td>194</td><td><code>LL49 9AA</code></td></tr>
    <tr><td><code>LL24</code></td><td>193</td><td><code>LL24 0AB</code></td></tr>
    <tr><td><code>LL58</code></td><td>192</td><td><code>LL58 8AA</code></td></tr>
    <tr><td><code>LL34</code></td><td>186</td><td><code>LL34 6AA</code></td></tr>
    <tr><td><code>LL33</code></td><td>167</td><td><code>LL33 0AA</code></td></tr>
    <tr><td><code>LL48</code></td><td>160</td><td><code>LL48 6AA</code></td></tr>
    <tr><td><code>LL52</code></td><td>160</td><td><code>LL52 0AA</code></td></tr>
    <tr><td><code>LL42</code></td><td>151</td><td><code>LL42 1AB</code></td></tr>
    <tr><td><code>LL62</code></td><td>119</td><td><code>LL62 5AA</code></td></tr>
    <tr><td><code>LL60</code></td><td>111</td><td><code>LL60 6AA</code></td></tr>
    <tr><td><code>LL63</code></td><td>105</td><td><code>LL63 5AA</code></td></tr>
    <tr><td><code>LL35</code></td><td>99</td><td><code>LL35 0DY</code></td></tr>
    <tr><td><code>LL46</code></td><td>94</td><td><code>LL46 2AA</code></td></tr>
    <tr><td><code>LL71</code></td><td>86</td><td><code>LL71 7AA</code></td></tr>
    <tr><td><code>LL74</code></td><td>80</td><td><code>LL74 8AB</code></td></tr>
    <tr><td><code>LL56</code></td><td>74</td><td><code>LL56 4AA</code></td></tr>
    <tr><td><code>LL67</code></td><td>61</td><td><code>LL67 0AA</code></td></tr>
    <tr><td><code>LL75</code></td><td>60</td><td><code>LL75 7DR</code></td></tr>
    <tr><td><code>LL64</code></td><td>58</td><td><code>LL64 5AB</code></td></tr>
    <tr><td><code>LL45</code></td><td>54</td><td><code>LL45 2AA</code></td></tr>
    <tr><td><code>LL44</code></td><td>52</td><td><code>LL44 2BE</code></td></tr>
    <tr><td><code>LL25</code></td><td>47</td><td><code>LL25 0DJ</code></td></tr>
    <tr><td><code>LL27</code></td><td>47</td><td><code>LL27 0HX</code></td></tr>
    <tr><td><code>LL38</code></td><td>47</td><td><code>LL38 2AJ</code></td></tr>
    <tr><td><code>LL47</code></td><td>47</td><td><code>LL47 6TA</code></td></tr>
    <tr><td><code>LL51</code></td><td>45</td><td><code>LL51 9AB</code></td></tr>
    <tr><td><code>LL72</code></td><td>44</td><td><code>LL72 8HA</code></td></tr>
    <tr><td><code>LL37</code></td><td>40</td><td><code>LL37 2JA</code></td></tr>
    <tr><td><code>LL69</code></td><td>35</td><td><code>LL69 9AB</code></td></tr>
    <tr><td><code>LL43</code></td><td>30</td><td><code>LL43 2AA</code></td></tr>
    <tr><td><code>LL66</code></td><td>22</td><td><code>LL66 0AA</code></td></tr>
    <tr><td><code>LL78</code></td><td>22</td><td><code>LL78 7JF</code></td></tr>
    <tr><td><code>LL70</code></td><td>20</td><td><code>LL70 9DJ</code></td></tr>
    <tr><td><code>LL39</code></td><td>19</td><td><code>LL39 1AJ</code></td></tr>
    <tr><td><code>LL73</code></td><td>13</td><td><code>LL73 8NY</code></td></tr>
    <tr><td><code>LL76</code></td><td>9</td><td><code>LL76 8NX</code></td></tr>
  </tbody>
</table>
</div>

### 纽波特（NP）· 13,891 个 postcode · 18 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>NP4</code></td><td>1,373</td><td><code>NP4 0AA</code></td></tr>
    <tr><td><code>NP20</code></td><td>1,354</td><td><code>NP20 1AA</code></td></tr>
    <tr><td><code>NP44</code></td><td>1,255</td><td><code>NP44 1AA</code></td></tr>
    <tr><td><code>NP19</code></td><td>1,182</td><td><code>NP19 0AB</code></td></tr>
    <tr><td><code>NP7</code></td><td>1,069</td><td><code>NP7 0AA</code></td></tr>
    <tr><td><code>NP11</code></td><td>913</td><td><code>NP11 3AD</code></td></tr>
    <tr><td><code>NP12</code></td><td>905</td><td><code>NP12 0AA</code></td></tr>
    <tr><td><code>NP23</code></td><td>881</td><td><code>NP23 4AB</code></td></tr>
    <tr><td><code>NP16</code></td><td>784</td><td><code>NP16 5AA</code></td></tr>
    <tr><td><code>NP26</code></td><td>634</td><td><code>NP26 3AA</code></td></tr>
    <tr><td><code>NP22</code></td><td>600</td><td><code>NP22 3AA</code></td></tr>
    <tr><td><code>NP10</code></td><td>589</td><td><code>NP10 0AA</code></td></tr>
    <tr><td><code>NP25</code></td><td>577</td><td><code>NP25 3AB</code></td></tr>
    <tr><td><code>NP13</code></td><td>549</td><td><code>NP13 1AA</code></td></tr>
    <tr><td><code>NP18</code></td><td>487</td><td><code>NP18 1AA</code></td></tr>
    <tr><td><code>NP15</code></td><td>404</td><td><code>NP15 1AA</code></td></tr>
    <tr><td><code>NP8</code></td><td>188</td><td><code>NP8 1AD</code></td></tr>
    <tr><td><code>NP24</code></td><td>147</td><td><code>NP24 6AA</code></td></tr>
  </tbody>
</table>
</div>

### 斯旺西（SA）· 23,286 个 postcode · 53 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>SA1</code></td><td>1,300</td><td><code>SA1 1AA</code></td></tr>
    <tr><td><code>SA4</code></td><td>1,147</td><td><code>SA4 0AA</code></td></tr>
    <tr><td><code>SA15</code></td><td>1,016</td><td><code>SA15 1AB</code></td></tr>
    <tr><td><code>SA62</code></td><td>1,008</td><td><code>SA62 3AA</code></td></tr>
    <tr><td><code>SA11</code></td><td>988</td><td><code>SA11 1AA</code></td></tr>
    <tr><td><code>SA14</code></td><td>886</td><td><code>SA14 6AA</code></td></tr>
    <tr><td><code>SA19</code></td><td>825</td><td><code>SA19 0AQ</code></td></tr>
    <tr><td><code>SA12</code></td><td>789</td><td><code>SA12 6AB</code></td></tr>
    <tr><td><code>SA10</code></td><td>777</td><td><code>SA10 6AA</code></td></tr>
    <tr><td><code>SA2</code></td><td>773</td><td><code>SA2 0AA</code></td></tr>
    <tr><td><code>SA18</code></td><td>771</td><td><code>SA18 1AB</code></td></tr>
    <tr><td><code>SA6</code></td><td>763</td><td><code>SA6 5AA</code></td></tr>
    <tr><td><code>SA5</code></td><td>746</td><td><code>SA5 4AA</code></td></tr>
    <tr><td><code>SA3</code></td><td>726</td><td><code>SA3 1AA</code></td></tr>
    <tr><td><code>SA44</code></td><td>669</td><td><code>SA44 4AA</code></td></tr>
    <tr><td><code>SA33</code></td><td>642</td><td><code>SA33 4AA</code></td></tr>
    <tr><td><code>SA73</code></td><td>629</td><td><code>SA73 1AA</code></td></tr>
    <tr><td><code>SA31</code></td><td>578</td><td><code>SA31 1AD</code></td></tr>
    <tr><td><code>SA13</code></td><td>563</td><td><code>SA13 1AA</code></td></tr>
    <tr><td><code>SA43</code></td><td>560</td><td><code>SA43 1AA</code></td></tr>
    <tr><td><code>SA9</code></td><td>554</td><td><code>SA9 1AA</code></td></tr>
    <tr><td><code>SA61</code></td><td>460</td><td><code>SA61 1AD</code></td></tr>
    <tr><td><code>SA17</code></td><td>429</td><td><code>SA17 4AA</code></td></tr>
    <tr><td><code>SA70</code></td><td>426</td><td><code>SA70 7AA</code></td></tr>
    <tr><td><code>SA71</code></td><td>407</td><td><code>SA71 4AA</code></td></tr>
    <tr><td><code>SA32</code></td><td>399</td><td><code>SA32 7AA</code></td></tr>
    <tr><td><code>SA48</code></td><td>378</td><td><code>SA48 7AA</code></td></tr>
    <tr><td><code>SA67</code></td><td>362</td><td><code>SA67 7AA</code></td></tr>
    <tr><td><code>SA7</code></td><td>345</td><td><code>SA7 0AA</code></td></tr>
    <tr><td><code>SA72</code></td><td>305</td><td><code>SA72 4AA</code></td></tr>
    <tr><td><code>SA8</code></td><td>305</td><td><code>SA8 3AB</code></td></tr>
    <tr><td><code>SA16</code></td><td>261</td><td><code>SA16 0AA</code></td></tr>
    <tr><td><code>SA20</code></td><td>237</td><td><code>SA20 0AA</code></td></tr>
    <tr><td><code>SA34</code></td><td>232</td><td><code>SA34 0AA</code></td></tr>
    <tr><td><code>SA65</code></td><td>201</td><td><code>SA65 0AR</code></td></tr>
    <tr><td><code>SA38</code></td><td>189</td><td><code>SA38 9AA</code></td></tr>
    <tr><td><code>SA66</code></td><td>164</td><td><code>SA66 7AA</code></td></tr>
    <tr><td><code>SA69</code></td><td>157</td><td><code>SA69 9AB</code></td></tr>
    <tr><td><code>SA42</code></td><td>156</td><td><code>SA42 0AB</code></td></tr>
    <tr><td><code>SA68</code></td><td>154</td><td><code>SA68 0AA</code></td></tr>
    <tr><td><code>SA46</code></td><td>130</td><td><code>SA46 0AA</code></td></tr>
    <tr><td><code>SA39</code></td><td>117</td><td><code>SA39 9AA</code></td></tr>
    <tr><td><code>SA41</code></td><td>112</td><td><code>SA41 3AA</code></td></tr>
    <tr><td><code>SA40</code></td><td>107</td><td><code>SA40 9AA</code></td></tr>
    <tr><td><code>SA64</code></td><td>105</td><td><code>SA64 0AA</code></td></tr>
    <tr><td><code>SA45</code></td><td>94</td><td><code>SA45 9NG</code></td></tr>
    <tr><td><code>SA63</code></td><td>88</td><td><code>SA63 4AA</code></td></tr>
    <tr><td><code>SA47</code></td><td>73</td><td><code>SA47 0AA</code></td></tr>
    <tr><td><code>SA99</code></td><td>65</td><td><code>SA99 1AA</code></td></tr>
    <tr><td><code>SA37</code></td><td>59</td><td><code>SA37 0AB</code></td></tr>
    <tr><td><code>SA35</code></td><td>42</td><td><code>SA35 0AA</code></td></tr>
    <tr><td><code>SA36</code></td><td>11</td><td><code>SA36 0DS</code></td></tr>
    <tr><td><code>SA80</code></td><td>6</td><td><code>SA80 8AB</code></td></tr>
  </tbody>
</table>
</div>

### 贝尔法斯特（BT）· 30,281 个 postcode · 81 个外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>BT48</code></td><td>1,158</td><td><code>BT48  8D</code></td></tr>
    <tr><td><code>BT34</code></td><td>1,021</td><td><code>BT34 1AE</code></td></tr>
    <tr><td><code>BT47</code></td><td>815</td><td><code>BT47 0AW</code></td></tr>
    <tr><td><code>BT30</code></td><td>765</td><td><code>BT30 5BS</code></td></tr>
    <tr><td><code>BT1</code></td><td>733</td><td><code>BT1 1AA</code></td></tr>
    <tr><td><code>BT23</code></td><td>723</td><td><code>BT23 3LL</code></td></tr>
    <tr><td><code>BT35</code></td><td>711</td><td><code>BT35 0AA</code></td></tr>
    <tr><td><code>BT45</code></td><td>640</td><td><code>BT45 5AD</code></td></tr>
    <tr><td><code>BT41</code></td><td>633</td><td><code>BT41 1AB</code></td></tr>
    <tr><td><code>BT71</code></td><td>613</td><td><code>BT71 1EL</code></td></tr>
    <tr><td><code>BT51</code></td><td>612</td><td><code>BT51 3AA</code></td></tr>
    <tr><td><code>BT53</code></td><td>606</td><td><code>BT53 6AG</code></td></tr>
    <tr><td><code>BT52</code></td><td>599</td><td><code>BT52 1AD</code></td></tr>
    <tr><td><code>BT78</code></td><td>570</td><td><code>BT78 1AE</code></td></tr>
    <tr><td><code>BT12</code></td><td>545</td><td><code>BT12 4AD</code></td></tr>
    <tr><td><code>BT74</code></td><td>537</td><td><code>BT74 1DW</code></td></tr>
    <tr><td><code>BT62</code></td><td>535</td><td><code>BT62 1AP</code></td></tr>
    <tr><td><code>BT36</code></td><td>505</td><td><code>BT36 4AW</code></td></tr>
    <tr><td><code>BT44</code></td><td>504</td><td><code>BT44 0AA</code></td></tr>
    <tr><td><code>BT42</code></td><td>492</td><td><code>BT42 1AA</code></td></tr>
    <tr><td><code>BT5</code></td><td>480</td><td><code>BT5 4AE</code></td></tr>
    <tr><td><code>BT20</code></td><td>478</td><td><code>BT20 0LZ</code></td></tr>
    <tr><td><code>BT38</code></td><td>477</td><td><code>BT38 7AB</code></td></tr>
    <tr><td><code>BT70</code></td><td>459</td><td><code>BT70 1AA</code></td></tr>
    <tr><td><code>BT80</code></td><td>457</td><td><code>BT80 0AB</code></td></tr>
    <tr><td><code>BT4</code></td><td>454</td><td><code>BT4 1AB</code></td></tr>
    <tr><td><code>BT28</code></td><td>452</td><td><code>BT28 1AB</code></td></tr>
    <tr><td><code>BT15</code></td><td>444</td><td><code>BT15 1AB</code></td></tr>
    <tr><td><code>BT79</code></td><td>435</td><td><code>BT79 0AA</code></td></tr>
    <tr><td><code>BT49</code></td><td>434</td><td><code>BT49 0AA</code></td></tr>
    <tr><td><code>BT66</code></td><td>429</td><td><code>BT66 5BE</code></td></tr>
    <tr><td><code>BT32</code></td><td>421</td><td><code>BT32 3AB</code></td></tr>
    <tr><td><code>BT43</code></td><td>418</td><td><code>BT43 5AA</code></td></tr>
    <tr><td><code>BT82</code></td><td>414</td><td><code>BT82 0AR</code></td></tr>
    <tr><td><code>BT61</code></td><td>411</td><td><code>BT61 1AD</code></td></tr>
    <tr><td><code>BT60</code></td><td>405</td><td><code>BT60 1AB</code></td></tr>
    <tr><td><code>BT92</code></td><td>396</td><td><code>BT92 0BX</code></td></tr>
    <tr><td><code>BT9</code></td><td>392</td><td><code>BT9 1NF</code></td></tr>
    <tr><td><code>BT7</code></td><td>385</td><td><code>BT7 1AB</code></td></tr>
    <tr><td><code>BT22</code></td><td>364</td><td><code>BT22 1AJ</code></td></tr>
    <tr><td><code>BT56</code></td><td>350</td><td><code>BT56 8AB</code></td></tr>
    <tr><td><code>BT14</code></td><td>347</td><td><code>BT14 6AA</code></td></tr>
    <tr><td><code>BT94</code></td><td>346</td><td><code>BT94 1AS</code></td></tr>
    <tr><td><code>BT24</code></td><td>335</td><td><code>BT24 7AA</code></td></tr>
    <tr><td><code>BT6</code></td><td>331</td><td><code>BT6 0AA</code></td></tr>
    <tr><td><code>BT33</code></td><td>320</td><td><code>BT33 0AA</code></td></tr>
    <tr><td><code>BT19</code></td><td>317</td><td><code>BT19 1AA</code></td></tr>
    <tr><td><code>BT40</code></td><td>313</td><td><code>BT40 1AB</code></td></tr>
    <tr><td><code>BT11</code></td><td>303</td><td><code>BT11 8AP</code></td></tr>
    <tr><td><code>BT13</code></td><td>302</td><td><code>BT13 1AA</code></td></tr>
    <tr><td><code>BT39</code></td><td>299</td><td><code>BT39 0AA</code></td></tr>
    <tr><td><code>BT8</code></td><td>281</td><td><code>BT8 1HG</code></td></tr>
    <tr><td><code>BT27</code></td><td>276</td><td><code>BT27 1TH</code></td></tr>
    <tr><td><code>BT93</code></td><td>274</td><td><code>BT93 0AL</code></td></tr>
    <tr><td><code>BT37</code></td><td>273</td><td><code>BT37 0AA</code></td></tr>
    <tr><td><code>BT17</code></td><td>268</td><td><code>BT17 0AD</code></td></tr>
    <tr><td><code>BT67</code></td><td>267</td><td><code>BT67 0AE</code></td></tr>
    <tr><td><code>BT63</code></td><td>258</td><td><code>BT63 2TN</code></td></tr>
    <tr><td><code>BT54</code></td><td>239</td><td><code>BT54 6AA</code></td></tr>
    <tr><td><code>BT55</code></td><td>229</td><td><code>BT55 7AA</code></td></tr>
    <tr><td><code>BT31</code></td><td>209</td><td><code>BT31 9AG</code></td></tr>
    <tr><td><code>BT29</code></td><td>206</td><td><code>BT29 4AA</code></td></tr>
    <tr><td><code>BT18</code></td><td>194</td><td><code>BT18 0AU</code></td></tr>
    <tr><td><code>BT25</code></td><td>192</td><td><code>BT25 1AA</code></td></tr>
    <tr><td><code>BT16</code></td><td>176</td><td><code>BT16 0AA</code></td></tr>
    <tr><td><code>BT57</code></td><td>169</td><td><code>BT57 8QA</code></td></tr>
    <tr><td><code>BT2</code></td><td>161</td><td><code>BT2 7AB</code></td></tr>
    <tr><td><code>BT46</code></td><td>152</td><td><code>BT46 5AA</code></td></tr>
    <tr><td><code>BT81</code></td><td>139</td><td><code>BT81 7AB</code></td></tr>
    <tr><td><code>BT3</code></td><td>137</td><td><code>BT3 9AE</code></td></tr>
    <tr><td><code>BT21</code></td><td>132</td><td><code>BT21 0AA</code></td></tr>
    <tr><td><code>BT10</code></td><td>105</td><td><code>BT10 0AA</code></td></tr>
    <tr><td><code>BT75</code></td><td>95</td><td><code>BT75 0JB</code></td></tr>
    <tr><td><code>BT26</code></td><td>93</td><td><code>BT26 6AA</code></td></tr>
    <tr><td><code>BT65</code></td><td>79</td><td><code>BT65 4AD</code></td></tr>
    <tr><td><code>BT69</code></td><td>49</td><td><code>BT69 6AA</code></td></tr>
    <tr><td><code>BT64</code></td><td>41</td><td><code>BT64 1AA</code></td></tr>
    <tr><td><code>BT77</code></td><td>40</td><td><code>BT77 0AX</code></td></tr>
    <tr><td><code>BT76</code></td><td>39</td><td><code>BT76 0AA</code></td></tr>
    <tr><td><code>BT68</code></td><td>21</td><td><code>BT68 4TT</code></td></tr>
    <tr><td><code>BTB5</code></td><td>2</td><td><code>BTB5 6SW</code></td></tr>
  </tbody>
</table>
</div>

## 六、邮编数最多的外向码

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>外向码</th><th>城市</th><th>邮编数</th><th>代表邮编</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CR0</code></td><td>克罗伊登</td><td>2,792</td><td><code>CR0 0AA</code></td></tr>
    <tr><td><code>SL6</code></td><td>斯劳</td><td>2,314</td><td><code>SL6 0AA</code></td></tr>
    <tr><td><code>N1</code></td><td>北伦敦</td><td>2,293</td><td><code>N1 0AA</code></td></tr>
    <tr><td><code>BA2</code></td><td>巴斯</td><td>2,213</td><td><code>BA2 0AA</code></td></tr>
    <tr><td><code>LE2</code></td><td>莱斯特</td><td>2,062</td><td><code>LE2 0AA</code></td></tr>
    <tr><td><code>ST5</code></td><td>特伦特河畔斯托克</td><td>2,048</td><td><code>ST5 0AA</code></td></tr>
    <tr><td><code>BS16</code></td><td>布里斯托尔</td><td>2,038</td><td><code>BS16 0BB</code></td></tr>
    <tr><td><code>SE1</code></td><td>东南伦敦</td><td>2,013</td><td><code>SE1 0AA</code></td></tr>
    <tr><td><code>NG5</code></td><td>诺丁汉</td><td>1,927</td><td><code>NG5 0AA</code></td></tr>
    <tr><td><code>RH10</code></td><td>雷德希尔</td><td>1,914</td><td><code>RH10 0AG</code></td></tr>
    <tr><td><code>E14</code></td><td>东伦敦</td><td>1,907</td><td><code>E14 0AA</code></td></tr>
    <tr><td><code>LE4</code></td><td>莱斯特</td><td>1,864</td><td><code>LE4 0AA</code></td></tr>
    <tr><td><code>BL1</code></td><td>博尔顿</td><td>1,850</td><td><code>BL1 1AP</code></td></tr>
    <tr><td><code>NW10</code></td><td>西北伦敦</td><td>1,848</td><td><code>NW10 0AA</code></td></tr>
    <tr><td><code>PR4</code></td><td>普雷斯顿</td><td>1,838</td><td><code>PR4 0AA</code></td></tr>
    <tr><td><code>LE3</code></td><td>莱斯特</td><td>1,830</td><td><code>LE3 0AA</code></td></tr>
    <tr><td><code>PR2</code></td><td>普雷斯顿</td><td>1,798</td><td><code>PR2 0AB</code></td></tr>
    <tr><td><code>TQ12</code></td><td>托基</td><td>1,720</td><td><code>TQ12 1AA</code></td></tr>
    <tr><td><code>EH4</code></td><td>爱丁堡</td><td>1,703</td><td><code>EH4 1AF</code></td></tr>
    <tr><td><code>DN14</code></td><td>唐卡斯特</td><td>1,701</td><td><code>DN14 0AA</code></td></tr>
    <tr><td><code>PR1</code></td><td>普雷斯顿</td><td>1,694</td><td><code>PR1 0AA</code></td></tr>
    <tr><td><code>GL7</code></td><td>格洛斯特</td><td>1,687</td><td><code>GL7 0AB</code></td></tr>
    <tr><td><code>ST4</code></td><td>特伦特河畔斯托克</td><td>1,687</td><td><code>ST4 1AA</code></td></tr>
    <tr><td><code>CO10</code></td><td>科尔切斯特</td><td>1,682</td><td><code>CO10 0AA</code></td></tr>
    <tr><td><code>CF14</code></td><td>加的夫</td><td>1,663</td><td><code>CF14 0AA</code></td></tr>
    <tr><td><code>NW1</code></td><td>西北伦敦</td><td>1,662</td><td><code>NW1 0AA</code></td></tr>
    <tr><td><code>SL1</code></td><td>斯劳</td><td>1,662</td><td><code>SL1 0AF</code></td></tr>
    <tr><td><code>NG9</code></td><td>诺丁汉</td><td>1,653</td><td><code>NG9 1AB</code></td></tr>
    <tr><td><code>SW19</code></td><td>西南伦敦</td><td>1,651</td><td><code>SW19 1AA</code></td></tr>
    <tr><td><code>ST3</code></td><td>特伦特河畔斯托克</td><td>1,650</td><td><code>ST3 1AA</code></td></tr>
    <tr><td><code>ST6</code></td><td>特伦特河畔斯托克</td><td>1,650</td><td><code>ST6 1AA</code></td></tr>
    <tr><td><code>NG17</code></td><td>诺丁汉</td><td>1,646</td><td><code>NG17 0AZ</code></td></tr>
    <tr><td><code>IP14</code></td><td>伊普斯维奇</td><td>1,626</td><td><code>IP14 1AA</code></td></tr>
    <tr><td><code>LE12</code></td><td>莱斯特</td><td>1,609</td><td><code>LE12 5AA</code></td></tr>
    <tr><td><code>BN2</code></td><td>布莱顿</td><td>1,606</td><td><code>BN2 0AA</code></td></tr>
    <tr><td><code>PE28</code></td><td>彼得伯勒</td><td>1,604</td><td><code>PE28 0AA</code></td></tr>
    <tr><td><code>BH23</code></td><td>伯恩茅斯</td><td>1,595</td><td><code>BH23 1AB</code></td></tr>
    <tr><td><code>CM3</code></td><td>切尔姆斯福德</td><td>1,592</td><td><code>CM3 1AA</code></td></tr>
    <tr><td><code>CV37</code></td><td>考文垂</td><td>1,590</td><td><code>CV37 0AA</code></td></tr>
    <tr><td><code>CH7</code></td><td>切斯特</td><td>1,589</td><td><code>CH7 1AA</code></td></tr>
  </tbody>
</table>
</div>

## 常见问题 FAQ

<details>
<summary>Q: postcode 里的空格重要吗？</summary>

重要。标准写法是外向码与内向码之间留一个空格，如 SW1A 1AA。Royal Mail 的地址校验与多数电商表单都接受无空格输入并自动补全，但数据库存储、正则匹配和 GIS 关联时必须统一格式。建议存大写 + 单空格的标准形式。

</details>

<details>
<summary>Q: 邮政区（postal area）和郡（county）是一回事吗？</summary>

不是。邮政区按投递网络划分，郡是行政或历史地理单位。例如 BT 覆盖整个北爱尔兰，但北爱尔兰内部有六个郡；SW 覆盖伦敦西南，传统上跨萨里、米德尔塞克斯等郡。做空间分析时不要互换。

</details>

<details>
<summary>Q: 为什么伦敦有八个中心邮政区？</summary>

伦敦中心按历史投递局分成 EC（东中）、WC（西中）、N、NW、E、W、SE、SW 八个区，越靠近市中心字母组合越特殊（如 EC1A、W1A）。外围又用 BR、CR、DA、EN、HA、IG、KT、RM、SM、TW、UB、WD 等邮政区覆盖，互动地图把它们归入「伦敦」组便于浏览。

</details>

<details>
<summary>Q: BT 是什么邮编？</summary>

BT 是北爱尔兰唯一的邮政区，覆盖贝尔法斯特到德里、纽里全境，约 3 万个 postcode。英国其他地区不用 BT，不要用 B（伯明翰）或 BT 混淆。

</details>

<details>
<summary>Q: 这份数据能定位到门牌吗？</summary>

不能。数据集给的是每个 postcode 的代表点（近似质心），内向码可缩到约 15 户地址或一栋楼，但没有门牌号。要做精确地址匹配，请用 Royal Mail 的 Address Data 或 Ordnance Survey 的 AddressBase 产品。

</details>

<details>
<summary>Q: 邮政区边界是真实的吗？</summary>

不是。互动地图上的邮政区边界由各区中心点生成 Voronoi 图后裁剪到英国国界，是近似示意，用来看大致分布。真实投递范围由 Royal Mail 维护，不对外公开为简单多边形；行政界请用 ONS 的 Boundary Data。

</details>

<details>
<summary>Q: 这份数据是哪一年的？</summary>

快照为 2026-12-07，源自 2025 年 11 月 ONSPD 版本，由 OpenCageData 转换为 WGS84 经纬度并公开。postcode 会随新建筑与投递路线调整而增减，正式寄件与地址校验请以 Royal Mail 官网 Postcode Finder 为准。

</details>

## 七、数据来源与核对

- 数据：ONSPD 2025-11（Open Government Licence v3），经 OpenCageData 转为 `postcode,lat,lon` 三列，共 1,779,666 条；快照存于 `_g/_uk_postcodes.csv.gz`。
- 口径：121 个邮政区按 postcode 首字母聚合；2,953 个外向码按空格前的整段聚合；代表邮编取字母序最小的一条。
- 边界：互动地图用 Voronoi 近似边界，裁剪到站内 `uk-regions` 的英国国界；分组为编辑分组，非官方统计口径。
- 快照不等于实时数据。寄件、报税、地址校验以 [Royal Mail Postcode Finder](https://www.royalmail.com/find-a-postcode) 为准。

## 八、延伸阅读

- [英国邮政编码互动地图](/maps/uk-postcodes)：121 个邮政区按七大分组着色，输入完整 postcode 或外向码即可定位，点开一个邮政区看它的全部外向码。
- [美国邮政编码表](/learn/us-zip-codes)：5 位 ZIP Code 与 ZIP+4，按州、城市、前三位号段汇总。
- [日本邮政编码表](/learn/japan-postal-codes)：7 位邮编，按都道府县与市区町村汇总。
- [中国邮政编码表](/learn/china-postal-codes)：6 位邮编，前两位对应省级行政区。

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
