// 全球汇率地图 · 数据层与纯函数工具。
//
// 数据来源：
//   - fxMap.json            由 scripts/build-fx-assets.mjs 生成（Natural Earth 国界路径、币种元数据）
//   - fx-places.json        国家/地区 → 货币映射、补充小国、标签锚点（人工维护）
//   - fx-fallback-rates.json 由 scripts/update-fx-rates.mjs 生成（首屏与离线快照，USD 基准）
//
// 所有数字格式化都在这里手写实现（不依赖 Intl 的运行时输出），
// 保证 SSG 预渲染（Node）与浏览器 hydration 的首帧字符串逐字一致。

import fxMapRaw from '@/data/fxMap.json';
import fxPlacesRaw from '@/data/fx-places.json';
import fallbackRaw from '@/data/fx-fallback-rates.json';
import type { Lang } from '@/i18n/config';
import { hant } from '@/lib/hant';

export interface FxCurrency {
  zh: string;
  en: string;
  symbol: string;
  /** ISO 4217 默认小数位（JPY 0、KWD 3、多数 2） */
  digits: number;
}

export interface FxMapFeature {
  id: string;
  zh: string;
  en: string;
  lon: number;
  lat: number;
  d: string;
}

interface FxMapBundle {
  width: number;
  height: number;
  projection: { scale: number; tx: number; ty: number };
  features: FxMapFeature[];
  currencies: Record<string, FxCurrency>;
}

export type FxPinPos = 'top' | 'bottom' | 'left' | 'right' | 'center';

export interface FxPin {
  id: string;
  lon: number;
  lat: number;
  pos: FxPinPos;
  priority: 1 | 2 | 3;
}

export interface FxPlace {
  id: string;
  nameZh: string;
  nameEn: string;
  currency: string;
  lon: number;
  lat: number;
  /** 地图上没有对应多边形的小国/地区（仅出现在选择器与列表中） */
  markerOnly: boolean;
  aliases: string[];
}

export interface FxRates {
  base: 'USD';
  provider: string;
  /** 数据发布时间（unix 秒） */
  updatedAt: number;
  rates: Record<string, number>;
}

export interface FxCacheEntry {
  fetchedAt: number;
  snapshot: FxRates;
}

const MAP = fxMapRaw as unknown as FxMapBundle;
const RAW = fxPlacesRaw as unknown as {
  currencyByA2: Record<string, string>;
  extraPlaces: { id: string; zh: string; en: string; currency: string; lon: number; lat: number; aliases?: string[] }[];
  aliases?: Record<string, string[]>;
  popular: string[];
  pins: FxPin[];
};

export const FX_MAP_WIDTH = MAP.width;
export const FX_MAP_HEIGHT = MAP.height;
export const FX_MAP_FEATURES = MAP.features;
export const FX_CURRENCIES = MAP.currencies;

/** Natural Earth I 投影的原始公式（与 scripts/build-fx-assets.mjs 保持一致） */
function naturalEarthRaw(lonDeg: number, latDeg: number): [number, number] {
  const DEG = Math.PI / 180;
  const lambda = lonDeg * DEG;
  const phi = latDeg * DEG;
  const p2 = phi * phi;
  const p4 = p2 * p2;
  return [
    lambda * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
    phi * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4))),
  ];
}

/** 经纬度 → SVG 坐标（viewBox 1000 × FX_MAP_HEIGHT） */
export function projectLonLat(lon: number, lat: number): [number, number] {
  const [x, y] = naturalEarthRaw(lon, lat);
  const { scale, tx, ty } = MAP.projection;
  return [tx + x * scale, ty - y * scale];
}

// ===== 国家/地区清单 =====

const places: FxPlace[] = [];
const placeById: Record<string, FxPlace> = {};

for (const f of MAP.features) {
  const currency = RAW.currencyByA2[f.id];
  if (!currency || !MAP.currencies[currency]) continue;
  const p: FxPlace = {
    id: f.id,
    nameZh: f.zh,
    nameEn: f.en,
    currency,
    lon: f.lon,
    lat: f.lat,
    markerOnly: false,
    aliases: RAW.aliases?.[f.id] || [],
  };
  places.push(p);
  placeById[p.id] = p;
}
for (const e of RAW.extraPlaces) {
  if (!MAP.currencies[e.currency]) continue;
  const p: FxPlace = {
    id: e.id,
    nameZh: e.zh,
    nameEn: e.en,
    currency: e.currency,
    lon: e.lon,
    lat: e.lat,
    markerOnly: true,
    aliases: e.aliases || RAW.aliases?.[e.id] || [],
  };
  places.push(p);
  placeById[p.id] = p;
}

