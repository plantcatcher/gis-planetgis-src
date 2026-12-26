import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, MapPin, Sparkles, Table2 } from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG } from '@/i18n/config';
import { biData, dataKey } from '@/i18n/bilingual';
import { hant } from '@/lib/hant';
import { getCountriesHubCopy } from '@/i18n/countryCopy';
import { useJsonLd, localizeCanonical, SITE } from '@/lib/seo';
import { flagUrl } from '@/lib/kidsQuiz';
import { getCountriesByPop, type CountryFact } from '@/data/countryFacts';

/**
 * 国别事实对比页：/countries。
 *
 * 八国卡片 + 并排对比表（按 2024 人口排序）+ 口径说明 + FAQ；
 * 每个国家详情在 /countries/:slug（CountryPage 由同一份数据驱动）。
 * 结构化数据：CollectionPage（hasPart 八个国别页）+ FAQPage；Breadcrumb 自带。
 */

const num = (n: number): string => n.toLocaleString('en-US');

const Countries: React.FC = () => {
  const { lang, t } = useI18n();
  const copy = getCountriesHubCopy(lang);
  const data = useMemo(() => biData(getCountriesByPop(lang), lang), [lang]);
  const lk = dataKey(lang);
  const z = (s: string) => (lang === 'zh-hant' ? hant(s) : s);
  const brand = t('brand.name');
  const canonical = localizeCanonical(`${SITE}/countries`, lang);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: copy.schemaName,
    description: copy.schemaDesc,
    url: canonical,
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    isPartOf: { '@type': 'WebSite', name: brand, url: SITE },
    hasPart: data.map((c) => ({
      '@type': 'WebPage',
      name: lang === 'ja' ? `${c.name[lk]}の事実` : lang === 'ko' ? `${c.name[lk]} 사실` : lang === 'en' ? `${c.name.en} facts` : lang === 'zh-hant' ? `${c.name[lk]}${z('事实')}` : c.name.zh,
      description: c.metaDesc[lk],
      url: localizeCanonical(`${SITE}/countries/${c.slug}`, lang),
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

  const compactPop = (c: CountryFact): string => {
    if (lang === 'ja') return `${(c.pop2024 / 1e8).toFixed(2)}億人`;
    if (lang === 'ko') return `${(c.pop2024 / 1e8).toFixed(2)}억 명`;
    return lang === 'en' ? `${(c.pop2024 / 1e6).toFixed(1)}M` : `${(c.pop2024 / 1e8).toFixed(2)} ${z('亿')}`;
  };
  const compactArea = (c: CountryFact): string => {
    if (lang === 'ja') return `${(c.areaKm2 / 1e4).toFixed(1)}万 km²`;
    if (lang === 'ko') return `${(c.areaKm2 / 1e4).toFixed(1)}만 km²`;
    return lang === 'en' ? `${(c.areaKm2 / 1e6).toFixed(2)}M km²` : `${(c.areaKm2 / 1e4).toFixed(1)} ${z('万')} km²`;
  };

  const rows = useMemo(
    () =>
      data.map((c) => ({
        c,
        density: Math.round(c.pop2024 / c.areaKm2),
      })),
    [],
  );

  return (
    <>
      <Breadcrumb items={[{ label: t('nav.breadcrumbHome'), path: '/' }, { label: copy.crumb }]} />
      <PageMeta title={copy.metaTitle} description={copy.metaDesc} keywords={copy.keywords} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-10">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <header className="text-center max-w-3xl mx-auto">
            <p className="kicker inline-flex items-center gap-2">
              <Globe2 className="h-3.5 w-3.5" />
              {copy.kicker}
            </p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">{copy.h1}</h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">{copy.lead}</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              {copy.stats.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </header>

          {/* ── 使用说明 ──────────────────────────────────────────── */}
          <section className="mt-10 rounded-3xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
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

          {/* ── 国家卡片 ──────────────────────────────────────────── */}
          <section className="mt-10">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {data.map((c) => (
                <Link
                  key={c.slug}
                  to={`/countries/${c.slug}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <img
                      src={flagUrl(c.code)}
                      alt={lang === 'ja' ? `${c.name[lk]}の国旗` : lang === 'ko' ? `${c.name[lk]} 국기` : lang === 'en' ? `Flag of ${c.name.en}` : `${c.name[lk]}${z('国旗')}`}
                      width={64}
                      height={43}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-14 rounded-md border border-border/70 bg-white object-contain shadow-sm"
                    />
                    <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                      {c.continent[lk]}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold leading-snug group-hover:text-primary transition-colors">
                    {c.name[lk]}
                  </h2>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {c.capital[lk]}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2 flex-grow">
                    {c.tagline[lk]}
                  </p>
                  <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg bg-muted/50 px-2.5 py-2">
                      <dt className="text-muted-foreground">{copy.tableCols[2]}</dt>
                      <dd className="mt-0.5 font-semibold">{compactPop(c)}</dd>
                    </div>
                    <div className="rounded-lg bg-muted/50 px-2.5 py-2">
                      <dt className="text-muted-foreground">{copy.tableCols[3]}</dt>
                      <dd className="mt-0.5 font-semibold">{compactArea(c)}</dd>
                    </div>
                  </dl>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {copy.cardCta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* ── 对比表 ────────────────────────────────────────────── */}
          <section id="compare" className="mt-12 scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <Table2 className="h-5 w-5 text-primary" />
              {copy.tableTitle}
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground leading-relaxed">{copy.tableIntro}</p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[760px] text-sm text-left border-collapse">
                <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    {copy.tableCols.map((col) => (
                      <th key={col} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ c, density }) => (
                    <tr key={c.slug} className="border-t border-border/60">
                      <td className="px-4 py-2.5 font-medium whitespace-nowrap">
                        <Link to={`/countries/${c.slug}`} className="inline-flex items-center gap-2 hover:text-primary">
                          <img
                            src={flagUrl(c.code)}
                            alt=""
                            width={28}
                            height={19}
                            loading="lazy"
                            decoding="async"
                            className="h-4 w-6 rounded-sm border border-border/70 bg-white object-contain"
                          />
                          {c.name[lk]}
                        </Link>
                      </td>
                      <td className="px-4 py-2.5 whitespace-nowrap">{c.capital[lk]}</td>
                      <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap">{num(c.pop2024)}</td>
                      <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap">{num(c.areaKm2)}</td>
                      <td className="px-4 py-2.5 font-mono text-xs whitespace-nowrap">{num(density)}</td>
                      <td className="px-4 py-2.5 whitespace-nowrap">{copy.currencyShort[c.slug] || c.currency[lk]}</td>
                      <td className="px-4 py-2.5 text-muted-foreground whitespace-nowrap">{c.continent[lk]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{copy.tableNote}</p>
          </section>

          {/* ── 数据口径 ──────────────────────────────────────────── */}
          <section id="data" className="mt-10 scroll-mt-24 rounded-3xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">{copy.methodTitle}</h2>
            <ul className="mt-4 space-y-3">
              {copy.methodParas.map((p) => (
                <li key={p} className="flex gap-2.5 text-sm text-muted-foreground leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* ── FAQ ──────────────────────────────────────────────── */}
          <section className="mt-10">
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

          {/* ── 相关资源 ──────────────────────────────────────────── */}
          <section className="mt-10">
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

          <p className="mt-12 text-center text-xs text-muted-foreground">
            {copy.schemaName} · {SITE.replace(/^https?:\/\//, '')}
          </p>
        </div>
      </div>
    </>
  );
};

export default Countries;
