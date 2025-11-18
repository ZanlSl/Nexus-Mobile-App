import React from "react";
import { View } from "react-native";
import { LoadingSkeleton } from "./LoadingSkeleton";

export const TradingChatSkeleton: React.FC = () => {
  return (
    <View className="flex-1 bg-gray-50">
      <View className="px-4 pt-4">
        <LoadingSkeleton width={140} height={20} />
        <LoadingSkeleton width={200} height={14} className="mt-2" />
      </View>
      <View className="bg-white mx-4 mt-4 rounded-2xl p-4">
        <LoadingSkeleton width={120} height={16} />
        <View className="flex-row flex-wrap mt-4">
          {[...Array(4)].map((_, index) => (
            <View key={index} className="w-1/2 mb-4">
              <LoadingSkeleton width={80} height={12} />
              <LoadingSkeleton width={110} height={18} className="mt-2" />
            </View>
          ))}
        </View>
      </View>
      <View className="bg-white mx-4 mt-4 rounded-2xl p-4">
        <LoadingSkeleton width={150} height={16} />
        {[...Array(3)].map((_, index) => (
          <View key={index} className="mt-3">
            <LoadingSkeleton width="100%" height={14} />
          </View>
        ))}
      </View>
      <View className="px-4 pt-6">
        {[...Array(3)].map((_, index) => (
          <View key={index} className="mb-5">
            <LoadingSkeleton width={90} height={12} />
            <LoadingSkeleton width="85%" height={60} className="mt-2" />
          </View>
        ))}
      </View>
    </View>
  );
};
