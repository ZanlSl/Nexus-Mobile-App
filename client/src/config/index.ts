const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? "https://api.nexusx.app/v1";
const WS_BASE_URL = process.env.EXPO_PUBLIC_WS_BASE_URL ?? "wss://api.nexusx.app";

const DEFAULT_CHAT_ID = "XT-2048";

export const appConfig = {
  apiBaseUrl: API_BASE_URL,
  wsBaseUrl: WS_BASE_URL,
  defaultChatId: DEFAULT_CHAT_ID,
  currentUser: {
    id: "user-self",
    name: "You",
    avatar: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=200&auto=format",
  },
};
