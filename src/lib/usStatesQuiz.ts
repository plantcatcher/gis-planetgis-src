// 美国 50 州测验（/quiz/us-states）：州名 / 首府 / 缩写 / 所属大区。
//
// 数据取自美国人口普查局的四大区划分与常见州首府；首府中文译名按通行译法整理。
// 出题与 kidsQuiz 一样必须是确定性的（SSR 与客户端首帧一致），使用 mulberry32 + 固定哈希种子。

import type { Difficulty } from './kidsQuiz';
import type { Lang } from '@/i18n/config';
import { hant } from './hant';

export type UsRegion = 'Northeast' | 'Midwest' | 'South' | 'West';

export interface StateRow {
  code: string;
  name: string;
  nameZh: string;
  abbr: string;
  capital: string;
  capitalZh: string;
  region: UsRegion;
}

export const US_REGIONS: { id: UsRegion; en: string; zh: string }[] = [
  { id: 'Northeast', en: 'Northeast', zh: '东北部' },
  { id: 'Midwest', en: 'Midwest', zh: '中西部' },
  { id: 'South', en: 'South', zh: '南部' },
  { id: 'West', en: 'West', zh: '西部' },
];

const REGION_ZH: Record<UsRegion, string> = Object.fromEntries(
  US_REGIONS.map((r) => [r.id, r.zh]),
) as Record<UsRegion, string>;

