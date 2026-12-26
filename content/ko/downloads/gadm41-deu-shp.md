---
slug: gadm41-deu-shp
title: GADM 4.1 독일 행정구역 벡터 데이터 SHP(5급 자치체까지: 국경 / 16개 연방주 / 403 / 4680 / 11302, WGS84)
summary: GADM 4.1 독일 행정구역 데이터셋으로, 최대 5급: 국경, 16개 연방주, 403개 2급 행정구역, 4680개 3급 단위, 11302개 자치체(Gemeinde)의 WGS84 좌표계 Shapefile을 포함하며 QGIS / ArcGIS / Python 공간 분석에 바로 쓸 수 있습니다.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 독일, 행정구역, 연방주, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
trigger: GADM德国
keywordAliases: 德国行政区划, 德国SHP, 联邦州shp
code: NSH-GIS-031
download: https://pan.baidu.com/s/18NhUtsWDOHcH1HqSQ7TafQ?pwd=xei2
downloadType: baidu
panCode: xei2
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-deu-shp-cover.jpg
format: SHP(ZIP 압축 파일)
size: 50.6 MB
---

> 이 데이터셋은 GADM(Global Administrative Areas) v4.1의 **독일** 부분으로, 6개국 패키지 중 **계층이 가장 깊은** 자료입니다: 5급 Shapefile, 총 25개 파일, 압축 파일은 약 **50.6 MB(50,593,742바이트)**이며, 최심 계층은 자치체(Gemeinde) 1급까지 내려가 11302개 요소입니다. 독일 행정구역의 「연방주—행정구/현—자치체」 구조가 이 데이터에서 온전히 보여 유럽 비교 연구의 기초 데이터로 적합합니다. 이 글의 모든 수치는 Python geopandas로 요소별 실측한 것이며 공식 문서를 옮긴 것이 아닙니다.

## 데이터 내용

패키지 안에는 행정 계층별로 5개 독립 Shapefile이 있습니다(각 급은 `.shp / .shx / .dbf / .prj / .cpg` 포함):

- **Level 0(국경)**: 1개 요소, 독일 전국 경계. 필드 `GID_0`(DEU), `COUNTRY`.
- **Level 1(연방주)**: **16개 요소**, 즉 16개 연방주(Bundesland)입니다. `TYPE_1`은 State 15개, Free State 1개(바이에른의 「자유주」 칭호)로 구성됩니다. 필드에는 `NAME_1`, `VARNAME_1`, `ISO_1`(예: DE-BY 바이에른), `HASC_1` 등 12개가 있습니다.
- **Level 2**: **403개 요소**, 현 / 직할시급(Landkreis / kreisfreie Stadt 등)입니다.
- **Level 3**: **4680개 요소**, 행정 연합체 / 집중 시진급(Verwaltungsgemeinschaft 등)으로 주로 독일 동부와 바이에른에서 나타납니다.
- **Level 4(자치체)**: **11302개 요소**, 즉 Gemeinde——독일의 가장 기초적인 자치체급이며 전체 패키지 용량의 주요 원천입니다.

각 계층은 `GID_0 → GID_1 → … → GID_4` 코드로 엄격히 단계별 중첩되며(예: `DEU.1.1.1.1_1`), 필드에는 각 급의 `NAME_x / VARNAME_x / TYPE_x / ENGTYPE_x / CC_x / HASC_x`가 있습니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, `.prj` 파일이 패키지에 포함되어 있습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며 속성 테이블은 영문으로 저장되어 깨짐이 없습니다.
- 기하 유형: POLYGON(MultiPolygon). 범위는 경도 5.87°E—15.04°E, 위도 47.27°N—55.06°N이며, 전국 윤곽 면적은 약 **35.8만 km²**입니다(EPSG:6933 등적 투영 실산).

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 바로 불러옵니다. 독일 주제도는 보통 L1(16개 주) 또는 L2(403개 현)를 선택하며, L4 자치체는 정밀 분석에 씁니다(11302개 요소, 공간 인덱스를 먼저 만드는 것을 권장).
2. **Python 공간 분석**: `geopandas.read_file("gadm41_DEU_4.shp")`로 읽고, `sjoin`으로 인구·에너지 시설 데이터를 붙이거나 `dissolve(by="NAME_1")`로 연방주까지 집계합니다.
3. **WebGIS**: `ogr2ogr` / `tippecanoe`로 GeoJSON / MBTiles로 변환해 MapLibre / Leaflet에 연결합니다. L4는 온라인에 올리기 전에 기하를 단순화(`mapshaper -simplify`)하는 것을 권장합니다.

## 알려진 데이터 결함(실측 발견)

- **L4 자치체 수가 11302개**로, 독일 공식 현행 시정촌 수(약 1.07만, 지속적으로 통합 중)와 차이가 있는데 이는 GADM 4.1의 데이터 기준 연도가 다르기 때문입니다. 독일 시정촌은 통합이 잦으므로 연도별 통계를 낼 때는 해당 연도 명부를 직접 대조하세요.
- L3의 4680개 연합체 단위는 노르트라인-베스트팔렌 등 대주에서 커버가 충분하지 않아(이들 주는 현 아래에 곧바로 자치체가 이어짐) 주 간 L3 계층 비교 시 기준이 일치하지 않습니다. L1 / L2 / L4 세 가지 안정된 계층을 우선 사용하길 권장합니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구 및 기타 비상업 용도 무료**; 상업 제품에 내장하거나 외부에 재배포하려면 GADM 공식 사이트의 라이선스 조항을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로 **경계 표기 방식은 어떤 정부 입장도 대표하지 않습니다**; 중국 영토와 관련된 공식 제작에는 천연자원부 표준지도 서비스에서 제공하는 공식 데이터를 사용하세요. 데이터에도 심사번호가 표기되지 않았으므로 공개 사용 시 《지도관리조례》를 준수하세요.

## 활용 분야

독일 지역 지리와 유럽 통합 교육, 연방주 / 현 단위 사회경제 주제도 제작, 재생에너지(풍력 / 태양광) 분포 분석을 위한 행정구역 클리핑, 독일어 지명과 중국어 음역 대조, 프랑스 / 폴란드 등 유럽 데이터 패키지와의 다국적 행정 프레임 정렬.

## 온라인 인터랙티브 지도

이 데이터셋은 단계별 색칠, 지점별 조회, 모바일 탐색을 지원하는 인터랙티브 온라인 지도로도 제공됩니다:

- [독일 행정구역 인터랙티브 지도](/maps/deu-regions)
