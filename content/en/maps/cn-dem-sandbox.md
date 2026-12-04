---
slug: cn-dem-sandbox
title: China 3D DEM Sandbox · Real-Elevation Interactive 3D Map
cover: https://planetgis.cn/maps/cn-dem-sandbox/vizmap-cn-dem-sandbox-cover.jpg
summary: China's real elevation stacked into a 3D sandbox floating in a starfield. Five themes — classic hillshade, hypsometric tinting, brown-relief, grayscale elevation, satellite imagery — switch in one click; middle-mouse panning, adjustable vertical exaggeration; click anywhere to read its longitude, latitude and altitude.
link: /maps/cn-dem-sandbox/full
order: 7
date: 2026-10-29
category: Interactive Map
topics: Rivers and Terrain
scope: China
tags: geography, geographic visualization, interactive map, 3D, DEM, digital elevation, terrain, three topographic steps, Qinghai-Tibet Plateau
---

## Introduction

Most terrain maps of China are flat hillshades "looked down on from above." This map does the opposite — it stands real elevation **upright**, as a **three-dimensional sandbox** floating in a starfield.

It is not a sphere with an elevation texture pasted on, but a mesh genuinely stacked by altitude: every vertex height comes from real elevation in a WGS84 longitude-latitude DEM (about 370 m per pixel). The Qinghai-Tibet Plateau is pushed thousands of meters high, the four great basins sink down, and the coastline closes along the true shoreline. The tray region outside China's terrain sinks uniformly into a dark base, so the whole landform sits like a relief model lifted out of deep space. Combined with a sliding **vertical exaggeration** factor, you can either amplify the relief or dial back toward true proportions — and feel how "China is actually flatter than intuition suggests."

The extent covers the Chinese mainland plus the main islands of Taiwan and Hainan. Five themes — **classic hillshade / hypsometric tinting / brown-relief / grayscale elevation / satellite imagery** — switch with one click in the "配色主题" (color theme) dropdown at upper left. The satellite imagery comes from Tianditu tiles, sharing the same Mercator coordinate system as the terrain, so the texture hugs the mountains exactly. All static assets are self-hosted with zero external dependencies (except the satellite imagery) — it even runs offline.

## Features

