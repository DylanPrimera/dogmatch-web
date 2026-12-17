import { QueryClient, QueryClientProvider, type InfiniteData } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import type { Socket } from "socket.io-client";
import type { ChatMessage, MessagePage } from "@/interfaces/chat";
import { queryKeys } from "@/lib/query-keys";
import { useChatSocket } from "./use-chat-socket";

const getMessages = vi.fn();
vi.mock("@/actions/chat/get-messages", () => ({ getMessages: (...args: unknown[]) => getMessages(...args) }));

type Listener = (...args: unknown[]) => void;

class FakeSocket {
  connected = true;
  readonly listeners = new Map<string, Set<Listener>>();
  readonly sent: { event: string; payload: unknown }[] = [];
  ack: unknown = { ok: true };

  on(event: string, listener: Listener) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)?.add(listener);
    return this;
  }

  off(event: string, listener: Listener) {
    this.listeners.get(event)?.delete(listener);
    return this;
  }

  timeout() {
    return this;
  }

  async emitWithAck(event: string, payload: unknown) {
    this.sent.push({ event, payload });
    return this.ack;
  }

  serverEmit(event: string, payload?: unknown) {
    for (const listener of this.listeners.get(event) ?? []) listener(payload);
  }
}

const message = (id: string, createdAt: string): ChatMessage => ({ id, body: `Texto ${id}`, createdAt, mine: false });

function setup() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  client.setQueryData<InfiniteData<MessagePage, string | null>>(queryKeys.messages("match-1"), {
    pages: [{ items: [message("a", "2026-12-09T15:00:00.000Z")], nextCursor: null }],
    pageParams: [null],
  });
  const socket = new FakeSocket();
  const onDissolved = vi.fn();
  const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  const hook = renderHook(() => useChatSocket("match-1", socket as unknown as Socket, { onDissolved }), { wrapper });
  const ids = () =>
    client.getQueryData<InfiniteData<MessagePage, string | null>>(queryKeys.messages("match-1"))?.pages.flatMap((page) => page.items.map((item) => item.id));
  return { client, socket, onDissolved, hook, ids };
}

describe("useChatSocket", () => {
  beforeEach(() => {
    getMessages.mockReset();
  });

  it("joins the match room", async () => {
    const { socket } = setup();
    await waitFor(() => expect(socket.sent).toEqual([{ event: "match:join", payload: { matchId: "match-1" } }]));
  });

  it("paints a duplicated message:new only once", () => {
    const { socket, ids } = setup();
    const payload = { matchId: "match-1", message: message("b", "2026-12-09T15:01:00.000Z") };
    act(() => {
      socket.serverEmit("message:new", payload);
      socket.serverEmit("message:new", payload);
    });
    expect(ids()).toEqual(["b", "a"]);
  });

  it("ignores messages of other matches", () => {
    const { socket, ids } = setup();
    act(() => socket.serverEmit("message:new", { matchId: "match-2", message: message("z", "2026-12-09T15:01:00.000Z") }));
    expect(ids()).toEqual(["a"]);
  });

  it("fetches what was missed when it reconnects and merges it", async () => {
    const { socket, ids } = setup();
    getMessages.mockResolvedValue({
      ok: true,
      data: { items: [message("c", "2026-12-09T15:02:00.000Z"), message("a", "2026-12-09T15:00:00.000Z")], nextCursor: null },
    });
    act(() => socket.serverEmit("connect"));
    await waitFor(() => expect(ids()).toEqual(["c", "a"]));
    expect(getMessages).toHaveBeenCalledWith("match-1");
    expect(socket.sent.filter((sent) => sent.event === "match:join")).toHaveLength(2);
  });

  it("closes the chat when the match is dissolved", () => {
    const { socket, onDissolved } = setup();
    act(() => socket.serverEmit("match:dissolved", { matchId: "match-1" }));
    expect(onDissolved).toHaveBeenCalled();
  });

  it("sends a message and adds it once even if the room echoes it", async () => {
    const { socket, hook, ids } = setup();
    const sent = { ...message("d", "2026-12-09T15:03:00.000Z"), mine: true };
    socket.ack = { ok: true, message: sent };
    await act(async () => {
      expect(await hook.result.current.send("Hola")).toEqual({ ok: true, message: sent });
    });
    act(() => socket.serverEmit("message:new", { matchId: "match-1", message: sent }));
    expect(ids()).toEqual(["d", "a"]);
    expect(socket.sent.at(-1)).toEqual({ event: "message:send", payload: { matchId: "match-1", body: "Hola" } });
  });

  it("does not try to send without a connection", async () => {
    const { socket, hook } = setup();
    socket.connected = false;
    expect(await hook.result.current.send("Hola")).toEqual({ ok: false, code: "API_UNAVAILABLE" });
  });
});
