---
slug: eo-satellites
title: Remote-Sensing Satellites in Orbit · 3D Orbital Interactive Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-29-vizmap-eo-satellites-cover.jpg
summary: A spinning 3D Earth with 29 Earth-observation satellites flying on it according to real orbital elements. Sun-synchronous orbits sweep past the poles in slanted loops, geostationary orbits sit nailed above the equator motionless, and inclined orbits specialize in precipitation and sea level. Click any satellite to see how high it flies, how wide a strip it images in one pass, and how long before it looks again — or let it sweep a whole day and see how much of the Earth one satellite can really cover.
link: /maps/eo-satellites/full
order: 77
date: 2026-10-29
category: Interactive Map
topics: Astronomy and Spaceflight
scope: Space
tags: remote sensing satellites, Gaofen series, Fengyun series, Landsat, Sentinel, sun-synchronous orbit, geostationary orbit, swath width, revisit period, TLE, orbital elements, SAR, 3D, interactive map
---

## Introduction

**This is not a schematic — it is a map that actually "runs" on real orbital parameters.**

Open it and you see a complete 3D Earth with 29 working Earth-observation satellites flying around it. Their positions are not scattered by hand: starting from the TLEs (two-line elements) publicly released by CelesTrak, each satellite's altitude, inclination and period are back-computed, then propagated in real time by Keplerian motion.

These 29 satellites fall into three teams, and the fundamental difference in how they "work" is visible at a glance:

- **Sun-synchronous orbit (19 satellites)** — inclinations all around 98°, slanting past the poles. As the Earth rotates, they sweep the whole globe loop by loop. Gaofen-1 through Gaofen-6, Ziyuan-3, Fengyun-3, Landsat and Sentinel are all in this team.
- **Geostationary orbit (7 satellites)** — nailed 36,000 km above the equator, motionless relative to the ground, staring forever at the same continent. Fengyun-4, Gaofen-4, Himawari-9, GOES-19.
- **Inclined / special orbits (3 satellites)** — dedicated to one thing each: Fengyun-3G uses a 50° inclination to measure only tropical precipitation; Haiyang-2 and Sentinel-6A don't take pictures at all — they measure sea-surface height.

The really interesting part is the **swath**. Select a satellite and the ground shows the width of the strip it is imaging at that moment: MODIS sweeps 2,330 km in one pass, Landsat only 185 km, WorldView-3 a mere 13 km. **The sharper you see, the narrower you must look.** Click "sweep a day" to stack a whole day's swaths — polar-orbiting satellites weave a striped net covering the globe, while a geostationary satellite has only ever the same disc. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## First, the Ground Rules

- **The orbital elements are real; the positions are popular-science precision.** Altitude, inclination and period are back-computed from the TLE mean motion; geostationary slot longitudes from epoch phase (Gaofen-4 works out to 105.7°E, matching the officially published 105.6°). Propagation uses circular-orbit Keplerian motion with J2 nodal precession — not the full SGP4 perturbation model. Precise enough to understand "where the satellite is and how it flies"; do not use it for pass prediction or mission planning.
- **Sun-synchronicity is computed here, not drawn.** The 19 polar satellites yield orbital-plane precession rates of 0.96–1.03°/day — Landsat 9 is 0.988°/day, exactly the 0.9856°/day needed for "the orbital plane chasing the sun around". Satellites with inclinations below 90° regress westward instead: Fengyun-3G is −5.16°/day, Sentinel-6A −2.08°/day, geostationary −0.01°/day.
- **Orbital altitude is nonlinearly compressed.** True geostationary orbit sits 6.6 Earth radii out — drawn to scale it would fly off the screen. This map spreads the polar-orbit band (400–1000 km) linearly to preserve relative heights, compresses logarithmically above 1,000 km, and places geostationary at 1.55 Earth radii. So within the polar band you can tell who flies higher, but the actual distance of geostationary orbit is greatly foreshortened.
- **The sun follows the camera; real day/night is not modeled.** This map is about orbits, not illumination, so the light source follows the viewing direction and the visible hemisphere stays lit. Otherwise a selected satellite in the night hemisphere would have an invisible swath and field of view.
- **Resolution / swath / revisit are nominal values from public sources.** Actual imaging depends on off-nadir pointing, cloud cover and tasking; wide and fine modes can differ by a factor of ten or more (Gaofen-1: 2 m mode sweeps 60 km, 16 m wide-swath 800 km — this map annotates the wide-swath value).
- **Zero external dependencies.** Orbital elements, the Earth texture and the Three.js runtime are all self-hosted; nothing external is requested at runtime. This map draws no national borders.

