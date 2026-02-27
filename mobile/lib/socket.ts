import { io, Socket } from "socket.io-client";

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://192.168.254.106:4000";

const socket: Socket = io(SOCKET_URL, {
  autoConnect: false, // We will control connection manually
  transports: ["websocket"],
});

export default socket;
