---
slug: land-sea-use-classification-codes
title: "중국 토지·해역 이용 분류 코드(2023 공식판): 24개 1급·113개 2급 분류 전체표와 정의"
summary: 자연자원부 《국토공간 조사·계획·용도관리 토지·해역 이용 분류 지침》(자연자원발〔2023〕234호)에 근거한 토지·해역 이용 분류 코드 전체표입니다. 1급·2급·3급 코드와 명칭, 공식 정의를 수록하고 코드나 명칭으로 검색할 수 있습니다. 코드 규칙, 사용해야 할 분류 단계, 도시·진·촌 및 공업·광업 용지 집계 코드, 지하공간 UG 코드, 토지관리법의 세 가지 큰 범주와 습지보호법의 대응 관계도 설명합니다.
date: 2026-11-15
category: Geography Basics
subject: Geoinformation Technology
tags: 토지·해역 이용 분류, 국토공간계획, 국토조사, 토지 분류 코드, 자연자원발〔2023〕234호, 토지이용 분류, 제3차 전국 국토조사
tableSearch: true
tableSearchPlaceholder: 토지 이용 코드나 명칭을 입력하세요. 예: 0701 / 도시 주거용지
---

> 이 페이지는 자연자원부 공식 문서 **《국토공간 조사·계획·용도관리 토지·해역 이용 분류 지침》(자연자원발〔2023〕234호, 2023년 11월 22일 발행)**을 바탕으로 표 2.1의 175개 코드와 부록 A의 정의를 수록합니다. 상단 검색창에서 코드나 명칭을 검색할 수 있습니다. `0701` 또는 ‘주차’를 입력해 보세요.

## 1. 이 분류는 무엇을 위한 것인가

국토공간계획·국토변경조사·용지 허가 업무에 종사하는 사람은 매일 이 코드를 다룹니다. 기존의 토지이용현황 분류(GB/T 21010), 도시·농촌 용지 분류(GB 50137), 해역 이용 분류라는 세 기준을 하나로 통합해 **조사·계획·용도관리가 하나의 기본도에서 같은 토지 분류 코드를 공유**하도록 했습니다.

2020년 11월 시범판이 처음 발표되었고, 3년의 시범 운영 뒤 자연자원부가 2023년 11월 개정·정식 시행한 판본이 이 페이지의 버전입니다.

## 2. 3단계 분류 체계와 코드 규칙

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>단계</th><th>코드 자리 수</th><th>수량(공식 기준)</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td>1급</td><td>2자리</td><td>24</td><td><code>07</code> 주거용지</td></tr>
    <tr><td>2급</td><td>4자리</td><td>113</td><td><code>0701</code> 도시주택용지</td></tr>
    <tr><td>3급</td><td>6자리</td><td>140</td><td><code>070101</code> 제1종 도시주택용지</td></tr>
  </tbody>
</table>
</div>

표에는 2급 코드가 111개, 3급 코드가 40개인데 공식 수량은 113개와 140개인 이유는 무엇일까요? 공식 집계에서는 **더 세분하지 않는 분류도 다음 단계의 하나로 계산**하기 때문입니다. `16` 향후 지정 유보 토지와 `24` 기타 해역은 2급이 없지만 각각 2급 하나로 셉니다(111 + 2 = 113). 마찬가지로 3급으로 세분하지 않는 2급 98개에 두 분류를 더해 3급 100개로 계산합니다(40 + 100 = 140).

사용 규칙(지침 1.5절):
- **2급 분류는 국토조사와 국토공간계획의 핵심 분류입니다**;
- 전국 국토조사는 1급·2급을 기본 분류로 사용하고 3급은 전문·보충 조사에 사용합니다;
- 국토공간 총괄계획은 원칙적으로 1급을 사용하며 2급까지 세분할 수 있습니다. 상세계획과 시·현 관련 전문계획은 원칙적으로 2급과 3급을 사용합니다.

## 3. 24개 1급 분류 한눈에 보기

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>1급 분류</th><th>2급 수</th><th>3급 수</th><th>토지 / 해역</th></tr>
  </thead>
  <tbody>
    <tr><td><code>01</code></td><td>경작지</td><td>3</td><td>—</td><td>토지</td></tr>
    <tr><td><code>02</code></td><td>과수·원예지</td><td>5</td><td>—</td><td>토지</td></tr>
    <tr><td><code>03</code></td><td>임지</td><td>4</td><td>—</td><td>토지</td></tr>
    <tr><td><code>04</code></td><td>초지</td><td>3</td><td>—</td><td>토지</td></tr>
    <tr><td><code>05</code></td><td>습지</td><td>7</td><td>—</td><td>토지</td></tr>
    <tr><td><code>06</code></td><td>농업시설 건설용지</td><td>2</td><td>5</td><td>토지</td></tr>
    <tr><td><code>07</code></td><td>주거용지</td><td>4</td><td>5</td><td>토지</td></tr>
    <tr><td><code>08</code></td><td>공공관리·공공서비스용지</td><td>7</td><td>16</td><td>토지</td></tr>
    <tr><td><code>09</code></td><td>상업·서비스업용지</td><td>4</td><td>5</td><td>토지</td></tr>
    <tr><td><code>10</code></td><td>공업·광업용지</td><td>3</td><td>3</td><td>토지</td></tr>
    <tr><td><code>11</code></td><td>창고용지</td><td>2</td><td>3</td><td>토지</td></tr>
    <tr><td><code>12</code></td><td>교통운수용지</td><td>9</td><td>3</td><td>토지</td></tr>
    <tr><td><code>13</code></td><td>공공시설용지</td><td>12</td><td>—</td><td>토지</td></tr>
    <tr><td><code>14</code></td><td>녹지·개방공간용지</td><td>3</td><td>—</td><td>토지</td></tr>
    <tr><td><code>15</code></td><td>특수용지</td><td>7</td><td>—</td><td>토지</td></tr>
    <tr><td><code>16</code></td><td>향후 지정 유보 토지</td><td>—(세분하지 않음)</td><td>—</td><td>토지</td></tr>
    <tr><td><code>17</code></td><td>육지 수역</td><td>6</td><td>—</td><td>토지</td></tr>
    <tr><td><code>18</code></td><td>어업용 해역</td><td>4</td><td>—</td><td>해역</td></tr>
    <tr><td><code>19</code></td><td>공업·광업·통신용 해역</td><td>6</td><td>—</td><td>해역</td></tr>
    <tr><td><code>20</code></td><td>교통운수용 해역</td><td>5</td><td>—</td><td>해역</td></tr>
    <tr><td><code>21</code></td><td>유휴·레저용 해역</td><td>2</td><td>—</td><td>해역</td></tr>
    <tr><td><code>22</code></td><td>특수용 해역</td><td>6</td><td>—</td><td>해역</td></tr>
    <tr><td><code>23</code></td><td>기타 토지</td><td>7</td><td>—</td><td>토지</td></tr>
    <tr><td><code>24</code></td><td>기타 해역</td><td>—(세분하지 않음)</td><td>—</td><td>해역</td></tr>
  </tbody>
