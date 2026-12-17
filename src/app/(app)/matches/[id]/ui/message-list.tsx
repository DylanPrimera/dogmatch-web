"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { ChatMessage } from "@/interfaces/chat";
import { bogotaDay, messageDayLabel, messageTime } from "@/utils/chat-time";
import { firstMessagePrompt } from "../../ui/match-row";

interface MessageListProps {
  messages: ChatMessage[];
  otherOwnerLabel: string;
  hasOlder: boolean;
  loadingOlder: boolean;
  onLoadOlder: () => void;
}

interface DayGroup {
  day: string;
  label: string;
  messages: ChatMessage[];
}

function groupByDay(messages: ChatMessage[]): DayGroup[] {
  const groups: DayGroup[] = [];
  for (const message of messages) {
    const day = bogotaDay(message.createdAt);
    const last = groups.at(-1);
    if (last && last.day === day) last.messages.push(message);
    else groups.push({ day, label: messageDayLabel(message.createdAt), messages: [message] });
  }
  return groups;
}

export function MessageList({ messages, otherOwnerLabel, hasOlder, loadingOlder, onLoadOlder }: MessageListProps) {
  const scrollRef = useRef<HTMLElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const newestId = messages.at(-1)?.id;
  const oldestId = messages[0]?.id;
  const previous = useRef<{ newestId?: string; oldestId?: string; height: number }>({ height: 0 });

  useLayoutEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller) return;
    const before = previous.current;
    if (before.newestId !== newestId) scroller.scrollTop = scroller.scrollHeight;
    else if (before.oldestId !== oldestId) scroller.scrollTop += scroller.scrollHeight - before.height;
    previous.current = { newestId, oldestId, height: scroller.scrollHeight };
  }, [newestId, oldestId]);

  useEffect(() => {
    const target = topRef.current;
    if (!target || !hasOlder || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting) && !loadingOlder) onLoadOlder();
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasOlder, loadingOlder, onLoadOlder]);

  return (
    <section ref={scrollRef} aria-label="Mensajes" className="min-h-0 flex-1 overflow-y-auto bg-paper px-4 py-5 lg:border-x lg:border-line lg:bg-card">
      <div ref={topRef} aria-hidden="true" />
      {messages.length === 0 ? <p className="text-center text-[13px] text-ink-2">{firstMessagePrompt}</p> : null}
      {groupByDay(messages).map((group, index) => (
        <div key={group.day} className={index > 0 ? "mt-5" : undefined}>
          <p className="mb-5 text-center text-[13px] text-ink-2" suppressHydrationWarning>
            {group.label}
          </p>
          <ul className="grid gap-3">
            {group.messages.map((message) => (
              <li key={message.id} className={`message-enter ${message.mine ? "flex justify-end" : "flex"}`}>
                <div className={`${message.mine ? "bubble-me" : "bubble-them"} max-w-[82%] px-4 py-2.5 lg:max-w-[70%]`}>
                  <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed">
                    <span className="sr-only">{message.mine ? "Tú: " : `${otherOwnerLabel}: `}</span>
                    {message.body}
                  </p>
                  <p className={`mt-0.5 text-right text-xs ${message.mine ? "text-on-accent/85" : "text-ink-2"}`} suppressHydrationWarning>
                    {messageTime(message.createdAt)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
