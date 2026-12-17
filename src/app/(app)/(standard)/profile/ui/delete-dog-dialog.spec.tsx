import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Dog } from "@/interfaces/dogs";
import { breedsFixture } from "@/test/breeds-fixture";
import { renderWithQuery } from "@/test/render-with-query";
import { DeleteDogDialog } from "./delete-dog-dialog";

const deleteDog = vi.fn();

vi.mock("@/actions/dogs/delete-dog", () => ({
  deleteDog: (dogId: string, nextActiveDogId?: string) => deleteDog(dogId, nextActiveDogId),
}));

function dog(id: string, name: string, isActive = false, breed = breedsFixture[0]): Dog {
  return {
    id,
    name,
    breed,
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

const luna = dog("luna", "Luna", true);
const rocky = dog("rocky", "Rocky", false, breedsFixture[1]);
const nala = dog("nala", "Nala", false, breedsFixture[2]);

describe("DeleteDogDialog", () => {
  beforeEach(() => deleteDog.mockReset());

  it("does not enable Eliminar until the next active dog is chosen", async () => {
    deleteDog.mockResolvedValue({ ok: true, data: null });
    const onDeleted = vi.fn();
    const user = userEvent.setup();
    renderWithQuery(<DeleteDogDialog dog={luna} dogs={[luna, rocky, nala]} onClose={vi.fn()} onDeleted={onDeleted} />);
    expect(screen.getByRole("heading", { name: "¿Eliminar a Luna?" })).toBeInTheDocument();
    expect(screen.getByText("Luna es tu perro activo. Elige cuál quedará activo")).toBeInTheDocument();
    const confirm = screen.getByRole("button", { name: "Eliminar a Luna" });
    expect(confirm).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: /Nala/ }));
    expect(confirm).toBeEnabled();
    await user.click(confirm);
    expect(deleteDog).toHaveBeenCalledWith("luna", "nala");
    expect(onDeleted).toHaveBeenCalled();
  });

  it("tells the owner which dog stays active when only one remains", async () => {
    deleteDog.mockResolvedValue({ ok: true, data: null });
    const user = userEvent.setup();
    renderWithQuery(<DeleteDogDialog dog={luna} dogs={[luna, rocky]} onClose={vi.fn()} onDeleted={vi.fn()} />);
    expect(screen.getByText("Rocky es tu único otro perro, así que quedará como perro activo.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Eliminar a Luna" }));
    expect(deleteDog).toHaveBeenCalledWith("luna", undefined);
  });

  it("shows the API error and keeps the dialog open", async () => {
    deleteDog.mockResolvedValue({ ok: false, error: { code: "LAST_DOG_CANNOT_BE_DELETED" } });
    const onDeleted = vi.fn();
    const user = userEvent.setup();
    renderWithQuery(<DeleteDogDialog dog={rocky} dogs={[luna, rocky]} onClose={vi.fn()} onDeleted={onDeleted} />);
    await user.click(screen.getByRole("button", { name: "Eliminar a Rocky" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Tu cuenta debe tener al menos un perro");
    expect(onDeleted).not.toHaveBeenCalled();
  });
});
