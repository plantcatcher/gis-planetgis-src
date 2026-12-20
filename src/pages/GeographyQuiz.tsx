import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ListChecks,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG } from '@/i18n/config';
import { biData, dataKey } from '@/i18n/bilingual';
import { hant, toSimp } from '@/lib/hant';
import { getQuizBankCopy } from '@/i18n/quizBankCopy';
import { getKidsCopy } from '@/i18n/kidsCopy';
import { useJsonLd, localizeCanonical, SITE } from '@/lib/seo';
import {
  BANK_CATEGORIES,
  BANK_LEVELS,
  BANK_QUESTIONS,
  type BankCategory,
  type BankLevel,
} from '@/data/geographyQuizBank';

/**
 * 地理测验题库页：/geography-quiz。
 *
 * - 120 道开放题（8 分类 × 15 题，三级难度），全部在预渲染 HTML 里输出题干与答案，
 *   答案默认收在原生 <details> 内，便于「先作答再核对」；「展开全部答案」由 React 状态控制。
 * - 筛选（主题 / 难度 / 搜索词）只在客户端交互，首帧与 SSR 都是全量展示，水合一致。
 * - 结构化数据：Quiz（120 道 Question + acceptedAnswer）+ FAQPage；Breadcrumb 自带。
 */

const QUESTION_NO: Record<string, number> = Object.fromEntries(
  BANK_QUESTIONS.map((q, i) => [q.id, i + 1]),
);

const LEVEL_BADGE: Record<BankLevel, string> = {
  easy: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  medium: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  hard: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
};

const CATEGORY_COUNT: Record<BankCategory, number> = BANK_CATEGORIES.reduce(
  (acc, c) => {
    acc[c.id] = BANK_QUESTIONS.filter((q) => q.cat === c.id).length;
    return acc;
  },
  {} as Record<BankCategory, number>,
);

