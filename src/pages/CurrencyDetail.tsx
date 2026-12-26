import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Coins,
  Database,
  Globe2,
  HelpCircle,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import PageMeta, { useJsonLd } from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import FxFlag from '@/components/fx/FxFlag';
import { CurrencyMiniMap } from '@/components/fx/CurrencyMiniMap';
import { useFxRates } from '@/components/fx/useFxRates';
import { useI18n } from '@/i18n/LocaleContext';
import type { Lang } from '@/i18n/config';
import { getCurrencyDetailCopy } from '@/i18n/currencyPageCopy';
import { biData, dataKey } from '@/i18n/bilingual';
import { hant } from '@/lib/hant';
import { CURRENCY_PROFILES, getCurrencyProfile } from '@/data/currencyProfiles';
import {
  FX_CURRENCIES,
  cleanFxAmountInput,
  fxConvert,
  fxCurrencyName,
  fxCurrencySymbol,
  fxFormatAmount,
  fxFormatRate,
  fxFormatUpdated,
  fxPlaceName,
  fxPlacesUsingCurrency,
  fxPrimaryPlaceForCurrency,
  fxUnitRate,
  parseFxAmount,
} from '@/lib/fx';
import NotFound from './NotFound';

const MAJOR_CODES = ['CNY', 'USD', 'EUR', 'JPY', 'GBP', 'HKD', 'KRW', 'AUD', 'CAD', 'CHF', 'SGD', 'INR', 'THB', 'AED'];
const RATE_TABLE_COUNT = 10;

function listSeparator(lang: Lang): string {
  return lang === 'en' || lang === 'ko' ? ', ' : '、';
}

function formatPlaceList(names: string[], lang: Lang, max?: number): string {
  const sep = listSeparator(lang);
  if (max && names.length > max) {
    const head = names.slice(0, max).join(sep);
    return lang === 'en' ? `${head} and others` : lang === 'ja' ? `${head} など` : lang === 'ko' ? `${head} 외` : `${head} 等`;
  }
  return names.join(sep);
}

