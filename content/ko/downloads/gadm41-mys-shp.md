---
slug: gadm41-mys-shp
title: GADM 4.1 말레이시아 행정구역 벡터 데이터 SHP(국경 / 주 / 연방직할구 / 군, WGS84)
summary: GADM 4.1 말레이시아 행정구역 데이터셋으로, 국경, 16개 주·연방직할구, 144개 군의 Shapefile을 포함합니다. WGS84 지리 좌표계이며 QGIS / ArcGIS / Python 공간 분석과 제작에 바로 쓸 수 있습니다.
date: 2026-10-11
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 말레이시아, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_MYS_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP(ZIP 압축 파일)
size: 5.9 MB(5,856,170바이트)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-13-gadm41-mys-shp-cover.jpg
---

> 이 데이터셋은 GADM(Global Administrative Areas, 세계 행정구역 데이터베이스) v4.1의 **말레이시아** 부분으로, Shapefile 형식으로 행정구역 경계를 제공하며 압축 파일은 약 **5.9 MB(5,856,170바이트)**입니다. GADM은 국제 학계에서 널리 인용되는 세계 행정구역 데이터 프로젝트로, 전 세계 400여 국가와 지역의 고정밀 행정경계를 포함합니다. 남중국해로 두 쪽이 갈린 동남아시아 국가로, 13개 주 + 3개 연방직할구가 있으며 서말레이시아의 도시벨트와 동말레이시아(보르네오)의 열대우림이 바다를 사이에 두고 마주합니다. 말라카 해협은 세계에서 가장 분주한 해운로 중 하나입니다.

## 데이터 내용

패키지 안에는 행정 계층별로 Shapefile이 있습니다(각 급은 `.shp / .shx / .dbf / .prj / .cpg` 모두 포함):

- **Level 0(국경)**: 말레이시아 전국 경계. 필드는 `GID_0`과 `COUNTRY`(국가명).
- **Level 1(주 / 연방직할구)**: **16개 요소**. 필드에는 `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1`(ISO 3166-2 코드), `HASC_1` 등이 있습니다.
- **Level 2(군)**: **144개 요소**. 필드에는 `NAME_2`, `TYPE_2 / ENGTYPE_2`, `HASC_2`, 소속 1급의 `NAME_1`이 있습니다.

각 급은 `GID_0 → GID_1 → GID_2` 코드로 엄격히 단계별 중첩되어 임의로 집계하거나 드릴다운할 수 있으며, 그룹별 색칠, 공간 조인, 지역 통계를 바로 지원합니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**. `.prj` 파일이 패키지에 포함되어 있어 투영을 직접 정의할 필요가 없습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며 속성 표는 원본 데이터 언어로 저장되어 QGIS / ArcGIS / Python에서 깨짐 없이 열립니다.
- 기하 유형: 각 급 데이터 모두 POLYGON(MultiPolygon).

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 바로 불러옵니다. `TYPE_1`로 1급 유형을 구분하고 `TYPE_2`로 2급을 단계별 색칠하며, 인구·경제 표를 `NAME_2` 또는 `ISO_1`로 조인하면 주제도를 만들 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_MYS_1.shp")`로 읽고 `geopandas.sjoin`으로 지점·격자 데이터를 행정구역에 붙이거나, `dissolve(by="NAME_1")`로 1급까지 집계합니다.
3. **WebGIS**: `ogr2ogr`로 GeoJSON / MBTiles로 변환한 뒤 MapLibre / Leaflet에 연결해 클릭 조회가 가능한 행정구역 지도를 만듭니다.

## 사용 안내

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구 및 기타 비상업 용도 무료**. 상업 제품에 내장하거나 외부에 재배포하려면 GADM 공식 사이트의 라이선스 조항을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로 **경계 표기 방식은 어떠한 입장도 대표하지 않습니다**. 중국 영토와 관련된 공식 제작에는 자연자원부 표준지도 서비스가 제공하는 공식 데이터를 사용하세요. 지도심의번호도 표기되지 않았으므로 공개 사용 시 《지도관리조례》를 준수하세요.
- WGS84는 국내 공식 성과물에 흔히 쓰는 CGCS2000과 센티미터급 차이가 있으므로 공식 성과 전에 좌표 변환과 확인을 권장합니다.

## 활용 분야

말레이시아 지역 지리 교육, 각급 행정구역의 인구·경제·생태 주제 제작, 공간 보간과 지역 통계, 원격탐사 영상의 행정구역 클리핑, 다국적 연구의 통일 행정 프레임 정렬 등.

## 온라인 인터랙티브 지도

이 데이터셋은 계층별 색칠, 지점별 조회, 모바일 탐색을 지원하는 인터랙티브 온라인 지도로도 제공됩니다:

- [말레이시아 행정구역 인터랙티브 지도](/maps/mys-regions)
