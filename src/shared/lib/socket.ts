import { io, type Socket } from "socket.io-client";
import type {
  ClientToServerEvents,
  ServerToClientEvents,
} from "../../types/socket";

const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io();
socket.on("connect", () => {
  console.log("connected");
});

export default socket;
