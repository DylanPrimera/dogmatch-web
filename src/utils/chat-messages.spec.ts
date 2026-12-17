import type { ChatMessage, MessagePage } from "@/interfaces/chat";
import { chronological, mergeMessages } from "./chat-messages";

const message = (id: string, createdAt: string, mine = false): ChatMessage => ({ id, body: `Texto ${id}`, createdAt, mine });

function data(pages: MessagePage[]) {
  return { pages, pageParams: pages.map((_, index) => (index === 0 ? null : `cursor-${index}`)) };
}

describe("mergeMessages", () => {
  it("adds a new message at the top of the newest page", () => {
    const merged = mergeMessages(data([{ items: [message("b", "2026-12-09T15:01:00.000Z")], nextCursor: null }]), [
      message("c", "2026-12-09T15:02:00.000Z", true),
    ]);
    expect(merged?.pages[0].items.map((item) => item.id)).toEqual(["c", "b"]);
  });

  it("ignores a message that is already there", () => {
    const start = data([
      { items: [message("d", "2026-12-09T15:03:00.000Z")], nextCursor: "d" },
      { items: [message("a", "2026-12-09T15:00:00.000Z")], nextCursor: null },
    ]);
    const merged = mergeMessages(start, [message("d", "2026-12-09T15:03:00.000Z"), message("a", "2026-12-09T15:00:00.000Z")]);
    expect(merged).toBe(start);
  });

  it("keeps the newest page ordered when missed messages arrive after reconnecting", () => {
    const merged = mergeMessages(data([{ items: [message("e", "2026-12-09T15:04:00.000Z")], nextCursor: null }]), [
      message("f", "2026-12-09T15:05:00.000Z"),
      message("e", "2026-12-09T15:04:00.000Z"),
      message("d", "2026-12-09T15:03:00.000Z"),
    ]);
    expect(merged?.pages[0].items.map((item) => item.id)).toEqual(["f", "e", "d"]);
  });

  it("starts the cache when there is none", () => {
    expect(mergeMessages(undefined, [message("a", "2026-12-09T15:00:00.000Z")])?.pages[0].items).toHaveLength(1);
  });
});

describe("chronological", () => {
  it("lists every page from oldest to newest", () => {
    const pages = data([
      { items: [message("d", "2026-12-09T15:03:00.000Z"), message("c", "2026-12-09T15:02:00.000Z")], nextCursor: "c" },
      { items: [message("b", "2026-12-09T15:01:00.000Z"), message("a", "2026-12-09T15:00:00.000Z")], nextCursor: null },
    ]);
    expect(chronological(pages).map((item) => item.id)).toEqual(["a", "b", "c", "d"]);
  });
});
