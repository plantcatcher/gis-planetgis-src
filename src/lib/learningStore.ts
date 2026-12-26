// =============================================================================
// Learning Store —— 本地学习数据层的「存储」实现（最底层）
// -----------------------------------------------------------------------------
// 设计原则（见需求文档「九、非常重要」）：
import { trackEvent } from './analytics';
//   UI ──> Learning Service ──> Learning Store ──> LocalStorage
//   未来：UI ──> Learning Service ──> Learning Store ──> Supabase
//
// 本文件只负责「把数据读出来 / 写进去」与订阅通知，不关心业务语义，
// 也不依赖 React。业务语义（开始学习、标记完成、收藏……）全部在
// src/services/learningService.ts 里，页面组件只允许调用 Service 层。
//
// 这样未来切到 Supabase 时，只需替换本文件的持久化后端，
// Service 层与所有 UI 组件都不用动。
// =============================================================================

export interface ReadingProgress {
  /** 阅读进度 0~1 */
  progress: number;
  /** 最后的阅读位置（滚动像素或字符偏移，用于在详情页续读） */
  lastPosition: number;
  /** 首次开始学习的时间戳（ISO 字符串） */
  startedAt: string;
  /** 最近一次更新的时间戳（ISO 字符串） */
  updatedAt: string;
  /** 是否已达完成阈值 */
  completed: boolean;
  /** 标记完成的时间戳（ISO 字符串，未完成为 null） */
  completedAt: string | null;
  /** 累计阅读时长（秒），由详情页追踪器节流累加 */
  readSeconds?: number;
}

export interface RecentItem {
  /** 内容唯一键，形如 `learn:earth-is-round` */
  contentId: string;
  /** 最近一次访问时间戳 */
  viewedAt: string;
}

export interface FavoriteItem {
  /** 内容唯一键 */
  contentId: string;
  /** 收藏时间戳 */
  createdAt: string;
}

export interface GameRecord {
  id: string;
  /** 游戏标识：'geoquiz' | 'geoshape' | 'geotype' */
  gameId: string;
  title: string;
  /** 副标题：如「答对 12 / 15」、人格类型名；可空 */
  subtitle?: string;
  /** 数值成绩；人格类游戏（geotype）为 null */
  score: number | null;
  /** 满分 / 总题数；可空 */
  total?: number | null;
  takenAt: string;
  /** 本局用时（秒）。geoshape 为不可改的打包产物，取不到时长时为 undefined */
  durationSec?: number;
}

export interface Achievement {
  id: string;
  title: string;
  description?: string;
  unlockedAt: string;
}

export interface DownloadRecord {
  /** 资料 slug（资料详情页路径 /downloads/<slug>） */
  slug: string;
  /** 资料标题（冗余存储，便于离线/资料被删后仍可读） */
  title: string;
  /** 文件格式，如 PDF / GeoJSON / ZIP */
  format?: string;
  /** 文件大小，如 12.4 MB */
  size?: string;
  /** 资料分类，如 高中地理 / 地理教程 */
  category?: string;
  /** 最近一次下载时间戳（ISO 字符串） */
  downloadedAt: string;
}

export interface SearchRecord {
  /** 搜索关键词（去空白后的原样文本） */
  term: string;
  /** 搜索框上下文：'learn' 知识库 / 'resources' 资料 / 'home' 首页 */
  context: string;
  /** 最近一次搜索时间（ISO 字符串） */
  searchedAt: string;
  /** 该词累计搜索次数（同一词重复搜只更新时间与计数，不新增条目） */
  count: number;
}

export interface MapViewRecord {
  /** 地图 slug（路径 /maps/<slug>） */
  slug: string;
  /** 地图标题（冗余存储，便于地图被删后仍可读） */
  title: string;
  /** 最近一次打开时间戳（ISO 字符串） */
  viewedAt: string;
}

export interface ClassroomProgress {
  startedOn?: string;
  pass?: 3 | 4;
  pending?: { slug: string; value: number; guess: number; pass: number };
  results: Record<string, { day: string; correct: boolean; review: boolean; attempts: number }>;
}

export interface LearningData {
  classroom: ClassroomProgress;
  version: number;
  profile: {
    createdAt: string;
    lastActiveAt: string;
    /** 活跃日期集合（'YYYY-MM-DD'），用于计算连续学习天数 */
    activeDates: string[];
  };
  learning: {
    /** contentId -> 阅读进度 */
    readingProgress: Record<string, ReadingProgress>;
    /** 已完成的内容键（与 readingProgress.completed 保持同步，便于迁移） */
    completedArticles: string[];
    /** 最近学习，按时间倒序，仅保留最近若干条 */
    recentlyViewed: RecentItem[];
    /** 收藏 */
    favorites: FavoriteItem[];
  };
  games: { records: GameRecord[] };
  downloads: { records: DownloadRecord[] };
  maps: { records: MapViewRecord[] };
  searches: { records: SearchRecord[] };
  achievements: Achievement[];
}

