// 国别事实页（/countries、/countries/:slug）的双语文案。
// 国家数据见 src/data/countryFacts.ts；这里只放页面 UI 标签、对比页说明与 FAQ。

import type { Lang } from './config';
import { hant, hantDeep } from '@/lib/hant';
import type { CountryFact } from '@/data/countryFacts';
import { KO_COUNTRY_HUB, KO_COUNTRY_PAGE } from './ko/hubCopy';
import { JA_COUNTRY_HUB, JA_COUNTRY_PAGE } from './ja/hubCopy';

export type FactKey =
  | 'capital'
  | 'population'
  | 'area'
  | 'currency'
  | 'languages'
  | 'government'
  | 'divisions'
  | 'highestPoint'
  | 'continent';

export interface CountriesHubCopy {
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  kicker: string;
  h1: string;
  lead: string;
  stats: string[];
  crumb: string;
  schemaName: string;
  schemaDesc: string;
  introTitle: string;
  introParas: string[];
  tableTitle: string;
  tableIntro: string;
  tableCols: string[];
  tableNote: string;
  /** 对比表用的短货币名（按 slug） */
  currencyShort: Record<string, string>;
  methodTitle: string;
  methodParas: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  relatedTitle: string;
  related: { title: string; desc: string; to: string; cta: string }[];
  cardCta: string;
}

export interface CountryPageCopy {
  factSheetTitle: string;
  factLabels: Record<FactKey, string>;
  factOrder: FactKey[];
  aboutTitle: (name: string) => string;
  didYouKnowTitle: string;
  mapTitle: string;
  mapIntro: string;
  mapOpen: string;
  mapIframeTitle: (name: string) => string;
  quizTitle: (name: string) => string;
  quizIntro: string;
  quizCorrect: string;
  quizIncorrect: string;
  quizReset: string;
  quizScore: (correct: number, total: number) => string;
  faqTitle: string;
  relatedTitle: string;
  related: { title: string; desc: string; to: string; cta: string }[];
  compareCta: string;
  backHub: string;
  flagAlt: (name: string) => string;
}

