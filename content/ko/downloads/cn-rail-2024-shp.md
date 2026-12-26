---
slug: cn-rail-2024-shp
title: 2024년 전국 철도(일반철도 / 고속철도 / 지하철) 벡터 데이터셋 SHP(WGS84, 8개 분류)
summary: 2024년 전국 철도 네트워크 벡터 데이터셋으로 일반철도, 고속철도, 지하철 및 도시궤도를 포괄하며 8개 세분류 레이어로 나뉩니다. GCS_WGS_1984(EPSG:4326) 지리 좌표계, Shapefile 형식이며 QGIS / ArcGIS / Python 공간 분석과 교통 지리 지도 제작에 바로 쓸 수 있습니다.
date: 2026-09-19
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 철도, 고속철도, 지하철, SHP, 벡터 데이터, WGS84, OpenStreetMap, QGIS, 교통 지리, 지리 데이터
access: gated
trigger: 全国铁路2024
keywordAliases: 全国铁路矢量, 高铁矢量数据, 地铁矢量数据
code: NSH-TL-001
download: https://pan.baidu.com/s/1Tgl2V9W3TMeS1E9CkYKx3g?pwd=9i7k 
downloadType: baidu
panCode: 9i7k
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP(ZIP 압축 파일)
size: 83.5 MB
---

> 이 데이터셋은 2024년에 정리한 **전국 철도 네트워크 벡터 데이터**로, 일반철도, 고속철도, 지하철 및 각종 도시궤도를 포괄합니다. 좌표계는 **GCS_WGS_1984(EPSG:4326, WGS84 지리 좌표, 경위도)**이고 Shapefile(.shp) 형식으로 제공되며 압축 파일은 약 **83.5 MB**입니다. 데이터는 오픈소스 지도(OpenStreetMap 계열 배경 지도)에서 정리한 것으로, 속성 필드는 `GM_LAYER`(레이어 분류)와 `GM_TYPE`(요소 유형)입니다. **공식 심사번호가 없고** 제3자 정리 결과이므로 사용할 때 규정 준수와 좌표 차이에 주의하세요(자세한 내용은 사용 시 유의사항 참고).

![road_all](https://blogphoto.planetgis.cn/PicGo/2026-09-19-road_all.jpg)

## 데이터 내용

데이터셋은 **1개 병합 마스터 레이어 + 8개 분류 하위 레이어**로 이루어지며, 병합 마스터 레이어에는 총 **369,597**개 철도 / 궤도 요소가 있습니다.

- **rail_철도(일반철도)**: 338,808개, 전국 일반철도 간선 및 지선.
- **subway_지하철 교통(지하철 / 도시궤도)**: 24,910개, 각 도시 도시궤도 노선.
- **tram_노면전차**: 도시 노면전차 선망.
- **light_rai_경전철**: 경전철 노선.
- **monorail_모노레일 철도**: 모노레일(충칭 등) 노선.
- **narrow_gauge_협궤 철도**: 협궤 철도(미터궤 등).
- **funicular_케이블 철도**: 케이블 / 등산 철도.
- **miniature_railway_미니어처 열차 네트워크**: 미니어처 / 관광 열차 네트워크.

각 분류 레이어는 완전한 기하와 속성 테이블을 갖추고 있으며 필드는 `GM_LAYER`, `GM_TYPE`이므로 QGIS 속성 테이블이나 Python에서 유형별로 바로 필터링·집계할 수 있습니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-list_0.jpg" alt="list_0" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-list.jpg" alt="list" style="zoom:50%;" />



## 좌표계와 형식

모든 레이어가 **GCS_WGS_1984 / EPSG:4326** 지리 좌표계(경위도)를 사용하며 `.prj` 투영 파일이 패키지에 포함되어 투영을 직접 정의할 필요가 없습니다. 각 레이어는 독립 Shapefile 데이터셋으로 `.shp / .shx / .dbf / .prj / .cpg`가 모두 갖춰져 있고 마스터 레이어에는 `.sbn / .sbx` 공간 인덱스가 더해지며, 텍스트 인코딩은 `.cpg`에서 지정합니다(UTF-8).

## 사용 방법

1. **QGIS / ArcGIS**: "벡터 레이어 추가"에서 .shp를 선택하면 바로 불러오며, `GM_TYPE`으로 등급을 나누어 색을 지정해 일반철도 / 고속철도 / 지하철을 구분할 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽어 `matplotlib` / `keplergl`로 그리거나, 노선 밀도, 연결성, 버퍼 분석을 합니다.
3. **WebGIS 배경 지도**: `tippecanoe`로 MBTiles / Vector PG로 변환하거나 MapLibre / Leaflet에 불러와 철도망 배경 지도로 씁니다.

## 사용 시 유의사항

- 이 데이터는 오픈소스 지도에서 정리한 것으로 **공식 심사번호가 없습니다**. 공개적으로 사용할 때는 《지도 관리 조례》와 측량 성과 보밀 관련 규정을 준수해야 하며, 어떤 행정 경계, 국경, 남중국해 10단선도 **삭제·변경·이동·왜곡할 수 없습니다**.
- 좌표계는 **WGS84**로 국내 정식 제도에 흔히 쓰는 **CGCS2000**과 센티미터급 차이가 있습니다. 정식 출판이나 측량 성과에 쓰기 전에 좌표 변환을 하고 최신 공식 데이터를 확인하는 것이 좋습니다.
- 데이터는 학습, 과학 연구, 교육용 지도 제작 참고용이며, 상업적 이용은 주관 부문이나 데이터 제공처에 직접 허가를 신청하세요.

## 적용 분야

교통 지리 교육, 철도망 밀도와 접근성 분석, 도시군 궤도 연결성 연구, WebGIS 철도 배경 지도, 원격탐사 영상에 철도 노선 중첩, 도농 계획과 허브 입지 선정 등.
