// 地理测验题库（/geography-quiz 使用）：120 道题、8 个分类、3 个难度，均附答案与解释。
//
// 题目是**开放题**（答案 + 解析），与 /quiz/* 的互动选择题互补：
// 互动选择题练速度与选项记忆，题库供课堂提问、打印与搜索摘要引用。
// 每道题同时提供英文与中文，页面按语言取对应字段；题目保持事实单一、答案无争议，
// 有争议或随年份变化的数据（人口、冠军等）在解析里注明口径与年份。

import type { Lang } from '@/i18n/config';
import type { BankQuestionPatchMap } from './geographyQuizBank.i18n';
import { BANK_QUESTIONS_JA } from './geographyQuizBank.ja';
import { BANK_QUESTIONS_KO } from './geographyQuizBank.ko';

export type BankCategory =
  | 'flags'
  | 'capitals'
  | 'continents'
  | 'us-states'
  | 'physical'
  | 'world'
  | 'maps'
  | 'trivia';

export type BankLevel = 'easy' | 'medium' | 'hard';

export interface Bilingual {
  en: string;
  zh: string;
}

export interface BankQuestion {
  id: string;
  cat: BankCategory;
  level: BankLevel;
  q: Bilingual;
  a: Bilingual;
  why: Bilingual;
}

export interface BankCategoryMeta {
  id: BankCategory;
  en: string;
  zh: string;
  /** 对应的互动选择题页（有则显示「去做题」入口） */
  quizPath?: string;
  /** 分类的延伸资源（没有互动测验的分类用） */
  resourcePath?: string;
}

export const BANK_CATEGORIES: BankCategoryMeta[] = [
  { id: 'flags', en: 'World Flags', zh: '世界国旗', quizPath: '/quiz/flags' },
  { id: 'capitals', en: 'World Capitals', zh: '世界首都', quizPath: '/quiz/capitals' },
  { id: 'continents', en: 'Continents and Oceans', zh: '大洲与大洋', quizPath: '/quiz/continents' },
  { id: 'us-states', en: 'US States', zh: '美国 50 州', quizPath: '/quiz/us-states' },
  { id: 'physical', en: 'Physical Geography', zh: '自然地理', resourcePath: '/learn/seven-continents-five-oceans' },
  { id: 'world', en: 'Countries and People', zh: '国家与人文', resourcePath: '/countries' },
  { id: 'maps', en: 'Maps and Coordinates', zh: '地图与经纬度', resourcePath: '/learn/how-to-read-a-map' },
  { id: 'trivia', en: 'Earth and Fun Facts', zh: '地球与趣味冷知识' },
];

export const BANK_LEVELS: BankLevel[] = ['easy', 'medium', 'hard'];

