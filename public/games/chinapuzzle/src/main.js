// 应用入口：装配引擎、渲染、拖拽、UI，并管理计时 / 缩放平移 / 模式切换。
import {
  getLevel,
  LEVELS,
  PROVINCE_LIST,
  resolveLevel,
  isProvinceLevelId,
  provinceLevelId,
  provinceInfo,
  provincesByRegion,
} from './engine/levels.js';
import { PuzzleEngine } from './engine/PuzzleEngine.js';
import { Renderer } from './engine/renderer.js';
import { DragController } from './engine/dragController.js';
import { Modals } from './ui/modals.js';
import { AudioManager } from './engine/audio.js';
import { recordResult, formatTime } from './engine/scoreStore.js';
import { dailyRun, readInvite, scoreText } from './engine/runs.js';
import { renderDaily, renderMedals } from './ui/achievements.js';
import { renderScores } from './ui/homeStats.js';
import { clientToSvg } from './engine/geo.js';
import { launchConfetti } from './engine/confetti.js';
import { CHINA } from '../data/chinaData.js';

// ---- 本地设置（持久化到 localStorage）----
const settings = {
  get muted() { return localStorage.getItem('cmp_muted') === '1'; }, // 音效（点击/放对/放错/胜利）
  set muted(v) { localStorage.setItem('cmp_muted', v ? '1' : '0'); },
  get bgmMuted() { return localStorage.getItem('cmp_bgm_muted') === '1'; }, // 背景音乐
  set bgmMuted(v) { localStorage.setItem('cmp_bgm_muted', v ? '1' : '0'); },
  get suppressCards() { return localStorage.getItem('cmp_suppress') === '1'; },
  set suppressCards(v) { localStorage.setItem('cmp_suppress', v ? '1' : '0'); },
  get showNames() { return localStorage.getItem('cmp_showNames') !== '0'; },
  set showNames(v) { localStorage.setItem('cmp_showNames', v ? '1' : '0'); },
};

const audio = new AudioManager();
audio.sfxMuted = settings.muted;
audio.bgmMuted = settings.bgmMuted;

let level = getLevel('china-province');

// ---- DOM ----
const svg = document.getElementById('map');
const viewport = document.getElementById('viewport');
const bgLayer = document.getElementById('bgLayer');
const ghostLayer = document.getElementById('ghostLayer');
const pieceLayer = document.getElementById('pieceLayer');
const traySvg = document.getElementById('traySvg');
const trayContent = document.getElementById('trayContent');
const mapWrap = document.getElementById('mapWrap');
let timerEl = document.getElementById('timer');
const progressEl = document.getElementById('progress');
const totalEl = document.getElementById('total');
const levelTitleEl = document.getElementById('levelTitle');
const hudTimer = document.getElementById('hudTimer');
const hudMode = document.getElementById('hudMode');
const progressFill = document.getElementById('progressFill');

const homeScreen = document.getElementById('homeScreen');
const homeMap = document.getElementById('homeMap');
const homeStartBtn = document.getElementById('homeStart');
const homeHelpBtn = document.getElementById('homeHelp');
const homeStats = document.getElementById('homeStats');
const homeLevels = document.getElementById('homeLevels');
const homeProvinces = document.getElementById('homeProvinces');
const homePicked = document.getElementById('homePicked');
const homeModeSeg = document.getElementById('homeModeSeg');
const homeModeDesc = document.getElementById('homeModeDesc');
const btnNames = document.getElementById('btnNames'); // 游戏内「显示名称」控件（练习模式）
let selectedLevelId = level.id;
let selectedMode = 'practice';
let provinceGridOpen = false;

// 在首页直接渲染关卡选择卡片（整图关卡 + 合集入口）
function renderHomeLevels() {
  homeLevels.innerHTML = '';
  LEVELS.forEach((l) => {
    const card = document.createElement('button');
    const isCollection = !!l.collection;
    card.className =
      'home-level-card' + (isCollection ? ' collection' : '') +
      (l.id === selectedLevelId ? ' selected' : '');
    card.dataset.level = l.id;
    if (isCollection) card.dataset.collection = '1';
    card.innerHTML =
      `<span class="hl-tag">${l.tag}</span>` +
      `<span class="hl-title">${l.title}</span>` +
      `<span class="hl-sub">${l.subtitle}</span>`;
    card.addEventListener('click', () => {
      audio.playClick();
      if (isCollection) {
        toggleProvinceGrid();
        refreshHomeSelection(); // 合集面板打开时高亮该卡片（光圈）
        return;
      }
      selectedLevelId = l.id;
      hideProvinceGrid();
      refreshHomeSelection();
      renderHomeStats();
    });
    homeLevels.appendChild(card);
  });
}

