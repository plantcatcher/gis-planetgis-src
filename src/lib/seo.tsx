// 零依赖的 SEO 头管理：同一套实现同时支持客户端（CSR）与服务端预渲染（SSG）。
// 不依赖 react-helmet-async，避免其在 Vite SSR 下因 CJS/ESM 互操作报错。
//
// 原理：
// - 客户端：组件挂载/更新时通过 useEffect 直接写入 document.head。
// - 服务端：渲染期间把 head 数据写入模块级单例；预渲染脚本在 renderToString 之后读取并注入静态 HTML。

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useI18n } from '@/i18n/LocaleContext';
import { stripLang, withLang, hasLocalizedVersion, CONTENT_LANGS, HREFLANG, HTML_LANG, OG_LOCALE, type Lang } from '@/i18n/config';
import { zh as dictZh } from '@/i18n/dict.zh';
import { en as dictEn } from '@/i18n/dict.en';
import { ja as dictJa } from '@/i18n/dict.ja';
import { ko as dictKo } from '@/i18n/dict.ko';
import { hant } from '@/lib/hant';
import { registerPageTitle } from '@/lib/page-title';

export interface HeadData {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: string;
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
}

/** 站点默认 keywords（与 index.html 模板里的静态 meta 保持一致）：
 *  页面未提供 keywords 时回退到它，避免站内跳转后残留上一页的关键词。 */
export const SITE_KEYWORDS =
  '地理科普, GIS, 海平面模拟, 地形分析, 城市路网, 星空观测, 气候变化, 可视化, 地理工具, PlanetGIS, 星球小捕手';

/** 日/韩站缺省关键词（页面未提供 keywords 时使用） */
const SITE_KEYWORDS_JA =
  '地理, GIS, インタラクティブマップ, 地理クイズ, 海面上昇シミュレーション, 地形解析, 地図, PlanetGIS, プラネットキャッチャー';
const SITE_KEYWORDS_KO =
  '지리, GIS, 인터랙티브 지도, 지리 퀴즈, 해수면 상승 시뮬레이션, 지형 분석, 지도, PlanetGIS, 플래닛 캐처';

/** 品牌名按语言取：中文「星球小捕手」/ 繁体「星球小捕手」（转繁）/ 英文「Planet Catcher」/ 日韩各自译名 */
function brandOf(lang: Lang): string {
  if (lang === 'en') return dictEn['brand.name'];
  if (lang === 'ja') return dictJa['brand.name'];
  if (lang === 'ko') return dictKo['brand.name'];
  if (lang === 'zh-hant') return hant(dictZh['brand.name']);
  return dictZh['brand.name'];
}

export interface AlternateLink {
  hreflang: string;
  href: string;
}

/** 站点 baseURL：全站 canonical / OG / 结构化数据的唯一来源 */
export const SITE = 'https://planetgis.cn';

/**
 * 站点作者（E-E-A-T / GEO）：文章 JSON-LD 的 author 用真实的人而非品牌组织，
 * AI 引擎引用时能落到具体作者；About 页同时输出同一个 Person（@id 相同，互相印证）。
 */
export const AUTHOR = {
  '@type': 'Person',
  '@id': `${SITE}/about#zayn-huang`,
  name: 'Zayn Huang',
  alternateName: '星球小捕手',
  url: `${SITE}/about`,
  jobTitle: '地理科普作者 · GIS 开发者',
  sameAs: [
    'https://weibo.com/u/5860040514',
    'https://space.bilibili.com/31959835',
    'https://www.xiaohongshu.com/user/profile/5f91772d00000000010077da',
    'https://www.youtube.com/@ZaynHuang',
    'https://blog.planetgis.cn',
  ],
} as const;
/** 繁中站的结构化数据作者：静态 AUTHOR 的字段逐项转繁并把 url 指向繁中关于页。 */
export function localizeAuthor(lang: Lang) {
  if (lang === 'zh-hant') {
    return {
      ...AUTHOR,
      alternateName: hant(AUTHOR.alternateName),
      jobTitle: hant(AUTHOR.jobTitle),
      url: `${SITE}${withLang('/about', 'zh-hant')}`,
    };
  }
  if (lang === 'ja') {
    return {
      ...AUTHOR,
      alternateName: dictJa['brand.name'],
      jobTitle: '地理ライター・GIS開発者',
      url: `${SITE}${withLang('/about', 'ja')}`,
    };
  }
  if (lang === 'ko') {
    return {
      ...AUTHOR,
      alternateName: dictKo['brand.name'],
      jobTitle: '지리 콘텐츠 작가 · GIS 개발자',
      url: `${SITE}${withLang('/about', 'ko')}`,
    };
  }
  return AUTHOR;
}

