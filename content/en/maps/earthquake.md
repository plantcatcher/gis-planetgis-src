---
slug: earthquake
title: Global Real-Time Earthquake Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-18-vizmap-earthquake-cover.png
summary: Data from the USGS real-time earthquake catalog, auto-refreshing every 60 seconds. Dot size and color scale with magnitude — blue for microquakes, yellow for moderate ones, orange for strong, red for major earthquakes. Switch among four time windows (1 hour / 24 hours / 7 days / 30 days) and magnitude thresholds, click any epicenter for magnitude, depth, time and coordinates, and browse recent earthquakes in a reverse-chronological list on the right.
link: /maps/earthquake/full
order: 73
date: 2026-10-18
category: Interactive Map
topics: Geological Hazards
scope: World
tags: earthquakes, real-time map, interactive map, USGS, geological hazards, magnitude, data visualization, world geography
---

## Introduction

**The boundaries between Earth's tectonic plates are cracks that never rest.**

Open this map and what you see are **earthquakes happening right now** — not the statistics of some year or some single event, but every epicenter recorded by the USGS real-time catalog over the recent period. **The bigger and redder the dot, the higher the magnitude**: blue is the microquake that happens almost daily and nobody feels, yellow is a moderate quake, orange is a strong one that can wake people from sleep, and red is a destructive M6+ major earthquake that global media will relay.

This map's greatest feature comes down to one word: **live**. It **pulls the latest data from the USGS every 60 seconds** — you never refresh the page, yet the world keeps moving on the map: new epicenters pop up, old ones sink to the bottom of the list. **Whenever the Earth shudders, this map tells you.** (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## Features

- **Four time windows**: past 1 hour / 24 hours / 7 days / 30 days, switchable with one click — from "what just shook" to "the full picture of a month's global seismicity". Switching re-fetches the corresponding USGS catalog feed.
- **Five magnitude thresholds**: all / ≥1 / ≥2.5 / ≥4.5 / ≥6. To see the world's destructive earthquakes, pull it to ≥6 — what remains on the map are the few genuinely worth watching.
- **Magnitude-colored, glowing dots**: color and radius both scale with magnitude (blue → yellow → orange → red), with a soft halo, so hypocenters stand out at a glance on the dark basemap.
- **Recent earthquake list**: the right panel (a bottom drawer on mobile) lists the latest 40 events in reverse chronological order; click any entry and the map flies to that epicenter and expands its details.
- **Per-event details**: click an epicenter for magnitude, depth, occurrence time (absolute + relative), latitude/longitude, and magnitude type. Tsunami flags are highlighted in red, with a direct link to the USGS event page.
- **Three basemaps + graticule**: satellite imagery (Esri, auto-darkened) / terrain relief / dark (no basemap), with an optional 30° latitude-longitude grid. Dark is the default, best suited to the live-seismicity feel.
- **Auto-refresh toggle**: on by default, refreshing every 60 seconds; turn it off manually to freeze a moment and study it at leisure.

## How to Use

1. The map opens with the **dark basemap + past 24 hours + all magnitudes**. First read the color structure: along the circum-Pacific belt (Japan, Indonesia, Chile, Alaska) the red and yellow dots are densest — that is where 90% of the world's earthquakes are born.
2. Pull the **magnitude threshold to ≥4.5**. Most blue dots vanish instantly; what remains are the moderate-and-stronger earthquakes of the past day that people can clearly feel, and the distribution becomes clear at once.
3. Click the **"1小时" (1 hour)** time window. The map empties by half — the Earth quakes every minute on average, but the "worth watching" events in a single hour often number in single digits.
4. Click the **latest entry in the right-hand list** (or any red dot on the map). The detail card expands: magnitude, depth, time, coordinates at a glance; the "在 USGS 查看事件详情" (view event details on USGS) link at the bottom leads to the original archive with waveforms, stations, and historical context.
5. To see a full month of global seismicity, switch to **"30天" (30 days)** and change the basemap to **terrain relief** — overlooking the cracks of the Earth is more direct than any text.

## FAQ

<details>
<summary>Q: Why does an earthquake's magnitude change, or its position shift, after a while?</summary>

The USGS catalog is **real-time and retroactively revised**. After an earthquake, automatic algorithms first produce an initial magnitude estimate; as more station data flows in, the network keeps updating magnitude and location until the most reliable "reviewed" value is reached. So the same earthquake may show different magnitudes at different times — **the final value on the USGS event page (reviewed) is authoritative**. Every refresh of this map pulls the latest estimate at that moment.