const GeographyQuiz: React.FC = () => {
  const { lang, t } = useI18n();
  const copy = getQuizBankCopy(lang);
  const kids = getKidsCopy(lang);
  const bank = useMemo(() => biData(BANK_QUESTIONS, lang), [lang]);
  const lk = dataKey(lang);

  const [level, setLevel] = useState<BankLevel | 'all'>('all');
  const [cat, setCat] = useState<BankCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [allOpen, setAllOpen] = useState(false);

  const normalized = toSimp(query.trim().toLowerCase());
  const visible = useMemo(
    () =>
      bank.filter((q) => {
        if (cat !== 'all' && q.cat !== cat) return false;
        if (level !== 'all' && q.level !== level) return false;
        if (!normalized) return true;
        const hay = toSimp([q.q.en, q.q.zh, q.a.en, q.a.zh].join(' ').toLowerCase());
        return hay.includes(normalized);
      }),
    [bank, cat, level, normalized],
  );

  const groups = useMemo(
    () =>
      BANK_CATEGORIES.map((meta) => ({
        meta,
        items: visible.filter((q) => q.cat === meta.id),
      })).filter((g) => g.items.length > 0),
    [visible],
  );

  const canonical = localizeCanonical(`${SITE}/geography-quiz`, lang);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: copy.schemaName,
    description: copy.schemaDesc,
    url: canonical,
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    educationalLevel: lang === 'en' ? 'Ages 8 and up' : lang === 'zh-hant' ? hant('8 岁以上') : '8 岁以上',
    learningResourceType: 'Quiz',
    isAccessibleForFree: true,
    numberOfQuestions: BANK_QUESTIONS.length,
    about: {
      '@type': 'Thing',
      name: lang === 'en' ? 'Geography' : lang === 'zh-hant' ? hant('地理') : '地理',
    },
    hasPart: bank.map((q, i) => ({
      '@type': 'Question',
      position: i + 1,
      eduQuestionType: 'Flashcard',
      name: lang === 'en' ? q.q.en : q.q[lk],
      acceptedAnswer: {
        '@type': 'Answer',
        text: lang === 'en' ? q.a.en : q.a[lk],
      },
    })),
  });

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

  const resetFilters = () => {
    setLevel('all');
    setCat('all');
    setQuery('');
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: t('nav.breadcrumbHome'), path: '/' },
          { label: kids.hub.schemaName, path: '/geography-for-kids' },
          { label: copy.crumb },
        ]}
      />
      <PageMeta title={copy.metaTitle} description={copy.metaDesc} keywords={copy.keywords} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-10">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <header className="text-center">
            <p className="kicker inline-flex items-center gap-2">
              <ListChecks className="h-3.5 w-3.5" />
              {copy.kicker}
            </p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">{copy.h1}</h1>
            <p className="mt-4 mx-auto max-w-3xl text-base md:text-lg text-muted-foreground leading-relaxed">
              {copy.lead}
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              {copy.stats.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  {s}
                </li>
              ))}
            </ul>
          </header>

          {/* ── 使用说明 ──────────────────────────────────────────── */}
          <section className="mt-10 rounded-3xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              {copy.introTitle}
            </h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {copy.introParas.map((p) => (
                <p key={p} className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* ── 筛选区 ────────────────────────────────────────────── */}
          <section className="mt-8 rounded-3xl border border-border bg-card p-5 md:p-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-lg font-bold">{copy.filterTitle}</h2>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {copy.countLabel(visible.length, BANK_QUESTIONS.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAllOpen((v) => !v)}
                    aria-pressed={allOpen}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${allOpen ? 'rotate-180' : ''}`}
                    />
                    {allOpen ? copy.hideAllAnswers : copy.showAllAnswers}
                  </button>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                {/* 难度 */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-xs font-medium text-muted-foreground">{copy.filterLevelLabel}</span>
                  {(['all', ...BANK_LEVELS] as const).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setLevel(lv)}
                      aria-pressed={level === lv}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        level === lv
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      }`}
                    >
                      {lv === 'all' ? copy.all : copy.levelLabels[lv]}
                    </button>
                  ))}
                </div>

                {/* 搜索 */}
                <div className="relative">
                  <label htmlFor="quiz-bank-search" className="sr-only">
                    {copy.searchLabel}
                  </label>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="quiz-bank-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={copy.searchPlaceholder}
                    className="w-full rounded-full border border-border bg-background py-2 pl-9 pr-9 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label={copy.all}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* 主题芯片 */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-medium text-muted-foreground">{copy.filterCatLabel}</span>
                <button
                  type="button"
                  onClick={() => setCat('all')}
                  aria-pressed={cat === 'all'}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    cat === 'all'
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {copy.all} ({BANK_QUESTIONS.length})
                </button>
                {BANK_CATEGORIES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCat(m.id)}
                    aria-pressed={cat === m.id}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      cat === m.id
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground'
                    }`}
                  >
                    {copy.catLabels[m.id]} ({CATEGORY_COUNT[m.id]})
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ── 题目列表 ──────────────────────────────────────────── */}
          {groups.length === 0 ? (
            <section className="mt-8 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
              <p className="text-lg font-semibold">{copy.emptyTitle}</p>
              <p className="mt-2 text-sm text-muted-foreground">{copy.emptyDesc}</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                {copy.all}
                <ArrowRight className="h-4 w-4" />
              </button>
            </section>
          ) : (
            <div className="mt-8 space-y-10">
              {groups.map(({ meta, items }) => (
                <section key={meta.id} id={meta.id} className="scroll-mt-24">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                        {copy.catLabels[meta.id]}
                        <span className="ml-2 text-sm font-medium text-muted-foreground">
                          {items.length}
                        </span>
                      </h2>
                      <p className="mt-1 max-w-2xl text-sm text-muted-foreground leading-relaxed">
                        {copy.catBlurbs[meta.id]}
                      </p>
                    </div>
                    {meta.quizPath && (
                      <Link
                        to={meta.quizPath}
                        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                      >
                        {copy.quizLinkLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                    {!meta.quizPath && meta.resourcePath && (
                      <Link
                        to={meta.resourcePath}
                        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                      >
                        {copy.resourceLinkLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>

                  <ol className="mt-4 space-y-3">
                    {items.map((q) => {
                      const no = QUESTION_NO[q.id];
                      return (
                        <li
                          key={q.id}
                          className="rounded-2xl border border-border bg-card px-4 py-4 md:px-5"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-bold tracking-wider text-muted-foreground">
                              #{String(no).padStart(3, '0')}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${LEVEL_BADGE[q.level]}`}
                            >
                              {copy.levelLabels[q.level]}
                            </span>
                          </div>
                          <h3 className="mt-2 text-base md:text-lg font-semibold leading-snug">
                            {lang === 'en' ? q.q.en : q.q[lk]}
                          </h3>
                          <details open={allOpen} className="group mt-3">
                            <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-primary hover:border-primary/40 transition-colors">
                              <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                              {copy.revealLabel}
                            </summary>
                            <div className="mt-3 rounded-xl bg-muted/50 px-4 py-3 text-sm leading-relaxed">
                              <p>
                                <span className="font-semibold text-foreground">{copy.answerLabel}: </span>
                                <span className="font-medium">
                                  {lang === 'en' ? q.a.en : q.a[lk]}
                                </span>
                              </p>
                              <p className="mt-1.5 text-muted-foreground">
                                <span className="font-semibold text-foreground">{copy.explanationLabel}: </span>
                                {lang === 'en' ? q.why.en : q.why[lk]}
                              </p>
                            </div>
                          </details>
                        </li>
                      );
                    })}
                  </ol>
                </section>
              ))}
            </div>
          )}

          {/* ── 玩法/课堂建议 ─────────────────────────────────────── */}
          <section className="mt-12 rounded-3xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              {copy.howTitle}
            </h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-2">
              {copy.howSteps.map((step, i) => (
                <li
                  key={step}
                  className="flex gap-3 rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm leading-relaxed"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ── 相关练习 ──────────────────────────────────────────── */}
          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">{copy.relatedTitle}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.related.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors">
                    {r.title}
                  </h3>
                  <p className="mt-2 flex-grow text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {r.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* ── FAQ ──────────────────────────────────────────────── */}
          <section id="faq" className="mt-12 scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">{copy.faqTitle}</h2>
            <div className="mt-4 space-y-3">
              {copy.faqs.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-2xl border border-border bg-card px-5 py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm md:text-base font-semibold">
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
            <Link to="/geography-for-kids" className="hover:text-primary hover:underline">
              {kids.hub.schemaName}
            </Link>
            <span className="mx-2">·</span>
            <span>{SITE.replace(/^https?:\/\//, '')}</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default GeographyQuiz;
