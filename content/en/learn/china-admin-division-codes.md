---
slug: china-admin-division-codes
title: "China Administrative Division Code Lookup (2025–2026): Complete 6-Digit Codes for All Provinces, Prefectures and Counties"
summary: A complete table of the 6-digit codes of China's county-level-and-above administrative divisions (3,214 entries, current as of 2026), compiled from GB/T 2260 and the latest data published by the Ministry of Civil Affairs, instantly searchable by code or name. Explains the coding rules — first two digits for the province, middle two for the prefecture, last two for the county — with per-province counts, a mapping of code changes since 2016, and how to use the codes when joining GIS data.
date: 2026-09-20
updated: 2026-11-15
category: Geography Basics
subject: Human Geography
tags: administrative division codes, GB/T 2260, ID card first six digits, geographic codes, GIS data, city codes, Ministry of Civil Affairs
tableSearch: true
tableSearchPlaceholder: Enter a code or place name, e.g. 440300 / Shenzhen / Nanshan
---

> Data updated: **2026-11-15**. The current codes are based on the **2025 county-level-and-above administrative division codes** published by the Ministry of Civil Affairs / National Geographical Names Information Database (as of December 31, 2025), plus the newly created Cenling County and Caohu City announced in 2026. The search box at the top filters instantly by code or name — try `440300` or `Shenzhen`.
>
> 🗺️ The same code table on a map: → [Administrative division code map](/maps/cn-adcode) — click a prefecture-level city for the county-level codes beneath it, also searchable by code or name. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## 1. What This Is

The "administrative division code" is the **unique 6-digit numeric identifier** the state assigns to every province-level, prefecture-level and county-level division. The coding rules come from the national standard **GB/T 2260**, *Codes for the administrative divisions of the People's Republic of China*, and the actual codes are updated and published annually by the Ministry of Civil Affairs.

They are used everywhere:
- **The first 6 digits of an ID card** are the code of the county-level division where the holder was registered when the card was first issued — see the [ID card first-six-digit region code lookup (including historical codes)](/learn/id-card-region-codes);
- Statistical yearbooks, censuses and government systems all use them as region primary keys;
- In GIS, they are the safest field for joining spreadsheet statistics to administrative boundary vectors — far more reliable than matching names. Names repeat across the country (there are several "Chaoyang Districts" and "Gulou Districts"); codes never do.

## 2. How to Read the 6 Digits

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Position</th><th>Meaning</th><th>Pattern</th><th>Example</th></tr>
  </thead>
  <tbody>
    <tr><td>1st–2nd digits</td><td>Province-level division</td><td>Grouped by macro-region: 1 North China, 2 Northeast, 3 East, 4 Central-South, 5 Southwest, 6 Northwest; 71 Taiwan, 81 Hong Kong, 82 Macao</td><td><code>44</code> Guangdong</td></tr>
    <tr><td>3rd–4th digits</td><td>Prefecture-level division</td><td>01–20 and 51–70 are usually prefecture-level cities; 21–50 are prefectures, autonomous prefectures and leagues; 90 marks province-administered county-level divisions</td><td><code>4403</code> Shenzhen</td></tr>
    <tr><td>5th–6th digits</td><td>County-level division</td><td>01–20 are usually municipal districts; 21–80 are counties, autonomous counties, banners and the like; 81–99 are county-level cities</td><td><code>440304</code> Futian District</td></tr>
  </tbody>
</table>
</div>


A quick mnemonic: **codes ending in `0000` are province-level, those ending in `00` are prefecture-level, and everything else is county-level**. For example `440300` Shenzhen = `44` Guangdong + `03` Shenzhen + `00`; `440304` Futian District = `44` + `03` + `04`.

Common pitfalls:
- **Direct-administered municipalities have no prefecture level**. Beijing, Tianjin, Shanghai and Chongqing hang their districts and counties directly under the province level; digits 3–4 are `01` (municipal districts) or `02` (counties — only Chongqing still has any).
- **Province-administered county-level divisions use `90`**: Xiantao `429004` in Hubei, Jiyuan `419001` in Henan, the Xinjiang Production and Construction Corps cities `6590xx` — none of them belongs to any prefecture-level city.
- **The digit ranges have exceptions**. Chongqing's districts now run to `500157` (Liangjiang New Area), well beyond the 01–20 range — judge a division's type by its name and the Ministry's publication, not by the digits alone.
- **The Ministry's code table does not list placeholder "municipal district" codes** (such as `110100`), and neither does this one; they do appear in some older data or statistical-use codes.

## 3. Nationwide Counts

As of this update, China has **34 province-level, 333 prefecture-level and 2,847 county-level** divisions (this table indexes 3,214 codes):
- Prefecture-level: 293 prefecture-level cities, 7 prefectures, 30 autonomous prefectures, 3 leagues;
- County-level: 976 municipal districts, 398 county-level cities, 1,302 counties, 117 autonomous counties, 49 banners, 3 autonomous banners, 1 special district, 1 forestry district.

<table>
  <thead>
    <tr><th>Code</th><th>Province-level division</th><th>Prefecture-level</th><th>County-level</th><th>County-level composition</th></tr>
  </thead>
  <tbody>
    <tr><td><code>110000</code></td><td>Beijing</td><td>—</td><td>16</td><td>16 municipal districts</td></tr>
    <tr><td><code>120000</code></td><td>Tianjin</td><td>—</td><td>16</td><td>16 municipal districts</td></tr>
    <tr><td><code>130000</code></td><td>Hebei</td><td>11</td><td>167</td><td>49 municipal districts, 21 county-level cities, 91 counties, 6 autonomous counties</td></tr>
    <tr><td><code>140000</code></td><td>Shanxi</td><td>11</td><td>117</td><td>26 municipal districts, 11 county-level cities, 80 counties</td></tr>
    <tr><td><code>150000</code></td><td>Inner Mongolia</td><td>12</td><td>103</td><td>23 municipal districts, 11 county-level cities, 17 counties, 49 banners, 3 autonomous banners</td></tr>
    <tr><td><code>210000</code></td><td>Liaoning</td><td>14</td><td>100</td><td>59 municipal districts, 16 county-level cities, 17 counties, 8 autonomous counties</td></tr>
    <tr><td><code>220000</code></td><td>Jilin</td><td>9</td><td>60</td><td>21 municipal districts, 20 county-level cities, 16 counties, 3 autonomous counties</td></tr>
    <tr><td><code>230000</code></td><td>Heilongjiang</td><td>13</td><td>121</td><td>54 municipal districts, 21 county-level cities, 45 counties, 1 autonomous countie</td></tr>
    <tr><td><code>310000</code></td><td>Shanghai</td><td>—</td><td>16</td><td>16 municipal districts</td></tr>
    <tr><td><code>320000</code></td><td>Jiangsu</td><td>13</td><td>95</td><td>55 municipal districts, 21 county-level cities, 19 counties</td></tr>
    <tr><td><code>330000</code></td><td>Zhejiang</td><td>11</td><td>90</td><td>37 municipal districts, 20 county-level cities, 32 counties, 1 autonomous countie</td></tr>
    <tr><td><code>340000</code></td><td>Anhui</td><td>16</td><td>104</td><td>45 municipal districts, 9 county-level cities, 50 counties</td></tr>
    <tr><td><code>350000</code></td><td>Fujian</td><td>9</td><td>84</td><td>31 municipal districts, 11 county-level cities, 42 counties</td></tr>
    <tr><td><code>360000</code></td><td>Jiangxi</td><td>11</td><td>100</td><td>27 municipal districts, 12 county-level cities, 61 counties</td></tr>
    <tr><td><code>370000</code></td><td>Shandong</td><td>16</td><td>136</td><td>58 municipal districts, 26 county-level cities, 52 counties</td></tr>
    <tr><td><code>410000</code></td><td>Henan</td><td>17</td><td>157</td><td>54 municipal districts, 21 county-level cities, 82 counties</td></tr>
    <tr><td><code>420000</code></td><td>Hubei</td><td>13</td><td>103</td><td>39 municipal districts, 26 county-level cities, 35 counties, 2 autonomous counties, 1 forestry district</td></tr>
    <tr><td><code>430000</code></td><td>Hunan</td><td>14</td><td>122</td><td>36 municipal districts, 19 county-level cities, 60 counties, 7 autonomous counties</td></tr>
    <tr><td><code>440000</code></td><td>Guangdong</td><td>21</td><td>122</td><td>65 municipal districts, 20 county-level cities, 34 counties, 3 autonomous counties</td></tr>
    <tr><td><code>450000</code></td><td>Guangxi</td><td>14</td><td>111</td><td>41 municipal districts, 10 county-level cities, 48 counties, 12 autonomous counties</td></tr>
    <tr><td><code>460000</code></td><td>Hainan</td><td>4</td><td>25</td><td>10 municipal districts, 5 county-level cities, 4 counties, 6 autonomous counties</td></tr>
    <tr><td><code>500000</code></td><td>Chongqing</td><td>—</td><td>37</td><td>25 municipal districts, 8 counties, 4 autonomous counties</td></tr>
    <tr><td><code>510000</code></td><td>Sichuan</td><td>21</td><td>183</td><td>55 municipal districts, 19 county-level cities, 105 counties, 4 autonomous counties</td></tr>
    <tr><td><code>520000</code></td><td>Guizhou</td><td>9</td><td>88</td><td>16 municipal districts, 10 county-level cities, 50 counties, 11 autonomous counties, 1 special district</td></tr>
    <tr><td><code>530000</code></td><td>Yunnan</td><td>16</td><td>129</td><td>17 municipal districts, 18 county-level cities, 65 counties, 29 autonomous counties</td></tr>
    <tr><td><code>540000</code></td><td>Tibet</td><td>7</td><td>74</td><td>8 municipal districts, 2 county-level cities, 64 counties</td></tr>
    <tr><td><code>610000</code></td><td>Shaanxi</td><td>10</td><td>107</td><td>31 municipal districts, 7 county-level cities, 69 counties</td></tr>
    <tr><td><code>620000</code></td><td>Gansu</td><td>14</td><td>86</td><td>17 municipal districts, 5 county-level cities, 57 counties, 7 autonomous counties</td></tr>
    <tr><td><code>630000</code></td><td>Qinghai</td><td>8</td><td>44</td><td>7 municipal districts, 5 county-level cities, 25 counties, 7 autonomous counties</td></tr>
    <tr><td><code>640000</code></td><td>Ningxia</td><td>5</td><td>22</td><td>9 municipal districts, 2 county-level cities, 11 counties</td></tr>
    <tr><td><code>650000</code></td><td>Xinjiang</td><td>14</td><td>112</td><td>13 municipal districts, 30 county-level cities, 63 counties, 6 autonomous counties</td></tr>
    <tr><td><code>710000</code></td><td>Taiwan</td><td>—</td><td>—</td><td>(only the province-level code is published)</td></tr>
    <tr><td><code>810000</code></td><td>Hong Kong SAR</td><td>—</td><td>—</td><td>(only the province-level code is published)</td></tr>
    <tr><td><code>820000</code></td><td>Macao SAR</td><td>—</td><td>—</td><td>(only the province-level code is published)</td></tr>
    <tr><td></td><td>Total</td><td>333</td><td>2847</td><td></td></tr>
  </tbody>
</table>


## 4. The Complete Current Codes (by Province)

Columns are **Code / Province-level / Prefecture-level / County-level**. Province rows are bolded, prefecture rows semi-bold; for the direct-administered municipalities the prefecture column shows "(direct-administered)".

### Beijing (110000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>110000</code></td><td>Beijing</td><td></td><td></td></tr>
    <tr><td><code>110101</code></td><td>Beijing</td><td>(direct-administered)</td><td>Dongcheng District</td></tr>
    <tr><td><code>110102</code></td><td>Beijing</td><td>(direct-administered)</td><td>Xicheng District</td></tr>
    <tr><td><code>110105</code></td><td>Beijing</td><td>(direct-administered)</td><td>Chaoyang District</td></tr>
    <tr><td><code>110106</code></td><td>Beijing</td><td>(direct-administered)</td><td>Fengtai District</td></tr>
    <tr><td><code>110107</code></td><td>Beijing</td><td>(direct-administered)</td><td>Shijingshan District</td></tr>
    <tr><td><code>110108</code></td><td>Beijing</td><td>(direct-administered)</td><td>Haidian District</td></tr>
    <tr><td><code>110109</code></td><td>Beijing</td><td>(direct-administered)</td><td>Mentougou District</td></tr>
    <tr><td><code>110111</code></td><td>Beijing</td><td>(direct-administered)</td><td>Fangshan District</td></tr>
    <tr><td><code>110112</code></td><td>Beijing</td><td>(direct-administered)</td><td>Tongzhou District</td></tr>
    <tr><td><code>110113</code></td><td>Beijing</td><td>(direct-administered)</td><td>Shunyi District</td></tr>
    <tr><td><code>110114</code></td><td>Beijing</td><td>(direct-administered)</td><td>Changping District</td></tr>
    <tr><td><code>110115</code></td><td>Beijing</td><td>(direct-administered)</td><td>Daxing District</td></tr>
    <tr><td><code>110116</code></td><td>Beijing</td><td>(direct-administered)</td><td>Huairou District</td></tr>
    <tr><td><code>110117</code></td><td>Beijing</td><td>(direct-administered)</td><td>Pinggu District</td></tr>
    <tr><td><code>110118</code></td><td>Beijing</td><td>(direct-administered)</td><td>Miyun District</td></tr>
    <tr><td><code>110119</code></td><td>Beijing</td><td>(direct-administered)</td><td>Yanqing District</td></tr>
  </tbody>
</table>


### Tianjin (120000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>120000</code></td><td>Tianjin</td><td></td><td></td></tr>
    <tr><td><code>120101</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Heping District</td></tr>
    <tr><td><code>120102</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Hedong District</td></tr>
    <tr><td><code>120103</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Hexi District</td></tr>
    <tr><td><code>120104</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Nankai District</td></tr>
    <tr><td><code>120105</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Hebei District</td></tr>
    <tr><td><code>120106</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Hongqiao District</td></tr>
    <tr><td><code>120110</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Dongli District</td></tr>
    <tr><td><code>120111</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Xiqing District</td></tr>
    <tr><td><code>120112</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Jinnan District</td></tr>
    <tr><td><code>120113</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Beichen District</td></tr>
    <tr><td><code>120114</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Wuqing District</td></tr>
    <tr><td><code>120115</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Baodi District</td></tr>
    <tr><td><code>120116</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Binhai New Area</td></tr>
    <tr><td><code>120117</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Ninghe District</td></tr>
    <tr><td><code>120118</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Jinghai District</td></tr>
    <tr><td><code>120119</code></td><td>Tianjin</td><td>(direct-administered)</td><td>Jizhou District</td></tr>
  </tbody>
</table>


### Hebei (130000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>130000</code></td><td>Hebei</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>130100</code></td><td>Hebei</td><td>Shijiazhuang</td><td></td></tr>
    <tr><td><code>130102</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Chang'an District</td></tr>
    <tr><td><code>130104</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Qiaoxi District</td></tr>
    <tr><td><code>130105</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Xinhua District</td></tr>
    <tr><td><code>130107</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Jingxing Mining District</td></tr>
    <tr><td><code>130108</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Yuhua District</td></tr>
    <tr><td><code>130109</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Gaocheng District</td></tr>
    <tr><td><code>130110</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Luquan District</td></tr>
    <tr><td><code>130111</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Luancheng District</td></tr>
    <tr><td><code>130121</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Jingxing County</td></tr>
    <tr><td><code>130123</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Zhengding County</td></tr>
    <tr><td><code>130125</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Xingtang County</td></tr>
    <tr><td><code>130126</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Lingshou County</td></tr>
    <tr><td><code>130127</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Gaoyi County</td></tr>
    <tr><td><code>130128</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Shenze County</td></tr>
    <tr><td><code>130129</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Zanhuang County</td></tr>
    <tr><td><code>130130</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Wuji County</td></tr>
    <tr><td><code>130131</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Pingshan County</td></tr>
    <tr><td><code>130132</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Yuanshi County</td></tr>
    <tr><td><code>130133</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Zhao County</td></tr>
    <tr><td><code>130181</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Xinji</td></tr>
    <tr><td><code>130183</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Jinzhou</td></tr>
    <tr><td><code>130184</code></td><td>Hebei</td><td>Shijiazhuang</td><td>Xinle</td></tr>
    <tr class="level-city"><td><code>130200</code></td><td>Hebei</td><td>Tangshan</td><td></td></tr>
    <tr><td><code>130202</code></td><td>Hebei</td><td>Tangshan</td><td>Lunan District</td></tr>
    <tr><td><code>130203</code></td><td>Hebei</td><td>Tangshan</td><td>Lubei District</td></tr>
    <tr><td><code>130204</code></td><td>Hebei</td><td>Tangshan</td><td>Guye District</td></tr>
    <tr><td><code>130205</code></td><td>Hebei</td><td>Tangshan</td><td>Kaiping District</td></tr>
    <tr><td><code>130207</code></td><td>Hebei</td><td>Tangshan</td><td>Fengnan District</td></tr>
    <tr><td><code>130208</code></td><td>Hebei</td><td>Tangshan</td><td>Fengrun District</td></tr>
    <tr><td><code>130209</code></td><td>Hebei</td><td>Tangshan</td><td>Caofeidian District</td></tr>
    <tr><td><code>130224</code></td><td>Hebei</td><td>Tangshan</td><td>Luannan County</td></tr>
    <tr><td><code>130225</code></td><td>Hebei</td><td>Tangshan</td><td>Laoting County</td></tr>
    <tr><td><code>130227</code></td><td>Hebei</td><td>Tangshan</td><td>Qianxi County</td></tr>
    <tr><td><code>130229</code></td><td>Hebei</td><td>Tangshan</td><td>Yutian County</td></tr>
    <tr><td><code>130281</code></td><td>Hebei</td><td>Tangshan</td><td>Zunhua</td></tr>
    <tr><td><code>130283</code></td><td>Hebei</td><td>Tangshan</td><td>Qian'an</td></tr>
    <tr><td><code>130284</code></td><td>Hebei</td><td>Tangshan</td><td>Luanzhou</td></tr>
    <tr class="level-city"><td><code>130300</code></td><td>Hebei</td><td>Qinhuangdao</td><td></td></tr>
    <tr><td><code>130302</code></td><td>Hebei</td><td>Qinhuangdao</td><td>Haigang District</td></tr>
    <tr><td><code>130303</code></td><td>Hebei</td><td>Qinhuangdao</td><td>Shanhaiguan District</td></tr>
    <tr><td><code>130304</code></td><td>Hebei</td><td>Qinhuangdao</td><td>Beidaihe District</td></tr>
    <tr><td><code>130306</code></td><td>Hebei</td><td>Qinhuangdao</td><td>Funing District</td></tr>
    <tr><td><code>130321</code></td><td>Hebei</td><td>Qinhuangdao</td><td>Qinglong Manchu Autonomous County</td></tr>
    <tr><td><code>130322</code></td><td>Hebei</td><td>Qinhuangdao</td><td>Changli County</td></tr>
    <tr><td><code>130324</code></td><td>Hebei</td><td>Qinhuangdao</td><td>Lulong County</td></tr>
    <tr class="level-city"><td><code>130400</code></td><td>Hebei</td><td>Handan</td><td></td></tr>
    <tr><td><code>130402</code></td><td>Hebei</td><td>Handan</td><td>Hanshan District</td></tr>
    <tr><td><code>130403</code></td><td>Hebei</td><td>Handan</td><td>Congtai District</td></tr>
    <tr><td><code>130404</code></td><td>Hebei</td><td>Handan</td><td>Fuxing District</td></tr>
    <tr><td><code>130406</code></td><td>Hebei</td><td>Handan</td><td>Fengfeng Mining District</td></tr>
    <tr><td><code>130407</code></td><td>Hebei</td><td>Handan</td><td>Feixiang District</td></tr>
    <tr><td><code>130408</code></td><td>Hebei</td><td>Handan</td><td>Yongnian District</td></tr>
    <tr><td><code>130423</code></td><td>Hebei</td><td>Handan</td><td>Linzhang County</td></tr>
    <tr><td><code>130424</code></td><td>Hebei</td><td>Handan</td><td>Cheng'an County</td></tr>
    <tr><td><code>130425</code></td><td>Hebei</td><td>Handan</td><td>Daming County</td></tr>
    <tr><td><code>130426</code></td><td>Hebei</td><td>Handan</td><td>She County</td></tr>
    <tr><td><code>130427</code></td><td>Hebei</td><td>Handan</td><td>Ci County</td></tr>
    <tr><td><code>130430</code></td><td>Hebei</td><td>Handan</td><td>Qiu County</td></tr>
    <tr><td><code>130431</code></td><td>Hebei</td><td>Handan</td><td>Jize County</td></tr>
    <tr><td><code>130432</code></td><td>Hebei</td><td>Handan</td><td>Guangping County</td></tr>
    <tr><td><code>130433</code></td><td>Hebei</td><td>Handan</td><td>Guantao County</td></tr>
    <tr><td><code>130434</code></td><td>Hebei</td><td>Handan</td><td>Wei County</td></tr>
    <tr><td><code>130435</code></td><td>Hebei</td><td>Handan</td><td>Quzhou County</td></tr>
    <tr><td><code>130481</code></td><td>Hebei</td><td>Handan</td><td>Wu'an</td></tr>
    <tr class="level-city"><td><code>130500</code></td><td>Hebei</td><td>Xingtai</td><td></td></tr>
    <tr><td><code>130502</code></td><td>Hebei</td><td>Xingtai</td><td>Xiangdou District</td></tr>
    <tr><td><code>130503</code></td><td>Hebei</td><td>Xingtai</td><td>Xindou District</td></tr>
    <tr><td><code>130505</code></td><td>Hebei</td><td>Xingtai</td><td>Renze District</td></tr>
    <tr><td><code>130506</code></td><td>Hebei</td><td>Xingtai</td><td>Nanhe District</td></tr>
    <tr><td><code>130522</code></td><td>Hebei</td><td>Xingtai</td><td>Lincheng County</td></tr>
    <tr><td><code>130523</code></td><td>Hebei</td><td>Xingtai</td><td>Neiqiu County</td></tr>
    <tr><td><code>130524</code></td><td>Hebei</td><td>Xingtai</td><td>Baixiang County</td></tr>
    <tr><td><code>130525</code></td><td>Hebei</td><td>Xingtai</td><td>Longyao County</td></tr>
    <tr><td><code>130528</code></td><td>Hebei</td><td>Xingtai</td><td>Ningjin County</td></tr>
    <tr><td><code>130529</code></td><td>Hebei</td><td>Xingtai</td><td>Julu County</td></tr>
    <tr><td><code>130530</code></td><td>Hebei</td><td>Xingtai</td><td>Xinhe County</td></tr>
    <tr><td><code>130531</code></td><td>Hebei</td><td>Xingtai</td><td>Guangzong County</td></tr>
    <tr><td><code>130532</code></td><td>Hebei</td><td>Xingtai</td><td>Pingxiang County</td></tr>
    <tr><td><code>130533</code></td><td>Hebei</td><td>Xingtai</td><td>Wei County</td></tr>
    <tr><td><code>130534</code></td><td>Hebei</td><td>Xingtai</td><td>Qinghe County</td></tr>
    <tr><td><code>130535</code></td><td>Hebei</td><td>Xingtai</td><td>Linxi County</td></tr>
    <tr><td><code>130581</code></td><td>Hebei</td><td>Xingtai</td><td>Nangong</td></tr>
    <tr><td><code>130582</code></td><td>Hebei</td><td>Xingtai</td><td>Shahe</td></tr>
    <tr class="level-city"><td><code>130600</code></td><td>Hebei</td><td>Baoding</td><td></td></tr>
    <tr><td><code>130602</code></td><td>Hebei</td><td>Baoding</td><td>Jingxiu District</td></tr>
    <tr><td><code>130606</code></td><td>Hebei</td><td>Baoding</td><td>Lianchi District</td></tr>
    <tr><td><code>130607</code></td><td>Hebei</td><td>Baoding</td><td>Mancheng District</td></tr>
    <tr><td><code>130608</code></td><td>Hebei</td><td>Baoding</td><td>Qingyuan District</td></tr>
    <tr><td><code>130609</code></td><td>Hebei</td><td>Baoding</td><td>Xushui District</td></tr>
    <tr><td><code>130623</code></td><td>Hebei</td><td>Baoding</td><td>Laishui County</td></tr>
    <tr><td><code>130624</code></td><td>Hebei</td><td>Baoding</td><td>Fuping County</td></tr>
    <tr><td><code>130626</code></td><td>Hebei</td><td>Baoding</td><td>Dingxing County</td></tr>
    <tr><td><code>130627</code></td><td>Hebei</td><td>Baoding</td><td>Tang County</td></tr>
    <tr><td><code>130628</code></td><td>Hebei</td><td>Baoding</td><td>Gaoyang County</td></tr>
    <tr><td><code>130629</code></td><td>Hebei</td><td>Baoding</td><td>Rongcheng County</td></tr>
    <tr><td><code>130630</code></td><td>Hebei</td><td>Baoding</td><td>Laiyuan County</td></tr>
    <tr><td><code>130631</code></td><td>Hebei</td><td>Baoding</td><td>Wangdou County</td></tr>
    <tr><td><code>130632</code></td><td>Hebei</td><td>Baoding</td><td>Anxin County</td></tr>
    <tr><td><code>130633</code></td><td>Hebei</td><td>Baoding</td><td>Yi County</td></tr>
    <tr><td><code>130634</code></td><td>Hebei</td><td>Baoding</td><td>Quyang County</td></tr>
    <tr><td><code>130635</code></td><td>Hebei</td><td>Baoding</td><td>Li County</td></tr>
    <tr><td><code>130636</code></td><td>Hebei</td><td>Baoding</td><td>Shunping County</td></tr>
    <tr><td><code>130637</code></td><td>Hebei</td><td>Baoding</td><td>Boye County</td></tr>
    <tr><td><code>130638</code></td><td>Hebei</td><td>Baoding</td><td>Xiong County</td></tr>
    <tr><td><code>130681</code></td><td>Hebei</td><td>Baoding</td><td>Zhuozhou</td></tr>
    <tr><td><code>130682</code></td><td>Hebei</td><td>Baoding</td><td>Dingzhou</td></tr>
    <tr><td><code>130683</code></td><td>Hebei</td><td>Baoding</td><td>Anguo</td></tr>
    <tr><td><code>130684</code></td><td>Hebei</td><td>Baoding</td><td>Gaobeidian</td></tr>
    <tr class="level-city"><td><code>130700</code></td><td>Hebei</td><td>Zhangjiakou</td><td></td></tr>
    <tr><td><code>130702</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Qiaodong District</td></tr>
    <tr><td><code>130703</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Qiaoxi District</td></tr>
    <tr><td><code>130705</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Xuanhua District</td></tr>
    <tr><td><code>130706</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Xiahuayuan District</td></tr>
    <tr><td><code>130708</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Wanquan District</td></tr>
    <tr><td><code>130709</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Chongli District</td></tr>
    <tr><td><code>130722</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Zhangbei County</td></tr>
    <tr><td><code>130723</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Kangbao County</td></tr>
    <tr><td><code>130724</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Guyuan County</td></tr>
    <tr><td><code>130725</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Shangyi County</td></tr>
    <tr><td><code>130726</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Yu County</td></tr>
    <tr><td><code>130727</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Yangyuan County</td></tr>
    <tr><td><code>130728</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Huai'an County</td></tr>
    <tr><td><code>130730</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Huailai County</td></tr>
    <tr><td><code>130731</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Zhuolu County</td></tr>
    <tr><td><code>130732</code></td><td>Hebei</td><td>Zhangjiakou</td><td>Chicheng County</td></tr>
    <tr class="level-city"><td><code>130800</code></td><td>Hebei</td><td>Chengde</td><td></td></tr>
    <tr><td><code>130802</code></td><td>Hebei</td><td>Chengde</td><td>Shuangqiao District</td></tr>
    <tr><td><code>130803</code></td><td>Hebei</td><td>Chengde</td><td>Shuangluan District</td></tr>
    <tr><td><code>130804</code></td><td>Hebei</td><td>Chengde</td><td>Yingshouyingzi Mining District</td></tr>
    <tr><td><code>130821</code></td><td>Hebei</td><td>Chengde</td><td>Chengde County</td></tr>
    <tr><td><code>130822</code></td><td>Hebei</td><td>Chengde</td><td>Xinglong County</td></tr>
    <tr><td><code>130824</code></td><td>Hebei</td><td>Chengde</td><td>Luanping County</td></tr>
    <tr><td><code>130825</code></td><td>Hebei</td><td>Chengde</td><td>Longhua County</td></tr>
    <tr><td><code>130826</code></td><td>Hebei</td><td>Chengde</td><td>Fengning Manchu Autonomous County</td></tr>
    <tr><td><code>130827</code></td><td>Hebei</td><td>Chengde</td><td>Kuancheng Manchu Autonomous County</td></tr>
    <tr><td><code>130828</code></td><td>Hebei</td><td>Chengde</td><td>Weichang Manchu Mongol Autonomous County</td></tr>
    <tr><td><code>130881</code></td><td>Hebei</td><td>Chengde</td><td>Pingquan</td></tr>
    <tr class="level-city"><td><code>130900</code></td><td>Hebei</td><td>Cangzhou</td><td></td></tr>
    <tr><td><code>130902</code></td><td>Hebei</td><td>Cangzhou</td><td>Xinhua District</td></tr>
    <tr><td><code>130903</code></td><td>Hebei</td><td>Cangzhou</td><td>Yunhe District</td></tr>
    <tr><td><code>130921</code></td><td>Hebei</td><td>Cangzhou</td><td>Cang County</td></tr>
    <tr><td><code>130922</code></td><td>Hebei</td><td>Cangzhou</td><td>Qing County</td></tr>
    <tr><td><code>130923</code></td><td>Hebei</td><td>Cangzhou</td><td>Dongguang County</td></tr>
    <tr><td><code>130924</code></td><td>Hebei</td><td>Cangzhou</td><td>Haixing County</td></tr>
    <tr><td><code>130925</code></td><td>Hebei</td><td>Cangzhou</td><td>Yanshan County</td></tr>
    <tr><td><code>130926</code></td><td>Hebei</td><td>Cangzhou</td><td>Suning County</td></tr>
    <tr><td><code>130927</code></td><td>Hebei</td><td>Cangzhou</td><td>Nanpi County</td></tr>
    <tr><td><code>130928</code></td><td>Hebei</td><td>Cangzhou</td><td>Wuqiao County</td></tr>
    <tr><td><code>130929</code></td><td>Hebei</td><td>Cangzhou</td><td>Xian County</td></tr>
    <tr><td><code>130930</code></td><td>Hebei</td><td>Cangzhou</td><td>Mengcun Hui Autonomous County</td></tr>
    <tr><td><code>130981</code></td><td>Hebei</td><td>Cangzhou</td><td>Potou</td></tr>
    <tr><td><code>130982</code></td><td>Hebei</td><td>Cangzhou</td><td>Renqiu</td></tr>
    <tr><td><code>130983</code></td><td>Hebei</td><td>Cangzhou</td><td>Huanghua</td></tr>
    <tr><td><code>130984</code></td><td>Hebei</td><td>Cangzhou</td><td>Hejian</td></tr>
    <tr class="level-city"><td><code>131000</code></td><td>Hebei</td><td>Langfang</td><td></td></tr>
    <tr><td><code>131002</code></td><td>Hebei</td><td>Langfang</td><td>Anci District</td></tr>
    <tr><td><code>131003</code></td><td>Hebei</td><td>Langfang</td><td>Guangyang District</td></tr>
    <tr><td><code>131022</code></td><td>Hebei</td><td>Langfang</td><td>Gu'an County</td></tr>
    <tr><td><code>131023</code></td><td>Hebei</td><td>Langfang</td><td>Yongqing County</td></tr>
    <tr><td><code>131024</code></td><td>Hebei</td><td>Langfang</td><td>Xianghe County</td></tr>
    <tr><td><code>131025</code></td><td>Hebei</td><td>Langfang</td><td>Dacheng County</td></tr>
    <tr><td><code>131026</code></td><td>Hebei</td><td>Langfang</td><td>Wen'an County</td></tr>
    <tr><td><code>131028</code></td><td>Hebei</td><td>Langfang</td><td>Dachang Hui Autonomous County</td></tr>
    <tr><td><code>131081</code></td><td>Hebei</td><td>Langfang</td><td>Bazhou</td></tr>
    <tr><td><code>131082</code></td><td>Hebei</td><td>Langfang</td><td>Sanhe</td></tr>
    <tr class="level-city"><td><code>131100</code></td><td>Hebei</td><td>Hengshui</td><td></td></tr>
    <tr><td><code>131102</code></td><td>Hebei</td><td>Hengshui</td><td>Taocheng District</td></tr>
    <tr><td><code>131103</code></td><td>Hebei</td><td>Hengshui</td><td>Jizhou District</td></tr>
    <tr><td><code>131121</code></td><td>Hebei</td><td>Hengshui</td><td>Zaoqiang County</td></tr>
    <tr><td><code>131122</code></td><td>Hebei</td><td>Hengshui</td><td>Wuyi County</td></tr>
    <tr><td><code>131123</code></td><td>Hebei</td><td>Hengshui</td><td>Wuqiang County</td></tr>
    <tr><td><code>131124</code></td><td>Hebei</td><td>Hengshui</td><td>Raoyang County</td></tr>
    <tr><td><code>131125</code></td><td>Hebei</td><td>Hengshui</td><td>Anping County</td></tr>
    <tr><td><code>131126</code></td><td>Hebei</td><td>Hengshui</td><td>Gucheng County</td></tr>
    <tr><td><code>131127</code></td><td>Hebei</td><td>Hengshui</td><td>Jing County</td></tr>
    <tr><td><code>131128</code></td><td>Hebei</td><td>Hengshui</td><td>Fucheng County</td></tr>
    <tr><td><code>131182</code></td><td>Hebei</td><td>Hengshui</td><td>Shenzhou</td></tr>
  </tbody>
</table>


### Shanxi (140000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>140000</code></td><td>Shanxi</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>140100</code></td><td>Shanxi</td><td>Taiyuan</td><td></td></tr>
    <tr><td><code>140105</code></td><td>Shanxi</td><td>Taiyuan</td><td>Xiaodian District</td></tr>
    <tr><td><code>140106</code></td><td>Shanxi</td><td>Taiyuan</td><td>Yingze District</td></tr>
    <tr><td><code>140107</code></td><td>Shanxi</td><td>Taiyuan</td><td>Xinghualing District</td></tr>
    <tr><td><code>140108</code></td><td>Shanxi</td><td>Taiyuan</td><td>Jiancaoping District</td></tr>
    <tr><td><code>140109</code></td><td>Shanxi</td><td>Taiyuan</td><td>Wanbailin District</td></tr>
    <tr><td><code>140110</code></td><td>Shanxi</td><td>Taiyuan</td><td>Jinyuan District</td></tr>
    <tr><td><code>140121</code></td><td>Shanxi</td><td>Taiyuan</td><td>Qingxu County</td></tr>
    <tr><td><code>140122</code></td><td>Shanxi</td><td>Taiyuan</td><td>Yangqu County</td></tr>
    <tr><td><code>140123</code></td><td>Shanxi</td><td>Taiyuan</td><td>Loufan County</td></tr>
    <tr><td><code>140181</code></td><td>Shanxi</td><td>Taiyuan</td><td>Gujiao</td></tr>
    <tr class="level-city"><td><code>140200</code></td><td>Shanxi</td><td>Datong</td><td></td></tr>
    <tr><td><code>140212</code></td><td>Shanxi</td><td>Datong</td><td>Xinrong District</td></tr>
    <tr><td><code>140213</code></td><td>Shanxi</td><td>Datong</td><td>Pingcheng District</td></tr>
    <tr><td><code>140214</code></td><td>Shanxi</td><td>Datong</td><td>Yungang District</td></tr>
    <tr><td><code>140215</code></td><td>Shanxi</td><td>Datong</td><td>Yunzhou District</td></tr>
    <tr><td><code>140221</code></td><td>Shanxi</td><td>Datong</td><td>Yanggao County</td></tr>
    <tr><td><code>140222</code></td><td>Shanxi</td><td>Datong</td><td>Tianzhen County</td></tr>
    <tr><td><code>140223</code></td><td>Shanxi</td><td>Datong</td><td>Guangling County</td></tr>
    <tr><td><code>140224</code></td><td>Shanxi</td><td>Datong</td><td>Lingqiu County</td></tr>
    <tr><td><code>140225</code></td><td>Shanxi</td><td>Datong</td><td>Hunyuan County</td></tr>
    <tr><td><code>140226</code></td><td>Shanxi</td><td>Datong</td><td>Zuoyun County</td></tr>
    <tr class="level-city"><td><code>140300</code></td><td>Shanxi</td><td>Yangquan</td><td></td></tr>
    <tr><td><code>140302</code></td><td>Shanxi</td><td>Yangquan</td><td>Chengqu District</td></tr>
    <tr><td><code>140303</code></td><td>Shanxi</td><td>Yangquan</td><td>Kuangqu District</td></tr>
    <tr><td><code>140311</code></td><td>Shanxi</td><td>Yangquan</td><td>Jiaoqu District</td></tr>
    <tr><td><code>140321</code></td><td>Shanxi</td><td>Yangquan</td><td>Pingding County</td></tr>
    <tr><td><code>140322</code></td><td>Shanxi</td><td>Yangquan</td><td>Yu County</td></tr>
    <tr class="level-city"><td><code>140400</code></td><td>Shanxi</td><td>Zhangzhi</td><td></td></tr>
    <tr><td><code>140403</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Luzhou District</td></tr>
    <tr><td><code>140404</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Shangdang District</td></tr>
    <tr><td><code>140405</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Tunliu District</td></tr>
    <tr><td><code>140406</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Lucheng District</td></tr>
    <tr><td><code>140423</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Xiangyuan County</td></tr>
    <tr><td><code>140425</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Pingshun County</td></tr>
    <tr><td><code>140426</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Licheng County</td></tr>
    <tr><td><code>140427</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Huguan County</td></tr>
    <tr><td><code>140428</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Zhangzi County</td></tr>
    <tr><td><code>140429</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Wuxiang County</td></tr>
    <tr><td><code>140430</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Qin County</td></tr>
    <tr><td><code>140431</code></td><td>Shanxi</td><td>Zhangzhi</td><td>Qinyuan County</td></tr>
    <tr class="level-city"><td><code>140500</code></td><td>Shanxi</td><td>Jincheng</td><td></td></tr>
    <tr><td><code>140502</code></td><td>Shanxi</td><td>Jincheng</td><td>Chengqu District</td></tr>
    <tr><td><code>140521</code></td><td>Shanxi</td><td>Jincheng</td><td>Qinshui County</td></tr>
    <tr><td><code>140522</code></td><td>Shanxi</td><td>Jincheng</td><td>Yangcheng County</td></tr>
    <tr><td><code>140524</code></td><td>Shanxi</td><td>Jincheng</td><td>Lingchuan County</td></tr>
    <tr><td><code>140525</code></td><td>Shanxi</td><td>Jincheng</td><td>Zezhou County</td></tr>
    <tr><td><code>140581</code></td><td>Shanxi</td><td>Jincheng</td><td>Gaoping</td></tr>
    <tr class="level-city"><td><code>140600</code></td><td>Shanxi</td><td>Shuozhou</td><td></td></tr>
    <tr><td><code>140602</code></td><td>Shanxi</td><td>Shuozhou</td><td>Shuocheng District</td></tr>
    <tr><td><code>140603</code></td><td>Shanxi</td><td>Shuozhou</td><td>Pinglu District</td></tr>
    <tr><td><code>140621</code></td><td>Shanxi</td><td>Shuozhou</td><td>Shanyin County</td></tr>
    <tr><td><code>140622</code></td><td>Shanxi</td><td>Shuozhou</td><td>Ying County</td></tr>
    <tr><td><code>140623</code></td><td>Shanxi</td><td>Shuozhou</td><td>Youyu County</td></tr>
    <tr><td><code>140681</code></td><td>Shanxi</td><td>Shuozhou</td><td>Huairen</td></tr>
    <tr class="level-city"><td><code>140700</code></td><td>Shanxi</td><td>Jinzhong</td><td></td></tr>
    <tr><td><code>140702</code></td><td>Shanxi</td><td>Jinzhong</td><td>Yuci District</td></tr>
    <tr><td><code>140703</code></td><td>Shanxi</td><td>Jinzhong</td><td>Taigu District</td></tr>
    <tr><td><code>140721</code></td><td>Shanxi</td><td>Jinzhong</td><td>Yushe County</td></tr>
    <tr><td><code>140722</code></td><td>Shanxi</td><td>Jinzhong</td><td>Zuoquan County</td></tr>
    <tr><td><code>140723</code></td><td>Shanxi</td><td>Jinzhong</td><td>Heshun County</td></tr>
    <tr><td><code>140724</code></td><td>Shanxi</td><td>Jinzhong</td><td>Xiyang County</td></tr>
    <tr><td><code>140725</code></td><td>Shanxi</td><td>Jinzhong</td><td>Shouyang County</td></tr>
    <tr><td><code>140727</code></td><td>Shanxi</td><td>Jinzhong</td><td>Qi County</td></tr>
    <tr><td><code>140728</code></td><td>Shanxi</td><td>Jinzhong</td><td>Pingyao County</td></tr>
    <tr><td><code>140729</code></td><td>Shanxi</td><td>Jinzhong</td><td>Lingshi County</td></tr>
    <tr><td><code>140781</code></td><td>Shanxi</td><td>Jinzhong</td><td>Jiexiu</td></tr>
    <tr class="level-city"><td><code>140800</code></td><td>Shanxi</td><td>Yuncheng</td><td></td></tr>
    <tr><td><code>140802</code></td><td>Shanxi</td><td>Yuncheng</td><td>Yanhu District</td></tr>
    <tr><td><code>140821</code></td><td>Shanxi</td><td>Yuncheng</td><td>Linyi County</td></tr>
    <tr><td><code>140822</code></td><td>Shanxi</td><td>Yuncheng</td><td>Wanrong County</td></tr>
    <tr><td><code>140823</code></td><td>Shanxi</td><td>Yuncheng</td><td>Wenxi County</td></tr>
    <tr><td><code>140824</code></td><td>Shanxi</td><td>Yuncheng</td><td>Jishan County</td></tr>
    <tr><td><code>140825</code></td><td>Shanxi</td><td>Yuncheng</td><td>Xinjiang County</td></tr>
    <tr><td><code>140826</code></td><td>Shanxi</td><td>Yuncheng</td><td>Jiang County</td></tr>
    <tr><td><code>140827</code></td><td>Shanxi</td><td>Yuncheng</td><td>Yuanqu County</td></tr>
    <tr><td><code>140828</code></td><td>Shanxi</td><td>Yuncheng</td><td>Xia County</td></tr>
    <tr><td><code>140829</code></td><td>Shanxi</td><td>Yuncheng</td><td>Pinglu County</td></tr>
    <tr><td><code>140830</code></td><td>Shanxi</td><td>Yuncheng</td><td>Ruicheng County</td></tr>
    <tr><td><code>140881</code></td><td>Shanxi</td><td>Yuncheng</td><td>Yongji</td></tr>
    <tr><td><code>140882</code></td><td>Shanxi</td><td>Yuncheng</td><td>Hejin</td></tr>
    <tr class="level-city"><td><code>140900</code></td><td>Shanxi</td><td>Xinzhou</td><td></td></tr>
    <tr><td><code>140902</code></td><td>Shanxi</td><td>Xinzhou</td><td>Xinfu District</td></tr>
    <tr><td><code>140921</code></td><td>Shanxi</td><td>Xinzhou</td><td>Dingxiang County</td></tr>
    <tr><td><code>140922</code></td><td>Shanxi</td><td>Xinzhou</td><td>Wutai County</td></tr>
    <tr><td><code>140923</code></td><td>Shanxi</td><td>Xinzhou</td><td>Dai County</td></tr>
    <tr><td><code>140924</code></td><td>Shanxi</td><td>Xinzhou</td><td>Fanzhi County</td></tr>
    <tr><td><code>140925</code></td><td>Shanxi</td><td>Xinzhou</td><td>Ningwu County</td></tr>
    <tr><td><code>140926</code></td><td>Shanxi</td><td>Xinzhou</td><td>Jingle County</td></tr>
    <tr><td><code>140927</code></td><td>Shanxi</td><td>Xinzhou</td><td>Shenchi County</td></tr>
    <tr><td><code>140928</code></td><td>Shanxi</td><td>Xinzhou</td><td>Wuzhai County</td></tr>
    <tr><td><code>140929</code></td><td>Shanxi</td><td>Xinzhou</td><td>Kelan County</td></tr>
    <tr><td><code>140930</code></td><td>Shanxi</td><td>Xinzhou</td><td>Hequ County</td></tr>
    <tr><td><code>140931</code></td><td>Shanxi</td><td>Xinzhou</td><td>Baode County</td></tr>
    <tr><td><code>140932</code></td><td>Shanxi</td><td>Xinzhou</td><td>Pianguan County</td></tr>
    <tr><td><code>140981</code></td><td>Shanxi</td><td>Xinzhou</td><td>Yuanping</td></tr>
    <tr class="level-city"><td><code>141000</code></td><td>Shanxi</td><td>Linfen</td><td></td></tr>
    <tr><td><code>141002</code></td><td>Shanxi</td><td>Linfen</td><td>Yaodou District</td></tr>
    <tr><td><code>141021</code></td><td>Shanxi</td><td>Linfen</td><td>Quwo County</td></tr>
    <tr><td><code>141022</code></td><td>Shanxi</td><td>Linfen</td><td>Yicheng County</td></tr>
    <tr><td><code>141023</code></td><td>Shanxi</td><td>Linfen</td><td>Xiangfen County</td></tr>
    <tr><td><code>141024</code></td><td>Shanxi</td><td>Linfen</td><td>Hongdong County</td></tr>
    <tr><td><code>141025</code></td><td>Shanxi</td><td>Linfen</td><td>Gu County</td></tr>
    <tr><td><code>141026</code></td><td>Shanxi</td><td>Linfen</td><td>Anze County</td></tr>
    <tr><td><code>141027</code></td><td>Shanxi</td><td>Linfen</td><td>Fushan County</td></tr>
    <tr><td><code>141028</code></td><td>Shanxi</td><td>Linfen</td><td>Ji County</td></tr>
    <tr><td><code>141029</code></td><td>Shanxi</td><td>Linfen</td><td>Xiangning County</td></tr>
    <tr><td><code>141030</code></td><td>Shanxi</td><td>Linfen</td><td>Daning County</td></tr>
    <tr><td><code>141031</code></td><td>Shanxi</td><td>Linfen</td><td>Xi County</td></tr>
    <tr><td><code>141032</code></td><td>Shanxi</td><td>Linfen</td><td>Yonghe County</td></tr>
    <tr><td><code>141033</code></td><td>Shanxi</td><td>Linfen</td><td>Pu County</td></tr>
    <tr><td><code>141034</code></td><td>Shanxi</td><td>Linfen</td><td>Fenxi County</td></tr>
    <tr><td><code>141081</code></td><td>Shanxi</td><td>Linfen</td><td>Houma</td></tr>
    <tr><td><code>141082</code></td><td>Shanxi</td><td>Linfen</td><td>Huozhou</td></tr>
    <tr class="level-city"><td><code>141100</code></td><td>Shanxi</td><td>Lvliang</td><td></td></tr>
    <tr><td><code>141102</code></td><td>Shanxi</td><td>Lvliang</td><td>Lishi District</td></tr>
    <tr><td><code>141121</code></td><td>Shanxi</td><td>Lvliang</td><td>Wenshui County</td></tr>
    <tr><td><code>141122</code></td><td>Shanxi</td><td>Lvliang</td><td>Jiaocheng County</td></tr>
    <tr><td><code>141123</code></td><td>Shanxi</td><td>Lvliang</td><td>Xing County</td></tr>
    <tr><td><code>141124</code></td><td>Shanxi</td><td>Lvliang</td><td>Lin County</td></tr>
    <tr><td><code>141125</code></td><td>Shanxi</td><td>Lvliang</td><td>Liulin County</td></tr>
    <tr><td><code>141126</code></td><td>Shanxi</td><td>Lvliang</td><td>Shilou County</td></tr>
    <tr><td><code>141127</code></td><td>Shanxi</td><td>Lvliang</td><td>Lan County</td></tr>
    <tr><td><code>141128</code></td><td>Shanxi</td><td>Lvliang</td><td>Fangshan County</td></tr>
    <tr><td><code>141129</code></td><td>Shanxi</td><td>Lvliang</td><td>Zhongyang County</td></tr>
    <tr><td><code>141130</code></td><td>Shanxi</td><td>Lvliang</td><td>Jiaokou County</td></tr>
    <tr><td><code>141181</code></td><td>Shanxi</td><td>Lvliang</td><td>Xiaoyi</td></tr>
    <tr><td><code>141182</code></td><td>Shanxi</td><td>Lvliang</td><td>Fenyang</td></tr>
  </tbody>
</table>


### Inner Mongolia Autonomous Region (150000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>150000</code></td><td>Inner Mongolia</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>150100</code></td><td>Inner Mongolia</td><td>Hohhot</td><td></td></tr>
    <tr><td><code>150102</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Xincheng District</td></tr>
    <tr><td><code>150103</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Huimin District</td></tr>
    <tr><td><code>150104</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Yuquan District</td></tr>
    <tr><td><code>150105</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Saihan District</td></tr>
    <tr><td><code>150121</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Tumotezuo Banner</td></tr>
    <tr><td><code>150122</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Tuoketuo County</td></tr>
    <tr><td><code>150123</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Helinge'er County</td></tr>
    <tr><td><code>150124</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Qingshuihe County</td></tr>
    <tr><td><code>150125</code></td><td>Inner Mongolia</td><td>Hohhot</td><td>Wuchuan County</td></tr>
    <tr class="level-city"><td><code>150200</code></td><td>Inner Mongolia</td><td>Baotou</td><td></td></tr>
    <tr><td><code>150202</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Donghe District</td></tr>
    <tr><td><code>150203</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Kundoulun District</td></tr>
    <tr><td><code>150204</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Qingshan District</td></tr>
    <tr><td><code>150205</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Shiguai District</td></tr>
    <tr><td><code>150206</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Bayan Obo Mining District</td></tr>
    <tr><td><code>150207</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Jiuyuan District</td></tr>
    <tr><td><code>150221</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Tumoteyou Banner</td></tr>
    <tr><td><code>150222</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Guyang County</td></tr>
    <tr><td><code>150223</code></td><td>Inner Mongolia</td><td>Baotou</td><td>Da'erhanmaoming'anlianhe Banner</td></tr>
    <tr class="level-city"><td><code>150300</code></td><td>Inner Mongolia</td><td>Wuhai</td><td></td></tr>
    <tr><td><code>150302</code></td><td>Inner Mongolia</td><td>Wuhai</td><td>Haibowan District</td></tr>
    <tr><td><code>150303</code></td><td>Inner Mongolia</td><td>Wuhai</td><td>Hainan District</td></tr>
    <tr><td><code>150304</code></td><td>Inner Mongolia</td><td>Wuhai</td><td>Wuda District</td></tr>
    <tr class="level-city"><td><code>150400</code></td><td>Inner Mongolia</td><td>Chifeng</td><td></td></tr>
    <tr><td><code>150402</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Hongshan District</td></tr>
    <tr><td><code>150403</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Yuanbaoshan District</td></tr>
    <tr><td><code>150404</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Songshan District</td></tr>
    <tr><td><code>150421</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Aluke'erqin Banner</td></tr>
    <tr><td><code>150422</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Balinzuo Banner</td></tr>
    <tr><td><code>150423</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Balinyou Banner</td></tr>
    <tr><td><code>150424</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Linxi County</td></tr>
    <tr><td><code>150425</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Keshenketeng Banner</td></tr>
    <tr><td><code>150426</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Wengniute Banner</td></tr>
    <tr><td><code>150428</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Kalaqin Banner</td></tr>
    <tr><td><code>150429</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Ningcheng County</td></tr>
    <tr><td><code>150430</code></td><td>Inner Mongolia</td><td>Chifeng</td><td>Aohan Banner</td></tr>
    <tr class="level-city"><td><code>150500</code></td><td>Inner Mongolia</td><td>Tongliao</td><td></td></tr>
    <tr><td><code>150502</code></td><td>Inner Mongolia</td><td>Tongliao</td><td>Ke'erqin District</td></tr>
    <tr><td><code>150521</code></td><td>Inner Mongolia</td><td>Tongliao</td><td>Ke'erqinzuoyizhong Banner</td></tr>
    <tr><td><code>150522</code></td><td>Inner Mongolia</td><td>Tongliao</td><td>Ke'erqinzuoyihou Banner</td></tr>
    <tr><td><code>150523</code></td><td>Inner Mongolia</td><td>Tongliao</td><td>Kailu County</td></tr>
    <tr><td><code>150524</code></td><td>Inner Mongolia</td><td>Tongliao</td><td>Kulun Banner</td></tr>
    <tr><td><code>150525</code></td><td>Inner Mongolia</td><td>Tongliao</td><td>Naiman Banner</td></tr>
    <tr><td><code>150526</code></td><td>Inner Mongolia</td><td>Tongliao</td><td>Zhalute Banner</td></tr>
    <tr><td><code>150581</code></td><td>Inner Mongolia</td><td>Tongliao</td><td>Holingol</td></tr>
    <tr class="level-city"><td><code>150600</code></td><td>Inner Mongolia</td><td>Ordos</td><td></td></tr>
    <tr><td><code>150602</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Dongsheng District</td></tr>
    <tr><td><code>150603</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Kangbashen District</td></tr>
    <tr><td><code>150621</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Dalate Banner</td></tr>
    <tr><td><code>150622</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Zhunge'er Banner</td></tr>
    <tr><td><code>150623</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Etuokeqian Banner</td></tr>
    <tr><td><code>150624</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Etuoke Banner</td></tr>
    <tr><td><code>150625</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Hangjin Banner</td></tr>
    <tr><td><code>150626</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Wushen Banner</td></tr>
    <tr><td><code>150627</code></td><td>Inner Mongolia</td><td>Ordos</td><td>Yijinhuoluo Banner</td></tr>
    <tr class="level-city"><td><code>150700</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td></td></tr>
    <tr><td><code>150702</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Haila'er District</td></tr>
    <tr><td><code>150703</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Zhalainuo'er District</td></tr>
    <tr><td><code>150721</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Arong Banner</td></tr>
    <tr><td><code>150722</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Molidawa Daur Autonomous Banner</td></tr>
    <tr><td><code>150723</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Elunchun Autonomous Banner</td></tr>
    <tr><td><code>150724</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Ewenki Autonomous Banner</td></tr>
    <tr><td><code>150725</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Chenba'erhu Banner</td></tr>
    <tr><td><code>150726</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Xinba'erhuzuo Banner</td></tr>
    <tr><td><code>150727</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Xinba'erhuyou Banner</td></tr>
    <tr><td><code>150781</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Manzhouli</td></tr>
    <tr><td><code>150782</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Yakeshi</td></tr>
    <tr><td><code>150783</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Zalantun</td></tr>
    <tr><td><code>150784</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Ergun</td></tr>
    <tr><td><code>150785</code></td><td>Inner Mongolia</td><td>Hulunbuir</td><td>Genhe</td></tr>
    <tr class="level-city"><td><code>150800</code></td><td>Inner Mongolia</td><td>Bayannur</td><td></td></tr>
    <tr><td><code>150802</code></td><td>Inner Mongolia</td><td>Bayannur</td><td>Linhe District</td></tr>
    <tr><td><code>150821</code></td><td>Inner Mongolia</td><td>Bayannur</td><td>Wuyuan County</td></tr>
    <tr><td><code>150822</code></td><td>Inner Mongolia</td><td>Bayannur</td><td>Dengkou County</td></tr>
    <tr><td><code>150823</code></td><td>Inner Mongolia</td><td>Bayannur</td><td>Wulateqian Banner</td></tr>
    <tr><td><code>150824</code></td><td>Inner Mongolia</td><td>Bayannur</td><td>Wulatezhong Banner</td></tr>
    <tr><td><code>150825</code></td><td>Inner Mongolia</td><td>Bayannur</td><td>Wulatehou Banner</td></tr>
    <tr><td><code>150826</code></td><td>Inner Mongolia</td><td>Bayannur</td><td>Hangjinhou Banner</td></tr>
    <tr class="level-city"><td><code>150900</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td></td></tr>
    <tr><td><code>150902</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Jining District</td></tr>
    <tr><td><code>150921</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Zhuozi County</td></tr>
    <tr><td><code>150922</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Huade County</td></tr>
    <tr><td><code>150923</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Shangdou County</td></tr>
    <tr><td><code>150924</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Xinghe County</td></tr>
    <tr><td><code>150925</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Liangcheng County</td></tr>
    <tr><td><code>150926</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Chaha'eryouyiqian Banner</td></tr>
    <tr><td><code>150927</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Chaha'eryouyizhong Banner</td></tr>
    <tr><td><code>150928</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Chaha'eryouyihou Banner</td></tr>
    <tr><td><code>150929</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Siziwang Banner</td></tr>
    <tr><td><code>150981</code></td><td>Inner Mongolia</td><td>Ulanqab</td><td>Fengzhen</td></tr>
    <tr class="level-city"><td><code>152200</code></td><td>Inner Mongolia</td><td>Hinggan League</td><td></td></tr>
    <tr><td><code>152201</code></td><td>Inner Mongolia</td><td>Hinggan League</td><td>Ulanhot</td></tr>
    <tr><td><code>152202</code></td><td>Inner Mongolia</td><td>Hinggan League</td><td>A'ershan</td></tr>
    <tr><td><code>152221</code></td><td>Inner Mongolia</td><td>Hinggan League</td><td>Ke'erqinyouyiqian Banner</td></tr>
    <tr><td><code>152222</code></td><td>Inner Mongolia</td><td>Hinggan League</td><td>Ke'erqinyouyizhong Banner</td></tr>
    <tr><td><code>152223</code></td><td>Inner Mongolia</td><td>Hinggan League</td><td>Zhalaite Banner</td></tr>
    <tr><td><code>152224</code></td><td>Inner Mongolia</td><td>Hinggan League</td><td>Tuquan County</td></tr>
    <tr class="level-city"><td><code>152500</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td></td></tr>
    <tr><td><code>152501</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Erenhot</td></tr>
    <tr><td><code>152502</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Xilinhot</td></tr>
    <tr><td><code>152522</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Abaga Banner</td></tr>
    <tr><td><code>152523</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Sunitezuo Banner</td></tr>
    <tr><td><code>152524</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Suniteyou Banner</td></tr>
    <tr><td><code>152525</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Dongwuzhumuqin Banner</td></tr>
    <tr><td><code>152526</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Xiwuzhumuqin Banner</td></tr>
    <tr><td><code>152527</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Taipusi Banner</td></tr>
    <tr><td><code>152528</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Xianghuang Banner</td></tr>
    <tr><td><code>152529</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Zhengxiangbai Banner</td></tr>
    <tr><td><code>152530</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Zhenglan Banner</td></tr>
    <tr><td><code>152531</code></td><td>Inner Mongolia</td><td>Xilin Gol League</td><td>Duolun County</td></tr>
    <tr class="level-city"><td><code>152900</code></td><td>Inner Mongolia</td><td>Alxa League</td><td></td></tr>
    <tr><td><code>152921</code></td><td>Inner Mongolia</td><td>Alxa League</td><td>Alashanzuo Banner</td></tr>
    <tr><td><code>152922</code></td><td>Inner Mongolia</td><td>Alxa League</td><td>Alashanyou Banner</td></tr>
    <tr><td><code>152923</code></td><td>Inner Mongolia</td><td>Alxa League</td><td>Ejina Banner</td></tr>
  </tbody>
</table>


### Liaoning (210000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>210000</code></td><td>Liaoning</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>210100</code></td><td>Liaoning</td><td>Shenyang</td><td></td></tr>
    <tr><td><code>210102</code></td><td>Liaoning</td><td>Shenyang</td><td>Heping District</td></tr>
    <tr><td><code>210103</code></td><td>Liaoning</td><td>Shenyang</td><td>Shenhe District</td></tr>
    <tr><td><code>210104</code></td><td>Liaoning</td><td>Shenyang</td><td>Dadong District</td></tr>
    <tr><td><code>210105</code></td><td>Liaoning</td><td>Shenyang</td><td>Huanggu District</td></tr>
    <tr><td><code>210106</code></td><td>Liaoning</td><td>Shenyang</td><td>Tiexi District</td></tr>
    <tr><td><code>210111</code></td><td>Liaoning</td><td>Shenyang</td><td>Sujiatun District</td></tr>
    <tr><td><code>210112</code></td><td>Liaoning</td><td>Shenyang</td><td>Hunnan District</td></tr>
    <tr><td><code>210113</code></td><td>Liaoning</td><td>Shenyang</td><td>Shenbei New Area</td></tr>
    <tr><td><code>210114</code></td><td>Liaoning</td><td>Shenyang</td><td>Yuhong District</td></tr>
    <tr><td><code>210115</code></td><td>Liaoning</td><td>Shenyang</td><td>Liaozhong District</td></tr>
    <tr><td><code>210123</code></td><td>Liaoning</td><td>Shenyang</td><td>Kangping County</td></tr>
    <tr><td><code>210124</code></td><td>Liaoning</td><td>Shenyang</td><td>Faku County</td></tr>
    <tr><td><code>210181</code></td><td>Liaoning</td><td>Shenyang</td><td>Xinmin</td></tr>
    <tr class="level-city"><td><code>210200</code></td><td>Liaoning</td><td>Dalian</td><td></td></tr>
    <tr><td><code>210202</code></td><td>Liaoning</td><td>Dalian</td><td>Zhongshan District</td></tr>
    <tr><td><code>210203</code></td><td>Liaoning</td><td>Dalian</td><td>Xigang District</td></tr>
    <tr><td><code>210204</code></td><td>Liaoning</td><td>Dalian</td><td>Shahekou District</td></tr>
    <tr><td><code>210211</code></td><td>Liaoning</td><td>Dalian</td><td>Ganjingzi District</td></tr>
    <tr><td><code>210212</code></td><td>Liaoning</td><td>Dalian</td><td>Lvshunkou District</td></tr>
    <tr><td><code>210213</code></td><td>Liaoning</td><td>Dalian</td><td>Jinzhou District</td></tr>
    <tr><td><code>210214</code></td><td>Liaoning</td><td>Dalian</td><td>Pulandian District</td></tr>
    <tr><td><code>210224</code></td><td>Liaoning</td><td>Dalian</td><td>Zhanghai County</td></tr>
    <tr><td><code>210281</code></td><td>Liaoning</td><td>Dalian</td><td>Wafangdian</td></tr>
    <tr><td><code>210283</code></td><td>Liaoning</td><td>Dalian</td><td>Zhuanghe</td></tr>
    <tr class="level-city"><td><code>210300</code></td><td>Liaoning</td><td>Anshan</td><td></td></tr>
    <tr><td><code>210302</code></td><td>Liaoning</td><td>Anshan</td><td>Tiedong District</td></tr>
    <tr><td><code>210303</code></td><td>Liaoning</td><td>Anshan</td><td>Tiexi District</td></tr>
    <tr><td><code>210304</code></td><td>Liaoning</td><td>Anshan</td><td>Lishan District</td></tr>
    <tr><td><code>210311</code></td><td>Liaoning</td><td>Anshan</td><td>Qianshan District</td></tr>
    <tr><td><code>210321</code></td><td>Liaoning</td><td>Anshan</td><td>Tai'an County</td></tr>
    <tr><td><code>210323</code></td><td>Liaoning</td><td>Anshan</td><td>Xiuyan Manchu Autonomous County</td></tr>
    <tr><td><code>210381</code></td><td>Liaoning</td><td>Anshan</td><td>Haicheng</td></tr>
    <tr class="level-city"><td><code>210400</code></td><td>Liaoning</td><td>Fushun</td><td></td></tr>
    <tr><td><code>210402</code></td><td>Liaoning</td><td>Fushun</td><td>Xinfu District</td></tr>
    <tr><td><code>210403</code></td><td>Liaoning</td><td>Fushun</td><td>Dongzhou District</td></tr>
    <tr><td><code>210404</code></td><td>Liaoning</td><td>Fushun</td><td>Wanghua District</td></tr>
    <tr><td><code>210411</code></td><td>Liaoning</td><td>Fushun</td><td>Shuncheng District</td></tr>
    <tr><td><code>210421</code></td><td>Liaoning</td><td>Fushun</td><td>Fushun County</td></tr>
    <tr><td><code>210422</code></td><td>Liaoning</td><td>Fushun</td><td>Xinbin Manchu Autonomous County</td></tr>
    <tr><td><code>210423</code></td><td>Liaoning</td><td>Fushun</td><td>Qingyuan Manchu Autonomous County</td></tr>
    <tr class="level-city"><td><code>210500</code></td><td>Liaoning</td><td>Benxi</td><td></td></tr>
    <tr><td><code>210502</code></td><td>Liaoning</td><td>Benxi</td><td>Pingshan District</td></tr>
    <tr><td><code>210503</code></td><td>Liaoning</td><td>Benxi</td><td>Xihu District</td></tr>
    <tr><td><code>210504</code></td><td>Liaoning</td><td>Benxi</td><td>Mingshan District</td></tr>
    <tr><td><code>210505</code></td><td>Liaoning</td><td>Benxi</td><td>Nanfen District</td></tr>
    <tr><td><code>210521</code></td><td>Liaoning</td><td>Benxi</td><td>Benxi Manchu Autonomous County</td></tr>
    <tr><td><code>210522</code></td><td>Liaoning</td><td>Benxi</td><td>Huanren Manchu Autonomous County</td></tr>
    <tr class="level-city"><td><code>210600</code></td><td>Liaoning</td><td>Dandong</td><td></td></tr>
    <tr><td><code>210602</code></td><td>Liaoning</td><td>Dandong</td><td>Yuanbao District</td></tr>
    <tr><td><code>210603</code></td><td>Liaoning</td><td>Dandong</td><td>Zhenxing District</td></tr>
    <tr><td><code>210604</code></td><td>Liaoning</td><td>Dandong</td><td>Zhen'an District</td></tr>
    <tr><td><code>210624</code></td><td>Liaoning</td><td>Dandong</td><td>Kuandian Manchu Autonomous County</td></tr>
    <tr><td><code>210681</code></td><td>Liaoning</td><td>Dandong</td><td>Donggang</td></tr>
    <tr><td><code>210682</code></td><td>Liaoning</td><td>Dandong</td><td>Fengcheng</td></tr>
    <tr class="level-city"><td><code>210700</code></td><td>Liaoning</td><td>Jinzhou</td><td></td></tr>
    <tr><td><code>210702</code></td><td>Liaoning</td><td>Jinzhou</td><td>Guta District</td></tr>
    <tr><td><code>210703</code></td><td>Liaoning</td><td>Jinzhou</td><td>Linghe District</td></tr>
    <tr><td><code>210711</code></td><td>Liaoning</td><td>Jinzhou</td><td>Taihe District</td></tr>
    <tr><td><code>210726</code></td><td>Liaoning</td><td>Jinzhou</td><td>Heishan County</td></tr>
    <tr><td><code>210727</code></td><td>Liaoning</td><td>Jinzhou</td><td>Yi County</td></tr>
    <tr><td><code>210781</code></td><td>Liaoning</td><td>Jinzhou</td><td>Linghai</td></tr>
    <tr><td><code>210782</code></td><td>Liaoning</td><td>Jinzhou</td><td>Beizhen</td></tr>
    <tr class="level-city"><td><code>210800</code></td><td>Liaoning</td><td>Yingkou</td><td></td></tr>
    <tr><td><code>210802</code></td><td>Liaoning</td><td>Yingkou</td><td>Zhanqian District</td></tr>
    <tr><td><code>210803</code></td><td>Liaoning</td><td>Yingkou</td><td>Xishi District</td></tr>
    <tr><td><code>210804</code></td><td>Liaoning</td><td>Yingkou</td><td>Bayuquan District</td></tr>
    <tr><td><code>210811</code></td><td>Liaoning</td><td>Yingkou</td><td>Laobian District</td></tr>
    <tr><td><code>210881</code></td><td>Liaoning</td><td>Yingkou</td><td>Gaizhou</td></tr>
    <tr><td><code>210882</code></td><td>Liaoning</td><td>Yingkou</td><td>Dashiqiao</td></tr>
    <tr class="level-city"><td><code>210900</code></td><td>Liaoning</td><td>Fuxin</td><td></td></tr>
    <tr><td><code>210902</code></td><td>Liaoning</td><td>Fuxin</td><td>Haizhou District</td></tr>
    <tr><td><code>210903</code></td><td>Liaoning</td><td>Fuxin</td><td>Xinqiu District</td></tr>
    <tr><td><code>210904</code></td><td>Liaoning</td><td>Fuxin</td><td>Taiping District</td></tr>
    <tr><td><code>210905</code></td><td>Liaoning</td><td>Fuxin</td><td>Qinghemen District</td></tr>
    <tr><td><code>210911</code></td><td>Liaoning</td><td>Fuxin</td><td>Xihe District</td></tr>
    <tr><td><code>210921</code></td><td>Liaoning</td><td>Fuxin</td><td>Fuxin Mongol Autonomous County</td></tr>
    <tr><td><code>210922</code></td><td>Liaoning</td><td>Fuxin</td><td>Zhangwu County</td></tr>
    <tr class="level-city"><td><code>211000</code></td><td>Liaoning</td><td>Liaoyang</td><td></td></tr>
    <tr><td><code>211002</code></td><td>Liaoning</td><td>Liaoyang</td><td>Baita District</td></tr>
    <tr><td><code>211003</code></td><td>Liaoning</td><td>Liaoyang</td><td>Wensheng District</td></tr>
    <tr><td><code>211004</code></td><td>Liaoning</td><td>Liaoyang</td><td>Hongwei District</td></tr>
    <tr><td><code>211005</code></td><td>Liaoning</td><td>Liaoyang</td><td>Gongzhangling District</td></tr>
    <tr><td><code>211011</code></td><td>Liaoning</td><td>Liaoyang</td><td>Taizihe District</td></tr>
    <tr><td><code>211021</code></td><td>Liaoning</td><td>Liaoyang</td><td>Liaoyang County</td></tr>
    <tr><td><code>211081</code></td><td>Liaoning</td><td>Liaoyang</td><td>Dengta</td></tr>
    <tr class="level-city"><td><code>211100</code></td><td>Liaoning</td><td>Panjin</td><td></td></tr>
    <tr><td><code>211102</code></td><td>Liaoning</td><td>Panjin</td><td>Shuangtaizi District</td></tr>
    <tr><td><code>211103</code></td><td>Liaoning</td><td>Panjin</td><td>Xinglongtai District</td></tr>
    <tr><td><code>211104</code></td><td>Liaoning</td><td>Panjin</td><td>Dawa District</td></tr>
    <tr><td><code>211122</code></td><td>Liaoning</td><td>Panjin</td><td>Panshan County</td></tr>
    <tr class="level-city"><td><code>211200</code></td><td>Liaoning</td><td>Tieling</td><td></td></tr>
    <tr><td><code>211202</code></td><td>Liaoning</td><td>Tieling</td><td>Yinzhou District</td></tr>
    <tr><td><code>211204</code></td><td>Liaoning</td><td>Tieling</td><td>Qinghe District</td></tr>
    <tr><td><code>211221</code></td><td>Liaoning</td><td>Tieling</td><td>Tieling County</td></tr>
    <tr><td><code>211223</code></td><td>Liaoning</td><td>Tieling</td><td>Xifeng County</td></tr>
    <tr><td><code>211224</code></td><td>Liaoning</td><td>Tieling</td><td>Changtu County</td></tr>
    <tr><td><code>211281</code></td><td>Liaoning</td><td>Tieling</td><td>Diaobingshan</td></tr>
    <tr><td><code>211282</code></td><td>Liaoning</td><td>Tieling</td><td>Kaiyuan</td></tr>
    <tr class="level-city"><td><code>211300</code></td><td>Liaoning</td><td>Chaoyang</td><td></td></tr>
    <tr><td><code>211302</code></td><td>Liaoning</td><td>Chaoyang</td><td>Shuangta District</td></tr>
    <tr><td><code>211303</code></td><td>Liaoning</td><td>Chaoyang</td><td>Longcheng District</td></tr>
    <tr><td><code>211321</code></td><td>Liaoning</td><td>Chaoyang</td><td>Chaoyang County</td></tr>
    <tr><td><code>211322</code></td><td>Liaoning</td><td>Chaoyang</td><td>Jianping County</td></tr>
    <tr><td><code>211324</code></td><td>Liaoning</td><td>Chaoyang</td><td>Kalaqinzuoyi Mongol Autonomous County</td></tr>
    <tr><td><code>211381</code></td><td>Liaoning</td><td>Chaoyang</td><td>Beipiao</td></tr>
    <tr><td><code>211382</code></td><td>Liaoning</td><td>Chaoyang</td><td>Lingyuan</td></tr>
    <tr class="level-city"><td><code>211400</code></td><td>Liaoning</td><td>Huludao</td><td></td></tr>
    <tr><td><code>211402</code></td><td>Liaoning</td><td>Huludao</td><td>Lianshan District</td></tr>
    <tr><td><code>211403</code></td><td>Liaoning</td><td>Huludao</td><td>Longgang District</td></tr>
    <tr><td><code>211404</code></td><td>Liaoning</td><td>Huludao</td><td>Nanpiao District</td></tr>
    <tr><td><code>211421</code></td><td>Liaoning</td><td>Huludao</td><td>Suizhong County</td></tr>
    <tr><td><code>211422</code></td><td>Liaoning</td><td>Huludao</td><td>Jianchang County</td></tr>
    <tr><td><code>211481</code></td><td>Liaoning</td><td>Huludao</td><td>Xingcheng</td></tr>
  </tbody>
</table>


### Jilin (220000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>220000</code></td><td>Jilin</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>220100</code></td><td>Jilin</td><td>Changchun</td><td></td></tr>
    <tr><td><code>220102</code></td><td>Jilin</td><td>Changchun</td><td>Nanguan District</td></tr>
    <tr><td><code>220103</code></td><td>Jilin</td><td>Changchun</td><td>Kuancheng District</td></tr>
    <tr><td><code>220104</code></td><td>Jilin</td><td>Changchun</td><td>Chaoyang District</td></tr>
    <tr><td><code>220105</code></td><td>Jilin</td><td>Changchun</td><td>Erdao District</td></tr>
    <tr><td><code>220106</code></td><td>Jilin</td><td>Changchun</td><td>Lvyuan District</td></tr>
    <tr><td><code>220112</code></td><td>Jilin</td><td>Changchun</td><td>Shuangyang District</td></tr>
    <tr><td><code>220113</code></td><td>Jilin</td><td>Changchun</td><td>Jiutai District</td></tr>
    <tr><td><code>220122</code></td><td>Jilin</td><td>Changchun</td><td>Nong'an County</td></tr>
    <tr><td><code>220182</code></td><td>Jilin</td><td>Changchun</td><td>Yushu</td></tr>
    <tr><td><code>220183</code></td><td>Jilin</td><td>Changchun</td><td>Dehui</td></tr>
    <tr><td><code>220184</code></td><td>Jilin</td><td>Changchun</td><td>Gongzhuling</td></tr>
    <tr class="level-city"><td><code>220200</code></td><td>Jilin</td><td>Jilin</td><td></td></tr>
    <tr><td><code>220202</code></td><td>Jilin</td><td>Jilin</td><td>Changyi District</td></tr>
    <tr><td><code>220203</code></td><td>Jilin</td><td>Jilin</td><td>Longtan District</td></tr>
    <tr><td><code>220204</code></td><td>Jilin</td><td>Jilin</td><td>Chuanying District</td></tr>
    <tr><td><code>220211</code></td><td>Jilin</td><td>Jilin</td><td>Fengman District</td></tr>
    <tr><td><code>220221</code></td><td>Jilin</td><td>Jilin</td><td>Yongji County</td></tr>
    <tr><td><code>220281</code></td><td>Jilin</td><td>Jilin</td><td>Jiaohe</td></tr>
    <tr><td><code>220282</code></td><td>Jilin</td><td>Jilin</td><td>Huadian</td></tr>
    <tr><td><code>220283</code></td><td>Jilin</td><td>Jilin</td><td>Shulan</td></tr>
    <tr><td><code>220284</code></td><td>Jilin</td><td>Jilin</td><td>Panshi</td></tr>
    <tr class="level-city"><td><code>220300</code></td><td>Jilin</td><td>Siping</td><td></td></tr>
    <tr><td><code>220302</code></td><td>Jilin</td><td>Siping</td><td>Tiexi District</td></tr>
    <tr><td><code>220303</code></td><td>Jilin</td><td>Siping</td><td>Tiedong District</td></tr>
    <tr><td><code>220322</code></td><td>Jilin</td><td>Siping</td><td>Lishu County</td></tr>
    <tr><td><code>220323</code></td><td>Jilin</td><td>Siping</td><td>Yitong Manchu Autonomous County</td></tr>
    <tr><td><code>220382</code></td><td>Jilin</td><td>Siping</td><td>Shuangliao</td></tr>
    <tr class="level-city"><td><code>220400</code></td><td>Jilin</td><td>Liaoyuan</td><td></td></tr>
    <tr><td><code>220402</code></td><td>Jilin</td><td>Liaoyuan</td><td>Longshan District</td></tr>
    <tr><td><code>220403</code></td><td>Jilin</td><td>Liaoyuan</td><td>Xi'an District</td></tr>
    <tr><td><code>220421</code></td><td>Jilin</td><td>Liaoyuan</td><td>Dongfeng County</td></tr>
    <tr><td><code>220422</code></td><td>Jilin</td><td>Liaoyuan</td><td>Dongliao County</td></tr>
    <tr class="level-city"><td><code>220500</code></td><td>Jilin</td><td>Tonghua</td><td></td></tr>
    <tr><td><code>220502</code></td><td>Jilin</td><td>Tonghua</td><td>Dongchang District</td></tr>
    <tr><td><code>220503</code></td><td>Jilin</td><td>Tonghua</td><td>Erdaojiang District</td></tr>
    <tr><td><code>220521</code></td><td>Jilin</td><td>Tonghua</td><td>Tonghua County</td></tr>
    <tr><td><code>220523</code></td><td>Jilin</td><td>Tonghua</td><td>Huinan County</td></tr>
    <tr><td><code>220524</code></td><td>Jilin</td><td>Tonghua</td><td>Liuhe County</td></tr>
    <tr><td><code>220581</code></td><td>Jilin</td><td>Tonghua</td><td>Meihekou</td></tr>
    <tr><td><code>220582</code></td><td>Jilin</td><td>Tonghua</td><td>Ji'an</td></tr>
    <tr class="level-city"><td><code>220600</code></td><td>Jilin</td><td>Baishan</td><td></td></tr>
    <tr><td><code>220602</code></td><td>Jilin</td><td>Baishan</td><td>Hunjiang District</td></tr>
    <tr><td><code>220605</code></td><td>Jilin</td><td>Baishan</td><td>Jiangyuan District</td></tr>
    <tr><td><code>220621</code></td><td>Jilin</td><td>Baishan</td><td>Fusong County</td></tr>
    <tr><td><code>220622</code></td><td>Jilin</td><td>Baishan</td><td>Jingyu County</td></tr>
    <tr><td><code>220623</code></td><td>Jilin</td><td>Baishan</td><td>Changbai Korean Autonomous County</td></tr>
    <tr><td><code>220681</code></td><td>Jilin</td><td>Baishan</td><td>Linjiang</td></tr>
    <tr class="level-city"><td><code>220700</code></td><td>Jilin</td><td>Songyuan</td><td></td></tr>
    <tr><td><code>220702</code></td><td>Jilin</td><td>Songyuan</td><td>Ningjiang District</td></tr>
    <tr><td><code>220721</code></td><td>Jilin</td><td>Songyuan</td><td>Qianguo'erluosi Mongol Autonomous County</td></tr>
    <tr><td><code>220722</code></td><td>Jilin</td><td>Songyuan</td><td>Zhangling County</td></tr>
    <tr><td><code>220723</code></td><td>Jilin</td><td>Songyuan</td><td>Qian'an County</td></tr>
    <tr><td><code>220781</code></td><td>Jilin</td><td>Songyuan</td><td>Fuyu</td></tr>
    <tr class="level-city"><td><code>220800</code></td><td>Jilin</td><td>Baicheng</td><td></td></tr>
    <tr><td><code>220802</code></td><td>Jilin</td><td>Baicheng</td><td>Taobei District</td></tr>
    <tr><td><code>220821</code></td><td>Jilin</td><td>Baicheng</td><td>Zhenlai County</td></tr>
    <tr><td><code>220822</code></td><td>Jilin</td><td>Baicheng</td><td>Tongyu County</td></tr>
    <tr><td><code>220881</code></td><td>Jilin</td><td>Baicheng</td><td>Taonan</td></tr>
    <tr><td><code>220882</code></td><td>Jilin</td><td>Baicheng</td><td>Da'an</td></tr>
    <tr class="level-city"><td><code>222400</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>222401</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td>Yanji</td></tr>
    <tr><td><code>222402</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td>Tumen</td></tr>
    <tr><td><code>222403</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td>Dunhua</td></tr>
    <tr><td><code>222404</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td>Huichun</td></tr>
    <tr><td><code>222405</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td>Longjing</td></tr>
    <tr><td><code>222406</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td>Helong</td></tr>
    <tr><td><code>222424</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td>Wangqing County</td></tr>
    <tr><td><code>222426</code></td><td>Jilin</td><td>Yanbian Korean Autonomous Prefecture</td><td>Antu County</td></tr>
  </tbody>
</table>


### Heilongjiang (230000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>230000</code></td><td>Heilongjiang</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>230100</code></td><td>Heilongjiang</td><td>Harbin</td><td></td></tr>
    <tr><td><code>230102</code></td><td>Heilongjiang</td><td>Harbin</td><td>Daoli District</td></tr>
    <tr><td><code>230103</code></td><td>Heilongjiang</td><td>Harbin</td><td>Nangang District</td></tr>
    <tr><td><code>230104</code></td><td>Heilongjiang</td><td>Harbin</td><td>Daowai District</td></tr>
    <tr><td><code>230108</code></td><td>Heilongjiang</td><td>Harbin</td><td>Pingfang District</td></tr>
    <tr><td><code>230109</code></td><td>Heilongjiang</td><td>Harbin</td><td>Songbei District</td></tr>
    <tr><td><code>230110</code></td><td>Heilongjiang</td><td>Harbin</td><td>Xiangfang District</td></tr>
    <tr><td><code>230111</code></td><td>Heilongjiang</td><td>Harbin</td><td>Hulan District</td></tr>
    <tr><td><code>230112</code></td><td>Heilongjiang</td><td>Harbin</td><td>Acheng District</td></tr>
    <tr><td><code>230113</code></td><td>Heilongjiang</td><td>Harbin</td><td>Shuangcheng District</td></tr>
    <tr><td><code>230123</code></td><td>Heilongjiang</td><td>Harbin</td><td>Yilan County</td></tr>
    <tr><td><code>230124</code></td><td>Heilongjiang</td><td>Harbin</td><td>Fangzheng County</td></tr>
    <tr><td><code>230125</code></td><td>Heilongjiang</td><td>Harbin</td><td>Bin County</td></tr>
    <tr><td><code>230126</code></td><td>Heilongjiang</td><td>Harbin</td><td>Bayan County</td></tr>
    <tr><td><code>230127</code></td><td>Heilongjiang</td><td>Harbin</td><td>Mulan County</td></tr>
    <tr><td><code>230128</code></td><td>Heilongjiang</td><td>Harbin</td><td>Tonghe County</td></tr>
    <tr><td><code>230129</code></td><td>Heilongjiang</td><td>Harbin</td><td>Yanshou County</td></tr>
    <tr><td><code>230183</code></td><td>Heilongjiang</td><td>Harbin</td><td>Shangzhi</td></tr>
    <tr><td><code>230184</code></td><td>Heilongjiang</td><td>Harbin</td><td>Wuchang</td></tr>
    <tr class="level-city"><td><code>230200</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td></td></tr>
    <tr><td><code>230202</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Longsha District</td></tr>
    <tr><td><code>230203</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Jianhua District</td></tr>
    <tr><td><code>230204</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Tiefeng District</td></tr>
    <tr><td><code>230205</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Ang'angxi District</td></tr>
    <tr><td><code>230206</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Fula'erji District</td></tr>
    <tr><td><code>230207</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Nianzishan District</td></tr>
    <tr><td><code>230208</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Meilisidawo'erzu District</td></tr>
    <tr><td><code>230221</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Longjiang County</td></tr>
    <tr><td><code>230223</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Yi'an County</td></tr>
    <tr><td><code>230224</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Tailai County</td></tr>
    <tr><td><code>230225</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Gannan County</td></tr>
    <tr><td><code>230227</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Fuyu County</td></tr>
    <tr><td><code>230229</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Keshan County</td></tr>
    <tr><td><code>230230</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Kedong County</td></tr>
    <tr><td><code>230231</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Baiquan County</td></tr>
    <tr><td><code>230281</code></td><td>Heilongjiang</td><td>Qiqiha'er</td><td>Nehe</td></tr>
    <tr class="level-city"><td><code>230300</code></td><td>Heilongjiang</td><td>Jixi</td><td></td></tr>
    <tr><td><code>230302</code></td><td>Heilongjiang</td><td>Jixi</td><td>Jiguan District</td></tr>
    <tr><td><code>230303</code></td><td>Heilongjiang</td><td>Jixi</td><td>Hengshan District</td></tr>
    <tr><td><code>230304</code></td><td>Heilongjiang</td><td>Jixi</td><td>Didao District</td></tr>
    <tr><td><code>230305</code></td><td>Heilongjiang</td><td>Jixi</td><td>Lishu District</td></tr>
    <tr><td><code>230306</code></td><td>Heilongjiang</td><td>Jixi</td><td>Chengzihe District</td></tr>
    <tr><td><code>230307</code></td><td>Heilongjiang</td><td>Jixi</td><td>Mashan District</td></tr>
    <tr><td><code>230321</code></td><td>Heilongjiang</td><td>Jixi</td><td>Jidong County</td></tr>
    <tr><td><code>230381</code></td><td>Heilongjiang</td><td>Jixi</td><td>Hulin</td></tr>
    <tr><td><code>230382</code></td><td>Heilongjiang</td><td>Jixi</td><td>Mishan</td></tr>
    <tr class="level-city"><td><code>230400</code></td><td>Heilongjiang</td><td>Hegang</td><td></td></tr>
    <tr><td><code>230402</code></td><td>Heilongjiang</td><td>Hegang</td><td>Xiangyang District</td></tr>
    <tr><td><code>230403</code></td><td>Heilongjiang</td><td>Hegang</td><td>Gongnong District</td></tr>
    <tr><td><code>230404</code></td><td>Heilongjiang</td><td>Hegang</td><td>Nanshan District</td></tr>
    <tr><td><code>230405</code></td><td>Heilongjiang</td><td>Hegang</td><td>Xing'an District</td></tr>
    <tr><td><code>230406</code></td><td>Heilongjiang</td><td>Hegang</td><td>Dongshan District</td></tr>
    <tr><td><code>230407</code></td><td>Heilongjiang</td><td>Hegang</td><td>Xingshan District</td></tr>
    <tr><td><code>230421</code></td><td>Heilongjiang</td><td>Hegang</td><td>Luobei County</td></tr>
    <tr><td><code>230422</code></td><td>Heilongjiang</td><td>Hegang</td><td>Suibin County</td></tr>
    <tr class="level-city"><td><code>230500</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td></td></tr>
    <tr><td><code>230502</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td>Jianshan District</td></tr>
    <tr><td><code>230503</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td>Lingdong District</td></tr>
    <tr><td><code>230505</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td>Sifangtai District</td></tr>
    <tr><td><code>230506</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td>Baoshan District</td></tr>
    <tr><td><code>230521</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td>Jixian County</td></tr>
    <tr><td><code>230522</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td>Youyi County</td></tr>
    <tr><td><code>230523</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td>Baoqing County</td></tr>
    <tr><td><code>230524</code></td><td>Heilongjiang</td><td>Shuangyashan</td><td>Raohe County</td></tr>
    <tr class="level-city"><td><code>230600</code></td><td>Heilongjiang</td><td>Daqing</td><td></td></tr>
    <tr><td><code>230602</code></td><td>Heilongjiang</td><td>Daqing</td><td>Sa'ertu District</td></tr>
    <tr><td><code>230603</code></td><td>Heilongjiang</td><td>Daqing</td><td>Longfeng District</td></tr>
    <tr><td><code>230604</code></td><td>Heilongjiang</td><td>Daqing</td><td>Ranghulu District</td></tr>
    <tr><td><code>230605</code></td><td>Heilongjiang</td><td>Daqing</td><td>Honggang District</td></tr>
    <tr><td><code>230606</code></td><td>Heilongjiang</td><td>Daqing</td><td>Datong District</td></tr>
    <tr><td><code>230621</code></td><td>Heilongjiang</td><td>Daqing</td><td>Zhaozhou County</td></tr>
    <tr><td><code>230622</code></td><td>Heilongjiang</td><td>Daqing</td><td>Zhaoyuan County</td></tr>
    <tr><td><code>230623</code></td><td>Heilongjiang</td><td>Daqing</td><td>Lindian County</td></tr>
    <tr><td><code>230624</code></td><td>Heilongjiang</td><td>Daqing</td><td>Du'erbote Mongol Autonomous County</td></tr>
    <tr class="level-city"><td><code>230700</code></td><td>Heilongjiang</td><td>Yichun</td><td></td></tr>
    <tr><td><code>230717</code></td><td>Heilongjiang</td><td>Yichun</td><td>Yimei District</td></tr>
    <tr><td><code>230718</code></td><td>Heilongjiang</td><td>Yichun</td><td>Wucui District</td></tr>
    <tr><td><code>230719</code></td><td>Heilongjiang</td><td>Yichun</td><td>Youhao District</td></tr>
    <tr><td><code>230722</code></td><td>Heilongjiang</td><td>Yichun</td><td>Jiayin County</td></tr>
    <tr><td><code>230723</code></td><td>Heilongjiang</td><td>Yichun</td><td>Tangwang County</td></tr>
    <tr><td><code>230724</code></td><td>Heilongjiang</td><td>Yichun</td><td>Fenglin County</td></tr>
    <tr><td><code>230725</code></td><td>Heilongjiang</td><td>Yichun</td><td>Daqingshan County</td></tr>
    <tr><td><code>230726</code></td><td>Heilongjiang</td><td>Yichun</td><td>Nancha County</td></tr>
    <tr><td><code>230751</code></td><td>Heilongjiang</td><td>Yichun</td><td>Jin Forestry District</td></tr>
    <tr><td><code>230781</code></td><td>Heilongjiang</td><td>Yichun</td><td>Tieli</td></tr>
    <tr class="level-city"><td><code>230800</code></td><td>Heilongjiang</td><td>Jiamusi</td><td></td></tr>
    <tr><td><code>230803</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Xiangyang District</td></tr>
    <tr><td><code>230804</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Qianjin District</td></tr>
    <tr><td><code>230805</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Dongfeng District</td></tr>
    <tr><td><code>230811</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Jiaoqu District</td></tr>
    <tr><td><code>230822</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Huanan County</td></tr>
    <tr><td><code>230826</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Huachuan County</td></tr>
    <tr><td><code>230828</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Tangyuan County</td></tr>
    <tr><td><code>230881</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Tongjiang</td></tr>
    <tr><td><code>230882</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Fujin</td></tr>
    <tr><td><code>230883</code></td><td>Heilongjiang</td><td>Jiamusi</td><td>Fuyuan</td></tr>
    <tr class="level-city"><td><code>230900</code></td><td>Heilongjiang</td><td>Qitaihe</td><td></td></tr>
    <tr><td><code>230902</code></td><td>Heilongjiang</td><td>Qitaihe</td><td>Xinxing District</td></tr>
    <tr><td><code>230903</code></td><td>Heilongjiang</td><td>Qitaihe</td><td>Taoshan District</td></tr>
    <tr><td><code>230904</code></td><td>Heilongjiang</td><td>Qitaihe</td><td>Qiezihe District</td></tr>
    <tr><td><code>230921</code></td><td>Heilongjiang</td><td>Qitaihe</td><td>Boli County</td></tr>
    <tr class="level-city"><td><code>231000</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td></td></tr>
    <tr><td><code>231002</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Dong'an District</td></tr>
    <tr><td><code>231003</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Yangming District</td></tr>
    <tr><td><code>231004</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Aimin District</td></tr>
    <tr><td><code>231005</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Xi'an District</td></tr>
    <tr><td><code>231025</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Linkou County</td></tr>
    <tr><td><code>231081</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Suifenhe</td></tr>
    <tr><td><code>231083</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Hailin</td></tr>
    <tr><td><code>231084</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Ning'an</td></tr>
    <tr><td><code>231085</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Muleng</td></tr>
    <tr><td><code>231086</code></td><td>Heilongjiang</td><td>Mudanjiang</td><td>Dongning</td></tr>
    <tr class="level-city"><td><code>231100</code></td><td>Heilongjiang</td><td>Heihe</td><td></td></tr>
    <tr><td><code>231102</code></td><td>Heilongjiang</td><td>Heihe</td><td>Aihui District</td></tr>
    <tr><td><code>231123</code></td><td>Heilongjiang</td><td>Heihe</td><td>Xunke County</td></tr>
    <tr><td><code>231124</code></td><td>Heilongjiang</td><td>Heihe</td><td>Sunwu County</td></tr>
    <tr><td><code>231181</code></td><td>Heilongjiang</td><td>Heihe</td><td>Bei'an</td></tr>
    <tr><td><code>231182</code></td><td>Heilongjiang</td><td>Heihe</td><td>Wudalianchi</td></tr>
    <tr><td><code>231183</code></td><td>Heilongjiang</td><td>Heihe</td><td>Nenjiang</td></tr>
    <tr class="level-city"><td><code>231200</code></td><td>Heilongjiang</td><td>Suihua</td><td></td></tr>
    <tr><td><code>231202</code></td><td>Heilongjiang</td><td>Suihua</td><td>Bei Forestry District</td></tr>
    <tr><td><code>231221</code></td><td>Heilongjiang</td><td>Suihua</td><td>Wangkui County</td></tr>
    <tr><td><code>231222</code></td><td>Heilongjiang</td><td>Suihua</td><td>Lanxi County</td></tr>
    <tr><td><code>231223</code></td><td>Heilongjiang</td><td>Suihua</td><td>Qinggang County</td></tr>
    <tr><td><code>231224</code></td><td>Heilongjiang</td><td>Suihua</td><td>Qing'an County</td></tr>
    <tr><td><code>231225</code></td><td>Heilongjiang</td><td>Suihua</td><td>Mingshui County</td></tr>
    <tr><td><code>231226</code></td><td>Heilongjiang</td><td>Suihua</td><td>Suileng County</td></tr>
    <tr><td><code>231281</code></td><td>Heilongjiang</td><td>Suihua</td><td>Anda</td></tr>
    <tr><td><code>231282</code></td><td>Heilongjiang</td><td>Suihua</td><td>Zhaodong</td></tr>
    <tr><td><code>231283</code></td><td>Heilongjiang</td><td>Suihua</td><td>Hailun</td></tr>
    <tr class="level-city"><td><code>232700</code></td><td>Heilongjiang</td><td>Daxing'anling Prefecture</td><td></td></tr>
    <tr><td><code>232701</code></td><td>Heilongjiang</td><td>Daxing'anling Prefecture</td><td>Mohe</td></tr>
    <tr><td><code>232721</code></td><td>Heilongjiang</td><td>Daxing'anling Prefecture</td><td>Huma County</td></tr>
    <tr><td><code>232722</code></td><td>Heilongjiang</td><td>Daxing'anling Prefecture</td><td>Tahe County</td></tr>
  </tbody>
</table>


### Shanghai (310000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>310000</code></td><td>Shanghai</td><td></td><td></td></tr>
    <tr><td><code>310101</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Huangpu District</td></tr>
    <tr><td><code>310104</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Xuhui District</td></tr>
    <tr><td><code>310105</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Zhangning District</td></tr>
    <tr><td><code>310106</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Jing'an District</td></tr>
    <tr><td><code>310107</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Putuo District</td></tr>
    <tr><td><code>310109</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Hongkou District</td></tr>
    <tr><td><code>310110</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Yangpu District</td></tr>
    <tr><td><code>310112</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Minxing District</td></tr>
    <tr><td><code>310113</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Baoshan District</td></tr>
    <tr><td><code>310114</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Jiading District</td></tr>
    <tr><td><code>310115</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Pudong New Area</td></tr>
    <tr><td><code>310116</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Jinshan District</td></tr>
    <tr><td><code>310117</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Songjiang District</td></tr>
    <tr><td><code>310118</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Qingpu District</td></tr>
    <tr><td><code>310120</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Fengxian District</td></tr>
    <tr><td><code>310151</code></td><td>Shanghai</td><td>(direct-administered)</td><td>Chongming District</td></tr>
  </tbody>
</table>


### Jiangsu (320000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>320000</code></td><td>Jiangsu</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>320100</code></td><td>Jiangsu</td><td>Nanjing</td><td></td></tr>
    <tr><td><code>320102</code></td><td>Jiangsu</td><td>Nanjing</td><td>Xuanwu District</td></tr>
    <tr><td><code>320104</code></td><td>Jiangsu</td><td>Nanjing</td><td>Qinhuai District</td></tr>
    <tr><td><code>320105</code></td><td>Jiangsu</td><td>Nanjing</td><td>Jianye District</td></tr>
    <tr><td><code>320106</code></td><td>Jiangsu</td><td>Nanjing</td><td>Gulou District</td></tr>
    <tr><td><code>320111</code></td><td>Jiangsu</td><td>Nanjing</td><td>Pukou District</td></tr>
    <tr><td><code>320113</code></td><td>Jiangsu</td><td>Nanjing</td><td>Qixia District</td></tr>
    <tr><td><code>320114</code></td><td>Jiangsu</td><td>Nanjing</td><td>Yuhuatai District</td></tr>
    <tr><td><code>320115</code></td><td>Jiangsu</td><td>Nanjing</td><td>Jiangning District</td></tr>
    <tr><td><code>320116</code></td><td>Jiangsu</td><td>Nanjing</td><td>Liuhe District</td></tr>
    <tr><td><code>320117</code></td><td>Jiangsu</td><td>Nanjing</td><td>Lishui District</td></tr>
    <tr><td><code>320118</code></td><td>Jiangsu</td><td>Nanjing</td><td>Gaochun District</td></tr>
    <tr class="level-city"><td><code>320200</code></td><td>Jiangsu</td><td>Wuxi</td><td></td></tr>
    <tr><td><code>320205</code></td><td>Jiangsu</td><td>Wuxi</td><td>Xishan District</td></tr>
    <tr><td><code>320206</code></td><td>Jiangsu</td><td>Wuxi</td><td>Huishan District</td></tr>
    <tr><td><code>320211</code></td><td>Jiangsu</td><td>Wuxi</td><td>Binhu District</td></tr>
    <tr><td><code>320213</code></td><td>Jiangsu</td><td>Wuxi</td><td>Liangxi District</td></tr>
    <tr><td><code>320214</code></td><td>Jiangsu</td><td>Wuxi</td><td>Xinwu District</td></tr>
    <tr><td><code>320281</code></td><td>Jiangsu</td><td>Wuxi</td><td>Jiangyin</td></tr>
    <tr><td><code>320282</code></td><td>Jiangsu</td><td>Wuxi</td><td>Yixing</td></tr>
    <tr class="level-city"><td><code>320300</code></td><td>Jiangsu</td><td>Xuzhou</td><td></td></tr>
    <tr><td><code>320302</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Gulou District</td></tr>
    <tr><td><code>320303</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Yunlong District</td></tr>
    <tr><td><code>320305</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Jiawang District</td></tr>
    <tr><td><code>320311</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Quanshan District</td></tr>
    <tr><td><code>320312</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Tongshan District</td></tr>
    <tr><td><code>320321</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Feng County</td></tr>
    <tr><td><code>320322</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Pei County</td></tr>
    <tr><td><code>320324</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Suining County</td></tr>
    <tr><td><code>320381</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Xinyi</td></tr>
    <tr><td><code>320382</code></td><td>Jiangsu</td><td>Xuzhou</td><td>Pizhou</td></tr>
    <tr class="level-city"><td><code>320400</code></td><td>Jiangsu</td><td>Changzhou</td><td></td></tr>
    <tr><td><code>320402</code></td><td>Jiangsu</td><td>Changzhou</td><td>Tianning District</td></tr>
    <tr><td><code>320404</code></td><td>Jiangsu</td><td>Changzhou</td><td>Zhonglou District</td></tr>
    <tr><td><code>320411</code></td><td>Jiangsu</td><td>Changzhou</td><td>Xinbei District</td></tr>
    <tr><td><code>320412</code></td><td>Jiangsu</td><td>Changzhou</td><td>Wujin District</td></tr>
    <tr><td><code>320413</code></td><td>Jiangsu</td><td>Changzhou</td><td>Jintan District</td></tr>
    <tr><td><code>320481</code></td><td>Jiangsu</td><td>Changzhou</td><td>Liyang</td></tr>
    <tr class="level-city"><td><code>320500</code></td><td>Jiangsu</td><td>Suzhou</td><td></td></tr>
    <tr><td><code>320505</code></td><td>Jiangsu</td><td>Suzhou</td><td>Huqiu District</td></tr>
    <tr><td><code>320506</code></td><td>Jiangsu</td><td>Suzhou</td><td>Wuzhong District</td></tr>
    <tr><td><code>320507</code></td><td>Jiangsu</td><td>Suzhou</td><td>Xiangcheng District</td></tr>
    <tr><td><code>320508</code></td><td>Jiangsu</td><td>Suzhou</td><td>Gusu District</td></tr>
    <tr><td><code>320509</code></td><td>Jiangsu</td><td>Suzhou</td><td>Wujiang District</td></tr>
    <tr><td><code>320581</code></td><td>Jiangsu</td><td>Suzhou</td><td>Changshu</td></tr>
    <tr><td><code>320582</code></td><td>Jiangsu</td><td>Suzhou</td><td>Zhangjiagang</td></tr>
    <tr><td><code>320583</code></td><td>Jiangsu</td><td>Suzhou</td><td>Kunshan</td></tr>
    <tr><td><code>320585</code></td><td>Jiangsu</td><td>Suzhou</td><td>Taicang</td></tr>
    <tr class="level-city"><td><code>320600</code></td><td>Jiangsu</td><td>Nantong</td><td></td></tr>
    <tr><td><code>320612</code></td><td>Jiangsu</td><td>Nantong</td><td>Tongzhou District</td></tr>
    <tr><td><code>320613</code></td><td>Jiangsu</td><td>Nantong</td><td>Chongchuan District</td></tr>
    <tr><td><code>320614</code></td><td>Jiangsu</td><td>Nantong</td><td>Haimen District</td></tr>
    <tr><td><code>320623</code></td><td>Jiangsu</td><td>Nantong</td><td>Rudong County</td></tr>
    <tr><td><code>320681</code></td><td>Jiangsu</td><td>Nantong</td><td>Qidong</td></tr>
    <tr><td><code>320682</code></td><td>Jiangsu</td><td>Nantong</td><td>Rugao</td></tr>
    <tr><td><code>320685</code></td><td>Jiangsu</td><td>Nantong</td><td>Hai'an</td></tr>
    <tr class="level-city"><td><code>320700</code></td><td>Jiangsu</td><td>Lianyungang</td><td></td></tr>
    <tr><td><code>320703</code></td><td>Jiangsu</td><td>Lianyungang</td><td>Lianyun District</td></tr>
    <tr><td><code>320706</code></td><td>Jiangsu</td><td>Lianyungang</td><td>Haizhou District</td></tr>
    <tr><td><code>320707</code></td><td>Jiangsu</td><td>Lianyungang</td><td>Ganyu District</td></tr>
    <tr><td><code>320722</code></td><td>Jiangsu</td><td>Lianyungang</td><td>Donghai County</td></tr>
    <tr><td><code>320723</code></td><td>Jiangsu</td><td>Lianyungang</td><td>Guanyun County</td></tr>
    <tr><td><code>320724</code></td><td>Jiangsu</td><td>Lianyungang</td><td>Guannan County</td></tr>
    <tr class="level-city"><td><code>320800</code></td><td>Jiangsu</td><td>Huai'an</td><td></td></tr>
    <tr><td><code>320803</code></td><td>Jiangsu</td><td>Huai'an</td><td>Huai'an District</td></tr>
    <tr><td><code>320804</code></td><td>Jiangsu</td><td>Huai'an</td><td>Huaiyin District</td></tr>
    <tr><td><code>320812</code></td><td>Jiangsu</td><td>Huai'an</td><td>Qingjiangpu District</td></tr>
    <tr><td><code>320813</code></td><td>Jiangsu</td><td>Huai'an</td><td>Hongze District</td></tr>
    <tr><td><code>320826</code></td><td>Jiangsu</td><td>Huai'an</td><td>Lianshui County</td></tr>
    <tr><td><code>320830</code></td><td>Jiangsu</td><td>Huai'an</td><td>Xuyi County</td></tr>
    <tr><td><code>320831</code></td><td>Jiangsu</td><td>Huai'an</td><td>Jinhu County</td></tr>
    <tr class="level-city"><td><code>320900</code></td><td>Jiangsu</td><td>Yancheng</td><td></td></tr>
    <tr><td><code>320902</code></td><td>Jiangsu</td><td>Yancheng</td><td>Tinghu District</td></tr>
    <tr><td><code>320903</code></td><td>Jiangsu</td><td>Yancheng</td><td>Yandou District</td></tr>
    <tr><td><code>320904</code></td><td>Jiangsu</td><td>Yancheng</td><td>Dafeng District</td></tr>
    <tr><td><code>320921</code></td><td>Jiangsu</td><td>Yancheng</td><td>Xiangshui County</td></tr>
    <tr><td><code>320922</code></td><td>Jiangsu</td><td>Yancheng</td><td>Binhai County</td></tr>
    <tr><td><code>320923</code></td><td>Jiangsu</td><td>Yancheng</td><td>Funing County</td></tr>
    <tr><td><code>320924</code></td><td>Jiangsu</td><td>Yancheng</td><td>Sheyang County</td></tr>
    <tr><td><code>320925</code></td><td>Jiangsu</td><td>Yancheng</td><td>Jianhu County</td></tr>
    <tr><td><code>320981</code></td><td>Jiangsu</td><td>Yancheng</td><td>Dongtai</td></tr>
    <tr class="level-city"><td><code>321000</code></td><td>Jiangsu</td><td>Yangzhou</td><td></td></tr>
    <tr><td><code>321002</code></td><td>Jiangsu</td><td>Yangzhou</td><td>Guangling District</td></tr>
    <tr><td><code>321003</code></td><td>Jiangsu</td><td>Yangzhou</td><td>Hanjiang District</td></tr>
    <tr><td><code>321012</code></td><td>Jiangsu</td><td>Yangzhou</td><td>Jiangdu District</td></tr>
    <tr><td><code>321023</code></td><td>Jiangsu</td><td>Yangzhou</td><td>Baoying County</td></tr>
    <tr><td><code>321081</code></td><td>Jiangsu</td><td>Yangzhou</td><td>Yizheng</td></tr>
    <tr><td><code>321084</code></td><td>Jiangsu</td><td>Yangzhou</td><td>Gaoyou</td></tr>
    <tr class="level-city"><td><code>321100</code></td><td>Jiangsu</td><td>Zhenjiang</td><td></td></tr>
    <tr><td><code>321102</code></td><td>Jiangsu</td><td>Zhenjiang</td><td>Jingkou District</td></tr>
    <tr><td><code>321111</code></td><td>Jiangsu</td><td>Zhenjiang</td><td>Runzhou District</td></tr>
    <tr><td><code>321112</code></td><td>Jiangsu</td><td>Zhenjiang</td><td>Dantu District</td></tr>
    <tr><td><code>321181</code></td><td>Jiangsu</td><td>Zhenjiang</td><td>Danyang</td></tr>
    <tr><td><code>321182</code></td><td>Jiangsu</td><td>Zhenjiang</td><td>Yangzhong</td></tr>
    <tr><td><code>321183</code></td><td>Jiangsu</td><td>Zhenjiang</td><td>Jurong</td></tr>
    <tr class="level-city"><td><code>321200</code></td><td>Jiangsu</td><td>Taizhou</td><td></td></tr>
    <tr><td><code>321202</code></td><td>Jiangsu</td><td>Taizhou</td><td>Hailing District</td></tr>
    <tr><td><code>321203</code></td><td>Jiangsu</td><td>Taizhou</td><td>Gaogang District</td></tr>
    <tr><td><code>321204</code></td><td>Jiangsu</td><td>Taizhou</td><td>Jiangyan District</td></tr>
    <tr><td><code>321281</code></td><td>Jiangsu</td><td>Taizhou</td><td>Xinghua</td></tr>
    <tr><td><code>321282</code></td><td>Jiangsu</td><td>Taizhou</td><td>Jingjiang</td></tr>
    <tr><td><code>321283</code></td><td>Jiangsu</td><td>Taizhou</td><td>Taixing</td></tr>
    <tr class="level-city"><td><code>321300</code></td><td>Jiangsu</td><td>Suqian</td><td></td></tr>
    <tr><td><code>321302</code></td><td>Jiangsu</td><td>Suqian</td><td>Sucheng District</td></tr>
    <tr><td><code>321311</code></td><td>Jiangsu</td><td>Suqian</td><td>Suyu District</td></tr>
    <tr><td><code>321322</code></td><td>Jiangsu</td><td>Suqian</td><td>Shuyang County</td></tr>
    <tr><td><code>321323</code></td><td>Jiangsu</td><td>Suqian</td><td>Siyang County</td></tr>
    <tr><td><code>321324</code></td><td>Jiangsu</td><td>Suqian</td><td>Sihong County</td></tr>
  </tbody>
</table>


### Zhejiang (330000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>330000</code></td><td>Zhejiang</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>330100</code></td><td>Zhejiang</td><td>Hangzhou</td><td></td></tr>
    <tr><td><code>330102</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Shangcheng District</td></tr>
    <tr><td><code>330105</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Gongshu District</td></tr>
    <tr><td><code>330106</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Xihu District</td></tr>
    <tr><td><code>330108</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Binjiang District</td></tr>
    <tr><td><code>330109</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Xiaoshan District</td></tr>
    <tr><td><code>330110</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Yuhang District</td></tr>
    <tr><td><code>330111</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Fuyang District</td></tr>
    <tr><td><code>330112</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Lin'an District</td></tr>
    <tr><td><code>330113</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Linping District</td></tr>
    <tr><td><code>330114</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Qiantang District</td></tr>
    <tr><td><code>330122</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Tonglu County</td></tr>
    <tr><td><code>330127</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Chun'an County</td></tr>
    <tr><td><code>330182</code></td><td>Zhejiang</td><td>Hangzhou</td><td>Jiande</td></tr>
    <tr class="level-city"><td><code>330200</code></td><td>Zhejiang</td><td>Ningbo</td><td></td></tr>
    <tr><td><code>330203</code></td><td>Zhejiang</td><td>Ningbo</td><td>Haishu District</td></tr>
    <tr><td><code>330205</code></td><td>Zhejiang</td><td>Ningbo</td><td>Jiangbei District</td></tr>
    <tr><td><code>330206</code></td><td>Zhejiang</td><td>Ningbo</td><td>Beilun District</td></tr>
    <tr><td><code>330211</code></td><td>Zhejiang</td><td>Ningbo</td><td>Zhenhai District</td></tr>
    <tr><td><code>330212</code></td><td>Zhejiang</td><td>Ningbo</td><td>Yinzhou District</td></tr>
    <tr><td><code>330213</code></td><td>Zhejiang</td><td>Ningbo</td><td>Fenghua District</td></tr>
    <tr><td><code>330225</code></td><td>Zhejiang</td><td>Ningbo</td><td>Xiangshan County</td></tr>
    <tr><td><code>330226</code></td><td>Zhejiang</td><td>Ningbo</td><td>Ninghai County</td></tr>
    <tr><td><code>330281</code></td><td>Zhejiang</td><td>Ningbo</td><td>Yuyao</td></tr>
    <tr><td><code>330282</code></td><td>Zhejiang</td><td>Ningbo</td><td>Cixi</td></tr>
    <tr class="level-city"><td><code>330300</code></td><td>Zhejiang</td><td>Wenzhou</td><td></td></tr>
    <tr><td><code>330302</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Lucheng District</td></tr>
    <tr><td><code>330303</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Longwan District</td></tr>
    <tr><td><code>330304</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Ouhai District</td></tr>
    <tr><td><code>330305</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Dongtou District</td></tr>
    <tr><td><code>330324</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Yongjia County</td></tr>
    <tr><td><code>330326</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Pingyang County</td></tr>
    <tr><td><code>330327</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Cangnan County</td></tr>
    <tr><td><code>330328</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Wencheng County</td></tr>
    <tr><td><code>330329</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Taishun County</td></tr>
    <tr><td><code>330381</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Rui'an</td></tr>
    <tr><td><code>330382</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Yueqing</td></tr>
    <tr><td><code>330383</code></td><td>Zhejiang</td><td>Wenzhou</td><td>Longgang</td></tr>
    <tr class="level-city"><td><code>330400</code></td><td>Zhejiang</td><td>Jiaxing</td><td></td></tr>
    <tr><td><code>330402</code></td><td>Zhejiang</td><td>Jiaxing</td><td>Nanhu District</td></tr>
    <tr><td><code>330411</code></td><td>Zhejiang</td><td>Jiaxing</td><td>Xiuzhou District</td></tr>
    <tr><td><code>330421</code></td><td>Zhejiang</td><td>Jiaxing</td><td>Jiashan County</td></tr>
    <tr><td><code>330424</code></td><td>Zhejiang</td><td>Jiaxing</td><td>Haiyan County</td></tr>
    <tr><td><code>330481</code></td><td>Zhejiang</td><td>Jiaxing</td><td>Haining</td></tr>
    <tr><td><code>330482</code></td><td>Zhejiang</td><td>Jiaxing</td><td>Pinghu</td></tr>
    <tr><td><code>330483</code></td><td>Zhejiang</td><td>Jiaxing</td><td>Tongxiang</td></tr>
    <tr class="level-city"><td><code>330500</code></td><td>Zhejiang</td><td>Huzhou</td><td></td></tr>
    <tr><td><code>330502</code></td><td>Zhejiang</td><td>Huzhou</td><td>Wuxing District</td></tr>
    <tr><td><code>330503</code></td><td>Zhejiang</td><td>Huzhou</td><td>Nanxun District</td></tr>
    <tr><td><code>330521</code></td><td>Zhejiang</td><td>Huzhou</td><td>Deqing County</td></tr>
    <tr><td><code>330522</code></td><td>Zhejiang</td><td>Huzhou</td><td>Changxing County</td></tr>
    <tr><td><code>330523</code></td><td>Zhejiang</td><td>Huzhou</td><td>Anji County</td></tr>
    <tr class="level-city"><td><code>330600</code></td><td>Zhejiang</td><td>Shaoxing</td><td></td></tr>
    <tr><td><code>330602</code></td><td>Zhejiang</td><td>Shaoxing</td><td>Yuecheng District</td></tr>
    <tr><td><code>330603</code></td><td>Zhejiang</td><td>Shaoxing</td><td>Keqiao District</td></tr>
    <tr><td><code>330604</code></td><td>Zhejiang</td><td>Shaoxing</td><td>Shangyu District</td></tr>
    <tr><td><code>330624</code></td><td>Zhejiang</td><td>Shaoxing</td><td>Xinchang County</td></tr>
    <tr><td><code>330681</code></td><td>Zhejiang</td><td>Shaoxing</td><td>Zhuji</td></tr>
    <tr><td><code>330683</code></td><td>Zhejiang</td><td>Shaoxing</td><td>Shengzhou</td></tr>
    <tr class="level-city"><td><code>330700</code></td><td>Zhejiang</td><td>Jinhua</td><td></td></tr>
    <tr><td><code>330702</code></td><td>Zhejiang</td><td>Jinhua</td><td>Wucheng District</td></tr>
    <tr><td><code>330703</code></td><td>Zhejiang</td><td>Jinhua</td><td>Jindong District</td></tr>
    <tr><td><code>330723</code></td><td>Zhejiang</td><td>Jinhua</td><td>Wuyi County</td></tr>
    <tr><td><code>330726</code></td><td>Zhejiang</td><td>Jinhua</td><td>Pujiang County</td></tr>
    <tr><td><code>330727</code></td><td>Zhejiang</td><td>Jinhua</td><td>Pan'an County</td></tr>
    <tr><td><code>330781</code></td><td>Zhejiang</td><td>Jinhua</td><td>Lanxi</td></tr>
    <tr><td><code>330782</code></td><td>Zhejiang</td><td>Jinhua</td><td>Yiwu</td></tr>
    <tr><td><code>330783</code></td><td>Zhejiang</td><td>Jinhua</td><td>Dongyang</td></tr>
    <tr><td><code>330784</code></td><td>Zhejiang</td><td>Jinhua</td><td>Yongkang</td></tr>
    <tr class="level-city"><td><code>330800</code></td><td>Zhejiang</td><td>Quzhou</td><td></td></tr>
    <tr><td><code>330802</code></td><td>Zhejiang</td><td>Quzhou</td><td>Kecheng District</td></tr>
    <tr><td><code>330803</code></td><td>Zhejiang</td><td>Quzhou</td><td>Qujiang District</td></tr>
    <tr><td><code>330822</code></td><td>Zhejiang</td><td>Quzhou</td><td>Changshan County</td></tr>
    <tr><td><code>330824</code></td><td>Zhejiang</td><td>Quzhou</td><td>Kaihua County</td></tr>
    <tr><td><code>330825</code></td><td>Zhejiang</td><td>Quzhou</td><td>Longyou County</td></tr>
    <tr><td><code>330881</code></td><td>Zhejiang</td><td>Quzhou</td><td>Jiangshan</td></tr>
    <tr class="level-city"><td><code>330900</code></td><td>Zhejiang</td><td>Zhoushan</td><td></td></tr>
    <tr><td><code>330902</code></td><td>Zhejiang</td><td>Zhoushan</td><td>Dinghai District</td></tr>
    <tr><td><code>330903</code></td><td>Zhejiang</td><td>Zhoushan</td><td>Putuo District</td></tr>
    <tr><td><code>330921</code></td><td>Zhejiang</td><td>Zhoushan</td><td>Daishan County</td></tr>
    <tr><td><code>330922</code></td><td>Zhejiang</td><td>Zhoushan</td><td>Shengsi County</td></tr>
    <tr class="level-city"><td><code>331000</code></td><td>Zhejiang</td><td>Taizhou</td><td></td></tr>
    <tr><td><code>331002</code></td><td>Zhejiang</td><td>Taizhou</td><td>Jiaojiang District</td></tr>
    <tr><td><code>331003</code></td><td>Zhejiang</td><td>Taizhou</td><td>Huangyan District</td></tr>
    <tr><td><code>331004</code></td><td>Zhejiang</td><td>Taizhou</td><td>Luqiao District</td></tr>
    <tr><td><code>331022</code></td><td>Zhejiang</td><td>Taizhou</td><td>Sanmen County</td></tr>
    <tr><td><code>331023</code></td><td>Zhejiang</td><td>Taizhou</td><td>Tiantai County</td></tr>
    <tr><td><code>331024</code></td><td>Zhejiang</td><td>Taizhou</td><td>Xianju County</td></tr>
    <tr><td><code>331081</code></td><td>Zhejiang</td><td>Taizhou</td><td>Wenling</td></tr>
    <tr><td><code>331082</code></td><td>Zhejiang</td><td>Taizhou</td><td>Linhai</td></tr>
    <tr><td><code>331083</code></td><td>Zhejiang</td><td>Taizhou</td><td>Yuhuan</td></tr>
    <tr class="level-city"><td><code>331100</code></td><td>Zhejiang</td><td>Lishui</td><td></td></tr>
    <tr><td><code>331102</code></td><td>Zhejiang</td><td>Lishui</td><td>Liandou District</td></tr>
    <tr><td><code>331121</code></td><td>Zhejiang</td><td>Lishui</td><td>Qingtian County</td></tr>
    <tr><td><code>331122</code></td><td>Zhejiang</td><td>Lishui</td><td>Jinyun County</td></tr>
    <tr><td><code>331123</code></td><td>Zhejiang</td><td>Lishui</td><td>Suichang County</td></tr>
    <tr><td><code>331124</code></td><td>Zhejiang</td><td>Lishui</td><td>Songyang County</td></tr>
    <tr><td><code>331125</code></td><td>Zhejiang</td><td>Lishui</td><td>Yunhe County</td></tr>
    <tr><td><code>331126</code></td><td>Zhejiang</td><td>Lishui</td><td>Qingyuan County</td></tr>
    <tr><td><code>331127</code></td><td>Zhejiang</td><td>Lishui</td><td>Jingning She Autonomous County</td></tr>
    <tr><td><code>331181</code></td><td>Zhejiang</td><td>Lishui</td><td>Longquan</td></tr>
  </tbody>
</table>


### Anhui (340000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>340000</code></td><td>Anhui</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>340100</code></td><td>Anhui</td><td>Hefei</td><td></td></tr>
    <tr><td><code>340102</code></td><td>Anhui</td><td>Hefei</td><td>Yaohai District</td></tr>
    <tr><td><code>340103</code></td><td>Anhui</td><td>Hefei</td><td>Luyang District</td></tr>
    <tr><td><code>340104</code></td><td>Anhui</td><td>Hefei</td><td>Shushan District</td></tr>
    <tr><td><code>340111</code></td><td>Anhui</td><td>Hefei</td><td>Baohe District</td></tr>
    <tr><td><code>340121</code></td><td>Anhui</td><td>Hefei</td><td>Zhangfeng County</td></tr>
    <tr><td><code>340122</code></td><td>Anhui</td><td>Hefei</td><td>Feidong County</td></tr>
    <tr><td><code>340123</code></td><td>Anhui</td><td>Hefei</td><td>Feixi County</td></tr>
    <tr><td><code>340124</code></td><td>Anhui</td><td>Hefei</td><td>Lujiang County</td></tr>
    <tr><td><code>340181</code></td><td>Anhui</td><td>Hefei</td><td>Chaohu</td></tr>
    <tr class="level-city"><td><code>340200</code></td><td>Anhui</td><td>Wuhu</td><td></td></tr>
    <tr><td><code>340202</code></td><td>Anhui</td><td>Wuhu</td><td>Jinghu District</td></tr>
    <tr><td><code>340207</code></td><td>Anhui</td><td>Wuhu</td><td>Jiujiang District</td></tr>
    <tr><td><code>340209</code></td><td>Anhui</td><td>Wuhu</td><td>Yijiang District</td></tr>
    <tr><td><code>340210</code></td><td>Anhui</td><td>Wuhu</td><td>Wanzhi District</td></tr>
    <tr><td><code>340212</code></td><td>Anhui</td><td>Wuhu</td><td>Fanchang District</td></tr>
    <tr><td><code>340223</code></td><td>Anhui</td><td>Wuhu</td><td>Nanling County</td></tr>
    <tr><td><code>340281</code></td><td>Anhui</td><td>Wuhu</td><td>Wuwei</td></tr>
    <tr class="level-city"><td><code>340300</code></td><td>Anhui</td><td>Bengbu</td><td></td></tr>
    <tr><td><code>340302</code></td><td>Anhui</td><td>Bengbu</td><td>Longzihu District</td></tr>
    <tr><td><code>340303</code></td><td>Anhui</td><td>Bengbu</td><td>Bangshan District</td></tr>
    <tr><td><code>340304</code></td><td>Anhui</td><td>Bengbu</td><td>Yuhui District</td></tr>
    <tr><td><code>340311</code></td><td>Anhui</td><td>Bengbu</td><td>Huaishang District</td></tr>
    <tr><td><code>340321</code></td><td>Anhui</td><td>Bengbu</td><td>Huaiyuan County</td></tr>
    <tr><td><code>340322</code></td><td>Anhui</td><td>Bengbu</td><td>Wuhe County</td></tr>
    <tr><td><code>340323</code></td><td>Anhui</td><td>Bengbu</td><td>Guzhen County</td></tr>
    <tr class="level-city"><td><code>340400</code></td><td>Anhui</td><td>Huainan</td><td></td></tr>
    <tr><td><code>340402</code></td><td>Anhui</td><td>Huainan</td><td>Datong District</td></tr>
    <tr><td><code>340403</code></td><td>Anhui</td><td>Huainan</td><td>Tianjia'an District</td></tr>
    <tr><td><code>340404</code></td><td>Anhui</td><td>Huainan</td><td>Xiejiaji District</td></tr>
    <tr><td><code>340405</code></td><td>Anhui</td><td>Huainan</td><td>Bagongshan District</td></tr>
    <tr><td><code>340406</code></td><td>Anhui</td><td>Huainan</td><td>Panji District</td></tr>
    <tr><td><code>340421</code></td><td>Anhui</td><td>Huainan</td><td>Fengtai County</td></tr>
    <tr><td><code>340422</code></td><td>Anhui</td><td>Huainan</td><td>Shou County</td></tr>
    <tr class="level-city"><td><code>340500</code></td><td>Anhui</td><td>Ma'anshan</td><td></td></tr>
    <tr><td><code>340503</code></td><td>Anhui</td><td>Ma'anshan</td><td>Huashan District</td></tr>
    <tr><td><code>340504</code></td><td>Anhui</td><td>Ma'anshan</td><td>Yushan District</td></tr>
    <tr><td><code>340506</code></td><td>Anhui</td><td>Ma'anshan</td><td>Bowang District</td></tr>
    <tr><td><code>340521</code></td><td>Anhui</td><td>Ma'anshan</td><td>Dangtu County</td></tr>
    <tr><td><code>340522</code></td><td>Anhui</td><td>Ma'anshan</td><td>Hanshan County</td></tr>
    <tr><td><code>340523</code></td><td>Anhui</td><td>Ma'anshan</td><td>He County</td></tr>
    <tr class="level-city"><td><code>340600</code></td><td>Anhui</td><td>Huaibei</td><td></td></tr>
    <tr><td><code>340602</code></td><td>Anhui</td><td>Huaibei</td><td>Duji District</td></tr>
    <tr><td><code>340603</code></td><td>Anhui</td><td>Huaibei</td><td>Xiangshan District</td></tr>
    <tr><td><code>340604</code></td><td>Anhui</td><td>Huaibei</td><td>Lieshan District</td></tr>
    <tr><td><code>340621</code></td><td>Anhui</td><td>Huaibei</td><td>Suixi County</td></tr>
    <tr class="level-city"><td><code>340700</code></td><td>Anhui</td><td>Tongling</td><td></td></tr>
    <tr><td><code>340705</code></td><td>Anhui</td><td>Tongling</td><td>Tongguan District</td></tr>
    <tr><td><code>340706</code></td><td>Anhui</td><td>Tongling</td><td>Yi'an District</td></tr>
    <tr><td><code>340711</code></td><td>Anhui</td><td>Tongling</td><td>Jiaoqu District</td></tr>
    <tr><td><code>340722</code></td><td>Anhui</td><td>Tongling</td><td>Zongyang County</td></tr>
    <tr class="level-city"><td><code>340800</code></td><td>Anhui</td><td>Anqing</td><td></td></tr>
    <tr><td><code>340802</code></td><td>Anhui</td><td>Anqing</td><td>Yingjiang District</td></tr>
    <tr><td><code>340803</code></td><td>Anhui</td><td>Anqing</td><td>Daguan District</td></tr>
    <tr><td><code>340811</code></td><td>Anhui</td><td>Anqing</td><td>Yixiu District</td></tr>
    <tr><td><code>340822</code></td><td>Anhui</td><td>Anqing</td><td>Huaining County</td></tr>
    <tr><td><code>340825</code></td><td>Anhui</td><td>Anqing</td><td>Taihu County</td></tr>
    <tr><td><code>340826</code></td><td>Anhui</td><td>Anqing</td><td>Susong County</td></tr>
    <tr><td><code>340827</code></td><td>Anhui</td><td>Anqing</td><td>Wangjiang County</td></tr>
    <tr><td><code>340828</code></td><td>Anhui</td><td>Anqing</td><td>Yuexi County</td></tr>
    <tr><td><code>340881</code></td><td>Anhui</td><td>Anqing</td><td>Tongcheng</td></tr>
    <tr><td><code>340882</code></td><td>Anhui</td><td>Anqing</td><td>Qianshan</td></tr>
    <tr class="level-city"><td><code>341000</code></td><td>Anhui</td><td>Huangshan</td><td></td></tr>
    <tr><td><code>341002</code></td><td>Anhui</td><td>Huangshan</td><td>Tunxi District</td></tr>
    <tr><td><code>341003</code></td><td>Anhui</td><td>Huangshan</td><td>Huangshan District</td></tr>
    <tr><td><code>341004</code></td><td>Anhui</td><td>Huangshan</td><td>Huizhou District</td></tr>
    <tr><td><code>341021</code></td><td>Anhui</td><td>Huangshan</td><td>She County</td></tr>
    <tr><td><code>341022</code></td><td>Anhui</td><td>Huangshan</td><td>Xiuning County</td></tr>
    <tr><td><code>341023</code></td><td>Anhui</td><td>Huangshan</td><td>Yi County</td></tr>
    <tr><td><code>341024</code></td><td>Anhui</td><td>Huangshan</td><td>Qimen County</td></tr>
    <tr class="level-city"><td><code>341100</code></td><td>Anhui</td><td>Chuzhou</td><td></td></tr>
    <tr><td><code>341102</code></td><td>Anhui</td><td>Chuzhou</td><td>Langya District</td></tr>
    <tr><td><code>341103</code></td><td>Anhui</td><td>Chuzhou</td><td>Nanqiao District</td></tr>
    <tr><td><code>341122</code></td><td>Anhui</td><td>Chuzhou</td><td>Lai'an County</td></tr>
    <tr><td><code>341124</code></td><td>Anhui</td><td>Chuzhou</td><td>Quanjiao County</td></tr>
    <tr><td><code>341125</code></td><td>Anhui</td><td>Chuzhou</td><td>Dingyuan County</td></tr>
    <tr><td><code>341126</code></td><td>Anhui</td><td>Chuzhou</td><td>Fengyang County</td></tr>
    <tr><td><code>341181</code></td><td>Anhui</td><td>Chuzhou</td><td>Tianzhang</td></tr>
    <tr><td><code>341182</code></td><td>Anhui</td><td>Chuzhou</td><td>Mingguang</td></tr>
    <tr class="level-city"><td><code>341200</code></td><td>Anhui</td><td>Fuyang</td><td></td></tr>
    <tr><td><code>341202</code></td><td>Anhui</td><td>Fuyang</td><td>Yingzhou District</td></tr>
    <tr><td><code>341203</code></td><td>Anhui</td><td>Fuyang</td><td>Yingdong District</td></tr>
    <tr><td><code>341204</code></td><td>Anhui</td><td>Fuyang</td><td>Yingquan District</td></tr>
    <tr><td><code>341221</code></td><td>Anhui</td><td>Fuyang</td><td>Linquan County</td></tr>
    <tr><td><code>341222</code></td><td>Anhui</td><td>Fuyang</td><td>Taihe County</td></tr>
    <tr><td><code>341225</code></td><td>Anhui</td><td>Fuyang</td><td>Funan County</td></tr>
    <tr><td><code>341226</code></td><td>Anhui</td><td>Fuyang</td><td>Yingshang County</td></tr>
    <tr><td><code>341282</code></td><td>Anhui</td><td>Fuyang</td><td>Jieshou</td></tr>
    <tr class="level-city"><td><code>341300</code></td><td>Anhui</td><td>Suzhou</td><td></td></tr>
    <tr><td><code>341302</code></td><td>Anhui</td><td>Suzhou</td><td>Yongqiao District</td></tr>
    <tr><td><code>341321</code></td><td>Anhui</td><td>Suzhou</td><td>Dangshan County</td></tr>
    <tr><td><code>341322</code></td><td>Anhui</td><td>Suzhou</td><td>Xiao County</td></tr>
    <tr><td><code>341323</code></td><td>Anhui</td><td>Suzhou</td><td>Lingbi County</td></tr>
    <tr><td><code>341324</code></td><td>Anhui</td><td>Suzhou</td><td>Si County</td></tr>
    <tr class="level-city"><td><code>341500</code></td><td>Anhui</td><td>Lu'an</td><td></td></tr>
    <tr><td><code>341502</code></td><td>Anhui</td><td>Lu'an</td><td>Jin'an District</td></tr>
    <tr><td><code>341503</code></td><td>Anhui</td><td>Lu'an</td><td>Yu'an District</td></tr>
    <tr><td><code>341504</code></td><td>Anhui</td><td>Lu'an</td><td>Yeji District</td></tr>
    <tr><td><code>341522</code></td><td>Anhui</td><td>Lu'an</td><td>Huoqiu County</td></tr>
    <tr><td><code>341523</code></td><td>Anhui</td><td>Lu'an</td><td>Shucheng County</td></tr>
    <tr><td><code>341524</code></td><td>Anhui</td><td>Lu'an</td><td>Jinzhai County</td></tr>
    <tr><td><code>341525</code></td><td>Anhui</td><td>Lu'an</td><td>Huoshan County</td></tr>
    <tr class="level-city"><td><code>341600</code></td><td>Anhui</td><td>Bozhou</td><td></td></tr>
    <tr><td><code>341602</code></td><td>Anhui</td><td>Bozhou</td><td>Qiaocheng District</td></tr>
    <tr><td><code>341621</code></td><td>Anhui</td><td>Bozhou</td><td>Guoyang County</td></tr>
    <tr><td><code>341622</code></td><td>Anhui</td><td>Bozhou</td><td>Mengcheng County</td></tr>
    <tr><td><code>341623</code></td><td>Anhui</td><td>Bozhou</td><td>Lixin County</td></tr>
    <tr class="level-city"><td><code>341700</code></td><td>Anhui</td><td>Chizhou</td><td></td></tr>
    <tr><td><code>341702</code></td><td>Anhui</td><td>Chizhou</td><td>Guichi District</td></tr>
    <tr><td><code>341721</code></td><td>Anhui</td><td>Chizhou</td><td>Dongzhi County</td></tr>
    <tr><td><code>341722</code></td><td>Anhui</td><td>Chizhou</td><td>Shitai County</td></tr>
    <tr><td><code>341723</code></td><td>Anhui</td><td>Chizhou</td><td>Qingyang County</td></tr>
    <tr class="level-city"><td><code>341800</code></td><td>Anhui</td><td>Xuancheng</td><td></td></tr>
    <tr><td><code>341802</code></td><td>Anhui</td><td>Xuancheng</td><td>Xuanzhou District</td></tr>
    <tr><td><code>341821</code></td><td>Anhui</td><td>Xuancheng</td><td>Langxi County</td></tr>
    <tr><td><code>341823</code></td><td>Anhui</td><td>Xuancheng</td><td>Jing County</td></tr>
    <tr><td><code>341824</code></td><td>Anhui</td><td>Xuancheng</td><td>Jixi County</td></tr>
    <tr><td><code>341825</code></td><td>Anhui</td><td>Xuancheng</td><td>Jingde County</td></tr>
    <tr><td><code>341881</code></td><td>Anhui</td><td>Xuancheng</td><td>Ningguo</td></tr>
    <tr><td><code>341882</code></td><td>Anhui</td><td>Xuancheng</td><td>Guangde</td></tr>
  </tbody>
</table>


### Fujian (350000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>350000</code></td><td>Fujian</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>350100</code></td><td>Fujian</td><td>Fuzhou</td><td></td></tr>
    <tr><td><code>350102</code></td><td>Fujian</td><td>Fuzhou</td><td>Gulou District</td></tr>
    <tr><td><code>350103</code></td><td>Fujian</td><td>Fuzhou</td><td>Taijiang District</td></tr>
    <tr><td><code>350104</code></td><td>Fujian</td><td>Fuzhou</td><td>Cangshan District</td></tr>
    <tr><td><code>350105</code></td><td>Fujian</td><td>Fuzhou</td><td>Mayi District</td></tr>
    <tr><td><code>350111</code></td><td>Fujian</td><td>Fuzhou</td><td>Jin'an District</td></tr>
    <tr><td><code>350112</code></td><td>Fujian</td><td>Fuzhou</td><td>Changle District</td></tr>
    <tr><td><code>350121</code></td><td>Fujian</td><td>Fuzhou</td><td>Minhou County</td></tr>
    <tr><td><code>350122</code></td><td>Fujian</td><td>Fuzhou</td><td>Lianjiang County</td></tr>
    <tr><td><code>350123</code></td><td>Fujian</td><td>Fuzhou</td><td>Luoyuan County</td></tr>
    <tr><td><code>350124</code></td><td>Fujian</td><td>Fuzhou</td><td>Minqing County</td></tr>
    <tr><td><code>350125</code></td><td>Fujian</td><td>Fuzhou</td><td>Yongtai County</td></tr>
    <tr><td><code>350128</code></td><td>Fujian</td><td>Fuzhou</td><td>Pingtan County</td></tr>
    <tr><td><code>350181</code></td><td>Fujian</td><td>Fuzhou</td><td>Fuqing</td></tr>
    <tr class="level-city"><td><code>350200</code></td><td>Fujian</td><td>Xiamen</td><td></td></tr>
    <tr><td><code>350203</code></td><td>Fujian</td><td>Xiamen</td><td>Siming District</td></tr>
    <tr><td><code>350205</code></td><td>Fujian</td><td>Xiamen</td><td>Haicang District</td></tr>
    <tr><td><code>350206</code></td><td>Fujian</td><td>Xiamen</td><td>Huli District</td></tr>
    <tr><td><code>350211</code></td><td>Fujian</td><td>Xiamen</td><td>Jimei District</td></tr>
    <tr><td><code>350212</code></td><td>Fujian</td><td>Xiamen</td><td>Tong'an District</td></tr>
    <tr><td><code>350213</code></td><td>Fujian</td><td>Xiamen</td><td>Xiang'an District</td></tr>
    <tr class="level-city"><td><code>350300</code></td><td>Fujian</td><td>Putian</td><td></td></tr>
    <tr><td><code>350302</code></td><td>Fujian</td><td>Putian</td><td>Chengxiang District</td></tr>
    <tr><td><code>350303</code></td><td>Fujian</td><td>Putian</td><td>Hanjiang District</td></tr>
    <tr><td><code>350304</code></td><td>Fujian</td><td>Putian</td><td>Licheng District</td></tr>
    <tr><td><code>350305</code></td><td>Fujian</td><td>Putian</td><td>Xiuyu District</td></tr>
    <tr><td><code>350322</code></td><td>Fujian</td><td>Putian</td><td>Xianyou County</td></tr>
    <tr class="level-city"><td><code>350400</code></td><td>Fujian</td><td>Sanming</td><td></td></tr>
    <tr><td><code>350404</code></td><td>Fujian</td><td>Sanming</td><td>Sanyuan District</td></tr>
    <tr><td><code>350405</code></td><td>Fujian</td><td>Sanming</td><td>Shaxian District</td></tr>
    <tr><td><code>350421</code></td><td>Fujian</td><td>Sanming</td><td>Mingxi County</td></tr>
    <tr><td><code>350423</code></td><td>Fujian</td><td>Sanming</td><td>Qingliu County</td></tr>
    <tr><td><code>350424</code></td><td>Fujian</td><td>Sanming</td><td>Ninghua County</td></tr>
    <tr><td><code>350425</code></td><td>Fujian</td><td>Sanming</td><td>Datian County</td></tr>
    <tr><td><code>350426</code></td><td>Fujian</td><td>Sanming</td><td>Youxi County</td></tr>
    <tr><td><code>350428</code></td><td>Fujian</td><td>Sanming</td><td>Jiangle County</td></tr>
    <tr><td><code>350429</code></td><td>Fujian</td><td>Sanming</td><td>Taining County</td></tr>
    <tr><td><code>350430</code></td><td>Fujian</td><td>Sanming</td><td>Jianning County</td></tr>
    <tr><td><code>350481</code></td><td>Fujian</td><td>Sanming</td><td>Yong'an</td></tr>
    <tr class="level-city"><td><code>350500</code></td><td>Fujian</td><td>Quanzhou</td><td></td></tr>
    <tr><td><code>350502</code></td><td>Fujian</td><td>Quanzhou</td><td>Licheng District</td></tr>
    <tr><td><code>350503</code></td><td>Fujian</td><td>Quanzhou</td><td>Fengze District</td></tr>
    <tr><td><code>350504</code></td><td>Fujian</td><td>Quanzhou</td><td>Luojiang District</td></tr>
    <tr><td><code>350505</code></td><td>Fujian</td><td>Quanzhou</td><td>Quangang District</td></tr>
    <tr><td><code>350521</code></td><td>Fujian</td><td>Quanzhou</td><td>Hui'an County</td></tr>
    <tr><td><code>350524</code></td><td>Fujian</td><td>Quanzhou</td><td>Anxi County</td></tr>
    <tr><td><code>350525</code></td><td>Fujian</td><td>Quanzhou</td><td>Yongchun County</td></tr>
    <tr><td><code>350526</code></td><td>Fujian</td><td>Quanzhou</td><td>Dehua County</td></tr>
    <tr><td><code>350527</code></td><td>Fujian</td><td>Quanzhou</td><td>Jinmen County</td></tr>
    <tr><td><code>350581</code></td><td>Fujian</td><td>Quanzhou</td><td>Shishi</td></tr>
    <tr><td><code>350582</code></td><td>Fujian</td><td>Quanzhou</td><td>Jinjiang</td></tr>
    <tr><td><code>350583</code></td><td>Fujian</td><td>Quanzhou</td><td>Nan'an</td></tr>
    <tr class="level-city"><td><code>350600</code></td><td>Fujian</td><td>Zhangzhou</td><td></td></tr>
    <tr><td><code>350602</code></td><td>Fujian</td><td>Zhangzhou</td><td>Xiangcheng District</td></tr>
    <tr><td><code>350603</code></td><td>Fujian</td><td>Zhangzhou</td><td>Longwen District</td></tr>
    <tr><td><code>350604</code></td><td>Fujian</td><td>Zhangzhou</td><td>Longhai District</td></tr>
    <tr><td><code>350605</code></td><td>Fujian</td><td>Zhangzhou</td><td>Zhangtai District</td></tr>
    <tr><td><code>350622</code></td><td>Fujian</td><td>Zhangzhou</td><td>Yunxiao County</td></tr>
    <tr><td><code>350623</code></td><td>Fujian</td><td>Zhangzhou</td><td>Zhangpu County</td></tr>
    <tr><td><code>350624</code></td><td>Fujian</td><td>Zhangzhou</td><td>Zhao'an County</td></tr>
    <tr><td><code>350626</code></td><td>Fujian</td><td>Zhangzhou</td><td>Dongshan County</td></tr>
    <tr><td><code>350627</code></td><td>Fujian</td><td>Zhangzhou</td><td>Nanjing County</td></tr>
    <tr><td><code>350628</code></td><td>Fujian</td><td>Zhangzhou</td><td>Pinghe County</td></tr>
    <tr><td><code>350629</code></td><td>Fujian</td><td>Zhangzhou</td><td>Hua'an County</td></tr>
    <tr class="level-city"><td><code>350700</code></td><td>Fujian</td><td>Nanping</td><td></td></tr>
    <tr><td><code>350702</code></td><td>Fujian</td><td>Nanping</td><td>Yanping District</td></tr>
    <tr><td><code>350703</code></td><td>Fujian</td><td>Nanping</td><td>Jianyang District</td></tr>
    <tr><td><code>350721</code></td><td>Fujian</td><td>Nanping</td><td>Shunchang County</td></tr>
    <tr><td><code>350722</code></td><td>Fujian</td><td>Nanping</td><td>Pucheng County</td></tr>
    <tr><td><code>350723</code></td><td>Fujian</td><td>Nanping</td><td>Guangze County</td></tr>
    <tr><td><code>350724</code></td><td>Fujian</td><td>Nanping</td><td>Songxi County</td></tr>
    <tr><td><code>350725</code></td><td>Fujian</td><td>Nanping</td><td>Zhenghe County</td></tr>
    <tr><td><code>350781</code></td><td>Fujian</td><td>Nanping</td><td>Shaowu</td></tr>
    <tr><td><code>350782</code></td><td>Fujian</td><td>Nanping</td><td>Wuyishan</td></tr>
    <tr><td><code>350783</code></td><td>Fujian</td><td>Nanping</td><td>Jian'ou</td></tr>
    <tr class="level-city"><td><code>350800</code></td><td>Fujian</td><td>Longyan</td><td></td></tr>
    <tr><td><code>350802</code></td><td>Fujian</td><td>Longyan</td><td>Xinluo District</td></tr>
    <tr><td><code>350803</code></td><td>Fujian</td><td>Longyan</td><td>Yongding District</td></tr>
    <tr><td><code>350821</code></td><td>Fujian</td><td>Longyan</td><td>Changting County</td></tr>
    <tr><td><code>350823</code></td><td>Fujian</td><td>Longyan</td><td>Shanghang County</td></tr>
    <tr><td><code>350824</code></td><td>Fujian</td><td>Longyan</td><td>Wuping County</td></tr>
    <tr><td><code>350825</code></td><td>Fujian</td><td>Longyan</td><td>Liancheng County</td></tr>
    <tr><td><code>350881</code></td><td>Fujian</td><td>Longyan</td><td>Zhangping</td></tr>
    <tr class="level-city"><td><code>350900</code></td><td>Fujian</td><td>Ningde</td><td></td></tr>
    <tr><td><code>350902</code></td><td>Fujian</td><td>Ningde</td><td>Jiaocheng District</td></tr>
    <tr><td><code>350921</code></td><td>Fujian</td><td>Ningde</td><td>Xiapu County</td></tr>
    <tr><td><code>350922</code></td><td>Fujian</td><td>Ningde</td><td>Gutian County</td></tr>
    <tr><td><code>350923</code></td><td>Fujian</td><td>Ningde</td><td>Pingnan County</td></tr>
    <tr><td><code>350924</code></td><td>Fujian</td><td>Ningde</td><td>Shouning County</td></tr>
    <tr><td><code>350925</code></td><td>Fujian</td><td>Ningde</td><td>Zhouning County</td></tr>
    <tr><td><code>350926</code></td><td>Fujian</td><td>Ningde</td><td>Zherong County</td></tr>
    <tr><td><code>350981</code></td><td>Fujian</td><td>Ningde</td><td>Fu'an</td></tr>
    <tr><td><code>350982</code></td><td>Fujian</td><td>Ningde</td><td>Fuding</td></tr>
  </tbody>
</table>


### Jiangxi (360000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>360000</code></td><td>Jiangxi</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>360100</code></td><td>Jiangxi</td><td>Nanchang</td><td></td></tr>
    <tr><td><code>360102</code></td><td>Jiangxi</td><td>Nanchang</td><td>Donghu District</td></tr>
    <tr><td><code>360103</code></td><td>Jiangxi</td><td>Nanchang</td><td>Xihu District</td></tr>
    <tr><td><code>360104</code></td><td>Jiangxi</td><td>Nanchang</td><td>Qingyunpu District</td></tr>
    <tr><td><code>360111</code></td><td>Jiangxi</td><td>Nanchang</td><td>Qingshanhu District</td></tr>
    <tr><td><code>360112</code></td><td>Jiangxi</td><td>Nanchang</td><td>Xinjian District</td></tr>
    <tr><td><code>360113</code></td><td>Jiangxi</td><td>Nanchang</td><td>Honggutan District</td></tr>
    <tr><td><code>360121</code></td><td>Jiangxi</td><td>Nanchang</td><td>Nanchang County</td></tr>
    <tr><td><code>360123</code></td><td>Jiangxi</td><td>Nanchang</td><td>Anyi County</td></tr>
    <tr><td><code>360124</code></td><td>Jiangxi</td><td>Nanchang</td><td>Jinxian County</td></tr>
    <tr class="level-city"><td><code>360200</code></td><td>Jiangxi</td><td>Jingdezhen</td><td></td></tr>
    <tr><td><code>360202</code></td><td>Jiangxi</td><td>Jingdezhen</td><td>Changjiang District</td></tr>
    <tr><td><code>360203</code></td><td>Jiangxi</td><td>Jingdezhen</td><td>Zhushan District</td></tr>
    <tr><td><code>360222</code></td><td>Jiangxi</td><td>Jingdezhen</td><td>Fuliang County</td></tr>
    <tr><td><code>360281</code></td><td>Jiangxi</td><td>Jingdezhen</td><td>Leping</td></tr>
    <tr class="level-city"><td><code>360300</code></td><td>Jiangxi</td><td>Pingxiang</td><td></td></tr>
    <tr><td><code>360302</code></td><td>Jiangxi</td><td>Pingxiang</td><td>Anyuan District</td></tr>
    <tr><td><code>360313</code></td><td>Jiangxi</td><td>Pingxiang</td><td>Xiangdong District</td></tr>
    <tr><td><code>360321</code></td><td>Jiangxi</td><td>Pingxiang</td><td>Lianhua County</td></tr>
    <tr><td><code>360322</code></td><td>Jiangxi</td><td>Pingxiang</td><td>Shangli County</td></tr>
    <tr><td><code>360323</code></td><td>Jiangxi</td><td>Pingxiang</td><td>Luxi County</td></tr>
    <tr class="level-city"><td><code>360400</code></td><td>Jiangxi</td><td>Jiujiang</td><td></td></tr>
    <tr><td><code>360402</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Lianxi District</td></tr>
    <tr><td><code>360403</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Xunyang District</td></tr>
    <tr><td><code>360404</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Chaisang District</td></tr>
    <tr><td><code>360423</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Wuning County</td></tr>
    <tr><td><code>360424</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Xiushui County</td></tr>
    <tr><td><code>360425</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Yongxiu County</td></tr>
    <tr><td><code>360426</code></td><td>Jiangxi</td><td>Jiujiang</td><td>De'an County</td></tr>
    <tr><td><code>360428</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Douchang County</td></tr>
    <tr><td><code>360429</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Hukou County</td></tr>
    <tr><td><code>360430</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Pengze County</td></tr>
    <tr><td><code>360481</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Ruichang</td></tr>
    <tr><td><code>360482</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Gongqingcheng</td></tr>
    <tr><td><code>360483</code></td><td>Jiangxi</td><td>Jiujiang</td><td>Lushan</td></tr>
    <tr class="level-city"><td><code>360500</code></td><td>Jiangxi</td><td>Xinyu</td><td></td></tr>
    <tr><td><code>360502</code></td><td>Jiangxi</td><td>Xinyu</td><td>Yushui District</td></tr>
    <tr><td><code>360521</code></td><td>Jiangxi</td><td>Xinyu</td><td>Fenyi County</td></tr>
    <tr class="level-city"><td><code>360600</code></td><td>Jiangxi</td><td>Yingtan</td><td></td></tr>
    <tr><td><code>360602</code></td><td>Jiangxi</td><td>Yingtan</td><td>Yuehu District</td></tr>
    <tr><td><code>360603</code></td><td>Jiangxi</td><td>Yingtan</td><td>Yujiang District</td></tr>
    <tr><td><code>360681</code></td><td>Jiangxi</td><td>Yingtan</td><td>Guixi</td></tr>
    <tr class="level-city"><td><code>360700</code></td><td>Jiangxi</td><td>Ganzhou</td><td></td></tr>
    <tr><td><code>360702</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Zhanggong District</td></tr>
    <tr><td><code>360703</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Nankang District</td></tr>
    <tr><td><code>360704</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Ganxian District</td></tr>
    <tr><td><code>360722</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Xinfeng County</td></tr>
    <tr><td><code>360723</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Dayu County</td></tr>
    <tr><td><code>360724</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Shangyou County</td></tr>
    <tr><td><code>360725</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Chongyi County</td></tr>
    <tr><td><code>360726</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Anyuan County</td></tr>
    <tr><td><code>360728</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Dingnan County</td></tr>
    <tr><td><code>360729</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Quannan County</td></tr>
    <tr><td><code>360730</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Ningdou County</td></tr>
    <tr><td><code>360731</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Yudou County</td></tr>
    <tr><td><code>360732</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Xingguo County</td></tr>
    <tr><td><code>360733</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Huichang County</td></tr>
    <tr><td><code>360734</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Xunwu County</td></tr>
    <tr><td><code>360735</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Shicheng County</td></tr>
    <tr><td><code>360781</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Ruijin</td></tr>
    <tr><td><code>360783</code></td><td>Jiangxi</td><td>Ganzhou</td><td>Longnan</td></tr>
    <tr class="level-city"><td><code>360800</code></td><td>Jiangxi</td><td>Ji'an</td><td></td></tr>
    <tr><td><code>360802</code></td><td>Jiangxi</td><td>Ji'an</td><td>Jizhou District</td></tr>
    <tr><td><code>360803</code></td><td>Jiangxi</td><td>Ji'an</td><td>Qingyuan District</td></tr>
    <tr><td><code>360821</code></td><td>Jiangxi</td><td>Ji'an</td><td>Ji'an County</td></tr>
    <tr><td><code>360822</code></td><td>Jiangxi</td><td>Ji'an</td><td>Jishui County</td></tr>
    <tr><td><code>360823</code></td><td>Jiangxi</td><td>Ji'an</td><td>Xiajiang County</td></tr>
    <tr><td><code>360824</code></td><td>Jiangxi</td><td>Ji'an</td><td>Xingan County</td></tr>
    <tr><td><code>360825</code></td><td>Jiangxi</td><td>Ji'an</td><td>Yongfeng County</td></tr>
    <tr><td><code>360826</code></td><td>Jiangxi</td><td>Ji'an</td><td>Taihe County</td></tr>
    <tr><td><code>360827</code></td><td>Jiangxi</td><td>Ji'an</td><td>Suichuan County</td></tr>
    <tr><td><code>360828</code></td><td>Jiangxi</td><td>Ji'an</td><td>Wan'an County</td></tr>
    <tr><td><code>360829</code></td><td>Jiangxi</td><td>Ji'an</td><td>Anfu County</td></tr>
    <tr><td><code>360830</code></td><td>Jiangxi</td><td>Ji'an</td><td>Yongxin County</td></tr>
    <tr><td><code>360881</code></td><td>Jiangxi</td><td>Ji'an</td><td>Jinggangshan</td></tr>
    <tr class="level-city"><td><code>360900</code></td><td>Jiangxi</td><td>Yichun</td><td></td></tr>
    <tr><td><code>360902</code></td><td>Jiangxi</td><td>Yichun</td><td>Yuanzhou District</td></tr>
    <tr><td><code>360921</code></td><td>Jiangxi</td><td>Yichun</td><td>Fengxin County</td></tr>
    <tr><td><code>360922</code></td><td>Jiangxi</td><td>Yichun</td><td>Wanzai County</td></tr>
    <tr><td><code>360923</code></td><td>Jiangxi</td><td>Yichun</td><td>Shanggao County</td></tr>
    <tr><td><code>360924</code></td><td>Jiangxi</td><td>Yichun</td><td>Yifeng County</td></tr>
    <tr><td><code>360925</code></td><td>Jiangxi</td><td>Yichun</td><td>Jing'an County</td></tr>
    <tr><td><code>360926</code></td><td>Jiangxi</td><td>Yichun</td><td>Tonggu County</td></tr>
    <tr><td><code>360981</code></td><td>Jiangxi</td><td>Yichun</td><td>Fengcheng</td></tr>
    <tr><td><code>360982</code></td><td>Jiangxi</td><td>Yichun</td><td>Zhangshu</td></tr>
    <tr><td><code>360983</code></td><td>Jiangxi</td><td>Yichun</td><td>Gao'an</td></tr>
    <tr class="level-city"><td><code>361000</code></td><td>Jiangxi</td><td>Fuzhou</td><td></td></tr>
    <tr><td><code>361002</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Linchuan District</td></tr>
    <tr><td><code>361003</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Dongxiang District</td></tr>
    <tr><td><code>361021</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Nancheng County</td></tr>
    <tr><td><code>361022</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Lichuan County</td></tr>
    <tr><td><code>361023</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Nanfeng County</td></tr>
    <tr><td><code>361024</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Chongren County</td></tr>
    <tr><td><code>361025</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Le'an County</td></tr>
    <tr><td><code>361026</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Yihuang County</td></tr>
    <tr><td><code>361027</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Jinxi County</td></tr>
    <tr><td><code>361028</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Zixi County</td></tr>
    <tr><td><code>361030</code></td><td>Jiangxi</td><td>Fuzhou</td><td>Guangchang County</td></tr>
    <tr class="level-city"><td><code>361100</code></td><td>Jiangxi</td><td>Shangrao</td><td></td></tr>
    <tr><td><code>361102</code></td><td>Jiangxi</td><td>Shangrao</td><td>Xinzhou District</td></tr>
    <tr><td><code>361103</code></td><td>Jiangxi</td><td>Shangrao</td><td>Guangfeng District</td></tr>
    <tr><td><code>361104</code></td><td>Jiangxi</td><td>Shangrao</td><td>Guangxin District</td></tr>
    <tr><td><code>361123</code></td><td>Jiangxi</td><td>Shangrao</td><td>Yushan County</td></tr>
    <tr><td><code>361124</code></td><td>Jiangxi</td><td>Shangrao</td><td>Yanshan County</td></tr>
    <tr><td><code>361125</code></td><td>Jiangxi</td><td>Shangrao</td><td>Hengfeng County</td></tr>
    <tr><td><code>361126</code></td><td>Jiangxi</td><td>Shangrao</td><td>Yiyang County</td></tr>
    <tr><td><code>361127</code></td><td>Jiangxi</td><td>Shangrao</td><td>Yugan County</td></tr>
    <tr><td><code>361128</code></td><td>Jiangxi</td><td>Shangrao</td><td>Poyang County</td></tr>
    <tr><td><code>361129</code></td><td>Jiangxi</td><td>Shangrao</td><td>Wannian County</td></tr>
    <tr><td><code>361130</code></td><td>Jiangxi</td><td>Shangrao</td><td>Wuyuan County</td></tr>
    <tr><td><code>361181</code></td><td>Jiangxi</td><td>Shangrao</td><td>Dexing</td></tr>
  </tbody>
</table>


### Shandong (370000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>370000</code></td><td>Shandong</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>370100</code></td><td>Shandong</td><td>Jinan</td><td></td></tr>
    <tr><td><code>370102</code></td><td>Shandong</td><td>Jinan</td><td>Lixia District</td></tr>
    <tr><td><code>370103</code></td><td>Shandong</td><td>Jinan</td><td>Shizhong District</td></tr>
    <tr><td><code>370104</code></td><td>Shandong</td><td>Jinan</td><td>Huaiyin District</td></tr>
    <tr><td><code>370105</code></td><td>Shandong</td><td>Jinan</td><td>Tianqiao District</td></tr>
    <tr><td><code>370112</code></td><td>Shandong</td><td>Jinan</td><td>Licheng District</td></tr>
    <tr><td><code>370113</code></td><td>Shandong</td><td>Jinan</td><td>Zhangqing District</td></tr>
    <tr><td><code>370114</code></td><td>Shandong</td><td>Jinan</td><td>Zhangqiu District</td></tr>
    <tr><td><code>370115</code></td><td>Shandong</td><td>Jinan</td><td>Jiyang District</td></tr>
    <tr><td><code>370116</code></td><td>Shandong</td><td>Jinan</td><td>Laiwu District</td></tr>
    <tr><td><code>370117</code></td><td>Shandong</td><td>Jinan</td><td>Gangcheng District</td></tr>
    <tr><td><code>370124</code></td><td>Shandong</td><td>Jinan</td><td>Pingyin County</td></tr>
    <tr><td><code>370126</code></td><td>Shandong</td><td>Jinan</td><td>Shanghe County</td></tr>
    <tr class="level-city"><td><code>370200</code></td><td>Shandong</td><td>Qingdao</td><td></td></tr>
    <tr><td><code>370202</code></td><td>Shandong</td><td>Qingdao</td><td>Shinan District</td></tr>
    <tr><td><code>370203</code></td><td>Shandong</td><td>Qingdao</td><td>Shibei District</td></tr>
    <tr><td><code>370211</code></td><td>Shandong</td><td>Qingdao</td><td>Huangdao District</td></tr>
    <tr><td><code>370212</code></td><td>Shandong</td><td>Qingdao</td><td>Laoshan District</td></tr>
    <tr><td><code>370213</code></td><td>Shandong</td><td>Qingdao</td><td>Licang District</td></tr>
    <tr><td><code>370214</code></td><td>Shandong</td><td>Qingdao</td><td>Chengyang District</td></tr>
    <tr><td><code>370215</code></td><td>Shandong</td><td>Qingdao</td><td>Jimo District</td></tr>
    <tr><td><code>370281</code></td><td>Shandong</td><td>Qingdao</td><td>Jiaozhou</td></tr>
    <tr><td><code>370283</code></td><td>Shandong</td><td>Qingdao</td><td>Pingdu</td></tr>
    <tr><td><code>370285</code></td><td>Shandong</td><td>Qingdao</td><td>Laixi</td></tr>
    <tr class="level-city"><td><code>370300</code></td><td>Shandong</td><td>Zibo</td><td></td></tr>
    <tr><td><code>370302</code></td><td>Shandong</td><td>Zibo</td><td>Zichuan District</td></tr>
    <tr><td><code>370303</code></td><td>Shandong</td><td>Zibo</td><td>Zhangdian District</td></tr>
    <tr><td><code>370304</code></td><td>Shandong</td><td>Zibo</td><td>Boshan District</td></tr>
    <tr><td><code>370305</code></td><td>Shandong</td><td>Zibo</td><td>Linzi District</td></tr>
    <tr><td><code>370306</code></td><td>Shandong</td><td>Zibo</td><td>Zhoucun District</td></tr>
    <tr><td><code>370321</code></td><td>Shandong</td><td>Zibo</td><td>Huantai County</td></tr>
    <tr><td><code>370322</code></td><td>Shandong</td><td>Zibo</td><td>Gaoqing County</td></tr>
    <tr><td><code>370323</code></td><td>Shandong</td><td>Zibo</td><td>Yiyuan County</td></tr>
    <tr class="level-city"><td><code>370400</code></td><td>Shandong</td><td>Zaozhuang</td><td></td></tr>
    <tr><td><code>370402</code></td><td>Shandong</td><td>Zaozhuang</td><td>Shizhong District</td></tr>
    <tr><td><code>370403</code></td><td>Shandong</td><td>Zaozhuang</td><td>Xuecheng District</td></tr>
    <tr><td><code>370404</code></td><td>Shandong</td><td>Zaozhuang</td><td>Yicheng District</td></tr>
    <tr><td><code>370405</code></td><td>Shandong</td><td>Zaozhuang</td><td>Tai'erzhuang District</td></tr>
    <tr><td><code>370406</code></td><td>Shandong</td><td>Zaozhuang</td><td>Shanting District</td></tr>
    <tr><td><code>370481</code></td><td>Shandong</td><td>Zaozhuang</td><td>Tengzhou</td></tr>
    <tr class="level-city"><td><code>370500</code></td><td>Shandong</td><td>Dongying</td><td></td></tr>
    <tr><td><code>370502</code></td><td>Shandong</td><td>Dongying</td><td>Dongying District</td></tr>
    <tr><td><code>370503</code></td><td>Shandong</td><td>Dongying</td><td>Hekou District</td></tr>
    <tr><td><code>370505</code></td><td>Shandong</td><td>Dongying</td><td>Kenli District</td></tr>
    <tr><td><code>370522</code></td><td>Shandong</td><td>Dongying</td><td>Lijin County</td></tr>
    <tr><td><code>370523</code></td><td>Shandong</td><td>Dongying</td><td>Guangrao County</td></tr>
    <tr class="level-city"><td><code>370600</code></td><td>Shandong</td><td>Yantai</td><td></td></tr>
    <tr><td><code>370602</code></td><td>Shandong</td><td>Yantai</td><td>Zhifu District</td></tr>
    <tr><td><code>370611</code></td><td>Shandong</td><td>Yantai</td><td>Fushan District</td></tr>
    <tr><td><code>370612</code></td><td>Shandong</td><td>Yantai</td><td>Muping District</td></tr>
    <tr><td><code>370613</code></td><td>Shandong</td><td>Yantai</td><td>Laishan District</td></tr>
    <tr><td><code>370614</code></td><td>Shandong</td><td>Yantai</td><td>Penglai District</td></tr>
    <tr><td><code>370681</code></td><td>Shandong</td><td>Yantai</td><td>Longkou</td></tr>
    <tr><td><code>370682</code></td><td>Shandong</td><td>Yantai</td><td>Laiyang</td></tr>
    <tr><td><code>370683</code></td><td>Shandong</td><td>Yantai</td><td>Laizhou</td></tr>
    <tr><td><code>370685</code></td><td>Shandong</td><td>Yantai</td><td>Zhaoyuan</td></tr>
    <tr><td><code>370686</code></td><td>Shandong</td><td>Yantai</td><td>Qixia</td></tr>
    <tr><td><code>370687</code></td><td>Shandong</td><td>Yantai</td><td>Haiyang</td></tr>
    <tr class="level-city"><td><code>370700</code></td><td>Shandong</td><td>Weifang</td><td></td></tr>
    <tr><td><code>370702</code></td><td>Shandong</td><td>Weifang</td><td>Weicheng District</td></tr>
    <tr><td><code>370703</code></td><td>Shandong</td><td>Weifang</td><td>Hanting District</td></tr>
    <tr><td><code>370704</code></td><td>Shandong</td><td>Weifang</td><td>Fangzi District</td></tr>
    <tr><td><code>370705</code></td><td>Shandong</td><td>Weifang</td><td>Kuiwen District</td></tr>
    <tr><td><code>370724</code></td><td>Shandong</td><td>Weifang</td><td>Linqu County</td></tr>
    <tr><td><code>370725</code></td><td>Shandong</td><td>Weifang</td><td>Changle County</td></tr>
    <tr><td><code>370781</code></td><td>Shandong</td><td>Weifang</td><td>Qingzhou</td></tr>
    <tr><td><code>370782</code></td><td>Shandong</td><td>Weifang</td><td>Zhucheng</td></tr>
    <tr><td><code>370783</code></td><td>Shandong</td><td>Weifang</td><td>Shouguang</td></tr>
    <tr><td><code>370784</code></td><td>Shandong</td><td>Weifang</td><td>Anqiu</td></tr>
    <tr><td><code>370785</code></td><td>Shandong</td><td>Weifang</td><td>Gaomi</td></tr>
    <tr><td><code>370786</code></td><td>Shandong</td><td>Weifang</td><td>Changyi</td></tr>
    <tr class="level-city"><td><code>370800</code></td><td>Shandong</td><td>Jining</td><td></td></tr>
    <tr><td><code>370811</code></td><td>Shandong</td><td>Jining</td><td>Rencheng District</td></tr>
    <tr><td><code>370812</code></td><td>Shandong</td><td>Jining</td><td>Yanzhou District</td></tr>
    <tr><td><code>370826</code></td><td>Shandong</td><td>Jining</td><td>Weishan County</td></tr>
    <tr><td><code>370827</code></td><td>Shandong</td><td>Jining</td><td>Yutai County</td></tr>
    <tr><td><code>370828</code></td><td>Shandong</td><td>Jining</td><td>Jinxiang County</td></tr>
    <tr><td><code>370829</code></td><td>Shandong</td><td>Jining</td><td>Jiaxiang County</td></tr>
    <tr><td><code>370830</code></td><td>Shandong</td><td>Jining</td><td>Wenshang County</td></tr>
    <tr><td><code>370831</code></td><td>Shandong</td><td>Jining</td><td>Sishui County</td></tr>
    <tr><td><code>370832</code></td><td>Shandong</td><td>Jining</td><td>Liangshan County</td></tr>
    <tr><td><code>370881</code></td><td>Shandong</td><td>Jining</td><td>Qufu</td></tr>
    <tr><td><code>370883</code></td><td>Shandong</td><td>Jining</td><td>Zoucheng</td></tr>
    <tr class="level-city"><td><code>370900</code></td><td>Shandong</td><td>Tai'an</td><td></td></tr>
    <tr><td><code>370902</code></td><td>Shandong</td><td>Tai'an</td><td>Taishan District</td></tr>
    <tr><td><code>370911</code></td><td>Shandong</td><td>Tai'an</td><td>Daiyue District</td></tr>
    <tr><td><code>370921</code></td><td>Shandong</td><td>Tai'an</td><td>Ningyang County</td></tr>
    <tr><td><code>370923</code></td><td>Shandong</td><td>Tai'an</td><td>Dongping County</td></tr>
    <tr><td><code>370982</code></td><td>Shandong</td><td>Tai'an</td><td>Xintai</td></tr>
    <tr><td><code>370983</code></td><td>Shandong</td><td>Tai'an</td><td>Feicheng</td></tr>
    <tr class="level-city"><td><code>371000</code></td><td>Shandong</td><td>Weihai</td><td></td></tr>
    <tr><td><code>371002</code></td><td>Shandong</td><td>Weihai</td><td>Huancui District</td></tr>
    <tr><td><code>371003</code></td><td>Shandong</td><td>Weihai</td><td>Wendeng District</td></tr>
    <tr><td><code>371082</code></td><td>Shandong</td><td>Weihai</td><td>Rongcheng</td></tr>
    <tr><td><code>371083</code></td><td>Shandong</td><td>Weihai</td><td>Rushan</td></tr>
    <tr class="level-city"><td><code>371100</code></td><td>Shandong</td><td>Rizhao</td><td></td></tr>
    <tr><td><code>371102</code></td><td>Shandong</td><td>Rizhao</td><td>Donggang District</td></tr>
    <tr><td><code>371103</code></td><td>Shandong</td><td>Rizhao</td><td>Lanshan District</td></tr>
    <tr><td><code>371121</code></td><td>Shandong</td><td>Rizhao</td><td>Wulian County</td></tr>
    <tr><td><code>371122</code></td><td>Shandong</td><td>Rizhao</td><td>Ju County</td></tr>
    <tr class="level-city"><td><code>371300</code></td><td>Shandong</td><td>Linyi</td><td></td></tr>
    <tr><td><code>371302</code></td><td>Shandong</td><td>Linyi</td><td>Lanshan District</td></tr>
    <tr><td><code>371311</code></td><td>Shandong</td><td>Linyi</td><td>Luozhuang District</td></tr>
    <tr><td><code>371312</code></td><td>Shandong</td><td>Linyi</td><td>Hedong District</td></tr>
    <tr><td><code>371321</code></td><td>Shandong</td><td>Linyi</td><td>Yinan County</td></tr>
    <tr><td><code>371322</code></td><td>Shandong</td><td>Linyi</td><td>Tancheng County</td></tr>
    <tr><td><code>371323</code></td><td>Shandong</td><td>Linyi</td><td>Yishui County</td></tr>
    <tr><td><code>371324</code></td><td>Shandong</td><td>Linyi</td><td>Lanling County</td></tr>
    <tr><td><code>371325</code></td><td>Shandong</td><td>Linyi</td><td>Fei County</td></tr>
    <tr><td><code>371326</code></td><td>Shandong</td><td>Linyi</td><td>Pingyi County</td></tr>
    <tr><td><code>371327</code></td><td>Shandong</td><td>Linyi</td><td>Junan County</td></tr>
    <tr><td><code>371328</code></td><td>Shandong</td><td>Linyi</td><td>Mengyin County</td></tr>
    <tr><td><code>371329</code></td><td>Shandong</td><td>Linyi</td><td>Linshu County</td></tr>
    <tr class="level-city"><td><code>371400</code></td><td>Shandong</td><td>Dezhou</td><td></td></tr>
    <tr><td><code>371402</code></td><td>Shandong</td><td>Dezhou</td><td>Decheng District</td></tr>
    <tr><td><code>371403</code></td><td>Shandong</td><td>Dezhou</td><td>Lingcheng District</td></tr>
    <tr><td><code>371422</code></td><td>Shandong</td><td>Dezhou</td><td>Ningjin County</td></tr>
    <tr><td><code>371423</code></td><td>Shandong</td><td>Dezhou</td><td>Qingyun County</td></tr>
    <tr><td><code>371424</code></td><td>Shandong</td><td>Dezhou</td><td>Linyi County</td></tr>
    <tr><td><code>371425</code></td><td>Shandong</td><td>Dezhou</td><td>Qihe County</td></tr>
    <tr><td><code>371426</code></td><td>Shandong</td><td>Dezhou</td><td>Pingyuan County</td></tr>
    <tr><td><code>371427</code></td><td>Shandong</td><td>Dezhou</td><td>Xiajin County</td></tr>
    <tr><td><code>371428</code></td><td>Shandong</td><td>Dezhou</td><td>Wucheng County</td></tr>
    <tr><td><code>371481</code></td><td>Shandong</td><td>Dezhou</td><td>Laoling</td></tr>
    <tr><td><code>371482</code></td><td>Shandong</td><td>Dezhou</td><td>Yucheng</td></tr>
    <tr class="level-city"><td><code>371500</code></td><td>Shandong</td><td>Liaocheng</td><td></td></tr>
    <tr><td><code>371502</code></td><td>Shandong</td><td>Liaocheng</td><td>Dongchangfu District</td></tr>
    <tr><td><code>371503</code></td><td>Shandong</td><td>Liaocheng</td><td>Chiping District</td></tr>
    <tr><td><code>371521</code></td><td>Shandong</td><td>Liaocheng</td><td>Yanggu County</td></tr>
    <tr><td><code>371522</code></td><td>Shandong</td><td>Liaocheng</td><td>Shen County</td></tr>
    <tr><td><code>371524</code></td><td>Shandong</td><td>Liaocheng</td><td>Dong'e County</td></tr>
    <tr><td><code>371525</code></td><td>Shandong</td><td>Liaocheng</td><td>Guan County</td></tr>
    <tr><td><code>371526</code></td><td>Shandong</td><td>Liaocheng</td><td>Gaotang County</td></tr>
    <tr><td><code>371581</code></td><td>Shandong</td><td>Liaocheng</td><td>Linqing</td></tr>
    <tr class="level-city"><td><code>371600</code></td><td>Shandong</td><td>Binzhou</td><td></td></tr>
    <tr><td><code>371602</code></td><td>Shandong</td><td>Binzhou</td><td>Bincheng District</td></tr>
    <tr><td><code>371603</code></td><td>Shandong</td><td>Binzhou</td><td>Zhanhua District</td></tr>
    <tr><td><code>371621</code></td><td>Shandong</td><td>Binzhou</td><td>Huimin County</td></tr>
    <tr><td><code>371622</code></td><td>Shandong</td><td>Binzhou</td><td>Yangxin County</td></tr>
    <tr><td><code>371623</code></td><td>Shandong</td><td>Binzhou</td><td>Wudi County</td></tr>
    <tr><td><code>371625</code></td><td>Shandong</td><td>Binzhou</td><td>Boxing County</td></tr>
    <tr><td><code>371681</code></td><td>Shandong</td><td>Binzhou</td><td>Zouping</td></tr>
    <tr class="level-city"><td><code>371700</code></td><td>Shandong</td><td>Heze</td><td></td></tr>
    <tr><td><code>371702</code></td><td>Shandong</td><td>Heze</td><td>Mudan District</td></tr>
    <tr><td><code>371703</code></td><td>Shandong</td><td>Heze</td><td>Dingtao District</td></tr>
    <tr><td><code>371721</code></td><td>Shandong</td><td>Heze</td><td>Cao County</td></tr>
    <tr><td><code>371722</code></td><td>Shandong</td><td>Heze</td><td>Shan County</td></tr>
    <tr><td><code>371723</code></td><td>Shandong</td><td>Heze</td><td>Chengwu County</td></tr>
    <tr><td><code>371724</code></td><td>Shandong</td><td>Heze</td><td>Juye County</td></tr>
    <tr><td><code>371725</code></td><td>Shandong</td><td>Heze</td><td>Yuncheng County</td></tr>
    <tr><td><code>371726</code></td><td>Shandong</td><td>Heze</td><td>Juancheng County</td></tr>
    <tr><td><code>371728</code></td><td>Shandong</td><td>Heze</td><td>Dongming County</td></tr>
  </tbody>
</table>


### Henan (410000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>410000</code></td><td>Henan</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>410100</code></td><td>Henan</td><td>Zhengzhou</td><td></td></tr>
    <tr><td><code>410102</code></td><td>Henan</td><td>Zhengzhou</td><td>Zhongyuan District</td></tr>
    <tr><td><code>410103</code></td><td>Henan</td><td>Zhengzhou</td><td>Erqi District</td></tr>
    <tr><td><code>410104</code></td><td>Henan</td><td>Zhengzhou</td><td>Guanchenghuizu District</td></tr>
    <tr><td><code>410105</code></td><td>Henan</td><td>Zhengzhou</td><td>Jinshui District</td></tr>
    <tr><td><code>410106</code></td><td>Henan</td><td>Zhengzhou</td><td>Shangjie District</td></tr>
    <tr><td><code>410108</code></td><td>Henan</td><td>Zhengzhou</td><td>Huiji District</td></tr>
    <tr><td><code>410122</code></td><td>Henan</td><td>Zhengzhou</td><td>Zhongmu County</td></tr>
    <tr><td><code>410181</code></td><td>Henan</td><td>Zhengzhou</td><td>Gongyi</td></tr>
    <tr><td><code>410182</code></td><td>Henan</td><td>Zhengzhou</td><td>Xingyang</td></tr>
    <tr><td><code>410183</code></td><td>Henan</td><td>Zhengzhou</td><td>Xinmi</td></tr>
    <tr><td><code>410184</code></td><td>Henan</td><td>Zhengzhou</td><td>Xinzheng</td></tr>
    <tr><td><code>410185</code></td><td>Henan</td><td>Zhengzhou</td><td>Dengfeng</td></tr>
    <tr class="level-city"><td><code>410200</code></td><td>Henan</td><td>Kaifeng</td><td></td></tr>
    <tr><td><code>410202</code></td><td>Henan</td><td>Kaifeng</td><td>Longting District</td></tr>
    <tr><td><code>410203</code></td><td>Henan</td><td>Kaifeng</td><td>Shunhehuizu District</td></tr>
    <tr><td><code>410204</code></td><td>Henan</td><td>Kaifeng</td><td>Gulou District</td></tr>
    <tr><td><code>410205</code></td><td>Henan</td><td>Kaifeng</td><td>Yuwangtai District</td></tr>
    <tr><td><code>410212</code></td><td>Henan</td><td>Kaifeng</td><td>Xiangfu District</td></tr>
    <tr><td><code>410221</code></td><td>Henan</td><td>Kaifeng</td><td>Qi County</td></tr>
    <tr><td><code>410222</code></td><td>Henan</td><td>Kaifeng</td><td>Tongxu County</td></tr>
    <tr><td><code>410223</code></td><td>Henan</td><td>Kaifeng</td><td>Weishi County</td></tr>
    <tr><td><code>410225</code></td><td>Henan</td><td>Kaifeng</td><td>Lankao County</td></tr>
    <tr class="level-city"><td><code>410300</code></td><td>Henan</td><td>Luoyang</td><td></td></tr>
    <tr><td><code>410302</code></td><td>Henan</td><td>Luoyang</td><td>Laocheng District</td></tr>
    <tr><td><code>410303</code></td><td>Henan</td><td>Luoyang</td><td>Xigong District</td></tr>
    <tr><td><code>410304</code></td><td>Henan</td><td>Luoyang</td><td>Chanhehuizu District</td></tr>
    <tr><td><code>410305</code></td><td>Henan</td><td>Luoyang</td><td>Jianxi District</td></tr>
    <tr><td><code>410307</code></td><td>Henan</td><td>Luoyang</td><td>Yanshi District</td></tr>
    <tr><td><code>410308</code></td><td>Henan</td><td>Luoyang</td><td>Mengjin District</td></tr>
    <tr><td><code>410311</code></td><td>Henan</td><td>Luoyang</td><td>Luolong District</td></tr>
    <tr><td><code>410323</code></td><td>Henan</td><td>Luoyang</td><td>Xin'an County</td></tr>
    <tr><td><code>410324</code></td><td>Henan</td><td>Luoyang</td><td>Luanchuan County</td></tr>
    <tr><td><code>410325</code></td><td>Henan</td><td>Luoyang</td><td>Song County</td></tr>
    <tr><td><code>410326</code></td><td>Henan</td><td>Luoyang</td><td>Ruyang County</td></tr>
    <tr><td><code>410327</code></td><td>Henan</td><td>Luoyang</td><td>Yiyang County</td></tr>
    <tr><td><code>410328</code></td><td>Henan</td><td>Luoyang</td><td>Luoning County</td></tr>
    <tr><td><code>410329</code></td><td>Henan</td><td>Luoyang</td><td>Yichuan County</td></tr>
    <tr class="level-city"><td><code>410400</code></td><td>Henan</td><td>Pingdingshan</td><td></td></tr>
    <tr><td><code>410402</code></td><td>Henan</td><td>Pingdingshan</td><td>Xinhua District</td></tr>
    <tr><td><code>410403</code></td><td>Henan</td><td>Pingdingshan</td><td>Weidong District</td></tr>
    <tr><td><code>410404</code></td><td>Henan</td><td>Pingdingshan</td><td>Shilong District</td></tr>
    <tr><td><code>410411</code></td><td>Henan</td><td>Pingdingshan</td><td>Zhanhe District</td></tr>
    <tr><td><code>410421</code></td><td>Henan</td><td>Pingdingshan</td><td>Baofeng County</td></tr>
    <tr><td><code>410422</code></td><td>Henan</td><td>Pingdingshan</td><td>Ye County</td></tr>
    <tr><td><code>410423</code></td><td>Henan</td><td>Pingdingshan</td><td>Lushan County</td></tr>
    <tr><td><code>410425</code></td><td>Henan</td><td>Pingdingshan</td><td>Jia County</td></tr>
    <tr><td><code>410481</code></td><td>Henan</td><td>Pingdingshan</td><td>Wugang</td></tr>
    <tr><td><code>410482</code></td><td>Henan</td><td>Pingdingshan</td><td>Ruzhou</td></tr>
    <tr class="level-city"><td><code>410500</code></td><td>Henan</td><td>Anyang</td><td></td></tr>
    <tr><td><code>410502</code></td><td>Henan</td><td>Anyang</td><td>Wenfeng District</td></tr>
    <tr><td><code>410503</code></td><td>Henan</td><td>Anyang</td><td>Beiguan District</td></tr>
    <tr><td><code>410505</code></td><td>Henan</td><td>Anyang</td><td>Yindou District</td></tr>
    <tr><td><code>410506</code></td><td>Henan</td><td>Anyang</td><td>Long'an District</td></tr>
    <tr><td><code>410522</code></td><td>Henan</td><td>Anyang</td><td>Anyang County</td></tr>
    <tr><td><code>410523</code></td><td>Henan</td><td>Anyang</td><td>Tangyin County</td></tr>
    <tr><td><code>410526</code></td><td>Henan</td><td>Anyang</td><td>Hua County</td></tr>
    <tr><td><code>410527</code></td><td>Henan</td><td>Anyang</td><td>Neihuang County</td></tr>
    <tr><td><code>410581</code></td><td>Henan</td><td>Anyang</td><td>Linzhou</td></tr>
    <tr class="level-city"><td><code>410600</code></td><td>Henan</td><td>Hebi</td><td></td></tr>
    <tr><td><code>410602</code></td><td>Henan</td><td>Hebi</td><td>Heshan District</td></tr>
    <tr><td><code>410603</code></td><td>Henan</td><td>Hebi</td><td>Shancheng District</td></tr>
    <tr><td><code>410611</code></td><td>Henan</td><td>Hebi</td><td>Qibin District</td></tr>
    <tr><td><code>410621</code></td><td>Henan</td><td>Hebi</td><td>Jun County</td></tr>
    <tr><td><code>410622</code></td><td>Henan</td><td>Hebi</td><td>Qi County</td></tr>
    <tr class="level-city"><td><code>410700</code></td><td>Henan</td><td>Xinxiang</td><td></td></tr>
    <tr><td><code>410702</code></td><td>Henan</td><td>Xinxiang</td><td>Hongqi District</td></tr>
    <tr><td><code>410703</code></td><td>Henan</td><td>Xinxiang</td><td>Weibin District</td></tr>
    <tr><td><code>410704</code></td><td>Henan</td><td>Xinxiang</td><td>Fengquan District</td></tr>
    <tr><td><code>410711</code></td><td>Henan</td><td>Xinxiang</td><td>Muye District</td></tr>
    <tr><td><code>410721</code></td><td>Henan</td><td>Xinxiang</td><td>Xinxiang County</td></tr>
    <tr><td><code>410724</code></td><td>Henan</td><td>Xinxiang</td><td>Huojia County</td></tr>
    <tr><td><code>410725</code></td><td>Henan</td><td>Xinxiang</td><td>Yuanyang County</td></tr>
    <tr><td><code>410726</code></td><td>Henan</td><td>Xinxiang</td><td>Yanjin County</td></tr>
    <tr><td><code>410727</code></td><td>Henan</td><td>Xinxiang</td><td>Fengqiu County</td></tr>
    <tr><td><code>410781</code></td><td>Henan</td><td>Xinxiang</td><td>Weihui</td></tr>
    <tr><td><code>410782</code></td><td>Henan</td><td>Xinxiang</td><td>Huixian</td></tr>
    <tr><td><code>410783</code></td><td>Henan</td><td>Xinxiang</td><td>Changyuan</td></tr>
    <tr class="level-city"><td><code>410800</code></td><td>Henan</td><td>Jiaozuo</td><td></td></tr>
    <tr><td><code>410802</code></td><td>Henan</td><td>Jiaozuo</td><td>Jiefang District</td></tr>
    <tr><td><code>410803</code></td><td>Henan</td><td>Jiaozuo</td><td>Zhongzhan District</td></tr>
    <tr><td><code>410804</code></td><td>Henan</td><td>Jiaozuo</td><td>Macun District</td></tr>
    <tr><td><code>410811</code></td><td>Henan</td><td>Jiaozuo</td><td>Shanyang District</td></tr>
    <tr><td><code>410821</code></td><td>Henan</td><td>Jiaozuo</td><td>Xiuwu County</td></tr>
    <tr><td><code>410822</code></td><td>Henan</td><td>Jiaozuo</td><td>Bo'ai County</td></tr>
    <tr><td><code>410823</code></td><td>Henan</td><td>Jiaozuo</td><td>Wuzhi County</td></tr>
    <tr><td><code>410825</code></td><td>Henan</td><td>Jiaozuo</td><td>Wen County</td></tr>
    <tr><td><code>410882</code></td><td>Henan</td><td>Jiaozuo</td><td>Qinyang</td></tr>
    <tr><td><code>410883</code></td><td>Henan</td><td>Jiaozuo</td><td>Mengzhou</td></tr>
    <tr class="level-city"><td><code>410900</code></td><td>Henan</td><td>Puyang</td><td></td></tr>
    <tr><td><code>410902</code></td><td>Henan</td><td>Puyang</td><td>Hualong District</td></tr>
    <tr><td><code>410922</code></td><td>Henan</td><td>Puyang</td><td>Qingfeng County</td></tr>
    <tr><td><code>410923</code></td><td>Henan</td><td>Puyang</td><td>Nanyue County</td></tr>
    <tr><td><code>410926</code></td><td>Henan</td><td>Puyang</td><td>Fan County</td></tr>
    <tr><td><code>410927</code></td><td>Henan</td><td>Puyang</td><td>Taiqian County</td></tr>
    <tr><td><code>410928</code></td><td>Henan</td><td>Puyang</td><td>Puyang County</td></tr>
    <tr class="level-city"><td><code>411000</code></td><td>Henan</td><td>Xuchang</td><td></td></tr>
    <tr><td><code>411002</code></td><td>Henan</td><td>Xuchang</td><td>Weidou District</td></tr>
    <tr><td><code>411003</code></td><td>Henan</td><td>Xuchang</td><td>Jian'an District</td></tr>
    <tr><td><code>411024</code></td><td>Henan</td><td>Xuchang</td><td>Yanling County</td></tr>
    <tr><td><code>411025</code></td><td>Henan</td><td>Xuchang</td><td>Xiangcheng County</td></tr>
    <tr><td><code>411081</code></td><td>Henan</td><td>Xuchang</td><td>Yuzhou</td></tr>
    <tr><td><code>411082</code></td><td>Henan</td><td>Xuchang</td><td>Changge</td></tr>
    <tr class="level-city"><td><code>411100</code></td><td>Henan</td><td>Tahe</td><td></td></tr>
    <tr><td><code>411102</code></td><td>Henan</td><td>Tahe</td><td>Yuanhui District</td></tr>
    <tr><td><code>411103</code></td><td>Henan</td><td>Tahe</td><td>Yancheng District</td></tr>
    <tr><td><code>411104</code></td><td>Henan</td><td>Tahe</td><td>Zhaoling District</td></tr>
    <tr><td><code>411121</code></td><td>Henan</td><td>Tahe</td><td>Wuyang County</td></tr>
    <tr><td><code>411122</code></td><td>Henan</td><td>Tahe</td><td>Linying County</td></tr>
    <tr class="level-city"><td><code>411200</code></td><td>Henan</td><td>Sanmenxia</td><td></td></tr>
    <tr><td><code>411202</code></td><td>Henan</td><td>Sanmenxia</td><td>Hubin District</td></tr>
    <tr><td><code>411203</code></td><td>Henan</td><td>Sanmenxia</td><td>Shanzhou District</td></tr>
    <tr><td><code>411221</code></td><td>Henan</td><td>Sanmenxia</td><td>Mianchi County</td></tr>
    <tr><td><code>411224</code></td><td>Henan</td><td>Sanmenxia</td><td>Lushi County</td></tr>
    <tr><td><code>411281</code></td><td>Henan</td><td>Sanmenxia</td><td>Yima</td></tr>
    <tr><td><code>411282</code></td><td>Henan</td><td>Sanmenxia</td><td>Lingbao</td></tr>
    <tr class="level-city"><td><code>411300</code></td><td>Henan</td><td>Nanyang</td><td></td></tr>
    <tr><td><code>411302</code></td><td>Henan</td><td>Nanyang</td><td>Wancheng District</td></tr>
    <tr><td><code>411303</code></td><td>Henan</td><td>Nanyang</td><td>Wolong District</td></tr>
    <tr><td><code>411321</code></td><td>Henan</td><td>Nanyang</td><td>Nanzhao County</td></tr>
    <tr><td><code>411322</code></td><td>Henan</td><td>Nanyang</td><td>Fangcheng County</td></tr>
    <tr><td><code>411323</code></td><td>Henan</td><td>Nanyang</td><td>Xixia County</td></tr>
    <tr><td><code>411324</code></td><td>Henan</td><td>Nanyang</td><td>Zhenping County</td></tr>
    <tr><td><code>411325</code></td><td>Henan</td><td>Nanyang</td><td>Neixiang County</td></tr>
    <tr><td><code>411326</code></td><td>Henan</td><td>Nanyang</td><td>Xichuan County</td></tr>
    <tr><td><code>411327</code></td><td>Henan</td><td>Nanyang</td><td>Sheqi County</td></tr>
    <tr><td><code>411328</code></td><td>Henan</td><td>Nanyang</td><td>Tanghe County</td></tr>
    <tr><td><code>411329</code></td><td>Henan</td><td>Nanyang</td><td>Xinye County</td></tr>
    <tr><td><code>411330</code></td><td>Henan</td><td>Nanyang</td><td>Tongbai County</td></tr>
    <tr><td><code>411381</code></td><td>Henan</td><td>Nanyang</td><td>Dengzhou</td></tr>
    <tr class="level-city"><td><code>411400</code></td><td>Henan</td><td>Shangqiu</td><td></td></tr>
    <tr><td><code>411402</code></td><td>Henan</td><td>Shangqiu</td><td>Liangyuan District</td></tr>
    <tr><td><code>411403</code></td><td>Henan</td><td>Shangqiu</td><td>Suiyang District</td></tr>
    <tr><td><code>411421</code></td><td>Henan</td><td>Shangqiu</td><td>Minquan County</td></tr>
    <tr><td><code>411422</code></td><td>Henan</td><td>Shangqiu</td><td>Sui County</td></tr>
    <tr><td><code>411423</code></td><td>Henan</td><td>Shangqiu</td><td>Ningling County</td></tr>
    <tr><td><code>411424</code></td><td>Henan</td><td>Shangqiu</td><td>Zhecheng County</td></tr>
    <tr><td><code>411425</code></td><td>Henan</td><td>Shangqiu</td><td>Yucheng County</td></tr>
    <tr><td><code>411426</code></td><td>Henan</td><td>Shangqiu</td><td>Xiayi County</td></tr>
    <tr><td><code>411481</code></td><td>Henan</td><td>Shangqiu</td><td>Yongcheng</td></tr>
    <tr class="level-city"><td><code>411500</code></td><td>Henan</td><td>Xinyang</td><td></td></tr>
    <tr><td><code>411502</code></td><td>Henan</td><td>Xinyang</td><td>Shihe District</td></tr>
    <tr><td><code>411503</code></td><td>Henan</td><td>Xinyang</td><td>Pingqiao District</td></tr>
    <tr><td><code>411521</code></td><td>Henan</td><td>Xinyang</td><td>Luoshan County</td></tr>
    <tr><td><code>411522</code></td><td>Henan</td><td>Xinyang</td><td>Guangshan County</td></tr>
    <tr><td><code>411523</code></td><td>Henan</td><td>Xinyang</td><td>Xin County</td></tr>
    <tr><td><code>411524</code></td><td>Henan</td><td>Xinyang</td><td>Shangcheng County</td></tr>
    <tr><td><code>411525</code></td><td>Henan</td><td>Xinyang</td><td>Gushi County</td></tr>
    <tr><td><code>411526</code></td><td>Henan</td><td>Xinyang</td><td>Huangchuan County</td></tr>
    <tr><td><code>411527</code></td><td>Henan</td><td>Xinyang</td><td>Huaibin County</td></tr>
    <tr><td><code>411528</code></td><td>Henan</td><td>Xinyang</td><td>Xi County</td></tr>
    <tr class="level-city"><td><code>411600</code></td><td>Henan</td><td>Zhoukou</td><td></td></tr>
    <tr><td><code>411602</code></td><td>Henan</td><td>Zhoukou</td><td>Chuanhui District</td></tr>
    <tr><td><code>411603</code></td><td>Henan</td><td>Zhoukou</td><td>Huaiyang District</td></tr>
    <tr><td><code>411621</code></td><td>Henan</td><td>Zhoukou</td><td>Fugou County</td></tr>
    <tr><td><code>411622</code></td><td>Henan</td><td>Zhoukou</td><td>Xihua County</td></tr>
    <tr><td><code>411623</code></td><td>Henan</td><td>Zhoukou</td><td>Shangshui County</td></tr>
    <tr><td><code>411624</code></td><td>Henan</td><td>Zhoukou</td><td>Shenqiu County</td></tr>
    <tr><td><code>411625</code></td><td>Henan</td><td>Zhoukou</td><td>Dancheng County</td></tr>
    <tr><td><code>411627</code></td><td>Henan</td><td>Zhoukou</td><td>Taikang County</td></tr>
    <tr><td><code>411628</code></td><td>Henan</td><td>Zhoukou</td><td>Luyi County</td></tr>
    <tr><td><code>411681</code></td><td>Henan</td><td>Zhoukou</td><td>Xiangcheng</td></tr>
    <tr class="level-city"><td><code>411700</code></td><td>Henan</td><td>Zhumadian</td><td></td></tr>
    <tr><td><code>411702</code></td><td>Henan</td><td>Zhumadian</td><td>Yicheng District</td></tr>
    <tr><td><code>411721</code></td><td>Henan</td><td>Zhumadian</td><td>Xiping County</td></tr>
    <tr><td><code>411722</code></td><td>Henan</td><td>Zhumadian</td><td>Shangcai County</td></tr>
    <tr><td><code>411723</code></td><td>Henan</td><td>Zhumadian</td><td>Pingyu County</td></tr>
    <tr><td><code>411724</code></td><td>Henan</td><td>Zhumadian</td><td>Zhengyang County</td></tr>
    <tr><td><code>411725</code></td><td>Henan</td><td>Zhumadian</td><td>Queshan County</td></tr>
    <tr><td><code>411726</code></td><td>Henan</td><td>Zhumadian</td><td>Biyang County</td></tr>
    <tr><td><code>411727</code></td><td>Henan</td><td>Zhumadian</td><td>Runan County</td></tr>
    <tr><td><code>411728</code></td><td>Henan</td><td>Zhumadian</td><td>Suiping County</td></tr>
    <tr><td><code>411729</code></td><td>Henan</td><td>Zhumadian</td><td>Xincai County</td></tr>
    <tr><td><code>419001</code></td><td>Henan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Jiyuan</td></tr>
  </tbody>
</table>


### Hubei (420000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>420000</code></td><td>Hubei</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>420100</code></td><td>Hubei</td><td>Wuhan</td><td></td></tr>
    <tr><td><code>420102</code></td><td>Hubei</td><td>Wuhan</td><td>Jiang'an District</td></tr>
    <tr><td><code>420103</code></td><td>Hubei</td><td>Wuhan</td><td>Jianghan District</td></tr>
    <tr><td><code>420104</code></td><td>Hubei</td><td>Wuhan</td><td>Qiaokou District</td></tr>
    <tr><td><code>420105</code></td><td>Hubei</td><td>Wuhan</td><td>Hanyang District</td></tr>
    <tr><td><code>420106</code></td><td>Hubei</td><td>Wuhan</td><td>Wuchang District</td></tr>
    <tr><td><code>420107</code></td><td>Hubei</td><td>Wuhan</td><td>Qingshan District</td></tr>
    <tr><td><code>420111</code></td><td>Hubei</td><td>Wuhan</td><td>Hongshan District</td></tr>
    <tr><td><code>420112</code></td><td>Hubei</td><td>Wuhan</td><td>Dongxihu District</td></tr>
    <tr><td><code>420113</code></td><td>Hubei</td><td>Wuhan</td><td>Hannan District</td></tr>
    <tr><td><code>420114</code></td><td>Hubei</td><td>Wuhan</td><td>Caidian District</td></tr>
    <tr><td><code>420115</code></td><td>Hubei</td><td>Wuhan</td><td>Jiangxia District</td></tr>
    <tr><td><code>420116</code></td><td>Hubei</td><td>Wuhan</td><td>Huangpi District</td></tr>
    <tr><td><code>420117</code></td><td>Hubei</td><td>Wuhan</td><td>Xinzhou District</td></tr>
    <tr class="level-city"><td><code>420200</code></td><td>Hubei</td><td>Huangshi</td><td></td></tr>
    <tr><td><code>420202</code></td><td>Hubei</td><td>Huangshi</td><td>Huangshigang District</td></tr>
    <tr><td><code>420203</code></td><td>Hubei</td><td>Huangshi</td><td>Xisaishan District</td></tr>
    <tr><td><code>420204</code></td><td>Hubei</td><td>Huangshi</td><td>Xialu District</td></tr>
    <tr><td><code>420205</code></td><td>Hubei</td><td>Huangshi</td><td>Tieshan District</td></tr>
    <tr><td><code>420222</code></td><td>Hubei</td><td>Huangshi</td><td>Yangxin County</td></tr>
    <tr><td><code>420281</code></td><td>Hubei</td><td>Huangshi</td><td>Daye</td></tr>
    <tr class="level-city"><td><code>420300</code></td><td>Hubei</td><td>Shiyan</td><td></td></tr>
    <tr><td><code>420302</code></td><td>Hubei</td><td>Shiyan</td><td>Maojian District</td></tr>
    <tr><td><code>420303</code></td><td>Hubei</td><td>Shiyan</td><td>Zhangwan District</td></tr>
    <tr><td><code>420304</code></td><td>Hubei</td><td>Shiyan</td><td>Yunyang District</td></tr>
    <tr><td><code>420322</code></td><td>Hubei</td><td>Shiyan</td><td>Yunxi County</td></tr>
    <tr><td><code>420323</code></td><td>Hubei</td><td>Shiyan</td><td>Zhushan County</td></tr>
    <tr><td><code>420324</code></td><td>Hubei</td><td>Shiyan</td><td>Zhuxi County</td></tr>
    <tr><td><code>420325</code></td><td>Hubei</td><td>Shiyan</td><td>Fang County</td></tr>
    <tr><td><code>420381</code></td><td>Hubei</td><td>Shiyan</td><td>Danjiangkou</td></tr>
    <tr class="level-city"><td><code>420500</code></td><td>Hubei</td><td>Yichang</td><td></td></tr>
    <tr><td><code>420502</code></td><td>Hubei</td><td>Yichang</td><td>Xiling District</td></tr>
    <tr><td><code>420503</code></td><td>Hubei</td><td>Yichang</td><td>Wujiagang District</td></tr>
    <tr><td><code>420504</code></td><td>Hubei</td><td>Yichang</td><td>Dianjun District</td></tr>
    <tr><td><code>420505</code></td><td>Hubei</td><td>Yichang</td><td>Xiaoting District</td></tr>
    <tr><td><code>420506</code></td><td>Hubei</td><td>Yichang</td><td>Yiling District</td></tr>
    <tr><td><code>420525</code></td><td>Hubei</td><td>Yichang</td><td>Yuan'an County</td></tr>
    <tr><td><code>420526</code></td><td>Hubei</td><td>Yichang</td><td>Xingshan County</td></tr>
    <tr><td><code>420527</code></td><td>Hubei</td><td>Yichang</td><td>Zigui County</td></tr>
    <tr><td><code>420528</code></td><td>Hubei</td><td>Yichang</td><td>Changyang Tujia Autonomous County</td></tr>
    <tr><td><code>420529</code></td><td>Hubei</td><td>Yichang</td><td>Wufeng Tujia Autonomous County</td></tr>
    <tr><td><code>420581</code></td><td>Hubei</td><td>Yichang</td><td>Yidou</td></tr>
    <tr><td><code>420582</code></td><td>Hubei</td><td>Yichang</td><td>Dangyang</td></tr>
    <tr><td><code>420583</code></td><td>Hubei</td><td>Yichang</td><td>Zhijiang</td></tr>
    <tr class="level-city"><td><code>420600</code></td><td>Hubei</td><td>Xiangyang</td><td></td></tr>
    <tr><td><code>420602</code></td><td>Hubei</td><td>Xiangyang</td><td>Xiangcheng District</td></tr>
    <tr><td><code>420606</code></td><td>Hubei</td><td>Xiangyang</td><td>Fancheng District</td></tr>
    <tr><td><code>420607</code></td><td>Hubei</td><td>Xiangyang</td><td>Xiangzhou District</td></tr>
    <tr><td><code>420624</code></td><td>Hubei</td><td>Xiangyang</td><td>Nanzhang County</td></tr>
    <tr><td><code>420625</code></td><td>Hubei</td><td>Xiangyang</td><td>Gucheng County</td></tr>
    <tr><td><code>420626</code></td><td>Hubei</td><td>Xiangyang</td><td>Baokang County</td></tr>
    <tr><td><code>420682</code></td><td>Hubei</td><td>Xiangyang</td><td>Laohekou</td></tr>
    <tr><td><code>420683</code></td><td>Hubei</td><td>Xiangyang</td><td>Zaoyang</td></tr>
    <tr><td><code>420684</code></td><td>Hubei</td><td>Xiangyang</td><td>Yicheng</td></tr>
    <tr class="level-city"><td><code>420700</code></td><td>Hubei</td><td>Ezhou</td><td></td></tr>
    <tr><td><code>420702</code></td><td>Hubei</td><td>Ezhou</td><td>Liangzihu District</td></tr>
    <tr><td><code>420703</code></td><td>Hubei</td><td>Ezhou</td><td>Huarong District</td></tr>
    <tr><td><code>420704</code></td><td>Hubei</td><td>Ezhou</td><td>Echeng District</td></tr>
    <tr class="level-city"><td><code>420800</code></td><td>Hubei</td><td>Jingmen</td><td></td></tr>
    <tr><td><code>420802</code></td><td>Hubei</td><td>Jingmen</td><td>Dongbao District</td></tr>
    <tr><td><code>420804</code></td><td>Hubei</td><td>Jingmen</td><td>Duodao District</td></tr>
    <tr><td><code>420822</code></td><td>Hubei</td><td>Jingmen</td><td>Shayang County</td></tr>
    <tr><td><code>420881</code></td><td>Hubei</td><td>Jingmen</td><td>Zhongxiang</td></tr>
    <tr><td><code>420882</code></td><td>Hubei</td><td>Jingmen</td><td>Jingshan</td></tr>
    <tr class="level-city"><td><code>420900</code></td><td>Hubei</td><td>Xiaogan</td><td></td></tr>
    <tr><td><code>420902</code></td><td>Hubei</td><td>Xiaogan</td><td>Xiaonan District</td></tr>
    <tr><td><code>420921</code></td><td>Hubei</td><td>Xiaogan</td><td>Xiaochang County</td></tr>
    <tr><td><code>420922</code></td><td>Hubei</td><td>Xiaogan</td><td>Dawu County</td></tr>
    <tr><td><code>420923</code></td><td>Hubei</td><td>Xiaogan</td><td>Yunmeng County</td></tr>
    <tr><td><code>420981</code></td><td>Hubei</td><td>Xiaogan</td><td>Yingcheng</td></tr>
    <tr><td><code>420982</code></td><td>Hubei</td><td>Xiaogan</td><td>Anlu</td></tr>
    <tr><td><code>420984</code></td><td>Hubei</td><td>Xiaogan</td><td>Hanchuan</td></tr>
    <tr class="level-city"><td><code>421000</code></td><td>Hubei</td><td>Jingzhou</td><td></td></tr>
    <tr><td><code>421002</code></td><td>Hubei</td><td>Jingzhou</td><td>Shashi District</td></tr>
    <tr><td><code>421003</code></td><td>Hubei</td><td>Jingzhou</td><td>Jingzhou District</td></tr>
    <tr><td><code>421022</code></td><td>Hubei</td><td>Jingzhou</td><td>Gong'an County</td></tr>
    <tr><td><code>421024</code></td><td>Hubei</td><td>Jingzhou</td><td>Jiangling County</td></tr>
    <tr><td><code>421081</code></td><td>Hubei</td><td>Jingzhou</td><td>Shishou</td></tr>
    <tr><td><code>421083</code></td><td>Hubei</td><td>Jingzhou</td><td>Honghu</td></tr>
    <tr><td><code>421087</code></td><td>Hubei</td><td>Jingzhou</td><td>Songzi</td></tr>
    <tr><td><code>421088</code></td><td>Hubei</td><td>Jingzhou</td><td>Jianli</td></tr>
    <tr class="level-city"><td><code>421100</code></td><td>Hubei</td><td>Huanggang</td><td></td></tr>
    <tr><td><code>421102</code></td><td>Hubei</td><td>Huanggang</td><td>Huangzhou District</td></tr>
    <tr><td><code>421121</code></td><td>Hubei</td><td>Huanggang</td><td>Tuanfeng County</td></tr>
    <tr><td><code>421122</code></td><td>Hubei</td><td>Huanggang</td><td>Hong'an County</td></tr>
    <tr><td><code>421123</code></td><td>Hubei</td><td>Huanggang</td><td>Luotian County</td></tr>
    <tr><td><code>421124</code></td><td>Hubei</td><td>Huanggang</td><td>Yingshan County</td></tr>
    <tr><td><code>421125</code></td><td>Hubei</td><td>Huanggang</td><td>Xishui County</td></tr>
    <tr><td><code>421126</code></td><td>Hubei</td><td>Huanggang</td><td>Qichun County</td></tr>
    <tr><td><code>421127</code></td><td>Hubei</td><td>Huanggang</td><td>Huangmei County</td></tr>
    <tr><td><code>421181</code></td><td>Hubei</td><td>Huanggang</td><td>Macheng</td></tr>
    <tr><td><code>421182</code></td><td>Hubei</td><td>Huanggang</td><td>Wuxue</td></tr>
    <tr class="level-city"><td><code>421200</code></td><td>Hubei</td><td>Xianning</td><td></td></tr>
    <tr><td><code>421202</code></td><td>Hubei</td><td>Xianning</td><td>Xian'an District</td></tr>
    <tr><td><code>421221</code></td><td>Hubei</td><td>Xianning</td><td>Jiayu County</td></tr>
    <tr><td><code>421222</code></td><td>Hubei</td><td>Xianning</td><td>Tongcheng County</td></tr>
    <tr><td><code>421223</code></td><td>Hubei</td><td>Xianning</td><td>Chongyang County</td></tr>
    <tr><td><code>421224</code></td><td>Hubei</td><td>Xianning</td><td>Tongshan County</td></tr>
    <tr><td><code>421281</code></td><td>Hubei</td><td>Xianning</td><td>Chibi</td></tr>
    <tr class="level-city"><td><code>421300</code></td><td>Hubei</td><td>Suizhou</td><td></td></tr>
    <tr><td><code>421303</code></td><td>Hubei</td><td>Suizhou</td><td>Cengdou District</td></tr>
    <tr><td><code>421321</code></td><td>Hubei</td><td>Suizhou</td><td>Sui County</td></tr>
    <tr><td><code>421381</code></td><td>Hubei</td><td>Suizhou</td><td>Guangshui</td></tr>
    <tr class="level-city"><td><code>422800</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>422801</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td>Enshi</td></tr>
    <tr><td><code>422802</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td>Lichuan</td></tr>
    <tr><td><code>422822</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td>Jianshi County</td></tr>
    <tr><td><code>422823</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td>Badong County</td></tr>
    <tr><td><code>422825</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td>Xuan'en County</td></tr>
    <tr><td><code>422826</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td>Xianfeng County</td></tr>
    <tr><td><code>422827</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td>Laifeng County</td></tr>
    <tr><td><code>422828</code></td><td>Hubei</td><td>Enshi Tujia Miao Autonomous Prefecture</td><td>Hefeng County</td></tr>
    <tr><td><code>429004</code></td><td>Hubei</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Xiantao</td></tr>
    <tr><td><code>429005</code></td><td>Hubei</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Qianjiang</td></tr>
    <tr><td><code>429006</code></td><td>Hubei</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Tianmen</td></tr>
    <tr><td><code>429021</code></td><td>Hubei</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Shennongjia Forestry District</td></tr>
  </tbody>
</table>


### Hunan (430000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>430000</code></td><td>Hunan</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>430100</code></td><td>Hunan</td><td>Changsha</td><td></td></tr>
    <tr><td><code>430102</code></td><td>Hunan</td><td>Changsha</td><td>Furong District</td></tr>
    <tr><td><code>430103</code></td><td>Hunan</td><td>Changsha</td><td>Tianxin District</td></tr>
    <tr><td><code>430104</code></td><td>Hunan</td><td>Changsha</td><td>Yuelu District</td></tr>
    <tr><td><code>430105</code></td><td>Hunan</td><td>Changsha</td><td>Kaifu District</td></tr>
    <tr><td><code>430111</code></td><td>Hunan</td><td>Changsha</td><td>Yuhua District</td></tr>
    <tr><td><code>430112</code></td><td>Hunan</td><td>Changsha</td><td>Wangcheng District</td></tr>
    <tr><td><code>430121</code></td><td>Hunan</td><td>Changsha</td><td>Changsha County</td></tr>
    <tr><td><code>430181</code></td><td>Hunan</td><td>Changsha</td><td>Liuyang</td></tr>
    <tr><td><code>430182</code></td><td>Hunan</td><td>Changsha</td><td>Ningxiang</td></tr>
    <tr class="level-city"><td><code>430200</code></td><td>Hunan</td><td>Zhuzhou</td><td></td></tr>
    <tr><td><code>430202</code></td><td>Hunan</td><td>Zhuzhou</td><td>Hetang District</td></tr>
    <tr><td><code>430203</code></td><td>Hunan</td><td>Zhuzhou</td><td>Lusong District</td></tr>
    <tr><td><code>430204</code></td><td>Hunan</td><td>Zhuzhou</td><td>Shifeng District</td></tr>
    <tr><td><code>430211</code></td><td>Hunan</td><td>Zhuzhou</td><td>Tianyuan District</td></tr>
    <tr><td><code>430212</code></td><td>Hunan</td><td>Zhuzhou</td><td>Lukou District</td></tr>
    <tr><td><code>430223</code></td><td>Hunan</td><td>Zhuzhou</td><td>You County</td></tr>
    <tr><td><code>430224</code></td><td>Hunan</td><td>Zhuzhou</td><td>Chaling County</td></tr>
    <tr><td><code>430225</code></td><td>Hunan</td><td>Zhuzhou</td><td>Yanling County</td></tr>
    <tr><td><code>430281</code></td><td>Hunan</td><td>Zhuzhou</td><td>Liling</td></tr>
    <tr class="level-city"><td><code>430300</code></td><td>Hunan</td><td>Xiangtan</td><td></td></tr>
    <tr><td><code>430302</code></td><td>Hunan</td><td>Xiangtan</td><td>Yuhu District</td></tr>
    <tr><td><code>430304</code></td><td>Hunan</td><td>Xiangtan</td><td>Yuetang District</td></tr>
    <tr><td><code>430321</code></td><td>Hunan</td><td>Xiangtan</td><td>Xiangtan County</td></tr>
    <tr><td><code>430381</code></td><td>Hunan</td><td>Xiangtan</td><td>Xiangxiang</td></tr>
    <tr><td><code>430382</code></td><td>Hunan</td><td>Xiangtan</td><td>Shaoshan</td></tr>
    <tr class="level-city"><td><code>430400</code></td><td>Hunan</td><td>Hengyang</td><td></td></tr>
    <tr><td><code>430405</code></td><td>Hunan</td><td>Hengyang</td><td>Zhuhui District</td></tr>
    <tr><td><code>430406</code></td><td>Hunan</td><td>Hengyang</td><td>Yanfeng District</td></tr>
    <tr><td><code>430407</code></td><td>Hunan</td><td>Hengyang</td><td>Shigu District</td></tr>
    <tr><td><code>430408</code></td><td>Hunan</td><td>Hengyang</td><td>Zhengxiang District</td></tr>
    <tr><td><code>430412</code></td><td>Hunan</td><td>Hengyang</td><td>Nanyue District</td></tr>
    <tr><td><code>430421</code></td><td>Hunan</td><td>Hengyang</td><td>Hengyang County</td></tr>
    <tr><td><code>430422</code></td><td>Hunan</td><td>Hengyang</td><td>Hengnan County</td></tr>
    <tr><td><code>430423</code></td><td>Hunan</td><td>Hengyang</td><td>Hengshan County</td></tr>
    <tr><td><code>430424</code></td><td>Hunan</td><td>Hengyang</td><td>Hengdong County</td></tr>
    <tr><td><code>430426</code></td><td>Hunan</td><td>Hengyang</td><td>Qidong County</td></tr>
    <tr><td><code>430481</code></td><td>Hunan</td><td>Hengyang</td><td>Leiyang</td></tr>
    <tr><td><code>430482</code></td><td>Hunan</td><td>Hengyang</td><td>Changning</td></tr>
    <tr class="level-city"><td><code>430500</code></td><td>Hunan</td><td>Shaoyang</td><td></td></tr>
    <tr><td><code>430502</code></td><td>Hunan</td><td>Shaoyang</td><td>Shuangqing District</td></tr>
    <tr><td><code>430503</code></td><td>Hunan</td><td>Shaoyang</td><td>Daxiang District</td></tr>
    <tr><td><code>430511</code></td><td>Hunan</td><td>Shaoyang</td><td>Beita District</td></tr>
    <tr><td><code>430522</code></td><td>Hunan</td><td>Shaoyang</td><td>Xinshao County</td></tr>
    <tr><td><code>430523</code></td><td>Hunan</td><td>Shaoyang</td><td>Shaoyang County</td></tr>
    <tr><td><code>430524</code></td><td>Hunan</td><td>Shaoyang</td><td>Longhui County</td></tr>
    <tr><td><code>430525</code></td><td>Hunan</td><td>Shaoyang</td><td>Dongkou County</td></tr>
    <tr><td><code>430527</code></td><td>Hunan</td><td>Shaoyang</td><td>Suining County</td></tr>
    <tr><td><code>430528</code></td><td>Hunan</td><td>Shaoyang</td><td>Xinning County</td></tr>
    <tr><td><code>430529</code></td><td>Hunan</td><td>Shaoyang</td><td>Chengbu Miao Autonomous County</td></tr>
    <tr><td><code>430581</code></td><td>Hunan</td><td>Shaoyang</td><td>Wugang</td></tr>
    <tr><td><code>430582</code></td><td>Hunan</td><td>Shaoyang</td><td>Shaodong</td></tr>
    <tr class="level-city"><td><code>430600</code></td><td>Hunan</td><td>Yueyang</td><td></td></tr>
    <tr><td><code>430602</code></td><td>Hunan</td><td>Yueyang</td><td>Yueyanglou District</td></tr>
    <tr><td><code>430603</code></td><td>Hunan</td><td>Yueyang</td><td>Yunxi District</td></tr>
    <tr><td><code>430611</code></td><td>Hunan</td><td>Yueyang</td><td>Junshan District</td></tr>
    <tr><td><code>430621</code></td><td>Hunan</td><td>Yueyang</td><td>Yueyang County</td></tr>
    <tr><td><code>430623</code></td><td>Hunan</td><td>Yueyang</td><td>Huarong County</td></tr>
    <tr><td><code>430624</code></td><td>Hunan</td><td>Yueyang</td><td>Xiangyin County</td></tr>
    <tr><td><code>430626</code></td><td>Hunan</td><td>Yueyang</td><td>Pingjiang County</td></tr>
    <tr><td><code>430681</code></td><td>Hunan</td><td>Yueyang</td><td>Miluo</td></tr>
    <tr><td><code>430682</code></td><td>Hunan</td><td>Yueyang</td><td>Linxiang</td></tr>
    <tr class="level-city"><td><code>430700</code></td><td>Hunan</td><td>Changde</td><td></td></tr>
    <tr><td><code>430702</code></td><td>Hunan</td><td>Changde</td><td>Wuling District</td></tr>
    <tr><td><code>430703</code></td><td>Hunan</td><td>Changde</td><td>Dingcheng District</td></tr>
    <tr><td><code>430721</code></td><td>Hunan</td><td>Changde</td><td>Anxiang County</td></tr>
    <tr><td><code>430722</code></td><td>Hunan</td><td>Changde</td><td>Hanshou County</td></tr>
    <tr><td><code>430723</code></td><td>Hunan</td><td>Changde</td><td>Li County</td></tr>
    <tr><td><code>430724</code></td><td>Hunan</td><td>Changde</td><td>Linli County</td></tr>
    <tr><td><code>430725</code></td><td>Hunan</td><td>Changde</td><td>Taoyuan County</td></tr>
    <tr><td><code>430726</code></td><td>Hunan</td><td>Changde</td><td>Shimen County</td></tr>
    <tr><td><code>430781</code></td><td>Hunan</td><td>Changde</td><td>Jinshi</td></tr>
    <tr class="level-city"><td><code>430800</code></td><td>Hunan</td><td>Zhangjiajie</td><td></td></tr>
    <tr><td><code>430802</code></td><td>Hunan</td><td>Zhangjiajie</td><td>Yongding District</td></tr>
    <tr><td><code>430811</code></td><td>Hunan</td><td>Zhangjiajie</td><td>Wulingyuan District</td></tr>
    <tr><td><code>430821</code></td><td>Hunan</td><td>Zhangjiajie</td><td>Cili County</td></tr>
    <tr><td><code>430822</code></td><td>Hunan</td><td>Zhangjiajie</td><td>Sangzhi County</td></tr>
    <tr class="level-city"><td><code>430900</code></td><td>Hunan</td><td>Yiyang</td><td></td></tr>
    <tr><td><code>430902</code></td><td>Hunan</td><td>Yiyang</td><td>Ziyang District</td></tr>
    <tr><td><code>430903</code></td><td>Hunan</td><td>Yiyang</td><td>Heshan District</td></tr>
    <tr><td><code>430921</code></td><td>Hunan</td><td>Yiyang</td><td>Nan County</td></tr>
    <tr><td><code>430922</code></td><td>Hunan</td><td>Yiyang</td><td>Taojiang County</td></tr>
    <tr><td><code>430923</code></td><td>Hunan</td><td>Yiyang</td><td>Anhua County</td></tr>
    <tr><td><code>430981</code></td><td>Hunan</td><td>Yiyang</td><td>Yuanjiang</td></tr>
    <tr class="level-city"><td><code>431000</code></td><td>Hunan</td><td>Chenzhou</td><td></td></tr>
    <tr><td><code>431002</code></td><td>Hunan</td><td>Chenzhou</td><td>Beihu District</td></tr>
    <tr><td><code>431003</code></td><td>Hunan</td><td>Chenzhou</td><td>Suxian District</td></tr>
    <tr><td><code>431021</code></td><td>Hunan</td><td>Chenzhou</td><td>Guiyang County</td></tr>
    <tr><td><code>431022</code></td><td>Hunan</td><td>Chenzhou</td><td>Yizhang County</td></tr>
    <tr><td><code>431023</code></td><td>Hunan</td><td>Chenzhou</td><td>Yongxing County</td></tr>
    <tr><td><code>431024</code></td><td>Hunan</td><td>Chenzhou</td><td>Jiahe County</td></tr>
    <tr><td><code>431025</code></td><td>Hunan</td><td>Chenzhou</td><td>Linwu County</td></tr>
    <tr><td><code>431026</code></td><td>Hunan</td><td>Chenzhou</td><td>Rucheng County</td></tr>
    <tr><td><code>431027</code></td><td>Hunan</td><td>Chenzhou</td><td>Guidong County</td></tr>
    <tr><td><code>431028</code></td><td>Hunan</td><td>Chenzhou</td><td>Anren County</td></tr>
    <tr><td><code>431081</code></td><td>Hunan</td><td>Chenzhou</td><td>Zixing</td></tr>
    <tr class="level-city"><td><code>431100</code></td><td>Hunan</td><td>Yongzhou</td><td></td></tr>
    <tr><td><code>431102</code></td><td>Hunan</td><td>Yongzhou</td><td>Lingling District</td></tr>
    <tr><td><code>431103</code></td><td>Hunan</td><td>Yongzhou</td><td>Lengshuitan District</td></tr>
    <tr><td><code>431122</code></td><td>Hunan</td><td>Yongzhou</td><td>Dong'an County</td></tr>
    <tr><td><code>431123</code></td><td>Hunan</td><td>Yongzhou</td><td>Shuangpai County</td></tr>
    <tr><td><code>431124</code></td><td>Hunan</td><td>Yongzhou</td><td>Dao County</td></tr>
    <tr><td><code>431125</code></td><td>Hunan</td><td>Yongzhou</td><td>Jiangyong County</td></tr>
    <tr><td><code>431126</code></td><td>Hunan</td><td>Yongzhou</td><td>Ningyuan County</td></tr>
    <tr><td><code>431127</code></td><td>Hunan</td><td>Yongzhou</td><td>Lanshan County</td></tr>
    <tr><td><code>431128</code></td><td>Hunan</td><td>Yongzhou</td><td>Xintian County</td></tr>
    <tr><td><code>431129</code></td><td>Hunan</td><td>Yongzhou</td><td>Jianghua Yao Autonomous County</td></tr>
    <tr><td><code>431181</code></td><td>Hunan</td><td>Yongzhou</td><td>Qiyang</td></tr>
    <tr class="level-city"><td><code>431200</code></td><td>Hunan</td><td>Huaihua</td><td></td></tr>
    <tr><td><code>431202</code></td><td>Hunan</td><td>Huaihua</td><td>Hecheng District</td></tr>
    <tr><td><code>431221</code></td><td>Hunan</td><td>Huaihua</td><td>Zhongfang County</td></tr>
    <tr><td><code>431222</code></td><td>Hunan</td><td>Huaihua</td><td>Yuanling County</td></tr>
    <tr><td><code>431223</code></td><td>Hunan</td><td>Huaihua</td><td>Chenxi County</td></tr>
    <tr><td><code>431224</code></td><td>Hunan</td><td>Huaihua</td><td>Xupu County</td></tr>
    <tr><td><code>431225</code></td><td>Hunan</td><td>Huaihua</td><td>Huitong County</td></tr>
    <tr><td><code>431226</code></td><td>Hunan</td><td>Huaihua</td><td>Mayang Miao Autonomous County</td></tr>
    <tr><td><code>431227</code></td><td>Hunan</td><td>Huaihua</td><td>Xinhuang Dong Autonomous County</td></tr>
    <tr><td><code>431228</code></td><td>Hunan</td><td>Huaihua</td><td>Zhijiang Dong Autonomous County</td></tr>
    <tr><td><code>431229</code></td><td>Hunan</td><td>Huaihua</td><td>Jingzhou Miao Dong Autonomous County</td></tr>
    <tr><td><code>431230</code></td><td>Hunan</td><td>Huaihua</td><td>Tongdao Dong Autonomous County</td></tr>
    <tr><td><code>431281</code></td><td>Hunan</td><td>Huaihua</td><td>Hongjiang</td></tr>
    <tr class="level-city"><td><code>431300</code></td><td>Hunan</td><td>Loudi</td><td></td></tr>
    <tr><td><code>431302</code></td><td>Hunan</td><td>Loudi</td><td>Louxing District</td></tr>
    <tr><td><code>431321</code></td><td>Hunan</td><td>Loudi</td><td>Shuangfeng County</td></tr>
    <tr><td><code>431322</code></td><td>Hunan</td><td>Loudi</td><td>Xinhua County</td></tr>
    <tr><td><code>431381</code></td><td>Hunan</td><td>Loudi</td><td>Lengshuijiang</td></tr>
    <tr><td><code>431382</code></td><td>Hunan</td><td>Loudi</td><td>Lianyuan</td></tr>
    <tr class="level-city"><td><code>433100</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>433101</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td>Jishou</td></tr>
    <tr><td><code>433122</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td>Luxi County</td></tr>
    <tr><td><code>433123</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td>Fenghuang County</td></tr>
    <tr><td><code>433124</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td>Huayuan County</td></tr>
    <tr><td><code>433125</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td>Baojing County</td></tr>
    <tr><td><code>433126</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td>Guzhang County</td></tr>
    <tr><td><code>433127</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td>Yongshun County</td></tr>
    <tr><td><code>433130</code></td><td>Hunan</td><td>Xiangxi Tujia Miao Autonomous Prefecture</td><td>Longshan County</td></tr>
  </tbody>
</table>


### Guangdong (440000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>440000</code></td><td>Guangdong</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>440100</code></td><td>Guangdong</td><td>Guangzhou</td><td></td></tr>
    <tr><td><code>440103</code></td><td>Guangdong</td><td>Guangzhou</td><td>Liwan District</td></tr>
    <tr><td><code>440104</code></td><td>Guangdong</td><td>Guangzhou</td><td>Yuexiu District</td></tr>
    <tr><td><code>440105</code></td><td>Guangdong</td><td>Guangzhou</td><td>Haizhu District</td></tr>
    <tr><td><code>440106</code></td><td>Guangdong</td><td>Guangzhou</td><td>Tianhe District</td></tr>
    <tr><td><code>440111</code></td><td>Guangdong</td><td>Guangzhou</td><td>Baiyun District</td></tr>
    <tr><td><code>440112</code></td><td>Guangdong</td><td>Guangzhou</td><td>Huangpu District</td></tr>
    <tr><td><code>440113</code></td><td>Guangdong</td><td>Guangzhou</td><td>Panyu District</td></tr>
    <tr><td><code>440114</code></td><td>Guangdong</td><td>Guangzhou</td><td>Huadou District</td></tr>
    <tr><td><code>440115</code></td><td>Guangdong</td><td>Guangzhou</td><td>Nansha District</td></tr>
    <tr><td><code>440117</code></td><td>Guangdong</td><td>Guangzhou</td><td>Conghua District</td></tr>
    <tr><td><code>440118</code></td><td>Guangdong</td><td>Guangzhou</td><td>Zengcheng District</td></tr>
    <tr class="level-city"><td><code>440200</code></td><td>Guangdong</td><td>Shaoguan</td><td></td></tr>
    <tr><td><code>440203</code></td><td>Guangdong</td><td>Shaoguan</td><td>Wujiang District</td></tr>
    <tr><td><code>440204</code></td><td>Guangdong</td><td>Shaoguan</td><td>Zhenjiang District</td></tr>
    <tr><td><code>440205</code></td><td>Guangdong</td><td>Shaoguan</td><td>Qujiang District</td></tr>
    <tr><td><code>440222</code></td><td>Guangdong</td><td>Shaoguan</td><td>Shixing County</td></tr>
    <tr><td><code>440224</code></td><td>Guangdong</td><td>Shaoguan</td><td>Renhua County</td></tr>
    <tr><td><code>440229</code></td><td>Guangdong</td><td>Shaoguan</td><td>Wengyuan County</td></tr>
    <tr><td><code>440232</code></td><td>Guangdong</td><td>Shaoguan</td><td>Ruyuan Yao Autonomous County</td></tr>
    <tr><td><code>440233</code></td><td>Guangdong</td><td>Shaoguan</td><td>Xinfeng County</td></tr>
    <tr><td><code>440281</code></td><td>Guangdong</td><td>Shaoguan</td><td>Lechang</td></tr>
    <tr><td><code>440282</code></td><td>Guangdong</td><td>Shaoguan</td><td>Nanxiong</td></tr>
    <tr class="level-city"><td><code>440300</code></td><td>Guangdong</td><td>Shenzhen</td><td></td></tr>
    <tr><td><code>440303</code></td><td>Guangdong</td><td>Shenzhen</td><td>Luohu District</td></tr>
    <tr><td><code>440304</code></td><td>Guangdong</td><td>Shenzhen</td><td>Futian District</td></tr>
    <tr><td><code>440305</code></td><td>Guangdong</td><td>Shenzhen</td><td>Nanshan District</td></tr>
    <tr><td><code>440306</code></td><td>Guangdong</td><td>Shenzhen</td><td>Bao'an District</td></tr>
    <tr><td><code>440307</code></td><td>Guangdong</td><td>Shenzhen</td><td>Longgang District</td></tr>
    <tr><td><code>440308</code></td><td>Guangdong</td><td>Shenzhen</td><td>Yantian District</td></tr>
    <tr><td><code>440309</code></td><td>Guangdong</td><td>Shenzhen</td><td>Longhua District</td></tr>
    <tr><td><code>440310</code></td><td>Guangdong</td><td>Shenzhen</td><td>Pingshan District</td></tr>
    <tr><td><code>440311</code></td><td>Guangdong</td><td>Shenzhen</td><td>Guangming District</td></tr>
    <tr class="level-city"><td><code>440400</code></td><td>Guangdong</td><td>Zhuhai</td><td></td></tr>
    <tr><td><code>440402</code></td><td>Guangdong</td><td>Zhuhai</td><td>Xiangzhou District</td></tr>
    <tr><td><code>440403</code></td><td>Guangdong</td><td>Zhuhai</td><td>Doumen District</td></tr>
    <tr><td><code>440404</code></td><td>Guangdong</td><td>Zhuhai</td><td>Jinwan District</td></tr>
    <tr class="level-city"><td><code>440500</code></td><td>Guangdong</td><td>Shantou</td><td></td></tr>
    <tr><td><code>440507</code></td><td>Guangdong</td><td>Shantou</td><td>Longhu District</td></tr>
    <tr><td><code>440511</code></td><td>Guangdong</td><td>Shantou</td><td>Jinping District</td></tr>
    <tr><td><code>440512</code></td><td>Guangdong</td><td>Shantou</td><td>Haojiang District</td></tr>
    <tr><td><code>440513</code></td><td>Guangdong</td><td>Shantou</td><td>Chaoyang District</td></tr>
    <tr><td><code>440514</code></td><td>Guangdong</td><td>Shantou</td><td>Chaonan District</td></tr>
    <tr><td><code>440515</code></td><td>Guangdong</td><td>Shantou</td><td>Chenghai District</td></tr>
    <tr><td><code>440523</code></td><td>Guangdong</td><td>Shantou</td><td>Nan'ao County</td></tr>
    <tr class="level-city"><td><code>440600</code></td><td>Guangdong</td><td>Foshan</td><td></td></tr>
    <tr><td><code>440604</code></td><td>Guangdong</td><td>Foshan</td><td>Chancheng District</td></tr>
    <tr><td><code>440605</code></td><td>Guangdong</td><td>Foshan</td><td>Nanhai District</td></tr>
    <tr><td><code>440606</code></td><td>Guangdong</td><td>Foshan</td><td>Shunde District</td></tr>
    <tr><td><code>440607</code></td><td>Guangdong</td><td>Foshan</td><td>Sanshui District</td></tr>
    <tr><td><code>440608</code></td><td>Guangdong</td><td>Foshan</td><td>Gaoming District</td></tr>
    <tr class="level-city"><td><code>440700</code></td><td>Guangdong</td><td>Jiangmen</td><td></td></tr>
    <tr><td><code>440703</code></td><td>Guangdong</td><td>Jiangmen</td><td>Pengjiang District</td></tr>
    <tr><td><code>440704</code></td><td>Guangdong</td><td>Jiangmen</td><td>Jianghai District</td></tr>
    <tr><td><code>440705</code></td><td>Guangdong</td><td>Jiangmen</td><td>Xinhui District</td></tr>
    <tr><td><code>440781</code></td><td>Guangdong</td><td>Jiangmen</td><td>Taishan</td></tr>
    <tr><td><code>440783</code></td><td>Guangdong</td><td>Jiangmen</td><td>Kaiping</td></tr>
    <tr><td><code>440784</code></td><td>Guangdong</td><td>Jiangmen</td><td>Heshan</td></tr>
    <tr><td><code>440785</code></td><td>Guangdong</td><td>Jiangmen</td><td>Enping</td></tr>
    <tr class="level-city"><td><code>440800</code></td><td>Guangdong</td><td>Zhanjiang</td><td></td></tr>
    <tr><td><code>440802</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Chikan District</td></tr>
    <tr><td><code>440803</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Xiashan District</td></tr>
    <tr><td><code>440804</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Potou District</td></tr>
    <tr><td><code>440811</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Mazhang District</td></tr>
    <tr><td><code>440823</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Suixi County</td></tr>
    <tr><td><code>440825</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Xuwen County</td></tr>
    <tr><td><code>440881</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Lianjiang</td></tr>
    <tr><td><code>440882</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Leizhou</td></tr>
    <tr><td><code>440883</code></td><td>Guangdong</td><td>Zhanjiang</td><td>Wuchuan</td></tr>
    <tr class="level-city"><td><code>440900</code></td><td>Guangdong</td><td>Maoming</td><td></td></tr>
    <tr><td><code>440902</code></td><td>Guangdong</td><td>Maoming</td><td>Maonan District</td></tr>
    <tr><td><code>440904</code></td><td>Guangdong</td><td>Maoming</td><td>Dianbai District</td></tr>
    <tr><td><code>440981</code></td><td>Guangdong</td><td>Maoming</td><td>Gaozhou</td></tr>
    <tr><td><code>440982</code></td><td>Guangdong</td><td>Maoming</td><td>Huazhou</td></tr>
    <tr><td><code>440983</code></td><td>Guangdong</td><td>Maoming</td><td>Xinyi</td></tr>
    <tr class="level-city"><td><code>441200</code></td><td>Guangdong</td><td>Zhaoqing</td><td></td></tr>
    <tr><td><code>441202</code></td><td>Guangdong</td><td>Zhaoqing</td><td>Duanzhou District</td></tr>
    <tr><td><code>441203</code></td><td>Guangdong</td><td>Zhaoqing</td><td>Dinghu District</td></tr>
    <tr><td><code>441204</code></td><td>Guangdong</td><td>Zhaoqing</td><td>Gaoyao District</td></tr>
    <tr><td><code>441223</code></td><td>Guangdong</td><td>Zhaoqing</td><td>Guangning County</td></tr>
    <tr><td><code>441224</code></td><td>Guangdong</td><td>Zhaoqing</td><td>Huaiji County</td></tr>
    <tr><td><code>441225</code></td><td>Guangdong</td><td>Zhaoqing</td><td>Fengkai County</td></tr>
    <tr><td><code>441226</code></td><td>Guangdong</td><td>Zhaoqing</td><td>Deqing County</td></tr>
    <tr><td><code>441284</code></td><td>Guangdong</td><td>Zhaoqing</td><td>Sihui</td></tr>
    <tr class="level-city"><td><code>441300</code></td><td>Guangdong</td><td>Huizhou</td><td></td></tr>
    <tr><td><code>441302</code></td><td>Guangdong</td><td>Huizhou</td><td>Huicheng District</td></tr>
    <tr><td><code>441303</code></td><td>Guangdong</td><td>Huizhou</td><td>Huiyang District</td></tr>
    <tr><td><code>441322</code></td><td>Guangdong</td><td>Huizhou</td><td>Boluo County</td></tr>
    <tr><td><code>441323</code></td><td>Guangdong</td><td>Huizhou</td><td>Huidong County</td></tr>
    <tr><td><code>441324</code></td><td>Guangdong</td><td>Huizhou</td><td>Longmen County</td></tr>
    <tr class="level-city"><td><code>441400</code></td><td>Guangdong</td><td>Meizhou</td><td></td></tr>
    <tr><td><code>441402</code></td><td>Guangdong</td><td>Meizhou</td><td>Meijiang District</td></tr>
    <tr><td><code>441403</code></td><td>Guangdong</td><td>Meizhou</td><td>Meixian District</td></tr>
    <tr><td><code>441422</code></td><td>Guangdong</td><td>Meizhou</td><td>Dabu County</td></tr>
    <tr><td><code>441423</code></td><td>Guangdong</td><td>Meizhou</td><td>Fengshun County</td></tr>
    <tr><td><code>441424</code></td><td>Guangdong</td><td>Meizhou</td><td>Wuhua County</td></tr>
    <tr><td><code>441426</code></td><td>Guangdong</td><td>Meizhou</td><td>Pingyuan County</td></tr>
    <tr><td><code>441427</code></td><td>Guangdong</td><td>Meizhou</td><td>Jiaoling County</td></tr>
    <tr><td><code>441481</code></td><td>Guangdong</td><td>Meizhou</td><td>Xingning</td></tr>
    <tr class="level-city"><td><code>441500</code></td><td>Guangdong</td><td>Shanwei</td><td></td></tr>
    <tr><td><code>441502</code></td><td>Guangdong</td><td>Shanwei</td><td>Chengqu District</td></tr>
    <tr><td><code>441521</code></td><td>Guangdong</td><td>Shanwei</td><td>Haifeng County</td></tr>
    <tr><td><code>441523</code></td><td>Guangdong</td><td>Shanwei</td><td>Luhe County</td></tr>
    <tr><td><code>441581</code></td><td>Guangdong</td><td>Shanwei</td><td>Lufeng</td></tr>
    <tr class="level-city"><td><code>441600</code></td><td>Guangdong</td><td>Heyuan</td><td></td></tr>
    <tr><td><code>441602</code></td><td>Guangdong</td><td>Heyuan</td><td>Yuancheng District</td></tr>
    <tr><td><code>441621</code></td><td>Guangdong</td><td>Heyuan</td><td>Zijin County</td></tr>
    <tr><td><code>441622</code></td><td>Guangdong</td><td>Heyuan</td><td>Longchuan County</td></tr>
    <tr><td><code>441623</code></td><td>Guangdong</td><td>Heyuan</td><td>Lianping County</td></tr>
    <tr><td><code>441624</code></td><td>Guangdong</td><td>Heyuan</td><td>Heping County</td></tr>
    <tr><td><code>441625</code></td><td>Guangdong</td><td>Heyuan</td><td>Dongyuan County</td></tr>
    <tr class="level-city"><td><code>441700</code></td><td>Guangdong</td><td>Yangjiang</td><td></td></tr>
    <tr><td><code>441702</code></td><td>Guangdong</td><td>Yangjiang</td><td>Jiangcheng District</td></tr>
    <tr><td><code>441704</code></td><td>Guangdong</td><td>Yangjiang</td><td>Yangdong District</td></tr>
    <tr><td><code>441721</code></td><td>Guangdong</td><td>Yangjiang</td><td>Yangxi County</td></tr>
    <tr><td><code>441781</code></td><td>Guangdong</td><td>Yangjiang</td><td>Yangchun</td></tr>
    <tr class="level-city"><td><code>441800</code></td><td>Guangdong</td><td>Qingyuan</td><td></td></tr>
    <tr><td><code>441802</code></td><td>Guangdong</td><td>Qingyuan</td><td>Qingcheng District</td></tr>
    <tr><td><code>441803</code></td><td>Guangdong</td><td>Qingyuan</td><td>Qingxin District</td></tr>
    <tr><td><code>441821</code></td><td>Guangdong</td><td>Qingyuan</td><td>Fugang County</td></tr>
    <tr><td><code>441823</code></td><td>Guangdong</td><td>Qingyuan</td><td>Yangshan County</td></tr>
    <tr><td><code>441825</code></td><td>Guangdong</td><td>Qingyuan</td><td>Lianshan Zhuang Yao Autonomous County</td></tr>
    <tr><td><code>441826</code></td><td>Guangdong</td><td>Qingyuan</td><td>Liannan Yao Autonomous County</td></tr>
    <tr><td><code>441881</code></td><td>Guangdong</td><td>Qingyuan</td><td>Yingde</td></tr>
    <tr><td><code>441882</code></td><td>Guangdong</td><td>Qingyuan</td><td>Lianzhou</td></tr>
    <tr class="level-city"><td><code>441900</code></td><td>Guangdong</td><td>Dongguan</td><td></td></tr>
    <tr class="level-city"><td><code>442000</code></td><td>Guangdong</td><td>Zhongshan</td><td></td></tr>
    <tr class="level-city"><td><code>445100</code></td><td>Guangdong</td><td>Chaozhou</td><td></td></tr>
    <tr><td><code>445102</code></td><td>Guangdong</td><td>Chaozhou</td><td>Xiangqiao District</td></tr>
    <tr><td><code>445103</code></td><td>Guangdong</td><td>Chaozhou</td><td>Chao'an District</td></tr>
    <tr><td><code>445122</code></td><td>Guangdong</td><td>Chaozhou</td><td>Raoping County</td></tr>
    <tr class="level-city"><td><code>445200</code></td><td>Guangdong</td><td>Jieyang</td><td></td></tr>
    <tr><td><code>445202</code></td><td>Guangdong</td><td>Jieyang</td><td>Rongcheng District</td></tr>
    <tr><td><code>445203</code></td><td>Guangdong</td><td>Jieyang</td><td>Jiedong District</td></tr>
    <tr><td><code>445222</code></td><td>Guangdong</td><td>Jieyang</td><td>Jiexi County</td></tr>
    <tr><td><code>445224</code></td><td>Guangdong</td><td>Jieyang</td><td>Huilai County</td></tr>
    <tr><td><code>445281</code></td><td>Guangdong</td><td>Jieyang</td><td>Puning</td></tr>
    <tr class="level-city"><td><code>445300</code></td><td>Guangdong</td><td>Yunfu</td><td></td></tr>
    <tr><td><code>445302</code></td><td>Guangdong</td><td>Yunfu</td><td>Yuncheng District</td></tr>
    <tr><td><code>445303</code></td><td>Guangdong</td><td>Yunfu</td><td>Yun'an District</td></tr>
    <tr><td><code>445321</code></td><td>Guangdong</td><td>Yunfu</td><td>Xinxing County</td></tr>
    <tr><td><code>445322</code></td><td>Guangdong</td><td>Yunfu</td><td>Yunan County</td></tr>
    <tr><td><code>445381</code></td><td>Guangdong</td><td>Yunfu</td><td>Luoding</td></tr>
  </tbody>
</table>


### Guangxi Zhuang Autonomous Region (450000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>450000</code></td><td>Guangxi</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>450100</code></td><td>Guangxi</td><td>Nanning</td><td></td></tr>
    <tr><td><code>450102</code></td><td>Guangxi</td><td>Nanning</td><td>Xingning District</td></tr>
    <tr><td><code>450103</code></td><td>Guangxi</td><td>Nanning</td><td>Qingxiu District</td></tr>
    <tr><td><code>450105</code></td><td>Guangxi</td><td>Nanning</td><td>Jiangnan District</td></tr>
    <tr><td><code>450107</code></td><td>Guangxi</td><td>Nanning</td><td>Xixiangtang District</td></tr>
    <tr><td><code>450108</code></td><td>Guangxi</td><td>Nanning</td><td>Liangqing District</td></tr>
    <tr><td><code>450109</code></td><td>Guangxi</td><td>Nanning</td><td>Yongning District</td></tr>
    <tr><td><code>450110</code></td><td>Guangxi</td><td>Nanning</td><td>Wuming District</td></tr>
    <tr><td><code>450123</code></td><td>Guangxi</td><td>Nanning</td><td>Long'an County</td></tr>
    <tr><td><code>450124</code></td><td>Guangxi</td><td>Nanning</td><td>Mashan County</td></tr>
    <tr><td><code>450125</code></td><td>Guangxi</td><td>Nanning</td><td>Shanglin County</td></tr>
    <tr><td><code>450126</code></td><td>Guangxi</td><td>Nanning</td><td>Binyang County</td></tr>
    <tr><td><code>450181</code></td><td>Guangxi</td><td>Nanning</td><td>Hengzhou</td></tr>
    <tr class="level-city"><td><code>450200</code></td><td>Guangxi</td><td>Liuzhou</td><td></td></tr>
    <tr><td><code>450202</code></td><td>Guangxi</td><td>Liuzhou</td><td>Chengzhong District</td></tr>
    <tr><td><code>450203</code></td><td>Guangxi</td><td>Liuzhou</td><td>Yufeng District</td></tr>
    <tr><td><code>450204</code></td><td>Guangxi</td><td>Liuzhou</td><td>Liunan District</td></tr>
    <tr><td><code>450205</code></td><td>Guangxi</td><td>Liuzhou</td><td>Liubei District</td></tr>
    <tr><td><code>450206</code></td><td>Guangxi</td><td>Liuzhou</td><td>Liujiang District</td></tr>
    <tr><td><code>450222</code></td><td>Guangxi</td><td>Liuzhou</td><td>Liucheng County</td></tr>
    <tr><td><code>450223</code></td><td>Guangxi</td><td>Liuzhou</td><td>Luzhai County</td></tr>
    <tr><td><code>450224</code></td><td>Guangxi</td><td>Liuzhou</td><td>Rong'an County</td></tr>
    <tr><td><code>450225</code></td><td>Guangxi</td><td>Liuzhou</td><td>Rongshui Miao Autonomous County</td></tr>
    <tr><td><code>450226</code></td><td>Guangxi</td><td>Liuzhou</td><td>Sanjiang Dong Autonomous County</td></tr>
    <tr class="level-city"><td><code>450300</code></td><td>Guangxi</td><td>Guilin</td><td></td></tr>
    <tr><td><code>450302</code></td><td>Guangxi</td><td>Guilin</td><td>Xiufeng District</td></tr>
    <tr><td><code>450303</code></td><td>Guangxi</td><td>Guilin</td><td>Diecai District</td></tr>
    <tr><td><code>450304</code></td><td>Guangxi</td><td>Guilin</td><td>Xiangshan District</td></tr>
    <tr><td><code>450305</code></td><td>Guangxi</td><td>Guilin</td><td>Qixing District</td></tr>
    <tr><td><code>450311</code></td><td>Guangxi</td><td>Guilin</td><td>Yanshan District</td></tr>
    <tr><td><code>450312</code></td><td>Guangxi</td><td>Guilin</td><td>Lingui District</td></tr>
    <tr><td><code>450321</code></td><td>Guangxi</td><td>Guilin</td><td>Yangshuo County</td></tr>
    <tr><td><code>450323</code></td><td>Guangxi</td><td>Guilin</td><td>Lingchuan County</td></tr>
    <tr><td><code>450324</code></td><td>Guangxi</td><td>Guilin</td><td>Quanzhou County</td></tr>
    <tr><td><code>450325</code></td><td>Guangxi</td><td>Guilin</td><td>Xing'an County</td></tr>
    <tr><td><code>450326</code></td><td>Guangxi</td><td>Guilin</td><td>Yongfu County</td></tr>
    <tr><td><code>450327</code></td><td>Guangxi</td><td>Guilin</td><td>Guanyang County</td></tr>
    <tr><td><code>450328</code></td><td>Guangxi</td><td>Guilin</td><td>Longsheng Multi-Ethnic Autonomous County</td></tr>
    <tr><td><code>450329</code></td><td>Guangxi</td><td>Guilin</td><td>Ziyuan County</td></tr>
    <tr><td><code>450330</code></td><td>Guangxi</td><td>Guilin</td><td>Pingle County</td></tr>
    <tr><td><code>450332</code></td><td>Guangxi</td><td>Guilin</td><td>Gongcheng Yao Autonomous County</td></tr>
    <tr><td><code>450381</code></td><td>Guangxi</td><td>Guilin</td><td>Lipu</td></tr>
    <tr class="level-city"><td><code>450400</code></td><td>Guangxi</td><td>Wuzhou</td><td></td></tr>
    <tr><td><code>450403</code></td><td>Guangxi</td><td>Wuzhou</td><td>Wanxiu District</td></tr>
    <tr><td><code>450405</code></td><td>Guangxi</td><td>Wuzhou</td><td>Zhangzhou District</td></tr>
    <tr><td><code>450406</code></td><td>Guangxi</td><td>Wuzhou</td><td>Longwei District</td></tr>
    <tr><td><code>450421</code></td><td>Guangxi</td><td>Wuzhou</td><td>Cangwu County</td></tr>
    <tr><td><code>450422</code></td><td>Guangxi</td><td>Wuzhou</td><td>Teng County</td></tr>
    <tr><td><code>450423</code></td><td>Guangxi</td><td>Wuzhou</td><td>Mengshan County</td></tr>
    <tr><td><code>450481</code></td><td>Guangxi</td><td>Wuzhou</td><td>Cenxi</td></tr>
    <tr class="level-city"><td><code>450500</code></td><td>Guangxi</td><td>Beihai</td><td></td></tr>
    <tr><td><code>450502</code></td><td>Guangxi</td><td>Beihai</td><td>Haicheng District</td></tr>
    <tr><td><code>450503</code></td><td>Guangxi</td><td>Beihai</td><td>Yinhai District</td></tr>
    <tr><td><code>450512</code></td><td>Guangxi</td><td>Beihai</td><td>Tieshangang District</td></tr>
    <tr><td><code>450521</code></td><td>Guangxi</td><td>Beihai</td><td>Hepu County</td></tr>
    <tr class="level-city"><td><code>450600</code></td><td>Guangxi</td><td>Fangchenggang</td><td></td></tr>
    <tr><td><code>450602</code></td><td>Guangxi</td><td>Fangchenggang</td><td>Gangkou District</td></tr>
    <tr><td><code>450603</code></td><td>Guangxi</td><td>Fangchenggang</td><td>Fangcheng District</td></tr>
    <tr><td><code>450621</code></td><td>Guangxi</td><td>Fangchenggang</td><td>Shangsi County</td></tr>
    <tr><td><code>450681</code></td><td>Guangxi</td><td>Fangchenggang</td><td>Dongxing</td></tr>
    <tr class="level-city"><td><code>450700</code></td><td>Guangxi</td><td>Qinzhou</td><td></td></tr>
    <tr><td><code>450702</code></td><td>Guangxi</td><td>Qinzhou</td><td>Qinnan District</td></tr>
    <tr><td><code>450703</code></td><td>Guangxi</td><td>Qinzhou</td><td>Qinbei District</td></tr>
    <tr><td><code>450721</code></td><td>Guangxi</td><td>Qinzhou</td><td>Lingshan County</td></tr>
    <tr><td><code>450722</code></td><td>Guangxi</td><td>Qinzhou</td><td>Pubei County</td></tr>
    <tr class="level-city"><td><code>450800</code></td><td>Guangxi</td><td>Guigang</td><td></td></tr>
    <tr><td><code>450802</code></td><td>Guangxi</td><td>Guigang</td><td>Gangbei District</td></tr>
    <tr><td><code>450803</code></td><td>Guangxi</td><td>Guigang</td><td>Gangnan District</td></tr>
    <tr><td><code>450804</code></td><td>Guangxi</td><td>Guigang</td><td>Tantang District</td></tr>
    <tr><td><code>450821</code></td><td>Guangxi</td><td>Guigang</td><td>Pingnan County</td></tr>
    <tr><td><code>450881</code></td><td>Guangxi</td><td>Guigang</td><td>Guiping</td></tr>
    <tr class="level-city"><td><code>450900</code></td><td>Guangxi</td><td>Yulin</td><td></td></tr>
    <tr><td><code>450902</code></td><td>Guangxi</td><td>Yulin</td><td>Yuzhou District</td></tr>
    <tr><td><code>450903</code></td><td>Guangxi</td><td>Yulin</td><td>Fumian District</td></tr>
    <tr><td><code>450921</code></td><td>Guangxi</td><td>Yulin</td><td>Rong County</td></tr>
    <tr><td><code>450922</code></td><td>Guangxi</td><td>Yulin</td><td>Luchuan County</td></tr>
    <tr><td><code>450923</code></td><td>Guangxi</td><td>Yulin</td><td>Bobai County</td></tr>
    <tr><td><code>450924</code></td><td>Guangxi</td><td>Yulin</td><td>Xingye County</td></tr>
    <tr><td><code>450981</code></td><td>Guangxi</td><td>Yulin</td><td>Beiliu</td></tr>
    <tr class="level-city"><td><code>451000</code></td><td>Guangxi</td><td>Baise</td><td></td></tr>
    <tr><td><code>451002</code></td><td>Guangxi</td><td>Baise</td><td>Youjiang District</td></tr>
    <tr><td><code>451003</code></td><td>Guangxi</td><td>Baise</td><td>Tianyang District</td></tr>
    <tr><td><code>451022</code></td><td>Guangxi</td><td>Baise</td><td>Tiandong County</td></tr>
    <tr><td><code>451024</code></td><td>Guangxi</td><td>Baise</td><td>Debao County</td></tr>
    <tr><td><code>451026</code></td><td>Guangxi</td><td>Baise</td><td>Napo County</td></tr>
    <tr><td><code>451027</code></td><td>Guangxi</td><td>Baise</td><td>Lingyun County</td></tr>
    <tr><td><code>451028</code></td><td>Guangxi</td><td>Baise</td><td>Leye County</td></tr>
    <tr><td><code>451029</code></td><td>Guangxi</td><td>Baise</td><td>Tianlin County</td></tr>
    <tr><td><code>451030</code></td><td>Guangxi</td><td>Baise</td><td>Xilin County</td></tr>
    <tr><td><code>451031</code></td><td>Guangxi</td><td>Baise</td><td>Longlin Multi-Ethnic Autonomous County</td></tr>
    <tr><td><code>451081</code></td><td>Guangxi</td><td>Baise</td><td>Jingxi</td></tr>
    <tr><td><code>451082</code></td><td>Guangxi</td><td>Baise</td><td>Pingguo</td></tr>
    <tr class="level-city"><td><code>451100</code></td><td>Guangxi</td><td>Hezhou</td><td></td></tr>
    <tr><td><code>451102</code></td><td>Guangxi</td><td>Hezhou</td><td>Babu District</td></tr>
    <tr><td><code>451103</code></td><td>Guangxi</td><td>Hezhou</td><td>Pinggui District</td></tr>
    <tr><td><code>451121</code></td><td>Guangxi</td><td>Hezhou</td><td>Zhaoping County</td></tr>
    <tr><td><code>451122</code></td><td>Guangxi</td><td>Hezhou</td><td>Zhongshan County</td></tr>
    <tr><td><code>451123</code></td><td>Guangxi</td><td>Hezhou</td><td>Fuchuan Yao Autonomous County</td></tr>
    <tr class="level-city"><td><code>451200</code></td><td>Guangxi</td><td>Hechi</td><td></td></tr>
    <tr><td><code>451202</code></td><td>Guangxi</td><td>Hechi</td><td>Jinchengjiang District</td></tr>
    <tr><td><code>451203</code></td><td>Guangxi</td><td>Hechi</td><td>Yizhou District</td></tr>
    <tr><td><code>451221</code></td><td>Guangxi</td><td>Hechi</td><td>Nandan County</td></tr>
    <tr><td><code>451222</code></td><td>Guangxi</td><td>Hechi</td><td>Tian'e County</td></tr>
    <tr><td><code>451223</code></td><td>Guangxi</td><td>Hechi</td><td>Fengshan County</td></tr>
    <tr><td><code>451224</code></td><td>Guangxi</td><td>Hechi</td><td>Donglan County</td></tr>
    <tr><td><code>451225</code></td><td>Guangxi</td><td>Hechi</td><td>Luocheng Mulao Autonomous County</td></tr>
    <tr><td><code>451226</code></td><td>Guangxi</td><td>Hechi</td><td>Huanjiang Maonan Autonomous County</td></tr>
    <tr><td><code>451227</code></td><td>Guangxi</td><td>Hechi</td><td>Bama Yao Autonomous County</td></tr>
    <tr><td><code>451228</code></td><td>Guangxi</td><td>Hechi</td><td>Dou'an Yao Autonomous County</td></tr>
    <tr><td><code>451229</code></td><td>Guangxi</td><td>Hechi</td><td>Dahua Yao Autonomous County</td></tr>
    <tr class="level-city"><td><code>451300</code></td><td>Guangxi</td><td>Laibin</td><td></td></tr>
    <tr><td><code>451302</code></td><td>Guangxi</td><td>Laibin</td><td>Xingbin District</td></tr>
    <tr><td><code>451321</code></td><td>Guangxi</td><td>Laibin</td><td>Xincheng County</td></tr>
    <tr><td><code>451322</code></td><td>Guangxi</td><td>Laibin</td><td>Xiangzhou County</td></tr>
    <tr><td><code>451323</code></td><td>Guangxi</td><td>Laibin</td><td>Wuxuan County</td></tr>
    <tr><td><code>451324</code></td><td>Guangxi</td><td>Laibin</td><td>Jinxiu Yao Autonomous County</td></tr>
    <tr><td><code>451381</code></td><td>Guangxi</td><td>Laibin</td><td>Heshan</td></tr>
    <tr class="level-city"><td><code>451400</code></td><td>Guangxi</td><td>Chongzuo</td><td></td></tr>
    <tr><td><code>451402</code></td><td>Guangxi</td><td>Chongzuo</td><td>Jiangzhou District</td></tr>
    <tr><td><code>451421</code></td><td>Guangxi</td><td>Chongzuo</td><td>Fusui County</td></tr>
    <tr><td><code>451422</code></td><td>Guangxi</td><td>Chongzuo</td><td>Ningming County</td></tr>
    <tr><td><code>451423</code></td><td>Guangxi</td><td>Chongzuo</td><td>Longzhou County</td></tr>
    <tr><td><code>451424</code></td><td>Guangxi</td><td>Chongzuo</td><td>Daxin County</td></tr>
    <tr><td><code>451425</code></td><td>Guangxi</td><td>Chongzuo</td><td>Tiandeng County</td></tr>
    <tr><td><code>451481</code></td><td>Guangxi</td><td>Chongzuo</td><td>Pingxiang</td></tr>
  </tbody>
</table>


### Hainan (460000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>460000</code></td><td>Hainan</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>460100</code></td><td>Hainan</td><td>Haikou</td><td></td></tr>
    <tr><td><code>460105</code></td><td>Hainan</td><td>Haikou</td><td>Xiuying District</td></tr>
    <tr><td><code>460106</code></td><td>Hainan</td><td>Haikou</td><td>Longhua District</td></tr>
    <tr><td><code>460107</code></td><td>Hainan</td><td>Haikou</td><td>Qiongshan District</td></tr>
    <tr><td><code>460108</code></td><td>Hainan</td><td>Haikou</td><td>Meilan District</td></tr>
    <tr class="level-city"><td><code>460200</code></td><td>Hainan</td><td>Sanya</td><td></td></tr>
    <tr><td><code>460202</code></td><td>Hainan</td><td>Sanya</td><td>Haitang District</td></tr>
    <tr><td><code>460203</code></td><td>Hainan</td><td>Sanya</td><td>Jiyang District</td></tr>
    <tr><td><code>460204</code></td><td>Hainan</td><td>Sanya</td><td>Tianya District</td></tr>
    <tr><td><code>460205</code></td><td>Hainan</td><td>Sanya</td><td>Yazhou District</td></tr>
    <tr class="level-city"><td><code>460300</code></td><td>Hainan</td><td>Sansha</td><td></td></tr>
    <tr><td><code>460302</code></td><td>Hainan</td><td>Sansha</td><td>Xisha District</td></tr>
    <tr><td><code>460303</code></td><td>Hainan</td><td>Sansha</td><td>Nansha District</td></tr>
    <tr class="level-city"><td><code>460400</code></td><td>Hainan</td><td>Danzhou</td><td></td></tr>
    <tr><td><code>469001</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Wuzhishan</td></tr>
    <tr><td><code>469002</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Qionghai</td></tr>
    <tr><td><code>469005</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Wenchang</td></tr>
    <tr><td><code>469006</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Wanning</td></tr>
    <tr><td><code>469007</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Dongfang</td></tr>
    <tr><td><code>469021</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Ding'an County</td></tr>
    <tr><td><code>469022</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Tunchang County</td></tr>
    <tr><td><code>469023</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Chengmai County</td></tr>
    <tr><td><code>469024</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Lingao County</td></tr>
    <tr><td><code>469025</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Baisha Li Autonomous County</td></tr>
    <tr><td><code>469026</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Changjiang Li Autonomous County</td></tr>
    <tr><td><code>469027</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Ledong Li Autonomous County</td></tr>
    <tr><td><code>469028</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Lingshui Li Autonomous County</td></tr>
    <tr><td><code>469029</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Baoting Li Miao Autonomous County</td></tr>
    <tr><td><code>469030</code></td><td>Hainan</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Qiongzhong Li Miao Autonomous County</td></tr>
  </tbody>
</table>


### Chongqing (500000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>500000</code></td><td>Chongqing</td><td></td><td></td></tr>
    <tr><td><code>500101</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Wanzhou District</td></tr>
    <tr><td><code>500102</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Fuling District</td></tr>
    <tr><td><code>500103</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Yuzhong District</td></tr>
    <tr><td><code>500104</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Dadukou District</td></tr>
    <tr><td><code>500106</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Shapingba District</td></tr>
    <tr><td><code>500107</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Jiulongpo District</td></tr>
    <tr><td><code>500108</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Nan'an District</td></tr>
    <tr><td><code>500109</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Beibei District</td></tr>
    <tr><td><code>500110</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Qijiang District</td></tr>
    <tr><td><code>500111</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Dazu District</td></tr>
    <tr><td><code>500113</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Banan District</td></tr>
    <tr><td><code>500114</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Qianjiang District</td></tr>
    <tr><td><code>500115</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Changshou District</td></tr>
    <tr><td><code>500116</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Jiangjin District</td></tr>
    <tr><td><code>500117</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Hechuan District</td></tr>
    <tr><td><code>500118</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Yongchuan District</td></tr>
    <tr><td><code>500119</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Nanchuan District</td></tr>
    <tr><td><code>500120</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Bishan District</td></tr>
    <tr><td><code>500151</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Tongliang District</td></tr>
    <tr><td><code>500152</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Tongnan District</td></tr>
    <tr><td><code>500153</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Rongchang District</td></tr>
    <tr><td><code>500154</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Kaizhou District</td></tr>
    <tr><td><code>500155</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Liangping District</td></tr>
    <tr><td><code>500156</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Wulong District</td></tr>
    <tr><td><code>500157</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Liangjiang New Area</td></tr>
    <tr><td><code>500229</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Chengkou County</td></tr>
    <tr><td><code>500230</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Fengdou County</td></tr>
    <tr><td><code>500231</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Dianjiang County</td></tr>
    <tr><td><code>500233</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Zhong County</td></tr>
    <tr><td><code>500235</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Yunyang County</td></tr>
    <tr><td><code>500236</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Fengjie County</td></tr>
    <tr><td><code>500237</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Wushan County</td></tr>
    <tr><td><code>500238</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Wuxi County</td></tr>
    <tr><td><code>500240</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Shizhu Tujia Autonomous County</td></tr>
    <tr><td><code>500241</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Xiushan Tujia Miao Autonomous County</td></tr>
    <tr><td><code>500242</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Youyang Tujia Miao Autonomous County</td></tr>
    <tr><td><code>500243</code></td><td>Chongqing</td><td>(direct-administered)</td><td>Pengshui Miao Tujia Autonomous County</td></tr>
  </tbody>
</table>


### Sichuan (510000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>510000</code></td><td>Sichuan</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>510100</code></td><td>Sichuan</td><td>Chengdu</td><td></td></tr>
    <tr><td><code>510104</code></td><td>Sichuan</td><td>Chengdu</td><td>Jinjiang District</td></tr>
    <tr><td><code>510105</code></td><td>Sichuan</td><td>Chengdu</td><td>Qingyang District</td></tr>
    <tr><td><code>510106</code></td><td>Sichuan</td><td>Chengdu</td><td>Jinniu District</td></tr>
    <tr><td><code>510107</code></td><td>Sichuan</td><td>Chengdu</td><td>Wuhou District</td></tr>
    <tr><td><code>510108</code></td><td>Sichuan</td><td>Chengdu</td><td>Chenghua District</td></tr>
    <tr><td><code>510112</code></td><td>Sichuan</td><td>Chengdu</td><td>Longquanyi District</td></tr>
    <tr><td><code>510113</code></td><td>Sichuan</td><td>Chengdu</td><td>Qingbaijiang District</td></tr>
    <tr><td><code>510114</code></td><td>Sichuan</td><td>Chengdu</td><td>Xindou District</td></tr>
    <tr><td><code>510115</code></td><td>Sichuan</td><td>Chengdu</td><td>Wenjiang District</td></tr>
    <tr><td><code>510116</code></td><td>Sichuan</td><td>Chengdu</td><td>Shuangliu District</td></tr>
    <tr><td><code>510117</code></td><td>Sichuan</td><td>Chengdu</td><td>Pidou District</td></tr>
    <tr><td><code>510118</code></td><td>Sichuan</td><td>Chengdu</td><td>Xinjin District</td></tr>
    <tr><td><code>510121</code></td><td>Sichuan</td><td>Chengdu</td><td>Jintang County</td></tr>
    <tr><td><code>510129</code></td><td>Sichuan</td><td>Chengdu</td><td>Dayi County</td></tr>
    <tr><td><code>510131</code></td><td>Sichuan</td><td>Chengdu</td><td>Pujiang County</td></tr>
    <tr><td><code>510181</code></td><td>Sichuan</td><td>Chengdu</td><td>Dujiangyan</td></tr>
    <tr><td><code>510182</code></td><td>Sichuan</td><td>Chengdu</td><td>Pengzhou</td></tr>
    <tr><td><code>510183</code></td><td>Sichuan</td><td>Chengdu</td><td>Qionglai</td></tr>
    <tr><td><code>510184</code></td><td>Sichuan</td><td>Chengdu</td><td>Chongzhou</td></tr>
    <tr><td><code>510185</code></td><td>Sichuan</td><td>Chengdu</td><td>Jianyang</td></tr>
    <tr class="level-city"><td><code>510300</code></td><td>Sichuan</td><td>Zigong</td><td></td></tr>
    <tr><td><code>510302</code></td><td>Sichuan</td><td>Zigong</td><td>Ziliujing District</td></tr>
    <tr><td><code>510303</code></td><td>Sichuan</td><td>Zigong</td><td>Gongjing District</td></tr>
    <tr><td><code>510304</code></td><td>Sichuan</td><td>Zigong</td><td>Da'an District</td></tr>
    <tr><td><code>510311</code></td><td>Sichuan</td><td>Zigong</td><td>Yantan District</td></tr>
    <tr><td><code>510321</code></td><td>Sichuan</td><td>Zigong</td><td>Rong County</td></tr>
    <tr><td><code>510322</code></td><td>Sichuan</td><td>Zigong</td><td>Fushun County</td></tr>
    <tr class="level-city"><td><code>510400</code></td><td>Sichuan</td><td>Panzhihua</td><td></td></tr>
    <tr><td><code>510402</code></td><td>Sichuan</td><td>Panzhihua</td><td>Dongqu District</td></tr>
    <tr><td><code>510403</code></td><td>Sichuan</td><td>Panzhihua</td><td>Xiqu District</td></tr>
    <tr><td><code>510411</code></td><td>Sichuan</td><td>Panzhihua</td><td>Renhe District</td></tr>
    <tr><td><code>510421</code></td><td>Sichuan</td><td>Panzhihua</td><td>Miyi County</td></tr>
    <tr><td><code>510422</code></td><td>Sichuan</td><td>Panzhihua</td><td>Yanbian County</td></tr>
    <tr class="level-city"><td><code>510500</code></td><td>Sichuan</td><td>Luzhou</td><td></td></tr>
    <tr><td><code>510502</code></td><td>Sichuan</td><td>Luzhou</td><td>Jiangyang District</td></tr>
    <tr><td><code>510503</code></td><td>Sichuan</td><td>Luzhou</td><td>Naxi District</td></tr>
    <tr><td><code>510504</code></td><td>Sichuan</td><td>Luzhou</td><td>Longmatan District</td></tr>
    <tr><td><code>510521</code></td><td>Sichuan</td><td>Luzhou</td><td>Lu County</td></tr>
    <tr><td><code>510522</code></td><td>Sichuan</td><td>Luzhou</td><td>Hejiang County</td></tr>
    <tr><td><code>510524</code></td><td>Sichuan</td><td>Luzhou</td><td>Xuyong County</td></tr>
    <tr><td><code>510525</code></td><td>Sichuan</td><td>Luzhou</td><td>Gulin County</td></tr>
    <tr class="level-city"><td><code>510600</code></td><td>Sichuan</td><td>Deyang</td><td></td></tr>
    <tr><td><code>510603</code></td><td>Sichuan</td><td>Deyang</td><td>Jingyang District</td></tr>
    <tr><td><code>510604</code></td><td>Sichuan</td><td>Deyang</td><td>Luojiang District</td></tr>
    <tr><td><code>510623</code></td><td>Sichuan</td><td>Deyang</td><td>Zhongjiang County</td></tr>
    <tr><td><code>510681</code></td><td>Sichuan</td><td>Deyang</td><td>Guanghan</td></tr>
    <tr><td><code>510682</code></td><td>Sichuan</td><td>Deyang</td><td>Shenfang</td></tr>
    <tr><td><code>510683</code></td><td>Sichuan</td><td>Deyang</td><td>Mianzhu</td></tr>
    <tr class="level-city"><td><code>510700</code></td><td>Sichuan</td><td>Mianyang</td><td></td></tr>
    <tr><td><code>510703</code></td><td>Sichuan</td><td>Mianyang</td><td>Fucheng District</td></tr>
    <tr><td><code>510704</code></td><td>Sichuan</td><td>Mianyang</td><td>Youxian District</td></tr>
    <tr><td><code>510705</code></td><td>Sichuan</td><td>Mianyang</td><td>Anzhou District</td></tr>
    <tr><td><code>510722</code></td><td>Sichuan</td><td>Mianyang</td><td>Santai County</td></tr>
    <tr><td><code>510723</code></td><td>Sichuan</td><td>Mianyang</td><td>Yanting County</td></tr>
    <tr><td><code>510725</code></td><td>Sichuan</td><td>Mianyang</td><td>Zitong County</td></tr>
    <tr><td><code>510726</code></td><td>Sichuan</td><td>Mianyang</td><td>Beichuan Qiang Autonomous County</td></tr>
    <tr><td><code>510727</code></td><td>Sichuan</td><td>Mianyang</td><td>Pingwu County</td></tr>
    <tr><td><code>510781</code></td><td>Sichuan</td><td>Mianyang</td><td>Jiangyou</td></tr>
    <tr class="level-city"><td><code>510800</code></td><td>Sichuan</td><td>Guangyuan</td><td></td></tr>
    <tr><td><code>510802</code></td><td>Sichuan</td><td>Guangyuan</td><td>Lizhou District</td></tr>
    <tr><td><code>510811</code></td><td>Sichuan</td><td>Guangyuan</td><td>Zhaohua District</td></tr>
    <tr><td><code>510812</code></td><td>Sichuan</td><td>Guangyuan</td><td>Chaotian District</td></tr>
    <tr><td><code>510821</code></td><td>Sichuan</td><td>Guangyuan</td><td>Wangcang County</td></tr>
    <tr><td><code>510822</code></td><td>Sichuan</td><td>Guangyuan</td><td>Qingchuan County</td></tr>
    <tr><td><code>510823</code></td><td>Sichuan</td><td>Guangyuan</td><td>Jiange County</td></tr>
    <tr><td><code>510824</code></td><td>Sichuan</td><td>Guangyuan</td><td>Cangxi County</td></tr>
    <tr class="level-city"><td><code>510900</code></td><td>Sichuan</td><td>Suining</td><td></td></tr>
    <tr><td><code>510903</code></td><td>Sichuan</td><td>Suining</td><td>Chuanshan District</td></tr>
    <tr><td><code>510904</code></td><td>Sichuan</td><td>Suining</td><td>Anju District</td></tr>
    <tr><td><code>510921</code></td><td>Sichuan</td><td>Suining</td><td>Pengxi County</td></tr>
    <tr><td><code>510923</code></td><td>Sichuan</td><td>Suining</td><td>Daying County</td></tr>
    <tr><td><code>510981</code></td><td>Sichuan</td><td>Suining</td><td>Shehong</td></tr>
    <tr class="level-city"><td><code>511000</code></td><td>Sichuan</td><td>Neijiang</td><td></td></tr>
    <tr><td><code>511002</code></td><td>Sichuan</td><td>Neijiang</td><td>Shizhong District</td></tr>
    <tr><td><code>511011</code></td><td>Sichuan</td><td>Neijiang</td><td>Dongxing District</td></tr>
    <tr><td><code>511024</code></td><td>Sichuan</td><td>Neijiang</td><td>Weiyuan County</td></tr>
    <tr><td><code>511025</code></td><td>Sichuan</td><td>Neijiang</td><td>Zizhong County</td></tr>
    <tr><td><code>511083</code></td><td>Sichuan</td><td>Neijiang</td><td>Longchang</td></tr>
    <tr class="level-city"><td><code>511100</code></td><td>Sichuan</td><td>Leshan</td><td></td></tr>
    <tr><td><code>511102</code></td><td>Sichuan</td><td>Leshan</td><td>Shizhong District</td></tr>
    <tr><td><code>511111</code></td><td>Sichuan</td><td>Leshan</td><td>Shawan District</td></tr>
    <tr><td><code>511112</code></td><td>Sichuan</td><td>Leshan</td><td>Wutongqiao District</td></tr>
    <tr><td><code>511113</code></td><td>Sichuan</td><td>Leshan</td><td>Jinkouhe District</td></tr>
    <tr><td><code>511123</code></td><td>Sichuan</td><td>Leshan</td><td>Qianwei County</td></tr>
    <tr><td><code>511124</code></td><td>Sichuan</td><td>Leshan</td><td>Jingyan County</td></tr>
    <tr><td><code>511126</code></td><td>Sichuan</td><td>Leshan</td><td>Jiajiang County</td></tr>
    <tr><td><code>511129</code></td><td>Sichuan</td><td>Leshan</td><td>Muchuan County</td></tr>
    <tr><td><code>511132</code></td><td>Sichuan</td><td>Leshan</td><td>Ebian Yi Autonomous County</td></tr>
    <tr><td><code>511133</code></td><td>Sichuan</td><td>Leshan</td><td>Mabian Yi Autonomous County</td></tr>
    <tr><td><code>511181</code></td><td>Sichuan</td><td>Leshan</td><td>Emeishan</td></tr>
    <tr class="level-city"><td><code>511300</code></td><td>Sichuan</td><td>Nanchong</td><td></td></tr>
    <tr><td><code>511302</code></td><td>Sichuan</td><td>Nanchong</td><td>Shunqing District</td></tr>
    <tr><td><code>511303</code></td><td>Sichuan</td><td>Nanchong</td><td>Gaoping District</td></tr>
    <tr><td><code>511304</code></td><td>Sichuan</td><td>Nanchong</td><td>Jialing District</td></tr>
    <tr><td><code>511321</code></td><td>Sichuan</td><td>Nanchong</td><td>Nanbu County</td></tr>
    <tr><td><code>511322</code></td><td>Sichuan</td><td>Nanchong</td><td>Yingshan County</td></tr>
    <tr><td><code>511323</code></td><td>Sichuan</td><td>Nanchong</td><td>Peng'an County</td></tr>
    <tr><td><code>511324</code></td><td>Sichuan</td><td>Nanchong</td><td>Yilong County</td></tr>
    <tr><td><code>511325</code></td><td>Sichuan</td><td>Nanchong</td><td>Xichong County</td></tr>
    <tr><td><code>511381</code></td><td>Sichuan</td><td>Nanchong</td><td>Langzhong</td></tr>
    <tr class="level-city"><td><code>511400</code></td><td>Sichuan</td><td>Meishan</td><td></td></tr>
    <tr><td><code>511402</code></td><td>Sichuan</td><td>Meishan</td><td>Dongpo District</td></tr>
    <tr><td><code>511403</code></td><td>Sichuan</td><td>Meishan</td><td>Pengshan District</td></tr>
    <tr><td><code>511421</code></td><td>Sichuan</td><td>Meishan</td><td>Renshou County</td></tr>
    <tr><td><code>511423</code></td><td>Sichuan</td><td>Meishan</td><td>Hongya County</td></tr>
    <tr><td><code>511424</code></td><td>Sichuan</td><td>Meishan</td><td>Danleng County</td></tr>
    <tr><td><code>511425</code></td><td>Sichuan</td><td>Meishan</td><td>Qingshen County</td></tr>
    <tr class="level-city"><td><code>511500</code></td><td>Sichuan</td><td>Yibin</td><td></td></tr>
    <tr><td><code>511502</code></td><td>Sichuan</td><td>Yibin</td><td>Cuiping District</td></tr>
    <tr><td><code>511503</code></td><td>Sichuan</td><td>Yibin</td><td>Nanxi District</td></tr>
    <tr><td><code>511504</code></td><td>Sichuan</td><td>Yibin</td><td>Xuzhou District</td></tr>
    <tr><td><code>511523</code></td><td>Sichuan</td><td>Yibin</td><td>Jiang'an County</td></tr>
    <tr><td><code>511524</code></td><td>Sichuan</td><td>Yibin</td><td>Zhangning County</td></tr>
    <tr><td><code>511525</code></td><td>Sichuan</td><td>Yibin</td><td>Gao County</td></tr>
    <tr><td><code>511526</code></td><td>Sichuan</td><td>Yibin</td><td>Gong County</td></tr>
    <tr><td><code>511527</code></td><td>Sichuan</td><td>Yibin</td><td>Junlian County</td></tr>
    <tr><td><code>511528</code></td><td>Sichuan</td><td>Yibin</td><td>Xingwen County</td></tr>
    <tr><td><code>511529</code></td><td>Sichuan</td><td>Yibin</td><td>Pingshan County</td></tr>
    <tr class="level-city"><td><code>511600</code></td><td>Sichuan</td><td>Guang'an</td><td></td></tr>
    <tr><td><code>511602</code></td><td>Sichuan</td><td>Guang'an</td><td>Guang'an District</td></tr>
    <tr><td><code>511603</code></td><td>Sichuan</td><td>Guang'an</td><td>Qianfeng District</td></tr>
    <tr><td><code>511621</code></td><td>Sichuan</td><td>Guang'an</td><td>Yuechi County</td></tr>
    <tr><td><code>511622</code></td><td>Sichuan</td><td>Guang'an</td><td>Wusheng County</td></tr>
    <tr><td><code>511623</code></td><td>Sichuan</td><td>Guang'an</td><td>Linshui County</td></tr>
    <tr><td><code>511681</code></td><td>Sichuan</td><td>Guang'an</td><td>Huaying</td></tr>
    <tr class="level-city"><td><code>511700</code></td><td>Sichuan</td><td>Dazhou</td><td></td></tr>
    <tr><td><code>511702</code></td><td>Sichuan</td><td>Dazhou</td><td>Tongchuan District</td></tr>
    <tr><td><code>511703</code></td><td>Sichuan</td><td>Dazhou</td><td>Dachuan District</td></tr>
    <tr><td><code>511722</code></td><td>Sichuan</td><td>Dazhou</td><td>Xuanhan County</td></tr>
    <tr><td><code>511723</code></td><td>Sichuan</td><td>Dazhou</td><td>Kaijiang County</td></tr>
    <tr><td><code>511724</code></td><td>Sichuan</td><td>Dazhou</td><td>Dazhu County</td></tr>
    <tr><td><code>511725</code></td><td>Sichuan</td><td>Dazhou</td><td>Qu County</td></tr>
    <tr><td><code>511781</code></td><td>Sichuan</td><td>Dazhou</td><td>Wanyuan</td></tr>
    <tr class="level-city"><td><code>511800</code></td><td>Sichuan</td><td>Ya'an</td><td></td></tr>
    <tr><td><code>511802</code></td><td>Sichuan</td><td>Ya'an</td><td>Yucheng District</td></tr>
    <tr><td><code>511803</code></td><td>Sichuan</td><td>Ya'an</td><td>Mingshan District</td></tr>
    <tr><td><code>511822</code></td><td>Sichuan</td><td>Ya'an</td><td>Xingjing County</td></tr>
    <tr><td><code>511823</code></td><td>Sichuan</td><td>Ya'an</td><td>Hanyuan County</td></tr>
    <tr><td><code>511824</code></td><td>Sichuan</td><td>Ya'an</td><td>Shimian County</td></tr>
    <tr><td><code>511825</code></td><td>Sichuan</td><td>Ya'an</td><td>Tianquan County</td></tr>
    <tr><td><code>511826</code></td><td>Sichuan</td><td>Ya'an</td><td>Lushan County</td></tr>
    <tr><td><code>511827</code></td><td>Sichuan</td><td>Ya'an</td><td>Baoxing County</td></tr>
    <tr class="level-city"><td><code>511900</code></td><td>Sichuan</td><td>Bazhong</td><td></td></tr>
    <tr><td><code>511902</code></td><td>Sichuan</td><td>Bazhong</td><td>Bazhou District</td></tr>
    <tr><td><code>511903</code></td><td>Sichuan</td><td>Bazhong</td><td>Enyang District</td></tr>
    <tr><td><code>511921</code></td><td>Sichuan</td><td>Bazhong</td><td>Tongjiang County</td></tr>
    <tr><td><code>511922</code></td><td>Sichuan</td><td>Bazhong</td><td>Nanjiang County</td></tr>
    <tr><td><code>511923</code></td><td>Sichuan</td><td>Bazhong</td><td>Pingchang County</td></tr>
    <tr class="level-city"><td><code>512000</code></td><td>Sichuan</td><td>Ziyang</td><td></td></tr>
    <tr><td><code>512002</code></td><td>Sichuan</td><td>Ziyang</td><td>Yanjiang District</td></tr>
    <tr><td><code>512021</code></td><td>Sichuan</td><td>Ziyang</td><td>Anyue County</td></tr>
    <tr><td><code>512022</code></td><td>Sichuan</td><td>Ziyang</td><td>Lezhi County</td></tr>
    <tr class="level-city"><td><code>513200</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>513201</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Ma'erkang</td></tr>
    <tr><td><code>513221</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Wenchuan County</td></tr>
    <tr><td><code>513222</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Li County</td></tr>
    <tr><td><code>513223</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Mao County</td></tr>
    <tr><td><code>513224</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Songpan County</td></tr>
    <tr><td><code>513225</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Jiuzhaigou County</td></tr>
    <tr><td><code>513226</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Jinchuan County</td></tr>
    <tr><td><code>513227</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Xiaojin County</td></tr>
    <tr><td><code>513228</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Heishui County</td></tr>
    <tr><td><code>513230</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Rangtang County</td></tr>
    <tr><td><code>513231</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Aba County</td></tr>
    <tr><td><code>513232</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Ruo'ergai County</td></tr>
    <tr><td><code>513233</code></td><td>Sichuan</td><td>Aba Tibetan Qiang Autonomous Prefecture</td><td>Hongyuan County</td></tr>
    <tr class="level-city"><td><code>513300</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>513301</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Kangding</td></tr>
    <tr><td><code>513322</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Luding County</td></tr>
    <tr><td><code>513323</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Danba County</td></tr>
    <tr><td><code>513324</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Jiulong County</td></tr>
    <tr><td><code>513325</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Yajiang County</td></tr>
    <tr><td><code>513326</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Daofu County</td></tr>
    <tr><td><code>513327</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Luhuo County</td></tr>
    <tr><td><code>513328</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Ganzi County</td></tr>
    <tr><td><code>513329</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Xinlong County</td></tr>
    <tr><td><code>513330</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Dege County</td></tr>
    <tr><td><code>513331</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Baiyu County</td></tr>
    <tr><td><code>513332</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Shiqu County</td></tr>
    <tr><td><code>513333</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Seda County</td></tr>
    <tr><td><code>513334</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Litang County</td></tr>
    <tr><td><code>513335</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Batang County</td></tr>
    <tr><td><code>513336</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Xiangcheng County</td></tr>
    <tr><td><code>513337</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Daocheng County</td></tr>
    <tr><td><code>513338</code></td><td>Sichuan</td><td>Ganzi Tibetan Autonomous Prefecture</td><td>Derong County</td></tr>
    <tr class="level-city"><td><code>513400</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>513401</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Xichang</td></tr>
    <tr><td><code>513402</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Huili</td></tr>
    <tr><td><code>513422</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Muli Tibetan Autonomous County</td></tr>
    <tr><td><code>513423</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Yanyuan County</td></tr>
    <tr><td><code>513424</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Dechang County</td></tr>
    <tr><td><code>513426</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Huidong County</td></tr>
    <tr><td><code>513427</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Ningnan County</td></tr>
    <tr><td><code>513428</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Puge County</td></tr>
    <tr><td><code>513429</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Butuo County</td></tr>
    <tr><td><code>513430</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Jinyang County</td></tr>
    <tr><td><code>513431</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Zhaojue County</td></tr>
    <tr><td><code>513432</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Xide County</td></tr>
    <tr><td><code>513433</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Mianning County</td></tr>
    <tr><td><code>513434</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Yuexi County</td></tr>
    <tr><td><code>513435</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Ganluo County</td></tr>
    <tr><td><code>513436</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Meigu County</td></tr>
    <tr><td><code>513437</code></td><td>Sichuan</td><td>Liangshan Yi Autonomous Prefecture</td><td>Leibo County</td></tr>
  </tbody>
</table>


### Guizhou (520000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>520000</code></td><td>Guizhou</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>520100</code></td><td>Guizhou</td><td>Guiyang</td><td></td></tr>
    <tr><td><code>520102</code></td><td>Guizhou</td><td>Guiyang</td><td>Nanming District</td></tr>
    <tr><td><code>520103</code></td><td>Guizhou</td><td>Guiyang</td><td>Yunyan District</td></tr>
    <tr><td><code>520111</code></td><td>Guizhou</td><td>Guiyang</td><td>Huaxi District</td></tr>
    <tr><td><code>520112</code></td><td>Guizhou</td><td>Guiyang</td><td>Wudang District</td></tr>
    <tr><td><code>520113</code></td><td>Guizhou</td><td>Guiyang</td><td>Baiyun District</td></tr>
    <tr><td><code>520115</code></td><td>Guizhou</td><td>Guiyang</td><td>Guanshanhu District</td></tr>
    <tr><td><code>520121</code></td><td>Guizhou</td><td>Guiyang</td><td>Kaiyang County</td></tr>
    <tr><td><code>520122</code></td><td>Guizhou</td><td>Guiyang</td><td>Xifeng County</td></tr>
    <tr><td><code>520123</code></td><td>Guizhou</td><td>Guiyang</td><td>Xiuwen County</td></tr>
    <tr><td><code>520181</code></td><td>Guizhou</td><td>Guiyang</td><td>Qingzhen</td></tr>
    <tr class="level-city"><td><code>520200</code></td><td>Guizhou</td><td>Liupanshui</td><td></td></tr>
    <tr><td><code>520201</code></td><td>Guizhou</td><td>Liupanshui</td><td>Zhongshan District</td></tr>
    <tr><td><code>520203</code></td><td>Guizhou</td><td>Liupanshui</td><td>Liuzhi Special District</td></tr>
    <tr><td><code>520204</code></td><td>Guizhou</td><td>Liupanshui</td><td>Shuicheng District</td></tr>
    <tr><td><code>520281</code></td><td>Guizhou</td><td>Liupanshui</td><td>Panzhou</td></tr>
    <tr class="level-city"><td><code>520300</code></td><td>Guizhou</td><td>Zunyi</td><td></td></tr>
    <tr><td><code>520302</code></td><td>Guizhou</td><td>Zunyi</td><td>Honghuagang District</td></tr>
    <tr><td><code>520303</code></td><td>Guizhou</td><td>Zunyi</td><td>Huichuan District</td></tr>
    <tr><td><code>520304</code></td><td>Guizhou</td><td>Zunyi</td><td>Bozhou District</td></tr>
    <tr><td><code>520322</code></td><td>Guizhou</td><td>Zunyi</td><td>Tongzi County</td></tr>
    <tr><td><code>520323</code></td><td>Guizhou</td><td>Zunyi</td><td>Suiyang County</td></tr>
    <tr><td><code>520324</code></td><td>Guizhou</td><td>Zunyi</td><td>Zheng'an County</td></tr>
    <tr><td><code>520325</code></td><td>Guizhou</td><td>Zunyi</td><td>Daozhen Gelao Miao Autonomous County</td></tr>
    <tr><td><code>520326</code></td><td>Guizhou</td><td>Zunyi</td><td>Wuchuan Gelao Miao Autonomous County</td></tr>
    <tr><td><code>520327</code></td><td>Guizhou</td><td>Zunyi</td><td>Fenggang County</td></tr>
    <tr><td><code>520328</code></td><td>Guizhou</td><td>Zunyi</td><td>Meitan County</td></tr>
    <tr><td><code>520329</code></td><td>Guizhou</td><td>Zunyi</td><td>Yuqing County</td></tr>
    <tr><td><code>520330</code></td><td>Guizhou</td><td>Zunyi</td><td>Xishui County</td></tr>
    <tr><td><code>520381</code></td><td>Guizhou</td><td>Zunyi</td><td>Chishui</td></tr>
    <tr><td><code>520382</code></td><td>Guizhou</td><td>Zunyi</td><td>Renhuai</td></tr>
    <tr class="level-city"><td><code>520400</code></td><td>Guizhou</td><td>Anshun</td><td></td></tr>
    <tr><td><code>520402</code></td><td>Guizhou</td><td>Anshun</td><td>Xixiu District</td></tr>
    <tr><td><code>520403</code></td><td>Guizhou</td><td>Anshun</td><td>Pingba District</td></tr>
    <tr><td><code>520422</code></td><td>Guizhou</td><td>Anshun</td><td>Puding County</td></tr>
    <tr><td><code>520423</code></td><td>Guizhou</td><td>Anshun</td><td>Zhenning Bouyei Miao Autonomous County</td></tr>
    <tr><td><code>520424</code></td><td>Guizhou</td><td>Anshun</td><td>Guanling Bouyei Miao Autonomous County</td></tr>
    <tr><td><code>520425</code></td><td>Guizhou</td><td>Anshun</td><td>Ziyun Miao Bouyei Autonomous County</td></tr>
    <tr class="level-city"><td><code>520500</code></td><td>Guizhou</td><td>Bijie</td><td></td></tr>
    <tr><td><code>520502</code></td><td>Guizhou</td><td>Bijie</td><td>Qixingguan District</td></tr>
    <tr><td><code>520521</code></td><td>Guizhou</td><td>Bijie</td><td>Dafang County</td></tr>
    <tr><td><code>520523</code></td><td>Guizhou</td><td>Bijie</td><td>Jinsha County</td></tr>
    <tr><td><code>520524</code></td><td>Guizhou</td><td>Bijie</td><td>Zhijin County</td></tr>
    <tr><td><code>520525</code></td><td>Guizhou</td><td>Bijie</td><td>Nayong County</td></tr>
    <tr><td><code>520526</code></td><td>Guizhou</td><td>Bijie</td><td>Weining Yi Hui Miao Autonomous County</td></tr>
    <tr><td><code>520527</code></td><td>Guizhou</td><td>Bijie</td><td>Hezhang County</td></tr>
    <tr><td><code>520581</code></td><td>Guizhou</td><td>Bijie</td><td>Qianxi</td></tr>
    <tr class="level-city"><td><code>520600</code></td><td>Guizhou</td><td>Tongren</td><td></td></tr>
    <tr><td><code>520602</code></td><td>Guizhou</td><td>Tongren</td><td>Bijiang District</td></tr>
    <tr><td><code>520603</code></td><td>Guizhou</td><td>Tongren</td><td>Wanshan District</td></tr>
    <tr><td><code>520621</code></td><td>Guizhou</td><td>Tongren</td><td>Jiangkou County</td></tr>
    <tr><td><code>520622</code></td><td>Guizhou</td><td>Tongren</td><td>Yuping Dong Autonomous County</td></tr>
    <tr><td><code>520623</code></td><td>Guizhou</td><td>Tongren</td><td>Shiqian County</td></tr>
    <tr><td><code>520624</code></td><td>Guizhou</td><td>Tongren</td><td>Sinan County</td></tr>
    <tr><td><code>520625</code></td><td>Guizhou</td><td>Tongren</td><td>Yinjiang Tujia Miao Autonomous County</td></tr>
    <tr><td><code>520626</code></td><td>Guizhou</td><td>Tongren</td><td>Dejiang County</td></tr>
    <tr><td><code>520627</code></td><td>Guizhou</td><td>Tongren</td><td>Yanhe Tujia Autonomous County</td></tr>
    <tr><td><code>520628</code></td><td>Guizhou</td><td>Tongren</td><td>Songtao Miao Autonomous County</td></tr>
    <tr class="level-city"><td><code>522300</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>522301</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td>Xingyi</td></tr>
    <tr><td><code>522302</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td>Xingren</td></tr>
    <tr><td><code>522323</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td>Pu'an County</td></tr>
    <tr><td><code>522324</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td>Qinglong County</td></tr>
    <tr><td><code>522325</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td>Zhenfeng County</td></tr>
    <tr><td><code>522326</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td>Wangmo County</td></tr>
    <tr><td><code>522327</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td>Ceheng County</td></tr>
    <tr><td><code>522328</code></td><td>Guizhou</td><td>Qianxinan Bouyei Miao Autonomous Prefecture</td><td>Anlong County</td></tr>
    <tr class="level-city"><td><code>522600</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>522601</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Kaili</td></tr>
    <tr><td><code>522622</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Huangping County</td></tr>
    <tr><td><code>522623</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Shibing County</td></tr>
    <tr><td><code>522624</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Sansui County</td></tr>
    <tr><td><code>522625</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Zhenyuan County</td></tr>
    <tr><td><code>522626</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Cengong County</td></tr>
    <tr><td><code>522627</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Tianzhu County</td></tr>
    <tr><td><code>522628</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Jinping County</td></tr>
    <tr><td><code>522629</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Jianhe County</td></tr>
    <tr><td><code>522630</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Taijiang County</td></tr>
    <tr><td><code>522631</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Liping County</td></tr>
    <tr><td><code>522632</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Rongjiang County</td></tr>
    <tr><td><code>522633</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Congjiang County</td></tr>
    <tr><td><code>522634</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Leishan County</td></tr>
    <tr><td><code>522635</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Majiang County</td></tr>
    <tr><td><code>522636</code></td><td>Guizhou</td><td>Qiandongnan Miao Dong Autonomous Prefecture</td><td>Danzhai County</td></tr>
    <tr class="level-city"><td><code>522700</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>522701</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Douyun</td></tr>
    <tr><td><code>522702</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Fuquan</td></tr>
    <tr><td><code>522722</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Libo County</td></tr>
    <tr><td><code>522723</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Guiding County</td></tr>
    <tr><td><code>522725</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Weng'an County</td></tr>
    <tr><td><code>522726</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Dushan County</td></tr>
    <tr><td><code>522727</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Pingtang County</td></tr>
    <tr><td><code>522728</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Luodian County</td></tr>
    <tr><td><code>522729</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Zhangshun County</td></tr>
    <tr><td><code>522730</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Longli County</td></tr>
    <tr><td><code>522731</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Huishui County</td></tr>
    <tr><td><code>522732</code></td><td>Guizhou</td><td>Qiannan Bouyei Miao Autonomous Prefecture</td><td>Sandou Shui Autonomous County</td></tr>
  </tbody>
</table>


### Yunnan (530000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>530000</code></td><td>Yunnan</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>530100</code></td><td>Yunnan</td><td>Kunming</td><td></td></tr>
    <tr><td><code>530102</code></td><td>Yunnan</td><td>Kunming</td><td>Wuhua District</td></tr>
    <tr><td><code>530103</code></td><td>Yunnan</td><td>Kunming</td><td>Panlong District</td></tr>
    <tr><td><code>530111</code></td><td>Yunnan</td><td>Kunming</td><td>Guandu District</td></tr>
    <tr><td><code>530112</code></td><td>Yunnan</td><td>Kunming</td><td>Xishan District</td></tr>
    <tr><td><code>530113</code></td><td>Yunnan</td><td>Kunming</td><td>Dongchuan District</td></tr>
    <tr><td><code>530114</code></td><td>Yunnan</td><td>Kunming</td><td>Chenggong District</td></tr>
    <tr><td><code>530115</code></td><td>Yunnan</td><td>Kunming</td><td>Jinning District</td></tr>
    <tr><td><code>530124</code></td><td>Yunnan</td><td>Kunming</td><td>Fumin County</td></tr>
    <tr><td><code>530125</code></td><td>Yunnan</td><td>Kunming</td><td>Yiliang County</td></tr>
    <tr><td><code>530126</code></td><td>Yunnan</td><td>Kunming</td><td>Shilin Yi Autonomous County</td></tr>
    <tr><td><code>530127</code></td><td>Yunnan</td><td>Kunming</td><td>Songming County</td></tr>
    <tr><td><code>530128</code></td><td>Yunnan</td><td>Kunming</td><td>Luquan Yi Miao Autonomous County</td></tr>
    <tr><td><code>530129</code></td><td>Yunnan</td><td>Kunming</td><td>Xundian Hui Yi Autonomous County</td></tr>
    <tr><td><code>530181</code></td><td>Yunnan</td><td>Kunming</td><td>Anning</td></tr>
    <tr class="level-city"><td><code>530300</code></td><td>Yunnan</td><td>Qujing</td><td></td></tr>
    <tr><td><code>530302</code></td><td>Yunnan</td><td>Qujing</td><td>Qilin District</td></tr>
    <tr><td><code>530303</code></td><td>Yunnan</td><td>Qujing</td><td>Zhanyi District</td></tr>
    <tr><td><code>530304</code></td><td>Yunnan</td><td>Qujing</td><td>Malong District</td></tr>
    <tr><td><code>530322</code></td><td>Yunnan</td><td>Qujing</td><td>Luliang County</td></tr>
    <tr><td><code>530323</code></td><td>Yunnan</td><td>Qujing</td><td>Shizong County</td></tr>
    <tr><td><code>530324</code></td><td>Yunnan</td><td>Qujing</td><td>Luoping County</td></tr>
    <tr><td><code>530325</code></td><td>Yunnan</td><td>Qujing</td><td>Fuyuan County</td></tr>
    <tr><td><code>530326</code></td><td>Yunnan</td><td>Qujing</td><td>Huize County</td></tr>
    <tr><td><code>530381</code></td><td>Yunnan</td><td>Qujing</td><td>Xuanwei</td></tr>
    <tr class="level-city"><td><code>530400</code></td><td>Yunnan</td><td>Yuxi</td><td></td></tr>
    <tr><td><code>530402</code></td><td>Yunnan</td><td>Yuxi</td><td>Hongta District</td></tr>
    <tr><td><code>530403</code></td><td>Yunnan</td><td>Yuxi</td><td>Jiangchuan District</td></tr>
    <tr><td><code>530423</code></td><td>Yunnan</td><td>Yuxi</td><td>Tonghai County</td></tr>
    <tr><td><code>530424</code></td><td>Yunnan</td><td>Yuxi</td><td>Huaning County</td></tr>
    <tr><td><code>530425</code></td><td>Yunnan</td><td>Yuxi</td><td>Yimen County</td></tr>
    <tr><td><code>530426</code></td><td>Yunnan</td><td>Yuxi</td><td>Eshan Yi Autonomous County</td></tr>
    <tr><td><code>530427</code></td><td>Yunnan</td><td>Yuxi</td><td>Xinping Yi Dai Autonomous County</td></tr>
    <tr><td><code>530428</code></td><td>Yunnan</td><td>Yuxi</td><td>Yuanjiang Hani Yi Dai Autonomous County</td></tr>
    <tr><td><code>530481</code></td><td>Yunnan</td><td>Yuxi</td><td>Chengjiang</td></tr>
    <tr class="level-city"><td><code>530500</code></td><td>Yunnan</td><td>Baoshan</td><td></td></tr>
    <tr><td><code>530502</code></td><td>Yunnan</td><td>Baoshan</td><td>Longyang District</td></tr>
    <tr><td><code>530521</code></td><td>Yunnan</td><td>Baoshan</td><td>Shidian County</td></tr>
    <tr><td><code>530523</code></td><td>Yunnan</td><td>Baoshan</td><td>Longling County</td></tr>
    <tr><td><code>530524</code></td><td>Yunnan</td><td>Baoshan</td><td>Changning County</td></tr>
    <tr><td><code>530581</code></td><td>Yunnan</td><td>Baoshan</td><td>Tengchong</td></tr>
    <tr class="level-city"><td><code>530600</code></td><td>Yunnan</td><td>Zhaotong</td><td></td></tr>
    <tr><td><code>530602</code></td><td>Yunnan</td><td>Zhaotong</td><td>Zhaoyang District</td></tr>
    <tr><td><code>530621</code></td><td>Yunnan</td><td>Zhaotong</td><td>Ludian County</td></tr>
    <tr><td><code>530622</code></td><td>Yunnan</td><td>Zhaotong</td><td>Qiaojia County</td></tr>
    <tr><td><code>530623</code></td><td>Yunnan</td><td>Zhaotong</td><td>Yanjin County</td></tr>
    <tr><td><code>530624</code></td><td>Yunnan</td><td>Zhaotong</td><td>Daguan County</td></tr>
    <tr><td><code>530625</code></td><td>Yunnan</td><td>Zhaotong</td><td>Yongshan County</td></tr>
    <tr><td><code>530626</code></td><td>Yunnan</td><td>Zhaotong</td><td>Suijiang County</td></tr>
    <tr><td><code>530627</code></td><td>Yunnan</td><td>Zhaotong</td><td>Zhenxiong County</td></tr>
    <tr><td><code>530628</code></td><td>Yunnan</td><td>Zhaotong</td><td>Yiliang County</td></tr>
    <tr><td><code>530629</code></td><td>Yunnan</td><td>Zhaotong</td><td>Weixin County</td></tr>
    <tr><td><code>530681</code></td><td>Yunnan</td><td>Zhaotong</td><td>Shuifu</td></tr>
    <tr class="level-city"><td><code>530700</code></td><td>Yunnan</td><td>Lijiang</td><td></td></tr>
    <tr><td><code>530702</code></td><td>Yunnan</td><td>Lijiang</td><td>Gucheng District</td></tr>
    <tr><td><code>530721</code></td><td>Yunnan</td><td>Lijiang</td><td>Yulong Naxi Autonomous County</td></tr>
    <tr><td><code>530722</code></td><td>Yunnan</td><td>Lijiang</td><td>Yongsheng County</td></tr>
    <tr><td><code>530723</code></td><td>Yunnan</td><td>Lijiang</td><td>Huaping County</td></tr>
    <tr><td><code>530724</code></td><td>Yunnan</td><td>Lijiang</td><td>Ninglang Yi Autonomous County</td></tr>
    <tr class="level-city"><td><code>530800</code></td><td>Yunnan</td><td>Pu'er</td><td></td></tr>
    <tr><td><code>530802</code></td><td>Yunnan</td><td>Pu'er</td><td>Simao District</td></tr>
    <tr><td><code>530821</code></td><td>Yunnan</td><td>Pu'er</td><td>Ning'er Hani Yi Autonomous County</td></tr>
    <tr><td><code>530822</code></td><td>Yunnan</td><td>Pu'er</td><td>Mojiang Hani Autonomous County</td></tr>
    <tr><td><code>530823</code></td><td>Yunnan</td><td>Pu'er</td><td>Jingdong Yi Autonomous County</td></tr>
    <tr><td><code>530824</code></td><td>Yunnan</td><td>Pu'er</td><td>Jinggu Dai Yi Autonomous County</td></tr>
    <tr><td><code>530825</code></td><td>Yunnan</td><td>Pu'er</td><td>Zhenyuan Yi Hani Lahu Autonomous County</td></tr>
    <tr><td><code>530826</code></td><td>Yunnan</td><td>Pu'er</td><td>Jiangcheng Hani Yi Autonomous County</td></tr>
    <tr><td><code>530827</code></td><td>Yunnan</td><td>Pu'er</td><td>Menglian Dai Lahu Wa Autonomous County</td></tr>
    <tr><td><code>530828</code></td><td>Yunnan</td><td>Pu'er</td><td>Lancang Lahu Autonomous County</td></tr>
    <tr><td><code>530829</code></td><td>Yunnan</td><td>Pu'er</td><td>Ximeng Wa Autonomous County</td></tr>
    <tr class="level-city"><td><code>530900</code></td><td>Yunnan</td><td>Lincang</td><td></td></tr>
    <tr><td><code>530902</code></td><td>Yunnan</td><td>Lincang</td><td>Linxiang District</td></tr>
    <tr><td><code>530921</code></td><td>Yunnan</td><td>Lincang</td><td>Fengqing County</td></tr>
    <tr><td><code>530922</code></td><td>Yunnan</td><td>Lincang</td><td>Yun County</td></tr>
    <tr><td><code>530923</code></td><td>Yunnan</td><td>Lincang</td><td>Yongde County</td></tr>
    <tr><td><code>530924</code></td><td>Yunnan</td><td>Lincang</td><td>Zhenkang County</td></tr>
    <tr><td><code>530925</code></td><td>Yunnan</td><td>Lincang</td><td>Shuangjiang Lahu Wa Blang Dai Autonomous County</td></tr>
    <tr><td><code>530926</code></td><td>Yunnan</td><td>Lincang</td><td>Gengma Dai Wa Autonomous County</td></tr>
    <tr><td><code>530927</code></td><td>Yunnan</td><td>Lincang</td><td>Cangyuan Wa Autonomous County</td></tr>
    <tr class="level-city"><td><code>532300</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>532301</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Chuxiong</td></tr>
    <tr><td><code>532302</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Lufeng</td></tr>
    <tr><td><code>532322</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Shuangbai County</td></tr>
    <tr><td><code>532323</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Mouding County</td></tr>
    <tr><td><code>532324</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Nanhua County</td></tr>
    <tr><td><code>532325</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Yao'an County</td></tr>
    <tr><td><code>532326</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Dayao County</td></tr>
    <tr><td><code>532327</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Yongren County</td></tr>
    <tr><td><code>532328</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Yuanmou County</td></tr>
    <tr><td><code>532329</code></td><td>Yunnan</td><td>Chuxiong Yi Autonomous Prefecture</td><td>Wuding County</td></tr>
    <tr class="level-city"><td><code>532500</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>532501</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Gejiu</td></tr>
    <tr><td><code>532502</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Kaiyuan</td></tr>
    <tr><td><code>532503</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Mengzi</td></tr>
    <tr><td><code>532504</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Mile</td></tr>
    <tr><td><code>532523</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Pingbian Miao Autonomous County</td></tr>
    <tr><td><code>532524</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Jianshui County</td></tr>
    <tr><td><code>532525</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Shiping County</td></tr>
    <tr><td><code>532527</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Luxi County</td></tr>
    <tr><td><code>532528</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Yuanyang County</td></tr>
    <tr><td><code>532529</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Honghe County</td></tr>
    <tr><td><code>532530</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Jinping Miao Yao Dai Autonomous County</td></tr>
    <tr><td><code>532531</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Lvchun County</td></tr>
    <tr><td><code>532532</code></td><td>Yunnan</td><td>Honghe Hani Yi Autonomous Prefecture</td><td>Hekou Yao Autonomous County</td></tr>
    <tr class="level-city"><td><code>532600</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>532601</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td>Wenshan</td></tr>
    <tr><td><code>532622</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td>Yanshan County</td></tr>
    <tr><td><code>532623</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td>Xichou County</td></tr>
    <tr><td><code>532624</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td>Malipo County</td></tr>
    <tr><td><code>532625</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td>Maguan County</td></tr>
    <tr><td><code>532626</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td>Qiubei County</td></tr>
    <tr><td><code>532627</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td>Guangnan County</td></tr>
    <tr><td><code>532628</code></td><td>Yunnan</td><td>Wenshan Zhuang Miao Autonomous Prefecture</td><td>Funing County</td></tr>
    <tr class="level-city"><td><code>532800</code></td><td>Yunnan</td><td>Xishuangbanna Dai Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>532801</code></td><td>Yunnan</td><td>Xishuangbanna Dai Autonomous Prefecture</td><td>Jinghong</td></tr>
    <tr><td><code>532822</code></td><td>Yunnan</td><td>Xishuangbanna Dai Autonomous Prefecture</td><td>Menghai County</td></tr>
    <tr><td><code>532823</code></td><td>Yunnan</td><td>Xishuangbanna Dai Autonomous Prefecture</td><td>Mengla County</td></tr>
    <tr class="level-city"><td><code>532900</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>532901</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Dali</td></tr>
    <tr><td><code>532922</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Yangbi Yi Autonomous County</td></tr>
    <tr><td><code>532923</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Xiangyun County</td></tr>
    <tr><td><code>532924</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Binchuan County</td></tr>
    <tr><td><code>532925</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Midu County</td></tr>
    <tr><td><code>532926</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Nanjian Yi Autonomous County</td></tr>
    <tr><td><code>532927</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Weishan Yi Hui Autonomous County</td></tr>
    <tr><td><code>532928</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Yongping County</td></tr>
    <tr><td><code>532929</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Yunlong County</td></tr>
    <tr><td><code>532930</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Eryuan County</td></tr>
    <tr><td><code>532931</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Jianchuan County</td></tr>
    <tr><td><code>532932</code></td><td>Yunnan</td><td>Dali Bai Autonomous Prefecture</td><td>Heqing County</td></tr>
    <tr class="level-city"><td><code>533100</code></td><td>Yunnan</td><td>Dehong Dai Jingpo Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>533102</code></td><td>Yunnan</td><td>Dehong Dai Jingpo Autonomous Prefecture</td><td>Ruili</td></tr>
    <tr><td><code>533103</code></td><td>Yunnan</td><td>Dehong Dai Jingpo Autonomous Prefecture</td><td>Mang</td></tr>
    <tr><td><code>533122</code></td><td>Yunnan</td><td>Dehong Dai Jingpo Autonomous Prefecture</td><td>Lianghe County</td></tr>
    <tr><td><code>533123</code></td><td>Yunnan</td><td>Dehong Dai Jingpo Autonomous Prefecture</td><td>Yingjiang County</td></tr>
    <tr><td><code>533124</code></td><td>Yunnan</td><td>Dehong Dai Jingpo Autonomous Prefecture</td><td>Longchuan County</td></tr>
    <tr class="level-city"><td><code>533300</code></td><td>Yunnan</td><td>Nujiang Lisu Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>533301</code></td><td>Yunnan</td><td>Nujiang Lisu Autonomous Prefecture</td><td>Lushui</td></tr>
    <tr><td><code>533323</code></td><td>Yunnan</td><td>Nujiang Lisu Autonomous Prefecture</td><td>Fugong County</td></tr>
    <tr><td><code>533324</code></td><td>Yunnan</td><td>Nujiang Lisu Autonomous Prefecture</td><td>Gongshan Derung Nu Autonomous County</td></tr>
    <tr><td><code>533325</code></td><td>Yunnan</td><td>Nujiang Lisu Autonomous Prefecture</td><td>Lanping Bai Pumi Autonomous County</td></tr>
    <tr class="level-city"><td><code>533400</code></td><td>Yunnan</td><td>Diqing Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>533401</code></td><td>Yunnan</td><td>Diqing Tibetan Autonomous Prefecture</td><td>Xianggelila</td></tr>
    <tr><td><code>533422</code></td><td>Yunnan</td><td>Diqing Tibetan Autonomous Prefecture</td><td>Deqin County</td></tr>
    <tr><td><code>533423</code></td><td>Yunnan</td><td>Diqing Tibetan Autonomous Prefecture</td><td>Weixi Lisu Autonomous County</td></tr>
  </tbody>
</table>


### Tibet Autonomous Region (540000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>540000</code></td><td>Tibet</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>540100</code></td><td>Tibet</td><td>Lhasa</td><td></td></tr>
    <tr><td><code>540102</code></td><td>Tibet</td><td>Lhasa</td><td>Chengguan District</td></tr>
    <tr><td><code>540103</code></td><td>Tibet</td><td>Lhasa</td><td>Duilongdeqing District</td></tr>
    <tr><td><code>540104</code></td><td>Tibet</td><td>Lhasa</td><td>Dazi District</td></tr>
    <tr><td><code>540121</code></td><td>Tibet</td><td>Lhasa</td><td>Linzhou County</td></tr>
    <tr><td><code>540122</code></td><td>Tibet</td><td>Lhasa</td><td>Dangxiong County</td></tr>
    <tr><td><code>540123</code></td><td>Tibet</td><td>Lhasa</td><td>Nimu County</td></tr>
    <tr><td><code>540124</code></td><td>Tibet</td><td>Lhasa</td><td>Qushui County</td></tr>
    <tr><td><code>540127</code></td><td>Tibet</td><td>Lhasa</td><td>Mozhugongka County</td></tr>
    <tr class="level-city"><td><code>540200</code></td><td>Tibet</td><td>Rikaze</td><td></td></tr>
    <tr><td><code>540202</code></td><td>Tibet</td><td>Rikaze</td><td>Sangzhuzi District</td></tr>
    <tr><td><code>540221</code></td><td>Tibet</td><td>Rikaze</td><td>Nanmulin County</td></tr>
    <tr><td><code>540222</code></td><td>Tibet</td><td>Rikaze</td><td>Jiangzi County</td></tr>
    <tr><td><code>540223</code></td><td>Tibet</td><td>Rikaze</td><td>Dingri County</td></tr>
    <tr><td><code>540224</code></td><td>Tibet</td><td>Rikaze</td><td>Sajia County</td></tr>
    <tr><td><code>540225</code></td><td>Tibet</td><td>Rikaze</td><td>Lazi County</td></tr>
    <tr><td><code>540226</code></td><td>Tibet</td><td>Rikaze</td><td>Angren County</td></tr>
    <tr><td><code>540227</code></td><td>Tibet</td><td>Rikaze</td><td>Xietongmen County</td></tr>
    <tr><td><code>540228</code></td><td>Tibet</td><td>Rikaze</td><td>Bailang County</td></tr>
    <tr><td><code>540229</code></td><td>Tibet</td><td>Rikaze</td><td>Renbu County</td></tr>
    <tr><td><code>540230</code></td><td>Tibet</td><td>Rikaze</td><td>Kangma County</td></tr>
    <tr><td><code>540231</code></td><td>Tibet</td><td>Rikaze</td><td>Dingjie County</td></tr>
    <tr><td><code>540232</code></td><td>Tibet</td><td>Rikaze</td><td>Zhongba County</td></tr>
    <tr><td><code>540233</code></td><td>Tibet</td><td>Rikaze</td><td>Yadong County</td></tr>
    <tr><td><code>540234</code></td><td>Tibet</td><td>Rikaze</td><td>Jilong County</td></tr>
    <tr><td><code>540235</code></td><td>Tibet</td><td>Rikaze</td><td>Nielamu County</td></tr>
    <tr><td><code>540236</code></td><td>Tibet</td><td>Rikaze</td><td>Saga County</td></tr>
    <tr><td><code>540237</code></td><td>Tibet</td><td>Rikaze</td><td>Gangba County</td></tr>
    <tr class="level-city"><td><code>540300</code></td><td>Tibet</td><td>Changdou</td><td></td></tr>
    <tr><td><code>540302</code></td><td>Tibet</td><td>Changdou</td><td>Karuo District</td></tr>
    <tr><td><code>540321</code></td><td>Tibet</td><td>Changdou</td><td>Jiangda County</td></tr>
    <tr><td><code>540322</code></td><td>Tibet</td><td>Changdou</td><td>Gongjue County</td></tr>
    <tr><td><code>540323</code></td><td>Tibet</td><td>Changdou</td><td>Leiwuqi County</td></tr>
    <tr><td><code>540324</code></td><td>Tibet</td><td>Changdou</td><td>Dingqing County</td></tr>
    <tr><td><code>540325</code></td><td>Tibet</td><td>Changdou</td><td>Chaya County</td></tr>
    <tr><td><code>540326</code></td><td>Tibet</td><td>Changdou</td><td>Basu County</td></tr>
    <tr><td><code>540327</code></td><td>Tibet</td><td>Changdou</td><td>Zuogong County</td></tr>
    <tr><td><code>540328</code></td><td>Tibet</td><td>Changdou</td><td>Mangkang County</td></tr>
    <tr><td><code>540329</code></td><td>Tibet</td><td>Changdou</td><td>Luolong County</td></tr>
    <tr><td><code>540330</code></td><td>Tibet</td><td>Changdou</td><td>Bianba County</td></tr>
    <tr class="level-city"><td><code>540400</code></td><td>Tibet</td><td>Linzhi</td><td></td></tr>
    <tr><td><code>540402</code></td><td>Tibet</td><td>Linzhi</td><td>Bayi District</td></tr>
    <tr><td><code>540421</code></td><td>Tibet</td><td>Linzhi</td><td>Gongbujiangda County</td></tr>
    <tr><td><code>540423</code></td><td>Tibet</td><td>Linzhi</td><td>Motuo County</td></tr>
    <tr><td><code>540424</code></td><td>Tibet</td><td>Linzhi</td><td>Bomi County</td></tr>
    <tr><td><code>540425</code></td><td>Tibet</td><td>Linzhi</td><td>Chayu County</td></tr>
    <tr><td><code>540426</code></td><td>Tibet</td><td>Linzhi</td><td>Lang County</td></tr>
    <tr><td><code>540481</code></td><td>Tibet</td><td>Linzhi</td><td>Milin</td></tr>
    <tr class="level-city"><td><code>540500</code></td><td>Tibet</td><td>Shannan</td><td></td></tr>
    <tr><td><code>540502</code></td><td>Tibet</td><td>Shannan</td><td>Naidong District</td></tr>
    <tr><td><code>540521</code></td><td>Tibet</td><td>Shannan</td><td>Zhanang County</td></tr>
    <tr><td><code>540522</code></td><td>Tibet</td><td>Shannan</td><td>Gongga County</td></tr>
    <tr><td><code>540523</code></td><td>Tibet</td><td>Shannan</td><td>Sangri County</td></tr>
    <tr><td><code>540524</code></td><td>Tibet</td><td>Shannan</td><td>Qiongjie County</td></tr>
    <tr><td><code>540525</code></td><td>Tibet</td><td>Shannan</td><td>Qusong County</td></tr>
    <tr><td><code>540526</code></td><td>Tibet</td><td>Shannan</td><td>Cuomei County</td></tr>
    <tr><td><code>540527</code></td><td>Tibet</td><td>Shannan</td><td>Luozha County</td></tr>
    <tr><td><code>540528</code></td><td>Tibet</td><td>Shannan</td><td>Jiacha County</td></tr>
    <tr><td><code>540529</code></td><td>Tibet</td><td>Shannan</td><td>Longzi County</td></tr>
    <tr><td><code>540531</code></td><td>Tibet</td><td>Shannan</td><td>Langqiazi County</td></tr>
    <tr><td><code>540581</code></td><td>Tibet</td><td>Shannan</td><td>Cuona</td></tr>
    <tr class="level-city"><td><code>540600</code></td><td>Tibet</td><td>Naqu</td><td></td></tr>
    <tr><td><code>540602</code></td><td>Tibet</td><td>Naqu</td><td>Seni District</td></tr>
    <tr><td><code>540621</code></td><td>Tibet</td><td>Naqu</td><td>Jiali County</td></tr>
    <tr><td><code>540622</code></td><td>Tibet</td><td>Naqu</td><td>Biru County</td></tr>
    <tr><td><code>540623</code></td><td>Tibet</td><td>Naqu</td><td>Nierong County</td></tr>
    <tr><td><code>540624</code></td><td>Tibet</td><td>Naqu</td><td>Anduo County</td></tr>
    <tr><td><code>540625</code></td><td>Tibet</td><td>Naqu</td><td>Shenzha County</td></tr>
    <tr><td><code>540626</code></td><td>Tibet</td><td>Naqu</td><td>Suo County</td></tr>
    <tr><td><code>540627</code></td><td>Tibet</td><td>Naqu</td><td>Bange County</td></tr>
    <tr><td><code>540628</code></td><td>Tibet</td><td>Naqu</td><td>Baqing County</td></tr>
    <tr><td><code>540629</code></td><td>Tibet</td><td>Naqu</td><td>Nima County</td></tr>
    <tr><td><code>540630</code></td><td>Tibet</td><td>Naqu</td><td>Shuanghu County</td></tr>
    <tr class="level-city"><td><code>542500</code></td><td>Tibet</td><td>Ali Prefecture</td><td></td></tr>
    <tr><td><code>542521</code></td><td>Tibet</td><td>Ali Prefecture</td><td>Pulan County</td></tr>
    <tr><td><code>542522</code></td><td>Tibet</td><td>Ali Prefecture</td><td>Zhada County</td></tr>
    <tr><td><code>542523</code></td><td>Tibet</td><td>Ali Prefecture</td><td>Ga'er County</td></tr>
    <tr><td><code>542524</code></td><td>Tibet</td><td>Ali Prefecture</td><td>Ritu County</td></tr>
    <tr><td><code>542525</code></td><td>Tibet</td><td>Ali Prefecture</td><td>Geji County</td></tr>
    <tr><td><code>542526</code></td><td>Tibet</td><td>Ali Prefecture</td><td>Gaize County</td></tr>
    <tr><td><code>542527</code></td><td>Tibet</td><td>Ali Prefecture</td><td>Cuoqin County</td></tr>
  </tbody>
</table>


### Shaanxi (610000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>610000</code></td><td>Shaanxi</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>610100</code></td><td>Shaanxi</td><td>Xi'an</td><td></td></tr>
    <tr><td><code>610102</code></td><td>Shaanxi</td><td>Xi'an</td><td>Xincheng District</td></tr>
    <tr><td><code>610103</code></td><td>Shaanxi</td><td>Xi'an</td><td>Bei Forestry District</td></tr>
    <tr><td><code>610104</code></td><td>Shaanxi</td><td>Xi'an</td><td>Lianhu District</td></tr>
    <tr><td><code>610111</code></td><td>Shaanxi</td><td>Xi'an</td><td>Baqiao District</td></tr>
    <tr><td><code>610112</code></td><td>Shaanxi</td><td>Xi'an</td><td>Weiyang District</td></tr>
    <tr><td><code>610113</code></td><td>Shaanxi</td><td>Xi'an</td><td>Yanta District</td></tr>
    <tr><td><code>610114</code></td><td>Shaanxi</td><td>Xi'an</td><td>Yanliang District</td></tr>
    <tr><td><code>610115</code></td><td>Shaanxi</td><td>Xi'an</td><td>Lintong District</td></tr>
    <tr><td><code>610116</code></td><td>Shaanxi</td><td>Xi'an</td><td>Chang'an District</td></tr>
    <tr><td><code>610117</code></td><td>Shaanxi</td><td>Xi'an</td><td>Gaoling District</td></tr>
    <tr><td><code>610118</code></td><td>Shaanxi</td><td>Xi'an</td><td>Huyi District</td></tr>
    <tr><td><code>610122</code></td><td>Shaanxi</td><td>Xi'an</td><td>Lantian County</td></tr>
    <tr><td><code>610124</code></td><td>Shaanxi</td><td>Xi'an</td><td>Zhouzhi County</td></tr>
    <tr class="level-city"><td><code>610200</code></td><td>Shaanxi</td><td>Tongchuan</td><td></td></tr>
    <tr><td><code>610202</code></td><td>Shaanxi</td><td>Tongchuan</td><td>Wangyi District</td></tr>
    <tr><td><code>610203</code></td><td>Shaanxi</td><td>Tongchuan</td><td>Yintai District</td></tr>
    <tr><td><code>610204</code></td><td>Shaanxi</td><td>Tongchuan</td><td>Yaozhou District</td></tr>
    <tr><td><code>610222</code></td><td>Shaanxi</td><td>Tongchuan</td><td>Yijun County</td></tr>
    <tr class="level-city"><td><code>610300</code></td><td>Shaanxi</td><td>Baoji</td><td></td></tr>
    <tr><td><code>610302</code></td><td>Shaanxi</td><td>Baoji</td><td>Weibin District</td></tr>
    <tr><td><code>610303</code></td><td>Shaanxi</td><td>Baoji</td><td>Jintai District</td></tr>
    <tr><td><code>610304</code></td><td>Shaanxi</td><td>Baoji</td><td>Chencang District</td></tr>
    <tr><td><code>610305</code></td><td>Shaanxi</td><td>Baoji</td><td>Fengxiang District</td></tr>
    <tr><td><code>610323</code></td><td>Shaanxi</td><td>Baoji</td><td>Qishan County</td></tr>
    <tr><td><code>610324</code></td><td>Shaanxi</td><td>Baoji</td><td>Fufeng County</td></tr>
    <tr><td><code>610326</code></td><td>Shaanxi</td><td>Baoji</td><td>Mei County</td></tr>
    <tr><td><code>610327</code></td><td>Shaanxi</td><td>Baoji</td><td>Long County</td></tr>
    <tr><td><code>610328</code></td><td>Shaanxi</td><td>Baoji</td><td>Qianyang County</td></tr>
    <tr><td><code>610329</code></td><td>Shaanxi</td><td>Baoji</td><td>Linyou County</td></tr>
    <tr><td><code>610330</code></td><td>Shaanxi</td><td>Baoji</td><td>Feng County</td></tr>
    <tr><td><code>610331</code></td><td>Shaanxi</td><td>Baoji</td><td>Taibai County</td></tr>
    <tr class="level-city"><td><code>610400</code></td><td>Shaanxi</td><td>Xianyang</td><td></td></tr>
    <tr><td><code>610402</code></td><td>Shaanxi</td><td>Xianyang</td><td>Qindou District</td></tr>
    <tr><td><code>610403</code></td><td>Shaanxi</td><td>Xianyang</td><td>Yangling District</td></tr>
    <tr><td><code>610404</code></td><td>Shaanxi</td><td>Xianyang</td><td>Weicheng District</td></tr>
    <tr><td><code>610422</code></td><td>Shaanxi</td><td>Xianyang</td><td>Sanyuan County</td></tr>
    <tr><td><code>610423</code></td><td>Shaanxi</td><td>Xianyang</td><td>Jingyang County</td></tr>
    <tr><td><code>610424</code></td><td>Shaanxi</td><td>Xianyang</td><td>Qian County</td></tr>
    <tr><td><code>610425</code></td><td>Shaanxi</td><td>Xianyang</td><td>Liquan County</td></tr>
    <tr><td><code>610426</code></td><td>Shaanxi</td><td>Xianyang</td><td>Yongshou County</td></tr>
    <tr><td><code>610428</code></td><td>Shaanxi</td><td>Xianyang</td><td>Zhangwu County</td></tr>
    <tr><td><code>610429</code></td><td>Shaanxi</td><td>Xianyang</td><td>Xunyi County</td></tr>
    <tr><td><code>610430</code></td><td>Shaanxi</td><td>Xianyang</td><td>Chunhua County</td></tr>
    <tr><td><code>610431</code></td><td>Shaanxi</td><td>Xianyang</td><td>Wugong County</td></tr>
    <tr><td><code>610481</code></td><td>Shaanxi</td><td>Xianyang</td><td>Xingping</td></tr>
    <tr><td><code>610482</code></td><td>Shaanxi</td><td>Xianyang</td><td>Binzhou</td></tr>
    <tr class="level-city"><td><code>610500</code></td><td>Shaanxi</td><td>Weinan</td><td></td></tr>
    <tr><td><code>610502</code></td><td>Shaanxi</td><td>Weinan</td><td>Linwei District</td></tr>
    <tr><td><code>610503</code></td><td>Shaanxi</td><td>Weinan</td><td>Huazhou District</td></tr>
    <tr><td><code>610522</code></td><td>Shaanxi</td><td>Weinan</td><td>Tongguan County</td></tr>
    <tr><td><code>610523</code></td><td>Shaanxi</td><td>Weinan</td><td>Dali County</td></tr>
    <tr><td><code>610524</code></td><td>Shaanxi</td><td>Weinan</td><td>Heyang County</td></tr>
    <tr><td><code>610525</code></td><td>Shaanxi</td><td>Weinan</td><td>Chengcheng County</td></tr>
    <tr><td><code>610526</code></td><td>Shaanxi</td><td>Weinan</td><td>Pucheng County</td></tr>
    <tr><td><code>610527</code></td><td>Shaanxi</td><td>Weinan</td><td>Baishui County</td></tr>
    <tr><td><code>610528</code></td><td>Shaanxi</td><td>Weinan</td><td>Fuping County</td></tr>
    <tr><td><code>610581</code></td><td>Shaanxi</td><td>Weinan</td><td>Hancheng</td></tr>
    <tr><td><code>610582</code></td><td>Shaanxi</td><td>Weinan</td><td>Huayin</td></tr>
    <tr class="level-city"><td><code>610600</code></td><td>Shaanxi</td><td>Yan'an</td><td></td></tr>
    <tr><td><code>610602</code></td><td>Shaanxi</td><td>Yan'an</td><td>Baota District</td></tr>
    <tr><td><code>610603</code></td><td>Shaanxi</td><td>Yan'an</td><td>Ansai District</td></tr>
    <tr><td><code>610621</code></td><td>Shaanxi</td><td>Yan'an</td><td>Yanchang County</td></tr>
    <tr><td><code>610622</code></td><td>Shaanxi</td><td>Yan'an</td><td>Yanchuan County</td></tr>
    <tr><td><code>610625</code></td><td>Shaanxi</td><td>Yan'an</td><td>Zhidan County</td></tr>
    <tr><td><code>610626</code></td><td>Shaanxi</td><td>Yan'an</td><td>Wuqi County</td></tr>
    <tr><td><code>610627</code></td><td>Shaanxi</td><td>Yan'an</td><td>Ganquan County</td></tr>
    <tr><td><code>610628</code></td><td>Shaanxi</td><td>Yan'an</td><td>Fu County</td></tr>
    <tr><td><code>610629</code></td><td>Shaanxi</td><td>Yan'an</td><td>Luochuan County</td></tr>
    <tr><td><code>610630</code></td><td>Shaanxi</td><td>Yan'an</td><td>Yichuan County</td></tr>
    <tr><td><code>610631</code></td><td>Shaanxi</td><td>Yan'an</td><td>Huanglong County</td></tr>
    <tr><td><code>610632</code></td><td>Shaanxi</td><td>Yan'an</td><td>Huangling County</td></tr>
    <tr><td><code>610681</code></td><td>Shaanxi</td><td>Yan'an</td><td>Zizhang</td></tr>
    <tr class="level-city"><td><code>610700</code></td><td>Shaanxi</td><td>Hanzhong</td><td></td></tr>
    <tr><td><code>610702</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Hantai District</td></tr>
    <tr><td><code>610703</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Nanzheng District</td></tr>
    <tr><td><code>610722</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Chenggu County</td></tr>
    <tr><td><code>610723</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Yang County</td></tr>
    <tr><td><code>610724</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Xixiang County</td></tr>
    <tr><td><code>610725</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Mian County</td></tr>
    <tr><td><code>610726</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Ningqiang County</td></tr>
    <tr><td><code>610727</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Lveyang County</td></tr>
    <tr><td><code>610728</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Zhenba County</td></tr>
    <tr><td><code>610729</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Liuba County</td></tr>
    <tr><td><code>610730</code></td><td>Shaanxi</td><td>Hanzhong</td><td>Fuping County</td></tr>
    <tr class="level-city"><td><code>610800</code></td><td>Shaanxi</td><td>Yulin</td><td></td></tr>
    <tr><td><code>610802</code></td><td>Shaanxi</td><td>Yulin</td><td>Yuyang District</td></tr>
    <tr><td><code>610803</code></td><td>Shaanxi</td><td>Yulin</td><td>Hengshan District</td></tr>
    <tr><td><code>610822</code></td><td>Shaanxi</td><td>Yulin</td><td>Fugu County</td></tr>
    <tr><td><code>610824</code></td><td>Shaanxi</td><td>Yulin</td><td>Jingbian County</td></tr>
    <tr><td><code>610825</code></td><td>Shaanxi</td><td>Yulin</td><td>Dingbian County</td></tr>
    <tr><td><code>610826</code></td><td>Shaanxi</td><td>Yulin</td><td>Suide County</td></tr>
    <tr><td><code>610827</code></td><td>Shaanxi</td><td>Yulin</td><td>Mizhi County</td></tr>
    <tr><td><code>610828</code></td><td>Shaanxi</td><td>Yulin</td><td>Jia County</td></tr>
    <tr><td><code>610829</code></td><td>Shaanxi</td><td>Yulin</td><td>Wubu County</td></tr>
    <tr><td><code>610830</code></td><td>Shaanxi</td><td>Yulin</td><td>Qingjian County</td></tr>
    <tr><td><code>610831</code></td><td>Shaanxi</td><td>Yulin</td><td>Zizhou County</td></tr>
    <tr><td><code>610881</code></td><td>Shaanxi</td><td>Yulin</td><td>Shenmu</td></tr>
    <tr class="level-city"><td><code>610900</code></td><td>Shaanxi</td><td>Ankang</td><td></td></tr>
    <tr><td><code>610902</code></td><td>Shaanxi</td><td>Ankang</td><td>Hanbin District</td></tr>
    <tr><td><code>610921</code></td><td>Shaanxi</td><td>Ankang</td><td>Hanyin County</td></tr>
    <tr><td><code>610922</code></td><td>Shaanxi</td><td>Ankang</td><td>Shiquan County</td></tr>
    <tr><td><code>610923</code></td><td>Shaanxi</td><td>Ankang</td><td>Ningshan County</td></tr>
    <tr><td><code>610924</code></td><td>Shaanxi</td><td>Ankang</td><td>Ziyang County</td></tr>
    <tr><td><code>610925</code></td><td>Shaanxi</td><td>Ankang</td><td>Langao County</td></tr>
    <tr><td><code>610926</code></td><td>Shaanxi</td><td>Ankang</td><td>Pingli County</td></tr>
    <tr><td><code>610927</code></td><td>Shaanxi</td><td>Ankang</td><td>Zhenping County</td></tr>
    <tr><td><code>610929</code></td><td>Shaanxi</td><td>Ankang</td><td>Baihe County</td></tr>
    <tr><td><code>610981</code></td><td>Shaanxi</td><td>Ankang</td><td>Xunyang</td></tr>
    <tr class="level-city"><td><code>611000</code></td><td>Shaanxi</td><td>Shangluo</td><td></td></tr>
    <tr><td><code>611002</code></td><td>Shaanxi</td><td>Shangluo</td><td>Shangzhou District</td></tr>
    <tr><td><code>611021</code></td><td>Shaanxi</td><td>Shangluo</td><td>Luonan County</td></tr>
    <tr><td><code>611022</code></td><td>Shaanxi</td><td>Shangluo</td><td>Danfeng County</td></tr>
    <tr><td><code>611023</code></td><td>Shaanxi</td><td>Shangluo</td><td>Shangnan County</td></tr>
    <tr><td><code>611024</code></td><td>Shaanxi</td><td>Shangluo</td><td>Shanyang County</td></tr>
    <tr><td><code>611025</code></td><td>Shaanxi</td><td>Shangluo</td><td>Zhen'an County</td></tr>
    <tr><td><code>611026</code></td><td>Shaanxi</td><td>Shangluo</td><td>Zhashui County</td></tr>
  </tbody>
</table>


### Gansu (620000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>620000</code></td><td>Gansu</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>620100</code></td><td>Gansu</td><td>Lanzhou</td><td></td></tr>
    <tr><td><code>620102</code></td><td>Gansu</td><td>Lanzhou</td><td>Chengguan District</td></tr>
    <tr><td><code>620103</code></td><td>Gansu</td><td>Lanzhou</td><td>Qilihe District</td></tr>
    <tr><td><code>620104</code></td><td>Gansu</td><td>Lanzhou</td><td>Xigu District</td></tr>
    <tr><td><code>620105</code></td><td>Gansu</td><td>Lanzhou</td><td>Anning District</td></tr>
    <tr><td><code>620111</code></td><td>Gansu</td><td>Lanzhou</td><td>Honggu District</td></tr>
    <tr><td><code>620121</code></td><td>Gansu</td><td>Lanzhou</td><td>Yongdeng County</td></tr>
    <tr><td><code>620122</code></td><td>Gansu</td><td>Lanzhou</td><td>Gaolan County</td></tr>
    <tr><td><code>620123</code></td><td>Gansu</td><td>Lanzhou</td><td>Yuzhong County</td></tr>
    <tr class="level-city"><td><code>620200</code></td><td>Gansu</td><td>Jiayuguan</td><td></td></tr>
    <tr class="level-city"><td><code>620300</code></td><td>Gansu</td><td>Jinchang</td><td></td></tr>
    <tr><td><code>620302</code></td><td>Gansu</td><td>Jinchang</td><td>Jinchuan District</td></tr>
    <tr><td><code>620321</code></td><td>Gansu</td><td>Jinchang</td><td>Yongchang County</td></tr>
    <tr class="level-city"><td><code>620400</code></td><td>Gansu</td><td>Baiyin</td><td></td></tr>
    <tr><td><code>620402</code></td><td>Gansu</td><td>Baiyin</td><td>Baiyin District</td></tr>
    <tr><td><code>620403</code></td><td>Gansu</td><td>Baiyin</td><td>Pingchuan District</td></tr>
    <tr><td><code>620421</code></td><td>Gansu</td><td>Baiyin</td><td>Jingyuan County</td></tr>
    <tr><td><code>620422</code></td><td>Gansu</td><td>Baiyin</td><td>Huining County</td></tr>
    <tr><td><code>620423</code></td><td>Gansu</td><td>Baiyin</td><td>Jingtai County</td></tr>
    <tr class="level-city"><td><code>620500</code></td><td>Gansu</td><td>Tianshui</td><td></td></tr>
    <tr><td><code>620502</code></td><td>Gansu</td><td>Tianshui</td><td>Qinzhou District</td></tr>
    <tr><td><code>620503</code></td><td>Gansu</td><td>Tianshui</td><td>Maiji District</td></tr>
    <tr><td><code>620521</code></td><td>Gansu</td><td>Tianshui</td><td>Qingshui County</td></tr>
    <tr><td><code>620522</code></td><td>Gansu</td><td>Tianshui</td><td>Qin'an County</td></tr>
    <tr><td><code>620523</code></td><td>Gansu</td><td>Tianshui</td><td>Gangu County</td></tr>
    <tr><td><code>620524</code></td><td>Gansu</td><td>Tianshui</td><td>Wushan County</td></tr>
    <tr><td><code>620525</code></td><td>Gansu</td><td>Tianshui</td><td>Zhangjiachuan Hui Autonomous County</td></tr>
    <tr class="level-city"><td><code>620600</code></td><td>Gansu</td><td>Wuwei</td><td></td></tr>
    <tr><td><code>620602</code></td><td>Gansu</td><td>Wuwei</td><td>Liangzhou District</td></tr>
    <tr><td><code>620621</code></td><td>Gansu</td><td>Wuwei</td><td>Minqin County</td></tr>
    <tr><td><code>620622</code></td><td>Gansu</td><td>Wuwei</td><td>Gulang County</td></tr>
    <tr><td><code>620623</code></td><td>Gansu</td><td>Wuwei</td><td>Tianzhu Tibetan Autonomous County</td></tr>
    <tr class="level-city"><td><code>620700</code></td><td>Gansu</td><td>Zhangye</td><td></td></tr>
    <tr><td><code>620702</code></td><td>Gansu</td><td>Zhangye</td><td>Ganzhou District</td></tr>
    <tr><td><code>620721</code></td><td>Gansu</td><td>Zhangye</td><td>Sunan Yugur Autonomous County</td></tr>
    <tr><td><code>620722</code></td><td>Gansu</td><td>Zhangye</td><td>Minyue County</td></tr>
    <tr><td><code>620723</code></td><td>Gansu</td><td>Zhangye</td><td>Linze County</td></tr>
    <tr><td><code>620724</code></td><td>Gansu</td><td>Zhangye</td><td>Gaotai County</td></tr>
    <tr><td><code>620725</code></td><td>Gansu</td><td>Zhangye</td><td>Shandan County</td></tr>
    <tr class="level-city"><td><code>620800</code></td><td>Gansu</td><td>Pingliang</td><td></td></tr>
    <tr><td><code>620802</code></td><td>Gansu</td><td>Pingliang</td><td>Kongdong District</td></tr>
    <tr><td><code>620821</code></td><td>Gansu</td><td>Pingliang</td><td>Jingchuan County</td></tr>
    <tr><td><code>620822</code></td><td>Gansu</td><td>Pingliang</td><td>Lingtai County</td></tr>
    <tr><td><code>620823</code></td><td>Gansu</td><td>Pingliang</td><td>Chongxin County</td></tr>
    <tr><td><code>620825</code></td><td>Gansu</td><td>Pingliang</td><td>Zhuanglang County</td></tr>
    <tr><td><code>620826</code></td><td>Gansu</td><td>Pingliang</td><td>Jingning County</td></tr>
    <tr><td><code>620881</code></td><td>Gansu</td><td>Pingliang</td><td>Huating</td></tr>
    <tr class="level-city"><td><code>620900</code></td><td>Gansu</td><td>Jiuquan</td><td></td></tr>
    <tr><td><code>620902</code></td><td>Gansu</td><td>Jiuquan</td><td>Suzhou District</td></tr>
    <tr><td><code>620921</code></td><td>Gansu</td><td>Jiuquan</td><td>Jinta County</td></tr>
    <tr><td><code>620922</code></td><td>Gansu</td><td>Jiuquan</td><td>Guazhou County</td></tr>
    <tr><td><code>620923</code></td><td>Gansu</td><td>Jiuquan</td><td>Subei Mongol Autonomous County</td></tr>
    <tr><td><code>620924</code></td><td>Gansu</td><td>Jiuquan</td><td>Akesai Kazakh Autonomous County</td></tr>
    <tr><td><code>620981</code></td><td>Gansu</td><td>Jiuquan</td><td>Yumen</td></tr>
    <tr><td><code>620982</code></td><td>Gansu</td><td>Jiuquan</td><td>Dunhuang</td></tr>
    <tr class="level-city"><td><code>621000</code></td><td>Gansu</td><td>Qingyang</td><td></td></tr>
    <tr><td><code>621002</code></td><td>Gansu</td><td>Qingyang</td><td>Xifeng District</td></tr>
    <tr><td><code>621021</code></td><td>Gansu</td><td>Qingyang</td><td>Qingcheng County</td></tr>
    <tr><td><code>621022</code></td><td>Gansu</td><td>Qingyang</td><td>Huan County</td></tr>
    <tr><td><code>621023</code></td><td>Gansu</td><td>Qingyang</td><td>Huachi County</td></tr>
    <tr><td><code>621024</code></td><td>Gansu</td><td>Qingyang</td><td>Heshui County</td></tr>
    <tr><td><code>621025</code></td><td>Gansu</td><td>Qingyang</td><td>Zhengning County</td></tr>
    <tr><td><code>621026</code></td><td>Gansu</td><td>Qingyang</td><td>Ning County</td></tr>
    <tr><td><code>621027</code></td><td>Gansu</td><td>Qingyang</td><td>Zhenyuan County</td></tr>
    <tr class="level-city"><td><code>621100</code></td><td>Gansu</td><td>Dingxi</td><td></td></tr>
    <tr><td><code>621102</code></td><td>Gansu</td><td>Dingxi</td><td>Anding District</td></tr>
    <tr><td><code>621121</code></td><td>Gansu</td><td>Dingxi</td><td>Tongwei County</td></tr>
    <tr><td><code>621122</code></td><td>Gansu</td><td>Dingxi</td><td>Longxi County</td></tr>
    <tr><td><code>621123</code></td><td>Gansu</td><td>Dingxi</td><td>Weiyuan County</td></tr>
    <tr><td><code>621124</code></td><td>Gansu</td><td>Dingxi</td><td>Lintao County</td></tr>
    <tr><td><code>621125</code></td><td>Gansu</td><td>Dingxi</td><td>Zhang County</td></tr>
    <tr><td><code>621126</code></td><td>Gansu</td><td>Dingxi</td><td>Min County</td></tr>
    <tr class="level-city"><td><code>621200</code></td><td>Gansu</td><td>Longnan</td><td></td></tr>
    <tr><td><code>621202</code></td><td>Gansu</td><td>Longnan</td><td>Wudou District</td></tr>
    <tr><td><code>621221</code></td><td>Gansu</td><td>Longnan</td><td>Cheng County</td></tr>
    <tr><td><code>621222</code></td><td>Gansu</td><td>Longnan</td><td>Wen County</td></tr>
    <tr><td><code>621223</code></td><td>Gansu</td><td>Longnan</td><td>Dangchang County</td></tr>
    <tr><td><code>621224</code></td><td>Gansu</td><td>Longnan</td><td>Kang County</td></tr>
    <tr><td><code>621225</code></td><td>Gansu</td><td>Longnan</td><td>Xihe County</td></tr>
    <tr><td><code>621226</code></td><td>Gansu</td><td>Longnan</td><td>Li County</td></tr>
    <tr><td><code>621227</code></td><td>Gansu</td><td>Longnan</td><td>Hui County</td></tr>
    <tr><td><code>621228</code></td><td>Gansu</td><td>Longnan</td><td>Liangdang County</td></tr>
    <tr class="level-city"><td><code>622900</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>622901</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td>Linxia</td></tr>
    <tr><td><code>622921</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td>Linxia County</td></tr>
    <tr><td><code>622922</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td>Kangle County</td></tr>
    <tr><td><code>622923</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td>Yongjing County</td></tr>
    <tr><td><code>622924</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td>Guanghe County</td></tr>
    <tr><td><code>622925</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td>Hezheng County</td></tr>
    <tr><td><code>622926</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td>Dongxiang Autonomous County</td></tr>
    <tr><td><code>622927</code></td><td>Gansu</td><td>Linxia Hui Autonomous Prefecture</td><td>Jishishan Bonan Dongxiang Salar Autonomous County</td></tr>
    <tr class="level-city"><td><code>623000</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>623001</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td>Hezuo</td></tr>
    <tr><td><code>623021</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td>Lintan County</td></tr>
    <tr><td><code>623022</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td>Zhuoni County</td></tr>
    <tr><td><code>623023</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td>Zhouqu County</td></tr>
    <tr><td><code>623024</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td>Diebu County</td></tr>
    <tr><td><code>623025</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td>Maqu County</td></tr>
    <tr><td><code>623026</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td>Luqu County</td></tr>
    <tr><td><code>623027</code></td><td>Gansu</td><td>Gannan Tibetan Autonomous Prefecture</td><td>Xiahe County</td></tr>
  </tbody>
</table>


### Qinghai (630000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>630000</code></td><td>Qinghai</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>630100</code></td><td>Qinghai</td><td>Xining</td><td></td></tr>
    <tr><td><code>630102</code></td><td>Qinghai</td><td>Xining</td><td>Chengdong District</td></tr>
    <tr><td><code>630103</code></td><td>Qinghai</td><td>Xining</td><td>Chengzhong District</td></tr>
    <tr><td><code>630104</code></td><td>Qinghai</td><td>Xining</td><td>Chengxi District</td></tr>
    <tr><td><code>630105</code></td><td>Qinghai</td><td>Xining</td><td>Chengbei District</td></tr>
    <tr><td><code>630106</code></td><td>Qinghai</td><td>Xining</td><td>Huangzhong District</td></tr>
    <tr><td><code>630121</code></td><td>Qinghai</td><td>Xining</td><td>Datong Hui Tu Autonomous County</td></tr>
    <tr><td><code>630123</code></td><td>Qinghai</td><td>Xining</td><td>Huangyuan County</td></tr>
    <tr class="level-city"><td><code>630200</code></td><td>Qinghai</td><td>Haidong</td><td></td></tr>
    <tr><td><code>630202</code></td><td>Qinghai</td><td>Haidong</td><td>Ledu District</td></tr>
    <tr><td><code>630203</code></td><td>Qinghai</td><td>Haidong</td><td>Ping'an District</td></tr>
    <tr><td><code>630222</code></td><td>Qinghai</td><td>Haidong</td><td>Minhe Hui Tu Autonomous County</td></tr>
    <tr><td><code>630223</code></td><td>Qinghai</td><td>Haidong</td><td>Huzhu Tu Autonomous County</td></tr>
    <tr><td><code>630224</code></td><td>Qinghai</td><td>Haidong</td><td>Hualong Hui Autonomous County</td></tr>
    <tr><td><code>630225</code></td><td>Qinghai</td><td>Haidong</td><td>Xunhua Salar Autonomous County</td></tr>
    <tr class="level-city"><td><code>632200</code></td><td>Qinghai</td><td>Haibei Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>632221</code></td><td>Qinghai</td><td>Haibei Tibetan Autonomous Prefecture</td><td>Menyuan Hui Autonomous County</td></tr>
    <tr><td><code>632222</code></td><td>Qinghai</td><td>Haibei Tibetan Autonomous Prefecture</td><td>Qilian County</td></tr>
    <tr><td><code>632223</code></td><td>Qinghai</td><td>Haibei Tibetan Autonomous Prefecture</td><td>Haiyan County</td></tr>
    <tr><td><code>632224</code></td><td>Qinghai</td><td>Haibei Tibetan Autonomous Prefecture</td><td>Gangcha County</td></tr>
    <tr class="level-city"><td><code>632300</code></td><td>Qinghai</td><td>Huangnan Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>632301</code></td><td>Qinghai</td><td>Huangnan Tibetan Autonomous Prefecture</td><td>Tongren</td></tr>
    <tr><td><code>632322</code></td><td>Qinghai</td><td>Huangnan Tibetan Autonomous Prefecture</td><td>Jianzha County</td></tr>
    <tr><td><code>632323</code></td><td>Qinghai</td><td>Huangnan Tibetan Autonomous Prefecture</td><td>Zeku County</td></tr>
    <tr><td><code>632324</code></td><td>Qinghai</td><td>Huangnan Tibetan Autonomous Prefecture</td><td>Henan Mongol Autonomous County</td></tr>
    <tr class="level-city"><td><code>632500</code></td><td>Qinghai</td><td>Hainan Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>632521</code></td><td>Qinghai</td><td>Hainan Tibetan Autonomous Prefecture</td><td>Gonghe County</td></tr>
    <tr><td><code>632522</code></td><td>Qinghai</td><td>Hainan Tibetan Autonomous Prefecture</td><td>Tongde County</td></tr>
    <tr><td><code>632523</code></td><td>Qinghai</td><td>Hainan Tibetan Autonomous Prefecture</td><td>Guide County</td></tr>
    <tr><td><code>632524</code></td><td>Qinghai</td><td>Hainan Tibetan Autonomous Prefecture</td><td>Xinghai County</td></tr>
    <tr><td><code>632525</code></td><td>Qinghai</td><td>Hainan Tibetan Autonomous Prefecture</td><td>Guinan County</td></tr>
    <tr class="level-city"><td><code>632600</code></td><td>Qinghai</td><td>Guoluo Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>632621</code></td><td>Qinghai</td><td>Guoluo Tibetan Autonomous Prefecture</td><td>Maqin County</td></tr>
    <tr><td><code>632622</code></td><td>Qinghai</td><td>Guoluo Tibetan Autonomous Prefecture</td><td>Banma County</td></tr>
    <tr><td><code>632623</code></td><td>Qinghai</td><td>Guoluo Tibetan Autonomous Prefecture</td><td>Gande County</td></tr>
    <tr><td><code>632624</code></td><td>Qinghai</td><td>Guoluo Tibetan Autonomous Prefecture</td><td>Dari County</td></tr>
    <tr><td><code>632625</code></td><td>Qinghai</td><td>Guoluo Tibetan Autonomous Prefecture</td><td>Jiuzhi County</td></tr>
    <tr><td><code>632626</code></td><td>Qinghai</td><td>Guoluo Tibetan Autonomous Prefecture</td><td>Maduo County</td></tr>
    <tr class="level-city"><td><code>632700</code></td><td>Qinghai</td><td>Yushu Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>632701</code></td><td>Qinghai</td><td>Yushu Tibetan Autonomous Prefecture</td><td>Yushu</td></tr>
    <tr><td><code>632722</code></td><td>Qinghai</td><td>Yushu Tibetan Autonomous Prefecture</td><td>Zaduo County</td></tr>
    <tr><td><code>632723</code></td><td>Qinghai</td><td>Yushu Tibetan Autonomous Prefecture</td><td>Chengduo County</td></tr>
    <tr><td><code>632724</code></td><td>Qinghai</td><td>Yushu Tibetan Autonomous Prefecture</td><td>Zhiduo County</td></tr>
    <tr><td><code>632725</code></td><td>Qinghai</td><td>Yushu Tibetan Autonomous Prefecture</td><td>Nangqian County</td></tr>
    <tr><td><code>632726</code></td><td>Qinghai</td><td>Yushu Tibetan Autonomous Prefecture</td><td>Qumalai County</td></tr>
    <tr class="level-city"><td><code>632800</code></td><td>Qinghai</td><td>Haixi Mongol Tibetan Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>632801</code></td><td>Qinghai</td><td>Haixi Mongol Tibetan Autonomous Prefecture</td><td>Ge'ermu</td></tr>
    <tr><td><code>632802</code></td><td>Qinghai</td><td>Haixi Mongol Tibetan Autonomous Prefecture</td><td>Delingha</td></tr>
    <tr><td><code>632803</code></td><td>Qinghai</td><td>Haixi Mongol Tibetan Autonomous Prefecture</td><td>Mangya</td></tr>
    <tr><td><code>632821</code></td><td>Qinghai</td><td>Haixi Mongol Tibetan Autonomous Prefecture</td><td>Wulan County</td></tr>
    <tr><td><code>632822</code></td><td>Qinghai</td><td>Haixi Mongol Tibetan Autonomous Prefecture</td><td>Doulan County</td></tr>
    <tr><td><code>632823</code></td><td>Qinghai</td><td>Haixi Mongol Tibetan Autonomous Prefecture</td><td>Tianjun County</td></tr>
  </tbody>
</table>


### Ningxia Hui Autonomous Region (640000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>640000</code></td><td>Ningxia</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>640100</code></td><td>Ningxia</td><td>Yinchuan</td><td></td></tr>
    <tr><td><code>640104</code></td><td>Ningxia</td><td>Yinchuan</td><td>Xingqing District</td></tr>
    <tr><td><code>640105</code></td><td>Ningxia</td><td>Yinchuan</td><td>Xixia District</td></tr>
    <tr><td><code>640106</code></td><td>Ningxia</td><td>Yinchuan</td><td>Jinfeng District</td></tr>
    <tr><td><code>640121</code></td><td>Ningxia</td><td>Yinchuan</td><td>Yongning County</td></tr>
    <tr><td><code>640122</code></td><td>Ningxia</td><td>Yinchuan</td><td>Helan County</td></tr>
    <tr><td><code>640181</code></td><td>Ningxia</td><td>Yinchuan</td><td>Lingwu</td></tr>
    <tr class="level-city"><td><code>640200</code></td><td>Ningxia</td><td>Shizuishan</td><td></td></tr>
    <tr><td><code>640202</code></td><td>Ningxia</td><td>Shizuishan</td><td>Dawukou District</td></tr>
    <tr><td><code>640205</code></td><td>Ningxia</td><td>Shizuishan</td><td>Huinong District</td></tr>
    <tr><td><code>640221</code></td><td>Ningxia</td><td>Shizuishan</td><td>Pingluo County</td></tr>
    <tr class="level-city"><td><code>640300</code></td><td>Ningxia</td><td>Wuzhong</td><td></td></tr>
    <tr><td><code>640302</code></td><td>Ningxia</td><td>Wuzhong</td><td>Litong District</td></tr>
    <tr><td><code>640303</code></td><td>Ningxia</td><td>Wuzhong</td><td>Hongsibao District</td></tr>
    <tr><td><code>640323</code></td><td>Ningxia</td><td>Wuzhong</td><td>Yanchi County</td></tr>
    <tr><td><code>640324</code></td><td>Ningxia</td><td>Wuzhong</td><td>Tongxin County</td></tr>
    <tr><td><code>640381</code></td><td>Ningxia</td><td>Wuzhong</td><td>Qingtongxia</td></tr>
    <tr class="level-city"><td><code>640400</code></td><td>Ningxia</td><td>Guyuan</td><td></td></tr>
    <tr><td><code>640402</code></td><td>Ningxia</td><td>Guyuan</td><td>Yuanzhou District</td></tr>
    <tr><td><code>640422</code></td><td>Ningxia</td><td>Guyuan</td><td>Xiji County</td></tr>
    <tr><td><code>640423</code></td><td>Ningxia</td><td>Guyuan</td><td>Longde County</td></tr>
    <tr><td><code>640424</code></td><td>Ningxia</td><td>Guyuan</td><td>Jingyuan County</td></tr>
    <tr><td><code>640425</code></td><td>Ningxia</td><td>Guyuan</td><td>Pengyang County</td></tr>
    <tr class="level-city"><td><code>640500</code></td><td>Ningxia</td><td>Zhongwei</td><td></td></tr>
    <tr><td><code>640502</code></td><td>Ningxia</td><td>Zhongwei</td><td>Shapotou District</td></tr>
    <tr><td><code>640521</code></td><td>Ningxia</td><td>Zhongwei</td><td>Zhongning County</td></tr>
    <tr><td><code>640522</code></td><td>Ningxia</td><td>Zhongwei</td><td>Haiyuan County</td></tr>
  </tbody>
</table>


### Xinjiang Uyghur Autonomous Region (650000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>650000</code></td><td>Xinjiang</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>650100</code></td><td>Xinjiang</td><td>Urumqi</td><td></td></tr>
    <tr><td><code>650102</code></td><td>Xinjiang</td><td>Urumqi</td><td>Tianshan District</td></tr>
    <tr><td><code>650103</code></td><td>Xinjiang</td><td>Urumqi</td><td>Shayibake District</td></tr>
    <tr><td><code>650104</code></td><td>Xinjiang</td><td>Urumqi</td><td>Xinshi District</td></tr>
    <tr><td><code>650105</code></td><td>Xinjiang</td><td>Urumqi</td><td>Shuimogou District</td></tr>
    <tr><td><code>650106</code></td><td>Xinjiang</td><td>Urumqi</td><td>Toutunhe District</td></tr>
    <tr><td><code>650107</code></td><td>Xinjiang</td><td>Urumqi</td><td>Dabancheng District</td></tr>
    <tr><td><code>650109</code></td><td>Xinjiang</td><td>Urumqi</td><td>Midong District</td></tr>
    <tr><td><code>650121</code></td><td>Xinjiang</td><td>Urumqi</td><td>Wulumuqi County</td></tr>
    <tr class="level-city"><td><code>650200</code></td><td>Xinjiang</td><td>Karamay</td><td></td></tr>
    <tr><td><code>650202</code></td><td>Xinjiang</td><td>Karamay</td><td>Dushanzi District</td></tr>
    <tr><td><code>650203</code></td><td>Xinjiang</td><td>Karamay</td><td>Kelamayi District</td></tr>
    <tr><td><code>650204</code></td><td>Xinjiang</td><td>Karamay</td><td>Baijiantan District</td></tr>
    <tr><td><code>650205</code></td><td>Xinjiang</td><td>Karamay</td><td>Wu'erhe District</td></tr>
    <tr class="level-city"><td><code>650400</code></td><td>Xinjiang</td><td>Turpan</td><td></td></tr>
    <tr><td><code>650402</code></td><td>Xinjiang</td><td>Turpan</td><td>Gaochang District</td></tr>
    <tr><td><code>650421</code></td><td>Xinjiang</td><td>Turpan</td><td>Shanshan County</td></tr>
    <tr><td><code>650422</code></td><td>Xinjiang</td><td>Turpan</td><td>Tuokexun County</td></tr>
    <tr class="level-city"><td><code>650500</code></td><td>Xinjiang</td><td>Hami</td><td></td></tr>
    <tr><td><code>650502</code></td><td>Xinjiang</td><td>Hami</td><td>Yizhou District</td></tr>
    <tr><td><code>650521</code></td><td>Xinjiang</td><td>Hami</td><td>Balikun Kazakh Autonomous County</td></tr>
    <tr><td><code>650522</code></td><td>Xinjiang</td><td>Hami</td><td>Yiwu County</td></tr>
    <tr class="level-city"><td><code>652300</code></td><td>Xinjiang</td><td>Changji Hui Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>652301</code></td><td>Xinjiang</td><td>Changji Hui Autonomous Prefecture</td><td>Changji</td></tr>
    <tr><td><code>652302</code></td><td>Xinjiang</td><td>Changji Hui Autonomous Prefecture</td><td>Fukang</td></tr>
    <tr><td><code>652323</code></td><td>Xinjiang</td><td>Changji Hui Autonomous Prefecture</td><td>Hutubi County</td></tr>
    <tr><td><code>652324</code></td><td>Xinjiang</td><td>Changji Hui Autonomous Prefecture</td><td>Manasi County</td></tr>
    <tr><td><code>652325</code></td><td>Xinjiang</td><td>Changji Hui Autonomous Prefecture</td><td>Qitai County</td></tr>
    <tr><td><code>652327</code></td><td>Xinjiang</td><td>Changji Hui Autonomous Prefecture</td><td>Jimusa'er County</td></tr>
    <tr><td><code>652328</code></td><td>Xinjiang</td><td>Changji Hui Autonomous Prefecture</td><td>Mulei Kazakh Autonomous County</td></tr>
    <tr class="level-city"><td><code>652700</code></td><td>Xinjiang</td><td>Bortala Mongol Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>652701</code></td><td>Xinjiang</td><td>Bortala Mongol Autonomous Prefecture</td><td>Bole</td></tr>
    <tr><td><code>652702</code></td><td>Xinjiang</td><td>Bortala Mongol Autonomous Prefecture</td><td>Alashankou</td></tr>
    <tr><td><code>652722</code></td><td>Xinjiang</td><td>Bortala Mongol Autonomous Prefecture</td><td>Jinghe County</td></tr>
    <tr><td><code>652723</code></td><td>Xinjiang</td><td>Bortala Mongol Autonomous Prefecture</td><td>Wenquan County</td></tr>
    <tr class="level-city"><td><code>652800</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>652801</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Korla</td></tr>
    <tr><td><code>652822</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Luntai County</td></tr>
    <tr><td><code>652823</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Yuli County</td></tr>
    <tr><td><code>652824</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Ruoqiang County</td></tr>
    <tr><td><code>652825</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Qiemo County</td></tr>
    <tr><td><code>652826</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Yanqi Hui Autonomous County</td></tr>
    <tr><td><code>652827</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Hejing County</td></tr>
    <tr><td><code>652828</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Heshuo County</td></tr>
    <tr><td><code>652829</code></td><td>Xinjiang</td><td>Bayingolin Mongol Autonomous Prefecture</td><td>Bohu County</td></tr>
    <tr class="level-city"><td><code>652900</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td></td></tr>
    <tr><td><code>652901</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Aksu</td></tr>
    <tr><td><code>652902</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Kuqa</td></tr>
    <tr><td><code>652922</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Wensu County</td></tr>
    <tr><td><code>652924</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Shaya County</td></tr>
    <tr><td><code>652925</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Xinhe County</td></tr>
    <tr><td><code>652926</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Baicheng County</td></tr>
    <tr><td><code>652927</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Wushen County</td></tr>
    <tr><td><code>652928</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Awati County</td></tr>
    <tr><td><code>652929</code></td><td>Xinjiang</td><td>Akesu Prefecture</td><td>Keping County</td></tr>
    <tr class="level-city"><td><code>653000</code></td><td>Xinjiang</td><td>Kizilsu Kirgiz Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>653001</code></td><td>Xinjiang</td><td>Kizilsu Kirgiz Autonomous Prefecture</td><td>Artux</td></tr>
    <tr><td><code>653022</code></td><td>Xinjiang</td><td>Kizilsu Kirgiz Autonomous Prefecture</td><td>Aketao County</td></tr>
    <tr><td><code>653023</code></td><td>Xinjiang</td><td>Kizilsu Kirgiz Autonomous Prefecture</td><td>Aheqi County</td></tr>
    <tr><td><code>653024</code></td><td>Xinjiang</td><td>Kizilsu Kirgiz Autonomous Prefecture</td><td>Wuqia County</td></tr>
    <tr class="level-city"><td><code>653100</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td></td></tr>
    <tr><td><code>653101</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Kashgar</td></tr>
    <tr><td><code>653121</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Shufu County</td></tr>
    <tr><td><code>653122</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Shule County</td></tr>
    <tr><td><code>653123</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Yingjisha County</td></tr>
    <tr><td><code>653124</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Zepu County</td></tr>
    <tr><td><code>653125</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Shache County</td></tr>
    <tr><td><code>653126</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Yecheng County</td></tr>
    <tr><td><code>653127</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Maigaiti County</td></tr>
    <tr><td><code>653128</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Yuepuhu County</td></tr>
    <tr><td><code>653129</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Gashi County</td></tr>
    <tr><td><code>653130</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Bachu County</td></tr>
    <tr><td><code>653131</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Tashenku'ergan Tajik Autonomous County</td></tr>
    <tr><td><code>653132</code></td><td>Xinjiang</td><td>Kashi Prefecture</td><td>Cenling County</td></tr>
    <tr class="level-city"><td><code>653200</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td></td></tr>
    <tr><td><code>653201</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Hotan</td></tr>
    <tr><td><code>653221</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Hetian County</td></tr>
    <tr><td><code>653222</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Moyu County</td></tr>
    <tr><td><code>653223</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Pishan County</td></tr>
    <tr><td><code>653224</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Luopu County</td></tr>
    <tr><td><code>653225</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Celei County</td></tr>
    <tr><td><code>653226</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Yutian County</td></tr>
    <tr><td><code>653227</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Minfeng County</td></tr>
    <tr><td><code>653228</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>Hekang County</td></tr>
    <tr><td><code>653229</code></td><td>Xinjiang</td><td>Hetian Prefecture</td><td>He'an County</td></tr>
    <tr class="level-city"><td><code>654000</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td></td></tr>
    <tr><td><code>654002</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Yining</td></tr>
    <tr><td><code>654003</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Kuitun</td></tr>
    <tr><td><code>654004</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Khorgas</td></tr>
    <tr><td><code>654021</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Yining County</td></tr>
    <tr><td><code>654022</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Chabucha'er Xibe Autonomous County</td></tr>
    <tr><td><code>654023</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Huocheng County</td></tr>
    <tr><td><code>654024</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Gongliu County</td></tr>
    <tr><td><code>654025</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Xinyuan County</td></tr>
    <tr><td><code>654026</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Zhaosu County</td></tr>
    <tr><td><code>654027</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Tekesi County</td></tr>
    <tr><td><code>654028</code></td><td>Xinjiang</td><td>Ili Kazakh Autonomous Prefecture</td><td>Nileike County</td></tr>
    <tr class="level-city"><td><code>654200</code></td><td>Xinjiang</td><td>Tacheng Prefecture</td><td></td></tr>
    <tr><td><code>654201</code></td><td>Xinjiang</td><td>Tacheng Prefecture</td><td>Tacheng</td></tr>
    <tr><td><code>654202</code></td><td>Xinjiang</td><td>Tacheng Prefecture</td><td>Wusu</td></tr>
    <tr><td><code>654203</code></td><td>Xinjiang</td><td>Tacheng Prefecture</td><td>Shawan</td></tr>
    <tr><td><code>654221</code></td><td>Xinjiang</td><td>Tacheng Prefecture</td><td>Emin County</td></tr>
    <tr><td><code>654224</code></td><td>Xinjiang</td><td>Tacheng Prefecture</td><td>Tuoli County</td></tr>
    <tr><td><code>654225</code></td><td>Xinjiang</td><td>Tacheng Prefecture</td><td>Yumin County</td></tr>
    <tr><td><code>654226</code></td><td>Xinjiang</td><td>Tacheng Prefecture</td><td>Hebukesai'er Mongol Autonomous County</td></tr>
    <tr class="level-city"><td><code>654300</code></td><td>Xinjiang</td><td>Aleitai Prefecture</td><td></td></tr>
    <tr><td><code>654301</code></td><td>Xinjiang</td><td>Aleitai Prefecture</td><td>Altay</td></tr>
    <tr><td><code>654321</code></td><td>Xinjiang</td><td>Aleitai Prefecture</td><td>Bu'erjin County</td></tr>
    <tr><td><code>654322</code></td><td>Xinjiang</td><td>Aleitai Prefecture</td><td>Fuyun County</td></tr>
    <tr><td><code>654323</code></td><td>Xinjiang</td><td>Aleitai Prefecture</td><td>Fuhai County</td></tr>
    <tr><td><code>654324</code></td><td>Xinjiang</td><td>Aleitai Prefecture</td><td>Habahe County</td></tr>
    <tr><td><code>654325</code></td><td>Xinjiang</td><td>Aleitai Prefecture</td><td>Qinghe County</td></tr>
    <tr><td><code>654326</code></td><td>Xinjiang</td><td>Aleitai Prefecture</td><td>Jimunai County</td></tr>
    <tr><td><code>659001</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Shihezi</td></tr>
    <tr><td><code>659002</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Aral</td></tr>
    <tr><td><code>659003</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Tumxuk</td></tr>
    <tr><td><code>659004</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Wujiaqu</td></tr>
    <tr><td><code>659005</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Beitun</td></tr>
    <tr><td><code>659006</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Tiemenguan</td></tr>
    <tr><td><code>659007</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Shuanghe</td></tr>
    <tr><td><code>659008</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Kokdala</td></tr>
    <tr><td><code>659009</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Kunyu</td></tr>
    <tr><td><code>659010</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Huyanghe</td></tr>
    <tr><td><code>659011</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Xinxing</td></tr>
    <tr><td><code>659012</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Baiyang</td></tr>
    <tr><td><code>659013</code></td><td>Xinjiang</td><td>Shengzhixiaxianjixingzhengquhua</td><td>Caohu</td></tr>
  </tbody>
</table>


### Taiwan (710000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>710000</code></td><td>Taiwan</td><td></td><td></td></tr>
  </tbody>
</table>


### Hong Kong SAR (810000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>810000</code></td><td>Hong Kong SAR</td><td></td><td></td></tr>
  </tbody>
</table>


### Macao SAR (820000)

<table>
  <thead>
    <tr><th>Code</th><th>Province-level</th><th>Prefecture-level</th><th>County-level</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>820000</code></td><td>Macao SAR</td><td></td><td></td></tr>
  </tbody>
</table>


## 5. Recent Code Changes (Since 2016)

When divisions are adjusted, old codes are retired and their territory merges into new codes. The table below lists the 184 records retired or renamed since 2016 plus the codes newly created in 2026, for checking older data. For the **complete historical codes since 1981**, see the [ID card first-six-digit region code lookup](/learn/id-card-region-codes).

<table>
  <thead>
    <tr><th>Year</th><th>Change</th><th>Code</th><th>Name (then-parent)</th><th>Current code</th></tr>
  </thead>
  <tbody>
    <tr><td>2026</td><td>Newly created</td><td><code>653132</code></td><td>Cenling County</td><td></td></tr>
    <tr><td>2026</td><td>Newly created</td><td><code>659013</code></td><td>Caohu</td><td></td></tr>
    <tr><td>2025</td><td>Retired</td><td><code>500105</code></td><td>Jiangbei District (Chongqing)</td><td><code>500157</code> Liangjiang New Area</td></tr>
    <tr><td>2025</td><td>Retired</td><td><code>500112</code></td><td>Yubei District (Chongqing)</td><td><code>500109</code> Beibei District; <code>500157</code> Liangjiang New Area</td></tr>
    <tr><td>2023</td><td>Retired</td><td><code>540422</code></td><td>Milin County (Tibet Linzhi)</td><td><code>540481</code> Milin</td></tr>
    <tr><td>2023</td><td>Retired</td><td><code>540530</code></td><td>Cuona County (Tibet Shannan)</td><td><code>540581</code> Cuona</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>330103</code></td><td>Xiacheng District (Zhejiang Hangzhou)</td><td><code>330105</code> Gongshu District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>330104</code></td><td>Jianggan District (Zhejiang Hangzhou)</td><td><code>330102</code> Shangcheng District; <code>330102</code> Shangcheng District; <code>330114</code> Qiantang District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>350402</code></td><td>Meilie District (Fujian Sanming)</td><td><code>350404</code> Sanyuan District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>350403</code></td><td>Sanyuan District (Fujian Sanming)</td><td><code>350404</code> Sanyuan District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>350427</code></td><td>Sha County (Fujian Sanming)</td><td><code>350405</code> Shaxian District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>350625</code></td><td>Zhangtai County (Fujian Zhangzhou)</td><td><code>350605</code> Zhangtai District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>350681</code></td><td>Longhai (Fujian Zhangzhou)</td><td><code>350603</code> Longwen District; <code>350604</code> Longhai District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>410306</code></td><td>Jili District (Henan Luoyang)</td><td><code>410308</code> Mengjin District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>410322</code></td><td>Mengjin County (Henan Luoyang)</td><td><code>410308</code> Mengjin District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>410381</code></td><td>Yanshi (Henan Luoyang)</td><td><code>410307</code> Yanshi District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>431121</code></td><td>Qiyang County (Hunan Yongzhou)</td><td><code>431181</code> Qiyang</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>450127</code></td><td>Heng County (Guangxi Nanning)</td><td><code>450181</code> Hengzhou</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>513425</code></td><td>Huili County (Sichuan Liangshan Yi Autonomous Prefecture)</td><td><code>513402</code> Huili</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>520522</code></td><td>Qianxi County (Guizhou Bijie)</td><td><code>520581</code> Qianxi</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>532331</code></td><td>Lufeng County (Yunnan Chuxiong Yi Autonomous Prefecture)</td><td><code>532302</code> Lufeng</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>610322</code></td><td>Fengxiang County (Shaanxi Baoji)</td><td><code>610305</code> Fengxiang District</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>610928</code></td><td>Xunyang County (Shaanxi Ankang)</td><td><code>610981</code> Xunyang</td></tr>
    <tr><td>2021</td><td>Retired</td><td><code>654223</code></td><td>Shawan County (Xinjiang Tacheng Prefecture)</td><td><code>654203</code> Shawan</td></tr>
    <tr><td>2020</td><td>Renamed</td><td><code>130502</code></td><td>Qiaodong District (Hebei Xingtai)</td><td>code unchanged; now Xiangdou District</td></tr>
    <tr><td>2020</td><td>Renamed</td><td><code>130503</code></td><td>Qiaoxi District (Hebei Xingtai)</td><td>code unchanged; now Xindou District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>130521</code></td><td>Xingtai County (Hebei Xingtai)</td><td><code>130502</code> Xiangdou District; <code>130503</code> Xindou District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>130526</code></td><td>Ren County (Hebei Xingtai)</td><td><code>130505</code> Renze District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>130527</code></td><td>Nanhe County (Hebei Xingtai)</td><td><code>130506</code> Nanhe District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>220381</code></td><td>Gongzhuling (Jilin Siping)</td><td><code>220104</code> Chaoyang District; <code>220184</code> Gongzhuling</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>320602</code></td><td>Chongchuan District (Jiangsu Nantong)</td><td><code>320613</code> Chongchuan District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>320611</code></td><td>Gangzha District (Jiangsu Nantong)</td><td><code>320613</code> Chongchuan District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>320684</code></td><td>Haimen (Jiangsu Nantong)</td><td><code>320614</code> Haimen District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>340203</code></td><td>Yijiang District (Anhui Wuhu)</td><td><code>340209</code> Yijiang District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>340208</code></td><td>Sanshan District (Anhui Wuhu)</td><td><code>340209</code> Yijiang District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>340221</code></td><td>Wuhu County (Anhui Wuhu)</td><td><code>340203</code> Matang District; <code>340210</code> Wanzhi District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>340222</code></td><td>Fanchang County (Anhui Wuhu)</td><td><code>340208</code> Sanshan District; <code>340212</code> Fanchang District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>360727</code></td><td>Longnan County (Jiangxi Ganzhou)</td><td><code>360783</code> Longnan</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>370634</code></td><td>Zhangdao County (Shandong Yantai)</td><td><code>370614</code> Penglai District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>370684</code></td><td>Penglai (Shandong Yantai)</td><td><code>370614</code> Penglai District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>421023</code></td><td>Jianli County (Hubei Jingzhou)</td><td><code>421088</code> Jianli</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>510132</code></td><td>Xinjin County (Sichuan Chengdu)</td><td><code>510118</code> Xinjin District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>520221</code></td><td>Shuicheng County (Guizhou Liupanshui)</td><td><code>520201</code> Zhongshan District; <code>520204</code> Shuicheng District</td></tr>
    <tr><td>2020</td><td>Retired</td><td><code>632321</code></td><td>Tongren County (Qinghai Huangnan Tibetan Autonomous Prefecture)</td><td><code>632301</code> Tongren</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>140726</code></td><td>Taigu County (Shanxi Jinzhong)</td><td><code>140703</code> Taigu District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230702</code></td><td>Yichun District (Heilongjiang Yichun)</td><td><code>230717</code> Yimei District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230703</code></td><td>Nancha District (Heilongjiang Yichun)</td><td><code>230726</code> Nancha County</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230704</code></td><td>Youhao District (Heilongjiang Yichun)</td><td><code>230719</code> Youhao District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230705</code></td><td>Xi Forestry District (Heilongjiang Yichun)</td><td><code>230751</code> Jin Forestry District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230706</code></td><td>Cuiluan District (Heilongjiang Yichun)</td><td><code>230718</code> Wucui District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230707</code></td><td>Xinqing District (Heilongjiang Yichun)</td><td><code>230724</code> Fenglin County</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230708</code></td><td>Meixi District (Heilongjiang Yichun)</td><td><code>230717</code> Yimei District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230709</code></td><td>Jinshantun District (Heilongjiang Yichun)</td><td><code>230751</code> Jin Forestry District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230710</code></td><td>Wuying District (Heilongjiang Yichun)</td><td><code>230724</code> Fenglin County</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230711</code></td><td>Wumahe District (Heilongjiang Yichun)</td><td><code>230717</code> Yimei District; <code>230718</code> Wucui District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230712</code></td><td>Tangwanghe District (Heilongjiang Yichun)</td><td><code>230723</code> Tangwang County</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230713</code></td><td>Dailing District (Heilongjiang Yichun)</td><td><code>230725</code> Daqingshan County</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230714</code></td><td>Wuyiling District (Heilongjiang Yichun)</td><td><code>230723</code> Tangwang County</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230715</code></td><td>Hongxing District (Heilongjiang Yichun)</td><td><code>230724</code> Fenglin County</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>230716</code></td><td>Shangganling District (Heilongjiang Yichun)</td><td><code>230719</code> Youhao District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>231121</code></td><td>Nenjiang County (Heilongjiang Heihe)</td><td><code>231183</code> Nenjiang</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>340225</code></td><td>Wuwei County (Anhui Wuhu)</td><td><code>340207</code> Jiujiang District; <code>340281</code> Wuwei</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>341822</code></td><td>Guangde County (Anhui Xuancheng)</td><td><code>341882</code> Guangde</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>360105</code></td><td>Wanli District (Jiangxi Nanchang)</td><td><code>360112</code> Xinjian District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>361121</code></td><td>Shangrao County (Jiangxi Shangrao)</td><td><code>361104</code> Guangxin District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>371523</code></td><td>Chiping County (Shandong Liaocheng)</td><td><code>371503</code> Chiping District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>410728</code></td><td>Changyuan County (Henan Xinxiang)</td><td><code>410783</code> Changyuan</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>411626</code></td><td>Huaiyang County (Henan Zhoukou)</td><td><code>411602</code> Chuanhui District; <code>411603</code> Huaiyang District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>430521</code></td><td>Shaodong County (Hunan Shaoyang)</td><td><code>430582</code> Shaodong</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>451021</code></td><td>Tianyang County (Guangxi Baise)</td><td><code>451003</code> Tianyang District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>451023</code></td><td>Pingguo County (Guangxi Baise)</td><td><code>451082</code> Pingguo</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>510922</code></td><td>Shehong County (Sichuan Suining)</td><td><code>510981</code> Shehong</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>530422</code></td><td>Chengjiang County (Yunnan Yuxi)</td><td><code>530481</code> Chengjiang</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>610623</code></td><td>Zizhang County (Shaanxi Yan'an)</td><td><code>610681</code> Zizhang</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>630122</code></td><td>Huangzhong County (Qinghai Xining)</td><td><code>630106</code> Huangzhong District</td></tr>
    <tr><td>2019</td><td>Retired</td><td><code>652923</code></td><td>Kuche County (Xinjiang Akesu Prefecture)</td><td><code>652902</code> Kuqa</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>130223</code></td><td>Luan County (Hebei Tangshan)</td><td><code>130284</code> Luanzhou</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140202</code></td><td>Chengqu District (Shanxi Datong)</td><td><code>140213</code> Pingcheng District; <code>140214</code> Yungang District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140203</code></td><td>Kuangqu District (Shanxi Datong)</td><td><code>140214</code> Yungang District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140211</code></td><td>Nanjiao District (Shanxi Datong)</td><td><code>140212</code> Xinrong District; <code>140213</code> Pingcheng District; <code>140214</code> Yungang District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140227</code></td><td>Datong County (Shanxi Datong)</td><td><code>140215</code> Yunzhou District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140402</code></td><td>Chengqu District (Shanxi Zhangzhi)</td><td><code>140403</code> Luzhou District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140411</code></td><td>Jiaoqu District (Shanxi Zhangzhi)</td><td><code>140403</code> Luzhou District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140421</code></td><td>Zhangzhi County (Shanxi Zhangzhi)</td><td><code>140404</code> Shangdang District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140424</code></td><td>Tunliu County (Shanxi Zhangzhi)</td><td><code>140405</code> Tunliu District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140481</code></td><td>Lucheng (Shanxi Zhangzhi)</td><td><code>140406</code> Lucheng District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>140624</code></td><td>Huairen County (Shanxi Shuozhou)</td><td><code>140681</code> Huairen</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>232723</code></td><td>Mohe County (Heilongjiang Daxing'anling Prefecture)</td><td><code>232701</code> Mohe</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>320621</code></td><td>Hai'an County (Jiangsu Nantong)</td><td><code>320685</code> Hai'an</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>340824</code></td><td>Qianshan County (Anhui Anqing)</td><td><code>340882</code> Qianshan</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>360622</code></td><td>Yujiang County (Jiangxi Yingtan)</td><td><code>360603</code> Yujiang District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>370125</code></td><td>Jiyang County (Shandong Jinan)</td><td><code>370115</code> Jiyang District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>371200</code></td><td>Laiwu (Shandong)</td><td>— (Dijijianzhichexiao, Yuanxiaquxianjiangeziduiyingxing)</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>371202</code></td><td>Laicheng District (Shandong Laiwu)</td><td><code>371203</code> Gangcheng District; <code>370116</code> Laiwu District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>371203</code></td><td>Gangcheng District (Shandong Laiwu)</td><td><code>370117</code> Gangcheng District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>371626</code></td><td>Zouping County (Shandong Binzhou)</td><td><code>371681</code> Zouping</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>420821</code></td><td>Jingshan County (Hubei Jingmen)</td><td><code>420882</code> Jingshan</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>430221</code></td><td>Zhuzhou County (Hunan Zhuzhou)</td><td><code>430211</code> Tianyuan District; <code>430211</code> Tianyuan District; <code>430212</code> Lukou District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>450331</code></td><td>Lipu County (Guangxi Guilin)</td><td><code>450381</code> Lipu</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>511521</code></td><td>Yibin County (Sichuan Yibin)</td><td><code>511502</code> Cuiping District; <code>511504</code> Xuzhou District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>522322</code></td><td>Xingren County (Guizhou Qianxinan Bouyei Miao Autonomous Prefecture)</td><td><code>522302</code> Xingren</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>530321</code></td><td>Malong County (Yunnan Qujing)</td><td><code>530304</code> Malong District</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>530630</code></td><td>Shuifu County (Yunnan Zhaotong)</td><td><code>530681</code> Shuifu</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>610427</code></td><td>Bin County (Shaanxi Xianyang)</td><td><code>610482</code> Binzhou</td></tr>
    <tr><td>2018</td><td>Retired</td><td><code>620824</code></td><td>Huating County (Gansu Pingliang)</td><td><code>620881</code> Huating</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>130823</code></td><td>Pingquan County (Hebei Chengde)</td><td><code>130881</code> Pingquan</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>330185</code></td><td>Lin'an (Zhejiang Hangzhou)</td><td><code>330112</code> Lin'an District</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>331021</code></td><td>Yuhuan County (Zhejiang Taizhou)</td><td><code>331083</code> Yuhuan</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>350182</code></td><td>Changle (Fujian Fuzhou)</td><td><code>350112</code> Changle District</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>360421</code></td><td>Jiujiang County (Jiangxi Jiujiang)</td><td><code>360404</code> Chaisang District</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>370282</code></td><td>Jimo (Shandong Qingdao)</td><td><code>370215</code> Jimo District</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>430124</code></td><td>Ningxiang County (Hunan Changsha)</td><td><code>430182</code> Ningxiang</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>510626</code></td><td>Luojiang County (Sichuan Deyang)</td><td><code>510604</code> Luojiang District</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>511028</code></td><td>Longchang County (Sichuan Neijiang)</td><td><code>511083</code> Longchang</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>520222</code></td><td>Pan County (Guizhou Liupanshui)</td><td><code>520281</code> Panzhou</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>540126</code></td><td>Dazi County (Tibet Lhasa)</td><td><code>540104</code> Dazi District</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542400</code></td><td>Naqu Prefecture (Tibet)</td><td>— (Dijijianzhichexiao, Yuanxiaquxianjiangeziduiyingxing)</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542421</code></td><td>Naqu County (Tibet Naqu Prefecture)</td><td><code>540602</code> Seni District</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542422</code></td><td>Jiali County (Tibet Naqu Prefecture)</td><td><code>540621</code> Jiali County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542423</code></td><td>Biru County (Tibet Naqu Prefecture)</td><td><code>540622</code> Biru County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542424</code></td><td>Nierong County (Tibet Naqu Prefecture)</td><td><code>540623</code> Nierong County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542425</code></td><td>Anduo County (Tibet Naqu Prefecture)</td><td><code>540624</code> Anduo County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542426</code></td><td>Shenzha County (Tibet Naqu Prefecture)</td><td><code>542430</code> Nima County; <code>540625</code> Shenzha County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542427</code></td><td>Suo County (Tibet Naqu Prefecture)</td><td><code>540626</code> Suo County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542428</code></td><td>Bange County (Tibet Naqu Prefecture)</td><td><code>542430</code> Nima County; <code>542426</code> Shenzha County; <code>540627</code> Bange County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542429</code></td><td>Baqing County (Tibet Naqu Prefecture)</td><td><code>540628</code> Baqing County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542430</code></td><td>Nima County (Tibet Naqu Prefecture)</td><td><code>542431</code> Shuanghu County; <code>540629</code> Nima County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>542431</code></td><td>Shuanghu County (Tibet Naqu Prefecture)</td><td><code>540630</code> Shuanghu County</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>610721</code></td><td>Nanzheng County (Shaanxi Hanzhong)</td><td><code>610703</code> Nanzheng District</td></tr>
    <tr><td>2017</td><td>Retired</td><td><code>610821</code></td><td>Shenmu County (Shaanxi Yulin)</td><td><code>610881</code> Shenmu</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>120225</code></td><td>Ji County (Tianjin)</td><td><code>120119</code> Jizhou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>130421</code></td><td>Handan County (Hebei Handan)</td><td><code>130404</code> Fuxing District; <code>130402</code> Hanshan District; <code>130403</code> Congtai District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>130428</code></td><td>Feixiang County (Hebei Handan)</td><td><code>130407</code> Feixiang District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>130429</code></td><td>Yongnian County (Hebei Handan)</td><td><code>130403</code> Congtai District; <code>130408</code> Yongnian District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>130721</code></td><td>Xuanhua County (Hebei Zhangjiakou)</td><td><code>130702</code> Qiaodong District; <code>130703</code> Qiaoxi District; <code>130705</code> Xuanhua District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>130729</code></td><td>Wanquan County (Hebei Zhangjiakou)</td><td><code>130708</code> Wanquan District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>130733</code></td><td>Chongli County (Hebei Zhangjiakou)</td><td><code>130709</code> Chongli District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>131181</code></td><td>Jizhou (Hebei Hengshui)</td><td><code>131103</code> Jizhou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>210122</code></td><td>Liaozhong County (Liaoning Shenyang)</td><td><code>210115</code> Liaozhong District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>211121</code></td><td>Dawa County (Liaoning Panjin)</td><td><code>211104</code> Dawa District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>230833</code></td><td>Fuyuan County (Heilongjiang Jiamusi)</td><td><code>230883</code> Fuyuan</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>310230</code></td><td>Chongming County (Shanghai)</td><td><code>310151</code> Chongming District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>320802</code></td><td>Qinghe District (Jiangsu Huai'an)</td><td><code>320812</code> Qingjiangpu District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>320811</code></td><td>Qingpu District (Jiangsu Huai'an)</td><td><code>320812</code> Qingjiangpu District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>320829</code></td><td>Hongze County (Jiangsu Huai'an)</td><td><code>320813</code> Hongze District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>330204</code></td><td>Jiangdong District (Zhejiang Ningbo)</td><td><code>330212</code> Yinzhou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>330283</code></td><td>Fenghua (Zhejiang Ningbo)</td><td><code>330213</code> Fenghua District</td></tr>
    <tr><td>2016</td><td>Renamed</td><td><code>360402</code></td><td>Lushan District (Jiangxi Jiujiang)</td><td>code unchanged; now Lianxi District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>360427</code></td><td>Xingzi County (Jiangxi Jiujiang)</td><td><code>360482</code> Gongqingcheng; <code>360483</code> Lushan</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>360721</code></td><td>Gan County (Jiangxi Ganzhou)</td><td><code>360704</code> Ganxian District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>361029</code></td><td>Dongxiang County (Jiangxi Fuzhou)</td><td><code>361003</code> Dongxiang District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>370181</code></td><td>Zhangqiu (Shandong Jinan)</td><td><code>370114</code> Zhangqiu District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>370521</code></td><td>Kenli County (Shandong Dongying)</td><td><code>370505</code> Kenli District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>371727</code></td><td>Dingtao County (Shandong Heze)</td><td><code>371703</code> Dingtao District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>411023</code></td><td>Xuchang County (Henan Xuchang)</td><td><code>411003</code> Jian'an District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>450221</code></td><td>Liujiang County (Guangxi Liuzhou)</td><td><code>450206</code> Liujiang District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>451281</code></td><td>Yizhou (Guangxi Hechi)</td><td><code>451203</code> Yizhou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>500228</code></td><td>Liangping County (Chongqing)</td><td><code>500155</code> Liangping District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>500232</code></td><td>Wulong County (Chongqing)</td><td><code>500156</code> Wulong District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>500234</code></td><td>Kai County (Chongqing)</td><td><code>500154</code> Kaizhou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>510124</code></td><td>Pi County (Sichuan Chengdu)</td><td><code>510117</code> Pidou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>510724</code></td><td>An County (Sichuan Mianyang)</td><td><code>510726</code> Beichuan Qiang Autonomous County; <code>510705</code> Anzhou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>512081</code></td><td>Jianyang (Sichuan Ziyang)</td><td><code>510185</code> Jianyang</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>520321</code></td><td>Zunyi County (Guizhou Zunyi)</td><td><code>520303</code> Huichuan District; <code>520302</code> Honghuagang District; <code>520303</code> Huichuan District; <code>520304</code> Bozhou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>530122</code></td><td>Jinning County (Yunnan Kunming)</td><td><code>530115</code> Jinning District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>530328</code></td><td>Zhanyi County (Yunnan Qujing)</td><td><code>530303</code> Zhanyi District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>533321</code></td><td>Lushui County (Yunnan Nujiang Lisu Autonomous Prefecture)</td><td><code>533301</code> Lushui</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542200</code></td><td>Shannan Prefecture (Tibet)</td><td>— (Dijijianzhichexiao, Yuanxiaquxianjiangeziduiyingxing)</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542221</code></td><td>Naidong County (Tibet Shannan Prefecture)</td><td><code>540502</code> Naidong District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542222</code></td><td>Zhanang County (Tibet Shannan Prefecture)</td><td><code>540521</code> Zhanang County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542223</code></td><td>Gongga County (Tibet Shannan Prefecture)</td><td><code>540522</code> Gongga County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542224</code></td><td>Sangri County (Tibet Shannan Prefecture)</td><td><code>540523</code> Sangri County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542225</code></td><td>Qiongjie County (Tibet Shannan Prefecture)</td><td><code>540524</code> Qiongjie County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542226</code></td><td>Qusong County (Tibet Shannan Prefecture)</td><td><code>540525</code> Qusong County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542227</code></td><td>Cuomei County (Tibet Shannan Prefecture)</td><td><code>540526</code> Cuomei County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542228</code></td><td>Luozha County (Tibet Shannan Prefecture)</td><td><code>540527</code> Luozha County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542229</code></td><td>Jiacha County (Tibet Shannan Prefecture)</td><td><code>540528</code> Jiacha County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542231</code></td><td>Longzi County (Tibet Shannan Prefecture)</td><td><code>540529</code> Longzi County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542232</code></td><td>Cuona County (Tibet Shannan Prefecture)</td><td><code>540530</code> Cuona County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>542233</code></td><td>Langqiazi County (Tibet Shannan Prefecture)</td><td><code>540531</code> Langqiazi County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>610125</code></td><td>Hu County (Shaanxi Xi'an)</td><td><code>610118</code> Huyi District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>610624</code></td><td>Ansai County (Shaanxi Yan'an)</td><td><code>610603</code> Ansai District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>652200</code></td><td>Hami Prefecture (Xinjiang)</td><td>— (Dijijianzhichexiao, Yuanxiaquxianjiangeziduiyingxing)</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>652201</code></td><td>Hami (Xinjiang Hami Prefecture)</td><td><code>650502</code> Yizhou District</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>652222</code></td><td>Balikun Kazakh Autonomous County (Xinjiang Hami Prefecture)</td><td><code>650521</code> Balikun Kazakh Autonomous County</td></tr>
    <tr><td>2016</td><td>Retired</td><td><code>652223</code></td><td>Yiwu County (Xinjiang Hami Prefecture)</td><td><code>650522</code> Yiwu County</td></tr>
  </tbody>
</table>


## 6. How to Use the Codes in GIS

1. **Joining statistics to vectors**: always format the code column as **text** before joining, or Excel will treat `110101` as a number — and some software will even render it as `110101.0`.
2. **Deriving parents**: take the first 4 digits of a county-level code and pad with `00` for its prefecture-level code, or the first 2 digits padded with `0000` for the province-level code — handy for hierarchical aggregation.
3. **Match the vintage of old data**: joining 2016-era data with 2025 codes will leave a hundred-plus rows unmatched. Map the old codes to the new ones with the change table in section 5 first, then join.
4. For matching vector data, download the [administrative division point dataset (province / prefecture / county / township)](/downloads/xzqh-point), or use the [boundary download tool](/tools/boundary) to fetch boundaries directly.
5. **Look up codes and see where they are**: the same code table on a map lives at the [administrative division code map](/maps/cn-adcode) — click a prefecture-level city to expand its county-level boundaries, or search a code or name to fly straight to it. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## FAQ

<details>
<summary>Are division codes the same thing as postal codes and telephone area codes?</summary>

No. Administrative division codes are 6-digit numbers drawn up by the Ministry of Civil Affairs under GB/T 2260. Postal codes are also 6 digits but are drawn up by the postal service along its delivery network — the two never coincide numerically. Area codes are 3–4 digits, drawn up by the Ministry of Industry and Information Technology for the telephone network; see the [telephone area code table](/learn/china-telephone-area-codes).

</details>

<details>
<summary>If an ID card's first 6 digits match nothing, is the number defective?</summary>

Usually not. The ID address code is the county-level code **at first issuance**, and later division adjustments never rewrite issued numbers — so many old ID cards carry retired codes. Look them up in the [ID card first-six-digit region code lookup](/learn/id-card-region-codes), which covers historical codes since 1981.

</details>

<details>
<summary>How often are division codes updated?</summary>

The Ministry of Civil Affairs publishes county-level-and-above division codes annually; whenever a division is adjusted (a county converted to a district, a new county created, a prefecture-level city renamed, and so on), codes are added or retired. Always confirm which year's codes a join uses.

</details>

<details>
<summary>Why are statistical-use division codes 12 digits?</summary>

The National Bureau of Statistics' "statistical division and urban-rural codes" append 3 digits for the township level and 3 more for the village level to the 6-digit division code, making 12 digits for censuses and sample surveys. The first 6 generally agree with the Ministry's county-level codes, though a few development zones and new areas are coded separately as statistical units.

</details>

<details>
<summary>Do Taiwan, Hong Kong and Macao have subordinate codes?</summary>

In the Ministry's published county-level-and-above code tables, Taiwan Province (`710000`), the Hong Kong SAR (`810000`) and the Macao SAR (`820000`) are listed at the province level only, with no subordinate codes; this table follows the same practice.

</details>

## 7. Data Sources and Notes

- **Current codes**: the Ministry of Civil Affairs' "codes for county-level-and-above administrative divisions of the PRC" and the National Geographical Names Information Database, 2025 edition, compiled from the open dataset [yescallop/areacodes](https://github.com/yescallop/areacodes) (CC0); Cenling County (<code>653132</code>) and Caohu City (<code>659013</code>), newly created in 2026, were added per announcements of the Xinjiang Uyghur Autonomous Region government.
- **Verification**: the counts of county-level and prefecture-level units agree with the 2026 national division statistics published by the division and place-name portal (333 prefecture-level, 2,847 county-level).
- **Version note**: the previous edition of this page was based on a code snapshot from around 2016 and was fully updated to current codes on 2026-11-15; the old codes were not deleted but moved into section 5 and into the historical comparison table on the ID-card page.
- Division adjustments can happen at any time. For formal uses (household registration, official documents, statutory reporting), rely on the [Ministry of Civil Affairs' national division query platform](http://xzqh.mca.gov.cn/) (in Chinese).

## The Geo-Code Lookup Series

- [ID card first-six-digit region codes](/learn/id-card-region-codes)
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