// 省份选择面板（合集内）：按大区分组 + 关键字搜索
let provinceGridBuilt = false;
function renderProvinceGrid() {
  if (provinceGridBuilt) return;
  homeProvinces.innerHTML = '';

  const search = document.createElement('input');
  search.type = 'search';
  search.className = 'prov-search';
  search.placeholder = '搜索省份，例如 广东 / 四川 / 新疆';
  homeProvinces.appendChild(search);

  const wrap = document.createElement('div');
  wrap.className = 'prov-groups';
  provincesByRegion().forEach(([region, list]) => {
    const group = document.createElement('div');
    group.className = 'prov-group';
    group.dataset.region = region;

    const head = document.createElement('div');
    head.className = 'prov-group-title';
    head.innerHTML = `${region}<span class="pg-count">${list.length} 省</span>`;
    group.appendChild(head);

    const grid = document.createElement('div');
    grid.className = 'prov-grid';
    list.forEach((p) => {
      const chip = document.createElement('button');
      chip.className = 'province-chip';
      chip.dataset.level = provinceLevelId(p.id);
      chip.dataset.key = `${p.short}|${p.name}`;
      chip.innerHTML = `<span class="pc-name">${p.short}</span><span class="pc-count">${p.count}</span>`;
      chip.addEventListener('click', () => {
        audio.playClick();
        selectedLevelId = provinceLevelId(p.id);
        refreshHomeSelection();
        renderHomeStats();
      });
      grid.appendChild(chip);
    });
    group.appendChild(grid);
    wrap.appendChild(group);
  });
  homeProvinces.appendChild(wrap);

  search.addEventListener('input', () => {
    const q = search.value.trim();
    wrap.querySelectorAll('.prov-group').forEach((g) => {
      let visible = 0;
      g.querySelectorAll('.province-chip').forEach((c) => {
        const hit = !q || c.dataset.key.includes(q);
        c.classList.toggle('hidden', !hit);
        if (hit) visible += 1;
      });
      g.classList.toggle('hidden', visible === 0);
    });
  });

  provinceGridBuilt = true;
}

function showProvinceGrid() {
  renderProvinceGrid();
  homeProvinces.classList.remove('hidden');
  provinceGridOpen = true;
  refreshHomeSelection();
}
function toggleProvinceGrid() {
  if (homeProvinces.classList.contains('hidden')) showProvinceGrid();
  else hideProvinceGrid();
}
function hideProvinceGrid() {
  homeProvinces.classList.add('hidden');
  provinceGridOpen = false;
}

// 统一刷新首页选中态（整图卡片 + 省份卡片 + 已选提示）
function refreshHomeSelection() {
  document.querySelectorAll('#homeLevels .home-level-card, #homeProvinces .province-chip').forEach((c) => {
    const isCard = c.classList.contains('home-level-card');
    const isCollectionCard = c.classList.contains('collection');
    let sel = c.dataset.level === selectedLevelId;
    // 合集面板打开时：普通/大区关卡卡片不再保持选中态，避免与合集同时高亮（省份 chip 仍正常高亮）
    if (provinceGridOpen && isCard && !isCollectionCard) sel = false;
    c.classList.toggle('selected', sel);
  });
  // 合集入口：打开省份面板、或已选中某省时均高亮（光圈）
  const col = document.querySelector('#homeLevels .home-level-card.collection');
  if (col) col.classList.toggle('selected', provinceGridOpen || isProvinceLevelId(selectedLevelId));
  renderPicked();
}