export const STATES: StateRow[] = [
  { code: 'al', name: 'Alabama', nameZh: '亚拉巴马州', abbr: 'AL', capital: 'Montgomery', capitalZh: '蒙哥马利', region: 'South' },
  { code: 'ak', name: 'Alaska', nameZh: '阿拉斯加州', abbr: 'AK', capital: 'Juneau', capitalZh: '朱诺', region: 'West' },
  { code: 'az', name: 'Arizona', nameZh: '亚利桑那州', abbr: 'AZ', capital: 'Phoenix', capitalZh: '菲尼克斯', region: 'West' },
  { code: 'ar', name: 'Arkansas', nameZh: '阿肯色州', abbr: 'AR', capital: 'Little Rock', capitalZh: '小石城', region: 'South' },
  { code: 'ca', name: 'California', nameZh: '加利福尼亚州', abbr: 'CA', capital: 'Sacramento', capitalZh: '萨克拉门托', region: 'West' },
  { code: 'co', name: 'Colorado', nameZh: '科罗拉多州', abbr: 'CO', capital: 'Denver', capitalZh: '丹佛', region: 'West' },
  { code: 'ct', name: 'Connecticut', nameZh: '康涅狄格州', abbr: 'CT', capital: 'Hartford', capitalZh: '哈特福德', region: 'Northeast' },
  { code: 'de', name: 'Delaware', nameZh: '特拉华州', abbr: 'DE', capital: 'Dover', capitalZh: '多佛', region: 'South' },
  { code: 'fl', name: 'Florida', nameZh: '佛罗里达州', abbr: 'FL', capital: 'Tallahassee', capitalZh: '塔拉哈西', region: 'South' },
  { code: 'ga', name: 'Georgia', nameZh: '佐治亚州', abbr: 'GA', capital: 'Atlanta', capitalZh: '亚特兰大', region: 'South' },
  { code: 'hi', name: 'Hawaii', nameZh: '夏威夷州', abbr: 'HI', capital: 'Honolulu', capitalZh: '火奴鲁鲁（檀香山）', region: 'West' },
  { code: 'id', name: 'Idaho', nameZh: '爱达荷州', abbr: 'ID', capital: 'Boise', capitalZh: '博伊西', region: 'West' },
  { code: 'il', name: 'Illinois', nameZh: '伊利诺伊州', abbr: 'IL', capital: 'Springfield', capitalZh: '斯普林菲尔德', region: 'Midwest' },
  { code: 'in', name: 'Indiana', nameZh: '印第安纳州', abbr: 'IN', capital: 'Indianapolis', capitalZh: '印第安纳波利斯', region: 'Midwest' },
  { code: 'ia', name: 'Iowa', nameZh: '艾奥瓦州', abbr: 'IA', capital: 'Des Moines', capitalZh: '得梅因', region: 'Midwest' },
  { code: 'ks', name: 'Kansas', nameZh: '堪萨斯州', abbr: 'KS', capital: 'Topeka', capitalZh: '托皮卡', region: 'Midwest' },
  { code: 'ky', name: 'Kentucky', nameZh: '肯塔基州', abbr: 'KY', capital: 'Frankfort', capitalZh: '法兰克福', region: 'South' },
  { code: 'la', name: 'Louisiana', nameZh: '路易斯安那州', abbr: 'LA', capital: 'Baton Rouge', capitalZh: '巴吞鲁日', region: 'South' },
  { code: 'me', name: 'Maine', nameZh: '缅因州', abbr: 'ME', capital: 'Augusta', capitalZh: '奥古斯塔', region: 'Northeast' },
  { code: 'md', name: 'Maryland', nameZh: '马里兰州', abbr: 'MD', capital: 'Annapolis', capitalZh: '安纳波利斯', region: 'South' },
  { code: 'ma', name: 'Massachusetts', nameZh: '马萨诸塞州', abbr: 'MA', capital: 'Boston', capitalZh: '波士顿', region: 'Northeast' },
  { code: 'mi', name: 'Michigan', nameZh: '密歇根州', abbr: 'MI', capital: 'Lansing', capitalZh: '兰辛', region: 'Midwest' },
  { code: 'mn', name: 'Minnesota', nameZh: '明尼苏达州', abbr: 'MN', capital: 'Saint Paul', capitalZh: '圣保罗', region: 'Midwest' },
  { code: 'ms', name: 'Mississippi', nameZh: '密西西比州', abbr: 'MS', capital: 'Jackson', capitalZh: '杰克逊', region: 'South' },
  { code: 'mo', name: 'Missouri', nameZh: '密苏里州', abbr: 'MO', capital: 'Jefferson City', capitalZh: '杰斐逊城', region: 'Midwest' },
  { code: 'mt', name: 'Montana', nameZh: '蒙大拿州', abbr: 'MT', capital: 'Helena', capitalZh: '海伦娜', region: 'West' },
  { code: 'ne', name: 'Nebraska', nameZh: '内布拉斯加州', abbr: 'NE', capital: 'Lincoln', capitalZh: '林肯', region: 'Midwest' },
  { code: 'nv', name: 'Nevada', nameZh: '内华达州', abbr: 'NV', capital: 'Carson City', capitalZh: '卡森城', region: 'West' },
  { code: 'nh', name: 'New Hampshire', nameZh: '新罕布什尔州', abbr: 'NH', capital: 'Concord', capitalZh: '康科德', region: 'Northeast' },
  { code: 'nj', name: 'New Jersey', nameZh: '新泽西州', abbr: 'NJ', capital: 'Trenton', capitalZh: '特伦顿', region: 'Northeast' },
  { code: 'nm', name: 'New Mexico', nameZh: '新墨西哥州', abbr: 'NM', capital: 'Santa Fe', capitalZh: '圣菲', region: 'West' },
  { code: 'ny', name: 'New York', nameZh: '纽约州', abbr: 'NY', capital: 'Albany', capitalZh: '奥尔巴尼', region: 'Northeast' },
  { code: 'nc', name: 'North Carolina', nameZh: '北卡罗来纳州', abbr: 'NC', capital: 'Raleigh', capitalZh: '罗利', region: 'South' },
  { code: 'nd', name: 'North Dakota', nameZh: '北达科他州', abbr: 'ND', capital: 'Bismarck', capitalZh: '俾斯麦', region: 'Midwest' },
  { code: 'oh', name: 'Ohio', nameZh: '俄亥俄州', abbr: 'OH', capital: 'Columbus', capitalZh: '哥伦布', region: 'Midwest' },
  { code: 'ok', name: 'Oklahoma', nameZh: '俄克拉何马州', abbr: 'OK', capital: 'Oklahoma City', capitalZh: '俄克拉何马城', region: 'South' },
  { code: 'or', name: 'Oregon', nameZh: '俄勒冈州', abbr: 'OR', capital: 'Salem', capitalZh: '塞勒姆', region: 'West' },
  { code: 'pa', name: 'Pennsylvania', nameZh: '宾夕法尼亚州', abbr: 'PA', capital: 'Harrisburg', capitalZh: '哈里斯堡', region: 'Northeast' },
  { code: 'ri', name: 'Rhode Island', nameZh: '罗得岛州', abbr: 'RI', capital: 'Providence', capitalZh: '普罗维登斯', region: 'Northeast' },
  { code: 'sc', name: 'South Carolina', nameZh: '南卡罗来纳州', abbr: 'SC', capital: 'Columbia', capitalZh: '哥伦比亚', region: 'South' },
  { code: 'sd', name: 'South Dakota', nameZh: '南达科他州', abbr: 'SD', capital: 'Pierre', capitalZh: '皮尔', region: 'Midwest' },
  { code: 'tn', name: 'Tennessee', nameZh: '田纳西州', abbr: 'TN', capital: 'Nashville', capitalZh: '纳什维尔', region: 'South' },
  { code: 'tx', name: 'Texas', nameZh: '得克萨斯州', abbr: 'TX', capital: 'Austin', capitalZh: '奥斯汀', region: 'South' },
  { code: 'ut', name: 'Utah', nameZh: '犹他州', abbr: 'UT', capital: 'Salt Lake City', capitalZh: '盐湖城', region: 'West' },
  { code: 'vt', name: 'Vermont', nameZh: '佛蒙特州', abbr: 'VT', capital: 'Montpelier', capitalZh: '蒙彼利埃', region: 'Northeast' },
  { code: 'va', name: 'Virginia', nameZh: '弗吉尼亚州', abbr: 'VA', capital: 'Richmond', capitalZh: '里士满', region: 'South' },
  { code: 'wa', name: 'Washington', nameZh: '华盛顿州', abbr: 'WA', capital: 'Olympia', capitalZh: '奥林匹亚', region: 'West' },
  { code: 'wv', name: 'West Virginia', nameZh: '西弗吉尼亚州', abbr: 'WV', capital: 'Charleston', capitalZh: '查尔斯顿', region: 'South' },
  { code: 'wi', name: 'Wisconsin', nameZh: '威斯康星州', abbr: 'WI', capital: 'Madison', capitalZh: '麦迪逊', region: 'Midwest' },
  { code: 'wy', name: 'Wyoming', nameZh: '怀俄明州', abbr: 'WY', capital: 'Cheyenne', capitalZh: '夏延', region: 'West' },
];

