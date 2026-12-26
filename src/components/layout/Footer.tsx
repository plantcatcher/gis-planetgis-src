import { Link } from 'react-router-dom';
import { Globe, Heart } from 'lucide-react';
import { useI18n } from '@/i18n/LocaleContext';
import { KIDS_NAV } from '@/data/kidsNav';
import { isContentLang } from '@/i18n/config';

const Footer = () => {
  const { t, lang } = useI18n();
  return (
    <footer className="bg-muted border-t mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* 三栏同排：品牌 / 关于 / 支持创作者。支持创作者做成独立卡片，视觉权重一致、转化突出 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Globe className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg">{t('brand.name')}</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {t('footer.slogan')}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">{t('footer.about')}</h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <Link to="/about" className="hover:text-primary transition-colors">{t('footer.aboutUs')}</Link>
              <Link to="/privacy-policy" className="hover:text-primary transition-colors">{t('footer.privacy')}</Link>
              {/* 英文站不挂更新日志：/changelog 正文只有中文（见 Navbar 同名说明） */}
              {!isContentLang(lang) && (
                <Link to="/changelog" className="hover:text-primary transition-colors">{t('footer.changelog')}</Link>
              )}
              <Link to="/terms" className="hover:text-primary transition-colors">{t('footer.terms')}</Link>
              <Link to="/contact" className="hover:text-primary transition-colors">{t('footer.contact')}</Link>
              {/* 子站导航 / GIS 资源导航原先只在导航栏「更多」下拉里，而下拉是点开才挂载的
                  （moreOpen 为 false 时根本不渲染），所以这两页在全站静态 HTML 里**零入链**：
                  爬虫只读 HTML、不点按钮，于是 sitemap 里有、站内却找不到路进去。
                  页脚是全站每页都渲染的，放这里才是真正的静态入口。 */}
              {/* /wiki 与 /changelog 同理：英文站不预渲染（EN_EXCLUDE），/en/wiki 会 301 回中文，
                  所以英文页脚不给这个入口。中文页脚照旧，爬虫的静态入口不受影响。 */}
              {!isContentLang(lang) && (
                <Link to="/wiki" className="hover:text-primary transition-colors">{t('nav.wiki')}</Link>
              )}
              <Link to="/subdomains" className="hover:text-primary transition-colors">{t('nav.subdomains')}</Link>
              <Link to="/currency-map" className="hover:text-primary transition-colors">{t('nav.currencyMap')}</Link>
            </div>
          </div>

          <div className="md:justify-self-end w-full md:max-w-xs">
            <div className="h-full rounded-2xl border border-border bg-background p-5 flex flex-col sm:flex-row items-center gap-4 shadow-sm">
              <div className="flex-1 text-center sm:text-left">
                <div className="inline-flex items-center gap-2 text-primary font-semibold mb-2">
                  <Heart className="w-4 h-4" /> {t('footer.supportTitle')}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t('footer.supportDesc')}
                </p>
              </div>
              <div className="shrink-0 flex flex-col items-center gap-1.5">
                <div className="h-24 w-24 overflow-hidden rounded-lg border border-border bg-white p-1">
                  <img
                    src="/images/wechat-reward-qr.png"
                    alt={t('footer.rewardAlt')}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-[11px] text-muted-foreground">{t('footer.rewardTip')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 全站静态入口：导航栏「更多」下拉是点击后才挂载的，爬虫读不到；
            儿童地理 / 教师资源这几个页面必须有每页都渲染的静态链接。 */}
        <div className="mt-10 pt-6 border-t border-border/50">
          <h4 className="font-semibold text-sm mb-3">{t('footer.kidsTitle')}</h4>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {KIDS_NAV.map((link) => (
              <Link key={link.path} to={link.path} className="hover:text-primary transition-colors">
                {t(link.labelKey)}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
          <span>{t('footer.copyright')}</span>
          <span className="flex items-center gap-1">
            {/* 占位文本走 dangerouslySetInnerHTML：不蒜子会改写它，React 不能接管（详见 src/lib/busuanzi.tsx） */}
            {t('common.visitors')}{' '}
            <span
              id="busuanzi_value_site_uv"
              className="text-primary font-semibold"
              dangerouslySetInnerHTML={{ __html: '—' }}
            />
            <span className="meta-dot mx-1" aria-hidden="true" />
            {t('common.pageViews')}{' '}
            <span
              id="busuanzi_value_site_pv"
              className="text-primary font-semibold"
              dangerouslySetInnerHTML={{ __html: '—' }}
            />
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
