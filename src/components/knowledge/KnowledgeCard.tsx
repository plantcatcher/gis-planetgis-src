import { Link } from 'react-router-dom';
import { Calendar, Clock, Type, Flame } from 'lucide-react';
import CoverImage from '@/components/common/CoverImage';
import { SubjectIcon } from '@/lib/subjectIcons';
import { SUBJECT_META, localizedView } from '@/lib/content';
import { getReadingTime, getWordCount, TYPE_BASE } from '@/lib/knowledge';
import type { ContentItem } from '@/lib/content';
import { useI18n } from '@/i18n/LocaleContext';
import { localizeLabel } from '@/i18n/labels';

// 浏览量格式化：1200 -> 1.2k（与资料下载页一致）
const fmtHeat = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n);

/** 从正文提取导语：优先摘要，否则用构建期预算好的正文摘录（正文已懒加载，卡片不持有它） */
function leadOf(item: ContentItem): string {
  if (item.summary) return item.summary;
  return item.lead || '';
}

/**
 * 密集知识卡：在封面+标题之外，补充学科/专题徽章、导语、阅读时长、字数、标签，
 * 让列表与首页一眼可判断"这篇值不值得读"，提升知识密度。
 */
const KnowledgeCard = ({
  item,
  showSubject = true,
  showDescription = true,
}: {
  item: ContentItem;
  showSubject?: boolean;
  showDescription?: boolean;
}) => {
  const { lang, t } = useI18n();
  // 英文站：有英文版的条目用英文 frontmatter 渲染卡片，并把链接指向 /en 详情页；
  // 无英文版的保持中文卡片 + 中文链接（列表页全量混合渲染，未译条目不藏，
  // 藏了等于中英文列表内容量不一致）。与 Listing/Maps 共用 localizedView。
  const { view } = localizedView(item, lang);
  const base = TYPE_BASE[item.type];
  const lead = leadOf(view);
  return (
    <Link
      to={`/${base}/${item.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-background border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-300 h-full"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <CoverImage
          cover={view.cover}
          title={view.title}
          lazy
          className="group-hover:scale-105 transition-transform duration-700"
        />
        {showSubject && view.subject && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-white/90 dark:bg-zinc-800/90 text-primary backdrop-blur-sm">
            <SubjectIcon name={SUBJECT_META[view.subject]?.icon || 'Globe'} className="w-3 h-3" />
            {localizeLabel(view.subject, lang)}
          </span>
        )}
        {view.category && (
          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-xs font-medium bg-foreground/80 text-background backdrop-blur-sm">
            {localizeLabel(view.category, lang)}
          </span>
        )}
      </div>
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-serif text-lg font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {view.title}
        </h3>
        {showDescription && (
          <>
            <div className="mt-2 h-px w-8 bg-primary/40 group-hover:w-14 transition-all" />
            <p className="mt-3 text-sm text-muted-foreground line-clamp-3 leading-relaxed">{lead}</p>
            <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
              {view.date && (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {view.date}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {getReadingTime(view)}′
              </span>
              <span className="inline-flex items-center gap-1">
                <Type className="w-3 h-3" />
                {t('card.chars', { n: getWordCount(view) })}
              </span>
              {(view.heat || 0) > 0 && (
                <span className="inline-flex items-center gap-1 text-orange-500 ml-auto">
                  <Flame className="w-3 h-3" />
                  {fmtHeat(view.heat ?? 0)}
                </span>
              )}
            </div>
            {view.tags && view.tags.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {view.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md bg-muted text-muted-foreground text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </Link>
  );
};

export default KnowledgeCard;
