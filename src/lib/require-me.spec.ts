import { getMe } from "@/actions/users/get-me";
import type { Me } from "@/interfaces/user";
import { requireMe } from "./require-me";

const authMock = vi.fn();

vi.mock("@clerk/nextjs/server", () => ({ auth: () => authMock() }));
vi.mock("@/actions/users/get-me", () => ({ getMe: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`NEXT_REDIRECT:${url}`);
  },
}));

const me = { id: "user-1", onboardingStep: "DONE" } as unknown as Me;

function apiError(code: string, statusCode: number) {
  return { ok: false as const, error: { statusCode, code, message: "", details: [] } };
}

describe("requireMe", () => {
  beforeEach(() => {
    authMock.mockReset();
    vi.mocked(getMe).mockReset();
  });

  it("returns the current user", async () => {
    authMock.mockResolvedValue({ userId: "clerk-1" });
    vi.mocked(getMe).mockResolvedValue({ ok: true, data: me });
    await expect(requireMe()).resolves.toEqual({ me, error: null });
  });

  it("redirects to /auth/login when there is no Clerk session", async () => {
    authMock.mockResolvedValue({ userId: null });
    await expect(requireMe()).rejects.toThrow("NEXT_REDIRECT:/auth/login");
    expect(getMe).not.toHaveBeenCalled();
  });

  it("returns a session validation error without redirecting when the session exists and the API rejects authentication", async () => {
    authMock.mockResolvedValue({ userId: "clerk-1" });
    vi.mocked(getMe).mockResolvedValue(apiError("UNAUTHENTICATED", 401));
    const result = await requireMe();
    expect(result.me).toBeNull();
    expect(result.error?.code).toBe("SESSION_VALIDATION_FAILED");
  });

  it("returns ACCOUNT_DELETED so the panel signs the user out automatically", async () => {
    authMock.mockResolvedValue({ userId: "clerk-1" });
    vi.mocked(getMe).mockResolvedValue(apiError("ACCOUNT_DELETED", 401));
    const result = await requireMe();
    expect(result.error?.code).toBe("ACCOUNT_DELETED");
  });

  it("redirects closed accounts to /account-closed", async () => {
    authMock.mockResolvedValue({ userId: "clerk-1" });
    vi.mocked(getMe).mockResolvedValue(apiError("ACCOUNT_CLOSED", 403));
    await expect(requireMe()).rejects.toThrow("NEXT_REDIRECT:/account-closed");
  });
});
