// 汇率小工具（/currency-map）的页面文案。
// 中文为基准稿，英文为对应翻译，繁体中文在读取时由 hantDeep 统一转换（与站点其它板块一致）。

import type { Lang } from './config';
import { hant, hantDeep } from '@/lib/hant';
import { KO_FX } from './ko/hubCopy';
import { JA_FX } from './ja/hubCopy';

export interface FxCopy {
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  crumb: string;
  kicker: string;
  h1: string;
  lead: string;
  tags: (placeCount: number, currencyCount: number) => string[];
  tickerTitle: string;
  ticker: { pair: string; from: string; to: string; per: number }[];

  sourceLabel: string;
  sourceHint: string;
  amountLabel: string;
  amountPlaceholder: string;
  amountAria: string;
  amountInvalid: string;
  quickLabel: string;
  quickAmounts: number[];
  selectTitle: string;
  selectSearchPlaceholder: string;
  selectSearchAria: string;
  selectEmpty: string;
  selectPopular: string;
  selectAll: string;
  selectButtonAria: (name: string, code: string) => string;

  liveLoading: string;
  liveUpdated: (time: string) => string;
  liveError: (time: string) => string;
  refresh: string;
  refreshAria: string;
  liveNote: string;
  snapshotNote: string;
  updatedLabel: string;

  mapHint: string;
  mapAria: string;
  legendTitle: string;
  legendLow: string;
  legendHigh: string;
  legendSource: string;
  legendTarget: string;
  legendNoData: string;
  mapCredit: string;
  tooltipHint: string;
  tooltipNoRate: string;

  spotlightKicker: string;
  currencyProfile: (name: string) => string;
  currenciesHub: string;
  spotlightChangeHint: string;
  noRateValue: string;
  enterAmount: string;
  rateLine: (fromCode: string, toCode: string, rate: string) => string;
  inverseLine: (toCode: string, fromCode: string, rate: string) => string;
  swap: string;
  swapHint: string;
  fromBadge: string;
  destBadge: string;
  currencyLabel: string;

  quickTitle: string;
  quickLead: string;

  listTitle: string;
  listLead: string;
  listSearchPlaceholder: string;
  listSearchAria: string;
  listSortLabel: string;
  sortPopular: string;
  sortDesc: string;
  sortAsc: string;
  sortCode: string;
  listCount: (shown: number, total: number) => string;
  listShowAll: (n: number) => string;
  listShowLess: string;
  listEmpty: string;
  listClear: string;
  listSelected: string;
  listAmountAria: (place: string, code: string, amount: string) => string;

  howTitle: string;
  howSteps: { step: string; title: string; body: string }[];

  dataTitle: string;
  dataParas: string[];
  dataSourceLine: (provider: string, time: string) => string;
  dataDisclaimer: string;

  faqTitle: string;
  faqs: { q: string; a: string }[];

  relatedTitle: string;
  related: { title: string; desc: string; to: string; cta: string }[];

  schemaName: string;
  schemaDesc: string;
}

