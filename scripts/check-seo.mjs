// 构建后自检：校验 dist 内每个 HTML 的 canonical、预渲染正文与客户端跳转代码。
// 目的：把「百度抓取显示有跳转 / 正文空壳」这类问题在构建阶段就拦下来。
//
// 用法：node scripts/check-seo.mjs   （npm run build 末尾自动执行）
// 退出码非 0 表示有致命问题。

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const SITE = 'https://planetgis.cn';

if (!existsSync(DIST)) {
  console.error('[check-seo] 未找到 dist/，请先运行构建。');
  process.exit(1);
}

function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

/** dist 内文件路径 -> 线上 URL 路径（扁平 .html 输出约定） */
function fileToUrlPath(file) {
  let rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/\.html$/, '');
}

const files = walk(DIST);
/** dist 里真实存在的 URL 路径集合（hreflang 与 sitemap 校验共用） */
const knownPaths = new Set(files.map(fileToUrlPath));
/** 站内绝对 URL -> 解码后的路径；非本站或无法解码时返回 null */
function sitePathOf(url) {
  if (!url.startsWith(SITE)) return null;
  try {
    return decodeURIComponent(url.slice(SITE.length)) || '/';
  } catch {
    return null;
  }
}
const errors = [];
const warnings = [];
let noindexCount = 0;

