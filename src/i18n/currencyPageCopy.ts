// 货币介绍页（/currency-map/currencies 与 /currency-map/:code）的页面文案。
// 中文为基准稿，英文为对应翻译，繁体中文在读取时由 hantDeep 统一转换。

import type { Lang } from './config';
import { hantDeep } from '@/lib/hant';
import { KO_CURRENCY_HUB, KO_CURRENCY_DETAIL } from './ko/hubCopy';
import { JA_CURRENCY_HUB, JA_CURRENCY_DETAIL } from './ja/hubCopy';

export interface CurrencyHubCopy {
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  crumbMap: string;
  crumb: string;
  kicker: string;
  h1: string;
  lead: string;
  stats: string[];
  searchPlaceholder: string;
  searchAria: string;
  popularTitle: string;
  allTitle: string;
  cardCountries: (n: number) => string;
  count: (shown: number, total: number) => string;
  emptySearch: string;
  backToMap: string;
  introTitle: string;
  introParas: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  schemaName: string;
  schemaDesc: string;
}

export interface CurrencyDetailCopy {
  metaTitle: (name: string, code: string) => string;
  metaDesc: (name: string, code: string, n: number, list: string) => string;
  crumbMap: string;
  crumbHub: string;
  kicker: string;
  stats: {
    code: string;
    symbol: string;
    issuer: string;
    minor: string;
    digits: string;
    users: string;
  };
  noMinor: string;
  digitsValue: (n: number) => string;
  minorRatioValue: (ratio: number, minor: string) => string;
  introTitle: (name: string) => string;
  usageParagraph: (name: string, code: string, n: number, list: string) => string;
  usageTitle: (name: string) => string;
  usageLead: (n: number) => string;
  mapTitle: string;
  mapAria: (name: string) => string;
  mapLegendUsed: string;
  mapLegendOther: string;
  converterTitle: (name: string) => string;
  converterLead: string;
  converterAmount: string;
  converterAmountAria: (code: string) => string;
  converterTo: string;
  converterToAria: string;
  converterResult: string;
  converterRateLine: (from: string, to: string, rate: string) => string;
  converterInverseLine: (to: string, from: string, rate: string) => string;
  enterAmount: string;
  viewOnMap: string;
  allCurrencies: string;
  rateTitle: (name: string, code: string) => string;
  rateLead: string;
  rateCol: string;
  rateUpdated: (time: string) => string;
  rateLoading: string;
  rateError: (time: string) => string;
  refresh: string;
  countriesTitle: string;
  countriesLead: (n: number) => string;
  faqTitle: string;
  faqQ1: (name: string, code: string) => string;
  faqA1: (name: string, code: string, n: number, list: string) => string;
  faqQ2: (name: string) => string;
  faqA2: (name: string, code: string, symbol: string, digits: string) => string;
  faqQ3: (name: string, targetName: string, targetCode: string) => string;
  faqA3: (code: string, rate: string, targetCode: string) => string;
  faqQ4: (name: string) => string;
  faqA4: (name: string, minorText: string) => string;
  dataTitle: string;
  dataText: string;
  disclaimer: string;
  relatedTitle: string;
  related: { title: string; desc: string; to: string; cta: string }[];
  schemaName: (name: string, code: string) => string;
  schemaDesc: (name: string, code: string) => string;
}