</table>
</div>

## 4. 분류 코드 전체표(정의 포함)

### 01 경작지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>01</code></td><td>1급</td><td>경작지</td><td>곡물·면화·유지작물·당료작물·채소·사료작물 등을 지표 경작층에서 재배하며 매년 한 작기 이상 경작할 수 있는 토지(1년에 한 작기 이상 윤작하는 다년생 작물 포함)이다. 숙전, 새로 개발·복구·정비한 토지, 휴경지, 산재한 과수·뽕나무 등을 포함하고, 남부 1.0m 미만·북부 2.0m 미만의 고정 도랑·수로·길·두렁과 지표층을 직접 이용하는 온실·비닐터널·멀칭 시설도 포함한다.</td></tr>
    <tr class="level-city"><td><code>0101</code></td><td>2급</td><td>논</td><td>벼·연근 등 수생 작물을 재배하는 경작지이며 수생 작물과 밭작물을 윤작하는 토지도 포함한다.</td></tr>
    <tr class="level-city"><td><code>0102</code></td><td>2급</td><td>관개지</td><td>수원과 관개시설이 확보되어 평년에도 정상 관개가 가능하고 밭작물(채소 포함)을 재배하는 경작지.</td></tr>
    <tr class="level-city"><td><code>0103</code></td><td>2급</td><td>밭</td><td>관개시설 없이 주로 자연 강수에 의존해 밭작물을 재배하는 경작지. 홍수 물을 끌어들여 퇴적 관개만 하는 땅도 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 02 과수·원예지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>02</code></td><td>1급</td><td>과수·원예지</td><td>과실·잎·뿌리·줄기·수액 등의 수확을 주목적으로 집약 관리하는 다년생 작물의 토지. 수관 피복률이 50%를 넘거나 1무당 주수가 적정 밀도의 70%를 넘는 토지이며 육묘지도 포함한다.</td></tr>
    <tr class="level-city"><td><code>0201</code></td><td>2급</td><td>과수원</td><td>과수를 심은 원예지.</td></tr>
    <tr class="level-city"><td><code>0202</code></td><td>2급</td><td>차밭</td><td>차나무를 심은 원예지.</td></tr>
    <tr class="level-city"><td><code>0203</code></td><td>2급</td><td>고무나무 재배지</td><td>고무나무를 심은 원예지.</td></tr>
    <tr class="level-city"><td><code>0204</code></td><td>2급</td><td>유지작물 재배지</td><td>동백유·기름야자·올리브·문관과 등 목본 유지작물을 심은 원예지.</td></tr>
    <tr class="level-city"><td><code>0205</code></td><td>2급</td><td>기타 원예지</td><td>뽕나무·카카오·커피·화초우·약용식물 등 다른 다년생 작물을 심은 원예지. 육묘지를 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 03 임지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>03</code></td><td>1급</td><td>임지</td><td>교목·대나무·관목이 자라는 토지로, 자연적으로 자라는 견과수림도 포함한다. 수목이 자라는 습지, 도시·진·촌 안의 녹화림, 철도·도로 수용범위의 수목, 하천·도랑 제방 보호림은 제외한다.</td></tr>
    <tr class="level-city"><td><code>0301</code></td><td>2급</td><td>교목림지</td><td>교목 울폐도가 0.2 이상인 임지. 산림습지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>0302</code></td><td>2급</td><td>대나무림지</td><td>대나무가 자라고 울폐도가 0.2 이상인 임지.</td></tr>
    <tr class="level-city"><td><code>0303</code></td><td>2급</td><td>관목림지</td><td>관목 피복률이 40% 이상인 임지. 관목습지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>0304</code></td><td>2급</td><td>기타 임지</td><td>성긴 숲(수목 울폐도 0.1 이상 0.2 미만), 미성숙림, 벌채지, 묘포와 종자·묘목 육성·저장 등 임업 생산경영을 직접 지원하는 국가기준 시설용지.</td></tr>
  </tbody>
</table>
</div>

### 04 초지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>04</code></td><td>1급</td><td>초지</td><td>초본식물이 주로 자라는 토지. 교목 울폐도 0.1 미만의 성긴 숲 초지와 관목 피복률 40% 미만의 관목 초지를 포함하되 초본 습지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>0401</code></td><td>2급</td><td>천연 목초지</td><td>천연 초본식물이 주로 자라 방목이나 채초에 쓰는 초지. 금목 조치가 시행된 초지도 포함한다.</td></tr>
    <tr class="level-city"><td><code>0402</code></td><td>2급</td><td>인공 목초지</td><td>인공적으로 목초를 심은 초지. 사료작물을 심은 경작지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>0403</code></td><td>2급</td><td>기타 초지</td><td>천연·인공 목초지 이외의 초지. 보충 경작지로 개발할 수 있는 토지는 제외한다.</td></tr>
  </tbody>
</table>
</div>

