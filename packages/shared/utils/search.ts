import type { InventoryRecord } from "../types/models.js";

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
