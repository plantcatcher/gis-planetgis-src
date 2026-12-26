import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Lightbulb,
  Map as MapIcon,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG, isContentLang } from '@/i18n/config';
import { biData, dataKey } from '@/i18n/bilingual';
import { hant } from '@/lib/hant';
import { getCountriesHubCopy, getCountryPageCopy, factValue } from '@/i18n/countryCopy';
import { useJsonLd, localizeCanonical, SITE } from '@/lib/seo';
import { flagUrl } from '@/lib/kidsQuiz';
import { getItem, localizedView, hasLocalizedContent } from '@/lib/content';
import { getCountryFact, type CountryFact } from '@/data/countryFacts';
import NotFound from './NotFound';

/**
 * 国别事实详情页：/countries/:slug（slug 来自 src/data/countryFacts.ts 的八个国家）。
 *
 * 结构：Hero（国旗 + 概述）→ 国别事实表 → 简介与三条冷知识 → 嵌入式互动行政区地图
 *（iframe 直接载入本站 public/maps/<slug>/index.html，英文站追加 ?lang=en）
 * → 四道自测题（React 状态判题，确定性渲染）→ FAQ → 相关页面。
 * 结构化数据：Country + Quiz（4 题）+ FAQPage；Breadcrumb 自带。
 */
const CountryDetail: React.FC<{ country: CountryFact }> = ({ country }) => {
  const { lang, t } = useI18n();
  const p = getCountryPageCopy(lang);
  const hub = getCountriesHubCopy(lang);
  const lc = useMemo(() => biData(country, lang), [country, lang]);
  const lk = dataKey(lang);
  const z = (s: string) => (lang === 'zh-hant' ? hant(s) : s);
  const [picked, setPicked] = useState<Record<string, number>>({});

  const canonical = localizeCanonical(`${SITE}/countries/${country.slug}`, lang);

  // 地图页内容（标题 / 摘要）取自已发布的地图详情页，保证与 /maps/<slug> 文案一致
  // 该地图详情页若还没有当前语言译文，不在外语页展示中文标题/摘要与详情入口（iframe 仍可玩）
  const mapItem = useMemo(() => {
    const it = getItem('map', country.mapSlug);
    if (!it) return null;
    if (isContentLang(lang) && !hasLocalizedContent(lang, 'map', it.slug)) return null;
    return localizedView(it, lang).view;
  }, [country.mapSlug, lang]);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Country',
    name: lc.name[lk],
    alternateName: lc.official[lk],
    url: canonical,
    description: lc.metaDesc[lk],
    capital: { '@type': 'City', name: lc.capital[lk] },
    containedInPlace: { '@type': 'Continent', name: lc.continent[lk] },
  });

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: p.quizTitle(lc.name[lk]),
    description: p.quizIntro,
    url: `${canonical}#quiz`,
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    educationalLevel: lang === 'ja' ? '8歳以上' : lang === 'ko' ? '8세 이상' : lang === 'en' ? 'Ages 8 and up' : lang === 'zh-hant' ? hant('8 岁以上') : '8 岁以上',
    learningResourceType: 'Quiz',
    isAccessibleForFree: true,
    about: { '@type': 'Thing', name: lc.name[lk] },
    hasPart: lc.quiz.map((q, i) => ({
      '@type': 'Question',
      position: i + 1,
      name: q.q[lk],
      suggestedAnswer: q.options.map((o) => ({ '@type': 'Answer', text: o[lk] })),
      acceptedAnswer: { '@type': 'Answer', text: q.options[q.answer][lk] },
    })),
  });

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: lc.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q[lk],
      acceptedAnswer: { '@type': 'Answer', text: f.a[lk] },
    })),
  });

  const answeredCount = country.quiz.filter((q) => picked[q.id] !== undefined).length;
  const correctCount = country.quiz.filter((q) => picked[q.id] === q.answer).length;

  const keywords =
    lang === 'ja'
      ? [
          `${country.name.en} 事実`,
          `${country.name.en} 子ども`,
          `${country.name.en} 首都`,
          `${country.name.en} 人口`,
          `${country.name.en} 地図`,
        ]
      : lang === 'ko'
        ? [
            `${country.name.en} 사실`,
            `${country.name.en} 어린이`,
            `${country.name.en} 수도`,
            `${country.name.en} 인구`,
            `${country.name.en} 지도`,
          ]
        : lang === 'en'
          ? [
              `${country.name.en} facts`,
              `${country.name.en} for kids`,
              `capital of ${country.name.en}`,
              `${country.name.en} population`,
              `${country.name.en} map`,
            ]
          : [
              `${lc.name[lk]}${z('事实')}`,
              `${lc.name[lk]}${z('首都')}`,
              `${lc.name[lk]}${z('人口')}`,
              `${lc.name[lk]}${z('地图')}`,
              `${lc.name[lk]}${z('简介')}`,
            ];

  const pick = (qid: string, optionIndex: number) => {
    setPicked((prev) => (prev[qid] !== undefined ? prev : { ...prev, [qid]: optionIndex }));
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: t('nav.breadcrumbHome'), path: '/' },
          { label: hub.crumb, path: '/countries' },
          { label: lc.name[lk] },
        ]}
      />
      <PageMeta title={lc.metaTitle[lk]} description={lc.metaDesc[lk]} keywords={keywords} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-10">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/[0.08] via-card to-secondary/10 p-7 md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <img
                src={flagUrl(country.code)}
                alt={p.flagAlt(lc.name[lk])}
                width={192}
                height={128}
                className="h-24 w-36 shrink-0 rounded-xl border border-border bg-white object-contain shadow-sm"
              />
              <div className="min-w-0">
                <p className="kicker">{lc.official[lk]}</p>
                <h1 className="mt-2 text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                  {lc.name[lk]}
                </h1>
                <p className="mt-3 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
                  {lc.tagline[lk]}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-muted-foreground">
                  <li>{p.factLabels.continent}: {lc.continent[lk]}</li>
                  <li>·</li>
                  <li>{p.factLabels.capital}: {lc.capital[lk]}</li>
                  <li>·</li>
                  <li>{p.factLabels.population}: {lc.population[lk]}</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ── 事实表 ────────────────────────────────────────────── */}
          <section id="facts" className="mt-10 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{p.factSheetTitle}</h2>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {p.factOrder.map((key) => (
                <div key={key} className="rounded-2xl border border-border bg-card px-4 py-3.5">
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {p.factLabels[key]}
                  </dt>
                  <dd className="mt-1 text-sm md:text-base font-semibold leading-snug">
                    {factValue(country, key, lang)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── 简介 + 冷知识 ─────────────────────────────────────── */}
          <section className="mt-10">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{p.aboutTitle(lc.name[lk])}</h2>
            <div className="mt-3 max-w-3xl space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
              {lc.intro.map((para) => (
                <p key={para.en}>{para[lk]}</p>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              {p.didYouKnowTitle}
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {lc.didYouKnow.map((d) => (
                <div key={d.title.en} className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-base font-bold leading-snug">{d.title[lk]}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{d.text[lk]}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── 互动地图嵌入 ──────────────────────────────────────── */}
          <section id="map" className="mt-10 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
              <MapIcon className="h-6 w-6 text-primary" />
              {p.mapTitle}
            </h2>
            {mapItem?.summary && (
              <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">
                {mapItem.summary}
              </p>
            )}
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{p.mapIntro}</p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
              <iframe
                src={`/maps/${country.mapSlug}/index.html${lang === 'zh' ? '' : `?lang=${lang}`}`}
                title={p.mapIframeTitle(lc.name[lk])}
                loading="lazy"
                className="h-[420px] w-full md:h-[520px]"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              {mapItem && (
                <Link
                  to={`/maps/${country.mapSlug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  {p.mapOpen}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              {mapItem && (
                <span className="text-xs text-muted-foreground">
                  {mapItem.title} · {SITE.replace(/^https?:\/\//, '')}
                </span>
              )}
            </div>
          </section>

          {/* ── 自测题 ────────────────────────────────────────────── */}
          <section id="quiz" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{p.quizTitle(lc.name[lk])}</h2>
            <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">{p.quizIntro}</p>

            <div className="mt-5 space-y-4">
              {lc.quiz.map((q, qi) => {
                const chosen = picked[q.id];
                const answered = chosen !== undefined;
                return (
                  <div key={q.id} className="rounded-2xl border border-border bg-card p-5 md:p-6">
                    <h3 className="text-base md:text-lg font-semibold leading-snug">
                      <span className="mr-2 font-mono text-sm text-muted-foreground">{qi + 1}.</span>
                      {q.q[lk]}
                    </h3>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, oi) => {
                        const isCorrect = oi === q.answer;
                        const isPicked = chosen === oi;
                        const cls = answered
                          ? isCorrect
                            ? 'border-emerald-500 bg-emerald-500/10'
                            : isPicked
                              ? 'border-red-500 bg-red-500/10'
                              : 'border-border bg-background opacity-55'
                          : 'border-border bg-background hover:border-primary hover:bg-primary/5';
                        return (
                          <button
                            key={opt.en}
                            type="button"
                            onClick={() => pick(q.id, oi)}
                            disabled={answered}
                            className={`flex min-h-[3rem] items-center justify-between gap-2 rounded-xl border-2 px-4 py-2.5 text-left text-sm font-medium transition-colors ${cls}`}
                          >
                            <span>{opt[lk]}</span>
                            {answered && isCorrect && (
                              <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            )}
                            {answered && isPicked && !isCorrect && (
                              <X className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div
                        role="status"
                        className={`mt-3 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-left ${
                          chosen === q.answer
                            ? 'border-emerald-500/40 bg-emerald-500/10'
                            : 'border-amber-500/40 bg-amber-500/10'
                        }`}
                      >
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div>
                          <p className="text-sm font-semibold">
                            {chosen === q.answer ? p.quizCorrect : p.quizIncorrect}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{q.why[lk]}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">
                {answeredCount === country.quiz.length
                  ? p.quizScore(correctCount, country.quiz.length)
                  : `${answeredCount} / ${country.quiz.length}`}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setPicked({})}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-medium hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {p.quizReset}
                </button>
              )}
            </div>
          </section>

          {/* ── FAQ ──────────────────────────────────────────────── */}
          <section className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{p.faqTitle}</h2>
            <div className="mt-4 space-y-3">
              {lc.faqs.map((f, i) => (
                <details
                  key={f.q.en}
                  open={i === 0}
                  className="group rounded-2xl border border-border bg-card px-5 py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm md:text-base font-semibold">
                    <span>{f.q[lk]}</span>
                    <span className="text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{f.a[lk]}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ── 相关页面 ──────────────────────────────────────────── */}
          <section className="mt-12">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">{p.relatedTitle}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.related.map((r) => (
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

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <Link to="/countries" className="hover:text-primary hover:underline">
              ← {p.compareCta}
            </Link>
            <span>·</span>
            <Link to="/geography-for-kids" className="hover:text-primary hover:underline">
              {p.backHub}
            </Link>
            <span>·</span>
            <span>{SITE.replace(/^https?:\/\//, '')}</span>
          </div>
        </div>
      </div>
    </>
  );
};

const CountryPage: React.FC = () => {
  const { lang } = useI18n();
  const { slug } = useParams<{ slug: string }>();
  const country = slug ? getCountryFact(slug, lang) : undefined;
  if (!country) return <NotFound />;
  return <CountryDetail key={country.slug} country={country} />;
};

export default CountryPage;
