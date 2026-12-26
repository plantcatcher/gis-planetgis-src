import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Printer } from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useI18n } from '@/i18n/LocaleContext';
import { getKidsCopy } from '@/i18n/kidsCopy';
import { useJsonLd, localizeCanonical, SITE } from '@/lib/seo';
import { hant } from '@/lib/hant';
import {
  QUIZ_MODES,
  buildCapitalSheet,
  buildContinentSheet,
  buildFlagMatchSheet,
  capitalName,
  continentLabel,
  countryName,
  flagUrl,
  type CountryRow,
} from '@/lib/kidsQuiz';

/**
 * 可打印练习册页：/worksheets（中英同路径）。
 *
 * - 四张练习：国旗配对、首都填空、大洲归类、大洲与大洋选词填空；数据由 kidsQuiz 的
 *   确定性构建函数生成（SSR 与客户端一致）。
 * - 「打印本页」调 window.print()，打印样式写在页面内 <style> 的 @media print 里：
 *   隐藏全站导航（#root nav）、页脚、固定浮层与 .print-hide 控件，只留四张练习 +
 *   末尾答案页；每张练习 break-inside: avoid，下一张另起一页。
 * - 屏幕上的「显示答案」是交互切换；打印用的答案页始终渲染为 hidden print:block，
 *   保证不打开折叠也能印出参考答案。
 */

const PRINT_CSS = `
@media print {
  body { background: #fff !important; }
  #root nav, #root footer, #root .fixed, .print-hide { display: none !important; }
  .ws-sheet { background: #fff !important; color: #000 !important; border-color: #9ca3af !important; box-shadow: none !important; break-inside: avoid; }
  .ws-sheet .ws-muted { color: #374151 !important; }
  .ws-sheet .ws-flag { border-color: #9ca3af !important; }
  .ws-sheet .ws-rule { border-color: #111 !important; }
  .ws-sheet + .ws-sheet { break-before: page; }
}
`;

interface SheetProps {
  tag: string;
  title: string;
  instructions: string;
  nameDate: string;
  children: React.ReactNode;
}

const Sheet: React.FC<SheetProps> = ({ tag, title, instructions, nameDate, children }) => (
  <section className="ws-sheet mt-6 rounded-2xl border border-border bg-card p-6 md:p-8 text-foreground shadow-sm">
    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">{tag}</p>
    <h2 className="mt-2 text-xl md:text-2xl font-bold tracking-tight">{title}</h2>
    <p className="ws-muted mt-2 text-sm text-muted-foreground leading-relaxed">{instructions}</p>
    <p className="ws-muted mt-4 text-xs text-muted-foreground">{nameDate}</p>
    <div className="mt-5">{children}</div>
  </section>
);

