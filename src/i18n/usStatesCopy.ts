// /quiz/us-states 美国 50 州测验页的双语文案。数据与出题逻辑见 src/lib/usStatesQuiz.ts。

import type { Lang } from './config';
import { hantDeep } from '@/lib/hant';
import { KO_US_STATES } from './ko/eduCopy';
import { JA_US_STATES } from './ja/eduCopy';

export interface UsStatesCopy {
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  kicker: string;
  h1: string;
  lead: string;
  stats: string[];
  crumb: string;
  schemaName: string;
  schemaDesc: string;
  difficultyLabel: string;
  easy: string;
  easyHint: string;
  challenge: string;
  challengeHint: string;
  progress: (i: number, n: number) => string;
  score: (s: number) => string;
  correct: string;
  incorrect: string;
  next: string;
  seeResult: string;
  playAgain: string;
  resultTitle: (score: number, total: number) => string;
  resultMsg: (score: number, total: number) => string;
  howTitle: string;
  howSteps: string[];
  learnTitle: string;
  learnPoints: string[];
  tableTitle: string;
  tableIntro: string;
  tableCols: string[];
  tableNote: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  relatedTitle: string;
  related: { title: string; desc: string; to: string; cta: string }[];
  backHub: string;
}

const EN: UsStatesCopy = {
  metaTitle: 'US States Quiz: 50 State Capitals & Abbreviations - Planet Catcher',
  metaDesc:
    'Free US states quiz: ten questions per round on all 50 state capitals, with 4 or 6 answer choices, instant feedback and a full table of abbreviations, capitals and regions.',
  keywords: ['us states quiz', '50 states quiz', 'state capitals quiz', 'us state capitals', 'american states quiz'],
  kicker: 'US geography quiz',
  h1: 'US States Quiz: Capitals and Abbreviations',
  lead:
    'Ten questions a round, in both directions: name the capital of a state, or name the state from its capital. Easy gives four choices, Challenge gives six — and the full table of all 50 states is below.',
  stats: ['50 states', '10 questions per round', '4 or 6 choices', 'Full reference table'],
  crumb: 'US States Quiz',
  schemaName: 'US States Quiz',
  schemaDesc:
    'A free interactive quiz on the 50 US states and their capitals, with four or six answer choices per question and a complete reference table.',
  difficultyLabel: 'Difficulty',
  easy: 'Easy',
  easyHint: '4 choices',
  challenge: 'Challenge',
  challengeHint: '6 choices',
  progress: (i, n) => `Question ${i} of ${n}`,
  score: (s) => `Score ${s}`,
  correct: 'Correct!',
  incorrect: 'Not quite —',
  next: 'Next question',
  seeResult: 'See result',
  playAgain: 'Play again',
  resultTitle: (score, total) => {
    if (score === total) return 'Perfect round!';
    if (score >= total * 0.8) return 'Great work!';
    if (score >= total * 0.6) return 'Solid score!';
    return 'Keep practising';
  },
  resultMsg: (score, total) =>
    `You scored ${score} of ${total}. Press Play again for a fresh set of ten questions, or switch to Challenge for six-option questions.`,
  howTitle: 'How to play',
  howSteps: [
    'Choose Easy (4 choices) or Challenge (6 choices).',
    'Each question asks either the capital of a state, or which state has a given capital.',
    'Tap an answer to lock it in: the correct option turns green, a wrong pick turns red, and a one-line fact appears.',
    'Finish all ten questions to see your score, then press Play again for a new round.',
  ],
  learnTitle: 'What you will practise',
  learnPoints: [
    'State capitals are often not the largest city: Albany, not New York City; Sacramento, not Los Angeles; Austin, not Houston.',
    'Wrong answers are drawn from the same US region first, so you have to separate nearby states as well as recognise the right one.',
    'All 50 abbreviations are two letters and always start with the state initial: AL, AK, AZ, CA and so on.',
    'Washington, D.C. is the federal capital district and is not one of the 50 states; the quiz covers the 50 states only.',
  ],
  tableTitle: 'All 50 states: abbreviations, capitals and regions',
  tableIntro:
    'A quick reference list of the 50 US states in alphabetical order, with postal abbreviation, capital city and the Census Bureau region each state belongs to.',
  tableCols: ['State', 'Abbr.', 'Capital', 'Region'],
  tableNote:
    'The four regions follow the US Census Bureau definition: Northeast (9 states), Midwest (12), South (16) and West (13). Washington, D.C. is a federal district, not a state.',
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'How many states are in the United States?',
      a: 'There are 50 states. Washington, D.C. is a separate federal district that serves as the national capital, and the country also has inhabited territories such as Puerto Rico and Guam. This quiz covers the 50 states only.',
    },
    {
      q: 'What is the capital of the United States?',
      a: 'Washington, D.C., on the Potomac River between Maryland and Virginia. It is not part of any state and has no voting representatives in Congress the way a state does.',
    },
    {
      q: 'Is a state capital always the largest city in the state?',
      a: 'No. Many capitals are deliberately smaller cities chosen for a central location: Albany instead of New York City, Sacramento instead of Los Angeles, Tallahassee instead of Miami, Austin instead of Houston, and Olympia instead of Seattle.',
    },
    {
      q: 'Which state capital has the largest population?',
      a: 'Phoenix, Arizona, with about 1.6 million residents in the city proper, is the most populous state capital. Some other capitals are larger metropolitan areas, but Phoenix is the biggest capital city itself.',
    },
    {
      q: 'What are the four regions of the United States used here?',
      a: 'The US Census Bureau groups the 50 states into four regions: Northeast (9 states), Midwest (12), South (16) and West (13). The table on this page shows the region for every state, and the quiz draws wrong answers from the same region first.',
    },
    {
      q: 'Can I print the state capitals list for practice?',
      a: 'Yes — use the print function of your browser to print the reference table, or open the printable geography worksheets page for capital fill-in sheets with answer keys.',
    },
  ],
  relatedTitle: 'More practice',
  related: [
    {
      title: 'Geography Quiz Question Bank',
      desc: '15 US states questions plus 105 more on flags, capitals, continents and physical geography, each with an answer and explanation.',
      to: '/geography-quiz#us-states',
      cta: 'Open the question bank',
    },
    {
      title: 'United States Fact Sheet',
      desc: 'Capital, population, area, currency, the 50 states and an interactive map of all 3,148 counties.',
      to: '/countries/usa',
      cta: 'Read the USA facts',
    },
    {
      title: 'World Capitals Quiz',
      desc: 'The same ten-question format, but for countries around the world.',
      to: '/quiz/capitals',
      cta: 'Play capitals quiz',
    },
    {
      title: 'Flags Quiz',
      desc: 'See a flag, choose the country — ten questions per round with instant feedback.',
      to: '/quiz/flags',
      cta: 'Play flags quiz',
    },
    {
      title: 'Printable Worksheets',
      desc: 'Flag matching, capital fill-ins and continent sorting sheets with answer keys.',
      to: '/worksheets',
      cta: 'Open worksheets',
    },
    {
      title: 'Teacher Resources',
      desc: 'Classroom activities and a five-day lesson plan that use this quiz as a warm-up.',
      to: '/teacher-resources',
      cta: 'See classroom ideas',
    },
  ],
  backHub: 'Geography for Kids',
};