## Features

- **29 real satellites in three color groups**: cyan = sun-synchronous (polar scanning), amber = geostationary (fixed staring), purple = inclined / special orbits. Toggle each group separately to see the geometry of each orbit class.
- **True orbit lines**: each satellite's orbit is a closed curve that slowly rotates with J2 precession. Polar orbits run nearly north–south; geostationary ones degenerate into a circle in the equatorial plane.
- **Swath band**: with a satellite selected, the ground draws the width it is imaging at this very moment, tracking the satellite. The most intuitive way to understand "coverage capability".
- **Sweep a day**: stack a full day of swaths into a coverage map. Polar satellites weave a global striped net; geostationary ones have only a single disc — the difference between the two working styles at a glance.
- **Swath scale bar**: the detail card draws the swath as a comparison bar whose full length is the Earth's circumference of 40,075 km. VIIRS occupies 7.5%; WorldView-3 only 0.03%.
- **Time acceleration**: 1× / 60× / 600× / 3600×, default 60×. At 3600× you watch a whole day of sweeping in one minute. UTC clock reads in real time, one click back to now.
- **Satellite dossiers**: click any satellite for its orbit type, altitude, inclination, period, velocity, **orbital-plane precession rate**, slot longitude (geostationary), resolution, revisit period and a one-line highlight.
- **Geostationary field-of-view disc**: selecting a geostationary satellite automatically turns the camera to it, draws the ground range it stares at, and shows its slot longitude.

## How to Use

1. After opening, the Earth rotates slowly and the satellites flow along their orbits. Drag freely to rotate; wheel / pinch to zoom.
2. First toggle the "three teams" switches on the left to show only sun-synchronous orbits — 19 nearly north–south orbit lines appear at once: this is the global scanning team.
3. Show only geostationary orbits: 7 satellites all in the equatorial plane, motionless relative to the Earth. The "equatorial side view" preset shows this most clearly.
4. In the satellite list click "Landsat 9" and look at its swath band — a narrow strip. Then click "Terra": the swath suddenly widens tenfold and more. That is the resolution-coverage trade-off.
5. Click "sweep a day": Landsat 9 weaves 14 loops in a day with wide gaps between adjacent loops, which is why a single point takes 16 days to revisit; MODIS, with its 2,330 km swath, essentially covers the globe in two loops a day.
6. Click "Gaofen-4": the camera turns to 105.7°E and its circular staring range appears on the ground. Launched in 2015, it was humanity's first 50-meter-resolution Earth imagery from 36,000 km away.
7. Turn the speed up to 3600× and watch a polar satellite sweep the entire Earth in tens of seconds.

## FAQ

<details>
<summary>Q: Why do remote-sensing satellites use 98° inclination instead of 90° due north–south?</summary>

To be "sun-synchronous". The Earth is not a perfect sphere — the equatorial bulge (the J2 term) drags the orbital plane into slow rotation. When the inclination is just slightly above 90° (a retrograde orbit), this precession runs eastward at just about 0.9856°/day — the same angular speed as the Earth's revolution around the sun. The orbital plane then keeps a fixed angle to the sun, and the satellite crosses each latitude at the same local time every day. Vital for optical remote sensing: consistent illumination means today's image can be compared with one from three months ago. The 19 polar satellites in this map compute out to 0.96–1.03°/day — exactly this mechanism.
</details>

<details>
<summary>Q: Why are geostationary satellites "motionless"? Are they really stationary?</summary>

At 35,786 km altitude with a period of 1,436 minutes (23 h 56 min) — exactly one sidereal day — and an orbit in the equatorial plane in the same direction as Earth's rotation, the satellite stays fixed relative to the ground. Not because it isn't flying, but because it flies exactly in step with the Earth's rotation. The cost: it can only see a fixed third of the Earth, increasingly distorted with latitude, and the polar regions not at all. The benefit: continuous staring — Fengyun-4B does a full disc every 15 minutes and the China region every 5 minutes; watching a typhoon's genesis and landfall depends on it.
</details>

<details>
<summary>Q: Why can't swath and resolution be had at once?</summary>

