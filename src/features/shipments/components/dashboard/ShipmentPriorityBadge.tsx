import type { Priority } from "../../types/shipment.type";

interface ShipmentPriorityBadgeProps {
  priority: Priority;
}

const priorityStyles: Record<Priority, string> = {
  LOW: "bg-gray-100 text-gray-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  HIGH: "bg-orange-100 text-orange-700",
  CRITICAL: "bg-red-100 text-red-700",
};

const ShipmentPriorityBadge = ({
  priority,
}: ShipmentPriorityBadgeProps) => {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${priorityStyles[priority]}`}
    >
      {priority}
    </span>
  );
};

export default ShipmentPriorityBadge;