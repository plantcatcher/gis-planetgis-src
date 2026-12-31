import QRCode from '../vendor/qrcode.js';
import { inviteURL } from './runs.js';
import { formatTime } from './scoreStore.js';

// 海报按 540 × 720 排版，所有设备固定导出 1080 × 1440 的 PNG。
const ink = '#103f40';
const paper = '#fff8e7';
const vermilion = '#ca492a';
const palette = ['#2b9b88', '#f6b552', '#87c6a5', '#126d70', '#e7844d', '#55b5a6', '#e7cf84'];

export function drawShareCard(canvas, result) {
  const { level, mode, time, errors, score, day: daily } = result;
  canvas.width = 1080;
  canvas.height = 1440;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  const timed = mode === 'challenge';
  const total = level.regions.length;
  const name = level.provinceId ? level.tag : '中国';
  const type = level.provinceId ? '地市拼图' : level.id === 'china-region' ? '七大地理区' : '省级行政区';
  const modeName = daily ? '每日挑战' : timed ? '挑战模式' : '练习模式';
  const date = new Date(score.history[0].at);
  const day = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(n => String(n).padStart(2, '0')).join('.');
  const stars = errors === 0 ? 5 : errors <= 2 ? 4 : errors <= 5 ? 3 : errors <= 10 ? 2 : 1;
  const badge = errors === 0 ? '零失误' : timed && score.bestTime === time ? '个人最佳' : '已通关';

  function text(str, x, y, size, weight, color, align = 'left', maxWidth = 480) {
    ctx.font = `${weight} ${size}px "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(str, x, y, maxWidth);
  }

  drawLandscape(ctx);
  // 页眉和通关印章
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i === 1 ? vermilion : ink;
    ctx.fillRect(33 + (i % 2) * 12, 26 + Math.floor(i / 2) * 12, 10, 10);
  }
  text('拼图中国', 65, 46, 21, 800, ink);
  text('GEO PUZZLE', 160, 45, 14, 700, '#49706a');
  text(day, 507, 45, 18, 600, ink, 'right');
  text(`我拼出了${name}`, 30, 117, 54, 900, ink, 'left', 361);
  text(`${type}   /   ${modeName}`, 34, 155, 22, 600, '#356763');

  ctx.save();
  ctx.translate(454, 120);
  ctx.rotate(-0.19);
  ctx.strokeStyle = vermilion;
  for (const radius of [46, 51]) {
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.lineWidth = radius === 46 ? 1 : 3;
    ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    text(i < stars ? '★' : '☆', (i - 2) * 15, -13, 13, 600, vermilion, 'center');
  }
  text(badge, 0, 14, 23, 800, vermilion, 'center', 83);
  text('CLEAR', 0, 34, 12, 800, vermilion, 'center');
  ctx.restore();

  drawMap(ctx, level);
  ctx.fillStyle = ink;
  ctx.fillRect(0, 500, 540, 105);
  const stats = [
    [timed ? '完成用时' : '本关通关次数', timed ? formatTime(time) : String(score.plays)],
    ['失误次数', String(errors)],
    ['拼图进度', `${total}/${total}`],
  ];
  stats.forEach(([label, value], i) => {
    const x = 90 + i * 180;
    text(label, x, 535, 18, 500, '#c3e6d8', 'center');
    text(value, x, 582, 42, 800, i === 0 ? '#ffda84' : paper, 'center', 158);
    if (i) {
      ctx.fillStyle = '#47716b';
      ctx.fillRect(i * 180, 525, 1, 55);
    }
  });

  text(timed ? '你能比我更快吗？' : '你能一次拼对吗？', 31, 657, 29, 800, ink, 'left', 365);
  text('扫码挑战', 33, 690, 18, 700, vermilion);
  text('planetgis.cn/chinapuzzle', 119, 690, 18, 500, '#38625f');
  drawQR(ctx, inviteURL(result));
  return [level.title, modeName, badge, ...stats.map(([k, v]) => k + ' ' + v)].join(' · ');
}

function drawLandscape(ctx) {
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 540, 720);
  const sky = ctx.createLinearGradient(0, 0, 0, 500);
  sky.addColorStop(0, paper);
  sky.addColorStop(0.68, '#f8efd2');
  sky.addColorStop(1, '#c5dfcc');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 540, 500);
  ctx.fillStyle = 'rgba(36, 94, 84, .08)';
  for (let x = 0; x < 540; x += 36) ctx.fillRect(x, 0, 0.8, 500);
  for (let y = 0; y < 500; y += 36) ctx.fillRect(0, y, 540, 0.8);
  ctx.fillStyle = '#ffcd82';
  ctx.beginPath();
  ctx.arc(418, 266, 65, 0, Math.PI * 2);
  ctx.fill();
  // 等高线与远近山脊
  ctx.strokeStyle = 'rgba(61,125,103,.17)';
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.moveTo(-10, 190 + 10 * i);
    ctx.bezierCurveTo(130, 142 + 13 * i, 36, 288 + 10 * i, 211, 294 + 10 * i);
    ctx.moveTo(550, 153 + 10 * i);
    ctx.bezierCurveTo(450, 191 + 14 * i, 588, 294 + 8 * i, 330, 319 + 10 * i);
    ctx.stroke();
  }
  for (const [color, path] of [
    ['#b1cfc0', 'M0 338Q37 360 76 351T201 400L355 411Q422 385 441 366T495 343L540 310V500H0Z'],
    ['#7eb2a3', 'M0 374L42 384Q97 408 135 405T260 467Q420 410 460 406T540 362V500H0Z'],
    ['#498e83', 'M0 409Q60 445 124 445T244 500H331Q442 464 475 439T540 412V500H0Z'],
    ['#236965', 'M0 450Q64 483 104 478L177 500H382Q464 488 540 449V500H0Z'],
  ]) {
    ctx.fillStyle = color;
    ctx.fill(new Path2D(path));
  }
}

function drawMap(ctx, level) {
  const [x, y, w, h] = level.viewBox;
  const scale = Math.min(434 / w, 305 / h);
  ctx.save();
  ctx.translate(270 - (x + w / 2) * scale, 335 - (y + h / 2) * scale);
  ctx.scale(scale, scale);
  ctx.lineJoin = 'round';
  // 用原始边界，避免游戏中为方便点选而放大的小区块遮挡相邻区域。
  const paths = level.regions.map(r => new Path2D(r.path));
  const outline = new Path2D();
  for (const path of paths) outline.addPath(path);
  ctx.save();
  ctx.translate(0, 3.5 / scale);
  ctx.strokeStyle = '#175054';
  ctx.lineWidth = 3 / scale;
  ctx.stroke(outline);
  ctx.restore();
  ctx.strokeStyle = paper;
  ctx.lineWidth = 3.6 / scale;
  ctx.stroke(outline);
  paths.forEach((path, i) => {
    ctx.fillStyle = palette[i % palette.length];
    ctx.fill(path);
    ctx.lineWidth = 1.1 / scale;
    ctx.stroke(path);
  });
  ctx.restore();
}

// 固定 4-M，33 × 33 格。每格 5 个输出像素，保留四格以上静区。
function drawQR(ctx, url) {
  const qr = new QRCode(4, 0);
  qr.addData(url);
  qr.make();
  ctx.fillStyle = ink;
  qr.modules.forEach((row, y) => row.forEach((dark, x) => {
    if (dark) ctx.fillRect(422 + 2.5 * x, 621 + 2.5 * y, 2.5, 2.5);
  }));
}
