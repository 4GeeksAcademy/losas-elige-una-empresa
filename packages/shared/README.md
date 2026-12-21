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
- `utils/collections.ts`: filtros, ordenación, agrupación y búsquedas lineal/binaria.
- `utils/transformations.ts`: suma, conteo, promedio, máximo, mínimo y conteo por categoría.
- `utils/validations.ts`: validación básica de registros de inventario.

Las entradas y ejemplos son datos de práctica. Las utilidades no modifican sistemas
reales ni convierten discrepancias de inventario en ajustes automáticos.

## Ejecutar el ejemplo

```bash
npm run demo
```

El archivo `demo.ts` usa datos ficticios para mostrar resultados de filtros,
búsquedas, agrupaciones, agregaciones y validaciones en la terminal.
