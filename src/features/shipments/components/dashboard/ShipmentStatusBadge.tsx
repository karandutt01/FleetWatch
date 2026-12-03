import type { ShipmentStatus } from "../../types/shipment.type";

interface ShipmentStatusBadgeProps {
  status: ShipmentStatus;
}

const statusStyles: Record<ShipmentStatus, string> = {
  IN_TRANSIT: "bg-blue-100 text-blue-700",
  DELAYED: "bg-red-100 text-red-700",
  DELIVERED: "bg-green-100 text-green-700",
};

const statusLabels: Record<ShipmentStatus, string> = {
  IN_TRANSIT: "In Transit",
  DELAYED: "Delayed",
  DELIVERED: "Delivered",
};

const ShipmentStatusBadge = ({ status }: ShipmentStatusBadgeProps) => {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
};

export default ShipmentStatusBadge;