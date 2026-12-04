---
slug: satellite-imagery-sources
title: Where Does Satellite Imagery Actually Come From? From Landsat to Maxar
summary: Drag the timeline back to 2014 and Shenzhen's Qianhai district is still bare tidal flats. Who actually took these images? Unpack the attribution line of the Esri basemap and you find there is no single "satellite" photographing the Earth — every release is a planetary mosaic stitched from Maxar's commercial fleet, Earthstar's global base layer, and aerial imagery contributed by national mapping agencies. This article explains where satellite imagery comes from, how resolution tiers work, and the three most common misunderstandings.
date: 2026-11-20
category: Geography Basics
subject: Geoinformation Technology
tags: geography, remote sensing, satellite imagery, geography explainer
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-hist-imagery-cover.jpg
---

In 2014 imagery, Shenzhen's Qianhai district is still tidal flats and grid-like reclamation cofferdams; drag forward to 2026 and those cofferdams have grown into dense blocks of buildings.

You have dragged this timeline many times in the [Historical Satellite Imagery Viewer](/maps/hist-imagery/full). But have you ever wondered: who actually took these pictures?

The answer is not "one satellite." Every release you see is a planetary mosaic assembled from many satellites plus a large amount of aerial photography. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## One Basemap, Four Names in the Credits

The official service description of Esri World Imagery carries a single attribution line: `Source: Esri, Maxar, Earthstar Geographics, and the GIS User Community`.

Four names — really four roles.

- **Maxar**: the actual satellite operator. An American commercial company whose WorldView satellites can image at 0.3 m ground sample distance — you can see the outline of a building, even the shadow of a car. Most of the urban detail in this timeline comes from its constellation.
- **Earthstar Geographics**: a data aggregator and distributor that launches no satellites of its own. It supplies the global 15 m mid-resolution base layer (TerraColor), so that even places without high-resolution coverage still have something to look at.
- **The GIS user community**: national mapping agencies and local governments contributing aerial imagery that can reach 0.03 m — but only for local patches.
- **Esri**: the one doing the stitching. It blends all of the above into a single basemap you can zoom seamlessly across the whole planet.

So the first misconception to drop: there is no "satellite called Esri." The satellites belong to others; Esri mosaics the imagery, tiles it, and publishes it.

## Resolution Tiers: Why Some Places Are Sharp and Others Blurry in the Same Release

Esri officially grades the accuracy of World Imagery into tiers:

- **15 m (TerraColor)**: the global base layer. Fine for continents and coastlines at small scales, useless for buildings.
- **1 m**: covers most of the world's land.
- **0.5 m**: the United States and parts of Western Europe.
- **0.3 m**: Maxar's high-resolution imagery over metropolitan areas.
- **0.03–0.3 m**: aerial photography contributed by the community, only in scattered localities.

The "meters" here mean **how many meters on the ground one pixel covers** — the ground sample distance. In 0.3 m imagery each pixel is a square patch of ground about a third of a meter across; in 15 m imagery one pixel covers half a basketball court. The bigger the pixel, the less detail survives.

This explains a common puzzle: in the same release, Shenzhen is crystal clear while some stretch of African desert is a blur. Nothing failed to load — that desert simply only exists in the 15 m base layer.

## Satellite Families: Who Photographs the Earth

Step back, and the satellites imaging the Earth fall into three broad classes.

**Commercial high-resolution constellations**: represented by Maxar's WorldView series, with resolution around 0.3 m, tasked over cities, ports and construction sites — areas that change often and are worth paying for. They are not free; Esri licenses the imagery to build its basemap. The Qianhai cofferdams, Xiong'an's road grid and Yangshan port you see in the timeline are essentially all of this class.

**Government science satellites**: Landsat has been photographing the Earth since 1972 — the longest continuous record of Earth observation — at 30 m resolution, with data free and open. Europe's Sentinel series works at the 10 m class with a revisit cycle of about 5 days. They are no good for inspecting a single building, but ideal for large-scale change over decades: deforestation, shrinking lakes, urban expansion.

