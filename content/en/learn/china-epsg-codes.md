---
slug: china-epsg-codes
title: "EPSG Codes for Coordinate Systems Used in China: Complete Tables for CGCS2000, Xian 1980 and Beijing 1954 Gauss-Kruger Projections"
summary: A one-page lookup of EPSG codes for the coordinate systems used across China: the geographic CRS of CGCS2000 (EPSG:4490), WGS 84, Xian 1980 and Beijing 1954, plus every code for their 3-degree and 6-degree Gauss-Kruger projections in both the zone-prefixed and no-zone variants. All codes and parameters were read from the EPSG database and cross-checked, with a rule of thumb for telling the variants apart, a UTM comparison and common pitfalls.
date: 2026-11-15
category: Geography Basics
subject: Geoinformation Technology
tags: EPSG, CGCS2000, coordinate system, Gauss-Kruger projection, Xian 1980, Beijing 1954, projected coordinate system, GIS
tableSearch: true
tableSearchPlaceholder: Enter an EPSG code or CRS name, e.g. 4549 / CGCS2000
---

> Every EPSG code, name and projection parameter on this page was read directly from the EPSG database bundled with PROJ 9.3.0 and checked entry by entry (central meridian, false easting and zone number must all agree) — none of it was copied by hand. The search box at the top accepts queries like `4549`, `120°E` or `CGCS2000`.

## 1. First, Separate Two Things: Geographic vs Projected CRS

- A **geographic coordinate reference system** (latitude and longitude, in degrees) describes "which ellipsoid and which datum". `EPSG:4490`, for example, is CGCS2000 in geographic form.
- A **projected coordinate reference system** (plane coordinates, in meters) applies a projection on top of a geographic CRS. Almost all Chinese large-scale surveying and planning output uses the **Gauss-Kruger projection**, divided into 3-degree or 6-degree zones.

When you receive a dataset, look at its coordinates first: longitude-latitude values with three-digit integer parts and decimals point to a geographic CRS; metric values with six or seven digits point to a projected one.

## 2. Common Geographic Coordinate Systems

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>EPSG</th><th>Chinese name</th><th>EPSG name</th><th>Ellipsoid</th><th>Semi-major axis / inverse flattening</th><th>Notes</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EPSG:4490</code></td><td>CGCS2000 geographic</td><td>China Geodetic Coordinate System 2000</td><td>CGCS2000</td><td>6,378,137 m / 1:298.257222</td><td>China's current legal geodetic datum, in effect since July 1, 2008; the default for Tianditu (the national map service) and natural-resources output</td></tr>
    <tr><td><code>EPSG:4326</code></td><td>WGS 84 geographic</td><td>WGS 84</td><td>WGS 84</td><td>6,378,137 m / 1:298.257224</td><td>The CRS used by GPS; for ordinary mapping accuracy it can be treated as identical to CGCS2000 (the difference is centimetric)</td></tr>
    <tr><td><code>EPSG:4610</code></td><td>Xian 1980 geographic</td><td>Xian 1980</td><td>IAG 1975</td><td>6,378,140 m / 1:298.257</td><td>The 1980 Xian coordinate system; a great deal of land and planning data from the 2000s–2010s is still on it</td></tr>
    <tr><td><code>EPSG:4214</code></td><td>Beijing 1954 geographic</td><td>Beijing 1954</td><td>Krassowsky 1940</td><td>6,378,245 m / 1:298.3</td><td>The 1954 Beijing coordinate system, used for older topographic maps and survey output</td></tr>
    <tr><td><code>EPSG:4555</code></td><td>New Beijing 1954 geographic</td><td>New Beijing</td><td>Krassowsky 1940</td><td>6,378,245 m / 1:298.3</td><td>A transitional CRS that re-referenced Beijing 1954 to the IAG-75 ellipsoid; still visible in some legacy software and datasets</td></tr>
  </tbody>
</table>
</div>

