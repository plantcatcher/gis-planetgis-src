import { ArrowRight, BookOpenCheck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { lessonPath, lessons, seriesOf, series, chapter } from './catalog';
import { useClassroom, useClassText } from './progress';
import { trackEvent } from '@/lib/analytics';

export default function ProgressCard({ dashboard = false }: { dashboard?: boolean }) {
  const tr = useClassText();
  const { today, day, completed, results, mistakes, pendingLesson } = useClassroom();
  const current = pendingLesson || today;
  const done = !pendingLesson && results[current.slug]?.day === day;
  return (
    <div className="rounded-2xl border border-primary/25 bg-gradient-to-r from-primary/10 to-secondary/10 p-5">
      <div className="flex items-center gap-2 text-sm font-medium text-primary">
        <BookOpenCheck size={18} />
        {tr(pendingLesson ? '继续上课' : done ? '今日已完成' : '每日一课')}
        <span className="text-muted-foreground">
          · {tr(series[seriesOf(current)])} / {tr(chapter(current))}
        </span>
        <Link className="ml-auto hover:underline" to="/classroom">
          {completed.length} / {lessons.length} {tr('课')}
        </Link>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link className="text-lg font-semibold hover:text-primary" to={lessonPath(current)}>
            {tr(current.title)}
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">{tr(current.summary)}</p>
        </div>
        <Link
          to={lessonPath(current)}
          onClick={() => trackEvent('classroom_open', { entry: dashboard ? 'my' : 'home', lesson: current.slug })}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white"
        >
          {tr(pendingLesson ? '继续实验' : done ? '再试一次' : '开始实验')} <ArrowRight size={16} />
        </Link>
      </div>
      {dashboard && (
        <div className="mt-4 flex flex-wrap gap-3 border-t pt-3 text-sm">
          <Link to="/classroom" className="font-medium text-primary">
            {tr('地理课堂 · 全部课程')}
          </Link>
          {mistakes.map((l) => (
            <Link key={l.slug} className="inline-flex items-center gap-1 hover:text-primary" to={lessonPath(l)}>
              <RotateCcw size={14} /> {tr('复习')} · {tr(l.topic)}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