### 05 습지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>05</code></td><td>1급</td><td>습지</td><td>육지와 수역이 만나는 곳으로 수위가 지표면에 가깝거나 지표에 있고 얕은 물이 고이며 자연 상태인 토지.</td></tr>
    <tr class="level-city"><td><code>0501</code></td><td>2급</td><td>산림습지</td><td>교목 군락이 우점하고 울폐도가 0.2 이상인 담수습지.</td></tr>
    <tr class="level-city"><td><code>0502</code></td><td>2급</td><td>관목습지</td><td>관목 군락이 우점하고 피복률이 40% 이상인 담수습지.</td></tr>
    <tr class="level-city"><td><code>0503</code></td><td>2급</td><td>습지초지</td><td>천연 초본식물이 주인 습윤 저지대 초원과 고산 초원.</td></tr>
    <tr class="level-city"><td><code>0504</code></td><td>2급</td><td>기타 늪지</td><td>산림습지·관목습지·습지초지 이외에 지표가 자주 과습하거나 얕은 물층이 있고 습지·습윤·수생·염생 식물이 자라는 토지. 초본늪·이끼늪·내륙 염습지를 포함한다.</td></tr>
    <tr class="level-city"><td><code>0505</code></td><td>2급</td><td>연안 갯벌</td><td>연안 대조의 고조위와 저조위 사이의 조수 침수대. 섬의 갯벌을 포함하되 이미 이용된 갯벌은 제외한다.</td></tr>
    <tr class="level-city"><td><code>0506</code></td><td>2급</td><td>내륙 갯벌</td><td>하천·호수의 평수위와 홍수위 사이, 계절 하천·호수의 홍수위 아래, 저수지 정상 저수위와 홍수위 사이의 여울. 섬의 내륙 여울을 포함하되 이미 이용된 곳은 제외한다.</td></tr>
    <tr class="level-city"><td><code>0507</code></td><td>2급</td><td>맹그로브지</td><td>연안에 맹그로브가 자라는 토지. 맹그로브 묘포를 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 06 농업시설 건설용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>06</code></td><td>1급</td><td>농업시설 건설용지</td><td>지표 경작층을 훼손하면서 농업생산과 농촌생활에 제공되는 농촌도로, 작물재배·가축·가금 사육·수산양식 시설의 건설용지.</td></tr>
    <tr class="level-city"><td><code>0601</code></td><td>2급</td><td>농촌도로</td><td>촌락 밖에 있고 남부 폭 1.0~8.0m, 북부 2.0~8.0m이며 촌간·전간 교통에 쓰이고 국가도로망 밖에서 농업생산을 주용도로 하는 도로(농기계도로 포함).</td></tr>
    <tr><td><code>060101</code></td><td>3급</td><td>촌도용지</td><td>촌간·전간 교통과 농촌생활·생산에 쓰는 포장도로(농기계도로 포함). 촌락 내부도로와 전간로는 제외한다.</td></tr>
    <tr><td><code>060102</code></td><td>3급</td><td>전간로</td><td>농업생산과 농촌생활을 위한 비포장 전간 교통도로.</td></tr>
    <tr class="level-city"><td><code>0602</code></td><td>2급</td><td>시설농업용지</td><td>경영형 가축·가금 사육시설, 작물재배·수산양식 시설, 시설농업 보조시설 및 건조장·곡물·과일 건조시설·곡물·농자재 임시보관장·대형 농기계 임시보관장 등 대규모 곡물생산에 필요한 시설에 직접 쓰는 토지.</td></tr>
    <tr><td><code>060201</code></td><td>3급</td><td>재배시설 건설용지</td><td>공장식 작물생산과 관리인실·농자재·농기계 보관소, 건조·선별·포장·신선보관 등 생산 관련 시설의 토지. 지표층을 직접 이용하는 온실·멀칭은 제외한다.</td></tr>
    <tr><td><code>060202</code></td><td>3급</td><td>가축·가금 사육시설 건설용지</td><td>경영형 사육과 축사·폐기물 처리·검역시설의 토지. 도축·육류가공장은 제외한다.</td></tr>
    <tr><td><code>060203</code></td><td>3급</td><td>수산양식시설 건설용지</td><td>공장식 양식과 경화 양식장·관리인실·분뇨처리·검역시설의 토지.</td></tr>
  </tbody>
</table>
</div>

### 07 주거용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>07</code></td><td>1급</td><td>주거용지</td><td>도시·농촌 주택용지와 주거생활을 지원하는 지역사회 서비스시설 용지.</td></tr>
    <tr class="level-city"><td><code>0701</code></td><td>2급</td><td>도시주택용지</td><td>도시 주거기능을 위한 각종 주택건물과 부속시설의 토지.</td></tr>
    <tr><td><code>070101</code></td><td>3급</td><td>제1종 도시주택용지</td><td>지원시설이 완비되고 환경이 양호하며 3층 이하 주택이 중심인 주거용지. 부속도로·녹지·주차장을 포함한다.</td></tr>
    <tr><td><code>070102</code></td><td>3급</td><td>제2종 도시주택용지</td><td>지원시설이 비교적 완비되고 환경이 양호하며 4층 이상 주택이 중심인 주거용지. 부속도로·녹지·주차장을 포함한다.</td></tr>
    <tr><td><code>070103</code></td><td>3급</td><td>제3종 도시주택용지</td><td>지원시설이 부족하고 환경이 열악하며 개량이 필요한 낡은 주택이 중심인 주거용지. 위험주택·판자촌·임시주택과 부속도로·녹지·주차장을 포함한다.</td></tr>
    <tr class="level-city"><td><code>0702</code></td><td>2급</td><td>도시 지역사회 서비스시설용지</td><td>도시 주거생활을 지원하는 서비스시설 용지. 지역사회 서비스센터, 보육시설, 보건소, 문화활동소, 소규모 체육장·슈퍼마켓, 노인 주간보호시설 등을 포함하고 초중고·유치원 용지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>0703</code></td><td>2급</td><td>농촌 택지</td><td>농촌 주민이 주택과 생활 부속시설을 건설하는 토지. 주택과 부속건물을 포함한다.</td></tr>
    <tr><td><code>070301</code></td><td>3급</td><td>제1종 농촌 택지</td><td>농촌에서 단독가구 주택을 짓는 토지.</td></tr>
    <tr><td><code>070302</code></td><td>3급</td><td>제2종 농촌 택지</td><td>농촌에서 집단 주택을 짓는 토지.</td></tr>
    <tr class="level-city"><td><code>0704</code></td><td>2급</td><td>농촌 지역사회 서비스시설용지</td><td>농촌 생산·생활을 지원하는 서비스시설 용지. 서비스센터, 촌위원회, 공급판매협동조합, 수의·농기계 시설, 보육시설, 문화실, 소규모 운동장, 다목적회관, 농촌 상점·슈퍼, 보건소, 촌 우편소·종사 등을 포함하고 초중고·유치원은 제외한다.</td></tr>
  </tbody>
</table>
</div>

### 08 공공관리·공공서비스용지

<div data-lazy-table="0"></div>

