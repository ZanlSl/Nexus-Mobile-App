import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QueryClientProvider } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { TradingChatScreen } from "./screens/TradingChatScreen";
import { WhatsAppChatScreen } from "./screens/WhatsAppChatScreen";
import { queryClient } from "./state/queryClient";

export type RootStackParamList = {
  TradingChat: undefined;
  WhatsAppChat: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="WhatsAppChat">
          <Stack.Screen name="WhatsAppChat" component={WhatsAppChatScreen} />
          <Stack.Screen name="TradingChat" component={TradingChatScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast position="top" topOffset={60} />
    </QueryClientProvider>
  );
};

export default App;
