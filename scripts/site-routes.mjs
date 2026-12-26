// 全站路由清单的唯一来源：prerender.mjs 与 gen-sitemap.mjs 共用。
// 以前两份脚本各维护一份 staticRoutes，导致 /changelog 只进了 sitemap 却没被预渲染。

import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { ModuleRunner, ESModulesEvaluator, createNodeImportMeta } from 'vite/module-runner';
import { createServerModuleRunnerTransport } from 'vite';

/** 站点 baseURL —— 与 src/lib/seo.tsx 的 SITE 保持一致 */
export const SITE = 'https://planetgis.cn';

/**
 * 给 vite 实例打补丁：用自定义 transport 的 ModuleRunner 替换默认 ssrLoadModule。
 *
 * 背景：Vite 内部 ModuleRunner 的 transport 超时写死为 `transport.timeout ?? 6e4`
 * （60s，vite@7.3.1 module-runner.js），而 createServerModuleRunner 会把传入的
 * options.transport 覆盖掉，没有配置入口。当机器处于低内存/冷文件缓存状态时
 * （Windows 换页 + 杀软实时扫描），单个模块的首次 transform 可能超过 60s，
 * 预渲染就会稳定报 "transport invoke timed out after 60000ms"。
 *
 * 这里直接构造 ModuleRunner 并把 timeout 放宽到 10 分钟，行为与默认
 * ssrLoadModule 一致（仅绕过 vite 内部 moduleGraph 登记与堆栈修复，构建脚本可接受）。
 * @param {import('vite').ViteDevServer} vite 已创建的 dev server 实例（就地修改）
 */
export function patchSsrLoadModuleTimeout(vite, timeoutMs = 600_000) {
  const env = vite.environments.ssr;
  const transport = Object.assign(
    createServerModuleRunnerTransport({ channel: env.hot }),
    { timeout: timeoutMs },
  );
  const runner = new ModuleRunner(
    {
      transport,
      createImportMeta: createNodeImportMeta,
      sourcemapInterceptor: false,
      hmr: false,
    },
    new ESModulesEvaluator(),
  );
  vite.ssrLoadModule = (url) => runner.import(url);
  return vite;
}

/** 不依赖内容文件的固定路由 */
export const staticRoutes = [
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
  // 全球汇率地图：中英繁三版都有正文（英文版纳入 EN_STATIC_ROUTES 白名单）
  '/currency-map',
  // 世界货币大全（货币介绍页索引）；145 个货币介绍页 /currency-map/<code> 由 getCurrencyRoutes() 生成
  '/currency-map/currencies',
  '/my',
  '/subdomains',
  '/wiki',
  '/downloads',
  '/changelog',
  '/geoquiz',
  '/geoshape',
  '/geotype',
  '/chinapuzzle',
  '/geodaily',
  // 儿童地理板块（P0）：枢纽页 + 三套在线测验 + 可打印练习册。中英两版都有正文，
  // 不在 EN_EXCLUDE 里，enRoutes() 会自动产出 /en 版本（hreflang 白名单见 i18n/config.ts）。
  '/geography-for-kids',
  '/quiz/flags',
  '/quiz/capitals',
  '/quiz/continents',
  '/worksheets',
  // 教师/学生板块（P1）：题库、美国 50 州测验、八国事实页（含 8 个详情）、教师资源。
  // 中英两版都有正文，不在 EN_EXCLUDE 里，enRoutes() 会自动产出 /en 版本。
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
  // 全站搜索页：预渲染保证直链可访问，但整页 noindex + 不进 sitemap
  //（裸 /search 没有可索引内容，结果全靠 ?q= query，而 query 不参与文件映射）。
  '/search',
];

/**
 * 暂不出英文版的路由。
 *
 * ⚠️ 必须与 src/i18n/config.ts 的 EN_STATIC_ROUTES（英文版白名单）保持一致：
 *    那边决定页面声明哪些 hreflang，这边决定实际预渲染哪些 /en 页面。
 *    两边漂移 → hreflang 指向 dist 里不存在的地址，check-seo.mjs 会判构建失败。
 *
 * - 四个游戏壳页：游戏本体是 public/games/<slug>/ 下的独立应用，界面文案仍是中文，
 *   给它们挂英文壳只会让人点进去看到中文界面，反而更困惑。等游戏本体做了 i18n 再放开。
 * - /wiki：GIS 资源导航收录的 172 个站点绝大多数是中文平台，英文用户用不上。
 * - /changelog：content/changelog.md 只有中文维护，/en/changelog 会是一整页中文；
 *   英文站导航与页脚已撤掉入口，这里也不预渲染，并 301 回中文页（见 gen-redirects）。
 */
