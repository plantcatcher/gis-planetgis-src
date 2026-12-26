---
slug: china-admin-division-codes
title: "중국 행정구역 코드 조회(2025–2026 최신): 전국 성·시·현 6자리 코드 전체 표"
summary: "전국 현급 이상 행정구역의 6자리 코드 전체 표(3,214건, 2026년 기준)로, GB/T 2260과 민정부 최신 공표 자료를 바탕으로 정리했으며 코드나 명칭으로 즉시 검색할 수 있습니다. 앞 두 자리 성, 가운데 두 자리 지급, 뒤 두 자리 현급이라는 코드 편성 규칙을 설명하고, 성급별 지급·현급 수 통계, 2016년 이후 코드 변경 대조, GIS 데이터 연결 시 활용법을 덧붙입니다."
date: 2026-09-20
updated: 2026-11-15
category: Geography Basics
subject: Human Geography
tags: 행정구역 코드, GB/T 2260, 주민등록번호 앞 6자리, 지오코딩, GIS 데이터, 도시 코드, 민정부
tableSearch: true
tableSearchPlaceholder: "코드 또는 지명을 입력하세요. 예: 440300 / 선전 / 난산"
---

> 데이터 갱신: **2026-11-15**. 현행 코드는 민정부 / 국가지명정보 데이터베이스가 공표한 **2025년 현급 이상 행정구역 코드**(2025년 12월 31일 기준)를 토대로 하며, 2026년에 새로 공표된 천링현과 차오후시를 보충했습니다. 페이지 상단의 검색창은 코드나 명칭으로 즉시 필터링을 지원하며, 예를 들어 `440300` 또는 `선전`을 입력해 보세요.
>
> 🗺️ 같은 코드표의 지도 버전: → [행정구역 코드 지도](/maps/cn-adcode), 지급시를 클릭하면 관할 현급 코드를 볼 수 있고, 코드나 지명 검색도 지원합니다.

## 1. 이것은 무엇인가

「행정구역 코드」는 국가가 각 성급·지급·현급 행정구역에 부여한 **고유한 6자리 숫자 식별자**입니다. 편성 규칙은 국가표준 **GB/T 2260《중화인민공화국 행정구역 코드》**에서 나오며, 구체적인 코드는 민정부가 매년 갱신하여 공표합니다.

용도가 아주 많습니다:
- **주민등록번호 앞 6자리**는 최초 발급 당시 호적이 있던 현급 행정구역 코드입니다. 자세한 내용은 [주민등록번호 앞 6자리 지역 코드 대조(역년 구코드 포함)](/learn/id-card-region-codes)를 참고하세요;
- 통계 연감, 인구센서스, 행정 시스템 모두 이를 지역 기본 키로 사용합니다;
- GIS에서 엑셀 통계표와 행정구역 벡터 데이터를 연결할 때 가장 안전한 필드가 바로 이것이며, 지명 매칭보다 훨씬 신뢰할 수 있습니다. 지명은 중복될 수 있지만(전국에 「차오양구」「구러우구」가 여러 개 있습니다) 코드는 겹치지 않습니다.

## 2. 6자리 코드를 읽는 법

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>위치</th><th>의미</th><th>값 편성 규칙</th><th>예시</th></tr>
  </thead>
  <tbody>
    <tr><td>1–2번째 자리</td><td>성급 행정구역</td><td>대권역별 구분: 1 화북, 2 동북, 3 화동, 4 중남, 5 서남, 6 서북; 71 타이완, 81 홍콩, 82 마카오</td><td><code>44</code> 광둥성</td></tr>
    <tr><td>3–4번째 자리</td><td>지급 행정구역</td><td>01–20, 51–70은 보통 지급시; 21–50은 지구·자치주·맹; 90은 성(자치구) 직할 현급 행정구역</td><td><code>4403</code> 선전시</td></tr>
    <tr><td>5–6번째 자리</td><td>현급 행정구역</td><td>01–20은 보통 시할구; 21–80은 현·자치현·기 등; 81–99는 현급시</td><td><code>440304</code> 푸톈구</td></tr>
  </tbody>
</table>
</div>

