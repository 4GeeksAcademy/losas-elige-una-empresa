import type { InventoryRecord } from "../types/models.js";

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export function esFechaIso(fecha: string): boolean {
  const formatoCompleto = /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:?\d{2})?)?$/;

  if (!formatoCompleto.test(fecha) || Number.isNaN(Date.parse(fecha))) {
    return false;
  }

  const [year, month, day] = fecha.slice(0, 10).split("-").map(Number);
  const fechaCalendario = new Date(Date.UTC(year, month - 1, day));

  return fechaCalendario.getUTCFullYear() === year &&
    fechaCalendario.getUTCMonth() === month - 1 &&
    fechaCalendario.getUTCDate() === day;
}

export function validarInventario(registro: InventoryRecord): ValidationResult {
  const errors: string[] = [];

  if (registro.sku.trim().length === 0) {
    errors.push("El SKU no puede estar vacío.");
  }

  if (
    registro.warehouse !== "Los Ángeles" &&
    registro.warehouse !== "Zaragoza"
  ) {
    errors.push("El almacén no es válido.");
  }

  if (
    registro.systemQuantity !== null &&
    (!Number.isFinite(registro.systemQuantity))
  ) {
    errors.push("La cantidad registrada debe ser un número finito o desconocida.");
  }

  if (
    registro.physicalCount !== null &&
    (!Number.isFinite(registro.physicalCount))
  ) {
    errors.push("El conteo físico debe ser un número finito o desconocido.");
  }

  if (
    registro.systemRecordedAt !== null &&
    !esFechaIso(registro.systemRecordedAt)
  ) {
    errors.push("La fecha registrada no tiene un formato válido.");
  }

  if (
    registro.physicalCountedAt !== null &&
    !esFechaIso(registro.physicalCountedAt)
  ) {
    errors.push("La fecha del conteo físico no tiene un formato válido.");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
