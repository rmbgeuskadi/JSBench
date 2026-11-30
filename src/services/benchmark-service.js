import { ApiError } from '../errors/api-error.js';
import { ALGORITHMS, CONTRACT_ALGORITHMS } from '../algorithms/registry.js';

const RUNS = 5;
const LANGUAGE = 'javascript';

/**
 * Devuelve los nombres canónicos de los algoritmos registrados.
 *
 * @returns {string[]} Nombres que acepta el endpoint de benchmark.
 */
export function listAlgorithms() {
  return [...ALGORITHMS.keys()];
}

/**
 * Valida y ejecuta un algoritmo cinco veces, devolviendo la mediana.
 *
 * Para cada ejecución, el cronómetro incluye tanto la generación de la entrada
 * como la ejecución del algoritmo. La entrada y el tamaño máximo los define
 * cada algoritmo en el registro. `clock`, `generateInput` y `algorithms`
 * permiten probar el protocolo de forma determinista; en producción se usan
 * sus valores por defecto.
 *
 * @param {{algorithm?: unknown, size?: unknown}|null|undefined} request Datos solicitados.
 * @param {object} [options] Dependencias opcionales para pruebas.
 * @param {() => bigint} [options.clock] Reloj monotónico en nanosegundos.
 * @param {(size: number) => unknown} [options.generateInput] Sustituye al generador del algoritmo.
 * @param {Map<string, {run: Function, generateInput: Function, maxSize: number}>} [options.algorithms] Registro de algoritmos.
 * @returns {{language: string, algorithm: string, size: number, timeMs: number, runs: number}}
 * Resultado compatible con el contrato REST.
 * @throws {ApiError} Si la petición no es válida o el algoritmo no está disponible.
 */
export function runBenchmark(
  request,
  {
    clock = () => process.hrtime.bigint(),
    generateInput,
    algorithms = ALGORITHMS,
  } = {},
) {
  const algorithmName = request?.algorithm;
  const size = request?.size;

  if (typeof algorithmName !== 'string' || algorithmName.length === 0) {
    throw new ApiError(400, 'INVALID_ALGORITHM', 'algorithm is required');
  }

  const algorithm = algorithms.get(algorithmName);
  if (!algorithm) {
    if (CONTRACT_ALGORITHMS.includes(algorithmName)) {
      throw new ApiError(
        501,
        'ALGORITHM_NOT_IMPLEMENTED',
        'Algorithm not implemented yet',
      );
    }
    throw new ApiError(
      400,
      'INVALID_ALGORITHM',
      `algorithm must be one of: ${CONTRACT_ALGORITHMS.join(', ')}`,
    );
  }

  const { maxSize } = algorithm;
  if (!Number.isSafeInteger(size) || size < 1 || size > maxSize) {
    throw new ApiError(
      400,
      'INVALID_SIZE',
      `size must be an integer between 1 and ${maxSize}`,
    );
  }

  const createInput = generateInput ?? algorithm.generateInput;
  const durations = [];
  for (let run = 0; run < RUNS; run += 1) {
    const start = clock();
    const input = createInput(size);
    algorithm.run(input);
    const elapsedNanoseconds = clock() - start;
    durations.push(Number(elapsedNanoseconds) / 1_000_000);
  }

  durations.sort((left, right) => left - right);

  return {
    language: LANGUAGE,
    algorithm: algorithmName,
    size,
    timeMs: durations[Math.floor(durations.length / 2)],
    runs: RUNS,
  };
}
