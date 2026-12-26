---
slug: global-nuclear-power-2025
title: 글로벌 원자력 발전기·원자력 시설 분포 데이터 SHP(GNPT 2025-09, WGS84, Point, 1,387기 / 485개 부지)
summary: Global Energy Monitor 「글로벌 원자력 발전소 트래커」(Global Nuclear Power Tracker, GNPT, 2025년 9월 발표판)를 기반으로 정리한 글로벌 원자력 벡터 데이터셋으로, 발전기급(1,387기)과 부지급(485개 부지) 두 Point 레이어를 포함합니다. WGS84 좌표계이며 속성에는 국가, 프로젝트명, 발전기명, 순용량, 운영 상태, 원자로형, 모델, 상업운전·해체 날짜, 소유주, 운영사 및 GEM 위키 링크가 있습니다. 글로벌 원자력 설치 용량 구도, 원자로형 구성, 건설·해체 추세 분석에 적합합니다. 데이터 라이선스 CC BY 4.0.
date: 2026-10-07
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 글로벌 원자력, 원자력발전소, 원자력 발전기, GNPT, Global Energy Monitor, 원자로형, Shapefile, WGS84, 벡터 데이터, 에너지 지리, 지리 데이터
access: gated
trigger: 全球核电站分布数据
keywordAliases: 全球核电数据, 核电站分布数据, 全球核电SHP, GNPT
code: NSH-GIS-017
download: https://downloads.planetgis.cn/GIS/global-nuclear-power-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-global-nuclear-power-2025-cover.jpg
format: SHP(ZIP 압축 파일)
size: 0.19 MB
source: Global Energy Monitor, Global Nuclear Power Tracker(2025-09 발표판, CC BY 4.0)
---

> 이 데이터셋은 **Global Energy Monitor(GEM)**의 **Global Nuclear Power Tracker(GNPT)** 2025년 9월 발표판(파일 이름에 2025-09 표기)을 기반으로 정리했으며, Shapefile 형식으로 **두 레이어**를 제공합니다: **발전기급 1,387기**와 **부지급 485개 부지**. 모두 Point(점) 요소이고 좌표계는 일괄 **GCS_WGS_1984(WGS84, EPSG:4326 경위도)**이며 `.prj`가 함께 포함됩니다. 속성은 국가, 프로젝트명, 발전기명, 순용량, 운영 상태, 원자로형, 모델, 건설 착공／최초 임계／최초 병입／상업운전／해체 날짜, 소유주와 운영사, 경위도, UN 지리 구역, GEM 위키 링크를 포괄하며, 패키지에는 중영문 데이터 출처 설명 `_README.txt`가 별도로 들어 있습니다. 데이터 라이선스는 **Creative Commons Attribution 4.0(CC BY 4.0)**으로 자유롭게 사용할 수 있으나 출처를 표시해야 합니다.



![hedian_1](https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_1.jpg)

![hedian_2](https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_2.jpg)

## 데이터 내용

데이터 패키지에는 **Point 레이어 2개**가 있으며 `.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx`가 모두 갖춰져 있습니다. **두 레이어는 일대일로 대응하며 `GEM locati` 필드로 연결할 수 있습니다**:

- **글로벌 원자력 발전기_GNPT_2025-09(1,387기)**: 각 레코드는 **발전기 하나**입니다. 같은 원자력발전소에 발전기가 여러 기 있으면 레코드도 여러 개이므로, 미국처럼 대형 발전기가 많은 국가의 레코드 수가 가장 많습니다(410건). 「설치 용량, 발전기 수, 원자로형 구성」 통계를 내는 주 레이어입니다.
- **글로벌 원자력 시설 지점_GNPT_2025-09(485개 부지)**: **GEM location ID** 기준으로 중복을 제거해 같은 프로젝트 부지의 여러 발전기를 하나의 레코드로 합친 것입니다. 속성에는 `Unit Count`(발전기 수), `Total Capa`(부지 총용량), `Unit Statu`(상태 집합), `Reactor Ty`(원자로형 집합)이 있습니다. **포인트 지도 제작, 기호 등급화, 배경지도 표점**에는 이 레이어를 써서 같은 위치에 여러 점이 겹치는 것을 피하세요.

두 레이어의 발전기 수 기준은 일치합니다. 부지 레이어의 `Unit Count` 합계가 1,387으로 발전기 레이어 레코드 수와 정확히 같습니다.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-07-hedian_0.jpg" alt="hedian_0" style="zoom:67%;" />

## 필드 설명

Shapefile 필드명은 최대 **10글자**여서 원본 파일의 긴 필드명이 강제로 잘렸으며, 이 데이터에서 가장 혼란스러운 부분입니다. 복원한 대응 관계는 다음과 같습니다(공식 XLSX와 KML을 근거로 추정했으므로 사용 전에 확인을 권장합니다):