const DEFAULT_OG = 'https://blogphoto.planetgis.cn/PicGo/2026-02-27-favicon-dec42c.png';
/** 判断一个图片地址是否已是绝对 URL（http/https），用于决定是否补站点前缀 */
const ABSOLUTE_URL = /^https?:\/\//i;

/**
 * 由路由 pathname 生成规范地址（canonical）。
 *
 * 规范形式统一为「无末尾斜杠」，与 Cloudflare Pages 上的扁平 `.html` 产物
 * （dist/about.html -> /about）严格对齐：爬虫命中的就是 200 页面本身，
 * 不会再经过 308 斜杠归一化。这是百度抓取诊断标记「有跳转」的根源之一。
 */
export function buildCanonical(pathname: string): string {
  let p = pathname || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  p = p.split('?')[0].split('#')[0];
  if (p !== '/') p = p.replace(/\/+$/, '');
  return p === '/' ? `${SITE}/` : `${SITE}${p}`;
}

// 服务端渲染期间收集的 head 数据（每次路由渲染前需 reset）。
let ssrHead: HeadData = {};
let ssrJsonLd: object[] = [];
let ssrAlternates: AlternateLink[] = [];

export function resetSsrHead(): void {
  ssrHead = {};
  ssrJsonLd = [];
  ssrAlternates = [];
}
export function getSsrHead(): HeadData {
  return ssrHead;
}
export function getSsrJsonLd(): object[] {
  return ssrJsonLd;
}
export function getSsrAlternates(): AlternateLink[] {
  return ssrAlternates;
}

/**
 * 给显式传入的 canonical 补上语言前缀。
 *
 * 站内多个页面直接写死 canonical（如 Listing 的 `https://planetgis.cn/${m.base}`、
 * ContentDetail 的 `https://planetgis.cn/${basePath[type]}/${item.slug}`）。
 * 英文站下这些常量会指回中文地址，既不是自引用，也与 hreflang 自相矛盾，
 * check-seo 会直接判「canonical 不自引用」让构建失败。
 * 与其逐个页面改，不如在这里统一按当前语言重写前缀——调用方照旧传无语言的地址。
 *
 * ⚠️ 只重写 path，不动 query / hash：canonical 里带它们本身也不规范。
 */
export function localizeCanonical(url: string, lang: Lang): string {
  const bare = url.replace(/^https?:\/\/[^/]+/i, '') || '/';
  return SITE + withLang(stripLang(bare), lang);
}

/**
 * 生成 hreflang：zh-CN + x-default，有英文版时再加 en。
 *
 * x-default 指向中文版——中文是默认语言，未匹配到任何语言的访问者应落在中文站。
 * ⚠️ 路径都基于「去掉语言前缀的同一路径」，保证互为对应版本；
 *    若直接拿带 /en 前缀的 pathname 去算，英文页会声明自己的英文 URL 为 en 版、
 *    中文版却变成 /en/en/... 的死链。
 *
 * ⚠️ **不要无条件输出 en**。详情页（/learn/xxx 等）在 dist 里没有 /en 版本，
 *    声明 hreflang="en" 等于告诉搜索引擎「英文版在 /en/learn/xxx」，而那是 404。
 *    是否真有英文版一律问 hasEnglishVersion()（与 site-routes.mjs 的预渲染清单对齐）。
 */
export function buildAlternates(pathname: string): AlternateLink[] {
  const base = stripLang(pathname);
  const list: AlternateLink[] = [{ hreflang: 'zh-CN', href: buildCanonical(base) }];
  if (hasLocalizedVersion(base, 'zh-hant')) {
    list.push({ hreflang: 'zh-Hant', href: buildCanonical(withLang(base, 'zh-hant')) });
  }
  for (const lang of CONTENT_LANGS) {
    if (hasLocalizedVersion(base, lang)) {
      list.push({ hreflang: HREFLANG[lang], href: buildCanonical(withLang(base, lang)) });
    }
  }
  list.push({ hreflang: 'x-default', href: buildCanonical(base) });
  return list;
}

