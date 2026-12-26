// 儿童地理内容池（/geography-for-kids、/quiz/*、/worksheets 共用）：
// 数据是 src/data/world-countries.json（87 个常见国家，含中英文名 / 首都 / 大洲），
// 国旗走自托管的 public/flags/<code>.svg（flagcdn 下载，4:3 比例）。
//
// 出题必须是**确定性**的：本站是 SSG + hydrateRoot，首屏 SSR 与客户端首帧必须渲染出
// 完全相同的题目与选项，否则 hydration mismatch 会整棵重建。因此这里不用 Math.random，
// 全部用「种子 -> mulberry32」伪随机；换一轮题目由调用方换 seed（点击事件里取 Date.now()）。

import rawCountries from '@/data/world-countries.json';
import type { Lang } from '@/i18n/config';
import { hant } from './hant';

export type QuizMode = 'flags' | 'capitals' | 'continents';
export type Difficulty = 'easy' | 'challenge';

export interface CountryRow {
  code: string;
  name: string;
  nameZh: string;
  capital: string;
  capitalZh: string;
  continent: string;
  continentZh: string;
  /** 跨洲国家（土耳其 / 哈萨克斯坦 / 埃及）：出「属于哪个大洲」题时排除，避免答案有争议 */
  transcontinental?: boolean;
}

export const COUNTRIES = rawCountries as unknown as CountryRow[];

export const CONTINENTS: { en: string; zh: string }[] = [
  { en: 'Asia', zh: '亚洲' },
  { en: 'Africa', zh: '非洲' },
  { en: 'Europe', zh: '欧洲' },
  { en: 'North America', zh: '北美洲' },
  { en: 'South America', zh: '南美洲' },
  { en: 'Oceania', zh: '大洋洲' },
];

export const QUIZ_MODES: QuizMode[] = ['flags', 'capitals', 'continents'];
export const QUIZ_SIZE = 10;

/** 儿童地理枢纽页 / 测验页互链用的三篇入门文章（zh 与 en 同 slug 对齐） */
export const GUIDE_SLUGS = ['how-to-read-a-map', 'latitude-and-longitude-for-kids', 'seven-continents-five-oceans'];
/** 枢纽页「在地图上看世界」精选的互动地图 slug（中英两版都存在时才会显示） */
export const MAP_SLUGS = ['world-currents', 'usa-regions', 'uk-regions', 'earthquake', 'world-developed-countries', 'antarctic-stations'];

const BY_CODE: Record<string, CountryRow> = Object.fromEntries(COUNTRIES.map((c) => [c.code, c]));
const CONTINENT_ZH: Record<string, string> = Object.fromEntries(CONTINENTS.map((c) => [c.en, c.zh]));

export const countryByCode = (code: string): CountryRow | undefined => BY_CODE[code];
const enLike = (lang: Lang) => lang === 'en' || lang === 'ja' || lang === 'ko';
export const continentLabel = (en: string, lang: Lang): string =>
  enLike(lang) ? en : lang === 'zh-hant' ? hant(CONTINENT_ZH[en] || en) : CONTINENT_ZH[en] || en;
export const countryName = (c: CountryRow, lang: Lang): string =>
  enLike(lang) ? c.name : lang === 'zh-hant' ? hant(c.nameZh) : c.nameZh;
export const capitalName = (c: CountryRow, lang: Lang): string =>
  enLike(lang) ? c.capital : lang === 'zh-hant' ? hant(c.capitalZh) : c.capitalZh;
/** 这 10 面旗的 SVG 带复杂国徽（单文件 40KB–250KB），改用 flagcdn 的 320px PNG（1–5KB） */
const PNG_FLAGS = new Set(['sv', 'ec', 'es', 'do', 'mx', 'cr', 'gt', 'fj', 'sa', 'py']);
export const flagUrl = (code: string): string => `/flags/${code}.${PNG_FLAGS.has(code) ? 'png' : 'svg'}`;

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface QuizQuestion {
  /** 题目唯一键（mode:country） */
  id: string;
  country: CountryRow;
  /** 选项 id：flags / capitals 为国家代码；continents 为大洲英文名 */
  optionIds: string[];
  correctId: string;
}

/**
 * 生成一轮题目（10 题）。同一个 (mode, difficulty, seed) 永远得到同一套题与同一选项顺序：
 * SSR 与客户端首帧一致；「再来一轮」传入新的 seed 即可重新洗牌。
 */
export function buildRound(mode: QuizMode, difficulty: Difficulty, seed: number): QuizQuestion[] {
  const rng = mulberry32((seed ^ hashSeed(mode)) >>> 0);
  const pool = mode === 'continents' ? COUNTRIES.filter((c) => !c.transcontinental) : COUNTRIES;
  const picked = shuffled(pool, rng).slice(0, QUIZ_SIZE);
  const optionCount = difficulty === 'easy' ? 4 : 6;

  return picked.map((country) => {
    if (mode === 'continents') {
      const others = shuffled(
        CONTINENTS.map((c) => c.en).filter((c) => c !== country.continent),
        rng,
      ).slice(0, 3);
      return {
        id: `continents:${country.code}`,
        country,
        optionIds: shuffled([country.continent, ...others], rng),
        correctId: country.continent,
      };
    }
    const sameContinent = COUNTRIES.filter((c) => c.code !== country.code && c.continent === country.continent);
    const otherContinent = COUNTRIES.filter((c) => c.code !== country.code && c.continent !== country.continent);
    const distractors = [...shuffled(sameContinent, rng), ...shuffled(otherContinent, rng)].slice(0, optionCount - 1);
    return {
      id: `${mode}:${country.code}`,
      country,
      optionIds: shuffled([country.code, ...distractors.map((d) => d.code)], rng),
      correctId: country.code,
    };
  });
}

