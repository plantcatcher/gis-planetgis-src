---
slug: cn-gongye-yongdi-2024
title: 2024 전국 공업용지 벡터 데이터 SHP(WGS84, Polygon, 13.4만 필지)
summary: OpenStreetMap(OSM) 토지이용 데이터에서 추출한 2024년 전국 공업용지 벡터 데이터셋으로, Shapefile 형식이며 134,589개 공업용지 면 요소, WGS84 좌표계, 속성에 용지 유형과 이름이 있어 공업용지 분포, 산업 집적, 국토공간계획 분석에 적합합니다.
date: 2026-09-23
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 공업용지, 전국 공업용지, 토지이용, OSM, Shapefile, WGS84, 벡터 데이터, 산업용지, 국토공간, 지리 데이터
access: gated
trigger: 全国工业用地矢量数据
keywordAliases: 工业用地矢量, 工业用地数据, 工业用地shp
code: NSH-GIS-014
download: https://downloads.planetgis.cn/GIS/cn-gongye-yongdi-2024.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP(ZIP 압축 파일)
size: 17.95 MB
---

> 이 데이터셋은 **2024년 전국 공업용지 벡터 데이터**로, OpenStreetMap(OSM) 토지이용 데이터에서 추출했으며 Shapefile 형식으로 제공됩니다. 총 **134,589개** 공업용지 면 요소(Polygon)입니다. 좌표계는 **GCS_WGS_1984(WGS84, EPSG:4326 경위도)**이며 속성에는 osm_id, code, fclass(용지 유형), name(이름)이 있어 QGIS / ArcGIS / Python에서 공업용지 분포와 제작에 바로 쓸 수 있습니다. **공식 심사번호가 없습니다**.

브라우저에서 분포 바로 보기: [중국 공업용지 분포 인터랙티브 지도](/maps/cn-gongye-yongdi-2024)를 열면 성 / 시별 필터, 클릭해 이름과 면적 확인, 전체 데이터 원클릭 다운로드를 할 수 있습니다.



![gy_1](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_1.jpg)

![gy_5](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_5.jpg)

![gy_2](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_2.jpg)

![gy_3](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_3.jpg)

![gy_4](https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_4.jpg)



## 데이터 내용

- **전국 공업용지(Polygon, 134,589개)**: 개별 공업용지의 면 경계, 속성 테이블 필드:
  - `osm_id`: OSM 요소 ID;
  - `code`: 용지 유형 코드;
  - `fclass`: 용지 유형(예: industrial 및 세분 유형);
  - `name`: 용지 이름(일부 요소는 비어 있음).
- 데이터는 전국 범위를 포괄하며 공업용지 총량, 공간 집적, 도시 산업용지 구조 분석에 적합합니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-23-gy_list.jpg" alt="gy_list" style="zoom:67%;" />

## 좌표계와 형식

좌표계는 **WGS84 지리 좌표계(EPSG:4326, 경위도)**이며 `.prj`가 패키지에 포함되어 있어 주요 GIS 소프트웨어가 바로 인식하고 투영을 직접 정의할 필요가 없습니다. 톈디투, OSM, Google 등 배경 지도와 자연스럽게 정렬됩니다.

## 사용 방법

1. **QGIS / ArcGIS**: 「벡터 레이어 추가」에서 .shp를 선택하면 바로 불러오고, fclass로 등급 색상을 지정하면 공업용지 분포를 직관적으로 표시합니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽고 `matplotlib` / `keplergl`로 그리거나 행정구역 면과 공간 조인(Spatial Join)해 성·시별 공업용지 면적을 통계합니다.
3. **WebGIS 배경 지도**: `ogr2geojson`으로 GeoJSON으로 변환한 뒤 `tippecanoe`로 벡터 타일을 생성해 MapLibre / Leaflet에 불러와 표시합니다.

## 사용 시 유의사항

- 이 데이터는 OpenStreetMap 크라우드소싱 데이터에서 나왔으며 **공식 심사번호가 없습니다**. 행정 경계와 국경 표기는 OSM을 따르며, 공개 또는 정식 용도로 쓸 때는 천연자원부 최신 표준 지도와 남중국해 10단선 표현을 확인하세요.
- 임의의 행정 경계, 국경, 남중국해 10단선을 **삭제·변경·이동·왜곡하는 것을 엄금**합니다. 데이터는 학습, 과학 연구, 교육용 제작 참고로만 제공하며 상업적 이용은 주관 부서에 직접 허가를 신청하세요.
- OSM 데이터는 부분적 누락이나 오차가 있으므로 분석 결론은 공식 통계를 기준으로 하세요.

## 적용 분야

공업용지 분포와 집적 분석, 도시 산업용지 구조 연구, 개발구와 산업단지 입지 참고, 국토공간계획 교육, WebGIS 공업용지 주제 배경 지도.
