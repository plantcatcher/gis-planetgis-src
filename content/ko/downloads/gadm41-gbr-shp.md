---
slug: gadm41-gbr-shp
title: GADM 4.1 영국 행정구역 벡터 데이터 SHP(5급 선거구까지, 구성국 / 카운티 / 디스트릭트 / 민정교구 포함, WGS84)
summary: GADM 4.1 영국 행정구역 데이터셋으로 최심 5급입니다. 국경, 구성국, 183개 2급 행정구역, 406개 3급 행정구역, 9111개 4급 선거구로 구성된 WGS84 좌표계 Shapefile이며 QGIS / ArcGIS / Python 공간 분석과 지도 제작에 쓸 수 있습니다.
date: 2026-10-08
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: GADM, 영국, 행정구역, SHP, 벡터 데이터, WGS84, QGIS, 지리 데이터
access: gated
trigger: GADM英国
keywordAliases: 英国行政区划, 英国行政区shp, 英国SHP
code: NSH-GIS-021
download: https://pan.baidu.com/s/1AVwW8DKg0GRanfvlRV4DAA?pwd=4nfp
downloadType: baidu
panCode: 4nfp
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-gadm41-gbr-shp-cover.jpg
format: SHP(ZIP 압축 파일)
size: 272 MB
---

> 이 데이터셋은 GADM(Global Administrative Areas) v4.1의 **영국** 부분으로, 세 나라 패키지 중 계층이 가장 깊고 용량이 가장 큽니다: **5급 Shapefile, 총 25개 파일, 압축 파일 약 272 MB(285,226,908바이트)**이며, 최심 계층은 잉글랜드의 선거구(ward) 1급까지 내려갑니다. GADM은 국제 학계에서 널리 인용되는 글로벌 행정구역 데이터 프로젝트로, **학술 연구 등 비상업 용도로만** 쓸 수 있습니다(자세한 내용은 사용 시 유의사항 참고). 이 글의 모든 수치는 Python pyshp로 요소별로 직접 계산한 것이며 공식 문서를 옮긴 것이 아닙니다.

![gbr_0](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_0.jpg)

![gbr_1](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_1.jpg)

![gbr_2](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_2.jpg)

![gbr_3](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_3.jpg)

![gbr_4](https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_4.jpg)

## 데이터 내용

패키지 안에는 행정 계층별로 5개 독립 Shapefile이 있습니다(각 급은 `.shp / .shx / .dbf / .prj / .cpg` 포함):

- **Level 0(국경)**: 1개 요소, 영국 전국 경계. 필드 `GID_0`(GBR), `COUNTRY`.
- **Level 1(구성국)**: **5개 요소**. 잉글랜드, 스코틀랜드, 웨일스, 북아일랜드 4개 구성국(Constituent Country)에, 거의 모든 필드가 `NA`인 빈 레코드 1개가 더 있습니다(「알려진 데이터 결함」 참고).
- **Level 2**: **183개 요소**, 잉글랜드의 단일 자치단체(unitary authority) / 행정 카운티, 런던 자치구, 메트로폴리탄 자치구와 스코틀랜드 / 웨일스 / 북아일랜드의 해당 계층. 유형 구성(`TYPE_2` 실산): Unitary Authority 64, Administrative County 26, Metropolitan Borough 25, Unitary District 25, District 11, Metropolitan Borough (City) 10, Unitary Authority (City) 10, Unitary District (City) 4, Island area 2, Unitary Authority (County) 1, 그 밖에 유형 필드가 `NA`인 요소 5개.
- **Level 3**: **406개 요소**, 주로 Administrative county district 200, Unitary authority 44, District 26, Metropolitan borough 25, Unitary district 25, London borough 24, Unitary authority (Wales) 22 등.
- **Level 4**: **9,111개 요소**, 잉글랜드의 선거구 / 민정구 1급(`TYPE_4` 필드는 미표기). 이 한 계층의 `.shp`만 약 204 MB로 전체 패키지 용량의 대부분을 차지합니다.

