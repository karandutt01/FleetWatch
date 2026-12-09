import { useState, useEffect, useCallback } from 'react';
import { getShipmentsList } from '../services/shipments.service';
import type { ShipmentListItem } from '../types/shipmentList.types';

const useShipments = () => {

  const [shipments, setShipments] = useState<ShipmentListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  const fetchShipments = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getShipmentsList();
      setShipments(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to fetch shipments."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchShipments();
  }, [fetchShipments]);


  const updateShipment = (shipmentId: string, updatedFields: Partial<ShipmentListItem>) => {
    setShipments((prevShipments) =>
      prevShipments.map((shipment) =>
        shipment.id === shipmentId ? { ...shipment, ...updatedFields } : shipment
      )
    )
  }

  return {
    shipments,
    isLoading,
    error,
    refetch: fetchShipments,
    updateShipment
  }
}

export default useShipments;