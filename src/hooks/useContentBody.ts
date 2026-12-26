import { useEffect, useState } from 'react';
import { getItem, getHantBody, getLocalizedBody, hasLocalizedContent, loadBody, type ContentType } from '@/lib/content';
import { useI18n } from '@/i18n/LocaleContext';

/**
 * 取某篇内容的正文（懒加载，语言感知）。
 *
 * 正文不再常驻 bundle（原因见 content.ts 的 loadBody 注释）：
 * - 首屏：main.tsx 已在 hydrateRoot() 之前 preloadRoute()，所以首次渲染时正文已就绪，
 *   渲染结果与预渲染 HTML 完全一致，不会 hydration mismatch；
 * - 站内客户端跳转：目标篇尚未加载，先返回 ''，loadBody() 完成后触发重渲染填入正文。
 *
 * 英文站（/en 前缀路由）下加载英文正文（content/en/<folder>/<slug>.md）：
 * 有英文版返回英文正文；没有英文版返回 ''（此时该页本不应出现在英文站，
 * 只会因手动拼 URL 到达，由页面上的「仅中文」提示兜底，绝不回退成中文正文——
 * 否则 /en URL 下渲染中文正文，hreflang 声明与内容语言互相矛盾）。
 *
 * `loading` 仅在「客户端挂载之后、且当前篇正文尚未就绪」时为 true——
 * 首屏（SSR / hydration）阶段恒为 false，因此不会在 hydration 时引入与静态 HTML 不一致的骨架。
 */
export function useContentBody(
  type: ContentType,
  slug: string | undefined,
): { body: string; loading: boolean } {
  const item = slug ? getItem(type, slug) : undefined;
  const { lang } = useI18n();
  const [, force] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!item) return;
    if (lang === 'en' || lang === 'ja' || lang === 'ko') {
      // 无该语言版的篇目不发起加载（没有可加载的东西）
      if (!hasLocalizedContent(lang, item.type, item.slug) || getLocalizedBody(lang, item.type, item.slug) !== undefined) return;
    } else if (lang === 'zh-hant') {
      if (getHantBody(item.type, item.slug) !== undefined) return;
    } else if (item.body) {
      return;
    }
    let alive = true;
    loadBody(item.type, item.slug, lang).then(() => {
      if (alive) force((n) => n + 1);
    });
    return () => {
      alive = false;
    };
    // item 以 type/slug/lang 标识：切篇或切语言时重新触发加载
  }, [item?.type, item?.slug, lang]);

  const body =
    lang === 'en' || lang === 'ja' || lang === 'ko'
      ? item && slug
        ? getLocalizedBody(lang, type, slug) ?? ''
        : ''
      : lang === 'zh-hant'
        ? item && slug
          ? getHantBody(type, slug) ?? ''
          : ''
        : (item?.body ?? '');
  return { body, loading: mounted && !!item && !body };
}
