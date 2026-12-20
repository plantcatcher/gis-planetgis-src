// 繁体中文（台湾正体，OpenCC s2twp）转换器 · 站点运行时入口。
//
// 字典（hant-dict.json，约 1.3MB）与转换核心（hant-core.mjs）放在独立异步 chunk 里：
// 简中 / 英文路由不加载它；只有 /zh-hant 路由在渲染前调用 ensureHant() 预载。
// 预载完成后 hant()/hantDeep()/toSimp() 才同步可用（客户端在 main.tsx、预渲染在 preloadRoute 里 await）。
//
// ⚠️ OpenCC 的 s2twp 不幂等（如 長征 → 長徵），任何字符串只应转换一次：
//   · 字典文案、copy 数据、content 视图在各自的来源边界转换；
//   · 不要把已转换过的串再喂给 hant()。

type Converter = ((s: string) => string) & { toSimp: (s: string) => string };

let convert: Converter | null = null;
let loading: Promise<void> | null = null;

export function isHantReady(): boolean {
  return convert !== null;
}

/** 预载转换字典（幂等；失败可重试）。 */
export function ensureHant(): Promise<void> {
  if (convert) return Promise.resolve();
  if (!loading) {
    loading = Promise.all([import('./hant-core.mjs'), import('./hant-dict.json')])
      .then(([core, dictMod]) => {
        const dict = ((dictMod as { default?: unknown }).default ?? dictMod) as Parameters<
          typeof core.createHant
        >[0];
        convert = core.createHant(dict) as Converter;
      })
      .catch((err) => {
        loading = null;
        throw err;
      });
  }
  return loading;
}

// 已转换过的短串登记：词典文案、条目字段、标签/分类等在多个层（hantPool → localizeLabel、
// PageMeta keywords、t() → localizeLabel 等）可能被重复喂给 hant()，而 s2twp 不幂等
// （長征 → 長徵、咸寧 → 鹹寧、演算法 → 演演算法）。把转换结果登记下来，二次传入直接原样返回。
// 只登记短串（正文/长摘要本来就不会二次转换，避免长期持有大字符串）。
const HANT_TRACK_MAX = 400;
const convertedShort = new Set<string>();

/** 简 → 繁。未预载 / 空串 / 无汉字时原样返回；已转换过的短串保证幂等。 */
export function hant<T extends string | undefined>(s: T): T {
  if (!convert || !s) return s;
  if (s.length <= HANT_TRACK_MAX && convertedShort.has(s)) return s;
  const out = convert(s);
  if (out.length <= HANT_TRACK_MAX) convertedShort.add(out);
  return out as T;
}

/** 台繁 → 简（仅供搜索查询归一，让繁中站复用简中全文语料与元数据索引）。 */
export function toSimp<T extends string | undefined>(s: T): T {
  if (!convert || !s) return s;
  return convert.toSimp(s) as T;
}

const deepCache = new WeakMap<object, unknown>();

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * 深转换一个模块级数据对象（string / array / 普通对象 / 返回字符串的函数）。
 * 用于 countryFacts、copy 词典等模块级常量——它们模块初始化时语言未知，
 * 只能在读取时按需转换。转换结果按对象缓存（弱引用，不阻止回收）。
 *
 * 函数特殊处理：模板函数如 `(name) => \`${name}国旗\`` 的参数通常已是转换后的
 * （如传统体国名），若直接转换整个返回值会二次转换（長征→長徵）。因此先把实参
 * 替换成占位符、只转换模板的静态部分，再把实参原样放回。
 */
export function hantDeep<T>(value: T): T {
  if (!convert || value == null) return value;
  if (typeof value === 'string') return hant(value);
  if (typeof value === 'function') {
    const fn = value as unknown as (...args: unknown[]) => unknown;
    const cached = deepCache.get(fn as object);
    if (cached !== undefined) return cached as T;
    const wrapped = (...args: unknown[]): unknown => {
      const out = fn(...args);
      if (typeof out !== 'string') return out;
      const tokens: string[] = [];
      let masked = out;
      // 长实参优先替换，避免短实参误伤
      const strs = args
        .map((a) => (typeof a === 'string' || typeof a === 'number' ? String(a) : ''))
        .filter(Boolean)
        .sort((a, b) => b.length - a.length);
      const seen = new Set<string>();
      for (const str of strs) {
        if (seen.has(str)) continue;
        seen.add(str);
        const token = `${tokens.length}`;
        const re = new RegExp(escapeRegExp(str), 'g');
        if (re.test(masked)) {
          masked = masked.replace(new RegExp(escapeRegExp(str), 'g'), token);
          tokens.push(str);
        }
      }
      let converted = hant(masked);
      for (let i = 0; i < tokens.length; i++) {
        converted = converted.split(`${i}`).join(tokens[i]);
      }
      return converted;
    };
    deepCache.set(fn as object, wrapped);
    return wrapped as T;
  }
  if (typeof value !== 'object') return value;
  const hit = deepCache.get(value as object);
  if (hit !== undefined) return hit as T;
  if (Array.isArray(value)) {
    const arr = value.map((v) => hantDeep(v));
    deepCache.set(value as object, arr);
    return arr as T;
  }
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null) return value;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = hantDeep(v);
  deepCache.set(value as object, out);
  return out as T;
}

/** 按语言取文本：zh-hant 时转换，其余原样。 */
export function pickHant<T extends string | undefined>(lang: string, zh: T): T {
  return lang === 'zh-hant' ? hant(zh) : zh;
}
