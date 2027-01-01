import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import CoverImage from '@/components/common/CoverImage';
import { getItem, getRelated, getByType, localizeItem, localizedView, localizedPool, hasLocalizedContent, rewriteInternalLinks, BASE_PATH, type ContentType, type ContentItem } from '@/lib/content';
import { hant } from '@/lib/hant';
import { renderMarkdown, extractHeadings, extractFaq, extractSteps, type FaqEntry } from '@/lib/markdown';
import { buildContentKey } from '@/services/learningService';
import LearningTracker from '@/components/learning/LearningTracker';
import FavoriteButton from '@/components/learning/FavoriteButton';
import ShareButton from '@/components/common/ShareButton';
import RewardCallout from '@/components/common/RewardCallout';
import InlineSlot from '@/components/common/InlineSlot';
import { useJsonLd, localizeCanonical, AUTHOR, localizeAuthor } from '@/lib/seo';
import { useI18n, type LocaleValue } from '@/i18n/LocaleContext';
import { localizeLabel } from '@/i18n/labels';
import { HTML_LANG, isContentLang } from '@/i18n/config';
import { useImageLightbox, ImageLightbox } from '@/components/common/ImageLightbox';
import { useContentBody } from '@/hooks/useContentBody';
import NotFound from './NotFound';
import { ArrowLeft, ArrowRight, ExternalLink, BookOpen, Layers, Wrench, Gamepad2, FileText, Map } from 'lucide-react';
import { PageViewCount } from '@/lib/busuanzi';
import FactBox from '@/components/knowledge/FactBox';
import SeeAlso from '@/components/knowledge/SeeAlso';
import TableSearch from '@/components/knowledge/TableSearch';
import LazyTables from '@/components/knowledge/LazyTables';
import TocNav from '@/components/knowledge/TocNav';
import { getAllItems, crossBoardItems, buildInfobox, getSeeAlso, getReadingTime, getWordCount, getRelatedInBoard } from '@/lib/knowledge';
import type { VizMap } from '@/lib/vizmaps';

type Props =
  | { type: 'map'; viz: VizMap | undefined }
  | { type: Exclude<ContentType, 'map'>; viz?: never };

// 相关推荐卡片的分类图标，与【互动地图】【地理小游戏】卡片风格一致
const REL_ICON: Record<ContentType, React.ComponentType<{ className?: string }>> = {
  work: Layers,
  map: Map,
  game: Gamepad2,
  tool: Wrench,
  article: FileText,
  learn: BookOpen,
  resource: FileText,
};

const basePath: Record<ContentType, string> = { ...BASE_PATH };

/** 有「板块 footer」的 type：这些板块既有同板块互链，也有「打开本体 / 全部」入口 */
type BoardType = 'map' | 'game' | 'work' | 'tool';
const BOARD_TYPES = new Set<ContentType>(['map', 'game', 'work', 'tool']);

const LOGO = 'https://blogphoto.planetgis.cn/PicGo/2026-02-27-favicon-dec42c.png';

// 详情页底部「板块 footer」模块的文案配置：互动地图 / 地理小游戏 /
// 模拟实验（type:work）/ 地理小工具（type:tool）各一份，
// 板块名、按钮文案、入口路径按板块自适应。key 直接用 type，与文件夹一一对应。
// 文案走词典（中英各一套），allPath 是语言无关的站内路径。
interface SeriesFooterConfig {
  listTitle: string;
  ctaBadge: string;
  ctaDesc: string;
  primaryLabel: string;
  allLabel: string;
  allPath: string;
  prevLabel: string;
  nextLabel: string;
}

const SERIES_FOOTER: Record<'map' | 'game' | 'work' | 'tool', Omit<SeriesFooterConfig, 'listTitle' | 'ctaBadge' | 'ctaDesc' | 'primaryLabel' | 'allLabel' | 'prevLabel' | 'nextLabel'>> = {
  map: { allPath: '/maps' },
  game: { allPath: '/games' },
  work: { allPath: '/works' },
  tool: { allPath: '/tools' },
};

