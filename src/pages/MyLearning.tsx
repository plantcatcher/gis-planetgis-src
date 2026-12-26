import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  GraduationCap,
  FileText,
  Star,
  Gamepad2,
  Satellite,
  Globe2,
  Compass,
  Map,
  MapPin,
  ArrowRight,
  Clock,
  CheckCircle2,
  Puzzle,
  Download,
  Upload,
  PieChart,
  BarChart3,
  Target,
  Award,
  Search,
  Lightbulb,
  X,
  Trash2,
  ChevronDown,
  HardDrive,
} from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import ShareButton from '@/components/common/ShareButton';
import { useI18n } from '@/i18n/LocaleContext';
import type { DictKey } from '@/i18n/LocaleContext';
import { trackEvent } from '@/lib/analytics';
import SectionLabel from '@/components/knowledge/SectionLabel';
import { Progress } from '@/components/ui/progress';
import { useLearningData } from '@/hooks/useLearning';
import {
  getDashboard,
  getActivityFeed,
  getContinueEntry,
  getRecommendations,
  getWeeklyActivity,
  buildInsights,
  getWeeklyGoal,
  setWeeklyGoal,
  getWeekProgress,
  getStreakMilestones,
  getGameStats,
  getTypeCounts,
  formatDuration,
  removeActivity,
  exportLearningData,
  importLearningData,
  clearLearningData,
  WEEKLY_GOAL_DEFAULT,
  WEEKLY_GOAL_OPTIONS,
  keyToPath,
  type DashboardEntry,
  type ActivityFeedEntry,
  type ActivityKind,
  type PlayStat,
  type InsightItem,
} from '@/services/learningService';
import type { ContentItem } from '@/lib/content';
import { DonutChart, BarChart, Sparkline, ChartLegend, type DonutDatum } from '@/components/learning/LearningCharts';
import { hant } from '@/lib/hant';

type T = (key: DictKey, vars?: Record<string, string | number>) => string;

// 卡片入场动画：initial 保持 opacity:1，确保 SSG 静态 HTML 中文本天生可见。
// 只用在主栏的卡片网格上；侧栏列表行多，逐行滑入反而显得吵。
const CardAnim: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 1, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    viewport={{ once: true }}
  >
    {children}
  </motion.div>
);

function typeIcon(key: string) {
  const t = key.split(':')[0];
  if (t === 'learn') return <GraduationCap className="w-4 h-4" />;
  if (t === 'article') return <BookOpen className="w-4 h-4" />;
  return <FileText className="w-4 h-4" />;
}

const GAME_ICONS: Record<string, React.ReactNode> = {
  geoquiz: <Satellite className="w-5 h-5" />,
  geoshape: <Globe2 className="w-5 h-5" />,
  geotype: <Compass className="w-5 h-5" />,
  chinapuzzle: <Puzzle className="w-5 h-5" />,
  geodaily: <MapPin className="w-5 h-5" />,
};

const GAME_NAME_KEYS: Record<string, DictKey> = {
  geoquiz: 'my.game.geoquiz',
  geoshape: 'my.game.geoshape',
  geotype: 'my.game.geotype',
  chinapuzzle: 'my.game.chinapuzzle',
  geodaily: 'my.game.geodaily',
};

/** 游戏显示名：已登记的游戏按当前语言取词典（记录里存的是中文标题），否则用记录标题 */
function gameName(gameId: string | undefined, fallback: string | undefined, t: T, lang?: string): string {
  const key = GAME_NAME_KEYS[gameId || ''];
  if (key) return t(key);
  const raw = fallback || t('my.game.default');
  return lang === 'zh-hant' ? hant(raw) : raw;
}

function gameIcon(gameId?: string): React.ReactNode {
  return GAME_ICONS[gameId || ''] || <Gamepad2 className="w-5 h-5" />;
}

const KIND_ICONS: Record<ActivityKind, React.ComponentType<{ className?: string }>> = {
  read: BookOpen,
  game: Gamepad2,
  download: Download,
  map: Map,
  search: Search,
};

const KIND_ORDER: ActivityKind[] = ['read', 'game', 'download', 'map', 'search'];

const TYPE_META: Record<string, { label: DictKey; color: string }> = {
  learn: { label: 'my.type.learn', color: '#0891b2' },
  article: { label: 'my.type.article', color: '#6366f1' },
  work: { label: 'my.type.work', color: '#f59e0b' },
  tool: { label: 'my.type.tool', color: '#10b981' },
};

