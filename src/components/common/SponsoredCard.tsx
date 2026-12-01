import React from 'react';
import { ExternalLink } from 'lucide-react';
import CoverImage from '@/components/common/CoverImage';
import { SMARTLINK_URL } from '@/config/slots';
import { useI18n } from '@/i18n/LocaleContext';

interface SponsoredCardProps {
  /** learn：知识库列表（横版 16:9 封面卡）；resource：资料下载列表（竖版 3:4 封面卡） */
  variant: 'learn' | 'resource';
}

/**
 * "赞助商内容"卡片：伪装成站内列表项的 Smartlink 落地页链接。
 *
 * 定位：
 * - 样式完全复刻对应列表的卡片骨架（封面区 + 标题 + 元信息行），
 *   右上角永远挂"赞助商内容"标识，用户第一眼知道这是广告；
 * - target="_blank" + rel="sponsored noopener"：点了离开也不丢当前列表页，
 *   搜索引擎按赞助链接处理，不会把权重带出去；
 * - 每页最多放一张，夹在卡片网格中段，不挤头部内容。
 */
const SponsoredCard: React.FC<SponsoredCardProps> = ({ variant }) => {
  const { t } = useI18n();

  if (variant === 'learn') {
    return (
      <a
        href={SMARTLINK_URL}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="group flex flex-col overflow-hidden rounded-xl bg-background border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-300 h-full"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-muted">
          <CoverImage
            title={t('ad.cardTitle')}
            lazy
            className="group-hover:scale-105 transition-transform duration-700"
          />
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-foreground/80 text-background backdrop-blur-sm">
            {t('ad.sponsored')}
          </span>
          <span className="absolute bottom-2.5 right-2.5 flex items-center gap-1 text-[11px] text-white/80 drop-shadow">
            <ExternalLink className="w-3 h-3" />
            {t('ad.opensExternally')}
          </span>
        </div>
        <div className="flex flex-col flex-1 p-5">
          <h3 className="font-serif text-lg font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {t('ad.cardTitle')}
          </h3>
          <div className="mt-2 h-px w-8 bg-primary/40 group-hover:w-14 transition-all" />
          <p className="mt-3 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
            {t('ad.cardLead')}
          </p>
          <div className="mt-auto pt-3 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              {t('ad.sponsored')}
            </span>
          </div>
        </div>
      </a>
    );
  }

  return (
    <a
      href={SMARTLINK_URL}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl bg-background border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-300 h-full"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <CoverImage
          title={t('ad.cardTitle')}
          lazy
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-foreground/80 text-background backdrop-blur-sm">
          {t('ad.sponsored')}
        </span>
      </div>
      <div className="flex flex-col flex-1 p-4">
        <div className="mb-2 flex min-h-[1.375rem] items-center gap-2">
          <span className="px-2 py-0.5 rounded-md bg-muted text-muted-foreground text-xs">
            {t('ad.sponsored')}
          </span>
        </div>
        <h3 className="min-h-[2.75rem] font-serif text-base font-semibold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {t('ad.cardTitle')}
        </h3>
        <div className="mt-2 h-px w-8 bg-primary/40 group-hover:w-14 transition-all" />
        <p className="mt-2 min-h-[2.5rem] text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {t('ad.cardLead')}
        </p>
        <div className="mt-auto pt-3 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <ExternalLink className="w-3.5 h-3.5" />
            {t('ad.opensExternally')}
          </span>
        </div>
      </div>
    </a>
  );
};

export default SponsoredCard;
