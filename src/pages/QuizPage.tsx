import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Compass, FileText, Lightbulb, RotateCcw, Trophy, X } from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG } from '@/i18n/config';
import { hant } from '@/lib/hant';
import { getKidsCopy } from '@/i18n/kidsCopy';
import { getQuizBankCopy } from '@/i18n/quizBankCopy';
import { getUsStatesCopy } from '@/i18n/usStatesCopy';
import { useJsonLd, localizeCanonical, SITE } from '@/lib/seo';
import {
  CONTINENTS,
  COUNTRIES,
  GUIDE_SLUGS,
  QUIZ_MODES,
  acceptedAnswerText,
  answerText,
  buildRound,
  capitalName,
  continentLabel,
  countryName,
  flagUrl,
  optionLabel,
  promptText,
  type Difficulty,
  type QuizMode,
} from '@/lib/kidsQuiz';
import { localizedPool, getLearns, localizedView, type ContentItem } from '@/lib/content';

/**
 * 儿童地理在线测验：/quiz/flags、/quiz/capitals、/quiz/continents 共用。
 *
 * - 题目由 kidsQuiz.buildRound(mode, difficulty, seed) 确定性生成：SSR 与客户端首帧拿到
 *   同一套题与同一选项顺序（本站 SSG + hydrateRoot，不能用 Math.random 生成首屏内容）。
 * - 交互全部是普通 React 状态（不使用 framer-motion 的 initial=opacity:0，避免无 JS 不可见）。
 * - 结构化数据：Quiz（题目 + acceptedAnswer）+ FAQPage + Breadcrumb（Breadcrumb 组件自带）。
 */
interface Props {
  mode: QuizMode;
}

