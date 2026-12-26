// =============================================================================
// Learning Service —— 学习数据层的「业务语义」实现（中间层）
// -----------------------------------------------------------------------------
// 这是 UI 唯一允许直接调用的学习数据入口。它把底层 Learning Store 的
// 原始读写，转换成「开始学习 / 更新进度 / 收藏 / 取仪表盘」等语义操作。
//
// 页面组件绝不直接碰 localStorage，一律通过这里。未来接 Supabase 时，
// 只需把 Learning Store 的持久化后端换成 Supabase，本层与所有 UI 都不用改。
// =============================================================================

import {
  type LearningData,
  type ReadingProgress,
  type RecentItem,
  type FavoriteItem,
  type GameRecord,
  type Achievement,
  type DownloadRecord,
  type MapViewRecord,
  type SearchRecord,
  MAX_RECENT,
  MAX_DOWNLOAD_RECORDS,
  MAX_MAP_RECORDS,
  MAX_SEARCH_RECORDS,
  getSnapshot,
  update,
  clearAll,
  replaceAll,
} from '@/lib/learningStore';
import { getItem, getLearns, BASE_PATH, type ContentType, type ContentItem } from '@/lib/content';
import { trackEvent } from '@/lib/analytics';
import { hant as import_hant } from '@/lib/hant';

/** 阅读进度达到该比例即标记为「已完成」 */
export const COMPLETE_THRESHOLD = 0.9;

const VALID_TYPES: ContentType[] = ['work', 'map', 'game', 'tool', 'article', 'learn', 'resource'];

// -----------------------------------------------------------------------------
// 内容键（contentId）：站点内每篇内容的全局唯一标识
//   形如 `learn:earth-is-round`、`article:what-is-gis`
// 仅用键即可通过内容层解析出标题/封面/链接，因此收藏/进度只存键，不存正文。
// -----------------------------------------------------------------------------

export function buildContentKey(type: ContentType, slug: string): string {
  return `${type}:${slug}`;
}

/**
 * 老版本遗留键的归一：地图/游戏此前都挂在 type=work 下，且部分 slug 带连字符。
 * 迁移后 `work:<slug>` 查不到内容，这里按「找得到就纠正」的原则转成新键，
 * 让用户浏览器里的历史学习足迹不留孤儿。
 *   work:cn-rivers        -> map:cn-rivers（63 张地图）
 *   work:geo-quiz         -> game:geoquiz（游戏 slug 顺带对齐了站内路由）
 */
const LEGACY_SLUG_MAP: Record<string, ContentType> = {
  'geo-quiz': 'game',
  'china-puzzle': 'game',
  'geo-personality': 'game',
};
const LEGACY_SLUG_RENAME: Record<string, string> = {
  'geo-quiz': 'geoquiz',
  'china-puzzle': 'chinapuzzle',
  'geo-personality': 'geotype',
};

/** 把 `work:<旧 slug>` 纠正成迁移后的 type:slug，其余原样返回 */
function normalizeLegacy(
  parsed: { type: ContentType; slug: string },
): { type: ContentType; slug: string } {
  const slug = LEGACY_SLUG_RENAME[parsed.slug] ?? parsed.slug;
  const type = LEGACY_SLUG_MAP[parsed.slug] ?? parsed.type;
  const candidate = { type, slug };
  if (getItem(type, slug)) return candidate;
  // slugs 相同但换了类别（63 张地图：work -> map）
  if (type === 'work') {
    for (const fallback of ['map', 'game'] as const) {
      if (getItem(fallback, slug)) return { type: fallback, slug };
    }
  }
  return candidate;
}

export function parseContentKey(
  key: string,
): { type: ContentType; slug: string } | null {
  const idx = key.indexOf(':');
  if (idx <= 0) return null;
  const type = key.slice(0, idx) as ContentType;
  const slug = key.slice(idx + 1);
  if (!VALID_TYPES.includes(type) || !slug) return null;
  return normalizeLegacy({ type, slug });
}

/** 通过内容键解析出内容元数据（标题/封面/类型/路径），找不到返回 undefined */
export function resolveItem(key: string): ContentItem | undefined {
  const parsed = parseContentKey(key);
  if (!parsed) return undefined;
  return getItem(parsed.type, parsed.slug);
}

/** 内容详情页的跳转路径，如 /learn/earth-is-round。前缀统一取自 BASE_PATH */
export function keyToPath(key: string): string | null {
  const parsed = parseContentKey(key);
  if (!parsed) return null;
  return `/${BASE_PATH[parsed.type]}/${parsed.slug}`;
}

// -----------------------------------------------------------------------------
// 工具函数
// -----------------------------------------------------------------------------

