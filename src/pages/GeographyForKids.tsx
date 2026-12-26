import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Flag,
  Gamepad2,
  Globe2,
  Map as MapIcon,
  Printer,
  Sparkles,
} from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import CoverImage from '@/components/common/CoverImage';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG } from '@/i18n/config';
import { hant, hantDeep } from '@/lib/hant';
import { getKidsCopy } from '@/i18n/kidsCopy';
import { useJsonLd, localizeCanonical, SITE } from '@/lib/seo';
import { GUIDE_SLUGS, MAP_SLUGS, QUIZ_MODES, type QuizMode } from '@/lib/kidsQuiz';
import {
  localizedPool,
  getGames,
  getLearns,
  getMaps,
  localizedView,
  type ContentItem,
} from '@/lib/content';

/**
 * 儿童地理枢纽页：/geography-for-kids（中文站同路径，文案走 kidsCopy）。
 *
 * 把站点已有的英语资产（5 个游戏详情页、互动地图、知识文章）与新做的
 * 三套在线测验、可打印练习册收进一个「家长 / 老师 / 学生」视角的入口页：
 * 先按难度选测验 → 再打印练习 → 读三篇入门 → 玩地图游戏 → 看互动地图。
 * 全站搜索不收录静态页（getAllItems 只含 markdown 内容），所以本页正文
 * 必须自带足够信息量（各板块说明 + FAQ），并输出 CollectionPage / FAQPage 结构化数据。
 */

const QUIZ_ICON: Record<QuizMode, React.ComponentType<{ className?: string }>> = {
  flags: Flag,
  capitals: Compass,
  continents: Globe2,
};

