---
slug: gadm41-kaz-shp
title: GADM 4.1 카자흐스탄 행정구역 벡터 데이터 SHP(국경 / 14개 주 / 174개 구, WGS84)
summary: GADM 4.1 카자흐스탄 행정구역 데이터셋으로, 국경, 14개 주, 174개 구의 Shapefile을 포함합니다. WGS84 지리 좌표계이며 QGIS / ArcGIS / Python 공간 분석과 제작에 바로 쓸 수 있습니다.
date: 2026-10-11
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 카자흐스탄, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
download: https://downloads.planetgis.cn/GIS/gadm41_KAZ_shp.zip
downloadType: direct
trigger: GADM
keywordAliases: GADM,全球行政区SHP,行政区划SHP,全球行政区划数据,GADM数据
code: NSH-GADM-999
format: SHP(ZIP 압축 파일)
size: 0.6 MB(572,538바이트)
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-13-gadm41-kaz-shp-cover.jpg
---

> 이 데이터셋은 GADM(Global Administrative Areas, 전 세계 행정구역 데이터베이스) v4.1의 **카자흐스탄** 부분으로, Shapefile 형식의 행정구역 경계를 제공하며 압축 파일은 약 **0.6 MB(572,538바이트)**입니다. GADM은 국제 학계에서 널리 인용되는 전 세계 행정구역 데이터 프로젝트로, 전 세계 400여 개 국가와 지역의 고정밀 행정 경계를 포함합니다. 세계 최대의 내륙국인 카자흐스탄은 14개 주가 카스피해에서 알타이산맥까지 이어지며, 초원과 사막, 바이코누르 우주센터가 함께 그 광활함을 이루고, 「일대일로」의 핵심 통로이기도 합니다.

## 데이터 내용

패키지 안에는 행정 계층별로 Shapefile이 나뉘어 있습니다(각 급은 `.shp / .shx / .dbf / .prj / .cpg` 포함):

- **Level 0(국경)**: 카자흐스탄 전국 경계. 필드는 `GID_0`과 `COUNTRY`(국가명)입니다.
- **Level 1(주)**: **14개 요소**. 필드에는 `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1`(ISO 3166-2 코드), `HASC_1` 등이 있습니다.
- **Level 2(구)**: **174개 요소**. 필드에는 `NAME_2`, `TYPE_2 / ENGTYPE_2`, `HASC_2`와 소속 1급 단위의 `NAME_1`이 있습니다.

각 계층은 `GID_0 → GID_1 → GID_2` 코드로 엄격히 단계별 중첩되며, 임의로 집계하거나 드릴다운할 수 있어 그룹별 색칠, 공간 연결, 지역 통계를 바로 지원합니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**. `.prj` 파일이 패키지에 포함되어 있어 투영을 직접 정의할 필요가 없습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며, 속성 테이블은 원본 데이터 언어로 저장되어 QGIS / ArcGIS / Python에서 깨짐 없이 열립니다.
- 기하 유형: 모든 계층이 POLYGON(MultiPolygon)입니다.

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 바로 불러옵니다. `TYPE_1`로 1급 유형을 구분하고 `TYPE_2`로 2급 단위를 단계별 색상으로 표시하세요. 인구·경제 표를 `NAME_2` 또는 `ISO_1`로 연결하면 주제도가 완성됩니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_KAZ_1.shp")`로 읽고, `geopandas.sjoin`으로 지점·격자 데이터를 행정구역에 붙이거나 `dissolve(by="NAME_1")`로 1급까지 집계합니다.
3. **WebGIS**: `ogr2ogr`로 GeoJSON / MBTiles로 변환한 뒤 MapLibre / Leaflet에 연결해 클릭 조회가 되는 행정구역 조회를 만듭니다.

## 사용 안내

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구 및 기타 비상업 용도 무료**. 상업 제품에 내장하거나 외부에 재배포하려면 GADM 공식 사이트의 라이선스 조항을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로 **경계 표기 방식은 어떤 입장도 대표하지 않습니다**. 중국 영토와 관련된 공식 제작에는 자연자원부 표준지도 서비스가 제공하는 공식 데이터를 사용하세요. 데이터에도 심사번호가 표기되지 않았으므로 공개 사용 시 《지도관리조례》를 준수하세요.
- WGS84는 국내 공식 성과물에 흔히 쓰는 CGCS2000과 센티미터급 차이가 있으므로 공식 성과 전에 좌표 변환과 확인을 권장합니다.

## 활용 분야

카자흐스탄 지역 지리 교육, 각급 행정구역의 인구·경제·생태 주제도 제작, 공간 보간과 지역 통계, 원격탐사 영상의 행정구역 클리핑, 다국적 연구의 통일 행정 프레임 정렬 등.

## 온라인 인터랙티브 지도

이 데이터셋은 단계별 색칠, 지점별 조회, 모바일 탐색을 지원하는 인터랙티브 온라인 지도로도 제공됩니다:

- [카자흐스탄 행정구역 인터랙티브 지도](/maps/kaz-regions)
