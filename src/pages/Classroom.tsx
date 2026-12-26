import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Check,
  CircleHelp,
  Clock3,
  CloudSun,
  Mountain,
  RotateCcw,
  Sun,
  Waves,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import NotFound from './NotFound';
import { useI18n } from '@/i18n/LocaleContext';
import { isContentLang } from '@/i18n/config';
import { trackEvent } from '@/lib/analytics';
import { lessons, seriesOf, tracks, lessonPath, chapter } from '@/classroom/catalog';
import { useClassText, useClassroom } from '@/classroom/progress';
import { Scene } from '@/classroom/Scene';
import { experiment } from '@/classroom/experiments';
import '@/classroom/classroom.css';

const themes = {
  island: { Icon: Mountain, tone: 'text-teal-700 dark:text-teal-300' },
  solar: { Icon: Sun, tone: 'text-amber-700 dark:text-amber-300' },
  weather: { Icon: CloudSun, tone: 'text-sky-700 dark:text-sky-300' },
  ocean: { Icon: Waves, tone: 'text-blue-700 dark:text-blue-300' },
};

export default function Classroom() {
  const { t, lang } = useI18n();
  const tr = useClassText();
  const { today, day, results, completed, mistakes, pendingLesson, pass } = useClassroom();
  if (isContentLang(lang)) return <NotFound />;
  const gate = pass === 4 ? 4 : 3;
  const task = experiment(today.slug, gate);
  const done = results[today.slug]?.day === day;
  const review = mistakes.find((l) => l !== today);
  const resume = pendingLesson && pendingLesson !== today ? pendingLesson : review;
  return (
    <>
      <PageMeta
        title={tr('地理课堂 · 互动实验与随堂测验') + ' - ' + t('brand.name')}
        description={tr(
          '每天用三分钟做一个地理实验。挖开海岛山口、改变地轴倾角、跟随海风翻山、驾驶渡船横穿洋流。每节课含预测、操作、测验和课堂演示。',
        )}
      />
      <Breadcrumb />
      <div className="mx-auto max-w-7xl px-4 pt-6 md:px-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{t('nav.classroom')}</h1>
            <p className="mt-2 text-muted-foreground">{tr('每天 3 分钟，亲手改变一次地球。')}</p>
          </div>
          <Link to="/my" className="inline-flex items-center gap-3 text-sm font-medium hover:text-primary">
            <BookOpen size={18} className="text-primary" />
            {tr('我的进度')} {completed.length} / {lessons.length}
            <span className="flex gap-0.5 sm:gap-1" aria-hidden>
              {lessons.map((l) => (
                <span
                  key={l.slug}
                  className={`h-4 w-1 sm:w-2 rounded-sm ${results[l.slug] ? 'bg-primary' : 'bg-foreground/10'}`}
                />
              ))}
            </span>
            <ArrowRight size={15} />
          </Link>
        </header>
        <section className="grid overflow-hidden rounded-3xl border bg-card shadow-sm lg:grid-cols-[.85fr_1.15fr]">
          <div className="order-2 flex flex-col items-start justify-center space-y-4 p-6 lg:order-1 lg:p-8">
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
              <span className="rounded-md bg-primary/10 px-2 py-1 text-primary">
                {tr(done ? '今日已完成' : '每日一课')}
              </span>
              <span className="text-muted-foreground">
                {tr(tracks[seriesOf(today)].name)} · {tr(chapter(today))}
              </span>
            </div>
            <h2 className="text-balance text-2xl font-bold leading-snug md:text-3xl">{tr(today.title)}</h2>
            <p className="leading-relaxed text-muted-foreground">{tr(today.summary)}</p>
            <div className="flex items-center gap-4">
              <Link
                to={lessonPath(today)}
                className="geo-button primary"
                onClick={() => trackEvent('classroom_open', { entry: 'daily', lesson: today.slug })}
              >
                {tr(pendingLesson === today ? '继续实验' : done ? '再试一次' : '开始实验')} <ArrowRight size={18} />
              </Link>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock3 size={15} />
                {tr('约 3 分钟')}
              </span>
            </div>
          </div>
          <Link
            to={lessonPath(today)}
            aria-label={tr(today.title)}
            className="order-1 grid items-center overflow-hidden bg-muted lg:order-2"
          >
            <Scene key={today.slug} slug={today.slug} value={task.start} pass={gate} predicting />
          </Link>
        </section>
        {resume && (
          <Link
            className="mt-4 flex items-center gap-3 rounded-xl bg-primary/5 px-5 py-4 text-sm font-semibold hover:text-primary"
            to={lessonPath(resume)}
          >
            <RotateCcw size={17} />
            {tr(resume === pendingLesson ? '继续上次的实验' : '换道题再试试')} · {tr(resume.title)}{' '}
            <ArrowRight size={16} className="ml-auto shrink-0" />
          </Link>
        )}
        <nav aria-label={tr('课程专题')} className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {tracks.map(({ id, name, items }) => {
            const { Icon, tone } = themes[id];
            return (
              <a
                key={id}
                href={'#' + id}
                className="flex min-h-12 items-center justify-center gap-1.5 rounded-xl border bg-card px-1 text-sm font-semibold hover:border-primary/50 hover:text-primary"
              >
                <Icon size={18} className={tone} />
                {tr(name)}
                <span className="font-normal tabular-nums text-muted-foreground">{items.length}</span>
              </a>
            );
          })}
        </nav>
        {tracks.map(({ id, name, intro, items: group }) => {
          const { Icon, tone } = themes[id];
          return (
            <section key={id} id={id} className="mt-10 scroll-mt-24">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <Icon size={24} className={tone} />
                <h2 className="text-2xl font-bold">{tr(name)}</h2>
                <span className="text-sm text-muted-foreground max-sm:order-last max-sm:w-full">{tr(intro)}</span>
                <span className="ml-auto text-sm tabular-nums text-muted-foreground">
                  {group.filter((l) => results[l.slug]).length} / {group.length}
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {group.map((l) => {
                  const record = results[l.slug];
                  return (
                    <Link
                      key={l.slug}
                      to={lessonPath(l)}
                      className="group flex flex-col gap-3 rounded-2xl border bg-card p-5 transition hover:border-primary/50 hover:shadow-md"
                    >
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                        <span className={tone}>{tr(chapter(l))}</span>
                        <span>· {tr(l.topic)}</span>
                        {pendingLesson === l ? (
                          <span className="ml-auto text-primary">{tr('进行中')}</span>
                        ) : record ? (
                          <span className="ml-auto inline-flex items-center gap-1">
                            {record.correct ? (
                              <Check size={16} className="text-emerald-500" />
                            ) : (
                              <CircleHelp size={16} className="text-orange-500" />
                            )}
                            {tr(record.correct ? '已掌握' : '待复习')}
                          </span>
                        ) : (
                          <ArrowRight size={16} className="ml-auto group-hover:text-primary" />
                        )}
                      </div>
                      <h3 className="text-lg font-bold group-hover:text-primary">{tr(l.title)}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{tr(l.summary)}</p>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
        <p className="mt-8 flex items-start gap-2 border-t pt-5 text-sm leading-6 text-muted-foreground">
          <BadgeCheck size={18} className="mt-0.5 shrink-0" />
          {tr(
            '可任意选课或补课。第一次预测后，每天本地零点轮换推荐。学习进度保存在当前浏览器，可在「我的学习」中导出。每节课都支持课堂演示与自由探索。',
          )}
        </p>
      </div>
    </>
  );
}
