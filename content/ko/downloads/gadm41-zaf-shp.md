---
slug: gadm41-zaf-shp
title: GADM 4.1 남아프리카공화국 행정구역 벡터 데이터 SHP(국경 / 주 / 구·시, WGS84)
summary: GADM 4.1 남아프리카공화국 행정구역 데이터셋으로, 국경, 9개 주, 52개 구/시의 Shapefile을 포함합니다. WGS84 지리 좌표계이며 QGIS / ArcGIS / Python 공간 분석과 지도 제작에 바로 쓸 수 있습니다.
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 남아프리카공화국, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
download: https://pan.baidu.com/s/1ggWz9ggwqWC2Nmr2U_Syog?pwd=573x
downloadType: baidu
panCode: 573x
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP(ZIP 압축 파일)
size: 49.3 MB(49,263,746바이트)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-zaf-shp-cover.jpg
---

> 본 데이터셋은 GADM(Global Administrative Areas, 전 세계 행정구역 데이터베이스) v4.1의 **남아프리카공화국** 부분으로, Shapefile 형식으로 행정구역 경계를 제공하며 압축 파일은 약 **49.3 MB(49,263,746바이트)**입니다. GADM은 국제 학계에서 널리 인용되는 전 세계 행정구역 데이터 프로젝트로, 전 세계 400여 개 국가와 지역의 고정밀 행정 경계를 포괄합니다.

## 데이터 내용

패키지 안에는 행정 계층별로 Shapefile이 나뉘어 있습니다(각 계층 모두 `.shp / .shx / .dbf / .prj / .cpg` 포함):

- **Level 0(국경)**: 1개 요소, 남아프리카공화국 전국 경계. 필드는 `GID_0`(국가 코드 ZAF)와 `COUNTRY`(국가명).
- **Level 1(주)**: **9개 요소**. 필드에는 `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1`(ISO 3166-2 코드), `HASC_1` 등이 있습니다.
- **Level 2(구/시)**: **52개 요소**. 필드에는 `NAME_2`, `TYPE_2 / ENGTYPE_2`, `HASC_2` 및 소속 1급의 `NAME_1`이 있습니다.
- **Level 3(더 세부 계층)**: 압축 파일 안에 더 세부적인 계층의 Shapefile이 따로 들어 있어 기층까지 드릴다운해야 하는 용도에 적합합니다.

각 계층은 `GID_0 → GID_1 → GID_2` 코드로 엄격히 단계별 중첩되어 임의로 집계하거나 드릴다운할 수 있으며, 그룹별 색칠, 공간 조인과 지역 통계를 바로 지원합니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, `.prj` 파일이 패키지에 포함되어 있어 투영을 직접 정의할 필요가 없습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며 속성 표는 영어로 저장되어 QGIS / ArcGIS / Python에서 깨짐 없이 열립니다.
- 기하 유형: 모든 계층의 데이터가 POLYGON(MultiPolygon).

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 바로 불러옵니다. `TYPE_1`로 1급 유형을 구분하고 `TYPE_2`로 2급을 단계별 색상으로 나누며, 인구 / 경제 표와 `NAME_2` 또는 `ISO_1`로 테이블을 연결하면 주제도가 완성됩니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_ZAF_1.shp")`로 읽고, `geopandas.sjoin`으로 지점 / 격자 데이터를 행정구역에 붙이거나 `dissolve(by="NAME_1")`로 1급까지 집계합니다.
3. **WebGIS**: `ogr2ogr`로 GeoJSON / MBTiles로 변환한 뒤 MapLibre / Leaflet에 연결해 클릭 가능한 행정구역 조회를 만듭니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구와 기타 비상업 용도는 무료**이며, 상업 제품에 포함하거나 대외 재배포할 때는 GADM 공식 홈페이지의 라이선스 조건을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로, **경계 표기 방식은 어떤 입장도 대표하지 않습니다**. 중국 영역과 관련된 공식 지도 제작은 천연자원부 표준 지도 서비스의 공식 데이터를 사용하세요. 데이터에 심사번호가 없으므로 공개 사용 시 《지도 관리 조례》를 준수하세요.
- WGS84와 국내 공식 지도 제작에 주로 쓰는 CGCS2000은 센티미터급 차이가 있으므로, 공식 성과는 먼저 변환해 확인하는 것이 좋습니다.

## 적용 분야

남아프리카공화국 지역 지리 교육, 각급 행정구역별 인구 / 경제 / 생태 주제도 제작, 공간 보간과 지역 통계, 원격탐사 영상의 행정구역 잘라내기, 다국가 연구에서 통일된 행정 프레임 정렬 등.

## 온라인 인터랙티브 지도

이 데이터셋은 인터랙티브 온라인 지도로도 만들어져 있으며, 단계별 색상, 지점별 조회와 모바일 탐색을 지원합니다.

- [남아프리카공화국 행정구역 인터랙티브 지도](/maps/zaf-regions)
