---
slug: global-airport-codes
title: 세계 공항 코드 조회 지도 · IATA / ICAO 검색
cover: /maps/global-airport-codes/cover.svg
summary: OurAirports 퍼블릭 도메인 CSV(2026-12-27 스냅샷) 기반의 세계 공항 코드 검색 지도. 정기 여객편이 있는 4,333개 공항을 기본 표시하며 IATA 3자리·ICAO 4자리 코드, 공항명, 도시, 국가로 검색할 수 있습니다. 지도와 결과 목록 양방향 연동, 좌표·해발·데이터 날짜 표시. 실시간 항공편 정보가 아닙니다.
link: /maps/global-airport-codes/full
order: 106
date: 2026-12-28
category: 인터랙티브 지도
topics: 인문지리
scope: 세계
tags: 세계 공항,공항 코드,IATA,ICAO,공항 검색,인터랙티브 지도,OurAirports,항공,교통지리
---

## 소개

**항공권에는 `PEK`, 비행계획서에는 `ZBAA`——같은 베이징 수도국제공항에 두 가지 코드 체계가 있습니다.**

이 지도는 [OurAirports](https://ourairports.com/data/) 퍼블릭 도메인 CSV(매일 갱신, 본 페이지는 **2026-12-27** 스냅샷)를 바탕으로 **정기 여객편이 있는 4,333개 공항**을 기본으로 보여줍니다. `PEK`, `ZBAA`, `Beijing`, `Japan` 중 아무것이나 입력하면 지도와 결과 목록이 함께 좁혀지고, 점을 선택하면 좌표·해발·IATA / ICAO 코드·데이터 날짜를 볼 수 있습니다.

> **주의**: 이 페이지는 공개 공항 기초 자료이며 **실시간 항공편 정보가 아니고 공식 항공정보(AIP)·항법 데이터도 아닙니다**. 코드와 해발은 변경될 수 있습니다.

## 주요 기능

- **코드 정확 일치 우선 검색**：3자리는 IATA, 4자리는 ICAO를 우선하며 공항명·도시·국가명(중영일한)도 검색됩니다. 1~2자리 라틴 문자는 코드 접두사로만 제한해 잡음을 줄입니다.
- **정기 여객편 기본 표시**：기본 데이터는 약 390KB이며, 대형 / 중형 / 소형 공항, 수상기지 등, 헬기장, 전체 데이터로 전환할 때만 추가 데이터를 불러옵니다.
- **지도와 결과 목록 양방향 연동**：지도 점을 누르면 해당 행이 강조되고, 목록 행을 누르면 지도가 이동합니다. `#a/PEK` 링크로 개별 공항을 공유할 수 있습니다.
- **데이터 날짜 명시**：WGS84 좌표, 해발(m), 공항 유형, 정기편 여부와 함께 `2026-12-27`을 표시합니다.
- **4개 언어 검색 진입점**：[中文](/maps/global-airport-codes)、[English](/en/maps/global-airport-codes)、[日本語](/ja/maps/global-airport-codes)、[한국어](/ko/maps/global-airport-codes)。

## 사용법

1. [전체 화면 지도](/ko/maps/global-airport-codes/full)를 열면 정기 여객편이 있는 4,333개 공항이 표시됩니다.
2. 검색창에 **`PEK`** 또는 **`ZBAA`**를 입력하면 베이징 수도국제공항이 나옵니다. `ICN`, `KJFK`, `Heathrow`, `Japan`도 시도해 보세요.
3. 국가 드롭다운이나 주요 국가 바로가기로 해당 국가에 맞추고 목록을 좁힐 수 있습니다.
4. 유형 칩으로 헬기장·전체 데이터를 필요 시 불러오고, 상세 카드에서 좌표·해발·코드를 확인합니다.

## 자주 묻는 질문

<details>
<summary>Q: IATA 코드와 ICAO 코드의 차이는 무엇인가요?</summary>

IATA 3자리 코드는 항공권·탑승권·수하물 태그용(`PEK`, `ICN`), ICAO 4자리 코드는 비행계획·관제·항공도·기상보고용(`ZBAA`, `RKSI`)입니다. 두 코드 모두 검색할 수 있습니다.

</details>

<details>
<summary>Q: 실시간 항공편 정보인가요?</summary>

아닙니다. 2026-12-27 공개 데이터 스냅샷이며 운항편, 활주로 상태, NOTAM은 포함되지 않습니다. 공식 항공정보·항법 데이터가 아닙니다.

</details>

<details>
<summary>Q: 중국 홍콩·중국 마카오·중국 대만 공항은 어떻게 집계되나요?</summary>

중국(CN)의 일부로 합산하고 상세 카드에 세부 지역을 표시하며, 별도 국가로 집계하지 않습니다.

</details>

## 관련 페이지

- [중국 공항 코드표](/ko/learn/china-airport-codes)：중국 268개 운항공항의 IATA / ICAO 대조표.
- [2025 세계 공항 분포 데이터 SHP](/ko/downloads/global-airports-2025)：82,262개 WGS84 벡터 점 데이터.
- [세계 항만 분포 지도](/maps/world-ports)：해상 관문과 항공 관문 비교.

**출처**：[OurAirports Open Data](https://ourairports.com/data/)(퍼블릭 도메인, 2026-12-27), 국가명은 Unicode CLDR. 실시간 항공편 정보가 아니며 공식 항법 데이터도 아닙니다.
