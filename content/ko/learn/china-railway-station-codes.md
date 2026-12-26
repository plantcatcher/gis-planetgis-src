---
slug: china-railway-station-codes
title: "전국 철도역 전보 코드 조회표(3,423개 역): 역명 / 병음 코드 / 끝자리 알파벳 규칙"
summary: "12306 공식 데이터를 정리한 전국 3,423개 철도역 전보 코드 전체 표로, VNP=베이징난, BJP=베이징, GZQ=광저우 등 자주 쓰는 코드를 포함하며 전보 코드·역명·병음·도시로 즉시 검색할 수 있습니다. 전보 코드와 병음 코드, 도시 코드, TMIS 코드의 차이를 설명하고 끝자리 알파벳이 철도국에 대응하는 규칙을 밝히며, 성급별 및 인기 도시 역 수 통계를 덧붙입니다."
date: 2026-12-15
updated: 2026-12-15
category: Geography Basics
subject: Human Geography
tags: 철도역 코드, 전보 코드, 12306, 역 3자리 코드, 병음 코드, 철도국, 교통지리, 지오코딩
cover: https://blogphoto.planetgis.cn/PicGo/2026-12-15-learn-railway-station-codes-cover.jpg
tableSearch: true
tableSearchPlaceholder: "전보 코드, 병음 코드, 역명 또는 도시를 입력하세요. 예: VNP / 베이징난 / beijing"
---

> 데이터 갱신: **2026-12-15**. 역 목록과 전보 코드는 12306 공식 역 데이터(3,423개 역)에서 가져왔으며, 성과 철도국 정보는 공개 역 자료로 보완해 97.5%를 포괄합니다.
>
> 🗺️ 지도 버전: → [전국 철도역 코드 지도](/maps/china-railway-stations), 도시별 집계이며 도시를 클릭하면 전체 역과 전보 코드를 볼 수 있고, 전보 코드 / 역명 / 도시 검색을 지원합니다.

## 1. 이것은 무엇인가

기차표를 살 때 12306에서 「베이징난」을 고르지만, 시스템 내부는 세 글자 코드 `VNP`로 인식합니다. 이 코드를 **역 전보 코드**(Telegraph Code)라 하며, 철도 시스템이 각 역에 부여한 **고유한 3글자 코드**로 발권, 운행 지휘, 열차 운행 제어, 화물 운송장에 사용됩니다.

일상에서 보는 몇 가지 코드와는 다릅니다:

- **전보 코드**: `VNP`, 3자리 영문자, 철도 내부 시스템용, 이 글의 주인공;
- **병음 코드**: `beijingnan`, 12306 웹사이트와 프로그램의 역명 전사;
- **도시 코드**: `0357`, 12306이 도시에 부여한 4자리 숫자 코드로 역과는 별개;
- **TMIS 코드**: 5자리 숫자, 초기 철도 정보 시스템의 역 코드로 지금은 공식 데이터에 공개되지 않습니다.

자주 걸리는 함정: 전국에 여러 「베이징」 역(베이징, 베이징베이, 베이징둥, 베이징난, 베이징시, 베이징차오양……)이 있고 전보 코드가 각각 다릅니다. **전보를 치거나 화물 운송장을 쓸 때 글자 하나를 잘못 쓰면 화물이 다른 역으로 갑니다**.

## 2. 자주 쓰는 20개 역 코드

| 역 | 전보 코드 | 병음 코드 | 도시 |
|---|---|---|---|
| 베이징 | BJP | beijing | 베이징 |
| 베이징베이 | VAP | beijingbei | 베이징 |
| 베이징난 | VNP | beijingnan | 베이징 |
| 베이징시 | BXP | beijingxi | 베이징 |
| 상하이 | SHH | shanghai | 상하이 |
| 상하이훙차오 | AOH | shanghaihongqiao | 상하이 |
| 광저우 | GZQ | guangzhou | 광저우 |
| 광저우난 | IZQ | guangzhounan | 광저우 |
| 선전 | SZQ | shenzhen | 선전 |
| 선전베이 | IOQ | shenzhenbei | 선전 |
| 창사 | CSQ | changsha | 창사 |
| 우한 | WHN | wuhan | 우한 |
| 청두 | CDW | chengdu | 청두 |
| 충칭베이 | CUW | chongqingbei | 충칭 |
| 시안 | XAY | xian | 시안 |
| 항저우둥 | HGH | hangzhoudong | 항저우 |
| 난징난 | NKH | nanjingnan | 난징 |
| 정저우 | ZZF | zhengzhou | 정저우 |
| 하얼빈 | HBB | haerbin | 하얼빈 |
| 쿤밍 | KMM | kunming | 쿤밍 |

