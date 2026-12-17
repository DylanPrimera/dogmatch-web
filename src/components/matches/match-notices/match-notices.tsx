"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { MatchSheet } from "@/components/matches/match-sheet/match-sheet";
import type { MatchSummary } from "@/interfaces/matches";
import { queryKeys } from "@/lib/query-keys";
import { matchDissolvedEvent, matchNewEvent } from "@/lib/socket";
import { useChatSocketConnection } from "@/store/chat-socket-context";

export function MatchNotices() {
  const socket = useChatSocketConnection();
  const queryClient = useQueryClient();
  const [match, setMatch] = useState<MatchSummary | null>(null);

  useEffect(() => {
    if (!socket) return;
    const onMatch = (summary: MatchSummary) => {
      setMatch(summary);
      void queryClient.invalidateQueries({ queryKey: queryKeys.matches, exact: true });
    };
    const onDissolved = () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.matches, exact: true });
    };
    socket.on(matchNewEvent, onMatch);
    socket.on(matchDissolvedEvent, onDissolved);
    return () => {
      socket.off(matchNewEvent, onMatch);
      socket.off(matchDissolvedEvent, onDissolved);
    };
  }, [socket, queryClient]);

  return <MatchSheet match={match} onClose={() => setMatch(null)} />;
}
