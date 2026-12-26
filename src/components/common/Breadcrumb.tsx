import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useJsonLd, SITE } from '@/lib/seo';
import { stripPageSegment } from '@/lib/pagination';
import { useI18n } from '@/i18n/LocaleContext';
import type { DictKey } from '@/i18n/LocaleContext';
import { withLang } from '@/i18n/config';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[];
}

// 一级路径 → 词典 key。用 key 而不是中文常量，是为了让英文站自动跟着语言走。
const pageNameMap: Record<string, DictKey> = {
  about: 'nav.about',
  contact: 'footer.contact',
  'privacy-policy': 'footer.privacy',
  terms: 'footer.terms',
  works: 'nav.works',
  games: 'nav.games',
  maps: 'nav.maps',
  classroom: 'nav.classroom',
  'currency-map': 'nav.currencyMap',
  tools: 'nav.tools',
  learn: 'nav.learn',
  my: 'nav.myLearning',
  subdomains: 'nav.subdomains',
  wiki: 'nav.wiki',
  downloads: 'nav.downloads',
  changelog: 'footer.changelog',
  search: 'search.title',
};

// BreadcrumbList 结构化数据注入器：单独拆成叶子组件，保证 useJsonLd 无条件调用。
// ⚠️ 绝不能在调用 useJsonLd 之前 early return：路由切换时 items 条数会变
//    （列表页 1 条 → 详情页 3 条），而同一位置的组件实例会被 React 复用，
//    于是「上次渲染 0 个 Hook、这次 1 个 Hook」→ React #310 抛错 → 整棵树卸载 → 页面全白。
//    因此 useI18n() 必须写在最前面，无条件调用。
const BreadcrumbSchema: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => {
  const { lang } = useI18n();
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.path ? { item: `${SITE}${withLang(item.path, lang)}` } : {}),
    })),
  });
  return null;
};

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items: propItems }) => {
  const location = useLocation();
  const params = useParams<{ page?: string }>();
  const { t } = useI18n();

  // 分页页（/downloads/page/2）要按基路径 /downloads 查名称，
  // 否则 location.pathname.slice(1) 得到 "downloads/page/2"，查表落空 → 显示成「页面」。
  const basePath = stripPageSegment(location.pathname);
  const pageNo = Number(params.page) || 1;

  const items: BreadcrumbItem[] = propItems || [
    { label: t('nav.breadcrumbHome'), path: '/' },
    ...(basePath !== '/'
      ? [
          {
            label: pageNameMap[basePath.slice(1)] ? t(pageNameMap[basePath.slice(1)]) : t('nav.page'),
            // 分页页把基路径做成链接（第 2 页 → 资料下载首页），最后一级是页码本身
            ...(pageNo > 1 ? { path: basePath } : {}),
          },
          ...(pageNo > 1 ? [{ label: t('pager.pageSuffix', { n: pageNo }) }] : []),
        ]
      : []),
  ];

  if (items.length <= 1) return null;

  return (
    <>
      <BreadcrumbSchema items={items} />
      {/* 容器宽度与全站列表页 / 详情页统一：max-w-7xl + px-4 md:px-8。
          改这里会同时影响所有页面，如需局部不同宽度请另建变体，不要直接改。 */}
      <nav aria-label={t('nav.breadcrumb')} className="max-w-7xl mx-auto px-4 md:px-8 pt-20 pb-2">
        <ol className="flex items-center gap-1.5 text-sm text-muted-foreground">
          {items.map((item, index) => (
            <li key={item.label} className="flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="w-3.5 h-3.5" />}
              {item.path ? (
                <Link
                  to={item.path}
                  className="hover:text-primary transition-colors flex items-center gap-1"
                >
                  {index === 0 && <Home className="w-3.5 h-3.5" />}
                  {item.label}
                </Link>
              ) : (
                <span className="text-foreground font-medium">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumb;