// 「已选」提示条
function selectedMeta() {
  if (isProvinceLevelId(selectedLevelId)) {
    const info = provinceInfo(selectedLevelId.replace('pc-', ''));
    return info
      ? { title: `${info.name} · 地市拼图`, tag: info.short, pieces: info.count }
      : { title: '未知关卡', tag: '—', pieces: 0 };
  }
  const l = LEVELS.find((x) => x.id === selectedLevelId) || LEVELS[0];
  return { title: l.title, tag: l.tag, pieces: l.regions.length };
}
function renderPicked() {
  if (!homePicked) return;
  // 省份面板打开但尚未选省：提示先选择
  if (provinceGridOpen && !isProvinceLevelId(selectedLevelId)) {
    homePicked.innerHTML = `已从「省内地市拼图」进入 · 请选择一个省份`;
    return;
  }
  const m = selectedMeta();
  homePicked.innerHTML = `已选：<b>${m.title}</b> · ${m.pieces} 块`;
}

const MODE_DESC = {
  practice: '无时间限制 · 显示名称 · 适合学习',
  challenge: '开始计时 · 隐藏提示 · 记录最佳成绩',
};
function selectMode(m) {
  selectedMode = m;
  homeModeSeg.querySelectorAll('.mode-seg-btn').forEach((b) =>
    b.classList.toggle('active', b.dataset.mode === m)
  );
  homeModeDesc.textContent = MODE_DESC[m];
}
const confettiCanvas = document.getElementById('confetti');

levelTitleEl.textContent = level.subtitle;
totalEl.textContent = level.regions.length;

// ---- 引擎与渲染 ----
let engine = new PuzzleEngine(level);
const dragViewport = document.getElementById('dragViewport');
const renderer = new Renderer({ svg, viewport, bgLayer, ghostLayer, pieceLayer, traySvg, trayContent, dragViewport, level });
// 桌面端（≥980px）碎片区改用多列网格（右侧栏），与 CSS 两栏布局配合
const mqDesktop = window.matchMedia('(min-width: 980px)');
renderer.grid = mqDesktop.matches;
renderer.build();

// ---- 视图变换（缩放 / 平移）----
const view = { k: 1, tx: 0, ty: 0 };
function applyView() {
  viewport.setAttribute('transform', `translate(${view.tx} ${view.ty}) scale(${view.k})`);
}
function clamp(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}
// 以屏幕点 (cx, cy) 为锚点缩放到 newK：锚点下的地图内容保持不动
function zoomAt(cx, cy, newK) {
  const c = clientToSvg(svg, viewport, cx, cy);
  view.tx += (view.k - newK) * c.x;
  view.ty += (view.k - newK) * c.y;
  view.k = newK;
  applyView();
}
function zoomBy(factor) {
  const rect = mapWrap.getBoundingClientRect();
  zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, clamp(view.k * factor, 0.6, 6));
}
// 1 屏幕像素 = 多少个 viewport 外层（svg 用户）单位。
// 注意：view.tx/ty 在 scale(k) 外层，平移增量不能直接用 clientToSvg（那里含 k），
// 否则放大后拖动会比手指慢 1/k 倍。
function mapUnitsPerPixel() {
  const m = svg.getScreenCTM();
  const s = m && m.a;
  return s > 0 ? 1 / s : 1;
}
document.getElementById('zoomIn').addEventListener('click', () => { audio.playClick(); zoomBy(1.25); });
document.getElementById('zoomOut').addEventListener('click', () => { audio.playClick(); zoomBy(0.8); });
function resetView() {
  mapPointers.clear();
  tap = null;
  pinchDist = 0;
  view.k = 1; view.tx = 0; view.ty = 0;
  applyView();
}
document.getElementById('zoomReset').addEventListener('click', () => {
  audio.playClick();
  resetView();
});

