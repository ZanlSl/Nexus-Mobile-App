import React from "react";
import { View, Text } from "react-native";

type Stat = {
  label: string;
  value: string;
};

type TradeStatsCardProps = {
  stats: Stat[];
};

export const TradeStatsCard: React.FC<TradeStatsCardProps> = ({ stats }) => {
  return (
    <View className="bg-white mx-4 mt-2 rounded-2xl shadow-sm border border-gray-100">
      <View className="px-4 py-3">
        <Text className="text-sm font-semibold text-gray-900">Market Snapshot</Text>
      </View>
      <View className="flex-row flex-wrap border-t border-gray-100">
        {stats.map((stat) => (
          <View key={stat.label} className="w-1/2 px-4 py-3">
            <Text className="text-xs text-gray-500">{stat.label}</Text>
            <Text className="text-base font-semibold text-gray-900">{stat.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};
