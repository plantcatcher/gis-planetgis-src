---
slug: iso-3166-country-codes
title: "ISO 3166-1 Country Codes: Alpha-2, Alpha-3 and Numeric Codes with Chinese and English Names"
summary: A Chinese-English lookup table of all 249 ISO 3166-1 country and region codes — alpha-2 (CN), alpha-3 (CHN) and numeric (156) — with UN M49 subregions, grouped by continent and instantly searchable. Explains what each code form is used for, how Olympic and FIFA codes differ, and how the codes are used in GIS data joins and GADM file naming.
date: 2026-11-15
category: Geography Basics
subject: Human Geography
tags: ISO 3166, country codes, country and region codes, GB/T 2659, alpha-3 codes, GADM, GIS data
tableSearch: true
tableSearchPlaceholder: Enter an alpha-2/alpha-3 code, numeric code or country name, e.g. JPN / 392 / Japan
---

> This page lists all **249** ISO 3166-1 country and region codes (alpha-2, alpha-3 and numeric), with names in Chinese and English plus UN M49 subregions, grouped by continent. The search box at the top accepts `JPN`, `392`, `日本` or `Japan` directly. The Chinese names are kept because many readers of this table work with data written in Chinese.

## 1. What Is ISO 3166-1?

ISO 3166-1 is the International Organization for Standardization's **standard for country and region codes**; China's identical national standard is **GB/T 2659.1**, *Codes for the representation of names of countries and their subdivisions — Part 1: Country codes*. It defines three code forms for every country and region:

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Code</th><th>Form</th><th>Common uses</th></tr>
  </thead>
  <tbody>
    <tr><td>alpha-2 (two letters)</td><td><code>CN</code></td><td>Country-code top-level domains (.cn), locale identifiers (zh-CN), IP geolocation databases, positions 5–6 of bank SWIFT codes</td></tr>
    <tr><td>alpha-3 (three letters)</td><td><code>CHN</code></td><td>Machine-readable zones of passports, UN statistics, GIS data (the ISO_A3 field of GADM and Natural Earth)</td></tr>
    <tr><td>numeric (three digits)</td><td><code>156</code></td><td>Identical to the UN M49 statistical codes; independent of the Latin alphabet, suitable for cross-language systems</td></tr>
  </tbody>
</table>
</div>


## 2. A Few Often-Confused Examples

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Alpha-2</th><th>Alpha-3</th><th>Numeric</th><th>Country</th><th>Notes</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CN</code></td><td><code>CHN</code></td><td><code>156</code></td><td>China</td><td>Domain .cn, passport nationality CHN, GADM filename gadm41_CHN</td></tr>
    <tr><td><code>US</code></td><td><code>USA</code></td><td><code>840</code></td><td>United States</td><td>Domain .us; country field "US" in IP geolocation databases</td></tr>
    <tr><td><code>JP</code></td><td><code>JPN</code></td><td><code>392</code></td><td>Japan</td><td>The Olympic code is also JPN — but the two systems do not always agree</td></tr>
    <tr><td><code>GB</code></td><td><code>GBR</code></td><td><code>826</code></td><td>United Kingdom</td><td>Note that the domain is .uk, not .gb</td></tr>
    <tr><td><code>DE</code></td><td><code>DEU</code></td><td><code>276</code></td><td>Germany</td><td>The Olympic / FIFA code is GER, not DEU</td></tr>
  </tbody>
</table>
</div>


Olympic (IOC) codes, FIFA country codes and international vehicle registration codes (such as the D on German cars) **are not ISO 3166** — do not mix them when joining data.

## 3. How to Use the Codes in GIS

- **Joining statistical data**: country-level data from the World Bank, the UN and similar institutions almost always carries an ISO alpha-3 field. Joining world boundary vectors on it is far more reliable than matching country names, which suffer from short forms, historical names and spelling variants.
- **GADM data**: GADM names its files by alpha-3 (e.g. `gadm41_JPN_1.shp`). Rows in the tables below that carry a "GADM data" link have ready-to-download administrative boundary vectors on this site.
- **Natural Earth**: watch out for features whose `ISO_A3` field is `-99` (disputed areas, for example); use the `ADM0_A3` field instead.

