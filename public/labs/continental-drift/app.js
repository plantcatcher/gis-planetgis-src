import { setupComparison } from './comparison.js';
import { cityPair, setupDistance } from './distance.js';
import { setupCities, traceCity } from './cities.js';
import { drawSection, sectionState } from './section.js';
import { createMotion } from './motion.js';
import { loadModel, basis, clamp, lonLat } from './model.js';
import { createRenderer } from './renderer.js';
import { blocks, names, periods, history, stories } from './atlas.js';

const $ = (id) => document.getElementById(id);
const stage = $('stage'),
  time = $('time'),
  overlay = $('labels'),
  ctx = overlay.getContext('2d');
const rates = [1, 2, 5, 0.5];
let model,
  render,
  age = 250,
  story,
  selected,
  following = false,
  playing = false,
  direction = 1,
  speed = 0;
let lon = 10,
  lat = -8,
  zoom = 1,
  width,
  height,
  size,
  axes,
  frame,
  last = 0;
const anchor = (id) => blocks.find((b) => b[0] === id);
const where = (id) => model.locate(...anchor(id).slice(0, 3));
const name = (id) => names.get(id) || model.names[id] || `陆块 ${id}`;
function date(t) {
  const v = Math.round(t * 10);
  return v === 0 ? ['现代', ''] : v >= 1000 ? [v / 1000, '亿年前'] : [v * 10, '万年前'];
}
function stars() {
  const sky = $('stars'),
    c = sky.getContext('2d');
  sky.width = innerWidth;
  sky.height = innerHeight;
  let seed = 107;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < (innerWidth * innerHeight) / 940; i++) {
    const lum = random() ** 4;
    c.fillStyle = `rgba(188,223,252,${0.13 + lum * 0.58})`;
    c.beginPath();
    c.arc(random() * innerWidth, random() * innerHeight, 0.35 + 0.7 * lum, 0, Math.PI * 2);
    c.fill();
  }
}
function resize() {
  $('hover').hidden = true;
  width = stage.clientWidth;
  height = stage.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  overlay.width = Math.round(width * scale);
  overlay.height = Math.round(height * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  request();
}
function request() {
  if (render && !frame) frame = requestAnimationFrame(draw);
}
function validSelection() {
  return selected && age >= selected.young && age <= selected.old;
}
function follow(base) {
  if (!following) return;
  if (selected?.second) {
    const pair = selected.at(age);
    if (pair) [lon, lat] = lonLat(pair.center);
    zoom = 1;
  } else if (story) {
    const targets = story.slice(3, 5).filter(Boolean).map(where).filter(Boolean);
    if (!targets.length) return;
    const center = targets[0].clone();
    if (targets[1]) center.add(targets[1]).normalize();
    [lon, lat] = lonLat(center);
    // Keep the limb inside the stage and leave room around both anchor labels.
    const view = basis(lon, lat);
    const captionSpace = $('caption').offsetHeight ? 2 * ($('caption').offsetHeight + 17) : 0;
    let diameter = Math.min(
      width * (stage.offsetLeft ? 0.79 : 0.96),
      height * 0.95,
      height - (stage.offsetLeft ? captionSpace : 0),
    );
    for (const point of targets) {
      const p = point.applyMatrix3(view);
      diameter = Math.min(
        diameter,
        (width - 112) / Math.max(0.01, Math.abs(p.x)),
        (height - 72) / Math.max(0.01, Math.abs(p.y)),
      );
    }
    zoom = clamp(diameter / base, 0.75, story[5]);
  } else if (validSelection()) {
    const target = model.locate(selected.id, ...selected.ll);
    if (target) [lon, lat] = lonLat(target);
  }
}
let lastStory, drawMotion, activeChapter;
function updateRange() {
  if (lastStory === story) return;
  lastStory = story;
  activeChapter = undefined;
  drawMotion = story ? createMotion(model, story) : null;
  const chapters = $('chapters');
  $('sectionOpen').hidden = !story;

  chapters.hidden = $('reading').hidden = !story;
  chapters.replaceChildren();
  if (story) {
    for (const [at, title] of story[6]) {
      const button = document.createElement('button');
      button.textContent = title;
      button.title = `${at} Ma`;
      button.setAttribute('aria-label', `${title}，跳至${date(at).join('')}`);
      button.onclick = () => seek(at);
      chapters.append(button);
    }
  }
  const range = $('windowRange');
  range.hidden = !story;
  if (story) {
    range.style.left = `${(250 - story[1]) * 0.4}%`;
    range.style.width = `${(story[1] - story[2]) * 0.4}%`;
  }
}
const distanceView = setupDistance(seek, () => play(false));
const periodIndex = (t) => periods.findIndex((p, i) => t > p[2] || i === periods.length - 1);
function periodName(t, idx = periodIndex(t)) {
  return idx === 3
    ? '新生代 · ' + (t >= 23.03 ? '古近纪' : t >= 2.58 ? '新近纪' : '第四纪')
    : `中生代 · ${periods[idx][0]}`;
}
function siteLabel(item) {
  return `${item.ll[1].toFixed(3)}°, ${item.ll[0].toFixed(3)}°${item.offset ? ` (+${item.offset} km)` : ''}`;
}
function updateText() {
  const t = Math.round(age * 10) / 10;
  const idx = periodIndex(t);
  $('period').textContent = periodName(t, idx);
  $('dualOpen').hidden = Boolean(story || selected);
  Array.from($('periods').children).forEach((b, i) => {
    if (i === idx) b.setAttribute('aria-current', 'time');
    else b.removeAttribute('aria-current');
  });
  const [number, unit] = date(t);
  $('age').textContent = number;
  $('unit').textContent = unit;
  time.value = 250 - t;
  time.setAttribute('aria-valuetext', number + unit);
  time.parentElement.parentElement.style.setProperty('--pos', `${(250 - age) * 0.4}%`);
  const [, title, note] = history.find((row) => t >= row[0]);
  if (!selected?.city) $('title').removeAttribute('title');
  $('title').textContent = story ? story[0] : title;
  if (!story) $('note').textContent = note;
  const city = selected?.city;
  const pair = selected?.second ? selected : null;
  const modernOnly = Boolean(city && !selected.old);
  $('play').disabled = $('reverse').disabled = time.disabled = modernOnly;
  for (const button of $('periods').children) button.disabled = modernOnly;
  $('addCity').hidden = !city;
  $('addCity').textContent = pair ? '更换对比地点' : '添加对比地点';
  $('removeCity').hidden = !pair;
  distanceView(pair, age);
  $('cityOpen').hidden = Boolean(story || pair || (selected && !city));
  $('lookup').hidden = Boolean(story || city);
  $('cityDetails').hidden = !city;
  if (city) {
    if (pair) {
      const places = [pair.first, pair.second];
      const title = places.map((item) => item.city.name).join(' ↔ ');
      $('title').textContent = $('title').title = title;
      $('cityBlock').textContent = places
        .map((item, i) =>
          item.city.custom ? `${i ? 'B' : 'A'} ${siteLabel(item)}` : item.offset ? `${i ? 'B' : 'A'} 距${item.city.name}中心约 ${item.offset} km` : '',
        )
        .filter(Boolean)
        .join('　');
    } else {
      $('title').textContent = city.name.length > 20 ? city.name.slice(0, 19) + '…' : city.name;
      $('title').title = city.name;
      $('note').textContent = selected.describe(age);
      $('cityBlock').textContent =
        city.custom ? `现代 ${siteLabel(selected)} · 编号 ${selected.id} ${selected.old ? `· 0–${selected.old} Ma` : ''}` : `${names.get(selected.id) || '重建陆块'} · ${selected.id}${selected.offset ? ` · 距市中心约 ${selected.offset} km` : ' · 城市中心点'}`;
    }
    for (const b of $('cityTimes').children) {
      if (t === Number(b.dataset.age)) b.setAttribute('aria-current', 'time');
      else b.removeAttribute('aria-current');
    }
  } else if (selected) {
    const v = model.locate(selected.id, ...selected.ll);
    const valid = validSelection() && v;
    $('title').textContent = name(selected.id).slice(0, 23);
    const rate = valid ? model.speed(selected) : null;
    $('note').textContent = valid
      ? `重建编号 ${selected.id} · ${latText(lonLat(v)[1])}\n${rate === null ? '该年代无相邻速度样本' : `相对模型参考系约 ${rate.toFixed(1)} 厘米／年`}`
      : '该陆块在这个年代没有有效记录。';
  }
  $('stories').setAttribute('aria-pressed', Boolean(story));
  $('free').setAttribute('aria-pressed', !story);
  $('back').hidden = !(story || selected);
  $('key').textContent = [
    $('boundary').checked && '橙线为构造示意',
    $('compare').checked && '白线为现代轮廓',
  ]
    .filter(Boolean)
    .join(' · ');
}
const latText = (v) => Math.abs(v).toFixed(1) + '°' + (v < 0 ? 'S' : 'N');
function labels() {
  ctx.clearRect(0, 0, width, height);
  updateRange();
  if (story) {
    const chapter = story[6].reduce((current, [at], i) => (age <= at ? i : current), 0);
    if (chapter !== activeChapter) {
      activeChapter = chapter;
      $('note').textContent = story[6][chapter][2];
      Array.from($('chapters').children).forEach((button, i) => {
        if (i === chapter) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
      });
    }
    const [measure, delta] = drawMotion(ctx, axes, size, width, height, age);
    $('measure').textContent = measure;
    $('delta').textContent = delta;
  }
  if (selected?.city) selected.draw(ctx, axes, width, height, size, age);
  drawLabels(ctx, axes, size, width, height, model, selected, story, stage.offsetLeft ? width * 0.11 : 4);
}
function drawLabels(ctx, axes, size, width, height, view, selected, story, left = 4) {
  const taken = [];
  function label(v, text, focus = false, marker, radius = 5) {
    if (!v) return;
    const p = v.applyMatrix3(axes);
    if (marker ? p.z < -1e-10 : p.z < (focus ? 0.03 : 0.49)) return;
    const x = width / 2 + (p.x * size) / 2,
      y = height / 2 - (p.y * size) / 2;
    const font = clamp(size * 0.025, 11, 17);
    ctx.font = `600 ${font}px sans-serif`;
    const w = ctx.measureText(text).width / 2 + 4;
    if (x < left || x > width - 4 || y < 8 || y > height - 8) return;
    const tx = focus ? clamp(x, left + w, width - w - 4) : x;
    if (tx - w < left || tx + w > width - 4) return;
    // Leave the measuring arc clear when two anchors converge.
    const outward = (marker || story?.[4]) && y > height / 2 ? 1 : -1;
    const ty = (focus ? [18 * outward, -18 * outward, 38 * outward, -38 * outward] : [0])
      .map((d) => y + d)
      .find(
        (cy) =>
          cy > height * 0.05 + font / 2 &&
          cy < height * 0.95 - font / 2 &&
          !taken.some((a) => Math.abs(tx - a.x) < w + a.w && Math.abs(cy - a.y) < font + 6),
      );
    if (ty === undefined) return;
    taken.push({ x: tx, y: ty, w });
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (focus) {
      taken.push({ x, y, w: 7 });
      ctx.fillStyle = marker || '#ffce75';
      ctx.strokeStyle = '#142c40';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(0,20,31,.65)';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.strokeText(text, tx, ty);
    ctx.fillStyle = focus ? '#ffedbd' : '#f4fbff';
    ctx.fillText(text, tx, ty);
  }
  if (selected?.second) {
    const pair = selected.at(view.age);
    if (!pair) return;
    // Concentric marks keep both cities visible without shifting their coordinates.
    const close = pair.a.distanceTo(pair.b) * size < 12;
    label(pair.a.clone(), selected.city.custom ? selected.city.name : `A · ${selected.city.name.slice(0, 14)}`, true, '#16b0ae', close ? 8 : 5);
    label(
      pair.b.clone(),
      selected.second.city.custom ? selected.second.city.name : `B · ${selected.second.city.name.slice(0, 14)}`,
      true,
      '#da8435',
      close ? 3.5 : 5,
    );
    return;
  }
  if (selected && view.age >= selected.young && view.age <= selected.old)
    label(
      view.locate(selected.id, ...selected.ll),
      (selected.city?.name || name(selected.id)).slice(0, 16),
      true,
    );
  const priority = story ? [story[3], story[4]].filter(Boolean) : [];
  for (const id of new Set([
    ...priority,
    101,
    201,
    714,
    501,
    801,
    802,
    302,
    401,
    602,
    102,
    503,
    702,
    701,
  ])) {
    if (id === selected?.id) continue;
    if (story && !priority.includes(id) && size < 300) continue;
    const title =
      {
        101: '北美',
        201: '南美',
        714: '非洲',
        501: '印度',
        801: '澳大利亚',
        802: '南极洲',
        302: '欧洲',
        401: '西伯利亚',
        602: '华南',
        701: '非洲南部',
      }[id] || name(id);
    if (id === 701 && !priority.includes(id)) continue;
    label(view.locate(...anchor(id).slice(0, 3)), story && id === 301 ? '欧亚' : title, priority.includes(id));
  }
}
function draw(now) {
  frame = 0;
  if (!render || !width || !height || $('dual').open) return;
  if (playing) {
    const dt = clamp((now - last) / 1000, 0, 0.2);
    last = now;
    const start = story ? story[1] : selected?.city ? selected.old : 250,
      end = story ? story[2] : 0;
    age = clamp(age - dt * direction * rates[speed] * (story ? (start - end) / 19 : 6), end, start);
    if (age === (direction === 1 ? end : start)) play(false);
  }
  model.setAge(age);
  const base = Math.min(
    width * (stage.offsetLeft ? 0.79 : 0.94),
    height * (height < 330 ? 0.91 : 0.88),
  );
  follow(base);
  axes = basis(lon, lat);
  size = Math.max(2, Math.round(base * zoom));
  stage.style.setProperty('--size', `${size}px`);
  $('plus').disabled = zoom >= 2.7;
  $('minus').disabled = zoom <= 0.75;
  render({
    axes,
    size,
    grid: $('grid').checked,
    compare: $('compare').checked,
    boundary: $('boundary').checked,
    selected: validSelection() && !selected.second ? model.lookup.get(selected.id) : -1,
  });
  labels();
  updateText();
  if ($('sectionView').open && story) updateSection();
  if (playing) request();
}
// A single clock drives both views, including seeks and reverse playback.
function updateSection() {
  const state = sectionState(story, age, activeChapter);
  drawSection($('cutaway'), state);
  if ($('sectionTitle').textContent !== state[2]) {
    $('sectionTitle').textContent = state[2];
    $('cutaway').setAttribute('aria-label', state[2] + '剖面示意');
    $('sectionNote').textContent = state[3];
  }
  Array.from($('sectionSteps').children).forEach((b, i) => {
    if (i === activeChapter) b.setAttribute('aria-current', 'step');
    else b.removeAttribute('aria-current');
  });
  $('sectionTime').value = story[1] - age;
  $('sectionTime').setAttribute('aria-valuetext', date(age).join(''));
  $('sectionAge').textContent = `${+age.toFixed(1)} Ma`;
  $('sectionPlay').textContent = playing ? '暂停' : '播放';
  $('sectionReverse').textContent = direction === 1 ? '正放' : '倒放';
}
$('sectionOpen').onclick = () => {
  if (!story) return;
  play(false);
  $('sectionStory').textContent = story[0] + ' · 构造剖面';
  $('sectionTime').max = story[1] - story[2];
  $('sectionSteps').replaceChildren(
    ...story[6].map(([at, label]) => {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => seek(at);
      return b;
    }),
  );
  $('sectionView').showModal();
  $('sectionView').scrollTop = 0;
  updateSection();
};
$('sectionView').onclose = () => play(false);
$('sectionTime').oninput = () => seek(story[1] - $('sectionTime').valueAsNumber);
$('sectionTime').onpointerdown = () => play(false);
$('sectionPlay').onclick = () => play(!playing);
$('sectionReverse').onclick = () => {
  changeDirection(-direction);
  request();
};
function play(on) {
  if (on && selected?.city && !selected.old) return;
  playing = on;
  if (on) {
    const start = story ? story[1] : selected?.city ? selected.old : 250,
      end = story ? story[2] : 0;
    if (age > start) age = start;
    if (direction === 1 && age <= end) age = start;
    if (direction === -1 && age >= start) age = end;
    last = performance.now();
    $('hover').hidden = true;
  }
  $('play')
    .querySelector('use')
    .setAttribute('href', on ? '#pause' : '#start');
  $('play').ariaLabel = $('play').title = on ? '暂停' : '播放';
  request();
}
function changeDirection(d) {
  $('hover').hidden = true;
  direction = d;
  $('reverse').setAttribute('aria-pressed', d === -1);
  $('reverse').querySelector('span').textContent = d === 1 ? '正放' : '倒放';
}
function showLimit(oldest, adjusted) {
  $('cityLimit').hidden = oldest === 250;
  const limit = oldest ? `最早可追溯至${date(oldest).join('')}` : '仅有现代记录';
  $('cityLimit').textContent = limit + (adjusted ? '，已调整年代' : '');
}
function seek(t) {
  $('hover').hidden = true;
  play(false);
  age = selected?.city ? clamp(t, 0, selected.old) : t;
  if (selected?.city) showLimit(selected.old, age !== t);
  if (story && (t < story[2] || t > story[1])) {
    story = null;
    following = false;
    zoom = 1;
  }
  request();
}
function reset() {
  $('hover').hidden = true;
  following = Boolean(story || selected);
  zoom = story ? story[5] : selected && !selected.city ? 1.42 : 1;
  if (!following) {
    lon = 10;
    lat = -8;
  }
  request();
}
function free() {
  story = null;
  selected = null;
  play(false);
  reset();
}
function select(item) {
  story = null;
  selected = item;
  play(false);
  reset();
  $('hover').hidden = true;
}
function openCatalog(isStory) {
  if (!render) return;
  play(false);
  $('hover').hidden = true;
  $('catalogTitle').textContent = isStory ? '地质故事' : '查询陆块';
  $('intro').textContent = isStory
    ? '选择故事自动播放。青色实线记录陆块轨迹，金色虚线连接两个测点。点阶段名称可暂停细看。'
    : '选择代表点或直接点选地球上的陆地。纬度和速度随时间变化。';
  $('choices').replaceChildren();
  for (const row of isStory ? stories : blocks) {
    const btn = document.createElement('button'),
      small = document.createElement('small');
    const v = isStory ? null : where(row[0]);
    btn.textContent = isStory ? row[0] : row[3];
    small.textContent = isStory
      ? `${row[1]} → ${row[2]} Ma`
      : v
        ? `${row[0]} · ${latText(lonLat(v)[1])}`
        : '该年代无记录';
    btn.disabled = !isStory && !v;
    btn.append(small);
    $('choices').append(btn);
    btn.onclick = () => {
      $('catalog').close();
      if (isStory) {
        story = row;
        selected = null;
        age = row[1];
        changeDirection(1);
        reset();
        play(true);
      } else select({ id: row[0], ll: row.slice(1, 3), young: 0, old: 250 });
    };
  }
  $('catalog').showModal();
  $('catalog').scrollTop = 0;
}
for (const [name, from, to] of periods) {
  const b = document.createElement('button');
  b.textContent = name;
  b.style.flex = `${from - to} 0 0`;
  b.title = `${from} – ${to} Ma`;
  b.onclick = () => seek(from);
  $('periods').append(b);
}
$('stories').onclick = () => openCatalog(true);
$('lookup').onclick = () => openCatalog(false);
$('free').onclick = $('back').onclick = free;
$('reset').onclick = reset;
$('today').onclick = () => {
  if (selected?.city) {
    reset();
    changeDirection(-1);
  } else free();
  seek(0);
};
$('play').onclick = () => play(!playing);
$('reverse').onclick = () => changeDirection(-direction);
$('speed').onclick = () => {
  speed = (speed + 1) % rates.length;
  $('speed').textContent = rates[speed] + '×';
};
for (const id of ['grid', 'boundary', 'compare']) $(id).onchange = request;
time.oninput = () => seek(250 - Number(time.value));
time.onpointerdown = () => play(false);
$('about').onclick = () => {
  play(false);
  $('info').showModal();
};
for (const d of document.querySelectorAll('dialog'))
  d.onclick = (e) => {
    if (e.target === d && !d.matches(':hover')) d.close();
  };
$('full').hidden = !document.fullscreenEnabled;
$('full').onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
document.onfullscreenchange = () => {
  $('full').ariaLabel = $('full').title = document.fullscreenElement ? '退出全屏' : '全屏';
};
document.onvisibilitychange = () => {
  if (document.hidden) play(false);
};
document.onkeydown = (e) => {
  if (
    e.code === 'Space' &&
    render &&
    !document.querySelector('dialog[open]') &&
    !e.target.closest('button,input,a')
  ) {
    e.preventDefault();
    if (!e.repeat) play(!playing);
  }
};
function camera(dx, dy, scale = 1) {
  if (!size) return;
  if (dx || dy || scale !== 1) following = false;
  lon = ((lon - (dx * 120) / size + 540) % 360) - 180;
  lat = clamp(lat + (dy * 120) / size, -90, 90);
  zoom = clamp(zoom * scale, 0.75, 2.7);
  $('hover').hidden = true;
  request();
}
$('plus').onclick = () => camera(0, 0, 1.2);
$('minus').onclick = () => camera(0, 0, 1 / 1.2);
stage.onkeydown = (e) => {
  const d = {
    ArrowLeft: [20, 0],
    ArrowRight: [-20, 0],
    ArrowUp: [0, 20],
    ArrowDown: [0, -20],
    '+': [0, 0, 1.2],
    '-': [0, 0, 1 / 1.2],
  }[e.key];
  if (d) {
    e.preventDefault();
    camera(...d);
  }
};
stage.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    camera(0, 0, Math.exp(-e.deltaY * 0.0015));
  },
  { passive: false },
);
function hit(e) {
  if (!axes) return;
  const box = stage.getBoundingClientRect(),
    x = ((e.clientX - box.left - width / 2) * 2) / size,
    y = ((height / 2 - e.clientY + box.top) * 2) / size;
  if (x * x + y * y >= 1) return;
  return model.inspect(
    new window.THREE.Vector3(x, y, Math.sqrt(1 - x * x - y * y)).applyMatrix3(
      axes.clone().transpose(),
    ),
  );
}
const pointers = new Map();
let tap;
function span() {
  const [a, b] = pointers.values();
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}
stage.onpointerdown = (e) => {
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, e);
  tap = pointers.size === 1 ? e : null;
  $('hover').hidden = true;
};
stage.onpointermove = (e) => {
  const old = pointers.get(e.pointerId);
  if (!old) {
    if (playing || e.pointerType !== 'mouse') return;
    const p = hit(e),
      h = $('hover');
    h.hidden = !p;
    if (p) {
      h.textContent = `${name(p.id)} · ${p.id}`;
      h.style.left =
        clamp(e.clientX - stage.getBoundingClientRect().left + 12, 0, width - h.offsetWidth) + 'px';
      h.style.top =
        clamp(e.clientY - stage.getBoundingClientRect().top + 16, 0, height - h.offsetHeight) +
        'px';
    }
    return;
  }
  if (tap && Math.hypot(e.clientX - tap.clientX, e.clientY - tap.clientY) < 5) return;
  tap = null;
  const before = pointers.size === 2 ? span() : 0;
  pointers.set(e.pointerId, e);
  camera(
    (e.clientX - old.clientX) / pointers.size,
    (e.clientY - old.clientY) / pointers.size,
    before ? span() / before : 1,
  );
};
stage.onpointerup = (e) => {
  if (tap) {
    const item = hit(e);
    if (item) select(item);
    else if (selected) {
      selected = null;
      following = false;
      request();
    }
  }
  tap = null;
  pointers.delete(e.pointerId);
};
stage.onpointerleave = () => {
  $('hover').hidden = true;
};
stage.onlostpointercapture = stage.onpointercancel = (e) => {
  pointers.delete(e.pointerId);
  tap = null;
};
const article = document.querySelector('article');
new ResizeObserver(() => {
  stage.style.setProperty(
    '--text-height',
    `${Math.ceil(article.offsetTop + article.offsetHeight + 6)}px`,
  );
}).observe(article);
window.addEventListener('resize', stars);
stars();
new ResizeObserver(resize).observe(stage);
resize();
try {
  model = await loadModel();
  render = await createRenderer($('earth'), model);
  if ($('earth').dataset.mode === 'vector') $('projection').textContent = '简化模式 · 无地形纹理';
  const openCity = setupCities(model, render, (item, first) => {
    const target = traceCity(model, item);
    chooseCity(first ? cityPair(model, first, target) : target);
  }, () => {
    const resume = playing;
    play(false);
    $('hover').hidden = true;
    return (accepted) => {
      if (!accepted && resume && !document.hidden) play(true);
      request();
    };
  });
  function chooseCity(target) {
    const oldest = target.old;
    showLimit(oldest, age > oldest);
    age = Math.min(age, oldest);
    $('cityTimes').replaceChildren();
    const dates =
      oldest < 100
        ? [oldest, Math.round(oldest * 0.75), Math.round(oldest / 2), Math.round(oldest / 4), 0]
        : [oldest, 150, 100, 50, 0];
    for (const at of new Set(dates)) {
      if (at > oldest) continue;
      const b = document.createElement('button');
      b.textContent = date(at).join('');
      b.dataset.age = at;
      b.onclick = () => {
        seek(at);
        if (at === oldest || at === 0) changeDirection(at === 0 ? -1 : 1);
        reset();
      };
      $('cityTimes').append(b);
    }
    changeDirection(age === 0 ? -1 : 1);
    select(target);
  }
  $('addCity').onclick = () => {
    openCity(selected.first || selected);
  };
  $('removeCity').onclick = () => chooseCity(selected.first);
  $('cityOpen').disabled = false;
  $('cityOpen').onclick = () => {
    openCity();
  };
  const openComparison = setupComparison(model, render, drawLabels, periodName, request, openCity);
  $('dualOpen').disabled = false;
  $('dualOpen').onclick = () => {
    if (selected || story) return;
    play(false);
    $('hover').hidden = true;
    openComparison(age, { lon, lat, zoom }, {
      grid: $('grid').checked, boundary: $('boundary').checked, compare: $('compare').checked,
    });
  };
  $('play').disabled = false;
  $('loading').hidden = true;
  request();
} catch (e) {
  $('loading').textContent = '地球数据未载入，请刷新页面重试。';
  console.error(e);
}
