---
slug: world-ports-shp
title: 세계 항구 분포 데이터 SHP(WGS84, Point, 1,081개 해항, 공식 웹사이트와 중요도 등급 포함)
summary: 전 세계 주요 해항 점 데이터셋으로 총 1,081개 항구 점이며, 필드 구성(name / website / scalerank / natlscale / featurecla)이 Natural Earth 10m 해항 점 레이어와 일치합니다. 좌표계는 WGS84 경위도로 통일되었고 속성에는 항구명, 항만 당국 공식 웹사이트, 제도 등급과 국가급 중요도 점수가 들어 있어 글로벌 해운 네트워크, 항구 체계와 해운 접근성 분석에 적합합니다. 패키지가 작아(0.06 MB) 세계 무역, 항로와 항구 주제도 제작의 가벼운 바탕 레이어로 쓸 수 있습니다.
date: 2026-10-07
category: Geographic Data
group: Geographic Data
region: Global
dataFormat: SHP
tags: 세계 항구, 항구 분포, 항구 데이터, Natural Earth, Shapefile, WGS84, 벡터 데이터, 해운, 교통 지리, 지리 데이터
access: gated
trigger: 世界港口分布数据
keywordAliases: 全球港口数据, 港口分布数据, 世界港口SHP, 海港shp
code: NSH-GIS-018
download: https://downloads.planetgis.cn/GIS/world-ports-shp.zip
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-world-ports-shp-cover.jpg
format: SHP(ZIP 압축 파일)
size: 0.06 MB
source: Natural Earth 공개 해항 점 레이어(ne_10m_ports) 정리, .qix 공간 인덱스 추가
---

> 이 데이터셋은 **전 세계 주요 해항 점 데이터**로 Shapefile(.shp) 형식이며, 총 **1,081개 Point(점) 요소**입니다. 좌표계는 **GCS_WGS_1984(WGS84, EPSG:4326 경위도)**로 통일되어 있고 `.prj`가 패키지에 포함됩니다. 필드 구조는 `scalerank` / `featurecla` / `name` / `website` / `natlscale`로 Natural Earth 10m 해항 점 레이어(ne_10m_ports)와 완전히 일치합니다(`featurecla` 값은 모두 `Port`, `scalerank`와 `natlscale`은 엄격한 일대일 대응). 따라서 이 패키지는 해당 공개 데이터셋에서 정리한 것으로 판단할 수 있습니다. 패키지에는 **`.qix` 공간 인덱스**가 추가로 생성되어 있어 QGIS에서 이동·확대와 조회 응답 속도가 원본 다운로드 상태보다 눈에 띄게 빠릅니다.