## 4. Full Code Tables by Continent

### Asia (51)

<div data-lazy-table="0"></div>


### Europe (51)

<div data-lazy-table="1"></div>


### Africa (60)

<div data-lazy-table="2"></div>


### The Americas (57)

<div data-lazy-table="3"></div>


### Oceania (29)

<div data-lazy-table="4"></div>


### Other (1)

<table>
  <thead>
    <tr><th>Alpha-2</th><th>Alpha-3</th><th>Numeric</th><th>Chinese name</th><th>English name (ISO)</th><th>Subregion (UN M49)</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AQ</code></td><td><code>ATA</code></td><td><code>010</code></td><td>南极洲</td><td>Antarctica</td><td>—</td></tr>
  </tbody>
</table>


## FAQ

<details>
<summary>What are China's ISO codes?</summary>

Alpha-2 `CN`, alpha-3 `CHN`, numeric `156`. Hong Kong (China), Macao (China) and Taiwan (China) have separate entries in ISO 3166-1 (HK / HKG / 344, MO / MAC / 446, TW / TWN / 158); the Chinese names in this table follow the standard usage of the People's Republic of China.

</details>

<details>
<summary>How many codes does ISO 3166-1 have in total?</summary>

ISO 3166-1 currently has 249 officially assigned codes, covering not only sovereign states but also dependent territories and special areas (such as Antarctica, AQ). That is why the count exceeds the 193 UN member states.

</details>

<details>
<summary>What is ISO 3166-2, then?</summary>

ISO 3166-2 codes the **first-level subdivisions** of each country, in the form "alpha-2 — subdivision code": `CN-GD` is Guangdong Province, `JP-13` is Tokyo, `US-CA` is California.

</details>

<details>
<summary>Why is the United Kingdom GB but its domain .uk?</summary>

The UK's ISO code is GB / GBR, but `.uk` was already in use in the early days of the internet and simply stuck — the one prominent exception.

</details>

<details>
<summary>Do codes change when a country renames itself?</summary>

A name change does not necessarily change the code. Turkey became Türkiye and Swaziland became Eswatini, yet the codes are still TR / TUR and SZ / SWZ. Codes are added or withdrawn mainly when states split or merge.

</details>

## 5. Data Sources

- Codes and subregions: ISO 3166-1 and the UN Statistics Division's M49 standard, compiled from the open dataset [lukes/ISO-3166-Countries-with-Regional-Codes](https://github.com/lukes/ISO-3166-Countries-with-Regional-Codes);
- Chinese names: Unicode CLDR simplified-Chinese territory names, adjusted for Taiwan, Hong Kong and Macao to the usage standard of the People's Republic of China. For formal documents, follow GB/T 2659.1 and the country and region names published by the Ministry of Foreign Affairs.
- Related resource: [GADM administrative boundary vectors for countries worldwide](/downloads) (search "GADM" in the downloads section).

## The Geo-Code Lookup Series

- [Complete administrative division codes](/learn/china-admin-division-codes)
- [ID card first-six-digit region codes](/learn/id-card-region-codes)
- [34 province-level divisions at a glance](/learn/china-provinces-overview)
- [License plate code lookup](/learn/china-license-plate-codes)
- [Telephone area codes](/learn/china-telephone-area-codes)
- [World phone country codes](/learn/world-phone-country-codes)
- [Postal codes](/learn/china-postal-codes)
- [Airport IATA / ICAO codes](/learn/china-airport-codes)
- [Common CRS / EPSG codes used in China](/learn/china-epsg-codes)
- [Gauss-Kruger zone number lookup](/learn/gauss-kruger-zone-table)
- [Land and sea use classification codes](/learn/land-sea-use-classification-codes)
- [National standard river codes](/learn/china-river-codes)