const ZH: UsStatesCopy = {
  metaTitle: '美国 50 州测验：州首府与缩写速查 - 星球小捕手',
  metaDesc:
    '免费美国 50 州测验：每轮 10 题，考州首府与州名双向互认，简单模式 4 选一、挑战模式 6 选一，答后立刻反馈，并附 50 州缩写、首府与大区速查表。',
  keywords: ['美国 50 州测验', '美国州首府', '美国州缩写', '美国地理测验', '美国地图测验'],
  kicker: '美国地理测验',
  h1: '美国 50 州测验：州首府与缩写',
  lead:
    '每轮 10 道题，两个方向混着考：给州名选首府，或给首府选州名。简单模式 4 个选项，挑战模式 6 个选项；页面下方附全部 50 州的缩写、首府与大区速查表。',
  stats: ['50 个州', '每轮 10 题', '4 或 6 个选项', '完整速查表'],
  crumb: '美国 50 州测验',
  schemaName: '美国 50 州测验',
  schemaDesc: '免费的美国 50 州互动测验，考州首府与州名互认，每轮 10 题、4 或 6 个选项，并附完整速查表。',
  difficultyLabel: '难度',
  easy: '简单',
  easyHint: '4 选项',
  challenge: '挑战',
  challengeHint: '6 选项',
  progress: (i, n) => `第 ${i} / ${n} 题`,
  score: (s) => `得分 ${s}`,
  correct: '答对了！',
  incorrect: '还差一点——',
  next: '下一题',
  seeResult: '查看结果',
  playAgain: '再来一轮',
  resultTitle: (score, total) => {
    if (score === total) return '满分！';
    if (score >= total * 0.8) return '很厉害！';
    if (score >= total * 0.6) return '不错！';
    return '继续练练';
  },
  resultMsg: (score, total) =>
    `本轮答对 ${score} / ${total} 题。点「再来一轮」换一套十道题，或者切到挑战模式试试六个选项。`,
  howTitle: '玩法',
  howSteps: [
    '选择简单（4 个选项）或挑战（6 个选项）。',
    '每道题要么问「这个州的首府是哪里」，要么问「首府在这里的是哪个州」。',
    '点选答案后立即判定：正确答案变绿，选错的变红，并附一句知识点。',
    '答完十题查看得分，点「再来一轮」生成新的一组题目。',
  ],
  learnTitle: '能练到什么',
  learnPoints: [
    '州首府常常不是该州最大城市：纽约州首府是奥尔巴尼而不是纽约市，加州是萨克拉门托而不是洛杉矶，得州是奥斯汀而不是休斯敦。',
    '干扰项优先从同一个大区里出，所以既要认出正确选项，也要能区分相邻的州。',
    '50 个州的邮政缩写都是两个字母，且一定以州名首字母开头：AL、AK、AZ、CA……',
    '华盛顿哥伦比亚特区是联邦首都区，不属于 50 个州；本测验只考 50 个州。',
  ],
  tableTitle: '美国 50 州速查表：缩写、首府与大区',
  tableIntro: '按字母顺序列出全部 50 个州的邮政缩写、首府与所属人口普查大区，方便对照和打印。',
  tableCols: ['州', '缩写', '首府', '大区'],
  tableNote: '四大区采用美国人口普查局口径：东北部 9 州、中西部 12 州、南部 16 州、西部 13 州。华盛顿哥伦比亚特区是联邦特区，不计入 50 州。',
  faqTitle: '常见问题',
  faqs: [
    {
      q: '美国一共有多少个州？',
      a: '共有 50 个州。华盛顿哥伦比亚特区是联邦区，作为国家首都单独存在；此外美国还有波多黎各、关岛等有人居住的属地。本测验只考 50 个州。',
    },
    {
      q: '美国的首都是哪里？',
      a: '华盛顿哥伦比亚特区，位于马里兰州与弗吉尼亚州之间的波托马克河畔。它不属于任何一个州，在国会也没有州级投票代表。',
    },
    {
      q: '州首府一定是该州最大城市吗？',
      a: '不是。很多首府是出于地理位置居中而选的小城市：纽约州是奥尔巴尼而非纽约市，加州是萨克拉门托而非洛杉矶，佛州是塔拉哈西而非迈阿密，得州是奥斯汀而非休斯敦，华盛顿州是奥林匹亚而非西雅图。',
    },
    {
      q: '人口最多的州首府是哪座城市？',
      a: '亚利桑那州的菲尼克斯，市区人口约 160 万，是人口最多的州首府。有些首府所在都会区更大，但就首府城市本身而言菲尼克斯最大。',
    },
    {
      q: '页面里的四大区是怎么划分的？',
      a: '采用美国人口普查局的四大区：东北部 9 州、中西部 12 州、南部 16 州、西部 13 州。页面速查表列出每个州所属的大区，测验的干扰项也优先从同一大区里选。',
    },
    {
      q: '可以把州首府表打印出来练习吗？',
      a: '可以。用浏览器的打印功能直接打印本页表格，或者打开可打印地理练习册，里面有首都填空和答案页。',
    },
  ],
  relatedTitle: '继续练习',
  related: [
    {
      title: '地理测验题库',
      desc: '含 15 道美国州题目，另有国旗、首都、大洲、自然地理等共 120 道题，每题附答案与解析。',
      to: '/geography-quiz#us-states',
      cta: '打开题库',
    },
    {
      title: '美国国别事实页',
      desc: '首都、人口、面积、货币、50 州与 3148 个县的互动地图。',
      to: '/countries/usa',
      cta: '看美国事实页',
    },
    {
      title: '世界首都测验',
      desc: '同样的十题一轮，这次考世界各国首都。',
      to: '/quiz/capitals',
      cta: '去做首都测验',
    },
    {
      title: '世界国旗测验',
      desc: '看国旗选国家，每轮十题，答完立刻反馈。',
      to: '/quiz/flags',
      cta: '去做国旗测验',
    },
    {
      title: '可打印地理练习册',
      desc: '国旗配对、首都填空、大洲归类等练习，附答案页。',
      to: '/worksheets',
      cta: '打开练习册',
    },
    {
      title: '教师资源',
      desc: '把这套测验当作课堂热身活动的用法与五天课程计划。',
      to: '/teacher-resources',
      cta: '看课堂活动',
    },
  ],
  backHub: '儿童地理启蒙',
};

export const US_STATES_COPY: Partial<Record<Lang, UsStatesCopy>> = { zh: ZH, 'zh-hant': ZH, en: EN, ko: KO_US_STATES, ja: JA_US_STATES };
export const getUsStatesCopy = (lang: Lang): UsStatesCopy =>
  lang === 'zh-hant' ? hantDeep(ZH) : US_STATES_COPY[lang] ?? EN;
