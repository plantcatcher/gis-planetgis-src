---
slug: world-nightlight
title: Global Nighttime Lights Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-19-vizmap-world-nightlight-cover.jpg
summary: The annual composite of NASA Black Marble's VIIRS day-night band (DNB), spreading every light on Earth into one image — cities, industrial zones, gas flares at oilfields, even the fishing lamps of distant-water fleets, all woven into a web of light over a pitch-black background of land and sea. Toggle the "lights-off Earth," adjust brightness, fly to 10 regions, click 176 countries for area and data year.
link: /maps/world-nightlight/full
order: 13
date: 2026-10-19
category: Interactive Map
topics: Remote Sensing and Imagery
scope: World
tags: geography, geographic visualization, interactive map, nighttime lights, night-lights remote sensing, Black Marble, VIIRS, human activity, world geography, data visualization
---

## Introduction

**What does the Earth look like at night? This map gives the most direct answer.**

Open it and you see annual composite imagery produced by the NASA Black Marble program using the **VIIRS satellite's day-night band (DNB)**: against a pitch-black background of land and sea, the lights of cities, the glow of industrial zones, the round-the-clock flares of oil and gas fields, even the dense fish-aggregating lamps of distant-water fleets are all faithfully recorded. Brightness is not artistic processing — it is the true **mean nighttime radiance** of each pixel (nW·cm⁻²·sr⁻¹).

It is a perspective that "measures humanity by light." The brightest clusters on the map — Tokyo, the Yangtze Delta, the Pearl River Delta, the European megalopolis, the US Northeast corridor — are almost exactly where the world's population, capital and energy are densest. And the broad darkness of the Sahara, Siberia and the Australian interior is not "nobody there" — it is simply that the people there do not light up much of the land at night.

## First, the Caveats

This map carries several **qualifications that must come first**, or it is easily misread:

- **Light ≠ population, and ≠ GDP.** DNB records "light at night," and light comes from many things: urban illumination, factories, natural-gas flares, fishing lamps, even wildfires. The Ganges plain is extremely populous, yet its nighttime radiance is far below Tokyo's — because its lighting infrastructure is sparse. The string of dazzling bright spots along the Persian Gulf is in large part the flares of oilfields and gas-processing plants, not cities.
- **Brightness is affected by nature and by the algorithm.** Clouds, moon phase and polar day/night all alter the composite; the high-latitude summer "white nights" are suppressed by the algorithm in the annual composite, so Greenland, northern Europe and northern Canada reading dark does not mean there is no human activity there.
- **The data year is 2012.** By default this map uses the `VIIRS_CityLights_2012` annual composite, the stable layer on NASA GIBS. Annual layers after 2020 return errors at that WMTS endpoint, so the year is fixed at 2012 for now; it can be switched to a newer year with one constant in the config file (if GIBS opens it up). Lights from a decade ago are enough to read the long-term pattern of "where humanity has lit up the Earth."
- **National boundaries are reference only and express no sovereignty position.** Boundaries come from Natural Earth 110m (public domain), cut at the antimeridian to avoid horizontal lines spanning the whole map; Taiwan is incorporated as part of China, consistent with the rest of this site, and no disputed boundary lines are drawn.

## Features

- **True nighttime-lights imagery**: NASA Black Marble / VIIRS DNB tiles draped directly over a pure black basemap — you see the actually glowing urban light web, not abstract fills.
- **Lights-off Earth comparison**: one click hides the lights layer, leaving only national boundaries and the graticule — instantly back to an Earth "without human lamplight," the most direct contrast for where light begins and ends.
- **Brightness/opacity + light enhancement**: drag the slider to dim or brighten the overall lights; enable "增强" (enhance) to raise contrast and float faint lights out of the background.
- **10 regional presets**: global / East Asia / China / South Asia / Europe / North America / Middle East / Africa / South America / Australia — one click flies there.
- **12 light-hotspot annotations**: the Tokyo metropolitan area, the Yangtze Delta, the Pearl River Delta, Beijing-Tianjin-Hebei, the Ganges plain, the Persian Gulf, the Nile Delta, the European megalopolis, the US Northeast corridor, Mexico City, São Paulo–Rio and more — click for interpretation.
- **176 clickable countries**: hover a boundary for the country's Chinese name; click for its area and the data year.
- **Zero external dependencies in the basemap (except the lights tiles)**: boundaries and graticule are self-hosted vectors; the only external request is the NASA GIBS lights tiles.

## How to Use