![gangkou_1](https://blogphoto.planetgis.cn/PicGo/2026-10-07-gangkou_1.jpg)

![gangkou_2](https://blogphoto.planetgis.cn/PicGo/2026-10-07-gangkou_2.jpg)

## 데이터 내용과 필드

데이터 패키지는 **단일 Point 레이어**로 총 **1,081개 항구 점**이며, 위도 -54.81°(남미 최남단)부터 78.23°(북극권 부근 스발바르 제도), 경도 -171.76°부터 179.31°로 진정한 전 세계를 포괄합니다. 필드는 5개뿐으로 짧고 알차며 모두 non-NULL(name에 빈 값 없음)입니다:

- **`name`(문자, 50자)**: 항구 이름. 1,081개 레코드의 중복을 제거하면 **1,042개 고유 이름**입니다. 국가를 넘나드는 동명 사례가 있어 Piraeus(피레아스), Wilmington, Portsmouth, Portland이 각각 3번씩 나타납니다(각각 그리스/미국·자메이카, 미국의 다른 주, 영국/미국, 미국/영국 등). "이름으로 연결"할 때는 반드시 국가도 함께 확인해야 합니다.
- **`website`(문자, 254자)**: 항만 당국 또는 운영 회사 공식 웹사이트. **699개 레코드에 값이 있습니다**(약 64.7%). 578개 고유 도메인을 포괄하며, 항구 공식 정보를 대량 확인하고 데이터를 보충 수집하는 입구 필드입니다. 이 필드가 **http:// 접두어를 포함하지 않으며**(예: `www.consejoportuario.com.ar`), 사용할 때 프로토콜을 직접 붙여야 합니다.
- **`scalerank`(정수)**: 제도 축척 등급. 값은 **3—8**이며 값이 작을수록 항구가 더 중요하고 소축척(예: 세계 지도)에서 우선 보존하기에 적합합니다. **등급별 제도 시 첫 번째 선택 필드입니다.**
- **`natlscale`(부동소수점)**: 국가급 중요도 점수. 값은 **75 / 50 / 30 / 20 / 10 / 5**이며 `scalerank`와 엄격히 일대일 대응합니다(3↔75, 4↔50, 5↔30, 6↔20, 7↔10, 8↔5). 기호 크기의 수치 필드로 바로 쓰기 좋습니다.
- **`featurecla`(문자)**: 요소 유형. 모두 `Port`.

**등급 분포(scalerank → 항구 수)**: 3(세계급 허브) **67개**, 4 **76개**, 5 **150개**, 6 **229개**, 7 **297개**, 8(지역 소형 항구) **262개**. 즉 국가 / 세계 축척에서 표현하기 적합한 핵심 항구는 약 300개(rank ≤ 5)이고 나머지는 지역급 보충입니다.

<img src="https://blogphoto.planetgis.cn/PicGo/2026-10-07-gangkou_0.jpg" alt="gangkou_0" style="zoom: 67%;" />

## 좌표계와 형식

좌표계는 **WGS84 지리 좌표계(EPSG:4326, 경위도)**이며 `.prj`와 `.cpg`가 모두 패키지에 포함(후자는 UTF-8 선언)되어 로딩 후 톈디투, 가오더, OSM, Esri 영상 등 Web 바탕 지도와 자연스럽게 정렬되며 투영 변환이 필요 없습니다.

- **압축 후 패키지 0.06 MB**, 압축 해제 후 약 **0.51 MB**(6개 파일: `.shp / .shx / .dbf / .prj / .qix / .CPG`). 본 사이트에서 현재 부피가 가장 작은 벡터 데이터셋 중 하나로, "중첩 레이어"로 반복 사용하기에 매우 적합합니다.
- `.qix`(MapServer / GDAL 생성 quadtree 공간 인덱스)가 내장되어 있어 QGIS에서 탐색과 조회 경험이 눈에 띄게 매끄럽습니다.

## 사용 방법

1. **등급별 기호 제도(가장 추천)**: QGIS에서 `natlscale`을 「필드별 기호 크기 제어」(Size Assistant / Data-defined Override)로, `scalerank`를 분류 색상으로 쓰면 곧바로 "세계 항구 중요도" 등급도가 만들어집니다. 글로벌 해운 체계의 계층을 표현하는 가장 직관적인 방법입니다.
2. **국가별 통계(공간 연결 필요)**: 이 레이어에는 **국가 필드가 없습니다**. "국가별 항구 수" 순위가 필요하면 먼저 QGIS의 「위치로 속성 연결(Join attributes by location)」 또는 Python의 `geopandas.sjoin()`으로 국가 행정구역 폴리곤 레이어와 공간 연결해야 합니다(Natural Earth의 Admin-0 국경 폴리곤 레이어 추천, WGS84로 동일해 바로 중첩 가능).
3. **Python 분석과 탐색**: `geopandas.read_file()`로 읽은 뒤 한 줄로 등급 비중을 얻을 수 있습니다: `df.groupby('scalerank').size()`; 또는 `website`가 없는 382개 항구를 걸러 보충할 수 있습니다.
4. **WebGIS 주제도**: GeoJSON으로 변환하면 약 200 KB에 불과해 MapLibre / Leaflet에 바로 인라인해 글로벌 항구 핫스팟 지도를 만들 수 있습니다. `scalerank`로 6단계 circle-radius를 주고, 소축척에서는 rank ≤ 5의 293개 핵심 항구만 표시하다가 확대하면서 단계별로 드러내면 세계 지도에서 점이 뭉개지는 것을 피할 수 있습니다.

## 사용 시 유의사항

- 데이터는 **Natural Earth** 공개 데이터셋(퍼블릭 도메인, Public Domain)에서 정리했으며 자유롭게 사용·수정·재배포할 수 있고 인증이 필요 없습니다. 출처를 Natural Earth로 밝히는 것을 권장합니다.
- **중요:** 이 레이어에는 **어떤 국경과 행정 경계도 포함되지 않으며**, 항구 점의 국가 귀속은 직접 공간 연결로 판정해야 합니다. 데이터에 포함된 중국 대만 지역 항구(예: Keelung 지룽, Kaohsiung 가오슝, Taipei 타이베이 등)는 지도 제작과 통계에서 일률적으로 **중국 대만 지역**으로 처리하며, 중국 본토 항구(Shanghai 상하이, Ningbo 닝보, Qingdao 칭다오, Tianjin 톈진 등)와 함께 중국에 속합니다. 어떤 장면에서도 이를 독립 국가로 표현해서는 안 됩니다.
- 지도에 국경, 해안선 또는 남중국해 10단선을 표현해야 한다면 반드시 천연자원부가 발표한 표준 지도를 기준으로 해야 하며, 국경과 10단선을 삭제·수정·이동·왜곡하는 것은 **엄금**합니다.
- 항구 좌표는 항구 참조점이며 선석의 정확한 위치가 아니고 수심이나 부두 등급 데이터도 아니므로 항로 설계, 접안 작업 등 공학 용도로 쓸 수 없습니다. 이름은 50자 제한이 있고 국가를 넘나드는 동명이 있으므로, 정식 성과는 항만 당국 공식 웹사이트(`website` 필드)나 UN/LOCODE를 기준으로 확인하세요.

## 적용 분야

글로벌 해운 네트워크 주선 정리, 세계급 허브항과 지역항의 계층 체계 분석, 해운 접근성과 항구 밀도 제도, 무역 지리와 항구 경제 교육 시연, WebGIS 세계 항구 주제 바탕 지도, 기타 업무 데이터(항로, 화물량, 선박 궤적)의 공간 참조 레이어.

## 온라인 인터랙티브 지도

이 데이터셋은 인터랙티브 온라인 지도로도 만들어져 있으며, 등급 필터, 지점별 조회와 모바일 탐색을 지원합니다.

- [세계 항구 분포 인터랙티브 지도](/maps/world-ports)