### 09 상업·서비스업용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>09</code></td><td>1급</td><td>상업·서비스업용지</td><td>상업·비즈니스 금융·오락체육 시설의 토지. 도시·농촌 지역사회 서비스시설 용지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>0901</code></td><td>2급</td><td>상업용지</td><td>소매·도매시장, 음식점·숙박업·공공시설 영업망 등의 서비스업 토지.</td></tr>
    <tr><td><code>090101</code></td><td>3급</td><td>소매상업용지</td><td>점포·쇼핑몰·슈퍼마켓·의류 및 소상품시장 등의 토지.</td></tr>
    <tr><td><code>090102</code></td><td>3급</td><td>도매시장용지</td><td>도매 기능을 주로 하는 시장의 토지.</td></tr>
    <tr><td><code>090103</code></td><td>3급</td><td>음식점용지</td><td>호텔·식당·바 등의 토지.</td></tr>
    <tr><td><code>090104</code></td><td>3급</td><td>숙박시설용지</td><td>호텔·여관·게스트하우스·서비스형 아파트·숙박 기능이 있는 리조트 등의 토지.</td></tr>
    <tr><td><code>090105</code></td><td>3급</td><td>공공시설 영업망용지</td><td>소매 주유·충전·교환소, 통신·우편·상수·가스·전력·열 공급 등 공공시설 영업망의 토지.</td></tr>
    <tr class="level-city"><td><code>0902</code></td><td>2급</td><td>비즈니스·금융용지</td><td>금융보험·예술미디어·설계·기술서비스·물류관리센터 등의 종합 사무용지.</td></tr>
    <tr class="level-city"><td><code>0903</code></td><td>2급</td><td>오락용지</td><td>극장·음악당·영화관·무도장·PC방·녹지율 65% 미만의 대형 놀이시설 등의 토지.</td></tr>
    <tr class="level-city"><td><code>0904</code></td><td>2급</td><td>기타 상업·서비스업용지</td><td>위 항목 이외의 상업·서비스업용지. 골프연습장·경마장·관광용 헬기장, 자동차 수리·동물병원·세차장·세탁소·사진관·미용실·목욕탕·폐품수거·자동차·전자제품·생활용품 수리점·물류 영업소 등을 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 10 공업·광업용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>10</code></td><td>1급</td><td>공업·광업용지</td><td>공업·광업 생산에 쓰는 토지.</td></tr>
    <tr class="level-city"><td><code>1001</code></td><td>2급</td><td>공업용지</td><td>공업·광업 기업의 생산공장·장비수리·자체창고와 부속시설, 전용철도·부두·도로·주차장 및 연구개발·설계·시험·중간시험용지. 광산용지는 제외한다.</td></tr>
    <tr><td><code>100101</code></td><td>3급</td><td>제1종 공업용지</td><td>주거·공공환경에 사실상 방해·오염·안전위험이 없고 배치상 특별관리 요건이 없는 공업용지.</td></tr>
    <tr><td><code>100102</code></td><td>3급</td><td>제2종 공업용지</td><td>주거·공공환경에 일정한 방해·오염·안전위험이 있어 주거지역·공공시설 집중구역에 배치할 수 없는 공업용지.</td></tr>
    <tr><td><code>100103</code></td><td>3급</td><td>제3종 공업용지</td><td>주거·공공환경에 심각한 방해·오염·안전위험이 있어 방호·격리 조치가 필요한 공업용지.</td></tr>
    <tr class="level-city"><td><code>1002</code></td><td>2급</td><td>광산용지</td><td>채광·채석·채사장·벽돌가마 등의 지상 생산용지와 폐석·광미 적치용지.</td></tr>
    <tr class="level-city"><td><code>1003</code></td><td>2급</td><td>염전</td><td>자연 증발 방식으로 소금을 생산하는 토지. 염전·염지와 부속시설을 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 11 창고용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>11</code></td><td>1급</td><td>창고용지</td><td>물자 보관·물류창고·전략물자 비축창고의 토지.</td></tr>
    <tr class="level-city"><td><code>1101</code></td><td>2급</td><td>물류창고용지</td><td>국가·성급 전략비축창고 이외에 도시·진·촌의 보관·환적·배송시설 용지. 부속시설·도로·주차장을 포함한다.</td></tr>
    <tr><td><code>110101</code></td><td>3급</td><td>제1종 물류창고용지</td><td>주거·공공환경에 사실상 방해·오염·안전위험이 없고 특별관리 요건이 없는 물류창고용지.</td></tr>
    <tr><td><code>110102</code></td><td>3급</td><td>제2종 물류창고용지</td><td>주거·공공환경에 일정한 방해·오염·안전위험이 있어 주거지역·공공시설 집중구역에 배치할 수 없는 물류창고용지.</td></tr>
    <tr><td><code>110103</code></td><td>3급</td><td>제3종 물류창고용지</td><td>인화성·폭발성·고독성 위험물을 보관하며 방호·격리가 필요한 물류창고용지.</td></tr>
    <tr class="level-city"><td><code>1102</code></td><td>2급</td><td>비축창고용지</td><td>국가·성급 곡물·면화·석유 등 전략비축창고의 토지.</td></tr>
  </tbody>
</table>
</div>

