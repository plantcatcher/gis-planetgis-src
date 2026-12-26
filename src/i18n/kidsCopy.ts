// 儿童地理三页（/geography-for-kids、/quiz/*、/worksheets）的双语文案。
// 不走 dict.zh / dict.en：这几页文案量大且只服务新页面，集中放这里比把 800+ 行的词典再撑大更好维护；
// 类型上用 Record<Lang, KidsCopy>，漏翻任何一条都会在 tsc 阶段报错。

import type { Lang } from './config';
import { hantDeep } from '@/lib/hant';
import type { QuizMode } from '@/lib/kidsQuiz';
import { KO_KIDS } from './ko/eduCopy';
import { JA_KIDS } from './ja/eduCopy';

export interface QuizModeCopy {
  /** 路由末段：/quiz/<mode> */
  slug: QuizMode;
  /** 卡片 / 切换胶囊上的短名 */
  label: string;
  h1: string;
  metaTitle: string;
  metaDesc: string;
  lead: string;
  /** 卡片描述（枢纽页用） */
  cardDesc: string;
  learnPoints: string[];
  tableTitle: string;
  tableIntro: string;
  tableCols: string[];
  faqs: { q: string; a: string }[];
}

export interface KidsCopy {
  hub: {
    metaTitle: string;
    metaDesc: string;
    kicker: string;
    h1: string;
    lead: string;
    ctaQuiz: string;
    ctaWorksheets: string;
    stats: string[];
    quizTitle: string;
    quizDesc: string;
    quizMeta: string;
    worksheetsTitle: string;
    worksheetsDesc: string;
    worksheetsCta: string;
    worksheetsList: string[];
    learnTitle: string;
    learnDesc: string;
    learnAll: string;
    learnRead: string;
    gamesTitle: string;
    gamesDesc: string;
    gamesAll: string;
    gamesPlay: string;
    mapsTitle: string;
    mapsDesc: string;
    mapsAll: string;
    mapsOpen: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
    moreTitle: string;
    moreDesc: string;
    moreLinks: { label: string; desc: string; to: string; cta: string }[];
    schemaName: string;
    schemaDesc: string;
  };
  quiz: {
    breadcrumbHub: string;
    kicker: string;
    progress: (n: number, total: number) => string;
    score: (n: number) => string;
    difficultyLabel: string;
    easy: string;
    easyHint: string;
    challenge: string;
    challengeHint: string;
    next: string;
    seeResult: string;
    correct: string;
    incorrect: string;
    flagAlt: (name: string) => string;
    resultTitle: (score: number, total: number) => string;
    resultMsg: (score: number, total: number) => string;
    playAgain: string;
    switchLabel: string;
    howToTitle: string;
    howToSteps: string[];
    learnTitle: string;
    faqTitle: string;
    relatedTitle: string;
    hubCta: string;
    worksheetsCta: string;
    modes: Record<QuizMode, QuizModeCopy>;
  };
  worksheets: {
    metaTitle: string;
    metaDesc: string;
    kicker: string;
    h1: string;
    lead: string;
    printButton: string;
    printHint: string;
    showAnswers: string;
    hideAnswers: string;
    answerTitle: string;
    nameDate: string;
    sheets: {
      flags: { tag: string; title: string; instructions: string; bankTitle: string };
      capitals: { tag: string; title: string; instructions: string };
      continents: { tag: string; title: string; instructions: string; colCountry: string; colContinent: string };
      oceans: { tag: string; title: string; instructions: string; bankTitle: string };
    };
    oceansItems: { text: string; answer: string }[];
    oceansBank: string[];
    faqTitle: string;
    faqs: { q: string; a: string }[];
    backToHub: string;
    relatedTitle: string;
    tryQuiz: string;
  };
}

