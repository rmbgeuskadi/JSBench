/**
 * Ordena un array de números de mayor a menor mediante QuickSort.
 *
 * Modifica el array recibido y devuelve la misma referencia.
 * Su complejidad espacial es de O(logn) en el mejor caso, y O(n) en el peor.
 * Su complejidad temporal es de O(nlogn) en el mejor caso / caso promedio, y
 * O(n^2) en el peor.
 *
 * @param {number[]} values Array que se ordenará.
 * @returns {number[]} El mismo array, ya ordenado.
 */
export function quickSort(values) {
  if (values.length < 2) {
    return values;
  }
  recursiveQuickSort(values, 0, values.length - 1);
  return values;
}

/**
 * Ordena recursivamente el rango cerrado [start, end].
 *
 * Para ello, sigue
 * Selecciona un elemento como pivote con @function partition y divide
 * el segmento a partir de este pivote, reorganizándolo a partir de
 * este valor.
 *
 * @param {number[]} values Array que se está ordenando.
 * @param {number} start Índice inicial incluido.
 * @param {number} end Índice final incluido.
 */
function recursiveQuickSort(values, start, end) {
  if (start < end) {
    let pivot = partition(values, start, end);
    recursiveQuickSort(values, start, pivot);
    recursiveQuickSort(values, pivot + 1, end);
  }
}

/**
 * Algoritmo de partición. Se sigue la lógica de Hoare.
 *
 * Asume como pivote el primer elemento del segmento. Define
 * dos índices al inicio y final del segmento:
 *
 * - Mueve i a la derecha hasta encontrar un elemento mayor o
 *    igual al pivote.
 * - Mueve j a la izquierda hasta encontrar un elemento menor o
 *    igual al pivote.
 *
 * Si i apunta a un elemento mayor o igual al pivote y j apunta
 * a un elemento menor o igual al pivote, los intercambia. Repite
 * este proceso hasta que ambos índices se encuentren o se crucen.
 *
 * @param {*} values Array que se está ordenando.
 * @param {number} start Índice inicial incluido.
 * @param {number} end Índice final incluido.
 * @returns Índice del elemento pivote.
 */
function partition(values, start, end) {
  let pivot = values[start];
  let i = start - 1;
  let j = end + 1;

  while (true) {
    do {
      i++;
    } while (values[i] < pivot);
    do {
      j--;
    } while (values[j] > pivot);
    if (i >= j) return j;

    let temp = values[i];
    values[i] = values[j];
    values[j] = temp;
  }
}
