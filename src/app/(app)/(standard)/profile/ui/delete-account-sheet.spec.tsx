import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/render-with-query";
import { DeleteAccountSheet } from "./delete-account-sheet";

const deleteAccount = vi.fn();

vi.mock("@/actions/users/delete-account", () => ({ deleteAccount: () => deleteAccount() }));

describe("DeleteAccountSheet", () => {
  beforeEach(() => deleteAccount.mockReset());

  it("needs the confirmation box before deleting", async () => {
    deleteAccount.mockResolvedValue({ ok: true, data: null });
    const onDeleted = vi.fn();
    const user = userEvent.setup();
    renderWithQuery(<DeleteAccountSheet onClose={vi.fn()} onDeleted={onDeleted} />);
    const confirm = screen.getByRole("button", { name: "Eliminar mi cuenta" });
    expect(confirm).toBeDisabled();
    await user.click(screen.getByRole("checkbox", { name: "Entiendo que no se puede deshacer" }));
    expect(confirm).toBeEnabled();
    await user.click(confirm);
    expect(deleteAccount).toHaveBeenCalled();
    expect(onDeleted).toHaveBeenCalled();
  });

  it("shows the API error in Spanish", async () => {
    deleteAccount.mockResolvedValue({ ok: false, error: { code: "REQUEST_FAILED" } });
    const user = userEvent.setup();
    renderWithQuery(<DeleteAccountSheet onClose={vi.fn()} onDeleted={vi.fn()} />);
    await user.click(screen.getByRole("checkbox", { name: "Entiendo que no se puede deshacer" }));
    await user.click(screen.getByRole("button", { name: "Eliminar mi cuenta" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos completar la acción. Intenta de nuevo.");
  });
});
