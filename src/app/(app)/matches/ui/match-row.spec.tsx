import { render, screen } from "@testing-library/react";
import { MatchRow } from "./match-row";

const match = {
  id: "match-1",
  myDog: { id: "luna", name: "Luna", photoUrl: "https://img.test/luna.jpg", breedName: "Golden Retriever" },
  otherDog: { id: "max", name: "Max", photoUrl: "https://img.test/max.jpg", breedName: "Golden Retriever" },
  otherOwnerId: "user-max",
  otherOwnerLabel: "Dueño de Max",
  lastMessage: null,
  createdAt: "2026-12-09T15:50:00.000Z",
};

describe("MatchRow", () => {
  it("names the pair and links to the chat", () => {
    render(
      <ul>
        <MatchRow match={match} />
      </ul>,
    );
    const link = screen.getByRole("link", { name: /Luna y Max/ });
    expect(link).toHaveAttribute("href", "/matches/match-1");
    expect(screen.getByText("Dueño de Max · Golden Retriever")).toBeInTheDocument();
    expect(screen.getByText("Hicieron match. Escribe el primer mensaje.")).toBeInTheDocument();
  });

  it("previews the last message", () => {
    render(
      <ul>
        <MatchRow match={{ ...match, lastMessage: { body: "Hola, ¿cómo va Luna?", createdAt: "2026-12-09T15:50:00.000Z", mine: false } }} />
      </ul>,
    );
    expect(screen.getByText("Hola, ¿cómo va Luna?")).toBeInTheDocument();
  });
});
