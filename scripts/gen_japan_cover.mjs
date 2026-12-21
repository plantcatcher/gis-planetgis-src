// 生成日本拼图封面（真实都道府县矢量 + 樱花 / 太阳 / 青海波）
// 数据源：public/games/japanpuzzle/data/prefectures.json
// 输出：public/games/japanpuzzle/cover.svg
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'public/games/japanpuzzle/data/prefectures.json');
const OUT = path.join(ROOT, 'public/games/japanpuzzle/cover.svg');

const data = JSON.parse(fs.readFileSync(DATA, 'utf8'));
const COLORS = {
  北海道: '#9fbdd3', 东北: '#a9c8ae', 关东: '#e6a58f', 中部: '#dfbf83',
  近畿: '#c3a4d1', 中国: '#9cc4be', 四国: '#e6b58e', 九州: '#a8b9da', 冲绳: '#dfa2b2',
};

const mapPaths = data.prefectures
  .map((p) => `<path d="${p.path}" fill="${COLORS[p.region] || '#d8cbb2'}"/>`)
  .join('\n');

// 五瓣樱花符号
const blossom = (x, y, r, rot) => `
  <g transform="translate(${x} ${y}) rotate(${rot})">
    ${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="${-r * 0.62}" rx="${r * 0.42}" ry="${r * 0.68}" transform="rotate(${a})" fill="#f6b8c6" stroke="#e78fa4" stroke-width="1"/>`).join('')}
    <circle r="${r * 0.24}" fill="#f3d27a"/>
    <circle r="${r * 0.1}" fill="#c35a6a"/>
  </g>`;

const petals = [
  [470, 110, 20, 20], [1010, 520, 18, -30], [1120, 240, 15, 55], [320, 470, 16, 10],
  [690, 60, 13, 70], [900, 590, 14, -15], [1160, 430, 11, 35], [520, 270, 11, -40],
  [298, 86, 12, 14], [932, 452, 13, -22],
]
  .map(([x, y, s, r]) => `<path d="M0,0 C${s * 0.55},${-s * 0.75} ${s * 1.05},${-s * 0.2} ${s * 0.8},${s * 0.45} C${s * 0.45},${s * 0.35} ${s * 0.15},${s * 0.25} 0,0 Z" transform="translate(${x} ${y}) rotate(${r})" fill="#f2a8ba" opacity="0.8"/>`)
  .join('\n');

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="日本拼图 · 47 都道府县">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fbf8f0"/>
      <stop offset="1" stop-color="#efe7d7"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#d9664c" stop-opacity="0.9"/>
      <stop offset="0.78" stop-color="#c94f37" stop-opacity="0.78"/>
      <stop offset="1" stop-color="#c94f37" stop-opacity="0.52"/>
    </radialGradient>
    <pattern id="seigaiha" width="56" height="28" patternUnits="userSpaceOnUse">
      <path d="M0 28 A28 28 0 0 1 56 28 M8 28 A20 20 0 0 1 48 28 M16 28 A12 12 0 0 1 40 28" fill="none" stroke="#35506b" stroke-opacity="0.12" stroke-width="1.3"/>
    </pattern>
    <filter id="mapShadow" x="-15%" y="-10%" width="130%" height="125%">
      <feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#5b4527" flood-opacity="0.2"/>
    </filter>
    <filter id="paperNoise">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.035"/></feComponentTransfer>
    </filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" filter="url(#paperNoise)" opacity="0.8"/>

  <!-- 青海波 -->
  <rect x="0" y="430" width="1200" height="200" fill="url(#seigaiha)"/>
  <path d="M0 462 C160 420 280 500 440 458 C620 410 760 492 940 452 C1060 425 1140 446 1200 432 L1200 630 L0 630 Z" fill="#f7f1e4" opacity="0.72"/>

  <!-- 旭日：置于地图正后方 -->
  <circle cx="600" cy="304" r="250" fill="url(#sun)"/>
  <circle cx="600" cy="304" r="278" fill="none" stroke="#c94f37" stroke-opacity="0.22" stroke-width="1.5" stroke-dasharray="3 10"/>

  <!-- 樱枝与花朵 -->
  <path d="M1208 32 C1120 62 1084 96 1014 104 C956 110 934 136 892 152" fill="none" stroke="#6f4b3c" stroke-width="7" stroke-linecap="round" opacity="0.88"/>
  <path d="M1084 96 C1056 126 1034 150 1002 166 M966 108 C950 76 936 62 910 50" fill="none" stroke="#6f4b3c" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
  ${blossom(1014, 104, 28, 12)}
  ${blossom(1068, 86, 22, 38)}
  ${blossom(1002, 166, 22, -18)}
  ${blossom(910, 50, 19, 55)}
  ${blossom(1142, 54, 24, -22)}
  ${blossom(884, 150, 17, 20)}
  ${petals}

  <!-- 真实日本都道府县矢量：居中放大，窄幅裁切卡片里也能完整看到日本列岛 -->
  <g transform="translate(348.7 18.3) scale(1.15)" filter="url(#mapShadow)" stroke="#fffdf8" stroke-width="1.4" stroke-linejoin="round">
    ${mapPaths}
  </g>

  <!-- 左侧竖排标题 -->
  <g font-family="'Songti SC','Noto Serif CJK SC','Source Han Serif SC',serif" fill="#2b2b2a">
    <text x="62" y="88" font-family="system-ui,sans-serif" font-size="13" font-weight="700" letter-spacing="3.5" fill="#c94f37">GEO PUZZLE · JAPAN</text>
    <text x="86" y="188" font-size="96" font-weight="900">日</text>
    <text x="86" y="284" font-size="96" font-weight="900">本</text>
    <text x="86" y="380" font-size="96" font-weight="900">拼</text>
    <text x="86" y="476" font-size="96" font-weight="900">图</text>
    <text x="62" y="548" font-size="21" font-weight="700" fill="#35506b" letter-spacing="2">47 都道府县</text>
    <text x="62" y="580" font-size="17" font-weight="700" fill="#5f584c" letter-spacing="3" opacity="0.85">一块一块拼出来</text>
  </g>

  <!-- 右侧竖排日文与落款印章 -->
  <text transform="translate(1136 112) rotate(90)" font-family="'Songti SC','Noto Serif CJK SC',serif" font-size="22" font-weight="700" fill="#5f584c" letter-spacing="6" opacity="0.78">にほんちず パズル</text>
  <g transform="translate(1074 476) rotate(-5)">
    <rect x="0" y="0" width="58" height="58" rx="8" fill="#c94f37" opacity="0.92"/>
    <text x="29" y="26" text-anchor="middle" font-family="'Songti SC','Noto Serif CJK SC',serif" font-size="19" font-weight="700" fill="#fffdf8">日本</text>
    <text x="29" y="48" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="700" fill="#fffdf8">47</text>
  </g>

  <!-- 左下角小字 -->
  <g font-family="system-ui,-apple-system,'PingFang SC',sans-serif" font-size="11" fill="#6f6a61">
    <rect x="62" y="598" width="8" height="8" rx="2" fill="#c94f37"/>
    <text x="76" y="606" opacity="0.78">边界数据 @svg-maps/japan (CC BY 4.0)</text>
  </g>
</svg>
`;

fs.writeFileSync(OUT, svg, 'utf8');
console.log(`WROTE ${path.relative(ROOT, OUT)} | paths: ${data.prefectures.length}`);
