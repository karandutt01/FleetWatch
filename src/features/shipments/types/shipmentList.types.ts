import type { Shipment } from "./shipment.type";
import type { Carrier } from "./carrier.types";
import type { Location } from "./location.types";

export interface ShipmentListItem extends Shipment {
  carrier: Carrier | null;
  destination: Location | null;
}