const ZH_HUB: CurrencyHubCopy = {
  metaTitle: '世界各国货币大全 – 145 种法定货币代码、符号与汇率｜星球小捕手',
  metaDesc:
    '收录全球 205 个国家和地区使用的 145 种货币：ISO 4217 代码、货币符号、使用国家、发行机构与实时汇率，并可跳转到世界汇率地图互动换算。',
  keywords: [
    '世界货币大全',
    '各国货币',
    '货币代码',
    'ISO 4217',
    '货币符号',
    '法定货币',
    '世界货币列表',
    '汇率地图',
  ],
  crumbMap: '汇率小工具',
  crumb: '世界货币大全',
  kicker: 'WORLD CURRENCIES · 货币百科',
  h1: '世界各国货币大全',
  lead:
    '从美元、欧元到太平洋法郎，这里收录了全球 205 个国家和地区使用的 145 种货币。每种货币都有独立介绍页：代码、符号、使用范围、发行机构、实时汇率与快捷换算。',
  stats: ['145 种货币', '205 个国家和地区', '实时参考汇率', '三语介绍'],
  searchPlaceholder: '搜索货币名称、代码或国家（如 美元、JPY、瑞士）',
  searchAria: '搜索世界货币',
  popularTitle: '常用货币',
  allTitle: '全部货币（按代码排序）',
  cardCountries: (n) => `${n} 个国家和地区`,
  count: (shown, total) => `显示 ${shown} / ${total} 种货币`,
  emptySearch: '没有找到匹配的货币，试试输入货币代码或国家名称。',
  backToMap: '打开汇率小工具',
  introTitle: '为什么要有货币介绍页？',
  introParas: [
    '每一种货币背后都对应着一个国家或地区的经济、中央银行与汇率制度。按货币而不是按国家整理，可以避免欧元这类多国共用货币的重复页面，也让同一货币下的所有使用地集中呈现。',
    '每个货币页面都提供 ISO 4217 代码、符号、发行机构、辅币、使用国家和地区、实时汇率表与快捷换算，并可直接跳转到互动地图查看它在世界上的位置。',
  ],
  faqTitle: '常见问题',
  faqs: [
    {
      q: '全球一共有多少种货币？',
      a: '国际标准化组织 ISO 4217 为流通中的货币分配了三位字母代码。本页按全球 205 个国家和地区的实际使用情况整理出 145 种货币：既包括美元、欧元、人民币等常用货币，也包括西非法郎、东加勒比元等区域共用货币。',
    },
    {
      q: '为什么有的国家使用同一种货币？',
      a: '常见原因包括货币联盟（如欧元区、东加勒比货币联盟、西非和中非的 CFA 法郎区）、政治联系（如列支敦士登使用瑞士法郎）或汇率稳定安排（如巴拿马使用美元、莱索托与纳米比亚使用南非兰特）。这些货币在介绍页的「使用范围」一节中一并列出。',
    },
    {
      q: '页面上的汇率是实时的吗？',
      a: '页面首屏使用随站点发布的参考快照，加载后会同时请求公开汇率接口并覆盖为最新参考汇率；所有换算结果仅供参考，实际交易请以银行或支付机构报价为准。',
    },
    {
      q: '货币代码和货币符号有什么区别？',
      a: '货币代码是 ISO 4217 规定的三位字母，如 USD、CNY、EUR，多用于银行、外汇和系统结算；货币符号是日常书写用的简短标记，如 $、¥、€。符号可能在不同货币间重复，例如多国都使用 $，因此国际场景下更推荐使用货币代码。',
    },
  ],
  schemaName: '世界各国货币大全 – 145 种法定货币介绍',
  schemaDesc:
    '收录全球 205 个国家和地区使用的 145 种货币，提供 ISO 4217 代码、货币符号、使用范围、发行机构与实时汇率。',
};

const EN_HUB: CurrencyHubCopy = {
  metaTitle: 'World Currency List – 145 ISO Codes & Symbols | Planet Catcher',
  metaDesc:
    'All 145 currencies across 205 countries and regions: ISO 4217 codes, symbols, issuers, users and live exchange rates.',
  keywords: [
    'world currencies',
    'currency list',
    'ISO 4217 codes',
    'currency symbols',
    'legal tender',
    'currency names',
    'exchange rate map',
  ],
  crumbMap: 'Currency Map',
  crumb: 'World Currencies',
  kicker: 'WORLD CURRENCIES · CURRENCY ENCYCLOPEDIA',
  h1: 'World Currency List',
  lead:
    'From the US dollar and euro to the CFP franc, this directory covers the 145 currencies used in 205 countries and regions. Every currency has its own page with its ISO code, symbol, issuing authority, where it is used, live rates and a quick converter.',
  stats: ['145 currencies', '205 countries & regions', 'Live reference rates', 'Three languages'],
  searchPlaceholder: 'Search by currency, code or country (e.g. dollar, JPY, Swiss)',
  searchAria: 'Search world currencies',
  popularTitle: 'Popular currencies',
  allTitle: 'All currencies (A–Z by code)',
  cardCountries: (n) => `${n} ${n === 1 ? 'country / region' : 'countries / regions'}`,
  count: (shown, total) => `Showing ${shown} of ${total} currencies`,
  emptySearch: 'No matching currency. Try a currency code or a country name.',
  backToMap: 'Open the global currency map',
  introTitle: 'Why a page for every currency?',
  introParas: [
    'Each currency is tied to an economy, a central bank and an exchange-rate arrangement. Organising by currency rather than by country avoids duplicate pages for shared money such as the euro and keeps every place that uses a currency together.',
    'Each currency page gives you the ISO 4217 code, symbol, issuing authority, minor unit, countries and regions using it, a live rate table and a quick converter, with a link to the interactive world map.',
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'How many currencies are there in the world?',
      a: 'ISO 4217 assigns three-letter codes to circulating currencies. This directory lists 145 currencies based on actual use across 205 countries and regions, from major currencies such as the US dollar, euro and Chinese yuan to shared regional currencies such as the West African CFA franc and East Caribbean dollar.',
    },
    {
      q: 'Why do several countries use the same currency?',
      a: 'Common reasons include currency unions (the eurozone, the Eastern Caribbean Currency Union and the CFA franc zones), political ties (Liechtenstein uses the Swiss franc) and stability arrangements (Panama uses the US dollar; Lesotho and Namibia use the South African rand). All users are listed on each currency page.',
    },
    {
      q: 'Are the exchange rates on the site live?',
      a: 'The first render uses a reference snapshot published with the site; once loaded, the page requests a public exchange-rate API and updates to the latest reference rates. All conversions are for reference only — for actual transactions, use the quote from your bank or payment provider.',
    },
    {
      q: 'What is the difference between a currency code and a currency symbol?',
      a: 'A currency code is the three-letter ISO 4217 identifier such as USD, CNY or EUR, used by banks and settlement systems. A currency symbol is the short mark used in everyday writing such as $, ¥ or €. Symbols can be shared by several currencies, so currency codes are preferred internationally.',
    },
  ],
  schemaName: 'World Currency List – 145 Currencies, Codes, Symbols and Rates',
  schemaDesc:
    'A directory of the 145 currencies used across 205 countries and regions, with ISO 4217 codes, symbols, issuing authorities, users and live reference rates.',
};

