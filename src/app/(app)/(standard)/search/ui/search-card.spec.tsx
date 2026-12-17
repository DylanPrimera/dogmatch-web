import { fireEvent, render, screen } from "@testing-library/react";
import type { SearchItem } from "@/interfaces/discovery";
import { SearchCard } from "./search-card";

function item(overrides: Partial<SearchItem> = {}): SearchItem {
  return {
    id: "max",
    name: "Max",
    breed: { slug: "golden-retriever", name: "Golden Retriever", isMixed: false },
    sex: "MALE",
    ageLabel: "2 años",
    distanceBand: "LT_5",
    municipalityName: "Cartagena de Indias",
    bio: null,
    photos: [{ id: "p1", url: "https://img.test/max.jpg", position: 0 }],
    verification: { kinds: ["PEDIGREE"] },
    seenState: null,
    ...overrides,
  };
}

function renderCard(dog: SearchItem, limitReached = false, onLike = vi.fn()) {
  render(
    <ul>
      <SearchCard dog={dog} limitReached={limitReached} liking={false} onLike={onLike} />
    </ul>,
  );
  return onLike;
}

describe("SearchCard", () => {
  it("likes an unseen dog", () => {
    const onLike = renderCard(item());
    expect(screen.getByText("A menos de 5 km")).toBeInTheDocument();
    expect(screen.getByText("Pedigrí")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^Me gusta ?a Max$/ }));
    expect(onLike).toHaveBeenCalledTimes(1);
  });

  it("blocks likes at the daily limit", () => {
    renderCard(item(), true);
    expect(screen.getByRole("button", { name: /^Límite alcanzado ?de likes de hoy, para Max$/ })).toBeDisabled();
  });

  it.each([
    ["LIKED", "Ya le diste me gusta"],
    ["PASSED", "Ya lo pasaste"],
    ["MATCHED", "Hicieron match"],
  ] as const)("marks a dog already seen as %s", (seenState, label) => {
    renderCard(item({ seenState }));
    expect(screen.getByRole("button", { name: `${label}: Max` })).toBeDisabled();
  });
});