읽는 요령: **`0000`으로 끝나면 성, `00`으로 끝나면 지급, 나머지는 현급**입니다. 예를 들어 `440300` 선전시 = `44` 광둥 + `03` 선전 + `00`; `440304` 푸톈구 = `44` + `03` + `04`입니다.

자주 걸리는 함정이 몇 가지 있습니다:
- **직할시에는 지급 단계가 없습니다**. 베이징, 톈진, 상하이, 충칭의 구·현은 성급 아래에 바로 붙으며, 코드 3–4번째 자리는 `01`(시할구) 또는 `02`(현, 현재는 충칭에만 남아 있음)입니다.
- **성 직할 현급 행정구역은 `90`을 씁니다**. 후베이의 셴타오 `429004`, 허난의 지위안 `419001`, 신장 병단의 각 시 `6590xx` 등은 어떤 지급시에도 속하지 않습니다.
- **값 편성 규칙에는 예외가 있습니다**. 충칭의 구는 이미 `500157`(량장신구)까지 나와 01–20 범위를 넘어섰습니다. 유형 판단은 이름과 민정부 공표를 기준으로 하고 숫자만 보지 마세요.
- **민정부 코드표는 「시할구」 자리 표시 코드**(예: `110100`)를 싣지 않으며, 이 표에도 넣지 않습니다. 일부 구자료나 통계용 코드에는 나타납니다.

## 3. 전국 현급 이상 행정구역 통계

이번 갱신 기준으로 전국에는 **성급 34개, 지급 333개, 현급 2,847개** 행정구역 단위가 있습니다(이 표에 수록된 코드는 3,214개):
- 지급: 지급시 293개, 지구 7개, 자치주 30개, 맹 3개;
- 현급: 시할구 976개, 현급시 398개, 현 1,302개, 자치현 117개, 기 49개, 자치기 3개, 특구 1개, 산림구 1개.

<div data-lazy-table="0"></div>

## 4. 현행 코드 전체 표(성급 행정구역 순)

표의 열은 **코드 / 성급 / 지급 / 현급**입니다. 성급 행은 굵게, 지급 행은 조금 굵게 표시했으며, 직할시의 구·현은 「지급」 열에 「(직할)」로 표시합니다.

### 베이징시(110000)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급</th><th>지급</th><th>현급</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>110000</code></td><td>베이징시</td><td></td><td></td></tr>
    <tr><td><code>110101</code></td><td>베이징시</td><td>(직할)</td><td>둥청구</td></tr>
    <tr><td><code>110102</code></td><td>베이징시</td><td>(직할)</td><td>시청구</td></tr>
    <tr><td><code>110105</code></td><td>베이징시</td><td>(직할)</td><td>차오양구</td></tr>
    <tr><td><code>110106</code></td><td>베이징시</td><td>(직할)</td><td>펑타이구</td></tr>
    <tr><td><code>110107</code></td><td>베이징시</td><td>(직할)</td><td>스징산구</td></tr>
    <tr><td><code>110108</code></td><td>베이징시</td><td>(직할)</td><td>하이뎬구</td></tr>
    <tr><td><code>110109</code></td><td>베이징시</td><td>(직할)</td><td>먼터우거우구</td></tr>
    <tr><td><code>110111</code></td><td>베이징시</td><td>(직할)</td><td>팡산구</td></tr>
    <tr><td><code>110112</code></td><td>베이징시</td><td>(직할)</td><td>퉁저우구</td></tr>
    <tr><td><code>110113</code></td><td>베이징시</td><td>(직할)</td><td>순이구</td></tr>
    <tr><td><code>110114</code></td><td>베이징시</td><td>(직할)</td><td>창핑구</td></tr>
    <tr><td><code>110115</code></td><td>베이징시</td><td>(직할)</td><td>다싱구</td></tr>
    <tr><td><code>110116</code></td><td>베이징시</td><td>(직할)</td><td>화이러우구</td></tr>
    <tr><td><code>110117</code></td><td>베이징시</td><td>(직할)</td><td>핑구구</td></tr>
    <tr><td><code>110118</code></td><td>베이징시</td><td>(직할)</td><td>미윈구</td></tr>
    <tr><td><code>110119</code></td><td>베이징시</td><td>(직할)</td><td>옌칭구</td></tr>
  </tbody>
