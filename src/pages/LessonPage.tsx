import { useEffect, useId, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  FlaskConical,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  Target,
} from 'lucide-react';
import PageMeta from '@/components/common/PageMeta';
import Breadcrumb from '@/components/common/Breadcrumb';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useI18n } from '@/i18n/LocaleContext';
import { isContentLang } from '@/i18n/config';
import { trackEvent } from '@/lib/analytics';
import { saveLesson } from '@/services/learningService';
import { chapter, isWeather, isOcean, lessonPath, lessons, series, seriesOf, type Lesson } from '@/classroom/catalog';
import { useClassroom, useClassText } from '@/classroom/progress';
import { experiment, type Experiment, type Question } from '@/classroom/experiments';
import { format, island, isSun, sky } from '@/classroom/model';
import { Scene } from '@/classroom/Scene';
import ShareLesson, { ClassQR } from '@/classroom/ShareLesson';
import NotFound from './NotFound';
import '@/classroom/classroom.css';

type LabProps = { lesson: Lesson; pass: number; task: Experiment; teacher?: boolean; shared?: boolean };
type Phase = 'predict' | 'explore' | 'quiz' | 'done' | 'free';

function Options({
  question,
  selected,
  reveal,
  onAnswer,
}: {
  question: Question;
  selected: number;
  reveal: boolean;
  onAnswer?: (index: number) => void;
}) {
  const tr = useClassText();
  return (
    <div className="space-y-2.5">
      <h3 className="mb-4 text-lg font-bold leading-relaxed">{tr(question.ask)}</h3>
      {question.choices.map((opt, i) => {
        const status = reveal ? (i === question.correct ? 'right' : i === selected ? 'wrong' : undefined) : undefined;
        return (
          <button
            type="button"
            className="geo-option"
            key={opt}
            disabled={!onAnswer}
            onClick={() => onAnswer?.(i)}
            data-answer={status}
          >
            <b>{'ABC'[i]}</b>
            {tr(opt)}
            {status === 'right' && (
              <span className="ml-auto flex items-center gap-1 text-sm">
                <Check size={17} />
                {tr('正确')}
              </span>
            )}
            {status === 'wrong' && <span className="ml-auto text-sm">{tr('你的选择')}</span>}
          </button>
        );
      })}
      {reveal && <p className="pt-2 leading-relaxed">{tr(question.why)}</p>}
    </div>
  );
}

function Controls({
  lesson,
  task,
  value,
  guided,
  change,
}: {
  lesson: Lesson;
  task: Experiment;
  value: number;
  guided: boolean;
  change: (v: number) => void;
}) {
  const tr = useClassText();
  const id = useId();
  const [playing, setPlaying] = useState(false);
  const { min, max, step } = task;
  const descending = task.start === max || task.reached(min);
  const end = descending ? min : max;
  useEffect(() => {
    if (!playing) return;
    if (value === end) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(
      () => {
        const next = descending ? Math.max(min, value - step) : Math.min(max, value + step);
        change(next);
        if (guided && !task.reached(value) && task.reached(next)) setPlaying(false);
      },
      Math.min(1100, Math.max(75, (6000 * step) / (max - min))),
    );
    return () => window.clearTimeout(timer);
  }, [playing, value, change, max, min, step, end, descending, guided, task]);
  const sites = ['A 镇', 'B 镇', 'C 地'];
  const site = lesson.slug === 'town';
  const label = (v: number) => tr(site ? sites[v] : format(v) + ' ' + task.unit);
  const set = (v: number) => {
    setPlaying(false);
    change(v);
  };
  return (
    <div className="p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="font-medium">
          {tr(task.label)} <strong className="ml-1 tabular-nums text-primary">{label(value)}</strong>
        </label>
        <div className="flex gap-3 text-sm">
          <button
            type="button"
            className="inline-flex min-h-10 items-center gap-1 text-primary"
            onClick={() => {
              if (!playing && value === end) change(descending ? max : min);
              setPlaying(!playing);
            }}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
            {tr(playing ? '暂停' : '播放')}
          </button>
          <button
            type="button"
            className="inline-flex min-h-10 items-center gap-1 hover:text-primary"
            onClick={() => set(task.start)}
          >
            <RotateCcw size={15} />
            {tr('复位')}
          </button>
        </div>
      </div>
      <input
        type="range"
        id={id}
        value={value}
        min={min}
        max={max}
        step={step}
        aria-valuetext={label(value)}
        onChange={(e) => set(e.currentTarget.valueAsNumber)}
      />
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{label(min)}</span>
        <div className="flex gap-3">
          <button
            type="button"
            className="geo-button"
            aria-label={tr('减少一步')}
            disabled={value === min}
            onClick={() => set(Math.max(min, value - step))}
          >
            −
          </button>
          <button
            type="button"
            className="geo-button"
            aria-label={tr('增加一步')}
            disabled={value === max}
            onClick={() => set(Math.min(max, value + step))}
          >
            ＋
          </button>
        </div>
        <span>{label(max)}</span>
      </div>
      <p
        aria-live={playing ? 'off' : 'polite'}
        className="mt-3 min-h-12 text-sm leading-relaxed text-muted-foreground"
      >
        {tr(task.read(value))}
      </p>
    </div>
  );
}

