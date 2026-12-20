import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, BookOpen, List, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SubjectIcon } from '@/lib/subjectIcons';
import { trackSearch } from '@/lib/analytics';
import { recordSearch } from '@/services/learningService';
import HotBadge from '@/components/common/HotBadge';
import InlineSlot from '@/components/common/InlineSlot';
import { useI18n } from '@/i18n/LocaleContext';

export interface SidebarSubject {
  name: string;
  count: number;
  icon: string;
  /** 用于查询参数的原值。英文站下 name 已本地化成英文，但 /learn?subject= 仍要传中文 */
  value?: string;
}

export interface SidebarNavItem {
  id: string;
  label: string;
  meta?: string;
  /** 分组名，侧栏按此分段渲染 */
  group?: string;
  /** 是否显示 HOT 徽章（如「资料下载」） */
  hot?: boolean;
  /** 可展开的二级项（目前用于「地理知识库」下的学科方向） */
  subjects?: SidebarSubject[];
}

/**
 * 首页左侧目录栏：只做「本页目录 + 站内搜索」，不再堆叠侧站内容。
 * - 顶部检索直达 /search
 * - 「本页目录」两组：内容导航 / 关于本站，跟随滚动高亮（scrollspy），点击平滑滚动
 * - 「地理知识库」下的学科方向默认折叠，点击箭头展开（折叠时链接仍保留在 DOM 中，不影响抓取）
 * - 底部「最近更新」列表已移除：动态与规划板块本身就在页内，「动态与规划」目录项可直达
 *
 * 吸顶与限高说明：top-20 / max-h 用固定值，不读 --nav-h。
 * 首页导航栏会随滚动收起并把 --nav-h 归零，若侧栏跟着该变量变化，
 * 整栏位置与高度会与顶部栏互相拉扯并反复跳动。
 * 所有内容仍完整保留在右侧主区 DOM 中，不影响 SSG 预渲染与 SEO。
 */
const HomeSidebar: React.FC<{
  items: SidebarNavItem[];
  active: string;
}> = ({ items, active }) => {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [q, setQ] = useState('');
  const [subjectsOpen, setSubjectsOpen] = useState(false);

  const go = (id: string) => {
    const el = typeof document !== 'undefined' ? document.getElementById(id) : null;
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // 按 group 顺序切段，保持 items 原有次序
  const groups: { name: string; items: SidebarNavItem[] }[] = [];
  for (const it of items) {
    const last = groups[groups.length - 1];
    const name = it.group || t('home.sidebar.toc');
    if (!last || last.name !== name) groups.push({ name, items: [it] });
    else last.items.push(it);
  }

  return (
    <aside className="hidden lg:block lg:sticky lg:top-20 self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:overscroll-contain lg:border-r lg:border-border/60 lg:pr-5 pb-8">
      {/* 检索：全站搜索（/search），覆盖地图 / 知识库 / 资料下载 / 游戏 / 工具 */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const kw = q.trim();
          if (!kw) return;
          // 埋点关键词上报。搜索页自己的 useSearchTracking 用的是 'search' 上下文，
          // 这里用 'home' 区分来源；同一词两个上下文各记一条属预期（入口 vs 结果页）。
          trackSearch(kw, 'home');
          // 同步写入本地学习档案的搜索历史（「我的学习」页可回看与回跳）
          recordSearch(kw, 'home');
          navigate(`/search?q=${encodeURIComponent(kw)}`);
        }}
        className="relative mb-5"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('home.sidebar.searchPlaceholder')}
          className="pl-9 rounded-full text-sm"
          aria-label={t('common.search')}
        />
      </form>

      {/* 广告：搜索框与目录之间，160×300 竖幅（仅 lg 及以上有侧栏） */}
      <InlineSlot slot="home-sidebar" className="mb-5" />

      {/* 本页目录（scrollspy，分组） */}
      <nav aria-label={t('home.sidebar.toc')}>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-widest text-muted-foreground uppercase mb-2 px-3">
          <List className="w-3.5 h-3.5" />
          {t('home.sidebar.toc')}
        </div>
        {groups.map((g, gi) => (
          <div key={g.name} className={gi > 0 ? 'mt-4 pt-4 border-t border-border/40' : ''}>
            {groups.length > 1 && (
              <div className="text-[11px] font-semibold tracking-wider text-muted-foreground/70 mb-1.5 px-3">
                {g.name}
              </div>
            )}
            <ul className="space-y-0.5">
              {g.items.map((it) => {
                const on = active === it.id;
                return (
                  <li key={it.id}>
                    <div
                      className={`flex items-center gap-1 rounded-lg border-l-2 pr-2 transition-colors ${
                        on
                          ? 'border-primary bg-primary/10'
                          : 'border-transparent hover:bg-muted'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => go(it.id)}
                        className={`flex-1 min-w-0 text-left flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                          on
                            ? 'text-primary font-medium'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <span className="truncate">{it.label}</span>
                        {it.hot && <HotBadge className="shrink-0" />}
                      </button>
                      {it.meta && (
                        <span className="text-[11px] text-muted-foreground/60 tabular-nums shrink-0">
                          {it.meta}
                        </span>
                      )}
                      {it.subjects?.length ? (
                        <button
                          type="button"
                          onClick={() => setSubjectsOpen((v) => !v)}
                          aria-expanded={subjectsOpen}
                          aria-label={t('home.sidebar.subjects')}
                          title={t('home.sidebar.subjects')}
                          className="shrink-0 p-1 rounded text-muted-foreground hover:text-foreground hover:bg-background/60 transition-colors"
                        >
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              subjectsOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      ) : null}
                    </div>

                    {/* 二级：学科方向，仅在「地理知识库」项下，默认折叠；hidden 保留链接供抓取 */}
                    {it.subjects?.length ? (
                      <ul hidden={!subjectsOpen} className="mt-0.5 mb-1 space-y-0.5">
                        {it.subjects.map((s) => (
                          <li key={s.name}>
                            <Link
                              to={`/learn?subject=${encodeURIComponent(s.value || s.name)}`}
                              className="flex items-center justify-between gap-2 pl-7 pr-3 py-1 rounded-md text-[13px] text-muted-foreground/80 hover:bg-muted hover:text-foreground transition-colors"
                            >
                              <span className="inline-flex items-center gap-1.5 truncate">
                                <SubjectIcon name={s.icon} className="w-3.5 h-3.5 text-primary/70" />
                                {s.name}
                              </span>
                              <span className="text-[11px] opacity-60">{s.count}</span>
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            to="/learn"
                            className="flex items-center gap-1.5 pl-7 pr-3 py-1 rounded-md text-[13px] text-primary hover:bg-primary/10 transition-colors"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            {t('home.learn.allEntries')}
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </li>
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};

/** 滚动高亮：返回当前视口顶部所在的 section id */
export const useScrollSpy = (ids: string[], offset = 140) => {
  const [active, setActive] = useState(ids[0] || '');
  const key = ids.join('|');
  useEffect(() => {
    const list = key.split('|').filter(Boolean);
    const onScroll = () => {
      const y = window.scrollY + offset;
      let cur = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [key, offset]);
  return active;
};

export default HomeSidebar;