const BY_CODE: Record<string, StateRow> = Object.fromEntries(STATES.map((s) => [s.code, s]));

export const stateByCode = (code: string): StateRow | undefined => BY_CODE[code];
const enLike = (lang: Lang) => lang === 'en' || lang === 'ja' || lang === 'ko';
export const stateName = (s: StateRow, lang: Lang): string =>
  enLike(lang) ? s.name : lang === 'zh-hant' ? hant(s.nameZh) : s.nameZh;
export const stateCapital = (s: StateRow, lang: Lang): string =>
  enLike(lang) ? s.capital : lang === 'zh-hant' ? hant(s.capitalZh) : s.capitalZh;
export const regionLabel = (region: UsRegion, lang: Lang): string =>
  enLike(lang) ? region : lang === 'zh-hant' ? hant(REGION_ZH[region]) : REGION_ZH[region];

export const STATES_QUIZ_SIZE = 10;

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

export type StateQuestionKind = 'capital' | 'state';

export interface StateQuestion {
  /** 题目唯一键（kind:stateCode） */
  id: string;
  kind: StateQuestionKind;
  state: StateRow;
  /** 选项 id 为州代码 */
  optionIds: string[];
  correctId: string;
}

/**
 * 生成一轮 10 道题：5 道「给州名、选首府」+ 5 道「给首府、选州名」，按 seed 洗牌。
 * 同一 (difficulty, seed) 永远得到同一套题与同一选项顺序（SSR / 客户端首帧一致）。
 */
