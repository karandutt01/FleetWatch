import type { ShipmentStatus } from "./shipment.type";

export interface ShipmentUpdatedEvent {
  type: "SHIPMENT_UPDATED",
  payload: {
    shipmentId: string;
    status: ShipmentStatus;
    updatedAt: string;
  }
}