const GeographyForKids: React.FC = () => {
  const { lang, t } = useI18n();
  const copy = getKidsCopy(lang);
  const hub = copy.hub;
  const quiz = copy.quiz;

  const canonical = localizeCanonical(`${SITE}/geography-for-kids`, lang);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: hub.schemaName,
    description: hub.schemaDesc,
    url: canonical,
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    isPartOf: { '@type': 'WebSite', name: t('brand.name'), url: SITE },
    hasPart: [
      ...QUIZ_MODES.map((m) => ({
        '@type': 'Quiz',
        name: quiz.modes[m].h1,
        description: quiz.modes[m].metaDesc,
        url: localizeCanonical(`${SITE}/quiz/${m}`, lang),
        isAccessibleForFree: true,
      })),
      {
        '@type': 'WebPage',
        name: copy.worksheets.h1,
        description: copy.worksheets.metaDesc,
        url: localizeCanonical(`${SITE}/worksheets`, lang),
      },
    ],
  });

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: hub.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

  // 三篇入门文章：按 GUIDE_SLUGS 固定顺序取；英文站只取有英文版的条目
  const guides = useMemo<ContentItem[]>(() => {
    const pool = localizedPool(lang, getLearns());
    return GUIDE_SLUGS.map((slug) => pool.find((g) => g.slug === slug))
      .filter((g): g is ContentItem => Boolean(g))
      .map((g) => localizedView(g, lang).view);
  }, [lang]);

  const games = useMemo<ContentItem[]>(() => {
    const pool = localizedPool(lang, getGames());
    return pool.map((g) => localizedView(g, lang).view);
  }, [lang]);

  const maps = useMemo<ContentItem[]>(() => {
    const pool = localizedPool(lang, getMaps());
    return MAP_SLUGS.map((slug) => pool.find((m) => m.slug === slug))
      .filter((m): m is ContentItem => Boolean(m))
      .map((m) => localizedView(m, lang).view);
  }, [lang]);

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.breadcrumbHome'), path: '/' }, { label: hub.schemaName }]} />
      <PageMeta
        title={hub.metaTitle}
        description={hub.metaDesc}
        keywords={
          lang === 'en'
            ? ['geography for kids', 'geography games for kids', 'kids geography quiz', 'geography worksheets', 'map quiz for kids']
            : lang === 'ja'
              ? ['子どもの地理', '地理クイズ', '国旗クイズ', '地理ワークシート', '子ども向け地図ゲーム']
              : lang === 'ko'
                ? ['어린이 지리', '지리 퀴즈', '국기 퀴즈', '지리 학습지', '어린이 지도 게임']
                : lang === 'zh-hant' ? hantDeep(['儿童地理', '地理启蒙', '国旗测验', '地理练习册', '儿童地图游戏']) : ['儿童地理', '地理启蒙', '国旗测验', '地理练习册', '儿童地图游戏']
        }
      />

      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-10">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/[0.08] via-card to-secondary/10 p-7 md:p-10">
            <div className="relative max-w-3xl">
              <p className="kicker flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5" />
                {hub.kicker}
              </p>
              <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">{hub.h1}</h1>
              <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">{hub.lead}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/quiz/flags"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  {hub.ctaQuiz}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/worksheets"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <Printer className="h-4 w-4" />
                  {hub.ctaWorksheets}
                </Link>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
                {hub.stats.map((s) => (
                  <li key={s} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── 1. 在线测验 ──────────────────────────────────────── */}
          <section id="quizzes" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{hub.quizTitle}</h2>
            <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">{hub.quizDesc}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {QUIZ_MODES.map((m, i) => {
                const mc = quiz.modes[m];
                const Icon = QUIZ_ICON[m];
                return (
                  <Link
                    key={m}
                    to={`/quiz/${m}`}
                    className="group flex flex-col rounded-2xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs font-bold tracking-widest text-muted-foreground">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold">{mc.label}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-grow">{mc.cardDesc}</p>
                    <p className="mt-4 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{hub.quizMeta}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      {mc.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* ── 2. 可打印练习册 ──────────────────────────────────── */}
          <section id="worksheets" className="mt-12 scroll-mt-24">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    <Printer className="h-3.5 w-3.5" />
                    {copy.worksheets.kicker}
                  </span>
                  <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">{hub.worksheetsTitle}</h2>
                  <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">{hub.worksheetsDesc}</p>
                  <Link
                    to="/worksheets"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    {hub.worksheetsCta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <ul className="space-y-3">
                  {hub.worksheetsList.map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-border/70 bg-background px-4 py-3 text-sm leading-relaxed"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ── 3. 入门文章 ──────────────────────────────────────── */}
          {guides.length > 0 && (
            <section id="learn" className="mt-12 scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                    {hub.learnTitle}
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">{hub.learnDesc}</p>
                </div>
                <Link
                  to="/learn"
                  className="hidden sm:inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  {hub.learnAll}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {guides.map((g) => (
                  <Link
                    key={g.slug}
                    to={`/learn/${g.slug}`}
                    className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all"
                  >
                    <div className="aspect-[16/9] overflow-hidden bg-muted">
                      <CoverImage
                        cover={g.cover}
                        title={g.title}
                        lazy
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors">{g.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-grow">{g.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                        {hub.learnRead}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ── 4. 地图小游戏 ────────────────────────────────────── */}
          {games.length > 0 && (
            <section id="games" className="mt-12 scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
                    <Gamepad2 className="h-6 w-6 text-primary" />
                    {hub.gamesTitle}
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">{hub.gamesDesc}</p>
                </div>
                <Link
                  to="/games"
                  className="hidden sm:inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  {hub.gamesAll}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {games.map((g) => (
                  <Link
                    key={g.slug}
                    to={`/games/${g.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all"
                  >
                    <div className="aspect-video overflow-hidden bg-muted">
                      <CoverImage
                        cover={g.cover}
                        title={g.title}
                        lazy
                        className="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors">{g.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-grow">{g.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                        {hub.gamesPlay}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ── 5. 互动地图 ──────────────────────────────────────── */}
          {maps.length > 0 && (
            <section id="maps" className="mt-12 scroll-mt-24">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
                    <MapIcon className="h-6 w-6 text-primary" />
                    {hub.mapsTitle}
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">{hub.mapsDesc}</p>
                </div>
                <Link
                  to="/maps"
                  className="hidden sm:inline-flex shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  {hub.mapsAll}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {maps.map((m) => (
                  <Link
                    key={m.slug}
                    to={`/maps/${m.slug}`}
                    className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-lg transition-all"
                  >
                    <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors">{m.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-grow">{m.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      {hub.mapsOpen}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ── 进阶资源（P1：题库 / 美国州 / 国别页 / 教师资源） ─── */}
          <section id="more" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              {hub.moreTitle}
            </h2>
            <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">{hub.moreDesc}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {hub.moreLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors">{l.label}</h3>
                  <p className="mt-2 flex-grow text-sm text-muted-foreground leading-relaxed">{l.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {l.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* ── FAQ ──────────────────────────────────────────────── */}
          <section id="faq" className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{hub.faqTitle}</h2>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {hub.faqs.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-2xl border border-border bg-card px-5 py-4"
                >
                  <summary className="cursor-pointer list-none font-semibold text-sm md:text-base flex items-center justify-between gap-3">
                    <span>{f.q}</span>
                    <span className="text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <p className="mt-12 text-center text-xs text-muted-foreground">
            {hub.schemaName} · {SITE.replace(/^https?:\/\//, '')}
          </p>
        </div>
      </div>
    </>
  );
};

export default GeographyForKids;
