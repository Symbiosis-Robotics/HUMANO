import assert from 'node:assert/strict';
import test from 'node:test';
import { progressLighting } from '../src/mountain-progress.js';

test('a published zero yields low visibility and an empty board has no overlay', () => {
  assert.deepEqual(progressLighting(0), { fogHeight: 59, fogOpacity: 0.45, summitLight: 0 });
  for (const missing of [null, undefined, NaN, '0', -1, 101]) {
    assert.deepEqual(progressLighting(missing), { fogHeight: 0, fogOpacity: 0, summitLight: 0 });
  }
});

test('scores between visual references interpolate continuously', () => {
  const start = progressLighting(20);
  const end = progressLighting(40);
  const between = progressLighting(30);
  for (const key of Object.keys(between)) {
    assert.ok(Math.abs(between[key] - (start[key] + end[key]) / 2) < 1e-9);
  }
});

test('higher scores reduce fog and gradually light the summit', () => {
  let previous = progressLighting(0);
  for (let score = 1; score <= 100; score++) {
    const current = progressLighting(score);
    assert.ok(current.fogHeight <= previous.fogHeight);
    assert.ok(current.fogOpacity <= previous.fogOpacity);
    assert.ok(current.summitLight >= previous.summitLight);
    previous = current;
  }
  assert.deepEqual(previous, { fogHeight: 9, fogOpacity: 0, summitLight: 0.8 });
});
