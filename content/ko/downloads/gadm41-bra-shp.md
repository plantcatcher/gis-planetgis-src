---
slug: gadm41-bra-shp
title: GADM 4.1 브라질 행정구역 벡터 데이터 SHP(국경 / 27개 주급 / 5,572개 시정촌, WGS84)
summary: GADM 4.1 브라질 행정구역 데이터셋으로, 국경, 27개 주급 단위(26개 주 + 연방구), 5,572개 시정촌의 3급 Shapefile을 포함합니다. WGS84 좌표계이며 ISO/HASC 행정 코드가 붙어 있어 QGIS / ArcGIS / Python 공간 분석에 바로 쓸 수 있습니다.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 브라질, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
trigger: GADM巴西
keywordAliases: 巴西行政区划, 巴西SHP, 巴西shp
code: NSH-GIS-029
download: https://pan.baidu.com/s/1DTtPqQx1NGRDMxd-K3fSNA?pwd=tc3s
downloadType: baidu
panCode: tc3s
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-bra-shp-cover.jpg
format: SHP(ZIP 압축 파일)
size: 212.6 MB
---

> 이 데이터셋은 GADM(Global Administrative Areas) v4.1의 **브라질** 부분으로, 3급 Shapefile 총 15개 파일이며 압축 파일은 약 **212.6 MB(212,631,948바이트)**입니다. 브라질은 「주—시정촌」 2급 평면 구조로 중간의 지급 행정구역이 없어, 국토 규모 분석에서는 1급 27개 단위만으로 대부분의 주제를 집계할 수 있습니다. 이 글의 모든 수치는 Python geopandas로 요소별로 직접 계산한 것이며 공식 문서를 옮긴 것이 아닙니다.



## 데이터 내용

패키지 안에는 행정 계층별로 3개 독립 Shapefile이 있습니다(각 급은 `.shp / .shx / .dbf / .prj / .cpg` 포함):

- **Level 0(국경)**: 1개 요소, 브라질 전국 경계. 필드는 `GID_0`(BRA), `COUNTRY`.
- **Level 1(주급)**: **27개 요소**, 즉 26개 주(State) + 1개 연방구(Federal District, 수도 브라질리아 소재). 필드는 `NAME_1`, `VARNAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1`(예: BR-SP 상파울루), `HASC_1`, `CC_1` 등 12개입니다.
- **Level 2(시정촌)**: **5572개 요소**, 즉 무니시피우(município) — 브라질의 가장 기초적인 자치체 단계입니다. 필드는 `NAME_2`, `TYPE_2 / ENGTYPE_2`, `CC_2`, `HASC_2` 등 14개입니다.

각 계층은 `GID_0 → GID_1 → GID_2` 코드로 엄격히 단계별 중첩됩니다(예: `BRA.1.1_1`). 임의로 집계하거나 드릴다운할 수 있습니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, `.prj`가 패키지에 포함됩니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며 속성 표는 영문으로 저장되어 깨짐이 없습니다.
- 기하 유형: POLYGON(MultiPolygon). 범위는 경도 -73.99°—-28.85°, 위도 -33.75°—5.26°N이며, 전국 윤곽 면적은 약 **850.9만 km²**(EPSG:6933 등면적 투영 실측)로 세계 5위입니다.

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 바로 불러옵니다. 브라질 주제도는 보통 L1(27개 단위)만 골라도 충분하며, L2는 시정촌 규모의 정밀 분석에 씁니다(5,572개 요소, 공간 인덱스를 먼저 만드는 것을 권장합니다).
2. **Python 공간 분석**: `geopandas.read_file("gadm41_BRA_2.shp")`; `sjoin`으로 인구 / 환경 모니터링 지점 데이터를 붙이고, `dissolve(by="NAME_1")`로 주 단위까지 집계합니다.
3. **WebGIS**: `ogr2ogr` / `tippecanoe`로 GeoJSON / MBTiles로 변환해 MapLibre / Leaflet에 연결합니다. L2는 기하를 먼저 단순화(`mapshaper -simplify`)한 뒤 올리는 것을 권장합니다.

## 알려진 데이터 결함(실측 확인)

- **L2 시정촌 수는 5572개**로, 브라질 공식 현행 5570개 시정촌 기준과 약간 차이가 있습니다. 이는 GADM 4.1의 데이터 기준 연도가 다르기 때문이므로, 엄격한 연도별 통계를 낼 때는 해당 연도의 시정촌 명록을 직접 대조해야 합니다.
- 일부 시정촌 폴리곤은 정점이 촘촘합니다(아마존 우림 지역의 하천 경계). L2 단일 파일이 전체 패키지의 90% 이상을 차지하므로 웹에서 사용할 때는 반드시 먼저 단순화하세요.

## 사용 안내

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구 및 기타 비상업 용도 무료**; 상업 제품에 내장하거나 외부에 재배포하려면 GADM 공식 사이트의 라이선스 조항을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로 **경계 표기 방식은 중국 정부의 입장을 대표하지 않습니다**; 중국 영토와 관련된 공식 제작에는 자연자원부 표준지도 서비스가 제공하는 공식 데이터를 사용하세요. 지도심의번호가 표기되지 않았으므로 공개 사용 시 《지도관리조례》를 준수하세요.

## 활용 분야

브라질 지역 지리 교육, 주급 / 시정촌 규모의 인구·농업 통계 제작, 아마존 유역 산림 변화 모니터링을 위한 행정구역 클리핑, 포르투갈어 지명과 한국어 표기 대조, 브릭스(BRICS) 연구의 행정단위 정렬.

## 온라인 인터랙티브 지도

이 데이터셋은 계층별 색칠, 지점별 조회, 모바일 탐색을 지원하는 인터랙티브 온라인 지도로도 제공됩니다:

- [브라질 행정구역 인터랙티브 지도](/maps/bra-regions)