const EN_HUB: CountriesHubCopy = {
  metaTitle: 'Country Facts: 8 Countries Compared - Planet Catcher',
  metaDesc:
    'Compare eight countries by capital, population, area, density and currency, and open a full fact sheet with an interactive map and self-test quiz for each one.',
  keywords: [
    'country facts',
    'countries compared',
    'country fact sheet',
    'population by country',
    'world countries for kids',
    'country report',
  ],
  kicker: 'Country fact sheets',
  h1: 'Country Facts: Eight Countries Compared',
  lead:
    'Fact sheets for the United States, United Kingdom, Canada, India, Australia, Japan, Germany and France — capitals, population, area, currency, an embedded interactive map, a quick self-test and a side-by-side comparison table.',
  stats: ['8 country fact sheets', 'Population, area and currency', 'Interactive division maps', 'Self-test quizzes'],
  crumb: 'Countries',
  schemaName: 'Country Facts: Eight Countries Compared',
  schemaDesc: 'A comparison of eight countries with fact sheets, maps and quizzes for students and teachers.',
  introTitle: 'What is on each country page?',
  introParas: [
    'Every country has its own page with a fact sheet (capital, population, area, currency, languages, government, administrative divisions and highest point), a short introduction, three things worth knowing, an embedded administrative map and a four-question self-test.',
    'Use the comparison table below to see the eight countries side by side, then open a country to dig into the details. Population figures are 2024 estimates from the World Bank; area uses the standard total-area figure, with France shown as metropolitan France in the table.',
  ],
  tableTitle: 'Compare the eight countries',
  tableIntro:
    'Population is the 2024 World Bank estimate; area is in square kilometres; density is people per square kilometre, calculated from the two. Click a country name to open its fact sheet.',
  tableCols: ['Country', 'Capital', 'Population (2024)', 'Area (km²)', 'Density (/km²)', 'Currency', 'Continent'],
  tableNote:
    'France’s area in this table is metropolitan France (551,695 km²); including overseas territories it is 643,801 km². Countries are ordered by population, largest first.',
  currencyShort: {
    usa: 'US dollar (USD)',
    uk: 'Pound sterling (GBP)',
    canada: 'Canadian dollar (CAD)',
    india: 'Indian rupee (INR)',
    australia: 'Australian dollar (AUD)',
    japan: 'Yen (JPY)',
    germany: 'Euro (EUR)',
    france: 'Euro (EUR)',
  },
  methodTitle: 'Data sources and how to read the numbers',
  methodParas: [
    'Population: World Bank total population estimates for 2024, rounded to the nearest thousand or hundred thousand. India’s figure is about 1.45 billion and the United States’ about 340 million under this source.',
    'Area: standard total-area figures in square kilometres (land plus inland water). France is listed as metropolitan France; its full area including overseas regions is 643,801 km².',
    'Density: computed as population divided by area and rounded to the nearest whole person, so it may differ by one or two people from other sources that use different area or population figures.',
    'Maps: the embedded maps are the site’s own interactive administrative-division maps, built on GADM boundary data. Figures were checked in December 2026; if you cite them in school work, include the year and source.',
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'Why these eight countries?',
      a: 'They combine the largest English-speaking markets — the United States, United Kingdom, Canada, Australia and India — with three major economies, Japan, Germany and France. Each one also has an interactive administrative-division map already published on this site, so the fact sheet can embed it directly.',
    },
    {
      q: 'Which of the eight is the largest, and which is the smallest?',
      a: 'Canada is the largest by area (9.98 million km²) and India the most populous (about 1.45 billion people). The United Kingdom is the smallest by area (243,610 km²) and Australia the least populous (about 27.2 million). Canada has the lowest population density and India the highest.',
    },
    {
      q: 'Where do the numbers come from?',
      a: 'Population figures are 2024 World Bank estimates. Area figures follow standard national and United Nations total-area data. Capitals, currencies, languages, government types and administrative divisions follow national government sources and standard reference works.',
    },
    {
      q: 'What is population density?',
      a: 'Population density is the average number of people per square kilometre: population divided by area. It is a rough average — a country like Canada can have a low density overall while most people live in a few cities near its southern border.',
    },
    {
      q: 'Can students use these fact sheets for a school project?',
      a: 'Yes. Each page has a fact sheet, a short introduction, three extra facts, a map, a self-test and FAQs. Quote the figures with their year (2024) and source (World Bank for population), and follow your school’s citation format.',
    },
  ],
  relatedTitle: 'More geography resources',
  related: [
    {
      title: 'Geography Quiz Question Bank',
      desc: '120 questions with answers and explanations, including 15 on countries and people.',
      to: '/geography-quiz',
      cta: 'Open the question bank',
    },
    {
      title: 'World Flags Quiz',
      desc: 'Recognise countries from their flags — ten questions per round.',
      to: '/quiz/flags',
      cta: 'Play flags quiz',
    },
    {
      title: 'World Capitals Quiz',
      desc: 'Practise the capital cities of countries around the world.',
      to: '/quiz/capitals',
      cta: 'Play capitals quiz',
    },
    {
      title: 'Printable Worksheets',
      desc: 'Flag matching, capital fill-ins and continent sorting with answer keys.',
      to: '/worksheets',
      cta: 'Open worksheets',
    },
    {
      title: 'Teacher Resources',
      desc: 'Classroom activities and a five-day lesson plan built on these fact sheets.',
      to: '/teacher-resources',
      cta: 'Plan a lesson',
    },
    {
      title: 'Geography for Kids',
      desc: 'The full hub of quizzes, worksheets, guides, games and maps for young geographers.',
      to: '/geography-for-kids',
      cta: 'Visit the hub',
    },
  ],
  cardCta: 'Open fact sheet',
};

