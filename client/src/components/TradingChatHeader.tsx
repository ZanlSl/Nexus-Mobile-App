import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type TradingChatHeaderProps = {
  pair: string;
  status: string;
  price: string;
  changePct: string;
  onBack?: () => void;
  onOptions?: () => void;
};

export const TradingChatHeader: React.FC<TradingChatHeaderProps> = ({
  pair,
  status,
  price,
  changePct,
  onBack,
  onOptions,
}) => {
  const isPositive = changePct.trim().startsWith("+");

  return (
    <View className="flex-row items-center justify-between px-4 pt-3 pb-2 bg-white">
      <Pressable onPress={onBack} className="pr-4">
        <Ionicons name="chevron-back" size={24} color="#111827" />
      </Pressable>
      <View className="flex-1">
        <Text className="text-base font-semibold text-gray-900">{pair}</Text>
        <Text className="text-xs text-gray-500">{status}</Text>
      </View>
      <View className="items-end">
        <Text className="text-base font-semibold text-gray-900">{price}</Text>
        <Text className={`text-xs font-medium ${isPositive ? "text-green-500" : "text-rose-500"}`}>
          {changePct}
        </Text>
      </View>
      <Pressable onPress={onOptions} className="pl-4">
        <Ionicons name="ellipsis-vertical" size={20} color="#6b7280" />
      </Pressable>
    </View>
  );
};
