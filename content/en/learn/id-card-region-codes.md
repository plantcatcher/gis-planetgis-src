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

<div data-lazy-table="0"></div>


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