</table>
</div>

### 톈진시(120000)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급</th><th>지급</th><th>현급</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>120000</code></td><td>톈진시</td><td></td><td></td></tr>
    <tr><td><code>120101</code></td><td>톈진시</td><td>(직할)</td><td>허핑구</td></tr>
    <tr><td><code>120102</code></td><td>톈진시</td><td>(직할)</td><td>허둥구</td></tr>
    <tr><td><code>120103</code></td><td>톈진시</td><td>(직할)</td><td>허시구</td></tr>
    <tr><td><code>120104</code></td><td>톈진시</td><td>(직할)</td><td>난카이구</td></tr>
    <tr><td><code>120105</code></td><td>톈진시</td><td>(직할)</td><td>허베이구</td></tr>
    <tr><td><code>120106</code></td><td>톈진시</td><td>(직할)</td><td>훙차오구</td></tr>
    <tr><td><code>120110</code></td><td>톈진시</td><td>(직할)</td><td>둥리구</td></tr>
    <tr><td><code>120111</code></td><td>톈진시</td><td>(직할)</td><td>시칭구</td></tr>
    <tr><td><code>120112</code></td><td>톈진시</td><td>(직할)</td><td>진난구</td></tr>
    <tr><td><code>120113</code></td><td>톈진시</td><td>(직할)</td><td>베이천구</td></tr>
    <tr><td><code>120114</code></td><td>톈진시</td><td>(직할)</td><td>우칭구</td></tr>
    <tr><td><code>120115</code></td><td>톈진시</td><td>(직할)</td><td>바오디구</td></tr>
    <tr><td><code>120116</code></td><td>톈진시</td><td>(직할)</td><td>빈하이신구</td></tr>
    <tr><td><code>120117</code></td><td>톈진시</td><td>(직할)</td><td>닝허구</td></tr>
    <tr><td><code>120118</code></td><td>톈진시</td><td>(직할)</td><td>징하이구</td></tr>
    <tr><td><code>120119</code></td><td>톈진시</td><td>(직할)</td><td>지저우구</td></tr>
  </tbody>
</table>
</div>

### 허베이성(130000)

<div data-lazy-table="1"></div>

### 산시성(산서)(140000)

<div data-lazy-table="2"></div>

### 내몽골 자치구(150000)

<div data-lazy-table="3"></div>

### 랴오닝성(210000)

<div data-lazy-table="4"></div>

### 지린성(220000)

<div data-lazy-table="5"></div>

### 헤이룽장성(230000)

<div data-lazy-table="6"></div>

### 상하이시(310000)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급</th><th>지급</th><th>현급</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>310000</code></td><td>상하이시</td><td></td><td></td></tr>
    <tr><td><code>310101</code></td><td>상하이시</td><td>(직할)</td><td>황푸구</td></tr>
    <tr><td><code>310104</code></td><td>상하이시</td><td>(직할)</td><td>쉬후이구</td></tr>
    <tr><td><code>310105</code></td><td>상하이시</td><td>(직할)</td><td>창닝구</td></tr>
    <tr><td><code>310106</code></td><td>상하이시</td><td>(직할)</td><td>징안구</td></tr>
    <tr><td><code>310107</code></td><td>상하이시</td><td>(직할)</td><td>푸퉈구</td></tr>
    <tr><td><code>310109</code></td><td>상하이시</td><td>(직할)</td><td>훙커우구</td></tr>
    <tr><td><code>310110</code></td><td>상하이시</td><td>(직할)</td><td>양푸구</td></tr>
    <tr><td><code>310112</code></td><td>상하이시</td><td>(직할)</td><td>민항구</td></tr>
    <tr><td><code>310113</code></td><td>상하이시</td><td>(직할)</td><td>바오산구</td></tr>
    <tr><td><code>310114</code></td><td>상하이시</td><td>(직할)</td><td>자딩구</td></tr>
    <tr><td><code>310115</code></td><td>상하이시</td><td>(직할)</td><td>푸둥신구</td></tr>
    <tr><td><code>310116</code></td><td>상하이시</td><td>(직할)</td><td>진산구</td></tr>
    <tr><td><code>310117</code></td><td>상하이시</td><td>(직할)</td><td>쑹장구</td></tr>
    <tr><td><code>310118</code></td><td>상하이시</td><td>(직할)</td><td>칭푸구</td></tr>
    <tr><td><code>310120</code></td><td>상하이시</td><td>(직할)</td><td>펑셴구</td></tr>
    <tr><td><code>310151</code></td><td>상하이시</td><td>(직할)</td><td>충밍구</td></tr>
  </tbody>
