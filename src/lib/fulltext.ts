// 全文搜索：构建期语料（search-text.<lang>.json）的按需加载与子串扫描。
//
// 设计见 scripts/gen-content-index.mjs 的「全文搜索语料」注释。要点：
// - 语料与查询走**同一套归一**：小写 + 只留 [汉字/字母/数字] 的连续流。
//   因此「GB/T 42547—2023」与查询「42547」、跨行断开的短语都能自然命中；
// - 表格 / 代码 / URL 已在构建期剔除——这里扫到的都是叙述性正文 + 标题/摘要/标签，
//   速查页的行级数据交给页内 tableSearch，不进全局召回；
// - 语料按语言分文件（构建期已剔除表格、导航型章节并按类型截断正文头部；
//   zh 约 3.0MB 原始 / gzip 约 870KB，en 约 0.9MB / gzip 约 229KB），
//   语料独立为带 hash 的 JSON，Worker 与主线程降级路径共用同一份；
// - 多词查询：整串（去空白）优先按短语计分，逐词再各计一次，
//   英文里「sea」命中「research」这类子串噪声因此排在真正的短语命中之后。

export interface FullTextCorpus {
  docs: string[];
  texts: string[];
}

export interface FullTextHit {
  /** `type:slug`，与 content.ts 的条目键一致 */
  key: string;
  score: number;
}

const cache = new Map<string, Promise<FullTextCorpus>>();

/** 按语言懒加载语料（并发调用复用同一 Promise；模块级缓存，整场会话只拉一次）。 */
import type { Lang } from '@/i18n/config';

export function loadFullText(lang: Lang): Promise<FullTextCorpus> {
  // 繁中站复用简中语料（查询词会先经 toSimp 折回简体再扫描），不单独生成 1MB 语料
  const key = lang === 'en' || lang === 'ja' || lang === 'ko' ? lang : 'zh';
  const hit = cache.get(key);
  if (hit) return hit;
  const url =
    key === 'en'
      ? new URL('../data/search-text.en.json', import.meta.url)
      : key === 'ja'
        ? new URL('../data/search-text.ja.json', import.meta.url)
        : key === 'ko'
          ? new URL('../data/search-text.ko.json', import.meta.url)
          : new URL('../data/search-text.zh.json', import.meta.url);
  const p = fetch(url)
    .then(async (response): Promise<FullTextCorpus> => {
      if (!response.ok) throw new Error(`Search corpus: ${response.status}`);
      const corpus = await response.json();
      if (!Array.isArray(corpus?.docs) || !Array.isArray(corpus?.texts)) throw new Error('Invalid search corpus');
      return corpus;
    })
    .catch(() => {
      // 语料缺失（如旧构建产物）时安静降级为元数据搜索，不阻塞结果页
      cache.delete(key);
      return { docs: [], texts: [] };
    });
  cache.set(key, p);
  return p;
}

/** 与构建端 searchClean 同口径的归一：小写 + 只留汉字/日文假名/谚文/字母/数字。 */
export const normalizeTerm = (s: string): string =>
  s.toLowerCase().replace(/[^一-龥\u3040-\u30ff\uac00-\ud7afa-z0-9]/g, '');

/**
 * 全文扫描：返回按相关度排序的命中（不在语料里的篇目——如表格型速查页被剔除后
 * 只剩标题摘要——仍可能命中，因为构建期把 frontmatter 拼进了语料头部）。
 *
 * 计分（意图：短语精确命中 > 长词 > 多词覆盖；高频噪声词 df 闸门剔除）：
 *   整串短语命中            +6，每次出现另 +0.5（封顶 +3）
 *   逐词（按长度加权）      命中得 len/3（封顶 4），每次出现另 +0.3（封顶 +1.5）
 *   覆盖率修正              逐词得分 × (命中词的最大权重 / 全部词权重之和)
 *
 * 为什么需要覆盖率修正 + df 闸门：语料是无空格的连续流，「sea」会作为子串命中
 * research / season / seafloor——它在全库过半文档里都「出现」，且噪声频次加成叠满后，
 * 纯噪声得分与真正的部分命中几乎相同（2026-12 实测噪声 3.04 vs 真命中 3.17）。
 * 于是先做一遍 df 统计：某词在超过 40% 的文档里出现，直接当噪声剔除不计分
 * （真正广泛的主题词如「海平面」在该语料里 df 也仅 ~10%，不受影响）。
 */
export function scanFullText(corpus: FullTextCorpus, query: string): FullTextHit[] {
  const phrase = normalizeTerm(query);
  if (phrase.length < 2) return [];
  // 多词：按原始空白/标点切段后各自归一；与整串相同的去重
  const terms = Array.from(
    new Set(
      query
        .split(/[\s，。、；：？！,.;:?!/\\|·\-—_()+"'“”‘’<>《》（）()\[\]]+/)
        .map(normalizeTerm)
        .filter((w) => w.length >= 2 && w !== phrase),
    ),
  );
  // 词长即权重（len/3，封顶 4）：子串匹配下短拉丁词噪声大，长词才是硬证据；
  // 汉字词 2~3 字（权重 0.7~1）本就是完整语义，不受影响。
  const weight = (w: string) => Math.min(w.length / 3, 4);

  const { docs, texts } = corpus;

  // df 闸门：先数每个词出现在多少篇文档里（第一遍扫描顺带产出计数，避免两遍全扫）。
  // 超过 DF_CUT 比例的词视为语料噪声（短拉丁词的子串假命中无处不在），权重清零。
  const DF_CUT = 0.4;
  const df = new Map<string, number>();
  const countsPerDoc: Map<string, number>[] = texts.map((text) => {
    const m = new Map<string, number>();
    if (!text) return m;
    for (const term of terms) {
      let tc = 0;
      let p = text.indexOf(term);
      while (p !== -1 && tc < 5) {
        tc++;
        p = text.indexOf(term, p + 1);
      }
      if (tc) {
        m.set(term, tc);
        df.set(term, (df.get(term) || 0) + 1);
      }
    }
    return m;
  });
  const n = texts.length || 1;
  const effWeight = (w: string) => ((df.get(w) || 0) / n > DF_CUT ? 0 : weight(w));
  const totalWeight = terms.reduce((s, w) => s + effWeight(w), 0);

  const hits: FullTextHit[] = [];
  for (let i = 0; i < docs.length; i++) {
    const text = texts[i];
    if (!text) continue;
    let score = 0;

    // 短语：indexOf 循环计数（语料无重叠语义差异，出现次数即次数）
    let count = 0;
    let pos = text.indexOf(phrase);
    while (pos !== -1 && count < 6) {
      count++;
      pos = text.indexOf(phrase, pos + 1);
    }
    if (count) score += 6 + Math.min(count * 0.5, 3);

    // 逐词：覆盖 + 频次，按覆盖率打折
    if (terms.length && totalWeight) {
      let termScore = 0;
      let bestWeight = 0;
      const counts = countsPerDoc[i];
      for (const term of terms) {
        const tc = counts.get(term) || 0;
        if (!tc) continue;
        const w = effWeight(term);
        if (!w) continue;
        termScore += w + Math.min(tc * 0.3, 1.5);
        bestWeight = Math.max(bestWeight, w);
      }
      // 覆盖折扣：命中词里最硬的那个，占全部词权的比例。
      // 用 max 而非 sum——两个弱词都命中不应超过一个硬词命中（弱词往往是硬词的子串噪声）。
      if (bestWeight) score += termScore * (bestWeight / totalWeight);
    }

    if (score > 0) hits.push({ key: docs[i], score });
  }
  return hits.sort((a, b) => b.score - a.score);
}
