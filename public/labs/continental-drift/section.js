// Dimensionless teaching sequences. The keyframes describe mechanisms, not
// reconstructed elevations, rates, plate thicknesses or section coordinates.
const sequences = {
  101: ['rift', 0, 0.25, 0.49, 0.83],
  701: ['rift', 0, 0.35, 0.62, 0.98],
  201: ['rift', 0.28, 0.53, 0.73, 1],
  102: ['rift', 0.04, 0.26, 0.48, 0.91],
  801: ['rift', 0.28, 0.47, 0.6, 1],
  503: ['sink', 0, 0.27, 0.51, 0.83],
  501: ['sink', 0, 0.24, 0.57, 0.87],
  606: ['sink', 0.52, 1, 1.42, 2],
};
const unit = (n) => Math.min(1, Math.max(0, n));
export function sectionState(story, age, chapter) {
  const [kind, ...frames] = sequences[story[4] === 606 ? 606 : story[3]];
  const from = story[6][chapter][0],
    to = story[6][chapter + 1]?.[0] ?? story[2];
  const p =
    frames[chapter] + (frames[chapter + 1] - frames[chapter]) * unit((from - age) / (from - to));
  if (kind === 'rift')
    return p < 0.44
      ? [kind, p, '大陆拉伸', '两侧拉开，地壳在中部变薄。岩块沿倾斜断层向下滑，形成狭长的裂谷。']
      : [
          kind,
          p,
          '海底扩张',
          '地幔上涌时压力降低，部分岩石熔融。岩浆冷却形成新洋壳，先形成的洋壳逐渐远离洋脊。',
        ];
  return p < 1
    ? [
        kind,
        p,
        '大洋俯冲',
        '冷却后密度较大的大洋岩石圈弯曲下沉，形成海沟。大洋板块前缘不断下沉，两侧大陆逐渐靠近。',
      ]
    : [
        kind,
        p,
        '大陆碰撞',
        '两侧大陆相遇后，地壳受挤压而缩短、增厚。地表隆起的同时，深处形成向下延伸的山根。',
      ];
}