const ZH_HUB: CountriesHubCopy = {
  metaTitle: '国别事实对比：8 个国家的人口、面积、首都与地图 - 星球小捕手',
  metaDesc:
    '对比美国、英国、加拿大、印度、澳大利亚、日本、德国、法国的首都、人口、面积、密度与货币，每个国家附事实页、互动行政区地图与自测题。',
  keywords: ['国别事实', '国家对比', '各国人口面积', '国家概况', '地理手抄报', '国家资料'],
  kicker: '国别事实页',
  h1: '国别事实：八个国家对比',
  lead:
    '美国、英国、加拿大、印度、澳大利亚、日本、德国、法国的国别资料页：首都、人口、面积、货币，附嵌入式互动地图、四道自测题，以及一张并排对比表。',
  stats: ['8 份国别事实页', '人口、面积与货币', '互动行政区地图', '自测题'],
  crumb: '国别事实',
  schemaName: '国别事实：八个国家对比',
  schemaDesc: '八个主要国家的事实对比页，附国别资料、地图与自测题。',
  introTitle: '每个国家页里有什么？',
  introParas: [
    '每个国家都有一个独立页面：事实速览（首都、人口、面积、货币、语言、政体、行政区划、最高点）、两段简介、三条冷知识、嵌入式行政区划地图，以及四道自测题。',
    '先用下面的对比表横向看这八个国家，再点开某个国家看细节。人口采用世界银行 2024 年估计；面积采用常用总面积口径，其中法国在表格中显示本土面积。',
  ],
  tableTitle: '八个国家横向对比',
  tableIntro: '人口为世界银行 2024 年估计，面积为平方千米，人口密度由两者相除得出。点击国家名可进入对应事实页。',
  tableCols: ['国家', '首都', '人口（2024）', '面积（km²）', '人口密度（人/km²）', '货币', '大洲'],
  tableNote: '表格中法国面积为本土面积（551,695 km²），含海外领地约 643,801 km²。国家按人口从多到少排列。',
  currencyShort: {
    usa: '美元（USD）',
    uk: '英镑（GBP）',
    canada: '加元（CAD）',
    india: '印度卢比（INR）',
    australia: '澳元（AUD）',
    japan: '日元（JPY）',
    germany: '欧元（EUR）',
    france: '欧元（EUR）',
  },
  methodTitle: '数据来源与口径说明',
  methodParas: [
    '人口：世界银行 2024 年总人口估计，四舍五入到千位或十万位。按该来源，印度约 14.5 亿，美国约 3.4 亿。',
    '面积：常用总面积口径（含内陆水域），单位为平方千米。法国列为本土面积；含海外大区的完整面积约 643,801 km²。',
    '人口密度：人口 ÷ 面积后四舍五入到整数，因此与其他采用不同面积或人口口径的来源可能相差一两人。',
    '地图：页面内嵌的是本站的互动行政区划地图，使用 GADM 边界数据。数据核对时间为 2026 年 12 月；用于作业引用时请注明年份与来源。',
  ],
  faqTitle: '常见问题',
  faqs: [
    {
      q: '为什么选这八个国家？',
      a: '它们覆盖了主要的英语市场——美国、英国、加拿大、澳大利亚、印度——以及三个主要经济体日本、德国、法国；同时，这八个国家在本站都已经有现成的互动行政区划地图，可以直接嵌进事实页。',
    },
    {
      q: '这八个国家里，哪个最大、哪个最小？',
      a: '按面积，加拿大最大（约 998 万平方千米），英国最小（243,610 平方千米）；按人口，印度最多（约 14.5 亿），澳大利亚最少（约 2720 万）。人口密度最低的是加拿大，最高的是印度。',
    },
    {
      q: '这些数字来自哪里？',
      a: '人口采用世界银行 2024 年估计；面积采用各国官方与联合国常用的总面积数据；首都、货币、语言、政体和行政区划依据各国政府资料与通行工具书。',
    },
    {
      q: '人口密度是什么意思？',
      a: '人口密度是每平方千米平均居住的人数，即人口除以面积。它只是一个平均值——像加拿大整体密度很低，但大多数人集中在靠近美国南部边境的少数城市里。',
    },
    {
      q: '学生可以把这些页面用于作业吗？',
      a: '可以。每个页面都有事实速览、简介、三条冷知识、地图、自测题和常见问题。引用时请注明年份（2024 年）与来源（人口为世界银行），并按学校的引用格式标注。',
    },
  ],
  relatedTitle: '更多地理资源',
  related: [
    {
      title: '地理测验题库',
      desc: '120 道地理题附答案解析，其中 15 道关于国家与人文。',
      to: '/geography-quiz',
      cta: '打开题库',
    },
    {
      title: '世界国旗测验',
      desc: '看国旗辨认国家，每轮十道题。',
      to: '/quiz/flags',
      cta: '去做国旗测验',
    },
    {
      title: '世界首都测验',
      desc: '练习世界各国的首都。',
      to: '/quiz/capitals',
      cta: '去做首都测验',
    },
    {
      title: '可打印地理练习册',
      desc: '国旗配对、首都填空、大洲归类，附答案页。',
      to: '/worksheets',
      cta: '打开练习册',
    },
    {
      title: '教师资源',
      desc: '把这些国别页用进课堂的活动方案与五天课程计划。',
      to: '/teacher-resources',
      cta: '查看课堂活动',
    },
    {
      title: '儿童地理启蒙',
      desc: '测验、练习册、入门文章、小游戏和地图的总入口。',
      to: '/geography-for-kids',
      cta: '进入枢纽页',
    },
  ],
  cardCta: '打开事实页',
};

