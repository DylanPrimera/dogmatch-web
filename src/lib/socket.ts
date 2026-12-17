import { io, type Socket } from "socket.io-client";

export const matchNewEvent = "match:new";
export const matchDissolvedEvent = "match:dissolved";
export const messageNewEvent = "message:new";
export const matchJoinEvent = "match:join";
export const messageSendEvent = "message:send";

export function createChatSocket(getToken: () => Promise<string | null>): Socket | null {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) return null;
  return io(`${baseUrl}/chat`, {
    transports: ["websocket"],
    autoConnect: false,
    auth: (callback) => {
      void getToken().then((token) => callback({ token }));
    },
  });
}
