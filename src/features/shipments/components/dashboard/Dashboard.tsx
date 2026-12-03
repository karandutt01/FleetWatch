import useShipments from "../../hooks/useShipments"
import { exceptions } from "../../data/exception";
import { getShipmentSummary } from "../../utils/shipment-summary";
import ShipmentsSummary from '../dashboard/ShipmentSummary'
import ShipmentTable from "./ShipmentTable";
import { useState } from "react";
import { Search } from "lucide-react";
import type { Priority, ShipmentStatus } from "../../types/shipment.type";
import useShipmentDetails from "../../hooks/useShipmentDetails";
import ShipmentDetailsDrawer from "./ShipmentDetailsDrawer";
import ShipmentTableSkeleton from "./ShipmentTableSkeleton";


const Dashboard = () => {

  const { shipments, isLoading, error, refetch } = useShipments();
  const {
    totalShipments,
    inTransitShipments,
    atRisk,
    delayedShipments
  } = getShipmentSummary(shipments, exceptions);

  const [search, setSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<ShipmentStatus | "ALL">("ALL");
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'ALL'>("ALL");
  const [sort, setSort] = useState<"asc" | "desc">("asc");

  const [viewShipmentId, setViewShipmentId] = useState<string | null>(null);
  const {
    shipmentDetails,
    isLoading: isDetailsLoading,
    error: detailsError,
    handleUpdateExceptionStatus
  } = useShipmentDetails(viewShipmentId)

  // Filter shipments based on search, status, and priority
  const filteredShipments = shipments.filter((shipment) => {

    const searchTerm = search.trim().toLowerCase();

    const matchesSearch =
      shipment.id.toLowerCase().includes(searchTerm) ||
      shipment.destination?.city.toLowerCase().includes(searchTerm)

    const matchesStatus = statusFilter === "ALL" || shipment.status === statusFilter;

    const matchesPriorrity = priorityFilter === "ALL" || shipment.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriorrity;
  });


  // Determine which shipments to display based on search and filters
  const displayedShipments = search.trim() || statusFilter !== "ALL" || priorityFilter !== "ALL" ? filteredShipments : shipments;


  // Sorting Shipments by Estimated Delivery Date
  const sortShipments = [...displayedShipments].sort((a, b) => {
    const dateA = new Date(a.estimatedDelivery).getTime();
    const dateB = new Date(b.estimatedDelivery).getTime();

    return sort === "asc" ? dateA - dateB : dateB - dateA;
  })


  if (isLoading) {
    return <ShipmentTableSkeleton />;
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <h2 className="font-semibold text-red-800">
          Unable to load shipments
        </h2>

        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>

        <button
          type="button"
          onClick={refetch}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (shipments.length === 0) {
    return <div>No shipments available.</div>;
  }


  function handleViewDetails(shipmentId: string) {
    setViewShipmentId(shipmentId);
  }

  return (
    <>
      <div>
        <ShipmentsSummary
          totalShipments={totalShipments}
          inTransitShipments={inTransitShipments}
          atRisk={atRisk}
          delayedShipments={delayedShipments}
        />

        <div className="mt-8 mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              All Shipments
            </h2>

            <p className="text-sm text-gray-500">
              Showing {displayedShipments.length} of {shipments.length} shipments
            </p>
          </div>

          <div className="relative w-full sm:max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by shipment ID or destination..."
              aria-label="Search shipments by ID or destination"
              className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as ShipmentStatus | "ALL")
              }
              aria-label="Filter shipments by status"
              className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="ALL">All Status</option>
              <option value="IN_TRANSIT">In Transit</option>
              <option value="DELAYED">Delayed</option>
              <option value="DELIVERED">Delivered</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(event) =>
                setPriorityFilter(event.target.value as Priority | "ALL")
              }
              aria-label="Filter shipments by priority"
              className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="ALL">All Priorities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>

            <select
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as "asc" | "desc")
              }
              aria-label="Sort shipments by estimated delivery"
              className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="asc">ETA: Earliest First</option>
              <option value="desc">ETA: Latest First</option>
            </select>
          </div>
        </div>
        <ShipmentTable shipments={sortShipments} onViewDetails={handleViewDetails} />

        {viewShipmentId && (
          <ShipmentDetailsDrawer
            shipmentDetails={shipmentDetails}
            isLoading={isDetailsLoading}
            error={detailsError}
            onClose={() => setViewShipmentId(null)}
            onUpdateExceptionStatus={handleUpdateExceptionStatus}
          />
        )}
      </div>
    </>
  )
}

export default Dashboard;