function Lab({ lesson, pass, task, teacher = false, shared = false }: LabProps) {
  const tr = useClassText();
  const { results, pending, tomorrow, today } = useClassroom();
  const { slug } = lesson;
  const draft =
    !teacher &&
    !shared &&
    pending?.slug === slug &&
    pending.guess >= 0 &&
    pending.guess < 3 &&
    pending.value >= task.min &&
    pending.value <= task.max &&
    pending.pass === pass
      ? pending
      : null;
  const [phase, setPhase] = useState<Phase>(draft ? 'explore' : 'predict');
  const panel = useRef<HTMLDivElement>(null);
  const previous = useRef(phase);
  const [value, setValue] = useState(draft?.value ?? task.start);
  const [guess, setGuess] = useState(draft?.guess ?? -1);
  const [answer, setAnswer] = useState(-1);
  const [show, setShow] = useState(false);
  const [review, setReview] = useState(!teacher && !shared && !!results[slug] && !results[slug].review);
  useEffect(() => {
    if (previous.current === phase) return;
    previous.current = phase;
    if (!window.matchMedia('(max-width: 1023px)').matches) return;
    const target = phase === 'quiz' || phase === 'done' ? panel.current?.querySelector('section') : panel.current;
    target?.scrollIntoView({ block: 'start' });
  }, [phase]);
  // 拖动时只改画面，松手停留后保存，避免每帧都重写整个学习档案。
  useEffect(() => {
    if (teacher || phase !== 'explore' || pending?.slug !== slug || pending.value === value) return;
    const save = () => saveLesson(slug, { guess, value, pass });
    const timer = window.setTimeout(save, 250);
    window.addEventListener('pagehide', save);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pagehide', save);
    };
  }, [teacher, phase, pending, slug, guess, value, pass]);
  const quiz = review ? task.review : task.quiz;
  const next = lessons[lessons.indexOf(lesson) + 1];
  const daily = lesson === today;
  const suggestion = daily ? tomorrow : next;
  const predicting = phase === 'predict';
  const exploring = phase === 'explore' || phase === 'free';
  const done = phase === 'done';
  const reached = task.reached(value);
  const field = isWeather(slug) || isOcean(slug);
  const declination = isSun(slug) ? sky(slug, value).declination : null;
  const reading = field
    ? lesson.topic
    : declination !== null
      ? declination === 0
        ? '直射赤道'
        : `直射${declination > 0 ? '北' : '南'}纬 ${Math.abs(declination)}°`
      : slug === 'ridge'
        ? '主峰两侧的水路'
        : `海面高度 ${format(island(slug, value, pass, predicting).sea)} 米`;
  const reset = (mode: Phase) => {
    setPhase(mode);
    setAnswer(-1);
    setShow(false);
    setValue(task.start);
    setGuess(-1);
    if (!teacher && !shared) setReview(!!results[slug] && !results[slug].review);
  };
  const predict = (i: number) => {
    setGuess(i);
    setPhase('explore');
    setShow(false);
    if (!teacher) {
      saveLesson(slug, { guess: i, value, pass });
      trackEvent('classroom_start', { lesson: slug, prediction_correct: i === task.guess.correct, review, daily });
    }
  };
  const beginQuiz = () => {
    if (!teacher) {
      saveLesson(slug, { guess, value, pass });
      trackEvent('classroom_experiment', { lesson: slug, value });
    }
    setPhase('quiz');
    setShow(false);
  };
  const finish = (i: number) => {
    const correct = i === quiz.correct;
    setAnswer(i);
    setPhase('done');
    saveLesson(slug, { correct, review });
    trackEvent('classroom_complete', { lesson: slug, correct, review, first: !results[slug], daily });
  };
  return (
    <div
      ref={panel}
      className={`geo-lab grid scroll-mt-20 items-start gap-5 ${teacher ? 'lg:grid-cols-[1.65fr_1fr]' : 'lg:grid-cols-[1.55fr_1fr]'}`}
    >
      <div className="min-w-0 overflow-hidden rounded-2xl border bg-card shadow-sm">
        <Scene slug={slug} pass={pass} value={value} predicting={predicting} />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b bg-muted/50 px-4 py-3 text-sm">
          <span className="font-semibold tabular-nums text-primary">{tr(reading)}</span>
          <span className="text-muted-foreground">
            {tr(
              field
                ? series[seriesOf(lesson)] + ' · 示意图'
                : isSun(slug)
                  ? '日照示意 · 当地正午'
                  : '虚构海岛 · 地形剖面',
            )}
          </span>
        </div>
        {exploring && <p className="px-4 pt-4 text-sm font-semibold text-primary lg:hidden">{tr(task.goal)}</p>}
        {exploring ? (
          <Controls
            lesson={lesson}
            value={value}
            task={task}
            guided={field && phase === 'explore' && !teacher}
            change={setValue}
          />
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm text-muted-foreground">
            <span className={predicting && !teacher ? 'hidden lg:inline' : undefined}>
              {tr(predicting ? lesson.summary : task.read(value))}
            </span>
            {!teacher && predicting && (
              <button
                type="button"
                className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary"
                onClick={() => reset('free')}
              >
                <Compass size={16} />
                {tr('自由探索')}
              </button>
            )}
            {!predicting && !done && (
              <button type="button" className="font-medium text-primary" onClick={() => setPhase('explore')}>
                {tr('返回实验')}
              </button>
            )}
          </div>
        )}
      </div>
      <section className="min-w-0 scroll-mt-20 rounded-2xl border bg-card p-5 shadow-sm sm:p-6" aria-live="polite">
        {phase !== 'free' && (
          <div className="mb-5 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            {['先猜一猜', '动手验证', '随堂测验'].map((s, i) => (
              <span
                key={s}
                className={`inline-flex items-center gap-1 ${i === (predicting ? 0 : exploring ? 1 : 2) ? 'font-bold text-primary' : ''}`}
              >
                {i > 0 && <ChevronRight size={14} className="text-muted-foreground" />}
                {tr(s)}
              </span>
            ))}
          </div>
        )}
        {predicting && (
          <Options
            key="prediction"
            question={task.guess}
            selected={guess}
            reveal={teacher && show}
            onAnswer={teacher ? undefined : predict}
          />
        )}
        {exploring && (
          <>
            {phase === 'explore' && !teacher && (
              <div className="mb-5">
                <h3 className="mb-2 text-lg font-bold">
                  {tr(guess === task.guess.correct ? '预测正确！' : '看看刚才的预测')}
                </h3>
                <p className="mb-2 text-sm text-muted-foreground">
                  {tr(
                    '你选了「' +
                      task.guess.choices[guess] +
                      '」 · 正解「' +
                      task.guess.choices[task.guess.correct] +
                      '」',
                  )}
                </p>
                <p className="leading-relaxed">{tr(task.guess.why)}</p>
              </div>
            )}
            <div className="rounded-xl bg-primary/5 p-4 max-lg:hidden">
              <h3 className="mb-2 flex items-center gap-2 font-semibold text-primary">
                <Target size={18} />
                {tr(phase === 'free' ? '自由探索' : reached ? '目标达成' : '实验目标')}
              </h3>
              <p className="leading-relaxed">{tr(task.goal)}</p>
            </div>
            {phase === 'free' ? (
              <button type="button" onClick={() => reset('predict')} className="geo-button primary mt-5 w-full">
                {tr('从预测开始上课')}
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                type="button"
                disabled={!teacher && !reached}
                className="geo-button primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50"
                onClick={beginQuiz}
              >
                {tr(teacher || reached ? '进入测验' : '达成目标后测验')}
                <ArrowRight size={17} />
              </button>
            )}
          </>
        )}
        {(phase === 'quiz' || done) && (
          <>
            {done && (
              <h3 className="mb-3 text-xl font-bold">
                {tr(answer === quiz.correct ? '答对了，完成本课！' : '已完成 · 再看一次原理')}
              </h3>
            )}
            {review && !done && <p className="mb-2 text-sm text-primary">{tr('换个场景再试试')}</p>}
            <Options
              key="quiz"
              question={quiz}
              selected={answer}
              reveal={done || show}
              onAnswer={teacher || done ? undefined : finish}
            />
            {done && (
              <div className="mt-5 space-y-3">
                {answer !== quiz.correct && (
                  <p className="text-sm text-muted-foreground">{tr('已加入「我的学习」待复习。下次会换一道题。')}</p>
                )}
                {suggestion && (
                  <div className="rounded-xl bg-primary/5 p-4">
                    <p className="mb-1 text-sm font-semibold text-primary">{tr(daily ? '明日一课' : '下一课')}</p>
                    <p>
                      {tr(
                        slug === 'tide'
                          ? `你留下了 ${6 - value} 米高的山口。海面退回 0 米，A 镇还会积水多深？`
                          : suggestion.title,
                      )}
                    </p>
                  </div>
                )}
                {suggestion ? (
                  <Link
                    to={lessonPath(suggestion)}
                    onClick={() => trackEvent('classroom_next', { lesson: slug })}
                    className="geo-button primary w-full"
                  >
                    {tr((daily ? '提前体验 · ' : '下一课 · ') + suggestion.topic)}
                    <ArrowRight size={17} />
                  </Link>
                ) : (
                  <Link to="/classroom" className="geo-button primary w-full">
                    {tr('返回课程目录')}
                    <ArrowRight size={17} />
                  </Link>
                )}
              </div>
            )}
          </>
        )}
        {teacher && !exploring && (
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="geo-button" onClick={() => setShow(!show)}>
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
              {tr(show ? '隐藏答案' : '揭晓答案')}
            </button>
            {predicting && (
              <button type="button" className="geo-button primary" onClick={() => predict(-1)}>
                {tr('演示实验')}
                <FlaskConical size={17} />
              </button>
            )}
          </div>
        )}
        {!predicting && phase !== 'free' && (
          <button
            type="button"
            className="mt-3 inline-flex min-h-10 items-center gap-1.5 text-sm text-muted-foreground hover:text-primary"
            onClick={() => reset('predict')}
          >
            <RotateCcw size={15} />
            {tr('重新开始')}
          </button>
        )}
      </section>
    </div>
  );
}