const STORAGE_KEY = 'planetgis:learning:v1';
const SCHEMA_VERSION = 1;

/** 最近学习保留条数 */
export const MAX_RECENT = 12;

/** 游戏成绩保留条数 */
const MAX_GAME_RECORDS = 100;

/** 资料下载记录保留条数 */
export const MAX_DOWNLOAD_RECORDS = 200;

/** 互动地图浏览记录保留条数 */
export const MAX_MAP_RECORDS = 200;

/** 搜索历史保留条数（按关键词去重，超出后淘汰最久未搜的词） */
export const MAX_SEARCH_RECORDS = 50;

/** geoshape 累计成绩存储键（打包产物写入，不可改源码） */
const GEOSHAPE_KEY = 'geoshape:v1';

function createEmptyData(): LearningData {
  const now = new Date().toISOString();
  return {
    version: SCHEMA_VERSION,
    profile: {
      createdAt: now,
      lastActiveAt: now,
      activeDates: [],
    },
    learning: {
      readingProgress: {},
      completedArticles: [],
      recentlyViewed: [],
      favorites: [],
    },
    games: { records: [] },
    classroom: { results: {} },
    downloads: { records: [] },
    maps: { records: [] },
    searches: { records: [] },
    achievements: [],
  };
}

// 内存缓存：保证 getSnapshot 在「数据未变」时返回同一引用，
// 这是 useSyncExternalStore 正确工作的前提（否则会无限重渲染）。
let cache: LearningData | null = null;

// 订阅者集合：store 数据变化时逐个通知，触发 React 重渲染。
const listeners = new Set<() => void>();

/** 判断当前是否处于可访问 localStorage 的环境（浏览器、且非 SSR/预渲染） */
function hasStorage(): boolean {
  try {
    return typeof window !== 'undefined' && !!window.localStorage;
  } catch {
    return false;
  }
}

/** 读取原始数据（浏览器：localStorage；服务端：返回默认空数据且不写入缓存） */
function readRaw(): LearningData {
  if (!hasStorage()) return createEmptyData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyData();
    const parsed = JSON.parse(raw) as Partial<LearningData>;
    // 与默认结构做浅合并，兼容旧版本 / 字段缺失。
    return mergeWithDefault(parsed);
  } catch {
    return createEmptyData();
  }
}

/** 把任意（可能不完整）的对象补齐为完整 LearningData */
function mergeWithDefault(partial: Partial<LearningData>): LearningData {
  const empty = createEmptyData();
  return {
    version: SCHEMA_VERSION,
    profile: { ...empty.profile, ...(partial.profile || {}) },
    learning: {
      readingProgress: partial.learning?.readingProgress || {},
      completedArticles: partial.learning?.completedArticles || [],
      recentlyViewed: partial.learning?.recentlyViewed || [],
      favorites: partial.learning?.favorites || [],
    },
    games: { records: partial.games?.records || [] },
    classroom: {
      ...partial.classroom,
      results: partial.classroom?.results || {},
    },
    downloads: { records: partial.downloads?.records || [] },
    maps: { records: partial.maps?.records || [] },
    searches: { records: partial.searches?.records || [] },
    achievements: partial.achievements || [],
  };
}

/** 写回持久层并通知订阅者 */
function writeRaw(data: LearningData): void {
  cache = data;
  if (hasStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // 配额满 / 隐私模式禁用等：静默失败，内存态仍可用。
    }
  }
  listeners.forEach((fn) => fn());
}

// -----------------------------------------------------------------------------
// 对外导出（供 Service 层调用）
// -----------------------------------------------------------------------------

/** 客户端取数：带缓存；首次调用从 localStorage 加载 */
export function getSnapshot(): LearningData {
  if (cache) return cache;
  cache = readRaw();
  return cache;
}

// 服务端快照：模块级固定常量，保证每次返回同一引用（useSyncExternalStore 要求）。
const SERVER_EMPTY: LearningData = createEmptyData();

/** 服务端取数：永远返回稳定的默认空数据，避免 hydration mismatch */
export function getServerSnapshot(): LearningData {
  return SERVER_EMPTY;
}

/** 订阅 store 变化，返回取消订阅函数 */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * 在现有数据上应用一次「变更函数」并持久化。
 * Service 层的所有写操作都通过它完成，保证缓存/持久化/通知三件事原子发生。
 */
export function update(mutator: (data: LearningData) => LearningData): LearningData {
  const next = mutator(getSnapshot());
  writeRaw(next);
  return next;
}

