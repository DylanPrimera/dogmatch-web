import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { PublicDog } from "@/interfaces/discovery";
import { Deck } from "./deck";

const likeDog = vi.fn();
const passDog = vi.fn();
const getDiscovery = vi.fn();

vi.mock("@/actions/discovery/like-dog", () => ({ likeDog: (...args: unknown[]) => likeDog(...args) }));
vi.mock("@/actions/discovery/pass-dog", () => ({ passDog: (...args: unknown[]) => passDog(...args) }));
vi.mock("@/actions/discovery/get-discovery", () => ({ getDiscovery: (...args: unknown[]) => getDiscovery(...args) }));

function dog(id: string, name: string): PublicDog {
  return {
    id,
    name,
    breed: { slug: "golden-retriever", name: "Golden Retriever", isMixed: false },
    sex: "MALE",
    ageLabel: "2 años",
    distanceBand: "KM_5_10",
    municipalityName: "Cartagena de Indias",
    bio: null,
    photos: [
      { id: `${id}-1`, url: `https://img.test/${id}-1.jpg`, position: 0 },
      { id: `${id}-2`, url: `https://img.test/${id}-2.jpg`, position: 1 },
    ],
    verification: { kinds: ["VACCINATION_CARD"] },
  };
}

const activeDog = { id: "luna", name: "Luna", breedName: "Golden Retriever" };

function renderDeck(remaining = 38, dogs = [dog("max", "Max"), dog("toby", "Toby")]) {
  return render(<Deck activeDog={activeDog} initialDogs={dogs} initialRemaining={remaining} limit={50} />);
}

describe("Deck", () => {
  beforeEach(() => {
    likeDog.mockReset().mockResolvedValue({ ok: true, data: { matched: false, likesRemainingToday: 37 } });
    passDog.mockReset().mockResolvedValue({ ok: true, data: null });
    getDiscovery.mockReset().mockResolvedValue({ ok: true, data: [] });
  });

  it("shows the card with distance, verification and the like counter", () => {
    renderDeck();
    expect(screen.getByRole("heading", { name: "Max" })).toBeInTheDocument();
    expect(screen.getByText("A 5–10 km de ti")).toBeInTheDocument();
    expect(screen.getByText("Verificado · Vacunas")).toBeInTheDocument();
    expect(screen.getByText("38 de 50")).toBeInTheDocument();
  });

  it("passes with the left arrow", async () => {
    renderDeck();
    fireEvent.keyDown(document.body, { key: "ArrowLeft" });
    expect(passDog).toHaveBeenCalledWith("luna", "max");
    expect(await screen.findByRole("heading", { name: "Toby" })).toBeInTheDocument();
  });

  it("likes with the right arrow and updates the counter", async () => {
    renderDeck();
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    expect(likeDog).toHaveBeenCalledWith("luna", "max", "DISCOVERY");
    expect(await screen.findByText("37 de 50")).toBeInTheDocument();
  });

  it("disables Me gusta but keeps Pasar at the daily limit", async () => {
    renderDeck(0);
    expect(screen.getByRole("button", { name: "Me gusta" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Pasar" })).toBeEnabled();
    expect(screen.getByText(/Puedes seguir pasando perros/)).toBeInTheDocument();
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    expect(likeDog).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Pasar" }));
    expect(passDog).toHaveBeenCalledWith("luna", "max");
  });

  it("returns the dog and locks likes when the server reports the limit", async () => {
    likeDog.mockResolvedValue({ ok: false, error: { statusCode: 429, code: "LIKE_LIMIT_REACHED", message: "", details: [] } });
    renderDeck(1);
    fireEvent.click(screen.getByRole("button", { name: "Me gusta" }));
    expect(await screen.findByText("0 de 50")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Max" })).toBeInTheDocument();
  });

  it("opens the match sheet on a match", async () => {
    likeDog.mockResolvedValue({
      ok: true,
      data: {
        matched: true,
        likesRemainingToday: 37,
        match: {
          id: "match-1",
          myDog: { id: "luna", name: "Luna", photoUrl: null, breedName: "Golden Retriever" },
          otherDog: { id: "max", name: "Max", photoUrl: null, breedName: "Golden Retriever" },
          otherOwnerId: "user-max",
          otherOwnerLabel: "Dueño de Max",
          lastMessage: null,
          createdAt: "2026-12-09T15:00:00.000Z",
        },
      },
    });
    renderDeck();
    fireEvent.click(screen.getByRole("button", { name: "Me gusta" }));
    expect(await screen.findByRole("dialog", { name: "Luna y Max hicieron match" })).toBeInTheDocument();
  });

  it("shows the empty state when no dogs are left", async () => {
    renderDeck(38, [dog("max", "Max")]);
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Pasar" }));
    });
    await waitFor(() => expect(getDiscovery).toHaveBeenCalledWith("luna"));
    expect(await screen.findByRole("heading", { name: "Por ahora no hay más perros" })).toBeInTheDocument();
    expect(screen.getByText(/Ya viste todos los Golden Retriever disponibles para Luna/)).toBeInTheDocument();
  });
});