(위 표의 코드는 12306 데이터로 확인했으며, 전체 3,423개 역은 6절에 있습니다.)

## 3. 전보 코드 읽는 법: 끝자리 알파벳에 철도국이 숨어 있다

전보 코드는 병음 첫 글자를 아무렇게나 따서 만든 것이 아닙니다. 많은 역을 살펴보면 하나의 규칙이 보입니다: **끝자리 알파벳이 대개 소속 철도국**(예전 명칭 철도관리국)에 대응합니다. 예를 들어 베이징 지역 각 역은 거의 다 `P`로 끝나고(VAP/BJP/VNP/BXP), 광저우 지역은 `Q`(GZQ/IZQ), 하얼빈 지역은 `B`(HBB)로 끝납니다.

12306 전체 데이터로 교차 검증한 결과, 이 규칙은 표본이 충분한 알파벳에서 정확도가 85%를 넘습니다:

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>끝자리 알파벳</th><th>대응 철도국</th><th>역 수</th><th>규칙 일치율</th></tr>
  </thead>
  <tbody>
    <tr><td><code>P</code></td><td>베이징 철도국</td><td>214</td><td>100%</td></tr>
    <tr><td><code>Q</code></td><td>광저우 철도(그룹)공사</td><td>207</td><td>100%</td></tr>
    <tr><td><code>H</code></td><td>상하이 철도국</td><td>179</td><td>100%</td></tr>
    <tr><td><code>B</code></td><td>하얼빈 철도국</td><td>163</td><td>99%</td></tr>
    <tr><td><code>T</code></td><td>선양 철도국</td><td>144</td><td>99%</td></tr>
    <tr><td><code>J</code></td><td>란저우 철도국</td><td>141</td><td>100%</td></tr>
    <tr><td><code>W</code></td><td>청두 철도국</td><td>125</td><td>100%</td></tr>
    <tr><td><code>K</code></td><td>지난 철도국</td><td>107</td><td>99%</td></tr>
    <tr><td><code>N</code></td><td>우한 철도국</td><td>103</td><td>100%</td></tr>
    <tr><td><code>Y</code></td><td>시안 철도국</td><td>96</td><td>100%</td></tr>
    <tr><td><code>Z</code></td><td>난닝 철도국</td><td>95</td><td>100%</td></tr>
    <tr><td><code>V</code></td><td>타이위안 철도국</td><td>95</td><td>100%</td></tr>
    <tr><td><code>M</code></td><td>쿤밍 철도국</td><td>92</td><td>100%</td></tr>
    <tr><td><code>D</code></td><td>옛 진저우 철도국(선양 철도국)</td><td>82</td><td>98%</td></tr>
    <tr><td><code>F</code></td><td>정저우 철도국</td><td>80</td><td>100%</td></tr>
    <tr><td><code>X</code></td><td>옛 치치하얼 철도국(하얼빈 철도국)</td><td>80</td><td>99%</td></tr>
    <tr><td><code>G</code></td><td>난창 철도국</td><td>72</td><td>99%</td></tr>
    <tr><td><code>S</code></td><td>옛 푸저우 철도분국(난창 철도국)</td><td>59</td><td>98%</td></tr>
    <tr><td><code>R</code></td><td>우루무치 철도국</td><td>52</td><td>100%</td></tr>
    <tr><td><code>C</code></td><td>후허하오터 철도국</td><td>49</td><td>100%</td></tr>
    <tr><td><code>L</code></td><td>옛 지린 철도국(선양 철도국)</td><td>46</td><td>100%</td></tr>
    <tr><td><code>E</code></td><td>청두 철도국(구 코드 구간)</td><td>44</td><td>100%</td></tr>
    <tr><td><code>O</code></td><td>칭짱 철도공사</td><td>20</td><td>100%</td></tr>
    <tr><td><code>U</code></td><td>상하이 철도국</td><td>19</td><td>89%</td></tr>
  </tbody>
