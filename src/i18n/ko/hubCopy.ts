// 한국어 페이지 문구 모음: 국가 사실, 통화 안내, 환율 지도.

import type { CountriesHubCopy, CountryPageCopy } from '../countryCopy';
import type { CurrencyHubCopy, CurrencyDetailCopy } from '../currencyPageCopy';
import type { FxCopy } from '../fxCopy';

export const KO_COUNTRY_HUB: CountriesHubCopy = {
  metaTitle: '국가 사실 비교: 8개국의 수도, 인구, 면적과 지도 - 플래닛 캐처',
  metaDesc:
    '미국, 영국, 캐나다, 인도, 호주, 일본, 독일, 프랑스의 수도·인구·면적·인구밀도·통화를 비교하고, 각 국가의 사실 페이지와 인터랙티브 행정구역 지도, 자가 테스트를 확인해 보세요.',
  keywords: ['국가 사실', '국가 비교', '나라별 인구 면적', '국가 개요', '세계 국가 자료', '국가 정보'],
  kicker: '국가 사실 페이지',
  h1: '국가 사실: 8개국 비교',
  lead:
    '미국, 영국, 캐나다, 인도, 호주, 일본, 독일, 프랑스의 국가 정보 페이지입니다. 수도, 인구, 면적, 통화와 함께 삽입형 인터랙티브 지도, 4문항 자가 테스트, 나란히 보는 비교표를 제공합니다.',
  stats: ['8개국 국가 사실 페이지', '인구·면적·통화', '인터랙티브 행정구역 지도', '자가 테스트'],
  crumb: '국가 사실',
  schemaName: '국가 사실: 8개국 비교',
  schemaDesc: '주요 8개국의 사실 비교 페이지로, 국가 자료와 지도, 자가 테스트를 포함합니다.',
  introTitle: '각 국가 페이지에는 무엇이 있나요?',
  introParas: [
    '각 국가에는 별도의 페이지가 있습니다. 한눈에 보는 사실(수도, 인구, 면적, 통화, 언어, 정체, 행정구역, 최고점), 두 단락의 소개, 세 가지 흥미로운 사실, 삽입형 행정구역 지도, 4문항 자가 테스트가 담겨 있습니다.',
    '아래 비교표로 여덟 국가를 가로로 비교한 뒤, 궁금한 국가를 눌러 자세히 살펴보세요. 인구는 세계은행 2024년 추정치를 사용했으며, 면적은 통용되는 총면적 기준으로, 표에서 프랑스는 본토 면적으로 표시했습니다.',
  ],
  tableTitle: '여덟 국가 한눈에 비교',
  tableIntro:
    '인구는 세계은행 2024년 추정치, 면적은 제곱킬로미터, 인구밀도는 두 값을 나눈 값입니다. 국가 이름을 클릭하면 해당 사실 페이지로 이동합니다.',
  tableCols: ['국가', '수도', '인구(2024)', '면적(km²)', '인구밀도(명/km²)', '통화', '대륙'],
  tableNote:
    '표에서 프랑스의 면적은 본토 면적(551,695 km²)이며, 해외 영토를 포함하면 약 643,801 km²입니다. 국가는 인구가 많은 순으로 정렬했습니다.',
  currencyShort: {
    usa: '미국 달러(USD)',
    uk: '영국 파운드(GBP)',
    canada: '캐나다 달러(CAD)',
    india: '인도 루피(INR)',
    australia: '호주 달러(AUD)',
    japan: '일본 엔(JPY)',
    germany: '유로(EUR)',
    france: '유로(EUR)',
  },
  methodTitle: '데이터 출처와 수치 해석 방법',
  methodParas: [
    '인구: 세계은행 2024년 총인구 추정치를 천 단위 또는 십만 단위로 반올림했습니다. 이 출처 기준으로 인도는 약 14억 5천만 명, 미국은 약 3억 4천만 명입니다.',
    '면적: 제곱킬로미터 단위의 통용 총면적 기준(내륙 수면 포함)입니다. 프랑스는 본토 면적으로 표시했으며, 해외 지방을 포함한 전체 면적은 약 643,801 km²입니다.',
    '인구밀도: 인구 ÷ 면적을 계산한 뒤 정수로 반올림했으므로, 다른 면적이나 인구 기준을 쓰는 출처와 1~2명 차이가 날 수 있습니다.',
    '지도: 페이지에 삽입된 지도는 GADM 경계 데이터를 기반으로 한 사이트 자체 제작 인터랙티브 행정구역 지도입니다. 데이터 확인 시점은 2026년 12월이며, 과제에 인용할 때는 연도와 출처를 함께 적어 주세요.',
  ],
  faqTitle: '자주 묻는 질문',
  faqs: [
    {
      q: '왜 이 여덟 국가를 골랐나요?',
      a: '주요 영어권 시장인 미국, 영국, 캐나다, 호주, 인도와 세 개의 주요 경제국인 일본, 독일, 프랑스를 묶었습니다. 또한 이 여덟 국가 모두 사이트에 이미 공개된 인터랙티브 행정구역 지도가 있어 사실 페이지에 바로 삽입할 수 있습니다.',
    },
    {
      q: '여덟 국가 중 가장 큰 나라와 가장 작은 나라는?',
      a: '면적으로는 캐나다가 가장 크고(약 998만 km²), 영국이 가장 작습니다(243,610 km²). 인구로는 인도가 가장 많고(약 14억 5천만 명), 호주가 가장 적습니다(약 2,720만 명). 인구밀도가 가장 낮은 곳은 캐나다, 가장 높은 곳은 인도입니다.',
    },
    {
      q: '이 수치는 어디에서 나온 것인가요?',
      a: '인구는 세계은행 2024년 추정치이고, 면적은 각국 공식 자료와 유엔에서 쓰는 총면적 기준입니다. 수도, 통화, 언어, 정체, 행정구역은 각국 정부 자료와 통용되는 참고 문헌을 따랐습니다.',
    },
    {
      q: '인구밀도란 무슨 뜻인가요?',
      a: '인구밀도는 1제곱킬로미터당 평균 거주 인구, 즉 인구를 면적으로 나눈 값입니다. 어디까지나 평균일 뿐이라, 캐나다처럼 전체 밀도는 낮아도 대부분 사람이 미국 남부 국경 가까운 몇몇 도시에 몰려 살 수 있습니다.',
    },
    {
      q: '학생이 이 페이지를 과제에 써도 되나요?',
      a: '네. 각 페이지에는 사실 개요, 소개, 흥미로운 사실 세 가지, 지도, 자가 테스트, 자주 묻는 질문이 있습니다. 인용할 때 연도(2024년)와 출처(인구는 세계은행)를 밝히고, 학교의 인용 형식을 따라 주세요.',
    },
  ],
  relatedTitle: '더 많은 지리 자료',
  related: [
    {
      title: '지리 퀴즈 문제은행',
      desc: '해설과 함께 120문항, 그중 15문항은 국가와 인문 지리입니다.',
      to: '/geography-quiz',
      cta: '문제은행 열기',
    },
    {
      title: '세계 국기 퀴즈',
      desc: '국기만 보고 나라를 맞혀 보세요. 한 라운드 10문항입니다.',
      to: '/quiz/flags',
      cta: '국기 퀴즈 풀기',
    },
    {
      title: '세계 수도 퀴즈',
      desc: '세계 각국의 수도를 연습해 보세요.',
      to: '/quiz/capitals',
      cta: '수도 퀴즈 풀기',
    },
    {
      title: '인쇄 가능한 지리 학습지',
      desc: '국기 짝짓기, 수도 채우기, 대륙 분류와 정답 페이지.',
      to: '/worksheets',
      cta: '학습지 열기',
    },
    {
      title: '교사 자료',
      desc: '이 국가 페이지를 활용한 수업 활동과 5일 수업 계획.',
      to: '/teacher-resources',
      cta: '수업 활동 보기',
    },
    {
      title: '어린이 지리 교실',
      desc: '퀴즈, 학습지, 입문 글, 게임, 지도의 통합 안내 페이지.',
      to: '/geography-for-kids',
      cta: '안내 페이지로 이동',
    },
  ],
  cardCta: '사실 페이지 열기',
};

