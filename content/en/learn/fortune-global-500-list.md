---
slug: fortune-global-500-list
title: "2026 Fortune Global 500: The Complete List, All 500 Companies"
summary: The full 2026 Fortune Global 500 listed company by company — English and Chinese names, country, revenue and profit — with a search box to locate any firm. Includes the 35-country breakdown and seven charts explaining why company count and revenue scale are two different rankings. Shares its data source with the interactive Global 500 map.
date: 2026-12-02
category: Geography Basics
subject: Human Geography
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-02-learn-fortune500-list-cover.jpg
tags: Fortune Global 500,Global 500,company list,revenue,profit,headquarters economy,United States,China,Japan,economic geography,data visualization
tableSearch: true
tableSearchPlaceholder: Enter a rank, company or country — e.g. 1 / Amazon / China / 亚马逊
takeaways: The 500 companies combine for $43.1 trillion in revenue | United States 141, China 122, Japan 40 | The count ranking and the revenue ranking are not the same list
---

> To browse this list country by country, open the [Global 500 Companies Map](/maps/world-fortune500): four rank tiers to switch, company counts comparable against revenue scale, click any country for its listed companies. This article is the data draft behind that map, laying out all 500 companies row by row.

## 1. First, Level the Yardsticks

The Fortune Global 500 ranks the world's companies by revenue. The 2026 edition was published on July 28, based on fiscal-2025 revenue. The 500 listed companies combine for $43.06 trillion in revenue and $3.39 trillion in profit; the 500th company took in $33.17 billion — that is the list's cutoff.

This article does three things only: list the ranking company by company, aggregate it by country, and use charts to explain the structure of the list. All figures were captured row by row from the table published by Fortune China; the raw snapshot and generation scripts are kept in the project's `_g/` directory and are reproducible.

- **Units of revenue and profit**: the list's original unit is millions of US dollars. The text and tables here are converted to hundred-millions or trillions of dollars, keeping one or two decimals.
- **Country attribution**: follows the list's own country column, which already merges Taiwan-region companies into China. This article does not re-merge or list them separately.
- **Ranking method**: the Global 500 is strictly ordered, with no ties. The top 100 is exactly 100 companies, the top 50 exactly 50.
- **Scope**: only the 500 listed companies. Unlisted firms and subsidiaries outside the list are not included.

:::chart bar
title: "Top 12 countries by listed companies: US 141, China 122"
items: United States=141; China=122; Japan=40; Germany=28; France=24; United Kingdom=21; Canada=14; South Korea=13; Switzerland=12; India=10; Netherlands=9; Spain=9
unit: companies
note: Counted by the list's country column. China's figure already includes Taiwan-region companies. 35 countries have companies on the list; the top three combine for 303, or 60.6%.
:::

The United States has 141, China 122 and Japan 40 — 303 together, 60.6% of the list. The top ten countries hold 425. The remaining 25 countries share 75.

## 2. The Complete List of 500 Companies

The search box at the top of the page filters row by row. Type a rank (`1`), an English name (`Walmart`), a Chinese name (`亚马逊`) or a country (`China`), and the table instantly narrows to the matching rows; clear the input to restore everything. Companies with negative profit carry a minus sign — 34 of them in total.

<div data-lazy-table="0"></div>

## 3. The Country Map: Counts and Revenue Are Two Different Rankings

Assign every company to its country, then sum revenue, and a second ranking emerges. The two orderings do not agree.

:::chart duo
title: "Counts and revenue misaligned: some countries list many companies yet sit in a different revenue tier"
items: United States=141|15.50; China=122|10.45; Japan=40|2.84; Germany=28|2.32; France=24|1.83; United Kingdom=21|1.52; Canada=14|0.77; South Korea=13|1.00; Switzerland=12|0.93; India=10|0.74
labelA: Companies listed (count)
labelB: Combined revenue ($trillion)
note: Each side is normalized independently — look at the high-low mismatch within each country, not the absolute lengths across sides. The US leads both measures; Japan's 40 companies rank third while its $2.84 trillion in revenue outranks Germany; China's 122 companies rank second, and its $10.45 trillion in revenue is likewise second.
:::

The table below lists all 35 countries in descending order of listed companies. "In top 100" is the number of each country's companies ranked inside the top 100; profit margin = the country's combined profit ÷ combined revenue. The search box works on this table too.

<div data-lazy-table="1"></div>

:::chart stack
title: "Country shares of the 500 companies"
items: United States=141; China=122; Japan=40; Germany=28; Other 31 countries=169
note: The US and China combine for 263 companies, 52.6% of the entire list; the other 31 countries hold 169. Shares are by company count, not revenue.
:::

The revenue ranking is also led by the United States: $15.50 trillion, 36.0% of the listed companies' total revenue. China follows with $10.45 trillion, 24.3%. Japan is third at $2.84 trillion, then Germany at $2.32 trillion. Switzerland has only 12 companies listed, yet $0.93 trillion in revenue — entering the revenue top ten on per-company scale alone.

## 4. Top-End Concentration: The Top 50 Take a Third of All Revenue

