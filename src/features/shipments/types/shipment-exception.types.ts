import type { ExceptionStatus } from "./shipment.type";

export interface ShipmentException {
  id: string;
  shipmentId: string;
  reason: string;
  description: string;
  status: ExceptionStatus;
  createdAt: string;
  updatedAt: string;
}