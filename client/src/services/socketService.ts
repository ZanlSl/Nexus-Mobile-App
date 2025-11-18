import { io, Socket } from "socket.io-client";
import { appConfig } from "../config";
import type { ClientToServerEvents, ServerToClientEvents } from "../../../shared/types";

let socket: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

export const getSocket = () => {
  if (!socket) {
    socket = io(appConfig.wsBaseUrl, {
      transports: ["websocket"],
    });
  }
  return socket;
};

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
};
