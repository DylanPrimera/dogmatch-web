import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import type { Me } from "@/interfaces/user";
import { useContact } from "./use-contact";

const acceptContact = vi.fn();
const updateMe = vi.fn();
vi.mock("@/actions/contact/accept-contact", () => ({ acceptContact: (...args: unknown[]) => acceptContact(...args) }));
vi.mock("@/actions/contact/revoke-contact", () => ({ revokeContact: vi.fn() }));
vi.mock("@/actions/contact/get-contact", () => ({ getContact: vi.fn() }));
vi.mock("@/actions/users/update-me", () => ({ updateMe: (...args: unknown[]) => updateMe(...args) }));

const me = { id: "user-luna", whatsappNumber: null } as Me;
const none = { mine: "NONE", other: "NONE", otherWhatsapp: null } as const;
const waiting = { mine: "ACCEPTED", other: "NONE", otherWhatsapp: null } as const;

function setup(whatsappNumber: string | null) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: Number.POSITIVE_INFINITY } } });
  const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  return renderHook(() => useContact({ matchId: "match-1", me: { ...me, whatsappNumber }, initialContact: none, onDissolved: vi.fn() }), { wrapper });
}

describe("useContact", () => {
  beforeEach(() => {
    acceptContact.mockReset();
    updateMe.mockReset();
  });

  it("asks for the number before accepting when the profile has none", () => {
    const { result } = setup(null);
    act(() => result.current.onAccept());
    expect(result.current.ask.open).toBe(true);
    expect(acceptContact).not.toHaveBeenCalled();
  });

  it("saves the number and then accepts to share", async () => {
    updateMe.mockResolvedValue({ ok: true, data: { ...me, whatsappNumber: "+573001234567" } });
    acceptContact.mockResolvedValue({ ok: true, data: waiting });
    const { result } = setup(null);
    act(() => result.current.onAccept());
    act(() => result.current.ask.onSubmit("300 123 4567"));
    await waitFor(() => expect(result.current.contact).toEqual(waiting));
    expect(updateMe).toHaveBeenCalledWith({ whatsappNumber: "300 123 4567" });
    expect(acceptContact).toHaveBeenCalledWith("match-1");
    expect(result.current.ask.open).toBe(false);
  });

  it("keeps the sheet open with the error when the number is invalid", async () => {
    updateMe.mockResolvedValue({ ok: false, error: { code: "WHATSAPP_INVALID" } });
    const { result } = setup(null);
    act(() => result.current.onAccept());
    act(() => result.current.ask.onSubmit("300"));
    await waitFor(() => expect(result.current.ask.errorCode).toBe("WHATSAPP_INVALID"));
    expect(result.current.ask.open).toBe(true);
    expect(acceptContact).not.toHaveBeenCalled();
  });

  it("accepts right away when the profile has a number", async () => {
    acceptContact.mockResolvedValue({ ok: true, data: waiting });
    const { result } = setup("+573001234567");
    act(() => result.current.onAccept());
    await waitFor(() => expect(result.current.contact).toEqual(waiting));
    expect(result.current.ask.open).toBe(false);
  });
});
