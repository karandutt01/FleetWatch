import { useEffect, useRef, useState } from "react";
import type { ShipmentUpdatedEvent } from "../types/shipment.websocket.type";

type ConnectionStatus = "CONNECTING" | "CONNECTED" | "DISCONNECTED" | "ERROR";

const validStatuses = ["IN_TRANSIT", "DELAYED", "DELIVERED"] as const;


// Runtime validation: JSON from the server is not automatically type-safe.
// Even though we know the backend sends ShipmentUpdatedEvent,
// the browser receives JSON—not a TypeScript object with guaranteed types.

// That's why we validate its structure before passing it to the callback.
const isShipmentUpdatedEvent = (
  value: unknown
): value is ShipmentUpdatedEvent => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const event = value as Record<string, unknown>;

  if (event.type !== "SHIPMENT_UPDATED") {
    return false;
  }

  const payload = event.payload;

  if (typeof payload !== "object" || payload === null) {
    return false;
  }

  const data = payload as Record<string, unknown>;

  return (
    typeof data.shipmentId === "string" &&
    typeof data.updatedAt === "string" &&
    validStatuses.some((status) => status === data.status)
  );
};


export const useShipmentWebSocket = (onShipmentUpdated: (event: ShipmentUpdatedEvent) => void) => {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>("CONNECTING");

  // Keeps the latest callback without recreating the WebSocket connection.
  const callbackRef = useRef(onShipmentUpdated);

  useEffect(() => {
    callbackRef.current = onShipmentUpdated
  }, [onShipmentUpdated])

  useEffect(() => {
    const webSocket = new WebSocket("ws://localhost:4000/ws");

    webSocket.onopen = () => {
      console.log("Connected to FleetWatch WebSocket");
      setConnectionStatus("CONNECTED");
    }

    webSocket.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        console.log("Message received from backend:", message)

        if (isShipmentUpdatedEvent(message)) {
          callbackRef.current(message);
        }
      } catch (error) {
        console.error("Invalid WebSocket message:", error);
      }
    }

    webSocket.onerror = (error) => {
      console.error("WebSocket connection error:", error);
      setConnectionStatus("ERROR");
    };

    webSocket.onclose = () => {
      console.error("WebSocket connection Closed");
      setConnectionStatus("DISCONNECTED");
    }

    return () => {
      webSocket.close();
    }

  }, [])

  return { connectionStatus };
}