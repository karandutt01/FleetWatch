import type { ShipmentException } from "../types/shipment-exception.types";
import type { Shipment } from "../types/shipment.type";

export function getShipmentSummary(shipments: Shipment[], exceptions: ShipmentException[]) {

  const totalShipments = shipments.length;
  const inTransitShipments = shipments.reduce((acc, shipment) => {
    return shipment.status === "IN_TRANSIT" ? acc + 1 : acc
  }, 0);

  const delayedShipments = shipments.reduce((acc, shipment) => {
    return shipment.status === "DELAYED" ? acc + 1 : acc
  }, 0);

  const deliveredShipments = shipments.reduce((acc, shipment) => {
    return shipment.status === "DELIVERED" ? acc + 1 : acc
  }, 0);


  const exceptionsById = new Map<string, ShipmentException>();

  for (const exception of exceptions) {
    exceptionsById.set(exception.id, exception);
  }

  let atRisk = 0;
  for (let shipment of shipments) {
    const exception = shipment.exceptionId ? exceptionsById.get(shipment.exceptionId) : null

    if (
      shipment.status !== "DELIVERED" && (shipment.priority === "HIGH" || shipment.priority === "CRITICAL") &&
      exception && (exception.status === "OPEN" || exception.status === "ACKNOWLEDGED")
    ) {
      atRisk++;
    }
  }

  return {
    totalShipments,
    inTransitShipments,
    deliveredShipments,
    atRisk,
    delayedShipments,
  };
}