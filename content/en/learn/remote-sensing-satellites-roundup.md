---
slug: remote-sensing-satellites-roundup
title: "From 0.3 Meters to 300 Meters: Ranking Remote Sensing Satellites by How Clearly They See"
summary: One to two hundred Earth observation satellites circle the planet, with resolutions from 0.3 meters down to kilometer scale. Some can pick out a single car; others barely make out a continent. Instead of lining them up by country, this article sorts them into five tiers by how clearly they see, and names the representatives of each: who shoots the base map in your phone, who can see through clouds and rain, who has archived half a century of Earth, and which satellite to pick for which job.
date: 2026-11-20
category: Geography Basics
subject: Geoinformation Technology
tags: geography, remote sensing, satellite imagery, geography explainer
---

On a 0.3-meter image you can count the cars in a parking lot. On a 300-meter image an entire city is a single color patch.

Both are called "satellite imagery"; the difference is resolution alone. Hundreds of Earth observation satellites are in orbit, each occupying its own clarity band and doing its own job. Ranking them by how clearly they see reveals the logic of the field far better than ranking them by country.

One convention to fix before reading: the "meters" below mean **how many meters on the ground a single pixel covers**. The smaller the number, the finer the detail.

## Tier 1 · Sub-meter (0.3–1 m): Seeing Individual Objects

This band is the home turf of commercial satellites. The target is a single object — a building, a ship, a piece of construction machinery.

- **Maxar WorldView-3** (USA, 2014): 0.31 m panchromatic, 1.24 m multispectral, plus 3.7 m shortwave infrared. This is the highest resolution tier in commercial operation, and much of the imagery in your phone's map that resolves rooftop detail comes from it and its siblings.
- **WorldView Legion** (USA, next-generation constellation): roughly 0.34 m panchromatic; multiple satellites working together push revisit rates to several times a day.
- **Pléiades Neo** (Airbus, France): 0.3 m panchromatic, 1.2 m multispectral, revisiting twice a day.
- **Beijing-3N** (China): 0.3 m panchromatic, capable of single-pass stereo imaging.
- **Jilin-1** (China, Chang Guang Satellite): the high-resolution series reaches 0.5–0.75 m. As of October 2025 the constellation had 141 satellites in orbit — one of the largest commercial optical constellations in the world — enabling high-frequency revisits over key areas.
- **Gaofen-7** (China, 2019): 0.65–0.8 m, carrying forward- and backward-looking stereo cameras and a laser altimeter. Its strength is not sharp pictures but accurate measurement: it is purpose-built for 1:10,000 mapping and DEM generation.

Imagery in this tier usually costs money. The earlier article on where Esri's base maps come from mentioned that the high-definition portions of the historical imagery viewer are powered mainly by Maxar satellites of this tier.

## Tier 2 · Meter-Class (1–5 m): Seeing Blocks

Drop to a few meters and individual cars disappear, but city blocks, farm fields and the course of a road remain crisp. What matters in this tier is not sharpness but **coverage and frequency**.

- **PlanetScope / SuperDove** (Planet, USA): about 3 m, delivered by a large fleet of small satellites covering the entire globe once a day. Hundreds of smallsats fly in formation so that there is a new picture every single day.
- **SkySat** (also Planet): 0.5 m panchromatic, but its value is frequency — multiple revisits of the same spot per day, and it can even shoot video.
- **Gaofen-1 / Gaofen-6** (China): 2 m panchromatic, 8 m multispectral, with wide swaths — suited to large-area tasks like crop yield estimation and resource surveys.
- **Ziyuan-3** (China): about 2.1 m, China's domestic surveying reference satellite; the underlying imagery of many Chinese maps comes from it.

For land use change, deforestation monitoring and crop condition assessment, the difference between 3 and 10 meters is often exactly the difference between "you can see it" and "you can't".

## Tier 3 · Medium Resolution (10–30 m): Seeing a Whole Region

This tier looks blurry, yet it is the workhorse of science and macro-scale monitoring, for two reasons: the data is free, and the time series is long.

- **Sentinel-2** (ESA, since 2015): 10 m in visible and near-infrared, 20 m in red-edge and shortwave infrared, 60 m in atmospheric bands — 13 bands in total. Two satellites together revisit the equator roughly every 5 days. Completely free.
- **Landsat 8 / 9** (NASA and USGS): 30 m multispectral, 15 m panchromatic, 100 m thermal infrared. One satellite revisits every 16 days; the two offset each other to about 8. Also free.

Landsat holds one asset nobody can replicate: **a continuous record running since the first launch in 1972, more than half a century**. Sentinel-2 reaches back only to 2015. To study thirty years of urban expansion, forest degradation or lake shrinkage, the Landsat archive is the only shelf to search.

