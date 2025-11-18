import { z } from "zod";

/** ===== Core Entity Schemas ===== */
export const ReceiptStatusSchema = z.enum(["SENT", "DELIVERED", "READ"]);
export const ConversationTypeSchema = z.enum(["DIRECT", "GROUP"]);

export const UserSchema = z.object({
  id: z.string(),
  phoneNumber: z.string(),
  name: z.string(),
  avatarUrl: z.string().url().optional(),
  lastSeenAt: z.string().datetime().optional(),
});
export type SharedUser = z.infer<typeof UserSchema>;

export const ConversationSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: ConversationTypeSchema,
  createdAt: z.string(),
  lastMessageId: z.string().optional(),
});
export type SharedConversation = z.infer<typeof ConversationSchema>;

export const ReceiptSchema = z.object({
  userId: z.string(),
  status: ReceiptStatusSchema,
});
export type SharedReceipt = z.infer<typeof ReceiptSchema>;

export const MessageSchema = z.object({
  id: z.string(),
  conversationId: z.string(),
  senderId: z.string(),
  content: z.string(),
  createdAt: z.string(),
  clientMessageId: z.string().optional(),
  receipts: z.array(ReceiptSchema).optional(),
});
export type SharedMessage = z.infer<typeof MessageSchema>;

/** ===== API Schemas ===== */
export const RegisterRequestSchema = z.object({
  phoneNumber: z.string().min(8),
  name: z.string().min(2),
  password: z.string().min(6),
});
export type RegisterRequest = z.infer<typeof RegisterRequestSchema>;

export const RegisterResponseSchema = z.object({
  user: UserSchema,
  token: z.string(),
});
export type RegisterResponse = z.infer<typeof RegisterResponseSchema>;

export const LoginRequestSchema = z.object({
  phoneNumber: z.string(),
  password: z.string(),
});
export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const LoginResponseSchema = z.object({
  user: UserSchema,
  token: z.string(),
});
export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const AuthenticateResponseSchema = z.object({
  user: UserSchema,
});
export type AuthenticateResponse = z.infer<typeof AuthenticateResponseSchema>;

export const ConversationsResponseSchema = z.object({
  conversations: z.array(ConversationSchema),
});
export type ConversationsResponse = z.infer<typeof ConversationsResponseSchema>;

export const CreateGroupRequestSchema = z.object({
  title: z.string().min(3),
  memberIds: z.array(z.string()).min(1),
});
export type CreateGroupRequest = z.infer<typeof CreateGroupRequestSchema>;

export const CreateGroupResponseSchema = z.object({
  conversation: ConversationSchema,
});
export type CreateGroupResponse = z.infer<typeof CreateGroupResponseSchema>;

export const MessagesResponseSchema = z.object({
  messages: z.array(MessageSchema),
});
export type MessagesResponse = z.infer<typeof MessagesResponseSchema>;

export const SendMessageRequestSchema = z.object({
  content: z.string().min(1),
});
export type SendMessageRequest = z.infer<typeof SendMessageRequestSchema>;

export const SendMessageResponseSchema = z.object({
  message: MessageSchema,
});
export type SendMessageResponse = z.infer<typeof SendMessageResponseSchema>;

/** ===== WebSocket Schemas ===== */
export const WsClientEventSchemas = {
  authenticate: z.object({ token: z.string().optional() }),
  join_conversation: z.object({ conversationId: z.string() }),
  leave_conversation: z.object({ conversationId: z.string() }),
  send_message: z.object({
    conversationId: z.string(),
    content: z.string(),
    clientMessageId: z.string().optional(),
  }),
  message_ack: z.object({
    conversationId: z.string(),
    messageId: z.string(),
  }),
  read_receipt: z.object({
    conversationId: z.string(),
    messageIds: z.array(z.string()).min(1),
  }),
  typing: z.object({
    conversationId: z.string(),
    isTyping: z.boolean(),
  }),
  presence: z.object({}).optional(),
} as const;

export type AuthenticateEventPayload = z.infer<typeof WsClientEventSchemas.authenticate>;
export type JoinConversationPayload = z.infer<typeof WsClientEventSchemas.join_conversation>;
export type LeaveConversationPayload = z.infer<typeof WsClientEventSchemas.leave_conversation>;
export type SendMessageEventPayload = z.infer<typeof WsClientEventSchemas.send_message>;
export type MessageAckPayload = z.infer<typeof WsClientEventSchemas.message_ack>;
export type ReadReceiptPayload = z.infer<typeof WsClientEventSchemas.read_receipt>;
export type TypingPayload = z.infer<typeof WsClientEventSchemas.typing>;

export const PresenceUpdateSchema = z.object({
  users: z.array(z.string()),
});
export type ServerPresencePayload = z.infer<typeof PresenceUpdateSchema>;

export const WsServerEventSchemas = {
  "presence:update": PresenceUpdateSchema,
  "message:new": z.object({
    message: MessageSchema,
    clientMessageId: z.string().optional(),
  }),
  "message:ack": z.object({
    messageId: z.string(),
    receipts: z.array(ReceiptSchema),
  }),
  "message:read": z.object({
    userId: z.string(),
    messageIds: z.array(z.string()),
  }),
  typing: z.object({
    userId: z.string(),
    isTyping: z.boolean(),
  }),
  error: z.object({
    message: z.string(),
  }),
} as const;

export type PresenceUpdatePayload = z.infer<typeof WsServerEventSchemas["presence:update"]>;
export type MessageNewPayload = z.infer<typeof WsServerEventSchemas["message:new"]>;
export type MessageAckBroadcastPayload = z.infer<typeof WsServerEventSchemas["message:ack"]>;
export type MessageReadPayload = z.infer<typeof WsServerEventSchemas["message:read"]>;
export type TypingBroadcastPayload = z.infer<typeof WsServerEventSchemas.typing>;
export type ErrorPayload = z.infer<typeof WsServerEventSchemas.error>;

/** ===== Socket Event Type Helpers ===== */
type AckSuccess<T = void> = { status: "ok"; data?: T };
type AckError = { status: "error"; message: string };
export type AckResponse<T = void> = (response: AckSuccess<T> | AckError) => void;

export type ClientToServerEvents = {
  authenticate: (
    payload: AuthenticateEventPayload,
    callback?: AckResponse<{ user: SharedUser }>
  ) => void;
  join_conversation: (payload: JoinConversationPayload, callback?: AckResponse) => void;
  leave_conversation: (payload: LeaveConversationPayload, callback?: AckResponse) => void;
  send_message: (
    payload: SendMessageEventPayload,
    callback?: AckResponse<{ message: SharedMessage }>
  ) => void;
  message_ack: (payload: MessageAckPayload, callback?: AckResponse) => void;
  read_receipt: (payload: ReadReceiptPayload, callback?: AckResponse) => void;
  typing: (payload: TypingPayload, callback?: AckResponse) => void;
  presence: () => void;
};

export type ServerToClientEvents = {
  "presence:update": (payload: PresenceUpdatePayload) => void;
  "message:new": (payload: MessageNewPayload) => void;
  "message:ack": (payload: MessageAckBroadcastPayload) => void;
  "message:read": (payload: MessageReadPayload) => void;
  typing: (payload: TypingBroadcastPayload) => void;
  error: (payload: ErrorPayload) => void;
};
