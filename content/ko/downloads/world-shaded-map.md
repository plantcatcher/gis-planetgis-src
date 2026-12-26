---
slug: world-shaded-map
title: 세계 음영기복 지형도 43K(Shaded Relief · 43200×21600 · JPG)
summary: 전 지구를 덮는 초고해상도(43200×21600) 세계 음영기복 지형도(Shaded Relief)로, 빛과 그림자로 지표 기복과 산맥의 방향을 표현합니다. 순수 지형 렌더링으로 보통 정치 경계선을 포함하지 않으며 JPG 형식, ZIP 압축 파일은 약 43.8 MB입니다. 지구 배경 지도, PPT 과학 대중화 삽화, WebGIS / 3차원 지구 텍스처, 지리 교육 자료로 적합합니다.
date: 2026-09-24
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: Raster imagery
tags: 세계 지도, 음영기복도, 지형도, shaded relief, 세계 지형, 지구 배경 지도, 래스터 지도, 지리 데이터
access: gated
trigger: 世界卫星图
keywordAliases: 43K地图
code: NSH-DT-002
download: https://downloads.planetgis.cn/GIS/world-shaded-map.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-09-24-yazhou.jpg
format: JPG 이미지(ZIP 압축 파일)
size: 43.8 MB
home: true
homeOrder: 6
---

> 이 자료는 **세계 음영기복 지형도(World Shaded Relief)**로, 컴퓨터 음영기복(hillshade) 알고리즘으로 태양광을 모사해 전 세계 지표 기복, 산맥의 방향, 고원과 분지의 형태를 표현합니다. 이미지는 **순수 지형 렌더링으로 보통 정치 경계선과 국경을 포함하지 않으며**, 파일 이름 `world_shaded_43k`의 '43k'는 가로 43200화소의 초대형 판형을 뜻합니다. ZIP 압축 파일은 약 **43.8 MB**이고 압축을 풀면 단일 JPG 이미지(약 52.8 MB)입니다. **공식 심사번호가 표기되어 있지 않으며** 공개 지형 영상 참고 자료로 사용합니다.

![worldmap_1](https://blogphoto.planetgis.cn/PicGo/2026-09-24-worldmap_1.jpg)

## 데이터 내용

압축 파일에는 **파일 1개**만 들어 있습니다.

- **world_shaded_43k.jpg**: 전 지구 음영기복 정사 영상으로, 크기는 **43200 × 21600 화소**(가로세로비 2:1)이며 등거리 원통(Plate Carrée / Equirectangular) 투영으로 배치되어 가로는 경도 −180°~180°, 세로는 위도 −90°~90°에 대응합니다. 지형의 명암은 모사한 태양 고도각으로 생성해 산지의 입체감이 강하고, 바다는 균일한 어두운 색으로 표현되며, 전체 그림이 7대륙과 4대양의 지표 기복을 포괄합니다.

![beimei](https://blogphoto.planetgis.cn/PicGo/2026-09-24-beimei.jpg)

![nanmei](https://blogphoto.planetgis.cn/PicGo/2026-09-24-nanmei.jpg)

![ouzhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-ouzhou.jpg)

![yazhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-yazhou.jpg)

![zhouya](https://blogphoto.planetgis.cn/PicGo/2026-09-24-zhouya.jpg)

![aozhou](https://blogphoto.planetgis.cn/PicGo/2026-09-24-aozhou.jpg)

## 좌표계와 형식

이 그림은 **JPG 래스터 이미지**이며 자체적으로 지리 참조 파일(.tfw / .jgw 등)이 없습니다. 등거리 원통 투영 약속에 따라 화소와 경위도의 대응은 가로 화소당 360° / 43200 ≈ 0.00833°, 세로 화소당 180° / 21600 ≈ 0.00833°로, 적도에서 약 **1화소 ≈ 1킬로미터**입니다. GIS에서 벡터 데이터를 정확히 중첩하려면 QGIS의 「래스터 지리 참조(Georeferencer)」로 경위도 기준점에 맞춰 WGS84 좌표를 지정하거나, EPSG:4326 등거리 원통 범위(−180, −90, 180, 90)로 변환을 직접 정의하면 됩니다.

## 사용 방법

1. **PPT / 과학 대중화 삽화**: 슬라이드나 글에 바로 넣어 세계 지형 배경 또는 판 구조론, 기후대 설명의 배경 지도로 씁니다. 빛과 그림자로 입체감이 살아 시각적 인상이 강합니다.
2. **QGIS / ArcGIS 배경 지도**: 래스터 레이어로 불러와 위 범위에 맞춰 WGS84로 지리 참조한 뒤 국경, 하천, 도시 등 벡터를 중첩해 주제도를 만듭니다.
3. **WebGIS / 3차원 지구 텍스처**: 잘라서 MapLibre / Cesium / Three.js 지구 구체의 표면 텍스처로 쓰거나 WebP / 타일로 변환해 로딩 성능을 높입니다.
4. **교육과 포스터**: 대형 세계 지형 벽보로 인쇄하거나 전시장, 과학 대중화 장편과의 세계 지형 소개판에 사용합니다.

## 사용 시 유의사항

- 이 그림은 **지형 음영기복 영상으로 국경과 행정 경계를 그리지 않습니다**. 중국 및 주변 지역이 포함된 정식 지도 제작에 쓸 경우 영토와 주권에 관한 표현은 천연자원부가 발표한 최신 표준 지도와 남중국해 10단선을 기준으로 해야 하며 오류나 누락이 있어서는 안 됩니다.
- 이미지에 공식 심사번호가 표기되어 있지 않으므로 공개 또는 상업적 용도로 쓸 때는 규정 준수 위험을 평가하고 필요하면 주관 부문에 확인하세요. 이 자료는 학습, 연구, 교육, 과학 대중화 창작 참고용으로만 제공됩니다.
- 초고해상도 대형 이미지는 불러올 때 메모리를 많이 차지하므로 웹에서 사용하기 전에 필요에 따라 자르거나 분할하거나 압축하는 것이 좋습니다.

## 적용 분야

세계 지형 / 판 구조론 과학 대중화 삽화, 지구과학과 지리 교육 배경 지도, WebGIS 및 3차원 지구 시각화 텍스처, PPT와 과학 대중화 장편과 배경, 전시장 대형 지형 벽보, 지형 기복과 산맥 방향의 직관적 시연 등.
