---
slug: global-airports-2025
title: 2025 글로벌 공항 분포 데이터 SHP(WGS84, Point, 8.2만 곳)
summary: 2025년 전 세계 공항 분포 벡터 데이터셋으로, Shapefile 형식이며 82,262개 공항 점(Point)을 포함합니다. WGS84 좌표계이며 속성에는 ICAO/IATA 식별자, 공항 유형, 명칭, 경위도, 고도와 소속 대륙이 들어 있어 글로벌 항공 네트워크, 공항 밀도와 지역 접근성 분석에 적합합니다.
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 글로벌 공항, 공항 분포, 공항 데이터, 항공, Shapefile, WGS84, 벡터 데이터, 교통 지리, 지리 데이터
access: gated
trigger: 2025全球机场分布数据
keywordAliases: 全球机场数据, 机场分布数据, 全球机场shp
code: NSH-GIS-015
download: https://downloads.planetgis.cn/GIS/global-airports-2025.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP(ZIP 압축 파일)
size: 7.85 MB
---

> 이 데이터셋은 **2025년 글로벌 공항 분포 데이터**로 Shapefile 형식이며, 총 **82,262곳**의 공항 점(Point)이 전 세계 모든 대륙을 덮고 있습니다. 좌표계는 **GCS_WGS_1984(WGS84, EPSG:4326 경위도)**이고 속성에는 ident(ICAO/IATA 식별자), type(공항 유형), name(명칭), latitude_d / longitude_(경위도), elevation_(고도), continent(소속 대륙)가 들어 있어 글로벌 항공 네트워크 분석과 지도 제작에 바로 쓸 수 있습니다. **공식 심사번호는 표기되어 있지 않습니다.**

![airport_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_1.jpg)

![airport_2](https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_2.jpg)

## 데이터 내용

- **글로벌 공항 분포(Point, 82,262곳)**: 각 레코드는 공항 점 하나이며 속성 테이블 필드는 다음과 같습니다.
  - `ident`: 공항 식별자(ICAO 또는 IATA 코드);
  - `type`: 공항 유형(예: large_airport / medium_airport / small_airport / heliport 등);
  - `name`: 공항 명칭;
  - `latitude_d` / `longitude_`: 위도 / 경도(십진수 도);
  - `elevation_`: 고도(미터);
  - `continent`: 소속 대륙.
- 데이터가 전 세계를 덮고 있어 항공 네트워크 밀도, 공항 유형 구조와 지역 접근성 분석에 적합합니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-airport_0.jpg" alt="airport_0" style="zoom: 67%;" />

## 좌표계와 형식

좌표계는 **WGS84 지리 좌표계(EPSG:4326, 경위도)**이며 `.prj`가 패키지에 함께 들어 있어 주요 GIS 소프트웨어에서 바로 인식하고, 톈디투(Tianditu), OSM 등 바탕 지도와 자연스럽게 정렬됩니다.

## 사용 방법

1. **QGIS / ArcGIS**: 「벡터 레이어 추가」로 .shp를 선택하면 바로 불러올 수 있고, type 또는 continent로 등급별 심볼을 적용해 공항 등급과 분포를 표현합니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽고 `matplotlib` / `keplergl`로 도면을 만들거나, 대륙 / 유형별로 그룹 통계를 낼 수 있습니다.
3. **WebGIS 바탕 지도**: `ogr2geojson`으로 GeoJSON으로 변환한 뒤 `tippecanoe`로 벡터 타일을 생성해 MapLibre / Leaflet에 불러와 글로벌 공항을 시각화합니다.

## 사용 시 유의사항

- 이 데이터셋은 제3자가 정리한 공개 항공 자료이며 **공식 심사번호는 표기되어 있지 않습니다**. 국경과 행정 구역 표기는 데이터 원본을 따르므로, 공개 또는 공식 용도로 쓸 때는 공식 표준 지도와 남중국해 10단선 표기를 확인하세요.
- 국경과 남중국해 10단선을 삭제·이동·왜곡하는 것은 **엄격히 금지**되며, 데이터는 학습, 연구와 교육용 지도 제작 참고에만 쓰고 상업적 용도는 별도로 권한을 신청하세요.
- 공항 경위도와 고도에는 일부 오차가 있을 수 있으므로 주요 응용에서는 공식 항공 정보를 기준으로 하세요.

## 활용 분야

글로벌 항공 네트워크와 공항 밀도 분석, 공항 유형 구조 연구, 지역 접근성과 허브 식별, 교통 지리 교육, WebGIS 글로벌 공항 주제 바탕 지도.
