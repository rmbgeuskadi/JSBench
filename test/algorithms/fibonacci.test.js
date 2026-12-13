import assert from 'node:assert/strict';
import test from 'node:test';
import { fibonacci } from '../../src/algorithms/fibonacci.js';
import { generateFibonacciInput } from '../../src/algorithms/registry.js';

const MODULUS = 1_000_000_007n;

test('generateFibonacciInput devuelve el tamaño sin modificarlo', () => {
  assert.equal(generateFibonacciInput(0), 0);
  assert.equal(generateFibonacciInput(123), 123);
});

function referenceFibonacci(n) {
  let previous = 0n;
  let current = 1n;

  for (let index = 0; index < n; index += 1) {
    [previous, current] = [current, previous + current];
  }

  return previous % MODULUS;
}

test('fibonacci calcula los casos iniciales y un valor conocido', () => {
  assert.equal(fibonacci(0), 0);
  assert.equal(fibonacci(1), 1);
  assert.equal(fibonacci(2), 1);
  assert.equal(fibonacci(10), 55);
});

test('fibonacci reduce cada resultado módulo 1 000 000 007', () => {
  assert.equal(fibonacci(50), 586268941);
});

test('fibonacci coincide con la referencia BigInt para varios valores', () => {
  for (const n of [0, 1, 2, 3, 10, 50, 100, 500, 1000]) {
    assert.equal(fibonacci(n), Number(referenceFibonacci(n)), `n = ${n}`);
  }
});