export function todayStr(d = new Date()): string {
  // 用本地日期（非 UTC），否则中国用户（UTC+8）在本地午夜附近会因 UTC 日界
  // 偏移导致「连续学习天数」少算/多算一天。
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addActiveDate(activeDates: string[], date = todayStr()): string[] {
  return activeDates.includes(date) ? activeDates : [...activeDates, date];
}

/** 计算「连续学习天数」：从最近一个活跃日向前数连续的天数 */
export function computeStreak(activeDates: string[]): number {
  if (activeDates.length === 0) return 0;
  const set = new Set(activeDates);
  // 以「今天」或「昨天」为起点（若今天还没学，昨天学了也算连续中）。
  const now = new Date();
  let cursor = new Date(now);
  if (!set.has(todayStr(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(todayStr(cursor))) return 0;
  }
  let streak = 0;
  while (set.has(todayStr(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// -----------------------------------------------------------------------------
// 写操作：开始学习 / 更新进度 / 收藏
// -----------------------------------------------------------------------------

// ── 激活事件（增长黑客：Activation 环节） ───────────────────────────────────
// 用户第一次完成核心动作（读 / 收藏 / 下载 / 玩游戏）时记一次 activate，
// 配合 GA4 匿名用户级留存，可算「激活用户留存」与激活率。
function isFirstAction(): boolean {
  const d = getSnapshot();
  return (
    Object.keys(d.learning.readingProgress).length === 0 &&
    d.learning.favorites.length === 0 &&
    d.games.records.length === 0 &&
    d.downloads.records.length === 0 &&
    !d.classroom.startedOn
  );
}

function fireActivateIfFirst(actionType: string): void {
  if (isFirstAction()) {
    trackEvent('activate', { action_type: actionType });
  }
}

/** 只在实际操作后记活跃。课堂演示、自由探索不改学生的选项。 */
export function saveLesson(
  slug: string,
  step: { guess: number; value: number; pass: number } | { correct: boolean; review: boolean },
) {
  fireActivateIfFirst('classroom');
  const day = todayStr();
  update(data => {
    const c = data.classroom;
    const classroom = { ...c, startedOn: c.startedOn || day };
    if ('guess' in step) {
      classroom.pending = { slug, ...step };
      if (slug === 'tide' && (step.value === 2 || step.value === 3)) {
        classroom.pass = step.value === 2 ? 4 : 3;
      }
    } else {
      if (c.pending?.slug === slug) classroom.pending = undefined;
      classroom.results = {
        ...c.results,
        [slug]: { ...step, day, attempts: (c.results[slug]?.attempts || 0) + 1 },
      };
    }
    return {
      ...data, classroom,
      profile: { ...data.profile, lastActiveAt: new Date().toISOString(), activeDates: addActiveDate(data.profile.activeDates, day) },
    };
  });
}

// -----------------------------------------------------------------------------
// 互动地图浏览记录：用户打开某张互动地图时调用，记录「探索了哪些地图」。
// 同 slug 仅保留一条，更新最近打开时间；便于「我的学习」展示地图探索足迹。
// 地图以 iframe 嵌入，但壳页 MapEmbed 与主站同源，可直读本地学习数据。
// -----------------------------------------------------------------------------

export function recordMapView(rec: { slug: string; title: string }): void {
  fireActivateIfFirst('map');
  const now = new Date().toISOString();
  update((data) => {
    const recs = data.maps.records;
    const idx = recs.findIndex((r) => r.slug === rec.slug);
    let nextRecs: MapViewRecord[];
    if (idx >= 0) {
      nextRecs = [...recs];
      nextRecs[idx] = { ...nextRecs[idx], ...rec, viewedAt: now };
    } else {
      nextRecs = [{ ...rec, viewedAt: now }, ...recs].slice(0, MAX_MAP_RECORDS);
    }
    return {
      ...data,
      profile: {
        ...data.profile,
        lastActiveAt: now,
        activeDates: addActiveDate(data.profile.activeDates),
      },
      maps: { records: nextRecs },
    };
  });
}

// -----------------------------------------------------------------------------
// 搜索历史：用户搜索关键词（防抖后）落库，记录「搜过什么、搜了几次」。
// 同一 context + 同一词（忽略大小写）只保留一条，更新最近时间与累计次数，
// 避免边输边过滤产生「长→长江」这类中间态把历史冲垮。
// -----------------------------------------------------------------------------

/** 搜索框上下文 → 中文标签 / 跳转路径（供活动流与搜索足迹复用） */
const SEARCH_CONTEXT: Record<string, { label: string; base: string }> = {
  learn: { label: '知识库', base: '/learn' },
  resources: { label: '资料', base: '/downloads' },
  home: { label: '首页', base: '/search' },
  search: { label: '全站搜索', base: '/search' },
};

/** 搜索历史条目可点回对应的搜索结果页，如 /search?q=长江 */
export function searchPath(term: string, context: string): string {
  const base = SEARCH_CONTEXT[context]?.base || '/search';
  return `${base}?q=${encodeURIComponent(term)}`;
}

export function recordSearch(term: string, context: string): void {
  const t = (term || '').trim();
  if (!t) return;
  const now = new Date().toISOString();
  update((data) => {
    const recs = data.searches.records;
    const key = t.toLowerCase();
    const idx = recs.findIndex(
      (r) => r.term.toLowerCase() === key && r.context === context,
    );
    let nextRecs: SearchRecord[];
    if (idx >= 0) {
      nextRecs = [...recs];
      nextRecs[idx] = {
        ...nextRecs[idx],
        term: t,
        searchedAt: now,
        count: (nextRecs[idx].count || 1) + 1,
      };
    } else {
      nextRecs = [{ term: t, context, searchedAt: now, count: 1 }, ...recs].slice(
        0,
        MAX_SEARCH_RECORDS,
      );
    }
    return {
      ...data,
      profile: {
        ...data.profile,
        lastActiveAt: now,
        activeDates: addActiveDate(data.profile.activeDates),
      },
      searches: { records: nextRecs },
    };
  });
}

export function getSearches(): SearchRecord[] {
  return [...getSnapshot().searches.records].sort(
    (a, b) => new Date(b.searchedAt).getTime() - new Date(a.searchedAt).getTime(),
  );
}

export function recordStart(key: string): void {
  fireActivateIfFirst('read');
  const now = new Date().toISOString();
  update((data) => ({
    ...data,
    profile: {
      ...data.profile,
      lastActiveAt: now,
      activeDates: addActiveDate(data.profile.activeDates),
    },
    learning: {
      ...data.learning,
      readingProgress: {
        ...data.learning.readingProgress,
        [key]:
          data.learning.readingProgress[key] ??
          ({
            progress: 0,
            lastPosition: 0,
            startedAt: now,
            updatedAt: now,
            completed: false,
            completedAt: null,
            readSeconds: 0,
          } as ReadingProgress),
      },
      recentlyViewed: touchRecent(data.learning.recentlyViewed, key, now),
    },
  }));
}

/** 更新阅读进度（由详情页滚动监听节流调用） */
export function setProgress(
  key: string,
  opts: { progress: number; lastPosition: number; deltaSeconds?: number },
): void {
  const now = new Date().toISOString();
  const progress = Math.max(0, Math.min(1, opts.progress));
  update((data) => {
    const prev = data.learning.readingProgress[key];
    const wasCompleted = prev?.completed ?? false;
    const isCompleted = progress >= COMPLETE_THRESHOLD;
    const nextProgress: ReadingProgress = {
      progress,
      lastPosition: opts.lastPosition,
      startedAt: prev?.startedAt ?? now,
      updatedAt: now,
      completed: isCompleted || wasCompleted,
      completedAt:
        isCompleted || wasCompleted
          ? prev?.completedAt ?? now
          : null,
      readSeconds: (prev?.readSeconds ?? 0) + (opts.deltaSeconds ?? 0),
    };
    const readingProgress = { ...data.learning.readingProgress, [key]: nextProgress };
    return {
      ...data,
      profile: {
        ...data.profile,
        lastActiveAt: now,
        activeDates: addActiveDate(data.profile.activeDates),
      },
      learning: {
        ...data.learning,
        readingProgress,
        // 与 readingProgress.completed 保持同步
        completedArticles: Object.keys(readingProgress).filter(
          (k) => readingProgress[k].completed,
        ),
        recentlyViewed: touchRecent(data.learning.recentlyViewed, key, now),
      },
    };
  });
}

/** 切换收藏状态，返回切换后的「是否已收藏」 */
export function toggleFavorite(key: string): boolean {
  fireActivateIfFirst('favorite');
  const now = new Date().toISOString();
  let isFav = false;
  update((data) => {
    const exists = data.learning.favorites.some((f) => f.contentId === key);
    isFav = !exists;
    const favorites: FavoriteItem[] = exists
      ? data.learning.favorites.filter((f) => f.contentId !== key)
      : [...data.learning.favorites, { contentId: key, createdAt: now }];
    // 收藏/取消也视为一次活跃（更新连续学习统计）
    return {
      ...data,
      profile: {
        ...data.profile,
        lastActiveAt: now,
        activeDates: addActiveDate(data.profile.activeDates),
      },
      learning: { ...data.learning, favorites },
    };
  });
  return isFav;
}

// -----------------------------------------------------------------------------
// 读操作（供 UI / 仪表盘使用）
// -----------------------------------------------------------------------------

export function getProgress(key: string): ReadingProgress | null {
  return getSnapshot().learning.readingProgress[key] ?? null;
}

export function isFavorite(key: string): boolean {
  return getSnapshot().learning.favorites.some((f) => f.contentId === key);
}

export function getFavorites(): FavoriteItem[] {
  return getSnapshot().learning.favorites;
}

export function getRecent(): RecentItem[] {
  return getSnapshot().learning.recentlyViewed;
}

// -----------------------------------------------------------------------------
// 资料下载记录：用户点击下载资料时调用，记录「下载了什么」
// 同 slug 仅保留一条，更新最近下载时间；便于「我的学习」展示下载足迹。
// -----------------------------------------------------------------------------

export function recordDownload(rec: {
  slug: string;
  title: string;
  format?: string;
  size?: string;
  category?: string;
}): void {
  fireActivateIfFirst('download');
  const now = new Date().toISOString();
  update((data) => {
    const recs = data.downloads.records;
    const idx = recs.findIndex((r) => r.slug === rec.slug);
    let nextRecs: DownloadRecord[];
    if (idx >= 0) {
      nextRecs = [...recs];
      nextRecs[idx] = { ...nextRecs[idx], ...rec, downloadedAt: now };
    } else {
      nextRecs = [{ ...rec, downloadedAt: now }, ...recs].slice(0, MAX_DOWNLOAD_RECORDS);
    }
    return { ...data, downloads: { records: nextRecs } };
  });
}

function touchRecent(list: RecentItem[], key: string, now: string): RecentItem[] {
  const filtered = list.filter((r) => r.contentId !== key);
  return [{ contentId: key, viewedAt: now }, ...filtered].slice(0, MAX_RECENT);
}

// -----------------------------------------------------------------------------
// 仪表盘聚合（/my 学习中心页使用）
// -----------------------------------------------------------------------------

export interface DashboardEntry {
  key: string;
  item: ContentItem;
  progress: ReadingProgress | null;
}

export interface Dashboard {
  summary: {
    learnedCount: number;
    favoriteCount: number;
    streak: number;
    /** 最近一局有分游戏的得分；没有任何游戏成绩时为 null */
    lastGameScore: number | null;
    totalReadSeconds: number;
    downloadCount: number;
    /** 累计搜索次数（各关键词 count 之和，重复搜同一个词会累加） */
    searchCount: number;
  };
  recent: DashboardEntry[];
  favorites: DashboardEntry[];
  completed: DashboardEntry[];
  games: GameRecord[];
  downloads: DownloadRecord[];
  maps: MapViewRecord[];
  searches: SearchRecord[];
}

/** 统一活动流条目（读 / 玩 / 下 / 地图 / 搜），用于「最近动态」合并足迹 */
export type ActivityKind = 'read' | 'game' | 'download' | 'map' | 'search';

/**
 * 只给结构化字段，不拼文案：副标题由 UI 按当前语言组装（中英站共用一份数据）。
 */
export interface ActivityFeedEntry {
  id: string;
  kind: ActivityKind;
  title: string;
  path: string | null;
  at: string;
  /** read：阅读进度 0~100 / 是否读完 */
  pct?: number;
  completed?: boolean;
  /** game：游戏标识、得分、总分、无分时的结果描述（如人格类型） */
  gameId?: string;
  score?: number | null;
  total?: number | null;
  note?: string;
  /** download：格式 / 分类 */
  format?: string;
  category?: string;
  /** search：累计次数 / 搜索框上下文 */
  count?: number;
  context?: string;
}

function toEntries(keys: string[]): DashboardEntry[] {
  const out: DashboardEntry[] = [];
  for (const key of keys) {
    const item = resolveItem(key);
    if (!item) continue; // 内容可能被删除，跳过无效键
    out.push({ key, item, progress: getProgress(key) });
  }
  return out;
}

/** 聚合所有本地学习数据，供学习中心页一次性渲染 */
export function getDashboard(): Dashboard {
  const data = getSnapshot();
  const { readingProgress, recentlyViewed, favorites } = data.learning;

  const recent = toEntries(recentlyViewed.map((r) => r.contentId));
  const favEntries = toEntries(favorites.map((f) => f.contentId));
  const completedKeys = Object.keys(readingProgress).filter(
    (k) => readingProgress[k].completed,
  );
  const completed = toEntries(completedKeys);

  // 最近一局「有分」游戏的成绩（人格类游戏 score 为 null，不计）
  const lastGame =
    [...data.games.records]
      .reverse()
      .find((g) => g.score != null)?.score ?? null;

  const totalReadSeconds = Object.values(readingProgress).reduce(
    (sum, p) => sum + (p.readSeconds ?? 0),
    0,
  );

  return {
    summary: {
      learnedCount: Object.keys(readingProgress).length,
      favoriteCount: favorites.length,
      streak: computeStreak(data.profile.activeDates),
      lastGameScore: lastGame,
      totalReadSeconds,
      downloadCount: data.downloads.records.length,
      searchCount: data.searches.records.reduce((s, r) => s + (r.count || 1), 0),
    },
    recent,
    favorites: favEntries,
    completed,
    games: [...data.games.records].sort(
      (a, b) => new Date(b.takenAt).getTime() - new Date(a.takenAt).getTime(),
    ),
    downloads: [...data.downloads.records].sort(
      (a, b) => new Date(b.downloadedAt).getTime() - new Date(a.downloadedAt).getTime(),
    ),
    maps: [...data.maps.records].sort(
      (a, b) => new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime(),
    ),
    searches: [...data.searches.records].sort(
      (a, b) => new Date(b.searchedAt).getTime() - new Date(a.searchedAt).getTime(),
    ),
  };
}

// -----------------------------------------------------------------------------
// 统一活动流（/my「最近动态」用）：把分散的阅读/游戏/下载/地图/搜索记录，
// 按时间倒序合并成一条足迹，解决「玩游戏不进最近学习」的残缺问题。
// -----------------------------------------------------------------------------

/** 聚合活动足迹（按时间倒序；limit 省略时返回全部，由 UI 决定展示多少） */
export function getActivityFeed(limit?: number): ActivityFeedEntry[] {
  const data = getSnapshot();
  const items: ActivityFeedEntry[] = [];

  for (const r of data.learning.recentlyViewed) {
    const item = resolveItem(r.contentId);
    if (!item) continue;
    const p = getProgress(r.contentId);
    items.push({
      id: `read:${r.contentId}`,
      kind: 'read',
      title: item.title,
      path: keyToPath(r.contentId),
      at: r.viewedAt,
      pct: p ? Math.round((p.progress ?? 0) * 100) : 0,
      completed: p?.completed ?? false,
    });
  }

  for (const g of data.games.records) {
    items.push({
      id: `game:${g.id}`,
      kind: 'game',
      title: g.title || GAME_NAMES_FALLBACK[g.gameId] || '地理小游戏',
      path: GAME_PATHS_FALLBACK[g.gameId] || '/games',
      at: g.takenAt,
      gameId: g.gameId,
      score: g.score,
      total: g.total ?? null,
      note: g.subtitle || undefined,
    });
  }

  for (const d of data.downloads.records) {
    items.push({
      id: `dl:${d.slug}`,
      kind: 'download',
      title: d.title,
      path: `/downloads/${d.slug}`,
      at: d.downloadedAt,
      format: d.format,
      category: d.category,
    });
  }

  for (const s of data.searches.records) {
    items.push({
      id: `search:${s.context}:${s.term}`,
      kind: 'search',
      title: s.term,
      path: searchPath(s.term, s.context),
      at: s.searchedAt,
      count: s.count || 1,
      context: s.context,
    });
  }

  for (const m of data.maps.records) {
    items.push({
      id: `map:${m.slug}`,
      kind: 'map',
      title: m.title,
      path: `/maps/${m.slug}`,
      at: m.viewedAt,
    });
  }

  items.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
  return limit == null ? items : items.slice(0, limit);
}

/**
 * 从足迹里删掉一条（id 与 getActivityFeed 产出的一致）。
 * 阅读只移出「最近浏览」，不动阅读进度/完成状态，避免统计跟着变。
 */
export function removeActivity(id: string): void {
  const i = id.indexOf(':');
  const kind = id.slice(0, i);
  const rest = id.slice(i + 1);
  update((data) => {
    switch (kind) {
      case 'read':
        return {
          ...data,
          learning: {
            ...data.learning,
            recentlyViewed: data.learning.recentlyViewed.filter((r) => r.contentId !== rest),
          },
        };
      case 'game':
        return { ...data, games: { records: data.games.records.filter((g) => g.id !== rest) } };
      case 'dl':
        return { ...data, downloads: { records: data.downloads.records.filter((d) => d.slug !== rest) } };
      case 'map':
        return { ...data, maps: { records: data.maps.records.filter((m) => m.slug !== rest) } };
      case 'search':
        return {
          ...data,
          searches: {
            records: data.searches.records.filter((s) => `${s.context}:${s.term}` !== rest),
          },
        };
      default:
        return data;
    }
  });
}

// -----------------------------------------------------------------------------
// 数据管理：导出备份 / 导入备份 / 清空（数据只在浏览器本地，这是唯一的保底手段）
// -----------------------------------------------------------------------------

/** 导出全部学习数据为 JSON 文本 */
export function exportLearningData(): string {
  return JSON.stringify(getSnapshot(), null, 2);
}

/** 导入备份（整体替换）；JSON 解析失败或结构不对返回 false */
export function importLearningData(json: string): boolean {
  try {
    return replaceAll(JSON.parse(json));
  } catch {
    return false;
  }
}

/** 清空全部学习数据 */
export function clearLearningData(): void {
  clearAll();
}

/**
 * 学习类型分布：读过（有进度）与收藏的内容按 key 去重后，按类型计数。
 * 同一篇「读过 + 收藏 + 读完」只算一次；不受「最近浏览」只留 12 条的限制。
 */
export function getTypeCounts(): Record<string, number> {
  const data = getSnapshot();
  const keys = new Set<string>([
    ...Object.keys(data.learning.readingProgress),
    ...data.learning.favorites.map((f) => f.contentId),
  ]);
  const counts: Record<string, number> = {};
  for (const k of keys) {
    if (!resolveItem(k)) continue;
    const t = k.split(':')[0];
    counts[t] = (counts[t] || 0) + 1;
  }
  return counts;
}

// 游戏路径/名称兜底（learningService 不依赖 UI 层的 GAME_* 常量，避免循环依赖）
const GAME_PATHS_FALLBACK: Record<string, string> = {
  geoquiz: '/geoquiz',
  geoshape: '/geoshape',
  geotype: '/geotype',
  chinapuzzle: '/chinapuzzle',
  geodaily: '/geodaily',
  japanpuzzle: '/japanpuzzle',
};
const GAME_NAMES_FALLBACK: Record<string, string> = {
  geoquiz: '卫星之眼 · 猜城市',
  geoshape: 'GeoShape · 猜国家',
  geotype: '地理人格测试',
  chinapuzzle: '中国地图拼图挑战',
  geodaily: '每日地理挑战',
  japanpuzzle: '日本拼图',
};

// -----------------------------------------------------------------------------
// 重玩次数 / 用时聚合（/my「游戏战绩」用）
// -----------------------------------------------------------------------------
// 成绩是按「每局一条」存的，同一个游戏玩多次会留下多条记录。这里按游戏归并，
// 得到「已玩 N 次 / 累计用时 X」，避免战绩区被同一游戏的重复行刷屏。
// 用时来自各游戏结算时上报的 durationSec；geoshape 是打包产物报不了时长，
// 按 0 计入，不影响重玩次数的准确性。
// -----------------------------------------------------------------------------

export interface PlayStat {
  /** 归并键：游戏 gameId */
  key: string;
  title: string;
  /** 累计游玩次数（含第一次） */
  plays: number;
  /** 累计用时（秒） */
  totalDurationSec: number;
  /** 最近一次游玩时间（ISO 字符串） */
  lastPlayedAt: string;
  lastScore: number | null;
  lastTotal: number | null;
  /** 有分局的最佳 / 平均正确率（0~100）；无分游戏（人格测试）为 null */
  bestPct: number | null;
  avgPct: number | null;
  /** 最近若干局正确率，按时间正序（画单游戏小趋势线用） */
  recentPcts: number[];
  /** 无分游戏最近一次的结果描述（如人格类型） */
  lastNote: string | null;
  /** 回玩入口路径 */
  path: string | null;
}

/** 每个游戏小趋势线最多保留的局数 */
const GAME_TREND_POINTS = 12;

/**
 * 按游戏归并成绩：不同游戏难度不同，正确率只在同一游戏内比较才有意义，
 * 所以趋势、最佳、平均都按游戏各算各的。
 */
export function getGameStats(): PlayStat[] {
  const data = getSnapshot();
  const recs = [...data.games.records].sort(
    (a, b) => new Date(a.takenAt).getTime() - new Date(b.takenAt).getTime(),
  );
  const map = new Map<string, PlayStat & { _pcts: number[] }>();
  for (const g of recs) {
    let cur = map.get(g.gameId);
    if (!cur) {
      cur = {
        key: g.gameId,
        title: g.title || GAME_NAMES_FALLBACK[g.gameId] || '地理小游戏',
        plays: 0,
        totalDurationSec: 0,
        lastPlayedAt: g.takenAt,
        lastScore: null,
        lastTotal: null,
        bestPct: null,
        avgPct: null,
        recentPcts: [],
        lastNote: null,
        path: GAME_PATHS_FALLBACK[g.gameId] || '/games',
        _pcts: [],
      };
      map.set(g.gameId, cur);
    }
    // 正序遍历，后来者即「最近一局」
    cur.plays += 1;
    cur.totalDurationSec += g.durationSec ?? 0;
    cur.lastPlayedAt = g.takenAt;
    cur.lastScore = g.score ?? null;
    cur.lastTotal = g.total ?? null;
    if (g.subtitle) cur.lastNote = g.subtitle;
    if (g.score != null && g.total) cur._pcts.push(Math.round((g.score / g.total) * 100));
  }
  return [...map.values()]
    .map(({ _pcts, ...st }) => ({
      ...st,
      bestPct: _pcts.length ? Math.max(..._pcts) : null,
      avgPct: _pcts.length ? Math.round(_pcts.reduce((a, b) => a + b, 0) / _pcts.length) : null,
      recentPcts: _pcts.slice(-GAME_TREND_POINTS),
    }))
    .sort((a, b) => new Date(b.lastPlayedAt).getTime() - new Date(a.lastPlayedAt).getTime());
}

// -----------------------------------------------------------------------------
// 续读 / 推荐（/my 增长留存用）
// -----------------------------------------------------------------------------

/** 取「未完成且进度最高」的内容，作为「继续学习」主卡 */
export function getContinueEntry(): DashboardEntry | null {
  const data = getSnapshot();
  const entries = toEntries(Object.keys(data.learning.readingProgress));
  const unfinished = entries.filter((e) => !(e.progress?.completed ?? false));
  if (unfinished.length === 0) return null;
  unfinished.sort((a, b) => (b.progress?.progress ?? 0) - (a.progress?.progress ?? 0));
  return unfinished[0];
}

/** 个性化推荐：未读且未收藏的教程，优先同分类（与续读项一致） */
export function getRecommendations(limit = 3): ContentItem[] {
  const data = getSnapshot();
  const started = new Set(Object.keys(data.learning.readingProgress));
  const favs = new Set(data.learning.favorites.map((f) => f.contentId));
  const unread = getLearns().filter(
    (it) => !started.has(`learn:${it.slug}`) && !favs.has(`learn:${it.slug}`),
  );
  const cont = getContinueEntry();
  if (cont?.item.category) {
    const same = unread.filter((it) => it.category === cont.item.category);
    if (same.length > 0) return same.slice(0, limit);
  }
  return unread.slice(0, limit);
}

// -----------------------------------------------------------------------------
// 数据洞察（/my「数据洞察」用）：基于本地数据生成个性化分析与建议
// -----------------------------------------------------------------------------

/** 洞察条目：只给词典 key + 插值变量，文案由 UI 按语言翻译 */
export interface InsightItem {
  tone: 'positive' | 'info' | 'warn';
  key:
    | 'my.ins.weekDone'
    | 'my.ins.weekLeft'
    | 'my.ins.streakStrong'
    | 'my.ins.streak'
    | 'my.ins.weakGame'
    | 'my.ins.topSearch'
    | 'my.ins.unstable';
  vars?: Record<string, string | number>;
  /** 可选：建议对应的行动入口 */
  path?: string;
  /** weakGame 用：UI 按 gameId 取本地化游戏名 */
  gameId?: string;
}

/** 秒 → 时长文本（中 / 繁 / 英） */
export function formatDuration(sec: number, lang: import('@/i18n/config').Lang = 'zh'): string {
  const en = lang === 'en';
  const zhText = (s: string) => (lang === 'zh-hant' ? import_hant(s) : s);
  if (lang === 'ja') {
    if (sec <= 0) return '0分';
    if (sec < 3600) return `${Math.max(1, Math.round(sec / 60))}分`;
    return `${(sec / 3600).toFixed(1)}時間`;
  }
  if (lang === 'ko') {
    if (sec <= 0) return '0분';
    if (sec < 3600) return `${Math.max(1, Math.round(sec / 60))}분`;
    return `${(sec / 3600).toFixed(1)}시간`;
  }
  if (sec <= 0) return en ? '0 min' : zhText('0 分钟');
  if (sec < 3600) {
    const m = Math.max(1, Math.round(sec / 60));
    return en ? `${m} min` : `${m} ${zhText('分钟')}`;
  }
  const h = (sec / 3600).toFixed(1);
  return en ? `${h} h` : `${h} ${zhText('小时')}`;
}

/** 洞察最多条数：只留能指导下一步的，复述数字的不要 */
const MAX_INSIGHTS = 3;

/**
 * 可行动的学习建议（按优先级取前 3 条）：
 * 周目标差几天 → 连学别断 → 最薄弱的游戏 → 最常搜的词 → 节奏提醒。
 */
export function buildInsights(
  dash: Dashboard,
  week: { done: number; goal: number; daysLeft: number },
): InsightItem[] {
  const out: InsightItem[] = [];
  const { summary } = dash;

  const need = week.goal - week.done;
  if (need <= 0) {
    out.push({ tone: 'positive', key: 'my.ins.weekDone', vars: { goal: week.goal } });
  } else if (need <= week.daysLeft) {
    out.push({ tone: 'info', key: 'my.ins.weekLeft', vars: { n: need }, path: '/learn' });
  }

  if (summary.streak >= 7) {
    out.push({ tone: 'positive', key: 'my.ins.streakStrong', vars: { s: summary.streak } });
  } else if (summary.streak > 0) {
    out.push({ tone: 'info', key: 'my.ins.streak', vars: { s: summary.streak, n: summary.streak + 1 } });
  }

  // 最薄弱的游戏：至少玩过 2 局有分局，平均正确率最低且低于 80%
  const weak = getGameStats()
    .filter((g) => g.avgPct != null && g.recentPcts.length >= 2 && (g.avgPct as number) < 80)
    .sort((a, b) => (a.avgPct as number) - (b.avgPct as number))[0];
  if (weak) {
    out.push({
      tone: 'warn',
      key: 'my.ins.weakGame',
      vars: { title: weak.title, p: weak.avgPct as number },
      path: weak.path || '/games',
      gameId: weak.key,
    });
  }

  // 最常搜的词（按次数，不是最近一次）
  const top = [...dash.searches].sort((a, b) => (b.count || 1) - (a.count || 1))[0];
  if (top && (top.count || 1) >= 2) {
    out.push({
      tone: 'info',
      key: 'my.ins.topSearch',
      vars: { term: top.term, n: top.count },
      path: searchPath(top.term, top.context),
    });
  }

  if (summary.learnedCount > 0 && summary.streak < 3 && week.done < 2) {
    out.push({ tone: 'warn', key: 'my.ins.unstable' });
  }

  return out.slice(0, MAX_INSIGHTS);
}

// -----------------------------------------------------------------------------
// 图表数据（/my「数据洞察」用）：纯数据，颜色等样式由 UI 层决定
// -----------------------------------------------------------------------------

/** 近 weeks 周「每周活跃天数」序列（周一为周起始，本地日期） */
export function getWeeklyActivity(weeks = 8): { label: string; value: number }[] {
  const dates = new Set(getSnapshot().profile.activeDates);
  const now = new Date();
  const dow = (now.getDay() + 6) % 7; // 0=周一
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow);
  const out: { label: string; value: number }[] = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const wkStart = new Date(monday);
    wkStart.setDate(monday.getDate() - i * 7);
    const wkEnd = new Date(wkStart);
    wkEnd.setDate(wkStart.getDate() + 6);
    let cnt = 0;
    const cur = new Date(wkStart);
    while (cur <= wkEnd) {
      const y = cur.getFullYear();
      const m = String(cur.getMonth() + 1).padStart(2, '0');
      const d = String(cur.getDate()).padStart(2, '0');
      if (dates.has(`${y}-${m}-${d}`)) cnt++;
      cur.setDate(cur.getDate() + 1);
    }
    const lblM = String(wkStart.getMonth() + 1).padStart(2, '0');
    const lblD = String(wkStart.getDate()).padStart(2, '0');
    out.push({ label: `${lblM}/${lblD}`, value: cnt });
  }
  return out;
}

// -----------------------------------------------------------------------------
// 周目标 / 连学里程碑（增长激励小部件的数据源）
// -----------------------------------------------------------------------------

const WEEKLY_GOAL_KEY = 'planetgis:weekly_goal';
export const WEEKLY_GOAL_DEFAULT = 4;
/** 周目标可选档位（本地持久化，用户可在页面上调整） */
export const WEEKLY_GOAL_OPTIONS = [3, 4, 5, 7];

/** 读取周目标（默认 4 天/周；localStorage 不可用时回退默认值，SSG 安全） */
export function getWeeklyGoal(): number {
  try {
    const v = window.localStorage.getItem(WEEKLY_GOAL_KEY);
    const n = v ? parseInt(v, 10) : WEEKLY_GOAL_DEFAULT;
    return WEEKLY_GOAL_OPTIONS.includes(n) ? n : WEEKLY_GOAL_DEFAULT;
  } catch {
    return WEEKLY_GOAL_DEFAULT;
  }
}

/** 写入周目标 */
export function setWeeklyGoal(n: number): void {
  try {
    window.localStorage.setItem(WEEKLY_GOAL_KEY, String(n));
  } catch {
    /* localStorage 不可用则跳过 */
  }
}

/** 本周学习进度：done=本周已学天数，goal=目标，daysLeft=到周日剩余天数（含今天） */
export function getWeekProgress(goal = getWeeklyGoal()): {
  done: number;
  goal: number;
  pct: number;
  daysLeft: number;
  onTrack: boolean;
} {
  const dates = new Set(getSnapshot().profile.activeDates);
  const now = new Date();
  const dow = (now.getDay() + 6) % 7; // 0=周一
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow);
  let done = 0;
  const cur = new Date(monday);
  for (let i = 0; i < 7; i++) {
    const y = cur.getFullYear();
    const m = String(cur.getMonth() + 1).padStart(2, '0');
    const d = String(cur.getDate()).padStart(2, '0');
    if (dates.has(`${y}-${m}-${d}`)) done++;
    cur.setDate(cur.getDate() + 1);
  }
  const daysLeft = 7 - dow; // 今天到本周日剩余天数（含今天）
  const need = Math.max(0, goal - done);
  return {
    done,
    goal,
    pct: Math.min(100, Math.round((done / goal) * 100)),
    daysLeft,
    onTrack: need <= daysLeft,
  };
}

export interface StreakMilestone {
  /** 里程碑天数；显示名由 UI 用 `my.ms.<days>` 词条翻译 */
  days: 7 | 30 | 100 | 365;
  reached: boolean;
  isNext: boolean;
}

/** 连学里程碑：7/30/100/365，标记已达成与「下一个」目标 */
export function getStreakMilestones(streak: number): StreakMilestone[] {
  const defs = [7, 30, 100, 365] as const;
  let nextMarked = false;
  return defs.map((days) => {
    const reached = streak >= days;
    let isNext = false;
    if (!reached && !nextMarked) {
      isNext = true;
      nextMarked = true;
    }
    return { days, reached, isNext };
  });
}

// -----------------------------------------------------------------------------
// 预留：未来 Supabase 迁移接口（当前仅声明，不实现）
// 迁移时由 Store 层统一切换后端，Service / UI 保持不变。
// -----------------------------------------------------------------------------

export type LearningBackend = 'local' | 'supabase';

export function getBackend(): LearningBackend {
  return 'local';
}

// 断言类型再导出，方便 UI 用类型
export type {
  LearningData,
  Achievement,
  DownloadRecord,
  MapViewRecord,
  SearchRecord,
};
