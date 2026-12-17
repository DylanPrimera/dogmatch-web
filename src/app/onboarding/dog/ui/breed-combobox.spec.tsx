import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@testing-library/react";
import { breedsFixture } from "@/test/breeds-fixture";
import { breedSearchStatus } from "./breed-combobox";
import { DogForm } from "./dog-form";

function renderForm(onSubmit = vi.fn()) {
  render(<DogForm breeds={breedsFixture} initial={null} backHref="/onboarding/profile" onSubmit={onSubmit} />);
  return onSubmit;
}

describe("breedSearchStatus", () => {
  it("flags searches that only match blocked or not launched breeds", () => {
    expect(breedSearchStatus(breedsFixture, "pit bull", null)).toBe("blocked");
    expect(breedSearchStatus(breedsFixture, "akita", null)).toBe("notLaunched");
    expect(breedSearchStatus(breedsFixture, "gol", null)).toBe("searching");
    expect(breedSearchStatus(breedsFixture, "", null)).toBe("idle");
    expect(breedSearchStatus(breedsFixture, "Golden Retriever", breedsFixture[0])).toBe("selected");
  });
});

describe("BreedCombobox inside DogForm", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-09T15:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows a blocked breed as not allowed and keeps Continuar disabled", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(screen.getByLabelText("Raza"), "Pit bull");
    expect(screen.getByText(/Esta raza no está permitida en DogMatch/)).toBeInTheDocument();
    expect(screen.getAllByText("No permitida")).toHaveLength(2);
    expect(screen.getByRole("option", { name: /^Pit Bull Terrier/ })).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByRole("button", { name: /Continuar/ })).toBeDisabled();
  });

  it("marks breeds that are not launched yet and keeps Continuar disabled", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(screen.getByLabelText("Raza"), "Akita");
    expect(screen.getAllByText("Aún no disponible")).toHaveLength(2);
    expect(screen.getByText(/Esta raza todavía no está disponible/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Continuar/ })).toBeDisabled();
  });

  it("shows the mixed and verification notices after choosing", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.type(screen.getByLabelText("Raza"), "Mesti");
    await user.click(screen.getByRole("option", { name: "Mestizo" }));
    expect(screen.getByText("Los mestizos forman su propia categoría: solo verás otros mestizos.")).toBeInTheDocument();
    await user.clear(screen.getByLabelText("Raza"));
    await user.type(screen.getByLabelText("Raza"), "Bully");
    await user.keyboard("{Enter}");
    expect(screen.getByText(/solo aparece en Descubrir y Buscar si el perro está verificado/)).toBeInTheDocument();
  });

  it("opens the launch breeds in a floating list and selects with the keyboard", async () => {
    const user = userEvent.setup();
    renderForm();
    await user.click(screen.getByLabelText("Raza"));
    expect(screen.getByRole("listbox", { name: "Razas de lanzamiento" })).toBeInTheDocument();
    await user.type(screen.getByLabelText("Raza"), "Gol");
    await user.keyboard("{Enter}");
    expect(screen.getByLabelText("Raza")).toHaveValue("Golden Retriever");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("shows the mockup errors and sends a complete draft", async () => {
    const user = userEvent.setup();
    const onSubmit = renderForm();
    await user.click(screen.getByRole("button", { name: /Continuar/ }));
    expect(screen.getByText("Escribe el nombre de tu perro.")).toBeInTheDocument();
    expect(screen.getByText("Elige una raza de la lista.")).toBeInTheDocument();
    expect(screen.getByText("Elige el sexo de tu perro.")).toBeInTheDocument();
    expect(screen.getByText("Elige la fecha de nacimiento.")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText("Nombre"), "Luna");
    await user.type(screen.getByLabelText("Raza"), "Gol");
    await user.click(screen.getByRole("option", { name: "Golden Retriever" }));
    await user.click(screen.getByLabelText("Hembra"));
    await user.type(screen.getByLabelText("Fecha de nacimiento"), "2026-05-20");
    expect(screen.getByText("Aparecerá en Descubrir y Buscar cuando cumpla 12 meses.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Continuar/ }));
    expect(onSubmit).toHaveBeenCalledWith({
      name: "Luna",
      breed: breedsFixture[0],
      sex: "FEMALE",
      birthDate: "2026-05-20",
      bio: "",
    });
  });
});