/** 清空全部本地学习数据（「我的学习」页的数据管理入口） */
export function clearAll(): void {
  writeRaw(createEmptyData());
}

/**
 * 用外部数据整体替换本地学习数据（导入备份用）。
 * 先与默认结构合并补齐字段；结构明显不对时返回 false 且不落库。
 */
export function replaceAll(input: unknown): boolean {
  if (!input || typeof input !== 'object') return false;
  const p = input as Partial<LearningData>;
  if (!p.profile && !p.learning && !p.games) return false;
  writeRaw(mergeWithDefault(p));
  return true;
}

/**
 * 追加一条游戏成绩（主站侧统一入口，含轻量去重）。
 * 供 geoshape 的跨文档 storage 监听调用；geoquiz / geotype 由其页面
 * 通过 games-sync.js 的 window.PlanetLearning.recordGame 写入同一份数据。
 */
function isFirstActionNow(): boolean {
  const d = getSnapshot();
  return (
    Object.keys(d.learning.readingProgress).length === 0 &&
    d.learning.favorites.length === 0 &&
    d.games.records.length === 0 &&
    d.downloads.records.length === 0 &&
    !d.classroom.startedOn
  );
}

function appendGameRecord(rec: GameRecord): void {
  // 游戏是最强啊哈时刻之一：首次完成即记激活，配合 GA4 算激活用户留存
  if (isFirstActionNow()) trackEvent('activate', { action_type: 'game' });
  const data = getSnapshot();
  const recs = data.games.records;
  const last = recs[recs.length - 1];
  // 去重：同游戏、同分数、2 秒内不重复落库
  if (
    last &&
    last.gameId === rec.gameId &&
    last.score === rec.score &&
    Math.abs(new Date(last.takenAt).getTime() - new Date(rec.takenAt).getTime()) < 2000
  ) {
    return;
  }
  const next: LearningData = {
    ...data,
    games: { records: [...recs, rec].slice(-MAX_GAME_RECORDS) },
  };
  writeRaw(next);
}

/** 读取 geoshape 累计 stats（用于差值还原本局成绩） */
function readGeoshapeStats(): { completions: number; correct: number; attempts: number } {
  try {
    const raw = window.localStorage.getItem(GEOSHAPE_KEY);
    if (!raw) return { completions: 0, correct: 0, attempts: 0 };
    const d = JSON.parse(raw) as { stats?: { completions?: number; correct?: number; attempts?: number } };
    const s = d.stats || {};
    return {
      completions: s.completions || 0,
      correct: s.correct || 0,
      attempts: s.attempts || 0,
    };
  } catch {
    return { completions: 0, correct: 0, attempts: 0 };
  }
}

// geoshape 基线：模块加载时记录当前完成数，用于侦测「本局」完成。
let geoshapeBaseline = readGeoshapeStats();

/** 当 geoshape:v1 发生完成数自增时，用累计差值还原本局成绩并写入学习档案 */
function syncGeoshapeFromStorage(): void {
  const cur = readGeoshapeStats();
  if (cur.completions > geoshapeBaseline.completions) {
    const dCorrect = Math.max(0, cur.correct - geoshapeBaseline.correct);
    const dAttempts = Math.max(0, cur.attempts - geoshapeBaseline.attempts);
    appendGameRecord({
      id: 'geoshape:' + Date.now(),
      gameId: 'geoshape',
      title: 'GeoShape · 看国家轮廓猜国家',
      subtitle: '',
      score: dCorrect,
      total: dAttempts,
      takenAt: new Date().toISOString(),
    });
    geoshapeBaseline = cur;
  }
}

// -----------------------------------------------------------------------------
// 跨文档同步：游戏以 iframe 同源嵌入主站，其写入成绩后，顶层窗口需刷新缓存
// 并重渲染。通过 storage 事件（同源其他文档写入时触发）与 iframe 主动
// postMessage 双保险，确保「我的学习」页面即时反映最新成绩。
// -----------------------------------------------------------------------------
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      cache = null;
      listeners.forEach((fn) => fn());
    } else if (e.key === GEOSHAPE_KEY) {
      // geoshape 以 iframe 同源嵌入，其完成写入 geoshape:v1 会触发本事件，
      // 顶层窗口据此还原本局成绩并写入学习档案（不依赖 iframe 内桥脚本）。
      syncGeoshapeFromStorage();
    }
  });
  window.addEventListener('message', (e: MessageEvent) => {
    const data = e.data as { __planetLearningUpdate?: boolean } | null;
    if (data && data.__planetLearningUpdate) {
      cache = null;
      listeners.forEach((fn) => fn());
    }
  });
}
