import { ageSentence, isYoungerThanTwelveMonths, longDate, monthsBetween } from "./dog-dates";

describe("dog dates", () => {
  it("counts whole months like the API", () => {
    expect(monthsBetween("2025-12-10", "2026-12-09")).toBe(11);
    expect(monthsBetween("2025-12-09", "2026-12-09")).toBe(12);
    expect(isYoungerThanTwelveMonths("2026-05-20", "2026-12-09")).toBe(true);
    expect(isYoungerThanTwelveMonths("2025-12-09", "2026-12-09")).toBe(false);
  });

  it("writes dates and ages in Spanish", () => {
    expect(longDate("2023-10-05")).toBe("5 de octubre de 2023");
    expect(ageSentence("3 años")).toBe("Tiene 3 años");
    expect(ageSentence("Menos de 1 mes")).toBe("Tiene menos de 1 mes");
  });
});
