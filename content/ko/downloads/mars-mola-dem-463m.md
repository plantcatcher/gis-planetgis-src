---
slug: mars-mola-dem-463m
title: NASA MGS MOLA 화성 전역 수치표고모델(463m 해상도 DEM / GeoTIFF)
summary: NASA 화성 글로벌 서베이어(MGS)에 탑재된 MOLA 레이저 고도계가 획득한 화성 전역 수치표고모델로, 적도 해상도 약 463m/픽셀, 전 구체 경위도를 포괄하며 GeoTIFF 단일 파일 형식이고 화성 기준면(아레오이드)에 대한 지형 고도를 담고 있습니다. QGIS / ArcGIS / Python / Blender에서 화성 지형 3차원 시각화와 과학 지도 제작에 바로 쓸 수 있습니다.
date: 2026-09-16
category: Geographic Data
group: Geographic Data
region: Other
dataFormat: GeoTIFF
tags: 화성, MOLA, DEM, 수치표고모델, 지형, NASA, 행성과학, 3차원 시각화, 원격탐사, 지리 데이터
access: gated
trigger: 火星MOLA
keywordAliases: 火星DEM, 火星高程, 火星地形
code: NSH-MARS-001
downloadType: baidu
download: https://pan.baidu.com/s/1ZowGzMq9YZYq3nxMAYcp5A?pwd=ya6f
panCode: ya6f
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: GeoTIFF(.tif 단일 파일, ZIP 압축 파일)
size: 1.17G
---

> 이 데이터는 NASA 화성 글로벌 서베이어(Mars Global Surveyor, MGS) 임무에 탑재된 **화성 궤도 레이저 고도계(MOLA, Mars Orbiter Laser Altimeter)** 가 획득한 전역 수치표고모델(DEM)입니다. 적도 해상도는 약 **463m/픽셀**이며 전 구체(경도 −180°~180°, 위도 −90°~90°)를 포괄합니다. **GeoTIFF** 단일 파일로 제공되고, 고도는 화성 기준면(areoid, 평균 반지름 3,396,000m)에 대한 지형 기복으로 단위는 미터입니다. 압축 파일 안에는 .tif 파일 하나만 들어 있고 외부 투영 파일은 없으며, 지리 참조 정보는 TIFF 태그에 내장되어 있습니다.

![Mars_3](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_3.jpg)

## 데이터 내용

- **전역 고도 래스터**: 하나의 GeoTIFF가 화성 전역을 행과 열로 덮으며, 각 픽셀이 해당 지점의 지형 고도(미터)를 기록합니다. 음영기복, 경사·경사방향, 유역 네트워크, 충돌구 형태 분석에 쓸 수 있습니다.
- **지리 참조**: 등거리 원통(Plate Carrée / Equirectangular) 경위도 격자를 쓰며 좌표 단위는 도입니다. 고도는 미터 단위이고 기준은 화성 아레오이드(IAU 2000 평균 반지름 3,396,000m)입니다. 행성 데이터는 보통 표준 EPSG 코드가 없으므로 불러올 때 경위도로 직접 투영하면 됩니다.
- **파일 규모**: 단일 TIFF 파일이며 적도 해상도는 약 463m/픽셀입니다. 전역 범위라 데이터량이 크므로 불러오기 전에 디스크 여유 공간과 메모리가 충분한지 확인하세요.

![Mars_1](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_1.jpg)

![Mars_2](https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_2.jpg)

## 좌표계와 형식

데이터는 등거리 원통(경위도 직접 투영) 격자를 쓰며, 단일 픽셀의 지상 크기는 적도에서 약 463m로 경위도 스텝 약 0.0036°에 해당합니다. 고도 데이터 유형은 정수 또는 부동소수점(미터)이고 원점 기준은 화성 아레오이드입니다. 행성 데이터이므로 **지구의 CGCS2000 / WGS84 좌표계를 적용하지 마세요**. QGIS / ArcGIS에서 불러올 때는 좌표계를 「알 수 없음 / 사용자 정의 경위도」로 설정해 소프트웨어가 지구 경위도로 오인해 지구 바탕 지도와 잘못 겹치는 일을 막아야 합니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-09-16-Mars_d.jpg" alt="Mars_d" style="zoom:50%;" />

## 사용 방법

1. **QGIS / ArcGIS**: 「래스터 레이어 추가」로 .tif를 바로 열고 음영기복(Hillshade)이나 재분류를 적용해 화성 전역 지형을 살펴봅니다. 일부 소프트웨어는 낮은 값을 어둡게 표시하므로, 「높을수록 밝게」라는 직관에 맞게 색 띠를 반전하거나 −1을 곱하세요.
2. **Python 공간 처리**: `rasterio` / `GDAL`로 읽고 `numpy`로 경사 계산과 단면 추출을 하거나, 3차원 렌더링용 높이맵(heightmap)으로 바로 내보냅니다.
3. **3차원 시각화**: Blender / Three.js / Unity의 높이맵으로 화성 지형 메시를 만들어 텍스처를 입히면 몰입형 행성 모델이 됩니다.
4. **WebGIS**: GDAL로 COG / MBTiles로 변환하면 MapLibre / Cesium에서 화성 3차원 구체를 표시할 수 있어 과학 보급 인터랙티브 대형 화면에 적합합니다.

## 사용 시 유의사항

- 데이터 저작권은 NASA / USGS에 있으며, 이들의 오픈 액세스 및 출처 표기 요건을 따릅니다. 일반적으로 연구와 교육에 자유롭게 쓸 수 있고, 공개 사용 시 출처를 **NASA MGS MOLA DEM**으로 표기할 것을 권합니다.
- 이 데이터는 공식 측량 성과가 아닌 과학 관측 산물이므로 고도 측정 노이즈와 극지역 결측 구간이 있습니다. 정식 성과로 쓰기 전에 원본 PDS / MEAD 문서의 정밀도 설명을 확인하세요.
- 화성 지형에는 국경이나 행정 경계 문제가 없지만, 과학 보급 / 교육용 삽화에 쓸 때는 지구 지도와 혼동되는 표기를 피하고 독자가 화성임을 분명히 알 수 있게 해야 합니다.

## 적용 분야

행성과학 교육과 과학 보급, 화성 지형 3차원 모델링과 렌더링, 충돌구와 계곡 지형 연구, 공상과학 / 교육용 시각화 프로젝트, 천문관과 전시 인터랙티브 대형 화면, 어린이 천문 입문 교육 등.

## 공식 출처와 확장

이 데이터셋은 원래 NASA 행성 데이터 시스템(PDS)과 USGS 천체지질학 과학센터에서 공개했습니다. 더 높은 해상도(예: 200m 또는 특정 지역 DEM), 경위 격자 버전, 또는 부속 컬러 / 음영 산출물이 필요하면 위 공식 채널에서 검색해 받으세요. 공개 사용 시에도 데이터 출처를 밝히고 NASA / USGS의 공개 데이터 이용 약관을 지키는 것을 권합니다.