### 12 교통운수용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>12</code></td><td>1급</td><td>교통운수용지</td><td>철도·도로·공항·항만·부두·관로·도시철도·각종 도로·교통시설과 부속시설의 토지. 다른 용지 안의 부속도로·주차장은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1201</code></td><td>2급</td><td>철도용지</td><td>철도 조차장과 선로(도시 간 철도 포함)의 토지. 철도 여객·화물역 등 교통터미널은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1202</code></td><td>2급</td><td>도로용지</td><td>국도·성도·현도·향도와 부속시설의 토지. 연속 시가지 내부도로로 편입된 구간과 장거리 버스터미널 등은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1203</code></td><td>2급</td><td>공항용지</td><td>민간 및 군민공용 공항의 토지. 비행구역·터미널구역을 포함하고 장애물 제한구역 안의 다른 용지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>1204</code></td><td>2급</td><td>항만·부두용지</td><td>해항·하항의 육지 부분으로 야적장·화물부두·기타 항만시설을 포함한다. 여객터미널 등은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1205</code></td><td>2급</td><td>관로운수용지</td><td>광석·석유·천연가스를 운반하는 지상 관로용지. 지하관로의 지상관리구역은 실제 지표 이용으로 분류한다.</td></tr>
    <tr class="level-city"><td><code>1206</code></td><td>2급</td><td>도시철도교통용지</td><td>독립 점유하는 도시철도의 지상 선로·역 용지.</td></tr>
    <tr class="level-city"><td><code>1207</code></td><td>2급</td><td>도시·촌 도로용지</td><td>도시·진·촌 안의 공공도로와 가로수 용지. 고속·간선·보조간선·지선·전용보도·비동력차로와 교차로를 포함한다.</td></tr>
    <tr class="level-city"><td><code>1208</code></td><td>2급</td><td>교통터미널용지</td><td>교통서비스 시설 용지. 교통지휘센터·교통경찰대 등 행정사무시설은 제외한다.</td></tr>
    <tr><td><code>120801</code></td><td>3급</td><td>대외교통터미널용지</td><td>철도 여객·화물역, 장거리 도로 여객역, 항만 여객터미널과 부속시설의 토지.</td></tr>
    <tr><td><code>120802</code></td><td>3급</td><td>대중교통터미널용지</td><td>도시철도 차량기지, 버스·전차 터미널·주차장·정비장·택시시설, 페리·케이블카·삭도의 지상 부분과 부속시설 용지.</td></tr>
    <tr><td><code>120803</code></td><td>3급</td><td>공공주차장용지</td><td>독립 점유하는 공공주차장·주차빌딩(충전기 포함)의 토지. 다른 건설용지에 부설된 주차장은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1209</code></td><td>2급</td><td>기타 교통시설용지</td><td>위 항목 이외의 교통시설 용지. 운전연습장 등을 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 13 공공시설용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>13</code></td><td>1급</td><td>공공시설용지</td><td>도시·농촌·지역의 상수·하수·전력·가스·열·통신·우편·방송·위생·소방·수리 기반시설 용지.</td></tr>
    <tr class="level-city"><td><code>1301</code></td><td>2급</td><td>상수도용지</td><td>취수시설·정수장·재생수장·가압펌프장·고가수조 등의 토지.</td></tr>
    <tr class="level-city"><td><code>1302</code></td><td>2급</td><td>배수용지</td><td>빗물·하수 펌프장, 하수·슬러지 처리장과 부속 구조물의 토지. 배수로는 제외한다.</td></tr>
    <tr class="level-city"><td><code>1303</code></td><td>2급</td><td>전력공급용지</td><td>변전소·개폐소·링메인 유닛 등의 토지. 발전소·재생에너지 발전 공업용지는 제외하며 고압선 관리구역은 실제 지표 이용으로 분류한다.</td></tr>
    <tr class="level-city"><td><code>1304</code></td><td>2급</td><td>가스공급용지</td><td>분기·압력조정·가스 게이트·공급·저장배급·기화·충전시설과 지상 가스관로 등의 토지. 가스공장은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1305</code></td><td>2급</td><td>열공급용지</td><td>지역난방공장·열교환소·지역에너지소·분산에너지소와 지상 열관로 등의 토지.</td></tr>
    <tr class="level-city"><td><code>1306</code></td><td>2급</td><td>통신용지</td><td>통신철탑·기지국·위성지구국·해저케이블 육양국·통신국·마이크로파국·중계국 등의 토지.</td></tr>
    <tr class="level-city"><td><code>1307</code></td><td>2급</td><td>우편용지</td><td>중앙우체국·우편지국·우편물 처리센터 등의 토지.</td></tr>
    <tr class="level-city"><td><code>1308</code></td><td>2급</td><td>방송·텔레비전 시설용지</td><td>방송·텔레비전의 송신·전송·감시시설 용지. 무선 수신·송신구역, 방송송신소·중계소·재송신소·감시소를 포함한다.</td></tr>
    <tr class="level-city"><td><code>1309</code></td><td>2급</td><td>환경위생용지</td><td>생활·의료·유해폐기물 처리·처분, 폐기물 중계소·공중화장실·차량 세척·환경위생 차량 주차·정비시설의 토지.</td></tr>
    <tr class="level-city"><td><code>1310</code></td><td>2급</td><td>소방용지</td><td>소방서·소방통신·지휘훈련센터 등의 토지.</td></tr>
    <tr class="level-city"><td><code>1311</code></td><td>2급</td><td>수리시설용지</td><td>수문·댐·제방림도·수력발전소 건물·양수장 등 정상수위 해안선 위의 인공 구조물 용지. 홍수방지 제방·시설·배수로를 포함한다.</td></tr>
    <tr class="level-city"><td><code>1312</code></td><td>2급</td><td>기타 공공시설용지</td><td>위 항목 이외의 공공시설 용지. 시공·관리·수리시설을 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 14 녹지·개방공간용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>14</code></td><td>1급</td><td>녹지·개방공간용지</td><td>도시·진·촌 안의 공원녹지·방호녹지·광장 등 공공 개방공간 용지. 다른 건설용지의 부속녹지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>1401</code></td><td>2급</td><td>공원녹지</td><td>대중에게 개방되고 휴양을 주기능으로 하며 생태·경관·문화교육·체육·비상대피 기능과 일정한 서비스시설을 갖춘 공원·녹지.</td></tr>
    <tr class="level-city"><td><code>1402</code></td><td>2급</td><td>방호녹지</td><td>위생·격리·안전·생태보호 기능이 있어 방문객의 출입을 권장하지 않는 녹지.</td></tr>
    <tr class="level-city"><td><code>1403</code></td><td>2급</td><td>광장용지</td><td>휴양·체력단련·기념·집회·대피를 주기능으로 하는 공공활동 공간.</td></tr>
  </tbody>
</table>
</div>

### 15 특수용지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>15</code></td><td>1급</td><td>특수용지</td><td>군사·외교·종교·보안·장례 및 문화재·역사유적 등 특수한 성격의 토지.</td></tr>
    <tr class="level-city"><td><code>1501</code></td><td>2급</td><td>군사시설용지</td><td>군사 목적에 직접 쓰는 시설 용지.</td></tr>
    <tr class="level-city"><td><code>1502</code></td><td>2급</td><td>대사관·영사관용지</td><td>중국 주재 외국 대사관·영사관, 국제기구 사무소와 부속시설의 토지.</td></tr>
    <tr class="level-city"><td><code>1503</code></td><td>2급</td><td>종교용지</td><td>종교활동 장소의 토지.</td></tr>
    <tr class="level-city"><td><code>1504</code></td><td>2급</td><td>문화재·역사유적용지</td><td>보호 가치가 있는 고유적·고건축·고분·석굴사·근현대 사적·기념건축 등의 토지. 다른 용도로 이미 사용되는 곳은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1505</code></td><td>2급</td><td>구금·교정시설용지</td><td>교도소·구치소·노동교양시설·마약재활시설 경계 안의 건설용지. 공안국 등 행정사무시설은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1506</code></td><td>2급</td><td>장례·묘지용지</td><td>장례식장·화장장·납골당·묘원·묘지의 토지.</td></tr>
    <tr class="level-city"><td><code>1507</code></td><td>2급</td><td>기타 특수용지</td><td>위 항목 이외의 특수건설용지. 국경항구·자연보호지의 관리·서비스시설을 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 16 향후 지정 유보 토지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>16</code></td><td>1급</td><td>향후 지정 유보 토지</td><td>국토공간계획으로 정한 도시·진·촌 범위 안에서 계획 용도가 아직 정해지지 않아 계획기간에 개발하지 않거나 특정 조건에서만 개발하는 토지.</td></tr>
  </tbody>