// 平移 + 双指缩放：单指拖动平移；两指 pinch 以指间中点为锚缩放、随中点平移。
// 用 Map 跟踪所有触点， pinchDist 记录上一帧指距；剩余一指时回落为平移。
const mapPointers = new Map();
let tap = null;
let pinchDist = 0;
svg.addEventListener('pointerdown', (e) => {
  mapPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  tap = mapPointers.size === 1 && mode === 'practice' && e.target.matches('.placed')
    ? { x: e.clientX, y: e.clientY, id: e.target.dataset.id } : null;
  if (mapPointers.size === 2) {
    const [p, q] = [...mapPointers.values()];
    pinchDist = Math.hypot(p.x - q.x, p.y - q.y);
  }
  try { svg.setPointerCapture(e.pointerId); } catch {}
});
svg.addEventListener('pointermove', (e) => {
  const prev = mapPointers.get(e.pointerId);
  if (!prev) return;
  if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 7) tap = null;
  if (mapPointers.size === 1) {
    // 单指平移：屏幕位移按 svg 外层比例换算，任何缩放级别都严格跟手
    const f = mapUnitsPerPixel();
    view.tx += (e.clientX - prev.x) * f;
    view.ty += (e.clientY - prev.y) * f;
    applyView();
  }
  mapPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (mapPointers.size === 2) {
    const [p, q] = [...mapPointers.values()];
    const dist = Math.hypot(p.x - q.x, p.y - q.y);
    const midX = (p.x + q.x) / 2;
    const midY = (p.y + q.y) / 2;
    if (pinchDist > 0) {
      zoomAt(midX, midY, clamp(view.k * (dist / pinchDist), 0.6, 6));
    }
    pinchDist = dist;
  }
});
function endMapPointer(e) {
  if (!mapPointers.delete(e.pointerId)) return;
  if (tap && e.type === 'pointerup') modals.showCard(engine.regionById(tap.id), level.provinceId);
  tap = null;
  try { svg.releasePointerCapture(e.pointerId); } catch {}
  if (mapPointers.size < 2) pinchDist = 0;
}
svg.addEventListener('pointerup', endMapPointer);
svg.addEventListener('pointercancel', endMapPointer);
// 滚轮缩放：以鼠标位置为锚点，缩放后指针下的内容不跑
mapWrap.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    const next = clamp(view.k * (e.deltaY < 0 ? 1.12 : 0.89), 0.6, 6);
    zoomAt(e.clientX, e.clientY, next);
  },
  { passive: false }
);

// ---- 计时 ----
let mode = 'practice';
let timerHandle = null;
let startTime = 0;
let errors = 0;
let run;
let fullResult;
const missed = new Set();

function tick() {
  const elapsed = (performance.now() - startTime) / 1000;
  timerEl.textContent = formatTime(elapsed);
}
function startTimer() {
  startTime = performance.now();
  timerEl.textContent = '00:00';
  if (timerHandle) clearInterval(timerHandle);
  timerHandle = setInterval(tick, 250);
}
function stopTimer() {
  if (timerHandle) clearInterval(timerHandle);
  timerHandle = null;
}

// ---- 状态 ----
function updateProgress() {
  const done = engine.progress();
  progressEl.textContent = done;
  if (progressFill) {
    const total = level.regions.length || 1;
    progressFill.style.width = Math.min(100, (done / total) * 100) + '%';
  }
}

async function startGame(options) {
  const base = await resolveLevel(options.levelId);
  const { reviewIds, mode: m } = options;
  const lvl = reviewIds ? {
    ...base,
    regions: base.regions.filter(r => reviewIds.has(r.id)),
    context: base.regions.filter(r => !reviewIds.has(r.id)),
    subtitle: '错题重练 · ' + reviewIds.size + ' 块',
  } : base;
  run = { ...options, seed: options.seed ?? Math.floor(Math.random() * 100000) };
  mode = m;
  level = lvl;
  missed.clear();
  modals.hideAll();
  confettiCanvas.hidden = true;
  resetView();
  document.getElementById('tray').scrollTop = 0;
  engine.setLevel(lvl);
  const practice = m === 'practice';
  renderer.setLevel(lvl, practice, run.seed);
  svg.classList.toggle('reviewing', !!reviewIds);
  svg.classList.toggle('learning', practice);
  renderer.showNames = practice && settings.showNames;
  renderer.showGhostLabels(renderer.showNames);
  if (btnNames) {
    btnNames.style.display = practice ? 'block' : 'none';
    btnNames.classList.toggle('active', renderer.showNames);
  }
  levelTitleEl.textContent = lvl.subtitle;
  totalEl.textContent = lvl.regions.length;
  errors = 0;
  updateProgress();
  hudMode.textContent = reviewIds ? '错题重练' : run.friend ? '好友 · ' + scoreText(m, run.friend)
    : (run.day ? '每日挑战' : practice ? '练习模式' : '挑战模式') + ' · ' + lvl.tag;
  if (m === 'challenge') {
    hudTimer.innerHTML = '⏱ <span id="timer">00:00</span>';
    timerEl = document.getElementById('timer');
    startTimer();
  } else {
    hudTimer.textContent = '📚 练习';
    stopTimer();
  }
  audio.startBGM(); // 练习/挑战两种模式均播放 BGM（静音时 startBGM 内部自动跳过）
}

