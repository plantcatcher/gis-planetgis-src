// 生成 src/data/content-index.json —— 全站内容的「元数据索引」（**不含正文**）。
//
// 背景：本站是 SSG + hydrateRoot，客户端首屏必须渲染出与服务端完全一致的 DOM。
// 过去 content.ts 用 eager glob 把 content/ 下全部 markdown（含正文）打进主 bundle，
// 导致首包约 4.9MB，其中约 4MB 是正文——而首页 / 列表页其实只需要标题、摘要、标签。
//
// 改造后：
//   · 元数据索引（本脚本产物）常驻 bundle，只含轻量字段；
//   · 正文按篇拆成独立 chunk，由 content.ts 的 loadBody() 在「该路由需要时」加载
//     （客户端 hydration 前、预渲染每条路由前各预载一次，保证 DOM 一致）。
//
// 卡片要展示的「阅读时长 / 字数 / 导语」在构建期一并算好写进索引，
// 列表页因此无需正文即可渲染，不必逐篇加载。
//
// 用法：node scripts/gen-content-index.mjs   （dev / build 前置执行）
//      产物 src/data/content-index.json 已被 .gitignore 忽略，属构建产物。

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { runTableData } from './gen-table-data.mjs';

const ROOT = process.cwd();
const CONTENT = join(ROOT, 'content');
const OUT = join(ROOT, 'src', 'data', 'content-index.json');

// content 下的一级目录即内容类型（works 表示模拟实验，maps 互动地图…），
// 顺序需与 src/lib/content.ts 的 ContentType 一致。
const FOLDERS = ['works', 'maps', 'games', 'tools', 'articles', 'learn', 'downloads'];

// frontmatter 解析：与 src/lib/content.ts 保持同一套朴素规则（本项目内容均为自撰、
// 单行 `key: value`，不引入 YAML 依赖）。changelog.md 不在此处理（由 content.ts 单独读）。
function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: {}, body: raw };
  const fm = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i === -1) continue;
    const k = line.slice(0, i).trim();
    const v = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    if (v) fm[k] = v;
  }
  return { fm, body: raw.slice(m[0].length) };
}

