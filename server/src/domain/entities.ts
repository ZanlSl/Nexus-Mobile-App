export type User = {
  id: string;
  phoneNumber: string;
  name: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
};

export type Conversation = {
  id: string;
  title: string;
  type: "DIRECT" | "GROUP";
  createdAt: Date;
};

export type ConversationMember = {
  id: string;
  conversationId: string;
  userId: string;
  role: "PARTICIPANT" | "ADMIN";
  joinedAt: Date;
};

export type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: Date;
  receipts?: MessageReceipt[];
};

export type MessageReceipt = {
  id: string;
  messageId: string;
  userId: string;
  status: "SENT" | "DELIVERED" | "READ";
  createdAt: Date;
};
