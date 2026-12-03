import useShipments from "../../hooks/useShipments"
import { shipmentData } from "../../data/shipment";
import { exceptions } from "../../data/exception";
import { getShipmentSummary } from "../../utils/shipment-summary";
import ShipmentsSummary from '../dashboard/ShipmentSummary'


const Dashboard = () => {

  const { shipments, isLoading, error } = useShipments();
  const {
    totalShipments,
    inTransitShipments,
    deliveredShipments,
    atRisk,
    delayedShipments
  } = getShipmentSummary(shipmentData, exceptions)

  if (isLoading) {
    return <div>Loading shipments...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (shipments.length === 0) {
    return <div>No shipments found.</div>;
  }




  return (
    <>
      <div>
        <ShipmentsSummary
          totalShipments={totalShipments}
          inTransitShipments={inTransitShipments}
          deliveredShipments={deliveredShipments}
          atRisk={atRisk}
          delayedShipments={delayedShipments}
        />
      </div>
    </>
  )
}

export default Dashboard;