export function buildStateRound(difficulty: Difficulty, seed: number): StateQuestion[] {
  const rng = mulberry32((seed ^ hashSeed('us-states-v1')) >>> 0);
  const picked = shuffled(STATES, rng).slice(0, STATES_QUIZ_SIZE);
  const kinds = shuffled<StateQuestionKind>(
    [...Array(STATES_QUIZ_SIZE / 2).fill('capital'), ...Array(STATES_QUIZ_SIZE / 2).fill('state')],
    rng,
  );
  const optionCount = difficulty === 'easy' ? 4 : 6;

  return picked.map((state, i) => {
    const kind = kinds[i];
    const sameRegion = STATES.filter((s) => s.code !== state.code && s.region === state.region);
    const otherRegion = STATES.filter((s) => s.code !== state.code && s.region !== state.region);
    const distractors = [...shuffled(sameRegion, rng), ...shuffled(otherRegion, rng)].slice(0, optionCount - 1);
    return {
      id: `${kind}:${state.code}`,
      kind,
      state,
      optionIds: shuffled([state.code, ...distractors.map((d) => d.code)], rng),
      correctId: state.code,
    };
  });
}

export function promptText(q: StateQuestion, lang: Lang): string {
  const name = stateName(q.state, lang);
  const capital = stateCapital(q.state, lang);
  const z = (s: string) => (lang === 'zh-hant' ? hant(s) : s);
  if (q.kind === 'capital') {
    if (lang === 'ja') return `${name}の州都は？`;
    if (lang === 'ko') return `${name}의 주도는 어디인가요?`;
    return lang === 'en' ? `What is the capital of ${name}?` : `${name}${z('的首府是哪里？')}`;
  }
  if (lang === 'ja') return `州都が${capital}なのはどの州？`;
  if (lang === 'ko') return `주도가 ${capital}인 주는 어디인가요?`;
  return lang === 'en' ? `Which state has its capital at ${capital}?` : `${z('首府位于')}${capital}${z('的是哪个州？')}`;
}

export function optionLabel(q: StateQuestion, optionId: string, lang: Lang): string {
  const s = stateByCode(optionId);
  if (!s) return optionId;
  return q.kind === 'capital' ? stateCapital(s, lang) : stateName(s, lang);
}

export function answerText(q: StateQuestion, lang: Lang): string {
  const name = stateName(q.state, lang);
  const capital = stateCapital(q.state, lang);
  const z = (s: string) => (lang === 'zh-hant' ? hant(s) : s);
  if (q.kind === 'capital') {
    if (lang === 'ja') return `${name}の州都は${capital}（${q.state.abbr}）。`;
    if (lang === 'ko') return `${name}의 주도는 ${capital}(${q.state.abbr})입니다.`;
    return lang === 'en'
      ? `The capital of ${name} is ${capital} (${q.state.abbr}).`
      : `${name}${z('的首府是')}${capital}${z('（')}${q.state.abbr}${z('）。')}`;
  }
  if (lang === 'ja') return `${capital}は${name}の州都（${q.state.abbr}）。`;
  if (lang === 'ko') return `${capital}은(는) ${name}의 주도(${q.state.abbr})입니다.`;
  return lang === 'en'
    ? `${capital} is the capital of ${name} (${q.state.abbr}).`
    : `${capital}${z('是')}${name}${z('的首府（')}${q.state.abbr}${z('）。')}`;
}

export function acceptedAnswerText(q: StateQuestion, lang: Lang): string {
  return q.kind === 'capital' ? stateCapital(q.state, lang) : stateName(q.state, lang);
}
