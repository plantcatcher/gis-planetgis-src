import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Landmark, Lightbulb, MapPin, RotateCcw, Trophy, X } from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG } from '@/i18n/config';
import { hant } from '@/lib/hant';
import { getUsStatesCopy } from '@/i18n/usStatesCopy';
import { getKidsCopy } from '@/i18n/kidsCopy';
import { useJsonLd, localizeCanonical, SITE } from '@/lib/seo';
import type { Difficulty } from '@/lib/kidsQuiz';
import {
  STATES,
  acceptedAnswerText,
  answerText,
  buildStateRound,
  optionLabel,
  promptText,
  regionLabel,
  stateCapital,
  stateName,
} from '@/lib/usStatesQuiz';

/**
 * 美国 50 州测验页：/quiz/us-states。
 *
 * 与 /quiz/*（国家版）共用交互模式：每轮 10 题、Easy 4 选项 / Challenge 6 选项，
 * 题目由 buildStateRound(difficulty, seed) 确定性生成（SSR 与客户端首帧一致）。
 * 结构化数据：Quiz + FAQPage；Breadcrumb 自带。
 */
const UsStatesQuiz: React.FC = () => {
  const { lang, t } = useI18n();
  const copy = getUsStatesCopy(lang);
  const kids = getKidsCopy(lang);

  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [seed, setSeed] = useState(1);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const round = useMemo(() => buildStateRound(difficulty, seed), [difficulty, seed]);
  const q = round[index];
  const schemaRound = useMemo(() => buildStateRound('easy', 1), []);

  const canonical = localizeCanonical(`${SITE}/quiz/us-states`, lang);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: copy.schemaName,
    description: copy.schemaDesc,
    url: canonical,
    educationalLevel: lang === 'ja' ? '8歳以上' : lang === 'ko' ? '8세 이상' : lang === 'en' ? 'Ages 8 and up' : lang === 'zh-hant' ? hant('8 岁以上') : '8 岁以上',
    learningResourceType: 'Quiz',
    isAccessibleForFree: true,
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    numberOfQuestions: round.length,
    about: {
      '@type': 'Thing',
      name: lang === 'ja' ? 'アメリカ50州と州都' : lang === 'ko' ? '미국 50개 주와 주도' : lang === 'en' ? 'States and capitals of the United States' : lang === 'zh-hant' ? hant('美国 50 州及其首府') : '美国 50 州及其首府',
    },
    hasPart: schemaRound.map((item, i) => ({
      '@type': 'Question',
      position: i + 1,
      name: promptText(item, lang),
      acceptedAnswer: { '@type': 'Answer', text: acceptedAnswerText(item, lang) },
    })),
  });

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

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

  return (
    <>
      <Breadcrumb
        items={[
          { label: t('nav.breadcrumbHome'), path: '/' },
          { label: kids.hub.schemaName, path: '/geography-for-kids' },
          { label: copy.crumb },
        ]}
      />
      <PageMeta title={copy.metaTitle} description={copy.metaDesc} keywords={copy.keywords} />

      <div className="min-h-screen bg-background text-foreground">
        <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <header className="text-center">
            <p className="kicker inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" />
              {copy.kicker}
            </p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">{copy.h1}</h1>
            <p className="mt-4 mx-auto max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
              {copy.lead}
            </p>
            <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              {copy.stats.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </header>

          {/* ── 难度切换 ──────────────────────────────────────────── */}
          <div className="mt-8 flex items-center justify-end gap-2">
            <span className="text-xs font-medium text-muted-foreground">{copy.difficultyLabel}</span>
            <div className="inline-flex rounded-full border border-border p-0.5 bg-card">
              {(['easy', 'challenge'] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => changeDifficulty(d)}
                  aria-pressed={difficulty === d}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    difficulty === d
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {d === 'easy' ? copy.easy : copy.challenge}
                  <span className="ml-1 opacity-70">{d === 'easy' ? copy.easyHint : copy.challengeHint}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── 测验卡片 ──────────────────────────────────────────── */}
          <section aria-label={copy.schemaName} className="mt-4 rounded-3xl border border-border bg-card p-5 md:p-8 shadow-sm">
            {finished ? (
              <div className="text-center py-4">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300">
                  <Trophy className="h-8 w-8" />
                </span>
                <h2 className="mt-5 text-2xl md:text-3xl font-bold">{copy.resultTitle(score, round.length)}</h2>
                <p className="mt-3 mx-auto max-w-xl text-muted-foreground leading-relaxed">
                  {copy.resultMsg(score, round.length)}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {copy.playAgain}
                  </button>
                  <Link
                    to="/geography-for-kids"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    {copy.backHub}
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3 text-xs font-medium text-muted-foreground">
                  <span>{copy.progress(index + 1, round.length)}</span>
                  <span>{copy.score(score)}</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-300"
                    style={{ width: `${((index + (revealed ? 1 : 0)) / round.length) * 100}%` }}
                  />
                </div>

                <div className="mt-6 flex flex-col items-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {q.kind === 'capital' ? <Landmark className="h-8 w-8" /> : <MapPin className="h-8 w-8" />}
                  </span>
                  <h2 className="mt-5 text-xl md:text-2xl font-bold leading-snug">{promptText(q, lang)}</h2>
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
                        <span>{optionLabel(q, optId, lang)}</span>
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
                        {selected === q.correctId ? copy.correct : copy.incorrect}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{answerText(q, lang)}</p>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="text-xs text-muted-foreground">
                    {copy.schemaName} · {difficulty === 'easy' ? copy.easy : copy.challenge}
                  </span>
                  <button
                    type="button"
                    onClick={next}
                    disabled={!revealed}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isLast ? copy.seeResult : copy.next}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </section>

          {/* ── 玩法 + 知识点 ────────────────────────────────────── */}
          <section className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-lg font-bold">{copy.howTitle}</h2>
              <ol className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                {copy.howSteps.map((step, i) => (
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
              <h2 className="text-lg font-bold">{copy.learnTitle}</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground leading-relaxed">
                {copy.learnPoints.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── 50 州速查表 ──────────────────────────────────────── */}
          <section id="table" className="mt-10 scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-bold">{copy.tableTitle}</h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{copy.tableIntro}</p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    {copy.tableCols.map((col) => (
                      <th key={col} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {STATES.map((s) => (
                    <tr key={s.code} className="border-t border-border/60">
                      <td className="px-4 py-2.5 font-medium whitespace-nowrap">{stateName(s, lang)}</td>
                      <td className="px-4 py-2.5 font-mono text-xs">{s.abbr}</td>
                      <td className="px-4 py-2.5">{stateCapital(s, lang)}</td>
                      <td className="px-4 py-2.5 text-muted-foreground whitespace-nowrap">
                        {regionLabel(s.region, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{copy.tableNote}</p>
          </section>

          {/* ── FAQ ──────────────────────────────────────────────── */}
          <section className="mt-10">
            <h2 className="text-xl md:text-2xl font-bold">{copy.faqTitle}</h2>
            <div className="mt-4 space-y-3">
              {copy.faqs.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="group rounded-2xl border border-border bg-card px-5 py-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm md:text-base font-semibold">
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

          {/* ── 相关练习 ──────────────────────────────────────────── */}
          <section className="mt-10">
            <h2 className="text-xl md:text-2xl font-bold">{copy.relatedTitle}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {copy.related.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
                >
                  <div>
                    <p className="font-semibold">{r.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary">
                      {r.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <p className="mt-10 text-center text-xs text-muted-foreground">
            <Link to="/geography-for-kids" className="hover:text-primary hover:underline">
              {copy.backHub}
            </Link>
            <span className="mx-2">·</span>
            <span>{SITE.replace(/^https?:\/\//, '')}</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default UsStatesQuiz;
