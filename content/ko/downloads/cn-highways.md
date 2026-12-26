---
slug: cn-highways
title: 전국 주요 도로 벡터 데이터(1:400만 기초지리 데이터베이스 SHP, 베이징 1954 좌표계)
summary: 국가 1:400만 기초지리정보 데이터베이스에서 추출한 주요 도로 레이어로, 주요 도로 선 요소 151개를 포함합니다. 베이징 1954 좌표계(Krasovsky 1940 타원체), Shapefile 형식이며 필드에는 도로명 국가표준 코드 GBCODE와 1:400만 요소 코드가 있어 전국 도로망 개요, 교통 주제도 제작, GIS 교육에 적합합니다.
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 도로, 교통, SHP, 벡터 데이터, 베이징 1954, 기초지리 데이터베이스, 국도, 도로망, 지리 데이터
access: gated
trigger: 主要公路
keywordAliases: 全国公路矢量, 中国主要公路shp, 国家公路数据
code: NSH-SHP-005
download: https://downloads.planetgis.cn/GIS/cn-highways.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP(ZIP 압축 파일)
size: 0.23 MB
---

> 이 데이터 패키지는 **국가 1:400만 기초지리정보 데이터베이스**(전국 기초 지리 벡터 데이터)에서 추출한 **주요 도로** 레이어입니다. 좌표계는 **베이징 1954(GCS_Beijing_1954, Krasovsky 1940 타원체)**이며 Shapefile(.shp) 형식으로 제공됩니다. 총 **레이어 1개, 선 요소 151개**이고 .shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx 파일이 모두 갖춰져 있어 QGIS / ArcGIS에 바로 불러올 수 있으며, 전국 규모의 도로망 개요와 교통 주제도 제작에 적합합니다.

![road_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-road_1.jpg)

## 데이터 내용

데이터에는 **레이어 1개**가 들어 있습니다.

- **주요 도로(major roads)**: 선 요소 **151**개. 속성 테이블 필드는 `FNODE_` / `TNODE_`(시작·끝 노드 번호), `LPOLY_` / `RPOLY_`(좌우 폴리곤), `LENGTH`(길이), `ROA_4M_` / `ROA_4M_ID`(1:400만 도로 요소 코드와 ID), `GBCODE`(국가표준 요소 분류 코드)입니다. `GBCODE`로 국도 / 성도 등 등급별 색상 지정과 필터링을 할 수 있습니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-road_d.jpg" alt="road_d" style="zoom:50%;" />

## 좌표계와 형식

레이어는 **베이징 1954 지리 좌표계**(GCS_Beijing_1954, Krasovsky 1940 타원체 기반, 경위도)를 사용하며 `.prj` 투영 파일이 패키지에 포함되어 있습니다. WGS84 / CGCS2000 배경 지도와 중첩하려면 QGIS의 「레이어 재투영」 또는 `ogr2ogr`로 좌표 변환을 하세요. 각 레이어는 독립된 Shapefile 데이터셋으로 `.shp / .shx / .dbf / .prj / .cpg`가 모두 갖춰져 있고 공간 인덱스 `.sbn / .sbx`도 첨부되어 있습니다.

## 사용 방법

1. **QGIS / ArcGIS**: 「벡터 레이어 추가」에서 .shp를 선택해 불러오고, `GBCODE` 또는 `ROA_4M_` 필드로 국도 / 성도의 등급별 색상을 지정합니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽어 도로망의 연결성, 접근성(Accessibility) 또는 버퍼 분석을 합니다.
3. **WebGIS 배경 지도**: `tippecanoe`로 MBTiles로 변환한 뒤 MapLibre / Leaflet에 불러와 전국 도로망 개요 배경 지도로 씁니다.

## 사용 시 유의사항

- 이 데이터는 **국가 기초지리정보 데이터베이스** 1:400만 축척 성과에서 나온 것으로 학습, 연구, 교육 지도 제작 참고에 적합합니다. 공개적으로 사용할 때는 《지도 관리 조례》와 측량 성과 보밀 관련 규정을 준수해야 합니다.
- 어떤 행정 경계, 국경도 **삭제·변경·왜곡할 수 없습니다**. 정식 지도 출판은 천연자원부가 심사한 표준 지도를 사용하고 심사번호를 표기해야 합니다.
- 데이터는 학습, 연구, 교육 참고용으로만 제공되며, 상업적 이용은 주관 부서에 직접 허가를 신청하세요.

## 적용 분야

전국 도로망 개요도, 교통 접근성 분석, 지역 교통 주제도 제작, GIS와 교통지리 교육 시연, 다른 1:400만 기초 지리 레이어(하천, 주거지 등)와 중첩한 종합 배경 지도 제작.
