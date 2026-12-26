// 语言切换的目标地址计算。
//
// ⚠️ 切换语言必须整页跳转（<a href> 而非 navigate）：Router 的 basename 是
//    初始化参数，非默认语言站整体挂在 /en 或 /zh-hant 下，站内 SPA 跳转不会重建 Router，
//    继续用 navigate 会让所有 <Link> 仍指向旧语言前缀。

import type { Lang } from './config';
import { hasLocalizedVersion, hasZhHantVersion, stripLang, withLang } from './config';

/**
 * 计算切到 target 语言后该去哪个地址。
 *
 * 有没有英文版一律问 hasEnglishVersion()：静态页与列表页整目录放开，
 * 详情页按「content/en/ 下是否真有同 slug 的 md」逐篇判断（见 config.ts）。
 * 对没有英文版的路径（未翻译的详情页、标签页 /tag/xxx、地图壳页 /maps/x/full），
 * 直接加前缀会落到 404，因此回退到该板块的英文列表页（/en/learn）——
 * 总比把人扔进死链好。新翻一篇只需加 content/en/ 下的 md，这里自动生效。
 *
 * 繁中站（zh-hant）是全量镜像，每条简中路由都有对应页面，直接用同路径加前缀即可。
 */
export function switchTarget(currentPath: string, target: Lang): string {
  const base = stripLang(currentPath || '/');
  if (target === 'zh-hant' && !hasZhHantVersion(base)) {
    return withLang('/', target);
  }
  if ((target === 'en' || target === 'ja' || target === 'ko') && !hasLocalizedVersion(base, target)) {
    // 逐级向上退到「确有该语言版」的最近一级：
    //   /learn/xxx      -> /learn      （板块列表页）
    //   /maps/x/full    -> /maps
    //   /tag/地理       -> /           （/xx/tag 也不存在，不能再退到它）
    const segs = base.split('/').filter(Boolean);
    while (segs.length > 0) {
      segs.pop();
      const up = `/${segs.join('/')}`.replace(/\/+$/, '') || '/';
      if (hasLocalizedVersion(up, target)) return withLang(up, target);
    }
    return withLang('/', target);
  }
  return withLang(base, target);
}
