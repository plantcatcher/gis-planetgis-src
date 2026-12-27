// 构建期自动生成 sitemap.xml 到 dist/，覆盖所有静态路由、内容详情页，
// 以及互动地图小网站自带的**馆情介绍页 / 目录页**。
// ⚠️ 标签专题页 /tag/* 已不再收录：它们是薄内容且与其他页面高度重复，
//    曾占全站 1207 条中的 858 条（71%），吃掉抓取配额、拉低整站质量信号。
//    prerender 会对它们输出 noindex, follow，本脚本同步将其排除出 sitemap。
// 路由清单与 prerender.mjs 共用 scripts/site-routes.mjs，保证 sitemap 里的每条 URL
// 在 dist 里都有对应的静态产物（不会指向 404 或 3xx）。
//
// URL 一律使用「无末尾斜杠」形式，与扁平 .html 产物、页面 canonical 完全一致，
// 爬虫抓 sitemap 时直接命中 200，不会经过 Cloudflare Pages 的斜杠归一化 308。

import { createServer } from 'vite';
import { writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { collectRoutes, GAME_SHELL_PATHS, getThinDetailPaths, SITE } from './site-routes.mjs';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');

// 列表/首页等静态路由的固定优先级
const STATIC_PRIORITY = {
  '/': 1.0,
  '/learn': 0.9,
  '/works': 0.8,
  '/tools': 0.8,
  '/games': 0.8,
  '/maps': 0.8,
  '/classroom': 0.8,
  '/currency-map': 0.8,
  '/currency-map/currencies': 0.7,
  '/geography-for-kids': 0.8,
  '/worksheets': 0.8,
  '/quiz/flags': 0.7,
  '/quiz/capitals': 0.7,
  '/quiz/continents': 0.7,
  '/quiz/us-states': 0.7,
  '/geography-quiz': 0.8,
  '/countries': 0.7,
  '/teacher-resources': 0.7,
  '/about': 0.7,
  '/subdomains': 0.6,
  '/changelog': 0.5,
  '/contact': 0.5,
  '/privacy-policy': 0.3,
  '/terms': 0.3,
};

// 互动地图小网站自带的静态内容页：dist/maps/<slug>/libraries/*.html（每馆一篇介绍页）
// 与 dist/maps/<slug>/catalog.html（目录页）。这些是有实质正文的独立页面（长尾词落地页），
// 必须进 sitemap；/maps/<slug> 全屏壳页与地图本体 index.html 则排除。
// 直接扫 dist 而不是写死清单——有哪些产物就收哪些，不会指向不存在的 URL。
//
// ⚠️ URL 一律**去掉 .html 后缀**，与全站无尾斜杠扁平化规范一致（canonical/sitemap/Link 三处统一），
// 也与 check-seo.mjs 的 fileToUrlPath() 期望一致；Cloudflare Pages 对静态 html 支持无后缀直出。
const MAP_CONTENT_SUBDIRS = ['libraries', 'provinces', 'countries'];

/**
 * 地图内容页的 lastmod：取 public/ 下源文件最后一次提交的日期。
 * 以前统一填构建当天，每次部署 50 个页面都「刚更新」，是失真信号，会让 Google 忽略 lastmod。
 * 取不到（未提交的新文件 / 无 git）才回退到今天。
 */
function gitLastmod(url, fallback) {
  try {
    const d = execFileSync('git', ['log', '-1', '--format=%cs', '--', `public${url}.html`], {
      encoding: 'utf-8',
    }).trim();
    return d || fallback;
  } catch (_) {
    return fallback;
  }
}

/**
 * 静态路由（首页/列表页等）的 lastmod：取「站点源码 + 内容」最后一次实质提交的日期。
 *
 * 以前直接填构建当天：每天 01:17 的 GA4 heat.json 自动提交都会触发 CF Pages 重建，
 * 于是 ~100 个静态页在 sitemap 里天天都是「今天刚更新」。这是失真信号，Google 明确表示
 * 会因此降低对整站 lastmod 的信任（从而少来抓）。heat.json 只是热度排序数据，不算内容更新，
 * 这里用 pathspec 排除掉——只有真正改动过内容/代码/静态资源的那天才更新日期。
 */
function gitSiteLastmod(fallback) {
  try {
    const d = execFileSync(
      'git',
      [
        'log',
        '-1',
        '--format=%cs',
        '--',
        'content',
        'src',
        'public',
        'index.html',
        ':(exclude)src/data/heat.json',
      ],
      { encoding: 'utf-8' },
    ).trim();
    return d || fallback;
  } catch (_) {
    return fallback;
  }
}

function collectMapContentPages() {
  const mapsDir = join(DIST, 'maps');
  if (!existsSync(mapsDir)) return [];
  const out = [];
  let slugs = [];
  try { slugs = readdirSync(mapsDir, { withFileTypes: true }).filter((d) => d.isDirectory()); } catch (_) { return []; }
  for (const d of slugs) {
    const slug = d.name;
    const dir = join(mapsDir, slug);
    if (existsSync(join(dir, 'catalog.html'))) {
      out.push({ url: `/maps/${slug}/catalog`, priority: 0.5 });
    }
    // 一馆一篇 / 一省一篇的子页目录。cn-provinces/provinces/ 的 34 篇省情页此前漏收。
    for (const sub of MAP_CONTENT_SUBDIRS) {
      const subDir = join(dir, sub);
      if (!existsSync(subDir)) continue;
      let files = [];
      try { files = readdirSync(subDir).filter((f) => f.endsWith('.html')); } catch (_) { continue; }
      for (const f of files.sort()) {
        out.push({ url: `/maps/${slug}/${sub}/${f.replace(/\.html$/, '')}`, priority: 0.6 });
      }
    }
  }
  return out;
}

if (!existsSync(DIST)) {
  console.error('[sitemap] 未找到 dist/，请先运行 vite build。');
  process.exit(1);
}

// XML 转义：URL 里的中文走 UTF-8 原样输出是允许的，但 & < > 必须转义。
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'warn',
  cacheDir: '.vite-prerender',
});