</table>
</div>

### 17 육지 수역

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>17</code></td><td>1급</td><td>육지 수역</td><td>육지 안의 하천·호수·빙하·상설 적설 등 자연 수역과 저수지·못·도랑 등 인공 육지 수역.</td></tr>
    <tr class="level-city"><td><code>1701</code></td><td>2급</td><td>하천 수면</td><td>자연 형성 또는 인공 굴착 하천의 평수위 해안선 사이 수면. 댐 뒤 저수지로 바뀐 하천 구간은 제외한다.</td></tr>
    <tr class="level-city"><td><code>1702</code></td><td>2급</td><td>호수 수면</td><td>자연적으로 형성된 집수지의 평수위 해안선에 둘러싸인 수면.</td></tr>
    <tr class="level-city"><td><code>1703</code></td><td>2급</td><td>저수지 수면</td><td>인공 저수지의 총 설계저수량이 10만m³ 이상이고 정상 저수위 해안선으로 둘러싸인 수면.</td></tr>
    <tr class="level-city"><td><code>1704</code></td><td>2급</td><td>못 수면</td><td>저수량 10만m³ 미만인 인공·자연 못의 평수위 해안선 안 수면. 양식못을 포함한다.</td></tr>
    <tr class="level-city"><td><code>1705</code></td><td>2급</td><td>도랑·수로</td><td>남부 폭 1.0m 이상, 북부 2.0m 이상으로 용수·배수·관개에 쓰는 인공 수로. 수로 바닥·제방·부속 방풍림·소형 펌프장을 포함한다.</td></tr>
    <tr class="level-city"><td><code>1706</code></td><td>2급</td><td>빙하·상설 적설</td><td>표면이 늘 얼음과 눈으로 덮인 토지.</td></tr>
  </tbody>
</table>
</div>

### 18 어업용 해역

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>18</code></td><td>1급</td><td>어업용 해역</td><td>어업자원 개발과 해양어업 생산에 쓰는 해역·무인도(농림목축용 섬 포함).</td></tr>
    <tr class="level-city"><td><code>1801</code></td><td>2급</td><td>어업기반시설용 해역</td><td>어선 정박·하역·피항과 중요 치어 번식에 쓰는 해역. 어항·접안교·제방·양식공장·관리인실·어항 수역·항로·취배수구와 부속시설이 사용하는 해역·무인도를 포함한다.</td></tr>
    <tr class="level-city"><td><code>1802</code></td><td>2급</td><td>증양식용 해역</td><td>양식 생산 또는 인공어초·반잠수식 플랫폼·양식선으로 증양식하는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>1803</code></td><td>2급</td><td>포획어장</td><td>적정 포획어업을 하는 해역.</td></tr>
    <tr class="level-city"><td><code>1804</code></td><td>2급</td><td>농림목축용 섬</td><td>농업·임업·목축 생산활동에 쓰는 무인도.</td></tr>
  </tbody>
</table>
</div>

### 19 공업·광업·통신용 해역

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>19</code></td><td>1급</td><td>공업·광업·통신용 해역</td><td>연안 공업생산·공업창고·해저케이블·관로 건설과 광산·에너지 개발에 쓰는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>1901</code></td><td>2급</td><td>공업용 해역</td><td>해수 종합이용·선박 제조·수리·수산물 가공·연안 원전·화력·석유화학 등 연안공업에 쓰는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>1902</code></td><td>2급</td><td>염전용 해역</td><td>염업 생산에 쓰는 해역. 염업부두·접안교·수역·취배수구·저수지·관로·증발지·결정지·소금 적치장·생산도로와 부속시설을 포함한다.</td></tr>
    <tr class="level-city"><td><code>1903</code></td><td>2급</td><td>고체광물용 해역</td><td>해사 및 기타 고체광물자원을 채굴하는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>1904</code></td><td>2급</td><td>석유·가스용 해역</td><td>석유·가스 자원을 채굴하는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>1905</code></td><td>2급</td><td>재생에너지용 해역</td><td>해상풍력·태양광·조류·파력 등 재생에너지를 이용하는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>1906</code></td><td>2급</td><td>해저케이블·관로용 해역</td><td>해저 통신 광케이블·전력케이블·송수관 등 관형 시설을 매설·가설하는 해역.</td></tr>
  </tbody>
</table>
</div>

### 20 교통운수용 해역

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>20</code></td><td>1급</td><td>교통운수용 해역</td><td>항만·해운·도로·교량·공항 등 교통건설에 쓰는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>2001</code></td><td>2급</td><td>항만용 해역</td><td>선박 정박·하역·피항·조선에 쓰는 해역. 부두·접안교·플랫폼·항만수역·제방·야적장·철도·도로 환적장과 부속시설을 포함한다.</td></tr>
    <tr class="level-city"><td><code>2002</code></td><td>2급</td><td>해운용 해역</td><td>선박 항행·조석 대기·정박·합동검사·피항·해상 환적에 쓰는 해역.</td></tr>
    <tr class="level-city"><td><code>2003</code></td><td>2급</td><td>도로·교량·터널용 해역</td><td>육지·섬 연결 도로·교량 및 해저터널 건설에 쓰는 해역. 해상교량·연안도로·해저터널과 부속시설을 포함한다.</td></tr>
    <tr class="level-city"><td><code>2004</code></td><td>2급</td><td>공항용 해역</td><td>해상공항과 부속시설 건설에 쓰는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>2005</code></td><td>2급</td><td>기타 교통운수용 해역</td><td>항만·해운·도로·교량·해상공항 이외의 교통운수용 해역. 석유·가스 채굴용 육지·섬 연결도로와 잔교는 제외한다.</td></tr>
  </tbody>
</table>
</div>

### 21 유휴·레저용 해역

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>21</code></td><td>1급</td><td>유휴·레저용 해역</td><td>연안·해상 관광자원 개발과 해상 레저활동에 쓰는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>2101</code></td><td>2급</td><td>경관관광용 해역</td><td>연안·해상 관광자원을 개발하는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>2102</code></td><td>2급</td><td>문화·체육·레저오락용 해역</td><td>관광지 개발과 해상 문화·체육·오락시설 건설에 쓰는 해역. 해수욕장·유원지·놀이시설을 포함한다.</td></tr>
  </tbody>
