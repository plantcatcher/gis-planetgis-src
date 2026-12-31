import { PROVINCE_LIST, provinceLevelId } from './levels.js';
import { formatTime } from './scoreStore.js';

// 只允许公开关卡，链接参数不能直接传给动态 import。
const maps = new Map([
  ['cn', 'china-province'], ['7', 'china-region'],
  ...PROVINCE_LIST.map(p => [p.id, provinceLevelId(p.id)]),
]);

export function inviteURL({ level, mode, time, errors, seed }) {
  const code = level.provinceId || (level.id === 'china-region' ? '7' : 'cn');
  const vs = [code, mode === 'challenge' ? time : 'p', errors, seed].join('.');
  return 'https://planetgis.cn/chinapuzzle?vs=' + vs;
}

export function readInvite(value) {
  const match = /^(cn|7|\d{6})\.(p|\d{1,8})\.(\d{1,6})\.(\d{1,5})$/.exec(value);
  if (!match || !maps.has(match[1])) return null;
  const [, code, seconds, errors, seed] = match;
  const mode = seconds === 'p' ? 'practice' : 'challenge';
  return {
    levelId: maps.get(code), mode, seed: Number(seed),
    friend: { time: Number(seconds) || 0, errors: Number(errors) },
  };
}

export function dailyRun(now = Date.now()) {
  const day = Math.floor((now + 8 * 3600000) / 86400000);
  // 13 和 36 互质，每轮覆盖全部关卡，打散相邻行政区。
  const levelId = [...maps.values()][day * 13 % maps.size];
  return { day, levelId, seed: day % 100000, mode: 'challenge' };
}

export function compareRuns(a, b) {
  return a.time - b.time || a.errors - b.errors;
}

export function scoreText(mode, run) {
  return (mode === 'challenge' ? formatTime(run.time) + ' · ' : '') + run.errors + ' 次失误';
}
