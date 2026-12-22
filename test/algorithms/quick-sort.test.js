import assert from 'node:assert/strict';
import test from 'node:test';
import { quickSort } from '../../src/algorithms/quick-sort.js';

test('quickSort gestiona arrays vacíos y de un solo elemento', () => {
  assert.deepEqual(quickSort([]), []);
  assert.deepEqual(quickSort([42]), [42]);
});

test('quickSort ordena los valores ascendentes', () => {
  const values = [8, -3, 5, 5, 0, -10, 2];
  const result = quickSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [-10, -3, 0, 2, 5, 5, 8]);
});

test('quickSort ordena los valores ya ordenados', () => {
  const values = [1, 2, 3, 4];
  const result = quickSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [1, 2, 3, 4]);
});

test(`quickSort ordena los valores descendentes`, () => {
  const values = [4, 3, 2, 1];
  const result = quickSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [1, 2, 3, 4]);
});

test('quickSort ordena arrays deterministas de distintos tamaños', () => {
  const oddLengthInput = Array.from(
    { length: 31 },
    (_, index) => ((index * 17) % 23) - 11,
  );
  const evenLengthInput = Array.from(
    { length: 32 },
    (_, index) => ((index * 29) % 37) - 18,
  );

  for (const input of [oddLengthInput, evenLengthInput]) {
    const expected = [...input].sort((left, right) => left - right);

    assert.deepEqual(quickSort([...input]), expected);
  }
});

test('quickSort ordena arrays grandes ya ordenados sin desbordar la pila', () => {
  const values = Array.from({ length: 100_000 }, (_, index) => index);
  assert.deepEqual(quickSort([...values]), values);
});

test('quickSort gestiona arrays con todos los elementos iguales', () => {
  const values = [1, 1, 1, 1];
  const result = quickSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [1, 1, 1, 1]);
});
