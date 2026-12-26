---
slug: webgis-gong-cheng-xiang-mu-kai-fa-shi-jian
title: WebGIS 엔지니어링 프로젝트 개발 실전
summary: 장구이쥔, 천밍 편저 《WebGIS 엔지니어링 프로젝트 개발 실전》은 ArcGIS와 OpenGIS 기반 WebGIS 개발 원리와 프로젝트 실전을 전면적이고 체계적으로 논술하며 「칭화 개발자 서고」에 속합니다. 전 책은 8장 3편으로 구성됩니다. Web 기초 지식편(Web 응용, 프런트엔드, JavaWeb 서버), WebGIS 개발 기술편(WebGIS 원리와 구현 기술, ArcGIS for Server 웹 지도 응용 개발, OpenGIS와 GeoServer/OpenLayers), WebGIS 프로젝트 실전편(도시 지하 전력 관선 GIS 시스템, 교통 WebGIS 정보 시스템)이며, 전력과 교통 두 실제 프로젝트의 전체 소스 코드를 수록한 WebGIS 개발자를 위한 고급 실전 교재입니다.
date: 2026-08-31
category: GIS & Remote Sensing
tags: WebGIS, ArcGIS Server, OpenGIS, GeoServer, OpenLayers, JavaWeb, 전력 GIS, 교통 GIS, 프로젝트 개발, 칭화대학출판사, 장구이쥔, 천밍
access: gated
trigger: webgis-gong-cheng-xiang-mu-kai-fa-shi-jian
keywordAliases: WebGIS开发, WebGIS工程, WebGIS实战
code: NSH-GIS-006
download: https://downloads.planetgis.cn/book/webgis-gong-cheng-xiang-mu-kai-fa-shi-jian.pdf
format: PDF
size: 21.1 MB
author: 장구이쥔, 천밍 편저
publisher: 칭화대학출판사
pubYear: 2016
isbn: 978-7-302-42740-7
cover: https://blogphoto.planetgis.cn/PicGo/2026-08-31-webgis-gong-cheng-xiang-mu-kai-fa-shi-jian.jpg
---

> 참고: 문서 자체는 중국어로 작성되어 있으며, 이 페이지는 한국어 색인 및 요약입니다.

> **《WebGIS 엔지니어링 프로젝트 개발 실전》**은 **장구이쥔, 천밍**이 편저했고 **칭화대학출판사**가 2016년 4월 출판했으며 「칭화 개발자 서고」에 속합니다. **ISBN 978-7-302-42740-7**, 중국판본도서관 CIP 데이터 (2016) 제020035호, **판형 185mm×240mm, 인쇄장 26, 자수 58만 자, 인쇄 부수 1—2500**, 2016년 4월 제1판 제1쇄, 정가 69.00위안, 책임 편집 성둥량; 천밍이 제4·5장, 리둥웨이가 제1—3장, 샤화둥이 제6—8장을 집필했고, 저우샤오겐이 전 책 내용을 점검했으며, 하오샤오후가 삽화를 그렸고 위리 교수가 원고를 심사했습니다.

---



이 책은 WebGIS 주류 플랫폼인 ArcGIS와 OpenGIS를 기반으로 WebGIS 개발 원리와 프로젝트 실전을 쉽게 풀어 설명합니다. 전 책은 8장이며 내용은 Web 기초 지식편(제1—3장), WebGIS 개발 기술편(제4—6장), WebGIS 프로젝트 실전편(제7—8장) 세 부분으로 나뉩니다. 책에는 저자가 최근 몇 년간 개발한 여러 실제 프로젝트 사례와 모든 예제 소스 코드가 수록되어 있으며, 독자는 칭화대학출판사 웹사이트의 이 책 페이지에서 내려받을 수 있습니다. "단계적 학습" 원칙에 맞춰 내용과 구조를 정교하게 설계·배치해 체계가 명확하고 논리가 분명하며, 이론 기초와 프로젝트 실전을 모두 아울러 독자의 이론 지식과 개발 능력이 계단식으로 향상·확장되도록 돕습니다.

