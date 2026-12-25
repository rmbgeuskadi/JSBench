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

test('matrixMultiplication rechaza entradas que no son un objeto con matrices', () => {
  for (const input of [null, undefined, 'matrices', 42, true]) {
    assert.throws(() => matrixMultiplication(input), {
      name: 'TypeError',
      message: 'La entrada debe ser un objeto con las matrices "a" y "b"',
    });
  }
});

test('matrixMultiplication rechaza matrices ausentes o que no son arrays', () => {
  for (const invalidMatrix of [undefined, null, {}, 'matriz', 42]) {
    assert.throws(() => matrixMultiplication({ a: invalidMatrix, b: [[1]] }), {
      name: 'TypeError',
      message: 'La matriz "a" debe ser un array bidimensional',
    });
    assert.throws(() => matrixMultiplication({ a: [[1]], b: invalidMatrix }), {
      name: 'TypeError',
      message: 'La matriz "b" debe ser un array bidimensional',
    });
  }
});

test('matrixMultiplication rechaza filas que no son arrays', () => {
  assert.throws(
    () =>
      matrixMultiplication({
        a: [[1, 2], 3],
        b: [
          [1, 2],
          [3, 4],
        ],
      }),
    {
      name: 'TypeError',
      message: 'La fila 1 de la matriz "a" debe ser un array',
    },
  );
  assert.throws(
    () =>
      matrixMultiplication({
        a: [
          [1, 2],
          [3, 4],
        ],
        b: [[1, 2], null],
      }),
    {
      name: 'TypeError',
      message: 'La fila 1 de la matriz "b" debe ser un array',
    },
  );
});

test('matrixMultiplication rechaza matrices vacías', () => {
  assert.throws(() => matrixMultiplication({ a: [], b: [] }), {
    name: 'RangeError',
    message: 'La matriz "a" no puede estar vacía',
  });
  assert.throws(() => matrixMultiplication({ a: [[1]], b: [] }), {
    name: 'RangeError',
    message: 'La matriz "b" no puede estar vacía',
  });
});

test('matrixMultiplication rechaza matrices que no son cuadradas', () => {
  const invalidSquareMatrices = [
    {
      matrix: [[1, 2]],
      message:
        'La matriz "a" debe ser cuadrada: la fila 0 tiene longitud 2 y se esperaba 1',
    },
    {
      matrix: [[1], [2]],
      message:
        'La matriz "a" debe ser cuadrada: la fila 0 tiene longitud 1 y se esperaba 2',
    },
    {
      matrix: [[1, 2], [3]],
      message:
        'La matriz "a" debe ser cuadrada: la fila 1 tiene longitud 1 y se esperaba 2',
    },
  ];

  for (const { matrix, message } of invalidSquareMatrices) {
    assert.throws(() => matrixMultiplication({ a: matrix, b: [[1]] }), {
      name: 'RangeError',
      message,
    });
  }

  assert.throws(
    () =>
      matrixMultiplication({
        a: [
          [1, 2],
          [3, 4],
        ],
        b: [[1, 2]],
      }),
    {
      name: 'RangeError',
      message:
        'La matriz "b" debe ser cuadrada: la fila 0 tiene longitud 2 y se esperaba 1',
    },
  );
});

test('matrixMultiplication rechaza matrices de dimensiones distintas', () => {
  const a = [
    [1, 2],
    [3, 4],
  ];
  const b = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  assert.throws(() => matrixMultiplication({ a, b }), {
    name: 'RangeError',
    message:
      'Las matrices "a" y "b" deben tener las mismas dimensiones: 2×2 y 3×3',
  });
});

test('matrixMultiplication rechaza elementos que no son números finitos', () => {
  const invalidValues = [
    ['texto', '1'],
    ['null', null],
    ['undefined', undefined],
    ['NaN', Number.NaN],
    ['Infinity', Number.POSITIVE_INFINITY],
    ['-Infinity', Number.NEGATIVE_INFINITY],
  ];

  for (const [description, value] of invalidValues) {
    const invalidMatrix = [
      [1, 2],
      [3, value],
    ];

    assert.throws(
      () => matrixMultiplication({ a: invalidMatrix, b: [[1]] }),
      {
        name: 'TypeError',
        message:
          'El elemento [1][1] de la matriz "a" debe ser un número finito',
      },
      description,
    );
    assert.throws(
      () => matrixMultiplication({ a: [[1]], b: invalidMatrix }),
      {
        name: 'TypeError',
        message:
          'El elemento [1][1] de la matriz "b" debe ser un número finito',
      },
      description,
    );
  }
});

test('matrixMultiplication rechaza posiciones vacías de arrays dispersos', () => {
  const a = [
    [1, 2],
    [3, ,],
  ];
  const b = [
    [1, 2],
    [3, 4],
  ];

  assert.throws(() => matrixMultiplication({ a, b }), {
    name: 'TypeError',
    message: 'El elemento [1][1] de la matriz "a" debe ser un número finito',
  });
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
