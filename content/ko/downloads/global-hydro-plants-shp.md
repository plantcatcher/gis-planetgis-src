---
slug: global-hydro-plants-shp
title: 글로벌 수력발전소 분포 데이터 SHP(GloHydroRes v1, WGS84, Point, 7,778기, 원본 CSV 포함)
summary: 글로벌 수력발전소(Hydropower) 종합 대장 데이터셋 GloHydroRes v1으로, 이 패키지는 같은 이름의 Shapefile 포인트 레이어와 원본 CSV 대장을 함께 제공합니다. 총 7,778기의 수력발전소를 담고 128개 국가/지역을 포괄하며, WGS84 경위도 좌표계를 사용합니다. 29개 필드에는 설치용량, 가동연도, 개발형식(저수식/유하식/양수발전/수로식), 댐 이름과 높이, 저수지 이름·면적·저수용량, 낙차, 소속 하천 및 개별 데이터 출처가 포함되어 있어 글로벌 수력 분포, 댐–저수지 결합, 발전소 형식 구성 분석에 적합합니다.
date: 2026-10-07
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 글로벌 수력발전소, 수력발전소 분포, GloHydroRes, 수력 설치용량, Shapefile, WGS84, 벡터 데이터, 수력자원, 에너지 지리, 지리 데이터
access: gated
trigger: 全球水电站分布数据
keywordAliases: 全球水电数据, 水电站分布数据, 全球水电站SHP, GloHydroRes
code: NSH-GIS-019
download: https://downloads.planetgis.cn/GIS/global-hydro-plants-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-global-hydro-plants-shp-cover.jpg
format: SHP(ZIP 압축 파일)
size: 1.67 MB
source: GloHydroRes v1(WRI / JRC / EHA / RePP가 통합한 글로벌 수력발전소 대장)
---

> 이 데이터셋은 글로벌 수력발전소 종합 대장 **GloHydroRes v1(Global Hydropower Reservoir / Plants dataset, version 1)**입니다. 패키지에는 **같은 이름의 Shapefile 포인트 레이어(7,778기) + 원본 CSV 대장(`GloHydroRes_vs1.csv`, 2.1 MB) + ArcGIS 메타데이터 `.shp.xml`**가 들어 있습니다. 좌표계는 일괄 **GCS_WGS_1984(WGS84, EPSG:4326 경위도)**이며 `.prj` 파일이 함께 제공되고 `.sbn / .sbx` 공간 인덱스도 포함됩니다. 데이터는 **WRI(세계자원연구소), JRC(유럽연합위원회 공동연구센터), EHA, RePP** 등 여러 공개 자료를 통합해 만들었으며, 각 레코드의 원래 출처는 `plant_sour` 필드에 표시되어 있습니다(WRI 3,983기, JRC 2,263기, EHA 1,223기, RePP 242기, 나머지는 개별 국가의 공식 명부 링크). **29개 속성 필드**가 설치용량, 연도, 형식, 댐, 저수지, 낙차, 소속 하천과 출처 링크를 포괄하므로, 글로벌 수력 주제 분석에 활용할 수 있는 오픈 데이터 가운데 정보 밀도가 가장 높은 버전입니다.

> 팁: 이 사이트의 '글로벌 수력발전소' 인터랙티브 지도도 이 패키지와 같은 데이터를 사용합니다(둘 다 `GloHydroRes_vs1.csv`에서 파생). 그 지도에서 특정 지점을 검증했다면, 이 패키지로 로컬에서 다시 계산해도 같은 결과가 나올 것입니다.

