---
slug: di-li-xin-xi-xi-tong-gai-lun-3
title: Introduction to Geographic Information Systems (Third Edition)
summary: By Huang Xingyuan and Ma Jinsong of Nanjing University, a Ministry of Education "11th Five-Year Plan" national planning textbook. Its 8 chapters systematically set out the basic theory, technical system and application methods of GIS; the third edition restructures the chapters substantially relative to the "21st-Century Course Textbook" edition and adds spatiotemporal databases, application models, visualization and virtual reality.
date: 2026-08-28
tags: GIS, textbook, Higher Education Press, Huang Xingyuan, Ma Jinsong, Nanjing University, 11th Five-Year Plan, core discipline course
category: GIS & Remote Sensing
access: gated
code: NSH-GIS-002
trigger: di-li-xin-xi-xi-tong-gai-lun-3
keywordAliases: 地理信息系统概论, 地理信息系统概论第三版
download: https://downloads.planetgis.cn/book/di-li-xin-xi-xi-tong-gai-lun-3.pdf
format: PDF
size: 39.5MB
author: Huang Xingyuan, Ma Jinsong (eds.)
publisher: Higher Education Press
pubYear: 2008
isbn: 978-7-04-022877-9
cover: https://blogphoto.planetgis.cn/PicGo/2026-08-28-gis0.jpg
---

> Note: the document itself is in Chinese; this page is an English index and summary.

If you can pick only one Chinese GIS textbook to lay your foundations, Huang Xingyuan and Ma Jinsong's *Introduction to Geographic Information Systems* is hard to avoid. From its first edition in 1990 to the third edition in 2008, with two revisions in between, it has accompanied Chinese GIS as a discipline through almost its entire youth, from "bringing it in" to "going out". This is not an operation manual for a particular set of tools, nor a medley of the industry's hot topics at one moment — it writes the "bone and flesh" of GIS as a discipline itself, so you can read it again and again, and each time you return to a different chapter you will understand something new.

## 1. Why This Book

GIS has been in China for more than 40 years. From Roger Tomlinson's CGIS in Canada in the 1960s, through scattered contact in academic circles in the 1980s, to the successive waves of "digital city", "digital land" and "digital earth" after 2000, this interdisciplinary field has kept evolving.

The book's preface distils these three stages into three words — **GISystem (technical system) → GIScience (discipline) → GIService (social service)**. Understand the relay between these three words, and you understand why each edition had to "overhaul" its chapter structure: not because editorial taste changed, but because the core of GIS as a discipline was growing.

## 2. Key Changes in the Third Edition

The third edition was revised within the Ministry of Education's "11th Five-Year Plan" national planning textbook system, building on the "21st-Century Course Textbook" and "9th Five-Year Plan" national key textbook editions. What exactly changed?

**A thorough reorganization of the chapters.** The first two editions unfolded roughly linearly as "concepts → data structures → data acquisition and processing → applications". The third edition makes "spatial databases" a chapter of its own (Chapter 4), "application models" a chapter of its own (Chapter 6), and "product output design" a chapter of its own (Chapter 8). This reorganization mirrors three factual changes in the GIS industry between 2000 and 2008:

- Database technology (Oracle Spatial, PostGIS, ArcSDE) matured, so **spatial databases were no longer an appendage of "data structures"** but the middle platform of GIS engineering;
- Model-driven research became widespread, so **GIS applications moved from "drawing maps" to "simulation"**, and land grading, transport planning and geoscientific simulation all became problems in their own right;
- 3D visualization and virtual reality entered universities, so **the output layer expanded from "2D maps" to "maps + scenes"**.

**Several new frontier topics.** Chapter 4 adds a section on "spatiotemporal databases", responding to real business such as "cadastral change" and "environmental evolution" that must record space and time at once. Chapter 5 expands "spatial analysis" into four blocks — DTM analysis, spatial overlay, spatial proximity and spatial networks — bringing **Dijkstra's shortest path**, **Voronoi polygons** and **DEM viewshed analysis** into the basic course. Chapter 8 puts "visualization and virtual reality" directly in, including 3D spatial cartographic models and the construction of digital elevation models.

**The classic skeleton retained.** The three data structure types of vector / raster / surface, geometric correction and map projection, vector-raster conversion, multi-source data fusion, compression and reclassification, spatial interpolation, and topology editing — these "classic GIS techniques" are all still fully retained in the third edition, only told more tightly and with updated cases.

## 3. A Panorama of the Chapters

The book has 8 chapters:

