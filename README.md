# JSBench

[![CI](https://github.com/rmbgeuskadi/JSBench/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/rmbgeuskadi/JSBench/actions/workflows/ci.yml)

Microservicio en **JavaScript (Node.js)** del proyecto global de _Prácticas Continuas_. Expone una API REST que ejecuta algoritmos clásicos con un tamaño de entrada dado y devuelve su tiempo de ejecución (mediana de 5 mediciones).

Forma parte de la aplicación común: un frontend que compara el rendimiento de los mismos algoritmos en distintos lenguajes, con un microservicio por lenguaje.

> **Equipo 5** · Lenguaje: JavaScript

## Estado

- [x] Repositorio y configuración base
- [x] API REST inicial con MergeSort
- [x] Fibonacci con programación dinámica
- [x] Multiplicación de matrices
- [x] Tests unitarios e integración iniciales
- [x] Algoritmo QuickSort
- [x] Docker
- [x] Pipeline de CI
- [x] Pipeline de CD (publicación en GHCR)

## Contrato de la API (v1)

Basado en el ejemplo de la guía del proyecto (apartado 3.4). Se ajustará si los equipos acuerdan cambios.

### `POST /api/v1/benchmark`

**Petición**

| Campo       | Tipo    | Descripción                                                                                 |
| ----------- | ------- | ------------------------------------------------------------------------------------------- |
| `algorithm` | string  | `mergesort` \| `quicksort` \| `insertionsort` \| `selectionsort` \| `fibonacci` \| `matmul` |
| `size`      | integer | Tamaño de la entrada                                                                        |

Actualmente están implementados `mergesort`, `fibonacci`, `quicksort` y `matmul`. Consulta `GET /api/v1/algorithms` para ver los disponibles.

```json
{ "algorithm": "mergesort", "size": 10000 }
```

**Respuesta 200 OK**

| Campo       | Tipo    | Descripción                                  |
| ----------- | ------- | -------------------------------------------- |
| `language`  | string  | Siempre `"javascript"`                       |
| `algorithm` | string  | Algoritmo ejecutado                          |
| `size`      | integer | Tamaño de la entrada                         |
| `timeMs`    | number  | Mediana de las 5 mediciones, en milisegundos |
| `runs`      | integer | Número de mediciones (siempre 5)             |

```json
{
  "language": "javascript",
  "algorithm": "mergesort",
  "size": 10000,
  "timeMs": 12.34,
  "runs": 5
}
```

### Errores

Todas las respuestas de error tienen el mismo formato:

| Campo           | Tipo   | Descripción                                   |
| --------------- | ------ | --------------------------------------------- |
| `error.code`    | string | Código estable que identifica el error        |
| `error.message` | string | Descripción del error para mostrar al cliente |

```json
{
  "error": {
    "code": "INVALID_SIZE",
    "message": "size must be an integer between 1 and 1000000"
  }
}
```

| HTTP | `code`                      | Cuándo                                                              |
| ---- | --------------------------- | ------------------------------------------------------------------- |
| 400  | `INVALID_ALGORITHM`         | Falta `algorithm`, no es un texto o no es un algoritmo del contrato |
| 400  | `INVALID_SIZE`              | `size` no es un entero entre 1 y el máximo del algoritmo            |
| 400  | `INVALID_JSON`              | El cuerpo no es un JSON válido                                      |
| 404  | `NOT_FOUND`                 | La ruta no existe                                                   |
| 413  | `PAYLOAD_TOO_LARGE`         | El cuerpo supera los 10 KB                                          |
| 501  | `ALGORITHM_NOT_IMPLEMENTED` | El algoritmo está en el contrato, pero aún no se ha implementado    |
| 500  | `INTERNAL_SERVER_ERROR`     | Error inesperado                                                    |

### `GET /api/v1/algorithms`

Devuelve los algoritmos implementados en este microservicio.

```json
{ "algorithms": ["mergesort", "fibonacci", "quicksort", "matmul"] }
```

### `GET /health`

Indica si el servicio está operativo.

```json
{ "status": "UP" }
```

### Protocolo de medición

- Se realizan **5 mediciones** y se devuelve la **mediana**.
- En cada medición se genera una entrada nueva de acuerdo con el algoritmo: MergeSort y QuickSort reciben un array de enteros aleatorios con signo de 32 bits, Fibonacci recibe directamente `size` y la multiplicación de matrices recibe dos matrices n×n de decimales aleatorios en [0, 1), con n = `size`.
- El cronómetro incluye **la generación de la entrada y la ejecución** del algoritmo.
- Reloj de alta resolución: `process.hrtime.bigint()`.
- Sin ejecución de calentamiento.
- `size` admitido para MergeSort, QuickSort y Fibonacci: de 1 a 1 000 000. Para la multiplicación de matrices: de 1 a 200.

- Cada algoritmo define su propia entrada y su `size` máximo (MergeSort, QuickSort y Fibonacci hasta 1 000 000; multiplicación de matrices hasta 200).

## Requisitos

| Herramienta | Versión                       |
| ----------- | ----------------------------- |
| Node.js     | 24 LTS o superior             |
| npm         | Incluido con Node.js          |
| Docker      | Opcional, para usar la imagen |

## Arquitectura

La aplicación sigue el flujo `ruta → controlador → servicio → algoritmo`.
`src/app.js` configura Express, rutas y errores; `src/server.js` inicia el
servidor. Los controladores traducen HTTP, el servicio valida y mide la
ejecución, y los algoritmos se mantienen independientes de la API.

## Estructura

```text
JSBench/
├── .github/
│   ├── ISSUE_TEMPLATE/   # plantillas de issues (bug, enhancement)
│   ├── workflows/        # pipelines de GitHub Actions
│   │   ├── ci.yml        # integración continua
│   │   └── release.yml   # publicación de la imagen en GHCR
│   ├── CODEOWNERS
│   └── PULL_REQUEST_TEMPLATE.md
├── .githooks/            # hooks de Git versionados
│   └── pre-commit
├── .vscode/              # configuración compartida del editor
│   ├── settings.json
│   └── extensions.json
├── src/
│   ├── algorithms/       # implementaciones de los algoritmos
│   ├── controllers/      # traducción entre HTTP y el servicio
│   ├── errors/           # errores de la API
│   ├── routes/           # definición de los endpoints
│   ├── services/         # validación y medición
│   ├── app.js
│   └── server.js
├── test/
│   ├── algorithms/       # implementaciones y registro de algoritmos
│   ├── services/
│   └── api.test.js
├── .dockerignore
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .prettierrc
├── .prettierignore
├── api.http              # peticiones de ejemplo para REST Client
├── CONTRIBUTING.md
├── Dockerfile
├── package.json
├── package-lock.json
└── README.md
```

## Ejecución en local

Instala las dependencias y arranca el servicio:

```bash
npm install
npm start
```

Por defecto escucha en `http://localhost:3000`; se puede cambiar con la variable
de entorno `PORT`. Para desarrollo con reinicio automático:

```bash
npm run dev
```

Ejemplo:

```bash
curl -X POST http://localhost:3000/api/v1/benchmark \
  -H "Content-Type: application/json" \
  -d '{"algorithm":"mergesort","size":10000}'
```

### Probar desde VS Code

Con el servidor iniciado, abre [`api.http`](api.http) y pulsa **Send Request**
encima de una petición. La extensión REST Client muestra la respuesta en una
pestaña de VS Code; no hace falta instalar ninguna dependencia npm adicional.

## Tests

```bash
npm test
```

## Docker

La imagen se construye a partir del `Dockerfile` de la raíz (Node 24, solo dependencias de producción, usuario sin privilegios y healthcheck sobre `/health`).

### Construir y ejecutar en local

```bash
docker build -t jsbench:0.1 .
docker run --rm --name jsbench -p 3000:3000 jsbench:0.1
```

La API queda disponible en `http://localhost:3000`. `docker ps` debe mostrar el contenedor como `(healthy)`.

```bash
curl http://localhost:3000/health
# {"status":"UP"}
```

Para detener el contenedor: `docker stop jsbench`.

### Ejecutar la imagen publicada

```bash
docker pull ghcr.io/rmbgeuskadi/jsbench:latest
docker run --rm --name jsbench -p 3000:3000 ghcr.io/rmbgeuskadi/jsbench:latest
```

De esta forma no es necesario construir la imagen localmente.

## CI/CD

Usamos **GitHub Actions**. Los workflows están en `.github/workflows/`.

### Integración continua: `ci.yml`

Se ejecuta en cada push a `main` y en cada Pull Request:

- `lint`: comprueba el formato con Prettier.
- `test`: ejecuta los tests.
- `build`: comprueba que la aplicación carga con las dependencias de producción.
- `docker`: construye la imagen y comprueba que arranca y responde en `/health`.

### Publicación de la imagen: `release.yml`

Construye la imagen y la publica en `ghcr.io/rmbgeuskadi/jsbench` cuando:

- se incorporan cambios a `main`,
- se publica una etiqueta de versión con el formato `vX.Y.Z`.

Etiquetas generadas:

| Etiqueta       | Descripción                                   |
| -------------- | --------------------------------------------- |
| `latest`       | Última imagen publicada desde `main`          |
| `sha-<commit>` | Identificador del commit asociado a la imagen |
| `X.Y.Z`        | Versión completa                              |
| `X.Y`          | Versión mayor y menor                         |
| `X`            | Versión mayor                                 |

### Publicar una nueva versión

Siguiendo el versionado semántico:

```bash
git switch main
git pull
git tag -a v1.0.0 -m "Descripción de la versión"
git push origin v1.0.0
```

GitHub Actions construirá y publicará la imagen con las etiquetas correspondientes.

## Contribuir

¿Quieres colaborar? Consulta la [guía de contribución](CONTRIBUTING.md): configuración del entorno, flujo de trabajo, convenciones y revisión de PRs.
