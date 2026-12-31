import { coordinates, parseSite, setupPicker } from './picker.js';
import { coord, lonLat } from './model.js';

const $ = (id) => document.getElementById(id);
const normalize = (s) =>
  s
    .normalize('NFD')
    .toLowerCase()
    .replace(/[\p{M}\s'’.-]/gu, '')
    .replace(/市$/, '')
    .replace('雷克雅未克', '雷克亚维克');
const regions = new Intl.DisplayNames(['zh-CN'], { type: 'region' });
const examples = [1816670, 1796236, 1261481, 2147714, 1815286, 5128581];
let cities, loading;
async function loadCities() {
  const response = await fetch('/maps/solar-eclipse-2027/data/cities.json');
  if (!response.ok) throw Error('City index unavailable');
  const { ccs, cities: rows } = await response.json();
  return rows.map(([id, en, lat, lon, cc, , , zh]) => ({
    id,
    en,
    lat,
    lon,
    cc: ccs[cc],
    name: zh || en,
    keys: [normalize(en), normalize(zh || '')],
  }));
}

// Search concentric rings on the sphere. Never transfer a nearby plate ID to
// the original coordinates: the replacement point has its own position.
export function cityPoint(model, city) {
  // Canonical meridian for equivalent inputs on polygon seams.
  const lon = Math.abs(city.lat) === 90 ? 0 : city.lon === -180 ? 180 : city.lon;
  const center = coord(lon, city.lat);
  const direct = model.inspect(center, true);
  if (direct)
    return model.locate(direct.id, city.lon, city.lat, 0)
      ? { ...direct, ll: [city.lon, city.lat], city, offset: 0 }
      : null;
  const east = coord(lon + 90, 0),
    north = center.clone().cross(east);
  for (const km of [2, 5, 10, 15, 20]) {
    const angle = km / 6371;
    for (let j = 0; j < 16; j++) {
      const a = (j * Math.PI) / 8;
      const v = center
        .clone()
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(east, Math.sin(angle) * Math.cos(a))
        .addScaledVector(north, Math.sin(angle) * Math.sin(a));
      const point = model.inspect(v, true);
      if (point && model.locate(point.id, ...point.ll, 0)) return { ...point, city, offset: km };
    }
  }
  return null;
}
export function setupCities(model, render, choose, pause) {
  const dialog = $('cityDialog'),
    input = $('cityQuery'),
    results = $('cityResults'),
    status = $('cityStatus');
  let origin, onSelect, finish;
  const field = $('coordinates');
  function mode(typed) {
    $('searchBox').hidden = typed;
    $('coordBox').hidden = !typed;
    $('byCity').setAttribute('aria-pressed', !typed);
    $('byCoord').setAttribute('aria-pressed', typed);
    $('coordError').textContent = '';
    (typed ? field : input).focus();
  }
  function duplicate(point) {
    // Compare adopted sites on the sphere, including poles and ±180° aliases.
    return origin && coord(...origin.ll).distanceTo(coord(...point.ll)) * 6371000 < 1;
  }
  function match(lon, lat) {
    const point = cityPoint(model, {
      lon,
      lat,
      custom: true,
      name: onSelect !== choose ? '自定义地点' : origin ? '地点 B' : '地点 A',
    });
    if (!point)
      return { message: '未匹配现代陆块，20 km 内也未采样到可用点。可能是海洋、湖泊或模型缺口。' };
    if (duplicate(point)) return { message: '与起点重合或相距不足 1 米，请重新选择。' };
    const message = point.offset
      ? `原点未匹配陆块。候选 ${coordinates(point.ll)}（约 ${point.offset} km 外）`
      : `待确认 · 重建编号 ${point.id}`;
    return { point, message };
  }
  function accept(point) {
    dialog.close();
    finish(true);
    finish = null;
    onSelect(point, origin);
  }
  const pick = setupPicker(model, render, match, accept, () => dialog.close());
  $('byCity').onclick = () => mode(false);
  $('byCoord').onclick = () => mode(true);
  $('byGlobe').onclick = () => pick();
  $('previewSite').onclick = () => {
    let ll;
    try {
      ll = parseSite(field.value).reverse();
    } catch (error) {
      $('coordError').textContent = error.message;
      field.focus();
      return;
    }
    $('coordError').textContent = '';
    pick(ll);
  };
  field.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) $('previewSite').click();
  };
  const intro = dialog.querySelector('p');
  const defaultIntro = intro.textContent;
  dialog.onclose = () => {
    if (dialog.open) return;
    finish?.(false);
    finish = origin = onSelect = null;
    $('cityNearby').onclick = null;
    results.replaceChildren();
  };
  function show() {
    if (!cities) return;
    const q = normalize(input.value);
    const matches = q
      ? cities.filter((c) => c.keys.some((k) => k.includes(q)))
      : examples.map((id) => cities.find((c) => c.id === id)).filter(Boolean);
    const score = (c) => (c.keys.includes(q) ? 0 : c.keys.some((k) => k.startsWith(q)) ? 1 : 2);
    if (q) matches.sort((a, b) => score(a) - score(b));
    results.replaceChildren();
    $('cityNearby').hidden = true;
    status.textContent = !q
      ? '试试这些城市'
      : !matches.length
        ? '未找到城市，试试拼音或当地名称。'
        : matches.length > 30
          ? `找到 ${matches.length} 个结果，显示前 30 个。`
          : `找到 ${matches.length} 个结果`;
    for (const city of matches.slice(0, 30)) {
      const button = document.createElement('button'),
        info = document.createElement('small');
      button.textContent = city.name;
      info.textContent = [
        city.name !== city.en ? city.en : '',
        regions.of(city.cc),
        `${city.lat.toFixed(2)}°, ${city.lon.toFixed(2)}°`,
      ]
        .filter(Boolean)
        .join(' · ');
      if (city.id === origin?.city.id) {
        button.disabled = true;
        info.append(' · 已选为起点');
      }
      button.append(info);
      button.onclick = () => {
        const point = cityPoint(model, city);
        if (point && duplicate(point)) {
          $('cityNearby').hidden = true;
          status.textContent = '与起点重合或相距不足 1 米，请更换地点。';
          dialog.scrollTop = 0;
          return;
        }
        if (point && !point.offset) return accept(point);
        dialog.scrollTop = 0;
        const nearby = $('cityNearby');
        nearby.hidden = !point;
        status.textContent =
          `${city.name}中心点（${coordinates([city.lon, city.lat])}）未匹配到现代陆块。` +
          (point ? '简化海岸线可能遗漏沿海陆地。' : '20 公里内也未采样到陆地，请换个城市。');
        if (point) {
          nearby.textContent = `改用约 ${point.offset} km 外的陆地点（${coordinates(point.ll)}）`;
          nearby.onclick = () => accept(point);
          nearby.focus();
        }
      };
      results.append(button);
    }
    results.scrollTop = 0;
  }
  input.oninput = show;
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing && $('cityNearby').hidden)
      results.firstElementChild?.click();
  };
  return async (first, track) => {
    finish?.(false);
    finish = pause();
    onSelect = track || choose;
    intro.textContent = track
      ? '追踪现代城市所在地的陆块。远古时期尚无这些城市，古经度随模型参考系而变。'
      : defaultIntro;
    origin = first;
    $('cityHeading').textContent = track
      ? '追踪地点'
      : first
        ? `与${first.city.name}对比`
        : '我的家乡在哪里？';
    $('cityNearby').hidden = true;
    results.replaceChildren();
    field.value = input.value = '';
    mode(false);
    dialog.showModal();
    dialog.scrollTop = 0;
    input.focus();
    status.textContent = '正在载入城市…';
    try {
      cities ??= await (loading ??= loadCities());
      if (dialog.open) show();
    } catch {
      loading = null;
      status.textContent = '城市数据未载入，请关闭后重新打开。';
    }
  };
}

