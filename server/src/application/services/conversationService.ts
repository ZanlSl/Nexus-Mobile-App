import { z } from "zod";
import { conversationRepository } from "../../infrastructure/repositories/conversationRepository";

const createGroupSchema = z.object({
  title: z.string().min(3),
  memberIds: z.array(z.string().cuid()).min(1),
});

export const conversationService = {
  fetchConversations: (userId: string) => {
    return conversationRepository.getConversationsForUser(userId);
  },
  createGroup: async (userId: string, payload: unknown) => {
    const data = createGroupSchema.parse(payload);
    const members = Array.from(new Set([userId, ...data.memberIds]));
    return conversationRepository.createGroupConversation({
      title: data.title,
      creatorId: userId,
      memberIds: members,
    });
  },
  ensureMembership: async (conversationId: string, userId: string) => {
    const isMember = await conversationRepository.isUserInConversation(conversationId, userId);
    if (!isMember) {
      throw new Error("User is not a participant of this conversation");
    }
  },
  getMemberIds: async (conversationId: string) => {
    return conversationRepository.getConversationMemberIds(conversationId);
  },
};