const EN_EXCLUDE = new Set([
  '/changelog',
  '/geoquiz',
  '/geoshape',
  '/geotype',
  '/chinapuzzle',
  '/geodaily',
  '/japanpuzzle',
  '/wiki',
]);

/** 中文路由 -> 指定内容语言路由（加 /<lang> 前缀；'/' 特殊处理成 '/<lang>'） */
export function toLangRoute(route, lang) {
  return route === '/' ? `/${lang}` : `/${lang}${route}`;
}

/** 中文路由 -> 英文路由（加 /en 前缀；'/' 特殊处理成 '/en'） */
export function toEnRoute(route) {
  return toLangRoute(route, 'en');
}

/** 中文路由 -> 繁体中文路由（加 /zh-hant 前缀；'/' 特殊处理成 '/zh-hant'） */
export function toHantRoute(route) {
  return route === '/' ? '/zh-hant' : `/zh-hant${route}`;
}

/** 简体中文路由清单 -> 繁体中文路由清单（繁中站是简中站的全量镜像） */
export function hantRoutes(routes) {
  return routes.map(toHantRoute);
}

/**
 * 由轻量代码清单生成 145 个货币介绍页路由（/currency-map/usd 等，小写 ISO 4217 代码）。
 * 与 src/i18n/config.ts 的 hasEnglishVersion 同源，三语版本都有正文。
 */
export function getCurrencyRoutes() {
  try {
    const codes = JSON.parse(readFileSync(join(process.cwd(), 'src/data/fx-currency-codes.json'), 'utf-8'));
    return (Array.isArray(codes) ? codes : []).map((code) => `/currency-map/${String(code).toLowerCase()}`);
  } catch {
    return [];
  }
}

/** 由中文路由清单生成指定内容语言版路由清单 */
export function localizedRoutes(routes, lang) {
  return routes
    .filter((r) => !EN_EXCLUDE.has(r))
    .map((r) => toLangRoute(r, lang));
}

/** 由中文路由清单生成英文版路由清单 */
export function enRoutes(routes) {
  return localizedRoutes(routes, 'en');
}

// ===== 游戏全屏壳页（noindex + 移出 sitemap）=====
//
// /geoshape /geotype /chinapuzzle /geoquiz /geodaily 是游戏本体的全屏 iframe 壳，
// 预渲染正文只有 150~200 字，而 /games/<slug> 才是 2000 字左右的介绍页——
// 同一个游戏两个 URL，薄的那个与 /maps/<slug>/full 同样处理：
// 对搜索引擎 noindex, follow，权重集中到 /games/<slug>；用户分享的游玩链接照常可用。
//
// ⚠️ 与 src/AppShell.tsx 的 GAME_PATHS 是同一组路由（那边决定全屏布局）。
export const GAME_SHELL_PATHS = new Set(['/geoquiz', '/geoshape', '/geotype', '/chinapuzzle', '/geodaily', '/japanpuzzle']);

// ===== 薄内容页面（noindex + 移出 sitemap）=====
//
// downloads 里有 306 篇「国土空间规划」，全部套用同一份六段式模板：
// 批复底线指标 / 规划目标 / 空间格局 / 指标体系 ……
// 实测 8-gram 重合度中位 0.65，最高 0.89 —— 字数不少（中位 1732 字），
// 但读起来几乎是同一篇文章换了地名，搜索引擎判定为模板化重复内容。
// 这正是「收录数长期不涨」的核心：300 篇近似重复页在消耗抓取配额，
// 还拉低整站的页面质量信号，连累真正有内容的页面。
//
// 判据（两条同时满足）：
//   1. 属于 downloads / 国土空间规划 —— 只有这批页面共用模板；
//   2. 站内热度 < 5 —— 确实有人在搜的页面保留，不因模板化误伤。
//
// 2026-12 起去掉了原先的第三条「独有 8-gram < 400」：GSC 显示全站仅 1 页被编入索引、
// 708 页「已发现 - 尚未编入索引」，说明 Google 对整站的抓取意愿极低。
// 独有度 ≥ 400 的那 65 篇规划页依旧是同一份六段式模板（抽样两两相似度 0.77~0.89），
// 留着只会继续拖累整站评价。若以后给某篇规划页写了真正独有的解读，
// 把它的 slug 加进 THIN_KEEP 即可恢复收录。
// 处理方式是 noindex, follow：页面照常可访问、站内导航照常链接、权重照常传递，
// 只是不再占用索引位与抓取配额。
//
// ⚠️ 阈值集中在这里，prerender 与 gen-sitemap 都调用同一个函数，
//    避免出现「prerender 说 noindex、sitemap 还收录着」的矛盾信号。
const THIN_CATEGORY = '国土空间规划';
const THIN_HEAT_MAX = 5;
/** 人工豁免：内容已重写、确有独有价值的规划页 slug */
const THIN_KEEP = new Set([]);

