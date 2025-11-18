import { ConversationRepository } from "../../domain/repositories";
import { prisma } from "../database/prisma";

export const conversationRepository: ConversationRepository = {
  getConversationsForUser: async (userId) => {
    const memberships = await prisma.conversationMember.findMany({
      where: { userId },
      include: {
        conversation: true,
      },
      orderBy: { joinedAt: "asc" },
    });

    return memberships.map((membership) => membership.conversation);
  },
  createGroupConversation: async ({ title, creatorId, memberIds }) => {
    return prisma.conversation.create({
      data: {
        title,
        type: "GROUP",
        members: {
          create: memberIds.map((userId) => ({
            userId,
            role: userId === creatorId ? "ADMIN" : "PARTICIPANT",
          })),
        },
      },
    });
  },
  isUserInConversation: async (conversationId, userId) => {
    const count = await prisma.conversationMember.count({
      where: { conversationId, userId },
    });
    return count > 0;
  },
  getConversationMemberIds: async (conversationId) => {
    const members = await prisma.conversationMember.findMany({
      where: { conversationId },
      select: { userId: true },
    });
    return members.map((member) => member.userId);
  },
};
