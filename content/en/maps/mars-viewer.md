---
slug: mars-viewer
title: Mars Simulator · Real Martian Surface 3D Interactive Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-22-vizmap-mars-viewer-cover.jpg
summary: A 3D Mars you can drag and spin: a self-hosted real Martian surface texture as the base, overlaid with 50 annotations in five categories — volcanoes, canyons and channels, plains and basins, polar ice caps, and the record of human exploration. From Olympus Mons to Valles Marineris, from Zhurong to Perseverance. Built-in seasonal and day-night time simulation: drag the solar longitude (Ls) and Martian time sliders and watch the terminator sweep across the entire planet.
link: /maps/mars-viewer/full
order: 14
date: 2026-10-22
category: Interactive Map
topics: Remote Sensing and Imagery, Astronomy and Spaceflight
scope: Space
tags: Mars, 3D, Olympus Mons, Valles Marineris, volcano, canyon, polar cap, Zhurong, Perseverance, Tianwen-1, astronomy, interactive map, data visualization
---

## Introduction

**Mars is not a flat orange-red photograph — it is a planet you can spin in your hand, with seasons you can dial in yourself.**

Open this map and you see a complete three-dimensional Mars: a **2K real Martian surface texture** wrapped around the sphere — the Tharsis volcanoes, Valles Marineris and both polar caps can be rotated and zoomed with the wheel. Overlaid on the globe are **50 annotations in five categories** — volcanoes, canyons and channels, plains and basins, polar ice caps, and human exploration records. From Olympus Mons to Perseverance in Jezero Crater, one click reveals coordinates, dimensions and the story behind them.

What sets it apart from an ordinary viewer is the **time simulation**: Mars's axial tilt is 25.19°, so its seasons are even more distinct than Earth's. Drag the "Season Ls" and "Martian time" sliders, then turn on "real day/night" — the subsolar point migrates north and south with the seasons, and the terminator sweeps across the surface as the hour changes. When the north polar cap lights up, when the south polar cap falls into night, which season is dust-storm season — you can see it all with your own hand. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## First, the Ground Rules

- **Coordinates use the IAU Mars convention.** This map adopts the planetary-science standard: planetocentric latitude (north positive), east longitude 0–360°. Feature-center coordinates and diameters are compiled from the USGS / IAU Gazetteer of Planetary Nomenclature; lander coordinates take NASA and ESA official published values. Note that this is not the same system as terrestrial WGS84 — do not mix them.
- **The texture is albedo, not elevation.** The "bright" and "dark" on the globe come from surface reflectance and mineral composition: iron oxide tints most of the surface orange-red, ancient highlands are brighter, basaltic plains and dust-covered areas darker. For terrain relief, use elevation data (the site also offers a [NASA MOLA Mars DEM download](/downloads/mars-mola-dem-463m)).
- **The 2K texture serves interactive preview; it is not the highest resolution.** The texture is self-hosted from Solar System Scope's public 2K Martian surface map. Zoomed in, you can see the outlines of major landforms, but it is not as fine-grained as HiRISE imagery.
- **The seasonal model is a teaching approximation.** The subsolar latitude follows δ = asin(sin 25.19°·sin Ls), where Ls is the areocentric solar longitude (0° at northern spring equinox, 90° summer solstice, 180° autumn equinox, 270° winter solstice); Martian time drives the subsolar longitude. A Martian year is 686.98 Earth days (about 668.6 sols); one sol = 24 h 39 min 35 s. This simulation does not incorporate the true epoch or orbital eccentricity — it builds seasonal intuition, not ephemerides.
- **Annotation coordinates are for popular-science browsing, not surveying.** All feature positions are accurate enough to find the target area, but do not replace professional Martian cartography.

## Features

