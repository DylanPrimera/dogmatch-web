import { dragTransform, stampFor, swipeDecision } from "./swipe-gesture";

describe("swipe gesture", () => {
  it("likes past a quarter of the card to the right", () => {
    expect(swipeDecision(110, 400)).toBe("like");
    expect(swipeDecision(90, 400)).toBeNull();
  });

  it("passes past a quarter of the card to the left", () => {
    expect(swipeDecision(-100, 400)).toBe("pass");
  });

  it("needs at least 80 px on narrow cards", () => {
    expect(swipeDecision(70, 200)).toBeNull();
    expect(swipeDecision(-80, 200)).toBe("pass");
  });

  it("shows the stamp of the direction being dragged", () => {
    expect(stampFor(30)).toBe("like");
    expect(stampFor(-30)).toBe("pass");
    expect(stampFor(10)).toBeNull();
  });

  it("moves and tilts the card while dragging", () => {
    expect(dragTransform(48)).toBe("translateX(48px) rotate(2deg)");
    expect(dragTransform(0)).toBeUndefined();
  });
});