</table>
</div>

이 표를 읽는 법: `VNP`(베이징난) 끝자리 `P` → 베이징 철도국; `GZQ`(광저우) 끝자리 `Q` → 광저우 철도(그룹)공사.

**왜 이런 규칙이 있을까요?** 전보 코드는 초기에 철도국 구역별로 편성되어, 같은 철도국의 역이 끝자리 알파벳 하나를 공유하고 앞 두 글자로 개별 역을 구분했습니다. 이후 철도국이 여러 차례 분할·통합되면서 끝자리 알파벳이 이어져 오늘의 모습이 되었습니다. 따라서 끝자리 알파벳이 반영하는 것은 **역사적 소속**이지 현재의 행정 귀속이 아닙니다. 예를 들어 `X`는 옛 치치하얼 철도국에 대응하지만 지금은 하얼빈 철도국에 합병되었습니다.

주의: **이것은 공식적으로 공개된 규칙이 아니라** 데이터에서 귀납한 규칙이며, 일부 역(특히 신설 역과 작은 역)은 따르지 않습니다. 구체적인 역은 아래 전체 표를 기준으로 하세요.

## 4. 전국 역 분포

성급 행정구역별로 보면 광둥(230개 역), 헤이룽장(227개 역), 허베이(195개 역)가 상위 3위입니다. 헤이룽장에 역이 많은 것은 국유림구·간척구 철도 지선이 촘촘해 작은 마을에도 역이 있기 때문입니다.

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급 행정구역</th><th>역 수</th></tr>
  </thead>
  <tbody>
    <tr><td>광둥성</td><td>광둥성</td><td>230</td></tr>
    <tr><td>헤이룽장성</td><td>헤이룽장성</td><td>227</td></tr>
    <tr><td>허베이성</td><td>허베이성</td><td>195</td></tr>
    <tr><td>산둥성</td><td>산둥성</td><td>167</td></tr>
    <tr><td>랴오닝성</td><td>랴오닝성</td><td>166</td></tr>
    <tr><td>쓰촨성</td><td>쓰촨성</td><td>157</td></tr>
    <tr><td>내몽골 자치구</td><td>내몽골 자치구</td><td>154</td></tr>
    <tr><td>산시성(산서)</td><td>산시성(산서)</td><td>149</td></tr>
    <tr><td>산시성(섬서)</td><td>산시성(섬서)</td><td>145</td></tr>
    <tr><td>간쑤성</td><td>간쑤성</td><td>140</td></tr>
    <tr><td>허난성</td><td>허난성</td><td>129</td></tr>
    <tr><td>안후이성</td><td>안후이성</td><td>127</td></tr>
    <tr><td>후난성</td><td>후난성</td><td>115</td></tr>
    <tr><td>후베이성</td><td>후베이성</td><td>110</td></tr>
    <tr><td>광시 좡족 자치구</td><td>광시 좡족 자치구</td><td>108</td></tr>
    <tr><td>장쑤성</td><td>장쑤성</td><td>108</td></tr>
    <tr><td>저장성</td><td>저장성</td><td>104</td></tr>
    <tr><td>푸젠성</td><td>푸젠성</td><td>102</td></tr>
    <tr><td>구이저우성</td><td>구이저우성</td><td>101</td></tr>
    <tr><td>윈난성</td><td>윈난성</td><td>98</td></tr>
    <tr><td>장시성</td><td>장시성</td><td>95</td></tr>
    <tr><td>지린성</td><td>지린성</td><td>93</td></tr>
    <tr><td>미표시</td><td>미표시</td><td>85</td></tr>
    <tr><td>신장 위구르 자치구</td><td>신장 위구르 자치구</td><td>66</td></tr>
    <tr><td>베이징시</td><td>베이징시</td><td>64</td></tr>
    <tr><td>충칭시</td><td>충칭시</td><td>49</td></tr>
    <tr><td>닝샤 후이족 자치구</td><td>닝샤 후이족 자치구</td><td>46</td></tr>
    <tr><td>하이난성</td><td>하이난성</td><td>29</td></tr>
    <tr><td>톈진시</td><td>톈진시</td><td>21</td></tr>
    <tr><td>칭하이성</td><td>칭하이성</td><td>17</td></tr>
    <tr><td>상하이시</td><td>상하이시</td><td>14</td></tr>
    <tr><td>티베트 자치구</td><td>티베트 자치구</td><td>11</td></tr>
    <tr><td>홍콩 특별행정구</td><td>홍콩 특별행정구</td><td>1</td></tr>
    <tr><td></td><td>합계</td><td>3,423</td></tr>
  </tbody>