const ZH: FxCopy = {
  metaTitle: '汇率小工具 - 实时汇率换算与各国货币查询｜星球小捕手',
  metaDesc:
    '选择国家、输入金额，在全球互动地图上实时查看换算成各国货币的金额。覆盖 200 多个国家和地区、145 种货币，点击地图即可切换目标国家，支持离线快照。',
  keywords: [
    '汇率小工具',
    '汇率地图',
    '实时汇率',
    '汇率换算',
    '货币转换',
    '各国汇率',
    '人民币汇率',
    '美元汇率',
    '世界货币',
    '外汇牌价',
  ],
  crumb: '汇率小工具',
  kicker: 'GLOBAL CURRENCY ATLAS · 实时汇率',
  h1: '汇率小工具',
  lead:
    '选一个国家，输入一笔钱，看它在世界每个角落值多少。点击地图上的任意国家，实时换算成当地货币——不用查表格，也不用记货币代码。',
  tags: (_p, c) => ['实时参考汇率', `覆盖 ${_p} 个国家和地区`, `${c} 种货币`, '点击地图即换算'],
  tickerTitle: '参考汇率',
  ticker: [
    { pair: 'USD / CNY', from: 'USD', to: 'CNY', per: 1 },
    { pair: 'EUR / CNY', from: 'EUR', to: 'CNY', per: 1 },
    { pair: 'GBP / CNY', from: 'GBP', to: 'CNY', per: 1 },
    { pair: '100 JPY / CNY', from: 'JPY', to: 'CNY', per: 100 },
  ],

  sourceLabel: '基准国家 / 地区',
  sourceHint: '你手里持有的货币',
  amountLabel: '金额',
  amountPlaceholder: '输入金额，例如 1000',
  amountAria: '输入要换算的金额',
  amountInvalid: '请输入大于等于 0 的有效金额',
  quickLabel: '常用金额',
  quickAmounts: [100, 500, 1000, 10000],
  selectTitle: '选择国家或地区',
  selectSearchPlaceholder: '搜索国家、货币或代码…',
  selectSearchAria: '搜索国家或地区',
  selectEmpty: '没有找到匹配的国家或地区',
  selectPopular: '常用',
  selectAll: '全部',
  selectButtonAria: (name, code) => `基准：${name}（${code}），点击更换`,

  liveLoading: '正在获取实时汇率…',
  liveUpdated: (time) => `实时汇率 · ${time} 更新`,
  liveError: (time) => `实时数据源暂不可用 · 显示快照（${time}）`,
  refresh: '刷新',
  refreshAria: '刷新实时汇率',
  liveNote: '公开中间价，仅供参考',
  snapshotNote: '离线快照，仅供参考',
  updatedLabel: '数据时间',

  mapHint: '点击地图上的国家，设为换算目标',
  mapAria: '世界汇率互动地图：颜色越暖代表当地货币的面额数字越大，点击国家可切换换算目标',
  legendTitle: '本币面额数字（对数）',
  legendLow: '小',
  legendHigh: '大',
  legendSource: '基准',
  legendTarget: '目标',
  legendNoData: '无数据',
  mapCredit: '底图 Natural Earth · 汇率 ExchangeRate-API',
  tooltipHint: '点击设为目标',
  tooltipNoRate: '暂无汇率',

  spotlightKicker: '换算结果',
  currencyProfile: (name) => `查看${name}介绍`,
  currenciesHub: '世界货币大全',
  spotlightChangeHint: '点击地图或下方列表可切换目标',
  noRateValue: '暂无该币种汇率',
  enterAmount: '请输入要换算的金额',
  rateLine: (fromCode, toCode, rate) => `1 ${fromCode} = ${rate} ${toCode}`,
  inverseLine: (toCode, fromCode, rate) => `1 ${toCode} = ${rate} ${fromCode}`,
  swap: '互换',
  swapHint: '把换算目标设为基准，基准变为目标',
  fromBadge: '基准',
  destBadge: '换算目标',
  currencyLabel: '货币',

  quickTitle: '热门货币',
  quickLead: '一键切换换算目标',

  listTitle: '世界各国汇率一览',
  listLead: '同一笔钱在各地换成的本币金额；支持按国家、货币代码或币种名称搜索。',
  listSearchPlaceholder: '搜索国家或货币（如 日本、EUR、yen）',
  listSearchAria: '搜索汇率列表',
  listSortLabel: '排序',
  sortPopular: '常用优先',
  sortDesc: '金额从高到低',
  sortAsc: '金额从低到高',
  sortCode: '货币代码 A–Z',
  listCount: (shown, total) => `显示 ${shown} / ${total} 个国家和地区`,
  listShowAll: (n) => `展开全部 ${n} 个国家和地区`,
  listShowLess: '收起列表',
  listEmpty: '没有匹配的国家或地区，换个关键词试试',
  listClear: '清空搜索',
  listSelected: '当前目标',
  listAmountAria: (place, code, amount) => `${place}：折合 ${amount}（${code}）`,

  howTitle: '三步看懂这张地图',
  howSteps: [
    {
      step: '01',
      title: '选基准',
      body: '在顶部选择你手里持有货币的国家或地区，比如中国（人民币）。',
    },
    {
      step: '02',
      title: '填金额',
      body: '输入任意金额，地图标签、换算结果卡片和下方列表会同时更新。',
    },
    {
      step: '03',
      title: '点地图',
      body: '点击地图上的任意国家，立刻看到这笔钱换成当地货币是多少；也可以随时互换基准与目标。',
    },
  ],

  dataTitle: '数据来源与换算口径',
  dataParas: [
    '页面打开时会从公开汇率接口获取以美元为基准的最新中间价，覆盖 145 种与地图相关的法定货币。若接口暂时不可用，会自动退回随站点发布的内置快照，并明确标注数据时间。',
    '任意两种货币之间采用交叉汇率换算：先按美元汇率把基准货币折算成美元，再折算成目标货币，即「金额 ÷ 美元兑基准货币 × 美元兑目标货币」。地图配色按汇率的对数分档，颜色越暖，代表同一笔钱换成当地货币后的面额数字越大。',
    '外币汇率多为每日更新一次的参考中间价，不是银行柜台现钞买卖价，也不含手续费和点差。实际换汇请以银行、兑换点或支付平台成交时的报价为准。',
  ],
  dataSourceLine: (provider, time) => `当前数据：${provider} · 数据时间 ${time}`,
  dataDisclaimer: '汇率仅供参考，不构成任何投资或交易建议。',

  faqTitle: '常见问题',
  faqs: [
    {
      q: '这张汇率地图怎么用？',
      a: '先在顶部选择基准国家或地区并输入金额，地图上会显示主要国家的换算金额；点击任意国家、地图标签或下方列表，就能把该国家设为换算目标并查看完整汇率。',
    },
    {
      q: '汇率是实时的吗？多久更新一次？',
      a: '页面每次打开都会请求公开汇率接口，拿到的是以美元为基准的最新中间价，通常每个自然日更新一次。实时接口不可用时会展示内置快照，并标注具体的数据时间。',
    },
    {
      q: '为什么有些国家用同一种货币？',
      a: '例如德国、法国等欧元区国家都使用欧元（EUR），塞内加尔等西非国家共用西非法郎（XOF）。这些国家在列表中会分别列出，但换算金额相同。',
    },
    {
      q: '地图上的颜色代表什么？',
      a: '颜色代表该货币相对美元的面额数字大小，按对数分档。颜色越暖，说明 1 单位基准货币能换到越多的当地货币；没有可用汇率或未纳入统计的地区显示为深灰蓝色。',
    },
    {
      q: '为什么个别国家或地区没有显示金额？',
      a: '部分小国、地区或缺乏可靠公开汇率的货币不在公开接口的覆盖范围内，页面会以「无数据」处理，不影响其他国家和地区的换算。',
    },
    {
      q: '可以把它当作换汇依据吗？',
      a: '不建议。这里展示的是公开参考中间价，不含银行点差、手续费和现钞价差；实际换汇金额请以银行、兑换点或支付平台的成交报价为准。',
    },
  ],

  relatedTitle: '继续探索',
  related: [
    {
      title: '国别事实',
      desc: '对比美国、日本、德国等八个国家的首都、人口、面积与货币。',
      to: '/countries',
      cta: '查看国别事实',
    },
    {
      title: '互动地图',
      desc: '人口、河流、航线、卫星影像等可以点、可以查的可视化地图。',
      to: '/maps',
      cta: '浏览互动地图',
    },
    {
      title: '地理小工具',
      desc: '经纬度查询、时区换算等实用小工具合集。',
      to: '/tools',
      cta: '打开小工具',
    },
  ],

  schemaName: '汇率小工具 - 实时汇率换算',
  schemaDesc: '选择国家并输入金额，在互动世界地图上实时换算成各国货币的免费在线工具。',
};

