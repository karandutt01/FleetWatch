# FleetWatch – Shipment Risk Monitoring Dashboard

## 1. Project Overview

FleetWatch is a shipment monitoring dashboard designed for logistics operations coordinators.

It helps users monitor shipment statuses, identify delivery risks, investigate operational exceptions, and track shipment activity.

## 2. Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Vitest and React Testing Library (planned)

## 3. Project Structure

```text
src/
├── features/
│   └── shipments/
│       ├── components/
│       ├── types/
│       ├── data/
│       ├── services/
│       ├── hooks/
│       └── utils/
├── App.tsx
├── main.tsx
└── index.css
```

## 4. Data Models

The application currently uses five main entities:

- **Shipment:** Core shipment information, delivery status, priority, and references to related records.
- **Carrier:** Delivery carrier information.
- **Location:** Shipment origin and destination details.
- **ShipmentException:** Operational issues associated with shipments.
- **ShipmentEvent:** Timeline events representing shipment activities.

Related entities are referenced using IDs rather than duplicating complete objects inside shipment records.

## 5. Mock Data

The application currently uses local TypeScript mock datasets:

- 12 shipment records
- 4 carrier records
- 5 location records
- 3 shipment exception records
- 25 shipment timeline events

## 6. Architecture Decisions

- Feature-based folder organization to keep shipment-related code together.
- TypeScript interfaces for entity structures and type aliases for union types.
- Separate mock data files for individual entities.
- A service layer to separate data access from UI components.
- Asynchronous service methods to support simulated loading behavior and prepare for future API integration.

---

*This README will be updated as development progresses.*