function finishGame() {
  const t = mode === 'challenge' ? Math.round((performance.now() - startTime) / 1000) : 0;
  stopTimer();
  if (mode === 'challenge') timerEl.textContent = formatTime(t);
  audio.stopBGM();
  audio.playWin(); // 两种模式完成均播放胜利音
  confettiCanvas.hidden = false;
  launchConfetti(confettiCanvas);
  modals.clearHint();
  if (run.reviewIds) {
    modals.showReview(level.regions.length, missed.size);
    return;
  }
  const score = recordResult(level.id, { mode, time: t, errors, day: run.day });
  // 成绩打通：每完成一局，写回主站「我的学习」档案（同源 iframe 内已由 /games-sync.js 注入 window.PlanetLearning）
  try {
    if (window.PlanetLearning && typeof window.PlanetLearning.recordGame === 'function') {
      window.PlanetLearning.recordGame({
        gameId: 'chinapuzzle',
        title: '中国地图拼图挑战',
        subtitle: `${level.subtitle} · ${mode === 'challenge' ? `挑战 · 用时 ${formatTime(t)}` : '练习'} · ${errors} 失误`,
        score: null,
        total: null,
        durationSec: t,
      });
    }
  } catch (e) {}
  fullResult = { ...run, level, time: t, errors, score, missed: new Set(missed) };
  modals.showResult(fullResult);
}

// ---- 拖拽回调 ----
const drag = new DragController({
  traySvg,
  mapSvg: svg,
  mapViewport: viewport,
  renderer,
  engine,
  onPlace: (region) => {
    updateProgress();
    audio.playPlace();
    renderer.pulsePlaced(region.id);
    // 挑战模式放对后短暂显示省名（受开关控制）；练习模式轮廓已常显省名，不再叠加
    if (mode === 'challenge' && settings.showNames) {
      renderer.showPlacedName(region, false);
    }
    if (engine.isComplete()) {
      finishGame();
      return;
    }
    if (mode === 'practice' && !settings.suppressCards) modals.hint(region, level.provinceId);
  },
  onError: (region) => {
    missed.add(region.id);
    errors += 1;
    audio.playError();
  },
});

// ---- 弹窗 ----
const modals = new Modals({
  onToggleCards: (on) => {
    settings.suppressCards = !on;
    if (!on) modals.clearHint();
  },
  onToggleNames: (on) => setNames(on),
  onToggleAudio: (on) => {
    audio.ensure();
    audio.setSfxMuted(!on); // 音效独立开关（不影响 BGM）
    settings.muted = !on;
  },
  onToggleBGM: (on) => {
    audio.ensure();
    audio.setBgmMuted(!on); // 背景音乐独立开关
    settings.bgmMuted = !on;
    if (on) audio.startBGM(); else audio.stopBGM();
  },
  onReshuffle: replay,
  onClick: () => audio.playClick(), // 弹窗内按钮（关闭/重玩/开关/重打乱）统一点击音效
  onReplay: () => replay(fullResult),
});

function replay(target = run) {
  const { levelId, mode, day, friend, seed, reviewIds } = target;
  return startGame({ levelId, mode, day, friend, reviewIds, seed: day || friend ? seed : undefined });
}

function review(ids) {
  return startGame({ levelId: fullResult.levelId, mode: 'practice', reviewIds: new Set(ids) });
}
document.getElementById('reviewStart').onclick = () => review(fullResult.missed);
document.getElementById('reviewAgain').onclick = () => review(missed.size ? missed : run.reviewIds);
document.getElementById('reviewBack').onclick = () => {
  modals.hideAll();
  modals.showResult(fullResult);
};

// 省名显示：设置开关与游戏内控件共用，同步渲染器与按钮态
function setNames(on) {
  settings.showNames = on;
  if (btnNames) btnNames.classList.toggle('active', on);
  if (renderer) renderer.setNamesPersistent(on);
}
if (btnNames) {
  btnNames.addEventListener('click', () => {
    audio.playClick();
    setNames(!settings.showNames);
  });
}