export const KO_COUNTRY_PAGE: CountryPageCopy = {
  factSheetTitle: '국가 사실 한눈에 보기',
  factLabels: {
    capital: '수도',
    population: '인구',
    area: '면적',
    currency: '통화',
    languages: '언어',
    government: '정체',
    divisions: '행정구역',
    highestPoint: '최고점',
    continent: '대륙',
  },
  factOrder: ['capital', 'population', 'area', 'currency', 'languages', 'government', 'divisions', 'highestPoint', 'continent'],
  aboutTitle: (name) => `${name} 소개`,
  didYouKnowTitle: '알고 계셨나요?',
  mapTitle: '행정구역 인터랙티브 지도',
  mapIntro:
    '아래 지도에서 아무 지역이나 클릭하면 그 지역의 중심지와 통계를 볼 수 있습니다. 더 많은 레이어와 공유 기능이 필요하면 아래 버튼으로 전체 화면 버전을 열어 보세요.',
  mapOpen: '전체 인터랙티브 지도 열기',
  mapIframeTitle: (name) => `${name} 행정구역 인터랙티브 지도`,
  quizTitle: (name) => `${name} 자가 테스트`,
  quizIntro: '위의 사실 페이지에서 답을 찾을 수 있는 4지선다 문제입니다. 선택지를 누르면 정답 여부와 이유를 바로 확인할 수 있습니다.',
  quizCorrect: '정답입니다!',
  quizIncorrect: '아쉬워요 —',
  quizReset: '다시 풀기',
  quizScore: (correct, total) => `${total}문항 중 ${correct}문항을 맞혔습니다.`,
  faqTitle: '자주 묻는 질문',
  relatedTitle: '관련 페이지',
  related: [
    { title: '8개국 비교', desc: '인구, 면적, 인구밀도, 통화를 나란히 보고 각 국가의 사실 페이지로 이동합니다.', to: '/countries', cta: '비교 페이지 열기' },
    { title: '지리 퀴즈 문제은행', desc: '해설과 함께 120문항, 그중 15문항은 국가와 인문 지리입니다.', to: '/geography-quiz', cta: '문제은행 열기' },
    { title: '세계 국기 퀴즈', desc: '한 라운드 10개 국기, 4지선다 또는 6지선다, 즉시 피드백.', to: '/quiz/flags', cta: '국기 퀴즈 풀기' },
    { title: '세계 수도 퀴즈', desc: '국가별로 수도를 연습하며 쉬움과 도전 모드가 있습니다.', to: '/quiz/capitals', cta: '수도 퀴즈 풀기' },
    { title: '인쇄 가능한 지리 학습지', desc: '국기 짝짓기, 수도 채우기, 대륙 분류와 정답 페이지.', to: '/worksheets', cta: '학습지 열기' },
    { title: '교사 자료', desc: '이 국가 페이지를 활용한 5분 수업 활동과 5일 수업 계획.', to: '/teacher-resources', cta: '수업 활동 보기' },
  ],
  compareCta: '전체 국가 사실',
  backHub: '어린이 지리 교실',
  flagAlt: (name) => `${name} 국기`,
};

