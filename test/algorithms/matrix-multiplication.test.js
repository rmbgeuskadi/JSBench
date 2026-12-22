import assert from 'node:assert/strict';
import test from 'node:test';
import { matrixMultiplication } from '../../src/algorithms/matrix-multiplication.js';
import { generateMatmulInput } from '../../src/algorithms/registry.js';

test('matrixMultiplication multiplica matrices de 1×1', () => {
  assert.deepEqual(matrixMultiplication({ a: [[2]], b: [[3]] }), [[6]]);
});

test('matrixMultiplication calcula un producto 2×2 de resultado conocido', () => {
  const a = [
    [1, 2],
    [3, 4],
  ];
  const b = [
    [5, 6],
    [7, 8],
  ];

  const result = matrixMultiplication({ a, b });

  assert.deepEqual(result, [
    [19, 22],
    [43, 50],
  ]);
  assert.deepEqual(a, [
    [1, 2],
    [3, 4],
  ]);
  assert.deepEqual(b, [
    [5, 6],
    [7, 8],
  ]);
});

test('matrixMultiplication por la matriz identidad devuelve la misma matriz', () => {
  const a = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  const identity = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ];

  assert.deepEqual(matrixMultiplication({ a, b: identity }), a);
});

test('matrixMultiplication por la matriz nula devuelve la matriz nula', () => {
  const a = [
    [1, 2],
    [3, 4],
  ];
  const zero = [
    [0, 0],
    [0, 0],
  ];

  assert.deepEqual(matrixMultiplication({ a, b: zero }), zero);
});

test('matrixMultiplication coincide con la referencia para matrices deterministas', () => {
  for (const size of [2, 3, 5]) {
    const a = Array.from({ length: size }, (_, row) =>
      Array.from(
        { length: size },
        (_, column) => ((row * 7 + column * 3) % 11) - 5,
      ),
    );
    const b = Array.from({ length: size }, (_, row) =>
      Array.from(
        { length: size },
        (_, column) => ((row * 5 + column * 13) % 9) - 4,
      ),
    );

    assert.deepEqual(
      matrixMultiplication({ a, b }),
      referenceProduct(a, b),
      `size = ${size}`,
    );
  }
});

test('generateMatmulInput devuelve dos matrices n×n de decimales en [0, 1)', () => {
  const { a, b } = generateMatmulInput(4);

  for (const matrix of [a, b]) {
    assert.equal(matrix.length, 4);
    for (const row of matrix) {
      assert.equal(row.length, 4);
      for (const value of row) {
        assert.equal(Number.isFinite(value), true);
        assert.equal(value >= 0 && value < 1, true);
      }
    }
  }
});

function referenceProduct(a, b) {
  return a.map((row) =>
    b[0].map((_, column) =>
      row.reduce((sum, value, index) => sum + value * b[index][column], 0),
    ),
  );
}
