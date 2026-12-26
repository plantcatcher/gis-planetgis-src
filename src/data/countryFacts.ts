// 国别事实页数据（/countries 与 /countries/:slug）：8 个主要英语市场与经济体国家。
//
// 人口统一采用 World Bank 2024 年总人口估计（四舍五入到千位/万位），面积采用常用
// 总面积口径（法国为本土面积并在字段里注明含海外领地口径），均标注年份与口径。
// 每国包含：事实表、两段介绍、3 条冷知识、地图 slug、4 道自测题、4 条 FAQ。

import type { Lang } from '@/i18n/config';
import type { CountryFactsPatch } from './countryFacts.i18n';
import { COUNTRY_FACTS_JA } from './countryFacts.ja';
import { COUNTRY_FACTS_KO } from './countryFacts.ko';

export interface BilingualText {
  en: string;
  zh: string;
}

export interface CountryDidYouKnow {
  title: BilingualText;
  text: BilingualText;
}

export interface CountryFaq {
  q: BilingualText;
  a: BilingualText;
}

export interface CountryQuizQuestion {
  id: string;
  q: BilingualText;
  options: BilingualText[];
  /** 正确选项下标 */
  answer: number;
  why: BilingualText;
}

export interface CountryFact {
  slug: string;
  /** flagcdn / public/flags 文件代码 */
  code: string;
  name: BilingualText;
  official: BilingualText;
  metaTitle: BilingualText;
  metaDesc: BilingualText;
  tagline: BilingualText;
  continent: BilingualText;
  capital: BilingualText;
  /** 用于速查与对比表 */
  population: BilingualText;
  pop2024: number;
  area: BilingualText;
  areaKm2: number;
  currency: BilingualText;
  languages: BilingualText;
  government: BilingualText;
  divisions: BilingualText;
  highestPoint: BilingualText;
  intro: BilingualText[];
  didYouKnow: CountryDidYouKnow[];
  /** 现有互动地图（public/maps/<slug>/index.html 与 /maps/<slug> 详情页） */
  mapSlug: string;
  quiz: CountryQuizQuestion[];
  faqs: CountryFaq[];
}