export function traceCity(model, item) {
  const samples = [];
  // Only follow a continuous chain of million-year samples back from today.
  for (let t = 0; t <= item.old; t++) {
    const v = model.locate(item.id, ...item.ll, t);
    if (!v) break;
    samples.push(v);
  }
  item.old = samples.length - 1;
  const point = (t) => (t <= item.old ? model.locate(item.id, ...item.ll, t) : null);

  item.draw = (ctx, axes, width, height, size, age) => {
    const now = point(age);
    if (!now) return;
    ctx.save();
    ctx.beginPath();
    let pen = false,
      start;
    for (let i = 0; i <= Math.ceil(age); i++) {
      const p = (i >= age ? now : samples[i])?.clone().applyMatrix3(axes);
      if (!p || p.z <= 0) {
        pen = false;
        continue;
      }
      const x = (width + p.x * size) / 2,
        y = (height - p.y * size) / 2;
      if (!i) start = [x, y];
      if (pen) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      pen = true;
    }
    ctx.lineJoin = 'round';
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#041829bb';
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#71e6e1';
    ctx.stroke();
    if (start && age > 0) {
      ctx.beginPath();
      ctx.arc(...start, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#092943';
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  };
  item.describe = (t) => {
    const v = point(t);
    if (!v) return '该年代没有有效记录，请选择下方的可用年代。';
    const [x, y] = lonLat(v);
    const deg = (n, pos, neg) =>
      Math.abs(n) < 0.05 ? '0°' : `${n < 0 ? neg : pos}${Math.abs(n).toFixed(1)}°`;
    const d = y - item.ll[1];
    const relative =
      Math.abs(d) < 0.05
        ? '与现代纬度接近'
        : `比现代偏${d > 0 ? '北' : '南'} ${Math.abs(d).toFixed(1)}°`;
    const speed = model.speed(item);
    return `${deg(y, '北纬', '南纬')} · ${deg(x, '东经', '西经')}\n${relative}${speed === null ? '' : ` · 约 ${speed.toFixed(1)} 厘米／年`}`;
  };
  return item;
}
