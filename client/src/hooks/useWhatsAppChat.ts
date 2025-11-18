import { useCallback, useMemo, useState } from "react";
import { ChatListItem, WhatsAppMessage } from "../types";

const sampleMessages: WhatsAppMessage[] = [
  {
    id: "msg-1",
    sender: "other",
    text: "Payment window just opened. Ready on your side?",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    status: "delivered",
  },
  {
    id: "msg-2",
    sender: "self",
    text: "Yep, just double-checking bank limits.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2 + 60000).toISOString(),
    status: "read",
  },
  {
    id: "msg-3",
    sender: "other",
    text: "Cool. Ping when you push the wire.",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: "delivered",
  },
];

const formatDateLabel = (iso: string) => {
  const date = new Date(iso);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  ) {
    return "Today";
  }
  if (
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear()
  ) {
    return "Yesterday";
  }
  return date.toLocaleDateString();
};

const buildListItems = (messages: WhatsAppMessage[], isTyping: boolean): ChatListItem[] => {
  const items: ChatListItem[] = [];
  let lastLabel = "";

  messages.forEach((msg) => {
    const label = formatDateLabel(msg.createdAt);
    if (label !== lastLabel) {
      items.push({ id: `date-${msg.id}`, type: "date", label });
      lastLabel = label;
    }
    items.push({ id: msg.id, type: "message", message: msg });
  });

  if (isTyping) {
    items.push({ id: "typing", type: "typing" });
  }

  return items;
};

export const useWhatsAppChat = () => {
  const [messages, setMessages] = useState<WhatsAppMessage[]>(sampleMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const simulatePartnerReply = useCallback((text: string) => {
    setIsTyping(true);
    setTimeout(() => {
      const newMessage: WhatsAppMessage = {
        id: `msg-${Date.now()}`,
        sender: "other",
        text,
        createdAt: new Date().toISOString(),
        status: "delivered",
      };
      setMessages((prev) => [...prev, newMessage]);
      setIsTyping(false);
    }, 1500);
  }, []);

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const tempId = `temp-${Date.now()}`;
      const optimistic: WhatsAppMessage = {
        id: tempId,
        tempId,
        sender: "self",
        text: trimmed,
        createdAt: new Date().toISOString(),
        status: "sending",
      };
      setMessages((prev) => [...prev, optimistic]);
      setIsSending(true);

      setTimeout(() => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.tempId === tempId
              ? { ...msg, id: `msg-${Date.now()}`, tempId: undefined, status: "delivered" }
              : msg
          )
        );
        setIsSending(false);
        simulatePartnerReply("On it. Typing you details…");
      }, 1200);
    },
    [simulatePartnerReply]
  );

  const listItems = useMemo(() => buildListItems(messages, isTyping), [messages, isTyping]);

  return {
    messages,
    listItems,
    sendMessage,
    isTyping,
    isSending,
  };
};