export const FX_PLACES = places;
export const FX_PLACE_BY_ID = placeById;
export const FX_POPULAR_IDS = RAW.popular;
export const FX_PINS: FxPin[] = RAW.pins.filter((p) => Boolean(placeById[p.id]));
export const FX_CURRENCY_CODES = Object.keys(MAP.currencies).sort();

const POPULAR_INDEX: Record<string, number> = {};
RAW.popular.forEach((id, i) => {
  POPULAR_INDEX[id] = i;
});

/** 常用地区优先、其余按货币代码 → 英文名排序（确定性排序，服务端/客户端一致） */
export function fxPlacesForMenu(): FxPlace[] {
  const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
  return [...places].sort((a, b) => {
    const pa = POPULAR_INDEX[a.id];
    const pb = POPULAR_INDEX[b.id];
    if (pa !== undefined || pb !== undefined) {
      if (pa === undefined) return 1;
      if (pb === undefined) return -1;
      return pa - pb;
    }
    return cmp(a.currency, b.currency) || cmp(a.nameEn, b.nameEn) || cmp(a.id, b.id);
  });
}

/** 8 个热门换算目标：按常用顺序取，跳过与基准相同的币种并去重 */
export function fxQuickDestinations(sourceCurrency: string, count = 8): FxPlace[] {
  const out: FxPlace[] = [];
  const seen = new Set<string>([sourceCurrency]);
  for (const id of RAW.popular) {
    const p = placeById[id];
    if (!p || seen.has(p.currency)) continue;
    seen.add(p.currency);
    out.push(p);
    if (out.length >= count) break;
  }
  return out;
}

/** 解析金额输入：允许千分位逗号与空格，拒绝负数 / 科学计数法 / 多个小数点 */
export function parseFxAmount(text: string): number | null {
  const clean = text.replace(/[,，\s_]/g, '').trim();
  if (!clean || !/^\d*\.?\d*$/.test(clean)) return null;
  const n = Number(clean);
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.min(n, 1e12);
}

/** 输入净化：只留数字和一个小数点，最多 16 个字符 */
export function cleanFxAmountInput(raw: string): string {
  let s = raw.replace(/[^\d.]/g, '');
  const i = s.indexOf('.');
  if (i !== -1) s = `${s.slice(0, i + 1)}${s.slice(i + 1).replace(/\./g, '')}`;
  return s.slice(0, 16);
}

/** 由货币代码找到最合适的代表国家/地区（优先常用列表中的地区） */
export function fxPrimaryPlaceForCurrency(code: string): FxPlace | null {
  const matches = places.filter((p) => p.currency === code);
  if (matches.length === 0) return null;
  for (const id of RAW.popular) {
    const hit = matches.find((p) => p.id === id);
    if (hit) return hit;
  }
  return [...matches].sort((a, b) => (a.nameEn < b.nameEn ? -1 : a.nameEn > b.nameEn ? 1 : a.id < b.id ? -1 : 1))[0];
}

/** 使用某货币的全部国家和地区：常用地区优先、其余按英文名排序 */
export function fxPlacesUsingCurrency(code: string): FxPlace[] {
  const matches = places.filter((p) => p.currency === code);
  const popularIndex = (id: string) => {
    const i = RAW.popular.indexOf(id);
    return i === -1 ? 999 : i;
  };
  return matches.sort((a, b) => {
    const pa = popularIndex(a.id);
    const pb = popularIndex(b.id);
    if (pa !== pb) return pa - pb;
    return a.nameEn < b.nameEn ? -1 : a.nameEn > b.nameEn ? 1 : a.id < b.id ? -1 : 1;
  });
}

export function fxPlaceName(p: FxPlace, lang: Lang): string {
  if (lang === 'en' || lang === 'ja' || lang === 'ko') return p.nameEn;
  if (lang === 'zh-hant') return hant(p.nameZh);
  return p.nameZh;
}

export function fxCurrencyName(code: string, lang: Lang): string {
  const c = MAP.currencies[code];
  if (!c) return code;
  if (lang === 'en' || lang === 'ja' || lang === 'ko') return c.en;
  if (lang === 'zh-hant') return hant(c.zh);
  return c.zh;
}

export function fxCurrencySymbol(code: string): string {
  return MAP.currencies[code]?.symbol || code;
}

