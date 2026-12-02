import type { Shipment } from "../types/shipment.type";
import { shipmentData } from "../data/shipment";
import type { Carrier } from "../types/carrier.types";
import { carriers } from "../data/carrier";
import type { Location } from "../types/location.types";
import { locations } from "../data/location";
import type { ShipmentException } from "../types/shipment-exception.types";
import { exceptions } from "../data/exception";
import { shipmentEvents } from "../data/shipment-events";
import type { ShipmentEvent } from "../types/shipment-event.types";


export async function getShipments(): Promise<Shipment[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return shipmentData;
}

export async function getShipmentById(shipmentId: string): Promise<Shipment | null> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const shipment = shipmentData.find((shipment: Shipment) => shipment.id == shipmentId);
  return shipment ?? null;
}

export async function getCarrierById(carrierId: String | null): Promise<Carrier | null> {
  const carrier = carriers.find((carrier) => carrier.id == carrierId);
  return carrier ?? null;
}

export async function getLocationById(locationId: String | number): Promise<Location | null> {

  const location = locations.find((location) => location.id == locationId);
  return location ?? null;
}

export async function getExceptionById(exceptionId: string): Promise<ShipmentException | null> {
  const exception = exceptions.find((item) => item.id === exceptionId);
  return exception ?? null;
}

export async function getShipmentEvents(shipmentId: String): Promise<ShipmentEvent[]> {
  const events = shipmentEvents.filter((event) => event.id == shipmentId)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  return events;
}