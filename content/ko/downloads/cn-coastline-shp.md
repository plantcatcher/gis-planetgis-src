---
slug: cn-coastline-shp
title: 중국 해안선 벡터 데이터 SHP(WGS84, 단일 레이어)
summary: 중국 해안선 벡터 데이터셋으로, Shapefile 형식, GCS_WGS_1984(EPSG:4326) 지리 좌표계이며 '중국 해안선' 단일 레이어에 2개 요소가 들어 있습니다. .shp/.shx/.dbf/.prj/.sbn/.sbx가 모두 갖춰져 있어 QGIS / ArcGIS / Python의 해안대 분석과 해수면 상승 시뮬레이션 배경 지도로 바로 쓸 수 있습니다.
date: 2026-09-19
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: SHP
tags: 해안선, 중국 해안선, SHP, 벡터 데이터, WGS84, QGIS, 해안대, 지리 데이터
access: gated
trigger: 中国海岸线
keywordAliases: 海岸线矢量, 中国海岸线shp, 海岸线数据
code: NSH-CL-001
download: https://downloads.planetgis.cn/GIS/cn-coastline-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_2.jpg
format: SHP(ZIP 압축 파일)
size: 0.22 MB
home: true
homeOrder: 5
---

> 이 데이터셋은 **중국 해안선 벡터 데이터**로, Shapefile(.shp) 형식으로 제공되며 압축 파일은 약 **0.22 MB**입니다. 좌표계는 **GCS_WGS_1984(EPSG:4326, WGS84 지리 좌표, 경위도)**이고 2026-01-19에 DefineProjection으로 투영을 명시적으로 정의했습니다. **단일 레이어 '중국 해안선'**에 해안선 요소가 **2개** 있으며, 속성 테이블에는 `OBJECTID` 필드만 있고 **공식 심사번호가 없습니다**. 사용할 때 규정 준수 요구사항에 주의하세요(자세한 내용은 사용 시 유의사항 참고).

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_1.jpg" alt="sealine_1" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-sealine_2.jpg" alt="sealine_2" style="zoom:50%;" />

## 데이터 내용

데이터셋은 **1개 레이어**이며 구조가 매우 단순합니다.

- **중국 해안선**: 2개 요소로, 중국 본토 해안선과 도서 해안선(또는 구간별로 나눈 두 구간)을 포함합니다. 기하가 완전해 바로 불러올 수 있습니다.
- 속성 필드는 `OBJECTID`(요소 순번)뿐이고 별도의 분류 / 이름 필드가 없어 배경 지도 선이나 면으로 중첩 분석에 참여시키기 좋으며, 속성 테이블에 의존하지 않고 바로 쓸 수 있습니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_list.jpg" alt="s_list" style="zoom:50%;" />



## 좌표계와 형식

레이어는 **GCS_WGS_1984 / EPSG:4326** 지리 좌표계(경위도)를 사용하며 `.prj` 투영 파일이 패키지에 함께 들어 있어 투영을 직접 정의할 필요가 없습니다. `.shp / .shx / .dbf / .prj / .sbn / .sbx`와 `.shp.xml` 메타데이터가 모두 갖춰져 있습니다(별도 `.cpg`가 없어 중국어 레이어 이름을 기본 UTF-8로 읽습니다).

## 사용 방법

1. **QGIS / ArcGIS**: "벡터 레이어 추가"에서 .shp를 선택하면 바로 불러오며, 선을 따라 버퍼를 만들거나 해안선 길이를 재거나 행정구역 배경 지도를 중첩할 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file()`로 읽어 `matplotlib` / `cartopy`로 그리거나, DEM, 해수면 래스터와 중첩해 자릅니다.
3. **WebGIS 배경 지도**: `tippecanoe`로 MBTiles / Vector PG로 변환하거나 MapLibre / Leaflet에 불러와 해안선 배경 지도로 씁니다.

## 사용 시 유의사항

- 이 데이터는 **공식 심사번호가 없는** 정리 결과물입니다. 공개적으로 사용할 때는 《지도 관리 조례》와 측량 성과 보밀 관련 규정을 준수해야 하며, 해안선은 남중국해 제도 등 민감한 지역과 관련되므로 어떤 국경, 행정 경계, 남중국해 10단선, 도서·암초도 **삭제·변경·이동·왜곡할 수 없습니다**.
- 좌표계는 **WGS84**로 국내 정식 제도에 흔히 쓰는 **CGCS2000**과 센티미터급 차이가 있습니다. 정식 출판이나 측량 성과에 쓰기 전에 좌표 변환을 하고 최신 공식 데이터를 확인하는 것이 좋습니다.
- 데이터는 학습, 과학 연구, 교육용 지도 제작 참고용이며, 상업적 이용은 주관 부문이나 데이터 제공처에 직접 허가를 신청하세요.

## 적용 분야

해안대와 해수면 상승 시뮬레이션 배경 지도, 연안 도시 공간 분석, 해양 / 해안 주제도 제작, 해안선 길이 산출, WebGIS 해안선 배경 지도, 원격탐사 영상에 해안선 중첩 등.





<div class="shot-grid">
<img alt="내지 1" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_1.jpg" />
<img alt="내지 2" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_2.jpg" />
<img alt="내지 3" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_3.jpg" />
<img alt="내지 4" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_4.jpg" />
<img alt="내지 5" src="https://blogphoto.planetgis.cn/PicGo/2026-09-19-s_5.jpg" />

</div>
