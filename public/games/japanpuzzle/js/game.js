/**
 * 日本拼图 — 47 都道府县拖拽拼合游戏
 *
 * 独立静态应用：数据来自 ./data/prefectures.json，不依赖打包器。
 * 坐标统一使用源 SVG 的 viewBox（0 0 438 516）：
 *   - 目标轮廓与碎片共用同一套路径和坐标，靠 SVG viewBox 自动适配屏幕；
 *   - 拖拽时把屏幕位移换算成 viewBox 位移，手机/桌面手感一致；
 *   - 吸附用碎片自身 bbox 中心对目标 bbox 中心的距离阈值，缩放不影响判定。
 *
 * 游玩逻辑：练习模式显示名称、不限时、放错不惩罚；挑战模式隐藏名称、计时、统计失误。
 * 完成任意模式后写入主站「我的学习」档案（若脚本可用）。
 */
(function () {
  'use strict';

  var I18n = window.JapanPuzzleI18n;
  var t = function (key) { return I18n ? I18n.t(key) : key; };
  var STORAGE_KEY = 'japanpuzzle:v1';
  var SNAP_RATIO = 0.42; // 目标 bbox 对角线 × 该系数 = 吸附半径
  var REGION_COLORS = {
    '北海道': '#7c9bb5', '东北': '#8fae91', '关东': '#d28b72', '中部': '#c9a15d',
    '近畿': '#a686b3', '中国': '#7fa9a4', '四国': '#d29b6b', '九州': '#8c9dc3', '冲绳': '#c88092',
  };

  var $ = function (id) { return document.getElementById(id); };
  var svgNS = 'http://www.w3.org/2000/svg';

  var state = {
    data: null,
    prefs: [],
    mode: 'practice',
    active: false,
    paused: false,
    finished: false,
    placed: {},
    mistakes: 0,
    startedAt: 0,
    elapsedMs: 0,
    zoom: 1,
    pan: { x: 0, y: 0 },
    panGesture: null,
    focusId: null,
    cardQueue: [],
    cardIndex: 0,
    drag: null,
    hintTimer: null,
    toastTimer: null,
    tipTimer: null,
    raf: null,
    settings: { bgm: true, sfx: true, cards: true },
  };
  var Audio = window.JapanPuzzleAudio;
  var SETTINGS_KEY = 'japanpuzzle:settings';

  // ---------- 工具 ----------
  function el(tag, attrs) {
    var node = document.createElementNS(svgNS, tag);
    for (var k in attrs) if (attrs.hasOwnProperty(k)) node.setAttribute(k, attrs[k]);
    return node;
  }
  function fmtTime(ms) {
    var s = Math.floor(ms / 1000);
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function toast(msg) {
    var node = $('toast');
    node.textContent = msg;
    node.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { node.classList.remove('show'); }, 1900);
  }
  function showTip(msg, ms) {
    var node = $('tip-bar');
    node.textContent = msg;
    node.classList.add('show');
    clearTimeout(state.tipTimer);
    state.tipTimer = setTimeout(function () { node.classList.remove('show'); }, ms || 4200);
  }
  function openModal(id) { $(id).hidden = false; }
  function closeModal(id) { $(id).hidden = true; }
  function readStore() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { return {}; }
  }
  function writeStore(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }
  function bestKey(mode) { return 'best-' + mode; }

  // ---------- 设置 ----------
  function persistSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings)); } catch (e) {}
  }
  function loadSettings() {
    var saved = {};
    try { saved = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}; } catch (e) {}
    state.settings = {
      bgm: saved.bgm !== false,
      sfx: saved.sfx !== false,
      cards: saved.cards !== false,
    };
    if (Audio) {
      Audio.setBgmMuted(!state.settings.bgm);
      Audio.setSfxMuted(!state.settings.sfx);
    }
    paintSettings();
  }
  function paintSettings() {
    $('toggle-bgm').setAttribute('aria-checked', state.settings.bgm ? 'true' : 'false');
    $('toggle-sfx').setAttribute('aria-checked', state.settings.sfx ? 'true' : 'false');
    if ($('toggle-cards')) $('toggle-cards').setAttribute('aria-checked', state.settings.cards ? 'true' : 'false');
    var hideCheck = $('card-hide-check');
    if (hideCheck) hideCheck.checked = !state.settings.cards;
  }
  function openSettings() {
    paintSettings();
    if (Audio) Audio.click();
    openModal('settings-overlay');
  }
  function setCardsEnabled(enabled) {
    state.settings.cards = enabled;
    persistSettings();
    if (!enabled) state.cardQueue = [];
    paintSettings();
  }
  function toggleSetting(key) {
    if (key === 'cards') {
      setCardsEnabled(!state.settings.cards);
      if (Audio) Audio.click();
      return;
    }
    state.settings[key] = !state.settings[key];
    persistSettings();
    if (Audio) {
      if (key === 'bgm') {
        Audio.setBgmMuted(!state.settings.bgm);
        if (state.settings.bgm && state.active && !state.paused && !state.finished) Audio.startBGM();
      } else Audio.setSfxMuted(!state.settings.sfx);
      Audio.click();
    }
    paintSettings();
  }

  // ---------- 初始化 ----------
  function applyI18n() {
    document.documentElement.lang = I18n && I18n.lang === 'en' ? 'en' : (I18n && I18n.lang === 'zh-hant' ? 'zh-Hant' : 'zh-CN');
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      nodes[i].textContent = t(key);
    }
    var ariaKeys = {
      'btn-zoom-in': 'zoomIn', 'btn-zoom-out': 'zoomOut', 'btn-zoom-reset': 'zoomReset',
      'btn-pause': 'pause', 'btn-hint': 'hint', 'btn-map-settings': 'settings',
      'btn-settings-game': 'settings', 'btn-settings-home': 'settings',
    };
    Object.keys(ariaKeys).forEach(function (id) {
      var node = $(id);
      if (!node) return;
      var label = t(ariaKeys[id]);
      node.title = label;
      node.setAttribute('aria-label', label);
    });
    if (I18n && I18n.lang === 'en') $('card-seal') && ($('card-seal').textContent = 'P');
    $('credit-line').textContent = state.data && state.data.credit
      ? (I18n && I18n.lang === 'en' ? 'Boundaries: @svg-maps/japan (CC BY 4.0) by Victor Cazanave, based on MapSVG Japan map'
        : '边界数据：@svg-maps/japan（CC BY 4.0）· 由 Victor Cazanave 基于 MapSVG 日本地图制作')
      : '';
    renderBest();
  }

  function fetchData() {
    return fetch('./data/prefectures.json').then(function (r) {
      if (!r.ok) throw new Error('data ' + r.status);
      return r.json();
    });
  }

  function init(data) {
    state.data = data;
    state.prefs = data.prefectures.map(function (p) {
      return I18n ? I18n.localizePrefecture(p) : p;
    });
    applyI18n();
    loadSettings();
    buildBoard();
    buildCover();
    buildTray();
    updateStats();
    var mq = window.matchMedia('(max-width: 900px)');
    var onLayoutChange = function () {
      if (!state.data) return;
      buildTray();
      refreshTray();
    };
    if (mq.addEventListener) mq.addEventListener('change', onLayoutChange);
    else if (mq.addListener) mq.addListener(onLayoutChange);

    ['btn-settings-home', 'btn-settings-inline', 'btn-settings-game', 'btn-map-settings'].forEach(function (id) {
      if ($(id)) $(id).addEventListener('click', openSettings);
    });
    $('btn-settings-close').addEventListener('click', function () { Audio && Audio.click(); closeModal('settings-overlay'); });
    $('toggle-bgm').addEventListener('click', function () { toggleSetting('bgm'); });
    $('toggle-sfx').addEventListener('click', function () { toggleSetting('sfx'); });
    $('toggle-cards').addEventListener('click', function () { toggleSetting('cards'); });
    $('card-hide-check').addEventListener('change', function () {
      setCardsEnabled(!this.checked);
      if (Audio) Audio.click();
    });
    $('btn-start').addEventListener('click', function () { startGame('practice'); });
    $('btn-how').addEventListener('click', function () { openModal('how-modal'); });
    $('btn-how-inline').addEventListener('click', function () { openModal('how-modal'); });
    $('how-start').addEventListener('click', function () { closeModal('how-modal'); startGame('practice'); });
    $('mode-practice').addEventListener('click', function () { startGame('practice'); });
    $('mode-challenge').addEventListener('click', function () { startGame('challenge'); });
    $('btn-back').addEventListener('click', confirmLeave);
    $('btn-zoom-in').addEventListener('click', function () { setZoom(state.zoom + 0.2, { x: 219, y: 258 }); });
    $('btn-zoom-out').addEventListener('click', function () { setZoom(state.zoom - 0.2, { x: 219, y: 258 }); });
    $('btn-zoom-reset').addEventListener('click', function () { resetView(); });
    var boardSvg = $('board-svg');
    boardSvg.addEventListener('wheel', onBoardWheel, { passive: false });
    boardSvg.addEventListener('dblclick', onBoardDblClick);
    boardSvg.addEventListener('pointerdown', onBoardPointerDown);
    $('btn-hint').addEventListener('click', useHint);
    $('btn-pause').addEventListener('click', pauseGame);
    $('btn-resume').addEventListener('click', resumeGame);
    $('btn-restart').addEventListener('click', function () { closeModal('pause-overlay'); startGame(state.mode); });
    $('btn-giveup').addEventListener('click', function () { closeModal('pause-overlay'); goHome(); });
    $('btn-finish').addEventListener('click', function () { if (Object.keys(state.placed).length === 47) finishGame(); });
    $('btn-card-close').addEventListener('click', closeCard);
    $('btn-card-next').addEventListener('click', nextCard);
    $('btn-win-home').addEventListener('click', goHome);
    $('btn-win-again').addEventListener('click', function () { closeModal('win-overlay'); startGame(state.mode); });

    var closers = document.querySelectorAll('[data-close]');
    for (var i = 0; i < closers.length; i++) {
      closers[i].addEventListener('click', function () { closeModal(this.getAttribute('data-close')); });
    }
    document.addEventListener('keydown', onKeyDown);
    loop();
  }

  function renderBest() {
    var store = readStore();
    ['practice', 'challenge'].forEach(function (mode) {
      var node = $('best-' + mode);
      if (!node) return;
      var best = store[bestKey(mode)];
      node.textContent = best ? (mode === 'challenge' ? fmtTime(best.time) + ' / ' + best.mistakes + ' ' + t('mistakes') : t('correct') + ' 47 / ' + best.mistakes + ' ' + t('mistakes')) : (I18n ? (I18n.lang === 'en' ? '—' : '—') : '—');
    });
  }

  // ---------- 封面：真实日本都道府县矢量 + 樱花 ----------
  function buildCover() {
    var svg = $('cover-map');
    if (!svg) return;
    svg.replaceChildren();
    var pastel = {
      '北海道': '#a9c4d6', '东北': '#b6cfb8', '关东': '#e9b39f', '中部': '#e3c790',
      '近畿': '#cbb1d8', '中国': '#a9cbc6', '四国': '#eac09d', '九州': '#b5c3df', '冲绳': '#e4aebc',
    };
    state.prefs.forEach(function (p) {
      var path = el('path', {
        d: p.path,
        fill: pastel[p.region] || '#d8cbb2',
        opacity: '0.92',
      });
      svg.appendChild(path);
    });
    var layer = $('sakura-layer');
    if (layer && !layer.childNodes.length) {
      for (var i = 0; i < 12; i++) {
        var petal = document.createElement('span');
        petal.className = 'petal';
        layer.appendChild(petal);
      }
    }
  }

  // ---------- 构建目标轮廓与碎片 ----------
  function bboxOf(path) {
    // 源路径用相对坐标（m/l），直接解析数字对会得到错误包围盒。
    // 这里解析 SVG path 的 M/m/L/l/H/h/V/v/Z/z 指令（源数据只用这些），
    // 得到绝对坐标的 bbox；不依赖浏览器 DOM，Node 下也能验证数据。
    var tokens = path.match(/[MmLlHhVvZz]|-?\d+(?:\.\d+)?/g) || [];
    var x = 0, y = 0, startX = 0, startY = 0, cmd = '';
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    var i = 0;
    function include(px, py) {
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
    while (i < tokens.length) {
      if (/[A-Za-z]/.test(tokens[i])) cmd = tokens[i++];
      if (!cmd) break;
      var upper = cmd.toUpperCase(), rel = cmd !== upper;
      if (upper === 'Z') { x = startX; y = startY; cmd = ''; continue; }
      if (upper === 'M' || upper === 'L') {
        if (i + 1 >= tokens.length) break;
        var nx = parseFloat(tokens[i++]), ny = parseFloat(tokens[i++]);
        x = rel ? x + nx : nx;
        y = rel ? y + ny : ny;
        include(x, y);
        if (upper === 'M') { startX = x; startY = y; cmd = rel ? 'l' : 'L'; }
      } else if (upper === 'H') {
        if (i >= tokens.length) break;
        x = rel ? x + parseFloat(tokens[i++]) : parseFloat(tokens[i++]);
        include(x, y);
      } else if (upper === 'V') {
        if (i >= tokens.length) break;
        y = rel ? y + parseFloat(tokens[i++]) : parseFloat(tokens[i++]);
        include(x, y);
      } else {
        break;
      }
    }
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }
  function centerOf(b) { return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }

  function buildBoard() {
    var ghost = $('board-ghost');
    ghost.replaceChildren();
    state.prefs.forEach(function (p) {
      p.targetBBox = bboxOf(p.path);
      p.targetCenter = centerOf(p.targetBBox);
      var radius = 4 + Math.sqrt(p.targetBBox.w * p.targetBBox.h) / 5;
      p.labelPos = { x: p.targetCenter.x, y: p.targetCenter.y + 1.8 };
      var path = el('path', { d: p.path, 'data-id': p.id });
      ghost.appendChild(path);
    });
    renderMapLabels();
  }

  // 练习模式：在目标轮廓上直接标注名称，挑战模式隐藏。
  // 标签只在托盘里所有同位置碎片中占据很小的字体，随底板一起缩放。
  function renderMapLabels() {
    var layer = $('board-labels');
    layer.replaceChildren();
    if (state.mode === 'challenge') return;
    var size = state.data && state.data.label ? state.data.label.size : 5.2;
    state.prefs.forEach(function (p) {
      var text = el('text', { x: p.labelPos.x, y: p.labelPos.y, 'font-size': size });
      text.textContent = p.name;
      layer.appendChild(text);
    });
  }

  function trayLayoutMode() {
    return window.matchMedia('(max-width: 900px)').matches ? 'horizontal' : 'grid';
  }

  function trayLayout() {
    // 桌面：2 列竖排网格，wheel 滚动；移动端：单行横排，可横向滑动。
    // 两种模式都用统一的等比 scale 放置碎片（preserveAspectRatio 保持 meet），
    // 不再用 preserveAspectRatio="none" 把碎片上下/左右拉伸。
    var mode = trayLayoutMode();
    var remaining = state.prefs.filter(function (p) { return !state.placed[p.id]; });
    var cols, cw, ch, pad;
    if (mode === 'horizontal') { cols = Math.max(1, remaining.length); cw = 112; ch = 100; pad = 8; }
    else { cols = 2; cw = 168; ch = 160; pad = 12; }
    var rows = Math.ceil(remaining.length / cols);
    var width = cols * cw;
    var height = Math.max(1, rows * ch);
    var svg = $('tray-svg');
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    svg.setAttribute('preserveAspectRatio', 'xMinYMin meet');
    if (mode === 'horizontal') {
      svg.style.width = width + 'px';
      svg.style.height = height + 'px';
    } else {
      svg.style.width = '100%';
      svg.style.height = 'auto';
    }
    svg.replaceChildren();
    remaining.forEach(function (p, i) {
      var col = i % cols, row = Math.floor(i / cols);
      var b = bboxOf(p.path);
      var labelRoom = state.mode === 'challenge' ? 0 : (mode === 'horizontal' ? 20 : 27);
      var scale = Math.min((cw - pad * 2) / Math.max(b.w, 1), (ch - pad * 2 - labelRoom) / Math.max(b.h, 1));
      var offsetX = col * cw + cw / 2 - (b.x + b.w / 2) * scale;
      var offsetY = row * ch + (ch - labelRoom) / 2 - (b.y + b.h / 2) * scale;
      p.trayScale = scale;
      p.trayOffset = { x: offsetX, y: offsetY };
      p.trayLabel = { x: col * cw + cw / 2, y: (row + 1) * ch - (mode === 'horizontal' ? 5 : 7) };
      var g = el('g', { class: 'tray-piece', 'data-id': p.id });
      var path = el('path', {
        d: p.path, class: 'piece', 'data-id': p.id,
        transform: 'translate(' + offsetX + ',' + offsetY + ') scale(' + scale + ')',
        fill: REGION_COLORS[p.region] || '#b9a88a',
      });
      g.appendChild(path);
      if (state.mode !== 'challenge') {
        var label = el('text', { x: p.trayLabel.x, y: p.trayLabel.y, class: 'piece-label', 'font-size': mode === 'horizontal' ? 15 : 18 });
        label.textContent = p.name;
        g.appendChild(label);
      }
      svg.appendChild(g);
      p.trayNode = g;
    });
  }

  function buildTray() { trayLayout(); }

  function refreshTray() {
    // 重新布局剩余碎片，让后面/旁边的碎片自动补上空位。
    trayLayout();
    var remaining = state.prefs.length - Object.keys(state.placed).length;
    $('tray-count').textContent = String(remaining);
    $('tray-empty-hint').hidden = remaining > 0;
    $('btn-finish').hidden = remaining > 0;
  }

  function renderPlaced() {
    var layer = $('board-placed');
    layer.replaceChildren();
    state.prefs.forEach(function (p) {
      if (!state.placed[p.id]) return;
      var g = el('g');
      var path = el('path', {
        d: p.path, 'data-id': p.id, fill: REGION_COLORS[p.region] || '#b9a88a',
      });
      path.addEventListener('click', function () { showCard(p.id); });
      g.appendChild(path);
      layer.appendChild(g);
    });
  }

  function viewTransform() {
    var z = state.zoom;
    var tx = 219 + state.pan.x - 219 * z;
    var ty = 258 + state.pan.y - 258 * z;
    return 'translate(' + tx + ',' + ty + ') scale(' + z + ')';
  }
  function applyViewTransform() {
    var tr = viewTransform();
    ['board-ghost', 'board-labels', 'board-placed', 'board-target', 'board-drag'].forEach(function (id) {
      var node = $(id);
      if (node) node.setAttribute('transform', tr);
    });
  }
  function clampPan() {
    var z = state.zoom;
    var limitX = 90 + Math.max(0, z - 1) * 310;
    var limitY = 110 + Math.max(0, z - 1) * 370;
    state.pan.x = Math.max(-limitX, Math.min(limitX, state.pan.x));
    state.pan.y = Math.max(-limitY, Math.min(limitY, state.pan.y));
  }
  // anchorRoot：缩放时希望保持不动的棋盘根坐标（滚轮为指针位置，按钮为视口中心）。
  function setZoom(next, anchorRoot) {
    var prev = state.zoom;
    var z = Math.max(0.7, Math.min(3.2, Math.round(next * 1000) / 1000));
    if (anchorRoot && z !== prev) {
      var k = z / prev;
      state.pan.x = (anchorRoot.x - 219) - (anchorRoot.x - 219 - state.pan.x) * k;
      state.pan.y = (anchorRoot.y - 258) - (anchorRoot.y - 258 - state.pan.y) * k;
    }
    state.zoom = z;
    clampPan();
    applyViewTransform();
  }
  function resetView() {
    state.zoom = 1;
    state.pan = { x: 0, y: 0 };
    applyViewTransform();
  }

  // ---------- 游戏流程 ----------
  function startGame(mode) {
    closeModal('how-modal');
    closeModal('win-overlay');
    closeModal('pause-overlay');
    closeModal('card-overlay');
    state.mode = mode;
    state.active = true;
    state.paused = false;
    state.finished = false;
    state.placed = {};
    state.mistakes = 0;
    state.paused = false;
    state.finished = false;
    state.focusId = null;
    state.cardQueue = [];
    state.pending = null;
    state.panGesture = null;
    if ($('board-svg').classList) $('board-svg').classList.remove('is-panning');
    if (state.drag && state.drag.node && state.drag.node.parentNode) {
      state.drag.node.parentNode.removeChild(state.drag.node);
    }
    state.drag = null;
    state.startedAt = performance.now();
    state.elapsedMs = 0;
    clearTimeout(state.hintTimer);
    $('board-target').replaceChildren();
    $('board-drag').replaceChildren();
    resetView();
    buildTray();
    renderPlaced();
    renderMapLabels();
    refreshTray();
    updateStats();
    if (Audio) { Audio.click(); if (state.settings.bgm) Audio.startBGM(); }
    $('mode-label').textContent = t(mode);
    $('btn-finish').textContent = I18n && I18n.lang === 'en' ? 'See results' : (I18n && I18n.lang === 'zh-hant' ? '結束並查看成績' : '结束并查看成绩');
    $('pause-stats').textContent = t('correct') + ' ' + Object.keys(state.placed).length + '/47 · ' + t('time') + ' ' + fmtTime(state.elapsedMs);
    switchScreen('game');
    showTip(getTip(), 5000);
  }

  function getTip() {
    var I = I18n;
    if (!I) return '';
    var tips = [];
    for (var k = 0; k < 5; k++) { var v = t('tip' + (k + 1)); if (v !== 'tip' + (k + 1)) tips.push(v); }
    return tips.length ? tips[Math.floor(Math.random() * tips.length)] : '';
  }

  function switchScreen(name) {
    $('home').classList.toggle('is-active', name === 'home');
    $('game').classList.toggle('is-active', name === 'game');
  }

  function goHome() {
    state.active = false;
    state.paused = false;
    state.pending = null;
    state.panGesture = null;
    if ($('board-svg') && $('board-svg').classList) $('board-svg').classList.remove('is-panning');
    if (state.drag && state.drag.node && state.drag.node.parentNode) {
      state.drag.node.parentNode.removeChild(state.drag.node);
    }
    state.drag = null;
    if (Audio) { Audio.stopBGM(); Audio.click(); }
    closeModal('pause-overlay');
    closeModal('card-overlay');
    renderBest();
    switchScreen('home');
  }

  function confirmLeave() {
    if (!state.active || state.finished || Object.keys(state.placed).length === 0) { goHome(); return; }
    pauseGame();
  }

  function pauseGame() {
    if (!state.active || state.paused) return;
    state.paused = true;
    if (Audio) Audio.stopBGM();
    accumulateTime();
    $('pause-stats').textContent = t('correct') + ' ' + Object.keys(state.placed).length + '/47 · ' + t('time') + ' ' + fmtTime(state.elapsedMs);
    openModal('pause-overlay');
  }

  function resumeGame() {
    if (!state.paused) return;
    state.paused = false;
    state.startedAt = performance.now();
    if (Audio) { Audio.click(); if (state.settings.bgm) Audio.startBGM(); }
    closeModal('pause-overlay');
  }

  function accumulateTime() {
    if (!state.active || state.paused || state.finished) return;
    var now = performance.now();
    state.elapsedMs += now - state.startedAt;
    state.startedAt = now;
  }

  function updateStats() {
    $('stat-correct').textContent = String(Object.keys(state.placed).length);
    $('stat-mistakes').textContent = String(state.mistakes);
    $('stat-time').textContent = fmtTime(state.elapsedMs);
  }

  function loop() {
    if (state.active && !state.paused && !state.finished) {
      $('stat-time').textContent = fmtTime(state.elapsedMs + performance.now() - state.startedAt);
    }
    state.raf = requestAnimationFrame(loop);
  }

  // ---------- 拖拽 ----------
  // 屏幕坐标 -> 棋盘根坐标系（不含缩放层变换），再换算进 board-drag 局部坐标。
  function screenToBoardRoot(clientX, clientY) {
    var svg = $('board-svg');
    var pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    var m = svg.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    var base = pt.matrixTransform(m.inverse());
    return { x: base.x, y: base.y };
  }
  function boardRootToLocal(root) {
    var z = state.zoom;
    return {
      x: 219 + (root.x - 219 - state.pan.x) / z,
      y: 258 + (root.y - 258 - state.pan.y) / z,
    };
  }

  // ---------- 地图缩放与平移 ----------
  function onBoardWheel(evt) {
    if (!state.active || state.paused || state.finished) return;
    evt.preventDefault();
    var delta = evt.deltaY;
    if (evt.deltaMode === 1) delta *= 16;
    else if (evt.deltaMode === 2) delta *= 100;
    if (!delta) return;
    var factor = Math.exp(-delta * (evt.ctrlKey ? 0.01 : 0.0016));
    var root = screenToBoardRoot(evt.clientX, evt.clientY);
    setZoom(state.zoom * factor, root);
  }
  function onBoardDblClick(evt) {
    if (!state.active || state.paused || state.finished) return;
    if (evt.target.closest && evt.target.closest('#board-placed path')) return;
    evt.preventDefault();
    var root = screenToBoardRoot(evt.clientX, evt.clientY);
    setZoom(state.zoom * (evt.shiftKey ? 1 / 1.5 : 1.5), root);
  }
  function onBoardPointerDown(evt) {
    if (!state.active || state.paused || state.finished) return;
    if (state.drag || state.pending || state.panGesture) return;
    if (evt.button !== undefined && evt.button !== 0) return;
    if (evt.target.closest && evt.target.closest('#board-placed path')) return;
    state.panGesture = {
      pointerId: evt.pointerId,
      startX: evt.clientX,
      startY: evt.clientY,
      rootStart: screenToBoardRoot(evt.clientX, evt.clientY),
      panX: state.pan.x,
      panY: state.pan.y,
      moved: false,
    };
    try { $('board-svg').setPointerCapture(evt.pointerId); } catch (e) {}
  }
  function onPanMove(evt) {
    var g = state.panGesture;
    if (!g || evt.pointerId !== g.pointerId) return;
    var dx = evt.clientX - g.startX;
    var dy = evt.clientY - g.startY;
    if (!g.moved && Math.hypot(dx, dy) < 4) return;
    g.moved = true;
    evt.preventDefault();
    var root = screenToBoardRoot(evt.clientX, evt.clientY);
    state.pan.x = g.panX + (root.x - g.rootStart.x);
    state.pan.y = g.panY + (root.y - g.rootStart.y);
    clampPan();
    applyViewTransform();
    $('board-svg').classList.add('is-panning');
  }
  function onPanUp(evt) {
    var g = state.panGesture;
    if (!g || evt.pointerId !== g.pointerId) return;
    state.panGesture = null;
    try { $('board-svg').releasePointerCapture(g.pointerId); } catch (e) {}
    $('board-svg').classList.remove('is-panning');
  }

  function startDrag(gesture, evt) {
    var pref = gesture.pref;
    evt.preventDefault();
    var g = el('g');
    var path = el('path', {
      d: pref.path, class: 'piece is-dragging', fill: REGION_COLORS[pref.region] || '#b9a88a',
    });
    g.appendChild(path);
    $('board-drag').appendChild(g);
    state.drag = {
      id: pref.id, pref: pref, node: g, path: path,
      startClient: { x: gesture.startX, y: gesture.startY },
      pieceCenterClient: { x: gesture.centerX, y: gesture.centerY },
      pointerId: gesture.pointerId,
      moved: false,
      localCenter: pref.targetCenter,
    };
    try { document.documentElement.setPointerCapture(gesture.pointerId); } catch (e) {}
    updateDrag(evt);
  }

  function updateDrag(evt) {
    var drag = state.drag;
    if (!drag || evt.pointerId !== drag.pointerId) return;
    evt.preventDefault();
    var dx = evt.clientX - drag.startClient.x;
    var dy = evt.clientY - drag.startClient.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true;
    // 碎片中心跟随指针：保持按下时中心与指针的偏移，再把中心映射到棋盘缩放层内。
    var centerClient = {
      x: drag.pieceCenterClient.x + dx,
      y: drag.pieceCenterClient.y + dy,
    };
    var root = screenToBoardRoot(centerClient.x, centerClient.y);
    var local = boardRootToLocal(root);
    drag.localCenter = local;
    var tx = local.x - drag.pref.targetCenter.x;
    var ty = local.y - drag.pref.targetCenter.y;
    drag.node.setAttribute('transform', 'translate(' + tx + ',' + ty + ')');
  }

  function placePiece(pref) {
    if (Audio) Audio.place();
    state.placed[pref.id] = true;
    if (state.focusId === pref.id) clearHint();
    renderPlaced();
    refreshTray();
    updateStats();
    if (state.mode === 'practice' && state.settings.cards) {
      state.cardQueue.push(pref.id);
      if (state.cardQueue.length === 1) showCard(pref.id);
    }
    if (Object.keys(state.placed).length === state.prefs.length) {
      setTimeout(finishGame, 420);
    }
  }

  function wrongDrop() {
    if (Audio) Audio.error();
    if (state.mode === 'challenge') {
      state.mistakes++;
      updateStats();
      toast(t('wrongToast'));
    } else {
      toast(t('practiceToast'));
    }
  }

  function finishDrag(evt) {
    var drag = state.drag;
    if (!drag || evt.pointerId !== drag.pointerId) return;
    state.drag = null;
    try { document.documentElement.releasePointerCapture(drag.pointerId); } catch (e) {}
    if (drag.node && drag.node.parentNode) drag.node.parentNode.removeChild(drag.node);
    if (evt.type === 'pointercancel' || !drag.moved) return;
    var target = drag.pref.targetCenter;
    var radius = Math.max(16, Math.sqrt(drag.pref.targetBBox.w * drag.pref.targetBBox.h) * SNAP_RATIO);
    var dist = Math.hypot(drag.localCenter.x - target.x, drag.localCenter.y - target.y);
    if (dist <= radius) {
      placePiece(drag.pref);
      return;
    }
    var boardRect = $('board-svg').getBoundingClientRect();
    var overBoard = evt.clientX >= boardRect.left && evt.clientX <= boardRect.right &&
      evt.clientY >= boardRect.top && evt.clientY <= boardRect.bottom;
    if (overBoard) wrongDrop();
  }

  // 手势：先按下待定；移动超过阈值后，横排模式下横向滑动让给托盘原生滚动，
  // 竖向移动才拾起碎片。避免手机上一滑托盘就误触发拖拽。
  function onPointerDown(evt) {
    if (!state.active || state.paused || state.finished) return;
    if (state.drag || state.pending) return;
    var pieceEl = evt.target.closest ? evt.target.closest('.tray-piece') : null;
    if (!pieceEl) return;
    var pref = state.prefs.filter(function (p) { return p.id === pieceEl.getAttribute('data-id'); })[0];
    if (!pref || state.placed[pref.id]) return;
    var pathEl = pieceEl.querySelector('path');
    var rect = pathEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    state.pending = {
      pointerId: evt.pointerId,
      pref: pref,
      node: pieceEl,
      startX: evt.clientX,
      startY: evt.clientY,
      centerX: rect.x + rect.width / 2,
      centerY: rect.y + rect.height / 2,
    };
  }

  function onPointerMove(evt) {
    if (state.panGesture) { onPanMove(evt); return; }
    if (state.pending && evt.pointerId === state.pending.pointerId) {
      var g = state.pending;
      var dx = evt.clientX - g.startX;
      var dy = evt.clientY - g.startY;
      if (Math.hypot(dx, dy) < 8) return;
      if (trayLayoutMode() === 'horizontal' && Math.abs(dx) >= Math.abs(dy)) {
        // 横向手势交给托盘横向滚动
        state.pending = null;
        return;
      }
      state.pending = null;
      startDrag(g, evt);
      return;
    }
    if (state.drag) updateDrag(evt);
  }

  function onPointerUp(evt) {
    if (state.panGesture && evt.pointerId === state.panGesture.pointerId) { onPanUp(evt); return; }
    if (state.pending && evt.pointerId === state.pending.pointerId) {
      state.pending = null;
      return;
    }
    if (state.drag) finishDrag(evt);
  }

  document.addEventListener('pointerdown', onPointerDown);
  document.addEventListener('pointermove', onPointerMove);
  document.addEventListener('pointerup', onPointerUp);
  document.addEventListener('pointercancel', onPointerUp);

  // ---------- 提示 ----------
  function useHint() {
    if (!state.active || state.paused || state.finished) return;
    var candidates = state.prefs.filter(function (p) { return !state.placed[p.id]; });
    if (!candidates.length) return;
    var pref = candidates[Math.floor(Math.random() * candidates.length)];
    if (Audio) Audio.hint();
    clearHint();
    state.focusId = pref.id;
    var layer = $('board-target');
    layer.replaceChildren();
    var path = el('path', { d: pref.path });
    layer.appendChild(path);
    if (state.mode === 'challenge') { state.mistakes++; updateStats(); }
    toast(t('hintToast'));
    state.hintTimer = setTimeout(clearHint, 3000);
  }
  function clearHint() {
    clearTimeout(state.hintTimer);
    state.focusId = null;
    $('board-target').replaceChildren();
  }

  // ---------- 知识卡 ----------
  function showCard(id) {
    var pref = state.prefs.filter(function (p) { return p.id === id; })[0];
    if (!pref) return;
    state.cardIndex = state.cardQueue.indexOf(id) >= 0 ? state.cardQueue.indexOf(id) : 0;
    $('card-index').textContent = String(state.cardIndex + 1).padStart(2, '0') + ' / ' + state.prefs.length;
    $('card-name').textContent = pref.name;
    $('card-romaji').textContent = pref.romaji;
    $('card-region').textContent = pref.region;
    $('card-capital').textContent = pref.capital;
    $('card-fact').textContent = pref.fact;
    var seal = $('card-seal');
    if (seal) seal.textContent = I18n && I18n.lang === 'en' ? 'P' : '県';
    if ($('card-hide-check')) $('card-hide-check').checked = !state.settings.cards;
    openModal('card-overlay');
  }
  function closeCard() {
    closeModal('card-overlay');
    state.cardQueue.shift();
  }
  function nextCard() {
    closeModal('card-overlay');
    state.cardQueue.shift();
    if (state.cardQueue.length) setTimeout(function () { showCard(state.cardQueue[0]); }, 180);
  }

  // ---------- 结算 ----------
  function finishGame() {
    if (state.finished) return;
    accumulateTime();
    state.finished = true;
    state.active = false;
    closeCard();
    clearHint();
    if (Audio) { Audio.stopBGM(); Audio.win(); }
    var time = Math.round(state.elapsedMs / 1000);
    var accuracy = Math.round(47 / (47 + state.mistakes) * 100);
    $('win-time').textContent = fmtTime(state.elapsedMs);
    $('win-correct').textContent = '47/47';
    $('win-mistakes').textContent = String(state.mistakes);
    $('win-score').textContent = accuracy + '%';
    var store = readStore();
    var key = bestKey(state.mode);
    var best = store[key];
    var isBest = !best || (state.mode === 'challenge' ? time < best.time : state.mistakes < best.mistakes);
    if (isBest) {
      store[key] = { time: time, mistakes: state.mistakes, at: new Date().toISOString() };
      writeStore(store);
    }
    $('win-best').textContent = isBest ? (I18n && I18n.lang === 'en' ? '★ New personal best' : '★ 新纪录！') : '';
    renderBest();

    // 成绩打通：与主站其它游戏同口径写入「我的学习」
    try {
      if (window.PlanetLearning && typeof window.PlanetLearning.recordGame === 'function') {
        window.PlanetLearning.recordGame({
          gameId: 'japanpuzzle',
          title: '日本拼图',
          subtitle: (state.mode === 'challenge' ? '挑战' : '练习') + ' · ' + fmtTime(state.elapsedMs) + ' · ' + state.mistakes + ' 失误',
          score: 47,
          total: 47,
          durationSec: time,
        });
      }
    } catch (e) {}
    openModal('win-overlay');
  }

  function onKeyDown(evt) {
    if (evt.key === 'Escape') {
      if (!$('settings-overlay').hidden) closeModal('settings-overlay');
      else if (!$('card-overlay').hidden) closeCard();
      else if (!$('pause-overlay').hidden) resumeGame();
      else if (!$('how-modal').hidden) closeModal('how-modal');
      return;
    }
    if (!state.active || state.paused || state.finished) return;
    if (!$('settings-overlay').hidden || !$('card-overlay').hidden || !$('pause-overlay').hidden || !$('win-overlay').hidden || !$('how-modal').hidden) return;
    if (evt.key === '+' || evt.key === '=') { evt.preventDefault(); setZoom(state.zoom * 1.2, { x: 219, y: 258 }); }
    else if (evt.key === '-' || evt.key === '_') { evt.preventDefault(); setZoom(state.zoom / 1.2, { x: 219, y: 258 }); }
    else if (evt.key === '0') { evt.preventDefault(); resetView(); }
  }

  fetchData().then(init).catch(function (err) {
    document.body.innerHTML = '<div style="padding:40px;font-family:sans-serif">Failed to load puzzle data: ' + (err && err.message) + '</div>';
  });
})();
