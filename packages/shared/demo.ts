import type { InventoryRecord } from "./types/models.js";
import {
  agruparPorAlmacen,
  filtrarPorAlmacen,
  filtrarPorSku,
  ordenarPorSku,
} from "./utils/collections.js";
import { buscarPorSku, buscarSkuBinario } from "./utils/search.js";
import {
  calcularPromedio,
  contarPorCategoria,
  encontrarMaximo,
  encontrarMinimo,
  sumar,
} from "./utils/transformations.js";
import { esFechaIso, validarInventario } from "./utils/validations.js";

const registros: InventoryRecord[] = [
  {
    sku: "SKU-003",
    warehouse: "Zaragoza",
    systemQuantity: 15,
    physicalCount: 14,
    unit: "unidades",
    systemRecordedAt: null,
    physicalCountedAt: null,
  },
  {
    sku: "SKU-001",
    warehouse: "Los Ángeles",
    systemQuantity: 10,
    physicalCount: 9,
    unit: "unidades",
    systemRecordedAt: null,
    physicalCountedAt: null,
  },
  {
    sku: "SKU-002",
    warehouse: "Zaragoza",
    systemQuantity: 20,
    physicalCount: null,
    unit: "unidades",
    systemRecordedAt: null,
    physicalCountedAt: null,
  },
];

const registrosZaragoza = filtrarPorAlmacen(registros, "Zaragoza");
const registrosOrdenados = ordenarPorSku(registros, "ascendente");
const registrosOrdenadosDescendente = ordenarPorSku(registros, "descendente");
const resultadoLineal = buscarPorSku(registros, "SKU-002");
const indiceBinario = buscarSkuBinario(registrosOrdenados, "SKU-002");

const cantidadesFisicas = registros
  .map((registro) => registro.physicalCount)
  .filter((cantidad): cantidad is number => cantidad !== null);

console.log("Registros ficticios de Zaragoza:", registrosZaragoza);
console.log("Resultado búsqueda lineal:", resultadoLineal);
console.log("Índice búsqueda binaria:", indiceBinario);
console.log("Suma de conteos físicos conocidos:", sumar(cantidadesFisicas));
console.log("Promedio de conteos físicos conocidos:", calcularPromedio(cantidadesFisicas));
console.log("Máximo de conteos físicos conocidos:", encontrarMaximo(cantidadesFisicas));
console.log("Mínimo de conteos físicos conocidos:", encontrarMinimo(cantidadesFisicas));
console.log("Primer SKU original tras ordenar:", registros[0].sku);
console.log("Primer SKU ordenado descendente:", registrosOrdenadosDescendente[0].sku);
console.log("Filtro exacto de SKU:", filtrarPorSku(registros, "SKU-002").length);
console.log("Coincidencia con mayúsculas distintas:", filtrarPorSku(registros, "sku-002").length);
console.log("Conteo por categoría vacío:", contarPorCategoria([], (registro: InventoryRecord) => registro.warehouse).size);
console.log("Conteo por almacén:", contarPorCategoria(registros, (registro) => registro.warehouse));
console.log("Grupos por almacén:", agruparPorAlmacen(registros));
console.log("Validación del primer registro:", validarInventario(registros[0]));

console.log("--- Casos extremos ---");
console.log("Filtro con lista vacía:", filtrarPorAlmacen([], "Zaragoza"));
console.log("Búsqueda lineal inexistente:", buscarPorSku([], "NO-EXISTE"));
console.log("Búsqueda binaria inexistente:", buscarSkuBinario([], "NO-EXISTE"));
console.log("Suma sin valores:", sumar([]));
console.log("Promedio sin valores:", calcularPromedio([]));
console.log("Máximo sin valores:", encontrarMaximo([]));
console.log("Mínimo sin valores:", encontrarMinimo([]));
console.log("Duplicados con búsqueda binaria:", buscarSkuBinario([
  registros[1],
  { ...registros[1], sku: "SKU-002" },
  registros[2],
], "SKU-002") >= 0);

const registroInvalido: InventoryRecord = {
  sku: "",
  warehouse: "Zaragoza",
  systemQuantity: Number.NaN,
  physicalCount: Number.POSITIVE_INFINITY,
  unit: null,
  systemRecordedAt: "fecha-imposible",
  physicalCountedAt: null,
};

console.log("Validación con datos inválidos:", validarInventario(registroInvalido));

const registroConCeroYNegativo: InventoryRecord = {
  sku: "  SKU-NEGATIVO  ",
  warehouse: "Los Ángeles",
  systemQuantity: -3,
  physicalCount: 0,
  unit: null,
  systemRecordedAt: "2026-12-21",
  physicalCountedAt: "2026-02-30",
};

console.log("Agregaciones con cero, negativo y valores no finitos:", {
  suma: sumar([0, -3, 5, Number.NaN, Number.POSITIVE_INFINITY]),
  promedio: calcularPromedio([0, -3, 5, Number.NaN]),
  maximo: encontrarMaximo([0, -3, 5, Number.POSITIVE_INFINITY]),
  minimo: encontrarMinimo([0, -3, 5, Number.NaN]),
});
console.log("Validación de SKU con espacios:", validarInventario(registroConCeroYNegativo));
console.log("Fechas específicas:", {
  valida: esFechaIso("2026-12-21"),
  validaConHora: esFechaIso("2026-12-21T10:30:00Z"),
  diaImposible: esFechaIso("2026-02-30"),
  diaImposibleConHora: esFechaIso("2026-02-30T10:30:00Z"),
  formatoLibre: esFechaIso("21/12/2026"),
});
