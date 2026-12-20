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

const Navbar = () => {
  const location = useLocation();
  const { t, lang } = useI18n();

  // 导航文案随语言走，所以数组必须在组件内构造（不能在模块级写死中文）。
  // 路径保持语言无关：英文站由 Router 的 /en basename 自动补前缀。
  const navLinks: { name: string; path: string; hot?: boolean }[] = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.learn'), path: '/learn' },
    { name: t('nav.works'), path: '/works' },
    { name: t('nav.maps'), path: '/maps' },
    { name: t('nav.games'), path: '/games' },
    { name: t('nav.tools'), path: '/tools' },
    { name: t('nav.downloads'), path: '/downloads', hot: true },
  ];

  // 收敛进「更多」下拉：子站导航 / 关于我们 / 动态与规划
  // 英文站不挂「动态与规划」：content/changelog.md 只有中文维护，/en/changelog
  // 会是一整页中文（英文首页也已隐藏该版块），入口一并撤掉，免得把英文读者带进中文页。
  const moreLinks: { name: string; path: string }[] = [
    { name: t('nav.subdomains'), path: '/subdomains' },
    { name: t('nav.about'), path: '/about' },
    ...(lang === 'en' ? [] : [{ name: t('nav.changelog'), path: '/changelog' }]),
  ];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const moreRef = React.useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  const lastY = React.useRef(0);

  // 详情页（/works/xxx）也应高亮对应的一级导航。
  const isActive = (path: string) => {
    if (path.startsWith('/#')) {
      return location.pathname === '/' && location.hash === path.slice(1);
    }
    if (path === '/') return location.pathname === '/' && !location.hash;
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const moreActive = [...moreLinks, ...KIDS_NAV].some((l) => isActive(l.path));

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
    setMobileMoreOpen(false);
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

  return (
    // 不用 framer-motion（它会随 Navbar 打进主 bundle）：隐藏/显示改用 CSS transform 过渡。
    // 初始 hidden=false，所以预渲染 HTML 默认就是 translate-y-0 的可见态——
    // 关闭 JS 或脚本加载失败时导航栏不会「隐形」（导航是站内链接的主要入口，必须默认可见）。
    <nav
      className={`fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b transition-transform ease-out motion-reduce:transition-none ${
        hidden ? '-translate-y-full duration-300' : 'translate-y-0 duration-[400ms]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://blogphoto.planetgis.cn/PicGo/2026-02-27-favicon-dec42c.png"
            alt="Logo"
            width={32}
            height={32}
            className="w-8 h-8 rounded-full transition-transform duration-500 hover:rotate-[360deg]"
          />
          <span className="font-serif font-bold text-xl tracking-tight">
            {t('brand.name')}
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={(e) => handleNav(e, link.path)}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                isActive(link.path)
                  ? 'text-primary'
                  : 'hover:text-primary'
              }`}
            >
              {link.name}
              {link.hot && <HotBadge />}
            </Link>
          ))}

          {/* 更多：子站导航 / 关于我们 / 动态与规划 */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              aria-haspopup="true"
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                moreActive || moreOpen ? 'text-primary' : 'hover:text-primary'
              }`}
            >
              {t('nav.more')}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-3 w-56 rounded-lg border bg-background shadow-lg p-1.5 animate-dropdown-in">
                {moreLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMoreOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-primary bg-primary/10'
                        : 'hover:bg-muted hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                {/* 儿童地理 / 教师资源入口：静态链接也由 Footer 与首页 kids 板块提供，
                    下拉只在点击后挂载，不作为爬虫发现页面的唯一来源。 */}
                <div className="mt-1 border-t border-border/60 px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {t('nav.kidsGroup')}
                </div>
                {KIDS_NAV.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMoreOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-primary bg-primary/10'
                        : 'hover:bg-muted hover:text-primary'
                    }`}
                  >
                    {t(link.labelKey)}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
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
          <LanguageSwitcher />
          <ThemeToggle />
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
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-b animate-menu-in">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={(e) => handleNav(e, link.path)}
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-primary'
                    : 'hover:text-primary'
                }`}
              >
                {link.name}
                {link.hot && <HotBadge />}
              </Link>
            ))}

            {/* 移动端：更多（可折叠） */}
            <button
              type="button"
              onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
              aria-expanded={mobileMoreOpen}
              className={`inline-flex items-center justify-between text-sm font-medium transition-colors ${
                moreActive || mobileMoreOpen ? 'text-primary' : 'hover:text-primary'
              }`}
            >
              {t('nav.more')}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${mobileMoreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileMoreOpen && (
              <div className="animate-dropdown-in">
                <div className="pl-4 flex flex-col gap-3 border-l">
                  {moreLinks.map((link) => (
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
                  <div className="pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t('nav.kidsGroup')}
                  </div>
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
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
