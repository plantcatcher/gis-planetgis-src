import { basis, clamp, coord, lonLat } from './model.js';

const $ = (id) => document.getElementById(id);
export function parseSite(text) {
  const parts = text.trim().split(/[,，]/);
  if (parts.length !== 2 || parts.some((p) => !p.trim()))
    throw Error('请按纬度、经度顺序输入两个数，用逗号分隔。');
  return parts.map((s, i) => {
    const label = i ? '经度' : '纬度';
    const limit = i ? 180 : 90;
    const match = s
      .trim()
      .match(/^(北纬|南纬|东经|西经)?\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*°?\s*([NSEW])?$/i);
    const dir = match && (match[1] || match[3]?.toUpperCase());
    if (
      !match ||
      (dir &&
        ((match[1] && match[3]) ||
          /^[+-]/.test(match[2]) ||
          !(i ? ['东经', '西经', 'E', 'W'] : ['北纬', '南纬', 'N', 'S']).includes(dir)))
    )
      throw Error(`${label}格式有误，请使用十进制度数，正负号和方位只选一种。`);
    const value = Number(match[2]) * (['南纬', '西经', 'S', 'W'].includes(dir) ? -1 : 1);
    if (!Number.isFinite(value) || Math.abs(value) > limit)
      throw Error(`${label}必须在 −${limit}° 至 ${limit}° 之间。`);
    return value;
  });
}

export const coordinates = ([x, y]) => `${y.toFixed(6)}°, ${x.toFixed(6)}°`;
export function unproject(x, y, axes) {
  const z2 = 1 - x * x - y * y;
  if (z2 <= 0) return null;
  return lonLat(
    new window.THREE.Vector3(x, y, Math.sqrt(z2))
      .applyMatrix3(axes.clone().transpose())
      .normalize(),
  );
}

// Borrow the renderer only for a synchronous draw and copy, like the dual panes.
export function setupPicker(model, render, match, accept, cancel) {
  const dialog = $('picker'),
    canvas = $('pickGlobe'),
    ctx = canvas.getContext('2d');
  const status = $('pickStatus'),
    confirm = $('acceptPick');
  const pointers = new Map();
  let view, frame, tap, lon, lat, zoom, axes, size, pending, marker, typed;
  const observer = new ResizeObserver(schedule);
  function schedule() {
    if (view && !frame) frame = requestAnimationFrame(draw);
  }
  function draw() {
    frame = 0;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!view || !w || !h) return;
    const scale = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(w * scale)) canvas.width = Math.round(w * scale);
    if (canvas.height !== Math.round(h * scale)) canvas.height = Math.round(h * scale);
    ctx.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
    ctx.clearRect(0, 0, w, h);
    axes = basis(lon, lat);
    size = Math.round(Math.min(w, h) * 0.94 * zoom);
    render({ axes, size, grid: true, compare: false, boundary: false, selected: -1 }, view);
    ctx.drawImage($('earth'), (w - size) / 2, (h - size) / 2, size, size);
    const p = marker && coord(...marker).applyMatrix3(axes);
    const x = (w + (p?.x || 0) * size) / 2,
      y = (h - (p?.y || 0) * size) / 2;
    if (p && (p.z <= 0 || x < 0 || y < 0 || x > w || y > h)) return;
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, 2 * Math.PI);
    ctx.moveTo(x - 16, y);
    ctx.lineTo(x + 16, y);
    ctx.moveTo(x, y - 16);
    ctx.lineTo(x, y + 16);
    ctx.strokeStyle = '#00172b';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = p ? '#ffca75' : '#71e6e1';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  function preview(ll) {
    pending = null;
    marker = ll;
    let message = '轻点陆地预览 · 拖动旋转 · 滚轮或双指缩放\n键盘可用方向键旋转，回车选中心';
    if (ll) {
      const result = match(...ll);
      pending = result.point;
      marker = pending?.ll || ll;
      message = `现代纬度、经度 ${coordinates(ll)}\n${result.message}`;
    }
    status.textContent = message;
    confirm.disabled = !pending;
    confirm.textContent = pending?.offset ? '确认改用附近点' : '确认地点';
    schedule();
  }
  function move(dx, dy, scale = 1) {
    if (!size) return;
    lon = ((lon - (dx * 120) / size + 540) % 360) - 180;
    lat = clamp(lat + (dy * 120) / size, -90, 90);
    zoom = clamp(zoom * scale, 0.75, 3);
    schedule();
  }
  function span() {
    const [a, b] = pointers.values();
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return;
    if (e.isTrusted) canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, e);
    tap = pointers.size === 1 ? e : null;
  };
  const near = (e) => tap && Math.hypot(e.clientX - tap.clientX, e.clientY - tap.clientY) < 6;
  canvas.onpointermove = (e) => {
    const old = pointers.get(e.pointerId);
    if (!old || near(e)) return;
    tap = null;
    const before = pointers.size === 2 && span();
    pointers.set(e.pointerId, e);
    move(
      (e.clientX - old.clientX) / pointers.size,
      (e.clientY - old.clientY) / pointers.size,
      before ? span() / before : 1,
    );
  };
  canvas.onpointerup = (e) => {
    if (axes && pointers.has(e.pointerId) && near(e)) {
      const r = canvas.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * canvas.clientWidth;
      const y = (0.5 - (e.clientY - r.top) / r.height) * canvas.clientHeight;
      if (Math.abs(x) <= canvas.clientWidth / 2 && Math.abs(y) <= canvas.clientHeight / 2) {
        const ll = unproject((2 * x) / size, (2 * y) / size, axes);
        if (ll) preview(ll);
      }
    }
    pointers.delete(e.pointerId);
    tap = null;
  };
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => {
    pointers.delete(e.pointerId);
    tap = null;
  };
  canvas.onwheel = (e) => {
    e.preventDefault();
    tap = null;
    move(0, 0, Math.exp(-e.deltaY * 0.0015));
  };
  canvas.onkeydown = (e) => {
    const step = {
      ArrowLeft: [20, 0],
      ArrowRight: [-20, 0],
      ArrowUp: [0, 20],
      ArrowDown: [0, -20],
      '+': [0, 0, 1.2],
      '-': [0, 0, 1 / 1.2],
    }[e.key];
    if (step) move(...step);
    else if (e.key === 'Enter') preview([lon, lat]);
    else return;
    e.preventDefault();
  };
  function close() {
    observer.disconnect();
    cancelAnimationFrame(frame);
    view.texture.dispose();
    pointers.clear();
    view = axes = pending = marker = tap = null;
    frame = size = canvas.width = canvas.height = 0;
    dialog.close();
  }
  dialog.onclick = null;
  dialog.oncancel = (e) => {
    e.preventDefault();
    $('cancelPick').click();
  };
  $('cancelPick').onclick = () => {
    close();
    cancel();
  };
  $('retryPick').onclick = () => {
    if (typed) {
      close();
      $('coordinates').focus();
    } else {
      preview(null);
      canvas.focus();
    }
  };
  confirm.onclick = () => {
    const point = pending;
    if (!point) return;
    close();
    accept(point);
  };
  return (ll) => {
    typed = !!ll;
    $('retryPick').textContent = typed ? '修改坐标' : '重新选择';
    view = model.createView();
    [lon, lat] = ll || [105, 25];
    zoom = 1;
    dialog.showModal();
    canvas.focus({ preventScroll: true });
    observer.observe(canvas);
    preview(ll);
  };
}
