// /geography-quiz 题库页的双语文案。
// 题目数据见 src/data/geographyQuizBank.ts；这里只放页面 UI、FAQ 与静态说明。

import type { Lang } from './config';
import { hantDeep } from '@/lib/hant';
import { KO_QUIZ_BANK } from './ko/eduCopy';
import { JA_QUIZ_BANK } from './ja/eduCopy';
import type { BankCategory, BankLevel } from '@/data/geographyQuizBank';

export interface QuizBankCopy {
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
  introTitle: string;
  introParas: string[];
  filterTitle: string;
  filterLevelLabel: string;
  filterCatLabel: string;
  all: string;
  levelLabels: Record<BankLevel, string>;
  catLabels: Record<BankCategory, string>;
  catBlurbs: Record<BankCategory, string>;
  quizLinkLabel: string;
  resourceLinkLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  showAllAnswers: string;
  hideAllAnswers: string;
  countLabel: (shown: number, total: number) => string;
  revealLabel: string;
  answerLabel: string;
  explanationLabel: string;
  emptyTitle: string;
  emptyDesc: string;
  howTitle: string;
  howSteps: string[];
  relatedTitle: string;
  related: { title: string; desc: string; to: string; cta: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
}

const EN: QuizBankCopy = {
  metaTitle: 'Geography Quiz: 120 Questions & Answers by Level - Planet Catcher',
  metaDesc:
    'Test yourself with 120 geography quiz questions and answers, sorted into eight topics and three difficulty levels. Every question includes a short explanation.',
  keywords: [
    'geography quiz questions and answers',
    'geography quiz',
    'geography trivia',
    'geography questions for kids',
    'world geography quiz',
    'us states quiz questions',
  ],
  kicker: 'Question bank',
  h1: 'Geography Quiz Questions and Answers',
  lead:
    '120 questions across eight topics, from world flags and capitals to US states, rivers, maps and fun Earth facts — each one with a short answer and an explanation, and every question marked Easy, Medium or Hard.',
  stats: ['120 questions', '8 topics', '3 difficulty levels', 'Answers with explanations'],
  crumb: 'Geography Quiz',
  schemaName: 'Geography Quiz Questions and Answers',
  schemaDesc:
    'A free question bank of 120 geography quiz questions with answers and explanations, grouped by topic and difficulty.',
  introTitle: 'How to use this geography question bank',
  introParas: [
    'The questions are written as open recall rather than multiple choice, so you have to produce the answer yourself instead of recognising it in a list. Try a topic, say your answer out loud, then open the answer to check it and read the one-sentence explanation.',
    'The bank works for three kinds of practice: a quick five-question warm-up in class, a self-test before an exam, and a set of reference questions for a quiz night or a geography bee. Filter by topic and difficulty, or search for a country, city or river.',
  ],
  filterTitle: 'Browse the questions',
  filterLevelLabel: 'Difficulty',
  filterCatLabel: 'Topic',
  all: 'All',
  levelLabels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
  catLabels: {
    flags: 'World Flags',
    capitals: 'World Capitals',
    continents: 'Continents and Oceans',
    'us-states': 'US States',
    physical: 'Physical Geography',
    world: 'Countries and People',
    maps: 'Maps and Coordinates',
    trivia: 'Earth and Fun Facts',
  },
  catBlurbs: {
    flags: 'Recognise countries from the colours, symbols and shapes on their national flags.',
    capitals: 'Name the capital cities that people often confuse with larger, more famous cities.',
    continents: 'The seven continents, five oceans, the key lines and the records worth remembering.',
    'us-states': 'State capitals, sizes and odd facts about the 50 states of the United States.',
    physical: 'Rivers, mountains, deserts, lakes, trenches and other landforms of the planet.',
    world: 'Countries ranked by area, population, borders, languages and heritage.',
    maps: 'Scale, contour lines, latitude and longitude, time zones and map projections.',
    trivia: 'Fun Earth facts that surprise most people, from lakes to islands to volcanoes.',
  },
  quizLinkLabel: 'Take the interactive quiz',
  resourceLinkLabel: 'Explore the guide',
  searchLabel: 'Search questions',
  searchPlaceholder: 'Search for a country, capital, river…',
  showAllAnswers: 'Show all answers',
  hideAllAnswers: 'Hide all answers',
  countLabel: (shown, total) => `Showing ${shown} of ${total} questions`,
  revealLabel: 'Reveal answer',
  answerLabel: 'Answer',
  explanationLabel: 'Why',
  emptyTitle: 'No questions match those filters',
  emptyDesc: 'Try a different topic or difficulty, or clear the search box.',
  howTitle: 'Turn it into a game',
  howSteps: [
    'Pick one topic and set a timer: 60 seconds per question works well for a warm-up.',
    'Hide the answers first and let players write or say their response before revealing it.',
    'Award one point for a correct answer and a bonus point if the player can explain why.',
    'For a team round, project the page and show all answers only after every team has committed.',
  ],
  relatedTitle: 'Practice next',
  related: [
    {
      title: 'World Flags Quiz',
      desc: 'Ten flags per round, with four or six choices. Instant feedback and a fact after every answer.',
      to: '/quiz/flags',
      cta: 'Play flags quiz',
    },
    {
      title: 'World Capitals Quiz',
      desc: 'Can you name the capital from the country name? Easy mode gives four options, Challenge gives six.',
      to: '/quiz/capitals',
      cta: 'Play capitals quiz',
    },
    {
      title: 'Continents Quiz',
      desc: 'Ten countries, four continents to choose from — a quick way to fix the map of the world.',
      to: '/quiz/continents',
      cta: 'Play continents quiz',
    },
    {
      title: 'US States Quiz',
      desc: 'A dedicated interactive quiz on all 50 states and their capitals, with a full reference table.',
      to: '/quiz/us-states',
      cta: 'Play US states quiz',
    },
    {
      title: 'Printable Geography Worksheets',
      desc: 'Flag matching, capital fill-ins and continent sorting sheets with answer keys, ready to print.',
      to: '/worksheets',
      cta: 'Open worksheets',
    },
    {
      title: 'Teacher Resources',
      desc: 'Five-minute classroom activities and a five-day lesson plan built on the quizzes and worksheets.',
      to: '/teacher-resources',
      cta: 'Plan a lesson',
    },
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'How many questions are in this geography quiz bank?',
      a: 'There are 120 questions divided evenly into eight topics: world flags, world capitals, continents and oceans, US states, physical geography, countries and people, maps and coordinates, and Earth trivia. Each topic has 15 questions, and each question is labelled Easy, Medium or Hard.',
    },
    {
      q: 'Do the questions come with answers and explanations?',
      a: 'Yes. Every question has a short answer plus a one-sentence explanation that gives the reasoning or a memorable fact. Answers are hidden behind "Reveal answer" so you can try the question first; the "Show all answers" button opens every answer at once for teachers.',
    },
    {
      q: 'Is this geography quiz suitable for children?',
      a: 'Yes. Start with the Easy questions, which use well-known countries and single familiar facts, or try the interactive quizzes on flags, capitals, continents and US states, where every round is ten multiple-choice questions. Most children aged about 8 and up can work through the Easy set with a little help.',
    },
    {
      q: 'Can teachers use these questions in class?',
      a: 'Yes — the page is free to use and print for classroom and home learning. You can filter to one topic, show all answers after a round, or combine the questions with the printable worksheets and the classroom activities on the teacher resources page.',
    },
    {
      q: 'Where do the facts in the quiz bank come from?',
      a: 'Answers follow standard atlases, national statistical offices, the United Nations and World Bank data. Anything that changes over time — such as population or the number of World Heritage sites — is dated in the explanation so the question does not quietly go out of date.',
    },
    {
      q: 'Is there a separate US states quiz?',
      a: 'Yes. The US States Quiz has ten mixed questions on state capitals and capitals-to-states, plus a table of all 50 states with abbreviations, capitals and regions. This bank also includes 15 US states questions you can use as a warm-up.',
    },
  ],
};

