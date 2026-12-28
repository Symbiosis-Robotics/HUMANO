import test from 'node:test';
import assert from 'node:assert/strict';
import { rankings, placePoints, labelBox, altitude, isNewModel } from '../src/mountain-layout.js';

const row = (model, reportedAverage, version = 'a', submissionId = 's') => ({
  model,
  reportedAverage,
  version,
  submissionId,
  scores: [50],
});
const board = (rows) => ({ rows, columns: ['metric'] });
const data = (id, ood = []) => ({
  published: { idResults: board(id), oodResults: board(ood) },
  benchmark: { joint: { id: board([]), ood: board([]) } },
});
test('paired within protocol, version and submission, independently ranked', () => {
  const source = data(
    [row('X', 0), row('X', 20, 'b'), row('Y', 20), row('Z', 20.01), row('A', null)],
    [row('X', 1, 'b'), row('Y', 88, 'a', 't'), row('X', 91)],
  );
  const rows = rankings(source, 'per-suite', 'id');
  assert.deepEqual(
    rows.map((r) => [r.score, r.rank, r.ood]),
    [
      [20.01, 1, null],
      [20, 2, 1],
      [20, 2, null],
      [0, 4, 91],
    ],
  );
  assert.deepEqual(
    rankings(source, 'per-suite', 'ood').map((r) => r.id),
    [0, null, 20],
  );
  assert.deepEqual(rankings(source, 'joint', 'id'), []);
});
test('invalid and incomplete results excluded', (t) => {
  const warn = t.mock.method(console, 'warn', () => {});
  assert.deepEqual(
    rankings(data([row('X', 101), row('Y', -1), { ...row('Z', 33), scores: [null] }]), 'per-suite', 'id'),
    [],
  );
  assert.equal(warn.mock.callCount(), 2);
});
test('linear altitude, including both endpoints', () => {
  assert.deepEqual(
    [0, 25, 100].map((s) => altitude(s, 1000)),
    [960, 756, 144],
  );
});
for (const w of [354, 712, 968, 1132])
  for (const count of [10, 30, 50, 100])
    for (const tied of [false, true]) {
      test(`width ${w}, ${count} entries, tied=${tied}`, () => {
        const rows = rankings(
          data(Array.from({ length: count }, (_, i) => row('Test ' + i, tied ? 30 : 20 + (20 * i) / count))),
          'per-suite',
          'id',
        );
        const points = placePoints(rows, w, 460);
        assert.equal(points.flatMap((p) => p.members).length, count);
        const boxes = [];
        for (const point of points) {
          assert.equal(point.y, altitude(point.members[0].score, 460));
          assert.ok(point.members.every((r) => r.score === point.members[0].score));
          if (boxes.length >= 3) continue;
          const box = labelBox(point, 138, 32, points, boxes, w, 460);
          assert.ok(box);
          assert.ok(box.x >= 0 && box.x + 138 <= w && box.y >= 0 && box.y + 32 <= 460);
          assert.ok(boxes.every((b) => Math.abs(b.x - box.x) >= 138 || Math.abs(b.y - box.y) >= 32));
          boxes.push(box);
        }
        assert.equal(boxes.length, 3);
      });
    }

test('new model emphasis lasts 14 days and follows the published result', () => {
  const release = {
    date: '2026-12-04',
    type: 'NEW MODEL',
    protocol: 'joint',
    splits: ['id'],
    model: 'X',
    version: 'b',
    submissionId: 'release',
  };
  const result = row('X', 0, 'b', 'release');
  const check = (date, entry = release, protocol = 'joint', face = 'id', record = result) =>
    isNewModel([entry], protocol, face, record, Date.parse(date));
  assert.equal(check('2026-12-17'), true);
  assert.equal(check('2026-12-18'), false);
  assert.equal(check('2026-12-03'), false);
  assert.equal(check('2026-12-17', { ...release, type: 'RESULTS UPDATE' }), false);
  assert.equal(check('2026-12-17', release, 'per-suite'), false);
  assert.equal(check('2026-12-17', release, 'joint', 'ood'), false);
  assert.equal(check('2026-12-17', release, 'joint', 'id', row('X', 0, 'a', 'release')), false);
  assert.equal(check('2026-12-17', release, 'joint', 'id', row('X', 0, 'b', 'other')), false);
});

test('separately dated Joint results can pair without changing table navigation keys', () => {
  const id = { ...row('X-VLA', 4.2, 'a', 'dec07'), comparisonId: 'pair' };
  const ood = { ...row('X-VLA', 3.8, 'a', 'dec09'), comparisonId: 'pair' };
  const source = data([]);
  source.benchmark.joint = { id: board([id]), ood: board([ood]) };
  for (const face of ['id', 'ood']) {
    const [r] = rankings(source, 'joint', face);
    assert.deepEqual([r.id, r.ood, r.submissionId], [4.2, 3.8, face === 'id' ? 'dec07' : 'dec09']);
  }
  ood.version = 'b';
  assert.equal(rankings(source, 'joint', 'id')[0].ood, null);
});
