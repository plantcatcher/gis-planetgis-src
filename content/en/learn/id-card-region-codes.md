---
slug: id-card-region-codes
title: "Chinese ID Card First-Six-Digit Region Code Lookup (Including Historical Codes Retired Since 1981)"
summary: The first 6 digits of a Chinese ID card are the county-level administrative division code of the holder's household registration at first issuance — and since the number never changes, many old ID cards carry codes that have since been retired. This page indexes 3,612 division code records retired or renamed between 1981 and 2025 together with what they correspond to today, searchable directly by the first six digits, and explains the structure of the 18-digit ID number and the checksum algorithm of its 18th digit.
date: 2026-11-15
category: Geography Basics
subject: Human Geography
tags: ID card first six digits, ID region codes, administrative division codes, GB 11643, GB/T 2260, historical divisions
tableSearch: true
tableSearchPlaceholder: Enter the first six digits of an ID card or a place name, e.g. 440305 / Bao'an
---

> Data updated: **2026-11-15**. The table below indexes **3,612 county-level-and-above division code records retired or renamed between 1981 and 2025** — type the first 6 digits of an ID card into the search box at the top to look them up. For codes still in use, see the [complete administrative division code table](/learn/china-admin-division-codes).

## 1. Why the First Six Digits Often "Cannot Be Found"

The first 6 digits of a Chinese ID number are called the **address code**: the administrative division code of the county (city, banner or district) where the holder's permanent household registration sat **when the ID card was first issued**.

The key point: **an ID number never changes for life**. Even if the county later becomes a district, two districts merge, or a prefecture-level city is renamed, numbers already issued are never rewritten. So:

- A card issued in Beijing's "Chongwen District" in 1990 starts with `110103` — yet Chongwen was merged into Dongcheng District (`110101`) back in 2010;
- A card issued in "Xiangfan City, Hubei" starts with `4206` — the place is now called Xiangyang; the code is unchanged but the name changed;
- In many county-to-district conversions the code itself changed too: Hebei's Luan County `130223` was converted into a county-level city in 2018 and renumbered `130284` (Luanzhou).

Looking up old ID cards in the current code table naturally fails for some of them. This page exists to close exactly that gap.

## 2. The Structure of the 18-Digit ID Number

The current resident ID number follows the national standard **GB 11643**, *Citizen identity number*, and has 18 digits:

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Position</th><th>Name</th><th>Meaning</th></tr>
  </thead>
  <tbody>
    <tr><td>1st–6th digits</td><td>Address code</td><td>County-level division code of the household registration at first issuance (GB/T 2260)</td></tr>
    <tr><td>7th–14th digits</td><td>Date of birth code</td><td>YYYYMMDD, e.g. 19900101</td></tr>
    <tr><td>15th–17th digits</td><td>Sequence code</td><td>Serial number for people sharing the same address code and birth date; <strong>odd 17th digit is male, even is female</strong></td></tr>
    <tr><td>18th digit</td><td>Checksum</td><td>Computed from the first 17 digits per ISO 7064 MOD 11-2; takes values 0–9 or X</td></tr>
  </tbody>
</table>
</div>


Before 1999, **15-digit** ID cards were also issued: 6 digits of address code + 6 digits of birth date (YYMMDD, a two-digit year) + 3 digits of sequence code, with no checksum. Upgrading from 15 to 18 digits inserts "19" before the year and computes the checksum at the end.

## 3. How the Checksum Is Computed

The 18th digit is not arbitrary — it can be computed from the first 17 and serves to catch copying or typing errors:

1. Multiply the first 17 digits by the weights `7 9 10 5 8 4 2 1 6 3 7 9 10 5 8 4 2` respectively;
2. Add the 17 products and take the sum modulo 11;
3. The remainders `0 1 2 3 4 5 6 7 8 9 10` map to the checksum digits `1 0 X 9 8 7 6 5 4 3 2` in that order.

The checksum only proves a number is **well-formed** — not that it actually exists or belongs to a real person.

## 4. How to Look Up Your Own First Six Digits

1. First search the [current administrative division code table](/learn/china-admin-division-codes): a hit means the code is still in use;
2. If nothing turns up, search the historical table below. "Years in use" is the span in which the code appeared in official code tables; "Now corresponds to" is the code the area belongs to after the division adjustments;
3. The same code can correspond to different names in different years (renamed, or retired and later revived); such cases are listed as separate rows — match them against the year the card was issued. There are 0 codes still in use today that historically corresponded to other names.

## 5. Division Codes Retired or Renamed Since 1981

3,612 records, sorted by code. "Retired" means the code is no longer used and its area was merged into the codes in the "Now corresponds to" column; "Renamed" means the code is still in use today and only the name changed.

<table>
  <thead>
    <tr><th>Code</th><th>Name at the time</th><th>Change</th><th>Parent division</th><th>Years in use</th><th>Now corresponds to</th></tr>
  </thead>
  <tbody>
    <tr><td><code>110103</code></td><td>Chongwen District</td><td>Retired</td><td>Beijing</td><td>1981–2009</td><td><code>110101</code> Dongcheng District</td></tr>
    <tr><td><code>110104</code></td><td>Xuanwu District</td><td>Retired</td><td>Beijing</td><td>1981–2009</td><td><code>110102</code> Xicheng District</td></tr>
    <tr><td><code>110110</code></td><td>Yanshan District</td><td>Retired</td><td>Beijing</td><td>1981–1985</td><td><code>110111</code> Fangshan District</td></tr>
    <tr><td><code>110221</code></td><td>Changping County</td><td>Retired</td><td>Beijing</td><td>1981–1998</td><td><code>110114</code> Changping District</td></tr>
    <tr><td><code>110222</code></td><td>Shunyi County</td><td>Retired</td><td>Beijing</td><td>1981–1997</td><td><code>110113</code> Shunyi District</td></tr>
    <tr><td><code>110223</code></td><td>Tong County</td><td>Retired</td><td>Beijing</td><td>1981–1996</td><td><code>110112</code> Tongzhou District</td></tr>
    <tr><td><code>110224</code></td><td>Daxing County</td><td>Retired</td><td>Beijing</td><td>1981–2000</td><td><code>110115</code> Daxing District</td></tr>
    <tr><td><code>110225</code></td><td>Fangshan County</td><td>Retired</td><td>Beijing</td><td>1981–1985</td><td><code>110111</code> Fangshan District</td></tr>
    <tr><td><code>110226</code></td><td>Pinggu County</td><td>Retired</td><td>Beijing</td><td>1981–2000</td><td><code>110117</code> Pinggu District</td></tr>
    <tr><td><code>110227</code></td><td>Huairou County</td><td>Retired</td><td>Beijing</td><td>1981–2000</td><td><code>110116</code> Huairou District</td></tr>
    <tr><td><code>110228</code></td><td>Miyun County</td><td>Retired</td><td>Beijing</td><td>1981–2014</td><td><code>110118</code> Miyun District</td></tr>
    <tr><td><code>110229</code></td><td>Yanqing County</td><td>Retired</td><td>Beijing</td><td>1981–2014</td><td><code>110119</code> Yanqing District</td></tr>
    <tr><td><code>120107</code></td><td>Tanggu District</td><td>Retired</td><td>Tianjin</td><td>1981–2008</td><td><code>120116</code> Binhai New Area</td></tr>
    <tr><td><code>120108</code></td><td>Hangu District</td><td>Retired</td><td>Tianjin</td><td>1981–2008</td><td><code>120116</code> Binhai New Area</td></tr>
    <tr><td><code>120109</code></td><td>Dagang District</td><td>Retired</td><td>Tianjin</td><td>1981–2008</td><td><code>120116</code> Binhai New Area</td></tr>
    <tr><td><code>120110</code></td><td>Dongjiao District</td><td>Renamed</td><td>Tianjin</td><td>1981–1991</td><td>code unchanged; now Dongli District</td></tr>
    <tr><td><code>120111</code></td><td>Xijiao District</td><td>Renamed</td><td>Tianjin</td><td>1981–1991</td><td>code unchanged; now Xiqing District</td></tr>
    <tr><td><code>120112</code></td><td>Nanjiao District</td><td>Renamed</td><td>Tianjin</td><td>1981–1991</td><td>code unchanged; now Jinnan District</td></tr>
    <tr><td><code>120113</code></td><td>Beijiao District</td><td>Renamed</td><td>Tianjin</td><td>1981–1991</td><td>code unchanged; now Beichen District</td></tr>
    <tr><td><code>120221</code></td><td>Ninghe County</td><td>Retired</td><td>Tianjin</td><td>1981–2014</td><td><code>120117</code> Ninghe District</td></tr>
    <tr><td><code>120222</code></td><td>Wuqing County</td><td>Retired</td><td>Tianjin</td><td>1981–1999</td><td><code>120114</code> Wuqing District</td></tr>
    <tr><td><code>120223</code></td><td>Jinghai County</td><td>Retired</td><td>Tianjin</td><td>1981–2014</td><td><code>120118</code> Jinghai District</td></tr>
    <tr><td><code>120224</code></td><td>Baodi County</td><td>Retired</td><td>Tianjin</td><td>1981–2000</td><td><code>120115</code> Baodi District</td></tr>
    <tr><td><code>120225</code></td><td>Ji County</td><td>Retired</td><td>Tianjin</td><td>1981–2015</td><td><code>120119</code> Jizhou District</td></tr>
    <tr><td><code>130103</code></td><td>Qiaodong District</td><td>Retired</td><td>Hebei / Shijiazhuang</td><td>1983–2013</td><td><code>130102</code> Chang'an District; <code>130104</code> Qiaoxi District</td></tr>
    <tr><td><code>130106</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hebei / Shijiazhuang</td><td>1983–2000</td><td><code>130102</code> Chang'an District; <code>130103</code> Qiaodong District; <code>130104</code> Qiaoxi District; <code>130105</code> Xinhua District; <code>130108</code> Yuhua District</td></tr>
    <tr><td><code>130107</code></td><td>Jingxing Mining District</td><td>Renamed</td><td>Hebei / Shijiazhuang</td><td>1983–1988</td><td>code unchanged; now Jingxing Mining District</td></tr>
    <tr><td><code>130122</code></td><td>Huolu County</td><td>Retired</td><td>Hebei / Shijiazhuang</td><td>1983–1993</td><td><code>130185</code> Luquan</td></tr>
    <tr><td><code>130124</code></td><td>Luancheng County</td><td>Retired</td><td>Hebei / Shijiazhuang</td><td>1986–2013</td><td><code>130108</code> Yuhua District; <code>130111</code> Luancheng District</td></tr>
    <tr><td><code>130182</code></td><td>Gaocheng</td><td>Retired</td><td>Hebei / Shijiazhuang</td><td>1993–2013</td><td><code>130109</code> Gaocheng District</td></tr>
    <tr><td><code>130185</code></td><td>Luquan</td><td>Retired</td><td>Hebei / Shijiazhuang</td><td>1994–2013</td><td><code>130110</code> Luquan District</td></tr>
    <tr><td><code>130204</code></td><td>Eastern Mining District</td><td>Renamed</td><td>Hebei / Tangshan</td><td>1983–1994</td><td>code unchanged; now Guye District</td></tr>
    <tr><td><code>130206</code></td><td>Xinqu District</td><td>Retired</td><td>Hebei / Tangshan</td><td>1983–2001</td><td><code>130208</code> Fengrun District</td></tr>
    <tr><td><code>130221</code></td><td>Fengrun County</td><td>Retired</td><td>Hebei / Tangshan</td><td>1983–2001</td><td><code>130208</code> Fengrun District</td></tr>
    <tr><td><code>130222</code></td><td>Fengnan County</td><td>Retired</td><td>Hebei / Tangshan</td><td>1983–1993</td><td><code>130282</code> Fengnan</td></tr>
    <tr><td><code>130223</code></td><td>Luan County</td><td>Retired</td><td>Hebei / Tangshan</td><td>1983–2017</td><td><code>130284</code> Luanzhou</td></tr>
    <tr><td><code>130226</code></td><td>Qian'an County</td><td>Retired</td><td>Hebei / Tangshan</td><td>1983–1995</td><td><code>130283</code> Qian'an</td></tr>
    <tr><td><code>130228</code></td><td>Zunhua County</td><td>Retired</td><td>Hebei / Tangshan</td><td>1983–1991</td><td><code>130281</code> Zunhua</td></tr>
    <tr><td><code>130230</code></td><td>Tanghai County</td><td>Retired</td><td>Hebei / Tangshan</td><td>1983–2011</td><td><code>130209</code> Caofeidian District</td></tr>
    <tr><td><code>130282</code></td><td>Fengnan</td><td>Retired</td><td>Hebei / Tangshan</td><td>1994–2001</td><td><code>130207</code> Fengnan District</td></tr>
    <tr><td><code>130305</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hebei / Qinhuangdao</td><td>1983</td><td><code>130302</code> Haigang District; <code>130303</code> Shanhaiguan District; <code>130304</code> Beidaihe District</td></tr>
    <tr><td><code>130321</code></td><td>Qinglong County</td><td>Renamed</td><td>Hebei / Qinhuangdao</td><td>1983–1985</td><td>code unchanged; now Qinglong Manchu Autonomous County</td></tr>
    <tr><td><code>130323</code></td><td>Funing County</td><td>Retired</td><td>Hebei / Qinhuangdao</td><td>1983–2014</td><td><code>130302</code> Haigang District; <code>130304</code> Beidaihe District; <code>130306</code> Funing District</td></tr>
    <tr><td><code>130405</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hebei / Handan</td><td>1983–1985</td><td><code>130402</code> Hanshan District; <code>130403</code> Congtai District; <code>130404</code> Fuxing District</td></tr>
    <tr><td><code>130421</code></td><td>Handan County</td><td>Retired</td><td>Hebei / Handan</td><td>1983–2015</td><td><code>130404</code> Fuxing District; <code>130402</code> Hanshan District; <code>130403</code> Congtai District</td></tr>
    <tr><td><code>130422</code></td><td>Wu'an County</td><td>Retired</td><td>Hebei / Handan</td><td>1986–1987</td><td><code>139001</code> Wu'an</td></tr>
    <tr><td><code>130428</code></td><td>Feixiang County</td><td>Retired</td><td>Hebei / Handan</td><td>1993–2015</td><td><code>130407</code> Feixiang District</td></tr>
    <tr><td><code>130429</code></td><td>Yongnian County</td><td>Retired</td><td>Hebei / Handan</td><td>1993–2015</td><td><code>130403</code> Congtai District; <code>130408</code> Yongnian District</td></tr>
    <tr><td><code>130430</code></td><td>Qiu County</td><td>Renamed</td><td>Hebei / Handan</td><td>1993–1995</td><td>code unchanged; now Qiu County</td></tr>
    <tr><td><code>130502</code></td><td>Qiaodong District</td><td>Renamed</td><td>Hebei / Xingtai</td><td>1983–2019</td><td>code unchanged; now Xiangdou District</td></tr>
    <tr><td><code>130503</code></td><td>Qiaoxi District</td><td>Renamed</td><td>Hebei / Xingtai</td><td>1983–2019</td><td>code unchanged; now Xindou District</td></tr>
    <tr><td><code>130504</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hebei / Xingtai</td><td>1983–1987</td><td><code>130502</code> Xiangdou District; <code>130503</code> Xindou District</td></tr>
    <tr><td><code>130521</code></td><td>Xingtai County</td><td>Retired</td><td>Hebei / Xingtai</td><td>1986–2019</td><td><code>130502</code> Xiangdou District; <code>130503</code> Xindou District</td></tr>
    <tr><td><code>130526</code></td><td>Ren County</td><td>Retired</td><td>Hebei / Xingtai</td><td>1993–2019</td><td><code>130505</code> Renze District</td></tr>
    <tr><td><code>130527</code></td><td>Nanhe County</td><td>Retired</td><td>Hebei / Xingtai</td><td>1993–2019</td><td><code>130506</code> Nanhe District</td></tr>
    <tr><td><code>130602</code></td><td>Xinshi District</td><td>Renamed</td><td>Hebei / Baoding</td><td>1983–2014</td><td>code unchanged; now Jingxiu District</td></tr>
    <tr><td><code>130603</code></td><td>Beishi District</td><td>Retired</td><td>Hebei / Baoding</td><td>1983–2014</td><td><code>130606</code> Lianchi District</td></tr>
    <tr><td><code>130604</code></td><td>Nanshi District</td><td>Retired</td><td>Hebei / Baoding</td><td>1983–2014</td><td><code>130606</code> Lianchi District</td></tr>
    <tr><td><code>130605</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hebei / Baoding</td><td>1983–1986</td><td><code>130602</code> Jingxiu District; <code>130603</code> Beishi District; <code>130604</code> Nanshi District</td></tr>
    <tr><td><code>130621</code></td><td>Mancheng County</td><td>Retired</td><td>Hebei / Baoding</td><td>1983–2014</td><td><code>130607</code> Mancheng District</td></tr>
    <tr><td><code>130622</code></td><td>Qingyuan County</td><td>Retired</td><td>Hebei / Baoding</td><td>1986–2014</td><td><code>130608</code> Qingyuan District</td></tr>
    <tr><td><code>130625</code></td><td>Xushui County</td><td>Retired</td><td>Hebei / Baoding</td><td>1994–2014</td><td><code>130609</code> Xushui District</td></tr>
    <tr><td><code>130704</code></td><td>Chafang District</td><td>Retired</td><td>Hebei / Zhangjiakou</td><td>1983–1988</td><td><code>130702</code> Qiaodong District; <code>130703</code> Qiaoxi District</td></tr>
    <tr><td><code>130707</code></td><td>Pangjiabao District</td><td>Retired</td><td>Hebei / Zhangjiakou</td><td>1983–1988</td><td><code>130721</code> Xuanhua County</td></tr>
    <tr><td><code>130721</code></td><td>Xuanhua County</td><td>Retired</td><td>Hebei / Zhangjiakou</td><td>1983–2015</td><td><code>130702</code> Qiaodong District; <code>130703</code> Qiaoxi District; <code>130705</code> Xuanhua District</td></tr>
    <tr><td><code>130729</code></td><td>Wanquan County</td><td>Retired</td><td>Hebei / Zhangjiakou</td><td>1993–2015</td><td><code>130708</code> Wanquan District</td></tr>
    <tr><td><code>130733</code></td><td>Chongli County</td><td>Retired</td><td>Hebei / Zhangjiakou</td><td>1993–2015</td><td><code>130709</code> Chongli District</td></tr>
    <tr><td><code>130823</code></td><td>Pingquan County</td><td>Retired</td><td>Hebei / Chengde</td><td>1993–2016</td><td><code>130881</code> Pingquan</td></tr>
    <tr><td><code>130904</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hebei / Cangzhou</td><td>1983–1996</td><td><code>130902</code> Xinhua District; <code>130903</code> Yunhe District</td></tr>
    <tr><td><code>131021</code></td><td>Sanhe County</td><td>Retired</td><td>Hebei / Langfang</td><td>1988–1992</td><td><code>131082</code> Sanhe</td></tr>
    <tr><td><code>131027</code></td><td>Ba County</td><td>Retired</td><td>Hebei / Langfang</td><td>1988–1989</td><td><code>131081</code> Bazhou</td></tr>
    <tr><td><code>131181</code></td><td>Jizhou</td><td>Retired</td><td>Hebei / Hengshui</td><td>1996–2015</td><td><code>131103</code> Jizhou District</td></tr>
    <tr><td><code>132100</code></td><td>Handan Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>132101</code></td><td>Handan</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1982</td><td><code>130402</code> Hanshan District; <code>130403</code> Congtai District; <code>130404</code> Fuxing District; <code>130405</code> Jiaoqu District; <code>130406</code> Fengfeng Mining District</td></tr>
    <tr><td><code>132121</code></td><td>Daming County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130425</code> Daming County</td></tr>
    <tr><td><code>132122</code></td><td>Wei County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130434</code> Wei County</td></tr>
    <tr><td><code>132123</code></td><td>Quzhou County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130435</code> Quzhou County</td></tr>
    <tr><td><code>132124</code></td><td>Qiu County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130430</code> Qiu County</td></tr>
    <tr><td><code>132125</code></td><td>Jize County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130431</code> Jize County</td></tr>
    <tr><td><code>132126</code></td><td>Feixiang County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130428</code> Feixiang County</td></tr>
    <tr><td><code>132127</code></td><td>Guangping County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130432</code> Guangping County</td></tr>
    <tr><td><code>132128</code></td><td>Cheng'an County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130424</code> Cheng'an County</td></tr>
    <tr><td><code>132129</code></td><td>Linzhang County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130423</code> Linzhang County</td></tr>
    <tr><td><code>132130</code></td><td>Ci County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130427</code> Ci County</td></tr>
    <tr><td><code>132131</code></td><td>Wu'an County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1985</td><td><code>130422</code> Wu'an County</td></tr>
    <tr><td><code>132132</code></td><td>She County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130426</code> She County</td></tr>
    <tr><td><code>132133</code></td><td>Yongnian County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130429</code> Yongnian County</td></tr>
    <tr><td><code>132134</code></td><td>Handan County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1982</td><td><code>130421</code> Handan County</td></tr>
    <tr><td><code>132135</code></td><td>Guantao County</td><td>Retired</td><td>Hebei / Handan Prefecture</td><td>1981–1992</td><td><code>130433</code> Guantao County</td></tr>
    <tr><td><code>132200</code></td><td>Xingtai Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>132201</code></td><td>Xingtai</td><td>Renamed</td><td>Hebei / Xingtai Prefecture</td><td>1981–1982</td><td>code unchanged; now Xingtai</td></tr>
    <tr><td><code>132201</code></td><td>Nangong</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1986–1992</td><td><code>130581</code> Nangong</td></tr>
    <tr><td><code>132202</code></td><td>Shahe</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1987–1992</td><td><code>130582</code> Shahe</td></tr>
    <tr><td><code>132221</code></td><td>Xingtai County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1985</td><td><code>130521</code> Xingtai County</td></tr>
    <tr><td><code>132222</code></td><td>Shahe County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1986</td><td><code>132202</code> Shahe</td></tr>
    <tr><td><code>132223</code></td><td>Lincheng County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130522</code> Lincheng County</td></tr>
    <tr><td><code>132224</code></td><td>Neiqiu County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130523</code> Neiqiu County</td></tr>
    <tr><td><code>132225</code></td><td>Baixiang County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130524</code> Baixiang County</td></tr>
    <tr><td><code>132226</code></td><td>Longyao County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130525</code> Longyao County</td></tr>
    <tr><td><code>132227</code></td><td>Ren County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130526</code> Ren County</td></tr>
    <tr><td><code>132228</code></td><td>Nanhe County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130527</code> Nanhe County</td></tr>
    <tr><td><code>132229</code></td><td>Ningjin County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130528</code> Ningjin County</td></tr>
    <tr><td><code>132230</code></td><td>Nangong County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1985</td><td><code>132201</code> Xingtai</td></tr>
    <tr><td><code>132231</code></td><td>Julu County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130529</code> Julu County</td></tr>
    <tr><td><code>132232</code></td><td>Xinhe County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130530</code> Xinhe County</td></tr>
    <tr><td><code>132233</code></td><td>Guangzong County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130531</code> Guangzong County</td></tr>
    <tr><td><code>132234</code></td><td>Pingxiang County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130532</code> Pingxiang County</td></tr>
    <tr><td><code>132235</code></td><td>Wei County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130533</code> Wei County</td></tr>
    <tr><td><code>132236</code></td><td>Qinghe County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130534</code> Qinghe County</td></tr>
    <tr><td><code>132237</code></td><td>Linxi County</td><td>Retired</td><td>Hebei / Xingtai Prefecture</td><td>1981–1992</td><td><code>130535</code> Linxi County</td></tr>
    <tr><td><code>132300</code></td><td>Shijiazhuang Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>132301</code></td><td>Xinji</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1986–1992</td><td><code>130181</code> Xinji</td></tr>
    <tr><td><code>132302</code></td><td>Gaocheng</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1989–1992</td><td><code>130182</code> Gaocheng</td></tr>
    <tr><td><code>132303</code></td><td>Jinzhou</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1991–1992</td><td><code>130183</code> Jinzhou</td></tr>
    <tr><td><code>132304</code></td><td>Xinle</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1992</td><td><code>130184</code> Xinle</td></tr>
    <tr><td><code>132321</code></td><td>Shulu County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1985</td><td><code>132301</code> Xinji</td></tr>
    <tr><td><code>132322</code></td><td>Jin County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1990</td><td><code>132303</code> Jinzhou</td></tr>
    <tr><td><code>132323</code></td><td>Shenze County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130128</code> Shenze County</td></tr>
    <tr><td><code>132324</code></td><td>Wuji County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130130</code> Wuji County</td></tr>
    <tr><td><code>132325</code></td><td>Gaocheng County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1988</td><td><code>132302</code> Gaocheng</td></tr>
    <tr><td><code>132326</code></td><td>Zhao County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130133</code> Zhao County</td></tr>
    <tr><td><code>132327</code></td><td>Luancheng County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1985</td><td><code>130124</code> Luancheng County</td></tr>
    <tr><td><code>132328</code></td><td>Zhengding County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1985</td><td><code>130123</code> Zhengding County</td></tr>
    <tr><td><code>132329</code></td><td>Xinle County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1991</td><td><code>132304</code> Xinle</td></tr>
    <tr><td><code>132330</code></td><td>Gaoyi County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130127</code> Gaoyi County</td></tr>
    <tr><td><code>132331</code></td><td>Yuanshi County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130132</code> Yuanshi County</td></tr>
    <tr><td><code>132332</code></td><td>Zanhuang County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130129</code> Zanhuang County</td></tr>
    <tr><td><code>132333</code></td><td>Jingxing County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1982</td><td><code>130121</code> Jingxing County</td></tr>
    <tr><td><code>132334</code></td><td>Huolu County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1982</td><td><code>130122</code> Huolu County</td></tr>
    <tr><td><code>132335</code></td><td>Pingshan County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130131</code> Pingshan County</td></tr>
    <tr><td><code>132336</code></td><td>Lingshou County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130126</code> Lingshou County</td></tr>
    <tr><td><code>132337</code></td><td>Xingtang County</td><td>Retired</td><td>Hebei / Shijiazhuang Prefecture</td><td>1981–1992</td><td><code>130125</code> Xingtang County</td></tr>
    <tr><td><code>132400</code></td><td>Baoding Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>132401</code></td><td>Baoding</td><td>Renamed</td><td>Hebei / Baoding Prefecture</td><td>1981–1982</td><td>code unchanged; now Baoding</td></tr>
    <tr><td><code>132401</code></td><td>Dingzhou</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1986–1993</td><td><code>130682</code> Dingzhou</td></tr>
    <tr><td><code>132402</code></td><td>Zhuozhou</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1986–1993</td><td><code>130681</code> Zhuozhou</td></tr>
    <tr><td><code>132403</code></td><td>Anguo</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1991–1993</td><td><code>130683</code> Anguo</td></tr>
    <tr><td><code>132404</code></td><td>Gaobeidian</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1993</td><td><code>130684</code> Gaobeidian</td></tr>
    <tr><td><code>132421</code></td><td>Yi County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130633</code> Yi County</td></tr>
    <tr><td><code>132422</code></td><td>Mancheng County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1982</td><td><code>130621</code> Mancheng County</td></tr>
    <tr><td><code>132423</code></td><td>Xushui County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130625</code> Xushui County</td></tr>
    <tr><td><code>132424</code></td><td>Laiyuan County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130630</code> Laiyuan County</td></tr>
    <tr><td><code>132425</code></td><td>Dingxing County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130626</code> Dingxing County</td></tr>
    <tr><td><code>132426</code></td><td>Wan County</td><td>Renamed</td><td>Hebei / Baoding Prefecture</td><td>1981–1992</td><td>code unchanged; now Wan County</td></tr>
    <tr><td><code>132426</code></td><td>Shunping County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1993</td><td><code>130636</code> Shunping County</td></tr>
    <tr><td><code>132427</code></td><td>Tang County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130627</code> Tang County</td></tr>
    <tr><td><code>132428</code></td><td>Wangdou County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130631</code> Wangdou County</td></tr>
    <tr><td><code>132429</code></td><td>Laishui County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130623</code> Laishui County</td></tr>
    <tr><td><code>132430</code></td><td>Zhuo County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1985</td><td><code>132402</code> Zhuozhou</td></tr>
    <tr><td><code>132431</code></td><td>Qingyuan County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1985</td><td><code>130622</code> Qingyuan County</td></tr>
    <tr><td><code>132432</code></td><td>Gaoyang County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130628</code> Gaoyang County</td></tr>
    <tr><td><code>132433</code></td><td>Anxin County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130632</code> Anxin County</td></tr>
    <tr><td><code>132434</code></td><td>Xiong County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130638</code> Xiong County</td></tr>
    <tr><td><code>132435</code></td><td>Rongcheng County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130629</code> Rongcheng County</td></tr>
    <tr><td><code>132436</code></td><td>Xincheng County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1992</td><td><code>132404</code> Gaobeidian</td></tr>
    <tr><td><code>132437</code></td><td>Quyang County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130634</code> Quyang County</td></tr>
    <tr><td><code>132438</code></td><td>Fuping County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130624</code> Fuping County</td></tr>
    <tr><td><code>132439</code></td><td>Ding County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1985</td><td><code>132401</code> Baoding</td></tr>
    <tr><td><code>132440</code></td><td>Anguo County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1990</td><td><code>132403</code> Anguo</td></tr>
    <tr><td><code>132441</code></td><td>Boye County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130637</code> Boye County</td></tr>
    <tr><td><code>132442</code></td><td>Li County</td><td>Retired</td><td>Hebei / Baoding Prefecture</td><td>1981–1993</td><td><code>130635</code> Li County</td></tr>
    <tr><td><code>132500</code></td><td>Zhangjiakou Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>132501</code></td><td>Zhangjiakou</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1982</td><td><code>130702</code> Qiaodong District; <code>130703</code> Qiaoxi District; <code>130704</code> Chafang District; <code>130705</code> Xuanhua District; <code>130706</code> Xiahuayuan District; <code>130707</code> Pangjiabao District</td></tr>
    <tr><td><code>132521</code></td><td>Zhangbei County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130722</code> Zhangbei County</td></tr>
    <tr><td><code>132522</code></td><td>Kangbao County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130723</code> Kangbao County</td></tr>
    <tr><td><code>132523</code></td><td>Guyuan County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130724</code> Guyuan County</td></tr>
    <tr><td><code>132524</code></td><td>Shangyi County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130725</code> Shangyi County</td></tr>
    <tr><td><code>132525</code></td><td>Yu County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130726</code> Yu County</td></tr>
    <tr><td><code>132526</code></td><td>Yangyuan County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130727</code> Yangyuan County</td></tr>
    <tr><td><code>132527</code></td><td>Huai'an County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130728</code> Huai'an County</td></tr>
    <tr><td><code>132528</code></td><td>Wanquan County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130729</code> Wanquan County</td></tr>
    <tr><td><code>132529</code></td><td>Huailai County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130730</code> Huailai County</td></tr>
    <tr><td><code>132530</code></td><td>Zhuolu County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130731</code> Zhuolu County</td></tr>
    <tr><td><code>132531</code></td><td>Xuanhua County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1982</td><td><code>130721</code> Xuanhua County</td></tr>
    <tr><td><code>132532</code></td><td>Chicheng County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130732</code> Chicheng County</td></tr>
    <tr><td><code>132533</code></td><td>Chongli County</td><td>Retired</td><td>Hebei / Zhangjiakou Prefecture</td><td>1981–1992</td><td><code>130733</code> Chongli County</td></tr>
    <tr><td><code>132600</code></td><td>Chengde Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>132601</code></td><td>Chengde</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1981–1982</td><td><code>130802</code> Shuangqiao District; <code>130803</code> Shuangluan District; <code>130804</code> Yingshouyingzi Mining District</td></tr>
    <tr><td><code>132621</code></td><td>Qinglong County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1981–1982</td><td><code>130321</code> Qinglong Manchu Autonomous County</td></tr>
    <tr><td><code>132622</code></td><td>Kuancheng County</td><td>Renamed</td><td>Hebei / Chengde Prefecture</td><td>1981–1988</td><td>code unchanged; now Kuancheng County</td></tr>
    <tr><td><code>132622</code></td><td>Kuancheng Manchu Autonomous County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1989–1992</td><td><code>130827</code> Kuancheng Manchu Autonomous County</td></tr>
    <tr><td><code>132623</code></td><td>Xinglong County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1981–1992</td><td><code>130822</code> Xinglong County</td></tr>
    <tr><td><code>132624</code></td><td>Pingquan County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1981–1992</td><td><code>130823</code> Pingquan County</td></tr>
    <tr><td><code>132625</code></td><td>Chengde County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1981–1982</td><td><code>130821</code> Chengde County</td></tr>
    <tr><td><code>132626</code></td><td>Luanping County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1981–1992</td><td><code>130824</code> Luanping County</td></tr>
    <tr><td><code>132627</code></td><td>Fengning County</td><td>Renamed</td><td>Hebei / Chengde Prefecture</td><td>1981–1985</td><td>code unchanged; now Fengning County</td></tr>
    <tr><td><code>132627</code></td><td>Fengning Manchu Autonomous County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1986–1992</td><td><code>130826</code> Fengning Manchu Autonomous County</td></tr>
    <tr><td><code>132628</code></td><td>Longhua County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1981–1992</td><td><code>130825</code> Longhua County</td></tr>
    <tr><td><code>132629</code></td><td>Weichang County</td><td>Renamed</td><td>Hebei / Chengde Prefecture</td><td>1981–1988</td><td>code unchanged; now Weichang County</td></tr>
    <tr><td><code>132629</code></td><td>Weichang Manchu Mongol Autonomous County</td><td>Retired</td><td>Hebei / Chengde Prefecture</td><td>1989–1992</td><td><code>130828</code> Weichang Manchu Mongol Autonomous County</td></tr>
    <tr><td><code>132700</code></td><td>Tangshan Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1982</td><td><code>132733</code> Tanghai County</td></tr>
    <tr><td><code>132701</code></td><td>Qinhuangdao</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130302</code> Haigang District; <code>130303</code> Shanhaiguan District; <code>130304</code> Beidaihe District; <code>130305</code> Jiaoqu District</td></tr>
    <tr><td><code>132721</code></td><td>Fengrun County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130221</code> Fengrun County</td></tr>
    <tr><td><code>132722</code></td><td>Fengnan County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130222</code> Fengnan County</td></tr>
    <tr><td><code>132723</code></td><td>Luan County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130223</code> Luan County</td></tr>
    <tr><td><code>132724</code></td><td>Luannan County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130224</code> Luannan County</td></tr>
    <tr><td><code>132725</code></td><td>Laoting County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130225</code> Laoting County</td></tr>
    <tr><td><code>132726</code></td><td>Changli County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130322</code> Changli County</td></tr>
    <tr><td><code>132727</code></td><td>Funing County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130323</code> Funing County</td></tr>
    <tr><td><code>132728</code></td><td>Lulong County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130324</code> Lulong County</td></tr>
    <tr><td><code>132729</code></td><td>Qian'an County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130226</code> Qian'an County</td></tr>
    <tr><td><code>132730</code></td><td>Qianxi County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130227</code> Qianxi County</td></tr>
    <tr><td><code>132731</code></td><td>Zunhua County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130228</code> Zunhua County</td></tr>
    <tr><td><code>132732</code></td><td>Yutian County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1981–1982</td><td><code>130229</code> Yutian County</td></tr>
    <tr><td><code>132733</code></td><td>Tanghai County</td><td>Retired</td><td>Hebei / Tangshan Prefecture</td><td>1982</td><td><code>130230</code> Tanghai County</td></tr>
    <tr><td><code>132800</code></td><td>Langfang Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1987</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>132801</code></td><td>Langfang</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131002</code> Anci District</td></tr>
    <tr><td><code>132821</code></td><td>Sanhe County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131021</code> Sanhe County</td></tr>
    <tr><td><code>132822</code></td><td>Dachang Hui Autonomous County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131028</code> Dachang Hui Autonomous County</td></tr>
    <tr><td><code>132823</code></td><td>Xianghe County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131024</code> Xianghe County</td></tr>
    <tr><td><code>132824</code></td><td>Anci County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1982</td><td><code>132801</code> Langfang</td></tr>
    <tr><td><code>132825</code></td><td>Yongqing County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131023</code> Yongqing County</td></tr>
    <tr><td><code>132826</code></td><td>Gu'an County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131022</code> Gu'an County</td></tr>
    <tr><td><code>132827</code></td><td>Ba County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131027</code> Ba County</td></tr>
    <tr><td><code>132828</code></td><td>Wen'an County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131026</code> Wen'an County</td></tr>
    <tr><td><code>132829</code></td><td>Dacheng County</td><td>Retired</td><td>Hebei / Langfang Prefecture</td><td>1981–1987</td><td><code>131025</code> Dacheng County</td></tr>
    <tr><td><code>132900</code></td><td>Cangzhou Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>132901</code></td><td>Cangzhou</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1982</td><td><code>130902</code> Xinhua District; <code>130903</code> Yunhe District; <code>130904</code> Jiaoqu District</td></tr>
    <tr><td><code>132902</code></td><td>Potou</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1982–1992</td><td><code>130981</code> Potou</td></tr>
    <tr><td><code>132903</code></td><td>Renqiu</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1986–1992</td><td><code>130982</code> Renqiu</td></tr>
    <tr><td><code>132904</code></td><td>Huanghua</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1989–1992</td><td><code>130983</code> Huanghua</td></tr>
    <tr><td><code>132905</code></td><td>Hejian</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1990–1992</td><td><code>130984</code> Hejian</td></tr>
    <tr><td><code>132921</code></td><td>Cang County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1982</td><td><code>130921</code> Cang County</td></tr>
    <tr><td><code>132922</code></td><td>Hejian County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1989</td><td><code>132905</code> Hejian</td></tr>
    <tr><td><code>132923</code></td><td>Suning County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1992</td><td><code>130926</code> Suning County</td></tr>
    <tr><td><code>132924</code></td><td>Xian County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1992</td><td><code>130929</code> Xian County</td></tr>
    <tr><td><code>132925</code></td><td>Jiaohe County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1982</td><td><code>132902</code> Potou; <code>132902</code> Potou</td></tr>
    <tr><td><code>132926</code></td><td>Wuqiao County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1992</td><td><code>130928</code> Wuqiao County</td></tr>
    <tr><td><code>132927</code></td><td>Dongguang County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1992</td><td><code>130923</code> Dongguang County</td></tr>
    <tr><td><code>132928</code></td><td>Nanpi County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1992</td><td><code>132902</code> Potou; <code>130927</code> Nanpi County</td></tr>
    <tr><td><code>132929</code></td><td>Yanshan County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1992</td><td><code>130925</code> Yanshan County</td></tr>
    <tr><td><code>132930</code></td><td>Huanghua County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1988</td><td><code>132904</code> Huanghua</td></tr>
    <tr><td><code>132931</code></td><td>Mengcun Hui Autonomous County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1992</td><td><code>130930</code> Mengcun Hui Autonomous County</td></tr>
    <tr><td><code>132932</code></td><td>Qing County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1985</td><td><code>130922</code> Qing County</td></tr>
    <tr><td><code>132933</code></td><td>Renqiu County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1985</td><td><code>132903</code> Renqiu</td></tr>
    <tr><td><code>132934</code></td><td>Haixing County</td><td>Retired</td><td>Hebei / Cangzhou Prefecture</td><td>1981–1992</td><td><code>130924</code> Haixing County</td></tr>
    <tr><td><code>133000</code></td><td>Hengshui Prefecture</td><td>Retired</td><td>Hebei</td><td>1981–1995</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>133001</code></td><td>Hengshui</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1982–1995</td><td><code>131102</code> Taocheng District</td></tr>
    <tr><td><code>133002</code></td><td>Jizhou</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1993–1995</td><td><code>131181</code> Jizhou</td></tr>
    <tr><td><code>133003</code></td><td>Shenzhou</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1994–1995</td><td><code>131182</code> Shenzhou</td></tr>
    <tr><td><code>133021</code></td><td>Hengshui County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1982</td><td><code>133001</code> Hengshui; <code>133001</code> Hengshui</td></tr>
    <tr><td><code>133022</code></td><td>Ji County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1992</td><td><code>133002</code> Jizhou</td></tr>
    <tr><td><code>133023</code></td><td>Zaoqiang County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1995</td><td><code>131121</code> Zaoqiang County</td></tr>
    <tr><td><code>133024</code></td><td>Wuyi County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1995</td><td><code>131122</code> Wuyi County</td></tr>
    <tr><td><code>133025</code></td><td>Shen County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1993</td><td><code>133003</code> Shenzhou</td></tr>
    <tr><td><code>133026</code></td><td>Wuqiang County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1995</td><td><code>131123</code> Wuqiang County</td></tr>
    <tr><td><code>133027</code></td><td>Raoyang County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1995</td><td><code>131124</code> Raoyang County</td></tr>
    <tr><td><code>133028</code></td><td>Anping County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1995</td><td><code>131125</code> Anping County</td></tr>
    <tr><td><code>133029</code></td><td>Gucheng County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1995</td><td><code>131126</code> Gucheng County</td></tr>
    <tr><td><code>133030</code></td><td>Jing County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1995</td><td><code>131127</code> Jing County</td></tr>
    <tr><td><code>133031</code></td><td>Fucheng County</td><td>Retired</td><td>Hebei / Hengshui Prefecture</td><td>1981–1995</td><td><code>131128</code> Fucheng County</td></tr>
    <tr><td><code>139001</code></td><td>Wu'an</td><td>Retired</td><td>Hebei</td><td>1988–1989</td><td><code>130481</code> Wu'an</td></tr>
    <tr><td><code>140102</code></td><td>Nancheng District</td><td>Retired</td><td>Shanxi / Taiyuan</td><td>1983–1996</td><td><code>140105</code> Xiaodian District; <code>140106</code> Yingze District</td></tr>
    <tr><td><code>140103</code></td><td>Beicheng District</td><td>Retired</td><td>Shanxi / Taiyuan</td><td>1983–1996</td><td><code>140107</code> Xinghualing District; <code>140108</code> Jiancaoping District</td></tr>
    <tr><td><code>140104</code></td><td>Hexi District</td><td>Retired</td><td>Shanxi / Taiyuan</td><td>1983–1996</td><td><code>140109</code> Wanbailin District; <code>140110</code> Jinyuan District</td></tr>
    <tr><td><code>140111</code></td><td>Gujiao Industrial-Mining District</td><td>Retired</td><td>Shanxi / Taiyuan</td><td>1983–1987</td><td><code>149001</code> Gujiao</td></tr>
    <tr><td><code>140112</code></td><td>Nanjiao District</td><td>Retired</td><td>Shanxi / Taiyuan</td><td>1983–1996</td><td><code>140105</code> Xiaodian District; <code>140106</code> Yingze District; <code>140107</code> Xinghualing District; <code>140110</code> Jinyuan District</td></tr>
    <tr><td><code>140113</code></td><td>Beijiao District</td><td>Retired</td><td>Shanxi / Taiyuan</td><td>1983–1996</td><td><code>140107</code> Xinghualing District; <code>140108</code> Jiancaoping District; <code>140109</code> Wanbailin District</td></tr>
    <tr><td><code>140202</code></td><td>Chengqu District</td><td>Retired</td><td>Shanxi / Datong</td><td>1983–2017</td><td><code>140213</code> Pingcheng District; <code>140214</code> Yungang District</td></tr>
    <tr><td><code>140203</code></td><td>Kuangqu District</td><td>Retired</td><td>Shanxi / Datong</td><td>1983–2017</td><td><code>140214</code> Yungang District</td></tr>
    <tr><td><code>140211</code></td><td>Nanjiao District</td><td>Retired</td><td>Shanxi / Datong</td><td>1983–2017</td><td><code>140212</code> Xinrong District; <code>140213</code> Pingcheng District; <code>140214</code> Yungang District</td></tr>
    <tr><td><code>140227</code></td><td>Datong County</td><td>Retired</td><td>Shanxi / Datong</td><td>1993–2017</td><td><code>140215</code> Yunzhou District</td></tr>
    <tr><td><code>140402</code></td><td>Chengqu District</td><td>Retired</td><td>Shanxi / Zhangzhi</td><td>1983–2017</td><td><code>140403</code> Luzhou District</td></tr>
    <tr><td><code>140411</code></td><td>Jiaoqu District</td><td>Retired</td><td>Shanxi / Zhangzhi</td><td>1983–2017</td><td><code>140403</code> Luzhou District</td></tr>
    <tr><td><code>140421</code></td><td>Zhangzhi County</td><td>Retired</td><td>Shanxi / Zhangzhi</td><td>1983–2017</td><td><code>140404</code> Shangdang District</td></tr>
    <tr><td><code>140422</code></td><td>Lucheng County</td><td>Retired</td><td>Shanxi / Zhangzhi</td><td>1983–1993</td><td><code>140481</code> Lucheng</td></tr>
    <tr><td><code>140424</code></td><td>Tunliu County</td><td>Retired</td><td>Shanxi / Zhangzhi</td><td>1985–2017</td><td><code>140405</code> Tunliu District</td></tr>
    <tr><td><code>140481</code></td><td>Lucheng</td><td>Retired</td><td>Shanxi / Zhangzhi</td><td>1994–2017</td><td><code>140406</code> Lucheng District</td></tr>
    <tr><td><code>140511</code></td><td>Jiaoqu District</td><td>Retired</td><td>Shanxi / Jincheng</td><td>1985–1995</td><td><code>140525</code> Zezhou County</td></tr>
    <tr><td><code>140523</code></td><td>Gaoping County</td><td>Retired</td><td>Shanxi / Jincheng</td><td>1985–1992</td><td><code>140581</code> Gaoping</td></tr>
    <tr><td><code>140624</code></td><td>Huairen County</td><td>Retired</td><td>Shanxi / Shuozhou</td><td>1993–2017</td><td><code>140681</code> Huairen</td></tr>
    <tr><td><code>140726</code></td><td>Taigu County</td><td>Retired</td><td>Shanxi / Jinzhong</td><td>1999–2018</td><td><code>140703</code> Taigu District</td></tr>
    <tr><td><code>142100</code></td><td>Yanbei Prefecture</td><td>Retired</td><td>Shanxi</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>142121</code></td><td>Yanggao County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140221</code> Yanggao County</td></tr>
    <tr><td><code>142122</code></td><td>Tianzhen County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140222</code> Tianzhen County</td></tr>
    <tr><td><code>142123</code></td><td>Guangling County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140223</code> Guangling County</td></tr>
    <tr><td><code>142124</code></td><td>Lingqiu County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140224</code> Lingqiu County</td></tr>
    <tr><td><code>142125</code></td><td>Hunyuan County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140225</code> Hunyuan County</td></tr>
    <tr><td><code>142126</code></td><td>Ying County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140622</code> Ying County</td></tr>
    <tr><td><code>142127</code></td><td>Shanyin County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1987</td><td><code>140621</code> Shanyin County</td></tr>
    <tr><td><code>142128</code></td><td>Shuo County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1987</td><td><code>140602</code> Shuocheng District</td></tr>
    <tr><td><code>142129</code></td><td>Pinglu County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1987</td><td><code>140603</code> Pinglu District</td></tr>
    <tr><td><code>142130</code></td><td>Zuoyun County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140226</code> Zuoyun County</td></tr>
    <tr><td><code>142131</code></td><td>Youyu County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140623</code> Youyu County</td></tr>
    <tr><td><code>142132</code></td><td>Datong County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140227</code> Datong County</td></tr>
    <tr><td><code>142133</code></td><td>Huairen County</td><td>Retired</td><td>Shanxi / Yanbei Prefecture</td><td>1981–1992</td><td><code>140624</code> Huairen County</td></tr>
    <tr><td><code>142200</code></td><td>Xinxian Prefecture</td><td>Renamed</td><td>Shanxi</td><td>1981–1982</td><td>code unchanged; now Xinxian Prefecture</td></tr>
    <tr><td><code>142200</code></td><td>Xinzhou Prefecture</td><td>Retired</td><td>Shanxi</td><td>1983–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>142201</code></td><td>Xinzhou</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140902</code> Xinfu District</td></tr>
    <tr><td><code>142202</code></td><td>Yuanping</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1993–1999</td><td><code>140981</code> Yuanping</td></tr>
    <tr><td><code>142221</code></td><td>Xin County</td><td>Retired</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td><code>142201</code> Xinzhou</td></tr>
    <tr><td><code>142222</code></td><td>Dingxiang County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Dingxiang County</td></tr>
    <tr><td><code>142222</code></td><td>Dingxiang County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140921</code> Dingxiang County</td></tr>
    <tr><td><code>142223</code></td><td>Wutai County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Wutai County</td></tr>
    <tr><td><code>142223</code></td><td>Wutai County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140922</code> Wutai County</td></tr>
    <tr><td><code>142224</code></td><td>Yuanping County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Yuanping County</td></tr>
    <tr><td><code>142224</code></td><td>Yuanping County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1992</td><td><code>142202</code> Yuanping</td></tr>
    <tr><td><code>142225</code></td><td>Dai County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Dai County</td></tr>
    <tr><td><code>142225</code></td><td>Dai County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140923</code> Dai County</td></tr>
    <tr><td><code>142226</code></td><td>Fanzhi County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Fanzhi County</td></tr>
    <tr><td><code>142226</code></td><td>Fanzhi County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140924</code> Fanzhi County</td></tr>
    <tr><td><code>142227</code></td><td>Ningwu County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Ningwu County</td></tr>
    <tr><td><code>142227</code></td><td>Ningwu County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140925</code> Ningwu County</td></tr>
    <tr><td><code>142228</code></td><td>Jingle County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Jingle County</td></tr>
    <tr><td><code>142228</code></td><td>Jingle County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140926</code> Jingle County</td></tr>
    <tr><td><code>142229</code></td><td>Shenchi County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Shenchi County</td></tr>
    <tr><td><code>142229</code></td><td>Shenchi County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140927</code> Shenchi County</td></tr>
    <tr><td><code>142230</code></td><td>Wuzhai County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Wuzhai County</td></tr>
    <tr><td><code>142230</code></td><td>Wuzhai County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140928</code> Wuzhai County</td></tr>
    <tr><td><code>142231</code></td><td>Kelan County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Kelan County</td></tr>
    <tr><td><code>142231</code></td><td>Kelan County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140929</code> Kelan County</td></tr>
    <tr><td><code>142232</code></td><td>Hequ County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Hequ County</td></tr>
    <tr><td><code>142232</code></td><td>Hequ County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140930</code> Hequ County</td></tr>
    <tr><td><code>142233</code></td><td>Baode County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Baode County</td></tr>
    <tr><td><code>142233</code></td><td>Baode County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140931</code> Baode County</td></tr>
    <tr><td><code>142234</code></td><td>Pianguan County</td><td>Renamed</td><td>Shanxi / Xinxian Prefecture</td><td>1981–1982</td><td>code unchanged; now Pianguan County</td></tr>
    <tr><td><code>142234</code></td><td>Pianguan County</td><td>Retired</td><td>Shanxi / Xinzhou Prefecture</td><td>1983–1999</td><td><code>140932</code> Pianguan County</td></tr>
    <tr><td><code>142300</code></td><td>Lvliang Prefecture</td><td>Retired</td><td>Shanxi</td><td>1981–2002</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>142301</code></td><td>Xiaoyi</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1992–2002</td><td><code>141181</code> Xiaoyi</td></tr>
    <tr><td><code>142302</code></td><td>Lishi</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1996–2002</td><td><code>141102</code> Lishi District</td></tr>
    <tr><td><code>142303</code></td><td>Fenyang</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1996–2002</td><td><code>141182</code> Fenyang</td></tr>
    <tr><td><code>142321</code></td><td>Fenyang County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–1995</td><td><code>142303</code> Fenyang</td></tr>
    <tr><td><code>142322</code></td><td>Wenshui County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141121</code> Wenshui County</td></tr>
    <tr><td><code>142323</code></td><td>Jiaocheng County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141122</code> Jiaocheng County</td></tr>
    <tr><td><code>142324</code></td><td>Xiaoyi County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–1991</td><td><code>142301</code> Xiaoyi</td></tr>
    <tr><td><code>142325</code></td><td>Xing County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141123</code> Xing County</td></tr>
    <tr><td><code>142326</code></td><td>Lin County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141124</code> Lin County</td></tr>
    <tr><td><code>142327</code></td><td>Liulin County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141125</code> Liulin County</td></tr>
    <tr><td><code>142328</code></td><td>Shilou County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141126</code> Shilou County</td></tr>
    <tr><td><code>142329</code></td><td>Lan County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141127</code> Lan County</td></tr>
    <tr><td><code>142330</code></td><td>Fangshan County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141128</code> Fangshan County</td></tr>
    <tr><td><code>142331</code></td><td>Lishi County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–1995</td><td><code>142302</code> Lishi</td></tr>
    <tr><td><code>142332</code></td><td>Zhongyang County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141129</code> Zhongyang County</td></tr>
    <tr><td><code>142333</code></td><td>Jiaokou County</td><td>Retired</td><td>Shanxi / Lvliang Prefecture</td><td>1981–2002</td><td><code>141130</code> Jiaokou County</td></tr>
    <tr><td><code>142400</code></td><td>Jinzhong Prefecture</td><td>Retired</td><td>Shanxi</td><td>1981–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>142401</code></td><td>Yuci</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140702</code> Yuci District</td></tr>
    <tr><td><code>142402</code></td><td>Jiexiu</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1992–1998</td><td><code>140781</code> Jiexiu</td></tr>
    <tr><td><code>142421</code></td><td>Yushe County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140721</code> Yushe County</td></tr>
    <tr><td><code>142422</code></td><td>Zuoquan County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140722</code> Zuoquan County</td></tr>
    <tr><td><code>142423</code></td><td>Heshun County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140723</code> Heshun County</td></tr>
    <tr><td><code>142424</code></td><td>Xiyang County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140724</code> Xiyang County</td></tr>
    <tr><td><code>142425</code></td><td>Pingding County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1982</td><td><code>140321</code> Pingding County</td></tr>
    <tr><td><code>142426</code></td><td>Yu County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1982</td><td><code>140322</code> Yu County</td></tr>
    <tr><td><code>142427</code></td><td>Shouyang County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140725</code> Shouyang County</td></tr>
    <tr><td><code>142428</code></td><td>Yuci County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1982</td><td><code>142401</code> Yuci</td></tr>
    <tr><td><code>142429</code></td><td>Taigu County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140726</code> Taigu County</td></tr>
    <tr><td><code>142430</code></td><td>Qi County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140727</code> Qi County</td></tr>
    <tr><td><code>142431</code></td><td>Pingyao County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140728</code> Pingyao County</td></tr>
    <tr><td><code>142432</code></td><td>Jiexiu County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1991</td><td><code>142402</code> Jiexiu</td></tr>
    <tr><td><code>142433</code></td><td>Lingshi County</td><td>Retired</td><td>Shanxi / Jinzhong Prefecture</td><td>1981–1998</td><td><code>140729</code> Lingshi County</td></tr>
    <tr><td><code>142500</code></td><td>Jindongnan Prefecture</td><td>Retired</td><td>Shanxi</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>142501</code></td><td>Jincheng</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1983–1984</td><td><code>140502</code> Chengqu District; <code>140511</code> Jiaoqu District</td></tr>
    <tr><td><code>142521</code></td><td>Zhangzhi County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1982</td><td><code>140421</code> Zhangzhi County</td></tr>
    <tr><td><code>142522</code></td><td>Lucheng County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1982</td><td><code>140422</code> Lucheng County</td></tr>
    <tr><td><code>142523</code></td><td>Tunliu County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140424</code> Tunliu County</td></tr>
    <tr><td><code>142524</code></td><td>Zhangzi County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140428</code> Zhangzi County</td></tr>
    <tr><td><code>142525</code></td><td>Qinshui County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140521</code> Qinshui County</td></tr>
    <tr><td><code>142526</code></td><td>Yangcheng County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140522</code> Yangcheng County</td></tr>
    <tr><td><code>142527</code></td><td>Jincheng County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1982</td><td><code>142501</code> Jincheng</td></tr>
    <tr><td><code>142528</code></td><td>Gaoping County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140523</code> Gaoping County</td></tr>
    <tr><td><code>142529</code></td><td>Lingchuan County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140524</code> Lingchuan County</td></tr>
    <tr><td><code>142530</code></td><td>Huguan County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140427</code> Huguan County</td></tr>
    <tr><td><code>142531</code></td><td>Pingshun County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140425</code> Pingshun County</td></tr>
    <tr><td><code>142532</code></td><td>Licheng County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140426</code> Licheng County</td></tr>
    <tr><td><code>142533</code></td><td>Wuxiang County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140429</code> Wuxiang County</td></tr>
    <tr><td><code>142534</code></td><td>Xiangyuan County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140423</code> Xiangyuan County</td></tr>
    <tr><td><code>142535</code></td><td>Qin County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140430</code> Qin County</td></tr>
    <tr><td><code>142536</code></td><td>Qinyuan County</td><td>Retired</td><td>Shanxi / Jindongnan Prefecture</td><td>1981–1984</td><td><code>140431</code> Qinyuan County</td></tr>
    <tr><td><code>142600</code></td><td>Linfen Prefecture</td><td>Retired</td><td>Shanxi</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>142601</code></td><td>Linfen</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141002</code> Yaodou District</td></tr>
    <tr><td><code>142602</code></td><td>Houma</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141081</code> Houma</td></tr>
    <tr><td><code>142603</code></td><td>Huozhou</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1989–1999</td><td><code>141082</code> Huozhou</td></tr>
    <tr><td><code>142621</code></td><td>Quwo County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141021</code> Quwo County</td></tr>
    <tr><td><code>142622</code></td><td>Yicheng County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141022</code> Yicheng County</td></tr>
    <tr><td><code>142623</code></td><td>Xiangfen County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141023</code> Xiangfen County</td></tr>
    <tr><td><code>142624</code></td><td>Linfen County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1982</td><td><code>142601</code> Linfen</td></tr>
    <tr><td><code>142625</code></td><td>Hongdong County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141024</code> Hongdong County</td></tr>
    <tr><td><code>142626</code></td><td>Huo County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1988</td><td><code>142603</code> Huozhou</td></tr>
    <tr><td><code>142627</code></td><td>Gu County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141025</code> Gu County</td></tr>
    <tr><td><code>142628</code></td><td>Anze County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141026</code> Anze County</td></tr>
    <tr><td><code>142629</code></td><td>Fushan County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141027</code> Fushan County</td></tr>
    <tr><td><code>142630</code></td><td>Ji County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141028</code> Ji County</td></tr>
    <tr><td><code>142631</code></td><td>Xiangning County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141029</code> Xiangning County</td></tr>
    <tr><td><code>142632</code></td><td>Pu County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141033</code> Pu County</td></tr>
    <tr><td><code>142633</code></td><td>Daning County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141030</code> Daning County</td></tr>
    <tr><td><code>142634</code></td><td>Yonghe County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141032</code> Yonghe County</td></tr>
    <tr><td><code>142635</code></td><td>Xi County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141031</code> Xi County</td></tr>
    <tr><td><code>142636</code></td><td>Fenxi County</td><td>Retired</td><td>Shanxi / Linfen Prefecture</td><td>1981–1999</td><td><code>141034</code> Fenxi County</td></tr>
    <tr><td><code>142700</code></td><td>Yuncheng Prefecture</td><td>Retired</td><td>Shanxi</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>142701</code></td><td>Yuncheng</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1983–1999</td><td><code>140802</code> Yanhu District</td></tr>
    <tr><td><code>142702</code></td><td>Yongji</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1994–1999</td><td><code>140881</code> Yongji</td></tr>
    <tr><td><code>142703</code></td><td>Hejin</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1994–1999</td><td><code>140882</code> Hejin</td></tr>
    <tr><td><code>142721</code></td><td>Yuncheng County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1982</td><td><code>142701</code> Yuncheng</td></tr>
    <tr><td><code>142722</code></td><td>Yongji County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1993</td><td><code>142702</code> Yongji</td></tr>
    <tr><td><code>142723</code></td><td>Ruicheng County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140830</code> Ruicheng County</td></tr>
    <tr><td><code>142724</code></td><td>Linyi County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140821</code> Linyi County</td></tr>
    <tr><td><code>142725</code></td><td>Wanrong County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140822</code> Wanrong County</td></tr>
    <tr><td><code>142726</code></td><td>Xinjiang County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140825</code> Xinjiang County</td></tr>
    <tr><td><code>142727</code></td><td>Jishan County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140824</code> Jishan County</td></tr>
    <tr><td><code>142728</code></td><td>Hejin County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1993</td><td><code>142703</code> Hejin</td></tr>
    <tr><td><code>142729</code></td><td>Wenxi County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140823</code> Wenxi County</td></tr>
    <tr><td><code>142730</code></td><td>Xia County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140828</code> Xia County</td></tr>
    <tr><td><code>142731</code></td><td>Jiang County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140826</code> Jiang County</td></tr>
    <tr><td><code>142732</code></td><td>Pinglu County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140829</code> Pinglu County</td></tr>
    <tr><td><code>142733</code></td><td>Yuanqu County</td><td>Retired</td><td>Shanxi / Yuncheng Prefecture</td><td>1981–1999</td><td><code>140827</code> Yuanqu County</td></tr>
    <tr><td><code>149001</code></td><td>Gujiao</td><td>Retired</td><td>Shanxi</td><td>1988–1989</td><td><code>140181</code> Gujiao</td></tr>
    <tr><td><code>150105</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Inner Mongolia / Hohhot</td><td>1983–1999</td><td>code unchanged; now Saihan District</td></tr>
    <tr><td><code>150205</code></td><td>Shiguai Mining District</td><td>Renamed</td><td>Inner Mongolia / Baotou</td><td>1983–1998</td><td>code unchanged; now Shiguai District</td></tr>
    <tr><td><code>150207</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Inner Mongolia / Baotou</td><td>1983–1998</td><td>code unchanged; now Jiuyuan District</td></tr>
    <tr><td><code>150404</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Inner Mongolia / Chifeng</td><td>1983–1992</td><td>code unchanged; now Songshan District</td></tr>
    <tr><td><code>152100</code></td><td>Hulunbei'er League</td><td>Retired</td><td>Inner Mongolia</td><td>1981–2000</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>152101</code></td><td>Haila'er</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150702</code> Haila'er District</td></tr>
    <tr><td><code>152102</code></td><td>Manzhouli</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150781</code> Manzhouli</td></tr>
    <tr><td><code>152103</code></td><td>Zalantun</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1983–2000</td><td><code>150783</code> Zalantun</td></tr>
    <tr><td><code>152104</code></td><td>Yakeshi</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1983–2000</td><td><code>150782</code> Yakeshi</td></tr>
    <tr><td><code>152105</code></td><td>Genhe</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1994–2000</td><td><code>150785</code> Genhe</td></tr>
    <tr><td><code>152106</code></td><td>Ergun</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1994–2000</td><td><code>150784</code> Ergun</td></tr>
    <tr><td><code>152121</code></td><td>Buteha Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–1982</td><td><code>152103</code> Zalantun</td></tr>
    <tr><td><code>152122</code></td><td>Arong Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150721</code> Arong Banner</td></tr>
    <tr><td><code>152123</code></td><td>Molidawa Daur Autonomous Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150722</code> Molidawa Daur Autonomous Banner</td></tr>
    <tr><td><code>152124</code></td><td>Xiguitu Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–1982</td><td><code>152104</code> Yakeshi</td></tr>
    <tr><td><code>152125</code></td><td>E'ergunayou Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–1993</td><td><code>152106</code> Ergun</td></tr>
    <tr><td><code>152126</code></td><td>E'ergunazuo Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–1993</td><td><code>152105</code> Genhe</td></tr>
    <tr><td><code>152127</code></td><td>Elunchun Autonomous Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150723</code> Elunchun Autonomous Banner</td></tr>
    <tr><td><code>152128</code></td><td>Ewenki Autonomous Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150724</code> Ewenki Autonomous Banner</td></tr>
    <tr><td><code>152129</code></td><td>Xinba'erhuyou Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150727</code> Xinba'erhuyou Banner</td></tr>
    <tr><td><code>152130</code></td><td>Xinba'erhuzuo Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150726</code> Xinba'erhuzuo Banner</td></tr>
    <tr><td><code>152131</code></td><td>Chenba'erhu Banner</td><td>Retired</td><td>Inner Mongolia / Hulunbei'er League</td><td>1981–2000</td><td><code>150725</code> Chenba'erhu Banner</td></tr>
    <tr><td><code>152300</code></td><td>Zhelimu League</td><td>Retired</td><td>Inner Mongolia</td><td>1981–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>152301</code></td><td>Tongliao</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1981–1998</td><td><code>150502</code> Ke'erqin District</td></tr>
    <tr><td><code>152302</code></td><td>Holingol</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1985–1998</td><td><code>150581</code> Holingol</td></tr>
    <tr><td><code>152321</code></td><td>Tongliao County</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1981–1985</td><td><code>152301</code> Tongliao</td></tr>
    <tr><td><code>152322</code></td><td>Ke'erqinzuoyizhong Banner</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1981–1998</td><td><code>150521</code> Ke'erqinzuoyizhong Banner</td></tr>
    <tr><td><code>152323</code></td><td>Ke'erqinzuoyihou Banner</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1981–1998</td><td><code>150522</code> Ke'erqinzuoyihou Banner</td></tr>
    <tr><td><code>152324</code></td><td>Kailu County</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1981–1998</td><td><code>150523</code> Kailu County</td></tr>
    <tr><td><code>152325</code></td><td>Kulun Banner</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1981–1998</td><td><code>150524</code> Kulun Banner</td></tr>
    <tr><td><code>152326</code></td><td>Naiman Banner</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1981–1998</td><td><code>150525</code> Naiman Banner</td></tr>
    <tr><td><code>152327</code></td><td>Zhalute Banner</td><td>Retired</td><td>Inner Mongolia / Zhelimu League</td><td>1981–1998</td><td><code>152302</code> Holingol; <code>150526</code> Zhalute Banner</td></tr>
    <tr><td><code>152400</code></td><td>Zhaowuda League</td><td>Retired</td><td>Inner Mongolia</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>152401</code></td><td>Chifeng</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150402</code> Hongshan District; <code>150403</code> Yuanbaoshan District</td></tr>
    <tr><td><code>152421</code></td><td>Aluke'erqin Banner</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150421</code> Aluke'erqin Banner</td></tr>
    <tr><td><code>152422</code></td><td>Balinzuo Banner</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150422</code> Balinzuo Banner</td></tr>
    <tr><td><code>152423</code></td><td>Balinyou Banner</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150423</code> Balinyou Banner</td></tr>
    <tr><td><code>152424</code></td><td>Linxi County</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150424</code> Linxi County</td></tr>
    <tr><td><code>152425</code></td><td>Keshenketeng Banner</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150425</code> Keshenketeng Banner</td></tr>
    <tr><td><code>152426</code></td><td>Wengniute Banner</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150426</code> Wengniute Banner</td></tr>
    <tr><td><code>152427</code></td><td>Chifeng County</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150402</code> Hongshan District; <code>150403</code> Yuanbaoshan District; <code>150404</code> Songshan District</td></tr>
    <tr><td><code>152428</code></td><td>Kalaqin Banner</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150403</code> Yuanbaoshan District; <code>150428</code> Kalaqin Banner</td></tr>
    <tr><td><code>152429</code></td><td>Ningcheng County</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150429</code> Ningcheng County</td></tr>
    <tr><td><code>152430</code></td><td>Aohan Banner</td><td>Retired</td><td>Inner Mongolia / Zhaowuda League</td><td>1981–1982</td><td><code>150430</code> Aohan Banner</td></tr>
    <tr><td><code>152521</code></td><td>Abahana'er Banner</td><td>Retired</td><td>Inner Mongolia / Xilin Gol League</td><td>1981–1982</td><td><code>152502</code> Xilinhot</td></tr>
    <tr><td><code>152600</code></td><td>Wulanchabu League</td><td>Retired</td><td>Inner Mongolia</td><td>1981–2002</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>152601</code></td><td>Jining</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150902</code> Jining District</td></tr>
    <tr><td><code>152602</code></td><td>Fengzhen</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1990–2002</td><td><code>150981</code> Fengzhen</td></tr>
    <tr><td><code>152621</code></td><td>Wuchuan County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–1995</td><td><code>150125</code> Wuchuan County</td></tr>
    <tr><td><code>152622</code></td><td>Helinge'er County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–1994</td><td><code>150123</code> Helinge'er County</td></tr>
    <tr><td><code>152623</code></td><td>Qingshuihe County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–1994</td><td><code>150124</code> Qingshuihe County</td></tr>
    <tr><td><code>152624</code></td><td>Zhuozi County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150921</code> Zhuozi County</td></tr>
    <tr><td><code>152625</code></td><td>Huade County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150922</code> Huade County</td></tr>
    <tr><td><code>152626</code></td><td>Shangdou County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150923</code> Shangdou County</td></tr>
    <tr><td><code>152627</code></td><td>Xinghe County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150924</code> Xinghe County</td></tr>
    <tr><td><code>152628</code></td><td>Fengzhen County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–1989</td><td><code>152602</code> Fengzhen</td></tr>
    <tr><td><code>152629</code></td><td>Liangcheng County</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150925</code> Liangcheng County</td></tr>
    <tr><td><code>152630</code></td><td>Chaha'eryouyiqian Banner</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150926</code> Chaha'eryouyiqian Banner</td></tr>
    <tr><td><code>152631</code></td><td>Chaha'eryouyizhong Banner</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150927</code> Chaha'eryouyizhong Banner</td></tr>
    <tr><td><code>152632</code></td><td>Chaha'eryouyihou Banner</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150928</code> Chaha'eryouyihou Banner</td></tr>
    <tr><td><code>152633</code></td><td>Da'erhanmaoming'anlianhe Banner</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–1995</td><td><code>150223</code> Da'erhanmaoming'anlianhe Banner</td></tr>
    <tr><td><code>152634</code></td><td>Siziwang Banner</td><td>Retired</td><td>Inner Mongolia / Wulanchabu League</td><td>1981–2002</td><td><code>150929</code> Siziwang Banner</td></tr>
    <tr><td><code>152700</code></td><td>Yikezhao League</td><td>Retired</td><td>Inner Mongolia</td><td>1981–2000</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>152701</code></td><td>Dongsheng</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1983–2000</td><td><code>150602</code> Dongsheng District</td></tr>
    <tr><td><code>152721</code></td><td>Dongsheng County</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1981–1982</td><td><code>152701</code> Dongsheng</td></tr>
    <tr><td><code>152722</code></td><td>Dalate Banner</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1981–2000</td><td><code>150621</code> Dalate Banner</td></tr>
    <tr><td><code>152723</code></td><td>Zhunge'er Banner</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1981–2000</td><td><code>150622</code> Zhunge'er Banner</td></tr>
    <tr><td><code>152724</code></td><td>Etuokeqian Banner</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1981–2000</td><td><code>150623</code> Etuokeqian Banner</td></tr>
    <tr><td><code>152725</code></td><td>Etuoke Banner</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1981–2000</td><td><code>150624</code> Etuoke Banner</td></tr>
    <tr><td><code>152726</code></td><td>Hangjin Banner</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1981–2000</td><td><code>150625</code> Hangjin Banner</td></tr>
    <tr><td><code>152727</code></td><td>Wushen Banner</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1981–2000</td><td><code>150626</code> Wushen Banner</td></tr>
    <tr><td><code>152728</code></td><td>Yijinhuoluo Banner</td><td>Retired</td><td>Inner Mongolia / Yikezhao League</td><td>1981–2000</td><td><code>150627</code> Yijinhuoluo Banner</td></tr>
    <tr><td><code>152800</code></td><td>Bayannao'er League</td><td>Retired</td><td>Inner Mongolia</td><td>1981–2002</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>152801</code></td><td>Linhe</td><td>Retired</td><td>Inner Mongolia / Bayannao'er League</td><td>1984–2002</td><td><code>150802</code> Linhe District</td></tr>
    <tr><td><code>152821</code></td><td>Linhe County</td><td>Retired</td><td>Inner Mongolia / Bayannao'er League</td><td>1981–1983</td><td><code>152801</code> Linhe</td></tr>
    <tr><td><code>152822</code></td><td>Wuyuan County</td><td>Retired</td><td>Inner Mongolia / Bayannao'er League</td><td>1981–2002</td><td><code>150821</code> Wuyuan County</td></tr>
    <tr><td><code>152823</code></td><td>Dengkou County</td><td>Retired</td><td>Inner Mongolia / Bayannao'er League</td><td>1981–2002</td><td><code>150822</code> Dengkou County</td></tr>
    <tr><td><code>152824</code></td><td>Wulateqian Banner</td><td>Retired</td><td>Inner Mongolia / Bayannao'er League</td><td>1981–2002</td><td><code>150823</code> Wulateqian Banner</td></tr>
    <tr><td><code>152825</code></td><td>Wulatezhong Banner</td><td>Retired</td><td>Inner Mongolia / Bayannao'er League</td><td>1981–2002</td><td><code>150824</code> Wulatezhong Banner</td></tr>
    <tr><td><code>152826</code></td><td>Wulatehou Banner</td><td>Retired</td><td>Inner Mongolia / Bayannao'er League</td><td>1981–2002</td><td><code>150825</code> Wulatehou Banner</td></tr>
    <tr><td><code>152827</code></td><td>Hangjinhou Banner</td><td>Retired</td><td>Inner Mongolia / Bayannao'er League</td><td>1981–2002</td><td><code>150826</code> Hangjinhou Banner</td></tr>
    <tr><td><code>210112</code></td><td>Dongling District</td><td>Renamed</td><td>Liaoning / Shenyang</td><td>1983–2013</td><td>code unchanged; now Hunnan District</td></tr>
    <tr><td><code>210113</code></td><td>Xinchengzi District</td><td>Renamed</td><td>Liaoning / Shenyang</td><td>1983–2005</td><td>code unchanged; now Shenbei New Area</td></tr>
    <tr><td><code>210121</code></td><td>Xinmin County</td><td>Retired</td><td>Liaoning / Shenyang</td><td>1981–1992</td><td><code>210181</code> Xinmin</td></tr>
    <tr><td><code>210122</code></td><td>Liaozhong County</td><td>Retired</td><td>Liaoning / Shenyang</td><td>1981–2015</td><td><code>210115</code> Liaozhong District</td></tr>
    <tr><td><code>210219</code></td><td>Wafangdian</td><td>Retired</td><td>Liaoning / Dalian</td><td>1985</td><td><code>219001</code> Wafangdian</td></tr>
    <tr><td><code>210221</code></td><td>Jin County</td><td>Retired</td><td>Liaoning / Dalian</td><td>1981–1986</td><td><code>210211</code> Ganjingzi District; <code>210213</code> Jinzhou District</td></tr>
    <tr><td><code>210222</code></td><td>Xinjin County</td><td>Retired</td><td>Liaoning / Dalian</td><td>1981–1990</td><td><code>210282</code> Pulandian</td></tr>
    <tr><td><code>210223</code></td><td>Fu County</td><td>Retired</td><td>Liaoning / Dalian</td><td>1981–1984</td><td><code>210219</code> Wafangdian</td></tr>
    <tr><td><code>210225</code></td><td>Zhuanghe County</td><td>Retired</td><td>Liaoning / Dalian</td><td>1981–1991</td><td><code>210283</code> Zhuanghe</td></tr>
    <tr><td><code>210282</code></td><td>Pulandian</td><td>Retired</td><td>Liaoning / Dalian</td><td>1991–2014</td><td><code>210214</code> Pulandian District</td></tr>
    <tr><td><code>210311</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Liaoning / Anshan</td><td>1983</td><td>code unchanged; now Qianshan District</td></tr>
    <tr><td><code>210311</code></td><td>Jiubao District</td><td>Renamed</td><td>Liaoning / Anshan</td><td>1984–1995</td><td>code unchanged; now Qianshan District</td></tr>
    <tr><td><code>210319</code></td><td>Haicheng</td><td>Retired</td><td>Liaoning / Anshan</td><td>1985</td><td><code>219002</code> Haicheng</td></tr>
    <tr><td><code>210322</code></td><td>Haicheng County</td><td>Retired</td><td>Liaoning / Anshan</td><td>1981–1984</td><td><code>210319</code> Haicheng</td></tr>
    <tr><td><code>210403</code></td><td>Lutian District</td><td>Renamed</td><td>Liaoning / Fushun</td><td>1983–1998</td><td>code unchanged; now Dongzhou District</td></tr>
    <tr><td><code>210411</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Liaoning / Fushun</td><td>1983–1987</td><td>code unchanged; now Shuncheng District</td></tr>
    <tr><td><code>210422</code></td><td>Xinbin County</td><td>Renamed</td><td>Liaoning / Fushun</td><td>1981–1984</td><td>code unchanged; now Xinbin Manchu Autonomous County</td></tr>
    <tr><td><code>210423</code></td><td>Qingyuan County</td><td>Renamed</td><td>Liaoning / Fushun</td><td>1981–1988</td><td>code unchanged; now Qingyuan Manchu Autonomous County</td></tr>
    <tr><td><code>210511</code></td><td>Lixin District</td><td>Retired</td><td>Liaoning / Benxi</td><td>1983</td><td><code>210502</code> Pingshan District; <code>210503</code> Xihu District; <code>210504</code> Mingshan District; <code>210505</code> Nanfen District</td></tr>
    <tr><td><code>210521</code></td><td>Benxi County</td><td>Renamed</td><td>Liaoning / Benxi</td><td>1981–1988</td><td>code unchanged; now Benxi Manchu Autonomous County</td></tr>
    <tr><td><code>210522</code></td><td>Huanren County</td><td>Renamed</td><td>Liaoning / Benxi</td><td>1981–1988</td><td>code unchanged; now Huanren Manchu Autonomous County</td></tr>
    <tr><td><code>210621</code></td><td>Fengcheng County</td><td>Renamed</td><td>Liaoning / Dandong</td><td>1981–1984</td><td>code unchanged; now Fengcheng County</td></tr>
    <tr><td><code>210621</code></td><td>Fengcheng Manchu Autonomous County</td><td>Retired</td><td>Liaoning / Dandong</td><td>1985–1993</td><td><code>210682</code> Fengcheng</td></tr>
    <tr><td><code>210622</code></td><td>Xiuyan County</td><td>Renamed</td><td>Liaoning / Dandong</td><td>1981–1984</td><td>code unchanged; now Xiuyan County</td></tr>
    <tr><td><code>210622</code></td><td>Xiuyan Manchu Autonomous County</td><td>Retired</td><td>Liaoning / Dandong</td><td>1985–1991</td><td><code>210323</code> Xiuyan Manchu Autonomous County</td></tr>
    <tr><td><code>210623</code></td><td>Donggou County</td><td>Retired</td><td>Liaoning / Dandong</td><td>1981–1992</td><td><code>210604</code> Zhen'an District; <code>210681</code> Donggang</td></tr>
    <tr><td><code>210624</code></td><td>Kuandian County</td><td>Renamed</td><td>Liaoning / Dandong</td><td>1981–1988</td><td>code unchanged; now Kuandian Manchu Autonomous County</td></tr>
    <tr><td><code>210704</code></td><td>Nanpiao District</td><td>Retired</td><td>Liaoning / Jinzhou</td><td>1983–1988</td><td><code>211404</code> Nanpiao District</td></tr>
    <tr><td><code>210705</code></td><td>Huludao District</td><td>Retired</td><td>Liaoning / Jinzhou</td><td>1983–1988</td><td><code>211403</code> Longgang District</td></tr>
    <tr><td><code>210719</code></td><td>Jinxi</td><td>Retired</td><td>Liaoning / Jinzhou</td><td>1985</td><td><code>219003</code> Jinxi</td></tr>
    <tr><td><code>210721</code></td><td>Jinxi County</td><td>Retired</td><td>Liaoning / Jinzhou</td><td>1981–1984</td><td><code>210700</code> Jinzhou; <code>210719</code> Jinxi</td></tr>
    <tr><td><code>210722</code></td><td>Xingcheng County</td><td>Retired</td><td>Liaoning / Jinzhou</td><td>1981–1985</td><td><code>219004</code> Xingcheng</td></tr>
    <tr><td><code>210723</code></td><td>Suizhong County</td><td>Retired</td><td>Liaoning / Jinzhou</td><td>1981–1988</td><td><code>211421</code> Suizhong County</td></tr>
    <tr><td><code>210724</code></td><td>Jin County</td><td>Retired</td><td>Liaoning / Jinzhou</td><td>1981–1992</td><td><code>210711</code> Taihe District; <code>210781</code> Linghai</td></tr>
    <tr><td><code>210725</code></td><td>Beizhen County</td><td>Renamed</td><td>Liaoning / Jinzhou</td><td>1981–1988</td><td>code unchanged; now Beizhen County</td></tr>
    <tr><td><code>210725</code></td><td>Beizhen Manchu Autonomous County</td><td>Retired</td><td>Liaoning / Jinzhou</td><td>1989–1994</td><td><code>210782</code> Beizhen</td></tr>
    <tr><td><code>210782</code></td><td>Beining</td><td>Renamed</td><td>Liaoning / Jinzhou</td><td>1995–2005</td><td>code unchanged; now Beizhen</td></tr>
    <tr><td><code>210811</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Liaoning / Yingkou</td><td>1983</td><td>code unchanged; now Laobian District</td></tr>
    <tr><td><code>210812</code></td><td>Bayuquan District</td><td>Retired</td><td>Liaoning / Yingkou</td><td>1984–1985</td><td><code>210804</code> Bayuquan District</td></tr>
    <tr><td><code>210821</code></td><td>Yingkou County</td><td>Retired</td><td>Liaoning / Yingkou</td><td>1981–1991</td><td><code>210882</code> Dashiqiao</td></tr>
    <tr><td><code>210822</code></td><td>Panshan County</td><td>Retired</td><td>Liaoning / Yingkou</td><td>1981–1983</td><td><code>211102</code> Shuangtaizi District; <code>211103</code> Xinglongtai District; <code>211111</code> Jiaoqu District</td></tr>
    <tr><td><code>210823</code></td><td>Dawa County</td><td>Retired</td><td>Liaoning / Yingkou</td><td>1981–1983</td><td><code>211121</code> Dawa County</td></tr>
    <tr><td><code>210824</code></td><td>Gai County</td><td>Retired</td><td>Liaoning / Yingkou</td><td>1981–1991</td><td><code>210812</code> Bayuquan District; <code>210881</code> Gaizhou</td></tr>
    <tr><td><code>210911</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Liaoning / Fuxin</td><td>1983</td><td>code unchanged; now Xihe District</td></tr>
    <tr><td><code>211011</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Liaoning / Liaoyang</td><td>1983</td><td>code unchanged; now Taizihe District</td></tr>
    <tr><td><code>211022</code></td><td>Dengta County</td><td>Retired</td><td>Liaoning / Liaoyang</td><td>1981–1995</td><td><code>211081</code> Dengta</td></tr>
    <tr><td><code>211102</code></td><td>Panshan District</td><td>Renamed</td><td>Liaoning / Panjin</td><td>1984–1985</td><td>code unchanged; now Shuangtaizi District</td></tr>
    <tr><td><code>211111</code></td><td>Jiaoqu District</td><td>Retired</td><td>Liaoning / Panjin</td><td>1984–1985</td><td><code>211122</code> Panshan County</td></tr>
    <tr><td><code>211121</code></td><td>Dawa County</td><td>Retired</td><td>Liaoning / Panjin</td><td>1984–2015</td><td><code>211104</code> Dawa District</td></tr>
    <tr><td><code>211203</code></td><td>Tiefa District</td><td>Retired</td><td>Liaoning / Tieling</td><td>1984–1985</td><td><code>219005</code> Tiefa</td></tr>
    <tr><td><code>211222</code></td><td>Kaiyuan County</td><td>Retired</td><td>Liaoning / Tieling</td><td>1984–1987</td><td><code>219007</code> Kaiyuan</td></tr>
    <tr><td><code>211225</code></td><td>Kangping County</td><td>Retired</td><td>Liaoning / Tieling</td><td>1984–1991</td><td><code>210123</code> Kangping County</td></tr>
    <tr><td><code>211226</code></td><td>Faku County</td><td>Retired</td><td>Liaoning / Tieling</td><td>1984–1991</td><td><code>210124</code> Faku County</td></tr>
    <tr><td><code>211281</code></td><td>Tiefa</td><td>Renamed</td><td>Liaoning / Tieling</td><td>1990–2001</td><td>code unchanged; now Diaobingshan</td></tr>
    <tr><td><code>211319</code></td><td>Beipiao</td><td>Retired</td><td>Liaoning / Chaoyang</td><td>1985</td><td><code>219006</code> Beipiao</td></tr>
    <tr><td><code>211323</code></td><td>Lingyuan County</td><td>Retired</td><td>Liaoning / Chaoyang</td><td>1984–1990</td><td><code>211382</code> Lingyuan</td></tr>
    <tr><td><code>211325</code></td><td>Jianchang County</td><td>Retired</td><td>Liaoning / Chaoyang</td><td>1984–1988</td><td><code>211422</code> Jianchang County</td></tr>
    <tr><td><code>211326</code></td><td>Beipiao County</td><td>Retired</td><td>Liaoning / Chaoyang</td><td>1984</td><td><code>211319</code> Beipiao</td></tr>
    <tr><td><code>211400</code></td><td>Jinxi</td><td>Renamed</td><td>Liaoning</td><td>1989–1993</td><td>code unchanged; now Huludao</td></tr>
    <tr><td><code>211402</code></td><td>Lianshan District</td><td>Renamed</td><td>Liaoning / Jinxi</td><td>1989–1993</td><td>code unchanged; now Lianshan District</td></tr>
    <tr><td><code>211403</code></td><td>Huludao District</td><td>Renamed</td><td>Liaoning / Jinxi</td><td>1989–1993</td><td>code unchanged; now Longgang District</td></tr>
    <tr><td><code>211404</code></td><td>Nanpiao District</td><td>Renamed</td><td>Liaoning / Jinxi</td><td>1989–1993</td><td>code unchanged; now Nanpiao District</td></tr>
    <tr><td><code>211421</code></td><td>Suizhong County</td><td>Renamed</td><td>Liaoning / Jinxi</td><td>1989–1993</td><td>code unchanged; now Suizhong County</td></tr>
    <tr><td><code>211422</code></td><td>Jianchang County</td><td>Renamed</td><td>Liaoning / Jinxi</td><td>1989–1993</td><td>code unchanged; now Jianchang County</td></tr>
    <tr><td><code>211481</code></td><td>Xingcheng</td><td>Renamed</td><td>Liaoning / Jinxi</td><td>1990–1993</td><td>code unchanged; now Xingcheng</td></tr>
    <tr><td><code>212100</code></td><td>Tieling Prefecture</td><td>Retired</td><td>Liaoning</td><td>1981–1983</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>212101</code></td><td>Tieling</td><td>Retired</td><td>Liaoning / Tieling Prefecture</td><td>1981–1983</td><td><code>211202</code> Yinzhou District</td></tr>
    <tr><td><code>212102</code></td><td>Tiefa</td><td>Retired</td><td>Liaoning / Tieling Prefecture</td><td>1981–1983</td><td><code>211203</code> Tiefa District</td></tr>
    <tr><td><code>212121</code></td><td>Tieling County</td><td>Retired</td><td>Liaoning / Tieling Prefecture</td><td>1981–1983</td><td><code>211221</code> Tieling County</td></tr>
    <tr><td><code>212122</code></td><td>Kaiyuan County</td><td>Retired</td><td>Liaoning / Tieling Prefecture</td><td>1981–1983</td><td><code>211204</code> Qinghe District; <code>211222</code> Kaiyuan County</td></tr>
    <tr><td><code>212123</code></td><td>Xifeng County</td><td>Retired</td><td>Liaoning / Tieling Prefecture</td><td>1981–1983</td><td><code>211223</code> Xifeng County</td></tr>
    <tr><td><code>212124</code></td><td>Changtu County</td><td>Retired</td><td>Liaoning / Tieling Prefecture</td><td>1981–1983</td><td><code>211224</code> Changtu County</td></tr>
    <tr><td><code>212125</code></td><td>Kangping County</td><td>Retired</td><td>Liaoning / Tieling Prefecture</td><td>1981–1983</td><td><code>211225</code> Kangping County</td></tr>
    <tr><td><code>212126</code></td><td>Faku County</td><td>Retired</td><td>Liaoning / Tieling Prefecture</td><td>1981–1983</td><td><code>211203</code> Tiefa District; <code>211226</code> Faku County</td></tr>
    <tr><td><code>212200</code></td><td>Chaoyang Prefecture</td><td>Retired</td><td>Liaoning</td><td>1981–1983</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>212201</code></td><td>Chaoyang</td><td>Retired</td><td>Liaoning / Chaoyang Prefecture</td><td>1981–1983</td><td><code>211302</code> Shuangta District; <code>211303</code> Longcheng District</td></tr>
    <tr><td><code>212221</code></td><td>Chaoyang County</td><td>Retired</td><td>Liaoning / Chaoyang Prefecture</td><td>1981–1983</td><td><code>211303</code> Longcheng District; <code>211321</code> Chaoyang County</td></tr>
    <tr><td><code>212222</code></td><td>Jianping County</td><td>Retired</td><td>Liaoning / Chaoyang Prefecture</td><td>1981–1983</td><td><code>211322</code> Jianping County</td></tr>
    <tr><td><code>212223</code></td><td>Lingyuan County</td><td>Retired</td><td>Liaoning / Chaoyang Prefecture</td><td>1981–1983</td><td><code>211323</code> Lingyuan County</td></tr>
    <tr><td><code>212224</code></td><td>Kalaqinzuoyi Mongol Autonomous County</td><td>Retired</td><td>Liaoning / Chaoyang Prefecture</td><td>1981–1983</td><td><code>211324</code> Kalaqinzuoyi Mongol Autonomous County</td></tr>
    <tr><td><code>212225</code></td><td>Jianchang County</td><td>Retired</td><td>Liaoning / Chaoyang Prefecture</td><td>1981–1983</td><td><code>211325</code> Jianchang County</td></tr>
    <tr><td><code>212226</code></td><td>Beipiao County</td><td>Retired</td><td>Liaoning / Chaoyang Prefecture</td><td>1981–1983</td><td><code>211326</code> Beipiao County</td></tr>
    <tr><td><code>219001</code></td><td>Wafangdian</td><td>Retired</td><td>Liaoning</td><td>1986–1989</td><td><code>210281</code> Wafangdian</td></tr>
    <tr><td><code>219002</code></td><td>Haicheng</td><td>Retired</td><td>Liaoning</td><td>1986–1989</td><td><code>210381</code> Haicheng</td></tr>
    <tr><td><code>219003</code></td><td>Jinxi</td><td>Retired</td><td>Liaoning</td><td>1986–1988</td><td><code>211402</code> Lianshan District; <code>211403</code> Longgang District; <code>211404</code> Nanpiao District</td></tr>
    <tr><td><code>219004</code></td><td>Xingcheng</td><td>Retired</td><td>Liaoning</td><td>1986–1989</td><td><code>211481</code> Xingcheng</td></tr>
    <tr><td><code>219005</code></td><td>Tiefa</td><td>Retired</td><td>Liaoning</td><td>1986–1989</td><td><code>211281</code> Diaobingshan</td></tr>
    <tr><td><code>219006</code></td><td>Beipiao</td><td>Retired</td><td>Liaoning</td><td>1986–1989</td><td><code>211381</code> Beipiao</td></tr>
    <tr><td><code>219007</code></td><td>Kaiyuan</td><td>Retired</td><td>Liaoning</td><td>1988–1989</td><td><code>211282</code> Kaiyuan</td></tr>
    <tr><td><code>220105</code></td><td>Erdaohezi District</td><td>Renamed</td><td>Jilin / Changchun</td><td>1983–1994</td><td>code unchanged; now Erdao District</td></tr>
    <tr><td><code>220111</code></td><td>Jiaoqu District</td><td>Retired</td><td>Jilin / Changchun</td><td>1983–1994</td><td><code>220102</code> Nanguan District; <code>220103</code> Kuancheng District; <code>220104</code> Chaoyang District; <code>220105</code> Erdao District; <code>220106</code> Lvyuan District</td></tr>
    <tr><td><code>220121</code></td><td>Yushu County</td><td>Renamed</td><td>Jilin / Changchun</td><td>1981</td><td>code unchanged; now Yushu County</td></tr>
    <tr><td><code>220121</code></td><td>Yushu County</td><td>Retired</td><td>Jilin / Changchun</td><td>1983–1989</td><td><code>220182</code> Yushu</td></tr>
    <tr><td><code>220122</code></td><td>Nong'an County</td><td>Renamed</td><td>Jilin / Changchun</td><td>1981</td><td>code unchanged; now Nong'an County</td></tr>
    <tr><td><code>220123</code></td><td>Jiutai County</td><td>Renamed</td><td>Jilin / Changchun</td><td>1981</td><td>code unchanged; now Jiutai County</td></tr>
    <tr><td><code>220123</code></td><td>Jiutai County</td><td>Retired</td><td>Jilin / Changchun</td><td>1983–1987</td><td><code>229005</code> Jiutai</td></tr>
    <tr><td><code>220124</code></td><td>Dehui County</td><td>Renamed</td><td>Jilin / Changchun</td><td>1981</td><td>code unchanged; now Dehui County</td></tr>
    <tr><td><code>220124</code></td><td>Dehui County</td><td>Retired</td><td>Jilin / Changchun</td><td>1983–1993</td><td><code>220183</code> Dehui</td></tr>
    <tr><td><code>220125</code></td><td>Shuangyang County</td><td>Renamed</td><td>Jilin / Changchun</td><td>1981</td><td>code unchanged; now Shuangyang County</td></tr>
    <tr><td><code>220125</code></td><td>Shuangyang County</td><td>Retired</td><td>Jilin / Changchun</td><td>1983–1994</td><td><code>220105</code> Erdao District; <code>220112</code> Shuangyang District</td></tr>
    <tr><td><code>220181</code></td><td>Jiutai</td><td>Retired</td><td>Jilin / Changchun</td><td>1990–2013</td><td><code>220105</code> Erdao District; <code>220113</code> Jiutai District</td></tr>
    <tr><td><code>220211</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Jilin / Jilin</td><td>1983–1991</td><td>code unchanged; now Fengman District</td></tr>
    <tr><td><code>220221</code></td><td>Yongji County</td><td>Renamed</td><td>Jilin / Jilin</td><td>1981</td><td>code unchanged; now Yongji County</td></tr>
    <tr><td><code>220222</code></td><td>Shulan County</td><td>Renamed</td><td>Jilin / Jilin</td><td>1981</td><td>code unchanged; now Shulan County</td></tr>
    <tr><td><code>220222</code></td><td>Shulan County</td><td>Retired</td><td>Jilin / Jilin</td><td>1983–1991</td><td><code>220283</code> Shulan</td></tr>
    <tr><td><code>220223</code></td><td>Panshi County</td><td>Renamed</td><td>Jilin / Jilin</td><td>1981</td><td>code unchanged; now Panshi County</td></tr>
    <tr><td><code>220223</code></td><td>Panshi County</td><td>Retired</td><td>Jilin / Jilin</td><td>1983–1994</td><td><code>220284</code> Panshi</td></tr>
    <tr><td><code>220224</code></td><td>Jiaohe County</td><td>Renamed</td><td>Jilin / Jilin</td><td>1981</td><td>code unchanged; now Jiaohe County</td></tr>
    <tr><td><code>220224</code></td><td>Jiaohe County</td><td>Retired</td><td>Jilin / Jilin</td><td>1983–1988</td><td><code>229006</code> Jiaohe</td></tr>
    <tr><td><code>220225</code></td><td>Huadian County</td><td>Renamed</td><td>Jilin / Jilin</td><td>1981</td><td>code unchanged; now Huadian County</td></tr>
    <tr><td><code>220225</code></td><td>Huadian County</td><td>Retired</td><td>Jilin / Jilin</td><td>1983–1987</td><td><code>229004</code> Huadian</td></tr>
    <tr><td><code>220319</code></td><td>Gongzhuling</td><td>Retired</td><td>Jilin / Siping</td><td>1985–1987</td><td><code>229001</code> Gongzhuling</td></tr>
    <tr><td><code>220321</code></td><td>Huaide County</td><td>Retired</td><td>Jilin / Siping</td><td>1983–1984</td><td><code>220319</code> Gongzhuling</td></tr>
    <tr><td><code>220323</code></td><td>Yitong County</td><td>Renamed</td><td>Jilin / Siping</td><td>1983–1987</td><td>code unchanged; now Yitong Manchu Autonomous County</td></tr>
    <tr><td><code>220324</code></td><td>Shuangliao County</td><td>Retired</td><td>Jilin / Siping</td><td>1983–1995</td><td><code>220382</code> Shuangliao</td></tr>
    <tr><td><code>220381</code></td><td>Gongzhuling</td><td>Retired</td><td>Jilin / Siping</td><td>1990–2019</td><td><code>220104</code> Chaoyang District; <code>220184</code> Gongzhuling</td></tr>
    <tr><td><code>220519</code></td><td>Meihekou</td><td>Retired</td><td>Jilin / Tonghua</td><td>1985–1987</td><td><code>229002</code> Meihekou</td></tr>
    <tr><td><code>220522</code></td><td>Ji'an County</td><td>Retired</td><td>Jilin / Tonghua</td><td>1985–1987</td><td><code>229003</code> Ji'an</td></tr>
    <tr><td><code>220600</code></td><td>Hunjiang</td><td>Renamed</td><td>Jilin</td><td>1985–1993</td><td>code unchanged; now Baishan</td></tr>
    <tr><td><code>220602</code></td><td>Badaojiang District</td><td>Renamed</td><td>Jilin / Hunjiang</td><td>1986–1993</td><td>code unchanged; now Hunjiang District</td></tr>
    <tr><td><code>220602</code></td><td>Badaojiang District</td><td>Renamed</td><td>Jilin / Baishan</td><td>1994–2009</td><td>code unchanged; now Hunjiang District</td></tr>
    <tr><td><code>220603</code></td><td>Sanchazi District</td><td>Renamed</td><td>Jilin / Hunjiang</td><td>1986–1993</td><td>code unchanged; now Sanchazi District</td></tr>
    <tr><td><code>220603</code></td><td>Sanchazi District</td><td>Retired</td><td>Jilin / Baishan</td><td>1994</td><td><code>220625</code> Jiangyuan County</td></tr>
    <tr><td><code>220604</code></td><td>Linjiang District</td><td>Retired</td><td>Jilin / Hunjiang</td><td>1986–1991</td><td><code>220624</code> Linjiang County</td></tr>
    <tr><td><code>220621</code></td><td>Fusong County</td><td>Renamed</td><td>Jilin / Hunjiang</td><td>1985–1993</td><td>code unchanged; now Fusong County</td></tr>
    <tr><td><code>220622</code></td><td>Jingyu County</td><td>Renamed</td><td>Jilin / Hunjiang</td><td>1985–1993</td><td>code unchanged; now Jingyu County</td></tr>
    <tr><td><code>220623</code></td><td>Changbai Korean Autonomous County</td><td>Renamed</td><td>Jilin / Hunjiang</td><td>1985–1993</td><td>code unchanged; now Changbai Korean Autonomous County</td></tr>
    <tr><td><code>220624</code></td><td>Linjiang County</td><td>Retired</td><td>Jilin / Hunjiang</td><td>1992</td><td><code>220681</code> Linjiang</td></tr>
    <tr><td><code>220625</code></td><td>Jiangyuan County</td><td>Retired</td><td>Jilin / Baishan</td><td>1995–2005</td><td><code>220605</code> Jiangyuan District</td></tr>
    <tr><td><code>220681</code></td><td>Linjiang</td><td>Renamed</td><td>Jilin / Hunjiang</td><td>1993</td><td>code unchanged; now Linjiang</td></tr>
    <tr><td><code>220702</code></td><td>Fuyu District</td><td>Renamed</td><td>Jilin / Songyuan</td><td>1992–1994</td><td>code unchanged; now Ningjiang District</td></tr>
    <tr><td><code>220724</code></td><td>Fuyu County</td><td>Retired</td><td>Jilin / Songyuan</td><td>1995–2012</td><td><code>220781</code> Fuyu</td></tr>
    <tr><td><code>222100</code></td><td>Siping Prefecture</td><td>Retired</td><td>Jilin</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>222101</code></td><td>Siping</td><td>Retired</td><td>Jilin / Siping Prefecture</td><td>1981–1982</td><td><code>220302</code> Tiexi District; <code>220303</code> Tiedong District</td></tr>
    <tr><td><code>222102</code></td><td>Liaoyuan</td><td>Retired</td><td>Jilin / Siping Prefecture</td><td>1981–1982</td><td><code>220402</code> Longshan District; <code>220403</code> Xi'an District; <code>220422</code> Dongliao County</td></tr>
    <tr><td><code>222121</code></td><td>Huaide County</td><td>Retired</td><td>Jilin / Siping Prefecture</td><td>1981–1982</td><td><code>220321</code> Huaide County</td></tr>
    <tr><td><code>222122</code></td><td>Lishu County</td><td>Retired</td><td>Jilin / Siping Prefecture</td><td>1981–1982</td><td><code>220322</code> Lishu County</td></tr>
    <tr><td><code>222123</code></td><td>Yitong County</td><td>Retired</td><td>Jilin / Siping Prefecture</td><td>1981–1982</td><td><code>220323</code> Yitong Manchu Autonomous County</td></tr>
    <tr><td><code>222124</code></td><td>Dongfeng County</td><td>Retired</td><td>Jilin / Siping Prefecture</td><td>1981–1982</td><td><code>220421</code> Dongfeng County</td></tr>
    <tr><td><code>222125</code></td><td>Shuangliao County</td><td>Retired</td><td>Jilin / Siping Prefecture</td><td>1981–1982</td><td><code>220324</code> Shuangliao County</td></tr>
    <tr><td><code>222200</code></td><td>Tonghua Prefecture</td><td>Retired</td><td>Jilin</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>222201</code></td><td>Tonghua</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220500</code> Tonghua</td></tr>
    <tr><td><code>222202</code></td><td>Hunjiang</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220600</code> Baishan</td></tr>
    <tr><td><code>222221</code></td><td>Hailong County</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220519</code> Meihekou</td></tr>
    <tr><td><code>222222</code></td><td>Tonghua County</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220521</code> Tonghua County</td></tr>
    <tr><td><code>222223</code></td><td>Liuhe County</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220524</code> Liuhe County</td></tr>
    <tr><td><code>222224</code></td><td>Huinan County</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220523</code> Huinan County</td></tr>
    <tr><td><code>222225</code></td><td>Ji'an County</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220522</code> Ji'an County</td></tr>
    <tr><td><code>222226</code></td><td>Fusong County</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220621</code> Fusong County</td></tr>
    <tr><td><code>222227</code></td><td>Jingyu County</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220622</code> Jingyu County</td></tr>
    <tr><td><code>222228</code></td><td>Changbai Korean Autonomous County</td><td>Retired</td><td>Jilin / Tonghua Prefecture</td><td>1981–1984</td><td><code>220623</code> Changbai Korean Autonomous County</td></tr>
    <tr><td><code>222300</code></td><td>Baicheng Prefecture</td><td>Retired</td><td>Jilin</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>222301</code></td><td>Baicheng</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1992</td><td><code>220802</code> Taobei District</td></tr>
    <tr><td><code>222302</code></td><td>Taonan</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1987–1992</td><td><code>220802</code> Taobei District; <code>220881</code> Taonan</td></tr>
    <tr><td><code>222303</code></td><td>Fuyu</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1987–1991</td><td><code>220702</code> Ningjiang District</td></tr>
    <tr><td><code>222304</code></td><td>Da'an</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1988–1992</td><td><code>220882</code> Da'an</td></tr>
    <tr><td><code>222321</code></td><td>Fuyu County</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1986</td><td><code>222303</code> Fuyu</td></tr>
    <tr><td><code>222322</code></td><td>Tao'an County</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1986</td><td><code>222302</code> Taonan</td></tr>
    <tr><td><code>222323</code></td><td>Zhangling County</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1991</td><td><code>220722</code> Zhangling County</td></tr>
    <tr><td><code>222324</code></td><td>Qianguo'erluosi Mongol Autonomous County</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1991</td><td><code>220702</code> Ningjiang District; <code>220721</code> Qianguo'erluosi Mongol Autonomous County</td></tr>
    <tr><td><code>222325</code></td><td>Da'an County</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1987</td><td><code>222304</code> Da'an</td></tr>
    <tr><td><code>222326</code></td><td>Zhenlai County</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1992</td><td><code>220821</code> Zhenlai County</td></tr>
    <tr><td><code>222327</code></td><td>Tongyu County</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1992</td><td><code>220822</code> Tongyu County</td></tr>
    <tr><td><code>222328</code></td><td>Qian'an County</td><td>Retired</td><td>Jilin / Baicheng Prefecture</td><td>1981–1991</td><td><code>220723</code> Qian'an County</td></tr>
    <tr><td><code>222421</code></td><td>Yanji County</td><td>Renamed</td><td>Jilin / Yanbian Korean Autonomous Prefecture</td><td>1981–1982</td><td>code unchanged; now Yanji County</td></tr>
    <tr><td><code>222421</code></td><td>Longjing County</td><td>Retired</td><td>Jilin / Yanbian Korean Autonomous Prefecture</td><td>1983–1987</td><td><code>222405</code> Longjing</td></tr>
    <tr><td><code>222422</code></td><td>Dunhua County</td><td>Retired</td><td>Jilin / Yanbian Korean Autonomous Prefecture</td><td>1981–1984</td><td><code>222403</code> Dunhua</td></tr>
    <tr><td><code>222423</code></td><td>Helong County</td><td>Retired</td><td>Jilin / Yanbian Korean Autonomous Prefecture</td><td>1981–1992</td><td><code>222406</code> Helong</td></tr>
    <tr><td><code>222425</code></td><td>Huichun County</td><td>Retired</td><td>Jilin / Yanbian Korean Autonomous Prefecture</td><td>1981–1987</td><td><code>222404</code> Huichun</td></tr>
    <tr><td><code>222500</code></td><td>Dehui Prefecture</td><td>Retired</td><td>Jilin</td><td>1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>222521</code></td><td>Yushu County</td><td>Retired</td><td>Jilin / Dehui Prefecture</td><td>1982</td><td><code>220121</code> Yushu County</td></tr>
    <tr><td><code>222522</code></td><td>Nong'an County</td><td>Retired</td><td>Jilin / Dehui Prefecture</td><td>1982</td><td><code>220122</code> Nong'an County</td></tr>
    <tr><td><code>222523</code></td><td>Jiutai County</td><td>Retired</td><td>Jilin / Dehui Prefecture</td><td>1982</td><td><code>220123</code> Jiutai County</td></tr>
    <tr><td><code>222524</code></td><td>Dehui County</td><td>Retired</td><td>Jilin / Dehui Prefecture</td><td>1982</td><td><code>220124</code> Dehui County</td></tr>
    <tr><td><code>222525</code></td><td>Shuangyang County</td><td>Retired</td><td>Jilin / Dehui Prefecture</td><td>1982</td><td><code>220125</code> Shuangyang County</td></tr>
    <tr><td><code>222600</code></td><td>Yongji Prefecture</td><td>Retired</td><td>Jilin</td><td>1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>222621</code></td><td>Yongji County</td><td>Retired</td><td>Jilin / Yongji Prefecture</td><td>1982</td><td><code>220221</code> Yongji County</td></tr>
    <tr><td><code>222622</code></td><td>Shulan County</td><td>Retired</td><td>Jilin / Yongji Prefecture</td><td>1982</td><td><code>220222</code> Shulan County</td></tr>
    <tr><td><code>222623</code></td><td>Panshi County</td><td>Retired</td><td>Jilin / Yongji Prefecture</td><td>1982</td><td><code>220223</code> Panshi County</td></tr>
    <tr><td><code>222624</code></td><td>Jiaohe County</td><td>Retired</td><td>Jilin / Yongji Prefecture</td><td>1982</td><td><code>220224</code> Jiaohe County</td></tr>
    <tr><td><code>222625</code></td><td>Huadian County</td><td>Retired</td><td>Jilin / Yongji Prefecture</td><td>1982</td><td><code>220225</code> Huadian County</td></tr>
    <tr><td><code>229001</code></td><td>Gongzhuling</td><td>Retired</td><td>Jilin</td><td>1988–1989</td><td><code>220381</code> Gongzhuling</td></tr>
    <tr><td><code>229002</code></td><td>Meihekou</td><td>Retired</td><td>Jilin</td><td>1988–1989</td><td><code>220581</code> Meihekou</td></tr>
    <tr><td><code>229003</code></td><td>Ji'an</td><td>Retired</td><td>Jilin</td><td>1988–1989</td><td><code>220582</code> Ji'an</td></tr>
    <tr><td><code>229004</code></td><td>Huadian</td><td>Retired</td><td>Jilin</td><td>1988–1989</td><td><code>220282</code> Huadian</td></tr>
    <tr><td><code>229005</code></td><td>Jiutai</td><td>Retired</td><td>Jilin</td><td>1988–1989</td><td><code>220181</code> Jiutai</td></tr>
    <tr><td><code>229006</code></td><td>Jiaohe</td><td>Retired</td><td>Jilin</td><td>1989</td><td><code>220281</code> Jiaohe</td></tr>
    <tr><td><code>230105</code></td><td>Taiping District</td><td>Retired</td><td>Heilongjiang / Harbin</td><td>1983–2003</td><td><code>230104</code> Daowai District</td></tr>
    <tr><td><code>230106</code></td><td>Xiangfang District</td><td>Retired</td><td>Heilongjiang / Harbin</td><td>1983–2003</td><td><code>230110</code> Xiangfang District</td></tr>
    <tr><td><code>230107</code></td><td>Dongli District</td><td>Retired</td><td>Heilongjiang / Harbin</td><td>1983–2005</td><td><code>230110</code> Xiangfang District</td></tr>
    <tr><td><code>230121</code></td><td>Hulan County</td><td>Retired</td><td>Heilongjiang / Harbin</td><td>1983–2003</td><td><code>230109</code> Songbei District; <code>230111</code> Hulan District</td></tr>
    <tr><td><code>230122</code></td><td>Acheng County</td><td>Retired</td><td>Heilongjiang / Harbin</td><td>1983–1986</td><td><code>239002</code> Acheng</td></tr>
    <tr><td><code>230181</code></td><td>Acheng</td><td>Retired</td><td>Heilongjiang / Harbin</td><td>1990–2005</td><td><code>230104</code> Daowai District; <code>230112</code> Acheng District</td></tr>
    <tr><td><code>230182</code></td><td>Shuangcheng</td><td>Retired</td><td>Heilongjiang / Harbin</td><td>1996–2013</td><td><code>230113</code> Shuangcheng District</td></tr>
    <tr><td><code>230207</code></td><td>Hua'an District</td><td>Renamed</td><td>Heilongjiang / Qiqiha'er</td><td>1983</td><td>code unchanged; now Nianzishan District</td></tr>
    <tr><td><code>230208</code></td><td>Meilisi District</td><td>Renamed</td><td>Heilongjiang / Qiqiha'er</td><td>1983–1987</td><td>code unchanged; now Meilisidawo'erzu District</td></tr>
    <tr><td><code>230222</code></td><td>Nehe County</td><td>Retired</td><td>Heilongjiang / Qiqiha'er</td><td>1984–1991</td><td><code>230281</code> Nehe</td></tr>
    <tr><td><code>230226</code></td><td>Du'erbote Mongol Autonomous County</td><td>Retired</td><td>Heilongjiang / Qiqiha'er</td><td>1984–1991</td><td><code>230624</code> Du'erbote Mongol Autonomous County</td></tr>
    <tr><td><code>230228</code></td><td>Lindian County</td><td>Retired</td><td>Heilongjiang / Qiqiha'er</td><td>1984–1991</td><td><code>230623</code> Lindian County</td></tr>
    <tr><td><code>230322</code></td><td>Hulin County</td><td>Retired</td><td>Heilongjiang / Jixi</td><td>1993–1995</td><td><code>230381</code> Hulin</td></tr>
    <tr><td><code>230504</code></td><td>Lingxi District</td><td>Retired</td><td>Heilongjiang / Shuangyashan</td><td>1983–1986</td><td><code>230503</code> Lingdong District</td></tr>
    <tr><td><code>230702</code></td><td>Yichun District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230717</code> Yimei District</td></tr>
    <tr><td><code>230703</code></td><td>Nancha District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230726</code> Nancha County</td></tr>
    <tr><td><code>230704</code></td><td>Youhao District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230719</code> Youhao District</td></tr>
    <tr><td><code>230705</code></td><td>Xi Forestry District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230751</code> Jin Forestry District</td></tr>
    <tr><td><code>230706</code></td><td>Cuiluan District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230718</code> Wucui District</td></tr>
    <tr><td><code>230707</code></td><td>Xinqing District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230724</code> Fenglin County</td></tr>
    <tr><td><code>230708</code></td><td>Meixi District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230717</code> Yimei District</td></tr>
    <tr><td><code>230709</code></td><td>Dafeng District</td><td>Renamed</td><td>Heilongjiang / Yichun</td><td>1983</td><td>code unchanged; now Dafeng District</td></tr>
    <tr><td><code>230709</code></td><td>Jinshantun District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1984–2018</td><td><code>230751</code> Jin Forestry District</td></tr>
    <tr><td><code>230710</code></td><td>Wuying District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230724</code> Fenglin County</td></tr>
    <tr><td><code>230711</code></td><td>Wuminhe District</td><td>Renamed</td><td>Heilongjiang / Yichun</td><td>1983</td><td>code unchanged; now Wuminhe District</td></tr>
    <tr><td><code>230711</code></td><td>Wumahe District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1984–2018</td><td><code>230717</code> Yimei District; <code>230718</code> Wucui District</td></tr>
    <tr><td><code>230712</code></td><td>Dongfeng District</td><td>Renamed</td><td>Heilongjiang / Yichun</td><td>1983</td><td>code unchanged; now Dongfeng District</td></tr>
    <tr><td><code>230712</code></td><td>Tangwanghe District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1984–2018</td><td><code>230723</code> Tangwang County</td></tr>
    <tr><td><code>230713</code></td><td>Dailing District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230725</code> Daqingshan County</td></tr>
    <tr><td><code>230714</code></td><td>Wuyiling District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230723</code> Tangwang County</td></tr>
    <tr><td><code>230715</code></td><td>Hongxing District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230724</code> Fenglin County</td></tr>
    <tr><td><code>230716</code></td><td>Shangganling District</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1983–2018</td><td><code>230719</code> Youhao District</td></tr>
    <tr><td><code>230721</code></td><td>Tieli County</td><td>Retired</td><td>Heilongjiang / Yichun</td><td>1981–1987</td><td><code>239005</code> Tieli</td></tr>
    <tr><td><code>230802</code></td><td>Yonghong District</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1983–2005</td><td><code>230811</code> Jiaoqu District</td></tr>
    <tr><td><code>230821</code></td><td>Fujin County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1987</td><td><code>239004</code> Fujin</td></tr>
    <tr><td><code>230823</code></td><td>Yilan County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1990</td><td><code>230123</code> Yilan County</td></tr>
    <tr><td><code>230825</code></td><td>Jixian County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1986</td><td><code>230521</code> Jixian County</td></tr>
    <tr><td><code>230827</code></td><td>Baoqing County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1990</td><td><code>230523</code> Baoqing County</td></tr>
    <tr><td><code>230829</code></td><td>Suibin County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1986</td><td><code>230422</code> Suibin County</td></tr>
    <tr><td><code>230830</code></td><td>Luobei County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1986</td><td><code>230421</code> Luobei County</td></tr>
    <tr><td><code>230831</code></td><td>Tongjiang County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1986</td><td><code>239003</code> Tongjiang</td></tr>
    <tr><td><code>230832</code></td><td>Raohe County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1992</td><td><code>230524</code> Raohe County</td></tr>
    <tr><td><code>230833</code></td><td>Fuyuan County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–2015</td><td><code>230883</code> Fuyuan</td></tr>
    <tr><td><code>230834</code></td><td>Youyi County</td><td>Retired</td><td>Heilongjiang / Jiamusi</td><td>1984–1990</td><td><code>230522</code> Youyi County</td></tr>
    <tr><td><code>231011</code></td><td>Jiaoqu District</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1983–1996</td><td><code>231002</code> Dong'an District; <code>231003</code> Yangming District; <code>231004</code> Aimin District; <code>231005</code> Xi'an District</td></tr>
    <tr><td><code>231019</code></td><td>Jingpohu</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1986</td><td><code>231021</code> Ning'an County</td></tr>
    <tr><td><code>231020</code></td><td>Suifenhe</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1983–1985</td><td><code>239001</code> Suifenhe</td></tr>
    <tr><td><code>231021</code></td><td>Ning'an County</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1983–1992</td><td><code>231019</code> Jingpohu; <code>231084</code> Ning'an</td></tr>
    <tr><td><code>231022</code></td><td>Hailin County</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1983–1991</td><td><code>231083</code> Hailin</td></tr>
    <tr><td><code>231023</code></td><td>Muleng County</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1983–1994</td><td><code>231085</code> Muleng</td></tr>
    <tr><td><code>231024</code></td><td>Dongning County</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1983–2014</td><td><code>231086</code> Dongning</td></tr>
    <tr><td><code>231026</code></td><td>Mishan County</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1983–1987</td><td><code>239006</code> Mishan</td></tr>
    <tr><td><code>231027</code></td><td>Hulin County</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1983–1992</td><td><code>230322</code> Hulin County</td></tr>
    <tr><td><code>231082</code></td><td>Mishan</td><td>Retired</td><td>Heilongjiang / Mudanjiang</td><td>1990–1991</td><td><code>230382</code> Mishan</td></tr>
    <tr><td><code>231121</code></td><td>Nenjiang County</td><td>Retired</td><td>Heilongjiang / Heihe</td><td>1993–2018</td><td><code>231183</code> Nenjiang</td></tr>
    <tr><td><code>231122</code></td><td>Dedou County</td><td>Retired</td><td>Heilongjiang / Heihe</td><td>1993–1995</td><td><code>231182</code> Wudalianchi</td></tr>
    <tr><td><code>232100</code></td><td>Songhuajiang Prefecture</td><td>Retired</td><td>Heilongjiang</td><td>1981–1995</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>232101</code></td><td>Shuangcheng</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1988–1995</td><td><code>230182</code> Shuangcheng</td></tr>
    <tr><td><code>232102</code></td><td>Shangzhi</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1988–1995</td><td><code>230183</code> Shangzhi</td></tr>
    <tr><td><code>232103</code></td><td>Wuchang</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1993–1995</td><td><code>230184</code> Wuchang</td></tr>
    <tr><td><code>232121</code></td><td>Acheng County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1982</td><td><code>230122</code> Acheng County</td></tr>
    <tr><td><code>232122</code></td><td>Bin County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1990</td><td><code>230125</code> Bin County</td></tr>
    <tr><td><code>232123</code></td><td>Hulan County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1982</td><td><code>230121</code> Hulan County</td></tr>
    <tr><td><code>232124</code></td><td>Shuangcheng County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1987</td><td><code>232101</code> Shuangcheng</td></tr>
    <tr><td><code>232125</code></td><td>Wuchang County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1992</td><td><code>232103</code> Wuchang</td></tr>
    <tr><td><code>232126</code></td><td>Bayan County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1995</td><td><code>230126</code> Bayan County</td></tr>
    <tr><td><code>232127</code></td><td>Mulan County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1995</td><td><code>230127</code> Mulan County</td></tr>
    <tr><td><code>232128</code></td><td>Tonghe County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1995</td><td><code>230128</code> Tonghe County</td></tr>
    <tr><td><code>232129</code></td><td>Shangzhi County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1987</td><td><code>232102</code> Shangzhi</td></tr>
    <tr><td><code>232130</code></td><td>Fangzheng County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1990</td><td><code>230124</code> Fangzheng County</td></tr>
    <tr><td><code>232131</code></td><td>Yanshou County</td><td>Retired</td><td>Heilongjiang / Songhuajiang Prefecture</td><td>1981–1995</td><td><code>230129</code> Yanshou County</td></tr>
    <tr><td><code>232200</code></td><td>Nenjiang Prefecture</td><td>Retired</td><td>Heilongjiang</td><td>1981–1983</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>232221</code></td><td>Longjiang County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230221</code> Longjiang County</td></tr>
    <tr><td><code>232222</code></td><td>Nehe County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230222</code> Nehe County</td></tr>
    <tr><td><code>232223</code></td><td>Yi'an County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230223</code> Yi'an County</td></tr>
    <tr><td><code>232224</code></td><td>Tailai County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230224</code> Tailai County</td></tr>
    <tr><td><code>232225</code></td><td>Gannan County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230225</code> Gannan County</td></tr>
    <tr><td><code>232226</code></td><td>Du'erbote Mongol Autonomous County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230226</code> Du'erbote Mongol Autonomous County</td></tr>
    <tr><td><code>232227</code></td><td>Fuyu County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230227</code> Fuyu County</td></tr>
    <tr><td><code>232228</code></td><td>Lindian County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230228</code> Lindian County</td></tr>
    <tr><td><code>232229</code></td><td>Keshan County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230229</code> Keshan County</td></tr>
    <tr><td><code>232230</code></td><td>Kedong County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230230</code> Kedong County</td></tr>
    <tr><td><code>232231</code></td><td>Baiquan County</td><td>Retired</td><td>Heilongjiang / Nenjiang Prefecture</td><td>1981–1983</td><td><code>230231</code> Baiquan County</td></tr>
    <tr><td><code>232300</code></td><td>Suihua Prefecture</td><td>Retired</td><td>Heilongjiang</td><td>1981–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>232301</code></td><td>Suihua</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1982–1998</td><td><code>231202</code> Bei Forestry District</td></tr>
    <tr><td><code>232302</code></td><td>Anda</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1984–1998</td><td><code>231281</code> Anda</td></tr>
    <tr><td><code>232303</code></td><td>Zhaodong</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1986–1998</td><td><code>231282</code> Zhaodong</td></tr>
    <tr><td><code>232304</code></td><td>Hailun</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1989–1998</td><td><code>231283</code> Hailun</td></tr>
    <tr><td><code>232321</code></td><td>Hailun County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1988</td><td><code>232304</code> Hailun</td></tr>
    <tr><td><code>232322</code></td><td>Zhaodong County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1985</td><td><code>232303</code> Zhaodong</td></tr>
    <tr><td><code>232323</code></td><td>Suihua County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981</td><td><code>232301</code> Suihua</td></tr>
    <tr><td><code>232324</code></td><td>Wangkui County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1998</td><td><code>231221</code> Wangkui County</td></tr>
    <tr><td><code>232325</code></td><td>Lanxi County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1998</td><td><code>231222</code> Lanxi County</td></tr>
    <tr><td><code>232326</code></td><td>Qinggang County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1998</td><td><code>231223</code> Qinggang County</td></tr>
    <tr><td><code>232327</code></td><td>Anda County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1983</td><td><code>232302</code> Anda</td></tr>
    <tr><td><code>232328</code></td><td>Zhaoyuan County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1991</td><td><code>230622</code> Zhaoyuan County</td></tr>
    <tr><td><code>232329</code></td><td>Zhaozhou County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1991</td><td><code>230621</code> Zhaozhou County</td></tr>
    <tr><td><code>232330</code></td><td>Qing'an County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1998</td><td><code>231224</code> Qing'an County</td></tr>
    <tr><td><code>232331</code></td><td>Mingshui County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1998</td><td><code>231225</code> Mingshui County</td></tr>
    <tr><td><code>232332</code></td><td>Suileng County</td><td>Retired</td><td>Heilongjiang / Suihua Prefecture</td><td>1981–1998</td><td><code>231226</code> Suileng County</td></tr>
    <tr><td><code>232400</code></td><td>Hejiang Prefecture</td><td>Retired</td><td>Heilongjiang</td><td>1981–1983</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>232401</code></td><td>Jiamusi</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1982</td><td><code>230802</code> Yonghong District; <code>230803</code> Xiangyang District; <code>230804</code> Qianjin District; <code>230805</code> Dongfeng District; <code>230811</code> Jiaoqu District</td></tr>
    <tr><td><code>232402</code></td><td>Qitaihe</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1982</td><td><code>230900</code> Qitaihe</td></tr>
    <tr><td><code>232421</code></td><td>Fujin County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230821</code> Fujin County</td></tr>
    <tr><td><code>232422</code></td><td>Huanan County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>232401</code> Jiamusi; <code>230822</code> Huanan County</td></tr>
    <tr><td><code>232423</code></td><td>Yilan County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>232401</code> Jiamusi; <code>230823</code> Yilan County</td></tr>
    <tr><td><code>232424</code></td><td>Boli County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1982</td><td><code>230921</code> Boli County</td></tr>
    <tr><td><code>232425</code></td><td>Jixian County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230825</code> Jixian County; <code>230834</code> Youyi County</td></tr>
    <tr><td><code>232426</code></td><td>Huachuan County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>232401</code> Jiamusi; <code>230826</code> Huachuan County</td></tr>
    <tr><td><code>232427</code></td><td>Baoqing County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230900</code> Qitaihe; <code>230827</code> Baoqing County</td></tr>
    <tr><td><code>232428</code></td><td>Tangyuan County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230828</code> Tangyuan County</td></tr>
    <tr><td><code>232429</code></td><td>Suibin County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230829</code> Suibin County</td></tr>
    <tr><td><code>232430</code></td><td>Luobei County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230830</code> Luobei County</td></tr>
    <tr><td><code>232431</code></td><td>Tongjiang County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230831</code> Tongjiang County</td></tr>
    <tr><td><code>232432</code></td><td>Raohe County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230832</code> Raohe County</td></tr>
    <tr><td><code>232433</code></td><td>Fuyuan County</td><td>Retired</td><td>Heilongjiang / Hejiang Prefecture</td><td>1981–1983</td><td><code>230833</code> Fuyuan County</td></tr>
    <tr><td><code>232500</code></td><td>Mudanjiang Prefecture</td><td>Retired</td><td>Heilongjiang</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>232501</code></td><td>Mudanjiang</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231002</code> Dong'an District; <code>231003</code> Yangming District; <code>231004</code> Aimin District; <code>231005</code> Xi'an District; <code>231011</code> Jiaoqu District</td></tr>
    <tr><td><code>232502</code></td><td>Suifenhe</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231020</code> Suifenhe</td></tr>
    <tr><td><code>232521</code></td><td>Ning'an County</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231021</code> Ning'an County</td></tr>
    <tr><td><code>232522</code></td><td>Hailin County</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231022</code> Hailin County</td></tr>
    <tr><td><code>232523</code></td><td>Muleng County</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231023</code> Muleng County</td></tr>
    <tr><td><code>232524</code></td><td>Dongning County</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231024</code> Dongning County</td></tr>
    <tr><td><code>232525</code></td><td>Linkou County</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231025</code> Linkou County</td></tr>
    <tr><td><code>232526</code></td><td>Jidong County</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>230321</code> Jidong County</td></tr>
    <tr><td><code>232527</code></td><td>Mishan County</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231026</code> Mishan County</td></tr>
    <tr><td><code>232528</code></td><td>Hulin County</td><td>Retired</td><td>Heilongjiang / Mudanjiang Prefecture</td><td>1981–1982</td><td><code>231027</code> Hulin County</td></tr>
    <tr><td><code>232600</code></td><td>Heihe Prefecture</td><td>Retired</td><td>Heilongjiang</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>232601</code></td><td>Heihe</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1981–1992</td><td><code>231102</code> Aihui District</td></tr>
    <tr><td><code>232602</code></td><td>Bei'an</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1982–1992</td><td><code>231181</code> Bei'an</td></tr>
    <tr><td><code>232603</code></td><td>Wudalianchi</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1983–1992</td><td><code>231182</code> Wudalianchi</td></tr>
    <tr><td><code>232621</code></td><td>Bei'an County</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1981</td><td><code>232602</code> Bei'an; <code>232627</code> Tongbei County</td></tr>
    <tr><td><code>232622</code></td><td>Nenjiang County</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1981–1992</td><td><code>231121</code> Nenjiang County</td></tr>
    <tr><td><code>232623</code></td><td>Dedou County</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1981–1992</td><td><code>232603</code> Wudalianchi; <code>231122</code> Dedou County</td></tr>
    <tr><td><code>232624</code></td><td>Aihui County</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1981–1982</td><td><code>232601</code> Heihe</td></tr>
    <tr><td><code>232625</code></td><td>Xunke County</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1981–1992</td><td><code>231123</code> Xunke County</td></tr>
    <tr><td><code>232626</code></td><td>Sunwu County</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1981–1992</td><td><code>231124</code> Sunwu County</td></tr>
    <tr><td><code>232627</code></td><td>Tongbei County</td><td>Retired</td><td>Heilongjiang / Heihe Prefecture</td><td>1982</td><td><code>232602</code> Bei'an</td></tr>
    <tr><td><code>232723</code></td><td>Mohe County</td><td>Retired</td><td>Heilongjiang / Daxing'anling Prefecture</td><td>1981–2017</td><td><code>232701</code> Mohe</td></tr>
    <tr><td><code>239001</code></td><td>Suifenhe</td><td>Retired</td><td>Heilongjiang</td><td>1986–1989</td><td><code>231081</code> Suifenhe</td></tr>
    <tr><td><code>239002</code></td><td>Acheng</td><td>Retired</td><td>Heilongjiang</td><td>1987–1989</td><td><code>230181</code> Acheng</td></tr>
    <tr><td><code>239003</code></td><td>Tongjiang</td><td>Retired</td><td>Heilongjiang</td><td>1987–1989</td><td><code>230881</code> Tongjiang</td></tr>
    <tr><td><code>239004</code></td><td>Fujin</td><td>Retired</td><td>Heilongjiang</td><td>1988–1989</td><td><code>230882</code> Fujin</td></tr>
    <tr><td><code>239005</code></td><td>Tieli</td><td>Retired</td><td>Heilongjiang</td><td>1988–1989</td><td><code>230781</code> Tieli</td></tr>
    <tr><td><code>239006</code></td><td>Mishan</td><td>Retired</td><td>Heilongjiang</td><td>1988–1989</td><td><code>231082</code> Mishan</td></tr>
    <tr><td><code>310102</code></td><td>Nanshi District</td><td>Retired</td><td>Shanghai</td><td>1981–1999</td><td><code>310115</code> Pudong New Area; <code>310101</code> Huangpu District</td></tr>
    <tr><td><code>310103</code></td><td>Luwan District</td><td>Retired</td><td>Shanghai</td><td>1981–2010</td><td><code>310101</code> Huangpu District</td></tr>
    <tr><td><code>310108</code></td><td>Zhabei District</td><td>Retired</td><td>Shanghai</td><td>1981–2014</td><td><code>310106</code> Jing'an District</td></tr>
    <tr><td><code>310111</code></td><td>Wusong District</td><td>Retired</td><td>Shanghai</td><td>1981–1987</td><td><code>310113</code> Baoshan District</td></tr>
    <tr><td><code>310119</code></td><td>Nanhui District</td><td>Retired</td><td>Shanghai</td><td>2001–2008</td><td><code>310115</code> Pudong New Area</td></tr>
    <tr><td><code>310221</code></td><td>Shanghai County</td><td>Retired</td><td>Shanghai</td><td>1981–1991</td><td><code>310104</code> Xuhui District; <code>310105</code> Zhangning District; <code>310112</code> Minxing District; <code>310115</code> Pudong New Area</td></tr>
    <tr><td><code>310222</code></td><td>Jiading County</td><td>Retired</td><td>Shanghai</td><td>1981–1991</td><td><code>310107</code> Putuo District; <code>310114</code> Jiading District</td></tr>
    <tr><td><code>310223</code></td><td>Baoshan County</td><td>Retired</td><td>Shanghai</td><td>1981–1987</td><td><code>310109</code> Hongkou District; <code>310110</code> Yangpu District; <code>310113</code> Baoshan District</td></tr>
    <tr><td><code>310224</code></td><td>Chuansha County</td><td>Retired</td><td>Shanghai</td><td>1981–1991</td><td><code>310101</code> Huangpu District; <code>310115</code> Pudong New Area</td></tr>
    <tr><td><code>310225</code></td><td>Nanhui County</td><td>Retired</td><td>Shanghai</td><td>1981–2000</td><td><code>310119</code> Nanhui District</td></tr>
    <tr><td><code>310226</code></td><td>Fengxian County</td><td>Retired</td><td>Shanghai</td><td>1981–2000</td><td><code>310120</code> Fengxian District</td></tr>
    <tr><td><code>310227</code></td><td>Songjiang County</td><td>Retired</td><td>Shanghai</td><td>1981–1997</td><td><code>310117</code> Songjiang District</td></tr>
    <tr><td><code>310228</code></td><td>Jinshan County</td><td>Retired</td><td>Shanghai</td><td>1981–1996</td><td><code>310116</code> Jinshan District</td></tr>
    <tr><td><code>310229</code></td><td>Qingpu County</td><td>Retired</td><td>Shanghai</td><td>1981–1998</td><td><code>310118</code> Qingpu District</td></tr>
    <tr><td><code>310230</code></td><td>Chongming County</td><td>Retired</td><td>Shanghai</td><td>1981–2015</td><td><code>310151</code> Chongming District</td></tr>
    <tr><td><code>320103</code></td><td>Baixia District</td><td>Retired</td><td>Jiangsu / Nanjing</td><td>1983–2012</td><td><code>320104</code> Qinhuai District</td></tr>
    <tr><td><code>320107</code></td><td>Xiaguan District</td><td>Retired</td><td>Jiangsu / Nanjing</td><td>1983–2012</td><td><code>320106</code> Gulou District</td></tr>
    <tr><td><code>320112</code></td><td>Dachang District</td><td>Retired</td><td>Jiangsu / Nanjing</td><td>1983–2001</td><td><code>320116</code> Liuhe District</td></tr>
    <tr><td><code>320121</code></td><td>Jiangning County</td><td>Retired</td><td>Jiangsu / Nanjing</td><td>1981–1999</td><td><code>320115</code> Jiangning District</td></tr>
    <tr><td><code>320122</code></td><td>Jiangpu County</td><td>Retired</td><td>Jiangsu / Nanjing</td><td>1981–2001</td><td><code>320111</code> Pukou District</td></tr>
    <tr><td><code>320123</code></td><td>Liuhe County</td><td>Retired</td><td>Jiangsu / Nanjing</td><td>1981–2001</td><td><code>320116</code> Liuhe District</td></tr>
    <tr><td><code>320124</code></td><td>Lishui County</td><td>Retired</td><td>Jiangsu / Nanjing</td><td>1983–2012</td><td><code>320117</code> Lishui District</td></tr>
    <tr><td><code>320125</code></td><td>Gaochun County</td><td>Retired</td><td>Jiangsu / Nanjing</td><td>1983–2012</td><td><code>320118</code> Gaochun District</td></tr>
    <tr><td><code>320202</code></td><td>Chong'an District</td><td>Retired</td><td>Jiangsu / Wuxi</td><td>1983–2014</td><td><code>320213</code> Liangxi District</td></tr>
    <tr><td><code>320203</code></td><td>Nanzhang District</td><td>Retired</td><td>Jiangsu / Wuxi</td><td>1983–2014</td><td><code>320213</code> Liangxi District</td></tr>
    <tr><td><code>320204</code></td><td>Beitang District</td><td>Retired</td><td>Jiangsu / Wuxi</td><td>1983–2014</td><td><code>320213</code> Liangxi District</td></tr>
    <tr><td><code>320211</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Jiangsu / Wuxi</td><td>1983–1999</td><td>code unchanged; now Binhu District</td></tr>
    <tr><td><code>320212</code></td><td>Mashan District</td><td>Retired</td><td>Jiangsu / Wuxi</td><td>1987–1999</td><td><code>320211</code> Binhu District</td></tr>
    <tr><td><code>320221</code></td><td>Jiangyin County</td><td>Retired</td><td>Jiangsu / Wuxi</td><td>1983–1986</td><td><code>329005</code> Jiangyin</td></tr>
    <tr><td><code>320222</code></td><td>Wuxi County</td><td>Retired</td><td>Jiangsu / Wuxi</td><td>1983–1994</td><td><code>320283</code> Xishan</td></tr>
    <tr><td><code>320223</code></td><td>Yixing County</td><td>Retired</td><td>Jiangsu / Wuxi</td><td>1983–1987</td><td><code>329011</code> Yixing</td></tr>
    <tr><td><code>320283</code></td><td>Xishan</td><td>Retired</td><td>Jiangsu / Wuxi</td><td>1995–1999</td><td><code>320205</code> Xishan District; <code>320206</code> Huishan District; <code>320211</code> Binhu District</td></tr>
    <tr><td><code>320304</code></td><td>Kuangqu District</td><td>Renamed</td><td>Jiangsu / Xuzhou</td><td>1983–1994</td><td>code unchanged; now Kuangqu District</td></tr>
    <tr><td><code>320304</code></td><td>Jiuli District</td><td>Retired</td><td>Jiangsu / Xuzhou</td><td>1995–2009</td><td><code>320302</code> Gulou District; <code>320311</code> Quanshan District; <code>320312</code> Tongshan District</td></tr>
    <tr><td><code>320311</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Jiangsu / Xuzhou</td><td>1983–1992</td><td>code unchanged; now Quanshan District</td></tr>
    <tr><td><code>320323</code></td><td>Tongshan County</td><td>Retired</td><td>Jiangsu / Xuzhou</td><td>1983–2009</td><td><code>320302</code> Gulou District; <code>320312</code> Tongshan District</td></tr>
    <tr><td><code>320325</code></td><td>Pi County</td><td>Retired</td><td>Jiangsu / Xuzhou</td><td>1983–1991</td><td><code>320382</code> Pizhou</td></tr>
    <tr><td><code>320326</code></td><td>Xinyi County</td><td>Retired</td><td>Jiangsu / Xuzhou</td><td>1983–1989</td><td><code>320381</code> Xinyi</td></tr>
    <tr><td><code>320403</code></td><td>Guanghua District</td><td>Retired</td><td>Jiangsu / Changzhou</td><td>1983–1985</td><td><code>320402</code> Tianning District; <code>320404</code> Zhonglou District</td></tr>
    <tr><td><code>320405</code></td><td>Qishuyan District</td><td>Retired</td><td>Jiangsu / Changzhou</td><td>1983–2014</td><td><code>320412</code> Wujin District</td></tr>
    <tr><td><code>320411</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Jiangsu / Changzhou</td><td>1983–2001</td><td>code unchanged; now Xinbei District</td></tr>
    <tr><td><code>320421</code></td><td>Wujin County</td><td>Retired</td><td>Jiangsu / Changzhou</td><td>1983–1994</td><td><code>320483</code> Wujin</td></tr>
    <tr><td><code>320422</code></td><td>Jintan County</td><td>Retired</td><td>Jiangsu / Changzhou</td><td>1983–1992</td><td><code>320482</code> Jintan</td></tr>
    <tr><td><code>320423</code></td><td>Liyang County</td><td>Retired</td><td>Jiangsu / Changzhou</td><td>1983–1989</td><td><code>320481</code> Liyang</td></tr>
    <tr><td><code>320482</code></td><td>Jintan</td><td>Retired</td><td>Jiangsu / Changzhou</td><td>1993–2014</td><td><code>320413</code> Jintan District</td></tr>
    <tr><td><code>320483</code></td><td>Wujin</td><td>Retired</td><td>Jiangsu / Changzhou</td><td>1995–2001</td><td><code>320411</code> Xinbei District; <code>320412</code> Wujin District</td></tr>
    <tr><td><code>320502</code></td><td>Canglang District</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–2011</td><td><code>320508</code> Gusu District</td></tr>
    <tr><td><code>320503</code></td><td>Pingjiang District</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–2011</td><td><code>320508</code> Gusu District</td></tr>
    <tr><td><code>320504</code></td><td>Jinchang District</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–2011</td><td><code>320508</code> Gusu District</td></tr>
    <tr><td><code>320511</code></td><td>Jiaoqu District</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–1999</td><td><code>320505</code> Huqiu District</td></tr>
    <tr><td><code>320520</code></td><td>Changshu</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–1985</td><td><code>329003</code> Changshu</td></tr>
    <tr><td><code>320521</code></td><td>Shazhou County</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–1985</td><td><code>329004</code> Zhangjiagang</td></tr>
    <tr><td><code>320522</code></td><td>Taicang County</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–1992</td><td><code>320585</code> Taicang</td></tr>
    <tr><td><code>320523</code></td><td>Kunshan County</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–1988</td><td><code>329012</code> Kunshan</td></tr>
    <tr><td><code>320524</code></td><td>Wu County</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–1994</td><td><code>320586</code> Wuxian</td></tr>
    <tr><td><code>320525</code></td><td>Wujiang County</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1983–1991</td><td><code>320584</code> Wujiang</td></tr>
    <tr><td><code>320584</code></td><td>Wujiang</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1992–2011</td><td><code>320509</code> Wujiang District</td></tr>
    <tr><td><code>320586</code></td><td>Wuxian</td><td>Retired</td><td>Jiangsu / Suzhou</td><td>1995–1999</td><td><code>320506</code> Wuzhong District; <code>320507</code> Xiangcheng District</td></tr>
    <tr><td><code>320602</code></td><td>Chengqu District</td><td>Renamed</td><td>Jiangsu / Nantong</td><td>1983–1990</td><td>code unchanged; now Chengqu District</td></tr>
    <tr><td><code>320602</code></td><td>Chongchuan District</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1991–2019</td><td><code>320613</code> Chongchuan District</td></tr>
    <tr><td><code>320611</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Jiangsu / Nantong</td><td>1983–1990</td><td>code unchanged; now Jiaoqu District</td></tr>
    <tr><td><code>320611</code></td><td>Gangzha District</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1991–2019</td><td><code>320613</code> Chongchuan District</td></tr>
    <tr><td><code>320621</code></td><td>Hai'an County</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1983–2017</td><td><code>320685</code> Hai'an</td></tr>
    <tr><td><code>320622</code></td><td>Rugao County</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1983–1990</td><td><code>320682</code> Rugao</td></tr>
    <tr><td><code>320624</code></td><td>Nantong County</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1983–1992</td><td><code>320683</code> Tongzhou</td></tr>
    <tr><td><code>320625</code></td><td>Haimen County</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1983–1993</td><td><code>320684</code> Haimen</td></tr>
    <tr><td><code>320626</code></td><td>Qidong County</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1983–1988</td><td><code>329013</code> Qidong</td></tr>
    <tr><td><code>320683</code></td><td>Tongzhou</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1993–2008</td><td><code>320612</code> Tongzhou District</td></tr>
    <tr><td><code>320684</code></td><td>Haimen</td><td>Retired</td><td>Jiangsu / Nantong</td><td>1994–2019</td><td><code>320614</code> Haimen District</td></tr>
    <tr><td><code>320702</code></td><td>Xinhai District</td><td>Retired</td><td>Jiangsu / Lianyungang</td><td>1983–1985</td><td><code>320705</code> Xinpu District; <code>320706</code> Haizhou District</td></tr>
    <tr><td><code>320704</code></td><td>Yuntai District</td><td>Retired</td><td>Jiangsu / Lianyungang</td><td>1983–2000</td><td><code>320703</code> Lianyun District; <code>320705</code> Xinpu District</td></tr>
    <tr><td><code>320705</code></td><td>Xinpu District</td><td>Retired</td><td>Jiangsu / Lianyungang</td><td>1986–2013</td><td><code>320703</code> Lianyun District; <code>320706</code> Haizhou District</td></tr>
    <tr><td><code>320721</code></td><td>Ganyu County</td><td>Retired</td><td>Jiangsu / Lianyungang</td><td>1983–2013</td><td><code>320707</code> Ganyu District</td></tr>
    <tr><td><code>320800</code></td><td>Huaiyin</td><td>Renamed</td><td>Jiangsu</td><td>1983–1999</td><td>code unchanged; now Huai'an</td></tr>
    <tr><td><code>320802</code></td><td>Qinghe District</td><td>Renamed</td><td>Jiangsu / Huaiyin</td><td>1983–1999</td><td>code unchanged; now Qinghe District</td></tr>
    <tr><td><code>320802</code></td><td>Qinghe District</td><td>Retired</td><td>Jiangsu / Huai'an</td><td>2000–2015</td><td><code>320812</code> Qingjiangpu District</td></tr>
    <tr><td><code>320803</code></td><td>Chuzhou District</td><td>Renamed</td><td>Jiangsu / Huai'an</td><td>2000–2010</td><td>code unchanged; now Huai'an District</td></tr>
    <tr><td><code>320811</code></td><td>Qingpu District</td><td>Renamed</td><td>Jiangsu / Huaiyin</td><td>1983–1999</td><td>code unchanged; now Qingpu District</td></tr>
    <tr><td><code>320811</code></td><td>Qingpu District</td><td>Retired</td><td>Jiangsu / Huai'an</td><td>2000–2015</td><td><code>320812</code> Qingjiangpu District</td></tr>
    <tr><td><code>320821</code></td><td>Huaiyin County</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1983–1999</td><td><code>320804</code> Huaiyin District</td></tr>
    <tr><td><code>320822</code></td><td>Guannan County</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1983–1995</td><td><code>320724</code> Guannan County</td></tr>
    <tr><td><code>320823</code></td><td>Shuyang County</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1983–1995</td><td><code>321322</code> Shuyang County</td></tr>
    <tr><td><code>320824</code></td><td>Suqian County</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1983–1986</td><td><code>329006</code> Suqian</td></tr>
    <tr><td><code>320825</code></td><td>Siyang County</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1983–1995</td><td><code>321323</code> Siyang County</td></tr>
    <tr><td><code>320826</code></td><td>Lianshui County</td><td>Renamed</td><td>Jiangsu / Huaiyin</td><td>1983–1999</td><td>code unchanged; now Lianshui County</td></tr>
    <tr><td><code>320827</code></td><td>Sihong County</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1983–1995</td><td><code>321324</code> Sihong County</td></tr>
    <tr><td><code>320828</code></td><td>Huai'an County</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1983–1986</td><td><code>329010</code> Huai'an</td></tr>
    <tr><td><code>320829</code></td><td>Hongze County</td><td>Renamed</td><td>Jiangsu / Huaiyin</td><td>1983–1999</td><td>code unchanged; now Hongze County</td></tr>
    <tr><td><code>320829</code></td><td>Hongze County</td><td>Retired</td><td>Jiangsu / Huai'an</td><td>2000–2015</td><td><code>320813</code> Hongze District</td></tr>
    <tr><td><code>320830</code></td><td>Xuyi County</td><td>Renamed</td><td>Jiangsu / Huaiyin</td><td>1983–1999</td><td>code unchanged; now Xuyi County</td></tr>
    <tr><td><code>320831</code></td><td>Jinhu County</td><td>Renamed</td><td>Jiangsu / Huaiyin</td><td>1983–1999</td><td>code unchanged; now Jinhu County</td></tr>
    <tr><td><code>320881</code></td><td>Suqian</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1990–1995</td><td><code>321302</code> Sucheng District; <code>321321</code> Suyu County</td></tr>
    <tr><td><code>320882</code></td><td>Huai'an</td><td>Retired</td><td>Jiangsu / Huaiyin</td><td>1990–1999</td><td><code>320803</code> Huai'an District</td></tr>
    <tr><td><code>320902</code></td><td>Chengqu District</td><td>Renamed</td><td>Jiangsu / Yancheng</td><td>1983–2002</td><td>code unchanged; now Tinghu District</td></tr>
    <tr><td><code>320911</code></td><td>Jiaoqu District</td><td>Retired</td><td>Jiangsu / Yancheng</td><td>1983–1995</td><td><code>320902</code> Tinghu District; <code>320928</code> Yandou County</td></tr>
    <tr><td><code>320926</code></td><td>Dafeng County</td><td>Retired</td><td>Jiangsu / Yancheng</td><td>1983–1995</td><td><code>320982</code> Dafeng</td></tr>
    <tr><td><code>320927</code></td><td>Dongtai County</td><td>Retired</td><td>Jiangsu / Yancheng</td><td>1983–1986</td><td><code>329008</code> Dongtai</td></tr>
    <tr><td><code>320928</code></td><td>Yandou County</td><td>Retired</td><td>Jiangsu / Yancheng</td><td>1996–2002</td><td><code>320902</code> Tinghu District; <code>320903</code> Yandou District</td></tr>
    <tr><td><code>320982</code></td><td>Dafeng</td><td>Retired</td><td>Jiangsu / Yancheng</td><td>1996–2014</td><td><code>320904</code> Dafeng District</td></tr>
    <tr><td><code>321011</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Jiangsu / Yangzhou</td><td>1983–2001</td><td>code unchanged; now Jiaoqu District</td></tr>
    <tr><td><code>321011</code></td><td>Weiyang District</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>2002–2010</td><td><code>321003</code> Hanjiang District</td></tr>
    <tr><td><code>321020</code></td><td>Taizhou</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1985</td><td><code>329001</code> Taizhou</td></tr>
    <tr><td><code>321021</code></td><td>Xinghua County</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1986</td><td><code>329009</code> Xinghua</td></tr>
    <tr><td><code>321022</code></td><td>Gaoyou County</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1990</td><td><code>321084</code> Gaoyou</td></tr>
    <tr><td><code>321024</code></td><td>Jingjiang County</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1992</td><td><code>321086</code> Jingjiang</td></tr>
    <tr><td><code>321025</code></td><td>Taixing County</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1991</td><td><code>321085</code> Taixing</td></tr>
    <tr><td><code>321026</code></td><td>Jiangdu County</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1993</td><td><code>321088</code> Jiangdu</td></tr>
    <tr><td><code>321027</code></td><td>Hanjiang County</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1999</td><td><code>321003</code> Hanjiang District</td></tr>
    <tr><td><code>321028</code></td><td>Tai County</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1993</td><td><code>321020</code> Taizhou; <code>321087</code> Jiangyan</td></tr>
    <tr><td><code>321029</code></td><td>Yizheng County</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1983–1985</td><td><code>329002</code> Yizheng</td></tr>
    <tr><td><code>321082</code></td><td>Taizhou</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1990–1995</td><td><code>321202</code> Hailing District</td></tr>
    <tr><td><code>321083</code></td><td>Xinghua</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1990–1995</td><td><code>321281</code> Xinghua</td></tr>
    <tr><td><code>321085</code></td><td>Taixing</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1992–1995</td><td><code>321283</code> Taixing</td></tr>
    <tr><td><code>321086</code></td><td>Jingjiang</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1993–1995</td><td><code>321282</code> Jingjiang</td></tr>
    <tr><td><code>321087</code></td><td>Jiangyan</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1994–1995</td><td><code>321284</code> Jiangyan</td></tr>
    <tr><td><code>321088</code></td><td>Jiangdu</td><td>Retired</td><td>Jiangsu / Yangzhou</td><td>1994–2010</td><td><code>321012</code> Jiangdu District</td></tr>
    <tr><td><code>321102</code></td><td>Chengqu District</td><td>Renamed</td><td>Jiangsu / Zhenjiang</td><td>1983</td><td>code unchanged; now Jingkou District</td></tr>
    <tr><td><code>321111</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Jiangsu / Zhenjiang</td><td>1983</td><td>code unchanged; now Runzhou District</td></tr>
    <tr><td><code>321121</code></td><td>Dantu County</td><td>Retired</td><td>Jiangsu / Zhenjiang</td><td>1983–2001</td><td><code>321112</code> Dantu District</td></tr>
    <tr><td><code>321122</code></td><td>Danyang County</td><td>Retired</td><td>Jiangsu / Zhenjiang</td><td>1983–1986</td><td><code>329007</code> Danyang</td></tr>
    <tr><td><code>321123</code></td><td>Jurong County</td><td>Retired</td><td>Jiangsu / Zhenjiang</td><td>1983–1994</td><td><code>321183</code> Jurong</td></tr>
    <tr><td><code>321124</code></td><td>Yangzhong County</td><td>Retired</td><td>Jiangsu / Zhenjiang</td><td>1983–1993</td><td><code>321182</code> Yangzhong</td></tr>
    <tr><td><code>321284</code></td><td>Jiangyan</td><td>Retired</td><td>Jiangsu / Taizhou</td><td>1996–2011</td><td><code>321204</code> Jiangyan District</td></tr>
    <tr><td><code>321321</code></td><td>Suyu County</td><td>Retired</td><td>Jiangsu / Suqian</td><td>1996–2003</td><td><code>321302</code> Sucheng District; <code>321311</code> Suyu District</td></tr>
    <tr><td><code>322100</code></td><td>Xuzhou Prefecture</td><td>Retired</td><td>Jiangsu</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>322121</code></td><td>Feng County</td><td>Retired</td><td>Jiangsu / Xuzhou Prefecture</td><td>1981–1982</td><td><code>320321</code> Feng County</td></tr>
    <tr><td><code>322122</code></td><td>Pei County</td><td>Retired</td><td>Jiangsu / Xuzhou Prefecture</td><td>1981–1982</td><td><code>320322</code> Pei County</td></tr>
    <tr><td><code>322123</code></td><td>Tongshan County</td><td>Retired</td><td>Jiangsu / Xuzhou Prefecture</td><td>1981–1982</td><td><code>320323</code> Tongshan County</td></tr>
    <tr><td><code>322124</code></td><td>Suining County</td><td>Retired</td><td>Jiangsu / Xuzhou Prefecture</td><td>1981–1982</td><td><code>320324</code> Suining County</td></tr>
    <tr><td><code>322125</code></td><td>Pi County</td><td>Retired</td><td>Jiangsu / Xuzhou Prefecture</td><td>1981–1982</td><td><code>320325</code> Pi County</td></tr>
    <tr><td><code>322126</code></td><td>Xinyi County</td><td>Retired</td><td>Jiangsu / Xuzhou Prefecture</td><td>1981–1982</td><td><code>320326</code> Xinyi County</td></tr>
    <tr><td><code>322127</code></td><td>Donghai County</td><td>Retired</td><td>Jiangsu / Xuzhou Prefecture</td><td>1981–1982</td><td><code>320722</code> Donghai County</td></tr>
    <tr><td><code>322128</code></td><td>Ganyu County</td><td>Retired</td><td>Jiangsu / Xuzhou Prefecture</td><td>1981–1982</td><td><code>320721</code> Ganyu County</td></tr>
    <tr><td><code>322200</code></td><td>Huaiyin Prefecture</td><td>Retired</td><td>Jiangsu</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>322201</code></td><td>Qingjiang</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320802</code> Qinghe District; <code>320811</code> Qingpu District</td></tr>
    <tr><td><code>322221</code></td><td>Huaiyin County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320811</code> Qingpu District; <code>320821</code> Huaiyin County</td></tr>
    <tr><td><code>322222</code></td><td>Guanyun County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320704</code> Yuntai District; <code>320723</code> Guanyun County</td></tr>
    <tr><td><code>322223</code></td><td>Guannan County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320822</code> Guannan County</td></tr>
    <tr><td><code>322224</code></td><td>Shuyang County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320823</code> Shuyang County</td></tr>
    <tr><td><code>322225</code></td><td>Suqian County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320824</code> Suqian County</td></tr>
    <tr><td><code>322226</code></td><td>Siyang County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320825</code> Siyang County</td></tr>
    <tr><td><code>322227</code></td><td>Lianshui County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320826</code> Lianshui County</td></tr>
    <tr><td><code>322228</code></td><td>Sihong County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320827</code> Sihong County</td></tr>
    <tr><td><code>322229</code></td><td>Huai'an County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320811</code> Qingpu District; <code>320828</code> Huai'an County</td></tr>
    <tr><td><code>322230</code></td><td>Hongze County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320829</code> Hongze County</td></tr>
    <tr><td><code>322231</code></td><td>Xuyi County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320830</code> Xuyi County</td></tr>
    <tr><td><code>322232</code></td><td>Jinhu County</td><td>Retired</td><td>Jiangsu / Huaiyin Prefecture</td><td>1981–1982</td><td><code>320831</code> Jinhu County</td></tr>
    <tr><td><code>322300</code></td><td>Yancheng Prefecture</td><td>Retired</td><td>Jiangsu</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>322321</code></td><td>Xiangshui County</td><td>Retired</td><td>Jiangsu / Yancheng Prefecture</td><td>1981–1982</td><td><code>320921</code> Xiangshui County</td></tr>
    <tr><td><code>322322</code></td><td>Binhai County</td><td>Retired</td><td>Jiangsu / Yancheng Prefecture</td><td>1981–1982</td><td><code>320922</code> Binhai County</td></tr>
    <tr><td><code>322323</code></td><td>Funing County</td><td>Retired</td><td>Jiangsu / Yancheng Prefecture</td><td>1981–1982</td><td><code>320923</code> Funing County</td></tr>
    <tr><td><code>322324</code></td><td>Sheyang County</td><td>Retired</td><td>Jiangsu / Yancheng Prefecture</td><td>1981–1982</td><td><code>320924</code> Sheyang County</td></tr>
    <tr><td><code>322325</code></td><td>Jianhu County</td><td>Retired</td><td>Jiangsu / Yancheng Prefecture</td><td>1981–1982</td><td><code>320925</code> Jianhu County</td></tr>
    <tr><td><code>322326</code></td><td>Yancheng County</td><td>Retired</td><td>Jiangsu / Yancheng Prefecture</td><td>1981–1982</td><td><code>320902</code> Tinghu District; <code>320911</code> Jiaoqu District</td></tr>
    <tr><td><code>322327</code></td><td>Dafeng County</td><td>Retired</td><td>Jiangsu / Yancheng Prefecture</td><td>1981–1982</td><td><code>320926</code> Dafeng County</td></tr>
    <tr><td><code>322328</code></td><td>Dongtai County</td><td>Retired</td><td>Jiangsu / Yancheng Prefecture</td><td>1981–1982</td><td><code>320927</code> Dongtai County</td></tr>
    <tr><td><code>322400</code></td><td>Yangzhou Prefecture</td><td>Retired</td><td>Jiangsu</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>322401</code></td><td>Yangzhou</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321002</code> Guangling District; <code>321011</code> Jiaoqu District</td></tr>
    <tr><td><code>322402</code></td><td>Taizhou</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321020</code> Taizhou</td></tr>
    <tr><td><code>322421</code></td><td>Xinghua County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321021</code> Xinghua County</td></tr>
    <tr><td><code>322422</code></td><td>Gaoyou County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321022</code> Gaoyou County</td></tr>
    <tr><td><code>322423</code></td><td>Baoying County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321023</code> Baoying County</td></tr>
    <tr><td><code>322424</code></td><td>Jingjiang County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321024</code> Jingjiang County</td></tr>
    <tr><td><code>322425</code></td><td>Taixing County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321025</code> Taixing County</td></tr>
    <tr><td><code>322426</code></td><td>Jiangdu County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321026</code> Jiangdu County</td></tr>
    <tr><td><code>322427</code></td><td>Hanjiang County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321011</code> Jiaoqu District; <code>321027</code> Hanjiang County</td></tr>
    <tr><td><code>322428</code></td><td>Tai County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321028</code> Tai County</td></tr>
    <tr><td><code>322429</code></td><td>Yizheng County</td><td>Retired</td><td>Jiangsu / Yangzhou Prefecture</td><td>1981–1982</td><td><code>321029</code> Yizheng County</td></tr>
    <tr><td><code>322500</code></td><td>Nantong Prefecture</td><td>Retired</td><td>Jiangsu</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>322521</code></td><td>Hai'an County</td><td>Retired</td><td>Jiangsu / Nantong Prefecture</td><td>1981–1982</td><td><code>320621</code> Hai'an County</td></tr>
    <tr><td><code>322522</code></td><td>Rugao County</td><td>Retired</td><td>Jiangsu / Nantong Prefecture</td><td>1981–1982</td><td><code>320622</code> Rugao County</td></tr>
    <tr><td><code>322523</code></td><td>Rudong County</td><td>Retired</td><td>Jiangsu / Nantong Prefecture</td><td>1981–1982</td><td><code>320623</code> Rudong County</td></tr>
    <tr><td><code>322524</code></td><td>Nantong County</td><td>Retired</td><td>Jiangsu / Nantong Prefecture</td><td>1981–1982</td><td><code>320624</code> Nantong County</td></tr>
    <tr><td><code>322525</code></td><td>Haimen County</td><td>Retired</td><td>Jiangsu / Nantong Prefecture</td><td>1981–1982</td><td><code>320625</code> Haimen County</td></tr>
    <tr><td><code>322526</code></td><td>Qidong County</td><td>Retired</td><td>Jiangsu / Nantong Prefecture</td><td>1981–1982</td><td><code>320626</code> Qidong County</td></tr>
    <tr><td><code>322600</code></td><td>Zhenjiang Prefecture</td><td>Retired</td><td>Jiangsu</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>322601</code></td><td>Zhenjiang</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>321102</code> Jingkou District; <code>321111</code> Runzhou District</td></tr>
    <tr><td><code>322621</code></td><td>Dantu County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>321111</code> Runzhou District; <code>321121</code> Dantu County</td></tr>
    <tr><td><code>322622</code></td><td>Wujin County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>320421</code> Wujin County</td></tr>
    <tr><td><code>322623</code></td><td>Danyang County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>321122</code> Danyang County</td></tr>
    <tr><td><code>322624</code></td><td>Jurong County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>321123</code> Jurong County</td></tr>
    <tr><td><code>322625</code></td><td>Jintan County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>320422</code> Jintan County</td></tr>
    <tr><td><code>322626</code></td><td>Lishui County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>320124</code> Lishui County</td></tr>
    <tr><td><code>322627</code></td><td>Gaochun County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>320125</code> Gaochun County</td></tr>
    <tr><td><code>322628</code></td><td>Liyang County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>320423</code> Liyang County</td></tr>
    <tr><td><code>322629</code></td><td>Yixing County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>320223</code> Yixing County</td></tr>
    <tr><td><code>322630</code></td><td>Yangzhong County</td><td>Retired</td><td>Jiangsu / Zhenjiang Prefecture</td><td>1981–1982</td><td><code>321124</code> Yangzhong County</td></tr>
    <tr><td><code>322700</code></td><td>Suzhou Prefecture</td><td>Retired</td><td>Jiangsu</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>322721</code></td><td>Jiangyin County</td><td>Retired</td><td>Jiangsu / Suzhou Prefecture</td><td>1981–1982</td><td><code>320221</code> Jiangyin County</td></tr>
    <tr><td><code>322722</code></td><td>Wuxi County</td><td>Retired</td><td>Jiangsu / Suzhou Prefecture</td><td>1981–1982</td><td><code>320222</code> Wuxi County</td></tr>
    <tr><td><code>322723</code></td><td>Shazhou County</td><td>Retired</td><td>Jiangsu / Suzhou Prefecture</td><td>1981–1982</td><td><code>320521</code> Shazhou County</td></tr>
    <tr><td><code>322724</code></td><td>Changshu County</td><td>Retired</td><td>Jiangsu / Suzhou Prefecture</td><td>1981–1982</td><td><code>320520</code> Changshu</td></tr>
    <tr><td><code>322725</code></td><td>Taicang County</td><td>Retired</td><td>Jiangsu / Suzhou Prefecture</td><td>1981–1982</td><td><code>320522</code> Taicang County</td></tr>
    <tr><td><code>322726</code></td><td>Kunshan County</td><td>Retired</td><td>Jiangsu / Suzhou Prefecture</td><td>1981–1982</td><td><code>320523</code> Kunshan County</td></tr>
    <tr><td><code>322727</code></td><td>Wu County</td><td>Retired</td><td>Jiangsu / Suzhou Prefecture</td><td>1981–1982</td><td><code>320524</code> Wu County</td></tr>
    <tr><td><code>322728</code></td><td>Wujiang County</td><td>Retired</td><td>Jiangsu / Suzhou Prefecture</td><td>1981–1982</td><td><code>320525</code> Wujiang County</td></tr>
    <tr><td><code>329001</code></td><td>Taizhou</td><td>Retired</td><td>Jiangsu</td><td>1986–1989</td><td><code>321082</code> Taizhou</td></tr>
    <tr><td><code>329002</code></td><td>Yizheng</td><td>Retired</td><td>Jiangsu</td><td>1986–1989</td><td><code>321081</code> Yizheng</td></tr>
    <tr><td><code>329003</code></td><td>Changshu</td><td>Retired</td><td>Jiangsu</td><td>1986–1989</td><td><code>320581</code> Changshu</td></tr>
    <tr><td><code>329004</code></td><td>Zhangjiagang</td><td>Retired</td><td>Jiangsu</td><td>1986–1989</td><td><code>320582</code> Zhangjiagang</td></tr>
    <tr><td><code>329005</code></td><td>Jiangyin</td><td>Retired</td><td>Jiangsu</td><td>1987–1989</td><td><code>320281</code> Jiangyin</td></tr>
    <tr><td><code>329006</code></td><td>Suqian</td><td>Retired</td><td>Jiangsu</td><td>1987–1989</td><td><code>320881</code> Suqian</td></tr>
    <tr><td><code>329007</code></td><td>Danyang</td><td>Retired</td><td>Jiangsu</td><td>1987–1989</td><td><code>321181</code> Danyang</td></tr>
    <tr><td><code>329008</code></td><td>Dongtai</td><td>Retired</td><td>Jiangsu</td><td>1987–1989</td><td><code>320981</code> Dongtai</td></tr>
    <tr><td><code>329009</code></td><td>Xinghua</td><td>Retired</td><td>Jiangsu</td><td>1987–1989</td><td><code>321083</code> Xinghua</td></tr>
    <tr><td><code>329010</code></td><td>Huai'an</td><td>Retired</td><td>Jiangsu</td><td>1987–1989</td><td><code>320882</code> Huai'an</td></tr>
    <tr><td><code>329011</code></td><td>Yixing</td><td>Retired</td><td>Jiangsu</td><td>1988–1989</td><td><code>320282</code> Yixing</td></tr>
    <tr><td><code>329012</code></td><td>Kunshan</td><td>Retired</td><td>Jiangsu</td><td>1989</td><td><code>320583</code> Kunshan</td></tr>
    <tr><td><code>329013</code></td><td>Qidong</td><td>Retired</td><td>Jiangsu</td><td>1989</td><td><code>320681</code> Qidong</td></tr>
    <tr><td><code>330103</code></td><td>Xiacheng District</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1983–2020</td><td><code>330105</code> Gongshu District</td></tr>
    <tr><td><code>330104</code></td><td>Jianggan District</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1983–2020</td><td><code>330102</code> Shangcheng District; <code>330102</code> Shangcheng District; <code>330114</code> Qiantang District</td></tr>
    <tr><td><code>330107</code></td><td>Banshan District</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1983–1989</td><td><code>330105</code> Gongshu District</td></tr>
    <tr><td><code>330121</code></td><td>Xiaoshan County</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1981–1986</td><td><code>339005</code> Xiaoshan</td></tr>
    <tr><td><code>330123</code></td><td>Fuyang County</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1981–1993</td><td><code>330183</code> Fuyang</td></tr>
    <tr><td><code>330124</code></td><td>Lin'an County</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1981–1995</td><td><code>330185</code> Lin'an</td></tr>
    <tr><td><code>330125</code></td><td>Yuhang County</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1981–1993</td><td><code>330184</code> Yuhang</td></tr>
    <tr><td><code>330126</code></td><td>Jiande County</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1981–1991</td><td><code>330182</code> Jiande</td></tr>
    <tr><td><code>330181</code></td><td>Xiaoshan</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1990–2000</td><td><code>330109</code> Xiaoshan District</td></tr>
    <tr><td><code>330183</code></td><td>Fuyang</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1994–2013</td><td><code>330111</code> Fuyang District</td></tr>
    <tr><td><code>330184</code></td><td>Yuhang</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1994–2000</td><td><code>330110</code> Yuhang District</td></tr>
    <tr><td><code>330185</code></td><td>Lin'an</td><td>Retired</td><td>Zhejiang / Hangzhou</td><td>1996–2016</td><td><code>330112</code> Lin'an District</td></tr>
    <tr><td><code>330202</code></td><td>Zhenming District</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1983–1984</td><td><code>330203</code> Haishu District</td></tr>
    <tr><td><code>330204</code></td><td>Jiangdong District</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1983–2015</td><td><code>330212</code> Yinzhou District</td></tr>
    <tr><td><code>330206</code></td><td>Binhai District</td><td>Renamed</td><td>Zhejiang / Ningbo</td><td>1985–1986</td><td>code unchanged; now Beilun District</td></tr>
    <tr><td><code>330219</code></td><td>Yuyao</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1985</td><td><code>339001</code> Yuyao</td></tr>
    <tr><td><code>330221</code></td><td>Zhenhai County</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1982–1984</td><td><code>330206</code> Beilun District; <code>330211</code> Zhenhai District</td></tr>
    <tr><td><code>330222</code></td><td>Cixi County</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1983–1987</td><td><code>339009</code> Cixi</td></tr>
    <tr><td><code>330223</code></td><td>Yuyao County</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1983–1984</td><td><code>330219</code> Yuyao</td></tr>
    <tr><td><code>330224</code></td><td>Fenghua County</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1983–1987</td><td><code>339010</code> Fenghua</td></tr>
    <tr><td><code>330227</code></td><td>Yin County</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1983–2001</td><td><code>330212</code> Yinzhou District</td></tr>
    <tr><td><code>330283</code></td><td>Fenghua</td><td>Retired</td><td>Zhejiang / Ningbo</td><td>1990–2015</td><td><code>330213</code> Fenghua District</td></tr>
    <tr><td><code>330302</code></td><td>Chengqu District</td><td>Renamed</td><td>Zhejiang / Wenzhou</td><td>1983</td><td>code unchanged; now Lucheng District</td></tr>
    <tr><td><code>330321</code></td><td>Ouhai County</td><td>Retired</td><td>Zhejiang / Wenzhou</td><td>1981–1991</td><td><code>330303</code> Longwan District; <code>330304</code> Ouhai District</td></tr>
    <tr><td><code>330322</code></td><td>Dongtou County</td><td>Retired</td><td>Zhejiang / Wenzhou</td><td>1981–2014</td><td><code>330305</code> Dongtou District</td></tr>
    <tr><td><code>330323</code></td><td>Yueqing County</td><td>Retired</td><td>Zhejiang / Wenzhou</td><td>1981–1992</td><td><code>330382</code> Yueqing</td></tr>
    <tr><td><code>330325</code></td><td>Rui'an County</td><td>Retired</td><td>Zhejiang / Wenzhou</td><td>1981–1986</td><td><code>339004</code> Rui'an</td></tr>
    <tr><td><code>330402</code></td><td>Chengqu District</td><td>Renamed</td><td>Zhejiang / Jiaxing</td><td>1983–1992</td><td>code unchanged; now Nanhu District</td></tr>
    <tr><td><code>330402</code></td><td>Xiucheng District</td><td>Renamed</td><td>Zhejiang / Jiaxing</td><td>1993–2004</td><td>code unchanged; now Nanhu District</td></tr>
    <tr><td><code>330411</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Zhejiang / Jiaxing</td><td>1983–1998</td><td>code unchanged; now Xiuzhou District</td></tr>
    <tr><td><code>330422</code></td><td>Pinghu County</td><td>Retired</td><td>Zhejiang / Jiaxing</td><td>1983–1990</td><td><code>330482</code> Pinghu</td></tr>
    <tr><td><code>330423</code></td><td>Haining County</td><td>Retired</td><td>Zhejiang / Jiaxing</td><td>1983–1985</td><td><code>339002</code> Haining</td></tr>
    <tr><td><code>330425</code></td><td>Tongxiang County</td><td>Retired</td><td>Zhejiang / Jiaxing</td><td>1983–1992</td><td><code>330483</code> Tongxiang</td></tr>
    <tr><td><code>330502</code></td><td>Chengqu District</td><td>Renamed</td><td>Zhejiang / Huzhou</td><td>1983–1987</td><td>code unchanged; now Wuxing District</td></tr>
    <tr><td><code>330511</code></td><td>Jiaoqu District</td><td>Retired</td><td>Zhejiang / Huzhou</td><td>1983–1987</td><td><code>330500</code> Huzhou</td></tr>
    <tr><td><code>330621</code></td><td>Shaoxing County</td><td>Retired</td><td>Zhejiang / Shaoxing</td><td>1983–2012</td><td><code>330602</code> Yuecheng District; <code>330602</code> Yuecheng District; <code>330603</code> Keqiao District</td></tr>
    <tr><td><code>330622</code></td><td>Shangyu County</td><td>Retired</td><td>Zhejiang / Shaoxing</td><td>1983–1991</td><td><code>330682</code> Shangyu</td></tr>
    <tr><td><code>330623</code></td><td>Sheng County</td><td>Retired</td><td>Zhejiang / Shaoxing</td><td>1983–1994</td><td><code>330683</code> Shengzhou</td></tr>
    <tr><td><code>330625</code></td><td>Zhuji County</td><td>Retired</td><td>Zhejiang / Shaoxing</td><td>1983–1988</td><td><code>339011</code> Zhuji</td></tr>
    <tr><td><code>330682</code></td><td>Shangyu</td><td>Retired</td><td>Zhejiang / Shaoxing</td><td>1992–2012</td><td><code>330604</code> Shangyu District</td></tr>
    <tr><td><code>330719</code></td><td>Lanxi</td><td>Retired</td><td>Zhejiang / Jinhua</td><td>1985</td><td><code>339003</code> Lanxi</td></tr>
    <tr><td><code>330721</code></td><td>Jinhua County</td><td>Retired</td><td>Zhejiang / Jinhua</td><td>1985–1999</td><td><code>330702</code> Wucheng District; <code>330703</code> Jindong District</td></tr>
    <tr><td><code>330722</code></td><td>Yongkang County</td><td>Retired</td><td>Zhejiang / Jinhua</td><td>1985–1991</td><td><code>330784</code> Yongkang</td></tr>
    <tr><td><code>330724</code></td><td>Dongyang County</td><td>Retired</td><td>Zhejiang / Jinhua</td><td>1985–1987</td><td><code>339008</code> Dongyang</td></tr>
    <tr><td><code>330725</code></td><td>Yiwu County</td><td>Retired</td><td>Zhejiang / Jinhua</td><td>1985–1987</td><td><code>339007</code> Yiwu</td></tr>
    <tr><td><code>330821</code></td><td>Qu County</td><td>Retired</td><td>Zhejiang / Quzhou</td><td>1985–2000</td><td><code>330802</code> Kecheng District; <code>330803</code> Qujiang District</td></tr>
    <tr><td><code>330823</code></td><td>Jiangshan County</td><td>Retired</td><td>Zhejiang / Quzhou</td><td>1985–1986</td><td><code>339006</code> Jiangshan</td></tr>
    <tr><td><code>331021</code></td><td>Yuhuan County</td><td>Retired</td><td>Zhejiang / Taizhou</td><td>1994–2016</td><td><code>331083</code> Yuhuan</td></tr>
    <tr><td><code>332100</code></td><td>Jiaxing Prefecture</td><td>Retired</td><td>Zhejiang</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>332101</code></td><td>Huzhou</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330502</code> Wuxing District; <code>330511</code> Jiaoqu District</td></tr>
    <tr><td><code>332102</code></td><td>Jiaxing</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330402</code> Nanhu District; <code>330411</code> Xiuzhou District</td></tr>
    <tr><td><code>332121</code></td><td>Jiashan County</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330421</code> Jiashan County</td></tr>
    <tr><td><code>332122</code></td><td>Pinghu County</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330422</code> Pinghu County</td></tr>
    <tr><td><code>332123</code></td><td>Haining County</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330423</code> Haining County</td></tr>
    <tr><td><code>332124</code></td><td>Haiyan County</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330424</code> Haiyan County</td></tr>
    <tr><td><code>332125</code></td><td>Tongxiang County</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330425</code> Tongxiang County</td></tr>
    <tr><td><code>332126</code></td><td>Deqing County</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330521</code> Deqing County</td></tr>
    <tr><td><code>332127</code></td><td>Changxing County</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330522</code> Changxing County</td></tr>
    <tr><td><code>332128</code></td><td>Anji County</td><td>Retired</td><td>Zhejiang / Jiaxing Prefecture</td><td>1981–1982</td><td><code>330523</code> Anji County</td></tr>
    <tr><td><code>332200</code></td><td>Ningbo Prefecture</td><td>Retired</td><td>Zhejiang</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>332221</code></td><td>Cixi County</td><td>Retired</td><td>Zhejiang / Ningbo Prefecture</td><td>1981–1982</td><td><code>330222</code> Cixi County</td></tr>
    <tr><td><code>332222</code></td><td>Yuyao County</td><td>Retired</td><td>Zhejiang / Ningbo Prefecture</td><td>1981–1982</td><td><code>330223</code> Yuyao County</td></tr>
    <tr><td><code>332223</code></td><td>Fenghua County</td><td>Retired</td><td>Zhejiang / Ningbo Prefecture</td><td>1981–1982</td><td><code>330224</code> Fenghua County</td></tr>
    <tr><td><code>332224</code></td><td>Xiangshan County</td><td>Retired</td><td>Zhejiang / Ningbo Prefecture</td><td>1981–1982</td><td><code>330225</code> Xiangshan County</td></tr>
    <tr><td><code>332225</code></td><td>Ninghai County</td><td>Retired</td><td>Zhejiang / Ningbo Prefecture</td><td>1981–1982</td><td><code>330226</code> Ninghai County</td></tr>
    <tr><td><code>332226</code></td><td>Yin County</td><td>Retired</td><td>Zhejiang / Ningbo Prefecture</td><td>1981–1982</td><td><code>330203</code> Haishu District; <code>330204</code> Jiangdong District; <code>330227</code> Yin County</td></tr>
    <tr><td><code>332227</code></td><td>Zhenhai County</td><td>Retired</td><td>Zhejiang / Ningbo Prefecture</td><td>1981</td><td><code>330221</code> Zhenhai County</td></tr>
    <tr><td><code>332300</code></td><td>Shaoxing Prefecture</td><td>Retired</td><td>Zhejiang</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>332301</code></td><td>Shaoxing</td><td>Retired</td><td>Zhejiang / Shaoxing Prefecture</td><td>1981–1982</td><td><code>330602</code> Yuecheng District; <code>330621</code> Shaoxing County</td></tr>
    <tr><td><code>332321</code></td><td>Shangyu County</td><td>Retired</td><td>Zhejiang / Shaoxing Prefecture</td><td>1981–1982</td><td><code>330622</code> Shangyu County</td></tr>
    <tr><td><code>332322</code></td><td>Sheng County</td><td>Retired</td><td>Zhejiang / Shaoxing Prefecture</td><td>1981–1982</td><td><code>330623</code> Sheng County</td></tr>
    <tr><td><code>332323</code></td><td>Xinchang County</td><td>Retired</td><td>Zhejiang / Shaoxing Prefecture</td><td>1981–1982</td><td><code>330624</code> Xinchang County</td></tr>
    <tr><td><code>332324</code></td><td>Zhuji County</td><td>Retired</td><td>Zhejiang / Shaoxing Prefecture</td><td>1981–1982</td><td><code>330625</code> Zhuji County</td></tr>
    <tr><td><code>332400</code></td><td>Jinhua Prefecture</td><td>Retired</td><td>Zhejiang</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>332401</code></td><td>Jinhua</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>332430</code> Longyou County; <code>330702</code> Wucheng District; <code>330721</code> Jinhua County</td></tr>
    <tr><td><code>332402</code></td><td>Quzhou</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>332430</code> Longyou County; <code>330802</code> Kecheng District; <code>330821</code> Qu County</td></tr>
    <tr><td><code>332421</code></td><td>Lanxi County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>330719</code> Lanxi</td></tr>
    <tr><td><code>332422</code></td><td>Yongkang County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>330722</code> Yongkang County</td></tr>
    <tr><td><code>332423</code></td><td>Wuyi County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>330723</code> Wuyi County</td></tr>
    <tr><td><code>332424</code></td><td>Dongyang County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>332431</code> Pan'an County; <code>330724</code> Dongyang County</td></tr>
    <tr><td><code>332425</code></td><td>Yiwu County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>330725</code> Yiwu County</td></tr>
    <tr><td><code>332426</code></td><td>Pujiang County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>330726</code> Pujiang County</td></tr>
    <tr><td><code>332427</code></td><td>Changshan County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>330822</code> Changshan County</td></tr>
    <tr><td><code>332428</code></td><td>Jiangshan County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>330823</code> Jiangshan County</td></tr>
    <tr><td><code>332429</code></td><td>Kaihua County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1981–1984</td><td><code>330824</code> Kaihua County</td></tr>
    <tr><td><code>332430</code></td><td>Longyou County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1983–1984</td><td><code>330825</code> Longyou County</td></tr>
    <tr><td><code>332431</code></td><td>Pan'an County</td><td>Retired</td><td>Zhejiang / Jinhua Prefecture</td><td>1983–1984</td><td><code>330727</code> Pan'an County</td></tr>
    <tr><td><code>332500</code></td><td>Lishui Prefecture</td><td>Retired</td><td>Zhejiang</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>332501</code></td><td>Lishui</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1986–1999</td><td><code>331102</code> Liandou District</td></tr>
    <tr><td><code>332502</code></td><td>Longquan</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1990–1999</td><td><code>331181</code> Longquan</td></tr>
    <tr><td><code>332521</code></td><td>Lishui County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1981–1985</td><td><code>332501</code> Lishui</td></tr>
    <tr><td><code>332522</code></td><td>Qingtian County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1981–1999</td><td><code>331121</code> Qingtian County</td></tr>
    <tr><td><code>332523</code></td><td>Yunhe County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1981–1999</td><td><code>332529</code> Jingning She Autonomous County; <code>331125</code> Yunhe County</td></tr>
    <tr><td><code>332524</code></td><td>Longquan County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1981–1989</td><td><code>332502</code> Longquan</td></tr>
    <tr><td><code>332525</code></td><td>Qingyuan County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1981–1999</td><td><code>331126</code> Qingyuan County</td></tr>
    <tr><td><code>332526</code></td><td>Jinyun County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1981–1999</td><td><code>331122</code> Jinyun County</td></tr>
    <tr><td><code>332527</code></td><td>Suichang County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1981–1999</td><td><code>332528</code> Songyang County; <code>331123</code> Suichang County</td></tr>
    <tr><td><code>332528</code></td><td>Songyang County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1982–1999</td><td><code>331124</code> Songyang County</td></tr>
    <tr><td><code>332529</code></td><td>Jingning She Autonomous County</td><td>Retired</td><td>Zhejiang / Lishui Prefecture</td><td>1984–1999</td><td><code>331127</code> Jingning She Autonomous County</td></tr>
    <tr><td><code>332600</code></td><td>Taizhou Prefecture</td><td>Retired</td><td>Zhejiang</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>332601</code></td><td>Jiaojiang</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1981–1993</td><td><code>331002</code> Jiaojiang District</td></tr>
    <tr><td><code>332602</code></td><td>Linhai</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1986–1993</td><td><code>331082</code> Linhai</td></tr>
    <tr><td><code>332603</code></td><td>Huangyan</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1989–1993</td><td><code>331003</code> Huangyan District; <code>331004</code> Luqiao District</td></tr>
    <tr><td><code>332621</code></td><td>Linhai County</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1981–1985</td><td><code>332602</code> Linhai</td></tr>
    <tr><td><code>332622</code></td><td>Huangyan County</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1981–1988</td><td><code>332603</code> Huangyan</td></tr>
    <tr><td><code>332623</code></td><td>Wenling County</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1981–1993</td><td><code>331081</code> Wenling</td></tr>
    <tr><td><code>332624</code></td><td>Xianju County</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1981–1993</td><td><code>331024</code> Xianju County</td></tr>
    <tr><td><code>332625</code></td><td>Tiantai County</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1981–1993</td><td><code>331023</code> Tiantai County</td></tr>
    <tr><td><code>332626</code></td><td>Sanmen County</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1981–1993</td><td><code>331022</code> Sanmen County</td></tr>
    <tr><td><code>332627</code></td><td>Yuhuan County</td><td>Retired</td><td>Zhejiang / Taizhou Prefecture</td><td>1981–1993</td><td><code>331021</code> Yuhuan County</td></tr>
    <tr><td><code>332700</code></td><td>Zhoushan Prefecture</td><td>Retired</td><td>Zhejiang</td><td>1981–1986</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>332721</code></td><td>Dinghai County</td><td>Retired</td><td>Zhejiang / Zhoushan Prefecture</td><td>1981–1986</td><td><code>330902</code> Dinghai District</td></tr>
    <tr><td><code>332722</code></td><td>Putuo County</td><td>Retired</td><td>Zhejiang / Zhoushan Prefecture</td><td>1981–1986</td><td><code>330903</code> Putuo District</td></tr>
    <tr><td><code>332723</code></td><td>Daishan County</td><td>Retired</td><td>Zhejiang / Zhoushan Prefecture</td><td>1981–1986</td><td><code>330921</code> Daishan County</td></tr>
    <tr><td><code>332724</code></td><td>Shengsi County</td><td>Retired</td><td>Zhejiang / Zhoushan Prefecture</td><td>1981–1986</td><td><code>330922</code> Shengsi County</td></tr>
    <tr><td><code>339001</code></td><td>Yuyao</td><td>Retired</td><td>Zhejiang</td><td>1986–1989</td><td><code>330281</code> Yuyao</td></tr>
    <tr><td><code>339002</code></td><td>Haining</td><td>Retired</td><td>Zhejiang</td><td>1986–1989</td><td><code>330481</code> Haining</td></tr>
    <tr><td><code>339003</code></td><td>Lanxi</td><td>Retired</td><td>Zhejiang</td><td>1986–1989</td><td><code>330781</code> Lanxi</td></tr>
    <tr><td><code>339004</code></td><td>Rui'an</td><td>Retired</td><td>Zhejiang</td><td>1987–1989</td><td><code>330381</code> Rui'an</td></tr>
    <tr><td><code>339005</code></td><td>Xiaoshan</td><td>Retired</td><td>Zhejiang</td><td>1987–1989</td><td><code>330181</code> Xiaoshan</td></tr>
    <tr><td><code>339006</code></td><td>Jiangshan</td><td>Retired</td><td>Zhejiang</td><td>1987–1989</td><td><code>330881</code> Jiangshan</td></tr>
    <tr><td><code>339007</code></td><td>Yiwu</td><td>Retired</td><td>Zhejiang</td><td>1988–1989</td><td><code>330782</code> Yiwu</td></tr>
    <tr><td><code>339008</code></td><td>Dongyang</td><td>Retired</td><td>Zhejiang</td><td>1988–1989</td><td><code>330783</code> Dongyang</td></tr>
    <tr><td><code>339009</code></td><td>Cixi</td><td>Retired</td><td>Zhejiang</td><td>1988–1989</td><td><code>330282</code> Cixi</td></tr>
    <tr><td><code>339010</code></td><td>Fenghua</td><td>Retired</td><td>Zhejiang</td><td>1988–1989</td><td><code>330283</code> Fenghua</td></tr>
    <tr><td><code>339011</code></td><td>Zhuji</td><td>Retired</td><td>Zhejiang</td><td>1989</td><td><code>330681</code> Zhuji</td></tr>
    <tr><td><code>340102</code></td><td>Dongshi District</td><td>Renamed</td><td>Anhui / Hefei</td><td>1983–2001</td><td>code unchanged; now Yaohai District</td></tr>
    <tr><td><code>340103</code></td><td>Zhongshi District</td><td>Renamed</td><td>Anhui / Hefei</td><td>1983–2001</td><td>code unchanged; now Luyang District</td></tr>
    <tr><td><code>340104</code></td><td>Xishi District</td><td>Renamed</td><td>Anhui / Hefei</td><td>1983–2001</td><td>code unchanged; now Shushan District</td></tr>
    <tr><td><code>340111</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Anhui / Hefei</td><td>1983–2001</td><td>code unchanged; now Baohe District</td></tr>
    <tr><td><code>340203</code></td><td>Matang District</td><td>Renamed</td><td>Anhui / Wuhu</td><td>1983–2004</td><td>code unchanged; now Matang District</td></tr>
    <tr><td><code>340203</code></td><td>Yijiang District</td><td>Retired</td><td>Anhui / Wuhu</td><td>2005–2019</td><td><code>340209</code> Yijiang District</td></tr>
    <tr><td><code>340204</code></td><td>Xinwu District</td><td>Retired</td><td>Anhui / Wuhu</td><td>1983–2004</td><td><code>340202</code> Jinghu District</td></tr>
    <tr><td><code>340205</code></td><td>Yuxikou District</td><td>Retired</td><td>Anhui / Wuhu</td><td>1983–1989</td><td><code>340207</code> Jiujiang District</td></tr>
    <tr><td><code>340206</code></td><td>Siheshan District</td><td>Retired</td><td>Anhui / Wuhu</td><td>1983–1989</td><td><code>340207</code> Jiujiang District</td></tr>
    <tr><td><code>340208</code></td><td>Sanshan District</td><td>Retired</td><td>Anhui / Wuhu</td><td>2005–2019</td><td><code>340209</code> Yijiang District</td></tr>
    <tr><td><code>340211</code></td><td>Jiaoqu District</td><td>Retired</td><td>Anhui / Wuhu</td><td>1983–1989</td><td><code>340202</code> Jinghu District; <code>340203</code> Matang District; <code>340204</code> Xinwu District; <code>340207</code> Jiujiang District</td></tr>
    <tr><td><code>340221</code></td><td>Wuhu County</td><td>Retired</td><td>Anhui / Wuhu</td><td>1981–2019</td><td><code>340203</code> Matang District; <code>340210</code> Wanzhi District</td></tr>
    <tr><td><code>340222</code></td><td>Fanchang County</td><td>Retired</td><td>Anhui / Wuhu</td><td>1983–2019</td><td><code>340208</code> Sanshan District; <code>340212</code> Fanchang District</td></tr>
    <tr><td><code>340224</code></td><td>Qingyang County</td><td>Retired</td><td>Anhui / Wuhu</td><td>1983–1987</td><td><code>342923</code> Qingyang County</td></tr>
    <tr><td><code>340225</code></td><td>Wuwei County</td><td>Retired</td><td>Anhui / Wuhu</td><td>2011–2018</td><td><code>340207</code> Jiujiang District; <code>340281</code> Wuwei</td></tr>
    <tr><td><code>340302</code></td><td>Dongshi District</td><td>Renamed</td><td>Anhui / Bengbu</td><td>1983–2003</td><td>code unchanged; now Longzihu District</td></tr>
    <tr><td><code>340303</code></td><td>Zhongshi District</td><td>Renamed</td><td>Anhui / Bengbu</td><td>1983–2003</td><td>code unchanged; now Bangshan District</td></tr>
    <tr><td><code>340304</code></td><td>Xishi District</td><td>Renamed</td><td>Anhui / Bengbu</td><td>1983–2003</td><td>code unchanged; now Yuhui District</td></tr>
    <tr><td><code>340311</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Anhui / Bengbu</td><td>1983–2003</td><td>code unchanged; now Huaishang District</td></tr>
    <tr><td><code>340502</code></td><td>Jinjiazhuang District</td><td>Retired</td><td>Anhui / Ma'anshan</td><td>1983–2011</td><td><code>340503</code> Huashan District</td></tr>
    <tr><td><code>340505</code></td><td>Xiangshan District</td><td>Retired</td><td>Anhui / Ma'anshan</td><td>1983–2000</td><td><code>340502</code> Jinjiazhuang District; <code>340503</code> Huashan District; <code>340504</code> Yushan District</td></tr>
    <tr><td><code>340511</code></td><td>Jiaoqu District</td><td>Retired</td><td>Anhui / Ma'anshan</td><td>1983</td><td><code>340505</code> Xiangshan District</td></tr>
    <tr><td><code>340611</code></td><td>Jiaoqu District</td><td>Retired</td><td>Anhui / Huaibei</td><td>1983</td><td><code>340602</code> Duji District; <code>340603</code> Xiangshan District; <code>340604</code> Lieshan District</td></tr>
    <tr><td><code>340702</code></td><td>Tongguanshan District</td><td>Retired</td><td>Anhui / Tongling</td><td>1983–2014</td><td><code>340705</code> Tongguan District</td></tr>
    <tr><td><code>340703</code></td><td>Shizishan District</td><td>Retired</td><td>Anhui / Tongling</td><td>1983–2014</td><td><code>340705</code> Tongguan District</td></tr>
    <tr><td><code>340704</code></td><td>Tongshan District</td><td>Retired</td><td>Anhui / Tongling</td><td>1983–1986</td><td><code>340711</code> Jiaoqu District</td></tr>
    <tr><td><code>340721</code></td><td>Tongling County</td><td>Retired</td><td>Anhui / Tongling</td><td>1981–2014</td><td><code>340706</code> Yi'an District</td></tr>
    <tr><td><code>340811</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Anhui / Anqing</td><td>1983–2004</td><td>code unchanged; now Yixiu District</td></tr>
    <tr><td><code>340821</code></td><td>Tongcheng County</td><td>Retired</td><td>Anhui / Anqing</td><td>1988–1995</td><td><code>340881</code> Tongcheng</td></tr>
    <tr><td><code>340823</code></td><td>Zongyang County</td><td>Retired</td><td>Anhui / Anqing</td><td>1988–2014</td><td><code>340722</code> Zongyang County</td></tr>
    <tr><td><code>340824</code></td><td>Qianshan County</td><td>Retired</td><td>Anhui / Anqing</td><td>1988–2017</td><td><code>340882</code> Qianshan</td></tr>
    <tr><td><code>340901</code></td><td>Huangshan</td><td>Retired</td><td>Anhui</td><td>1983–1986</td><td><code>341003</code> Huangshan District</td></tr>
    <tr><td><code>341121</code></td><td>Tianzhang County</td><td>Retired</td><td>Anhui / Chuzhou</td><td>1992</td><td><code>341181</code> Tianzhang</td></tr>
    <tr><td><code>341127</code></td><td>Jiashan County</td><td>Retired</td><td>Anhui / Chuzhou</td><td>1992–1993</td><td><code>341182</code> Mingguang</td></tr>
    <tr><td><code>341223</code></td><td>Guoyang County</td><td>Retired</td><td>Anhui / Fuyang</td><td>1996–1999</td><td><code>341621</code> Guoyang County</td></tr>
    <tr><td><code>341224</code></td><td>Mengcheng County</td><td>Retired</td><td>Anhui / Fuyang</td><td>1996–1999</td><td><code>341622</code> Mengcheng County</td></tr>
    <tr><td><code>341227</code></td><td>Lixin County</td><td>Retired</td><td>Anhui / Fuyang</td><td>1996–1999</td><td><code>341623</code> Lixin County</td></tr>
    <tr><td><code>341281</code></td><td>Bozhou</td><td>Retired</td><td>Anhui / Fuyang</td><td>1996–1999</td><td><code>341602</code> Qiaocheng District</td></tr>
    <tr><td><code>341400</code></td><td>Chaohu</td><td>Retired</td><td>Anhui</td><td>1999–2010</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>341402</code></td><td>Juchao District</td><td>Retired</td><td>Anhui / Chaohu</td><td>1999–2010</td><td><code>340181</code> Chaohu</td></tr>
    <tr><td><code>341421</code></td><td>Lujiang County</td><td>Retired</td><td>Anhui / Chaohu</td><td>1999–2010</td><td><code>340124</code> Lujiang County</td></tr>
    <tr><td><code>341422</code></td><td>Wuwei County</td><td>Retired</td><td>Anhui / Chaohu</td><td>1999–2010</td><td><code>340225</code> Wuwei County</td></tr>
    <tr><td><code>341423</code></td><td>Hanshan County</td><td>Retired</td><td>Anhui / Chaohu</td><td>1999–2010</td><td><code>341402</code> Juchao District; <code>340522</code> Hanshan County</td></tr>
    <tr><td><code>341424</code></td><td>He County</td><td>Retired</td><td>Anhui / Chaohu</td><td>1999–2010</td><td><code>340207</code> Jiujiang District; <code>340523</code> He County</td></tr>
    <tr><td><code>341521</code></td><td>Shou County</td><td>Retired</td><td>Anhui / Lu'an</td><td>1999–2014</td><td><code>340422</code> Shou County</td></tr>
    <tr><td><code>341822</code></td><td>Guangde County</td><td>Retired</td><td>Anhui / Xuancheng</td><td>2000–2018</td><td><code>341882</code> Guangde</td></tr>
    <tr><td><code>342100</code></td><td>Fuyang Prefecture</td><td>Retired</td><td>Anhui</td><td>1981–1995</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342101</code></td><td>Fuyang</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1995</td><td><code>341202</code> Yingzhou District; <code>341203</code> Yingdong District; <code>341204</code> Yingquan District</td></tr>
    <tr><td><code>342102</code></td><td>Bozhou</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1986–1995</td><td><code>341281</code> Bozhou</td></tr>
    <tr><td><code>342103</code></td><td>Jieshou</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1989–1995</td><td><code>341282</code> Jieshou</td></tr>
    <tr><td><code>342121</code></td><td>Fuyang County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1991</td><td><code>342101</code> Fuyang</td></tr>
    <tr><td><code>342122</code></td><td>Linquan County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1995</td><td><code>341221</code> Linquan County</td></tr>
    <tr><td><code>342123</code></td><td>Taihe County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1995</td><td><code>341222</code> Taihe County</td></tr>
    <tr><td><code>342124</code></td><td>Guoyang County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1995</td><td><code>341223</code> Guoyang County</td></tr>
    <tr><td><code>342125</code></td><td>Mengcheng County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1995</td><td><code>341224</code> Mengcheng County</td></tr>
    <tr><td><code>342126</code></td><td>Bo County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1985</td><td><code>342102</code> Bozhou</td></tr>
    <tr><td><code>342127</code></td><td>Funan County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1995</td><td><code>341225</code> Funan County</td></tr>
    <tr><td><code>342128</code></td><td>Yingshang County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1995</td><td><code>341226</code> Yingshang County</td></tr>
    <tr><td><code>342129</code></td><td>Jieshou County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1988</td><td><code>342103</code> Jieshou</td></tr>
    <tr><td><code>342130</code></td><td>Lixin County</td><td>Retired</td><td>Anhui / Fuyang Prefecture</td><td>1981–1995</td><td><code>341227</code> Lixin County</td></tr>
    <tr><td><code>342200</code></td><td>Suxian Prefecture</td><td>Retired</td><td>Anhui</td><td>1981–1997</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342201</code></td><td>Suzhou</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1997</td><td><code>341302</code> Yongqiao District</td></tr>
    <tr><td><code>342221</code></td><td>Dangshan County</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1997</td><td><code>341321</code> Dangshan County</td></tr>
    <tr><td><code>342222</code></td><td>Xiao County</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1997</td><td><code>341322</code> Xiao County</td></tr>
    <tr><td><code>342223</code></td><td>Su County</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1991</td><td><code>342201</code> Suzhou</td></tr>
    <tr><td><code>342224</code></td><td>Lingbi County</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1997</td><td><code>341323</code> Lingbi County</td></tr>
    <tr><td><code>342225</code></td><td>Si County</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1997</td><td><code>341324</code> Si County</td></tr>
    <tr><td><code>342226</code></td><td>Huaiyuan County</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1982</td><td><code>340321</code> Huaiyuan County</td></tr>
    <tr><td><code>342227</code></td><td>Wuhe County</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1982</td><td><code>340322</code> Wuhe County</td></tr>
    <tr><td><code>342228</code></td><td>Guzhen County</td><td>Retired</td><td>Anhui / Suxian Prefecture</td><td>1981–1982</td><td><code>340323</code> Guzhen County</td></tr>
    <tr><td><code>342300</code></td><td>Chuxian Prefecture</td><td>Retired</td><td>Anhui</td><td>1981–1991</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342301</code></td><td>Chuzhou</td><td>Retired</td><td>Anhui / Chuxian Prefecture</td><td>1982–1991</td><td><code>341102</code> Langya District; <code>341103</code> Nanqiao District</td></tr>
    <tr><td><code>342321</code></td><td>Tianzhang County</td><td>Retired</td><td>Anhui / Chuxian Prefecture</td><td>1981–1991</td><td><code>341121</code> Tianzhang County</td></tr>
    <tr><td><code>342322</code></td><td>Lai'an County</td><td>Retired</td><td>Anhui / Chuxian Prefecture</td><td>1981–1991</td><td><code>341122</code> Lai'an County</td></tr>
    <tr><td><code>342323</code></td><td>Chu County</td><td>Retired</td><td>Anhui / Chuxian Prefecture</td><td>1981</td><td><code>342301</code> Chuzhou</td></tr>
    <tr><td><code>342324</code></td><td>Quanjiao County</td><td>Retired</td><td>Anhui / Chuxian Prefecture</td><td>1981–1991</td><td><code>341124</code> Quanjiao County</td></tr>
    <tr><td><code>342325</code></td><td>Dingyuan County</td><td>Retired</td><td>Anhui / Chuxian Prefecture</td><td>1981–1991</td><td><code>341125</code> Dingyuan County</td></tr>
    <tr><td><code>342326</code></td><td>Fengyang County</td><td>Retired</td><td>Anhui / Chuxian Prefecture</td><td>1981–1991</td><td><code>341126</code> Fengyang County</td></tr>
    <tr><td><code>342327</code></td><td>Jiashan County</td><td>Retired</td><td>Anhui / Chuxian Prefecture</td><td>1981–1991</td><td><code>341127</code> Jiashan County</td></tr>
    <tr><td><code>342400</code></td><td>Lu'an Prefecture</td><td>Retired</td><td>Anhui</td><td>1981–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342401</code></td><td>Lu'an</td><td>Retired</td><td>Anhui / Lu'an Prefecture</td><td>1981–1998</td><td><code>341502</code> Jin'an District; <code>341503</code> Yu'an District</td></tr>
    <tr><td><code>342421</code></td><td>Lu'an County</td><td>Retired</td><td>Anhui / Lu'an Prefecture</td><td>1981–1991</td><td><code>342401</code> Lu'an</td></tr>
    <tr><td><code>342422</code></td><td>Shou County</td><td>Retired</td><td>Anhui / Lu'an Prefecture</td><td>1981–1998</td><td><code>341521</code> Shou County</td></tr>
    <tr><td><code>342423</code></td><td>Huoqiu County</td><td>Retired</td><td>Anhui / Lu'an Prefecture</td><td>1981–1998</td><td><code>341522</code> Huoqiu County</td></tr>
    <tr><td><code>342424</code></td><td>Feixi County</td><td>Retired</td><td>Anhui / Lu'an Prefecture</td><td>1981–1982</td><td><code>340123</code> Feixi County</td></tr>
    <tr><td><code>342425</code></td><td>Shucheng County</td><td>Retired</td><td>Anhui / Lu'an Prefecture</td><td>1981–1998</td><td><code>341523</code> Shucheng County</td></tr>
    <tr><td><code>342426</code></td><td>Jinzhai County</td><td>Retired</td><td>Anhui / Lu'an Prefecture</td><td>1981–1998</td><td><code>341524</code> Jinzhai County</td></tr>
    <tr><td><code>342427</code></td><td>Huoshan County</td><td>Retired</td><td>Anhui / Lu'an Prefecture</td><td>1981–1998</td><td><code>341525</code> Huoshan County</td></tr>
    <tr><td><code>342500</code></td><td>Xuancheng Prefecture</td><td>Retired</td><td>Anhui</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342501</code></td><td>Xuanzhou</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1987–1999</td><td><code>341802</code> Xuanzhou District</td></tr>
    <tr><td><code>342502</code></td><td>Ningguo</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1997–1999</td><td><code>341881</code> Ningguo</td></tr>
    <tr><td><code>342521</code></td><td>Xuancheng County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1986</td><td><code>342501</code> Xuanzhou</td></tr>
    <tr><td><code>342522</code></td><td>Langxi County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1999</td><td><code>341821</code> Langxi County</td></tr>
    <tr><td><code>342523</code></td><td>Guangde County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1999</td><td><code>341822</code> Guangde County</td></tr>
    <tr><td><code>342524</code></td><td>Ningguo County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1996</td><td><code>342502</code> Ningguo</td></tr>
    <tr><td><code>342525</code></td><td>Dangtu County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1982</td><td><code>340211</code> Jiaoqu District; <code>340521</code> Dangtu County</td></tr>
    <tr><td><code>342526</code></td><td>Fanchang County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1982</td><td><code>340222</code> Fanchang County</td></tr>
    <tr><td><code>342527</code></td><td>Nanling County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1982</td><td><code>340223</code> Nanling County</td></tr>
    <tr><td><code>342528</code></td><td>Qingyang County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1982</td><td><code>340224</code> Qingyang County</td></tr>
    <tr><td><code>342529</code></td><td>Jing County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1981–1999</td><td><code>341823</code> Jing County</td></tr>
    <tr><td><code>342530</code></td><td>Jingde County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1987–1999</td><td><code>341825</code> Jingde County</td></tr>
    <tr><td><code>342531</code></td><td>Jixi County</td><td>Retired</td><td>Anhui / Xuancheng Prefecture</td><td>1987–1999</td><td><code>341824</code> Jixi County</td></tr>
    <tr><td><code>342600</code></td><td>Chaohu Prefecture</td><td>Retired</td><td>Anhui</td><td>1981–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342601</code></td><td>Chaohu</td><td>Retired</td><td>Anhui / Chaohu Prefecture</td><td>1982–1998</td><td><code>341402</code> Juchao District</td></tr>
    <tr><td><code>342621</code></td><td>Feidong County</td><td>Retired</td><td>Anhui / Chaohu Prefecture</td><td>1981–1982</td><td><code>340122</code> Feidong County</td></tr>
    <tr><td><code>342622</code></td><td>Lujiang County</td><td>Retired</td><td>Anhui / Chaohu Prefecture</td><td>1981–1998</td><td><code>341421</code> Lujiang County</td></tr>
    <tr><td><code>342623</code></td><td>Wuwei County</td><td>Retired</td><td>Anhui / Chaohu Prefecture</td><td>1981–1998</td><td><code>341422</code> Wuwei County</td></tr>
    <tr><td><code>342624</code></td><td>Chao County</td><td>Retired</td><td>Anhui / Chaohu Prefecture</td><td>1981–1982</td><td><code>342601</code> Chaohu; <code>342601</code> Chaohu</td></tr>
    <tr><td><code>342625</code></td><td>Hanshan County</td><td>Retired</td><td>Anhui / Chaohu Prefecture</td><td>1981–1998</td><td><code>341423</code> Hanshan County</td></tr>
    <tr><td><code>342626</code></td><td>He County</td><td>Retired</td><td>Anhui / Chaohu Prefecture</td><td>1981–1998</td><td><code>341424</code> He County</td></tr>
    <tr><td><code>342700</code></td><td>Huizhou Prefecture</td><td>Retired</td><td>Anhui</td><td>1981–1986</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342701</code></td><td>Tunxi</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1986</td><td><code>341002</code> Tunxi District</td></tr>
    <tr><td><code>342721</code></td><td>Jixi County</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1986</td><td><code>342531</code> Jixi County</td></tr>
    <tr><td><code>342722</code></td><td>Jingde County</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1986</td><td><code>342530</code> Jingde County</td></tr>
    <tr><td><code>342723</code></td><td>She County</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1986</td><td><code>340901</code> Huangshan; <code>341002</code> Tunxi District; <code>341004</code> Huizhou District; <code>341021</code> She County</td></tr>
    <tr><td><code>342724</code></td><td>Xiuning County</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1986</td><td><code>341002</code> Tunxi District; <code>341022</code> Xiuning County</td></tr>
    <tr><td><code>342725</code></td><td>Yi County</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1986</td><td><code>341023</code> Yi County</td></tr>
    <tr><td><code>342726</code></td><td>Qimen County</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1986</td><td><code>341024</code> Qimen County</td></tr>
    <tr><td><code>342727</code></td><td>Taiping County</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1982</td><td><code>340901</code> Huangshan</td></tr>
    <tr><td><code>342728</code></td><td>Shitai County</td><td>Retired</td><td>Anhui / Huizhou Prefecture</td><td>1981–1986</td><td><code>340901</code> Huangshan; <code>342831</code> Shitai County</td></tr>
    <tr><td><code>342800</code></td><td>Anqing Prefecture</td><td>Retired</td><td>Anhui</td><td>1981–1987</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342821</code></td><td>Huaining County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>340822</code> Huaining County</td></tr>
    <tr><td><code>342822</code></td><td>Tongcheng County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>340821</code> Tongcheng County</td></tr>
    <tr><td><code>342823</code></td><td>Zongyang County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>340823</code> Zongyang County</td></tr>
    <tr><td><code>342824</code></td><td>Qianshan County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>340824</code> Qianshan County</td></tr>
    <tr><td><code>342825</code></td><td>Taihu County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>340825</code> Taihu County</td></tr>
    <tr><td><code>342826</code></td><td>Susong County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>340826</code> Susong County</td></tr>
    <tr><td><code>342827</code></td><td>Wangjiang County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>340827</code> Wangjiang County</td></tr>
    <tr><td><code>342828</code></td><td>Yuexi County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>340828</code> Yuexi County</td></tr>
    <tr><td><code>342829</code></td><td>Dongzhi County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>342921</code> Dongzhi County</td></tr>
    <tr><td><code>342830</code></td><td>Guichi County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1981–1987</td><td><code>342901</code> Guichi</td></tr>
    <tr><td><code>342831</code></td><td>Shitai County</td><td>Retired</td><td>Anhui / Anqing Prefecture</td><td>1987</td><td><code>342922</code> Shitai County</td></tr>
    <tr><td><code>342900</code></td><td>Chizhou Prefecture</td><td>Retired</td><td>Anhui</td><td>1988–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>342901</code></td><td>Guichi</td><td>Retired</td><td>Anhui / Chizhou Prefecture</td><td>1988–1999</td><td><code>341702</code> Guichi District</td></tr>
    <tr><td><code>342921</code></td><td>Dongzhi County</td><td>Retired</td><td>Anhui / Chizhou Prefecture</td><td>1988–1999</td><td><code>341721</code> Dongzhi County</td></tr>
    <tr><td><code>342922</code></td><td>Shitai County</td><td>Retired</td><td>Anhui / Chizhou Prefecture</td><td>1988–1999</td><td><code>341722</code> Shitai County</td></tr>
    <tr><td><code>342923</code></td><td>Qingyang County</td><td>Retired</td><td>Anhui / Chizhou Prefecture</td><td>1988–1999</td><td><code>341723</code> Qingyang County</td></tr>
    <tr><td><code>350111</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Fujian / Fuzhou</td><td>1983–1994</td><td>code unchanged; now Jin'an District</td></tr>
    <tr><td><code>350126</code></td><td>Changle County</td><td>Retired</td><td>Fujian / Fuzhou</td><td>1983–1993</td><td><code>350182</code> Changle</td></tr>
    <tr><td><code>350127</code></td><td>Fuqing County</td><td>Retired</td><td>Fujian / Fuzhou</td><td>1983–1989</td><td><code>350181</code> Fuqing</td></tr>
    <tr><td><code>350182</code></td><td>Changle</td><td>Retired</td><td>Fujian / Fuzhou</td><td>1994–2016</td><td><code>350112</code> Changle District</td></tr>
    <tr><td><code>350202</code></td><td>Gulangyu District</td><td>Retired</td><td>Fujian / Xiamen</td><td>1983–2002</td><td><code>350203</code> Siming District</td></tr>
    <tr><td><code>350204</code></td><td>Kaiyuan District</td><td>Retired</td><td>Fujian / Xiamen</td><td>1983–2002</td><td><code>350206</code> Huli District; <code>350203</code> Siming District</td></tr>
    <tr><td><code>350205</code></td><td>Xing Forestry District</td><td>Renamed</td><td>Fujian / Xiamen</td><td>1983–2002</td><td>code unchanged; now Haicang District</td></tr>
    <tr><td><code>350211</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Fujian / Xiamen</td><td>1983–1986</td><td>code unchanged; now Jimei District</td></tr>
    <tr><td><code>350221</code></td><td>Tong'an County</td><td>Retired</td><td>Fujian / Xiamen</td><td>1981–1995</td><td><code>350212</code> Tong'an District</td></tr>
    <tr><td><code>350321</code></td><td>Putian County</td><td>Retired</td><td>Fujian / Putian</td><td>1983–2001</td><td><code>350302</code> Chengxiang District; <code>350303</code> Hanjiang District; <code>350304</code> Licheng District; <code>350305</code> Xiuyu District</td></tr>
    <tr><td><code>350402</code></td><td>Meilie District</td><td>Retired</td><td>Fujian / Sanming</td><td>1983–2020</td><td><code>350404</code> Sanyuan District</td></tr>
    <tr><td><code>350403</code></td><td>Sanyuan District</td><td>Retired</td><td>Fujian / Sanming</td><td>1983–2020</td><td><code>350404</code> Sanyuan District</td></tr>
    <tr><td><code>350420</code></td><td>Yong'an</td><td>Retired</td><td>Fujian / Sanming</td><td>1984–1985</td><td><code>359001</code> Yong'an</td></tr>
    <tr><td><code>350422</code></td><td>Yong'an County</td><td>Retired</td><td>Fujian / Sanming</td><td>1983</td><td><code>350420</code> Yong'an</td></tr>
    <tr><td><code>350427</code></td><td>Sha County</td><td>Retired</td><td>Fujian / Sanming</td><td>1983–2020</td><td><code>350405</code> Shaxian District</td></tr>
    <tr><td><code>350522</code></td><td>Jinjiang County</td><td>Retired</td><td>Fujian / Quanzhou</td><td>1985–1991</td><td><code>359002</code> Shishi; <code>350582</code> Jinjiang</td></tr>
    <tr><td><code>350523</code></td><td>Nan'an County</td><td>Retired</td><td>Fujian / Quanzhou</td><td>1985–1992</td><td><code>350583</code> Nan'an</td></tr>
    <tr><td><code>350621</code></td><td>Longhai County</td><td>Retired</td><td>Fujian / Zhangzhou</td><td>1985–1992</td><td><code>350681</code> Longhai</td></tr>
    <tr><td><code>350625</code></td><td>Zhangtai County</td><td>Retired</td><td>Fujian / Zhangzhou</td><td>1985–2020</td><td><code>350605</code> Zhangtai District</td></tr>
    <tr><td><code>350681</code></td><td>Longhai</td><td>Retired</td><td>Fujian / Zhangzhou</td><td>1993–2020</td><td><code>350603</code> Longwen District; <code>350604</code> Longhai District</td></tr>
    <tr><td><code>350784</code></td><td>Jianyang</td><td>Retired</td><td>Fujian / Nanping</td><td>1994–2013</td><td><code>350703</code> Jianyang District</td></tr>
    <tr><td><code>350822</code></td><td>Yongding County</td><td>Retired</td><td>Fujian / Longyan</td><td>1996–2013</td><td><code>350803</code> Yongding District</td></tr>
    <tr><td><code>352100</code></td><td>Jianyang Prefecture</td><td>Renamed</td><td>Fujian</td><td>1981–1987</td><td>code unchanged; now Jianyang Prefecture</td></tr>
    <tr><td><code>352100</code></td><td>Nanping Prefecture</td><td>Retired</td><td>Fujian</td><td>1988–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>352101</code></td><td>Nanping</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Nanping</td></tr>
    <tr><td><code>352101</code></td><td>Nanping</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1993</td><td><code>350702</code> Yanping District</td></tr>
    <tr><td><code>352102</code></td><td>Shaowu</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1983–1987</td><td>code unchanged; now Shaowu</td></tr>
    <tr><td><code>352102</code></td><td>Shaowu</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1993</td><td><code>350781</code> Shaowu</td></tr>
    <tr><td><code>352103</code></td><td>Wuyishan</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1989–1993</td><td><code>350782</code> Wuyishan</td></tr>
    <tr><td><code>352104</code></td><td>Jian'ou</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1992–1993</td><td><code>350783</code> Jian'ou</td></tr>
    <tr><td><code>352121</code></td><td>Shunchang County</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Shunchang County</td></tr>
    <tr><td><code>352121</code></td><td>Shunchang County</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1993</td><td><code>350721</code> Shunchang County</td></tr>
    <tr><td><code>352122</code></td><td>Jianyang County</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Jianyang County</td></tr>
    <tr><td><code>352122</code></td><td>Jianyang County</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1993</td><td><code>350784</code> Jianyang</td></tr>
    <tr><td><code>352123</code></td><td>Jian'ou County</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Jian'ou County</td></tr>
    <tr><td><code>352123</code></td><td>Jian'ou County</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1991</td><td><code>352104</code> Jian'ou</td></tr>
    <tr><td><code>352124</code></td><td>Pucheng County</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Pucheng County</td></tr>
    <tr><td><code>352124</code></td><td>Pucheng County</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1993</td><td><code>350722</code> Pucheng County</td></tr>
    <tr><td><code>352125</code></td><td>Shaowu County</td><td>Retired</td><td>Fujian / Jianyang Prefecture</td><td>1981–1982</td><td><code>352102</code> Shaowu</td></tr>
    <tr><td><code>352126</code></td><td>Chong'an County</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Chong'an County</td></tr>
    <tr><td><code>352126</code></td><td>Chong'an County</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988</td><td><code>352103</code> Wuyishan</td></tr>
    <tr><td><code>352127</code></td><td>Guangze County</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Guangze County</td></tr>
    <tr><td><code>352127</code></td><td>Guangze County</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1993</td><td><code>350723</code> Guangze County</td></tr>
    <tr><td><code>352128</code></td><td>Songxi County</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Songxi County</td></tr>
    <tr><td><code>352128</code></td><td>Songxi County</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1993</td><td><code>350724</code> Songxi County</td></tr>
    <tr><td><code>352129</code></td><td>Zhenghe County</td><td>Renamed</td><td>Fujian / Jianyang Prefecture</td><td>1981–1987</td><td>code unchanged; now Zhenghe County</td></tr>
    <tr><td><code>352129</code></td><td>Zhenghe County</td><td>Retired</td><td>Fujian / Nanping Prefecture</td><td>1988–1993</td><td><code>350725</code> Zhenghe County</td></tr>
    <tr><td><code>352200</code></td><td>Ningde Prefecture</td><td>Retired</td><td>Fujian</td><td>1981–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>352201</code></td><td>Ningde</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1988–1998</td><td><code>350902</code> Jiaocheng District</td></tr>
    <tr><td><code>352202</code></td><td>Fu'an</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1989–1998</td><td><code>350981</code> Fu'an</td></tr>
    <tr><td><code>352203</code></td><td>Fuding</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1995–1998</td><td><code>350982</code> Fuding</td></tr>
    <tr><td><code>352221</code></td><td>Ningde County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1987</td><td><code>352201</code> Ningde</td></tr>
    <tr><td><code>352222</code></td><td>Lianjiang County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1982</td><td><code>350122</code> Lianjiang County</td></tr>
    <tr><td><code>352223</code></td><td>Luoyuan County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1982</td><td><code>350123</code> Luoyuan County</td></tr>
    <tr><td><code>352224</code></td><td>Fuding County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1994</td><td><code>352203</code> Fuding</td></tr>
    <tr><td><code>352225</code></td><td>Xiapu County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1998</td><td><code>350921</code> Xiapu County</td></tr>
    <tr><td><code>352226</code></td><td>Fu'an County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1988</td><td><code>352202</code> Fu'an</td></tr>
    <tr><td><code>352227</code></td><td>Gutian County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1998</td><td><code>350922</code> Gutian County</td></tr>
    <tr><td><code>352228</code></td><td>Pingnan County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1998</td><td><code>350923</code> Pingnan County</td></tr>
    <tr><td><code>352229</code></td><td>Shouning County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1998</td><td><code>350924</code> Shouning County</td></tr>
    <tr><td><code>352230</code></td><td>Zhouning County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1998</td><td><code>350925</code> Zhouning County</td></tr>
    <tr><td><code>352231</code></td><td>Zherong County</td><td>Retired</td><td>Fujian / Ningde Prefecture</td><td>1981–1998</td><td><code>350926</code> Zherong County</td></tr>
    <tr><td><code>352300</code></td><td>Putian Prefecture</td><td>Retired</td><td>Fujian</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>352321</code></td><td>Minqing County</td><td>Retired</td><td>Fujian / Putian Prefecture</td><td>1981–1982</td><td><code>350124</code> Minqing County</td></tr>
    <tr><td><code>352322</code></td><td>Yongtai County</td><td>Retired</td><td>Fujian / Putian Prefecture</td><td>1981–1982</td><td><code>350125</code> Yongtai County</td></tr>
    <tr><td><code>352323</code></td><td>Changle County</td><td>Retired</td><td>Fujian / Putian Prefecture</td><td>1981–1982</td><td><code>350126</code> Changle County</td></tr>
    <tr><td><code>352324</code></td><td>Fuqing County</td><td>Retired</td><td>Fujian / Putian Prefecture</td><td>1981–1982</td><td><code>350127</code> Fuqing County</td></tr>
    <tr><td><code>352325</code></td><td>Pingtan County</td><td>Retired</td><td>Fujian / Putian Prefecture</td><td>1981–1982</td><td><code>350128</code> Pingtan County</td></tr>
    <tr><td><code>352326</code></td><td>Putian County</td><td>Retired</td><td>Fujian / Putian Prefecture</td><td>1981–1982</td><td><code>350302</code> Chengxiang District; <code>350303</code> Hanjiang District; <code>350321</code> Putian County</td></tr>
    <tr><td><code>352327</code></td><td>Xianyou County</td><td>Retired</td><td>Fujian / Putian Prefecture</td><td>1981–1982</td><td><code>350322</code> Xianyou County</td></tr>
    <tr><td><code>352400</code></td><td>Jinjiang Prefecture</td><td>Retired</td><td>Fujian</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>352401</code></td><td>Quanzhou</td><td>Retired</td><td>Fujian / Jinjiang Prefecture</td><td>1981–1984</td><td><code>350502</code> Licheng District</td></tr>
    <tr><td><code>352421</code></td><td>Hui'an County</td><td>Retired</td><td>Fujian / Jinjiang Prefecture</td><td>1981–1984</td><td><code>350521</code> Hui'an County</td></tr>
    <tr><td><code>352422</code></td><td>Jinjiang County</td><td>Retired</td><td>Fujian / Jinjiang Prefecture</td><td>1981–1984</td><td><code>350522</code> Jinjiang County</td></tr>
    <tr><td><code>352423</code></td><td>Nan'an County</td><td>Retired</td><td>Fujian / Jinjiang Prefecture</td><td>1981–1984</td><td><code>350523</code> Nan'an County</td></tr>
    <tr><td><code>352424</code></td><td>Anxi County</td><td>Retired</td><td>Fujian / Jinjiang Prefecture</td><td>1981–1984</td><td><code>350524</code> Anxi County</td></tr>
    <tr><td><code>352425</code></td><td>Yongchun County</td><td>Retired</td><td>Fujian / Jinjiang Prefecture</td><td>1981–1984</td><td><code>350525</code> Yongchun County</td></tr>
    <tr><td><code>352426</code></td><td>Dehua County</td><td>Retired</td><td>Fujian / Jinjiang Prefecture</td><td>1981–1984</td><td><code>350526</code> Dehua County</td></tr>
    <tr><td><code>352427</code></td><td>Jinmen County</td><td>Retired</td><td>Fujian / Jinjiang Prefecture</td><td>1981–1984</td><td><code>350527</code> Jinmen County</td></tr>
    <tr><td><code>352500</code></td><td>Longxi Prefecture</td><td>Retired</td><td>Fujian</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>352501</code></td><td>Zhangzhou</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350602</code> Xiangcheng District</td></tr>
    <tr><td><code>352521</code></td><td>Longhai County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350621</code> Longhai County</td></tr>
    <tr><td><code>352522</code></td><td>Yunxiao County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350622</code> Yunxiao County</td></tr>
    <tr><td><code>352523</code></td><td>Zhangpu County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350623</code> Zhangpu County</td></tr>
    <tr><td><code>352524</code></td><td>Zhao'an County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350624</code> Zhao'an County</td></tr>
    <tr><td><code>352525</code></td><td>Zhangtai County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350625</code> Zhangtai County</td></tr>
    <tr><td><code>352526</code></td><td>Dongshan County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350626</code> Dongshan County</td></tr>
    <tr><td><code>352527</code></td><td>Nanjing County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350627</code> Nanjing County</td></tr>
    <tr><td><code>352528</code></td><td>Pinghe County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350628</code> Pinghe County</td></tr>
    <tr><td><code>352529</code></td><td>Hua'an County</td><td>Retired</td><td>Fujian / Longxi Prefecture</td><td>1981–1984</td><td><code>350629</code> Hua'an County</td></tr>
    <tr><td><code>352600</code></td><td>Longyan Prefecture</td><td>Retired</td><td>Fujian</td><td>1981–1995</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>352601</code></td><td>Longyan</td><td>Retired</td><td>Fujian / Longyan Prefecture</td><td>1981–1995</td><td><code>350802</code> Xinluo District</td></tr>
    <tr><td><code>352602</code></td><td>Zhangping</td><td>Retired</td><td>Fujian / Longyan Prefecture</td><td>1990–1995</td><td><code>350881</code> Zhangping</td></tr>
    <tr><td><code>352622</code></td><td>Changting County</td><td>Retired</td><td>Fujian / Longyan Prefecture</td><td>1981–1995</td><td><code>350821</code> Changting County</td></tr>
    <tr><td><code>352623</code></td><td>Yongding County</td><td>Retired</td><td>Fujian / Longyan Prefecture</td><td>1981–1995</td><td><code>350822</code> Yongding County</td></tr>
    <tr><td><code>352624</code></td><td>Shanghang County</td><td>Retired</td><td>Fujian / Longyan Prefecture</td><td>1981–1995</td><td><code>350823</code> Shanghang County</td></tr>
    <tr><td><code>352625</code></td><td>Wuping County</td><td>Retired</td><td>Fujian / Longyan Prefecture</td><td>1981–1995</td><td><code>350824</code> Wuping County</td></tr>
    <tr><td><code>352626</code></td><td>Zhangping County</td><td>Retired</td><td>Fujian / Longyan Prefecture</td><td>1981–1989</td><td><code>352602</code> Zhangping</td></tr>
    <tr><td><code>352627</code></td><td>Liancheng County</td><td>Retired</td><td>Fujian / Longyan Prefecture</td><td>1981–1995</td><td><code>350825</code> Liancheng County</td></tr>
    <tr><td><code>352700</code></td><td>Sanming Prefecture</td><td>Retired</td><td>Fujian</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>352701</code></td><td>Sanming</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350402</code> Meilie District; <code>350403</code> Sanyuan District</td></tr>
    <tr><td><code>352721</code></td><td>Mingxi County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350421</code> Mingxi County</td></tr>
    <tr><td><code>352722</code></td><td>Yong'an County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350422</code> Yong'an County</td></tr>
    <tr><td><code>352723</code></td><td>Qingliu County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350423</code> Qingliu County</td></tr>
    <tr><td><code>352724</code></td><td>Ninghua County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350424</code> Ninghua County</td></tr>
    <tr><td><code>352725</code></td><td>Datian County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350425</code> Datian County</td></tr>
    <tr><td><code>352726</code></td><td>Youxi County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350426</code> Youxi County</td></tr>
    <tr><td><code>352727</code></td><td>Sha County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350402</code> Meilie District; <code>350427</code> Sha County</td></tr>
    <tr><td><code>352728</code></td><td>Jiangle County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350428</code> Jiangle County</td></tr>
    <tr><td><code>352729</code></td><td>Taining County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350429</code> Taining County</td></tr>
    <tr><td><code>352730</code></td><td>Jianning County</td><td>Retired</td><td>Fujian / Sanming Prefecture</td><td>1981–1982</td><td><code>350430</code> Jianning County</td></tr>
    <tr><td><code>359001</code></td><td>Yong'an</td><td>Retired</td><td>Fujian</td><td>1986–1989</td><td><code>350481</code> Yong'an</td></tr>
    <tr><td><code>359002</code></td><td>Shishi</td><td>Retired</td><td>Fujian</td><td>1987–1989</td><td><code>350581</code> Shishi</td></tr>
    <tr><td><code>360105</code></td><td>Wanli District</td><td>Retired</td><td>Jiangxi / Nanchang</td><td>1983–2018</td><td><code>360112</code> Xinjian District</td></tr>
    <tr><td><code>360111</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Jiangxi / Nanchang</td><td>1983–2001</td><td>code unchanged; now Qingshanhu District</td></tr>
    <tr><td><code>360122</code></td><td>Xinjian County</td><td>Retired</td><td>Jiangxi / Nanchang</td><td>1981–2014</td><td><code>360112</code> Xinjian District</td></tr>
    <tr><td><code>360211</code></td><td>Ehu District</td><td>Retired</td><td>Jiangxi / Jingdezhen</td><td>1983–1987</td><td><code>360222</code> Fuliang County</td></tr>
    <tr><td><code>360212</code></td><td>Jiaotan District</td><td>Retired</td><td>Jiangxi / Jingdezhen</td><td>1983–1987</td><td><code>360222</code> Fuliang County</td></tr>
    <tr><td><code>360221</code></td><td>Leping County</td><td>Retired</td><td>Jiangxi / Jingdezhen</td><td>1983–1991</td><td><code>360281</code> Leping</td></tr>
    <tr><td><code>360302</code></td><td>Chengguan District</td><td>Renamed</td><td>Jiangxi / Pingxiang</td><td>1983–1992</td><td>code unchanged; now Anyuan District</td></tr>
    <tr><td><code>360311</code></td><td>Shangli District</td><td>Retired</td><td>Jiangxi / Pingxiang</td><td>1983–1996</td><td><code>360322</code> Shangli County</td></tr>
    <tr><td><code>360312</code></td><td>Luxi District</td><td>Retired</td><td>Jiangxi / Pingxiang</td><td>1983–1996</td><td><code>360323</code> Luxi County</td></tr>
    <tr><td><code>360402</code></td><td>Lushan District</td><td>Renamed</td><td>Jiangxi / Jiujiang</td><td>1983–2015</td><td>code unchanged; now Lianxi District</td></tr>
    <tr><td><code>360411</code></td><td>Jiaoqu District</td><td>Retired</td><td>Jiangxi / Jiujiang</td><td>1983</td><td><code>360402</code> Lianxi District</td></tr>
    <tr><td><code>360421</code></td><td>Jiujiang County</td><td>Retired</td><td>Jiangxi / Jiujiang</td><td>1983–2016</td><td><code>360404</code> Chaisang District</td></tr>
    <tr><td><code>360422</code></td><td>Ruichang County</td><td>Retired</td><td>Jiangxi / Jiujiang</td><td>1983–1988</td><td><code>369001</code> Ruichang</td></tr>
    <tr><td><code>360427</code></td><td>Xingzi County</td><td>Retired</td><td>Jiangxi / Jiujiang</td><td>1983–2015</td><td><code>360482</code> Gongqingcheng; <code>360483</code> Lushan</td></tr>
    <tr><td><code>360621</code></td><td>Guixi County</td><td>Retired</td><td>Jiangxi / Yingtan</td><td>1983–1995</td><td><code>360681</code> Guixi</td></tr>
    <tr><td><code>360622</code></td><td>Yujiang County</td><td>Retired</td><td>Jiangxi / Yingtan</td><td>1983–2017</td><td><code>360603</code> Yujiang District</td></tr>
    <tr><td><code>360721</code></td><td>Gan County</td><td>Retired</td><td>Jiangxi / Ganzhou</td><td>1998–2015</td><td><code>360704</code> Ganxian District</td></tr>
    <tr><td><code>360727</code></td><td>Longnan County</td><td>Retired</td><td>Jiangxi / Ganzhou</td><td>1998–2019</td><td><code>360783</code> Longnan</td></tr>
    <tr><td><code>360782</code></td><td>Nankang</td><td>Retired</td><td>Jiangxi / Ganzhou</td><td>1998–2012</td><td><code>360702</code> Zhanggong District; <code>360703</code> Nankang District</td></tr>
    <tr><td><code>361029</code></td><td>Dongxiang County</td><td>Retired</td><td>Jiangxi / Fuzhou</td><td>2000–2015</td><td><code>361003</code> Dongxiang District</td></tr>
    <tr><td><code>361121</code></td><td>Shangrao County</td><td>Retired</td><td>Jiangxi / Shangrao</td><td>2000–2018</td><td><code>361104</code> Guangxin District</td></tr>
    <tr><td><code>361122</code></td><td>Guangfeng County</td><td>Retired</td><td>Jiangxi / Shangrao</td><td>2000–2014</td><td><code>361103</code> Guangfeng District</td></tr>
    <tr><td><code>361128</code></td><td>Boyang County</td><td>Renamed</td><td>Jiangxi / Shangrao</td><td>2000–2002</td><td>code unchanged; now Poyang County</td></tr>
    <tr><td><code>362100</code></td><td>Ganzhou Prefecture</td><td>Retired</td><td>Jiangxi</td><td>1981–1997</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>362101</code></td><td>Ganzhou</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360702</code> Zhanggong District</td></tr>
    <tr><td><code>362102</code></td><td>Ruijin</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1994–1997</td><td><code>360781</code> Ruijin</td></tr>
    <tr><td><code>362103</code></td><td>Nankang</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1995–1997</td><td><code>360782</code> Nankang</td></tr>
    <tr><td><code>362121</code></td><td>Gan County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360721</code> Gan County</td></tr>
    <tr><td><code>362122</code></td><td>Nankang County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1994</td><td><code>362103</code> Nankang</td></tr>
    <tr><td><code>362123</code></td><td>Xinfeng County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360722</code> Xinfeng County</td></tr>
    <tr><td><code>362124</code></td><td>Dayu County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360723</code> Dayu County</td></tr>
    <tr><td><code>362125</code></td><td>Shangyou County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360724</code> Shangyou County</td></tr>
    <tr><td><code>362126</code></td><td>Chongyi County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360725</code> Chongyi County</td></tr>
    <tr><td><code>362127</code></td><td>Anyuan County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360726</code> Anyuan County</td></tr>
    <tr><td><code>362128</code></td><td>Longnan County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360727</code> Longnan County</td></tr>
    <tr><td><code>362129</code></td><td>Dingnan County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360728</code> Dingnan County</td></tr>
    <tr><td><code>362130</code></td><td>Quannan County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360729</code> Quannan County</td></tr>
    <tr><td><code>362131</code></td><td>Ningdou County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360730</code> Ningdou County</td></tr>
    <tr><td><code>362132</code></td><td>Yudou County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360731</code> Yudou County</td></tr>
    <tr><td><code>362133</code></td><td>Xingguo County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360732</code> Xingguo County</td></tr>
    <tr><td><code>362134</code></td><td>Ruijin County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1993</td><td><code>362102</code> Ruijin</td></tr>
    <tr><td><code>362135</code></td><td>Huichang County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360733</code> Huichang County</td></tr>
    <tr><td><code>362136</code></td><td>Xunwu County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360734</code> Xunwu County</td></tr>
    <tr><td><code>362137</code></td><td>Shicheng County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1997</td><td><code>360735</code> Shicheng County</td></tr>
    <tr><td><code>362138</code></td><td>Guangchang County</td><td>Retired</td><td>Jiangxi / Ganzhou Prefecture</td><td>1981–1982</td><td><code>362532</code> Guangchang County</td></tr>
    <tr><td><code>362200</code></td><td>Yichun Prefecture</td><td>Retired</td><td>Jiangxi</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>362201</code></td><td>Yichun</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1999</td><td><code>360902</code> Yuanzhou District</td></tr>
    <tr><td><code>362202</code></td><td>Fengcheng</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1988–1999</td><td><code>360981</code> Fengcheng</td></tr>
    <tr><td><code>362203</code></td><td>Zhangshu</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1988–1999</td><td><code>360982</code> Zhangshu</td></tr>
    <tr><td><code>362204</code></td><td>Gao'an</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1993–1999</td><td><code>360983</code> Gao'an</td></tr>
    <tr><td><code>362221</code></td><td>Fengcheng County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1987</td><td><code>362202</code> Fengcheng</td></tr>
    <tr><td><code>362222</code></td><td>Gao'an County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1992</td><td><code>362204</code> Gao'an</td></tr>
    <tr><td><code>362223</code></td><td>Qingjiang County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1987</td><td><code>362203</code> Zhangshu</td></tr>
    <tr><td><code>362224</code></td><td>Xinyu County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1982</td><td><code>360502</code> Yushui District</td></tr>
    <tr><td><code>362225</code></td><td>Yichun County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1984</td><td><code>362201</code> Yichun</td></tr>
    <tr><td><code>362226</code></td><td>Fengxin County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1999</td><td><code>360921</code> Fengxin County</td></tr>
    <tr><td><code>362227</code></td><td>Wanzai County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1999</td><td><code>360922</code> Wanzai County</td></tr>
    <tr><td><code>362228</code></td><td>Shanggao County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1999</td><td><code>360923</code> Shanggao County</td></tr>
    <tr><td><code>362229</code></td><td>Yifeng County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1999</td><td><code>360924</code> Yifeng County</td></tr>
    <tr><td><code>362230</code></td><td>Fenyi County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1982</td><td><code>360521</code> Fenyi County</td></tr>
    <tr><td><code>362231</code></td><td>Anyi County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1982</td><td><code>360123</code> Anyi County</td></tr>
    <tr><td><code>362232</code></td><td>Jing'an County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1999</td><td><code>360925</code> Jing'an County</td></tr>
    <tr><td><code>362233</code></td><td>Tonggu County</td><td>Retired</td><td>Jiangxi / Yichun Prefecture</td><td>1981–1999</td><td><code>360926</code> Tonggu County</td></tr>
    <tr><td><code>362300</code></td><td>Shangrao Prefecture</td><td>Retired</td><td>Jiangxi</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>362301</code></td><td>Shangrao</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361102</code> Xinzhou District</td></tr>
    <tr><td><code>362302</code></td><td>Yingtan</td><td>Renamed</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1982</td><td>code unchanged; now Yingtan</td></tr>
    <tr><td><code>362302</code></td><td>Dexing</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1990–1999</td><td><code>361181</code> Dexing</td></tr>
    <tr><td><code>362321</code></td><td>Shangrao County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361121</code> Shangrao County</td></tr>
    <tr><td><code>362322</code></td><td>Guangfeng County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361122</code> Guangfeng County</td></tr>
    <tr><td><code>362323</code></td><td>Yushan County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361123</code> Yushan County</td></tr>
    <tr><td><code>362324</code></td><td>Yanshan County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361124</code> Yanshan County</td></tr>
    <tr><td><code>362325</code></td><td>Hengfeng County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361125</code> Hengfeng County</td></tr>
    <tr><td><code>362326</code></td><td>Yiyang County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361126</code> Yiyang County</td></tr>
    <tr><td><code>362327</code></td><td>Guixi County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1982</td><td><code>360621</code> Guixi County</td></tr>
    <tr><td><code>362328</code></td><td>Yujiang County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1982</td><td><code>360622</code> Yujiang County</td></tr>
    <tr><td><code>362329</code></td><td>Yugan County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361127</code> Yugan County</td></tr>
    <tr><td><code>362330</code></td><td>Boyang County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>360202</code> Changjiang District; <code>361128</code> Poyang County</td></tr>
    <tr><td><code>362331</code></td><td>Wannian County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361129</code> Wannian County</td></tr>
    <tr><td><code>362332</code></td><td>Leping County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1982</td><td><code>360221</code> Leping County</td></tr>
    <tr><td><code>362333</code></td><td>Dexing County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1989</td><td><code>362302</code> Yingtan</td></tr>
    <tr><td><code>362334</code></td><td>Wuyuan County</td><td>Retired</td><td>Jiangxi / Shangrao Prefecture</td><td>1981–1999</td><td><code>361130</code> Wuyuan County</td></tr>
    <tr><td><code>362400</code></td><td>Ji'an Prefecture</td><td>Retired</td><td>Jiangxi</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>362401</code></td><td>Ji'an</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360802</code> Jizhou District; <code>360803</code> Qingyuan District</td></tr>
    <tr><td><code>362402</code></td><td>Jinggangshan</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1984–1999</td><td><code>360881</code> Jinggangshan</td></tr>
    <tr><td><code>362421</code></td><td>Ji'an County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360802</code> Jizhou District; <code>360803</code> Qingyuan District; <code>360821</code> Ji'an County</td></tr>
    <tr><td><code>362422</code></td><td>Jishui County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360803</code> Qingyuan District; <code>360822</code> Jishui County</td></tr>
    <tr><td><code>362423</code></td><td>Xiajiang County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360823</code> Xiajiang County</td></tr>
    <tr><td><code>362424</code></td><td>Xingan County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360824</code> Xingan County</td></tr>
    <tr><td><code>362425</code></td><td>Yongfeng County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360825</code> Yongfeng County</td></tr>
    <tr><td><code>362426</code></td><td>Taihe County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360826</code> Taihe County</td></tr>
    <tr><td><code>362427</code></td><td>Suichuan County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360827</code> Suichuan County</td></tr>
    <tr><td><code>362428</code></td><td>Wan'an County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360828</code> Wan'an County</td></tr>
    <tr><td><code>362429</code></td><td>Anfu County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360829</code> Anfu County</td></tr>
    <tr><td><code>362430</code></td><td>Yongxin County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360830</code> Yongxin County</td></tr>
    <tr><td><code>362431</code></td><td>Lianhua County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1991</td><td><code>360321</code> Lianhua County</td></tr>
    <tr><td><code>362432</code></td><td>Ninggang County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1999</td><td><code>360881</code> Jinggangshan</td></tr>
    <tr><td><code>362433</code></td><td>Jinggangshan County</td><td>Retired</td><td>Jiangxi / Ji'an Prefecture</td><td>1981–1983</td><td><code>362402</code> Jinggangshan</td></tr>
    <tr><td><code>362500</code></td><td>Fuzhou Prefecture</td><td>Retired</td><td>Jiangxi</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>362501</code></td><td>Fuzhou</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1986</td><td><code>362502</code> Linchuan</td></tr>
    <tr><td><code>362502</code></td><td>Linchuan</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1987–1999</td><td><code>361002</code> Linchuan District</td></tr>
    <tr><td><code>362521</code></td><td>Linchuan County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1986</td><td><code>362502</code> Linchuan</td></tr>
    <tr><td><code>362522</code></td><td>Nancheng County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361021</code> Nancheng County</td></tr>
    <tr><td><code>362523</code></td><td>Lichuan County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361022</code> Lichuan County</td></tr>
    <tr><td><code>362524</code></td><td>Nanfeng County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361023</code> Nanfeng County</td></tr>
    <tr><td><code>362525</code></td><td>Chongren County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361024</code> Chongren County</td></tr>
    <tr><td><code>362526</code></td><td>Le'an County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361025</code> Le'an County</td></tr>
    <tr><td><code>362527</code></td><td>Yihuang County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361026</code> Yihuang County</td></tr>
    <tr><td><code>362528</code></td><td>Jinxi County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361027</code> Jinxi County</td></tr>
    <tr><td><code>362529</code></td><td>Zixi County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361028</code> Zixi County</td></tr>
    <tr><td><code>362530</code></td><td>Jinxian County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1982</td><td><code>360124</code> Jinxian County</td></tr>
    <tr><td><code>362531</code></td><td>Dongxiang County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1981–1999</td><td><code>361029</code> Dongxiang County</td></tr>
    <tr><td><code>362532</code></td><td>Guangchang County</td><td>Retired</td><td>Jiangxi / Fuzhou Prefecture</td><td>1983–1999</td><td><code>361030</code> Guangchang County</td></tr>
    <tr><td><code>362600</code></td><td>Jiujiang Prefecture</td><td>Retired</td><td>Jiangxi</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>362621</code></td><td>Jiujiang County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360421</code> Jiujiang County</td></tr>
    <tr><td><code>362622</code></td><td>Ruichang County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360422</code> Ruichang County</td></tr>
    <tr><td><code>362623</code></td><td>Wuning County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360423</code> Wuning County</td></tr>
    <tr><td><code>362624</code></td><td>Xiushui County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360424</code> Xiushui County</td></tr>
    <tr><td><code>362625</code></td><td>Yongxiu County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360425</code> Yongxiu County</td></tr>
    <tr><td><code>362626</code></td><td>De'an County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360426</code> De'an County</td></tr>
    <tr><td><code>362627</code></td><td>Xingzi County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360427</code> Xingzi County</td></tr>
    <tr><td><code>362628</code></td><td>Douchang County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360428</code> Douchang County</td></tr>
    <tr><td><code>362629</code></td><td>Hukou County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360429</code> Hukou County</td></tr>
    <tr><td><code>362630</code></td><td>Pengze County</td><td>Retired</td><td>Jiangxi / Jiujiang Prefecture</td><td>1981–1982</td><td><code>360430</code> Pengze County</td></tr>
    <tr><td><code>369001</code></td><td>Ruichang</td><td>Retired</td><td>Jiangxi</td><td>1989</td><td><code>360481</code> Ruichang</td></tr>
    <tr><td><code>370111</code></td><td>Jiaoqu District</td><td>Retired</td><td>Shandong / Jinan</td><td>1983–1986</td><td><code>370102</code> Lixia District; <code>370103</code> Shizhong District; <code>370104</code> Huaiyin District; <code>370105</code> Tianqiao District; <code>370112</code> Licheng District</td></tr>
    <tr><td><code>370121</code></td><td>Licheng County</td><td>Retired</td><td>Shandong / Jinan</td><td>1981–1986</td><td><code>370112</code> Licheng District</td></tr>
    <tr><td><code>370122</code></td><td>Zhangqiu County</td><td>Retired</td><td>Shandong / Jinan</td><td>1981–1991</td><td><code>370181</code> Zhangqiu</td></tr>
    <tr><td><code>370123</code></td><td>Zhangqing County</td><td>Retired</td><td>Shandong / Jinan</td><td>1981–2000</td><td><code>370113</code> Zhangqing District</td></tr>
    <tr><td><code>370125</code></td><td>Jiyang County</td><td>Retired</td><td>Shandong / Jinan</td><td>1989–2017</td><td><code>370115</code> Jiyang District</td></tr>
    <tr><td><code>370181</code></td><td>Zhangqiu</td><td>Retired</td><td>Shandong / Jinan</td><td>1992–2015</td><td><code>370114</code> Zhangqiu District</td></tr>
    <tr><td><code>370204</code></td><td>Taidong District</td><td>Retired</td><td>Shandong / Qingdao</td><td>1983–1993</td><td><code>370203</code> Shibei District</td></tr>
    <tr><td><code>370205</code></td><td>Sifang District</td><td>Retired</td><td>Shandong / Qingdao</td><td>1983–2011</td><td><code>370203</code> Shibei District; <code>370203</code> Shibei District</td></tr>
    <tr><td><code>370206</code></td><td>Cangkou District</td><td>Retired</td><td>Shandong / Qingdao</td><td>1983–1993</td><td><code>370205</code> Sifang District; <code>370213</code> Licang District</td></tr>
    <tr><td><code>370221</code></td><td>Laoshan County</td><td>Retired</td><td>Shandong / Qingdao</td><td>1981–1987</td><td><code>370212</code> Laoshan District</td></tr>
    <tr><td><code>370222</code></td><td>Jimo County</td><td>Retired</td><td>Shandong / Qingdao</td><td>1981–1988</td><td><code>379013</code> Jimo</td></tr>
    <tr><td><code>370223</code></td><td>Jiaonan County</td><td>Retired</td><td>Shandong / Qingdao</td><td>1981–1989</td><td><code>370284</code> Jiaonan</td></tr>
    <tr><td><code>370224</code></td><td>Jiao County</td><td>Retired</td><td>Shandong / Qingdao</td><td>1981–1986</td><td><code>379006</code> Jiaozhou</td></tr>
    <tr><td><code>370225</code></td><td>Laixi County</td><td>Retired</td><td>Shandong / Qingdao</td><td>1983–1989</td><td><code>370285</code> Laixi</td></tr>
    <tr><td><code>370226</code></td><td>Pingdu County</td><td>Retired</td><td>Shandong / Qingdao</td><td>1983–1988</td><td><code>379014</code> Pingdu</td></tr>
    <tr><td><code>370282</code></td><td>Jimo</td><td>Retired</td><td>Shandong / Qingdao</td><td>1990–2016</td><td><code>370215</code> Jimo District</td></tr>
    <tr><td><code>370284</code></td><td>Jiaonan</td><td>Retired</td><td>Shandong / Qingdao</td><td>1990–2011</td><td><code>370211</code> Huangdao District; <code>370211</code> Huangdao District; <code>370211</code> Huangdao District</td></tr>
    <tr><td><code>370421</code></td><td>Teng County</td><td>Retired</td><td>Shandong / Zaozhuang</td><td>1981–1987</td><td><code>379010</code> Tengzhou</td></tr>
    <tr><td><code>370504</code></td><td>Niuzhuang District</td><td>Retired</td><td>Shandong / Dongying</td><td>1983–1986</td><td><code>370502</code> Dongying District</td></tr>
    <tr><td><code>370521</code></td><td>Kenli County</td><td>Retired</td><td>Shandong / Dongying</td><td>1982–2015</td><td><code>370505</code> Kenli District</td></tr>
    <tr><td><code>370620</code></td><td>Weihai</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1986</td><td><code>371002</code> Huancui District</td></tr>
    <tr><td><code>370622</code></td><td>Penglai County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1990</td><td><code>370684</code> Penglai</td></tr>
    <tr><td><code>370623</code></td><td>Huang County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1985</td><td><code>379002</code> Longkou</td></tr>
    <tr><td><code>370624</code></td><td>Zhaoyuan County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1990</td><td><code>370685</code> Zhaoyuan</td></tr>
    <tr><td><code>370625</code></td><td>Ye County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1987</td><td><code>379009</code> Laizhou</td></tr>
    <tr><td><code>370627</code></td><td>Laiyang County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1986</td><td><code>379008</code> Laiyang</td></tr>
    <tr><td><code>370628</code></td><td>Qixia County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1994</td><td><code>370686</code> Qixia</td></tr>
    <tr><td><code>370629</code></td><td>Haiyang County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1995</td><td><code>370687</code> Haiyang</td></tr>
    <tr><td><code>370630</code></td><td>Rushan County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1986</td><td><code>371021</code> Rushan County</td></tr>
    <tr><td><code>370631</code></td><td>Muping County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1993</td><td><code>370612</code> Muping District; <code>370613</code> Laishan District</td></tr>
    <tr><td><code>370632</code></td><td>Wendeng County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1986</td><td><code>371022</code> Wendeng County</td></tr>
    <tr><td><code>370633</code></td><td>Rongcheng County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–1986</td><td><code>371023</code> Rongcheng County</td></tr>
    <tr><td><code>370634</code></td><td>Zhangdao County</td><td>Retired</td><td>Shandong / Yantai</td><td>1983–2019</td><td><code>370614</code> Penglai District</td></tr>
    <tr><td><code>370684</code></td><td>Penglai</td><td>Retired</td><td>Shandong / Yantai</td><td>1991–2019</td><td><code>370614</code> Penglai District</td></tr>
    <tr><td><code>370719</code></td><td>Qingzhou</td><td>Retired</td><td>Shandong / Weifang</td><td>1986</td><td><code>379001</code> Qingzhou</td></tr>
    <tr><td><code>370721</code></td><td>Yidou County</td><td>Retired</td><td>Shandong / Weifang</td><td>1983–1985</td><td><code>370719</code> Qingzhou</td></tr>
    <tr><td><code>370722</code></td><td>Anqiu County</td><td>Retired</td><td>Shandong / Weifang</td><td>1983–1993</td><td><code>370784</code> Anqiu</td></tr>
    <tr><td><code>370723</code></td><td>Shouguang County</td><td>Retired</td><td>Shandong / Weifang</td><td>1983–1992</td><td><code>370783</code> Shouguang</td></tr>
    <tr><td><code>370726</code></td><td>Changyi County</td><td>Retired</td><td>Shandong / Weifang</td><td>1983–1993</td><td><code>370786</code> Changyi</td></tr>
    <tr><td><code>370727</code></td><td>Gaomi County</td><td>Retired</td><td>Shandong / Weifang</td><td>1983–1993</td><td><code>370785</code> Gaomi</td></tr>
    <tr><td><code>370728</code></td><td>Zhucheng County</td><td>Retired</td><td>Shandong / Weifang</td><td>1983–1986</td><td><code>379007</code> Zhucheng</td></tr>
    <tr><td><code>370729</code></td><td>Wulian County</td><td>Retired</td><td>Shandong / Weifang</td><td>1983–1991</td><td><code>371121</code> Wulian County</td></tr>
    <tr><td><code>370802</code></td><td>Shizhong District</td><td>Retired</td><td>Shandong / Jining</td><td>1983–2012</td><td><code>370811</code> Rencheng District</td></tr>
    <tr><td><code>370811</code></td><td>Shijiao District</td><td>Renamed</td><td>Shandong / Jining</td><td>1983–1992</td><td>code unchanged; now Rencheng District</td></tr>
    <tr><td><code>370819</code></td><td>Qufu</td><td>Retired</td><td>Shandong / Jining</td><td>1986</td><td><code>379003</code> Qufu</td></tr>
    <tr><td><code>370822</code></td><td>Yanzhou County</td><td>Retired</td><td>Shandong / Jining</td><td>1983–1991</td><td><code>370882</code> Yanzhou</td></tr>
    <tr><td><code>370823</code></td><td>Qufu County</td><td>Retired</td><td>Shandong / Jining</td><td>1983–1985</td><td><code>370819</code> Qufu</td></tr>
    <tr><td><code>370825</code></td><td>Zou County</td><td>Retired</td><td>Shandong / Jining</td><td>1983–1991</td><td><code>370883</code> Zoucheng</td></tr>
    <tr><td><code>370882</code></td><td>Yanzhou</td><td>Retired</td><td>Shandong / Jining</td><td>1992–2012</td><td><code>370812</code> Yanzhou District</td></tr>
    <tr><td><code>370911</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Shandong / Tai'an</td><td>1985–1999</td><td>code unchanged; now Daiyue District</td></tr>
    <tr><td><code>370919</code></td><td>Laiwu</td><td>Retired</td><td>Shandong / Tai'an</td><td>1985</td><td><code>379004</code> Laiwu</td></tr>
    <tr><td><code>370920</code></td><td>Xintai</td><td>Retired</td><td>Shandong / Tai'an</td><td>1985</td><td><code>379005</code> Xintai</td></tr>
    <tr><td><code>370922</code></td><td>Feicheng County</td><td>Retired</td><td>Shandong / Tai'an</td><td>1985–1991</td><td><code>370983</code> Feicheng</td></tr>
    <tr><td><code>370981</code></td><td>Laiwu</td><td>Retired</td><td>Shandong / Tai'an</td><td>1990–1991</td><td><code>371202</code> Laicheng District; <code>371203</code> Gangcheng District</td></tr>
    <tr><td><code>371021</code></td><td>Rushan County</td><td>Retired</td><td>Shandong / Weihai</td><td>1987–1992</td><td><code>371083</code> Rushan</td></tr>
    <tr><td><code>371022</code></td><td>Wendeng County</td><td>Retired</td><td>Shandong / Weihai</td><td>1987</td><td><code>379011</code> Wendeng</td></tr>
    <tr><td><code>371023</code></td><td>Rongcheng County</td><td>Retired</td><td>Shandong / Weihai</td><td>1987</td><td><code>379012</code> Rongcheng</td></tr>
    <tr><td><code>371081</code></td><td>Wendeng</td><td>Retired</td><td>Shandong / Weihai</td><td>1990–2013</td><td><code>371002</code> Huancui District; <code>371003</code> Wendeng District</td></tr>
    <tr><td><code>371200</code></td><td>Laiwu</td><td>Retired</td><td>Shandong</td><td>1992–2017</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>371202</code></td><td>Laicheng District</td><td>Retired</td><td>Shandong / Laiwu</td><td>1992–2017</td><td><code>371203</code> Gangcheng District; <code>370116</code> Laiwu District</td></tr>
    <tr><td><code>371203</code></td><td>Gangcheng District</td><td>Retired</td><td>Shandong / Laiwu</td><td>1992–2017</td><td><code>370117</code> Gangcheng District</td></tr>
    <tr><td><code>371324</code></td><td>Cangshan County</td><td>Renamed</td><td>Shandong / Linyi</td><td>1994–2013</td><td>code unchanged; now Lanling County</td></tr>
    <tr><td><code>371421</code></td><td>Ling County</td><td>Retired</td><td>Shandong / Dezhou</td><td>1994–2013</td><td><code>371403</code> Lingcheng District</td></tr>
    <tr><td><code>371523</code></td><td>Chiping County</td><td>Retired</td><td>Shandong / Liaocheng</td><td>1997–2018</td><td><code>371503</code> Chiping District</td></tr>
    <tr><td><code>371624</code></td><td>Zhanhua County</td><td>Retired</td><td>Shandong / Binzhou</td><td>2000–2013</td><td><code>371603</code> Zhanhua District</td></tr>
    <tr><td><code>371626</code></td><td>Zouping County</td><td>Retired</td><td>Shandong / Binzhou</td><td>2000–2017</td><td><code>371681</code> Zouping</td></tr>
    <tr><td><code>371727</code></td><td>Dingtao County</td><td>Retired</td><td>Shandong / Heze</td><td>2000–2015</td><td><code>371703</code> Dingtao District</td></tr>
    <tr><td><code>372100</code></td><td>Yantai Prefecture</td><td>Retired</td><td>Shandong</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>372101</code></td><td>Yantai</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370602</code> Zhifu District</td></tr>
    <tr><td><code>372102</code></td><td>Weihai</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370620</code> Weihai</td></tr>
    <tr><td><code>372121</code></td><td>Fushan County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370611</code> Fushan District</td></tr>
    <tr><td><code>372122</code></td><td>Penglai County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370622</code> Penglai County</td></tr>
    <tr><td><code>372123</code></td><td>Huang County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370623</code> Huang County</td></tr>
    <tr><td><code>372124</code></td><td>Zhaoyuan County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370624</code> Zhaoyuan County</td></tr>
    <tr><td><code>372125</code></td><td>Ye County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370625</code> Ye County</td></tr>
    <tr><td><code>372126</code></td><td>Laixi County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370225</code> Laixi County</td></tr>
    <tr><td><code>372127</code></td><td>Laiyang County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370627</code> Laiyang County</td></tr>
    <tr><td><code>372128</code></td><td>Qixia County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370628</code> Qixia County</td></tr>
    <tr><td><code>372129</code></td><td>Haiyang County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370629</code> Haiyang County</td></tr>
    <tr><td><code>372130</code></td><td>Rushan County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370630</code> Rushan County</td></tr>
    <tr><td><code>372131</code></td><td>Muping County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370631</code> Muping County</td></tr>
    <tr><td><code>372132</code></td><td>Wendeng County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370632</code> Wendeng County</td></tr>
    <tr><td><code>372133</code></td><td>Rongcheng County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370633</code> Rongcheng County</td></tr>
    <tr><td><code>372134</code></td><td>Zhangdao County</td><td>Retired</td><td>Shandong / Yantai Prefecture</td><td>1981–1982</td><td><code>370634</code> Zhangdao County</td></tr>
    <tr><td><code>372200</code></td><td>Weifang Prefecture</td><td>Retired</td><td>Shandong</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>372201</code></td><td>Weifang</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370702</code> Weicheng District; <code>370704</code> Fangzi District</td></tr>
    <tr><td><code>372221</code></td><td>Yidou County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370721</code> Yidou County</td></tr>
    <tr><td><code>372222</code></td><td>Anqiu County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370704</code> Fangzi District; <code>370722</code> Anqiu County</td></tr>
    <tr><td><code>372223</code></td><td>Shouguang County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370723</code> Shouguang County</td></tr>
    <tr><td><code>372224</code></td><td>Linqu County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370724</code> Linqu County</td></tr>
    <tr><td><code>372225</code></td><td>Changle County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370704</code> Fangzi District; <code>370725</code> Changle County</td></tr>
    <tr><td><code>372226</code></td><td>Changyi County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370726</code> Changyi County</td></tr>
    <tr><td><code>372227</code></td><td>Gaomi County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370727</code> Gaomi County</td></tr>
    <tr><td><code>372228</code></td><td>Zhucheng County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370728</code> Zhucheng County</td></tr>
    <tr><td><code>372229</code></td><td>Wulian County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370729</code> Wulian County</td></tr>
    <tr><td><code>372230</code></td><td>Pingdu County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370226</code> Pingdu County</td></tr>
    <tr><td><code>372231</code></td><td>Wei County</td><td>Retired</td><td>Shandong / Weifang Prefecture</td><td>1981–1982</td><td><code>370703</code> Hanting District; <code>370704</code> Fangzi District</td></tr>
    <tr><td><code>372300</code></td><td>Huimin Prefecture</td><td>Renamed</td><td>Shandong</td><td>1981–1991</td><td>code unchanged; now Huimin Prefecture</td></tr>
    <tr><td><code>372300</code></td><td>Binzhou Prefecture</td><td>Retired</td><td>Shandong</td><td>1992–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>372301</code></td><td>Binzhou</td><td>Renamed</td><td>Shandong / Huimin Prefecture</td><td>1982–1991</td><td>code unchanged; now Binzhou</td></tr>
    <tr><td><code>372301</code></td><td>Binzhou</td><td>Retired</td><td>Shandong / Binzhou Prefecture</td><td>1992–1999</td><td><code>371602</code> Bincheng District</td></tr>
    <tr><td><code>372321</code></td><td>Huimin County</td><td>Renamed</td><td>Shandong / Huimin Prefecture</td><td>1981–1991</td><td>code unchanged; now Huimin County</td></tr>
    <tr><td><code>372321</code></td><td>Huimin County</td><td>Retired</td><td>Shandong / Binzhou Prefecture</td><td>1992–1999</td><td><code>371621</code> Huimin County</td></tr>
    <tr><td><code>372322</code></td><td>Bin County</td><td>Retired</td><td>Shandong / Huimin Prefecture</td><td>1981–1986</td><td><code>372301</code> Binzhou; <code>372301</code> Binzhou</td></tr>
    <tr><td><code>372323</code></td><td>Yangxin County</td><td>Renamed</td><td>Shandong / Huimin Prefecture</td><td>1981–1991</td><td>code unchanged; now Yangxin County</td></tr>
    <tr><td><code>372323</code></td><td>Yangxin County</td><td>Retired</td><td>Shandong / Binzhou Prefecture</td><td>1992–1999</td><td><code>371622</code> Yangxin County</td></tr>
    <tr><td><code>372324</code></td><td>Wudi County</td><td>Renamed</td><td>Shandong / Huimin Prefecture</td><td>1981–1991</td><td>code unchanged; now Wudi County</td></tr>
    <tr><td><code>372324</code></td><td>Wudi County</td><td>Retired</td><td>Shandong / Binzhou Prefecture</td><td>1992–1999</td><td><code>371623</code> Wudi County</td></tr>
    <tr><td><code>372325</code></td><td>Zhanhua County</td><td>Renamed</td><td>Shandong / Huimin Prefecture</td><td>1981–1991</td><td>code unchanged; now Zhanhua County</td></tr>
    <tr><td><code>372325</code></td><td>Zhanhua County</td><td>Retired</td><td>Shandong / Binzhou Prefecture</td><td>1992–1999</td><td><code>371624</code> Zhanhua County</td></tr>
    <tr><td><code>372326</code></td><td>Lijin County</td><td>Retired</td><td>Shandong / Huimin Prefecture</td><td>1981</td><td><code>370500</code> Dongying; <code>370522</code> Lijin County</td></tr>
    <tr><td><code>372327</code></td><td>Guangrao County</td><td>Retired</td><td>Shandong / Huimin Prefecture</td><td>1981–1982</td><td><code>370500</code> Dongying; <code>370523</code> Guangrao County</td></tr>
    <tr><td><code>372328</code></td><td>Boxing County</td><td>Renamed</td><td>Shandong / Huimin Prefecture</td><td>1981–1991</td><td>code unchanged; now Boxing County</td></tr>
    <tr><td><code>372328</code></td><td>Boxing County</td><td>Retired</td><td>Shandong / Binzhou Prefecture</td><td>1992–1999</td><td><code>371625</code> Boxing County</td></tr>
    <tr><td><code>372329</code></td><td>Huantai County</td><td>Retired</td><td>Shandong / Huimin Prefecture</td><td>1981–1982</td><td><code>370321</code> Huantai County</td></tr>
    <tr><td><code>372330</code></td><td>Zouping County</td><td>Renamed</td><td>Shandong / Huimin Prefecture</td><td>1981–1991</td><td>code unchanged; now Zouping County</td></tr>
    <tr><td><code>372330</code></td><td>Zouping County</td><td>Retired</td><td>Shandong / Binzhou Prefecture</td><td>1992–1999</td><td><code>371626</code> Zouping County</td></tr>
    <tr><td><code>372331</code></td><td>Gaoqing County</td><td>Retired</td><td>Shandong / Huimin Prefecture</td><td>1981–1988</td><td><code>370322</code> Gaoqing County</td></tr>
    <tr><td><code>372332</code></td><td>Kenli County</td><td>Retired</td><td>Shandong / Huimin Prefecture</td><td>1981</td><td><code>370500</code> Dongying; <code>370521</code> Kenli County</td></tr>
    <tr><td><code>372400</code></td><td>Dezhou Prefecture</td><td>Retired</td><td>Shandong</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>372401</code></td><td>Dezhou</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>371402</code> Decheng District</td></tr>
    <tr><td><code>372402</code></td><td>Laoling</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1988–1993</td><td><code>371481</code> Laoling</td></tr>
    <tr><td><code>372403</code></td><td>Yucheng</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1993</td><td><code>371482</code> Yucheng</td></tr>
    <tr><td><code>372421</code></td><td>Ling County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>372401</code> Dezhou; <code>371421</code> Ling County</td></tr>
    <tr><td><code>372422</code></td><td>Pingyuan County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>372401</code> Dezhou; <code>371426</code> Pingyuan County</td></tr>
    <tr><td><code>372423</code></td><td>Xiajin County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>371427</code> Xiajin County</td></tr>
    <tr><td><code>372424</code></td><td>Wucheng County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>371428</code> Wucheng County</td></tr>
    <tr><td><code>372425</code></td><td>Qihe County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>370112</code> Licheng District; <code>371425</code> Qihe County</td></tr>
    <tr><td><code>372426</code></td><td>Yucheng County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1992</td><td><code>372403</code> Yucheng</td></tr>
    <tr><td><code>372427</code></td><td>Laoling County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1987</td><td><code>372402</code> Laoling</td></tr>
    <tr><td><code>372428</code></td><td>Linyi County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>371424</code> Linyi County</td></tr>
    <tr><td><code>372429</code></td><td>Shanghe County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1988</td><td><code>370126</code> Shanghe County</td></tr>
    <tr><td><code>372430</code></td><td>Jiyang County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1988</td><td><code>370125</code> Jiyang County</td></tr>
    <tr><td><code>372431</code></td><td>Ningjin County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>371422</code> Ningjin County</td></tr>
    <tr><td><code>372432</code></td><td>Qingyun County</td><td>Retired</td><td>Shandong / Dezhou Prefecture</td><td>1981–1993</td><td><code>371423</code> Qingyun County</td></tr>
    <tr><td><code>372500</code></td><td>Liaocheng Prefecture</td><td>Retired</td><td>Shandong</td><td>1981–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>372501</code></td><td>Liaocheng</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1983–1996</td><td><code>371502</code> Dongchangfu District</td></tr>
    <tr><td><code>372502</code></td><td>Linqing</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1983–1996</td><td><code>371581</code> Linqing</td></tr>
    <tr><td><code>372521</code></td><td>Liaocheng County</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1981–1982</td><td><code>372501</code> Liaocheng</td></tr>
    <tr><td><code>372522</code></td><td>Yanggu County</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1981–1996</td><td><code>371521</code> Yanggu County</td></tr>
    <tr><td><code>372523</code></td><td>Shen County</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1981–1996</td><td><code>371522</code> Shen County</td></tr>
    <tr><td><code>372524</code></td><td>Chiping County</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1981–1996</td><td><code>371523</code> Chiping County</td></tr>
    <tr><td><code>372525</code></td><td>Dong'e County</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1981–1996</td><td><code>371524</code> Dong'e County</td></tr>
    <tr><td><code>372526</code></td><td>Guan County</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1981–1996</td><td><code>371525</code> Guan County</td></tr>
    <tr><td><code>372527</code></td><td>Gaotang County</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1981–1996</td><td><code>371526</code> Gaotang County</td></tr>
    <tr><td><code>372528</code></td><td>Linqing County</td><td>Retired</td><td>Shandong / Liaocheng Prefecture</td><td>1981–1982</td><td><code>372502</code> Linqing</td></tr>
    <tr><td><code>372600</code></td><td>Tai'an Prefecture</td><td>Retired</td><td>Shandong</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>372601</code></td><td>Tai'an</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1982–1984</td><td><code>370902</code> Taishan District; <code>370911</code> Daiyue District</td></tr>
    <tr><td><code>372602</code></td><td>Laiwu</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1983–1984</td><td><code>370919</code> Laiwu</td></tr>
    <tr><td><code>372603</code></td><td>Xinwen</td><td>Renamed</td><td>Shandong / Tai'an Prefecture</td><td>1982</td><td>code unchanged; now Xinwen</td></tr>
    <tr><td><code>372603</code></td><td>Xintai</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1983–1984</td><td><code>370920</code> Xintai</td></tr>
    <tr><td><code>372621</code></td><td>Tai'an County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1981</td><td><code>372601</code> Tai'an</td></tr>
    <tr><td><code>372622</code></td><td>Laiwu County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1981–1982</td><td><code>372602</code> Laiwu</td></tr>
    <tr><td><code>372623</code></td><td>Xintai County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1981–1982</td><td><code>372603</code> Xinwen</td></tr>
    <tr><td><code>372624</code></td><td>Ningyang County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1981–1984</td><td><code>370921</code> Ningyang County</td></tr>
    <tr><td><code>372625</code></td><td>Feicheng County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1981–1984</td><td><code>370922</code> Feicheng County</td></tr>
    <tr><td><code>372626</code></td><td>Dongping County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1981–1984</td><td><code>370923</code> Dongping County</td></tr>
    <tr><td><code>372627</code></td><td>Pingyin County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1981–1984</td><td><code>370124</code> Pingyin County</td></tr>
    <tr><td><code>372628</code></td><td>Xinwen County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1981</td><td><code>372603</code> Xinwen</td></tr>
    <tr><td><code>372629</code></td><td>Wenshang County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1983–1984</td><td><code>370830</code> Wenshang County</td></tr>
    <tr><td><code>372630</code></td><td>Sishui County</td><td>Retired</td><td>Shandong / Tai'an Prefecture</td><td>1983–1984</td><td><code>370831</code> Sishui County</td></tr>
    <tr><td><code>372700</code></td><td>Jining Prefecture</td><td>Retired</td><td>Shandong</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>372701</code></td><td>Jining</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370802</code> Shizhong District</td></tr>
    <tr><td><code>372721</code></td><td>Jining County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370811</code> Rencheng District</td></tr>
    <tr><td><code>372722</code></td><td>Yanzhou County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370822</code> Yanzhou County</td></tr>
    <tr><td><code>372723</code></td><td>Qufu County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370823</code> Qufu County</td></tr>
    <tr><td><code>372724</code></td><td>Sishui County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>372630</code> Sishui County</td></tr>
    <tr><td><code>372725</code></td><td>Zou County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370825</code> Zou County</td></tr>
    <tr><td><code>372726</code></td><td>Weishan County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370826</code> Weishan County</td></tr>
    <tr><td><code>372727</code></td><td>Yutai County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370827</code> Yutai County</td></tr>
    <tr><td><code>372728</code></td><td>Jinxiang County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370828</code> Jinxiang County</td></tr>
    <tr><td><code>372729</code></td><td>Jiaxiang County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>370829</code> Jiaxiang County</td></tr>
    <tr><td><code>372730</code></td><td>Wenshang County</td><td>Retired</td><td>Shandong / Jining Prefecture</td><td>1981–1982</td><td><code>372629</code> Wenshang County</td></tr>
    <tr><td><code>372800</code></td><td>Linyi Prefecture</td><td>Retired</td><td>Shandong</td><td>1981–1993</td><td><code>372802</code> Rizhao</td></tr>
    <tr><td><code>372801</code></td><td>Linyi</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1983–1993</td><td><code>371302</code> Lanshan District; <code>371311</code> Luozhuang District; <code>371312</code> Hedong District</td></tr>
    <tr><td><code>372802</code></td><td>Rizhao</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1985–1988</td><td><code>371100</code> Rizhao</td></tr>
    <tr><td><code>372821</code></td><td>Linyi County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1982</td><td><code>372801</code> Linyi</td></tr>
    <tr><td><code>372822</code></td><td>Tancheng County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>371322</code> Tancheng County</td></tr>
    <tr><td><code>372823</code></td><td>Cangshan County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>371324</code> Lanling County</td></tr>
    <tr><td><code>372824</code></td><td>Junan County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>371327</code> Junan County</td></tr>
    <tr><td><code>372825</code></td><td>Rizhao County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1984</td><td><code>372802</code> Rizhao</td></tr>
    <tr><td><code>372826</code></td><td>Ju County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1991</td><td><code>371122</code> Ju County</td></tr>
    <tr><td><code>372827</code></td><td>Yishui County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>371323</code> Yishui County</td></tr>
    <tr><td><code>372828</code></td><td>Yiyuan County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1988</td><td><code>370323</code> Yiyuan County</td></tr>
    <tr><td><code>372829</code></td><td>Mengyin County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>371328</code> Mengyin County</td></tr>
    <tr><td><code>372830</code></td><td>Pingyi County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>371326</code> Pingyi County</td></tr>
    <tr><td><code>372831</code></td><td>Fei County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>371325</code> Fei County</td></tr>
    <tr><td><code>372832</code></td><td>Yinan County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>372829</code> Mengyin County; <code>371321</code> Yinan County</td></tr>
    <tr><td><code>372833</code></td><td>Linshu County</td><td>Retired</td><td>Shandong / Linyi Prefecture</td><td>1981–1993</td><td><code>371329</code> Linshu County</td></tr>
    <tr><td><code>372900</code></td><td>Heze Prefecture</td><td>Retired</td><td>Shandong</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>372901</code></td><td>Heze</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1983–1999</td><td><code>371702</code> Mudan District</td></tr>
    <tr><td><code>372921</code></td><td>Heze County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1982</td><td><code>372901</code> Heze</td></tr>
    <tr><td><code>372922</code></td><td>Cao County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1999</td><td><code>371721</code> Cao County</td></tr>
    <tr><td><code>372923</code></td><td>Dingtao County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1999</td><td><code>371727</code> Dingtao County</td></tr>
    <tr><td><code>372924</code></td><td>Chengwu County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1999</td><td><code>371723</code> Chengwu County</td></tr>
    <tr><td><code>372925</code></td><td>Shan County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1999</td><td><code>371722</code> Shan County</td></tr>
    <tr><td><code>372926</code></td><td>Juye County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1999</td><td><code>371724</code> Juye County</td></tr>
    <tr><td><code>372927</code></td><td>Liangshan County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1988</td><td><code>370923</code> Dongping County; <code>370832</code> Liangshan County</td></tr>
    <tr><td><code>372928</code></td><td>Yuncheng County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1999</td><td><code>371725</code> Yuncheng County</td></tr>
    <tr><td><code>372929</code></td><td>Juancheng County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1999</td><td><code>371726</code> Juancheng County</td></tr>
    <tr><td><code>372930</code></td><td>Dongming County</td><td>Retired</td><td>Shandong / Heze Prefecture</td><td>1981–1999</td><td><code>371728</code> Dongming County</td></tr>
    <tr><td><code>379001</code></td><td>Qingzhou</td><td>Retired</td><td>Shandong</td><td>1987–1989</td><td><code>370781</code> Qingzhou</td></tr>
    <tr><td><code>379002</code></td><td>Longkou</td><td>Retired</td><td>Shandong</td><td>1986–1989</td><td><code>370681</code> Longkou</td></tr>
    <tr><td><code>379003</code></td><td>Qufu</td><td>Retired</td><td>Shandong</td><td>1987–1989</td><td><code>370881</code> Qufu</td></tr>
    <tr><td><code>379004</code></td><td>Laiwu</td><td>Retired</td><td>Shandong</td><td>1986–1989</td><td><code>370981</code> Laiwu</td></tr>
    <tr><td><code>379005</code></td><td>Xintai</td><td>Retired</td><td>Shandong</td><td>1986–1989</td><td><code>370982</code> Xintai</td></tr>
    <tr><td><code>379006</code></td><td>Jiaozhou</td><td>Retired</td><td>Shandong</td><td>1987–1989</td><td><code>370281</code> Jiaozhou</td></tr>
    <tr><td><code>379007</code></td><td>Zhucheng</td><td>Retired</td><td>Shandong</td><td>1987–1989</td><td><code>370782</code> Zhucheng</td></tr>
    <tr><td><code>379008</code></td><td>Laiyang</td><td>Retired</td><td>Shandong</td><td>1987–1989</td><td><code>370682</code> Laiyang</td></tr>
    <tr><td><code>379009</code></td><td>Laizhou</td><td>Retired</td><td>Shandong</td><td>1988–1989</td><td><code>370683</code> Laizhou</td></tr>
    <tr><td><code>379010</code></td><td>Tengzhou</td><td>Retired</td><td>Shandong</td><td>1988–1989</td><td><code>370481</code> Tengzhou</td></tr>
    <tr><td><code>379011</code></td><td>Wendeng</td><td>Retired</td><td>Shandong</td><td>1988–1989</td><td><code>371081</code> Wendeng</td></tr>
    <tr><td><code>379012</code></td><td>Rongcheng</td><td>Retired</td><td>Shandong</td><td>1988–1989</td><td><code>371082</code> Rongcheng</td></tr>
    <tr><td><code>379013</code></td><td>Jimo</td><td>Retired</td><td>Shandong</td><td>1989</td><td><code>370282</code> Jimo</td></tr>
    <tr><td><code>379014</code></td><td>Pingdu</td><td>Retired</td><td>Shandong</td><td>1989</td><td><code>370283</code> Pingdu</td></tr>
    <tr><td><code>410107</code></td><td>Xinmi District</td><td>Retired</td><td>Henan / Zhengzhou</td><td>1983–1986</td><td><code>410126</code> Mi County</td></tr>
    <tr><td><code>410108</code></td><td>Mangshan District</td><td>Renamed</td><td>Henan / Zhengzhou</td><td>1987–2002</td><td>code unchanged; now Huiji District</td></tr>
    <tr><td><code>410111</code></td><td>Jinhai District</td><td>Retired</td><td>Henan / Zhengzhou</td><td>1983–1986</td><td><code>410108</code> Huiji District</td></tr>
    <tr><td><code>410112</code></td><td>Jiaoqu District</td><td>Retired</td><td>Henan / Zhengzhou</td><td>1983–1986</td><td><code>410108</code> Huiji District</td></tr>
    <tr><td><code>410121</code></td><td>Xingyang County</td><td>Retired</td><td>Henan / Zhengzhou</td><td>1981–1993</td><td><code>410182</code> Xingyang</td></tr>
    <tr><td><code>410123</code></td><td>Xinzheng County</td><td>Retired</td><td>Henan / Zhengzhou</td><td>1983–1993</td><td><code>410184</code> Xinzheng</td></tr>
    <tr><td><code>410124</code></td><td>Gong County</td><td>Retired</td><td>Henan / Zhengzhou</td><td>1983–1990</td><td><code>410181</code> Gongyi</td></tr>
    <tr><td><code>410125</code></td><td>Dengfeng County</td><td>Retired</td><td>Henan / Zhengzhou</td><td>1983–1993</td><td><code>410185</code> Dengfeng</td></tr>
    <tr><td><code>410126</code></td><td>Mi County</td><td>Retired</td><td>Henan / Zhengzhou</td><td>1983–1993</td><td><code>410183</code> Xinmi</td></tr>
    <tr><td><code>410205</code></td><td>Nanguan District</td><td>Renamed</td><td>Henan / Kaifeng</td><td>1983–2004</td><td>code unchanged; now Yuwangtai District</td></tr>
    <tr><td><code>410211</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Henan / Kaifeng</td><td>1983–2004</td><td>code unchanged; now Jiaoqu District</td></tr>
    <tr><td><code>410211</code></td><td>Jinming District</td><td>Retired</td><td>Henan / Kaifeng</td><td>2005–2013</td><td><code>410202</code> Longting District</td></tr>
    <tr><td><code>410224</code></td><td>Kaifeng County</td><td>Retired</td><td>Henan / Kaifeng</td><td>1983–2013</td><td><code>410204</code> Gulou District; <code>410211</code> Jiaoqu District; <code>410212</code> Xiangfu District</td></tr>
    <tr><td><code>410306</code></td><td>Jili District</td><td>Retired</td><td>Henan / Luoyang</td><td>1983–2020</td><td><code>410308</code> Mengjin District</td></tr>
    <tr><td><code>410311</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Henan / Luoyang</td><td>1983–1999</td><td>code unchanged; now Luolong District</td></tr>
    <tr><td><code>410321</code></td><td>Yanshi County</td><td>Retired</td><td>Henan / Luoyang</td><td>1983–1992</td><td><code>410381</code> Yanshi</td></tr>
    <tr><td><code>410322</code></td><td>Mengjin County</td><td>Retired</td><td>Henan / Luoyang</td><td>1983–2020</td><td><code>410308</code> Mengjin District</td></tr>
    <tr><td><code>410381</code></td><td>Yanshi</td><td>Retired</td><td>Henan / Luoyang</td><td>1993–2020</td><td><code>410307</code> Yanshi District</td></tr>
    <tr><td><code>410411</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Henan / Pingdingshan</td><td>1983–1993</td><td>code unchanged; now Zhanhe District</td></tr>
    <tr><td><code>410412</code></td><td>Wugang District</td><td>Retired</td><td>Henan / Pingdingshan</td><td>1983–1989</td><td><code>410481</code> Wugang</td></tr>
    <tr><td><code>410424</code></td><td>Linru County</td><td>Retired</td><td>Henan / Pingdingshan</td><td>1986–1987</td><td><code>419002</code> Ruzhou</td></tr>
    <tr><td><code>410426</code></td><td>Xiangcheng County</td><td>Retired</td><td>Henan / Pingdingshan</td><td>1986–1996</td><td><code>411025</code> Xiangcheng County</td></tr>
    <tr><td><code>410504</code></td><td>Tiexi District</td><td>Retired</td><td>Henan / Anyang</td><td>1983–2001</td><td><code>410505</code> Yindou District</td></tr>
    <tr><td><code>410511</code></td><td>Jiaoqu District</td><td>Retired</td><td>Henan / Anyang</td><td>1983–2001</td><td><code>410502</code> Wenfeng District; <code>410503</code> Beiguan District; <code>410505</code> Yindou District; <code>410506</code> Long'an District</td></tr>
    <tr><td><code>410521</code></td><td>Lin County</td><td>Retired</td><td>Henan / Anyang</td><td>1983–1993</td><td><code>410581</code> Linzhou</td></tr>
    <tr><td><code>410524</code></td><td>Qi County</td><td>Retired</td><td>Henan / Anyang</td><td>1983–1985</td><td><code>410622</code> Qi County</td></tr>
    <tr><td><code>410525</code></td><td>Jun County</td><td>Retired</td><td>Henan / Anyang</td><td>1983–1985</td><td><code>410621</code> Jun County</td></tr>
    <tr><td><code>410611</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Henan / Hebi</td><td>1983–2000</td><td>code unchanged; now Qibin District</td></tr>
    <tr><td><code>410703</code></td><td>Xinhua District</td><td>Renamed</td><td>Henan / Xinxiang</td><td>1983–2002</td><td>code unchanged; now Weibin District</td></tr>
    <tr><td><code>410704</code></td><td>Beizhan District</td><td>Renamed</td><td>Henan / Xinxiang</td><td>1983–2002</td><td>code unchanged; now Fengquan District</td></tr>
    <tr><td><code>410711</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Henan / Xinxiang</td><td>1983–2002</td><td>code unchanged; now Muye District</td></tr>
    <tr><td><code>410722</code></td><td>Ji County</td><td>Retired</td><td>Henan / Xinxiang</td><td>1983–1987</td><td><code>419005</code> Weihui</td></tr>
    <tr><td><code>410723</code></td><td>Hui County</td><td>Retired</td><td>Henan / Xinxiang</td><td>1986–1987</td><td><code>419006</code> Huixian</td></tr>
    <tr><td><code>410728</code></td><td>Changyuan County</td><td>Retired</td><td>Henan / Xinxiang</td><td>1986–2018</td><td><code>410783</code> Changyuan</td></tr>
    <tr><td><code>410811</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Henan / Jiaozuo</td><td>1983–1989</td><td>code unchanged; now Shanyang District</td></tr>
    <tr><td><code>410824</code></td><td>Qinyang County</td><td>Retired</td><td>Henan / Jiaozuo</td><td>1986–1988</td><td><code>419007</code> Qinyang</td></tr>
    <tr><td><code>410826</code></td><td>Meng County</td><td>Retired</td><td>Henan / Jiaozuo</td><td>1986–1995</td><td><code>410883</code> Mengzhou</td></tr>
    <tr><td><code>410827</code></td><td>Jiyuan County</td><td>Retired</td><td>Henan / Jiaozuo</td><td>1986–1987</td><td><code>419003</code> Jiyuan</td></tr>
    <tr><td><code>410881</code></td><td>Jiyuan</td><td>Retired</td><td>Henan / Jiaozuo</td><td>1990–1995</td><td><code>419001</code> Jiyuan</td></tr>
    <tr><td><code>410902</code></td><td>Shiqu District</td><td>Renamed</td><td>Henan / Puyang</td><td>1985–2001</td><td>code unchanged; now Hualong District</td></tr>
    <tr><td><code>410911</code></td><td>Jiaoqu District</td><td>Retired</td><td>Henan / Puyang</td><td>1983–1986</td><td><code>410902</code> Hualong District; <code>410928</code> Puyang County</td></tr>
    <tr><td><code>410921</code></td><td>Hua County</td><td>Retired</td><td>Henan / Puyang</td><td>1983–1985</td><td><code>410526</code> Hua County</td></tr>
    <tr><td><code>410924</code></td><td>Neihuang County</td><td>Retired</td><td>Henan / Puyang</td><td>1983–1985</td><td><code>410527</code> Neihuang County</td></tr>
    <tr><td><code>410925</code></td><td>Changyuan County</td><td>Retired</td><td>Henan / Puyang</td><td>1983–1985</td><td><code>410728</code> Changyuan County</td></tr>
    <tr><td><code>411021</code></td><td>Yu County</td><td>Retired</td><td>Henan / Xuchang</td><td>1986–1987</td><td><code>419004</code> Yuzhou</td></tr>
    <tr><td><code>411022</code></td><td>Changge County</td><td>Retired</td><td>Henan / Xuchang</td><td>1986–1992</td><td><code>411082</code> Changge</td></tr>
    <tr><td><code>411023</code></td><td>Xuchang County</td><td>Retired</td><td>Henan / Xuchang</td><td>1986–2015</td><td><code>411003</code> Jian'an District</td></tr>
    <tr><td><code>411123</code></td><td>Yancheng County</td><td>Retired</td><td>Henan / Tahe</td><td>1986–2003</td><td><code>411102</code> Yuanhui District; <code>411103</code> Yancheng District; <code>411104</code> Zhaoling District</td></tr>
    <tr><td><code>411219</code></td><td>Yima</td><td>Retired</td><td>Henan / Sanmenxia</td><td>1986</td><td><code>419001</code> Jiyuan</td></tr>
    <tr><td><code>411222</code></td><td>Shan County</td><td>Retired</td><td>Henan / Sanmenxia</td><td>1986–2014</td><td><code>411203</code> Shanzhou District</td></tr>
    <tr><td><code>411223</code></td><td>Lingbao County</td><td>Retired</td><td>Henan / Sanmenxia</td><td>1986–1992</td><td><code>411282</code> Lingbao</td></tr>
    <tr><td><code>411626</code></td><td>Huaiyang County</td><td>Retired</td><td>Henan / Zhoukou</td><td>2000–2018</td><td><code>411602</code> Chuanhui District; <code>411603</code> Huaiyang District</td></tr>
    <tr><td><code>412100</code></td><td>Anyang Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>412121</code></td><td>Lin County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410521</code> Lin County</td></tr>
    <tr><td><code>412122</code></td><td>Anyang County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410522</code> Anyang County</td></tr>
    <tr><td><code>412123</code></td><td>Tangyin County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410523</code> Tangyin County</td></tr>
    <tr><td><code>412124</code></td><td>Qi County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410524</code> Qi County</td></tr>
    <tr><td><code>412125</code></td><td>Jun County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410525</code> Jun County</td></tr>
    <tr><td><code>412126</code></td><td>Puyang County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410911</code> Jiaoqu District</td></tr>
    <tr><td><code>412127</code></td><td>Hua County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410921</code> Hua County</td></tr>
    <tr><td><code>412128</code></td><td>Qingfeng County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410922</code> Qingfeng County</td></tr>
    <tr><td><code>412129</code></td><td>Nanyue County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410923</code> Nanyue County</td></tr>
    <tr><td><code>412130</code></td><td>Neihuang County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410924</code> Neihuang County</td></tr>
    <tr><td><code>412131</code></td><td>Changyuan County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410925</code> Changyuan County</td></tr>
    <tr><td><code>412132</code></td><td>Fan County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410926</code> Fan County</td></tr>
    <tr><td><code>412133</code></td><td>Taiqian County</td><td>Retired</td><td>Henan / Anyang Prefecture</td><td>1981–1982</td><td><code>410927</code> Taiqian County</td></tr>
    <tr><td><code>412200</code></td><td>Xinxiang Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1985</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>412221</code></td><td>Qinyang County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410824</code> Qinyang County</td></tr>
    <tr><td><code>412222</code></td><td>Bo'ai County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1982</td><td><code>410822</code> Bo'ai County</td></tr>
    <tr><td><code>412223</code></td><td>Jiyuan County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410300</code> Luoyang; <code>410827</code> Jiyuan County</td></tr>
    <tr><td><code>412224</code></td><td>Meng County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410300</code> Luoyang; <code>410826</code> Meng County</td></tr>
    <tr><td><code>412225</code></td><td>Wen County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410825</code> Wen County</td></tr>
    <tr><td><code>412226</code></td><td>Wuzhi County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410823</code> Wuzhi County</td></tr>
    <tr><td><code>412227</code></td><td>Xiuwu County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1982</td><td><code>410821</code> Xiuwu County</td></tr>
    <tr><td><code>412228</code></td><td>Huojia County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410724</code> Huojia County</td></tr>
    <tr><td><code>412229</code></td><td>Xinxiang County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1982</td><td><code>410721</code> Xinxiang County</td></tr>
    <tr><td><code>412230</code></td><td>Hui County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410723</code> Hui County</td></tr>
    <tr><td><code>412231</code></td><td>Ji County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1982</td><td><code>410722</code> Ji County</td></tr>
    <tr><td><code>412232</code></td><td>Yuanyang County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410725</code> Yuanyang County</td></tr>
    <tr><td><code>412233</code></td><td>Yanjin County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410726</code> Yanjin County</td></tr>
    <tr><td><code>412234</code></td><td>Fengqiu County</td><td>Retired</td><td>Henan / Xinxiang Prefecture</td><td>1981–1985</td><td><code>410727</code> Fengqiu County</td></tr>
    <tr><td><code>412300</code></td><td>Shangqiu Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>412301</code></td><td>Shangqiu</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1996</td><td><code>411402</code> Liangyuan District</td></tr>
    <tr><td><code>412302</code></td><td>Yongcheng</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1996</td><td><code>411481</code> Yongcheng</td></tr>
    <tr><td><code>412321</code></td><td>Yucheng County</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1996</td><td><code>411425</code> Yucheng County</td></tr>
    <tr><td><code>412322</code></td><td>Shangqiu County</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1996</td><td><code>411402</code> Liangyuan District; <code>411403</code> Suiyang District</td></tr>
    <tr><td><code>412323</code></td><td>Minquan County</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1996</td><td><code>411421</code> Minquan County</td></tr>
    <tr><td><code>412324</code></td><td>Ningling County</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1996</td><td><code>411423</code> Ningling County</td></tr>
    <tr><td><code>412325</code></td><td>Sui County</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1996</td><td><code>411422</code> Sui County</td></tr>
    <tr><td><code>412326</code></td><td>Xiayi County</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1996</td><td><code>411426</code> Xiayi County</td></tr>
    <tr><td><code>412327</code></td><td>Zhecheng County</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1996</td><td><code>411424</code> Zhecheng County</td></tr>
    <tr><td><code>412328</code></td><td>Yongcheng County</td><td>Retired</td><td>Henan / Shangqiu Prefecture</td><td>1981–1995</td><td><code>412302</code> Yongcheng</td></tr>
    <tr><td><code>412400</code></td><td>Kaifeng Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>412421</code></td><td>Qi County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410221</code> Qi County</td></tr>
    <tr><td><code>412422</code></td><td>Tongxu County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410222</code> Tongxu County</td></tr>
    <tr><td><code>412423</code></td><td>Weishi County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410223</code> Weishi County</td></tr>
    <tr><td><code>412424</code></td><td>Kaifeng County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410224</code> Kaifeng County</td></tr>
    <tr><td><code>412425</code></td><td>Zhongmu County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410122</code> Zhongmu County</td></tr>
    <tr><td><code>412426</code></td><td>Xinzheng County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410123</code> Xinzheng County</td></tr>
    <tr><td><code>412427</code></td><td>Gong County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410124</code> Gong County</td></tr>
    <tr><td><code>412428</code></td><td>Dengfeng County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410125</code> Dengfeng County</td></tr>
    <tr><td><code>412429</code></td><td>Mi County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410100</code> Zhengzhou; <code>410126</code> Mi County</td></tr>
    <tr><td><code>412430</code></td><td>Lankao County</td><td>Retired</td><td>Henan / Kaifeng Prefecture</td><td>1981–1982</td><td><code>410225</code> Lankao County</td></tr>
    <tr><td><code>412500</code></td><td>Luoyang Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1985</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>412501</code></td><td>Sanmenxia</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>411202</code> Hubin District</td></tr>
    <tr><td><code>412502</code></td><td>Yima</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>411219</code> Yima</td></tr>
    <tr><td><code>412521</code></td><td>Yanshi County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1982</td><td><code>410321</code> Yanshi County</td></tr>
    <tr><td><code>412522</code></td><td>Mengjin County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1982</td><td><code>410322</code> Mengjin County</td></tr>
    <tr><td><code>412523</code></td><td>Xin'an County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1982</td><td><code>410323</code> Xin'an County</td></tr>
    <tr><td><code>412524</code></td><td>Mianchi County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>411221</code> Mianchi County</td></tr>
    <tr><td><code>412525</code></td><td>Shan County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>411222</code> Shan County</td></tr>
    <tr><td><code>412526</code></td><td>Lingbao County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>411223</code> Lingbao County</td></tr>
    <tr><td><code>412527</code></td><td>Yichuan County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>410329</code> Yichuan County</td></tr>
    <tr><td><code>412528</code></td><td>Ruyang County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>410326</code> Ruyang County</td></tr>
    <tr><td><code>412529</code></td><td>Song County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>410325</code> Song County</td></tr>
    <tr><td><code>412530</code></td><td>Luoning County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>410328</code> Luoning County</td></tr>
    <tr><td><code>412531</code></td><td>Lushi County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>411224</code> Lushi County</td></tr>
    <tr><td><code>412532</code></td><td>Luanchuan County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>410324</code> Luanchuan County</td></tr>
    <tr><td><code>412533</code></td><td>Linru County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>410424</code> Linru County</td></tr>
    <tr><td><code>412534</code></td><td>Yiyang County</td><td>Retired</td><td>Henan / Luoyang Prefecture</td><td>1981–1985</td><td><code>410327</code> Yiyang County</td></tr>
    <tr><td><code>412600</code></td><td>Xuchang Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1985</td><td><code>410400</code> Pingdingshan</td></tr>
    <tr><td><code>412601</code></td><td>Xuchang</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411002</code> Weidou District</td></tr>
    <tr><td><code>412602</code></td><td>Tahe</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411102</code> Yuanhui District</td></tr>
    <tr><td><code>412621</code></td><td>Changge County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411022</code> Changge County</td></tr>
    <tr><td><code>412622</code></td><td>Yu County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411021</code> Yu County</td></tr>
    <tr><td><code>412623</code></td><td>Yanling County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411024</code> Yanling County</td></tr>
    <tr><td><code>412624</code></td><td>Xuchang County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411023</code> Xuchang County</td></tr>
    <tr><td><code>412625</code></td><td>Jia County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>410425</code> Jia County</td></tr>
    <tr><td><code>412626</code></td><td>Linying County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411122</code> Linying County</td></tr>
    <tr><td><code>412627</code></td><td>Xiangcheng County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>410426</code> Xiangcheng County</td></tr>
    <tr><td><code>412628</code></td><td>Baofeng County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1982</td><td><code>410421</code> Baofeng County</td></tr>
    <tr><td><code>412629</code></td><td>Yancheng County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411123</code> Yancheng County</td></tr>
    <tr><td><code>412630</code></td><td>Ye County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1982</td><td><code>410422</code> Ye County</td></tr>
    <tr><td><code>412631</code></td><td>Lushan County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1982</td><td><code>410423</code> Lushan County</td></tr>
    <tr><td><code>412632</code></td><td>Wuyang County</td><td>Retired</td><td>Henan / Xuchang Prefecture</td><td>1981–1985</td><td><code>411121</code> Wuyang County</td></tr>
    <tr><td><code>412700</code></td><td>Zhoukou Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>412701</code></td><td>Zhoukou</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>411602</code> Chuanhui District</td></tr>
    <tr><td><code>412702</code></td><td>Xiangcheng</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1993–1999</td><td><code>411681</code> Xiangcheng</td></tr>
    <tr><td><code>412721</code></td><td>Fugou County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>411621</code> Fugou County</td></tr>
    <tr><td><code>412722</code></td><td>Xihua County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>412701</code> Zhoukou; <code>411622</code> Xihua County</td></tr>
    <tr><td><code>412723</code></td><td>Shangshui County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>412701</code> Zhoukou; <code>411623</code> Shangshui County</td></tr>
    <tr><td><code>412724</code></td><td>Taikang County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>411627</code> Taikang County</td></tr>
    <tr><td><code>412725</code></td><td>Luyi County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>411628</code> Luyi County</td></tr>
    <tr><td><code>412726</code></td><td>Dancheng County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>411625</code> Dancheng County</td></tr>
    <tr><td><code>412727</code></td><td>Huaiyang County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>412701</code> Zhoukou; <code>411626</code> Huaiyang County</td></tr>
    <tr><td><code>412728</code></td><td>Shenqiu County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1999</td><td><code>411624</code> Shenqiu County</td></tr>
    <tr><td><code>412729</code></td><td>Xiangcheng County</td><td>Retired</td><td>Henan / Zhoukou Prefecture</td><td>1981–1992</td><td><code>412702</code> Xiangcheng</td></tr>
    <tr><td><code>412800</code></td><td>Zhumadian Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>412801</code></td><td>Zhumadian</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411702</code> Yicheng District</td></tr>
    <tr><td><code>412821</code></td><td>Queshan County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411725</code> Queshan County</td></tr>
    <tr><td><code>412822</code></td><td>Biyang County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411726</code> Biyang County</td></tr>
    <tr><td><code>412823</code></td><td>Suiping County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411728</code> Suiping County</td></tr>
    <tr><td><code>412824</code></td><td>Xiping County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411721</code> Xiping County</td></tr>
    <tr><td><code>412825</code></td><td>Shangcai County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411722</code> Shangcai County</td></tr>
    <tr><td><code>412826</code></td><td>Runan County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411727</code> Runan County</td></tr>
    <tr><td><code>412827</code></td><td>Pingyu County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411723</code> Pingyu County</td></tr>
    <tr><td><code>412828</code></td><td>Xincai County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411729</code> Xincai County</td></tr>
    <tr><td><code>412829</code></td><td>Zhengyang County</td><td>Retired</td><td>Henan / Zhumadian Prefecture</td><td>1981–1999</td><td><code>411724</code> Zhengyang County</td></tr>
    <tr><td><code>412900</code></td><td>Nanyang Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>412901</code></td><td>Nanyang</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411302</code> Wancheng District; <code>411303</code> Wolong District</td></tr>
    <tr><td><code>412902</code></td><td>Dengzhou</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1988–1993</td><td><code>411381</code> Dengzhou</td></tr>
    <tr><td><code>412921</code></td><td>Nanzhao County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411321</code> Nanzhao County</td></tr>
    <tr><td><code>412922</code></td><td>Fangcheng County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411322</code> Fangcheng County</td></tr>
    <tr><td><code>412923</code></td><td>Xixia County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411323</code> Xixia County</td></tr>
    <tr><td><code>412924</code></td><td>Nanyang County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>412901</code> Nanyang; <code>411302</code> Wancheng District; <code>411303</code> Wolong District</td></tr>
    <tr><td><code>412925</code></td><td>Zhenping County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411324</code> Zhenping County</td></tr>
    <tr><td><code>412926</code></td><td>Neixiang County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411325</code> Neixiang County</td></tr>
    <tr><td><code>412927</code></td><td>Xichuan County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411326</code> Xichuan County</td></tr>
    <tr><td><code>412928</code></td><td>Sheqi County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411327</code> Sheqi County</td></tr>
    <tr><td><code>412929</code></td><td>Tanghe County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411328</code> Tanghe County</td></tr>
    <tr><td><code>412930</code></td><td>Deng County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1987</td><td><code>412902</code> Dengzhou</td></tr>
    <tr><td><code>412931</code></td><td>Xinye County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411329</code> Xinye County</td></tr>
    <tr><td><code>412932</code></td><td>Tongbai County</td><td>Retired</td><td>Henan / Nanyang Prefecture</td><td>1981–1993</td><td><code>411330</code> Tongbai County</td></tr>
    <tr><td><code>413000</code></td><td>Xinyang Prefecture</td><td>Retired</td><td>Henan</td><td>1981–1997</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>413001</code></td><td>Xinyang</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411502</code> Shihe District; <code>411503</code> Pingqiao District</td></tr>
    <tr><td><code>413021</code></td><td>Xi County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411528</code> Xi County</td></tr>
    <tr><td><code>413022</code></td><td>Huaibin County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411527</code> Huaibin County</td></tr>
    <tr><td><code>413023</code></td><td>Xinyang County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411502</code> Shihe District; <code>411503</code> Pingqiao District</td></tr>
    <tr><td><code>413024</code></td><td>Huangchuan County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411526</code> Huangchuan County</td></tr>
    <tr><td><code>413025</code></td><td>Guangshan County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411522</code> Guangshan County</td></tr>
    <tr><td><code>413026</code></td><td>Gushi County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411525</code> Gushi County</td></tr>
    <tr><td><code>413027</code></td><td>Shangcheng County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411524</code> Shangcheng County</td></tr>
    <tr><td><code>413028</code></td><td>Luoshan County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411521</code> Luoshan County</td></tr>
    <tr><td><code>413029</code></td><td>Xin County</td><td>Retired</td><td>Henan / Xinyang Prefecture</td><td>1981–1997</td><td><code>411523</code> Xin County</td></tr>
    <tr><td><code>419001</code></td><td>Yima</td><td>Renamed</td><td>Henan</td><td>1987–1989</td><td>code unchanged; now Jiyuan</td></tr>
    <tr><td><code>419002</code></td><td>Ruzhou</td><td>Retired</td><td>Henan</td><td>1988–1989</td><td><code>410482</code> Ruzhou</td></tr>
    <tr><td><code>419003</code></td><td>Jiyuan</td><td>Retired</td><td>Henan</td><td>1988–1989</td><td><code>410881</code> Jiyuan</td></tr>
    <tr><td><code>419004</code></td><td>Yuzhou</td><td>Retired</td><td>Henan</td><td>1988–1989</td><td><code>411081</code> Yuzhou</td></tr>
    <tr><td><code>419005</code></td><td>Weihui</td><td>Retired</td><td>Henan</td><td>1988–1989</td><td><code>410781</code> Weihui</td></tr>
    <tr><td><code>419006</code></td><td>Huixian</td><td>Retired</td><td>Henan</td><td>1988–1989</td><td><code>410782</code> Huixian</td></tr>
    <tr><td><code>419007</code></td><td>Qinyang</td><td>Retired</td><td>Henan</td><td>1989</td><td><code>410882</code> Qinyang</td></tr>
    <tr><td><code>420121</code></td><td>Hanyang County</td><td>Retired</td><td>Hubei / Wuhan</td><td>1981–1991</td><td><code>420114</code> Caidian District</td></tr>
    <tr><td><code>420122</code></td><td>Wuchang County</td><td>Retired</td><td>Hubei / Wuhan</td><td>1981–1994</td><td><code>420115</code> Jiangxia District</td></tr>
    <tr><td><code>420123</code></td><td>Huangpi County</td><td>Retired</td><td>Hubei / Wuhan</td><td>1983–1997</td><td><code>420116</code> Huangpi District</td></tr>
    <tr><td><code>420124</code></td><td>Xinzhou County</td><td>Retired</td><td>Hubei / Wuhan</td><td>1983–1997</td><td><code>420117</code> Xinzhou District</td></tr>
    <tr><td><code>420203</code></td><td>Shihuiyao District</td><td>Renamed</td><td>Hubei / Huangshi</td><td>1983–2000</td><td>code unchanged; now Xisaishan District</td></tr>
    <tr><td><code>420221</code></td><td>Daye County</td><td>Retired</td><td>Hubei / Huangshi</td><td>1981–1993</td><td><code>420281</code> Daye</td></tr>
    <tr><td><code>420321</code></td><td>Yun County</td><td>Retired</td><td>Hubei / Shiyan</td><td>1994–2013</td><td><code>420304</code> Yunyang District</td></tr>
    <tr><td><code>420400</code></td><td>Shashi</td><td>Retired</td><td>Hubei</td><td>1981–1993</td><td><code>421002</code> Shashi District</td></tr>
    <tr><td><code>420521</code></td><td>Yichang County</td><td>Retired</td><td>Hubei / Yichang</td><td>1992–2000</td><td><code>420504</code> Dianjun District; <code>420506</code> Yiling District</td></tr>
    <tr><td><code>420523</code></td><td>Zhijiang County</td><td>Retired</td><td>Hubei / Yichang</td><td>1992–1995</td><td><code>420505</code> Xiaoting District; <code>420583</code> Zhijiang</td></tr>
    <tr><td><code>420581</code></td><td>Zhicheng</td><td>Renamed</td><td>Hubei / Yichang</td><td>1992–1997</td><td>code unchanged; now Yidou</td></tr>
    <tr><td><code>420600</code></td><td>Xiangfan</td><td>Renamed</td><td>Hubei</td><td>1981–2009</td><td>code unchanged; now Xiangyang</td></tr>
    <tr><td><code>420602</code></td><td>Xiangcheng District</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>1984–2009</td><td>code unchanged; now Xiangcheng District</td></tr>
    <tr><td><code>420603</code></td><td>Fandong District</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1984–1994</td><td><code>420606</code> Fancheng District</td></tr>
    <tr><td><code>420604</code></td><td>Fanxi District</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1984–1994</td><td><code>420606</code> Fancheng District</td></tr>
    <tr><td><code>420605</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1984–1994</td><td><code>420602</code> Xiangcheng District; <code>420606</code> Fancheng District</td></tr>
    <tr><td><code>420606</code></td><td>Fancheng District</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>1995–2009</td><td>code unchanged; now Fancheng District</td></tr>
    <tr><td><code>420607</code></td><td>Xiangyang District</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>2001–2009</td><td>code unchanged; now Xiangzhou District</td></tr>
    <tr><td><code>420619</code></td><td>Suizhou</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1983–1985</td><td><code>429001</code> Suizhou</td></tr>
    <tr><td><code>420620</code></td><td>Laohekou</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1983–1985</td><td><code>429002</code> Laohekou</td></tr>
    <tr><td><code>420621</code></td><td>Xiangyang County</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1983–2000</td><td><code>420605</code> Jiaoqu District; <code>420602</code> Xiangcheng District; <code>420606</code> Fancheng District; <code>420607</code> Xiangzhou District</td></tr>
    <tr><td><code>420622</code></td><td>Zaoyang County</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1983–1987</td><td><code>429003</code> Zaoyang</td></tr>
    <tr><td><code>420623</code></td><td>Yicheng County</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1983–1993</td><td><code>420684</code> Yicheng</td></tr>
    <tr><td><code>420624</code></td><td>Nanzhang County</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>1983–2009</td><td>code unchanged; now Nanzhang County</td></tr>
    <tr><td><code>420625</code></td><td>Gucheng County</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>1983–2009</td><td>code unchanged; now Gucheng County</td></tr>
    <tr><td><code>420626</code></td><td>Baokang County</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>1983–2009</td><td>code unchanged; now Baokang County</td></tr>
    <tr><td><code>420681</code></td><td>Suizhou</td><td>Retired</td><td>Hubei / Xiangfan</td><td>1990–1993</td><td><code>429001</code> Suizhou</td></tr>
    <tr><td><code>420682</code></td><td>Laohekou</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>1990–2009</td><td>code unchanged; now Laohekou</td></tr>
    <tr><td><code>420683</code></td><td>Zaoyang</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>1990–2009</td><td>code unchanged; now Zaoyang</td></tr>
    <tr><td><code>420684</code></td><td>Yicheng</td><td>Renamed</td><td>Hubei / Xiangfan</td><td>1994–2009</td><td>code unchanged; now Yicheng</td></tr>
    <tr><td><code>420703</code></td><td>Huangzhou District</td><td>Renamed</td><td>Hubei / Ezhou</td><td>1984–1986</td><td>code unchanged; now Huarong District</td></tr>
    <tr><td><code>420803</code></td><td>Shayang District</td><td>Retired</td><td>Hubei / Jingmen</td><td>1985–1997</td><td><code>420822</code> Shayang County</td></tr>
    <tr><td><code>420821</code></td><td>Jingshan County</td><td>Retired</td><td>Hubei / Jingmen</td><td>1996–2017</td><td><code>420882</code> Jingshan</td></tr>
    <tr><td><code>420924</code></td><td>Hanchuan County</td><td>Retired</td><td>Hubei / Xiaogan</td><td>1993–1996</td><td><code>420984</code> Hanchuan</td></tr>
    <tr><td><code>420983</code></td><td>Guangshui</td><td>Retired</td><td>Hubei / Xiaogan</td><td>1993–1999</td><td><code>421381</code> Guangshui</td></tr>
    <tr><td><code>421000</code></td><td>Jingsha</td><td>Renamed</td><td>Hubei</td><td>1994–1995</td><td>code unchanged; now Jingzhou</td></tr>
    <tr><td><code>421002</code></td><td>Shashi District</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1994–1995</td><td>code unchanged; now Shashi District</td></tr>
    <tr><td><code>421003</code></td><td>Jingzhou District</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1994–1995</td><td>code unchanged; now Jingzhou District</td></tr>
    <tr><td><code>421004</code></td><td>Jiangling District</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1994–1995</td><td>code unchanged; now Jiangling District</td></tr>
    <tr><td><code>421004</code></td><td>Jiangling District</td><td>Retired</td><td>Hubei / Jingzhou</td><td>1996–1997</td><td><code>421024</code> Jiangling County</td></tr>
    <tr><td><code>421022</code></td><td>Gong'an County</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1994–1995</td><td>code unchanged; now Gong'an County</td></tr>
    <tr><td><code>421023</code></td><td>Jianli County</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1994–1995</td><td>code unchanged; now Jianli County</td></tr>
    <tr><td><code>421023</code></td><td>Jianli County</td><td>Retired</td><td>Hubei / Jingzhou</td><td>1996–2019</td><td><code>421088</code> Jianli</td></tr>
    <tr><td><code>421024</code></td><td>Songzi County</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1994</td><td>code unchanged; now Jiangling County</td></tr>
    <tr><td><code>421025</code></td><td>Jingshan County</td><td>Retired</td><td>Hubei / Jingsha</td><td>1994–1995</td><td><code>420821</code> Jingshan County</td></tr>
    <tr><td><code>421081</code></td><td>Shishou</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1994–1995</td><td>code unchanged; now Shishou</td></tr>
    <tr><td><code>421082</code></td><td>Zhongxiang</td><td>Retired</td><td>Hubei / Jingsha</td><td>1994–1995</td><td><code>420881</code> Zhongxiang</td></tr>
    <tr><td><code>421083</code></td><td>Honghu</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1994–1995</td><td>code unchanged; now Honghu</td></tr>
    <tr><td><code>421087</code></td><td>Songzi</td><td>Renamed</td><td>Hubei / Jingsha</td><td>1995</td><td>code unchanged; now Songzi</td></tr>
    <tr><td><code>421302</code></td><td>Cengdou District</td><td>Retired</td><td>Hubei / Suizhou</td><td>2000–2008</td><td><code>421303</code> Cengdou District; <code>421321</code> Sui County</td></tr>
    <tr><td><code>422100</code></td><td>Huanggang Prefecture</td><td>Retired</td><td>Hubei</td><td>1981–1994</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>422101</code></td><td>Echeng</td><td>Renamed</td><td>Hubei / Huanggang Prefecture</td><td>1981–1982</td><td>code unchanged; now Echeng</td></tr>
    <tr><td><code>422101</code></td><td>Macheng</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1986–1994</td><td><code>421181</code> Macheng</td></tr>
    <tr><td><code>422102</code></td><td>Wuxue</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1987–1994</td><td><code>421182</code> Wuxue</td></tr>
    <tr><td><code>422103</code></td><td>Huangzhou</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1990–1994</td><td><code>421102</code> Huangzhou District; <code>421121</code> Tuanfeng County</td></tr>
    <tr><td><code>422121</code></td><td>Huanggang County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1989</td><td><code>420700</code> Ezhou; <code>422103</code> Huangzhou</td></tr>
    <tr><td><code>422122</code></td><td>Xinzhou County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1982</td><td><code>420124</code> Xinzhou County</td></tr>
    <tr><td><code>422123</code></td><td>Hong'an County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1994</td><td><code>421122</code> Hong'an County</td></tr>
    <tr><td><code>422124</code></td><td>Macheng County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1985</td><td><code>422101</code> Echeng</td></tr>
    <tr><td><code>422125</code></td><td>Luotian County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1994</td><td><code>421123</code> Luotian County</td></tr>
    <tr><td><code>422126</code></td><td>Yingshan County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1994</td><td><code>421124</code> Yingshan County</td></tr>
    <tr><td><code>422127</code></td><td>Xishui County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1994</td><td><code>421125</code> Xishui County</td></tr>
    <tr><td><code>422128</code></td><td>Qichun County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1994</td><td><code>421126</code> Qichun County</td></tr>
    <tr><td><code>422129</code></td><td>Guangji County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1986</td><td><code>422102</code> Wuxue</td></tr>
    <tr><td><code>422130</code></td><td>Huangmei County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1994</td><td><code>421127</code> Huangmei County</td></tr>
    <tr><td><code>422131</code></td><td>Echeng County</td><td>Retired</td><td>Hubei / Huanggang Prefecture</td><td>1981–1982</td><td><code>420700</code> Ezhou</td></tr>
    <tr><td><code>422200</code></td><td>Xiaogan Prefecture</td><td>Retired</td><td>Hubei</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>422201</code></td><td>Xiaogan</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1983–1992</td><td><code>420902</code> Xiaonan District; <code>420921</code> Xiaochang County</td></tr>
    <tr><td><code>422202</code></td><td>Yingcheng</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1986–1992</td><td><code>420981</code> Yingcheng</td></tr>
    <tr><td><code>422203</code></td><td>Anlu</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1987–1992</td><td><code>420982</code> Anlu</td></tr>
    <tr><td><code>422204</code></td><td>Guangshui</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1988–1992</td><td><code>420983</code> Guangshui</td></tr>
    <tr><td><code>422221</code></td><td>Xiaogan County</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1981–1982</td><td><code>422201</code> Xiaogan</td></tr>
    <tr><td><code>422222</code></td><td>Huangpi County</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1981–1982</td><td><code>420123</code> Huangpi County</td></tr>
    <tr><td><code>422223</code></td><td>Dawu County</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1981–1992</td><td><code>420922</code> Dawu County</td></tr>
    <tr><td><code>422224</code></td><td>Yingshan County</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1981–1987</td><td><code>422204</code> Guangshui</td></tr>
    <tr><td><code>422225</code></td><td>Anlu County</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1981–1986</td><td><code>422203</code> Anlu</td></tr>
    <tr><td><code>422226</code></td><td>Yunmeng County</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1981–1992</td><td><code>420923</code> Yunmeng County</td></tr>
    <tr><td><code>422227</code></td><td>Yingcheng County</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1981–1985</td><td><code>422202</code> Yingcheng</td></tr>
    <tr><td><code>422228</code></td><td>Hanchuan County</td><td>Retired</td><td>Hubei / Xiaogan Prefecture</td><td>1981–1992</td><td><code>420924</code> Hanchuan County</td></tr>
    <tr><td><code>422300</code></td><td>Xianning Prefecture</td><td>Retired</td><td>Hubei</td><td>1981–1997</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>422301</code></td><td>Xianning</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1983–1997</td><td><code>421202</code> Xian'an District</td></tr>
    <tr><td><code>422302</code></td><td>Puqi</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1986–1997</td><td><code>421281</code> Chibi</td></tr>
    <tr><td><code>422321</code></td><td>Xianning County</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1981–1982</td><td><code>422301</code> Xianning</td></tr>
    <tr><td><code>422322</code></td><td>Jiayu County</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1981–1997</td><td><code>421221</code> Jiayu County</td></tr>
    <tr><td><code>422323</code></td><td>Puqi County</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1981–1985</td><td><code>422302</code> Puqi</td></tr>
    <tr><td><code>422324</code></td><td>Tongcheng County</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1981–1997</td><td><code>421222</code> Tongcheng County</td></tr>
    <tr><td><code>422325</code></td><td>Chongyang County</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1981–1997</td><td><code>421223</code> Chongyang County</td></tr>
    <tr><td><code>422326</code></td><td>Tongshan County</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1981–1997</td><td><code>421224</code> Tongshan County</td></tr>
    <tr><td><code>422327</code></td><td>Yangxin County</td><td>Retired</td><td>Hubei / Xianning Prefecture</td><td>1981–1995</td><td><code>420222</code> Yangxin County</td></tr>
    <tr><td><code>422400</code></td><td>Jingzhou Prefecture</td><td>Retired</td><td>Hubei</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>422401</code></td><td>Jingmen</td><td>Renamed</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1982</td><td>code unchanged; now Jingmen</td></tr>
    <tr><td><code>422401</code></td><td>Xiantao</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1986–1993</td><td><code>429004</code> Xiantao</td></tr>
    <tr><td><code>422402</code></td><td>Shishou</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1986–1993</td><td><code>421081</code> Shishou</td></tr>
    <tr><td><code>422403</code></td><td>Honghu</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1987–1993</td><td><code>421083</code> Honghu</td></tr>
    <tr><td><code>422404</code></td><td>Tianmen</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1987–1993</td><td><code>429006</code> Tianmen</td></tr>
    <tr><td><code>422405</code></td><td>Qianjiang</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1988–1993</td><td><code>429005</code> Qianjiang</td></tr>
    <tr><td><code>422406</code></td><td>Zhongxiang</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1992–1993</td><td><code>421082</code> Zhongxiang</td></tr>
    <tr><td><code>422421</code></td><td>Jiangling County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1993</td><td><code>420400</code> Shashi; <code>421003</code> Jingzhou District; <code>421004</code> Jiangling District</td></tr>
    <tr><td><code>422422</code></td><td>Songzi County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1993</td><td><code>421024</code> Jiangling County</td></tr>
    <tr><td><code>422423</code></td><td>Gong'an County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1993</td><td><code>421022</code> Gong'an County</td></tr>
    <tr><td><code>422424</code></td><td>Shishou County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1985</td><td><code>422402</code> Shishou</td></tr>
    <tr><td><code>422425</code></td><td>Jianli County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1993</td><td><code>421023</code> Jianli County</td></tr>
    <tr><td><code>422426</code></td><td>Honghu County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1986</td><td><code>422403</code> Honghu</td></tr>
    <tr><td><code>422427</code></td><td>Mianyang County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1985</td><td><code>422401</code> Jingmen</td></tr>
    <tr><td><code>422428</code></td><td>Tianmen County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1986</td><td><code>422404</code> Tianmen</td></tr>
    <tr><td><code>422429</code></td><td>Qianjiang County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1987</td><td><code>422405</code> Qianjiang</td></tr>
    <tr><td><code>422430</code></td><td>Jingmen County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1982</td><td><code>420800</code> Jingmen</td></tr>
    <tr><td><code>422431</code></td><td>Zhongxiang County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1991</td><td><code>422406</code> Zhongxiang</td></tr>
    <tr><td><code>422432</code></td><td>Jingshan County</td><td>Retired</td><td>Hubei / Jingzhou Prefecture</td><td>1981–1993</td><td><code>421025</code> Jingshan County</td></tr>
    <tr><td><code>422500</code></td><td>Xiangyang Prefecture</td><td>Retired</td><td>Hubei</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>422501</code></td><td>Suizhou</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420619</code> Suizhou</td></tr>
    <tr><td><code>422502</code></td><td>Laohekou</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420620</code> Laohekou</td></tr>
    <tr><td><code>422521</code></td><td>Xiangyang County</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420621</code> Xiangyang County</td></tr>
    <tr><td><code>422522</code></td><td>Zaoyang County</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420622</code> Zaoyang County</td></tr>
    <tr><td><code>422523</code></td><td>Sui County</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420619</code> Suizhou</td></tr>
    <tr><td><code>422524</code></td><td>Yicheng County</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420623</code> Yicheng County</td></tr>
    <tr><td><code>422525</code></td><td>Nanzhang County</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420624</code> Nanzhang County</td></tr>
    <tr><td><code>422526</code></td><td>Guanghua County</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420620</code> Laohekou</td></tr>
    <tr><td><code>422527</code></td><td>Gucheng County</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420625</code> Gucheng County</td></tr>
    <tr><td><code>422528</code></td><td>Baokang County</td><td>Retired</td><td>Hubei / Xiangyang Prefecture</td><td>1981–1982</td><td><code>420626</code> Baokang County</td></tr>
    <tr><td><code>422600</code></td><td>Yunyang Prefecture</td><td>Retired</td><td>Hubei</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>422601</code></td><td>Danjiangkou</td><td>Retired</td><td>Hubei / Yunyang Prefecture</td><td>1983–1993</td><td><code>420381</code> Danjiangkou</td></tr>
    <tr><td><code>422621</code></td><td>Jun County</td><td>Retired</td><td>Hubei / Yunyang Prefecture</td><td>1981–1982</td><td><code>422601</code> Danjiangkou</td></tr>
    <tr><td><code>422622</code></td><td>Yun County</td><td>Retired</td><td>Hubei / Yunyang Prefecture</td><td>1981–1993</td><td><code>420321</code> Yun County</td></tr>
    <tr><td><code>422623</code></td><td>Yunxi County</td><td>Retired</td><td>Hubei / Yunyang Prefecture</td><td>1981–1993</td><td><code>420322</code> Yunxi County</td></tr>
    <tr><td><code>422624</code></td><td>Zhushan County</td><td>Retired</td><td>Hubei / Yunyang Prefecture</td><td>1981–1993</td><td><code>420323</code> Zhushan County</td></tr>
    <tr><td><code>422625</code></td><td>Zhuxi County</td><td>Retired</td><td>Hubei / Yunyang Prefecture</td><td>1981–1993</td><td><code>420324</code> Zhuxi County</td></tr>
    <tr><td><code>422626</code></td><td>Fang County</td><td>Retired</td><td>Hubei / Yunyang Prefecture</td><td>1981–1993</td><td><code>420325</code> Fang County</td></tr>
    <tr><td><code>422627</code></td><td>Shennongjia Forestry District</td><td>Retired</td><td>Hubei / Yunyang Prefecture</td><td>1981–1982</td><td><code>422921</code> Shennongjia Forestry District</td></tr>
    <tr><td><code>422700</code></td><td>Yichang Prefecture</td><td>Retired</td><td>Hubei</td><td>1981–1991</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>422701</code></td><td>Zhicheng</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1987–1991</td><td><code>420581</code> Yidou</td></tr>
    <tr><td><code>422702</code></td><td>Dangyang</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1988–1991</td><td><code>420582</code> Dangyang</td></tr>
    <tr><td><code>422721</code></td><td>Yichang County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1981–1991</td><td><code>420500</code> Yichang; <code>420521</code> Yichang County</td></tr>
    <tr><td><code>422722</code></td><td>Yidou County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1981–1986</td><td><code>422701</code> Zhicheng</td></tr>
    <tr><td><code>422723</code></td><td>Zhijiang County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1981–1991</td><td><code>420523</code> Zhijiang County</td></tr>
    <tr><td><code>422724</code></td><td>Dangyang County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1981–1987</td><td><code>422702</code> Dangyang</td></tr>
    <tr><td><code>422725</code></td><td>Yuan'an County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1981–1991</td><td><code>420525</code> Yuan'an County</td></tr>
    <tr><td><code>422726</code></td><td>Xingshan County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1981–1991</td><td><code>420526</code> Xingshan County</td></tr>
    <tr><td><code>422727</code></td><td>Zigui County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1981–1991</td><td><code>420527</code> Zigui County</td></tr>
    <tr><td><code>422728</code></td><td>Zhangyang County</td><td>Renamed</td><td>Hubei / Yichang Prefecture</td><td>1981–1983</td><td>code unchanged; now Zhangyang County</td></tr>
    <tr><td><code>422728</code></td><td>Changyang Tujia Autonomous County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1984–1991</td><td><code>420528</code> Changyang Tujia Autonomous County</td></tr>
    <tr><td><code>422729</code></td><td>Wufeng County</td><td>Renamed</td><td>Hubei / Yichang Prefecture</td><td>1981–1983</td><td>code unchanged; now Wufeng County</td></tr>
    <tr><td><code>422729</code></td><td>Wufeng Tujia Autonomous County</td><td>Retired</td><td>Hubei / Yichang Prefecture</td><td>1984–1991</td><td><code>420529</code> Wufeng Tujia Autonomous County</td></tr>
    <tr><td><code>422800</code></td><td>Enshi Prefecture</td><td>Renamed</td><td>Hubei</td><td>1981–1982</td><td>code unchanged; now Enshi Tujia Miao Autonomous Prefecture</td></tr>
    <tr><td><code>422800</code></td><td>Exi Tujia Miao Autonomous Prefecture</td><td>Renamed</td><td>Hubei</td><td>1983–1992</td><td>code unchanged; now Enshi Tujia Miao Autonomous Prefecture</td></tr>
    <tr><td><code>422801</code></td><td>Enshi</td><td>Renamed</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td>code unchanged; now Enshi</td></tr>
    <tr><td><code>422801</code></td><td>Enshi</td><td>Renamed</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1983–1992</td><td>code unchanged; now Enshi</td></tr>
    <tr><td><code>422802</code></td><td>Lichuan</td><td>Renamed</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1986–1992</td><td>code unchanged; now Lichuan</td></tr>
    <tr><td><code>422821</code></td><td>Enshi County</td><td>Retired</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td><code>422801</code> Enshi</td></tr>
    <tr><td><code>422822</code></td><td>Jianshi County</td><td>Renamed</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td>code unchanged; now Jianshi County</td></tr>
    <tr><td><code>422822</code></td><td>Jianshi County</td><td>Renamed</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1983–1992</td><td>code unchanged; now Jianshi County</td></tr>
    <tr><td><code>422823</code></td><td>Badong County</td><td>Renamed</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td>code unchanged; now Badong County</td></tr>
    <tr><td><code>422823</code></td><td>Badong County</td><td>Renamed</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1983–1992</td><td>code unchanged; now Badong County</td></tr>
    <tr><td><code>422824</code></td><td>Lichuan County</td><td>Renamed</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td>code unchanged; now Lichuan County</td></tr>
    <tr><td><code>422824</code></td><td>Lichuan County</td><td>Retired</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1983–1985</td><td><code>422802</code> Lichuan</td></tr>
    <tr><td><code>422825</code></td><td>Xuan'en County</td><td>Renamed</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td>code unchanged; now Xuan'en County</td></tr>
    <tr><td><code>422825</code></td><td>Xuan'en County</td><td>Renamed</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1983–1992</td><td>code unchanged; now Xuan'en County</td></tr>
    <tr><td><code>422826</code></td><td>Xianfeng County</td><td>Renamed</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td>code unchanged; now Xianfeng County</td></tr>
    <tr><td><code>422826</code></td><td>Xianfeng County</td><td>Renamed</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1983–1992</td><td>code unchanged; now Xianfeng County</td></tr>
    <tr><td><code>422827</code></td><td>Laifeng Tujia Autonomous County</td><td>Renamed</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td>code unchanged; now Laifeng County</td></tr>
    <tr><td><code>422827</code></td><td>Laifeng County</td><td>Renamed</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1983–1992</td><td>code unchanged; now Laifeng County</td></tr>
    <tr><td><code>422828</code></td><td>Hefeng Tujia Autonomous County</td><td>Renamed</td><td>Hubei / Enshi Prefecture</td><td>1981–1982</td><td>code unchanged; now Hefeng County</td></tr>
    <tr><td><code>422828</code></td><td>Hefeng County</td><td>Renamed</td><td>Hubei / Exi Tujia Miao Autonomous Prefecture</td><td>1983–1992</td><td>code unchanged; now Hefeng County</td></tr>
    <tr><td><code>422921</code></td><td>Shennongjia Forestry District</td><td>Renamed</td><td>Hubei</td><td>1983–1985</td><td>code unchanged; now Shennongjia Forestry District</td></tr>
    <tr><td><code>422921</code></td><td>Shennongjia Forestry District</td><td>Retired</td><td>Hubei</td><td>1990–1993</td><td><code>429021</code> Shennongjia Forestry District</td></tr>
    <tr><td><code>429001</code></td><td>Suizhou</td><td>Renamed</td><td>Hubei</td><td>1986–1989</td><td>code unchanged; now Suizhou</td></tr>
    <tr><td><code>429001</code></td><td>Suizhou</td><td>Retired</td><td>Hubei</td><td>1994–1999</td><td><code>421302</code> Cengdou District</td></tr>
    <tr><td><code>429002</code></td><td>Laohekou</td><td>Retired</td><td>Hubei</td><td>1986–1989</td><td><code>420682</code> Laohekou</td></tr>
    <tr><td><code>429003</code></td><td>Zaoyang</td><td>Retired</td><td>Hubei</td><td>1988–1989</td><td><code>420683</code> Zaoyang</td></tr>
    <tr><td><code>429021</code></td><td>Shennongjia Forestry District</td><td>Renamed</td><td>Hubei</td><td>1986–1989</td><td>code unchanged; now Shennongjia Forestry District</td></tr>
    <tr><td><code>430102</code></td><td>Dongqu District</td><td>Renamed</td><td>Hunan / Changsha</td><td>1983–1995</td><td>code unchanged; now Furong District</td></tr>
    <tr><td><code>430103</code></td><td>Nanqu District</td><td>Renamed</td><td>Hunan / Changsha</td><td>1983–1995</td><td>code unchanged; now Tianxin District</td></tr>
    <tr><td><code>430104</code></td><td>Xiqu District</td><td>Renamed</td><td>Hunan / Changsha</td><td>1983–1995</td><td>code unchanged; now Yuelu District</td></tr>
    <tr><td><code>430105</code></td><td>Beiqu District</td><td>Renamed</td><td>Hunan / Changsha</td><td>1983–1995</td><td>code unchanged; now Kaifu District</td></tr>
    <tr><td><code>430111</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Hunan / Changsha</td><td>1983–1995</td><td>code unchanged; now Yuhua District</td></tr>
    <tr><td><code>430122</code></td><td>Wangcheng County</td><td>Retired</td><td>Hunan / Changsha</td><td>1981–2010</td><td><code>430104</code> Yuelu District; <code>430105</code> Kaifu District; <code>430112</code> Wangcheng District</td></tr>
    <tr><td><code>430123</code></td><td>Liuyang County</td><td>Retired</td><td>Hunan / Changsha</td><td>1983–1992</td><td><code>430181</code> Liuyang</td></tr>
    <tr><td><code>430124</code></td><td>Ningxiang County</td><td>Retired</td><td>Hunan / Changsha</td><td>1983–2016</td><td><code>430182</code> Ningxiang</td></tr>
    <tr><td><code>430202</code></td><td>Dongqu District</td><td>Renamed</td><td>Hunan / Zhuzhou</td><td>1983–1996</td><td>code unchanged; now Hetang District</td></tr>
    <tr><td><code>430203</code></td><td>Beiqu District</td><td>Renamed</td><td>Hunan / Zhuzhou</td><td>1983–1996</td><td>code unchanged; now Lusong District</td></tr>
    <tr><td><code>430204</code></td><td>Nanqu District</td><td>Renamed</td><td>Hunan / Zhuzhou</td><td>1983–1996</td><td>code unchanged; now Shifeng District</td></tr>
    <tr><td><code>430211</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Hunan / Zhuzhou</td><td>1983–1996</td><td>code unchanged; now Tianyuan District</td></tr>
    <tr><td><code>430219</code></td><td>Liling</td><td>Retired</td><td>Hunan / Zhuzhou</td><td>1985</td><td><code>439001</code> Liling</td></tr>
    <tr><td><code>430221</code></td><td>Zhuzhou County</td><td>Retired</td><td>Hunan / Zhuzhou</td><td>1981–2017</td><td><code>430211</code> Tianyuan District; <code>430211</code> Tianyuan District; <code>430212</code> Lukou District</td></tr>
    <tr><td><code>430222</code></td><td>Liling County</td><td>Retired</td><td>Hunan / Zhuzhou</td><td>1983–1984</td><td><code>430219</code> Liling</td></tr>
    <tr><td><code>430225</code></td><td>Ling County</td><td>Renamed</td><td>Hunan / Zhuzhou</td><td>1983–1993</td><td>code unchanged; now Yanling County</td></tr>
    <tr><td><code>430303</code></td><td>Xiangjiang District</td><td>Retired</td><td>Hunan / Xiangtan</td><td>1983–1991</td><td><code>430302</code> Yuhu District</td></tr>
    <tr><td><code>430305</code></td><td>Bantang District</td><td>Retired</td><td>Hunan / Xiangtan</td><td>1983–1991</td><td><code>430304</code> Yuetang District</td></tr>
    <tr><td><code>430306</code></td><td>Shaoshan District</td><td>Retired</td><td>Hunan / Xiangtan</td><td>1988–1989</td><td><code>430382</code> Shaoshan</td></tr>
    <tr><td><code>430311</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hunan / Xiangtan</td><td>1983–1991</td><td><code>430302</code> Yuhu District; <code>430304</code> Yuetang District</td></tr>
    <tr><td><code>430312</code></td><td>Shaoshan District</td><td>Retired</td><td>Hunan / Xiangtan</td><td>1984–1987</td><td><code>430306</code> Shaoshan District</td></tr>
    <tr><td><code>430322</code></td><td>Xiangxiang County</td><td>Retired</td><td>Hunan / Xiangtan</td><td>1983–1985</td><td><code>439002</code> Xiangxiang</td></tr>
    <tr><td><code>430402</code></td><td>Jiangdong District</td><td>Retired</td><td>Hunan / Hengyang</td><td>1983–2000</td><td><code>430405</code> Zhuhui District</td></tr>
    <tr><td><code>430403</code></td><td>Chengnan District</td><td>Retired</td><td>Hunan / Hengyang</td><td>1983–2000</td><td><code>430406</code> Yanfeng District; <code>430408</code> Zhengxiang District</td></tr>
    <tr><td><code>430404</code></td><td>Chengbei District</td><td>Retired</td><td>Hunan / Hengyang</td><td>1983–2000</td><td><code>430407</code> Shigu District; <code>430408</code> Zhengxiang District</td></tr>
    <tr><td><code>430411</code></td><td>Jiaoqu District</td><td>Retired</td><td>Hunan / Hengyang</td><td>1983–2000</td><td><code>430405</code> Zhuhui District; <code>430406</code> Yanfeng District; <code>430407</code> Shigu District; <code>430408</code> Zhengxiang District</td></tr>
    <tr><td><code>430425</code></td><td>Changning County</td><td>Retired</td><td>Hunan / Hengyang</td><td>1983–1995</td><td><code>430482</code> Changning</td></tr>
    <tr><td><code>430427</code></td><td>Leiyang County</td><td>Retired</td><td>Hunan / Hengyang</td><td>1983–1985</td><td><code>439003</code> Leiyang</td></tr>
    <tr><td><code>430502</code></td><td>Dongqu District</td><td>Renamed</td><td>Hunan / Shaoyang</td><td>1983–1996</td><td>code unchanged; now Shuangqing District</td></tr>
    <tr><td><code>430503</code></td><td>Xiqu District</td><td>Renamed</td><td>Hunan / Shaoyang</td><td>1983–1996</td><td>code unchanged; now Daxiang District</td></tr>
    <tr><td><code>430504</code></td><td>Qiaotou District</td><td>Retired</td><td>Hunan / Shaoyang</td><td>1983–1986</td><td><code>430502</code> Shuangqing District</td></tr>
    <tr><td><code>430511</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Hunan / Shaoyang</td><td>1983–1996</td><td>code unchanged; now Beita District</td></tr>
    <tr><td><code>430521</code></td><td>Shaodong County</td><td>Retired</td><td>Hunan / Shaoyang</td><td>1983–2018</td><td><code>430582</code> Shaodong</td></tr>
    <tr><td><code>430526</code></td><td>Wugang County</td><td>Retired</td><td>Hunan / Shaoyang</td><td>1986–1993</td><td><code>430581</code> Wugang</td></tr>
    <tr><td><code>430602</code></td><td>Nanqu District</td><td>Renamed</td><td>Hunan / Yueyang</td><td>1984–1995</td><td>code unchanged; now Yueyanglou District</td></tr>
    <tr><td><code>430603</code></td><td>Beiqu District</td><td>Renamed</td><td>Hunan / Yueyang</td><td>1984–1995</td><td>code unchanged; now Yunxi District</td></tr>
    <tr><td><code>430611</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Hunan / Yueyang</td><td>1984–1995</td><td>code unchanged; now Junshan District</td></tr>
    <tr><td><code>430622</code></td><td>Linxiang County</td><td>Retired</td><td>Hunan / Yueyang</td><td>1986–1991</td><td><code>430682</code> Linxiang</td></tr>
    <tr><td><code>430625</code></td><td>Miluo County</td><td>Retired</td><td>Hunan / Yueyang</td><td>1986</td><td><code>439004</code> Miluo</td></tr>
    <tr><td><code>430800</code></td><td>Dayong</td><td>Renamed</td><td>Hunan</td><td>1988–1993</td><td>code unchanged; now Zhangjiajie</td></tr>
    <tr><td><code>430802</code></td><td>Yongding District</td><td>Renamed</td><td>Hunan / Dayong</td><td>1988–1993</td><td>code unchanged; now Yongding District</td></tr>
    <tr><td><code>430811</code></td><td>Wulingyuan District</td><td>Renamed</td><td>Hunan / Dayong</td><td>1988–1993</td><td>code unchanged; now Wulingyuan District</td></tr>
    <tr><td><code>430821</code></td><td>Cili County</td><td>Renamed</td><td>Hunan / Dayong</td><td>1988–1993</td><td>code unchanged; now Cili County</td></tr>
    <tr><td><code>430822</code></td><td>Sangzhi County</td><td>Renamed</td><td>Hunan / Dayong</td><td>1988–1993</td><td>code unchanged; now Sangzhi County</td></tr>
    <tr><td><code>431102</code></td><td>Zhishan District</td><td>Renamed</td><td>Hunan / Yongzhou</td><td>1995–2004</td><td>code unchanged; now Lingling District</td></tr>
    <tr><td><code>431121</code></td><td>Qiyang County</td><td>Retired</td><td>Hunan / Yongzhou</td><td>1995–2020</td><td><code>431181</code> Qiyang</td></tr>
    <tr><td><code>432100</code></td><td>Xiangtan Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>432121</code></td><td>Xiangtan County</td><td>Retired</td><td>Hunan / Xiangtan Prefecture</td><td>1981–1982</td><td><code>430321</code> Xiangtan County</td></tr>
    <tr><td><code>432122</code></td><td>Xiangxiang County</td><td>Retired</td><td>Hunan / Xiangtan Prefecture</td><td>1981–1982</td><td><code>430322</code> Xiangxiang County</td></tr>
    <tr><td><code>432123</code></td><td>Liling County</td><td>Retired</td><td>Hunan / Xiangtan Prefecture</td><td>1981–1982</td><td><code>430222</code> Liling County</td></tr>
    <tr><td><code>432124</code></td><td>Liuyang County</td><td>Retired</td><td>Hunan / Xiangtan Prefecture</td><td>1981–1982</td><td><code>430123</code> Liuyang County</td></tr>
    <tr><td><code>432125</code></td><td>You County</td><td>Retired</td><td>Hunan / Xiangtan Prefecture</td><td>1981–1982</td><td><code>430223</code> You County</td></tr>
    <tr><td><code>432126</code></td><td>Chaling County</td><td>Retired</td><td>Hunan / Xiangtan Prefecture</td><td>1981–1982</td><td><code>430224</code> Chaling County</td></tr>
    <tr><td><code>432127</code></td><td>Ling County</td><td>Retired</td><td>Hunan / Xiangtan Prefecture</td><td>1981–1982</td><td><code>430225</code> Yanling County</td></tr>
    <tr><td><code>432200</code></td><td>Yueyang Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1985</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>432201</code></td><td>Yueyang</td><td>Retired</td><td>Hunan / Yueyang Prefecture</td><td>1981–1982</td><td><code>430600</code> Yueyang; <code>430621</code> Yueyang County</td></tr>
    <tr><td><code>432222</code></td><td>Pingjiang County</td><td>Retired</td><td>Hunan / Yueyang Prefecture</td><td>1981–1985</td><td><code>430626</code> Pingjiang County</td></tr>
    <tr><td><code>432223</code></td><td>Xiangyin County</td><td>Retired</td><td>Hunan / Yueyang Prefecture</td><td>1981–1985</td><td><code>430624</code> Xiangyin County</td></tr>
    <tr><td><code>432224</code></td><td>Miluo County</td><td>Retired</td><td>Hunan / Yueyang Prefecture</td><td>1981–1985</td><td><code>430625</code> Miluo County</td></tr>
    <tr><td><code>432225</code></td><td>Linxiang County</td><td>Retired</td><td>Hunan / Yueyang Prefecture</td><td>1981–1985</td><td><code>430603</code> Yunxi District; <code>430622</code> Linxiang County</td></tr>
    <tr><td><code>432226</code></td><td>Huarong County</td><td>Retired</td><td>Hunan / Yueyang Prefecture</td><td>1981–1985</td><td><code>430623</code> Huarong County</td></tr>
    <tr><td><code>432300</code></td><td>Yiyang Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>432301</code></td><td>Yiyang</td><td>Retired</td><td>Hunan / Yiyang Prefecture</td><td>1981–1993</td><td><code>430902</code> Ziyang District; <code>430903</code> Heshan District</td></tr>
    <tr><td><code>432302</code></td><td>Yuanjiang</td><td>Retired</td><td>Hunan / Yiyang Prefecture</td><td>1988–1993</td><td><code>430981</code> Yuanjiang</td></tr>
    <tr><td><code>432321</code></td><td>Yiyang County</td><td>Retired</td><td>Hunan / Yiyang Prefecture</td><td>1981–1993</td><td><code>432301</code> Yiyang; <code>430902</code> Ziyang District; <code>430903</code> Heshan District</td></tr>
    <tr><td><code>432322</code></td><td>Nan County</td><td>Retired</td><td>Hunan / Yiyang Prefecture</td><td>1981–1993</td><td><code>430921</code> Nan County</td></tr>
    <tr><td><code>432323</code></td><td>Yuanjiang County</td><td>Retired</td><td>Hunan / Yiyang Prefecture</td><td>1981–1987</td><td><code>432302</code> Yuanjiang</td></tr>
    <tr><td><code>432324</code></td><td>Ningxiang County</td><td>Retired</td><td>Hunan / Yiyang Prefecture</td><td>1981–1982</td><td><code>430124</code> Ningxiang County</td></tr>
    <tr><td><code>432325</code></td><td>Taojiang County</td><td>Retired</td><td>Hunan / Yiyang Prefecture</td><td>1981–1993</td><td><code>430922</code> Taojiang County</td></tr>
    <tr><td><code>432326</code></td><td>Anhua County</td><td>Retired</td><td>Hunan / Yiyang Prefecture</td><td>1981–1993</td><td><code>430923</code> Anhua County</td></tr>
    <tr><td><code>432400</code></td><td>Changde Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1987</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>432401</code></td><td>Changde</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430702</code> Wuling District</td></tr>
    <tr><td><code>432402</code></td><td>Jinshi</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>439005</code> Jinshi</td></tr>
    <tr><td><code>432421</code></td><td>Changde County</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430702</code> Wuling District; <code>430703</code> Dingcheng District</td></tr>
    <tr><td><code>432422</code></td><td>Anxiang County</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430721</code> Anxiang County</td></tr>
    <tr><td><code>432423</code></td><td>Hanshou County</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430722</code> Hanshou County</td></tr>
    <tr><td><code>432424</code></td><td>Li County</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430723</code> Li County</td></tr>
    <tr><td><code>432425</code></td><td>Linli County</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430724</code> Linli County</td></tr>
    <tr><td><code>432426</code></td><td>Taoyuan County</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430725</code> Taoyuan County</td></tr>
    <tr><td><code>432427</code></td><td>Shimen County</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430726</code> Shimen County</td></tr>
    <tr><td><code>432428</code></td><td>Cili County</td><td>Retired</td><td>Hunan / Changde Prefecture</td><td>1981–1987</td><td><code>430811</code> Wulingyuan District; <code>430821</code> Cili County</td></tr>
    <tr><td><code>432500</code></td><td>Lianyuan Prefecture</td><td>Renamed</td><td>Hunan</td><td>1981</td><td>code unchanged; now Lianyuan Prefecture</td></tr>
    <tr><td><code>432500</code></td><td>Loudi Prefecture</td><td>Retired</td><td>Hunan</td><td>1982–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>432501</code></td><td>Loudi</td><td>Renamed</td><td>Hunan / Lianyuan Prefecture</td><td>1981</td><td>code unchanged; now Loudi</td></tr>
    <tr><td><code>432501</code></td><td>Loudi</td><td>Retired</td><td>Hunan / Loudi Prefecture</td><td>1982–1998</td><td><code>431302</code> Louxing District</td></tr>
    <tr><td><code>432502</code></td><td>Lengshuijiang</td><td>Renamed</td><td>Hunan / Lianyuan Prefecture</td><td>1981</td><td>code unchanged; now Lengshuijiang</td></tr>
    <tr><td><code>432502</code></td><td>Lengshuijiang</td><td>Retired</td><td>Hunan / Loudi Prefecture</td><td>1982–1998</td><td><code>431381</code> Lengshuijiang</td></tr>
    <tr><td><code>432503</code></td><td>Lianyuan</td><td>Retired</td><td>Hunan / Loudi Prefecture</td><td>1987–1998</td><td><code>431382</code> Lianyuan</td></tr>
    <tr><td><code>432521</code></td><td>Lianyuan County</td><td>Renamed</td><td>Hunan / Lianyuan Prefecture</td><td>1981</td><td>code unchanged; now Lianyuan County</td></tr>
    <tr><td><code>432521</code></td><td>Lianyuan County</td><td>Retired</td><td>Hunan / Loudi Prefecture</td><td>1982–1986</td><td><code>432501</code> Loudi; <code>432503</code> Lianyuan</td></tr>
    <tr><td><code>432522</code></td><td>Shuangfeng County</td><td>Renamed</td><td>Hunan / Lianyuan Prefecture</td><td>1981</td><td>code unchanged; now Shuangfeng County</td></tr>
    <tr><td><code>432522</code></td><td>Shuangfeng County</td><td>Retired</td><td>Hunan / Loudi Prefecture</td><td>1982–1998</td><td><code>431321</code> Shuangfeng County</td></tr>
    <tr><td><code>432523</code></td><td>Shaodong County</td><td>Renamed</td><td>Hunan / Lianyuan Prefecture</td><td>1981</td><td>code unchanged; now Shaodong County</td></tr>
    <tr><td><code>432523</code></td><td>Shaodong County</td><td>Retired</td><td>Hunan / Loudi Prefecture</td><td>1982</td><td><code>430521</code> Shaodong County</td></tr>
    <tr><td><code>432524</code></td><td>Xinhua County</td><td>Renamed</td><td>Hunan / Lianyuan Prefecture</td><td>1981</td><td>code unchanged; now Xinhua County</td></tr>
    <tr><td><code>432524</code></td><td>Xinhua County</td><td>Retired</td><td>Hunan / Loudi Prefecture</td><td>1982–1998</td><td><code>431322</code> Xinhua County</td></tr>
    <tr><td><code>432525</code></td><td>Xinshao County</td><td>Renamed</td><td>Hunan / Lianyuan Prefecture</td><td>1981</td><td>code unchanged; now Xinshao County</td></tr>
    <tr><td><code>432525</code></td><td>Xinshao County</td><td>Retired</td><td>Hunan / Loudi Prefecture</td><td>1982</td><td><code>430522</code> Xinshao County</td></tr>
    <tr><td><code>432600</code></td><td>Shaoyang Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1985</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>432621</code></td><td>Shaoyang County</td><td>Retired</td><td>Hunan / Shaoyang Prefecture</td><td>1981–1985</td><td><code>430523</code> Shaoyang County</td></tr>
    <tr><td><code>432622</code></td><td>Longhui County</td><td>Retired</td><td>Hunan / Shaoyang Prefecture</td><td>1981–1985</td><td><code>430524</code> Longhui County</td></tr>
    <tr><td><code>432623</code></td><td>Wugang County</td><td>Retired</td><td>Hunan / Shaoyang Prefecture</td><td>1981–1985</td><td><code>430526</code> Wugang County</td></tr>
    <tr><td><code>432624</code></td><td>Dongkou County</td><td>Retired</td><td>Hunan / Shaoyang Prefecture</td><td>1981–1985</td><td><code>430525</code> Dongkou County</td></tr>
    <tr><td><code>432625</code></td><td>Xinning County</td><td>Retired</td><td>Hunan / Shaoyang Prefecture</td><td>1981–1985</td><td><code>430528</code> Xinning County</td></tr>
    <tr><td><code>432626</code></td><td>Suining County</td><td>Retired</td><td>Hunan / Shaoyang Prefecture</td><td>1981–1985</td><td><code>430527</code> Suining County</td></tr>
    <tr><td><code>432627</code></td><td>Chengbu Miao Autonomous County</td><td>Retired</td><td>Hunan / Shaoyang Prefecture</td><td>1981–1985</td><td><code>430529</code> Chengbu Miao Autonomous County</td></tr>
    <tr><td><code>432700</code></td><td>Hengyang Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>432721</code></td><td>Hengyang County</td><td>Retired</td><td>Hunan / Hengyang Prefecture</td><td>1981–1982</td><td><code>430421</code> Hengyang County</td></tr>
    <tr><td><code>432722</code></td><td>Hengnan County</td><td>Retired</td><td>Hunan / Hengyang Prefecture</td><td>1981–1982</td><td><code>430422</code> Hengnan County</td></tr>
    <tr><td><code>432723</code></td><td>Hengshan County</td><td>Retired</td><td>Hunan / Hengyang Prefecture</td><td>1981–1982</td><td><code>430423</code> Hengshan County</td></tr>
    <tr><td><code>432724</code></td><td>Hengdong County</td><td>Retired</td><td>Hunan / Hengyang Prefecture</td><td>1981–1982</td><td><code>430424</code> Hengdong County</td></tr>
    <tr><td><code>432725</code></td><td>Changning County</td><td>Retired</td><td>Hunan / Hengyang Prefecture</td><td>1981–1982</td><td><code>430425</code> Changning County</td></tr>
    <tr><td><code>432726</code></td><td>Qidong County</td><td>Retired</td><td>Hunan / Hengyang Prefecture</td><td>1981–1982</td><td><code>430426</code> Qidong County</td></tr>
    <tr><td><code>432727</code></td><td>Qiyang County</td><td>Retired</td><td>Hunan / Hengyang Prefecture</td><td>1981–1982</td><td><code>432930</code> Qiyang County</td></tr>
    <tr><td><code>432800</code></td><td>Chenzhou Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>432801</code></td><td>Chenzhou</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431002</code> Beihu District; <code>431003</code> Suxian District</td></tr>
    <tr><td><code>432802</code></td><td>Zixing</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1984–1993</td><td><code>431081</code> Zixing</td></tr>
    <tr><td><code>432821</code></td><td>Chen County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>432801</code> Chenzhou; <code>432802</code> Zixing; <code>431002</code> Beihu District; <code>431003</code> Suxian District</td></tr>
    <tr><td><code>432822</code></td><td>Guiyang County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431021</code> Guiyang County</td></tr>
    <tr><td><code>432823</code></td><td>Yongxing County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431023</code> Yongxing County</td></tr>
    <tr><td><code>432824</code></td><td>Yizhang County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431022</code> Yizhang County</td></tr>
    <tr><td><code>432825</code></td><td>Zixing County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1983</td><td><code>432802</code> Zixing</td></tr>
    <tr><td><code>432826</code></td><td>Jiahe County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431024</code> Jiahe County</td></tr>
    <tr><td><code>432827</code></td><td>Linwu County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431025</code> Linwu County</td></tr>
    <tr><td><code>432828</code></td><td>Rucheng County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431026</code> Rucheng County</td></tr>
    <tr><td><code>432829</code></td><td>Guidong County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431027</code> Guidong County</td></tr>
    <tr><td><code>432830</code></td><td>Leiyang County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1982</td><td><code>430427</code> Leiyang County</td></tr>
    <tr><td><code>432831</code></td><td>Anren County</td><td>Retired</td><td>Hunan / Chenzhou Prefecture</td><td>1981–1993</td><td><code>431028</code> Anren County</td></tr>
    <tr><td><code>432900</code></td><td>Lingling Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1994</td><td><code>432901</code> Yongzhou</td></tr>
    <tr><td><code>432901</code></td><td>Yongzhou</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1982–1994</td><td><code>431102</code> Lingling District</td></tr>
    <tr><td><code>432902</code></td><td>Lengshuitan</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1984–1994</td><td><code>431103</code> Lengshuitan District</td></tr>
    <tr><td><code>432921</code></td><td>Lingling County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1983</td><td><code>432901</code> Yongzhou; <code>432901</code> Yongzhou; <code>432902</code> Lengshuitan</td></tr>
    <tr><td><code>432922</code></td><td>Dong'an County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1994</td><td><code>431122</code> Dong'an County</td></tr>
    <tr><td><code>432923</code></td><td>Dao County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1994</td><td><code>431124</code> Dao County</td></tr>
    <tr><td><code>432924</code></td><td>Ningyuan County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1994</td><td><code>431126</code> Ningyuan County</td></tr>
    <tr><td><code>432925</code></td><td>Jiangyong County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1994</td><td><code>432926</code> Jianghua Yao Autonomous County; <code>431125</code> Jiangyong County</td></tr>
    <tr><td><code>432926</code></td><td>Jianghua Yao Autonomous County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1994</td><td><code>431129</code> Jianghua Yao Autonomous County</td></tr>
    <tr><td><code>432927</code></td><td>Lanshan County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1994</td><td><code>431127</code> Lanshan County</td></tr>
    <tr><td><code>432928</code></td><td>Xintian County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1994</td><td><code>431128</code> Xintian County</td></tr>
    <tr><td><code>432929</code></td><td>Shuangpai County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1981–1994</td><td><code>431123</code> Shuangpai County</td></tr>
    <tr><td><code>432930</code></td><td>Qiyang County</td><td>Retired</td><td>Hunan / Lingling Prefecture</td><td>1983–1994</td><td><code>431121</code> Qiyang County</td></tr>
    <tr><td><code>433000</code></td><td>Huaihua Prefecture</td><td>Retired</td><td>Hunan</td><td>1981–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>433001</code></td><td>Huaihua</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431202</code> Hecheng District; <code>431221</code> Zhongfang County</td></tr>
    <tr><td><code>433002</code></td><td>Hongjiang</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431281</code> Hongjiang</td></tr>
    <tr><td><code>433021</code></td><td>Qianyang County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431281</code> Hongjiang</td></tr>
    <tr><td><code>433022</code></td><td>Yuanling County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431222</code> Yuanling County</td></tr>
    <tr><td><code>433023</code></td><td>Chenxi County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431223</code> Chenxi County</td></tr>
    <tr><td><code>433024</code></td><td>Xupu County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431224</code> Xupu County</td></tr>
    <tr><td><code>433025</code></td><td>Mayang County</td><td>Renamed</td><td>Hunan / Huaihua Prefecture</td><td>1981–1987</td><td>code unchanged; now Mayang County</td></tr>
    <tr><td><code>433025</code></td><td>Mayang Miao Autonomous County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1988–1996</td><td><code>431226</code> Mayang Miao Autonomous County</td></tr>
    <tr><td><code>433026</code></td><td>Xinhuang Dong Autonomous County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431227</code> Xinhuang Dong Autonomous County</td></tr>
    <tr><td><code>433027</code></td><td>Zhijiang County</td><td>Renamed</td><td>Hunan / Huaihua Prefecture</td><td>1981–1985</td><td>code unchanged; now Zhijiang County</td></tr>
    <tr><td><code>433027</code></td><td>Zhijiang Dong Autonomous County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1986–1996</td><td><code>431228</code> Zhijiang Dong Autonomous County</td></tr>
    <tr><td><code>433028</code></td><td>Huaihua County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981</td><td><code>433001</code> Huaihua</td></tr>
    <tr><td><code>433029</code></td><td>Huitong County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431225</code> Huitong County</td></tr>
    <tr><td><code>433030</code></td><td>Jing County</td><td>Renamed</td><td>Hunan / Huaihua Prefecture</td><td>1981–1986</td><td>code unchanged; now Jing County</td></tr>
    <tr><td><code>433030</code></td><td>Jingzhou Miao Dong Autonomous County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1987–1996</td><td><code>431229</code> Jingzhou Miao Dong Autonomous County</td></tr>
    <tr><td><code>433031</code></td><td>Tongdao Dong Autonomous County</td><td>Retired</td><td>Hunan / Huaihua Prefecture</td><td>1981–1996</td><td><code>431230</code> Tongdao Dong Autonomous County</td></tr>
    <tr><td><code>433102</code></td><td>Dayong</td><td>Retired</td><td>Hunan / Xiangxi Tujia Miao Autonomous Prefecture</td><td>1985–1987</td><td><code>430802</code> Yongding District; <code>430811</code> Wulingyuan District</td></tr>
    <tr><td><code>433121</code></td><td>Jishou County</td><td>Retired</td><td>Hunan / Xiangxi Tujia Miao Autonomous Prefecture</td><td>1981</td><td><code>433101</code> Jishou</td></tr>
    <tr><td><code>433128</code></td><td>Dayong County</td><td>Retired</td><td>Hunan / Xiangxi Tujia Miao Autonomous Prefecture</td><td>1981–1984</td><td><code>433102</code> Dayong</td></tr>
    <tr><td><code>433129</code></td><td>Sangzhi County</td><td>Retired</td><td>Hunan / Xiangxi Tujia Miao Autonomous Prefecture</td><td>1981–1987</td><td><code>430811</code> Wulingyuan District; <code>430822</code> Sangzhi County</td></tr>
    <tr><td><code>439001</code></td><td>Liling</td><td>Retired</td><td>Hunan</td><td>1986–1989</td><td><code>430281</code> Liling</td></tr>
    <tr><td><code>439002</code></td><td>Xiangxiang</td><td>Retired</td><td>Hunan</td><td>1986–1989</td><td><code>430381</code> Xiangxiang</td></tr>
    <tr><td><code>439003</code></td><td>Leiyang</td><td>Retired</td><td>Hunan</td><td>1986–1989</td><td><code>430481</code> Leiyang</td></tr>
    <tr><td><code>439004</code></td><td>Miluo</td><td>Retired</td><td>Hunan</td><td>1987–1989</td><td><code>430681</code> Miluo</td></tr>
    <tr><td><code>439005</code></td><td>Jinshi</td><td>Retired</td><td>Hunan</td><td>1988–1989</td><td><code>430781</code> Jinshi</td></tr>
    <tr><td><code>440102</code></td><td>Dongshan District</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1983–2004</td><td><code>440104</code> Yuexiu District</td></tr>
    <tr><td><code>440107</code></td><td>Fangcun District</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1985–2004</td><td><code>440103</code> Liwan District</td></tr>
    <tr><td><code>440111</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Guangdong / Guangzhou</td><td>1983–1986</td><td>code unchanged; now Baiyun District</td></tr>
    <tr><td><code>440116</code></td><td>Luogang District</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>2005–2013</td><td><code>440112</code> Huangpu District</td></tr>
    <tr><td><code>440121</code></td><td>Hua County</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1981–1992</td><td><code>440182</code> Huadou</td></tr>
    <tr><td><code>440122</code></td><td>Conghua County</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1981–1993</td><td><code>440184</code> Conghua</td></tr>
    <tr><td><code>440123</code></td><td>Xinfeng County</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1981–1987</td><td><code>440233</code> Xinfeng County</td></tr>
    <tr><td><code>440124</code></td><td>Longmen County</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1981–1987</td><td><code>441324</code> Longmen County</td></tr>
    <tr><td><code>440125</code></td><td>Zengcheng County</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1981–1992</td><td><code>440183</code> Zengcheng</td></tr>
    <tr><td><code>440126</code></td><td>Panyu County</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1981–1991</td><td><code>440181</code> Panyu</td></tr>
    <tr><td><code>440127</code></td><td>Qingyuan County</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1983–1987</td><td><code>441802</code> Qingcheng District; <code>441811</code> Qingjiao District</td></tr>
    <tr><td><code>440128</code></td><td>Fugang County</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1983–1987</td><td><code>441821</code> Fugang County</td></tr>
    <tr><td><code>440181</code></td><td>Panyu</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1992–1999</td><td><code>440113</code> Panyu District</td></tr>
    <tr><td><code>440182</code></td><td>Huadou</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1993–1999</td><td><code>440114</code> Huadou District</td></tr>
    <tr><td><code>440183</code></td><td>Zengcheng</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1993–2013</td><td><code>440116</code> Luogang District; <code>440118</code> Zengcheng District</td></tr>
    <tr><td><code>440184</code></td><td>Conghua</td><td>Retired</td><td>Guangdong / Guangzhou</td><td>1994–2013</td><td><code>440117</code> Conghua District</td></tr>
    <tr><td><code>440202</code></td><td>Beijiang District</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1984–2003</td><td><code>440204</code> Zhenjiang District</td></tr>
    <tr><td><code>440221</code></td><td>Qujiang County</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1981–2003</td><td><code>440203</code> Wujiang District; <code>440204</code> Zhenjiang District; <code>440205</code> Qujiang District; <code>440224</code> Renhua County</td></tr>
    <tr><td><code>440223</code></td><td>Nanxiong County</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1983–1995</td><td><code>440282</code> Nanxiong</td></tr>
    <tr><td><code>440225</code></td><td>Lechang County</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1983–1993</td><td><code>440281</code> Lechang</td></tr>
    <tr><td><code>440226</code></td><td>Lian County</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1983–1987</td><td><code>441824</code> Lian County</td></tr>
    <tr><td><code>440227</code></td><td>Yangshan County</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1983–1987</td><td><code>441823</code> Yangshan County</td></tr>
    <tr><td><code>440228</code></td><td>Yingde County</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1983–1987</td><td><code>441822</code> Yingde County</td></tr>
    <tr><td><code>440230</code></td><td>Lianshan Zhuang Yao Autonomous County</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1983–1987</td><td><code>441825</code> Lianshan Zhuang Yao Autonomous County</td></tr>
    <tr><td><code>440231</code></td><td>Liannan Yao Autonomous County</td><td>Retired</td><td>Guangdong / Shaoguan</td><td>1983–1987</td><td><code>441826</code> Liannan Yao Autonomous County</td></tr>
    <tr><td><code>440321</code></td><td>Bao'an County</td><td>Retired</td><td>Guangdong / Shenzhen</td><td>1982–1991</td><td><code>440306</code> Bao'an District; <code>440307</code> Longgang District</td></tr>
    <tr><td><code>440421</code></td><td>Doumen County</td><td>Retired</td><td>Guangdong / Zhuhai</td><td>1983–2000</td><td><code>440403</code> Doumen District; <code>440404</code> Jinwan District</td></tr>
    <tr><td><code>440502</code></td><td>Tongping District</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>440509</code> Shengping District</td></tr>
    <tr><td><code>440503</code></td><td>Anping District</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>440509</code> Shengping District</td></tr>
    <tr><td><code>440504</code></td><td>Gongyuan District</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>440508</code> Jinyuan District; <code>440509</code> Shengping District</td></tr>
    <tr><td><code>440505</code></td><td>Jinsha District</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>440507</code> Longhu District; <code>440508</code> Jinyuan District; <code>440509</code> Shengping District</td></tr>
    <tr><td><code>440506</code></td><td>Dahao District</td><td>Retired</td><td>Guangdong / Shantou</td><td>1984–2002</td><td><code>440511</code> Jinping District; <code>440512</code> Haojiang District</td></tr>
    <tr><td><code>440508</code></td><td>Jinyuan District</td><td>Retired</td><td>Guangdong / Shantou</td><td>1991–2002</td><td><code>440507</code> Longhu District; <code>440511</code> Jinping District</td></tr>
    <tr><td><code>440509</code></td><td>Shengping District</td><td>Retired</td><td>Guangdong / Shantou</td><td>1991–2002</td><td><code>440511</code> Jinping District</td></tr>
    <tr><td><code>440510</code></td><td>Hepu District</td><td>Retired</td><td>Guangdong / Shantou</td><td>1994–2002</td><td><code>440512</code> Haojiang District</td></tr>
    <tr><td><code>440511</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Guangdong / Shantou</td><td>1983–1990</td><td>code unchanged; now Jinping District</td></tr>
    <tr><td><code>440520</code></td><td>Chaozhou</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1985</td><td><code>449001</code> Chaozhou</td></tr>
    <tr><td><code>440521</code></td><td>Chenghai County</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1993</td><td><code>440583</code> Chenghai</td></tr>
    <tr><td><code>440522</code></td><td>Raoping County</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>445122</code> Raoping County</td></tr>
    <tr><td><code>440524</code></td><td>Chaoyang County</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1992</td><td><code>440582</code> Chaoyang</td></tr>
    <tr><td><code>440525</code></td><td>Jieyang County</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>445202</code> Rongcheng District; <code>445221</code> Jiedong County</td></tr>
    <tr><td><code>440526</code></td><td>Jiexi County</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>445222</code> Jiexi County</td></tr>
    <tr><td><code>440527</code></td><td>Puning County</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>445223</code> Puning County</td></tr>
    <tr><td><code>440528</code></td><td>Huilai County</td><td>Retired</td><td>Guangdong / Shantou</td><td>1983–1990</td><td><code>445224</code> Huilai County</td></tr>
    <tr><td><code>440581</code></td><td>Chaozhou</td><td>Retired</td><td>Guangdong / Shantou</td><td>1990</td><td><code>445102</code> Xiangqiao District; <code>445121</code> Chao'an County</td></tr>
    <tr><td><code>440582</code></td><td>Chaoyang</td><td>Retired</td><td>Guangdong / Shantou</td><td>1993–2002</td><td><code>440510</code> Hepu District; <code>440513</code> Chaoyang District; <code>440514</code> Chaonan District</td></tr>
    <tr><td><code>440583</code></td><td>Chenghai</td><td>Retired</td><td>Guangdong / Shantou</td><td>1994–2002</td><td><code>440507</code> Longhu District; <code>440515</code> Chenghai District</td></tr>
    <tr><td><code>440602</code></td><td>Fenjiang District</td><td>Renamed</td><td>Guangdong / Foshan</td><td>1984–1986</td><td>code unchanged; now Fenjiang District</td></tr>
    <tr><td><code>440602</code></td><td>Chengqu District</td><td>Retired</td><td>Guangdong / Foshan</td><td>1987–2001</td><td><code>440604</code> Chancheng District</td></tr>
    <tr><td><code>440603</code></td><td>Shiwan District</td><td>Retired</td><td>Guangdong / Foshan</td><td>1984–2001</td><td><code>440604</code> Chancheng District</td></tr>
    <tr><td><code>440620</code></td><td>Zhongshan</td><td>Retired</td><td>Guangdong / Foshan</td><td>1983–1987</td><td><code>442000</code> Zhongshan</td></tr>
    <tr><td><code>440621</code></td><td>Sanshui County</td><td>Retired</td><td>Guangdong / Foshan</td><td>1983–1992</td><td><code>440683</code> Sanshui</td></tr>
    <tr><td><code>440622</code></td><td>Nanhai County</td><td>Retired</td><td>Guangdong / Foshan</td><td>1983–1991</td><td><code>440682</code> Nanhai</td></tr>
    <tr><td><code>440623</code></td><td>Shunde County</td><td>Retired</td><td>Guangdong / Foshan</td><td>1983–1991</td><td><code>440681</code> Shunde</td></tr>
    <tr><td><code>440624</code></td><td>Gaoming County</td><td>Retired</td><td>Guangdong / Foshan</td><td>1983–1993</td><td><code>440684</code> Gaoming</td></tr>
    <tr><td><code>440681</code></td><td>Shunde</td><td>Retired</td><td>Guangdong / Foshan</td><td>1992–2001</td><td><code>440606</code> Shunde District</td></tr>
    <tr><td><code>440682</code></td><td>Nanhai</td><td>Retired</td><td>Guangdong / Foshan</td><td>1992–2001</td><td><code>440604</code> Chancheng District; <code>440605</code> Nanhai District</td></tr>
    <tr><td><code>440683</code></td><td>Sanshui</td><td>Retired</td><td>Guangdong / Foshan</td><td>1993–2001</td><td><code>440607</code> Sanshui District</td></tr>
    <tr><td><code>440684</code></td><td>Gaoming</td><td>Retired</td><td>Guangdong / Foshan</td><td>1994–2001</td><td><code>440608</code> Gaoming District</td></tr>
    <tr><td><code>440702</code></td><td>Chengqu District</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1984–1993</td><td><code>440704</code> Jianghai District</td></tr>
    <tr><td><code>440711</code></td><td>Jiaoqu District</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1984–1993</td><td><code>440703</code> Pengjiang District</td></tr>
    <tr><td><code>440721</code></td><td>Xinhui County</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1983–1991</td><td><code>440782</code> Xinhui</td></tr>
    <tr><td><code>440722</code></td><td>Taishan County</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1983–1991</td><td><code>440781</code> Taishan</td></tr>
    <tr><td><code>440723</code></td><td>Enping County</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1983–1993</td><td><code>440785</code> Enping</td></tr>
    <tr><td><code>440724</code></td><td>Kaiping County</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1983–1992</td><td><code>440783</code> Kaiping</td></tr>
    <tr><td><code>440725</code></td><td>Heshan County</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1983–1992</td><td><code>440784</code> Heshan</td></tr>
    <tr><td><code>440726</code></td><td>Yangjiang County</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1983–1987</td><td><code>441702</code> Jiangcheng District; <code>441703</code> Yangdong District; <code>441721</code> Yangxi County</td></tr>
    <tr><td><code>440727</code></td><td>Yangchun County</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1983–1987</td><td><code>441722</code> Yangchun County</td></tr>
    <tr><td><code>440782</code></td><td>Xinhui</td><td>Retired</td><td>Guangdong / Jiangmen</td><td>1992–2001</td><td><code>440703</code> Pengjiang District; <code>440705</code> Xinhui District</td></tr>
    <tr><td><code>440811</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Guangdong / Zhanjiang</td><td>1983–1993</td><td>code unchanged; now Mazhang District</td></tr>
    <tr><td><code>440821</code></td><td>Wuchuan County</td><td>Retired</td><td>Guangdong / Zhanjiang</td><td>1983–1993</td><td><code>440883</code> Wuchuan</td></tr>
    <tr><td><code>440822</code></td><td>Lianjiang County</td><td>Retired</td><td>Guangdong / Zhanjiang</td><td>1983–1992</td><td><code>440881</code> Lianjiang</td></tr>
    <tr><td><code>440824</code></td><td>Haikang County</td><td>Retired</td><td>Guangdong / Zhanjiang</td><td>1983–1993</td><td><code>440882</code> Leizhou</td></tr>
    <tr><td><code>440903</code></td><td>Maogang District</td><td>Retired</td><td>Guangdong / Maoming</td><td>2001–2013</td><td><code>440904</code> Dianbai District</td></tr>
    <tr><td><code>440921</code></td><td>Xinyi County</td><td>Retired</td><td>Guangdong / Maoming</td><td>1983–1994</td><td><code>440983</code> Xinyi</td></tr>
    <tr><td><code>440922</code></td><td>Gaozhou County</td><td>Retired</td><td>Guangdong / Maoming</td><td>1983–1992</td><td><code>440981</code> Gaozhou</td></tr>
    <tr><td><code>440923</code></td><td>Dianbai County</td><td>Retired</td><td>Guangdong / Maoming</td><td>1983–2013</td><td><code>440903</code> Maogang District; <code>440904</code> Dianbai District</td></tr>
    <tr><td><code>440924</code></td><td>Huazhou County</td><td>Retired</td><td>Guangdong / Maoming</td><td>1983–1993</td><td><code>440982</code> Huazhou</td></tr>
    <tr><td><code>441000</code></td><td>Haikou</td><td>Retired</td><td>Guangdong</td><td>1987</td><td><code>460100</code> Haikou</td></tr>
    <tr><td><code>441100</code></td><td>Sanya</td><td>Retired</td><td>Guangdong</td><td>1987</td><td><code>460200</code> Sanya</td></tr>
    <tr><td><code>441221</code></td><td>Gaoyao County</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1988–1992</td><td><code>441283</code> Gaoyao</td></tr>
    <tr><td><code>441222</code></td><td>Sihui County</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1988–1992</td><td><code>441284</code> Sihui</td></tr>
    <tr><td><code>441227</code></td><td>Yunfu County</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1988–1991</td><td><code>441281</code> Yunfu</td></tr>
    <tr><td><code>441228</code></td><td>Xinxing County</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1988–1993</td><td><code>445321</code> Xinxing County</td></tr>
    <tr><td><code>441229</code></td><td>Yunan County</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1988–1993</td><td><code>445322</code> Yunan County</td></tr>
    <tr><td><code>441230</code></td><td>Luoding County</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1988–1992</td><td><code>441282</code> Luoding</td></tr>
    <tr><td><code>441281</code></td><td>Yunfu</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1992–1993</td><td><code>445302</code> Yuncheng District</td></tr>
    <tr><td><code>441282</code></td><td>Luoding</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1993</td><td><code>445381</code> Luoding</td></tr>
    <tr><td><code>441283</code></td><td>Gaoyao</td><td>Retired</td><td>Guangdong / Zhaoqing</td><td>1993–2014</td><td><code>441204</code> Gaoyao District</td></tr>
    <tr><td><code>441321</code></td><td>Huiyang County</td><td>Retired</td><td>Guangdong / Huizhou</td><td>1988–1993</td><td><code>441381</code> Huiyang</td></tr>
    <tr><td><code>441381</code></td><td>Huiyang</td><td>Retired</td><td>Guangdong / Huizhou</td><td>1994–2002</td><td><code>441302</code> Huicheng District; <code>441303</code> Huiyang District</td></tr>
    <tr><td><code>441421</code></td><td>Mei County</td><td>Retired</td><td>Guangdong / Meizhou</td><td>1988–2012</td><td><code>441403</code> Meixian District</td></tr>
    <tr><td><code>441425</code></td><td>Xingning County</td><td>Retired</td><td>Guangdong / Meizhou</td><td>1988–1993</td><td><code>441481</code> Xingning</td></tr>
    <tr><td><code>441522</code></td><td>Lufeng County</td><td>Retired</td><td>Guangdong / Shanwei</td><td>1988–1994</td><td><code>441581</code> Lufeng</td></tr>
    <tr><td><code>441611</code></td><td>Jiaoqu District</td><td>Retired</td><td>Guangdong / Heyuan</td><td>1988–1992</td><td><code>441625</code> Dongyuan County</td></tr>
    <tr><td><code>441703</code></td><td>Yangdong District</td><td>Retired</td><td>Guangdong / Yangjiang</td><td>1988–1990</td><td><code>441723</code> Yangdong County</td></tr>
    <tr><td><code>441722</code></td><td>Yangchun County</td><td>Retired</td><td>Guangdong / Yangjiang</td><td>1988–1993</td><td><code>441781</code> Yangchun</td></tr>
    <tr><td><code>441723</code></td><td>Yangdong County</td><td>Retired</td><td>Guangdong / Yangjiang</td><td>1991–2013</td><td><code>441704</code> Yangdong District</td></tr>
    <tr><td><code>441811</code></td><td>Qingjiao District</td><td>Retired</td><td>Guangdong / Qingyuan</td><td>1988–1991</td><td><code>441827</code> Qingxin County</td></tr>
    <tr><td><code>441822</code></td><td>Yingde County</td><td>Retired</td><td>Guangdong / Qingyuan</td><td>1988–1993</td><td><code>441881</code> Yingde</td></tr>
    <tr><td><code>441824</code></td><td>Lian County</td><td>Retired</td><td>Guangdong / Qingyuan</td><td>1988–1993</td><td><code>441882</code> Lianzhou</td></tr>
    <tr><td><code>441827</code></td><td>Qingxin County</td><td>Retired</td><td>Guangdong / Qingyuan</td><td>1992–2011</td><td><code>441803</code> Qingxin District</td></tr>
    <tr><td><code>442100</code></td><td>Hainan Administrative Region</td><td>Retired</td><td>Guangdong</td><td>1981–1987</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442101</code></td><td>Haikou</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1986</td><td><code>441000</code> Haikou</td></tr>
    <tr><td><code>442102</code></td><td>Tongshen</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460001</code> Tongshen</td></tr>
    <tr><td><code>442121</code></td><td>Qiongshan County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460021</code> Qiongshan County</td></tr>
    <tr><td><code>442122</code></td><td>Wenchang County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460022</code> Wenchang County</td></tr>
    <tr><td><code>442123</code></td><td>Qionghai County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460023</code> Qionghai County</td></tr>
    <tr><td><code>442124</code></td><td>Wanning County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460024</code> Wanning County</td></tr>
    <tr><td><code>442125</code></td><td>Ding'an County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460025</code> Ding'an County</td></tr>
    <tr><td><code>442126</code></td><td>Tunchang County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460026</code> Tunchang County</td></tr>
    <tr><td><code>442127</code></td><td>Chengmai County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460027</code> Chengmai County</td></tr>
    <tr><td><code>442128</code></td><td>Lingao County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460028</code> Lingao County</td></tr>
    <tr><td><code>442129</code></td><td>Dan County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1981–1987</td><td><code>460029</code> Dan County</td></tr>
    <tr><td><code>442130</code></td><td>Dongfang Li Autonomous County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460032</code> Dongfang Li Autonomous County</td></tr>
    <tr><td><code>442131</code></td><td>Ledong Li Autonomous County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460033</code> Ledong Li Autonomous County</td></tr>
    <tr><td><code>442132</code></td><td>Qiongzhong Li Miao Autonomous County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460036</code> Qiongzhong Li Miao Autonomous County</td></tr>
    <tr><td><code>442133</code></td><td>Baoting Li Miao Autonomous County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460035</code> Baoting Li Miao Autonomous County</td></tr>
    <tr><td><code>442134</code></td><td>Lingshui Li Autonomous County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460034</code> Lingshui Li Autonomous County</td></tr>
    <tr><td><code>442135</code></td><td>Baisha Li Autonomous County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460030</code> Baisha Li Autonomous County</td></tr>
    <tr><td><code>442136</code></td><td>Changjiang Li Autonomous County</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460031</code> Changjiang Li Autonomous County</td></tr>
    <tr><td><code>442137</code></td><td>Xisha, Nansha, Zhongshaqundao</td><td>Retired</td><td>Guangdong / Hainan Administrative Region</td><td>1987</td><td><code>460037</code> Xisha Islands; <code>460038</code> Nansha Islands; <code>460039</code> islands, reefs and waters of the Zhongsha Islands</td></tr>
    <tr><td><code>442200</code></td><td>Hainan Li Miao Autonomous Prefecture</td><td>Retired</td><td>Guangdong</td><td>1981–1986</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442201</code></td><td>Sanya</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1984–1986</td><td><code>441100</code> Sanya</td></tr>
    <tr><td><code>442202</code></td><td>Tongshen</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1986</td><td><code>442102</code> Tongshen</td></tr>
    <tr><td><code>442221</code></td><td>Ya County</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1983</td><td><code>442201</code> Sanya</td></tr>
    <tr><td><code>442222</code></td><td>Dongfang County</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>442130</code> Dongfang Li Autonomous County</td></tr>
    <tr><td><code>442223</code></td><td>Ledong County</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>442202</code> Tongshen; <code>442131</code> Ledong Li Autonomous County</td></tr>
    <tr><td><code>442224</code></td><td>Qiongzhong County</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>442202</code> Tongshen; <code>442132</code> Qiongzhong Li Miao Autonomous County</td></tr>
    <tr><td><code>442225</code></td><td>Baoting County</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>442202</code> Tongshen; <code>442133</code> Baoting Li Miao Autonomous County</td></tr>
    <tr><td><code>442226</code></td><td>Lingshui County</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>442134</code> Lingshui Li Autonomous County</td></tr>
    <tr><td><code>442227</code></td><td>Baisha County</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>442135</code> Baisha Li Autonomous County</td></tr>
    <tr><td><code>442228</code></td><td>Changjiang County</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>442136</code> Changjiang Li Autonomous County</td></tr>
    <tr><td><code>442229</code></td><td>Xisha, Nansha, Zhongshaqundao</td><td>Retired</td><td>Guangdong / Hainan Li Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>442137</code> Xisha, Nansha, Zhongshaqundao</td></tr>
    <tr><td><code>442300</code></td><td>Shantou Prefecture</td><td>Retired</td><td>Guangdong</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442301</code></td><td>Shantou</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440502</code> Tongping District; <code>440503</code> Anping District; <code>440504</code> Gongyuan District; <code>440505</code> Jinsha District; <code>440511</code> Jinping District</td></tr>
    <tr><td><code>442302</code></td><td>Chaozhou</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440520</code> Chaozhou</td></tr>
    <tr><td><code>442321</code></td><td>Chao'an County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440520</code> Chaozhou</td></tr>
    <tr><td><code>442322</code></td><td>Chenghai County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440521</code> Chenghai County</td></tr>
    <tr><td><code>442323</code></td><td>Raoping County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440522</code> Raoping County</td></tr>
    <tr><td><code>442324</code></td><td>Nan'ao County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440523</code> Nan'ao County</td></tr>
    <tr><td><code>442325</code></td><td>Chaoyang County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440524</code> Chaoyang County</td></tr>
    <tr><td><code>442326</code></td><td>Jieyang County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440525</code> Jieyang County</td></tr>
    <tr><td><code>442327</code></td><td>Jiexi County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440526</code> Jiexi County</td></tr>
    <tr><td><code>442328</code></td><td>Puning County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440527</code> Puning County</td></tr>
    <tr><td><code>442329</code></td><td>Huilai County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>440528</code> Huilai County</td></tr>
    <tr><td><code>442330</code></td><td>Lufeng County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>442530</code> Lufeng County</td></tr>
    <tr><td><code>442331</code></td><td>Haifeng County</td><td>Retired</td><td>Guangdong / Shantou Prefecture</td><td>1981–1982</td><td><code>442531</code> Haifeng County</td></tr>
    <tr><td><code>442400</code></td><td>Meixian Prefecture</td><td>Retired</td><td>Guangdong</td><td>1981–1987</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442401</code></td><td>Meizhou</td><td>Renamed</td><td>Guangdong / Meixian Prefecture</td><td>1981–1982</td><td>code unchanged; now Meizhou</td></tr>
    <tr><td><code>442401</code></td><td>Meixian</td><td>Retired</td><td>Guangdong / Meixian Prefecture</td><td>1983–1987</td><td><code>441402</code> Meijiang District; <code>441421</code> Mei County</td></tr>
    <tr><td><code>442421</code></td><td>Mei County</td><td>Retired</td><td>Guangdong / Meixian Prefecture</td><td>1981–1982</td><td><code>442401</code> Meizhou; <code>442401</code> Meizhou</td></tr>
    <tr><td><code>442422</code></td><td>Dabu County</td><td>Retired</td><td>Guangdong / Meixian Prefecture</td><td>1981–1987</td><td><code>441422</code> Dabu County</td></tr>
    <tr><td><code>442423</code></td><td>Fengshun County</td><td>Retired</td><td>Guangdong / Meixian Prefecture</td><td>1981–1987</td><td><code>441423</code> Fengshun County</td></tr>
    <tr><td><code>442424</code></td><td>Wuhua County</td><td>Retired</td><td>Guangdong / Meixian Prefecture</td><td>1981–1987</td><td><code>441424</code> Wuhua County</td></tr>
    <tr><td><code>442425</code></td><td>Xingning County</td><td>Retired</td><td>Guangdong / Meixian Prefecture</td><td>1981–1987</td><td><code>441425</code> Xingning County</td></tr>
    <tr><td><code>442426</code></td><td>Pingyuan County</td><td>Retired</td><td>Guangdong / Meixian Prefecture</td><td>1981–1987</td><td><code>441426</code> Pingyuan County</td></tr>
    <tr><td><code>442427</code></td><td>Jiaoling County</td><td>Retired</td><td>Guangdong / Meixian Prefecture</td><td>1981–1987</td><td><code>441427</code> Jiaoling County</td></tr>
    <tr><td><code>442500</code></td><td>Huiyang Prefecture</td><td>Retired</td><td>Guangdong</td><td>1981–1987</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442501</code></td><td>Huizhou</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441302</code> Huicheng District</td></tr>
    <tr><td><code>442502</code></td><td>Dongguan</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1985–1987</td><td><code>441900</code> Dongguan</td></tr>
    <tr><td><code>442521</code></td><td>Huiyang County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441321</code> Huiyang County</td></tr>
    <tr><td><code>442522</code></td><td>Zijin County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441621</code> Zijin County</td></tr>
    <tr><td><code>442523</code></td><td>Heping County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441624</code> Heping County</td></tr>
    <tr><td><code>442524</code></td><td>Lianping County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441623</code> Lianping County</td></tr>
    <tr><td><code>442525</code></td><td>Heyuan County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441602</code> Yuancheng District; <code>441611</code> Jiaoqu District</td></tr>
    <tr><td><code>442526</code></td><td>Boluo County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441322</code> Boluo County</td></tr>
    <tr><td><code>442527</code></td><td>Dongguan County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1984</td><td><code>442502</code> Dongguan</td></tr>
    <tr><td><code>442528</code></td><td>Huidong County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441323</code> Huidong County</td></tr>
    <tr><td><code>442529</code></td><td>Longchuan County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1981–1987</td><td><code>441622</code> Longchuan County</td></tr>
    <tr><td><code>442530</code></td><td>Lufeng County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1983–1987</td><td><code>441522</code> Lufeng County; <code>441523</code> Luhe County</td></tr>
    <tr><td><code>442531</code></td><td>Haifeng County</td><td>Retired</td><td>Guangdong / Huiyang Prefecture</td><td>1983–1987</td><td><code>441502</code> Chengqu District; <code>441521</code> Haifeng County</td></tr>
    <tr><td><code>442600</code></td><td>Shaoguan Prefecture</td><td>Retired</td><td>Guangdong</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442621</code></td><td>Shixing County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440222</code> Shixing County</td></tr>
    <tr><td><code>442622</code></td><td>Nanxiong County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440223</code> Nanxiong County</td></tr>
    <tr><td><code>442623</code></td><td>Renhua County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440224</code> Renhua County</td></tr>
    <tr><td><code>442624</code></td><td>Lechang County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440225</code> Lechang County</td></tr>
    <tr><td><code>442625</code></td><td>Lian County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440226</code> Lian County</td></tr>
    <tr><td><code>442626</code></td><td>Yangshan County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440227</code> Yangshan County</td></tr>
    <tr><td><code>442627</code></td><td>Yingde County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440228</code> Yingde County</td></tr>
    <tr><td><code>442628</code></td><td>Qingyuan County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440127</code> Qingyuan County</td></tr>
    <tr><td><code>442629</code></td><td>Fugang County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440128</code> Fugang County</td></tr>
    <tr><td><code>442630</code></td><td>Wengyuan County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440229</code> Wengyuan County</td></tr>
    <tr><td><code>442631</code></td><td>Lianshan Zhuang Yao Autonomous County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440230</code> Lianshan Zhuang Yao Autonomous County</td></tr>
    <tr><td><code>442632</code></td><td>Liannan Yao Autonomous County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440231</code> Liannan Yao Autonomous County</td></tr>
    <tr><td><code>442633</code></td><td>Ruyuan Yao Autonomous County</td><td>Retired</td><td>Guangdong / Shaoguan Prefecture</td><td>1981–1982</td><td><code>440232</code> Ruyuan Yao Autonomous County</td></tr>
    <tr><td><code>442700</code></td><td>Foshan Prefecture</td><td>Retired</td><td>Guangdong</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442701</code></td><td>Foshan</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440600</code> Foshan</td></tr>
    <tr><td><code>442702</code></td><td>Jiangmen</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440700</code> Jiangmen</td></tr>
    <tr><td><code>442721</code></td><td>Sanshui County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440621</code> Sanshui County</td></tr>
    <tr><td><code>442722</code></td><td>Nanhai County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440622</code> Nanhai County</td></tr>
    <tr><td><code>442723</code></td><td>Shunde County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440623</code> Shunde County</td></tr>
    <tr><td><code>442724</code></td><td>Zhongshan County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440620</code> Zhongshan</td></tr>
    <tr><td><code>442725</code></td><td>Doumen County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440421</code> Doumen County</td></tr>
    <tr><td><code>442726</code></td><td>Xinhui County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440721</code> Xinhui County</td></tr>
    <tr><td><code>442727</code></td><td>Taishan County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440722</code> Taishan County</td></tr>
    <tr><td><code>442728</code></td><td>Enping County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440723</code> Enping County</td></tr>
    <tr><td><code>442729</code></td><td>Kaiping County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440724</code> Kaiping County</td></tr>
    <tr><td><code>442731</code></td><td>Heshan County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440725</code> Heshan County</td></tr>
    <tr><td><code>442732</code></td><td>Gaoming County</td><td>Retired</td><td>Guangdong / Foshan Prefecture</td><td>1981–1982</td><td><code>440624</code> Gaoming County</td></tr>
    <tr><td><code>442800</code></td><td>Zhaoqing Prefecture</td><td>Retired</td><td>Guangdong</td><td>1981–1987</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442801</code></td><td>Zhaoqing</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441202</code> Duanzhou District; <code>441203</code> Dinghu District</td></tr>
    <tr><td><code>442821</code></td><td>Gaoyao County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441221</code> Gaoyao County</td></tr>
    <tr><td><code>442822</code></td><td>Sihui County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441222</code> Sihui County</td></tr>
    <tr><td><code>442823</code></td><td>Guangning County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441223</code> Guangning County</td></tr>
    <tr><td><code>442824</code></td><td>Huaiji County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441224</code> Huaiji County</td></tr>
    <tr><td><code>442825</code></td><td>Fengkai County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441225</code> Fengkai County</td></tr>
    <tr><td><code>442826</code></td><td>Deqing County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441226</code> Deqing County</td></tr>
    <tr><td><code>442827</code></td><td>Yunfu County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441227</code> Yunfu County</td></tr>
    <tr><td><code>442828</code></td><td>Xinxing County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441228</code> Xinxing County</td></tr>
    <tr><td><code>442829</code></td><td>Yunan County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441229</code> Yunan County</td></tr>
    <tr><td><code>442830</code></td><td>Luoding County</td><td>Retired</td><td>Guangdong / Zhaoqing Prefecture</td><td>1981–1987</td><td><code>441230</code> Luoding County</td></tr>
    <tr><td><code>442900</code></td><td>Zhanjiang Prefecture</td><td>Retired</td><td>Guangdong</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>442901</code></td><td>Zhanjiang</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440802</code> Chikan District; <code>440803</code> Xiashan District; <code>440811</code> Mazhang District</td></tr>
    <tr><td><code>442902</code></td><td>Maoming</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440900</code> Maoming</td></tr>
    <tr><td><code>442921</code></td><td>Yangjiang County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440726</code> Yangjiang County</td></tr>
    <tr><td><code>442922</code></td><td>Yangchun County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440727</code> Yangchun County</td></tr>
    <tr><td><code>442923</code></td><td>Xinyi County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440921</code> Xinyi County</td></tr>
    <tr><td><code>442924</code></td><td>Gaozhou County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440922</code> Gaozhou County</td></tr>
    <tr><td><code>442925</code></td><td>Dianbai County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440923</code> Dianbai County</td></tr>
    <tr><td><code>442926</code></td><td>Wuchuan County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440821</code> Wuchuan County</td></tr>
    <tr><td><code>442927</code></td><td>Huazhou County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440924</code> Huazhou County</td></tr>
    <tr><td><code>442928</code></td><td>Lianjiang County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440822</code> Lianjiang County</td></tr>
    <tr><td><code>442929</code></td><td>Suixi County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440823</code> Suixi County</td></tr>
    <tr><td><code>442930</code></td><td>Haikang County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440824</code> Haikang County</td></tr>
    <tr><td><code>442931</code></td><td>Xuwen County</td><td>Retired</td><td>Guangdong / Zhanjiang Prefecture</td><td>1981–1982</td><td><code>440825</code> Xuwen County</td></tr>
    <tr><td><code>445121</code></td><td>Chao'an County</td><td>Retired</td><td>Guangdong / Chaozhou</td><td>1991–2012</td><td><code>445102</code> Xiangqiao District; <code>445103</code> Chao'an District</td></tr>
    <tr><td><code>445221</code></td><td>Jiedong County</td><td>Retired</td><td>Guangdong / Jieyang</td><td>1991–2011</td><td><code>445202</code> Rongcheng District; <code>445203</code> Jiedong District</td></tr>
    <tr><td><code>445223</code></td><td>Puning County</td><td>Retired</td><td>Guangdong / Jieyang</td><td>1991–1992</td><td><code>445281</code> Puning</td></tr>
    <tr><td><code>445323</code></td><td>Yun'an County</td><td>Retired</td><td>Guangdong / Yunfu</td><td>1996–2013</td><td><code>445302</code> Yuncheng District; <code>445303</code> Yun'an District</td></tr>
    <tr><td><code>449001</code></td><td>Chaozhou</td><td>Retired</td><td>Guangdong</td><td>1986–1989</td><td><code>440581</code> Chaozhou</td></tr>
    <tr><td><code>450103</code></td><td>Xincheng District</td><td>Renamed</td><td>Guangxi / Nanning</td><td>1983–2003</td><td>code unchanged; now Qingxiu District</td></tr>
    <tr><td><code>450104</code></td><td>Chengbei District</td><td>Retired</td><td>Guangxi / Nanning</td><td>1983–2003</td><td><code>450107</code> Xixiangtang District</td></tr>
    <tr><td><code>450106</code></td><td>Yongxin District</td><td>Retired</td><td>Guangxi / Nanning</td><td>1983–2003</td><td><code>450105</code> Jiangnan District; <code>450107</code> Xixiangtang District</td></tr>
    <tr><td><code>450111</code></td><td>Shijiao District</td><td>Retired</td><td>Guangxi / Nanning</td><td>1984–2000</td><td><code>450102</code> Xingning District; <code>450103</code> Qingxiu District; <code>450104</code> Chengbei District; <code>450105</code> Jiangnan District; <code>450106</code> Yongxin District</td></tr>
    <tr><td><code>450121</code></td><td>Yongning County</td><td>Retired</td><td>Guangxi / Nanning</td><td>1983–2003</td><td><code>450102</code> Xingning District; <code>450103</code> Qingxiu District; <code>450105</code> Jiangnan District; <code>450108</code> Liangqing District; <code>450109</code> Yongning District</td></tr>
    <tr><td><code>450122</code></td><td>Wuming County</td><td>Retired</td><td>Guangxi / Nanning</td><td>1983–2014</td><td><code>450110</code> Wuming District</td></tr>
    <tr><td><code>450127</code></td><td>Heng County</td><td>Retired</td><td>Guangxi / Nanning</td><td>2002–2020</td><td><code>450181</code> Hengzhou</td></tr>
    <tr><td><code>450211</code></td><td>Shijiao District</td><td>Retired</td><td>Guangxi / Liuzhou</td><td>1984–2001</td><td><code>450202</code> Chengzhong District; <code>450203</code> Yufeng District; <code>450204</code> Liunan District; <code>450205</code> Liubei District</td></tr>
    <tr><td><code>450221</code></td><td>Liujiang County</td><td>Retired</td><td>Guangxi / Liuzhou</td><td>1983–2015</td><td><code>450206</code> Liujiang District</td></tr>
    <tr><td><code>450311</code></td><td>Shijiao District</td><td>Renamed</td><td>Guangxi / Guilin</td><td>1984–1995</td><td>code unchanged; now Yanshan District</td></tr>
    <tr><td><code>450322</code></td><td>Lingui County</td><td>Retired</td><td>Guangxi / Guilin</td><td>1983–2012</td><td><code>450312</code> Lingui District</td></tr>
    <tr><td><code>450331</code></td><td>Lipu County</td><td>Retired</td><td>Guangxi / Guilin</td><td>1998–2017</td><td><code>450381</code> Lipu</td></tr>
    <tr><td><code>450402</code></td><td>Baiyun District</td><td>Retired</td><td>Guangxi / Wuzhou</td><td>1983</td><td><code>450403</code> Wanxiu District</td></tr>
    <tr><td><code>450404</code></td><td>Dieshan District</td><td>Retired</td><td>Guangxi / Wuzhou</td><td>1983–2012</td><td><code>450405</code> Zhangzhou District; <code>450403</code> Wanxiu District</td></tr>
    <tr><td><code>450405</code></td><td>Yuanjiang District</td><td>Renamed</td><td>Guangxi / Wuzhou</td><td>1983</td><td>code unchanged; now Zhangzhou District</td></tr>
    <tr><td><code>450411</code></td><td>Shijiao District</td><td>Retired</td><td>Guangxi / Wuzhou</td><td>1984–2002</td><td><code>450403</code> Wanxiu District; <code>450404</code> Dieshan District; <code>450405</code> Zhangzhou District</td></tr>
    <tr><td><code>450511</code></td><td>Shijiao District</td><td>Retired</td><td>Guangxi / Beihai</td><td>1984–1993</td><td><code>450502</code> Haicheng District; <code>450503</code> Yinhai District</td></tr>
    <tr><td><code>451021</code></td><td>Tianyang County</td><td>Retired</td><td>Guangxi / Baise</td><td>2002–2018</td><td><code>451003</code> Tianyang District</td></tr>
    <tr><td><code>451023</code></td><td>Pingguo County</td><td>Retired</td><td>Guangxi / Baise</td><td>2002–2018</td><td><code>451082</code> Pingguo</td></tr>
    <tr><td><code>451025</code></td><td>Jingxi County</td><td>Retired</td><td>Guangxi / Baise</td><td>2002–2014</td><td><code>451081</code> Jingxi</td></tr>
    <tr><td><code>451281</code></td><td>Yizhou</td><td>Retired</td><td>Guangxi / Hechi</td><td>2002–2015</td><td><code>451203</code> Yizhou District</td></tr>
    <tr><td><code>452100</code></td><td>Nanning Prefecture</td><td>Retired</td><td>Guangxi</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>452101</code></td><td>Pingxiang</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>451481</code> Pingxiang</td></tr>
    <tr><td><code>452121</code></td><td>Yongning County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–1982</td><td><code>450100</code> Nanning; <code>450121</code> Yongning County</td></tr>
    <tr><td><code>452122</code></td><td>Heng County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>450127</code> Heng County</td></tr>
    <tr><td><code>452123</code></td><td>Binyang County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>450126</code> Binyang County</td></tr>
    <tr><td><code>452124</code></td><td>Shanglin County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>450125</code> Shanglin County</td></tr>
    <tr><td><code>452125</code></td><td>Wuming County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–1982</td><td><code>450122</code> Wuming County</td></tr>
    <tr><td><code>452126</code></td><td>Long'an County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>450123</code> Long'an County</td></tr>
    <tr><td><code>452127</code></td><td>Mashan County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>452731</code> Dahua Yao Autonomous County; <code>450124</code> Mashan County</td></tr>
    <tr><td><code>452128</code></td><td>Fusui County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>451421</code> Fusui County</td></tr>
    <tr><td><code>452129</code></td><td>Chongzuo County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>451402</code> Jiangzhou District</td></tr>
    <tr><td><code>452130</code></td><td>Daxin County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>451424</code> Daxin County</td></tr>
    <tr><td><code>452131</code></td><td>Tiandeng County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>451425</code> Tiandeng County</td></tr>
    <tr><td><code>452132</code></td><td>Ningming County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>451422</code> Ningming County</td></tr>
    <tr><td><code>452133</code></td><td>Longzhou County</td><td>Retired</td><td>Guangxi / Nanning Prefecture</td><td>1981–2001</td><td><code>451423</code> Longzhou County</td></tr>
    <tr><td><code>452200</code></td><td>Liuzhou Prefecture</td><td>Retired</td><td>Guangxi</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>452201</code></td><td>Heshan</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>451381</code> Heshan</td></tr>
    <tr><td><code>452221</code></td><td>Liujiang County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–1982</td><td><code>450221</code> Liujiang County</td></tr>
    <tr><td><code>452222</code></td><td>Liucheng County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–1982</td><td><code>450200</code> Liuzhou; <code>450222</code> Liucheng County</td></tr>
    <tr><td><code>452223</code></td><td>Luzhai County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>450200</code> Liuzhou; <code>452230</code> Jinxiu Yao Autonomous County; <code>450223</code> Luzhai County</td></tr>
    <tr><td><code>452224</code></td><td>Xiangzhou County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>452230</code> Jinxiu Yao Autonomous County; <code>451322</code> Xiangzhou County</td></tr>
    <tr><td><code>452225</code></td><td>Wuxuan County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>451323</code> Wuxuan County</td></tr>
    <tr><td><code>452226</code></td><td>Laibin County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>451302</code> Xingbin District</td></tr>
    <tr><td><code>452227</code></td><td>Rong'an County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>450224</code> Rong'an County</td></tr>
    <tr><td><code>452228</code></td><td>Sanjiang Dong Autonomous County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>450226</code> Sanjiang Dong Autonomous County</td></tr>
    <tr><td><code>452229</code></td><td>Rongshui Miao Autonomous County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>450225</code> Rongshui Miao Autonomous County</td></tr>
    <tr><td><code>452230</code></td><td>Jinxiu Yao Autonomous County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>451324</code> Jinxiu Yao Autonomous County</td></tr>
    <tr><td><code>452231</code></td><td>Xincheng County</td><td>Retired</td><td>Guangxi / Liuzhou Prefecture</td><td>1981–2001</td><td><code>451321</code> Xincheng County</td></tr>
    <tr><td><code>452300</code></td><td>Guilin Prefecture</td><td>Retired</td><td>Guangxi</td><td>1981–1997</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>452321</code></td><td>Lingui County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1982</td><td><code>450322</code> Lingui County</td></tr>
    <tr><td><code>452322</code></td><td>Lingchuan County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450323</code> Lingchuan County</td></tr>
    <tr><td><code>452323</code></td><td>Quanzhou County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450324</code> Quanzhou County</td></tr>
    <tr><td><code>452324</code></td><td>Xing'an County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450325</code> Xing'an County</td></tr>
    <tr><td><code>452325</code></td><td>Yongfu County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450326</code> Yongfu County</td></tr>
    <tr><td><code>452327</code></td><td>Guanyang County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450327</code> Guanyang County</td></tr>
    <tr><td><code>452328</code></td><td>Longsheng Multi-Ethnic Autonomous County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450328</code> Longsheng Multi-Ethnic Autonomous County</td></tr>
    <tr><td><code>452329</code></td><td>Ziyuan County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450329</code> Ziyuan County</td></tr>
    <tr><td><code>452330</code></td><td>Pingle County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450330</code> Pingle County</td></tr>
    <tr><td><code>452331</code></td><td>Lipu County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1981–1997</td><td><code>450331</code> Lipu County</td></tr>
    <tr><td><code>452332</code></td><td>Gongcheng County</td><td>Renamed</td><td>Guangxi / Guilin Prefecture</td><td>1981–1989</td><td>code unchanged; now Gongcheng County</td></tr>
    <tr><td><code>452332</code></td><td>Gongcheng Yao Autonomous County</td><td>Retired</td><td>Guangxi / Guilin Prefecture</td><td>1990–1997</td><td><code>450332</code> Gongcheng Yao Autonomous County</td></tr>
    <tr><td><code>452400</code></td><td>Wuzhou Prefecture</td><td>Renamed</td><td>Guangxi</td><td>1981–1996</td><td>code unchanged; now Wuzhou Prefecture</td></tr>
    <tr><td><code>452400</code></td><td>Hezhou Prefecture</td><td>Retired</td><td>Guangxi</td><td>1997–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>452401</code></td><td>Cenxi</td><td>Retired</td><td>Guangxi / Wuzhou Prefecture</td><td>1995–1996</td><td><code>450481</code> Cenxi</td></tr>
    <tr><td><code>452402</code></td><td>Hezhou</td><td>Retired</td><td>Guangxi / Hezhou Prefecture</td><td>1997–2001</td><td><code>451102</code> Babu District</td></tr>
    <tr><td><code>452421</code></td><td>Cenxi County</td><td>Retired</td><td>Guangxi / Wuzhou Prefecture</td><td>1981–1994</td><td><code>452401</code> Cenxi</td></tr>
    <tr><td><code>452422</code></td><td>Cangwu County</td><td>Retired</td><td>Guangxi / Wuzhou Prefecture</td><td>1981–1982</td><td><code>450421</code> Cangwu County</td></tr>
    <tr><td><code>452423</code></td><td>Teng County</td><td>Retired</td><td>Guangxi / Wuzhou Prefecture</td><td>1981–1996</td><td><code>450422</code> Teng County</td></tr>
    <tr><td><code>452424</code></td><td>Zhaoping County</td><td>Renamed</td><td>Guangxi / Wuzhou Prefecture</td><td>1981–1996</td><td>code unchanged; now Zhaoping County</td></tr>
    <tr><td><code>452424</code></td><td>Zhaoping County</td><td>Retired</td><td>Guangxi / Hezhou Prefecture</td><td>1997–2001</td><td><code>451121</code> Zhaoping County</td></tr>
    <tr><td><code>452425</code></td><td>Mengshan County</td><td>Retired</td><td>Guangxi / Wuzhou Prefecture</td><td>1981–1996</td><td><code>450423</code> Mengshan County</td></tr>
    <tr><td><code>452426</code></td><td>He County</td><td>Retired</td><td>Guangxi / Wuzhou Prefecture</td><td>1981–1996</td><td><code>452402</code> Hezhou</td></tr>
    <tr><td><code>452427</code></td><td>Zhongshan County</td><td>Renamed</td><td>Guangxi / Wuzhou Prefecture</td><td>1981–1996</td><td>code unchanged; now Zhongshan County</td></tr>
    <tr><td><code>452427</code></td><td>Zhongshan County</td><td>Retired</td><td>Guangxi / Hezhou Prefecture</td><td>1997–2001</td><td><code>451102</code> Babu District; <code>451122</code> Zhongshan County</td></tr>
    <tr><td><code>452428</code></td><td>Fuchuan County</td><td>Renamed</td><td>Guangxi / Wuzhou Prefecture</td><td>1981–1982</td><td>code unchanged; now Fuchuan County</td></tr>
    <tr><td><code>452428</code></td><td>Fuchuan Yao Autonomous County</td><td>Renamed</td><td>Guangxi / Wuzhou Prefecture</td><td>1983–1996</td><td>code unchanged; now Fuchuan County</td></tr>
    <tr><td><code>452428</code></td><td>Fuchuan Yao Autonomous County</td><td>Retired</td><td>Guangxi / Hezhou Prefecture</td><td>1997–2001</td><td><code>451123</code> Fuchuan Yao Autonomous County</td></tr>
    <tr><td><code>452500</code></td><td>Yulin Prefecture</td><td>Retired</td><td>Guangxi</td><td>1981–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>452501</code></td><td>Yulin</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1983–1996</td><td><code>450902</code> Yuzhou District; <code>450924</code> Xingye County</td></tr>
    <tr><td><code>452502</code></td><td>Guigang</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1988–1994</td><td><code>450802</code> Gangbei District; <code>450803</code> Gangnan District</td></tr>
    <tr><td><code>452503</code></td><td>Guiping</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1994</td><td><code>450881</code> Guiping</td></tr>
    <tr><td><code>452504</code></td><td>Beiliu</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1994–1996</td><td><code>450981</code> Beiliu</td></tr>
    <tr><td><code>452521</code></td><td>Yulin County</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1981–1982</td><td><code>452501</code> Yulin</td></tr>
    <tr><td><code>452522</code></td><td>Gui County</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1981–1987</td><td><code>452502</code> Guigang</td></tr>
    <tr><td><code>452523</code></td><td>Guiping County</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1981–1993</td><td><code>452503</code> Guiping</td></tr>
    <tr><td><code>452524</code></td><td>Pingnan County</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1981–1994</td><td><code>450821</code> Pingnan County</td></tr>
    <tr><td><code>452525</code></td><td>Rong County</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1981–1996</td><td><code>450921</code> Rong County</td></tr>
    <tr><td><code>452526</code></td><td>Beiliu County</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1981–1993</td><td><code>452504</code> Beiliu</td></tr>
    <tr><td><code>452527</code></td><td>Luchuan County</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1981–1996</td><td><code>450922</code> Luchuan County</td></tr>
    <tr><td><code>452528</code></td><td>Bobai County</td><td>Retired</td><td>Guangxi / Yulin Prefecture</td><td>1981–1996</td><td><code>450923</code> Bobai County</td></tr>
    <tr><td><code>452600</code></td><td>Baise Prefecture</td><td>Retired</td><td>Guangxi</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>452601</code></td><td>Baise</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1983–2001</td><td><code>451002</code> Youjiang District</td></tr>
    <tr><td><code>452621</code></td><td>Baise County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–1982</td><td><code>452601</code> Baise</td></tr>
    <tr><td><code>452622</code></td><td>Tianyang County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451021</code> Tianyang County</td></tr>
    <tr><td><code>452623</code></td><td>Tiandong County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451022</code> Tiandong County</td></tr>
    <tr><td><code>452624</code></td><td>Pingguo County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451023</code> Pingguo County</td></tr>
    <tr><td><code>452625</code></td><td>Debao County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451024</code> Debao County</td></tr>
    <tr><td><code>452626</code></td><td>Jingxi County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451025</code> Jingxi County</td></tr>
    <tr><td><code>452627</code></td><td>Napo County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451026</code> Napo County</td></tr>
    <tr><td><code>452628</code></td><td>Lingyun County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451027</code> Lingyun County</td></tr>
    <tr><td><code>452629</code></td><td>Leye County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451028</code> Leye County</td></tr>
    <tr><td><code>452630</code></td><td>Tianlin County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451029</code> Tianlin County</td></tr>
    <tr><td><code>452631</code></td><td>Longlin Multi-Ethnic Autonomous County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451031</code> Longlin Multi-Ethnic Autonomous County</td></tr>
    <tr><td><code>452632</code></td><td>Xilin County</td><td>Retired</td><td>Guangxi / Baise Prefecture</td><td>1981–2001</td><td><code>451030</code> Xilin County</td></tr>
    <tr><td><code>452700</code></td><td>Hechi Prefecture</td><td>Retired</td><td>Guangxi</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>452701</code></td><td>Hechi</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1983–2001</td><td><code>451202</code> Jinchengjiang District</td></tr>
    <tr><td><code>452702</code></td><td>Yizhou</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1993–2001</td><td><code>451281</code> Yizhou</td></tr>
    <tr><td><code>452721</code></td><td>Hechi County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1981–1982</td><td><code>452701</code> Hechi</td></tr>
    <tr><td><code>452722</code></td><td>Yishan County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1981–1992</td><td><code>452702</code> Yizhou</td></tr>
    <tr><td><code>452723</code></td><td>Luocheng County</td><td>Renamed</td><td>Guangxi / Hechi Prefecture</td><td>1981–1982</td><td>code unchanged; now Luocheng County</td></tr>
    <tr><td><code>452723</code></td><td>Luocheng Mulao Autonomous County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1983–2001</td><td><code>451225</code> Luocheng Mulao Autonomous County</td></tr>
    <tr><td><code>452724</code></td><td>Huanjiang County</td><td>Renamed</td><td>Guangxi / Hechi Prefecture</td><td>1981–1985</td><td>code unchanged; now Huanjiang County</td></tr>
    <tr><td><code>452724</code></td><td>Huanjiang Maonan Autonomous County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1986–2001</td><td><code>451226</code> Huanjiang Maonan Autonomous County</td></tr>
    <tr><td><code>452725</code></td><td>Nandan County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1981–2001</td><td><code>451221</code> Nandan County</td></tr>
    <tr><td><code>452726</code></td><td>Tian'e County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1981–2001</td><td><code>451222</code> Tian'e County</td></tr>
    <tr><td><code>452727</code></td><td>Fengshan County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1981–2001</td><td><code>451223</code> Fengshan County</td></tr>
    <tr><td><code>452728</code></td><td>Donglan County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1981–2001</td><td><code>451224</code> Donglan County</td></tr>
    <tr><td><code>452729</code></td><td>Bama Yao Autonomous County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1981–2001</td><td><code>452731</code> Dahua Yao Autonomous County; <code>451227</code> Bama Yao Autonomous County</td></tr>
    <tr><td><code>452730</code></td><td>Dou'an Yao Autonomous County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1981–2001</td><td><code>452722</code> Yishan County; <code>452731</code> Dahua Yao Autonomous County; <code>451228</code> Dou'an Yao Autonomous County</td></tr>
    <tr><td><code>452731</code></td><td>Dahua Yao Autonomous County</td><td>Retired</td><td>Guangxi / Hechi Prefecture</td><td>1987–2001</td><td><code>451229</code> Dahua Yao Autonomous County</td></tr>
    <tr><td><code>452800</code></td><td>Qinzhou Prefecture</td><td>Retired</td><td>Guangxi</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>452801</code></td><td>Beihai</td><td>Retired</td><td>Guangxi / Qinzhou Prefecture</td><td>1981–1982</td><td><code>450500</code> Beihai</td></tr>
    <tr><td><code>452802</code></td><td>Qinzhou</td><td>Retired</td><td>Guangxi / Qinzhou Prefecture</td><td>1983–1993</td><td><code>450702</code> Qinnan District; <code>450703</code> Qinbei District</td></tr>
    <tr><td><code>452821</code></td><td>Shangsi County</td><td>Retired</td><td>Guangxi / Qinzhou Prefecture</td><td>1981–1992</td><td><code>450621</code> Shangsi County</td></tr>
    <tr><td><code>452822</code></td><td>Fangcheng Multi-Ethnic Autonomous County</td><td>Retired</td><td>Guangxi / Qinzhou Prefecture</td><td>1981–1992</td><td><code>450602</code> Gangkou District; <code>450603</code> Fangcheng District</td></tr>
    <tr><td><code>452823</code></td><td>Qinzhou County</td><td>Retired</td><td>Guangxi / Qinzhou Prefecture</td><td>1981–1982</td><td><code>452802</code> Qinzhou</td></tr>
    <tr><td><code>452824</code></td><td>Lingshan County</td><td>Retired</td><td>Guangxi / Qinzhou Prefecture</td><td>1981–1993</td><td><code>450721</code> Lingshan County</td></tr>
    <tr><td><code>452825</code></td><td>Hepu County</td><td>Retired</td><td>Guangxi / Qinzhou Prefecture</td><td>1981–1986</td><td><code>450521</code> Hepu County</td></tr>
    <tr><td><code>452826</code></td><td>Pubei County</td><td>Retired</td><td>Guangxi / Qinzhou Prefecture</td><td>1981–1993</td><td><code>450722</code> Pubei County</td></tr>
    <tr><td><code>460001</code></td><td>Tongshen</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469001</code> Wuzhishan</td></tr>
    <tr><td><code>460002</code></td><td>Qionghai</td><td>Retired</td><td>Hainan</td><td>1992–2000</td><td><code>469002</code> Qionghai</td></tr>
    <tr><td><code>460003</code></td><td>Danzhou</td><td>Retired</td><td>Hainan</td><td>1993–2000</td><td><code>469003</code> Danzhou</td></tr>
    <tr><td><code>460004</code></td><td>Qiongshan</td><td>Retired</td><td>Hainan</td><td>1994–2000</td><td><code>469004</code> Qiongshan</td></tr>
    <tr><td><code>460005</code></td><td>Wenchang</td><td>Retired</td><td>Hainan</td><td>1995–2000</td><td><code>469005</code> Wenchang</td></tr>
    <tr><td><code>460006</code></td><td>Wanning</td><td>Retired</td><td>Hainan</td><td>1996–2000</td><td><code>469006</code> Wanning</td></tr>
    <tr><td><code>460007</code></td><td>Dongfang</td><td>Retired</td><td>Hainan</td><td>1997–2000</td><td><code>469007</code> Dongfang</td></tr>
    <tr><td><code>460021</code></td><td>Qiongshan County</td><td>Retired</td><td>Hainan</td><td>1988–1993</td><td><code>460004</code> Qiongshan</td></tr>
    <tr><td><code>460022</code></td><td>Wenchang County</td><td>Retired</td><td>Hainan</td><td>1988–1994</td><td><code>460005</code> Wenchang</td></tr>
    <tr><td><code>460023</code></td><td>Qionghai County</td><td>Retired</td><td>Hainan</td><td>1988–1991</td><td><code>460002</code> Qionghai</td></tr>
    <tr><td><code>460024</code></td><td>Wanning County</td><td>Retired</td><td>Hainan</td><td>1988–1995</td><td><code>460006</code> Wanning</td></tr>
    <tr><td><code>460025</code></td><td>Ding'an County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469021</code> Ding'an County</td></tr>
    <tr><td><code>460026</code></td><td>Tunchang County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469022</code> Tunchang County</td></tr>
    <tr><td><code>460027</code></td><td>Chengmai County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469023</code> Chengmai County</td></tr>
    <tr><td><code>460028</code></td><td>Lingao County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469024</code> Lingao County</td></tr>
    <tr><td><code>460029</code></td><td>Dan County</td><td>Retired</td><td>Hainan</td><td>1988–1992</td><td><code>460003</code> Danzhou</td></tr>
    <tr><td><code>460030</code></td><td>Baisha Li Autonomous County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469025</code> Baisha Li Autonomous County</td></tr>
    <tr><td><code>460031</code></td><td>Changjiang Li Autonomous County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469026</code> Changjiang Li Autonomous County</td></tr>
    <tr><td><code>460032</code></td><td>Dongfang Li Autonomous County</td><td>Retired</td><td>Hainan</td><td>1988–1996</td><td><code>460007</code> Dongfang</td></tr>
    <tr><td><code>460033</code></td><td>Ledong Li Autonomous County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469027</code> Ledong Li Autonomous County</td></tr>
    <tr><td><code>460034</code></td><td>Lingshui Li Autonomous County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469028</code> Lingshui Li Autonomous County</td></tr>
    <tr><td><code>460035</code></td><td>Baoting Li Miao Autonomous County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469029</code> Baoting Li Miao Autonomous County</td></tr>
    <tr><td><code>460036</code></td><td>Qiongzhong Li Miao Autonomous County</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469030</code> Qiongzhong Li Miao Autonomous County</td></tr>
    <tr><td><code>460037</code></td><td>Xisha Islands</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469031</code> Xisha Islands</td></tr>
    <tr><td><code>460038</code></td><td>Nansha Islands</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469032</code> Nansha Islands</td></tr>
    <tr><td><code>460039</code></td><td>islands, reefs and waters of the Zhongsha Islands</td><td>Retired</td><td>Hainan</td><td>1988–2000</td><td><code>469033</code> islands, reefs and waters of the Zhongsha Islands</td></tr>
    <tr><td><code>460102</code></td><td>Zhendong District</td><td>Retired</td><td>Hainan / Haikou</td><td>1990–2001</td><td><code>460107</code> Qiongshan District; <code>460108</code> Meilan District</td></tr>
    <tr><td><code>460103</code></td><td>Xinhua District</td><td>Retired</td><td>Hainan / Haikou</td><td>1990–2001</td><td><code>460106</code> Longhua District</td></tr>
    <tr><td><code>460104</code></td><td>Xiuying District</td><td>Retired</td><td>Hainan / Haikou</td><td>1990–2001</td><td><code>460105</code> Xiuying District</td></tr>
    <tr><td><code>469003</code></td><td>Danzhou</td><td>Retired</td><td>Hainan</td><td>2001–2014</td><td><code>460400</code> Danzhou</td></tr>
    <tr><td><code>469004</code></td><td>Qiongshan</td><td>Retired</td><td>Hainan</td><td>2001</td><td><code>460105</code> Xiuying District; <code>460106</code> Longhua District; <code>460107</code> Qiongshan District; <code>460108</code> Meilan District</td></tr>
    <tr><td><code>469031</code></td><td>Xisha Islands</td><td>Retired</td><td>Hainan</td><td>2001–2011</td><td><code>460300</code> Sansha</td></tr>
    <tr><td><code>469032</code></td><td>Nansha Islands</td><td>Retired</td><td>Hainan</td><td>2001–2011</td><td><code>460300</code> Sansha</td></tr>
    <tr><td><code>469033</code></td><td>islands, reefs and waters of the Zhongsha Islands</td><td>Retired</td><td>Hainan</td><td>2001–2011</td><td><code>460300</code> Sansha</td></tr>
    <tr><td><code>500101</code></td><td>Wanxian District</td><td>Renamed</td><td>Chongqing</td><td>1997</td><td>code unchanged; now Wanzhou District</td></tr>
    <tr><td><code>500105</code></td><td>Jiangbei District</td><td>Retired</td><td>Chongqing</td><td>1997–2024</td><td><code>500157</code> Liangjiang New Area</td></tr>
    <tr><td><code>500110</code></td><td>Wansheng District</td><td>Renamed</td><td>Chongqing</td><td>1997–2010</td><td>code unchanged; now Qijiang District</td></tr>
    <tr><td><code>500111</code></td><td>Shuangqiao District</td><td>Renamed</td><td>Chongqing</td><td>1997–2010</td><td>code unchanged; now Dazu District</td></tr>
    <tr><td><code>500112</code></td><td>Yubei District</td><td>Retired</td><td>Chongqing</td><td>1997–2024</td><td><code>500109</code> Beibei District; <code>500157</code> Liangjiang New Area</td></tr>
    <tr><td><code>500221</code></td><td>Changshou County</td><td>Retired</td><td>Chongqing</td><td>1997–2000</td><td><code>500115</code> Changshou District</td></tr>
    <tr><td><code>500222</code></td><td>Qijiang County</td><td>Retired</td><td>Chongqing</td><td>1997–2010</td><td><code>500110</code> Qijiang District</td></tr>
    <tr><td><code>500223</code></td><td>Tongnan County</td><td>Retired</td><td>Chongqing</td><td>1997–2014</td><td><code>500152</code> Tongnan District</td></tr>
    <tr><td><code>500224</code></td><td>Tongliang County</td><td>Retired</td><td>Chongqing</td><td>1997–2013</td><td><code>500151</code> Tongliang District</td></tr>
    <tr><td><code>500225</code></td><td>Dazu County</td><td>Retired</td><td>Chongqing</td><td>1997–2010</td><td><code>500111</code> Dazu District</td></tr>
    <tr><td><code>500226</code></td><td>Rongchang County</td><td>Retired</td><td>Chongqing</td><td>1997–2014</td><td><code>500153</code> Rongchang District</td></tr>
    <tr><td><code>500227</code></td><td>Bishan County</td><td>Retired</td><td>Chongqing</td><td>1997–2013</td><td><code>500120</code> Bishan District</td></tr>
    <tr><td><code>500228</code></td><td>Liangping County</td><td>Retired</td><td>Chongqing</td><td>1997–2015</td><td><code>500155</code> Liangping District</td></tr>
    <tr><td><code>500232</code></td><td>Wulong County</td><td>Retired</td><td>Chongqing</td><td>1997–2015</td><td><code>500156</code> Wulong District</td></tr>
    <tr><td><code>500234</code></td><td>Kai County</td><td>Retired</td><td>Chongqing</td><td>1997–2015</td><td><code>500154</code> Kaizhou District</td></tr>
    <tr><td><code>500239</code></td><td>Qianjiang Tujia Miao Autonomous County</td><td>Retired</td><td>Chongqing</td><td>1997–1999</td><td><code>500114</code> Qianjiang District</td></tr>
    <tr><td><code>500381</code></td><td>Jiangjin</td><td>Retired</td><td>Chongqing</td><td>1997–2005</td><td><code>500116</code> Jiangjin District</td></tr>
    <tr><td><code>500382</code></td><td>Hechuan</td><td>Retired</td><td>Chongqing</td><td>1997–2005</td><td><code>500117</code> Hechuan District</td></tr>
    <tr><td><code>500383</code></td><td>Yongchuan</td><td>Retired</td><td>Chongqing</td><td>1997–2005</td><td><code>500118</code> Yongchuan District</td></tr>
    <tr><td><code>500384</code></td><td>Nanchuan</td><td>Retired</td><td>Chongqing</td><td>1997–2005</td><td><code>500119</code> Nanchuan District</td></tr>
    <tr><td><code>510102</code></td><td>Dongcheng District</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–1989</td><td><code>510104</code> Jinjiang District; <code>510107</code> Wuhou District; <code>510108</code> Chenghua District</td></tr>
    <tr><td><code>510103</code></td><td>Xicheng District</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–1989</td><td><code>510105</code> Qingyang District; <code>510106</code> Jinniu District; <code>510107</code> Wuhou District</td></tr>
    <tr><td><code>510111</code></td><td>Jinniu District</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–1989</td><td><code>510104</code> Jinjiang District; <code>510105</code> Qingyang District; <code>510106</code> Jinniu District; <code>510107</code> Wuhou District; <code>510108</code> Chenghua District</td></tr>
    <tr><td><code>510122</code></td><td>Shuangliu County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1981–2014</td><td><code>510116</code> Shuangliu District</td></tr>
    <tr><td><code>510123</code></td><td>Wenjiang County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–2001</td><td><code>510115</code> Wenjiang District</td></tr>
    <tr><td><code>510124</code></td><td>Pi County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–2015</td><td><code>510117</code> Pidou District</td></tr>
    <tr><td><code>510125</code></td><td>Xindou County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–2000</td><td><code>510114</code> Xindou District</td></tr>
    <tr><td><code>510126</code></td><td>Peng County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–1992</td><td><code>510182</code> Pengzhou</td></tr>
    <tr><td><code>510127</code></td><td>Guan County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–1987</td><td><code>519003</code> Dujiangyan</td></tr>
    <tr><td><code>510128</code></td><td>Chongqing County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–1993</td><td><code>510184</code> Chongzhou</td></tr>
    <tr><td><code>510130</code></td><td>Qionglai County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–1993</td><td><code>510183</code> Qionglai</td></tr>
    <tr><td><code>510132</code></td><td>Xinjin County</td><td>Retired</td><td>Sichuan / Chengdu</td><td>1983–2019</td><td><code>510118</code> Xinjin District</td></tr>
    <tr><td><code>510200</code></td><td>Chongqing</td><td>Retired</td><td>Sichuan</td><td>1981–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>510202</code></td><td>Shizhong District</td><td>Renamed</td><td>Sichuan / Chongqing</td><td>1983–1993</td><td>code unchanged; now Shizhong District</td></tr>
    <tr><td><code>510202</code></td><td>Yuzhong District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1994–1996</td><td><code>500103</code> Yuzhong District</td></tr>
    <tr><td><code>510203</code></td><td>Dadukou District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500104</code> Dadukou District</td></tr>
    <tr><td><code>510211</code></td><td>Jiangbei District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500105</code> Jiangbei District</td></tr>
    <tr><td><code>510212</code></td><td>Shapingba District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>510202</code> Shizhong District; <code>510213</code> Jiulongpo District; <code>500106</code> Shapingba District</td></tr>
    <tr><td><code>510213</code></td><td>Jiulongpo District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>510203</code> Dadukou District; <code>510219</code> Banan District; <code>500107</code> Jiulongpo District</td></tr>
    <tr><td><code>510214</code></td><td>Nan'an District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>510211</code> Jiangbei District; <code>500108</code> Nan'an District</td></tr>
    <tr><td><code>510215</code></td><td>Beibei District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500109</code> Beibei District</td></tr>
    <tr><td><code>510216</code></td><td>Nantong Mining District</td><td>Renamed</td><td>Sichuan / Chongqing</td><td>1983–1992</td><td>code unchanged; now Nantong Mining District</td></tr>
    <tr><td><code>510216</code></td><td>Wansheng District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1993–1996</td><td><code>500110</code> Qijiang District</td></tr>
    <tr><td><code>510217</code></td><td>Shuangqiao District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500111</code> Dazu District</td></tr>
    <tr><td><code>510218</code></td><td>Yubei District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1994–1996</td><td><code>500112</code> Yubei District</td></tr>
    <tr><td><code>510219</code></td><td>Banan District</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1994–1996</td><td><code>500113</code> Banan District</td></tr>
    <tr><td><code>510221</code></td><td>Changshou County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1981–1996</td><td><code>500221</code> Changshou County</td></tr>
    <tr><td><code>510222</code></td><td>Ba County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1981–1993</td><td><code>510203</code> Dadukou District; <code>510212</code> Shapingba District; <code>510213</code> Jiulongpo District; <code>510214</code> Nan'an District; <code>510219</code> Banan District</td></tr>
    <tr><td><code>510223</code></td><td>Qijiang County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1981–1996</td><td><code>500222</code> Qijiang County</td></tr>
    <tr><td><code>510224</code></td><td>Jiangbei County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1981–1993</td><td><code>510211</code> Jiangbei District; <code>510215</code> Beibei District; <code>510218</code> Yubei District</td></tr>
    <tr><td><code>510225</code></td><td>Jiangjin County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1991</td><td><code>510282</code> Jiangjin</td></tr>
    <tr><td><code>510226</code></td><td>Hechuan County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1991</td><td><code>510283</code> Hechuan</td></tr>
    <tr><td><code>510227</code></td><td>Tongnan County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500223</code> Tongnan County</td></tr>
    <tr><td><code>510228</code></td><td>Tongliang County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500224</code> Tongliang County</td></tr>
    <tr><td><code>510229</code></td><td>Yongchuan County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1991</td><td><code>510281</code> Yongchuan</td></tr>
    <tr><td><code>510230</code></td><td>Dazu County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500225</code> Dazu County</td></tr>
    <tr><td><code>510231</code></td><td>Rongchang County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500226</code> Rongchang County</td></tr>
    <tr><td><code>510232</code></td><td>Bishan County</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1983–1996</td><td><code>500227</code> Bishan County</td></tr>
    <tr><td><code>510281</code></td><td>Yongchuan</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1992–1996</td><td><code>500383</code> Yongchuan</td></tr>
    <tr><td><code>510282</code></td><td>Jiangjin</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1992–1996</td><td><code>500381</code> Jiangjin</td></tr>
    <tr><td><code>510283</code></td><td>Hechuan</td><td>Retired</td><td>Sichuan / Chongqing</td><td>1992–1996</td><td><code>500382</code> Hechuan</td></tr>
    <tr><td><code>510400</code></td><td>Dukou</td><td>Renamed</td><td>Sichuan</td><td>1981–1986</td><td>code unchanged; now Panzhihua</td></tr>
    <tr><td><code>510402</code></td><td>Dongqu District</td><td>Renamed</td><td>Sichuan / Dukou</td><td>1983–1986</td><td>code unchanged; now Dongqu District</td></tr>
    <tr><td><code>510403</code></td><td>Xiqu District</td><td>Renamed</td><td>Sichuan / Dukou</td><td>1983–1986</td><td>code unchanged; now Xiqu District</td></tr>
    <tr><td><code>510411</code></td><td>Renhe District</td><td>Renamed</td><td>Sichuan / Dukou</td><td>1983–1986</td><td>code unchanged; now Renhe District</td></tr>
    <tr><td><code>510421</code></td><td>Miyi County</td><td>Renamed</td><td>Sichuan / Dukou</td><td>1981–1986</td><td>code unchanged; now Miyi County</td></tr>
    <tr><td><code>510422</code></td><td>Yanbian County</td><td>Renamed</td><td>Sichuan / Dukou</td><td>1981–1986</td><td>code unchanged; now Yanbian County</td></tr>
    <tr><td><code>510502</code></td><td>Shizhong District</td><td>Renamed</td><td>Sichuan / Luzhou</td><td>1984–1994</td><td>code unchanged; now Jiangyang District</td></tr>
    <tr><td><code>510523</code></td><td>Naxi County</td><td>Retired</td><td>Sichuan / Luzhou</td><td>1983–1994</td><td><code>510502</code> Jiangyang District; <code>510502</code> Jiangyang District; <code>510503</code> Naxi District</td></tr>
    <tr><td><code>510602</code></td><td>Shizhong District</td><td>Retired</td><td>Sichuan / Deyang</td><td>1984–1995</td><td><code>510603</code> Jingyang District; <code>510626</code> Luojiang County</td></tr>
    <tr><td><code>510621</code></td><td>Deyang County</td><td>Retired</td><td>Sichuan / Deyang</td><td>1983</td><td><code>510602</code> Shizhong District</td></tr>
    <tr><td><code>510622</code></td><td>Mianzhu County</td><td>Retired</td><td>Sichuan / Deyang</td><td>1983–1995</td><td><code>510683</code> Mianzhu</td></tr>
    <tr><td><code>510624</code></td><td>Guanghan County</td><td>Retired</td><td>Sichuan / Deyang</td><td>1983–1987</td><td><code>519001</code> Guanghan</td></tr>
    <tr><td><code>510625</code></td><td>Shenfang County</td><td>Retired</td><td>Sichuan / Deyang</td><td>1983–1994</td><td><code>510682</code> Shenfang</td></tr>
    <tr><td><code>510626</code></td><td>Luojiang County</td><td>Retired</td><td>Sichuan / Deyang</td><td>1996–2016</td><td><code>510604</code> Luojiang District</td></tr>
    <tr><td><code>510702</code></td><td>Shizhong District</td><td>Retired</td><td>Sichuan / Mianyang</td><td>1985–1991</td><td><code>510703</code> Fucheng District; <code>510704</code> Youxian District</td></tr>
    <tr><td><code>510721</code></td><td>Jiangyou County</td><td>Retired</td><td>Sichuan / Mianyang</td><td>1985–1987</td><td><code>519002</code> Jiangyou</td></tr>
    <tr><td><code>510724</code></td><td>An County</td><td>Retired</td><td>Sichuan / Mianyang</td><td>1985–2015</td><td><code>510726</code> Beichuan Qiang Autonomous County; <code>510705</code> Anzhou District</td></tr>
    <tr><td><code>510726</code></td><td>Beichuan County</td><td>Renamed</td><td>Sichuan / Mianyang</td><td>1985–2002</td><td>code unchanged; now Beichuan Qiang Autonomous County</td></tr>
    <tr><td><code>510802</code></td><td>Shizhong District</td><td>Renamed</td><td>Sichuan / Guangyuan</td><td>1985–2006</td><td>code unchanged; now Lizhou District</td></tr>
    <tr><td><code>510811</code></td><td>Yuanba District</td><td>Renamed</td><td>Sichuan / Guangyuan</td><td>1989–2012</td><td>code unchanged; now Zhaohua District</td></tr>
    <tr><td><code>510902</code></td><td>Shizhong District</td><td>Retired</td><td>Sichuan / Suining</td><td>1985–2002</td><td><code>510903</code> Chuanshan District; <code>510904</code> Anju District</td></tr>
    <tr><td><code>510922</code></td><td>Shehong County</td><td>Retired</td><td>Sichuan / Suining</td><td>1985–2018</td><td><code>510981</code> Shehong</td></tr>
    <tr><td><code>511021</code></td><td>Neijiang County</td><td>Retired</td><td>Sichuan / Neijiang</td><td>1985–1988</td><td><code>511002</code> Shizhong District; <code>511011</code> Dongxing District</td></tr>
    <tr><td><code>511022</code></td><td>Lezhi County</td><td>Retired</td><td>Sichuan / Neijiang</td><td>1985–1997</td><td><code>513922</code> Lezhi County</td></tr>
    <tr><td><code>511023</code></td><td>Anyue County</td><td>Retired</td><td>Sichuan / Neijiang</td><td>1985–1997</td><td><code>513921</code> Anyue County</td></tr>
    <tr><td><code>511026</code></td><td>Ziyang County</td><td>Retired</td><td>Sichuan / Neijiang</td><td>1985–1992</td><td><code>511081</code> Ziyang</td></tr>
    <tr><td><code>511027</code></td><td>Jianyang County</td><td>Retired</td><td>Sichuan / Neijiang</td><td>1985–1993</td><td><code>511082</code> Jianyang</td></tr>
    <tr><td><code>511028</code></td><td>Longchang County</td><td>Retired</td><td>Sichuan / Neijiang</td><td>1985–2016</td><td><code>511083</code> Longchang</td></tr>
    <tr><td><code>511081</code></td><td>Ziyang</td><td>Retired</td><td>Sichuan / Neijiang</td><td>1993–1997</td><td><code>513901</code> Ziyang</td></tr>
    <tr><td><code>511082</code></td><td>Jianyang</td><td>Retired</td><td>Sichuan / Neijiang</td><td>1994–1997</td><td><code>513902</code> Jianyang</td></tr>
    <tr><td><code>511121</code></td><td>Renshou County</td><td>Retired</td><td>Sichuan / Leshan</td><td>1985–1996</td><td><code>513822</code> Renshou County</td></tr>
    <tr><td><code>511122</code></td><td>Meishan County</td><td>Retired</td><td>Sichuan / Leshan</td><td>1985–1996</td><td><code>513821</code> Meishan County</td></tr>
    <tr><td><code>511125</code></td><td>Emei County</td><td>Retired</td><td>Sichuan / Leshan</td><td>1985–1987</td><td><code>519004</code> Emeishan</td></tr>
    <tr><td><code>511127</code></td><td>Hongya County</td><td>Retired</td><td>Sichuan / Leshan</td><td>1985–1996</td><td><code>513824</code> Hongya County</td></tr>
    <tr><td><code>511128</code></td><td>Pengshan County</td><td>Retired</td><td>Sichuan / Leshan</td><td>1985–1996</td><td><code>513823</code> Pengshan County</td></tr>
    <tr><td><code>511130</code></td><td>Qingshen County</td><td>Retired</td><td>Sichuan / Leshan</td><td>1985–1996</td><td><code>513826</code> Qingshen County</td></tr>
    <tr><td><code>511131</code></td><td>Danleng County</td><td>Retired</td><td>Sichuan / Leshan</td><td>1985–1996</td><td><code>513825</code> Danleng County</td></tr>
    <tr><td><code>511200</code></td><td>Wanxian</td><td>Retired</td><td>Sichuan</td><td>1992–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>511202</code></td><td>Longbao District</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500101</code> Wanzhou District</td></tr>
    <tr><td><code>511203</code></td><td>Tiancheng District</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500101</code> Wanzhou District</td></tr>
    <tr><td><code>511204</code></td><td>Wuqiao District</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500101</code> Wanzhou District</td></tr>
    <tr><td><code>511221</code></td><td>Kai County</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500234</code> Kai County</td></tr>
    <tr><td><code>511222</code></td><td>Zhong County</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500233</code> Zhong County</td></tr>
    <tr><td><code>511223</code></td><td>Liangping County</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500228</code> Liangping County</td></tr>
    <tr><td><code>511224</code></td><td>Yunyang County</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500235</code> Yunyang County</td></tr>
    <tr><td><code>511225</code></td><td>Fengjie County</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500236</code> Fengjie County</td></tr>
    <tr><td><code>511226</code></td><td>Wushan County</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500237</code> Wushan County</td></tr>
    <tr><td><code>511227</code></td><td>Wuxi County</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500238</code> Wuxi County</td></tr>
    <tr><td><code>511228</code></td><td>Chengkou County</td><td>Retired</td><td>Sichuan / Wanxian</td><td>1992–1996</td><td><code>500229</code> Chengkou County</td></tr>
    <tr><td><code>511400</code></td><td>Fuling</td><td>Renamed</td><td>Sichuan</td><td>1995–1996</td><td>code unchanged; now Meishan</td></tr>
    <tr><td><code>511402</code></td><td>Zhicheng District</td><td>Renamed</td><td>Sichuan / Fuling</td><td>1995–1996</td><td>code unchanged; now Dongpo District</td></tr>
    <tr><td><code>511403</code></td><td>Lidu District</td><td>Renamed</td><td>Sichuan / Fuling</td><td>1995–1996</td><td>code unchanged; now Pengshan District</td></tr>
    <tr><td><code>511421</code></td><td>Dianjiang County</td><td>Renamed</td><td>Sichuan / Fuling</td><td>1995–1996</td><td>code unchanged; now Renshou County</td></tr>
    <tr><td><code>511422</code></td><td>Fengdou County</td><td>Renamed</td><td>Sichuan / Fuling</td><td>1995–1996</td><td>code unchanged; now Fengdou County</td></tr>
    <tr><td><code>511422</code></td><td>Pengshan County</td><td>Retired</td><td>Sichuan / Meishan</td><td>2000–2013</td><td><code>511403</code> Pengshan District</td></tr>
    <tr><td><code>511423</code></td><td>Wulong County</td><td>Renamed</td><td>Sichuan / Fuling</td><td>1995–1996</td><td>code unchanged; now Hongya County</td></tr>
    <tr><td><code>511481</code></td><td>Nanchuan</td><td>Retired</td><td>Sichuan / Fuling</td><td>1995–1996</td><td><code>500384</code> Nanchuan</td></tr>
    <tr><td><code>511521</code></td><td>Yibin County</td><td>Retired</td><td>Sichuan / Yibin</td><td>1996–2017</td><td><code>511502</code> Cuiping District; <code>511504</code> Xuzhou District</td></tr>
    <tr><td><code>511522</code></td><td>Nanxi County</td><td>Retired</td><td>Sichuan / Yibin</td><td>1996–2010</td><td><code>511503</code> Nanxi District</td></tr>
    <tr><td><code>511721</code></td><td>Da County</td><td>Retired</td><td>Sichuan / Dazhou</td><td>1999–2012</td><td><code>511702</code> Tongchuan District; <code>511703</code> Dachuan District</td></tr>
    <tr><td><code>511821</code></td><td>Mingshan County</td><td>Retired</td><td>Sichuan / Ya'an</td><td>2000–2011</td><td><code>511803</code> Mingshan District</td></tr>
    <tr><td><code>512081</code></td><td>Jianyang</td><td>Retired</td><td>Sichuan / Ziyang</td><td>2000–2015</td><td><code>510185</code> Jianyang</td></tr>
    <tr><td><code>512100</code></td><td>Yongchuan Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512121</code></td><td>Jiangjin County</td><td>Retired</td><td>Sichuan / Yongchuan Prefecture</td><td>1981–1982</td><td><code>510225</code> Jiangjin County</td></tr>
    <tr><td><code>512122</code></td><td>Hechuan County</td><td>Retired</td><td>Sichuan / Yongchuan Prefecture</td><td>1981–1982</td><td><code>510226</code> Hechuan County</td></tr>
    <tr><td><code>512123</code></td><td>Tongnan County</td><td>Retired</td><td>Sichuan / Yongchuan Prefecture</td><td>1981–1982</td><td><code>510227</code> Tongnan County</td></tr>
    <tr><td><code>512124</code></td><td>Tongliang County</td><td>Retired</td><td>Sichuan / Yongchuan Prefecture</td><td>1981–1982</td><td><code>510228</code> Tongliang County</td></tr>
    <tr><td><code>512125</code></td><td>Yongchuan County</td><td>Retired</td><td>Sichuan / Yongchuan Prefecture</td><td>1981–1982</td><td><code>510229</code> Yongchuan County</td></tr>
    <tr><td><code>512126</code></td><td>Dazu County</td><td>Retired</td><td>Sichuan / Yongchuan Prefecture</td><td>1981–1982</td><td><code>510230</code> Dazu County</td></tr>
    <tr><td><code>512127</code></td><td>Rongchang County</td><td>Retired</td><td>Sichuan / Yongchuan Prefecture</td><td>1981–1982</td><td><code>510231</code> Rongchang County</td></tr>
    <tr><td><code>512128</code></td><td>Bishan County</td><td>Retired</td><td>Sichuan / Yongchuan Prefecture</td><td>1981–1982</td><td><code>510232</code> Bishan County</td></tr>
    <tr><td><code>512200</code></td><td>Wanxian Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1991</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512201</code></td><td>Wanxian</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511202</code> Longbao District; <code>511203</code> Tiancheng District; <code>511204</code> Wuqiao District</td></tr>
    <tr><td><code>512221</code></td><td>Wan County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511202</code> Longbao District; <code>511203</code> Tiancheng District; <code>511204</code> Wuqiao District</td></tr>
    <tr><td><code>512222</code></td><td>Kai County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511221</code> Kai County</td></tr>
    <tr><td><code>512223</code></td><td>Zhong County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511222</code> Zhong County</td></tr>
    <tr><td><code>512224</code></td><td>Liangping County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511223</code> Liangping County</td></tr>
    <tr><td><code>512225</code></td><td>Yunyang County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511224</code> Yunyang County</td></tr>
    <tr><td><code>512226</code></td><td>Fengjie County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511225</code> Fengjie County</td></tr>
    <tr><td><code>512227</code></td><td>Wushan County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511226</code> Wushan County</td></tr>
    <tr><td><code>512228</code></td><td>Wuxi County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511227</code> Wuxi County</td></tr>
    <tr><td><code>512229</code></td><td>Chengkou County</td><td>Retired</td><td>Sichuan / Wanxian Prefecture</td><td>1981–1991</td><td><code>511228</code> Chengkou County</td></tr>
    <tr><td><code>512300</code></td><td>Fuling Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1994</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512301</code></td><td>Fuling</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1983–1994</td><td><code>511402</code> Dongpo District; <code>511403</code> Pengshan District</td></tr>
    <tr><td><code>512302</code></td><td>Nanchuan</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1994</td><td><code>511481</code> Nanchuan</td></tr>
    <tr><td><code>512321</code></td><td>Fuling County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1981–1982</td><td><code>512301</code> Fuling</td></tr>
    <tr><td><code>512322</code></td><td>Dianjiang County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1981–1994</td><td><code>511421</code> Renshou County</td></tr>
    <tr><td><code>512323</code></td><td>Nanchuan County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1981–1993</td><td><code>512302</code> Nanchuan</td></tr>
    <tr><td><code>512324</code></td><td>Fengdou County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1981–1994</td><td><code>511422</code> Fengdou County</td></tr>
    <tr><td><code>512325</code></td><td>Shizhu County</td><td>Renamed</td><td>Sichuan / Fuling Prefecture</td><td>1981–1982</td><td>code unchanged; now Shizhu County</td></tr>
    <tr><td><code>512325</code></td><td>Shizhu Tujia Autonomous County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1983–1987</td><td><code>513521</code> Shizhu Tujia Autonomous County</td></tr>
    <tr><td><code>512326</code></td><td>Wulong County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1981–1994</td><td><code>511423</code> Hongya County</td></tr>
    <tr><td><code>512327</code></td><td>Pengshui County</td><td>Renamed</td><td>Sichuan / Fuling Prefecture</td><td>1981–1982</td><td>code unchanged; now Pengshui County</td></tr>
    <tr><td><code>512327</code></td><td>Pengshui Miao Tujia Autonomous County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1983–1987</td><td><code>513525</code> Pengshui Miao Tujia Autonomous County</td></tr>
    <tr><td><code>512328</code></td><td>Qianjiang County</td><td>Renamed</td><td>Sichuan / Fuling Prefecture</td><td>1981–1982</td><td>code unchanged; now Qianjiang County</td></tr>
    <tr><td><code>512328</code></td><td>Qianjiang Tujia Miao Autonomous County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1983–1987</td><td><code>513523</code> Qianjiang Tujia Miao Autonomous County</td></tr>
    <tr><td><code>512329</code></td><td>Youyang County</td><td>Renamed</td><td>Sichuan / Fuling Prefecture</td><td>1981–1982</td><td>code unchanged; now Youyang County</td></tr>
    <tr><td><code>512329</code></td><td>Youyang Tujia Miao Autonomous County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1983–1987</td><td><code>513524</code> Youyang Tujia Miao Autonomous County</td></tr>
    <tr><td><code>512330</code></td><td>Xiushan County</td><td>Renamed</td><td>Sichuan / Fuling Prefecture</td><td>1981–1982</td><td>code unchanged; now Xiushan County</td></tr>
    <tr><td><code>512330</code></td><td>Xiushan Tujia Miao Autonomous County</td><td>Retired</td><td>Sichuan / Fuling Prefecture</td><td>1983–1987</td><td><code>513522</code> Xiushan Tujia Miao Autonomous County</td></tr>
    <tr><td><code>512400</code></td><td>Neijiang Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512401</code></td><td>Neijiang</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511002</code> Shizhong District</td></tr>
    <tr><td><code>512421</code></td><td>Neijiang County</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511021</code> Neijiang County</td></tr>
    <tr><td><code>512422</code></td><td>Zizhong County</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511025</code> Zizhong County</td></tr>
    <tr><td><code>512423</code></td><td>Ziyang County</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511026</code> Ziyang County</td></tr>
    <tr><td><code>512424</code></td><td>Jianyang County</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511027</code> Jianyang County</td></tr>
    <tr><td><code>512425</code></td><td>Weiyuan County</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511024</code> Weiyuan County</td></tr>
    <tr><td><code>512426</code></td><td>Longchang County</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511028</code> Longchang County</td></tr>
    <tr><td><code>512427</code></td><td>Anyue County</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511023</code> Anyue County</td></tr>
    <tr><td><code>512428</code></td><td>Lezhi County</td><td>Retired</td><td>Sichuan / Neijiang Prefecture</td><td>1981–1984</td><td><code>511022</code> Lezhi County</td></tr>
    <tr><td><code>512500</code></td><td>Yibin Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1995</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512501</code></td><td>Yibin</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>511502</code> Cuiping District</td></tr>
    <tr><td><code>512502</code></td><td>Luzhou</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1982</td><td><code>510500</code> Luzhou</td></tr>
    <tr><td><code>512521</code></td><td>Lu County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1982</td><td><code>510521</code> Lu County</td></tr>
    <tr><td><code>512522</code></td><td>Fushun County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1982</td><td><code>510322</code> Fushun County</td></tr>
    <tr><td><code>512523</code></td><td>Hejiang County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1982</td><td><code>510522</code> Hejiang County</td></tr>
    <tr><td><code>512524</code></td><td>Naxi County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1982</td><td><code>510523</code> Naxi County</td></tr>
    <tr><td><code>512525</code></td><td>Xuyong County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1984</td><td><code>510524</code> Xuyong County</td></tr>
    <tr><td><code>512526</code></td><td>Gulin County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1984</td><td><code>510525</code> Gulin County</td></tr>
    <tr><td><code>512527</code></td><td>Yibin County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>512501</code> Yibin; <code>511521</code> Yibin County</td></tr>
    <tr><td><code>512528</code></td><td>Nanxi County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>512501</code> Yibin; <code>511522</code> Nanxi County</td></tr>
    <tr><td><code>512529</code></td><td>Jiang'an County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>511523</code> Jiang'an County</td></tr>
    <tr><td><code>512530</code></td><td>Zhangning County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>511524</code> Zhangning County</td></tr>
    <tr><td><code>512531</code></td><td>Gao County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>512501</code> Yibin; <code>511525</code> Gao County</td></tr>
    <tr><td><code>512532</code></td><td>Junlian County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>511527</code> Junlian County</td></tr>
    <tr><td><code>512533</code></td><td>Gong County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>511526</code> Gong County</td></tr>
    <tr><td><code>512534</code></td><td>Xingwen County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>511528</code> Xingwen County</td></tr>
    <tr><td><code>512535</code></td><td>Pingshan County</td><td>Retired</td><td>Sichuan / Yibin Prefecture</td><td>1981–1995</td><td><code>511529</code> Pingshan County</td></tr>
    <tr><td><code>512600</code></td><td>Leshan Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512601</code></td><td>Leshan</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>512625</code> Emei County; <code>511102</code> Shizhong District; <code>511111</code> Shawan District; <code>511112</code> Wutongqiao District</td></tr>
    <tr><td><code>512621</code></td><td>Renshou County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511121</code> Renshou County</td></tr>
    <tr><td><code>512622</code></td><td>Meishan County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511122</code> Meishan County</td></tr>
    <tr><td><code>512623</code></td><td>Qianwei County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511123</code> Qianwei County</td></tr>
    <tr><td><code>512624</code></td><td>Jingyan County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511124</code> Jingyan County</td></tr>
    <tr><td><code>512625</code></td><td>Emei County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511125</code> Emei County</td></tr>
    <tr><td><code>512626</code></td><td>Jiajiang County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511126</code> Jiajiang County</td></tr>
    <tr><td><code>512627</code></td><td>Hongya County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511127</code> Hongya County</td></tr>
    <tr><td><code>512628</code></td><td>Pengshan County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511128</code> Pengshan County</td></tr>
    <tr><td><code>512629</code></td><td>Muchuan County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511129</code> Muchuan County</td></tr>
    <tr><td><code>512630</code></td><td>Qingshen County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511130</code> Qingshen County</td></tr>
    <tr><td><code>512631</code></td><td>Danleng County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511131</code> Danleng County</td></tr>
    <tr><td><code>512632</code></td><td>Ebian County</td><td>Renamed</td><td>Sichuan / Leshan Prefecture</td><td>1981–1983</td><td>code unchanged; now Ebian County</td></tr>
    <tr><td><code>512632</code></td><td>Ebian Yi Autonomous County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1984</td><td><code>511132</code> Ebian Yi Autonomous County</td></tr>
    <tr><td><code>512633</code></td><td>Mabian County</td><td>Renamed</td><td>Sichuan / Leshan Prefecture</td><td>1981–1983</td><td>code unchanged; now Mabian County</td></tr>
    <tr><td><code>512633</code></td><td>Mabian Yi Autonomous County</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1984</td><td><code>511133</code> Mabian Yi Autonomous County</td></tr>
    <tr><td><code>512634</code></td><td>Jinkouhe Industrial-Agricultural District</td><td>Retired</td><td>Sichuan / Leshan Prefecture</td><td>1981–1984</td><td><code>511113</code> Jinkouhe District</td></tr>
    <tr><td><code>512700</code></td><td>Wenjiang Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512721</code></td><td>Wenjiang County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510123</code> Wenjiang County</td></tr>
    <tr><td><code>512722</code></td><td>Pi County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510124</code> Pi County</td></tr>
    <tr><td><code>512723</code></td><td>Xindou County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510125</code> Xindou County</td></tr>
    <tr><td><code>512724</code></td><td>Guanghan County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510624</code> Guanghan County</td></tr>
    <tr><td><code>512725</code></td><td>Shenfang County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510625</code> Shenfang County</td></tr>
    <tr><td><code>512726</code></td><td>Peng County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510126</code> Peng County</td></tr>
    <tr><td><code>512727</code></td><td>Guan County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510127</code> Guan County</td></tr>
    <tr><td><code>512728</code></td><td>Chongqing County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510128</code> Chongqing County</td></tr>
    <tr><td><code>512729</code></td><td>Dayi County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510129</code> Dayi County</td></tr>
    <tr><td><code>512730</code></td><td>Qionglai County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510130</code> Qionglai County</td></tr>
    <tr><td><code>512731</code></td><td>Pujiang County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510131</code> Pujiang County</td></tr>
    <tr><td><code>512732</code></td><td>Xinjin County</td><td>Retired</td><td>Sichuan / Wenjiang Prefecture</td><td>1981–1982</td><td><code>510132</code> Xinjin County</td></tr>
    <tr><td><code>512800</code></td><td>Mianyang Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512801</code></td><td>Mianyang</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510702</code> Shizhong District</td></tr>
    <tr><td><code>512821</code></td><td>Deyang County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1982</td><td><code>510621</code> Deyang County</td></tr>
    <tr><td><code>512822</code></td><td>Mianzhu County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1982</td><td><code>510622</code> Mianzhu County</td></tr>
    <tr><td><code>512823</code></td><td>An County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510724</code> An County</td></tr>
    <tr><td><code>512824</code></td><td>Jiangyou County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510721</code> Jiangyou County</td></tr>
    <tr><td><code>512825</code></td><td>Zitong County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510725</code> Zitong County</td></tr>
    <tr><td><code>512826</code></td><td>Jiange County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510823</code> Jiange County</td></tr>
    <tr><td><code>512827</code></td><td>Guangyuan County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510802</code> Lizhou District</td></tr>
    <tr><td><code>512828</code></td><td>Wangcang County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510821</code> Wangcang County</td></tr>
    <tr><td><code>512829</code></td><td>Qingchuan County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510822</code> Qingchuan County</td></tr>
    <tr><td><code>512830</code></td><td>Pingwu County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510727</code> Pingwu County</td></tr>
    <tr><td><code>512831</code></td><td>Beichuan County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510726</code> Beichuan Qiang Autonomous County</td></tr>
    <tr><td><code>512832</code></td><td>Suining County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510902</code> Shizhong District</td></tr>
    <tr><td><code>512833</code></td><td>Santai County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510722</code> Santai County</td></tr>
    <tr><td><code>512834</code></td><td>Zhongjiang County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1982</td><td><code>510623</code> Zhongjiang County</td></tr>
    <tr><td><code>512835</code></td><td>Pengxi County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510921</code> Pengxi County</td></tr>
    <tr><td><code>512836</code></td><td>Shehong County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510922</code> Shehong County</td></tr>
    <tr><td><code>512837</code></td><td>Yanting County</td><td>Retired</td><td>Sichuan / Mianyang Prefecture</td><td>1981–1984</td><td><code>510723</code> Yanting County</td></tr>
    <tr><td><code>512900</code></td><td>Nanchong Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1992</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>512901</code></td><td>Nanchong</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>511302</code> Shunqing District; <code>511304</code> Jialing District</td></tr>
    <tr><td><code>512902</code></td><td>Huaying</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1985–1992</td><td><code>513601</code> Huaying</td></tr>
    <tr><td><code>512903</code></td><td>Langzhong</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1991–1992</td><td><code>511381</code> Langzhong</td></tr>
    <tr><td><code>512921</code></td><td>Nanchong County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>511302</code> Shunqing District; <code>511303</code> Gaoping District; <code>511304</code> Jialing District</td></tr>
    <tr><td><code>512922</code></td><td>Nanbu County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>511321</code> Nanbu County</td></tr>
    <tr><td><code>512923</code></td><td>Yuechi County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>513621</code> Yuechi County</td></tr>
    <tr><td><code>512924</code></td><td>Yingshan County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>511322</code> Yingshan County</td></tr>
    <tr><td><code>512925</code></td><td>Guang'an County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>513622</code> Guang'an County</td></tr>
    <tr><td><code>512926</code></td><td>Peng'an County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>511323</code> Peng'an County</td></tr>
    <tr><td><code>512927</code></td><td>Yilong County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>511324</code> Yilong County</td></tr>
    <tr><td><code>512928</code></td><td>Wusheng County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>513623</code> Wusheng County</td></tr>
    <tr><td><code>512929</code></td><td>Xichong County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1992</td><td><code>511325</code> Xichong County</td></tr>
    <tr><td><code>512930</code></td><td>Langzhong County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1990</td><td><code>512903</code> Langzhong</td></tr>
    <tr><td><code>512931</code></td><td>Cangxi County</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1984</td><td><code>510824</code> Cangxi County</td></tr>
    <tr><td><code>512932</code></td><td>Huayun Industrial-Agricultural District</td><td>Retired</td><td>Sichuan / Nanchong Prefecture</td><td>1981–1984</td><td><code>512902</code> Huaying</td></tr>
    <tr><td><code>513000</code></td><td>Daxian Prefecture</td><td>Renamed</td><td>Sichuan</td><td>1981–1992</td><td>code unchanged; now Daxian Prefecture</td></tr>
    <tr><td><code>513000</code></td><td>Dachuan Prefecture</td><td>Retired</td><td>Sichuan</td><td>1993–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>513001</code></td><td>Daxian</td><td>Renamed</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td>code unchanged; now Daxian</td></tr>
    <tr><td><code>513001</code></td><td>Dachuan</td><td>Retired</td><td>Sichuan / Dachuan Prefecture</td><td>1993–1998</td><td><code>511702</code> Tongchuan District</td></tr>
    <tr><td><code>513002</code></td><td>Wanyuan</td><td>Retired</td><td>Sichuan / Dachuan Prefecture</td><td>1993–1998</td><td><code>511781</code> Wanyuan</td></tr>
    <tr><td><code>513021</code></td><td>Da County</td><td>Renamed</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td>code unchanged; now Da County</td></tr>
    <tr><td><code>513021</code></td><td>Da County</td><td>Retired</td><td>Sichuan / Dachuan Prefecture</td><td>1993–1998</td><td><code>511702</code> Tongchuan District; <code>511721</code> Da County</td></tr>
    <tr><td><code>513022</code></td><td>Xuanhan County</td><td>Renamed</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td>code unchanged; now Xuanhan County</td></tr>
    <tr><td><code>513022</code></td><td>Xuanhan County</td><td>Retired</td><td>Sichuan / Dachuan Prefecture</td><td>1993–1998</td><td><code>511722</code> Xuanhan County</td></tr>
    <tr><td><code>513023</code></td><td>Kaijiang County</td><td>Renamed</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td>code unchanged; now Kaijiang County</td></tr>
    <tr><td><code>513023</code></td><td>Kaijiang County</td><td>Retired</td><td>Sichuan / Dachuan Prefecture</td><td>1993–1998</td><td><code>511723</code> Kaijiang County</td></tr>
    <tr><td><code>513024</code></td><td>Wanyuan County</td><td>Retired</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td><code>513002</code> Wanyuan</td></tr>
    <tr><td><code>513025</code></td><td>Tongjiang County</td><td>Retired</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td><code>513721</code> Tongjiang County</td></tr>
    <tr><td><code>513026</code></td><td>Nanjiang County</td><td>Retired</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td><code>513722</code> Nanjiang County</td></tr>
    <tr><td><code>513027</code></td><td>Bazhong County</td><td>Retired</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td><code>513701</code> Bazhong</td></tr>
    <tr><td><code>513028</code></td><td>Pingchang County</td><td>Retired</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td><code>513723</code> Pingchang County</td></tr>
    <tr><td><code>513029</code></td><td>Dazhu County</td><td>Renamed</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td>code unchanged; now Dazhu County</td></tr>
    <tr><td><code>513029</code></td><td>Dazhu County</td><td>Retired</td><td>Sichuan / Dachuan Prefecture</td><td>1993–1998</td><td><code>511724</code> Dazhu County</td></tr>
    <tr><td><code>513030</code></td><td>Qu County</td><td>Renamed</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td>code unchanged; now Qu County</td></tr>
    <tr><td><code>513030</code></td><td>Qu County</td><td>Retired</td><td>Sichuan / Dachuan Prefecture</td><td>1993–1998</td><td><code>511725</code> Qu County</td></tr>
    <tr><td><code>513031</code></td><td>Linshui County</td><td>Retired</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td><code>513624</code> Linshui County</td></tr>
    <tr><td><code>513032</code></td><td>Baisha Industrial-Agricultural District</td><td>Retired</td><td>Sichuan / Daxian Prefecture</td><td>1981–1992</td><td><code>513002</code> Wanyuan</td></tr>
    <tr><td><code>513100</code></td><td>Ya'an Prefecture</td><td>Retired</td><td>Sichuan</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>513101</code></td><td>Ya'an</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1983–1999</td><td><code>511802</code> Yucheng District</td></tr>
    <tr><td><code>513121</code></td><td>Ya'an County</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1981–1982</td><td><code>513101</code> Ya'an</td></tr>
    <tr><td><code>513122</code></td><td>Mingshan County</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1981–1999</td><td><code>511821</code> Mingshan County</td></tr>
    <tr><td><code>513123</code></td><td>Xingjing County</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1981–1999</td><td><code>511822</code> Xingjing County</td></tr>
    <tr><td><code>513124</code></td><td>Hanyuan County</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1981–1999</td><td><code>511823</code> Hanyuan County</td></tr>
    <tr><td><code>513125</code></td><td>Shimian County</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1981–1999</td><td><code>511824</code> Shimian County</td></tr>
    <tr><td><code>513126</code></td><td>Tianquan County</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1981–1999</td><td><code>511825</code> Tianquan County</td></tr>
    <tr><td><code>513127</code></td><td>Lushan County</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1981–1999</td><td><code>511826</code> Lushan County</td></tr>
    <tr><td><code>513128</code></td><td>Baoxing County</td><td>Retired</td><td>Sichuan / Ya'an Prefecture</td><td>1981–1999</td><td><code>511827</code> Baoxing County</td></tr>
    <tr><td><code>513200</code></td><td>Aba Tibetan Autonomous Prefecture</td><td>Renamed</td><td>Sichuan</td><td>1981–1986</td><td>code unchanged; now Aba Tibetan Qiang Autonomous Prefecture</td></tr>
    <tr><td><code>513221</code></td><td>Wenchuan County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Wenchuan County</td></tr>
    <tr><td><code>513222</code></td><td>Li County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Li County</td></tr>
    <tr><td><code>513223</code></td><td>Maowen Qiang Autonomous County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Mao County</td></tr>
    <tr><td><code>513224</code></td><td>Songpan County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Songpan County</td></tr>
    <tr><td><code>513225</code></td><td>Nanping County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Jiuzhaigou County</td></tr>
    <tr><td><code>513225</code></td><td>Nanping County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Qiang Autonomous Prefecture</td><td>1987–1996</td><td>code unchanged; now Jiuzhaigou County</td></tr>
    <tr><td><code>513226</code></td><td>Jinchuan County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Jinchuan County</td></tr>
    <tr><td><code>513227</code></td><td>Xiaojin County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Xiaojin County</td></tr>
    <tr><td><code>513228</code></td><td>Heishui County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Heishui County</td></tr>
    <tr><td><code>513229</code></td><td>Ma'erkang County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Ma'erkang County</td></tr>
    <tr><td><code>513229</code></td><td>Ma'erkang County</td><td>Retired</td><td>Sichuan / Aba Tibetan Qiang Autonomous Prefecture</td><td>1987–2014</td><td><code>513201</code> Ma'erkang</td></tr>
    <tr><td><code>513230</code></td><td>Rangtang County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Rangtang County</td></tr>
    <tr><td><code>513231</code></td><td>Aba County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Aba County</td></tr>
    <tr><td><code>513232</code></td><td>Ruo'ergai County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Ruo'ergai County</td></tr>
    <tr><td><code>513233</code></td><td>Hongyuan County</td><td>Renamed</td><td>Sichuan / Aba Tibetan Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Hongyuan County</td></tr>
    <tr><td><code>513321</code></td><td>Kangding County</td><td>Retired</td><td>Sichuan / Ganzi Tibetan Autonomous Prefecture</td><td>1981–2014</td><td><code>513301</code> Kangding</td></tr>
    <tr><td><code>513421</code></td><td>Xichang County</td><td>Retired</td><td>Sichuan / Liangshan Yi Autonomous Prefecture</td><td>1981–1985</td><td><code>513401</code> Xichang</td></tr>
    <tr><td><code>513425</code></td><td>Huili County</td><td>Retired</td><td>Sichuan / Liangshan Yi Autonomous Prefecture</td><td>1981–2020</td><td><code>513402</code> Huili</td></tr>
    <tr><td><code>513500</code></td><td>Qianjiang Prefecture</td><td>Retired</td><td>Sichuan</td><td>1988–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>513521</code></td><td>Shizhu Tujia Autonomous County</td><td>Retired</td><td>Sichuan / Qianjiang Prefecture</td><td>1988–1996</td><td><code>500240</code> Shizhu Tujia Autonomous County</td></tr>
    <tr><td><code>513522</code></td><td>Xiushan Tujia Miao Autonomous County</td><td>Retired</td><td>Sichuan / Qianjiang Prefecture</td><td>1988–1996</td><td><code>500241</code> Xiushan Tujia Miao Autonomous County</td></tr>
    <tr><td><code>513523</code></td><td>Qianjiang Tujia Miao Autonomous County</td><td>Retired</td><td>Sichuan / Qianjiang Prefecture</td><td>1988–1996</td><td><code>500239</code> Qianjiang Tujia Miao Autonomous County</td></tr>
    <tr><td><code>513524</code></td><td>Youyang Tujia Miao Autonomous County</td><td>Retired</td><td>Sichuan / Qianjiang Prefecture</td><td>1988–1996</td><td><code>500242</code> Youyang Tujia Miao Autonomous County</td></tr>
    <tr><td><code>513525</code></td><td>Pengshui Miao Tujia Autonomous County</td><td>Retired</td><td>Sichuan / Qianjiang Prefecture</td><td>1988–1996</td><td><code>500243</code> Pengshui Miao Tujia Autonomous County</td></tr>
    <tr><td><code>513600</code></td><td>Guang'an Prefecture</td><td>Retired</td><td>Sichuan</td><td>1993–1997</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>513601</code></td><td>Huaying</td><td>Retired</td><td>Sichuan / Guang'an Prefecture</td><td>1993–1997</td><td><code>511681</code> Huaying</td></tr>
    <tr><td><code>513621</code></td><td>Yuechi County</td><td>Retired</td><td>Sichuan / Guang'an Prefecture</td><td>1993–1997</td><td><code>511621</code> Yuechi County</td></tr>
    <tr><td><code>513622</code></td><td>Guang'an County</td><td>Retired</td><td>Sichuan / Guang'an Prefecture</td><td>1993–1997</td><td><code>511602</code> Guang'an District</td></tr>
    <tr><td><code>513623</code></td><td>Wusheng County</td><td>Retired</td><td>Sichuan / Guang'an Prefecture</td><td>1993–1997</td><td><code>511622</code> Wusheng County</td></tr>
    <tr><td><code>513624</code></td><td>Linshui County</td><td>Retired</td><td>Sichuan / Guang'an Prefecture</td><td>1993–1997</td><td><code>511623</code> Linshui County</td></tr>
    <tr><td><code>513700</code></td><td>Bazhong Prefecture</td><td>Retired</td><td>Sichuan</td><td>1993–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>513701</code></td><td>Bazhong</td><td>Retired</td><td>Sichuan / Bazhong Prefecture</td><td>1993–1999</td><td><code>511902</code> Bazhou District</td></tr>
    <tr><td><code>513721</code></td><td>Tongjiang County</td><td>Retired</td><td>Sichuan / Bazhong Prefecture</td><td>1993–1999</td><td><code>511921</code> Tongjiang County</td></tr>
    <tr><td><code>513722</code></td><td>Nanjiang County</td><td>Retired</td><td>Sichuan / Bazhong Prefecture</td><td>1993–1999</td><td><code>511922</code> Nanjiang County</td></tr>
    <tr><td><code>513723</code></td><td>Pingchang County</td><td>Retired</td><td>Sichuan / Bazhong Prefecture</td><td>1993–1999</td><td><code>511923</code> Pingchang County</td></tr>
    <tr><td><code>513800</code></td><td>Meishan Prefecture</td><td>Retired</td><td>Sichuan</td><td>1997–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>513821</code></td><td>Meishan County</td><td>Retired</td><td>Sichuan / Meishan Prefecture</td><td>1997–1999</td><td><code>511402</code> Dongpo District</td></tr>
    <tr><td><code>513822</code></td><td>Renshou County</td><td>Retired</td><td>Sichuan / Meishan Prefecture</td><td>1997–1999</td><td><code>511421</code> Renshou County</td></tr>
    <tr><td><code>513823</code></td><td>Pengshan County</td><td>Retired</td><td>Sichuan / Meishan Prefecture</td><td>1997–1999</td><td><code>511422</code> Fengdou County</td></tr>
    <tr><td><code>513824</code></td><td>Hongya County</td><td>Retired</td><td>Sichuan / Meishan Prefecture</td><td>1997–1999</td><td><code>511423</code> Hongya County</td></tr>
    <tr><td><code>513825</code></td><td>Danleng County</td><td>Retired</td><td>Sichuan / Meishan Prefecture</td><td>1997–1999</td><td><code>511424</code> Danleng County</td></tr>
    <tr><td><code>513826</code></td><td>Qingshen County</td><td>Retired</td><td>Sichuan / Meishan Prefecture</td><td>1997–1999</td><td><code>511425</code> Qingshen County</td></tr>
    <tr><td><code>513900</code></td><td>Ziyang Prefecture</td><td>Retired</td><td>Sichuan</td><td>1998–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>513901</code></td><td>Ziyang</td><td>Retired</td><td>Sichuan / Ziyang Prefecture</td><td>1998–1999</td><td><code>512002</code> Yanjiang District</td></tr>
    <tr><td><code>513902</code></td><td>Jianyang</td><td>Retired</td><td>Sichuan / Ziyang Prefecture</td><td>1998–1999</td><td><code>512081</code> Jianyang</td></tr>
    <tr><td><code>513921</code></td><td>Anyue County</td><td>Retired</td><td>Sichuan / Ziyang Prefecture</td><td>1998–1999</td><td><code>512021</code> Anyue County</td></tr>
    <tr><td><code>513922</code></td><td>Lezhi County</td><td>Retired</td><td>Sichuan / Ziyang Prefecture</td><td>1998–1999</td><td><code>512022</code> Lezhi County</td></tr>
    <tr><td><code>519001</code></td><td>Guanghan</td><td>Retired</td><td>Sichuan</td><td>1988–1989</td><td><code>510681</code> Guanghan</td></tr>
    <tr><td><code>519002</code></td><td>Jiangyou</td><td>Retired</td><td>Sichuan</td><td>1988–1989</td><td><code>510781</code> Jiangyou</td></tr>
    <tr><td><code>519003</code></td><td>Dujiangyan</td><td>Retired</td><td>Sichuan</td><td>1988–1989</td><td><code>510181</code> Dujiangyan</td></tr>
    <tr><td><code>519004</code></td><td>Emeishan</td><td>Retired</td><td>Sichuan</td><td>1988–1989</td><td><code>511181</code> Emeishan</td></tr>
    <tr><td><code>520114</code></td><td>Xiaohe District</td><td>Retired</td><td>Guizhou / Guiyang</td><td>2000–2011</td><td><code>520111</code> Huaxi District</td></tr>
    <tr><td><code>520201</code></td><td>Shuicheng Special District</td><td>Renamed</td><td>Guizhou / Liupanshui</td><td>1981–1986</td><td>code unchanged; now Zhongshan District</td></tr>
    <tr><td><code>520202</code></td><td>Panxian Special District</td><td>Retired</td><td>Guizhou / Liupanshui</td><td>1981–1998</td><td><code>520222</code> Pan County</td></tr>
    <tr><td><code>520221</code></td><td>Shuicheng County</td><td>Retired</td><td>Guizhou / Liupanshui</td><td>1987–2019</td><td><code>520201</code> Zhongshan District; <code>520204</code> Shuicheng District</td></tr>
    <tr><td><code>520222</code></td><td>Pan County</td><td>Retired</td><td>Guizhou / Liupanshui</td><td>1999–2016</td><td><code>520281</code> Panzhou</td></tr>
    <tr><td><code>520321</code></td><td>Zunyi County</td><td>Retired</td><td>Guizhou / Zunyi</td><td>1997–2015</td><td><code>520303</code> Huichuan District; <code>520302</code> Honghuagang District; <code>520303</code> Huichuan District; <code>520304</code> Bozhou District</td></tr>
    <tr><td><code>520421</code></td><td>Pingba County</td><td>Retired</td><td>Guizhou / Anshun</td><td>2000–2013</td><td><code>520403</code> Pingba District</td></tr>
    <tr><td><code>520522</code></td><td>Qianxi County</td><td>Retired</td><td>Guizhou / Bijie</td><td>2011–2020</td><td><code>520581</code> Qianxi</td></tr>
    <tr><td><code>522100</code></td><td>Zunyi Prefecture</td><td>Retired</td><td>Guizhou</td><td>1981–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>522101</code></td><td>Zunyi</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520302</code> Honghuagang District</td></tr>
    <tr><td><code>522102</code></td><td>Chishui</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1990–1996</td><td><code>520381</code> Chishui</td></tr>
    <tr><td><code>522103</code></td><td>Renhuai</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1995–1996</td><td><code>520382</code> Renhuai</td></tr>
    <tr><td><code>522121</code></td><td>Zunyi County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520321</code> Zunyi County</td></tr>
    <tr><td><code>522122</code></td><td>Tongzi County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520322</code> Tongzi County</td></tr>
    <tr><td><code>522123</code></td><td>Suiyang County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520323</code> Suiyang County</td></tr>
    <tr><td><code>522124</code></td><td>Zheng'an County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520324</code> Zheng'an County</td></tr>
    <tr><td><code>522125</code></td><td>Daozhen County</td><td>Renamed</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1985</td><td>code unchanged; now Daozhen County</td></tr>
    <tr><td><code>522125</code></td><td>Daozhen Gelao Miao Autonomous County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1986–1996</td><td><code>520325</code> Daozhen Gelao Miao Autonomous County</td></tr>
    <tr><td><code>522126</code></td><td>Wuchuan County</td><td>Renamed</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1985</td><td>code unchanged; now Wuchuan County</td></tr>
    <tr><td><code>522126</code></td><td>Wuchuan Gelao Miao Autonomous County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1986–1996</td><td><code>520326</code> Wuchuan Gelao Miao Autonomous County</td></tr>
    <tr><td><code>522127</code></td><td>Fenggang County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520327</code> Fenggang County</td></tr>
    <tr><td><code>522128</code></td><td>Meitan County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520328</code> Meitan County</td></tr>
    <tr><td><code>522129</code></td><td>Yuqing County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520329</code> Yuqing County</td></tr>
    <tr><td><code>522130</code></td><td>Renhuai County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1994</td><td><code>522103</code> Renhuai</td></tr>
    <tr><td><code>522131</code></td><td>Chishui County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1989</td><td><code>522102</code> Chishui</td></tr>
    <tr><td><code>522132</code></td><td>Xishui County</td><td>Retired</td><td>Guizhou / Zunyi Prefecture</td><td>1981–1996</td><td><code>520330</code> Xishui County</td></tr>
    <tr><td><code>522200</code></td><td>Tongren Prefecture</td><td>Retired</td><td>Guizhou</td><td>1981–2010</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>522201</code></td><td>Tongren</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1987–2010</td><td><code>520602</code> Bijiang District; <code>520603</code> Wanshan District</td></tr>
    <tr><td><code>522221</code></td><td>Tongren County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1981–1986</td><td><code>522201</code> Tongren</td></tr>
    <tr><td><code>522222</code></td><td>Jiangkou County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1981–2010</td><td><code>520621</code> Jiangkou County</td></tr>
    <tr><td><code>522223</code></td><td>Yuping County</td><td>Renamed</td><td>Guizhou / Tongren Prefecture</td><td>1981–1982</td><td>code unchanged; now Yuping County</td></tr>
    <tr><td><code>522223</code></td><td>Yuping Dong Autonomous County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1983–2010</td><td><code>520622</code> Yuping Dong Autonomous County</td></tr>
    <tr><td><code>522224</code></td><td>Shiqian County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1981–2010</td><td><code>520623</code> Shiqian County</td></tr>
    <tr><td><code>522225</code></td><td>Sinan County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1981–2010</td><td><code>520624</code> Sinan County</td></tr>
    <tr><td><code>522226</code></td><td>Yinjiang County</td><td>Renamed</td><td>Guizhou / Tongren Prefecture</td><td>1981–1985</td><td>code unchanged; now Yinjiang County</td></tr>
    <tr><td><code>522226</code></td><td>Yinjiang Tujia Miao Autonomous County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1986–2010</td><td><code>520625</code> Yinjiang Tujia Miao Autonomous County</td></tr>
    <tr><td><code>522227</code></td><td>Dejiang County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1981–2010</td><td><code>520626</code> Dejiang County</td></tr>
    <tr><td><code>522228</code></td><td>Yanhe County</td><td>Renamed</td><td>Guizhou / Tongren Prefecture</td><td>1981–1985</td><td>code unchanged; now Yanhe County</td></tr>
    <tr><td><code>522228</code></td><td>Yanhe Tujia Autonomous County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1986–2010</td><td><code>520627</code> Yanhe Tujia Autonomous County</td></tr>
    <tr><td><code>522229</code></td><td>Songtao Miao Autonomous County</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1981–2010</td><td><code>520628</code> Songtao Miao Autonomous County</td></tr>
    <tr><td><code>522230</code></td><td>Wanshan Special District</td><td>Retired</td><td>Guizhou / Tongren Prefecture</td><td>1981–2010</td><td><code>520603</code> Wanshan District</td></tr>
    <tr><td><code>522321</code></td><td>Xingyi County</td><td>Retired</td><td>Guizhou / Qianxinan Bouyei Miao Autonomous Prefecture</td><td>1981–1986</td><td><code>522301</code> Xingyi</td></tr>
    <tr><td><code>522322</code></td><td>Xingren County</td><td>Retired</td><td>Guizhou / Qianxinan Bouyei Miao Autonomous Prefecture</td><td>1981–2017</td><td><code>522302</code> Xingren</td></tr>
    <tr><td><code>522400</code></td><td>Bijie Prefecture</td><td>Retired</td><td>Guizhou</td><td>1981–2010</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>522401</code></td><td>Bijie</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1993–2010</td><td><code>520502</code> Qixingguan District</td></tr>
    <tr><td><code>522421</code></td><td>Bijie County</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1981–1992</td><td><code>522401</code> Bijie</td></tr>
    <tr><td><code>522422</code></td><td>Dafang County</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1981–2010</td><td><code>520521</code> Dafang County</td></tr>
    <tr><td><code>522423</code></td><td>Qianxi County</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1981–2010</td><td><code>520522</code> Qianxi County</td></tr>
    <tr><td><code>522424</code></td><td>Jinsha County</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1981–2010</td><td><code>520523</code> Jinsha County</td></tr>
    <tr><td><code>522425</code></td><td>Zhijin County</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1981–2010</td><td><code>520524</code> Zhijin County</td></tr>
    <tr><td><code>522426</code></td><td>Nayong County</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1981–2010</td><td><code>520525</code> Nayong County</td></tr>
    <tr><td><code>522427</code></td><td>Weining Yi Hui Miao Autonomous County</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1981–2010</td><td><code>520526</code> Weining Yi Hui Miao Autonomous County</td></tr>
    <tr><td><code>522428</code></td><td>Hezhang County</td><td>Retired</td><td>Guizhou / Bijie Prefecture</td><td>1981–2010</td><td><code>520527</code> Hezhang County</td></tr>
    <tr><td><code>522500</code></td><td>Anshun Prefecture</td><td>Retired</td><td>Guizhou</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>522501</code></td><td>Anshun</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1999</td><td><code>520402</code> Xixiu District</td></tr>
    <tr><td><code>522502</code></td><td>Qingzhen</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1992–1994</td><td><code>520181</code> Qingzhen</td></tr>
    <tr><td><code>522521</code></td><td>Anshun County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1989</td><td><code>522501</code> Anshun</td></tr>
    <tr><td><code>522522</code></td><td>Kaiyang County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1994</td><td><code>520121</code> Kaiyang County</td></tr>
    <tr><td><code>522523</code></td><td>Xifeng County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1994</td><td><code>520122</code> Xifeng County</td></tr>
    <tr><td><code>522524</code></td><td>Xiuwen County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1994</td><td><code>520123</code> Xiuwen County</td></tr>
    <tr><td><code>522525</code></td><td>Qingzhen County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1991</td><td><code>522502</code> Qingzhen</td></tr>
    <tr><td><code>522526</code></td><td>Pingba County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1999</td><td><code>520421</code> Pingba County</td></tr>
    <tr><td><code>522527</code></td><td>Puding County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1999</td><td><code>520422</code> Puding County</td></tr>
    <tr><td><code>522528</code></td><td>Guanling Bouyei Miao Autonomous County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1999</td><td><code>520424</code> Guanling Bouyei Miao Autonomous County</td></tr>
    <tr><td><code>522529</code></td><td>Zhenning Bouyei Miao Autonomous County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1999</td><td><code>520423</code> Zhenning Bouyei Miao Autonomous County</td></tr>
    <tr><td><code>522530</code></td><td>Ziyun Miao Bouyei Autonomous County</td><td>Retired</td><td>Guizhou / Anshun Prefecture</td><td>1981–1999</td><td><code>520425</code> Ziyun Miao Bouyei Autonomous County</td></tr>
    <tr><td><code>522621</code></td><td>Kaili County</td><td>Retired</td><td>Guizhou / Qiandongnan Miao Dong Autonomous Prefecture</td><td>1981–1982</td><td><code>522601</code> Kaili</td></tr>
    <tr><td><code>522721</code></td><td>Douyun County</td><td>Retired</td><td>Guizhou / Qiannan Bouyei Miao Autonomous Prefecture</td><td>1981–1982</td><td><code>522701</code> Douyun</td></tr>
    <tr><td><code>522724</code></td><td>Fuquan County</td><td>Retired</td><td>Guizhou / Qiannan Bouyei Miao Autonomous Prefecture</td><td>1981–1995</td><td><code>522702</code> Fuquan</td></tr>
    <tr><td><code>530121</code></td><td>Chenggong County</td><td>Retired</td><td>Yunnan / Kunming</td><td>1981–2010</td><td><code>530114</code> Chenggong District</td></tr>
    <tr><td><code>530122</code></td><td>Jinning County</td><td>Retired</td><td>Yunnan / Kunming</td><td>1981–2015</td><td><code>530115</code> Jinning District</td></tr>
    <tr><td><code>530123</code></td><td>Anning County</td><td>Retired</td><td>Yunnan / Kunming</td><td>1981–1994</td><td><code>530181</code> Anning</td></tr>
    <tr><td><code>530126</code></td><td>Lunan Yi Autonomous County</td><td>Renamed</td><td>Yunnan / Kunming</td><td>1983–1997</td><td>code unchanged; now Shilin Yi Autonomous County</td></tr>
    <tr><td><code>530128</code></td><td>Luquan County</td><td>Renamed</td><td>Yunnan / Kunming</td><td>1983–1984</td><td>code unchanged; now Luquan Yi Miao Autonomous County</td></tr>
    <tr><td><code>530200</code></td><td>Dongchuan</td><td>Retired</td><td>Yunnan</td><td>1981–1997</td><td><code>530113</code> Dongchuan District</td></tr>
    <tr><td><code>530321</code></td><td>Malong County</td><td>Retired</td><td>Yunnan / Qujing</td><td>1997–2017</td><td><code>530304</code> Malong District</td></tr>
    <tr><td><code>530327</code></td><td>Xundian Hui Yi Autonomous County</td><td>Retired</td><td>Yunnan / Qujing</td><td>1997</td><td><code>530129</code> Xundian Hui Yi Autonomous County</td></tr>
    <tr><td><code>530328</code></td><td>Zhanyi County</td><td>Retired</td><td>Yunnan / Qujing</td><td>1997–2015</td><td><code>530303</code> Zhanyi District</td></tr>
    <tr><td><code>530421</code></td><td>Jiangchuan County</td><td>Retired</td><td>Yunnan / Yuxi</td><td>1997–2014</td><td><code>530403</code> Jiangchuan District</td></tr>
    <tr><td><code>530422</code></td><td>Chengjiang County</td><td>Retired</td><td>Yunnan / Yuxi</td><td>1997–2018</td><td><code>530481</code> Chengjiang</td></tr>
    <tr><td><code>530522</code></td><td>Tengchong County</td><td>Retired</td><td>Yunnan / Baoshan</td><td>2000–2014</td><td><code>530581</code> Tengchong</td></tr>
    <tr><td><code>530630</code></td><td>Shuifu County</td><td>Retired</td><td>Yunnan / Zhaotong</td><td>2001–2017</td><td><code>530681</code> Shuifu</td></tr>
    <tr><td><code>530800</code></td><td>Simao</td><td>Renamed</td><td>Yunnan</td><td>2003–2006</td><td>code unchanged; now Pu'er</td></tr>
    <tr><td><code>530802</code></td><td>Cuiyun District</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Simao District</td></tr>
    <tr><td><code>530821</code></td><td>Pu'er Hani Yi Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Ning'er Hani Yi Autonomous County</td></tr>
    <tr><td><code>530822</code></td><td>Mojiang Hani Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Mojiang Hani Autonomous County</td></tr>
    <tr><td><code>530823</code></td><td>Jingdong Yi Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Jingdong Yi Autonomous County</td></tr>
    <tr><td><code>530824</code></td><td>Jinggu Dai Yi Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Jinggu Dai Yi Autonomous County</td></tr>
    <tr><td><code>530825</code></td><td>Zhenyuan Yi Hani Lahu Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Zhenyuan Yi Hani Lahu Autonomous County</td></tr>
    <tr><td><code>530826</code></td><td>Jiangcheng Hani Yi Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Jiangcheng Hani Yi Autonomous County</td></tr>
    <tr><td><code>530827</code></td><td>Menglian Dai Lahu Wa Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Menglian Dai Lahu Wa Autonomous County</td></tr>
    <tr><td><code>530828</code></td><td>Lancang Lahu Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Lancang Lahu Autonomous County</td></tr>
    <tr><td><code>530829</code></td><td>Ximeng Wa Autonomous County</td><td>Renamed</td><td>Yunnan / Simao</td><td>2003–2006</td><td>code unchanged; now Ximeng Wa Autonomous County</td></tr>
    <tr><td><code>532100</code></td><td>Zhaotong Prefecture</td><td>Retired</td><td>Yunnan</td><td>1981–2000</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>532101</code></td><td>Zhaotong</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530602</code> Zhaoyang District</td></tr>
    <tr><td><code>532121</code></td><td>Zhaotong County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–1982</td><td><code>532101</code> Zhaotong</td></tr>
    <tr><td><code>532122</code></td><td>Ludian County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530621</code> Ludian County</td></tr>
    <tr><td><code>532123</code></td><td>Qiaojia County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530622</code> Qiaojia County</td></tr>
    <tr><td><code>532124</code></td><td>Yanjin County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530623</code> Yanjin County</td></tr>
    <tr><td><code>532125</code></td><td>Daguan County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530624</code> Daguan County</td></tr>
    <tr><td><code>532126</code></td><td>Yongshan County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530625</code> Yongshan County</td></tr>
    <tr><td><code>532127</code></td><td>Suijiang County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530626</code> Suijiang County</td></tr>
    <tr><td><code>532128</code></td><td>Zhenxiong County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530627</code> Zhenxiong County</td></tr>
    <tr><td><code>532129</code></td><td>Yiliang County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530628</code> Yiliang County</td></tr>
    <tr><td><code>532130</code></td><td>Weixin County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530629</code> Weixin County</td></tr>
    <tr><td><code>532131</code></td><td>Shuifu County</td><td>Retired</td><td>Yunnan / Zhaotong Prefecture</td><td>1981–2000</td><td><code>530630</code> Shuifu County</td></tr>
    <tr><td><code>532200</code></td><td>Qujing Prefecture</td><td>Retired</td><td>Yunnan</td><td>1981–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>532201</code></td><td>Qujing</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1983–1996</td><td><code>530302</code> Qilin District; <code>530328</code> Zhanyi County</td></tr>
    <tr><td><code>532202</code></td><td>Xuanwei</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1994–1996</td><td><code>530381</code> Xuanwei</td></tr>
    <tr><td><code>532221</code></td><td>Qujing County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1982</td><td><code>532201</code> Qujing</td></tr>
    <tr><td><code>532222</code></td><td>Zhanyi County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1982</td><td><code>532201</code> Qujing</td></tr>
    <tr><td><code>532223</code></td><td>Malong County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1996</td><td><code>530321</code> Malong County</td></tr>
    <tr><td><code>532224</code></td><td>Xuanwei County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1993</td><td><code>532202</code> Xuanwei</td></tr>
    <tr><td><code>532225</code></td><td>Fuyuan County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1996</td><td><code>530325</code> Fuyuan County</td></tr>
    <tr><td><code>532226</code></td><td>Luoping County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1996</td><td><code>530324</code> Luoping County</td></tr>
    <tr><td><code>532227</code></td><td>Shizong County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1996</td><td><code>530323</code> Shizong County</td></tr>
    <tr><td><code>532228</code></td><td>Luliang County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1996</td><td><code>530322</code> Luliang County</td></tr>
    <tr><td><code>532229</code></td><td>Yiliang County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1982</td><td><code>530125</code> Yiliang County</td></tr>
    <tr><td><code>532230</code></td><td>Lunan Yi Autonomous County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1982</td><td><code>530126</code> Shilin Yi Autonomous County</td></tr>
    <tr><td><code>532231</code></td><td>Xundian Hui Yi Autonomous County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1996</td><td><code>530200</code> Dongchuan; <code>530327</code> Xundian Hui Yi Autonomous County</td></tr>
    <tr><td><code>532232</code></td><td>Songming County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1982</td><td><code>530127</code> Songming County</td></tr>
    <tr><td><code>532233</code></td><td>Huize County</td><td>Retired</td><td>Yunnan / Qujing Prefecture</td><td>1981–1996</td><td><code>530326</code> Huize County</td></tr>
    <tr><td><code>532321</code></td><td>Chuxiong County</td><td>Retired</td><td>Yunnan / Chuxiong Yi Autonomous Prefecture</td><td>1981–1982</td><td><code>532301</code> Chuxiong</td></tr>
    <tr><td><code>532330</code></td><td>Luquan County</td><td>Retired</td><td>Yunnan / Chuxiong Yi Autonomous Prefecture</td><td>1981–1982</td><td><code>530128</code> Luquan Yi Miao Autonomous County</td></tr>
    <tr><td><code>532331</code></td><td>Lufeng County</td><td>Retired</td><td>Yunnan / Chuxiong Yi Autonomous Prefecture</td><td>1981–2020</td><td><code>532302</code> Lufeng</td></tr>
    <tr><td><code>532400</code></td><td>Yuxi Prefecture</td><td>Retired</td><td>Yunnan</td><td>1981–1996</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>532401</code></td><td>Yuxi</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1983–1996</td><td><code>530402</code> Hongta District</td></tr>
    <tr><td><code>532421</code></td><td>Yuxi County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1982</td><td><code>532401</code> Yuxi</td></tr>
    <tr><td><code>532422</code></td><td>Jiangchuan County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1996</td><td><code>530421</code> Jiangchuan County</td></tr>
    <tr><td><code>532423</code></td><td>Chengjiang County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1996</td><td><code>530422</code> Chengjiang County</td></tr>
    <tr><td><code>532424</code></td><td>Tonghai County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1996</td><td><code>530423</code> Tonghai County</td></tr>
    <tr><td><code>532425</code></td><td>Huaning County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1996</td><td><code>530424</code> Huaning County</td></tr>
    <tr><td><code>532426</code></td><td>Yimen County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1996</td><td><code>530425</code> Yimen County</td></tr>
    <tr><td><code>532427</code></td><td>Eshan Yi Autonomous County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1996</td><td><code>530426</code> Eshan Yi Autonomous County</td></tr>
    <tr><td><code>532428</code></td><td>Xinping Yi Dai Autonomous County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1996</td><td><code>530427</code> Xinping Yi Dai Autonomous County</td></tr>
    <tr><td><code>532429</code></td><td>Yuanjiang Hani Yi Dai Autonomous County</td><td>Retired</td><td>Yunnan / Yuxi Prefecture</td><td>1981–1996</td><td><code>530428</code> Yuanjiang Hani Yi Dai Autonomous County</td></tr>
    <tr><td><code>532522</code></td><td>Mengzi County</td><td>Retired</td><td>Yunnan / Honghe Hani Yi Autonomous Prefecture</td><td>1981–2009</td><td><code>532503</code> Mengzi</td></tr>
    <tr><td><code>532526</code></td><td>Mile County</td><td>Retired</td><td>Yunnan / Honghe Hani Yi Autonomous Prefecture</td><td>1981–2012</td><td><code>532504</code> Mile</td></tr>
    <tr><td><code>532530</code></td><td>Jinping County</td><td>Renamed</td><td>Yunnan / Honghe Hani Yi Autonomous Prefecture</td><td>1981–1984</td><td>code unchanged; now Jinping Miao Yao Dai Autonomous County</td></tr>
    <tr><td><code>532621</code></td><td>Wenshan County</td><td>Retired</td><td>Yunnan / Wenshan Zhuang Miao Autonomous Prefecture</td><td>1981–2009</td><td><code>532601</code> Wenshan</td></tr>
    <tr><td><code>532700</code></td><td>Simao Prefecture</td><td>Retired</td><td>Yunnan</td><td>1981–2002</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>532701</code></td><td>Simao</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1993–2002</td><td><code>530802</code> Simao District</td></tr>
    <tr><td><code>532721</code></td><td>Simao County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1981–1992</td><td><code>532701</code> Simao</td></tr>
    <tr><td><code>532722</code></td><td>Pu'er County</td><td>Renamed</td><td>Yunnan / Simao Prefecture</td><td>1981–1984</td><td>code unchanged; now Pu'er County</td></tr>
    <tr><td><code>532722</code></td><td>Pu'er Hani Yi Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1985–2002</td><td><code>530821</code> Ning'er Hani Yi Autonomous County</td></tr>
    <tr><td><code>532723</code></td><td>Mojiang Hani Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1981–2002</td><td><code>530822</code> Mojiang Hani Autonomous County</td></tr>
    <tr><td><code>532724</code></td><td>Jingdong County</td><td>Renamed</td><td>Yunnan / Simao Prefecture</td><td>1981–1984</td><td>code unchanged; now Jingdong County</td></tr>
    <tr><td><code>532724</code></td><td>Jingdong Yi Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1985–2002</td><td><code>530823</code> Jingdong Yi Autonomous County</td></tr>
    <tr><td><code>532725</code></td><td>Jinggu County</td><td>Renamed</td><td>Yunnan / Simao Prefecture</td><td>1981–1984</td><td>code unchanged; now Jinggu County</td></tr>
    <tr><td><code>532725</code></td><td>Jinggu Dai Yi Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1985–2002</td><td><code>530824</code> Jinggu Dai Yi Autonomous County</td></tr>
    <tr><td><code>532726</code></td><td>Zhenyuan County</td><td>Renamed</td><td>Yunnan / Simao Prefecture</td><td>1981–1989</td><td>code unchanged; now Zhenyuan County</td></tr>
    <tr><td><code>532726</code></td><td>Zhenyuan Yi Hani Lahu Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1990–2002</td><td><code>530825</code> Zhenyuan Yi Hani Lahu Autonomous County</td></tr>
    <tr><td><code>532727</code></td><td>Jiangcheng Hani Yi Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1981–2002</td><td><code>530826</code> Jiangcheng Hani Yi Autonomous County</td></tr>
    <tr><td><code>532728</code></td><td>Menglian Dai Lahu Wa Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1981–2002</td><td><code>530827</code> Menglian Dai Lahu Wa Autonomous County</td></tr>
    <tr><td><code>532729</code></td><td>Lancang Lahu Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1981–2002</td><td><code>530828</code> Lancang Lahu Autonomous County</td></tr>
    <tr><td><code>532730</code></td><td>Ximeng Wa Autonomous County</td><td>Retired</td><td>Yunnan / Simao Prefecture</td><td>1981–2002</td><td><code>530829</code> Ximeng Wa Autonomous County</td></tr>
    <tr><td><code>532821</code></td><td>Jinghong County</td><td>Retired</td><td>Yunnan / Xishuangbanna Dai Autonomous Prefecture</td><td>1981–1992</td><td><code>532801</code> Jinghong</td></tr>
    <tr><td><code>532901</code></td><td>Xiaguan</td><td>Renamed</td><td>Yunnan / Dali Bai Autonomous Prefecture</td><td>1981–1982</td><td>code unchanged; now Dali</td></tr>
    <tr><td><code>532921</code></td><td>Dali County</td><td>Retired</td><td>Yunnan / Dali Bai Autonomous Prefecture</td><td>1981–1982</td><td><code>532901</code> Dali</td></tr>
    <tr><td><code>532922</code></td><td>Yangbi County</td><td>Renamed</td><td>Yunnan / Dali Bai Autonomous Prefecture</td><td>1981–1984</td><td>code unchanged; now Yangbi Yi Autonomous County</td></tr>
    <tr><td><code>533000</code></td><td>Baoshan Prefecture</td><td>Retired</td><td>Yunnan</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>533001</code></td><td>Baoshan</td><td>Retired</td><td>Yunnan / Baoshan Prefecture</td><td>1983–1999</td><td><code>530502</code> Longyang District</td></tr>
    <tr><td><code>533021</code></td><td>Baoshan County</td><td>Retired</td><td>Yunnan / Baoshan Prefecture</td><td>1981–1982</td><td><code>533001</code> Baoshan</td></tr>
    <tr><td><code>533022</code></td><td>Shidian County</td><td>Retired</td><td>Yunnan / Baoshan Prefecture</td><td>1981–1999</td><td><code>530521</code> Shidian County</td></tr>
    <tr><td><code>533023</code></td><td>Tengchong County</td><td>Retired</td><td>Yunnan / Baoshan Prefecture</td><td>1981–1999</td><td><code>530522</code> Tengchong County</td></tr>
    <tr><td><code>533024</code></td><td>Longling County</td><td>Retired</td><td>Yunnan / Baoshan Prefecture</td><td>1981–1999</td><td><code>530523</code> Longling County</td></tr>
    <tr><td><code>533025</code></td><td>Changning County</td><td>Retired</td><td>Yunnan / Baoshan Prefecture</td><td>1981–1999</td><td><code>530524</code> Changning County</td></tr>
    <tr><td><code>533101</code></td><td>Wanting</td><td>Retired</td><td>Yunnan / Dehong Dai Jingpo Autonomous Prefecture</td><td>1985–1998</td><td><code>533102</code> Ruili</td></tr>
    <tr><td><code>533103</code></td><td>Luxi</td><td>Renamed</td><td>Yunnan / Dehong Dai Jingpo Autonomous Prefecture</td><td>1996–2009</td><td>code unchanged; now Mang</td></tr>
    <tr><td><code>533121</code></td><td>Luxi County</td><td>Retired</td><td>Yunnan / Dehong Dai Jingpo Autonomous Prefecture</td><td>1981–1995</td><td><code>533103</code> Mang</td></tr>
    <tr><td><code>533125</code></td><td>Ruili County</td><td>Retired</td><td>Yunnan / Dehong Dai Jingpo Autonomous Prefecture</td><td>1981–1991</td><td><code>533102</code> Ruili</td></tr>
    <tr><td><code>533126</code></td><td>Wantingzhen</td><td>Retired</td><td>Yunnan / Dehong Dai Jingpo Autonomous Prefecture</td><td>1981–1984</td><td><code>533101</code> Wanting</td></tr>
    <tr><td><code>533200</code></td><td>Lijiang Prefecture</td><td>Retired</td><td>Yunnan</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>533221</code></td><td>Lijiang Naxi Autonomous County</td><td>Retired</td><td>Yunnan / Lijiang Prefecture</td><td>1981–2001</td><td><code>530702</code> Gucheng District; <code>530721</code> Yulong Naxi Autonomous County</td></tr>
    <tr><td><code>533222</code></td><td>Yongsheng County</td><td>Retired</td><td>Yunnan / Lijiang Prefecture</td><td>1981–2001</td><td><code>530722</code> Yongsheng County</td></tr>
    <tr><td><code>533223</code></td><td>Huaping County</td><td>Retired</td><td>Yunnan / Lijiang Prefecture</td><td>1981–2001</td><td><code>530723</code> Huaping County</td></tr>
    <tr><td><code>533224</code></td><td>Ninglang Yi Autonomous County</td><td>Retired</td><td>Yunnan / Lijiang Prefecture</td><td>1981–2001</td><td><code>530724</code> Ninglang Yi Autonomous County</td></tr>
    <tr><td><code>533321</code></td><td>Lushui County</td><td>Retired</td><td>Yunnan / Nujiang Lisu Autonomous Prefecture</td><td>1981–2015</td><td><code>533301</code> Lushui</td></tr>
    <tr><td><code>533322</code></td><td>Bijiang County</td><td>Retired</td><td>Yunnan / Nujiang Lisu Autonomous Prefecture</td><td>1981–1985</td><td><code>533321</code> Lushui County; <code>533323</code> Fugong County</td></tr>
    <tr><td><code>533325</code></td><td>Lanping County</td><td>Renamed</td><td>Yunnan / Nujiang Lisu Autonomous Prefecture</td><td>1981–1986</td><td>code unchanged; now Lanping Bai Pumi Autonomous County</td></tr>
    <tr><td><code>533421</code></td><td>Zhongdian County</td><td>Renamed</td><td>Yunnan / Diqing Tibetan Autonomous Prefecture</td><td>1981–2000</td><td>code unchanged; now Zhongdian County</td></tr>
    <tr><td><code>533421</code></td><td>Xianggelila County</td><td>Retired</td><td>Yunnan / Diqing Tibetan Autonomous Prefecture</td><td>2001–2013</td><td><code>533401</code> Xianggelila</td></tr>
    <tr><td><code>533423</code></td><td>Weixi County</td><td>Renamed</td><td>Yunnan / Diqing Tibetan Autonomous Prefecture</td><td>1981–1984</td><td>code unchanged; now Weixi Lisu Autonomous County</td></tr>
    <tr><td><code>533500</code></td><td>Lincang Prefecture</td><td>Retired</td><td>Yunnan</td><td>1981–2002</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>533521</code></td><td>Lincang County</td><td>Retired</td><td>Yunnan / Lincang Prefecture</td><td>1981–2002</td><td><code>530902</code> Linxiang District</td></tr>
    <tr><td><code>533522</code></td><td>Fengqing County</td><td>Retired</td><td>Yunnan / Lincang Prefecture</td><td>1981–2002</td><td><code>530921</code> Fengqing County</td></tr>
    <tr><td><code>533523</code></td><td>Yun County</td><td>Retired</td><td>Yunnan / Lincang Prefecture</td><td>1981–2002</td><td><code>530922</code> Yun County</td></tr>
    <tr><td><code>533524</code></td><td>Yongde County</td><td>Retired</td><td>Yunnan / Lincang Prefecture</td><td>1981–2002</td><td><code>530923</code> Yongde County</td></tr>
    <tr><td><code>533525</code></td><td>Zhenkang County</td><td>Retired</td><td>Yunnan / Lincang Prefecture</td><td>1981–2002</td><td><code>530924</code> Zhenkang County</td></tr>
    <tr><td><code>533526</code></td><td>Shuangjiang County</td><td>Renamed</td><td>Yunnan / Lincang Prefecture</td><td>1981–1984</td><td>code unchanged; now Shuangjiang County</td></tr>
    <tr><td><code>533526</code></td><td>Shuangjiang Lahu Wa Blang Dai Autonomous County</td><td>Retired</td><td>Yunnan / Lincang Prefecture</td><td>1985–2002</td><td><code>530925</code> Shuangjiang Lahu Wa Blang Dai Autonomous County</td></tr>
    <tr><td><code>533527</code></td><td>Gengma Dai Wa Autonomous County</td><td>Retired</td><td>Yunnan / Lincang Prefecture</td><td>1981–2002</td><td><code>530926</code> Gengma Dai Wa Autonomous County</td></tr>
    <tr><td><code>533528</code></td><td>Cangyuan Wa Autonomous County</td><td>Retired</td><td>Yunnan / Lincang Prefecture</td><td>1981–2002</td><td><code>530927</code> Cangyuan Wa Autonomous County</td></tr>
    <tr><td><code>540125</code></td><td>Duilongdeqing County</td><td>Retired</td><td>Tibet / Lhasa</td><td>1981–2014</td><td><code>540103</code> Duilongdeqing District</td></tr>
    <tr><td><code>540126</code></td><td>Dazi County</td><td>Retired</td><td>Tibet / Lhasa</td><td>1981–2016</td><td><code>540104</code> Dazi District</td></tr>
    <tr><td><code>540128</code></td><td>Gongbujiangda County</td><td>Retired</td><td>Tibet / Lhasa</td><td>1981–1982</td><td><code>542622</code> Gongbujiangda County</td></tr>
    <tr><td><code>540129</code></td><td>Linzhi County</td><td>Retired</td><td>Tibet / Lhasa</td><td>1981–1982</td><td><code>542621</code> Linzhi County</td></tr>
    <tr><td><code>540130</code></td><td>Milin County</td><td>Retired</td><td>Tibet / Lhasa</td><td>1981–1982</td><td><code>542623</code> Milin County</td></tr>
    <tr><td><code>540131</code></td><td>Motuo County</td><td>Retired</td><td>Tibet / Lhasa</td><td>1981–1982</td><td><code>542624</code> Motuo County</td></tr>
    <tr><td><code>540422</code></td><td>Milin County</td><td>Retired</td><td>Tibet / Linzhi</td><td>2015–2022</td><td><code>540481</code> Milin</td></tr>
    <tr><td><code>540530</code></td><td>Cuona County</td><td>Retired</td><td>Tibet / Shannan</td><td>2016–2022</td><td><code>540581</code> Cuona</td></tr>
    <tr><td><code>542100</code></td><td>Changdou Prefecture</td><td>Retired</td><td>Tibet</td><td>1981–2013</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>542121</code></td><td>Changdou County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>542136</code> Tuoba County; <code>542137</code> Shengda County; <code>540302</code> Karuo District</td></tr>
    <tr><td><code>542122</code></td><td>Jiangda County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>542136</code> Tuoba County; <code>542137</code> Shengda County; <code>540321</code> Jiangda County</td></tr>
    <tr><td><code>542123</code></td><td>Gongjue County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>540322</code> Gongjue County</td></tr>
    <tr><td><code>542124</code></td><td>Leiwuqi County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>540323</code> Leiwuqi County</td></tr>
    <tr><td><code>542125</code></td><td>Dingqing County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>540324</code> Dingqing County</td></tr>
    <tr><td><code>542126</code></td><td>Chaya County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>542136</code> Tuoba County; <code>540325</code> Chaya County</td></tr>
    <tr><td><code>542127</code></td><td>Basu County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>542625</code> Bomi County; <code>540326</code> Basu County</td></tr>
    <tr><td><code>542128</code></td><td>Zuogong County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>542135</code> Bitu County; <code>540327</code> Zuogong County</td></tr>
    <tr><td><code>542129</code></td><td>Mangkang County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>542134</code> Yanjing County; <code>540328</code> Mangkang County</td></tr>
    <tr><td><code>542130</code></td><td>Bomi County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–1982</td><td><code>542625</code> Bomi County</td></tr>
    <tr><td><code>542131</code></td><td>Chayu County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–1982</td><td><code>542135</code> Bitu County; <code>542626</code> Chayu County</td></tr>
    <tr><td><code>542132</code></td><td>Luolong County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>540329</code> Luolong County</td></tr>
    <tr><td><code>542133</code></td><td>Bianba County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1981–2013</td><td><code>540330</code> Bianba County</td></tr>
    <tr><td><code>542134</code></td><td>Yanjing County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1983–1998</td><td><code>542129</code> Mangkang County</td></tr>
    <tr><td><code>542135</code></td><td>Bitu County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1983–1998</td><td><code>542128</code> Zuogong County; <code>542626</code> Chayu County</td></tr>
    <tr><td><code>542136</code></td><td>Tuoba County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1983–1998</td><td><code>542121</code> Changdou County; <code>542122</code> Jiangda County; <code>542126</code> Chaya County</td></tr>
    <tr><td><code>542137</code></td><td>Shengda County</td><td>Retired</td><td>Tibet / Changdou Prefecture</td><td>1983–1998</td><td><code>542121</code> Changdou County; <code>542122</code> Jiangda County</td></tr>
    <tr><td><code>542200</code></td><td>Shannan Prefecture</td><td>Retired</td><td>Tibet</td><td>1981–2015</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>542221</code></td><td>Naidong County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540502</code> Naidong District</td></tr>
    <tr><td><code>542222</code></td><td>Zhanang County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540521</code> Zhanang County</td></tr>
    <tr><td><code>542223</code></td><td>Gongga County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540522</code> Gongga County</td></tr>
    <tr><td><code>542224</code></td><td>Sangri County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540523</code> Sangri County</td></tr>
    <tr><td><code>542225</code></td><td>Qiongjie County</td><td>Renamed</td><td>Tibet / Shannan Prefecture</td><td>1981–1985</td><td>code unchanged; now Qiongjie County</td></tr>
    <tr><td><code>542225</code></td><td>Qiongjie County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1986–2015</td><td><code>540524</code> Qiongjie County</td></tr>
    <tr><td><code>542226</code></td><td>Qusong County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540525</code> Qusong County</td></tr>
    <tr><td><code>542227</code></td><td>Cuomei County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540526</code> Cuomei County</td></tr>
    <tr><td><code>542228</code></td><td>Luozha County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540527</code> Luozha County</td></tr>
    <tr><td><code>542229</code></td><td>Jiacha County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540528</code> Jiacha County</td></tr>
    <tr><td><code>542230</code></td><td>Lang County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–1982</td><td><code>542627</code> Lang County</td></tr>
    <tr><td><code>542231</code></td><td>Longzi County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540529</code> Longzi County</td></tr>
    <tr><td><code>542232</code></td><td>Cuona County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1981–2015</td><td><code>540530</code> Cuona County</td></tr>
    <tr><td><code>542233</code></td><td>Langqiazi County</td><td>Renamed</td><td>Tibet / Shannan Prefecture</td><td>1981–1982</td><td>code unchanged; now Langqiazi County</td></tr>
    <tr><td><code>542233</code></td><td>Langqiazi County</td><td>Retired</td><td>Tibet / Shannan Prefecture</td><td>1986–2015</td><td><code>540531</code> Langqiazi County</td></tr>
    <tr><td><code>542300</code></td><td>Rikaze Prefecture</td><td>Retired</td><td>Tibet</td><td>1981–2013</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>542301</code></td><td>Rikaze</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1986–2013</td><td><code>540202</code> Sangzhuzi District</td></tr>
    <tr><td><code>542321</code></td><td>Rikaze County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–1985</td><td><code>542301</code> Rikaze</td></tr>
    <tr><td><code>542322</code></td><td>Nanmulin County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540221</code> Nanmulin County</td></tr>
    <tr><td><code>542323</code></td><td>Jiangzi County</td><td>Renamed</td><td>Tibet / Rikaze Prefecture</td><td>1981–1982</td><td>code unchanged; now Jiangzi County</td></tr>
    <tr><td><code>542323</code></td><td>Jiangzi County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1986–2013</td><td><code>540222</code> Jiangzi County</td></tr>
    <tr><td><code>542324</code></td><td>Dingri County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540223</code> Dingri County</td></tr>
    <tr><td><code>542325</code></td><td>Sajia County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540224</code> Sajia County</td></tr>
    <tr><td><code>542326</code></td><td>Lazi County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540225</code> Lazi County</td></tr>
    <tr><td><code>542327</code></td><td>Angren County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540226</code> Angren County</td></tr>
    <tr><td><code>542328</code></td><td>Xietongmen County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540227</code> Xietongmen County</td></tr>
    <tr><td><code>542329</code></td><td>Bailang County</td><td>Renamed</td><td>Tibet / Rikaze Prefecture</td><td>1981–1982</td><td>code unchanged; now Bailang County</td></tr>
    <tr><td><code>542329</code></td><td>Bailang County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1986–2013</td><td><code>540228</code> Bailang County</td></tr>
    <tr><td><code>542330</code></td><td>Renbu County</td><td>Renamed</td><td>Tibet / Rikaze Prefecture</td><td>1981–1982</td><td>code unchanged; now Renbu County</td></tr>
    <tr><td><code>542330</code></td><td>Renbu County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1986–2013</td><td><code>540229</code> Renbu County</td></tr>
    <tr><td><code>542331</code></td><td>Kangma County</td><td>Renamed</td><td>Tibet / Rikaze Prefecture</td><td>1981–1982</td><td>code unchanged; now Kangma County</td></tr>
    <tr><td><code>542331</code></td><td>Kangma County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1986–2013</td><td><code>540230</code> Kangma County</td></tr>
    <tr><td><code>542332</code></td><td>Dingjie County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540231</code> Dingjie County</td></tr>
    <tr><td><code>542333</code></td><td>Zhongba County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>542528</code> Longge'er County; <code>540232</code> Zhongba County</td></tr>
    <tr><td><code>542334</code></td><td>Yadong County</td><td>Renamed</td><td>Tibet / Rikaze Prefecture</td><td>1981–1982</td><td>code unchanged; now Yadong County</td></tr>
    <tr><td><code>542334</code></td><td>Yadong County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1986–2013</td><td><code>540233</code> Yadong County</td></tr>
    <tr><td><code>542335</code></td><td>Jilong County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>542336</code> Nielamu County; <code>540234</code> Jilong County</td></tr>
    <tr><td><code>542336</code></td><td>Nielamu County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540235</code> Nielamu County</td></tr>
    <tr><td><code>542337</code></td><td>Saga County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1981–2013</td><td><code>540236</code> Saga County</td></tr>
    <tr><td><code>542338</code></td><td>Gangba County</td><td>Renamed</td><td>Tibet / Rikaze Prefecture</td><td>1981–1982</td><td>code unchanged; now Gangba County</td></tr>
    <tr><td><code>542338</code></td><td>Gangba County</td><td>Retired</td><td>Tibet / Rikaze Prefecture</td><td>1986–2013</td><td><code>540237</code> Gangba County</td></tr>
    <tr><td><code>542400</code></td><td>Naqu Prefecture</td><td>Retired</td><td>Tibet</td><td>1981–2016</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>542421</code></td><td>Naqu County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>540602</code> Seni District</td></tr>
    <tr><td><code>542422</code></td><td>Jiali County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>540621</code> Jiali County</td></tr>
    <tr><td><code>542423</code></td><td>Biru County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>540622</code> Biru County</td></tr>
    <tr><td><code>542424</code></td><td>Nierong County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>540623</code> Nierong County</td></tr>
    <tr><td><code>542425</code></td><td>Anduo County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>540624</code> Anduo County</td></tr>
    <tr><td><code>542426</code></td><td>Shenzha County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>542430</code> Nima County; <code>540625</code> Shenzha County</td></tr>
    <tr><td><code>542427</code></td><td>Suo County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>540626</code> Suo County</td></tr>
    <tr><td><code>542428</code></td><td>Bange County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>542430</code> Nima County; <code>542426</code> Shenzha County; <code>540627</code> Bange County</td></tr>
    <tr><td><code>542429</code></td><td>Baqing County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1981–2016</td><td><code>540628</code> Baqing County</td></tr>
    <tr><td><code>542430</code></td><td>Nima County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>1983–2016</td><td><code>542431</code> Shuanghu County; <code>540629</code> Nima County</td></tr>
    <tr><td><code>542431</code></td><td>Shuanghu County</td><td>Retired</td><td>Tibet / Naqu Prefecture</td><td>2012–2016</td><td><code>540630</code> Shuanghu County</td></tr>
    <tr><td><code>542528</code></td><td>Longge'er County</td><td>Retired</td><td>Tibet / Ali Prefecture</td><td>1983–1998</td><td><code>542333</code> Zhongba County</td></tr>
    <tr><td><code>542600</code></td><td>Linzhi Prefecture</td><td>Retired</td><td>Tibet</td><td>1983–2014</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>542621</code></td><td>Linzhi County</td><td>Retired</td><td>Tibet / Linzhi Prefecture</td><td>1983–2014</td><td><code>540402</code> Bayi District</td></tr>
    <tr><td><code>542622</code></td><td>Gongbujiangda County</td><td>Retired</td><td>Tibet / Linzhi Prefecture</td><td>1983–2014</td><td><code>540421</code> Gongbujiangda County</td></tr>
    <tr><td><code>542623</code></td><td>Milin County</td><td>Retired</td><td>Tibet / Linzhi Prefecture</td><td>1983–2014</td><td><code>540422</code> Milin County</td></tr>
    <tr><td><code>542624</code></td><td>Motuo County</td><td>Retired</td><td>Tibet / Linzhi Prefecture</td><td>1983–2014</td><td><code>540423</code> Motuo County</td></tr>
    <tr><td><code>542625</code></td><td>Bomi County</td><td>Retired</td><td>Tibet / Linzhi Prefecture</td><td>1983–2014</td><td><code>540424</code> Bomi County</td></tr>
    <tr><td><code>542626</code></td><td>Chayu County</td><td>Retired</td><td>Tibet / Linzhi Prefecture</td><td>1983–2014</td><td><code>540425</code> Chayu County</td></tr>
    <tr><td><code>542627</code></td><td>Lang County</td><td>Retired</td><td>Tibet / Linzhi Prefecture</td><td>1983–2014</td><td><code>540426</code> Lang County</td></tr>
    <tr><td><code>542700</code></td><td>Jiangzi Prefecture</td><td>Retired</td><td>Tibet</td><td>1983–1985</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>542721</code></td><td>Jiangzi County</td><td>Retired</td><td>Tibet / Jiangzi Prefecture</td><td>1983–1985</td><td><code>542323</code> Jiangzi County</td></tr>
    <tr><td><code>542722</code></td><td>Langqiazi County</td><td>Retired</td><td>Tibet / Jiangzi Prefecture</td><td>1983–1985</td><td><code>542233</code> Langqiazi County</td></tr>
    <tr><td><code>542723</code></td><td>Bailang County</td><td>Retired</td><td>Tibet / Jiangzi Prefecture</td><td>1983–1985</td><td><code>542329</code> Bailang County</td></tr>
    <tr><td><code>542724</code></td><td>Renbu County</td><td>Retired</td><td>Tibet / Jiangzi Prefecture</td><td>1983–1985</td><td><code>542330</code> Renbu County</td></tr>
    <tr><td><code>542725</code></td><td>Kangma County</td><td>Retired</td><td>Tibet / Jiangzi Prefecture</td><td>1983–1985</td><td><code>542331</code> Kangma County</td></tr>
    <tr><td><code>542726</code></td><td>Yadong County</td><td>Retired</td><td>Tibet / Jiangzi Prefecture</td><td>1983–1985</td><td><code>542334</code> Yadong County</td></tr>
    <tr><td><code>542727</code></td><td>Gangba County</td><td>Retired</td><td>Tibet / Jiangzi Prefecture</td><td>1983–1985</td><td><code>542338</code> Gangba County</td></tr>
    <tr><td><code>610121</code></td><td>Chang'an County</td><td>Retired</td><td>Shaanxi / Xi'an</td><td>1981–2001</td><td><code>610116</code> Chang'an District</td></tr>
    <tr><td><code>610123</code></td><td>Lintong County</td><td>Retired</td><td>Shaanxi / Xi'an</td><td>1983–1996</td><td><code>610115</code> Lintong District</td></tr>
    <tr><td><code>610125</code></td><td>Hu County</td><td>Retired</td><td>Shaanxi / Xi'an</td><td>1983–2015</td><td><code>610118</code> Huyi District</td></tr>
    <tr><td><code>610126</code></td><td>Gaoling County</td><td>Retired</td><td>Shaanxi / Xi'an</td><td>1983–2013</td><td><code>610117</code> Gaoling District</td></tr>
    <tr><td><code>610202</code></td><td>Chengqu District</td><td>Renamed</td><td>Shaanxi / Tongchuan</td><td>1983–1999</td><td>code unchanged; now Wangyi District</td></tr>
    <tr><td><code>610203</code></td><td>Jiaoqu District</td><td>Renamed</td><td>Shaanxi / Tongchuan</td><td>1983–1999</td><td>code unchanged; now Yintai District</td></tr>
    <tr><td><code>610221</code></td><td>Yao County</td><td>Retired</td><td>Shaanxi / Tongchuan</td><td>1981–2001</td><td><code>610204</code> Yaozhou District</td></tr>
    <tr><td><code>610321</code></td><td>Baoji County</td><td>Retired</td><td>Shaanxi / Baoji</td><td>1981–2002</td><td><code>610302</code> Weibin District; <code>610303</code> Jintai District; <code>610304</code> Chencang District</td></tr>
    <tr><td><code>610322</code></td><td>Fengxiang County</td><td>Retired</td><td>Shaanxi / Baoji</td><td>1981–2020</td><td><code>610305</code> Fengxiang District</td></tr>
    <tr><td><code>610325</code></td><td>Wugong County</td><td>Retired</td><td>Shaanxi / Baoji</td><td>1981–1982</td><td><code>610300</code> Baoji; <code>610431</code> Wugong County</td></tr>
    <tr><td><code>610421</code></td><td>Xingping County</td><td>Retired</td><td>Shaanxi / Xianyang</td><td>1983–1992</td><td><code>610481</code> Xingping</td></tr>
    <tr><td><code>610427</code></td><td>Bin County</td><td>Retired</td><td>Shaanxi / Xianyang</td><td>1983–2017</td><td><code>610482</code> Binzhou</td></tr>
    <tr><td><code>610521</code></td><td>Hua County</td><td>Retired</td><td>Shaanxi / Weinan</td><td>1994–2014</td><td><code>610503</code> Huazhou District</td></tr>
    <tr><td><code>610623</code></td><td>Zizhang County</td><td>Retired</td><td>Shaanxi / Yan'an</td><td>1996–2018</td><td><code>610681</code> Zizhang</td></tr>
    <tr><td><code>610624</code></td><td>Ansai County</td><td>Retired</td><td>Shaanxi / Yan'an</td><td>1996–2015</td><td><code>610603</code> Ansai District</td></tr>
    <tr><td><code>610626</code></td><td>Wuqi County</td><td>Renamed</td><td>Shaanxi / Yan'an</td><td>1996–2004</td><td>code unchanged; now Wuqi County</td></tr>
    <tr><td><code>610721</code></td><td>Nanzheng County</td><td>Retired</td><td>Shaanxi / Hanzhong</td><td>1996–2016</td><td><code>610703</code> Nanzheng District</td></tr>
    <tr><td><code>610821</code></td><td>Shenmu County</td><td>Retired</td><td>Shaanxi / Yulin</td><td>1999–2016</td><td><code>610881</code> Shenmu</td></tr>
    <tr><td><code>610823</code></td><td>Hengshan County</td><td>Retired</td><td>Shaanxi / Yulin</td><td>1999–2014</td><td><code>610803</code> Hengshan District</td></tr>
    <tr><td><code>610928</code></td><td>Xunyang County</td><td>Retired</td><td>Shaanxi / Ankang</td><td>2000–2020</td><td><code>610981</code> Xunyang</td></tr>
    <tr><td><code>612100</code></td><td>Weinan Prefecture</td><td>Retired</td><td>Shaanxi</td><td>1981–1993</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>612101</code></td><td>Weinan</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1983–1993</td><td><code>610502</code> Linwei District</td></tr>
    <tr><td><code>612102</code></td><td>Hancheng</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1983–1993</td><td><code>610581</code> Hancheng</td></tr>
    <tr><td><code>612103</code></td><td>Huayin</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1990–1993</td><td><code>610582</code> Huayin</td></tr>
    <tr><td><code>612121</code></td><td>Lantian County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1982</td><td><code>610122</code> Lantian County</td></tr>
    <tr><td><code>612122</code></td><td>Lintong County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1982</td><td><code>610123</code> Lintong County</td></tr>
    <tr><td><code>612123</code></td><td>Weinan County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1982</td><td><code>612101</code> Weinan</td></tr>
    <tr><td><code>612124</code></td><td>Hua County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1993</td><td><code>610521</code> Hua County</td></tr>
    <tr><td><code>612125</code></td><td>Huayin County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1989</td><td><code>612103</code> Huayin</td></tr>
    <tr><td><code>612126</code></td><td>Tongguan County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1993</td><td><code>610522</code> Tongguan County</td></tr>
    <tr><td><code>612127</code></td><td>Dali County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1993</td><td><code>610523</code> Dali County</td></tr>
    <tr><td><code>612128</code></td><td>Pucheng County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1993</td><td><code>610526</code> Pucheng County</td></tr>
    <tr><td><code>612129</code></td><td>Chengcheng County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1993</td><td><code>610525</code> Chengcheng County</td></tr>
    <tr><td><code>612130</code></td><td>Baishui County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1993</td><td><code>610527</code> Baishui County</td></tr>
    <tr><td><code>612131</code></td><td>Hancheng County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1982</td><td><code>612102</code> Hancheng</td></tr>
    <tr><td><code>612132</code></td><td>Heyang County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1993</td><td><code>610524</code> Heyang County</td></tr>
    <tr><td><code>612133</code></td><td>Fuping County</td><td>Retired</td><td>Shaanxi / Weinan Prefecture</td><td>1981–1993</td><td><code>610528</code> Fuping County</td></tr>
    <tr><td><code>612200</code></td><td>Xianyang Prefecture</td><td>Retired</td><td>Shaanxi</td><td>1981–1982</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>612201</code></td><td>Xianyang</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610402</code> Qindou District</td></tr>
    <tr><td><code>612221</code></td><td>Xingping County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610421</code> Xingping County</td></tr>
    <tr><td><code>612222</code></td><td>Zhouzhi County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610124</code> Zhouzhi County</td></tr>
    <tr><td><code>612223</code></td><td>Hu County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610125</code> Hu County</td></tr>
    <tr><td><code>612224</code></td><td>Sanyuan County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610422</code> Sanyuan County</td></tr>
    <tr><td><code>612225</code></td><td>Jingyang County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610423</code> Jingyang County</td></tr>
    <tr><td><code>612226</code></td><td>Gaoling County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610126</code> Gaoling County</td></tr>
    <tr><td><code>612227</code></td><td>Qian County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610424</code> Qian County</td></tr>
    <tr><td><code>612228</code></td><td>Liquan County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610425</code> Liquan County</td></tr>
    <tr><td><code>612229</code></td><td>Yongshou County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610426</code> Yongshou County</td></tr>
    <tr><td><code>612230</code></td><td>Bin County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610427</code> Bin County</td></tr>
    <tr><td><code>612231</code></td><td>Zhangwu County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610428</code> Zhangwu County</td></tr>
    <tr><td><code>612232</code></td><td>Xunyi County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610429</code> Xunyi County</td></tr>
    <tr><td><code>612233</code></td><td>Chunhua County</td><td>Retired</td><td>Shaanxi / Xianyang Prefecture</td><td>1981–1982</td><td><code>610430</code> Chunhua County</td></tr>
    <tr><td><code>612300</code></td><td>Hanzhong Prefecture</td><td>Retired</td><td>Shaanxi</td><td>1981–1995</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>612301</code></td><td>Hanzhong</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610702</code> Hantai District</td></tr>
    <tr><td><code>612321</code></td><td>Nanzheng County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610721</code> Nanzheng County</td></tr>
    <tr><td><code>612322</code></td><td>Chenggu County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610722</code> Chenggu County</td></tr>
    <tr><td><code>612323</code></td><td>Yang County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610723</code> Yang County</td></tr>
    <tr><td><code>612324</code></td><td>Xixiang County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610724</code> Xixiang County</td></tr>
    <tr><td><code>612325</code></td><td>Mian County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610725</code> Mian County</td></tr>
    <tr><td><code>612326</code></td><td>Ningqiang County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610726</code> Ningqiang County</td></tr>
    <tr><td><code>612327</code></td><td>Lveyang County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610727</code> Lveyang County</td></tr>
    <tr><td><code>612328</code></td><td>Zhenba County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610728</code> Zhenba County</td></tr>
    <tr><td><code>612329</code></td><td>Liuba County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610729</code> Liuba County</td></tr>
    <tr><td><code>612330</code></td><td>Fuping County</td><td>Retired</td><td>Shaanxi / Hanzhong Prefecture</td><td>1981–1995</td><td><code>610730</code> Fuping County</td></tr>
    <tr><td><code>612400</code></td><td>Ankang Prefecture</td><td>Retired</td><td>Shaanxi</td><td>1981–1999</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>612401</code></td><td>Ankang</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1988–1999</td><td><code>610902</code> Hanbin District</td></tr>
    <tr><td><code>612421</code></td><td>Ankang County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1987</td><td><code>612401</code> Ankang</td></tr>
    <tr><td><code>612422</code></td><td>Hanyin County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610921</code> Hanyin County</td></tr>
    <tr><td><code>612423</code></td><td>Shiquan County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610922</code> Shiquan County</td></tr>
    <tr><td><code>612424</code></td><td>Ningshan County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610923</code> Ningshan County</td></tr>
    <tr><td><code>612425</code></td><td>Ziyang County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610924</code> Ziyang County</td></tr>
    <tr><td><code>612426</code></td><td>Langao County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610925</code> Langao County</td></tr>
    <tr><td><code>612427</code></td><td>Pingli County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610926</code> Pingli County</td></tr>
    <tr><td><code>612428</code></td><td>Zhenping County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610927</code> Zhenping County</td></tr>
    <tr><td><code>612429</code></td><td>Xunyang County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610928</code> Xunyang County</td></tr>
    <tr><td><code>612430</code></td><td>Baihe County</td><td>Retired</td><td>Shaanxi / Ankang Prefecture</td><td>1981–1999</td><td><code>610929</code> Baihe County</td></tr>
    <tr><td><code>612500</code></td><td>Shangluo Prefecture</td><td>Retired</td><td>Shaanxi</td><td>1981–2000</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>612501</code></td><td>Shangzhou</td><td>Retired</td><td>Shaanxi / Shangluo Prefecture</td><td>1988–2000</td><td><code>611002</code> Shangzhou District</td></tr>
    <tr><td><code>612521</code></td><td>Shang County</td><td>Retired</td><td>Shaanxi / Shangluo Prefecture</td><td>1981–1987</td><td><code>612501</code> Shangzhou</td></tr>
    <tr><td><code>612522</code></td><td>Luonan County</td><td>Retired</td><td>Shaanxi / Shangluo Prefecture</td><td>1981–2000</td><td><code>611021</code> Luonan County</td></tr>
    <tr><td><code>612523</code></td><td>Danfeng County</td><td>Retired</td><td>Shaanxi / Shangluo Prefecture</td><td>1981–2000</td><td><code>611022</code> Danfeng County</td></tr>
    <tr><td><code>612524</code></td><td>Shangnan County</td><td>Retired</td><td>Shaanxi / Shangluo Prefecture</td><td>1981–2000</td><td><code>611023</code> Shangnan County</td></tr>
    <tr><td><code>612525</code></td><td>Shanyang County</td><td>Retired</td><td>Shaanxi / Shangluo Prefecture</td><td>1981–2000</td><td><code>611024</code> Shanyang County</td></tr>
    <tr><td><code>612526</code></td><td>Zhen'an County</td><td>Retired</td><td>Shaanxi / Shangluo Prefecture</td><td>1981–2000</td><td><code>611025</code> Zhen'an County</td></tr>
    <tr><td><code>612527</code></td><td>Zhashui County</td><td>Retired</td><td>Shaanxi / Shangluo Prefecture</td><td>1981–2000</td><td><code>611026</code> Zhashui County</td></tr>
    <tr><td><code>612600</code></td><td>Yan'an Prefecture</td><td>Retired</td><td>Shaanxi</td><td>1981–1995</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>612601</code></td><td>Yan'an</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610602</code> Baota District</td></tr>
    <tr><td><code>612621</code></td><td>Yanchang County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610621</code> Yanchang County</td></tr>
    <tr><td><code>612622</code></td><td>Yanchuan County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610622</code> Yanchuan County</td></tr>
    <tr><td><code>612623</code></td><td>Zizhang County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610623</code> Zizhang County</td></tr>
    <tr><td><code>612624</code></td><td>Ansai County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610624</code> Ansai County</td></tr>
    <tr><td><code>612625</code></td><td>Zhidan County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610625</code> Zhidan County</td></tr>
    <tr><td><code>612626</code></td><td>Wuqi County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610626</code> Wuqi County</td></tr>
    <tr><td><code>612627</code></td><td>Ganquan County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610627</code> Ganquan County</td></tr>
    <tr><td><code>612628</code></td><td>Fu County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610628</code> Fu County</td></tr>
    <tr><td><code>612629</code></td><td>Luochuan County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610629</code> Luochuan County</td></tr>
    <tr><td><code>612630</code></td><td>Yichuan County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610630</code> Yichuan County</td></tr>
    <tr><td><code>612631</code></td><td>Huanglong County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610631</code> Huanglong County</td></tr>
    <tr><td><code>612632</code></td><td>Huangling County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1995</td><td><code>610632</code> Huangling County</td></tr>
    <tr><td><code>612633</code></td><td>Yijun County</td><td>Retired</td><td>Shaanxi / Yan'an Prefecture</td><td>1981–1982</td><td><code>610222</code> Yijun County</td></tr>
    <tr><td><code>612700</code></td><td>Yulin Prefecture</td><td>Retired</td><td>Shaanxi</td><td>1981–1998</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>612701</code></td><td>Yulin</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1988–1998</td><td><code>610802</code> Yuyang District</td></tr>
    <tr><td><code>612721</code></td><td>Yulin County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1987</td><td><code>612701</code> Yulin</td></tr>
    <tr><td><code>612722</code></td><td>Shenmu County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610821</code> Shenmu County</td></tr>
    <tr><td><code>612723</code></td><td>Fugu County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610822</code> Fugu County</td></tr>
    <tr><td><code>612724</code></td><td>Hengshan County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610823</code> Hengshan County</td></tr>
    <tr><td><code>612725</code></td><td>Jingbian County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610824</code> Jingbian County</td></tr>
    <tr><td><code>612726</code></td><td>Dingbian County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610825</code> Dingbian County</td></tr>
    <tr><td><code>612727</code></td><td>Suide County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610826</code> Suide County</td></tr>
    <tr><td><code>612728</code></td><td>Mizhi County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610827</code> Mizhi County</td></tr>
    <tr><td><code>612729</code></td><td>Jia County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610828</code> Jia County</td></tr>
    <tr><td><code>612730</code></td><td>Wubu County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610829</code> Wubu County</td></tr>
    <tr><td><code>612731</code></td><td>Qingjian County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610830</code> Qingjian County</td></tr>
    <tr><td><code>612732</code></td><td>Zizhou County</td><td>Retired</td><td>Shaanxi / Yulin Prefecture</td><td>1981–1998</td><td><code>610831</code> Zizhou County</td></tr>
    <tr><td><code>620112</code></td><td>Baiyin District</td><td>Retired</td><td>Gansu / Lanzhou</td><td>1983–1984</td><td><code>620402</code> Baiyin District</td></tr>
    <tr><td><code>620502</code></td><td>Qincheng District</td><td>Renamed</td><td>Gansu / Tianshui</td><td>1985–2003</td><td>code unchanged; now Qinzhou District</td></tr>
    <tr><td><code>620503</code></td><td>Beidao District</td><td>Renamed</td><td>Gansu / Tianshui</td><td>1985–2003</td><td>code unchanged; now Maiji District</td></tr>
    <tr><td><code>620824</code></td><td>Huating County</td><td>Retired</td><td>Gansu / Pingliang</td><td>2002–2017</td><td><code>620881</code> Huating</td></tr>
    <tr><td><code>620925</code></td><td>Anxi County</td><td>Retired</td><td>Gansu / Jiuquan</td><td>2002–2005</td><td><code>620922</code> Guazhou County</td></tr>
    <tr><td><code>622100</code></td><td>Jiuquan Prefecture</td><td>Retired</td><td>Gansu</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>622101</code></td><td>Yumen</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1981–2001</td><td><code>620981</code> Yumen</td></tr>
    <tr><td><code>622102</code></td><td>Jiuquan</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1985–2001</td><td><code>620902</code> Suzhou District</td></tr>
    <tr><td><code>622103</code></td><td>Dunhuang</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1987–2001</td><td><code>620982</code> Dunhuang</td></tr>
    <tr><td><code>622121</code></td><td>Jiuquan County</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1981–1984</td><td><code>622102</code> Jiuquan</td></tr>
    <tr><td><code>622122</code></td><td>Dunhuang County</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1981–1986</td><td><code>622103</code> Dunhuang</td></tr>
    <tr><td><code>622123</code></td><td>Jinta County</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1981–2001</td><td><code>620921</code> Jinta County</td></tr>
    <tr><td><code>622124</code></td><td>Subei Mongol Autonomous County</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1981–2001</td><td><code>620923</code> Subei Mongol Autonomous County</td></tr>
    <tr><td><code>622125</code></td><td>Akesai Kazakh Autonomous County</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1981–2001</td><td><code>620924</code> Akesai Kazakh Autonomous County</td></tr>
    <tr><td><code>622126</code></td><td>Anxi County</td><td>Retired</td><td>Gansu / Jiuquan Prefecture</td><td>1981–2001</td><td><code>620925</code> Anxi County</td></tr>
    <tr><td><code>622200</code></td><td>Zhangye Prefecture</td><td>Retired</td><td>Gansu</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>622201</code></td><td>Zhangye</td><td>Retired</td><td>Gansu / Zhangye Prefecture</td><td>1985–2001</td><td><code>620702</code> Ganzhou District</td></tr>
    <tr><td><code>622221</code></td><td>Zhangye County</td><td>Retired</td><td>Gansu / Zhangye Prefecture</td><td>1981–1984</td><td><code>622201</code> Zhangye</td></tr>
    <tr><td><code>622222</code></td><td>Sunan Yugur Autonomous County</td><td>Retired</td><td>Gansu / Zhangye Prefecture</td><td>1981–2001</td><td><code>620721</code> Sunan Yugur Autonomous County</td></tr>
    <tr><td><code>622223</code></td><td>Minyue County</td><td>Retired</td><td>Gansu / Zhangye Prefecture</td><td>1981–2001</td><td><code>620722</code> Minyue County</td></tr>
    <tr><td><code>622224</code></td><td>Linze County</td><td>Retired</td><td>Gansu / Zhangye Prefecture</td><td>1981–2001</td><td><code>620723</code> Linze County</td></tr>
    <tr><td><code>622225</code></td><td>Gaotai County</td><td>Retired</td><td>Gansu / Zhangye Prefecture</td><td>1981–2001</td><td><code>620724</code> Gaotai County</td></tr>
    <tr><td><code>622226</code></td><td>Shandan County</td><td>Retired</td><td>Gansu / Zhangye Prefecture</td><td>1981–2001</td><td><code>620725</code> Shandan County</td></tr>
    <tr><td><code>622300</code></td><td>Wuwei Prefecture</td><td>Retired</td><td>Gansu</td><td>1981–2000</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>622301</code></td><td>Wuwei</td><td>Retired</td><td>Gansu / Wuwei Prefecture</td><td>1985–2000</td><td><code>620602</code> Liangzhou District</td></tr>
    <tr><td><code>622321</code></td><td>Wuwei County</td><td>Retired</td><td>Gansu / Wuwei Prefecture</td><td>1981–1984</td><td><code>622301</code> Wuwei</td></tr>
    <tr><td><code>622322</code></td><td>Minqin County</td><td>Retired</td><td>Gansu / Wuwei Prefecture</td><td>1981–2000</td><td><code>620621</code> Minqin County</td></tr>
    <tr><td><code>622323</code></td><td>Gulang County</td><td>Retired</td><td>Gansu / Wuwei Prefecture</td><td>1981–2000</td><td><code>620622</code> Gulang County</td></tr>
    <tr><td><code>622324</code></td><td>Jingtai County</td><td>Retired</td><td>Gansu / Wuwei Prefecture</td><td>1981–1984</td><td><code>620423</code> Jingtai County</td></tr>
    <tr><td><code>622326</code></td><td>Tianzhu Tibetan Autonomous County</td><td>Retired</td><td>Gansu / Wuwei Prefecture</td><td>1981–2000</td><td><code>620623</code> Tianzhu Tibetan Autonomous County</td></tr>
    <tr><td><code>622400</code></td><td>Dingxi Prefecture</td><td>Retired</td><td>Gansu</td><td>1981–2002</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>622421</code></td><td>Dingxi County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1981–2002</td><td><code>621102</code> Anding District</td></tr>
    <tr><td><code>622422</code></td><td>Jingyuan County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1981–1984</td><td><code>620403</code> Pingchuan District; <code>620421</code> Jingyuan County</td></tr>
    <tr><td><code>622423</code></td><td>Huining County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1981–1984</td><td><code>620422</code> Huining County</td></tr>
    <tr><td><code>622424</code></td><td>Tongwei County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1981–2002</td><td><code>621121</code> Tongwei County</td></tr>
    <tr><td><code>622425</code></td><td>Longxi County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1981–2002</td><td><code>621122</code> Longxi County</td></tr>
    <tr><td><code>622426</code></td><td>Weiyuan County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1981–2002</td><td><code>621123</code> Weiyuan County</td></tr>
    <tr><td><code>622427</code></td><td>Lintao County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1981–2002</td><td><code>621124</code> Lintao County</td></tr>
    <tr><td><code>622428</code></td><td>Zhang County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1985–2002</td><td><code>621125</code> Zhang County</td></tr>
    <tr><td><code>622429</code></td><td>Min County</td><td>Retired</td><td>Gansu / Dingxi Prefecture</td><td>1985–2002</td><td><code>621126</code> Min County</td></tr>
    <tr><td><code>622500</code></td><td>Tianshui Prefecture</td><td>Retired</td><td>Gansu</td><td>1981–1984</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>622501</code></td><td>Tianshui</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>620502</code> Qinzhou District</td></tr>
    <tr><td><code>622521</code></td><td>Zhangjiachuan Hui Autonomous County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>620525</code> Zhangjiachuan Hui Autonomous County</td></tr>
    <tr><td><code>622522</code></td><td>Tianshui County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>620502</code> Qinzhou District; <code>620503</code> Maiji District</td></tr>
    <tr><td><code>622523</code></td><td>Qingshui County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>620521</code> Qingshui County</td></tr>
    <tr><td><code>622524</code></td><td>Hui County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>622630</code> Hui County</td></tr>
    <tr><td><code>622525</code></td><td>Liangdang County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>622629</code> Liangdang County</td></tr>
    <tr><td><code>622526</code></td><td>Li County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>622628</code> Li County</td></tr>
    <tr><td><code>622527</code></td><td>Xihe County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>622627</code> Xihe County</td></tr>
    <tr><td><code>622528</code></td><td>Wushan County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>620524</code> Wushan County</td></tr>
    <tr><td><code>622529</code></td><td>Gangu County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>620523</code> Gangu County</td></tr>
    <tr><td><code>622530</code></td><td>Qin'an County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>620522</code> Qin'an County</td></tr>
    <tr><td><code>622531</code></td><td>Zhang County</td><td>Retired</td><td>Gansu / Tianshui Prefecture</td><td>1981–1984</td><td><code>622428</code> Zhang County</td></tr>
    <tr><td><code>622600</code></td><td>Wudou Prefecture</td><td>Renamed</td><td>Gansu</td><td>1981–1984</td><td>code unchanged; now Wudou Prefecture</td></tr>
    <tr><td><code>622600</code></td><td>Longnan Prefecture</td><td>Retired</td><td>Gansu</td><td>1985–2003</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>622621</code></td><td>Wudou County</td><td>Renamed</td><td>Gansu / Wudou Prefecture</td><td>1981–1984</td><td>code unchanged; now Wudou County</td></tr>
    <tr><td><code>622621</code></td><td>Wudou County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621202</code> Wudou District</td></tr>
    <tr><td><code>622622</code></td><td>Min County</td><td>Retired</td><td>Gansu / Wudou Prefecture</td><td>1981–1984</td><td><code>622429</code> Min County</td></tr>
    <tr><td><code>622623</code></td><td>Dangchang County</td><td>Renamed</td><td>Gansu / Wudou Prefecture</td><td>1981–1984</td><td>code unchanged; now Dangchang County</td></tr>
    <tr><td><code>622623</code></td><td>Dangchang County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621223</code> Dangchang County</td></tr>
    <tr><td><code>622624</code></td><td>Cheng County</td><td>Renamed</td><td>Gansu / Wudou Prefecture</td><td>1981–1984</td><td>code unchanged; now Cheng County</td></tr>
    <tr><td><code>622624</code></td><td>Cheng County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621221</code> Cheng County</td></tr>
    <tr><td><code>622625</code></td><td>Kang County</td><td>Renamed</td><td>Gansu / Wudou Prefecture</td><td>1981–1984</td><td>code unchanged; now Kang County</td></tr>
    <tr><td><code>622625</code></td><td>Kang County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621224</code> Kang County</td></tr>
    <tr><td><code>622626</code></td><td>Wen County</td><td>Renamed</td><td>Gansu / Wudou Prefecture</td><td>1981–1984</td><td>code unchanged; now Wen County</td></tr>
    <tr><td><code>622626</code></td><td>Wen County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621222</code> Wen County</td></tr>
    <tr><td><code>622627</code></td><td>Xihe County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621225</code> Xihe County</td></tr>
    <tr><td><code>622628</code></td><td>Li County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621226</code> Li County</td></tr>
    <tr><td><code>622629</code></td><td>Liangdang County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621228</code> Liangdang County</td></tr>
    <tr><td><code>622630</code></td><td>Hui County</td><td>Retired</td><td>Gansu / Longnan Prefecture</td><td>1985–2003</td><td><code>621227</code> Hui County</td></tr>
    <tr><td><code>622700</code></td><td>Pingliang Prefecture</td><td>Retired</td><td>Gansu</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>622701</code></td><td>Pingliang</td><td>Retired</td><td>Gansu / Pingliang Prefecture</td><td>1983–2001</td><td><code>620802</code> Kongdong District</td></tr>
    <tr><td><code>622721</code></td><td>Pingliang County</td><td>Retired</td><td>Gansu / Pingliang Prefecture</td><td>1981–1982</td><td><code>622701</code> Pingliang</td></tr>
    <tr><td><code>622722</code></td><td>Jingchuan County</td><td>Retired</td><td>Gansu / Pingliang Prefecture</td><td>1981–2001</td><td><code>620821</code> Jingchuan County</td></tr>
    <tr><td><code>622723</code></td><td>Lingtai County</td><td>Retired</td><td>Gansu / Pingliang Prefecture</td><td>1981–2001</td><td><code>620822</code> Lingtai County</td></tr>
    <tr><td><code>622724</code></td><td>Chongxin County</td><td>Retired</td><td>Gansu / Pingliang Prefecture</td><td>1981–2001</td><td><code>620823</code> Chongxin County</td></tr>
    <tr><td><code>622725</code></td><td>Huating County</td><td>Retired</td><td>Gansu / Pingliang Prefecture</td><td>1981–2001</td><td><code>620824</code> Huating County</td></tr>
    <tr><td><code>622726</code></td><td>Zhuanglang County</td><td>Retired</td><td>Gansu / Pingliang Prefecture</td><td>1981–2001</td><td><code>620825</code> Zhuanglang County</td></tr>
    <tr><td><code>622727</code></td><td>Jingning County</td><td>Retired</td><td>Gansu / Pingliang Prefecture</td><td>1981–2001</td><td><code>620826</code> Jingning County</td></tr>
    <tr><td><code>622800</code></td><td>Qingyang Prefecture</td><td>Retired</td><td>Gansu</td><td>1981–2001</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>622801</code></td><td>Xifeng</td><td>Retired</td><td>Gansu / Qingyang Prefecture</td><td>1985–2001</td><td><code>621002</code> Xifeng District</td></tr>
    <tr><td><code>622821</code></td><td>Qingyang County</td><td>Retired</td><td>Gansu / Qingyang Prefecture</td><td>1981–2001</td><td><code>622801</code> Xifeng; <code>621021</code> Qingcheng County</td></tr>
    <tr><td><code>622822</code></td><td>Huan County</td><td>Retired</td><td>Gansu / Qingyang Prefecture</td><td>1981–2001</td><td><code>621022</code> Huan County</td></tr>
    <tr><td><code>622823</code></td><td>Huachi County</td><td>Retired</td><td>Gansu / Qingyang Prefecture</td><td>1981–2001</td><td><code>621023</code> Huachi County</td></tr>
    <tr><td><code>622824</code></td><td>Heshui County</td><td>Retired</td><td>Gansu / Qingyang Prefecture</td><td>1981–2001</td><td><code>621024</code> Heshui County</td></tr>
    <tr><td><code>622825</code></td><td>Zhengning County</td><td>Retired</td><td>Gansu / Qingyang Prefecture</td><td>1981–2001</td><td><code>621025</code> Zhengning County</td></tr>
    <tr><td><code>622826</code></td><td>Ning County</td><td>Retired</td><td>Gansu / Qingyang Prefecture</td><td>1981–2001</td><td><code>621026</code> Ning County</td></tr>
    <tr><td><code>622827</code></td><td>Zhenyuan County</td><td>Retired</td><td>Gansu / Qingyang Prefecture</td><td>1981–2001</td><td><code>621027</code> Zhenyuan County</td></tr>
    <tr><td><code>630111</code></td><td>Jiaoqu District</td><td>Retired</td><td>Qinghai / Xining</td><td>1983–1985</td><td><code>630102</code> Chengdong District; <code>630103</code> Chengzhong District; <code>630104</code> Chengxi District; <code>630105</code> Chengbei District</td></tr>
    <tr><td><code>630121</code></td><td>Datong County</td><td>Renamed</td><td>Qinghai / Xining</td><td>1981–1984</td><td>code unchanged; now Datong Hui Tu Autonomous County</td></tr>
    <tr><td><code>630122</code></td><td>Huangzhong County</td><td>Retired</td><td>Qinghai / Xining</td><td>1999–2018</td><td><code>630106</code> Huangzhong District</td></tr>
    <tr><td><code>630221</code></td><td>Ping'an County</td><td>Retired</td><td>Qinghai / Haidong</td><td>2013–2014</td><td><code>630203</code> Ping'an District</td></tr>
    <tr><td><code>632100</code></td><td>Haidong Prefecture</td><td>Retired</td><td>Qinghai</td><td>1981–2012</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>632121</code></td><td>Ping'an County</td><td>Retired</td><td>Qinghai / Haidong Prefecture</td><td>1981–2012</td><td><code>630221</code> Ping'an County</td></tr>
    <tr><td><code>632122</code></td><td>Minhe County</td><td>Renamed</td><td>Qinghai / Haidong Prefecture</td><td>1981–1984</td><td>code unchanged; now Minhe County</td></tr>
    <tr><td><code>632122</code></td><td>Minhe Hui Tu Autonomous County</td><td>Retired</td><td>Qinghai / Haidong Prefecture</td><td>1985–2012</td><td><code>630222</code> Minhe Hui Tu Autonomous County</td></tr>
    <tr><td><code>632123</code></td><td>Ledu County</td><td>Retired</td><td>Qinghai / Haidong Prefecture</td><td>1981–2012</td><td><code>630202</code> Ledu District</td></tr>
    <tr><td><code>632124</code></td><td>Huangzhong County</td><td>Retired</td><td>Qinghai / Haidong Prefecture</td><td>1981–1998</td><td><code>630122</code> Huangzhong County</td></tr>
    <tr><td><code>632125</code></td><td>Huangyuan County</td><td>Retired</td><td>Qinghai / Haidong Prefecture</td><td>1981–1998</td><td><code>630123</code> Huangyuan County</td></tr>
    <tr><td><code>632126</code></td><td>Huzhu Tu Autonomous County</td><td>Retired</td><td>Qinghai / Haidong Prefecture</td><td>1981–2012</td><td><code>630223</code> Huzhu Tu Autonomous County</td></tr>
    <tr><td><code>632127</code></td><td>Hualong Hui Autonomous County</td><td>Retired</td><td>Qinghai / Haidong Prefecture</td><td>1981–2012</td><td><code>630224</code> Hualong Hui Autonomous County</td></tr>
    <tr><td><code>632128</code></td><td>Xunhua Salar Autonomous County</td><td>Retired</td><td>Qinghai / Haidong Prefecture</td><td>1981–2012</td><td><code>630225</code> Xunhua Salar Autonomous County</td></tr>
    <tr><td><code>632321</code></td><td>Tongren County</td><td>Retired</td><td>Qinghai / Huangnan Tibetan Autonomous Prefecture</td><td>1981–2019</td><td><code>632301</code> Tongren</td></tr>
    <tr><td><code>632421</code></td><td>Henan Mongol Autonomous County</td><td>Retired</td><td>Qinghai</td><td>1981–1983</td><td><code>632324</code> Henan Mongol Autonomous County</td></tr>
    <tr><td><code>632721</code></td><td>Yushu County</td><td>Retired</td><td>Qinghai / Yushu Tibetan Autonomous Prefecture</td><td>1981–2012</td><td><code>632701</code> Yushu</td></tr>
    <tr><td><code>632800</code></td><td>Haixi Mongol Tibetan Kazakh Autonomous Prefecture</td><td>Renamed</td><td>Qinghai</td><td>1981–1984</td><td>code unchanged; now Haixi Mongol Tibetan Autonomous Prefecture</td></tr>
    <tr><td><code>632801</code></td><td>Ge'ermu</td><td>Renamed</td><td>Qinghai / Haixi Mongol Tibetan Kazakh Autonomous Prefecture</td><td>1981–1984</td><td>code unchanged; now Ge'ermu</td></tr>
    <tr><td><code>632821</code></td><td>Wulan County</td><td>Renamed</td><td>Qinghai / Haixi Mongol Tibetan Kazakh Autonomous Prefecture</td><td>1981–1984</td><td>code unchanged; now Wulan County</td></tr>
    <tr><td><code>632822</code></td><td>Doulan County</td><td>Renamed</td><td>Qinghai / Haixi Mongol Tibetan Kazakh Autonomous Prefecture</td><td>1981–1984</td><td>code unchanged; now Doulan County</td></tr>
    <tr><td><code>632823</code></td><td>Tianjun County</td><td>Renamed</td><td>Qinghai / Haixi Mongol Tibetan Kazakh Autonomous Prefecture</td><td>1981–1984</td><td>code unchanged; now Tianjun County</td></tr>
    <tr><td><code>640102</code></td><td>Chengqu District</td><td>Retired</td><td>Ningxia / Yinchuan</td><td>1983–2001</td><td><code>640104</code> Xingqing District</td></tr>
    <tr><td><code>640103</code></td><td>Xincheng District</td><td>Retired</td><td>Ningxia / Yinchuan</td><td>1983–2001</td><td><code>640105</code> Xixia District; <code>640106</code> Jinfeng District</td></tr>
    <tr><td><code>640111</code></td><td>Jiaoqu District</td><td>Retired</td><td>Ningxia / Yinchuan</td><td>1983–2001</td><td><code>640104</code> Xingqing District; <code>640105</code> Xixia District; <code>640106</code> Jinfeng District</td></tr>
    <tr><td><code>640203</code></td><td>Shizuishan District</td><td>Retired</td><td>Ningxia / Shizuishan</td><td>1983–2002</td><td><code>640205</code> Huinong District</td></tr>
    <tr><td><code>640204</code></td><td>Shitanjing District</td><td>Retired</td><td>Ningxia / Shizuishan</td><td>1983–2001</td><td><code>640202</code> Dawukou District</td></tr>
    <tr><td><code>640211</code></td><td>Jiaoqu District</td><td>Retired</td><td>Ningxia / Shizuishan</td><td>1983–1986</td><td><code>640202</code> Dawukou District; <code>640203</code> Shizuishan District; <code>640223</code> Huinong County</td></tr>
    <tr><td><code>640222</code></td><td>Taole County</td><td>Retired</td><td>Ningxia / Shizuishan</td><td>1981–2002</td><td><code>640104</code> Xingqing District; <code>640221</code> Pingluo County</td></tr>
    <tr><td><code>640223</code></td><td>Huinong County</td><td>Retired</td><td>Ningxia / Shizuishan</td><td>1987–2002</td><td><code>640205</code> Huinong District</td></tr>
    <tr><td><code>640321</code></td><td>Zhongwei County</td><td>Retired</td><td>Ningxia / Wuzhong</td><td>1998–2002</td><td><code>640502</code> Shapotou District</td></tr>
    <tr><td><code>640322</code></td><td>Zhongning County</td><td>Retired</td><td>Ningxia / Wuzhong</td><td>1998–2002</td><td><code>640521</code> Zhongning County</td></tr>
    <tr><td><code>640382</code></td><td>Lingwu</td><td>Retired</td><td>Ningxia / Wuzhong</td><td>1998–2001</td><td><code>640181</code> Lingwu</td></tr>
    <tr><td><code>640421</code></td><td>Haiyuan County</td><td>Retired</td><td>Ningxia / Guyuan</td><td>2001–2002</td><td><code>640522</code> Haiyuan County</td></tr>
    <tr><td><code>642100</code></td><td>Yinnan Prefecture</td><td>Retired</td><td>Ningxia</td><td>1981–1997</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>642101</code></td><td>Wuzhong</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1983–1997</td><td><code>640302</code> Litong District</td></tr>
    <tr><td><code>642102</code></td><td>Qingtongxia</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1984–1997</td><td><code>640381</code> Qingtongxia</td></tr>
    <tr><td><code>642103</code></td><td>Lingwu</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1996–1997</td><td><code>640382</code> Lingwu</td></tr>
    <tr><td><code>642121</code></td><td>Wuzhong County</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1981–1982</td><td><code>642101</code> Wuzhong</td></tr>
    <tr><td><code>642122</code></td><td>Qingtongxia County</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1981–1983</td><td><code>642102</code> Qingtongxia</td></tr>
    <tr><td><code>642123</code></td><td>Zhongwei County</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1981–1997</td><td><code>640321</code> Zhongwei County</td></tr>
    <tr><td><code>642124</code></td><td>Zhongning County</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1981–1997</td><td><code>640322</code> Zhongning County</td></tr>
    <tr><td><code>642125</code></td><td>Lingwu County</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1981–1995</td><td><code>642103</code> Lingwu</td></tr>
    <tr><td><code>642126</code></td><td>Yanchi County</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1981–1997</td><td><code>640323</code> Yanchi County</td></tr>
    <tr><td><code>642127</code></td><td>Tongxin County</td><td>Retired</td><td>Ningxia / Yinnan Prefecture</td><td>1981–1997</td><td><code>640324</code> Tongxin County</td></tr>
    <tr><td><code>642200</code></td><td>Guyuan Prefecture</td><td>Retired</td><td>Ningxia</td><td>1981–2000</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>642221</code></td><td>Guyuan County</td><td>Retired</td><td>Ningxia / Guyuan Prefecture</td><td>1981–2000</td><td><code>642226</code> Pengyang County; <code>640402</code> Yuanzhou District</td></tr>
    <tr><td><code>642222</code></td><td>Haiyuan County</td><td>Retired</td><td>Ningxia / Guyuan Prefecture</td><td>1981–2000</td><td><code>640421</code> Haiyuan County</td></tr>
    <tr><td><code>642223</code></td><td>Xiji County</td><td>Retired</td><td>Ningxia / Guyuan Prefecture</td><td>1981–2000</td><td><code>640422</code> Xiji County</td></tr>
    <tr><td><code>642224</code></td><td>Longde County</td><td>Retired</td><td>Ningxia / Guyuan Prefecture</td><td>1981–2000</td><td><code>640423</code> Longde County</td></tr>
    <tr><td><code>642225</code></td><td>Jingyuan County</td><td>Retired</td><td>Ningxia / Guyuan Prefecture</td><td>1981–2000</td><td><code>640424</code> Jingyuan County</td></tr>
    <tr><td><code>642226</code></td><td>Pengyang County</td><td>Retired</td><td>Ningxia / Guyuan Prefecture</td><td>1983–2000</td><td><code>640425</code> Pengyang County</td></tr>
    <tr><td><code>650107</code></td><td>Nanshan Mining District</td><td>Renamed</td><td>Xinjiang / Urumqi</td><td>1983–1998</td><td>code unchanged; now Dabancheng District</td></tr>
    <tr><td><code>650107</code></td><td>Nanquan District</td><td>Renamed</td><td>Xinjiang / Urumqi</td><td>1999–2001</td><td>code unchanged; now Dabancheng District</td></tr>
    <tr><td><code>650108</code></td><td>Dongshan District</td><td>Retired</td><td>Xinjiang / Urumqi</td><td>1987–2006</td><td><code>650105</code> Shuimogou District; <code>650109</code> Midong District</td></tr>
    <tr><td><code>650300</code></td><td>Shihezi</td><td>Retired</td><td>Xinjiang</td><td>1981–1984</td><td><code>659001</code> Shihezi</td></tr>
    <tr><td><code>652100</code></td><td>Tulufan Prefecture</td><td>Retired</td><td>Xinjiang</td><td>1981–2014</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>652101</code></td><td>Turpan</td><td>Retired</td><td>Xinjiang / Tulufan Prefecture</td><td>1984–2014</td><td><code>650402</code> Gaochang District</td></tr>
    <tr><td><code>652121</code></td><td>Tulufan County</td><td>Retired</td><td>Xinjiang / Tulufan Prefecture</td><td>1981–1983</td><td><code>652101</code> Turpan</td></tr>
    <tr><td><code>652122</code></td><td>Shanshan County</td><td>Retired</td><td>Xinjiang / Tulufan Prefecture</td><td>1981–2014</td><td><code>650421</code> Shanshan County</td></tr>
    <tr><td><code>652123</code></td><td>Tuokexun County</td><td>Retired</td><td>Xinjiang / Tulufan Prefecture</td><td>1981–2014</td><td><code>650422</code> Tuokexun County</td></tr>
    <tr><td><code>652200</code></td><td>Hami Prefecture</td><td>Retired</td><td>Xinjiang</td><td>1981–2015</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>652201</code></td><td>Hami</td><td>Retired</td><td>Xinjiang / Hami Prefecture</td><td>1981–2015</td><td><code>650502</code> Yizhou District</td></tr>
    <tr><td><code>652221</code></td><td>Hami County</td><td>Retired</td><td>Xinjiang / Hami Prefecture</td><td>1981–1982</td><td><code>652201</code> Hami</td></tr>
    <tr><td><code>652222</code></td><td>Balikun Kazakh Autonomous County</td><td>Retired</td><td>Xinjiang / Hami Prefecture</td><td>1981–2015</td><td><code>650521</code> Balikun Kazakh Autonomous County</td></tr>
    <tr><td><code>652223</code></td><td>Yiwu County</td><td>Retired</td><td>Xinjiang / Hami Prefecture</td><td>1981–2015</td><td><code>650522</code> Yiwu County</td></tr>
    <tr><td><code>652303</code></td><td>Miquan</td><td>Retired</td><td>Xinjiang / Changji Hui Autonomous Prefecture</td><td>1996–2006</td><td><code>650109</code> Midong District</td></tr>
    <tr><td><code>652321</code></td><td>Changji County</td><td>Retired</td><td>Xinjiang / Changji Hui Autonomous Prefecture</td><td>1981–1982</td><td><code>652301</code> Changji</td></tr>
    <tr><td><code>652322</code></td><td>Miquan County</td><td>Retired</td><td>Xinjiang / Changji Hui Autonomous Prefecture</td><td>1981–1995</td><td><code>652303</code> Miquan</td></tr>
    <tr><td><code>652326</code></td><td>Fukang County</td><td>Retired</td><td>Xinjiang / Changji Hui Autonomous Prefecture</td><td>1981–1991</td><td><code>652302</code> Fukang</td></tr>
    <tr><td><code>652400</code></td><td>Ili Kazakh Autonomous Prefecture</td><td>Retired</td><td>Xinjiang</td><td>1981–1983</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>652401</code></td><td>Yining</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654101</code> Yining</td></tr>
    <tr><td><code>652402</code></td><td>Kuitun</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654001</code> Kuitun</td></tr>
    <tr><td><code>652421</code></td><td>Yining County</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654121</code> Yining County</td></tr>
    <tr><td><code>652422</code></td><td>Chabucha'er Xibe Autonomous County</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654122</code> Chabucha'er Xibe Autonomous County</td></tr>
    <tr><td><code>652423</code></td><td>Huocheng County</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654123</code> Huocheng County</td></tr>
    <tr><td><code>652424</code></td><td>Gongliu County</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654124</code> Gongliu County</td></tr>
    <tr><td><code>652425</code></td><td>Xinyuan County</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654125</code> Xinyuan County</td></tr>
    <tr><td><code>652426</code></td><td>Zhaosu County</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654126</code> Zhaosu County</td></tr>
    <tr><td><code>652427</code></td><td>Tekesi County</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654127</code> Tekesi County</td></tr>
    <tr><td><code>652428</code></td><td>Nileike County</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1981–1983</td><td><code>654128</code> Nileike County</td></tr>
    <tr><td><code>652500</code></td><td>Tacheng Prefecture</td><td>Retired</td><td>Xinjiang</td><td>1981–1983</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>652521</code></td><td>Tacheng County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1981–1983</td><td><code>654201</code> Tacheng</td></tr>
    <tr><td><code>652522</code></td><td>Emin County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1981–1983</td><td><code>654221</code> Emin County</td></tr>
    <tr><td><code>652523</code></td><td>Wusu County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1981–1983</td><td><code>654222</code> Wusu County</td></tr>
    <tr><td><code>652524</code></td><td>Shawan County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1981–1983</td><td><code>654223</code> Shawan County</td></tr>
    <tr><td><code>652525</code></td><td>Tuoli County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1981–1983</td><td><code>654224</code> Tuoli County</td></tr>
    <tr><td><code>652526</code></td><td>Yumin County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1981–1983</td><td><code>654225</code> Yumin County</td></tr>
    <tr><td><code>652527</code></td><td>Hebukesai'er Mongol Autonomous County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1981–1983</td><td><code>654226</code> Hebukesai'er Mongol Autonomous County</td></tr>
    <tr><td><code>652600</code></td><td>Aleitai Prefecture</td><td>Retired</td><td>Xinjiang</td><td>1981–1983</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>652621</code></td><td>Aleitai County</td><td>Retired</td><td>Xinjiang / Aleitai Prefecture</td><td>1981–1983</td><td><code>654301</code> Altay</td></tr>
    <tr><td><code>652622</code></td><td>Bu'erjin County</td><td>Retired</td><td>Xinjiang / Aleitai Prefecture</td><td>1981–1983</td><td><code>654321</code> Bu'erjin County</td></tr>
    <tr><td><code>652623</code></td><td>Fuyun County</td><td>Retired</td><td>Xinjiang / Aleitai Prefecture</td><td>1981–1983</td><td><code>654322</code> Fuyun County</td></tr>
    <tr><td><code>652624</code></td><td>Fuhai County</td><td>Retired</td><td>Xinjiang / Aleitai Prefecture</td><td>1981–1983</td><td><code>654323</code> Fuhai County</td></tr>
    <tr><td><code>652625</code></td><td>Habahe County</td><td>Retired</td><td>Xinjiang / Aleitai Prefecture</td><td>1981–1983</td><td><code>654324</code> Habahe County</td></tr>
    <tr><td><code>652626</code></td><td>Qinghe County</td><td>Retired</td><td>Xinjiang / Aleitai Prefecture</td><td>1981–1983</td><td><code>654325</code> Qinghe County</td></tr>
    <tr><td><code>652627</code></td><td>Jimunai County</td><td>Retired</td><td>Xinjiang / Aleitai Prefecture</td><td>1981–1983</td><td><code>654326</code> Jimunai County</td></tr>
    <tr><td><code>652721</code></td><td>Bole County</td><td>Retired</td><td>Xinjiang / Bortala Mongol Autonomous Prefecture</td><td>1981–1984</td><td><code>652701</code> Bole</td></tr>
    <tr><td><code>652821</code></td><td>Ku'erlei County</td><td>Retired</td><td>Xinjiang / Bayingolin Mongol Autonomous Prefecture</td><td>1981–1982</td><td><code>652801</code> Korla</td></tr>
    <tr><td><code>652921</code></td><td>Akesu County</td><td>Retired</td><td>Xinjiang / Akesu Prefecture</td><td>1981–1982</td><td><code>652901</code> Aksu</td></tr>
    <tr><td><code>652923</code></td><td>Kuche County</td><td>Retired</td><td>Xinjiang / Akesu Prefecture</td><td>1981–2018</td><td><code>652902</code> Kuqa</td></tr>
    <tr><td><code>653021</code></td><td>Atushen County</td><td>Retired</td><td>Xinjiang / Kizilsu Kirgiz Autonomous Prefecture</td><td>1981–1985</td><td><code>653001</code> Artux</td></tr>
    <tr><td><code>654001</code></td><td>Kuitun</td><td>Retired</td><td>Xinjiang / Ili Kazakh Autonomous Prefecture</td><td>1984–2000</td><td><code>654003</code> Kuitun</td></tr>
    <tr><td><code>654100</code></td><td>Yili Prefecture</td><td>Retired</td><td>Xinjiang</td><td>1984–2000</td><td>— (prefecture-level entity abolished; see the rows of its former counties)</td></tr>
    <tr><td><code>654101</code></td><td>Yining</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654002</code> Yining</td></tr>
    <tr><td><code>654121</code></td><td>Yining County</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654021</code> Yining County</td></tr>
    <tr><td><code>654122</code></td><td>Chabucha'er Xibe Autonomous County</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654022</code> Chabucha'er Xibe Autonomous County</td></tr>
    <tr><td><code>654123</code></td><td>Huocheng County</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654023</code> Huocheng County</td></tr>
    <tr><td><code>654124</code></td><td>Gongliu County</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654024</code> Gongliu County</td></tr>
    <tr><td><code>654125</code></td><td>Xinyuan County</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654025</code> Xinyuan County</td></tr>
    <tr><td><code>654126</code></td><td>Zhaosu County</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654026</code> Zhaosu County</td></tr>
    <tr><td><code>654127</code></td><td>Tekesi County</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654027</code> Tekesi County</td></tr>
    <tr><td><code>654128</code></td><td>Nileike County</td><td>Retired</td><td>Xinjiang / Yili Prefecture</td><td>1984–2000</td><td><code>654028</code> Nileike County</td></tr>
    <tr><td><code>654222</code></td><td>Wusu County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1984–1995</td><td><code>654202</code> Wusu</td></tr>
    <tr><td><code>654223</code></td><td>Shawan County</td><td>Retired</td><td>Xinjiang / Tacheng Prefecture</td><td>1984–2020</td><td><code>654203</code> Shawan</td></tr>
  </tbody>
</table>


## FAQ

<details>
<summary>Do the first six digits indicate birthplace?</summary>

Not exactly. The address code reflects where the permanent household registration was **when the card was first issued**. Most people are registered where they were born, so the two often coincide; but if the registration moved before the card was issued, the code is that of the place moved into.

</details>

<details>
<summary>Does the ID number change after moving one's household registration?</summary>

No. The citizen identity number is fixed for life — neither moving the household registration nor redrawing division boundaries ever changes it. The first 6 digits therefore reflect where you were registered when first issued a card, not where you are registered now.

</details>

<details>
<summary>If the first six digits are missing from the current code table, is the ID card fake?</summary>

That conclusion cannot be drawn. Large numbers of old ID cards use retired historical codes, which is perfectly normal — look them up in the historical table on this page first.

</details>

<details>
<summary>What does an X in the 18th digit mean?</summary>

X is the Roman numeral 10. The checksum is computed with MOD 11-2, and when the remainder is 2 the check value is 10; X is used to keep the number at 18 digits. It is not the letter x.

</details>

<details>
<summary>Can this page be used to look up a specific person?</summary>

No — and it should not be. This page only documents publicly available national encoding standards and published administrative division codes; it contains no personal information whatsoever. Never misuse other people's ID numbers.

</details>

## 6. Data Sources

- Historical codes: the Ministry of Civil Affairs' county-level-and-above division codes of 1981–2025, the published records of division changes and the State Council Gazette, compiled from the open dataset [yescallop/areacodes](https://github.com/yescallop/areacodes) (CC0); the "Now corresponds to" column follows that dataset's mapping of old codes to new.
- Encoding rules: GB 11643, *Citizen identity number*; GB/T 2260, *Codes for the administrative divisions of the People's Republic of China*.
- Codes from before 1981 (predating the first edition of GB/T 2260) are not included.

## The Geo-Code Lookup Series

- [Complete administrative division codes](/learn/china-admin-division-codes)
- [34 province-level divisions at a glance](/learn/china-provinces-overview)
- [License plate code lookup](/learn/china-license-plate-codes)
- [Interactive map of license plate codes](/maps/china-license-plate-codes)
- [Telephone area codes](/learn/china-telephone-area-codes)
- [Postal codes](/learn/china-postal-codes)
- [Airport IATA / ICAO codes](/learn/china-airport-codes)
- [Country and region codes (ISO 3166)](/learn/iso-3166-country-codes)
- [Common CRS / EPSG codes used in China](/learn/china-epsg-codes)
- [Gauss-Kruger zone number lookup](/learn/gauss-kruger-zone-table)
- [Land and sea use classification codes](/learn/land-sea-use-classification-codes)
- [National standard river codes](/learn/china-river-codes)
