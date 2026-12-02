import type { ShipmentException } from '../types/shipment-exception.types';

export const exceptions: ShipmentException[] = [
  {
    id: "EX-101",
    shipmentId: "SHIP-101",
    reason: "CUSTOMS_DELAY",
    description: "Shipment is experiencing delays during customs clearance.",
    status: "OPEN",
    createdAt: "2026-12-02T08:00:00Z",
    updatedAt: "2026-12-02T08:30:00Z",
  },
  {
    id: "EX-102",
    shipmentId: "SHIP-102",
    reason: "WEATHER_DISRUPTION",
    description: "Severe weather conditions have disrupted the delivery route.",
    status: "ACKNOWLEDGED",
    createdAt: "2026-12-02T08:45:00Z",
    updatedAt: "2026-12-02T09:15:00Z",
  },
  {
    id: "EX-103",
    shipmentId: "SHIP-105",
    reason: "ADDRESS_ISSUE",
    description: "Delivery address could not be verified by the carrier.",
    status: "OPEN",
    createdAt: "2026-12-02T09:30:00Z",
    updatedAt: "2026-12-02T09:30:00Z",
  },
]