interface PageMetaProps {
  title: string;
  description: string;
  /** Canonical URL；缺省由当前路由 pathname 自动推导（自引用） */
  canonical?: string;
  /** Open Graph 图片 */
  image?: string;
  /** og:type：文章/学习页传 'article'，其余缺省 'website' */
  type?: 'website' | 'article';
  /** 页面级 keywords；缺省回退站点默认词表 */
  keywords?: string[];
  /** article 类型的发布 / 更新时间（ISO 日期），输出 article:published_time / article:modified_time */
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * meta description 截断：搜索结果页只展示约 80（百度）~150（Google）个汉字，
 * 过长的摘要会被引擎截在任意位置，甚至被判为堆砌而改用正文摘录。
 * 这里只截 <meta> 用的描述（页面上的导语原样展示），尽量断在句末标点。
 */
const META_DESC_MAX = 150;
export function clampDescription(desc: string, max = META_DESC_MAX): string {
  const s = (desc || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const end = Math.max(...['。', '！', '？', '；', '.', '!', '?'].map((c) => cut.lastIndexOf(c)));
  return end >= max * 0.6 ? cut.slice(0, end + 1) : `${cut.slice(0, max - 1)}…`;
}

/** 英文标题过长（en/downloads 的长文件名、content/en frontmatter 原样传入）会在 SERP 被截断；
 *  只截 <title>/og/twitter/meta，正文 H1、JSON-LD 仍显示完整标题。尽量断在单词/分隔符边界。
 *  中文标题本身很短，不传 lang='en' 时原样返回。 */
const TITLE_MAX_EN = 70;
export function clampTitle(title: string, lang: Lang = 'zh'): string {
  if (lang !== 'en' || title.length <= TITLE_MAX_EN) return title;
  const cut = title.slice(0, TITLE_MAX_EN - 1);
  const boundary = Math.max(cut.lastIndexOf(' '), cut.lastIndexOf('/'), cut.lastIndexOf('—'));
  return `${(boundary >= TITLE_MAX_EN * 0.5 ? cut.slice(0, boundary) : cut).trimEnd()}…`;
}

export function PageMeta({ title, description: rawDescription, canonical, image, type = 'website', keywords, publishedTime, modifiedTime }: PageMetaProps) {
  const { lang } = useI18n();
  const description = clampDescription(rawDescription);
  const pageTitle = clampTitle(title, lang);
  // 缺省 canonical 由当前路由生成，保证「自引用」。
  // 旧实现是用页面标题拼 URL（`${SITE}/${title.split(' ')[0]}`），会产出
  // https://planetgis.cn/星球小捕手 这类根本不存在的地址，被搜索引擎判定为
  // 指向其它 URL —— 百度抓取诊断的「有跳转」标记即源于此，务必不要改回去。
  //
  // ⚠️ useLocation().pathname 不含 Router 的 basename（英文站下是 /learn 而非 /en/learn），
  //    直接拿它算 canonical 会让英文页把中文 URL 声明成自己的规范地址。
  //    必须先用 withLang 补回语言前缀。
  const { pathname } = useLocation();
  const canonicalUrl = canonical
    ? localizeCanonical(canonical, lang)
    : buildCanonical(withLang(pathname, lang));
  const alternates = buildAlternates(pathname);
  const brand = brandOf(lang);
  // 繁中站：页面传入的关键词 / 缺省默认关键词一并转繁
  const resolvedKeywords =
    lang === 'zh-hant'
      ? (keywords && keywords.length ? keywords : SITE_KEYWORDS.split(', ')).map((k) => hant(k))
      : keywords && keywords.length
        ? keywords
        : lang === 'ja'
          ? SITE_KEYWORDS_JA.split(', ')
          : lang === 'ko'
            ? SITE_KEYWORDS_KO.split(', ')
            : SITE_KEYWORDS.split(', ');
  // og:image / twitter:image 必须是绝对 URL——社交平台与结构化数据都不接受相对路径。
  // content/works 允许直接引用站内自托管封面（如 /maps/<slug>/cover.jpg），这里统一补全；
  // 已是绝对地址（blogphoto 图床等）原样透传。
  const ogImage = image
    ? ABSOLUTE_URL.test(image)
      ? image
      : `${SITE}${image.startsWith('/') ? '' : '/'}${image}`
    : DEFAULT_OG;

  // 渲染期就把标题登记给埋点，供 AnalyticsTracker 取用（见 lib/page-title.ts）。
  // 必须在渲染期而不是 effect 里：AnalyticsTracker 与 AppShell 是兄弟节点，
  // 它的 effect 声明在前、先于 PageMeta 的 effect 执行，读 document.title 会读到上一页。
  // 而 document.title 本身还会被 Tawk.to 客服挂件每秒改写（「N 条新消息」）。
  // 只登记、不读 document.title，标题就只来自这一个来源。
  if (typeof window !== 'undefined') registerPageTitle(pathname, pageTitle);

  // 客户端：直接操作 document.head
  useEffect(() => {
    document.title = pageTitle;
    setMeta('description', description);
    setMeta('og:title', pageTitle, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:url', canonicalUrl, 'property');
    setMeta('og:image', ogImage, 'property');
    setMeta('og:type', type, 'property');
    // keywords 未提供时回退站点默认词表，避免站内跳转后残留上一页的关键词
    setMeta('keywords', resolvedKeywords.join(', '));
    if (type === 'article') {
      if (publishedTime) setMeta('article:published_time', publishedTime, 'property');
      if (modifiedTime) setMeta('article:modified_time', modifiedTime, 'property');
    } else {
      // 从文章页跳回普通页时清掉残留的 article:* meta
      removeMeta('article:published_time', 'property');
      removeMeta('article:modified_time', 'property');
    }
    setMeta('og:site_name', brand, 'property');
    setMeta('og:locale', OG_LOCALE[lang] || OG_LOCALE.zh, 'property');
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', pageTitle);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage);
    setCanonical(canonicalUrl);
    setAlternates(alternates);
    const webPageLd = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: pageTitle,
      description,
      url: canonicalUrl,
      inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
      isPartOf: { '@type': 'WebSite', name: brand, url: SITE },
    };
    setJsonLd(webPageLd);
    // 站内跳转 / 卸载时移除本页的 WebPage 结构化数据，避免旧页面的节点在 <head> 里累积
    return () => removeJsonLd(JSON.stringify(webPageLd));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageTitle, description, canonicalUrl, ogImage, lang, brand, type, resolvedKeywords.join(','), publishedTime, modifiedTime]);

  // 服务端：收集到模块级单例
  if (typeof window === 'undefined') {
    ssrHead = {
      title: pageTitle,
      description,
      canonical: canonicalUrl,
      image: ogImage,
      type,
      keywords: resolvedKeywords,
      publishedTime: type === 'article' ? publishedTime : undefined,
      modifiedTime: type === 'article' ? modifiedTime : undefined,
    };
    ssrAlternates = alternates;
    ssrJsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: pageTitle,
      description,
      url: canonicalUrl,
      inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
      isPartOf: { '@type': 'WebSite', name: brand, url: SITE },
    });
  }