export const COUNTRY_FACTS: CountryFact[] = [
  // ─────────────────────────────────── USA ───────────────────────────────────
  {
    slug: 'usa',
    code: 'us',
    name: { en: 'United States', zh: '美国' },
    official: { en: 'United States of America', zh: '美利坚合众国' },
    metaTitle: {
      en: 'USA Facts for Kids: Capital, Population, Map & Quiz - Planet Catcher',
      zh: '美国事实速览：首都、人口、面积与地图 - 星球小捕手',
    },
    metaDesc: {
      en: 'United States fact sheet for students: capital Washington, D.C., population 340 million, area 9.8 million km², dollar, 50 states, an interactive state map and a quick quiz.',
      zh: '美国国别事实页：首都华盛顿哥伦比亚特区、2024 年人口约 3.40 亿、面积约 983 万平方千米、货币美元、50 个州与互动州地图，附自测题与常见问题。',
    },
    tagline: {
      en: 'Fifty states plus the District of Columbia, stretching from the Atlantic to the Pacific and across the Arctic.',
      zh: '50 个州加哥伦比亚特区，横跨大西洋、太平洋与北极圈。',
    },
    continent: { en: 'North America', zh: '北美洲' },
    capital: { en: 'Washington, D.C.', zh: '华盛顿哥伦比亚特区' },
    population: { en: 'About 340.1 million (2024)', zh: '约 3.40 亿（2024 年）' },
    pop2024: 340110988,
    area: { en: '9,833,517 km² (total, including water)', zh: '约 983.4 万平方千米（总面积，含水域）' },
    areaKm2: 9833517,
    currency: { en: 'US dollar (USD)', zh: '美元（USD）' },
    languages: {
      en: 'English is the most widely used language; Spanish is the second most spoken.',
      zh: '英语是使用最广泛的语言，西班牙语位居第二。',
    },
    government: { en: 'Federal presidential constitutional republic', zh: '联邦总统制立宪共和国' },
    divisions: {
      en: '50 states plus the District of Columbia, further divided into counties.',
      zh: '50 个州加哥伦比亚特区，其下设县级行政区。',
    },
    highestPoint: { en: 'Denali, Alaska, 6,190 m', zh: '阿拉斯加州迪纳利峰，6,190 米' },
    intro: [
      {
        en: 'The United States is a country of 50 states covering most of North America south of Canada, plus Alaska in the northwest and Hawaii in the Pacific. Its capital is Washington, D.C., on the east coast, while its largest city is New York City.',
        zh: '美国由 50 个州组成，主体位于北美洲加拿大以南，另有西北部的阿拉斯加和太平洋上的夏威夷。首都是东海岸的华盛顿哥伦比亚特区，最大城市是纽约。',
      },
      {
        en: 'It is the third-largest country by area and the third most populous, with about 340 million people in 2024. The landscape runs from the Rocky Mountains and the Grand Canyon in the west to the Great Lakes and the Mississippi River in the centre and east.',
        zh: '按面积算美国是世界第三大国，人口约 3.4 亿（2024 年），同样位列世界第三。地形从西部的落基山脉和大峡谷，过渡到中东部的大湖区与密西西比河。',
      },
    ],
    didYouKnow: [
      {
        title: { en: 'Alaska is bigger than Texas', zh: '阿拉斯加比得克萨斯还大' },
        text: {
          en: 'Alaska covers about 1.72 million km², more than twice the area of Texas; if it were an independent country it would rank among the world’s 20 largest.',
          zh: '阿拉斯加面积约 172 万平方千米，是得克萨斯州的两倍多；如果它是一个独立国家，面积也能排进世界前 20。',
        },
      },
      {
        title: { en: 'Half the world’s geysers', zh: '世界一半的间歇泉' },
        text: {
          en: 'Yellowstone National Park, mostly in Wyoming, has about 500 geysers — roughly half of all the active geysers on Earth.',
          zh: '主要位于怀俄明州的黄石国家公园有约 500 座间歇泉，约占地球上活间歇泉的一半。',
        },
      },
      {
        title: { en: 'Two states outside the mainland', zh: '两个不在本土的州' },
        text: {
          en: 'Alaska and Hawaii are the only two states that do not touch the other 48, which are called the contiguous United States.',
          zh: '阿拉斯加和夏威夷是仅有的两个不与其余 48 州相连的州，其余 48 州合称「美国本土」。',
        },
      },
    ],
    mapSlug: 'usa-regions',
    quiz: [
      {
        id: 'usa-q1',
        q: { en: 'What is the capital of the United States?', zh: '美国的首都是哪里？' },
        options: [
          { en: 'Washington, D.C.', zh: '华盛顿哥伦比亚特区' },
          { en: 'New York City', zh: '纽约市' },
          { en: 'Philadelphia', zh: '费城' },
          { en: 'Los Angeles', zh: '洛杉矶' },
        ],
        answer: 0,
        why: {
          en: 'Washington, D.C. has been the national capital since 1800 and lies on the Potomac between Maryland and Virginia; it is not part of any state.',
          zh: '华盛顿哥伦比亚特区自 1800 年起就是美国首都，位于马里兰州与弗吉尼亚州之间的波托马克河畔，不属于任何州。',
        },
      },
      {
        id: 'usa-q2',
        q: { en: 'Which state is the largest by area?', zh: '美国面积最大的州是哪个？' },
        options: [
          { en: 'Alaska', zh: '阿拉斯加州' },
          { en: 'Texas', zh: '得克萨斯州' },
          { en: 'California', zh: '加利福尼亚州' },
          { en: 'Montana', zh: '蒙大拿州' },
        ],
        answer: 0,
        why: {
          en: 'Alaska is about 1.72 million km², more than twice the size of second-placed Texas.',
          zh: '阿拉斯加约 172 万平方千米，是第二名得克萨斯州的两倍多。',
        },
      },
      {
        id: 'usa-q3',
        q: {
          en: 'Which national park in Wyoming is famous for the Old Faithful geyser?',
          zh: '怀俄明州哪个国家公园以「老忠实」间歇泉闻名？',
        },
        options: [
          { en: 'Yellowstone', zh: '黄石国家公园' },
          { en: 'Yosemite', zh: '优胜美地国家公园' },
          { en: 'Grand Canyon', zh: '大峡谷国家公园' },
          { en: 'Glacier', zh: '冰川国家公园' },
        ],
        answer: 0,
        why: {
          en: 'Yellowstone, the first national park in the world (1872), holds about half of the planet’s active geysers.',
          zh: '黄石是世界上第一个国家公园（1872 年设立），拥有全球约一半的活间歇泉。',
        },
      },
      {
        id: 'usa-q4',
        q: { en: 'Which river is the largest in the United States by water volume?', zh: '美国流量最大的河流是哪条？' },
        options: [
          { en: 'Mississippi', zh: '密西西比河' },
          { en: 'Colorado', zh: '科罗拉多河' },
          { en: 'Hudson', zh: '哈德逊河' },
          { en: 'Columbia', zh: '哥伦比亚河' },
        ],
        answer: 0,
        why: {
          en: 'The Mississippi drains about 3.2 million km² of the continent and carries more water than any other US river; with the Missouri it runs about 6,300 km.',
          zh: '密西西比河流域约 320 万平方千米，是美国流量最大的河流；与密苏里河合计全长约 6300 千米。',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the capital of the United States?', zh: '美国的首都是哪里？' },
        a: {
          en: 'Washington, D.C., on the Potomac River between Maryland and Virginia. It is a federal district rather than a state and has been the seat of government since 1800.',
          zh: '华盛顿哥伦比亚特区，位于马里兰州和弗吉尼亚州之间的波托马克河畔。它是联邦特区而不是州，自 1800 年起就是联邦政府所在地。',
        },
      },
      {
        q: { en: 'How many states are in the United States?', zh: '美国一共有多少个州？' },
        a: {
          en: 'There are 50 states. The 48 contiguous states form one block between Canada and Mexico; Alaska lies in the northwest and Hawaii is an island chain in the Pacific. Washington, D.C. is a separate federal district.',
          zh: '共 50 个州。本土 48 州在加拿大与墨西哥之间连成一片，阿拉斯加位于西北，夏威夷是太平洋上的岛链；华盛顿哥伦比亚特区是单独的联邦特区。',
        },
      },
      {
        q: { en: 'Which US state has the most people?', zh: '美国人口最多的州是哪个？' },
        a: {
          en: 'California is the most populous state, with about 39 million residents. Wyoming is the least populous, with fewer than 600,000 people.',
          zh: '加利福尼亚州人口最多，约 3900 万人；怀俄明州人口最少，不到 60 万人。',
        },
      },
      {
        q: { en: 'What languages do people speak in the United States?', zh: '美国人主要说什么语言？' },
        a: {
          en: 'English is the most widely used language and the de facto national language. Spanish is the second most common, spoken by more than 40 million people at home, and hundreds of other languages are used in homes across the country.',
          zh: '英语是使用最广泛的语言，也是事实上的通用语。西班牙语位居第二，超过 4000 万人在家中使用，此外全国家庭中还使用数百种其他语言。',
        },
      },
    ],
  },

  // ─────────────────────────────────── UK ───────────────────────────────────
  {
    slug: 'uk',
    code: 'gb',
    name: { en: 'United Kingdom', zh: '英国' },
    official: { en: 'United Kingdom of Great Britain and Northern Ireland', zh: '大不列颠及北爱尔兰联合王国' },
    metaTitle: {
      en: 'UK Facts for Kids: Capital, Population, Map & Quiz - Planet Catcher',
      zh: '英国事实速览：首都、人口、面积与地图 - 星球小捕手',
    },
    metaDesc: {
      en: 'United Kingdom fact sheet: capital London, population 69 million, area 243,610 km², pound sterling, four nations, interactive regions map and a short quiz.',
      zh: '英国国别事实页：首都伦敦、2024 年人口约 6923 万、面积约 24.36 万平方千米、货币英镑、四个构成国与互动行政区地图，附自测题与常见问题。',
    },
    tagline: {
      en: 'Four nations on the islands of Great Britain and Ireland, from the Scottish Highlands to the coast of Northern Ireland, with London as the capital.',
      zh: '大不列颠岛与爱尔兰岛上的四个构成国，从苏格兰高地到北爱尔兰海岸，首都是伦敦。',
    },
    continent: { en: 'Europe', zh: '欧洲' },
    capital: { en: 'London', zh: '伦敦' },
    population: { en: 'About 69.2 million (2024)', zh: '约 6923 万（2024 年）' },
    pop2024: 69226000,
    area: { en: '243,610 km²', zh: '约 24.36 万平方千米' },
    areaKm2: 243610,
    currency: { en: 'Pound sterling (GBP)', zh: '英镑（GBP）' },
    languages: {
      en: 'English is the main language; Welsh, Scottish Gaelic and Irish are spoken in parts of the country.',
      zh: '英语是主要语言，威尔士语、苏格兰盖尔语和爱尔兰语在部分地区使用。',
    },
    government: { en: 'Parliamentary constitutional monarchy', zh: '议会制君主立宪制' },
    divisions: {
      en: 'Four constituent countries: England, Scotland, Wales and Northern Ireland.',
      zh: '四个构成国：英格兰、苏格兰、威尔士和北爱尔兰。',
    },
    highestPoint: { en: 'Ben Nevis, Scotland, 1,345 m', zh: '苏格兰本尼维斯山，1,345 米' },
    intro: [
      {
        en: 'The United Kingdom is made up of four nations on the two large islands of Great Britain and Ireland: England, Scotland and Wales on Great Britain, and Northern Ireland on the island of Ireland. London is the capital and largest city.',
        zh: '英国由大不列颠岛和爱尔兰岛上的四个构成国组成：英格兰、苏格兰和威尔士位于大不列颠岛，北爱尔兰位于爱尔兰岛。首都是伦敦，也是最大城市。',
      },
      {
        en: 'With about 69 million people on some 244,000 km², it is the third most populous country in Europe. The landscape runs from the Scottish Highlands and the mountains of Wales to the rolling lowlands of eastern England.',
        zh: '英国人口约 6923 万，面积约 24.4 万平方千米，是欧洲人口第三多的国家。地形从苏格兰高地和威尔士山区延伸到英格兰东部平缓的低地。',
      },
    ],
    didYouKnow: [
      {
        title: { en: 'A wall 117 km long', zh: '117 千米长的长城墙' },
        text: {
          en: 'Hadrian’s Wall was begun by the Romans in AD 122 and ran about 117 km across northern England, marking the edge of the Roman Empire.',
          zh: '哈德良长城由古罗马人始建于公元 122 年，横贯英格兰北部约 117 千米，曾是罗马帝国的边界。',
        },
      },
      {
        title: { en: 'The world’s oldest metro', zh: '世界最古老的地铁' },
        text: {
          en: 'The London Underground opened in 1863, making it the oldest underground railway in the world.',
          zh: '伦敦地铁于 1863 年通车，是世界上最早的地下铁路。',
        },
      },
      {
        title: { en: 'No single written constitution', zh: '没有一部成文宪法' },
        text: {
          en: 'The UK has no single written constitution; its rules come from Acts of Parliament, court decisions and long-standing conventions.',
          zh: '英国没有一部统一的成文宪法，其制度规则来自议会法案、法院判例和长期形成的宪制惯例。',
        },
      },
    ],
    mapSlug: 'uk-regions',
    quiz: [
      {
        id: 'uk-q1',
        q: { en: 'Which four countries make up the United Kingdom?', zh: '英国由哪四个构成国组成？' },
        options: [
          { en: 'England, Scotland, Wales and Northern Ireland', zh: '英格兰、苏格兰、威尔士、北爱尔兰' },
          { en: 'England, Scotland, Wales and the Republic of Ireland', zh: '英格兰、苏格兰、威尔士、爱尔兰' },
          { en: 'England, Scotland, Cornwall and Wales', zh: '英格兰、苏格兰、康沃尔、威尔士' },
          { en: 'Great Britain, Ireland, the Isle of Man and the Channel Islands', zh: '大不列颠、爱尔兰、马恩岛、海峡群岛' },
        ],
        answer: 0,
        why: {
          en: 'The UK is England, Scotland, Wales and Northern Ireland. Great Britain is the island of England, Scotland and Wales; the Republic of Ireland is an independent state.',
          zh: '英国由英格兰、苏格兰、威尔士和北爱尔兰组成。大不列颠指英格兰、苏格兰和威尔士所在的岛；爱尔兰是独立国家。',
        },
      },
      {
        id: 'uk-q2',
        q: { en: 'What is the capital of Scotland?', zh: '苏格兰的首府是哪里？' },
        options: [
          { en: 'Glasgow', zh: '格拉斯哥' },
          { en: 'Edinburgh', zh: '爱丁堡' },
          { en: 'Aberdeen', zh: '阿伯丁' },
          { en: 'Dundee', zh: '邓迪' },
        ],
        answer: 1,
        why: {
          en: 'Edinburgh is the capital of Scotland and the seat of the Scottish Parliament; Glasgow is its largest city.',
          zh: '爱丁堡是苏格兰首府和苏格兰议会所在地；格拉斯哥是苏格兰最大城市。',
        },
      },
      {
        id: 'uk-q3',
        q: { en: 'What is the highest mountain in the United Kingdom?', zh: '英国最高的山峰是哪座？' },
        options: [
          { en: 'Ben Nevis', zh: '本尼维斯山' },
          { en: 'Snowdon', zh: '斯诺登山' },
          { en: 'Scafell Pike', zh: '斯科费尔峰' },
          { en: 'Ben Macdui', zh: '本麦克杜伊山' },
        ],
        answer: 0,
        why: {
          en: 'Ben Nevis in the Scottish Highlands rises 1,345 m. Snowdon in Wales (1,085 m) and Scafell Pike in England (978 m) lead their own nations.',
          zh: '苏格兰高地的本尼维斯山海拔 1345 米，是英国最高峰；威尔士的斯诺登山（1085 米）和英格兰的斯科费尔峰（978 米）分列各自地区之首。',
        },
      },
      {
        id: 'uk-q4',
        q: { en: 'Which of these is NOT part of the United Kingdom?', zh: '以下哪个不属于英国？' },
        options: [
          { en: 'England', zh: '英格兰' },
          { en: 'Wales', zh: '威尔士' },
          { en: 'Republic of Ireland', zh: '爱尔兰' },
          { en: 'Northern Ireland', zh: '北爱尔兰' },
        ],
        answer: 2,
        why: {
          en: 'The Republic of Ireland is an independent country that shares the island of Ireland with Northern Ireland.',
          zh: '爱尔兰是独立国家，与北爱尔兰共同位于爱尔兰岛上。',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the difference between the UK and Great Britain?', zh: '英国和大不列颠有什么区别？' },
        a: {
          en: 'Great Britain is the island that contains England, Scotland and Wales. The United Kingdom is the political union of those three nations plus Northern Ireland, which lies on the island of Ireland.',
          zh: '大不列颠是包含英格兰、苏格兰和威尔士的那座岛；英国则是这三个构成国加上位于爱尔兰岛上的北爱尔兰组成的政治联合体。',
        },
      },
      {
        q: { en: 'What are the capitals of the four nations?', zh: '四个构成国的首府分别在哪里？' },
        a: {
          en: 'London is the capital of England and of the UK as a whole. Edinburgh is the capital of Scotland, Cardiff of Wales and Belfast of Northern Ireland.',
          zh: '伦敦是英格兰和整个英国的首都；爱丁堡是苏格兰首府，加的夫是威尔士首府，贝尔法斯特是北爱尔兰首府。',
        },
      },
      {
        q: { en: 'Does the UK use the euro?', zh: '英国使用欧元吗？' },
        a: {
          en: 'No. The United Kingdom uses pound sterling (GBP). It was a member of the European Union until 2020 but kept its own currency throughout.',
          zh: '不使用。英国使用英镑（GBP）。它在 2020 年前曾是欧盟成员国，但一直保留自己的货币。',
        },
      },
      {
        q: { en: 'What is the highest mountain in the UK?', zh: '英国最高的山是哪座？' },
        a: {
          en: 'Ben Nevis in Scotland, at 1,345 m. The second highest is Snowdon in Wales at 1,085 m, and the highest in England is Scafell Pike at 978 m.',
          zh: '苏格兰的本尼维斯山，海拔 1345 米。第二高的是威尔士的斯诺登山（1085 米），英格兰最高的是斯科费尔峰（978 米）。',
        },
      },
    ],
  },

  // ─────────────────────────────────── Canada ───────────────────────────────────
  {
    slug: 'canada',
    code: 'ca',
    name: { en: 'Canada', zh: '加拿大' },
    official: { en: 'Canada', zh: '加拿大' },
    metaTitle: {
      en: 'Canada Facts: Capital, Population, Map & Quiz - Planet Catcher',
      zh: '加拿大事实速览：首都、人口、面积与地图 - 星球小捕手',
    },
    metaDesc: {
      en: 'Canada fact sheet for students: capital Ottawa, population 41 million, area 9.98 million km², Canadian dollar, 10 provinces and 3 territories, map and quiz.',
      zh: '加拿大国别事实页：首都渥太华、2024 年人口约 4129 万、面积约 998.5 万平方千米、货币加元、10 省 3 地区与互动行政区地图，附自测题与常见问题。',
    },
    tagline: {
      en: 'The second-largest country in the world, with ten provinces, three territories and coastlines on three oceans.',
      zh: '世界面积第二大国，拥有 10 个省、3 个地区和三大洋的海岸线。',
    },
    continent: { en: 'North America', zh: '北美洲' },
    capital: { en: 'Ottawa', zh: '渥太华' },
    population: { en: 'About 41.3 million (2024)', zh: '约 4129 万（2024 年）' },
    pop2024: 41288600,
    area: { en: '9,984,670 km²', zh: '约 998.5 万平方千米' },
    areaKm2: 9984670,
    currency: { en: 'Canadian dollar (CAD)', zh: '加元（CAD）' },
    languages: {
      en: 'English and French are the two official federal languages.',
      zh: '英语和法语是联邦层面的两种官方语言。',
    },
    government: { en: 'Federal parliamentary constitutional monarchy', zh: '联邦议会制君主立宪制' },
    divisions: {
      en: '10 provinces and 3 territories.',
      zh: '10 个省和 3 个地区。',
    },
    highestPoint: { en: 'Mount Logan, Yukon, 5,959 m', zh: '育空地区洛根峰，5,959 米' },
    intro: [
      {
        en: 'Canada is the second-largest country in the world by area, stretching from the Atlantic Ocean to the Pacific and north to the Arctic Ocean. Its capital is Ottawa in Ontario, and its largest city is Toronto.',
        zh: '加拿大是世界上面积第二大的国家，从大西洋延伸到太平洋，北抵北冰洋。首都是安大略省的渥太华，最大城市是多伦多。',
      },
      {
        en: 'Most Canadians live within a few hundred kilometres of the southern border with the United States. The north is sparsely populated and holds more lakes than the rest of the world combined.',
        zh: '大多数加拿大人居住在与美国接壤的南部边境以北几百千米范围内。北部人烟稀少，湖泊数量超过世界其他地区的总和。',
      },
    ],
    didYouKnow: [
      {
        title: { en: 'The longest coastline', zh: '最长的海岸线' },
        text: {
          en: 'Canada has about 202,080 km of coastline, including its Arctic islands — the longest of any country in the world.',
          zh: '算上北极群岛，加拿大海岸线长约 202,080 千米，是世界上海岸线最长的国家。',
        },
      },
      {
        title: { en: 'More lakes than the rest of the world', zh: '湖泊数量世界之最' },
        text: {
          en: 'Glaciers carved millions of lake basins into the Canadian Shield, giving Canada more lake area than any other country.',
          zh: '冰川在加拿大地盾上刨出数百万个湖盆，使加拿大的湖泊面积居世界第一。',
        },
      },
      {
        title: { en: 'Highest tides on Earth', zh: '世界最大的潮差' },
        text: {
          en: 'The Bay of Fundy, between Nova Scotia and New Brunswick, has tides that can rise and fall by up to 16 metres.',
          zh: '位于新斯科舍省与新不伦瑞克省之间的芬迪湾，潮水涨落差最高可达 16 米。',
        },
      },
    ],
    mapSlug: 'can-regions',
    quiz: [
      {
        id: 'canada-q1',
        q: { en: 'What is the capital of Canada?', zh: '加拿大的首都是哪里？' },
        options: [
          { en: 'Toronto', zh: '多伦多' },
          { en: 'Ottawa', zh: '渥太华' },
          { en: 'Montreal', zh: '蒙特利尔' },
          { en: 'Vancouver', zh: '温哥华' },
        ],
        answer: 1,
        why: {
          en: 'Ottawa, in Ontario, was chosen by Queen Victoria in 1857 as a compromise between English- and French-speaking regions. Toronto is the largest city, not the capital.',
          zh: '安大略省的渥太华是 1857 年由维多利亚女王选定的折中首都，兼顾英语区与法语区。多伦多是最大城市，但不是首都。',
        },
      },
      {
        id: 'canada-q2',
        q: { en: 'How many provinces does Canada have?', zh: '加拿大有多少个省？' },
        options: [
          { en: '6', zh: '6 个' },
          { en: '10', zh: '10 个' },
          { en: '13', zh: '13 个' },
          { en: '50', zh: '50 个' },
        ],
        answer: 1,
        why: {
          en: 'Canada has 10 provinces and 3 territories. The provinces are Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, Prince Edward Island, Quebec and Saskatchewan.',
          zh: '加拿大有 10 个省和 3 个地区。10 省分别是艾伯塔、不列颠哥伦比亚、马尼托巴、新不伦瑞克、纽芬兰与拉布拉多、新斯科舍、安大略、爱德华王子岛、魁北克和萨斯喀彻温。',
        },
      },
      {
        id: 'canada-q3',
        q: { en: 'Which country has the longest coastline in the world?', zh: '世界上海岸线最长的国家是哪个？' },
        options: [
          { en: 'Russia', zh: '俄罗斯' },
          { en: 'Australia', zh: '澳大利亚' },
          { en: 'Canada', zh: '加拿大' },
          { en: 'Indonesia', zh: '印度尼西亚' },
        ],
        answer: 2,
        why: {
          en: 'Canada’s coastline is about 202,080 km including its Arctic islands, followed by Norway and Indonesia.',
          zh: '算上北极群岛，加拿大海岸线约 202,080 千米，居世界第一，其后是挪威和印度尼西亚。',
        },
      },
      {
        id: 'canada-q4',
        q: { en: 'Which two languages are official at the federal level in Canada?', zh: '加拿大联邦层面的两种官方语言是什么？' },
        options: [
          { en: 'English and French', zh: '英语和法语' },
          { en: 'English and Spanish', zh: '英语和西班牙语' },
          { en: 'French and Inuktitut', zh: '法语和因纽特语' },
          { en: 'English only', zh: '只有英语' },
        ],
        answer: 0,
        why: {
          en: 'The Official Languages Act of 1969 made English and French the two official federal languages; Quebec is the mainly French-speaking province.',
          zh: '1969 年《官方语言法》确定英语和法语为联邦两种官方语言；魁北克省以法语为主。',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the capital of Canada?', zh: '加拿大的首都是哪里？' },
        a: {
          en: 'Ottawa, in eastern Ontario. It was chosen in 1857 as a compromise between the English-speaking and French-speaking parts of the country. Toronto is the largest city.',
          zh: '安大略省东部的渥太华，1857 年作为英法两大语言区之间的折中选择被定为首都。多伦多是最大城市。',
        },
      },
      {
        q: { en: 'What are the provinces and territories of Canada?', zh: '加拿大的省和地区有哪些？' },
        a: {
          en: 'The 10 provinces are Alberta, British Columbia, Manitoba, New Brunswick, Newfoundland and Labrador, Nova Scotia, Ontario, Prince Edward Island, Quebec and Saskatchewan. The 3 territories are the Northwest Territories, Nunavut and Yukon.',
          zh: '10 个省是艾伯塔、不列颠哥伦比亚、马尼托巴、新不伦瑞克、纽芬兰与拉布拉多、新斯科舍、安大略、爱德华王子岛、魁北克和萨斯喀彻温；3 个地区是西北地区、努纳武特和育空。',
        },
      },
      {
        q: { en: 'Why are English and French both official languages?', zh: '为什么英语和法语都是官方语言？' },
        a: {
          en: 'Canada was formed in 1867 from British colonies where both languages were spoken, and Quebec remains mainly French-speaking. The Official Languages Act of 1969 confirmed both as official federal languages.',
          zh: '加拿大 1867 年由同时使用英法两种语言的英属殖民地联合而成，魁北克至今以法语为主。1969 年《官方语言法》确认两者同为联邦官方语言。',
        },
      },
      {
        q: { en: 'Is Canada the largest country in the world?', zh: '加拿大是世界面积最大的国家吗？' },
        a: {
          en: 'No. Canada is second by total area after Russia, at about 9.98 million km². It does have the longest coastline of any country.',
          zh: '不是。加拿大总面积约 998.5 万平方千米，仅次于俄罗斯，排名世界第二；但它的海岸线长度居世界第一。',
        },
      },
    ],
  },

  // ─────────────────────────────────── India ───────────────────────────────────
  {
    slug: 'india',
    code: 'in',
    name: { en: 'India', zh: '印度' },
    official: { en: 'Republic of India', zh: '印度共和国' },
    metaTitle: {
      en: 'India Facts for Kids: Capital, Population, Map & Quiz - Planet Catcher',
      zh: '印度事实速览：首都、人口、面积与地图 - 星球小捕手',
    },
    metaDesc: {
      en: 'India fact sheet: capital New Delhi, population 1.45 billion, area 3.29 million km², rupee, 28 states, 8 union territories, interactive map and a quick quiz.',
      zh: '印度国别事实页：首都新德里、2024 年人口约 14.51 亿、面积约 328.7 万平方千米、货币卢比、28 个邦与 8 个中央直辖区、互动地图，附自测题与常见问题。',
    },
    tagline: {
      en: 'More than 1.4 billion people, 28 states and 8 union territories, from the Himalaya to the Indian Ocean.',
      zh: '超过 14 亿人口、28 个邦与 8 个中央直辖区，从喜马拉雅山到印度洋。',
    },
    continent: { en: 'Asia', zh: '亚洲' },
    capital: { en: 'New Delhi', zh: '新德里' },
    population: { en: 'About 1.45 billion (2024)', zh: '约 14.51 亿（2024 年）' },
    pop2024: 1450935791,
    area: { en: '3,287,263 km²', zh: '约 328.7 万平方千米' },
    areaKm2: 3287263,
    currency: { en: 'Indian rupee (INR)', zh: '印度卢比（INR）' },
    languages: {
      en: 'Hindi and English are the official languages of the Union; 22 languages are listed in the Constitution.',
      zh: '印地语和英语是联邦官方语言，宪法附表列出 22 种语言。',
    },
    government: { en: 'Federal parliamentary republic', zh: '联邦议会制共和国' },
    divisions: {
      en: '28 states and 8 union territories.',
      zh: '28 个邦和 8 个中央直辖区。',
    },
    highestPoint: { en: 'Kangchenjunga, 8,586 m', zh: '干城章嘉峰，8,586 米' },
    intro: [
      {
        en: 'India is a country of 28 states and 8 union territories in South Asia, on the Indian Ocean. It is the most populous country in the world, with about 1.45 billion people in 2024, and the seventh-largest by area.',
        zh: '印度是位于南亚、面向印度洋的国家，由 28 个邦和 8 个中央直辖区组成。2024 年人口约 14.5 亿，是世界人口第一大国，面积位列世界第七。',
      },
      {
        en: 'The country is bounded by the Himalaya in the north, the Arabian Sea on the west and the Bay of Bengal on the east. The capital is New Delhi in the north, and Mumbai and Kolkata are among its largest cities.',
        zh: '印度北靠喜马拉雅山，西临阿拉伯海，东濒孟加拉湾。首都是北部的新德里，孟买和加尔各答是最大的城市之一。',
      },
    ],
    didYouKnow: [
      {
        title: { en: 'English in schools and courts', zh: '英语在学校与法院' },
        text: {
          en: 'India uses English alongside Hindi in national administration, higher education and the courts, making it one of the largest English-speaking countries in the world.',
          zh: '印度在国家行政、高等教育和法院中同时使用英语与印地语，是世界上使用英语人口最多的国家之一。',
        },
      },
      {
        title: { en: 'The world’s largest mangrove forest', zh: '世界最大的红树林' },
        text: {
          en: 'The Sundarbans in the Ganges delta, shared with Bangladesh, is the largest mangrove forest on Earth and a habitat of the Bengal tiger.',
          zh: '恒河三角洲的孙德尔本斯与孟加拉国共有，是世界上最大的红树林，也是孟加拉虎的栖息地。',
        },
      },
      {
        title: { en: 'A huge railway network', zh: '庞大的铁路网' },
        text: {
          en: 'India’s railway network is the fourth-largest in the world by route length and carries millions of passengers every day.',
          zh: '印度铁路网按运营里程算位居世界第四，每天运送数百万旅客。',
        },
      },
    ],
    mapSlug: 'ind-regions',
    quiz: [
      {
        id: 'india-q1',
        q: { en: 'What is the capital of India?', zh: '印度的首都是哪里？' },
        options: [
          { en: 'Mumbai', zh: '孟买' },
          { en: 'Kolkata', zh: '加尔各答' },
          { en: 'New Delhi', zh: '新德里' },
          { en: 'Chennai', zh: '金奈' },
        ],
        answer: 2,
        why: {
          en: 'New Delhi was planned by British architects and became the capital in 1931, replacing Calcutta (now Kolkata).',
          zh: '新德里由英国建筑师规划，1931 年取代加尔各答成为首都。',
        },
      },
      {
        id: 'india-q2',
        q: { en: 'Which country has the largest population in the world?', zh: '世界上人口最多的国家是哪个？' },
        options: [
          { en: 'China', zh: '中国' },
          { en: 'India', zh: '印度' },
          { en: 'United States', zh: '美国' },
          { en: 'Indonesia', zh: '印度尼西亚' },
        ],
        answer: 1,
        why: {
          en: 'India overtook China in 2023; the World Bank estimated about 1.45 billion people in India in 2024, compared with about 1.41 billion in China.',
          zh: '印度在 2023 年超过中国；世界银行估计 2024 年印度人口约 14.5 亿，中国约 14.1 亿。',
        },
      },
      {
        id: 'india-q3',
        q: { en: 'What is the highest mountain in India?', zh: '印度最高的山峰是哪座？' },
        options: [
          { en: 'Nanda Devi', zh: '楠达德维峰' },
          { en: 'Kangchenjunga', zh: '干城章嘉峰' },
          { en: 'Mount Everest', zh: '珠穆朗玛峰' },
          { en: 'K2', zh: '乔戈里峰' },
        ],
        answer: 1,
        why: {
          en: 'Kangchenjunga (8,586 m), on the border with Nepal, is the highest point in India and the third-highest mountain in the world.',
          zh: '位于印度与尼泊尔边界的干城章嘉峰（8586 米）是印度最高点，也是世界第三高峰。',
        },
      },
      {
        id: 'india-q4',
        q: { en: 'How many states does India have?', zh: '印度有多少个邦？' },
        options: [
          { en: '22', zh: '22 个' },
          { en: '28', zh: '28 个' },
          { en: '36', zh: '36 个' },
          { en: '50', zh: '50 个' },
        ],
        answer: 1,
        why: {
          en: 'India has 28 states and 8 union territories; the Constitution also lists 22 scheduled languages.',
          zh: '印度有 28 个邦和 8 个中央直辖区；宪法附表还列出 22 种语言。',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the capital of India?', zh: '印度的首都是哪里？' },
        a: {
          en: 'New Delhi, in northern India. It was designed by British architects Edwin Lutyens and Herbert Baker and became the capital in 1931, replacing Calcutta. It sits inside the larger National Capital Territory of Delhi.',
          zh: '印度北部的新德里，由英国建筑师勒琴斯和贝克设计，1931 年取代加尔各答成为首都，位于更大的德里国家首都辖区之内。',
        },
      },
      {
        q: { en: 'How many states and union territories does India have?', zh: '印度有多少个邦和中央直辖区？' },
        a: {
          en: 'India has 28 states and 8 union territories. States have their own elected governments, while union territories are administered by the central government, some with their own legislatures.',
          zh: '印度有 28 个邦和 8 个中央直辖区。邦有自己的民选政府；中央直辖区由联邦政府管辖，其中部分设有地方议会。',
        },
      },
      {
        q: { en: 'What languages are official in India?', zh: '印度的官方语言是什么？' },
        a: {
          en: 'Hindi and English are the official languages of the Union government. The Constitution lists 22 scheduled languages, and individual states may also adopt their own official languages.',
          zh: '印地语和英语是联邦政府的官方语言。宪法附表列出 22 种语言，各邦也可以采用自己的官方语言。',
        },
      },
      {
        q: { en: 'Is India the largest country by area?', zh: '印度是面积最大的国家吗？' },
        a: {
          en: 'No. India is seventh by area at about 3.29 million km², behind Russia, Canada, China, the United States, Brazil and Australia. It is first by population.',
          zh: '不是。印度面积约 329 万平方千米，排在俄罗斯、加拿大、中国、美国、巴西、澳大利亚之后，位列第七；人口则居世界第一。',
        },
      },
    ],
  },

  // ─────────────────────────────────── Australia ───────────────────────────────────
  {
    slug: 'australia',
    code: 'au',
    name: { en: 'Australia', zh: '澳大利亚' },
    official: { en: 'Commonwealth of Australia', zh: '澳大利亚联邦' },
    metaTitle: {
      en: 'Australia Facts: Capital, Population, Map & Quiz - Planet Catcher',
      zh: '澳大利亚事实速览：首都、人口、面积与地图 - 星球小捕手',
    },
    metaDesc: {
      en: 'Australia fact sheet: capital Canberra, population 27 million, area 7.69 million km², Australian dollar, 6 states, 2 territories, interactive map and quiz.',
      zh: '澳大利亚国别事实页：首都堪培拉、2024 年人口约 2720 万、面积约 769 万平方千米、货币澳元、6 个州与 2 个主要领地、互动地图，附自测题与常见问题。',
    },
    tagline: {
      en: 'Six states, two mainland territories and the only country that covers an entire continent.',
      zh: '六个州、两个主要领地，也是唯一独占一整块大陆的国家。',
    },
    continent: { en: 'Oceania', zh: '大洋洲' },
    capital: { en: 'Canberra', zh: '堪培拉' },
    population: { en: 'About 27.2 million (2024)', zh: '约 2720 万（2024 年）' },
    pop2024: 27196812,
    area: { en: '7,692,024 km²', zh: '约 769.2 万平方千米' },
    areaKm2: 7692024,
    currency: { en: 'Australian dollar (AUD)', zh: '澳元（AUD）' },
    languages: {
      en: 'English is the de facto national language; more than 300 languages are spoken in Australian homes.',
      zh: '英语是事实上的通用语言；澳大利亚家庭中使用 300 多种语言。',
    },
    government: { en: 'Federal parliamentary constitutional monarchy', zh: '联邦议会制君主立宪制' },
    divisions: {
      en: '6 states and 2 main territories (plus small external territories).',
      zh: '6 个州和 2 个主要领地（另有若干海外领地）。',
    },
    highestPoint: { en: 'Mount Kosciuszko, 2,228 m (mainland)', zh: '科修斯科山，2,228 米（大陆最高点）' },
    intro: [
      {
        en: 'Australia is the world’s sixth-largest country and the only one that covers an entire continent. It lies between the Indian and Pacific Oceans, with Indonesia and Papua New Guinea to the north and Antarctica far to the south.',
        zh: '澳大利亚是世界面积第六大国，也是唯一独占一整块大陆的国家。它位于印度洋与太平洋之间，北邻印度尼西亚和巴布亚新几内亚，南边远处是南极洲。',
      },
      {
        en: 'About 27 million people live in Australia, mostly along the east and southeast coasts. Canberra was planned as a compromise capital between Sydney and Melbourne; Sydney, Melbourne and Brisbane are the largest cities.',
        zh: '澳大利亚人口约 2720 万，主要集中在东部和东南部沿海。堪培拉是为调停悉尼与墨尔本的首都之争而规划的新城；悉尼、墨尔本和布里斯班是最大城市。',
      },
    ],
    didYouKnow: [
      {
        title: { en: 'The Great Barrier Reef', zh: '大堡礁' },
        text: {
          en: 'The Great Barrier Reef stretches more than 2,000 km along the Queensland coast and is the largest coral reef system in the world.',
          zh: '大堡礁沿昆士兰州海岸延伸 2000 多千米，是世界上最大的珊瑚礁系统。',
        },
      },
      {
        title: { en: 'A road that is a memorial', zh: '一条公路也是一座纪念碑' },
        text: {
          en: 'The Great Ocean Road in Victoria was built by returned soldiers between 1919 and 1932 and is often described as the world’s largest war memorial.',
          zh: '维多利亚州的大洋路建于 1919 至 1932 年间，由一战归国士兵修建，常被称为世界上最大的战争纪念碑。',
        },
      },
      {
        title: { en: 'A higher peak offshore', zh: '海外领地的更高峰' },
        text: {
          en: 'Mount Kosciuszko (2,228 m) is the highest point on the Australian mainland, but Mawson Peak on remote Heard Island rises to about 2,745 m.',
          zh: '科修斯科山（2228 米）是澳大利亚大陆最高点，但偏远赫德岛上的莫森峰海拔约 2745 米，更高。',
        },
      },
    ],
    mapSlug: 'au-regions',
    quiz: [
      {
        id: 'australia-q1',
        q: { en: 'What is the capital of Australia?', zh: '澳大利亚的首都是哪里？' },
        options: [
          { en: 'Sydney', zh: '悉尼' },
          { en: 'Melbourne', zh: '墨尔本' },
          { en: 'Canberra', zh: '堪培拉' },
          { en: 'Brisbane', zh: '布里斯班' },
        ],
        answer: 2,
        why: {
          en: 'Canberra was purpose-built as a compromise between Sydney and Melbourne and became the capital in 1927.',
          zh: '堪培拉是为调停悉尼与墨尔本之争而专门建造的，1927 年成为首都。',
        },
      },
      {
        id: 'australia-q2',
        q: { en: 'What is the highest point on the Australian mainland?', zh: '澳大利亚大陆的最高点是什么？' },
        options: [
          { en: 'Mount Kosciuszko', zh: '科修斯科山' },
          { en: 'Mount Uluru', zh: '乌鲁鲁' },
          { en: 'Blue Mountains', zh: '蓝山' },
          { en: 'Mawson Peak', zh: '莫森峰' },
        ],
        answer: 0,
        why: {
          en: 'Mount Kosciuszko in the Snowy Mountains rises 2,228 m. Mawson Peak on Heard Island is higher but lies in an external territory, not on the mainland.',
          zh: '雪山的科修斯科山海拔 2228 米；赫德岛上的莫森峰更高，但属于海外领地，不在大陆上。',
        },
      },
      {
        id: 'australia-q3',
        q: { en: 'How many states does Australia have?', zh: '澳大利亚有多少个州？' },
        options: [
          { en: '4', zh: '4 个' },
          { en: '6', zh: '6 个' },
          { en: '8', zh: '8 个' },
          { en: '10', zh: '10 个' },
        ],
        answer: 1,
        why: {
          en: 'Australia has 6 states — New South Wales, Victoria, Queensland, Western Australia, South Australia and Tasmania — plus 2 main territories.',
          zh: '澳大利亚有 6 个州：新南威尔士、维多利亚、昆士兰、西澳大利亚、南澳大利亚和塔斯马尼亚，另有 2 个主要领地。',
        },
      },
      {
        id: 'australia-q4',
        q: { en: 'Which of these animals is a marsupial native to Australia?', zh: '以下哪种动物是澳大利亚本土的有袋类动物？' },
        options: [
          { en: 'Kangaroo', zh: '袋鼠' },
          { en: 'Elephant', zh: '大象' },
          { en: 'Tiger', zh: '老虎' },
          { en: 'Bison', zh: '野牛' },
        ],
        answer: 0,
        why: {
          en: 'Kangaroos, koalas, wombats and possums are marsupials that carry their young in a pouch; most of them live only in Australia and New Guinea.',
          zh: '袋鼠、考拉、袋熊和负鼠都是有袋类，幼崽在育儿袋中长大，其中大多数只分布在澳大利亚和新几内亚。',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the capital of Australia?', zh: '澳大利亚的首都是哪里？' },
        a: {
          en: 'Canberra, inland between Sydney and Melbourne. It was purpose-built after the two largest cities could not agree on which should be capital, and became the seat of government in 1927.',
          zh: '堪培拉，位于悉尼与墨尔本之间的内陆。两座最大城市无法就定都达成一致后，澳大利亚专门规划了这座新城，1927 年正式成为政府所在地。',
        },
      },
      {
        q: { en: 'How many states and territories does Australia have?', zh: '澳大利亚有多少个州和领地？' },
        a: {
          en: 'There are 6 states (New South Wales, Victoria, Queensland, Western Australia, South Australia and Tasmania) and 2 main territories (the Northern Territory and the Australian Capital Territory, where Canberra lies).',
          zh: '有 6 个州（新南威尔士、维多利亚、昆士兰、西澳大利亚、南澳大利亚、塔斯马尼亚）和 2 个主要领地（北领地和澳大利亚首都领地，堪培拉位于后者）。',
        },
      },
      {
        q: { en: 'Is Australia a country or a continent?', zh: '澳大利亚是国家还是大洲？' },
        a: {
          en: 'Both. Australia is a country, and the continent it sits on is also called Australia. Most English-language atlases call the wider region Oceania, which includes New Zealand, Papua New Guinea and the Pacific islands.',
          zh: '两者都是。澳大利亚是一个国家，它所在的大陆也叫澳大利亚。英语地图册通常把这一整片区域叫大洋洲，包括新西兰、巴布亚新几内亚和太平洋岛国。',
        },
      },
      {
        q: { en: 'What is Australia known for in geography?', zh: '澳大利亚在地理上以什么闻名？' },
        a: {
          en: 'Its wildlife, especially marsupials such as kangaroos and koalas; the Great Barrier Reef; vast dry interior called the Outback; and the Great Ocean Road along its southern coast.',
          zh: '澳大利亚以野生动物闻名，尤其是袋鼠、考拉等有袋类；还有大堡礁、被称为「内陆」的广阔干旱腹地，以及南海岸的大洋路。',
        },
      },
    ],
  },

  // ─────────────────────────────────── Japan ───────────────────────────────────
  {
    slug: 'japan',
    code: 'jp',
    name: { en: 'Japan', zh: '日本' },
    official: { en: 'Japan', zh: '日本国' },
    metaTitle: {
      en: 'Japan Facts for Kids: Capital, Population, Map & Quiz - Planet Catcher',
      zh: '日本事实速览：首都、人口、面积与地图 - 星球小捕手',
    },
    metaDesc: {
      en: 'Japan fact sheet: capital Tokyo, population 124 million, area 378,000 km², yen, 47 prefectures, four main islands, interactive map and a quick quiz.',
      zh: '日本国别事实页：首都东京、2024 年人口约 1.24 亿、面积约 37.8 万平方千米、货币日元、47 个都道府县、互动行政区地图，附自测题与常见问题。',
    },
    tagline: {
      en: 'An island country of four main islands and thousands of smaller ones, with 47 prefectures from Hokkaido to Okinawa.',
      zh: '由四个主要岛屿和数千小岛组成的岛国，47 个都道府县从北海道延伸到冲绳。',
    },
    continent: { en: 'Asia', zh: '亚洲' },
    capital: { en: 'Tokyo', zh: '东京' },
    population: { en: 'About 124.0 million (2024)', zh: '约 1.24 亿（2024 年）' },
    pop2024: 123975371,
    area: { en: '377,975 km²', zh: '约 37.8 万平方千米' },
    areaKm2: 377975,
    currency: { en: 'Yen (JPY)', zh: '日元（JPY）' },
    languages: { en: 'Japanese', zh: '日语' },
    government: { en: 'Unitary parliamentary constitutional monarchy', zh: '单一制议会制君主立宪制' },
    divisions: { en: '47 prefectures.', zh: '47 个都道府县。' },
    highestPoint: { en: 'Mount Fuji, 3,776 m', zh: '富士山，3,776 米' },
    intro: [
      {
        en: 'Japan is an island country off the east coast of Asia, made up of about 14,000 islands. Four of them — Honshu, Hokkaido, Kyushu and Shikoku — hold most of the land and people. The capital, Tokyo, lies on Honshu.',
        zh: '日本是亚洲东海岸外的岛国，由约 1.4 万座岛屿组成，其中本州、北海道、九州和四国四座大岛承载了大部分土地和人口。首都东京位于本州。',
      },
      {
        en: 'With about 124 million people on 378,000 km², Japan is mountainous and densely settled, with most people living on narrow coastal plains. It sits along the Pacific Ring of Fire and has many earthquakes and volcanoes.',
        zh: '日本约 1.24 亿人口居住在 37.8 万平方千米的土地上，山地多、人口密集，大多数人生活在狭长的沿海平原。日本位于环太平洋火山地震带上，地震和火山很多。',
      },
    ],
    didYouKnow: [
      {
        title: { en: '14,125 islands', zh: '14,125 座岛屿' },
        text: {
          en: 'A 2023 government recount found 14,125 islands in Japan, more than double the roughly 6,800 listed before, because the survey counted much smaller islets.',
          zh: '日本政府 2023 年重新清点后确认全国有 14,125 座岛屿，约为此前约 6,800 座的两倍，原因是这次把更小的岛礁也计入了。',
        },
      },
      {
        title: { en: 'Fuji last erupted in 1707', zh: '富士山上一次喷发在 1707 年' },
        text: {
          en: 'Mount Fuji is an active volcano; its last eruption, the Hoei eruption, began in December 1707 and lasted about two weeks.',
          zh: '富士山是一座活火山，最近一次喷发是 1707 年 12 月的「宝永喷发」，持续约两周。',
        },
      },
      {
        title: { en: 'Long life expectancy', zh: '世界领先的预期寿命' },
        text: {
          en: 'Japan has one of the highest life expectancies in the world — about 84 years at birth — thanks to diet, healthcare and public health systems.',
          zh: '日本的预期寿命位居世界前列，出生时约 84 岁，这与饮食、医疗和公共卫生体系密切相关。',
        },
      },
    ],
    mapSlug: 'jp-regions',
    quiz: [
      {
        id: 'japan-q1',
        q: { en: 'What is the capital of Japan?', zh: '日本的首都是哪里？' },
        options: [
          { en: 'Osaka', zh: '大阪' },
          { en: 'Tokyo', zh: '东京' },
          { en: 'Kyoto', zh: '京都' },
          { en: 'Nagoya', zh: '名古屋' },
        ],
        answer: 1,
        why: {
          en: 'Tokyo has been the capital since 1868, when the emperor moved from Kyoto to the city then called Edo and renamed it Tokyo, meaning "eastern capital".',
          zh: '东京自 1868 年起成为首都。当时天皇从京都迁到还叫江户的这座城市，并改名为「东京」，意为东方的都城。',
        },
      },
      {
        id: 'japan-q2',
        q: { en: 'How many prefectures does Japan have?', zh: '日本有多少个都道府县？' },
        options: [
          { en: '43', zh: '43 个' },
          { en: '47', zh: '47 个' },
          { en: '50', zh: '50 个' },
          { en: '54', zh: '54 个' },
        ],
        answer: 1,
        why: {
          en: 'Japan is divided into 47 prefectures: one metropolis (Tokyo), one "circuit" (Hokkaido), two urban prefectures (Osaka and Kyoto) and 43 ordinary prefectures.',
          zh: '日本全国分为 47 个都道府县：1 都（东京都）、1 道（北海道）、2 府（大阪府、京都府）和 43 县。',
        },
      },
      {
        id: 'japan-q3',
        q: { en: 'What is the highest mountain in Japan?', zh: '日本最高的山是哪座？' },
        options: [
          { en: 'Mount Kita', zh: '北岳' },
          { en: 'Mount Fuji', zh: '富士山' },
          { en: 'Mount Ontake', zh: '御岳山' },
          { en: 'Mount Aso', zh: '阿苏山' },
        ],
        answer: 1,
        why: {
          en: 'Mount Fuji (3,776 m) is the highest mountain in Japan and a symbol of the country; it is an active stratovolcano near the Pacific coast of Honshu.',
          zh: '富士山（3776 米）是日本最高峰和国家象征，是一座位于本州太平洋沿岸附近的活层状火山。',
        },
      },
      {
        id: 'japan-q4',
        q: { en: 'Which is the largest of Japan’s four main islands?', zh: '日本四大岛中最大的是哪座？' },
        options: [
          { en: 'Honshu', zh: '本州' },
          { en: 'Hokkaido', zh: '北海道' },
          { en: 'Kyushu', zh: '九州' },
          { en: 'Shikoku', zh: '四国' },
        ],
        answer: 0,
        why: {
          en: 'Honshu is the largest island and contains Tokyo, Osaka and most of Japan’s population; Hokkaido lies to the north, Kyushu and Shikoku to the southwest.',
          zh: '本州是日本最大的岛，东京、大阪和大部分人口都在本州；北海道在北，九州和四国在西南。',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the capital of Japan?', zh: '日本的首都是哪里？' },
        a: {
          en: 'Tokyo, on the island of Honshu. It became the capital in 1868 when the Emperor moved from Kyoto; until then the city was called Edo.',
          zh: '本州岛上的东京。1868 年天皇从京都东迁后成为首都，此前这座城市叫江户。',
        },
      },
      {
        q: { en: 'How many prefectures does Japan have?', zh: '日本有多少个都道府县？' },
        a: {
          en: '47: one metropolis (Tokyo), one circuit (Hokkaido), two urban prefectures (Osaka and Kyoto) and 43 prefectures. Prefectures are led by elected governors and have their own assemblies.',
          zh: '47 个：1 都（东京）、1 道（北海道）、2 府（大阪、京都）和 43 县。都道府县由民选知事治理，并设有自己的议会。',
        },
      },
      {
        q: { en: 'Does Japan have an emperor?', zh: '日本有天皇吗？' },
        a: {
          en: 'Yes. Japan is a constitutional monarchy with an Emperor as the symbol of the state and the people; the Emperor has no political power. The government is led by a Prime Minister chosen by the Diet.',
          zh: '有。日本是君主立宪制国家，天皇是国家和国民的象征，没有政治实权；政府首脑是国会选出的首相。',
        },
      },
      {
        q: { en: 'Why does Japan have so many earthquakes?', zh: '为什么日本地震这么多？' },
        a: {
          en: 'Japan lies where four tectonic plates meet along the Pacific Ring of Fire, so stress builds up in the Earth’s crust and is released as frequent earthquakes and some volcanic eruptions.',
          zh: '日本位于环太平洋火山地震带上四大板块交汇处，地壳应力不断积累并释放，因此地震频繁，也有火山喷发。',
        },
      },
    ],
  },

  // ─────────────────────────────────── Germany ───────────────────────────────────
  {
    slug: 'germany',
    code: 'de',
    name: { en: 'Germany', zh: '德国' },
    official: { en: 'Federal Republic of Germany', zh: '德意志联邦共和国' },
    metaTitle: {
      en: 'Germany Facts: Capital, Population, Map & Quiz - Planet Catcher',
      zh: '德国事实速览：首都、人口、面积与地图 - 星球小捕手',
    },
    metaDesc: {
      en: 'Germany fact sheet: capital Berlin, population 83.5 million, area 357,592 km², euro, 16 federal states, highest point Zugspitze, interactive map and a quiz.',
      zh: '德国国别事实页：首都柏林、2024 年人口约 8352 万、面积约 35.76 万平方千米、货币欧元、16 个联邦州、最高峰楚格峰、互动地图，附自测题与常见问题。',
    },
    tagline: {
      en: 'Europe’s largest economy, a federation of 16 states from the North and Baltic Seas to the Alps.',
      zh: '欧洲最大经济体，由 16 个联邦州组成，从北海、波罗的海延伸到阿尔卑斯山。',
    },
    continent: { en: 'Europe', zh: '欧洲' },
    capital: { en: 'Berlin', zh: '柏林' },
    population: { en: 'About 83.5 million (2024)', zh: '约 8352 万（2024 年）' },
    pop2024: 83516593,
    area: { en: '357,592 km²', zh: '约 35.76 万平方千米' },
    areaKm2: 357592,
    currency: { en: 'Euro (EUR)', zh: '欧元（EUR）' },
    languages: {
      en: 'German is the official language; Low German, Danish, Sorbian and Romani are protected regionally.',
      zh: '德语是官方语言；低地德语、丹麦语、索布语和罗姆语受区域保护。',
    },
    government: { en: 'Federal parliamentary republic', zh: '联邦议会制共和国' },
    divisions: {
      en: '16 federal states (Länder), including the city-states Berlin, Bremen and Hamburg.',
      zh: '16 个联邦州，其中柏林、不来梅和汉堡是城市州。',
    },
    highestPoint: { en: 'Zugspitze, 2,962 m', zh: '楚格峰，2,962 米' },
    intro: [
      {
        en: 'Germany sits in central Europe, bordered by nine countries, with the North Sea and Baltic Sea to the north and the Alps to the south. It is a federation of 16 states, with Berlin as capital and largest city.',
        zh: '德国位于欧洲中部，与九个国家接壤，北临北海和波罗的海，南靠阿尔卑斯山。它是由 16 个联邦州组成的联邦制国家，首都是柏林，也是最大城市。',
      },
      {
        en: 'It has about 83.5 million people, the largest population in the European Union. The Rhine and the Danube both cross the country, and the Black Forest and Bavarian Alps are among its best-known landscapes.',
        zh: '德国人口约 8350 万，是欧盟人口最多的国家。莱茵河和多瑙河都流经德国，黑森林与巴伐利亚阿尔卑斯山是最著名的景观。',
      },
    ],
    didYouKnow: [
      {
        title: { en: 'Printing with movable type', zh: '活字印刷术' },
        text: {
          en: 'Johannes Gutenberg of Mainz printed the Gutenberg Bible with movable metal type around 1455, a key step toward modern printing.',
          zh: '美因茨的古登堡在 1455 年前后用金属活字印制《古登堡圣经》，这是现代印刷术的关键一步。',
        },
      },
      {
        title: { en: 'Reunited in 1990', zh: '1990 年重新统一' },
        text: {
          en: 'Germany was divided into West and East from 1949 to 1990. The Berlin Wall fell in November 1989, and reunification followed on 3 October 1990.',
          zh: '1949 至 1990 年间德国分为西德和东德。1989 年 11 月柏林墙倒塌，1990 年 10 月 3 日两德正式统一。',
        },
      },
      {
        title: { en: 'The Rhine runs 865 km through Germany', zh: '莱茵河在德国境内长 865 千米' },
        text: {
          en: 'The Rhine is the longest river section inside Germany and has carried trade between the Alps and the North Sea since Roman times.',
          zh: '莱茵河是德国境内最长的一段河流，自古罗马时代起就是连接阿尔卑斯山与北海的贸易通道。',
        },
      },
    ],
    mapSlug: 'deu-regions',
    quiz: [
      {
        id: 'germany-q1',
        q: { en: 'What is the capital of Germany?', zh: '德国的首都是哪里？' },
        options: [
          { en: 'Munich', zh: '慕尼黑' },
          { en: 'Hamburg', zh: '汉堡' },
          { en: 'Berlin', zh: '柏林' },
          { en: 'Frankfurt', zh: '法兰克福' },
        ],
        answer: 2,
        why: {
          en: 'Berlin became the capital of a reunited Germany in 1990; Bonn had been the capital of West Germany during the division.',
          zh: '柏林在 1990 年两德统一后成为首都；分裂时期西德的首都是波恩。',
        },
      },
      {
        id: 'germany-q2',
        q: { en: 'How many federal states does Germany have?', zh: '德国有多少个联邦州？' },
        options: [
          { en: '12', zh: '12 个' },
          { en: '16', zh: '16 个' },
          { en: '18', zh: '18 个' },
          { en: '26', zh: '26 个' },
        ],
        answer: 1,
        why: {
          en: 'Germany has 16 states (Länder), three of which — Berlin, Bremen and Hamburg — are city-states.',
          zh: '德国有 16 个联邦州，其中柏林、不来梅和汉堡三个是城市州。',
        },
      },
      {
        id: 'germany-q3',
        q: { en: 'What is the highest mountain in Germany?', zh: '德国最高的山是哪座？' },
        options: [
          { en: 'Zugspitze', zh: '楚格峰' },
          { en: 'Feldberg', zh: '费尔德山' },
          { en: 'Watzmann', zh: '瓦茨曼山' },
          { en: 'Brocken', zh: '布罗肯峰' },
        ],
        answer: 0,
        why: {
          en: 'Zugspitze (2,962 m) lies on the border with Austria in the Bavarian Alps and is the highest point in Germany.',
          zh: '楚格峰（海拔 2962 米）位于德国与奥地利边界的巴伐利亚阿尔卑斯山，是德国最高峰。',
        },
      },
      {
        id: 'germany-q4',
        q: { en: 'Which river runs the longest distance through Germany?', zh: '在德国境内流经距离最长的河流是哪条？' },
        options: [
          { en: 'Rhine', zh: '莱茵河' },
          { en: 'Danube', zh: '多瑙河' },
          { en: 'Elbe', zh: '易北河' },
          { en: 'Weser', zh: '威悉河' },
        ],
        answer: 0,
        why: {
          en: 'The Rhine covers about 865 km inside Germany, more than any other river; the Danube crosses southern Germany for about 650 km.',
          zh: '莱茵河在德国境内约 865 千米，是境内最长的一段；多瑙河在德国南部流经约 650 千米。',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the capital of Germany?', zh: '德国的首都是哪里？' },
        a: {
          en: 'Berlin, in north-eastern Germany. It became the capital of the newly reunified country in 1990; during the division, Bonn was the capital of West Germany.',
          zh: '德国东北部的柏林。1990 年两德统一后成为首都；分裂时期西德首都为波恩。',
        },
      },
      {
        q: { en: 'How many states does Germany have?', zh: '德国有多少个联邦州？' },
        a: {
          en: 'Germany has 16 federal states (Länder). Each has a state government and parliament, and three — Berlin, Bremen and Hamburg — are city-states.',
          zh: '德国有 16 个联邦州，每个州都有自己的政府和议会；柏林、不来梅和汉堡是三个城市州。',
        },
      },
      {
        q: { en: 'What is the highest point in Germany?', zh: '德国最高点在哪里？' },
        a: {
          en: 'The Zugspitze (2,962 m) in the Bavarian Alps, on the border with Austria. It is not as high as Mont Blanc in France, but high enough for a glacier and year-round winter sports.',
          zh: '位于巴伐利亚阿尔卑斯山、德奥边界的楚格峰（2962 米）。它虽不及法国的勃朗峰，却足以拥有冰川和全年开放的冬季运动区。',
        },
      },
      {
        q: { en: 'Does Germany use the euro?', zh: '德国使用欧元吗？' },
        a: {
          en: 'Yes. Germany is a founding member of the eurozone and uses the euro (EUR); the Deutsche Mark was replaced by cash euros in 2002.',
          zh: '是。德国是欧元区创始成员国，使用欧元（EUR）；2002 年欧元现金取代了德国马克。',
        },
      },
    ],
  },

  // ─────────────────────────────────── France ───────────────────────────────────
  {
    slug: 'france',
    code: 'fr',
    name: { en: 'France', zh: '法国' },
    official: { en: 'French Republic', zh: '法兰西共和国' },
    metaTitle: {
      en: 'France Facts for Kids: Capital, Population & Map - Planet Catcher',
      zh: '法国事实速览：首都、人口、面积与地图 - 星球小捕手',
    },
    metaDesc: {
      en: 'France fact sheet: capital Paris, population 68.6 million, area 551,695 km², euro, 18 regions, Mont Blanc, interactive regions map and a short quiz.',
      zh: '法国国别事实页：首都巴黎、2024 年人口约 6855 万、本土面积约 55.17 万平方千米、货币欧元、18 个大区、勃朗峰与互动大区地图，附自测题与常见问题。',
    },
    tagline: {
      en: 'Mainland France and overseas regions on four continents, with 18 regions from the Alps to the Pacific.',
      zh: '法国本土与分布在四大洲的海外大区，18 个大区从阿尔卑斯山延伸到太平洋。',
    },
    continent: { en: 'Europe', zh: '欧洲' },
    capital: { en: 'Paris', zh: '巴黎' },
    population: { en: 'About 68.6 million (2024)', zh: '约 6855 万（2024 年）' },
    pop2024: 68551653,
    area: { en: '551,695 km² (metropolitan France; 643,801 km² with overseas territories)', zh: '本土约 55.17 万平方千米（含海外领地约 64.38 万平方千米）' },
    areaKm2: 551695,
    currency: { en: 'Euro (EUR) in metropolitan France; CFP franc in some Pacific territories', zh: '本土使用欧元（EUR）；部分太平洋领地使用太平洋法郎' },
    languages: {
      en: 'French is the official language; regional languages such as Breton, Corsican and Occitan are also taught and recognised.',
      zh: '法语是官方语言；布列塔尼语、科西嘉语、奥克语等地区语言也得到教学与承认。',
    },
    government: { en: 'Unitary semi-presidential republic', zh: '单一制半总统制共和国' },
    divisions: {
      en: '18 regions (13 metropolitan, 5 overseas), further divided into 101 departments.',
      zh: '18 个大区（本土 13 个、海外 5 个），下设 101 个省。',
    },
    highestPoint: { en: 'Mont Blanc, 4,806 m', zh: '勃朗峰，约 4,806 米' },
    intro: [
      {
        en: 'France is a country in western Europe whose mainland is often called the Hexagon, plus overseas regions in the Caribbean, South America, the Indian Ocean and the Pacific. Paris is the capital and by far the largest city.',
        zh: '法国是西欧国家，本土轮廓常被称为「六边形」，此外在加勒比海、南美洲、印度洋和太平洋还拥有海外大区。首都是巴黎，也是遥遥领先的最大城市。',
      },
      {
        en: 'France is the largest country in the European Union by area, with about 68.6 million people in 2024 including its overseas departments. It faces the Atlantic Ocean and the Mediterranean Sea, with the Alps and Pyrenees on its borders.',
        zh: '法国是欧盟面积最大的国家，2024 年人口约 6855 万（含海外省）。它西临大西洋、南濒地中海，东部和西南分别以阿尔卑斯山和比利牛斯山为界。',
      },
    ],
    didYouKnow: [
      {
        title: { en: 'The most visited country', zh: '全球到访人数最多的国家' },
        text: {
          en: 'France receives about 100 million international visitors a year, more than any other country, drawn by Paris, the Riviera, the Alps and its historic towns.',
          zh: '法国每年接待约 1 亿国际游客，居世界第一，吸引力来自巴黎、蔚蓝海岸、阿尔卑斯山和众多历史城镇。',
        },
      },
      {
        title: { en: 'A tidal island abbey', zh: '潮汐岛上的修道院' },
        text: {
          en: 'Mont Saint-Michel in Normandy is a rocky tidal island whose abbey has been a UNESCO World Heritage site since 1979; at high tide the sea cuts it off from the mainland.',
          zh: '诺曼底的圣米歇尔山是一座岩石潮汐岛，其修道院自 1979 年起被列为世界遗产；涨潮时海水会把它与大陆隔开。',
        },
      },
      {
        title: { en: '12 time zones', zh: '横跨 12 个时区' },
        text: {
          en: 'Counting its overseas departments and territories, France spans 12 time zones — more than any other country in the world.',
          zh: '算上海外省和海外领地，法国横跨 12 个时区，是世界上时区最多的国家。',
        },
      },
    ],
    mapSlug: 'fra-regions',
    quiz: [
      {
        id: 'france-q1',
        q: { en: 'What is the capital of France?', zh: '法国的首都是哪里？' },
        options: [
          { en: 'Lyon', zh: '里昂' },
          { en: 'Marseille', zh: '马赛' },
          { en: 'Paris', zh: '巴黎' },
          { en: 'Nice', zh: '尼斯' },
        ],
        answer: 2,
        why: {
          en: 'Paris sits on the Seine in northern France and has been the capital since the late 10th century; it is the country’s largest city by far.',
          zh: '巴黎位于法国北部塞纳河畔，自 10 世纪末起就是首都，也是法国遥遥领先的最大城市。',
        },
      },
      {
        id: 'france-q2',
        q: { en: 'How many regions does France have (including overseas)?', zh: '法国一共有多少个一级大区（含海外）？' },
        options: [
          { en: '12', zh: '12 个' },
          { en: '13', zh: '13 个' },
          { en: '18', zh: '18 个' },
          { en: '22', zh: '22 个' },
        ],
        answer: 2,
        why: {
          en: 'There are 18 regions: 13 in metropolitan France (including Corsica) and 5 overseas (Guadeloupe, Martinique, French Guiana, Réunion and Mayotte).',
          zh: '共有 18 个大区：本土 13 个（含科西嘉），海外 5 个（瓜德罗普、马提尼克、法属圭亚那、留尼汪和马约特）。',
        },
      },
      {
        id: 'france-q3',
        q: { en: 'What is the highest mountain in France?', zh: '法国最高的山峰是哪座？' },
        options: [
          { en: 'Mont Blanc', zh: '勃朗峰' },
          { en: 'Pic du Midi', zh: '南峰' },
          { en: 'Mont Ventoux', zh: '冯杜山' },
          { en: 'Puy de Sancy', zh: '桑西峰' },
        ],
        answer: 0,
        why: {
          en: 'Mont Blanc rises to about 4,806 m on the border between France and Italy and is the highest peak in the Alps and western Europe.',
          zh: '勃朗峰位于法国与意大利边界，海拔约 4806 米，是阿尔卑斯山和西欧的最高峰。',
        },
      },
      {
        id: 'france-q4',
        q: { en: 'Which museum in Paris is famous for the Mona Lisa?', zh: '巴黎哪座博物馆以收藏《蒙娜丽莎》闻名？' },
        options: [
          { en: 'The Louvre', zh: '卢浮宫' },
          { en: 'Musée d’Orsay', zh: '奥赛博物馆' },
          { en: 'Centre Pompidou', zh: '蓬皮杜中心' },
          { en: 'Palace of Versailles', zh: '凡尔赛宫' },
        ],
        answer: 0,
        why: {
          en: 'The Louvre is the world’s largest art museum and the most visited; the Mona Lisa by Leonardo da Vinci hangs there behind protective glass.',
          zh: '卢浮宫是世界上最大、参观人数最多的艺术博物馆，达·芬奇的名画《蒙娜丽莎》就陈列在那里，外有保护玻璃。',
        },
      },
    ],
    faqs: [
      {
        q: { en: 'What is the capital of France?', zh: '法国的首都是哪里？' },
        a: {
          en: 'Paris, on the Seine in northern France. It has been the capital since the late 10th century and is the country’s largest city and political, cultural and economic centre.',
          zh: '位于法国北部塞纳河畔的巴黎。它自 10 世纪末起就是首都，也是法国最大城市和政治、文化、经济中心。',
        },
      },
      {
        q: { en: 'How many regions does France have?', zh: '法国有多少个大区？' },
        a: {
          en: '18: 13 in metropolitan France (including the island of Corsica) and 5 overseas regions — Guadeloupe, Martinique, French Guiana, Réunion and Mayotte. Each region is divided into departments.',
          zh: '18 个：本土 13 个（含科西嘉岛），海外 5 个（瓜德罗普、马提尼克、法属圭亚那、留尼汪和马约特）。每个大区下分为若干省。',
        },
      },
      {
        q: { en: 'Is France the largest country in the European Union?', zh: '法国是欧盟面积最大的国家吗？' },
        a: {
          en: 'Yes, by area. Metropolitan France covers about 551,695 km² and with overseas territories about 643,801 km², both larger than any other EU member state. It is also the second most populous EU country after Germany.',
          zh: '按面积算，是的。法国本土约 55.17 万平方千米，含海外领地约 64.38 万平方千米，均大于其他欧盟成员国；人口则仅次于德国，居欧盟第二。',
        },
      },
      {
        q: { en: 'What is the highest mountain in France?', zh: '法国最高的山是哪座？' },
        a: {
          en: 'Mont Blanc, about 4,806 m, on the French–Italian border. Its exact height has been measured several times between about 4,806 and 4,810 m as the summit snowpack shifts.',
          zh: '位于法意边界的勃朗峰，海拔约 4806 米。由于峰顶积雪和冰层变化，多次测量结果在约 4806 至 4810 米之间。',
        },
      },
    ],
  },
];

export const COUNTRY_BY_SLUG: Record<string, CountryFact> = Object.fromEntries(
  COUNTRY_FACTS.map((c) => [c.slug, c]),
);

/** 对比表排序：按 2024 人口从多到少 */
export const COUNTRIES_BY_POP = [...COUNTRY_FACTS].sort((a, b) => b.pop2024 - a.pop2024);

// ===== 日 / 韩覆盖层 =====
// 译文字段写入 `en` 槽位：dataKey('ja'|'ko') 仍返回 'en'，页面的 [lk] 取值无需改动。
const asText = (base: BilingualText, s?: string): BilingualText =>
  s ? { ...base, en: s } : base;

function applyCountryPatch(c: CountryFact, p: CountryFactsPatch): CountryFact {
  return {
    ...c,
    name: asText(c.name, p.name),
    official: asText(c.official, p.official),
    metaTitle: asText(c.metaTitle, p.metaTitle),
    metaDesc: asText(c.metaDesc, p.metaDesc),
    tagline: asText(c.tagline, p.tagline),
    continent: asText(c.continent, p.continent),
    capital: asText(c.capital, p.capital),
    population: asText(c.population, p.population),
    area: asText(c.area, p.area),
    currency: asText(c.currency, p.currency),
    languages: asText(c.languages, p.languages),
    government: asText(c.government, p.government),
    divisions: asText(c.divisions, p.divisions),
    highestPoint: asText(c.highestPoint, p.highestPoint),
    intro: c.intro.map((v, i) => asText(v, p.intro[i])),
    didYouKnow: c.didYouKnow.map((v, i) => ({
      title: asText(v.title, p.didYouKnow[i]?.title),
      text: asText(v.text, p.didYouKnow[i]?.text),
    })),
    quiz: c.quiz.map((q, i) => {
      const pq = p.quiz[i];
      if (!pq) return q;
      return {
        ...q,
        q: asText(q.q, pq.q),
        options: q.options.map((o, j) => asText(o, pq.options[j])),
        why: asText(q.why, pq.why),
      };
    }),
    faqs: c.faqs.map((f, i) => {
      const pf = p.faqs[i];
      return pf ? { q: asText(f.q, pf.q), a: asText(f.a, pf.a) } : f;
    }),
  };
}

const COUNTRY_PATCHES: Record<'ja' | 'ko', typeof COUNTRY_FACTS_JA> = {
  ja: COUNTRY_FACTS_JA,
  ko: COUNTRY_FACTS_KO,
};
const localizedCountryCache: Partial<Record<'ja' | 'ko', CountryFact[]>> = {};

export const getCountryFacts = (lang: Lang = 'zh'): CountryFact[] => {
  if (lang !== 'ja' && lang !== 'ko') return COUNTRY_FACTS;
  if (!localizedCountryCache[lang]) {
    const patches = COUNTRY_PATCHES[lang];
    localizedCountryCache[lang] = COUNTRY_FACTS.map((c) =>
      patches[c.slug] ? applyCountryPatch(c, patches[c.slug]) : c,
    );
  }
  return localizedCountryCache[lang]!;
};

export const getCountriesByPop = (lang: Lang = 'zh'): CountryFact[] => {
  if (lang !== 'ja' && lang !== 'ko') return COUNTRIES_BY_POP;
  return [...getCountryFacts(lang)].sort((a, b) => b.pop2024 - a.pop2024);
};

export const getCountryFact = (slug: string, lang: Lang = 'zh'): CountryFact | undefined => {
  if (lang === 'ja' || lang === 'ko') {
    return getCountryFacts(lang).find((c) => c.slug === slug);
  }
  return COUNTRY_BY_SLUG[slug];
};
