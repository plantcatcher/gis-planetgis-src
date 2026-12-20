import React, { useMemo, useRef, useState } from 'react';
import { MousePointerClick } from 'lucide-react';
import type { Lang } from '@/i18n/config';
import type { FxCopy } from '@/i18n/fxCopy';
import {
  FX_GRADIENT_CSS,
  FX_MAP_FEATURES,
  FX_MAP_HEIGHT,
  FX_MAP_WIDTH,
  FX_NO_DATA_COLOR,
  FX_PINS,
  FX_PLACE_BY_ID,
  FX_PLACES,
  fxColorForRate,
  fxConvert,
  fxCurrencyName,
  fxFormatAmount,
  fxFormatAmountShort,
  fxPlaceName,
  fxRateRange,
  projectLonLat,
  type FxPinPos,
  type FxPlace,
} from '@/lib/fx';
import FxFlag from './FxFlag';

/** 地图多边形 id → 货币代码（仅地图上真实存在的国家/地区） */
const FEATURE_CURRENCY: Record<string, string> = {};
for (const p of FX_PLACES) {
  if (!p.markerOnly) FEATURE_CURRENCY[p.id] = p.currency;
}

/** 经纬网（纬线为水平线，经线随投影弯曲），给深色地图一点图册感 */
function buildGraticule(): string {
  const parts: string[] = [];
  for (const lat of [-30, 0, 30, 60]) {
    const [x1, y1] = projectLonLat(-180, lat);
    const [x2] = projectLonLat(180, lat);
    parts.push(`M${x1.toFixed(1)},${y1.toFixed(1)}L${x2.toFixed(1)},${y1.toFixed(1)}`);
  }
  for (let lon = -150; lon <= 150; lon += 30) {
    let d = '';
    for (let lat = -55; lat <= 84; lat += 3) {
      const [x, y] = projectLonLat(lon, lat);
      d += `${d ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
    }
    parts.push(d);
  }
  return parts.join('');
}
const GRATICULE = buildGraticule();

const PIN_TRANSFORM: Record<FxPinPos, string> = {
  top: 'translate(-50%, calc(-100% - 10px))',
  bottom: 'translate(-50%, 10px)',
  left: 'translate(calc(-100% - 10px), -50%)',
  right: 'translate(10px, -50%)',
  center: 'translate(-50%, -50%)',
};

const PIN_VISIBILITY: Record<1 | 2 | 3, string> = {
  1: 'hidden md:inline-flex',
  2: 'hidden lg:inline-flex',
  3: 'hidden xl:inline-flex',
};

/** 国家多边形层：只依赖汇率、基准与目标，memo 避免鼠标移动 / 输入金额时重绘 170+ 条路径 */
const MapShapes = React.memo(function MapShapes({
  rates,
  sourceId,
  destId,
  onSelect,
  ariaLabel,
}: {
  rates: Record<string, number>;
  sourceId: string;
  destId: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
}) {
  const range = useMemo(() => fxRateRange(rates), [rates]);
  const fills = useMemo(() => {
    const out: Record<string, string> = {};
    for (const [id, currency] of Object.entries(FEATURE_CURRENCY)) {
      out[id] = fxColorForRate(rates[currency], range);
    }
    return out;
  }, [rates, range]);

  return (
    <svg
      viewBox={`0 0 ${FX_MAP_WIDTH} ${FX_MAP_HEIGHT}`}
      className="block h-auto w-full select-none"
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <filter id="fx-target-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.4" floodColor="#fbbf24" floodOpacity="0.65" />
        </filter>
      </defs>
      <path
        d={GRATICULE}
        fill="none"
        stroke="#94a3b8"
        strokeOpacity="0.13"
        strokeWidth="0.7"
        vectorEffect="non-scaling-stroke"
        pointerEvents="none"
      />
      <g>
        {FX_MAP_FEATURES.map((f) => {
          const currency = FEATURE_CURRENCY[f.id];
          if (!currency) {
            return (
              <path
                key={f.id}
                d={f.d}
                fill={FX_NO_DATA_COLOR}
                stroke="rgba(148,163,184,0.2)"
                strokeWidth={0.6}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                pointerEvents="none"
              />
            );
          }
          const isDest = f.id === destId;
          const isSource = !isDest && f.id === sourceId;
          const stroke = isDest ? '#fbbf24' : isSource ? '#7dd3fc' : 'rgba(148,163,184,0.28)';
          const strokeWidth = isDest ? 2.2 : isSource ? 1.5 : 0.7;
          return (
            <path
              key={f.id}
              d={f.d}
              data-country={f.id}
              fill={fills[f.id] || FX_NO_DATA_COLOR}
              stroke={stroke}
              strokeWidth={strokeWidth}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className={`fx-country${isDest || isSource ? ' fx-country--active' : ''}`}
              filter={isDest ? 'url(#fx-target-glow)' : undefined}
              onClick={() => onSelect(f.id)}
            />
          );
        })}
      </g>
    </svg>
  );
});

export interface MapPanelProps {
  rates: Record<string, number>;
  /** 无效输入时为 null，标签显示 — */
  amount: number | null;
  sourcePlace: FxPlace;
  destPlace: FxPlace;
  onSelect: (id: string) => void;
  copy: FxCopy;
  lang: Lang;
}

/**
 * 深色「图册」风格的世界汇率地图：
 *  - 国家多边形按货币面额数字对数填色
 *  - 主要国家上方悬浮换算金额标签（按断点分级显示）
 *  - 悬停提示完整金额，点击任意国家设为换算目标
 */
export const MapPanel: React.FC<MapPanelProps> = ({
  rates,
  amount,
  sourcePlace,
  destPlace,
  onSelect,
  copy,
  lang,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const target = e.target instanceof Element ? e.target.closest('[data-country]') : null;
    const id = target?.getAttribute('data-country') || '';
    if (!id || !FX_PLACE_BY_ID[id]) {
      if (hover) setHover(null);
      return;
    }
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(92, Math.min(rect.width - 92, e.clientX - rect.left));
    const y = Math.max(90, e.clientY - rect.top);
    setHover({ id, x, y });
  };

  const hoverPlace = hover ? FX_PLACE_BY_ID[hover.id] : null;
  const hoverHasRate = hoverPlace ? Boolean(rates[hoverPlace.currency]) : false;
  const hoverValue =
    hoverPlace && amount !== null && hoverHasRate
      ? fxConvert(amount, sourcePlace.currency, hoverPlace.currency, rates)
      : null;

  const sourceCurrency = sourcePlace.currency;
  const destCurrency = destPlace.currency;

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setHover(null)}
      className="relative overflow-hidden rounded-[28px] border border-slate-800/80 shadow-xl shadow-slate-950/10"
      style={{
        background:
          'radial-gradient(120% 90% at 16% 0%, rgba(56,189,248,0.14), transparent 55%), radial-gradient(100% 85% at 88% 100%, rgba(245,158,11,0.11), transparent 55%), #07111f',
      }}
    >
      <MapShapes
        rates={rates}
        sourceId={sourcePlace.id}
        destId={destPlace.id}
        onSelect={onSelect}
        ariaLabel={copy.mapAria}
      />

      {/* 悬浮金额标签 */}
      <div className="pointer-events-none absolute inset-0 z-20">
        {FX_PINS.map((pin) => {
          const place = FX_PLACE_BY_ID[pin.id];
          if (!place || !rates[place.currency]) return null;
          const [x, y] = projectLonLat(pin.lon, pin.lat);
          const value = amount === null ? null : fxConvert(amount, sourceCurrency, place.currency, rates);
          const isDest = place.currency === destCurrency;
          const isSource = !isDest && place.currency === sourceCurrency;
          const tone = isDest
            ? 'border-amber-300/80 bg-amber-400/25 text-amber-50 shadow-[0_0_0_3px_rgba(251,191,36,0.16)] hover:bg-amber-400/35'
            : isSource
              ? 'border-sky-300/70 bg-sky-400/20 text-sky-50 hover:bg-sky-400/30'
              : 'border-white/15 bg-slate-900/85 text-slate-100 hover:border-sky-300/70 hover:bg-slate-800/95';
          const full = fxFormatAmount(value, place.currency);
          const label = `${fxPlaceName(place, lang)} · ${full} ${place.currency}`;
          return (
            <button
              key={pin.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(pin.id);
              }}
              aria-label={label}
              title={label}
              className={`${PIN_VISIBILITY[pin.priority]} ${tone} pointer-events-auto absolute items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-1 text-[11px] font-semibold leading-none tabular-nums shadow-lg backdrop-blur transition-colors`}
              style={{
                left: `${(x / FX_MAP_WIDTH) * 100}%`,
                top: `${(y / FX_MAP_HEIGHT) * 100}%`,
                transform: PIN_TRANSFORM[pin.pos],
              }}
            >
              <FxFlag id={place.id} size="xs" className="ring-white/20" />
              <span>{fxFormatAmountShort(value, place.currency, lang)}</span>
            </button>
          );
        })}
      </div>

      {/* 操作提示 */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 hidden items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/55 px-3 py-1.5 text-[11px] text-slate-300 backdrop-blur md:flex">
        <MousePointerClick className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
        {copy.mapHint}
      </div>

      {/* 图例 */}
      <div className="pointer-events-none absolute bottom-2.5 left-2.5 z-20 rounded-xl border border-white/10 bg-[#07111f]/80 px-2.5 py-1.5 backdrop-blur sm:bottom-3 sm:left-3 sm:px-3 sm:py-2">
        <div className="hidden text-[10px] font-medium uppercase tracking-wider text-slate-400 sm:block">
          {copy.legendTitle}
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-300 sm:mt-1.5">
          <span>{copy.legendLow}</span>
          <span
            className="block h-1.5 w-16 rounded-full sm:w-24"
            style={{ background: FX_GRADIENT_CSS }}
          />
          <span>{copy.legendHigh}</span>
        </div>
        <div className="mt-1.5 flex items-center gap-3 text-[10px] text-slate-300">
          <span className="inline-flex items-center gap-1">
            <i className="inline-block h-2 w-2 rounded-full bg-sky-300" aria-hidden="true" />
            {copy.legendSource}
          </span>
          <span className="inline-flex items-center gap-1">
            <i className="inline-block h-2 w-2 rounded-full bg-amber-300" aria-hidden="true" />
            {copy.legendTarget}
          </span>
          <span className="inline-flex items-center gap-1">
            <i
              className="inline-block h-2 w-2 rounded-full border border-slate-500"
              style={{ background: FX_NO_DATA_COLOR }}
              aria-hidden="true"
            />
            {copy.legendNoData}
          </span>
        </div>
      </div>

      {/* 底图与数据来源 */}
      <div className="pointer-events-none absolute bottom-3 right-3 z-20 hidden text-[10px] text-slate-500 md:block">
        {copy.mapCredit}
      </div>

      {/* 悬停提示 */}
      {hover && hoverPlace && (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-30 w-max max-w-[230px] rounded-xl border border-white/10 bg-slate-950/95 px-3 py-2 text-slate-100 shadow-2xl"
          style={{
            left: hover.x,
            top: hover.y,
            transform: 'translate(-50%, calc(-100% - 14px))',
          }}
        >
          <div className="flex items-center gap-2">
            <FxFlag id={hoverPlace.id} size="sm" className="ring-white/20" />
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold leading-tight">
                {fxPlaceName(hoverPlace, lang)}
              </div>
              <div className="text-[10px] leading-tight text-slate-400">
                <span className="font-mono font-semibold text-slate-300">{hoverPlace.currency}</span>
                {' · '}
                {fxCurrencyName(hoverPlace.currency, lang)}
              </div>
            </div>
          </div>
          <div className="mt-1.5 font-mono text-sm font-bold tabular-nums">
            {hoverHasRate ? fxFormatAmount(hoverValue, hoverPlace.currency) : copy.tooltipNoRate}
          </div>
          <div className="mt-0.5 text-[10px] text-slate-400">
            {hoverHasRate ? copy.tooltipHint : copy.noRateValue}
          </div>
        </div>
      )}
    </div>
  );
};

export default MapPanel;
