---
slug: starlink
title: Starlink Around the Earth · 3D Real-Time Constellation Interactive Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-24-vizmap-starlink-cover.jpg
summary: A breathing 3D Earth: thousands of Starlink satellites arranged in a Walker constellation grid across their real shells (53° / 70° / 97.6° polar), running in low Earth orbit. A built-in 2019→2026 launch-accumulation timeline lets you watch the largest satellite constellation in human history grow year by year — and explains why so many satellites are needed, plus the light-pollution and space-debris controversies.
link: /maps/starlink/full
order: 18
date: 2026-10-24
category: Interactive Map
topics: Astronomy and Spaceflight
scope: Space
tags: Starlink, satellites, low Earth orbit, 3D, interactive map, space debris, Kessler syndrome, light pollution, orbits, data visualization
---

## Introduction

**Starlink is not a static schematic — it is a map that is actually "running".**

Open this map and you see a complete 3D Earth — a real daytime texture as its base, a fixed sun direction drawing the day-night terminator across its surface, the planet slowly rotating. Even more eye-catching is the thin net flying around it: thousands of glowing points streaming through low Earth orbit (LEO) on real orbital parameters. They are not scattered at random but arranged in the signature lattice of **three shells at 53°, 70°, and 97.6°** — this is the geometric origin of the "satellite trains" you can photograph in the night sky.

The biggest difference from an ordinary satellite map is the **timeline**: drag the left slider from 2019 to 2026, or click "播放部署" (play deployment), and you watch with your own eyes the largest satellite constellation in human history grow from a few dozen satellites into a sky-obliterating net. Behind it lies a clear logic: why low orbit of all places, why thousands of satellites are needed, and the controversies over light pollution and space debris that come with it. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)

## First, the Ground Rules

