/**
 * Comprueba que una matriz sea cuadrada, no esté vacía y contenga solo números
 * finitos.
 *
 * @param {unknown} matrix Valor que se validará como matriz.
 * @param {string} name Nombre de la matriz para construir mensajes de error.
 * @throws {TypeError} Si la matriz o alguna de sus filas no es un array, o si
 * algún elemento no es un número finito.
 * @throws {RangeError} Si la matriz está vacía o no es cuadrada.
 */
function validateMatrix(matrix, name) {
  if (!Array.isArray(matrix)) {
    throw new TypeError(`La matriz "${name}" debe ser un array bidimensional`);
  }

  if (matrix.length === 0) {
    throw new RangeError(`La matriz "${name}" no puede estar vacía`);
  }

  const size = matrix.length;
  for (let rowIndex = 0; rowIndex < size; rowIndex += 1) {
    const row = matrix[rowIndex];

    if (!Array.isArray(row)) {
      throw new TypeError(
        `La fila ${rowIndex} de la matriz "${name}" debe ser un array`,
      );
    }

    if (row.length !== size) {
      throw new RangeError(
        `La matriz "${name}" debe ser cuadrada: la fila ${rowIndex} tiene longitud ${row.length} y se esperaba ${size}`,
      );
    }

    for (let columnIndex = 0; columnIndex < size; columnIndex += 1) {
      if (!Number.isFinite(row[columnIndex])) {
        throw new TypeError(
          `El elemento [${rowIndex}][${columnIndex}] de la matriz "${name}" debe ser un número finito`,
        );
      }
    }
  }
}

/**
 * Multiplica dos matrices cuadradas mediante el algoritmo clásico de triple bucle.
 *
 * Cada fila de `a` se combina con cada columna de `b` para calcular una celda
 * del producto. Tiene complejidad temporal O(n³) y usa memoria adicional O(n²)
 * para devolver la matriz resultante.
 *
 * @param {{a: number[][], b: number[][]}} input Matrices cuadradas `a` y `b` de tamaño n.
 * @returns {number[][]} Nueva matriz con el producto `a × b`.
 * @throws {TypeError} Si la entrada no es un objeto, alguna matriz no es un
 * array bidimensional o contiene elementos que no son números finitos.
 * @throws {RangeError} Si alguna matriz está vacía, no es cuadrada o las dos
 * matrices no tienen las mismas dimensiones.
 */
export function matrixMultiplication(input) {
  if (input === null || typeof input !== 'object') {
    throw new TypeError(
      'La entrada debe ser un objeto con las matrices "a" y "b"',
    );
  }

  const { a, b } = input;

  validateMatrix(a, 'a');
  validateMatrix(b, 'b');

  if (a.length !== b.length) {
    throw new RangeError(
      `Las matrices "a" y "b" deben tener las mismas dimensiones: ${a.length}×${a.length} y ${b.length}×${b.length}`,
    );
  }

  const size = a.length;
  const product = Array.from({ length: size }, () => new Array(size).fill(0));

  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      let sum = 0;
      for (let index = 0; index < size; index += 1) {
        sum += a[row][index] * b[index][column];
      }
      product[row][column] = sum;
    }
  }

  return product;
}