const ZH_DETAIL: CurrencyDetailCopy = {
  metaTitle: (name, code) => `${name}（${code}）汇率、符号与使用国家 – 货币介绍｜星球小捕手`,
  metaDesc: (name, code, n, list) =>
    `${name}（${code}）货币介绍：发行机构、符号、辅币、实时汇率与换算工具，并列出使用${name}的 ${n} 个国家和地区（${list}）。`,
  crumbMap: '汇率小工具',
  crumbHub: '世界货币大全',
  kicker: '货币档案 · ISO 4217',
  stats: {
    code: 'ISO 代码',
    symbol: '货币符号',
    issuer: '发行机构',
    minor: '辅币单位',
    digits: '常用小数位',
    users: '使用国家和地区',
  },
  noMinor: '无小数辅币',
  digitsValue: (n) => (n === 0 ? '0 位（取整）' : `${n} 位`),
  minorRatioValue: (ratio, minor) => `1 : ${ratio}（${minor}）`,
  introTitle: (name) => `关于${name}`,
  usageParagraph: (name, code, n, list) =>
    `目前，${name}（${code}）在 ${n} 个国家和地区作为法定或流通货币使用，包括${list}。下文的汇率与换算工具以该货币为基准，可随时切换到其他货币对照查看。`,
  usageTitle: (name) => `使用${name}的国家和地区`,
  usageLead: (n) => `共 ${n} 个国家和地区`,
  mapTitle: '使用范围地图',
  mapAria: (name) => `${name}在全球的使用范围地图`,
  mapLegendUsed: '使用该货币',
  mapLegendOther: '其他地区',
  converterTitle: (name) => `${name}快捷换算`,
  converterLead: '输入金额并选择目标货币，立即得到按最新参考汇率换算的结果。',
  converterAmount: '金额',
  converterAmountAria: (code) => `输入要换算的 ${code} 金额`,
  converterTo: '目标货币',
  converterToAria: '选择目标货币',
  converterResult: '换算结果',
  converterRateLine: (from, to, rate) => `1 ${from} = ${rate} ${to}`,
  converterInverseLine: (to, from, rate) => `1 ${to} = ${rate} ${from}`,
  enterAmount: '请输入要换算的金额',
  viewOnMap: '在世界汇率地图中查看',
  allCurrencies: '查看全部 145 种货币',
  rateTitle: (name, code) => `${name}（${code}）汇率一览`,
  rateLead: '下表显示 1 单位该货币可兑换的主要货币金额，以及反向汇率；加载页面后会自动更新为最新参考汇率。',
  rateCol: '目标货币',
  rateUpdated: (time) => `实时参考汇率 · ${time} 更新`,
  rateLoading: '正在获取实时汇率…',
  rateError: (time) => `实时接口暂不可用，当前显示内置参考快照（${time}）`,
  refresh: '刷新汇率',
  countriesTitle: '使用该货币的国家和地区',
  countriesLead: (n) => `共 ${n} 个国家和地区`,
  faqTitle: '常见问题',
  faqQ1: (name, code) => `${name}（${code}）是哪些国家和地区的货币？`,
  faqA1: (name, code, n, list) =>
    `目前共有 ${n} 个国家和地区使用${name}（${code}），包括${list}。其中有的是将${name}作为本国或本地区法定货币，有的是与邻国共用同一种货币。`,
  faqQ2: (name) => `${name}的货币代码和符号是什么？`,
  faqA2: (name, code, symbol, digits) =>
    `${name}的 ISO 4217 代码为 ${code}，常用货币符号为 ${symbol}；按国际常用格式，其小数位为${digits}。`,
  faqQ3: (name, targetName, targetCode) => `1 ${name}等于多少${targetName}（${targetCode}）？`,
  faqA3: (code, rate, targetCode) =>
    `按页面最新的参考汇率，1 ${code} = ${rate} ${targetCode}。汇率会随国际市场实时波动，页面数据仅供参考，实际兑换请以银行或支付机构的实时报价为准。`,
  faqQ4: (name) => `${name}的辅币单位是什么？`,
  faqA4: (_name, minorText) => minorText,
  dataTitle: '数据来源与换算口径',
  dataText:
    '货币代码、符号、小数位与使用国家整理自 ISO 4217 与公开地理资料；汇率来自公开的 ExchangeRate-API 等参考数据源，以美元为基准交叉换算得到任意两种货币之间的汇率（金额 ÷ 基准汇率 × 目标汇率）。',
  disclaimer: '汇率数据仅供参考，不构成任何投资或交易建议。',
  relatedTitle: '继续探索',
  related: [
    {
      title: '汇率小工具',
      desc: '在世界地图上点击任意国家，输入一笔钱，实时换算成当地货币，并一览 205 个国家和地区的汇率。',
      to: '/currency-map',
      cta: '打开汇率小工具',
    },
    {
      title: '世界货币大全',
      desc: '按代码浏览全部 145 种货币，对比符号、使用范围与实时汇率。',
      to: '/currency-map/currencies',
      cta: '浏览全部货币',
    },
    {
      title: '国别事实',
      desc: '美国、英国、日本等八国的首都、人口、面积、货币与互动地图。',
      to: '/countries',
      cta: '查看国别事实',
    },
  ],
  schemaName: (name, code) => `${name}（${code}）货币介绍`,
  schemaDesc: (name, code) => `${name}（${code}）的发行机构、符号、辅币、使用范围与实时汇率。`,
};

