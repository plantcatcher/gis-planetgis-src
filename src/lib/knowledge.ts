// 知识层增强：在 content.ts 之上提供"地理学习站"所需要的知识密度能力——
// 阅读时长估算、跨类型全文搜索、按标签的交叉引用（参见）、信息盒数据。
// 全部纯前端、零依赖，预渲染期即可直接计算并打进静态 HTML。

import type { ContentItem, ContentType } from './content';
import { getWorks, getMaps, getGames, getTools, getArticles, getLearns, getResources, BASE_PATH, canonical } from './content';
import { toSimp } from './hant';
import { getVizMap } from './vizmaps';
import { localizeLabel, localizeUnit } from '@/i18n/labels';
import type { Lang } from '@/i18n/config';
import type { LocaleValue } from '@/i18n/LocaleContext';

/**
 * 所有内容（跨地图/游戏/作品/工具/文章/学习/资料下载），供搜索与交叉引用使用。
 * 资料下载（resources）一度被漏掉：它是全站最大的板块（400+ 条），却不在
 * 全局搜索语料里，首页搜索因此对「标准号 / 规划文本 / 数据集」类关键词零命中。
 */
export const getAllItems = (): ContentItem[] => [
  ...getWorks(),
  ...getMaps(),
  ...getGames(),
  ...getTools(),
  ...getArticles(),
  ...getLearns(),
  ...getResources(),
];

/** 中文按 ~350 字/分钟估算阅读时长，最少 1 分钟 */
export const estimateReadingTime = (body: string, wpm = 350): number => {
  const chars = body.replace(/\s/g, '').length;
  return Math.max(1, Math.ceil(chars / wpm));
};

/** 阅读时长：优先用构建期预算好的 readingMin（列表卡片在正文未加载时也能正确显示） */
export const getReadingTime = (item: ContentItem): number =>
  item.readingMin ?? estimateReadingTime(item.body);

/** 正文字数（去空白）：优先用构建期预算好的 words */
export const getWordCount = (item: ContentItem): number =>
  item.words ?? item.body.replace(/\s/g, '').length;

export interface SearchHit {
  item: ContentItem;
  type: ContentType;
  score: number;
}

/**
 * 跨类型全文搜索：匹配标题 > 摘要 > 标签 > 正文，按相关度排序。
 * 用于列表页搜索框与首页全局搜索。
 */
export const searchAll = (query: string, pool?: ContentItem[]): SearchHit[] => {
  const q = toSimp(query.trim().toLowerCase());
  if (!q) return [];
  const list = pool ?? getAllItems();
  const hits: SearchHit[] = [];
  // 繁中池（已转成繁体视图的条目）与简体查询统一折回简体再比对，简繁输入都能命中
  const norm = (s: string) => toSimp(s.toLowerCase());
  for (const item of list) {
    let score = 0;
    if (norm(item.title).includes(q)) score += 10;
    if (item.summary && norm(item.summary).includes(q)) score += 5;
    if ((item.tags || []).some((t) => norm(t).includes(q))) score += 3;
    if (item.category && norm(item.category).includes(q)) score += 2;
    // 正文已改为按篇懒加载，列表页搜索时通常尚未加载，故以构建期预算的 lead（正文摘录）
    // 作为「正文命中」的常驻弱信号；若该篇正文恰好已加载（如从详情页返回），再叠加原 +1 分。
    if (item.lead && norm(item.lead).includes(q)) score += 1;
    if (item.body && norm(item.body).includes(q)) score += 1;
    if (score > 0) hits.push({ item, type: item.type, score });
  }
  return hits.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (b.item.date || '').localeCompare(a.item.date || '');
  });
};

/**
 * 交叉引用（参见）：跨类型找与本文共享标签最多的条目，用于详情页"参见"侧栏。
 * 优先同标签数多的，其次按日期新到旧。
 */
export const getSeeAlso = (item: ContentItem, limit = 5, pool?: ContentItem[]): ContentItem[] => {
  const tags = item.tags || [];
  if (tags.length === 0) return [];
  return (pool ?? getAllItems())
    .filter((i) => i.slug !== item.slug && i.type === item.type)
    .map((i) => {
      // 标签按规范值比较：繁中条目的标签已转繁体，折回简体后与简体池互通
      const tagSet = new Set(tags.map(canonical));
      const shared = (i.tags || []).filter((t) => tagSet.has(canonical(t))).length;
      return { i, shared };
    })
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared || (b.i.date || '').localeCompare(a.i.date || ''))
    .slice(0, limit)
    .map((x) => x.i);
};