</table>
</div>

### 22 특수용 해역

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>22</code></td><td>1급</td><td>특수용 해역</td><td>군사·과학연구·교육·해양보호복원·해안방호·오염물 배출·폐기물 투기·수중문화유산 등에 쓰는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>2201</code></td><td>2급</td><td>군사용 해역</td><td>군사시설 건설과 군사활동에 쓰는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>2202</code></td><td>2급</td><td>과학연구·교육용 해역</td><td>과학연구·실험·교육활동에 전용하는 해역·무인도.</td></tr>
    <tr class="level-city"><td><code>2203</code></td><td>2급</td><td>해양보호복원·해안방호공사용 해역</td><td>해양 관련 보호지와 생태복원사업, 해안방호공사에 쓰는 해역. 방파제·방조문·선박갑문·호안·인공방호림 등 파랑·연안류와 태풍·한파 등의 재해로부터 연안 하구의 수리·항행 안전을 지키는 시설과 부속관리시설을 포함한다.</td></tr>
    <tr class="level-city"><td><code>2204</code></td><td>2급</td><td>오염배출·투기용 해역</td><td>하수 배출과 폐기물 투기에 쓰는 해역.</td></tr>
    <tr class="level-city"><td><code>2205</code></td><td>2급</td><td>수중문화재 보호용 해역</td><td>각종 수중문화재와 문화유산의 발굴·보호에 쓰는 해역.</td></tr>
    <tr class="level-city"><td><code>2206</code></td><td>2급</td><td>기타 특수용 해역</td><td>군사·과학연구·교육·해양보호복원·해안방호·오염배출·투기·수중문화유산 보호 이외의 특수 이용 해역·섬.</td></tr>
  </tbody>
</table>
</div>

### 23 기타 토지

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>23</code></td><td>1급</td><td>기타 토지</td><td>위 분류 이외의 토지. 염알칼리토·모래땅·나지·암석자갈지 등 식생이 희박한 자연 황무지와 유휴지·후보 경작지·논두렁을 포함한다.</td></tr>
    <tr class="level-city"><td><code>2301</code></td><td>2급</td><td>유휴지</td><td>도시·진·촌 안에서 아직 사용하지 않은 건설용지. 국토조사·모니터링에만 사용한다.</td></tr>
    <tr class="level-city"><td><code>2302</code></td><td>2급</td><td>후보 경작지</td><td>현재 황초지이며 보충 경작지로 개발할 수 있는 토지.</td></tr>
    <tr class="level-city"><td><code>2303</code></td><td>2급</td><td>논두렁</td><td>계단식 논·경사지 경작지의 물막이·사면보호용 두렁. 남부 폭 1.0m 이상, 북부 2.0m 이상.</td></tr>
    <tr class="level-city"><td><code>2304</code></td><td>2급</td><td>염알칼리토</td><td>표층에 염·알칼리가 축적되고 천연 내염식물이 자라며 식생 피복률이 5% 이하인 토지. 늪지·습지초지는 제외한다.</td></tr>
    <tr class="level-city"><td><code>2305</code></td><td>2급</td><td>모래땅</td><td>표면이 모래로 덮이고 식생 피복률이 5% 이하인 토지. 갯벌의 모래땅은 제외한다.</td></tr>
    <tr class="level-city"><td><code>2306</code></td><td>2급</td><td>나지</td><td>표면이 토질이고 식생 피복률이 5% 이하인 토지. 갯벌의 진흙벌은 제외한다.</td></tr>
    <tr class="level-city"><td><code>2307</code></td><td>2급</td><td>암석·자갈지</td><td>표면 암석·자갈의 피복면적이 70% 이상인 토지. 갯벌의 돌밭은 제외한다.</td></tr>
  </tbody>
</table>
</div>

### 24 기타 해역

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>단계</th><th>명칭</th><th>정의(부록 A)</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>24</code></td><td>1급</td><td>기타 해역</td><td>개발을 제한하거나 장기적인 발전을 위해 보전해야 하는 해역·무인도.</td></tr>
  </tbody>
</table>
</div>

## 5. 도시·진·촌 및 공업·광업 용지(표 2.2)

통계상 도시·농촌 정착지, 독립 정착지, 그리고 정착지 밖의 공업·광업·국방·경관·역사 관련 기업·사업 단위의 용지는 다음 표에 따라 별도로 집계합니다(도시·진·촌 내부에서 아직 건설되지 않은 토지는 먼저 표 2.1의 조사 지목에 따라 조사한 뒤 해당 도시·건제진·촌의 용지 통계에 편입합니다).

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>명칭</th></tr>
  </thead>
  <tbody>
    <tr><td><code>20</code></td><td>도시·진·촌 및 공업·광업 용지</td></tr>
    <tr><td><code>201</code></td><td>도시용지</td></tr>
    <tr><td><code>202</code></td><td>건제진 용지</td></tr>
    <tr><td><code>203</code></td><td>촌락용지</td></tr>
    <tr><td><code>204</code></td><td>광산·염전 용지</td></tr>
    <tr><td><code>205</code></td><td>경관·특수용지</td></tr>
  </tbody>
</table>
</div>

여기의 `20`과 표 2.1의 `20 교통운수용 해역`은 서로 다른 두 표에 속하므로 혼동하지 마세요.

## 6. 지하 공간 용도(표 2.3)

지하 공간의 용도는 표 2.1 코드 앞에 **`UG`**를 붙이고 ‘용지’라는 말을 빼서 표시합니다. 예를 들어 지하 도시철도교통은 `UG1206 도시철도교통`으로 씁니다. 표 2.1에 없는 지하 용도는 다음 표로 보충합니다.

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>명칭</th></tr>
  </thead>
  <tbody>
    <tr><td><code>UG12</code></td><td>지하 교통시설</td></tr>
    <tr><td><code>UG1210</code></td><td>지하 보행통로</td></tr>
    <tr><td><code>UG13</code></td><td>지하 공공시설</td></tr>
    <tr><td><code>UG1314</code></td><td>지하 시정관선</td></tr>
    <tr><td><code>UG1315</code></td><td>지하 시정 공동구</td></tr>
    <tr><td><code>UG25</code></td><td>지하 민방공시설</td></tr>
    <tr><td><code>UG26</code></td><td>기타 지하시설</td></tr>
  </tbody>
</table>
</div>

