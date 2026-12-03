---
slug: world-developed-countries
title: The World Map of Developed Economies
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-03-vizmap-world-developed-countries-cover.jpg
summary: How many developed countries are there? The answer depends on whom you ask. The IMF says 43 economies, the World Bank only sorts countries into four income brackets, and the UN keeps its own list of 43 least developed countries. This map layers all three official frameworks onto one world map, annotating per-capita GNI for each of 193 economies — and can isolate the 24 countries that "passed the high-income line yet don't count as developed."
link: /maps/world-developed-countries/full
order: 117
date: 2026-12-03
category: Interactive Map
topics: Cities and Economy
scope: World
tags: developed countries, developing countries, least developed countries, high-income countries, World Bank, IMF, per-capita GNI, income groups, list of developed countries, geographic visualization, world, interactive map, choropleth
---

## Introduction

The term "developed country" is used every day, but it has no unified definition. The International Monetary Fund draws its list by economic structure, the World Bank draws a line by per-capita income, and the United Nations keeps a separate list of least developed countries. Three frameworks, three different answers.

This map puts all three frameworks into one world map. Each of 193 economies can be queried for its IMF classification, its World Bank income bracket, its membership in the UN least-developed list, plus per-capita GNI, population and GDP.

By the IMF's October 2026 list, the world has 43 advanced economies. Hong Kong (China), Macao (China) and Taiwan (China) are listed by the IMF as separate economies, and Puerto Rico is a self-governing commonwealth of the United States. In line with the Chinese position, this map merges the first three into China and Puerto Rico into the United States — on a sovereign-state basis, the count is 39.

Those 39 countries generate 58.2% of global GDP on just 13.2% of the world's population — about 1.08 billion people combined. The other 87% of humanity shares the remaining 42%.

The World Bank ignores structure and looks only at gross national income per capita. The FY2027 standard effective July 1, 2026 sets the high-income threshold at $14,375. By that line, the world has 63 high-income economies — 24 more than the IMF's advanced list.

Those 24 countries are the most interesting part of this map. Qatar's per-capita GNI is $74,330, Saudi Arabia's $36,070, Poland's $25,520, Russia's $15,960. All of them crossed the high-income line; none of them is on the IMF's advanced list.

## Features

- **Four switchable frameworks**: the IMF binary (advanced / emerging and developing), the World Bank's four income brackets, the UN least-developed list, and the divergent high-income-but-not-advanced countries. The bottom slider and the left buttons stay in sync.
- **Country fills recompute with the framework**. Under the IMF framework advanced economies are gold and the rest cyan; under the World Bank framework the four brackets step from gold to deep blue; under the divergence framework only those 24 countries light up.
- **The left catalog regroups by the current framework**: two groups under IMF, four under the World Bank, only 24 countries under divergence — sorted within groups by per-capita GNI descending.
- **Ring nodes scale by the square root of GDP**, showing at a glance the two giant economies of the US and China, and the size gaps among Europe's small countries.
- **Click any country for its detail card**: IMF classification, World Bank bracket and threshold, UN membership, per-capita GNI with its actual year, and the country's share of world population and GDP.
- **Divergent countries are auto-annotated with the explanation**: the World Bank looks only at income, while the IMF also weighs industrial structure, export diversification and financial integration.
- **Continent filter and live search**: supports Chinese names, English names and ISO three-letter codes.
- **Three basemaps**: dark no-basemap, Esri satellite imagery; the country fills, size nodes and country labels can each be switched off independently.
- **Countries with lagging data are labeled with their actual year**: Liechtenstein's per-capita GNI is a 2009 value, Eritrea's 2011, Cuba's 2019.

## How to Use

