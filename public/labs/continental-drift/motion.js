import { lonLat } from './model.js';
import { blocks } from './atlas.js';

// Store tracks in the model frame. Reproject even when only the camera changes.
export function createMotion(model, story) {
  const [, start, end, a, b] = story;
  const tracks = [a, b].filter(Boolean).map((id) => {
    const anchor = blocks.find((row) => row[0] === id).slice(0, 3);
    const samples = Array.from({ length: start - end + 1 }, (_, i) =>
      model.locate(...anchor, start - i),
    );
    return { anchor, samples };
  });
  const read = (points) =>
    points.some((p) => !p) ? null : b ? 6371 * points[0].angleTo(points[1]) : lonLat(points[0])[1];
  const initial = read(tracks.map((t) => t.samples[0]));
  const km = (n) => (Math.round(n / 10) * 10).toLocaleString('zh-CN') + ' km';
  const degrees = (n) => `${Math.abs(n).toFixed(1)}°`;
  function measure(points) {
    const now = read(points);
    if (initial === null || now === null) return ['该年代缺少重建数据', ''];
    const value = b
      ? `两点相距 ${km(now)}`
      : `印度测点 ${Math.abs(now) < 0.05 ? '赤道' : (now < 0 ? '南纬' : '北纬') + degrees(now)}`;
    const change = now - initial;
    const sign = b ? (change > 0 ? '增加' : '减少') : change > 0 ? '北移' : '南移';
    const delta =
      Math.abs(change) < (b ? 5 : 0.05)
        ? '变化很小'
        : sign + ' ' + (b ? km(Math.abs(change)) : degrees(change));
    return [value, `较起点${delta}`];
  }
  return function draw(ctx, axes, size, width, height, age) {
    const current = tracks.map((t) => model.locate(...t.anchor, age));
    const stroke = (points, color, dash) =>
      strokePath(ctx, axes, size, width, height, points, color, dash);
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    tracks.forEach(({ samples }, i) => {
      const past = samples.slice(0, Math.ceil(start - age));
      past.push(current[i]);
      stroke(past, '#71e6e1', []);
    });
    if (current[0] && current[1]) {
      // Normalised chord samples lie on the shorter great-circle arc.
      const arc = Array.from({ length: 65 }, (_, i) =>
        current[0]
          .clone()
          .lerp(current[1], i / 64)
          .normalize(),
      );
      stroke(arc, '#ffce75', [4, 5]);
    }
    ctx.restore();
    return measure(current);
  };
}

export function strokePath(ctx, axes, size, width, height, points, color, dash) {
  const v = new window.THREE.Vector3();

  ctx.beginPath();
  let pen = false;
  for (const point of points) {
    if (!point || v.copy(point).applyMatrix3(axes).z <= 0) {
      pen = false;
      continue;
    }
    const x = (width + size * v.x) / 2,
      y = (height - size * v.y) / 2;
    if (pen) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
    pen = true;
  }
  ctx.setLineDash(dash);
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(3,24,40,.72)';
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = color;
  ctx.stroke();
}
