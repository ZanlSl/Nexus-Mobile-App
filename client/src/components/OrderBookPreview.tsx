import React from "react";
import { View, Text } from "react-native";

type Order = {
  side: "bid" | "ask";
  price: string;
  amount: string;
};

type OrderBookPreviewProps = {
  orders: Order[];
};

export const OrderBookPreview: React.FC<OrderBookPreviewProps> = ({ orders }) => {
  return (
    <View className="bg-white mx-4 mt-3 rounded-2xl shadow-sm border border-gray-100">
      <View className="px-4 py-3 flex-row items-center justify-between">
        <Text className="text-sm font-semibold text-gray-900">Live Order Book</Text>
        <Text className="text-xs text-indigo-500 font-medium">View Depth</Text>
      </View>
      {orders.map((order, index) => (
        <View
          key={`${order.price}-${index}`}
          className="flex-row items-center justify-between px-4 py-2 border-t border-gray-50"
        >
          <View className="flex-row items-center space-x-2">
            <View
              className={`w-2 h-2 rounded-full ${order.side === "bid" ? "bg-green-400" : "bg-rose-400"}`}
            />
            <Text className="text-xs text-gray-500 uppercase">{order.side}</Text>
          </View>
          <Text className="text-sm font-semibold text-gray-900">{order.price}</Text>
          <Text className="text-xs text-gray-500">{order.amount}</Text>
        </View>
      ))}
    </View>
  );
};