export const KO_CURRENCY_HUB: CurrencyHubCopy = {
  metaTitle: '세계 통화 목록 – 145개 법정 통화 코드, 기호와 환율 | 플래닛 캐처',
  metaDesc:
    '전 세계 205개 국가와 지역에서 쓰는 145개 통화를 모았습니다. ISO 4217 코드, 통화 기호, 사용 국가, 발행 기관과 실시간 환율을 확인하고 세계 환율 지도에서 바로 환산해 보세요.',
  keywords: ['세계 통화 목록', '나라별 통화', '통화 코드', 'ISO 4217', '통화 기호', '법정 통화', '세계 화폐', '환율 지도'],
  crumbMap: '환율 지도',
  crumb: '세계 통화 목록',
  kicker: 'WORLD CURRENCIES · 통화 백과',
  h1: '세계 각국 통화 총람',
  lead:
    '미국 달러와 유로부터 태평양 프랑까지, 전 세계 205개 국가와 지역에서 사용하는 145개 통화를 정리했습니다. 각 통화에는 코드, 기호, 사용 범위, 발행 기관, 실시간 환율과 간편 환산 도구가 담긴 페이지가 있습니다.',
  stats: ['145개 통화', '205개 국가·지역', '실시간 참고 환율', '3개 언어 소개'],
  searchPlaceholder: '통화명, 코드 또는 국가 검색(예: 달러, JPY, 스위스)',
  searchAria: '세계 통화 검색',
  popularTitle: '자주 쓰는 통화',
  allTitle: '전체 통화(코드순)',
  cardCountries: (n) => `${n}개 국가·지역`,
  count: (shown, total) => `${total}개 통화 중 ${shown}개 표시`,
  emptySearch: '일치하는 통화가 없습니다. 통화 코드나 국가명을 입력해 보세요.',
  backToMap: '세계 환율 지도 열기',
  introTitle: '왜 통화별 소개 페이지가 있을까요?',
  introParas: [
    '모든 통화의 뒤에는 해당 국가나 지역의 경제, 중앙은행, 환율 제도가 있습니다. 국가가 아닌 통화 기준으로 정리하면 유로처럼 여러 나라가 함께 쓰는 통화의 중복 페이지를 피할 수 있고, 한 통화를 쓰는 모든 지역을 한곳에 모아 볼 수 있습니다.',
    '각 통화 페이지에는 ISO 4217 코드, 기호, 발행 기관, 보조 단위, 사용 국가와 지역, 실시간 환율표, 간편 환산 도구가 있으며, 인터랙티브 지도로 세계에서의 위치를 바로 확인할 수 있습니다.',
  ],
  faqTitle: '자주 묻는 질문',
  faqs: [
    {
      q: '세계에는 모두 몇 종류의 통화가 있나요?',
      a: '국제표준화기구 ISO 4217은 유통 중인 통화에 세 글자 코드를 부여합니다. 이 페이지는 전 세계 205개 국가와 지역의 실제 사용 현황을 바탕으로 145개 통화를 정리했습니다. 미국 달러, 유로, 중국 위안 같은 주요 통화는 물론 서아프리카 CFA 프랑, 동카리브 달러 같은 지역 공용 통화도 포함합니다.',
    },
    {
      q: '왜 여러 나라가 같은 통화를 쓰나요?',
      a: '통화 동맹(유로존, 동카리브 통화 동맹, 서아프리카와 중앙아프리카의 CFA 프랑 지역), 정치적 관계(리히텐슈타인이 스위스 프랑을 사용), 환율 안정 협정(파나마의 미국 달러 사용, 레소토와 나미비아의 남아프리카 공화국 란드 사용) 등이 흔한 이유입니다. 해당 통화의 사용 범위 항목에 모두 정리되어 있습니다.',
    },
    {
      q: '페이지의 환율은 실시간인가요?',
      a: '첫 화면에는 사이트와 함께 배포된 참고 스냅샷이 표시되며, 로딩 후 공개 환율 API를 함께 요청해 최신 참고 환율로 덮어씁니다. 모든 환산 결과는 참고용이며, 실제 거래는 은행이나 결제 기관의 고시 환율을 기준으로 하세요.',
    },
    {
      q: '통화 코드와 통화 기호는 어떻게 다른가요?',
      a: '통화 코드는 ISO 4217이 정한 세 글자로 USD, CNY, EUR처럼 주로 은행, 외환, 시스템 결제에 쓰입니다. 통화 기호는 일상에서 쓰는 짧은 표기로 $, ¥, € 등입니다. 기호는 여러 통화에서 겹칠 수 있으므로(여러 나라가 $를 사용) 국제적인 맥락에서는 통화 코드를 권장합니다.',
    },
  ],
  schemaName: '세계 각국 통화 총람 – 145개 법정 통화 소개',
  schemaDesc:
    '전 세계 205개 국가와 지역에서 쓰는 145개 통화의 ISO 4217 코드, 통화 기호, 사용 범위, 발행 기관과 실시간 환율을 제공합니다.',
};