// 导语：仅当没有 summary 时才回退到正文摘录（去掉 markdown 符号取前 72 字），
// 与原本 KnowledgeCard.leadOf() 的口径一致，保证卡片展示不变。
function leadOf(summary, body) {
  if (summary) return '';
  return body
    .replace(/[#>*`_>-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 72);
}

const rows = [];
// 字数口径：表格是「数据」，不是「正文」。速查页的表格动辄数千行（邮政编码 2900+ 行、
// 行政区划代码 3200+ 行），计入后会出现「90 万字 / 435 分钟」这类无意义的数字，
// 也会让卡片上的「N 字」失去参考价值。故统计前先剔除表格块，阅读时长随之按正文计算。
// uniq（独有 8-gram）仍用全文，表格内容照常参与「是否模板化」的判断。
function countWords(body) {
  const text = body
    .replace(/<table[\s\S]*?<\/table>/gi, '')
    .replace(/<div class="admin-table-wrapper">\s*<\/div>/gi, '');
  return text.replace(/\s/g, '').length;
}

for (const folder of FOLDERS) {
  const dir = join(CONTENT, folder);
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const raw = readFileSync(join(dir, f), 'utf-8');
    const { fm, body } = parseFrontmatter(raw);
    rows.push({
      folder,
      filename: f.replace(/\.md$/, ''),
      fm,
      // 正文字数（去空白、不含表格），卡片「N字」与阅读时长由它推导
      words: countWords(body),
      lead: leadOf(fm.summary, body),
      // 下面按目录统计「独有 8-gram 数」，先占位
      uniq: 0,
      // 仅内部使用，写出前删除
      _text: body.replace(/\s/g, ''),
    });
  }
}

// ===== 独有 8-gram 数：量化「这篇正文有多大比例是别处也有的套话」=====
//
// 动机：downloads 里 306 篇「国土空间规划」用的是同一套六段式模板，
// 大批页面正文 65% 以上的 8-gram 与其它页面重合。字数并不短（中位 1732 字），
// 所以「加长正文」治不了，只能识别出来做 noindex 收敛。
//
// 口径：以**同一目录**为语料，把正文（去空白）切成连续 8 字片段；
// 一个片段若出现在超过 15% 的同目录文档里，视为公共套话，不计入「独有」。
// 阈值取相对值而非绝对值，新增内容时不需要调参。
const SHINGLE = 8;
const DF_RATIO = 0.15;

const byFolder = new Map();
for (const r of rows) {
  if (!byFolder.has(r.folder)) byFolder.set(r.folder, []);
  byFolder.get(r.folder).push(r);
}

for (const [, list] of byFolder) {
  const docCount = list.length;
  if (!docCount) continue;
  // 下限 2：小目录（如 works 只有 2 篇）若按比例算出 1，会把「只此一篇有」的片段
  // 也当成公共套话排除掉，导致所有页面 uniq=0 —— 那种数字没有意义。
  const dfCut = Math.max(2, Math.ceil(docCount * DF_RATIO));
  const df = new Map();
  // 每篇先去重，避免长文靠重复自身刷高 df
  const shingleSets = list.map((r) => {
    const s = new Set();
    const t = r._text;
    for (let i = 0; i + SHINGLE <= t.length; i++) s.add(t.slice(i, i + SHINGLE));
    return s;
  });
  for (const s of shingleSets) for (const g of s) df.set(g, (df.get(g) || 0) + 1);
  list.forEach((r, i) => {
    let n = 0;
    for (const g of shingleSets[i]) if (df.get(g) < dfCut) n++;
    r.uniq = n;
  });
}

for (const r of rows) delete r._text;

// 稳定排序：输出可复现，diff 才干净（防止目录遍历顺序波动造成整份 JSON 变动）
rows.sort((a, b) => `${a.folder}/${a.filename}`.localeCompare(`${b.folder}/${b.filename}`));

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(rows), 'utf-8');
console.log(`[content-index] 写出 ${rows.length} 条元数据 -> src/data/content-index.json`);

// ===== 客户端瘦身索引（content-index.client.json）=====
//
// 上面的完整索引供构建脚本（prerender / site-routes）使用；浏览器端打进主 bundle 的
// 是这份瘦身版。两点区别：
//   1. 去掉「只在该篇详情页才用得到」的字段（DETAIL_KEYS）。这些字段仍在每篇 md 的
//      frontmatter 里，content.ts 的 loadBody() 拉正文时会顺带解析并补到 item 上——
//      首屏 hydration / 预渲染前都会先 preloadRoute()，因此详情页 DOM 与 SSG 一致。
//   2. 资料的访问方式（gated / view / open）在这里预先算好写成 acc，
//      列表页 / 首页的徽标与筛选因此无需 code / download / viewUrl。
// ⚠️ 若某个列表卡片 / 搜索开始用到 DETAIL_KEYS 里的字段，要把它从这里移出。
const DETAIL_KEYS = [
  'takeaways',
  'code', 'download', 'viewUrl', 'officialUrl', 'officialName', 'standardNo', 'stdStatus',
  'stdDate', 'source', 'keywordAliases', 'trigger', 'panCode', 'downloadAlt', 'downloadAltType',
  'downloadAltCode', 'downloadType', 'timeline', 'publisher', 'isbn', 'pubYear', 'pages',
  // ⚠️ author 不能进 DETAIL_KEYS：相关推荐卡片（ResourceDetail r.author）会显示作者。
];

