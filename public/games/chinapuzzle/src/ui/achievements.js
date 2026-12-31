import { CHINA } from '../../data/chinaData.js';
import { provinceLevelId } from '../engine/levels.js';
import { dailyRun } from '../engine/runs.js';
import { formatTime, getAllScores } from '../engine/scoreStore.js';

export function renderDaily(levels) {
  const { day, levelId } = dailyRun();
  const level = levels.find(l => l.id === levelId);
  const best = getAllScores()[levelId]?.daily;
  const title = level.kind === 'province' ? level.tag + '地市' : level.title;
  const status = document.getElementById('dailyStatus');
  document.getElementById('dailyTitle').textContent = title + ' · ' + level.pieces + ' 块';
  status.textContent = best?.day === day ? '已完成 · ' + formatTime(best.time) : '计时挑战 →';
  status.classList.toggle('done', best?.day === day);
}

export function renderMedals() {
  const scores = getAllScores();
  let unlocked = 0;
  document.getElementById('medalGrid').innerHTML = CHINA.provinces.map(p => {
    const id = provinceLevelId(p.adcode);
    const score = scores[id];
    const grade = score?.minErrors === 0 ? 'gold' : score?.plays ? 'lit' : '';
    if (grade) unlocked++;
    const status = grade === 'gold' ? '挑战零失误' : grade ? '已通关' : '待解锁';
    return `<button data-map="${id}" class="medal ${grade}" aria-label="${p.short} · ${status}" title="${status}">
      <b>${p.abbr}</b><span>${p.short}</span></button>`;
  }).join('');
  document.getElementById('medalCount').textContent = unlocked + ' / ' + CHINA.provinces.length;
}