</table>
</div>

### 장쑤성(320000)

<div data-lazy-table="7"></div>

### 저장성(330000)

<div data-lazy-table="8"></div>

### 안후이성(340000)

<div data-lazy-table="9"></div>

### 푸젠성(350000)

<div data-lazy-table="10"></div>

### 장시성(360000)

<div data-lazy-table="11"></div>

### 산둥성(370000)

<div data-lazy-table="12"></div>

### 허난성(410000)

<div data-lazy-table="13"></div>

### 후베이성(420000)

<div data-lazy-table="14"></div>

### 후난성(430000)

<div data-lazy-table="15"></div>

### 광둥성(440000)

<div data-lazy-table="16"></div>

### 광시 좡족 자치구(450000)

<div data-lazy-table="17"></div>

### 하이난성(460000)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급</th><th>지급</th><th>현급</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>460000</code></td><td>하이난성</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>460100</code></td><td>하이난성</td><td>하이커우시</td><td></td></tr>
    <tr><td><code>460105</code></td><td>하이난성</td><td>하이커우시</td><td>슈잉구</td></tr>
    <tr><td><code>460106</code></td><td>하이난성</td><td>하이커우시</td><td>룽화구</td></tr>
    <tr><td><code>460107</code></td><td>하이난성</td><td>하이커우시</td><td>충산구</td></tr>
    <tr><td><code>460108</code></td><td>하이난성</td><td>하이커우시</td><td>메이란구</td></tr>
    <tr class="level-city"><td><code>460200</code></td><td>하이난성</td><td>싼야시</td><td></td></tr>
    <tr><td><code>460202</code></td><td>하이난성</td><td>싼야시</td><td>하이탕구</td></tr>
    <tr><td><code>460203</code></td><td>하이난성</td><td>싼야시</td><td>지양구</td></tr>
    <tr><td><code>460204</code></td><td>하이난성</td><td>싼야시</td><td>톈야구</td></tr>
    <tr><td><code>460205</code></td><td>하이난성</td><td>싼야시</td><td>야저우구</td></tr>
    <tr class="level-city"><td><code>460300</code></td><td>하이난성</td><td>싼사시</td><td></td></tr>
    <tr><td><code>460302</code></td><td>하이난성</td><td>싼사시</td><td>시사구</td></tr>
    <tr><td><code>460303</code></td><td>하이난성</td><td>싼사시</td><td>난사구</td></tr>
    <tr class="level-city"><td><code>460400</code></td><td>하이난성</td><td>단저우시</td><td></td></tr>
    <tr><td><code>469001</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>우즈산시</td></tr>
    <tr><td><code>469002</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>충하이시</td></tr>
    <tr><td><code>469005</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>원창시</td></tr>
    <tr><td><code>469006</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>완닝시</td></tr>
    <tr><td><code>469007</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>둥팡시</td></tr>
    <tr><td><code>469021</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>딩안현</td></tr>
    <tr><td><code>469022</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>툰창현</td></tr>
    <tr><td><code>469023</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>청마이현</td></tr>
    <tr><td><code>469024</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>린가오현</td></tr>
    <tr><td><code>469025</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>바이사 리족 자치현</td></tr>
    <tr><td><code>469026</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>창장 리족 자치현</td></tr>
    <tr><td><code>469027</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>러둥 리족 자치현</td></tr>
    <tr><td><code>469028</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>링수이 리족 자치현</td></tr>
    <tr><td><code>469029</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>바오팅 리족 먀오족 자치현</td></tr>
    <tr><td><code>469030</code></td><td>하이난성</td><td>성 직할 현급 행정구역</td><td>충중 리족 먀오족 자치현</td></tr>
  </tbody>
