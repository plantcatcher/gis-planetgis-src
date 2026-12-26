import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Button } from '@/components/ui/button';
import { Menu, X, User, ChevronDown, Search } from 'lucide-react';
import HotBadge from '@/components/common/HotBadge';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';
import { useLearningData } from '@/hooks/useLearning';
import { computeStreak } from '@/services/learningService';
import { useI18n } from '@/i18n/LocaleContext';
import { KIDS_NAV } from '@/data/kidsNav';
import { isContentLang } from '@/i18n/config';

const Navbar = () => {
  const location = useLocation();
  const { t, lang } = useI18n();

  // 地理课堂首期在简中与繁中开放。
  // 文案随语言走（不能在模块级写死中文）；路径保持语言无关：英文站由 Router 的 /en basename 自动补前缀。
  const navLinks: { name: string; path: string; hot?: boolean }[] = [
    { name: t('nav.learn'), path: '/learn' },
    { name: t('nav.maps'), path: '/maps' },
    ...(!isContentLang(lang) ? [{ name: t('nav.classroom'), path: '/classroom' }] : []),
    { name: t('nav.games'), path: '/games' },
    { name: t('nav.tools'), path: '/tools' },
    { name: t('nav.works'), path: '/works' },
    { name: t('nav.downloads'), path: '/downloads', hot: true },
  ];

  // 「更多」下拉：按「儿童地理 / 关于站点」两组收纳次级入口。
  // 面板始终挂载在 DOM 里（只用 CSS 隐藏），预渲染 HTML 中保留全部站内链接，爬虫不依赖点击。
  // 英文站不挂「动态与规划」「GIS 资源导航」：这两页只有中文，/en 下会 301 回中文。
  const siteLinks: { name: string; path: string }[] = [
    { name: t('nav.subdomains'), path: '/subdomains' },
    ...(isContentLang(lang) ? [] : [{ name: t('nav.wiki'), path: '/wiki' }]),
    { name: t('nav.about'), path: '/about' },
    ...(isContentLang(lang) ? [] : [{ name: t('nav.changelog'), path: '/changelog' }]),
  ];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = React.useRef<HTMLDivElement>(null);
  const lastPointerType = React.useRef<string>('mouse');
  const [hidden, setHidden] = useState(false);
  const lastY = React.useRef(0);

  // 详情页（/works/xxx）也应高亮对应的一级导航。
  const isActive = (path: string) => {
    if (path.startsWith('/#')) {
      return location.pathname === '/' && location.hash === path.slice(1);
    }
    if (path === '/') return location.pathname === '/' && !location.hash;
    if (path === '/tools' && /^\/currency-map(?:\/|$)/.test(location.pathname)) return true;
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const moreActive = [...siteLinks, ...KIDS_NAV].some((l) => isActive(l.path));

  // 英文标签比中文长，桌面导航要更宽一档才放得下（xl 起展开），避免在 1024px 折行。
  const desktopNavCls = isContentLang(lang) ? 'hidden xl:flex' : 'hidden lg:flex';
  const menuBtnCls = isContentLang(lang) ? 'xl:hidden' : 'lg:hidden';

  // 学习连续天数徽标：有连学记录时在「我的学习」图标上显示天数，形成回访钩子。
  // SSG 阶段 useLearningData 返回服务快照（空），streak=0，与客户端首帧一致，无 hydration 错位。
  const learning = useLearningData();
  const streak = computeStreak(learning.profile.activeDates);

  // 首页内 section 锚点：同页平滑滚动，避免整页跳动。
  const handleNav = (e: React.MouseEvent, path: string) => {
    if (path === '/' && location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (path.startsWith('/#') && location.pathname === '/') {
      e.preventDefault();
      const id = path.slice(2);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', path);
      setMobileMenuOpen(false);
    }
  };

  // 首页：向下滚动隐藏、向上滚动或回到顶部显示；其他页常显。
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (location.pathname !== '/') {
        setHidden(false);
        document.documentElement.classList.remove('nav-hidden');
      } else if (y <= 80) {
        setHidden(false);
        document.documentElement.classList.remove('nav-hidden');
      } else if (y > lastY.current) {
        setHidden(true);
        document.documentElement.classList.add('nav-hidden');
      } else if (y < lastY.current) {
        setHidden(false);
        document.documentElement.classList.remove('nav-hidden');
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  // 点击外部 / Esc 关闭「更多」下拉
  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  const linkClass = (path: string) =>
    `inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
      isActive(path) ? 'text-primary' : 'hover:text-primary'
    }`;

  const moreLinkClass = (path: string) =>
    `block rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors ${
      isActive(path) ? 'text-primary bg-primary/10' : 'hover:bg-muted hover:text-primary'
    }`;

  return (
    // 不用 framer-motion（它会随 Navbar 打进主 bundle）：隐藏/显示改用 CSS transform 过渡。
    // 初始 hidden=false，所以预渲染 HTML 默认就是 translate-y-0 的可见态——
    // 关闭 JS 或脚本加载失败时导航栏不会「隐形」（导航是站内链接的主要入口，必须默认可见）。
    <nav
      className={`fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b transition-transform ease-out motion-reduce:transition-none ${
        hidden ? '-translate-y-full duration-300' : 'translate-y-0 duration-[400ms]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-1 sm:gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label={t('nav.home')}>
          <img
            src="https://blogphoto.planetgis.cn/PicGo/2026-02-27-favicon-dec42c.png"
            alt="Logo"
            width={32}
            height={32}
            className="w-8 h-8 rounded-full transition-transform duration-500 hover:rotate-[360deg]"
          />
          <span className="font-serif font-bold text-lg sm:text-xl tracking-tight whitespace-nowrap">
            {t('brand.name')}
          </span>
        </Link>

        {/* Desktop nav：中文 lg 起展开、英文 xl 起展开，更窄的宽度走移动端菜单，避免标签折行 */}
        <div className={`${desktopNavCls} items-center lg:gap-2 xl:gap-3 2xl:gap-4`}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={(e) => handleNav(e, link.path)}
              className={linkClass(link.path)}
            >
              {link.name}
              {link.hot && <HotBadge />}
            </Link>
          ))}

          {/* 更多：儿童地理 / 关于站点（鼠标悬停或点击展开；面板常驻 DOM） */}
          <div
            className="relative"
            ref={moreRef}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setMoreOpen(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setMoreOpen(false);
            }}
          >
            <button
              type="button"
              onPointerDown={(e) => {
                lastPointerType.current = e.pointerType || 'mouse';
              }}
              onClick={(e) => {
                // 键盘（detail=0）和触屏点击负责开合；鼠标点击只负责展开，
                // 否则 hover 刚把菜单打开、click 又立刻把它关掉。
                if (e.detail === 0 || lastPointerType.current !== 'mouse') {
                  setMoreOpen((v) => !v);
                } else {
                  setMoreOpen(true);
                }
              }}
              aria-haspopup="true"
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium transition-colors ${
                moreActive || moreOpen ? 'text-primary' : 'hover:text-primary'
              }`}
            >
              {t('nav.more')}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            <div
              className={`absolute right-0 top-full z-50 w-[480px] max-w-[90vw] pt-2 transition-all duration-150 ${
                moreOpen
                  ? 'visible opacity-100 translate-y-0 pointer-events-auto'
                  : 'invisible opacity-0 -translate-y-1 pointer-events-none'
              }`}
            >
              <div className="rounded-xl border bg-background shadow-xl p-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t('nav.kidsGroup')}
                  </div>
                  <div className="space-y-0.5">
                    {KIDS_NAV.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setMoreOpen(false)}
                        className={moreLinkClass(link.path)}
                      >
                        {t(link.labelKey)}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t('nav.groupSite')}
                  </div>
                  <div className="space-y-0.5">
                    {siteLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setMoreOpen(false)}
                        className={moreLinkClass(link.path)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2 xl:gap-3">
          {/* 全站搜索入口：桌面与移动端共用。此前只有首页侧栏有搜索框，
              进入其他页面（尤其移动端）就完全无法搜索。 */}
          <Button
            asChild
            variant="ghost"
            size="icon"
            className={`rounded-full ${isActive('/search') ? 'text-primary bg-primary/10' : ''}`}
            aria-label={t('common.search')}
          >
            <Link to="/search">
              <Search className="w-5 h-5" />
            </Link>
          </Button>
          <div className="hidden sm:contents">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
          <Button
            asChild
            variant="ghost"
            size="icon"
            className={`relative rounded-full ${isActive('/my') ? 'text-primary bg-primary/10' : ''}`}
            aria-label={t('nav.myLearning')}
          >
            <Link to="/my">
              <User className="w-5 h-5" />
              {streak > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 inline-flex items-center justify-center rounded-full bg-orange-500 text-white text-[10px] font-bold leading-none tabular-nums">
                  {streak}
                </span>
              )}
            </Link>
          </Button>
          <button
            className={`${menuBtnCls} inline-flex size-11 items-center justify-center rounded-full hover:bg-muted`}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav：所有入口按组直出，不再藏在第二层折叠里 */}
      {mobileMenuOpen && (
        <div className={`${menuBtnCls} bg-background border-b animate-menu-in max-h-[calc(100vh-4rem)] overflow-y-auto`}>
          <div className="px-4 py-4 flex flex-col gap-5">
            <div className="flex items-center justify-end gap-3 border-b pb-2 sm:hidden">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            <div className="flex flex-col gap-3">
              <Link
                to="/"
                onClick={(e) => {
                  handleNav(e, '/');
                  setMobileMenuOpen(false);
                }}
                className={`text-sm font-medium ${isActive('/') ? 'text-primary' : 'hover:text-primary'}`}
              >
                {t('nav.home')}
              </Link>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(e) => {
                    handleNav(e, link.path);
                    setMobileMenuOpen(false);
                  }}
                  className={linkClass(link.path)}
                >
                  {link.name}
                  {link.hot && <HotBadge />}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-border/60">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t('nav.kidsGroup')}
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {KIDS_NAV.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-sm font-medium transition-colors ${
                      isActive(link.path) ? 'text-primary' : 'hover:text-primary'
                    }`}
                  >
                    {t(link.labelKey)}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border/60">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t('nav.groupSite')}
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {siteLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-sm font-medium transition-colors ${
                      isActive(link.path) ? 'text-primary' : 'hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
