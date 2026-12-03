import { X } from "lucide-react";
import type { ShipmentDetails } from "../../types/shipment-details.types";
import type { ShipmentException } from "../../types/shipment-exception.types";
import { useState } from "react";

interface ShipmentDetailsDrawerProps {
  shipmentDetails: ShipmentDetails | null;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
  onUpdateExceptionStatus: (status: ShipmentException['status']) => Promise<void>
}

const ShipmentDetailsDrawer = ({
  shipmentDetails,
  isLoading,
  error,
  onClose,
  onUpdateExceptionStatus
}: ShipmentDetailsDrawerProps) => {

  //Prevent multiple submissions and show progress
  const [isUpdating, setIsUpdating] = useState(false);

  // Display an error if the status update fails
  const [updateError, setUpdateError] = useState<string | null>(null);


  const handleAcknowledgeException = async () => {
    if (isUpdating) return;

    try {
      setIsUpdating(true);
      setUpdateError(null);

      await onUpdateExceptionStatus("ACKNOWLEDGED");
    } catch (error) {
      setUpdateError(error instanceof Error ? error.message : "Failed to acknowledge exception.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleResolveException = async () => {
    if (isUpdating) return;

    try {
      setIsUpdating(true);
      setUpdateError(null);

      await onUpdateExceptionStatus("RESOLVED");
    } catch (error) {
      setUpdateError(
        error instanceof Error
          ? error.message
          : "Failed to resolve exception."
      );
    } finally {
      setIsUpdating(false);
    }
  };



  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shipment details"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/40"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="shipment-drawer-title"
        className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-gray-200 p-5">
          <h2
            id="shipment-drawer-title"
            className="text-lg font-semibold text-gray-900"
          >
            Shipment Details
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5">
          {isLoading && (
            <p className="text-sm text-gray-500">
              Loading shipment details...
            </p>
          )}

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          {!isLoading && !error && shipmentDetails && (
            <div className="space-y-6">
              <section>
                <h3 className="mb-3 font-semibold text-gray-900">Shipment Overview</h3>
                <p>Shipment ID: {shipmentDetails.shipment.id}</p>
                <p>Tracking Number:{shipmentDetails.shipment.trackingNumber}</p>
                <p>Status: {shipmentDetails.shipment.status}</p>
                <p>Priority: {shipmentDetails.shipment.priority}</p>
              </section>

              <section>
                <h3 className="mb-3 font-semibold text-gray-900">Route Details</h3>
                <p>Origin: {shipmentDetails.origin?.city ?? "Unknown"}</p>
                <p>Destination:{shipmentDetails.destination?.city ?? "Unknown"}</p>
                <p>Carrier: {shipmentDetails.carrier?.name ?? "Unknown"}</p>
              </section>

              <section>
                <h3 className="mb-3 font-semibold text-gray-900">Exception Details</h3>
                {shipmentDetails.exception ? (
                  <>
                    <p>Reason: {shipmentDetails.exception.reason}</p>
                    <p>Status: {shipmentDetails.exception.status}</p>
                    <p>{shipmentDetails.exception.description}</p>

                    {shipmentDetails.exception.status === "OPEN" && (
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={handleAcknowledgeException}
                        className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isUpdating ? "Updating..." : "Acknowledge Exception"}
                      </button>
                    )}

                    {shipmentDetails.exception.status === "ACKNOWLEDGED" && (
                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={handleResolveException}
                        className="mt-3 rounded-lg bg-green-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isUpdating ? "Updating..." : "Resolve Exception"}
                      </button>
                    )}

                    {shipmentDetails.exception.status === "RESOLVED" && (
                      <p className="mt-3 text-sm font-medium text-green-700">
                        This exception has been resolved.
                      </p>
                    )}

                    {updateError && (
                      <p role="alert" className="mt-2 text-sm text-red-600">
                        {updateError}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-gray-500">
                    No exception reported for this shipment.
                  </p>
                )}
              </section>

              <section>
                <h3 className="mb-3 font-semibold text-gray-900">
                  Shipment Timeline
                </h3>

                {shipmentDetails.events.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No shipment events available.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {shipmentDetails.events.map((event) => (
                      <div key={event.id} className="border-l-2 border-blue-200 pl-4">
                        <p className="font-medium text-gray-900">{event.title}</p>
                        <p className="text-sm text-gray-600">{event.description}</p>
                        <p className="mt-1 text-xs text-gray-400">
                          {new Date(event.timestamp).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default ShipmentDetailsDrawer;