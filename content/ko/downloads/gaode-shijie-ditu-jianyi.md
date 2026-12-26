---
slug: gaode-shijie-ditu-jianyi
title: 가오더 세계지도 간이판(국가 면 + 대륙 경계 WGS84 SHP 벡터 패키지)
summary: 가오더 지도(Amap/AutoNavi) 공개 데이터를 기반으로 정리한 세계지도 간이판 벡터 패키지입니다. Shapefile 형식, WGS84 좌표계이며 242개 국가/지역 면 요소와 8개 대륙/지역 경계 요소를 포함합니다. 속성에는 중국어·영어 이름, 대륙, 국가 번호 등이 들어 있어 QGIS / ArcGIS / Python 제작과 공간 분석에 바로 쓸 수 있습니다.
date: 2026-09-12
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 세계지도, 가오더, SHP, 벡터 데이터, WGS84, 국가 경계, QGIS, 지리 데이터
access: gated
trigger: 高德世界地图简易版
keywordAliases: 高德世界地图shp, 简易世界地图shp
code: NSH-SHP-002
download: https://downloads.planetgis.cn/GIS/gaode-shijie-ditu-jianyi.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP(ZIP 압축 파일)
size: 1.83 MB
---

> 이 데이터 패키지는 **가오더 지도(Amap/AutoNavi)의 공개 세계지도 간이판**을 벡터 형식으로 정리한 것입니다. 좌표계는 **WGS84(GCS_WGS_1984 지리 좌표계)**이며 Shapefile(.shp) 형식으로 제공되고, 총 **2개 레이어**입니다. .shp / .shx / .dbf / .prj / .cpg / .qmd 파일과 공간 인덱스 .sbn / .sbx, 메타데이터 .shp.xml이 모두 갖춰져 있어 주류 GIS 소프트웨어에 바로 불러올 수 있습니다.

---

![world_shp](https://blogphoto.planetgis.cn/PicGo/2026-09-12-world_shp.jpg)

![world_line](https://blogphoto.planetgis.cn/PicGo/2026-09-12-world_line.jpg)

## 데이터 내용

압축 파일에는 2개 레이어가 들어 있습니다.

- **가오더-세계지도-간이**(국가 / 지역 면): 총 **242개** 면 요소로 전 세계 주요 국가와 지역을 포함합니다. 속성 테이블은 7개 필드로 `NAME_CHN`(중국어 이름), `NAME_ENG`(영어 이름), `NR_C`와 `NR_C_ID`(국가 번호 / ID), `SOC`, `大洲`(소속 대륙)이며, 국가별 색상 지정, 통계 연결, 주제도 제작에 쓸 수 있습니다.
- **가오더-세계지도-간이-경계**(대륙 / 지역 분계선): 총 **8개** 경계 요소로 대륙 윤곽과 지역 구분선을 그리는 순수 기하 레이어입니다(추가 속성 필드 없음).

각 레이어의 속성 테이블은 UTF-8로 인코딩되어 중국어 필드명과 속성값이 QGIS / ArcGIS에서 정상적으로 표시되며 깨지지 않습니다.

## 좌표계와 형식

모든 레이어는 **WGS84 지리 좌표계**(GCS_WGS_1984, 경위도)를 사용하며 `.prj` 투영 파일이 패키지에 함께 들어 있어 투영을 직접 정의할 필요가 없습니다. 텍스트 인코딩은 `.cpg`가 **UTF-8**로 지정합니다. 각 레이어는 독립 Shapefile 데이터셋으로 `.shp / .shx / .dbf / .prj / .cpg`가 모두 갖춰져 있고 **QGIS 레이어 메타데이터 `.qmd`**가 첨부됩니다(주 레이어에는 `.sbn / .sbx` 공간 인덱스와 `.shp.xml` Esri 메타데이터도 포함). 바로 불러와 심볼화할 수 있습니다.

## 사용 방법

1. **QGIS / ArcGIS**: 「벡터 레이어 추가」에서 .shp를 선택하면 바로 불러오며, `大洲`(대륙) 또는 `富豪` 필드로 단계별 색상을 지정해 세계 주제도를 만들 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽어 `matplotlib` / `plotly` / `keplergl`로 그리거나, 국가 간 인접 분석, 면적과 통계 계산을 할 수 있습니다.
3. **WebGIS 배경 지도**: `tippecanoe`로 MBTiles / Vector PG로 변환하거나 MapLibre / Leaflet에 불러와 세계 행정구역 배경 지도로 씁니다.

## 사용 시 유의사항

- 이 데이터는 **가오더 지도**의 공개 세계지도를 정리한 것입니다. 공개적으로 사용할 때는 가오더 지도 개방 플랫폼의 관련 라이선스 조건과 《지도 관리 조례》를 준수하세요.
- 어떤 국경, 영해 경계도 **삭제·변경·이동·왜곡할 수 없습니다**. 중국 영역(남중국해 제도, 10단선 포함)을 표현할 때는 공식 표준 지도를 기준으로 해야 하며, 이 데이터 패키지는 참고용 개략 배경 지도일 뿐입니다.
- 데이터는 학습, 과학 연구, 교육용 지도 제작 참고용이며 상업적 이용은 데이터 제공처에 직접 허가를 신청하세요.

## 적용 분야

세계 지리 교육용 벽걸이 지도, 국가 / 대륙 주제도 제작, 인구·경제 데이터 공간 연결(Spatial Join), 전 세계 규모 데이터 시각화, WebGIS 세계 배경 지도, 국제 관계와 무역 지도 등.

## 더 많은 벡터 데이터 받기

이 데이터 패키지 외의 다른 벡터 데이터(다른 연도, 다른 행정 급별 또는 특정 지역)가 필요하면 알리바바 클라우드 DataV.GeoAtlas 온라인 도구를 추천합니다.

[알리바바 클라우드 DataV.GeoAtlas 온라인 도구](https://datav.aliyun.com/portal/school/atlas/area_selector)

이 플랫폼은 전국 성 / 시 / 구현 3급 행정 경계의 무료 다운로드를 제공하며 GeoJSON, SVG 등의 형식을 지원하고 온라인으로 Shapefile로 변환할 수도 있어 이 데이터 패키지의 보충 데이터 원본으로 쓸 수 있습니다. 공개적으로 사용할 때는 여전히 《지도 관리 조례》와 심사번호 관련 요구사항을 준수해야 합니다.
