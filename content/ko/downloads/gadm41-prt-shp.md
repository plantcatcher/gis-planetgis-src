---
slug: gadm41-prt-shp
title: GADM 4.1 포르투갈 행정구역 벡터 데이터 SHP(국경 / 구 / 자치구 / 자치시, WGS84)
summary: GADM 4.1 포르투갈 행정구역 데이터셋으로, 국경, 20개 구 / 자치구, 308개 자치시의 Shapefile을 포함합니다. WGS84 지리좌표계로 QGIS / ArcGIS / Python 공간 분석과 지도 제작에 바로 쓸 수 있습니다.
date: 2026-10-15
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 포르투갈, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
download: https://pan.baidu.com/s/1uQOXmxFN2_qSn9zAbgGNYg?pwd=9asi
downloadType: baidu
panCode: 9asi
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP (ZIP archive)
size: 61.5 MB (61,513,701 bytes)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-15-gadm41-prt-shp-cover.jpg
---

> 이 데이터셋은 GADM(Global Administrative Areas, 세계 행정구역 데이터베이스) v4.1의 **포르투갈** 부분으로, Shapefile 형식으로 행정구역 경계를 제공합니다. 압축 파일은 약 **61.5 MB(61,513,701바이트)**입니다. GADM은 국제 학계에서 널리 인용되는 세계 행정구역 데이터 프로젝트로, 전 세계 400여 개 국가와 지역의 고정밀 행정 경계를 포괄합니다.

## 데이터 내용

패키지 안에는 행정 계층별로 Shapefile이 나뉘어 있습니다(각 급에 `.shp / .shx / .dbf / .prj / .cpg` 포함):

- **Level 0(국경)**: 요소 1개, 포르투갈 전국 경계. 필드는 `GID_0`(국가 코드 PRT)와 `COUNTRY`(국가명).
- **Level 1(구 / 자치구)**: **요소 20개**. 필드에는 `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1`(ISO 3166-2 코드), `HASC_1` 등이 있습니다.
- **Level 2(자치시)**: **요소 308개**.

세 급은 `GID_0 → GID_1 → GID_2` 코드로 엄격히 단계별 중첩되며, 임의로 집계하거나 드릴다운할 수 있어 그룹별 색상 지정, 공간 연결, 지역 통계를 바로 지원합니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, `.prj` 파일이 패키지에 포함되어 있으므로 투영을 직접 정의할 필요가 없습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**로 지정됩니다. 속성 표는 영어로 저장되어 있으며 QGIS / ArcGIS / Python에서 깨짐 없이 열립니다.
- 기하 유형: 모든 급의 데이터가 POLYGON(MultiPolygon)입니다.

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 바로 불러옵니다. `TYPE_1`로 1급 유형을 구분하고 `TYPE_2`로 2급 단위에 등급별 색상을 적용합니다. 인구 / 경제 표와 `NAME_2` 또는 `ISO_1`로 테이블 조인하면 바로 주제도가 됩니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_PRT_1.shp")`로 읽고, `geopandas.sjoin`으로 지점 / 격자 데이터를 행정구역에 붙이거나 `dissolve(by="NAME_1")`로 1급까지 집계합니다.
3. **WebGIS**: `ogr2ogr`로 GeoJSON / MBTiles로 변환한 뒤 MapLibre / Leaflet에 연결해 클릭 가능한 행정구역 조회를 구현합니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다. **학술 연구와 기타 비상업 용도는 무료**이며, 상업 제품에 포함하거나 대외 재배포할 때는 GADM 공식 홈페이지의 라이선스 조건을 확인하고 직접 판단하세요.
- 이 데이터는 중국 외부 프로젝트가 정리한 것으로, **경계 표기 방식은 어떤 입장을 대표하지 않습니다**. 중국 영역과 관련된 공식 지도 제작에는 천연자원부 표준 지도 서비스가 제공하는 공식 데이터를 사용하세요. 데이터에는 심사번호가 표시되어 있지 않으며, 공개 사용 시 《지도 관리 조례》를 준수해야 합니다.
- WGS84는 중국에서 공식 지도 제작에 흔히 쓰는 CGCS2000과 센티미터 수준의 차이가 있으므로, 공식 성과는 먼저 변환해 확인하는 것이 좋습니다.

## 활용 분야

포르투갈 지역 지리 교육, 급별 행정구역의 인구 / 경제 / 생태 주제도 제작, 공간 보간과 지역 통계, 원격탐사 영상의 행정구역별 잘라내기, 다국적 연구에서 통일된 행정 체계 정렬 등.

## 온라인 인터랙티브 지도

이 데이터셋은 인터랙티브 온라인 지도로도 만들어져 있으며, 등급별 색상, 지점별 조회와 모바일 탐색을 지원합니다.

- [포르투갈 행정구역 인터랙티브 지도](/maps/prt-regions)
