---
slug: gauss-kruger-zone-table
title: "가우스-크뤼거 3°대 / 6°대 도대번호와 중앙자오선 대조표(각 성 소속 도대 포함)"
summary: "중국 가우스-크뤼거 투영 6°대 13–23대, 3°대 25–45대의 경도 범위와 중앙자오선 전체 표이며, 경도로 도대번호를 구하고 도대번호로 중앙자오선을 구하는 공식과 예제를 덧붙였습니다. 아울러 34개 성급 행정구역별로 포함되는 도대번호, 성 소재지가 속한 도대, 대응하는 CGCS2000 EPSG 코드를 정리했습니다."
date: 2026-11-15
category: Geography Basics
subject: Geoinformation Technology
tags: 가우스-크뤼거 투영, 3도대, 6도대, 중앙자오선, 도대번호, CGCS2000, 측량, GIS
tableSearch: true
tableSearchPlaceholder: "도대번호, 중앙자오선 또는 성을 입력하세요. 예: 39 / 117°E / 베이징"
---

> 이 페이지는 중국 범위(약 73°E–135°E) 안의 가우스-크뤼거 투영 **6°대 13–23대, 3°대 25–45대**에 대한 경도 범위와 중앙자오선을 제시하고, 성별로 포함되는 도대번호와 성 소재지가 속한 도대를 정리합니다. 상단 검색창에서 성, 도대번호 또는 경도를 검색할 수 있습니다. 예: `저장`, `39`, `117°`.

## 1. 왜 도대로 나누는가

가우스-크뤼거 투영은 중앙자오선에서 멀어질수록 길이 왜곡이 커집니다. 왜곡을 허용 범위 안에 두기 위해 지구를 경도에 따라 좁은 띠로 잘라, **각 띠를 자신의 중앙자오선으로 따로 투영**합니다.

- **6° 분대**: 0° 자오선부터 6°마다 한 대, 전 세계 60대. 주로 1:2.5만–1:50만 중소 축척 지형도에 사용합니다.
- **3° 분대**: 1.5°E부터 3°마다 한 대, 전 세계 120대. 왜곡이 더 작아 1:1만 이상 대축척 측도, 도시 측량 및 계획 성과에 사용하며, **중국 프로젝트에서 가장 흔히 쓰입니다**.

## 2. 도대번호와 중앙자오선 계산법

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th></th><th>6°대</th><th>3°대</th></tr>
  </thead>
  <tbody>
    <tr><td>경도 L로 도대번호 n 구하기</td><td>n = ⌊L / 6⌋ + 1</td><td>n = ⌊(L + 1.5) / 3⌋, 즉 L / 3을 반올림</td></tr>
    <tr><td>도대번호 n으로 중앙자오선 L₀ 구하기</td><td>L₀ = 6n − 3</td><td>L₀ = 3n</td></tr>
    <tr><td>중국 범위 내 도대번호</td><td>13–23</td><td>25–45</td></tr>
  </tbody>
</table>
</div>

예: 항저우는 약 120.2°E입니다. 6°대는 n = ⌊120.2 / 6⌋ + 1 = 21, 중앙자오선 123°E이고, 3°대는 n = ⌊121.7 / 3⌋ = 40, 중앙자오선 120°E입니다.

작은 요령: 중국 안에서 6°대 번호와 3°대 번호는 겹치지 않으므로(13–23과 25–45), 도대번호 하나만 보고도 어떤 분대인지 바로 판단할 수 있습니다.

## 3. 6°대 대조표(13–23대)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>도대번호</th><th>경도 범위</th><th>중앙자오선</th></tr>
  </thead>
  <tbody>
    <tr><td>13</td><td>72°–78°E</td><td>75°E</td></tr>
    <tr><td>14</td><td>78°–84°E</td><td>81°E</td></tr>
    <tr><td>15</td><td>84°–90°E</td><td>87°E</td></tr>
    <tr><td>16</td><td>90°–96°E</td><td>93°E</td></tr>
    <tr><td>17</td><td>96°–102°E</td><td>99°E</td></tr>
    <tr><td>18</td><td>102°–108°E</td><td>105°E</td></tr>
    <tr><td>19</td><td>108°–114°E</td><td>111°E</td></tr>
    <tr><td>20</td><td>114°–120°E</td><td>117°E</td></tr>
    <tr><td>21</td><td>120°–126°E</td><td>123°E</td></tr>
    <tr><td>22</td><td>126°–132°E</td><td>129°E</td></tr>
    <tr><td>23</td><td>132°–138°E</td><td>135°E</td></tr>
  </tbody>
</table>
</div>

