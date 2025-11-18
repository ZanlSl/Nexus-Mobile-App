import React from "react";
import { View, Text, Image } from "react-native";

type ChatMessageBubbleProps = {
  id: string;
  sender: string;
  avatar: string;
  text: string;
  timestamp: string;
  align?: "left" | "right";
  tag?: string;
};

export const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({
  sender,
  avatar,
  text,
  timestamp,
  align = "left",
  tag,
}) => {
  const isRight = align === "right";
  return (
    <View className={`flex-row items-start mb-4 ${isRight ? "justify-end" : ""}`}>
      {!isRight && <Image source={{ uri: avatar }} className="w-8 h-8 rounded-full mr-3" />}
      <View className={`max-w-[75%] ${isRight ? "items-end" : "items-start"}`}>
        <Text className="text-xs font-semibold text-gray-700 mb-1">{sender}</Text>
        <View className={`rounded-2xl px-4 py-3 ${isRight ? "bg-indigo-500" : "bg-gray-100"}`}>
          <Text className={`text-sm ${isRight ? "text-white" : "text-gray-900"}`}>{text}</Text>
          {tag ? (
            <View className="mt-2 rounded-full bg-white/20 px-3 py-1">
              <Text className={`text-[10px] uppercase tracking-wide ${isRight ? "text-white" : "text-gray-500"}`}>
                {tag}
              </Text>
            </View>
          ) : null}
        </View>
        <Text className="text-[10px] text-gray-400 mt-1">{timestamp}</Text>
      </View>
      {isRight && <Image source={{ uri: avatar }} className="w-8 h-8 rounded-full ml-3" />}
    </View>
  );
};