</table>
</div>

### 충칭시(500000)

<div data-lazy-table="18"></div>

### 쓰촨성(510000)

<div data-lazy-table="19"></div>

### 구이저우성(520000)

<div data-lazy-table="20"></div>

### 윈난성(530000)

<div data-lazy-table="21"></div>

### 티베트 자치구(540000)

<div data-lazy-table="22"></div>

### 산시성(섬서)(610000)

<div data-lazy-table="23"></div>

### 간쑤성(620000)

<div data-lazy-table="24"></div>

### 칭하이성(630000)

<div data-lazy-table="25"></div>

### 닝샤 후이족 자치구(640000)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급</th><th>지급</th><th>현급</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>640000</code></td><td>닝샤 후이족 자치구</td><td></td><td></td></tr>
    <tr class="level-city"><td><code>640100</code></td><td>닝샤 후이족 자치구</td><td>인촨시</td><td></td></tr>
    <tr><td><code>640104</code></td><td>닝샤 후이족 자치구</td><td>인촨시</td><td>싱칭구</td></tr>
    <tr><td><code>640105</code></td><td>닝샤 후이족 자치구</td><td>인촨시</td><td>시샤구</td></tr>
    <tr><td><code>640106</code></td><td>닝샤 후이족 자치구</td><td>인촨시</td><td>진펑구</td></tr>
    <tr><td><code>640121</code></td><td>닝샤 후이족 자치구</td><td>인촨시</td><td>융닝현</td></tr>
    <tr><td><code>640122</code></td><td>닝샤 후이족 자치구</td><td>인촨시</td><td>하란현</td></tr>
    <tr><td><code>640181</code></td><td>닝샤 후이족 자치구</td><td>인촨시</td><td>링우시</td></tr>
    <tr class="level-city"><td><code>640200</code></td><td>닝샤 후이족 자치구</td><td>스쭈이산시</td><td></td></tr>
    <tr><td><code>640202</code></td><td>닝샤 후이족 자치구</td><td>스쭈이산시</td><td>다우커우구</td></tr>
    <tr><td><code>640205</code></td><td>닝샤 후이족 자치구</td><td>스쭈이산시</td><td>후이눙구</td></tr>
    <tr><td><code>640221</code></td><td>닝샤 후이족 자치구</td><td>스쭈이산시</td><td>핑뤄현</td></tr>
    <tr class="level-city"><td><code>640300</code></td><td>닝샤 후이족 자치구</td><td>우중시</td><td></td></tr>
    <tr><td><code>640302</code></td><td>닝샤 후이족 자치구</td><td>우중시</td><td>리퉁구</td></tr>
    <tr><td><code>640303</code></td><td>닝샤 후이족 자치구</td><td>우중시</td><td>훙쓰바오구</td></tr>
    <tr><td><code>640323</code></td><td>닝샤 후이족 자치구</td><td>우중시</td><td>옌츠현</td></tr>
    <tr><td><code>640324</code></td><td>닝샤 후이족 자치구</td><td>우중시</td><td>퉁신현</td></tr>
    <tr><td><code>640381</code></td><td>닝샤 후이족 자치구</td><td>우중시</td><td>칭퉁샤시</td></tr>
    <tr class="level-city"><td><code>640400</code></td><td>닝샤 후이족 자치구</td><td>구위안시</td><td></td></tr>
    <tr><td><code>640402</code></td><td>닝샤 후이족 자치구</td><td>구위안시</td><td>위안저우구</td></tr>
    <tr><td><code>640422</code></td><td>닝샤 후이족 자치구</td><td>구위안시</td><td>시지현</td></tr>
    <tr><td><code>640423</code></td><td>닝샤 후이족 자치구</td><td>구위안시</td><td>룽더현</td></tr>
    <tr><td><code>640424</code></td><td>닝샤 후이족 자치구</td><td>구위안시</td><td>징위안현</td></tr>
    <tr><td><code>640425</code></td><td>닝샤 후이족 자치구</td><td>구위안시</td><td>펑양현</td></tr>
    <tr class="level-city"><td><code>640500</code></td><td>닝샤 후이족 자치구</td><td>중웨이시</td><td></td></tr>
    <tr><td><code>640502</code></td><td>닝샤 후이족 자치구</td><td>중웨이시</td><td>사포터우구</td></tr>
    <tr><td><code>640521</code></td><td>닝샤 후이족 자치구</td><td>중웨이시</td><td>중닝현</td></tr>
    <tr><td><code>640522</code></td><td>닝샤 후이족 자치구</td><td>중웨이시</td><td>하이위안현</td></tr>
  </tbody>
