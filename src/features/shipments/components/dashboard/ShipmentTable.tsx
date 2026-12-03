import type { ShipmentListItem } from "../../types/shipmentList.types";
import ShipmentPriorityBadge from "./ShipmentPriorityBadge";
import ShipmentStatusBadge from "./ShipmentStatusBadge";

interface ShipmentTableProps {
  shipments: ShipmentListItem[];
  onViewDetails: (shipmentId: string) => void;
}

const ShipmentTable = ({ shipments, onViewDetails }: ShipmentTableProps) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <header className="my-3">
        <h1 className="text-2xl font-bold text-gray-900">
          All Shipments: {shipments.length}
        </h1>
      </header>
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-5 py-4 font-medium">Shipment ID</th>
            <th className="px-5 py-4 font-medium">Destination</th>
            <th className="px-5 py-4 font-medium">Carrier</th>
            <th className="px-5 py-4 font-medium">ETA</th>
            <th className="px-5 py-4 font-medium">Status</th>
            <th className="px-5 py-4 font-medium">Priority</th>
            <th className="px-5 py-4 font-medium">Action</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {shipments.length === 0 ? (
            <tr>
              <td
                colSpan={7}
                className="px-5 py-12 text-center text-gray-500"
              >
                No shipments match your search.
              </td>
            </tr>
          ) : (
            shipments.map((shipment) => (
              <tr key={shipment.id}>
                <td className="px-5 py-4 font-medium text-gray-900">
                  {shipment.id}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {shipment.destination?.city ?? "Unknown"}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {shipment.carrier?.name ?? "Unknown"}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {new Date(shipment.estimatedDelivery).toLocaleString()}
                </td>

                <td className="px-5 py-4">
                  <ShipmentStatusBadge status={shipment.status} />
                </td>

                <td className="px-5 py-4">
                  <ShipmentPriorityBadge priority={shipment.priority} />
                </td>

                <td className="px-5 py-4">
                  <button
                    type="button"
                    className="font-medium text-blue-600 hover:text-blue-800"
                    onClick={() => onViewDetails(shipment.id)}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ShipmentTable;