// 地理题库（/geography-quiz）的日/韩译文覆盖层类型。
// key 为 BANK_QUESTIONS 的 id（如 flags-01）；只填 q / a / why 三个文本字段，
// 分类、难度、答案顺序沿用中文源数据。

export interface BankQuestionPatch {
  q: string;
  a: string;
  why: string;
}

export type BankQuestionPatchMap = Record<string, BankQuestionPatch>;
