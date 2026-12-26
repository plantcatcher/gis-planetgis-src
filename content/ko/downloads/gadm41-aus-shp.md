---
slug: gadm41-aus-shp
title: GADM 4.1 호주 행정구역 벡터 데이터 SHP(국경 / 주·준주 / 지방정부구 3급, WGS84)
summary: GADM 4.1 호주 행정구역 데이터셋으로, 국경, 6개 주 + 5개 준주, 568개 지방정부구(LGA) 3급 Shapefile을 포함합니다. WGS84 지리 좌표계, UTF-8 인코딩이며 QGIS / ArcGIS / Python 공간 분석과 제작에 바로 쓸 수 있습니다.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 호주, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
trigger: GADM澳大利亚
keywordAliases: 澳大利亚行政区划, 澳大利亚行政区shp, 澳大利亚SHP
code: NSH-GIS-020
download: https://pan.baidu.com/s/1gTD0oB6yV7fy0DgfR32X4A?pwd=hgzc
downloadType: baidu
panCode: hgzc
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-aus-shp-cover.jpg
format: SHP(ZIP 압축 파일)
size: 50.5 MB
---

> 이 데이터셋은 GADM(Global Administrative Areas, 전 세계 행정구역 데이터베이스) v4.1의 **호주** 부분으로, Shapefile 형식으로 3급 행정구역 경계를 제공하며 압축 파일은 약 **50.5 MB(52,947,189바이트)**이고 파일은 총 15개입니다. GADM은 국제 학계에서 널리 인용되는 전 세계 행정구역 데이터 프로젝트로, 전 세계 400여 개 국가와 지역의 고정밀 행정 경계를 포함하며 **학술 연구 등 비상업적 용도로만 사용할 수 있습니다**(사용 시 유의사항 참조). 이 문서의 모든 수치는 Python pyshp로 요소별로 직접 계산했으며 공식 문서를 전재한 것이 아닙니다.

![aus_0](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_0.jpg)

![aus_1](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_1.jpg)

![aus_2](https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_2.jpg)

## 데이터 내용

패키지 내부는 행정 계층에 따라 3개의 독립 Shapefile로 나뉩니다(각 계층에 `.shp / .shx / .dbf / .prj / .cpg`가 모두 포함):

- **Level 0(국경)**: 요소 1개, 호주 전국 경계(해외 영토 범위 포함). 필드는 `GID_0`(국가 코드 AUS)와 `COUNTRY`(국가명)입니다.
- **Level 1(주 / 준주)**: **11개 요소** = **6개 주(State)** + **5개 준주(Territory)**. 6개 주는 뉴사우스웨일스, 빅토리아, 퀸즐랜드, 사우스오스트레일리아, 웨스턴오스트레일리아, 태즈메이니아이고, 5개 준주는 노던 준주, 수도 준주(ACT), 저비스베이 준주, 코럴해 제도 준주, 애시모어·카티어 제도입니다. 필드에는 `NAME_1`, `TYPE_1 / ENGTYPE_1`, `ISO_1`(ISO 3166-2 코드), `HASC_1` 등 11개가 있습니다.
- **Level 2(지방정부구 LGA)**: **568개 요소**로 호주의 Local Government Area 단계입니다. 유형 구성(`TYPE_2` 기준 실계산): Shire 199, City 129, Area 104, District Council 41, Region 31, Municipality 27, Town 15, Rural City 8, Unincorporated Area 4, Territory 3, Aboriginal Council 2, 그 밖에 Regional Council, State reserve, Borough, Islands가 각 1개입니다. 필드에는 `NAME_2`, `TYPE_2 / ENGTYPE_2`, `CC_2`(통계구역 코드), `HASC_2` 등 13개가 있습니다.

세 계층은 `GID_0 → GID_1 → GID_2` 코드로 엄격하게 단계별 중첩되어 있습니다(예: `AUS.4.130_1`은 뉴사우스웨일스주의 130번째 LGA). 자유롭게 집계하거나 하위로 내려갈 수 있으며 그룹별 색상 지정, 공간 연결과 지역 통계를 바로 지원합니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-08-aus_list.jpg" alt="aus_list" style="zoom:67%;" />

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**. `.prj` 파일이 패키지에 포함되어 있어 투영을 직접 정의할 필요가 없습니다.
- 텍스트 인코딩: `.cpg`가 **UTF-8**을 지정하며 속성 테이블은 영문으로 저장되어 QGIS / ArcGIS / Python에서 깨짐 없이 열립니다.
- 지오메트리 유형: 세 계층 데이터 모두 POLYGON(MultiPolygon)입니다. 전국 범위는 경도 112.92°E—159.11°E, 위도 -55.12°—-9.14°입니다(남쪽은 매쿼리섬, 동쪽은 로드하우섬 동쪽 해역까지).

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 풀고 「벡터 레이어 추가」로 `.shp`를 바로 불러온 뒤, `TYPE_1`로 주와 준주를 구분하고 `TYPE_2`로 LGA를 단계별 색상으로 표현합니다. 인구 / 경제 테이블과 `CC_2` 또는 `NAME_2`로 테이블 조인하면 주제도를 만들 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_AUS_2.shp")`로 읽고, `geopandas.sjoin`으로 스테이션 / 그리드 데이터를 행정구역에 붙이거나 `dissolve(by="NAME_1")`로 주급까지 집계합니다.
3. **WebGIS**: `tippecanoe` 또는 `ogr2ogr`로 GeoJSON / MBTiles로 변환한 뒤 MapLibre / Leaflet에 연결해 클릭 가능한 행정구역 조회를 구현합니다.

## 알려진 데이터 결함(실측 발견)

- L2의 뉴사우스웨일스 "Unincorporated New South Wales" 요소는 `TYPE_2` 필드 값이 `Unincorporated AreaUnincorporate`(원본 데이터 문자열 연결 오류)이므로 유형별 집계나 필터링 시 이 값에 주의해야 합니다.
- 매쿼리섬(State reserve), Queenscliffe(Borough), Scott and Seringapatam Reefs(Islands) 등 비전형 LGA 유형이 함께 L2 총 568개에 포함되어 다른 통계 기준(예: ABS 공식 537개 LGA)과 차이가 있으며, 이는 GADM이 각주 데이터를 통합한 자연스러운 결과입니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구와 기타 비상업적 용도로 무료**입니다. 상업 제품에 포함하거나 외부에 재배포할 때는 GADM 공식 홈페이지의 라이선스 조항을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로, **경계 표기 방식은 중국 정부의 입장을 대변하지 않습니다**. 중국 영역과 관련된 공식 지도 제작에는 천연자원부 표준지도 서비스가 제공하는 공식 데이터를 사용하세요. 데이터에는 심사번호가 표기되어 있지 않으므로 공개 이용 시 《지도 관리 조례》를 준수하세요.
- WGS84는 중국 공식 지도 제작에 흔히 쓰는 CGCS2000과 센티미터 수준의 차이가 있으므로 공식 성과물은 먼저 변환해 확인하는 것이 좋습니다.

## 활용 분야

호주 지역 지리 교육, LGA 단위의 인구 / 기후 / 생태 주제 지도 제작, 공간 보간과 지역 통계, 원격탐사 영상의 행정구역 절단, 다국적 연구에서의 통일된 행정 프레임 정렬 등에 활용할 수 있습니다.

## 온라인 인터랙티브 지도

이 데이터셋은 단계별 색상, 지점별 조회와 모바일 탐색을 지원하는 인터랙티브 온라인 지도로도 제공됩니다.

- [호주 행정구역 인터랙티브 지도](/maps/au-regions)