const PALETTE = ['#0891b2', '#f59e0b', '#10b981', '#6366f1', '#ef4444', '#ec4899', '#14b8a6', '#a855f7'];

/** 按名字哈希取色：同一分类永远同一个颜色，不随出现顺序变化 */
function stableColor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}

const SEARCH_CTX_KEYS: Record<string, DictKey> = {
  resources: 'my.search.resources',
  learn: 'my.search.learn',
};

/** 足迹副标题：service 只给结构化字段，这里按语言拼 */
function activitySubtitle(e: ActivityFeedEntry, t: T, lang?: string): string {
  switch (e.kind) {
    case 'read':
      return e.completed
        ? t('my.sub.readDone')
        : (e.pct ?? 0) > 0
          ? t('my.sub.readPct', { p: e.pct ?? 0 })
          : t('my.sub.readStart');
    case 'game':
      return e.score != null && e.total
        ? t('my.sub.score', { s: e.score, t: e.total })
        : (e.note ? (lang === 'zh-hant' ? hant(e.note) : e.note) : t('my.sub.played'));
    case 'download':
      return [e.format, e.category ? (lang === 'zh-hant' ? hant(e.category) : e.category) : null].filter(Boolean).join(' · ');
    case 'search':
      return [
        t(SEARCH_CTX_KEYS[e.context || ''] || 'my.search.global'),
        (e.count ?? 1) > 1 ? t('my.sub.searchN', { n: e.count ?? 1 }) : null,
      ]
        .filter(Boolean)
        .join(' · ');
    case 'map':
      return t('my.interactiveMap');
  }
}

function useDateFmt() {
  const { lang } = useI18n();
  const locale = lang === 'en' ? 'en-US' : lang === 'ja' ? 'ja-JP' : lang === 'ko' ? 'ko-KR' : lang === 'zh-hant' ? 'zh-TW' : 'zh-CN';
  return (iso: string) => new Date(iso).toLocaleDateString(locale, { month: 'numeric', day: 'numeric' });
}

/** 列表行外壳：统一样式 */
const ROW_CLS =
  'flex items-center gap-3 p-2.5 rounded-xl bg-muted/40 hover:bg-muted border border-transparent hover:border-primary/30 transition-all';

function ContentRow({ entry }: { entry: DashboardEntry }) {
  const { t, lang } = useI18n();
  const path = keyToPath(entry.key);
  const pct = Math.round((entry.progress?.progress ?? 0) * 100);
  const completed = entry.progress?.completed ?? false;

  const inner = (
    <div className={ROW_CLS}>
      <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
        {typeIcon(entry.key)}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium truncate">{lang === 'zh-hant' ? hant(entry.item.title) : entry.item.title}</div>
        <div className="mt-0.5 flex items-center gap-2">
          {completed ? (
            <span className="text-xs font-medium text-emerald-600 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              {t('my.completed')}
            </span>
          ) : pct > 0 ? (
            <>
              <Progress value={pct} className="flex-1 max-w-[100px] h-1" />
              <span className="text-xs text-muted-foreground tabular-nums">{pct}%</span>
            </>
          ) : (
            <span className="text-xs text-muted-foreground">{t('my.sub.readStart')}</span>
          )}
        </div>
      </div>
      {path && (
        <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
      )}
    </div>
  );

  return path ? (
    <Link to={path} className="group block">
      {inner}
    </Link>
  ) : (
    inner
  );
}

