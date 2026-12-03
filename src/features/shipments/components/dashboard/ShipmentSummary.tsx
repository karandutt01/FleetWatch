interface ShipmentSummaryProps {
  totalShipments: number
  inTransitShipments: number
  deliveredShipments: number
  atRisk: number
  delayedShipments: number
}

const ShipmentsSummary = ({ totalShipments, inTransitShipments, deliveredShipments, atRisk, delayedShipments }: ShipmentSummaryProps) => {

  return (
    <>
      <div>ShipmentsSUmmary</div>
      <div>
        <div>Total Shipments: {totalShipments}</div>
        <div>In Transit: {inTransitShipments}</div>
        <div>Delivered: {deliveredShipments}</div>
        <div>At Risk: {atRisk}</div>
        <div>Delayed: {delayedShipments}</div>
      </div>
    </>
  )

}

export default ShipmentsSummary;