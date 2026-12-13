const MODULUS = 1_000_000_007;

/**
 * Calcula el número de Fibonacci mediante programación dinámica iterativa.
 *
 * El cálculo usa O(1) de memoria y O(n) de tiempo. Cada resultado parcial se
 * reduce módulo 1 000 000 007.
 *
 * @param {number} n Índice del número de Fibonacci que se calculará.
 * @returns {number} F(n) módulo 1 000 000 007.
 */
export function fibonacci(n) {
  if (n < 2) {
    return n;
  }

  let previous = 0;
  let current = 1;

  for (let index = 2; index <= n; index += 1) {
    [previous, current] = [current, (previous + current) % MODULUS];
  }

  return current;
}
