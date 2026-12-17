import { render, screen } from "@testing-library/react";
import { MatchSheet } from "../match-sheet/match-sheet";
import { MatchAvatars } from "./match-avatars";

const match = {
  id: "match-1",
  myDog: { id: "luna", name: "Luna", photoUrl: "https://img.test/luna.jpg", breedName: "Golden Retriever" },
  otherDog: { id: "max", name: "Max", photoUrl: "https://img.test/max.jpg", breedName: "Golden Retriever" },
  otherOwnerId: "user-max",
  otherOwnerLabel: "Dueño de Max",
  lastMessage: null,
  createdAt: "2026-12-09T15:00:00.000Z",
};

describe("MatchAvatars", () => {
  it("hides the decorative pair and heart from assistive technology", () => {
    render(<MatchAvatars myPhotoUrl="https://img.test/luna.jpg" otherPhotoUrl={null} />);
    const avatars = screen.getByTestId("match-avatars");
    expect(avatars).toHaveAttribute("aria-hidden", "true");
    expect(avatars.querySelectorAll("img")).toHaveLength(1);
    expect(avatars.querySelector(".pair-heart svg")).not.toBeNull();
  });

  it("names the pair in the match sheet", () => {
    render(<MatchSheet match={match} onClose={() => undefined} />);
    expect(screen.getByRole("dialog", { name: "Luna y Max hicieron match" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ir al chat" })).toHaveAttribute("href", "/matches/match-1");
  });
});