// 与 content.ts 的 isResourceGated / isResourceViewOnly 口径一致
function accessKind(fm) {
  const gated = fm.access === 'gated' || (fm.access !== 'open' && !!(fm.code && fm.code.trim()));
  if (gated) return 'gated';
  if (fm.viewUrl && !fm.download) return 'view';
  return 'open';
}

const clientRows = rows.map(({ folder, filename, fm, words, lead }) => {
  const slim = {};
  for (const [k, v] of Object.entries(fm)) if (!DETAIL_KEYS.includes(k)) slim[k] = v;
  const row = { folder, filename, fm: slim, words };
  if (lead) row.lead = lead;
  if (folder === 'downloads') row.acc = accessKind(fm);
  return row;
});
const CLIENT_OUT = join(ROOT, 'src', 'data', 'content-index.client.json');
writeFileSync(CLIENT_OUT, JSON.stringify(clientRows), 'utf-8');
console.log(`[content-index] 客户端瘦身索引 -> src/data/content-index.client.json`);

// ===== 多语言内容索引（content-index.<lang>.json）=====
//
// 内容语言（en / ja / ko）的详情页正文与中文同 slug 对齐，存放在 content/<lang>/<folder>/<filename>.md。
// 「某篇有没有该语言版」的唯一判据就是这个文件存在与否，不需要 frontmatter 开关。
// 每份索引同时是三件事的唯一数据源：
//   1. src/i18n/config.ts 的 hasLocalizedVersion() —— 详情页要不要声明对应 hreflang；
//   2. scripts/site-routes.mjs 的 collectRoutes() —— 要不要预渲染 /<lang>/<板块>/<slug>；
//   3. src/lib/content.ts 的译文正文/元数据解析 —— 该语言页展示什么。
// 目录或文件不存在时输出空数组，构建照常进行。
const CONTENT_LANGS = ['en', 'ja', 'ko'];
for (const lang of CONTENT_LANGS) {
  const langDir = join(CONTENT, lang);
  const langRows = [];
  if (existsSync(langDir)) {
    for (const folder of readdirSync(langDir, { withFileTypes: true })) {
      if (!folder.isDirectory() || !FOLDERS.includes(folder.name)) continue;
      const dir = join(langDir, folder.name);
      for (const f of readdirSync(dir)) {
        if (!f.endsWith('.md')) continue;
        const raw = readFileSync(join(dir, f), 'utf-8');
        const { fm } = parseFrontmatter(raw);
        langRows.push({ folder: folder.name, filename: f.replace(/\.md$/, ''), fm });
      }
    }
  }
  langRows.sort((a, b) => `${a.folder}/${a.filename}`.localeCompare(`${b.folder}/${b.filename}`));
  writeFileSync(join(ROOT, 'src', 'data', `content-index.${lang}.json`), JSON.stringify(langRows), 'utf-8');
  console.log(`[content-index] ${lang} 内容索引 ${langRows.length} 条 -> src/data/content-index.${lang}.json`);

  const langKeys = langRows.map((r) => `${r.folder}/${r.fm.slug || r.filename}`);
  const langCounts = {};
  for (const r of langRows) langCounts[r.folder] = (langCounts[r.folder] || 0) + 1;
  writeFileSync(
    join(ROOT, 'src', 'data', `content-index.${lang}.keys.json`),
    JSON.stringify({ keys: langKeys, counts: langCounts }),
    'utf-8',
  );
  console.log(`[content-index] ${lang} 键清单 ${langKeys.length} 条 -> src/data/content-index.${lang}.keys.json`);
}