const EN_DETAIL: CurrencyDetailCopy = {
  // 英文标题上限 70 字符（clampTitle），长币名不再被截成「…」：放得下才拼品牌后缀
  metaTitle: (name, code) => {
    const core = `${name} (${code}) – Rates, Symbol & Countries`;
    return core.length <= 53 ? `${core} | Planet Catcher` : core;
  },
  metaDesc: (name, code, n, _list) =>
    `${name} (${code}) currency profile: issuer, symbol, minor unit, live rates and converter, plus ${n} countries and regions using it.`,
  crumbMap: 'Currency Map',
  crumbHub: 'World Currencies',
  kicker: 'CURRENCY PROFILE · ISO 4217',
  stats: {
    code: 'ISO code',
    symbol: 'Symbol',
    issuer: 'Issuing authority',
    minor: 'Minor unit',
    digits: 'Decimal places',
    users: 'Countries / regions',
  },
  noMinor: 'No minor unit',
  digitsValue: (n) => (n === 0 ? '0 (whole units)' : `${n}`),
  minorRatioValue: (ratio, minor) => `1 : ${ratio} (${minor})`,
  introTitle: (name) => `About the ${name}`,
  usageParagraph: (name, code, n, list) =>
    `The ${name} (${code}) is used as legal tender or circulating currency in ${n} countries and regions, including ${list}. The rates and converter below use this currency as the base and can be switched to any other currency.`,
  usageTitle: (name) => `Where the ${name} is used`,
  usageLead: (n) => `${n} ${n === 1 ? 'country / region' : 'countries / regions'}`,
  mapTitle: 'Where it is used',
  mapAria: (name) => `World map showing where the ${name} is used`,
  mapLegendUsed: 'Uses this currency',
  mapLegendOther: 'Other areas',
  converterTitle: (name) => `${name} converter`,
  converterLead: 'Enter an amount and pick a target currency to convert at the latest reference rate.',
  converterAmount: 'Amount',
  converterAmountAria: (code) => `Amount in ${code}`,
  converterTo: 'Target currency',
  converterToAria: 'Choose a target currency',
  converterResult: 'Result',
  converterRateLine: (from, to, rate) => `1 ${from} = ${rate} ${to}`,
  converterInverseLine: (to, from, rate) => `1 ${to} = ${rate} ${from}`,
  enterAmount: 'Enter an amount to convert',
  viewOnMap: 'View on the world currency map',
  allCurrencies: 'Browse all 145 currencies',
  rateTitle: (name, code) => `${name} (${code}) exchange rates`,
  rateLead:
    'The table shows how much one unit of this currency is worth in major currencies, plus the inverse rate. Rates update to the latest reference values after the page loads.',
  rateCol: 'Currency',
  rateUpdated: (time) => `Live reference rates · updated ${time}`,
  rateLoading: 'Fetching live rates…',
  rateError: (time) => `Live API unavailable — showing the built-in reference snapshot (${time})`,
  refresh: 'Refresh rates',
  countriesTitle: 'Countries and regions using this currency',
  countriesLead: (n) => `${n} ${n === 1 ? 'country / region' : 'countries / regions'}`,
  faqTitle: 'Frequently asked questions',
  faqQ1: (name, code) => `Which countries and regions use the ${name} (${code})?`,
  faqA1: (name, code, n, list) =>
    `The ${name} (${code}) is currently used in ${n} countries and regions, including ${list}. Some use it as their own legal tender while others share it with neighbouring economies.`,
  faqQ2: (name) => `What are the currency code and symbol of the ${name}?`,
  faqA2: (_name, code, symbol, digits) =>
    `Its ISO 4217 code is ${code} and its common symbol is ${symbol}. In the usual international format it has ${digits} decimal places.`,
  faqQ3: (name, targetName, targetCode) => `How much is 1 ${name} in ${targetName} (${targetCode})?`,
  faqA3: (code, rate, targetCode) =>
    `At the latest reference rate on this page, 1 ${code} = ${rate} ${targetCode}. Exchange rates move continuously; figures here are for reference only — check your bank or payment provider for the live quote.`,
  faqQ4: (name) => `What is the minor unit of the ${name}?`,
  faqA4: (_name, minorText) => minorText,
  dataTitle: 'Data sources and method',
  dataText:
    'Currency codes, symbols, decimal places and users are compiled from ISO 4217 and public geographic references. Exchange rates come from public reference sources such as ExchangeRate-API; cross rates are calculated through the US dollar (amount ÷ base rate × target rate).',
  disclaimer: 'Rates are for reference only and do not constitute investment or trading advice.',
  relatedTitle: 'Keep exploring',
  related: [
    {
      title: 'Global Currency Map',
      desc: 'Click any country on the world map, enter an amount and convert it live, with rates for 205 countries and regions.',
      to: '/currency-map',
      cta: 'Open the currency map',
    },
    {
      title: 'World Currency List',
      desc: 'Browse all 145 currencies by code and compare symbols, users and live rates.',
      to: '/currency-map/currencies',
      cta: 'Browse all currencies',
    },
    {
      title: 'Country Facts',
      desc: 'Capital, population, area, currency and interactive maps for eight countries.',
      to: '/countries',
      cta: 'View country facts',
    },
  ],
  schemaName: (name, code) => `${name} (${code}) currency profile`,
  schemaDesc: (name, code) => `Issuer, symbol, minor unit, users and live rates of the ${name} (${code}).`,
};

const HANT_HUB: { value: CurrencyHubCopy | null } = { value: null };
const HANT_DETAIL: { value: CurrencyDetailCopy | null } = { value: null };

export function getCurrencyHubCopy(lang: Lang): CurrencyHubCopy {
  if (lang === 'en') return EN_HUB;
  if (lang === 'ko') return KO_CURRENCY_HUB;
  if (lang === 'ja') return JA_CURRENCY_HUB;
  if (lang === 'zh-hant') {
    if (!HANT_HUB.value) HANT_HUB.value = hantDeep(ZH_HUB);
    return HANT_HUB.value;
  }
  return ZH_HUB;
}

export function getCurrencyDetailCopy(lang: Lang): CurrencyDetailCopy {
  if (lang === 'en') return EN_DETAIL;
  if (lang === 'ko') return KO_CURRENCY_DETAIL;
  if (lang === 'ja') return JA_CURRENCY_DETAIL;
  if (lang === 'zh-hant') {
    if (!HANT_DETAIL.value) HANT_DETAIL.value = hantDeep(ZH_DETAIL);
    return HANT_DETAIL.value;
  }
  return ZH_DETAIL;
}