/**
 * 返回应当 noindex 的详情页路径集合（形如 /downloads/<slug>）。
 * 读 src/data/content-index.json（由 gen-content-index.mjs 生成）
 * 与 src/data/heat.json（站内热度）。读不到就返回空集，构建照常进行。
 */
export function getThinDetailPaths() {
  const out = new Set();
  let rows;
  let heat;
  try {
    rows = JSON.parse(readFileSync(join(process.cwd(), 'src/data/content-index.json'), 'utf-8'));
    heat = JSON.parse(readFileSync(join(process.cwd(), 'src/data/heat.json'), 'utf-8'));
  } catch {
    return out;
  }
  for (const row of rows) {
    if (row.folder !== 'downloads') continue;
    const fm = row.fm || {};
    if (fm.category !== THIN_CATEGORY) continue;
    const slug = fm.slug || row.filename;
    if (THIN_KEEP.has(slug)) continue;
    if ((heat[slug] || 0) >= THIN_HEAT_MAX) continue;
    // 与 getAllDetailPaths() 同口径：slug 原样拼，不做 URL 编码
    out.add(`/downloads/${slug}`);
  }
  return out;
}

// ===== 列表分页页 =====
//
// 分页从 `?page=N` 改成路径式 `/learn/page/2`：
// 本站是 SSG + Cloudflare Pages 的扁平 `.html` 产物，query string 不参与文件映射，
// `/learn?page=2` 与 `/learn` 落到同一个 dist/learn.html —— 预渲染永远只有第 1 页，
// 第 2 页起的内容在静态 HTML 里没有任何**有效**入口（链接存在，但指向同一份页面）。
// 改成 `/learn/page/2 -> dist/learn/page/2.html` 后每页都是独立可抓取的 200 页面。
//
// ⚠️ PAGE_SIZES 必须与 src/lib/pagination.ts 的 PAGE_SIZE 一一对应：
//    那边决定页面怎么切片，这边决定要预渲染到第几页，漂移会产出死链或漏页。
const PAGE_SIZES = {
  learn: 18,
  downloads: 24,
  maps: 12,
  games: 12,
  works: 12,
};

/**
 * 由「条目总数 + 每页条数」算出分页路由（第 2 页起；第 1 页就是列表页本身）。
 * @param {string} base 列表页基路径，如 /learn
 * @param {number} total 该板块条目总数（**不过滤**，取全量）
 * @param {number} size 每页条数
 */
function pageRoutes(base, total, size) {
  const pages = Math.max(1, Math.ceil(total / size));
  const out = [];
  for (let p = 2; p <= pages; p++) out.push(`${base}/page/${p}`);
  return out;
}

/**
 * 汇总全部需要预渲染 / 进 sitemap 的路由（已去重）。
 * @param {import('vite').ViteDevServer} vite 用于 ssrLoadModule 读取内容层
 */