const ZH: QuizBankCopy = {
  metaTitle: '地理测验题库：120 道题附答案解析 - 星球小捕手',
  metaDesc:
    '120 道地理测验题，分国旗、首都、大洲与大洋、美国 50 州、自然地理、国家人文、地图经纬度和趣味冷知识八类，标注简单 / 中等 / 较难，每题附答案与简短解释。',
  keywords: ['地理测验题库', '地理题目及答案', '地理知识问答', '地理趣味题', '儿童地理题', '世界地理问答'],
  kicker: '题库',
  h1: '地理测验题：120 道题与答案解析',
  lead:
    '120 道题分成八个主题：世界国旗、世界首都、大洲与大洋、美国 50 州、自然地理、国家与人文、地图与经纬度、地球趣味冷知识。每题都给出简短答案和一句解析，并标注简单、中等或较难。',
  stats: ['120 道题', '8 个主题', '3 个难度', '答案附解析'],
  crumb: '地理测验题库',
  schemaName: '地理测验题库',
  schemaDesc: '120 道免费地理测验题，按主题与难度分类，附答案和解析。',
  introTitle: '怎么用这份地理题库',
  introParas: [
    '这些题是回忆型问答题，而不是选择题：答案不在选项里，需要自己说出来或写出来。先挑一个主题，把答案说出口，再展开答案核对，并读一句解析。',
    '它适合三种场景：课前五分钟热身、考试前自测、地理竞赛或知识抢答的出题参考。可以按主题和难度筛选，也可以直接搜索国家、城市或河流。',
  ],
  filterTitle: '浏览题目',
  filterLevelLabel: '难度',
  filterCatLabel: '主题',
  all: '全部',
  levelLabels: { easy: '简单', medium: '中等', hard: '较难' },
  catLabels: {
    flags: '世界国旗',
    capitals: '世界首都',
    continents: '大洲与大洋',
    'us-states': '美国 50 州',
    physical: '自然地理',
    world: '国家与人文',
    maps: '地图与经纬度',
    trivia: '地球与趣味冷知识',
  },
  catBlurbs: {
    flags: '从颜色、图案和轮廓辨认国家的国旗。',
    capitals: '说出各国的首都，特别是那些常被误认为大城市的首都。',
    continents: '七大洲、五大洋、重要经纬线和值得记住的地理纪录。',
    'us-states': '美国 50 个州的首府、面积与有意思的州情。',
    physical: '河流、山脉、沙漠、湖泊、海沟等地表形态。',
    world: '按面积、人口、边界、语言和遗产数量看世界上的国家。',
    maps: '比例尺、等高线、经纬度、时区与地图投影。',
    trivia: '让人意外又有趣的地球冷知识，从湖泊岛屿到火山。',
  },
  quizLinkLabel: '去做互动测验',
  resourceLinkLabel: '延伸阅读',
  searchLabel: '搜索题目',
  searchPlaceholder: '搜索国家、首都、河流…',
  showAllAnswers: '展开全部答案',
  hideAllAnswers: '收起全部答案',
  countLabel: (shown, total) => `显示 ${shown} / ${total} 道题`,
  revealLabel: '查看答案',
  answerLabel: '答案',
  explanationLabel: '解析',
  emptyTitle: '没有符合条件的题目',
  emptyDesc: '换一个主题或难度，或者清空搜索框再试试。',
  howTitle: '把它变成游戏',
  howSteps: [
    '只选一个主题并计时：每题 60 秒，适合课前热身。',
    '先不展开答案，让参与者写下或说出自己的答案，再公布。',
    '答对得 1 分，能说出「为什么」再加 1 分。',
    '分组比赛时，把页面投屏，等所有组都给出答案后再点「展开全部答案」。',
  ],
  relatedTitle: '接着练一练',
  related: [
    {
      title: '世界国旗测验',
      desc: '每轮十面国旗，四选一或六选一，答完立刻反馈并附一个知识点。',
      to: '/quiz/flags',
      cta: '去做国旗测验',
    },
    {
      title: '世界首都测验',
      desc: '给国家名说首都，简单模式四个选项，挑战模式六个选项。',
      to: '/quiz/capitals',
      cta: '去做首都测验',
    },
    {
      title: '大洲测验',
      desc: '十个国家、四个大洲选项，快速把世界地图记牢。',
      to: '/quiz/continents',
      cta: '去做大洲测验',
    },
    {
      title: '美国 50 州测验',
      desc: '专门针对美国 50 州首府的互动测验，附完整缩写与首府速查表。',
      to: '/quiz/us-states',
      cta: '去做美国州测验',
    },
    {
      title: '可打印地理练习册',
      desc: '国旗配对、首都填空、大洲归类和大洲大洋选词填空，附答案，可直接打印。',
      to: '/worksheets',
      cta: '打开练习册',
    },
    {
      title: '教师资源',
      desc: '五个五分钟课堂活动和一份五天课程计划，直接用这些测验与练习册。',
      to: '/teacher-resources',
      cta: '查看课堂活动',
    },
  ],
  faqTitle: '常见问题',
  faqs: [
    {
      q: '这份地理题库一共有多少道题？',
      a: '共 120 道，平均分成八个主题：世界国旗、世界首都、大洲与大洋、美国 50 州、自然地理、国家与人文、地图与经纬度、地球趣味冷知识。每个主题 15 道题，每题标注简单、中等或较难。',
    },
    {
      q: '每道题都有答案和解释吗？',
      a: '有。每道题都给出简短答案和一句解析，说明理由或提供便于记忆的事实。答案默认藏在「查看答案」按钮后面，方便先自己作答；老师可以点「展开全部答案」一次全部打开。',
    },
    {
      q: '这份地理题适合孩子做吗？',
      a: '适合。从「简单」难度开始，题目只涉及常见国家和单一事实；也可以先做国旗、首都、大洲、美国州四套互动选择题，每轮只有十道四选一或六选一的题。大约 8 岁以上的孩子稍加帮助就能完成简单题组。',
    },
    {
      q: '老师可以在课堂上使用这些题吗？',
      a: '可以，页面免费使用，也欢迎打印用于课堂与家庭学习。可以筛选到单个主题、在一轮结束后展开全部答案，也可以配合可打印练习册和教师资源页里的课堂活动一起用。',
    },
    {
      q: '题库里的数据来自哪里？',
      a: '答案以标准地图册、各国统计部门、联合国和世界银行数据为准。会随时间变化的数字（如人口、世界遗产数量）都会在解析里注明口径或年份，避免题目悄悄过期。',
    },
    {
      q: '有单独的美国州测验吗？',
      a: '有。美国 50 州测验每轮十道混合题，考州首府和「首府对应哪个州」，并附 50 州的缩写、首府与所属大区速查表。本题库也包含 15 道美国州题目，可以用作课前热身。',
    },
  ],
};

export const QUIZ_BANK_COPY: Partial<Record<Lang, QuizBankCopy>> = { zh: ZH, 'zh-hant': ZH, en: EN, ko: KO_QUIZ_BANK, ja: JA_QUIZ_BANK };
export const getQuizBankCopy = (lang: Lang): QuizBankCopy =>
  lang === 'zh-hant' ? hantDeep(ZH) : QUIZ_BANK_COPY[lang] ?? EN;