</table>
</div>

도시별로 보면 베이징이 65개 역으로 압도적 1위(각 방향 여객역, 화물역, 승강소 포함)이고 하얼빈이 58개로 2위입니다. 철도 허브 도시의 「다역」 현상은 전보 코드가 도시가 아닌 역 단위로 정확해야 하는 이유입니다.

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>도시</th><th>역 수</th></tr>
  </thead>
  <tbody>
    <tr><td><code>베이징</code></td><td>베이징</td><td>65</td></tr>
    <tr><td><code>하얼빈</code></td><td>하얼빈</td><td>58</td></tr>
    <tr><td><code>광저우</code></td><td>광저우</td><td>45</td></tr>
    <tr><td><code>청더</code></td><td>청더</td><td>43</td></tr>
    <tr><td><code>청두</code></td><td>청두</td><td>38</td></tr>
    <tr><td><code>후룬베이얼</code></td><td>후룬베이얼</td><td>37</td></tr>
    <tr><td><code>류판수이</code></td><td>류판수이</td><td>32</td></tr>
    <tr><td><code>무단장</code></td><td>무단장</td><td>31</td></tr>
    <tr><td><code>바오딩</code></td><td>바오딩</td><td>29</td></tr>
    <tr><td><code>란저우</code></td><td>란저우</td><td>28</td></tr>
    <tr><td><code>둥관</code></td><td>둥관</td><td>28</td></tr>
    <tr><td><code>치치하얼</code></td><td>치치하얼</td><td>27</td></tr>
    <tr><td><code>구이양</code></td><td>구이양</td><td>26</td></tr>
    <tr><td><code>다롄</code></td><td>다롄</td><td>25</td></tr>
    <tr><td><code>취징</code></td><td>취징</td><td>25</td></tr>
    <tr><td><code>신저우</code></td><td>신저우</td><td>25</td></tr>
    <tr><td><code>톈진</code></td><td>톈진</td><td>24</td></tr>
    <tr><td><code>한단</code></td><td>한단</td><td>24</td></tr>
    <tr><td><code>이춘</code></td><td>이춘</td><td>22</td></tr>
    <tr><td><code>선양</code></td><td>선양</td><td>21</td></tr>
  </tbody>
</table>
</div>

## 5. 주민등록번호, 행정구역 코드와의 차이

| 비교 항목 | 역 전보 코드 | 행정구역 코드 | 주민등록번호 앞 6자리 |
|---|---|---|---|
| 형식 | 3자리 영문자(`VNP`) | 6자리 숫자(`110101`) | 6자리 숫자(주소 코드) |
| 식별 대상 | 철도역 하나 | 현급 행정구역 하나 | 최초 발급 시 호적지 |
| 유일성 | 역마다 하나, 같은 도시 여러 역은 코드가 다름 | 현마다 하나 | 사람마다 하나, 앞 6자리는 중복 가능 |
| 주관 | 중국국가철도그룹 | 민정부 | 공안부 |

셋 사이에 직접적인 대응 관계는 없습니다. 역은 행정구역 조정 후에도 옛 전보 코드를 쓰는 경우가 있습니다(예: 지명이 바뀌어도 역명과 전보 코드는 그대로). 지역으로 역을 찾으려면 이 페이지의 도시 열을, 코드로 행정구역을 찾으려면 [행정구역 코드 전체 표](/learn/china-admin-division-codes)를 참고하세요.

## 6. 전국 역 전보 코드 전체 표(3,423건)

전보 코드 알파벳순으로 배열했습니다. 검색창은 전보 코드, 병음 코드, 역명, 도시를 즉시 필터링하며, 예를 들어 `VNP` 또는 `베이징난`을 입력해 보세요.

<div data-lazy-table="0"></div>

## 자주 묻는 질문 FAQ

<details>
<summary>Q: 전보 코드와 역 코드는 같은 것인가요?</summary>