export function fxFlagSrc(id: string): string {
  return `/fx-flags/${id.toLowerCase()}.png`;
}

/** 选择器搜索：名称 / 代码 / 货币 / 别名，任一命中即可 */
export function fxMatchQuery(p: FxPlace, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const c = MAP.currencies[p.currency];
  const hay = [
    p.id,
    p.nameZh,
    p.nameEn,
    p.currency,
    c?.zh || '',
    c?.en || '',
    ...p.aliases,
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

// ===== 数字与货币格式化（手写，保证 SSG / CSR 输出逐字一致） =====

const COARSE_DISPLAY = new Set([
  'IDR', 'VND', 'COP', 'HUF', 'CLP', 'PYG', 'ISK', 'UGX', 'RWF', 'VUV',
  'KMF', 'DJF', 'GNF', 'BIF', 'XAF', 'XOF', 'XPF', 'KRW', 'JPY',
]);

function groupThousands(intPart: string): string {
  return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/** 确定性数字格式：千分位逗号 + 固定小数位（可选去尾零） */
export function fxFormatNumber(value: number, digits: number, trim = false): string {
  if (!Number.isFinite(value)) return '—';
  const neg = value < 0;
  const abs = Math.abs(value);
  let fixed = abs.toFixed(Math.max(0, Math.min(8, digits)));
  if (trim && fixed.includes('.')) fixed = fixed.replace(/0+$/, '').replace(/\.$/, '');
  const [intPart, frac] = fixed.split('.');
  const body = frac ? `${groupThousands(intPart)}.${frac}` : groupThousands(intPart);
  return neg ? `-${body}` : body;
}

/** 金额规则：<1 显示 4 位小数；大面额货币（IDR、VND 等）在 ≥1000 时取整；其余按币种小数位 */
export function fxAmountDigits(code: string, value: number): number {
  const meta = MAP.currencies[code];
  const digits = meta?.digits ?? 2;
  if (value > 0 && value < 0.01) return Math.max(digits, 6);
  if (value > 0 && value < 1) return Math.max(digits, 4);
  if (value >= 1000 && COARSE_DISPLAY.has(code)) return 0;
  return digits;
}

function joinSymbol(symbol: string, num: string): string {
  return /[A-Za-z0-9.]$/.test(symbol) ? `${symbol} ${num}` : `${symbol}${num}`;
}

/** 完整金额：$1,234.56 / ¥7,034.12 / Rp 16,000,000 */
export function fxFormatAmount(value: number | null | undefined, code: string, opts?: { trim?: boolean }): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—';
  const digits = fxAmountDigits(code, value);
  return joinSymbol(fxCurrencySymbol(code), fxFormatNumber(value, digits, Boolean(opts?.trim)));
}

const COMPACT_EN: [number, string][] = [
  [1e12, 'T'],
  [1e9, 'B'],
  [1e6, 'M'],
  [1e3, 'K'],
];

function compactScaled(scaled: number): string {
  const digits = scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2;
  return fxFormatNumber(scaled, digits, true);
}

/** 紧凑金额：用于地图标签与卡片，¥7,034 / ¥2.15万 / $16.2M */
export function fxFormatAmountShort(value: number | null | undefined, code: string, lang: Lang): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—';
  const symbol = fxCurrencySymbol(code);
  const abs = Math.abs(value);
  const meta = MAP.currencies[code];
  const digits = meta?.digits ?? 2;
  if (abs >= 1e12 && lang !== 'en' && lang !== 'ja' && lang !== 'ko') {
    const unit = lang === 'zh-hant' ? '兆' : '万亿';
    return joinSymbol(symbol, `${compactScaled(value / 1e12)}${unit}`);
  }
  if (lang === 'en' || lang === 'ko') {
    if (abs >= 1e3) {
      for (const [unit, suffix] of COMPACT_EN) {
        if (abs >= unit) return joinSymbol(symbol, `${compactScaled(value / unit)}${suffix}`);
      }
    }
  } else {
    const wan = lang === 'zh-hant' || lang === 'ja' ? '萬' : '万';
    const yi = lang === 'zh-hant' || lang === 'ja' ? '億' : '亿';
    if (lang === 'ja') {
      // 日文也用万/億，但用常用字体：万 / 億
      if (abs >= 1e8) return joinSymbol(symbol, `${compactScaled(value / 1e8)}億`);
      if (abs >= 1e4) return joinSymbol(symbol, `${compactScaled(value / 1e4)}万`);
    } else {
      if (abs >= 1e8) return joinSymbol(symbol, `${compactScaled(value / 1e8)}${yi}`);
      if (abs >= 1e4) return joinSymbol(symbol, `${compactScaled(value / 1e4)}${wan}`);
    }
  }
  const d = abs >= 100 ? 0 : abs >= 1 ? Math.min(digits, 3) : 4;
  return joinSymbol(symbol, fxFormatNumber(value, d, true));
}

/** 汇率行情的精度：大数 2 位、常规 4 位（去尾零）、小数 6 位（去尾零） */
export function fxFormatRate(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs >= 100) return fxFormatNumber(value, 2, true);
  if (abs >= 1) return fxFormatNumber(value, 4, true);
  return fxFormatNumber(value, 6, true);
}