각 계층은 `GID_0 → GID_1 → GID_2 → GID_3 → GID_4` 코드로 엄격히 단계별 중첩됩니다(예: `GBR.1.2.1_1`). 필드에는 각 급의 `NAME_x / VARNAME_x / TYPE_x / ENGTYPE_x / HASC_x / ISO_x`가 있으며, 스코틀랜드와 웨일스의 VARNAME은 현지 언어 이름(Alba / Cymru)을 유지합니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-08-gbr_lsit.jpg" alt="gbr_lsit" style="zoom:67%;" />

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326, WGS84 경위도)**, `.prj`가 패키지에 포함.
- 텍스트 인코딩: `.cpg`가 **UTF-8**로 지정, 속성 테이블은 영어로 저장되어 깨짐 없음.
- 기하 유형: POLYGON(MultiPolygon). 전국 범위 경도 -8.65°—1.76°, 위도 49.87°N—60.85°N(북쪽 셰틀랜드 제도까지).

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 바로 불러옵니다. L4는 용량이 커(9,111개 요소) 먼저 공간 인덱스를 만드는 것이 좋습니다. 영국 주제도는 보통 L2 또는 L3만으로 충분하고, L4는 선거구 축척의 정밀 분석에 씁니다.
2. **Python 공간 분석**: `geopandas.read_file("gadm41_GBR_2.shp")`; `sjoin`으로 점 / 면 데이터를 붙이고, `dissolve(by="NAME_1")`로 구성국까지 집계합니다.
3. **WebGIS**: `ogr2ogr` / `tippecanoe`로 GeoJSON / MBTiles로 변환해 MapLibre / Leaflet에 연결합니다. L4는 먼저 기하를 단순화(`mapshaper -simplify`)한 뒤 온라인에 올리는 것이 좋습니다.

## 알려진 데이터 결함(실측 발견, 중요)

- **잉글랜드의 Level 1 메타데이터 누락**: `GBR.1_1` 레코드는 `NAME_1 / TYPE_1 / ISO_1` 등 필드 값이 모두 `NA`입니다(반면 L2 / L3 / L4 하위 요소의 `NAME_1`은 "England"로 정상 표시). **구성국으로 England를 필터링할 때는 `GID_1 = 'GBR.1_1'`을 쓰고 `NAME_1`을 쓰지 마세요.**
- L1에 거의 모든 필드가 `NA`인 빈 껍데기 레코드 1개(`GID_1 = 'NA'`)가 있고, L2 일부 요소의 `GID_1`이 `NA`에 걸려 있지만 `NAME_1`은 실제로 England / Scotland입니다. 엄격한 단계별 집계 전에 먼저 GID로 정리하는 것이 좋습니다.
- 약 5개 L2와 12개 L3 요소의 유형 필드가 `NA`이므로 유형 통계 시 별도로 「미표기」로 분류해야 합니다.

## 사용 시 유의사항

- GADM 데이터는 자체 라이선스를 따릅니다: **학술 연구와 기타 비상업 용도는 무료**이며, 상업 제품에 포함하거나 대외 재배포할 때는 GADM 공식 홈페이지 라이선스 조건을 확인하고 직접 판단하세요.
- 이 데이터는 해외 프로젝트가 정리한 것으로, **경계 표기 방식은 중국 정부의 입장을 대표하지 않습니다**. 중국 영역과 관련된 공식 지도 제작은 천연자원부 표준 지도 서비스의 공식 데이터를 사용하세요. 데이터에 심사번호가 없으므로 공개 사용 시 《지도 관리 조례》를 준수하세요.

## 적용 분야

영국 지역 지리와 도시 지리 교육, 선거구 축척 사회경제 분석, 행정 단위 변천 연구, 원격탐사 영상의 행정구역 잘라내기, 영국·캐나다·호주·뉴질랜드 등 영연방 국가 데이터와의 국가 간 행정 체계 정렬.

## 온라인 인터랙티브 지도

이 데이터셋은 인터랙티브 온라인 지도로도 만들어져 있으며, 단계별 색상, 지점별 조회와 모바일 탐색을 지원합니다.

- [영국 행정구역 인터랙티브 지도](/maps/uk-regions)
