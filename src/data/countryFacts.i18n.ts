// 国别事实页（/countries、/countries/:slug）的日/韩译文覆盖层类型。
// 译文文件只填「可翻译文本字段」；slug / code / pop2024 / areaKm2 / mapSlug /
// quiz.answer 等结构字段沿用中文源数据，数组顺序必须与中文源一致。

export interface CountryFactsPatch {
  name: string;
  official: string;
  metaTitle: string;
  metaDesc: string;
  tagline: string;
  continent: string;
  capital: string;
  population: string;
  area: string;
  currency: string;
  languages: string;
  government: string;
  divisions: string;
  highestPoint: string;
  /** 与源数据 intro 等长，顺序一致 */
  intro: string[];
  /** 与源数据 didYouKnow 等长，顺序一致 */
  didYouKnow: { title: string; text: string }[];
  /** 与源数据 quiz 等长，顺序一致；options 顺序必须与源数据一致（answer 下标依赖它） */
  quiz: { q: string; options: string[]; why: string }[];
  /** 与源数据 faqs 等长，顺序一致 */
  faqs: { q: string; a: string }[];
}

export type CountryFactsPatchMap = Record<string, CountryFactsPatch>;