const EN: KidsCopy = {
  hub: {
    metaTitle: 'Geography for Kids: Games, Quizzes & Worksheets - Planet Catcher',
    metaDesc:
      'Free geography practice for kids: flag, capital and continent quizzes, printable worksheets, map games, and simple guides to reading maps.',
    kicker: 'GEOGRAPHY FOR KIDS',
    h1: 'Geography for Kids: Learn the World by Playing',
    lead:
      'Short quizzes, printable worksheets and map games that teach children where places are — flags, capitals, continents and oceans — without a textbook. Everything is free, works on a phone or a classroom whiteboard, and needs no sign-up.',
    ctaQuiz: 'Play the flags quiz',
    ctaWorksheets: 'Print a worksheet',
    stats: ['10 questions a round', 'Answer keys included', 'Free · no sign-up'],
    quizTitle: 'Start with a quiz',
    quizDesc:
      'Three ten-question quizzes for beginners and young learners. Choose Easy (four choices) or Challenge (six choices, often neighbours from the same continent). Every answer comes with a one-line fact.',
    quizMeta: '10 questions · Easy or Challenge · instant answers',
    worksheetsTitle: 'Printable worksheets for home and classroom',
    worksheetsDesc:
      'Four print-ready sheets: a flag matching game, a capital fill-in, a continent sorting table and an oceans cloze test. Each sheet fits one A4 or Letter page and the answer key prints at the end.',
    worksheetsCta: 'Open the worksheets',
    worksheetsList: [
      'World flags matching — 12 flags and an alphabetical word bank',
      'World capitals — 12 countries, write the capital city',
      'Which continent? — sort 12 countries into six continents',
      'Continents and oceans — cloze sentences with a word bank',
    ],
    learnTitle: 'Learn the basics first',
    learnDesc:
      'Three plain-language guides written for curious kids and the grown-ups helping them: how to read a map, latitude and longitude, and the seven continents and five oceans.',
    learnAll: 'More in the geography library',
    learnRead: 'Read the guide',
    gamesTitle: 'Play on the map',
    gamesDesc:
      'Free browser games that train map reading: guess the country from its outline, guess the city from satellite imagery, or drop a pin where you think a place is.',
    gamesAll: 'All geography games',
    gamesPlay: 'Open game',
    mapsTitle: 'Explore the world on an interactive map',
    mapsDesc:
      'Clickable maps for curious kids: watch earthquakes arrive in real time, follow ocean currents, or explore the states and provinces of the United States, the United Kingdom and more.',
    mapsAll: 'All interactive maps',
    mapsOpen: 'Open map',
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        q: 'What age is this geography hub for?',
        a: 'The quizzes and worksheets are designed for ages 6 to 12. Easy mode gives four choices and uses well-known countries, so younger children can play with an adult nearby. Challenge mode adds six choices, mostly from the same continent, for children who already know the map.',
      },
      {
        q: 'Are the quizzes and worksheets really free?',
        a: 'Yes. Every quiz, game and worksheet is free to use and free to print. There is no sign-up, no app to install, and quiz scores stay in your browser.',
      },
      {
        q: 'Can teachers print the worksheets for a class?',
        a: 'Yes. The worksheets are laid out for A4 or Letter paper, each sheet starts on a new page, and the answer key is on the final page. Print as many copies as your class needs.',
      },
      {
        q: 'How do I read a map with my child?',
        a: 'Start with the four things almost every map has: a title, a key or legend, a scale and a compass rose. Our guide "How to Read a Map" walks through each one with simple examples and a five-minute activity you can do with any road map or atlas.',
      },
      {
        q: 'Do the quizzes work on phones and tablets?',
        a: 'Yes. Tap an answer to choose it, then tap Next question. The layout adapts to phones, tablets and classroom screens, and the worksheets print cleanly from a computer.',
      },
    ],
    moreTitle: 'More for students and teachers',
    moreDesc:
      'Once the quizzes feel easy, move on to the question bank, the US states quiz, country fact sheets and ready-made classroom activities.',
    moreLinks: [
      {
        label: 'Geography Quiz Question Bank',
        desc: '120 questions with answers and explanations, from flags and capitals to maps and Earth trivia.',
        to: '/geography-quiz',
        cta: 'Open the question bank',
      },
      {
        label: 'US States Quiz',
        desc: 'Ten questions per round on the 50 state capitals, with a full abbreviation and capital table.',
        to: '/quiz/us-states',
        cta: 'Play US states quiz',
      },
      {
        label: 'Country Fact Sheets',
        desc: 'Compare eight countries by capital, population, area and currency, with maps and self-tests.',
        to: '/countries',
        cta: 'Open country facts',
      },
      {
        label: 'Teacher Resources',
        desc: 'Six five-minute classroom activities and a five-day lesson plan built on these quizzes.',
        to: '/teacher-resources',
        cta: 'See classroom activities',
      },
    ],
    schemaName: 'Geography for Kids',
    schemaDesc:
      'A free collection of geography quizzes, printable worksheets and map games for children, parents and teachers.',
  },
  quiz: {
    breadcrumbHub: 'Geography for Kids',
    kicker: 'KIDS GEOGRAPHY QUIZ',
    progress: (n, total) => `Question ${n} of ${total}`,
    score: (n) => `Score: ${n}`,
    difficultyLabel: 'Difficulty',
    easy: 'Easy',
    easyHint: '4 choices',
    challenge: 'Challenge',
    challengeHint: '6 choices',
    next: 'Next question',
    seeResult: 'See my score',
    correct: 'Correct!',
    incorrect: 'Not quite.',
    flagAlt: (name) => `Flag of ${name}`,
    resultTitle: (score, total) => `You scored ${score} out of ${total}`,
    resultMsg: (score, total) => {
      const pct = total ? score / total : 0;
      if (pct >= 0.9) return 'Geography champion! Try Challenge mode or another quiz to keep the streak going.';
      if (pct >= 0.7) return 'Great work — you already know most of these. A second round will lock them in.';
      if (pct >= 0.5) return 'A solid start. Read the reference table below, then play again with new questions.';
      return 'Keep exploring! Read the reference table below, try Easy mode, and come back for another round.';
    },
    playAgain: 'Play again with new questions',
    switchLabel: 'Switch quiz',
    howToTitle: 'How to play',
    howToSteps: [
      'Pick Easy or Challenge. Easy gives four answer choices; Challenge gives six.',
      'Read the question, then tap or click the answer you think is right.',
      'You get instant feedback: the correct answer is highlighted, wrong choices turn red, and a one-line fact explains the answer.',
      'Finish ten questions to see your score. Press "Play again" for a fresh set of ten countries.',
    ],
    learnTitle: 'What you will learn',
    faqTitle: 'Frequently asked questions',
    relatedTitle: 'Keep exploring',
    hubCta: 'Back to Geography for Kids',
    worksheetsCta: 'Printable worksheets',
    modes: {
      flags: {
        slug: 'flags',
        label: 'Flags Quiz',
        h1: 'World Flags Quiz for Kids',
        metaTitle: 'World Flags Quiz for Kids – Guess the Flag - Planet Catcher',
        metaDesc:
          "Test how well you know the world's flags: ten flags a round, four or six choices, instant answers and a country fact each time. Free, no sign-up.",
        lead:
          'Read the flag, choose the country. Every answer comes with a one-line fact — capital and continent — so you learn something even when you guess.',
        cardDesc:
          'Look at a flag and pick the country it belongs to. Easy mode offers four well-known names; Challenge adds six choices, often neighbours from the same continent.',
        learnPoints: [
          'The difference between similar stripes: Romania and Chad, Ireland and Côte d\'Ivoire, Indonesia and Monaco.',
          'Why so many flags use the same red, white and blue, and what the colours came from.',
          'The flags of 87 countries across Asia, Europe, Africa, the Americas and Oceania.',
          'Each country\'s capital city and continent, reinforced with every answer.',
        ],
        tableTitle: 'Flags of the world: quick reference',
        tableIntro:
          'All 87 countries used in the quiz, with flag, country, capital and continent. Scroll through before a round, or use it to check an answer afterwards.',
        tableCols: ['Flag', 'Country', 'Capital', 'Continent'],
        faqs: [
          {
            q: 'How many flags are in the quiz?',
            a: 'Each round draws ten questions from a pool of 87 countries across six continents, so no two rounds are the same.',
          },
          {
            q: 'What is the difference between Easy and Challenge mode?',
            a: 'Easy mode gives four answer choices. Challenge mode gives six, mostly other countries from the same continent, so you cannot work out the answer just by eliminating a whole region.',
          },
          {
            q: 'Is the flags quiz suitable for young children?',
            a: 'Yes. Easy mode uses four choices and well-known countries, there is no timer and no penalty for a wrong answer — it simply shows the right country, its capital and its continent.',
          },
          {
            q: 'Which flags are easiest to mix up?',
            a: 'Romania and Chad share the same blue-yellow-red vertical stripes. Indonesia and Monaco are both red over white. Ireland is green-white-orange while Côte d\'Ivoire is orange-white-green. This quiz uses 87 well-known countries, including Romania, Monaco and Ireland, so those pairs can appear together in Challenge mode.',
          },
        ],
      },
      capitals: {
        slug: 'capitals',
        label: 'Capitals Quiz',
        h1: 'World Capitals Quiz for Kids',
        metaTitle: 'World Capitals Quiz for Kids – Guess the Capital - Planet Catcher',
        metaDesc:
          'How many world capitals do you know? Ten questions a round, four or six choices, instant answers with a fact — a free geography quiz for kids and students.',
        lead:
          'Read the country, choose its capital city. From London and Tokyo to Canberra and Ottawa — no timer, no hints, just one fact to remember after every answer.',
        cardDesc:
          'Read a country name and choose its capital city. A quick way to remember that Australia\'s capital is Canberra, not Sydney.',
        learnPoints: [
          'The capitals of 87 countries across six continents.',
          'Why the capital is often not the biggest city — Canberra, Ottawa and Washington, D.C.',
          'Which countries have surprising capitals, such as Bern in Switzerland or Astana in Kazakhstan.',
          'The continent each capital belongs to, so capitals double as map practice.',
        ],
        tableTitle: 'Countries and capitals: quick reference',
        tableIntro:
          'All 87 countries used in the quiz, with capital and continent. A handy list to read before a round or to check an answer afterwards.',
        tableCols: ['Country', 'Capital', 'Continent'],
        faqs: [
          {
            q: 'Which capitals should a child learn first?',
            a: 'Start with the capitals of large, often-mentioned countries: London (United Kingdom), Paris (France), Washington, D.C. (United States), Beijing (China), Tokyo (Japan), Berlin (Germany) and Canberra (Australia). Once those feel easy, move on to the rest of the 87 countries.',
          },
          {
            q: 'Why is Canberra the capital of Australia and not Sydney?',
            a: 'When the Australian colonies federated in 1901, neither Sydney nor Melbourne would accept the other as the national capital, so a new city — Canberra — was built between them. It is a favourite trick question: the biggest city is often not the capital.',
          },
          {
            q: 'Is Washington, D.C. a state?',
            a: 'No. Washington, D.C. stands for District of Columbia: it is a federal district, not one of the 50 states, and it is the capital of the United States.',
          },
          {
            q: 'What does "capital city" mean?',
            a: 'A capital is the city where a country\'s government sits — its parliament, president or monarch. Some countries are named after their capital or the other way round, which is why the two are so often learned together.',
          },
        ],
      },
      continents: {
        slug: 'continents',
        label: 'Continents Quiz',
        h1: 'Continents Quiz for Kids: Which Continent Is It In?',
        metaTitle: 'Continents Quiz for Kids – Which Continent? - Planet Catcher',
        metaDesc:
          'Learn the continents one country at a time: ten questions a round, four choices, instant answers with a fact. Free geography practice for kids and students.',
        lead:
          'Six continents, ten countries, four choices each. A quick way to fix the world map in your head — and a fact to remember after every answer.',
        cardDesc:
          'Which continent is Kenya in? Decide for ten countries across Asia, Africa, Europe, the Americas and Oceania.',
        learnPoints: [
          'The six continents that have countries: Asia, Africa, Europe, North America, South America and Oceania.',
          'Which countries sit in each continent, from China and India to Brazil and Fiji.',
          'Why Russia, Turkey and Egypt are left out: their land lies in two continents.',
          'That Australia is both a country and the name of a continent (usually called Oceania in school atlases).',
        ],
        tableTitle: 'The continents at a glance',
        tableIntro:
          'Antarctica has no countries, so the quiz uses the other six continents. Here is how many countries from each continent are in the quiz, with a few examples.',
        tableCols: ['Continent', 'Countries in quiz', 'Examples'],
        faqs: [
          {
            q: 'How many continents are there?',
            a: 'Most schools teach seven: Asia, Africa, North America, South America, Antarctica, Europe and Oceania (Australia). The quiz uses the six that have countries, because Antarctica has no permanent population or countries.',
          },
          {
            q: 'Is Australia a continent or a country?',
            a: 'Both. Australia is a country, and the landmass it sits on is also called Australia. Most English-language school atlases call the whole region Oceania, which includes Australia, New Zealand, Papua New Guinea and the Pacific island countries.',
          },
          {
            q: 'Why are Russia, Turkey and Egypt not in the quiz?',
            a: 'Their land lies in two continents — Russia and Turkey span Europe and Asia, and Egypt\'s Sinai Peninsula is in Asia — so they are left out to keep every answer clear-cut.',
          },
          {
            q: 'How many countries are in the world?',
            a: 'The United Nations recognises 193 member states; lists that also count the Holy See and Palestine put the number at 195. This quiz draws on 87 of the best-known countries.',
          },
        ],
      },
    },
  },
  worksheets: {
    metaTitle: 'Free Printable Geography Worksheets for Kids - Planet Catcher',
    metaDesc:
      'Four free printable geography worksheets for kids: world flags matching, capitals fill-in, continent sorting and an oceans cloze test. Answer keys included.',
    kicker: 'PRINTABLE WORKSHEETS',
    h1: 'Free Printable Geography Worksheets for Kids',
    lead:
      'Four classroom-ready sheets — flags, capitals, continents and oceans. Print them on A4 or Letter paper, hand them out, and check the answer key printed at the end. Each sheet has a name and date line and needs no preparation.',
    printButton: 'Print this page',
    printHint: 'Use "Print this page" or your browser\'s Print command. Each sheet starts on a new page; answer keys are printed last.',
    showAnswers: 'Show answer key',
    hideAnswers: 'Hide answer key',
    answerTitle: 'Answer key',
    nameDate: 'Name: ____________________     Date: ______________',
    sheets: {
      flags: {
        tag: 'Sheet 1 · Matching',
        title: 'World Flags Matching',
        instructions:
          'Write the letter of each country next to its flag. The word bank lists every country once, in alphabetical order.',
        bankTitle: 'Word bank',
      },
      capitals: {
        tag: 'Sheet 2 · Fill in the blank',
        title: 'World Capitals',
        instructions: 'Write the capital city of each country on the line.',
      },
      continents: {
        tag: 'Sheet 3 · Sorting',
        title: 'Which Continent?',
        instructions:
          'Write the continent each country belongs to: Asia, Africa, Europe, North America, South America or Oceania.',
        colCountry: 'Country',
        colContinent: 'Continent',
      },
      oceans: {
        tag: 'Sheet 4 · Cloze',
        title: 'Continents and Oceans',
        instructions: 'Use each word from the box once to complete the sentences.',
        bankTitle: 'Word bank',
      },
    },
    oceansItems: [
      { text: 'The ____________ is the largest and deepest ocean on Earth.', answer: 'Pacific Ocean' },
      { text: 'The ____________ lies between the Americas on one side and Europe and Africa on the other.', answer: 'Atlantic Ocean' },
      { text: 'The ____________ surrounds Antarctica and is the newest ocean to be named on world maps.', answer: 'Southern Ocean' },
      { text: 'The ____________ is the smallest and shallowest ocean, around the North Pole.', answer: 'Arctic Ocean' },
      { text: '____________ is the largest continent, covering about 30% of the planet\'s land.', answer: 'Asia' },
      { text: 'The ____________ is the second-largest ocean and is named after a country.', answer: 'Indian Ocean' },
    ],
    oceansBank: ['Arctic Ocean', 'Asia', 'Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Southern Ocean'],
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        q: 'Are these worksheets free to print for my classroom?',
        a: 'Yes. Print as many copies as you need for your class, homework or homeschool group. There is no sign-up and no watermark on the sheets.',
      },
      {
        q: 'What paper size do the worksheets use?',
        a: 'The layout fits both A4 and US Letter paper in portrait orientation. Print at 100% scale and leave the browser header and footer off for the cleanest result.',
      },
      {
        q: 'Where are the answers?',
        a: 'The answer key prints on the final page after all four sheets. On screen you can press "Show answer key" to check answers without printing.',
      },
      {
        q: 'What age are the worksheets for?',
        a: 'Sheets 1 to 3 (flags, capitals, continents) suit ages 7 to 11; the continents and oceans cloze on sheet 4 works well for ages 9 to 12. All four pair with the online quizzes on this site.',
      },
    ],
    backToHub: 'Back to Geography for Kids',
    relatedTitle: 'Pair these worksheets with the online quizzes',
    tryQuiz: 'Open the quiz',
  },
};

