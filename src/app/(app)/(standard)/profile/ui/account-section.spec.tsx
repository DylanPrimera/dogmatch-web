import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/render-with-query";
import { AccountSection } from "./account-section";

const signOut = vi.fn(async () => undefined);

vi.mock("@clerk/nextjs", () => ({ useClerk: () => ({ signOut }) }));
vi.mock("@/actions/users/delete-account", () => ({ deleteAccount: vi.fn() }));

describe("AccountSection", () => {
  beforeEach(() => signOut.mockClear());

  it("signs out to the login page", async () => {
    const user = userEvent.setup();
    renderWithQuery(<AccountSection />);
    const button = screen.getByRole("button", { name: "Cerrar sesión" });
    expect(button).toHaveClass("btn", "btn-secondary");
    await user.click(button);
    expect(signOut).toHaveBeenCalledWith({ redirectUrl: "/auth/login" });
    expect(button).toBeDisabled();
  });

  it("opens the delete account dialog", async () => {
    const user = userEvent.setup();
    renderWithQuery(<AccountSection />);
    await user.click(screen.getByRole("button", { name: "Eliminar mi cuenta" }));
    expect(screen.getByRole("dialog", { name: "¿Eliminar tu cuenta?" })).toBeInTheDocument();
  });
});
