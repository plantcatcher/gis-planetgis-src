import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, ChevronDown, Languages } from 'lucide-react';
import { useI18n } from '@/i18n/LocaleContext';
import { LANGS, LANG_LABEL, withLang, HTML_LANG } from '@/i18n/config';
import { switchTarget } from '@/i18n/useLanguage';

/** 触发按钮上的短标签 */
const SHORT: Record<string, string> = {
  zh: '中',
  'zh-hant': '繁',
  en: 'EN',
  ja: '日',
  ko: '한',
};

/**
 * 中 / 繁 / EN 语言切换菜单。
 *
 * 用 <a href> 整页跳转，不用 navigate：Router 的 basename 在初始化时就固定了，
 * 站内跳转不会重建 Router，链接会继续指向旧语言前缀（详见 src/i18n/useLanguage.ts）。
 *
 * 地址由 useLocation() 现算，不读 window.location —— 预渲染环境没有 window，
 * 读它会让 SSG 与客户端首帧不一致。useLocation 在两端都返回不含 basename 的路径，
 * 先用 withLang 补回语言前缀再交给 switchTarget。
 */
const LanguageSwitcher: React.FC = () => {
  const { lang, t } = useI18n();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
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

  const currentPath = withLang(pathname, lang);
  const aria = t('lang.switchTo', { name: LANG_LABEL[lang === 'zh' ? 'ja' : 'zh'] });

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={aria}
        title={t('lang.label')}
        className="inline-flex items-center gap-1 rounded-full h-9 px-2.5 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
      >
        <Languages className="w-4 h-4" />
        <span className="hidden sm:inline">{SHORT[lang]}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-40 rounded-lg border bg-background shadow-lg p-1.5 animate-dropdown-in"
        >
          {LANGS.map((l) => {
            const isCurrent = l === lang;
            const href = switchTarget(currentPath, l);
            return (
              <a
                key={l}
                role="menuitem"
                href={href}
                hrefLang={HTML_LANG[l]}
                lang={HTML_LANG[l]}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                  isCurrent
                    ? 'text-primary bg-primary/10 font-medium'
                    : 'hover:bg-muted hover:text-primary'
                }`}
              >
                <span>{LANG_LABEL[l]}</span>
                {isCurrent && <Check className="w-3.5 h-3.5" />}
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
