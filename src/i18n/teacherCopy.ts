// 教师资源页（/teacher-resources）的双语文案：
// 六份 5–20 分钟课堂活动、五天课程计划、可打印资源包、使用建议与 FAQ。

import type { Lang } from './config';
import { hantDeep } from '@/lib/hant';
import { KO_TEACHER } from './ko/eduCopy';
import { JA_TEACHER } from './ja/eduCopy';

export interface TeacherMaterialLink {
  label: string;
  to: string;
}

export interface TeacherActivity {
  id: string;
  title: string;
  minutes: number;
  time: string;
  grades: string;
  objective: string;
  materials: TeacherMaterialLink[];
  steps: string[];
  support: string;
  assessment: string;
}

export interface TeacherCopy {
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
  quickTitle: string;
  quickSteps: string[];
  activitiesTitle: string;
  activitiesIntro: string;
  objectiveLabel: string;
  materialsLabel: string;
  stepsLabel: string;
  supportLabel: string;
  assessmentLabel: string;
  activities: TeacherActivity[];
  planTitle: string;
  planIntro: string;
  planCols: string[];
  planRows: { day: string; focus: string; activity: string; resource: string; to: string }[];
  packTitle: string;
  packIntro: string;
  packItems: { title: string; desc: string; to: string; cta: string }[];
  printingTitle: string;
  printingSteps: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  relatedTitle: string;
  related: { title: string; desc: string; to: string; cta: string }[];
  backHub: string;
}

