import { Server, Socket } from "socket.io";
import { socketEventService } from "../../application/services/socketEventService";
import { presenceService } from "../../application/services/presenceService";
import type { ClientToServerEvents, ServerToClientEvents } from "../../../../shared/types";

const ensureAuth = (socket: Socket) => {
  if (!socket.data.userId) {
    const error = new Error("Unauthorized socket");
    error.name = "Unauthorized";
    throw error;
  }
  return socket.data.userId as string;
};

export const registerChatGateway = (
  io: Server<ClientToServerEvents, ServerToClientEvents>
) => {
  io.on("connection", (socket) => {
    socket.on("authenticate", async ({ token }: { token?: string }, callback) => {
      try {
        const user = await socketEventService.authenticate(token);
        socket.data.userId = user.id;
        presenceService.connect(user.id, socket.id);
        io.emit("presence:update", { users: presenceService.snapshot() });
        callback?.({ status: "ok", user });
      } catch (error) {
        callback?.({ status: "error", message: (error as Error).message });
        socket.disconnect(true);
      }
    });

    socket.on("join_conversation", async ({ conversationId }: { conversationId: string }, callback) => {
      try {
        const userId = ensureAuth(socket);
        await socketEventService.joinConversation(conversationId, userId);
        socket.join(conversationId);
        callback?.({ status: "ok" });
      } catch (error) {
        callback?.({ status: "error", message: (error as Error).message });
      }
    });

    socket.on("leave_conversation", async ({ conversationId }: { conversationId: string }, callback) => {
      try {
        ensureAuth(socket);
        socket.leave(conversationId);
        callback?.({ status: "ok" });
      } catch (error) {
        callback?.({ status: "error", message: (error as Error).message });
      }
    });

    socket.on(
      "send_message",
      async (
        payload: { conversationId: string; content: string; clientMessageId?: string },
        callback
      ) => {
        try {
          const userId = ensureAuth(socket);
          const message = await socketEventService.sendMessage(payload.conversationId, userId, {
            content: payload.content,
          });
          io.to(payload.conversationId).emit("message:new", {
            message,
            clientMessageId: payload.clientMessageId,
          });
          callback?.({ status: "ok", message });
        } catch (error) {
          callback?.({ status: "error", message: (error as Error).message });
        }
      }
    );

    socket.on(
      "message_ack",
      async (payload: { conversationId: string; messageId: string }, callback) => {
        try {
          const userId = ensureAuth(socket);
          const receipts = await socketEventService.acknowledgeMessage(
            payload.conversationId,
            userId,
            { messageId: payload.messageId }
          );
          io.to(payload.conversationId).emit("message:ack", {
            messageId: payload.messageId,
            receipts,
          });
          callback?.({ status: "ok" });
        } catch (error) {
          callback?.({ status: "error", message: (error as Error).message });
        }
      }
    );

    socket.on(
      "read_receipt",
      async (payload: { conversationId: string; messageIds: string[] }, callback) => {
        try {
          const userId = ensureAuth(socket);
          await socketEventService.markRead(payload.conversationId, userId, {
            messageIds: payload.messageIds,
          });
          io.to(payload.conversationId).emit("message:read", {
            userId,
            messageIds: payload.messageIds,
          });
          callback?.({ status: "ok" });
        } catch (error) {
          callback?.({ status: "error", message: (error as Error).message });
        }
      }
    );

    socket.on(
      "typing",
      async (payload: { conversationId: string; isTyping: boolean }, callback) => {
        try {
          const userId = ensureAuth(socket);
          socket.to(payload.conversationId).emit("typing", {
            userId,
            isTyping: payload.isTyping,
          });
          callback?.({ status: "ok" });
        } catch (error) {
          callback?.({ status: "error", message: (error as Error).message });
        }
      }
    );

    socket.on("presence", () => {
      try {
        ensureAuth(socket);
        socket.emit("presence:update", { users: presenceService.snapshot() });
      } catch (error) {
        socket.emit("error", { message: (error as Error).message });
      }
    });

    socket.on("disconnect", () => {
      const userId = socket.data.userId;
      if (userId) {
        presenceService.disconnect(userId, socket.id);
        io.emit("presence:update", { users: presenceService.snapshot() });
      }
    });
  });
};
