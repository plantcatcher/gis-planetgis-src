---
slug: gadm41-nzl-shp
title: GADM 4.1 뉴질랜드 행정구역 벡터 데이터 SHP(국경 / 19개 지역 의회 / 75개 지방 자치단체, WGS84)
summary: 뉴질랜드 GADM 4.1 행정구역 데이터셋으로, 국경, 19개 1급 단위(16개 지역 + 2개 섬 그룹 + 1개 영역), 75개 2급 구역의 3단계 Shapefile을 제공합니다. 채텀 제도 등 외곽 섬도 포함하며 WGS84 좌표계로 공간 분석에 사용할 수 있습니다.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 뉴질랜드, 행정구역, 벡터 데이터, SHP, WGS84, QGIS, 지리 데이터
access: gated
trigger: GADM新西兰
keywordAliases: 新西兰行政区划, 新西兰SHP, 新西兰shp
code: NSH-GIS-032
download: https://pan.baidu.com/s/1j-CHL6HKS29zGZ9_VF6gzw?pwd=fqfy
downloadType: baidu
panCode: fqfy
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-nzl-shp-cover.jpg
format: SHP (ZIP archive)
size: 43.0 MB
---

> 이 데이터셋은 GADM 4.1의 **뉴질랜드** 부분으로 3단계·15개 파일이며 압축 크기는 약 **43.0 MB(43,034,797바이트)**입니다. 전체 95개 요소이고 채텀 제도 등 외곽 섬을 포함하며 180도 자오선을 가로지릅니다.

## 데이터 내용

- **Level 0(국경)**: 요소 1개(외곽 섬 포함).
- **Level 1(지역 단계)**: **요소 19개**(Region 16, Group of islands 2, Territory 1).
- **Level 2**: **요소 75개**(지구·도시·영역 자치체).

계층은 `GID_0 → GID_1 → GID_2`(예: `NZL.1.1_1`)로 중첩됩니다.

## 좌표계와 형식

- **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, `.prj` 포함.
- `.cpg`는 UTF-8이며 속성 표는 영어입니다.
- POLYGON(MultiPolygon), 경도 -178.83°~179.07°(본토는 166°E~179°E, 채텀 제도는 약 176.5°W로 180도 자오선을 가로지름), 위도 -52.62°~ -29.23°S, 면적 약 **269,000 km²**(EPSG:6933으로 계산).

## 사용 방법

QGIS / ArcGIS에서 95개 요소를 모두 렌더링할 수 있습니다. Python에서는 `geopandas.read_file("gadm41_NZL_2.shp")`, `sjoin`, `dissolve(by="NAME_1")`를 사용하고 WebGIS에서는 `ogr2ogr`로 GeoJSON으로 변환하세요.

## 알려진 데이터 문제

채텀 제도는 약176.5°W로 본토의 반대편에 있어 경도 범위가 -178.8°~179.1°입니다. 웹 렌더링에서 날짜변경선을 처리하세요. L1의 Group of islands 2개는 GADM의 비표준 분류이므로 엄밀한 통계에는 `ENGTYPE_1`로 재분류합니다.

## 사용 시 유의사항

GADM 데이터는 학술 연구와 기타 비상업 용도에서 무료입니다. 상업 이용·재배포는 공식 조건을 확인하고 공식 지도 제작에는 공식 표준 지도 데이터를 사용하세요.

## 활용 분야

뉴질랜드 지역 지리 교육, 농업·지진 재해 통계, 남반구 비교, 마오리어·영어 지명 대조, 해상 항로 분석 등에 활용할 수 있습니다.

## 온라인 인터랙티브 지도

- [뉴질랜드 행정구역 인터랙티브 지도](/maps/nzl-regions)