const EN: TeacherCopy = {
  metaTitle: 'Geography Lesson Plans and Classroom Activities - Planet Catcher',
  metaDesc:
    'Free teacher resources for geography: six five-minute classroom activities, a five-day lesson plan, printable worksheets, a 120-question quiz bank and country fact sheets.',
  keywords: [
    'geography lesson plans',
    'geography classroom activities',
    'geography teacher resources',
    'geography worksheets',
    'five minute activities geography',
    'geography games for the classroom',
  ],
  kicker: 'For teachers',
  h1: 'Geography Classroom Activities and Lesson Plans',
  lead:
    'Six ready-to-run activities that take 5 to 20 minutes, a five-day lesson plan, printable worksheets with answer keys, a 120-question quiz bank and country fact sheets — all free and ready to use without signing up.',
  stats: ['6 quick activities', '5-day lesson plan', 'Printable worksheets', 'Free, no sign-up'],
  crumb: 'Teacher Resources',
  schemaName: 'Geography Classroom Activities and Lesson Plans',
  schemaDesc:
    'Free geography teaching resources: quick classroom activities, a five-day lesson plan, printable worksheets, quiz questions and country fact sheets.',
  quickTitle: 'How to run a five-minute geography warm-up',
  quickSteps: [
    'Pick one activity below and decide whether students work alone, in pairs or in teams.',
    'Open the linked resource on a projector, or print the matching worksheet for each pair.',
    'Set a visible timer and give the rules in one sentence: answer first, then explain.',
    'Close with one question that connects the warm-up to the lesson you are about to teach.',
  ],
  activitiesTitle: 'Six classroom activities',
  activitiesIntro:
    'Each activity lists the objective, the materials you need, the steps, how to support different learners and a quick way to check understanding. All of them work with a projector and paper; a computer room is optional.',
  objectiveLabel: 'Objective',
  materialsLabel: 'Materials',
  stepsLabel: 'Steps',
  supportLabel: 'Make it easier or harder',
  assessmentLabel: 'Quick check',
  activities: [
    {
      id: 'flag-warm-up',
      title: 'Flag Warm-Up',
      minutes: 5,
      time: '5 min',
      grades: 'Ages 6–10',
      objective: 'Recognise countries from their flags and recall their names with correct spelling.',
      materials: [
        { label: 'World Flags Quiz', to: '/quiz/flags' },
        { label: 'Flag matching worksheet', to: '/worksheets' },
        { label: 'Flag questions (15)', to: '/geography-quiz#flags' },
      ],
      steps: [
        'Show five flags from the Flags Quiz one at a time, or hand each pair a copy of the flag matching sheet.',
        'Give students 30 seconds per flag to write the country name; in teams, the first team to show a correct answer scores a point.',
        'Reveal the answers using the quiz’s instant feedback or the answer key, then say one fact about each country.',
        'Ask students to name a country their flag reminds them of and add it to a class list.',
      ],
      support:
        'Use Easy mode (4 choices) for younger classes and Challenge mode (6 choices) for older students. For EAL learners, provide a country word bank.',
      assessment: 'Exit ticket: write the names of three countries whose flags you can now recognise.',
    },
    {
      id: 'capital-relay',
      title: 'Capital City Relay',
      minutes: 10,
      time: '10 min',
      grades: 'Ages 8–13',
      objective: 'Recall world capitals and practise correct spelling.',
      materials: [
        { label: 'World Capitals Quiz', to: '/quiz/capitals' },
        { label: 'Capital fill-in worksheet', to: '/worksheets' },
        { label: 'Capital questions (15)', to: '/geography-quiz#capitals' },
      ],
      steps: [
        'Put the class into teams of three or four and line them up facing the board.',
        'Read a capital question from the question bank or show one question from the Capitals Quiz; each team sends one runner to write the answer.',
        'Check the answer together, award a point for a correct capital and a bonus point for a correct country name if the question was reversed.',
        'After ten rounds, the team with the most points wins; finish by reviewing the capitals students found hardest.',
      ],
      support:
        'Play Easy mode for 4 options or give a map with country names. To stretch stronger students, ask for the country from the capital instead of the capital from the country.',
      assessment: 'Collect the capital fill-in worksheet and mark five questions per student.',
    },
    {
      id: 'continent-sort',
      title: 'Continent Sorting Race',
      minutes: 10,
      time: '10 min',
      grades: 'Ages 7–11',
      objective: 'Place countries in the correct continent and use the seven-continent model confidently.',
      materials: [
        { label: 'Continents Quiz', to: '/quiz/continents' },
        { label: 'Continent sorting worksheet', to: '/worksheets' },
        { label: 'Guide: 7 Continents and 5 Oceans', to: '/learn/seven-continents-five-oceans' },
      ],
      steps: [
        'Hand each pair the continent sorting sheet with its list of countries.',
        'Students write each country in the correct continent column; the first three pairs to finish correctly win.',
        'Review the answers with the Continent Quiz and point to each country on a world map or projected map.',
        'Close by having the class say the continents in order of size together.',
      ],
      support:
        'Give a labelled world map to pairs who need support. For a challenge, add countries that span two continents, such as Russia or Egypt, and discuss why different maps disagree.',
      assessment: 'Ask each student to name one country on each of the seven continents.',
    },
    {
      id: 'map-reading',
      title: 'Map Reading in Ten Minutes',
      minutes: 10,
      time: '10 min',
      grades: 'Ages 8–12',
      objective: 'Identify the four key map elements — title, legend, scale and north indicator — and use contours to spot steep ground.',
      materials: [
        { label: 'Guide: How to Read a Map', to: '/learn/how-to-read-a-map' },
        { label: 'Choose any interactive map', to: '/maps' },
        { label: 'Daily Geography Challenge', to: '/games/geodaily' },
      ],
      steps: [
        'Project a regional map from the site and ask students, in pairs, to find the title, legend, compass arrow and scale.',
        'Point to the scale and ask: one centimetre on this map is how far on the ground?',
        'Show where contour lines are closest together and ask whether that place is steep or flat.',
        'Finish with one location question: “Use the grid to describe where this city is, first with compass directions and then with coordinates”.',
      ],
      support:
        'For support, ask students to find only title and compass. For a challenge, ask them to explain why Greenland looks so large on a Mercator map.',
      assessment: 'Students write the four map elements from memory and one sentence about what a legend tells you.',
    },
    {
      id: 'lat-long-hunt',
      title: 'Latitude and Longitude Hunt',
      minutes: 15,
      time: '15 min',
      grades: 'Ages 9–14',
      objective: 'Read coordinates in the correct order and locate a place on a map using latitude and longitude.',
      materials: [
        { label: 'Guide: Latitude and Longitude for Kids', to: '/learn/latitude-and-longitude-for-kids' },
        { label: 'Coordinates questions (15)', to: '/geography-quiz#maps' },
        { label: 'Daily Geography Challenge', to: '/games/geodaily' },
      ],
      steps: [
        'Give each pair three coordinates written without place names, such as 39.9°N, 116.4°E.',
        'Students find each point on a world map or atlas and write down the city or region it marks.',
        'Quickly check the order rule: latitude first, then longitude; latitude never exceeds 90°.',
        'Finish with the Daily Geography Challenge projected on the board; students place the pin together and discuss the distance score.',
      ],
      support:
        'Start with coordinates on the equator or on the prime meridian. For a challenge, give one coordinate and ask for the closest national capital.',
      assessment: 'Give one city name and ask students to write its approximate latitude and longitude.',
    },
    {
      id: 'country-research',
      title: 'Country Fact Research',
      minutes: 20,
      time: '20 min',
      grades: 'Ages 9–14',
      objective: 'Research a country from a structured fact sheet and compare countries using numbers.',
      materials: [
        { label: 'Country fact sheets (8 countries)', to: '/countries' },
        { label: 'Country comparison table', to: '/countries#compare' },
        { label: 'Data sources and how to read the figures', to: '/countries#data' },
      ],
      steps: [
        'Assign each pair one of the eight countries on the country facts page.',
        'Students open the fact sheet and record six items on paper: capital, population, area, currency, language and one thing they did not expect.',
        'Bring the class together and enter population and area on the board or into the comparison table; ask which country is largest and likely to have the lowest population density, then check.',
        'Each pair presents one fact and one question they would like answered about their country.',
      ],
      support:
        'Give students a pre-drawn six-box grid for the facts. For a challenge, ask them to calculate density themselves and explain why density is only an average.',
      assessment: 'Each pair’s fact-finding sheet plus the country self-test on the country page.',
    },
  ],
  planTitle: 'Five-day mini-unit plan',
  planIntro:
    'A one-week geography sequence built from the activities above. Each lesson needs 20–30 minutes, one screen and the worksheets; adapt the days to your own timetable.',
  planCols: ['Day', 'Focus', 'Class activity', 'Main resource'],
  planRows: [
    {
      day: 'Day 1',
      focus: 'Flags and countries',
      activity: 'Flag Warm-Up + Flags Quiz in Easy mode; record a class list of countries.',
      resource: 'World Flags Quiz',
      to: '/quiz/flags',
    },
    {
      day: 'Day 2',
      focus: 'Capitals and US states',
      activity: 'Capital City Relay, then the US states table and quiz for a regional focus.',
      resource: 'World Capitals Quiz',
      to: '/quiz/capitals',
    },
    {
      day: 'Day 3',
      focus: 'Continents, oceans and maps',
      activity: 'Continent Sorting Race, followed by Map Reading in Ten Minutes.',
      resource: '7 Continents and 5 Oceans guide',
      to: '/learn/seven-continents-five-oceans',
    },
    {
      day: 'Day 4',
      focus: 'Coordinates and research',
      activity: 'Latitude and Longitude Hunt, then Country Fact Research in pairs.',
      resource: 'Latitude and Longitude guide',
      to: '/learn/latitude-and-longitude-for-kids',
    },
    {
      day: 'Day 5',
      focus: 'Review and quiz tournament',
      activity: 'Mixed team quiz from the 120-question bank, then complete a printable worksheet set.',
      resource: 'Geography Question Bank',
      to: '/geography-quiz',
    },
  ],
  packTitle: 'The classroom resource pack',
  packIntro: 'Four free resources that cover a whole unit — project, print or assign them as homework.',
  packItems: [
    {
      title: 'Printable worksheets',
      desc: 'Flag matching, capital fill-ins, continent sorting and a continents-and-oceans cloze test, each with an answer key and a print-optimised layout.',
      to: '/worksheets',
      cta: 'Open worksheets',
    },
    {
      title: '120-question quiz bank',
      desc: 'Eight topics and three difficulty levels, with answers and explanations shown on demand and a “show all answers” mode for the whiteboard.',
      to: '/geography-quiz',
      cta: 'Open the question bank',
    },
    {
      title: 'Country fact sheets',
      desc: 'Eight countries with a fact table, an embedded interactive administrative map, a four-question self-test and a comparison table.',
      to: '/countries',
      cta: 'Open country facts',
    },
    {
      title: 'Kids geography hub',
      desc: 'The student-facing start page: three interactive quizzes, worksheets, three guides, five map games and selected interactive maps.',
      to: '/geography-for-kids',
      cta: 'Visit the hub',
    },
  ],
  printingTitle: 'Printing tips for the worksheets',
  printingSteps: [
    'Open the worksheets page and click the Print button (or use your browser’s print command).',
    'The navigation, buttons and answer panel are hidden automatically; four activity sheets follow, and the answer page is a separate print-only section.',
    'To save paper, choose two pages per sheet; for pair work, print one set per pair and keep the answer page on your desk.',
    'The sheets fit A4 or US Letter. Turn off browser headers and footers in the print dialog for a cleaner page.',
  ],
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'Are these teacher resources free to use?',
      a: 'Yes. Every activity, worksheet, quiz and fact sheet is free to use and print for classroom and home learning; there is no sign-up, licence fee or account needed.',
    },
    {
      q: 'What age group are the activities for?',
      a: 'Most activities suit students aged about 8 to 13. Each question is marked Easy, Medium or Hard, and each activity has a suggestion for making it easier or harder, so the same page can serve a primary class and a lower-secondary class.',
    },
    {
      q: 'Do I need computers in the classroom?',
      a: 'No. The question bank and printable worksheets work entirely on paper, and most activities can be run from one screen or a projector. The country maps and online quizzes only need a device if you want students to play them individually.',
    },
    {
      q: 'How long does a lesson need to be?',
      a: 'Each activity takes 5 to 20 minutes and can stand alone as a warm-up or be paired with another. The five-day plan assumes 20 to 30 minutes per lesson and can be stretched over four weeks by repeating the format with a different region.',
    },
    {
      q: 'Are answers provided for teachers?',
      a: 'Yes. The quiz bank shows an answer and a one-sentence explanation for every question, the online quizzes give instant feedback, the worksheets include a print-only answer key, and each country fact sheet ends with a four-question self-test.',
    },
    {
      q: 'Where do the facts and figures come from?',
      a: 'Population figures are 2024 World Bank estimates and areas follow standard national and UN total-area data. Changing figures are dated in the explanations. The maps use the site’s own interactive administrative maps, built on GADM boundary data.',
    },
  ],
  relatedTitle: 'Related resources',
  related: [
    {
      title: 'Geography Question Bank',
      desc: '120 questions with answers and explanations, filterable by topic and difficulty.',
      to: '/geography-quiz',
      cta: 'Open the question bank',
    },
    {
      title: 'Printable Worksheets',
      desc: 'Four print-ready activity sheets plus a separate answer page.',
      to: '/worksheets',
      cta: 'Open worksheets',
    },
    {
      title: 'Country Fact Sheets',
      desc: 'Eight countries compared, each with a map and a self-test.',
      to: '/countries',
      cta: 'Open country facts',
    },
  ],
  backHub: 'Geography for Kids',
};

