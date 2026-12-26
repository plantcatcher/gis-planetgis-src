---
slug: global-dem-2024
title: 글로벌 수치표고모델(2024판 · GeoTIFF 단일 파일 DEM)
summary: 전 지구 규모의 수치표고모델(Global DEM, 2024판)로, 단일 GeoTIFF(.tif) 파일로 제공되며 전 지구 경위도 범위를 덮고 화소마다 지형 고도를 기록합니다. QGIS / ArcGIS / Python의 지형 분석과 3차원 시각화에 바로 쓸 수 있어 전 지구 규모의 연구, 교육, 지도 제작 배경에 적합합니다.
date: 2026-09-16
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: GeoTIFF
tags: 글로벌 DEM, DEM, 수치표고모델, 지형, 전 지구, GIS, 원격탐사, 3차원 시각화, 지리 데이터
access: gated
trigger: 全球DEM
keywordAliases: 全球高程, 全球地形, 世界DEM
code: NSH-GDEM-001
downloadType: baidu
download: https://pan.baidu.com/s/1Zk47CY6Fm2-0y4NxPb2Lvw?pwd=xart
panCode: xart
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: GeoTIFF(.tif 단일 파일, RAR 압축 파일)
size: 4.02 GB
home: true
homeOrder: 4
---

> 이 데이터셋은 **글로벌 수치표고모델(Global DEM, 2024판)**로, **단일 GeoTIFF(.tif)** 파일 형태로 **RAR 압축 파일**에 담겨 있습니다(압축 파일 안에는 .tif 파일 하나만 있음). 전 지구 경위도 범위를 덮으며 화소마다 해당 지점의 지형 고도(미터)를 기록합니다. 지리 참조 정보가 TIFF 태그에 내장되어 있어 별도의 투영 파일 없이도 불러올 수 있습니다. 좌표 기준은 **WGS84 경위도(EPSG:4326)**입니다. **래스터 해상도는 다운로드한 실제 파일을 기준으로 합니다** — 일반적인 글로벌 DEM의 해상도는 30m / 90m / 250m / 1km 등입니다.

![earth_2](https://blogphoto.planetgis.cn/PicGo/2026-09-16-earth_2.jpg)

## 데이터 내용

- **전 지구 고도 래스터**: 단일 GeoTIFF로 전 지구를 덮으며(경도 −180°~180°, 위도 −90°~90° 또는 데이터의 실제 범위), 화소마다 지형 고도 값 하나가 대응합니다. 산지 음영, 경사·경사방향, 유역 추출, 지형 기복 분석에 사용할 수 있습니다.
- **지리 참조**: 경위도 직투영 격자로 좌표 단위는 도, 고도 단위는 미터입니다. 글로벌 DEM은 보통 표준 지구 EPSG 외의 특수 기준을 쓰지 않으므로 경위도 투영으로 불러오면 되지만, 정확한 기준은 파일에 내장된 .prj / 좌표 태그를 확인하세요.
- **파일 규모**: 단일 파일 TIFF이며 전 지구 범위의 데이터 양은 해상도에 따라 크게 다릅니다(수백 MB에서 수 GB까지). 불러오기 전에 디스크 공간과 메모리가 충분한지 확인하세요.

![earth_1](https://blogphoto.planetgis.cn/PicGo/2026-09-16-earth_1.jpg)

## 좌표계와 형식

데이터는 GeoTIFF 형식으로 제공되며, 래스터 화소는 경위도 순으로 배열되고 좌표 기준은 **WGS84(GCS_WGS_1984, EPSG:4326)**로 전 지구 DEM의 표준 지리 좌표계입니다. 파일에 내장되거나 함께 첨부된 `.prj`의 정의가 WGS84이므로 직접 지정할 필요가 없습니다. QGIS / ArcGIS에서 불러오기 전에 레이어 속성의 「좌표계 / 공간 참조」가 정말 EPSG:4326인지 확인해 소프트웨어가 알 수 없는 기준으로 잘못 설정해 경위도가 어긋나거나 다른 배경 지도와 겹쳐 어긋나는 일을 피하세요.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-16-earth_d.jpg" alt="earth_d" style="zoom: 50%;" />

## 사용 방법

1. **QGIS / ArcGIS**: 「래스터 레이어 추가」로 .tif를 바로 열어 산지 음영(Hillshade)이나 재분류만으로 전 지구 지형을 볼 수 있습니다. 필요하면 색상 띠를 반전해 '높은 곳이 밝다'는 직관에 맞게 바꿉니다.
2. **Python 공간 처리**: `rasterio` / `GDAL`로 읽고 `numpy`로 경사를 계산하거나 단면을 추출하거나, 특정 지역(예: 대륙, 국가)을 잘라 국소 분석을 합니다.
3. **3차원 시각화**: Blender / Three.js / Unity의 높이맵(heightmap)으로 써서 전 지구 또는 지역 지형 메시를 만들고 텍스처를 입혀 몰입형 지형 모델을 만듭니다.
4. **WebGIS**: GDAL로 COG / MBTiles로 변환한 뒤 MapLibre / Cesium에서 전 지구 지형 3차원으로 표시할 수 있습니다.

## 사용 시 유의사항

- 데이터는 과학 / 공개 DEM 제품이므로 공개적으로 사용할 때는 데이터 출처와 버전(예: "Global DEM 2024")을 표기하고 데이터 제공자의 라이선스 조건을 준수하는 것이 좋습니다.
- 이 데이터로 **중국 지역** 지도나 공개 성과를 만들 때는 《지도 관리 조례》 관련 요구사항을 준수하고, 필요하면 심사번호와 행정 경계 표기 방식을 확인하며 국경과 행정 경계를 임의로 바꿀 수 없습니다.
- 글로벌 DEM은 보간 / 융합 제품으로 평탄 지역의 과도한 평활화, 식생 수관의 오프셋, 극지 및 고위도 오차 등의 한계가 있습니다. 정식 연구에 쓰기 전에 원본 데이터 문서의 정확도 설명을 확인하세요.

## 적용 분야

전 지구 / 대륙 규모 지형 분석, 기후·수문 모델링 배경 지도, 세계 지리 교육과 과학 대중화, 3차원 지구 시각화, 원격탐사 영상 지형 보정(지형 방사 보정), 지역 DEM의 전 지구 배경 지도 등.