const EN_PAGE: CountryPageCopy = {
  factSheetTitle: 'Country fact sheet',
  factLabels: {
    capital: 'Capital',
    population: 'Population',
    area: 'Area',
    currency: 'Currency',
    languages: 'Languages',
    government: 'Government',
    divisions: 'Administrative divisions',
    highestPoint: 'Highest point',
    continent: 'Continent',
  },
  factOrder: ['capital', 'population', 'area', 'currency', 'languages', 'government', 'divisions', 'highestPoint', 'continent'],
  aboutTitle: (name) => `About ${name}`,
  didYouKnowTitle: 'Did you know?',
  mapTitle: 'Administrative divisions map',
  mapIntro:
    'Click any region on the map below to open its details, capital and statistics. Use the button underneath for the full-screen version with more layers and sharing options.',
  mapOpen: 'Open the full interactive map',
  mapIframeTitle: (name) => `Interactive administrative divisions map of ${name}`,
  quizTitle: (name) => `Quick self-test: ${name}`,
  quizIntro: 'Four multiple-choice questions answered by the fact sheet above. Pick an answer to see immediately whether it is right and why.',
  quizCorrect: 'Correct!',
  quizIncorrect: 'Not quite —',
  quizReset: 'Try again',
  quizScore: (correct, total) => `You got ${correct} of ${total} right.`,
  faqTitle: 'Frequently asked questions',
  relatedTitle: 'Related pages',
  related: [
    { title: 'Compare all eight countries', desc: 'Population, area, density and currency side by side, with links to each fact sheet.', to: '/countries', cta: 'Open the comparison' },
    { title: 'Geography Quiz Question Bank', desc: '120 questions with answers and explanations, including 15 on countries and people.', to: '/geography-quiz', cta: 'Open the question bank' },
    { title: 'World Flags Quiz', desc: 'Ten flags per round with four or six choices and instant feedback.', to: '/quiz/flags', cta: 'Play flags quiz' },
    { title: 'World Capitals Quiz', desc: 'Practise capital cities country by country, with Easy and Challenge modes.', to: '/quiz/capitals', cta: 'Play capitals quiz' },
    { title: 'Printable Worksheets', desc: 'Flag matching, capital fill-ins and continent sorting sheets with answer keys.', to: '/worksheets', cta: 'Open worksheets' },
    { title: 'Teacher Resources', desc: 'Five-minute classroom activities and a five-day lesson plan using these country pages.', to: '/teacher-resources', cta: 'Plan a lesson' },
  ],
  compareCta: 'All country facts',
  backHub: 'Geography for Kids',
  flagAlt: (name) => `Flag of ${name}`,
};

