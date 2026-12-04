---
slug: hist-imagery
title: Historical Satellite Imagery Viewer
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-vizmap-hist-imagery-cover.jpg
summary: 196 archived satellite releases from 2014 to today laid out along a single timeline — drag the slider and watch a tidal flat grow into a city, or grab the swipe handle to compare two years of the same ground side by side.
link: /maps/hist-imagery/full
order: 3
date: 2026-09-28
category: Interactive Map
topics: Historical Geography
scope: World
tags: geography, geographic visualization, interactive map, satellite imagery, urban change
---

## Introduction

The satellite view on any map website is always "the latest" — it tells you what a place looks like now, never how it came to look that way.

This map exists to fix that. It spreads **196 archived satellite imagery releases** along a timeline running from **February 2014 to August 2026**. Drag the bottom slider and the same patch of ground morphs through the years; switch to "卷帘对比" (swipe compare) and the screen splits along a draggable handle, the base year pinned on the left, the current year following you on the right — two years of the same land, pressed side by side.

All imagery comes from the **Esri World Imagery Wayback** public archive, at roughly 0.3–1 m resolution — enough to see whether a building has topped out, whether a runway has been filled in, whether a solar farm has been laid out.

## Features

- **196 releases on one timeline**: a dual slider at the bottom — the upper track controls the "current release"; in swipe mode the lower track controls the "base release". Year ticks are generated automatically from the publication schedule: compact but unambiguous.
- **Swipe compare**: drag the center handle, base year on the left and current year on the right, each side carrying its own date label that follows the split — one glance tells you which year faces which.
- **23 curated observation points**: grouped into "China · urban growth", "China · engineering and ecology", and "World · dramatic change". One click flies you to where change is most violent — Shenzhen's Qianhai, Xiong'an, Yangshan Port, the Kubuqi Desert, the Aral Sea, Dubai's Palm Islands — and automatically sets an appropriate zoom level.
- **Place-name and coordinate search**: searching for a place name hits, and typing coordinates like `22.54,114.06` jumps straight there; reversed latitude/longitude order is corrected automatically.
- **Tianditu annotation layer**: one click overlays Chinese place names and national boundaries on the imagery, keeping territorial representation compliant with national standards (requires your own free API key, see below).
- **Keyboard control**: `←` `→` step through the current release, in swipe mode `↑` `↓` step the base release, spacebar toggles between single-release and swipe, `Esc` closes popups.
- **No white-flash switching**: when changing releases the old and new layers cross-fade instead of clearing and reloading, so dragging the slider never leaves a trail of blank tiles.
- **Mobile adaptation**: the top bar wraps automatically, and the swipe handle can be dragged on touch screens.

![xiongan](https://blogphoto.planetgis.cn/PicGo/2026-10-01-xiongan.jpg)

![yangshan](https://blogphoto.planetgis.cn/PicGo/2026-10-01-yangshan.jpg)

## How to Use

1. Open the map; it starts in **single-release browsing**, showing the latest release (2026-08-05), centered on Shenzhen.
2. Drag the bottom "当前期" (current release) slider to change years, or step release by release with `←` `→`. The slider only updates the text while dragging — tiles are fetched when you let go, so feel free to scrub fast.
3. To compare two years: click "卷帘对比" (swipe compare) in the top bar. A "基准期" (base release) slider appears at the bottom; drag the center handle to split the view.
4. To jump somewhere "with a story": click "观察点" (observation points) in the top bar and pick from the 23 curated locations.
5. To see national boundaries and Chinese place names: click "注记" (annotations) in the top bar — the first time, you will be asked for a Tianditu API key.
6. To see only the raw imagery: turn annotations off, and you have an unlabeled satellite photograph.

## FAQ

<details>
<summary>Q: Why use Esri imagery instead of Amap or Tianditu?</summary>

Because the compliant basemaps available in China (Tencent, Amap, Baidu, Tianditu) **all provide only "current" imagery, with no historical archive service at all**. For year-by-year retrospection, Wayback is currently the only free archive with global coverage. The trade-off is that it comes without boundaries or Chinese place names, which is why this map offers the Tianditu annotation layer to fill that gap.

</details>

<details>
<summary>Q: Does the "2014-02-20" release mean photos taken that day?</summary>

No. Each release is a "mosaic" Esri assembles from imagery of different regions worldwide; the release date is only the packaging date of that batch. **Within a single release, the actual capture time of different areas can differ by months** — urban areas update quickly, while oceans and deserts may go years without an update. Read it as "imagery of this release," not "imagery of this day."

</details>

<details>
<summary>Q: Why are some areas blurry, or show obvious seams?</summary>

Same answer. The seams come from differences between adjacent source scenes — a property of the mosaic itself, not a loading error. To see real change in a place, pick fast-changing cities or engineering zones, where imagery updates most frequently.

</details>

<details>
<summary>Q: Why does the annotation layer ask for a Tianditu key the first time? Is it leaked anywhere?</summary>

National boundaries and Chinese place names must come from Tianditu's annotation service, which requires a developer key. The key is free (register at `console.tianditu.gov.cn` and create a "browser-side" application), and **it is stored only in your own browser's localStorage — never uploaded anywhere**. This site does not embed any key.

</details>

<details>
<summary>Q: Can I download the imagery directly?</summary>

This map does not offer downloads — tile copyright belongs to Esri and its imagery providers (Maxar, Earthstar Geographics, etc.). For courseware or illustrations, screenshots are fine — just keep the copyright attribution in the lower-right corner of the page.

</details>

## A Reading

Fast-forward through all 196 releases and one thing becomes obvious: **the surface of the earth changes far faster than maps lead us to believe.**

Shenzhen's Qianhai in 2014 was still tidal flats and hydraulic-fill construction sites, grid after grid of cofferdams packed edge to edge; by 2026 those grids have grown into dense blocks of buildings and road networks. Shanghai's Yangshan Port literally grew out of the sea — in 2014 there were only a few small islands scattered offshore; today it is a chain of deep-water terminals. Xiong'an in Hebei is more orderly: the same ground was farmland and villages a few years ago; now you can see a planned road grid spreading in neat squares. Look northwest instead, and in the Kubuqi Desert contiguous solar farms spread across the dunes while the Mu Us sandy land retreats into green year by year. The Aral Sea is one of the few stories on this timeline running in reverse — its water area shrinks a little more each year.

These changes operate at very different scales: urban expansion is usually a few kilometers across, solar farms and desert control span tens of kilometers, and coastline change is "fine work" of meters to hundreds of meters. So on this map you must **zoom to the right level** before judging — at the wrong scale, change is either invisible or compressed into a single pixel.

In other words, not a single pixel on this map "just naturally looks that way." It is a record written jointly by people, climate and time — it's just that nobody usually spreads it out for comparison. **The value of historical imagery is not that it looks good, but that it is the only evidence that lets you verify how fast the change in your memory really was.**

Once you have seen the change, the next step is understanding **who actually takes these images and why some are sharp while others are blurry** — [Where Does Satellite Imagery Come From](/learn/satellite-imagery-sources) unpacks the satellite families behind this basemap. For a static map, see the [Map of China's Major Rivers](/maps/cn-rivers); to put change into scale, play with the [Sea Level Simulation Lab](/works/sealevel-lab). (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