for (const file of files) {
  const rel = relative(DIST, file).split(sep).join('/');
  const html = readFileSync(file, 'utf-8');
  const urlPath = fileToUrlPath(file);

  // 404 页不参与 canonical / 正文校验
  if (rel === '404.html') continue;

  // 搜索引擎「文件验证」用的根级校验文件（如头条 ByteDanceVerify.html）内容只有一行验证码，
  // 不是页面，天然没有 title/description/canonical/#root，必须豁免，否则构建直接失败。
  // ⚠️ 未来新增任何验证文件（百度 baidu_verify_*.html、360、搜狗等）都要加进这个集合。
  if (/^(ByteDanceVerify|baidu_verify_[a-z0-9]+|sogou_verify|so\.com_verify|360_verify)\.html$/i.test(rel)) continue;

  // 广告容器页（public/embed/slot.html）：只在 iframe 里承载第三方广告代码，自带 noindex，
  // 不是内容页，没有 title/description/#root，豁免。
  if (rel === 'embed/slot.html') continue;

  // 游戏内嵌静态资源（public/games/geoquiz|geoshape|geotype|chinapuzzle 复制而来）与游戏壳页
  // 不是主站 React 路由，其结构（无 #root、canonical 指向子域、正文为游戏自身）
  // 不应参与主站 SEO 校验，否则会误报并使构建失败。
  // ⚠️ 正则必须带尾斜杠：dist/games/<game>.html 是游戏详情页（有正文，必须校验），
  //    只有 dist/games/<game>/** 才是从 public/games 复制来的游戏资源（含 geotype 城市页）。
  if (/^games\/(geoquiz|geoshape|geotype|chinapuzzle|geodaily|japanpuzzle)\//.test(rel)) continue;

  // 独立静态实验室应用（public/labs/<slug>/**）：自带 noindex、非 React 路由，
  // 与 games/<game>/** 同属独立应用资源（无 #root、SVG sprite 用 display:none），
  // 不参与主站 canonical / 预渲染正文校验。
  if (/^labs\/[^/]+\//.test(rel)) continue;

  // 游戏 iframe 壳页（prerender 产物 dist/<game>.html，对应对外路由 /<game>）：
  // 画面由 iframe 承载、壳页正文自然很短，与上面同理豁免，避免误报导致构建失败。
  if (/^(?:(?:zh-hant|en|ja|ko)\/)?(geoquiz|geoshape|geotype|chinapuzzle|geodaily|japanpuzzle)\.html$/.test(rel)) continue;

  // 互动地图同理，但要区分两个文件：
  //   dist/maps/<slug>.html        详情页（有正文，必须参与校验）
  //   dist/maps/<slug>/full.html   全屏壳页，正文就是 iframe 里的地图、无文字可校验
  //   dist/maps/<slug>/**          public/maps 复制来的地图源码资源，也不是页面
  // ⚠️ 例外：dist/maps/page/N.html 是地图列表的**分页页**（正常 React 页面），
  //    必须参与校验，否则分页页的 canonical / 正文问题会被这条规则整片漏掉。
  //
  // 地图 iframe 壳页 dist/maps/<slug>/index.html（public/maps 复制而来）单独校验：
  // 壳页没有正文、不应被收录，必须带 noindex, follow 且 canonical 指向 React 详情页
  // /maps/<slug>（与「noindex 页不得带 canonical」的通用规则不同，这里是刻意的权重归并）。
  const shellMatch = rel.match(/^maps\/([^/]+)\/index\.html$/);
  if (shellMatch) {
    const slug = shellMatch[1];
    if (!/<meta\s+name="robots"[^>]*content="[^"]*noindex/i.test(html)) {
      errors.push(`${rel}: 地图壳页缺少 noindex（运行 node scripts/gen-map-shell-seo.mjs 补齐）`);
    }
    const canon = (html.match(/rel="canonical"[^>]*href="([^"]*)"/) || [])[1];
    const expected = `${SITE}/maps/${slug}`;
    if (canon !== expected) {
      errors.push(`${rel}: 地图壳页 canonical 应为 ${expected}，实际=${canon || '（缺失）'}`);
    }
    if (!knownPaths.has(`/maps/${slug}`)) {
      errors.push(`${rel}: 地图壳页对应的详情页 /maps/${slug} 不存在`);
    }
    continue;
  }
  if (/^(?:(?:zh-hant|en|ja|ko)\/)?maps\/(?!page\/)[^/]+\//.test(rel)) continue;

  // noindex 页面（tag 聚合页等）不参与 canonical 校验：
  // noindex 与 canonical 并存是互相矛盾的信号，prerender 会主动移除它们的 canonical，
  // 所以这里反过来要求「noindex 页不得带 canonical」，而不是要求它必须存在。
  const isNoindex = /<meta\s+name="robots"[^>]*content="[^"]*noindex/i.test(html);
  if (isNoindex) noindexCount++;

  // 1) canonical 必须存在、必须是 ASCII 绝对地址、必须与自身路径一致（自引用）
  const canonical = (html.match(/rel="canonical"[^>]*href="([^"]*)"/) || [])[1];
  if (isNoindex) {
    if (canonical) {
      errors.push(`${rel}: noindex 页面不应带 canonical（两者是矛盾信号）`);
    }
  } else if (!canonical) {
    errors.push(`${rel}: 缺少 canonical`);
  } else {
    const expected = SITE + (urlPath === '/' ? '/' : urlPath);
    const decoded = decodeURIComponent(canonical);
    const expectedDecoded = decodeURIComponent(expected);
    if (decoded !== expectedDecoded) {
      errors.push(`${rel}: canonical 不自引用\n      实际=${canonical}\n      期望=${expected}`);
    }
  }

  // 1b) <title> 必须存在且非空（页面若漏挂 PageMeta，prerender 会 strip 模板 title 后无任何 title）
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? titleMatch[1].trim() : '';
  if (!titleText) {
    errors.push(`${rel}: 缺少 <title>`);
  } else if (titleText.length < 5) {
    errors.push(`${rel}: <title> 过短（${titleText.length} 字符），不利搜索结果展示`);
  }

  // 1c) <meta name="description"> 必须存在（缺失则由搜索引擎自拼摘要，权重弱）
  //     缺失为致命错误；偏短（<20）仅警告，避免误伤个别合法短描述。
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const descText = descMatch ? descMatch[1].trim() : '';
  if (!descText) {
    errors.push(`${rel}: 缺少 <meta name="description">`);
  } else if (descText.length < 20) {
    warnings.push(`${rel}: description 偏短（${descText.length} 字符），建议 50–160 字符`);
  }

  // 2) body 里必须有真实预渲染 DOM（不能是空壳）
  const rootStart = html.indexOf('<div id="root">');
  if (rootStart === -1) {
    errors.push(`${rel}: 找不到 #root 容器`);
  } else if (html.slice(rootStart).startsWith('<div id="root"></div>')) {
    errors.push(`${rel}: #root 为空壳，正文未预渲染（爬虫将读不到任何内容）`);
  }

  // body 去掉 script/style/注释后的纯文本长度，确保不执行 JS 也能读到正文
  const body = html.slice(html.indexOf('<body'), html.lastIndexOf('</body>'));
  const text = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length < 300) {
    errors.push(`${rel}: body 纯文本仅 ${text.length} 字符，正文未预渲染`);
  }

  // 3) 预渲染 DOM 里不允许出现初始隐藏样式
  //    （framer-motion 的 initial={{opacity:0}} 会被渲染成 style="opacity:0"，
  //     关闭 JS 或脚本加载失败时这些内容在 DOM 里却看不见。改用 initial={false}）
  const hiddenInline = body.match(/style="[^"]*(?:opacity:0[^.\d]|visibility:hidden|display:none)[^"]*"/g);
  if (hiddenInline) {
    errors.push(
      `${rel}: 预渲染 DOM 含 ${hiddenInline.length} 处初始隐藏内联样式（无 JS 时不可见），` +
        `请把对应 motion 组件的 initial 改为 false。示例：${hiddenInline[0].slice(0, 60)}`,
    );
  }

  // 3b) hreflang 目标必须真实存在（dist 里要有对应产物）
  //   典型事故：详情页无条件声明 hreflang="en" 指向 /en/learn/xxx，
  //   而英文版只预渲染静态页与列表页 —— 那个地址是 404。
  //   声明死链比不声明 hreflang 更糟：搜索引擎会把整组 hreflang 判为不可信。
  //   这里只校验「指向站内的 alternate」，外链与 x-default（=自身中文地址）不查。
  const alts = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gi)];
  for (const [, hreflang, href] of alts) {
    const target = sitePathOf(href);
    if (target === null) continue;
    if (!knownPaths.has(target)) {
      errors.push(`${rel}: hreflang="${hreflang}" 指向不存在的页面 ${href}`);
    }
  }

  // 4) 页面 HTML 内不得含自动客户端跳转
  if (/<meta[^>]+http-equiv=["']?refresh/i.test(html)) {
    errors.push(`${rel}: 含 meta refresh 跳转`);
  }
  const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1])
    .join('\n');
  if (/location\s*(\.\s*(href|assign|replace)\s*(=|\()|=)/.test(inlineScripts)) {
    errors.push(`${rel}: 内联脚本含 location 跳转`);
  }
}

