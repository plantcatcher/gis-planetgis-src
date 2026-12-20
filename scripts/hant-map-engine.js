/*!
 * 独立地图/游戏应用 · 共享运行时繁化简层（由 scripts/gen-map-i18n.mjs 生成，请勿手改）
 *
 * 触发：URL 带 ?lang=zh-hant。主站繁中 locale 下 MapEmbed/GameEmbed/CountryPage
 *       会自动给 iframe 追加该参数；此脚本由 /shared/map-i18n.js 按需加载。
 *
 * 机制：
 *   ① 文本节点逐节点用 OpenCC s2twp（台湾正体，含词汇）转换；
 *      用 __hantLast 记录每个节点/属性上一次的转换结果，避免 MutationObserver
 *      回调再次转换（s2twp 不幂等：長征 → 長徵）。
 *   ② 属性转换：title / placeholder / aria-label / alt。
 *   ③ MutationObserver 监听动态写入的文本/节点（图例、详情卡、提示、弹窗）。
 *   ④ 站内链接 a[href^='/'] 补 /zh-hant 前缀，繁中用户留在繁中站；
 *      静态资源与 _shared 路径不碰。
 *   ⑤ <html lang> 切为 zh-Hant。
 *
 * 转换核心与字典来自 src/lib/hant-core.mjs + src/lib/hant-dict.json，
 * 与主站 React 端使用同一份 OpenCC 数据。
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

/*__CORE__*/

  var DICT = /*__DICT__*/null;
  var convert = createHant(DICT);
  window.__hantMapConvert = convert;
  window.__mapZhHantReady = true;

  var ATTRS = ['title', 'placeholder', 'aria-label', 'alt'];
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1 };

  function hasCJK(s) {
    return /[㐀-䶿一-鿿豈-﫿]/.test(s);
  }

  function convertTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    var parent = node.parentElement;
    if (parent && SKIP_TAGS[parent.tagName]) return;
    if (parent && parent.hasAttribute && parent.hasAttribute('data-i18n-skip')) return;
    var cur = node.nodeValue || '';
    if (node.__hantLast !== undefined && node.__hantLast === cur) return;
    if (!hasCJK(cur)) {
      node.__hantLast = cur;
      return;
    }
    var next = convert(cur);
    node.__hantLast = next;
    if (next !== cur) node.nodeValue = next;
  }

  function convertAttrs(el) {
    if (!el || el.nodeType !== 1) return;
    if (el.hasAttribute && el.hasAttribute('data-i18n-skip')) return;
    var store = el.__hantAttrLast || (el.__hantAttrLast = {});
    for (var i = 0; i < ATTRS.length; i++) {
      var name = ATTRS[i];
      var v = el.getAttribute(name);
      if (v == null || v === '') continue;
      if (store[name] === v) continue;
      if (!hasCJK(v)) {
        store[name] = v;
        continue;
      }
      var nv = convert(v);
      store[name] = nv;
      if (nv !== v) el.setAttribute(name, nv);
    }
  }

  function rewriteLink(el) {
    if (!el || el.tagName !== 'A') return;
    var href = el.getAttribute('href');
    if (!href || href.charAt(0) !== '/') return;
    if (href === '/zh-hant' || href.indexOf('/zh-hant/') === 0) return;
    if (/^\/(shared|maps\/_shared|games\/_shared)\//.test(href)) return;
    if (/\.(js|css|json|png|jpe?g|svg|webp|avif|ico|woff2?|html?)(\?|#|$)/i.test(href)) return;
    el.setAttribute('href', '/zh-hant' + href);
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      convertTextNode(node);
      return;
    }
    if (node.nodeType !== 1) return;
    if (SKIP_TAGS[node.tagName]) return;
    convertAttrs(node);
    if (node.tagName === 'A') rewriteLink(node);
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) walk(kids[i]);
  }

  var busy = false;
  function onMutations(muts) {
    if (busy) return;
    busy = true;
    try {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData') {
          convertTextNode(m.target);
        } else if (m.type === 'attributes') {
          if (m.attributeName === 'href') rewriteLink(m.target);
          else convertAttrs(m.target);
        } else {
          for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        }
      }
    } finally {
      busy = false;
    }
  }

  document.documentElement.setAttribute('lang', 'zh-Hant');
  // 先观察再全量扫一遍：解析器后续写入的节点由 observer 捕获；
  // 扫描时 __hantLast 记录结果，同一节点不会被转换两次。
  var obs = new MutationObserver(onMutations);
  obs.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['title', 'placeholder', 'aria-label', 'alt', 'href'],
  });

  function boot() {
    document.documentElement.setAttribute('lang', 'zh-Hant');
    walk(document.documentElement);
    document.dispatchEvent(new CustomEvent('map-hant:ready'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
