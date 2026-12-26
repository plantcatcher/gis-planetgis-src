import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Coins, Globe2, Search, X } from 'lucide-react';
import PageMeta, { useJsonLd } from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import FxFlag from '@/components/fx/FxFlag';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG, type Lang } from '@/i18n/config';
import { getCurrencyHubCopy } from '@/i18n/currencyPageCopy';
import { localizeCanonical, SITE } from '@/lib/seo';
import {
  FX_CURRENCIES,
  FX_CURRENCY_CODES,
  FX_PLACE_BY_ID,
  FX_POPULAR_IDS,
  fxCurrencyName,
  fxCurrencySymbol,
  fxPlaceName,
  fxPlacesUsingCurrency,
  fxPrimaryPlaceForCurrency,
} from '@/lib/fx';

function matchesCurrency(code: string, rawQuery: string, lang: Lang): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const meta = FX_CURRENCIES[code];
  const places = fxPlacesUsingCurrency(code);
  const hay = [
    code,
    meta?.zh || '',
    meta?.en || '',
    meta?.symbol || '',
    fxCurrencyName(code, lang),
    ...places.flatMap((p) => [p.id, p.nameZh, p.nameEn, fxPlaceName(p, lang), ...p.aliases]),
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

/**
 * 世界货币大全：/currency-map/currencies
 *
 * 列出全部 145 种货币（常用货币优先 + 按代码 A–Z），支持站内即时筛选；
 * 每张卡片进入独立的货币介绍页 /currency-map/:code。
 */
const CurrencyHub: React.FC = () => {
  const { lang, t } = useI18n();
  const copy = getCurrencyHubCopy(lang);
  const [query, setQuery] = useState('');

  const popularCodes = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const id of FX_POPULAR_IDS) {
      const code = FX_PLACE_BY_ID[id]?.currency;
      if (code && FX_CURRENCIES[code] && !seen.has(code)) {
        seen.add(code);
        out.push(code);
      }
    }
    return out;
  }, []);

  const filteredCodes = useMemo(
    () => FX_CURRENCY_CODES.filter((code) => matchesCurrency(code, query, lang)),
    [query, lang],
  );
  const hasQuery = query.trim().length > 0;
  const canonical = localizeCanonical(`${SITE}/currency-map/currencies`, lang);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: copy.schemaName,
    description: copy.schemaDesc,
    url: canonical,
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    isPartOf: { '@type': 'WebSite', name: t('brand.name'), url: SITE },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: FX_CURRENCY_CODES.length,
      itemListElement: FX_CURRENCY_CODES.map((code, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${fxCurrencyName(code, lang)} (${code})`,
        url: localizeCanonical(`${SITE}/currency-map/${code.toLowerCase()}`, lang),
      })),
    },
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

  const renderCard = (code: string) => {
    const place = fxPrimaryPlaceForCurrency(code);
    const places = fxPlacesUsingCurrency(code);
    return (
      <Link
        key={code}
        to={`/currency-map/${code.toLowerCase()}`}
        className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 transition-all hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-lg"
      >
        <span className="flex h-11 w-14 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-muted/40 font-mono text-sm font-bold text-primary">
          {fxCurrencySymbol(code)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="truncate text-sm font-bold leading-snug group-hover:text-primary transition-colors">
              {fxCurrencyName(code, lang)}
            </span>
            <span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
              {code}
            </span>
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            {place && <FxFlag id={place.id} size="xs" />}
            <span className="truncate">{place ? fxPlaceName(place, lang) : ''}</span>
            <span className="ml-auto shrink-0 font-mono">{copy.cardCountries(places.length)}</span>
          </span>
        </span>
        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
      </Link>
    );
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: t('nav.breadcrumbHome'), path: '/' },
          { label: t('nav.tools'), path: '/tools' },
          { label: copy.crumbMap, path: '/currency-map' },
          { label: copy.crumb },
        ]}
      />
      <PageMeta title={copy.metaTitle} description={copy.metaDesc} keywords={copy.keywords} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
          <header className="relative mt-2 overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-primary/[0.08] via-card to-amber-500/[0.08] p-6 md:p-9">
            <p className="kicker inline-flex items-center gap-2">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.kicker}
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-5xl">{copy.h1}</h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {copy.lead}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {copy.stats.map((s) => (
                <li
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                to="/currency-map"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Coins className="h-4 w-4" aria-hidden="true" />
                {copy.backToMap}
              </Link>
            </div>
          </header>

          {/* 搜索 */}
          <section className="mt-8 rounded-3xl border border-border bg-card p-4 md:p-5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchAria}
                className="h-11 w-full rounded-2xl border border-border bg-background pl-10 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={copy.searchAria}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <p className="mt-3 text-xs text-muted-foreground" aria-live="polite">
              {copy.count(filteredCodes.length, FX_CURRENCY_CODES.length)}
            </p>
          </section>

          {filteredCodes.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-border bg-card px-4 py-14 text-center">
              <Search className="mx-auto h-6 w-6 text-muted-foreground" aria-hidden="true" />
              <p className="mt-3 text-sm text-muted-foreground">{copy.emptySearch}</p>
            </div>
          ) : (
            <>
              {!hasQuery && (
                <section className="mt-10">
                  <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.popularTitle}</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {popularCodes.map(renderCard)}
                  </div>
                </section>
              )}

              <section className="mt-10">
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.allTitle}</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredCodes.map(renderCard)}
                </div>
              </section>
            </>
          )}

          {/* 介绍 */}
          <section className="mt-12 rounded-3xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-xl font-bold tracking-tight md:text-2xl">{copy.introTitle}</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {copy.introParas.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {p}
                </p>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{copy.faqTitle}</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {copy.faqs.map((f) => (
                <div key={f.q} className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-base font-bold leading-snug">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default CurrencyHub;
