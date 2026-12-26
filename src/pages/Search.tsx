import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, ArrowRight, Flame, LayoutGrid, List, Calendar } from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import CoverImage from '@/components/common/CoverImage';
import AccessBadge from '@/components/common/AccessBadge';
import { Input } from '@/components/ui/input';
import { getAllItems, searchAll, TYPE_BASE, type SearchHit } from '@/lib/knowledge';
import { localizedPool, localizedView, type ContentType, type ContentItem } from '@/lib/content';
import type { FullTextHit } from '@/lib/fulltext';
import { isContentLang } from '@/i18n/config';
import { lessons, lessonPath, seriesOf, series, type Lesson } from '@/classroom/catalog';
import { useClassText } from '@/classroom/progress';
import { toSimp } from '@/lib/hant';
import { useSearchTracking } from '@/hooks/use-search-tracking';
import { useI18n, type DictKey } from '@/i18n/LocaleContext';
import { FACET_ALL, localizeLabel } from '@/i18n/labels';

// 板块展示顺序：互动地图与知识库是搜索主力，资料下载量最大，工具/作品/文章殿后。
type SearchType = ContentType | 'classroom';
type LessonResult = { type: 'classroom'; lesson: Lesson };
const TYPE_ORDER: SearchType[] = ['map', 'learn', 'classroom', 'resource', 'game', 'tool', 'work', 'article'];

// 板块名的词典 key（复用导航与 meta 的既有文案，不另起一套译名）。
const TYPE_LABEL_KEY: Record<SearchType, DictKey> = {
  classroom: 'nav.classroom',
  map: 'nav.maps',
  game: 'nav.games',
  learn: 'nav.learn',
  resource: 'nav.downloads',
  tool: 'nav.tools',
  work: 'nav.works',
  article: 'search.type.article',
};

// 分组模式每组先展示 8 条（4 列网格两行）；单板块模式每次「显示更多」追加 24 条。
const GROUP_PREVIEW = 8;
const TYPE_PAGE = 24;

// 浏览量格式化：1200 -> 1.2k（与列表页一致）
const fmtHeat = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n);

/**
 * 紧凑搜索结果卡：只做「认脸 + 点击」——小封面、两行标题、板块/日期/热度一行元信息。
 * 不渲染导语/字数/标签：搜索结果区的任务是快速定位，详情留给详情页
 *（2026-12 板牙反馈：原 KnowledgeCard 信息密度过高，一屏只能看到 3~4 条结果）。
 * view=list 时换成横排：左小图 + 标题 + 单行摘要，密度更高。
 */
