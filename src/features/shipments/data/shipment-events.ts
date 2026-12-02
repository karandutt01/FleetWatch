import type { ShipmentEvent } from "../types/shipment-event.types";

export const shipmentEvents: ShipmentEvent[] = [
  // SHIP-101
  {
    id: "EVT-101",
    shipmentId: "SHIP-101",
    title: "Shipment picked up",
    description: "Shipment collected by BlueDart.",
    timestamp: "2026-12-02T07:00:00Z",
  },
  {
    id: "EVT-102",
    shipmentId: "SHIP-101",
    title: "Customs clearance delay",
    description: "Shipment reported an issue during customs clearance.",
    timestamp: "2026-12-02T08:00:00Z",
  },

  // SHIP-102
  {
    id: "EVT-103",
    shipmentId: "SHIP-102",
    title: "Shipment picked up",
    description: "Shipment collected by Delhivery.",
    timestamp: "2026-12-02T07:30:00Z",
  },
  {
    id: "EVT-104",
    shipmentId: "SHIP-102",
    title: "Weather disruption reported",
    description: "Severe weather disrupted the delivery route.",
    timestamp: "2026-12-02T08:45:00Z",
  },
  {
    id: "EVT-105",
    shipmentId: "SHIP-102",
    title: "Exception acknowledged",
    description: "Operations coordinator acknowledged the weather disruption.",
    timestamp: "2026-12-02T09:15:00Z",
  },

  // SHIP-103
  {
    id: "EVT-106",
    shipmentId: "SHIP-103",
    title: "Shipment picked up",
    description: "Shipment collected by DHL.",
    timestamp: "2026-12-02T06:30:00Z",
  },
  {
    id: "EVT-107",
    shipmentId: "SHIP-103",
    title: "Shipment in transit",
    description: "Shipment departed the origin facility.",
    timestamp: "2026-12-02T07:45:00Z",
  },

  // SHIP-104
  {
    id: "EVT-108",
    shipmentId: "SHIP-104",
    title: "Shipment picked up",
    description: "Shipment collected by FedEx.",
    timestamp: "2026-12-02T08:00:00Z",
  },
  {
    id: "EVT-109",
    shipmentId: "SHIP-104",
    title: "Shipment delivered",
    description: "Shipment successfully delivered to the destination.",
    timestamp: "2026-12-02T10:45:00Z",
  },

  // SHIP-105
  {
    id: "EVT-110",
    shipmentId: "SHIP-105",
    title: "Shipment picked up",
    description: "Shipment collected by BlueDart.",
    timestamp: "2026-12-02T08:00:00Z",
  },
  {
    id: "EVT-111",
    shipmentId: "SHIP-105",
    title: "Address issue reported",
    description: "Carrier could not verify the delivery address.",
    timestamp: "2026-12-02T09:30:00Z",
  },

  // SHIP-106
  {
    id: "EVT-112",
    shipmentId: "SHIP-106",
    title: "Shipment picked up",
    description: "Shipment collected by Delhivery.",
    timestamp: "2026-12-02T08:30:00Z",
  },
  {
    id: "EVT-113",
    shipmentId: "SHIP-106",
    title: "Shipment delayed",
    description: "Shipment experienced a delay during transit.",
    timestamp: "2026-12-02T10:00:00Z",
  },

  // SHIP-107
  {
    id: "EVT-114",
    shipmentId: "SHIP-107",
    title: "Shipment picked up",
    description: "Shipment collected by DHL.",
    timestamp: "2026-12-02T09:30:00Z",
  },
  {
    id: "EVT-115",
    shipmentId: "SHIP-107",
    title: "Shipment in transit",
    description: "Shipment departed the origin facility.",
    timestamp: "2026-12-02T10:15:00Z",
  },

  // SHIP-108
  {
    id: "EVT-116",
    shipmentId: "SHIP-108",
    title: "Shipment picked up",
    description: "Shipment collected by FedEx.",
    timestamp: "2026-12-02T08:00:00Z",
  },
  {
    id: "EVT-117",
    shipmentId: "SHIP-108",
    title: "Shipment delivered",
    description: "Shipment successfully delivered to the destination.",
    timestamp: "2026-12-02T11:40:00Z",
  },

  // SHIP-109
  {
    id: "EVT-118",
    shipmentId: "SHIP-109",
    title: "Shipment picked up",
    description: "Shipment collected by BlueDart.",
    timestamp: "2026-12-02T08:45:00Z",
  },
  {
    id: "EVT-119",
    shipmentId: "SHIP-109",
    title: "Shipment in transit",
    description: "Shipment departed the origin facility.",
    timestamp: "2026-12-02T10:30:00Z",
  },

  // SHIP-110
  {
    id: "EVT-120",
    shipmentId: "SHIP-110",
    title: "Shipment picked up",
    description: "Shipment collected by Delhivery.",
    timestamp: "2026-12-02T08:00:00Z",
  },
  {
    id: "EVT-121",
    shipmentId: "SHIP-110",
    title: "Shipment delayed",
    description: "Shipment experienced a delay during transit.",
    timestamp: "2026-12-02T11:00:00Z",
  },

  // SHIP-111
  {
    id: "EVT-122",
    shipmentId: "SHIP-111",
    title: "Shipment picked up",
    description: "Shipment collected by DHL.",
    timestamp: "2026-12-02T08:00:00Z",
  },
  {
    id: "EVT-123",
    shipmentId: "SHIP-111",
    title: "Shipment delivered",
    description: "Shipment successfully delivered to the destination.",
    timestamp: "2026-12-02T12:50:00Z",
  },

  // SHIP-112
  {
    id: "EVT-124",
    shipmentId: "SHIP-112",
    title: "Shipment picked up",
    description: "Shipment collected by FedEx.",
    timestamp: "2026-12-02T09:00:00Z",
  },
  {
    id: "EVT-125",
    shipmentId: "SHIP-112",
    title: "Shipment in transit",
    description: "Shipment departed the origin facility.",
    timestamp: "2026-12-02T11:30:00Z",
  },
];