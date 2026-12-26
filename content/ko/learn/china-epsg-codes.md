---
slug: china-epsg-codes
title: "중국에서 쓰는 좌표계 EPSG 코드 한눈에 보기: CGCS2000·시안 80·베이징 54 가우스-크뤼거 투영 전체 표"
summary: "중국에서 쓰는 좌표계의 EPSG 코드를 한 페이지에서 찾아보는 표. CGCS2000(EPSG:4490), WGS 84, 시안 80, 베이징 54의 지리 좌표계와, 세 기준의 3도·6도 가우스-크뤼거 투영에 대한 대역 번호 포함본·미포함본의 모든 코드를 담았다. 코드와 매개변수는 EPSG 데이터베이스에서 직접 읽어 검증했으며, 대역 판별법, UTM 대조표, 흔한 실수도 함께 정리했다."
date: 2026-11-15
category: Geography Basics
subject: Geoinformation Technology
tags: EPSG, CGCS2000, 좌표계, 가우스-크뤼거 투영, 시안 80, 베이징 54, 투영 좌표계, GIS
tableSearch: true
tableSearchPlaceholder: "EPSG 코드 또는 좌표계 이름 입력, 예: 4549 / CGCS2000"
---

> 이 페이지의 모든 EPSG 코드, 명칭, 투영 매개변수는 PROJ 9.3.0에 포함된 EPSG 데이터베이스에서 직접 읽어 한 줄씩 검증했다(중앙 경선, 가상 동향, 대역 번호가 모두 일치). 손으로 옮겨 적은 값은 없다. 상단 검색창에는 `4549`, `120°E`, `CGCS2000` 같은 검색어를 바로 입력할 수 있다.

## 1. 먼저 구분할 것: 지리 좌표계 vs 투영 좌표계

- **지리 좌표계**(경위도, 단위는 도): "어떤 타원체와 어떤 기준면을 쓰는지"를 나타낸다. 예를 들어 `EPSG:4490`은 CGCS2000의 경위도 좌표다.
- **투영 좌표계**(평면 좌표, 단위는 미터): 지리 좌표계 위에 투영을 한 번 더 적용한 것이다. 중국의 대축척 측량과 계획 성과물은 거의 모두 **가우스-크뤼거 투영**을 쓰며, 3도 또는 6도 단위로 대역을 나눈다.

데이터를 받으면 먼저 좌표를 보자. 정수부가 세 자리인 소수점 경위도라면 지리 좌표계, 여섯 자리나 일곱 자리인 미터 좌표라면 투영 좌표계다.

## 2. 자주 쓰는 지리 좌표계

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>EPSG</th><th>명칭</th><th>EPSG 명칭</th><th>타원체</th><th>장반경 / 역편율</th><th>설명</th></tr>
  </thead>
  <tbody>
    <tr><td><code>EPSG:4490</code></td><td>CGCS2000 지리 좌표</td><td>China Geodetic Coordinate System 2000</td><td>CGCS2000</td><td>6,378,137 m / 1:298.257222</td><td>중국 현행 법정 대지 좌표계로 2008년 7월 1일부터 사용; 톈디투(국가 지도 서비스)와 천연자원 부문 성과물의 기본값</td></tr>
    <tr><td><code>EPSG:4326</code></td><td>WGS 84 지리 좌표</td><td>WGS 84</td><td>WGS 84</td><td>6,378,137 m / 1:298.257224</td><td>GPS가 쓰는 좌표계; 일반 제도 정밀도에서는 CGCS2000과 같다고 봐도 된다(차이는 센티미터 수준)</td></tr>
    <tr><td><code>EPSG:4610</code></td><td>시안 80 지리 좌표</td><td>Xian 1980</td><td>IAG 1975</td><td>6,378,140 m / 1:298.257</td><td>1980 시안 좌표계. 2000~2010년대 국토·계획 데이터 상당수가 아직 이를 쓴다</td></tr>
    <tr><td><code>EPSG:4214</code></td><td>베이징 54 지리 좌표</td><td>Beijing 1954</td><td>Krassowsky 1940</td><td>6,378,245 m / 1:298.3</td><td>1954 베이징 좌표계. 더 이른 시기의 지형도와 측량 성과물</td></tr>
    <tr><td><code>EPSG:4555</code></td><td>신 베이징 54 지리 좌표</td><td>New Beijing</td><td>Krassowsky 1940</td><td>6,378,245 m / 1:298.3</td><td>베이징 54를 IAG-75 타원체로 바꾼 과도기 좌표계; 일부 구형 소프트웨어와 데이터에서 볼 수 있다</td></tr>
  </tbody>
</table>
</div>

