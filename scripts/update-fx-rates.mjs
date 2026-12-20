// 更新汇率离线快照：src/data/fx-fallback-rates.json
//
// 页面首屏（SSG 预渲染）和实时接口不可用时会展示这份快照；客户端挂载后会再请求
// 实时接口（open.er-api.com）覆盖。构建不依赖网络，所以快照随仓库提交。
//
// 用法：node scripts/update-fx-rates.mjs  （或 npm run fx:rates）

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PRIMARY = 'https://open.er-api.com/v6/latest/USD';
const FALLBACK = 'https://latest.currency-api.pages.dev/v1/currencies/usd.json';

async function getJson(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function normalizePrimary(data) {
  if (!data || data.result !== 'success' || !data.rates) throw new Error('unexpected response shape');
  const rates = {};
  for (const [k, v] of Object.entries(data.rates)) {
    if (/^[A-Z]{3}$/.test(k) && typeof v === 'number' && Number.isFinite(v) && v > 0) rates[k] = v;
  }
  if (!rates.USD) rates.USD = 1;
  return {
    provider: 'open.er-api.com',
    updatedAt: Number(data.time_last_update_unix) || Math.floor(Date.now() / 1000),
    rates,
  };
}

function normalizeFallback(data) {
  if (!data || !data.usd) throw new Error('unexpected response shape');
  const rates = { USD: 1 };
  for (const [k, v] of Object.entries(data.usd)) {
    const code = k.toUpperCase();
    if (/^[A-Z]{3}$/.test(code) && typeof v === 'number' && Number.isFinite(v) && v > 0) rates[code] = v;
  }
  const t = Date.parse(`${data.date}T00:00:00Z`);
  return {
    provider: 'currency-api (daily)',
    updatedAt: Number.isFinite(t) ? Math.floor(t / 1000) : Math.floor(Date.now() / 1000),
    rates,
  };
}

let out;
let errors = [];
for (const [url, normalize] of [
  [PRIMARY, normalizePrimary],
  [FALLBACK, normalizeFallback],
]) {
  try {
    out = normalize(await getJson(url));
    break;
  } catch (err) {
    errors.push(`${url}: ${err.message}`);
  }
}
if (!out) {
  console.error('[fx-rates] 全部数据源均不可用：\n  ' + errors.join('\n  '));
  process.exit(1);
}
if (!out.rates.CNY || !out.rates.EUR || !out.rates.JPY || !out.rates.GBP) {
  console.error('[fx-rates] 返回的汇率缺少关键币种，放弃写入。');
  process.exit(1);
}

const sorted = {};
for (const k of Object.keys(out.rates).sort()) sorted[k] = out.rates[k];
const payload = { base: 'USD', provider: out.provider, updatedAt: out.updatedAt, rates: sorted };
const file = join(process.cwd(), 'src/data/fx-fallback-rates.json');
writeFileSync(file, `${JSON.stringify(payload, null, 1)}\n`, 'utf8');
console.log(
  `[fx-rates] 已更新 ${file}: ${Object.keys(sorted).length} 个币种, 数据时间 ${new Date(out.updatedAt * 1000).toISOString()}, 来源 ${out.provider}`,
);
