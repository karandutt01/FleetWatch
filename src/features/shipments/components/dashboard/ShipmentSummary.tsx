import {
  Package,
  Truck,
  AlertTriangle,
  Clock,
} from "lucide-react";

interface ShipmentSummaryProps {
  totalShipments: number
  inTransitShipments: number
  atRisk: number
  delayedShipments: number
}

const ShipmentsSummary = ({ totalShipments, inTransitShipments, atRisk, delayedShipments }: ShipmentSummaryProps) => {

  const summaryCards = [
    {
      title: "Total Shipments",
      value: totalShipments,
      icon: Package,
      iconStyle: "bg-blue-100 text-blue-600",
    },
    {
      title: "In Transit",
      value: inTransitShipments,
      icon: Truck,
      iconStyle: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "At Risk",
      value: atRisk,
      icon: AlertTriangle,
      iconStyle: "bg-orange-100 text-orange-600",
    },
    {
      title: "Delayed",
      value: delayedShipments,
      icon: Clock,
      iconStyle: "bg-red-100 text-red-600",
    },
  ]


  return (
    <>
      <section aria-label="Shipment summary">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">
                    {card.title}
                  </p>

                  <div
                    className={`rounded-lg p-2 ${card.iconStyle}`}
                    aria-hidden="true"
                  >
                    <Icon size={20} />
                  </div>
                </div>

                <p className="mt-4 text-3xl font-bold text-gray-900">
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  )

}

export default ShipmentsSummary;