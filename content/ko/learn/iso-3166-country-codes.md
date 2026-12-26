---
slug: iso-3166-country-codes
title: "세계 국가 및 지역 코드표(ISO 3166-1): 2자리·3자리·숫자 코드와 명칭 대조"
summary: "ISO 3166-1의 전체 249개 국가 및 지역 코드를 2자리(CN), 3자리(CHN), 숫자(156) 코드, 국가·지역 명칭, UN M49 지리 구역과 함께 대륙별로 정리해 즉시 검색할 수 있게 한 표입니다. 세 가지 코드의 용도, 올림픽·FIFA 코드와의 차이, GIS 데이터 연결 및 GADM 파일 명명에서의 사용법을 설명합니다."
date: 2026-11-15
category: Geography Basics
subject: Human Geography
tags: ISO 3166, 국가 코드, 국가 및 지역 코드, GB/T 2659, 3글자 코드, GADM, GIS 데이터
tableSearch: true
tableSearchPlaceholder: "2자리 / 3자리 코드, 숫자 코드 또는 국가명을 입력하세요. 예: JPN / 392 / 일본"
---

> 이 페이지에는 ISO 3166-1의 **249개** 국가 및 지역 코드(2자리·3자리·숫자)가 모두 수록되어 있으며, 명칭과 UN M49 지리 구역이 대륙별로 정리되어 있습니다. 상단 검색창에 `JPN`, `392`, `일본` 또는 `Japan`을 입력해 바로 찾을 수 있습니다.

## 1. ISO 3166-1이란

ISO 3166-1은 국제표준화기구(ISO)가 발표한 **국가 및 지역 코드 표준**이며, 중국의 동등 국가표준은 **GB/T 2659.1 《세계 각국과 지역 및 그 행정구역 명칭 코드 제1부: 국가 및 지역 코드》**입니다. 이 표준은 각 국가와 지역에 세 가지 코드를 규정합니다.

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>형식</th><th>흔한 용도</th></tr>
  </thead>
  <tbody>
    <tr><td>alpha-2 2자리</td><td><code>CN</code></td><td>국가 코드 최상위 도메인(.cn), 언어 지역 식별자(zh-CN), IP 지리 정보 DB, 은행 SWIFT 코드 5~6번째 자리</td></tr>
    <tr><td>alpha-3 3자리</td><td><code>CHN</code></td><td>여권 기계 판독 영역, UN 통계, GIS 데이터(GADM, Natural Earth의 ISO_A3 필드)</td></tr>
    <tr><td>numeric 숫자</td><td><code>156</code></td><td>UN M49 통계 코드와 일치하며 라틴 문자에 의존하지 않아 다국어 시스템에 적합</td></tr>
  </tbody>
</table>
</div>

## 2. 헷갈리기 쉬운 예시

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>2자리</th><th>3자리</th><th>숫자</th><th>국가</th><th>설명</th></tr>
  </thead>
  <tbody>
    <tr><td><code>CN</code></td><td><code>CHN</code></td><td><code>156</code></td><td>중국</td><td>도메인 .cn, 여권 국적란 CHN, GADM 파일명 gadm41_CHN</td></tr>
    <tr><td><code>US</code></td><td><code>USA</code></td><td><code>840</code></td><td>미국</td><td>도메인 .us, IP 지리 정보 DB의 국가 필드 US</td></tr>
    <tr><td><code>JP</code></td><td><code>JPN</code></td><td><code>392</code></td><td>일본</td><td>올림픽 코드도 JPN이지만 항상 ISO와 일치하지는 않음</td></tr>
    <tr><td><code>GB</code></td><td><code>GBR</code></td><td><code>826</code></td><td>영국</td><td>도메인은 .gb가 아니라 .uk임에 주의</td></tr>
    <tr><td><code>DE</code></td><td><code>DEU</code></td><td><code>276</code></td><td>독일</td><td>올림픽 / FIFA 코드는 DEU가 아니라 GER</td></tr>
  </tbody>
</table>
</div>

올림픽 코드(IOC), 국제축구연맹(FIFA) 코드, 국제 차량 등록 코드(예: 독일 차량 뒤쪽의 D)는 **모두 ISO 3166이 아닙니다**. 데이터를 연결할 때 섞어 쓰지 마세요.

## 3. GIS에서 어떻게 쓰나

- **통계 데이터 연결**: 세계은행, 유엔 등 기관의 국가별 데이터에는 거의 모두 ISO alpha-3 필드가 있습니다. 이것으로 세계 행정구역 벡터를 연결하는 것이 국가명으로 맞추는 것보다 훨씬 안정적입니다(이름에는 약칭, 옛 이름, 다양한 철자가 있습니다).
- **GADM 데이터**: GADM 파일은 alpha-3로 이름을 붙입니다(예: `gadm41_JPN_1.shp`). 아래 표에서 "GADM 데이터" 링크가 있는 국가는 이 사이트에서 바로 내려받을 수 있는 행정구역 벡터를 정리해 두었습니다.
- **Natural Earth**: 일부 요소의 `ISO_A3` 필드가 `-99`(분쟁 지역 등)인 경우가 있으니, 이때는 `ADM0_A3` 필드를 대신 쓰세요.

