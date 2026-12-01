/*!
 * 互动地图 · 面板广告位注入器（与 map-i18n.js 平级的共享脚本）
 *
 * 作用：在地图 app 自己的「图层与显示」面板底部塞一个 320×50 广告
 *       （/embed/slot iframe，广告代码在主站 src/config/slots.ts 的 map-panel）。
 *
 * 只会在以下情况生效：
 *   - 地图被嵌在主站 /maps/<slug>/full 的 iframe 里（top 窗口挂有 __pgSlots）；
 *     直接打开地图裸页面时没有任何副作用，等于没加载这段脚本。
 *   - 面板结构命中已知选择器之一（panelBody / side-panel / ctrlPanel / legend / panel）。
 *
 * 广告 iframe 里执行的仍是主站配置的 Adsterra 代码，与详情页同一套隔离方式。
 * 面板宽于 320 才放得下 320×50；更窄的面板用 transform 等比缩放，保证不破版。
 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var SLOT_ID = 'map-panel';
  var BANNER_W = 320;
  var BANNER_H = 50;
  // 线上 Cloudflare 会把 .html 308 到无后缀；地图页始终给 iframe 显式 .html 地址最稳，
  // 与主站 InlineSlot 的 DEV 分支一致（本地 Vite 同样认这个地址）。
  var AD_PAGE = '/embed/slot.html';

  // 面板容器候选：按已知结构兜底，取第一个命中的。
  var PANEL_SELECTORS = ['#panelBody', '#side-panel', '#ctrlPanel', '#legend', '#panel', '.panel-body', '.side-panel', '.panel'];

  function hasAdConfig() {
    try { return !!(top && top.__pgSlots && top.__pgSlots[SLOT_ID]); } catch (e) { return false; }
  }

  function mount() {
    if (!hasAdConfig()) return;
    var panel = null;
    for (var i = 0; i < PANEL_SELECTORS.length; i++) {
      panel = document.querySelector(PANEL_SELECTORS[i]);
      if (panel) break;
    }
    if (!panel || panel.querySelector('[data-pg-slot]')) return;

    // 面板刚挂载时 clientWidth 可能为 0（display 未生效），此时不缩放、按原宽放。
    var avail = panel.clientWidth;
    var scale = avail > 8 ? Math.min(1, (avail - 16) / BANNER_W) : 1;

    var wrap = document.createElement('div');
    wrap.setAttribute('data-pg-slot', SLOT_ID);
    wrap.style.cssText = 'margin-top:10px;text-align:center;overflow:hidden;height:' + Math.round(BANNER_H * scale) + 'px;';

    var inner = document.createElement('div');
    inner.style.cssText = 'width:' + BANNER_W + 'px;height:' + BANNER_H + 'px;margin:0 auto;transform:scale(' + scale + ');transform-origin:top center;';

    var iframe = document.createElement('iframe');
    iframe.src = AD_PAGE + '?slot=' + SLOT_ID + '&id=map-panel';
    iframe.title = 'Sponsored content';
    iframe.setAttribute('scrolling', 'no');
    iframe.style.cssText = 'width:' + BANNER_W + 'px;height:' + BANNER_H + 'px;border:0;display:block;';

    inner.appendChild(iframe);
    wrap.appendChild(inner);
    panel.appendChild(wrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
