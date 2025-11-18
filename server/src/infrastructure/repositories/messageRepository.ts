import { MessageRepository } from "../../domain/repositories";
import { prisma } from "../database/prisma";

export const messageRepository: MessageRepository = {
  getMessages: async (conversationId) => {
    return prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: "asc" },
      include: {
        receipts: true,
      },
    });
  },
  createMessage: async ({ conversationId, senderId, content }) => {
    return prisma.message.create({
      data: { conversationId, senderId, content },
    });
  },
};
