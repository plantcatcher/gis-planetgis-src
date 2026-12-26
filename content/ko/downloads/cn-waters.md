---
slug: cn-waters
title: 중국 수역 벡터 데이터 패키지(수역선 + 수역면 SHP, WGS84 좌표계)
summary: OpenStreetMap 수계 데이터로 정리한 전국 수역 벡터 패키지로, 수역선(하천, 도랑, 운하 등 32만 5천 개)과 수역면(호수, 저수지, 연못, 해역 등 45만 7천 면) 두 레이어, WGS84 경위도 좌표계, Shapefile 형식입니다. 전국 규모 수문 분석, 수계 제작, GIS 교육에 적합합니다.
date: 2026-09-17
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 수역, 수계, SHP, 벡터 데이터, WGS84, OpenStreetMap, 수문, 호수, 하천, 지리 데이터
access: gated
trigger: 我国水域
keywordAliases: 全国水域矢量包, 中国水域shp数据, 我国水域shapefile
code: NSH-SHP-004
downloadType: baidu
panCode: zfsj
download: https://pan.baidu.com/s/1XID9kn0mMiPplZ94AoENnQ?pwd=zfsj
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP(ZIP 압축 파일)
size: 415.11 MB
---

> 이 데이터 패키지는 **OpenStreetMap(OSM)** 공개 수계 데이터에서 추출·정리한 것으로, **전국 규모**의 **수역선**과 **수역면** 두 벡터 레이어를 포함합니다. 좌표계는 **WGS84(GCS_WGS_1984, 경위도)**이며 Shapefile(.shp) 형식으로 제공됩니다. 총 **2개 레이어**, 약 **78만 2천 개 요소**이고 .shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx 등의 파일이 모두 갖춰져 있어 QGIS / ArcGIS에 바로 불러올 수 있습니다. 데이터에는 행정 경계가 없고 자연·인공 수체만 표현하므로 수문 분석, 수계 주제도 제작, GIS 교육의 배경 데이터로 알맞습니다.

![water_1](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_1.jpg)

![water_3](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_3.jpg)

## 데이터 내용

데이터 패키지는 **2개 레이어**로 이루어지며 둘 다 완전한 기하와 속성 테이블을 갖추고 있습니다.

- **수역선(waterway lines)**: 선 요소 **325,614**개. 필드는 `osm_id`(OSM 요소 ID), `code`(요소 코드), `fclass`(요소 분류, 예: river / stream / canal / ditch), `width`(너비), `name`(이름)입니다. 전국의 하천, 개울, 수로, 운하 등 선형 수체를 포괄합니다.
- **수역면(water polygons)**: 면 요소 **456,700**개. 필드는 `osm_id`, `code`, `fclass`, `name`입니다. 호수, 저수지, 연못, 양식 수면 및 근해 해역 등 면형 수체를 포괄합니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-17-2026-09-17-water_d.jpeg" alt="water_d" style="zoom:50%;" />

## 좌표계와 형식

모든 레이어가 **WGS84 지리 좌표계**(GCS_WGS_1984, 경위도, Google / 가오더 / 톈디투 등 주류 배경 지도와 바로 중첩 가능)를 사용합니다. `.prj` 투영 파일이 패키지에 포함되어 있어 투영을 직접 정의할 필요가 없습니다. 각 레이어는 독립 Shapefile 데이터셋으로 `.shp / .shx / .dbf / .prj / .cpg`가 모두 갖춰져 있고 공간 인덱스 `.sbn / .sbx`도 첨부되며, 텍스트 인코딩은 `.cpg`에서 UTF-8로 지정합니다.

![water_2](https://blogphoto.planetgis.cn/PicGo/2026-09-17-water_2.jpg)

## 사용 방법

1. **QGIS / ArcGIS**: "벡터 레이어 추가"에서 `.shp`를 선택하면 바로 불러오며, `fclass` 필드로 등급별 색을 지정해 하천 / 호수 / 저수지 등 수체 유형을 구분할 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽고 `matplotlib` / `keplergl`로 그리거나, 수계 밀도, 하천망 연결성, 호수 면적 통계를 계산합니다.
3. **WebGIS 배경 지도**: `tippecanoe`로 MBTiles / 벡터 타일로 바꾸거나 MapLibre / Leaflet에 불러와 수계 배경 지도로 쓸 수 있습니다.

## 사용 시 유의사항

- 이 데이터는 **OpenStreetMap** 커뮤니티의 협업 성과이며 ODbL 라이선스로 공유됩니다. 학습, 연구, 교육용 지도 제작에 적합하며 공개적으로 쓸 때는 OSM 저작자 표시와 동일 조건 공유 조항을 지켜야 합니다.
- 데이터에는 어떤 행정 경계와 국경 표기도 **포함되지 않으며**, 법정 심사번호가 필요한 공식 지도 출판에 **쓸 수 없습니다**. 국경, 해안선 등을 표현할 때는 천연자원부가 발표한 표준 지도를 기준으로 해야 합니다.
- 데이터는 학습, 연구, 교육 참고용이며 상업적 이용은 적법성 위험을 스스로 판단하고 허가를 받으세요.

## 적용 분야

전국 규모 수문 분석, 하천망 / 호수 주제도 제작, GIS와 수문학 교육 시연, WebGIS 수계 배경 지도, 생태 환경과 수자원 관련 공간 연구.

## 온라인 인터랙티브 지도

이 데이터셋은 등급별 색상, 지점별 조회, 모바일 브라우징을 지원하는 인터랙티브 온라인 지도로도 제공됩니다.

- [중국 하천 수계 인터랙티브 지도](/maps/cn-rivers)
