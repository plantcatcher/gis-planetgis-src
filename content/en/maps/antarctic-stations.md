---
slug: antarctic-stations
title: Antarctic Research Stations Distribution Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-22-vizmap-antarctic-stations-cover.jpg
summary: All 114 research stations, camps and refuge huts from the COMNAP Antarctic Facilities master list placed on a single Antarctic polar stereographic projection (EPSG:3031): color marks the operating nation, size and outline distinguish year-round from summer-only stations, and a golden dashed circle traces the 60°S boundary where the Antarctic Treaty applies. Filter by geographic sector, season and operating status, search station names in Chinese or English, click a country ranking to fly to all of its stations, and per station read elevation, year established, peak population and distance to the South Pole.
link: /maps/antarctic-stations/full
order: 75
date: 2026-10-22
category: Interactive Map
topics: Polar and Scientific Research
scope: World
tags: geography, geographic visualization, interactive map, Antarctica, research stations, polar, Antarctic Treaty, ice sheet, data visualization
---

## Introduction

**Spread 114 Antarctic facilities across a disc centered on the pole, and "who is in Antarctica" becomes remarkably legible.**

31 countries maintain 114 research facilities on the Antarctic continent and surrounding islands: 83 stations, 10 camps, 8 refuge huts, 7 airfield camps, 3 laboratories and 3 depots. Of these, **only 44 are staffed through the winter** — the remaining 70 open only in the austral summer (November to March).

:::chart stack
title: Composition of the 114 Antarctic facilities by type
items: Stations=83; Camps=10; Refuge huts=8; Airfield camps=7; Laboratories=3; Depots=3
note: Of which 44 are year-round stations and 70 are summer facilities. Source: COMNAP Antarctic Facilities list v3.5.0; permanently decommissioned stations not included.
:::

This map draws them all on the same top-down view in **Antarctic polar stereographic projection (EPSG:3031)** — the South Pole at the exact center of the disc, no latitude stretched out of shape.

The first layer of information is **color**: each color is one operating nation. Chile leads with 14 facilities, Argentina has 13, Russia 11 — these three concentrate the most facilities around the Antarctic Peninsula and the South Shetland Islands, the corner closest to South America with the mildest climate. The United States has only 7 facilities, yet one of them is **McMurdo Station, peaking at 1,200 people** — a single station the size of dozens of summer camps. China's 6 facilities follow the line "Great Wall – Zhongshan – Taishan – Kunlun – Qinling", stretching from King George Island all the way to Dome A.

The second layer is **shape**: large circles are year-round stations, small circles summer facilities, dashed circles temporarily closed. Switch the filter to "year-round" and the map instantly shrinks to 44 dots — dense along the coasts, while **the interior ice sheet keeps only a few lonely lighthouses: Vostok, Concordia, Dome Fuji, and Kunlun Station at 4,087 m on the highest point of the Antarctic ice sheet**.

The third layer is the **golden dashed circle**: 60°S, the boundary of the Antarctic Treaty's application. Only one station lies outside it — Macquarie Island, operated by Australia, the only station on the map not bound by the Treaty.

## First, the Ground Rules

This station list comes from the **COMNAP (Council of Managers of National Antarctic Programs) Antarctic Facilities master list v3.5.0**, self-reported by member states' Antarctic programs, and includes only facilities whose status is "open" or "temporarily closed". **Permanently decommissioned historic stations are absent** — America's Little America, Australia's Wilkes, India's Dakshin Gangotri all closed long ago and do not appear. So this map answers "who maintains what in Antarctica now", not "who has been to Antarctica in history".

Coordinates, year established, elevation and peak population are COMNAP's original fields; this map only adds Chinese names, geographic sectors and one-line siting descriptions. Some fields are missing: 17 facilities have no year established, 21 have no peak population — mostly small camps and depots; the interface shows missing values as "—" rather than 0.

Two projection-related notes: Web Mercator is undefined south of 85.05°S, so any map built on it cannot draw Amundsen–Scott South Pole Station; this map therefore adopts the **Antarctic polar stereographic projection** throughout, with Esri's Antarctic imagery tile service — native to EPSG:3031 — as the basemap, so imagery and vector coastlines align naturally. Per Article IV of the Antarctic Treaty, **no territorial claims are drawn** — positions are expressed only through seas, ice shelves and feature names.

## Features