// ===== 全文搜索语料（search-text.<lang>.json）=====
//
// 为什么需要它：站内搜索的元数据索引只有标题 / 摘要 / 标签 / 导语前 72 字，
// 正文里出现的关键词（如「2100」「拉尼娜」、标准号细节）完全搜不到。
// 这里把每篇正文的**叙述部分**清洗成「小写字母 + 数字 + 汉字」的连续流，
// 与 frontmatter 标题/摘要/标签拼接后写成独立 JSON——
// 客户端（src/lib/fulltext.ts）按需动态 import 成异步 chunk，不进主 bundle。
//
// 清洗口径：
//   1. 剔除 markdown / HTML 表格——速查页的表格（邮编 1015KB、区划代码 370KB）
//      占 learn 体积约 74%，且剔除标点后的「数据流」会把相邻行的尾首相接
//      造成跨行误命中；页内 tableSearch 已覆盖行级检索，全局搜索只需命中篇目。
//   2. 剔除代码块 / 图片 / 链接 URL / HTML 标签——它们不构成可检索语义。
//   3. 其余一律丢弃非 [一-龥a-z0-9] 字符并转小写：查询与语料同口径归一，
//      「GB/T 42547-2023」与查询「42547」自然命中，换行 / 顿号不再阻断短语。
//   4. 整节剔除「导航型」二级标题（目录 / 内页速览 / 延伸阅读 / 相关资源 等）：
//      这些章节要么只有图片/链接列表，要么是模板化的站内互链，不构成可检索正文。
//      「使用教程 / 常见问题」**不能**整节剔除——「使用教程」「how to use」这类
//      查询正是靠这些小标题命中的。
//   5. 按类型截断正文头部（保留标题/摘要/标签 + 正文前 N 个字符）：
//      语料是子串扫描，越长的文档越容易靠高频词堆分，长文尾部（FAQ 后段、
//      重复的免责声明）对「找到最相关篇目」贡献很小。截断后高频词 df 回落，
//      「climate change」这类双词查询反而能把真正讲该主题的模拟页排到第一。
//      长度上限（清洗后字符数）：zh 资源 1500 / 地图·文章 2500 / 其它 2000；
//      en 资源 2000 / 地图 7000 / 文章 5000 / 其它 3000（英文单词信息密度低，需更长）。
// 体量（2026-12 实测，含上述剔除 + 截断）：
//   zh 871 篇，gzip 约 870KB（截断前 968KB）；en 305 篇，gzip 约 229KB（截断前 345KB）。
// 一次性懒加载、CDN 长缓存（文件名带 hash）。
function stripTables(body) {
  // HTML 表格整块剔除
  let out = body.replace(/<table[\s\S]*?<\/table>/gi, ' ');
  // markdown 表格：整行以 | 开头（含分隔行）
  out = out
    .split('\n')
    .filter((l) => !/^\s*\|/.test(l))
    .join('\n');
  return out;
}

