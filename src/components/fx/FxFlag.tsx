import React from 'react';
import { fxFlagSrc } from '@/lib/fx';

type FlagSize = 'xs' | 'sm' | 'md' | 'lg';

const SIZE_CLASS: Record<FlagSize, string> = {
  xs: 'h-3 w-4',
  sm: 'h-3.5 w-5',
  md: 'h-5 w-7',
  lg: 'h-9 w-12',
};

const SIZE_PX: Record<FlagSize, [number, number]> = {
  xs: [16, 12],
  sm: [20, 14],
  md: [28, 20],
  lg: [48, 36],
};

/** 本地托管的小国旗（public/fx-flags/<iso2>.png，w80 缩略图） */
export const FxFlag: React.FC<{
  id: string;
  size?: FlagSize;
  alt?: string;
  className?: string;
}> = ({ id, size = 'sm', alt = '', className = '' }) => {
  const [w, h] = SIZE_PX[size];
  return (
    <img
      src={fxFlagSrc(id)}
      alt={alt}
      width={w}
      height={h}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`${SIZE_CLASS[size]} shrink-0 rounded-[3px] object-cover ring-1 ring-black/10 ${className}`}
    />
  );
};

export default FxFlag;
