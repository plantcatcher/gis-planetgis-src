// 货币介绍页（/currency-map/:code）的日/韩译文覆盖层类型。
// key 为 ISO 4217 代码；minor 仅在源数据有辅币时才需要填写。

export interface CurrencyProfilePatch {
  issuer: string;
  minor?: string;
  intro: string;
}

export type CurrencyProfilePatchMap = Record<string, CurrencyProfilePatch>;
