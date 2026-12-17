import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/render-with-query";
import { ClosedList } from "./closed-list";

const reopenAccount = vi.fn();
const getClosedAccounts = vi.fn();

vi.mock("@/actions/admin/reopen-account", () => ({ reopenAccount: (id: string) => reopenAccount(id) }));
vi.mock("@/actions/admin/get-closed-accounts", () => ({ getClosedAccounts: () => getClosedAccounts() }));

const bruno = {
  id: "user-bruno",
  label: "Dueño de Bruno",
  email: "bruno.dueno@correo.com",
  closedReason: "Venta de cachorros o cobro",
  closedAt: "2026-12-01T15:00:00.000Z",
  closedByEmail: "admin@correo.com",
};

describe("ClosedList", () => {
  it("shows the empty state", () => {
    getClosedAccounts.mockResolvedValue({ ok: true, data: [] });
    renderWithQuery(<ClosedList initialAccounts={[]} />);
    expect(screen.getByText("No hay cuentas cerradas")).toBeInTheDocument();
  });

  it("reopens an account after confirming", async () => {
    getClosedAccounts.mockResolvedValue({ ok: true, data: [bruno] });
    reopenAccount.mockImplementation(async () => {
      getClosedAccounts.mockResolvedValue({ ok: true, data: [] });
      return { ok: true, data: null };
    });
    const user = userEvent.setup();
    renderWithQuery(<ClosedList initialAccounts={[bruno]} />);
    expect(screen.getByText("Dueño de Bruno · bruno.dueno@correo.com")).toBeInTheDocument();
    expect(screen.getByText("Cerrada el 1 dic 2026 por admin@correo.com")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Reabrir cuenta" }));
    expect(screen.getByRole("heading", { name: "¿Reabrir la cuenta del dueño de Bruno?" })).toBeInTheDocument();
    const buttons = screen.getAllByRole("button", { name: "Reabrir cuenta" });
    await user.click(buttons[buttons.length - 1]);
    expect(reopenAccount).toHaveBeenCalledWith("user-bruno");
    expect(await screen.findByText("Reabriste la cuenta del dueño de Bruno.")).toBeInTheDocument();
  });
});
