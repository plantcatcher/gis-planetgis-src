import React, { useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SLOTS, isSlotEnabled, type SlotId } from '@/config/slots';
import { useI18n } from '@/i18n/LocaleContext';

// 把广告代码挂到 window 上，供同源的 /embed/slot 读取（parent.__pgSlots[slot]）。
// 只挂启用了的广告位；SSR / 预渲染阶段没有 window，自然跳过。
declare global {
  interface Window {
    __pgSlots?: Record<string, string>;
  }
}
if (typeof window !== 'undefined') {
  const codes: Record<string, string> = {};
  for (const [id, unit] of Object.entries(SLOTS)) {
    if (unit.code.trim()) codes[id] = unit.code;
  }
  window.__pgSlots = codes;
}

interface InlineSlotProps {
  slot: SlotId;
  className?: string;
  /**
   * card（默认）：带边框卡片，适合侧栏 / 文末这类需要与页面模块区分的地方；
   * bare：不套卡片、不裁剪溢出，横幅按原始尺寸直接呈现——正文中段的 728×90
   * 比 42rem 正文栏宽，套 card 的 overflow-hidden 会被裁掉两侧。
   */
  variant?: 'card' | 'bare';
}

/** 原生广告内容高度低于此值视为「尚未渲染 / 空容器」 */
const MIN_FILLED = 40;
/** iframe 创建后这么久仍无内容，判定为无填充，隐藏广告位 */
const FILL_TIMEOUT = 8000;
/**
 * 承载广告代码的同源页面（public/embed/slot.html）。
 * - 路径与文件名刻意中性：ad-frame / adframe / ads 这类名字会被常见拦截规则直接屏蔽，
 *   iframe 被拦，里面 Adsterra 的反拦截脚本也就没机会运行；
 * - 线上 Cloudflare Pages 会把 *.html 308 到无后缀地址，直接请求 /embed/slot 省一次跳转；
 *   本地 Vite 不认无后缀地址（会回落成 SPA 首页），开发环境仍用 .html。
 */
const SLOT_PAGE = import.meta.env.DEV ? '/embed/slot.html' : '/embed/slot';

/**
 * 广告位。
 *
 * - 未配置代码 → 返回 null，页面与接入广告前完全一致；
 * - 预渲染 HTML 里只有一个预留高度的占位框（服务端与客户端首帧一致，不产生 hydration 差异），
 *   进入视口附近（提前 300px）才创建 iframe 加载广告，不拖慢首屏；
 * - 路由切换时随 pathname 重建 iframe，换一条新广告。
 */
const InlineSlot: React.FC<InlineSlotProps> = ({ slot, className = '', variant = 'card' }) => {
  const enabled = isSlotEnabled(slot);
  const { pathname } = useLocation();
  if (!enabled) return null;
  if (SLOTS[slot].kind === 'script') return <ScriptSlot slot={slot} />;
  return <SlotFrame key={pathname} slot={slot} className={className} variant={variant} />;
};

/**
 * kind=script 的广告位（Social Bar 这类直接作用在视口的代码）：
 * 把 code 里的 <script src=…> 原样注入页面 head。不进 iframe——
 * 吸底/弹层类广告必须运行在主文档里才有意义。
 * 用 src 去重，StrictMode 双执行和路由切换都不会重复注入。
 */
const ScriptSlot: React.FC<InlineSlotProps> = ({ slot }) => {
  useEffect(() => {
    const code = SLOTS[slot].code;
    const srcs = Array.from(code.matchAll(/<script[^>]*\ssrc=["']([^"']+)["']/g), (m) => m[1]);
    for (const src of srcs) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const el = document.createElement('script');
      el.src = src;
      el.async = true;
      el.setAttribute('data-cfasync', 'false');
      el.setAttribute('data-pg-script', slot);
      document.head.appendChild(el);
    }
  }, [slot]);
  return null;
};

const SlotFrame: React.FC<InlineSlotProps> = ({ slot, className = '', variant = 'card' }) => {
  const unit = SLOTS[slot];
  const { t } = useI18n();
  const frameId = `s-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const slotRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [height, setHeight] = useState<number | null>(null);
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      // 降级时仍遵守外层响应式断点，不在 display:none 的侧栏里发请求。
      const loadIfShown = () => {
        if (!el.getClientRects().length) return;
        setVisible(true);
        window.removeEventListener('resize', loadIfShown);
      };
      window.addEventListener('resize', loadIfShown);
      loadIfShown();
      return () => window.removeEventListener('resize', loadIfShown);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // iframe 内容高度由 /embed/slot 通过 postMessage 回报（原生 / 横幅都会回报）。
  // Adsterra 广告是异步渲染的，容器起初是空的（高度≈0）：
  // 小于 MIN_FILLED 的回报一律忽略；出内容才把卡片显示出来，没出广告则全程隐身。
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const d = e.data as { pgSlot?: string; height?: number } | null;
      if (d && d.pgSlot === frameId && typeof d.height === 'number' && d.height >= MIN_FILLED) {
        setHeight(d.height);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [frameId]);

  // 原生与固定尺寸横幅同样适用：无填充 / 被拦截时不留空白框
  useEffect(() => {
    if (!visible || height !== null) return;
    const timer = window.setTimeout(() => setEmpty(true), FILL_TIMEOUT);
    return () => window.clearTimeout(timer);
  }, [visible, height]);

  if (empty) return null;

  const isBanner = unit.kind === 'banner';
  const filled = height !== null;
  // 广告出来前完全隐身（无卡片、无预留空位）；出来后才显形，高度按广告内容撑开。
  const boxHeight = isBanner ? unit.height : (height ?? 0);

  const bare = variant === 'bare';
  const frame = visible ? (
    <iframe
      src={`${SLOT_PAGE}?slot=${encodeURIComponent(slot)}&id=${frameId}`}
      title={t('ad.frameTitle')}
      width={isBanner ? unit.width : '100%'}
      height={boxHeight}
      scrolling="no"
      className={bare ? 'block border-0' : 'block border-0 rounded-xl'}
      style={{ width: isBanner ? unit.width : '100%', height: boxHeight, colorScheme: 'normal' }}
    />
  ) : null;

  return (
    <div ref={slotRef} className={filled ? className : 'h-px'}>
      {filled && (
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground/60">
          {t('ad.label')}
        </p>
      )}
      {bare ? (
        // bare：不套卡片、不裁剪，横幅按原始尺寸呈现（正文中段 728×90 需要）
        <div
          className={filled ? 'mx-auto' : 'h-0 overflow-hidden'}
          style={{ width: isBanner ? unit.width : undefined, height: boxHeight }}
        >
          {frame}
        </div>
      ) : (
        <div className={filled ? 'rounded-2xl border border-border/60 bg-card p-3 shadow-sm overflow-hidden' : 'h-0 overflow-hidden'}>
          <div
            className={isBanner ? 'mx-auto' : 'w-full'}
            style={{ width: isBanner ? unit.width : undefined, height: boxHeight }}
          >
            {frame}
          </div>
        </div>
      )}
    </div>
  );
};

export default InlineSlot;
