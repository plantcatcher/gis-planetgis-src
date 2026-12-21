/**
 * 日本拼图音频系统 — Web Audio 实时合成，无外部音频文件。
 * BGM：都节音阶（日本传统五声音阶）慢速循环，配低音铺底；
 * SFX：点击 / 吸附成功 / 放错 / 提示 / 通关音效。
 * 浏览器自动播放限制：AudioContext 在首次用户手势时创建/恢复。
 */
(function () {
  'use strict';

  var Audio = {
    ctx: null,
    master: null,
    bgmGain: null,
    sfxGain: null,
    bgmTimer: null,
    nextNote: 0,
    step: 0,
    bgmOn: false,
    bgmMuted: false,
    sfxMuted: false,

    ensure: function () {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.bgmGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.master.gain.value = 0.85;
      this.bgmGain.gain.value = 0.16;
      this.sfxGain.gain.value = 0.42;
      this.bgmGain.connect(this.master);
      this.sfxGain.connect(this.master);
      this.master.connect(this.ctx.destination);
    },

    tone: function (freq, start, dur, type, vol, dest) {
      if (!this.ctx) return;
      var o = this.ctx.createOscillator();
      var g = this.ctx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(vol, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      o.connect(g);
      g.connect(dest || this.sfxGain);
      o.start(start);
      o.stop(start + dur + 0.03);
    },

    setBgmMuted: function (muted) {
      this.bgmMuted = !!muted;
      if (muted) this.stopBGM();
      else if (this.bgmOn) this.startBGM();
    },
    setSfxMuted: function (muted) { this.sfxMuted = !!muted; },

    click: function () {
      this.ensure();
      if (!this.ctx || this.sfxMuted) return;
      var t = this.ctx.currentTime;
      this.tone(880, t, 0.05, 'triangle', 0.16);
    },
    place: function () {
      this.ensure();
      if (!this.ctx || this.sfxMuted) return;
      var t = this.ctx.currentTime;
      this.tone(659.25, t, 0.12, 'sine', 0.24);
      this.tone(987.77, t + 0.07, 0.18, 'sine', 0.2);
    },
    error: function () {
      this.ensure();
      if (!this.ctx || this.sfxMuted) return;
      this.tone(174.61, this.ctx.currentTime, 0.16, 'triangle', 0.14);
    },
    hint: function () {
      this.ensure();
      if (!this.ctx || this.sfxMuted) return;
      var t = this.ctx.currentTime;
      this.tone(783.99, t, 0.12, 'sine', 0.16);
      this.tone(1174.66, t + 0.1, 0.18, 'sine', 0.12);
    },
    win: function () {
      this.ensure();
      if (!this.ctx || this.sfxMuted) return;
      var t = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        this.tone(f, t + i * 0.12, 0.35, 'sine', 0.22);
      }, this);
    },

    // 都节音阶：D, Eb, G, A, Bb（约 293.66 / 311.13 / 392 / 440 / 466.16 Hz）
    MELODY: [293.66, 311.13, 392, 440, 392, 311.13, 293.66, 233.08,
             293.66, 392, 440, 466.16, 440, 392, 311.13, 293.66],
    BASS: [146.83, 146.83, 196, 196, 116.54, 116.54, 146.83, 146.83],

    startBGM: function () {
      this.ensure();
      if (!this.ctx || this.bgmMuted || this.bgmOn) return;
      this.bgmOn = true;
      this.step = 0;
      this.nextNote = this.ctx.currentTime + 0.1;
      var self = this;
      this.bgmTimer = setInterval(function () { self.scheduleBGM(); }, 80);
      this.scheduleBGM();
    },
    stopBGM: function () {
      this.bgmOn = false;
      if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
    },
    scheduleBGM: function () {
      if (!this.bgmOn || !this.ctx) return;
      while (this.nextNote < this.ctx.currentTime + 0.35) {
        var s = this.step;
        this.tone(this.MELODY[s % this.MELODY.length], this.nextNote, 0.34, 'sine', 0.1, this.bgmGain);
        if (s % 2 === 0) {
          var bass = this.BASS[(s >> 1) % this.BASS.length];
          this.tone(bass, this.nextNote, 0.62, 'triangle', 0.055, this.bgmGain);
        }
        this.nextNote += 0.36;
        this.step++;
      }
    },
  };

  window.JapanPuzzleAudio = Audio;
})();