## 4. 국가 및 지역 코드 전체 표(대륙별)

### 아시아(51개)

<div data-lazy-table="0"></div>

### 유럽(51개)

<div data-lazy-table="1"></div>

### 아프리카(60개)

<div data-lazy-table="2"></div>

### 아메리카(57개)

<div data-lazy-table="3"></div>

### 오세아니아(29개)

<div data-lazy-table="4"></div>

### 기타(1개)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>2자리</th><th>3자리</th><th>숫자</th><th>명칭</th><th>영어 명칭(ISO)</th><th>구역(UN M49)</th></tr>
  </thead>
  <tbody>
    <tr><td><code>AQ</code></td><td><code>ATA</code></td><td><code>010</code></td><td>남극</td><td>Antarctica</td><td>—</td></tr>
  </tbody>
</table>
</div>

## 자주 묻는 질문 FAQ

<details>
<summary>Q: 중국의 ISO 코드는 무엇인가요?</summary>

2자리 `CN`, 3자리 `CHN`, 숫자 `156`입니다. 중국 홍콩, 중국 마카오, 중국 타이완은 ISO 3166-1에서 별도 코드를 가집니다(HK / HKG / 344, MO / MAC / 446, TW / TWN / 158). 이 페이지의 명칭은 중국의 표준 표기 방식에 따라 수록했습니다.

</details>

<details>
<summary>Q: ISO 3166-1에는 코드가 모두 몇 개인가요?</summary>

현재 ISO 3166-1에는 공식적으로 배정된 코드가 모두 249개 있습니다. 주권 국가뿐 아니라 속령과 특별 지역(예: 남극 AQ)도 포함하므로, 이 숫자는 유엔 회원국(193개)보다 많습니다.

</details>

<details>
<summary>Q: ISO 3166-2는 또 무엇인가요?</summary>

ISO 3166-2는 각국의 **1차 행정구역** 코드로, 형식은 "국가 2자리-구역 코드"입니다. 예를 들어 `CN-GD`는 광둥성, `JP-13`은 도쿄도, `US-CA`는 캘리포니아주입니다.

</details>

<details>
<summary>Q: 영국의 코드는 GB인데 도메인은 왜 .uk인가요?</summary>

영국의 ISO 코드는 GB / GBR이지만 인터넷 초기에 .uk가 이미 쓰이고 있었고 이후에도 그대로 이어졌습니다. 그래서 도메인이 유일한 예외입니다.

</details>

<details>
<summary>Q: 국가 이름이 바뀌면 코드도 바뀌나요?</summary>

이름이 바뀌었다고 해서 코드가 꼭 바뀌는 것은 아닙니다. 예를 들어 튀르키예는 영문명이 Türkiye로 바뀌었고 스와질란드는 에스와티니로 바뀌었지만, 코드는 각각 TR / TUR, SZ / SWZ 그대로입니다. 국가가 분리되거나 합병될 때 주로 코드가 새로 생기거나 폐지됩니다.

</details>

## 5. 데이터 출처

- 코드와 구역: ISO 3166-1 및 유엔 통계국 M49 표준, 오픈 데이터셋 [lukes/ISO-3166-Countries-with-Regional-Codes](https://github.com/lukes/ISO-3166-Countries-with-Regional-Codes)에서 정리.
- 명칭: Unicode CLDR 간체 중국어 지역 명칭을 바탕으로 중국 타이완·중국 홍콩·중국 마카오 등의 명칭을 중국 표준 표기에 맞게 조정했습니다. 공식 문서의 명칭은 GB/T 2659.1과 외교부가 발표한 국가 및 지역 명칭을 기준으로 하세요.
- 관련 자료: [GADM 세계 각국 행정구역 벡터 데이터](/downloads)(자료실에서 "GADM" 검색).

## 지오코딩 빠른 조회 시리즈

- [행정구역 코드 전체 표](/learn/china-admin-division-codes)
- [주민등록번호 앞 6자리 지역 코드 대조](/learn/id-card-region-codes)
- [34개 성급 행정구역 일람](/learn/china-provinces-overview)
- [전국 번호판 코드 대조표](/learn/china-license-plate-codes)
- [전국 전화 지역번호 표](/learn/china-telephone-area-codes)
- [세계 휴대전화 국가번호 표](/learn/world-phone-country-codes)
- [전국 우편번호 표](/learn/china-postal-codes)
- [일본 우편번호 표](/learn/japan-postal-codes)
- [전국 공항 3자리 / 4자리 코드](/learn/china-airport-codes)
- [중국 상용 좌표계 EPSG 코드](/learn/china-epsg-codes)
- [가우스-크뤼거 구역 번호 대조](/learn/gauss-kruger-zone-table)
- [토지·해역 이용 분류 코드표](/learn/land-sea-use-classification-codes)
- [하천 국가표준 코드](/learn/china-river-codes)
