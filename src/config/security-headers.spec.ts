import { securityHeaders } from "./security-headers";

describe("securityHeaders", () => {
  const byKey = Object.fromEntries(securityHeaders.map((header) => [header.key, header.value]));

  it("forbids framing, sniffing and leaking full referrers", () => {
    expect(byKey["X-Frame-Options"]).toBe("DENY");
    expect(byKey["X-Content-Type-Options"]).toBe("nosniff");
    expect(byKey["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(byKey["Strict-Transport-Security"]).toBe("max-age=63072000; includeSubDomains");
  });

  it("only lets the app itself ask for the location", () => {
    expect(byKey["Permissions-Policy"]).toBe("camera=(), microphone=(), geolocation=(self)");
  });
});
