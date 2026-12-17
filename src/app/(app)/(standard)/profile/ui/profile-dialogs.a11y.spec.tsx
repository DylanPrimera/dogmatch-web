import type { Dog } from "@/interfaces/dogs";
import { breedsFixture } from "@/test/breeds-fixture";
import { seriousViolations } from "@/test/axe";
import { renderWithQuery } from "@/test/render-with-query";
import { DeleteAccountSheet } from "./delete-account-sheet";
import { DeleteDogDialog } from "./delete-dog-dialog";

vi.mock("@/actions/users/delete-account", () => ({ deleteAccount: vi.fn() }));
vi.mock("@/actions/dogs/delete-dog", () => ({ deleteDog: vi.fn() }));

function dog(id: string, name: string, isActive: boolean): Dog {
  return {
    id,
    name,
    breed: breedsFixture[0],
    sex: "FEMALE",
    birthDate: "2023-10-05",
    bio: null,
    ageLabel: "3 años",
    isComplete: true,
    isOldEnough: true,
    lockedFields: [],
    verification: { verified: false, kinds: [], inReview: false },
    isActive,
    photos: [],
  };
}

describe("Profile dialogs accessibility", () => {
  it("has no serious violations when deleting the account", async () => {
    const { baseElement } = renderWithQuery(<DeleteAccountSheet onClose={vi.fn()} onDeleted={vi.fn()} />);
    expect(await seriousViolations(baseElement)).toEqual([]);
  });

  it("has no serious violations when deleting the active dog", async () => {
    const luna = dog("luna", "Luna", true);
    const { baseElement } = renderWithQuery(<DeleteDogDialog dog={luna} dogs={[luna, dog("rocky", "Rocky", false)]} onClose={vi.fn()} onDeleted={vi.fn()} />);
    expect(await seriousViolations(baseElement)).toEqual([]);
  });
});