![Artist's impression of a Landsat satellite](https://blogphoto.planetgis.cn/PicGo/2026-11-20-landsat-satellite.jpg)
*Artist's impression of the Landsat satellite series. Source: NASA.*

**China's Gaofen and Ziyuan series**: the Gaofen ("high resolution") series, Ziyuan-3, Jilin-1 and others, covering meter-class down to sub-meter. Jilin-1 is a commercial constellation with a fast revisit rate.

One key point: the crisp part of the historical imagery viewer is dominated by commercial satellites like Maxar's, not Landsat. Landsat's 30 m imagery is too coarse for watching cities change; it mainly serves research and macro-scale monitoring.

## Beyond Resolution, There Is a Term Called Revisit Cycle

Resolution alone does not tell you whether a satellite is useful. You also need to know **how often it comes back to photograph the same place again**. That is the revisit cycle.

- **Landsat**: 16 days. The same spot is imaged only twice a month — longer if clouds get in the way.
- **Sentinel-2**: about 5 days. Two satellites working together, plus orbit design, cover the Earth much faster.
- **Maxar's high-resolution fleet**: a single satellite revisits on the order of days, but with a multi-satellite constellation and off-nadir (side-looking) pointing capability, key areas can be imaged at very high frequency — which is also the confidence behind selling imagery by regional license.

The reason the timeline can offer "new imagery every year" is that these families of satellites circle the Earth, each at its own rhythm. When a place updates often in a given year, it usually just means a satellite happened to pass overhead that day — and no cloud was in the way.

## Why Amap and Tianditu Don't Offer This Kind of Timeline

China's mainstream compliant basemaps — Amap (Gaode), Baidu, Tencent, and the state-run Tianditu — only serve you the "current" image, with no year-by-year archive. There are two layers to the reason. First, their core business is navigation and location services; historical archives are simply not what they do. Second, archiving imagery means storing it long-term and publishing it version by version — expensive, and hard to monetize directly.

Esri's Wayback can open its archive from 2014 to the present for free because global imagery distribution is its business, and the archive is a by-product. The price is that it carries no country boundaries or Chinese place names, so this map additionally layers Tianditu's annotation service on top to fill that gap.

## Three Easy Things to Get Wrong

In the pair of images below, the left is Los Angeles as Landsat captured it in 1972; the right is the same coastline decades later. The difference in resolution, color and sheer amount of detail is obvious at a glance — this is what "half a century of continuous recording" concretely means.

![Los Angeles imaged by Landsat in 1972](https://blogphoto.planetgis.cn/PicGo/2026-11-20-landsat-la-1972.jpg)
*False-color image of the Los Angeles area taken by Landsat 1 in 1972. Source: NASA / USGS.*

![Los Angeles in modern satellite imagery](https://blogphoto.planetgis.cn/PicGo/2026-11-20-la-modern-satellite.jpg)
*Los Angeles in modern satellite imagery, for comparison with the image above. Source: NASA / USGS.*

**"2014-02-20" is not the capture date.** It is the date that release was packaged and published. Every so often Esri re-mosaics newly arrived imagery from around the world and ships it as one version. Within the same release, Shenzhen may have been photographed last month while some desert was captured three years ago.

**The "latest release" is not a single day either.** Urban areas update often; oceans, deserts and polar regions may go unchanged for years. Read the date on the imagery as "this release" and you have it right.

**Resolution decides what you can see.** For urban expansion, 0.3 m and 30 m are two different worlds; for a creeping desert margin, 30 m may be plenty. At the wrong scale, change either becomes invisible or shrinks into a single pixel.

## Now Back to That Timeline

Once you know where the imagery comes from, reopen the [Historical Satellite Imagery Viewer](/maps/hist-imagery/full) and a few more things will make sense:

- Blurry areas simply lack high-resolution coverage; the map is not broken.
- The seams you see when swiping the compare slider are the natural result of stitching imagery from different satellites on different dates.
- To spot change, pick cities, ports and construction sites first — they update the most often and show the clearest contrast. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

Open the map, zoom into Qianhai or Yangshan port, and drag the slider. What you are watching is not "one photo changing" — it is a relay record kept by many satellites over more than a decade.

## Further Reading

- [From 0.3 m to 300 m: A Full Rundown of Remote-Sensing Satellite Tiers](/learn/remote-sensing-satellites-roundup): the satellites mentioned in this article, lined up by resolution and named one by one.
- [Historical Satellite Imagery Viewer](/maps/hist-imagery/full): 196 archived releases — drag the timeline yourself through the changes described here. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
- [Mapping Urban Heat Islands with Remote Sensing](/learn/urban-heat-island-remote-sensing): Landsat's thermal infrared band in practice.
- [The Earth Is Not a Perfect Sphere](/learn/earth-is-pear): the shape of the Earth your imagery coordinates rest on.
- [Map of China's Major Rivers](/maps/cn-rivers): ground surface change, viewed against a static geographic basemap.
