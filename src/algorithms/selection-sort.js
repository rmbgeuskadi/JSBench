/**
 * Ordena un array de números de menor a mayor mediante SelectionSort.
 *
 * Modifica el array recibido y devuelve la misma referencia. Usa memoria
 * adicional O(1) y tiene complejidad temporal O(n^2) en todos los casos,
 * ya que siempre recorre por completo la parte sin ordenar.
 *
 * @param {number[]} values Array que se ordenará.
 * @returns {number[]} El mismo array, ya ordenado.
 */
export function selectionSort(values) {
  for (let start = 0; start < values.length - 1; start += 1) {
    const minIndex = findMinIndex(values, start);

    if (minIndex !== start) {
      const temp = values[start];
      values[start] = values[minIndex];
      values[minIndex] = temp;
    }
  }

  return values;
}

/**
 * Busca la posición del menor elemento desde `start` hasta el final del array.
 *
 * En caso de empate, devuelve la primera aparición.
 *
 * @param {number[]} values Array que se está ordenando.
 * @param {number} start Índice inicial incluido.
 * @returns {number} Índice del menor elemento encontrado.
 */
function findMinIndex(values, start) {
  let minIndex = start;

  for (let index = start + 1; index < values.length; index += 1) {
    if (values[index] < values[minIndex]) {
      minIndex = index;
    }
  }

  return minIndex;
}
