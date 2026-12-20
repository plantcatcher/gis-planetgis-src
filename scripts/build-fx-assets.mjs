// 生成汇率地图的静态资源：src/data/fxMap.json
//
// 输入：
//   public/maps/world-population/data/countries.geojson  （Natural Earth 低模国界，含台湾省）
//   src/data/fx-places.json                              （国家 → 货币映射、补充小国/地区、币种符号覆盖）
// 输出：
//   - features[]：每个国家/地区的 id、中英文名、经纬度中心、Natural Earth 投影后的 SVG path
//   - currencies{}：页面用到的每个币种的中文名、英文名、符号
//   - 投影参数：供前端把任意经纬度（地图标签定位）投到同一套 SVG 坐标
//
// 用法：node scripts/build-fx-assets.mjs

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const GEO = JSON.parse(
  readFileSync(join(ROOT, 'public/maps/world-population/data/countries.geojson'), 'utf8'),
);
const PLACES = JSON.parse(readFileSync(join(ROOT, 'src/data/fx-places.json'), 'utf8'));

const WIDTH = 1000;
const PAD = 12;
const SKIP = new Set(['AQ']); // 南极洲无货币，且会占掉地图下半部分
const DEG = Math.PI / 180;

/** Natural Earth I 投影（与 d3-geo 的 geoNaturalEarth1 同一公式） */
function naturalEarthRaw(lonDeg, latDeg) {
  const lambda = lonDeg * DEG;
  const phi = latDeg * DEG;
  const p2 = phi * phi;
  const p4 = p2 * p2;
  return [
    lambda * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
    phi * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4))),
  ];
}

const ringsOf = (feature) => {
  const g = feature.geometry;
  const polys = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
  return polys.flatMap((poly) => poly);
};

let minX = Infinity;
let maxX = -Infinity;
let minY = Infinity;
let maxY = -Infinity;
for (const f of GEO.features) {
  if (SKIP.has(f.properties.a2)) continue;
  for (const ring of ringsOf(f)) {
    for (const [lon, lat] of ring) {
      const [x, y] = naturalEarthRaw(lon, lat);
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}
const scale = (WIDTH - PAD * 2) / (maxX - minX);
const HEIGHT = Math.round((maxY - minY) * scale + PAD * 2);
const tx = PAD - minX * scale;
const ty = PAD + maxY * scale;
const project = (lon, lat) => {
  const [x, y] = naturalEarthRaw(lon, lat);
  return [tx + x * scale, ty - y * scale];
};

/** 像素空间 Douglas–Peucker 抽稀：保住轮廓，砍掉共线冗余点（1 位小数足够） */
function simplify(points, tol) {
  if (points.length <= 4) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  const t2 = tol * tol;
  while (stack.length) {
    const [a, b] = stack.pop();
    let maxD = -1;
    let idx = -1;
    const [ax, ay] = points[a];
    const [bx, by] = points[b];
    const dx = bx - ax;
    const dy = by - ay;
    const len2 = dx * dx + dy * dy || 1e-12;
    for (let i = a + 1; i < b; i++) {
      const [px, py] = points[i];
      let t = ((px - ax) * dx + (py - ay) * dy) / len2;
      t = Math.max(0, Math.min(1, t));
      const qx = ax + t * dx;
      const qy = ay + t * dy;
      const d = (px - qx) * (px - qx) + (py - qy) * (py - qy);
      if (d > maxD) {
        maxD = d;
        idx = i;
      }
    }
    if (maxD > t2 && idx > 0) {
      keep[idx] = 1;
      stack.push([a, idx], [idx, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

function ringToPath(ring) {
  // GeoJSON 是闭合环（首尾相同）；先去掉重复的尾点，投影后再简化
  const pts = [];
  const end = ring.length > 1 && ring[0][0] === ring[ring.length - 1][0] && ring[0][1] === ring[ring.length - 1][1]
    ? ring.length - 1
    : ring.length;
  for (let i = 0; i < end; i++) pts.push(project(ring[i][0], ring[i][1]));
  const simp = simplify(pts, 0.22);
  if (simp.length < 3) return '';
  // 抽稀后可能出现相同的相邻整点（1 位小数），顺手去重
  const out = [];
  let prev = '';
  for (const [x, y] of simp) {
    const token = `${x.toFixed(1)},${y.toFixed(1)}`;
    if (token === prev) continue;
    out.push(token);
    prev = token;
  }
  if (out.length < 3) return '';
  return `M${out.join('L')}Z`;
}

function featurePath(f) {
  const parts = [];
  for (const ring of ringsOf(f)) {
    const d = ringToPath(ring);
    if (d) parts.push(d);
  }
  return parts.join('');
}

const features = [];
const overrides = PLACES.nameOverrides || {};
for (const f of GEO.features) {
  const p = f.properties;
  const a2 = p.a2;
  if (SKIP.has(a2)) continue;
  const [zh, en] = overrides[a2] || [p.name_zh, p.name];
  features.push({
    id: a2,
    zh,
    en,
    lon: Math.round(p.center[0] * 100) / 100,
    lat: Math.round(p.center[1] * 100) / 100,
    d: featurePath(f),
  });
}
features.sort((a, b) => a.id.localeCompare(b.id));

// ===== 币种名称与符号 =====
const usedCodes = new Set([
  ...Object.values(PLACES.currencyByA2 || {}),
  ...(PLACES.extraPlaces || []).map((p) => p.currency),
]);
const dnZh = new Intl.DisplayNames(['zh-CN'], { type: 'currency' });
const dnEn = new Intl.DisplayNames(['en'], { type: 'currency' });
const symOf = (code) => {
  if (PLACES.symbolOverrides?.[code]) return PLACES.symbolOverrides[code];
  const parts = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: code,
    currencyDisplay: 'narrowSymbol',
  }).formatToParts(0);
  return parts.find((x) => x.type === 'currency')?.value || code;
};
const currencies = {};
for (const code of [...usedCodes].sort()) {
  const ov = PLACES.currencyNameOverrides?.[code];
  currencies[code] = {
    zh: ov?.[0] || dnZh.of(code) || code,
    en: ov?.[1] || dnEn.of(code) || code,
    symbol: symOf(code).replace(/[  ]/g, ' ').trim(),
    digits: new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).resolvedOptions().maximumFractionDigits,
  };
}

const out = {
  width: WIDTH,
  height: HEIGHT,
  projection: { scale, tx, ty },
  features,
  currencies,
};
const file = join(ROOT, 'src/data/fxMap.json');
writeFileSync(file, JSON.stringify(out), 'utf8');
// 轻量代码清单：供 i18n/config.ts（hreflang 白名单）与 site-routes.mjs（预渲染/站点地图）
// 判断 /currency-map/:code 是否为合法货币，避免把 124KB 的 fxMap.json 拉进主包。
writeFileSync(
  join(ROOT, 'src/data/fx-currency-codes.json'),
  JSON.stringify(Object.keys(currencies).sort()),
  'utf8',
);

const kb = (Buffer.byteLength(JSON.stringify(out)) / 1024).toFixed(0);
console.log(`[fx-assets] ${features.length} 个地图要素, ${Object.keys(currencies).length} 种货币, ${kb} KB -> src/data/fxMap.json`);
console.log(`[fx-assets] viewBox ${WIDTH}x${HEIGHT}, projection`, out.projection);
for (const pin of PLACES.pins) {
  const [x, y] = project(pin.lon, pin.lat);
  console.log(`  pin ${pin.id}: ${x.toFixed(0)}, ${y.toFixed(0)}`);
}