![shuidian_1](https://blogphoto.planetgis.cn/PicGo/2026-10-07-shuidian_1.jpg)

![shuidian_2](https://blogphoto.planetgis.cn/PicGo/2026-10-07-shuidian_2.jpg)



## 데이터 내용

- **피처와 기하**: 단일 Point 레이어에 **7,778기의 수력발전소**가 들어 있습니다. 그중 **4개는 Null Shape 빈 기하**(기하 없음)로 원본 데이터 자체의 결함 레코드이며, 불러오면 속성 테이블에 빈 값 / Geometry 없음으로 나타나므로 통계 전에 제거하는 것이 좋습니다.
- **128개 국가/지역을 포괄합니다.** 발전소 수 기준 상위: 미국 1,223기, 중국 938기, 노르웨이 709기, 브라질 569기, 캐나다 519기, 프랑스 346기, 이탈리아 283기, 스위스 249기, 인도 239기, 스웨덴 177기. **총 설치용량** 기준으로 정렬하면 구도가 완전히 달라집니다: 중국 **254.8 GW**, 브라질 105.8 GW, 미국 101.8 GW, 캐나다 80.7 GW, 러시아 48.8 GW, 인도 46.1 GW, 노르웨이 32.2 GW, 일본 28.7 GW, 프랑스 21.6 GW, 이탈리아 19.0 GW.
- **총 설치용량 1,101,414 MW(약 1,101 GW)**이며, 7,778개 레코드 전체의 `capacity_m`에 유효한 값이 있어 결측이 없습니다.
- **개발형식(`plant_type`)**: 유하식 `ROR` 3,236기, 저수식(저수지식) `STO` 2,662기, **미표기** 1,251기, 양수발전 `PS` 332기, 수로식 `Canal` 297기. 미표기 1,251기는 약 16%를 차지하므로 형식 구성 분석에서는 별도 기준으로 처리해야 합니다.
- **가동연도**: 실제 범위 **1830—2024**(거의 두 세기), 그러나 **663개 레코드는 연도가 없습니다**. 시대별 구간: 1900년 이전 약 32기, 1900—1959년 약 2,029기, 1960—1999년 약 2,693기, 2000년 이후 약 2,361기 — 데이터 자체가 수력 개발사의 리듬을 뚜렷하게 보여줍니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-07-2026-10-07-shuidian_0.jpeg" alt="shuidian_0" style="zoom:67%;" />

## 필드 설명(29개)

Shapefile 원시 필드명은 영문 약어이며, 주요 필드의 뜻은 다음과 같습니다.

- **식별과 위치**: `ID`(GHR 접두사 일련번호, 예: GHR00001은 GloHydroRes 제1호), `name`(발전소 이름), `country`, `plant_lat` / `plant_lon`(발전기 경위도), `man_dam_la` / `man_dam_lo`(수동 보정한 댐 위치 좌표, 0은 미보정)
- **규모와 시점**: `capacity_m`(설치용량, MW), `year`(가동연도), `plant_type`(형식 코드), `plant_ty_1`(형식 판정 출처), `plant_sour` / `plant_so_1`(데이터 출처와 그 내부 ID)
- **댐**: `dam_name`, `dam_height`(댐 높이, m; 최댓값 **305 m**), `dam_heig_1`(댐 높이 출처)
- **저수지**: `res_name`, `res_avg_de`(평균 수심, m), `res_area_k`(저수지 면적, km²), `res_vol_km`(저수용량, km³), `res_attr_s` / `res_attr_i`(저수지 속성 출처와 GranD 저수지 ID), `res_dam_so` / `res_dam__1`(댐–저수지 연결 출처와 GranD ID, 4,557개 비영), `hydrolakes`(HydroLAKES 폴리곤 ID, 3,394개 비영)
- **수문**: `river`(소속 하천, 6,371개에 값 있음), `head_m`(낙차, m; 최댓값 **2,000 m**), `head_sourc`(낙차 출처)
- **품질 관리**: `final_comm`(574개 비어 있지 않음, JRC 주석, "Not sure if dam location is correct", "Location is wrong in WRI" 등의 검증 메모 포함)

**몇 가지 활용 가치가 높은 교차 필드**: `res_area_k`의 합계는 약 **551,011 km²**이며, `res_vol_km`와 함께 저수용량–면적 관계 분석에 쓸 수 있습니다. `hydrolakes`와 `res_dam__1`은 HydroLAKES, GranD 두 공개 데이터베이스와 외래키로 바로 연결되어 수력 속성을 저수지 폴리곤에 JOIN할 수 있습니다. `final_comm`이 비어 있지 않은 레코드는 정식 결과물에서 우선 재검증하는 것이 좋습니다.

## 좌표계와 형식

일괄 **WGS84 지리 좌표계(EPSG:4326 경위도)**이며 `.prj` 파일이 함께 제공되어, 티엔디투, Esri World Imagery, OSM 등의 웹 배경지도와 자연스럽게 정렬됩니다.

- 압축 후 패키지 **1.67 MB**, 압축 해제 후 **32.35 MB**(8개 파일)이며, 용량 대부분은 `.dbf`(30 MB)에서 나옵니다.
- ⚠️ **인코딩 주의**: 패키지 안에 **`.cpg` 파일이 없습니다**. 실측 결과 해당 DBF는 **GBK(CP936) 인코딩**이며, QGIS 기본값인 UTF-8로 열면 유럽(포르투갈어, 독일어, 프랑스어) 발전소 이름의 악센트 문자가 깨지거나 그대로 물음표가 됩니다. **올바른 방법**: QGIS '벡터 레이어 추가' → 인코딩에서 **GBK / CP936**을 선택하거나 `gpd.read_file(path, encoding='gbk')`로 읽으세요. 또한 일부 이름은 원본 데이터 정제 단계에서 이미 `?`로 치환되어 있습니다(예: `Apol?nio Sales`). 이는 원본 데이터 자체의 문자 손실이며 압축 파일 손상이 아닙니다.

## 사용 방법

1. **QGIS / ArcGIS**: 불러온 뒤 `plant_type`으로 분류 색상(4개 분류 + 미표기), `capacity_m`으로 등급별 버블을 표현합니다. Esri World Imagery를 겹치면 댐 위치 좌표를 눈으로 검증할 수 있습니다(이 데이터는 글로벌 규모용이므로 해외 지역에서 아마프/바이두 배경지도는 비어 있습니다). `country`로 먼저 필터링하는 것을 권장합니다. 7,778개 포인트는 세계 지도에서 밀도가 매우 높습니다.
2. **Python 공간 분석**: `geopandas.read_file(path, encoding='gbk')`로 읽은 뒤 `df.dropna(subset=['geometry'])`로 빈 기하 4개를 제거하고, `country` / `plant_type`별로 그룹 통계를 냅니다. HydroLAKES와 결합하면 '단위 저수용량당 설치용량', '댐 높이–설치용량 회귀' 등의 분석도 가능합니다.
3. **WebGIS 주제도**: CSV와 SHP 중 어느 쪽이든 가능합니다 — CSV는 pandas로 정제해 바로 GeoJSON을 만들기 편합니다. 계층 렌더링을 권장합니다: 전 지구 시야에서는 `capacity_m` ≥ 1,000 MW의 대형 발전소만 표시하고, 나머지는 `plant_type`별 집계 버블(cluster)로 표현하면 상호작용 성능이 가장 좋습니다.
4. **원본 csv와 교차 검증**: SHP 속성 테이블의 행 수는 `GloHydroRes_vs1.csv`와 같습니다. 긴 텍스트(예: 매우 긴 출처 URL)가 필요할 때는 CSV를 기준으로 하세요 — Shapefile은 문자열 필드에 254바이트 상한이 있어 일부 긴 링크가 잘릴 수 있습니다.

## 사용 시 유의사항

- 데이터셋은 WRI / JRC / EHA / RePP 등 공개 자료를 통합한 것입니다(JRC Open Data는 보통 CC BY 4.0 계열 라이선스). **인용 시 GloHydroRes v1과 각 레코드의 원래 출처(`plant_sour` 필드)를 함께 표기하세요**.
- 규정 준수 처리: 원본 `country` 필드에는 별도의 **`Taiwan`** 값(총 7기)이 있습니다. 이는 주권국가 표기가 아니며, 이 사이트는 이를 **중국에 합산**합니다(중국 938기 + 대만 7기). 지도 제작과 통계 기준 모두 '중국 대만 지역'으로 처리하며, 어떠한 경우에도 독립 국가로 표현해서는 안 됩니다.
- 이 레이어에는 **어떤 국경선이나 행정 경계도 포함되지 않습니다**. 국경, 해안선 또는 남중국해 10단선을 표시해야 할 경우 반드시 천연자원부가 발표한 표준 지도를 기준으로 하며, 국경과 10단선을 **삭제·변경·이동·왜곡하는 것을 엄금**합니다.
- 설치용량과 가동연도는 다중 출처 통합에 따른 정의 차이가 있고, `final_comm`에 위치가 의심되는 레코드가 표시되어 있습니다. 공학적 목적이나 발표용으로 쓸 때는 각국 에너지 주관 부서 / 발전소 소유주의 최신 공식 자료로 재검증하세요.
- 데이터는 학습, 연구 및 교육용 지도 제작 참고용으로만 제공됩니다.

## 적용 시나리오

글로벌 수력자원 분포와 개발 강도 지도 제작, 수력 설치용량과 형식 구성(저수식 / 유하식 / 양수발전) 비교, 댐–저수지–하천 결합 분석, 저수지 침수 면적과 저수용량 통계, 수력 개발사(1830—2024년) 시계열 시각화, 에너지 지리 및 세계 지리 수업 시연, 그리고 이 사이트의 '글로벌 수력발전소' 인터랙티브 지도와 함께 쓰는 로컬 심화 분석.

## 온라인 인터랙티브 지도

이 데이터셋은 등급 필터, 지점별 조회, 모바일 열람을 지원하는 인터랙티브 온라인 지도로도 제공됩니다.

- [글로벌 수력발전소 분포 인터랙티브 지도](/maps/world-hydro)