- **식별과 위치**: `Date Last`(데이터 갱신 날짜), `Country/Ar`(Country/Area, 국가/지역), `Project Na`(프로젝트명), `Unit Name`(발전기 번호), `Latitude` / `Longitude`(위도 / 경도), `City`, `State/Prov`(주 / 성), `Local Area`, `Major Area`, `Subregion` / `Region`(UN 부지역 / 대륙)
- **규모와 상태**: `Capacity (`(Capacity (MW), 발전기 순용량, 단위 MW), `Reference`(참고 순용량), `Design Net`(설계 순용량), `Thermal Ca`(열출력), `Status`(발전기 상태)
- **원자로형**: `Reactor Ty`(Reactor Type, 원자로형), `Model`(구체 모델, 예: Hualong One, PHWR KWU)
- **시간선**: `Constructi`(착공), `First Crit`(최초 임계), `First Grid`(최초 병입), `Commercial`(상업운전), `Start Year`(가동 연도), `Retirement`(해체 연도), `Retireme_1`(해체 날짜), `Cancellati`(취소 연도), `Planned Re`(해체 계획 여부)
- **소유**: `Owner` / `Owner Name`(소유주 및 지분 비율), `Operator` / `Operator N`(운영사)
- **위치와 출처**: `Location A`(Location Accuracy, 위치 정확도), `GEM locati`(부지 ID), `GEM unit I`(발전기 ID), `Wiki URL`(GEM 공식 위키 항목)

**`.cpg`에 UTF-8이 선언되어 있어** QGIS / ArcGIS가 보통 자동으로 인식합니다. 일부 비ASCII 이름(라틴아메리카, 프랑스식 인명 등)이 이상하게 표시되면 불러올 때 UTF-8을 수동으로 지정하세요.

## 범위와 알려진 공백

- **실측 범위 59개 국가/지역, 1,387기**(발전기 레이어). 대륙별 분포는 유럽 576기, 아메리카 481기, 아시아 284기, 아프리카 46기입니다. 발전기 수 상위 5개국은 미국(410), 러시아(124), 영국(88), 프랑스(83), 일본(81)입니다.
- **운영 중 발전기 363기, 합계 340,443 MW(약 340 GW)**로 31개 국가/지역에 분포합니다. 운영 기수 상위는 미국 94기, 프랑스 57기, 러시아 36기, 한국 26기, 인도 21기, 캐나다 19기, 우크라이나 15기, 일본 14기입니다.
- **상태 구분은 10가지**입니다: operating(운영 중) 363, cancelled(취소) 310, announced(발표) 235, retired(해체) 221, pre-construction(착공 전) 117, cancelled - inferred 4 y(4년 넘게 진행이 없어 취소로 추정) 47, construction(건설 중) 43, mothballed(휴지) 25, shelved(보류) 15, shelved - inferred 2 y 11. 「현재 운영 중」 주제를 만들 때는 반드시 **먼저 Status로 필터링**해야 하며, 그렇지 않으면 역사적으로 취소되거나 해체된 프로젝트까지 함께 집계됩니다.
- **원자로형 구성(17종)**: 가압수형 원자로 pressurized water reactor 665기, 비등수형 원자로 boiling water reactor 184기, 소형 모듈 원자로 small modular reactor 140기, 미표기 127기, 중수 가압형(PHWR/CANDU류) pressurized heavy water reactor 87기, 기체 냉각형 원자로 gas-cooled reactor 58기, 흑연 감속 경수 냉각형 원자로 light water graphite reactor 34기, 고온 기체 냉각형 원자로 high temperature gas reactor 26기, 고속 증식형 원자로 fast breeder reactor 22기이며, 나머지는 고급 비등수형 원자로, 액체금속 고속로, 용융염 원자로, 마이크로 원자로 등 소수 유형입니다.
- **가동 연도 범위는 1951—2040년**(후자는 건설 중／계획 프로젝트의 예상 연도)이며, 원자로 노령 구조 분석에 쓸 수 있습니다.
- **위치 정확도**: 발전기 레이어 1,025건은 exact(정확), 362건은 approximate(근사)입니다. 계획 프로젝트의 좌표는 대부분 근사 위치이므로 공학 규모 분석에 쓰기에는 적절하지 않습니다.
- ⚠️ **중요한 공백: 이 패키지의 실측 데이터에는 중국 본토와 중국 대만 지역의 원자력 발전기가 포함되지 않았습니다**. 59개 국가/지역 목록에 China / Taiwan 값이 없으며, 이는 좌표계나 읽기 방식 때문에 누락된 것이 아니라 원본 데이터 정리 과정의 필터링 결과입니다. **완전한 글로벌 원자력 구도를 만들려면 중국 원자력 데이터를 직접 보충해야 하며**(중국 원자력산업협회 공개 발전기 목록 참고 가능), 그렇지 않으면 심각한 지역 구조 편향이 생깁니다.
- ⚠️ **수량 기준 차이**: 패키지 안 `_README.txt`에는 「1,749개 점 / 571개 점 / 61개 국가」로 적혀 있지만 실제 Shapefile의 **1,387 / 485 / 59**와 일치하지 않습니다. **모든 통계는 실제로 불러온 데이터를 기준으로 하세요**; 이 사이트의 숫자는 모두 Shapefile 실측 결과입니다.
- 이 데이터셋의 「원자력 시설 지점」은 GNPT의 **원자력 프로젝트 부지**를 뜻하며, 우라늄 광산, 우라늄 농축공장, 핵연료 제조공장, 핵폐기물 처분장과 순수 연구용 원자로는 **포함하지 않습니다**.

