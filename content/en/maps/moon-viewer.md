---
slug: moon-viewer
title: Moon Viewer · Real Lunar Surface 3D Interactive Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-20-vizmap-moon-viewer-cover.jpg
summary: A 3D Moon you can drag and spin: a self-hosted real lunar texture as the base, overlaid with lunar maria, craters, mountain ranges and valleys, plus the record of human exploration. From Mare Imbrium to the South Pole–Aitken Basin, from Apollo 11 to Chang'e 6 — one click reveals coordinates, dimensions and mission stories.
link: /maps/moon-viewer/full
order: 14
date: 2026-10-20
category: Interactive Map
topics: Remote Sensing and Imagery, Astronomy and Spaceflight
scope: Space
tags: Moon, 3D, lunar maria, craters, Chang'e, Apollo, astronomy, interactive map, data visualization
---

## Introduction

**The lunar surface is not a static photograph — it is a world you can turn in your hands.**

Open this map and you see a complete three-dimensional Moon: a **2K real lunar-surface texture** wrapped around the sphere. The dark maria on the near side, filled in by basaltic lava; the densely packed ancient impact craters of the far side; the bright rays around young Tycho-type craters — all of it can be rotated, zoomed in with the wheel. Dozens of **annotations** are overlaid on the globe — maria, craters, mountain ranges and valleys — plus the famous coordinates of human exploration history: the Apollo landing sites, Chang'e 3/4/5/6, and the Yutu rover traverses.

It does not aim for "scientific-grade precision"; it is closer to a **hands-on lunar encyclopedia**: first spin it once to feel why the near/far asymmetry holds, then fly to Mare Imbrium, Mare Tranquillitatis, or Chang'e 6's sampling area, and see what kind of terrain lies behind those names. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## First, the Ground Rules

- **The basemap is reflectance, not lunar color.** The "bright" and "dark" on the globe come from lunar albedo: bright areas are mostly ancient anorthosite highlands and the rays thrown out by young craters; dark areas are maria filled later by basaltic lava. Maria concentrate on the near side, highlands on the far side — this "near/far asymmetry" is the single most important key to understanding the Moon's structure.
- **Annotation coordinates are for popular-science browsing, not surveying.** Coordinates of maria, craters and ranges are compiled from the IAU lunar nomenclature database and public educational materials; exploration points come from NASA and public mission materials. The positions are accurate enough to find the target area, but do not replace professional lunar cartography.
- **The 2K texture serves interactive preview; it is not the highest resolution.** The texture is self-hosted from Solar System Scope's public 2K lunar map. Zoomed in, you can see the outlines of the maria and the major craters, but it is not as fine-grained as LRO imagery.
- **Coordinates use IAU lunar latitude/longitude.** Consistent with astronomical and planetary-science convention: east longitude positive, north latitude positive, the equator at 0°. Click any feature to see its coordinates.

## Features

- **Real 3D lunar globe**: rendered in native Three.js with a self-hosted real lunar texture and no external tile requests; starfield background plus side lighting, smooth drag-rotation and wheel/pinch zooming.
- **Lunar place-name annotations**: over 60 entries covering maria, famous craters, mountain ranges and valleys; labels avoid each other automatically and never overlap while rotating. Four distinct marker styles — squares for maria, rings for craters, triangles for ranges and valleys, glowing stars for exploration records — each with its own color scheme, filterable by category: "月海 / 环形山 / 山脉·月谷 / 探测记录" (maria / craters / ranges & valleys / exploration records).
- **Human exploration records**: Apollo 11–17 landing sites, rover traverse areas, Chang'e series landing and sampling zones — see where humanity's footprints were placed.
- **One-click flights to key locations**: presets include near-side panorama, Mare Imbrium, Tycho, Mare Tranquillitatis, far-side highlands, the South Pole–Aitken Basin, and Chang'e 6's sampling area, with smooth camera transitions; double-click anywhere on the surface to fly in directly.
- **Click for details**: clicking any feature pops up its English and Chinese names, coordinates, size/diameter, category, role and caption, with a highlight ring synchronized on the globe; **clicking empty lunar surface reads out the IAU coordinates of that point**; on mobile the detail card pins to the top automatically.
- **Layer controls**: four toggles — place names, exploration records, graticule, auto-rotation — freely combinable; the graticule is hidden by default, turn it on when you want the Moon's reference lines.
- **Zero external dependencies**: textures, runtime libraries and feature data are all self-hosted — no CDN failure risk after deployment to Cloudflare Pages.

## How to Use

