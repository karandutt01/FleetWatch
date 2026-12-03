import { useEffect, useState } from "react";
import type { ShipmentDetails } from "../types/shipment-details.types";
import { getShipmentDetailsById, updateExceptionStatus } from "../services/shipments.service";
import type { ShipmentException } from "../types/shipment-exception.types";


export const useShipmentDetails = (shipmentId: string | null) => {

  const [shipmentDetails, setShipmentDetails] = useState<ShipmentDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {

    if (!shipmentId) {
      setShipmentDetails(null);
      setError(null);
      setIsLoading(false);
      return;
    }

    let isActive = true;

    const fetchShipmentDetails = async () => {

      try {
        setIsLoading(true);
        setError(null);
        setShipmentDetails(null);

        const data = await getShipmentDetailsById(shipmentId);

        if (isActive) {
          if (!data) {
            setError("Shipment not found.");
          } else {
            setShipmentDetails(data);
          }
        }
      } catch (error) {
        if (isActive) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to fetch shipment details."
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchShipmentDetails();

    return () => {
      isActive = false;
    };

  }, [shipmentId])


  const handleUpdateExceptionStatus = async (status: ShipmentException['status']) => {
    if (!shipmentDetails?.exception) {
      return;
    }

    const updateException = await updateExceptionStatus(shipmentDetails.exception.id, status)
    if (!updateException) {
      throw new Error("Exception not found. Unable to update status.");
    }

    setShipmentDetails((prevDetails) => {

      if (!prevDetails) {
        return prevDetails;
      }

      return {
        ...prevDetails,
        exception: updateException
      }
    })
  }

  return {
    shipmentDetails,
    isLoading,
    error,
    handleUpdateExceptionStatus,
  };

}

export default useShipmentDetails;