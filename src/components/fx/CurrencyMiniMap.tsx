import React, { useMemo } from 'react';
import {
  FX_MAP_FEATURES,
  FX_MAP_HEIGHT,
  FX_MAP_WIDTH,
  fxPlacesUsingCurrency,
  projectLonLat,
} from '@/lib/fx';

/**
 * 货币介绍页的「使用范围」小地图：复用主地图的 Natural Earth 投影数据，
 * 把使用该货币的国家填成琥珀色，其余国家保留深蓝底色；仅在小国/地区以圆点标注。
 */
export const CurrencyMiniMap: React.FC<{
  code: string;
  ariaLabel: string;
  legendUsed: string;
  legendOther: string;
}> = ({ code, ariaLabel, legendUsed, legendOther }) => {
  const places = useMemo(() => fxPlacesUsingCurrency(code), [code]);
  const activeIds = useMemo(() => new Set(places.map((p) => p.id)), [places]);
  const markers = useMemo(() => places.filter((p) => p.markerOnly), [places]);

  return (
    <div
      className="relative overflow-hidden rounded-[24px] border border-slate-800/80"
      style={{
        background:
          'radial-gradient(110% 85% at 18% 0%, rgba(56,189,248,0.12), transparent 55%), radial-gradient(95% 80% at 86% 100%, rgba(245,158,11,0.10), transparent 55%), #07111f',
      }}
    >
      <svg
        viewBox={`0 0 ${FX_MAP_WIDTH} ${FX_MAP_HEIGHT}`}
        className="block h-auto w-full select-none"
        role="img"
        aria-label={ariaLabel}
      >
        {FX_MAP_FEATURES.map((f) => {
          const active = activeIds.has(f.id);
          return (
            <path
              key={f.id}
              d={f.d}
              fill={active ? '#f59e0b' : '#1b2c44'}
              stroke={active ? '#fde68a' : '#273a54'}
              strokeWidth={active ? 0.8 : 0.4}
              strokeLinejoin="round"
            />
          );
        })}
        {markers.map((p) => {
          const [x, y] = projectLonLat(p.lon, p.lat);
          return (
            <circle
              key={p.id}
              cx={x}
              cy={y}
              r={3.6}
              fill="#fbbf24"
              stroke="#07111f"
              strokeWidth={1.1}
            />
          );
        })}
      </svg>

      <div className="pointer-events-none absolute bottom-2.5 left-2.5 flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/65 px-3 py-1.5 text-[11px] font-medium text-slate-200 backdrop-blur sm:bottom-3 sm:left-3">
        <span className="inline-flex items-center gap-1.5">
          <i className="inline-block h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
          {legendUsed}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <i className="inline-block h-2.5 w-2.5 rounded-full bg-[#1b2c44] ring-1 ring-slate-600" aria-hidden="true" />
          {legendOther}
        </span>
      </div>

      <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/10 bg-slate-950/65 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-200 backdrop-blur">
        {places.length}
      </span>
    </div>
  );
};

export default CurrencyMiniMap;