export const BANK_QUESTIONS: BankQuestion[] = [
  // ───────────────────────────── flags · 世界国旗（15） ─────────────────────────────
  {
    id: 'flags-01',
    cat: 'flags',
    level: 'easy',
    q: { en: 'Which country has a red maple leaf on its flag?', zh: '哪个国家的国旗上有一片红色枫叶？' },
    a: { en: 'Canada', zh: '加拿大' },
    why: {
      en: 'The flag of Canada has two red bars around a white centre with a red maple leaf. The leaf was adopted as a national symbol in 1965.',
      zh: '加拿大国旗两侧是红色竖条，中间白底上是一片红色枫叶。枫叶于 1965 年随新国旗正式成为国家象征。',
    },
  },
  {
    id: 'flags-02',
    cat: 'flags',
    level: 'easy',
    q: { en: 'Which country has a white flag with a single red circle in the middle?', zh: '哪个国家的国旗是白底正中间一个红色圆日？' },
    a: { en: 'Japan', zh: '日本' },
    why: {
      en: 'The red disc on the flag of Japan represents the sun, which is also part of the country name in Chinese and Japanese.',
      zh: '日本国旗上的红色圆盘代表太阳，中文与日文的国名里也都有「日」字。',
    },
  },
  {
    id: 'flags-03',
    cat: 'flags',
    level: 'easy',
    q: {
      en: 'Which country has a blue flag with the Union Jack in one corner and a large white star below it?',
      zh: '哪个国家的国旗是蓝底，左上角有英国米字旗，下面还有一颗大的白色七角星？',
    },
    a: { en: 'Australia', zh: '澳大利亚' },
    why: {
      en: 'The large star under the Union Jack is the Commonwealth Star; five smaller stars on the other side form the Southern Cross.',
      zh: '米字旗下方的大星是联邦之星，另一侧的五星组成南十字座。新西兰的国旗也有米字旗，但星星是四颗带白边的红星。',
    },
  },
  {
    id: 'flags-04',
    cat: 'flags',
    level: 'easy',
    q: {
      en: 'Which country has a green flag with a yellow diamond and a blue globe in the middle?',
      zh: '哪个国家的国旗是绿底，中间有黄色菱形和蓝色地球？',
    },
    a: { en: 'Brazil', zh: '巴西' },
    why: {
      en: 'The stars on the blue globe show the night sky over Rio de Janeiro on 15 November 1889, the day Brazil became a republic.',
      zh: '蓝色地球上的星星，描绘的是 1889 年 11 月 15 日巴西共和国成立当天里约热内卢上空的位置。',
    },
  },
  {
    id: 'flags-05',
    cat: 'flags',
    level: 'easy',
    q: { en: 'Which country has a white flag with a blue Nordic cross?', zh: '哪个国家的国旗是白底蓝色北欧十字？' },
    a: { en: 'Finland', zh: '芬兰' },
    why: {
      en: 'A Nordic cross is a cross whose bars are shifted towards the hoist; Sweden and Norway use the same shape with different colours.',
      zh: '北欧十字的竖条偏向旗杆一侧，瑞典和挪威的国旗也是这种构图，只是配色不同。',
    },
  },
  {
    id: 'flags-06',
    cat: 'flags',
    level: 'medium',
    q: { en: 'Which country has a cedar tree in the middle of its flag?', zh: '哪个国家的国旗正中间是一棵雪松？' },
    a: { en: 'Lebanon', zh: '黎巴嫩' },
    why: {
      en: 'The green cedar is a national symbol of Lebanon and has been used on flags since the Mount Lebanon region was an autonomous district in the 19th century.',
      zh: '绿色雪松是黎巴嫩的象征，早在 19 世纪黎巴嫩山地区实行自治时就已经进入旗帜。',
    },
  },
  {
    id: 'flags-07',
    cat: 'flags',
    level: 'medium',
    q: { en: 'Which country has a red flag with one large yellow star in the middle?', zh: '哪个国家的国旗是红底正中间一颗大的黄色五角星？' },
    a: { en: 'Vietnam', zh: '越南' },
    why: {
      en: 'The red field stands for struggle and revolution, and the yellow star for the workers, farmers, soldiers, intellectuals and youth.',
      zh: '红色底色象征革命与斗争，黄色五角星代表工人、农民、士兵、知识分子和青年。',
    },
  },
  {
    id: 'flags-08',
    cat: 'flags',
    level: 'medium',
    q: { en: 'Which country has a red flag with a white crescent moon and star?', zh: '哪个国家的国旗是红底，上面有白色月牙和一颗星？' },
    a: { en: 'Turkey', zh: '土耳其' },
    why: {
      en: 'The crescent and star is an old symbol from the region; the Turkish flag has been red with a white crescent and star since the 19th century.',
      zh: '月牙与星是这一地区流传已久的符号，土耳其国旗自 19 世纪起就以红底白月牙和白星出现。',
    },
  },
  {
    id: 'flags-09',
    cat: 'flags',
    level: 'medium',
    q: {
      en: 'Which country has orange, white and green horizontal bands with a blue wheel in the centre?',
      zh: '哪个国家的国旗自上而下是橙、白、绿三条横带，中间有一个蓝色轮子？',
    },
    a: { en: 'India', zh: '印度' },
    why: {
      en: 'The blue wheel is the Ashoka Chakra, a 24-spoke wheel taken from the Lion Capital of Ashoka; saffron, white and green stand for courage, peace and the land.',
      zh: '蓝色轮子叫「阿育王法轮」，有 24 根辐条，取自阿育王石柱；橙、白、绿三色分别寓意勇气、和平与土地。',
    },
  },
  {
    id: 'flags-10',
    cat: 'flags',
    level: 'medium',
    q: { en: 'Which South American country has a plain vertical red, white and red striped flag?', zh: '南美洲哪个国家的国旗是纯红、白、红三条竖带？' },
    a: { en: 'Peru', zh: '秘鲁' },
    why: {
      en: 'Peru and Canada both use red and white vertical stripes, but Canada has a maple leaf in the white band while Peru has no emblem in the plain version.',
      zh: '秘鲁和加拿大都用红白红三条竖带，但加拿大中间的白色带上有枫叶，秘鲁的国旗中间没有图案。',
    },
  },
  {
    id: 'flags-11',
    cat: 'flags',
    level: 'medium',
    q: {
      en: 'Which country has a red flag with one large and four small yellow stars in the upper corner?',
      zh: '哪个国家的国旗是红底，左上角有一颗大星和四颗小星？',
    },
    a: { en: 'China', zh: '中国' },
    why: {
      en: 'The five stars on the flag of the People’s Republic of China are yellow; one large star is surrounded by four smaller ones on its right.',
      zh: '中华人民共和国国旗上的五颗星都是黄色，一颗大星在左，四颗小星在右侧环绕。',
    },
  },
  {
    id: 'flags-12',
    cat: 'flags',
    level: 'hard',
    q: { en: 'Which country has the only national flag that is not rectangular?', zh: '哪个国家的国旗是世界上唯一非矩形的国旗？' },
    a: { en: 'Nepal', zh: '尼泊尔' },
    why: {
      en: 'The flag of Nepal is made of two stacked triangles, a shape that follows the peaks of the Himalayas; all other national flags are rectangles.',
      zh: '尼泊尔国旗由上下两个三角形叠成，像喜马拉雅山的山峰；其他国家的国旗都是矩形。',
    },
  },
  {
    id: 'flags-13',
    cat: 'flags',
    level: 'hard',
    q: {
      en: 'Which country has an eagle perched on a cactus holding a snake on its flag?',
      zh: '哪个国家的国旗上有一只停在仙人掌上、嘴里叼着蛇的鹰？',
    },
    a: { en: 'Mexico', zh: '墨西哥' },
    why: {
      en: 'The emblem retells the Aztec legend of the city Tenochtitlan, which the Aztecs said they were told to build where they saw that scene.',
      zh: '这个图案来自阿兹特克传说：他们被告知要在看到「鹰立仙人掌、嘴叼蛇」的地方建城，那座城就是特诺奇蒂特兰。',
    },
  },
  {
    id: 'flags-14',
    cat: 'flags',
    level: 'hard',
    q: {
      en: 'Which country has a red and black flag with a half gear wheel crossed by a machete?',
      zh: '哪个国家的国旗是红黑两色，中间有半个齿轮和一把砍刀？',
    },
    a: { en: 'Angola', zh: '安哥拉' },
    why: {
      en: 'The gear wheel and machete stand for industry and agriculture on the flag of Angola; a small yellow star appears above them.',
      zh: '安哥拉国旗上的齿轮和砍刀分别代表工业与农业，上方还有一颗黄色小星。',
    },
  },
  {
    id: 'flags-15',
    cat: 'flags',
    level: 'hard',
    q: {
      en: 'Which country has a diagonal flag of yellow and orange halves with a white dragon?',
      zh: '哪个国家的国旗由黄、橙两色斜分，上面有一条白龙？',
    },
    a: { en: 'Bhutan', zh: '不丹' },
    why: {
      en: 'Bhutan’s flag shows Druk, the Thunder Dragon, in white on a field divided diagonally into yellow and orange.',
      zh: '不丹国旗展示的是「雷龙」竺域（Druk），白龙横跨斜分为黄、橙两色的旗面。',
    },
  },

  // ───────────────────────────── capitals · 世界首都（15） ─────────────────────────────
  {
    id: 'capitals-01',
    cat: 'capitals',
    level: 'easy',
    q: { en: 'What is the capital of France?', zh: '法国的首都是哪里？' },
    a: { en: 'Paris', zh: '巴黎' },
    why: {
      en: 'Paris sits on the Seine in northern France and has been the capital since the late 10th century.',
      zh: '巴黎位于法国北部塞纳河畔，自 10 世纪末起就是法国的首都。',
    },
  },
  {
    id: 'capitals-02',
    cat: 'capitals',
    level: 'easy',
    q: { en: 'What is the capital of Japan?', zh: '日本的首都是哪里？' },
    a: { en: 'Tokyo', zh: '东京' },
    why: {
      en: 'Tokyo has been the capital since 1868, when the city was still called Edo and the emperor moved there from Kyoto.',
      zh: '东京自 1868 年起成为首都。当时这里还叫江户，天皇从京都迁到这里后改名东京。',
    },
  },
  {
    id: 'capitals-03',
    cat: 'capitals',
    level: 'easy',
    q: { en: 'What is the capital of Italy?', zh: '意大利的首都是哪里？' },
    a: { en: 'Rome', zh: '罗马' },
    why: {
      en: 'Rome became the capital of a united Italy in 1870; it contains the independent enclave of Vatican City.',
      zh: '罗马在 1870 年成为统一的意大利的首都，城内还包含独立国家梵蒂冈。',
    },
  },
  {
    id: 'capitals-04',
    cat: 'capitals',
    level: 'easy',
    q: { en: 'What is the capital of Egypt?', zh: '埃及的首都是哪里？' },
    a: { en: 'Cairo', zh: '开罗' },
    why: {
      en: 'Cairo lies at the point where the Nile begins to fan out into its delta, a site that has drawn settlement for thousands of years.',
      zh: '开罗位于尼罗河开始展开成三角洲的地方，这一带几千年来一直是人口聚集地。',
    },
  },
  {
    id: 'capitals-05',
    cat: 'capitals',
    level: 'easy',
    q: { en: 'What is the capital of Russia?', zh: '俄罗斯的首都是哪里？' },
    a: { en: 'Moscow', zh: '莫斯科' },
    why: {
      en: 'Moscow became the capital of Russia again in 1918, after two centuries during which Saint Petersburg was the capital.',
      zh: '莫斯科在 1918 年重新成为俄罗斯首都，此前约两个世纪首都是圣彼得堡。',
    },
  },
  {
    id: 'capitals-06',
    cat: 'capitals',
    level: 'medium',
    q: { en: 'What is the capital of Australia?', zh: '澳大利亚的首都是哪里？' },
    a: { en: 'Canberra', zh: '堪培拉' },
    why: {
      en: 'Canberra was purpose-built as a compromise between rivals Sydney and Melbourne and became the capital in 1927.',
      zh: '堪培拉是为了调停悉尼与墨尔本的首都之争而专门规划的，1927 年正式成为首都。',
    },
  },
  {
    id: 'capitals-07',
    cat: 'capitals',
    level: 'medium',
    q: { en: 'What is the capital of Canada?', zh: '加拿大的首都是哪里？' },
    a: { en: 'Ottawa', zh: '渥太华' },
    why: {
      en: 'Ottawa was chosen by Queen Victoria in 1857 as a compromise capital between English-speaking and French-speaking regions.',
      zh: '1857 年，维多利亚女王选定渥太华作为英语区与法语区之间的折中首都。',
    },
  },
  {
    id: 'capitals-08',
    cat: 'capitals',
    level: 'medium',
    q: { en: 'What is the capital of Brazil?', zh: '巴西的首都是哪里？' },
    a: { en: 'Brasília', zh: '巴西利亚' },
    why: {
      en: 'Brasília was built from scratch in the interior and became the capital in 1960, replacing Rio de Janeiro.',
      zh: '巴西利亚是在内陆从零开始建造的新城，1960 年取代里约热内卢成为首都。',
    },
  },
  {
    id: 'capitals-09',
    cat: 'capitals',
    level: 'medium',
    q: { en: 'What is the de facto capital of Switzerland?', zh: '瑞士实际上的首都是哪座城市？' },
    a: { en: 'Bern', zh: '伯尔尼' },
    why: {
      en: 'Switzerland has no official capital in its constitution, but the federal government has met in Bern since 1848.',
      zh: '瑞士宪法并没有正式规定首都，但联邦政府自 1848 年起一直设在伯尔尼。',
    },
  },
  {
    id: 'capitals-10',
    cat: 'capitals',
    level: 'medium',
    q: { en: 'What is the capital of India?', zh: '印度的首都是哪里？' },
    a: { en: 'New Delhi', zh: '新德里' },
    why: {
      en: 'New Delhi was planned by British architects and became the capital in 1931, replacing Calcutta.',
      zh: '新德里由英国建筑师规划，1931 年取代加尔各答成为首都。',
    },
  },
  {
    id: 'capitals-11',
    cat: 'capitals',
    level: 'medium',
    q: { en: 'What is the capital of Turkey?', zh: '土耳其的首都是哪里？' },
    a: { en: 'Ankara', zh: '安卡拉' },
    why: {
      en: 'Ankara became the capital of the new Turkish Republic in 1923, replacing Istanbul, the old Ottoman capital.',
      zh: '1923 年土耳其共和国成立后定都安卡拉，取代奥斯曼帝国旧都伊斯坦布尔。',
    },
  },
  {
    id: 'capitals-12',
    cat: 'capitals',
    level: 'hard',
    q: { en: 'What is the capital of Kazakhstan?', zh: '哈萨克斯坦的首都是哪里？' },
    a: { en: 'Astana', zh: '阿斯塔纳' },
    why: {
      en: 'The city has been renamed several times: Astana was changed to Nur-Sultan in 2019 and changed back to Astana in 2022.',
      zh: '这座城市多次改名：2019 年从阿斯塔纳改为努尔苏丹，2022 年又改回阿斯塔纳。',
    },
  },
  {
    id: 'capitals-13',
    cat: 'capitals',
    level: 'hard',
    q: {
      en: 'Which Bolivian city is the constitutional capital, while La Paz is the seat of government?',
      zh: '玻利维亚的宪法首都是哪座城市（政府所在地是拉巴斯）？',
    },
    a: { en: 'Sucre', zh: '苏克雷' },
    why: {
      en: 'Sucre is the constitutional capital and seat of the judiciary; La Paz holds the executive and legislative branches.',
      zh: '苏克雷是玻利维亚的宪法首都和司法机构所在地，拉巴斯则是行政与立法机构所在地。',
    },
  },
  {
    id: 'capitals-14',
    cat: 'capitals',
    level: 'hard',
    q: { en: 'What is the official capital of Tanzania?', zh: '坦桑尼亚的法定首都是哪里？' },
    a: { en: 'Dodoma', zh: '多多马' },
    why: {
      en: 'Tanzania moved its capital from the coastal city of Dar es Salaam to Dodoma in the 1970s; some government offices remain in Dar es Salaam.',
      zh: '坦桑尼亚从 20 世纪 70 年代起把首都从沿海的达累斯萨拉姆迁到内陆的多多马，部分政府机构仍留在达累斯萨拉姆。',
    },
  },
  {
    id: 'capitals-15',
    cat: 'capitals',
    level: 'hard',
    q: { en: 'What is the capital of Myanmar?', zh: '缅甸的首都是哪里？' },
    a: { en: 'Naypyidaw', zh: '内比都' },
    why: {
      en: 'In 2005 the military government began moving the capital from Yangon to the newly built city of Naypyidaw.',
      zh: '2005 年缅甸军政府开始把首都从仰光迁往新建的内比都。',
    },
  },

  // ───────────────────────────── continents · 大洲与大洋（15） ─────────────────────────────
  {
    id: 'continents-01',
    cat: 'continents',
    level: 'easy',
    q: { en: 'Which is the largest continent by area?', zh: '面积最大的大洲是哪个？' },
    a: { en: 'Asia', zh: '亚洲' },
    why: {
      en: 'Asia covers about 44.6 million square kilometres, nearly 30% of the land on Earth.',
      zh: '亚洲面积约 4460 万平方千米，约占地球全部陆地的 30%。',
    },
  },
  {
    id: 'continents-02',
    cat: 'continents',
    level: 'easy',
    q: { en: 'Which is the smallest continent by area?', zh: '面积最小的大洲是哪个？' },
    a: { en: 'Oceania', zh: '大洋洲' },
    why: {
      en: 'Oceania covers about 8.5 million square kilometres when Australia, New Zealand and the Pacific islands are counted together.',
      zh: '把澳大利亚、新西兰和太平洋岛屿合在一起，大洋洲面积约 850 万平方千米，是最小的大洲。',
    },
  },
  {
    id: 'continents-03',
    cat: 'continents',
    level: 'easy',
    q: { en: 'Which is the largest ocean on Earth?', zh: '地球上最大的大洋是哪个？' },
    a: { en: 'Pacific Ocean', zh: '太平洋' },
    why: {
      en: 'The Pacific covers about 165 million square kilometres, more than all the land on Earth put together.',
      zh: '太平洋面积约 1.65 亿平方千米，比地球上所有陆地加起来还大。',
    },
  },
  {
    id: 'continents-04',
    cat: 'continents',
    level: 'easy',
    q: { en: 'Which continent contains the Sahara Desert?', zh: '撒哈拉沙漠位于哪个大洲？' },
    a: { en: 'Africa', zh: '非洲' },
    why: {
      en: 'The Sahara stretches across northern Africa and is the largest hot desert in the world.',
      zh: '撒哈拉沙漠横贯非洲北部，是世界上最大的热沙漠。',
    },
  },
  {
    id: 'continents-05',
    cat: 'continents',
    level: 'easy',
    q: { en: 'Which ocean lies between the Americas and Europe and Africa?', zh: '哪个大洋位于美洲与欧洲、非洲之间？' },
    a: { en: 'Atlantic Ocean', zh: '大西洋' },
    why: {
      en: 'The Atlantic runs in a long S shape from north to south, with the Americas on its west and Europe and Africa on its east.',
      zh: '大西洋呈狭长的 S 形纵贯南北，西边是美洲，东边是欧洲和非洲。',
    },
  },
  {
    id: 'continents-06',
    cat: 'continents',
    level: 'medium',
    q: { en: 'Which ocean is the smallest and shallowest?', zh: '最小也最浅的大洋是哪个？' },
    a: { en: 'Arctic Ocean', zh: '北冰洋' },
    why: {
      en: 'The Arctic Ocean is about 14 million square kilometres and sits around the North Pole, surrounded by Russia, Canada, Greenland and northern Europe.',
      zh: '北冰洋约 1400 万平方千米，位于北极周围，被俄罗斯、加拿大、格陵兰和北欧包围。',
    },
  },
  {
    id: 'continents-07',
    cat: 'continents',
    level: 'medium',
    q: { en: 'Which continent has no permanent residents?', zh: '哪个大洲没有常住居民？' },
    a: { en: 'Antarctica', zh: '南极洲' },
    why: {
      en: 'Antarctica has no countries and no permanent towns; scientists live at research stations for months or seasons at a time.',
      zh: '南极洲没有国家，也没有常住城镇，科学家只在科考站住上几个月或一整个考察季。',
    },
  },
  {
    id: 'continents-08',
    cat: 'continents',
    level: 'medium',
    q: { en: 'How many continents are there in the seven-continent model used in most English textbooks?', zh: '大多数英语教材采用的「七大洲」是哪七个（共几个）？' },
    a: { en: 'Seven: Asia, Africa, North America, South America, Antarctica, Europe and Oceania', zh: '七个：亚洲、非洲、北美洲、南美洲、南极洲、欧洲、大洋洲' },
    why: {
      en: 'Some school systems combine Europe and Asia into Eurasia, or treat the Americas as one continent, which gives six; the land itself is the same.',
      zh: '有些地区把欧洲和亚洲合称欧亚大陆，或把美洲看成一个洲，于是得到六大洲，但说的是同一块陆地。',
    },
  },
  {
    id: 'continents-09',
    cat: 'continents',
    level: 'medium',
    q: { en: 'On which continent is the Amazon rainforest?', zh: '亚马孙热带雨林位于哪个大洲？' },
    a: { en: 'South America', zh: '南美洲' },
    why: {
      en: 'The Amazon rainforest covers much of northern South America, mostly in Brazil, and is the largest tropical rainforest on Earth.',
      zh: '亚马孙雨林覆盖南美洲北部的大部分地区，主要位于巴西境内，是地球上最大的热带雨林。',
    },
  },
  {
    id: 'continents-10',
    cat: 'continents',
    level: 'medium',
    q: { en: 'Which ocean surrounds Antarctica and was formally recognised as a separate ocean in 2000?', zh: '哪个大洋环绕南极洲，并在 2000 年被正式承认为独立大洋？' },
    a: { en: 'Southern Ocean', zh: '南冰洋' },
    why: {
      en: 'The International Hydrographic Organization decided in 2000 that waters south of 60°S should be treated as the Southern Ocean, though many older maps name only four oceans.',
      zh: '国际水文组织在 2000 年决定把南纬 60° 以南的水域视为南冰洋，但许多旧地图只列四大洋。',
    },
  },
  {
    id: 'continents-11',
    cat: 'continents',
    level: 'medium',
    q: { en: 'Which ocean lies between Africa, Asia, Australia and the Southern Ocean?', zh: '哪个大洋位于非洲、亚洲、澳大利亚和南冰洋之间？' },
    a: { en: 'Indian Ocean', zh: '印度洋' },
    why: {
      en: 'The Indian Ocean is about 71 million square kilometres and is generally the warmest of the oceans.',
      zh: '印度洋约 7100 万平方千米，通常被认为是各大洋中最温暖的。',
    },
  },
  {
    id: 'continents-12',
    cat: 'continents',
    level: 'hard',
    q: { en: 'Which mountain range is commonly used as the boundary between Europe and Asia?', zh: '哪条山脉常被当作欧洲和亚洲的分界线？' },
    a: { en: 'Ural Mountains', zh: '乌拉尔山脉' },
    why: {
      en: 'The Ural Mountains run north to south through Russia; the Ural River and the Caspian Sea continue the line southward.',
      zh: '乌拉尔山脉在俄罗斯境内南北延伸，乌拉尔河和里海把这条分界线继续向南延伸。',
    },
  },
  {
    id: 'continents-13',
    cat: 'continents',
    level: 'hard',
    q: { en: 'Which continent has the most countries?', zh: '国家数量最多的大洲是哪个？' },
    a: { en: 'Africa', zh: '非洲' },
    why: {
      en: 'Africa has 54 countries, more than any other continent; Asia has 48 and Europe about 44.',
      zh: '非洲有 54 个国家，是各洲中最多的；亚洲约 48 个，欧洲约 44 个。',
    },
  },
  {
    id: 'continents-14',
    cat: 'continents',
    level: 'hard',
    q: { en: 'Which ocean contains the Mariana Trench and its Challenger Deep?', zh: '马里亚纳海沟及其挑战者深渊位于哪个大洋？' },
    a: { en: 'Pacific Ocean', zh: '太平洋' },
    why: {
      en: 'Challenger Deep in the Mariana Trench is about 10,935 metres below sea level, the deepest known point in the ocean.',
      zh: '马里亚纳海沟中的挑战者深渊深约 10,935 米，是已知海洋最深的地方。',
    },
  },
  {
    id: 'continents-15',
    cat: 'continents',
    level: 'hard',
    q: { en: 'Which is the largest country in Oceania by area?', zh: '大洋洲面积最大的国家是哪个？' },
    a: { en: 'Australia', zh: '澳大利亚' },
    why: {
      en: 'Australia is both a country and the continent it sits on; most English atlases call the wider region Oceania.',
      zh: '澳大利亚既是国家名，也是它所在大陆的名字；英语地图册通常把这一带更大的区域叫大洋洲。',
    },
  },

  // ───────────────────────────── us-states · 美国 50 州（15） ─────────────────────────────
  {
    id: 'us-states-01',
    cat: 'us-states',
    level: 'easy',
    q: { en: 'What is the capital of California?', zh: '美国加利福尼亚州的首府是哪里？' },
    a: { en: 'Sacramento', zh: '萨克拉门托' },
    why: {
      en: 'Sacramento has been the state capital since 1854; Los Angeles and San Francisco are larger, but neither is the capital.',
      zh: '萨克拉门托自 1854 年起就是加州首府；洛杉矶和旧金山虽然更大，却不是首府。',
    },
  },
  {
    id: 'us-states-02',
    cat: 'us-states',
    level: 'easy',
    q: { en: 'What is the capital of Texas?', zh: '美国得克萨斯州的首府是哪里？' },
    a: { en: 'Austin', zh: '奥斯汀' },
    why: {
      en: 'Austin became the capital in 1839 and is home to the University of Texas; Houston and Dallas are bigger cities in the state.',
      zh: '奥斯汀在 1839 年成为首府，得克萨斯大学就设在这里；休斯敦和达拉斯是该州更大的城市。',
    },
  },
  {
    id: 'us-states-03',
    cat: 'us-states',
    level: 'easy',
    q: { en: 'What is the capital of Florida?', zh: '美国佛罗里达州的首府是哪里？' },
    a: { en: 'Tallahassee', zh: '塔拉哈西' },
    why: {
      en: 'Tallahassee sits in the Florida Panhandle, between the old population centres of Pensacola and St. Augustine, a compromise made in 1824.',
      zh: '塔拉哈西位于佛罗里达西北狭长地带，处在彭萨科拉和圣奥古斯丁两个旧中心之间，是 1824 年的折中选址。',
    },
  },
  {
    id: 'us-states-04',
    cat: 'us-states',
    level: 'easy',
    q: { en: 'What is the capital of New York State?', zh: '美国纽约州的首府是哪里？' },
    a: { en: 'Albany', zh: '奥尔巴尼' },
    why: {
      en: 'Albany is the capital of New York State; New York City is a separate city and is not the state capital.',
      zh: '奥尔巴尼是纽约州的首府；纽约市是另一座城市，并不是州首府。',
    },
  },
  {
    id: 'us-states-05',
    cat: 'us-states',
    level: 'easy',
    q: { en: 'What is the capital of Washington State?', zh: '美国华盛顿州的首府是哪里？' },
    a: { en: 'Olympia', zh: '奥林匹亚' },
    why: {
      en: 'Olympia is the capital of Washington State; Washington, D.C. is the national capital on the other side of the country.',
      zh: '奥林匹亚是华盛顿州的首府；华盛顿哥伦比亚特区是位于美国东部的国家首都，两者不是一回事。',
    },
  },
  {
    id: 'us-states-06',
    cat: 'us-states',
    level: 'medium',
    q: { en: 'What is the capital of Illinois?', zh: '美国伊利诺伊州的首府是哪里？' },
    a: { en: 'Springfield', zh: '斯普林菲尔德' },
    why: {
      en: 'Springfield has been the capital of Illinois since 1839 and was the home town of Abraham Lincoln.',
      zh: '斯普林菲尔德自 1839 年起就是伊利诺伊州首府，也是亚伯拉罕·林肯的家乡。',
    },
  },
  {
    id: 'us-states-07',
    cat: 'us-states',
    level: 'medium',
    q: { en: 'What is the capital of Arizona?', zh: '美国亚利桑那州的首府是哪里？' },
    a: { en: 'Phoenix', zh: '菲尼克斯' },
    why: {
      en: 'Phoenix became the capital in 1889 when Arizona was still a territory; it is the largest state capital by population.',
      zh: '菲尼克斯在 1889 年亚利桑那还是领地时成为首府，也是人口最多的州首府。',
    },
  },
  {
    id: 'us-states-08',
    cat: 'us-states',
    level: 'medium',
    q: { en: 'What is the capital of Massachusetts?', zh: '美国马萨诸塞州的首府是哪里？' },
    a: { en: 'Boston', zh: '波士顿' },
    why: {
      en: 'Boston is the capital of Massachusetts and is one of the oldest continuously settled cities in the United States.',
      zh: '波士顿是马萨诸塞州首府，也是美国最早建立、持续有人定居的城市之一。',
    },
  },
  {
    id: 'us-states-09',
    cat: 'us-states',
    level: 'medium',
    q: { en: 'What is the capital of Hawaii?', zh: '美国夏威夷州的首府是哪里？' },
    a: { en: 'Honolulu', zh: '火奴鲁鲁（檀香山）' },
    why: {
      en: 'Honolulu, on the island of Oahu, is the capital and largest city of Hawaii.',
      zh: '火奴鲁鲁位于瓦胡岛，是夏威夷州的首府和最大城市，华人常称檀香山。',
    },
  },
  {
    id: 'us-states-10',
    cat: 'us-states',
    level: 'medium',
    q: { en: 'What is the capital of Alaska?', zh: '美国阿拉斯加州的首府是哪里？' },
    a: { en: 'Juneau', zh: '朱诺' },
    why: {
      en: 'Juneau became the capital when Alaska was a district; it has no road connection to the rest of the state.',
      zh: '朱诺在阿拉斯加还是地区时就是首府，至今仍没有公路与其他州内城市相连。',
    },
  },
  {
    id: 'us-states-11',
    cat: 'us-states',
    level: 'hard',
    q: { en: 'What is the capital of Vermont?', zh: '美国佛蒙特州的首府是哪里？' },
    a: { en: 'Montpelier', zh: '蒙彼利埃' },
    why: {
      en: 'Montpelier is the least populous state capital in the United States, with fewer than 10,000 residents.',
      zh: '蒙彼利埃是美国人口最少的州首府，居民不到 1 万人。',
    },
  },
  {
    id: 'us-states-12',
    cat: 'us-states',
    level: 'hard',
    q: { en: 'What is the capital of South Dakota?', zh: '美国南达科他州的首府是哪里？' },
    a: { en: 'Pierre', zh: '皮尔' },
    why: {
      en: 'Pierre has been the capital since 1889; Sioux Falls is much larger but lost the capital vote.',
      zh: '皮尔自 1889 年起是南达科他州首府；苏福尔斯规模大得多，却在定都投票中落选。',
    },
  },
  {
    id: 'us-states-13',
    cat: 'us-states',
    level: 'medium',
    q: { en: 'Which state is the largest in the United States by area?', zh: '美国面积最大的州是哪个？' },
    a: { en: 'Alaska', zh: '阿拉斯加州' },
    why: {
      en: 'Alaska covers about 1.72 million square kilometres, more than twice the area of Texas, though it has fewer than one million residents.',
      zh: '阿拉斯加面积约 172 万平方千米，是得克萨斯州的两倍多，但人口不到 100 万。',
    },
  },
  {
    id: 'us-states-14',
    cat: 'us-states',
    level: 'hard',
    q: { en: 'Which state is the only one that borders just one other state?', zh: '美国哪个州只与一个州接壤？' },
    a: { en: 'Maine', zh: '缅因州' },
    why: {
      en: 'Maine borders only New Hampshire on land; its other sides face Canada and the Atlantic Ocean.',
      zh: '缅因州在陆上只与新罕布什尔州接壤，其余方向是加拿大和大西洋。',
    },
  },
  {
    id: 'us-states-15',
    cat: 'us-states',
    level: 'medium',
    q: { en: 'Which state is the smallest in the United States by area?', zh: '美国面积最小的州是哪个？' },
    a: { en: 'Rhode Island', zh: '罗得岛州' },
    why: {
      en: 'Rhode Island covers about 4,000 square kilometres including its bays and islands, smaller than Delaware and Connecticut.',
      zh: '罗得岛州连同海湾和岛屿在内约 4000 平方千米，比特拉华州和康涅狄格州都小。',
    },
  },

  // ───────────────────────────── physical · 自然地理（15） ─────────────────────────────
  {
    id: 'physical-01',
    cat: 'physical',
    level: 'easy',
    q: { en: 'Which river is usually listed as the longest in Africa?', zh: '通常被认为是非洲最长的河流是哪条？' },
    a: { en: 'Nile', zh: '尼罗河' },
    why: {
      en: 'The Nile runs about 6,650 km from central Africa to the Mediterranean Sea, through countries such as Uganda, Sudan and Egypt.',
      zh: '尼罗河从非洲中部流向地中海，全长约 6650 千米，流经乌干达、苏丹、埃及等国。',
    },
  },
  {
    id: 'physical-02',
    cat: 'physical',
    level: 'easy',
    q: { en: 'What is the highest mountain above sea level?', zh: '海拔最高的山峰是哪座？' },
    a: { en: 'Mount Everest', zh: '珠穆朗玛峰' },
    why: {
      en: 'Mount Everest is 8,849 metres above sea level and sits on the border of China and Nepal.',
      zh: '珠穆朗玛峰海拔 8849 米，位于中国与尼泊尔边界。',
    },
  },
  {
    id: 'physical-03',
    cat: 'physical',
    level: 'easy',
    q: { en: 'Which is the largest hot desert in the world?', zh: '世界上最大的热沙漠是哪个？' },
    a: { en: 'Sahara', zh: '撒哈拉沙漠' },
    why: {
      en: 'The Sahara covers about 9 million square kilometres of northern Africa; Antarctica is larger but is a cold desert.',
      zh: '撒哈拉沙漠覆盖非洲北部约 900 万平方千米；南极洲更大，但属于寒带沙漠。',
    },
  },
  {
    id: 'physical-04',
    cat: 'physical',
    level: 'easy',
    q: { en: 'Which is the deepest lake on Earth?', zh: '地球上最深的湖泊是哪个？' },
    a: { en: 'Lake Baikal', zh: '贝加尔湖' },
    why: {
      en: 'Lake Baikal in southern Siberia is about 1,642 metres deep and holds roughly one fifth of the world’s unfrozen fresh water.',
      zh: '贝加尔湖位于西伯利亚南部，深约 1642 米，蓄有全球约五分之一的淡水（未结冰口径）。',
    },
  },
  {
    id: 'physical-05',
    cat: 'physical',
    level: 'easy',
    q: { en: 'Which is the largest island in the world?', zh: '世界上最大的岛屿是哪个？' },
    a: { en: 'Greenland', zh: '格陵兰岛' },
    why: {
      en: 'Greenland is about 2.17 million square kilometres, usually counted as an island because it is not attached to another landmass.',
      zh: '格陵兰岛约 217 万平方千米，因为不与任何大陆相连，通常算作岛屿。',
    },
  },
  {
    id: 'physical-06',
    cat: 'physical',
    level: 'medium',
    q: { en: 'Which is the longest continental mountain range above sea level?', zh: '地球上最长的陆上山脉是哪一条？' },
    a: { en: 'Andes', zh: '安第斯山脉' },
    why: {
      en: 'The Andes run about 7,000 km down the western edge of South America; the longer ridge systems on the ocean floor are not above sea level.',
      zh: '安第斯山脉沿南美洲西缘南北延伸约 7000 千米；大洋中脊更长，但不在海平面以上。',
    },
  },
  {
    id: 'physical-07',
    cat: 'physical',
    level: 'medium',
    q: { en: 'Which river carries the largest volume of water in the world?', zh: '世界上流量最大的河流是哪条？' },
    a: { en: 'Amazon', zh: '亚马孙河' },
    why: {
      en: 'The Amazon discharges about 20% of the world’s river water into the Atlantic Ocean, far more than any other river.',
      zh: '亚马孙河注入大西洋的径流量约占全球河流入海总量的 20%，远超其他河流。',
    },
  },
  {
    id: 'physical-08',
    cat: 'physical',
    level: 'medium',
    q: { en: 'Which country is home to Angel Falls, the world’s highest uninterrupted waterfall?', zh: '世界上最高的连续瀑布「安赫尔瀑布」位于哪个国家？' },
    a: { en: 'Venezuela', zh: '委内瑞拉' },
    why: {
      en: 'Angel Falls drops about 979 metres from a flat-topped mountain called Auyán-tepui in southeastern Venezuela.',
      zh: '安赫尔瀑布从委内瑞拉东南部一座叫奥扬特普伊的平顶山上跌下，落差约 979 米。',
    },
  },
  {
    id: 'physical-09',
    cat: 'physical',
    level: 'medium',
    q: { en: 'Which is the largest lake in the world by area?', zh: '按面积算，世界上最大的湖泊是哪个？' },
    a: { en: 'Caspian Sea', zh: '里海' },
    why: {
      en: 'The Caspian Sea is about 371,000 square kilometres and is classified as a lake because it has no connection to the ocean.',
      zh: '里海面积约 37.1 万平方千米，因为与海洋不相通，被归为湖泊。',
    },
  },
  {
    id: 'physical-10',
    cat: 'physical',
    level: 'medium',
    q: { en: 'Which strait separates Asia from North America?', zh: '哪条海峡把亚洲与北美洲分开？' },
    a: { en: 'Bering Strait', zh: '白令海峡' },
    why: {
      en: 'The Bering Strait is about 82 km wide at its narrowest and separates Russia’s Chukotka Peninsula from Alaska.',
      zh: '白令海峡最窄处约 82 千米，把俄罗斯的楚科奇半岛与阿拉斯加分开。',
    },
  },
  {
    id: 'physical-11',
    cat: 'physical',
    level: 'medium',
    q: { en: 'Which is the longest river in Asia?', zh: '亚洲最长的河流是哪条？' },
    a: { en: 'Yangtze', zh: '长江' },
    why: {
      en: 'The Yangtze runs about 6,300 km across China from the Tibetan Plateau to the East China Sea.',
      zh: '长江全长约 6300 千米，从青藏高原向东流入东海。',
    },
  },
  {
    id: 'physical-12',
    cat: 'physical',
    level: 'hard',
    q: { en: 'What is the lowest exposed point on land?', zh: '陆地表面最低的地方是哪里？' },
    a: { en: 'The shore of the Dead Sea', zh: '死海海岸' },
    why: {
      en: 'The Dead Sea shore lies about 430 metres below sea level, on the border of Jordan and Israel and the West Bank.',
      zh: '死海海岸低于海平面约 430 米，位于约旦与以色列及约旦河西岸之间。',
    },
  },
  {
    id: 'physical-13',
    cat: 'physical',
    level: 'hard',
    q: { en: 'Which is the highest mountain in Africa?', zh: '非洲最高的山峰是哪座？' },
    a: { en: 'Mount Kilimanjaro', zh: '乞力马扎罗山' },
    why: {
      en: 'Kilimanjaro rises 5,895 metres in Tanzania and is a dormant volcano with glaciers near its summit.',
      zh: '乞力马扎罗山位于坦桑尼亚，海拔 5895 米，是一座休眠火山，山顶附近有冰川。',
    },
  },
  {
    id: 'physical-14',
    cat: 'physical',
    level: 'hard',
    q: { en: 'Which is the largest plateau in the world?', zh: '世界上最大的高原是哪个？' },
    a: { en: 'Tibetan Plateau', zh: '青藏高原' },
    why: {
      en: 'The Tibetan Plateau covers about 2.5 million square kilometres at an average elevation above 4,000 metres and is called the roof of the world.',
      zh: '青藏高原面积约 250 万平方千米，平均海拔超过 4000 米，被称为「世界屋脊」。',
    },
  },
  {
    id: 'physical-15',
    cat: 'physical',
    level: 'hard',
    q: { en: 'What is the deepest oceanic trench on Earth?', zh: '地球上最深的海沟是哪条？' },
    a: { en: 'Mariana Trench', zh: '马里亚纳海沟' },
    why: {
      en: 'The Mariana Trench in the western Pacific reaches about 10,935 metres at Challenger Deep.',
      zh: '西太平洋的马里亚纳海沟最深处叫挑战者深渊，深约 10,935 米。',
    },
  },

  // ───────────────────────────── world · 国家与人文（15） ─────────────────────────────
  {
    id: 'world-01',
    cat: 'world',
    level: 'easy',
    q: { en: 'Which is the largest country in the world by area?', zh: '世界上面积最大的国家是哪个？' },
    a: { en: 'Russia', zh: '俄罗斯' },
    why: {
      en: 'Russia covers about 17.1 million square kilometres and stretches across 11 time zones from Europe to the Pacific.',
      zh: '俄罗斯面积约 1710 万平方千米，横跨 11 个时区，从欧洲一直延伸到太平洋。',
    },
  },
  {
    id: 'world-02',
    cat: 'world',
    level: 'easy',
    q: { en: 'Which country has the largest population in the world (2024 estimate)?', zh: '按 2024 年估计，世界上人口最多的国家是哪个？' },
    a: { en: 'India', zh: '印度' },
    why: {
      en: 'India overtook China as the most populous country in 2023; the World Bank estimated about 1.45 billion people in India in 2024.',
      zh: '印度在 2023 年超过中国成为人口第一大国；世界银行估计 2024 年印度人口约 14.5 亿。',
    },
  },
  {
    id: 'world-03',
    cat: 'world',
    level: 'easy',
    q: { en: 'In which country would you find the Eiffel Tower?', zh: '埃菲尔铁塔位于哪个国家？' },
    a: { en: 'France', zh: '法国' },
    why: {
      en: 'The Eiffel Tower was built in Paris for the 1889 World’s Fair and was meant to be a temporary exhibit.',
      zh: '埃菲尔铁塔是为 1889 年巴黎世博会建造的，原本只打算作为临时展品。',
    },
  },
  {
    id: 'world-04',
    cat: 'world',
    level: 'easy',
    q: { en: 'Which country is shaped like a boot?', zh: '哪个国家的轮廓像一只靴子？' },
    a: { en: 'Italy', zh: '意大利' },
    why: {
      en: 'The Italian peninsula has a boot shape: the heel is Apulia and the toe is Calabria, with Sicily just off the tip.',
      zh: '意大利半岛形似靴子：靴跟是普利亚，靴尖是卡拉布里亚，西西里岛就在靴尖旁边。',
    },
  },
  {
    id: 'world-05',
    cat: 'world',
    level: 'easy',
    q: { en: 'Which country has the Great Wall in its north?', zh: '长城位于哪个国家的北部？' },
    a: { en: 'China', zh: '中国' },
    why: {
      en: 'The Great Wall runs across northern China for thousands of kilometres; its best-known sections were rebuilt in the Ming dynasty.',
      zh: '长城横贯中国北部，绵延数千千米，今天最著名的几段多为明代重修。',
    },
  },
  {
    id: 'world-06',
    cat: 'world',
    level: 'medium',
    q: { en: 'Which is the smallest country in the world by area?', zh: '世界上面积最小的国家是哪个？' },
    a: { en: 'Vatican City', zh: '梵蒂冈' },
    why: {
      en: 'Vatican City covers about 0.5 square kilometres inside Rome and is governed by the Pope.',
      zh: '梵蒂冈位于罗马城内，面积约 0.5 平方千米，由教皇治理，是世界上最小的国家。',
    },
  },
  {
    id: 'world-07',
    cat: 'world',
    level: 'medium',
    q: { en: 'Which is the largest country in South America?', zh: '南美洲面积最大的国家是哪个？' },
    a: { en: 'Brazil', zh: '巴西' },
    why: {
      en: 'Brazil covers about 8.5 million square kilometres and borders 10 of the other 11 countries in South America.',
      zh: '巴西面积约 850 万平方千米，与南美洲其余 11 个国家中的 10 个接壤。',
    },
  },
  {
    id: 'world-08',
    cat: 'world',
    level: 'medium',
    q: { en: 'Which country has the largest population in Africa?', zh: '非洲人口最多的国家是哪个？' },
    a: { en: 'Nigeria', zh: '尼日利亚' },
    why: {
      en: 'Nigeria had about 232 million people in 2024, far ahead of Ethiopia, the second most populous country in Africa.',
      zh: '2024 年尼日利亚人口约 2.32 亿，远超非洲人口第二多的埃塞俄比亚。',
    },
  },
  {
    id: 'world-09',
    cat: 'world',
    level: 'medium',
    q: { en: 'Which two countries share the longest international border in the world?', zh: '世界上哪两个国家共享最长的国界？' },
    a: { en: 'Canada and the United States', zh: '加拿大和美国' },
    why: {
      en: 'The Canada–United States border runs about 8,891 km, including the straight section along the 49th parallel and the Alaska boundary.',
      zh: '加拿大与美国国界长约 8891 千米，包括沿北纬 49 度的直线段和阿拉斯加边界。',
    },
  },
  {
    id: 'world-10',
    cat: 'world',
    level: 'medium',
    q: { en: 'Which country is the world’s largest archipelago (island country)?', zh: '世界上最大的群岛国家是哪个？' },
    a: { en: 'Indonesia', zh: '印度尼西亚' },
    why: {
      en: 'Indonesia stretches across more than 17,000 islands between mainland Southeast Asia and Australia.',
      zh: '印度尼西亚由 17000 多个岛屿组成，横跨东南亚大陆与澳大利亚之间。',
    },
  },
  {
    id: 'world-11',
    cat: 'world',
    level: 'hard',
    q: { en: 'Which country’s constitution recognises the most official languages (37)?', zh: '哪个国家的宪法承认的官方语言最多（37 种）？' },
    a: { en: 'Bolivia', zh: '玻利维亚' },
    why: {
      en: 'Bolivia’s 2009 constitution lists 37 official languages, including Spanish and 36 indigenous languages.',
      zh: '玻利维亚 2009 年宪法列出 37 种官方语言，包括西班牙语和 36 种原住民语言。',
    },
  },
  {
    id: 'world-12',
    cat: 'world',
    level: 'hard',
    q: { en: 'Which country has the most UNESCO World Heritage sites (as of 2024)?', zh: '截至 2024 年，世界遗产数量最多的国家是哪个？' },
    a: { en: 'Italy', zh: '意大利' },
    why: {
      en: 'Italy had 60 World Heritage sites in 2024, ahead of China and Germany; the list mixes ancient Roman sites, Renaissance towns and natural areas.',
      zh: '2024 年意大利拥有 60 处世界遗产，领先于中国和德国，包括古罗马遗址、文艺复兴城镇和自然区域。',
    },
  },
  {
    id: 'world-13',
    cat: 'world',
    level: 'hard',
    q: { en: 'Which is the newest member state of the United Nations?', zh: '联合国最年轻的成员国是哪个？' },
    a: { en: 'South Sudan', zh: '南苏丹' },
    why: {
      en: 'South Sudan became independent from Sudan on 9 July 2011 and joined the United Nations a few days later.',
      zh: '南苏丹于 2011 年 7 月 9 日从苏丹独立，几天后加入联合国。',
    },
  },
  {
    id: 'world-14',
    cat: 'world',
    level: 'hard',
    q: { en: 'Which country has four official languages: German, French, Italian and Romansh?', zh: '哪个国家有四种官方语言：德语、法语、意大利语和罗曼什语？' },
    a: { en: 'Switzerland', zh: '瑞士' },
    why: {
      en: 'Switzerland’s four official languages reflect its regions: German in the north and east, French in the west, Italian in the south and Romansh in parts of Graubünden.',
      zh: '瑞士的四种官方语言对应不同地区：北部和东部说德语，西部说法语，南部说意大利语，格劳宾登州部分地区说罗曼什语。',
    },
  },
  {
    id: 'world-15',
    cat: 'world',
    level: 'hard',
    q: { en: 'Which is the largest landlocked country in the world?', zh: '世界上最大的内陆国是哪个？' },
    a: { en: 'Kazakhstan', zh: '哈萨克斯坦' },
    why: {
      en: 'Kazakhstan covers about 2.7 million square kilometres and has no coast; it borders the Caspian Sea, which is a lake.',
      zh: '哈萨克斯坦面积约 270 万平方千米，没有海岸线；它东邻里海，而里海是湖泊。',
    },
  },

  // ───────────────────────────── maps · 地图与经纬度（15） ─────────────────────────────
  {
    id: 'maps-01',
    cat: 'maps',
    level: 'easy',
    q: { en: 'What is the 0° line of latitude called?', zh: '纬度 0° 的那条线叫什么？' },
    a: { en: 'Equator', zh: '赤道' },
    why: {
      en: 'The equator circles Earth halfway between the North and South Poles and divides it into the Northern and Southern Hemispheres.',
      zh: '赤道在南北两极正中间绕地球一圈，把地球分成北半球和南半球。',
    },
  },
  {
    id: 'maps-02',
    cat: 'maps',
    level: 'easy',
    q: { en: 'What is the 0° line of longitude called?', zh: '经度 0° 的那条线叫什么？' },
    a: { en: 'Prime Meridian', zh: '本初子午线' },
    why: {
      en: 'The Prime Meridian passes through Greenwich in London; an international conference chose it in 1884.',
      zh: '本初子午线穿过伦敦格林尼治，1884 年国际会议确定以它作为经度起点。',
    },
  },
  {
    id: 'maps-03',
    cat: 'maps',
    level: 'easy',
    q: { en: 'What are the four cardinal directions?', zh: '地图上的四个基本方向是什么？' },
    a: { en: 'North, east, south and west', zh: '东、南、西、北' },
    why: {
      en: 'On most maps north is at the top; when a map has no north arrow, north is assumed to be up.',
      zh: '大多数地图上北在上方；如果地图没有指向标，通常默认上北下南。',
    },
  },
  {
    id: 'maps-04',
    cat: 'maps',
    level: 'easy',
    q: { en: 'Which line of latitude lies at about 23.5°N?', zh: '大约位于北纬 23.5° 的纬线叫什么？' },
    a: { en: 'Tropic of Cancer', zh: '北回归线' },
    why: {
      en: 'The Tropic of Cancer is the northernmost latitude where the sun can be directly overhead; its southern twin is the Tropic of Capricorn.',
      zh: '北回归线是太阳能够直射到的最北界线，南边对应的是南回归线。',
    },
  },
  {
    id: 'maps-05',
    cat: 'maps',
    level: 'easy',
    q: { en: 'What symbol on a map shows the directions?', zh: '地图上用来表示方向的符号是什么？' },
    a: { en: 'Compass rose', zh: '罗盘玫瑰（指向标）' },
    why: {
      en: 'A compass rose is a star-shaped diagram marked with north, east, south and west, often shown as an arrow with N.',
      zh: '罗盘玫瑰是标有东南西北的星形图示，简化版就是一个标着 N 的箭头。',
    },
  },
  {
    id: 'maps-06',
    cat: 'maps',
    level: 'medium',
    q: { en: 'About how many kilometres is 1° of latitude?', zh: '纬度每差 1° 大约对应多少千米？' },
    a: { en: 'About 111 km', zh: '约 111 千米' },
    why: {
      en: 'Earth’s circumference is about 40,000 km, so 1° of latitude is about 111 km everywhere from the equator to the poles.',
      zh: '地球一圈约 4 万千米，所以从赤道到两极，纬度每 1° 大约都是 111 千米。',
    },
  },
  {
    id: 'maps-07',
    cat: 'maps',
    level: 'medium',
    q: { en: 'On a 1:50,000 map, 1 cm on the map represents how many metres on the ground?', zh: '在 1:50,000 的地图上，图上 1 厘米代表实地多少米？' },
    a: { en: '500 metres', zh: '500 米' },
    why: {
      en: '1 cm × 50,000 = 50,000 cm = 500 m. A ratio scale has no units, so it works in any unit.',
      zh: '1 厘米 × 50,000 = 50,000 厘米 = 500 米。比例尺没有单位，用什么单位量都成立。',
    },
  },
  {
    id: 'maps-08',
    cat: 'maps',
    level: 'medium',
    q: { en: 'What are lines joining points of equal elevation called?', zh: '地图上连接海拔相等各点的线叫什么？' },
    a: { en: 'Contour lines', zh: '等高线' },
    why: {
      en: 'Where contour lines are close together the slope is steep; where they are far apart the ground is nearly flat.',
      zh: '等高线密集的地方坡陡，稀疏的地方地势平缓。',
    },
  },
  {
    id: 'maps-09',
    cat: 'maps',
    level: 'medium',
    q: { en: 'What does a map legend explain?', zh: '地图上的图例是做什么用的？' },
    a: { en: 'The meaning of its symbols, colours and line styles', zh: '图中符号、颜色和线型的含义' },
    why: {
      en: 'The legend works like a dictionary for the map: blue for water, green for forest, brown lines for contours and so on.',
      zh: '图例就像地图的字典：蓝色代表水，绿色代表林地，棕色细线代表等高线，依此类推。',
    },
  },
  {
    id: 'maps-10',
    cat: 'maps',
    level: 'medium',
    q: { en: 'How many degrees of longitude correspond to one hour of time difference?', zh: '经度每差多少度，时间相差 1 小时？' },
    a: { en: '15°', zh: '15°' },
    why: {
      en: 'Earth turns 360° in 24 hours, so it turns 15° every hour; local time changes by one hour for each 15° of longitude.',
      zh: '地球 24 小时自转 360°，每小时转 15°，所以经度每差 15°，地方时相差 1 小时。',
    },
  },
  {
    id: 'maps-11',
    cat: 'maps',
    level: 'medium',
    q: { en: 'How many standard time zones are there around the world?', zh: '全球一共划分了多少个标准时区？' },
    a: { en: '24', zh: '24 个' },
    why: {
      en: 'The world is divided into 24 zones of 15° of longitude each; in practice some countries offset their clocks by half an hour or use the same time across several zones.',
      zh: '全球共分 24 个时区，每区跨 15° 经度；实际中有些国家使用半时区，也有大国全境统一用同一个时间。',
    },
  },
  {
    id: 'maps-12',
    cat: 'maps',
    level: 'hard',
    q: { en: 'At 60°N, about how long is 1° of longitude?', zh: '在北纬 60°，经度每差 1° 大约是多少千米？' },
    a: { en: 'About 56 km', zh: '约 56 千米' },
    why: {
      en: 'Longitude lines converge at the poles, so the distance is 111 km × cos(latitude); 111 × cos 60° ≈ 56 km.',
      zh: '经线在两极汇合，所以经度每 1° 的距离是 111 千米 × cos(纬度)；111 × cos 60° ≈ 56 千米。',
    },
  },
  {
    id: 'maps-13',
    cat: 'maps',
    level: 'hard',
    q: { en: 'What is the antipode of 40°N, 116°E?', zh: '40°N、116°E 的对跖点（地球正对面的点）坐标是什么？' },
    a: { en: '40°S, 64°W', zh: '40°S、64°W' },
    why: {
      en: 'Flip the latitude to the opposite hemisphere and add 180° to the longitude, wrapping around: 116°E + 180° = 296°, which is 64°W.',
      zh: '纬度换成相反半球，经度加 180° 后换算：116°E + 180° = 296°，即 64°W。',
    },
  },
  {
    id: 'maps-14',
    cat: 'maps',
    level: 'hard',
    q: { en: 'A compass needle points to which north?', zh: '指南针的指针指向哪种北？' },
    a: { en: 'Magnetic north', zh: '磁北' },
    why: {
      en: 'A compass follows Earth’s magnetic field, so it points to magnetic north, which shifts slowly and does not match the geographic North Pole.',
      zh: '指南针顺着地球磁场指向磁北，磁北位置会缓慢移动，与地理北极并不重合。',
    },
  },
  {
    id: 'maps-15',
    cat: 'maps',
    level: 'hard',
    q: {
      en: 'Which map projection keeps compass bearings but makes Greenland look as large as Africa?',
      zh: '哪种地图投影能保持方向正确，却让格陵兰岛看起来和非洲一样大？',
    },
    a: { en: 'Mercator projection', zh: '墨卡托投影' },
    why: {
      en: 'The Mercator projection stretches area near the poles to keep straight lines of constant bearing; it is useful for navigation but misleading for size.',
      zh: '墨卡托投影为了保持等角航线为直线，在高纬度放大面积；它适合航海导航，却会误导面积大小。',
    },
  },

  // ───────────────────────────── trivia · 地球与趣味冷知识（15） ─────────────────────────────
  {
    id: 'trivia-01',
    cat: 'trivia',
    level: 'easy',
    q: { en: 'The Great Barrier Reef lies off the coast of which country?', zh: '大堡礁位于哪个国家的海岸外？' },
    a: { en: 'Australia', zh: '澳大利亚' },
    why: {
      en: 'The Great Barrier Reef stretches more than 2,000 km along the northeast coast of Queensland, Australia.',
      zh: '大堡礁沿澳大利亚昆士兰州东北海岸延伸 2000 多千米，是世界上最大的珊瑚礁群。',
    },
  },
  {
    id: 'trivia-02',
    cat: 'trivia',
    level: 'easy',
    q: { en: 'Which planet is called the Blue Planet?', zh: '哪颗行星被称为「蓝色星球」？' },
    a: { en: 'Earth', zh: '地球' },
    why: {
      en: 'Earth looks blue from space because oceans cover about 71% of its surface.',
      zh: '地球从太空看呈蓝色，因为海洋覆盖了它表面约 71% 的面积。',
    },
  },
  {
    id: 'trivia-03',
    cat: 'trivia',
    level: 'medium',
    q: { en: 'How many member states does the United Nations have?', zh: '联合国一共有多少个会员国？' },
    a: { en: '193', zh: '193 个' },
    why: {
      en: 'The United Nations has 193 member states; the newest, South Sudan, joined in 2011.',
      zh: '联合国现有 193 个会员国，最新的成员是 2011 年加入的南苏丹。',
    },
  },
  {
    id: 'trivia-04',
    cat: 'trivia',
    level: 'medium',
    q: { en: 'In which city is the headquarters of the United Nations?', zh: '联合国总部位于哪座城市？' },
    a: { en: 'New York City', zh: '纽约' },
    why: {
      en: 'The UN headquarters stands on the east side of Manhattan in New York, facing the East River.',
      zh: '联合国总部位于纽约曼哈顿东侧，面向东河。',
    },
  },
  {
    id: 'trivia-05',
    cat: 'trivia',
    level: 'medium',
    q: { en: 'Which country has the most active volcanoes?', zh: '活火山数量最多的国家是哪个？' },
    a: { en: 'Indonesia', zh: '印度尼西亚' },
    why: {
      en: 'Indonesia has more than 120 active volcanoes along the Pacific Ring of Fire; Mount Merapi on Java is one of the most active.',
      zh: '印度尼西亚沿环太平洋火山带分布着 120 多座活火山，爪哇岛的默拉皮火山是其中最活跃的之一。',
    },
  },
  {
    id: 'trivia-06',
    cat: 'trivia',
    level: 'medium',
    q: { en: 'Which country has more lakes than the rest of the world combined?', zh: '哪个国家的湖泊数量超过世界其他地区的总和？' },
    a: { en: 'Canada', zh: '加拿大' },
    why: {
      en: 'Canada has millions of lakes, thanks to glaciers that carved hollows across the Canadian Shield during the last ice age.',
      zh: '加拿大有数百万个湖泊，成因是末次冰期冰川在加拿大地盾上刨出了大量洼地。',
    },
  },
  {
    id: 'trivia-07',
    cat: 'trivia',
    level: 'medium',
    q: { en: 'Which lake is famous for being so salty that swimmers float easily?', zh: '哪个湖以湖水极咸、人很容易浮起来而闻名？' },
    a: { en: 'Dead Sea', zh: '死海' },
    why: {
      en: 'The Dead Sea is a landlocked lake with water several times saltier than the ocean; it has no outlet and loses water only by evaporation.',
      zh: '死海是一个内陆湖，湖水含盐量是海水的数倍；它没有出水口，水分只靠蒸发散失。',
    },
  },
  {
    id: 'trivia-08',
    cat: 'trivia',
    level: 'medium',
    q: { en: 'Which is the southernmost capital city in the world?', zh: '世界上位置最靠南的首都是哪座城市？' },
    a: { en: 'Wellington, New Zealand', zh: '新西兰惠灵顿' },
    why: {
      en: 'Wellington lies at about 41.3°S, slightly farther south than Canberra and Montevideo.',
      zh: '惠灵顿位于南纬约 41.3°，比堪培拉和蒙得维的亚都更靠南。',
    },
  },
  {
    id: 'trivia-09',
    cat: 'trivia',
    level: 'hard',
    q: { en: 'Which country has the fewest residents of any independent state?', zh: '所有主权国家中，人口最少的是哪个？' },
    a: { en: 'Vatican City', zh: '梵蒂冈' },
    why: {
      en: 'Vatican City has fewer than 1,000 residents and is also the smallest country by area; most of its residents work for the Vatican.',
      zh: '梵蒂冈居民不到 1000 人，同时也是面积最小的国家，大部分居民在教廷工作。',
    },
  },
  {
    id: 'trivia-10',
    cat: 'trivia',
    level: 'hard',
    q: { en: 'Which city, the seat of government of Bolivia, is the highest capital in the world?', zh: '作为玻利维亚政府所在地，哪座城市是世界上最高的首都？' },
    a: { en: 'La Paz', zh: '拉巴斯' },
    why: {
      en: 'La Paz sits at about 3,600 metres in the Andes; Sucre is Bolivia’s constitutional capital but lies lower, at about 2,800 metres.',
      zh: '拉巴斯位于安第斯山脉，海拔约 3600 米；苏克雷是宪法首都，海拔约 2800 米，较矮一些。',
    },
  },
  {
    id: 'trivia-11',
    cat: 'trivia',
    level: 'hard',
    q: { en: 'Which country spans the most time zones, counting its overseas territories?', zh: '把海外领地也算上，横跨时区最多的国家是哪个？' },
    a: { en: 'France', zh: '法国' },
    why: {
      en: 'France spans 12 time zones through its overseas departments and territories, from French Polynesia to Réunion; Russia is second with 11.',
      zh: '算上海外省和海外领地，法国从法属波利尼西亚到留尼汪共跨 12 个时区；俄罗斯以 11 个排第二。',
    },
  },
  {
    id: 'trivia-12',
    cat: 'trivia',
    level: 'hard',
    q: { en: 'Which country has the most islands?', zh: '岛屿数量最多的国家是哪个？' },
    a: { en: 'Sweden', zh: '瑞典' },
    why: {
      en: 'Sweden counts about 267,000 islands and islets, mostly tiny skerries along its coasts; Finland and Norway also have very many.',
      zh: '瑞典统计约有 26.7 万个岛屿和礁石，大多是沿海的小岛；芬兰和挪威的岛屿也非常多。',
    },
  },
  {
    id: 'trivia-13',
    cat: 'trivia',
    level: 'hard',
    q: { en: 'Which is the largest active volcano on Earth by volume?', zh: '按体积算，地球上最大的活火山是哪座？' },
    a: { en: 'Mauna Loa, Hawaii', zh: '夏威夷的冒纳罗亚火山' },
    why: {
      en: 'Mauna Loa rises about 4,170 metres above sea level but more than 9,000 metres from its base on the seafloor, with a volume of about 75,000 cubic kilometres.',
      zh: '冒纳罗亚火山高出海平面约 4170 米，但从海底基座算起超过 9000 米，体积约 7.5 万立方千米。',
    },
  },
  {
    id: 'trivia-14',
    cat: 'trivia',
    level: 'hard',
    q: { en: 'Which country in South America borders the most other countries?', zh: '南美洲哪个国家接壤的邻国最多？' },
    a: { en: 'Brazil', zh: '巴西' },
    why: {
      en: 'Brazil borders 10 countries and territories, every South American country except Chile and Ecuador.',
      zh: '巴西与 10 个国家和地区接壤，南美洲只有智利和厄瓜多尔不与它相邻。',
    },
  },
  {
    id: 'trivia-15',
    cat: 'trivia',
    level: 'medium',
    q: { en: 'Which is the largest island in the Mediterranean Sea?', zh: '地中海里最大的岛屿是哪个？' },
    a: { en: 'Sicily, Italy', zh: '意大利的西西里岛' },
    why: {
      en: 'Sicily covers about 25,700 square kilometres, just ahead of Sardinia; its triangular shape once led the Greeks to call it Trinacria.',
      zh: '西西里岛面积约 2.57 万平方千米，略大于撒丁岛；它形似三角形，古希腊人因此称它「特里纳克里亚」。',
    },
  },
];

