---
slug: world-ports
title: Global Ports Distribution Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-world-ports-cover.jpg
summary: 1,081 major ports of the world spread on a single map — the size and color of each dot encodes the port's importance tier (top-tier hub down to small port, six grades). Filter by tier, search by name, browse the per-country port-count ranking. Data from the Natural Earth public dataset.
link: /maps/world-ports/full
order: 13
date: 2026-10-07
category: Interactive Map
topics: Transport and Trade
scope: World
tags: geography, geographic visualization, interactive map, world ports, ports, shipping, maritime, trade geography, data visualization
---

## Introduction

**Ports are the most honest trade dashboard on the surface of the Earth.**

Open this map and the first thing you see is strings of bright dots pressed against the coastlines — the northern Mediterranean, the US East Coast and the Great Lakes, the Japanese archipelago, northwestern Europe, China's Bohai rim and Yangtze Delta — dense as a handful of scattered sand. The interiors are almost entirely dark. Which makes sense: a port is not "wherever there is sea" — it is where sea, hinterland and cargo worth shipping all exist at once.

The **1,081 major ports** come from Natural Earth's public dataset (`ne_10m_ports`), and **the size and color of each dot is its importance tier** — not assigned arbitrarily, but taken from the dataset's own `scalerank` field (importance; the smaller the number, the more important). **Red is a top-tier hub (scalerank=3), gray a small port (scalerank=8)**, with orange, yellow, green and blue in between. That spread of color neatly divides "the few dozen genuinely big ports of the world" from "the tens of thousands of small berths" into two separate worlds.

Why does importance deserve a map of its own? Because **a port's scale is nearly synonymous with the trade standing of its city and country**. Behind a top-tier hub lie container networks, hinterland factories, the supply-chain nodes of multinationals; a small port may serve a single fishing village or a single mine. Color 1,081 ports by importance and what you are looking at is **the spatial distribution of global trade power** — not the coastlines of a geography textbook.

## Features

- **Six importance tiers**: dot radius and color follow `scalerank` in six grades (red: top-tier hub / orange: major hub / yellow: important port / green: regional port / blue: general port / gray: small port) — global giants versus local berths at a glance.
- **Tier filtering**: four buttons (all / important+ / major+ / top-tier only) — one click strips the "unimportant" ports off the map until only true global hubs remain.
- **Search by name**: type a port name (Chinese or English, case-insensitive — `Rotterdam`, `上海`, `Singapore`); search and tier filters stack, and the lower right shows the hit count in real time.
- **Per-country port-count ranking**: countries sorted by total port count (with top/major hub counts in parentheses); click any row and the map flies to that country and highlights all of its ports. The United States leads with 108 ports (24 hubs); China follows with 9 hubs.
- **Per-port details**: click any port for its **tier, country, coordinates**, plus its **display scale (natlscale)** and **official website** (699 ports have one on record); the selected port pulses with a white halo.
- **Per-country details**: click any country in the ranking (or on the map) for its **port count, hub count and six-tier distribution**, with all of its ports highlighted under the current filter.
- **Three basemaps**: satellite imagery (Esri World Imagery) / terrain hillshade (Esri World Shaded Relief) / dark pure-thematic; hub-port labels and a 20° graticule toggle independently.
- **Mobile adaptation**: the info panel collapses into a bottom drawer, tap tolerance auto-enlarges, and fingers can hit even densely packed ports.

![hp_1](https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-world-ports-hp1.jpg)

![hp_2](https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-world-ports-hp2.jpg)

## How to Use

1. Open the map — default is **satellite basemap + all 1,081 ports + global overview**. Take in the large scale first: the dense lit bands are the world's trade corridors — the Mediterranean, the US East Coast, Japan, northwestern Europe, coastal China.
2. Click "**仅顶级**" (top-tier only) in the lower left. The map clears instantly, leaving only 67 red top-tier hubs — names like Rotterdam, Singapore, Shanghai, Busan and Antwerp float to the surface. **The lifeline of global trade is really held in the hands of a few dozen ports.**
3. Type `Singapore` or `上海` in the search box on the left. Only matches remain on the map, and the upper-right detail card opens with tier, country and website. Click the ✕ next to the search box to reset.
4. Confirm in the lower-right legend that "red = top-tier hub," then click "**美国**" (United States) in the per-country ranking. The map flies to the US and highlights all 108 of its ports — a ring of red dots around the East Coast, West Coast, Gulf of Mexico and Great Lakes, the very skeleton of American trade. Then click "**中国**" (China) to see how its 9 hubs concentrate on the Bohai rim and the Yangtze Delta.
5. Switch the basemap to "**地形晕渲**" (terrain hillshade) and overlay the 20° graticule. This is where the relationship of ports to coastlines and inland terrain reads most clearly — why ports always hug river mouths and great bays becomes self-evident.