export const KO_CURRENCY_DETAIL: CurrencyDetailCopy = {
  metaTitle: (name, code) => `${name}(${code}) 환율, 기호와 사용 국가 – 통화 소개 | 플래닛 캐처`,
  metaDesc: (name, code, n, list) =>
    `${name}(${code}) 통화 소개: 발행 기관, 기호, 보조 단위, 실시간 환율과 환산 도구 및 ${name}을(를) 사용하는 ${n}개 국가·지역(${list}).`,
  crumbMap: '환율 지도',
  crumbHub: '세계 통화 목록',
  kicker: '통화 정보 · ISO 4217',
  stats: {
    code: 'ISO 코드',
    symbol: '통화 기호',
    issuer: '발행 기관',
    minor: '보조 단위',
    digits: '소수 자릿수',
    users: '사용 국가·지역',
  },
  noMinor: '소수 보조 단위 없음',
  digitsValue: (n) => (n === 0 ? '0자리(정수)' : `${n}자리`),
  minorRatioValue: (ratio, minor) => `1 : ${ratio}(${minor})`,
  introTitle: (name) => `${name} 소개`,
  usageParagraph: (name, code, n, list) =>
    `현재 ${name}(${code})은(는) ${n}개 국가와 지역에서 법정 통화 또는 유통 통화로 사용되며, ${list} 등이 포함됩니다. 아래의 환율과 환산 도구는 이 통화를 기준으로 하며, 언제든 다른 통화로 바꿔 비교할 수 있습니다.`,
  usageTitle: (name) => `${name}을(를) 사용하는 국가와 지역`,
  usageLead: (n) => `총 ${n}개 국가·지역`,
  mapTitle: '사용 범위 지도',
  mapAria: (name) => `${name}의 전 세계 사용 범위 지도`,
  mapLegendUsed: '이 통화 사용',
  mapLegendOther: '기타 지역',
  converterTitle: (name) => `${name} 간편 환산`,
  converterLead: '금액을 입력하고 목표 통화를 선택하면 최신 참고 환율로 바로 환산해 드립니다.',
  converterAmount: '금액',
  converterAmountAria: (code) => `환산할 ${code} 금액 입력`,
  converterTo: '목표 통화',
  converterToAria: '목표 통화 선택',
  converterResult: '환산 결과',
  converterRateLine: (from, to, rate) => `1 ${from} = ${rate} ${to}`,
  converterInverseLine: (to, from, rate) => `1 ${to} = ${rate} ${from}`,
  enterAmount: '환산할 금액을 입력해 주세요',
  viewOnMap: '세계 환율 지도에서 보기',
  allCurrencies: '전체 145개 통화 보기',
  rateTitle: (name, code) => `${name}(${code}) 환율 목록`,
  rateLead: '아래 표는 이 통화 1단위를 주요 통화로 바꾼 금액과 역환율을 보여 줍니다. 페이지가 로드되면 최신 참고 환율로 자동 업데이트됩니다.',
  rateCol: '목표 통화',
  rateUpdated: (time) => `실시간 참고 환율 · ${time} 업데이트`,
  rateLoading: '실시간 환율을 가져오는 중…',
  rateError: (time) => `실시간 API를 현재 사용할 수 없어 내장 참고 스냅샷(${time})을 표시합니다`,
  refresh: '환율 새로고침',
  countriesTitle: '이 통화를 사용하는 국가와 지역',
  countriesLead: (n) => `총 ${n}개 국가·지역`,
  faqTitle: '자주 묻는 질문',
  faqQ1: (name, code) => `${name}(${code})은(는) 어느 국가와 지역의 통화인가요?`,
  faqA1: (name, code, n, list) =>
    `현재 ${n}개 국가와 지역이 ${name}(${code})을(를) 사용하며, ${list} 등이 포함됩니다. 어떤 곳은 ${name}을(를) 자국 또는 자체 지역의 법정 통화로 쓰고, 어떤 곳은 이웃 국가와 같은 통화를 공유합니다.`,
  faqQ2: (name) => `${name}의 통화 코드와 기호는 무엇인가요?`,
  faqA2: (name, code, symbol, digits) =>
    `${name}의 ISO 4217 코드는 ${code}이며, 일반적으로 쓰는 통화 기호는 ${symbol}입니다. 국제 통용 형식 기준 소수 자릿수는 ${digits}입니다.`,
  faqQ3: (name, targetName, targetCode) => `1 ${name}은(는) ${targetName}(${targetCode})로 얼마인가요?`,
  faqA3: (code, rate, targetCode) =>
    `페이지의 최신 참고 환율 기준으로 1 ${code} = ${rate} ${targetCode}입니다. 환율은 국제 시장에 따라 계속 변동하며, 페이지 데이터는 참고용이므로 실제 환전은 은행이나 결제 기관의 실시간 고시를 확인해 주세요.`,
  faqQ4: (name) => `${name}의 보조 단위는 무엇인가요?`,
  faqA4: (_name, minorText) => minorText,
  dataTitle: '데이터 출처와 환산 기준',
  dataText:
    '통화 코드, 기호, 소수 자릿수, 사용 국가는 ISO 4217과 공개 지리 자료를 바탕으로 정리했습니다. 환율은 공개된 ExchangeRate-API 등 참고 데이터원에서 가져오며, 미국 달러를 기준으로 교차 환산해 임의의 두 통화 간 환율을 계산합니다(금액 ÷ 기준 환율 × 목표 환율).',
  disclaimer: '환율 데이터는 참고용이며 투자나 거래 조언이 아닙니다.',
  relatedTitle: '더 둘러보기',
  related: [
    {
      title: '세계 환율 지도',
      desc: '세계 지도에서 아무 나라나 클릭하고 금액을 입력하면 현지 통화로 실시간 환산되며, 205개 국가와 지역의 환율을 한눈에 볼 수 있습니다.',
      to: '/currency-map',
      cta: '환율 지도 열기',
    },
    {
      title: '세계 통화 목록',
      desc: '145개 통화를 코드순으로 둘러보고 기호, 사용 범위와 실시간 환율을 비교해 보세요.',
      to: '/currency-map/currencies',
      cta: '전체 통화 보기',
    },
    {
      title: '국가 사실',
      desc: '미국, 영국, 일본 등 8개국의 수도, 인구, 면적, 통화와 인터랙티브 지도.',
      to: '/countries',
      cta: '국가 사실 보기',
    },
  ],
  schemaName: (name, code) => `${name}(${code}) 통화 소개`,
  schemaDesc: (name, code) => `${name}(${code})의 발행 기관, 기호, 보조 단위, 사용 범위와 실시간 환율.`,
};