</table>
</div>

### 신장 위구르 자치구(650000)

<div data-lazy-table="26"></div>

### 타이완성(710000)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급</th><th>지급</th><th>현급</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>710000</code></td><td>타이완성</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

### 홍콩 특별행정구(810000)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급</th><th>지급</th><th>현급</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>810000</code></td><td>홍콩 특별행정구</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

### 마카오 특별행정구(820000)

<div class="admin-table-wrapper">
<table>
  <thead>
    <tr><th>코드</th><th>성급</th><th>지급</th><th>현급</th></tr>
  </thead>
  <tbody>
    <tr class="level-prov"><td><code>820000</code></td><td>마카오 특별행정구</td><td></td><td></td></tr>
  </tbody>
</table>
</div>

## 5. 최근 코드 변경(2016년 이후)

행정구역이 조정되면 구코드는 폐지되고 관할 범위가 새 코드에 편입됩니다. 아래 표는 2016년 이후 폐지되거나 개칭된 184건의 기록과 2026년 신설 코드를 나열하여 구자료를 대조하기 쉽게 했습니다. 1981년 이후의 **전체 역사 코드**는 [주민등록번호 앞 6자리 지역 코드 대조](/learn/id-card-region-codes)를 참고하세요.

<div data-lazy-table="27"></div>

## 6. GIS에서 어떻게 쓰나

1. **통계표를 벡터에 연결**: 코드 열을 반드시 **텍스트형**으로 통일한 뒤 연결(Join)하세요. 그렇지 않으면 엑셀이 `110101`을 숫자로 처리하고 일부 소프트웨어는 `110101.0`으로 채웁니다.
2. **상위 코드만 취하기**: 현급 코드의 앞 4자리에 `00`을 붙이면 지급 코드, 앞 2자리에 `0000`을 붙이면 성급 코드가 되어 계층 집계에 바로 쓸 수 있습니다.
3. **구자료는 버전을 맞추기**: 2016년 데이터를 2025년 코드로 연결하면 수백 건이 맞지 않습니다. 먼저 5절의 변경 표로 구코드를 새 코드에 매핑한 뒤 연결하세요.
4. 함께 쓸 벡터 데이터가 필요하면 [전국 행정구역 벡터 점 데이터(성 / 시 / 현 / 향 4급)](/downloads/xzqh-point)를 내려받거나 [행정구역 경계 다운로드 도구](/tools/boundary)로 경계를 직접 받으세요.
5. **찾으면서 위치 보기**: 같은 코드표의 지도 버전은 [행정구역 코드 지도](/maps/cn-adcode)에 있습니다. 지급시를 클릭하면 관할 현급 경계가 펼쳐지고, 코드나 지명을 검색하면 해당 위치로 바로 이동합니다.

## 자주 묻는 질문 FAQ

<details>
<summary>Q: 행정구역 코드는 우편번호, 전화 지역번호와 같은 것인가요?</summary>

아니요. 행정구역 코드는 6자리 순수 숫자로 민정부가 GB/T 2260에 따라 편성합니다. 우편번호도 6자리지만 우정 부문이 배달망에 따라 편성하므로 두 숫자는 같지 않습니다. 전화 지역번호는 3–4자리로 공업정보화부가 통신망에 따라 편성하며, [전국 전화 지역번호 표](/learn/china-telephone-area-codes)를 참고하세요.

</details>

<details>
<summary>Q: 주민등록번호 앞 6자리로 해당 지역을 찾을 수 없는데, 번호에 문제가 있나요?</summary>

