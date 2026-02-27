import { Server } from "socket.io";

let io: Server | null = null;

export const initSocket = (httpServer: any) => {
  io = new Server(httpServer, {
    cors: {
      origin: ["http://localhost:4000", "http://localhost:3000"],
      methods: ["GET", "POST", "PATCH", "PUT", "OPTIONS"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    socket.on("disconnect", () => {});
  });

  return io;
};

export const socket = () => {
  if (!io) throw new Error("Socket.IO not initialized");
  return io;
};
