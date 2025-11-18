import React, { useMemo, useState } from "react";
import { Pressable, RefreshControl, SafeAreaView, ScrollView, Text, View } from "react-native";
import { TradingChatHeader } from "../components/TradingChatHeader";
import { TradeStatsCard } from "../components/TradeStatsCard";
import { OrderBookPreview } from "../components/OrderBookPreview";
import { ChatMessageBubble } from "../components/ChatMessageBubble";
import { ComposerBar } from "../components/ComposerBar";
import { TradingChatSkeleton } from "../components/TradingChatSkeleton";
import { useTradingChat } from "../hooks/useTradingChat";
import { appConfig } from "../config";

export const TradingChatScreen: React.FC = () => {
  const [message, setMessage] = useState("");
  const chatId = appConfig.defaultChatId;

  const { data, isLoading, isFetching, refetch, error, sendMessage, isSending } = useTradingChat(chatId);

  const headerData = useMemo(
    () => ({
      pair: data?.pair ?? "BTC / USDT",
      status: data?.status ?? "Loading trade…",
      price: data?.price ?? "--",
      changePct: data?.changePct ?? "--",
    }),
    [data]
  );

  const formattedMessages = useMemo(() => {
    if (!data?.messages) return [];
    return data.messages.map((msg) => ({
      id: msg.id,
      sender: msg.senderName,
      avatar: msg.senderAvatar,
      text: msg.content,
      timestamp: new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      align: msg.senderId === appConfig.currentUser.id ? ("right" as const) : ("left" as const),
      tag: msg.tag,
    }));
  }, [data?.messages]);

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    sendMessage({
      chatId,
      content: trimmed,
      clientMessageId: `${chatId}-${Date.now()}`,
    });
    setMessage("");
  };

  const isRefreshing = !isLoading && isFetching;
  const showErrorState = !!error && !isLoading && !data;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <TradingChatHeader
        pair={headerData.pair}
        status={headerData.status}
        price={headerData.price}
        changePct={headerData.changePct}
      />
      {isLoading ? (
        <TradingChatSkeleton />
      ) : showErrorState ? (
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-base font-semibold text-gray-900 mb-2">Unable to load chat</Text>
          <Text className="text-center text-gray-500 mb-5">
            {error instanceof Error ? error.message : "Please try again."}
          </Text>
          <Pressable
            onPress={() => refetch()}
            className="px-5 py-3 rounded-full bg-indigo-500"
            accessibilityRole="button"
          >
            <Text className="text-white font-semibold">Retry</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 16 }}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refetch} />}
        >
          <TradeStatsCard stats={data?.stats ?? []} />
          <OrderBookPreview orders={data?.orderBook ?? []} />
          <View className="px-4 pt-6">
            {formattedMessages.length === 0 ? (
              <Text className="text-center text-gray-400">No messages yet.</Text>
            ) : (
              formattedMessages.map((item) => <ChatMessageBubble key={item.id} {...item} />)
            )}
          </View>
        </ScrollView>
      )}
      <ComposerBar value={message} onChange={setMessage} onSend={handleSend} isSending={isSending || isLoading} />
    </SafeAreaView>
  );
};
