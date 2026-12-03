import { useState, useEffect } from 'react';
import { getShipmentsList } from '../services/shipments.service';
import type { ShipmentListItem } from '../types/shipmentList.types';

const useShipments = () => {

  const [shipments, setShipments] = useState<ShipmentListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    const fetchShipments = async () => {
      try {

        setIsLoading(true);
        setError(null);
        const data = await getShipmentsList();
        setShipments(data)


      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to fetch shipments");


      } finally {
        setIsLoading(false)
      }
    }

    fetchShipments()

  }, [])

  return {
    shipments,
    isLoading,
    error
  }
}

export default useShipments;