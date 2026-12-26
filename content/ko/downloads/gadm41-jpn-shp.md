---
slug: gadm41-jpn-shp
title: GADM 4.1 일본 행정구역 벡터 데이터 SHP(국경 / 47개 도도부현 / 1,811개 시정촌, 일본어 한자 지명 포함, WGS84)
summary: GADM 4.1 일본 행정구역 데이터셋으로, 국경, 47개 도도부현, 1,811개 시정촌의 3급 Shapefile을 포함합니다. NL_NAME 필드에 일본어 한자 지명이 들어 있으며, WGS84 좌표계로 QGIS / ArcGIS / Python 공간 분석에 바로 쓸 수 있습니다.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 일본, 행정구역, 도도부현, 시정촌, SHP, WGS84, QGIS, 지리 데이터
access: gated
trigger: GADM日本
keywordAliases: 日本行政区划, 日本SHP, 都道府县shp
code: NSH-GIS-022
download: https://downloads.planetgis.cn/GIS/gadm41_JPN_shp.zip
downloadAlt: https://pan.baidu.com/s/1I1dPJuFjINKixmzDmFoHBw?pwd=e4ki
downloadAltType: baidu
downloadAltCode: e4ki
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-jpn-shp-cover.jpg
format: SHP(ZIP 압축 파일)
size: 17.4 MB
---

> 이 데이터셋은 GADM(Global Administrative Areas) v4.1의 **일본** 부분으로, 3급 Shapefile 총 15개 파일이며 압축 파일은 약 **17.4 MB(18,268,989바이트)**로 세 나라 패키지 중 가장 가볍습니다. 하이라이트: 속성 테이블의 `NL_NAME_1 / NL_NAME_2` 필드에 **일본어 한자 지명**(아이치현, 나가사키현, 아구이초)이 들어 있어 중국어 사용자가 지명 대조표로 쓸 수 있습니다. 이 글의 모든 수치는 Python pyshp로 요소별로 직접 계산한 것이며 공식 문서를 옮긴 것이 아닙니다.



