import { showsBottomNav } from "./navigation";

describe("showsBottomNav", () => {
  it("hides the bottom bar inside a chat only", () => {
    expect(showsBottomNav("/matches/match-1")).toBe(false);
    expect(showsBottomNav("/matches")).toBe(true);
    expect(showsBottomNav("/discover")).toBe(true);
  });
});
