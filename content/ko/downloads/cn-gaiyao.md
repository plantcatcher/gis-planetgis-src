---
slug: cn-gaiyao
title: 전국 1:400만 기초지리 개요 데이터 SHP(성급 행정구역/국경선/하천/도로/철도/호수 · 베이징 54 람베르트 투영)
summary: 고전적인 전국 1:400만 기초지리 개요 데이터셋으로, Shapefile 형식이며 성급 행정구역, 성회 도시, 국경선, 주요 하천, 주요 도로, 주요 철도, 중국 호수까지 총 7개 레이어를 포함합니다. 베이징 1954 기준의 람베르트 두 표준 위선 정각 원뿔 도법(미터 단위)으로, 전국 규모의 지리 교육, 성별 현황 시각화, GIS 과정 실습에 적합합니다.
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: shp
tags: 전국 개요 데이터, 기초 지리 데이터, 1:400만, Shapefile, 베이징 54, 람베르트 투영, 성급 행정구역, 국경선, 주요 하천, 주요 도로, 주요 철도, 중국 호수, QGIS, 지리 데이터
access: gated
trigger: 全国概要数据
keywordAliases: 全国概要shp, 全国基础地理
code: NSH-GIS-013
download: https://downloads.planetgis.cn/GIS/cn-gaiyao.rar
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: RAR
size: 3.40 MB
---

> 이 데이터셋은 고전적인 **전국 1:400만 기초지리 개요 데이터**(국가 1:400만 기초지리 바탕 지도의 디지털화 성과에서 유래)로, Shapefile 형식으로 **7개 레이어**를 제공합니다. 성급 행정구역, 성회 도시, 국경선, 주요 하천, 주요 도로, 주요 철도, 중국 호수입니다. 좌표계는 **GCS_Beijing_1954(베이징 1954 기준)의 람베르트 두 표준 위선 정각 원뿔 도법(China_Lambert_Conformal_Conic, 단위: 미터)**이며 **공식 심사번호가 표기되어 있지 않아** 학습, 연구, 교육 참고용으로만 제공됩니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_2.jpg" alt="china_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_3.jpg" alt="china_3" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_4.jpg" alt="china_4" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_5.jpg" alt="china_5" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_6.jpg" alt="china_6" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_7.jpg" alt="china_7" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_8.jpg" alt="china_8" style="zoom:50%;" />

## 데이터 내용

데이터 패키지는 총 **7개 레이어**로 전국 규모의 기초 지리 요소를 포괄합니다.

- **성급 행정구역(Polygon, 34개)**: 속성 테이블이 가장 풍부하며 NAME, PINYIN_NAM, AREA, PERIMETER, PROVINCE_/PROVINCE_I, 그리고 1990년대 인구(Pop_1990, 도농 인구, 민족 구성, 문맹률), GDP(1994/1997/1998/1999/2000), 사회경제 지표 등 100여 개 필드를 포함합니다. 성별 통계 지도 제작과 공간 분석의 단골 기초 테이블입니다.
- **성회 도시(Point, 34개)**: 필드 name, id로 34개 성급 행정중심에 대응합니다.
- **국경선(PolyLine, 1382개)**: 필드 GBCODE(국경 코드), LENGTH, BOU1_4M_ID 등을 포함하며 1:400만 축척의 국경 표현입니다.
- **주요 하천(PolyLine, 3040개)**: 필드 JB, 전국 주요 하천망의 골격입니다.
- **주요 도로(PolyLine, 1742개)**: 필드 Id, 전국 도로의 간선입니다.
- **주요 철도(PolyLine, 504개)**: 필드 Id, 전국 철도의 간선입니다.
- **중국 호수(Polygon, 263개)**: 필드 CODE, 전국 주요 호수의 면 분포입니다.

각 레이어에는 .shp / .shx / .dbf / .prj / .sbn / .sbx / .shp.xml이 모두 갖춰져 있어 주요 GIS 소프트웨어에 바로 불러올 수 있습니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-china_1.jpg" alt="china_1" style="zoom:50%;" />

## 좌표계와 형식

모든 레이어는 **베이징 1954(GCS_Beijing_1954) 기준 + 람베르트 두 표준 위선 정각 원뿔 도법**(중앙 경선 105°E, 표준 위선 30°N과 62°N, 단위 미터)을 통일해 사용합니다. 이 도법은 **투영 평면 좌표계(미터)이지 경위도가 아니므로**, WGS84 / CGCS2000 경위도 배경 지도와 중첩할 때는 먼저 **투영 변환 / 재투영**(예: QGIS에서 EPSG:4326 또는 EPSG:4490으로 「레이어 재투영」)을 해야 정렬됩니다.

## 사용 방법

1. **QGIS / ArcGIS**: 「벡터 레이어 추가」에서 .shp를 선택하면 바로 불러옵니다. 좌표계가 다른 레이어와 중첩할 때는 「레이어 재투영 / Project」로 WGS84 또는 CGCS2000으로 변환하세요.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽고 `.to_crs()`로 재투영한 뒤 matplotlib / keplergl로 그리거나, 통계표와 NAME / GBCODE로 연결합니다.
3. **WebGIS 배경 지도**: `ogr2ogr`로 GeoJSON으로 변환한 뒤 `tippecanoe`로 벡터 타일을 만들어 MapLibre / Leaflet에 불러옵니다.

## 사용 시 유의사항

- 이 데이터셋은 **초기 1:400만 축척 기초 지리 성과로 공식 심사번호가 표기되어 있지 않으며**, 국경·성계 표기는 원본 디지털화 출처를 따르므로 **권위 있는 경계 근거로 삼을 수 없습니다**. 공개 또는 정식 용도로 쓸 때는 천연자원부의 최신 표준 지도(심사번호 포함)와 남중국해 10단선 표현을 확인하세요.
- 어떤 행정 경계, 국경, 남중국해 10단선도 **삭제·변경·이동·왜곡하는 것이 엄격히 금지됩니다**. 데이터는 학습, 연구, 교육 지도 제작 참고용으로만 제공되며, 상업적 이용은 주관 부서에 직접 허가를 신청하세요.
- 속성 테이블의 인구, GDP 등 통계는 1990년대 역사 데이터로 시간 단면 참고일 뿐 현재 상황을 직접 반영하지 않습니다.

## 적용 분야

전국 규모의 지리 교육 배경 지도, 성별 / 지역 비교 시각화, 1990년대 사회경제 공간 분석, 지도 제작 연습, GIS 과정 실습 데이터, WebGIS 행정구역 / 교통 / 수계 배경 지도.

## 벡터 데이터 더 받기

더 최신이고 심사번호가 있거나 WGS84 / CGCS2000 좌표계인 행정 경계와 표준 지도가 필요하다면 알리바바 클라우드 DataV.GeoAtlas 온라인 도구를 추천합니다.

[알리바바 클라우드 DataV.GeoAtlas 온라인 도구](https://datav.aliyun.com/portal/school/atlas/area_selector)

이 플랫폼은 전국 성 / 시 / 구·현 3급 행정 경계를 GeoJSON, SVG 등 형식으로 무료 다운로드할 수 있게 제공하며, 공개적으로 사용할 때는 《지도 관리 조례》와 심사번호 관련 요구사항을 준수해야 합니다.