const ZH: TeacherCopy = {
  metaTitle: '地理教师资源：课堂活动、练习册与教案 - 星球小捕手',
  metaDesc:
    '免费地理教学资源：六个 5–20 分钟课堂活动、一份五天课程计划、可打印练习册（附答案）、120 道题库与八国事实页，无需注册即可用于课堂与家庭学习。',
  keywords: ['地理教案', '地理课堂活动', '地理教师资源', '地理练习册', '地理课前热身', '地理课堂游戏'],
  kicker: '教师资源',
  h1: '地理课堂活动与教案',
  lead:
    '六个拿来就能用的课堂活动（5–20 分钟）、一份五天课程计划、带答案的可打印练习册、120 道题库和国别事实页——全部免费，无需注册，课堂和家庭学习都能用。',
  stats: ['6 个快速活动', '5 天课程计划', '可打印练习册', '免费、无需注册'],
  crumb: '教师资源',
  schemaName: '地理课堂活动与教案',
  schemaDesc: '免费地理教学资源：快速课堂活动、五天课程计划、可打印练习册、题库与国别事实页。',
  quickTitle: '怎样组织五分钟地理热身',
  quickSteps: [
    '从下面选一个活动，决定是个人、两人一组还是分组进行。',
    '在投影上打开链接里的资源，或者把对应练习册打印给每组一份。',
    '设定一个看得见的计时器，用一句话说清规则：先作答，再解释。',
    '最后用一个问题和即将开始的课衔接起来。',
  ],
  activitiesTitle: '六个课堂活动',
  activitiesIntro:
    '每个活动都给出目标、所需材料、步骤、分层支持和快速检测办法。全部只需投影加纸笔即可完成，电脑教室是可选项。',
  objectiveLabel: '目标',
  materialsLabel: '所需材料',
  stepsLabel: '步骤',
  supportLabel: '降低 / 提高难度',
  assessmentLabel: '快速检测',
  activities: [
    {
      id: 'flag-warm-up',
      title: '国旗热身',
      minutes: 5,
      time: '5 分钟',
      grades: '6–10 岁',
      objective: '从国旗辨认国家，并能正确拼写国名。',
      materials: [
        { label: '世界国旗测验', to: '/quiz/flags' },
        { label: '国旗配对练习册', to: '/worksheets' },
        { label: '国旗题库（15 题）', to: '/geography-quiz#flags' },
      ],
      steps: [
        '依次投影国旗测验里的五面国旗，或者给每组发一张国旗配对练习纸。',
        '每面旗给 30 秒写国名；分组比赛时，最先举出正确答案的小组得分。',
        '用测验的即时反馈或练习册答案页公布答案，并补一句关于这个国家的小知识。',
        '请学生说出这面旗让自己想到哪个国家，把结果补充到班级国家清单里。',
      ],
      support: '低年级用简单模式（4 个选项），高年级用挑战模式（6 个选项）。英语学习者可以先给一个国家名称词库。',
      assessment: '出门条：写下三面你现在能认出的国旗对应的国家名。',
    },
    {
      id: 'capital-relay',
      title: '首都接力赛',
      minutes: 10,
      time: '10 分钟',
      grades: '8–13 岁',
      objective: '回忆并正确拼写世界各国首都。',
      materials: [
        { label: '世界首都测验', to: '/quiz/capitals' },
        { label: '首都填空练习册', to: '/worksheets' },
        { label: '首都题库（15 题）', to: '/geography-quiz#capitals' },
      ],
      steps: [
        '把全班分成三人或四人小组，面向黑板排成一列。',
        '老师从题库念一道首都题，或在投影上展示首都测验的一道题；每组派一个人跑到黑板写下答案。',
        '一起核对答案：答对首都得 1 分；如果题目是反过来问国家，再写对国家名加 1 分。',
        '进行十轮后宣布得分最高的小组，最后带学生复习最易错的首都。',
      ],
      support: '用简单模式的 4 个选项，或者给一张带国名的世界地图。学有余力的学生可改为「给首都说国家」。',
      assessment: '收一回首都填空练习册，每名学生批改五题。',
    },
    {
      id: 'continent-sort',
      title: '大洲分类赛',
      minutes: 10,
      time: '10 分钟',
      grades: '7–11 岁',
      objective: '把国家放进正确的大洲，熟悉七大洲的划分。',
      materials: [
        { label: '大洲测验', to: '/quiz/continents' },
        { label: '大洲归类练习册', to: '/worksheets' },
        { label: '阅读：七大洲与五大洋', to: '/learn/seven-continents-five-oceans' },
      ],
      steps: [
        '给每组发大洲归类练习纸，上面列着一串国家。',
        '学生把每个国家填进对应的大洲栏，最先全部正确的三组获胜。',
        '用大洲测验一起核对答案，并在地图或投影地图上指出每个国家的位置。',
        '最后全班按面积从大到小齐声说出七大洲。',
      ],
      support: '需要帮助的小组可看带标注的世界地图。提高难度可加入横跨欧亚或亚非的俄罗斯、埃及，讨论为什么不同地图画法不同。',
      assessment: '请每名学生在七个大洲中各说出一个国家。',
    },
    {
      id: 'map-reading',
      title: '十分钟读图课',
      minutes: 10,
      time: '10 分钟',
      grades: '8–12 岁',
      objective: '找出地图的四个要素——标题、图例、比例尺、指向标——并用等高线判断坡度陡缓。',
      materials: [
        { label: '阅读：怎样看地图', to: '/learn/how-to-read-a-map' },
        { label: '任选一张互动地图', to: '/maps' },
        { label: '每日地理挑战', to: '/games/geodaily' },
      ],
      steps: [
        '投影一张站内区域地图，让同桌两人找出标题、图例、指向箭头和比例尺。',
        '指着比例尺提问：图上 1 厘米，实地是多少？',
        '指出等高线最密的地方，问学生那里坡陡还是坡缓。',
        '用一个定位问题收尾：「用经纬网描述这座城市的位置，先用方向，再用坐标。」',
      ],
      support: '需要支持的学生只找标题和指向标；学有余力的学生解释为什么格陵兰在墨卡托地图上看起来那么大。',
      assessment: '学生默写地图四要素，并写一句话说明图例的作用。',
    },
    {
      id: 'lat-long-hunt',
      title: '经纬度寻宝',
      minutes: 15,
      time: '15 分钟',
      grades: '9–14 岁',
      objective: '按正确顺序读经纬度坐标，并在图上用经纬度定位地点。',
      materials: [
        { label: '阅读：经纬度入门', to: '/learn/latitude-and-longitude-for-kids' },
        { label: '经纬度题库（15 题）', to: '/geography-quiz#maps' },
        { label: '每日地理挑战', to: '/games/geodaily' },
      ],
      steps: [
        '给每组三个不写地名的坐标，例如 39.9°N, 116.4°E。',
        '学生在地图或地图册上找到每个点，写下对应的城市或地区。',
        '快速核对顺序规则：先纬度后经度；纬度永远不会超过 90°。',
        '用投影打开每日地理挑战，全班一起放针，讨论距离得分。',
      ],
      support: '先给赤道或本初子午线附近的坐标。提高难度时只给一个坐标，让学生找最近的各国首都。',
      assessment: '给出一座城市名，请学生写出它的大致经纬度。',
    },
    {
      id: 'country-research',
      title: '国别资料研究',
      minutes: 20,
      time: '20 分钟',
      grades: '9–14 岁',
      objective: '从结构化事实页研究一个国家，并用数字进行国家间比较。',
      materials: [
        { label: '国别事实页（8 个国家）', to: '/countries' },
        { label: '八国对比表', to: '/countries#compare' },
        { label: '数据口径说明', to: '/countries#data' },
      ],
      steps: [
        '给每组分配国别事实页里的一个国家。',
        '学生打开事实页，在纸上记录六项：首都、人口、面积、货币、语言，以及一条让他们意外的知识。',
        '全班汇总人口和面积，填到黑板或对比表里，先猜哪个国家面积最大、哪个密度最低，再核对。',
        '每组用一句话介绍一条事实，并提出一个关于这个国家、自己还想知道的问题。',
      ],
      support: '给学生一张画好六个格子的记录纸。提高难度可请学生自己计算人口密度，并解释为什么密度只是一个平均值。',
      assessment: '每组的资料记录表，加上国别页底部的四道自测题。',
    },
  ],
  planTitle: '五天迷你单元计划',
  planIntro: '用上面的活动排成一周地理课。每课时约 20–30 分钟，需要一块屏幕和练习纸，可按实际课表调整顺序。',
  planCols: ['日期', '主题', '课堂活动', '主要资源'],
  planRows: [
    {
      day: '第 1 天',
      focus: '国旗与国家',
      activity: '国旗热身 + 简单模式国旗测验，建立班级国家清单。',
      resource: '世界国旗测验',
      to: '/quiz/flags',
    },
    {
      day: '第 2 天',
      focus: '首都与美国 50 州',
      activity: '首都接力赛，再用美国 50 州速查表和测验做一个区域专题。',
      resource: '世界首都测验',
      to: '/quiz/capitals',
    },
    {
      day: '第 3 天',
      focus: '大洲、大洋与地图',
      activity: '大洲分类赛，然后做十分钟读图课。',
      resource: '七大洲与五大洋',
      to: '/learn/seven-continents-five-oceans',
    },
    {
      day: '第 4 天',
      focus: '经纬度与国别研究',
      activity: '经纬度寻宝，然后分组做国别资料研究。',
      resource: '经纬度入门',
      to: '/learn/latitude-and-longitude-for-kids',
    },
    {
      day: '第 5 天',
      focus: '复习与抢答赛',
      activity: '用 120 道题库做混合分组抢答，然后完成一套可打印练习册。',
      resource: '地理测验题库',
      to: '/geography-quiz',
    },
  ],
  packTitle: '课堂资源包',
  packIntro: '四份免费资源可以撑起整个单元——可以投影、打印，也可以当作业布置。',
  packItems: [
    {
      title: '可打印练习册',
      desc: '国旗配对、首都填空、大洲归类和「大洲与大洋」选词填空，每份都带答案页和打印专用排版。',
      to: '/worksheets',
      cta: '打开练习册',
    },
    {
      title: '120 道测验题库',
      desc: '八个主题、三个难度，答案与解析按需展开，还有适合白板使用的「展开全部答案」模式。',
      to: '/geography-quiz',
      cta: '打开题库',
    },
    {
      title: '国别事实页',
      desc: '八个国家的事实表、嵌入式互动行政区地图、四道自测题和一张对比表。',
      to: '/countries',
      cta: '打开事实页',
    },
    {
      title: '儿童地理启蒙枢纽',
      desc: '面向学生的入口：三套互动测验、练习册、三篇入门文章、五个地图小游戏和精选互动地图。',
      to: '/geography-for-kids',
      cta: '进入枢纽页',
    },
  ],
  printingTitle: '练习册打印小贴士',
  printingSteps: [
    '打开练习册页面，点「打印」按钮（或使用浏览器的打印命令）。',
    '导航、按钮和屏幕答案面板会自动隐藏；随后是四张活动练习，答案页单独放在打印专用区块里。',
    '想省纸可选每张纸打印两页；分组使用时每组一份，答案页留在讲台上。',
    '排版适配 A4 或美式 Letter。打印对话框里关掉页眉页脚，版面会更干净。',
  ],
  faqTitle: '常见问题',
  faqs: [
    {
      q: '这些教师资源是免费的吗？',
      a: '是。所有活动、练习册、测验和事实页都可以免费使用和打印，用于课堂与家庭学习，不需要注册账号，也没有授权费。',
    },
    {
      q: '这些活动适合什么年龄段？',
      a: '大多数活动适合 8–13 岁左右的学生。每道题都标注简单、中等或较难，每个活动也给出降低和提高难度的办法，同一页面可以同时用于小学高年级和初中低年级。',
    },
    {
      q: '课堂里必须有电脑吗？',
      a: '不需要。题库和可打印练习册完全可以纸笔完成，多数活动只用一块屏幕或投影就能带全班做。只有让学生人手一台设备玩在线测验或看国别地图时才需要设备。',
    },
    {
      q: '一节课需要多长时间？',
      a: '每个活动 5–20 分钟，可以作为课前热身穿插，也可以两两组合；五天课程计划按每课时 20–30 分钟设计，也可以把同一套流程换成别的地区，拉长到四周使用。',
    },
    {
      q: '给老师提供答案吗？',
      a: '有。题库每道题都附答案和一句解析；在线测验答完立即反馈；练习册带打印专用答案页；每个国别事实页末尾还有四道自测题。',
    },
    {
      q: '页面里的数据来自哪里？',
      a: '人口采用世界银行 2024 年估计，面积采用各国官方与联合国常用总面积数据；会变化的数字都在解析里注明年份。地图使用本站基于 GADM 边界数据的互动行政区划地图。',
    },
  ],
  relatedTitle: '相关资源',
  related: [
    {
      title: '地理测验题库',
      desc: '120 道题附答案解析，可按主题与难度筛选。',
      to: '/geography-quiz',
      cta: '打开题库',
    },
    {
      title: '可打印练习册',
      desc: '四张可直接打印的活动练习，另附独立答案页。',
      to: '/worksheets',
      cta: '打开练习册',
    },
    {
      title: '国别事实页',
      desc: '八个国家横向对比，每国附地图与自测题。',
      to: '/countries',
      cta: '打开事实页',
    },
  ],
  backHub: '儿童地理启蒙',
};

export const TEACHER_COPY: Partial<Record<Lang, TeacherCopy>> = { zh: ZH, 'zh-hant': ZH, en: EN, ko: KO_TEACHER, ja: JA_TEACHER };
export const getTeacherCopy = (lang: Lang): TeacherCopy =>
  lang === 'zh-hant' ? hantDeep(ZH) : TEACHER_COPY[lang] ?? EN;
