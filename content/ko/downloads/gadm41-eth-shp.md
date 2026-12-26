---
slug: gadm41-eth-shp
title: GADM 4.1 에티오피아 행정구역 벡터 데이터 SHP(국경 / 지역주 / 특별시 / 존, WGS84)
summary: 에티오피아 GADM 4.1 행정구역 데이터셋으로, 국경, 11개 지역주·특별시, 79개 존의 Shapefile을 포함합니다. WGS84 지리좌표계로 QGIS / ArcGIS / Python 공간 분석과 지도 제작에 바로 사용할 수 있습니다.
date: 2026-10-11
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 에티오피아, 행정구역, 벡터 데이터, SHP, WGS84, QGIS, 지리 데이터
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_ETH_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 1.3 MB (1,338,970 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-13-gadm41-eth-shp-cover.jpg
---

> 이 데이터셋은 GADM(Global Administrative Areas, 세계 행정구역 데이터베이스) v4.1의 **에티오피아** 부분으로, Shapefile 형식의 행정구역 경계를 제공합니다. 압축 아카이브는 약 **1.3 MB (1,338,970 bytes)**입니다. GADM은 국제 학계에서 널리 참조되는 세계 행정구역 데이터 프로젝트로, 전 세계 400개가 넘는 국가와 지역의 고정밀 행정 경계를 포괄합니다. 동아프리카 고원에 위치하며 11개 지역주와 2개 특별시가 민족·언어 분포를 따라 구분되는 커피의 발상지입니다.

## 데이터 내용

패키지 안에는 행정 계층별로 Shapefile이 나뉘어 있습니다(각 계층에 `.shp / .shx / .dbf / .prj / .cpg`가 포함됩니다):

- **Level 0(국경)**: 요소 1개, 에티오피아 전국 경계. `GID_0`(국가 코드 ETH)와 `COUNTRY`(국가명) 필드입니다.
- **Level 1(지역주·특별시)**: **11개 요소**. `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1`(ISO 3166-2 코드), `HASC_1` 등의 필드가 있습니다.
- **Level 2(존)**: **79개 요소**입니다.
- **Level 3(더 세부적인 계층)**: **690개 요소**(이 패키지에만 있는 구성으로 대부분의 국가에서 GADM은 L2까지 제공합니다).

각 계층은 `GID_0 → GID_1 → GID_2` 코드로 엄격하게 중첩되어 집계하거나 드릴다운할 수 있습니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**이며 `.prj` 파일이 포함되어 있습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며 속성 표는 원본 데이터 언어(영어)로 저장됩니다.
- 기하 유형: 모든 계층이 POLYGON(MultiPolygon)입니다.

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 불러오고 `TYPE_1`, `TYPE_2`로 계층을 색상 구분합니다. 통계 표는 `NAME_2` 또는 `ISO_1`로 조인할 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_ETH_1.shp")`, `geopandas.sjoin`, `dissolve(by="NAME_1")`를 사용합니다.
3. **WebGIS**: `ogr2ogr`로 GeoJSON / MBTiles로 변환한 뒤 MapLibre / Leaflet에 연결합니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다. **학술 연구와 기타 비상업 용도는 무료**이며, 상업 이용·재배포는 공식 조건을 확인하세요.
- 이 데이터는 중국 외부 프로젝트가 정리한 것으로, **경계 표기 방식은 중국 정부의 입장을 나타내지 않습니다**. 중국 영역의 공식 지도 제작에는 천연자원부 표준 지도 서비스의 공식 데이터를 사용하고 《지도 관리 조례》를 준수하세요.
- WGS84는 CGCS2000과 센티미터 수준의 차이가 있으므로 공식 성과는 먼저 변환해 확인하세요.

## 활용 분야

에티오피아 지역 지리 교육, 행정 단계별 인구·경제·생태 주제도 제작, 공간 보간과 지역 통계, 원격탐사 영상의 행정구역별 클리핑, 다국적 연구에서 통일된 행정 체계에 맞춰 정렬하는 작업 등에 활용할 수 있습니다.

## 온라인 인터랙티브 지도

- [에티오피아 행정구역 인터랙티브 지도](/maps/eth-regions)
