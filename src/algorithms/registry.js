import { mergeSort } from './merge-sort.js';
import { fibonacci } from './fibonacci.js';
import { quickSort } from './quick-sort.js';
import { matrixMultiplication } from './matrix-multiplication.js';
import { selectionSort } from './selection-sort.js';

/**
 * Algoritmos definidos en el contrato común de la API.
 *
 * Un nombre de esta lista que todavía no esté registrado produce un 501;
 * cualquier otro nombre produce un 400.
 */
export const CONTRACT_ALGORITHMS = [
  'mergesort',
  'quicksort',
  'insertionsort',
  'selectionsort',
  'fibonacci',
  'matmul',
];

/**
 * Genera enteros aleatorios con signo de 32 bits.
 *
 * @param {number} size Cantidad de valores que se generarán.
 * @returns {number[]} Array de entrada para el algoritmo.
 */
export function generateRandomIntegers(size) {
  const values = new Array(size);
  for (let index = 0; index < size; index += 1) {
    values[index] = Math.floor(Math.random() * 2 ** 32) - 2 ** 31;
  }
  return values;
}

/**
 * Devuelve el tamaño como entrada para el cálculo de Fibonacci.
 *
 * @param {number} size Índice del número de Fibonacci que se calculará.
 * @returns {number} El índice sin modificar.
 */
export function generateFibonacciInput(size) {
  return size;
}

/**
 * Genera dos matrices cuadradas de decimales aleatorios en [0, 1) para la
 * multiplicación de matrices.
 *
 * @param {number} size Dimensión n de cada matriz.
 * @returns {{a: number[][], b: number[][]}} Las dos matrices de entrada.
 */
export function generateMatmulInput(size) {
  const createMatrix = () =>
    Array.from({ length: size }, () =>
      Array.from({ length: size }, () => Math.random()),
    );

  return { a: createMatrix(), b: createMatrix() };
}

/**
 * Algoritmos implementados en este microservicio.
 *
 * Cada entrada define:
 * - `run`: función que ejecuta el algoritmo sobre la entrada.
 * - `generateInput`: función que crea la entrada a partir de `size`.
 * - `maxSize`: valor máximo admitido para `size`.
 */
export const ALGORITHMS = new Map([
  [
    'mergesort',
    {
      run: mergeSort,
      generateInput: generateRandomIntegers,
      maxSize: 1_000_000,
    },
  ],
  [
    'fibonacci',
    {
      run: fibonacci,
      generateInput: generateFibonacciInput,
      maxSize: 1_000_000,
    },
  ],
  [
    'quicksort',
    {
      run: quickSort,
      generateInput: generateRandomIntegers,
      maxSize: 1_000_000,
    },
  ],
  [
    'matmul',
    {
      run: matrixMultiplication,
      generateInput: generateMatmulInput,
      maxSize: 200,
    },
  ],
  [
    'selectionsort',
    {
      run: selectionSort,
      generateInput: generateRandomIntegers,
      maxSize: 10_000,
    },
  ],
]);
