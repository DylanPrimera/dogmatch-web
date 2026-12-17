"use client";

import { IconArrowLeft } from "@tabler/icons-react";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getMessages } from "@/actions/chat/get-messages";
import { undoMatch } from "@/actions/matches/undo-match";
import { blockOwner } from "@/actions/moderation/block-owner";
import { MatchAvatars } from "@/components/matches/match-avatars/match-avatars";
import { Notice } from "@/components/ui/notice/notice";
import type { ContactStatus, MessagePage } from "@/interfaces/chat";
import type { MatchSummary } from "@/interfaces/matches";
import type { Me } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";
import { useChatSocketConnection } from "@/store/chat-socket-context";
import { chronological } from "@/utils/chat-messages";
import { BlockDialog } from "./block-dialog";
import { ChatMenu } from "./chat-menu";
import { Composer } from "./composer";
import { MessageList } from "./message-list";
import { ReportDialog } from "./report-dialog";
import { UndoMatchDialog } from "./undo-match-dialog";
import { useChatSocket } from "./use-chat-socket";
import { useContact } from "./use-contact";
import { WhatsappBanner } from "./whatsapp-banner";
import { WhatsappNumberSheet } from "./whatsapp-number-sheet";

interface ChatPaneProps {
  match: MatchSummary;
  me: Me;
  initialMessages: MessagePage;
  initialContact: ContactStatus;
  onClosed: () => void;
}

export function ChatPane({ match, me, initialMessages, initialContact, onClosed }: ChatPaneProps) {
  const socket = useChatSocketConnection();
  const queryClient = useQueryClient();
  const [undoOpen, setUndoOpen] = useState(false);
  const [blockOpen, setBlockOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reported, setReported] = useState(false);
  const { send } = useChatSocket(match.id, socket, { onDissolved: onClosed });
  const contact = useContact({ matchId: match.id, me, initialContact, onDissolved: onClosed });

  const messages = useInfiniteQuery({
    queryKey: queryKeys.messages(match.id),
    queryFn: async ({ pageParam }) => {
      const result = await getMessages(match.id, pageParam ?? undefined);
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    initialPageParam: null as string | null,
    getNextPageParam: (page) => page.nextCursor,
    initialData: { pages: [initialMessages], pageParams: [null as string | null] },
    staleTime: Number.POSITIVE_INFINITY,
  });

  useEffect(() => () => queryClient.removeQueries({ queryKey: queryKeys.messages(match.id) }), [match.id, queryClient]);

  const undo = useMutation({
    mutationFn: () => undoMatch(match.id),
    onSuccess: (result) => {
      if (result.ok || result.error.code === "MATCH_NOT_FOUND") onClosed();
    },
  });
  const undoError = undo.data && !undo.data.ok ? undo.data.error.code : null;

  const block = useMutation({
    mutationFn: () => blockOwner(match.otherOwnerId),
    onSuccess: (result) => {
      if (result.ok) onClosed();
    },
  });
  const blockError = block.data && !block.data.ok ? block.data.error.code : null;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="relative z-20 flex items-center gap-2 border-b border-line bg-paper px-3 py-3 lg:rounded-t-2xl lg:border lg:bg-card lg:px-4">
        <Link
          href="/matches"
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink no-underline hover:bg-ivory lg:hidden"
          aria-label="Volver a matches"
        >
          <IconArrowLeft className="size-6 shrink-0" aria-hidden="true" />
        </Link>
        <MatchAvatars myPhotoUrl={match.myDog.photoUrl} otherPhotoUrl={match.otherDog.photoUrl} size="header" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-xl font-bold leading-tight tracking-[-0.02em]">
            {match.myDog.name} y {match.otherDog.name}
          </h1>
          <p className="truncate text-sm text-ink-2">
            {match.otherOwnerLabel}
            <span className="hidden sm:inline"> · {match.otherDog.breedName}</span>
          </p>
        </div>
        <ChatMenu onUndo={() => setUndoOpen(true)} onBlock={() => setBlockOpen(true)} onReport={() => setReportOpen(true)} />
      </header>

      {reported ? (
        <div className="px-3 pt-3 lg:px-0">
          <Notice tone="success">Enviamos tu reporte. Un administrador lo revisa.</Notice>
        </div>
      ) : null}

      <WhatsappBanner
        contact={contact.contact}
        otherDogName={match.otherDog.name}
        pending={contact.pending}
        errorCode={contact.errorCode}
        onAccept={contact.onAccept}
        onRevoke={contact.onRevoke}
      />

      <MessageList
        messages={chronological(messages.data)}
        otherOwnerLabel={match.otherOwnerLabel}
        hasOlder={messages.hasNextPage}
        loadingOlder={messages.isFetchingNextPage}
        onLoadOlder={() => void messages.fetchNextPage()}
      />

      <Composer onSend={send} />

      <UndoMatchDialog
        open={undoOpen}
        myDogName={match.myDog.name}
        otherDogName={match.otherDog.name}
        pending={undo.isPending}
        errorCode={undoError}
        onConfirm={() => undo.mutate()}
        onClose={() => setUndoOpen(false)}
      />
      <BlockDialog
        open={blockOpen}
        otherDogName={match.otherDog.name}
        pending={block.isPending}
        errorCode={blockError}
        onConfirm={() => block.mutate()}
        onClose={() => setBlockOpen(false)}
      />
      <ReportDialog
        open={reportOpen}
        matchId={match.id}
        otherDogName={match.otherDog.name}
        onClose={() => setReportOpen(false)}
        onReported={() => {
          setReportOpen(false);
          setReported(true);
        }}
      />
      <WhatsappNumberSheet {...contact.ask} />
    </div>
  );
}
