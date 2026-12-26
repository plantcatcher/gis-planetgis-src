---
slug: gadm41-egy-shp
title: GADM 4.1 이집트 행정구역 벡터 데이터 SHP(국경 / 27개 주 / 343개 구 2급, 아랍어 원명 포함, WGS84)
summary: GADM 4.1 이집트 행정구역 데이터셋으로, 국경, 27개 주(Muhafazah), 343개 구(Markaz / Kism) 2급 Shapefile을 포함합니다. NL_NAME_1 필드에 아랍어 원명이 들어 있으며, WGS84 좌표계, UTF-8 인코딩으로 QGIS / ArcGIS / Python 공간 분석과 제작에 바로 쓸 수 있습니다.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 이집트, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
trigger: GADM埃及
keywordAliases: 埃及行政区划, 埃及SHP, 埃及行政区shp
code: NSH-GIS-026
download: https://downloads.planetgis.cn/GIS/gadm41_EGY_shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-egy-shp-cover.jpg
format: SHP(ZIP 압축 파일)
size: 1.8 MB
---

> 이 데이터셋은 GADM(Global Administrative Areas) v4.1의 **이집트** 부분으로, **2개 행정 계층**(국경 포함 총 3급), 15개 파일이며 압축 파일은 약 **1.8 MB(1,925,035바이트)**로 나일강 유역과 북아프리카 지역 연구에서 가장 가벼운 행정 배경 지도입니다. 1급 주 명칭에 아랍어 원명(`NL_NAME_1`, 예: `الدقهلية`)이 들어 있어 지명 대조에 바로 쓸 수 있습니다. 이 글의 모든 수치는 Python으로 요소별 실측한 것(링 수·정점 수 포함)이며 공식 문서를 옮긴 것이 아닙니다.

## 데이터 내용

패키지 안에는 행정 계층별로 3개 독립 Shapefile이 있습니다(각 급은 `.shp / .shx / .dbf / .prj / .cpg` 포함):

- **Level 0(국경)**: 1개 요소, 링 58개·정점 117,090개로 구성됩니다. 필드 `GID_0`(EGY), `COUNTRY`(Egypt).
- **Level 1(주 / Muhafazah)**: **27개 요소**, 전부 `TYPE_1 = Muhafazah`, `ENGTYPE_1 = Governorate`로 이집트 현행 27개 성급 단위 기준과 일치합니다(`Al Wadi al Jadid` 신곡 주 포함, 그 면적은 전국의 약 3분의 2; 그리고 `Janub Sina'` / `Shamal Sina'` 두 시나이 주). 필드 11개, `NAME_1`, `VARNAME_1`(여러 라틴 표기 변이), `NL_NAME_1`(아랍어 원명, **20/27개 값 있음**), `HASC_1`(`EG.DQ` 형식), `ISO_1`(`EG-DK` 형식).
- **Level 2(구)**: **343개 요소**. `TYPE_2` 실산 기준: `Markaz`(농촌 행정구) 159, `Kism`(도시 구) 158, `unorganized`(미획정구) 14, `City`(시) 9, `Police-administered area`(경찰 관할 구역) 3.

2개 급은 `GID_0 → GID_1 → GID_2` 코드로 단계별 중첩됩니다(예: `EGY.1.1_1`). 임의로 집계하거나 드릴다운할 수 있습니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, `.prj` 파일이 패키지에 포함되어 있습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며 아랍어 문자가 정상 저장되어 QGIS / ArcGIS / Python에서 깨짐 없이 열립니다(출력 시 아랍어를 지원하는 글꼴을 선택하길 권장합니다).
- 기하 유형: POLYGON(MultiPolygon). 범위는 경도 24.70°E—36.25°E, 위도 21.73°N—31.67°N입니다(남동쪽 홍해 제도 포함, 서쪽 리비아 국경 사막 지대 포함).

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 바로 불러옵니다. 성급은 `NAME_1`로 색칠하고, 구급은 `TYPE_2`로 도농을 구분합니다(`Markaz`는 농촌, `Kism`은 도시).
2. **Python 공간 분석**: `geopandas.read_file("gadm41_EGY_2.shp")`로 읽고, `dissolve(by="NAME_1")`로 성급까지 집계하거나 `sjoin`으로 인구·경지·수권 배분 데이터를 붙여 나일강 삼각주 주제도를 만듭니다.
3. **WebGIS**: 343개 면은 용량이 극히 적어 `ogr2ogr`로 GeoJSON으로 변환하면 프런트엔드에서 전체 렌더링과 클릭 조회가 가능합니다.

## 알려진 데이터 결함(실측 발견)

- **`ENGTYPE_2`가 전부 `Subdivision`**으로, 농촌 행정구(`Markaz`)와 도시 구(`Kism`)를 같은 영문 유형으로 섞어 놓았습니다. 도농을 구분하려면 **반드시 `TYPE_2`를 사용해야 하며** `ENGTYPE_2`에 의존하면 안 됩니다.
- L2에는 **`unorganized`(미획정구) 14개**와 **`Police-administered area`(경찰 관할 구역) 3개**가 있어 서부 사막과 국경 지대의 비표준 행정 단위에 해당하므로, 공식 구역 통계를 내기 전에 먼저 제거해야 합니다.
- `NL_NAME_1` 커버율은 약 74%(20/27개에 아랍어 원명), `NL_NAME_2`는 **전부 비어 있어** 2급 구 명칭은 라틴 전사만 있습니다.
- 1급 주 명칭은 아랍어의 라틴 전사(`Al Qahirah` = 카이로, `Al Iskandariyah` = 알렉산드리아)를 사용해 흔히 쓰는 중국어 음역과 완전히 대응되지 않으니, 함께 제공되는 `VARNAME_1`이 매칭을 돕습니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구 및 기타 비상업 용도 무료**; 상업 제품에 내장하거나 외부에 재배포하려면 GADM 공식 사이트의 라이선스 조항을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로 **경계 표기 방식은 어떤 정부 입장도 대표하지 않습니다**; 중국 영토와 관련된 공식 제작에는 천연자원부 표준지도 서비스에서 제공하는 공식 데이터를 사용하세요. 데이터에도 심사번호가 표기되지 않았으므로 공개 사용 시 《지도관리조례》를 준수하세요.
- WGS84는 국내 공식 성과물에 흔히 쓰는 CGCS2000과 센티미터급 차이가 있으므로 공식 성과 전에 좌표 변환과 확인을 권장합니다.

## 활용 분야

북아프리카와 나일강 유역 지역 지리 교육, 주 / 구 단위 인구와 경지 통계 제작, 아랍어—라틴 지명 대조, 원격탐사 영상의 행정구역 클리핑(예: 삼각주 도시 확장 모니터링), 다국적 연구의 북동아프리카 행정 단위 정렬 등.

## 온라인 인터랙티브 지도

이 데이터셋은 단계별 색칠, 지점별 조회, 모바일 탐색을 지원하는 인터랙티브 온라인 지도로도 제공됩니다:

- [이집트 행정구역 인터랙티브 지도](/maps/egy-regions)