  return null;
}

/**
 * 注入额外的 JSON-LD 结构化数据（如面包屑 BreadcrumbList）。
 * 客户端用 useEffect 写入 <script>，服务端推入 ssrJsonLd 单例。
 */
export function useJsonLd(obj: object): void {
  const key = JSON.stringify(obj);
  useEffect(() => {
    setJsonLd(obj);
    // 组件卸载时移除该 script，避免路由切换后残留
    return () => removeJsonLd(key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (typeof window === 'undefined') {
    ssrJsonLd.push(obj);
  }
}

// ---------- 客户端 DOM 操作 ----------
function setMeta(key: string, content: string, attr: 'name' | 'property' = 'name') {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(key: string, attr: 'name' | 'property' = 'name') {
  if (typeof document === 'undefined') return;
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

function setCanonical(href: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** 写入 hreflang 三件套。每次先清掉旧的，避免站内跳转后残留上一个语言版本的声明。 */
function setAlternates(list: AlternateLink[]) {
  if (typeof document === 'undefined') return;
  document.head
    .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][data-hreflang]')
    .forEach((el) => el.remove());
  for (const a of list) {
    const el = document.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', a.hreflang);
    el.setAttribute('href', a.href);
    el.setAttribute('data-hreflang', '1');
    document.head.appendChild(el);
  }
}

function setJsonLd(obj: object) {
  if (typeof document === 'undefined') return;
  const key = JSON.stringify(obj);
  const id = hashKey(key);
  let el = document.head.querySelector<HTMLScriptElement>(
    `script[data-jsonld="${id}"]`
  );
  if (!el) {
    // SSG 预渲染已把结构化数据直接写进 <head>（未带 data-jsonld 标记）。
    // 水合后若内容完全一致，直接复用该节点并打标，避免同一份 JSON-LD 在页面里出现两次。
    const existing = Array.from(
      document.head.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]:not([data-jsonld])')
    ).find((s) => (s.textContent || '').trim() === key);
    if (existing) {
      existing.setAttribute('data-jsonld', id);
      el = existing;
    }
  }
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.setAttribute('data-jsonld', hashKey(key));
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(obj);
}

function removeJsonLd(key: string) {
  if (typeof document === 'undefined') return;
  const el = document.head.querySelector<HTMLScriptElement>(
    `script[data-jsonld="${hashKey(key)}"]`
  );
  if (el) el.remove();
}

function hashKey(s: string): string {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return `j${h}`;
}
