---
slug: samerica-river-lake-30m-shp
title: 남아메리카 30m 하천·호수 기초 벡터 데이터 SHP(139.4만 수체 폴리곤, WGS84)
summary: 전 세계 30m 하천·호수 기초 벡터 데이터의 남아메리카 부분입니다. 단일 Shapefile에 139.4만 개 수체 면 요소를 담고 있으며 GCS_WGS_1984 경위도 좌표계, 속성 GRIDCODE=60이 수체를 표시합니다. 아마존과 라플라타 수계, 안데스 고산 호수와 파타고니아 빙하 호수를 아우르며 압축 파일은 188 MB로 남아메리카 규모의 수체 지도 제작과 수역 통계에 적합합니다.
date: 2026-10-10
category: Geographic Data
group: Geographic Data
region: International
dataFormat: SHP
tags: 남아메리카, 하천·호수, 수체, 30m, SHP, 벡터 데이터, WGS84, 수문, 아마존, 지리 데이터
access: gated
trigger: 南美洲河湖30m
keywordAliases: 南美洲河湖矢量, 南美水体SHP, 南美30m水体
code: NSH-GIS-038
download: https://pan.baidu.com/s/1kJhdBp9vpq0Dj8VQp-5P0A?pwd=piu3
downloadType: baidu
panCode: piu3
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-geo-data-cover.jpg
format: SHP (ZIP archive)
size: 188 MB
---

> 이 데이터 패키지는 전 세계 30m 해상도 하천·호수 기초 벡터 데이터의 **남아메리카 부분**입니다. 압축 파일 안에는 레이어가 하나뿐이며(파일 이름은 남아메리카를 뜻하는 중국어 이름 뒤에 `_intersect result.shp`가 붙은 형태), **1,394,070개 수체 면 요소**를 담고 있습니다. 기하 유형은 Polygon, 좌표계는 **GCS_WGS_1984(EPSG:4326 경위도)**, 파일 헤더에 기록된 범위는 **경도 -81.32°— -34.80°, 위도 55.91°S—14.86°N**입니다. 속성 표의 `GRIDCODE`는 항상 **60**(30m 전 세계 지표피복 분류의 수체 유형 코드)입니다. 압축 파일은 약 **188 MB**, 압축을 풀면 약 **345 MB**입니다. 이 페이지의 수치는 모두 Python으로 압축 파일 안 파일 헤더와 속성 표를 직접 읽어 실측한 것입니다.

## 데이터 내용

단일 Shapefile이며 패키지 안에 8개 파일(`.shp / .shx / .dbf / .prj / .cpg / .sbn / .sbx / .xml`)이 있습니다:

- **요소 수**: 1,394,070개 면 요소.
- **속성 필드(2개)**: `ID`, `GRIDCODE`(=60).
- **용량 구성**: `.shp` 294.7 MB, `.dbf` 27.9 MB, `.sbn` 11.2 MB, `.shx` 10.6 MB.

요소는 주로 아마존강과 라플라타강 두 대수계의 하천망, 브라질과 아르헨티나의 호수·저수지, 그리고 안데스산맥과 파타고니아의 고산 호수·빙하 호수에서 나옵니다.



<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-10-nanmei.jpg" alt="nanmei" style="zoom:67%;" />

## 데이터 출처와 처리 방식

30m 해상도 래스터 수체 레이어를 ArcGIS 「래스터를 폴리곤으로」로 5°×5° 분할 일괄 변환한 뒤, 「교차(Intersect)」로 대륙 범위에 맞춰 잘라내어(레이어 이름의 `intersect result`가 이 단계의 결과) 합친 것입니다. 2010년 기준연도의 전 세계 지표피복 수체 레이어에 해당합니다. 이 때문에 생기는 특성은 다음과 같습니다:

1. **수체가 조각난 면의 집합**: 하천이 여러 작은 사각형으로 잘려 있으며 dissolve와 중심선 추출을 하지 않았으므로 「요소 수」는 「하천 수」와 같지 않습니다.
2. **면 크기가 양극화**: 가장 작은 것은 30m 래스터 셀 하나이고, 가장 큰 것은 대형 호수·저수지와 넓은 하천 면 전체입니다.

## 좌표계와 형식

- 좌표계: **GCS_WGS_1984(EPSG:4326)**, `.prj` 포함.
- 텍스트 인코딩: **UTF-8**(`.cpg` 포함).
- 기하 유형: Polygon(shapeType=5), 좌표 단위는 도. 속성 표에는 `Shape_Length` / `Shape_Area`가 **없으므로** 기하를 직접 계산해야 합니다.

