---
slug: world-fortune500
title: Global Fortune 500 Companies Atlas
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-02-vizmap-world-fortune500-cover.jpg
summary: A world atlas of big companies with switchable ranking lenses — the 2026 Fortune Global 500, 500 companies, 35 countries. Slice it by company count or by revenue, across four tiers — all 500, top 200, top 100, top 50 — and watch how the geography of the world's largest corporations shifts with each lens.
link: /maps/world-fortune500/full
order: 115
date: 2026-12-02
category: Interactive Map
topics: Economic Geography
scope: World
tags: Fortune Global 500, Global 500, company distribution, headquarters economy, revenue, United States, China, Japan, economic geography, geographic visualization, world, interactive map, choropleth
---

## Introduction

The Fortune Global 500 ranks the world's companies by revenue, and the list itself is a map of world economic power. Assign each company's headquarters to its home country, and you can see where big corporations concentrate.

This map is built on the 2026 edition. The list is based on fiscal-2025 revenue; the 500 companies combine for about $43.1 trillion, more than a third of global GDP. The cutoff for entry is $33.2 billion. Amazon tops the list with $716.9 billion in revenue, ending Walmart's twelve-year run at number one; Walmart slips to second, with China's State Grid in third.

By country, the United States has 141 companies, China 122, and Japan 40 — together 61% of the list. Fortune China's country column already merges Taiwan-region companies into China, and this map adopts that treatment as-is, without re-merging. Companies from 35 countries made the list.

Each country carries a teal ring node on the map. The larger the ring, the higher the value under the current lens. Border shading deepens with the value, from a dark blue close to the background up through teal — only the leading countries reach gold. Large countries are not flooded with saturated color; the visual weight stays on the nodes.

## Features

- **Dual metrics**: company count and revenue scale. The same list, seen from a different angle — country rankings change noticeably.
- **Four rank tiers**: all 500, top 200, top 100, top 50. The bottom slider and the left-side buttons stay in sync.
- **Rankings re-sort with the lens**: the left directory orders by the current metric, showing country, value, continent, total listed companies, and top-100 count.
- **Ring nodes scale by square root of the value**. Quadruple the value and the radius only doubles, so leading countries don't monopolize the view.
- **Click a country for details**: global rank, listed companies, total revenue, total profit, average revenue, four bars for the four tiers, and the country's top six companies.
- **Continent filter**: Asia, Europe, North America, South America, Oceania.
- **Live search**: supports Chinese names, English names, and country codes.
- **Three basemaps**: dark (no basemap), Esri satellite imagery, Esri terrain relief; the country choropleth and labels can each be turned off independently.

## How to Use

1. Open the fullscreen map; it starts at "Company count + All 500". The United States (141), China (122), and Japan (40) lead the ranking.
2. Click "Revenue" on the left and the ranking re-sorts. The United States still leads with $15.5 trillion in combined revenue, China is second at $10.45 trillion — and third place goes to Japan rather than Germany.
3. Now click "Top 100". By count the ranking becomes the United States 42, China 29, Germany 5; by revenue it becomes the United States $9.95 trillion, China $5.29 trillion, Germany $0.93 trillion.
4. Compare the two lenses. Japan has 40 companies on the list but only 3 in the top 100; Germany has 28 on the list and 5 in the top 100. Scale and top-end depth are two different things.
5. Click a ring node on the map or a country row on the left to open its detail card. The four bars at the bottom of the card correspond to the four tiers; the white frame marks the current one.
6. Use the continent filter or the search box to locate a country. Search supports English — try typing `Germany` or `us`.
7. The gear icon in the upper right switches basemaps. Under satellite imagery, consider turning off the country choropleth so the color fills don't cover the terrain.

## FAQ

<details><summary>Where does the data come from?</summary>

The data comes from the Fortune Global 500 list published by Fortune China on July 28, 2026, based on fiscal-2025 revenue. The list table was captured company by company — 500 records in total, including rank, company names in Chinese and English, revenue, profit, and country. The raw snapshot and build scripts are kept in the project's `_g/` directory and are reproducible.
</details>

