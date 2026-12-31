import { traceCity } from './cities.js';
import { basis, clamp, lonLat } from './model.js';

const $ = (id) => document.getElementById(id);
const wrap = (lon) => ((((lon + 180) % 360) + 360) % 360) - 180;

// The modal borrows the paused renderer. Copy each frame immediately, before
// the WebGL drawing buffer is cleared. Only a camera change invalidates both.
export function setupComparison(model, render, drawLabels, periodName, restore, openCity) {
  const dialog = $('dual');
  const source = $('earth');
  let camera, layers, frame;
  let site, previousCamera, following;
  const coords = ([lon, lat]) => {
    const deg = (v, pos, neg) => `${Math.abs(v).toFixed(2)}°${v < 0 ? neg : pos}`;
    return `${deg(lat, 'N', 'S')}  ${deg(lon, 'E', 'W')}`;
  };
  const panes = ['A', 'B'].map((letter) => {
    const node = $('dualPane').content.firstElementChild.cloneNode(true);
    const canvas = node.querySelector('canvas');
    const slider = node.querySelector('input');
    node.querySelector('b').textContent = letter;
    slider.setAttribute('aria-label', `${letter} 地质年代，从 250 Ma 至现代`);
    canvas.setAttribute('aria-label', `${letter} 地球，方向键同步旋转，加减键同步缩放`);
    $('dual').querySelector('.dualViews').append(node);
    const pane = { node, canvas, slider, ctx: canvas.getContext('2d'), pointers: new Map() };
    slider.oninput = () => {
      if (site) updateNotice();
      setTime(pane, (2500 - Math.round(slider.valueAsNumber * 10)) / 10);
    };
    bindCamera(pane);
    return pane;
  });

  function setTime(pane, age, deferPair = false) {
    // Match the main timeline precision even when playback paused between ticks.
    const t = clamp(Math.round(age * 10) / 10, 0, site?.old ?? 250);
    pane.age = t;
    const text = t ? `${t} Ma` : '现代 · 0 Ma';
    const period = periodName(t);
    pane.slider.value = 250 - t;
    pane.slider.setAttribute('aria-valuetext', `${text}，${period}`);
    pane.node.querySelector('output').textContent = text;
    pane.node.querySelector('span').textContent = period;
    pane.dirty = true;
    if (site) {
      pane.point = model.locate(site.id, ...site.ll, t);
      pane.node.querySelector('.trackPoint span').textContent = pane.point
        ? coords(lonLat(pane.point)) : '无有效记录';
      if (!deferPair) updatePair();
    }
    schedule();
  }
  function updatePair() {
    const [a, b] = panes.map((pane) => pane.point);
    if (!a || !b) {
      $('trackKm').textContent = '—';
      return;
    }
    const km = panes[0].age === panes[1].age ? 0 : 6371 * a.angleTo(b);
    $('trackKm').textContent = `${Math.round(km)} km`;
    if (!following) return;
    // The spherical midpoint keeps both points equally far from the limb.
    // Near antipodes, face A rather than amplify an unstable direction.
    const mid = a.clone().add(b);
    const far = mid.lengthSq() < 0.01;
    const [lon, lat] = lonLat(far ? a : mid.normalize());
    camera = { lon, lat, zoom: 1 };
    invalidate();
  }
  function updateNotice(adjusted = []) {
    const limit = site?.old ?? 250;
    const notes = [];
    if (site?.offset) notes.push(`使用距${site.city.custom ? '原测点' : '市中心'}约 ${site.offset} km 的陆地点`);
    if (!limit) notes.push('仅现代有效');
    if (adjusted.length) notes.push(`${adjusted.join('、')} 已调至${limit ? ` ${limit} Ma` : '现代'}`);
    $('trackNotice').textContent = notes.join(' · ');
    $('trackNotice').hidden = !notes.length;
  }
  function track(item) {
    if (item && !site) previousCamera = { ...camera };
    if (!item && site) camera = previousCamera;
    site = item ? traceCity(model, item) : null;
    following = !!site;
    const limit = site?.old ?? 250;
    const adjusted = panes.filter((p) => p.age > limit).map((p) => p.node.querySelector('b').textContent);
    $('dualTrack').textContent = site ? '更换地点' : '追踪地点';
    $('trackBar').hidden = !site;
    $('trackPath').checked = false;
    $('trackPath').disabled = !limit;
    updateNotice(adjusted);
    $('trackSite').textContent = site ? `${site.city.name} · 现代测点 ${coords(site.ll)} · 重建编号 ${site.id}` : '';
    for (const pane of panes) pane.point = null;
    for (const pane of panes) {
      const readout = pane.node.querySelector('.trackPoint');
      readout.hidden = !site;
      const name = readout.querySelector('strong');
      name.title = name.textContent = site?.city.name || '';
      pane.slider.min = 250 - limit;
      pane.slider.disabled = !limit;
      const start = limit ? `${limit} Ma` : '现代';
      pane.node.querySelector('label span').textContent = start;
      pane.slider.setAttribute('aria-label', `${pane.node.querySelector('b').textContent} 地质年代，从 ${start} 至现代`);
      setTime(pane, pane.age, pane === panes[0]);
    }
  }
  $('dualTrack').onclick = () => openCity(null, track);
  $('trackClear').onclick = () => track(null);
  $('trackPath').onchange = invalidate;
  $('trackInfo').onclick = () => $('trackHelp').showModal();

  function drawPoint(pane, axes, width, height) {
    const { ctx, size, age, point } = pane;
    const hint = pane.node.querySelector('.trackPoint em');
    hint.textContent = '';
    if (!point) return;
    if ($('trackPath').checked) site.draw(ctx, axes, width, height, size, age);
    const p = point.clone().applyMatrix3(axes);
    const x = (width + p.x * size) / 2, y = (height - p.y * size) / 2;
    if (p.z <= 0 || x < 6 || x > width - 6 || y < 6 || y > height - 6) {
      hint.textContent = p.z <= 0 ? (following ? '近对跖 · 在背面，请旋转' : '在背面 · 请复位') : '画外 · 请复位';
      return;
    }
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 2 * Math.PI);
    ctx.fillStyle = '#16b0ae';
    ctx.fill();
    ctx.strokeStyle = '#041829';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.strokeStyle = '#eff8ff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  function schedule() {
    if (dialog.open && !frame) frame = requestAnimationFrame(draw);
  }
  function invalidate() {
    for (const pane of panes) pane.dirty = true;
    schedule();
  }
  function draw() {
    frame = 0;
    if (!dialog.open) return;
    const axes = basis(camera.lon, camera.lat);
    const scale = Math.min(devicePixelRatio, 2);
    for (const pane of panes) {
      const { canvas, ctx, view, age } = pane;
      const width = canvas.clientWidth,
        height = canvas.clientHeight;
      if (!width || !height) continue;
      // ResizeObserver also fires once on entry. Skip already painted sizes.
      const w = Math.round(width * scale),
        h = Math.round(height * scale);
      if (!pane.dirty && canvas.width === w && canvas.height === h) continue;
      const size = Math.max(2, Math.round(Math.min(width, height) * 0.91 * camera.zoom));
      pane.size = size;
      view.setAge(age);
      render({ ...layers, axes, size, selected: -1 }, view);
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
      ctx.setTransform(w / width, 0, 0, h / height, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(source, (width - size) / 2, (height - size) / 2, size, size);
      if (site) drawPoint(pane, axes, width, height);
      else drawLabels(ctx, axes, size, width, height, view);
      pane.dirty = false;
    }
    $('dualPlus').disabled = camera.zoom >= 2.7;
    $('dualMinus').disabled = camera.zoom <= 0.75;
  }
  function move(size, dx, dy, scale = 1) {
    if (!size) return;
    following = false;
    camera.lon = wrap(camera.lon - (dx * 120) / size);
    camera.lat = clamp(camera.lat + (dy * 120) / size, -90, 90);
    camera.zoom = clamp(camera.zoom * scale, 0.75, 2.7);
    invalidate();
  }
  function bindCamera(pane) {
    const { canvas, pointers } = pane;
    const span = () => {
      const [a, b] = pointers.values();
      return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    };
    canvas.onpointerdown = (e) => {
      if (pointers.size >= 2) return;
      if (e.isTrusted) canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, e);
    };
    canvas.onpointermove = (e) => {
      const old = pointers.get(e.pointerId);
      if (!old) return;
      const before = pointers.size === 2 ? span() : 0;
      pointers.set(e.pointerId, e);
      move(
        pane.size,
        (e.clientX - old.clientX) / pointers.size,
        (e.clientY - old.clientY) / pointers.size,
        before ? span() / before : 1,
      );
    };
    canvas.onpointerup =
      canvas.onpointercancel =
      canvas.onlostpointercapture =
        (e) => pointers.delete(e.pointerId);
    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        move(1, 0, 0, Math.exp(-e.deltaY * 0.0015));
      },
      { passive: false },
    );
    canvas.onkeydown = (e) => {
      const delta = {
        ArrowLeft: [20, 0],
        ArrowRight: [-20, 0],
        ArrowUp: [0, 20],
        ArrowDown: [0, -20],
        '+': [0, 0, 1.2],
        '-': [0, 0, 1 / 1.2],
      }[e.key];
      if (delta) {
        e.preventDefault();
        move(pane.size, ...delta);
      }
    };
  }
  $('dualPlus').onclick = () => move(1, 0, 0, 1.2);
  $('dualMinus').onclick = () => move(1, 0, 0, 1 / 1.2);
  $('dualReset').onclick = () => {
    if (site) {
      following = true;
      return updatePair();
    }
    camera = { lon: 10, lat: -8, zoom: 1 };
    invalidate();
  };
  $('dualSwap').onclick = () => {
    const [a, b] = panes;
    if (site && site.old) updateNotice();
    const age = a.age;
    setTime(a, b.age, true);
    setTime(b, age);
  };
  const observer = new ResizeObserver(schedule);
  // Queue the single globe before the browser paints the uncovered stage.
  $('dualExit').onclick = () => {
    if (site) track(null);
    dialog.close();
    restore();
  };
  dialog.oncancel = () => {
    if (site) track(null);
    restore();
  };
  // This full-screen dialog has no dismissible backdrop.
  dialog.onclick = null;
  dialog.onclose = () => {
    if (dialog.open) return;
    observer.disconnect();
    cancelAnimationFrame(frame);
    frame = 0;
    for (const pane of panes) {
      pane.pointers.clear();
      pane.view.texture.dispose();
      pane.view = null;
      pane.canvas.width = pane.canvas.height = 0;
    }
  };
  return (age, initialCamera, initialLayers) => {
    camera = initialCamera;
    layers = initialLayers;
    dialog.showModal();
    for (const pane of panes) {
      pane.view ??= model.createView();
      observer.observe(pane.canvas);
    }
    setTime(panes[0], age);
    setTime(panes[1], panes[0].age === 0 ? 250 : 0);
  };
}
