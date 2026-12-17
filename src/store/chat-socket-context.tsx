"use client";

import { useAuth } from "@clerk/nextjs";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Socket } from "socket.io-client";
import { createChatSocket } from "@/lib/socket";

const ChatSocketContext = createContext<Socket | null>(null);

export function ChatSocketProvider({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const { getToken } = useAuth();
  const [socket] = useState(() => (enabled && typeof window !== "undefined" ? createChatSocket(() => getToken()) : null));

  useEffect(() => {
    socket?.connect();
    return () => {
      socket?.disconnect();
    };
  }, [socket]);

  return <ChatSocketContext.Provider value={socket}>{children}</ChatSocketContext.Provider>;
}

export function useChatSocketConnection(): Socket | null {
  return useContext(ChatSocketContext);
}
