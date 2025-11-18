import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { registerChatGateway } from "../interfaces/ws/chatGateway";

export const initSocket = (server: HttpServer) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });

  registerChatGateway(io);
  return io;
};