The list's top end is even more concentrated than country totals. The top 10 companies combine for $4.90 trillion in revenue — 11.4% of the total; the top 50 combine for $14.06 trillion, or 32.7%. In other words, half the revenue comes from a tenth of the companies.

:::chart line
title: "The further down the ranking, the faster the revenue bar drops"
x: 1,10,50,100,200,300,400,500
series: Revenue ($100M)=7169.2,4019.3,1505.2,1029.8,698.2,517.5,405.5,331.7
unit: $100M
max: 7500
note: Revenue at ranks 1, 10, 50, 100, 200, 300, 400 and 500. Number 1 Amazon at $716.92 billion, number 100 China Baowu at $102.98 billion, number 500 PayPal at $33.17 billion. The steepest drops sit inside the top 100; the curve flattens afterward.
:::

From rank 1 to rank 100, the revenue bar falls from $716.9 billion to $103.0 billion — down to about a seventh. From rank 100 to rank 500, it falls only to $33.2 billion further. The distance between the head and the waist is greater than between the waist and the tail.

:::chart progress
title: "Top-100 penetration: how many of a country's companies reach the head"
items: United States=29.8; China=23.8; Germany=17.9; France=16.7; United Kingdom=14.3; South Korea=15.4; Japan=7.5
note: Penetration = the country's top-100 companies ÷ its listed companies. The US is 42/141, or 29.8%; Japan has 40 companies listed but only 3 in the top 100, a penetration of 7.5%. Ratios differ from absolute counts: China places 29 in the top 100 — second in absolute terms, but behind the US by ratio.
:::

## 5. Continents and Profitability

Grouped into continents by company country, Asia and Europe each form a bloc, while North America is mostly carried by the United States alone.

:::chart bar
title: "Listed companies by continent"
items: Asia=195; Europe=133; North America=159; South America=7; Oceania=6
unit: companies
note: Continents are mapped from the list's country column to Natural Earth's continent definitions. Russia counts as Europe, Türkiye as Europe, South Korea and Japan as Asia.
:::

Beyond counts, profitability separates countries further. US listed companies combine for $1.58 trillion in profit — a 10.2% margin; China combines for $0.59 trillion, a 5.7% margin. Per company, US firms average $109.95 billion in revenue and $11.24 billion in profit; Chinese firms average $85.61 billion in revenue and $4.84 billion in profit. The scale gap is under thirty percent; the profit gap is more than double.

:::chart bar
title: "Profit margins of listed companies, major countries"
items: United States=10.2; China=5.7; Japan=6.3; Germany=4.3; France=6.3; United Kingdom=8.9; South Korea=8.8
unit: %
note: Profit margin = the country's combined profit ÷ combined revenue. The US leads at 10.2%, China is at 5.7%, Germany at 4.3%. 34 of the 500 companies have negative profit, marked with a minus sign in the list.
:::

Profit margins are heavily shaped by industry structure. The profit-to-revenue ratios of insurance, banking and energy companies sit in a different league from retail, logistics and manufacturing. The list carries no industry field, so this article does not break it down by sector — and high or low margins should not be read directly as national competitiveness.

## 6. FAQ

<details><summary>Where does the data come from?</summary>

From the Fortune Global 500 list published by Fortune China on July 28, 2026, based on fiscal-2025 revenue. The list table was captured company by company — 500 records with rank, Chinese and English company names, revenue, profit and country. The article and the interactive map use the same snapshot.
</details>

<details><summary>Why is China 122 here when some reports say 116?</summary>

116 counts only mainland China and Hong Kong. Fortune China's country column separately tags Taiwan-region companies, bringing the total to 122. This article and the interactive map follow the list's own convention, counting Taiwan-region companies within China without a separate listing.
</details>

<details><summary>Why convert revenue and profit into hundred-millions of dollars?</summary>

The list's original unit is millions of US dollars. Displaying raw figures like 716924 hurts readability, so they are converted — 7169.2 in units of $100M. The conversion changes only the unit, not the precision or any other aspect of the figures.
</details>

<details><summary>Is the country in the list the company's headquarters country?</summary>

The list's country column assigns companies by the country or region of their headquarters. This article uses that column as-is, without reassigning by place of incorporation or revenue source.
</details>

<details><summary>Do the dots on the map correspond to company headquarters?</summary>

No. Each dot on the interactive map represents a country, positioned at the area-weighted centroid of its boundary polygon — not the capital, and not any company's headquarters coordinates. It exists only to place the country node and label. The table in this article provides the company-by-company list; the map provides the country-scale aggregate view.
</details>

<details><summary>Why do some countries have nodes but no boundary color?</summary>

The Natural Earth 110m boundary dataset does not include small states such as Singapore. Singapore has 3 listed companies; the map draws its node at fixed coordinates near the capital and leaves the boundary layer empty. The list and statistics are unaffected.
</details>

## 7. Further Reading

- [Global 500 Companies Map](/maps/world-fortune500): the mapped version of this article's data. Switch between company count and revenue scale, slide through four rank tiers, click a country for its top six listed companies.
- [Global QS University Map](/maps/world-qs-universities): another global map aggregated by country. Compare how higher education and large corporations distribute differently.