## 좌표계와 형식

일괄 **GCS_WGS_1984(WGS84, EPSG:4326 경위도)**이며 `.prj`가 함께 제공되어 티엔디투, 가오더, OSM 등 웹 배경지도와 자연스럽게 정렬됩니다. 압축 후 패키지 **0.19 MB**, 압축 해제 후 약 **4.04 MB**(15개 파일)이며 바로 불러올 수 있고 투영 변환이 필요 없습니다.

## 사용 방법

1. **QGIS / ArcGIS**: 부지 레이어는 지도 제작에 사용합니다 — `Total Capa`로 등급 기호(Graduated)를 적용해 버블 크기를 만들고, `Status` 필드는 합쳐진 다중값 집합이지만 표현식 `strpos("Unit Statu", 'operating') >= 0`으로 부지에 운영 중 발전기가 있는지 판정할 수 있습니다. 발전기 레이어는 통계에 사용합니다 — `Country/Ar`로 구역 통계를 집계하거나 `Start Year`로 노령 히스토그램을 만듭니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽고 ` df.groupby('Status')['Capacity ('].sum()` 로 상태별 설치 용량을 구합니다. `matplotlib` 또는 `plotly`로 원자로형 구성 원형 차트와 설치 순위 막대그래프를 그립니다.
3. **WebGIS 주제 지도**: 부지 레이어를 `ogr2ogr`로 GeoJSON으로 변환하면 MapLibre / Leaflet 데이터 원천으로 바로 쓸 수 있습니다. `GEM locati`를 join key로 삼아 발전기 레이어를 `sum(capacity)`로 집계해 부지 속성에 기록하면, 프런트엔드가 485개 점만 불러와 상호작용 성능과 정보량을 모두 얻을 수 있습니다.

## 사용 시 유의사항

- 데이터 출처 **Global Energy Monitor, Global Nuclear Power Tracker, September 2025 release**, 라이선스 **CC BY 4.0**: 자유롭게 복제·수정·재배포할 수 있으나 **출처를 표시**하고 라이선스 고지를 유지해야 합니다. 권장 인용 형식: Global Energy Monitor, Global Nuclear Power Tracker, September 2025 release.(공식 페이지 https://globalenergymonitor.org/projects/global-nuclear-power-tracker/)
- 데이터의 국가/지역 이름은 GEM 원래 표기를 따릅니다. 이 데이터셋은 **어떤 국경과 행정 경계도 포함하지 않습니다**. 지도에 국경, 해안선 또는 남중국해 10단선을 표현해야 한다면 천연자원부가 발표한 표준지도를 기준으로 해야 하며, 국경과 10단선을 **삭제·변형·이동·왜곡하는 것은 엄격히 금지**됩니다.
- 같은 좌표에 여러 프로젝트 부지와 여러 시기 발전기가 있을 수 있습니다. 「운영 중」 용량은 버전에 따라 월 단위로 갱신되므로 공식 보고서에 쓰기 전에 GEM 공식 사이트의 최신 발표판을 확인하세요.
- 데이터는 학습, 연구, 교육 지도 작성 참고용으로만 제공합니다. 원자력 시설의 고정밀 좌표를 공개할 때는 해당 국가의 관련 법규를 준수하세요.

## 활용 분야

글로벌 원자력 설치 용량 구도와 원자로형 구성 분석, 운영／건설 중／해체 발전기의 시간적 변화, 글로벌 에너지 전환과 저탄소 전원 지리, 소유주 집중도와 원자력 산업망 분석, 세계 지리와 에너지 지리 교육 시연, WebGIS 글로벌 원자력 주제 배경지도.

## 온라인 인터랙티브 지도

이 데이터셋은 등급 필터, 개별 지점 조회, 모바일 탐색을 지원하는 인터랙티브 온라인 지도로도 제작되었습니다:

- [글로벌 원자력발전소 분포 인터랙티브 지도](/maps/world-nuclear)
