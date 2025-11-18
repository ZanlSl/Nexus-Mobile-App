import { authService } from "./authService";
import { conversationService } from "./conversationService";
import { messageService } from "./messageService";

export const socketEventService = {
  authenticate: (token: string | undefined) => authService.authenticate(token),
  joinConversation: async (conversationId: string, userId: string) => {
    await conversationService.ensureMembership(conversationId, userId);
    return conversationId;
  },
  leaveConversation: async (conversationId: string, userId: string) => {
    await conversationService.ensureMembership(conversationId, userId);
    return conversationId;
  },
  sendMessage: (conversationId: string, userId: string, payload: unknown) =>
    messageService.sendMessage(conversationId, userId, payload),
  acknowledgeMessage: (conversationId: string, userId: string, payload: unknown) =>
    messageService.acknowledgeMessage(conversationId, userId, payload),
  markRead: (conversationId: string, userId: string, payload: unknown) =>
    messageService.markRead(conversationId, userId, payload),
};
