import { z } from "zod";
import { messageRepository } from "../../infrastructure/repositories/messageRepository";
import { receiptRepository } from "../../infrastructure/repositories/receiptRepository";
import { conversationService } from "./conversationService";

const sendSchema = z.object({
  content: z.string().min(1),
});

const ackSchema = z.object({
  messageId: z.string().cuid(),
});

const readSchema = z.object({
  messageIds: z.array(z.string().cuid()).min(1),
});

export const messageService = {
  fetchMessages: async (conversationId: string, userId: string) => {
    await conversationService.ensureMembership(conversationId, userId);
    return messageRepository.getMessages(conversationId);
  },
  sendMessage: async (conversationId: string, userId: string, payload: unknown) => {
    await conversationService.ensureMembership(conversationId, userId);
    const data = sendSchema.parse(payload);
    const message = await messageRepository.createMessage({
      conversationId,
      senderId: userId,
      content: data.content,
    });
    const memberIds = await conversationService.getMemberIds(conversationId);
    await receiptRepository.createReceipts(
      message.id,
      memberIds.map((memberId) => ({
        userId: memberId,
        status: memberId === userId ? "READ" : "SENT",
      }))
    );
    return message;
  },
  acknowledgeMessage: async (conversationId: string, userId: string, payload: unknown) => {
    await conversationService.ensureMembership(conversationId, userId);
    const data = ackSchema.parse(payload);
    await receiptRepository.updateReceiptStatus(data.messageId, userId, "DELIVERED");
    return receiptRepository.getReceipts(data.messageId);
  },
  markRead: async (conversationId: string, userId: string, payload: unknown) => {
    await conversationService.ensureMembership(conversationId, userId);
    const data = readSchema.parse(payload);
    await Promise.all(
      data.messageIds.map((messageId) =>
        receiptRepository.updateReceiptStatus(messageId, userId, "READ")
      )
    );
    return data.messageIds;
  },
};
