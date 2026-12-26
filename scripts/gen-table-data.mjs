// 大表格外置：把 learn 正文里体积可观的 HTML 表格抽成独立懒加载数据文件。
//
// 背景（2026-12）：最大的速查页 china-statistical-area-codes 正文 9.4MB，
// 其中表格占 9.4MB；这 9.4MB 既随正文 chunk 进 JS，又经 renderMarkdown 进入
// 预渲染 HTML（5MB+），主线程解析成本极高。表格行本身是「数据」而非叙述正文，
// 页内 TableSearch 已支持行级筛选，因此把大表抽成按需 fetch 的 JSON 更合适。
//
// 产物：src/data/table-data/<zh|en>/<slug>.json（**入库跟踪**，与已外置的正文 md 成对）：
//   [ { h: ["表头"…],                        // 原始 HTML（含 <code> 等标记）
//       r: [ [["单元格HTML","class"],…], … ] } ] // 行 -> 单元格 -> [html, class?]
// 注意：正文 md 外置后只剩占位符，再跑本脚本时 tables.length === 0 会跳过写 JSON，
// 不会覆盖已有数据文件；要改格式（如去掉旧字段）需从外置前的 md 重新抽取。
// 字符串数组而非对象数组 + 省略空 class，是因 42,510 行 × 5 列时 JSON 的对象键
// 与重复字段名比单元格内容还费空间（实测紧凑行数组比原 HTML 省约 37%）。
// TableSearch 直接在渲染后的 DOM 上取 textContent 匹配，所以无需再存一份纯文本 rows。
//
// 只在正文里留下 `<div data-lazy-table="N"></div>` 占位（N 为该页外置表序号），
// 由 src/components/knowledge/LazyTables.tsx 在 hydration 后 fetch + 渲染。
// 占位节点本身不含行数据 → 预渲染 HTML 与正文 JS chunk 同时大幅缩小。
//
// 阈值 4000 字节/表：低于此值的小表留在正文里，首屏立即可见，省掉一次请求；
// 高于此值的表通常是按省/地区拆分的章节级大表，正文里对应的小标题仍保留。
// 入口：npm run build / dev 前置的 gen-content-index.mjs 会调用本脚本；
// 也可单独 `node scripts/gen-table-data.mjs`。
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CONTENT = join(ROOT, 'content');
const OUT = join(ROOT, 'src', 'data', 'table-data');
const MIN_BYTES = 4000;

// 匹配整块表格：带 wrapper 的（生成脚本输出）与裸 <table>（英文手写内容）都要覆盖。
const TABLE_RE = /<div class="admin-table-wrapper">\s*<table>[\s\S]*?<\/table>\s*<\/div>|<table>[\s\S]*?<\/table>/g;

/** 解析一块表格为紧凑结构：h 表头、r 行单元格。 */
function parseTable(block) {
  const head = /<thead>([\s\S]*?)<\/thead>/.exec(block)?.[1] || '';
  const h = [...head.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].trim());
  const r = [];
  for (const tr of block.matchAll(/<tr([^>]*)>([\s\S]*?)<\/tr>/g)) {
    if (/^\s*<th/.test(tr[2])) continue;
    const cls = /class="([^"]*)"/.exec(tr[1])?.[1] || '';
    const cells = [...tr[2].matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)].map((m) => {
      const cellCls = /class="([^"]*)"/.exec(m[1])?.[1] || '';
      return cellCls ? [m[2], cellCls] : [m[2]];
    });
    if (!cells.length) continue;
    r.push(cls ? { c: cls, d: cells } : cells);
  }
  return { h, r };
}

/** 重写一篇 md：大表换成占位 div，返回 [新正文, 外置表数据]。 */
export function externalizeTables(md) {
  const data = [];
  const out = md.replace(TABLE_RE, (block) => {
    if (Buffer.byteLength(block) < MIN_BYTES) return block;
    const i = data.length;
    data.push(parseTable(block));
    return `<div data-lazy-table="${i}"></div>`;
  });
  return [out, data];
}

function build(base, lang) {
  const dir = join(base, 'learn');
  if (!existsSync(dir)) return 0;
  const outDir = join(OUT, lang);
  mkdirSync(outDir, { recursive: true });
  let total = 0;
  for (const f of readdirSync(dir)) {
    if (!f.endsWith('.md')) continue;
    const [body, tables] = externalizeTables(readFileSync(join(dir, f), 'utf-8'));
    if (!tables.length) continue;
    if (DRY_RUN) continue;
    writeFileSync(join(outDir, f.replace(/\.md$/, '.json')), JSON.stringify(tables), 'utf-8');
    writeFileSync(join(dir, f), body, 'utf-8');
    total += tables.length;
  }
  return total;
}

const DRY_RUN = process.argv.includes('--dry-run');

/** 扫描 content/learn 与 content/en/learn，写出全部外置表数据；供 gen-content-index.mjs 调用。 */
export function runTableData() {
  const zh = build(CONTENT, 'zh');
  const en = build(join(CONTENT, 'en'), 'en');
  const ja = build(join(CONTENT, 'ja'), 'ja');
  const ko = build(join(CONTENT, 'ko'), 'ko');
  if (DRY_RUN) console.log('[table-data] --dry-run: 不写文件');
  else console.log(`[table-data] 外置表格 中文 ${zh} / 英文 ${en} / 日文 ${ja} / 韩文 ${ko} 张 -> src/data/table-data/`);
  return { zh, en, ja, ko };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runTableData();
}