그 밖에 자주 마주치는 웹 좌표 두 가지:
- `EPSG:3857`(WGS 84 / Pseudo-Mercator, 웹 메르카토르): 구글, OSM, 톈디투 타일 등 인터넷 지도의 범용 투영으로 중앙 경선은 0°다. **표시에는 적합하지만 면적·거리 계산에는 부적합하다.**
- **GCJ-02("화성 좌표")와 BD-09(바이두 좌표)에는 EPSG 코드가 없다.** WGS 84 위에 비선형 오프셋을 더한 암호화 좌표계이므로 전용 변환 알고리즘이 필요하다. 이 사이트의 [좌표 변환 도구](/tools/coord-tool)로 WGS 84, GCJ-02, BD-09 사이를 변환할 수 있다.

## 3. CGCS2000 가우스-크뤼거 투영 EPSG 전체 표

지금 새로 만드는 프로젝트는 거의 이 세트를 쓴다. 모든 대역에는 **EPSG 코드가 두 개**씩 있고, 차이는 동향 값 앞에 대역 번호를 붙였는지뿐이다(6절 참조).

**6도 분대**(11개 대역)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>대역</th><th>중앙 경선</th><th>대역 번호 포함본</th><th>대역 번호 미포함본(CM)</th></tr>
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

**3도 분대**(21개 대역)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>대역</th><th>중앙 경선</th><th>대역 번호 포함본</th><th>대역 번호 미포함본(CM)</th></tr>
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

## 4. 시안 80 가우스-크뤼거 투영 EPSG 전체 표

**6도 분대**(11개 대역)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>대역</th><th>중앙 경선</th><th>대역 번호 포함본</th><th>대역 번호 미포함본(CM)</th></tr>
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

**3도 분대**(21개 대역)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>대역</th><th>중앙 경선</th><th>대역 번호 포함본</th><th>대역 번호 미포함본(CM)</th></tr>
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

## 5. 베이징 54 가우스-크뤼거 투영 EPSG 전체 표

**6도 분대**(11개 대역)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>대역</th><th>중앙 경선</th><th>대역 번호 포함본</th><th>대역 번호 미포함본(CM)</th></tr>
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

**3도 분대**(21개 대역)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>대역</th><th>중앙 경선</th><th>대역 번호 포함본</th><th>대역 번호 미포함본(CM)</th></tr>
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

## 6. 대역 번호 포함본과 미포함본: 어느 것을 고를까

두 코드의 투영 매개변수는 정확히 같고, **가상 동향(False Easting)**만 다르다.

- **대역 번호 포함본**(`CGCS2000 / 3-degree Gauss-Kruger zone 40` 같은 이름): 가상 동향 = 대역 번호 × 1,000,000 + 500,000 m. 동향 좌표 Y는 8자리 수이고 앞 두 자리가 대역 번호다. 예: `40 512345.67`.
- **대역 번호 미포함본**(`CGCS2000 / 3-degree Gauss-Kruger CM 120E` 같은 이름): 가상 동향 = 500,000 m. 동향은 6자리 수다. 예: `512345.67`.

판별법: **동향(동쪽) 좌표의 정수부가 6자리인지 8자리인지 보라.** 8자리면 포함본, 6자리면 미포함본이다. 잘못 고르면 데이터가 수천 킬로미터 밖으로 "날아가"거나 기준 지도와 겹치지 않는 것이 전형적인 증상이다.

한 가지 더, 중국 측량 관례에서는 **X가 북향, Y가 동향**으로 수학 좌표계와 반대다. CAD나 Excel에 좌표를 가져왔을 때 점들이 모두 "옆으로 누워" 있다면 X, Y 열이 뒤바뀐 경우가 거의 확실하다.

## 7. 각 성은 어떤 대역을 쓰나?

자신이 있는 지역이 어느 중앙 경선에 속하는지 모르면 [가우스-크뤼거 대역 번호·중앙 경선 대조표](/learn/gauss-kruger-zone-table)를 보자. 성마다 걸쳐 있는 3도·6도 대역과 성도가 속한 대역이 정리되어 있다. 자주 쓰는 예 몇 가지:

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>지역</th><th>성도 경도(약)</th><th>3도 대역 중앙 경선</th><th>자주 쓰는 EPSG(CGCS2000 미포함본)</th></tr>
  </thead>
  <tbody>
    <tr><td>베이징</td><td>116.4°E</td><td>117°E</td><td><code>EPSG:4548</code></td></tr>
    <tr><td>상하이</td><td>121.5°E</td><td>120°E</td><td><code>EPSG:4549</code></td></tr>
    <tr><td>광저우 / 선전</td><td>113.3°E / 114.1°E</td><td>114°E</td><td><code>EPSG:4547</code></td></tr>
    <tr><td>청두</td><td>104.1°E</td><td>105°E</td><td><code>EPSG:4544</code></td></tr>
    <tr><td>우한</td><td>114.3°E</td><td>114°E</td><td><code>EPSG:4547</code></td></tr>
    <tr><td>시안</td><td>108.9°E</td><td>108°E</td><td><code>EPSG:4545</code></td></tr>
  </tbody>
