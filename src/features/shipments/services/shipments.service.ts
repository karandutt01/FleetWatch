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
import type { ShipmentDetails } from "../types/shipment-details.types";
import type { ShipmentListItem } from "../types/shipmentList.types";


export async function getShipments(): Promise<Shipment[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return shipmentData;
}

export async function getShipmentById(shipmentId: string): Promise<Shipment | null> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const shipment = shipmentData.find((shipment: Shipment) => shipment.id === shipmentId);
  return shipment ?? null;
}

export async function getCarrierById(carrierId: string): Promise<Carrier | null> {
  const carrier = carriers.find((carrier) => carrier.id === carrierId);
  return carrier ?? null;
}

export async function getLocationById(locationId: string): Promise<Location | null> {

  const location = locations.find((location) => location.id === locationId);
  return location ?? null;
}

export async function getExceptionById(exceptionId: string): Promise<ShipmentException | null> {
  const exception = exceptions.find((item) => item.id === exceptionId);
  return exception ?? null;
}

export async function getShipmentEvents(shipmentId: string): Promise<ShipmentEvent[]> {
  const events = shipmentEvents.filter((event) => event.shipmentId === shipmentId)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  return events;
}

export async function getShipmentDetailsById(shipmentId: string): Promise<ShipmentDetails | null> {

  const shipment = await getShipmentById(shipmentId);

  if (!shipment) {
    return null;
  }

  const [carrier, origin, destination, exception, events] = await Promise.all([
    getCarrierById(shipment?.carrierId),
    getLocationById(shipment?.originId),
    getLocationById(shipment?.destinationId),
    shipment?.exceptionId ? getExceptionById(shipment?.exceptionId) : Promise.resolve(null),
    getShipmentEvents(shipment?.id)
  ])


  return {
    shipment,
    carrier,
    origin,
    destination,
    exception,
    events,
  };
}

export async function getShipmentsList(): Promise<ShipmentListItem[]> {
  const shipments = await getShipments();

  const carrierMap = new Map<string, Carrier>(
    carriers.map((carrier) => [carrier.id, carrier])
  );

  const locationMap = new Map<string, Location>(
    locations.map((location) => [location.id, location])
  );

  const shipmentsList = shipments.map((shipment) => {
    return {
      ...shipment,
      carrier: carrierMap.get(shipment.carrierId) ?? null,
      destination: locationMap.get(shipment.destinationId) ?? null,
    };
  });

  return shipmentsList;
}

export async function updateExceptionStatus(exceptionId: string, status: ShipmentException["status"]): Promise<ShipmentException | null> {

  const exceptionIndex = exceptions.findIndex((item: ShipmentException) => item.id == exceptionId);

  if (exceptionIndex === -1) {
    return null;
  }

  const updatedException = {
    ...exceptions[exceptionIndex],
    status,
    updatedAt: new Date().toISOString(),
  };

  exceptions[exceptionIndex] = updatedException;

  return updatedException;
}