/** 按当前语言拼出板块 footer 配置（文案全部来自词典，纯函数便于测试） */
function buildSeriesCfg(t: LocaleValue['t'], board: BoardType): SeriesFooterConfig {
  const p = `detail.board.${board}` as 'detail.board.map';
  return {
    listTitle: t(`${p}.list` as 'detail.board.map.list'),
    ctaBadge: t(`${p}.badge` as 'detail.board.map.badge'),
    ctaDesc: t(`${p}.desc` as 'detail.board.map.desc'),
    primaryLabel: t(`${p}.open` as 'detail.board.map.open'),
    allLabel: t(`${p}.all` as 'detail.board.map.all'),
    allPath: SERIES_FOOTER[board].allPath,
    prevLabel: t(`${p}.prev` as 'detail.board.map.prev'),
    nextLabel: t(`${p}.next` as 'detail.board.map.next'),
  };
}

// 打开入口卡：标题 + 口号 + 主按钮（跳作品本体 link）/ 副按钮（跳系列汇总页）。
// 详情页开头与底部复用同一份，确保「打开/全部」入口在首屏和文末都出现。
function LaunchLink({ href, className, children }: React.PropsWithChildren<{ href: string; className: string }>) {
  // 静态实验室需完整加载自己的 HTML，不能交给 React Router。
  return href.startsWith('/') && !href.startsWith('/labs/') ? (
    <Link to={href} className={className}>{children}</Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
  );
}

const SeriesCtaCard: React.FC<{ cfg: SeriesFooterConfig; item: ContentItem }> = ({
  cfg,
  item,
}) => {
  if (!item.link) return null;
  const primaryButtonClass =
    'inline-flex items-center px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors';
  return (
    <div className="mt-6 p-4 md:p-5 rounded-2xl bg-primary/[0.06] border-2 border-primary/40 shadow-sm flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-base leading-snug">
          {item.title}
          <span className="text-primary/70 font-normal"> · {cfg.ctaBadge}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-1">{cfg.ctaDesc}</p>
      </div>
      <div className="flex items-center gap-2.5 shrink-0">
        <LaunchLink href={item.link} className={primaryButtonClass}>{cfg.primaryLabel}</LaunchLink>
        <Link
          to={cfg.allPath}
          className="inline-flex items-center px-4 py-2 rounded-lg border border-border bg-background font-medium text-sm hover:bg-muted transition-colors"
        >
          {cfg.allLabel}
        </Link>
      </div>
    </div>
  );
};

