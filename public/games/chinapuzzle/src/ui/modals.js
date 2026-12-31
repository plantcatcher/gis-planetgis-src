// UI 层：弹窗与提示。负责填充内容并回传按钮事件给上层(main)。
import { provinceInfo } from '../engine/levels.js';
import { compareRuns, inviteURL, scoreText } from '../engine/runs.js';
import { drawShareCard } from '../engine/shareCard.js';
import { formatTime } from '../engine/scoreStore.js';

export class Modals {
  constructor(handlers) {
    this.h = handlers || {};
    this.cardModal = document.getElementById('cardModal');
    this.resultModal = document.getElementById('resultModal');
    this.shareImg = document.getElementById('shareImg');
    this.shareButton = document.getElementById('resultShare');
    this.download = document.getElementById('shareDownload');
    this.shareHint = document.getElementById('shareHint');
    if (window.__mapI18nOn) {
      this.shareButton.querySelector('span').textContent = { ja: '共有', ko: '공유' }[window.__mapI18nLang] || 'Share';
    }
    this.factHint = document.getElementById('factHint');
    this.reviewModal = document.getElementById('reviewModal');
    this.copyInvite = document.getElementById('copyInvite');
    this.settingsModal = document.getElementById('settingsModal');
    this.toastEl = document.getElementById('toast');
    this._toastTimer = null;
    this.wire();
  }

