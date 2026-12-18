// 给 156 个互动地图壳页（public/maps/<slug>/index.html）补上 robots + canonical。
//
// 壳页是地图 iframe 的承载页（MapEmbed.tsx 用 /maps/<slug>/index.html 作为 iframe src），
// 本身没有正文、也不该被搜索引擎收录：主站的内容页是 React 详情页 /maps/<slug>。
// 不写 noindex 时，百度/Google 可能把壳页当成独立页面收录，与详情页抢同一批关键词；
// canonical 指向详情页则把可能已收录的壳页权重归并过去。
//
// 幂等：已有 robots / canonical 的文件跳过。新增地图后重新运行即可：
//   node scripts/gen-map-shell-seo.mjs
// 漏跑时 scripts/check-seo.mjs 会在构建末尾报错提醒。

import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const MAPS_DIR = join(ROOT, 'public', 'maps');
const SITE = 'https://planetgis.cn';
const DRY = process.argv.includes('--dry');

const slugs = readdirSync(MAPS_DIR, { withFileTypes: true })
  .filter((e) => e.isDirectory() && e.name !== '_shared')
  .map((e) => e.name)
  .filter((slug) => existsSync(join(MAPS_DIR, slug, 'index.html')));

let patched = 0;
let skipped = 0;
for (const slug of slugs) {
  const file = join(MAPS_DIR, slug, 'index.html');
  let html = readFileSync(file, 'utf8');
  const hasRobots = /<meta\s+name="robots"/i.test(html);
  const hasCanonical = /rel="canonical"/i.test(html);
  if (hasRobots && hasCanonical) {
    skipped++;
    continue;
  }
  if (!/<\/head>/i.test(html)) throw new Error(`${slug}: 找不到 </head>`);
  let block = '';
  if (!hasRobots) block += '  <meta name="robots" content="noindex, follow" />\n';
  if (!hasCanonical) block += `  <link rel="canonical" href="${SITE}/maps/${slug}" />\n`;
  // 插在最后一个 </head> 之前（文件里只会出现一次）
  const idx = html.toLowerCase().lastIndexOf('</head>');
  html = html.slice(0, idx) + block + html.slice(idx);
  if (!DRY) writeFileSync(file, html);
  patched++;
}
console.log(`[gen-map-shell-seo] ${DRY ? 'would patch' : 'patched'} ${patched}, skipped ${skipped}, total ${slugs.length}`);
