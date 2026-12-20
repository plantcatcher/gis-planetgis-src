import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronsUpDown, Search, X } from 'lucide-react';
import type { Lang } from '@/i18n/config';
import type { FxCopy } from '@/i18n/fxCopy';
import {
  FX_POPULAR_IDS,
  fxCurrencyName,
  fxMatchQuery,
  fxPlaceName,
  type FxPlace,
} from '@/lib/fx';
import FxFlag from './FxFlag';

const POPULAR_SET = new Set(FX_POPULAR_IDS);

/**
 * 基准国家/地区选择器：搜索 + 下拉列表。
 * 列表常驻 DOM 仅在打开后挂载（SSR 输出不含下拉面板，hydration 安全）。
 */
export const CountrySelect: React.FC<{
  places: FxPlace[];
  value: FxPlace;
  onChange: (id: string) => void;
  copy: FxCopy;
  lang: Lang;
}> = ({ places, value, onChange, copy, lang }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => places.filter((p) => fxMatchQuery(p, query)), [places, query]);
  const showGroups = !query.trim();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const toggle = () => {
    setOpen((v) => {
      if (!v) setQuery('');
      return !v;
    });
  };

  const pick = (id: string) => {
    onChange(id);
    setOpen(false);
    setQuery('');
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={copy.selectButtonAria(fxPlaceName(value, lang), value.currency)}
        className="flex w-full items-center gap-3 rounded-2xl border border-border bg-background px-3.5 py-2.5 text-left transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
      >
        <FxFlag id={value.id} size="lg" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold leading-snug">
            {fxPlaceName(value, lang)}
          </span>
          <span className="mt-0.5 block truncate text-xs text-muted-foreground">
            <span className="font-mono font-semibold text-foreground/75">{value.currency}</span>
            {' · '}
            {fxCurrencyName(value.currency, lang)}
          </span>
        </span>
        <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-[min(420px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl">
          <div className="border-b border-border/70 p-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filtered[0]) {
                    e.preventDefault();
                    pick(filtered[0].id);
                  }
                }}
                placeholder={copy.selectSearchPlaceholder}
                aria-label={copy.selectSearchAria}
                className="h-9 w-full rounded-xl border border-border bg-background pl-9 pr-8 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label={copy.listClear}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div
            role="listbox"
            aria-label={copy.selectTitle}
            className="max-h-[340px] overflow-y-auto overscroll-contain p-1.5"
          >
            {filtered.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-muted-foreground">{copy.selectEmpty}</p>
            ) : (
              <>
                {showGroups && (
                  <div className="px-2.5 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {copy.selectPopular}
                  </div>
                )}
                {filtered.map((p, index) => {
                  const isPopular = POPULAR_SET.has(p.id);
                  const prev = index > 0 ? filtered[index - 1] : null;
                  const showAllHeader =
                    showGroups && prev !== null && POPULAR_SET.has(prev.id) && !isPopular;
                  const selected = p.id === value.id;
                  return (
                    <React.Fragment key={p.id}>
                      {showAllHeader && (
                        <div className="mt-1 border-t border-border/60 px-2.5 pb-1 pt-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {copy.selectAll}
                        </div>
                      )}
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => pick(p.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                          selected ? 'bg-primary/10' : 'hover:bg-muted'
                        }`}
                      >
                        <FxFlag id={p.id} size="sm" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium leading-snug">
                            {fxPlaceName(p, lang)}
                          </span>
                          <span className="block truncate text-[11px] text-muted-foreground">
                            {fxCurrencyName(p.currency, lang)}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-xs font-semibold text-muted-foreground">
                          {p.currency}
                        </span>
                        {selected && <Check className="h-3.5 w-3.5 shrink-0 text-primary" />}
                      </button>
                    </React.Fragment>
                  );
                })}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CountrySelect;