const ResultCard: React.FC<{ item: ContentItem; view: 'grid' | 'list'; typeLabel: string }> = ({
  item,
  view,
  typeLabel,
}) => {
  const { lang } = useI18n();
  const { view: v } = localizedView(item, lang);
  const base = TYPE_BASE[item.type];
  // 资料下载的封面是书籍/文档，竖屏比例（与下载页卡片的 aspect-[3/4] 一致）；
  // 其余类型（地图/文章截图）保持横版。
  const isPortrait = item.type === 'resource';
  // 分类与板块同名时（互动地图 / 地理游戏的 category 就是板块名）不再重复显示
  const catLabel = v.category ? localizeLabel(v.category, lang) : '';
  const showCat = catLabel && catLabel !== typeLabel;
  const meta = (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
      <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 font-medium text-primary">{typeLabel}</span>
      {showCat && <span className="truncate">{catLabel}</span>}
      {v.date && <span className="hidden sm:inline shrink-0 tabular-nums">{v.date}</span>}
      {(v.heat || 0) > 0 && (
        <span className="ml-auto inline-flex shrink-0 items-center gap-0.5 text-orange-500">
          <Flame className="w-3 h-3" />
          {fmtHeat(v.heat!)}
        </span>
      )}
    </div>
  );

  if (view === 'list') {
    // 资料下载用下载页同款卡片：徽标行（分类/访问/格式）+ 两行标题 + 两行摘要 + 底部元信息，
    // 用户在两个页面看到的是同一种卡片（2026-12 板牙：列表模式应与 /downloads 的卡片一致）。
    if (isPortrait) {
      return (
        <Link
          to={`/${base}/${item.slug}`}
          className="group flex h-full gap-3 rounded-xl border border-border bg-background p-2.5 transition-all duration-300 hover:border-primary/40 hover:shadow-md"
        >
          {item.cover ? (
            <div className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:w-28">
              <CoverImage
                cover={v.cover}
                title={v.title}
                lazy
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          ) : (
            <div
              className="relative flex aspect-[3/4] w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-primary/15 via-primary/5 to-secondary/10 sm:w-28"
              aria-hidden
            >
              <span className="line-clamp-3 px-4 text-center font-serif text-2xl font-bold leading-tight text-primary/70">
                {v.title}
              </span>
            </div>
          )}
          <div className="flex min-w-0 flex-1 flex-col py-0.5">
            <div className="mb-1.5 flex min-h-[1.375rem] flex-wrap items-center gap-2">
              {v.category && (
                <span className="shrink-0 whitespace-nowrap rounded-full bg-foreground/80 px-2 py-0.5 text-xs font-medium text-background">
                  {catLabel}
                </span>
              )}
              <AccessBadge item={item} />
              {v.format && (
                <span
                  title={v.format}
                  className="hidden shrink-0 whitespace-nowrap rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary sm:inline-block"
                >
                  {v.format}
                </span>
              )}
            </div>
            <h3 className="line-clamp-2 min-h-[2.5rem] font-serif text-sm font-semibold leading-snug transition-colors group-hover:text-primary">
              {v.title}
            </h3>
            {(v.summary || v.lead) && (
              <p className="mt-1.5 line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed text-muted-foreground">
                {v.summary || v.lead}
              </p>
            )}
            <div className="mt-auto flex items-center gap-3 pt-2 text-xs text-muted-foreground">
              {v.date && (
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap">
                  <Calendar className="w-3.5 h-3.5" />
                  {v.date}
                </span>
              )}
              {item.size && <span className="shrink-0 whitespace-nowrap">· {item.size}</span>}
              {(v.heat || 0) > 0 && (
                <span className="ml-auto inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-orange-500">
                  <Flame className="w-3.5 h-3.5" />
                  {fmtHeat(v.heat!)}
                </span>
              )}
            </div>
          </div>
        </Link>
      );
    }
    return (
      <Link
        to={`/${base}/${item.slug}`}
        className="group flex items-center gap-3 rounded-lg border border-border bg-background p-2 transition-all hover:border-primary/40 hover:shadow-md"
      >
        {/* 列表小图统一常规宽度，只按类型分横竖比例：资料竖版书封（3:4），其余横版 16:10 */}
        <div
          className={`hidden sm:block w-28 shrink-0 overflow-hidden rounded-md bg-muted self-start ${
            isPortrait ? 'aspect-[3/4]' : 'aspect-[16/10]'
          }`}
        >
          <CoverImage cover={v.cover} title={v.title} lazy className="h-full w-full object-cover" />
        </div>
        {/* 竖版封面比文字区高，行容器 items-center 会把文字顶到垂直居中、上下留白，
            所以文字区显式 self-start 与封面顶部对齐（箭头仍由行容器居中） */}
        <div className="min-w-0 flex-1 self-start">
          {meta}
          <h3 className="mt-1 truncate text-sm font-semibold leading-snug group-hover:text-primary transition-colors">
            {v.title}
          </h3>
          {(v.summary || v.lead) && (
            <p className="mt-0.5 truncate text-xs text-muted-foreground">{v.summary || v.lead}</p>
          )}
        </div>
        <ArrowRight className="w-4 h-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
    );
  }

  return (
    <Link
      to={`/${base}/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-background transition-all hover:border-primary/40 hover:shadow-md"
    >
      <div className={`overflow-hidden bg-muted ${isPortrait ? 'aspect-[3/4]' : 'aspect-[16/9]'}`}>
        <CoverImage
          cover={v.cover}
          title={v.title}
          lazy
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-1.5 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold leading-snug group-hover:text-primary transition-colors">
          {v.title}
        </h3>
        {meta}
      </div>
    </Link>
  );
};

/**
 * 全站搜索页（/search?q=…）。
 *
 * 为什么需要它：过去全站唯一的搜索入口（首页侧栏 / 404 页）都写死跳 /learn?q=，
 * 而 searchAll 的语料池又漏掉了资料下载——等于全站只有知识库可搜。
 * 这里按「跨类型统一语料 + 按板块分组」组织结果：
 * - 语料 = getAllItems()（地图/游戏/知识库/资料下载/工具/作品），英文站走 englishPool；
 * - 打分沿用 searchAll（标题 > 摘要 > 标签 > 导语），结果按板块分组、组内保持相关度序；
 * - 顶部 chip 可收窄到单一板块，等价于原各列表页的「板块内搜索」的统一入口。
 *
 * SEO：本页是纯交互页（裸 /search 没有有意义的内容），prerender 输出 noindex, follow
 * 且不进 sitemap（见 site-routes.mjs / gen-sitemap.mjs 的同名规则）。?q= 不参与文件映射，
 * 搜索结果只在客户端渲染——这与列表页搜索的既有口径一致。
 */
const Search: React.FC = () => {
  const { lang, t } = useI18n();
  const tr = useClassText();
  const [searchParams, setSearchParams] = useSearchParams();
  // /search 的预渲染首屏没有查询串。接管同一份 DOM 后，再由下面的 URL 同步逻辑读取课程等关键词。
  const [query, setQuery] = useState('');
  const [activeType, setActiveType] = useState<string>(FACET_ALL);
  const [shown, setShown] = useState(TYPE_PAGE);
  const inputRef = useRef<HTMLInputElement>(null);

  // GA4 + 本地搜索历史：与列表页同一套防抖/去重埋点，context 用 'search'
  useSearchTracking(query, 'search');

  // URL → 输入框：从首页侧栏 / 404 / 我的学习 等带 ?q= 深链进入，或浏览器前进后退
  useEffect(() => {
    const q = searchParams.get('q') || '';
    setQuery((cur) => (cur === q ? cur : q));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // 输入框 → URL：防抖 600ms 后写回 ?q=（replace，不刷屏历史），便于分享与回跳
  useEffect(() => {
    const handle = setTimeout(() => {
      const cur = searchParams.get('q') || '';
      const next = query.trim();
      if (cur === next) return;
      setSearchParams(next ? { q: next } : {}, { replace: true });
    }, 600);
    return () => clearTimeout(handle);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // 空关键词进入（如从导航栏搜索图标）时聚焦输入框，省一次点击
  useEffect(() => {
    if (!searchParams.get('q')) inputRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 语料池：英文站只搜有英文版的条目（卡片文字同样是英文视图），中文站全量。
  const pool = useMemo(() => localizedPool(lang, getAllItems()), [lang]);

  const q = query.trim();
  // 繁中站复用简中元数据索引与全文语料：查询词先折回简体再检索
  const qSearch = lang === 'zh-hant' ? toSimp(q) : q;
  const metaHits = useMemo(() => (qSearch ? searchAll(qSearch, pool) : []), [qSearch, pool]);

  // 标题等元数据同步显示。语料留在 Worker 内，只传回命中键和分数。
  const worker = useRef<Worker | null>(null);
  const request = useRef(0);
  const [result, setResult] = useState<{ lang: typeof lang; query: string; hits: FullTextHit[] }>();
  const ft = result?.lang === lang && result.query === qSearch ? result.hits : undefined;
  useEffect(() => () => {
    worker.current?.terminate();
    worker.current = null;
  }, []);
  useEffect(() => {
    if (!qSearch) return;
    const id = ++request.current;
    let active = true;
    const finish = (hits: FullTextHit[]) => {
      if (active) setResult({ lang, query: qSearch, hits });
    };
    const fallback = async () => {
      worker.current?.terminate();
      worker.current = null;
      try {
        const { loadFullText, scanFullText } = await import('@/lib/fulltext');
        const corpus = await loadFullText(lang);
        if (active) finish(scanFullText(corpus, qSearch));
      } catch {
        finish([]);
      }
    };
    try {
      const w = worker.current ??= new Worker(new URL('../lib/fulltext.worker.ts', import.meta.url), { type: 'module' });
      w.onmessage = ({ data }) => {
        if (data.id === id) finish(data.hits);
      };
      w.onerror = fallback;
      w.postMessage({ id, lang, query: qSearch });
    } catch {
      void fallback();
    }
    return () => { active = false; };
  }, [lang, qSearch]);

  // 合并：元数据命中（标题/摘要/标签/导语，权重高）+ 全文命中（正文，权重低）。
  // 同一篇两边都命中时分数相加——它既是标题相关又有正文支撑，理应更靠前。
  const hits = useMemo((): SearchHit[] => {
    if (!q) return [];
    if (!ft?.length) return metaHits;
    const byKey = new Map<string, ContentItem>();
    for (const item of pool) byKey.set(`${item.type}:${item.slug}`, item);
    const merged = new Map<string, SearchHit>();
    for (const h of metaHits) merged.set(`${h.item.type}:${h.item.slug}`, { ...h });
    for (const f of ft) {
      const key = f.key;
      const existing = merged.get(key);
      if (existing) {
        existing.score += f.score;
      } else {
        const item = byKey.get(key);
        if (item) merged.set(key, { item, type: item.type, score: f.score });
      }
    }
    return Array.from(merged.values()).sort(
      (a, b) => b.score - a.score || (b.item.date || '').localeCompare(a.item.date || ''),
    );
  }, [q, metaHits, ft, pool]);

  // 按板块分组（组内保持 searchAll 的相关度排序）
  const byType = useMemo(() => {
    const m = new Map<SearchType, (ContentItem | LessonResult)[]>();
    // 互动课为独立路由，没有文章正文。检索题名、章节与知识点，不改全文打分。
    if (qSearch && !isContentLang(lang)) {
      const matches = lessons.filter(l => ['地理课堂', l.title, l.summary, l.topic, l.link, series[seriesOf(l)]]
        .some(text => text.includes(qSearch)));
      if (matches.length) m.set('classroom', matches.map(lesson => ({ type: 'classroom', lesson })));
    }
    for (const h of hits) {
      const arr = m.get(h.type) || [];
      arr.push(h.item);
      m.set(h.type, arr);
    }
    return m;
  }, [hits, qSearch, lang]);
  const resultCount = hits.length + (byType.get('classroom')?.length || 0);

  // chip 计数只统计有命中的板块；保持 TYPE_ORDER 顺序
  const typeCounts = TYPE_ORDER.filter((ty) => byType.has(ty)).map((ty) => ({
    type: ty,
    count: byType.get(ty)!.length,
  }));

  // 切换关键词或板块时重置「显示更多」进度
  useEffect(() => {
    setShown(TYPE_PAGE);
  }, [q, activeType]);

  // 搜索词变化后若当前板块已无命中，退回「全部」
  useEffect(() => {
    if (ft && activeType !== FACET_ALL && !byType.has(activeType as SearchType)) setActiveType(FACET_ALL);
  }, [byType, activeType, ft]);

  // 空关键词的落地内容：全站热度最高的条目，让裸 /search 不是空壳。
  // 按封面比例拆成两组：资料下载是竖版书封（3:4），其余是横版截图（16:9）。
  // 混在一个网格里时列宽相同、卡片高矮参差，视觉上很杂乱（2026-12 板牙反馈），
  // 所以各用各的列数：横版 4 列，竖版 6 列（与搜索结果里资料板块的密集网格同口径）。
  const [hotType, setHotType] = useState<ContentType | null>(null);
  const hotGroups = useMemo(() => {
    const sorted = pool.filter((i) => !hotType || i.type === hotType).sort((a, b) => (b.heat || 0) - (a.heat || 0));
    return {
      landscape: sorted.filter((i) => i.type !== 'resource').slice(0, 8),
      portrait: sorted.filter((i) => i.type === 'resource').slice(0, 6),
    };
  }, [pool, hotType]);

  const pickType = (ty: string) => setActiveType(ty);

  // 视图切换：网格（紧凑卡片）/ 列表（横排高密度）。默认网格——有封面更好认。
  const [view, setView] = useState<'grid' | 'list'>('grid');

  // 结果渲染：网格紧凑卡 / 列表横排。
  // 网格列数按内容类型分档：资料的竖屏书封窄，一行放得下 6 个（桌面 xl）；
  // 其余类型横版封面宽，4 列。列表模式不分类型，统一横排。
  const renderItems = (arr: (ContentItem | LessonResult)[], dense = false) => (
    <div
      className={
        view === 'grid'
          ? dense
            ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3'
            : 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4'
          : 'flex flex-col gap-2'
      }
    >
      {arr.map((item) => item.type === 'classroom' ? (
        <Link key={item.lesson.slug} to={lessonPath(item.lesson)} className="rounded-xl border bg-card p-4 hover:border-primary/60">
          <span className="text-xs font-medium text-primary">{t('nav.classroom')} · {tr(item.lesson.topic)}</span>
          <h3 className="my-2 text-sm font-bold">{tr(item.lesson.title)}</h3>
          <p className="text-sm text-muted-foreground">{tr(item.lesson.summary)}</p>
        </Link>
      ) : (
        <ResultCard key={`${item.type}:${item.slug}`} item={item} view={view} typeLabel={t(TYPE_LABEL_KEY[item.type])} />
      ))}
    </div>
  );

  return (
    <>
      <PageMeta title={`${t('search.title')} - ${t('brand.name')}`} description={t('search.metaDesc')} />
      <Breadcrumb />
      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          {/* 页面标题视觉上不渲染——面包屑已表达位置，标题与搜索框并排只会重复。
              但仍要保留一个对屏幕阅读器可见的 <h1>：PageMeta 的 <title> 不等于页面里的
              主标题，缺了 h1 会让无障碍大纲与搜索引擎的标题层级判断都缺一级。 */}
          <h1 className="sr-only">{t('search.title')}</h1>

          {/* 搜索框：边输边搜（与列表页一致），600ms 防抖写回 URL */}
          <div className="relative max-w-2xl mb-6">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('search.placeholder')}
              className="pl-11 h-12 rounded-full text-base"
              aria-label={t('common.search')}
            />
          </div>

          {!q ? (
            /* 空关键词：热门内容导览，兼作裸 /search 的预渲染内容 */
            <section>
              <div className="flex items-center gap-2 mb-5">
                <Flame className="w-4 h-4 text-orange-500" />
                <h2 className="text-lg font-semibold">{t('search.trending')}</h2>
              </div>
              <div className="mb-5 flex flex-wrap gap-2">
                {[null, ...TYPE_ORDER.filter((ty): ty is ContentType => ty !== 'classroom' && pool.some((item) => item.type === ty))].map((ty) => (
                  <button key={ty ?? 'all'} type="button" aria-pressed={hotType === ty} onClick={() => setHotType(ty)}
                    className="rounded-full border px-3 py-2 text-sm aria-pressed:bg-primary aria-pressed:text-primary-foreground">
                    {ty ? t(TYPE_LABEL_KEY[ty]) : t('common.all')}
                  </button>
                ))}
              </div>
              {hotGroups.landscape.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {hotGroups.landscape.map((item) => (
                    <ResultCard key={`${item.type}:${item.slug}`} item={item} view="grid" typeLabel={t(TYPE_LABEL_KEY[item.type])} />
                  ))}
                </div>
              )}
              {hotGroups.portrait.length > 0 && (
                <div className={hotGroups.landscape.length > 0 ? 'mt-8' : ''}>
                  <h3 className="mb-4 text-sm font-medium text-muted-foreground">{t('search.hotDownloads')}</h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 xl:grid-cols-6 gap-3">
                    {hotGroups.portrait.map((item) => (
                      <ResultCard key={`${item.type}:${item.slug}`} item={item} view="grid" typeLabel={t(TYPE_LABEL_KEY[item.type])} />
                    ))}
                  </div>
                </div>
              )}
            </section>
          ) : resultCount === 0 ? (
            <div className="py-16 text-center">
              <p role="status" className="text-muted-foreground">{ft ? t('search.empty', { q }) : t('common.loading')}</p>
            </div>
          ) : (
            <>
              {/* 板块 chips：计数恒等于该板块命中数 */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => pickType(FACET_ALL)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    activeType === FACET_ALL
                      ? 'bg-primary text-white'
                      : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {t('common.all')} <span className="ml-1 text-xs opacity-70">{resultCount}</span>
                </button>
                {typeCounts.map(({ type, count }) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => pickType(type)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      activeType === type
                        ? 'bg-primary text-white'
                        : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    {t(TYPE_LABEL_KEY[type])} <span className="ml-1 text-xs opacity-70">{count}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <p className="text-sm text-muted-foreground">{t('search.results', { n: resultCount, q })}</p>
                {/* 视图切换：与资料下载页同款分段控件 */}
                <div className="inline-flex h-9 shrink-0 items-center gap-0.5 rounded-lg border border-border bg-muted/40 p-1">
                  <button
                    type="button"
                    onClick={() => setView('grid')}
                    aria-label={t('list.viewGrid')}
                    aria-pressed={view === 'grid'}
                    title={t('list.viewGrid')}
                    className={`inline-flex h-7 w-8 items-center justify-center rounded-md transition-colors ${
                      view === 'grid'
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-background/70 hover:text-foreground'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('list')}
                    aria-label={t('list.viewList')}
                    aria-pressed={view === 'list'}
                    title={t('list.viewList')}
                    className={`inline-flex h-7 w-8 items-center justify-center rounded-md transition-colors ${
                      view === 'list'
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-background/70 hover:text-foreground'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {activeType === FACET_ALL ? (
                /* 分组模式：每个板块前 8 条 + 「查看全部」切到单板块视图 */
                TYPE_ORDER.filter((ty) => byType.has(ty)).map((ty) => {
                  const arr = byType.get(ty)!;
                  return (
                    <section key={ty} className="mb-10">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-semibold">
                          {t(TYPE_LABEL_KEY[ty])}
                          <span className="ml-2 text-sm font-normal text-muted-foreground">{arr.length}</span>
                        </h2>
                        {arr.length > GROUP_PREVIEW && (
                          <button
                            type="button"
                            onClick={() => pickType(ty)}
                            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all"
                          >
                            {t('search.viewAllInType', { n: arr.length })} <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      {renderItems(arr.slice(0, GROUP_PREVIEW), ty === 'resource')}
                    </section>
                  );
                })
              ) : (
                /* 单板块模式：拍平展示，「显示更多」按 24 条追加 */
                (() => {
                  const arr = byType.get(activeType as SearchType) || [];
                  const visible = arr.slice(0, shown);
                  return (
                    <section>
                      {renderItems(visible, activeType === 'resource')}
                      {arr.length > shown && (
                        <div className="mt-8 text-center">
                          <button
                            type="button"
                            onClick={() => setShown((s) => s + TYPE_PAGE)}
                            className="px-5 py-2 rounded-full text-sm font-medium border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                          >
                            {t('search.showMore')}（{visible.length}/{arr.length}）
                          </button>
                        </div>
                      )}
                      <div className="mt-6 text-center">
                        <Link
                          to={activeType === 'classroom' ? '/classroom' : `/${TYPE_BASE[activeType as ContentType]}`}
                          className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:gap-2 transition-all"
                        >
                          {t('search.browseBoard', { name: t(TYPE_LABEL_KEY[activeType as ContentType]) })}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </section>
                  );
                })()
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Search;
