import React from "react";
import { View, Text } from "react-native";

type Props = {
  label: string;
};

export const DateSeparator: React.FC<Props> = ({ label }) => {
  return (
    <View className="flex-row items-center my-3 px-4">
      <View className="flex-1 h-px bg-gray-200" />
      <Text className="mx-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
        {label}
      </Text>
      <View className="flex-1 h-px bg-gray-200" />
    </View>
  );
};
