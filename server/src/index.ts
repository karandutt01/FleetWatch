import { createServer } from "node:http";
import { WebSocketServer, WebSocket } from "ws";
import { ShipmentUpdatedEvent } from "./types/shipment-events.js";

// 1. Create a basic HTTP server
const httpServer = createServer((request, response) => {
  const pathname = new URL(request.url ?? "/", "http://localhost").pathname;

  if (request.method == "GET" && pathname == '/health') {
    response.writeHead(200, {
      "Content-Type": "application/json",
    })

    response.end(
      JSON.stringify({ status: "OK", service: "FleetWatch Server" })
    );

    return;
  }

  response.writeHead(404, {
    "Content-Type": "application/json",
  });

  response.end(JSON.stringify({ message: "Route not found" }));
})


// 2. Attach WebSocket server to the HTTP server
const wss = new WebSocketServer({
  server: httpServer,
  path: '/ws'
})

// 3. Handle new WebSocket connections
wss.on('connection', (socket, request) => {
  console.log("New WebSocket client connected");
  console.log("Connection URL:", request.url);

  // Send welcome message to client
  socket.send(
    JSON.stringify({
      type: "CONNECTION_ESTABLISHED",
      message: "Connected to FleetWatch server",
    })
  )

  // 4. Listen for messages from client
  socket.on("message", (data) => {
    const message = data.toString();
    console.log("Message received from client:", message);
  })

  // 5. Handle disconnection
  socket.on("close", () => {
    console.log("WebSocket client disconnected");
  });

  // 6. Handle connection errors
  socket.on("error", (error) => {
    console.error("WebSocket error:", error);
  });
})

setInterval(() => {
  const event: ShipmentUpdatedEvent = {
    type: "SHIPMENT_UPDATED",
    payload: {
      shipmentId: "SHIP-101",
      status: "DELAYED",
      updatedAt: new Date().toISOString(),
    },
  };

  console.log("Broadcasting shipment update:", event);

  broadCast(event);
}, 10000)

// 7. Start HTTP server
const PORT = Number(process.env.PORT) || 4000;

httpServer.listen(PORT, () => {
  console.log(`HTTP server running on http://localhost:${PORT}`);
  console.log(`WebSocket server running on ws://localhost:${PORT}/ws`);
});


const broadCast = (event: ShipmentUpdatedEvent) => {
  const message = JSON.stringify(event);
  wss.clients.forEach((client) => {
    if (client.readyState == WebSocket.OPEN) {
      client.send(message);
    }
  })
}