완전히 같지는 않습니다. 철도 시스템에는 세 가지 코드가 병존했습니다: 3자리 영문자 **전보 코드**(이 페이지에 수록, 지금도 발권과 운행 지휘 시스템에서 사용), 5자리 숫자 **TMIS 역 코드**(초기 정보 시스템용, 공식적으로 더는 공개하지 않음), 그리고 12306 내부의 도시 코드(4자리 숫자, 역이 아닌 도시 식별). 일상에서 「역 코드」는 대개 전보 코드를 뜻합니다.

</details>

<details>
<summary>Q: 왜 베이징에는 전보 코드가 다른 역이 많은가요?</summary>

전보 코드는 **구체적인 역**을 식별하며 도시가 아닙니다. 베이징에는 베이징역(BJP), 베이징베이(VAP), 베이징난(VNP), 베이징시(BXP), 베이징차오양(IFP), 베이징다싱(IPP) 등이 있으며 각각 독립된 운송 단위라 발권과 운행 지휘에서 구분이 필요합니다. 따라서 코드를 찾을 때는 역명을 전부 적어야 합니다.

</details>

<details>
<summary>Q: 끝자리 알파벳이 철도국에 대응한다는 규칙은 믿을 수 있나요?</summary>

대부분의 오래된 역에는 믿을 만하지만(데이터 검증 일치율 85% 초과), 데이터에서 귀납한 규칙이지 공식 규칙이 아닙니다. 철도국이 여러 차례 분할·통합되면서 끝자리 알파벳은 역사적 소속을 반영하며, 신설 역과 작은 역은 따르지 않을 수도 있습니다. 구체적인 역은 전체 표를 기준으로 하세요.

</details>

<details>
<summary>Q: 이 데이터는 얼마나 최신인가요?</summary>

역 목록과 전보 코드는 12306 공식 역 데이터에서 2026-12-15에 수집한 3,423개 역입니다. 성과 철도국 정보는 공개 역 자료(2021년판)에서 가져와 약 97.5%를 포괄하며, 매칭되지 않은 소수 신설 역은 「—」로 표시했습니다. 역 좌표도 공개 자료를 따르며 지도 위치 참고용입니다.

</details>

<details>
<summary>Q: 전보 코드를 직접 만들 수 있나요?</summary>

아니요. 전보 코드는 철도 주관 부서가 통일적으로 편성·관리하며 열차 운행과 화물 운송장의 법정 식별자입니다. 이 페이지의 데이터는 조회와 학습용으로만 쓰이며 실제 철도 업무에 사용할 수 없습니다.

</details>

## 7. 데이터 출처

- 역 목록과 전보 코드: 12306 공식 역 데이터 `station_name.js`, 2026-12-15 수집, 총 3,423개 역.
- 성, 철도국, 좌표: TrainVis 오픈 소스 역 정보 데이터셋(12306과 moerail 정리 기반, 2021), 및 이 프로젝트의 nearest 도시 좌표표.
- 끝자리 알파벳 규칙: 이 페이지 전체 데이터에서 귀납한 비공식 규칙이며 일치율을 표시했습니다.

## 지오코딩 빠른 조회 시리즈

- [행정구역 코드 전체 표](/learn/china-admin-division-codes)
- [주민등록번호 앞 6자리 지역 코드 대조](/learn/id-card-region-codes)
- [중국 34개 성급 행정구역 일람](/learn/china-provinces-overview)
- [전국 번호판 코드 대조표](/learn/china-license-plate-codes)
- [전국 전화 지역번호 표](/learn/china-telephone-area-codes)
- [전국 우편번호 표](/learn/china-postal-codes)
- [일본 우편번호 표](/learn/japan-postal-codes)
- [전국 공항 3자리 / 4자리 코드](/learn/china-airport-codes)
- [세계 국가 및 지역 코드(ISO 3166)](/learn/iso-3166-country-codes)
- [중국 상용 좌표계 EPSG 코드](/learn/china-epsg-codes)
- [가우스-크뤼거 구역 번호 대조](/learn/gauss-kruger-zone-table)
- [토지·해역 이용 분류 코드표](/learn/land-sea-use-classification-codes)
- [하천 국가표준 코드](/learn/china-river-codes)
