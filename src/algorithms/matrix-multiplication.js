/**
 * Multiplica dos matrices cuadradas mediante el algoritmo clásico de triple bucle.
 *
 * Cada fila de `a` se combina con cada columna de `b` para calcular una celda
 * del producto. Tiene complejidad temporal O(n³) y usa memoria adicional O(n²)
 * para devolver la matriz resultante.
 *
 * @param {{a: number[][], b: number[][]}} input Matrices cuadradas `a` y `b` de tamaño n.
 * @returns {number[][]} Nueva matriz con el producto `a × b`.
 */
export function matrixMultiplication({ a, b }) {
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