try {
  const routes = await collectRoutes(vite);
  const today = new Date().toISOString().slice(0, 10);
  const siteLastmod = gitSiteLastmod(today);
  // 内容页用 frontmatter 里的真实 date；取不到（或静态路由）才回退到构建当天。
  // 全站统一填构建日期是失真信号，会让搜索引擎忽略 lastmod 字段。
  // collectRoutes 内已把 ssrLoadModule 换成慢通道容忍版（60s → 10min），此处沿用。
  const { ensureContentIndex, getDetailLastmodMap } = await vite.ssrLoadModule('/src/lib/content.ts');
  await ensureContentIndex(true);
  const lastmodMap = getDetailLastmodMap();
  // 与 prerender 同源的薄内容清单：这些页已被标 noindex, follow，
  // sitemap 里绝不能再出现（否则是「请收录我」与「别收录我」的矛盾信号）。
  const thinDetailPaths = getThinDetailPaths();
  // hreflang 注解与页面 head 共用同一套白名单（hasLocalizedVersion），
  // 不复制逻辑：某语言详情页不存在时绝不声明该语言，与 check-seo 的死链校验同源。
  const { hasLocalizedVersion, hasZhHantVersion, withLang, CONTENT_LANGS, HREFLANG } = await vite.ssrLoadModule('/src/i18n/config.ts');
  const alternatesXml = (bare) => {
    const zhHref = esc(SITE + bare);
    const lines = [
      `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhHref}" />`,
    ];
    if (hasZhHantVersion(bare)) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="zh-Hant" href="${esc(SITE + withLang(bare, 'zh-hant'))}" />`);
    }
    for (const lang of CONTENT_LANGS) {
      if (hasLocalizedVersion(bare, lang)) {
        lines.push(`    <xhtml:link rel="alternate" hreflang="${HREFLANG[lang]}" href="${esc(SITE + withLang(bare, lang))}" />`);
      }
    }
    lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${zhHref}" />`);
    return lines.join('\n') + '\n';
  };
  const entries = [];
  // 简中专属 sitemap（sitemap-zh.xml）：只含无语言前缀的 zh-CN URL，
  // 供百度搜索资源平台提交 / Baiduspider 读取。百度不消耗配额去抓 /en、/zh-hant 的
  // 翻译镜像，把抓取额度集中在真正要收录的简中页面上。
  const zhEntries = [];
  let thinSkipped = 0;

  for (const u of routes) {
    // 英文站 URL 带 /en 前缀、繁体中文带 /zh-hant 前缀；下面的排除规则与优先级
    // 都按「去掉前缀的简中路径」判断，这样三套语言 URL 共享同一套规则。
    const isEn = u === '/en' || u.startsWith('/en/');
    const isHant = u === '/zh-hant' || u.startsWith('/zh-hant/');
    const isJa = u === '/ja' || u.startsWith('/ja/');
    const isKo = u === '/ko' || u.startsWith('/ko/');
    const bare = isEn ? (u === '/en' ? '/' : u.slice(3)) : isJa ? (u === '/ja' ? '/' : u.slice(3)) : isKo ? (u === '/ko' ? '/' : u.slice(3)) : isHant ? (u === '/zh-hant' ? '/' : u.slice(8)) : u;

    // /my 是用户私有学习中心（数据存于本地 LocalStorage），全员返回的是空壳，
    // 不应被搜索引擎收录，故排除出 sitemap（但仍参与预渲染，保证直链可访问）。
    if (bare === '/my') continue;

    // /search 已由 prerender 输出 noindex, follow（裸页无内容，结果靠 ?q= query），
    // noindex 页绝不进 sitemap，与 tag 页同一处理口径。
    if (bare === '/search') continue;

    // /maps/<slug>/full 是全屏 iframe 壳页，正文只有一张地图，收录价值低；
    // 真正给搜索引擎看的是 /maps/<slug> 详情页（地图介绍正文），此处只排除壳页。
    // ⚠️ 注意只排除 /full 这一层：/maps/<slug>/libraries/*.html 与 catalog.html
    // 是地图小网站自己的内容页（有实质正文），由 collectMapContentPages()单独收录。
    if (/^\/maps\/[^/]+\/full$/.test(bare)) continue;

    // tag 聚合页已由 prerender 输出 noindex, follow（薄内容 + 与文章页高度重复，
    // 曾占全站 1207 条中的 858 条）。noindex 的页面绝不能再出现在 sitemap 里，
    // 否则是互相矛盾的信号；保留页面本身供站内导航使用。
    if (bare.startsWith('/tag/')) continue;

    // 游戏全屏壳页：prerender 已输出 noindex, follow（与 /games/<slug> 重复），同步剔除。
    if (GAME_SHELL_PATHS.has(bare)) continue;

    // 模板化重复页（downloads/国土空间规划，低独有 8-gram 且低热度）：
    // prerender 已输出 noindex, follow，这里同步剔除。判据见 site-routes.mjs。
    if (thinDetailPaths.has(bare)) {
      thinSkipped++;
      continue;
    }

    // 分页页（/downloads/page/2）不进 sitemap：内容只是列表的一段切片，本身不会被收录，
    // 放进来只会占用新站本就很少的抓取配额（曾有 55 条）。页面照常预渲染、可索引，
    // 站内「下一页」链接照常让爬虫顺着发现详情页——这是 Google 对分页的推荐做法
    //（别 noindex、别 canonical 到第 1 页），只是不主动「请求收录」。
    if (/\/page\/\d+$/.test(bare)) continue;

    const isCurrencyDetail = /^\/currency-map\/[a-z]{3}$/.test(bare);
    const isDetail =
      isCurrencyDetail ||
      bare.startsWith('/works/') ||
        bare.startsWith('/maps/') ||
        bare.startsWith('/games/') ||
        bare.startsWith('/tools/') ||
        bare.startsWith('/learn/') ||
        // 下载详情页也是有正文的长尾落地页，此前漏在这一串之外，
        // 于是它们拿到了 0.6 / weekly（列表页待遇）而不是 0.7 / monthly。
        bare.startsWith('/downloads/') ||
        // 国别事实详情页（/countries/<slug>）同样是正文页（0.7 / monthly）
        bare.startsWith('/countries/');
    // 英文版内容尚在补全（详情页还没英文正文），整体压低一档权重，
    // 让搜索引擎先抓中文站，英文站慢慢放量。
    const basePriority = isDetail ? 0.7 : (STATIC_PRIORITY[bare] ?? 0.6);
    const priority = basePriority * (isEn || isJa || isKo ? 0.8 : isHant ? 0.9 : 1);
    // 详情页用内容自身的 date/updated；静态路由/分页页用「最近一次实质改动」的 git 日期，
    // 不再用构建当天（见 gitSiteLastmod 注释）。
    const lastmod = lastmodMap[bare] || siteLastmod;
    const changefreq = isDetail ? 'monthly' : 'weekly';
    entries.push(
      `  <url>\n    <loc>${esc(SITE + u)}</loc>\n${alternatesXml(bare)}    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority.toFixed(1)}</priority>\n  </url>`,
    );
    // u === bare 即没有 /en、/zh-hant 前缀的简中 URL（中文站是默认语言，无前缀）
    if (u === bare) {
      zhEntries.push(
        `  <url>\n    <loc>${esc(SITE + u)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority.toFixed(1)}</priority>\n  </url>`,
      );
    }
  }

  const mapPages = collectMapContentPages();
  for (const m of mapPages) {
    const lastmod = gitLastmod(m.url, today);
    entries.push(
      `  <url>\n    <loc>${esc(SITE + m.url)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${m.priority.toFixed(1)}</priority>\n  </url>`,
    );
    // 地图内容页（省情/图书馆介绍等）只有简中版本，同样进百度专用 sitemap
    zhEntries.push(
      `  <url>\n    <loc>${esc(SITE + m.url)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${m.priority.toFixed(1)}</priority>\n  </url>`,
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
  writeFileSync(join(DIST, 'sitemap.xml'), xml, 'utf-8');

  const zhXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${zhEntries.join('\n')}\n</urlset>\n`;
  writeFileSync(join(DIST, 'sitemap-zh.xml'), zhXml, 'utf-8');
  console.log(
    `[sitemap] 生成 ${entries.length} 条（含地图内容页 ${mapPages.length} 条；` +
      `已剔除薄内容页 ${thinSkipped} 条）-> dist/sitemap.xml；` +
      `简中专用 ${zhEntries.length} 条 -> dist/sitemap-zh.xml`,
  );
} finally {
  await vite.close();
}
