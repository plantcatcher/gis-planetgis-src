// OpenCC 转换核心：s2twp（简 → 台繁，含词汇）与 tw2sp（台繁 → 简）。
//
// 与 Python opencc 的配置等价（字典数据见 hant-dict.json，由
// scripts/gen-hant-dict.py 从 OpenCC 字典生成）：
//   s2twp: group(STPhrases, STCharacters) → TWPhrases → TWVariants
//   tw2sp: group(TWPhrasesRev, TWVariantsRevPhrases, TWVariantsRev) → group(TSPhrases, TSCharacters)
//
// 匹配算法复刻 opencc-python 的 StringTree：在纯文本段（按标点/空白切分）内优先匹配
// 最长词条；同组多词典时，已命中的片段冻结，后续词典只作用于未命中片段。
// 浏览器与 Node 构建脚本共用这一份实现。

const SPLIT_RE =
  /(\s+|-|,|\.|\?|!|\*|　|，|。|、|；|：|？|！|…|“|”|‘|’|『|』|「|」|﹁|﹂|—|－|（|）|《|》|〈|〉|～|．|／|＼|︒|︑|︔|︓|︿|﹀|︹|︺|︙|︐|［|﹇|］|﹈|︕|︖|︰|︳|︴|︽|︾|︵|︶|｛|︷|｝|︸|﹃|﹄|【|︻|】|︼)/;

const HAS_CJK = /[㐀-鿿豈-﫿]/;

function prep(dict) {
  const map = new Map();
  let maxLen = 1;
  let minLen = 1000;
  for (const [k, v] of Object.entries(dict || {})) {
    if (!k) continue;
    map.set(k, v);
    if (k.length > maxLen) maxLen = k.length;
    if (k.length < minLen) minLen = k.length;
  }
  return { map, maxLen, minLen: Math.min(minLen, maxLen) };
}

function findMatch(str, info, hint) {
  const stringLen = str.length;
  let testLen = Math.min(stringLen, info.maxLen);
  if (hint) testLen = Math.min(testLen, hint);
  const minLen = info.minLen;
  while (testLen >= minLen) {
    for (let i = 0; i <= stringLen - testLen; i++) {
      const value = info.map.get(str.slice(i, i + testLen));
      if (value !== undefined) {
        return {
          value,
          left: i > 0 ? str.slice(0, i) : null,
          right: i + testLen < stringLen ? str.slice(i + testLen) : null,
          len: testLen,
        };
      }
    }
    testLen--;
  }
  return null;
}

/**
 * 同组长词典转换，复刻 opencc-python 的 create_parse_tree：
 * 节点先用 infos[idx] 尝试匹配；命中即冻结译文并递归左右（hint=命中长度）；
 * 未命中则交给同组下一个词典（hint 清零）；组内全部落空则保留原文。
 */
function convertGroup(str, infos) {
  if (!str) return str;
  const out = [];
  const stack = [{ node: true, value: str, hint: 0, idx: 0 }];
  while (stack.length) {
    const it = stack.pop();
    if (!it.node) {
      out.push(it.value);
      continue;
    }
    if (it.idx >= infos.length) {
      out.push(it.value);
      continue;
    }
    const m = findMatch(it.value, infos[it.idx], it.hint);
    if (!m) {
      stack.push({ node: true, value: it.value, hint: 0, idx: it.idx + 1 });
      continue;
    }
    if (m.right) stack.push({ node: true, value: m.right, hint: m.len, idx: it.idx });
    stack.push({ node: false, value: m.value });
    if (m.left) stack.push({ node: true, value: m.left, hint: m.len, idx: it.idx });
  }
  return out.join('');
}

function makePipeline(toHant) {
  const cache = new Map();
  return function convert(input) {
    const s = String(input ?? '');
    if (!s || !HAS_CJK.test(s)) return s;
    const hit = cache.get(s);
    if (hit !== undefined) return hit;
    const parts = s.split(SPLIT_RE);
    for (let i = 0; i < parts.length; i += 2) {
      if (!parts[i]) continue;
      let out = parts[i];
      for (const step of toHant) out = convertGroup(out, step);
      parts[i] = out;
    }
    const result = parts.join('');
    if (cache.size < 20000) cache.set(s, result);
    return result;
  };
}

/**
 * 创建转换器。返回的 toHant(s) 另带 .toSimp(s)（台繁 → 简，供搜索查询归一）。
 * @param {Record<string, Record<string,string>>} dict
 */
export function createHant(dict) {
  const stPhrases = prep(dict.stPhrases);
  const stChars = prep(dict.stChars);
  const twPhrases = prep(dict.twPhrases);
  const twVariants = prep(dict.twVariants);
  const twPhrasesRev = prep(dict.twPhrasesRev);
  const twVariantsRevPhrases = prep(dict.twVariantsRevPhrases);
  const twVariantsRev = prep(dict.twVariantsRev);
  const tsPhrases = prep(dict.tsPhrases);
  const tsChars = prep(dict.tsChars);

  const toHant = makePipeline([[stPhrases, stChars], [twPhrases], [twVariants]]);
  const toSimp = makePipeline([
    [twPhrasesRev, twVariantsRevPhrases, twVariantsRev],
    [tsPhrases, tsChars],
  ]);
  toHant.toSimp = toSimp;
  return toHant;
}
