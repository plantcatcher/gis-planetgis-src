import { useId, type ReactNode } from 'react';
import { useClassText } from './progress';

export interface FieldProps<T> {
  slug: T;
  value: number;
  predicting?: boolean;
}

export function Diagram({
  title,
  top,
  bottom,
  children,
}: {
  title: string;
  top: string;
  bottom: string;
  children: ReactNode;
}) {
  const tr = useClassText();
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className="geo-scene"
      role="img"
      aria-label={tr(title)}
      viewBox="0 0 720 350"
      xmlns="http://www.w3.org/2000/svg"
      fontFamily="system-ui, sans-serif"
    >
      <title>{tr(title)}</title>
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width="720" height="350" fill={'url(#' + id + ')'} />
      {children}
    </svg>
  );
}

export function Label({
  x,
  y,
  text,
  color = '#123953',
  ink = '#fff',
  w,
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  ink?: string;
  w?: number;
}) {
  const tr = useClassText();
  const width = w ?? 26 + Array.from(text).reduce((s, c) => s + (c === ' ' ? 6 : c.charCodeAt(0) > 255 ? 23 : 14), 0);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-width / 2} y="-20" height="40" width={width} rx="12" fill={color} fillOpacity=".94" />
      <text y="8" textAnchor="middle" fontWeight="650" fontSize="22" fill={ink}>
        {tr(text)}
      </text>
    </g>
  );
}

export function Flow({
  d,
  color = '#fff',
  width = 5,
  solid = false,
}: {
  d: string;
  color?: string;
  width?: number;
  solid?: boolean;
}) {
  const id = useId().replace(/:/g, '');
  return (
    <g>
      <defs>
        <marker id={id} markerWidth="4" markerHeight="4" refX="3.3" refY="2" orient="auto">
          <path d="M0 0 4 2 0 4 .75 2Z" fill={color} />
        </marker>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={solid ? undefined : '9 10'}
        className={solid ? undefined : 'geo-flow'}
        markerEnd={'url(#' + id + ')'}
      />
    </g>
  );
}

export function WaterLines({ y, n = 42 }: { y: number; n?: number }) {
  return (
    <g className="geo-ripples" stroke="#c0ffff" opacity=".54" strokeWidth="2.5" strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${(i * 103) % 720} ${y + ((i * 23) % (350 - y))}h${8 + (i % 5) * 6}`} />
      ))}
    </g>
  );
}

export function Cloud({ x, y, s = 1, fill = '#fff' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path fill={fill} d="M-68 0A16 16 0 1 1-62-31Q-49-64-23-43A35 35 0 0 1 43-33A23 23 0 0 1 74 0Z" />
      <path fill="#a8c9db" opacity=".45" d="M-77-3Q-65-16-47-10Q-20-30 4-14Q20-25 42-12Q67-20 74 0L-68 0Z" />
    </g>
  );
}

export function Pines({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${i * 20} ${(i % 2) * 4}) scale(${[0.8, 1.1, 0.95, 1.4, 0.7][i]})`}>
          <path d="M0 0V-13" stroke="#664d33" strokeWidth="4" />
          <path d="M0-52 -12-25 -7-26 -17-7H16L7-26 12-25Z" fill={i % 2 ? '#195b4b' : '#328061'} />
          <path d="M0-52V-7H16L7-26 12-25Z" fill="#114f49" opacity=".7" />
        </g>
      ))}
    </g>
  );
}
