import { adminClock, adminDateTime, dateOnlyShort, dayMonth, dayMonthYear, longDate, waitingLabel } from "./moderation-dates";

describe("moderation dates", () => {
  it("writes short dates in Bogotá", () => {
    expect(dayMonthYear("2026-12-03T03:00:00.000Z")).toBe("2 dic 2026");
    expect(dayMonth("2026-12-01T15:00:00.000Z")).toBe("1 dic");
  });

  it("writes a declared birth date", () => {
    expect(dateOnlyShort("2024-03-14")).toBe("14 mar 2024");
  });

  it("writes the expiry date in words", () => {
    expect(longDate("2027-03-14")).toBe("14 de marzo de 2027");
  });

  it("writes admin times with a.m. and p.m.", () => {
    expect(adminClock("2026-12-08T20:14:00.000Z")).toBe("3:14 p. m.");
    expect(adminDateTime("2026-12-08T20:14:00.000Z")).toBe("8 dic 2026, 3:14 p. m.");
    expect(adminClock("2026-12-08T14:05:00.000Z")).toBe("9:05 a. m.");
  });

  it("writes the waiting time", () => {
    expect(waitingLabel(20)).toBe("Hace 20 h");
  });
});
