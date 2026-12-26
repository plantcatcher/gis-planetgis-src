---
slug: global-wastewater
title: 글로벌 폐수처리장 데이터 SHP(HydroWASTE v1.0, WGS84, Point, 4.4만 곳)
summary: 글로벌 폐수처리장 분포 벡터 데이터셋(HydroWASTE v1.0)으로, Shapefile 형식에 43,980곳의 폐수처리장 포인트를 담고 WGS84 좌표계를 사용합니다. 속성에는 처리장 이름, 국가 및 ISO 코드, 경위도, 데이터 출처가 포함되고 압축 파일에는 README와 CSV 상세 파일도 함께 들어 있어 글로벌 하수 처리 시설 공간 분석에 적합합니다.
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 폐수처리장, 하수처리장, HydroWASTE, 글로벌 폐수, Shapefile, WGS84, 벡터 데이터, 환경 기반시설, 지리 데이터
access: gated
trigger: 全球废水处理厂数据
keywordAliases: 废水处理厂, 废水厂数据, 污水处理设施
code: NSH-GIS-016
download: https://downloads.planetgis.cn/GIS/global-wastewater.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP(ZIP 압축 파일)
size: 6.15 MB
---

> 이 데이터셋은 **글로벌 폐수처리장 데이터(HydroWASTE v1.0)**로, Shapefile 형식으로 제공되며 총 **43,980곳**의 폐수처리장 포인트(Point)를 담고 전 세계 주요 국가와 지역을 포괄합니다. 좌표계는 **GCS_WGS_1984(WGS84, EPSG:4326 경위도)**이며, 속성에는 WWTP_NAME(처리장 이름), COUNTRY / CNTRY_ISO(국가 및 ISO 코드), LAT_WWTP / LON_WWTP(경위도), SOURCE / ORG_ID(데이터 출처) 등이 포함됩니다. 압축 파일에는 README와 CSV 상세 파일도 함께 들어 있어 글로벌 하수 처리 시설 공간 분석에 바로 활용할 수 있습니다. **공식 지도심의번호는 표기되지 않았습니다.**

![waste_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-waste_1.jpg)

## 데이터 내용

- **글로벌 폐수처리장(Point, 43,980곳)**: 각 포인트는 폐수처리장 하나를 나타내며, 속성 표 필드는 다음과 같습니다:
  - `WASTE_ID`: 처리장 고유 ID;
  - `WWTP_NAME`: 처리장 이름;
  - `COUNTRY` / `CNTRY_ISO`: 소재 국가 및 ISO 국가 코드;
  - `LAT_WWTP` / `LON_WWTP`: 위도 / 경도(십진 도);
  - `SOURCE` / `ORG_ID`: 데이터 출처와 출처 기관 코드.
- 압축 파일에는 `HydroWASTE_v10/README.txt`와 같은 이름의 CSV가 포함되어 필드 의미, 데이터 출처, 인용 방법을 설명합니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-waste_0.jpg" alt="waste_0" style="zoom:67%;" />

## 좌표계와 형식

좌표계는 **WGS84 지리 좌표계(EPSG:4326, 경위도)**이며, `.prj`가 압축 파일에 포함되어 주요 GIS 소프트웨어가 바로 인식합니다. 티엔디투, OSM 등 배경지도와 자연스럽게 정렬됩니다.

## 사용 방법

1. **QGIS / ArcGIS**: 「벡터 레이어 추가」에서 .shp를 선택해 바로 불러옵니다. COUNTRY / CNTRY_ISO로 등급 구분하면 국가별 처리장 분포 밀도를 표현할 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽고 `matplotlib` / `keplergl`로 시각화하거나, 국가별로 묶어 처리장 수와 공간 패턴을 집계합니다.
3. **WebGIS 배경지도**: `ogr2geojson`으로 GeoJSON으로 변환한 뒤 `tippecanoe`로 벡터 타일을 생성해 MapLibre / Leaflet에 불러와 글로벌 하수 처리 시설을 시각화합니다.

## 사용 시 유의사항

- 이 데이터셋은 제3자가 정리한 오픈 지리 자료(HydroWASTE v1.0)로, **공식 지도심의번호가 없습니다**. 국경과 행정구역 표기는 데이터 원천을 따르며, 공개 또는 공식 용도로 쓸 때는 공식 표준 지도와 남중국해 10단선 표기를 확인하세요.
- 어떤 행정 경계, 국경, 남중국해 10단선도 **삭제·변형·이동·왜곡하는 것은 엄격히 금지**됩니다. 데이터는 학습, 연구, 교육 지도 작성 참고용이며 상업적 용도는 직접 사용 허락을 신청하세요.
- 시설 포인트와 이름에 일부 오류나 누락이 있을 수 있으므로 인용할 때는 원본 데이터셋의 저작자 표시와 인용 규정을 따르세요.

## 활용 분야

글로벌 하수 처리 시설 공간 분포 분석, 도시 환경 기반시설 연구, 수환경·수질오염 관리 교육, WebGIS 환경 시설 주제 배경지도.