const ZH: KidsCopy = {
  hub: {
    metaTitle: '儿童地理启蒙：小游戏、在线测验与可打印练习册 - 星球小捕手',
    metaDesc:
      '给孩子的免费地理练习：国旗、首都、大洲测验，可打印练习册，地图小游戏，以及讲清「怎样看地图」的入门文章。无需注册。',
    kicker: 'GEOGRAPHY FOR KIDS',
    h1: '儿童地理启蒙：玩着认识世界',
    lead:
      '短测验、可打印练习册和地图小游戏，帮孩子记清国旗、首都、大洲和大洋，不用死背课本。全部免费，手机和课堂大屏都能用，无需注册。',
    ctaQuiz: '先玩国旗测验',
    ctaWorksheets: '打印练习册',
    stats: ['每轮 10 题', '附参考答案', '免费 · 无需注册'],
    quizTitle: '从一个小测验开始',
    quizDesc:
      '三个十题小测验，适合低龄儿童和初学者。可选「入门」（4 个选项）或「挑战」（6 个选项，多为同洲邻国）。每题答完都有一句小知识。',
    quizMeta: '10 道题 · 入门 / 挑战 · 即时判分',
    worksheetsTitle: '可打印练习册：家庭和课堂都能用',
    worksheetsDesc:
      '四张可直接打印的练习：国旗配对、首都填空、大洲归类、大洲与大洋填空。每张约占一页 A4，答案印在最后一页。',
    worksheetsCta: '打开练习册',
    worksheetsList: [
      '世界国旗配对：12 面国旗 + 按字母排序的词库',
      '世界首都填空：12 个国家，写出首都',
      '大洲归类：把 12 个国家分到六个大洲',
      '大洲与大洋：选词填空',
    ],
    learnTitle: '先读三篇入门文章',
    learnDesc:
      '三篇写给好奇的孩子和陪读家长的地理入门：怎样看地图、经纬度是怎么回事、七大洲与五大洋。',
    learnAll: '更多内容在地理知识库',
    learnRead: '阅读全文',
    gamesTitle: '在地图上玩起来',
    gamesDesc:
      '免费网页小游戏，练的是读图能力：看国家轮廓猜国家、看卫星图猜城市、每天一道丢针定位题。',
    gamesAll: '全部地理小游戏',
    gamesPlay: '打开游戏',
    mapsTitle: '在互动地图上探索世界',
    mapsDesc:
      '能点能看的互动地图：实时看全球地震，看洋流走向，也可以点开美国、英国等国家的州省分布图。',
    mapsAll: '全部互动地图',
    mapsOpen: '打开地图',
    faqTitle: '常见问题',
    faqs: [
      {
        q: '这些内容适合几岁的孩子？',
        a: '测验和练习册主要面向 6–12 岁。入门模式只有 4 个选项，用的都是常见国家，低龄孩子可以在家长陪同下玩；挑战模式增至 6 个选项，多为同洲邻国，适合已经熟悉世界地图的孩子。',
      },
      {
        q: '测验和练习册真的免费吗？',
        a: '是的。所有测验、游戏和练习册都可以免费使用、免费打印，不需要注册，也不需要安装应用，测验成绩只保存在本机浏览器里。',
      },
      {
        q: '老师可以把练习册打印给全班吗？',
        a: '可以。版面按 A4 或 Letter 纸设计，每张练习单独起页，参考答案印在最后一页，按班级人数打印即可。',
      },
      {
        q: '在家里怎么教孩子看地图？',
        a: '先认地图上最常见的四样东西：标题、图例、比例尺、指向标。知识库里的《怎样看地图》一文用简单例子逐个讲清，还附了一个用任意纸质地图就能做的五分钟小练习。',
      },
      {
        q: '手机和平板能玩这些测验吗？',
        a: '可以。点一下选项作答，再点「下一题」即可。页面会自动适配手机、平板和教室大屏；练习册建议用电脑打印。',
      },
    ],
    moreTitle: '学生和老师的进阶资源',
    moreDesc: '测验玩熟之后，可以接着看题库、美国 50 州测验、国别事实页和现成的课堂活动。',
    moreLinks: [
      {
        label: '地理测验题库',
        desc: '120 道题附答案解析，从国旗、首都到地图与趣味冷知识。',
        to: '/geography-quiz',
        cta: '打开题库',
      },
      {
        label: '美国 50 州测验',
        desc: '每轮十道题练州首府，附 50 州缩写与首府速查表。',
        to: '/quiz/us-states',
        cta: '去做美国州测验',
      },
      {
        label: '国别事实页',
        desc: '八个国家按首都、人口、面积、货币横向对比，附地图与自测题。',
        to: '/countries',
        cta: '打开国别事实',
      },
      {
        label: '教师资源',
        desc: '六个五分钟课堂活动和一份五天课程计划，直接用这些测验。',
        to: '/teacher-resources',
        cta: '查看课堂活动',
      },
    ],
    schemaName: '儿童地理启蒙',
    schemaDesc: '面向儿童、家长和老师的免费地理测验、可打印练习册与地图小游戏合集。',
  },
  quiz: {
    breadcrumbHub: '儿童地理启蒙',
    kicker: 'KIDS GEOGRAPHY QUIZ',
    progress: (n, total) => `第 ${n} / ${total} 题`,
    score: (n) => `答对 ${n} 题`,
    difficultyLabel: '难度',
    easy: '入门',
    easyHint: '4 个选项',
    challenge: '挑战',
    challengeHint: '6 个选项',
    next: '下一题',
    seeResult: '查看成绩',
    correct: '答对了！',
    incorrect: '答错了',
    flagAlt: (name) => `${name}国旗`,
    resultTitle: (score, total) => `你答对了 ${score} / ${total} 题`,
    resultMsg: (score, total) => {
      const pct = total ? score / total : 0;
      if (pct >= 0.9) return '地理小达人！去挑战模式或换个测验继续吧。';
      if (pct >= 0.7) return '很不错，大部分都记住了。再玩一轮就能记牢。';
      if (pct >= 0.5) return '开了个好头。先看看下面的速查表，再换一批新题试试。';
      return '继续探索！先看看下面的速查表，从入门模式再来一轮。';
    },
    playAgain: '换一批新题再来',
    switchLabel: '切换测验',
    howToTitle: '怎么玩',
    howToSteps: [
      '选择「入门」或「挑战」：入门给 4 个选项，挑战给 6 个选项。',
      '读题后点选你认为正确的答案。',
      '立刻出结果：正确答案高亮，选错的选项标红，并用一句话说明知识点。',
      '答完 10 题查看成绩，点「换一批新题再来」会重新抽 10 个国家。',
    ],
    learnTitle: '你会学到什么',
    faqTitle: '常见问题',
    relatedTitle: '继续探索',
    hubCta: '返回儿童地理启蒙',
    worksheetsCta: '可打印练习册',
    modes: {
      flags: {
        slug: 'flags',
        label: '国旗测验',
        h1: '世界国旗测验：看国旗猜国家',
        metaTitle: '世界国旗测验：看国旗猜国家（免费在线） - 星球小捕手',
        metaDesc:
          '看国旗猜国家：每轮 10 面国旗，4 或 6 个选项，答完立刻给答案和一句国家小知识。免费在线，无需注册，适合儿童和地理入门。',
        lead:
          '看国旗，选国家。每答一题都会告诉你这个国家的首都和大洲——就算靠猜，也能顺手记住一条知识。',
        cardDesc: '看一面国旗，选出它所属的国家。入门模式给 4 个常见国名，挑战模式给 6 个，多为同洲邻国。',
        learnPoints: [
          '分辨容易混淆的国旗：罗马尼亚与乍得、爱尔兰与科特迪瓦、印度尼西亚与摩纳哥。',
          '为什么那么多国旗都用红白蓝三色，这些颜色从哪来。',
          '亚洲、欧洲、非洲、美洲和大洋洲 87 个国家的国旗。',
          '每个国家的首都和大洲，答一题记一遍。',
        ],
        tableTitle: '世界国旗速查表',
        tableIntro: '测验用到的全部 87 个国家：国旗、国家、首都和大洲。玩之前可以扫一眼，答完也可以回来核对。',
        tableCols: ['国旗', '国家', '首都', '大洲'],
        faqs: [
          {
            q: '测验里一共有多少面国旗？',
            a: '题库覆盖六大洲 87 个国家，每轮从中抽 10 题，所以每次的题目组合都不一样。',
          },
          {
            q: '入门模式和挑战模式有什么区别？',
            a: '入门模式给 4 个选项；挑战模式给 6 个选项，干扰项大多来自同一个大洲的国家，不能靠「先排除整个地区」来蒙答案。',
          },
          {
            q: '这个国旗测验适合低龄孩子吗？',
            a: '适合。入门模式只有 4 个选项且都是常见国家，没有倒计时，答错也不扣分，只展示正确的国家、首都和大洲。',
          },
          {
            q: '哪些国旗最容易认错？',
            a: '罗马尼亚和乍得都是蓝黄红竖条；印度尼西亚和摩纳哥都是上红下白；爱尔兰是绿白橙，科特迪瓦是橙白绿。本站题库包含罗马尼亚、摩纳哥和爱尔兰，挑战模式里它们可能同时出现。',
          },
        ],
      },
      capitals: {
        slug: 'capitals',
        label: '首都测验',
        h1: '世界首都测验：看国家猜首都',
        metaTitle: '世界首都测验：看国家猜首都（免费在线） - 星球小捕手',
        metaDesc:
          '看国家名选首都：每轮 10 题，4 或 6 个选项，答完立刻给答案和一句小知识。免费在线，适合儿童和地理入门。',
        lead:
          '看国家，选首都。从伦敦、东京到堪培拉、渥太华——没有倒计时也没有提示，答完一题记住一条知识。',
        cardDesc: '看国家名选出首都。记住澳大利亚的首都是堪培拉，而不是悉尼。',
        learnPoints: [
          '六大洲 87 个国家的首都。',
          '为什么首都往往不是最大城市——堪培拉、渥太华和华盛顿。',
          '那些让人意外的首都：瑞士的伯尔尼、哈萨克斯坦的阿斯塔纳。',
          '每个首都所在的大洲，顺便把地图也练了。',
        ],
        tableTitle: '国家与首都速查表',
        tableIntro: '测验用到的全部 87 个国家：国家、首都和大洲。玩之前可以扫一眼，答完也可以回来核对。',
        tableCols: ['国家', '首都', '大洲'],
        faqs: [
          {
            q: '孩子应该先记哪些首都？',
            a: '先记常见大国的首都：英国伦敦、法国巴黎、美国华盛顿、中国北京、日本东京、德国柏林、澳大利亚堪培拉。这些熟了之后，再逐步记题库里其余的 87 个国家。',
          },
          {
            q: '澳大利亚的首都为什么是堪培拉，而不是悉尼？',
            a: '1901 年澳大利亚各殖民地合并时，悉尼和墨尔本都不肯让对方当首都，于是在两城之间新建了堪培拉。这是最经典的「常识陷阱」：最大城市往往不是首都。',
          },
          {
            q: '华盛顿是美国的州吗？',
            a: '不是。华盛顿的全称是「华盛顿哥伦比亚特区」，它是联邦直辖区，不属于 50 个州，是美国的首都。',
          },
          {
            q: '「首都」到底是什么意思？',
            a: '首都是一个国家中央政府（议会、总统府或王室）所在的城市。很多国家的国名和首都名字还有渊源，所以两者常常一起记。',
          },
        ],
      },
      continents: {
        slug: 'continents',
        label: '大洲测验',
        h1: '大洲测验：这个国家在哪个大洲？',
        metaTitle: '大洲测验：这个国家在哪个大洲？（免费在线） - 星球小捕手',
        metaDesc:
          '通过国家认大洲：每轮 10 题，4 个选项，答完立刻给答案和一句小知识。免费在线，适合儿童和地理入门。',
        lead:
          '六个有大洲国家、十道题、每题四个选项——很快就能把世界地图装进脑子里，答完还有一句小知识。',
        cardDesc: '肯尼亚在哪个大洲？十个国家分布在亚洲、非洲、欧洲、美洲和大洋洲。',
        learnPoints: [
          '六个有大洲国家的大洲：亚洲、非洲、欧洲、北美洲、南美洲、大洋洲。',
          '每个大洲有哪些国家：从中国、印度到巴西、斐济。',
          '为什么土耳其、哈萨克斯坦和埃及不参与出题：它们横跨两个大洲。',
          '澳大利亚既是一个国家，也是那块大陆的名字；英文课本通常把整片区域称为大洋洲。',
        ],
        tableTitle: '大洲一览',
        tableIntro: '南极洲没有国家，所以测验只用到其余六个大洲。下表列出每个大洲在题库里的国家数和几个例子。',
        tableCols: ['大洲', '题库中的国家数', '例子'],
        faqs: [
          {
            q: '世界上有几大洲？',
            a: '多数学校教的是七大洲：亚洲、非洲、北美洲、南美洲、南极洲、欧洲和大洋洲（澳大利亚）。本测验只用到有国家的六个大洲，因为南极洲没有常住人口和国家。',
          },
          {
            q: '澳大利亚是大洲还是国家？',
            a: '既是国家也是大洲名。澳大利亚是一个国家，它所在的那块大陆也叫澳大利亚；英文地理课本通常用「大洋洲」（Oceania）统称整片区域，包括澳大利亚、新西兰、巴布亚新几内亚和太平洋岛国。',
          },
          {
            q: '为什么题库里没有土耳其、哈萨克斯坦和埃及？',
            a: '它们的领土横跨两个大洲——土耳其和哈萨克斯坦连接欧亚，埃及的西奈半岛在亚洲——为了让每道题的答案没有争议，出「大洲题」时把它们排除。',
          },
          {
            q: '世界上有多少个国家？',
            a: '联合国承认 193 个会员国，如果把梵蒂冈和巴勒斯坦也算上，常见说法是 195 个。本题库选取了其中最知名的 87 个。',
          },
        ],
      },
    },
  },
  worksheets: {
    metaTitle: '免费可打印地理练习册：国旗、首都、大洲与大洋 - 星球小捕手',
    metaDesc:
      '四张免费可打印的儿童地理练习：世界国旗配对、首都填空、大洲归类、大洲与大洋选词填空，附参考答案，适合家庭和课堂。',
    kicker: 'PRINTABLE WORKSHEETS',
    h1: '免费可打印地理练习册（适合儿童与课堂）',
    lead:
      '四张拿来就能用的练习：国旗、首都、大洲和大洋。按 A4 或 Letter 纸打印，发给学生或孩子，答案附在最后一页。每张都有姓名和日期栏，不需要额外准备。',
    printButton: '打印本页',
    printHint: '点击「打印本页」或用浏览器自带的打印。每张练习单独起页，参考答案最后打印。',
    showAnswers: '显示答案',
    hideAnswers: '隐藏答案',
    answerTitle: '参考答案',
    nameDate: '姓名：____________    日期：____________',
    sheets: {
      flags: {
        tag: '练习 1 · 配对',
        title: '世界国旗配对',
        instructions: '把每个国家的字母写在对应国旗旁边。下方词库按国家英文名字母顺序排列，每个词只出现一次。',
        bankTitle: '词库',
      },
      capitals: {
        tag: '练习 2 · 填空',
        title: '世界首都',
        instructions: '在横线上写出这个国家的首都。',
      },
      continents: {
        tag: '练习 3 · 归类',
        title: '这个国家在哪个大洲？',
        instructions: '写出下列国家所在的大洲：亚洲、非洲、欧洲、北美洲、南美洲或大洋洲。',
        colCountry: '国家',
        colContinent: '大洲',
      },
      oceans: {
        tag: '练习 4 · 选词填空',
        title: '大洲与大洋',
        instructions: '从词库中选出合适的词，每个词只用一次。',
        bankTitle: '词库',
      },
    },
    oceansItems: [
      { text: '____________ 是地球上最大、最深的大洋。', answer: '太平洋（Pacific Ocean）' },
      { text: '____________ 位于美洲与欧洲、非洲之间。', answer: '大西洋（Atlantic Ocean）' },
      { text: '____________ 环绕南极洲，是世界地图上最新被正式命名的大洋。', answer: '南大洋（Southern Ocean）' },
      { text: '____________ 是面积最小、深度最浅的大洋，位于北极周围。', answer: '北冰洋（Arctic Ocean）' },
      { text: '____________ 是面积最大的大洲，约占地球陆地的 30%。', answer: '亚洲（Asia）' },
      { text: '____________ 是第二大洲，也是唯一以国家命名的大洋。', answer: '印度洋（Indian Ocean）' },
    ],
    oceansBank: ['太平洋 Pacific Ocean', '大西洋 Atlantic Ocean', '印度洋 Indian Ocean', '北冰洋 Arctic Ocean', '南大洋 Southern Ocean', '亚洲 Asia'],
    faqTitle: '常见问题',
    faqs: [
      {
        q: '这些练习册可以免费打印给全班用吗？',
        a: '可以。按班级、作业或家庭需要打印任意份数，不需要注册，练习纸上也没有水印。',
      },
      {
        q: '练习册用什么纸张尺寸？',
        a: '版面同时适配 A4 和美式 Letter 纸纵向打印。按 100% 比例打印，并在浏览器打印设置里关掉页眉页脚，效果最干净。',
      },
      {
        q: '答案在哪里？',
        a: '参考答案印在四张练习的最后一页。在屏幕上也可以点「显示答案」直接核对，不必打印。',
      },
      {
        q: '这些练习适合多大年龄？',
        a: '练习 1–3（国旗、首都、大洲）适合 7–11 岁；练习 4 的大洲与大洋选词填空适合 9–12 岁。四张都可以配合本站的在线测验一起用。',
      },
    ],
    backToHub: '返回儿童地理启蒙',
    relatedTitle: '配合在线测验一起练',
    tryQuiz: '打开测验',
  },
};

export const KIDS_COPY: Partial<Record<Lang, KidsCopy>> = { zh: ZH, 'zh-hant': ZH, en: EN, ko: KO_KIDS, ja: JA_KIDS };

export const getKidsCopy = (lang: Lang): KidsCopy =>
  lang === 'zh-hant' ? hantDeep(ZH) : KIDS_COPY[lang] || EN;
