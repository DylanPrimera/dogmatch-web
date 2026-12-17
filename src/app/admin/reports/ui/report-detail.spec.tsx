import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReportDetail as Detail } from "@/interfaces/moderation";
import { renderWithQuery } from "@/test/render-with-query";
import { ReportDetail } from "./report-detail";

const resolveReport = vi.fn();

vi.mock("@/actions/admin/resolve-report", () => ({ resolveReport: (id: string, input: unknown) => resolveReport(id, input) }));

const open: Detail = {
  id: "report-1",
  reason: "HARASSMENT_OR_OFFENSIVE_MESSAGES",
  details: null,
  status: "OPEN",
  createdAt: "2026-12-08T20:14:00.000Z",
  reported: { userId: "user-toby", label: "Dueño de Toby", email: "toby.dueno@correo.com", dogName: "Toby", breedName: "Labrador Retriever" },
  reporter: { label: "Dueño de Max", email: "max.dueno@correo.com" },
  resolution: null,
  messages: [
    { id: "m1", body: "Hola, ¿cuándo podemos vernos?", createdAt: "2026-12-08T19:58:00.000Z", senderLabel: "Dueño de Max", fromReported: false, reported: false },
    { id: "m2", body: "Responde ya", createdAt: "2026-12-08T20:02:00.000Z", senderLabel: "Dueño de Toby", fromReported: true, reported: false },
  ],
};

describe("ReportDetail", () => {
  beforeEach(() => resolveReport.mockReset());

  it("shows the report data and the conversation", () => {
    renderWithQuery(<ReportDetail report={open} onResolved={vi.fn()} />);
    expect(screen.getByRole("heading", { name: "Acoso o mensajes ofensivos" })).toBeInTheDocument();
    expect(screen.getByText("Toby · Labrador Retriever")).toBeInTheDocument();
    expect(screen.getByText("8 dic 2026, 3:14 p. m.")).toBeInTheDocument();
    expect(screen.getByText("Responde ya")).toBeInTheDocument();
    expect(screen.getByText("Los mensajes se conservan solo mientras el reporte siga abierto.")).toBeInTheDocument();
  });

  it("closes the account only with a reason", async () => {
    resolveReport.mockResolvedValue({ ok: true, data: { ...open, status: "RESOLVED" } });
    const onResolved = vi.fn();
    const user = userEvent.setup();
    renderWithQuery(<ReportDetail report={open} onResolved={onResolved} />);
    await user.click(screen.getByRole("button", { name: "Cerrar la cuenta" }));
    expect(screen.getByRole("heading", { name: "¿Cerrar la cuenta del dueño de Toby?" })).toBeInTheDocument();
    const buttons = screen.getAllByRole("button", { name: "Cerrar la cuenta" });
    await user.click(buttons[buttons.length - 1]);
    expect(screen.getByText("Escribe el motivo del cierre.")).toBeInTheDocument();
    expect(resolveReport).not.toHaveBeenCalled();
    await user.type(screen.getByLabelText("Motivo del cierre"), "Amenazas");
    await user.click(buttons[buttons.length - 1]);
    expect(resolveReport).toHaveBeenCalledWith("report-1", { action: "CLOSE_ACCOUNT", reason: "Amenazas" });
    expect(onResolved).toHaveBeenCalledWith("Cerraste la cuenta del dueño de Toby y resolviste el reporte.");
  });

  it("dismisses with an optional note", async () => {
    resolveReport.mockResolvedValue({ ok: true, data: { ...open, status: "RESOLVED" } });
    const onResolved = vi.fn();
    const user = userEvent.setup();
    renderWithQuery(<ReportDetail report={open} onResolved={onResolved} />);
    await user.click(screen.getByRole("button", { name: "Descartar el reporte" }));
    await user.click(screen.getByRole("button", { name: "Descartar reporte" }));
    expect(resolveReport).toHaveBeenCalledWith("report-1", { action: "DISMISS" });
    expect(onResolved).toHaveBeenCalledWith("Descartaste el reporte. Queda como resuelto.");
  });

  it("shows how a resolved report ended", () => {
    renderWithQuery(
      <ReportDetail
        report={{
          ...open,
          status: "RESOLVED",
          messages: [],
          resolution: { action: "CLOSE_ACCOUNT", note: "cobros por cachorros", resolvedAt: "2026-12-01T15:00:00.000Z", resolvedByEmail: "admin@correo.com" },
        }}
        onResolved={vi.fn()}
      />,
    );
    expect(screen.getByText("Resuelto")).toBeInTheDocument();
    expect(screen.getByText("Cuenta cerrada el 1 dic 2026 por admin@correo.com. Motivo: cobros por cachorros")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Cerrar la cuenta" })).not.toBeInTheDocument();
  });
});
