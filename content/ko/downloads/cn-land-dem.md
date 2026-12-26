---
slug: cn-land-dem
title: 중국 육지 지역 DEM 수치표고모델 지형 데이터
summary: 중국 육지 범위를 덮는 수치표고모델(DEM) 래스터 데이터셋으로, 규칙 격자에서 화소마다 지표 고도를 기록합니다. 지형 분석, 유역 추출, 3차원 지형 시각화, 경사·경사방향 계산 등 GIS와 원격탐사 응용에 적합합니다. 바이두 넷디스크로 공유하며, 공식 계정을 팔로우해 추출 코드를 받으세요.
date: 2026-09-15
category: Geographic Data
group: Geographic Data
region: Nationwide
dataFormat: GeoTIFF
tags: DEM, 수치표고모델, 지형 데이터, 고도 래스터, 중국 육지, GIS, 지형 분석, 원격탐사
access: gated
downloadType: baidu
trigger: 中国陆地DEM
keywordAliases: 中国DEM地形, 陆地DEM高程
code: NSH-DEM-002
download: https://pan.baidu.com/s/15RwTIO8_HeToI5FudLj23w?pwd=r79b
panCode: r79b
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: 래스터 DEM(ZIP 압축 파일)
size: 85.75 MB
home: true
homeOrder: 3
---

> **데이터 개요**: 중국 육지 지역 수치표고모델(DEM, Digital Elevation Model) 래스터 데이터셋. 좌표계 **WGS84(EPSG:4326, 경위도)**, 형식 **GeoTIFF(.tif, ZIP 압축 파일)**, 단일 파일 크기 약 **85.75 MB**. 이 데이터는 고도 래스터이며 행정구역 지도가 아니므로 심사번호가 필요 없습니다. 공개적으로 사용할 때는 원본 데이터의 저작권을 준수하세요.

## 데이터 내용

- **범위**: 중국 육지 본체 범위로, 규칙적인 경위도 직사각형 격자에 화소마다 지표 고도(단위: 미터)를 기록해 전국 지세의 서고동저, 3단 계단식 지형 기복을 한눈에 보여 줍니다.
- **데이터 형식**: 규칙 격자 래스터(Raster)로, 화소마다 고도 값 하나가 대응하는 순수 수치 래스터이며 속성 테이블이 없습니다.
- **일반 매개변수**(압축 파일 내 실제 파일 기준): 공간 해상도 **90미터**, 좌표계 **WGS84 지리 좌표계**, 형식은 **GeoTIFF(.tif)** 위주이며 `.tfw` 월드 파일과 `.prj` 투영 파일이 첨부됩니다.
- **파일 목록**: 압축 파일에는 고도 래스터 본파일과 기하·투영 정보가 들어 있으며, 압축을 풀면 바로 쓸 수 있고 추가 지오레퍼런싱이 필요 없습니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_5.jpg" alt="dem_5" style="zoom:50%;" />

## 좌표계와 형식

데이터는 전부 **WGS84 지리 좌표계**(EPSG:4326)를 사용해 Google Earth, OpenStreetMap 및 대부분의 온라인 배경 지도와 자연스럽게 정렬되어 중첩과 보정이 쉽습니다. 래스터 형식은 **GeoTIFF**이며 지리 참조가 내장되어 있어 QGIS / ArcGIS에서 "래스터 레이어 추가"를 하면 자동으로 위치가 잡히고 투영을 수동으로 정의할 필요가 없습니다. 패키지에 `.asc` 텍스트 래스터가 들어 있다면 텍스트 편집기로 헤더(ncols / nrows / xllcorner / cellsize 등 매개변수)를 바로 볼 수 있습니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_3.jpg" alt="dem_3" style="zoom: 50%;" />



## 사용 방법

1. **QGIS / ArcGIS**: "레이어 → 래스터 레이어 추가"에서 `.tif`를 선택하면 불러옵니다. "경사 / 경사방향", "움푹한 곳 채우기", "수문 분석" 등의 도구로 지형 산출물을 파생합니다.
2. **Python 공간 분석**: `rasterio` 또는 `xarray`로 배열로 읽고 `numpy` / `matplotlib`로 그리거나, `richdem`으로 지형 지수를 계산합니다.
3. **3D 시각화**: Blender(BlenderGIS 포함), Cesium / Mapbox / Three.js에 불러와 고도를 변위로 삼아 3차원 지형을 만들거나, `gdal2tiles`로 타일로 잘라 WebGIS 지형 배경 지도로 발행합니다.
4. **수문 및 지형 분석**: DEM으로 유역, 하천망, 산등성선을 추출하고 경사 길이·경사도(LS 인자)를 계산해 토양 침식 평가에 사용합니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_1.jpg" alt="dem_1" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_2.jpg" alt="dem_2" style="zoom:50%;" />

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-15-dem_4.jpg" alt="dem_4" style="zoom:50%;" />



## 사용 시 유의사항

- 이 데이터는 **고도 래스터**이며 행정구역 지도가 아니므로 **심사번호가 필요 없습니다**. 공개적으로 사용할 때는 데이터 원본 저작권과 《측량 성과 관리 조례》 관련 요구사항을 준수하세요.
- 데이터에는 어떤 행정 경계, 국경, 남중국해 10단선 요소도 **포함되지 않으며**, 그 위에 행정 경계와 국경 표기를 임의로 추가·수정할 수 **없습니다**. 지도에 경계를 중첩해야 한다면 본 사이트의 GS(2024)0650 표준 지도 벡터 패키지를 사용하고 심사번호를 유지하세요.
- 데이터는 학습, 연구, 교육 용도로만 제공되며, 상업적 이용은 데이터 원제공자에게 직접 허가를 신청하세요.

## 적용 분야

3차원 지형 시각화, 경사·경사방향 및 지형 유형 제작, 유역·수문 분석, 토양 침식과 지질재해 평가, 도농 계획 용지 적합성, 원격탐사 영상 지형 보정, 초중고·대학 지리 교육 등.
