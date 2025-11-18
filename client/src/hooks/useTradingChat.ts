import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { fetchTradingChatContext, sendTradingChatMessage } from "../api";
import { ChatMessage, SendChatMessageInput, TradingChatContext } from "../types";
import { appConfig } from "../config";

const tradingChatKey = (chatId: string) => ["trading-chat", chatId];

type MutationContext = {
  previousData?: TradingChatContext;
};

export const useTradingChat = (chatId: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: tradingChatKey(chatId),
    queryFn: () => fetchTradingChatContext(chatId),
  });

  useEffect(() => {
    if (query.error) {
      Toast.show({
        type: "error",
        text1: "Unable to load chat",
        text2: query.error instanceof Error ? query.error.message : "Please try again.",
      });
    }
  }, [query.error]);

  const mutation = useMutation<ChatMessage, Error, SendChatMessageInput, MutationContext>({
    mutationFn: sendTradingChatMessage,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: tradingChatKey(chatId) });
      const previousData = queryClient.getQueryData<TradingChatContext>(tradingChatKey(chatId));

      if (previousData) {
        const optimisticMessage: ChatMessage = {
          id: `optimistic-${variables.clientMessageId}`,
          clientMessageId: variables.clientMessageId,
          chatId: variables.chatId,
          senderId: appConfig.currentUser.id,
          senderName: appConfig.currentUser.name,
          senderAvatar: appConfig.currentUser.avatar,
          content: variables.content,
          createdAt: new Date().toISOString(),
          tag: "sending",
        };

        queryClient.setQueryData<TradingChatContext>(tradingChatKey(chatId), {
          ...previousData,
          messages: [...previousData.messages, optimisticMessage],
        });
      }

      return { previousData };
    },
    onError: (error, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(tradingChatKey(chatId), context.previousData);
      }
      Toast.show({
        type: "error",
        text1: "Message not sent",
        text2: error.message,
      });
    },
    onSuccess: (message) => {
      queryClient.setQueryData<TradingChatContext>(tradingChatKey(chatId), (prev) => {
        if (!prev) return prev;
        const withoutOptimistic = prev.messages.filter(
          (msg) => msg.clientMessageId !== message.clientMessageId
        );
        return {
          ...prev,
          messages: [...withoutOptimistic, message],
        };
      });
      Toast.show({ type: "success", text1: "Message sent" });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: tradingChatKey(chatId) });
    },
  });

  return {
    ...query,
    sendMessage: mutation.mutate,
    isSending: mutation.isPending,
  };
};
