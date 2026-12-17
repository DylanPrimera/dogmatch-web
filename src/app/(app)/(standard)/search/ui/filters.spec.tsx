import { fireEvent, screen, waitFor } from "@testing-library/react";
import { renderWithQuery } from "@/test/render-with-query";
import { emptyFilters } from "@/utils/search-filters";
import { Filters } from "./filters";

const push = vi.fn();

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/actions/breeds/get-municipalities", () => ({
  getMunicipalities: async () => ({ ok: true, data: [{ code: "08001", name: "Barranquilla", departmentName: "Atlántico" }] }),
}));

const breeds = [
  { slug: "beagle", name: "Beagle", restriction: "NONE", availability: "LAUNCH", isMixed: false },
  { slug: "golden-retriever", name: "Golden Retriever", restriction: "NONE", availability: "LAUNCH", isMixed: false },
] as const;

function renderFilters(hasLocation = true, initial = emptyFilters) {
  return renderWithQuery(<Filters idPrefix="side" breeds={[...breeds]} initial={initial} cityLabel="" hasLocation={hasLocation} />);
}

describe("Filters", () => {
  beforeEach(() => push.mockReset());

  it("writes the chosen filters to the URL and resets the page", () => {
    renderFilters();
    fireEvent.change(screen.getByLabelText("Raza"), { target: { value: "beagle" } });
    fireEvent.click(screen.getByLabelText("5–10 km"));
    fireEvent.change(screen.getByLabelText("Edad mínima"), { target: { value: "2" } });
    fireEvent.change(screen.getByLabelText("Edad máxima"), { target: { value: "6" } });
    fireEvent.click(screen.getByRole("switch", { name: "Solo verificados" }));
    fireEvent.click(screen.getByRole("button", { name: "Aplicar filtros" }));
    expect(push).toHaveBeenCalledWith("/search?breed=beagle&distance=5-10&ageMin=2&ageMax=6&verifiedOnly=true");
  });

  it("disables distance without a location and explains why", () => {
    renderFilters(false);
    expect(screen.getByRole("group", { name: "Distancia" })).toBeDisabled();
    expect(screen.getByText("Para filtrar por distancia, activa tu ubicación en tu perfil.")).toBeInTheDocument();
  });

  it("clears the form with Limpiar", () => {
    renderFilters(true, { ...emptyFilters, breed: "beagle", verifiedOnly: true });
    fireEvent.click(screen.getByRole("button", { name: "Limpiar" }));
    fireEvent.click(screen.getByRole("button", { name: "Aplicar filtros" }));
    expect(push).toHaveBeenCalledWith("/search");
  });

  it("turns the chosen municipality into its code", async () => {
    renderFilters();
    fireEvent.change(screen.getByLabelText("Ciudad"), { target: { value: "Barranquilla, Atlántico" } });
    await waitFor(() => expect(document.querySelector("#side-cities option")).toHaveAttribute("value", "Barranquilla, Atlántico"));
    fireEvent.click(screen.getByRole("button", { name: "Aplicar filtros" }));
    expect(push).toHaveBeenCalledWith("/search?city=08001");
  });
});