  wire() {
    document.getElementById('cardClose').addEventListener('click', () => {
      this.h.onClick && this.h.onClick();
      this.hide(this.cardModal);
    });
    document.getElementById('resultClose').addEventListener('click', () => {
      this.h.onClick && this.h.onClick();
      this.hide(this.resultModal);
      this.h.onCloseResult && this.h.onCloseResult();
    });
    document.getElementById('resultReplay').addEventListener('click', () => {
      this.h.onClick && this.h.onClick();
      this.hide(this.resultModal);
      this.h.onReplay && this.h.onReplay();
    });
    this.copyInvite.addEventListener('click', async () => {
      const url = inviteURL(this.posterResult);
      try {
        await navigator.clipboard.writeText(url);
        this.copyInvite.textContent = '链接已复制';
        clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() => { this.copyInvite.textContent = '复制挑战链接'; }, 1800);
      } catch {
        window.prompt('长按复制挑战链接', url);
      }
    });
    this.shareButton.addEventListener('click', async () => {
      this.shareHint.hidden = true;
      try {
        await navigator.share({ files: [this.shareFile] });
      } catch (error) {
        if (error.name !== 'AbortError') {
          this.shareHint.textContent = '分享失败，请下载图片或长按保存';
          this.shareHint.hidden = false;
        }
      }
    });
    // 设置弹窗
    document.getElementById('settingsClose').addEventListener('click', () => {
      this.h.onClick && this.h.onClick();
      this.hide(this.settingsModal);
    });
    // 开关：音效 / 知识卡 / 省名
    const bindToggle = (id, cb) => {
      document.getElementById(id).addEventListener('click', (e) => {
        const t = e.currentTarget.querySelector('.set-toggle');
        const on = !t.classList.contains('on');
        t.classList.toggle('on', on);
        cb(on);
        this.h.onClick && this.h.onClick(); // 放 cb 之后：取消静音能听到反馈，静音则随 master 静音
      });
    };
    bindToggle('setAudio', (on) => this.h.onToggleAudio && this.h.onToggleAudio(on));
    bindToggle('setBGM', (on) => this.h.onToggleBGM && this.h.onToggleBGM(on));
    bindToggle('setCards', (on) => this.h.onToggleCards && this.h.onToggleCards(on));
    bindToggle('setNames', (on) => this.h.onToggleNames && this.h.onToggleNames(on));
    // 重新打乱
    document.getElementById('setReshuffle').addEventListener('click', () => {
      this.h.onClick && this.h.onClick();
      this.h.onReshuffle && this.h.onReshuffle();
    });
  }

  show(m) { m.classList.remove('hidden'); }
  hide(m) { m.classList.add('hidden'); }

  // 关闭所有弹层（返回主页时调用，避免残留知识卡/结算/设置挡住首页）
  hideAll() {
    this.clearHint();
    [this.cardModal, this.reviewModal, this.resultModal, this.settingsModal].forEach((m) => m && this.hide(m));
    if (this.toastEl) this.toastEl.classList.remove('show');
    if (this._toastTimer) { clearTimeout(this._toastTimer); this._toastTimer = null; }
  }

  showSettings(opts = {}) {
    const o = opts || {};
    // 开关初始态（作用于内部 .set-toggle，CSS 以 .set-toggle.on 渲染）
    document.querySelector('#setAudio .set-toggle').classList.toggle('on', o.muted === false);
    document.querySelector('#setBGM .set-toggle').classList.toggle('on', o.bgm === false);
    document.querySelector('#setCards .set-toggle').classList.toggle('on', o.suppress === false);
    document.querySelector('#setNames .set-toggle').classList.toggle('on', o.names !== false);
    // "重新打乱"仅游戏中有效：首页打开设置时隐藏
    document.getElementById('setReshuffle').classList.toggle('hidden', o.inGame !== true);
    document.getElementById('setReshuffle').textContent = o.fixedOrder ? '↻ 重新挑战' : '↻ 重新打乱';
    this.show(this.settingsModal);
  }

  clearHint() {
    clearTimeout(this.hintTimer);
    this.factHint.hidden = true;
  }

  hint(region, provinceId) {
    this.clearHint();
    this.factHint.textContent = region.short + ' ✓  查看知识卡 ›';
    this.factHint.onclick = () => this.showCard(region, provinceId);
    this.factHint.hidden = false;
    this.hintTimer = setTimeout(() => this.clearHint(), 2400);
  }

  showCard(region, provinceId) {
    this.clearHint();
    document.getElementById('cardTitle').textContent = region.name;
    const m = region.meta;
    const province = provinceId && provinceInfo(provinceId);
    const items = province ? [
      { k: '所属省级行政区', v: province.name, full: true },
      { k: '地理大区', v: province.region, full: true },
    ] : [
      { k: '简称', v: m.abbr },
      { k: '省会', v: m.capital },
      { k: '面积', v: m.area },
      { k: '人口', v: m.population },
      { k: '特色', v: m.feature, full: true },
    ];
    document.getElementById('cardGrid').innerHTML = items
      .filter(it => it.v && it.v !== '—' && it.v !== region.name)
      .map(
        (it) =>
          `<div class="card-item${it.full ? ' full' : ''}"><div class="k">${it.k}</div><div class="v">${it.v}</div></div>`
      )
      .join('');
    this.show(this.cardModal);
  }

  showReview(total, missed) {
    document.getElementById('reviewTitle').textContent = missed ? '还有 ' + missed + ' 块需要巩固' : '全部一次拼对！';
    document.getElementById('reviewNote').textContent = '已重练 ' + total + ' 块 · 不计入通关成绩';
    document.getElementById('reviewAgain').textContent = missed ? '只练这 ' + missed + ' 块' : '再练一次';
    this.show(this.reviewModal);
  }

  preparePoster(result) {
    const { mode, level, errors, time } = result;
    this.shareHint.hidden = true;
    this.shareButton.hidden = true;
    this.download.className = 'btn primary';
    this.download.hidden = true;
    this.shareImg.hidden = true;
    this.shareImg.removeAttribute('src');
    this.download.removeAttribute('href');
    this.shareFile = null;
    if (this.imageUrl) URL.revokeObjectURL(this.imageUrl);
    this.imageUrl = null;
    this.posterResult = result;
    const canvas = document.getElementById('shareCanvas');
    const fallback = () => {
      this.shareHint.textContent = this.shareImg.alt;
      this.shareHint.hidden = false;
    };
    this.shareImg.alt = [level.title, mode === 'challenge' ? formatTime(time) : '练习', `失误 ${errors}`].join(' · ');
    try {
      this.shareImg.alt = drawShareCard(canvas, result);
      canvas.toBlob(blob => {
        if (this.posterResult !== result) return;
        if (!blob) return fallback();
        this.imageUrl = URL.createObjectURL(blob);
        this.download.href = this.imageUrl;
        this.download.hidden = false;
        this.shareImg.src = this.imageUrl;
        this.shareImg.hidden = false;
        if (navigator.share && navigator.canShare && window.File) {
          const file = new File([blob], this.download.download, { type: blob.type });
          if (navigator.canShare({ files: [file] })) {
            this.shareFile = file;
            this.shareButton.hidden = false;
            this.download.className = 'btn ghost';
          }
        }
      }, 'image/png');
    } catch {
      fallback();
    }
  }

  showResult(result) {
    const { mode, score } = result;
    const panel = this.resultModal.querySelector('.result-panel');
    panel.querySelector('details').open = false;
    const { friend, missed, level } = result;
    const notes = [];
    if (friend) {
      const diff = compareRuns(result, friend);
      const outcome = diff === 0 ? '平局' : diff < 0 ? '你赢了' : '好友胜出';
      notes.push(outcome + ' · 好友 ' + scoreText(mode, friend));
    }
    if (result.day) notes.push('今日最佳 ' + formatTime(score.daily.time));
    if (level.provinceId) {
      const grade = score.minErrors === 0 ? '金章' : '徽章';
      notes.push(level.tag + grade + '已点亮');
    }
    const note = document.getElementById('runNote');
    note.hidden = !notes.length;
    note.textContent = notes.join('  /  ');
    const review = document.getElementById('reviewStart');
    review.hidden = !missed.size;
    review.textContent = '错题重练 · ' + missed.size + ' 块';
    this.copyInvite.textContent = '复制挑战链接';
    this.preparePoster(result);

    const recent = score.history.slice(0, 5);
    let best = '';
    if (score) {
      if (mode === 'challenge') {
        if (score.bestTime != null) best += `最佳用时 <b>${formatTime(score.bestTime)}</b> · `;
        if (score.minErrors != null) best += `最少失误 <b>${score.minErrors}</b> · `;
        const ch = (score.history || []).filter((h) => h.mode === 'challenge');
        if (ch.length) {
          const avg = Math.round(ch.reduce((a, h) => a + h.time, 0) / ch.length);
          best += `平均用时 <b>${formatTime(avg)}</b> · `;
        }
      } else {
        const minErr = (score.history || []).length
          ? Math.min(...score.history.map((h) => h.errors)) : null;
        if (minErr != null) best += `历史最少失误 <b>${minErr}</b> · `;
      }
      best += `累计完成 <b>${score.plays}</b> 次`;
    }
    document.getElementById('resultBest').innerHTML = best || '成绩已保存';

    const hist = (recent || []).map((r, i) => {
      const tag = r.mode === 'challenge' ? '挑战' : '练习';
      const dt = new Date(r.at);
      const d = `${dt.getMonth() + 1}/${dt.getDate()} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
      return `<div class="hist-row"><span class="h-i">#${i + 1}</span><span>${r.mode === 'challenge' ? formatTime(r.time) : '—'}</span><span>误${r.errors}</span><span>${tag}</span><span class="h-t">${d}</span></div>`;
    }).join('');
    const he = document.getElementById('resultHistory');
    if (he) he.innerHTML = hist || '<div class="hist-empty">暂无历史记录</div>';

    this.show(this.resultModal);
    panel.scrollTop = 0;
  }

  toast(msg, ms = 900) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('show');
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.toastEl.classList.remove('show'), ms);
  }
}