1. Open the map — default is the IMF binary framework. Gold marks the 39 advanced economies, cyan the emerging-market and developing economies.
2. Read the top banner: 39 countries hold 58.2% of world GDP and 13.2% of population. Switch to the World Bank's four brackets and the banner changes to 63 high-income economies holding 64.5% of GDP.
3. Click "分歧国家" (divergent countries) on the left, and only 24 lit points remain on the map: 7 in Asia, 7 in North America, 4 in Europe, 3 in South America, 2 in Oceania, 1 in Africa.
4. Click Saudi Arabia. The detail card explains: per-capita GNI $36,070, high-income for the World Bank, still emerging-and-developing for the IMF.
5. Click "最不发达" (least developed) on the left and all 43 countries light up: 32 in Africa, 7 in Asia, Haiti, and 3 Pacific island states.
6. Search "中国" (China). The detail card shows per-capita GNI of $14,230 — upper-middle income, $145 short of the high-income threshold.
7. Use the continent dropdown to filter — say, only the 31 advanced economies of Europe.
8. Use the gear at upper right to switch to satellite imagery, or turn off country fills to see only the nodes.

## FAQ

<details><summary>So how many developed countries are there, really?</summary>

There is no unified answer. The IMF's October 2026 list has 43 advanced economies — the most-cited list of all. The World Bank has no "developed" category; it only sorts economies into four brackets by per-capita GNI, with 63 in the high-income bracket. The UN Development Programme uses the Human Development Index in four groups, with 81 countries in the very-high group — yet another framework.

This map uses the IMF list for the "advanced / developing" binary while presenting the World Bank and UN frameworks side by side, letting the disagreements show themselves.
</details>

<details><summary>Why does the map say 39 when the IMF says 43?</summary>

The IMF counts "economies," not "countries." Among the 43 are Hong Kong (China), Macao (China) and Taiwan (China), plus Puerto Rico, a self-governing commonwealth of the United States. In line with the Chinese position, this map merges Hong Kong, Macao and Taiwan into China and Puerto Rico into the United States — on a sovereign-state basis, 39.

China as a whole belongs to the emerging-market and developing economies in the IMF list. The detail cards keep the note: Hong Kong (China), Macao (China) and Taiwan (China) are listed by the IMF separately as advanced economies — that is an economy-level classification, not a country-level one.
</details>

<details><summary>Saudi Arabia and the UAE have such high per-capita incomes — why don't they count as developed?</summary>

Because "high-income" and "developed" are two different concepts. The World Bank's four-bracket classification uses exactly one indicator: gross national income per capita. Cross $14,375 and you are high-income.

The IMF's advanced list additionally weighs whether the industrial structure is diversified, whether exports are spread across sectors, and whether the economy is deeply integrated into the global financial system. High per-capita income propped up by oil, minerals, tourism or offshore finance is usually not enough for that list.

Among the 24 divergent countries this map isolates, six are Gulf oil producers: Qatar, the UAE, Kuwait, Saudi Arabia, Bahrain and Oman. Add Brunei and Trinidad and Tobago, and resource-based economies account for a third of the group.
</details>

<details><summary>Poland, Hungary and Romania are EU members — how are they not developed either?</summary>

The World Bank classes them as high-income; the IMF still counts them as emerging-market and developing economies. The list measures the maturity of economic structure, not just income level. All three are transition economies that joined the EU in or after 2004, and their industrial upgrading is still in progress.

Similar cases include Chile, Uruguay, Panama and Costa Rica — all past the high-income line in per-capita GNI, all still in the IMF's developing group.
</details>

<details><summary>Why is Russia marked high-income yet colored cyan on the map?</summary>

Two frameworks disagreeing. The World Bank lists Russia as high-income on 2025 per-capita GNI of $15,960; the IMF classes it as an emerging-market and developing economy. So under the IMF framework it is cyan, and under the divergence framework it lights up.

There are 24 such "high-income but not advanced" countries in total; Russia is the most populous of them.
</details>

<details><summary>Tuvalu's per-capita GNI is $9,780 — why is it still a least developed country?</summary>

Because least-developed status is not decided by income alone. The UN Committee for Development Policy uses three criteria: per-capita income, a human assets index (health and education), and an economic and environmental vulnerability index. Meeting two of the three can qualify a country.

Tuvalu has fewer than ten thousand people, its territory is an atoll with a highest elevation of 4.6 meters, and its economy depends heavily on foreign aid and fishing-license revenue. Income passes; vulnerability fails by a wide margin. The list measures "most vulnerable," not "poorest."

Conversely, Bangladesh has per-capita GNI of only $2,840 and is not scheduled to graduate until 2029. Low income is only one of the three criteria.
</details>

<details><summary>Why is some countries' data from 2009?</summary>