1. **Introduction** — data and information; the basic composition of GIS (hardware / software / spatial data / application personnel / application models); basic and application functions of GIS; development and basic theory. An entry map for readers starting from zero.
2. **Data structures of geographic information systems** — geographic space and its representation; classification and characteristics of spatial data; the three data structure types of vector / raster / surface; building data structures (input, editing, classification and coding). The most classic "internal skill" of the GIS discipline.
3. **Spatial data processing** — geometric correction; map projection and its transformation; vector-raster conversion; multi-source data fusion; compression and reclassification; spatial interpolation; spatial topology editing.
4. **Spatial databases of geographic information systems** — the concept / design / implementation of spatial databases; conceptual model design (semantic / object-oriented); logical model design (relational); physical design; spatial queries (relational / attribute / joint spatial-attribute / SQL); spatial indexing (extent / grid / quadtree); spatial metadata; spatial database engines; spatiotemporal databases.
5. **Principles and methods of spatial analysis** — digital terrain model analysis (terrain factors, profile lines, DEM viewshed analysis); spatial overlay analysis; spatial proximity analysis (buffers, Voronoi polygons); spatial network analysis (graph theory, Dijkstra's algorithm).
6. **Application models of geographic information systems** — land grading and valuation models; suitability analysis models; development forecasting models; location selection models; transport planning models; geoscientific simulation models (including numerical analysis of soil erosion).
7. **Design and evaluation of geographic information systems** — the purpose / modes / workflow of application GIS design; system analysis / design / implementation / operation and maintenance; geographic information standardization (content / formulation); GIS evaluation methods.
8. **Output design for geographic information system products** — output forms (maps / web maps / digital earth); graphic output system design (coordinate systems and colour models, geometric transformations, organizational forms for topographic and thematic map output); visualization and virtual reality (3D spatial cartographic models, construction of digital elevation models, design and implementation of virtual reality).

The appendix and references take up about 28 pages (249–277), citing a large number of Chinese and foreign conference proceedings, monographs and academic reports.

## 5. About the Authors

Huang Xingyuan has led GIS teaching and research at Nanjing University since the 1990s and is one of the early promoters of GIS education in Chinese universities. The first edition was reviewed by Professor Cheng Jicheng of Peking University and Professor Mei Anxin of East China Normal University. During the revision of the second edition, help came from Zhang Chao of East China Normal University; Li Deren, Hu Peng of Wuhan University; and Gu Chaolin and Li Manchun of Nanjing University. **The third edition's manuscript was reviewed by Professor Lü Guonian of Nanjing University** — a scholar who has systematically argued for "GIService" and "pan-spatial information systems" in Chinese GIS, and whose review made the third edition's disciplinary framework clearer.

The preface is signed "the authors", written **in July 2007 at Nanjing University**, with contact emails huangxy@nju.edu.cn and majs@nju.edu.cn. The editors at the press were Xu Liping and Lin Feng of Higher Education Press.

That this book entered the "11th Five-Year Plan" national planning textbook series and has kept a stable print run across three editions is itself an endorsement of its academic quality — many similarly titled textbooks were marginalized after 2000, while this one has remained the standard option for the basic GIS course for earth-science undergraduates.

## 6. Readership and Learning Path

As the preface states:

- **A basic professional course textbook for undergraduates in earth-science programs** — the "Introduction to GIS" or "Principles of Geographic Information Systems" course in geographical science, geographic information science, surveying engineering, remote-sensing science, land resource management, urban planning, ecology and environment, and other programs.
- **A main reference for graduate students** — especially for master's students filling in their undergraduate GIS foundations; the threshold is much lower than going straight to English textbooks.
- **Scientific and technical staff in research and industry** — colleagues working on land, planning, agriculture and forestry, water and emergency response can flip through it when they need to check terminology at the conceptual level.

**Self-study suggestions**: read Chapter 1 first to build a framework; use Chapter 2 alongside hands-on work with ArcGIS or QGIS on vector/raster concepts; run through Chapter 3 with GDAL/OGR or FME; set up PostGIS/PostgreSQL and run SQL with Chapter 4; do a set of exercises with Chapter 5 (terrain-factor extraction, network analysis); pick one model (such as land grading) for a small project with Chapter 6; and come back to Chapters 7 and 8 when you are actually doing a graduation project or engineering report, where they work best.

---

**Book preview:**

![Introduction to Geographic Information Systems](https://blogphoto.planetgis.cn/PicGo/2026-08-28-gis1.jpg)

![Introduction to Geographic Information Systems](https://blogphoto.planetgis.cn/PicGo/2026-08-28-gis2.jpg)

![Introduction to Geographic Information Systems](https://blogphoto.planetgis.cn/PicGo/2026-08-28-gis3.jpg)

![Introduction to Geographic Information Systems](https://blogphoto.planetgis.cn/PicGo/2026-08-28-gis4.jpg)