</details>

<details>
<summary>Q: Densely dotted areas (like Japan) turn into a sheet of blue — what to do when it's illegible?</summary>

Those are **microquake-dense zones** — the circum-Pacific region sees large numbers of sub-M2 earthquakes every day. Nobody feels them, but they matter for studying fault activity. To see the big ones clearly, pull the **magnitude threshold on the left to ≥4.5 or ≥6**: the microquakes hide in bulk and the strong-quake distribution becomes obvious.

</details>

<details>
<summary>Q: Why are earthquakes within China also shown? Are the coordinates accurate?</summary>

This map **directly uses epicenter coordinates from the USGS global catalog (WGS84)**, with no national borders or GCJ-02 offset applied — so earthquakes within China land at their true coordinates and never drift out to sea. Note that USGS location accuracy for China and its surroundings depends on regional station density and may differ slightly from the results of domestic networks such as the China Earthquake Networks Center (CENC).

</details>

<details>
<summary>Q: Does auto-refresh cost a lot of data or slow things down?</summary>

No. The USGS feeds for each time window are compact GeoJSON (the 24-hour feed usually has a few hundred entries, the 30-day feed around ten thousand plus). Pulling once every 60 seconds and rendering locally in the browser puts little pressure on bandwidth or performance. If you still want to save, turn off auto-refresh — switching time windows manually also triggers a fetch.

</details>

<details>
<summary>Q: What does depth mean? Why are some hypocenters far below sea level?</summary>

The "depth" in the detail card is **the distance from the hypocenter to the surface, in kilometers**. Shallow earthquakes (depth <70 km) are the most destructive because the energy is close to the surface; intermediate (70–300 km) and deep-focus (>300 km) events mostly occur deep in subduction zones and usually affect the surface less. The map can't distinguish depth visually, but the depth in the detail card helps you judge whether an earthquake is merely "scary" or genuinely dangerous.

</details>

## Data Source and Compliance

Data comes from the **USGS real-time earthquake catalog GeoJSON feeds** (earthquake.usgs.gov, public domain / CC0), pulled browser-side every 60 seconds with no cached static vector files. Points are earthquake epicenters (latitude/longitude + depth); magnitudes are USGS moment magnitudes (Mw) or corresponding estimates. **Compliance handling**: this map is purely real-time and dynamic, drawing no national borders, which sidesteps border-representation issues; coordinates use the original USGS WGS84 and are never mixed with GCJ-02 basemaps, so there is no offset. **Caveat**: magnitudes and locations are retroactively revised as network data accumulates; the tsunami flag (tsunami field) indicates the USGS judged the event capable of triggering a tsunami — it is not an official tsunami warning.

## A Reading

Watch this map long enough and one thing becomes clear: **earthquakes are not random — they follow lines.**

Those lines are the plate boundaries. The places where red and yellow dots are densest — the Japanese archipelago, Indonesia, the Philippines, New Zealand, Chile's western coast, Alaska, the US west coast — almost all lie along the **circum-Pacific seismic belt**. The Mediterranean–Himalayan belt (Italy, Turkey, Iran, the southern edge of the Himalayas) is a second line; the mid-ocean ridges (Iceland, the Mid-Atlantic Ridge) a third, where earthquakes are frequent but mostly submarine and modest in magnitude. **90% of the world's seismic energy is released within these few narrow belts** — the rest of the vast landmass sleeps as if soundly.

Another counterintuitive fact: **small quakes happen daily, big ones rarely — but small quakes are not omens of big ones.** The USGS catalog records thousands of sub-M2 microquakes a day; most are faults "releasing stress normally," not heralds of some coming big earthquake. What genuinely deserves vigilance is **stress accumulation along the same fault zone** — and that is precisely what a scatter map cannot show; it requires long-term stress and deformation monitoring. So this map answers "where is it shaking now", not "where will it shake next".

One last thing worth saying is **the blank space**. Pull the time window out to 30 days and you will find the interior of Africa, Antarctica, and the central North Atlantic almost entirely empty — not because there are no earthquakes there, but because stations are sparse and the plates relatively quiet. **The honesty of a real-time map lies not in how many dots it draws, but in how faithfully it leaves "no data" blank.**