In the World Bank's WDI, a few countries' latest data lags by years. Liechtenstein's $116,380 is a 2009 value, Eritrea's $650 is from 2011, South Sudan's $1,050 from 2015, Cuba's $9,010 from 2019.

This map labels the actual year directly — no estimation, and they are not dropped from the rankings either. In sorting, these countries go to the end of their group, so decade-old exchange-rate values cannot claim the top spots.
</details>

<details><summary>Does the least-developed list change?</summary>

Yes. The UN reviews it every three years, and countries that meet the criteria can "graduate." On November 24, 2026 Laos graduated, cutting the list from 44 to 43 — the first Southeast Asian country, and the ninth worldwide, to graduate.

Next, the Solomon Islands is scheduled for 2027; Cambodia, Senegal, Bangladesh and Nepal for 2029. After graduation these countries lose duty-free, quota-free market access.

Since the list was created in 1971, nine countries have graduated: Botswana, Cabo Verde, the Maldives, Samoa, Equatorial Guinea, Vanuatu, Bhutan, São Tomé and Príncipe, and Laos.
</details>

<details><summary>How far is China from high-income status?</summary>

By the World Bank's FY2027 standard, the high-income threshold is $14,375. China's 2025 per-capita GNI is $14,230 — short by $145, about 1%.

This is not the first time China has hugged the line. In 2024 per-capita GNI was $13,660 against a threshold of $13,935 — a gap of $275. The gap is closing but not yet crossed.

Once crossed, China enters the high-income group — yet it still won't be listed by the IMF as an advanced economy. The two lists have different gates: one is an income line, the other a judgment of structure.
</details>

## A Reading

Layer the three frameworks together and the first thing you see is what the word "developed" is really worth.

Thirty-nine countries, 1.08 billion people — 13.2% of world population taking home 58.2% of GDP. Per-capita output more than four times the global average. The club's membership grew from twenty-something in the 1990s to today's 39 — barely a dozen additions in three decades, most of them European.

The second thing you see is the 24 countries "one step short." Their per-capita income has crossed the high-income line, yet they remain outside the advanced list. The six Gulf states ride oil and gas; Poland, Hungary and Romania ride transferred European manufacturing; Chile and Uruguay ride minerals and agriculture; Panama rides a canal and finance. Income can be pulled up by a single industry — structure cannot.

The third sight is the 43 least developed countries. 1.21 billion people — 14.8% of world population producing just 1.4% of GDP. Their population is 1.1 times that of the advanced countries, their output one-fortieth. Africa accounts for 32 of them, Asia 7, plus Haiti and 3 Pacific island states.

Tuvalu is the most anomalous entry on that list. Per-capita GNI of $9,780 — more than triple India's — yet still least developed. Its territory tops out at 4.6 meters and its population is under ten thousand. The UN measures vulnerability, not income.

China sits between the two tables: per-capita GNI of $14,230, $145 short of the high-income line, and still a developing economy in the IMF's framework. Crossing the income line takes a single year of growth; entering the advanced list takes something else entirely.

## Further Reading

- [How Many Developed Countries Are There? Three Official Lists, Three Answers](/learn/how-many-developed-countries): the article version of this map's data. The three frameworks compared country by country, the 24 "high-income but not developed" countries unpacked, China's distance to the high-income line computed — with three charts.
- [The 0.800 Line: In 35 Years, Only China Climbed from Low to Very High Human Development](/learn/hdi-0800-line): the UN Development Programme's other classification, composing HDI from health, education and income — a cross-reference to this map's income framework.
- [Global Very-High Human Development Catch-up Map](/maps/world-hdi-catchup): the world map of the four HDI tiers, replayable year by year from 1990 to 2025.
- [Global QS University Map](/maps/world-qs-universities): another global choropleth tiered by country, on the national distribution of higher-education resources.
- [2025 Global Rocket Launch Country Ranking](/maps/world-rocket-launch-ranking): the same advanced-versus-developing gap, seen through space-launch capability.
- [McDonald's Global Distribution Map](/maps/world-mcdonalds): a commercial-geography view of the developed world — store density coincides strongly with per-capita income.

(Note: the map interface itself is in Chinese.)
