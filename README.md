# FleetWatch – Shipment Risk Monitoring Dashboard

A React-based shipment monitoring dashboard designed to help logistics operations coordinators monitor shipments, identify potential risks, investigate exceptions, and take action.

## 1. Problem Statement

Logistics operations teams need a centralized view of shipment activity to identify delayed shipments and investigate exceptions.

FleetWatch provides a dashboard where users can:

- Monitor shipment status and priority.
- Identify shipments that may require attention.
- Search and filter shipments.
- Sort shipments by estimated delivery time.
- View detailed shipment information and its event timeline.
- Acknowledge and resolve shipment exceptions.

The application uses mock data and simulated API calls. A production backend is not required for this implementation.

## 2. Intended User

**Primary user: Logistics Operations Coordinator**

The coordinator uses the dashboard to monitor shipment activity, identify operational risks, and investigate shipment exceptions.

## 3. Key Features

### Dashboard Overview
- Summary cards showing Total Shipments, In Transit, At Risk, and Delayed.
- Shipment table displaying shipment ID, destination, carrier, ETA, status, priority, and available actions.

### Search, Filtering and Sorting
- Search shipments by shipment ID or destination city.
- Filter shipments by status.
- Filter shipments by priority.
- Sort shipments by estimated delivery time (earliest first or latest first).

### Shipment Details
- Open a shipment details drawer.
- View shipment overview, route details, carrier information, and exception details.
- View the shipment event timeline.

### Exception Management
- Acknowledge an open exception.
- Resolve an acknowledged exception.
- Display the current exception status.
- Update the dashboard's At Risk count when an exception is resolved and no longer meets the risk criteria.

### Application States
- Loading state while shipment data is being retrieved.
- Error state with a retry action.
- Empty state when no shipment records are available.
- No-results message when search or filters return no matching shipments.

### Responsive Layout
- Responsive summary cards and dashboard controls.
- Shipment table supports horizontal scrolling on smaller screens.
- Shipment details drawer adapts to available screen width.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| TypeScript | Static typing and safer data modelling |
| Vite | Development server and build tooling |
| Tailwind CSS | Utility-first styling and responsive layouts |
| Lucide React | UI icons |

## 5. Project Architecture

The application follows a feature-oriented structure. Shipment-related functionality is grouped together to keep components, data, types, hooks, services, and utilities organized.

```text
src/
├── features/
│   └── shipments/
│       ├── components/
│       │   ├── ShipmentTable.tsx
│       │   ├── ShipmentDetailsDrawer.tsx
│       │   ├── ShipmentSummary.tsx
│       │   ├── ShipmentStatusBadge.tsx
│       │   ├── ShipmentPriorityBadge.tsx
│       │   └── ShipmentTableSkeleton.tsx
│       ├── types/
│       ├── data/
│       ├── services/
│       │   └── shipments.service.ts
│       ├── hooks/
│       │   ├── useShipments.ts
│       │   └── useShipmentDetails.ts
│       └── utils/
│           └── shipment-summary.ts
├── App.tsx
├── main.tsx
└── index.css
```

*The structure above describes the main feature organization; adjust filenames or paths if your final repository differs.*

### Architectural Responsibilities

**Components**
- Responsible for rendering the dashboard, summary cards, shipment table, badges, and details drawer.
- Reusable UI elements are separated into smaller components.

**Custom Hooks**
- `useShipments`: Retrieves shipment list data and manages loading, error, and retry states.
- `useShipmentDetails`: Retrieves individual shipment details and manages exception status updates.

**Services**
- Encapsulate data retrieval and update operations.
- Combine related shipment, carrier, location, exception, and event data for the UI.

**Types**
- Define TypeScript models for shipments, carriers, locations, exceptions, events, and shipment details.
- Use union types for shipment status, priority, and exception status.

**Utilities**
- Calculate shipment summary metrics, including the At Risk count.

## 6. Data Model

The application uses separate data entities connected through IDs.

Main entities:

- **Shipment:** Shipment identifiers, carrier and location references, status, priority, ETA, and exception reference.
- **Carrier:** Carrier identifier and name.
- **Location:** Location identifier, city, state, and country.
- **ShipmentException:** Exception reason, description, status, and associated shipment.
- **ShipmentEvent:** Timeline events associated with a shipment.

This approach avoids duplicating carrier and location information across shipment records.

## 7. Key Technical Decisions

### Feature-Based Organization
Shipment functionality is grouped by feature instead of placing every component, hook, and service in unrelated global folders. This improves discoverability and maintainability.

### Custom Hooks for Data Logic
Data retrieval and exception-update logic are separated from UI components using custom hooks. Components receive the required data and callbacks through props.

### Derived Dashboard Data
Search results, filtered shipments, sorted shipments, and summary metrics are derived from the underlying shipment data rather than maintained as separate duplicated state.

### Client-Side Search and Filtering
Search, status filtering, priority filtering, and ETA sorting are performed in the browser because the application currently uses a small mock dataset.

### On-Demand Shipment Details
The dashboard initially retrieves the shipment list. Additional details, including exceptions and timeline events, are retrieved when an individual shipment is selected.

### Simulated API Calls
A service layer simulates asynchronous data retrieval so the application can demonstrate loading and error-handling behavior without requiring a backend.

## 8. Exception Workflow

Exception status follows this workflow:

```text
OPEN
  |
  | Acknowledge
  v
ACKNOWLEDGED
  |
  | Resolve
  v
RESOLVED
```

The At Risk metric is calculated using the following conditions:

- Shipment is not delivered.
- Shipment priority is HIGH or CRITICAL.
- An associated exception exists.
- Exception status is OPEN or ACKNOWLEDGED.

A resolved exception no longer contributes to the At Risk count.

## 9. Assumptions and Trade-offs

- Shipment, carrier, location, exception, and event data are provided through local mock datasets.
- API behavior is simulated; no production backend is connected.
- Search, filtering, and sorting happen client-side.
- Exception updates modify in-memory mock data. Changes are not persisted after a full page refresh.
- Authentication and authorization are outside the scope of this exercise.
- The application focuses on the core shipment monitoring workflow rather than implementing a complete logistics platform.

These decisions keep the implementation focused on the assignment requirements while demonstrating frontend architecture and engineering fundamentals.

## 10. Setup Instructions

### Prerequisites
- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project directory:

```bash
cd <project-directory>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

### Production Build

To create a production build:

```bash
npm run build
```

## 11. Future Improvements

Given additional time, the application could be extended with:

- Integration with real shipment APIs and persistent backend storage.
- Server-side search, filtering, sorting, and pagination for larger datasets.
- Persistent exception updates.
- Authentication and role-based authorization.
- Automated component and integration tests using Vitest and React Testing Library.
- Enhanced drawer accessibility, including keyboard focus management and Escape-key handling.
- Improved data-fetching and caching using a query-management library.

These are potential improvements and are not claimed as implemented features.

## 12. Scope

FleetWatch is a focused frontend engineering exercise. It demonstrates React component architecture, TypeScript data modelling, state management, data flow, reusable components, responsive UI, and application state handling.

The implementation intentionally avoids unnecessary production-level complexity and does not include a backend or persistent database.