const CurrencyDetailView: React.FC<{ code: string }> = ({ code }) => {
  const { lang, t } = useI18n();
  const copy = getCurrencyDetailCopy(lang);
  const profile = useMemo(() => biData(getCurrencyProfile(code, lang) ?? CURRENCY_PROFILES[code], lang), [code, lang]);
  const lk = dataKey(lang);
  const z = (s: string) => (lang === 'zh-hant' ? hant(s) : s);

  const name = fxCurrencyName(code, lang);
  const meta = FX_CURRENCIES[code];
  const symbol = fxCurrencySymbol(code);
  const places = useMemo(() => fxPlacesUsingCurrency(code), [code]);
  const primary = fxPrimaryPlaceForCurrency(code);
  const placeNames = useMemo(() => places.map((p) => fxPlaceName(p, lang)), [places, lang]);
  const fullList = formatPlaceList(placeNames, lang);
  const shortList = formatPlaceList(placeNames, lang, 5);

  const { snapshot, status, refreshing, refresh } = useFxRates();
  const rates = snapshot.rates;
  const timeText = fxFormatUpdated(snapshot);

  const defaultTarget = lang === 'en' || lang === 'ja' || lang === 'ko' ? 'USD' : 'CNY';
  const [targetCode, setTargetCode] = useState(() => (code === defaultTarget ? (defaultTarget === 'CNY' ? 'USD' : 'CNY') : defaultTarget));
  const [amountText, setAmountText] = useState('100');

  const targetOptions = useMemo(() => {
    const list = MAJOR_CODES.filter((c) => c !== code && FX_CURRENCIES[c]);
    if (!list.includes(targetCode)) list.unshift(targetCode);
    return list;
  }, [code, targetCode]);

  const rateTargets = useMemo(
    () => MAJOR_CODES.filter((c) => c !== code && FX_CURRENCIES[c]).slice(0, RATE_TABLE_COUNT),
    [code],
  );

  const parsedAmount = parseFxAmount(amountText);
  const converted =
    parsedAmount === null ? null : fxConvert(parsedAmount, code, targetCode, rates);
  const unitRate = fxUnitRate(code, targetCode, rates);
  const inverseRate = fxUnitRate(targetCode, code, rates);

  const faqTarget = code === defaultTarget ? (defaultTarget === 'CNY' ? 'USD' : 'CNY') : defaultTarget;
  const faqRate = fxFormatRate(fxUnitRate(code, faqTarget, rates));
  const digitsText = copy.digitsValue(meta.digits);
  const minorInfo = profile.minor
    ? lang === 'ja'
      ? `補助単位は${profile.minor[lk]}（1 ${name} = ${profile.minorRatio ?? 100} ${profile.minor[lk]}）。`
      : lang === 'ko'
        ? `보조 단위는 ${profile.minor[lk]}입니다(1 ${name} = ${profile.minorRatio ?? 100} ${profile.minor[lk]}).`
        : lang === 'en'
          ? `The minor unit is ${profile.minor[lk]} (1 ${name} = ${profile.minorRatio ?? 100} ${profile.minor[lk]}).`
          // 繁中：只转换静态词，minor / name 已由 biData / fxCurrencyName 转好，避免二次转换
          : `${z('辅币单位为')}${profile.minor[lk]}，1 ${name} = ${profile.minorRatio ?? 100} ${profile.minor[lk]}。`
    : copy.noMinor;

  const metaDesc = copy.metaDesc(name, code, places.length, shortList);

  // 基础 WebPage 结构化数据已由 PageMeta 统一输出，这里只补充 FAQPage，避免同一页面出现两个 WebPage。
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: copy.faqQ1(name, code),
        acceptedAnswer: { '@type': 'Answer', text: copy.faqA1(name, code, places.length, fullList) },
      },
      {
        '@type': 'Question',
        name: copy.faqQ2(name),
        acceptedAnswer: { '@type': 'Answer', text: copy.faqA2(name, code, symbol, digitsText) },
      },
      {
        '@type': 'Question',
        name: copy.faqQ3(name, fxCurrencyName(faqTarget, lang), faqTarget),
        acceptedAnswer: { '@type': 'Answer', text: copy.faqA3(code, faqRate, faqTarget) },
      },
      {
        '@type': 'Question',
        name: copy.faqQ4(name),
        acceptedAnswer: { '@type': 'Answer', text: copy.faqA4(name, minorInfo) },
      },
    ],
  });

  const keywords =
    lang === 'ja'
      ? [
          `${meta.en} (${code})`,
          `${code} 為替レート`,
          `${name} 記号`,
          `${meta.en} を使用する国`,
          `${code} → ${faqTarget}`,
        ]
      : lang === 'ko'
        ? [
            `${meta.en} (${code})`,
            `${code} 환율`,
            `${name} 기호`,
            `${meta.en} 사용 국가`,
            `${code} → ${faqTarget}`,
          ]
        : lang === 'en'
      ? [
          `${meta.en} (${code})`,
          `${code} exchange rate`,
          `${name} symbol`,
          `countries using ${meta.en}`,
          `${code} to ${faqTarget}`,
        ]
      : [
          `${name}${z('汇率')}`,
          `${name}${z('符号')}`,
          code,
          `${name}${z('是哪个国家的货币')}`,
          `${name}${z('兑')}${fxCurrencyName(faqTarget, lang)}`,
          ...placeNames.slice(0, 2).map((n) => `${n}${z('货币')}`),
        ];

  const statusDot =
    status === 'live' ? 'bg-emerald-500' : status === 'loading' ? 'bg-sky-500 animate-pulse' : 'bg-amber-500';
  const statusText =
    status === 'live'
      ? copy.rateUpdated(timeText)
      : status === 'loading'
        ? copy.rateLoading
        : copy.rateError(timeText);

  const heroFlags = places.slice(0, 4);
  const mapHref = `/currency-map?from=${code}&to=${targetCode}&amount=${encodeURIComponent(amountText || '100')}`;

  return (
    <>
      <Breadcrumb
        items={[
          { label: t('nav.breadcrumbHome'), path: '/' },
          { label: t('nav.tools'), path: '/tools' },
          { label: copy.crumbMap, path: '/currency-map' },
          { label: copy.crumbHub, path: '/currency-map/currencies' },
          { label: name },
        ]}
      />
      <PageMeta title={copy.metaTitle(name, code)} description={metaDesc} keywords={keywords} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <header className="relative mt-2 overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-primary/[0.08] via-card to-amber-500/[0.08] p-6 md:p-9">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="min-w-0">
                <p className="kicker inline-flex items-center gap-2">
                  <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.kicker}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {heroFlags.length > 0 && (
                    <span className="flex -space-x-2" aria-hidden="true">
                      {heroFlags.map((p) => (
                        <FxFlag key={p.id} id={p.id} size="md" className="ring-2 ring-card" />
                      ))}
                    </span>
                  )}
                  <h1 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                    {lang === 'en' || lang === 'ko' ? `${name} (${code})` : `${name}（${code}）`}
                  </h1>
                </div>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  {profile.intro[lk]}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    to={mapHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.viewOnMap}
                  </Link>
                  <Link
                    to="/currency-map/currencies"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    {copy.allCurrencies}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-border/70 bg-background/70 px-4 py-3 md:flex-col md:px-5 md:py-4">
                <span className="font-mono text-3xl font-bold text-primary md:text-4xl">{symbol}</span>
                <span className="font-mono text-sm font-semibold text-muted-foreground">{code}</span>
              </div>
            </div>

            {/* 速览 */}
            <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-background/60 px-4 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{copy.stats.issuer}</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">{profile.issuer[lk]}</dd>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 px-4 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{copy.stats.minor}</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">
                  {profile.minor ? copy.minorRatioValue(profile.minorRatio ?? 100, profile.minor[lk]) : copy.noMinor}
                </dd>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 px-4 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{copy.stats.digits}</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">{digitsText}</dd>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 px-4 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{copy.stats.code}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold leading-snug">{code}</dd>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 px-4 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{copy.stats.symbol}</dt>
                <dd className="mt-1 font-mono text-sm font-semibold leading-snug">{symbol}</dd>
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 px-4 py-3">
                <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{copy.stats.users}</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">{copy.usageLead(places.length)}</dd>
              </div>
            </dl>
          </header>

          {/* ── 快捷换算 ─────────────────────────────────────────── */}
          <section className="mt-6 rounded-3xl border border-border bg-card p-5 shadow-sm md:p-6" aria-labelledby="fx-convert-title">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="fx-convert-title" className="text-lg font-bold tracking-tight md:text-xl">
                  {copy.converterTitle(name)}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground md:text-sm">{copy.converterLead}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                <span className={`h-2 w-2 rounded-full ${statusDot}`} aria-hidden="true" />
                {statusText}
              </span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <label htmlFor="fx-detail-amount" className="text-xs font-medium text-muted-foreground">
                  {copy.converterAmount} · {code}
                </label>
                <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-border bg-background px-3.5">
                  <span className="font-mono text-lg font-bold text-primary">{symbol}</span>
                  <input
                    id="fx-detail-amount"
                    type="text"
                    inputMode="decimal"
                    value={amountText}
                    onChange={(e) => setAmountText(cleanFxAmountInput(e.target.value))}
                    aria-label={copy.converterAmountAria(code)}
                    className="h-12 w-full bg-transparent font-mono text-xl font-bold tabular-nums outline-none placeholder:text-muted-foreground"
                    placeholder="100"
                  />
                  <span className="shrink-0 rounded-lg bg-muted px-2 py-1 font-mono text-[11px] font-semibold text-muted-foreground">
                    {code}
                  </span>
                </div>
              </div>
              <div>
                <label htmlFor="fx-detail-target" className="text-xs font-medium text-muted-foreground">
                  {copy.converterTo}
                </label>
                <div className="mt-1.5">
                  <select
                    id="fx-detail-target"
                    value={targetCode}
                    onChange={(e) => setTargetCode(e.target.value)}
                    aria-label={copy.converterToAria}
                    className="h-12 w-full rounded-2xl border border-border bg-background px-3.5 text-sm font-semibold outline-none transition-colors focus:border-primary/60"
                  >
                    {targetOptions.map((c) => (
                      <option key={c} value={c}>
                        {fxCurrencyName(c, lang)} ({c})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-border/70 bg-gradient-to-br from-amber-400/[0.10] via-background to-primary/[0.06] p-4 md:p-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  {copy.converterResult}
                </p>
                <p className="mt-1 font-mono text-3xl font-bold tabular-nums tracking-tight sm:text-4xl">
                  {fxFormatAmount(converted, targetCode)}
                </p>
                {converted === null && (
                  <p className="mt-1 text-xs text-muted-foreground">{copy.enterAmount}</p>
                )}
              </div>
              <dl className="grid gap-1.5 font-mono text-xs">
                <dd className="font-semibold">{copy.converterRateLine(code, targetCode, fxFormatRate(unitRate))}</dd>
                <dd className="text-muted-foreground">{copy.converterInverseLine(targetCode, code, fxFormatRate(inverseRate))}</dd>
              </dl>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Link
                to={mapHref}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                {copy.viewOnMap}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={refresh}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary disabled:opacity-60"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
                {copy.refresh}
              </button>
            </div>
          </section>

          {/* ── 汇率表 + 使用范围地图 ─────────────────────────────── */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <section className="rounded-3xl border border-border bg-card p-5 shadow-sm md:p-6" aria-labelledby="fx-rate-title">
              <h2 id="fx-rate-title" className="text-lg font-bold tracking-tight md:text-xl">
                {copy.rateTitle(name, code)}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground md:text-sm">{copy.rateLead}</p>
              <div className="mt-4 divide-y divide-border/70 rounded-2xl border border-border/70">
                {rateTargets.map((target) => {
                  const tPlaces = fxPlacesUsingCurrency(target);
                  const tPlace = tPlaces[0];
                  const tRate = fxUnitRate(code, target, rates);
                  const tInverse = fxUnitRate(target, code, rates);
                  const tPer = fxConvert(1, code, target, rates);
                  const tInvPer = fxConvert(1, target, code, rates);
                  return (
                    <div key={target} className="flex items-center gap-3 px-3.5 py-2.5">
                      {tPlace && <FxFlag id={fxPrimaryPlaceForCurrency(target)?.id || tPlace.id} size="sm" />}
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold leading-snug">{fxCurrencyName(target, lang)}</div>
                        <div className="font-mono text-[11px] text-muted-foreground">
                          {target}
                          {tPlace ? ` · ${fxPlaceName(tPlace, lang)}` : ''}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-mono text-sm font-semibold tabular-nums">
                          {tPer === null ? '—' : fxFormatAmount(tPer, target, { trim: true })}
                        </div>
                        <div className="font-mono text-[10px] text-muted-foreground">
                          1 {target} = {tInvPer === null ? '—' : `${fxFormatAmount(tInvPer, code, { trim: true })} ${code}`}
                        </div>
                        <span className="sr-only">
                          {copy.converterRateLine(code, target, fxFormatRate(tRate))} ·{' '}
                          {copy.converterInverseLine(target, code, fxFormatRate(tInverse))}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-3 text-[11px] text-muted-foreground">{copy.rateCol} · {statusText}</p>
            </section>

            <section className="rounded-3xl border border-border bg-card p-5 shadow-sm md:p-6" aria-labelledby="fx-map-title">
              <h2 id="fx-map-title" className="text-lg font-bold tracking-tight md:text-xl">
                {copy.mapTitle}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {copy.usageParagraph(name, code, places.length, shortList)}
              </p>
              <div className="mt-4">
                <CurrencyMiniMap
                  code={code}
                  ariaLabel={copy.mapAria(name)}
                  legendUsed={copy.mapLegendUsed}
                  legendOther={copy.mapLegendOther}
                />
              </div>
            </section>
          </div>

          {/* ── 使用国家和地区 ──────────────────────────────────── */}
          <section className="mt-10" aria-labelledby="fx-countries-title">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 id="fx-countries-title" className="text-2xl font-bold tracking-tight md:text-3xl">
                  {copy.countriesTitle}
                </h2>
                <p className="mt-1.5 text-sm text-muted-foreground">{copy.usageLead(places.length)}</p>
              </div>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {places.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-2.5 rounded-2xl border border-border bg-card px-3 py-2.5"
                >
                  <FxFlag id={p.id} size="md" alt={fxPlaceName(p, lang)} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold leading-snug">{fxPlaceName(p, lang)}</span>
                    <span className="block font-mono text-[10px] uppercase text-muted-foreground">{p.id}</span>
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ── FAQ ─────────────────────────────────────────────── */}
          <section className="mt-12" aria-labelledby="fx-faq-title">
            <h2 id="fx-faq-title" className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
              <HelpCircle className="h-6 w-6 text-primary" aria-hidden="true" />
              {copy.faqTitle}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                { q: copy.faqQ1(name, code), a: copy.faqA1(name, code, places.length, fullList) },
                { q: copy.faqQ2(name), a: copy.faqA2(name, code, symbol, digitsText) },
                {
                  q: copy.faqQ3(name, fxCurrencyName(faqTarget, lang), faqTarget),
                  a: copy.faqA3(code, faqRate, faqTarget),
                },
                { q: copy.faqQ4(name), a: copy.faqA4(name, minorInfo) },
              ].map((item) => (
                <div key={item.q} className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-base font-bold leading-snug">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── 数据说明 ────────────────────────────────────────── */}
          <section className="mt-10 rounded-3xl border border-border bg-card p-6 md:p-7">
            <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight md:text-xl">
              <Database className="h-5 w-5 text-primary" aria-hidden="true" />
              {copy.dataTitle}
            </h2>
            <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-muted-foreground">{copy.dataText}</p>
            <p className="mt-2 text-xs text-muted-foreground">{copy.disclaimer}</p>
          </section>

          {/* ── 相关页面 ────────────────────────────────────────── */}
          <section className="mt-12">
            <h2 className="flex items-center gap-2 text-2xl font-bold tracking-tight md:text-3xl">
              <Sparkles className="h-6 w-6 text-primary" aria-hidden="true" />
              {copy.relatedTitle}
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {copy.related.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-lg"
                >
                  <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors">
                    {r.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {r.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

/**
 * 货币介绍页：/currency-map/:code（如 /currency-map/usd）。
 * code 非法时回退 NotFound；合法时渲染独立的 View 组件，保证 Hook 调用顺序稳定。
 */
const CurrencyDetail: React.FC = () => {
  const { code: raw } = useParams<{ code: string }>();
  const code = (raw || '').toUpperCase();
  if (!CURRENCY_PROFILES[code] || !FX_CURRENCIES[code]) return <NotFound />;
  return <CurrencyDetailView code={code} />;
};

export default CurrencyDetail;
