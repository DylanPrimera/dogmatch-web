import type { InfiniteData } from "@tanstack/react-query";
import type { ChatMessage, MessagePage } from "@/interfaces/chat";

export type MessagesData = InfiniteData<MessagePage, string | null>;

function newestFirst(left: ChatMessage, right: ChatMessage): number {
  return right.createdAt.localeCompare(left.createdAt) || right.id.localeCompare(left.id);
}

export function mergeMessages(data: MessagesData | undefined, incoming: ChatMessage[]): MessagesData | undefined {
  const current = data ?? { pages: [{ items: [], nextCursor: null }], pageParams: [null] };
  const known = new Set(current.pages.flatMap((page) => page.items.map((item) => item.id)));
  const fresh = incoming.filter((message, index) => !known.has(message.id) && incoming.findIndex((other) => other.id === message.id) === index);
  if (fresh.length === 0) return data ?? current;
  const [first, ...rest] = current.pages;
  return { ...current, pages: [{ ...first, items: [...fresh, ...first.items].sort(newestFirst) }, ...rest] };
}

export function chronological(data: { pages: MessagePage[] } | undefined): ChatMessage[] {
  if (!data) return [];
  const unique = new Map(data.pages.flatMap((page) => page.items).map((message) => [message.id, message]));
  return [...unique.values()].sort(newestFirst).reverse();
}