/** 题目文本（页面与 Quiz JSON-LD 共用，保证结构化数据与可见正文一致） */
export function promptText(q: QuizQuestion, mode: QuizMode, lang: Lang): string {
  const name = countryName(q.country, lang);
  const z = (s: string) => (lang === 'zh-hant' ? hant(s) : s);
  if (mode === 'flags') {
    if (lang === 'ja') return 'この国旗はどこの国？';
    if (lang === 'ko') return '이 국기는 어느 나라의 국기인가요?';
    return lang === 'en' ? 'Which country does this flag belong to?' : z('这面国旗属于哪个国家？');
  }
  if (mode === 'capitals') {
    if (lang === 'ja') return `${name}の首都は？`;
    if (lang === 'ko') return `${name}의 수도는 어디인가요?`;
    return lang === 'en' ? `What is the capital of ${name}?` : `${name}${z('的首都是哪里？')}`;
  }
  if (lang === 'ja') return `${name}はどの大陸にある？`;
  if (lang === 'ko') return `${name}은(는) 어느 대륙에 있나요?`;
  return lang === 'en' ? `Which continent is ${name} in?` : `${name}${z('位于哪个大洲？')}`;
}

/** 选项展示文本 */
export function optionLabel(optionId: string, mode: QuizMode, lang: Lang): string {
  if (mode === 'continents') return continentLabel(optionId, lang);
  const c = countryByCode(optionId);
  if (!c) return optionId;
  return mode === 'flags' ? countryName(c, lang) : capitalName(c, lang);
}

/** 答案说明（答完后展示的事实句） */
export function answerText(q: QuizQuestion, mode: QuizMode, lang: Lang): string {
  const c = q.country;
  const z = (s: string) => (lang === 'zh-hant' ? hant(s) : s);
  const nz = (s: string) => (lang === 'zh-hant' ? hant(s) : s);
  if (mode === 'flags') {
    if (lang === 'ja') return `${c.name} — 首都 ${c.capital}、${c.continent}。`;
    if (lang === 'ko') return `${c.name} — 수도 ${c.capital}, ${c.continent}.`;
    return lang === 'en'
      ? `${c.name} — capital ${c.capital}, in ${c.continent}.`
      : `${nz(c.nameZh)}${z('，首都')}${nz(c.capitalZh)}${z('，位于')}${nz(c.continentZh)}${z('。')}`;
  }
  if (mode === 'capitals') {
    if (lang === 'ja') return `${c.name}の首都は${c.capital}。`;
    if (lang === 'ko') return `${c.name}의 수도는 ${c.capital}입니다.`;
    return lang === 'en'
      ? `The capital of ${c.name} is ${c.capital}.`
      : `${nz(c.nameZh)}${z('的首都是')}${nz(c.capitalZh)}${z('。')}`;
  }
  if (lang === 'ja') return `${c.name}は${c.continent}にあります。`;
  if (lang === 'ko') return `${c.name}은(는) ${c.continent}에 있습니다.`;
  return lang === 'en' ? `${c.name} is in ${c.continent}.` : `${nz(c.nameZh)}${z('位于')}${nz(c.continentZh)}${z('。')}`;
}

/** 答案的规范文本（Quiz JSON-LD 的 acceptedAnswer） */
export function acceptedAnswerText(q: QuizQuestion, mode: QuizMode, lang: Lang): string {
  if (mode === 'continents') return continentLabel(q.correctId, lang);
  const c = countryByCode(q.correctId);
  if (!c) return q.correctId;
  return mode === 'flags' ? countryName(c, lang) : capitalName(c, lang);
}

// ===== 可打印练习册的数据（确定性，与测验种子无关） =====

/** 练习册 1：国旗配对 —— 12 面旗（乱序编号 1..12）+ 字母词库（A..L，按国名字母排序） */
export interface FlagMatchSheet {
  flags: CountryRow[];
  bank: { letter: string; country: CountryRow }[];
}

export function buildFlagMatchSheet(count = 12): FlagMatchSheet {
  const rng = mulberry32(hashSeed('worksheet:flags-v1'));
  const picks = shuffled(COUNTRIES, rng).slice(0, count);
  const flags = shuffled(picks, rng);
  const bank = [...picks]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((country, i) => ({ letter: String.fromCharCode(65 + i), country }));
  return { flags, bank };
}

/** 练习册 2：首都填空 —— 12 个国家，按国名排序 */
export function buildCapitalSheet(count = 12): CountryRow[] {
  const rng = mulberry32(hashSeed('worksheet:capitals-v1'));
  return shuffled(COUNTRIES, rng)
    .slice(0, count)
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** 练习册 3：大洲归类 —— 6 个大洲各 2 国，打乱后列出 */
export function buildContinentSheet(perContinent = 2): CountryRow[] {
  const rng = mulberry32(hashSeed('worksheet:continents-v1'));
  const picks: CountryRow[] = [];
  for (const cont of CONTINENTS) {
    const pool = COUNTRIES.filter((c) => c.continent === cont.en && !c.transcontinental);
    picks.push(...shuffled(pool, rng).slice(0, perContinent));
  }
  return shuffled(picks, rng);
}