export const KO_FX: FxCopy = {
  metaTitle: '세계 환율 지도 - 실시간 환율 환산과 각국 통화 조회 | 플래닛 캐처',
  metaDesc:
    '국가를 고르고 금액을 입력하면 인터랙티브 세계 지도에서 각국 통화로 환산한 금액을 실시간으로 볼 수 있습니다. 200여 개 국가·지역과 145개 통화를 지원하며, 지도를 클릭해 목표 국가를 바꿀 수 있고 오프라인 스냅샷도 제공합니다.',
  keywords: ['환율 지도', '실시간 환율', '환율 환산', '통화 변환', '각국 환율', '원화 환율', '달러 환율', '세계 통화', '외환 고시'],
  crumb: '환율 지도',
  kicker: 'GLOBAL CURRENCY ATLAS · 실시간 환율',
  h1: '세계 환율 지도',
  lead:
    '국가를 고르고 금액을 입력하면 그 돈이 세계 어디에서 얼마의 가치가 있는지 볼 수 있습니다. 지도에서 아무 나라나 클릭하면 현지 통화로 바로 환산됩니다. 표를 뒤질 필요도, 통화 코드를 외울 필요도 없습니다.',
  tags: (_p, c) => ['실시간 참고 환율', `${_p}개 국가·지역`, `${c}개 통화`, '지도를 클릭하면 바로 환산'],
  tickerTitle: '참고 환율',
  ticker: [
    { pair: 'USD / KRW', from: 'USD', to: 'KRW', per: 1 },
    { pair: 'EUR / KRW', from: 'EUR', to: 'KRW', per: 1 },
    { pair: 'JPY / KRW', from: 'JPY', to: 'KRW', per: 100 },
    { pair: 'CNY / KRW', from: 'CNY', to: 'KRW', per: 1 },
  ],

  sourceLabel: '기준 국가 / 지역',
  sourceHint: '가지고 있는 통화',
  amountLabel: '금액',
  amountPlaceholder: '금액 입력, 예: 1000',
  amountAria: '환산할 금액 입력',
  amountInvalid: '0 이상의 올바른 금액을 입력해 주세요',
  quickLabel: '자주 쓰는 금액',
  quickAmounts: [100, 500, 1000, 10000],
  selectTitle: '국가 또는 지역 선택',
  selectSearchPlaceholder: '국가, 통화 또는 코드 검색…',
  selectSearchAria: '국가 또는 지역 검색',
  selectEmpty: '일치하는 국가나 지역이 없습니다',
  selectPopular: '자주 쓰는',
  selectAll: '전체',
  selectButtonAria: (name, code) => `기준: ${name}(${code}), 클릭해 변경`,

  liveLoading: '실시간 환율을 가져오는 중…',
  liveUpdated: (time) => `실시간 환율 · ${time} 업데이트`,
  liveError: (time) => `실시간 데이터원을 사용할 수 없음 · 스냅샷 표시(${time})`,
  refresh: '새로고침',
  refreshAria: '실시간 환율 새로고침',
  liveNote: '공개 중간 환율, 참고용',
  snapshotNote: '오프라인 스냅샷, 참고용',
  updatedLabel: '데이터 시각',

  mapHint: '지도에서 국가를 클릭해 환산 목표로 지정',
  mapAria: '세계 환율 인터랙티브 지도: 색이 따뜻할수록 현지 통화의 액면 숫자가 큽니다. 국가를 클릭해 환산 목표를 바꿀 수 있습니다.',
  legendTitle: '현지 통화 액면 숫자(로그)',
  legendLow: '작음',
  legendHigh: '큼',
  legendSource: '기준',
  legendTarget: '목표',
  legendNoData: '데이터 없음',
  mapCredit: '기본 지도 Natural Earth · 환율 ExchangeRate-API',
  tooltipHint: '클릭해 목표로 지정',
  tooltipNoRate: '환율 없음',

  spotlightKicker: '환산 결과',
  currencyProfile: (name) => `${name} 소개 보기`,
  currenciesHub: '세계 통화 목록',
  spotlightChangeHint: '지도나 아래 목록을 클릭해 목표를 바꿀 수 있습니다',
  noRateValue: '이 통화의 환율이 없습니다',
  enterAmount: '환산할 금액을 입력해 주세요',
  rateLine: (fromCode, toCode, rate) => `1 ${fromCode} = ${rate} ${toCode}`,
  inverseLine: (toCode, fromCode, rate) => `1 ${toCode} = ${rate} ${fromCode}`,
  swap: '교환',
  swapHint: '환산 목표를 기준으로, 기준을 목표로 바꿉니다',
  fromBadge: '기준',
  destBadge: '환산 목표',
  currencyLabel: '통화',

  quickTitle: '인기 통화',
  quickLead: '한 번에 환산 목표 바꾸기',

  listTitle: '세계 각국 환율 목록',
  listLead: '같은 금액이 각 지역에서 현지 통화로 얼마가 되는지 보여 줍니다. 국가, 통화 코드 또는 통화명으로 검색할 수 있습니다.',
  listSearchPlaceholder: '국가 또는 통화 검색(예: 일본, EUR, yen)',
  listSearchAria: '환율 목록 검색',
  listSortLabel: '정렬',
  sortPopular: '자주 쓰는 순',
  sortDesc: '금액 높은 순',
  sortAsc: '금액 낮은 순',
  sortCode: '통화 코드 A–Z',
  listCount: (shown, total) => `${total}개 국가·지역 중 ${shown}개 표시`,
  listShowAll: (n) => `전체 ${n}개 국가·지역 펼치기`,
  listShowLess: '목록 접기',
  listEmpty: '일치하는 국가나 지역이 없습니다. 다른 검색어를 써 보세요',
  listClear: '검색 지우기',
  listSelected: '현재 목표',
  listAmountAria: (place, code, amount) => `${place}: ${amount}(${code})`,

  howTitle: '세 단계로 지도 읽기',
  howSteps: [
    {
      step: '01',
      title: '기준 고르기',
      body: '상단에서 가지고 있는 통화의 국가나 지역을 고르세요. 예를 들어 한국(원)입니다.',
    },
    {
      step: '02',
      title: '금액 입력',
      body: '원하는 금액을 입력하면 지도 라벨, 환산 결과 카드, 아래 목록이 동시에 업데이트됩니다.',
    },
    {
      step: '03',
      title: '지도 클릭',
      body: '지도에서 아무 나라나 클릭하면 이 돈이 현지 통화로 얼마인지 바로 볼 수 있습니다. 기준과 목표는 언제든 교환할 수 있습니다.',
    },
  ],

  dataTitle: '데이터 출처와 환산 기준',
  dataParas: [
    '페이지를 열면 공개 환율 API에서 미국 달러 기준 최신 중간 환율을 가져오며, 지도와 연동된 145개 법정 통화를 포함합니다. API를 일시적으로 사용할 수 없으면 사이트와 함께 배포된 내장 스냅샷으로 자동 전환하고 데이터 시각을 명확히 표시합니다.',
    '임의의 두 통화 간에는 교차 환율로 환산합니다. 먼저 달러 환율로 기준 통화를 달러로 바꾼 뒤 목표 통화로 바꾸는 방식, 즉 「금액 ÷ 달러 대 기준 통화 환율 × 달러 대 목표 통화 환율」입니다. 지도 색상은 환율의 로그 구간을 따르며, 색이 따뜻할수록 같은 금액을 바꾼 현지 통화의 액면 숫자가 큽니다.',
    '외화 환율은 대개 하루에 한 번 갱신되는 참고 중간 환율로, 은행 창구의 현찰 매매 환율이 아니며 수수료와 스프레드도 포함하지 않습니다. 실제 환전은 은행, 환전소 또는 결제 플랫폼의 체결 고시를 기준으로 하세요.',
  ],
  dataSourceLine: (provider, time) => `현재 데이터: ${provider} · 데이터 시각 ${time}`,
  dataDisclaimer: '환율은 참고용이며 투자나 거래 조언이 아닙니다.',

  faqTitle: '자주 묻는 질문',
  faqs: [
    {
      q: '이 환율 지도는 어떻게 쓰나요?',
      a: '먼저 상단에서 기준 국가나 지역을 고르고 금액을 입력하면 지도에 주요 국가의 환산 금액이 표시됩니다. 지도의 아무 국가, 라벨, 아래 목록을 클릭하면 그 국가를 환산 목표로 지정해 전체 환율을 볼 수 있습니다.',
    },
    {
      q: '환율은 실시간인가요? 얼마나 자주 갱신되나요?',
      a: '페이지를 열 때마다 공개 환율 API를 요청해 미국 달러 기준 최신 중간 환율을 받으며, 보통 하루에 한 번 갱신됩니다. 실시간 API를 사용할 수 없을 때는 내장 스냅샷을 표시하고 데이터 시각을 명확히 표시합니다.',
    },
    {
      q: '왜 여러 나라가 같은 통화를 쓰나요?',
      a: '예를 들어 독일, 프랑스 등 유로존 국가는 모두 유로(EUR)를 사용하고, 세네갈 등 서아프리카 국가는 서아프리카 CFA 프랑(XOF)을 공유합니다. 목록에는 별도로 표시되지만 환산 금액은 같습니다.',
    },
    {
      q: '지도의 색은 무엇을 뜻하나요?',
      a: '색은 미국 달러 대비 해당 통화의 액면 숫자 크기를 로그 구간으로 나타냅니다. 색이 따뜻할수록 기준 통화 1단위로 바꿀 수 있는 현지 통화가 많습니다. 사용 가능한 환율이 없거나 통계에 포함되지 않은 지역은 짙은 회청색으로 표시됩니다.',
    },
    {
      q: '왜 일부 국가나 지역은 금액이 표시되지 않나요?',
      a: '일부 소규모 국가, 지역, 또는 신뢰할 수 있는 공개 환율이 없는 통화는 공개 API의 범위에 포함되지 않습니다. 이런 경우 「데이터 없음」으로 처리되며 다른 국가나 지역의 환산에는 영향을 주지 않습니다.',
    },
    {
      q: '환전 기준으로 써도 되나요?',
      a: '권장하지 않습니다. 여기 표시되는 값은 공개 참고 중간 환율로 은행 스프레드, 수수료, 현찰 가격 차이가 포함되지 않습니다. 실제 환전 금액은 은행, 환전소 또는 결제 플랫폼의 체결 고시를 기준으로 하세요.',
    },
  ],

  relatedTitle: '더 둘러보기',
  related: [
    {
      title: '국가 사실',
      desc: '미국, 일본, 독일 등 8개국의 수도, 인구, 면적과 통화를 비교해 보세요.',
      to: '/countries',
      cta: '국가 사실 보기',
    },
    {
      title: '인터랙티브 지도',
      desc: '인구, 하천, 항로, 위성 영상 등 클릭하고 찾아볼 수 있는 시각화 지도.',
      to: '/maps',
      cta: '인터랙티브 지도 둘러보기',
    },
    {
      title: '지리 도구',
      desc: '좌표 조회, 시간대 변환 등 실용 도구 모음.',
      to: '/tools',
      cta: '도구 열기',
    },
  ],

  schemaName: '세계 환율 지도 - 실시간 환율 환산',
  schemaDesc: '국가를 고르고 금액을 입력하면 인터랙티브 세계 지도에서 각국 통화로 실시간 환산해 주는 무료 온라인 도구입니다.',
};