const ZH_PAGE: CountryPageCopy = {
  factSheetTitle: '国别事实速览',
  factLabels: {
    capital: '首都',
    population: '人口',
    area: '面积',
    currency: '货币',
    languages: '语言',
    government: '政体',
    divisions: '行政区划',
    highestPoint: '最高点',
    continent: '大洲',
  },
  factOrder: ['capital', 'population', 'area', 'currency', 'languages', 'government', 'divisions', 'highestPoint', 'continent'],
  aboutTitle: (name) => `${name}简介`,
  didYouKnowTitle: '你知道吗？',
  mapTitle: '行政区划互动地图',
  mapIntro: '点击下方地图的任意区域可查看该区域的首府与统计信息；需要更多图层和分享功能时，用下方按钮打开全屏版。',
  mapOpen: '打开完整互动地图',
  mapIframeTitle: (name) => `${name}行政区划互动地图`,
  quizTitle: (name) => `${name}自测题`,
  quizIntro: '四道选择题，答案都在上方事实页里。点选选项，立即看到对错与原因。',
  quizCorrect: '答对了！',
  quizIncorrect: '答错了——',
  quizReset: '再做一遍',
  quizScore: (correct, total) => `答对 ${correct} / ${total} 题。`,
  faqTitle: '常见问题',
  relatedTitle: '相关页面',
  related: [
    { title: '八个国家对比', desc: '人口、面积、密度与货币并排看，可进入每个国家的事实页。', to: '/countries', cta: '打开对比页' },
    { title: '地理测验题库', desc: '120 道题附答案解析，其中 15 道关于国家与人文。', to: '/geography-quiz', cta: '打开题库' },
    { title: '世界国旗测验', desc: '每轮十面国旗，四选一或六选一，立刻反馈。', to: '/quiz/flags', cta: '去做国旗测验' },
    { title: '世界首都测验', desc: '按国家练首都，有简单和挑战两种模式。', to: '/quiz/capitals', cta: '去做首都测验' },
    { title: '可打印地理练习册', desc: '国旗配对、首都填空、大洲归类，附答案页。', to: '/worksheets', cta: '打开练习册' },
    { title: '教师资源', desc: '把这些国别页用进课堂的五个课堂活动与五天课程计划。', to: '/teacher-resources', cta: '查看课堂活动' },
  ],
  compareCta: '全部国别事实',
  backHub: '儿童地理启蒙',
  flagAlt: (name) => `${name}国旗`,
};

export const COUNTRIES_HUB_COPY: Partial<Record<Lang, CountriesHubCopy>> = { zh: ZH_HUB, 'zh-hant': ZH_HUB, en: EN_HUB, ko: KO_COUNTRY_HUB, ja: JA_COUNTRY_HUB };
export const getCountriesHubCopy = (lang: Lang): CountriesHubCopy =>
  lang === 'zh-hant' ? hantDeep(ZH_HUB) : COUNTRIES_HUB_COPY[lang] ?? EN_HUB;

export const COUNTRY_PAGE_COPY: Partial<Record<Lang, CountryPageCopy>> = { zh: ZH_PAGE, 'zh-hant': ZH_PAGE, en: EN_PAGE, ko: KO_COUNTRY_PAGE, ja: JA_COUNTRY_PAGE };
export const getCountryPageCopy = (lang: Lang): CountryPageCopy =>
  lang === 'zh-hant' ? hantDeep(ZH_PAGE) : COUNTRY_PAGE_COPY[lang] ?? EN_PAGE;

/** 取某国某字段的本地化文本 */
export const factValue = (country: CountryFact, key: FactKey, lang: Lang): string => {
  if (lang === 'zh-hant') return hant(country[key].zh);
  if (lang === 'en' || lang === 'ja' || lang === 'ko') return country[key].en;
  return country[key].zh;
};
