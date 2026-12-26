---
slug: cn-zhuyao-shuixi-shp
title: 중국 1–5급 수계 SHP 데이터(국가 기초지리정보 데이터베이스 SHP, WGS84 Albers 투영)
summary: 국가 기초지리정보시스템 데이터에서 추출한 주요 수계 레이어 모음으로, 3급 이상 하천(선), 3급 이상 호수/수체(면), 4급 하천(선), 5급 하천(선) 총 4개 레이어, 약 6,928개 선/면 요소를 포함합니다. 좌표계는 WGS_1984_Albers(Albers 등적원뿔투영, WGS84 기준), 형식은 Shapefile이며 필드에는 하천 이름, 국가표준 코드 GBCODE, 하천 등급, 유역/지류 코드가 들어 있습니다. 전국 규모 수계 제작, 수문 분석, GIS 교육용 배경 지도에 적합합니다.
date: 2026-09-24
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 주요 수계, 수계, 하천, 호수, SHP, 벡터 데이터, 국가 기초지리정보시스템, 수문, WGS84_Albers, 지리 데이터
access: gated
trigger: 中国主要水系
keywordAliases: 主要水系矢量, 主要河流SHP, 中国水系SHP
code: NSH-SHP-007
download: https://downloads.planetgis.cn/GIS/cn-zhuyao-shuixi-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_cover.jpg
format: SHP(ZIP 압축 파일)
size: 7.97 MB
home: true
homeOrder: 1
---

> 이 데이터 패키지는 **국가 기초지리정보시스템 데이터**(전국 기초지리 벡터 데이터베이스)에서 추출한 **주요 수계** 레이어 모음으로, Shapefile(.shp) 형식으로 제공합니다. 좌표계는 **WGS_1984_Albers(Albers 등적원뿔투영, WGS84 기준, 중앙경선 105°E, 표준위선 25°N / 47°N, 단위 미터)**이며, 총 **4개 레이어**, 약 **6,928개 선 / 면 요소**이고 .shp / .shx / .dbf / .prj / .sbn / .sbx 파일이 모두 갖춰져 있습니다(압축 파일 안에 ArcGIS가 남긴 0바이트 잠금 파일이 하나 더 있지만 무시해도 됩니다). QGIS / ArcGIS에 바로 불러올 수 있습니다. 데이터에는 행정 경계와 국경이 없고 자연·인공 수계만 표현하므로 전국 규모 수계 제작, 수문 분석, GIS 교육용 배경 지도에 적합합니다.

![R_1](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_1.jpg)

![R_4](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_4.jpg)

![R_5](https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_5.jpg)

## 데이터 내용

데이터 패키지는 **4개 레이어**로 이루어지며 모두 완전한 기하와 속성 테이블을 갖추고 있습니다.

- **3급 이상 하천(선) R12**: **2,143**개 선 요소. 필드에는 `FNODE_` / `TNODE_`(시작·끝 노드), `LPOLY_` / `RPOLY_`(좌·우 폴리곤), `LENGTH`(길이, 미터), `HYD2_4M_` / `HYD2_4M_ID`(1:400만 수문 요소 코드와 ID), `GBCODE`(국가 표준 요소 분류 코드), `NAME`(하천 이름), `LEVEL_RIVE`(하천 등급), `LEVEL_LAKE`(연관 호수 등급)이 들어 있습니다.
- **3급 이상 호수 / 수체(면) R12P**: **826**개 면 요소. 필드에는 `AREA`(면적), `PERIMETER`(둘레), `HYD2_4M_` / `HYD2_4M_ID`, `GBCODE`, `NAME`, `LEVEL_LAKE`(호수 등급), `CODE_LAKE`(호수 코드)가 들어 있습니다.
- **4급 하천(선) R4**: **992**개 선 요소. 필드는 R12에 `HYDNTG_` / `HYDNTG_ID`, `SHARE`(공유 플래그), `CLASS`, `R_CODE`(하천 코드), `BASIN1` / `BASIN2`(1급 / 2급 유역 코드), `BRANCH` / `BRANCH2`(1급 / 2급 지류 코드), `LEVEL`(등급)이 더해집니다.
- **5급 하천(선) R5**: **2,967**개 선 요소로, 필드 구조가 R4와 완전히 같습니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_d.jpg" alt="R_d" style="zoom:50%;" />

