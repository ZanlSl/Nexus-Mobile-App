import React from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type ComposerBarProps = {
  value: string;
  onChange: (text: string) => void;
  onSend?: () => void;
  isSending?: boolean;
};

export const ComposerBar: React.FC<ComposerBarProps> = ({ value, onChange, onSend, isSending }) => {
  const disabled = isSending || value.trim().length === 0;

  return (
    <View className="flex-row items-center bg-white px-4 py-3 border-t border-gray-100 gap-3">
      <Pressable
        className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center"
        disabled={isSending}
        accessibilityRole="button"
      >
        <Ionicons name="add" size={22} color="#4b5563" />
      </Pressable>
      <TextInput
        className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-gray-900"
        placeholder="Message trader…"
        placeholderTextColor="#9ca3af"
        value={value}
        onChangeText={onChange}
        editable={!isSending}
      />
      <Pressable
        onPress={disabled ? undefined : onSend}
        className={`px-4 py-2 rounded-full ${disabled ? "bg-indigo-200" : "bg-indigo-500"}`}
        accessibilityRole="button"
        disabled={disabled}
      >
        {isSending ? (
          <ActivityIndicator size="small" color="#ffffff" />
        ) : (
          <Text className="text-white font-semibold">Send</Text>
        )}
      </Pressable>
    </View>
  );
};