- **This is a model, not real tracking.** Satellite positions are a Walker constellation approximation, not propagated satellite-by-satellite from real TLEs (two-line elements). The shell parameters (inclination, altitude, number of orbital planes) come from public deployment materials (FCC filings, Jonathan McDowell's satellite database), but each satellite's phase is generated with deterministic randomness — meant to convey the "structure", not to pinpoint exactly where a given satellite is at a given moment.
- **Orbital altitude is magnified 2×.** Real Starlinks fly at about 550 km, only ~8.6% of Earth's radius (6,371 km). At true scale the satellites would hug the surface and the shell would be nearly invisible. To make the grid readable, this map doubles the altitude relative to Earth's radius — so the "shell" you see is thicker than reality; planetary proportions are not conserved.
- **The satellite count is the "model in-orbit count", not the real one.** The 2026 model totals about 3,000 satellites (by shell-structure design), while SpaceX's real in-orbit Starlink fleet has passed 7,000. The numbers here convey the shape of the growth curve — do not cite them as real statistics.
- **The Earth texture is self-hosted daytime imagery.** A 2K equirectangular texture from NASA / Solar System Scope; after deployment to Cloudflare Pages there are no external tile requests and no CDN failure risk.

## Features

- **Real 3D Earth + live constellation**: native Three.js rendering; Earth daytime texture + atmospheric glow + optional graticule, a fixed sun direction forming the terminator; thousands of satellites orbit at relative speeds following Kepler's third law (lower orbits are faster), with time acceleration up to "1 second ≈ 10 minutes".
- **Three real shells, color-coded**: the 53° main shell (blue, low-to-mid-latitude broadband coverage), the 70° augmentation shell (purple, high-latitude gap-filling), the 97.6° polar shell (pink, polar sun-synchronous). Each shell consists of several orbital planes, satellites evenly spaced within planes and phase-shifted between them — a Walker constellation forming the lattice grid.
- **2019→2026 launch timeline**: the slider or "播放部署" (play deployment) reveals satellites cumulatively deployed by year, approximating the real rhythm along an S-curve; the readout shows the current year and model in-orbit count in real time.
- **Shell controls**: three shells, the graticule, Earth's rotation, and auto-rotation — toggles freely combinable; orbital speed switchable between 0.5×–4×.
- **Click a satellite for its parameters**: any satellite pops up its shell's real altitude, inclination, orbital plane, period and speed (about 7.6 km/s, period about 95 minutes).
- **Zero external dependencies**: textures, runtime libraries, and constellation data all self-hosted.

## How to Use

1. After opening, the Earth rotates slowly and the satellite layer drifts gently. Drag to rotate freely; use the wheel or pinch to zoom into the satellite grid's details.
2. Click the presets on the left — "全球全景 / 北美 / 欧洲 / 赤道侧视 / 极地俯视" (global panorama / North America / Europe / equatorial side view / polar top view) — and the camera glides to the corresponding angle; double-click anywhere on Earth to fly in directly.
3. Drag the launch timeline back to 2019, then click "▶ 播放部署" (play deployment) — in 9 seconds, watch the constellation grow from empty sky to a full-screen grid. Note that the growth is not uniform: slow at first, explosive around 2022, flattening later — exactly the rhythm of the real deployment.
4. Uncheck a shell (say the 97.6° polar shell) to see its lattice appear or vanish on its own; compare the structural difference between the dense 53° main shell and the sparse polar shell.
5. Click any satellite to see its shell's altitude (≈550 km), inclination, period (≈95 minutes) and speed (≈7.6 km/s) — keep these in mind and the "why so many" section below becomes intuitive.

## FAQ

<details>
<summary>Q: Why is Starlink placed in low orbit around 550 km, rather than higher up?</summary>

Low orbit is close to the ground, so signal round-trip latency is only about 20–40 milliseconds (geostationary satellites take over 500 ms) — critical for video calls, gaming, and financial trading. The cost is that each satellite covers a small area, so thousands are needed for global coverage; and low orbit has atmospheric drag, so satellites last about 5 years before deorbiting themselves — partly to make way for new generations, partly to avoid occupying the orbit long-term.
</details>

<details>
<summary>Q: Why are thousands needed — couldn't a few dozen do the job?</summary>

Because the ground area a single low-orbit satellite can "see" is small. A satellite at 550 km altitude oversees a ground circle roughly 2,000–3,000 km across, but the user beams it can actually serve at once are only a small fraction of that. Seamless global coverage with enough capacity can only be achieved through numbers — that is the idea of a "constellation": tens of thousands of small satellites forming a net where someone is always overhead.
</details>

<details>
<summary>Q: Are those "grids" in the map real?</summary>

Real in structure, approximate in position. Starlink is indeed deployed as a Walker constellation: each shell divides into orbital planes, satellites spaced evenly within planes and phase-shifted between adjacent planes — so from space you see parallel orbital nets crossing into a lattice. This map generates the same logic, but each satellite's precise position is modeled, not its real tracking position at that moment.
</details>

<details>
<summary>Q: Why do astronomers oppose Starlink?</summary>

On two levels. First, **light pollution**: satellites reflect sunlight, drawing bright streaks across telescopes' long exposures and contaminating sky surveys. Second, **collision risk**: low Earth orbit is getting crowded; one collision can produce large amounts of debris, and debris can collide further — in theory triggering a "Kessler cascade" that renders LEO unusable for decades. Starlink currently accounts for over half of humanity's active satellites, putting it at the center of the debate.
</details>

<details>
<summary>Q: Where do the figures of ~7.6 km/s orbital speed and ~95-minute period come from?</summary>

From Kepler's circular-orbit formulas: velocity v = √(μ/r), period T = 2π√(r³/μ), where μ is Earth's gravitational parameter and r the orbital radius (Earth radius + altitude). Plugging in 550 km altitude gives about 7.6 km/s and about 95 minutes per orbit. The lower the altitude, the higher the speed and the shorter the period — which is why the low-orbit satellites in the map stream the fastest.
</details>

## A Reading

Looking at this map, what is easiest to miss is actually **scale**.

Starlink flies at 550 km, while Earth's radius is 6,371 km — its distance from the surface is only 8.6% of the radius. In other words, shrink the Earth to a basketball and Starlink flies inside a shell less than a millimeter off its surface. This map doubles the altitude for readability, but in the real world that is a thin, dense layer of metal sweeping past at 7.6 kilometers per second.

Then look at the numbers. In 2019 Starlink was a few dozen experimental satellites; by 2026 a single operator had deployed over seven thousand, more than half of humanity's active satellites. Drag the timeline once and you feel viscerally that this growth is not linear — it follows an S-curve: slow early, explosive in the middle, plateauing late. The deployment logic itself is a history of the debate over whether low-orbit broadband is sustainable.

Finally, the cost. Each satellite generation lasts about 5 years before deorbiting itself and being replaced; and if low Earth orbit is ever filled with debris through cascading collisions, the victims will not be Starlink alone but every low-orbit mission — weather satellites, remote sensing, space stations all fly there. So beyond being beautiful, this breathing constellation map is worth a thought: when "faster internet" meets "a more crowded sky", where is the boundary.

## Related Resources

- [Mars Simulator](/maps/mars-viewer): another celestial body on the same 3D engine, from Olympus Mons to the Zhurong landing site.
- [Moon Viewer](/maps/moon-viewer): the same engine turned on the Moon, from the maria to Chang'e 6's sampling area.
- [Global Nighttime Lights Map](/maps/world-nightlight): back on Earth's surface, see where civilization's lights are burning.
