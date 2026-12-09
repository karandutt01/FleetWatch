export type ShipmentStatus = "IN_TRANSIT" | "DELIVERED" | "DELAYED";
export interface ShipmentUpdatedEvent {
  type: "SHIPMENT_UPDATED",
  payload: {
    shipmentId: string;
    status: ShipmentStatus;
    updatedAt: string;
  }
}