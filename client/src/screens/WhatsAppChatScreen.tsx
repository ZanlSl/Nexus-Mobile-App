import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FlatList, SafeAreaView, View } from "react-native";
import { ChatListItem } from "../types";
import { useWhatsAppChat } from "../hooks/useWhatsAppChat";
import { WhatsAppMessageBubble } from "../components/WhatsAppMessageBubble";
import { DateSeparator } from "../components/DateSeparator";
import { TypingIndicator } from "../components/TypingIndicator";
import { ComposerBar } from "../components/ComposerBar";

const MemoizedMessageBubble = React.memo(WhatsAppMessageBubble);
const MemoizedDateSeparator = React.memo(DateSeparator);
const MemoizedTypingIndicator = React.memo(TypingIndicator);

const ESTIMATED_HEIGHTS: Record<ChatListItem["type"], number> = {
  message: 92,
  date: 32,
  typing: 60,
};

export const WhatsAppChatScreen: React.FC = () => {
  const [input, setInput] = useState("");
  const flatListRef = useRef<FlatList<ChatListItem>>(null);
  const { listItems, sendMessage, isSending } = useWhatsAppChat();

  const data = useMemo(() => listItems, [listItems]);
  const keyExtractor = useCallback((item: ChatListItem) => item.id, []);

  const layouts = useMemo(() => {
    let offset = 0;
    return data.map((item) => {
      const length = ESTIMATED_HEIGHTS[item.type];
      const layout = { length, offset };
      offset += length;
      return layout;
    });
  }, [data]);

  const getItemLayout = useCallback(
    (_: ChatListItem[] | null | undefined, index: number) => {
      const layout = layouts[index];
      return layout
        ? { length: layout.length, offset: layout.offset, index }
        : { length: 0, offset: 0, index };
    },
    [layouts]
  );

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [data.length, scrollToBottom]);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;
    sendMessage(trimmed);
    setInput("");
  }, [input, sendMessage]);

  const renderItem = useCallback(({ item }: { item: ChatListItem }) => {
    switch (item.type) {
      case "date":
        return <MemoizedDateSeparator label={item.label} />;
      case "typing":
        return (
          <View className="px-4">
            <MemoizedTypingIndicator />
          </View>
        );
      case "message":
        return <MemoizedMessageBubble message={item.message} />;
      default:
        return null;
    }
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-[#ECE5DD]">
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 16, gap: 4 }}
        initialNumToRender={20}
        maxToRenderPerBatch={20}
        updateCellsBatchingPeriod={50}
        windowSize={10}
        removeClippedSubviews
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={scrollToBottom}
      />
      <ComposerBar value={input} onChange={setInput} onSend={handleSend} isSending={isSending} />
    </SafeAreaView>
  );
};