## 이 책의 두드러진 특징

- **세 주류 플랫폼을 모두 아우름**: ArcGIS for Server, OpenGIS(GeoServer), 오픈소스 지도 클라이언트 OpenLayers를 동시에 다뤄 기술 선택이 한쪽으로 치우치지 않습니다.
- **삼편 점진 구조**: Web 기초 → WebGIS 기술 → 실제 프로젝트 실전으로 「효율적 개발」과 「점진적 학습」 원칙에 부합합니다.
- **두 실제 프로젝트 사례**: 도시 지하 전력 관선 GIS 시스템(제7장)과 교통 WebGIS 정보 시스템(제8장)으로, 모두 저자의 최근 실제 공학에서 나왔습니다.
- **전체 소스 코드 공개**: 책의 모든 예제 소스 코드를 칭화대학출판사 웹사이트에서 내려받을 수 있어 2차 개발과 개조가 편리합니다.

## 권장 독자

정부와 기업 관련 부문의 GIS 연구·개발 인력에게 적합하며, 고등교육 기관의 지리학, 지리정보시스템, 부동산, 환경과학, 자원 및 도시·농촌 계획 관리, 지역경제학 등 관련 전공 학생의 참고 학습에도 적합합니다. 또한 ArcGIS 플랫폼과 OpenGIS 플랫폼 사용자, 지리정보시스템 애호가, WebGIS 소프트웨어 개발에 종사하려는 개발자에게도 알맞습니다.

## 전체 목차

### Web 기초 지식편

1. **제1장 Web 응용 개발 소개**
   - 1.1 Web 응용
   - 1.2 Web 프런트엔드 개발 소개
   - 1.3 Web 백엔드 개발 소개
2. **제2장 Web 프런트엔드 개발 기초**
   - 2.1 머리말
   - 2.2 웹페이지 레이아웃 기초
   - 2.3 JavaScript 언어 기초
3. **제3장 JavaWeb 서버 사이드 개발 기초**
   - 3.1 개발 플랫폼 구축
   - 3.2 MVC 패턴과 객체 지속성
   - 3.3 Struts2 프레임워크 사용
   - 3.4 Hibernate 프레임워크 사용
   - 3.5 Spring 프레임워크 사용

### WebGIS 개발 기술편

4. **제4장 WebGIS**
   - 4.1 WebGIS 소개
   - 4.2 WebGIS 구현 기술
5. **제5장 ArcGIS for Server 웹 지도 응용 개발**
   - 5.1 ArcGIS for Server 소개
   - 5.2 지도 제작
   - 5.3 지도 서비스 발행
   - 5.4 서비스 사용
6. **제6장 OpenGIS**
   - 6.1 OpenGIS 개요
   - 6.2 OpenGIS 기술 구현
   - 6.3 지도 서버 GeoServer
   - 6.4 지도 클라이언트 OpenLayers

### WebGIS 프로젝트 실전편

7. **제7장 도시 지하 전력 관선 GIS 시스템**
   - 7.1 시스템 개요
   - 7.2 시스템 전체 설계
   - 7.3 데이터베이스 설계
   - 7.4 시스템 구현
   - 7.5 시스템 배포
8. **제8장 교통 WebGIS 정보 시스템**
   - 8.1 교통 WebGIS 시스템 개요
   - 8.2 시스템 전체 설계
   - 8.3 데이터베이스 설계
   - 8.4 시스템 구현
   - 8.5 시스템 배포
   - 8.6 개발 요약

**참고 문헌**

---

**도서 일부 캡처:**

![WebGIS](https://blogphoto.planetgis.cn/PicGo/2026-08-31-webgis-1.jpg)

![WebGIS](https://blogphoto.planetgis.cn/PicGo/2026-08-31-webgis-2.jpg)

![WebGIS](https://blogphoto.planetgis.cn/PicGo/2026-08-31-webgis-3.jpg)
