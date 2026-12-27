import { formatTime, getAllScores, getTotals } from '../engine/scoreStore.js';

function metric(label, value) {
  return `<div><strong>${value}</strong><span>${label}</span></div>`;
}

function progress(label, value, total, color) {
  return `<div class="sc-row"><span>${label}</span><b>${value} / ${total}</b></div>
    <div class="sc-track"><div style="width:${100 * value / total}%;background:${color}"></div></div>`;
}

function overview(levels, totals) {
  const provinces = levels.filter(l => l.kind === 'province').length;
  const percent = Math.round(100 * totals.clearedLevels / levels.length);
  return `<section class="sc-panel">
    <b>全关进度</b>
    <div class="sc-summary">
      <div class="sc-ring" style="--fill:${percent}%"><strong>${percent}%</strong>
        <span>${totals.clearedLevels} / ${levels.length}</span></div>
      <div class="sc-counts">${metric('累计通关', totals.totalPlays)}${metric('累计拼块', totals.totalPieces)}</div>
    </div>
    ${progress('省份地市通关', totals.provincesCleared, provinces, '#a78bfa')}
    ${progress('挑战零失误通关', totals.perfectClears, levels.length, '#34d399')}
  </section>`;
}

function trend(score, timed) {
  const history = score.history || [];
  const runs = history.filter(r => !timed || r.mode === 'challenge').slice(0, 10).reverse();
  const values = runs.map(r => timed ? r.time : r.errors);
  const best = score.bestTime == null ? '—' : formatTime(score.bestTime);
  const stats = `<div class="sc-metrics">${metric('挑战最佳', best)}
    ${metric('挑战最少失误', score.minErrors ?? '—')}${metric('本关通关', score.plays || 0)}</div>`;
  if (!runs.length) {
    return stats + `<div class="sc-empty">${timed
      ? '完成本关挑战后，可查看用时趋势'
      : '完成本关后，可查看每局失误'}</div>`;
  }
  const mean = values.reduce((a, b) => a + b, 0) / runs.length;
  const peak = Math.max(1, ...values);
  const bars = runs.map((r, i) => {
    const value = values[i];
    const label = timed ? formatTime(value) : value;
    const date = new Date(r.at);
    return `<div class="sc-bar" title="${date.getMonth()+1}/${date.getDate()} · ${r.mode === 'challenge' ? '挑战' : '练习'}">
      <i style="height:${value / peak * 100}%"><span>${label}</span></i></div>`;
  }).join('');
  return stats + `<div class="sc-bars ${timed ? '' : 'sc-errors'}">${bars}</div>
    <div class="sc-row sc-caption"><span>近 ${runs.length} 局 · 从早到晚</span>
      <span>${timed ? '平均用时' : '平均失误'} <b>${timed ? formatTime(Math.round(mean)) : mean.toFixed(1)}</b></span></div>`;
}

function recentScores(levels, scores) {
  const recent = levels.flatMap(l => (scores[l.id]?.history || []).map(r => ({ ...r, title: l.title })))
    .sort((a, b) => b.at - a.at).slice(0, 5);
  if (!recent.length) return '';
  const rows = recent.map(r => {
    const date = new Date(r.at);
    const clock = date.toTimeString().slice(0, 5);
    const timed = r.mode === 'challenge';
    return `<tr><td>${r.title}</td><td><span class="${timed ? 'sc-blue' : 'sc-purple'}">${timed ? '挑战' : '练习'}</span></td>
      <td>${timed ? formatTime(r.time) : '—'}</td><td>${Number(r.errors)}</td>
      <td>${date.getMonth()+1}/${date.getDate()} <span>${clock}</span></td></tr>`;
  }).join('');
  return `<section class="sc-panel sc-history"><b>最近通关</b>
    <table><thead><tr><th>关卡</th><th>模式</th><th>用时</th><th>失误</th><th>日期</th></tr></thead>
    <tbody>${rows}</tbody></table></section>`;
}

export function renderScores(root, levels, selectedId) {
  const scores = getAllScores();
  const totals = getTotals(levels, scores);
  const options = levels.map(l => `<option value="${l.id}">${l.title}</option>`).join('');
  root.innerHTML = `${overview(levels, totals)}
    <section class="sc-panel">
      <div class="sc-row sc-controls">
        <select aria-label="查看关卡成绩">${options}</select>
        <div><button type="button">挑战用时</button><button type="button">全部失误</button></div>
      </div>
      <div class="sc-trend" aria-live="polite"></div>
    </section>${recentScores(levels, scores)}`;
  const picker = root.querySelector('select');
  const buttons = root.querySelectorAll('button');
  const graph = root.querySelector('.sc-trend');
  function update(timed) {
    buttons[0].setAttribute('aria-pressed', String(timed));
    buttons[1].setAttribute('aria-pressed', String(!timed));
    graph.innerHTML = trend(scores[picker.value] || {}, timed);
  }
  function showLevel() {
    const history = scores[picker.value]?.history || [];
    update(!history.length || history.some(r => r.mode === 'challenge'));
  }
  picker.value = selectedId ?? totals.recent?.levelId ?? levels[0].id;
  picker.onchange = showLevel;
  buttons[0].onclick = () => update(true);
  buttons[1].onclick = () => update(false);
  showLevel();
}
