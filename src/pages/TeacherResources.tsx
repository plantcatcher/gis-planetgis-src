import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  Printer,
  Sparkles,
} from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import { useI18n } from '@/i18n/LocaleContext';
import { HTML_LANG } from '@/i18n/config';
import { hant } from '@/lib/hant';
import { getTeacherCopy } from '@/i18n/teacherCopy';
import { getKidsCopy } from '@/i18n/kidsCopy';
import { useJsonLd, localizeCanonical, SITE } from '@/lib/seo';

/**
 * 教师资源页：/teacher-resources。
 *
 * 把站内测验、练习册、题库、国别页与地图小游戏包成「课堂活动 + 五天课程计划」：
 * 六份 5–20 分钟活动（目标 / 材料 / 步骤 / 分层支持 / 快速检测）、课程计划表、
 * 资源包入口与打印建议。结构化数据：CollectionPage（hasPart LearningResource）+ FAQPage。
 */
const TeacherResources: React.FC = () => {
  const { lang, t } = useI18n();
  const copy = getTeacherCopy(lang);
  const kids = getKidsCopy(lang);
  const canonical = localizeCanonical(`${SITE}/teacher-resources`, lang);

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: copy.schemaName,
    description: copy.schemaDesc,
    url: canonical,
    inLanguage: HTML_LANG[lang] || HTML_LANG.zh,
    isPartOf: { '@type': 'WebSite', name: lang === 'en' ? 'Planet Catcher' : lang === 'zh-hant' ? hant('星球小捕手') : '星球小捕手', url: SITE },
    hasPart: copy.activities.map((a) => ({
      '@type': 'LearningResource',
      name: a.title,
      description: a.objective,
      learningResourceType: 'Activity',
      educationalUse: 'Classroom activity',
      timeRequired: `PT${a.minutes}M`,
      teaches: a.objective,
      isAccessibleForFree: true,
      audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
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
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-10">
          {/* ── Hero ─────────────────────────────────────────────── */}
          <header className="text-center max-w-3xl mx-auto">
            <p className="kicker inline-flex items-center gap-2">
              <GraduationCap className="h-3.5 w-3.5" />
              {copy.kicker}
            </p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight leading-tight">{copy.h1}</h1>
            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">{copy.lead}</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              {copy.stats.map((s) => (
                <li key={s} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  {s}
                </li>
              ))}
            </ul>
          </header>

          {/* ── 五分钟热身怎么带 ─────────────────────────────────── */}
          <section className="mt-10 rounded-3xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              {copy.quickTitle}
            </h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-2">
              {copy.quickSteps.map((step, i) => (
                <li
                  key={step}
                  className="flex gap-3 rounded-2xl border border-border/70 bg-background px-4 py-3 text-sm leading-relaxed"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ── 六个课堂活动 ──────────────────────────────────────── */}
          <section id="activities" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{copy.activitiesTitle}</h2>
            <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">
              {copy.activitiesIntro}
            </p>

            <div className="mt-6 space-y-5">
              {copy.activities.map((a, idx) => (
                <article
                  key={a.id}
                  id={a.id}
                  className="scroll-mt-24 rounded-3xl border border-border bg-card p-5 md:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 font-mono text-xs font-bold tracking-widest text-muted-foreground">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-xl md:text-2xl font-bold leading-snug">{a.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-semibold">
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-primary">
                        <Clock className="h-3.5 w-3.5" />
                        {a.time}
                      </span>
                      <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">
                        {a.grades}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm md:text-base leading-relaxed">
                    <span className="font-semibold">{copy.objectiveLabel}: </span>
                    <span className="text-muted-foreground">{a.objective}</span>
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {copy.materialsLabel}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {a.materials.map((m) => (
                        <Link
                          key={`${a.id}-${m.to}-${m.label}`}
                          to={m.to}
                          className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium hover:border-primary/40 hover:text-primary transition-colors"
                        >
                          {m.label}
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {copy.stepsLabel}
                    </p>
                    <ol className="mt-2 space-y-2.5 text-sm md:text-[15px] leading-relaxed">
                      {a.steps.map((step, si) => (
                        <li key={step} className="flex gap-3">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                            {si + 1}
                          </span>
                          <span className="text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-5 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-border/70 bg-background px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {copy.supportLabel}
                      </p>
                      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{a.support}</p>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-background px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {copy.assessmentLabel}
                      </p>
                      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{a.assessment}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ── 五天课程计划 ──────────────────────────────────────── */}
          <section id="lesson-plan" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{copy.planTitle}</h2>
            <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">{copy.planIntro}</p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[720px] text-sm text-left border-collapse">
                <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    {copy.planCols.map((col) => (
                      <th key={col} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.planRows.map((row) => (
                    <tr key={row.day} className="border-t border-border/60 align-top">
                      <td className="px-4 py-3 font-semibold whitespace-nowrap">{row.day}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{row.focus}</td>
                      <td className="px-4 py-3 text-muted-foreground leading-relaxed">{row.activity}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Link to={row.to} className="font-medium text-primary hover:underline">
                          {row.resource}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── 资源包 ────────────────────────────────────────────── */}
          <section id="pack" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{copy.packTitle}</h2>
            <p className="mt-2 max-w-3xl text-sm md:text-base text-muted-foreground leading-relaxed">{copy.packIntro}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.packItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-grow text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {item.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* ── 打印建议 ──────────────────────────────────────────── */}
          <section className="mt-10 rounded-3xl border border-border bg-card p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2">
              <Printer className="h-5 w-5 text-primary" />
              {copy.printingTitle}
            </h2>
            <ol className="mt-4 space-y-2.5 text-sm md:text-[15px] leading-relaxed">
              {copy.printingSteps.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* ── FAQ ──────────────────────────────────────────────── */}
          <section id="faq" className="mt-12 scroll-mt-24">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">{copy.faqTitle}</h2>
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

          {/* ── 相关资源 ──────────────────────────────────────────── */}
          <section className="mt-10">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight">{copy.relatedTitle}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {copy.related.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <h3 className="text-base font-bold leading-snug group-hover:text-primary transition-colors">
                    {r.title}
                  </h3>
                  <p className="mt-2 flex-grow text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {r.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <p className="mt-12 text-center text-xs text-muted-foreground">
            <Sparkles className="mr-1 inline h-3.5 w-3.5 text-primary" />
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

export default TeacherResources;
