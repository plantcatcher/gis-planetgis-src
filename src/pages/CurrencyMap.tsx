import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  Database,
  Globe2,
  HelpCircle,
  Landmark,
  Map as MapIcon,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import PageMeta, { useJsonLd } from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import CountrySelect from '@/components/fx/CountrySelect';
import FxFlag from '@/components/fx/FxFlag';
import MapPanel from '@/components/fx/MapPanel';
import RatesList from '@/components/fx/RatesList';
import { useFxRates } from '@/components/fx/useFxRates';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG } from '@/i18n/config';
import { getFxCopy } from '@/i18n/fxCopy';
import { localizeCanonical, SITE } from '@/lib/seo';
import {
  FX_CURRENCY_COUNT,
  FX_PLACE_BY_ID,
  FX_PLACE_COUNT,
  cleanFxAmountInput,
  fxConvert,
  fxCurrencyName,
  fxCurrencySymbol,
  fxFormatAmount,
  fxFormatAmountShort,
  fxFormatNumber,
  fxFormatRate,
  fxFormatUpdated,
  fxPlaceName,
  fxPlacesForMenu,
  fxPrimaryPlaceForCurrency,
  fxQuickDestinations,
  fxUnitRate,
  parseFxAmount,
} from '@/lib/fx';

const RELATED_ICONS = [Landmark, MapIcon, Wrench];

/**
 * 全球汇率地图（/currency-map）
 *
 * 纯前端实时换算：首屏用随站点发布的 USD 基准快照渲染（SSG 可抓取、hydration 一致），
 * 客户端挂载后请求公开汇率接口覆盖；地图为自绘 SVG（Natural Earth 投影），
 * 国家多边形按货币面额数字对数填色，点击任意国家即可设为换算目标。
 */