/** 答案页内容（屏幕上的「显示答案」与打印末尾共用） */
const AnswerKey: React.FC<{
  lang: import('@/i18n/config').Lang;
  title: string;
  flagSheet: { flags: CountryRow[]; bank: { letter: string; country: CountryRow }[] };
  capitalSheet: CountryRow[];
  continentSheet: CountryRow[];
  oceansItems: { text: string; answer: string }[];
}> = ({ lang, title, flagSheet, capitalSheet, continentSheet, oceansItems }) => {
  const letterByCode = Object.fromEntries(flagSheet.bank.map((b) => [b.country.code, b.letter]));
  return (
    <div>
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold">
            1 · {lang === 'ja' ? '世界の国旗マッチング' : lang === 'ko' ? '세계 국기 짝 맞추기' : lang === 'en' ? 'World Flags Matching' : lang === 'zh-hant' ? hant('世界国旗配对') : '世界国旗配对'}
          </h3>
          <ol className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {flagSheet.flags.map((c, i) => (
              <li key={c.code}>
                {i + 1}. {letterByCode[c.code]} — {countryName(c, lang)}
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="text-sm font-semibold">2 · {lang === 'ja' ? '世界の首都' : lang === 'ko' ? '세계의 수도' : lang === 'en' ? 'World Capitals' : lang === 'zh-hant' ? hant('世界首都') : '世界首都'}</h3>
          <ol className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {capitalSheet.map((c, i) => (
              <li key={c.code}>
                {i + 1}. {capitalName(c, lang)}
              </li>
            ))}
          </ol>
          <h3 className="mt-4 text-sm font-semibold">
            3 · {lang === 'ja' ? 'どの大陸？' : lang === 'ko' ? '어느 대륙일까요?' : lang === 'en' ? 'Which Continent?' : lang === 'zh-hant' ? hant('这个国家在哪个大洲？') : '这个国家在哪个大洲？'}
          </h3>
          <ol className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {continentSheet.map((c, i) => (
              <li key={c.code}>
                {i + 1}. {continentLabel(c.continent, lang)}
              </li>
            ))}
          </ol>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold">
            4 · {lang === 'ja' ? '大陸と海洋' : lang === 'ko' ? '대륙과 대양' : lang === 'en' ? 'Continents and Oceans' : lang === 'zh-hant' ? hant('大洲与大洋') : '大洲与大洋'}
          </h3>
          <ol className="mt-2 grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
            {oceansItems.map((it, i) => (
              <li key={it.answer}>
                {i + 1}. {it.answer}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

const Worksheets: React.FC = () => {
  const { lang, t } = useI18n();
  const copy = getKidsCopy(lang);
  const ws = copy.worksheets;
  const [showAnswers, setShowAnswers] = useState(false);

  const flagSheet = useMemo(() => buildFlagMatchSheet(12), []);
  const capitalSheet = useMemo(() => buildCapitalSheet(12), []);
  const continentSheet = useMemo(() => buildContinentSheet(2), []);

  const canonical = localizeCanonical(`${SITE}/worksheets`, lang);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: ws.h1,
    description: ws.metaDesc,
    url: canonical,
    learningResourceType: lang === 'ja' ? 'ワークシート' : lang === 'ko' ? '학습지' : lang === 'en' ? 'Worksheet' : lang === 'zh-hant' ? hant('练习册') : '练习册',
    educationalLevel: lang === 'ja' ? '7〜12歳' : lang === 'ko' ? '7~12세' : lang === 'en' ? 'Ages 7 to 12' : lang === 'zh-hant' ? hant('7–12 岁') : '7–12 岁',
    isAccessibleForFree: true,
    inLanguage: lang === 'ja' ? 'ja' : lang === 'ko' ? 'ko' : lang === 'en' ? 'en' : lang === 'zh-hant' ? 'zh-Hant' : 'zh-CN',
    teaches: lang === 'ja' ? '世界の国旗・首都・大陸・海洋' : lang === 'ko' ? '세계 국기, 수도, 대륙, 대양' : lang === 'en' ? 'World flags, capital cities, continents and oceans' : lang === 'zh-hant' ? hant('世界国旗、首都、大洲与大洋') : '世界国旗、首都、大洲与大洋',
  });

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ws.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

  const breadcrumbLabel = lang === 'ja' ? '地理ワークシート' : lang === 'ko' ? '지리 학습지' : lang === 'en' ? 'Geography Worksheets' : lang === 'zh-hant' ? hant('地理练习册') : '地理练习册';

  return (
    <>
      <style>{PRINT_CSS}</style>
      <div className="print-hide">
        <Breadcrumb
          items={[
            { label: t('nav.breadcrumbHome'), path: '/' },
            { label: copy.quiz.breadcrumbHub, path: '/geography-for-kids' },
            { label: breadcrumbLabel },
          ]}
        />
      </div>
      <PageMeta
        title={ws.metaTitle}
        description={ws.metaDesc}
        keywords={
          lang === 'en'
            ? ['geography worksheets', 'printable geography worksheets', 'flags worksheet', 'capitals worksheet', 'continents worksheet']
            : lang === 'ja'
              ? ['地理ワークシート', '印刷できる地理問題', '国旗マッチング', '首都穴埋め', '大陸分類']
              : lang === 'ko'
                ? ['지리 학습지', '인쇄 가능한 지리 문제', '국기 짝 맞추기', '수도 채우기', '대륙 분류']
                : ['地理练习册', '可打印练习', '国旗配对', '首都填空', '大洲归类']
        }
      />

      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          {/* ── 页头 + 操作按钮（不打印） ─────────────────────────── */}
          <header className="print-hide">
            <p className="kicker">{ws.kicker}</p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">{ws.h1}</h1>
            <p className="mt-4 max-w-3xl text-base md:text-lg text-muted-foreground leading-relaxed">{ws.lead}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Printer className="h-4 w-4" />
                {ws.printButton}
              </button>
              <button
                type="button"
                onClick={() => setShowAnswers((v) => !v)}
                aria-pressed={showAnswers}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium hover:border-primary/40 hover:text-primary transition-colors"
              >
                {showAnswers ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {showAnswers ? ws.hideAnswers : ws.showAnswers}
              </button>
              <span className="text-xs text-muted-foreground">{ws.printHint}</span>
            </div>
          </header>

          {/* ── 练习 1：国旗配对 ─────────────────────────────────── */}
          <Sheet tag={ws.sheets.flags.tag} title={ws.sheets.flags.title} instructions={ws.sheets.flags.instructions} nameDate={ws.nameDate}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-5">
              {flagSheet.flags.map((c, i) => (
                <div key={c.code} className="flex items-center gap-2.5">
                  <span className="w-5 shrink-0 text-right text-sm font-semibold">{i + 1}.</span>
                  <img
                    src={flagUrl(c.code)}
                    alt={lang === 'ja' ? `国旗 ${i + 1}` : lang === 'ko' ? `국기 ${i + 1}` : lang === 'en' ? `Flag ${i + 1}` : lang === 'zh-hant' ? hant(`第 ${i + 1} 面国旗`) : `第 ${i + 1} 面国旗`}
                    loading="lazy"
                    decoding="async"
                    className="ws-flag h-12 w-[4.5rem] shrink-0 rounded border border-border bg-white object-contain"
                  />
                  <span
                    className="ws-rule inline-block h-4 w-9 shrink-0 border-b-2 border-foreground/50"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
            <div className="mt-7">
              <p className="text-sm font-semibold">{ws.sheets.flags.bankTitle}</p>
              <div className="ws-muted mt-2 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1.5 text-sm text-muted-foreground">
                {flagSheet.bank.map((b) => (
                  <span key={b.letter}>
                    <span className="font-semibold text-foreground">{b.letter}.</span> {countryName(b.country, lang)}
                  </span>
                ))}
              </div>
            </div>
          </Sheet>

          {/* ── 练习 2：首都填空 ─────────────────────────────────── */}
          <Sheet tag={ws.sheets.capitals.tag} title={ws.sheets.capitals.title} instructions={ws.sheets.capitals.instructions} nameDate={ws.nameDate}>
            <ol className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {capitalSheet.map((c, i) => (
                <li key={c.code} className="flex items-baseline gap-2.5 text-[15px]">
                  <span className="w-5 shrink-0 text-right font-medium">{i + 1}.</span>
                  <span className="min-w-[7.5rem] font-medium">{countryName(c, lang)}</span>
                  <span
                    className="ws-rule h-5 flex-1 border-b-2 border-foreground/50"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ol>
          </Sheet>

          {/* ── 练习 3：大洲归类 ─────────────────────────────────── */}
          <Sheet tag={ws.sheets.continents.tag} title={ws.sheets.continents.title} instructions={ws.sheets.continents.instructions} nameDate={ws.nameDate}>
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  <th scope="col" className="w-1/2 pb-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {ws.sheets.continents.colCountry}
                  </th>
                  <th scope="col" className="w-1/2 pb-2 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {ws.sheets.continents.colContinent}
                  </th>
                </tr>
              </thead>
              <tbody>
                {continentSheet.map((c, i) => (
                  <tr key={c.code} className="border-t border-border/70">
                    <td className="py-3 pr-4 font-medium">
                      {i + 1}. {countryName(c, lang)}
                    </td>
                    <td className="py-3">
                      <span
                        className="ws-rule block h-5 w-full max-w-[16rem] border-b-2 border-foreground/50"
                        aria-hidden="true"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Sheet>

          {/* ── 练习 4：大洲与大洋选词填空 ───────────────────────── */}
          <Sheet tag={ws.sheets.oceans.tag} title={ws.sheets.oceans.title} instructions={ws.sheets.oceans.instructions} nameDate={ws.nameDate}>
            <div className="rounded-xl border border-dashed border-border bg-muted/40 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{ws.sheets.oceans.bankTitle}</p>
              <div className="ws-muted mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-medium">
                {ws.oceansBank.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </div>
            </div>
            <ol className="mt-5 space-y-3.5 text-[15px] leading-relaxed">
              {ws.oceansItems.map((it, i) => (
                <li key={it.answer} className="flex gap-2.5">
                  <span className="font-semibold">{i + 1}.</span>
                  <span>{it.text}</span>
                </li>
              ))}
            </ol>
          </Sheet>

          {/* ── 屏幕上的答案卡（可切换，不打印） ─────────────────── */}
          {showAnswers && (
            <section className="ws-sheet print-hide mt-8 rounded-2xl border border-primary/30 bg-primary/[0.04] p-6 md:p-8">
              <AnswerKey
                lang={lang}
                title={ws.answerTitle}
                flagSheet={flagSheet}
                capitalSheet={capitalSheet}
                continentSheet={continentSheet}
                oceansItems={ws.oceansItems}
              />
            </section>
          )}

          {/* ── 打印专用答案页（屏幕上隐藏，打印时显示） ─────────── */}
          <section className="ws-sheet hidden print:block mt-8 rounded-2xl border border-border p-6">
            <AnswerKey
              lang={lang}
              title={ws.answerTitle}
              flagSheet={flagSheet}
              capitalSheet={capitalSheet}
              continentSheet={continentSheet}
              oceansItems={ws.oceansItems}
            />
          </section>

          {/* ── FAQ + 相关测验（不打印） ─────────────────────────── */}
          <section className="print-hide mt-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{ws.faqTitle}</h2>
            <div className="mt-4 space-y-3">
              {ws.faqs.map((f, i) => (
                <details key={f.q} open={i === 0} className="group rounded-2xl border border-border bg-card px-5 py-4">
                  <summary className="cursor-pointer list-none font-semibold text-sm md:text-base flex items-center justify-between gap-3">
                    <span>{f.q}</span>
                    <span className="text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="print-hide mt-10">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">{ws.relatedTitle}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {QUIZ_MODES.map((m) => (
                <Link
                  key={m}
                  to={`/quiz/${m}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
                >
                  <div>
                    <p className="font-semibold">{copy.quiz.modes[m].label}</p>
                    <p className="mt-1 text-xs text-primary font-medium">{ws.tryQuiz}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
            <p className="mt-8 text-center text-xs text-muted-foreground">
              <Link to="/geography-for-kids" className="hover:text-primary hover:underline">
                {ws.backToHub}
              </Link>
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default Worksheets;
