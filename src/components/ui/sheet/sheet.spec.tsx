import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Sheet, SheetTitle } from "./sheet";

function renderSheet(onClose = vi.fn(), variant: "dialog" | "sheet" = "dialog") {
  render(
    <>
      <button type="button">Fuera</button>
      <Sheet open title="Bloquear" variant={variant} onClose={onClose}>
        <button type="button">Cancelar</button>
        <button type="button">Bloquear</button>
      </Sheet>
    </>,
  );
  return onClose;
}

describe("Sheet", () => {
  it("opens as a modal dialog labelled by its title", () => {
    renderSheet();
    expect(screen.getByRole("dialog", { name: "Bloquear" })).toHaveAttribute("data-state", "open");
  });

  it("closes when Escape is pressed", async () => {
    const user = userEvent.setup();
    const onClose = renderSheet();
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders the bottom sheet variant with the same title and close behaviour", async () => {
    const user = userEvent.setup();
    const onClose = renderSheet(vi.fn(), "sheet");
    expect(screen.getByRole("dialog", { name: "Bloquear" })).toHaveAttribute("data-side", "bottom");
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("accepts a custom title inside the content", () => {
    render(
      <Sheet open onClose={vi.fn()}>
        <SheetTitle>Filtros</SheetTitle>
      </Sheet>,
    );
    expect(screen.getByRole("dialog", { name: "Filtros" })).toBeInTheDocument();
  });

  it("renders nothing while closed", () => {
    render(
      <Sheet open={false} title="Bloquear" onClose={vi.fn()}>
        <p>Contenido</p>
      </Sheet>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
