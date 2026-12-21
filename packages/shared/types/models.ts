export type WarehouseName = "Los Ángeles" | "Zaragoza";

export interface Warehouse {
  name: WarehouseName;
}

export interface InventoryRecord {
  sku: string;
  warehouse: WarehouseName;
  systemQuantity: number | null;
  physicalCount: number | null;
  unit: string | null;
  systemRecordedAt: string | null;
  physicalCountedAt: string | null;
}

export interface Product {
  sku: string;
}

export interface Customer {
  id: string;
  name: string;
  type: "brand" | "recipient";
}

export interface OrderItem {
  sku: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  warehouse: WarehouseName;
  items: OrderItem[];
}

export interface Carrier {
  id: string;
  name: string;
}

export interface Shipment {
  id: string;
  orderId: string;
  carrierId: string | null;
  destination: string;
  weight: number | null;
  urgency: string | null;
  status: string | null;
}

export interface ReturnRecord {
  id: string;
  orderId: string;
  sku: string;
  reason: string | null;
  status: string | null;
}