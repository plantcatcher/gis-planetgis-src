export interface HantConverter {
  (input: string): string;
  /** 台繁 → 简（tw2sp），仅用于搜索查询归一 */
  toSimp(input: string): string;
}

export function createHant(dict: {
  stPhrases: Record<string, string>;
  stChars: Record<string, string>;
  twPhrases: Record<string, string>;
  twVariants: Record<string, string>;
  twPhrasesRev: Record<string, string>;
  twVariantsRevPhrases: Record<string, string>;
  twVariantsRev: Record<string, string>;
  tsPhrases: Record<string, string>;
  tsChars: Record<string, string>;
}): HantConverter;
