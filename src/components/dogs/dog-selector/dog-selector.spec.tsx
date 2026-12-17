import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Dog } from "@/interfaces/dogs";
import { breedsFixture } from "@/test/breeds-fixture";
import { DogSelector } from "./dog-selector";

const signOut = vi.fn(async () => undefined);

vi.mock("@clerk/nextjs", () => ({ useClerk: () => ({ signOut }) }));

function dog(id: string, name: string): Dog {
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
    isActive: id === "dog-1",
    photos: [],
  };
}

const dogs = [dog("dog-1", "Luna"), dog("dog-2", "Max")];

describe("DogSelector", () => {
  beforeEach(() => signOut.mockClear());

  it("switches the active dog from the dropdown menu", async () => {
    const onSelect = vi.fn();
    const user = userEvent.setup();
    render(<DogSelector dogs={dogs} activeDogId="dog-1" onSelect={onSelect} />);
    await user.click(screen.getByRole("button", { name: /Perro activo/ }));
    await user.click(screen.getByRole("menuitem", { name: /Max/ }));
    expect(onSelect).toHaveBeenCalledWith("dog-2");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("signs out to the login page from the last menu item", async () => {
    const user = userEvent.setup();
    render(<DogSelector dogs={dogs} activeDogId="dog-1" onSelect={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: /Perro activo/ }));
    const items = screen.getAllByRole("menuitem");
    expect(items.at(-1)).toHaveTextContent("Cerrar sesión");
    expect(screen.getByRole("separator")).toBeInTheDocument();
    await user.click(screen.getByRole("menuitem", { name: "Cerrar sesión" }));
    expect(signOut).toHaveBeenCalledWith({ redirectUrl: "/auth/login" });
  });
});
