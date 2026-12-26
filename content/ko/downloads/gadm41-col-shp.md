---
slug: gadm41-col-shp
title: GADM 4.1 콜롬비아 행정구역 벡터 데이터 SHP(국경 / 주 / 수도구 / 시정촌, WGS84)
summary: GADM 4.1 콜롬비아 행정구역 데이터셋으로, 국경, 33개 주·수도구, 1118개 시정촌의 Shapefile을 포함합니다. WGS84 지리 좌표계이며 QGIS / ArcGIS / Python 공간 분석과 제작에 바로 쓸 수 있습니다.
date: 2026-10-14
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 콜롬비아, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
download: https://pan.baidu.com/s/1udUMtf13Um38e9oWKs1fcw?pwd=2nmh
downloadType: baidu
panCode: 2nmh
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP(ZIP 압축 파일)
size: 37.9 MB(37,873,927바이트)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-14-gadm41-col-shp-cover.jpg
---

> 이 데이터셋은 GADM(Global Administrative Areas, 전 세계 행정구역 데이터베이스) v4.1의 **콜롬비아** 부분으로, Shapefile 형식의 행정구역 경계를 제공하며 압축 파일은 약 **37.9 MB(37,873,927바이트)**입니다. GADM은 국제 학계에서 널리 인용되는 전 세계 행정구역 데이터 프로젝트로, 전 세계 400여 개 국가와 지역의 고정밀 행정 경계를 포함합니다.

## 데이터 내용

패키지 내부는 행정 계층에 따라 Shapefile로 나뉩니다(각 계층에 `.shp / .shx / .dbf / .prj / .cpg`가 모두 포함):

- **Level 0(국경)**: 요소 1개, 콜롬비아 전국 경계. 필드는 `GID_0`(국가 코드 COL)와 `COUNTRY`(국가명)입니다.
- **Level 1(주 / 수도구)**: **33개 요소**. 필드에는 `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1`(ISO 3166-2 코드), `HASC_1` 등이 있습니다.
- **Level 2(시정촌)**: **1118개 요소**.

세 계층은 `GID_0 → GID_1 → GID_2` 코드로 엄격하게 단계별 중첩되어 있어 자유롭게 집계하거나 하위로 내려갈 수 있으며, 그룹별 색상 지정, 공간 연결과 지역 통계를 바로 지원합니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**. `.prj` 파일이 패키지에 포함되어 있어 투영을 직접 정의할 필요가 없습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며 속성 테이블은 영문으로 저장되어 QGIS / ArcGIS / Python에서 깨짐 없이 열립니다.
- 지오메트리 유형: 각 계층 데이터는 모두 POLYGON(MultiPolygon)입니다.

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 풀고 「벡터 레이어 추가」로 `.shp`를 바로 불러온 뒤, `TYPE_1`로 1급 유형을 구분하고 `TYPE_2`로 2급을 단계별 색상으로 표현합니다. 인구 / 경제 테이블과 `NAME_2` 또는 `ISO_1`로 테이블 조인하면 주제도를 만들 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_COL_1.shp")`로 읽고, `geopandas.sjoin`으로 스테이션 / 그리드 데이터를 행정구역에 붙이거나 `dissolve(by="NAME_1")`로 1급까지 집계합니다.
3. **WebGIS**: `ogr2ogr`로 GeoJSON / MBTiles로 변환한 뒤 MapLibre / Leaflet에 연결해 클릭 가능한 행정구역 조회를 구현합니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구와 기타 비상업적 용도로 무료**입니다. 상업 제품에 포함하거나 외부에 재배포할 때는 GADM 공식 홈페이지의 라이선스 조항을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로, **경계 표기 방식은 어떤 입장도 대변하지 않습니다**. 중국 영역과 관련된 공식 지도 제작에는 천연자원부 표준지도 서비스가 제공하는 공식 데이터를 사용하세요. 데이터에는 심사번호가 표기되어 있지 않으므로 공개 이용 시 《지도 관리 조례》를 준수하세요.
- WGS84는 중국 공식 지도 제작에 흔히 쓰는 CGCS2000과 센티미터 수준의 차이가 있으므로 공식 성과물은 먼저 변환해 확인하는 것이 좋습니다.

## 활용 분야

콜롬비아 지역 지리 교육, 각급 행정구역의 인구 / 경제 / 생태 주제 지도 제작, 공간 보간과 지역 통계, 원격탐사 영상의 행정구역 절단, 다국적 연구에서의 통일된 행정 프레임 정렬 등에 활용할 수 있습니다.

## 온라인 인터랙티브 지도

이 데이터셋은 단계별 색상, 지점별 조회와 모바일 탐색을 지원하는 인터랙티브 온라인 지도로도 제공됩니다.

- [콜롬비아 행정구역 인터랙티브 지도](/maps/col-regions)
