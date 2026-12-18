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

<div data-lazy-table="0"></div>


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

<div data-lazy-table="1"></div>


### Shanxi (140000)

<div data-lazy-table="2"></div>


### Inner Mongolia Autonomous Region (150000)

<div data-lazy-table="3"></div>


### Liaoning (210000)

<div data-lazy-table="4"></div>


### Jilin (220000)

<div data-lazy-table="5"></div>


### Heilongjiang (230000)

<div data-lazy-table="6"></div>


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

<div data-lazy-table="7"></div>


### Zhejiang (330000)

<div data-lazy-table="8"></div>


### Anhui (340000)

<div data-lazy-table="9"></div>


### Fujian (350000)

<div data-lazy-table="10"></div>


### Jiangxi (360000)

<div data-lazy-table="11"></div>


### Shandong (370000)

<div data-lazy-table="12"></div>


### Henan (410000)

<div data-lazy-table="13"></div>


### Hubei (420000)

<div data-lazy-table="14"></div>


### Hunan (430000)

<div data-lazy-table="15"></div>


### Guangdong (440000)

<div data-lazy-table="16"></div>


### Guangxi Zhuang Autonomous Region (450000)

<div data-lazy-table="17"></div>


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

<div data-lazy-table="18"></div>


### Sichuan (510000)

<div data-lazy-table="19"></div>


### Guizhou (520000)

<div data-lazy-table="20"></div>


### Yunnan (530000)

<div data-lazy-table="21"></div>


### Tibet Autonomous Region (540000)

<div data-lazy-table="22"></div>


### Shaanxi (610000)

<div data-lazy-table="23"></div>


### Gansu (620000)

<div data-lazy-table="24"></div>


### Qinghai (630000)

<div data-lazy-table="25"></div>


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

<div data-lazy-table="26"></div>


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

<div data-lazy-table="27"></div>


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