Swath is "how wide a strip one image sweeps"; resolution is "how much ground one pixel represents". Their product is roughly bounded by the detector's pixel count: with a fixed pixel count, making each pixel smaller (higher resolution) necessarily narrows the covered width. WorldView-3 reaches 0.31 m, so its swath shrinks to 13 km; MODIS, designed to cover the globe daily, sweeps 2,330 km but falls back to 250 m resolution. Satellite design is forever a trade-off — wide-swath survey at medium resolution (Gaofen-1: 16 m / 800 km), detailed inspection at sub-meter narrow swath (Gaofen-2: 0.8 m / 45 km).
</details>

<details>
<summary>Q: Why does Landsat need 16 days to revisit the same place?</summary>

It circles the Earth about 14.5 times a day, and adjacent ground tracks sit about 2,750 km apart at the equator while the swath is only 185 km — large gaps must be filled by later passes. The orbit is designed so that tracks begin repeating after 233 orbits in 16 days, so every place is imaged straight-down once per 16 days. To shorten revisit there are only two paths: widen the swath (Sentinel-2's 290 km), or fly more satellites (Sentinel-2A/2B phased 180° apart compress it to 5 days; the Gaofen-1/Gaofen-6 constellation to 2 days).
</details>

<details>
<summary>Q: How are radar satellites (SAR) different from optical ones?</summary>

Optical satellites passively receive reflected sunlight — clouds block them entirely and nights are dark. SAR emits its own microwaves and receives the echoes: independent of illumination, penetrating cloud and rain, imaging day and night; microwaves are sensitive to surface roughness, moisture and deformation, and the phase difference between two acquisitions can measure millimeters of ground subsidence (InSAR). The cost: the images don't look like photographs and interpretation has a high threshold. In this map, Gaofen-3 (C-band, 1 m), Gaofen-12 and Sentinel-1A belong to this family.
</details>

<details>
<summary>Q: Why is the satellite roster dominated by Chinese satellites?</summary>

The Gaofen program (the high-resolution Earth observation system) and the Fengyun meteorological series form the backbone of China's civil remote sensing — from Gaofen-1 in 2013 to Fengyun-3G in 2023, covering optical, radar, hyperspectral, atmospheric composition, stereo mapping and geostationary staring. This map includes 16 Chinese/cooperative satellites, with 13 international classics — Landsat, Sentinel, MODIS, WorldView — as references, making it easy to compare orbit designs and payload specifications side by side.
</details>

## A Reading

What most deserves pausing over in this map is **the cost of "revisit"**.

We are used to phones — lift it, and the picture is there. Satellites don't work like that. Landsat 9 flies at 705 km, 7.5 km per second, circling the Earth fourteen and a half times a day — yet it sees a strip only 185 km wide at a time. China alone spans about 5,000 km east to west; it takes 27 adjacent strips to piece the country together once. Worse: the first pass crosses 100°E, but by the second pass the Earth's rotation has shifted the track to 75°W — and the tracks don't return to 100°E until 16 days later.

So "see the whole world once a day" has never been a one-satellite job. It is systems engineering: MODIS and VIIRS trade two-to-three-thousand-kilometer swaths for daily coverage, at the price of 250 m resolution; Sentinel-2 uses two satellites in staggered phases to compress 10 m data to a 5-day revisit; Gaofen-1 and Gaofen-6 as a pair compress it to 2 days. And when you truly need to make out a single car, you wait for something like WorldView-3 to slew over — 13 km wide at a time, one satellite, one instant.

Then look at the 7 geostationary satellites. They give up global coverage in exchange for a different capability: **time**. Fengyun-4B looks at the China region every 5 minutes — a typhoon from genesis to landfall becomes hundreds of continuous frames. A polar satellite passes twice a day and sees two instants; a geostationary satellite sees the whole movie.

Neither path is better — they divide the labor. Every remote-sensing system in actual operation fields both teams together: polar orbits for "seeing clearly", geostationary for "never stopping watching".

## Related Resources

- [Starlink Around the Earth](/maps/starlink): the same 3D engine, watching thousands of communication satellites form a Walker-constellation grid.
- [Global Nighttime Lights Map](/maps/world-nightlight): the "Suomi NPP" satellite in this map is exactly the source of nighttime-lights data.
- [Historical Imagery Archive](/maps/hist-imagery): surface change from 2014 to 2026 seen from space.
- [Mars Simulator](/maps/mars-viewer): the other body on the 3D engine, from Olympus Mons to Zhurong's landing site.
