import { withLang, type Lang } from '@/i18n/config';
import heat from '@/data/heat.json';
import { getFxCopy } from '@/i18n/fxCopy';
import { getTools, localizedPool } from './content';

// 首页用原生链接，工具列表用 Router 路径。站内汇率地图已有独立页面，无需生成工具详情页。
export function getToolCards(lang: Lang) {
  const tools = localizedPool(lang, getTools()).map((item) => ({
    ...item,
    to: `/tools/${item.slug}`,
  }));
  const copy = getFxCopy(lang);
  return [
    ...tools,
    {
      slug: 'currency-map',
      title: copy.crumb,
      summary: copy.metaDesc,
      link: withLang('/currency-map', lang),
      to: '/currency-map',
      order: 999,
      heat: (heat as Record<string, number>)['currency-map'] ?? 0,
    },
  ];
}
