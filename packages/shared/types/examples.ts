import type { InventoryRecord, Warehouse } from "./models.js";

export const exampleWarehouse: Warehouse = {
  name: "Zaragoza",
};

export const exampleInventoryRecord: InventoryRecord = {
  sku: "EJEMPLO-001",
  warehouse: "Zaragoza",
  systemQuantity: 10,
  physicalCount: 9,
  unit: "unidades",
  systemRecordedAt: null,
  physicalCountedAt: null,
};