## FAQ

<details>
<summary>Q: Why do some ports have no country attribution?</summary>

Country attribution on this map comes from point-in-polygon testing against world-atlas national boundaries: a port inside a country's boundary belongs to that country, and ports spilling offshore fall back to the nearest neighbor. There are **21 ports genuinely located in mid-ocean** (offshore oil platforms, offshore terminals) that lie inside no national boundary and too far from land — they are honestly left unattributed and shown as "offshore/unattributed." That is the honest result of the data, not an omission.

</details>

<details>
<summary>Q: Why doesn't this map draw national boundaries?</summary>

The representation of world national boundaries touches on sovereignty, so this map deliberately draws none, avoiding compliance risks. The country dimension is instead expressed through "**port-count-weighted centroid**" bubbles and highlights — centroids fall within the convex hull of each country's actual ports, not at capitals or geometric centers of territory. Taiwan's ports are counted **as part of China** and are not listed separately in the ranking or highlighting.

</details>

<details>
<summary>Q: Why 1,081 — not "all the ports in the world"?</summary>

`ne_10m_ports` is a list of the **major ports** that can be shown on world maps at scales of 1:5,000,000 to 1:75,000,000 — not every berth on the planet. Large numbers of small fishing ports, industrial and mining wharves, inland river terminals, and military or dedicated terminals fall below that scale. So the reliable use of this map is **reading the geographic pattern and hierarchy of major ports** — not looking up a specific small harbor.

</details>

<details>
<summary>Q: What is the relationship between scalerank and natlscale?</summary>

The two are perfectly anticorrelated: in this extraction `scalerank` 3 (most prominent) corresponds to `natlscale` 75 (appearing only around 1:75,000,000), and `scalerank` 8 (least) to `natlscale` 5 (appearing already at 1:5,000,000). In other words, **the more important the port, the "earlier" it appears on small-scale maps** — the two fields are really two angles on the same thing; the coloring uses the former.

</details>

## A Reading

Spread 1,081 ports across one map and several things emerge that no ranking table shows.

**The lifeline of global trade is held in the hands of a few dozen ports.** The 67 top-tier hubs (red) are just 6% of the 1,081, but they are the true nodes of the container network — Rotterdam, Singapore, Shanghai, Busan, Antwerp, Los Angeles. The remaining 90-plus percent serve only regional or local trade. Sparse red dots amid dense gray ones is exactly the juxtaposition of "globalization" and "localization" at two scales: **the world is flat, but cargo is not spread evenly.**

**A country's "port count" and "hub count" are two different questions.** The US leads with 108 major ports, of which only 24 are top/major hubs; China's total is not necessarily the highest, but its 9 hubs rank second worldwide — **hub count is what represents a country's weight in global trade**. Mediterranean countries like Italy and Spain have unremarkable totals but high hub counts, because they sit squarely on the gateway of the Europe–Asia shipping route.

**Ports hug the mouths of great rivers and the doors of great bays.** Switch the basemap to terrain hillshade and it becomes obvious: top-tier hubs almost all sit at "the end of a great river" or "the doorway of a semi-enclosed sea" — the Rhine mouth (Rotterdam), the Mississippi and the Great Lakes (Houston, New York), the Yangtze and Pearl mouths (Shanghai, Guangzhou), the Persian Gulf (Dubai, with Singapore choking the Malacca Strait). **Ports are not sited for "having sea" — they are sited for a hinterland that sends cargo down and deep, silt-free shoreline.** That is why the African continent, apart from a few exceptions (Egypt's Suez, South Africa's Cape, Nigeria's Lagos), is almost entirely dark — it has sea, but lacks hinterland and deep-water coastline.

**Offshore is a port category of its own.** The red dots on the map with no country attribution, hanging isolated in mid-ocean, are offshore oil platforms and terminals. They serve no city — only energy supply chains — a reminder that the word "port" is far broader than "wharf." An honest map honestly draws these ports-that-belong-to-no-country as unattributed.

## Related Resources

- [Full Table of the World's 1,081 Major Ports](/learn/world-ports-list): the article version of this map's data. All ports in a searchable table organized by tier and country, with the port counts and hub counts of 122 countries and regions.
- [World Ports Distribution SHP Data (Natural Earth)](/downloads/world-ports-shp): the original vector data behind this map, downloadable for per-country statistics, tiered cartography and WebGIS overlay. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