- **EPSG:3031 polar stereographic projection**: a conformal top-down view centered on the South Pole, capable of drawing the pole station at 89.98°S; custom Canvas renderer, dependent on no Mercator map library.
- **Nation coloring**: one color per operator among 31 nations — around dense King George Island you can count seven or eight countries' stations at once; the ranking bar sorts by facility count, with year-round numbers in parentheses.
- **Three shape classes**: large solid circle = year-round station, small solid circle = summer facility, dashed circle = temporarily closed; the selected station gets a white pulsing ring.
- **Geographic sector filter**: Antarctic Peninsula, Ross Sea, East Antarctic Indian Ocean coast, interior ice sheet, Wilkes–Adélie, Weddell Sea, West Antarctica and sub-Antarctic — eight sectors switchable in one click.
- **Season and status filter**: year-round / summer / include-temporarily-closed combinations — see which stations remain when you ask "who is still there in winter".
- **Chinese/English search**: matches station names, countries and siting descriptions — searching "昆仑" or "McMurdo" both land you there.
- **Per-station detail card**: type, year established, elevation, peak population, energy type, great-circle distance to the South Pole, plus a one-line description of the site.
- **Per-nation detail card**: facility count, year-round count, total population, largest station, earliest year established and sector composition — the map flies to all of that country's stations in sync.
- **Three basemaps**: Esri Antarctic satellite imagery (native EPSG:3031 tiles) / ice-sheet vector (bright land, pale-blue ice shelves) / dark thematic-only; place-name labels and graticule toggle independently.
- **Automatic label decluttering**: at low zoom a dozen King George Island stations crowd into a single pixel, so the renderer applies screen-space repulsion, and hit-testing uses the same coordinates.
- **Mobile adaptation**: the info panel collapses into a bottom drawer, the layer panel folds away, pinch-zoom and one-finger drag both supported.

## How to Use

1. The map opens on **ice-sheet vector basemap + all 114 facilities + whole-continent view**. Take in the overall structure first: stations hug the coasts almost without exception, while the interior ice sheet is a blank — **a continental ice sheet averaging -50°C a year and nearly 3,000 m thick, where ordinary footsteps are rare**.
2. Click **"year-round"**. The 70 summer facilities go dark at once, leaving 44 dots: densest around the Antarctic Peninsula coast and Ross Island, while inland only Vostok, Concordia, Dome Fuji, Kunlun and Amundsen–Scott remain as "lighthouses". **The distribution of year-round stations is the true map of each nation's polar capability.**
3. Click **"China"** in the ranking on the left. The map flies to a view spanning the Great Wall, Zhongshan, Taishan, Kunlun and Qinling stations plus the sled airfield camp — from King George Island on the Antarctic Peninsula, around half the continent, all the way to Dome A. This is the world's only complete traverse route "from sea to the highest point of the ice sheet".
4. Switch the basemap to **"satellite imagery"**. The Ross Ice Shelf is a single cracked white slab bigger than all of France; the Ronne–Filchner Ice Shelf hides inside the Weddell Sea; the Antarctic Peninsula points at South America like a finger. Ice shelves are not land — they are floating ice, but hundreds of meters thick.
5. Search **"Amundsen"** and open the South Pole station. The detail card tells you its recorded coordinates sit less than 2 km from the geographic South Pole, at 2,830 m elevation — and why it must be constantly re-surveyed: **the ice sheet itself flows seaward about 10 meters a year, and the station rides with the ice**.

## FAQ

<details>
<summary>Q: Why this "looking straight down" projection instead of a normal world-map projection?</summary>