// 互动地图 / 地理小游戏详情页底部组合：相关推荐（列表式）+ 上一个/下一个。
// 「打开入口」卡统一放在正文中段（介绍之后、功能特点之前，见下方 splitAt），不再沉到文末。
// 相关推荐链接到同类型内容的介绍页（前缀取自 BASE_PATH），入口卡主按钮跳内容本体（frontmatter link）。
const SeriesFooterBlock: React.FC<{
  cfg: SeriesFooterConfig;
  item: ContentItem;
  siblings: ContentItem[];
  prev?: ContentItem;
  next?: ContentItem;
  /** 详情页所在路由前缀，取自 BASE_PATH：map→maps、game→games、tool→tools、work→works */
  base: string;
}> = ({ cfg, item, siblings, prev, next, base }) => {
  const { lang } = useI18n();
  // 相关推荐按「主题 → 地域范围 → 标签 → 标题词面」的相关度打分排序，
  // 不再取同系列前 N 个（那样每页推荐几乎一样）。
  const others = getRelatedInBoard(item, siblings, 4);
  return (
    <>
      {others.length > 0 && (
        <section className="mt-12 pt-8 border-t border-border/50">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="w-1 h-4 rounded-sm bg-primary" />
            {cfg.listTitle}
          </h2>
          <ul className="space-y-3">
            {others.map((r) => (
              <li key={r.slug} className="flex gap-2 text-[15px] leading-relaxed">
                <span className="text-muted-foreground select-none">•</span>
                <span className="min-w-0 block line-clamp-1">
                  <Link
                    to={`/${base}/${r.slug}`}
                    className="text-primary font-medium hover:underline"
                  >
                    {r.title}
                  </Link>
                  {r.topics && r.topics[0] && (
                    <span className="ml-2 px-1.5 py-0.5 rounded text-[11px] bg-muted text-muted-foreground align-middle">
                      {localizeLabel(r.topics[0], lang)}
                    </span>
                  )}
                  {r.summary && (
                    <span className="text-muted-foreground">：{r.summary}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(prev || next) && (
        <nav className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prev ? (
            <Link
              to={`/${base}/${prev.slug}`}
              className="group p-4 rounded-xl bg-muted/50 border border-border/60 hover:border-primary/30 transition-all"
            >
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <ArrowLeft className="w-3.5 h-3.5" />
                {cfg.prevLabel}
              </span>
              <span className="block mt-2 font-medium group-hover:text-primary transition-colors line-clamp-2">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next ? (
            <Link
              to={`/${base}/${next.slug}`}
              className="group p-4 rounded-xl bg-muted/50 border border-border/60 hover:border-primary/30 transition-all sm:text-right"
            >
              <span className="flex items-center gap-1 text-xs text-muted-foreground sm:justify-end">
                {cfg.nextLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="block mt-2 font-medium group-hover:text-primary transition-colors line-clamp-2">
                {next.title}
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
        </nav>
      )}
    </>
  );
};

// 文章 / 学习页的结构化数据：BlogPosting（文章）或 Article（学习）。
// 学习页不用 Course——Course 必须带 provider / offers 等字段，缺了会被判无效结构化数据。
// 携带 headline / author / datePublished / dateModified / image / keywords，并嵌入"地理"关键词，
// 帮助百度 / Google 理解页面主题，争取富媒体展示。独立组件以遵守 hooks 调用规则。
const ArticleJsonLd: React.FC<{ item: ContentItem; type: ContentType }> = ({ item, type }) => {
  const { t, lang } = useI18n();
  const brand = t('brand.name');
  const canonical = localizeCanonical(`https://planetgis.cn/${basePath[type]}/${item.slug}`, lang);
  const schema = {
    '@context': 'https://schema.org',
    '@type': type === 'learn' ? 'Article' : 'BlogPosting',
    headline: item.title,
    ...(item.summary ? { description: item.summary } : {}),
    ...(item.cover ? { image: [item.cover] } : {}),
    ...(item.date ? { datePublished: item.date, dateModified: item.updated || item.date } : {}),
    // abstract 的分隔符随语言：中文用全角分号，英文用 ASCII（takeaways 本身已按语言取）
    ...(item.takeaways?.length ? { abstract: item.takeaways.join(lang === 'en' || lang === 'ko' ? '; ' : '；') } : {}),
    author: localizeAuthor(lang),
    publisher: {
      '@type': 'Organization',
      name: brand,
      logo: { '@type': 'ImageObject', url: LOGO },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    keywords: Array.from(
      new Set([...(item.tags || []), item.category, lang === 'ja' ? '地理' : lang === 'ko' ? '지리' : lang === 'en' ? 'geography' : lang === 'zh-hant' ? hant('地理') : '地理'].filter(Boolean)),
    ).join(', '),
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
  };
  useJsonLd(schema);
  return null;
};

// FAQ 结构化数据（GEO）：把「常见问题」章节里的问答对输出为 FAQPage。
// 生成式引擎本质在回答「问题」，问答对被引用的概率远高于普通段落——
// 这是面向 AI 搜索引擎收益最高的结构化数据类型之一。
// 站内 works / tools 页普遍带有 FAQ 章节（原生 <details><summary>Q: …），
// 这里统一解析并注入，无需逐篇手写 schema。
// ⚠️ 注入器必须单独成组件、无条件调用 useJsonLd：正文是按篇懒加载的，站内跳转时
//    首渲染 body 为空（faqs=[] → 只调了 useMemo），正文到位后再渲染 faqs 非空又调
//    useJsonLd → 前后 Hooks 数量不一致 → React #310 抛错 → 整棵树卸载 → 页面全白。
//    早期把 `if (!faqs.length) return null` 写在 useJsonLd 之前，就是这个白屏的根因。
const FaqSchema: React.FC<{ faqs: FaqEntry[] }> = ({ faqs }) => {
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  });
  return null;
};

const FaqJsonLd: React.FC<{ item: ContentItem }> = ({ item }) => {
  const faqs = useMemo(() => extractFaq(item.body || ''), [item.body]);
  if (!faqs.length) return null;
  return <FaqSchema faqs={faqs} />;
};

// 互动地图的结构化数据：地图本体是 iframe 里跑的独立 Web 应用，
// 详情页只是它的介绍页。用 WebApplication 描述「这张图是什么、能做什么」，
// url 指向本体 /maps/<slug>/full，并声明免费、无需安装——
// 搜索引擎才会把它当可交互工具收录，而不是一篇普通图文。
// 与 ArticleJsonLd 一样，注入器单独成组件、无条件调用 useJsonLd（Hooks 规则）。
const MapJsonLd: React.FC<{ item: ContentItem; type: ContentType }> = ({ item, type }) => {
  const { t, lang } = useI18n();
  const brand = t('brand.name');
  const pageUrl = localizeCanonical(`https://planetgis.cn/${basePath[type]}/${item.slug}`, lang);
  const appUrl = localizeCanonical(`https://planetgis.cn/${basePath[type]}/${item.slug}/full`, lang);
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: item.title,
    ...(item.summary ? { description: item.summary } : {}),
    ...(item.cover ? { image: [item.cover] } : {}),
    url: appUrl,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and WebGL',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'CNY' },
    ...(item.date ? { datePublished: item.date, dateModified: item.date } : {}),
    author: { '@type': 'Organization', name: brand },
    publisher: {
      '@type': 'Organization',
      name: brand,
      logo: { '@type': 'ImageObject', url: LOGO },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    // tags 里通常已含「互动地图」等分类词，与 scope / category 去重后再拼
    keywords: Array.from(
      new Set([...(item.tags || []), item.scope, item.category, lang === 'ja' ? '地理' : lang === 'ko' ? '지리' : lang === 'en' ? 'geography' : lang === 'zh-hant' ? hant('地理') : '地理'].filter(Boolean)),
    ).join(', '),
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
  });
  return null;
};

// HowTo 结构化数据（GEO）：工具页的「使用教程」有序列表 → HowTo.step。
// 生成式引擎回答「怎么用 X 工具做 Y」时会优先引用带 Step 的页面。
const HowToSchema: React.FC<{ item: ContentItem; steps: string[] }> = ({ item, steps }) => {
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: item.title,
    ...(item.summary ? { description: item.summary } : {}),
    ...(item.cover ? { image: [item.cover] } : {}),
    totalTime: 'PT2M',
    step: steps.map((text, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: text.length > 40 ? text.slice(0, 39) + '…' : text,
      text,
    })),
  });
  return null;
};

const HowToJsonLd: React.FC<{ item: ContentItem; type: ContentType }> = ({ item, type }) => {
  // 仅工具页产出 HowTo：其正文有规范的「## 使用教程 + 有序列表」结构。
  const steps = useMemo(
    () => (type === 'tool' ? extractSteps(item.body || '') : []),
    [item.body, type],
  );
  if (!steps.length) return null;
  return <HowToSchema item={item} steps={steps} />;
};

export default function ContentDetail({ type, viz }: Props) {
  const { slug } = useParams();
  const { t, lang } = useI18n();
  const { lightbox, onImageClick, closeLightbox, navLightbox } = useImageLightbox();
  // 正文懒加载：首屏（hydration）前已由 main.tsx 预载，站内跳转时异步补载。
  // body 已按当前语言取（英文站下是 content/en/ 的正文，无英文版时为空）。
  const { body, loading } = useContentBody(type, slug);
  // /en 路由下用英文 frontmatter（title/summary/takeaways/tags…）覆盖中文同名字段、
  // 正文替换为英文版；无英文版或中文站下原样返回。结构性数据（日期、封面）两版共用。
  const rawItem = slug ? getItem(type, slug) : undefined;
  const item = rawItem ? { ...localizeItem(rawItem, lang, body), body } : undefined;
  // 英文站渲染时重写站内链接：指向已有英文版详情页的链接补 /en 前缀，
  // 让英文读者留在英文站（见 content.ts rewriteInternalLinksForEn）。
  const mdOpts =
    lang === 'zh'
      ? undefined
      : { preprocess: (md: string) => rewriteInternalLinks(md, lang), lang };
  // .md-body 容器：tableSearch 页的行级筛选作用域（见 components/knowledge/TableSearch）
  const bodyRef = useRef<HTMLDivElement>(null);
  // 外置大表（scripts/gen-table-data.mjs）加载完成后 +1，让 TableSearch 重跑当前查询。
  const [tablesVersion, setTablesVersion] = useState(0);
  const onTablesReady = useCallback(() => setTablesVersion((v) => v + 1), []);
  const tableDataKey = body.includes('data-lazy-table') && rawItem
    ? `${lang === 'en' || lang === 'ja' || lang === 'ko' ? lang : 'zh'}/${rawItem.slug}`
    : '';

  const explore = useMemo(() => {
    if (!rawItem) return [];
    const pool = getAllItems().filter((other) => !isContentLang(lang) || hasLocalizedContent(lang, other.type, other.slug));
    return crossBoardItems(rawItem, pool).map((other) => localizedView(other, lang).view);
  }, [rawItem, lang]);
  if (!item) return <NotFound />;

  const label = t(`detail.type.${type}` as const);
  const contentKey = buildContentKey(type, item.slug);
  // 多语言站的相关推荐 / 参见 / 同板块翻页都只在该语言池里挑，卡片已是该语言视图。
  const localePool = isContentLang(lang) ? localizedPool(lang, getByType(type)) : undefined;
  const related = getRelated(type, item.slug, 6, localePool).map((r) => localizedView(r, lang).view);
  const toc = type === 'article' || type === 'learn' ? extractHeadings(body) : [];
  const showAds = type === 'article' || type === 'learn' || type === 'map';
  const infobox = buildInfobox(item, t, lang, viz);
  const seeAlso = getSeeAlso(item, 5, localePool);
  const readingTime = type === 'article' || type === 'learn' ? getReadingTime(item) : 0;
  const wordCount = type === 'article' || type === 'learn' ? getWordCount(item) : 0;

  // 板块 footer 适用范围：互动地图 / 地理小游戏 / 模拟实验 / 地理小工具。
  // 哪些 type 有 footer 由 BOARD_TYPES 决定，同板块数据与上一个/下一个按各自 order 排序。
  const boardKey = BOARD_TYPES.has(type) ? (type as BoardType) : null;
  const launch = boardKey && (boardKey !== 'work' || item.link?.startsWith('/labs/')) ? item.link : undefined;
  const boardCfg = boardKey ? buildSeriesCfg(t, boardKey) : null;
  // 板块内条目同样按当前语言取展示视图（英文站有英文版就用英文标题/摘要）
  const boardSiblings = boardKey
    ? localizedPool(lang, getByType(boardKey)).map((b) => localizedView(b, lang).view)
    : [];
  const boardIdx = boardKey ? boardSiblings.findIndex((s) => s.slug === item.slug) : -1;
  const boardPrev = boardIdx > 0 ? boardSiblings[boardIdx - 1] : undefined;
  const boardNext =
    boardIdx >= 0 && boardIdx < boardSiblings.length - 1 ? boardSiblings[boardIdx + 1] : undefined;
  // 互链前缀与 type 一一对应（map→maps、game→games、tool→tools、work→works），统一取自 BASE_PATH
  const boardBase = BASE_PATH[type];
  // 系列作品正文中，把「打开/全部」入口卡插在「介绍」与「功能特点」两个小节之间。
  // 部分作品正文没有「功能特点」小节（如奥斯卡最佳外语片图），此时退到第一个 H2，
  // 让入口卡仍落在介绍段之后的正文开头，而不是沉到全文末尾。
  // 中英正文的小节标题不同（功能特点 / Features），两套标记都试；
  // 都没有时退到第一个 H2，保证入口卡仍落在介绍段之后。
  const splitMarks =
    isContentLang(lang)
      ? ['\n## Features', '\n## What It Is', '\n## 機能', '\n## 기능', '\n## 特点', '\n## 特點']
      : lang === 'zh-hant'
        ? [hant('\n## 功能特点'), '\n## 功能特點']
        : ['\n## 功能特点'];
  let splitAt = -1;
  for (const mark of splitMarks) {
    splitAt = body.indexOf(mark);
    if (splitAt >= 0) break;
  }
  if (splitAt < 0) splitAt = body.indexOf('\n## ');
  const bodyBefore = splitAt >= 0 ? body.slice(0, splitAt) : body;
  const bodyAfter = splitAt >= 0 ? body.slice(splitAt) : '';

  return (
    <>
      {/* 面包屑统一用通用 Breadcrumb 组件，与列表页 / 资料下载详情页放在同一位置
          （页面左侧、pt-20）。原先它写在 article 内，会被 reading-column 的
          42rem 窄栏居中，从列表页点进详情时路径条会明显右移，看着像"跳位"。 */}
      <Breadcrumb
        items={[
          { label: t('nav.home'), path: '/' },
          { label, path: `/${basePath[type]}` },
          { label: item.title },
        ]}
      />
      {/* 容器宽度与「资料下载」详情页保持一致：max-w-7xl + px-4 md:px-8 */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4 pb-12 md:pb-16">
      <LearningTracker contentKey={contentKey} />
      {/* 不设 lg:items-start：aside 需被拉满整行高度，内层 sticky 才有行程（侧栏吸顶见下） */}
      <div className="lg:grid lg:grid-cols-[1fr_240px] lg:gap-12">
        <article className="min-w-0 mx-auto reading-column w-full self-start">
      <PageMeta
        title={item.title}
        description={item.summary || item.title}
        canonical={`https://planetgis.cn/${basePath[type]}/${item.slug}`}
        image={item.cover}
        type={type === 'article' || type === 'learn' ? 'article' : 'website'}
        keywords={
          type === 'article' || type === 'learn'
            ? Array.from(new Set([...(item.tags || []), item.category].filter(Boolean) as string[])).slice(0, 10)
            : undefined
        }
        publishedTime={type === 'article' || type === 'learn' ? item.date : undefined}
        modifiedTime={type === 'article' || type === 'learn' ? (item.updated || item.date) : undefined}
      />

      {type === 'article' || type === 'learn' ? (
        <ArticleJsonLd item={item} type={type} />
      ) : null}

      {/* 互动地图详情页：WebApplication 描述本体应用，指向 /full 交互入口 */}
      {type === 'map' ? <MapJsonLd item={item} type={type} /> : null}

      {/* 互动地图 / 小工具等带有 FAQ 章节的页面，输出 FAQPage 结构化数据 */}
      <FaqJsonLd item={item} />

      {/* 工具页的「使用教程」输出 HowTo，供 AI 引擎引用操作步骤 */}
      <HowToJsonLd item={item} type={type} />

      <header className="mb-8">
        <p className="kicker mb-3">
          {item.subject ? item.subject : (item.category || label)}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight tracking-tight">{item.title}</h1>
        <div className="byline flex flex-wrap items-center gap-x-3 gap-y-1">
          {type === 'article' || type === 'learn' ? (
            <span>
              <Link to="/about" rel="author" className="hover:text-primary">{AUTHOR.name}</Link>
              <span className="opacity-60"> · {t('brand.name')}</span>
            </span>
          ) : (
            <span>{t('brand.name')}</span>
          )}
          {item.date && (<><span className="meta-dot" aria-hidden="true" /><span>{item.date}</span></>)}
          {item.updated && item.updated !== item.date && (
            <><span className="meta-dot" aria-hidden="true" /><span>{t('detail.updatedAt', { d: item.updated })}</span></>
          )}
          {(type === 'article' || type === 'learn') && (
            <><span className="meta-dot" aria-hidden="true" /><span>{t('detail.minRead', { n: readingTime })}</span><span className="meta-dot" aria-hidden="true" /><span>{t('card.chars', { n: wordCount })}</span></>
          )}
          <span className="meta-dot" aria-hidden="true" />
          <PageViewCount className="inline-flex items-center gap-1" label={t('detail.views')} />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {launch && boardCfg && (
            <LaunchLink href={launch} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              {boardCfg.primaryLabel} <ArrowRight className="size-4" aria-hidden="true" />
            </LaunchLink>
          )}
          <FavoriteButton contentKey={contentKey} variant="detail" />
          <ShareButton
            title={item.title}
            path={`/${basePath[type]}/${item.slug}`}
            contentType={type}
            contentSlug={item.slug}
          />
        </div>
      </header>

      {/* 正文顶部广告（468×60）：紧跟标题区（h1 + 署名 + 收藏/分享）之后，
          封面与导语之前——整页最高的广告位置，首屏必现。
          468 落在 42rem 正文栏内，居中即可，不用出栏。
          放在 bodyRef 之外——速查表页的筛选会整节隐藏 .md-body 内的块，
          广告若在作用域里会被一并收起。
          md 以下隐藏（手机窄栏放不下 468，移动端有「要点速览之后」的 300×250 位）。
          margin 挂在 InlineSlot 上：无填充时它整体变 h-px 隐身，不会留下空档。 */}
      {showAds && (
        <div className="hidden md:block">
          <InlineSlot slot="detail-top" variant="bare" className="mb-8" />
        </div>
      )}

      {/* 英文站提示：仅在「这篇没有英文版」时出现（手动拼 /en URL 到达的场景）。
          有英文版的篇目正文本身就是英文，不再需要翻译预告。 */}
      {isContentLang(lang) && !hasLocalizedContent(lang, type, item.slug) && (
        <p className="mb-6 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          {t('detail.langNote')}
        </p>
      )}

      {item.cover && launch && boardCfg ? (
        <LaunchLink href={launch} className="block mb-8 rounded-2xl hover:opacity-90">
          <img src={item.cover} decoding="async" alt={`${boardCfg.primaryLabel} · ${item.title}`}
            {...{ fetchpriority: 'high' }} className="w-full rounded-2xl object-cover max-h-[520px]" />
        </LaunchLink>
      ) : item.cover && type !== 'learn' && (
        <img
          src={item.cover}
          decoding="async"
          alt={item.title}
          onClick={onImageClick}
          // 详情页头图通常是 LCP 元素：React 18 不识别 fetchPriority 驼峰，用小写属性透传
          {...{ fetchpriority: 'high' }}
          className="w-full rounded-2xl mb-8 object-cover max-h-[520px] cursor-zoom-in"
        />
      )}

      {(type === 'article' || type === 'learn') && item.summary && (
        <p className="standfirst">{item.summary}</p>
      )}

      {/* 要点速览（GEO）：结论先行，给读者与 AI 引擎一段可直接引用的摘要 */}
      {(type === 'article' || type === 'learn') && item.takeaways?.length ? (
        <aside className="takeaways" aria-label={t('detail.takeaways')}>
          <p className="takeaways-title">{t('detail.takeaways')}</p>
          <ul>
            {item.takeaways.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </aside>
      ) : null}

      {/* 断点放在占位框外，避免桌面端先加载再隐藏。窄屏借用正文边距，留足 300px。 */}
      {showAds && (
        <div className="md:hidden max-[358px]:-mx-3">
          <InlineSlot slot="mobile-detail" className="mb-8 max-[358px]:[&>div]:px-1" />
        </div>
      )}

      {item.tableSearch && (
        <TableSearch
          bodyRef={bodyRef}
          body={body}
          placeholder={item.tableSearchPlaceholder}
          tablesVersion={tablesVersion}
        />
      )}

      <div ref={bodyRef}>
      {loading ? (
        // 站内跳转、目标正文尚未载入时的骨架。首屏（SSR/hydration）阶段 loading 恒为 false，
        // 故不会与预渲染 HTML 产生差异；仅在客户端跳转的空窗期出现。
        <div className="md-body animate-pulse space-y-3" aria-hidden="true">
          <div className="h-4 w-3/4 rounded bg-muted" />
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-5/6 rounded bg-muted" />
          <div className="h-4 w-2/3 rounded bg-muted" />
        </div>
      ) : boardKey && boardCfg ? (
        <>
          <div
            className="md-body"
            onClick={onImageClick}
            dangerouslySetInnerHTML={{ __html: renderMarkdown(bodyBefore, mdOpts) }}
          />
          <SeriesCtaCard cfg={boardCfg} item={item} />
          {bodyAfter && (
            <div
              className="md-body"
              onClick={onImageClick}
              dangerouslySetInnerHTML={{ __html: renderMarkdown(bodyAfter, mdOpts) }}
            />
          )}
        </>
      ) : (
        <div
          className="md-body"
          onClick={onImageClick}
          dangerouslySetInnerHTML={{ __html: renderMarkdown(body, mdOpts) }}
        />
      )}
      </div>
      {tableDataKey && !loading && (
        <LazyTables body={body} bodyRef={bodyRef} dataKey={tableDataKey} lang={lang} onReady={onTablesReady} />
      )}
      <ImageLightbox state={lightbox} onClose={closeLightbox} onNav={navLightbox} />

      {item.tags && item.tags.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {/* 繁中标签文件沿用简中键。英日韩没有独立标签页，按本地标签搜索。 */}
          {item.tags.map((t, index) => (
            <Link
              key={t}
              to={isContentLang(lang)
                ? `/search?q=${encodeURIComponent(t)}`
                : `/tag/${encodeURIComponent(rawItem?.tags?.[index] ?? t)}`}
              className="px-3 py-1 rounded-full text-xs font-medium bg-muted hover:bg-primary/10 text-primary border border-border/50 transition-colors"
            >
              # {t}
            </Link>
          ))}
        </div>
      )}

      {item.link && !(boardKey && boardCfg) && (
        <div className="mt-10">
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
          >
            <ExternalLink className="w-4 h-4" />
            {t('detail.visitOnline')}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      )}

      {explore.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-2 text-lg font-semibold">{t('detail.explore')}</h2>
          {explore.map((other) => (
            <Link key={other.type} to={`/${BASE_PATH[other.type]}/${other.slug}`}
              className="flex items-baseline gap-3 border-t py-3 text-sm hover:text-primary">
              <span className="shrink-0 text-xs text-primary">{t(`detail.type.${other.type}`)}</span>
              {other.title}
            </Link>
          ))}
        </section>
      )}

      {/* 文末赞赏引导：仅文章/学习长文页，读者读完正文情绪最高点转化最佳 */}
      {(type === 'article' || type === 'learn') && <RewardCallout />}

      {boardKey && boardCfg && (
        <SeriesFooterBlock
          cfg={boardCfg}
          item={item}
          siblings={boardSiblings}
          prev={boardPrev}
          next={boardNext}
          base={boardBase}
        />
      )}

        </article>
        {/* 侧栏：FactBox 随页面滚走，其下的「本文大纲 + 相关推荐」吸顶。
            sticky 生效的前提是父级 aside 被拉满整行高度（故 grid 不设 items-start），
            否则 aside 只有内容高，内层没有可滚动的行程。 */}
        <aside className="hidden lg:block">
          <div className="mb-6">
            <FactBox title={t('detail.info.title')} rows={infobox} />
          </div>
          {/* 侧栏广告：放在吸顶区之外，不挤占目录的可视高度。
              侧栏在移动端 display:none，IntersectionObserver 不会触发，故移动端不加载 */}
          {showAds && <InlineSlot slot="detail-sidebar" className="mb-6" />}
          {/* 不用 overscroll-contain：目录滚到底后继续滚轮应带动页面，而不是卡住 */}
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] space-y-6 overflow-y-auto pr-1 pb-4">
            {toc.length > 1 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">{t('detail.toc')}</p>
                <TocNav headings={toc} />
              </div>
            )}
            <SeeAlso items={seeAlso} />
          </div>
        </aside>
      </div>

      {/* 广告位：正文与赞赏卡之后、相关推荐之前，不打断阅读（仅知识库 / 文章 / 互动地图详情页）。
          与相关推荐同宽全宽铺满，原生横幅才能横向排多张（Adsterra 按容器宽度决定一排几个）；
          lg:pl-32 与下方「相关学习」同一缩进，左右边界视觉对齐 */}
      {showAds && <InlineSlot slot="detail-end" className="mt-12 pt-8 border-t border-border/50 lg:pl-32" />}

      {/* 相关学习：跨「正文列 + 侧栏列」全宽（容器 ≈1216px），左边界用 lg:pl-32(128px) 对齐正文左边界，向右一直铺到容器右缘，吃掉右侧空白；宽屏单行 6 张、窄屏降级 2-3 列。仅文章/学习长文页 */}
      {(type === 'article' || type === 'learn') && related.length > 0 && (
        <section className="mt-12 pt-8 border-t border-border/50 lg:pl-32">
          <div className="mb-6 flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ArrowRight className="w-5 h-5 text-primary" />
              {/* 本区块仅在 type 为 article / learn 时渲染（见上方条件），故只需区分这两种 */}
              {type === 'learn' ? t('detail.relatedLearn') : t('detail.relatedArticle')}
            </h2>
            <Link
              to="/learn"
              className="group inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {t('detail.moreKnowledge')}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {related.map((r0) => {
              const { view: r } = localizedView(r0, lang);
              const RelIcon = REL_ICON[type];
              return (
                <Link
                  key={r.slug}
                  to={`/${basePath[type]}/${r.slug}`}
                  className="group block overflow-hidden rounded-xl bg-muted/50 hover:bg-muted border border-transparent hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-video overflow-hidden">
                    <CoverImage
                      cover={r.cover}
                      title={r.title}
                      lazy
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3">
                    <div className="flex items-center gap-1.5 mb-1.5 text-primary">
                      <RelIcon className="w-3 h-3" />
                      <span className="text-[11px] font-medium tracking-wide uppercase">
                        {r.category || label}
                      </span>
                    </div>
                    <h3 className="text-[13px] font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                      {r.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-1 text-[11px] font-medium text-primary">
                      {t('detail.read')}
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
      </div>
    </>
  );
}