- **Real 3D Martian globe**: rendered in native Three.js with a self-hosted real surface texture and no external tile requests; starfield background plus side lighting, smooth drag-rotation and wheel/pinch zooming.
- **50 annotations in five categories**: 8 volcanoes (Olympus Mons, the Tharsis Montes, Elysium Mons…), 12 canyons and channels (Valles Marineris, Kasei Valles, Ares Vallis…), 13 plains and basins (Hellas Planitia, Utopia Planitia, Syrtis Major…), 4 polar ice caps, and 13 human exploration records. Each category has its own marker shape and color — triangles for volcanoes, squares for canyons, dots for plains, rings for polar regions, glowing stars for exploration records — instantly distinguishable, filterable by category.
- **Seasonal and day-night time simulation**: the Season Ls slider (0–360°) plus the Martian-time slider (0–24h) drive the subsolar point; turn on "real day/night" and the night hemisphere naturally darkens while the terminator moves with the hour. Readouts show the season name, subsolar latitude and the local time at the camera's central longitude in real time; when Ls falls in 180–330°, a hint appears: "southern spring/summer: global dust-storm season." The default "browse mode" lets the sun follow the camera so the visible face stays lit — convenient for reading annotations.
- **Human exploration records**: from Mars 3's first soft landing in 1971, through Viking 1/2, Pathfinder, Spirit/Opportunity, Phoenix, Curiosity, InSight and Perseverance, to Tianwen-1 and Zhurong — see where humanity's footprints were placed. The two failures, Beagle 2 and Schiaparelli, are also marked — the distribution of sites and failures is itself a history of engineering.
- **One-click flights to key locations**: presets include global panorama, Tharsis Montes, Olympus Mons, Valles Marineris, Syrtis Major, Hellas Planitia, the Martian north pole, Curiosity's landing area and Zhurong's landing area, with smooth camera transitions; double-click anywhere on the surface to fly in directly.
- **Click for details**: clicking any feature pops up its English and Chinese names, coordinates, size, category and caption, with a highlight ring synchronized on the globe; **clicking empty surface reads out the Martian latitude and longitude of that point**; on mobile the detail card pins to the top automatically.
- **Layer controls**: four toggles — surface-feature annotations, exploration records, graticule, auto-rotation — freely combinable.
- **Zero external dependencies**: textures, runtime libraries and feature data are all self-hosted — no CDN failure risk after deployment to Cloudflare Pages.

## How to Use

1. After opening, Mars rotates slowly; drag once to stop it (check "auto-rotate" at lower left to resume). First turn to the full frontal panorama: find the striking dark patch slightly right of center — **Syrtis Major**, the most classic Martian landmark, visible since the telescopic era; the bright region to its northwest is the Tharsis volcanic cluster.
2. Zoom in on Tharsis with the wheel, or click the "Olympus Mons" preset on the left. Look at the largest volcano in the solar system: a shield about 610 km across, its summit roughly 21 km above the Martian datum — about 2.4 times the elevation of Mount Everest. Mars has no plate drift, so the hotspot erupted in place for ages, piling up this colossus.
3. Click the "Valles Marineris" preset. This canyon system runs about 3,761 km long and up to 7 km deep, from Noctis Labyrinthus in the west to Eos Chasma in the east. It was not carved by rivers but formed when the Tharsis bulge "split" the crust apart and the walls collapsed — a product of the same geological event as the three volcanoes lined up to its west.
4. Click "time simulation" on the left: first check "real day/night", then drag the "Martian time" slider. Watch the terminator sweep across the surface: where the subsolar longitude passes is noon, behind it midnight. Then drag "Season Ls" to 270° (winter solstice) — the sun hits 25.2°S, the south polar cap is fully lit and the north polar cap in night; drag near 250° and the readout warns that you have entered dust-storm season.
5. Click "exploration records" in the category index. The Apollo-style landing race clusters near the equator: Viking 1 in Chryse Planitia, Spirit in Gusev Crater, Opportunity in Meridiani; Zhurong landed on the southern margin of Utopia Planitia, Perseverance on the ancient lake delta in Jezero Crater. Compare the landing sites with the "plains and basins" layer — **flat + water-formed terrain + moderate latitude** is the golden site-selection formula for Mars landings.
6. Click any empty spot on the surface and a popup reads out its Martian coordinates; to get to know a volcano or canyon, click it directly or click its label.

## FAQ

<details>
<summary>Q: Why is Mars red?</summary>

The Martian surface is rich in iron oxide (the main component of rust). Iron oxide reflects red light back and absorbs blue, so the whole planet looks orange-red. But "red" is only the surface appearance — albedo varies greatly between regions: ancient highlands are brighter, basaltic plains darker, and both poles carry white caps of water ice and dry ice.
</details>

<details>
<summary>Q: Why is it called a "simulator" rather than a "viewer"?</summary>

