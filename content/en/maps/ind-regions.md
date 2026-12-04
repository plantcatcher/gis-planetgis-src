---
slug: ind-regions
title: India Administrative Divisions Map
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-vizmap-ind-regions-cover.jpg
summary: Click anywhere on the map of India to see each of the 35 states and union territories — its Chinese name, capital, population, area and division type; switch coloring between population, area and type, and explore 648 districts. Boundary data from GADM 4.1.
link: /maps/ind-regions/full
order: 30
date: 2026-10-14
category: Interactive Map
topics: Administrative Divisions
scope: World
tags: India, administrative divisions, population, area, type, interactive map, geographic visualization, GADM
---

## Introduction

The principal country of the South Asian subcontinent, composed of states and union territories, with 1.4 billion people ranking first in the world; the Ganges plain and the Deccan plateau form its geographic skeleton. This map spreads India's states and union territories on a single map: **click any state or union territory and a card pops up on the right** — its Chinese name, capital, population, area (computed geometrically) and division type, plus a one-line highlight.

The map body is built on **GADM 4.1** administrative boundaries, colored by **population** in graded shades by default; the top bar switches between **人口 (population) / 面积 (area) / 类型 (type)** — pick "type" for categorical coloring by division type, laying out the country's structural DNA at a glance.

Not satisfied with the first level? Check "县" (districts) in the lower left to expand **648 districts** — the administrative divisions below the states and union territories.


## Features

- **Three metrics, switchable coloring**: population uses a log scale (darker means more); area is computed geometrically; pick "类型" (type) for categorical coloring by division type.
- **Click for an instant card**: the selected block turns transparent to reveal the basemap, ringed by a colored outline; the card shows Chinese name / capital / population / area / highlight.
- **Area computed geometrically**: each state and union territory's area is computed on the sphere from its geometry (approximate), independent of external statistics.
- **Three basemaps**: Esri satellite imagery (default, dimmed) / terrain hillshade / dark no-basemap.
- **Expandable 648 districts**: district boundaries as an overlay layer; once enabled, click any unit to see which state or union territory it belongs to.
- **Graticule and share links**: a 5° graticule can be overlaid; once a unit is selected, the address bar carries the location state.

## Data Sources and Compliance

State/union-territory and district boundaries come from **GADM 4.1** (dataset `gadm41_IND_shp`, WGS84 / EPSG:4326, public data), aligned in coordinate system with the Esri global imagery basemap. Areas are computed geometrically on the sphere (approximate); division types come from GADM's ENGTYPE field; **population, capitals and Chinese translations are hand-compiled** (common translations + approximate values from national statistical bureaus / censuses), for quick reference only. This map presents administrative boundary geometry only; the way lines are drawn does not represent any position.

**Cartographic compliance note**: the original GADM data, following the Indian position, counts Aksai Chin and the Trans-Karakoram Tract in the western sector of the China-India boundary, as well as the southern Tibet region in the eastern sector, into Indian administrative divisions. This site complies with Chinese laws, regulations and map compilation standards, and has removed areas at the data-conversion stage according to the boundary lines claimed by China: **the southern Tibet region (the so-called "Arunachal Pradesh" on the Indian side) belongs in its entirety to Chinese territory — it is not presented on this map, nor is its area counted in the statistics**; Aksai Chin and the Trans-Karakoram Tract are assigned to China, and Jammu and Kashmir retains only the part under actual Indian control; GADM's duplicate features used to mark other countries' claimed versions (the Z series) have also been removed. The boundary lines on this map follow the Chinese position; for formal cartography please use the official data provided by the Ministry of Natural Resources' standard map service.

## Want the Raw Data?

If you are making your own maps or analysis, download this vector dataset directly — **the full GADM 4.1 hierarchy in Shapefile format (national boundary / 35 states and union territories / 648 districts / finer levels), complete in both volume and levels**:

👉 **[GADM 4.1 India Vector Data Download](/downloads/gadm41-ind-shp)**

Boundaries are WGS84 longitude-latitude in Shapefile format, ready to open in QGIS / ArcGIS. The geometry of this very interactive map was converted from it.

## How to Use

1. Open the map — default is **population** coloring over the satellite basemap. Hovering any state or union territory floats its name, type and area.
2. Click "人口 / 面积 / 类型" (population / area / type) in the top bar to switch the statistic; read the exact magnitudes behind the colors in the lower-right legend.
3. **Click a state or union territory**: a card pops up on the right, the map zooms to that unit's extent and rings it with color. Chinese name, capital, population, area and highlight are right in the card.
4. To see below the first level: check "县" (districts) in the lower left; once the boundaries appear, click any unit to see which state or union territory it belongs to.
5. To see data without imagery: switch the basemap to "深色" (dark).
6. To clear the selection: click the close button at the card's upper right, or click blank space on the map.

## FAQ

<details>
<summary>Q: How accurate are the population and capital data?</summary>

Population is taken from approximate values of national statistical bureaus / the most recent census, capitals follow common Chinese translations, and areas are computed geometrically. All three serve quick reference only — for formal use, defer to each country's official publications. GADM data itself carries no population figures; this site's population and capitals are hand-compiled unit by unit.

</details>

<details>
<summary>Q: Where do the boundaries come from, and can they be used commercially?</summary>

State/union-territory and district boundaries come from **GADM 4.1** (public data, WGS84). GADM data is for non-commercial and research use; for formal or commercial use please follow its license and prefer the official standard administrative divisions published by each country. Basemap tiles come from Esri — copyright belongs to Esri and its data providers.

</details>

## A Reading

Color India's first-level divisions by population and the deepest blocks almost connect into a horizontal belt — Uttar Pradesh, Bihar and West Bengal in the north, plus Maharashtra on the west coast: precisely the population core of the Ganges plain and the Indus–Deccan margins. Switch to "类型" (type) and India's structure reveals itself as a dual track of "states + union territories": the former have elected governments, the latter are governed directly by the center — Delhi (NCT), Puducherry, the Andaman and Nicobar Islands and others all belong to the latter. Switch to "面积" (area) and Rajasthan and Madhya Pradesh are the true giants. This map tells the full story of an India that is populous and vast yet extremely unevenly distributed. (Note: the map interface is automatically translated when opened from the English site, though some labels may remain in Chinese.)
