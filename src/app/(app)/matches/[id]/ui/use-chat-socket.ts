"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useRef } from "react";
import type { Socket } from "socket.io-client";
import { getMessages } from "@/actions/chat/get-messages";
import type { ChatMessage, MessageAck } from "@/interfaces/chat";
import { queryKeys } from "@/lib/query-keys";
import { matchDissolvedEvent, matchJoinEvent, messageNewEvent, messageSendEvent } from "@/lib/socket";
import { mergeMessages, type MessagesData } from "@/utils/chat-messages";

const ackTimeoutMs = 10_000;
const closedMatchCodes = new Set(["MATCH_DISSOLVED", "MATCH_NOT_FOUND"]);

interface ChatSocketHandlers {
  onDissolved: () => void;
}

export function useChatSocket(matchId: string, socket: Socket | null, handlers: ChatSocketHandlers) {
  const queryClient = useQueryClient();
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  });

  const merge = useCallback(
    (messages: ChatMessage[]) => {
      queryClient.setQueryData<MessagesData>(queryKeys.messages(matchId), (current) => mergeMessages(current, messages));
      void queryClient.invalidateQueries({ queryKey: queryKeys.matches, exact: true });
    },
    [matchId, queryClient],
  );

  useEffect(() => {
    if (!socket) return;
    const join = async () => {
      const ack = (await socket.timeout(ackTimeoutMs).emitWithAck(matchJoinEvent, { matchId }).catch(() => null)) as MessageAck | null;
      if (ack && !ack.ok && closedMatchCodes.has(ack.code)) handlersRef.current.onDissolved();
    };
    const onConnect = () => {
      void join();
      void getMessages(matchId).then((result) => {
        if (result.ok) merge(result.data.items);
        else if (closedMatchCodes.has(result.error.code)) handlersRef.current.onDissolved();
      });
    };
    const onMessage = (payload: { matchId: string; message: ChatMessage }) => {
      if (payload.matchId === matchId) merge([payload.message]);
    };
    const onDissolved = (payload: { matchId: string }) => {
      if (payload.matchId === matchId) handlersRef.current.onDissolved();
    };
    if (socket.connected) void join();
    socket.on("connect", onConnect);
    socket.on(messageNewEvent, onMessage);
    socket.on(matchDissolvedEvent, onDissolved);
    return () => {
      socket.off("connect", onConnect);
      socket.off(messageNewEvent, onMessage);
      socket.off(matchDissolvedEvent, onDissolved);
    };
  }, [socket, matchId, merge]);

  const send = useCallback(
    async (body: string): Promise<MessageAck> => {
      if (!socket?.connected) return { ok: false, code: "API_UNAVAILABLE" };
      const ack = (await socket
        .timeout(ackTimeoutMs)
        .emitWithAck(messageSendEvent, { matchId, body })
        .catch(() => null)) as MessageAck | null;
      if (!ack) return { ok: false, code: "API_UNAVAILABLE" };
      if (ack.ok) merge([ack.message]);
      else if (closedMatchCodes.has(ack.code)) handlersRef.current.onDissolved();
      return ack;
    },
    [socket, matchId, merge],
  );

  return { send };
}