Because it does more than spin. Mars's axial tilt is 25.19°, making its seasons even more distinct than Earth's; this map turns "season" and "day/night" into adjustable parameters: Season Ls determines the subsolar latitude, Martian time the subsolar longitude, and with "real day/night" on, the terminator truly sweeps across the surface. You can verify with your own hand why the south polar cap is smallest at northern winter solstice, and why dust storms mostly occur in southern spring and summer.
</details>

<details>
<summary>Q: How could Olympus Mons grow 21 km tall?</summary>

Three conditions are indispensable: (1) Martian gravity is only 38% of Earth's, so the edifice does not collapse under its own weight; (2) Mars has no plate drift — the hotspot stayed in place and kept erupting, stacking lava layer upon layer; (3) the thin atmosphere weathers things slowly, so whatever is piled up stays. Earth's Hawaiian chain is also hotspot volcanism, but the plate moves — once a volcano is carried away from the hotspot it becomes extinct.
</details>

<details>
<summary>Q: Was Valles Marineris carved by rivers?</summary>

No. The mainstream view is that it is tectonic: the Tharsis bulge uplifted and split the crust, and the walls collapsed after rifting, forming this giant chasma system. That said, sulfate layers that require liquid water have indeed been found on the canyon floor, indicating prolonged groundwater activity after its formation — "tectonic excavation + later fluvial modification" is the complete answer.
</details>

<details>
<summary>Q: Where did Tianwen-1's Zhurong rover land?</summary>

On the southern margin of Utopia Planitia, at 25.1°N, 109.9°E. Tianwen-1 accomplished "orbiting, landing and roving" in a single mission: the orbiter keeps circling Mars, while the lander carried the Zhurong rover down in a soft landing. China became the second country to operate a rover successfully on the Martian surface. For terrain context, open "Utopia Planitia" on the map to see how large it is — about 3,560 km across, the largest impact basin on Mars.
</details>

<details>
<summary>Q: How should I read coordinates like "226.2°E" on the map?</summary>

This map follows the IAU Mars convention: planetocentric latitude, north positive; east longitude 0–360°, with the prime meridian passing through the crater Airy in Meridiani Planum. Olympus Mons is marked at 226.2°E — equivalently 133.8°W; the two notations point to the same place, but east longitude 0–360° is the current planetary-science standard.
</details>

## A Reading

Spin this Mars and what you feel most readily is not "how many craters there are" but **how far a planet can take the idea of "big".**

Olympus Mons is 610 km across — the whole of Beijing inside its Sixth Ring Road would fit inside with room to spare; Valles Marineris runs 3,761 km long, cut 7 km into the crust; the Hellas impact basin alone spans 2,299 km, its floor about 7 km below the Martian datum. None of these numbers has a terrestrial counterpart, precisely because Mars is "small": gravity only 38% of Earth's lets geology stack higher and stretch wider, while the thin air leaves it standing for hundreds of millions of years.

Then look at the human coordinates. The 13 landing sites almost all sit in plains and basins near the equator: Chryse, Utopia, Gusev, Meridiani, Jezero — low elevation means thicker atmosphere for parachute braking, flatness means no gambling on terrain, water-formed geology means scientific value. The two failures (Beagle 2, Schiaparelli) also lie on plains — one whose solar panels never deployed, one whose inertial unit saturated. **Site selection sets the ceiling; engineering sets the floor.**

Finally, time. As you drag the Ls slider, the north and south polar caps take turns brightening and darkening: this planet's seasons are not decoration but a rhythm that truly exists inside a 25.19° tilt. A year on Earth has twelve months; a year on Mars has 668 sols — the grammar of seasons is the same, only the tempo is nearly twice as slow.

This Mars is not the latest MRO high-resolution mosaic, but it is real enough and adjustable enough in season — a "hello, Mars".

## Related Resources

- [Moon Viewer](/maps/moon-viewer): the other body on the same engine, from the lunar maria to Chang'e 6's sampling area.
- [NASA MOLA Mars Global DEM](/downloads/mars-mola-dem-463m): real elevation data at 463 m resolution — pair it with this map to see the difference between albedo and terrain.
- [Global Nighttime Lights Map](/maps/world-nightlight): back on Earth, the distribution of human civilization at night.
