---
slug: world-heritage-2025
title: 2025 세계유산 목록 벡터 데이터셋 SHP(전 세계 1,248곳 + 중국 59곳 · WGS84)
summary: 2025년 세계유산 목록의 공간 벡터 데이터셋으로, 전 세계 1,248곳의 세계유산(문화유산 972, 자연유산 235, 복합유산 41)과 별도의 중국 부분집합 59곳을 포함합니다. Shapefile 형식, WGS84 좌표계, 다언어 및 등재 기준 속성 필드 49개를 갖추어 QGIS / ArcGIS / Python 공간 분석과 세계유산 주제도 제작에 바로 쓸 수 있습니다.
date: 2026-09-20
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 세계유산, 세계유산 목록, UNESCO, SHP, 벡터 데이터, WGS84, 문화유산, 자연유산, 지리 데이터
access: gated
trigger: 世界遗产名录2025
keywordAliases: 世界遗产SHP, 世界遗产矢量, 世界遗产名录数据
code: NSH-WH-001
download: https://downloads.planetgis.cn/GIS/world-heritage-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP(ZIP 압축 파일)
size: 1.33 MB
---

> 이 데이터셋은 **2025년 세계유산 목록(World Heritage List)의 공간 벡터 데이터**로, 유네스코 세계유산센터(UNESCO World Heritage Centre)가 공개한 목록 공간 데이터에서 정리했습니다. 좌표계는 **GCS_WGS_1984(EPSG:4326, WGS84 지리 좌표)**, 인코딩은 **UTF-8**이며 Shapefile(.shp) 형식으로 제공되고 압축 파일은 약 **1.33 MB**입니다. **공식 심사번호가 없으며** 국제 공개 데이터셋으로, 필드 구조는 UNESCO 공식 스키마와 일치합니다.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_2.jpg" alt="sjyc_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_3.jpg" alt="sjyc_3" style="zoom:50%;" />

## 데이터 내용

압축 파일 안에는 **2개의 Shapefile 데이터셋**이 있습니다.

- **전 세계 데이터셋(2025 세계유산 목록 데이터셋)**: 세계유산 요소 **1,248**곳으로, 문화유산 **972**곳, 자연유산 **235**곳, 복합유산 **41**곳입니다. 지역별로는 유럽과 북아메리카 579곳, 아시아·태평양 303곳, 라틴아메리카와 카리브 153곳, 아프리카 112곳, 아랍 국가 97곳입니다(일부 다국가 유산은 여러 지역에 걸쳐 집계).
- **중국 부분집합(2025 세계유산 목록 데이터셋_중국)**: **59**곳으로, 타이산, 만리장성, 명·청 황궁, 둔황 막고굴, 진시황릉 및 병마용갱, 황산, 주자이거우 등이 포함됩니다.

각 데이터셋의 속성 테이블은 **49개 필드**를 가지며, 핵심 필드는 `name_zh` / `name_en`(중국어·영어 명칭), `category`(유산 유형 Cultural/Natural/Mixed), `criteria_t`(등재 기준 i–x), `region_en`(소속 지역), `states_nam`(소속 국가), `date_inscr`(등재 연도), `longitude` / `latitude`(중심점 경위도), `danger`(위기 유산 여부), `iso_code`(ISO 국가 코드) 등입니다. 유형, 지역, 국가별로 바로 필터링·통계하거나 지도에서 단계별 색상으로 표시할 수 있습니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-20-sjyc_1.jpg" alt="sjyc_1" style="zoom:50%;" />



## 좌표계와 형식

모든 레이어는 **GCS_WGS_1984 / EPSG:4326** 지리 좌표계(경위도)를 통일해 쓰며, `.prj` 투영 파일이 패키지에 포함되어 투영을 직접 정의할 필요가 없습니다. 각 데이터셋은 `.shp / .shx / .dbf / .prj / .cpg`를 갖추고 있고, 전 세계 데이터셋에는 `.sbn / .sbx` 공간 인덱스와 `.xml` 메타데이터가 추가로 들어 있습니다. 텍스트 인코딩은 `.cpg`가 지정하며(UTF-8), 중국어 명칭도 정상적으로 표시됩니다.

## 사용 방법

1. **QGIS / ArcGIS**: 「벡터 레이어 추가」에서 .shp를 선택하면 바로 불러옵니다. `category`로 문화 / 자연 / 복합 유산을 구분해 단계별 색상으로 나누거나 `region_en`으로 대륙별 통계를 낼 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽고 `matplotlib` / `keplergl`로 그리거나, 국가 / 지역별 수량 통계와 커널 밀도 분석을 합니다.
3. **WebGIS 시각화**: `tippecanoe`로 MBTiles / Vector PG로 변환하거나 MapLibre / Leaflet / Cesium에 불러와 세계유산 분포 인터랙티브 지도를 만듭니다.
4. **교육과 대중화**: `longitude` / `latitude` 중심점으로 Google Earth / 톈디투에서 빠르게 위치를 찾아 세계유산 순례 주제를 만들 수 있습니다.

## 사용 시 유의사항

- 이 데이터는 **UNESCO 세계유산센터 공개 데이터셋**입니다. 공개 사용 시 출처(UNESCO World Heritage Centre)와 데이터 연도를 표기하는 것이 좋으며, 속성 필드의 공식 의미는 UNESCO 발표 문서를 기준으로 합니다.
- 데이터는 점 / 면 요소의 공간 표현입니다. 중국과 그 주변 지역을 다루는 지도를 만들 때 국경, 행정 경계와 남중국해 10단선 표기를 **변경해서는 안 되며**, 공개 용도는 《지도 관리 조례》와 측량 성과 보밀 관련 규정을 준수해야 합니다.
- WGS84와 국내 공식 지도 제작에 주로 쓰는 CGCS2000은 센티미터급 차이가 있습니다. 정식 출판이나 교육용 벽걸이 지도에 쓰기 전에 최신 공식 데이터와 좌표 기준을 확인하는 것이 좋습니다.
- 데이터는 학습, 과학 연구와 교육용 지도 제작 참고로만 제공하며, 상업적 이용은 데이터 제공자에게 직접 허가를 신청하세요.

## 적용 분야

세계유산 분포 주제도, 문화유산 / 자연유산 공간 구도 연구, 지리·역사 교육과 대중화, 문화관광 노선 시각화, UNESCO 목록 데이터를 활용한 뉴스·보고서 삽화, QGIS / ArcGIS 입문 공간 분석 연습 등.