1. After opening, the Moon rotates slowly; drag once to stop it (check "自动旋转" (auto-rotate) at lower left to resume). Drag with the mouse (single finger on mobile) to rotate the Moon: on the near side look at the Imbrium–Serenitatis–Tranquillitatis region, on the far side the Korolev and Tsiolkovskiy craters — "the maria are almost all on the near side" becomes obvious at a glance.
2. Zoom in on the edge of Mare Imbrium with the wheel, or double-click the surface to fly closer. Look at Copernicus: its bright rays spread in every direction, evidence that a relatively late impact excavated deep material onto the surface; then look at Tycho, whose rays are even sharper.
3. Click "探测记录" (exploration records) in the category index on the left. The Apollo landing sites cluster around Mare Tranquillitatis, Mare Serenitatis and the highlands on the near side; Chang'e 4 sits in the Von Kármán crater inside the South Pole–Aitken Basin on the far side; Chang'e 6 sampled and returned from within the Aitken Basin. The layout of lunar exploration is, at bottom, also a choice of "which terrains are worth going to".
4. Click any empty spot on the surface and a popup reads out the IAU coordinates of that point; to get to know a particular mare or crater, click it directly or click its label.
5. Click "图层与显示" (layers & display) at lower left to turn on the graticule. The Moon has no national borders — the graticule is its global reference frame; try projecting your terrestrial longitude instincts onto the Moon and see what the terrain looks like on either side of lunar central meridian 0°.
6. To return to the initial view, click "回到正面全景" (back to near-side panorama) at upper left or in the panel.

## FAQ

<details>
<summary>Q: Is the far side of the Moon really "forever dark"?</summary>

No. Facing away from the Earth is not the same as facing away from the Sun — the far side experiences day and night just like the near side. What we cannot see is the far side, not a "lightless" side. Chang'e 4 and Yutu 2 landed on the far side using a relay satellite for communication between Earth and the lander — not because it is dark there.
</details>

<details>
<summary>Q: Why are the maria almost all concentrated on the near side?</summary>

This is the famous "near-side paradox" of planetary science. The leading explanation is that the Moon's synchronous rotation keeps the near side facing Earth long-term; the early near-side crust was thinner or received more tidal and heat-flux influence from Earth, so deep basaltic magma more easily rose along impact-basin fractures and flooded the surface. The far-side crust is thicker, so impact basins could not be flooded by lava on the same scale and kept their dense ancient cratering. The asymmetry remains an active research topic.
</details>

<details>
<summary>Q: How should I read the coordinates on the map (east longitude, north latitude)?</summary>

This map follows the IAU lunar coordinate convention of astronomy and planetary science: the prime meridian — roughly the central longitude facing Earth — is set to 0°, east longitude is positive (eastward), north latitude positive (northward). Open any feature's details and the coordinates are its position on the lunar surface. This convention differs from terrestrial WGS84 — do not mix them.
</details>

<details>
<summary>Q: Why does the South Pole–Aitken Basin, where Chang'e 6 sampled, matter?</summary>

The South Pole–Aitken (SPA) Basin is one of the largest and oldest impact basins on the Moon — over 2,000 km in diameter and extremely deep, possibly exposing lunar mantle and even older deep material. Chang'e 4 landed in the Von Kármán crater inside the basin, and Chang'e 6 sampled within the basin and returned successfully — the samples it brought back bear directly on the Moon's early evolution and impact history.
</details>

<details>
<summary>Q: Where do the reference materials come from?</summary>

The lunar texture comes from Solar System Scope's public materials; place-name coordinates are compiled from IAU lunar nomenclature, NASA LRO mission materials, and USGS public lunar maps; mission coordinates come from NASA and public reports by China's lunar exploration program. This map is popular-science visualization, meant to build spatial intuition quickly — for precise scientific work, defer to the original data of the respective institutions.
</details>

## A Reading

Spinning this Moon, what you feel most readily is not "how many craters there are" but that **the lunar surface is an overlay of one part ancient, one part young**.

Most of the near side was paved flat by later basalt, with relatively sparse craters — stare only at the near side and the Moon seems not so "pockmarked". Turn to the far side and the density changes at once: on the far-side highlands, craters stack on craters with hardly any flat mare. This is a direct message from lunar evolution: near-side volcanism filled many ancient craters about 3 billion years ago, while on the far side, with its thicker crust, later impacts merely added new scars onto old ones.

Then look at the bright rays. The rays of young craters like Tycho and Copernicus sweep straight across maria and highlands alike, meaning they formed in the recent era after volcanism ceased — and the ejecta has not yet been erased by subsequent processes. Every ray is the record of "a fresh cut visible to the naked eye in the night sky".

Finally, the human coordinates. The lunar surface walked by Apollo astronauts lies almost entirely in the low latitudes near the near-side equator, while China's Chang'e 4 and Yutu 2 went to a far side no human had ever reached, and Chang'e 6 brought back soil from the depths of the oldest basin. Put these two strings of coordinates on the same sphere, and "why exploration is worth the trip" acquires a picture.

This Moon is not the latest LRO mosaic, but it is real enough, friendly enough, and ready to spin in your hands — a "hello, Moon".

## Related Resources

- [Global Nighttime Lights Map](/maps/world-nightlight): the same idea of storytelling through imagery — the distribution of human civilization seen from the other side of the Earth.
- [Global Nuclear Power Plant Distribution Map](/maps/world-nuclear): another world map organized around point features.
