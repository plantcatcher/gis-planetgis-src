---
slug: java-shishi-biancheng
title: Javaリアルタイムプログラミング（Real-Time Java Programming: With Java RTS）
summary: 開発者とアーキテクトのための Java RTS 権威ガイド。原書は Eric J. Bruno と Greg Bollella（Sun 社の Java 標準プロセス元チェアマン、ウォール街のリアルタイムシステムのトップ開発者）の共著で、機械工業出版社 2010年1月の簡体字中国語版（田思源 訳）。本書は3部構成で Java RTS の概念、上級 API、ケーススタディを紹介し、リアルタイムガベージコレクタの内部機構や証券取引システムなどの典型応用を論じます。
date: 2026-09-04
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-cover.jpg
category: Computing & Programming
tags: Javaリアルタイムプログラミング, Java RTS, Eric Bruno, Greg Bollella, 機械工業出版社, Sun Microsystems, リアルタイムシステム, RTSJ, リアルタイムガベージコレクション, 証券取引システム
access: gated
trigger: java-shishi-biancheng
keywordAliases: Java实时编程, JavaRTS
code: NSH-C-002
download: https://downloads.planetgis.cn/book/java-shishi-biancheng.pdf
format: PDF
size: 33.8 MB
author: ［米］Eric J. Bruno、Greg Bollella 著；田思源 訳
publisher: 機械工業出版社
pubYear: 2010
isbn: 9787111292821
---

> 『Java リアルタイムプログラミング』（原書名 *Real-Time Java Programming: With Java RTS*）は**［米］Eric J. Bruno**と **Greg Bollella** の共著で、**田思源**が訳し、**機械工業出版社が2010年1月に第1版第1刷**として出版しました（ISBN **978-7-111-29282-1**、186mm×240mm、**18 印張**、定価 **49.00 元**）。「**Sun 社核心技術叢書**」に収められています。原書は Pearson Education が2009年に出版し、英文原版の ISBN は 978-0-13-714298-9。著者の一人 Greg Bollella はリアルタイム Java 標準（RTSJ）の提唱者の一人で、Sun 社の Java 標準プロセスの元チェアマンを務めました。

本書は Java プログラマ、リアルタイムソフトウェア開発者、Java RTS でプログラミングする読者に適し、大学の教員・学生の参考にもなります。概念から入り、高性能システムと高スループットシステムを比較しながら、Java RTS の API、スレッド／スケジューリング／新しいメモリモデル、非同期イベントと制御転移、リアルタイムガベージコレクタの内部機構、証券取引システムなどの実例研究へと段階的に深めていきます。

## 全書目次

**第1部 リアルタイム計算の概念**

- **第1章** リアルタイム入門：リアルタイムシステムの全面的な定義、高性能システム・高スループットシステムとの比較；予測可能性、ジッタ、遅延、決定性；リアルタイムスケジューリングの高レベルな議論。
- **第2章** リアルタイムと Java SE：リアルタイム環境で標準 Java を使う際の問題（ガベージコレクタの実行、JIT コンパイラなど）；Java SE 6/7 のガベージコレクションアルゴリズム。
- **第3章** Java リアルタイム仕様（RTSJ）：Greg Bollella が主導して策定した、リアルタイム空間における Java の振る舞いの仕様。最初の Java 仕様要求（JSR）。
- **第4章** Sun Java リアルタイムシステム：Sun 社によるリアルタイム Java の実装製品 Java RTS。本章は読者が Solaris や Linux 上で動作する Java RTS システムを構築・実行するのを助けます。

**第2部 上級 Java RTS**

- **第5章** スレッド、スケジューリング、新しいメモリモデル：Java RTS API に初めて深く踏み込む章で、スレッドモデルと RTSJ が導入した異なるメモリモデルを重点的に紹介します。
- **第6章** 同期：Java RTS のスレッドがどのように同期するか、また Java 仮想マシンが内部同期による複数スレッドの共有リソースアクセスの遅延を減らすために行った改善を論じます。
- **第7章** リアルタイムクロック API：Java RTS は高精度タイマーと決定論的タイマーオブジェクトへのサポートを提供し、リアルタイムクロック API と決定論的操作を研究します。
- **第8章** 非同期イベント：リアルタイムアプリケーションでイベント処理を制御するためのクラスを論じます。
- **第9章** 非同期制御転移とスレッド終了：Java RTS がスケジュール可能オブジェクトのメソッド間の制御転移やタスク終了のために提供する細粒度の制御を論じます。
- **第10章** リアルタイムガベージコレクタの内部機構：リアルタイムガベージコレクタの内部原理と RTGC の影響を紹介します。

**第3部 Java RTS の活用**

- **第11章** 証券取引システム：Java RTS のトレーダー、投資銀行、金融界での応用事例。
- **第12章** 上級ケーススタディと開発／テストツール：さらなるケーススタディ、および Java RTS アプリケーションの開発・テストツール。

## 本書の際立った特徴

- **権威ある著者**：RTSJ 仕様策定の核心メンバーと Sun 社の元 Java 標準プロセスチェアマンの共著で、技術的深さと権威性を兼ね備えています。
- **ケース駆動**：証券取引システムなどの実例を通じて、Java RTS が金融や産業制御などの低遅延分野で実用される姿を示します。
- **API と原理の両立**：RTSJ 仕様から Sun Java RTS 実装、さらにスレッド／スケジューリング／メモリモデルの深い読み解きまで。
- **Sun 技術叢書**：機械工業出版社「Sun 社核心技術叢書」に収められ、中国語圏では希少な Java リアルタイムシステム専門書です。

## 想定読者

本書は**Java 開発者、リアルタイムシステムアーキテクト、金融・産業制御分野の低遅延システムエンジニア、大学のコンピュータ・ソフトウェア工学専攻の教員・学生**に適しており、組込み、ロボット、自動運転、スマート製造などリアルタイム性に厳しい要求を持つ開発者の参考書でもあります。

## 内ページ速覧

<div class="shot-grid">
<img alt="表紙" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-cover.jpg" />
<img alt="内ページ 1" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p1.jpg" />
<img alt="内ページ 2" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p2.jpg" />
<img alt="内ページ 3" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p3.jpg" />
<img alt="内ページ 4" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p4.jpg" />
<img alt="内ページ 5" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p5.jpg" />
<img alt="内ページ 6" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p6.jpg" />
</div>
