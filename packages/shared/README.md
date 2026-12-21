# Utilidades compartidas de TrackFlow

Desde esta carpeta, instala las dependencias y comprueba los tipos con:

```bash
npm ci
npm run typecheck
```

`npm ci` instala las versiones indicadas en el archivo de bloqueo. `typecheck`
comprueba el codigo TypeScript sin generar archivos JavaScript.

## Utilidades disponibles

- `types/models.ts`: interfaces propuestas para TrackFlow.
- `utils/collections.ts`: filtros, ordenación y agrupación.
- `utils/search.ts`: búsquedas lineal y binaria.
- `utils/transformations.ts`: suma, conteo, promedio, máximo, mínimo y conteo por categoría.
- `utils/validations.ts`: validación básica de registros de inventario.

## Correspondencia con la rúbrica

- Interfaces y tipos: `types/models.ts` y `types/index.ts`.
- Filtrado, ordenación y agrupación: `utils/collections.ts`.
- Búsqueda lineal y binaria: `utils/search.ts`.
- Suma, conteo, promedio, máximo y mínimo: `utils/transformations.ts`.
- Validación de datos: `utils/validations.ts`.
- Casos extremos y ejecución terminal: `demo.ts`.
- Uso compartido en el navegador: `browser-demo.ts` y `npm run build:browser`.

Las entradas y ejemplos son datos de práctica. Las utilidades no modifican sistemas
reales ni convierten discrepancias de inventario en ajustes automáticos.

## Ejecutar el ejemplo

```bash
npm run demo
npm run build:browser
npm run typecheck
```

- `demo` muestra datos ficticios y casos extremos en la terminal.
- `build:browser` genera `uis/website/inventario-bundle.js` con las mismas utilidades TypeScript.
- `typecheck` valida los tipos sin generar archivos JavaScript.

## Matriz de entrega

| Requisito                               | Implementación                      | Comprobación                       |
| --------------------------------------- | ----------------------------------- | ---------------------------------- |
| Interfaces y tipos                      | `types/models.ts`                   | `npm run typecheck`                |
| Filtro, ordenación y agrupación         | `utils/collections.ts`              | `npm run demo`                     |
| Búsqueda lineal y binaria               | `utils/search.ts`                   | Casos encontrados y no encontrados |
| Suma, conteo, promedio, máximo y mínimo | `utils/transformations.ts`          | `npm run demo`                     |
| Validaciones                            | `utils/validations.ts`              | Datos válidos e inválidos          |
| Página opcional                         | `inventario.html` y `inventario.js` | Abrir puerto 3000                  |

El archivo `demo.ts` usa datos ficticios para mostrar resultados de filtros,
búsquedas, agrupaciones, agregaciones y validaciones en la terminal.
