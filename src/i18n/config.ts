// 站点国际化（i18n）基础配置。
//
// 语言版本的唯一判据是 **URL 前缀**，不是 localStorage、不是 navigator.language。
// 为什么：本站是 SSG，dist 里每个 URL 都是一份预渲染好的静态 HTML。
// 若首帧语言取自 localStorage，服务端渲染时读不到它（预渲染环境没有 localStorage），
// 就会产出中文 DOM、客户端却按英文渲染，hydrateRoot 判 mismatch 后整棵丢弃重建 ——
// 爬虫执行 JS 时看到整页 DOM 被替换，正是要避免的情况。
// localStorage / navigator.language 只用于「引导用户去哪个版本的 URL」，不参与首帧渲染。

export type Lang = 'zh' | 'zh-hant' | 'en' | 'ja' | 'ko';

export const LANGS: Lang[] = ['zh', 'zh-hant', 'en', 'ja', 'ko'];

/** 走 content/<lang>/ 增量翻译管线的语言（默认语言简中除外；繁中由运行时转换全量镜像）。 */
export const CONTENT_LANGS: Lang[] = ['en', 'ja', 'ko'];

/** 是否为「按原文/译文对齐」的内容语言（en / ja / ko） */
export const isContentLang = (lang: Lang): lang is 'en' | 'ja' | 'ko' =>
  lang === 'en' || lang === 'ja' || lang === 'ko';

export const DEFAULT_LANG: Lang = 'zh';

/** 语言切换器上的显示名（各自用本语言书写，不翻译） */
export const LANG_LABEL: Record<Lang, string> = {
  zh: '中文',
  'zh-hant': '繁體中文',
  en: 'English',
  ja: '日本語',
  ko: '한국어',
};

/** <html lang> 属性值 */
export const HTML_LANG: Record<Lang, string> = {
  zh: 'zh-CN',
  'zh-hant': 'zh-Hant',
  en: 'en',
  ja: 'ja',
  ko: 'ko',
};

/** hreflang / OG 用的区域码 */
export const OG_LOCALE: Record<Lang, string> = {
  zh: 'zh_CN',
  'zh-hant': 'zh_TW',
  en: 'en_US',
  ja: 'ja_JP',
  ko: 'ko_KR',
};

/** hreflang 语言码（与 HTML_LANG 同值，x-default 单独处理） */
export const HREFLANG: Record<Lang, string> = {
  zh: 'zh-CN',
  'zh-hant': 'zh-Hant',
  en: 'en',
  ja: 'ja',
  ko: 'ko',
};

/** 英文版 URL 前缀。中文版不加前缀（保持既有 URL 不变，不影响已收录页面）。 */
export const EN_PREFIX = '/en';

/** 繁体中文（台湾正体）URL 前缀。简体中文仍为无前缀默认语言。 */
export const HANT_PREFIX = '/zh-hant';

/** 日文 / 韩文 URL 前缀 */
export const JA_PREFIX = '/ja';
export const KO_PREFIX = '/ko';

/** 各语言 URL 前缀（简中无前缀） */
export const LANG_PREFIX: Record<Lang, string> = {
  zh: '',
  'zh-hant': HANT_PREFIX,
  en: EN_PREFIX,
  ja: JA_PREFIX,
  ko: KO_PREFIX,
};

/** 从路径推断语言。命中某个语言前缀则取该语言，其余简中。 */
export function langFromPath(pathname: string): Lang {
  const p = pathname || '/';
  if (p === HANT_PREFIX || p.startsWith(`${HANT_PREFIX}/`)) return 'zh-hant';
  if (p === EN_PREFIX || p.startsWith(`${EN_PREFIX}/`)) return 'en';
  if (p === JA_PREFIX || p.startsWith(`${JA_PREFIX}/`)) return 'ja';
  if (p === KO_PREFIX || p.startsWith(`${KO_PREFIX}/`)) return 'ko';
  return 'zh';
}

/** 去掉语言前缀，返回与语言无关的路径。/en/learn/xxx -> /learn/xxx；/en -> / */
export function stripLang(pathname: string): string {
  const p = pathname || '/';
  const lang = langFromPath(p);
  if (lang === 'zh') return p;
  const prefix = LANG_PREFIX[lang];
  const rest = p.slice(prefix.length); // '/learn/xxx' 或 ''
  return rest === '' ? '/' : rest;
}

