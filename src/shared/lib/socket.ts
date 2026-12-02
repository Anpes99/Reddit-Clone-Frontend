import { io, type Socket } from "socket.io-client";
import type {
  ClientToServerEvents,
  ServerToClientEvents,
} from "../../types/socket";

// WebSocket only, no HTTP long-polling. Polling sends each request
// separately, so with several backend pods behind a load balancer it would
// need sticky sessions; a single WebSocket connection stays on one pod.
const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io({
  transports: ["websocket"],
});
socket.on("connect", () => {
  console.log("connected");
});

export default socket;