<details><summary>Why is China 122 when some reports say 116?</summary>

116 refers to companies from mainland China and Hong Kong. Fortune China's country column separately marks Taiwan-region companies, and the two add up to 122. This map follows Fortune's merged treatment, counting Taiwan-region companies within China rather than listing them separately. China's top six companies in the detail card are ordered under the same treatment.
</details>

<details><summary>What are the units of revenue and profit?</summary>

The list's original unit is millions of US dollars. The detail cards display amounts as billions or trillions of dollars depending on magnitude. For example, Amazon's revenue of $716,924 million is displayed as $716.9 billion. The 141 US companies combine for $15.5 trillion in revenue.
</details>

<details><summary>Does the top-100 tier contain exactly 100 companies?</summary>

The Fortune Global 500 takes companies strictly by rank, with no ties. The top 100 is exactly 100 companies, the top 50 exactly 50. This differs from the QS university rankings, where tied ranks push the in-tier count slightly above the cutoff. The "100" in the left-hand statistics is the number of listed companies, not the list's threshold.
</details>

<details><summary>Are the dots on the map company headquarters?</summary>

No. Each dot represents a country, positioned at the area-weighted centroid of its border polygon — not a capital, and not any company's headquarters coordinates. It exists only to place the country node and label. According to Fortune's official statistics, the 500 companies are spread across 242 cities in 35 countries; this map does not break down to the city level.
</details>

<details><summary>Why do some countries have a node but no border coloring?</summary>

The Natural Earth 110m border dataset does not include small countries such as Singapore. Singapore has 3 listed companies; its representative point is drawn at fixed coordinates near the capital, and the border layer is left empty. The node and the ranking data are unaffected.
</details>

<details><summary>How is the ring node size calculated?</summary>

First the value is normalized to 0–1 by the maximum under the current lens, then square-rooted and scaled by a coefficient. Quadruple the value and the radius only doubles. This keeps node area proportional to the value, so switching between company count and revenue doesn't blow the nodes out of proportion across magnitudes.
</details>

## A Reading

Lay the 35 countries out across the four tiers, and three distinct big-company geographies emerge.

The United States leads across the board. 141 companies on the full list with $15.5 trillion in revenue; 42 in the top 100 with $9.95 trillion; 26 in the top 50. It ranks first in all three lenses — and by a comfortable margin. The profit gap is even more striking: US companies take in about $1.58 trillion in combined profit, 47% of the entire list.

China's scale has arrived. 122 companies listed, $10.45 trillion in revenue — second in both measures. But average revenue per company is about $85.6 billion, below the US figure of $109.95 billion, and average profit of about $4.5 billion is only 40% of the US companies' $11.24 billion. With 29 in the top 100 and 13 in the top 50, the depth at the top is closing in — profitability still is not.

Japan and Germany are another shape. Japan has 40 companies listed with $2.84 trillion in revenue, yet only 3 in the top 100 with $0.61 trillion. Germany has 28 listed, 5 in the top 100, $0.93 trillion — a heavier concentration at the top than Japan. The United Kingdom (21) and France (24) trail Germany in count, with 3 and 4 in the top 100 respectively — a similar structure.

One more group of countries deserves attention. Switzerland has only 12 companies listed yet ranks near the top of the revenue board; South Korea has 13, worth $1 trillion in revenue. Few companies, but big ones. India has 10 listed and zero in the top 50 — a contrast with China's 13. Watching how the count ranking and the revenue ranking reshuffle tells you more than any single list.

## Further Reading

- [2026 Fortune Global 500: The Complete List](/learn/fortune-global-500-list): the data draft behind this map. All 500 companies listed one by one with Chinese and English names, country, revenue and profit, searchable; includes the 35-country breakdown and seven charts.
- [Global QS Universities Map](/maps/world-qs-universities): another country-aggregated world atlas, with six switchable rank tiers. Compare how two kinds of resources — higher education and large corporations — are distributed differently.