export async function collectRoutes(vite) {
  patchSsrLoadModuleTimeout(vite);
  const {
    ensureContentIndex,
    getAllDetailPaths,
    getAllTagPaths,
    getLocalizedDetailPaths,
    localizedPool,
    getLearns,
    getResources,
    getMaps,
    getGames,
    getWorks,
  } = await vite.ssrLoadModule('/src/lib/content.ts');
  // 内容索引已改为按需动态加载（不进主 bundle），构建脚本里先显式加载再调 getter。
  await ensureContentIndex(true);
  // 互动地图全屏壳页也需预渲染，否则直接访问 /maps/<slug> 会落到 404.html
  const { getVizMapPaths } = await vite.ssrLoadModule('/src/lib/vizmaps.ts');
  const pagedRoutes = [
    ...pageRoutes('/learn', getLearns().length, PAGE_SIZES.learn),
    ...pageRoutes('/downloads', getResources().length, PAGE_SIZES.downloads),
    ...pageRoutes('/maps', getMaps().length, PAGE_SIZES.maps),
    ...pageRoutes('/games', getGames().length, PAGE_SIZES.games),
    ...pageRoutes('/works', getWorks().length, PAGE_SIZES.works),
  ];
  const currencyRoutes = getCurrencyRoutes();
  const { lessons, lessonPath } = await vite.ssrLoadModule('/src/classroom/catalog.ts');
  const zhRoutes = [
    ...staticRoutes,
    '/classroom',
    ...lessons.map(lessonPath),
    ...pagedRoutes,
    ...currencyRoutes,
    ...getAllDetailPaths(),
    ...getAllTagPaths(),
    ...getVizMapPaths(),
  ];
  // 内容语言版（en / ja / ko）= 静态页 + 列表页（含分页）+ 有该语言正文的详情页。
  // 详情页按篇放开：getLocalizedDetailPaths(lang) 只列出 content/<lang>/ 下真实存在的 md，
  // 没有该语言正文的篇目不预渲染——那会产出「外语外壳 + 空正文」的废页面。
  // 这份清单与 hreflang 白名单（hasLocalizedVersion）同源，两边不可能漂移；
  // check-seo 逐页校验 hreflang 目标可落地，双重兜底。
  //
  // 分页必须按各语言的条目数算，不能复用中文的 pagedRoutes：
  // 列表页只展示有该语言正文的条目（localizedPool），按中文页数预渲染会产出大量空分页。
  const all = [...zhRoutes, ...hantRoutes(zhRoutes)];
  for (const lang of ['en', 'ja', 'ko']) {
    const langPagedRoutes = [
      ...pageRoutes('/learn', localizedPool(lang, getLearns()).length, PAGE_SIZES.learn),
      ...pageRoutes('/downloads', localizedPool(lang, getResources()).length, PAGE_SIZES.downloads),
      ...pageRoutes('/maps', localizedPool(lang, getMaps()).length, PAGE_SIZES.maps),
      ...pageRoutes('/games', localizedPool(lang, getGames()).length, PAGE_SIZES.games),
      ...pageRoutes('/works', localizedPool(lang, getWorks()).length, PAGE_SIZES.works),
    ];
    const langStatic = [
      ...staticRoutes,
      ...langPagedRoutes,
      ...currencyRoutes,
      ...getLocalizedDetailPaths(lang),
    ];
    all.push(...localizedRoutes(langStatic, lang));
  }
  return [...new Set(all)];
}

/**
 * 路由 -> dist 内的产物文件路径。
 *
 * 采用「扁平 .html」而非「目录 / index.html」：
 *   /about              -> dist/about.html
 *   /works/geo-xxx      -> dist/works/geo-xxx.html
 *   /                   -> dist/index.html
 *
 * 原因：Cloudflare Pages 对 `foo/index.html` 的规范地址是带斜杠的 `/foo/`，
 * 会把 `/foo` 308 跳到 `/foo/`；而本站 sitemap、canonical、站内链接用的全是
 * 无斜杠形式，于是爬虫每抓一个 URL 都先吃一次 308 —— 这正是百度抓取诊断
 * 标记「有跳转」的直接原因。改成 `foo.html` 后，无斜杠 URL 直接 200。
 *
 * 另：路径里的中文标签必须 decode 后落盘（dist/tag/地理.html）。
 * 之前写成了字面量 `dist/tag/%E5%9C%B0%E7%90%86/`，Cloudflare 解码请求路径后
 * 匹配不到该文件，导致所有 /tag/* 都落进 SPA 兜底、返回首页内容。
 */
export function routeToFile(dist, route) {
  if (route === '/') return join(dist, 'index.html');
  const segments = route.replace(/^\/+/, '').split('/').map(decodeSegment);
  const last = `${segments.pop()}.html`;
  return join(dist, ...segments, last);
}

function decodeSegment(seg) {
  try {
    return decodeURIComponent(seg);
  } catch {
    return seg;
  }
}
