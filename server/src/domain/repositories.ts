import { Conversation, Message, User } from "./entities";

type CreateUserInput = {
  phoneNumber: string;
  name: string;
  password: string;
};

type CreateMessageInput = {
  conversationId: string;
  senderId: string;
  content: string;
};

type CreateGroupInput = {
  title: string;
  creatorId: string;
  memberIds: string[];
};

export interface AuthRepository {
  createUser(data: CreateUserInput): Promise<User>;
  findUserByPhone(phoneNumber: string): Promise<User | null>;
  findUserById(id: string): Promise<User | null>;
}

export interface ConversationRepository {
  getConversationsForUser(userId: string): Promise<Conversation[]>;
  createGroupConversation(data: CreateGroupInput): Promise<Conversation>;
  isUserInConversation(conversationId: string, userId: string): Promise<boolean>;
  getConversationMemberIds(conversationId: string): Promise<string[]>;
}

export interface MessageRepository {
  getMessages(conversationId: string): Promise<Message[]>;
  createMessage(data: CreateMessageInput): Promise<Message>;
}

export interface ReceiptRepository {
  createReceipts(messageId: string, entries: { userId: string; status: "SENT" | "DELIVERED" | "READ" }[]): Promise<void>;
  updateReceiptStatus(messageId: string, userId: string, status: "DELIVERED" | "READ"): Promise<void>;
  getReceipts(messageId: string): Promise<{ userId: string; status: "SENT" | "DELIVERED" | "READ" }[]>;
}