function ActivityRow({ entry }: { entry: ActivityFeedEntry }) {
  const { t, lang } = useI18n();
  const fmt = useDateFmt();
  const Icon = KIND_ICONS[entry.kind];
  const title =
    entry.kind === 'game'
      ? gameName(entry.gameId, entry.title, t, lang)
      : lang === 'zh-hant'
        ? hant(entry.title)
        : entry.title;
  const sub = activitySubtitle(entry, t, lang);
  const inner = (
    <div className={`${ROW_CLS} pr-9`}>
      <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
        <Icon className="w-4 h-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium truncate">{title}</div>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="text-primary/70 shrink-0">{t(`my.kind.${entry.kind}` as DictKey)}</span>
          {sub && (
            <>
              <span className="meta-dot" aria-hidden="true" />
              <span className="truncate">{sub}</span>
            </>
          )}
          <span className="ml-auto shrink-0 tabular-nums">{fmt(entry.at)}</span>
        </div>
      </div>
    </div>
  );
  return (
    <div className="group relative">
      {entry.path ? (
        <Link to={entry.path} className="block">
          {inner}
        </Link>
      ) : (
        inner
      )}
      {/* 单条删除：搜索词等隐私足迹可以自己抹掉。触屏没有 hover，常显。 */}
      <button
        type="button"
        onClick={() => removeActivity(entry.id)}
        aria-label={t('my.removeLabel', { title })}
        title={t('my.remove')}
        className="absolute right-1.5 top-1.5 rounded-md p-1 text-muted-foreground opacity-0 transition-opacity hover:bg-background hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-60"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

/** 列表「查看全部 / 收起」：超出 limit 才出现 */
function ExpandToggle({ total, limit, open, onToggle }: { total: number; limit: number; open: boolean; onToggle: () => void }) {
  const { t } = useI18n();
  if (total <= limit) return null;
  return (
    <button
      type="button"
      onClick={onToggle}
      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
    >
      {open ? t('my.showLess') : t('my.showAll', { n: total })}
      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
  );
}

function EmptyHint({ text, to, cta }: { text: string; to?: string; cta?: string }) {
  return (
    <div className="text-center py-8 px-4 rounded-2xl border border-dashed border-border/60 bg-muted/30">
      <p className="text-muted-foreground text-sm">{text}</p>
      {to && cta && (
        <Link to={to} className="inline-flex items-center gap-1 mt-3 text-sm text-primary font-medium hover:underline">
          {cta} <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}

function OnboardingCard() {
  const { t } = useI18n();
  return (
    <div className="rounded-3xl border border-dashed border-border/60 bg-muted/30 p-8 md:p-12 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <GraduationCap className="w-7 h-7" />
      </div>
      <h2 className="text-lg font-semibold tracking-tight">{t('my.onboard.title')}</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">{t('my.onboard.desc')}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/learn"
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-colors"
        >
          <BookOpen className="w-4 h-4" /> {t('my.onboard.browse')}
        </Link>
        <Link
          to="/games"
          className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-muted/40 px-4 py-2 text-sm font-medium hover:bg-muted/70 transition-colors"
        >
          <Gamepad2 className="w-4 h-4" /> {t('my.onboard.play')}
        </Link>
      </div>
    </div>
  );
}

/** 挂载前的占位：本地数据只在浏览器里，预渲染阶段不知道用户有没有记录，
 *  先给中性骨架，避免老用户每次进来先闪一下「开始你的学习之旅」。 */
function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8" aria-hidden="true">
      <div className="lg:col-span-8 space-y-4">
        <div className="h-20 rounded-2xl bg-muted/50 animate-pulse" />
        <div className="h-40 rounded-2xl bg-muted/40 animate-pulse" />
        <div className="h-32 rounded-2xl bg-muted/30 animate-pulse" />
      </div>
      <div className="lg:col-span-4 space-y-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="h-14 rounded-xl bg-muted/40 animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function ContinueCard({ entry }: { entry: DashboardEntry }) {
  const { t, lang } = useI18n();
  const path = keyToPath(entry.key);
  const pct = Math.round((entry.progress?.progress ?? 0) * 100);
  const inner = (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="text-[10px] font-semibold tracking-widest text-primary/80 uppercase mb-0.5">{t('my.continue')}</div>
        <div className="text-sm font-bold leading-snug truncate">{lang === 'zh-hant' ? hant(entry.item.title) : entry.item.title}</div>
        <div className="mt-1.5 flex items-center gap-2">
          <Progress value={pct} className="flex-1 max-w-[150px] h-1" />
          <span className="text-xs text-muted-foreground tabular-nums">{pct}%</span>
        </div>
      </div>
      <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-primary/20 transition-transform group-hover:scale-[1.03]">
        {t('my.continue.btn')} <ArrowRight className="w-3.5 h-3.5" />
      </span>
    </div>
  );
  const cls = 'block rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-3.5';
  return path ? (
    <Link to={path} className={`group ${cls} transition-colors`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function RecommendationCard({ item }: { item: ContentItem }) {
  const { lang } = useI18n();
  const loc = (s: string) => (lang === 'zh-hant' ? hant(s) : s);
  return (
    <Link
      to={`/learn/${item.slug}`}
      className="group block h-full rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 hover:border-primary/30 p-4 transition-all"
    >
      <div className="text-sm font-medium leading-snug line-clamp-2">{loc(item.title)}</div>
      {item.category && <div className="text-xs text-primary/70 mt-1.5">{loc(item.category)}</div>}
    </Link>
  );
}

/** 每个游戏一张卡：局数 / 累计用时 / 最佳 & 平均正确率 / 最近几局小趋势 */
function GameCard({ st }: { st: PlayStat }) {
  const { t, lang } = useI18n();
  const fmt = useDateFmt();
  const name = gameName(st.key, st.title, t, lang);
  return (
    <Link to={st.path || '/games'} aria-label={t('my.playGame', { title: name })} className="group block h-full">
      <div className="h-full flex flex-col gap-3 p-4 rounded-xl bg-background/60 border border-border/50 transition-all group-hover:border-secondary/40 group-hover:bg-background/80">
        <div className="flex items-center gap-3">
          <div className="shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
            {gameIcon(st.key)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-medium truncate">{name}</div>
            <div className="text-xs text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-2">
              <span>{t('my.game.plays', { n: st.plays })}</span>
              {st.totalDurationSec > 0 && <span>· {formatDuration(st.totalDurationSec, lang)}</span>}
              <span className="inline-flex items-center gap-1">
                · <Clock className="w-3 h-3" />
                {fmt(st.lastPlayedAt)}
              </span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        </div>
        {st.bestPct != null ? (
          <div className="flex items-end justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{t('my.game.best')}</div>
                <div className="text-xl font-bold text-secondary tabular-nums">{st.bestPct}%</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{t('my.game.avg')}</div>
                <div className="text-base font-semibold tabular-nums">{st.avgPct}%</div>
              </div>
              {st.lastScore != null && st.lastTotal ? (
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{t('my.game.last')}</div>
                  <div className="text-base font-semibold tabular-nums">
                    {st.lastScore}
                    <span className="text-xs text-muted-foreground font-normal">/{st.lastTotal}</span>
                  </div>
                </div>
              ) : null}
            </div>
            <Sparkline values={st.recentPcts} ariaLabel={t('my.trendAria', { n: st.recentPcts.length })} />
          </div>
        ) : (
          <div className="text-sm text-secondary font-medium truncate">{st.lastNote ? (lang === 'zh-hant' ? hant(st.lastNote) : st.lastNote) : t('my.completed')}</div>
        )}
      </div>
    </Link>
  );
}

function InsightRow({ ins }: { ins: InsightItem }) {
  const { t, lang } = useI18n();
  const vars = ins.gameId ? { ...ins.vars, title: gameName(ins.gameId, String(ins.vars?.title ?? ''), t, lang) } : ins.vars;
  const dot = ins.tone === 'positive' ? 'bg-emerald-500' : ins.tone === 'warn' ? 'bg-amber-500' : 'bg-primary';
  return (
    <li className="flex items-start gap-2.5">
      <span className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
      <span className="flex-1">
        {t(ins.key, vars)}
        {ins.path && (
          <Link to={ins.path} className="ml-1.5 inline-flex items-center gap-0.5 font-medium text-primary hover:underline">
            {t('my.ins.go')} <ArrowRight className="w-3 h-3" />
          </Link>
        )}
      </span>
    </li>
  );
}

/** 数据管理：导出 / 导入 / 清空。数据只在本机浏览器，导出备份是换设备前唯一的保底。 */
function DataPanel() {
  const { t } = useI18n();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const doExport = () => {
    const blob = new Blob([exportLearningData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `planetgis-learning-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    trackEvent('learning_export', {});
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (!window.confirm(t('my.data.confirmImport'))) return;
    const ok = importLearningData(await f.text());
    setMsg(ok ? t('my.data.importOk') : t('my.data.importFail'));
    if (ok) trackEvent('learning_import', {});
  };

  const doClear = () => {
    if (!window.confirm(t('my.data.confirmClear'))) return;
    clearLearningData();
    setMsg(t('my.data.cleared'));
  };

  const btn =
    'inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/60 px-3 py-1.5 text-xs font-medium hover:border-primary/40 hover:text-primary transition-colors';

  return (
    <div className="mt-10 p-5 rounded-2xl bg-primary/5 border border-primary/10 text-sm text-muted-foreground leading-relaxed">
      <div className="flex items-center gap-2 font-medium text-foreground mb-1.5">
        <HardDrive className="w-4 h-4 text-primary" /> {t('my.data.title')}
      </div>
      <p>{t('my.data.desc')}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={doExport} className={btn}>
          <Download className="w-3.5 h-3.5" /> {t('my.data.export')}
        </button>
        <button type="button" onClick={() => fileRef.current?.click()} className={btn}>
          <Upload className="w-3.5 h-3.5" /> {t('my.data.import')}
        </button>
        <button type="button" onClick={doClear} className={`${btn} hover:!border-red-400/60 hover:!text-red-500`}>
          <Trash2 className="w-3.5 h-3.5" /> {t('my.data.clear')}
        </button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={onFile} />
        {msg && (
          <span className="text-xs text-foreground/80" role="status">
            {msg}
          </span>
        )}
      </div>
    </div>
  );
}

const FEED_LIMIT = 8;
const LIST_LIMIT = 5;

const MyLearning: React.FC = () => {
  const { t, lang } = useI18n();
  // 订阅本地学习数据；首屏 SSG 渲染为默认空态，客户端挂载后填充真实数据。
  const data = useLearningData();
  const dash = useMemo(() => getDashboard(), [data]);
  const { summary, favorites, completed, games, downloads, searches } = dash;

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // 留存信号：进入学习中心且有数据时，本会话首次记一次 learning_return。
  useEffect(() => {
    if (summary.learnedCount + summary.favoriteCount + summary.downloadCount > 0) {
      try {
        if (!window.sessionStorage.getItem('planetgis:learning_return')) {
          window.sessionStorage.setItem('planetgis:learning_return', '1');
          trackEvent('learning_return', {
            streak_days: summary.streak,
            learned_count: summary.learnedCount,
            favorite_count: summary.favoriteCount,
            download_count: summary.downloadCount,
          });
        }
      } catch {
        /* sessionStorage 不可用则跳过 */
      }
    }
  }, [summary]);

  // 周目标（本地持久化）。首帧用默认值，挂载后再读真实值，避免 hydration mismatch。
  const [weeklyGoal, setWeeklyGoalState] = useState<number>(WEEKLY_GOAL_DEFAULT);
  useEffect(() => {
    setWeeklyGoalState(getWeeklyGoal());
  }, []);
  const changeGoal = (n: number) => {
    setWeeklyGoal(n);
    setWeeklyGoalState(n);
  };

  // —— 派生数据（都以 dash 为依赖：dash 随 store 快照变化）——
  // 以 dash 作为数据版本号
  const feed = useMemo(() => getActivityFeed(), [dash]);
  const gameStats = useMemo(() => getGameStats(), [dash]);
  const continueEntry = useMemo(() => getContinueEntry(), [dash]);
  const recommendations = useMemo(() => getRecommendations(3), [dash]);
  const weekProgress = useMemo(() => getWeekProgress(weeklyGoal), [dash, weeklyGoal]);
  const insights = useMemo(() => buildInsights(dash, weekProgress), [dash, weekProgress]);
  const milestones = useMemo(() => getStreakMilestones(summary.streak), [summary.streak]);
  const weekly = useMemo(() => getWeeklyActivity(8), [dash]);
  const typeCounts = useMemo(() => getTypeCounts(), [dash]);

  // 足迹筛选 + 展开
  const [kindFilter, setKindFilter] = useState<ActivityKind | 'all'>('all');
  const [feedOpen, setFeedOpen] = useState(false);
  const [favOpen, setFavOpen] = useState(false);
  const [doneOpen, setDoneOpen] = useState(false);
  const kindsPresent = useMemo(() => KIND_ORDER.filter((k) => feed.some((e) => e.kind === k)), [feed]);
  const filteredFeed = kindFilter === 'all' ? feed : feed.filter((e) => e.kind === kindFilter);
  const shownFeed = feedOpen ? filteredFeed : filteredFeed.slice(0, FEED_LIMIT);

  const isFresh = feed.length + favorites.length + completed.length + games.length + downloads.length + searches.length === 0;

  // 学习类型分布（读过 ∪ 收藏，按内容去重）
  const typeDist = useMemo<DonutDatum[]>(
    () =>
      Object.entries(typeCounts)
        .map(([k, v]) => ({
          label: TYPE_META[k] ? t(TYPE_META[k].label) : k,
          value: v,
          color: TYPE_META[k]?.color || '#94a3b8',
        }))
        .sort((a, b) => b.value - a.value),
    [typeCounts, t],
  );

  // 下载分类分布（颜色按分类名固定）
  const downloadDist = useMemo<DonutDatum[]>(() => {
    const counts: Record<string, number> = {};
    for (const d of downloads) {
      const rawC = d.category || t('my.uncategorized');
      const c = lang === 'zh-hant' && d.category ? hant(rawC) : rawC;
      counts[c] = (counts[c] || 0) + 1;
    }
    return Object.entries(counts)
      .map(([k, v]) => ({ label: k, value: v, color: stableColor(k) }))
      .sort((a, b) => b.value - a.value);
  }, [downloads, t, lang]);

  // 成就分享文案
  const shareText = useMemo(() => {
    const bits: string[] = [];
    if (summary.streak > 0) bits.push(t('my.share.streak', { n: summary.streak }));
    if (games.length > 0) bits.push(t('my.share.games', { n: games.length }));
    return bits.length > 0 ? t('my.share.full', { bits: bits.join(lang === 'en' || lang === 'ko' ? ', ' : '、') }) : t('my.share.empty');
  }, [summary.streak, games.length, t, lang]);

  const nextMilestone = milestones.find((m) => m.isNext);
  const weekRemain = Math.max(0, weekProgress.goal - weekProgress.done);

  return (
    <>
      <PageMeta title={t('my.metaTitle')} description={t('my.metaDesc')} canonical="https://planetgis.cn/my" />
      <Breadcrumb items={[{ label: t('nav.home'), path: '/' }, { label: t('my.breadcrumb') }]} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12">
          {/* Hero */}
          <header className="mb-8 md:mb-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-end gap-3">
                  <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{t('my.h1')}</h1>
                  <div className="flex-1 h-[2px] bg-gradient-to-r from-primary/50 to-transparent mb-2 hidden sm:block" />
                </div>
                <div className="mt-3 h-1 w-14 bg-primary rounded-full" />
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-xl">{t('my.heroDesc')}</p>
              </div>
              <span className="inline-flex items-center gap-2 shrink-0 rounded-full border border-border/60 bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {t('my.localBadge')}
              </span>
            </div>
          </header>

          {!mounted ? (
            <LoadingSkeleton />
          ) : isFresh ? (
            <OnboardingCard />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              {/* 左栏：先给「下一步做什么」，再给成绩，统计放最后 */}
              <div className="lg:col-span-8 space-y-8 min-w-0">
                {continueEntry && <ContinueCard entry={continueEntry} />}

                {/* 本周目标 + 连学里程碑 + 建议 */}
                <section className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10 p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="flex items-center gap-4 sm:flex-1 min-w-0">
                      <div className="shrink-0">
                        <DonutChart
                          data={[
                            { label: t('my.weekGoal'), value: weekProgress.done, color: '#0891b2' },
                            { label: '', value: weekRemain, color: 'transparent' },
                          ]}
                          size={78}
                          thickness={9}
                          centerValue={`${weekProgress.done}/${weekProgress.goal}`}
                          centerLabel={t('my.weekCenter')}
                          ariaLabel={t('my.weekDone', { done: weekProgress.done, goal: weekProgress.goal })}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm font-semibold">
                          <Target className="w-4 h-4 text-primary" /> {t('my.weekGoal')}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                          {t('my.weekDone', { done: weekProgress.done, goal: weekProgress.goal })}
                          {weekRemain === 0
                            ? t('my.week.reached')
                            : weekProgress.onTrack
                              ? t('my.week.behind', { n: weekRemain, d: weekProgress.daysLeft })
                              : t('my.week.missed')}
                        </p>
                        <div className="mt-2 flex items-center gap-1" role="group" aria-label={t('my.weekGoal')}>
                          {WEEKLY_GOAL_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => changeGoal(opt)}
                              aria-pressed={opt === weeklyGoal}
                              className={`text-xs rounded-full px-2 py-0.5 border transition-colors ${
                                opt === weeklyGoal
                                  ? 'bg-primary text-white border-primary'
                                  : 'border-border/60 text-muted-foreground hover:border-primary/40'
                              }`}
                            >
                              {t('my.days', { n: opt })}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="sm:w-[46%] sm:border-l sm:border-border/50 sm:pl-5">
                      <div className="flex items-center gap-2 text-sm font-semibold mb-2.5">
                        <Award className="w-4 h-4 text-amber-500" /> {t('my.milestones')}
                      </div>
                      <div className="flex items-center justify-between gap-1">
                        {milestones.map((m) => (
                          <div key={m.days} className="flex-1 text-center">
                            <div
                              className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                                m.reached
                                  ? 'bg-primary text-white'
                                  : m.isNext
                                    ? 'bg-amber-500/15 text-amber-600 ring-2 ring-amber-500/40'
                                    : 'bg-muted text-muted-foreground'
                              }`}
                            >
                              {m.reached ? <CheckCircle2 className="w-4 h-4" /> : m.days}
                            </div>
                            <div className="mt-1 text-[10px] text-muted-foreground leading-tight">
                              {t(`my.ms.${m.days}` as DictKey)}
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">
                        {summary.streak === 0
                          ? t('my.streak.zero')
                          : nextMilestone
                            ? t('my.streak.next', {
                                s: summary.streak,
                                n: nextMilestone.days - summary.streak,
                                label: t(`my.ms.${nextMilestone.days}` as DictKey),
                              })
                            : t('my.streak.all', { s: summary.streak })}
                      </p>
                    </div>
                  </div>

                  {insights.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <div className="flex items-center gap-2 text-sm font-semibold mb-2">
                        <Lightbulb className="w-4 h-4 text-primary" /> {t('my.insights')}
                      </div>
                      <ul className="space-y-1.5 text-sm text-muted-foreground leading-relaxed">
                        {insights.map((ins) => (
                          <InsightRow key={ins.key} ins={ins} />
                        ))}
                      </ul>
                    </div>
                  )}
                </section>

                {/* 为你推荐 */}
                {recommendations.length > 0 && (
                  <section>
                    <SectionLabel className="mb-4">{t('my.recommend')}</SectionLabel>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {recommendations.map((item, i) => (
                        <CardAnim key={item.slug} delay={i * 0.04}>
                          <RecommendationCard item={item} />
                        </CardAnim>
                      ))}
                    </div>
                  </section>
                )}

                {/* 我的成绩：按游戏归并，一游戏一卡 */}
                {gameStats.length > 0 ? (
                  <section id="section-scores" className="rounded-3xl bg-muted/30 border border-border/50 p-5 md:p-7 scroll-mt-24">
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <SectionLabel>{t('my.scores')}</SectionLabel>
                      <ShareButton title={t('my.shareTitle')} path="/my" contentType="achievement" text={shareText} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {gameStats.map((st, i) => (
                        <CardAnim key={st.key} delay={i * 0.04}>
                          <GameCard st={st} />
                        </CardAnim>
                      ))}
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">{t('my.scoresNote')}</p>
                  </section>
                ) : (
                  <section>
                    <SectionLabel className="mb-4">{t('my.scores')}</SectionLabel>
                    <EmptyHint text={t('my.scoresEmpty')} to="/games" cta={t('my.scoresCta')} />
                  </section>
                )}

                {/* 数据统计：默认折叠，想看再展开 */}
                <details id="section-stats" className="group/stats rounded-2xl border border-border/50 bg-muted/20 scroll-mt-24">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-5 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      <BarChart3 className="w-4 h-4 text-primary" /> {t('my.stats')}
                      <span className="font-normal text-xs text-muted-foreground hidden sm:inline">{t('my.statsHint')}</span>
                    </span>
                    <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform group-open/stats:rotate-180" />
                  </summary>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-5 pb-5">
                    <div className="rounded-2xl border border-border/50 bg-background/50 p-5">
                      <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
                        <PieChart className="w-4 h-4 text-primary" /> {t('my.typeDist')}
                      </h3>
                      {typeDist.length > 0 ? (
                        <div className="flex items-center gap-4">
                          <DonutChart data={typeDist} size={120} centerLabel={t('my.total')} ariaLabel={t('my.typeDist')} />
                          <div className="min-w-0 flex-1">
                            <ChartLegend data={typeDist} />
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">{t('my.typeDistEmpty')}</p>
                      )}
                    </div>
                    <div className="rounded-2xl border border-border/50 bg-background/50 p-5">
                      <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
                        <PieChart className="w-4 h-4 text-primary" /> {t('my.downloadDist')}
                      </h3>
                      {downloadDist.length > 0 ? (
                        <div className="flex items-center gap-4">
                          <DonutChart data={downloadDist} size={120} centerLabel={t('my.total')} ariaLabel={t('my.downloadDist')} />
                          <div className="min-w-0 flex-1">
                            <ChartLegend data={downloadDist} />
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">{t('my.downloadDistEmpty')}</p>
                      )}
                    </div>
                    <div className="md:col-span-2 rounded-2xl border border-border/50 bg-background/50 p-5">
                      <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-primary" /> {t('my.weeklyActive')}
                      </h3>
                      <BarChart data={weekly} max={7} ariaLabel={t('my.weeklyActive')} />
                    </div>
                  </div>
                </details>
              </div>

              {/* 右栏：一条可筛选的足迹时间线 + 收藏 / 已学完 */}
              <aside className="lg:col-span-4 space-y-8 min-w-0">
                <section id="section-activity" className="scroll-mt-24">
                  <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" /> {t('my.activity')}
                    <span className="text-xs font-normal text-muted-foreground tabular-nums">{feed.length}</span>
                  </h3>
                  {kindsPresent.length > 1 && (
                    <div className="mb-3 flex flex-wrap gap-1.5" role="group" aria-label={t('my.activity')}>
                      {(['all', ...kindsPresent] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          aria-pressed={kindFilter === k}
                          onClick={() => {
                            setKindFilter(k);
                            setFeedOpen(false);
                          }}
                          className={`text-xs rounded-full px-2.5 py-0.5 border transition-colors ${
                            kindFilter === k
                              ? 'bg-primary text-white border-primary'
                              : 'border-border/60 text-muted-foreground hover:border-primary/40'
                          }`}
                        >
                          {k === 'all' ? t('my.filter.all') : t(`my.kind.${k}` as DictKey)}
                        </button>
                      ))}
                    </div>
                  )}
                  {filteredFeed.length > 0 ? (
                    <div className="space-y-2">
                      {shownFeed.map((entry) => (
                        <ActivityRow key={entry.id} entry={entry} />
                      ))}
                    </div>
                  ) : (
                    <EmptyHint text={t('my.activityEmpty')} to="/learn" cta={t('my.onboard.browse')} />
                  )}
                  <ExpandToggle total={filteredFeed.length} limit={FEED_LIMIT} open={feedOpen} onToggle={() => setFeedOpen((v) => !v)} />
                </section>

                <section id="section-favorites" className="scroll-mt-24">
                  <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-500" /> {t('my.favorites')}
                    <span className="text-xs font-normal text-muted-foreground tabular-nums">{favorites.length || ''}</span>
                  </h3>
                  {favorites.length > 0 ? (
                    <div className="space-y-2">
                      {(favOpen ? favorites : favorites.slice(0, LIST_LIMIT)).map((entry) => (
                        <ContentRow key={entry.key} entry={entry} />
                      ))}
                    </div>
                  ) : (
                    <EmptyHint text={t('my.favoritesEmpty')} />
                  )}
                  <ExpandToggle total={favorites.length} limit={LIST_LIMIT} open={favOpen} onToggle={() => setFavOpen((v) => !v)} />
                </section>

                {completed.length > 0 && (
                  <section id="section-completed" className="scroll-mt-24">
                    <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {t('my.completedCourses')}
                      <span className="text-xs font-normal text-muted-foreground tabular-nums">{completed.length}</span>
                    </h3>
                    <div className="space-y-2">
                      {(doneOpen ? completed : completed.slice(0, LIST_LIMIT)).map((entry) => (
                        <ContentRow key={entry.key} entry={entry} />
                      ))}
                    </div>
                    <ExpandToggle total={completed.length} limit={LIST_LIMIT} open={doneOpen} onToggle={() => setDoneOpen((v) => !v)} />
                  </section>
                )}
              </aside>
            </div>
          )}

          <DataPanel />
        </div>
      </div>
    </>
  );
};

export default MyLearning;
