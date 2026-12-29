#!/usr/bin/env node
/* 生成「日本铁路与车站分布互动地图」封面 SVG（960×540）
   输入：public/maps/japan-railways/data/{lines_low.json,stations.json,prefs.geojson,meta.json}
   输出：public/maps/japan-railways/cover.svg
   线路按事业者种别着色（与地图应用一致），新干线最后描边以突出干线。 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DATA = path.join(ROOT, 'public/maps/japan-railways/data');
const OUT = path.join(ROOT, 'public/maps/japan-railways/cover.svg');

const linesFC = JSON.parse(fs.readFileSync(path.join(DATA, 'lines_low.json'), 'utf8'));
const stationsFC = JSON.parse(fs.readFileSync(path.join(DATA, 'stations.json'), 'utf8'));
const prefsFC = JSON.parse(fs.readFileSync(path.join(DATA, 'prefs.geojson'), 'utf8'));
const meta = JSON.parse(fs.readFileSync(path.join(DATA, 'meta.json'), 'utf8'));

const W = 960, H = 540;
const COLORS = {
  shinkansen: '#ff4d4f',
  jr: '#38bdf8',
  public: '#c084fc',
  private: '#34d399',
  third: '#fbbf24'
};
const WIDTHS = { shinkansen: 2.05, jr: 1.12, public: 1.0, private: 1.0, third: 0.95 };

function mercY(lat) {
  const s = Math.sin(lat * Math.PI / 180);
  return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
}

/* 取铁路网实际范围（略留边），让地图在封面上尽量大 */
const bb = [Infinity, Infinity, -Infinity, -Infinity];
for (const f of linesFC.features) {
  const g = f.geometry;
  const rings = g.type === 'MultiLineString' ? g.coordinates : [g.coordinates];
  for (const ring of rings) {
    for (const pt of ring) {
      if (pt[0] < bb[0]) bb[0] = pt[0];
      if (pt[1] < bb[1]) bb[1] = pt[1];
      if (pt[0] > bb[2]) bb[2] = pt[0];
      if (pt[1] > bb[3]) bb[3] = pt[1];
    }
  }
}
bb[0] -= 0.35; bb[1] -= 0.35; bb[2] += 0.35; bb[3] += 0.35;
const x0 = (bb[0] + 180) / 360, x1 = (bb[2] + 180) / 360;
const y0 = mercY(bb[3]), y1 = mercY(bb[1]);
const mapH = 508;
const scale = mapH / (y1 - y0);
const mapW = (x1 - x0) * scale;
const mapX = W - mapW - 18;
const mapY = 16;

function px(lng) { return mapX + ((lng + 180) / 360 - x0) * scale; }
function py(lat) { return mapY + (mercY(lat) - y0) * scale; }

/* 路径简化：相邻保留点至少间隔 minDist 像素 */
function pathFromMulti(multi, minDist) {
  let d = '';
  for (const ring of multi) {
    let lastX = null, lastY = null, started = false;
    for (let i = 0; i < ring.length; i++) {
      const x = px(ring[i][0]), y = py(ring[i][1]);
      const last = i === ring.length - 1;
      if (!started) {
        d += 'M' + Math.round(x) + ' ' + Math.round(y);
        lastX = x; lastY = y; started = true;
        continue;
      }
      if (!last) {
        const dx = x - lastX, dy = y - lastY;
        if (dx * dx + dy * dy < minDist * minDist) continue;
      }
      d += 'L' + Math.round(x) + ' ' + Math.round(y);
      lastX = x; lastY = y;
    }
  }
  return d;
}

/* 都道府县界（很淡的参考线层） */
let prefPath = '';
for (const f of prefsFC.features) {
  const g = f.geometry;
  const rings = g.type === 'MultiPolygon' ? g.coordinates.flat() : g.coordinates;
  prefPath += pathFromMulti(rings, 2.2);
}

/* 线路：按事业者分组，新干线最后画 */
const byInst = {};
for (const f of linesFC.features) {
  const inst = f.properties.inst;
  (byInst[inst] = byInst[inst] || []).push(f);
}
const drawOrder = ['third', 'public', 'private', 'jr', 'shinkansen'];
let lineSvg = '';
for (const inst of drawOrder) {
  const arr = byInst[inst] || [];
  if (!arr.length) continue;
  lineSvg += `<g fill="none" stroke="${COLORS[inst]}" stroke-width="${WIDTHS[inst]}" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.92">`;
  for (const f of arr) {
    const g = f.geometry;
    const multi = g.type === 'MultiLineString' ? g.coordinates : [g.coordinates];
    const d = pathFromMulti(multi, 0.9);
    if (d) lineSvg += `<path d="${d}"/>`;
  }
  lineSvg += '</g>';
}

/* 主要枢纽站：服务线路数 ≥ 6 的车站 */
const hubs = stationsFC.features.filter(f => (f.properties.n || 0) >= 1 && f.properties.lines.length >= 6);
let hubSvg = '';
for (const f of hubs) {
  const c = f.geometry.coordinates;
  hubSvg += `<circle cx="${px(c[0]).toFixed(1)}" cy="${py(c[1]).toFixed(1)}" r="2.1" fill="#ffffff" fill-opacity="0.88"/>`;
}

const counts = meta.counts || {};
const nLines = counts.lineEntities || linesFC.features.length;
const nStations = counts.stations || stationsFC.features.length;
const nPrefs = counts.prefectures || 47;
const nShink = counts.shinkansenLines || 0;