/** 给路径加上语言前缀。'/' 在非默认语言下是该语言前缀本身，其余是前缀 + path */
export function withLang(pathname: string, lang: Lang): string {
  const base = stripLang(pathname);
  const prefix = LANG_PREFIX[lang];
  if (!prefix) return base;
  return base === '/' ? prefix : prefix + base;
}

/** 是否为英文路径（含 /en 本身） */
export const isEnPath = (pathname: string): boolean => langFromPath(pathname) === 'en';

/** React 路由有繁中镜像，public/maps 下独立生成的目录和地区详情只提供简中。 */
export function hasZhHantVersion(pathname: string): boolean {
  return !/^\/maps\/[^/]+\/(?:catalog|(?:countries|libraries|provinces)\/[^/]+)\/?$/.test(
    stripLang(pathname.split(/[?#]/)[0]),
  );
}

// 英文内容键清单（src/data/content-index.en.keys.json）：由 gen-content-index.mjs 扫描
// content/en/<folder>/<slug>.md 生成，是英文索引（content-index.en.json）的轻量投影。
// 「某篇详情页有没有英文版」的唯一判据就是这份清单里有没有同 slug 的键 ——
// 与预渲染清单（site-routes.mjs）、英文正文加载（content.ts）同源，不可能漂移。
// 这里只放键 + 各目录计数，完整英文索引由 content.ts 按需动态加载，不进主 bundle。
// 文件缺失（首次 clone 尚未 gen）时按空处理。
import enKeysRaw from '../data/content-index.en.keys.json';
import jaKeysRaw from '../data/content-index.ja.keys.json';
import koKeysRaw from '../data/content-index.ko.keys.json';
import fxCurrencyCodesRaw from '../data/fx-currency-codes.json';

type KeysFile = { keys?: string[]; counts?: Record<string, number> };
const KEYS_BY_LANG: Record<'en' | 'ja' | 'ko', KeysFile> = {
  en: (enKeysRaw as unknown as KeysFile) || {},
  ja: (jaKeysRaw as unknown as KeysFile) || {},
  ko: (koKeysRaw as unknown as KeysFile) || {},
};

const DETAIL_KEYS_BY_LANG: Record<'en' | 'ja' | 'ko', Set<string>> = {
  en: new Set(KEYS_BY_LANG.en.keys || []),
  ja: new Set(KEYS_BY_LANG.ja.keys || []),
  ko: new Set(KEYS_BY_LANG.ko.keys || []),
};

/** 该板块 + slug 是否有该语言的正文（content/<lang>/ 下存在对应 md） */
export function hasLocalizedDetail(lang: 'en' | 'ja' | 'ko', folder: string, slug: string): boolean {
  return DETAIL_KEYS_BY_LANG[lang].has(`${folder}/${slug}`);
}

/** `<板块路径前缀>/<slug>` -> true，如 `learn/china-ancient-capitals`（英文便利写法） */
export function hasEnglishDetail(folder: string, slug: string): boolean {
  return hasLocalizedDetail('en', folder, slug);
}

/**
 * 拥有英文版的**固定路由**清单。
 *
 * ⚠️ 必须与 scripts/site-routes.mjs 的 staticRoutes 减去 EN_EXCLUDE 保持一致：
 *    那边决定「预渲染哪些 /en/* 页面」，这边决定「页面声明哪些 hreflang」。
 *    两边不同步 → hreflang 指向 dist 里不存在的 /en 地址（死链声明）。
 *    为此 check-seo.mjs 会逐页校验 hreflang 目标可落地，漂移会让构建失败。
 *
 * 静态页与列表页整目录放开；内容详情页按「该 slug 是否真有 content/en/ 下的 md」
 * 逐篇判断（见 hasEnglishVersion），有多少篇英文内容就放开多少篇。
 */
const FX_CURRENCY_CODE_SET = new Set<string>(
  Array.isArray(fxCurrencyCodesRaw) ? (fxCurrencyCodesRaw as string[]) : [],
);

const EN_STATIC_ROUTES = new Set([
  '/',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/works',
  '/learn',
  '/tools',
  '/games',
  '/maps',
  '/currency-map',
  '/currency-map/currencies',
  '/my',
  '/subdomains',
  '/downloads',
  // 儿童地理板块（P0）：与 scripts/site-routes.mjs 的 staticRoutes 同口径
  '/geography-for-kids',
  '/quiz/flags',
  '/quiz/capitals',
  '/quiz/continents',
  '/worksheets',
  // 教师/学生板块（P1）：与 scripts/site-routes.mjs 的 staticRoutes 同口径
  '/geography-quiz',
  '/quiz/us-states',
  '/countries',
  '/countries/usa',
  '/countries/uk',
  '/countries/canada',
  '/countries/india',
  '/countries/australia',
  '/countries/japan',
  '/countries/germany',
  '/countries/france',
  '/teacher-resources',
  // 全站搜索页同样有英文版（noindex 页不输出 hreflang，这里只是让预渲染与重定向口径一致）
  '/search',
]);

/**
 * 各板块各语言条目数（按 content/<lang> 下的 md 计）。
 * 列表页只展示有该语言正文的条目（localizedPool），所以分页页数按它算，
 * 与 scripts/site-routes.mjs 的 localizedPagedRoutes 同源。
 */
const COUNT_BY_LANG: Record<'en' | 'ja' | 'ko', Record<string, number>> = {
  en: KEYS_BY_LANG.en.counts || {},
  ja: KEYS_BY_LANG.ja.counts || {},
  ko: KEYS_BY_LANG.ko.counts || {},
};

/** 列表页每页条数（与 src/lib/pagination.ts 的 PAGE_SIZE、site-routes 的 PAGE_SIZES 一致） */
const EN_PAGE_SIZE: Record<string, number> = {
  learn: 18,
  downloads: 24,
  maps: 12,
  games: 12,
  works: 12,
};

/**
 * 该路径在目标语言站是否有真实对应的页面。
 *
 * 用于生成 hreflang：**没有对应语言版的页面绝不能声明该语言的 hreflang**。
 * 内容语言（en / ja / ko）按 slug 增量接入：静态页整目录放开，内容详情页逐篇判断
 * （content/<lang>/ 下是否真有同 slug 的 md）。多级路径（/maps/<slug>/catalog、
 * /maps/<slug>/full、/tag/x）都落在白名单之外。
 *
 * ⚠️ 必须与 scripts/site-routes.mjs 的预渲染清单同口径，check-seo.mjs 会逐页校验
 *    hreflang 目标可落地，漂移会让构建失败。
 */
export function hasLocalizedVersion(pathname: string, lang: Lang): boolean {
  if (lang === 'zh') return true;
  if (lang === 'zh-hant') return hasZhHantVersion(pathname);
  const p = stripLang(pathname || '/');
  // 分页页（/learn/page/3）跟着列表页走，但页数按该语言的条目数算。
  const pageMatch = /^(.*)\/page\/(\d+)\/?$/.exec(p);
  if (pageMatch) {
    const base = pageMatch[1] || '/';
    const n = Number(pageMatch[2]);
    const folder = base.replace(/^\//, '');
    const size = EN_PAGE_SIZE[folder];
    if (!EN_STATIC_ROUTES.has(base) || !size) return false;
    const pages = Math.max(1, Math.ceil((COUNT_BY_LANG[lang][folder] || 0) / size));
    return n >= 2 && n <= pages;
  }
  const stripped = p.replace(/\/page\/\d+\/?$/, '') || '/';
  const base = stripped === '/' ? '/' : stripped.replace(/\/+$/, '');
  if (EN_STATIC_ROUTES.has(base)) return true;
  // 货币介绍页（/currency-map/usd 等）：145 种货币各语言都有正文。
  const currencyMatch = /^\/currency-map\/([a-z]{3})$/.exec(base);
  if (currencyMatch) return FX_CURRENCY_CODE_SET.has(currencyMatch[1].toUpperCase());
  // 内容详情页（/learn/xxx 等单级路径）：只有 content/<lang>/ 下真实存在同 slug 的 md。
  const m = /^\/(works|maps|games|tools|articles|learn|downloads)\/([^/]+)$/.exec(base);
  if (!m) return false;
  let slug = m[2];
  try {
    slug = decodeURIComponent(slug);
  } catch {
    /* 非法编码按原样查，查不到即无该语言版 */
  }
  return hasLocalizedDetail(lang, m[1], slug);
}

/** 兼容旧调用：英文站是否有对应页面 */
export function hasEnglishVersion(pathname: string): boolean {
  return hasLocalizedVersion(pathname, 'en');
}
