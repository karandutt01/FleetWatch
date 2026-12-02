export type ShipmentStatus = "IN_TRANSIT" | "DELAYED" | "DELIVERED";
export type Priority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type ExceptionStatus = "OPEN" | "ACKNOWLEDGED" | "RESOLVED";

export interface Shipment {
  id: string;
  trackingNumber: string;
  carrierId: string;
  originId: string;
  destinationId: string;
  status: ShipmentStatus;
  priority: Priority;
  estimatedDelivery: string;
  actualDelivery?: string;
  exceptionId: string | null;
  updatedAt: string;
}