## 사용 방법

1. **QGIS / ArcGIS**: 압축을 푼 뒤 바로 불러옵니다. 139만 개 면은 데스크톱에서 정상적으로 렌더링되지만, 심볼화는 단일 채우기 색을 쓰기를 권장합니다. 등급별 렌더링은 속도를 떨어뜨릴 수 있습니다.
2. **Python 공간 분석**: `geopandas.read_file()` → `dissolve()`로 인접 조각을 합침 → 등면적 좌표계(남아메리카는 EPSG:5880, 전 세계는 EPSG:6933)로 투영해 수역 면적을 계산하고, 행정 경계와 결합해 나라별 통계를 냅니다.
3. **WebGIS**: 중간 정도 용량으로, 단순화한 뒤 GeoPackage나 MBTiles로 변환하면 MapLibre / Leaflet에 바로 연결할 수 있습니다.

## 알려진 데이터 결함(실측 발견, 중요)

- **파일 헤더 경도 상한 -34.80°**: 페르난두 지 노로냐 제도(-32.4°)처럼 더 동쪽에 있는 브라질 앞바다 섬들은 이 패키지에 없습니다. 브라질 전역 통계를 낼 때 유의하세요.
- **레이어 이름에 공백이 있음**(`…_intersect result`): ogr2ogr, tippecanoe 등 명령줄 도구는 공백이 있는 경로에 민감하므로 압축을 푼 뒤 먼저 `samerica_water.shp`처럼 이름을 바꾼 뒤 처리하기를 권장합니다.
- **속성에 의미 정보 없음**: `ID`와 `GRIDCODE`뿐이며 수체 이름, 하천 등급 같은 필드는 없습니다.
- **30m 정밀도 한계**: 작은 시내, 계절성 범람원, 1픽셀보다 작은 수면은 누락될 수 있습니다.

## 사용 안내

- 데이터에는 수체 윤곽만 있고 **행정 경계와 국경 표기는 전혀 없습니다**; 국경을 표현할 때는 공식 표준지도를 기준으로 해야 합니다.
- 학습, 연구, 교육 참고용으로만 제공합니다. 상업적 용도는 원본 지표피복 데이터 제공자에게 사용 허락을 직접 확인하세요.

## 활용 분야

아마존과 라플라타 유역 하천망 제작, 남아메리카 나라별 수역 면적 통계, 안데스 고산 호수와 파타고니아 빙하 호수 추출, 습지와 지표수 변화의 기준 자료, 수문 모델용 육지-물 마스크, 원격탐사 수체 추출 결과 검증 참조.

## 같은 시리즈 데이터

이 페이지는 단일 대륙 패키지입니다. **전 세계 완전판**(7대 권역 통합, 2,276.5만 면, 2.82 GB)이 필요하면 아래를 다운로드하세요:

- [전 세계 30m 하천·호수 기초 벡터 데이터 SHP(7대 권역 합본)](/downloads/global-river-lake-30m-shp)

다른 대륙 패키지:

- [아시아·유럽 30m 하천·호수 기초 벡터 데이터 SHP](/downloads/eurasia-river-lake-30m-shp)(1,204.7만 면, 1.39 GB)
- [북아메리카 30m 하천·호수 기초 벡터 데이터 SHP](/downloads/namerica-river-lake-30m-shp)(679.2만 면, 988 MB)
- [아프리카 30m 하천·호수 기초 벡터 데이터 SHP](/downloads/africa-river-lake-30m-shp)(99.9만 면, 116 MB)
- [오세아니아 30m 하천·호수 기초 벡터 데이터 SHP](/downloads/oceania-river-lake-30m-shp)(90.3만 면, 80 MB)
- [동남아시아 30m 하천·호수 기초 벡터 데이터 SHP(하와이 제도 포함)](/downloads/seasia-river-lake-30m-shp)(55.4만 면, 53 MB)
- [그린란드 30m 하천·호수 기초 벡터 데이터 SHP](/downloads/greenland-river-lake-30m-shp)(7.7만 면, 12 MB)

**하천 이름과 등급이 있는** 중국 수계 레이어가 필요하면 [중국 1-5급 수계 SHP 데이터](/downloads/cn-zhuyao-shuixi-shp)를 보세요.