// ===== 汇率换算 =====

export const FX_FALLBACK_RATES: FxRates = {
  base: 'USD',
  provider: fallbackRaw.provider,
  updatedAt: fallbackRaw.updatedAt,
  rates: fallbackRaw.rates as Record<string, number>,
};

export function fxConvert(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  rates: Record<string, number>,
): number | null {
  const rf = rates[fromCurrency];
  const rt = rates[toCurrency];
  if (!rf || !rt || !Number.isFinite(rf) || !Number.isFinite(rt)) return null;
  return (amount / rf) * rt;
}

/** 1 单位 from 货币可兑换多少 to 货币 */
export function fxUnitRate(fromCurrency: string, toCurrency: string, rates: Record<string, number>): number | null {
  return fxConvert(1, fromCurrency, toCurrency, rates);
}

/** 统一到 UTC 的确定性时间字符串，例如 2026-12-20 00:02 UTC */
export function fxFormatUpdated(snapshot: FxRates): string {
  const d = new Date(snapshot.updatedAt * 1000);
  if (Number.isNaN(d.getTime())) return '—';
  const iso = d.toISOString();
  if (/currency-api/i.test(snapshot.provider)) return iso.slice(0, 10);
  return `${iso.slice(0, 10)} ${iso.slice(11, 16)} UTC`;
}

// ===== 地图配色（对数色阶，按面额数字的相对大小稳定分档，与基准货币无关） =====

/** 从「面额数字小（硬通货）」到「面额数字大」的 10 档色带 */
export const FX_PALETTE = [
  '#1c3d63',
  '#21577a',
  '#1f7187',
  '#2b8e8a',
  '#58a97e',
  '#95ba60',
  '#d1b451',
  '#e99a45',
  '#ee7444',
  '#e5534b',
] as const;

export const FX_NO_DATA_COLOR = '#1a2a41';
export const FX_GRADIENT_CSS = `linear-gradient(90deg, ${FX_PALETTE.join(', ')})`;

export interface FxRateRange {
  minLog: number;
  maxLog: number;
}

