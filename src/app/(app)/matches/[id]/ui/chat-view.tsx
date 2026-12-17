"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback, useRef } from "react";
import type { ContactStatus, MessagePage } from "@/interfaces/chat";
import type { MatchSummary } from "@/interfaces/matches";
import type { Me } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";
import { MatchListPane } from "../../ui/match-list-pane";
import { useMatches } from "../../ui/use-matches";
import { ChatPane } from "./chat-pane";

interface ChatViewProps {
  match: MatchSummary;
  matches: MatchSummary[];
  me: Me;
  initialMessages: MessagePage;
  initialContact: ContactStatus;
}

export function ChatView({ match, matches: initialMatches, me, initialMessages, initialContact }: ChatViewProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const matches = useMatches(initialMatches);
  const closed = useRef(false);

  const onClosed = useCallback(() => {
    if (closed.current) return;
    closed.current = true;
    queryClient.removeQueries({ queryKey: queryKeys.messages(match.id) });
    queryClient.removeQueries({ queryKey: queryKeys.contact(match.id) });
    void queryClient.invalidateQueries({ queryKey: queryKeys.matches, exact: true });
    router.replace("/matches");
  }, [match.id, queryClient, router]);

  return (
    <div className="flex h-full min-h-0 flex-col lg:grid lg:h-auto lg:min-h-0 lg:flex-1 lg:grid-cols-[23rem_minmax(0,1fr)] lg:gap-5">
      <MatchListPane matches={matches} currentId={match.id} />
      <div className="flex min-h-0 flex-1 flex-col">
        <ChatPane key={match.id} match={match} me={me} initialMessages={initialMessages} initialContact={initialContact} onClosed={onClosed} />
      </div>
    </div>
  );
}
