import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WhatsAppMessage } from "../types";

type Props = {
  message: WhatsAppMessage;
};

const statusIcon: Record<WhatsAppMessage["status"], string> = {
  sending: "time-outline",
  sent: "checkmark",
  delivered: "checkmark-done",
  read: "checkmark-done",
};

const statusColor: Record<WhatsAppMessage["status"], string> = {
  sending: "#9ca3af",
  sent: "#9ca3af",
  delivered: "#9ca3af",
  read: "#34d399",
};

export const WhatsAppMessageBubble: React.FC<Props> = ({ message }) => {
  const isSelf = message.sender === "self";
  return (
    <View className={`mb-3 flex-row ${isSelf ? "justify-end" : "justify-start"}`}>
      <View
        className={`${
          isSelf ? "bg-[#25D366]" : "bg-white"
        } rounded-2xl px-4 py-3 max-w-[80%] shadow-sm`}
      >
        <Text className={`text-sm ${isSelf ? "text-white" : "text-gray-900"}`}>{message.text}</Text>
        <View className="flex-row justify-end items-center mt-2 space-x-1">
          <Text className={`text-[10px] ${isSelf ? "text-white/80" : "text-gray-500"}`}>
            {new Date(message.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </Text>
          {isSelf && (
            <Ionicons
              name={statusIcon[message.status]}
              size={14}
              color={statusColor[message.status]}
            />
          )}
        </View>
      </View>
    </View>
  );
};
