---
slug: cn-rivers-1
title: 전국 1급 하천 벡터 데이터(1:400만 기초지리 데이터베이스 SHP, 베이징 1954 좌표계)
summary: 국가 1:400만 기초지리정보 데이터베이스에서 가져온 1급 하천 레이어로, 하천 선 840개와 하천 수역 면 544개를 포함합니다. 베이징 1954 좌표계(Krasovsky 1940 타원체), Shapefile 형식이며 필드에는 하천명, 국가표준 코드 GBCODE와 1:400만 요소 코드가 있어 전국 수계 지도 제작, 수문 분석과 GIS 교육에 적합합니다.
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 하천, 수계, SHP, 벡터 데이터, 베이징 1954, 기초지리 데이터베이스, 수문, 1급 하천, 지리 데이터
access: gated
trigger: 一级河流
keywordAliases: 全国河流矢量, 中国一级河流shp, 主要河流数据
code: NSH-SHP-006
download: https://downloads.planetgis.cn/GIS/cn-rivers-1.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_2.jpg
format: SHP(ZIP 압축 파일)
size: 0.76 MB
---

> 이 데이터 패키지는 **국가 1:400만 기초지리정보 데이터베이스**(전국 기초 지리 벡터 데이터)에서 추출한 **1급 하천** 레이어입니다. 좌표계는 **베이징 1954(GCS_Beijing_1954, Krasovsky 1940 타원체)**이며 Shapefile(.shp) 형식으로 제공됩니다. 총 **2개 레이어**, 약 **1,384개 선 / 면 요소**이고 .shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx 파일이 모두 갖춰져 있어 QGIS / ArcGIS에 바로 불러올 수 있으며, 전국 규모 수계 지도 제작과 수문 분석에 적합합니다.

![river_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_1.jpg)

![river_2](https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_2.jpg)



## 데이터 내용

데이터 패키지에는 **2개 레이어**가 있습니다.

- **1급 하천(river lines)**: **840**개 선 요소. 필드는 `FNODE_` / `TNODE_`(시작·끝 노드), `LPOLY_` / `RPOLY_`(좌우 폴리곤), `LENGTH`(길이), `HYD1_4M_` / `HYD1_4M_ID`(1:400만 수문 요소 코드와 ID), `GBCODE`(국가표준 요소 분류 코드), `NAME`(하천명), `LEVEL_RIVE`(하천 등급), `LEVEL_LAKE`(관련 호수 등급).
- **1급 하천 수역(river water polygons)**: **544**개 면 요소. 필드는 `AREA`(면적), `PERIMETER`(둘레), `HYD1_4M_` / `HYD1_4M_ID`, `GBCODE`, `NAME`(명칭), `LEVEL_LAKE`(호수 등급), `CODE_LAKE`(호수 코드).



## 온라인 인터랙티브 지도

이 데이터셋은 인터랙티브 온라인 지도로도 만들어져 있으며, 단계별 색상, 지점별 조회와 모바일 탐색을 지원합니다.

- [중국 하천 수계 인터랙티브 지도](/maps/cn-rivers)

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-river_d.jpg" alt="river_d" style="zoom:50%;" />

## 좌표계와 형식

레이어는 **베이징 1954 지리 좌표계**(GCS_Beijing_1954, Krasovsky 1940 타원체 기반, 경위도)를 사용하며 `.prj` 투영 파일이 패키지에 포함되어 있습니다. WGS84 / CGCS2000 배경 지도와 중첩하려면 QGIS에서 「재투영」이나 `ogr2ogr`로 좌표 변환을 하면 됩니다. 각 레이어는 독립 Shapefile 데이터셋으로 `.shp / .shx / .dbf / .prj / .cpg`가 모두 갖춰져 있고 공간 인덱스 `.sbn / .sbx`가 첨부됩니다.

## 사용 방법

1. **QGIS / ArcGIS**: 「벡터 레이어 추가」에서 .shp를 선택해 불러오고, `NAME` / `LEVEL_RIVE`로 하천명과 등급을 표기하며 `GBCODE`로 단계별 색상을 지정합니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽어 하천 길이 통계, 유역 버퍼 또는 수계 면과의 중첩 분석을 합니다.
3. **WebGIS 배경 지도**: `tippecanoe`로 MBTiles로 변환한 뒤 MapLibre / Leaflet에 불러와 전국 수계 개요 배경 지도로 씁니다.

## 사용 시 유의사항

- 이 데이터는 **국가 기초지리정보 데이터베이스** 1:400만 축척 성과에서 나왔으며, 학습, 과학 연구, 교육용 지도 제작 참고에 적합합니다. 공개 사용 시 《지도 관리 조례》와 측량 성과 보밀 관련 규정을 준수해야 합니다.
- 어떤 행정 경계, 국경도 **삭제·변경·왜곡할 수 없습니다**. 정식 지도 출판은 천연자원부가 심사한 표준 지도를 사용하고 심사번호를 표기해야 합니다.
- 데이터는 학습, 과학 연구, 교육 참고용이며, 상업적 이용은 주관부문에 직접 허가를 신청하세요.

## 적용 분야

전국 수계 주제도, 하천 등급과 명칭 표기, 수문·수자원 분석, GIS와 수문학 교육 시연, 다른 1:400만 기초 지리 레이어(도로, 취락 등)와 중첩한 종합 배경 지도.
