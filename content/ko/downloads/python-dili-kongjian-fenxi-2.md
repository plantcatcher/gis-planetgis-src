---
slug: python-dili-kongjian-fenxi-2
title: Python 지리공간 분석 가이드(제2판)
summary: Joel Lawhead가 쓰고 덩스차오가 번역한, 인민우전출판사가 2017년에 출간한 지리공간 분석 실전 가이드입니다. 전 책은 Python 3를 기반으로 지리공간 데이터 형식, GIS 시스템 구축, 원격탐사 영상 처리, 고도 데이터(DEM) 분석과 고급 공간 모델링, 실시간 데이터 등을 다루며, 순수 Python 3로 구성된 드문 지리공간 도서로 Python으로 GIS·원격탐사·공간 모델링을 하는 개발자와 연구자에게 적합합니다.
date: 2026-08-31
category: GIS & Remote Sensing
tags: Python, 지리공간 분석, GIS, 원격탐사, 고도 데이터, DEM, GDAL, OGR, Shapely, GeoPandas, 인민우전출판사, Joel Lawhead
access: gated
trigger: python-dili-kongjian-fenxi-2
keywordAliases: Python地理空间分析, 地理空间分析指南, Python空间分析
code: NSH-GIS-007
download: https://downloads.planetgis.cn/book/python-dili-kongjian-fenxi-2.pdf
format: PDF
size: 10.4 MB
author: Joel Lawhead(미국) 지음; 덩스차오 번역
publisher: 인민우전출판사
pubYear: 2017
isbn: 9787115448217
cover: https://blogphoto.planetgis.cn/PicGo/2026-08-31-python-dili-kongjian-fenxi-2.jpg
---

> 참고: 문서 자체는 중국어로 작성되어 있으며, 이 페이지는 한국어 색인 및 요약입니다.

> 《Python 지리공간 분석 가이드(제2판)》의 원서는 *Learning Geospatial Analysis with Python, Second Edition*이며, **Joel Lawhead 지음, 덩스차오 번역**으로 Packt Publishing의 라이선스를 받아 **인민우전출판사**가 **2017년 4월** 출간했습니다. **ISBN 978-7-115-44821-7**, 정가 79.00위안, 판형 24cm, 전 책 317쪽, CIP 데이터 (2017) 제039802호입니다.

이 책은 지리공간 분석을 배경으로 특정 분야에서 널리 쓰이는 실용 기술을 소개하며, Python 언어와 프레임워크의 강력한 기능을 최대한 활용해 지리공간 분석을 효율적으로 수행하는 데 중점을 둡니다. 의존성을 줄이기 위해 최대한 네이티브 Python 코드를 사용하며, 전부 Python 3로 작성된 소스 코드를 함께 제공하는, 시중에 드문 Python 3 전용 지리공간 도서입니다.

## 이 책의 두드러진 특징

- **순수 Python 3 구현**: 모든 예제가 Python 3 기반으로 Python 2의 역사적 부담을 피했으며, 현재 프로젝트에 바로 쓸 수 있습니다.
- **지리공간 전 분야 포괄**: 데이터 형식, GIS 구축, 원격탐사, 고도 데이터부터 고급 모델링과 실시간 데이터까지 완전한 지식 체계를 이룹니다.
- **실전 중시·의존성 최소화**: 예제에서 많은 서드파티 라이브러리를 사용하면서도 최대한 네이티브 코드로 시연해 이해와 2차 개발이 쉽습니다.
- **사례 중심**: NDVI 식생지수, 홍수 침수 모델, LIDAR에서 TIN 생성, 영상 분류 등 사례를 배우면서 바로 활용할 수 있습니다.

## 권장 독자

측량 디지털화와 지리공간 분석을 이해하고 싶은 독자, Python으로 공간 지리 분석·모델링과 GIS 분석을 하는 개발자 및 연구자에게 적합합니다. 일정한 Python 기초가 필요합니다.

## 전체 목차

1. **제1장 Python과 지리공간 분석** — 실생활에서의 지리공간 분석 활용, GIS와 원격탐사의 차이
2. **제2장 지리공간 데이터** — 주류·인기 데이터 형식, 데이터 준비의 난점
3. **제3장 지리공간 기술 개요** — 지리공간 소프트웨어 생태계와 핵심 소프트웨어 패키지 계층 구조
4. **제4장 Python의 지리공간 분석 도구** — Python으로 GIS 스크립팅, 접착 언어와 만능 프로그래밍
5. **제5장 Python과 지리정보시스템**
   - 5.6 경계 상자 조회
   - 5.7 공간 정보 시각화(점 밀도 계산 / 등치구역도)
   - 5.8 스프레드시트 사용
   - 5.9 GPS 데이터 사용
   - 5.10 지오코딩
6. **제6장 Python과 원격탐사**
   - 6.1 영상 밴드 변환
   - 6.2 히스토그램 생성 / 히스토그램 평활화
   - 6.3 영상 잘라내기
   - 6.4 영상 분류
   - 6.5 영상 특징 추출
   - 6.6 변화 탐지
7. **제7장 Python과 고도 데이터**
   - 7.1 ASCII 그리드 파일(그리드 읽기 / 쓰기)
   - 7.2 지형 음영 생성
   - 7.3 등고선 생성
   - 7.4 LIDAR 사용(그리드 생성 / PIL 시각화 / 불규칙 삼각망 TIN)
8. **제8장 Python과 지리공간 고급 모델링**
   - 8.1 정규화 식생지수(NDVI) 적용(프레임워크 / 불러오기 / Shapefile 래스터화 / 밴드 잘라내기 / NDVI 분류)
   - 8.2 홍수 침수 모델 생성
9. **제9장 실시간 데이터** — 인터넷의 분 단위 업데이트가 지리공간 분석 방식을 어떻게 바꾸는가
10. **제10장 종합 적용** — 지리공간 분석 기술의 종합 실전

---

**도서 부분 캡처:**

![Python](https://blogphoto.planetgis.cn/PicGo/2026-08-31-py-1.jpg)

![Python](https://blogphoto.planetgis.cn/PicGo/2026-08-31-py-2.jpg)

![Python](https://blogphoto.planetgis.cn/PicGo/2026-08-31-py-3.jpg)

![Python](https://blogphoto.planetgis.cn/PicGo/2026-08-31-py-4.jpg)