대부분의 경우 아닙니다. 주민등록번호 주소 코드는 **최초 발급 당시**의 현급 코드이며, 이후 행정구역이 조정되어도 번호는 바뀌지 않으므로 오래된 신분증은 이미 폐지된 구코드를 쓰는 경우가 많습니다. [주민등록번호 앞 6자리 지역 코드 대조](/learn/id-card-region-codes)에서 1981년 이후의 역사 코드를 찾아보세요.

</details>

<details>
<summary>Q: 행정구역 코드는 얼마나 자주 갱신되나요?</summary>

민정부는 매년 현급 이상 행정구역 코드를 공표하며, 행정구역이 조정될 때(현을 구로 전환, 새 현 설치, 지급시 개칭 등) 해당 코드가 신설되거나 폐지됩니다. 데이터 연결 시 어떤 해의 코드인지 반드시 확인하세요.

</details>

<details>
<summary>Q: 통계용 행정구역 코드는 왜 12자리인가요?</summary>

국가통계국의 「통계용 행정구역 및 도농 구분 코드」는 6자리 행정구역 코드 뒤에 향급 3자리, 촌급 3자리를 더해 모두 12자리이며, 인구센서스와 표본조사에 씁니다. 앞 6자리는 민정부 현급 코드와 대체로 일치하지만, 일부 개발구·신구 등 통계 단위는 따로 코드를 부여합니다.

</details>

<details>
<summary>Q: 타이완, 홍콩, 마카오에도 하위 코드가 있나요?</summary>

민정부가 공표한 현급 이상 코드표에서 타이완성(`710000`), 홍콩 특별행정구(`810000`), 마카오 특별행정구(`820000`)는 성급 코드만 있고 하위 코드가 없으며, 이 표도 같은 방식입니다.

</details>

## 7. 데이터 출처와 설명

- **현행 코드**: 민정부 「중화인민공화국 현급 이상 행정구역 코드」 및 국가지명정보 데이터베이스 2025년판을 오픈 데이터셋 [yescallop/areacodes](https://github.com/yescallop/areacodes)(CC0)에서 정리했으며, 2026년 신설된 천링현(`653132`)과 차오후시(`659013`)는 신장 위구르 자치구 인민정부 공고에 따라 보충했습니다.
- **검증**: 현급·지급 단위 수는 행정구역지명망이 공표한 2026년 전국 행정구역 통계(지급 333개, 현급 2,847개)와 일치합니다.
- **버전 설명**: 이 페이지의 구버전은 약 2016년 코드 스냅샷을 기반으로 했으며 2026-11-15에 현행 코드로 전면 갱신했습니다. 구코드는 삭제하지 않고 5절과 주민등록번호 앞 6자리 페이지의 역사 대조표에 넣었습니다.
- 행정구역 조정은 언제든 일어날 수 있으므로 공식 용도(호적, 공문, 법정 보고)는 [민정부 전국 행정구역 정보 조회 플랫폼](http://xzqh.mca.gov.cn/)을 기준으로 하세요.

## 지오코딩 빠른 조회 시리즈

- [주민등록번호 앞 6자리 지역 코드 대조](/learn/id-card-region-codes)
- [중국 34개 성급 행정구역 일람](/learn/china-provinces-overview)
- [전국 번호판 코드 대조표](/learn/china-license-plate-codes)
- [전국 번호판 코드 인터랙티브 지도](/maps/china-license-plate-codes)
- [전국 전화 지역번호 표](/learn/china-telephone-area-codes)
- [전국 우편번호 표](/learn/china-postal-codes)
- [일본 우편번호 표](/learn/japan-postal-codes)
- [전국 공항 3자리 / 4자리 코드](/learn/china-airport-codes)
- [세계 국가 및 지역 코드(ISO 3166)](/learn/iso-3166-country-codes)
- [중국 상용 좌표계 EPSG 코드](/learn/china-epsg-codes)
- [가우스-크뤼거 구역 번호 대조](/learn/gauss-kruger-zone-table)
- [토지·해역 이용 분류 코드표](/learn/land-sea-use-classification-codes)
- [하천 국가표준 코드](/learn/china-river-codes)
