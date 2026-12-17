import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithQuery } from "@/test/render-with-query";
import { BlockedOwners } from "./blocked-owners";

const unblockOwner = vi.fn();
const getBlocks = vi.fn();

vi.mock("@/actions/moderation/unblock-owner", () => ({ unblockOwner: (userId: string) => unblockOwner(userId) }));
vi.mock("@/actions/moderation/get-blocks", () => ({ getBlocks: () => getBlocks() }));

describe("BlockedOwners", () => {
  it("shows the empty state", () => {
    renderWithQuery(<BlockedOwners blocks={[]} />);
    expect(screen.getByText("No has bloqueado a nadie")).toBeInTheDocument();
  });

  it("unblocks an owner after confirming", async () => {
    const toby = { userId: "user-toby", label: "Dueño de Toby", createdAt: "2026-12-02T15:00:00.000Z" };
    getBlocks.mockResolvedValue({ ok: true, data: [toby] });
    unblockOwner.mockImplementation(async () => {
      getBlocks.mockResolvedValue({ ok: true, data: [] });
      return { ok: true, data: null };
    });
    const user = userEvent.setup();
    renderWithQuery(<BlockedOwners blocks={[toby]} />);
    expect(screen.getByText("Bloqueado el 2 dic 2026")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Desbloquear" }));
    expect(screen.getByRole("heading", { name: "¿Desbloquear al dueño de Toby?" })).toBeInTheDocument();
    await user.click(screen.getAllByRole("button", { name: "Desbloquear" }).at(-1) as HTMLElement);
    expect(unblockOwner).toHaveBeenCalledWith("user-toby");
    expect(await screen.findByText("No has bloqueado a nadie")).toBeInTheDocument();
  });
});
