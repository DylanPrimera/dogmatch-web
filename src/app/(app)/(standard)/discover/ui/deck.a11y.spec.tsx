import { render } from "@testing-library/react";
import type { PublicDog } from "@/interfaces/discovery";
import { seriousViolations } from "@/test/axe";
import { Deck } from "./deck";

vi.mock("@/actions/discovery/like-dog", () => ({ likeDog: vi.fn() }));
vi.mock("@/actions/discovery/pass-dog", () => ({ passDog: vi.fn() }));
vi.mock("@/actions/discovery/get-discovery", () => ({ getDiscovery: vi.fn().mockResolvedValue({ ok: true, data: [] }) }));

const max: PublicDog = {
  id: "max",
  name: "Max",
  breed: { slug: "golden-retriever", name: "Golden Retriever", isMixed: false },
  sex: "MALE",
  ageLabel: "2 años",
  distanceBand: "KM_5_10",
  municipalityName: "Cartagena de Indias",
  bio: "Juguetón",
  photos: [
    { id: "p1", url: "https://img.test/max-1.jpg", position: 0 },
    { id: "p2", url: "https://img.test/max-2.jpg", position: 1 },
  ],
  verification: { kinds: ["VACCINATION_CARD", "PEDIGREE"] },
};

describe("Deck accessibility", () => {
  it("has no serious violations on the card", async () => {
    const { container } = render(
      <Deck activeDog={{ id: "luna", name: "Luna", breedName: "Golden Retriever" }} initialDogs={[max]} initialRemaining={38} limit={50} />,
    );
    expect(await seriousViolations(container)).toEqual([]);
  });

  it("has no serious violations at the daily limit", async () => {
    const { container } = render(
      <Deck activeDog={{ id: "luna", name: "Luna", breedName: "Golden Retriever" }} initialDogs={[max]} initialRemaining={0} limit={50} />,
    );
    expect(await seriousViolations(container)).toEqual([]);
  });
});
