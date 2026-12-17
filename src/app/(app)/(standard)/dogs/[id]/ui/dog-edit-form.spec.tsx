import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Dog } from "@/interfaces/dogs";
import { breedsFixture } from "@/test/breeds-fixture";
import { renderWithQuery } from "@/test/render-with-query";
import { DogEditForm } from "./dog-edit-form";

const updateDog = vi.fn();
const refresh = vi.fn();

vi.mock("@/actions/dogs/update-dog", () => ({
  updateDog: (dogId: string, input: unknown) => updateDog(dogId, input),
}));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

const luna: Dog = {
  id: "dog-1",
  name: "Luna",
  breed: breedsFixture[0],
  sex: "FEMALE",
  birthDate: "2023-10-05",
  bio: null,
  ageLabel: "3 años",
  isComplete: true,
  isOldEnough: true,
  lockedFields: [],
  verification: { verified: false, kinds: [], inReview: false },
  isActive: true,
  photos: [],
};

const cartagena = { code: "13001", name: "Cartagena de Indias", departmentName: "Bolívar" };

describe("DogEditForm", () => {
  beforeEach(() => updateDog.mockReset());

  it("shows breed, sex and birth date as locked while the dog has matches", () => {
    renderWithQuery(
      <DogEditForm dog={{ ...luna, lockedFields: ["breedId", "sex", "birthDate"] }} breeds={breedsFixture} municipality={cartagena} />,
    );
    expect(screen.getByText("Luna tiene matches.")).toBeInTheDocument();
    expect(screen.getByText("5 de octubre de 2023")).toBeInTheDocument();
    expect(screen.queryByLabelText("Raza")).not.toBeInTheDocument();
    expect(screen.getAllByText("Tiene 3 años")).toHaveLength(1);
  });

  it("sends only the changed fields", async () => {
    updateDog.mockResolvedValue({ ok: true, data: { ...luna, name: "Lunita", breed: breedsFixture[2] } });
    const user = userEvent.setup();
    renderWithQuery(<DogEditForm dog={luna} breeds={breedsFixture} municipality={cartagena} />);
    expect(screen.queryByRole("option", { name: "Akita" })).not.toBeInTheDocument();
    await user.clear(screen.getByLabelText("Nombre"));
    await user.type(screen.getByLabelText("Nombre"), "Lunita");
    await user.selectOptions(screen.getByLabelText("Raza"), "beagle");
    await user.click(screen.getByRole("button", { name: "Guardar cambios" }));
    expect(updateDog).toHaveBeenCalledWith("dog-1", { name: "Lunita", breedSlug: "beagle" });
    expect(await screen.findByRole("status")).toHaveTextContent("Guardamos tus cambios.");
  });
});
