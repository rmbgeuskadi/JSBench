import assert from 'node:assert/strict';
import test from 'node:test';
import { selectionSort } from '../../src/algorithms/selection-sort.js';

test('selectionSort gestiona arrays vacíos', () => {
  const values = [];
  const result = selectionSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, []);
});

test('selectionSort gestiona arrays de un solo elemento', () => {
  const values = [42];
  const result = selectionSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [42]);
});

test('selectionSort ordena los valores ya ordenados', () => {
  const values = [1, 2, 3, 4];
  const result = selectionSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [1, 2, 3, 4]);
});

test('selectionSort ordena los valores en orden inverso', () => {
  const values = [4, 3, 2, 1];
  const result = selectionSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [1, 2, 3, 4]);
});

test('selectionSort ordena arrays con duplicados', () => {
  const values = [5, 2, 5, 1, 2, 5];
  const result = selectionSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [1, 2, 2, 5, 5, 5]);
});

test('selectionSort ordena arrays con números negativos', () => {
  const values = [8, -3, 5, 0, -10, 2];
  const result = selectionSort(values);
  assert.strictEqual(result, values);
  assert.deepEqual(values, [-10, -3, 0, 2, 5, 8]);
});

test('selectionSort coincide con Array.prototype.sort', () => {
  const input = [7, -3, 12, 0, 7, -11, 5, 2, -3, 9];
  const expected = [...input].sort((left, right) => left - right);

  assert.deepEqual(selectionSort([...input]), expected);
});
