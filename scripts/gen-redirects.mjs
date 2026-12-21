// 生成 Cloudflare Pages 的 public/_redirects：把迁移前的详情页 URL 301 到新地址。
//
// 为什么必须有：63 张地图的旧地址 /works/<slug> 已被百度收录，直接下线会全部变 404。
//
// 为什么映射要固化成本仓库的 JSON：这次迁移提交之后，git 索引里就再也没有
// content/works/<slug>.md 了，届时无法反推旧地址清单。所以 scripts/legacy-redirects.json
// 是这份历史映射的唯一真相，**随仓库提交，不要删**。
//
// 用法：node scripts/gen-redirects.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const legacy = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'scripts', 'legacy-redirects.json'), 'utf8'),
);

const pairs = Object.entries(legacy).sort((a, b) => a[0].localeCompare(b[0]));

/**
 * 英文站详情页 → 中文正文（**只针对没有英文版的 slug**）。
 *
 * 背景：英文站是增量建设的——有 content/en/<folder>/<slug>.md 的篇目会预渲染成
 * 真实英文页，没有的篇目在英文列表里仍指向中文原文。读者从英文列表点到一篇
 * 还没翻译的文章时，/en/learn/<slug> 没有任何静态产物，会落进 404.html；
 * 301 到中文原文是唯一不丢用户的处理。
 *
 * ⚠️ 不能写成 /en/learn/:slug 这种通配：
 *    1) Cloudflare Pages 的 _redirects **优先于静态产物**，通配会把已经翻译好的
 *       英文页也 301 回中文（2026-12 实测：27 篇 learn、43 张地图、216 个下载页
 *       全部被吃掉了）；
 *    2) 英文分页页 /en/learn/page/2 也会被一起重定向。
 *    所以这里按 content/ 与 content/en/ 的差集，逐 slug 生成精确规则。
 */
const EN_FOLDERS = ['learn', 'maps', 'downloads', 'tools', 'works', 'games'];

/** 读某目录下所有 md 的 slug（frontmatter 的 slug 优先，缺省用文件名）。 */
const slugsOf = (dir) => {
  const abs = path.join(ROOT, 'content', dir);
  if (!fs.existsSync(abs)) return new Set();
  const out = new Set();
  for (const f of fs.readdirSync(abs)) {
    if (!f.endsWith('.md')) continue;
    const head = fs.readFileSync(path.join(abs, f), 'utf8').slice(0, 2000);
    const m = head.match(/^slug:\s*(.+)$/m);
    out.add((m ? m[1].trim() : f.replace(/\.md$/, '')).replace(/^['"]|['"]$/g, ''));
  }
  return out;
};

const untranslated = [];
for (const folder of EN_FOLDERS) {
  const zh = slugsOf(folder);
  const en = slugsOf(path.join('en', folder));
  for (const slug of [...zh].filter((s) => !en.has(s)).sort()) {
    untranslated.push([folder, slug]);
  }
}

const enDetail = [
  // 地图全屏壳 /maps/<slug>/full 与壳页静态资源只有中文版（英文详情页用 iframe 内嵌它，
  // 并靠 ?lang=en 在运行时翻译），所以不论详情页有没有英文版，这两条都要回中文。
  ...[...slugsOf('maps')].sort().flatMap((slug) => [
    [`/en/maps/${slug}/full`, `/maps/${slug}/full`],
    [`/en/maps/${slug}/*`, `/maps/${slug}/:splat`],
  ]),
  ...untranslated.map(([folder, slug]) => [`/en/${folder}/${slug}`, `/${folder}/${slug}`]),
  // 标签专题页没有英文版，统一回中文
  ['/en/tag/:tag', '/tag/:tag'],
  // 游戏壳页与 /wiki 刻意不做英文版：游戏本体界面仍是中文，/wiki 收录的是中文平台。
  ['/en/geoquiz', '/geoquiz'],
  ['/en/geoshape', '/geoshape'],
  ['/en/geotype', '/geotype'],
  ['/en/chinapuzzle', '/chinapuzzle'],
  ['/en/geodaily', '/geodaily'],
  ['/en/japanpuzzle', '/japanpuzzle'],
  ['/en/wiki', '/wiki'],
  // 更新日志只有中文正文，英文站不预渲染该页；旧链接（或直接手打 /en/changelog）回中文页。
  ['/en/changelog', '/changelog'],
];

/** 误打到主站的旧地址 */
const legacyPatterns = [
  // /archives/<abbrlink> 是 Hexo 博客的固定地址格式。旧链接、书签、搜索快照
  // 偶尔会把 blog.planetgis.cn 写成 planetgis.cn；主站从没做过 /archives，
  // 整段交给博客域名，能救回一批 404。
  ['/archives/*', 'https://blog.planetgis.cn/archives/:splat'],
  // 浏览器会无条件请求 /favicon.ico（即便页面已声明 <link rel="icon" href="/favicon.png">）
  ['/favicon.ico', '/favicon.png'],
];

// Cloudflare 文档要求「静态规则排在动态规则之前」，否则动态规则会先吃掉请求。
const isDynamic = (rule) => rule.includes(':') || rule.includes('*');
const allExtra = [...enDetail, ...legacyPatterns];
const staticExtra = allExtra.filter(([from]) => !isDynamic(from));
const dynamicExtra = allExtra.filter(([from]) => isDynamic(from));

const lines = [
  '# 由 scripts/gen-redirects.mjs 自动生成，请勿手动编辑。',
  '# 数据源：scripts/legacy-redirects.json',
  '# 迁移前 content/works 下的地图与游戏详情页 301 到新地址，保住已收录 URL 的权重。',
  '',
  ...pairs.map(([from, to]) => `${from}  ${to}  301`),
  '',
  '# ===== 静态补充 =====',
  '',
  ...staticExtra.map(([from, to]) => `${from}  ${to}  301`),
  '',
  '# ===== 动态规则：英文站详情页 → 中文正文（英文版尚未建立）=====',
  '',
  ...dynamicExtra.map(([from, to]) => `${from}  ${to}  301`),
];

fs.writeFileSync(path.join(ROOT, 'public', '_redirects'), `${lines.join('\n')}\n`, 'utf8');
console.log(`已写出 ${pairs.length} 条 301 规则 -> public/_redirects`);