export function drawSection(canvas, [kind, p]) {
  const c = canvas.getContext('2d');
  const compact = canvas.clientWidth < 510;
  const font = compact ? 24 : 17;
  c.setTransform(canvas.width / 720, 0, 0, canvas.height / 340, 0, 0);
  function gradient(y1, y2, ...colors) {
    const g = c.createLinearGradient(0, y1, 0, y2);
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
    return g;
  }
  function path(points) {
    c.beginPath();
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  }
  function line(points, color, width = 2) {
    path(points);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }
  function fill(points, color) {
    path(points);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }
  function label(text, x, y) {
    c.font = `600 ${font}px sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.strokeStyle = '#081a2ce6';
    c.lineWidth = 5;
    c.strokeText(text, x, y);
    c.fillStyle = '#f5fbff';
    c.fillText(text, x, y);
  }
  function arrow(x, y, u, v, color = '#71e6e1') {
    c.save();
    c.translate(x, y);
    c.rotate(Math.atan2(v - y, u - x));
    const d = Math.hypot(u - x, v - y);
    line(
      [
        [0, 0],
        [d - 5, 0],
      ],
      color,
      4,
    );
    fill(
      [
        [d, 0],
        [d - 15, -8],
        [d - 15, 8],
      ],
      color,
    );
    c.restore();
  }
  const sample = (a, b, fn) =>
    Array.from({ length: 101 }, (_, i) => {
      const x = a + ((b - a) * i) / 100;
      return [x, fn(x)];
    });
  const mantle = gradient(130, 340, '#633a40', '#9a4940', '#ca6740');
  const crust = gradient(68, 230, '#deb77a', '#ac6f4a', '#805041');
  const sea = gradient(94, 155, '#2485ac', '#144169');
  const relief = (x) => 3 * Math.sin(0.08 * x) + 2 * Math.sin(0.23 * x) + Math.sin(0.51 * x);
  function continent(a, b, top, base) {
    const roof = sample(a, b, top),
      floor = sample(a, b, base);
    fill([...roof, ...floor.slice().reverse()], crust);
    for (const f of [0.19, 0.36, 0.63, 0.85])
      line(
        sample(a, b, (x) => top(x) * (1 - f) + base(x) * f),
        '#623b365e',
        3,
      );
    line(roof, '#ffe0a1', 3);
    line(floor, '#5b3536', 2);
  }
  c.lineJoin = 'round';
  c.fillStyle = gradient(0, 130, '#0a2036', '#275476');
  c.fillRect(0, 0, 720, 340);
  c.fillStyle = mantle;
  c.fillRect(0, 120, 720, 220);
  c.fillStyle = sea;
  c.fillRect(0, 94, 720, 59);
  line(
    [
      [0, 94],
      [720, 94],
    ],
    '#86dcf0',
    2,
  );
  if (kind === 'rift') {
    const stretch = unit(p / 0.44),
      gap = unit((p - 0.44) / 0.56) * 212;
    const edge = 360 - gap;
    for (const side of [0, 1]) {
      c.save();
      if (side) {
        c.translate(720, 0);
        c.scale(-1, 1);
      }
      const taper = (x) => unit(1 - (edge - x) / 93);
      const top = (x) =>
        76 +
        relief(x + side * 97) * (1 - taper(x)) +
        stretch * (taper(x) * 39 + 8 * Math.floor(taper(x) * 3.9));
      continent(0, edge, top, (x) => 184 - 23 * stretch * taper(x));
      for (let i = 1; i <= 3; i++) {
        const x = edge - 93 + (93 * i) / 3.9;
        line(
          [
            [x, top(x) - 1],
            [x + 19, 165],
          ],
          `rgba(68,36,36,${stretch})`,
          2.5,
        );
      }
      if (gap > 0) {
        const ridge = (x) => 139 - 23 * Math.exp((x - 360) / 25);
        fill([...sample(edge, 360, ridge), [360, 133], [edge, 164]], '#385567');
        line(sample(edge, 360, ridge), '#b2ced4', 4);
        for (let x = edge + 12; x < 356; x += 18)
          line(
            [
              [x, ridge(x) + 2],
              [x, 133 + (31 * (360 - x)) / gap],
            ],
            '#7695a9',
            2,
          );
      }
      c.restore();
    }
    if (gap > 0) {
      fill(
        [
          [328, 280],
          [354, 174],
          [358, 119],
          [362, 119],
          [366, 174],
          [392, 280],
        ],
        gradient(119, 280, '#ffed9e', '#ff9148', '#ed6d3900'),
      );
      arrow(360, 262, 360, 191, '#ffe2a0');
      label('洋脊', 360, 80);
      line(
        [
          [360, 96],
          [360, 112],
        ],
        '#fce9c0',
      );
      if (gap > 116) label('洋壳', 265, 150);
    } else label(stretch < 0.32 ? '拉伸区' : '裂谷', 360, 44 + stretch * 39);
    arrow(247, 35, 143, 35);
    arrow(473, 35, 577, 35);
    label('大陆地壳', 83, 124);
    label('上地幔', 127, 277);
  } else {
    const squeeze = unit(p - 1),
      trench = 397 - 38 * squeeze,
      edge = trench - 290 * (1 - unit(p));
    const mountain = (x) => Math.exp(-(((x - trench - 25) / 66) ** 2));
    const roof = (x) => 76 + relief(x) - squeeze * mountain(x) * (51 + 9 * Math.sin(0.29 * x));
    const base = (x) => 181 + 77 * squeeze * mountain(x);
    if (p < 1) {
      // Fill the trench as the last strip of ocean closes, retaining the slab below it.
      const depth = unit((trench - edge) / 46);
      const floor = (x) => 76 + depth * (50 + 26 * Math.exp((x - trench) / 19));
      const slab = [
        [trench, floor(trench)],
        [trench + 32, 166],
        [trench + 78, 209],
        [trench + 172, 340],
      ];
      const surface = [...sample(edge, trench, floor), ...slab.slice(1)];
      fill(
        [...surface, [trench + 122, 340], [trench + 42, 232], [trench - 10, 193], [edge, 173]],
        '#354658',
      );
      line(surface, '#87aabd', 9);
      continent(
        0,
        edge,
        (x) => roof(x) + 49 * depth * unit(1 - (edge - x) / 48),
        (x) => 181 - 10 * depth * unit(1 - (edge - x) / 48),
      );
      continent(
        trench,
        720,
        (x) => roof(x) + 74 * depth * unit(1 - (x - trench) / 59),
        (x) => 181 - 29 * depth * unit(1 - (x - trench) / 59),
      );
      arrow(trench + 49, 206, trench + 116, 291, '#d1f5ff');
      if (depth > 0.55) {
        label('海沟', trench, 60);
        line(
          [
            [trench, 77],
            [trench, floor(trench) - 7],
          ],
          '#d1f5ff',
        );
      }
      if (trench - edge > 145) label('洋壳', (edge + trench) / 2, 121);
      label('俯冲板片', trench + 155, 245);
    } else {
      // The previously subducted material continues downwards as shortening begins.
      c.save();
      c.globalAlpha = 1 - unit(squeeze * 2.5);
      c.translate(0, 160 * squeeze);
      const slab = [
        [trench + 32, 166],
        [trench + 78, 209],
        [trench + 172, 340],
      ];
      fill([...slab, [trench + 122, 340], [trench + 42, 232], [trench - 10, 193]], '#354658');
      line(slab, '#87aabd', 9);
      c.restore();
      continent(0, 720, roof, base);
      for (let i = -1; i <= 1; i++) {
        const x = trench + i * 36;
        line(
          [
            [x, roof(x)],
            [x + 26, 127],
            [x + 91, 177],
          ],
          '#684137',
          3,
        );
      }
      if (squeeze > 0.15) label('山根', trench + 25, base(trench + 25) - 17);
      label('挤压带', trench + 25, 92);
    }
    arrow(76, 34, 191, 34);
    arrow(644, 34, 529, 34);
    label('大陆地壳', 616, 126);
    label('上地幔', 121, 275);
  }
}
