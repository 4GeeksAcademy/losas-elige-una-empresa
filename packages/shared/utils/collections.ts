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