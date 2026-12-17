import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/render-with-query";
import { MunicipalityCombobox } from "./municipality-combobox";

const getMunicipalities = vi.fn();

vi.mock("@/actions/breeds/get-municipalities", () => ({
  getMunicipalities: (query: string) => getMunicipalities(query),
}));

const cartagena = { code: "13001", name: "Cartagena de Indias", departmentName: "Bolívar" };
const cartago = { code: "76147", name: "Cartago", departmentName: "Valle del Cauca" };

describe("MunicipalityCombobox", () => {
  beforeEach(() => {
    getMunicipalities.mockReset();
    getMunicipalities.mockResolvedValue({ ok: true, data: [cartagena, cartago] });
  });

  it("shows the API suggestions in a floating list and selects one with a click", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    renderWithQuery(<MunicipalityCombobox value={null} onChange={onChange} />);
    await user.type(screen.getByLabelText("Ciudad o municipio"), "Cart");
    expect(await screen.findByRole("listbox", { name: "Municipios" })).toBeInTheDocument();
    expect(getMunicipalities).toHaveBeenCalledWith("Cart");
    await user.click(screen.getByRole("option", { name: /Cartago/ }));
    expect(onChange).toHaveBeenLastCalledWith(cartago);
    expect(screen.getByLabelText("Ciudad o municipio")).toHaveValue("Cartago, Valle del Cauca");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("selects the highlighted suggestion with Enter", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    renderWithQuery(<MunicipalityCombobox value={null} onChange={onChange} />);
    await user.type(screen.getByLabelText("Ciudad o municipio"), "Cart");
    await screen.findByRole("option", { name: /Cartagena de Indias/ });
    await user.keyboard("{Enter}");
    expect(onChange).toHaveBeenLastCalledWith(cartagena);
  });

  it("shows the validation error", () => {
    renderWithQuery(<MunicipalityCombobox value={null} onChange={vi.fn()} error="Elige un municipio de la lista." />);
    expect(screen.getByText("Elige un municipio de la lista.")).toBeInTheDocument();
    expect(screen.getByLabelText("Ciudad o municipio")).toHaveAttribute("aria-invalid", "true");
  });
});