## 좌표계와 형식

모든 레이어가 **WGS_1984_Albers 투영 좌표계**(Albers 등적원뿔투영, WGS84 기준)를 사용하며 `.prj` 투영 파일이 패키지에 함께 들어 있습니다. 이 투영은 중국 전도 제작에 흔히 쓰는 투영으로 면적과 길이 산출에 뚜렷한 왜곡이 없지만, 좌표가 경위도가 아니라 투영 평면 좌표(미터)입니다. WGS84 / CGCS2000 경위도 배경 지도(톈디투, 가오더 등)와 중첩하려면 QGIS에서 다시 투영하거나 `ogr2ogr`로 변환하면 됩니다. 각 레이어는 `.shp / .shx / .dbf / .prj`가 모두 갖춰져 있고 공간 인덱스 `.sbn / .sbx`도 첨부됩니다.

## 사용 방법

1. **QGIS / ArcGIS**: "벡터 레이어 추가"에서 .shp를 선택해 불러오고, `NAME`으로 하천 / 호수 이름을 표시하거나 `LEVEL_RIVE` / `LEVEL`로 하천 등급을 나누어 색을 지정하거나, `GBCODE`로 특정 유형의 수계를 추출할 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽어 `matplotlib` / `cartopy`로 그리거나, 하천 길이 통계, 하천망 밀도, 호수 면적 집계, `BASIN1` / `BASIN2`별 유역 집계를 합니다.
3. **WebGIS 배경 지도**: `tippecanoe`로 MBTiles / Vector PG로 변환하거나 MapLibre / Leaflet에 불러와 전국 수계 개요 배경 지도로 씁니다(먼저 Web 메르카토르 EPSG:3857로 다시 투영해야 합니다).

## 사용 시 유의사항

- 이 데이터는 **국가 기초지리정보시스템 데이터**(전국 기초지리 벡터 데이터베이스)에서 나온 것으로, 학습·과학 연구·교육용 지도 제작 참고에 적합합니다. 공개적으로 사용할 때는 《지도 관리 조례》와 측량 성과 보밀 관련 규정을 준수해야 합니다.
- 데이터에는 자연·인공 수계 요소만 들어 있으며 어떤 행정 경계와 국경 표기도 **포함하지 않습니다**. 지도 제작에 행정 경계, 해안선 또는 남중국해 10단선을 표현해야 한다면 천연자원부가 발표한 표준 지도를 기준으로 해야 하며, 임의로 **추가·삭제·이동·왜곡할 수 없습니다**.
- 데이터는 학습, 과학 연구, 교육 참고용으로만 제공되며, 상업적 이용은 주관 부문이나 데이터 제공처에 직접 허가를 신청하세요.

## 적용 분야

전국 / 유역 규모 수계 주제도, 하천 등급과 이름 표기, 하천망 밀도와 호수 면적 통계, 수문·수자원 분석, GIS와 수문학 교육 시연, 1:400만 기초지리의 다른 레이어(행정구역, 도로, 주택지 등)와 중첩한 종합 배경 지도 등.

## 온라인 인터랙티브 지도

이 데이터셋은 상호작용 가능한 온라인 지도로도 제작되어 등급별 색상, 개별 조회, 모바일 탐색을 지원합니다.

- [중국 하천·수계 인터랙티브 지도](/maps/cn-rivers)

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-24-R_cover.jpg" alt="R_cover" style="zoom: 33%;" />