![Artist's impression of a Landsat satellite](https://blogphoto.planetgis.cn/PicGo/2026-11-20-landsat-satellite.jpg)
*Artist's impression of a Landsat series satellite. Image credit: NASA.*

The other difference is spectral bands. Sentinel-2 carries three red-edge bands especially sensitive to plant stress; Landsat alone carries thermal infrared, which can retrieve land surface temperature. The urban heat island remote sensing exercise mentioned earlier uses exactly Landsat's thermal band. The two satellites are not better or worse — they answer different questions.

## Tier 4 · Hundreds of Meters to Kilometers: Seeing the Globe

Once a pixel spans hundreds of meters, individual buildings vanish entirely — but now you can see the color of an entire ocean, or the breathing vegetation of a whole continent.

- **Sentinel-3** (ESA): 300 m in the ocean color bands, with a swath width of 1,270 km covering the globe in two days; its land surface temperature bands run from 500 m to 1 km.
- **MODIS** (USA, aboard Terra and Aqua): 250 m to 1 km, passing over the whole world daily. Forest fire hotspots, dust storms, sea surface temperature — it watches the large-scale phenomena.
- **VIIRS** (USA): 375 m, including a band dedicated to night-time imaging. The famous picture of Earth's city lights at night is its work.

![Earth's night lights](https://blogphoto.planetgis.cn/PicGo/2026-11-20-earth-night-lights.jpg)
*Night-time light imagery: the distribution of cities at a glance. Image credit: NASA / NOAA.*

Imagery in this tier is rarely looked at — it is computed: chlorophyll concentration, land surface temperature, global vegetation indices.

## Tier 5 · Beyond Visible Light: Radar, Hyperspectral, Thermal Infrared

The first four tiers all take photographs. This tier plays a different game.

**Synthetic aperture radar (SAR)** actively emits microwaves and receives the echoes. It does not depend on the sun and does not fear clouds. It can image at night, in rain, even in a typhoon.

- **ICEYE** (Finland): SAR resolution up to about 0.25 m.
- **Capella Space** (USA): about 0.3 m.
- **Gaofen-3** (China): C-band SAR, up to about 1 m.
- There is also a technique called InSAR that measures millimeter-scale ground deformation — subsidence monitoring of dams, bridges and mining areas depends on it.

![Radar versus optical imagery](https://blogphoto.planetgis.cn/PicGo/2026-11-20-radar-vs-optical.jpg)
*Radar imagery (center column) of the same area compared with optical imagery (flanking). Image credit: NASA / JPL.*

**Hyperspectral satellites** slice light into hundreds of narrow bands. An ordinary camera has three channels — red, green, blue; hyperspectral sensors read each pixel's "spectral fingerprint", distinguishing mineral types, crop diseases and water pollutants.

**Thermal infrared satellites** measure temperature rather than color. Landsat's thermal bands and Sentinel-3's land surface temperature products both belong here.

## Reading a Satellite Spec Sheet

When sizing up a satellite, three words dominate the spec sheet: panchromatic, multispectral, swath width. Understand them and you know what "0.31 meters" actually means.

**Are panchromatic and high resolution the same thing?** Not exactly. The panchromatic band merges all visible light into one black-and-white image, so the sensor can make its pixels very fine; multispectral channels record red, green, blue and near-infrared separately, each with pixels several times coarser. WorldView-3 is 0.31 m panchromatic and 1.24 m multispectral. The crisp color imagery you see is mostly a fusion of the two — pan-sharpening — using the panchromatic detail to paint the multispectral color.

**Are more bands always better?** Depends on the task. For ordinary land cover discrimination, four bands — red, green, blue, near-infrared — suffice; telling crop diseases or mineral types apart needs the dozens or hundreds of narrow bands of hyperspectral. More bands means finer information per band, but also more data volume and harder processing.

**Why does swath width matter?** The swath is how wide a strip of ground the satellite scans in one pass. Landsat spans 185 km, Sentinel-2 290 km, WorldView-3 only 13.1 km. A narrow swath means more passes to cover the same area, and more cost and waiting time. So the sharpest satellite is not always the right one — for a city, a sub-meter satellite works beautifully; for a whole province, a medium-resolution satellite hundreds of kilometers wide is actually faster.

## So Which One Should You Pick?

Ask yourself three questions first:

1. **How big is your subject?** Individual objects call for sub-meter; blocks for meter-class; regions for 10–30 m; the globe for hundred-meter scale.
2. **How often do you need to look?** Daily means high-frequency constellations like PlanetScope; if you can wait two weeks, Landsat is free and sufficient.
3. **Can you count on weather and light?** In cloudy, rainy regions, or when night imaging is required, go straight to SAR.

One more rule of thumb: **if free data works, don't pay first**. The Landsat and Sentinel archives support the great majority of geographic analysis; get your method working on them, and only consider commercial data when they truly fall short.

The doors to free data are simple too: Landsat through USGS EarthExplorer, Sentinel through ESA's Copernicus Open Access Hub, both offering online browsing and batch download. For Chinese data, look at the China Centre for Resources Satellite Data and Application. Commercial imagery is purchased through resellers, priced by area — the higher the resolution, the dearer the square kilometer.

## Further Reading

- [Where satellite imagery actually comes from](/learn/satellite-imagery-sources): how the pictures these satellites take become the base maps you use.
- [Retrieving the urban heat island by remote sensing](/learn/urban-heat-island-remote-sensing): a complete hands-on exercise using the Tier-3 Landsat thermal infrared band.
- [Historical satellite imagery viewer](/maps/hist-imagery/full): put this article's resolution tiers onto a timeline and compare them yourself. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