Because the South Pole station (89.98°S) is undefined in Web Mercator — Mercator covers only between 85.05°N and 85.05°S, so no online map built on it can draw the pole. Polar stereographic projection centers the projection on the pole with no blind spot at any latitude, and from this viewpoint the Antarctic continent shows its true circular outline, meridians radiate and parallels form concentric circles — the standard choice for polar cartography (Esri's Antarctic imagery service is itself EPSG:3031). The stretched-out band Antarctica becomes on ordinary world maps is precisely a product of Mercator's high-latitude distortion.

</details>

<details>
<summary>Q: Which country has the strongest Antarctic "presence" on the map?</summary>

Two different measures. By **facility count**, Chile (14), Argentina (13) and Russia (11) take the top three — the first two concentrate heavily on the Antarctic Peninsula and South Shetlands nearest their own territory. By **scale and depth**, the United States fields the strongest logistics system through McMurdo (peaking at ~1,200 people), the South Pole station and facilities like Wilkins/Palmer; **China's distinction is depth** — Kunlun Station sits on Dome A at 4,087 m, the highest point of the Antarctic ice sheet and the internationally recognized "holy grail" for ice-core science.

</details>

<details>
<summary>Q: Can you build on ice shelves? Why does Halley VI keep moving house?</summary>

Yes, and there is precedent — but it is exhausting. Britain's Halley VI stands on the Brunt Ice Shelf, which flows seaward and extends outward every year, eventually carrying the station toward the edge where it would calve into the sea; Halley has been rebuilt six times in its history, and the current sixth generation is a modular design with **hydraulic jacking plus ski towing** that can be relocated wholesale. When large cracks opened in the shelf in 2016–2017, the British Antarctic Survey urgently moved the entire station 23 km. Its coordinates here come from COMNAP-reported positions; ice-shelf motion can cause the actual location to drift from the map.

</details>

<details>
<summary>Q: Why is Macquarie Island station (upper left, or found by search) specially annotated?</summary>

Macquarie Island sits at 54.5°S — **north of the 60°S line where the Antarctic Treaty applies**, the line drawn by the golden dashed circle on the map. This Australian year-round station is administratively outside the Antarctic Treaty system, but geographically and scientifically it belongs to sub-Antarctic research, so this map includes it and marks it clearly in its detail card. By the same logic, sub-Antarctic islands such as South Georgia and Kerguelen show no stations — their sovereignty and research administration run under a different framework.

</details>

<details>
<summary>Q: What does "temporarily closed" mean?</summary>

The 11 facilities COMNAP marks as Temporarily Closed are mostly unmanned due to seasonal maintenance, extreme weather, logistics adjustments or equipment upgrades. They have not been abandoned — the operating nations still plan to resume use; Japan's Mizuho and Asuka stations and Sweden's Wasa, for example, typically reopen only during specific expeditions or major ice-core projects. On the map they are drawn as dashed circles to avoid confusion with active facilities.

</details>

<details>
<summary>Q: What can this data be used for — and not used for?</summary>

Suitable for: reading the geographic pattern of Antarctic research, the relative scale of national investment, the layering of coastal versus inland stations, teaching and science outreach. Not suitable for: navigation, precise site analysis, or the latest personnel status of any station — COMNAP data is self-reported by member states and updated annually, and individual coordinates (especially ice-shelf stations) drift; for polar research programs, defer to the latest announcements of national Antarctic agencies and SCAR.

</details>

## A Reading

Place 114 dots on a disc centered on the pole, and Antarctica's geopolitical pattern emerges on its own.

**"Closest to home" is still the first law of Antarctic siting.** Chile and Argentina hold 27 facilities between them, nearly all squeezed within a 300 km radius at the tip of the Antarctic Peninsula — two hours by military aircraft from Punta Arenas. Russia's 11 stations line up from Bellingshausen to Vostok, a continuation of the Soviet-era "all-longitude transect" legacy; Australia's 4 main year-round stations all face the Indian Ocean side, most convenient from the port of Hobart. **Antarctica has no "territory", but it has radii of influence — and the origin of each radius is the home country's ports and airports.**

**The few "lighthouses" of the interior ice sheet are the second tier of Antarctic competition.** Coastal stations solve "presence"; inland stations solve "science": ice cores record 800,000 years of atmospheric composition, so Dome A, Dome C and Vostok became the three sanctuaries of deep ice-core drilling. Kunlun Station's Dome A is the ice sheet's highest point and the most promising site for the oldest ice core (possibly beyond 1.5 million years); Concordia's European team regularly measures some of the lowest extreme temperatures on Earth. **Wintering at -70°C above 3,000 m is not a surveying contest — it is life-support engineering.**

**The year-round roster is more honest than any Antarctic declaration.** Of the 44 year-round sites, 20 belong to the five veteran Antarctic nations — Chile, Argentina, Russia, Australia and the United States; Germany's Neumayer III, South Africa's SANAE IV, India's Bharati and Maitri, Korea's Jang Bogo and Japan's Syowa form the second tier; China enters the first-tier sequence with Great Wall, Zhongshan and Qinling. **Nearly every member the Antarctic Treaty admitted after 1985 started with "one summer station"** — Turkey's 2019 container camp is the most recent example.

Worth saying last is **the crosshair at the center of the disc**. The geographic South Pole has no land, no resources, no strategic passage, yet since the 1957 International Geophysical Year humanity has maintained a continuous presence there for over sixty years. **Antarctica is the only continent on Earth that "belongs to science alone" — the 114 dots on this map are the current concrete shape of that consensus.**

## Related Resources

- [COMNAP Antarctic Facilities official page](https://www.comnap.aq/facilities): the official publication channel of the Antarctic facilities list — this map's data source.