/** 同名地图与速查页优先，其次只接受标题中出现的共享标签，避免泛标签凑数。 */
export function crossBoardItems(item: ContentItem, pool: ContentItem[]): ContentItem[] {
  const tags = new Set((item.tags || []).filter((tag) => tag.length >= 2 && item.title.includes(tag)));
  const matches = pool.filter((candidate) => candidate.type !== item.type).map((candidate) => {
    const shared = (candidate.tags || []).filter((tag) => tags.has(tag) && candidate.title.includes(tag));
    const score = candidate.slug === item.slug ? Infinity : shared.reduce((n, tag) => n + tag.length, 0);
    return { candidate, score };
  }).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score);
  const picks = new Map<ContentType, ContentItem>();
  for (const { candidate } of matches) {
    if (!picks.has(candidate.type)) picks.set(candidate.type, candidate);
    if (picks.size === 3) break;
  }
  return [...picks.values()];
}

/** 标题中文 2-gram：只看连续汉字，用于"词面相关"的弱信号（如 长江/水系、中国/高校） */
const titleGrams = (title: string): Set<string> => {
  const out = new Set<string>();
  const runs = title.match(/[\u4e00-\u9fa5]{2,}/g) || [];
  for (const run of runs) {
    for (let k = 0; k + 2 <= run.length; k++) out.add(run.slice(k, k + 2));
  }
  return out;
};

/**
 * 国家 → 地理分区常识表（用于「同区域」相关性，如日本→韩国/蒙古国，德国→西班牙/英国）。
 * 匹配时对标题 + 标签做最长优先匹配；未命中的条目没有该维度（按 0 计）。
 */
const REGION_DICT: Record<string, string> = {
  东亚: '日本 韩国 朝鲜 蒙古国 蒙古',
  东南亚: '越南 泰国 缅甸 老挝 柬埔寨 印尼 菲律宾 马来西亚 新加坡',
  南亚: '印度 巴基斯坦 孟加拉国 尼泊尔 斯里兰卡',
  西亚: '沙特 伊朗 伊拉克 土耳其 以色列 阿联酋 卡塔尔',
  欧洲: '德国 西班牙 英国 法国 意大利 乌克兰 俄罗斯 波兰 荷兰 葡萄牙 希腊 瑞典 挪威',
  非洲: '埃及 南非 尼日利亚 肯尼亚 摩洛哥 埃塞俄比亚 坦桑尼亚',
  北美: '美国 加拿大 墨西哥',
  南美: '巴西 阿根廷 智利 秘鲁 哥伦比亚',
  大洋洲: '澳大利亚 新西兰',
  中国: '中国 我国 中华',
};
/** 次区域 → 大洲：同大洲但不同次区域（如 巴西↔加拿大、日本↔越南）也算半个相关 */
const REGION_GROUP: Record<string, string> = {
  东亚: '亚洲',
  东南亚: '亚洲',
  南亚: '亚洲',
  西亚: '亚洲',
  中国: '亚洲',
  欧洲: '欧洲',
  非洲: '非洲',
  北美: '美洲',
  南美: '美洲',
  大洋洲: '大洋洲',
};
const REGION_ENTRIES = Object.entries(REGION_DICT)
  .flatMap(([region, names]) => names.split(/\s+/).filter(Boolean).map((name) => ({ name, region })))
  .sort((a, b) => b.name.length - a.name.length); // 长名优先，避免「中国/国」类短名误命中

/** 推断条目所属的地理分区（东亚 / 欧洲 / 中国 …），推断不出返回 undefined */
const regionOf = (item: ContentItem): string | undefined => {
  // 先看标题（"美国行政区划地图"），标题定不了再看标签。
  // ⚠️ 不能拼在一起匹配：标签里的「哥伦比亚特区」会先命中「哥伦比亚」把美国误判成南美。
  for (const rawHay of [item.title, (item.tags || []).join(' ')]) {
    const hay = toSimp(rawHay);
    for (const e of REGION_ENTRIES) if (hay.includes(e.name)) return e.region;
  }
  return undefined;
};

