import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/render-with-query";
import { LegalForm } from "./legal-form";

const updateMe = vi.fn();
const push = vi.fn();

vi.mock("@/actions/users/update-me", () => ({ updateMe: (input: unknown) => updateMe(input) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

describe("LegalForm", () => {
  beforeEach(() => {
    updateMe.mockReset();
    push.mockReset();
  });

  it("shows the mockup error when a box is missing and does not call the API", async () => {
    const user = userEvent.setup();
    renderWithQuery(<LegalForm />);
    await user.click(screen.getByRole("checkbox", { name: /Tengo 18 años o más/ }));
    await user.click(screen.getByRole("button", { name: /Aceptar y continuar/ }));
    expect(screen.getByRole("alert")).toHaveTextContent("Marca las tres casillas para continuar.");
    expect(updateMe).not.toHaveBeenCalled();
  });

  it("sends the three declarations together and moves to the next step", async () => {
    updateMe.mockResolvedValue({ ok: true, data: { onboardingStep: "PROFILE" } });
    const user = userEvent.setup();
    renderWithQuery(<LegalForm />);
    for (const checkbox of screen.getAllByRole("checkbox")) await user.click(checkbox);
    await user.click(screen.getByRole("button", { name: /Aceptar y continuar/ }));
    expect(updateMe).toHaveBeenCalledWith({ acceptLegal: { adult: true, terms: true, internationalTransfer: true } });
    expect(push).toHaveBeenCalledWith("/onboarding/profile");
  });
});