## 4. 3°대 대조표(25–45대)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>도대번호</th><th>경도 범위</th><th>중앙자오선</th></tr>
  </thead>
  <tbody>
    <tr><td>25</td><td>73.5°–76.5°E</td><td>75°E</td></tr>
    <tr><td>26</td><td>76.5°–79.5°E</td><td>78°E</td></tr>
    <tr><td>27</td><td>79.5°–82.5°E</td><td>81°E</td></tr>
    <tr><td>28</td><td>82.5°–85.5°E</td><td>84°E</td></tr>
    <tr><td>29</td><td>85.5°–88.5°E</td><td>87°E</td></tr>
    <tr><td>30</td><td>88.5°–91.5°E</td><td>90°E</td></tr>
    <tr><td>31</td><td>91.5°–94.5°E</td><td>93°E</td></tr>
    <tr><td>32</td><td>94.5°–97.5°E</td><td>96°E</td></tr>
    <tr><td>33</td><td>97.5°–100.5°E</td><td>99°E</td></tr>
    <tr><td>34</td><td>100.5°–103.5°E</td><td>102°E</td></tr>
    <tr><td>35</td><td>103.5°–106.5°E</td><td>105°E</td></tr>
    <tr><td>36</td><td>106.5°–109.5°E</td><td>108°E</td></tr>
    <tr><td>37</td><td>109.5°–112.5°E</td><td>111°E</td></tr>
    <tr><td>38</td><td>112.5°–115.5°E</td><td>114°E</td></tr>
    <tr><td>39</td><td>115.5°–118.5°E</td><td>117°E</td></tr>
    <tr><td>40</td><td>118.5°–121.5°E</td><td>120°E</td></tr>
    <tr><td>41</td><td>121.5°–124.5°E</td><td>123°E</td></tr>
    <tr><td>42</td><td>124.5°–127.5°E</td><td>126°E</td></tr>
    <tr><td>43</td><td>127.5°–130.5°E</td><td>129°E</td></tr>
    <tr><td>44</td><td>130.5°–133.5°E</td><td>132°E</td></tr>
    <tr><td>45</td><td>133.5°–136.5°E</td><td>135°E</td></tr>
  </tbody>
</table>
</div>

## 5. 각 성이 포함하는 도대번호

경도 범위는 성급 행정구역 경계를 기준으로 계산했습니다. 한 성이 여러 도대에 걸치는 경우가 많으며, 특정 프로젝트에서 어떤 도대를 쓸지는 현지 측량 또는 천연자원 주관 부서의 규정을 따릅니다(많은 도시가 자체 지방 독립 좌표계를 두기도 합니다).

<div data-lazy-table="0"></div>

## 6. 성 소재지의 도대와 CGCS2000 EPSG

<div data-lazy-table="1"></div>

전체 EPSG 코드(시안 80, 베이징 54 포함)는 [중국 상용 좌표계 EPSG 코드 빠른 조회](/learn/china-epsg-codes)를 참고하세요.

## 자주 묻는 질문 FAQ

<details>
<summary>Q: 3°대와 6°대의 중앙자오선은 어떤 관계인가요?</summary>

3°대의 중앙자오선은 3의 배수이고, 6°대의 중앙자오선은 6n − 3(예: 75°, 81°, 87°……)입니다. 6°대의 중앙자오선은 반드시 어떤 3°대의 중앙자오선이기도 하지만, 3°대의 중앙자오선 가운데 6°대의 중앙자오선인 것은 절반뿐입니다.

</details>

<details>
<summary>Q: 한 도시가 두 개의 3°대에 걸쳐 있으면 어느 것을 쓰나요?</summary>

보통 면적이 가장 넓은 도대, 또는 주성구가 속한 도대를 고르고, 전체 프로젝트에 같은 중앙자오선 하나를 통일해 사용해 접합 시 이음매가 생기지 않게 합니다. 많은 도시의 측량 주관 부서가 이에 대해 명확히 규정하고 있으니 현지 규정을 따르세요.

</details>

<details>
<summary>Q: 좌표의 횡좌표 앞 두 자리가 39면 무엇을 뜻하나요?</summary>

3°대 제39대를 뜻하며 중앙자오선은 117°E(39 × 3)입니다. 이것은 「도대번호 버전」 좌표로, CGCS2000의 EPSG:4527에 해당합니다.

</details>

<details>
<summary>Q: 제가 계산한 도대번호가 다른 사람이 말한 것과 다른 이유는?</summary>

먼저 3°대인지 6°대인지 확인하세요. 또 어떤 곳은 1.5°대나 임의의 중앙자오선을 쓰는 지방 독립 좌표계를 채택하는데, 이들은 표준 분대에 속하지 않습니다.

</details>

## 7. 데이터 출처

- 분대 규칙: 중국 측량에서 통용되는 가우스-크뤼거 6° / 3° 분대 방안이며, 도대번호, 중앙자오선과 EPSG 코드는 모두 PROJ 9.3.0 데이터베이스로 검증했습니다.
- 각 성 경도 범위: 성급 행정구역 경계(알리바바 클라우드 DataV 공개 GeoJSON)로 계산했고 소수 첫째 자리까지 남겼으며, 도대 선택 참고용일 뿐 권위 있는 경계로 쓰지 마세요.

## 지오코딩 빠른 조회 시리즈

- [행정구역 코드 전체 표](/learn/china-admin-division-codes)
- [신분증 앞 여섯 자리 지역 코드 대조](/learn/id-card-region-codes)
- [34개 성급 행정구역 한눈에 보기](/learn/china-provinces-overview)
- [중국 전국 번호판 코드 대조표](/learn/china-license-plate-codes)
- [중국 전국 전화 지역 번호표](/learn/china-telephone-area-codes)
- [중국 전국 우편번호표](/learn/china-postal-codes)
- [일본 우편번호표](/learn/japan-postal-codes)
- [중국 공항 IATA / ICAO 코드](/learn/china-airport-codes)
- [세계 국가 및 지역 코드(ISO 3166)](/learn/iso-3166-country-codes)
- [중국 상용 좌표계 EPSG 코드](/learn/china-epsg-codes)
- [용지·용해 분류 코드표](/learn/land-sea-use-classification-codes)
- [하천 국가표준 코드](/learn/china-river-codes)