/**
 * 同板块内（互动地图 / 地理小游戏 / 实验室 / 工具）的「相关推荐」排序。
 * 相关度 = 主题(topics) ×6 + 地理分区(同区域国家/同为中国) ×4 + 地域范围(scope) ×3
 *          + 标签(tags) ×2（过于通用的标签按语料频率剔除）+ 标题词面重合（≤3 分，同样按频率剔除）。
 * scope 只有 4 个受控值，「世界」一项就覆盖了近七成地图，命中它几乎不构成相关证据——
 * 因此与标签同样按语料频率打折：某个 scope 在本池里占比超过 0.6 时不计分。
 * 分数相同时回退到 order，保证结果稳定可复现（SSG 构建期即定稿）。
 */
export const getRelatedInBoard = (item: ContentItem, pool: ContentItem[], limit = 4): ContentItem[] => {
  const others = pool.filter((i) => i.slug !== item.slug);
  if (others.length === 0) return [];
  const n = others.length;
  const topicsA = new Set(item.topics || []);
  const tagsA = new Set(item.tags || []);
  const gramsA = titleGrams(item.title);
  const regionA = regionOf(item);

  // 语料频率：出现面过广的标签/词（如「地理」「互动地图」「地图」）不构成"相关"证据
  const tagDf = new Map<string, number>();
  for (const i of others) for (const t of new Set(i.tags || [])) tagDf.set(t, (tagDf.get(t) || 0) + 1);
  const gramDf = new Map<string, number>();
  for (const i of others) for (const g of titleGrams(i.title)) gramDf.set(g, (gramDf.get(g) || 0) + 1);
  const scopeDf = new Map<string, number>();
  for (const i of others) if (i.scope) scopeDf.set(i.scope, (scopeDf.get(i.scope) || 0) + 1);

  const scored = others.map((i) => {
    let score = 0;
    for (const t of new Set(i.topics || [])) if (topicsA.has(t)) score += 6;
    if (regionA) {
      const rb = regionOf(i);
      if (rb === regionA) score += 4;
      else if (rb && REGION_GROUP[rb] === REGION_GROUP[regionA]) score += 2;
    }
    if (item.scope && i.scope === item.scope && (scopeDf.get(item.scope) || 0) / n <= 0.6) score += 3;
    for (const t of new Set(i.tags || [])) {
      if (!tagsA.has(t)) continue;
      if ((tagDf.get(t) || 0) / n > 0.6) continue; // 太通用，不算相关
      score += 2;
    }
    let gram = 0;
    for (const g of titleGrams(i.title)) {
      if (!gramsA.has(g)) continue;
      if ((gramDf.get(g) || 0) / n > 0.5) continue;
      gram += 1;
    }
    score += Math.min(gram, 3);
    return { i, score };
  });

  scored.sort((a, b) => b.score - a.score || a.i.order - b.i.order || a.i.slug.localeCompare(b.i.slug));
  return scored.slice(0, limit).map((x) => x.i);
};

export interface InfoboxRow {
  label: string;
  value: string;
  href?: string;
}

/**
 * 取 vizmaps 里长描述字段的首个分句。
 *
 * crs / basemap 是作者手写的自由文本，完整串最长 237 字，塞进侧栏会占掉半屏。
 * 约定俗成第一个分句就是「主」取值（如 `Esri World Imagery 卫星影像（…补充说明…）`），
 * 分句分隔符是中文顿号外的四种：全角/半角括号、分号、逗号。
 */
