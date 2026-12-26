---
slug: gadm41-can-shp
title: GADM 4.1 캐나다 행정구역 벡터 데이터 SHP(국경 / 13개 주·준주 / 293개 / 5,581개, WGS84)
summary: 캐나다 GADM 4.1 행정구역 데이터셋으로, 국경, 10개 주와 3개 준주, 293개 2급 구역, 5,581개 3급 단위를 포함한 4단계 Shapefile을 제공합니다. 북위 83°까지 포함하며 WGS84 좌표계로 QGIS / ArcGIS / Python 공간 분석에 바로 사용할 수 있습니다.
date: 2026-10-09
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 캐나다, 행정구역, 벡터 데이터, SHP, WGS84, QGIS, 지리 데이터
access: gated
trigger: GADM加拿大
keywordAliases: 加拿大行政区划, 加拿大SHP, 加拿大shp
code: NSH-GIS-030
download: https://pan.baidu.com/s/1bpguIwu8sNe03suanZLGow?pwd=tg2b
downloadType: baidu
panCode: tg2b
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-can-shp-cover.jpg
format: SHP (ZIP archive)
size: 138.5 MB
---

> 캐나다 GADM 4.1 행정구역 데이터셋으로 4단계·18개 파일이며 압축 크기는 약 **138.5 MB**(138,486,911 bytes)이고 북위 83.1°까지 포함합니다.

## 데이터 내용

- **Level 0(국경)**: 요소 1개.
- **Level 1(주·준주)**: **요소 13개**(10개 주 + 3개 준주).
- **Level 2**: **요소 293개**.
- **Level 3**: **요소 5,581개**.

계층은 `GID_0 → GID_1 → GID_2 → GID_3`(예: `CAN.1.2.1_1`)로 중첩됩니다.

## 좌표계와 형식

- **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, L2 외에는 `.prj` 포함.
- L2에는 `.prj`와 `.cpg`가 없고 나머지는 UTF-8입니다.
- POLYGON(MultiPolygon), 경도 -141.01°~ -52.62°, 위도 41.68°N~83.11°N, 면적 약 **9.955 million km²**.

## 사용 방법

QGIS / ArcGIS에서 L1을 주·준주 주제도에, L2 / L3를 군·지방자치단체 분석에 사용하세요. Python에서는 `geopandas.read_file("gadm41_CAN_3.shp", encoding="utf-8")`, `dissolve(by="NAME_1")`, WebGIS에서는 `ogr2ogr` / `tippecanoe`를 사용할 수 있습니다.

## 사용 시 유의사항

L2는 EPSG:4326을 수동 지정하세요. 고위도 섬을 단순화할 때 최소 면적 하한을 두세요. GADM 데이터는 학술 연구와 기타 비상업 용도에서 무료이며 상업 이용·재배포는 공식 조건을 확인하세요.

## 활용 분야

캐나다 지역 지리 교육, 인구·자원 통계, 북방 침엽수림·영구동토 연구, 극지 항로 분석, 북미 행정 체계 정렬 등에 활용할 수 있습니다.

## 온라인 인터랙티브 지도

- [캐나다 행정구역 인터랙티브 지도](/maps/can-regions)
