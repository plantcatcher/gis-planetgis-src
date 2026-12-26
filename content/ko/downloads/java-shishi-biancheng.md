---
slug: java-shishi-biancheng
title: "Java 실시간 프로그래밍(Real-Time Java Programming: With Java RTS)"
summary: 개발자와 아키텍트를 위한 Java RTS 권위 가이드로, 원서는 Eric J. Bruno와 Greg Bollella가 공저했습니다(Sun의 Java 표준 프로세스 전 의장이자 월가 실시간 시스템 최고 개발자). 기계공업출판사 2010년 1월 중국어 간체판(톈쓰위안 번역). 이 책은 세 부분으로 Java RTS의 개념, 고급 API와 사례 연구를 소개하며, 실시간 가비지 컬렉터 내부 메커니즘과 증권 거래 시스템 같은 전형적 응용을 논의합니다.
date: 2026-09-04
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-cover.jpg
category: Computing & Programming
tags: Java 실시간 프로그래밍, Java RTS, Eric Bruno, Greg Bollella, 기계공업출판사, Sun, 실시간 시스템, RTSJ, 실시간 가비지 컬렉션, 증권 거래 시스템
access: gated
trigger: java-shishi-biancheng
keywordAliases: Java实时编程, JavaRTS
code: NSH-C-002
download: https://downloads.planetgis.cn/book/java-shishi-biancheng.pdf
format: PDF
size: 33.8 MB
author: "[미] Eric J. Bruno, Greg Bollella 지음; 톈쓰위안 번역"
publisher: 기계공업출판사
pubYear: 2010
isbn: 9787111292821
---

> 참고: 문서 자체는 중국어로 작성되어 있으며, 이 페이지는 한국어 색인 및 요약입니다.

> 《Java 실시간 프로그래밍》(원서명 *Real-Time Java Programming: With Java RTS*)은 **〔미〕 Eric J. Bruno**와 **Greg Bollella**가 공저하고 **톈쓰위안**이 번역했으며, **기계공업출판사 2010년 1월 제1판 제1쇄**(ISBN **978-7-111-29282-1**, 186mm×240mm, **18인쇄장**, 정가 **49.00위안**)로 「**Sun 핵심 기술 총서**」에 수록되었습니다. 원서는 Pearson Education이 2009년에 출판했고 영문판 ISBN은 978-0-13-714298-9입니다. 공저자 Greg Bollella는 실시간 Java 표준(RTSJ)의 제안자 가운데 한 사람이며 Sun의 Java 표준 프로세스 전 의장을 지냈습니다.

이 책은 Java 프로그램 개발자, 실시간 소프트웨어 개발자, Java RTS로 프로그래밍하는 사람에게 적합하며 대학 교사와 학생의 참고서로도 쓸 수 있습니다. 개념부터 출발해 고성능 시스템과 고처리량 시스템을 비교하고, Java RTS의 API, 스레드/스케줄링/새 메모리 모델, 비동기 이벤트와 제어 전이, 실시간 가비지 컬렉터 내부 메커니즘, 증권 거래 시스템 같은 실제 사례 연구로 차츰 깊이 들어갑니다.

## 전체 목차

**제1부 실시간 컴퓨팅 개념**

- **제1장** 실시간 입문: 실시간 시스템의 전면적 정의, 고성능 시스템·고처리량 시스템과의 비교; 예측 가능성, 지터, 지연과 결정성; 실시간 스케줄링에 관한 고수준 논의.
- **제2장** 실시간과 Java SE: 실시간 환경에서 표준 Java를 쓰는 문제(가비지 컬렉터 실행, JIT 컴파일러 등); Java SE 6/7의 가비지 컬렉션 알고리즘.
- **제3장** Java 실시간 규격(RTSJ): Greg Bollella가 이끌어 제정한 실시간 공간에서의 Java 동작 규격으로, 최초의 Java 규격 요청(JSR)입니다.
- **제4장** Sun Java 실시간 시스템: Sun의 실시간 Java 구현 제품 Java RTS. 이 장은 독자가 Solaris 또는 Linux에서 동작하는 Java RTS 시스템을 구축하고 실행하도록 돕습니다.

**제2부 고급 Java RTS**

- **제5장** 스레드, 스케줄링과 새 메모리 모델: Java RTS API에 처음 깊이 들어가는 장으로, 스레드 모델과 RTSJ가 도입한 여러 메모리 모델을 중점 소개합니다.
- **제6장** 동기화: Java RTS에서 스레드가 어떻게 동기화되는지, JVM이 내부 동기화된 다중 스레드의 공유 자원 접근 지연을 줄이기 위해 어떤 개선을 했는지 탐구합니다.
- **제7장** 실시간 시계 API: Java RTS가 제공하는 고정밀 타이머와 결정적 타이머 객체 지원, 실시간 시계 API와 결정적 연산을 연구합니다.
- **제8장** 비동기 이벤트: 실시간 응용에서 이벤트 처리를 제어하는 데 쓸 수 있는 클래스들을 탐구합니다.
- **제9장** 비동기 제어 전이와 스레드 종료: 스케줄링 가능한 객체가 한 메서드에서 다른 메서드로 제어를 전이하고 작업을 종료하도록 Java RTS가 제공하는 세밀한 제어를 탐구합니다.
- **제10장** 실시간 가비지 컬렉터 내부 메커니즘: 실시간 가비지 컬렉터의 내부 작동 원리와 RTGC의 영향을 소개합니다.

**제3부 Java RTS 사용**

- **제11장** 증권 거래 시스템: 트레이더, 투자은행과 금융계에서의 Java RTS 응용 사례.
- **제12장** 고급 사례 연구와 개발/테스트 도구: 추가 사례 연구와 Java RTS 응용 프로그램을 개발·테스트하는 도구.

## 이 책의 두드러진 특징

- **권위 있는 저자**: RTSJ 규격 제정의 핵심 구성원과 Sun의 Java 표준 프로세스 전 의장이 공저해 기술적 깊이와 권위를 모두 갖췄습니다.
- **사례 중심**: 증권 거래 시스템 같은 실제 사례로 금융, 산업 제어 등 저지연 분야에서 Java RTS의 현장 적용을 보여줍니다.
- **API와 원리 병행**: RTSJ 규격에서 Sun Java RTS 구현까지, 다시 스레드/스케줄링/메모리 모델의 심층 해설까지 다룹니다.
- **Sun 기술 총서**: 기계공업출판사 「Sun 핵심 기술 총서」에 수록된, 중국어권에서 드문 Java 실시간 시스템 전용 저작입니다.

## 권장 독자

이 책은 **Java 개발자, 실시간 시스템 아키텍트, 금융과 산업 제어 분야의 저지연 시스템 엔지니어, 대학 컴퓨터·소프트웨어공학 전공 교사와 학생**에게 적합하며, 임베디드, 로봇, 자율주행, 스마트 제조 등 실시간성 요구가 엄격한 분야로 나아가는 개발자의 참고서이기도 합니다.

## 내지 미리보기

<div class="shot-grid">
<img alt="표지" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-cover.jpg" />
<img alt="내지 1" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p1.jpg" />
<img alt="내지 2" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p2.jpg" />
<img alt="내지 3" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p3.jpg" />
<img alt="내지 4" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p4.jpg" />
<img alt="내지 5" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p5.jpg" />
<img alt="내지 6" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p6.jpg" />
</div>
