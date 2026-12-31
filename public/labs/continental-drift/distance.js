import { clamp } from './model.js';
import { strokePath } from './motion.js';

const $ = (id) => document.getElementById(id);
const km = (d) => `${Math.round(d).toLocaleString('zh-CN')} km`;
const signed = (d) => `${Math.round(d) > 0 ? '+' : ''}${Math.round(d) || 0}`;

// A tangent gives uniformly spaced arc samples even near opposite poles.
function greatCircle(a, b) {
  const angle = a.angleTo(b);
  const tangent = b.clone().addScaledVector(a, -a.dot(b));
  if (tangent.lengthSq() < 1e-24) {
    tangent.set(0, 0, 1);
    if (Math.abs(a.z) > 0.9) tangent.set(1, 0, 0);
    tangent.cross(a);
  }
  tangent.normalize();
  const point = (f) =>
    a
      .clone()
      .multiplyScalar(Math.cos(f * angle))
      .addScaledVector(tangent, Math.sin(f * angle));
  return { center: point(0.5), arc: Array.from({ length: 65 }, (_, i) => point(i / 64)) };
}

export function cityPair(model, first, second) {
  const old = Math.min(first.old, second.old);
  function sample(t) {
    if (t < 0 || t > old) return null;
    const a = model.locate(first.id, ...first.ll, t);
    const b = model.locate(second.id, ...second.ll, t);
    if (!a || !b) return null;
    const distance = 6371 * a.angleTo(b);
    return Number.isFinite(distance) ? { a, b, distance } : null;
  }
  const series = Array.from({ length: old + 1 }, (_, t) => sample(t)?.distance);
  let time, current;
  function at(t) {
    if (time !== t) {
      time = t;
      const pair = sample(t);
      current = pair && { ...pair, ...greatCircle(pair.a, pair.b) };
    }
    return current;
  }
  function draw(ctx, axes, width, height, size, t) {
    const pair = at(t);
    if (!pair) return;
    ctx.save();
    strokePath(ctx, axes, size, width, height, pair.arc, '#ffedbd', [5, 4]);
    ctx.restore();
  }
  return { ...first, first, second, old, at, series, draw };
}

export function setupDistance(seek, pause) {
  const plot = $('distancePlot'),
    slider = $('distanceSeek');
  const svg = plot.querySelector('svg'),
    tip = plot.querySelector('output');
  const [path, cursor, dot, hover] = svg.children;
  let pair, age, width, height, ceiling;
  const x = (t) => width * (1 - t / pair.old);
  const y = (d) => height * (1 - d / ceiling);
  function vertical(line, t) {
    line.setAttribute('x1', x(t));
    line.setAttribute('x2', x(t));
    line.setAttribute('y2', height);
  }
  function update(t) {
    age = t;
    const d = pair.at(t)?.distance;
    const delta = d - pair.series[0];
    $('note').textContent =
      d == null
        ? '该年代缺少测点'
        : `地表距离 ${km(d)}  ${!Number.isFinite(delta) ? '' : Math.round(delta) ? `比现代${delta > 0 ? '远' : '近'} ${signed(delta)} km` : '较现代 0 km'}`;
    if (!pair.old) return;
    slider.value = pair.old - t;
    slider.setAttribute('aria-valuetext', `${t.toFixed(1)} Ma，${d == null ? '无记录' : km(d)}`);
    vertical(cursor, t);
    dot.style.display = d == null ? 'none' : '';
    if (d != null) {
      dot.setAttribute('cx', x(t));
      dot.setAttribute('cy', y(d));
    }
  }
  function layout() {
    if (plot.hidden) return;
    width = svg.clientWidth;
    height = svg.clientHeight;
    let pen = false,
      line = '';
    pair.series.forEach((d, t) => {
      if (d != null) line += `${pen ? 'L' : 'M'}${x(t)},${y(d)}`;
      pen = d != null;
    });
    path.setAttribute('d', line);
  }
  new ResizeObserver(() => {
    if (!plot.hidden) {
      layout();
      update(age);
    }
  }).observe(svg);
  slider.oninput = () => seek(pair.old - Number(slider.value));
  slider.onpointerdown = pause;
  slider.onpointermove = (event) => {
    const box = svg.getBoundingClientRect();
    const t = Math.round(pair.old * clamp(1 - (event.clientX - box.left) / box.width, 0, 1));
    const d = pair.series[t];
    tip.hidden = false;
    tip.textContent = `${t} Ma · ${d == null ? '无记录' : km(d)}`;
    tip.style.left = `${clamp(x(t), 70, width - 70)}px`;
    vertical(hover, t);
    hover.style.display = 'block';
  };
  function hideTip() {
    tip.hidden = true;
    hover.style.display = 'none';
  }
  slider.onpointerleave = slider.onpointerup = slider.onpointercancel = hideTip;
  $('samples').onclick = () => {
    pause();
    const body = $('distances').querySelector('tbody');
    body.replaceChildren();
    for (let t = pair.old; t >= 0; t--) {
      const d = pair.series[t],
        row = body.insertRow();
      for (const value of [
        t,
        d == null ? '' : Math.round(d),
        d == null || pair.series[0] == null ? '' : signed(d - pair.series[0]),
      ])
        row.insertCell().textContent = value;
    }
    $('distances').showModal();
    $('distances').scrollTop = 0;
  };
  return (selection, t) => {
    if (pair !== selection) {
      pair = selection;
      hideTip();
      plot.hidden = !pair?.old;
      if (!plot.hidden) {
        slider.max = pair.old;
        ceiling = Math.max(1, ...pair.series.filter(Number.isFinite)) * 1.08;
        plot.querySelector('span').textContent = `${pair.old} Ma →`;
        layout();
      }
    }
    if (pair) update(t);
  };
}