const EN: FxCopy = {
  metaTitle: 'Currency Map – Live Exchange Rates for 200+ Countries | Planet Catcher',
  metaDesc:
    'Pick a country, enter an amount, and see it converted into currencies around the world on an interactive map. Covers 200+ countries and regions and 145 currencies, with live reference rates and an offline snapshot.',
  keywords: [
    'currency map',
    'exchange rate map',
    'currency converter map',
    'live exchange rates',
    'world currencies',
    'currency conversion',
    'FX rates',
  ],
  crumb: 'Currency Map',
  kicker: 'GLOBAL CURRENCY ATLAS · LIVE RATES',
  h1: 'Global Currency Map',
  lead:
    'Pick a country, enter an amount, and see what it is worth around the world. Click any country on the map to convert in real time — no tables to scan, no currency codes to memorize.',
  tags: (_p, c) => ['Live reference rates', `${_p} countries & regions`, `${c} currencies`, 'Click the map to convert'],
  tickerTitle: 'Reference rates',
  ticker: [
    { pair: 'USD / CNY', from: 'USD', to: 'CNY', per: 1 },
    { pair: 'EUR / USD', from: 'EUR', to: 'USD', per: 1 },
    { pair: 'GBP / USD', from: 'GBP', to: 'USD', per: 1 },
    { pair: 'USD / JPY', from: 'USD', to: 'JPY', per: 1 },
  ],

  sourceLabel: 'Base country / region',
  sourceHint: 'The currency you hold',
  amountLabel: 'Amount',
  amountPlaceholder: 'Enter an amount, e.g. 1000',
  amountAria: 'Amount to convert',
  amountInvalid: 'Enter a valid amount of 0 or more',
  quickLabel: 'Quick amounts',
  quickAmounts: [100, 500, 1000, 10000],
  selectTitle: 'Choose a country or region',
  selectSearchPlaceholder: 'Search country, currency or code…',
  selectSearchAria: 'Search countries or regions',
  selectEmpty: 'No matching country or region',
  selectPopular: 'Popular',
  selectAll: 'All',
  selectButtonAria: (name, code) => `Base: ${name} (${code}). Click to change.`,

  liveLoading: 'Fetching live exchange rates…',
  liveUpdated: (time) => `Live rates · updated ${time}`,
  liveError: (time) => `Live source unavailable · showing snapshot (${time})`,
  refresh: 'Refresh',
  refreshAria: 'Refresh live exchange rates',
  liveNote: 'Public mid-market rates, for reference only',
  snapshotNote: 'Offline snapshot, for reference only',
  updatedLabel: 'Data time',

  mapHint: 'Click a country on the map to set it as the target',
  mapAria:
    'Interactive world currency map: warmer colors mean larger local-currency numbers. Click a country to change the conversion target.',
  legendTitle: 'Local currency amount (log scale)',
  legendLow: 'Low',
  legendHigh: 'High',
  legendSource: 'Base',
  legendTarget: 'Target',
  legendNoData: 'No data',
  mapCredit: 'Basemap Natural Earth · Rates ExchangeRate-API',
  tooltipHint: 'Click to set as target',
  tooltipNoRate: 'No rate available',

  spotlightKicker: 'Conversion result',
  currencyProfile: (name) => `About the ${name}`,
  currenciesHub: 'World Currencies',
  spotlightChangeHint: 'Click the map or the list below to switch targets',
  noRateValue: 'No exchange rate available for this currency',
  enterAmount: 'Enter an amount to convert',
  rateLine: (fromCode, toCode, rate) => `1 ${fromCode} = ${rate} ${toCode}`,
  inverseLine: (toCode, fromCode, rate) => `1 ${toCode} = ${rate} ${fromCode}`,
  swap: 'Swap',
  swapHint: 'Make the target your base and the base your target',
  fromBadge: 'Base',
  destBadge: 'Target',
  currencyLabel: 'Currency',

  quickTitle: 'Popular currencies',
  quickLead: 'Switch the conversion target in one click',

  listTitle: 'Exchange rates around the world',
  listLead:
    'What the same amount becomes in local currency. Search by country, currency code or currency name.',
  listSearchPlaceholder: 'Search country or currency (e.g. Japan, EUR, yen)',
  listSearchAria: 'Search exchange rate list',
  listSortLabel: 'Sort',
  sortPopular: 'Popular first',
  sortDesc: 'Amount: high to low',
  sortAsc: 'Amount: low to high',
  sortCode: 'Currency code A–Z',
  listCount: (shown, total) => `Showing ${shown} of ${total} countries and regions`,
  listShowAll: (n) => `Show all ${n} countries and regions`,
  listShowLess: 'Show less',
  listEmpty: 'No matching country or region. Try another keyword.',
  listClear: 'Clear search',
  listSelected: 'Current target',
  listAmountAria: (place, code, amount) => `${place}: ${amount} (${code})`,

  howTitle: 'Read the map in three steps',
  howSteps: [
    {
      step: '01',
      title: 'Pick a base',
      body: 'Choose the country or region whose currency you hold at the top, for example China (CNY).',
    },
    {
      step: '02',
      title: 'Enter an amount',
      body: 'Type any amount. Map labels, the result card and the list below all update together.',
    },
    {
      step: '03',
      title: 'Click the map',
      body: 'Click any country to see what the amount becomes in local currency. Swap base and target at any time.',
    },
  ],

  dataTitle: 'Data sources and methodology',
  dataParas: [
    'When the page opens, it requests the latest USD-based mid-market rates from a public exchange-rate API, covering 145 fiat currencies linked to the map. If the API is temporarily unavailable, the page falls back to a built-in snapshot shipped with the site and clearly labels the data time.',
    'Any pair of currencies is converted with a cross rate: first convert the base currency to USD using its USD rate, then convert USD to the target currency — amount ÷ USD-per-base × USD-per-target. Map colors use a logarithmic scale of each currency’s USD rate: warmer colors mean larger local-currency numbers for the same amount.',
    'These are reference mid-market rates, typically updated once per business day. They are not bank cash buy/sell rates and exclude fees and spreads. For an actual exchange, use the quote from your bank, exchange bureau or payment provider.',
  ],
  dataSourceLine: (provider, time) => `Current data: ${provider} · data time ${time}`,
  dataDisclaimer: 'Rates are for reference only and are not investment or trading advice.',

  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'How do I use this currency map?',
      a: 'Choose a base country or region at the top and enter an amount. The map shows the converted amount on major countries; click any country, map label or list row to set it as the target and see the full exchange rate.',
    },
    {
      q: 'Are the exchange rates live? How often do they update?',
      a: 'Every time the page opens it requests a public exchange-rate API for the latest USD-based mid-market rates, which usually update once per calendar day. If the live API is unavailable, a built-in snapshot is shown with its data time clearly labelled.',
    },
    {
      q: 'Why do several countries share one currency?',
      a: 'Germany, France and other euro-area countries all use the euro (EUR), while Senegal and several West African countries share the West African CFA franc (XOF). They appear as separate places in the list but convert to the same amount.',
    },
    {
      q: 'What do the map colors mean?',
      a: 'Colors represent the size of each currency’s USD rate on a logarithmic scale. Warmer colors mean one unit of the base currency buys more units of the local currency. Places with no available rate appear in dark slate blue.',
    },
    {
      q: 'Why do some countries or regions show no amount?',
      a: 'Some small states, territories or currencies without a reliable public rate are not covered by the public API. They are treated as no data and do not affect conversions elsewhere.',
    },
    {
      q: 'Can I use these rates to exchange money?',
      a: 'No. These are public reference mid-market rates that exclude bank spreads, fees and cash-rate differences. For an actual exchange, rely on the quote from your bank, exchange bureau or payment provider.',
    },
  ],

  relatedTitle: 'Keep exploring',
  related: [
    {
      title: 'Country facts',
      desc: 'Compare capitals, populations, areas and currencies of eight countries.',
      to: '/countries',
      cta: 'View country facts',
    },
    {
      title: 'Interactive maps',
      desc: 'Clickable, searchable maps on population, rivers, shipping and satellite imagery.',
      to: '/maps',
      cta: 'Browse interactive maps',
    },
    {
      title: 'Geo tools',
      desc: 'A collection of handy tools such as coordinates and time-zone lookups.',
      to: '/tools',
      cta: 'Open the tools',
    },
  ],

  schemaName: 'Global Currency Map – Live Exchange Rate Converter',
  schemaDesc:
    'A free interactive world map that converts an amount in one country’s currency into currencies around the world in real time.',
};

const HANT_CACHE: { value: FxCopy | null } = { value: null };

export function getFxCopy(lang: Lang): FxCopy {
  if (lang === 'en') return EN;
  if (lang === 'ko') return KO_FX;
  if (lang === 'ja') return JA_FX;
  if (lang === 'zh-hant') {
    if (!HANT_CACHE.value) {
      const base = hantDeep(ZH);
      // hantDeep 只转换「返回字符串」的函数；tags 返回数组，需要逐项转换
      HANT_CACHE.value = { ...base, tags: (p, c) => base.tags(p, c).map((s) => hant(s)) };
    }
    return HANT_CACHE.value;
  }
  return ZH;
}
