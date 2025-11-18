export type { SharedUser, SharedConversation, SharedMessage, SharedReceipt, ClientToServerEvents, ServerToClientEvents } from "../../../shared/types";

export type TradeStat = {
  label: string;
  value: string;
};

export type OrderBookItem = {
  side: "bid" | "ask";
  price: string;
  amount: string;
};

export type ChatMessage = {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  tag?: string;
  createdAt: string;
  clientMessageId?: string;
};

export type TradingChatContext = {
  chatId: string;
  pair: string;
  status: string;
  price: string;
  changePct: string;
  stats: TradeStat[];
  orderBook: OrderBookItem[];
  messages: ChatMessage[];
};

export type TradingChatResponse = {
  payload: TradingChatContext;
};

export type SendChatMessageInput = {
  chatId: string;
  content: string;
  clientMessageId: string;
};

export type WhatsAppMessage = {
  id: string;
  tempId?: string;
  sender: "self" | "other";
  text: string;
  createdAt: string;
  status: "sending" | "sent" | "delivered" | "read";
};

export type ChatListItem =
  | { id: string; type: "date"; label: string }
  | { id: string; type: "message"; message: WhatsAppMessage }
  | { id: string; type: "typing" };