const QuizPage: React.FC<Props> = ({ mode }) => {
  const { lang, t } = useI18n();
  const copy = getKidsCopy(lang);
  const bankCopy = getQuizBankCopy(lang);
  const statesCopy = getUsStatesCopy(lang);
  const qc = copy.quiz;
  const mc = qc.modes[mode];

  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [seed, setSeed] = useState(1);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const round = useMemo(() => buildRound(mode, difficulty, seed), [mode, difficulty, seed]);
  const q = round[index];
  // 结构化数据用固定种子生成的稳定题组，不随用户点「换一批」而变（对爬虫始终是同一份 JSON-LD）
  const schemaRound = useMemo(() => buildRound(mode, 'easy', 1), [mode]);

  const canonical = localizeCanonical(`https://planetgis.cn/quiz/${mode}`, lang);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: mc.h1,
    description: mc.metaDesc,
    url: canonical,
    educationalLevel: lang === 'ja' ? '6歳以上' : lang === 'ko' ? '6세 이상' : lang === 'en' ? 'Ages 6 and up' : lang === 'zh-hant' ? hant('6 岁以上') : '6 岁以上',
    learningResourceType: 'Quiz',
    isAccessibleForFree: true,
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    about: {
      '@type': 'Thing',
      name:
        mode === 'flags'
          ? lang === 'ja'
            ? '世界の国旗'
            : lang === 'ko'
              ? '세계의 국기'
              : lang === 'en'
                ? 'Flags of the world'
                : lang === 'zh-hant'
                  ? hant('世界国旗')
                  : '世界国旗'
          : mode === 'capitals'
            ? lang === 'ja'
              ? '世界の首都'
              : lang === 'ko'
                ? '세계의 수도'
                : lang === 'en'
                  ? 'World capitals'
                  : lang === 'zh-hant'
                    ? hant('世界首都')
                    : '世界首都'
            : lang === 'ja'
              ? '世界の大陸'
              : lang === 'ko'
                ? '세계의 대륙'
                : lang === 'en'
                  ? 'Continents of the world'
                  : lang === 'zh-hant'
                    ? hant('世界大洲')
                    : '世界大洲',
    },
    hasPart: schemaRound.map((item, i) => ({
      '@type': 'Question',
      position: i + 1,
      name: promptText(item, mode, lang),
      acceptedAnswer: { '@type': 'Answer', text: acceptedAnswerText(item, mode, lang) },
    })),
  });

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: mc.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

  // 相关入门文章（英文站只取有英文版的，保证链接不把英文读者带去中文页）
  const guides = useMemo<ContentItem[]>(() => {
    const pool = localizedPool(lang, getLearns());
    return GUIDE_SLUGS.map((slug) => pool.find((g) => g.slug === slug))
      .filter((g): g is ContentItem => Boolean(g))
      .map((g) => localizedView(g, lang).view);
  }, [lang]);

  const changeDifficulty = (next: Difficulty) => {
    if (next === difficulty) return;
    setDifficulty(next);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const choose = (optionId: string) => {
    if (selected || finished) return;
    setSelected(optionId);
    if (optionId === q.correctId) setScore((s) => s + 1);
  };

  const next = () => {
    if (!selected) return;
    if (index + 1 >= round.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  const restart = () => {
    setSeed((s) => s + 1);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const revealed = selected !== null;
  const isLast = index + 1 >= round.length;
  const questionCountryName = countryName(q.country, lang);

  // 参考表：flags / capitals 用全量国家；continents 按大洲汇总（排除跨洲国家，与出题口径一致）
  const continentRows = CONTINENTS.map((c) => {
    const list = COUNTRIES.filter((x) => x.continent === c.en && !x.transcontinental);
    return {
      continent: continentLabel(c.en, lang),
      count: list.length,
      examples: list
        .slice(0, 4)
        .map((x) => countryName(x, lang))
        .join(lang === 'en' || lang === 'ko' ? ', ' : '、'),
    };
  });

  const competitors = QUIZ_MODES.filter((m) => m !== mode);

  return (
    <>
      <Breadcrumb
        items={[
          { label: t('nav.breadcrumbHome'), path: '/' },
          { label: qc.breadcrumbHub, path: '/geography-for-kids' },
          { label: mc.label },
        ]}
      />
      <PageMeta
        title={mc.metaTitle}
        description={mc.metaDesc}
        keywords={
          mode === 'flags'
            ? ['flags quiz', 'world flags quiz', 'flags quiz for kids', 'guess the flag']
            : mode === 'capitals'
              ? ['capitals quiz', 'world capitals quiz', 'capital cities quiz', 'geography quiz for kids']
              : ['continents quiz', 'which continent', 'continents for kids', 'geography quiz for kids']
        }
      />

      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <header className="text-center">
            <p className="kicker">{qc.kicker}</p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">{mc.h1}</h1>
            <p className="mt-4 mx-auto max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">{mc.lead}</p>
          </header>

          {/* ── 切换测验 / 选择难度 ─────────────────────────────── */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-muted-foreground mr-1">{qc.switchLabel}</span>
              {QUIZ_MODES.map((m) => (
                <Link
                  key={m}
                  to={`/quiz/${m}`}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                    m === mode
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40'
                  }`}
                >
                  {qc.modes[m].label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground">{qc.difficultyLabel}</span>
              <div className="inline-flex rounded-full border border-border p-0.5 bg-card">
                {(['easy', 'challenge'] as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => changeDifficulty(d)}
                    aria-pressed={difficulty === d}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      difficulty === d ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {d === 'easy' ? qc.easy : qc.challenge}
                    <span className="ml-1 opacity-70">{d === 'easy' ? qc.easyHint : qc.challengeHint}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── 测验卡片 ─────────────────────────────────────────── */}
          <section
            aria-label={mc.label}
            className="mt-4 rounded-3xl border border-border bg-card p-5 md:p-8 shadow-sm"
          >
            {finished ? (
              <div className="text-center py-4">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300">
                  <Trophy className="h-8 w-8" />
                </span>
                <h2 className="mt-5 text-2xl md:text-3xl font-bold">{qc.resultTitle(score, round.length)}</h2>
                <p className="mt-3 mx-auto max-w-xl text-muted-foreground leading-relaxed">{qc.resultMsg(score, round.length)}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {qc.playAgain}
                  </button>
                  <Link
                    to="/geography-for-kids"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    {qc.hubCta}
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3 text-xs font-medium text-muted-foreground">
                  <span>{qc.progress(index + 1, round.length)}</span>
                  <span>{qc.score(score)}</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${((index + (revealed ? 1 : 0)) / round.length) * 100}%` }}
                  />
                </div>

                <div className="mt-6 flex flex-col items-center text-center">
                  {mode === 'flags' ? (
                    <img
                      src={flagUrl(q.country.code)}
                      alt={qc.flagAlt(questionCountryName)}
                      width={240}
                      height={160}
                      className="h-28 w-auto max-w-full md:h-36 rounded-lg border border-border bg-white object-contain shadow-sm"
                    />
                  ) : (
                    <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      {mode === 'capitals' ? <Compass className="h-9 w-9" /> : <span className="text-3xl font-bold">?</span>}
                    </span>
                  )}
                  <h2 className="mt-5 text-xl md:text-2xl font-bold leading-snug">{promptText(q, mode, lang)}</h2>
                </div>

                <div
                  className={`mt-6 grid gap-3 ${difficulty === 'easy' ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}
                >
                  {q.optionIds.map((optId) => {
                    const isCorrect = optId === q.correctId;
                    const isPicked = selected === optId;
                    const cls = revealed
                      ? isCorrect
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : isPicked
                          ? 'border-red-500 bg-red-500/10'
                          : 'border-border bg-background opacity-55'
                      : 'border-border bg-background hover:border-primary hover:bg-primary/5';
                    return (
                      <button
                        key={optId}
                        type="button"
                        onClick={() => choose(optId)}
                        disabled={revealed}
                        className={`flex min-h-[3.25rem] items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left text-sm md:text-base font-medium transition-colors ${cls}`}
                      >
                        <span>{optionLabel(optId, mode, lang)}</span>
                        {revealed && isCorrect && <Check className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />}
                        {revealed && isPicked && !isCorrect && <X className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />}
                      </button>
                    );
                  })}
                </div>

                {revealed && (
                  <div
                    role="status"
                    className={`mt-5 flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-left ${
                      selected === q.correctId
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-amber-500/40 bg-amber-500/10'
                    }`}
                  >
                    <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold text-sm">
                        {selected === q.correctId ? qc.correct : qc.incorrect}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{answerText(q, mode, lang)}</p>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">
                    {mc.label} · {difficulty === 'easy' ? qc.easy : qc.challenge}
                  </span>
                  <button
                    type="button"
                    onClick={next}
                    disabled={!revealed}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isLast ? qc.seeResult : qc.next}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </section>

          {/* ── 玩法 + 知识点 ────────────────────────────────────── */}
          <section className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-lg font-bold">{qc.howToTitle}</h2>
              <ol className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                {qc.howToSteps.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-lg font-bold">{qc.learnTitle}</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                {mc.learnPoints.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── 速查表 ───────────────────────────────────────────── */}
          <section className="mt-10">
            <h2 className="text-xl md:text-2xl font-bold">{mc.tableTitle}</h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{mc.tableIntro}</p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    {mc.tableCols.map((col) => (
                      <th key={col} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mode === 'continents'
                    ? continentRows.map((row) => (
                        <tr key={row.continent} className="border-t border-border/60">
                          <td className="px-4 py-2.5 font-medium whitespace-nowrap">{row.continent}</td>
                          <td className="px-4 py-2.5">{row.count}</td>
                          <td className="px-4 py-2.5 text-muted-foreground">{row.examples}</td>
                        </tr>
                      ))
                    : [...COUNTRIES]
                        .sort((a, b) => a.name.localeCompare(b.name))
                        .map((c) => (
                          <tr key={c.code} className="border-t border-border/60">
                            {mode === 'flags' && (
                              <td className="px-4 py-2">
                                <img
                                  src={flagUrl(c.code)}
                                  alt={qc.flagAlt(countryName(c, lang))}
                                  width={44}
                                  height={30}
                                  loading="lazy"
                                  decoding="async"
                                  className="h-7 w-11 rounded-sm border border-border/70 bg-white object-contain"
                                />
                              </td>
                            )}
                            <td className="px-4 py-2.5 font-medium whitespace-nowrap">{countryName(c, lang)}</td>
                            <td className="px-4 py-2.5">{capitalName(c, lang)}</td>
                            <td className="px-4 py-2.5 text-muted-foreground whitespace-nowrap">
                              {continentLabel(c.continent, lang)}
                            </td>
                          </tr>
                        ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── FAQ ──────────────────────────────────────────────── */}
          <section className="mt-10">
            <h2 className="text-xl md:text-2xl font-bold">{qc.faqTitle}</h2>
            <div className="mt-4 space-y-3">
              {mc.faqs.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-2xl border border-border bg-card px-5 py-4"
                >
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

          {/* ── 继续探索 ─────────────────────────────────────────── */}
          <section className="mt-10">
            <h2 className="text-xl md:text-2xl font-bold">{qc.relatedTitle}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {competitors.map((m) => (
                <Link
                  key={m}
                  to={`/quiz/${m}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
                >
                  <div>
                    <p className="font-semibold">{qc.modes[m].label}</p>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{qc.modes[m].cardDesc}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
              <Link
                to="/quiz/us-states"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
              >
                <div>
                  <p className="font-semibold">{statesCopy.schemaName}</p>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{statesCopy.stats.join(' · ')}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/geography-quiz"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
              >
                <div>
                  <p className="font-semibold">{bankCopy.crumb}</p>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{bankCopy.stats.join(' · ')}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/worksheets"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
              >
                <div>
                  <p className="font-semibold flex items-center gap-1.5">
                    <FileText className="h-4 w-4 text-primary" />
                    {qc.worksheetsCta}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{copy.worksheets.lead}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {guides.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  {lang === 'ja' ? '次に読むガイド' : lang === 'ko' ? '이어서 읽을 가이드' : lang === 'en' ? 'Guides to read next' : lang === 'zh-hant' ? hant('延伸阅读') : '延伸阅读'}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {guides.map((g) => (
                    <li key={g.slug} className="flex gap-2 text-[15px] leading-relaxed">
                      <span className="text-muted-foreground select-none">•</span>
                      <span>
                        <Link to={`/learn/${g.slug}`} className="text-primary font-medium hover:underline">
                          {g.title}
                        </Link>
                        {g.summary && <span className="text-muted-foreground"> — {g.summary}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <p className="mt-10 text-center text-xs text-muted-foreground">
            <Link to="/geography-for-kids" className="hover:text-primary hover:underline">
              {qc.hubCta}
            </Link>
            <span className="mx-2">·</span>
            <span>{SITE.replace(/^https?:\/\//, '')}</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default QuizPage;
