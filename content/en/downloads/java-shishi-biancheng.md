---
slug: java-shishi-biancheng
title: "Real-Time Java Programming: With Java RTS"
summary: An authoritative Java RTS guide for developers and architects, originally by Eric J. Bruno and Greg Bollella (a former chair of Sun's Java standard process and a top Wall Street real-time systems developer), with the Simplified Chinese edition published by China Machine Press in January 2010 (translated by Tian Siyuan). The book is in three parts — concepts, advanced APIs and case studies — and discusses the internals of the real-time garbage collector and typical applications such as securities-trading systems.
date: 2026-09-04
cover: https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-cover.jpg
category: Computing & Programming
tags: Real-Time Java Programming, Java RTS, Eric Bruno, Greg Bollella, China Machine Press, Sun Microsystems, real-time systems, RTSJ, real-time garbage collection, securities-trading systems
access: gated
trigger: java-shishi-biancheng
keywordAliases: Java实时编程, JavaRTS
code: NSH-C-002
download: https://downloads.planetgis.cn/book/java-shishi-biancheng.pdf
format: PDF
size: 33.8 MB
author: Eric J. Bruno and Greg Bollella (US), translated by Tian Siyuan
publisher: China Machine Press
pubYear: 2010
isbn: 9787111292821
---

> Note: the document itself is in Chinese; this page is an English index and summary.

> *Real-Time Java Programming: With Java RTS* was co-authored by **Eric J. Bruno** and **Greg Bollella** (US) and translated by **Tian Siyuan**; the **China Machine Press edition is the 1st edition, 1st printing, January 2010** (ISBN **978-7-111-29282-1**, 186 mm × 240 mm, **18 printed sheets**, list price **49.00 yuan**), in the **Sun Core Technology Series**. The original was published by Pearson Education in 2009, English ISBN 978-0-13-714298-9; co-author Greg Bollella is one of the originators of the real-time Java standard (RTSJ) and a former chair of Sun's Java standard process.

The book suits Java developers, real-time software developers and anyone programming with Java RTS, and can also serve as a reference for university teachers and students. It starts from concepts, compares high-performance and high-throughput systems, and gradually goes deeper into the Java RTS API, threads / scheduling / the new memory model, asynchronous events and control transfer, the internals of the real-time garbage collector, and real-world case studies such as securities-trading systems.

## Table of Contents

**Part I: Real-Time Computing Concepts**

- **Chapter 1** Getting Started with Real-Time: a full definition of real-time systems, and how they compare with high-performance and high-throughput systems; predictability, jitter, latency and determinism; a high-level discussion of real-time scheduling.
- **Chapter 2** Real-Time and Java SE: the problems of using standard Java in a real-time environment (garbage-collector execution, the just-in-time compiler and so on); garbage-collection algorithms in Java SE 6/7.
- **Chapter 3** The Real-Time Specification for Java (RTSJ): the specification for Java's behaviour in real-time space, led by Greg Bollella — the first Java Specification Request (JSR).
- **Chapter 4** Sun Java Real-Time System: Sun's implementation of real-time Java, Java RTS; this chapter helps readers set up and run a working Java RTS system on Solaris or Linux.

**Part II: Advanced Java RTS**

- **Chapter 5** Threads, Scheduling and the New Memory Model: the first chapter to go deep into the Java RTS API, focusing on the threading model and the different memory models introduced by RTSJ.
- **Chapter 6** Synchronization: how threads synchronize in Java RTS, and the improvements the JVM makes to reduce latency when multiple threads access shared resources with internal synchronization.
- **Chapter 7** The Real-Time Clock API: Java RTS support for high-precision and deterministic timer objects; the real-time clock API and deterministic operations.
- **Chapter 8** Asynchronous Events: the classes available for controlling event handling in real-time applications.
- **Chapter 9** Asynchronous Control Transfer and Thread Termination: the fine-grained control Java RTS provides for a schedulable object to transfer control from one method to another and to terminate a task.
- **Chapter 10** Real-Time Garbage Collector Internals: how the real-time garbage collector works internally and the impact of RTGC.

**Part III: Using Java RTS**

- **Chapter 11** Securities-Trading Systems: Java RTS in applications for traders, investment banks and the financial world.
- **Chapter 12** Advanced Case Studies and Development/Test Tools: further case studies and tools for developing and testing Java RTS applications.

## Highlights of the Book

- **Authoritative authors**: co-authored by a core member of the RTSJ specification team and a former chair of Sun's Java standard process, combining technical depth and authority.
- **Case-driven**: real cases such as securities-trading systems show Java RTS in practice in low-latency fields such as finance and industrial control.
- **API and principles together**: from the RTSJ specification to Sun's Java RTS implementation and on to a deep reading of threads, scheduling and the memory model.
- **A Sun technology series title**: part of China Machine Press's "Sun Core Technology Series", and one of the few Java real-time systems monographs in the Chinese language.

## Who It Is For

The book suits **Java developers, real-time systems architects, low-latency systems engineers in finance and industrial control, and teachers and students of computer science and software engineering**, and is also a reference for developers working on embedded systems, robotics, autonomous driving, smart manufacturing and other fields with strict real-time requirements.

## Page Preview

<div class="shot-grid">
<img alt="Cover" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-cover.jpg" />
<img alt="Page 1" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p1.jpg" />
<img alt="Page 2" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p2.jpg" />
<img alt="Page 3" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p3.jpg" />
<img alt="Page 4" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p4.jpg" />
<img alt="Page 5" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p5.jpg" />
<img alt="Page 6" src="https://blogphoto.planetgis.cn/PicGo/2026-10-09-dl-java-shishi-biancheng-p6.jpg" />
</div>