const firstClause = (s: string | undefined): string =>
  (s || '').split(/[（(；;，]/)[0].trim();

/**
 * 底图还有一层「A / B / C」的多底图写法（如「高德瓦片：卫星影像 style=6 / 矢量路网 style=7」），
 * 只留第一个。但不能无脑按 `/` 切——`Esri「Polar / Antarctic Imagery」卫星影像` 里的斜杠
 * 属于产品名，所以只在「」括号配对时才算分隔符。
 */
const firstBasemap = (s: string | undefined): string => {
  const head = firstClause(s);
  let depth = 0;
  let out = '';
  for (let i = 0; i < head.length; i += 1) {
    const ch = head[i];
    if (ch === '「' || ch === '『') depth += 1;
    else if (ch === '」' || ch === '』') depth -= 1;
    if (depth === 0 && head.startsWith(' / ', i)) return out.trim();
    out += ch;
  }
  return head;
};

/**
 * 地图的「数据规模」：取登记册里该图**首个自有数据文件**的要素数。
 *
 * 为什么不求和：113 张图里 80 张的数据文件单位不统一（`个州 / 联邦区` + `个县`、
 * `个省级单元` + `个国界面`），相加得到的数没有任何含义——usa-regions 相加是 3199，
 * 既不是州数也不是县数。所以只报 data 清单里排第一的那个文件，它才是这张图的
 * 主数据集（排序即作者声明的优先级）。
 *
 * 排除两类文件：`maps/_shared/` 是跨图复用的底图边界，不算这张图的数据；
 * `个互动页面` 是入口页自身，不是数据。
 * 运行时拉数据的地图（earthquake / truesize）没有静态数据文件，返回 null。
 */
const getDataVolume = (slug: string): { n: number; unit: string } | null => {
  const viz = getVizMap(slug);
  if (!viz) return null;
  const primary = viz.data.find(
    (d) => d.features > 0 && !d.file.startsWith('maps/_shared/') && d.unit !== '个互动页面',
  );
  return primary ? { n: primary.features, unit: primary.unit ?? '' } : null;
};

/**
 * 信息盒（infobox）数据：把条目的结构化元信息整理成"标签—值"对，
 * 用于详情页右侧 Wikipedia 式事实面板。
 *
 * 互动地图额外补三行技术信息（坐标系 / 底图 / 数据规模）——它们来自
 * src/data/vizmaps.json，是这类条目区别于文章的核心属性。互动地图的 category
 * 恒为「互动地图」，放在信息盒里毫无信息量，故改用 topics / scope 两行。
 */
export const buildInfobox = (
  item: ContentItem,
  t: LocaleValue['t'],
  lang: Lang,
): InfoboxRow[] => {
  const rows: InfoboxRow[] = [];
  if (item.subject) {
    rows.push({
      label: t('detail.info.subject'),
      value: localizeLabel(item.subject, lang),
      href: `/learn?subject=${encodeURIComponent(item.subject)}`,
    });
  }

  if (item.type === 'map' || item.type === 'game') {
    if (item.topics && item.topics.length) {
      rows.push({
        // 地图叫「主题」、游戏叫「玩法」，与各自列表页的筛选器保持一致
        label: item.type === 'game' ? t('games.topic') : t('maps.topic'),
        value: item.topics.map((v) => localizeLabel(v, lang)).join(lang === 'en' || lang === 'ko' ? ', ' : '、'),
      });
    }
    if (item.scope) {
      rows.push({ label: t('maps.scope'), value: localizeLabel(item.scope, lang) });
    }
  } else if (item.category) {
    rows.push({
      label: t('detail.info.category'),
      value: localizeLabel(item.category, lang),
      // 只有知识库条目才有对应的专题筛选页
      ...(item.type === 'learn' ? { href: `/learn?category=${encodeURIComponent(item.category)}` } : {}),
    });
  }

  if (item.type === 'map') {
    const viz = getVizMap(item.slug);
    if (viz) {
      // vizmaps.json 的坐标系 / 底图说明目前只有中文：非中文站跳过，避免栏里夹中文段落。
      if (lang === 'zh' || lang === 'zh-hant') {
        rows.push({ label: t('detail.info.crs'), value: localizeLabel(firstClause(viz.crs), lang) });
        rows.push({ label: t('detail.info.basemap'), value: localizeLabel(firstBasemap(viz.basemap), lang) });
      }
      const volume = getDataVolume(item.slug);
      if (volume) {
        const unit = localizeUnit(volume.unit, lang) || t('maps.unit.default');
        rows.push({ label: t('detail.info.features'), value: `${volume.n.toLocaleString()} ${unit}` });
      }
    }
  }

  if (item.date) {
    rows.push({ label: t('detail.info.published'), value: item.date });
  }
  // 更新时间只在真与发布日不同时才有意义（113 张图里只有 6 张）
  const updated = item.type === 'map' ? getVizMap(item.slug)?.updated : undefined;
  if (updated && updated !== item.date) {
    rows.push({ label: t('detail.info.updated'), value: updated });
  }

  rows.push({ label: t('detail.info.readTime'), value: t('detail.info.readTimeValue', { n: getReadingTime(item) }) });
  rows.push({ label: t('detail.info.length'), value: t('detail.info.lengthValue', { n: getWordCount(item) }) });
  if (item.tags && item.tags.length) {
    rows.push({
      label: t('detail.info.tags'),
      value: item.tags.join(lang === 'en' || lang === 'ko' ? ', ' : '、'),
    });
  }
  return rows;
};

/** 路由 base 映射 */
export const TYPE_BASE: Record<ContentType, string> = { ...BASE_PATH };
