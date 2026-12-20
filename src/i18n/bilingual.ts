// 双语数据（字段为 { zh, en }）的展示取值工具。
// 繁中（zh-hant）没有独立数据文件：取 zh 字段并转成台湾正体。
import type { Lang } from './config';
import { hantDeep } from '@/lib/hant';

export interface Bilingual {
  zh: string;
  en: string;
}

/** 数据取值用的语言键：繁中复用 zh 字段（数据已由 biData 转换） */
export function dataKey(lang: Lang): 'zh' | 'en' {
  return lang === 'en' ? 'en' : 'zh';
}

/** 需要转换展示的双语数据：繁中返回 hantDeep 后的新对象（缓存）。 */
export function biData<T>(data: T, lang: Lang): T {
  return lang === 'zh-hant' ? hantDeep(data) : data;
}

/** 单个双语字段取值（zh-hant 时实时转换）。 */
export function bi(obj: Bilingual, lang: Lang): string {
  if (lang === 'en') return obj.en;
  return lang === 'zh-hant' ? hantDeep(obj.zh) : obj.zh;
}