export function fxRateRange(rates: Record<string, number>): FxRateRange {
  let minLog = Infinity;
  let maxLog = -Infinity;
  for (const code of FX_CURRENCY_CODES) {
    const v = rates[code];
    if (!v || !Number.isFinite(v) || v <= 0) continue;
    const l = Math.log10(v);
    if (l < minLog) minLog = l;
    if (l > maxLog) maxLog = l;
  }
  if (!Number.isFinite(minLog)) return { minLog: 0, maxLog: 1 };
  return { minLog, maxLog };
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function rgbToHex(r: number, g: number, b: number): string {
  const to2 = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${to2(r)}${to2(g)}${to2(b)}`;
}

/** t ∈ [0, 1] → 色带插值 */
export function fxColorAt(t: number): string {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
  const idx = clamped * (FX_PALETTE.length - 1);
  const lo = Math.floor(idx);
  const hi = Math.min(FX_PALETTE.length - 1, lo + 1);
  const f = idx - lo;
  const a = hexToRgb(FX_PALETTE[lo]);
  const b = hexToRgb(FX_PALETTE[hi]);
  return rgbToHex(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f);
}

export function fxColorForRate(rate: number | undefined, range: FxRateRange): string {
  if (!rate || !Number.isFinite(rate) || rate <= 0) return FX_NO_DATA_COLOR;
  const l = Math.log10(rate);
  const span = range.maxLog - range.minLog || 1;
  return fxColorAt((l - range.minLog) / span);
}

// ===== 实时汇率接口（浏览器端直连，均支持 CORS） =====

const REQUIRED_CODES = ['USD', 'CNY', 'EUR', 'JPY', 'GBP'];
const USED_CURRENCY_SET = new Set(Object.keys(MAP.currencies));

function pickKnownRates(input: Record<string, unknown>): Record<string, number> {
  const out: Record<string, number> = {};
  for (const [rawKey, rawVal] of Object.entries(input)) {
    const code = rawKey.toUpperCase();
    if (code !== 'USD' && !USED_CURRENCY_SET.has(code)) continue;
    const v = Number(rawVal);
    if (Number.isFinite(v) && v > 0) out[code] = v;
  }
  if (!out.USD) out.USD = 1;
  return out;
}

function isValidRates(rates: Record<string, number>): boolean {
  return REQUIRED_CODES.every((c) => Boolean(rates[c]));
}

async function fetchJsonWithTimeout(url: string, outerSignal: AbortSignal | undefined, timeoutMs: number): Promise<unknown> {
  const ctrl = new AbortController();
  const onAbort = () => ctrl.abort();
  if (outerSignal) {
    if (outerSignal.aborted) ctrl.abort();
    else outerSignal.addEventListener('abort', onAbort, { once: true });
  }
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, cache: 'no-store', headers: { accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
    outerSignal?.removeEventListener('abort', onAbort);
  }
}

interface ProviderDef {
  name: string;
  url: string;
  parse(data: unknown): FxRates;
}

const PROVIDERS: ProviderDef[] = [
  {
    name: 'open.er-api.com',
    url: 'https://open.er-api.com/v6/latest/USD',
    parse(data: unknown): FxRates {
      const d = data as { result?: string; time_last_update_unix?: number; rates?: Record<string, unknown> };
      if (!d || d.result !== 'success' || !d.rates) throw new Error('bad payload');
      const rates = pickKnownRates(d.rates);
      if (!isValidRates(rates)) throw new Error('incomplete rates');
      return {
        base: 'USD',
        provider: 'open.er-api.com',
        updatedAt: Number(d.time_last_update_unix) || Math.floor(Date.now() / 1000),
        rates,
      };
    },
  },
  {
    name: 'currency-api',
    url: 'https://latest.currency-api.pages.dev/v1/currencies/usd.json',
    parse(data: unknown): FxRates {
      const d = data as { date?: string; usd?: Record<string, unknown> };
      if (!d || !d.usd) throw new Error('bad payload');
      const rates = pickKnownRates(d.usd);
      if (!isValidRates(rates)) throw new Error('incomplete rates');
      const t = d.date ? Date.parse(`${d.date}T00:00:00Z`) : NaN;
      return {
        base: 'USD',
        provider: 'currency-api (daily)',
        updatedAt: Number.isFinite(t) ? Math.floor(t / 1000) : Math.floor(Date.now() / 1000),
        rates,
      };
    },
  },
];

/** 依次尝试实时数据源；全部失败时抛出最后一个错误，由页面回退到快照 */
export async function fetchLiveRates(outerSignal?: AbortSignal): Promise<FxRates> {
  let lastErr: unknown = null;
  for (const p of PROVIDERS) {
    if (outerSignal?.aborted) throw new Error('aborted');
    try {
      const data = await fetchJsonWithTimeout(p.url, outerSignal, 9000);
      return p.parse(data);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('all providers failed');
}

export const FX_CACHE_KEY = 'pg-fx-rates-v1';
export const FX_CACHE_TTL_MS = 15 * 60 * 1000;

export function readFxCache(): FxCacheEntry | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(FX_CACHE_KEY);
    if (!raw) return null;
    const entry = JSON.parse(raw) as FxCacheEntry;
    if (!entry || typeof entry.fetchedAt !== 'number' || !entry.snapshot || !entry.snapshot.rates) return null;
    if (Date.now() - entry.fetchedAt > FX_CACHE_TTL_MS) return null;
    if (!isValidRates(entry.snapshot.rates)) return null;
    return entry;
  } catch {
    return null;
  }
}

export function writeFxCache(snapshot: FxRates): void {
  if (typeof window === 'undefined') return;
  try {
    const entry: FxCacheEntry = { fetchedAt: Date.now(), snapshot };
    window.sessionStorage.setItem(FX_CACHE_KEY, JSON.stringify(entry));
  } catch {
    /* 隐私模式 / 存储已满时忽略，不影响当前页面 */
  }
}

/** 统计：覆盖的国家/地区数、币种数（页面文案里的数字由数据算出，不写死） */
export const FX_PLACE_COUNT = places.length;
export const FX_CURRENCY_COUNT = Object.keys(MAP.currencies).length;
