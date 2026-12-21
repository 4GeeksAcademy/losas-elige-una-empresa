import type { InventoryRecord } from "./types/models.js";
import {
  agruparPorAlmacen,
  buscarPorSku,
  buscarSkuBinario,
  filtrarPorAlmacen,
  filtrarPorSku,
  ordenarPorSku,
} from "./utils/collections.js";
import {
  calcularPromedio,
  contar,
  contarPorCategoria,
  encontrarMaximo,
  encontrarMinimo,
  sumar,
} from "./utils/transformations.js";
import { esFechaIso, validarInventario } from "./utils/validations.js";

const trackFlowDemo = {
  agruparPorAlmacen,
  buscarPorSku,
  buscarSkuBinario,
  calcularPromedio,
  contar,
  contarPorCategoria,
  encontrarMaximo,
  encontrarMinimo,
  esFechaIso,
  filtrarPorAlmacen,
  filtrarPorSku,
  ordenarPorSku,
  sumar,
  validarInventario,
};

(globalThis as typeof globalThis & { TrackFlowDemo: typeof trackFlowDemo }).TrackFlowDemo = trackFlowDemo;

export type BrowserInventoryRecord = InventoryRecord;