/** 按分类过滤（保持 BANK_CATEGORIES 顺序） */
export const bankByCategory = (cat: BankCategory): BankQuestion[] => BANK_QUESTIONS.filter((q) => q.cat === cat);

/** 分类元信息 */
export const categoryMeta = (cat: BankCategory): BankCategoryMeta =>
  BANK_CATEGORIES.find((c) => c.id === cat) || BANK_CATEGORIES[0];

// ===== 日 / 韩覆盖层 =====
// 译文写入 en 槽位：dataKey('ja'|'ko') 仍返回 'en'，页面取值与搜索逻辑无需改动。
const BANK_PATCHES: Record<'ja' | 'ko', BankQuestionPatchMap> = {
  ja: BANK_QUESTIONS_JA,
  ko: BANK_QUESTIONS_KO,
};
const localizedBankCache: Partial<Record<'ja' | 'ko', BankQuestion[]>> = {};

export function getBankQuestions(lang: Lang = 'zh'): BankQuestion[] {
  if (lang !== 'ja' && lang !== 'ko') return BANK_QUESTIONS;
  if (!localizedBankCache[lang]) {
    const patch = BANK_PATCHES[lang];
    localizedBankCache[lang] = BANK_QUESTIONS.map((q) => {
      const p = patch[q.id];
      if (!p) return q;
      return {
        ...q,
        q: { ...q.q, en: p.q },
        a: { ...q.a, en: p.a },
        why: { ...q.why, en: p.why },
      };
    });
  }
  return localizedBankCache[lang]!;
}
