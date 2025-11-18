import { apiClient } from "../services/apiClient";
import { SendChatMessageInput, ChatMessage, TradingChatResponse } from "../types";

export const fetchTradingChatContext = async (chatId: string) => {
  const { data } = await apiClient.get<TradingChatResponse>(`/trades/${chatId}/chat-context`);
  return data.payload;
};

export const sendTradingChatMessage = async (payload: SendChatMessageInput) => {
  const { data } = await apiClient.post<{ payload: ChatMessage }>(
    `/chats/${payload.chatId}/messages`,
    payload
  );
  return data.payload;
};

export const fetchOrderBook = async (chatId: string) => {
  const { data } = await apiClient.get<TradingChatResponse>(`/trades/${chatId}/orderbook/top`);
  return data.payload.orderBook;
};
