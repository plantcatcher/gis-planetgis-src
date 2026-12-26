// node scripts/check-classroom.mjs  —  复用站点已有的 Vite 加载 TypeScript，无需浏览器或远端服务。
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
});

try {
  const { lessons, lessonPath, tracks, seriesOf, chapter } = await vite.ssrLoadModule('/src/classroom/catalog.ts');
  const { experiment } = await vite.ssrLoadModule('/src/classroom/experiments.ts');
  const { island, sunlight } = await vite.ssrLoadModule('/src/classroom/model.ts');
  const { lessonForDay } = await vite.ssrLoadModule('/src/classroom/progress.ts');
  const {
    cloudBase,
    condensation,
    crossing,
    driftDistance,
    fogDew,
    fogTemp,
    frontAt,
    mountainAir,
    sample,
    transport,
  } = await vite.ssrLoadModule('/src/classroom/fieldModel.ts');
  assert.deepEqual(
    tracks.map(({ items }) => items.length),
    [7, 3, 6, 4],
  );
  assert.deepEqual(
    tracks.flatMap(({ items }) => items),
    lessons,
  );
  for (const [i, track] of tracks.entries()) {
    for (const [j, lesson] of track.items.entries()) {
      assert.equal(seriesOf(lesson), i);
      assert.equal(chapter(lesson), '第 ' + (j + 1) + (i === 0 ? ' 天' : ' 课'));
    }
  }
  assert.equal(new Set(lessons.map(lessonPath)).size, lessons.length);
  for (const lesson of lessons) {
    const { slug } = lesson;
    const task = experiment(slug, 3);
    const { min, max, step, start } = task;
    assert.ok(start >= min && start <= max && step > 0, slug);
    assert.ok(!task.reached(start), slug + ' 初始状态不能直接过关');
    let reachable = false;
    for (let value = min; value <= max; value += step) {
      if (task.reached(value)) reachable = true;
      assert.doesNotMatch(task.read(value), /NaN|Infinity|undefined/, slug);
    }
    assert.ok(reachable, slug + ' 目标不可达');
    for (const q of [task.guess, task.quiz, task.review]) {
      assert.equal(new Set(q.choices).size, 3, slug);
      assert.ok(q.choices[q.correct] && q.why, slug);
    }
    assert.notEqual(task.quiz.ask, task.review.ask);
    if (seriesOf(lesson) >= 2) assert.match(task.source[1], /^https:\/\//);
  }

  // 山口与海面齐平时仍不溢流。两种已开挖的地形应有不同的留水量和不同的答案。
  assert.equal(island('tide', 1, 3).pool, 2);
  for (const pass of [3, 4]) {
    const coast = island('tide', 6 - pass, 3);
    assert.equal(coast.pool, 5);
    assert.equal(coast.gate, pass);
    assert.equal(island('ebb', 0, pass).pool - 2, pass - 2);
    assert.equal(experiment('ebb', pass).guess.correct, pass - 2);
    assert.equal(island('town', 0, pass).gate, pass);
  }
  assert.equal(island('rain', 100, 3).pool - 2, 1);
  assert.equal(island('lake', 6, 3).pool, 5);
  assert.equal(sunlight(40, 0).hours, 12);
  assert.equal(sunlight(70, -23.5).hours, 0);
  assert.equal(sunlight(70, 23.5).hours, 24);
  assert.equal(sunlight(22.5, 22.5).shadow, 0);
  assert.ok(sunlight(22.5, 23.5).shadow < 0);
  assert.equal(lessonForDay('2026-12-31', '2027-01-01').slug, 'ebb');
  assert.equal(lessonForDay('2026-12-31', '2027-01-09', 1).slug, 'breeze');
  assert.equal(lessonForDay('2026-12-31', '2027-01-15', 1).slug, 'drift');
  assert.equal(lessonForDay('2026-12-31', '2027-01-19', 1).slug, 'tide');
  assert.equal(lessonForDay('2028-02-28', '2028-03-01').slug, 'rain');
  assert.match(experiment('breeze').read(23), /陆风/);
  assert.match(experiment('breeze').read(24), /同温/);
  assert.match(experiment('breeze').read(25), /海风/);
  assert.equal(fogTemp(6), fogDew);
  assert.deepEqual([4, 12, 20].map(cloudBase), [2000, 1000, 0]);
  assert.equal(mountainAir(10).altitude, condensation);
  assert.deepEqual(
    [0, 10, 30, 50, 60].map((km) => mountainAir(km).temperature),
    [20, 10, -2, 18, 28],
  );
  assert.deepEqual(
    [-100, -20, 0, 20, 100].map((x) => frontAt(x).temperature),
    [24, 24, 19, 14, 14],
  );
  assert.equal(driftDistance(5), 10);
  assert.deepEqual(
    [0, 2, 4].map((w) => crossing(w).east),
    [4, 0, -4],
  );
  assert.deepEqual([-3, 0, 3].map(transport), ['向岸', '无净输送', '离岸']);
  assert.deepEqual(
    [0, 250, 400].map((g) => sample(g).salinity),
    [35, 28, 25],
  );
  assert.deepEqual(
    [200, 250, 300].map((g) => sample(g).motion),
    ['下沉', '悬浮', '上浮'],
  );
  console.log(`课堂检查通过 · ${lessons.length} 节课，含测验、控制范围、地形联动、日照、气象、海洋与跨日推荐`);
} finally {
  await vite.close();
}
