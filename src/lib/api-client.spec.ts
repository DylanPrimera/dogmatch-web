import { apiFetch } from "./api-client";

vi.mock("@clerk/nextjs/server", () => ({
  auth: async () => ({ getToken: async () => "session-token" }),
}));

describe("apiFetch", () => {
  beforeEach(() => {
    vi.stubEnv("API_URL", "http://api.test");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("sends the Clerk token and returns the data", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: "user-1" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const result = await apiFetch<{ id: string }>("/users/me");
    expect(result).toEqual({ ok: true, data: { id: "user-1" } });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("http://api.test/api/v1/users/me");
    expect((init.headers as Headers).get("Authorization")).toBe("Bearer session-token");
  });

  it("maps a Nest error response to ApiError", async () => {
    const body = {
      statusCode: 400,
      code: "WHATSAPP_INVALID",
      message: "WhatsApp number must have 10 digits",
      details: [],
      path: "/api/v1/users/me",
      timestamp: "2026-12-09T15:00:00.000Z",
    };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status: 400 })));
    const result = await apiFetch("/users/me", { method: "PATCH", body: "{}" });
    expect(result).toEqual({
      ok: false,
      error: { statusCode: 400, code: "WHATSAPP_INVALID", message: "WhatsApp number must have 10 digits", details: [] },
    });
  });

  it("maps a non JSON failure to a generic error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Bad gateway", { status: 502 })));
    const result = await apiFetch("/users/me");
    expect(result).toMatchObject({ ok: false, error: { statusCode: 502, code: "INTERNAL_ERROR" } });
  });
});