</table>
</div>

## 8. UTM 투영(WGS 84, 중국을 덮는 부분)

국제 프로젝트와 원격탐사 영상(예: Landsat, Sentinel-2의 L1C / L2A 산출물)은 흔히 UTM 투영을 쓴다. 가우스-크뤼거와 마찬가지로 횡축 메르카토르 투영이지만 축척 계수가 0.9996이고, 대역 번호와 중앙 경선의 배열도 다르다(UTM 대역 번호 = 가우스 6도 대역 번호 + 30).

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>EPSG</th><th>UTM 대역</th><th>중앙 경선</th><th>EPSG 명칭</th></tr>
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

## 자주 묻는 질문 FAQ

<details>
<summary>CGCS2000과 WGS 84는 그냥 같다고 봐도 되나요?</summary>

1:1만 및 그보다 작은 축척의 일반 제도와 시각화에서는 그렇다. 둘의 차이는 센티미터 수준이다. 다만 고정밀 측량과 공사 측설에서는 구분해야 하며, 좌표 에포크도 고려해야 한다.

</details>

<details>
<summary>시안 80 데이터를 CGCS2000으로 어떻게 변환하나요?</summary>

타원체와 기준면이 모두 달라 EPSG 코드만 바꾸면 안 되고 데이터 변환이 필요하다. 작은 범위는 7매개변수 또는 4매개변수 변환을 쓸 수 있으며, 매개변수는 현지 측량 주관 부서가 공표한 값이나 기준점으로 구한 값을 사용해야 한다. GIS에서 두 EPSG 코드를 골라 바로 변환하면 보통 미터 수준 정밀도밖에 나오지 않는다.

</details>

<details>
<summary>받은 데이터에 .prj 파일이 없는데 어느 좌표계인지 어떻게 알죠?</summary>

먼저 좌표의 크기를 보라. 경위도는 73–135, 3–54 범위의 소수이고, 평면 좌표는 동향이 6자리 또는 8자리, 북향이 7자리다. 8자리 동향의 앞 두 자리가 대역 번호다. 25–45면 3도 대역, 13–23이면 6도 대역이다. 그다음 데이터의 연대로 기준면을 추정한다. 2018년 이후 천연자원 성과물은 대체로 CGCS2000이고, 더 이른 계획·국토 데이터는 상당수가 시안 80이다.

</details>

<details>
<summary>EPSG:4547과 EPSG:4526의 차이는 무엇인가요?</summary>

둘 다 CGCS2000 3도 대역이고 중앙 경선은 114°E다. 4547은 미포함본(가상 동향 500 km), 4526은 포함본(38대역, 가상 동향 38,500 km)이다.

</details>

<details>
<summary>인터넷에서 받은 고덕·바이두 좌표가 왜 안 맞나요?</summary>

고덕(Amap)·텐센트는 GCJ-02, 바이두는 BD-09를 쓰며, 둘 다 WGS 84를 바탕으로 암호화 오프셋을 적용해 수백 미터까지 편차가 날 수 있으므로 먼저 변환해야 한다. [좌표 변환 도구](/tools/coord-tool)로 일괄 처리할 수 있다.

</details>

## 9. 데이터 출처

- EPSG 코드와 매개변수: EPSG Geodetic Parameter Dataset. PROJ 9.3.0 데이터베이스를 통해 읽고 검증했다.
- 관련 도구: [좌표 변환 도구](/tools/coord-tool)(WGS 84 / GCJ-02 / BD-09), [GeoJSON–SHP 변환기](/tools/geojson-shp).

## 지오코딩 빠른 조회 시리즈

- [행정구역 코드 전체 표](/learn/china-admin-division-codes)
- [신분증 앞 6자리 지역 코드 대조](/learn/id-card-region-codes)
- [34개 성급 행정구역 한눈에 보기](/learn/china-provinces-overview)
- [전국 번호판 코드 대조표](/learn/china-license-plate-codes)
- [전국 전화 지역번호 표](/learn/china-telephone-area-codes)
- [전국 우편번호 표](/learn/china-postal-codes)
- [전국 공항 3자리 / 4자리 코드](/learn/china-airport-codes)
- [세계 국가·지역 코드(ISO 3166)](/learn/iso-3166-country-codes)
- [가우스-크뤼거 대역 번호 대조](/learn/gauss-kruger-zone-table)
- [토지·해역 이용 분류 코드 표](/learn/land-sea-use-classification-codes)
- [하천 국가표준 코드](/learn/china-river-codes)
