import { matchTimeLabel } from "./match-time";

const now = new Date("2026-12-09T20:00:00.000Z");

describe("matchTimeLabel", () => {
  it("shows the hour for today in Bogotá", () => {
    expect(matchTimeLabel("2026-12-09T15:50:00.000Z", now)).toBe("10:50");
  });

  it("shows Ayer for yesterday", () => {
    expect(matchTimeLabel("2026-12-08T15:00:00.000Z", now)).toBe("Ayer");
  });

  it("shows the weekday within the last week", () => {
    expect(matchTimeLabel("2026-12-07T15:00:00.000Z", now)).toBe("Lun");
  });

  it("shows the day and month for older dates", () => {
    expect(matchTimeLabel("2026-12-01T15:00:00.000Z", now)).toBe("1 dic");
  });
});