const CurrencyMap: React.FC = () => {
  const { lang, t } = useI18n();
  const copy = getFxCopy(lang);
  const isEn = lang === 'en' || lang === 'ja' || lang === 'ko';

  const initialSource = isEn ? 'US' : 'CN';
  const initialDest = isEn ? 'CN' : 'US';
  const [sourceId, setSourceId] = useState(initialSource);
  const [destId, setDestId] = useState(initialDest);
  const [amountText, setAmountText] = useState(isEn ? '100' : '1000');
  const { snapshot, status, refreshing, refresh } = useFxRates();

  // 支持从货币介绍页带参数跳转：/currency-map?from=USD&to=CNY&amount=100
  // 只在挂载后应用，避免预渲染 HTML（无 query）与客户端首帧不一致导致 hydration 报错。
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const fromCode = (sp.get('from') || '').trim().toUpperCase();
    const toCode = (sp.get('to') || '').trim().toUpperCase();
    const amt = sp.get('amount');
    const fromPlace = fromCode ? fxPrimaryPlaceForCurrency(fromCode) : null;
    const toPlace = toCode ? fxPrimaryPlaceForCurrency(toCode) : null;
    if (!fromPlace && !toPlace && amt === null) return;
    const nextSource = fromPlace ? fromPlace.id : initialSource;
    let nextDest = toPlace ? toPlace.id : initialDest;
    const src = FX_PLACE_BY_ID[nextSource];
    const dst = FX_PLACE_BY_ID[nextDest];
    if (src && dst && src.currency === dst.currency) {
      // 起止同币种时回退到原来的基准/目标，避免 1:1 的无意义换算
      nextDest = nextSource === initialSource ? initialDest : initialSource;
    }
    if (fromPlace) setSourceId(nextSource);
    if (fromPlace || toPlace) setDestId(nextDest);
    if (amt !== null) setAmountText(cleanFxAmountInput(amt));
  }, [initialDest, initialSource]);

  const sourcePlace = FX_PLACE_BY_ID[sourceId] || FX_PLACE_BY_ID.CN;
  const destPlace = FX_PLACE_BY_ID[destId] || FX_PLACE_BY_ID.US;
  const rates = snapshot.rates;
  const sourceCurrency = sourcePlace.currency;
  const destCurrency = destPlace.currency;

  const parsedAmount = parseFxAmount(amountText);
  const invalid = parsedAmount === null;
  const sourceAmountText =
    parsedAmount === null ? '—' : `${fxFormatAmount(parsedAmount, sourceCurrency)} ${sourceCurrency}`;
  const destValue =
    parsedAmount === null ? null : fxConvert(parsedAmount, sourceCurrency, destCurrency, rates);
  const unitRate = fxUnitRate(sourceCurrency, destCurrency, rates);
  const inverseRate = fxUnitRate(destCurrency, sourceCurrency, rates);

  const menuPlaces = useMemo(() => fxPlacesForMenu(), []);
  const quickPlaces = useMemo(() => fxQuickDestinations(sourceCurrency, 8), [sourceCurrency]);

  const chooseSource = (id: string) => {
    const next = FX_PLACE_BY_ID[id];
    if (!next) return;
    const dest = FX_PLACE_BY_ID[destId];
    // 新基准与当前目标同国或同币种时，把目标换成旧基准，避免出现 1:1 的无意义结果
    if (next.id === destId || (dest && next.currency === dest.currency)) {
      setDestId(sourceId);
    }
    setSourceId(id);
  };

  const chooseDest = useCallback((id: string) => {
    if (FX_PLACE_BY_ID[id]) setDestId(id);
  }, []);

  const swapPlaces = () => {
    setSourceId(destId);
    setDestId(sourceId);
  };

  const canonical = localizeCanonical(`${SITE}/currency-map`, lang);
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: copy.schemaName,
    description: copy.schemaDesc,
    url: canonical,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any (web browser)',
    browserRequirements: 'Requires JavaScript for live exchange rates',
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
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

  const timeText = fxFormatUpdated(snapshot);
  const statusText =
    status === 'loading'
      ? copy.liveLoading
      : status === 'live'
        ? copy.liveUpdated(timeText)
        : copy.liveError(timeText);
  const statusDot =
    status === 'live'
      ? 'bg-emerald-500'
      : status === 'loading'
        ? 'bg-sky-500 animate-pulse'
        : 'bg-amber-500';
  const statusTone =
    status === 'live'
      ? 'text-emerald-700 dark:text-emerald-400'
      : status === 'loading'
        ? 'text-sky-700 dark:text-sky-400'
        : 'text-amber-700 dark:text-amber-400';

  return (
    <>
      <Breadcrumb
        items={[
          { label: t('nav.breadcrumbHome'), path: '/' },
          { label: t('nav.tools'), path: '/tools' },
          { label: copy.crumb },
        ]}
      />
      <PageMeta title={copy.metaTitle} description={copy.metaDesc} keywords={copy.keywords} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <header className="relative mt-2 overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-primary/[0.08] via-card to-amber-500/[0.08] p-6 md:p-9">
            <div
              className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-60"
              aria-hidden="true"
            />
            <div className="relative grid gap-7 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end">
              <div>
                <p className="kicker inline-flex items-center gap-2">
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.kicker}
                </p>
                <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
                  {copy.h1}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  {copy.lead}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {copy.tags(FX_PLACE_COUNT, FX_CURRENCY_COUNT).map((tag) => (
                    <li
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    to="/currency-map/currencies"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    {copy.currenciesHub}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* 参考汇率小行情板 */}
              <div className="rounded-2xl border border-border/80 bg-background/80 p-4 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {copy.tickerTitle}
                  </span>
                  <span className={`h-2 w-2 rounded-full ${statusDot}`} aria-hidden="true" />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {copy.ticker.map((item) => {
                    const value = fxConvert(item.per, item.from, item.to, rates);
                    return (
                      <div
                        key={item.pair}
                        className="rounded-xl border border-border/60 bg-background/60 px-3 py-2"
                      >
                        <div className="font-mono text-[10px] font-medium text-muted-foreground">
                          {item.pair}
                        </div>
                        <div className="mt-0.5 font-mono text-sm font-bold tabular-nums">
                          {fxFormatRate(value)}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-2.5 font-mono text-[10px] text-muted-foreground">
                  {timeText}
                </p>
              </div>
            </div>
          </header>

          {/* ── 基准国家 + 金额 ──────────────────────────────────── */}
          <section
            aria-label={copy.sourceLabel}
            className="relative z-30 mt-5 rounded-3xl border border-border bg-card p-4 shadow-sm md:p-5"
          >
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
              <div className="min-w-0">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-muted-foreground">
                    {copy.sourceLabel}
                  </span>
                  <span className="hidden text-[11px] text-muted-foreground sm:inline">
                    {copy.sourceHint}
                  </span>
                </div>
                <CountrySelect
                  places={menuPlaces}
                  value={sourcePlace}
                  onChange={chooseSource}
                  copy={copy}
                  lang={lang}
                />
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex h-4 items-center justify-between gap-2">
                  <label
                    htmlFor="fx-amount"
                    className="text-xs font-semibold tracking-wide text-muted-foreground"
                  >
                    {copy.amountLabel}
                  </label>
                  {invalid && (
                    <span className="text-[11px] font-medium text-destructive">
                      {copy.amountInvalid}
                    </span>
                  )}
                </div>
                <div
                  className={`flex items-center gap-3 rounded-2xl border bg-background px-4 py-2 transition-colors focus-within:ring-2 ${
                    invalid
                      ? 'border-destructive/60 focus-within:ring-destructive/20'
                      : 'border-border focus-within:border-primary/60 focus-within:ring-primary/20'
                  }`}
                >
                  <span className="shrink-0 font-mono text-sm font-semibold text-muted-foreground">
                    {fxCurrencySymbol(sourceCurrency)}
                  </span>
                  <input
                    id="fx-amount"
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    spellCheck={false}
                    value={amountText}
                    onChange={(e) => setAmountText(cleanFxAmountInput(e.target.value))}
                    placeholder={copy.amountPlaceholder}
                    aria-label={copy.amountAria}
                    aria-invalid={invalid}
                    className="min-w-0 flex-1 bg-transparent font-mono text-2xl font-bold tabular-nums outline-none placeholder:font-sans placeholder:text-base placeholder:font-normal placeholder:text-muted-foreground/70"
                  />
                  <span className="shrink-0 rounded-lg bg-muted px-2 py-1 font-mono text-xs font-semibold text-muted-foreground">
                    {sourceCurrency}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[11px] text-muted-foreground">{copy.quickLabel}</span>
                  {copy.quickAmounts.map((v) => {
                    const active = amountText === String(v);
                    return (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setAmountText(String(v))}
                        aria-pressed={active}
                        className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums transition-colors ${
                          active
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border text-muted-foreground hover:border-primary/50 hover:text-primary'
                        }`}
                      >
                        {fxFormatNumber(v, 0)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
              <div className={`flex min-w-0 items-center gap-2 text-xs ${statusTone}`} role="status" aria-live="polite">
                <span className={`h-2 w-2 shrink-0 rounded-full ${statusDot}`} aria-hidden="true" />
                <span className="truncate">{statusText}</span>
                <span className="hidden text-muted-foreground lg:inline">
                  · {status === 'error' ? copy.snapshotNote : copy.liveNote}
                </span>
              </div>
              <button
                type="button"
                onClick={refresh}
                disabled={refreshing || status === 'loading'}
                aria-label={copy.refreshAria}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing || status === 'loading' ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                {copy.refresh}
              </button>
            </div>
          </section>

          {/* ── 地图 ─────────────────────────────────────────────── */}
          <div className="mt-5">
            <MapPanel
              rates={rates}
              amount={parsedAmount}
              sourcePlace={sourcePlace}
              destPlace={destPlace}
              onSelect={chooseDest}
              copy={copy}
              lang={lang}
            />
          </div>

          {/* ── 换算结果 + 热门货币 ──────────────────────────────── */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm md:p-6">
              <div
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-primary to-amber-400"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="kicker inline-flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.spotlightKicker}
                </p>
                <span className="text-[11px] text-muted-foreground">{copy.spotlightChangeHint}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <FxFlag id={destPlace.id} size="lg" alt={fxPlaceName(destPlace, lang)} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate text-xl font-bold leading-tight md:text-2xl">
                        {fxPlaceName(destPlace, lang)}
                      </h2>
                      <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                        {copy.destBadge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      <span className="font-mono font-semibold text-foreground/80">
                        {destCurrency}
                      </span>
                      {' · '}
                      {fxCurrencyName(destCurrency, lang)}
                    </p>
                    <Link
                      to={`/currency-map/${destCurrency.toLowerCase()}`}
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                    >
                      {copy.currencyProfile(fxCurrencyName(destCurrency, lang))}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={swapPlaces}
                  title={copy.swapHint}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.swap}
                </button>
              </div>

              <div className="mt-5 rounded-2xl border border-border/70 bg-gradient-to-br from-amber-400/[0.10] via-background to-primary/[0.06] p-4 md:p-5">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                  <FxFlag id={sourcePlace.id} size="xs" />
                  <span>
                    {fxPlaceName(sourcePlace, lang)} · {sourceAmountText}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-3xl font-bold tabular-nums tracking-tight sm:text-4xl xl:text-5xl">
                    {fxFormatAmount(destValue, destCurrency)}
                  </span>
                  <span className="font-mono text-sm font-semibold text-muted-foreground">
                    {destCurrency}
                  </span>
                </div>
                {destValue === null && (
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {parsedAmount === null ? copy.enterAmount : copy.noRateValue}
                  </p>
                )}
              </div>

              <dl className="mt-4 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                  <dt className="text-[11px] text-muted-foreground">
                    {sourceCurrency} → {destCurrency}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums">
                    {copy.rateLine(sourceCurrency, destCurrency, fxFormatRate(unitRate))}
                  </dd>
                </div>
                <div className="rounded-xl bg-muted/50 px-3 py-2.5">
                  <dt className="text-[11px] text-muted-foreground">
                    {destCurrency} → {sourceCurrency}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold tabular-nums">
                    {copy.inverseLine(destCurrency, sourceCurrency, fxFormatRate(inverseRate))}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="rounded-3xl border border-border bg-card p-5 shadow-sm md:p-6">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold">{copy.quickTitle}</h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">{copy.quickLead}</p>
                </div>
                <TrendingUp className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {quickPlaces.map((p) => {
                  const value =
                    parsedAmount === null
                      ? null
                      : fxConvert(parsedAmount, sourceCurrency, p.currency, rates);
                  const selected = p.currency === destCurrency;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => chooseDest(p.id)}
                      aria-pressed={selected}
                      title={fxPlaceName(p, lang)}
                      className={`rounded-2xl border p-3 text-left transition-all ${
                        selected
                          ? 'border-amber-400/70 bg-amber-400/[0.07] shadow-[0_0_0_1px_rgba(251,191,36,0.22)]'
                          : 'border-border bg-background/40 hover:border-primary/40 hover:bg-muted/40'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <FxFlag id={p.id} size="sm" />
                        <span className="truncate text-xs font-semibold">
                          {fxPlaceName(p, lang)}
                        </span>
                        <span className="ml-auto shrink-0 font-mono text-[10px] text-muted-foreground">
                          {p.currency}
                        </span>
                      </span>
                      <span className="mt-2 block whitespace-nowrap font-mono text-sm font-bold tabular-nums leading-none">
                        {fxFormatAmountShort(value, p.currency, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* ── 世界各国汇率一览 ─────────────────────────────────── */}
          <RatesList
            places={menuPlaces}
            copy={copy}
            lang={lang}
            rates={rates}
            amount={parsedAmount}
            sourceCurrency={sourceCurrency}
            destId={destId}
            onSelect={chooseDest}
          />

          {/* ── 使用步骤 ─────────────────────────────────────────── */}
          <section className="mt-12" aria-labelledby="fx-how-title">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 id="fx-how-title" className="text-2xl font-bold tracking-tight md:text-3xl">
                {copy.howTitle}
              </h2>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {copy.howSteps.map((s) => (
                <div
                  key={s.step}
                  className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 md:p-6"
                >
                  <span className="font-mono text-3xl font-bold text-primary/25">{s.step}</span>
                  <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── 数据说明 + FAQ ───────────────────────────────────── */}
          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <section
              aria-labelledby="fx-data-title"
              className="h-fit rounded-3xl border border-border bg-card p-5 md:p-6"
            >
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 id="fx-data-title" className="text-xl font-bold tracking-tight md:text-2xl">
                  {copy.dataTitle}
                </h2>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {copy.dataParas.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-muted/50 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                <p className="font-mono">{copy.dataSourceLine(snapshot.provider, timeText)}</p>
                <p className="mt-1">{copy.dataDisclaimer}</p>
              </div>
            </section>

            <section aria-labelledby="fx-faq-title">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 id="fx-faq-title" className="text-xl font-bold tracking-tight md:text-2xl">
                  {copy.faqTitle}
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                {copy.faqs.map((f, i) => (
                  <div key={f.q} className="rounded-2xl border border-border bg-card p-4 md:p-5">
                    <h3 className="flex items-start gap-2 text-sm font-bold md:text-base">
                      <span className="font-mono text-primary/70">Q{i + 1}</span>
                      <span>{f.q}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:pl-8">
                      {f.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ── 相关页面 ─────────────────────────────────────────── */}
          <section className="mt-12" aria-labelledby="fx-related-title">
            <h2 id="fx-related-title" className="text-2xl font-bold tracking-tight md:text-3xl">
              {copy.relatedTitle}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {copy.related.map((r, i) => {
                const Icon = RELATED_ICONS[i % RELATED_ICONS.length];
                return (
                  <Link
                    key={r.to}
                    to={r.to}
                    className="group rounded-3xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:shadow-lg"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-bold">{r.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      {r.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default CurrencyMap;