function Teacher({ lesson, pass, task }: LabProps) {
  const tr = useClassText();
  return (
    <Dialog>
      <DialogTrigger className="geo-button">
        <Presentation size={18} />
        {tr('课堂演示')}
      </DialogTrigger>
      <DialogContent className="geo-teacher block h-[100dvh] max-w-none overflow-y-auto rounded-none border-0 p-4 sm:rounded-none lg:p-8">
        <div className="mx-auto max-w-[1600px]">
          <DialogTitle className="mb-3 mr-12 text-2xl lg:text-3xl">{tr(lesson.title)}</DialogTitle>
          <DialogDescription className="mb-5">
            {tr('投屏演示 · 自主控制进度，答案默认隐藏。演示不写入学习记录。')}
          </DialogDescription>
          <Lab lesson={lesson} pass={pass} task={task} teacher />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-3xl text-muted-foreground">{tr(task.note)}</p>
            <ClassQR lesson={lesson} pass={pass} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function LessonPage() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const { t, lang } = useI18n();
  const tr = useClassText();
  const { pass: saved, day } = useClassroom();
  const lesson = lessons.find((l) => l.slug === slug);
  if (!lesson || isContentLang(lang)) return <NotFound />;
  const inherits = slug === 'ebb' || slug === 'town';
  const custom = day && inherits ? params.get('g') : null;
  const shared = custom === '3' || custom === '4';
  const pass = inherits ? (shared ? Number(custom) : saved === 4 ? 4 : 3) : 3;
  const task = experiment(lesson.slug, pass);
  const index = lessons.indexOf(lesson);
  const source =
    task.source ??
    (isSun(lesson.slug) ? ['NOAA 太阳位置计算', 'https://gml.noaa.gov/grad/solcalc/solareqns.PDF'] : null);
  return (
    <>
      <PageMeta
        title={tr(lesson.title + ' · 地理课堂') + ' - ' + t('brand.name')}
        description={tr(lesson.summary + '先预测，再动手操作，最后用随堂测验检验理解。支持教师投屏演示。')}
      />
      <Breadcrumb
        items={[
          { label: t('nav.home'), path: '/' },
          { label: t('nav.classroom'), path: '/classroom' },
          { label: tr(lesson.topic) },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 pt-5 md:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold text-primary">
              {tr(series[seriesOf(lesson)] + ' / ' + chapter(lesson) + ' · ' + lesson.topic)}
            </p>
            <h1 className="text-2xl font-bold leading-snug md:text-3xl">{tr(lesson.title)}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Teacher lesson={lesson} task={task} pass={pass} />
            <ShareLesson lesson={lesson} pass={pass} />
          </div>
        </div>
        {inherits && (
          <p className="mb-4 text-sm text-muted-foreground">
            {tr(
              (shared ? '分享的地形' : saved ? '沿用第 1 天的地形' : '独立体验，使用示例地形') +
                ' · 山口海拔 ' +
                pass +
                ' 米',
            )}
          </p>
        )}
        <Lab
          key={lesson.slug + pass + String(shared) + Boolean(day)}
          lesson={lesson}
          pass={pass}
          task={task}
          shared={shared}
        />
        <div className="mt-6 grid gap-5 rounded-2xl border bg-card p-5 sm:grid-cols-[1fr_auto]">
          <div className="text-sm leading-6 text-muted-foreground">
            <h2 className="mb-1 font-bold text-foreground">{tr('模型说明')}</h2>
            <p>{tr(task.note)}</p>
            {source && (
              <a className="text-primary hover:underline" href={source[1]} target="_blank" rel="noreferrer">
                {tr('参考 · ' + source[0])}
              </a>
            )}
          </div>
          <Link className="flex min-h-11 items-center gap-1 text-sm font-medium text-primary" to={lesson.related}>
            {tr('延伸探索 · ' + lesson.link)}
            <ArrowRight size={16} />
          </Link>
        </div>
        <nav className="mt-6 flex flex-wrap justify-between gap-4 text-sm font-medium">
          <Link
            to={index ? lessonPath(lessons[index - 1]) : '/classroom'}
            className="inline-flex items-center gap-1 hover:text-primary"
          >
            <ArrowLeft size={16} />
            {tr(index ? '上一课' : '全部课程')}
          </Link>
          <Link to="/classroom" className="text-primary">
            {tr('课程目录')} · {index + 1} / {lessons.length}
          </Link>
          {index < lessons.length - 1 && (
            <Link to={lessonPath(lessons[index + 1])} className="inline-flex items-center gap-1 hover:text-primary">
              {tr('下一课')}
              <ArrowRight size={16} />
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}
