import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import type { Lang } from '@/i18n/config';
import type { FxCopy } from '@/i18n/fxCopy';
import {
  fxConvert,
  fxCurrencyName,
  fxFormatAmount,
  fxFormatRate,
  fxMatchQuery,
  fxPlaceName,
  fxUnitRate,
  type FxPlace,
} from '@/lib/fx';
import FxFlag from './FxFlag';

type SortKey = 'popular' | 'desc' | 'asc' | 'code';

const DEFAULT_LIMIT = 18;
const SEARCH_LIMIT = 32;

interface RateRow {
  place: FxPlace;
  value: number | null;
  unitRate: number | null;
}

/**
 * 世界各国汇率一览：搜索 + 排序 + 展开/收起。
 * 默认展示常用地区优先的前 18 行；输入关键词时在全部国家/地区里检索。
 */
export const RatesList: React.FC<{
  places: FxPlace[];
  copy: FxCopy;
  lang: Lang;
  rates: Record<string, number>;
  amount: number | null;
  sourceCurrency: string;
  destId: string;
  onSelect: (id: string) => void;
}> = ({ places, copy, lang, rates, amount, sourceCurrency, destId, onSelect }) => {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('popular');
  const [showAll, setShowAll] = useState(false);

  const rows = useMemo<RateRow[]>(() => {
    const q = query.trim();
    const filtered = q ? places.filter((p) => fxMatchQuery(p, q)) : places;
    const base: RateRow[] = filtered.map((p) => ({
      place: p,
      value: amount === null ? null : fxConvert(amount, sourceCurrency, p.currency, rates),
      unitRate: fxUnitRate(sourceCurrency, p.currency, rates),
    }));
    if (sort === 'popular') return base;
    const cmpStr = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
    const tie = (a: RateRow, b: RateRow) =>
      cmpStr(a.place.currency, b.place.currency) ||
      cmpStr(a.place.nameEn, b.place.nameEn) ||
      cmpStr(a.place.id, b.place.id);
    return [...base].sort((a, b) => {
      if (sort === 'code') return tie(a, b);
      const av = a.value;
      const bv = b.value;
      if (av === null && bv === null) return tie(a, b);
      if (av === null) return 1;
      if (bv === null) return -1;
      if (av !== bv) return sort === 'desc' ? bv - av : av - bv;
      return tie(a, b);
    });
  }, [places, query, sort, amount, sourceCurrency, rates]);

  const baseLimit = query.trim() ? SEARCH_LIMIT : DEFAULT_LIMIT;
  const limit = showAll ? rows.length : baseLimit;
  const visible = rows.slice(0, limit);

  return (
    <section id="fx-rates" aria-labelledby="fx-rates-title" className="mt-12 scroll-mt-24">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="fx-rates-title" className="text-2xl font-bold tracking-tight md:text-3xl">
            {copy.listTitle}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            {copy.listLead}
          </p>
        </div>
      </div>

      {/* 搜索 + 排序 */}
      <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowAll(false);
            }}
            placeholder={copy.listSearchPlaceholder}
            aria-label={copy.listSearchAria}
            className="h-10 w-full rounded-xl border border-border bg-background pl-9 pr-9 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setShowAll(false);
              }}
              aria-label={copy.listClear}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <label htmlFor="fx-sort" className="text-xs text-muted-foreground">
            {copy.listSortLabel}
          </label>
          <div className="relative">
            <select
              id="fx-sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortKey);
                setShowAll(false);
              }}
              className="h-10 w-full appearance-none rounded-xl border border-border bg-background pl-3 pr-8 text-xs font-medium outline-none transition-colors focus:border-primary/60 sm:w-auto"
            >
              <option value="popular">{copy.sortPopular}</option>
              <option value="desc">{copy.sortDesc}</option>
              <option value="asc">{copy.sortAsc}</option>
              <option value="code">{copy.sortCode}</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="mt-3 text-xs text-muted-foreground" aria-live="polite">
        {copy.listCount(visible.length, rows.length)}
      </div>

      {rows.length === 0 ? (
        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-4 py-12 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Search className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{copy.listEmpty}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setShowAll(false);
            }}
            className="mt-4 rounded-full border border-border px-4 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
          >
            {copy.listClear}
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map(({ place, value, unitRate }) => {
            const name = fxPlaceName(place, lang);
            const selected = place.id === destId;
            const amountText = fxFormatAmount(value, place.currency);
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => onSelect(place.id)}
                aria-pressed={selected}
                aria-label={copy.listAmountAria(name, place.currency, amountText)}
                title={name}
                className={`group flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-left transition-all ${
                  selected
                    ? 'border-amber-400/70 bg-amber-400/[0.07] shadow-[0_0_0_1px_rgba(251,191,36,0.22)]'
                    : 'border-border bg-card hover:border-primary/40 hover:bg-muted/40'
                }`}
              >
                <FxFlag id={place.id} size="md" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-semibold leading-snug">{name}</span>
                    {selected && (
                      <span
                        className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                    <span className="font-mono font-semibold text-foreground/75">{place.currency}</span>
                    {' · '}
                    {fxCurrencyName(place.currency, lang)}
                  </span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="block whitespace-nowrap font-mono text-xs font-semibold tabular-nums leading-tight sm:text-sm">
                    {amountText}
                  </span>
                  <span className="mt-0.5 block whitespace-nowrap font-mono text-[10px] leading-tight text-muted-foreground">
                    1 {sourceCurrency} = {fxFormatRate(unitRate)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {rows.length > baseLimit && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-border py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
        >
          {showAll ? (
            <>
              {copy.listShowLess}
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              {copy.listShowAll(rows.length)}
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      )}
    </section>
  );
};

export default RatesList;
