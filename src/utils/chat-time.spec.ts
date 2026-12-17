import { messageDayLabel, messageTime } from "./chat-time";

const now = new Date("2026-12-09T20:00:00.000Z");

describe("chat time labels", () => {
  it("shows the Bogotá hour of each message", () => {
    expect(messageTime("2026-12-09T15:42:00.000Z")).toBe("10:42");
  });

  it("names the day of a group of messages", () => {
    expect(messageDayLabel("2026-12-09T15:42:00.000Z", now)).toBe("Hoy");
    expect(messageDayLabel("2026-12-08T15:42:00.000Z", now)).toBe("Ayer");
    expect(messageDayLabel("2026-12-01T15:42:00.000Z", now)).toBe("1 dic");
    expect(messageDayLabel("2026-12-10T03:00:00.000Z", now)).toBe("Hoy");
  });
});