// ---- 顶栏按钮 ----
const btnSettings = document.getElementById('btnSettings');
btnSettings.addEventListener('click', () => {
  audio.playClick();
  modals.showSettings({
    muted: audio.sfxMuted,
    bgm: audio.bgmMuted,
    suppress: settings.suppressCards,
    names: settings.showNames,
    mode,
    inGame: true,
    fixedOrder: !!(run?.day || run?.friend),
  });
});
// ---- 主页 ----
// 统计口径：所有可玩关卡（整图关卡 + 34 个省的地市关卡），合集入口本身不计
const STAT_LEVELS = [
  ...LEVELS.filter((l) => !l.collection).map((l) => ({
    id: l.id, pieces: l.regions.length, title: l.title, tag: l.tag, kind: 'map',
  })),
  ...PROVINCE_LIST.map((p) => ({
    id: provinceLevelId(p.id), pieces: p.count, title: `${p.name} · 地市拼图`, tag: p.short, kind: 'province',
  })),
];

function refreshRewards() {
  renderMedals();
  renderDaily(STAT_LEVELS);
}
function renderHomeStats() {
  renderScores(homeStats, STAT_LEVELS, selectedLevelId);
}
function buildHomeMap() {
  // 数据源可能不含南海诸岛描边（CHINA.background 为空），有才画，避免 d="undefined" 的 SVG 报错
  let html = CHINA.background
    ? `<path d="${CHINA.background}" fill="none" stroke="rgba(56,189,248,0.55)" stroke-width="1.8"/>`
    : '';
  for (const p of CHINA.provinces) {
    html += `<path d="${p.path}" fill="rgba(56,189,248,0.14)" stroke="rgba(56,189,248,0.60)" stroke-width="1"/>`;
  }
  homeMap.innerHTML = html;
}
function showHome() {
  confettiCanvas.hidden = true;
  stopTimer();
  audio.stopBGM();
  modals.hideAll();
  engine.reset();
  renderer.reset(mode);
  if (progressFill) progressFill.style.width = '0%';
  renderHomeLevels();
  if (isProvinceLevelId(selectedLevelId)) showProvinceGrid();
  else hideProvinceGrid();
  selectMode(selectedMode);
  refreshHomeSelection();
  renderHomeStats();
  refreshRewards();
  homeScreen.classList.remove('hidden');
}

// 启动：先显示主页（关卡与模式选择移到「开始拼图」弹层内完成）
buildHomeMap();
renderHomeLevels();
selectMode(selectedMode);
refreshHomeSelection();
// 首次打开时优先展示最近通关的地图。
renderScores(homeStats, STAT_LEVELS);
refreshRewards();
// 页面跨北京时间零点时切换今日地图，已经开始的一局仍按开始日结算。
function scheduleDaily() {
  const untilMidnight = 86400000 - (Date.now() + 8 * 3600000) % 86400000;
  setTimeout(() => { renderDaily(STAT_LEVELS); scheduleDaily(); }, untilMidnight + 50);
}
scheduleDaily();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) renderDaily(STAT_LEVELS);
});
homeScreen.classList.remove('hidden');

// ---- 开始弹层：地图 + 模式选择 ----
const startModal = document.getElementById('startModal');
const startConfirmBtn = document.getElementById('startConfirm');
const startCloseBtn = document.getElementById('startClose');

function openStartModal() {
  audio.ensure();
  audio.playClick();
  refreshHomeSelection(); // 同步已选态与「已选」提示
  startModal.classList.remove('hidden');
}
function closeStartModal() {
  audio.playClick();
  startModal.classList.add('hidden');
}
homeStartBtn.addEventListener('click', openStartModal);
startCloseBtn.addEventListener('click', closeStartModal);
startModal.addEventListener('click', (e) => {
  if (e.target === startModal) closeStartModal(); // 点背景关闭
});

