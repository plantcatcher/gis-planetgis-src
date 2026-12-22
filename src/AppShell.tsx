import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AppRoutes from './AppRoutes';
import TawkChat from '@/components/common/TawkChat';
import LangBanner from '@/components/common/LangBanner';
import InlineSlot from '@/components/common/InlineSlot';
import { useI18n } from '@/i18n/LocaleContext';

// 游戏内嵌页（/geoquiz /geoshape /geotype /chinapuzzle）占满视口、隐藏站点
// Navbar/Footer，由 iframe 全屏承载游戏本身，避免游戏自带全局样式污染主站。
const GAME_PATHS = ['/geoquiz', '/geoshape', '/geotype', '/chinapuzzle', '/geodaily', '/japanpuzzle'];

// 可视化互动地图「本体」全屏壳页（/maps/<slug>/full）同理：iframe 承载地图本体，
// 必须隐藏 Navbar/Footer/客服浮层，否则地图画面顶部会压着一条主站导航栏。
// ⚠️ 只对带 /full 后缀的壳页生效：/maps/<slug> 是地图详情页（正文页，与 /works/<slug> 同款），
//    它必须保留导航栏 —— 早期 /maps/<slug> 曾是全屏壳页，详情页迁入后这里的条件没同步改，
//    导致「详情页丢导航 + 本体页多导航」两边都反了。
const isMapFullscreen = (pathname: string) => /^\/maps\/[^/]+\/full$/.test(pathname);

/**
 * 页面骨架：CSR（App.tsx）与 SSG 预渲染（entry-server.tsx）共用同一棵渲染树。
 *
 * 两端结构必须逐字节一致，否则 hydrateRoot 会因 hydration mismatch 丢弃
 * 预渲染 DOM 并整棵重建 —— 那样爬虫执行 JS 后会看到整页 DOM 被替换。
 * 因此这里只放「会产出 DOM」的部分；仅有副作用、返回 null 的组件
 * （ScrollToTop / IntersectObserver）留在 App.tsx 里，不影响结构。
 * TawkChat 是例外：它需要 AppShell 算出的全屏状态，但只注入脚本、返回 null，
 * 不参与 DOM 结构对比。
 */
const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const isGame = GAME_PATHS.includes(pathname);
  const isFullscreen = isGame || isMapFullscreen(pathname);
  return (
    <div className="flex flex-col min-h-screen">
      {/* 键盘无障碍跳转链接：Tab 聚焦后出现，跳过导航直达正文 */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
      >
        {t('common.skipToContent')}
      </a>
      {!isFullscreen && <Navbar />}
      <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
        <AppRoutes />
      </main>
      {!isFullscreen && <Footer />}
      {/* TawkChat 只注入第三方脚本、返回 null，不参与 SSG/hydration 的 DOM 对比。 */}
      <TawkChat hidden={isFullscreen} />
      {/* Social Bar 浮动吸底条：全屏页（地图/游戏）不放，和 Tawk 一样规避遮挡画面。
          2026-12-22 起广告位 code 置空，此处渲染为空（恢复时无需改这里）。 */}
      {!isFullscreen && <InlineSlot slot="social-bar" />}
      {!isFullscreen && <LangBanner />}
    </div>
  );
};

export default AppShell;
