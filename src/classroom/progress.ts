import { useEffect, useState } from 'react';
import { useLearningData } from '@/hooks/useLearning';
import { useI18n } from '@/i18n/LocaleContext';
import { hant } from '@/lib/hant';
import { todayStr } from '@/services/learningService';
import { lessons } from './catalog';

export function useClassText() {
  const { lang } = useI18n();
  return lang === 'zh-hant' ? hant : (value: string) => value;
}

// 从第一次实验起算，按本地日历跨日，避开夏令时的 23/25 小时日。
export function lessonForDay(first: string | undefined, day: string, offset = 0) {
  const delta = (Date.parse(day) - Date.parse(first || day)) / 86400000;
  return lessons[(Math.max(0, Math.floor(delta) || 0) + offset) % lessons.length];
}

export function useClassroom() {
  const { classroom } = useLearningData();
  const [day, setDay] = useState('');
  useEffect(() => {
    let timer: number;
    const refresh = () => {
      const now = new Date();
      setDay(todayStr(now));
      window.clearTimeout(timer);
      timer = window.setTimeout(refresh, new Date(now).setHours(24, 0, 0, 0) - now.getTime() + 50);
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  const today = lessonForDay(classroom.startedOn, day);
  const tomorrow = lessonForDay(classroom.startedOn, day, 1);
  const completed = lessons.filter((l) => classroom.results[l.slug]);
  const mistakes = completed.filter((l) => !classroom.results[l.slug].correct);
  const pending = lessons.find((l) => classroom.pending?.slug === l.slug);
  return { ...classroom, today, tomorrow, day, completed, mistakes, pendingLesson: pending };
}