const fmt = n => Number(n).toLocaleString('en-US');

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* 图例横向排版 */
let lx = 44;
let legendSvg = '';
for (const [k, label] of [['shinkansen', '新干线'], ['jr', 'JR 在来线'], ['public', '公营铁道'], ['private', '民营铁道'], ['third', '第三部门']]) {
  legendSvg += `<g transform="translate(${lx},474)"><rect x="0" y="-7.5" width="9" height="9" rx="2" fill="${COLORS[k]}"/>` +
    `<text x="14" y="0" class="lg">${esc(label)}</text></g>`;
  lx += 84;
}

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="日本铁路与车站分布互动地图封面：全国 ${nLines} 条铁路线路与 ${fmt(nStations)} 座车站">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0d2138"/>
      <stop offset="0.55" stop-color="#071525"/>
      <stop offset="1" stop-color="#040b15"/>
    </linearGradient>
    <radialGradient id="glow" cx="72%" cy="46%" r="55%">
      <stop offset="0" stop-color="#2b6ca3" stop-opacity="0.34"/>
      <stop offset="0.55" stop-color="#1b3f63" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#040b15" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="titleGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffe7b0"/>
      <stop offset="0.55" stop-color="#f5b544"/>
      <stop offset="1" stop-color="#e08c2a"/>
    </linearGradient>
    <linearGradient id="leftShade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#040b15" stop-opacity="0.92"/>
      <stop offset="0.78" stop-color="#040b15" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#040b15" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M36 0H0V36" fill="none" stroke="#8fb4da" stroke-opacity="0.055" stroke-width="1"/>
    </pattern>
  </defs>
  <style>
    .kicker { font: 600 11.5px 'SF Mono','Menlo','Consolas',monospace; letter-spacing: 2.2px; fill: #f5b544; }
    .title { font: 800 46px 'Noto Sans SC','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif; letter-spacing: 1px; }
    .sub { font: 400 14px 'Noto Sans SC','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif; fill: #b8cbe2; }
    .stat-n { font: 700 25px 'SF Mono','Menlo','Consolas',monospace; fill: #ffe7b0; }
    .stat-l { font: 400 10.5px 'Noto Sans SC','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif; fill: #8ba3bf; letter-spacing: .6px; }
    .lg { font: 400 11px 'Noto Sans SC','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif; fill: #c2d3e8; }
    .attr { font: 400 9.5px 'Noto Sans SC','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif; fill: #6f8aa8; }
  </style>

  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>

  <!-- 淡色都道府县界与全国铁路网 -->
  <path d="${prefPath}" fill="none" stroke="#9db8d6" stroke-opacity="0.13" stroke-width="0.7"/>
  ${lineSvg}
  ${hubSvg}

  <!-- 左侧标题区渐隐遮罩 -->
  <rect x="0" y="0" width="${Math.max(430, mapX + 110)}" height="${H}" fill="url(#leftShade)"/>

  <g transform="translate(44,54)">
    <rect x="0" y="-11" width="9" height="9" rx="2" fill="#f5b544"/>
    <text class="kicker" x="17" y="0">JAPAN RAILWAYS · N02-2025</text>
  </g>

  <text class="title" x="44" y="132" fill="url(#titleGrad)">日本铁路</text>
  <text class="title" x="44" y="188" fill="url(#titleGrad)">与车站分布地图</text>

  <text class="sub" x="44" y="228">新干线 · JR 在来线 · 公营 · 民营 · 第三部门</text>
  <text class="sub" x="44" y="252">地铁 · 单轨 · 新交通 · 路面电车 · 钢索铁道 · 磁浮</text>

  <g transform="translate(44,322)">
    <text class="stat-n" x="0" y="0">${fmt(nLines)}</text>
    <text class="stat-l" x="0" y="19">线路</text>
    <text class="stat-n" x="118" y="0">${fmt(nStations)}</text>
    <text class="stat-l" x="118" y="19">车站</text>
    <text class="stat-n" x="258" y="0">${fmt(nPrefs)}</text>
    <text class="stat-l" x="258" y="19">都道府县</text>
    <text class="stat-n" x="348" y="0">${fmt(nShink)}</text>
    <text class="stat-l" x="348" y="19">新干线</text>
  </g>

  <line x1="44" y1="386" x2="388" y2="386" stroke="#8fb4da" stroke-opacity="0.18" stroke-width="1"/>

  <text class="sub" x="44" y="418" style="font-size:12.5px;fill:#9db8d6">全国 47 都道府县的真实地理线路 · 按站名 / 线路 / 公司 / 都道府县检索</text>
  <text class="sub" x="44" y="440" style="font-size:12.5px;fill:#9db8d6">点击车站与线路查看所属线路、运营公司、坐标与数据版本</text>

  ${legendSvg}
  <text class="attr" x="44" y="512">数据：国土交通省 国土数値情報 鉄道データ N02-25（基準日 2025-12-31，CC BY 4.0）· 行政区域データ N03-2025 · PlanetGIS 制作</text>
</svg>
`;

fs.writeFileSync(OUT, svg, 'utf8');
console.log('WROTE ' + path.relative(ROOT, OUT) + ' (' + (Buffer.byteLength(svg) / 1024).toFixed(1) + ' KB, hubs=' + hubs.length + ')');
