// 生成 Cloudflare Pages 的 public/_redirects：把迁移前的详情页 URL 301 到新地址。
//
// 为什么必须有：63 张地图的旧地址 /works/<slug> 已被百度收录，直接下线会全部变 404。
//
// 为什么映射要固化成本仓库的 JSON：这次迁移提交之后，git 索引里就再也没有
// content/works/<slug>.md 了，届时无法反推旧地址清单。所以 scripts/legacy-redirects.json
// 是这份历史映射的唯一真相，**随仓库提交，不要删**。
//
// 用法：node scripts/gen-redirects.mjs 生成 public 预览；构建时传 --dist 直接生成部署文件。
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

// 内容语言（en / ja / ko）：各自按「中文有、该语言没有」的差集生成精确 301。
//
// ⚠️ Cloudflare Pages 的 _redirects 有规则数上限（静态 2,000 条、动态 100 条），
// 英文站沿用全量差集，避免按单张地图生成重复的动态规则。
// 因此日/韩只对「译文正文里实际引用到的未译文 slug + 热度较高的未译文 slug」生成 301，
// 保证站内链接不落 404，同时把规则总量控制在安全范围内；译文逐步补齐后这些规则会自动减少。
const heat = (() => {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/heat.json'), 'utf8')) || {};
  } catch {
    return {};
  }
})();

/** 检查某语言译文正文里引用到的站内详情链接（`<folder>/<slug>`）。 */
const linkedSlugs = (lang) => {
  const out = new Set();
  for (const folder of EN_FOLDERS) {
    const abs = path.join(ROOT, 'content', lang, folder);
    if (!fs.existsSync(abs)) continue;
    for (const f of fs.readdirSync(abs)) {
      if (!f.endsWith('.md')) continue;
      const txt = fs.readFileSync(path.join(abs, f), 'utf8');
      for (const re of [
        /\]\(\s*\/(learn|maps|downloads|tools|works|games)\/([^/)#?\s]+)/g,
        /href="\/(learn|maps|downloads|tools|works|games)\/([^/"#?\s]+)/g,
      ]) {
        for (const m of txt.matchAll(re)) {
          let slug = m[2];
          try {
            slug = decodeURIComponent(slug);
          } catch {
            /* 保持原样 */
          }
          out.add(`${m[1]}/${slug}`);
        }
      }
    }
  }
  return out;
};

const CONTENT_LANGS = ['en', 'ja', 'ko'];
const HOT_PER_FOLDER = 4;
const localeDetail = [];
for (const lang of CONTENT_LANGS) {
  const zhByFolder = {};
  const locByFolder = {};
  for (const folder of EN_FOLDERS) {
    zhByFolder[folder] = slugsOf(folder);
    locByFolder[folder] = slugsOf(path.join(lang, folder));
  }
  let untranslated;
  if (lang === 'en') {
    untranslated = [];
    for (const folder of EN_FOLDERS) {
      for (const slug of [...zhByFolder[folder]].filter((s) => !locByFolder[folder].has(s)).sort()) {
        untranslated.push([folder, slug]);
      }
    }
  } else {
    const linked = linkedSlugs(lang);
    const picked = new Set();
    for (const folder of EN_FOLDERS) {
      for (const slug of [...zhByFolder[folder]].filter((s) => !locByFolder[folder].has(s)).sort()) {
        const key = `${folder}/${slug}`;
        if (linked.has(key)) picked.add(key);
      }
      const hotList = [...zhByFolder[folder]]
        .filter((s) => !locByFolder[folder].has(s) && (heat[s] || 0) > 0)
        .sort((a, b) => (heat[b] || 0) - (heat[a] || 0))
        .slice(0, HOT_PER_FOLDER);
      for (const slug of hotList) picked.add(`${folder}/${slug}`);
    }
    untranslated = [...picked].sort().map((key) => {
      const i = key.indexOf('/');
      return [key.slice(0, i), key.slice(i + 1)];
    });
  }
  localeDetail.push(
    // /full、游戏入口和地图分页均有独立 HTML，不能被通配重定向覆盖。
    // 独立地图的 index、目录及更深层的数据路径共用简中资源，按语言合并规则。
    [`/${lang}/maps/:slug/index.html`, '/maps/:slug/index.html'],
    [`/${lang}/maps/:slug/catalog`, '/maps/:slug/catalog'],
    [`/${lang}/maps/:slug/:folder/*`, '/maps/:slug/:folder/:splat'],
    ...untranslated.map(([folder, slug]) => [`/${lang}/${folder}/${slug}`, `/${folder}/${slug}`]),
    // 标签专题页没有外语版，统一回中文
    [`/${lang}/tag/:tag`, '/tag/:tag'],
    [`/${lang}/wiki`, '/wiki'],
    [`/${lang}/changelog`, '/changelog'],
  );
}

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
const isDynamic = (from) => from.includes(':') || from.includes('*');
const allExtra = [...pairs, ...localeDetail, ...legacyPatterns];
const staticExtra = allExtra.filter(([from]) => !isDynamic(from));
const dynamicExtra = allExtra.filter(([from]) => isDynamic(from));

// https://developers.cloudflare.com/pages/configuration/redirects/
if (staticExtra.length > 2000 || dynamicExtra.length > 100) {
  throw new Error(`Cloudflare Pages 重定向超限：静态 ${staticExtra.length}/2000，动态 ${dynamicExtra.length}/100`);
}
const lines = [
  '# 由 scripts/gen-redirects.mjs 自动生成，请勿手动编辑。',
  '# 旧地址映射见 scripts/legacy-redirects.json。',
  '',
  ...staticExtra.map(([from, to]) => `${from}  ${to}  301`),
  '',
  '# 动态规则必须放在静态规则之后',
  ...dynamicExtra.map(([from, to]) => `${from}  ${to}  301`),
];

const out = process.argv.includes('--dist') ? 'dist' : 'public';
fs.writeFileSync(path.join(ROOT, out, '_redirects'), lines.join('\n') + '\n', 'utf8');
console.log(`[redirects] ${out}/_redirects：静态 ${staticExtra.length}，动态 ${dynamicExtra.length}`);
