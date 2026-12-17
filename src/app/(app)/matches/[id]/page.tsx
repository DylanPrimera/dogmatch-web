import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getMessages } from "@/actions/chat/get-messages";
import { getContact } from "@/actions/contact/get-contact";
import { getMatches } from "@/actions/matches/get-matches";
import { getMe } from "@/actions/users/get-me";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { ChatView } from "./ui/chat-view";

export const metadata: Metadata = { title: "Chat" };

export default async function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [messages, contact, matches, me] = await Promise.all([getMessages(id), getContact(id), getMatches(), getMe()]);
  if (!messages.ok && messages.error.code === "MATCH_DISSOLVED") redirect("/matches");
  if (!messages.ok && messages.error.code === "MATCH_NOT_FOUND") notFound();
  const error = [messages, contact, matches, me].find((result) => !result.ok);
  const match = matches.ok ? matches.data.find((summary) => summary.id === id) : undefined;
  if (!error && !match) notFound();
  return (
    <div className="flex h-full flex-col px-0 lg:px-8 lg:py-6">
      {error && !error.ok ? (
        <div className="px-5 pt-5">
          <ApiErrorPanel error={error.error} />
        </div>
      ) : messages.ok && contact.ok && matches.ok && me.ok && match ? (
        <ChatView match={match} matches={matches.data} me={me.data} initialMessages={messages.data} initialContact={contact.data} />
      ) : null}
    </div>
  );
}