![jpn_0](https://blogphoto.planetgis.cn/PicGo/2026-10-08-jpn_0.jpg)

![jpn_1](https://blogphoto.planetgis.cn/PicGo/2026-10-08-jpn_1.jpg)

![jpn_2](https://blogphoto.planetgis.cn/PicGo/2026-10-08-jpn_2.jpg)

## 데이터 내용

패키지 안에는 행정 계층별로 3개 독립 Shapefile이 있습니다(각 급은 `.shp / .shx / .dbf / .prj / .cpg` 포함):

- **Level 0(국경)**: 1개 요소, 일본 전국 경계. 필드 `GID_0`(JPN), `COUNTRY`.
- **Level 1(도도부현)**: **47개 요소**, 즉 「1도 1도 2부 43현」: To(도쿄도) 1, Do(홋카이도) 1, Fu(교토부 / 오사카부) 2, Ken(현) 43 — 일본 공식 기준과 완전히 일치합니다. 필드는 `NAME_1`, `NL_NAME_1`(일본어 한자), `TYPE_1 / ENGTYPE_1`, `ISO_1`(예: JP-23 아이치), `HASC_1` 등 11개.
- **Level 2(시정촌)**: **1,811개 요소**, 즉 기초 자치체 1급. 유형 구성(`TYPE_2` 실산): Machi(정) 851, Shi(시) 772, Mura(촌) 155, Special Ward(도쿄 23특별구) 23, Shichō(지청) 4, Water body 2, Gun(군) 2, Capital 1, Son 1. 필드는 `NAME_2`, `NL_NAME_2`(일본어 한자 정촌명), `TYPE_2 / ENGTYPE_2` 등 13개.

각 계층은 `GID_0 → GID_1 → GID_2` 코드로 엄격히 단계별 중첩됩니다(예: `JPN.1.1_1`은 아이치현의 첫 번째 시정촌). 임의로 집계하거나 드릴다운할 수 있습니다.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-08-jpn_list.jpg" alt="jpn_list" style="zoom:67%;" />



## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, `.prj`가 패키지에 포함.
- 텍스트 인코딩: `.cpg`가 **UTF-8**로 지정. 일본어 한자 지명이 UTF-8로 직접 저장되어 QGIS / ArcGIS / Python에서 추가 변환 없이 읽힙니다.
- 기하 유형: POLYGON(MultiPolygon). 범위 경도 122.93°E—153.99°E, 위도 24.05°N—45.53°N(서로는 요나구니섬, 동으로는 오가사와라 제도, 남으로는 오키나와 이남 해역). 외딴 섬은 모두 소속 현에 포함되어 수록되었습니다(그중 일본 측이 일방적으로 편입한 댜오위다오 및 부속 도서 포함, 아래 성명 참조. 이 패키지는 원본 데이터 사본으로 삭제·수정하지 않았습니다).

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 「벡터 레이어 추가」로 `.shp`를 바로 불러옵니다. 라벨은 `NAME_2`(로마자) 또는 `NL_NAME_2`(한자)를 쓰고, `TYPE_2`로 시 / 정 / 촌을 색 구분합니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_JPN_2.shp")`; `sjoin`으로 인구 / 경제 / 재해 포인트 데이터를 붙이고, `dissolve(by="NAME_1")`로 도도부현까지 집계합니다.
3. **WebGIS**: `ogr2ogr` / `tippecanoe`로 GeoJSON / MBTiles로 변환해 MapLibre / Leaflet에 연결합니다. 1,811개 시정촌은 용량이 작아 프런트에서 전체 렌더링과 점선 조회를 지원할 수 있습니다.

## 알려진 데이터 결함(실측 발견)

- **나가사키현의 `NAME_1` 철자 오류**: GADM 4.1에는 `Naoasaki`로 기록되어 있습니다(정확히는 Nagasaki). 그러나 `VARNAME_1 = 'Nagasaki'`, `NL_NAME_1 = '나가사키현'`, `HASC_1 = 'JP.NS'`는 모두 정확하고 `ISO_1`은 `NA`입니다. **이름으로 나가사키를 필터링할 때는 VARNAME이나 NL_NAME을 사용하세요.**
- L2에는 Water body(수역) 2개, Gun(군) 2개, Capital 1개 기록이 포함되어 있습니다. 원본 데이터 정리 시의 비표준 항목이므로 엄격한 시정촌 통계(공식 기준 1718개, 2024년)를 낼 때는 제외해야 합니다.

### 댜오위다오 및 부속 도서에 관한 성명

**댜오위다오 및 부속 도서는 예로부터 중국의 고유 영토이며, 중국은 이에 대한 논쟁의 여지가 없는 주권을 갖고 있습니다.**

이 압축 파일은 GADM 4.1 일본 데이터셋의 **원본 그대로의 미삭제·미수정 사본**입니다. 그중 Level 1의 "오키나와현"과 Level 2의 "이시가키시" 요소 안에는 일본 측이 일방적으로 편입한 댜오위다오 및 부속 도서 폴리곤이 들어 있습니다. GADM은 자체 출처 기준으로 작도했으며, **그 표현은 중국 정부의 입장을 대표하지도 바꾸지도 않으며** 영토 귀속의 근거로 삼아서는 안 됩니다. 이 페이지에서 언급한 "47개 도도부현", "1,811개 시정촌" 등 수치는 해당 데이터셋에 대한 객관적 서술이며 마찬가지로 어떤 주권 의미도 없습니다. 사용자가 지도 제작, 출판, 교육 또는 어떤 대외 장면에서든:

- 중국 영역(댜오위다오 및 부속 도서, 남중국해 제도, 타이완섬 등 포함)과 관련된 부분은 반드시 천연자원부 표준 지도 서비스가 발표한 공식 데이터를 사용하세요.
- 이 데이터로 중국 관련 지도를 만들면 《지도 관리 조례》에 따라 심사에 제출하고 심사번호를 취득해야 합니다.
- 본 사이트의 동원 [일본 행정구역 인터랙티브 지도](/maps/jp-regions)는 이미 벡터에서 위 폴리곤들을 제거했으므로 바로 대조해 사용할 수 있습니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다. **학술 연구와 기타 비상업 용도는 무료**이며, 상업 제품에 포함하거나 대외 재배포할 때는 GADM 공식 홈페이지 라이선스 조건을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로, **경계 표기 방식은 중국 정부의 입장을 대표하지 않습니다**. 해역과 도서 귀속에 관한 서술은 중국 공식 입장을 기준으로 하세요. 중국 영역과 관련된 공식 지도 제작은 천연자원부 표준 지도 서비스의 공식 데이터를 사용하세요. 데이터에 심사번호가 없으므로 공개 사용 시 《지도 관리 조례》를 준수하세요.
- **댜오위다오 및 부속 도서는 예로부터 중국의 고유 영토**입니다. 원본 데이터는 일본 측 기준에 따라 오키나와현 이시가키시에 병합했지만 이는 해당 주권에 대한 승인을 뜻하지 않으며, 자세한 내용은 위 성명을 참고하세요.

## 적용 분야

일본 지역 지리 교육, 도도부현 / 시정촌 단위 인구와 재해 통계 지도 제작, 지명 로마자—한자 대조, 원격탐사 영상의 행정구역 잘라내기, 다국적 연구에서 한·중·일 행정 단위 정렬 등.

## 온라인 인터랙티브 지도

이 데이터셋은 인터랙티브 온라인 지도로도 만들어져 있으며, 단계별 색상, 지점별 조회와 모바일 탐색을 지원합니다.

- [일본 행정구역 인터랙티브 지도](/maps/jp-regions)
