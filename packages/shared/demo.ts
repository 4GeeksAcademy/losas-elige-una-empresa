import type { InventoryRecord } from "./types/models.js";
import {
  agruparPorAlmacen,
  buscarPorSku,
  buscarSkuBinario,
  filtrarPorAlmacen,
  ordenarPorSku,
} from "./utils/collections.js";
import {
  calcularPromedio,
  contarPorCategoria,
  sumar,
} from "./utils/transformations.js";
import { validarInventario } from "./utils/validations.js";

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
console.log("Conteo por almacén:", contarPorCategoria(registros, (registro) => registro.warehouse));
console.log("Grupos por almacén:", agruparPorAlmacen(registros));
console.log("Validación del primer registro:", validarInventario(registros[0]));