1. Open the map — default is **pure black base + global nighttime lights + national boundaries**. Take in the whole first: the US East Coast, Europe, East Asia and northern India are the brightest expanses; Africa shows almost nothing beyond the Nile Delta and South Africa's cape, and the Australian interior is nearly all black.
2. Click "**关灯地球**" (lights-off Earth) in the lower left. The lights layer vanishes and the Earth becomes a dark sphere with only national boundaries — exactly what it looks like without human lamplight, and the best reference for understanding "lights = human activity." Click again to restore.
3. Click "**中国**" (China) in the presets. Flying to East Asia, three bright clusters separate cleanly — the Yangtze Delta (around Shanghai), the Pearl River Delta (Guangzhou–Hong Kong), Beijing-Tianjin-Hebei; drag westward and the lights sink quickly into the dark of the Loess Plateau and the Qinghai-Tibet Plateau, showing how concentrated China's population and economy are along the coast.
4. Click "**欧洲**" (Europe) in the presets, then turn on "**灯光增强**" (light enhancement). London–Paris–Brussels–the Ruhr–the Randstad connect into one unbroken band of light across Western Europe — one of the world's few continuous bright zones spanning multiple countries, which no single nation matches on its own.
5. Click the gold hotspot "**波斯湾**" (Persian Gulf). A considerable share of those dazzling bead-string lights along the coast are flares at oilfields and gas plants, not cities — the textbook example of "light does not equal population."

## FAQ

<details>
<summary>Q: Why is this map from 2012, not the latest?</summary>

Because in NASA GIBS's WMTS service, the `VIIRS_CityLights_2012` annual composite endpoint is stable (HTTP 200), while annual layers after 2020 return errors at the same endpoint. To avoid load failures, this map is fixed at the 2012 annual composite for now. If NASA opens newer years on that service, switching is a matter of one constant in the map's config file — and a decade's span is enough to read the long-term pattern of "where humanity has lit up the Earth."

</details>

<details>
<summary>Q: Why are some very bright places not big cities?</summary>

Because DNB's "light" has many sources. The dazzling spots along the Persian Gulf, in America's Permian Basin and in the Niger Delta come in large part from natural-gas flaring at oil and gas fields — industrial activity, not urban lighting. Likewise, certain regular patches of lights offshore are the fish-aggregating lamps of distant-water fleets. So the question to ask of this map is "why is it bright here," not "how many people are here."

</details>

<details>
<summary>Q: Why are the Arctic and Greenland so dark?</summary>

Two reasons. First, those regions are sparsely peopled and little night-lit to begin with; second, high latitudes have polar day and "white nights" in summer, and the annual-composite algorithm suppresses these non-light signals, making polar regions read dark on the map. Dark does not mean no human activity (consider the settlements of Norway and Iceland) — it is merely attenuated by the compositing strategy.

</details>

<details>
<summary>Q: Can brightness be used as a population-density or GDP map?</summary>

Not equivalently, but it can serve as a **proxy indicator**. A large literature uses nighttime lights to estimate GDP, poverty, urbanization and electricity access with decent correlation — provided you understand its biases: it misses developed areas that "have power but conserve or manage their lighting," and it mixes in non-population sources like flares and fishing lamps. This map suits reading the broad pattern of "where humanity lights up at night," not precise statistics.

</details>

<details>
<summary>Q: Why is Antarctica almost completely black, with no boundaries?</summary>

Antarctica has no permanent populated urban lights and is essentially pure black in the annual composite; moreover it belongs to no country, and Natural Earth's boundary data contains no sovereign boundaries there, so the map shows only dark area near the coastal outline. This matches reality.

</details>

## A Reading

Spread all the Earth's night lights on one map, and several things emerge that ordinary maps cannot show.

**Light gathers on coasts and river valleys — it is not spread evenly.** Nearly all of the world's brightest lights press against coastlines, river mouths and alluvial plains: America's Boston–Washington corridor, Europe's Rhine–Thames belt, East Asia's Pacific shoreline, India's Ganges plain. Bright interior regions are far rarer — the Sahara, Central Asia and the Australian interior are broad darkness. This is no accident: humanity's densest settlement and densest industry have always followed "water transport plus flat terrain plus fertile soil." Those bright lines on the map are, in essence, the Earth's habitable corridors.

**"Bright" and "populous" are two different things.** The Ganges plain holds close to a billion people, yet its nighttime radiance is far below the Tokyo metropolitan area's; the Persian Gulf coast glares on the strength of oilfield flares, not population. Conversely, northern Europe and Canada are vast and sparsely peopled but every home glows warm, with crisp nighttime outlines. So when you compare regions on this map, what you are really seeing is "the degree to which energy is converted into light" — correlated with population and with wealth, but identical to neither.

**The darkness itself is information.** The darkness of the Sahara, Siberia, the Australian interior and the Amazon marks "places where humanity has not yet remade the night sky at scale." In the language of light-pollution research these are precisely the Earth's remaining candidate dark-sky reserves. A night-lights map illuminates both the distribution of human civilization and the wilderness we have not yet touched.

Finally, the **negative space** is worth a word. On this map Africa shows only the Nile Delta, South Africa's cape and a few coastal clusters in West Africa; South America only southeastern Brazil and central Argentina; the whole of Central Asia is nearly all black. A decade on, these patterns have not fundamentally changed — the "lit-up Earth" still shines unevenly, and understanding that unevenness is the greatest value of this map.

## Related Resources

- [Global Nuclear Power Plant Distribution Map](/maps/world-nuclear): another world map that "reads humanity's energy landscape through points" — compare it with this one.
- [World Ports Distribution Map](/maps/world-ports): the coastal concentration of human activity, seen again through shipping. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