function searchClean(raw) {
  let body = stripTables(raw);
  // 代码块 / 行内代码：技术噪声，不成语义
  body = body.replace(/```[\s\S]*?```/g, ' ').replace(/`[^`\n]*`/g, ' ');
  // 图片与链接：保留链接文字，丢弃 URL
  body = body.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ');
  body = body.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
  // HTML 标签
  body = body.replace(/<\/?[a-zA-Z][^>]*>/g, ' ');
  // 归一：只留汉字 / 日文假名 / 谚文 / 小写字母 / 数字的连续流
  return body.toLowerCase().replace(/[^一-龥\u3040-\u30ff\uac00-\ud7afa-z0-9]/g, '');
}

function folderToTypeName(folder) {
  return folder === 'works'
    ? 'work'
    : folder === 'maps'
      ? 'map'
      : folder === 'games'
        ? 'game'
        : folder === 'tools'
          ? 'tool'
          : folder === 'learn'
            ? 'learn'
            : folder === 'downloads'
              ? 'resource'
              : 'article';
}

// 导航型二级标题：整节不进语料（见上方清洗口径 4）。
const NAV_SECTION =
  /^##\s*(?:目录|全书目录|Table of Contents|内页速览|Page Preview|相关资源|延伸阅读|相关推荐|同系列数据|相关阅读|Related Resources|Further Reading|Related|See also|Related Maps|Related Data|同系列|延伸|相关下载|相关资料|相关链接|延伸资料|目次|関連記事|関連リソース|関連マップ|関連データ|목차|관련 기사|관련 자료|관련 지도|관련 데이터|더 읽기)\s*$/i;

// 去掉导航型章节：从匹配的 `## ` 行起，到下一个 `## ` 行（或文末）为止；围栏代码块内的行不当作标题。
function dropNavSections(body) {
  const lines = body.split('\n');
  const kept = [];
  let fence = false;
  let skipping = false;
  for (const line of lines) {
    const t = line.trim();
    if (/^```/.test(t)) {
      fence = !fence;
      if (!skipping) kept.push(line);
      continue;
    }
    if (!fence && /^##\s+/.test(line)) {
      skipping = NAV_SECTION.test(line);
      if (!skipping) kept.push(line);
      continue;
    }
    if (!skipping) kept.push(line);
  }
  return kept.join('\n');
}

// 一份语料的构建：docs 为 `type:slug`（与 content.ts 的条目键一致），texts 平行等长。
// 正文前拼接标题 / 摘要 / 标签——清洗后它们也是连续流，篇目级召回更稳。
// caps：按类型（work/map/game/tool/learn/resource/article，`_` 为兜底）的清洗后字符上限，
// 标题/摘要/标签计入上限内；缺省不截断。
function buildCorpus(baseDir, folders, caps) {
  const docs = [];
  const texts = [];
  for (const folder of folders) {
    const dir = join(baseDir, folder);
    if (!existsSync(dir)) continue;
    const type = folderToTypeName(folder);
    const cap = caps[type] ?? caps._ ?? Infinity;
    for (const f of readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const raw = readFileSync(join(dir, f), 'utf-8');
      const { fm, body } = parseFrontmatter(raw);
      const slug = fm.slug || f.replace(/\.md$/, '');
      const head = [fm.title, fm.summary, fm.tags, fm.category, fm.topics].filter(Boolean).join(' ');
      docs.push(`${type}:${slug}`);
      const h = searchClean(head);
      const b = searchClean(dropNavSections(body));
      texts.push(h + b.slice(0, Math.max(0, cap - h.length)));
    }
  }
  return { docs, texts };
}

const zhCorpus = buildCorpus(CONTENT, FOLDERS, {
  resource: 1500,
  map: 2500,
  learn: 2500,
  _: 2000,
});
writeFileSync(
  join(ROOT, 'src', 'data', 'search-text.zh.json'),
  JSON.stringify(zhCorpus),
  'utf-8',
);
console.log(
  `[content-index] 中文全文语料 ${zhCorpus.docs.length} 篇 / ${(JSON.stringify(zhCorpus).length / 1e6).toFixed(2)}MB -> src/data/search-text.zh.json`,
);

const CORPUS_CAPS = {
  en: { resource: 2000, map: 7000, learn: 5000, _: 3000 },
  ja: { resource: 2000, map: 5000, learn: 3500, _: 2500 },
  ko: { resource: 2000, map: 5000, learn: 3500, _: 2500 },
};
for (const lang of CONTENT_LANGS) {
  const langDir = join(CONTENT, lang);
  if (!existsSync(langDir)) continue;
  const corpus = buildCorpus(langDir, FOLDERS, CORPUS_CAPS[lang]);
  writeFileSync(join(ROOT, 'src', 'data', `search-text.${lang}.json`), JSON.stringify(corpus), 'utf-8');
  console.log(
    `[content-index] ${lang} 全文语料 ${corpus.docs.length} 篇 / ${(JSON.stringify(corpus).length / 1e6).toFixed(2)}MB -> src/data/search-text.${lang}.json`,
  );
}

// 大表格外置数据（content/learn 里的表格占位 -> src/data/table-data/*.json）与索引同生命周期，
// 在 dev / build / lint 所有入口的 gen-content-index 前置步骤里一并重建。
runTableData();
