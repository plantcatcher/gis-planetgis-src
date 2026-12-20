// 儿童地理 / 教师资源入口的共享清单：Navbar「更多」分组、Footer 静态入口行、
// 首页 kids 板块都从这里取，避免三处路径或文案各自漂移。
// 只存词典 key，显示文案由 useI18n().t 按当前语言解析，保证中英站一致。
import type { DictKey } from '@/i18n/LocaleContext';

export interface KidsNavLink {
  path: string;
  labelKey: DictKey;
  descKey: DictKey;
}

export const KIDS_NAV: KidsNavLink[] = [
  {
    path: '/geography-for-kids',
    labelKey: 'nav.kidsHub',
    descKey: 'home.kids.desc.hub',
  },
  {
    path: '/geography-quiz',
    labelKey: 'nav.quizBank',
    descKey: 'home.kids.desc.quiz',
  },
  {
    path: '/quiz/us-states',
    labelKey: 'nav.usStatesQuiz',
    descKey: 'home.kids.desc.states',
  },
  {
    path: '/countries',
    labelKey: 'nav.countries',
    descKey: 'home.kids.desc.countries',
  },
  {
    path: '/worksheets',
    labelKey: 'nav.worksheets',
    descKey: 'home.kids.desc.worksheets',
  },
  {
    path: '/teacher-resources',
    labelKey: 'nav.teacherResources',
    descKey: 'home.kids.desc.teacher',
  },
];