## 7. 토지관리법의 “세 가지 큰 범주”와의 대응(부록 C)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>큰 범주</th><th>포함되는 토지·해역 이용 분류</th></tr>
  </thead>
  <tbody>
    <tr><td>농용지</td><td>01 경작지, 02 과수·원예지, 03 임지, 04 초지, 06 농업시설 건설용지(모두 모든 2급 분류를 포함); 05 습지 중 0501 산림습지, 0502 관목습지, 0503 습지초지, 0507 맹그로브지; 17 육지 수역 중 1703 저수지 수면, 1704 못 수면, 1705 도랑·수로; 23 기타 토지 중 2302 논두렁</td></tr>
    <tr><td>건설용지</td><td>도시·진·촌 및 공업·광업 용지(5절 참조); 12 교통운수용지 중 1201 철도용지, 1202 도로용지, 1203 공항용지, 1204 항만·부두용지, 1205 관로운수용지, 1206 도시철도교통용지; 13 공공시설용지 중 1311 수리시설용지</td></tr>
    <tr><td>미이용지</td><td>위 항목 이외의 모든 육지 분류</td></tr>
  </tbody>
</table>
</div>

> 주: 부록 C 원표는 ‘23 기타 토지’ 아래에 ‘2302 논두렁’을 싣고 있지만, 표 2.1에서 논두렁의 코드는 `2303`이고 `2302`는 후보 경작지입니다. 이 페이지는 원표의 기재를 그대로 재현했으므로 실제로 사용할 때는 표 2.1의 코드를 따르고 관계 기관이 발표하는 정정 사항을 확인하세요.

## 8. 습지보호법과의 대응(부록 D)

습지보호법이 정하는 습지에는 **05 습지의 2급 분류 7개 전체**, 17 육지 수역 중 1701 하천 수면, 1702 호수 수면, 1703 저수지 수면, 1704 못 수면(양식못 제외), 1705 도랑·수로, 그리고 얕은 바다 수역(저조 때 수심이 6m 이하인 영구 수역)이 포함됩니다. 논과 양식에 이용되는 인공 수역 및 갯벌은 습지로 보지 않습니다.

## 자주 묻는 질문

<details>
<summary>이 분류와 GB/T 21010 현행 토지이용 분류는 어떤 관계인가요?</summary>

토지·해역 이용 분류는 토지이용현황 분류, 도시·농촌 용지 분류, 해역 이용 분류를 통합한 것으로, 현재 국토조사·국토공간계획·용도관리는 모두 이 분류를 따릅니다. GB/T 21010—2017은 여전히 유효한 국가표준이며, 제3차 전국 국토조사의 작업 분류는 이를 바탕으로 작성되었습니다. 두 분류의 대응 관계는 지침 부록 F에 제시되어 있습니다. 원문 표준은 [토지이용현황 분류(GB/T 21010—2017)](/downloads/gbt-21010-2017)에서 내려받을 수 있습니다.

</details>

<details>
<summary>2023 공식판과 2020 시범판은 어떻게 다른가요?</summary>

공식판은 3년의 시범 운영과 조사·모니터링, ‘三区三线’ 획정, 경작지 보호, 토지·해역 이용 심사·허가 관리의 필요에 따라 개정되었으며 일부 지목이 추가·조정되었습니다(2급 분류는 시범판의 106개에서 113개로 늘었습니다). 두 판본은 3급 분류를 세는 기준이 다르므로 수량을 직접 비교할 수 없습니다. 시범판에 따라 이미 작성한 성과는 공식판과 대조하여 지목별로 코드를 확인하세요.

</details>

<details>
<summary>계획 지도에는 어느 단계의 분류를 사용해야 하나요?</summary>

국토공간 총괄계획은 원칙적으로 1급을 사용하고 2급까지 세분할 수 있습니다. 공간 이용과 관련된 상세계획과 시·현 전문계획은 원칙적으로 2급·3급을 사용합니다.

</details>

<details>
<summary>코드를 직접 더 세분할 수 있나요?</summary>

예. 지침 2.4절은 필요할 때 시행세칙으로 기존 분류를 더 세분할 수 있도록 합니다. 단, 세분 분류의 코드와 명칭은 지침의 세분 규칙에 맞아야 하며 기존 코드와 충돌해서는 안 됩니다.

</details>

<details>
<summary>“향후 지정 유보 토지”란 무엇인가요?</summary>

국토공간계획으로 정한 도시·진·촌 경계 안에서 계획 용도가 아직 결정되지 않아 계획기간에는 개발하지 않거나 특정 조건에서만 개발하는 토지입니다. 코드는 `16`이며 하위 분류가 없습니다.

</details>

## 9. 출처와 추가 자료

- 원문: 자연자원부 《국토공간 조사·계획·용도관리 토지·해역 이용 분류 지침》(자연자원발〔2023〕234호), [중국 정부 웹사이트 발표 페이지](https://www.gov.cn/zhengce/zhengceku/202311/content_6917279.htm)(중국어). 이 페이지의 표는 공식 문서에서 항목별로 추출해 정리했으며 정의는 부록 A의 문구를 그대로 번역했습니다. 차이가 있으면 원문을 우선하세요.
- 관련 표준: [제3차 전국 국토조사 기술규정(TD/T 1055—2019)](/downloads/tdt-1055-2019), [토지이용현황 분류(GB/T 21010—2017)](/downloads/gbt-21010-2017).
- 각 지역의 국토공간 총괄계획 문서와 도서는 [자료 다운로드](/downloads)에서 도시명으로 검색할 수 있습니다.

## 지리 코드 조회 시리즈

- [행정구역 코드 전체표](/learn/china-admin-division-codes)
- [신분증 앞 6자리 지역 코드 대조표](/learn/id-card-region-codes)
- [34개 성급 행정구역 한눈에 보기](/learn/china-provinces-overview)
- [전국 차량 번호판 코드 대조표](/learn/china-license-plate-codes)
- [전국 전화 지역번호표](/learn/china-telephone-area-codes)
- [전국 우편번호표](/learn/china-postal-codes)
- [일본 우편번호표](/learn/japan-postal-codes)
- [전국 공항 3자리／4자리 코드](/learn/china-airport-codes)
- [세계 국가·지역 코드(ISO 3166)](/learn/iso-3166-country-codes)
- [중국에서 자주 쓰는 좌표계 EPSG 코드](/learn/china-epsg-codes)
- [가우스-크뤼거 구역 번호 대조표](/learn/gauss-kruger-zone-table)
- [하천 국가표준 코드](/learn/china-river-codes)