- **3D terrain stacked from real elevation**: every vertex takes its true DEM height, and vertex colors are hypsometrically tinted by altitude (elevation hillshade).
- **Five themes familiar from terrain maps**: classic hillshade (the international green–yellow–brown–white) / hypsometric tinting (atlas style) / brown-relief (the sepia family of topographic maps) / grayscale elevation (monochrome relief) / satellite imagery (Tianditu) — switch from the dropdown and the legend updates in sync.
- **Satellite imagery overlay**: switch to the "卫星影像" (satellite imagery) theme and Tianditu global imagery is draped tile by tile onto the terrain surface in Web Mercator (about 99 tiles, loaded with concurrency limiting); the terrain keeps its lit hillshade depth.
- **Vertical exaggeration slider (1–45×, default 16×)**: at true scale on screen the relief ratio is about 1:6000 — far too flat; amplify it to read the mountain skeleton, dial it down to approach true proportions.
- **Free camera**: left-drag to rotate, **middle-drag to pan**, scroll wheel or pinch to zoom; click any point on the terrain and the upper-right detail card reads out its **longitude, latitude and altitude**.
- **Eight preset camera shots for terrain regions**: national panorama / Qinghai-Tibet Plateau / Yunnan-Guizhou Plateau / Tarim Basin / Northeast Plain / southeast coast / Himalayas / North China & Loess — one click flies smoothly to each region.
- **21 famous landmarks labeled**: peaks (Everest, K2, Gongga, Meili, Tai Shan, Hua Shan, Huang Shan, Emei, Changbai's Baitou Peak, Kunlun) / basins (Turpan, Tarim, Junggar, Qaidam, Sichuan) / plateaus (Qinghai-Tibet, Yunnan-Guizhou, Inner Mongolia) / plains (North China, Northeast, Middle-Lower Yangtze) — click for coordinates and explanation.
- **National boundary and coastline naturally fitted**: everything outside China sinks into the dark tray, so China's terrain sits like a model rising out of the base — borders no longer float in empty space.
- **Adaptive layout**: on desktop the introduction and "图层与显示" (layers & display) merge into one left-hand column; on mobile the intro collapses into a bottom drawer and controls switch to touch.

## How to Use

- **See the whole**: the default opening view is the national panorama. Left-drag to rotate, **hold the middle mouse button and drag to pan**, scroll to zoom in and out; "回到全景" (back to panorama) at upper right resets anytime.
- **Change colors**: left panel "图层与显示" (layers & display) → "配色主题" (color theme) dropdown — five themes switch on click. Pick grayscale elevation for reading altitudes, satellite imagery for the real look of the land.
- **Drape satellite imagery**: switch the theme to "卫星影像" (satellite imagery) and real terrain imagery is pasted onto the mountains; switching back to any hillshade theme restores the color scheme. Imagery requires a network connection; the first activation pulls tiles for the whole country and may take several seconds.
- **Read the altitude of any point**: just click the terrain surface — the upper right shows that point's longitude, latitude and DEM-sampled altitude.
- **Compare the three topographic steps**: push vertical exaggeration past 20× and the west-high-east-low skeleton is clearest — brown-red plateaus in the west, yellow-orange basins and plateaus in the middle, green plains in the east.
- **Fly to a specific terrain region**: the preset shots in "快速定位" (quick locate) on the left swing smoothly to each region and zoom in — try "塔里木盆地" (Tarim Basin) to see the depression of China's largest inland basin.
- **Adjust display items**: sliders in the left card change the relief intensity in real time; you can also turn off "国界轮廓" (national boundary outline), "标注" (labels) and "自动旋转" (auto-rotation).

![mo_1](https://planetgis.cn/maps/cn-dem-sandbox/vizmap-cn-dem-sandbox-cover.jpg)

## FAQ

<details>
<summary>Q: Why is the terrain exaggerated 16× by default? Real mountains aren't that steep, are they?</summary>

China's terrain spans about 5,000 km horizontally with a maximum relief of about 9,000 m — a ratio of roughly 1:6000. At true scale it would look flat as paper on screen, with no visible difference between the Qinghai-Tibet Plateau and the basins. Vertical exaggeration merely stretches the height direction to reveal the skeleton; drag the slider to 1× and you can feel how "flat" reality is. It changes neither horizontal positions nor altitude readings.

</details>

<details>
<summary>Q: The altitude I click out differs from what I find elsewhere — is it accurate?</summary>

The mesh is a downsampled version of the original ~370 m-per-pixel DEM, and block-averaging shaves isolated sharp peaks like Everest and K2 (Everest is about 8,849 m in the raw data; the averaged peak zone reads lower). For sharp-peak labels we therefore kept manually precise values (Everest 8848.86, K2 8611); plateaus and plains are gentle, and their DEM-averaged altitudes are close to the field. Readings are for science-communication browsing only — not for boundary surveying or engineering use.

</details>

<details>
<summary>Q: What is the dark area outside China? Why no small islands?</summary>

The tray region outside China takes no part in terrain reconstruction and sinks uniformly into a dark base — its job is to let the national boundary and coastline close naturally at the terrain's edge. It is not ocean (there is no bathymetry), just a backing for unmodeled areas. To keep the scene clean, the 3D terrain keeps only the three main islands — the mainland, Taiwan and Hainan; fragmentary islands like Zhoushan and the South China Sea islands are not modeled.

</details>

<details>
<summary>Q: The satellite imagery won't open, or looks blurry?</summary>

The satellite imagery comes from Tianditu global imagery tiles and loading requires a network connection; the first switch to the "卫星影像" (satellite imagery) theme pulls tiles for the whole country to stitch into a texture, which may take several seconds. If loading fails under restricted networks, the page silently keeps the elevation hillshade colors without erroring. The sandbox's elevation and coloring functions do not depend on it at all.

</details>

## A Reading

**A terrain map you can rotate exposes what flat maps hide.**

In a flat hillshade, the Qinghai-Tibet Plateau is just a brown patch. Stand it upright and you truly see: it is not merely a "high" region — it is a **roof of the world** walled in by a full ring of even higher, even steeper mountain ramparts (the Kunlun, the Qilian, the Hengduan, the Himalayas). The cliffs at its edges are more stunning than the roof itself.

You will also discover that **China is actually flatter than it looks**. Zero out the vertical exaggeration, spread the continent out, and the height difference between the eastern plains and the western plateaus nearly vanishes against thousands of kilometers of horizontal span. The "high west, low east, three steps" we memorized as children is an intuition bought with vertical exaggeration; in the real world it is an exceedingly slow tilt diluted by horizontal scale.

Then switch to the satellite imagery for a cross-check: elevation hillshade tells you "where it is high," imagery tells you "what it looks like there" — the sands of the Taklamakan, the forests of the Hengduan Mountains, the desert of the Qinghai-Tibet Plateau line up one by one with the three steps. The mismatch and overlap of the two layers is exactly where terrain maps get interesting. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
