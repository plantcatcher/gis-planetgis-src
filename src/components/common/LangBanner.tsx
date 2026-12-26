import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Languages, X } from 'lucide-react';
import { useI18n } from '@/i18n/LocaleContext';
import { withLang, type Lang } from '@/i18n/config';
import { switchTarget } from '@/i18n/useLanguage';

const DISMISS_KEY = 'planetgis.langBanner.dismissed';

/**
 * 「本站有英文版 / 繁體版」提示浮层。
 *
 * 只对浏览器语言偏好与当前站点语言不同的访客出现一次（简中站：英文或繁体偏好；
 * 繁中站：英文偏好）；关掉后写 localStorage，不再打扰。
 *
 * ⚠️ 状态初始必须是 null（不显示）：预渲染环境没有 window / navigator / localStorage，
 *    若首帧就按浏览器语言算出 target，服务端产出的 DOM 与客户端首帧不一致，
 *    hydrateRoot 会判 mismatch 并整棵重建。判定一律推迟到 useEffect 里做。
 */
const LangBanner: React.FC = () => {
  const { lang, t } = useI18n();
  const { pathname } = useLocation();
  const [target, setTarget] = useState<Lang | null>(null);

  useEffect(() => {
    if (lang !== 'zh') return;
    if (typeof navigator === 'undefined') return;
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      /* 隐私模式下 localStorage 可能抛错，按未关闭处理 */
    }
    if (dismissed) return;

    const prefs = (
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language]
    ).filter(Boolean) as string[];
    const hasZh = prefs.some((l) => /^zh\b/i.test(l));
    if (!hasZh) {
      if (prefs.some((l) => /^ja\b/i.test(l))) {
        setTarget('ja');
        return;
      }
      if (prefs.some((l) => /^ko\b/i.test(l))) {
        setTarget('ko');
        return;
      }
      if (prefs.some((l) => /^en\b/i.test(l))) {
        setTarget('en');
        return;
      }
    }
    if (lang === 'zh') {
      const wantsHant = prefs.some((l) => /^zh[-_](hant|tw|hk|mo)\b/i.test(l));
      const hasSimplified = prefs.some((l) => /^zh[-_](hans|cn|sg)\b/i.test(l));
      if (wantsHant && !hasSimplified) setTarget('zh-hant');
    }
  }, [lang]);

  const dismiss = () => {
    setTarget(null);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* 写不进去也不影响本次关闭 */
    }
  };

  if (target === null) return null;

  const href = switchTarget(withLang(pathname, lang), target);
  const bannerText =
    target === 'zh-hant'
      ? t('lang.hantBannerText')
      : target === 'ja'
        ? '本站已提供日文版。'
        : target === 'ko'
          ? '本站已提供韩文版。'
          : t('lang.bannerText');
  const bannerAction =
    target === 'zh-hant'
      ? t('lang.hantBannerAction')
      : target === 'ja'
        ? '切换到日文'
        : target === 'ko'
          ? '切换到韩文'
          : t('lang.bannerAction');

  return (
    <div className="fixed bottom-24 left-4 right-4 sm:bottom-4 sm:left-auto sm:right-24 sm:max-w-sm z-[60]">
      <div className="flex items-start gap-3 rounded-xl border border-border bg-background/95 backdrop-blur-md shadow-lg p-4">
        <Languages className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug">{bannerText}</p>
          <a
            href={href}
            hrefLang={target === 'zh-hant' ? 'zh-Hant' : target === 'ja' ? 'ja' : target === 'ko' ? 'ko' : 'en'}
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
          >
            {bannerAction} →
          </a>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label={t('lang.bannerDismiss')}
          title={t('lang.bannerDismiss')}
          className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default LangBanner;