// 4) 打包后的 JS 里不应残留整页跳转（location.href = / location.assign / location.replace）
const assetsDir = join(DIST, 'assets');
if (existsSync(assetsDir)) {
  for (const name of readdirSync(assetsDir)) {
    if (!name.endsWith('.js')) continue;
    const code = readFileSync(join(assetsDir, name), 'utf-8');
    const hits = code.match(/location\.(href\s*=(?!=)|assign\(|replace\()/g);
    if (hits) {
      warnings.push(`assets/${name}: 检测到 ${hits.length} 处 location 跳转写法（第三方库可能误报，请人工确认）`);
    }
  }
}

// 从真实页面解析相对链接，覆盖独立地图目录与多语言正文。忽略页内锚点和外站。
const redirects = new Map(
  readFileSync(join(DIST, '_redirects'), 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.startsWith('/') && !line.includes('*'))
    .map((line) => line.trim().split(/\s+/, 2)),
);
const linkTargets = new Map();

function checkLinks(path, html) {
  const base = SITE + path;
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref=["']([^"']+)["']/gi)) {
    if (href.startsWith('#') || href.startsWith('?')) continue;
    try {
      // React 将撇号转成 &#x27;。直接按 URL 解析会把 # 后的名称误认为锚点。
      const url = new URL(href.replace(/&#x27;|&#39;/gi, "'").replace(/&amp;/g, '&'), base);
      if (url.origin !== SITE) continue;
      const target = decodeURIComponent(url.pathname);
      if (!linkTargets.has(target)) {
        const dest = redirects.get(target) || target;
        const route = dest.replace(/\.html$/, '').replace(/\/$/, '') || '/';
        linkTargets.set(target, /^https?:\/\//.test(dest) || knownPaths.has(route) ||
          knownPaths.has(route + '/index') || (route.includes('.') && existsSync(join(DIST, route))) ||
          // macOS 大小写不敏感，Vivo 和 vivo 等同名标签会共用本地文件。
          (route.includes('/tag/') && existsSync(join(DIST, route + '.html'))));
      }
      if (!linkTargets.get(target)) errors.push(`${path}: 站内链接 ${href} 没有对应产物（${target}）`);
    } catch {
      errors.push(`${path}: 无法解析链接 ${href}`);
    }
  }
}

// 按 LazyTables 的语言回退顺序核对数据。相同下标被复用会把两张不同的表渲染成同一张。
function checkTables(path, html) {
  const ids = Array.from(html.matchAll(/data-lazy-table="(\d+)"/g), (m) => Number(m[1]));
  if (!ids.length) return;
  const match = path.match(/^\/(?:(zh-hant|en|ja|ko)\/)?learn\/([^/]+)$/);
  if (!match) return;
  const [, lang, slug] = match;
  const langs = lang === 'ja' || lang === 'ko' ? [lang, 'en', 'zh'] : [lang === 'en' ? 'en' : 'zh'];
  const file = langs.map((l) => join(DIST, 'table-data', l, slug + '.json')).find((f) => existsSync(f));
  if (!file) {
    errors.push(`${path}: 找不到外置表格数据`);
    return;
  }
  const tables = JSON.parse(readFileSync(file, 'utf8'));
  if (ids.length !== tables.length || new Set(ids).size !== ids.length ||
      ids.some((id) => !tables[id]?.h?.length || !tables[id]?.r?.length)) {
    errors.push(`${path}: 表格占位 [${ids}] 与 ${tables.length} 张外置表不匹配`);
  }
}

// 5) sitemap 中的每条 URL 必须能在 dist 里找到对应文件（避免 sitemap 指向 404/跳转）
const sitemapPath = join(DIST, 'sitemap.xml');
if (existsSync(sitemapPath)) {
  const xml = readFileSync(sitemapPath, 'utf-8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const fileByPath = new Map(files.map((f) => [decodeURIComponent(fileToUrlPath(f)), f]));
  for (const [path, file] of fileByPath) {
    if (/\/page\/\d+$/.test(path)) checkLinks(path, readFileSync(file, 'utf8'));
  }
  for (const loc of locs) {
    if (!loc.startsWith(SITE)) {
      errors.push(`sitemap: ${loc} 不是 ${SITE} 开头`);
      continue;
    }
    const p = decodeURIComponent(loc.slice(SITE.length)) || '/';
    // Windows 文件名不允许 : * ? " < > | 等字符，这类标签页（如 /tag/1:400万）
    // 在 Windows 本地无法落盘，会被写成 0 字节的 ADS 文件从而"找不到"；
    // Cloudflare Pages 构建跑在 Linux 上，线上产物正常。本地校验跳过并告警，
    // 不改产物行为，避免每次本地构建都误报失败。
    if (/[:*?"<>|]/.test(p)) {
      warnings.push(`sitemap: ${loc} 含 Windows 非法文件名字符，本地无法落盘（线上 Linux 构建正常），已跳过校验`);
      continue;
    }
    const file = fileByPath.get(p);
    if (!file) {
      errors.push(`sitemap: ${loc} 在 dist 中没有对应静态文件`);
      continue;
    }
    // 6) sitemap 里的页面必须可索引、且 canonical 自引用。
    //    上面的逐页校验整片豁免了 maps/<slug>/** 等静态目录，这些页一旦进了 sitemap
    //    就必须在这里补校：曾有 17 个地图内容页缺 canonical、og:url 指向不存在的子域而无人发现。
    const html = readFileSync(file, 'utf-8');
    checkLinks(p, html);
    checkTables(p, html);
    if (/<meta\s+name="robots"[^>]*content="[^"]*noindex/i.test(html)) {
      errors.push(`sitemap: ${loc} 是 noindex 页面（「请收录」与「别收录」矛盾）`);
      continue;
    }
    const canon = (html.match(/rel="canonical"[^>]*href="([^"]*)"/) || [])[1];
    if (canon !== loc) errors.push(`sitemap: ${loc} 的 canonical 为 ${canon || '（缺失）'}，应自引用`);
  }
  console.log(`[check-seo] 站点地图及分页内链目标 ${linkTargets.size} 个`);
  console.log(`[check-seo] sitemap 条目 ${locs.length} 条`);

  // 5b) 百度专用简中 sitemap（sitemap-zh.xml）：只能含无语言前缀的简中 URL，
  //     且每条同样必须可索引、canonical 自引用，与 sitemap.xml 保持同一口径。
  const sitemapZhPath = join(DIST, 'sitemap-zh.xml');
  if (!existsSync(sitemapZhPath)) {
    errors.push('sitemap-zh: 缺少 sitemap-zh.xml（百度专用简中 sitemap，由 gen-sitemap.mjs 生成）');
  } else {
    const zhXml = readFileSync(sitemapZhPath, 'utf-8');
    const zhLocs = [...zhXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    for (const loc of zhLocs) {
      if (!loc.startsWith(SITE)) {
        errors.push(`sitemap-zh: ${loc} 不是 ${SITE} 开头`);
        continue;
      }
      const p = decodeURIComponent(loc.slice(SITE.length)) || '/';
      if (/^\/(?:en|zh-hant|ja|ko)(?:\/|$)/.test(p)) {
        errors.push(`sitemap-zh: ${loc} 不是简中 URL（百度专用 sitemap 只能含无语言前缀的地址）`);
        continue;
      }
      if (/[:*?"<>|]/.test(p)) continue;
      const file = fileByPath.get(p);
      if (!file) {
        errors.push(`sitemap-zh: ${loc} 在 dist 中没有对应静态文件`);
        continue;
      }
      const html = readFileSync(file, 'utf-8');
      if (/<meta\s+name="robots"[^>]*content="[^"]*noindex/i.test(html)) {
        errors.push(`sitemap-zh: ${loc} 是 noindex 页面`);
        continue;
      }
      const canon = (html.match(/rel="canonical"[^>]*href="([^"]*)"/) || [])[1];
      if (canon !== loc) errors.push(`sitemap-zh: ${loc} 的 canonical 为 ${canon || '（缺失）'}，应自引用`);
    }
    console.log(`[check-seo] sitemap-zh 条目 ${zhLocs.length} 条`);
  }
}

// 5c) robots.txt 必须保留百度分组与简中 sitemap 指引（百度的抓取/索引主力配置）
const robotsPath = join(DIST, 'robots.txt');
if (!existsSync(robotsPath)) {
  errors.push('robots.txt: 不存在');
} else {
  const robots = readFileSync(robotsPath, 'utf-8');
  if (!/^User-agent:\s*Baiduspider\s*$/m.test(robots)) {
    errors.push('robots.txt: 缺少 Baiduspider 独立分组（百度屏蔽 /zh-hant、/en、/ja、/ko 镜像与指向 sitemap-zh.xml）');
  }
  if (!/Sitemap:\s*https:\/\/planetgis\.cn\/sitemap-zh\.xml/.test(robots)) {
    errors.push('robots.txt: 缺少 Sitemap: https://planetgis.cn/sitemap-zh.xml');
  }
}

console.log(`[check-seo] 扫描 HTML ${files.length} 个（其中 noindex 页面 ${noindexCount} 个，已移出 sitemap）`);

// 6) GEO 自检：llms.txt 必须存在且格式基本合规（AI 引擎的站点说明书，llmstxt.org）
//    这是「面向 AI 搜索引擎（GEO）」的基础设施，缺失会让 AI 无法一次读懂站点结构。
const llmsPath = join(DIST, 'llms.txt');
if (!existsSync(llmsPath)) {
  errors.push(`llms.txt: 不存在（GEO 基础设施缺失，AI 引擎将无法获得站点导读）`);
} else {
  const llms = readFileSync(llmsPath, 'utf-8');
  if (!/^#\s+\S/m.test(llms)) {
    errors.push(`llms.txt: 缺少 H1 站名（llmstxt.org 规范要求首行为 "# 站名"）`);
  }
  // 定位块：llmstxt.org 建议紧跟一个 blockquote 摘要
  if (!/^>\s+\S/m.test(llms)) {
    warnings.push(`llms.txt: 缺少 blockquote 摘要块（规范建议）`);
  }
  const linkCount = (llms.match(/^-\s+\[[^\]]+\]\(https?:\/\/[^)]+\)/gm) || []).length;
  if (linkCount < 10) {
    errors.push(`llms.txt: 有效链接仅 ${linkCount} 条，内容过少（应覆盖各板块代表作）`);
  }
  if (llms.length < 1500) {
    warnings.push(`llms.txt: 体积偏小（${llms.length} 字节），导读信息可能不足`);
  }
  console.log(`[check-seo] llms.txt 校验通过：${llms.length} 字节 / ${linkCount} 条链接`);
}

for (const w of warnings) console.warn(`[check-seo] ! ${w}`);
if (errors.length) {
  console.error(`[check-seo] 发现 ${errors.length} 个问题：`);
  for (const e of errors) console.error(`   ✗ ${e}`);
  process.exit(1);
}
console.log('[check-seo] ✓ 全部通过：canonical 自引用、正文已预渲染、无客户端跳转、sitemap 与产物一致');