const inviteModal = document.getElementById('inviteModal');
let launching = false;
async function launch(options, button) {
  if (launching) return;
  launching = true;
  audio.ensure();
  audio.playClick();
  button.disabled = true;
  try {
    await startGame(options);
    selectedLevelId = options.levelId;
    selectMode(options.mode);
    startModal.classList.add('hidden');
    inviteModal.classList.add('hidden');
    homeScreen.classList.add('hidden');
    history.pushState({ cmp: 'game' }, '');
  } catch (err) {
    console.error('关卡加载失败', err);
    modals.toast('关卡加载失败，请重试', 2400);
  } finally {
    button.disabled = false;
    launching = false;
  }
}
startConfirmBtn.onclick = () => launch({ levelId: selectedLevelId, mode: selectedMode }, startConfirmBtn);
document.getElementById('dailyStart').onclick = e => launch(dailyRun(), e.currentTarget);
document.getElementById('medalGrid').onclick = e => {
  const button = e.target.closest('[data-map]');
  if (!button) return;
  selectedLevelId = button.dataset.map;
  showProvinceGrid();
  const search = homeProvinces.querySelector('input');
  search.value = '';
  search.dispatchEvent(new Event('input'));
  openStartModal();
  homeProvinces.querySelector('.selected').scrollIntoView({ block: 'nearest' });
};

// 主站预渲染的 iframe 地址不带访问时的查询串，直接从同源壳页取邀请。
function currentInvite() {
  const vs = new URLSearchParams(location.search).get('vs');
  if (vs || window.parent === window) return readInvite(vs);
  try {
    return readInvite(new URLSearchParams(window.parent.location.search).get('vs'));
  } catch {
    return null; // 第三方嵌入无法读取父页，正常展示首页。
  }
}
const invite = currentInvite();
if (invite) {
  const map = STAT_LEVELS.find(l => l.id === invite.levelId);
  document.getElementById('inviteTitle').textContent = map.title + ' · ' + map.pieces + ' 块';
  document.getElementById('inviteScore').textContent = '好友成绩  ' + scoreText(invite.mode, invite.friend);
  document.getElementById('inviteRules').textContent = invite.mode === 'challenge'
    ? '碎片顺序相同。先比用时，同秒比失误。'
    : '练习模式 · 相同顺序，不计时，失误更少者胜。';
  document.getElementById('inviteClose').onclick = () => inviteModal.classList.add('hidden');
  document.getElementById('inviteStart').onclick = e => launch(invite, e.currentTarget);
  inviteModal.classList.remove('hidden');
}
homeModeSeg.querySelectorAll('.mode-seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => { audio.playClick(); selectMode(btn.dataset.mode); });
});
// 系统返回（浏览器/手势返回键）触发 popstate：弹掉游戏层，回主页而非退出游戏页。
// 若在主页上按返回，iframe 再无可弹历史，浏览器正常离开游戏页（回小游戏列表）。
let backPending = false; // 防止连点「返回」把游戏层和上一页一起弹掉
window.addEventListener('popstate', () => {
  backPending = false;
  if (homeScreen.classList.contains('hidden')) showHome();
});

// 顶栏「‹ 返回」：游戏中 = 退到主页；主页上 = 离开本页（iframe 场景回小游戏列表）。
// 两条路径都走 history.back()：游戏中有我们压入的一层可弹，主页上没有就直接离开。
btnHome.addEventListener('click', () => {
  audio.playClick();
  if (backPending) return;
  // 有弹层先关弹层（结算/设置/知识卡），不打断当前这一局
  const openModal = ['resultModal', 'reviewModal', 'settingsModal', 'cardModal']
    .map((id) => document.getElementById(id))
    .find((m) => m && !m.classList.contains('hidden'));
  if (openModal) {
    openModal.classList.add('hidden');
    return;
  }
  backPending = true;
  setTimeout(() => { backPending = false; }, 700); // 无可弹历史时兜底解锁
  history.back();
});
homeHelpBtn.addEventListener('click', () => {
  audio.playClick();
  modals.showSettings({
    muted: audio.sfxMuted,
    bgm: audio.bgmMuted,
    suppress: settings.suppressCards,
    names: settings.showNames,
    mode: selectedMode,
    inGame: false,
  });
});

// 跨断点切换碎片区布局：用 matchMedia 的 change 事件（比 resize + matches 的时序可靠，
// 横竖屏旋转 / 拖窄窗口都能即时切换）；同断点内的尺寸变化只重算托盘可见窗口。
mqDesktop.addEventListener('change', (e) => renderer.setGrid(e.matches));
window.addEventListener('resize', () => renderer.updateTrayView());

// 暴露给调试
window.__cmp = { engine, renderer, view, drag };
