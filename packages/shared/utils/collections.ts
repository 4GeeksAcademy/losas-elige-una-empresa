import type { InventoryRecord, WarehouseName } from "../types/models.js";

export function filtrarPorAlmacen(
  registros: InventoryRecord[],
  almacen: WarehouseName,
): InventoryRecord[] {
  return registros.filter((registro) => registro.warehouse === almacen);
}
export function filtrarPorSku(
  registros: InventoryRecord[],
  sku: string,
): InventoryRecord[] {
  return registros.filter((registro) => registro.sku === sku);
}
export function filtrarPorAlmacenYSku(
  registros: InventoryRecord[],
  almacen: WarehouseName,
  sku: string,
): InventoryRecord[] {
  const registrosDelAlmacen = filtrarPorAlmacen(registros, almacen);
  return filtrarPorSku(registrosDelAlmacen, sku);
}
export function ordenarPorSku(
  registros: InventoryRecord[],
  direccion: "ascendente" | "descendente",
): InventoryRecord[] {
  return [...registros].sort((primero, segundo) => {
    const resultado = primero.sku.localeCompare(segundo.sku);

    return direccion === "ascendente" ? resultado : -resultado;
  });
}
export function agruparPorAlmacen(
  registros: InventoryRecord[],
): Map<WarehouseName, InventoryRecord[]> {
  const grupos = new Map<WarehouseName, InventoryRecord[]>();

  for (const registro of registros) {
    const existentes = grupos.get(registro.warehouse) ?? [];
    grupos.set(registro.warehouse, [...existentes, registro]);
  }

  return grupos;
}
export function buscarPorSku(
  registros: InventoryRecord[],
  sku: string,
): InventoryRecord | null {
  for (const registro of registros) {
    if (registro.sku === sku) {
      return registro;
    }
  }

  return null;
}
export function buscarSkuBinario(
  registros: InventoryRecord[],
  sku: string,
): number {
  let izquierda = 0;
  let derecha = registros.length - 1;

  while (izquierda <= derecha) {
    const mitad = Math.floor((izquierda + derecha) / 2);
    const resultado = registros[mitad].sku.localeCompare(sku);

    if (resultado === 0) {
      return mitad;
    }

    if (resultado < 0) {
      izquierda = mitad + 1;
    } else {
      derecha = mitad - 1;
    }
  }

  return -1;
}