Two other web coordinates you will meet constantly:
- `EPSG:3857` (WGS 84 / Pseudo-Mercator, the Web Mercator): the common projection of Google, OSM and Tianditu tiles, with central meridian 0°. **Fine for display, wrong for measuring area or distance.**
- **GCJ-02 (the "Mars coordinates") and BD-09 (Baidu's coordinates) have no EPSG codes.** They are encrypted CRS built by applying a nonlinear offset on top of WGS 84 and need dedicated conversion algorithms. Use this site's [coordinate conversion tool](/tools/coord-tool) to convert between WGS 84, GCJ-02 and BD-09.

## 3. Complete CGCS2000 Gauss-Kruger EPSG Table

Virtually all new projects use this set. Every zone has **two EPSG codes**, differing only in whether the zone number is prefixed to the easting (see section 6).

**6-degree zones** (11 zones)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Zone</th><th>Central meridian</th><th>Zone-prefixed variant</th><th>No-zone variant (CM)</th></tr>
  </thead>
  <tbody>
    <tr><td>13</td><td>75°E</td><td><code>EPSG:4491</code></td><td><code>EPSG:4502</code></td></tr>
    <tr><td>14</td><td>81°E</td><td><code>EPSG:4492</code></td><td><code>EPSG:4503</code></td></tr>
    <tr><td>15</td><td>87°E</td><td><code>EPSG:4493</code></td><td><code>EPSG:4504</code></td></tr>
    <tr><td>16</td><td>93°E</td><td><code>EPSG:4494</code></td><td><code>EPSG:4505</code></td></tr>
    <tr><td>17</td><td>99°E</td><td><code>EPSG:4495</code></td><td><code>EPSG:4506</code></td></tr>
    <tr><td>18</td><td>105°E</td><td><code>EPSG:4496</code></td><td><code>EPSG:4507</code></td></tr>
    <tr><td>19</td><td>111°E</td><td><code>EPSG:4497</code></td><td><code>EPSG:4508</code></td></tr>
    <tr><td>20</td><td>117°E</td><td><code>EPSG:4498</code></td><td><code>EPSG:4509</code></td></tr>
    <tr><td>21</td><td>123°E</td><td><code>EPSG:4499</code></td><td><code>EPSG:4510</code></td></tr>
    <tr><td>22</td><td>129°E</td><td><code>EPSG:4500</code></td><td><code>EPSG:4511</code></td></tr>
    <tr><td>23</td><td>135°E</td><td><code>EPSG:4501</code></td><td><code>EPSG:4512</code></td></tr>
  </tbody>
</table>
</div>

**3-degree zones** (21 zones)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Zone</th><th>Central meridian</th><th>Zone-prefixed variant</th><th>No-zone variant (CM)</th></tr>
  </thead>
  <tbody>
    <tr><td>25</td><td>75°E</td><td><code>EPSG:4513</code></td><td><code>EPSG:4534</code></td></tr>
    <tr><td>26</td><td>78°E</td><td><code>EPSG:4514</code></td><td><code>EPSG:4535</code></td></tr>
    <tr><td>27</td><td>81°E</td><td><code>EPSG:4515</code></td><td><code>EPSG:4536</code></td></tr>
    <tr><td>28</td><td>84°E</td><td><code>EPSG:4516</code></td><td><code>EPSG:4537</code></td></tr>
    <tr><td>29</td><td>87°E</td><td><code>EPSG:4517</code></td><td><code>EPSG:4538</code></td></tr>
    <tr><td>30</td><td>90°E</td><td><code>EPSG:4518</code></td><td><code>EPSG:4539</code></td></tr>
    <tr><td>31</td><td>93°E</td><td><code>EPSG:4519</code></td><td><code>EPSG:4540</code></td></tr>
    <tr><td>32</td><td>96°E</td><td><code>EPSG:4520</code></td><td><code>EPSG:4541</code></td></tr>
    <tr><td>33</td><td>99°E</td><td><code>EPSG:4521</code></td><td><code>EPSG:4542</code></td></tr>
    <tr><td>34</td><td>102°E</td><td><code>EPSG:4522</code></td><td><code>EPSG:4543</code></td></tr>
    <tr><td>35</td><td>105°E</td><td><code>EPSG:4523</code></td><td><code>EPSG:4544</code></td></tr>
    <tr><td>36</td><td>108°E</td><td><code>EPSG:4524</code></td><td><code>EPSG:4545</code></td></tr>
    <tr><td>37</td><td>111°E</td><td><code>EPSG:4525</code></td><td><code>EPSG:4546</code></td></tr>
    <tr><td>38</td><td>114°E</td><td><code>EPSG:4526</code></td><td><code>EPSG:4547</code></td></tr>
    <tr><td>39</td><td>117°E</td><td><code>EPSG:4527</code></td><td><code>EPSG:4548</code></td></tr>
    <tr><td>40</td><td>120°E</td><td><code>EPSG:4528</code></td><td><code>EPSG:4549</code></td></tr>
    <tr><td>41</td><td>123°E</td><td><code>EPSG:4529</code></td><td><code>EPSG:4550</code></td></tr>
    <tr><td>42</td><td>126°E</td><td><code>EPSG:4530</code></td><td><code>EPSG:4551</code></td></tr>
    <tr><td>43</td><td>129°E</td><td><code>EPSG:4531</code></td><td><code>EPSG:4552</code></td></tr>
    <tr><td>44</td><td>132°E</td><td><code>EPSG:4532</code></td><td><code>EPSG:4553</code></td></tr>
    <tr><td>45</td><td>135°E</td><td><code>EPSG:4533</code></td><td><code>EPSG:4554</code></td></tr>
  </tbody>
</table>
</div>

## 4. Complete Xian 1980 Gauss-Kruger EPSG Table

**6-degree zones** (11 zones)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Zone</th><th>Central meridian</th><th>Zone-prefixed variant</th><th>No-zone variant (CM)</th></tr>
  </thead>
  <tbody>
    <tr><td>13</td><td>75°E</td><td><code>EPSG:2327</code></td><td><code>EPSG:2338</code></td></tr>
    <tr><td>14</td><td>81°E</td><td><code>EPSG:2328</code></td><td><code>EPSG:2339</code></td></tr>
    <tr><td>15</td><td>87°E</td><td><code>EPSG:2329</code></td><td><code>EPSG:2340</code></td></tr>
    <tr><td>16</td><td>93°E</td><td><code>EPSG:2330</code></td><td><code>EPSG:2341</code></td></tr>
    <tr><td>17</td><td>99°E</td><td><code>EPSG:2331</code></td><td><code>EPSG:2342</code></td></tr>
    <tr><td>18</td><td>105°E</td><td><code>EPSG:2332</code></td><td><code>EPSG:2343</code></td></tr>
    <tr><td>19</td><td>111°E</td><td><code>EPSG:2333</code></td><td><code>EPSG:2344</code></td></tr>
    <tr><td>20</td><td>117°E</td><td><code>EPSG:2334</code></td><td><code>EPSG:2345</code></td></tr>
    <tr><td>21</td><td>123°E</td><td><code>EPSG:2335</code></td><td><code>EPSG:2346</code></td></tr>
    <tr><td>22</td><td>129°E</td><td><code>EPSG:2336</code></td><td><code>EPSG:2347</code></td></tr>
    <tr><td>23</td><td>135°E</td><td><code>EPSG:2337</code></td><td><code>EPSG:2348</code></td></tr>
  </tbody>
</table>
</div>

**3-degree zones** (21 zones)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Zone</th><th>Central meridian</th><th>Zone-prefixed variant</th><th>No-zone variant (CM)</th></tr>
  </thead>
  <tbody>
    <tr><td>25</td><td>75°E</td><td><code>EPSG:2349</code></td><td><code>EPSG:2370</code></td></tr>
    <tr><td>26</td><td>78°E</td><td><code>EPSG:2350</code></td><td><code>EPSG:2371</code></td></tr>
    <tr><td>27</td><td>81°E</td><td><code>EPSG:2351</code></td><td><code>EPSG:2372</code></td></tr>
    <tr><td>28</td><td>84°E</td><td><code>EPSG:2352</code></td><td><code>EPSG:2373</code></td></tr>
    <tr><td>29</td><td>87°E</td><td><code>EPSG:2353</code></td><td><code>EPSG:2374</code></td></tr>
    <tr><td>30</td><td>90°E</td><td><code>EPSG:2354</code></td><td><code>EPSG:2375</code></td></tr>
    <tr><td>31</td><td>93°E</td><td><code>EPSG:2355</code></td><td><code>EPSG:2376</code></td></tr>
    <tr><td>32</td><td>96°E</td><td><code>EPSG:2356</code></td><td><code>EPSG:2377</code></td></tr>
    <tr><td>33</td><td>99°E</td><td><code>EPSG:2357</code></td><td><code>EPSG:2378</code></td></tr>
    <tr><td>34</td><td>102°E</td><td><code>EPSG:2358</code></td><td><code>EPSG:2379</code></td></tr>
    <tr><td>35</td><td>105°E</td><td><code>EPSG:2359</code></td><td><code>EPSG:2380</code></td></tr>
    <tr><td>36</td><td>108°E</td><td><code>EPSG:2360</code></td><td><code>EPSG:2381</code></td></tr>
    <tr><td>37</td><td>111°E</td><td><code>EPSG:2361</code></td><td><code>EPSG:2382</code></td></tr>
    <tr><td>38</td><td>114°E</td><td><code>EPSG:2362</code></td><td><code>EPSG:2383</code></td></tr>
    <tr><td>39</td><td>117°E</td><td><code>EPSG:2363</code></td><td><code>EPSG:2384</code></td></tr>
    <tr><td>40</td><td>120°E</td><td><code>EPSG:2364</code></td><td><code>EPSG:2385</code></td></tr>
    <tr><td>41</td><td>123°E</td><td><code>EPSG:2365</code></td><td><code>EPSG:2386</code></td></tr>
    <tr><td>42</td><td>126°E</td><td><code>EPSG:2366</code></td><td><code>EPSG:2387</code></td></tr>
    <tr><td>43</td><td>129°E</td><td><code>EPSG:2367</code></td><td><code>EPSG:2388</code></td></tr>
    <tr><td>44</td><td>132°E</td><td><code>EPSG:2368</code></td><td><code>EPSG:2389</code></td></tr>
    <tr><td>45</td><td>135°E</td><td><code>EPSG:2369</code></td><td><code>EPSG:2390</code></td></tr>
  </tbody>
</table>
</div>

## 5. Complete Beijing 1954 Gauss-Kruger EPSG Table

**6-degree zones** (11 zones)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Zone</th><th>Central meridian</th><th>Zone-prefixed variant</th><th>No-zone variant (CM)</th></tr>
  </thead>
  <tbody>
    <tr><td>13</td><td>75°E</td><td><code>EPSG:21413</code></td><td><code>EPSG:21453</code></td></tr>
    <tr><td>14</td><td>81°E</td><td><code>EPSG:21414</code></td><td><code>EPSG:21454</code></td></tr>
    <tr><td>15</td><td>87°E</td><td><code>EPSG:21415</code></td><td><code>EPSG:21455</code></td></tr>
    <tr><td>16</td><td>93°E</td><td><code>EPSG:21416</code></td><td><code>EPSG:21456</code></td></tr>
    <tr><td>17</td><td>99°E</td><td><code>EPSG:21417</code></td><td><code>EPSG:21457</code></td></tr>
    <tr><td>18</td><td>105°E</td><td><code>EPSG:21418</code></td><td><code>EPSG:21458</code></td></tr>
    <tr><td>19</td><td>111°E</td><td><code>EPSG:21419</code></td><td><code>EPSG:21459</code></td></tr>
    <tr><td>20</td><td>117°E</td><td><code>EPSG:21420</code></td><td><code>EPSG:21460</code></td></tr>
    <tr><td>21</td><td>123°E</td><td><code>EPSG:21421</code></td><td><code>EPSG:21461</code></td></tr>
    <tr><td>22</td><td>129°E</td><td><code>EPSG:21422</code></td><td><code>EPSG:21462</code></td></tr>
    <tr><td>23</td><td>135°E</td><td><code>EPSG:21423</code></td><td><code>EPSG:21463</code></td></tr>
  </tbody>
</table>
</div>

**3-degree zones** (21 zones)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Zone</th><th>Central meridian</th><th>Zone-prefixed variant</th><th>No-zone variant (CM)</th></tr>
  </thead>
  <tbody>
    <tr><td>25</td><td>75°E</td><td><code>EPSG:2401</code></td><td><code>EPSG:2422</code></td></tr>
    <tr><td>26</td><td>78°E</td><td><code>EPSG:2402</code></td><td><code>EPSG:2423</code></td></tr>
    <tr><td>27</td><td>81°E</td><td><code>EPSG:2403</code></td><td><code>EPSG:2424</code></td></tr>
    <tr><td>28</td><td>84°E</td><td><code>EPSG:2404</code></td><td><code>EPSG:2425</code></td></tr>
    <tr><td>29</td><td>87°E</td><td><code>EPSG:2405</code></td><td><code>EPSG:2426</code></td></tr>
    <tr><td>30</td><td>90°E</td><td><code>EPSG:2406</code></td><td><code>EPSG:2427</code></td></tr>
    <tr><td>31</td><td>93°E</td><td><code>EPSG:2407</code></td><td><code>EPSG:2428</code></td></tr>
    <tr><td>32</td><td>96°E</td><td><code>EPSG:2408</code></td><td><code>EPSG:2429</code></td></tr>
    <tr><td>33</td><td>99°E</td><td><code>EPSG:2409</code></td><td><code>EPSG:2430</code></td></tr>
    <tr><td>34</td><td>102°E</td><td><code>EPSG:2410</code></td><td><code>EPSG:2431</code></td></tr>
    <tr><td>35</td><td>105°E</td><td><code>EPSG:2411</code></td><td><code>EPSG:2432</code></td></tr>
    <tr><td>36</td><td>108°E</td><td><code>EPSG:2412</code></td><td><code>EPSG:2433</code></td></tr>
    <tr><td>37</td><td>111°E</td><td><code>EPSG:2413</code></td><td><code>EPSG:2434</code></td></tr>
    <tr><td>38</td><td>114°E</td><td><code>EPSG:2414</code></td><td><code>EPSG:2435</code></td></tr>
    <tr><td>39</td><td>117°E</td><td><code>EPSG:2415</code></td><td><code>EPSG:2436</code></td></tr>
    <tr><td>40</td><td>120°E</td><td><code>EPSG:2416</code></td><td><code>EPSG:2437</code></td></tr>
    <tr><td>41</td><td>123°E</td><td><code>EPSG:2417</code></td><td><code>EPSG:2438</code></td></tr>
    <tr><td>42</td><td>126°E</td><td><code>EPSG:2418</code></td><td><code>EPSG:2439</code></td></tr>
    <tr><td>43</td><td>129°E</td><td><code>EPSG:2419</code></td><td><code>EPSG:2440</code></td></tr>
    <tr><td>44</td><td>132°E</td><td><code>EPSG:2420</code></td><td><code>EPSG:2441</code></td></tr>
    <tr><td>45</td><td>135°E</td><td><code>EPSG:2421</code></td><td><code>EPSG:2442</code></td></tr>
  </tbody>
</table>
</div>

## 6. Zone-Prefixed vs No-Zone Variant: Which One to Pick

The two codes share exactly the same projection parameters; only the **false easting** differs:

- **Zone-prefixed variant** (names like `CGCS2000 / 3-degree Gauss-Kruger zone 40`): false easting = zone number × 1,000,000 + 500,000 meters. The easting Y is an 8-digit number whose first two digits are the zone number, e.g. `40 512345.67`.
- **No-zone variant** (names like `CGCS2000 / 3-degree Gauss-Kruger CM 120E`): false easting = 500,000 meters. The easting is 6 digits, e.g. `512345.67`.

How to tell: **look at the integer part of the easting — 6 digits or 8?** Eight digits means the zone-prefixed variant, six the no-zone variant. The classic symptom of picking wrong is data landing thousands of kilometers away or refusing to line up with the base map.

One more habit of Chinese surveying: **X is the northing and Y the easting**, the reverse of mathematical convention. When importing coordinates into CAD or Excel, if all your points appear "lying on their side", the X and Y columns are almost certainly swapped.

## 7. Which Zone Does Each Province Use?

If you do not know which central meridian your area falls in, check the [Gauss-Kruger zone number and central meridian lookup table](/learn/gauss-kruger-zone-table), which lists the 3-degree and 6-degree zones covering each province along with the zone of its capital. A few common examples:

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>Area</th><th>Capital longitude (approx.)</th><th>3° zone central meridian</th><th>Common EPSG (CGCS2000, no-zone variant)</th></tr>
  </thead>
  <tbody>
    <tr><td>Beijing</td><td>116.4°E</td><td>117°E</td><td><code>EPSG:4548</code></td></tr>
    <tr><td>Shanghai</td><td>121.5°E</td><td>120°E</td><td><code>EPSG:4549</code></td></tr>
    <tr><td>Guangzhou / Shenzhen</td><td>113.3°E / 114.1°E</td><td>114°E</td><td><code>EPSG:4547</code></td></tr>
    <tr><td>Chengdu</td><td>104.1°E</td><td>105°E</td><td><code>EPSG:4544</code></td></tr>
    <tr><td>Wuhan</td><td>114.3°E</td><td>114°E</td><td><code>EPSG:4547</code></td></tr>
    <tr><td>Xi'an</td><td>108.9°E</td><td>108°E</td><td><code>EPSG:4545</code></td></tr>
  </tbody>
</table>
</div>

## 8. The UTM Projection (WGS 84, Zones Covering China)

International projects and remote-sensing imagery (the L1C / L2A products of Landsat and Sentinel-2, for example) commonly use UTM. Like Gauss-Kruger it is a transverse Mercator projection, but with a scale factor of 0.9996 and a different arrangement of zone numbers and central meridians (UTM zone number = Gauss-Kruger 6-degree zone number + 30).

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>EPSG</th><th>UTM zone</th><th>Central meridian</th><th>EPSG name</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EPSG:32643</code></td><td>UTM 43N</td><td>75°E</td><td>WGS 84 / UTM zone 43N</td></tr>
    <tr><td><code>EPSG:32644</code></td><td>UTM 44N</td><td>81°E</td><td>WGS 84 / UTM zone 44N</td></tr>
    <tr><td><code>EPSG:32645</code></td><td>UTM 45N</td><td>87°E</td><td>WGS 84 / UTM zone 45N</td></tr>
    <tr><td><code>EPSG:32646</code></td><td>UTM 46N</td><td>93°E</td><td>WGS 84 / UTM zone 46N</td></tr>
    <tr><td><code>EPSG:32647</code></td><td>UTM 47N</td><td>99°E</td><td>WGS 84 / UTM zone 47N</td></tr>
    <tr><td><code>EPSG:32648</code></td><td>UTM 48N</td><td>105°E</td><td>WGS 84 / UTM zone 48N</td></tr>
    <tr><td><code>EPSG:32649</code></td><td>UTM 49N</td><td>111°E</td><td>WGS 84 / UTM zone 49N</td></tr>
    <tr><td><code>EPSG:32650</code></td><td>UTM 50N</td><td>117°E</td><td>WGS 84 / UTM zone 50N</td></tr>
    <tr><td><code>EPSG:32651</code></td><td>UTM 51N</td><td>123°E</td><td>WGS 84 / UTM zone 51N</td></tr>
    <tr><td><code>EPSG:32652</code></td><td>UTM 52N</td><td>129°E</td><td>WGS 84 / UTM zone 52N</td></tr>
    <tr><td><code>EPSG:32653</code></td><td>UTM 53N</td><td>135°E</td><td>WGS 84 / UTM zone 53N</td></tr>
  </tbody>
</table>
</div>

## FAQ

<details>
<summary>Can CGCS2000 and WGS 84 be treated as the same?</summary>

Yes for general mapping and visualization at scales of 1:10,000 and smaller — the two differ by centimeters. For high-precision surveying and engineering stakeout they must be distinguished, and the coordinate epoch matters too.

</details>

<details>
<summary>How do I convert Xian 1980 data to CGCS2000?</summary>

The two differ in both ellipsoid and datum, so simply changing the EPSG code is not enough — a datum transformation is required. For small areas you can use a seven-parameter or four-parameter transformation, with parameters published by the local surveying authority or solved from control points. Picking the two EPSG codes directly in a GIS usually yields only meter-level accuracy.

</details>

<details>
<summary>My data has no .prj file — how do I tell which CRS it is in?</summary>

Start with the coordinate magnitudes: longitude-latitude values are decimals in the 73–135 / 3–54 ranges; projected eastings are 6 or 8 digits and northings 7 digits. The first two digits of an 8-digit easting are the zone number — 25–45 means a 3-degree zone, 13–23 a 6-degree zone. Then infer the datum from the data's age: natural-resources output after 2018 is generally CGCS2000, while much of the older planning and land data is Xian 1980.

</details>

<details>
<summary>What is the difference between EPSG:4547 and EPSG:4526?</summary>

Both are CGCS2000 3-degree zone projections with central meridian 114°E. 4547 is the no-zone variant (false easting 500 km); 4526 is the zone-prefixed variant (zone 38, false easting 38,500 km).

</details>

<details>
<summary>Why don't coordinates downloaded from Amap or Baidu line up?</summary>

Amap and Tencent use GCJ-02 and Baidu uses BD-09, both encrypted offsets on top of WGS 84 with errors up to several hundred meters — they must be converted first. The [coordinate conversion tool](/tools/coord-tool) can batch-process them.

</details>

## 9. Data Sources

- EPSG codes and parameters: the EPSG Geodetic Parameter Dataset, read and verified through the PROJ 9.3.0 database.
- Related tools: [coordinate conversion tool](/tools/coord-tool) (WGS 84 / GCJ-02 / BD-09) and [GeoJSON–SHP converter](/tools/geojson-shp).

## The Geo-Code Lookup Series

- [Complete administrative division codes](/learn/china-admin-division-codes)
- [ID card first-six-digit region codes](/learn/id-card-region-codes)
- [34 province-level divisions at a glance](/learn/china-provinces-overview)
- [License plate code lookup](/learn/china-license-plate-codes)
- [Telephone area codes](/learn/china-telephone-area-codes)
- [Postal codes](/learn/china-postal-codes)
- [Airport IATA / ICAO codes](/learn/china-airport-codes)
- [Country and region codes (ISO 3166)](/learn/iso-3166-country-codes)
- [Gauss-Kruger zone number lookup](/learn/gauss-kruger-zone-table)
- [Land and sea use classification codes](/learn/land-sea-use-classification-codes)
- [National standard river codes](/learn/china-river-codes)
