import type { Carrier } from "./carrier.types";
import type { Location } from "./location.types";
import type { ShipmentEvent } from "./shipment-event.types";
import type { ShipmentException } from "./shipment-exception.types";
import type { Shipment } from "./shipment.type";

export interface ShipmentDetails {
  shipment: Shipment
  carrier: Carrier | null
  origin: Location | null
  destination: Location | null
  exception: ShipmentException | null
  events: ShipmentEvent[]
}